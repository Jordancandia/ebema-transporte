// ============================================================================
// (29-nov-2026, Jordan) PT ENTRE SUCURSALES · RETIRO EN RUTA
// ----------------------------------------------------------------------------
// El camión CD (1003) que va a una sucursal puede pasar en el camino a RETIRAR o DEJAR pedidos de traslado
// entre sucursales (archivo Drive Pedidos_Traslados_Stock_Sucursales.csv → fn_pt_sucursales). Reglas:
//  · Paradas permitidas según el destino del camión (abast_ruta_parada, en orden de paso desde el CD).
//    Ej.: camión a Puerto Montt → San Bernardo, Rancagua, Talca, Chillán, Temuco.
//  · Origen = destino no se considera (se filtra al leer el archivo).
//  · Máximo 2 paradas en ruta por camión (abast_config 'pt_ruta_max_paradas'). Sin retornos.
//  · Capacidad por TRAMO: la carga del CD viaja hasta el destino; lo que sube en una parada ocupa sólo
//    los tramos hasta donde se baja. El tramo más cargado se RESERVA en el camión CD del Plan de Carga.
//  · Abastecimiento acepta / rechaza en Pedidos de Traslados (abast_pt_ruta). El Plan de Carga y la
//    Lista de Picking muestran las paradas. SAP permite sumar al mismo DT entregas de otros centros.
//  · (30-nov-2026, Jordan) La entrega SAP del PT la crea Distribución o Abastecimiento (no la sucursal de origen) y luego
//    acepta la carga en el camión. El botón Aceptar no se bloquea esperando el archivo: si aún no se ve la entrega, se pide
//    confirmar que ya se creó y el PT queda «Entrega por confirmar» hasta que el archivo de entregas la traiga.
//  · CARGA PARA DEJAR EN RUTA (abast_plan_linea_ruta): carga del CD de una sucursal de la ruta (p. ej. Talca) que viaja en
//    el camión CD de otra (Temuco) y se baja en el camino. Manual y autorizado; puede quitar carga al camión que la lleva.
//    El costo del flete se prorratea entre las sucursales.
// ============================================================================
import { supabase } from './supabase-client.js?v=fd17fd7d20';
import { showAlert } from './utils.js';
import { confirmar } from './confirmar.js?v=84d7f13f40';
import { pill, esc } from './troncales-ui.js?v=b198dec145';

// Centros que se cargan en el CD (orden 0) según el CD de origen del camión.
// (29-nov-2026, Jordan) Los PT que salen del 1080 (Concepción) son del CD Biobío 1081: se ven en la vista del 1081.
const CDS_DE = { '1003': new Set(['1003', '1000']), '1081': new Set(['1081', '1080', '1082']) };
export const CDS_RUTA = CDS_DE['1003'];
const CD_RUTA = '1003';
/** CD de origen (vista) al que pertenece un PT entre sucursales según su centro suministrador. */
export function cdDePt(cesu) { const c = String(cesu ?? '').trim(); return CDS_DE['1081'].has(c) ? '1081' : '1003'; }
/** Sugerencias visibles en la vista según el CD de origen elegido ('*' o vacío = todas). */
export function filtrarPtOrigen(sug, orig) { return !sug ? sug : (!orig || orig === '*' ? sug : sug.filter(g => cdDePt(g.cesu) === String(orig))); }
const FIN = 99;   // destino final del camión

const tx = v => String(v ?? '').trim();
const num = v => { const t = tx(v); if (!t) return 0; const n = Number(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t); return isFinite(n) ? n : 0; };
const f1 = n => (Math.round((Number(n) || 0) * 10) / 10).toLocaleString('es-CL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const hoyIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const sapAIso = s => { const m = tx(s).match(/^(\d{2})[.\-/](\d{2})[.\-/](\d{4})$/); return m ? `${m[3]}-${m[2]}-${m[1]}` : tx(s); };
const isoACorto = s => { const m = tx(s).match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}-${m[2]}` : tx(s); };

// ---------------------------------------------------------------- datos
let _cache = null;
export function limpiarCachePtRuta() { _cache = null; }
/** Carga PT entre sucursales, paradas permitidas, asignaciones vigentes y el máximo de paradas. */
export async function cargarPtRuta(forzar = false) {
  if (_cache && !forzar && Date.now() - _cache.ts < 60000) return _cache.p;
  const p = (async () => {
    const hoy = hoyIso();
    const [pt, par, asg, cfg, dej] = await Promise.all([
      supabase.rpc('fn_pt_sucursales'),
      supabase.from('abast_ruta_parada').select('cd_origen,ce_destino,parada,orden'),
      supabase.from('abast_pt_ruta').select('*').in('estado', ['ACEPTADO', 'RECHAZADO']).gte('fecha', isoMenos(hoy, 10)).limit(2000),
      supabase.from('abast_config').select('valor').eq('clave', 'pt_ruta_max_paradas').maybeSingle(),
      supabase.from('abast_plan_linea_ruta').select('*').eq('estado', 'ACEPTADO').eq('fecha', hoy).limit(2000),
    ]);
    [pt, par, asg].forEach(r => { if (r.error) throw r.error; });
    const dejas = dej.error ? [] : (dej.data || []);   // (29-nov-2026) carga del CD para dejar en ruta
    const paradas = new Map();   // `${cd}|${ce}` → Map(parada → orden)
    (par.data || []).forEach(x => {
      const k = `${tx(x.cd_origen)}|${tx(x.ce_destino)}`;
      if (!paradas.has(k)) paradas.set(k, new Map());
      paradas.get(k).set(tx(x.parada), Number(x.orden));
    });
    const asig = (asg.data || []).filter(a => a.estado === 'ACEPTADO' && (tx(a.fecha) === hoy || (a.fecha_carga && tx(a.fecha_carga) >= hoy)));
    const rech = (asg.data || []).filter(a => a.estado === 'RECHAZADO' && tx(a.fecha) === hoy);
    return { lineas: Array.isArray(pt.data) ? pt.data : [], paradas, asig, rech, dejas, maxPar: Number(cfg.data?.valor) || 2, hoy };
  })();
  _cache = { ts: Date.now(), p };
  p.catch(() => { if (_cache && _cache.p === p) _cache = null; });
  return p;
}
function isoMenos(iso, d) { const [y, m, dd] = iso.split('-').map(Number); const x = new Date(y, m - 1, dd - d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; }

/** Agrupa las líneas por PT. */
export function agruparPt(lineas) {
  const m = new Map();
  (lineas || []).forEach(l => {
    const doc = tx(l.doc); if (!doc) return;
    if (!m.has(doc)) m.set(doc, { doc, cesu: tx(l.cesu), ce: tx(l.ce), fecha: sapAIso(l.fecha), creado_por: tx(l.creado_por), ton: 0, lineas: [], conEntrega: 0 });
    const g = m.get(doc);
    const ton = num(l.ton);
    g.ton += ton;
    g.lineas.push({ pos: tx(l.pos), material: tx(l.material), nombre: tx(l.nombre), cant: num(l.cant), um: tx(l.um), ton, entrega: tx(l.entrega) });
    if (tx(l.entrega)) g.conEntrega++;
  });
  return [...m.values()];
}

// ---------------------------------------------------------------- motor de ruta
/** Orden de paso de un centro en la ruta del camión CD → ce (0 = CD, 99 = destino final, null = no está en la ruta). */
export function ordenEnRuta(paradas, ceCamion, centro, cd = CD_RUTA) {
  const c = tx(centro);
  if ((CDS_DE[tx(cd)] || CDS_RUTA).has(c)) return 0;
  if (c === tx(ceCamion)) return FIN;
  const r = paradas.get(`${cd}|${tx(ceCamion)}`);
  return r && r.has(c) ? r.get(c) : null;
}
/** Carga de PT por tramo (salida de cada parada) y paradas en ruta usadas por un conjunto de PT del camión. */
export function perfilRuta(items) {
  const puntos = new Set([0]);
  items.forEach(i => { if (i.of > 0 && i.of < FIN) puntos.add(i.of); if (i.ot > 0 && i.ot < FIN) puntos.add(i.ot); });
  let max = 0;
  const tramos = [...puntos].sort((a, b) => a - b).map(x => {
    const t = items.filter(i => i.of <= x && x < i.ot).reduce((s, i) => s + (i.ton || 0), 0);
    if (t > max) max = t;
    return { desde: x, ton: t };
  });
  const paradas = [...puntos].filter(x => x > 0);
  return { max, tramos, nParadas: paradas.length };
}
/** PT aceptados de un camión (cd|ce|camion) con su orden de retiro/entrega en la ruta. */
// fecha = fecha del plan en que se aceptó (por defecto hoy: el camión CD del plan de hoy).
export function ptDeCamion(data, cd, ce, camion = 1, fecha = null) {
  const f = fecha || data.hoy;
  return (data.asig || []).filter(a => tx(a.fecha) === f && tx(a.cd_origen) === tx(cd) && tx(a.ce) === tx(ce) && Number(a.camion) === Number(camion))
    .map(a => ({ ...a, of: ordenEnRuta(data.paradas, ce, a.cesu, cd) ?? 0, ot: ordenEnRuta(data.paradas, ce, a.ce_pt, cd) ?? FIN, ton: Number(a.ton) || 0 }));
}
/** Carga del CD de otra sucursal que el camión deja en una parada (abast_plan_linea_ruta), como ítems de ruta. */
export function dejasDeCamion(data, cd, ce, camion = 1, fecha = null) {
  const f = fecha || data.hoy;
  return (data.dejas || []).filter(x => tx(x.fecha) === f && tx(x.cd_origen) === tx(cd) && tx(x.ce_camion) === tx(ce) && Number(x.camion) === Number(camion))
    .map(x => ({ ...x, tipo: 'deja', of: 0, ot: ordenEnRuta(data.paradas, ce, x.ce_linea, cd) ?? FIN, ton: Number(x.ton) || 0 }));
}
/** Toneladas de carga ajena que el camión deja en ruta (va dentro de su carga del CD). */
export function tonDeja(data, cd, ce, camion = 1, fecha = null) {
  if (!data) return 0;
  return dejasDeCamion(data, cd, ce, camion, fecha).reduce((s, x) => s + x.ton, 0);
}
/** Todo lo que ocupa tramos del camión: PT en ruta + carga que se deja en paradas. */
export function itemsCamion(data, cd, ce, camion = 1, fecha = null) {
  return ptDeCamion(data, cd, ce, camion, fecha).concat(dejasDeCamion(data, cd, ce, camion, fecha));
}
/** Toneladas del tramo más cargado por la ruta (PT en ruta + carga que se deja). */
export function reservaRuta(data, cd, ce, camion = 1, fecha = null) {
  if (!data) return 0;
  return perfilRuta(itemsCamion(data, cd, ce, camion, fecha)).max;
}
/** Paradas del camión en orden: [{ centro, orden, sube:[PT], baja:[PT] }]. Incluye el CD si algo sube ahí. */
export function paradasCamion(data, cd, ce, camion = 1, fecha = null) {
  const its = itemsCamion(data, cd, ce, camion, fecha);
  const m = new Map();
  const add = (orden, centro, k, it) => {
    if (!m.has(orden)) m.set(orden, { orden, centro, sube: [], baja: [] });
    m.get(orden)[k].push(it);
  };
  its.forEach(it => {
    if (it.tipo === 'deja') { add(it.ot, it.ot === FIN ? tx(ce) : tx(it.ce_linea), 'baja', it); return; }   // se carga en el CD con el resto
    add(it.of, it.of === 0 ? tx(cd) : tx(it.cesu), 'sube', it); add(it.ot, it.ot === FIN ? tx(ce) : tx(it.ce_pt), 'baja', it);
  });
  return [...m.values()].sort((a, b) => a.orden - b.orden);
}

/**
 * Sugerencias por PT: camiones CD del plan de hoy (centros de estadoPlanTraslados) que pueden tomarlo.
 * centros: { '1003|ce': { cap, cargado, pct, status, nombre, prog, diaCarga } }
 */
export function sugerenciasPt(data, centros) {
  const asigDoc = new Map((data.asig || []).map(a => [tx(a.doc_compr), a]));
  const rech = new Set((data.rech || []).map(a => `${tx(a.doc_compr)}|${tx(a.ce)}`));
  return agruparPt(data.lineas).map(g => {
    const asignado = asigDoc.get(g.doc) || null;
    const opciones = [];
    const cdG = cdDePt(g.cesu);
    if (!asignado) Object.values(centros || {}).forEach(c => {
      if (tx(c.orig) !== cdG) return;
      const ce = tx(c.ce);
      const of = ordenEnRuta(data.paradas, ce, g.cesu, cdG), ot = ordenEnRuta(data.paradas, ce, g.ce, cdG);
      if (of == null || ot == null || of >= ot) return;
      if (rech.has(`${g.doc}|${ce}`)) return;
      const actuales = itemsCamion(data, cdG, ce, 1);
      const antes = perfilRuta(actuales), despues = perfilRuta(actuales.concat([{ of, ot, ton: g.ton }]));
      // cargado (camión CD) ya incluye la carga que se deja en ruta: la carga propia del destino es cargado − D
      const cap = Number(c.cap) || 28, cargado = Math.max(0, (Number(c.cargado) || 0) - tonDeja(data, cdG, ce, 1));
      if (despues.nParadas > data.maxPar) return;          // máximo de paradas
      if (despues.max > cap + 1e-9) return;                 // los PT solos no caben en el tramo
      const libre = Math.max(0, cap - cargado - antes.max);
      const desplaza = Math.max(0, cargado + despues.max - cap);
      opciones.push({ cd: cdG, ce, nombre: c.nombre || ce, cap, cargado, pct: c.pct, status: c.status, prog: !!c.prog, diaCarga: c.diaCarga || '',
        of, ot, libre, desplaza, nParadas: despues.nParadas, reservaNueva: despues.max });
    });
    // Mejor primero: sin desplazar carga del CD, luego menos desplazamiento, luego camión más lejano (más tramo aprovechado)
    opciones.sort((a, b) => (a.desplaza > 0) - (b.desplaza > 0) || a.desplaza - b.desplaza || (a.prog - b.prog) || b.of - a.of);
    const vencido = g.fecha && g.fecha < data.hoy;
    // listo = el archivo de entregas ya trae la entrega SAP de todas las posiciones (informativo; no bloquea aceptar).
    const listo = g.lineas.length > 0 && g.conEntrega === g.lineas.length;
    return { ...g, asignado, opciones, vencido, listo };
  }).sort((a, b) => (!!b.asignado - !!a.asignado) || (b.vencido - a.vencido) || String(a.fecha).localeCompare(String(b.fecha)) || b.ton - a.ton);
}

// ---------------------------------------------------------------- acciones
async function email() { try { const { data } = await supabase.auth.getUser(); return data?.user?.email || null; } catch { return null; } }
export async function aceptarPtRuta(g, op) {
  const { error } = await supabase.from('abast_pt_ruta').insert({
    fecha: hoyIso(), cd_origen: op.cd || CD_RUTA, ce: op.ce, camion: 1, fecha_carga: op.diaCarga || null,
    doc_compr: g.doc, cesu: g.cesu, ce_pt: g.ce, ton: Math.round(g.ton * 10000) / 10000,
    lineas: g.lineas, estado: 'ACEPTADO', creado_por: await email(),
  });
  if (error) throw error;
  limpiarCachePtRuta();
}
export async function rechazarPtRuta(g, op) {
  const { error } = await supabase.from('abast_pt_ruta').insert({
    fecha: hoyIso(), cd_origen: op.cd || CD_RUTA, ce: op.ce, camion: 1, doc_compr: g.doc, cesu: g.cesu, ce_pt: g.ce,
    ton: Math.round(g.ton * 10000) / 10000, lineas: g.lineas, estado: 'RECHAZADO', creado_por: await email(),
  });
  if (error) throw error;
  limpiarCachePtRuta();
}
export async function anularPtRuta(a) {
  const { error } = await supabase.from('abast_pt_ruta').update({ estado: 'ANULADO', anulado_por: await email(), anulado_en: new Date().toISOString() }).eq('id', a.id);
  if (error) throw error;
  limpiarCachePtRuta();
}

// ---------------------------------------------------------------- UI (vista Pedidos de Traslados)
/**
 * Bloque «PT entre Sucursales · retiro en ruta» sobre la tabla de Pedidos de Traslados.
 * nombre(ce) → nombre del centro. puede → perfil con permiso para aceptar (Abastecimiento / OWNER).
 */
export function bannerPtRuta(sug, nombre, puede) {
  if (!sug) return '';
  const nom = c => `${esc(nombre(c) || c)} <span style="color:#5c5f61">${esc(c)}</span>`;
  const pend = sug.filter(g => !g.asignado), asig = sug.filter(g => g.asignado);
  const tonPend = pend.reduce((s, g) => s + g.ton, 0);
  const conOp = pend.filter(g => g.opciones.length).length;
  const fila = (g, i) => {
    const op = g.opciones[0];
    const sel = g.opciones.length ? `<select data-ptr-sel="${i}" style="max-width:240px;font-size:12px;padding:3px 6px;border:1px solid #d0d4d8;border-radius:6px">${g.opciones.map((o, j) =>
      `<option value="${j}">Camión CD → ${esc(nombre(o.ce) || o.ce)}${o.prog ? ' · programado' : ''} · ${o.pct ?? 0}%</option>`).join('')}</select>` : '<span style="color:#5c5f61;font-size:12px">Sin camión en ruta hoy</span>';
    const det = op ? (op.desplaza > 0
      ? `<span title="El camión CD va lleno: para subir este PT se reservan ${f1(op.reservaNueva)} t y salen ${f1(op.desplaza)} t de carga del CD (quedan para el próximo camión)">${pill('Desplaza ' + f1(op.desplaza) + ' t del CD', 'warn')}</span>`
      : `<span title="Espacio libre del camión en el tramo">${pill('Cabe · libre ' + f1(op.libre) + ' t', 'ok')}</span>`) + ` <span style="font-size:11px;color:#5c5f61">${op.nParadas} de 2 paradas</span>` : '';
    const ent = g.conEntrega === g.lineas.length ? pill('Con entrega', 'ok') : g.conEntrega ? pill(`Entrega ${g.conEntrega}/${g.lineas.length}`, 'warn') : `<span title="Distribución / Abastecimiento crea la entrega SAP y luego acepta la carga">${pill('Crear entrega', 'warn')}</span>`;
    return `<tr data-ptr-row="${i}">
      <td><b style="font-family:ui-monospace,monospace">${esc(g.doc)}</b><div style="font-size:11px;color:#5c5f61" title="${esc(g.lineas.map(l => `${l.material} ${l.nombre} · ${l.cant} ${l.um}`).join('\n'))}">${g.lineas.length} línea${g.lineas.length === 1 ? '' : 's'} · ${esc(g.creado_por)}</div></td>
      <td>${nom(g.cesu)} → ${nom(g.ce)}</td>
      <td class="r"><b>${f1(g.ton)} t</b></td>
      <td>${esc(isoACorto(g.fecha))} ${g.vencido ? pill('Vencido', 'bad') : ''}</td>
      <td>${ent}</td>
      <td>${sel}<div data-ptr-det="${i}" style="margin-top:3px">${det}</div></td>
      <td class="r" style="white-space:nowrap">${puede && g.opciones.length ? `<button class="sv-btn-p" data-ptr-ok="${i}" style="padding:4px 10px;font-size:12px" title="${g.listo ? 'Aceptar la carga del PT en el camión' : 'Crea la entrega SAP del PT y luego acepta la carga en el camión'}"><span class="material-symbols-outlined">add_road</span>Aceptar retiro</button>`
        <button class="sv-btn" data-ptr-no="${i}" style="padding:4px 8px;font-size:12px" title="No sugerir este PT para ese camión hoy"><span class="material-symbols-outlined">block</span></button>` : ''}</td></tr>`;
  };
  const filaAsig = (g, i) => {
    const a = g.asignado;
    return `<tr><td><b style="font-family:ui-monospace,monospace">${esc(g.doc)}</b></td>
      <td>${nom(a.cesu)} → ${nom(a.ce_pt)}</td><td class="r"><b>${f1(Number(a.ton))} t</b></td>
      <td colspan="3">${pill('Coordinado en ruta', 'ok')} Camión CD → <b>${esc(nombre(a.ce) || a.ce)}</b>${a.fecha_carga ? ` · carga CD ${esc(isoACorto(a.fecha_carga))}` : ''}
        <span style="font-size:11px;color:#5c5f61"> · ${esc(a.creado_por || '')}</span>
        ${g.conEntrega === g.lineas.length ? '' : ` <span title="Aún no llega en el archivo de entregas SAP. Distribución / Abastecimiento debe tenerla creada antes de que pase el camión">${pill('Entrega por confirmar', 'warn')}</span>`}</td>
      <td class="r">${puede ? `<button class="sv-btn" data-ptr-anular="${i}" style="padding:4px 10px;font-size:12px;color:#b91c1c"><span class="material-symbols-outlined">undo</span>Quitar del camión</button>` : ''}</td></tr>`;
  };
  const abierto = (() => { try { return localStorage.getItem('ptRutaAbierto') !== '0'; } catch { return true; } })();
  return `<div class="sv-card" data-ptr style="margin-bottom:12px;border:1px solid #c6d4f2">
    <div data-ptr-toggle style="display:flex;align-items:center;gap:10px;padding:10px 14px;cursor:pointer;background:#f5f8fe;border-radius:8px 8px 0 0">
      <span class="material-symbols-outlined" style="color:#174ea6">alt_route</span>
      <b>PT entre Sucursales · retiro en ruta</b>
      <span class="sv-sub" style="margin:0">${pend.length} por coordinar (${f1(tonPend)} t) · ${conOp} con camión en ruta · ${asig.length} coordinado${asig.length === 1 ? '' : 's'} en ruta</span>
      <span style="flex:1"></span><span class="material-symbols-outlined">${abierto ? 'expand_less' : 'expand_more'}</span></div>
    <div data-ptr-body style="${abierto ? '' : 'display:none'}">
      <div class="sv-sub" style="margin:8px 14px;max-width:none">El camión CD que va al sur o al norte puede pasar a retirar o dejar estos pedidos en las sucursales de su ruta (máx. 2 paradas). Al aceptar, el Plan de Carga reserva el espacio en el camión CD y la Lista de Picking muestra qué se retira y qué se deja en cada parada.</div>
      <div class="sv-tablewrap"><table class="sv-table" style="min-width:980px">
        <thead><tr><th>PT</th><th>Origen → Destino</th><th class="r">Ton</th><th>Fecha conf.</th><th>Entrega origen</th><th>Camión sugerido</th><th class="r"></th></tr></thead>
        <tbody>${asig.map(g => filaAsig(g, sug.indexOf(g))).join('')}${pend.map(g => fila(g, sug.indexOf(g))).join('') || (asig.length ? '' : '<tr><td colspan="7" style="color:#5c5f61">No hay pedidos de traslado entre sucursales pendientes.</td></tr>')}</tbody>
      </table></div></div></div>`;
}

export function wirePtRuta(stage, sug, nombre, recargar) {
  const box = stage.querySelector('[data-ptr]');
  if (!box || !sug) return;
  box.querySelector('[data-ptr-toggle]')?.addEventListener('click', () => {
    const b = box.querySelector('[data-ptr-body]'); const ab = b.style.display === 'none';
    b.style.display = ab ? '' : 'none';
    try { localStorage.setItem('ptRutaAbierto', ab ? '1' : '0'); } catch { /* sin storage */ }
    const ic = box.querySelector('[data-ptr-toggle] .material-symbols-outlined:last-child'); if (ic) ic.textContent = ab ? 'expand_less' : 'expand_more';
  });
  const opDe = i => { const s = box.querySelector(`[data-ptr-sel="${i}"]`); return sug[i].opciones[Number(s ? s.value : 0)] || sug[i].opciones[0]; };
  box.querySelectorAll('[data-ptr-sel]').forEach(s => s.addEventListener('change', () => {
    const i = Number(s.dataset.ptrSel), op = opDe(i), d = box.querySelector(`[data-ptr-det="${i}"]`);
    if (d && op) d.innerHTML = (op.desplaza > 0 ? pill('Desplaza ' + f1(op.desplaza) + ' t del CD', 'warn') : pill('Cabe · libre ' + f1(op.libre) + ' t', 'ok')) + ` <span style="font-size:11px;color:#5c5f61">${op.nParadas} de 2 paradas</span>`;
  }));
  const run = async (b, fn) => { b.disabled = true; try { await fn(); recargar(); } catch (e) { showAlert('No se pudo guardar: ' + (e.message || e), 'error'); b.disabled = false; } };
  box.querySelectorAll('[data-ptr-ok]').forEach(b => b.addEventListener('click', async () => {
    const i = Number(b.dataset.ptrOk), g = sug[i], op = opDe(i);
    if (!op) return;
    const msg = `¿Coordinar el retiro en ruta del PT ${g.doc}?\n\n${nombre(g.cesu) || g.cesu} → ${nombre(g.ce) || g.ce} · ${f1(g.ton)} t\nCamión CD → ${nombre(op.ce) || op.ce}${op.diaCarga ? ' (carga en CD ' + isoACorto(op.diaCarga) + ')' : ''}\n\n` +
      (op.desplaza > 0 ? `El camión CD va lleno: se reservan ${f1(op.reservaNueva)} t y salen ${f1(op.desplaza)} t de su carga del CD (quedan para el próximo camión).\n\n` : '') +
      (g.listo ? `Entrega SAP: ${[...new Set(g.lineas.map(l => l.entrega).filter(Boolean))].join(', ')}.`
        : `Aún no se ve la entrega SAP de ${g.conEntrega ? (g.lineas.length - g.conEntrega) + ' de ' + g.lineas.length + ' posiciones' : 'este PT'} en el archivo de entregas.\nConfirma que Distribución / Abastecimiento ya la creó (o la creará antes de que pase el camión).`);
    if (!await confirmar(msg, { aceptar: 'Aceptar retiro', icono: 'add_road' })) return;
    run(b, async () => { await aceptarPtRuta(g, op); showAlert(`PT ${g.doc} coordinado en ruta en el camión a ${nombre(op.ce) || op.ce}`); });
  }));
  box.querySelectorAll('[data-ptr-no]').forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.ptrNo), op = opDe(i);
    if (op) run(b, () => rechazarPtRuta(sug[i], op));
  }));
  box.querySelectorAll('[data-ptr-anular]').forEach(b => b.addEventListener('click', async () => {
    const g = sug[Number(b.dataset.ptrAnular)];
    if (!await confirmar(`¿Quitar el PT ${g.doc} del camión a ${nombre(g.asignado.ce) || g.asignado.ce}?\n\nSe libera el espacio reservado en el camión CD.`, { aceptar: 'Quitar', icono: 'undo' })) return;
    run(b, () => anularPtRuta(g.asignado));
  }));
}

// ---------------------------------------------------------------- UI (Plan de Carga)
/** Texto corto de la ruta del camión: «Talca baja 4,8 t sube 4,8 t». */
export function resumenParadas(data, cd, ce, nombre, camion = 1, fecha = null) {
  const ps = paradasCamion(data, cd, ce, camion, fecha).filter(p => p.orden > 0 && p.orden < FIN);
  if (!ps.length) return '';
  return ps.map(p => {
    const s = p.sube.reduce((a, x) => a + x.ton, 0), b = p.baja.reduce((a, x) => a + x.ton, 0);
    return `${nombre(p.centro) || p.centro}${b ? ' deja ' + f1(b) + ' t' : ''}${s ? ' retira ' + f1(s) + ' t' : ''}`;
  }).join(' → ');
}
/** Bloque HTML con las paradas del camión (detalle del camión en el Plan de Carga). puede → muestra «Quitar» en la carga que se deja. */
export function paradasHtml(data, cd, ce, nombre, camion = 1, fecha = null, puede = false) {
  const ps = paradasCamion(data, cd, ce, camion, fecha).filter(p => p.orden > 0 && p.orden < FIN || p.sube.length);
  if (!ps.length) return '';
  const res = reservaRuta(data, cd, ce, camion, fecha), dej = tonDeja(data, cd, ce, camion, fecha);
  const li = p => {
    const lbl = p.orden === 0 ? `CD ${esc(cd)}` : `${esc(nombre(p.centro) || p.centro)} <span style="color:#5c5f61">${esc(p.centro)}</span>`;
    const it = (arr, verbo, col) => arr.map(x => x.tipo === 'deja'
      ? `<div style="font-size:12px;display:flex;gap:6px;align-items:center"><b style="color:${col}">${verbo}</b> carga del CD · <span style="font-family:ui-monospace,monospace">${esc(x.documento)}</span> · ${esc(x.nombre || x.material)} · ${f1(x.ton)} t
          ${puede ? `<button class="sv-btn" data-ruta-quitar="${esc(x.id)}" style="padding:1px 6px;font-size:11px" title="Devolver la línea al plan de ${esc(nombre(x.ce_linea) || x.ce_linea)}"><span class="material-symbols-outlined" style="font-size:14px">undo</span></button>` : ''}</div>`
      : `<div style="font-size:12px"><b style="color:${col}">${verbo}</b> PT <span style="font-family:ui-monospace,monospace">${esc(x.doc_compr)}</span> · ${f1(x.ton)} t · ${esc(nombre(x.cesu) || x.cesu)} → ${esc(nombre(x.ce_pt) || x.ce_pt)}</div>`).join('');
    return `<div style="display:flex;gap:10px;align-items:flex-start;padding:6px 0;border-bottom:1px dashed #e3e6ea">
      <span class="material-symbols-outlined" style="color:#174ea6;font-size:18px">location_on</span>
      <div><div style="font-weight:700">${lbl}</div>${it(p.baja, 'DEJA', '#b45309')}${it(p.sube, 'RETIRA', '#15803d')}</div></div>`;
  };
  return `<div class="sv-card" style="padding:10px 14px;margin:8px 0;border:1px solid #c6d4f2;background:#f5f8fe">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap"><span class="material-symbols-outlined" style="color:#174ea6">alt_route</span>
      <b>Paradas en ruta</b><span class="sv-sub" style="margin:0">tramo más cargado por la ruta: <b>${f1(res)} t</b>${dej > 0 ? ` · carga del CD que se deja en ruta: <b>${f1(dej)} t</b> (va en el camión desde el CD)` : ''}</span></div>
    ${ps.map(li).join('')}</div>`;
}

// ---------------------------------------------------------------- carga del CD para dejar en ruta
export async function guardarCargaRuta(filas) {
  const quien = await email();
  const { error } = await supabase.from('abast_plan_linea_ruta').insert(filas.map(f => ({ ...f, fecha: hoyIso(), estado: 'ACEPTADO', creado_por: quien })));
  if (error) throw error;
  limpiarCachePtRuta();
}
export async function anularCargaRuta(id) {
  const { error } = await supabase.from('abast_plan_linea_ruta').update({ estado: 'ANULADO', anulado_por: await email(), anulado_en: new Date().toISOString() }).eq('id', id);
  if (error) throw error;
  limpiarCachePtRuta();
}
/** Paradas permitidas (en orden) para el camión CD → ce. */
export function paradasPermitidas(data, ce, cd = CD_RUTA) {
  const r = data && data.paradas.get(`${cd}|${tx(ce)}`);
  return r ? [...r.entries()].sort((a, b) => a[1] - b[1]).map(([c, o]) => ({ ce: c, orden: o })) : [];
}
/**
 * Selector (modal) de carga del CD de sucursales de la ruta para dejar en el camino.
 * grupos: [{ ce, nombre, retiro (t que el camión retira ahí), lineas: [{ key, documento, material, nombre, ton, cat, entrega, estado }] }]
 * Devuelve la lista de líneas elegidas ({ ce, ...linea }) o null si se cancela.
 */
export function elegirCargaRuta({ titulo, sub, grupos, cap, cargaPropia, reserva }) {
  return new Promise(res => {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;padding:16px';
    const filas = grupos.map((g, gi) => `<div style="margin:10px 0 4px;display:flex;align-items:center;gap:8px"><span class="material-symbols-outlined" style="color:#174ea6">location_on</span>
        <b>${esc(g.nombre)} <span style="color:#5c5f61">${esc(g.ce)}</span></b>${g.retiro > 0 ? pill('retira ' + f1(g.retiro) + ' t aquí', 'ok') : ''}<span class="sv-sub" style="margin:0">${g.lineas.length} líneas disponibles</span></div>
      ${g.lineas.length ? `<table class="sv-table" style="min-width:640px"><thead><tr><th></th><th>Documento</th><th>Material</th><th class="r">Ton</th><th>Entrega</th><th>Hoy en el plan</th></tr></thead><tbody>
        ${g.lineas.map((l, li) => `<tr><td><input type="checkbox" data-cr="${gi}:${li}" style="width:16px;height:16px"></td><td style="font-family:ui-monospace,monospace">${esc(l.documento)}</td>
          <td>${esc(l.material)} <span style="color:#5c5f61">${esc(l.nombre)}</span></td><td class="r">${f1(l.ton)}</td><td>${l.entrega ? esc(l.entrega) : pill('sin entrega', 'mute')}</td><td>${esc(l.estado)}</td></tr>`).join('')}
      </tbody></table>` : '<div class="sv-sub" style="margin:0 0 0 30px">Sin líneas en el plan de hoy para esta sucursal.</div>'}`).join('');
    el.innerHTML = `<div class="sv-card" style="width:min(980px,96vw);max-height:90vh;display:flex;flex-direction:column">
      <div style="padding:14px 16px;border-bottom:1px solid #e3e6ea"><div style="font-weight:700;font-size:16px">${esc(titulo)}</div><div class="sv-sub" style="margin:4px 0 0;max-width:none">${esc(sub)}</div></div>
      <div style="padding:6px 16px;overflow:auto;flex:1">${filas}</div>
      <div style="padding:10px 16px;border-top:1px solid #e3e6ea;display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span data-cr-tot class="sv-sub" style="margin:0;flex:1;max-width:none"></span>
        <button class="sv-btn" data-cr-no>Cancelar</button><button class="sv-btn-p" data-cr-ok disabled><span class="material-symbols-outlined">alt_route</span>Subir al camión</button></div></div>`;
    document.body.appendChild(el);
    const sel = () => [...el.querySelectorAll('[data-cr]:checked')].map(c => { const [gi, li] = c.dataset.cr.split(':').map(Number); return { ce: grupos[gi].ce, ...grupos[gi].lineas[li] }; });
    const upd = () => {
      const s = sel(), t = s.reduce((a, x) => a + x.ton, 0);
      const sale = Math.max(0, cargaPropia + Math.max(reserva, t) - cap);
      el.querySelector('[data-cr-tot]').innerHTML = `Seleccionado: <b>${f1(t)} t</b> · capacidad ${f1(cap)} t` + (sale > 0.05 ? ` · <b style="color:#b45309">salen ${f1(sale)} t de la carga propia del camión</b>` : '');
      el.querySelector('[data-cr-ok]').disabled = !s.length;
    };
    el.addEventListener('change', upd); upd();
    const fin = v => { el.remove(); res(v); };
    el.querySelector('[data-cr-no]').addEventListener('click', () => fin(null));
    el.addEventListener('click', e => { if (e.target === el) fin(null); });
    el.querySelector('[data-cr-ok]').addEventListener('click', () => fin(sel()));
  });
}
