import{getDatabase as Ot,saveDatabase as q,getCentreName as Te,getTariffConfig as zt,getClientTariffConfig as ne,truckCapKg as Ne,getOrigenGroups as W,getGroupRepId as ct,buildTruckTypes as Dt,TRUCK_BASE_TYPES as Bt,loadHistoricoFlete360 as Ce,deleteRow as dt}from"./data.js?v=3f177d91ea";import{CAP_LIST as be,calcularMatrizCostos as pt,calcularCostoRuta as Vt}from"./tarifas-engine.js?v=ffe5367dde";import{formatCLP as V,parseCSV as He,showAlert as B,toCSV as ke,downloadFile as Re,escapeHtml as P}from"./utils.js";import{supabase as Kt}from"./supabase-client.js?v=fd17fd7d20";import{getField as Y}from"./zonas-transporte.js?v=6b11679f16";import{renderZcapView as ut,calcZcapRow as mt}from"./zcap.js?v=3b9d99919a";import{capKgRow as _e,esBase as Le,esChico as we,esProporcional as Ze,interpolarComponentes as bt,etiquetaMetodo as Ut,CAPS_BASE as Ft}from"./flota.js?v=323ad430da";import{can as ft}from"./permisos.js?v=a8b193e9fb";import{renderPeajesV2 as Je,setPeajesTab as gt,renderCombustiblesV2 as qt,renderSegurosV2 as Gt,renderCostosExtrasV2 as Ht,renderVariablesV2 as Zt,renderMotorV2 as Jt}from"./tarifas-insumos.js?v=5f2633743e";import{esc as K,fmt as J,clp as he,numIn as Me,wireNumIns as Xt,rerenderKeepFocus as xt,debounce as Qt,chainHtml as Wt,wireChain as ht,changesBarHtml as Yt,wireChangesBar as ea,textoImpacto as ta,setParamPill as aa,usuarioSesion as sa}from"./tarifas-ui.js?v=137c69f69b";import{confirmar as Xe}from"./confirmar.js?v=84d7f13f40";import{cargarVigente as oa,vigenteCache as Qe,onVigente as ra,asegurarVigente as vt,wireAvisoCamiones as na,valorParam as yt,ultimaActualizacion as $t,fechaHora as fe,usuarioCorto as Et,estilosVigente as ia,diffCamiones as la}from"./tarifa-vigente.js?v=dea385c2bd";window.addEventListener("db_sync_error",a=>{const e=a.detail||"Error desconocido";typeof B=="function"&&B("Error al guardar en servidor: "+e+". Los cambios están guardados localmente pero podrían perderse al recargar.","error")});let te="peajes";function Ja(a){te=a}let Xa="",je="",ge="",oe=!1,de=!1,Pe="",ve="",pe=!1,ye=!1,Qa="",Wa="",Ya="",ie="regional",H=new Set,ue="",Se="",X=0,es="",ts="",as="",ss="",os=0,rs=0;const Oe=50;function ca(a,e,s,m,n){if(a<=s)return"";const i=Math.ceil(a/s),c=e*s+1,p=Math.min((e+1)*s,a),f=e===0?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer",u=e>=i-1?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer";return`<div class="flex items-center justify-between mt-sm pt-sm border-t border-outline-variant text-[12px] text-secondary">
    <span>${c.toLocaleString("es-CL")}–${p.toLocaleString("es-CL")} de ${a.toLocaleString("es-CL")} filas</span>
    <div class="flex items-center gap-xs">
      <button id="${m}" class="px-sm py-xs border border-outline-variant rounded ${f}" ${e===0?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_left</span>
      </button>
      <span class="px-sm">Pág. ${e+1} / ${i}</span>
      <button id="${n}" class="px-sm py-xs border border-outline-variant rounded ${u}" ${e>=i-1?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_right</span>
      </button>
    </div>
  </div>`}function da(a,e,s){const m=e.split(".");let n=a;for(let i=0;i<m.length-1;i++)(typeof n[m[i]]!="object"||n[m[i]]===null)&&(n[m[i]]={}),n=n[m[i]];n[m[m.length-1]]=s}function ns(a,e,s){const m=e.split(".");let n=a;for(const i of m){if(n==null)return s;n=n[i]}return n===void 0?s:n}const Ae="w-full border border-[#CED4DA] p-xs font-data-mono text-data-mono text-right focus:border-primary focus:ring-0 transition-all bg-white rounded";function Z(a,e,s=""){const m=Number(e??0),n=isNaN(m)?"0":m.toLocaleString("es-CL",{maximumFractionDigits:6});return`<input type="text" inputmode="decimal" class="${Ae}" data-path="${a}" data-numeric="1" value="${n}" ${s}>`}function Ct(a,e,s=""){return`<input type="date" class="${Ae} text-left" data-path="${a}" value="${e||""}" ${s}>`}function is(a,e,s=""){return`<input type="text" class="${Ae} text-left" data-path="${a}" value="${e||""}" ${s}>`}function _t(a,e,s){return`
    <div class="bg-surface border border-outline-variant overflow-x-auto rounded">
      <table class="w-full zebra-table border-collapse">
        <thead>
          <tr class="bg-surface-container-high text-left border-b border-outline-variant">
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo Camión</th>
            ${a.map(m=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${m.nombre}</th>`).join("")}
          </tr>
        </thead>
        <tbody class="font-body-md text-body-md">
          ${be.map(m=>`
            <tr class="border-b border-outline-variant">
              <td class="p-md font-bold font-data-mono text-data-mono">${m/1e3}.000 kg</td>
              ${a.map(n=>`<td class="p-sm w-28">${Z(e(n.repId,m),s(n.repId,m))}</td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}function We(a,e){const s=new FileReader;s.onload=m=>e(He(m.target.result)),s.readAsText(a,"UTF-8")}function wt(a){let e=Number(String(a).replace(/[^\d.]/g,""));return e?(e<=28&&(e=e*1e3),e):0}const pa=["peajes","peajes-inter","concesiones"];function ua(a){const e=Ot(),s=zt(e),m=pa.includes(te),n=["camiones","zcap","peajes","peajes-inter","concesiones","combustibles","seguros","costos-extras","variables","resultados","resultados-inter","variacion","reajuste","contratos","troncales"];if(vt(e).catch(c=>console.warn("Tarifa vigente:",c.message||c)),n.includes(te)){a.innerHTML='<div id="tt-content"></div>';const c=document.getElementById("tt-content");switch(te){case"camiones":kt(c,e,s);break;case"zcap":ut(c);break;case"variacion":import("./variacion-tarifa.js?v=a9a07ff27a").then(p=>p.renderVariacionTarifa(c)).catch(p=>{console.error(p),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Variación Tarifa: ${P(p.message||String(p))}</div>`});break;case"reajuste":import("./reajuste-tarifa.js?v=a23dced7f7").then(p=>p.renderReajusteTarifa(c)).catch(p=>{console.error(p),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Reajuste Polinómico: ${P(p.message||String(p))}</div>`});break;case"contratos":import("./contratos.js?v=a23dced7f7").then(p=>p.renderContratos(c)).catch(p=>{console.error(p),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Contratos: ${P(p.message||String(p))}</div>`});break;case"troncales":import("./troncales-transportista.js?v=61c47b23ab").then(p=>p.renderTroncalesTransportista(c)).catch(p=>{console.error(p),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Troncales por Transportista: ${P(p.message||String(p))}</div>`});break;case"peajes":Je(c,e,s);break;case"peajes-inter":gt("inter"),Je(c,e,s);break;case"concesiones":gt("conc"),Je(c,e,s);break;case"combustibles":qt(c,e,s);break;case"seguros":Gt(c,e,s);break;case"costos-extras":Ht(c,e,s);break;case"variables":Zt(c,e,s);break;default:Jt(c,e,s,{onActualizarPonderados:()=>ja(e,s)})}if(te==="camiones"||te==="resultados"){const p=te;wa(e,s).then(f=>{f&&te===p&&a.isConnected&&ua(a)}).catch(f=>console.warn("Participación automática:",f.message||f))}return}a.innerHTML=`
    <div class="mb-xl">
      <h1 class="font-headline-lg text-headline-lg text-on-surface">Administrador de Tarifas Transporte</h1>
      <p class="font-body-lg text-body-lg text-secondary">Gestione las variables operacionales y monetarias que alimentan el motor de costos (ZCAP) por ruta y tipo de camión.</p>
    </div>

    ${m?`
    <div class="flex gap-sm mb-lg border-b border-outline-variant pb-sm overflow-x-auto" id="tt-subtabs">
      ${Ye("peajes","toll","Peajes Regionales")}
      ${Ye("peajes-inter","alt_route","Peajes Interregionales")}
      ${Ye("concesiones","account_balance","Administrador de Concesiones")}
    </div>`:""}

    <div id="tt-content"></div>
  `,m&&document.querySelectorAll(".tt-subtab").forEach(c=>{c.addEventListener("click",()=>{te=c.dataset.sub,i()})}),i();function i(){document.querySelectorAll(".tt-subtab").forEach(p=>{p.className=p.dataset.sub===te?"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-primary text-white cursor-pointer whitespace-nowrap":"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary hover:text-primary cursor-pointer whitespace-nowrap"});const c=document.getElementById("tt-content");switch(te){case"peajes":ga(c,e,s);break;case"peajes-inter":Ee(c,e,s);break;case"concesiones":fa(c,e,s);break;case"camiones":kt(c,e,s);break;case"combustibles":it(c,e,s);break;case"seguros":Lt(c,e,s);break;case"costos-extras":jt(c,e,s);break;case"participacion":ka(c,e,s);break;case"variables":Mt(c,e,s);break;case"resultados":ie="regional",X=0,ae(c,e,s);break;case"resultados-inter":ie="interregional",X=0,ae(c,e,s);break;case"zcap":ut(c);break}c._hasChangeListener||(c._hasChangeListener=!0,c.addEventListener("change",p=>{const f=p.target.dataset.path;if(!f)return;if(p.target.dataset.handled==="1"){delete p.target.dataset.handled;return}let u=p.target.value;p.target.type==="number"?u=u===""?0:Number(u):p.target.dataset.numeric&&(u=u===""?0:Number(String(u).replace(/\./g,"").replace(",",".")),isNaN(u)&&(u=0)),da(s,f,u),q(e)}))}}const ma=["BARCAZA","TRAVESÍA","ACARREO","PEAJE ESPECIAL","PERNOCTE","ESCOLTA","DESCARRILAMIENTO","FLETE ESPECIAL"],ba={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"};function jt(a,e,s){const m=W(e),n=(e.routes||[]).filter(r=>r.activo);e.extraCosts=e.extraCosts||[];const i=new Map((e.transportZones||[]).map(r=>[r.zona,r]));let c=window._ceFiltroCentro||"",p=window._ceFiltroBuscar||"",f=window._ceFiltroEjes||"";function u(r){let d=n.filter(l=>l.id_zona_transporte);if(r){const l=m.find(b=>b.grupo===r),g=l?l.centroIds:[];d=d.filter(b=>g.includes(b.origenId)||b.origen_grupo===r)}const t=new Set;return d.filter(l=>t.has(l.id_zona_transporte)?!1:(t.add(l.id_zona_transporte),!0)).map(l=>{const g=i.get(l.id_zona_transporte);return{id:l.id_zona_transporte,label:g&&(g.denominacion||g.comuna)||l.id_zona_transporte}}).sort((l,g)=>l.label.localeCompare(g.label))}function C(r){const d=i.get(r);return d&&(d.denominacion||d.comuna)||r}function j(){let r=e.extraCosts.filter(d=>d.activo!==!1);if(c){const d=new Set(u(c).map(t=>t.id));r=r.filter(t=>d.has(t.zona_id))}if(f&&(r=r.filter(d=>Number(d.ejes)===Number(f))),p){const d=p.toLowerCase();r=r.filter(t=>C(t.zona_id).toLowerCase().includes(d)||t.zona_id?.toLowerCase().includes(d))}return r}function _(){window._ceFiltroCentro=c,window._ceFiltroBuscar=p,window._ceFiltroEjes=f,jt(a,e,s)}const N=j(),w=e.extraCosts.filter(r=>r.activo!==!1).length,k=[...new Set(e.extraCosts.filter(r=>r.activo!==!1).map(r=>r.zona_id))].length,x=N.reduce((r,d)=>r+(Number(d.costo_ida)||0)+(Number(d.costo_vuelta)||0),0),S=m.map(r=>({id:r.grupo,nombre:r.nombre}));a.innerHTML=`
    <datalist id="ce-items-list">
      ${ma.map(r=>`<option value="${P(r)}">`).join("")}
    </datalist>

    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
        <span class="material-symbols-outlined text-primary">add_circle</span>
        <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Costos Extras por Zona de Transporte</h2>
      </div>
      <p class="text-[12px] text-secondary mb-md">
        Ítems de costo adicionales por <b>zona de transporte</b> y tipo de eje (BARCAZA, TRAVESÍA, escolta, etc.).
        Se aplican automáticamente a <b>cualquier ruta</b> que tenga asignada esa zona, como ítem 1b en el motor ZCAP.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-md mb-md">
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Ítems Registrados</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${w}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Zonas con Costos Extras</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${k}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Total Visible (Ida + Vuelta)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-primary">${V(x)}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="ce-f-centro" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${S.map(r=>`<option value="${P(r.id)}" ${r.id===c?"selected":""}>${P(r.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">BUSCAR ZONA</label>
          <input id="ce-f-buscar" type="text" placeholder="Nombre o código de zona…" value="${P(p)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">TIPO CAMIÓN</label>
          <select id="ce-f-ejes" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="2" ${f==="2"?"selected":""}>2 Ejes (5 y 10 Ton)</option>
            <option value="3" ${f==="3"?"selected":""}>3 Ejes (15 y 28 Ton)</option>
          </select>
        </div>
        <div class="flex-1"></div>
        <button id="ce-agregar" class="bg-primary hover:bg-[#930007] text-white font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase">
          <span class="material-symbols-outlined text-[18px]">add</span> Agregar Ítem
        </button>
      </div>

      <div class="bg-surface border border-outline-variant overflow-hidden rounded overflow-x-auto">
        <table class="w-full zebra-table border-collapse">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Zona (ID)</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Denominación</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo Camión</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Ítem de Costo</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Costo Ida</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Costo Vuelta</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Total</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-center">Acciones</th>
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${N.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay costos extras registrados. Usa "Agregar Ítem" para crear uno.</td></tr>':N.map(r=>{const d=(Number(r.costo_ida)||0)+(Number(r.costo_vuelta)||0),t=C(r.zona_id);return`<tr class="border-b border-outline-variant">
                    <td class="p-md font-data-mono text-data-mono text-secondary">${P(r.zona_id||"—")}</td>
                    <td class="p-md font-bold">${P(t)}</td>
                    <td class="p-md">${ba[r.ejes]||r.ejes}</td>
                    <td class="p-md">
                      <span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[11px]">
                        ${P(r.item||"—")}
                      </span>
                    </td>
                    <td class="p-md text-right font-data-mono text-data-mono">${V(r.costo_ida)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono">${V(r.costo_vuelta)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono font-bold">${V(d)}</td>
                    <td class="p-md text-center flex items-center justify-center gap-sm">
                      <button class="ce-editar text-secondary hover:text-primary" data-ce-id="${P(r.id)}" title="Editar">
                        <span class="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button class="ce-eliminar text-secondary hover:text-red-600" data-ce-id="${P(r.id)}" title="Eliminar">
                        <span class="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,a.querySelector("#ce-f-centro")?.addEventListener("change",r=>{c=r.target.value,_()}),a.querySelector("#ce-f-ejes")?.addEventListener("change",r=>{f=r.target.value,_()}),a.querySelector("#ce-f-buscar")?.addEventListener("input",r=>{const d=r.target.selectionStart;p=r.target.value,_();const t=a.querySelector("#ce-f-buscar");t&&(t.focus(),t.setSelectionRange(d,d))}),a.querySelector("#ce-agregar")?.addEventListener("click",()=>o(null)),a.querySelectorAll(".ce-editar").forEach(r=>{r.addEventListener("click",()=>{const d=e.extraCosts.find(t=>t.id===r.dataset.ceId);d&&o(d)})}),a.querySelectorAll(".ce-eliminar").forEach(r=>{r.addEventListener("click",async()=>{if(!await Xe("¿Eliminar este ítem de costo extra?"))return;const d=r.dataset.ceId;e.extraCosts=e.extraCosts.filter(t=>t.id!==d),q(e,{syncOnly:["extraCosts"]}),dt("extraCosts",d).catch(t=>console.error("Error al borrar costo extra en Supabase:",t.message||t)),_()})});function o(r){const d=!r,t=u(""),l=document.createElement("div");l.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",l.innerHTML=`
      <div class="bg-white rounded-lg shadow-xl p-lg w-full max-w-lg">
        <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
          <span class="material-symbols-outlined text-primary">add_circle</span>
          <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">${d?"Agregar Ítem de Costo Extra":"Editar Ítem de Costo Extra"}</h3>
        </div>

        <div class="space-y-md">
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">ZONA DE TRANSPORTE</label>
            <select id="ce-m-zona" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white">
              <option value="">— Seleccionar zona —</option>
              ${t.map(g=>`<option value="${P(g.id)}" ${r&&r.zona_id===g.id?"selected":""}>${P(g.id)} — ${P(g.label)}</option>`).join("")}
            </select>
            <p class="text-[11px] text-secondary mt-xs">El costo se aplicará a <b>todas las rutas</b> que tengan asignada esta zona.</p>
          </div>
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO DE CAMIÓN</label>
            <select id="ce-m-ejes" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white">
              <option value="2" ${!r||Number(r.ejes)===2?"selected":""}>2 Ejes — 5 Ton y 10 Ton</option>
              <option value="3" ${r&&Number(r.ejes)===3?"selected":""}>3 Ejes — 15 Ton y 28 Ton</option>
            </select>
          </div>
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">ÍTEM DE COSTO</label>
            <input id="ce-m-item" list="ce-items-list" type="text" placeholder="Ej: BARCAZA, TRAVESÍA…"
              value="${P(r?r.item:"")}"
              class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md">
            <p class="text-[11px] text-secondary mt-xs">Puedes escribir cualquier etiqueta o elegir una sugerida.</p>
          </div>
          <div class="grid grid-cols-2 gap-md">
            <div>
              <label class="font-label-caps text-label-caps text-secondary block mb-xs">COSTO IDA (CLP)</label>
              <input id="ce-m-ida" type="number" min="0" step="1000"
                value="${r&&r.costo_ida||0}"
                class="w-full border border-[#CED4DA] p-sm font-data-mono text-data-mono">
            </div>
            <div>
              <label class="font-label-caps text-label-caps text-secondary block mb-xs">COSTO VUELTA (CLP)</label>
              <input id="ce-m-vuelta" type="number" min="0" step="1000"
                value="${r&&r.costo_vuelta||0}"
                class="w-full border border-[#CED4DA] p-sm font-data-mono text-data-mono">
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-sm mt-lg">
          <button id="ce-m-cancel" class="px-md py-sm rounded border border-outline text-secondary font-bold text-[12px] uppercase">Cancelar</button>
          <button id="ce-m-save" class="px-md py-sm rounded bg-primary text-white font-bold text-[12px] uppercase">Guardar</button>
        </div>
      </div>
    `,document.body.appendChild(l),l.querySelector("#ce-m-cancel").addEventListener("click",()=>l.remove()),l.querySelector("#ce-m-save").addEventListener("click",()=>{const g=l.querySelector("#ce-m-zona").value.trim(),b=Number(l.querySelector("#ce-m-ejes").value),h=l.querySelector("#ce-m-item").value.trim().toUpperCase(),R=Number(l.querySelector("#ce-m-ida").value)||0,A=Number(l.querySelector("#ce-m-vuelta").value)||0;if(!g){alert("Selecciona una zona de transporte.");return}if(!h){alert("Ingresa un ítem de costo (ej: BARCAZA).");return}const y=new Date().toISOString();d?e.extraCosts.push({id:`ce_${g}_${b}_${Date.now()}`,zona_id:g,ejes:b,item:h,costo_ida:R,costo_vuelta:A,activo:!0,created_at:y,updated_at:y}):Object.assign(r,{zona_id:g,ejes:b,item:h,costo_ida:R,costo_vuelta:A,updated_at:y}),q(e),l.remove(),_()})}}function Ye(a,e,s){return`<button class="tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary cursor-pointer whitespace-nowrap" data-sub="${a}">
    <span class="material-symbols-outlined text-[16px]">${e}</span> ${s}
  </button>`}const et={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"},$e=500;function ze(a,e,s){return(a.routeTolls||[]).find(m=>m.route_id===e&&Number(m.ejes)===s)}function De(a,e,s,m){return`<input type="number" step="any" class="${Ae}" data-toll-route="${a}" data-toll-ejes="${e}" data-toll-field="${s}" value="${m??0}">`}const tt=[{nombre:"COPSA",ruta:"Ruta 5 Norte",tramo:"Los Vilos – La Serena",region:"Coquimbo",tipo:"Autopista",activa:!0},{nombre:"COVICORVI",ruta:"Ruta 5 Norte",tramo:"La Serena – Vallenar",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Nuevo Camino",ruta:"Ruta 5 Norte",tramo:"Vallenar – Caldera",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Autopista del Itata",ruta:"Ruta 5 Sur",tramo:"Talca – Chillán",region:"Maule / Ñuble",tipo:"Autopista",activa:!0},{nombre:"Ruta del Maipo",ruta:"Ruta 5 Sur",tramo:"Chillán – Collipulli",region:"Ñuble / La Araucanía",tipo:"Autopista",activa:!0},{nombre:"COVISUR",ruta:"Ruta 5 Sur",tramo:"Collipulli – Temuco",region:"La Araucanía",tipo:"Autopista",activa:!0},{nombre:"Ruta de la Araucanía",ruta:"Ruta 5 Sur",tramo:"Temuco – Río Bueno",region:"La Araucanía / Los Ríos",tipo:"Autopista",activa:!0},{nombre:"Ruta de los Ríos",ruta:"Ruta 5 Sur",tramo:"Río Bueno – Puerto Montt",region:"Los Ríos / Los Lagos",tipo:"Autopista",activa:!0},{nombre:"Autopista Central",ruta:"Ruta 5 / Norte-Sur",tramo:"Autopista Urbana Norte-Sur",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Costanera Norte",ruta:"Ruta 78",tramo:"Costanera Norte expreso",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Vespucio Norte Express",ruta:"Américo Vespucio Norte",tramo:"Avenida Las Rejas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Américo Vespucio Sur Express",ruta:"Américo Vespucio Sur",tramo:"Lo Ovalle – Príncipe de Gales",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Autopista Vespucio Oriente",ruta:"Américo Vespucio Oriente",tramo:"Las Vizcachas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Túnel San Cristóbal",ruta:"Ruta Sin Número",tramo:"Providencia – Recoleta",region:"Región Metropolitana",tipo:"Túnel",activa:!0},{nombre:"Acceso Nororiente",ruta:"Ruta G-21",tramo:"Príncipe de Gales – Av. El Golf",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Rutas del Pacífico",ruta:"Ruta 68",tramo:"Santiago – Valparaíso / Viña",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Litoral Central",ruta:"Ruta 68",tramo:"Casablanca – Larapinta",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Autopista Los Libertadores",ruta:"Ruta 57 CH",tramo:"Santiago – Los Andes",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Túnel El Melón",ruta:"Ruta 60 CH",tramo:"Nogales – Calera (Túnel)",region:"Valparaíso",tipo:"Túnel",activa:!0},{nombre:"Autopista del Sol",ruta:"Ruta 78",tramo:"Santiago – San Antonio",region:"Región Metropolitana",tipo:"Autopista",activa:!0},{nombre:"Variante Melipilla",ruta:"Ruta 78",tramo:"Santiago – Melipilla",region:"Región Metropolitana",tipo:"Autopista",activa:!0}];function fa(a,e,s){s.concesionesVariacion=s.concesionesVariacion||{};const m=[...new Set(tt.map(C=>C.region))];let n="",i="",c="",p={};function f(C){return new Set((s.peajes||[]).filter(j=>j.concesionaria===C).map(j=>j.rutaId)).size}function u(){let C=tt.filter(w=>{if(n&&w.region!==n||i&&w.tipo!==i)return!1;if(c){const k=c.toLowerCase();if(!w.nombre.toLowerCase().includes(k)&&!w.tramo.toLowerCase().includes(k)&&!w.ruta.toLowerCase().includes(k))return!1}return!0});const j=[...new Set(tt.map(w=>w.tipo))],_=w=>w==="Urbana TAG"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">TAG</span>':w==="Túnel"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">TÚNEL</span>':'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">AUTOPISTA</span>',N=Object.keys(s.concesionesVariacion).some(w=>s.concesionesVariacion[w]);a.innerHTML=`
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <div class="flex items-center justify-between mb-md border-b border-outline-variant pb-sm">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary">account_balance</span>
            <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Administrador de Concesiones de Peajes — Chile</h2>
          </div>
          <button id="con-guardar" class="bg-primary hover:bg-[#930007] text-white font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase">
            <span class="material-symbols-outlined text-[18px]">save</span> Guardar Variaciones
          </button>
        </div>

        <div class="flex items-start gap-md mb-md">
          <div class="flex-1">
            <p class="text-[12px] text-secondary">
              Concesionarias registradas manualmente. La columna <b>Variación Anual %</b> registra
              el aumento tarifario informado por cada concesión (Decreto MOP). Al guardar, el motor aplica
              el factor a los peajes manuales de las plazas asociadas.
            </p>
          </div>
          ${N?`
          <div class="bg-amber-50 border border-amber-200 text-amber-800 text-[11px] p-sm rounded shrink-0">
            <span class="material-symbols-outlined text-[14px] align-middle">info</span>
            Variaciones activas — afectan el Motor de Costo
          </div>`:""}
        </div>

        <div class="flex flex-wrap gap-md items-end mb-md">
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">REGIÓN</label>
            <select id="con-f-region" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-56">
              <option value="">Todas</option>
              ${m.map(w=>`<option value="${P(w)}" ${n===w?"selected":""}>${P(w)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">TIPO</label>
            <select id="con-f-tipo" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-40">
              <option value="">Todos</option>
              ${j.map(w=>`<option value="${P(w)}" ${i===w?"selected":""}>${P(w)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">BUSCAR</label>
            <input id="con-f-buscar" type="text" placeholder="Nombre, ruta o tramo..."
              value="${P(c)}"
              class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
          </div>
        </div>

        <div class="bg-surface border border-outline-variant overflow-x-auto rounded">
          <table class="w-full border-collapse text-[12px]">
            <thead>
              <tr class="bg-surface-container-high text-left border-b border-outline-variant">
                <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Concesionaria</th>
                <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Ruta</th>
                <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tramo</th>
                <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Región</th>
                <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo</th>
                <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Rutas c/Peaje</th>
                <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-center" style="min-width:140px">Variación Anual %</th>
              </tr>
            </thead>
            <tbody class="font-body-md text-body-md">
              ${C.length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>':C.map((w,k)=>{const x=s.concesionesVariacion[w.nombre]??"",S=f(w.nombre),o=x!==""&&Number(x)!==0;return`
                  <tr class="border-b border-outline-variant ${k%2===0?"":"bg-surface-container-lowest"}">
                    <td class="p-md font-bold text-on-surface">${P(w.nombre)}</td>
                    <td class="p-md font-data-mono text-data-mono text-secondary">${P(w.ruta)}</td>
                    <td class="p-md">${P(w.tramo)}</td>
                    <td class="p-md text-secondary">${P(w.region)}</td>
                    <td class="p-md">${_(w.tipo)}</td>
                    <td class="p-md text-right">
                      ${S>0?`<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-container-high text-secondary">${S}</span>`:'<span class="text-secondary">—</span>'}
                    </td>
                    <td class="p-md text-center">
                      <div class="flex items-center justify-center gap-xs">
                        <input
                          type="number" step="0.1" min="0" max="100"
                          placeholder="0.0"
                          value="${P(String(x))}"
                          data-nombre="${P(w.nombre)}"
                          class="con-var-input border border-[#CED4DA] p-xs font-data-mono text-data-mono bg-white w-20 text-right ${o?"border-amber-400 bg-amber-50":""}">
                        <span class="text-secondary font-bold">%</span>
                        ${o?`<span class="inline-flex px-1 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700">+${Number(x).toFixed(1)}%</span>`:""}
                      </div>
                    </td>
                  </tr>`}).join("")}
            </tbody>
          </table>
        </div>
        <p class="text-[11px] text-secondary mt-sm">
          La variación se aplica a los <b>peajes manuales</b> registrados en la pestaña Peajes Regionales que tengan asignada la concesionaria.
        </p>
      </div>
    `,a.querySelector("#con-f-region")?.addEventListener("change",w=>{n=w.target.value,u()}),a.querySelector("#con-f-tipo")?.addEventListener("change",w=>{i=w.target.value,u()}),a.querySelector("#con-f-buscar")?.addEventListener("input",w=>{const k=w.target.selectionStart;c=w.target.value,u();const x=a.querySelector("#con-f-buscar");x&&(x.focus(),x.setSelectionRange(k,k))}),a.querySelectorAll(".con-var-input").forEach(w=>{w.addEventListener("change",k=>{p[k.target.dataset.nombre]=k.target.value===""?null:Number(k.target.value)})}),a.querySelector("#con-guardar")?.addEventListener("click",()=>{a.querySelectorAll(".con-var-input").forEach(w=>{p[w.dataset.nombre]=w.value===""?null:Number(w.value)}),Object.entries(p).forEach(([w,k])=>{k===null||k===0?delete s.concesionesVariacion[w]:s.concesionesVariacion[w]=k}),p={},q(e),B("✓ Variaciones de concesiones guardadas"),u()})}u()}function ga(a,e,s){le(a,e,s)}function le(a,e,s){const m=(e.routes||[]).filter(o=>o.activo&&o.clasificRuta==="Regional"&&(o.tipo||"").toUpperCase()==="COMUNA"),n=W(e),i=n.map(o=>({id:o.grupo,nombre:o.nombre})),c=new Map((e.transportZones||[]).map(o=>[o.zona,o])),p=ge?(()=>{const o=n.find(r=>r.grupo===ge);return o?m.filter(r=>r.origen_grupo?r.origen_grupo===o.grupo:o.centroIds.includes(r.origenId)):m})():m,f=[...new Map(p.map(o=>{const r=c.get(o.id_zona_transporte);return r?{id:r.zona,label:r.denominacion||r.zona}:null}).filter(Boolean).map(o=>[o.id,o])).values()].sort((o,r)=>o.label.localeCompare(r.label));let u=[];if(m.forEach(o=>{[2,3].forEach(r=>{u.push({ruta:o,ejes:r,toll:ze(e,o.id,r)})})}),je&&(u=u.filter(o=>o.ruta.id_zona_transporte===je)),ge){const o=n.find(r=>r.grupo===ge);o&&(u=u.filter(r=>r.ruta.origen_grupo?r.ruta.origen_grupo===o.grupo:o.centroIds.includes(r.ruta.origenId)))}const C=u,j=[...new Set(C.map(o=>o.ruta.id))],_=C.filter(o=>!o.toll||!o.toll.calculado_en).length,N=C.filter(o=>o.toll&&o.toll.needs_review).length,w=j.length,k=C.length;de?u=u.filter(o=>o.toll&&o.toll.needs_review):oe&&(u=u.filter(o=>!o.toll||!o.toll.calculado_en));const x=u.length,S=u.slice(0,$e);a.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
        <span class="material-symbols-outlined text-primary">toll</span>
        <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Peajes por Ruta — Cálculo Automático</h2>
      </div>
      <p class="text-[12px] text-secondary mb-md">
        Costos de peaje para rutas Regionales con zona Comuna. KM mostrado es de ida (un solo sentido).
        El cálculo se ejecuta a demanda y queda registrado en cache para no repetirse.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-md mb-md">
        <button id="pj-kpi-todas" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${!oe&&!de?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Rutas Registradas</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${w}</p>
        </button>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${k}</p>
        </div>
        <button id="pj-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${oe?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${_}</p>
        </button>
        <button id="pj-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${de?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${N>0?"text-primary":"text-on-surface"}">${N}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pj-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${f.map(o=>`<option value="${P(o.id)}" ${o.id===je?"selected":""}>${P(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pj-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${i.map(o=>`<option value="${P(o.id)}" ${o.id===ge?"selected":""}>${P(o.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary flex items-center gap-xs cursor-pointer">
            <input type="checkbox" id="pj-f-pend" ${oe?"checked":""}> SOLO PENDIENTES / REVISIÓN
          </label>
        </div>
        <div class="flex-1"></div>
        <button id="pj-export" class="bg-surface-container-high hover:bg-surface-container text-on-surface font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase">
          <span class="material-symbols-outlined text-[18px]">download</span> Exportar CSV
        </button>
      </div>

      <div class="bg-surface border border-outline-variant overflow-hidden rounded overflow-x-auto">
        <table class="w-full zebra-table border-collapse">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Ruta</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Origen</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Destino</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo de Camión</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Peaje Ida</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Peaje Vuelta</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">KM</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-center">Estado</th>
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${S.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas que coincidan con los filtros.</td></tr>':S.map(({ruta:o,ejes:r,toll:d})=>{const t=n.find(A=>A.grupo===o.origen_grupo)||n.find(A=>A.centroIds.includes(o.origenId)),l=t?t.nombre:Te(e,o.origenId)||"",g=o.km!=null?o.km.toFixed(1)+" KM":"—";let b;return!d||!d.calculado_en?b='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':d.notFound||d.not_found?b='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':d.needs_review?b='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':b='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${d&&(d.notFound||d.not_found)?"border-b border-outline-variant bg-amber-50":d&&d.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${P(o.codigo||"")}</td>
                  <td class="p-md">${P(l)}</td>
                  <td class="p-md">${P(o.destino||"")}</td>
                  <td class="p-md">${et[r]}</td>
                  <td class="p-md w-32">
                    ${De(o.id,r,"peaje_ida",d?d.peaje_ida:0)}
                    ${d&&(d.mainline_ida||d.ramp_ida||d.electronic_ida)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${d.mainline_ida?`<span title="Troncal">T:${V(d.mainline_ida)}</span> `:""}${d.ramp_ida?`<span title="Lateral">L:${V(d.ramp_ida)}</span> `:""}${d.electronic_ida?`<span title="TAG">E:${V(d.electronic_ida)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md w-32">
                    ${De(o.id,r,"peaje_vuelta",d?d.peaje_vuelta:0)}
                    ${d&&(d.mainline_vuelta||d.ramp_vuelta||d.electronic_vuelta)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${d.mainline_vuelta?`<span title="Troncal">T:${V(d.mainline_vuelta)}</span> `:""}${d.ramp_vuelta?`<span title="Lateral">L:${V(d.ramp_vuelta)}</span> `:""}${d.electronic_vuelta?`<span title="TAG">E:${V(d.electronic_vuelta)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md text-right font-data-mono text-data-mono">${g}</td>
                  <td class="p-md text-center">${b}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${x>$e?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${$e} de ${x} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(o=>{o.addEventListener("change",r=>{const d=r.target.dataset.tollRoute,t=Number(r.target.dataset.tollEjes),l=r.target.dataset.tollField,g=r.target.value===""?0:Number(r.target.value);let b=ze(e,d,t);b||(b={id:`tj_${d}_${t}`,route_id:d,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(b)),b[l]=g,b.needs_review=!1,b.updated_at=new Date().toISOString(),q(e)})}),document.getElementById("pj-f-comuna").addEventListener("change",o=>{je=o.target.value,le(a,e,s)}),document.getElementById("pj-f-origen").addEventListener("change",o=>{ge=o.target.value,le(a,e,s)}),document.getElementById("pj-f-pend").addEventListener("change",o=>{oe=o.target.checked,le(a,e,s)}),document.getElementById("pj-kpi-todas").addEventListener("click",()=>{oe=!1,de=!1,je="",ge="",le(a,e,s)}),document.getElementById("pj-kpi-pendientes").addEventListener("click",()=>{oe=!oe,oe&&(de=!1),le(a,e,s)}),document.getElementById("pj-kpi-revision").addEventListener("click",()=>{de=!de,de&&(oe=!1),le(a,e,s)}),document.getElementById("pj-export").addEventListener("click",()=>ha(e,u))}function Ee(a,e,s){const m=(e.routes||[]).filter(o=>o.activo&&o.clasificRuta==="Interregional"&&(o.tipo||"").toUpperCase()==="COMUNA"),n=W(e),i=n.map(o=>({id:o.grupo,nombre:o.nombre})),c=new Map((e.transportZones||[]).map(o=>[o.zona,o])),p=ve?(()=>{const o=n.find(r=>r.grupo===ve);return o?m.filter(r=>r.origen_grupo?r.origen_grupo===o.grupo:o.centroIds.includes(r.origenId)):m})():m,f=[...new Map(p.map(o=>{const r=c.get(o.id_zona_transporte);return r?{id:r.zona,label:r.denominacion||r.zona}:null}).filter(Boolean).map(o=>[o.id,o])).values()].sort((o,r)=>o.label.localeCompare(r.label));let u=[];if(m.forEach(o=>{[2,3].forEach(r=>{u.push({ruta:o,ejes:r,toll:ze(e,o.id,r)})})}),Pe&&(u=u.filter(o=>o.ruta.id_zona_transporte===Pe)),ve){const o=n.find(r=>r.grupo===ve);o&&(u=u.filter(r=>r.ruta.origen_grupo?r.ruta.origen_grupo===o.grupo:o.centroIds.includes(r.ruta.origenId)))}const C=u,j=[...new Set(C.map(o=>o.ruta.id))],_=C.filter(o=>!o.toll||!o.toll.calculado_en).length,N=C.filter(o=>o.toll&&o.toll.needs_review).length,w=j.length,k=C.length;ye?u=u.filter(o=>o.toll&&o.toll.needs_review):pe&&(u=u.filter(o=>!o.toll||!o.toll.calculado_en));const x=u.length,S=u.slice(0,$e);a.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
        <span class="material-symbols-outlined text-primary">alt_route</span>
        <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Peajes Interregionales</h2>
      </div>
      <p class="text-[12px] text-secondary mb-md">
        Costos de peaje para rutas Interregionales + Comuna. KM mostrado es de ida (un solo sentido).
        El cálculo se ejecuta a demanda y queda registrado en cache para no repetirse.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-md mb-md">
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Rutas Registradas</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${w}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${k}</p>
        </div>
        <button id="pji-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${pe?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${_}</p>
        </button>
        <button id="pji-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ye?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${N>0?"text-primary":"text-on-surface"}">${N}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pji-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${f.map(o=>`<option value="${P(o.id)}" ${o.id===Pe?"selected":""}>${P(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pji-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${i.map(o=>`<option value="${P(o.id)}" ${o.id===ve?"selected":""}>${P(o.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary flex items-center gap-xs cursor-pointer">
            <input type="checkbox" id="pji-f-pend" ${pe?"checked":""}> SOLO PENDIENTES / REVISIÓN
          </label>
        </div>
        <div class="flex-1"></div>
      </div>

      <div class="bg-surface border border-outline-variant overflow-hidden rounded overflow-x-auto">
        <table class="w-full zebra-table border-collapse">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Ruta</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Origen</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Destino</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo de Camión</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Peaje Ida</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Peaje Vuelta</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">KM</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-center">Estado</th>
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${S.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas interregionales que coincidan con los filtros.</td></tr>':S.map(({ruta:o,ejes:r,toll:d})=>{const t=n.find(A=>A.grupo===o.origen_grupo)||n.find(A=>A.centroIds.includes(o.origenId)),l=t?t.nombre:Te(e,o.origenId)||"",g=o.km!=null?o.km.toFixed(1)+" KM":"—";let b;return!d||!d.calculado_en?b='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':d.notFound||d.not_found?b='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':d.needs_review?b='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':b='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${d&&(d.notFound||d.not_found)?"border-b border-outline-variant bg-amber-50":d&&d.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${P(o.codigo||"")}</td>
                  <td class="p-md">${P(l)}</td>
                  <td class="p-md">${P(o.destino||"")}</td>
                  <td class="p-md">${et[r]}</td>
                  <td class="p-md w-32">${De(o.id,r,"peaje_ida",d?d.peaje_ida:0)}</td>
                  <td class="p-md w-32">${De(o.id,r,"peaje_vuelta",d?d.peaje_vuelta:0)}</td>
                  <td class="p-md text-right font-data-mono text-data-mono">${g}</td>
                  <td class="p-md text-center">${b}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${x>$e?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${$e} de ${x} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(o=>{o.addEventListener("change",r=>{const d=r.target.dataset.tollRoute,t=Number(r.target.dataset.tollEjes),l=r.target.dataset.tollField,g=r.target.value===""?0:Number(r.target.value);let b=ze(e,d,t);if(b||(b={id:`tj_${d}_${t}`,route_id:d,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(b)),b[l]=g,l==="peaje_ida"){b.peaje_vuelta=g;const h=a.querySelector(`[data-toll-route="${d}"][data-toll-ejes="${t}"][data-toll-field="peaje_vuelta"]`);h&&(h.value=g)}b.needs_review=!1,b.updated_at=new Date().toISOString(),q(e)})}),document.getElementById("pji-f-comuna").addEventListener("change",o=>{Pe=o.target.value,Ee(a,e,s)}),document.getElementById("pji-f-origen").addEventListener("change",o=>{ve=o.target.value,Ee(a,e,s)}),document.getElementById("pji-f-pend").addEventListener("change",o=>{pe=o.target.checked,Ee(a,e,s)}),document.getElementById("pji-kpi-pendientes").addEventListener("click",()=>{pe=!pe,pe&&(ye=!1),Ee(a,e,s)}),document.getElementById("pji-kpi-revision").addEventListener("click",()=>{ye=!ye,ye&&(pe=!1),Ee(a,e,s)})}const xa={2:["5T","10T"],3:["15T","28T"]};function ha(a,e){const s=W(a),m=["RUTA","ORIGEN","DESTINO","TIPO_CAMION","PEAJE_IDA","PEAJE_VUELTA"],n=[];for(const{ruta:i,ejes:c,toll:p}of e){const f=s.find(_=>_.grupo===i.origen_grupo)||s.find(_=>_.centroIds.includes(i.origenId)),u=f?f.nombre:Te(a,i.origenId)||"",C=p?Math.round(p.peaje_ida||0):0,j=p?Math.round(p.peaje_vuelta||0):0;for(const _ of xa[c]||[et[c]])n.push([i.codigo,u,i.destino||"",_,C,j])}Re(`peajes_rutas_${Date.now()}.csv`,ke(m,n)),B("Archivo CSV de peajes exportado")}function ls(a){const e=a.routeTolls||[];if(e.length===0){B("No hay datos en cache de API para exportar.","info");return}const s=["ROUTE_ID","EJES","PEAJE_IDA","PEAJE_VUELTA","KM_IDA","KM_VUELTA","NEEDS_REVIEW","CALCULADO_EN"],m=e.map(n=>[n.route_id,n.ejes,Math.round(n.peaje_ida||0),Math.round(n.peaje_vuelta||0),n.km_ida!=null?n.km_ida:"",n.km_vuelta!=null?n.km_vuelta:"",n.needs_review?1:0,n.calculado_en||""]);Re(`route_tolls_cache_${Date.now()}.csv`,ke(s,m)),B(`Cache API exportado: ${m.length} registros.`)}function cs(a,e){const s=new FileReader;s.onload=function(m){try{const n=new TextDecoder("utf-8").decode(m.target.result),i=He(n);if(i.length===0){B("El archivo CSV está vacío.","error");return}e.routeTolls=e.routeTolls||[];let c=0;i.forEach(p=>{const f=(Y(p,"route_id","ROUTE_ID")||"").trim(),u=Number(Y(p,"ejes","EJES"));if(!f||!u)return;let C=e.routeTolls.find(N=>N.route_id===f&&Number(N.ejes)===u);C||(C={id:`tj_${f}_${u}`,route_id:f,ejes:u,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(C)),C.peaje_ida=Number(Y(p,"peaje_ida","PEAJE_IDA"))||0,C.peaje_vuelta=Number(Y(p,"peaje_vuelta","PEAJE_VUELTA"))||0;const j=Number(Y(p,"km_ida","KM_IDA")),_=Number(Y(p,"km_vuelta","KM_VUELTA"));isNaN(j)||(C.km_ida=j),isNaN(_)||(C.km_vuelta=_),C.needs_review=Number(Y(p,"needs_review","NEEDS_REVIEW"))===1,C.calculado_en=Y(p,"calculado_en","CALCULADO_EN")||new Date().toISOString(),C.updated_at=new Date().toISOString(),c++}),q(e,{syncOnly:["routeTolls"]}),B(`Cache API importado: ${c} registros actualizados/insertados.`)}catch(n){B("Error al importar cache: "+(n.message||n),"error")}},s.readAsArrayBuffer(a)}function St(a){return new Promise(e=>setTimeout(e,a))}async function At(a,e,s,m){const{data:n,error:i}=await Kt.functions.invoke("google-distance",{body:{originLat:a,originLng:e,destLat:s,destLng:m}});if(i)throw i;if(n&&n.error)throw new Error(n.error);return n}function va(a,e,s,m,n){a.routeTolls=a.routeTolls||[];let i=a.routeTolls.find(p=>p.route_id===e&&Number(p.ejes)===s);i||(i={id:`tj_${e}_${s}`,route_id:e,ejes:s,peaje_ida:0,peaje_vuelta:0,needs_review:!1},a.routeTolls.push(i));const c=new Date().toISOString();return i.peaje_ida=Math.round(m||0),i.peaje_vuelta=Math.round(n||0),i.needs_review=!1,i.calculado_en=c,i.updated_at=c,i}function ya(a,e,s){const m=(a.transportZones||[]).find(u=>u.zona===s),n=a.routes||[],i=n.filter(u=>u.activo&&u.origenId===e&&u.id_zona_transporte===s);let c=[];if(m&&m.comuna){const u=(a.transportZones||[]).filter(C=>C.tipo==="Sector"&&C.comuna===m.comuna&&C.zona!==s).map(C=>C.zona);u.length&&(c=n.filter(C=>C.activo&&C.origenId===e&&u.includes(C.id_zona_transporte)))}const p=[...i,...c],f=new Set;return p.filter(u=>f.has(u.id)?!1:(f.add(u.id),!0))}function $a(a){const e=(Y(a,"id_centro_origen","centro_origen","id_centro","centro")||"").toString().trim(),s=(Y(a,"id_zona_transporte","zona_transporte","id_zona","zona")||"").toString().trim(),m=Number((Y(a,"eje","ejes")||"").toString().trim()),n=Number(Y(a,"peaje_ida","valor_peaje_ida","peajeida"))||0,i=Number(Y(a,"peaje_vuelta","valor_peaje_vuelta","peajevuelta"))||0;return{centroId:e,zonaId:s,ejes:m,peajeIda:n,peajeVuelta:i}}function Ea(a){const e=["id_centro_origen","centro_origen","id_zona_transporte","comuna","eje","peaje_ida","peaje_vuelta"],s=new Map;(a.routes||[]).filter(n=>n.activo&&n.origenId&&n.id_zona_transporte).forEach(n=>{const i=(a.transportZones||[]).find(p=>p.zona===n.id_zona_transporte);if(i&&i.tipo==="Sector")return;const c=`${n.origenId}__${n.id_zona_transporte}`;s.has(c)||s.set(c,{centroId:n.origenId,zonaId:n.id_zona_transporte,comuna:n.comuna||(i?i.comuna:"")||""})});const m=[];s.forEach(n=>{[2,3].forEach(i=>{m.push([n.centroId,Te(a,n.centroId)||"",n.zonaId,n.comuna,i,0,0])})}),Re(`plantilla_peajes_por_comuna_${Date.now()}.csv`,ke(e,m)),B("Plantilla de carga masiva de peajes por comuna descargada")}function ds(a,e,s){const m=document.createElement("div");m.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",m.innerHTML=`
    <div class="bg-white rounded-lg shadow-xl p-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
      <div class="flex items-center gap-sm mb-md">
        <span class="material-symbols-outlined text-primary">upload_file</span>
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">Carga Masiva de Peajes por Comuna</h3>
      </div>
      <p class="text-[12px] text-secondary mb-sm">
        Suba un CSV con el valor de peaje por <b>Centro de Origen + Zona de Transporte (comuna)</b> y tipo de eje.
        El valor se aplicará a todas las rutas activas de ese centro y comuna, incluyendo las rutas de tipo
        <b>Sector</b> que pertenezcan a la misma comuna.
      </p>
      <p class="text-[12px] text-secondary mb-md">
        Columnas requeridas: <code>id_centro_origen</code>, <code>id_zona_transporte</code>, <code>eje</code> (2 o 3),
        <code>peaje_ida</code>, <code>peaje_vuelta</code>.
      </p>
      <div class="flex flex-wrap gap-sm mb-md">
        <button id="pjc-plantilla" class="bg-surface-container-high hover:bg-surface-container text-on-surface font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase">
          <span class="material-symbols-outlined text-[18px]">download</span> Descargar Plantilla
        </button>
        <label class="bg-primary hover:bg-[#930007] text-white font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase cursor-pointer">
          <span class="material-symbols-outlined text-[18px]">attach_file</span> Elegir Archivo CSV
          <input id="pjc-file" type="file" accept=".csv" class="hidden">
        </label>
      </div>
      <div id="pjc-preview"></div>
      <div class="flex justify-end gap-sm mt-md">
        <button id="pjc-cancel" class="bg-surface-container-high hover:bg-surface-container text-on-surface font-bold px-md py-sm rounded text-[12px] uppercase">Cerrar</button>
        <button id="pjc-importar" class="bg-primary hover:bg-[#930007] text-white font-bold px-md py-sm rounded text-[12px] uppercase opacity-50 cursor-not-allowed" disabled>Importar</button>
      </div>
    </div>`,document.body.appendChild(m);let n=[];m.querySelector("#pjc-cancel").addEventListener("click",()=>m.remove()),m.querySelector("#pjc-plantilla").addEventListener("click",()=>Ea(e));function i(){const c=n.filter(u=>!u.error),p=c.reduce((u,C)=>u+C.rutas.length,0);m.querySelector("#pjc-preview").innerHTML=`
      <div class="border border-outline-variant rounded overflow-hidden overflow-x-auto max-h-64">
        <table class="w-full text-[12px] zebra-table border-collapse">
          <thead>
            <tr class="bg-surface-container-high text-left">
              <th class="p-sm">Centro</th>
              <th class="p-sm">Zona / Comuna</th>
              <th class="p-sm text-center">Eje</th>
              <th class="p-sm text-right">Peaje Ida</th>
              <th class="p-sm text-right">Peaje Vuelta</th>
              <th class="p-sm text-center">Rutas Afectadas</th>
              <th class="p-sm">Estado</th>
            </tr>
          </thead>
          <tbody>
            ${n.map(u=>`<tr class="${u.error?"bg-red-50":""}">
              <td class="p-sm">${P(u.centroNombre)}</td>
              <td class="p-sm">${P(u.zonaNombre)} <span class="text-secondary">(${P(u.zonaId)})</span></td>
              <td class="p-sm text-center">${u.ejes||"—"}</td>
              <td class="p-sm text-right">${V(u.peajeIda)}</td>
              <td class="p-sm text-right">${V(u.peajeVuelta)}</td>
              <td class="p-sm text-center">${u.error?"—":u.rutas.length}</td>
              <td class="p-sm">${u.error?`<span class="text-red-700">${P(u.error)}</span>`:'<span class="text-green-700">OK</span>'}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="text-[11px] text-secondary mt-sm">${c.length} de ${n.length} fila(s) válida(s) · ${p} registro(s) (ruta × eje) serán actualizados.</p>
    `;const f=m.querySelector("#pjc-importar");c.length>0?(f.disabled=!1,f.classList.remove("opacity-50","cursor-not-allowed")):(f.disabled=!0,f.classList.add("opacity-50","cursor-not-allowed"))}m.querySelector("#pjc-file").addEventListener("change",c=>{const p=c.target.files[0];if(!p)return;const f=new FileReader;f.onload=u=>{const C=u.target.result;let j=new TextDecoder("utf-8").decode(C);j.includes("�")&&(j=new TextDecoder("windows-1252").decode(C)),n=He(j).map(N=>{const{centroId:w,zonaId:k,ejes:x,peajeIda:S,peajeVuelta:o}=$a(N),r=(e.logisticsCentres||[]).find(g=>g.id===w),d=(e.transportZones||[]).find(g=>g.zona===k);let t="";!w||!r?t="Centro origen no encontrado":!k||!d?t="Zona de transporte no encontrada":x!==2&&x!==3&&(t="Eje inválido (debe ser 2 o 3)");const l=t?[]:ya(e,w,k);return!t&&l.length===0&&(t="Sin rutas activas para este centro y comuna"),{centroId:w,zonaId:k,ejes:x,peajeIda:S,peajeVuelta:o,rutas:l,error:t,centroNombre:r?r.nombre:w||"—",zonaNombre:d?d.comuna||d.denominacion||k:k||"—"}}),i()},f.readAsArrayBuffer(p)}),m.querySelector("#pjc-importar").addEventListener("click",()=>{const c=n.filter(f=>!f.error);if(c.length===0)return;let p=0;c.forEach(f=>{f.rutas.forEach(u=>{va(e,u.id,f.ejes,f.peajeIda,f.peajeVuelta),p++})}),q(e,{syncOnly:["routeTolls"]}),m.remove(),B(`Carga masiva de peajes por comuna aplicada: ${p} registro(s) actualizado(s) en ${c.length} fila(s).`),le(a,e,s)})}function Ca(a){const e=document.createElement("div");return e.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center",e.innerHTML=`
    <div class="bg-white rounded-lg shadow-xl p-lg w-full max-w-md">
      <div class="flex items-center gap-sm mb-md">
        <span class="material-symbols-outlined text-primary">toll</span>
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">Calculando Peajes…</h3>
      </div>
      <p id="ptj-status" class="text-[12px] text-secondary mb-sm break-all">Iniciando…</p>
      <div class="w-full bg-surface-container-high rounded-full h-3 overflow-hidden mb-sm">
        <div id="ptj-bar" class="bg-primary h-3 rounded-full transition-all" style="width:0%"></div>
      </div>
      <p id="ptj-count" class="text-[11px] text-secondary text-right mb-md">0 / ${a}</p>
      <button id="ptj-cancel" class="w-full bg-surface-container-high hover:bg-surface-container text-on-surface font-bold px-md py-sm rounded text-[12px] uppercase">Cancelar</button>
    </div>`,document.body.appendChild(e),{cancelBtn:e.querySelector("#ptj-cancel"),update(s,m,n){e.querySelector("#ptj-status").textContent=n,e.querySelector("#ptj-count").textContent=`${s} / ${m}`,e.querySelector("#ptj-bar").style.width=`${m>0?Math.round(s/m*100):0}%`},close(){e.remove()}}}async function ps(a,e,s,m){if(!m||m.length===0){B("No hay rutas para calcular KM","error");return}const n=m.filter(_=>!(e.routeTolls||[]).find(w=>w.route_id===_.id&&w.km_ida!=null)),i=n.filter(_=>_.lat!=null&&_.lon!=null),c=n.length-i.length,p=m.length-n.length;if(i.length===0){const _=p===m.length?"Todas las rutas seleccionadas ya tienen KM calculado (cache).":"No hay rutas con coordenadas para calcular KM.";B(_,"info");return}const f=p>0?`
${p} ruta(s) ya tienen KM y serán omitidas (cache).`:"",u=c>0?`
${c} ruta(s) sin coordenadas serán omitidas.`:"";if(!await Xe(`Se calcularán KMs (vía Google Distance Matrix) para ${i.length} ruta(s).${f}${u}

¿Continuar?`))return;const C=Ca(i.length);let j=!1;C.cancelBtn.addEventListener("click",()=>{j=!0}),e.routeTolls=e.routeTolls||[];for(let _=0;_<i.length&&!j;_++){const N=i[_],k=(N.origen_grupo?(e.logisticsCentres||[]).find(x=>x.origen_grupo===N.origen_grupo&&x.lat!=null):null)||(e.logisticsCentres||[]).find(x=>x.id===N.origenId);if(C.update(_,i.length,`${N.codigo} — ${N.destino||""}`),!k||k.lat==null||k.lon==null){console.warn("Centro sin coordenadas para KM:",k?.id,k?.nombre);continue}try{const x=await At(k.lat,k.lon,N.lat,N.lon);await St(300);const S=await At(N.lat,N.lon,k.lat,k.lon);await St(300),[2,3].forEach(o=>{let r=e.routeTolls.find(d=>d.route_id===N.id&&Number(d.ejes)===o);r||(r={id:`tj_${N.id}_${o}`,route_id:N.id,ejes:o,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(r)),r.km_ida=x?x.distanceKm:null,r.km_vuelta=S?S.distanceKm:null,r.updated_at=new Date().toISOString()})}catch(x){console.error("Error calculando KM para",N.codigo,x)}(_+1)%10===0&&q(e,{syncOnly:["routeTolls"]})}C.update(i.length,i.length,j?"Cancelado":"Finalizado"),q(e,{syncOnly:["routeTolls"]}),C.close(),B(j?"Cálculo de KM cancelado (avance guardado)":"Cálculo de KM finalizado"),le(a,e,s)}function at(a,e,s){const m=e.routes;a.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
        <span class="material-symbols-outlined text-primary">edit_road</span>
        <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Registro Manual de Plazas de Peaje (Respaldo)</h2>
      </div>
      <p class="text-[12px] text-secondary mb-md">Este registro detallado por plaza de peaje se usa como respaldo del Motor de Costo solo cuando una ruta no tiene un cálculo automático (sección anterior). Los cobros aquí son simétricos (Ida y Vuelta procesan el mismo valor). Mapeo fijo de ejes: 5.000 y 10.000 kg = 2 ejes · 15.000 y 28.000 kg = 3 ejes.</p>

      <form id="pj-form" class="grid grid-cols-1 md:grid-cols-6 gap-sm items-end mb-md">
        <div class="md:col-span-2 space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">RUTA</label>
          <select id="pj-ruta" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white" required>
            ${m.map(n=>`<option value="${n.id}">${n.codigo} — ${n.destino}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">EJES</label>
          <select id="pj-ejes" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white">
            <option value="2">2 Ejes</option>
            <option value="3">3 Ejes</option>
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CONCESIONARIA</label>
          <input id="pj-conc" type="text" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white" placeholder="Ej: Autopista Central" required>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">PLAZA DE PEAJE</label>
          <input id="pj-plaza" type="text" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white" placeholder="Ej: Pórtico Lampa" required>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">VALOR PEAJE (CLP)</label>
          <div class="flex gap-xs">
            <input id="pj-valor" type="number" min="0" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white" placeholder="0" required>
            <button type="submit" class="bg-primary hover:bg-[#930007] text-white font-bold px-md py-sm rounded shrink-0">
              <span class="material-symbols-outlined text-[18px]">add</span>
            </button>
          </div>
        </div>
      </form>

      <div class="flex items-center gap-md bg-surface-container-low p-md rounded mb-md">
        <span class="material-symbols-outlined text-secondary">upload_file</span>
        <div class="flex-1">
          <p class="font-body-md text-body-md font-bold text-on-surface">Carga masiva CSV</p>
          <p class="text-[11px] text-secondary">Columnas: Centro_Origen, Comuna_Destino, Id_Ruta, Ejes, Concesionaria, Plaza_Peaje, Valor_Peaje</p>
        </div>
        <input type="file" id="pj-csv" accept=".csv" class="text-[12px]">
      </div>
    </div>

    <div class="bg-surface border border-outline-variant overflow-hidden rounded">
      <table class="w-full zebra-table border-collapse">
        <thead>
          <tr class="bg-surface-container-high text-left border-b border-outline-variant">
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Ruta</th>
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Ejes</th>
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Concesionaria</th>
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Plaza de Peaje</th>
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Valor Ida</th>
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Valor Vuelta</th>
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-center">Acciones</th>
          </tr>
        </thead>
        <tbody class="font-body-md text-body-md">
          ${(s.peajes||[]).length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">No hay peajes registrados.</td></tr>':s.peajes.map(n=>{const i=m.find(c=>c.id===n.rutaId);return`<tr class="border-b border-outline-variant">
                <td class="p-md">${i?`${i.codigo} — ${i.destino}`:"(ruta eliminada)"}</td>
                <td class="p-md font-data-mono text-data-mono">${n.ejes}</td>
                <td class="p-md">${n.concesionaria}</td>
                <td class="p-md">${n.plazaPeaje}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${V(n.valorPeaje)}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${V(n.valorPeaje)}</td>
                <td class="p-md text-center">
                  <button class="pj-del text-secondary hover:text-primary" data-id="${n.id}" title="Eliminar">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>
  `,document.getElementById("pj-form").addEventListener("submit",n=>{n.preventDefault(),s.peajes=s.peajes||[],s.peajes.push({id:"pj"+Date.now(),rutaId:document.getElementById("pj-ruta").value,ejes:Number(document.getElementById("pj-ejes").value),concesionaria:document.getElementById("pj-conc").value.trim(),plazaPeaje:document.getElementById("pj-plaza").value.trim(),valorPeaje:Number(document.getElementById("pj-valor").value)||0}),q(e),B("Peaje agregado correctamente"),at(a,e,s)}),document.querySelectorAll(".pj-del").forEach(n=>{n.addEventListener("click",()=>{s.peajes=s.peajes.filter(i=>i.id!==n.dataset.id),q(e),at(a,e,s)})}),document.getElementById("pj-csv").addEventListener("change",n=>{const i=n.target.files[0];i&&We(i,c=>{let p=0;s.peajes=s.peajes||[],c.forEach(f=>{const u=(f.Id_Ruta||"").trim(),C=e.routes.find(j=>j.codigo.toLowerCase()===u.toLowerCase()||j.id===u);C&&(s.peajes.push({id:"pj"+Date.now()+Math.random().toString(16).slice(2),rutaId:C.id,ejes:Number(f.Ejes)||2,concesionaria:f.Concesionaria||"",plazaPeaje:f.Plaza_Peaje||"",valorPeaje:Number(f.Valor_Peaje)||0}),p++)}),q(e),B(`${p} peajes cargados desde CSV`),at(a,e,s)})})}function us(a,e,s){return`<input type="number" step="any" class="${Ae}" data-truck-id="${a}" data-truck-field="${e}" value="${s??0}">`}function _a(a,e,s){const m=new Set([e,s]),n=a.filter(u=>m.has(u.ruta?.origen_grupo)),i=a.filter(u=>!m.has(u.ruta?.origen_grupo)),c=["km","item1_peajes","combIda","combVuelta","item3_soapKm","item4_seguroKm","item5_mantKm","item6_neumKm","item7_gpsKm","item8_choferBaseDiario","item9_varChofer","costoVuelta","item10_costoRutaTotal","item11_costoKmFinal","factorRuta"],p=new Map;n.forEach(u=>{const C=`${u.ruta.id_zona_transporte||u.ruta.destino||u.ruta.codigo}__${u.capKg||""}`;p.has(C)||p.set(C,[]),p.get(C).push(u)});const f=[...p.values()].map(u=>{if(u.length===1)return u[0];const C=u[0],j=N=>u.reduce((w,k)=>w+(Number(k[N])||0),0)/u.length,_={...C};return c.forEach(N=>{_[N]=j(N)}),_.ruta={...C.ruta,origen_grupo:e,codigo:u.map(N=>N.ruta.codigo).join("/"),destino:C.ruta.destino,_allCodigos:u.map(N=>N.ruta.codigo),_allIds:u.map(N=>N.ruta.id).filter(Boolean)},_._merged=!0,_});return[...i,...f]}function Be(a){const e=ne(a).historico||[];if(!e.length)return null;const s=(a.routes||[]).filter(j=>j.activo),m=W(a),n=["1001","1002","1003"],i=["1005"],c=m.find(j=>j.centroIds.some(_=>n.includes(String(_)))),p=m.find(j=>j.centroIds.some(_=>i.includes(String(_)))),f=!1,u=new Map;s.forEach(j=>{j.id&&u.set(String(j.id).toUpperCase(),j),j.codigo&&u.set(String(j.codigo).toUpperCase(),j)});const C={};return m.forEach(j=>{if(f&&p&&j.grupo===p.grupo)return;const _=f&&c&&j.grupo===c.grupo?[c,p]:[j],N=new Set(_.map(l=>l.grupo)),w=new Set(_.flatMap(l=>(l.centroIds||[]).map(String))),k=s.filter(l=>(l.tipo||"").toLowerCase()!=="comuna"||l.clasificRuta!=="Regional"?!1:l.origen_grupo?N.has(l.origen_grupo):w.has(String(l.origenId))),x=new Set;k.forEach(l=>{l.id&&x.add(String(l.id).toUpperCase()),l.codigo&&x.add(String(l.codigo).toUpperCase())});const S=new Map((a.transportZones||[]).map(l=>[l.zona,l])),o=new Map;k.forEach(l=>{const g=(l.comuna||l.destino||"").trim().toLowerCase();g&&!o.has(g)&&o.set(g,l.id_zona_transporte||(l.destino||"").trim().toUpperCase())});const r=new Map;if(e.forEach(l=>{const g=String(l.idRuta).toUpperCase();let b=u.get(g),h;if(b&&x.has(g))h=b.id_zona_transporte||(b.destino||"").trim().toUpperCase()||l.idRuta;else if(b&&(b.tipo||"").toLowerCase()==="sector"){const y=(S.get(b.id_zona_transporte)?.comuna||"").trim().toLowerCase(),I=y?o.get(y):null;if(!I)return;h=I,b=k.find($=>($.id_zona_transporte||($.destino||"").trim().toUpperCase())===I)||b}else return;r.has(h)||r.set(h,{ton:0,rutas:new Map});const R=r.get(h);R.ton+=l.ton,R.rutas.has(b.id)||R.rutas.set(b.id,b)}),f&&_.length>1){const l=new Map;for(const[g,b]of r.entries()){const h=([...b.rutas.values()][0]?.destino||"").trim().toUpperCase();h&&(l.has(h)||l.set(h,[]),l.get(h).push(g))}for(const g of l.values()){if(g.length<=1)continue;const b=g[0],h=r.get(b);for(const R of g.slice(1)){const A=r.get(R);h.ton+=A.ton,A.rutas.forEach((y,I)=>{h.rutas.has(I)||h.rutas.set(I,y)}),r.delete(R)}}}let d=0,t=0;for(const l of r.values()){const g=[...l.rutas.values()][0];["ISLA","EXTREMA"].includes((g?.caracteristica||"").toUpperCase())?t+=l.ton:d+=l.ton}for(const l of r.values()){const g=[...l.rutas.values()][0],h=["ISLA","EXTREMA"].includes((g?.caracteristica||"").toUpperCase())?t:d,R=h>0?Math.round(l.ton/h*1e4)/100:0,A={pct:R,peso:R/100};l.rutas.forEach(y=>{y.id&&(C[y.id]=A),y.codigo&&(C[y.codigo]=A)})}}),C}async function wa(a,e){const s=ne(a);if(!s.historico?.length){const f=await Ce();f?.length&&(s.historico=f)}const m=Be(a);if(!m||!Object.keys(m).length)return!1;const n=e.participacionRutas||{},i=Object.keys(m),c=Object.keys(n);return i.length===c.length&&i.every(f=>n[f]&&Math.abs(Number(n[f].pct)-m[f].pct)<.005)?!1:(e.participacionRutas=m,ft("editar")&&q(a,{syncOnly:["tariffConfig"]}),Ve(a,e,""),!0)}async function ja(a,e){if(!ne(a).historico?.length){const n=await Ce();n?.length&&(ne(a).historico=n)}const s=Be(a);s&&Object.keys(s).length>0&&(e.participacionRutas=s,q(a,{syncOnly:["tariffConfig"]}));const m=Ve(a,e,"");B(`Ponderados actualizados — ${m.size} tipo(s) de camión`)}let st={};function Ve(a,e,s=""){const m=W(a),n=s?m.filter(o=>o.grupo===s):m,i=pt(a,e),c=e.participacionRutas||{},p=Object.keys(c).length>0?c:Be(a)||{},f=new Set;let u=!1;const C=["SANTIAGO","SAN BERNARDO"],j=m.find(o=>o.grupo==="SANTIAGO"),_=m.find(o=>o.grupo==="SAN BERNARDO");function N(o){const r=o.filter(g=>(g.ruta.caracteristica||"NORMAL").toUpperCase()==="NORMAL"),d=o.filter(g=>(g.ruta.caracteristica||"NORMAL").toUpperCase()!=="NORMAL");function t(g){let b=0;const h=g.reduce((R,A)=>{const y=p[A.ruta.id]||p[A.ruta.codigo]||(A.ruta._allCodigos||[]).reduce(($,D)=>$||p[D],null)||(A.ruta._allIds||[]).reduce(($,D)=>$||p[D],null),I=Number(y?.pct)||0;return b+=I,R+(A.item11_costoKmFinal||0)*I},0);return b>0?h/b:0}function l(g){return g.length?g.reduce((b,h)=>b+(h.item11_costoKmFinal||0),0)/g.length:0}return{pondNorm:Math.round(t(r))||Math.round(l(r)),promNorm:Math.round(l(r)),pondEsp:Math.round(t(d))||Math.round(l(d)),promEsp:Math.round(l(d)),hasEsp:d.length>0,hasItems:o.length>0}}const w=o=>(o.ruta.tipo||"").toUpperCase()==="COMUNA"&&o.ruta.clasificRuta==="Regional",k=(o,r)=>i.filter(d=>d.ruta.origen_grupo===o&&d.capKg===r&&w(d)),x=o=>{const r=o.filter(d=>Number(d)>0);return r.length?Math.round(r.reduce((d,t)=>d+t,0)/r.length):0};st={};const S=new Set(n.map(o=>o.grupo==="SAN BERNARDO"&&j?"SANTIAGO":o.grupo));return m.filter(o=>S.has(o.grupo)).forEach(o=>{if(o.grupo==="SAN BERNARDO"&&j)return;const r=o.grupo==="SANTIAGO"&&!!_;(a.truckTypes||[]).filter(t=>t.Id_centro===o.repId).forEach(t=>{const l=Ne(t.type),g=[{grupo:o.grupo,items:k(o.grupo,l)}];r&&g.push({grupo:_.grupo,items:k(_.grupo,l)});const b=g.filter(y=>y.items.length>0);if(!b.length)return;f.add(t.id);const h=b.map(y=>({grupo:y.grupo,...N(y.items)})),R=h.filter(y=>y.hasEsp),A={pondNorm:x(h.map(y=>y.pondNorm)),promNorm:x(h.map(y=>y.promNorm)),pondEsp:x(R.map(y=>y.pondEsp)),promEsp:x(R.map(y=>y.promEsp)),hasEsp:R.length>0};r&&(st[t.id]=Object.fromEntries(h.map(y=>[y.grupo,{norm:y.pondNorm,esp:y.hasEsp?y.pondEsp:0}]))),t.ratePerKmPond!==A.pondNorm&&(t.ratePerKmPond=A.pondNorm,u=!0),t.ratePerKmProm!==A.promNorm&&(t.ratePerKmProm=A.promNorm,u=!0),t.ratePerKm!==A.pondNorm&&(t.ratePerKm=A.pondNorm,u=!0),A.hasEsp&&(t.ratePerKmExtrPond!==A.pondEsp&&(t.ratePerKmExtrPond=A.pondEsp,u=!0),t.ratePerKmExtrProm!==A.promEsp&&(t.ratePerKmExtrProm=A.promEsp,u=!0),t.ratePerKmExtrema!==A.pondEsp&&(t.ratePerKmExtrema=A.pondEsp,u=!0)),(t.rateAjustNorm===void 0||t.rateAjustNorm===null)&&(t.rateAjustNorm=A.pondNorm,u=!0),A.hasEsp&&(t.rateAjustEsp===void 0||t.rateAjustEsp===null)&&(t.rateAjustEsp=A.pondEsp,u=!0)})}),u&&q(a,{syncOnly:["truckTypes"]}),f}const E={centro:"all",draft:{},guardando:!1,refrescado:!1,reajuste:null,nuevos:[],quitar:new Set},Ke=["activo","uso_despacho","uso_retiro","consolidado","express"],Ue=(a,e)=>e==="consolidado"&&we(a)?a.consolidado===!0:a[e]!==!1,ot=(a,e)=>(a.truckTypes||[]).find(s=>s.id===e)||E.nuevos.find(s=>s.id===e),It=a=>qe(a).length+E.nuevos.length+E.quitar.size,Sa=["Kmbase","baseKM","baseRate","rateAjustNorm","rateAjustEsp"],rt=["entregas_incluidas","costo_entrega_adicional"];function Fe(a,e,s){if(rt.includes(e)){const m=a[e],n=s==null||s==="",i=m==null||m==="";return n||i?n&&i:Number(s)===Number(m)}return Number(s)===Number(ce(a,e))}const Tt=a=>["ISLA","EXTREMA"].includes(String(a.caracteristica||"").toUpperCase());function xe(a,e){const s=E.draft[a.id];return s&&e in s?s[e]:Ke.includes(e)?Ue(a,e)?1:0:e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function ce(a,e){return Ke.includes(e)?Ue(a,e)?1:0:e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function qe(a){const e=[];return Object.entries(E.draft).forEach(([s,m])=>{const n=ot(a,s);!n||E.quitar.has(s)||Object.entries(m).forEach(([i,c])=>{Fe(n,i,c)||e.push({t:n,c:i,v:c})})}),e}function ms(a){return Ie(a)}function Aa(a,e,s=null){const m=[];return Ie(a).forEach(n=>{s&&!s.has(n.grupo)||(a.truckTypes||[]).filter(i=>i.Id_centro===n.repId).sort((i,c)=>Ne(i.type)-Ne(c.type)).forEach(i=>{["baseKM"].forEach(c=>{const p=Number(ce(i,c))||0;p>0&&m.push({grupo:n.grupo,nombreTabla:n.nombreTabla,t:i,campo:c,actual:p,nuevo:Math.round(p*e)})})})}),m}function bs(a,e,s){e.forEach(m=>{m.nuevo!==Number(ce(m.t,m.campo))&&((E.draft[m.t.id]=E.draft[m.t.id]||{})[m.campo]=m.nuevo)}),E.centro="all",E.refrescado=!1,E.reajuste={...s,propuesto_at:new Date().toISOString()}}function Ie(a){const e=W(a),s=e.find(n=>n.grupo==="SANTIAGO"),m=e.find(n=>n.grupo==="SAN BERNARDO");return e.filter(n=>!(s&&m&&n.grupo==="SAN BERNARDO")).map(n=>({...n,gruposCalc:n.grupo==="SANTIAGO"&&m?["SANTIAGO","SAN BERNARDO"]:[n.grupo],nombreTabla:n.grupo==="SANTIAGO"&&m?"Santiago + San Bernardo":n.nombre,ids:n.grupo==="SANTIAGO"&&m?[...n.centroIds,...m.centroIds]:n.centroIds}))}function nt(a,e,s){const m=new Set(e.variables?.troncalesRoutes||[]);return(a.routes||[]).filter(n=>n.activo&&n.clasificRuta==="Regional"&&!m.has(n.codigo)&&s.includes(n.origen_grupo))}function Nt(a,e){if(!qe(a).length)return"";const m=new Set(e.variables?.troncalesRoutes||[]),n={},i={};return Ie(a).forEach(c=>{const p=(a.truckTypes||[]).filter(u=>u.Id_centro===c.repId);if(!p.some(u=>E.draft[u.id]))return;const f=nt(a,e,c.gruposCalc);p.forEach(u=>{const C={...u};Sa.forEach(j=>{E.draft[u.id]&&j in E.draft[u.id]&&(C[j]=E.draft[u.id][j])}),f.forEach(j=>{const _=j.codigo+"||"+u.type;n[_]=mt(a,e,j,u,m),i[_]=mt(a,e,j,C,m)})})}),ta(n,i,"ZCAP regionales")}function Ia(a,e,s,m=new Map){let n=0;return Ie(a).forEach(i=>{if(s?!s.has(i.grupo):E.centro!=="all"&&E.centro!==i.grupo)return;const c=nt(a,e,i.gruposCalc).filter(p=>(p.tipo||"").toUpperCase()==="COMUNA"&&Number(p.km)>0);c.length&&(a.truckTypes||[]).filter(p=>p.Id_centro===i.repId).forEach(p=>{const f=Ne(p.type);if(!f||!Le(p))return;const u=xe(p,"Kmbase"),C=xe(p,"baseRate"),_=(m.has(p.id)?m.get(p.id):Number(xe(p,"baseKM"))||0)+C,N=c.map(d=>({x:Math.max(0,Number(d.km)-u),y:Vt(a,e,d,f).zcap||0,e:Tt(d)})).filter(d=>d.y>0&&d.x>0),w=d=>{const t=d.reduce((l,g)=>l+g.x*g.x,0);return t>0?d.reduce((l,g)=>l+g.x*(g.y-_),0)/t:0},k=N.filter(d=>!d.e),x=N.filter(d=>d.e);if(!k.length)return;const S=w(k);if(!(S>0)||!isFinite(S))return;let o=x.length?w(x):0;x.length&&!(o>0)&&(o=S);const r={rateAjustNorm:Math.round(S)};x.length&&(r.rateAjustEsp=Math.round(o)),Object.entries(r).forEach(([d,t])=>{Number(t)!==Number(ce(p,d))?((E.draft[p.id]=E.draft[p.id]||{})[d]=t,n++):E.draft[p.id]&&delete E.draft[p.id][d]})})}),n}function kt(a,e,s){const m=Ve(e,s),n=ft("editar"),i=Ie(e);aa(s),ia();const c=ra(()=>{if(!a.isConnected){c();return}xt(a,p)});if(Qe()===void 0&&oa().catch(x=>console.warn("Tarifa vigente:",x.message||x)),!document.getElementById("tc-flag-css")){const x=document.createElement("style");x.id="tc-flag-css",x.textContent=".tc-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 0 4px}.tc-step{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid #e3e5e8;border-radius:8px;background:#fff;font-size:12.5px;color:#5c5f61}.tc-step b{display:block;color:#1b1c1d;font-size:13px}.tc-step small{display:block;line-height:1.35}.tc-step-n{flex:0 0 26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:700;background:#eef0f2;color:#5c5f61}.tc-step-n .material-symbols-outlined{font-size:17px}.tc-step.is-ok .tc-step-n{background:#dcfce7;color:#15803d}.tc-step.is-on{border-color:#f59e0b;background:#fffbeb}.tc-step.is-on .tc-step-n{background:#f59e0b;color:#fff}.tt-prop-op{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:none;background:none;padding:8px 10px;border-radius:6px;cursor:pointer;color:inherit;font:inherit}.tt-prop-op:hover{background:#f3f4f6}.tt-prop-op b{display:block;font-size:13px}.tt-prop-op small{display:block;font-size:11.5px;color:#5c5f61}@media(max-width:900px){.tc-flow{grid-template-columns:1fr 1fr}}.tc-flags{display:flex;gap:4px;flex-wrap:nowrap}.tc-flag{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:2px 6px;border-radius:10px;background:#eef0f2;color:#5c5f61;cursor:pointer;white-space:nowrap}.tc-flag.is-on{background:#dbeafe;color:#1e3a8a}.tc-flag input{margin:0;width:12px;height:12px}",document.head.appendChild(x)}function p(){const x=qe(e),S=E.centro==="all"?i:i.filter(o=>o.grupo===E.centro);a.innerHTML=`<div class="sv-view">
      ${Yt(It(e),Nt(e,s),E.guardando)}
      ${f()}
      ${E.reajuste&&x.length?`<div class="vt-note is-info"><span class="material-symbols-outlined">percent</span><span>Propuesta: costo base con <b>reajuste por índices ${E.reajuste.reajuste>=0?"+":""}${J(E.reajuste.reajuste*100,2)}%</b> (factor ${J(E.reajuste.factor,4)} · ${K(E.reajuste.base)} → ${K(E.reajuste.corte)}) en ${K((E.reajuste.grupos||[]).join(", "))}. Revisa el impacto y guarda para aplicarla; al guardar queda en el historial del reajuste.</span></div>`:""}
      <div class="sv-vhead">
        <div style="min-width:0"><h1 class="sv-h1">Tarifas por Camión</h1>
          <div class="sv-desc">Flota y tarifas km por centro. Definen el costo (ZCAP) de las rutas regionales.</div></div>
        <div class="sv-actions">${n?`<button class="sv-btn-p" data-chip id="tt-proponer" title="Costo base reajustado por índices + tarifa km desde el Motor de Costos. Queda como cambio sin guardar">
          <span class="material-symbols-outlined">auto_fix_high</span>Proponer valores</button>`:""}</div>
      </div>
      ${Wt("transporte","camiones")}
      <div class="sv-filters"><div class="sv-frow"><span class="sv-flbl">Centro origen</span>
        <button class="sv-chip ${E.centro==="all"?"is-on":""}" data-chip data-tccentro="all">Todos</button>
        ${i.map(o=>`<button class="sv-chip ${E.centro===o.grupo?"is-on":""}" data-chip data-tccentro="${K(o.grupo)}">${K(o.nombreTabla)}</button>`).join("")}
      </div></div>
      ${S.map(o=>u(o)).join("")}
    </div>`,j()}function f(){const x=Qe(),S=It(e),o=x&&x.data&&x.data.truckTypes||[],r=new Map(o.map(b=>[b.id,b])),d=x?la(e,x).length+(e.truckTypes||[]).filter(b=>!r.has(b.id)).length+o.filter(b=>!(e.truckTypes||[]).some(h=>h.id===b.id)).length+(e.truckTypes||[]).filter(b=>r.has(b.id)&&Ke.some(h=>Ue(b,h)!==Ue(r.get(b.id),h))).length:0,t=S?2:d?3:0,l=$t(e),g=(b,h,R,A="")=>{const y=t===0||b<t?"ok":b===t||t===3&&b===4?"on":"";return`<div class="tc-step ${y?"is-"+y:""}"><span class="tc-step-n">${y==="ok"?'<span class="material-symbols-outlined">check</span>':b}</span>
        <div style="min-width:0"><b>${h}</b><small>${R}</small>${A}</div></div>`};return`<div class="tc-flow">
      ${g(1,"Editar","Flota, valores o «Proponer valores»")}
      ${g(2,"Guardar cambios",S?`${J(S)} ${S===1?"cambio pendiente":"cambios pendientes"} en la barra amarilla`:l.at?`Último guardado ${fe(l.at)} · ${K(Et(l.by))}`:"Sin cambios pendientes")}
      ${g(3,"Cargar a SAP",d?"Descarga la carga SAP desde Tarifas Clientes · $/Kg":"Sin tarifas nuevas por cargar",d?'<button class="sv-btn" data-chip data-chain-go="tarifas-clientes|zfmp" style="margin-top:6px"><span class="material-symbols-outlined">upload_file</span>Ir a carga SAP</button>':"")}
      ${g(4,"Fijar vigentes",x?d?`Después de cargar en SAP · ${J(d)} ${d===1?"diferencia":"diferencias"} con la vigente del ${fe(x.fijada_at,!1)}`:`Vigente desde ${fe(x.fijada_at)}`:"Sin tarifa vigente registrada",d&&n&&!S?'<button class="sv-btn-p" data-chip data-vt-fijar style="margin-top:6px"><span class="material-symbols-outlined">verified</span>Fijar como vigentes</button>':"")}
    </div>`}function u(x){const S=nt(e,s,x.gruposCalc),o=S.some(Tt),r=S.map(v=>Number(v.km)||0).filter(v=>v>0),d=[...e.truckTypes||[],...E.nuevos].filter(v=>v.Id_centro===x.repId).sort((v,L)=>_e(v)-_e(L)),t=(v,L)=>{const U=st[v.id];if(!U||x.gruposCalc.length<2)return"";const T=U.SANTIAGO?.[L],M=U["SAN BERNARDO"]?.[L];return`<div class="sv-sub" style="font-size:10.5px;color:#5c5f61">Stgo ${T>0?he(T):"—"} · SB ${M>0?he(M):"—"}</div>`},l=Qe(),g=v=>l&&l.data?(l.data.truckTypes||[]).find(L=>L.id===v):null,b=(v,L,U)=>{if(!l)return"";const T=g(v.id);if(!T)return'<div class="vt-was">nuevo vs vigente</div>';const M=yt(T,L);return M===yt(v,L)?"":`<div class="vt-was" title="Tarifa vigente del ${fe(l.fijada_at)}">vigente ${U==="km"?J(M)+" km":he(M)}</div>`},h=(v,L,U,T)=>{const M=xe(v,L);if(Ze(v)){const O=bt(e,v),G=O?O.comp[L]:0,F=Number(M)>0;return Me(`${v.id}|${L}`,F?M:"",{changed:Number(M)!==Number(ce(v,L)),unit:U,w:T,disabled:!n,placeholder:J(G),label:`${v.type} ${L}`})+(F?`<div class="vt-was" title="Valor manual; vacío = interpolado">interp. ${U==="km"?J(G)+" km":he(G)}</div>`:"")}return Me(`${v.id}|${L}`,M,{changed:Number(M)!==Number(ce(v,L)),unit:U,w:T,disabled:!n,label:`${v.type} ${L}`})+b(v,L,U)},R=(v,L)=>{const U=E.draft[v.id];return U&&L in U?U[L]:v[L]},A=(v,L,U,T)=>{const M=R(v,L);return Me(`${v.id}|${L}`,M==null||M===""?"":M,{changed:!Fe(v,L,M),unit:U,w:T,disabled:!n,placeholder:"—",label:`${v.type} ${L}`})},y=v=>{const L=R(v,"entregas_incluidas");return Me(`${v.id}|adic_desde`,L==null||L===""?"":Number(L)+1,{changed:!Fe(v,"entregas_incluidas",L),unit:"N°",w:"84px",disabled:!n,placeholder:"—",label:`${v.type} entrega adicional desde N°`})},I=(v,L,U,T,M=!1)=>{const O=Number(xe(v,L))===1,G=Number(xe(v,L))!==Number(ce(v,L));return`<label class="tc-flag ${O?"is-on":""}" style="${G?"outline:2px solid #f59e0b":""}" title="${K(T)}${M?" (siempre activo)":""}"><input type="checkbox" data-tcflag="${K(v.id)}|${L}" ${O?"checked":""} ${!n||M?"disabled":""}>${U}</label>`},$=v=>`<div class="tc-flags">${I(v,"activo","Activo",Le(v)?"Camión operativo en el centro. Inactivo: sale de Tarifas Rutas, Tarifas Clientes, carga SAP y Cotizador, pero sigue como referencia de cálculo para interpolar los camiones intermedios":"Camión operativo en el centro")}${I(v,"uso_despacho","Desp.","Despacho a clientes")}${I(v,"uso_retiro","Ret.","Retiros (fábrica / cliente)")}${I(v,"consolidado","Cons.",we(v)?"Consolidable: entra al $/kg y define la tarifa mínima del centro":"Consolidado ($/kg)")}${I(v,"express","Expr.","Express / exclusivo",we(v))}</div>`,D=$t(e,x.repId),z=["Tipo camión","Cap.","a. KM base","b. Costo base","c. T. base KM","d. Normal pond."].concat(o?["e. Esp. pond."]:[]).concat([`${o?"f":"e"}. Ajust. normal`]).concat(o?["g. Ajust. especial"]:[]).concat(["Entrega adic. desde N°","Costo entrega adic.","Uso"]);return`<div class="sv-card">
      <div class="tf-tabletitle"><h3>${K(x.nombreTabla)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${K(x.ids.join(", "))}</span></h3>
        <small>${J(S.length)} rutas regionales${r.length?` · KM entre ${J(Math.min(...r))} y ${J(Math.max(...r))}`:""}${o?" · con rutas especiales (isla / extrema)":""}</small>
        ${D.at?`<span class="vt-upd" title="Última actualización de las tarifas de este centro"><span class="material-symbols-outlined">update</span> Actualizado ${fe(D.at)} · ${K(Et(D.by))}</span>`:""}
        ${n&&d.length?`<button class="sv-btn" data-chip data-tcnuevo="${K(x.repId)}" style="margin-left:auto" title="Agrega un camión a la flota del centro: 2–3 t (chico, tarifa propia) o capacidad intermedia (tarifa interpolada entre los camiones vecinos)"><span class="material-symbols-outlined">add</span>Agregar camión</button>`:""}</div>
      <div style="overflow:auto"><table class="sv-table" style="min-width:${o?1480:1280}px">
        <thead><tr>${z.map((v,L)=>`<th class="${L?"r":""}">${K(v)}</th>`).join("")}</tr></thead>
        <tbody>${d.length?d.map(v=>{const L=v.ratePerKmPond||0,U=v.ratePerKmExtrPond||0,T=we(v),M=Ze(v),O=M?bt(e,v):null,G=M?`<td class="r sv-muted" ${o?'colspan="2"':""}>${O?`Interpolado ${K((O.lo?.type||"—").replace("Camión ",""))} → ${K((O.hi?.type||"—").replace("Camión ",""))} (${J(O.f*100)}%)`:"Sin camiones vecinos"}</td>`:T?`<td class="r sv-muted" ${o?'colspan="2"':""}>Sin motor · tarifa manual</td>`:`<td class="r" style="color:#1e3a8a">${m.has(v.id)?he(L)+"/km"+t(v,"norm"):'<span class="sv-muted">Sin rutas</span>'}</td>
            ${o?`<td class="r" style="color:#713f12">${U>0?he(U)+"/km"+t(v,"esp"):"—"}</td>`:""}`,F=l&&v.updated_at&&v.updated_at>l.fijada_at,Q=Number(xe(v,"activo"))===0,re=E.nuevos.some(ee=>ee.id===v.id),se=E.quitar.has(v.id);return`<tr style="cursor:default;${se?"opacity:.45;text-decoration:line-through;background:#fef2f2":re?"background:#fffbeb":Q?"opacity:.55;background:#f6f7f8":Le(v)?"":"background:#eef4ff;box-shadow:inset 3px 0 0 #3b82f6"}"><td class="sv-b" style="white-space:nowrap">${K(v.type)}${re?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px"><i></i>Nuevo · sin guardar</span>':""}${se?' <span class="sv-pill bad" style="font-size:10.5px;padding:1px 7px"><i></i>Se quitará</span>':""}${Q&&!se?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px" title="No se usa en el centro; sólo referencia para interpolar"><i></i>Inactivo</span>':""}${!Le(v)&&n?` <button class="tf-actbtn" data-chip data-tcdel="${K(v.id)}" title="${se?"Deshacer: mantener el camión":"Quitar este camión de la flota del centro"}"><span class="material-symbols-outlined">${se?"undo":"delete"}</span></button>`:""}
              <div class="sv-sub" style="font-weight:600;color:${M?"#1e3a8a":T?"#713f12":"#5c5f61"}">${K(Ut(v))}</div>
              ${v.updated_at?`<div class="sv-sub" style="font-weight:500;${F?"color:#c2410c":""}" title="Actualizado por ${K(v.updated_by||"—")}">act. ${fe(v.updated_at,!1)}</div>`:""}</td>
            <td class="r">${J(_e(v))} kg</td>
            <td class="r">${h(v,"Kmbase","km","96px")}</td>
            <td class="r">${h(v,"baseKM","CLP","130px")}</td>
            <td class="r">${h(v,"baseRate","CLP","120px")}</td>
            ${G}
            <td class="r">${h(v,"rateAjustNorm","$/km","116px")}</td>
            ${o?`<td class="r">${h(v,"rateAjustEsp","$/km","116px")}</td>`:""}
            <td class="r">${y(v)}</td>
            <td class="r">${A(v,"costo_entrega_adicional","CLP","110px")}</td>
            <td>${$(v)}</td></tr>`}).join(""):`<tr class="sv-empty"><td colspan="${z.length}">Sin tipos de camión para este centro.
          ${n?`<button class="sv-btn" data-chip data-tcadd="${K(x.grupo)}" style="margin-left:8px"><span class="material-symbols-outlined">add</span>Agregar tipos</button>`:""}</td></tr>`}</tbody>
      </table></div>
      <div class="sv-tfoot"><span>ZCAP tarifa = b + c + máx(0, KM − a) × tarifa ajustada · entregas adicionales (pago al transportista, no se cobra al cliente): punto = ID de obra distinto del viaje; cada punto desde la entrega N° (inclusive) se paga al costo por entrega adicional — ej. desde la 3ª a $4.000 con 5 obras → puntos 3, 4 y 5 = $12.000 (regla general del centro) · camiones proporcionales: cada valor se interpola por capacidad entre los camiones vecinos (vacío = interpolado)</span><span>${x.gruposCalc.length>1?"Ponderado = promedio simple de Santiago y San Bernardo (cada uno ponderado por su densidad logística)":"Ponderado por las toneladas de cada ruta"}</span></div>
    </div>`}const C=Qt(()=>xt(a,p),250);function j(){ht(a),na(a,e,p),a.querySelectorAll("[data-tccentro]").forEach(x=>x.addEventListener("click",()=>{E.centro=x.dataset.tccentro,p()})),Xt(a,(x,S,o)=>{let[r,d]=x.split("|");const t=ot(e,r);if(!t)return;const l=String(o??"").trim()==="";d==="adic_desde"?(d="entregas_incluidas",S=l?null:Math.max(0,Math.round(Number(S)||1)-1)):rt.includes(d)&&l&&(S=null),E.draft[r]=E.draft[r]||{},Fe(t,d,S)?delete E.draft[r][d]:E.draft[r][d]=S,Object.keys(E.draft[r]).length||delete E.draft[r],E.refrescado=!1,C()}),ea(a,()=>{E.draft={},E.refrescado=!1,E.reajuste=null,E.nuevos=[],E.quitar=new Set,p()},k),a.querySelector("#tt-proponer")?.addEventListener("click",_),a.querySelectorAll("[data-tcnuevo]").forEach(x=>x.addEventListener("click",()=>w(x.dataset.tcnuevo))),a.querySelectorAll("[data-tcdel]").forEach(x=>x.addEventListener("click",()=>{const S=x.dataset.tcdel;E.nuevos.some(o=>o.id===S)?(E.nuevos=E.nuevos.filter(o=>o.id!==S),delete E.draft[S]):E.quitar.has(S)?E.quitar.delete(S):E.quitar.add(S),p()})),a.querySelectorAll("[data-tcflag]").forEach(x=>x.addEventListener("change",()=>{const[S,o]=x.dataset.tcflag.split("|"),r=ot(e,S);if(!r)return;const d=x.checked?1:0;E.draft[S]=E.draft[S]||{},d===Number(ce(r,o))?delete E.draft[S][o]:E.draft[S][o]=d,Object.keys(E.draft[S]).length||delete E.draft[S],p()})),a.querySelectorAll("[data-tcadd]").forEach(x=>x.addEventListener("click",()=>{const S=W(e).find(d=>d.grupo===x.dataset.tcadd),o=S&&(e.logisticsCentres||[]).find(d=>d.id===S.repId);if(!o)return;const r=Dt([o],Bt);e.truckTypes=e.truckTypes||[],e.truckTypes.push(...r),q(e,{syncOnly:["truckTypes"]}),B(`${r.length} tipo(s) de camión agregados para ${S.nombre}`),p()}))}async function _(){let x=null;try{const b=await import("./reajuste-tarifa.js?v=a23dced7f7"),h=b.getReajusteCfg(s),R=Object.keys(h.indices||{}).sort(),A=h.base&&R.includes(h.base)?h.base:R[0],y=R.filter(I=>A&&I>A).reverse().find(I=>b.calcularReajuste(h,A,I,{conBorrador:!1}).ok);if(A&&y){const I=b.calcularReajuste(h,A,y,{conBorrador:!1});x={base:A,corte:y,C:I,rc:h,ITEMS:b.ITEMS}}else x={base:A,corte:null}}catch(b){console.warn("Reajuste:",b.message||b)}const S=b=>{const h=String(b||"").match(/^(\d{4})-(\d{2})$/);return h?new Date(+h[1],+h[2]-1,1).toLocaleDateString("es-CL",{month:"short",year:"numeric"}).replace(".",""):b||"—"},o=document.getElementById("tt-ref-ov");o&&o.remove();const r=document.createElement("div");r.id="tt-ref-ov",r.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const d=E.centro==="all"?new Set:new Set([E.centro]),t=b=>`${b>=0?"+":""}${J(b*100,2)}%`,l=x&&x.C&&x.C.ok;r.innerHTML=`<div class="sv-card" style="background:var(--surface,#fff);max-width:560px;width:100%;max-height:90vh;overflow:auto;margin:0;padding:0;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <div class="tf-tabletitle" style="padding:16px 20px 8px"><h3>Proponer valores</h3><small>Queda como cambio sin guardar: revisas el impacto y guardas.</small></div>
      <div style="padding:0 20px;display:grid;gap:8px">
        <div class="tc-step ${l?"is-ok":"is-on"}"><span class="tc-step-n"><span class="material-symbols-outlined">percent</span></span><div><b>Costo base · reajuste por índices</b>
          <small>${l?`${K(S(x.base))} → ${K(S(x.corte))}: <b>${t(x.C.reajuste)}</b> (factor ${J(x.C.factor,4)}) sobre el costo base de cada camión`:`Sin reajuste: faltan índices de un período posterior a la base (${K(S(x?.base))}). El costo base no cambia.`}</small>
          ${l?"":'<button class="sv-btn" data-chip data-chain-go="tarifas-transporte|reajuste" style="margin-top:6px"><span class="material-symbols-outlined">edit</span>Cargar índices</button>'}</div></div>
        <div class="tc-step is-ok"><span class="tc-step-n"><span class="material-symbols-outlined">calculate</span></span><div><b>Tarifa km · Motor de Costos</b>
          <small>Tarifa km normal y especial ajustadas al costo del motor en las rutas regionales del centro, con el costo base ${l?"reajustado":"actual"}. Sólo camiones base; los camiones fuera del motor no cambian.</small></div></div>
      </div>
      <div style="padding:12px 20px 0"><div class="sv-flbl" style="margin-bottom:6px">Centros</div>
        <label style="display:flex;gap:8px;align-items:center;font-weight:600;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(128,128,128,.3);margin-bottom:6px"><input type="checkbox" id="tt-ref-all"> Todos</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 12px">${i.map(b=>`<label style="display:flex;gap:8px;align-items:center;font-size:13px;padding:3px 0"><input type="checkbox" class="tt-ref-c" value="${K(b.grupo)}" ${d.has(b.grupo)?"checked":""}> ${K(b.nombreTabla)}</label>`).join("")}</div></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;padding:14px 20px;border-top:1px solid rgba(128,128,128,.2);margin-top:12px">
        <button class="sv-btn" id="tt-ref-no">Cancelar</button>
        <button class="sv-btn-p" id="tt-ref-ok"><span class="material-symbols-outlined">auto_fix_high</span>Proponer</button></div></div>`,document.body.appendChild(r),ht(r),r.querySelectorAll("[data-chain-go]").forEach(b=>b.addEventListener("click",()=>r.remove()));const g=()=>[...r.querySelectorAll(".tt-ref-c")];r.querySelector("#tt-ref-all").addEventListener("change",b=>g().forEach(h=>{h.checked=b.target.checked})),r.querySelector("#tt-ref-no").addEventListener("click",()=>r.remove()),r.addEventListener("click",b=>{b.target===r&&r.remove()}),r.querySelector("#tt-ref-ok").addEventListener("click",()=>{const b=new Set(g().filter(y=>y.checked).map(y=>y.value));if(!b.size){B("Elige al menos un centro.","error");return}r.remove();const h=new Map;let R=0;if(l){Aa(e,x.C.factor,b).forEach(I=>{h.set(I.t.id,I.nuevo),I.nuevo!==Number(ce(I.t,I.campo))&&((E.draft[I.t.id]=E.draft[I.t.id]||{})[I.campo]=I.nuevo,R++)});const y=i.filter(I=>b.has(I.grupo)).map(I=>I.nombreTabla);E.reajuste={base:x.base,corte:x.corte,pesos:{...x.rc.pesos},indicesBase:Object.fromEntries(x.ITEMS.map(I=>[I.k,x.rc.indices[x.base]?.[I.k]??null])),indicesCorte:Object.fromEntries(x.ITEMS.map(I=>[I.k,x.rc.indices[x.corte]?.[I.k]??null])),variaciones:Object.fromEntries(x.C.filas.map(I=>[I.k,I.variacion])),reajuste:x.C.reajuste,factor:x.C.factor,grupos:y,propuesto_at:new Date().toISOString()}}else E.reajuste=null;const A=Ia(e,s,b,h);E.refrescado=!0,p(),B(R+A?`Propuesta en ${b.size} centro(s): ${R} costo(s) base reajustado(s)${l?` (${t(x.C.reajuste)})`:""} y ${A} tarifa(s) km desde el Motor de Costos. Revisa el impacto y guarda.`:"Los centros elegidos ya están al día: no hay valores que cambiar.","success")})}const N=[2,3,4,5,6,7,8,9,10,12,14,15,18,20,25,28];function w(x){const S=i.find($=>$.repId===x),o=[...e.truckTypes||[],...E.nuevos].filter($=>$.Id_centro===x),r=o.some($=>we($)),d=o.filter($=>!Ze($)).map($=>_e($)/1e3).sort(($,D)=>$-D),t=$=>$<=3?"chico":Ft.includes($*1e3)?"base":"proporcional",l=$=>{const D=t($);if(D==="chico")return"Tarifa propia: KM base, costo base y tarifa km (2 y 3 t mismo valor)";if(D==="base")return"Motor de Costos";const z=d.filter(L=>L<$).pop(),v=d.find(L=>L>$);return!z&&!v?"Sin camiones de referencia en el centro":!z||!v?`Igual al camión de ${z||v} t (sin vecino ${z?"superior":"inferior"})`:`Interpolada entre ${z} t y ${v} t (${J(($-z)/(v-z)*100)}%)`},g=N.filter($=>!o.some(D=>_e(D)===$*1e3)&&!($<=3&&r)),b=document.getElementById("tc-add-ov");b&&b.remove();const h=document.createElement("div");h.id="tc-add-ov",h.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const R={chico:["Chico 2–3 t","#713f12","#fef3c7"],base:["Base","#5c5f61","#eef0f2"],proporcional:["Proporcional","#1e3a8a","#dbeafe"]};h.innerHTML=`<div class="sv-card" style="background:var(--surface,#fff);max-width:760px;width:100%;max-height:90vh;overflow:auto;margin:0;padding:0;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <div class="tf-tabletitle" style="padding:16px 20px 8px"><h3>Agregar camión · ${K(S?S.nombreTabla:x)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${K(x)}</span></h3>
        <small>Elige las capacidades que opera el centro. Los intermedios toman su tarifa interpolada entre los camiones vecinos; puedes fijar valores manuales después.</small></div>
      <div style="overflow:auto;padding:0 20px"><table class="sv-table">
        <thead><tr><th style="width:36px"></th><th>Tipo camión</th><th class="r">Cap.</th><th>Tarifa</th><th>Cálculo</th></tr></thead>
        <tbody>${g.length?g.map($=>{const D=t($),[z,v,L]=R[D];return`<tr style="cursor:pointer" data-tcrow="${$}">
          <td><input type="checkbox" class="tc-add-c" value="${$}"></td>
          <td class="sv-b">Camión ${$} Ton</td><td class="r">${J($*1e3)} kg</td>
          <td><span class="sv-pill" style="background:${L};color:${v}">${z}</span></td>
          <td class="sv-sub" style="font-size:12px">${K(l($))}</td></tr>`}).join(""):'<tr class="sv-empty"><td colspan="5">El centro ya tiene todas las capacidades disponibles.</td></tr>'}</tbody></table></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:14px 20px;border-top:1px solid rgba(128,128,128,.2);margin-top:10px">
        <span class="sv-sub" id="tc-add-n">Ningún camión seleccionado</span>
        <div style="display:flex;gap:8px"><button class="sv-btn" id="tc-add-no">Cancelar</button>
          <button class="sv-btn-p" id="tc-add-ok" disabled><span class="material-symbols-outlined">add</span>Agregar</button></div></div></div>`,document.body.appendChild(h);const A=()=>[...h.querySelectorAll(".tc-add-c")],y=()=>A().filter($=>$.checked).map($=>Number($.value)),I=()=>{const $=y(),D=h.querySelector("#tc-add-ok");D.disabled=!$.length,h.querySelector("#tc-add-n").textContent=$.length?`${$.length} seleccionado(s): ${$.map(z=>z+" t").join(", ")}`:"Ningún camión seleccionado",h.querySelectorAll("[data-tcrow]").forEach(z=>{z.style.background=$.includes(Number(z.dataset.tcrow))?"#eff6ff":""})};h.querySelectorAll("[data-tcrow]").forEach($=>$.addEventListener("click",D=>{const z=$.querySelector(".tc-add-c");D.target!==z&&(z.checked=!z.checked),z.checked&&Number(z.value)<=3&&A().forEach(v=>{v!==z&&Number(v.value)<=3&&(v.checked=!1)}),I()})),h.querySelector("#tc-add-no").addEventListener("click",()=>h.remove()),h.addEventListener("click",$=>{$.target===h&&h.remove()}),h.querySelector("#tc-add-ok").addEventListener("click",async()=>{const $=y();if(!$.length)return;h.remove(),$.forEach(z=>{const v=t(z),L=v==="proporcional"?{Kmbase:null,baseKM:null,baseRate:null,rateAjustNorm:null,rateAjustEsp:null,ratePerKm:null}:{Kmbase:0,baseKM:0,baseRate:0,rateAjustNorm:v==="chico"?0:null,ratePerKm:0};E.nuevos.push({id:`${x}-${z}`,Id_centro:x,type:`Camión ${z} Ton`,capacityTons:`Hasta ${z} Tons`,...L,capacidad_kg:z*1e3,metodo_tarifa:v,activo:!0,uso_despacho:!0,uso_retiro:!0,consolidado:v!=="chico",express:!0,camion_sap:String(z)})});const D=$.filter(z=>t(z)==="chico").length;B(`${$.length} camión(es) en el borrador.${D?" Ingresa KM base, costo base y tarifa km del camión chico.":""} Revisa y presiona «Guardar cambios».`,"success"),p()}),I()}async function k(){const x=qe(e),S=E.nuevos.length,o=E.quitar.size;if(!x.length&&!S&&!o||E.guardando)return;const r=new Set(x.map(y=>y.t.id)).size,d=[...new Set([...x.map(y=>y.t.Id_centro),...E.nuevos.map(y=>y.Id_centro),...[...E.quitar].map(y=>(e.truckTypes||[]).find(I=>I.id===y)?.Id_centro).filter(Boolean)])],t=[S?`${S} camión(es) nuevo(s): ${E.nuevos.map(y=>y.type.replace("Camión ","")).join(", ")}`:"",o?`${o} camión(es) quitado(s)`:""].filter(Boolean).join(" · "),l=Nt(e,s),g=E.reajuste?` Incluye el reajuste polinómico de ${E.reajuste.reajuste>=0?"+":""}${J(E.reajuste.reajuste*100,2)}% (${E.reajuste.base} → ${E.reajuste.corte}).`:"";if(!await Xe(`Guardar cambios de flota y tarifas

${t?t+`.
`:""}${x.length?`Cambian ${x.length} ${x.length===1?"valor":"valores"} de ${r} ${r===1?"camión":"camiones"}`:"Sin cambios de valores"} (centros ${d.join(", ")}).${l?" "+l+".":""}${g}

El ajuste se aplica de inmediato a Tarifas Rutas (ZCAP), Tarifas Clientes ($/Kg, Min/Max, Express), Retiro Retorno, EbemaClick y el Cotizador. Queda registrada la fecha de actualización y la variación contra la tarifa vigente en Variación Tarifa.`,{aceptar:"Actualizar tarifas",icono:"warning"}))return;E.guardando=!0;try{await vt(e)}catch(y){console.warn("Tarifa vigente:",y.message||y),B("Aviso: no se pudo registrar la tarifa vigente previa ("+(y.message||y)+"). Los cambios se guardan igual.","error")}const h=sa(),R=new Date().toISOString();for(const y of E.quitar)try{await dt("truckTypes",y),e.truckTypes=(e.truckTypes||[]).filter(I=>I.id!==y),delete E.draft[y]}catch(I){B("No se pudo quitar "+y+": "+(I.message||I),"error")}E.nuevos.length&&(e.truckTypes=e.truckTypes||[],E.nuevos.forEach(y=>{y.updated_by=h,y.updated_at=R,e.truckTypes.push(y)})),x.forEach(({t:y,c:I,v:$})=>{y[I]=Ke.includes(I)?Number($)===1:rt.includes(I)?$==null||$===""?null:Number($):Number($)||0,y.updated_by=h,y.updated_at=R}),E.nuevos=[],E.quitar=new Set;const A=["truckTypes"];if(E.reajuste){const y=s.reajuste=s.reajuste||{};y.historial=y.historial||[],y.historial.push({...E.reajuste,aplicado_at:R,aplicado_by:h,valores:x.length}),y.base=E.reajuste.corte,E.reajuste=null,A.push("tariffConfig")}E.draft={},E.refrescado=!1,E.guardando=!1,q(e,{syncOnly:A}),B(`Cambios guardados el ${fe(R)}${t?" · "+t:""}${x.length?` · ${x.length} ${x.length===1?"valor":"valores"}`:""}. Siguiente paso: cargar en SAP y fijar como vigentes.`,"success"),p()}p()}const Ta="https://humhokvdowfqicjopbhf.supabase.co/functions/v1/cne-diesel-price";function Rt(){return new Date().toISOString().slice(0,10)}function Na(a){return!a||!a.precioLitro?'<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>':a.fuente==="cne"?`<span class="inline-flex flex-col items-center px-2 py-1 rounded bg-blue-100 text-blue-800 font-label-caps text-[10px] leading-tight">
      <span class="flex items-center gap-xs"><span class="material-symbols-outlined text-[12px]">cloud_done</span> API CNE</span>${a.cneRegion?`<br><span class="font-normal text-[10px] opacity-75">${a.cneRegion} ${a.cneMes||""}/${a.cneAnio||""}</span>`:""}
    </span>`:`<span class="inline-flex items-center gap-xs px-2 py-1 rounded bg-surface-container text-secondary font-label-caps text-[10px]">
    <span class="material-symbols-outlined text-[12px]">edit</span> Manual
  </span>`}function it(a,e,s){const m=W(e),n=new Date;a.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <div class="flex items-center justify-between mb-md border-b border-outline-variant pb-sm flex-wrap gap-sm">
        <div class="flex items-center gap-sm">
          <span class="material-symbols-outlined text-primary">local_gas_station</span>
          <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Precio de Combustible por Centro Logístico</h2>
        </div>
        <button id="cne-update-btn"
          class="flex items-center gap-xs bg-primary text-white px-md py-sm rounded text-[12px] font-bold uppercase hover:opacity-90 transition-opacity">
          <span class="material-symbols-outlined text-[16px]">cloud_download</span>
          Actualizar desde CNE
        </button>
      </div>

      <div id="cne-status" class="hidden mb-md text-[12px] px-md py-sm rounded border"></div>

      <p class="text-[12px] text-secondary mb-md">
        Ingrese el precio por litro <b>con IVA</b> y el porcentaje de IVA. El <b>Precio sin IVA</b> es el valor que se usa en el Motor de Costo para calcular el costo de combustible.
        <b>Actualizar desde CNE</b> obtiene el precio del Petróleo Diésel de la última semana publicada por la CNE.
        Alerta crítica si un centro pasa más de 3 semanas sin actualizar.
      </p>
      <div class="bg-surface border border-outline-variant overflow-hidden rounded">
        <table class="w-full zebra-table border-collapse">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Centro Logístico</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Precio Litro c/IVA (CLP)</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">IVA %</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Precio sin IVA (CLP)</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Última Actualización</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-center">Estado</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-center">Fuente</th>
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md" id="combustibles-tbody">
            ${m.map(i=>{const c=s.combustibles[i.repId]||{};let p='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>';if(c.fecha){const j=Math.floor((n-new Date(c.fecha))/864e5);p=j>21?`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">warning</span> ${j}D SIN ACTUALIZAR</span>`:`<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">VIGENTE (${j}D)</span>`}const f=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(j=>j.nombre).join(", ")}</span>`:"",u=Number(c.ivaPct)||0,C=u>0?Math.round(Number(c.precioLitro||0)/(1+u/100)):Number(c.precioLitro||0);return`<tr class="border-b border-outline-variant" data-repid="${i.repId}">
                <td class="p-md font-bold">${i.nombre}${f}</td>
                <td class="p-md w-40">${Z(`combustibles.${i.repId}.precioLitro`,c.precioLitro,'data-combustible-repid="'+i.repId+'" data-combustible-field="precio"')}</td>
                <td class="p-md w-28">${Z(`combustibles.${i.repId}.ivaPct`,c.ivaPct??19,'data-combustible-repid="'+i.repId+'" data-combustible-field="iva"')}</td>
                <td class="p-md w-36 text-right font-data-mono text-data-mono font-bold text-primary">${C.toLocaleString("es-CL")}</td>
                <td class="p-md w-44">${Ct(`combustibles.${i.repId}.fecha`,c.fecha,`data-combustible-repid="${i.repId}" data-combustible-field="fecha"`)}</td>
                <td class="p-md text-center">${p}</td>
                <td class="p-md text-center">${Na(c)}</td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
      <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
        <span class="material-symbols-outlined text-primary">speed</span>
        <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Matriz de Rendimiento Estructural (KM/Litro)</h2>
      </div>
      <div class="bg-surface border border-outline-variant overflow-hidden rounded">
        <table class="w-full zebra-table border-collapse">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Capacidad Camión</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Rendimiento Cargado (Ida)</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Rendimiento Vacío (Vuelta)</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-center">Ejes (fijo)</th>
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${be.map(i=>{const c=s.rendimientos[i]||{};return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${(i/1e3).toLocaleString("es-CL")}.000 kg</td>
                <td class="p-md w-32">${Z(`rendimientos.${i}.cargado`,c.cargado)}</td>
                <td class="p-md w-32">${Z(`rendimientos.${i}.vacio`,c.vacio)}</td>
                <td class="p-md text-center font-data-mono text-data-mono">${s.ejes[i]}</td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,a.querySelectorAll("[data-combustible-repid]").forEach(i=>{i.addEventListener("change",()=>{const c=i.dataset.combustibleRepid,p=i.dataset.combustibleField;if(c){if(s.combustibles[c]||(s.combustibles[c]={}),p==="precio"){const f=String(i.value).replace(/\./g,"").replace(",","."),u=f===""?0:Number(f);s.combustibles[c].precioLitro=isNaN(u)?0:u,s.combustibles[c].fuente="manual";const C=Rt();s.combustibles[c].fecha=C,delete s.combustibles[c].cneRegion,delete s.combustibles[c].cneMes,delete s.combustibles[c].cneAnio}else if(p==="iva"){const f=Number(i.value);s.combustibles[c].ivaPct=!f||isNaN(f)||f<=0?19:f}else p==="fecha"&&(s.combustibles[c].fecha=i.value,s.combustibles[c].fuente="manual");i.dataset.handled="1",q(e),it(a,e,s)}})}),document.getElementById("cne-update-btn")?.addEventListener("click",async()=>{const i=document.getElementById("cne-update-btn"),c=document.getElementById("cne-status");i.disabled=!0,i.innerHTML='<span class="material-symbols-outlined text-[16px] animate-spin">sync</span> Consultando CNE…',c.className="mb-md text-[12px] px-md py-sm rounded border bg-blue-50 border-blue-200 text-blue-800",c.textContent="Conectando con API CNE…",c.classList.remove("hidden");try{const f=await(await fetch(Ta)).json();if(!f.success)throw new Error(f.error||"Error desconocido en Edge Function");const u=f.data,C=Rt();let j=0;m.forEach(_=>{const N=String(_.grupo).toUpperCase(),w=u[N];w&&(s.combustibles[_.repId]||(s.combustibles[_.repId]={}),s.combustibles[_.repId].precioLitro=w.precio,s.combustibles[_.repId].fecha=C,s.combustibles[_.repId].fuente="cne",s.combustibles[_.repId].cneRegion=w.region,s.combustibles[_.repId].cneMes=w.mes,s.combustibles[_.repId].cneAnio=w.anio,s.combustibles[_.repId].ivaPct||(s.combustibles[_.repId].ivaPct=19),j++)}),q(e),c.className="mb-md text-[12px] px-md py-sm rounded border bg-green-50 border-green-200 text-green-800",c.textContent=`✓ ${j} centros actualizados — precio CNE Diésel más reciente. Fecha de actualización: ${C}.`,it(a,e,s)}catch(p){c.className="mb-md text-[12px] px-md py-sm rounded border bg-red-50 border-red-200 text-red-800",c.textContent=`Error: ${p.message}`,i.disabled=!1,i.innerHTML='<span class="material-symbols-outlined text-[16px]">cloud_download</span> Actualizar desde CNE'}})}function Lt(a,e,s){const m=W(e),n=Number(s.variables.valorUF)||0;s.soapTransversal||(s.soapTransversal={}),a.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <div class="flex items-center justify-between gap-sm mb-md border-b border-outline-variant pb-sm">
        <div class="flex items-center gap-sm">
          <span class="material-symbols-outlined text-primary">shield</span>
          <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Seguro de Carga (Colectivo Corporativo)</h2>
        </div>
        <div class="flex items-center gap-sm">
          <label class="font-label-caps text-label-caps text-secondary text-[11px]">Valor UF:</label>
          <input id="seg-uf-live" type="number" min="0" step="1" value="${n}" data-path="variables.valorUF"
            class="border border-[#CED4DA] p-xs font-data-mono text-data-mono w-28 text-right">
        </div>
      </div>
      <p class="text-[12px] text-secondary mb-md">Valor base mensual en UF por centro. Se convierte a CLP usando el Valor UF indexado. UF actual: <b id="seg-uf-display">${V(n)}</b></p>
      <div class="bg-surface border border-outline-variant overflow-hidden rounded">
        <table class="w-full zebra-table border-collapse">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Centro Logístico</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Seguro Carga (UF/mes)</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Equivalente CLP/mes</th>
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${m.map(i=>{const c=Number(s.seguros[i.repId])||0,p=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(f=>f.nombre).join(", ")}</span>`:"";return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${i.nombre}${p}</td>
                <td class="p-md w-32">${Z(`seguros.${i.repId}`,c)}</td>
                <td class="p-md text-right font-data-mono text-data-mono seg-clp-cell" data-uf="${c}">${V(c*n)}</td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
        <span class="material-symbols-outlined text-primary">directions_car</span>
        <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">SOAP por Tipo de Camión (Transversal)</h2>
      </div>
      <p class="text-[12px] text-secondary mb-md">Valor anual promediado de SOAP, igual para todos los centros (valor transversal). Se aplica internamente en el Motor de Costo para cada centro según el tipo de camión.</p>
      <div class="bg-surface border border-outline-variant overflow-hidden rounded">
        <table class="w-full zebra-table border-collapse">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo de Camión</th>
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">Valor SOAP Anual (CLP)</th>
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${be.map(i=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${i/1e3}.000 kg</td>
                <td class="p-md w-40">${Z(`soapTransversal.${i}`,s.soapTransversal[i]||0)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
      <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
        <span class="material-symbols-outlined text-primary">badge</span>
        <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Permiso de Circulación (Anual Promediado)</h2>
      </div>
      <p class="text-[12px] text-secondary mb-md">Tabla relacional indexada por Centro Logístico y Tipo de Camión. Edición inline o carga masiva CSV (columnas: Centro_SAP, Tipo_Camion_Kg, Permiso_Circulacion).</p>

      <div class="flex items-center gap-md bg-surface-container-low p-md rounded mb-md">
        <span class="material-symbols-outlined text-secondary">upload_file</span>
        <div class="flex-1">
          <p class="font-body-md text-body-md font-bold text-on-surface">Carga masiva CSV — Permiso de Circulación</p>
          <p class="text-[11px] text-secondary">Columnas: Centro_SAP, Tipo_Camion_Kg, Permiso_Circulacion</p>
        </div>
        <input type="file" id="ps-csv" accept=".csv" class="text-[12px]">
      </div>

      <div class="bg-surface border border-outline-variant overflow-x-auto rounded">
        <table class="w-full zebra-table border-collapse">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo Camión</th>
              ${m.map(i=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${i.nombre}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${be.map(i=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${i/1e3}.000 kg</td>
                ${m.map(c=>{const p=`${c.repId}|${i}`,f=s.permisosSoap[p]||{};return`<td class="p-sm w-32">${Z(`permisosSoap.${p}.permiso`,f.permiso)}</td>`}).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,document.getElementById("seg-uf-live").addEventListener("input",i=>{const c=Number(i.target.value)||0;document.getElementById("seg-uf-display").textContent=V(c),a.querySelectorAll(".seg-clp-cell").forEach(p=>{const f=Number(p.dataset.uf)||0;p.textContent=V(f*c)})}),document.getElementById("seg-uf-live").addEventListener("change",i=>{s.variables.valorUF=Number(i.target.value)||0,q(e)}),a.querySelectorAll('[data-path^="seguros."]').forEach(i=>{i.addEventListener("change",()=>{const c=Number(document.getElementById("seg-uf-live").value)||0;a.querySelectorAll(".seg-clp-cell").forEach((p,f)=>{const u=m[f];if(!u)return;const C=Number(s.seguros[u.repId])||0;p.dataset.uf=C,p.textContent=V(C*c)})})}),document.getElementById("ps-csv").addEventListener("change",i=>{const c=i.target.files[0];c&&We(c,p=>{let f=0;p.forEach(u=>{const C=e.logisticsCentres.find(N=>N.id===(u.Centro_SAP||"").trim()),j=wt(u.Tipo_Camion_Kg);if(!C||!be.includes(j))return;const _=`${ct(e,C.id)}|${j}`;s.permisosSoap[_]=s.permisosSoap[_]||{},s.permisosSoap[_].permiso=Number(u.Permiso_Circulacion)||0,f++}),q(e),B(`${f} registros de Permiso de Circulación actualizados`),Lt(a,e,s)})})}function ka(a,e,s){let m=ne(e).historico||[];const n=new Set,i=(e.routes||[]).filter(t=>t.activo),c=W(e),p=new Map((e.transportZones||[]).map(t=>[t.zona,t])),f=new Map;i.forEach(t=>{t.id&&f.set(String(t.id).toUpperCase(),t),t.codigo&&f.set(String(t.codigo).toUpperCase(),t)});const u=["1001","1002","1003"],C=["1005"],j=c.find(t=>t.centroIds.some(l=>u.includes(String(l)))),_=c.find(t=>t.centroIds.some(l=>C.includes(String(l)))),N=[j?.grupo,_?.grupo].filter(Boolean),w=!!(j&&_&&j.grupo!==_.grupo),k=t=>(t||"").toLowerCase().replace(/región\s+(de\s+la\s+|de\s+los\s+|de\s+|del\s+)?/i,"").replace(/región/i,"").replace(/metro\w*/i,"metropolitana").trim();function x(t,l){if(!t||l.size===0)return!0;const g=k(t);return[...l].some(b=>g.includes(b)||b.includes(g))}function S(t,l=null){const g=new Set(t),b=t.flatMap(T=>(c.find(O=>O.grupo===T)?.centroIds||[]).map(String));w&&b.some(T=>[...u,...C].includes(T))&&N.forEach(T=>g.add(T));const h=new Set;[...g].forEach(T=>{(c.find(O=>O.grupo===T)?.centroIds||[]).forEach(O=>h.add(String(O)))});const R=i.filter(T=>(T.tipo||"").toLowerCase()!=="comuna"||T.clasificRuta!=="Regional"?!1:T.origen_grupo?g.has(T.origen_grupo):h.has(String(T.origenId))),A=new Set;R.forEach(T=>{T.id&&A.add(String(T.id).toUpperCase()),T.codigo&&A.add(String(T.codigo).toUpperCase())});const y=new Map((e.transportZones||[]).map(T=>[T.zona,T])),I=new Map;R.forEach(T=>{const M=(T.comuna||T.destino||"").trim().toLowerCase();M&&!I.has(M)&&I.set(M,T.id_zona_transporte||(T.destino||"").trim().toUpperCase())});const $=new Map;m.forEach(T=>{const M=String(T.idRuta).toUpperCase();let O=f.get(M),G;if(O&&A.has(M))G=O.id_zona_transporte||(O.destino||"").trim().toUpperCase()||T.idRuta;else if(O&&(O.tipo||"").toLowerCase()==="sector"){const se=(y.get(O.id_zona_transporte)?.comuna||"").trim().toLowerCase(),ee=se?I.get(se):null;if(!ee)return;G=ee,O=R.find(me=>(me.id_zona_transporte||(me.destino||"").trim().toUpperCase())===ee)||O}else return;$.has(G)||$.set(G,{ton:0,clientes:new Set,obras:new Set,rutasByGrupo:{}});const F=$.get(G);F.ton+=T.ton,T.idCliente&&T.idCliente!=="-"&&F.clientes.add(T.idCliente),T.idObra&&T.idObra!=="-"&&F.obras.add(T.idObra);const Q=O.origen_grupo||`_id_${O.origenId}`;F.rutasByGrupo[Q]||(F.rutasByGrupo[Q]=O)});const D=new Map;if(w&&j&&_&&g.has(j.grupo)&&g.has(_.grupo)){const T=new Map;for(const[M,O]of $.entries()){const F=(Object.values(O.rutasByGrupo)[0]?.destino||"").trim().toUpperCase();F&&(T.has(F)||T.set(F,[]),T.get(F).push(M))}for(const M of T.values()){if(M.length<=1)continue;const O=M.find(F=>Object.keys($.get(F).rutasByGrupo).includes(j.grupo))||M[0],G=$.get(O);for(const F of M){if(F===O)continue;const Q=$.get(F);G.ton+=Q.ton,Q.clientes.forEach(re=>G.clientes.add(re)),Q.obras.forEach(re=>G.obras.add(re)),Object.assign(G.rutasByGrupo,Q.rutasByGrupo),D.set(F,O),$.delete(F)}}}let z=0,v=0;for(const T of $.values()){const M=Object.values(T.rutasByGrupo)[0];["ISLA","EXTREMA"].includes((M?.caracteristica||"").toUpperCase())?v+=T.ton:z+=T.ton}let L=R;if(l){const T=c.find(O=>O.grupo===l),M=new Set((T?.centroIds||[]).map(String));L=R.filter(O=>O.origen_grupo?O.origen_grupo===l:M.has(String(O.origenId)))}const U=new Map;return L.forEach(T=>{const M=T.id_zona_transporte||(T.destino||"").trim().toUpperCase()||T.codigo,O=D.get(M)||M;U.has(O)||U.set(O,T)}),[...U.entries()].map(([T,M])=>{const O=$.get(T),G=O?.ton||0;let F=M.codigo||"";if(O?.rutasByGrupo&&l){const ee=c.find(Ge=>Ge.grupo===l),me=new Set((ee?.centroIds||[]).map(String)),lt=Object.entries(O.rutasByGrupo).find(([Ge,Pt])=>Ge===l||me.has(String(Pt?.origenId)));lt&&(F=lt[1]?.codigo||F)}const Q=O?Object.values(O.rutasByGrupo):[M],re=[...new Set(Q.map(ee=>ee.id).filter(Boolean))],se=[...new Set(Q.map(ee=>ee.codigo).filter(Boolean))];return{rutaId:M.id||T,rutaCodigo:F,_allRutaIds:re,_allRutaCodigos:se,ruta:M,clientes:O?.clientes.size||0,obras:O?.obras.size||0,toneladas:G,peso:(()=>{const me=["ISLA","EXTREMA"].includes((M.caracteristica||"").toUpperCase())?v:z;return me>0?G/me:0})(),zonaTransporte:M.id_zona_transporte||"",caracteristica:M.caracteristica||"NORMAL"}}).sort((T,M)=>M.toneladas-T.toneladas||(T.ruta?.destino||"").localeCompare(M.ruta?.destino||"","es"))}const o=50;function r(t,l,g=!1){const b=t.replace(/[^a-z0-9]/gi,"_");if(!l.length)return`
      <div class="bg-surface-container-lowest border border-outline-variant p-md mb-md shadow-sm">
        <h3 class="font-body-lg font-bold text-on-surface mb-xs">${P(t)}</h3>
        <p class="text-secondary text-[12px]">Sin rutas Regional+COMUNA con zona registrada en el histórico.</p>
      </div>`;const h=l.reduce(($,D)=>$+D.toneladas,0),R=g?l:l.slice(0,o),A=!g&&l.length>o,y=l.filter($=>$.toneladas>0).length;function I($,D){const z=Math.min(100,$.toneladas/(l[0].toneladas||1)*100),v=($.caracteristica||"").toUpperCase(),T=["ISLA","EXTREMA"].includes(v)?'<span class="ml-xs inline-flex px-1 py-0.5 rounded text-[9px] font-bold '+(v==="ISLA"?"bg-blue-100 text-blue-700":"bg-orange-100 text-orange-700")+'">'+v+"</span>":"";return`<tr class="border-b border-outline-variant">
        <td class="p-sm text-right text-secondary font-data-mono text-[11px]">${D+1}</td>
        <td class="p-sm font-data-mono text-[11px] text-primary font-bold">${P($.rutaCodigo)}</td>
        <td class="p-sm">
          ${P($.ruta?.destino||"")}
          ${T}
        </td>
        <td class="p-sm text-secondary text-[11px]">${P($.zonaTransporte)}</td>
        <td class="p-sm text-right">${$.clientes}</td>
        <td class="p-sm text-right">${$.obras}</td>
        <td class="p-sm text-right font-data-mono text-[11px]">${$.toneladas.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
        <td class="p-sm text-right font-bold font-data-mono text-[11px]">${($.peso*100).toFixed(2)}%</td>
        <td class="p-sm">
          ${$.toneladas>0?`<div class="w-20 h-2 bg-surface-container-high rounded-full overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:${z}%"></div></div>`:""}
        </td>
      </tr>`}return`
      <div class="border-2 border-outline-variant shadow-sm mb-xl rounded overflow-hidden" id="part-tabla-${b}">
        <div class="flex items-center justify-between px-lg pt-md pb-sm border-b-2 border-primary bg-surface-container-high">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary text-[20px]">route</span>
            <h3 class="font-headline-sm font-bold text-on-surface">${P(t)}</h3>
          </div>
          <div class="flex items-center gap-md">
            <span class="font-data-mono text-[11px] text-secondary">${y} rutas con histórico · ${h.toLocaleString("es-CL",{maximumFractionDigits:1})} ton · ${l.length} total</span>
            <button class="part-guardar-centro border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-xs rounded flex items-center gap-xs text-[11px] uppercase transition-colors" data-grupo="${P(t)}">
              <span class="material-symbols-outlined text-[14px]">save</span> Guardar
            </button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full zebra-table border-collapse">
            <thead>
              <tr class="bg-surface-container-high text-left border-b border-outline-variant">
                <th class="p-sm font-label-caps text-label-caps text-secondary uppercase text-right w-8">#</th>
                <th class="p-sm font-label-caps text-label-caps text-secondary uppercase">Cód. Ruta</th>
                <th class="p-sm font-label-caps text-label-caps text-secondary uppercase">Destino</th>
                <th class="p-sm font-label-caps text-label-caps text-secondary uppercase">Zona</th>
                <th class="p-sm font-label-caps text-label-caps text-secondary uppercase text-right">Clientes</th>
                <th class="p-sm font-label-caps text-label-caps text-secondary uppercase text-right">Obras</th>
                <th class="p-sm font-label-caps text-label-caps text-secondary uppercase text-right">Toneladas</th>
                <th class="p-sm font-label-caps text-label-caps text-secondary uppercase text-right">Peso</th>
                <th class="p-sm font-label-caps text-label-caps text-secondary uppercase">Barra</th>
              </tr>
            </thead>
            <tbody class="font-body-md text-body-md" id="part-tbody-${b}">
              ${R.map(($,D)=>I($,D)).join("")}
            </tbody>
            <tfoot>
              <tr class="bg-surface-container-high border-t-2 border-outline-variant font-bold">
                <td colspan="6" class="p-sm text-right">Total histórico</td>
                <td class="p-sm text-right font-data-mono text-[11px]">${h.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
                <td class="p-sm text-right font-data-mono text-[11px]">100%</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
        ${A?`
        <div class="px-lg py-sm flex items-center gap-sm border-t border-outline-variant bg-surface-container-lowest">
          <span class="text-[11px] text-secondary">Mostrando ${o} de ${l.length} rutas (${l.length-o} sin histórico ocultas)</span>
          <button class="part-ver-todas ml-auto border border-outline-variant text-secondary hover:bg-surface-container-high px-md py-xs rounded text-[11px] uppercase" data-uid="${b}" data-nombre="${P(t)}">
            Ver todas (${l.length})
          </button>
        </div>`:""}
      </div>`}function d(){const t=m.length>0,l=[],g=new Set;c.forEach(b=>{g.has(b.grupo)||(w&&N.includes(b.grupo)?(N.forEach(h=>{const R=c.find(A=>A.grupo===h);l.push({nombre:R?.nombre||h,grupos:N,filtroGrupo:h})}),N.forEach(h=>g.add(h))):(l.push({nombre:b.nombre||b.grupo,grupos:[b.grupo]}),g.add(b.grupo)))}),console.log("[PART] gruposMostrar:",l.map(b=>b.nombre),"| hasHist:",t,"| histLen:",m.length),t&&l.forEach(b=>{const h=S(b.grupos,b.filtroGrupo||null);console.log("[PART] TABLA",b.nombre,"| filtroGrupo:",b.filtroGrupo,"| resultados:",h.length,"| primeraRuta:",h[0]?.rutaCodigo)}),a.innerHTML=`
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
        <div class="flex items-center justify-between flex-wrap gap-sm">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary">donut_large</span>
            <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Participación Rutas</h2>
            ${t?`<span class="text-[11px] text-secondary font-data-mono">${m.length.toLocaleString("es-CL")} registros · Histórico 6M</span>`:""}
          </div>
          <button id="part-sync-hist" class="border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase transition-colors">
            <span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico
          </button>
        </div>
      </div>
      ${t?l.map(b=>r(b.nombre,S(b.grupos,b.filtroGrupo||null),n.has(b.nombre))).join(""):`
      <div class="bg-amber-50 border border-amber-200 text-amber-800 text-[12px] p-md rounded">
        Sin datos históricos. Presione <b>Actualizar Histórico</b> (fuente FLETE 360, 6 meses móviles).
      </div>`}
    `,document.getElementById("part-sync-hist")?.addEventListener("click",async()=>{const b=document.getElementById("part-sync-hist");b&&(b.disabled=!0,b.textContent="Cargando...");try{const h=await Ce(!0);h&&h.length>0?(m=h,ne(e).historico=h,B(`✓ Histórico actualizado: ${h.length} registros.`),d()):(B("No hay datos en caché. Cargue el CSV en Tarifas Clientes → Histórico.","error"),b&&(b.disabled=!1,b.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico'))}catch(h){B("Error: "+h.message,"error"),b&&(b.disabled=!1,b.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico')}}),a.querySelectorAll(".part-ver-todas").forEach(b=>{b.addEventListener("click",()=>{n.add(b.dataset.nombre),d()})}),a.querySelectorAll(".part-guardar-centro").forEach(b=>{b.addEventListener("click",()=>{const h=b.dataset.grupo,R=l.find(y=>y.nombre===h);if(!R)return;const A=S(R.grupos);if(!A.length){B("Sin datos para guardar.","error");return}try{s.participacionRutas=s.participacionRutas||{},A.forEach(y=>{const I={pct:Math.round(y.peso*1e4)/100,peso:y.peso,cluster:y.peso>=.3?1:y.peso>=.1?2:3,caracteristica:y.caracteristica};s.participacionRutas[y.rutaId]=I,s.participacionRutas[y.rutaCodigo]=I,(y._allRutaIds||[]).forEach($=>{$&&(s.participacionRutas[$]=I)}),(y._allRutaCodigos||[]).forEach($=>{$&&(s.participacionRutas[$]=I)})}),q(e),B(`✓ Participación guardada: ${A.length} rutas de ${h}.`)}catch(y){B("Error: "+y.message,"error")}})})}m.length===0?(a.innerHTML='<div class="flex items-center gap-sm text-secondary p-lg"><span class="material-symbols-outlined animate-spin">refresh</span> Cargando histórico...</div>',Ce().then(t=>{t&&t.length>0&&(m=t,ne(e).historico=t),d()}).catch(()=>d())):d()}function Mt(a,e,s){const m=e.logisticsCentres,n=W(e),i=s.variables,c=new Date;let p="";if(i.fechaUF){const f=Math.floor((c-new Date(i.fechaUF))/864e5);f>30&&(p=`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> ${f} DÍAS SIN ACTUALIZAR</span>`)}else p='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> SIN FECHA</span>';a.innerHTML=`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-lg mb-lg">
      <!-- Valor UF y Margen -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Valor UF y Margen de Ganancia</h3>
        <div class="grid grid-cols-2 gap-md">
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">VALOR UF (CLP) ${p}</label>
            ${Z("variables.valorUF",i.valorUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">FECHA ACTUALIZACIÓN UF</label>
            ${Ct("variables.fechaUF",i.fechaUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">MARGEN DE GANANCIA (%)</label>
            ${Z("variables.margenGanancia",i.margenGanancia)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">GPS / CELULAR (UF MENSUAL)</label>
            ${Z("variables.gps.costoUF",i.gps.costoUF)}
          </div>
        </div>
        <p class="text-[11px] text-secondary mt-md">El costo GPS se prorratea dividiendo por los KM Mensuales Ofrecidos de cada centro/camión.</p>
      </div>

      <!-- Chofer -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Chofer — Remuneración y Comisión</h3>
        <div class="grid grid-cols-2 gap-md mb-md">
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">DÍAS HÁBILES MENSUALES</label>
            ${Z("variables.chofer.diasHabiles",i.chofer.diasHabiles)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">COMISIÓN POR SERVICIO (%)</label>
            ${Z("variables.chofer.comisionPct",i.chofer.comisionPct)}
          </div>
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">SUELDO MÍNIMO POR CENTRO ORIGEN (CLP)</p>
        <div class="space-y-xs">
          ${n.map(f=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${f.nombre}</span>
              ${Z(`variables.chofer.sueldoMinimo.${f.repId}`,i.chofer.sueldoMinimo[f.repId])}
            </div>`).join("")}
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-lg mb-lg">
      <!-- Neumáticos -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Desgaste de Neumáticos</h3>
        <div class="space-y-xs mb-md">
          <label class="font-label-caps text-label-caps text-secondary block">CICLO BASE (KM)</label>
          ${Z("variables.neumaticos.ciclo",i.neumaticos.ciclo)}
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE CAMBIO COMPLETO POR TIPO DE CAMIÓN</p>
        <div class="space-y-xs">
          ${be.map(f=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${f/1e3}.000 kg</span>
              ${Z(`variables.neumaticos.costos.${f}`,i.neumaticos.costos[f])}
            </div>`).join("")}
        </div>
      </div>

      <!-- Factor Ruta -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Factor Ruta (Geográfico)</h3>
        <p class="text-[12px] text-secondary mb-md">Multiplicador aplicado al Costo Ruta Total según la característica de la ruta (ver Administración de Rutas).</p>
        <div class="space-y-xs">
          ${["NORMAL","ISLA","EXTREMA"].map(f=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary font-bold">${f}</span>
              ${Z(`variables.factorRuta.${f}`,i.factorRuta[f])}
            </div>`).join("")}
        </div>
      </div>
    </div>

    <!-- Mantención -->
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Mantención Vehicular</h3>
      <div class="space-y-xs mb-md max-w-xs">
        <label class="font-label-caps text-label-caps text-secondary block">CICLO BASE AJUSTABLE (KM)</label>
        ${Z("variables.mantencion.ciclo",i.mantencion.ciclo)}
      </div>
      <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE MANTENCIÓN POR CENTRO ORIGEN Y TIPO DE CAMIÓN</p>
      ${_t(n,(f,u)=>`variables.mantencion.costos.${f}|${u}`,(f,u)=>(i.mantencion.costos||{})[`${f}|${u}`])}
    </div>

    <!-- KM Mensuales Ofrecidos -->
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">KM Mensuales Ofrecidos</h3>
      <p class="text-[12px] text-secondary mb-md">Determina los denominadores de los prorrateos fijos (SOAP, Seguro, Mantención, Neumáticos, GPS). Carga masiva CSV: columnas Centro_SAP, Tipo_Camion_Kg, KM_Mensual.</p>
      <div class="flex items-center gap-md bg-surface-container-low p-md rounded mb-md">
        <span class="material-symbols-outlined text-secondary">upload_file</span>
        <div class="flex-1">
          <p class="font-body-md text-body-md font-bold text-on-surface">Carga masiva CSV — KM Mensuales Ofrecidos</p>
          <p class="text-[11px] text-secondary">Columnas: Centro_SAP, Tipo_Camion_Kg, KM_Mensual</p>
        </div>
        <input type="file" id="km-csv" accept=".csv" class="text-[12px]">
      </div>
      ${_t(n,(f,u)=>`kmOfrecidos.${f}|${u}`,(f,u)=>s.kmOfrecidos[`${f}|${u}`])}
    </div>

  `,document.getElementById("km-csv").addEventListener("change",f=>{const u=f.target.files[0];u&&We(u,C=>{let j=0;C.forEach(_=>{const N=m.find(k=>k.id===(_.Centro_SAP||"").trim()),w=wt(_.Tipo_Camion_Kg);!N||!be.includes(w)||(s.kmOfrecidos[`${ct(e,N.id)}|${w}`]=Number(_.KM_Mensual)||0,j++)}),q(e),B(`${j} registros de KM Mensuales actualizados`),Mt(a,e,s)})})}function ae(a,e,s){const m=W(e),n=m.find(t=>t.centroIds.some(l=>["1001","1002","1003"].includes(String(l)))),i=m.find(t=>t.centroIds.some(l=>["1005"].includes(String(l)))),c=!!(n&&i),p=c?[...m.filter(t=>t!==n&&t!==i),{grupo:"__STGO_SB__",nombre:"Santiago + San Bernardo",centroIds:[...n?.centroIds||[],...i?.centroIds||[]],repId:n?.repId}].sort((t,l)=>(t.nombre||"").localeCompare(l.nombre||"","es")):m;let f=pt(e,s);if(ie==="regional"?f=f.filter(t=>(t.ruta.tipo||"").toUpperCase()==="COMUNA"&&t.ruta.clasificRuta==="Regional"):ie==="interregional"&&(f=f.filter(t=>t.ruta.clasificRuta==="Interregional")),H.size>0){const t=new Set(H);t.has("__STGO_SB__")&&c&&(t.delete("__STGO_SB__"),n&&t.add(n.grupo),i&&t.add(i.grupo)),f=f.filter(l=>t.has(l.ruta.origen_grupo))}c&&(H.size===0||H.has("__STGO_SB__")||H.has(n?.grupo)&&H.has(i?.grupo))&&(f=_a(f,n.grupo,i.grupo));const C=new Set(f.map(t=>t.ruta.destino||t.ruta.nombre||"").filter(Boolean));if(ue&&(f=f.filter(t=>String(t.truckType?.capKg)===ue)),Se){const t=Se.toLowerCase();f=f.filter(l=>(l.ruta.destino||l.ruta.nombre||"").toLowerCase().includes(t))}const j=ie!=="interregional",_={};m.forEach(t=>{_[t.grupo]=t.nombre});const N=s.participacionRutas||{},w=new Map;(e.extraCosts||[]).filter(t=>t.activo!==!1).forEach(t=>{const l=`${t.zona_id}__${t.ejes}`,g=w.get(l)||{ida:0,vuelta:0};w.set(l,{ida:g.ida+(Number(t.costo_ida)||0),vuelta:g.vuelta+(Number(t.costo_vuelta)||0)})});function k(t,l){const g=l<=1e4?2:3,b=w.get(`${t.id_zona_transporte}__${g}`);return b?b.ida+b.vuelta:0}const x=["Centro","ID Ruta","Destino","Clasificación","Tipo Camión (Kg)","KM","Peajes","Comb. Ida","Comb. Vuelta","Seguros","Costos Extras","Mantención","Neumáticos","GPS","Rem. Chofer","Var. Chofer","Factor","Costo Vuelta","Costo Total","Costo/KM"],S=j?[...x,"Peso","T. Ponderada"]:x;function o(){return H.size===0?"Todos los centros":H.size===1?p.find(t=>H.has(t.grupo))?.nombre||"1 centro":`${H.size} centros seleccionados`}a.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">

      <div class="flex items-center justify-between mb-md border-b border-outline-variant pb-sm">
        <div class="flex items-center gap-sm">
          <span class="material-symbols-outlined text-primary">calculate</span>
          <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Motor de Costo — Resultados</h2>
        </div>
        <div class="flex items-center gap-sm">
          ${ie!=="interregional"?`
          <button id="mc-actualizar" class="bg-primary hover:bg-[#930007] text-white font-bold px-md py-sm rounded flex items-center gap-sm text-xs uppercase">
            <span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Tarifas
          </button>`:""}
          <button id="mc-export" class="bg-surface border border-outline-variant hover:bg-surface-container-high text-on-surface font-bold px-md py-sm rounded flex items-center gap-sm text-xs uppercase">
            <span class="material-symbols-outlined text-[18px]">download</span> Exportar CSV
          </button>
        </div>
      </div>

      <!-- Toggle tipo de ruta -->
      <div class="flex items-center gap-xs mb-md">
        <span class="font-label-caps text-label-caps text-secondary mr-sm text-[11px] uppercase">Tipo:</span>
        ${[["regional","Regional"],["interregional","Interregional"],["todas","Todas"]].map(([t,l])=>`
        <button class="mc-tipo-btn px-md py-xs rounded border text-[12px] font-bold uppercase transition-colors ${ie===t?"bg-primary text-white border-primary":"bg-white border-outline-variant text-on-surface hover:bg-surface-container-high"}"
          data-tipo="${t}">${l}</button>`).join("")}
      </div>

      <!-- Filtros -->
      <div class="flex flex-wrap items-end gap-md mb-md">

        <!-- Multi-select centros -->
        <div class="relative">
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">CENTRO ORIGEN</label>
          <button id="mc-centro-btn" class="border border-[#CED4DA] px-sm py-[9px] bg-white text-left w-56 font-body-md text-body-md flex justify-between items-center gap-sm">
            <span id="mc-centro-label">${o()}</span>
            <span class="material-symbols-outlined text-[18px] text-secondary flex-shrink-0">expand_more</span>
          </button>
          <div id="mc-centro-panel" class="hidden absolute z-50 bg-white border border-[#CED4DA] shadow-lg w-64 max-h-72 overflow-y-auto mt-1">
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer border-b border-outline-variant">
              <input type="checkbox" id="mc-c-all" ${H.size===0?"checked":""}>
              <span class="font-body-md text-body-md font-bold">Todos</span>
            </label>
            ${p.map(t=>`
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer">
              <input type="checkbox" class="mc-c-item" value="${P(t.grupo)}" ${H.has(t.grupo)?"checked":""}>
              <span class="font-body-md text-body-md">${P(t.nombre)}</span>
            </label>`).join("")}
          </div>
        </div>

        <!-- Tipo camión -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO CAMIÓN (KG)</label>
          <select id="mc-f-capkg" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="5000"  ${ue==="5000"?"selected":""}>5.000 Kg</option>
            <option value="10000" ${ue==="10000"?"selected":""}>10.000 Kg</option>
            <option value="15000" ${ue==="15000"?"selected":""}>15.000 Kg</option>
            <option value="28000" ${ue==="28000"?"selected":""}>28.000 Kg</option>
          </select>
        </div>

        <!-- Búsqueda destino (datalist filtrado por centros) -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">BUSCAR DESTINO</label>
          <input id="mc-f-comuna" type="text" list="mc-destinos-list"
            placeholder="Filtrar destino..." value="${P(Se)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
          <datalist id="mc-destinos-list">
            ${[...C].sort().map(t=>`<option value="${P(t)}">`).join("")}
          </datalist>
        </div>

        <!-- Limpiar filtros -->
        <button id="mc-reset" class="border border-outline-variant px-md py-sm text-[12px] text-secondary hover:bg-surface-container-high rounded flex items-center gap-xs">
          <span class="material-symbols-outlined text-[16px]">filter_alt_off</span> Limpiar
        </button>
      </div>

      <div class="text-[12px] text-secondary mb-sm">${f.length} fila(s) encontrada(s)</div>

      <!-- Tabla -->
      <div class="bg-surface border border-outline-variant overflow-hidden rounded overflow-x-auto">
        <table class="w-full zebra-table border-collapse text-[12px]">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              ${S.map((t,l)=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase whitespace-nowrap${l>2?" text-right":""}">${t}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-data-mono text-data-mono">
            ${f.length===0?`<tr><td colspan="${S.length}" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>`:f.slice(X*Oe,(X+1)*Oe).map(t=>{const g=(N[t.ruta.id]||N[t.ruta.codigo]||(t.ruta._allCodigos||[]).reduce((D,z)=>D||N[z],null)||(t.ruta._allIds||[]).reduce((D,z)=>D||N[z],null))?.pct||0,b=Math.round((t.item11_costoKmFinal||0)*g/100),h=t._merged?(_[t.ruta.origen_grupo]||t.ruta.origen_grupo)+"+SB":_[t.ruta.origen_grupo]||t.ruta.origen_grupo,R=(t.item3_soapKm||0)+(t.item4_seguroKm||0),A=t.truckType?.capKg||t.capKg||0,y=A?A.toLocaleString("es-CL"):"—",I=k(t.ruta,A),$=t.ruta.clasificRuta==="Interregional";return`<tr class="border-b border-outline-variant${$?" bg-blue-50/30":""}">
                    <td class="p-md font-bold whitespace-nowrap">${h}</td>
                    <td class="p-md">${t.ruta.codigo}</td>
                    <td class="p-md whitespace-nowrap">${t.ruta.destino||""}</td>
                    <td class="p-md text-right">${t.ruta.clasificRuta||""}</td>
                    <td class="p-md text-right">${y}</td>
                    <td class="p-md text-right">${t.km}</td>
                    <td class="p-md text-right">${V(t.item1_peajes)}</td>
                    <td class="p-md text-right">${V(t.combIda)}</td>
                    <td class="p-md text-right">${V(t.combVuelta)}</td>
                    <td class="p-md text-right">${V(R)}</td>
                    <td class="p-md text-right ${I>0?"text-amber-700 font-bold":""}">${I>0?V(I):"—"}</td>
                    <td class="p-md text-right">${V(t.item5_mantKm)}</td>
                    <td class="p-md text-right">${V(t.item6_neumKm)}</td>
                    <td class="p-md text-right">${V(t.item7_gpsKm)}</td>
                    <td class="p-md text-right">${V(t.item8_choferBaseDiario)}</td>
                    <td class="p-md text-right">${V(t.item9_varChofer)}</td>
                    <td class="p-md text-right font-bold">${(t.factorRuta||1).toFixed(2)}</td>
                    <td class="p-md text-right">${V(t.costoVuelta)}</td>
                    <td class="p-md text-right font-bold">${V(t.item10_costoRutaTotal)}</td>
                    <td class="p-md text-right font-bold text-primary">${V(t.item11_costoKmFinal)}</td>
                    ${j?`
                    <td class="p-md text-right">${$?"—":g.toFixed(2)+"%"}</td>
                    <td class="p-md text-right">${$?"—":V(b)}</td>`:""}
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${ca(f.length,X,Oe,"mc-pag-prev","mc-pag-next")}
    </div>
  `,a.querySelectorAll(".mc-tipo-btn").forEach(t=>{t.addEventListener("click",()=>{ie=t.dataset.tipo,X=0,ae(a,e,s)})});const r=document.getElementById("mc-centro-btn"),d=document.getElementById("mc-centro-panel");r?.addEventListener("click",t=>{t.stopPropagation(),d.classList.toggle("hidden")}),document.addEventListener("click",()=>d?.classList.add("hidden"),{once:!0}),document.getElementById("mc-c-all")?.addEventListener("change",()=>{H.clear(),a.querySelectorAll(".mc-c-item").forEach(t=>t.checked=!1),X=0,ae(a,e,s)}),a.querySelectorAll(".mc-c-item").forEach(t=>{t.addEventListener("change",()=>{H.clear(),a.querySelectorAll(".mc-c-item:checked").forEach(l=>H.add(l.value)),X=0,ae(a,e,s)})}),document.getElementById("mc-f-capkg")?.addEventListener("change",t=>{ue=t.target.value,X=0,ae(a,e,s)}),document.getElementById("mc-f-comuna")?.addEventListener("input",t=>{const l=t.target.selectionStart;Se=t.target.value,X=0,ae(a,e,s);const g=document.getElementById("mc-f-comuna");g&&(g.focus(),g.setSelectionRange(l,l))}),document.getElementById("mc-reset")?.addEventListener("click",()=>{H.clear(),ue="",Se="",X=0,ae(a,e,s)}),document.getElementById("mc-pag-prev")?.addEventListener("click",()=>{X=Math.max(0,X-1),ae(a,e,s)}),document.getElementById("mc-pag-next")?.addEventListener("click",()=>{X=Math.min(Math.ceil(f.length/Oe)-1,X+1),ae(a,e,s)}),document.getElementById("mc-actualizar")?.addEventListener("click",async()=>{const t=document.getElementById("mc-actualizar");t&&(t.disabled=!0,t.textContent="Calculando...");try{if(!ne(e).historico?.length){const h=await Ce();h?.length&&(ne(e).historico=h)}const l=Be(e);l&&Object.keys(l).length>0&&(s.participacionRutas=l,q(e));const g=H.size===1?[...H][0]:"",b=Ve(e,s,g);B(`Tarifas actualizadas — ${b.size} tipo(s) de camión sincronizado(s)`),ae(a,e,s)}finally{t&&(t.disabled=!1,t.textContent="Actualizar Tarifas")}}),document.getElementById("mc-export")?.addEventListener("click",()=>{const t=[...x,...j?["Peso_Pct","Tarifa_Ponderada"]:[]],l=f.map(g=>{const b=g._merged?(_[g.ruta.origen_grupo]||g.ruta.origen_grupo)+"+SB":_[g.ruta.origen_grupo]||g.ruta.origen_grupo,R=(N[g.ruta.id]||N[g.ruta.codigo]||(g.ruta._allCodigos||[]).reduce((v,L)=>v||N[L],null)||(g.ruta._allIds||[]).reduce((v,L)=>v||N[L],null))?.pct||0,A=Math.round((g.item11_costoKmFinal||0)*R/100),y=(g.item3_soapKm||0)+(g.item4_seguroKm||0),I=g.truckType?.capKg||g.capKg||0,$=k(g.ruta,I),D=g.ruta.clasificRuta==="Interregional",z=[b,g.ruta.codigo,g.ruta.destino||"",g.ruta.clasificRuta||"",I||"",g.km,Math.round(g.item1_peajes),Math.round(g.combIda||0),Math.round(g.combVuelta||0),Math.round(y),Math.round($),Math.round(g.item5_mantKm),Math.round(g.item6_neumKm),Math.round(g.item7_gpsKm),Math.round(g.item8_choferBaseDiario),Math.round(g.item9_varChofer),(g.factorRuta||1).toFixed(2),Math.round(g.costoVuelta||0),Math.round(g.item10_costoRutaTotal),Math.round(g.item11_costoKmFinal)];return j&&z.push(D?"":R.toFixed(2),D?"":A),z});Re(`motor_costo_${ie}_${Date.now()}.csv`,ke(t,l)),B("CSV exportado")})}export{ms as gruposReajuste,bs as proponerReajusteCamiones,Aa as reajusteCamionesFilas,ua as renderTariffTransportView,Ja as setActiveSub};
