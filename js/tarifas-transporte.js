import{getDatabase as Mt,saveDatabase as F,getCentreName as Te,getTariffConfig as Pt,getClientTariffConfig as re,truckCapKg as Ne,getOrigenGroups as W,getGroupRepId as it,buildTruckTypes as Ot,TRUCK_BASE_TYPES as zt,loadHistoricoFlete360 as Ee,deleteRow as lt}from"./data.js?v=99b844b255";import{CAP_LIST as be,calcularMatrizCostos as ct,calcularCostoRuta as Dt}from"./tarifas-engine.js?v=6a4e66f577";import{formatCLP as B,parseCSV as qe,showAlert as D,toCSV as ke,downloadFile as Re,escapeHtml as M}from"./utils.js";import{supabase as Bt}from"./supabase-client.js?v=fd17fd7d20";import{getField as Y}from"./zonas-transporte.js?v=ae3cbe6686";import{renderZcapView as dt,calcZcapRow as pt}from"./zcap.js?v=384543f7e6";import{capKgRow as Ce,esBase as Le,esChico as _e,esProporcional as Ge,interpolarComponentes as ut,etiquetaMetodo as Vt,CAPS_BASE as Kt}from"./flota.js?v=bf24405fb4";import{can as mt}from"./permisos.js?v=a8b193e9fb";import{renderPeajesV2 as He,setPeajesTab as bt,renderCombustiblesV2 as Ut,renderSegurosV2 as Ft,renderCostosExtrasV2 as qt,renderVariablesV2 as Gt,renderMotorV2 as Ht}from"./tarifas-insumos.js?v=c48bf9f65f";import{esc as U,fmt as J,clp as xe,numIn as Ze,wireNumIns as Zt,rerenderKeepFocus as ft,debounce as Jt,chainHtml as Xt,wireChain as gt,changesBarHtml as Qt,wireChangesBar as Wt,textoImpacto as Yt,setParamPill as ea,usuarioSesion as ta}from"./tarifas-ui.js?v=00c1967c3d";import{confirmar as Je}from"./confirmar.js?v=84d7f13f40";import{cargarVigente as aa,vigenteCache as Xe,onVigente as sa,asegurarVigente as xt,wireAvisoCamiones as oa,valorParam as ht,ultimaActualizacion as vt,fechaHora as fe,usuarioCorto as yt,estilosVigente as ra,diffCamiones as na}from"./tarifa-vigente.js?v=641976debf";window.addEventListener("db_sync_error",a=>{const e=a.detail||"Error desconocido";typeof D=="function"&&D("Error al guardar en servidor: "+e+". Los cambios están guardados localmente pero podrían perderse al recargar.","error")});let ee="peajes";function Ha(a){ee=a}let Za="",we="",ge="",oe=!1,ce=!1,Me="",he="",de=!1,ve=!1,Ja="",Xa="",Qa="",ne="regional",G=new Set,pe="",je="",Q=0,Wa="",Ya="",es="",ts="",as=0,ss=0;const Pe=50;function ia(a,e,o,b,n){if(a<=o)return"";const i=Math.ceil(a/o),c=e*o+1,m=Math.min((e+1)*o,a),f=e===0?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer",p=e>=i-1?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer";return`<div class="flex items-center justify-between mt-sm pt-sm border-t border-outline-variant text-[12px] text-secondary">
    <span>${c.toLocaleString("es-CL")}–${m.toLocaleString("es-CL")} de ${a.toLocaleString("es-CL")} filas</span>
    <div class="flex items-center gap-xs">
      <button id="${b}" class="px-sm py-xs border border-outline-variant rounded ${f}" ${e===0?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_left</span>
      </button>
      <span class="px-sm">Pág. ${e+1} / ${i}</span>
      <button id="${n}" class="px-sm py-xs border border-outline-variant rounded ${p}" ${e>=i-1?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_right</span>
      </button>
    </div>
  </div>`}function la(a,e,o){const b=e.split(".");let n=a;for(let i=0;i<b.length-1;i++)(typeof n[b[i]]!="object"||n[b[i]]===null)&&(n[b[i]]={}),n=n[b[i]];n[b[b.length-1]]=o}function os(a,e,o){const b=e.split(".");let n=a;for(const i of b){if(n==null)return o;n=n[i]}return n===void 0?o:n}const Se="w-full border border-[#CED4DA] p-xs font-data-mono text-data-mono text-right focus:border-primary focus:ring-0 transition-all bg-white rounded";function H(a,e,o=""){const b=Number(e??0),n=isNaN(b)?"0":b.toLocaleString("es-CL",{maximumFractionDigits:6});return`<input type="text" inputmode="decimal" class="${Se}" data-path="${a}" data-numeric="1" value="${n}" ${o}>`}function $t(a,e,o=""){return`<input type="date" class="${Se} text-left" data-path="${a}" value="${e||""}" ${o}>`}function rs(a,e,o=""){return`<input type="text" class="${Se} text-left" data-path="${a}" value="${e||""}" ${o}>`}function Et(a,e,o){return`
    <div class="bg-surface border border-outline-variant overflow-x-auto rounded">
      <table class="w-full zebra-table border-collapse">
        <thead>
          <tr class="bg-surface-container-high text-left border-b border-outline-variant">
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo Camión</th>
            ${a.map(b=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${b.nombre}</th>`).join("")}
          </tr>
        </thead>
        <tbody class="font-body-md text-body-md">
          ${be.map(b=>`
            <tr class="border-b border-outline-variant">
              <td class="p-md font-bold font-data-mono text-data-mono">${b/1e3}.000 kg</td>
              ${a.map(n=>`<td class="p-sm w-28">${H(e(n.repId,b),o(n.repId,b))}</td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}function Qe(a,e){const o=new FileReader;o.onload=b=>e(qe(b.target.result)),o.readAsText(a,"UTF-8")}function Ct(a){let e=Number(String(a).replace(/[^\d.]/g,""));return e?(e<=28&&(e=e*1e3),e):0}const ca=["peajes","peajes-inter","concesiones"];function da(a){const e=Mt(),o=Pt(e),b=ca.includes(ee),n=["camiones","zcap","peajes","peajes-inter","concesiones","combustibles","seguros","costos-extras","variables","resultados","resultados-inter","variacion","reajuste","contratos"];if(xt(e).catch(c=>console.warn("Tarifa vigente:",c.message||c)),n.includes(ee)){a.innerHTML='<div id="tt-content"></div>';const c=document.getElementById("tt-content");switch(ee){case"camiones":Tt(c,e,o);break;case"zcap":dt(c);break;case"variacion":import("./variacion-tarifa.js?v=df488c7d12").then(m=>m.renderVariacionTarifa(c)).catch(m=>{console.error(m),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Variación Tarifa: ${M(m.message||String(m))}</div>`});break;case"reajuste":import("./reajuste-tarifa.js?v=12c0602699").then(m=>m.renderReajusteTarifa(c)).catch(m=>{console.error(m),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Reajuste Polinómico: ${M(m.message||String(m))}</div>`});break;case"contratos":import("./contratos.js?v=12c0602699").then(m=>m.renderContratos(c)).catch(m=>{console.error(m),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Contratos: ${M(m.message||String(m))}</div>`});break;case"peajes":He(c,e,o);break;case"peajes-inter":bt("inter"),He(c,e,o);break;case"concesiones":bt("conc"),He(c,e,o);break;case"combustibles":Ut(c,e,o);break;case"seguros":Ft(c,e,o);break;case"costos-extras":qt(c,e,o);break;case"variables":Gt(c,e,o);break;default:Ht(c,e,o,{onActualizarPonderados:()=>_a(e,o)})}if(ee==="camiones"||ee==="resultados"){const m=ee;Ca(e,o).then(f=>{f&&ee===m&&a.isConnected&&da(a)}).catch(f=>console.warn("Participación automática:",f.message||f))}return}a.innerHTML=`
    <div class="mb-xl">
      <h1 class="font-headline-lg text-headline-lg text-on-surface">Administrador de Tarifas Transporte</h1>
      <p class="font-body-lg text-body-lg text-secondary">Gestione las variables operacionales y monetarias que alimentan el motor de costos (ZCAP) por ruta y tipo de camión.</p>
    </div>

    ${b?`
    <div class="flex gap-sm mb-lg border-b border-outline-variant pb-sm overflow-x-auto" id="tt-subtabs">
      ${We("peajes","toll","Peajes Regionales")}
      ${We("peajes-inter","alt_route","Peajes Interregionales")}
      ${We("concesiones","account_balance","Administrador de Concesiones")}
    </div>`:""}

    <div id="tt-content"></div>
  `,b&&document.querySelectorAll(".tt-subtab").forEach(c=>{c.addEventListener("click",()=>{ee=c.dataset.sub,i()})}),i();function i(){document.querySelectorAll(".tt-subtab").forEach(m=>{m.className=m.dataset.sub===ee?"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-primary text-white cursor-pointer whitespace-nowrap":"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary hover:text-primary cursor-pointer whitespace-nowrap"});const c=document.getElementById("tt-content");switch(ee){case"peajes":ba(c,e,o);break;case"peajes-inter":$e(c,e,o);break;case"concesiones":ma(c,e,o);break;case"camiones":Tt(c,e,o);break;case"combustibles":rt(c,e,o);break;case"seguros":kt(c,e,o);break;case"costos-extras":_t(c,e,o);break;case"participacion":Ta(c,e,o);break;case"variables":Rt(c,e,o);break;case"resultados":ne="regional",Q=0,ae(c,e,o);break;case"resultados-inter":ne="interregional",Q=0,ae(c,e,o);break;case"zcap":dt(c);break}c._hasChangeListener||(c._hasChangeListener=!0,c.addEventListener("change",m=>{const f=m.target.dataset.path;if(!f)return;if(m.target.dataset.handled==="1"){delete m.target.dataset.handled;return}let p=m.target.value;m.target.type==="number"?p=p===""?0:Number(p):m.target.dataset.numeric&&(p=p===""?0:Number(String(p).replace(/\./g,"").replace(",",".")),isNaN(p)&&(p=0)),la(o,f,p),F(e)}))}}const pa=["BARCAZA","TRAVESÍA","ACARREO","PEAJE ESPECIAL","PERNOCTE","ESCOLTA","DESCARRILAMIENTO","FLETE ESPECIAL"],ua={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"};function _t(a,e,o){const b=W(e),n=(e.routes||[]).filter(r=>r.activo);e.extraCosts=e.extraCosts||[];const i=new Map((e.transportZones||[]).map(r=>[r.zona,r]));let c=window._ceFiltroCentro||"",m=window._ceFiltroBuscar||"",f=window._ceFiltroEjes||"";function p(r){let d=n.filter(l=>l.id_zona_transporte);if(r){const l=b.find(u=>u.grupo===r),g=l?l.centroIds:[];d=d.filter(u=>g.includes(u.origenId)||u.origen_grupo===r)}const t=new Set;return d.filter(l=>t.has(l.id_zona_transporte)?!1:(t.add(l.id_zona_transporte),!0)).map(l=>{const g=i.get(l.id_zona_transporte);return{id:l.id_zona_transporte,label:g&&(g.denominacion||g.comuna)||l.id_zona_transporte}}).sort((l,g)=>l.label.localeCompare(g.label))}function C(r){const d=i.get(r);return d&&(d.denominacion||d.comuna)||r}function j(){let r=e.extraCosts.filter(d=>d.activo!==!1);if(c){const d=new Set(p(c).map(t=>t.id));r=r.filter(t=>d.has(t.zona_id))}if(f&&(r=r.filter(d=>Number(d.ejes)===Number(f))),m){const d=m.toLowerCase();r=r.filter(t=>C(t.zona_id).toLowerCase().includes(d)||t.zona_id?.toLowerCase().includes(d))}return r}function _(){window._ceFiltroCentro=c,window._ceFiltroBuscar=m,window._ceFiltroEjes=f,_t(a,e,o)}const N=j(),w=e.extraCosts.filter(r=>r.activo!==!1).length,R=[...new Set(e.extraCosts.filter(r=>r.activo!==!1).map(r=>r.zona_id))].length,x=N.reduce((r,d)=>r+(Number(d.costo_ida)||0)+(Number(d.costo_vuelta)||0),0),I=b.map(r=>({id:r.grupo,nombre:r.nombre}));a.innerHTML=`
    <datalist id="ce-items-list">
      ${pa.map(r=>`<option value="${M(r)}">`).join("")}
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${R}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Total Visible (Ida + Vuelta)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-primary">${B(x)}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="ce-f-centro" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${I.map(r=>`<option value="${M(r.id)}" ${r.id===c?"selected":""}>${M(r.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">BUSCAR ZONA</label>
          <input id="ce-f-buscar" type="text" placeholder="Nombre o código de zona…" value="${M(m)}"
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
                    <td class="p-md font-data-mono text-data-mono text-secondary">${M(r.zona_id||"—")}</td>
                    <td class="p-md font-bold">${M(t)}</td>
                    <td class="p-md">${ua[r.ejes]||r.ejes}</td>
                    <td class="p-md">
                      <span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[11px]">
                        ${M(r.item||"—")}
                      </span>
                    </td>
                    <td class="p-md text-right font-data-mono text-data-mono">${B(r.costo_ida)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono">${B(r.costo_vuelta)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono font-bold">${B(d)}</td>
                    <td class="p-md text-center flex items-center justify-center gap-sm">
                      <button class="ce-editar text-secondary hover:text-primary" data-ce-id="${M(r.id)}" title="Editar">
                        <span class="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button class="ce-eliminar text-secondary hover:text-red-600" data-ce-id="${M(r.id)}" title="Eliminar">
                        <span class="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,a.querySelector("#ce-f-centro")?.addEventListener("change",r=>{c=r.target.value,_()}),a.querySelector("#ce-f-ejes")?.addEventListener("change",r=>{f=r.target.value,_()}),a.querySelector("#ce-f-buscar")?.addEventListener("input",r=>{const d=r.target.selectionStart;m=r.target.value,_();const t=a.querySelector("#ce-f-buscar");t&&(t.focus(),t.setSelectionRange(d,d))}),a.querySelector("#ce-agregar")?.addEventListener("click",()=>s(null)),a.querySelectorAll(".ce-editar").forEach(r=>{r.addEventListener("click",()=>{const d=e.extraCosts.find(t=>t.id===r.dataset.ceId);d&&s(d)})}),a.querySelectorAll(".ce-eliminar").forEach(r=>{r.addEventListener("click",async()=>{if(!await Je("¿Eliminar este ítem de costo extra?"))return;const d=r.dataset.ceId;e.extraCosts=e.extraCosts.filter(t=>t.id!==d),F(e,{syncOnly:["extraCosts"]}),lt("extraCosts",d).catch(t=>console.error("Error al borrar costo extra en Supabase:",t.message||t)),_()})});function s(r){const d=!r,t=p(""),l=document.createElement("div");l.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",l.innerHTML=`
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
              ${t.map(g=>`<option value="${M(g.id)}" ${r&&r.zona_id===g.id?"selected":""}>${M(g.id)} — ${M(g.label)}</option>`).join("")}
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
              value="${M(r?r.item:"")}"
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
    `,document.body.appendChild(l),l.querySelector("#ce-m-cancel").addEventListener("click",()=>l.remove()),l.querySelector("#ce-m-save").addEventListener("click",()=>{const g=l.querySelector("#ce-m-zona").value.trim(),u=Number(l.querySelector("#ce-m-ejes").value),h=l.querySelector("#ce-m-item").value.trim().toUpperCase(),L=Number(l.querySelector("#ce-m-ida").value)||0,S=Number(l.querySelector("#ce-m-vuelta").value)||0;if(!g){alert("Selecciona una zona de transporte.");return}if(!h){alert("Ingresa un ítem de costo (ej: BARCAZA).");return}const y=new Date().toISOString();d?e.extraCosts.push({id:`ce_${g}_${u}_${Date.now()}`,zona_id:g,ejes:u,item:h,costo_ida:L,costo_vuelta:S,activo:!0,created_at:y,updated_at:y}):Object.assign(r,{zona_id:g,ejes:u,item:h,costo_ida:L,costo_vuelta:S,updated_at:y}),F(e),l.remove(),_()})}}function We(a,e,o){return`<button class="tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary cursor-pointer whitespace-nowrap" data-sub="${a}">
    <span class="material-symbols-outlined text-[16px]">${e}</span> ${o}
  </button>`}const Ye={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"},ye=500;function Oe(a,e,o){return(a.routeTolls||[]).find(b=>b.route_id===e&&Number(b.ejes)===o)}function ze(a,e,o,b){return`<input type="number" step="any" class="${Se}" data-toll-route="${a}" data-toll-ejes="${e}" data-toll-field="${o}" value="${b??0}">`}const et=[{nombre:"COPSA",ruta:"Ruta 5 Norte",tramo:"Los Vilos – La Serena",region:"Coquimbo",tipo:"Autopista",activa:!0},{nombre:"COVICORVI",ruta:"Ruta 5 Norte",tramo:"La Serena – Vallenar",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Nuevo Camino",ruta:"Ruta 5 Norte",tramo:"Vallenar – Caldera",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Autopista del Itata",ruta:"Ruta 5 Sur",tramo:"Talca – Chillán",region:"Maule / Ñuble",tipo:"Autopista",activa:!0},{nombre:"Ruta del Maipo",ruta:"Ruta 5 Sur",tramo:"Chillán – Collipulli",region:"Ñuble / La Araucanía",tipo:"Autopista",activa:!0},{nombre:"COVISUR",ruta:"Ruta 5 Sur",tramo:"Collipulli – Temuco",region:"La Araucanía",tipo:"Autopista",activa:!0},{nombre:"Ruta de la Araucanía",ruta:"Ruta 5 Sur",tramo:"Temuco – Río Bueno",region:"La Araucanía / Los Ríos",tipo:"Autopista",activa:!0},{nombre:"Ruta de los Ríos",ruta:"Ruta 5 Sur",tramo:"Río Bueno – Puerto Montt",region:"Los Ríos / Los Lagos",tipo:"Autopista",activa:!0},{nombre:"Autopista Central",ruta:"Ruta 5 / Norte-Sur",tramo:"Autopista Urbana Norte-Sur",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Costanera Norte",ruta:"Ruta 78",tramo:"Costanera Norte expreso",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Vespucio Norte Express",ruta:"Américo Vespucio Norte",tramo:"Avenida Las Rejas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Américo Vespucio Sur Express",ruta:"Américo Vespucio Sur",tramo:"Lo Ovalle – Príncipe de Gales",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Autopista Vespucio Oriente",ruta:"Américo Vespucio Oriente",tramo:"Las Vizcachas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Túnel San Cristóbal",ruta:"Ruta Sin Número",tramo:"Providencia – Recoleta",region:"Región Metropolitana",tipo:"Túnel",activa:!0},{nombre:"Acceso Nororiente",ruta:"Ruta G-21",tramo:"Príncipe de Gales – Av. El Golf",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Rutas del Pacífico",ruta:"Ruta 68",tramo:"Santiago – Valparaíso / Viña",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Litoral Central",ruta:"Ruta 68",tramo:"Casablanca – Larapinta",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Autopista Los Libertadores",ruta:"Ruta 57 CH",tramo:"Santiago – Los Andes",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Túnel El Melón",ruta:"Ruta 60 CH",tramo:"Nogales – Calera (Túnel)",region:"Valparaíso",tipo:"Túnel",activa:!0},{nombre:"Autopista del Sol",ruta:"Ruta 78",tramo:"Santiago – San Antonio",region:"Región Metropolitana",tipo:"Autopista",activa:!0},{nombre:"Variante Melipilla",ruta:"Ruta 78",tramo:"Santiago – Melipilla",region:"Región Metropolitana",tipo:"Autopista",activa:!0}];function ma(a,e,o){o.concesionesVariacion=o.concesionesVariacion||{};const b=[...new Set(et.map(C=>C.region))];let n="",i="",c="",m={};function f(C){return new Set((o.peajes||[]).filter(j=>j.concesionaria===C).map(j=>j.rutaId)).size}function p(){let C=et.filter(w=>{if(n&&w.region!==n||i&&w.tipo!==i)return!1;if(c){const R=c.toLowerCase();if(!w.nombre.toLowerCase().includes(R)&&!w.tramo.toLowerCase().includes(R)&&!w.ruta.toLowerCase().includes(R))return!1}return!0});const j=[...new Set(et.map(w=>w.tipo))],_=w=>w==="Urbana TAG"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">TAG</span>':w==="Túnel"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">TÚNEL</span>':'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">AUTOPISTA</span>',N=Object.keys(o.concesionesVariacion).some(w=>o.concesionesVariacion[w]);a.innerHTML=`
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
              ${b.map(w=>`<option value="${M(w)}" ${n===w?"selected":""}>${M(w)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">TIPO</label>
            <select id="con-f-tipo" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-40">
              <option value="">Todos</option>
              ${j.map(w=>`<option value="${M(w)}" ${i===w?"selected":""}>${M(w)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">BUSCAR</label>
            <input id="con-f-buscar" type="text" placeholder="Nombre, ruta o tramo..."
              value="${M(c)}"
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
              ${C.length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>':C.map((w,R)=>{const x=o.concesionesVariacion[w.nombre]??"",I=f(w.nombre),s=x!==""&&Number(x)!==0;return`
                  <tr class="border-b border-outline-variant ${R%2===0?"":"bg-surface-container-lowest"}">
                    <td class="p-md font-bold text-on-surface">${M(w.nombre)}</td>
                    <td class="p-md font-data-mono text-data-mono text-secondary">${M(w.ruta)}</td>
                    <td class="p-md">${M(w.tramo)}</td>
                    <td class="p-md text-secondary">${M(w.region)}</td>
                    <td class="p-md">${_(w.tipo)}</td>
                    <td class="p-md text-right">
                      ${I>0?`<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-container-high text-secondary">${I}</span>`:'<span class="text-secondary">—</span>'}
                    </td>
                    <td class="p-md text-center">
                      <div class="flex items-center justify-center gap-xs">
                        <input
                          type="number" step="0.1" min="0" max="100"
                          placeholder="0.0"
                          value="${M(String(x))}"
                          data-nombre="${M(w.nombre)}"
                          class="con-var-input border border-[#CED4DA] p-xs font-data-mono text-data-mono bg-white w-20 text-right ${s?"border-amber-400 bg-amber-50":""}">
                        <span class="text-secondary font-bold">%</span>
                        ${s?`<span class="inline-flex px-1 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700">+${Number(x).toFixed(1)}%</span>`:""}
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
    `,a.querySelector("#con-f-region")?.addEventListener("change",w=>{n=w.target.value,p()}),a.querySelector("#con-f-tipo")?.addEventListener("change",w=>{i=w.target.value,p()}),a.querySelector("#con-f-buscar")?.addEventListener("input",w=>{const R=w.target.selectionStart;c=w.target.value,p();const x=a.querySelector("#con-f-buscar");x&&(x.focus(),x.setSelectionRange(R,R))}),a.querySelectorAll(".con-var-input").forEach(w=>{w.addEventListener("change",R=>{m[R.target.dataset.nombre]=R.target.value===""?null:Number(R.target.value)})}),a.querySelector("#con-guardar")?.addEventListener("click",()=>{a.querySelectorAll(".con-var-input").forEach(w=>{m[w.dataset.nombre]=w.value===""?null:Number(w.value)}),Object.entries(m).forEach(([w,R])=>{R===null||R===0?delete o.concesionesVariacion[w]:o.concesionesVariacion[w]=R}),m={},F(e),D("✓ Variaciones de concesiones guardadas"),p()})}p()}function ba(a,e,o){ie(a,e,o)}function ie(a,e,o){const b=(e.routes||[]).filter(s=>s.activo&&s.clasificRuta==="Regional"&&(s.tipo||"").toUpperCase()==="COMUNA"),n=W(e),i=n.map(s=>({id:s.grupo,nombre:s.nombre})),c=new Map((e.transportZones||[]).map(s=>[s.zona,s])),m=ge?(()=>{const s=n.find(r=>r.grupo===ge);return s?b.filter(r=>r.origen_grupo?r.origen_grupo===s.grupo:s.centroIds.includes(r.origenId)):b})():b,f=[...new Map(m.map(s=>{const r=c.get(s.id_zona_transporte);return r?{id:r.zona,label:r.denominacion||r.zona}:null}).filter(Boolean).map(s=>[s.id,s])).values()].sort((s,r)=>s.label.localeCompare(r.label));let p=[];if(b.forEach(s=>{[2,3].forEach(r=>{p.push({ruta:s,ejes:r,toll:Oe(e,s.id,r)})})}),we&&(p=p.filter(s=>s.ruta.id_zona_transporte===we)),ge){const s=n.find(r=>r.grupo===ge);s&&(p=p.filter(r=>r.ruta.origen_grupo?r.ruta.origen_grupo===s.grupo:s.centroIds.includes(r.ruta.origenId)))}const C=p,j=[...new Set(C.map(s=>s.ruta.id))],_=C.filter(s=>!s.toll||!s.toll.calculado_en).length,N=C.filter(s=>s.toll&&s.toll.needs_review).length,w=j.length,R=C.length;ce?p=p.filter(s=>s.toll&&s.toll.needs_review):oe&&(p=p.filter(s=>!s.toll||!s.toll.calculado_en));const x=p.length,I=p.slice(0,ye);a.innerHTML=`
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
        <button id="pj-kpi-todas" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${!oe&&!ce?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Rutas Registradas</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${w}</p>
        </button>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${R}</p>
        </div>
        <button id="pj-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${oe?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${_}</p>
        </button>
        <button id="pj-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ce?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${N>0?"text-primary":"text-on-surface"}">${N}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pj-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${f.map(s=>`<option value="${M(s.id)}" ${s.id===we?"selected":""}>${M(s.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pj-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${i.map(s=>`<option value="${M(s.id)}" ${s.id===ge?"selected":""}>${M(s.nombre)}</option>`).join("")}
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
            ${I.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas que coincidan con los filtros.</td></tr>':I.map(({ruta:s,ejes:r,toll:d})=>{const t=n.find(S=>S.grupo===s.origen_grupo)||n.find(S=>S.centroIds.includes(s.origenId)),l=t?t.nombre:Te(e,s.origenId)||"",g=s.km!=null?s.km.toFixed(1)+" KM":"—";let u;return!d||!d.calculado_en?u='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':d.notFound||d.not_found?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':d.needs_review?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':u='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${d&&(d.notFound||d.not_found)?"border-b border-outline-variant bg-amber-50":d&&d.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${M(s.codigo||"")}</td>
                  <td class="p-md">${M(l)}</td>
                  <td class="p-md">${M(s.destino||"")}</td>
                  <td class="p-md">${Ye[r]}</td>
                  <td class="p-md w-32">
                    ${ze(s.id,r,"peaje_ida",d?d.peaje_ida:0)}
                    ${d&&(d.mainline_ida||d.ramp_ida||d.electronic_ida)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${d.mainline_ida?`<span title="Troncal">T:${B(d.mainline_ida)}</span> `:""}${d.ramp_ida?`<span title="Lateral">L:${B(d.ramp_ida)}</span> `:""}${d.electronic_ida?`<span title="TAG">E:${B(d.electronic_ida)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md w-32">
                    ${ze(s.id,r,"peaje_vuelta",d?d.peaje_vuelta:0)}
                    ${d&&(d.mainline_vuelta||d.ramp_vuelta||d.electronic_vuelta)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${d.mainline_vuelta?`<span title="Troncal">T:${B(d.mainline_vuelta)}</span> `:""}${d.ramp_vuelta?`<span title="Lateral">L:${B(d.ramp_vuelta)}</span> `:""}${d.electronic_vuelta?`<span title="TAG">E:${B(d.electronic_vuelta)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md text-right font-data-mono text-data-mono">${g}</td>
                  <td class="p-md text-center">${u}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${x>ye?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${ye} de ${x} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(s=>{s.addEventListener("change",r=>{const d=r.target.dataset.tollRoute,t=Number(r.target.dataset.tollEjes),l=r.target.dataset.tollField,g=r.target.value===""?0:Number(r.target.value);let u=Oe(e,d,t);u||(u={id:`tj_${d}_${t}`,route_id:d,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(u)),u[l]=g,u.needs_review=!1,u.updated_at=new Date().toISOString(),F(e)})}),document.getElementById("pj-f-comuna").addEventListener("change",s=>{we=s.target.value,ie(a,e,o)}),document.getElementById("pj-f-origen").addEventListener("change",s=>{ge=s.target.value,ie(a,e,o)}),document.getElementById("pj-f-pend").addEventListener("change",s=>{oe=s.target.checked,ie(a,e,o)}),document.getElementById("pj-kpi-todas").addEventListener("click",()=>{oe=!1,ce=!1,we="",ge="",ie(a,e,o)}),document.getElementById("pj-kpi-pendientes").addEventListener("click",()=>{oe=!oe,oe&&(ce=!1),ie(a,e,o)}),document.getElementById("pj-kpi-revision").addEventListener("click",()=>{ce=!ce,ce&&(oe=!1),ie(a,e,o)}),document.getElementById("pj-export").addEventListener("click",()=>ga(e,p))}function $e(a,e,o){const b=(e.routes||[]).filter(s=>s.activo&&s.clasificRuta==="Interregional"&&(s.tipo||"").toUpperCase()==="COMUNA"),n=W(e),i=n.map(s=>({id:s.grupo,nombre:s.nombre})),c=new Map((e.transportZones||[]).map(s=>[s.zona,s])),m=he?(()=>{const s=n.find(r=>r.grupo===he);return s?b.filter(r=>r.origen_grupo?r.origen_grupo===s.grupo:s.centroIds.includes(r.origenId)):b})():b,f=[...new Map(m.map(s=>{const r=c.get(s.id_zona_transporte);return r?{id:r.zona,label:r.denominacion||r.zona}:null}).filter(Boolean).map(s=>[s.id,s])).values()].sort((s,r)=>s.label.localeCompare(r.label));let p=[];if(b.forEach(s=>{[2,3].forEach(r=>{p.push({ruta:s,ejes:r,toll:Oe(e,s.id,r)})})}),Me&&(p=p.filter(s=>s.ruta.id_zona_transporte===Me)),he){const s=n.find(r=>r.grupo===he);s&&(p=p.filter(r=>r.ruta.origen_grupo?r.ruta.origen_grupo===s.grupo:s.centroIds.includes(r.ruta.origenId)))}const C=p,j=[...new Set(C.map(s=>s.ruta.id))],_=C.filter(s=>!s.toll||!s.toll.calculado_en).length,N=C.filter(s=>s.toll&&s.toll.needs_review).length,w=j.length,R=C.length;ve?p=p.filter(s=>s.toll&&s.toll.needs_review):de&&(p=p.filter(s=>!s.toll||!s.toll.calculado_en));const x=p.length,I=p.slice(0,ye);a.innerHTML=`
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${R}</p>
        </div>
        <button id="pji-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${de?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${_}</p>
        </button>
        <button id="pji-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ve?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${N>0?"text-primary":"text-on-surface"}">${N}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pji-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${f.map(s=>`<option value="${M(s.id)}" ${s.id===Me?"selected":""}>${M(s.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pji-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${i.map(s=>`<option value="${M(s.id)}" ${s.id===he?"selected":""}>${M(s.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary flex items-center gap-xs cursor-pointer">
            <input type="checkbox" id="pji-f-pend" ${de?"checked":""}> SOLO PENDIENTES / REVISIÓN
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
            ${I.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas interregionales que coincidan con los filtros.</td></tr>':I.map(({ruta:s,ejes:r,toll:d})=>{const t=n.find(S=>S.grupo===s.origen_grupo)||n.find(S=>S.centroIds.includes(s.origenId)),l=t?t.nombre:Te(e,s.origenId)||"",g=s.km!=null?s.km.toFixed(1)+" KM":"—";let u;return!d||!d.calculado_en?u='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':d.notFound||d.not_found?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':d.needs_review?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':u='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${d&&(d.notFound||d.not_found)?"border-b border-outline-variant bg-amber-50":d&&d.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${M(s.codigo||"")}</td>
                  <td class="p-md">${M(l)}</td>
                  <td class="p-md">${M(s.destino||"")}</td>
                  <td class="p-md">${Ye[r]}</td>
                  <td class="p-md w-32">${ze(s.id,r,"peaje_ida",d?d.peaje_ida:0)}</td>
                  <td class="p-md w-32">${ze(s.id,r,"peaje_vuelta",d?d.peaje_vuelta:0)}</td>
                  <td class="p-md text-right font-data-mono text-data-mono">${g}</td>
                  <td class="p-md text-center">${u}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${x>ye?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${ye} de ${x} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(s=>{s.addEventListener("change",r=>{const d=r.target.dataset.tollRoute,t=Number(r.target.dataset.tollEjes),l=r.target.dataset.tollField,g=r.target.value===""?0:Number(r.target.value);let u=Oe(e,d,t);if(u||(u={id:`tj_${d}_${t}`,route_id:d,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(u)),u[l]=g,l==="peaje_ida"){u.peaje_vuelta=g;const h=a.querySelector(`[data-toll-route="${d}"][data-toll-ejes="${t}"][data-toll-field="peaje_vuelta"]`);h&&(h.value=g)}u.needs_review=!1,u.updated_at=new Date().toISOString(),F(e)})}),document.getElementById("pji-f-comuna").addEventListener("change",s=>{Me=s.target.value,$e(a,e,o)}),document.getElementById("pji-f-origen").addEventListener("change",s=>{he=s.target.value,$e(a,e,o)}),document.getElementById("pji-f-pend").addEventListener("change",s=>{de=s.target.checked,$e(a,e,o)}),document.getElementById("pji-kpi-pendientes").addEventListener("click",()=>{de=!de,de&&(ve=!1),$e(a,e,o)}),document.getElementById("pji-kpi-revision").addEventListener("click",()=>{ve=!ve,ve&&(de=!1),$e(a,e,o)})}const fa={2:["5T","10T"],3:["15T","28T"]};function ga(a,e){const o=W(a),b=["RUTA","ORIGEN","DESTINO","TIPO_CAMION","PEAJE_IDA","PEAJE_VUELTA"],n=[];for(const{ruta:i,ejes:c,toll:m}of e){const f=o.find(_=>_.grupo===i.origen_grupo)||o.find(_=>_.centroIds.includes(i.origenId)),p=f?f.nombre:Te(a,i.origenId)||"",C=m?Math.round(m.peaje_ida||0):0,j=m?Math.round(m.peaje_vuelta||0):0;for(const _ of fa[c]||[Ye[c]])n.push([i.codigo,p,i.destino||"",_,C,j])}Re(`peajes_rutas_${Date.now()}.csv`,ke(b,n)),D("Archivo CSV de peajes exportado")}function ns(a){const e=a.routeTolls||[];if(e.length===0){D("No hay datos en cache de API para exportar.","info");return}const o=["ROUTE_ID","EJES","PEAJE_IDA","PEAJE_VUELTA","KM_IDA","KM_VUELTA","NEEDS_REVIEW","CALCULADO_EN"],b=e.map(n=>[n.route_id,n.ejes,Math.round(n.peaje_ida||0),Math.round(n.peaje_vuelta||0),n.km_ida!=null?n.km_ida:"",n.km_vuelta!=null?n.km_vuelta:"",n.needs_review?1:0,n.calculado_en||""]);Re(`route_tolls_cache_${Date.now()}.csv`,ke(o,b)),D(`Cache API exportado: ${b.length} registros.`)}function is(a,e){const o=new FileReader;o.onload=function(b){try{const n=new TextDecoder("utf-8").decode(b.target.result),i=qe(n);if(i.length===0){D("El archivo CSV está vacío.","error");return}e.routeTolls=e.routeTolls||[];let c=0;i.forEach(m=>{const f=(Y(m,"route_id","ROUTE_ID")||"").trim(),p=Number(Y(m,"ejes","EJES"));if(!f||!p)return;let C=e.routeTolls.find(N=>N.route_id===f&&Number(N.ejes)===p);C||(C={id:`tj_${f}_${p}`,route_id:f,ejes:p,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(C)),C.peaje_ida=Number(Y(m,"peaje_ida","PEAJE_IDA"))||0,C.peaje_vuelta=Number(Y(m,"peaje_vuelta","PEAJE_VUELTA"))||0;const j=Number(Y(m,"km_ida","KM_IDA")),_=Number(Y(m,"km_vuelta","KM_VUELTA"));isNaN(j)||(C.km_ida=j),isNaN(_)||(C.km_vuelta=_),C.needs_review=Number(Y(m,"needs_review","NEEDS_REVIEW"))===1,C.calculado_en=Y(m,"calculado_en","CALCULADO_EN")||new Date().toISOString(),C.updated_at=new Date().toISOString(),c++}),F(e,{syncOnly:["routeTolls"]}),D(`Cache API importado: ${c} registros actualizados/insertados.`)}catch(n){D("Error al importar cache: "+(n.message||n),"error")}},o.readAsArrayBuffer(a)}function wt(a){return new Promise(e=>setTimeout(e,a))}async function jt(a,e,o,b){const{data:n,error:i}=await Bt.functions.invoke("google-distance",{body:{originLat:a,originLng:e,destLat:o,destLng:b}});if(i)throw i;if(n&&n.error)throw new Error(n.error);return n}function xa(a,e,o,b,n){a.routeTolls=a.routeTolls||[];let i=a.routeTolls.find(m=>m.route_id===e&&Number(m.ejes)===o);i||(i={id:`tj_${e}_${o}`,route_id:e,ejes:o,peaje_ida:0,peaje_vuelta:0,needs_review:!1},a.routeTolls.push(i));const c=new Date().toISOString();return i.peaje_ida=Math.round(b||0),i.peaje_vuelta=Math.round(n||0),i.needs_review=!1,i.calculado_en=c,i.updated_at=c,i}function ha(a,e,o){const b=(a.transportZones||[]).find(p=>p.zona===o),n=a.routes||[],i=n.filter(p=>p.activo&&p.origenId===e&&p.id_zona_transporte===o);let c=[];if(b&&b.comuna){const p=(a.transportZones||[]).filter(C=>C.tipo==="Sector"&&C.comuna===b.comuna&&C.zona!==o).map(C=>C.zona);p.length&&(c=n.filter(C=>C.activo&&C.origenId===e&&p.includes(C.id_zona_transporte)))}const m=[...i,...c],f=new Set;return m.filter(p=>f.has(p.id)?!1:(f.add(p.id),!0))}function va(a){const e=(Y(a,"id_centro_origen","centro_origen","id_centro","centro")||"").toString().trim(),o=(Y(a,"id_zona_transporte","zona_transporte","id_zona","zona")||"").toString().trim(),b=Number((Y(a,"eje","ejes")||"").toString().trim()),n=Number(Y(a,"peaje_ida","valor_peaje_ida","peajeida"))||0,i=Number(Y(a,"peaje_vuelta","valor_peaje_vuelta","peajevuelta"))||0;return{centroId:e,zonaId:o,ejes:b,peajeIda:n,peajeVuelta:i}}function ya(a){const e=["id_centro_origen","centro_origen","id_zona_transporte","comuna","eje","peaje_ida","peaje_vuelta"],o=new Map;(a.routes||[]).filter(n=>n.activo&&n.origenId&&n.id_zona_transporte).forEach(n=>{const i=(a.transportZones||[]).find(m=>m.zona===n.id_zona_transporte);if(i&&i.tipo==="Sector")return;const c=`${n.origenId}__${n.id_zona_transporte}`;o.has(c)||o.set(c,{centroId:n.origenId,zonaId:n.id_zona_transporte,comuna:n.comuna||(i?i.comuna:"")||""})});const b=[];o.forEach(n=>{[2,3].forEach(i=>{b.push([n.centroId,Te(a,n.centroId)||"",n.zonaId,n.comuna,i,0,0])})}),Re(`plantilla_peajes_por_comuna_${Date.now()}.csv`,ke(e,b)),D("Plantilla de carga masiva de peajes por comuna descargada")}function ls(a,e,o){const b=document.createElement("div");b.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",b.innerHTML=`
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
    </div>`,document.body.appendChild(b);let n=[];b.querySelector("#pjc-cancel").addEventListener("click",()=>b.remove()),b.querySelector("#pjc-plantilla").addEventListener("click",()=>ya(e));function i(){const c=n.filter(p=>!p.error),m=c.reduce((p,C)=>p+C.rutas.length,0);b.querySelector("#pjc-preview").innerHTML=`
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
            ${n.map(p=>`<tr class="${p.error?"bg-red-50":""}">
              <td class="p-sm">${M(p.centroNombre)}</td>
              <td class="p-sm">${M(p.zonaNombre)} <span class="text-secondary">(${M(p.zonaId)})</span></td>
              <td class="p-sm text-center">${p.ejes||"—"}</td>
              <td class="p-sm text-right">${B(p.peajeIda)}</td>
              <td class="p-sm text-right">${B(p.peajeVuelta)}</td>
              <td class="p-sm text-center">${p.error?"—":p.rutas.length}</td>
              <td class="p-sm">${p.error?`<span class="text-red-700">${M(p.error)}</span>`:'<span class="text-green-700">OK</span>'}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="text-[11px] text-secondary mt-sm">${c.length} de ${n.length} fila(s) válida(s) · ${m} registro(s) (ruta × eje) serán actualizados.</p>
    `;const f=b.querySelector("#pjc-importar");c.length>0?(f.disabled=!1,f.classList.remove("opacity-50","cursor-not-allowed")):(f.disabled=!0,f.classList.add("opacity-50","cursor-not-allowed"))}b.querySelector("#pjc-file").addEventListener("change",c=>{const m=c.target.files[0];if(!m)return;const f=new FileReader;f.onload=p=>{const C=p.target.result;let j=new TextDecoder("utf-8").decode(C);j.includes("�")&&(j=new TextDecoder("windows-1252").decode(C)),n=qe(j).map(N=>{const{centroId:w,zonaId:R,ejes:x,peajeIda:I,peajeVuelta:s}=va(N),r=(e.logisticsCentres||[]).find(g=>g.id===w),d=(e.transportZones||[]).find(g=>g.zona===R);let t="";!w||!r?t="Centro origen no encontrado":!R||!d?t="Zona de transporte no encontrada":x!==2&&x!==3&&(t="Eje inválido (debe ser 2 o 3)");const l=t?[]:ha(e,w,R);return!t&&l.length===0&&(t="Sin rutas activas para este centro y comuna"),{centroId:w,zonaId:R,ejes:x,peajeIda:I,peajeVuelta:s,rutas:l,error:t,centroNombre:r?r.nombre:w||"—",zonaNombre:d?d.comuna||d.denominacion||R:R||"—"}}),i()},f.readAsArrayBuffer(m)}),b.querySelector("#pjc-importar").addEventListener("click",()=>{const c=n.filter(f=>!f.error);if(c.length===0)return;let m=0;c.forEach(f=>{f.rutas.forEach(p=>{xa(e,p.id,f.ejes,f.peajeIda,f.peajeVuelta),m++})}),F(e,{syncOnly:["routeTolls"]}),b.remove(),D(`Carga masiva de peajes por comuna aplicada: ${m} registro(s) actualizado(s) en ${c.length} fila(s).`),ie(a,e,o)})}function $a(a){const e=document.createElement("div");return e.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center",e.innerHTML=`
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
    </div>`,document.body.appendChild(e),{cancelBtn:e.querySelector("#ptj-cancel"),update(o,b,n){e.querySelector("#ptj-status").textContent=n,e.querySelector("#ptj-count").textContent=`${o} / ${b}`,e.querySelector("#ptj-bar").style.width=`${b>0?Math.round(o/b*100):0}%`},close(){e.remove()}}}async function cs(a,e,o,b){if(!b||b.length===0){D("No hay rutas para calcular KM","error");return}const n=b.filter(_=>!(e.routeTolls||[]).find(w=>w.route_id===_.id&&w.km_ida!=null)),i=n.filter(_=>_.lat!=null&&_.lon!=null),c=n.length-i.length,m=b.length-n.length;if(i.length===0){const _=m===b.length?"Todas las rutas seleccionadas ya tienen KM calculado (cache).":"No hay rutas con coordenadas para calcular KM.";D(_,"info");return}const f=m>0?`
${m} ruta(s) ya tienen KM y serán omitidas (cache).`:"",p=c>0?`
${c} ruta(s) sin coordenadas serán omitidas.`:"";if(!await Je(`Se calcularán KMs (vía Google Distance Matrix) para ${i.length} ruta(s).${f}${p}

¿Continuar?`))return;const C=$a(i.length);let j=!1;C.cancelBtn.addEventListener("click",()=>{j=!0}),e.routeTolls=e.routeTolls||[];for(let _=0;_<i.length&&!j;_++){const N=i[_],R=(N.origen_grupo?(e.logisticsCentres||[]).find(x=>x.origen_grupo===N.origen_grupo&&x.lat!=null):null)||(e.logisticsCentres||[]).find(x=>x.id===N.origenId);if(C.update(_,i.length,`${N.codigo} — ${N.destino||""}`),!R||R.lat==null||R.lon==null){console.warn("Centro sin coordenadas para KM:",R?.id,R?.nombre);continue}try{const x=await jt(R.lat,R.lon,N.lat,N.lon);await wt(300);const I=await jt(N.lat,N.lon,R.lat,R.lon);await wt(300),[2,3].forEach(s=>{let r=e.routeTolls.find(d=>d.route_id===N.id&&Number(d.ejes)===s);r||(r={id:`tj_${N.id}_${s}`,route_id:N.id,ejes:s,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(r)),r.km_ida=x?x.distanceKm:null,r.km_vuelta=I?I.distanceKm:null,r.updated_at=new Date().toISOString()})}catch(x){console.error("Error calculando KM para",N.codigo,x)}(_+1)%10===0&&F(e,{syncOnly:["routeTolls"]})}C.update(i.length,i.length,j?"Cancelado":"Finalizado"),F(e,{syncOnly:["routeTolls"]}),C.close(),D(j?"Cálculo de KM cancelado (avance guardado)":"Cálculo de KM finalizado"),ie(a,e,o)}function tt(a,e,o){const b=e.routes;a.innerHTML=`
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
            ${b.map(n=>`<option value="${n.id}">${n.codigo} — ${n.destino}</option>`).join("")}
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
          ${(o.peajes||[]).length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">No hay peajes registrados.</td></tr>':o.peajes.map(n=>{const i=b.find(c=>c.id===n.rutaId);return`<tr class="border-b border-outline-variant">
                <td class="p-md">${i?`${i.codigo} — ${i.destino}`:"(ruta eliminada)"}</td>
                <td class="p-md font-data-mono text-data-mono">${n.ejes}</td>
                <td class="p-md">${n.concesionaria}</td>
                <td class="p-md">${n.plazaPeaje}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${B(n.valorPeaje)}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${B(n.valorPeaje)}</td>
                <td class="p-md text-center">
                  <button class="pj-del text-secondary hover:text-primary" data-id="${n.id}" title="Eliminar">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>
  `,document.getElementById("pj-form").addEventListener("submit",n=>{n.preventDefault(),o.peajes=o.peajes||[],o.peajes.push({id:"pj"+Date.now(),rutaId:document.getElementById("pj-ruta").value,ejes:Number(document.getElementById("pj-ejes").value),concesionaria:document.getElementById("pj-conc").value.trim(),plazaPeaje:document.getElementById("pj-plaza").value.trim(),valorPeaje:Number(document.getElementById("pj-valor").value)||0}),F(e),D("Peaje agregado correctamente"),tt(a,e,o)}),document.querySelectorAll(".pj-del").forEach(n=>{n.addEventListener("click",()=>{o.peajes=o.peajes.filter(i=>i.id!==n.dataset.id),F(e),tt(a,e,o)})}),document.getElementById("pj-csv").addEventListener("change",n=>{const i=n.target.files[0];i&&Qe(i,c=>{let m=0;o.peajes=o.peajes||[],c.forEach(f=>{const p=(f.Id_Ruta||"").trim(),C=e.routes.find(j=>j.codigo.toLowerCase()===p.toLowerCase()||j.id===p);C&&(o.peajes.push({id:"pj"+Date.now()+Math.random().toString(16).slice(2),rutaId:C.id,ejes:Number(f.Ejes)||2,concesionaria:f.Concesionaria||"",plazaPeaje:f.Plaza_Peaje||"",valorPeaje:Number(f.Valor_Peaje)||0}),m++)}),F(e),D(`${m} peajes cargados desde CSV`),tt(a,e,o)})})}function ds(a,e,o){return`<input type="number" step="any" class="${Se}" data-truck-id="${a}" data-truck-field="${e}" value="${o??0}">`}function Ea(a,e,o){const b=new Set([e,o]),n=a.filter(p=>b.has(p.ruta?.origen_grupo)),i=a.filter(p=>!b.has(p.ruta?.origen_grupo)),c=["km","item1_peajes","combIda","combVuelta","item3_soapKm","item4_seguroKm","item5_mantKm","item6_neumKm","item7_gpsKm","item8_choferBaseDiario","item9_varChofer","costoVuelta","item10_costoRutaTotal","item11_costoKmFinal","factorRuta"],m=new Map;n.forEach(p=>{const C=`${p.ruta.id_zona_transporte||p.ruta.destino||p.ruta.codigo}__${p.capKg||""}`;m.has(C)||m.set(C,[]),m.get(C).push(p)});const f=[...m.values()].map(p=>{if(p.length===1)return p[0];const C=p[0],j=N=>p.reduce((w,R)=>w+(Number(R[N])||0),0)/p.length,_={...C};return c.forEach(N=>{_[N]=j(N)}),_.ruta={...C.ruta,origen_grupo:e,codigo:p.map(N=>N.ruta.codigo).join("/"),destino:C.ruta.destino,_allCodigos:p.map(N=>N.ruta.codigo),_allIds:p.map(N=>N.ruta.id).filter(Boolean)},_._merged=!0,_});return[...i,...f]}function De(a){const e=re(a).historico||[];if(!e.length)return null;const o=(a.routes||[]).filter(j=>j.activo),b=W(a),n=["1001","1002","1003"],i=["1005"],c=b.find(j=>j.centroIds.some(_=>n.includes(String(_)))),m=b.find(j=>j.centroIds.some(_=>i.includes(String(_)))),f=!1,p=new Map;o.forEach(j=>{j.id&&p.set(String(j.id).toUpperCase(),j),j.codigo&&p.set(String(j.codigo).toUpperCase(),j)});const C={};return b.forEach(j=>{if(f&&m&&j.grupo===m.grupo)return;const _=f&&c&&j.grupo===c.grupo?[c,m]:[j],N=new Set(_.map(l=>l.grupo)),w=new Set(_.flatMap(l=>(l.centroIds||[]).map(String))),R=o.filter(l=>(l.tipo||"").toLowerCase()!=="comuna"||l.clasificRuta!=="Regional"?!1:l.origen_grupo?N.has(l.origen_grupo):w.has(String(l.origenId))),x=new Set;R.forEach(l=>{l.id&&x.add(String(l.id).toUpperCase()),l.codigo&&x.add(String(l.codigo).toUpperCase())});const I=new Map((a.transportZones||[]).map(l=>[l.zona,l])),s=new Map;R.forEach(l=>{const g=(l.comuna||l.destino||"").trim().toLowerCase();g&&!s.has(g)&&s.set(g,l.id_zona_transporte||(l.destino||"").trim().toUpperCase())});const r=new Map;if(e.forEach(l=>{const g=String(l.idRuta).toUpperCase();let u=p.get(g),h;if(u&&x.has(g))h=u.id_zona_transporte||(u.destino||"").trim().toUpperCase()||l.idRuta;else if(u&&(u.tipo||"").toLowerCase()==="sector"){const y=(I.get(u.id_zona_transporte)?.comuna||"").trim().toLowerCase(),k=y?s.get(y):null;if(!k)return;h=k,u=R.find($=>($.id_zona_transporte||($.destino||"").trim().toUpperCase())===k)||u}else return;r.has(h)||r.set(h,{ton:0,rutas:new Map});const L=r.get(h);L.ton+=l.ton,L.rutas.has(u.id)||L.rutas.set(u.id,u)}),f&&_.length>1){const l=new Map;for(const[g,u]of r.entries()){const h=([...u.rutas.values()][0]?.destino||"").trim().toUpperCase();h&&(l.has(h)||l.set(h,[]),l.get(h).push(g))}for(const g of l.values()){if(g.length<=1)continue;const u=g[0],h=r.get(u);for(const L of g.slice(1)){const S=r.get(L);h.ton+=S.ton,S.rutas.forEach((y,k)=>{h.rutas.has(k)||h.rutas.set(k,y)}),r.delete(L)}}}let d=0,t=0;for(const l of r.values()){const g=[...l.rutas.values()][0];["ISLA","EXTREMA"].includes((g?.caracteristica||"").toUpperCase())?t+=l.ton:d+=l.ton}for(const l of r.values()){const g=[...l.rutas.values()][0],h=["ISLA","EXTREMA"].includes((g?.caracteristica||"").toUpperCase())?t:d,L=h>0?Math.round(l.ton/h*1e4)/100:0,S={pct:L,peso:L/100};l.rutas.forEach(y=>{y.id&&(C[y.id]=S),y.codigo&&(C[y.codigo]=S)})}}),C}async function Ca(a,e){const o=re(a);if(!o.historico?.length){const f=await Ee();f?.length&&(o.historico=f)}const b=De(a);if(!b||!Object.keys(b).length)return!1;const n=e.participacionRutas||{},i=Object.keys(b),c=Object.keys(n);return i.length===c.length&&i.every(f=>n[f]&&Math.abs(Number(n[f].pct)-b[f].pct)<.005)?!1:(e.participacionRutas=b,mt("editar")&&F(a,{syncOnly:["tariffConfig"]}),Be(a,e,""),!0)}async function _a(a,e){if(!re(a).historico?.length){const n=await Ee();n?.length&&(re(a).historico=n)}const o=De(a);o&&Object.keys(o).length>0&&(e.participacionRutas=o,F(a,{syncOnly:["tariffConfig"]}));const b=Be(a,e,"");D(`Ponderados actualizados — ${b.size} tipo(s) de camión`)}let at={};function Be(a,e,o=""){const b=W(a),n=o?b.filter(s=>s.grupo===o):b,i=ct(a,e),c=e.participacionRutas||{},m=Object.keys(c).length>0?c:De(a)||{},f=new Set;let p=!1;const C=["SANTIAGO","SAN BERNARDO"],j=b.find(s=>s.grupo==="SANTIAGO"),_=b.find(s=>s.grupo==="SAN BERNARDO");function N(s){const r=s.filter(g=>(g.ruta.caracteristica||"NORMAL").toUpperCase()==="NORMAL"),d=s.filter(g=>(g.ruta.caracteristica||"NORMAL").toUpperCase()!=="NORMAL");function t(g){let u=0;const h=g.reduce((L,S)=>{const y=m[S.ruta.id]||m[S.ruta.codigo]||(S.ruta._allCodigos||[]).reduce(($,v)=>$||m[v],null)||(S.ruta._allIds||[]).reduce(($,v)=>$||m[v],null),k=Number(y?.pct)||0;return u+=k,L+(S.item11_costoKmFinal||0)*k},0);return u>0?h/u:0}function l(g){return g.length?g.reduce((u,h)=>u+(h.item11_costoKmFinal||0),0)/g.length:0}return{pondNorm:Math.round(t(r))||Math.round(l(r)),promNorm:Math.round(l(r)),pondEsp:Math.round(t(d))||Math.round(l(d)),promEsp:Math.round(l(d)),hasEsp:d.length>0,hasItems:s.length>0}}const w=s=>(s.ruta.tipo||"").toUpperCase()==="COMUNA"&&s.ruta.clasificRuta==="Regional",R=(s,r)=>i.filter(d=>d.ruta.origen_grupo===s&&d.capKg===r&&w(d)),x=s=>{const r=s.filter(d=>Number(d)>0);return r.length?Math.round(r.reduce((d,t)=>d+t,0)/r.length):0};at={};const I=new Set(n.map(s=>s.grupo==="SAN BERNARDO"&&j?"SANTIAGO":s.grupo));return b.filter(s=>I.has(s.grupo)).forEach(s=>{if(s.grupo==="SAN BERNARDO"&&j)return;const r=s.grupo==="SANTIAGO"&&!!_;(a.truckTypes||[]).filter(t=>t.Id_centro===s.repId).forEach(t=>{const l=Ne(t.type),g=[{grupo:s.grupo,items:R(s.grupo,l)}];r&&g.push({grupo:_.grupo,items:R(_.grupo,l)});const u=g.filter(y=>y.items.length>0);if(!u.length)return;f.add(t.id);const h=u.map(y=>({grupo:y.grupo,...N(y.items)})),L=h.filter(y=>y.hasEsp),S={pondNorm:x(h.map(y=>y.pondNorm)),promNorm:x(h.map(y=>y.promNorm)),pondEsp:x(L.map(y=>y.pondEsp)),promEsp:x(L.map(y=>y.promEsp)),hasEsp:L.length>0};r&&(at[t.id]=Object.fromEntries(h.map(y=>[y.grupo,{norm:y.pondNorm,esp:y.hasEsp?y.pondEsp:0}]))),t.ratePerKmPond!==S.pondNorm&&(t.ratePerKmPond=S.pondNorm,p=!0),t.ratePerKmProm!==S.promNorm&&(t.ratePerKmProm=S.promNorm,p=!0),t.ratePerKm!==S.pondNorm&&(t.ratePerKm=S.pondNorm,p=!0),S.hasEsp&&(t.ratePerKmExtrPond!==S.pondEsp&&(t.ratePerKmExtrPond=S.pondEsp,p=!0),t.ratePerKmExtrProm!==S.promEsp&&(t.ratePerKmExtrProm=S.promEsp,p=!0),t.ratePerKmExtrema!==S.pondEsp&&(t.ratePerKmExtrema=S.pondEsp,p=!0)),(t.rateAjustNorm===void 0||t.rateAjustNorm===null)&&(t.rateAjustNorm=S.pondNorm,p=!0),S.hasEsp&&(t.rateAjustEsp===void 0||t.rateAjustEsp===null)&&(t.rateAjustEsp=S.pondEsp,p=!0)})}),p&&F(a,{syncOnly:["truckTypes"]}),f}const E={centro:"all",draft:{},guardando:!1,refrescado:!1,reajuste:null,nuevos:[],quitar:new Set},Ve=["activo","uso_despacho","uso_retiro","consolidado","express"],Ke=(a,e)=>e==="consolidado"&&_e(a)?a.consolidado===!0:a[e]!==!1,st=(a,e)=>(a.truckTypes||[]).find(o=>o.id===e)||E.nuevos.find(o=>o.id===e),St=a=>Ue(a).length+E.nuevos.length+E.quitar.size,wa=["Kmbase","baseKM","baseRate","rateAjustNorm","rateAjustEsp"],At=a=>["ISLA","EXTREMA"].includes(String(a.caracteristica||"").toUpperCase());function ue(a,e){const o=E.draft[a.id];return o&&e in o?o[e]:Ve.includes(e)?Ke(a,e)?1:0:e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function te(a,e){return Ve.includes(e)?Ke(a,e)?1:0:e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function Ue(a){const e=[];return Object.entries(E.draft).forEach(([o,b])=>{const n=st(a,o);!n||E.quitar.has(o)||Object.entries(b).forEach(([i,c])=>{Number(c)!==Number(te(n,i))&&e.push({t:n,c:i,v:c})})}),e}function ps(a){return Ae(a)}function ja(a,e,o=null){const b=[];return Ae(a).forEach(n=>{o&&!o.has(n.grupo)||(a.truckTypes||[]).filter(i=>i.Id_centro===n.repId).sort((i,c)=>Ne(i.type)-Ne(c.type)).forEach(i=>{["baseKM"].forEach(c=>{const m=Number(te(i,c))||0;m>0&&b.push({grupo:n.grupo,nombreTabla:n.nombreTabla,t:i,campo:c,actual:m,nuevo:Math.round(m*e)})})})}),b}function us(a,e,o){e.forEach(b=>{b.nuevo!==Number(te(b.t,b.campo))&&((E.draft[b.t.id]=E.draft[b.t.id]||{})[b.campo]=b.nuevo)}),E.centro="all",E.refrescado=!1,E.reajuste={...o,propuesto_at:new Date().toISOString()}}function Ae(a){const e=W(a),o=e.find(n=>n.grupo==="SANTIAGO"),b=e.find(n=>n.grupo==="SAN BERNARDO");return e.filter(n=>!(o&&b&&n.grupo==="SAN BERNARDO")).map(n=>({...n,gruposCalc:n.grupo==="SANTIAGO"&&b?["SANTIAGO","SAN BERNARDO"]:[n.grupo],nombreTabla:n.grupo==="SANTIAGO"&&b?"Santiago + San Bernardo":n.nombre,ids:n.grupo==="SANTIAGO"&&b?[...n.centroIds,...b.centroIds]:n.centroIds}))}function ot(a,e,o){const b=new Set(e.variables?.troncalesRoutes||[]);return(a.routes||[]).filter(n=>n.activo&&n.clasificRuta==="Regional"&&!b.has(n.codigo)&&o.includes(n.origen_grupo))}function It(a,e){if(!Ue(a).length)return"";const b=new Set(e.variables?.troncalesRoutes||[]),n={},i={};return Ae(a).forEach(c=>{const m=(a.truckTypes||[]).filter(p=>p.Id_centro===c.repId);if(!m.some(p=>E.draft[p.id]))return;const f=ot(a,e,c.gruposCalc);m.forEach(p=>{const C={...p};wa.forEach(j=>{E.draft[p.id]&&j in E.draft[p.id]&&(C[j]=E.draft[p.id][j])}),f.forEach(j=>{const _=j.codigo+"||"+p.type;n[_]=pt(a,e,j,p,b),i[_]=pt(a,e,j,C,b)})})}),Yt(n,i,"ZCAP regionales")}function Sa(a,e,o,b=new Map){let n=0;return Ae(a).forEach(i=>{if(o?!o.has(i.grupo):E.centro!=="all"&&E.centro!==i.grupo)return;const c=ot(a,e,i.gruposCalc).filter(m=>(m.tipo||"").toUpperCase()==="COMUNA"&&Number(m.km)>0);c.length&&(a.truckTypes||[]).filter(m=>m.Id_centro===i.repId).forEach(m=>{const f=Ne(m.type);if(!f||!Le(m))return;const p=ue(m,"Kmbase"),C=ue(m,"baseRate"),_=(b.has(m.id)?b.get(m.id):Number(ue(m,"baseKM"))||0)+C,N=c.map(d=>({x:Math.max(0,Number(d.km)-p),y:Dt(a,e,d,f).zcap||0,e:At(d)})).filter(d=>d.y>0&&d.x>0),w=d=>{const t=d.reduce((l,g)=>l+g.x*g.x,0);return t>0?d.reduce((l,g)=>l+g.x*(g.y-_),0)/t:0},R=N.filter(d=>!d.e),x=N.filter(d=>d.e);if(!R.length)return;const I=w(R);if(!(I>0)||!isFinite(I))return;let s=x.length?w(x):0;x.length&&!(s>0)&&(s=I);const r={rateAjustNorm:Math.round(I)};x.length&&(r.rateAjustEsp=Math.round(s)),Object.entries(r).forEach(([d,t])=>{Number(t)!==Number(te(m,d))?((E.draft[m.id]=E.draft[m.id]||{})[d]=t,n++):E.draft[m.id]&&delete E.draft[m.id][d]})})}),n}function Tt(a,e,o){const b=Be(e,o),n=mt("editar"),i=Ae(e);ea(o),ra();const c=sa(()=>{if(!a.isConnected){c();return}ft(a,m)});if(Xe()===void 0&&aa().catch(x=>console.warn("Tarifa vigente:",x.message||x)),!document.getElementById("tc-flag-css")){const x=document.createElement("style");x.id="tc-flag-css",x.textContent=".tc-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 0 4px}.tc-step{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid #e3e5e8;border-radius:8px;background:#fff;font-size:12.5px;color:#5c5f61}.tc-step b{display:block;color:#1b1c1d;font-size:13px}.tc-step small{display:block;line-height:1.35}.tc-step-n{flex:0 0 26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:700;background:#eef0f2;color:#5c5f61}.tc-step-n .material-symbols-outlined{font-size:17px}.tc-step.is-ok .tc-step-n{background:#dcfce7;color:#15803d}.tc-step.is-on{border-color:#f59e0b;background:#fffbeb}.tc-step.is-on .tc-step-n{background:#f59e0b;color:#fff}.tt-prop-op{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:none;background:none;padding:8px 10px;border-radius:6px;cursor:pointer;color:inherit;font:inherit}.tt-prop-op:hover{background:#f3f4f6}.tt-prop-op b{display:block;font-size:13px}.tt-prop-op small{display:block;font-size:11.5px;color:#5c5f61}@media(max-width:900px){.tc-flow{grid-template-columns:1fr 1fr}}.tc-flags{display:flex;gap:4px;flex-wrap:nowrap}.tc-flag{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:2px 6px;border-radius:10px;background:#eef0f2;color:#5c5f61;cursor:pointer;white-space:nowrap}.tc-flag.is-on{background:#dbeafe;color:#1e3a8a}.tc-flag input{margin:0;width:12px;height:12px}",document.head.appendChild(x)}function m(){const x=Ue(e),I=E.centro==="all"?i:i.filter(s=>s.grupo===E.centro);a.innerHTML=`<div class="sv-view">
      ${Qt(St(e),It(e,o),E.guardando)}
      ${f()}
      ${E.reajuste&&x.length?`<div class="vt-note is-info"><span class="material-symbols-outlined">percent</span><span>Propuesta: costo base con <b>reajuste por índices ${E.reajuste.reajuste>=0?"+":""}${J(E.reajuste.reajuste*100,2)}%</b> (factor ${J(E.reajuste.factor,4)} · ${U(E.reajuste.base)} → ${U(E.reajuste.corte)}) en ${U((E.reajuste.grupos||[]).join(", "))}. Revisa el impacto y guarda para aplicarla; al guardar queda en el historial del reajuste.</span></div>`:""}
      <div class="sv-vhead">
        <div style="min-width:0"><h1 class="sv-h1">Tarifas por Camión</h1>
          <div class="sv-desc">Flota y tarifas km por centro. Definen el costo (ZCAP) de las rutas regionales.</div></div>
        <div class="sv-actions">${n?`<button class="sv-btn-p" data-chip id="tt-proponer" title="Costo base reajustado por índices + tarifa km desde el Motor de Costos. Queda como cambio sin guardar">
          <span class="material-symbols-outlined">auto_fix_high</span>Proponer valores</button>`:""}</div>
      </div>
      ${Xt("transporte","camiones")}
      <div class="sv-filters"><div class="sv-frow"><span class="sv-flbl">Centro origen</span>
        <button class="sv-chip ${E.centro==="all"?"is-on":""}" data-chip data-tccentro="all">Todos</button>
        ${i.map(s=>`<button class="sv-chip ${E.centro===s.grupo?"is-on":""}" data-chip data-tccentro="${U(s.grupo)}">${U(s.nombreTabla)}</button>`).join("")}
      </div></div>
      ${I.map(s=>p(s)).join("")}
    </div>`,j()}function f(){const x=Xe(),I=St(e),s=x&&x.data&&x.data.truckTypes||[],r=new Map(s.map(u=>[u.id,u])),d=x?na(e,x).length+(e.truckTypes||[]).filter(u=>!r.has(u.id)).length+s.filter(u=>!(e.truckTypes||[]).some(h=>h.id===u.id)).length+(e.truckTypes||[]).filter(u=>r.has(u.id)&&Ve.some(h=>Ke(u,h)!==Ke(r.get(u.id),h))).length:0,t=I?2:d?3:0,l=vt(e),g=(u,h,L,S="")=>{const y=t===0||u<t?"ok":u===t||t===3&&u===4?"on":"";return`<div class="tc-step ${y?"is-"+y:""}"><span class="tc-step-n">${y==="ok"?'<span class="material-symbols-outlined">check</span>':u}</span>
        <div style="min-width:0"><b>${h}</b><small>${L}</small>${S}</div></div>`};return`<div class="tc-flow">
      ${g(1,"Editar","Flota, valores o «Proponer valores»")}
      ${g(2,"Guardar cambios",I?`${J(I)} ${I===1?"cambio pendiente":"cambios pendientes"} en la barra amarilla`:l.at?`Último guardado ${fe(l.at)} · ${U(yt(l.by))}`:"Sin cambios pendientes")}
      ${g(3,"Cargar a SAP",d?"Descarga la carga SAP desde Tarifas Clientes · $/Kg":"Sin tarifas nuevas por cargar",d?'<button class="sv-btn" data-chip data-chain-go="tarifas-clientes|zfmp" style="margin-top:6px"><span class="material-symbols-outlined">upload_file</span>Ir a carga SAP</button>':"")}
      ${g(4,"Fijar vigentes",x?d?`Después de cargar en SAP · ${J(d)} ${d===1?"diferencia":"diferencias"} con la vigente del ${fe(x.fijada_at,!1)}`:`Vigente desde ${fe(x.fijada_at)}`:"Sin tarifa vigente registrada",d&&n&&!I?'<button class="sv-btn-p" data-chip data-vt-fijar style="margin-top:6px"><span class="material-symbols-outlined">verified</span>Fijar como vigentes</button>':"")}
    </div>`}function p(x){const I=ot(e,o,x.gruposCalc),s=I.some(At),r=I.map(v=>Number(v.km)||0).filter(v=>v>0),d=[...e.truckTypes||[],...E.nuevos].filter(v=>v.Id_centro===x.repId).sort((v,A)=>Ce(v)-Ce(A)),t=(v,A)=>{const O=at[v.id];if(!O||x.gruposCalc.length<2)return"";const V=O.SANTIAGO?.[A],K=O["SAN BERNARDO"]?.[A];return`<div class="sv-sub" style="font-size:10.5px;color:#5c5f61">Stgo ${V>0?xe(V):"—"} · SB ${K>0?xe(K):"—"}</div>`},l=Xe(),g=v=>l&&l.data?(l.data.truckTypes||[]).find(A=>A.id===v):null,u=(v,A,O)=>{if(!l)return"";const V=g(v.id);if(!V)return'<div class="vt-was">nuevo vs vigente</div>';const K=ht(V,A);return K===ht(v,A)?"":`<div class="vt-was" title="Tarifa vigente del ${fe(l.fijada_at)}">vigente ${O==="km"?J(K)+" km":xe(K)}</div>`},h=(v,A,O,V)=>{const K=ue(v,A);if(Ge(v)){const T=ut(e,v),z=T?T.comp[A]:0,P=Number(K)>0;return Ze(`${v.id}|${A}`,P?K:"",{changed:Number(K)!==Number(te(v,A)),unit:O,w:V,disabled:!n,placeholder:J(z),label:`${v.type} ${A}`})+(P?`<div class="vt-was" title="Valor manual; vacío = interpolado">interp. ${O==="km"?J(z)+" km":xe(z)}</div>`:"")}return Ze(`${v.id}|${A}`,K,{changed:Number(K)!==Number(te(v,A)),unit:O,w:V,disabled:!n,label:`${v.type} ${A}`})+u(v,A,O)},L=(v,A,O,V)=>{const K=E.draft[v.id],T=K&&A in K?K[A]:v[A];return Ze(`${v.id}|${A}`,T==null||T===""||Number(T)===0&&!(K&&A in K)?"":T,{changed:Number(ue(v,A))!==Number(te(v,A)),unit:O,w:V,disabled:!n,placeholder:"—",label:`${v.type} ${A}`})},S=(v,A,O,V,K=!1)=>{const T=Number(ue(v,A))===1,z=Number(ue(v,A))!==Number(te(v,A));return`<label class="tc-flag ${T?"is-on":""}" style="${z?"outline:2px solid #f59e0b":""}" title="${U(V)}${K?" (siempre activo)":""}"><input type="checkbox" data-tcflag="${U(v.id)}|${A}" ${T?"checked":""} ${!n||K?"disabled":""}>${O}</label>`},y=v=>`<div class="tc-flags">${S(v,"activo","Activo",Le(v)?"Camión operativo en el centro. Inactivo: sale de Tarifas Rutas, Tarifas Clientes, carga SAP y Cotizador, pero sigue como referencia de cálculo para interpolar los camiones intermedios":"Camión operativo en el centro")}${S(v,"uso_despacho","Desp.","Despacho a clientes")}${S(v,"uso_retiro","Ret.","Retiros (fábrica / cliente)")}${S(v,"consolidado","Cons.",_e(v)?"Consolidable: entra al $/kg y define la tarifa mínima del centro":"Consolidado ($/kg)")}${S(v,"express","Expr.","Express / exclusivo",_e(v))}</div>`,k=vt(e,x.repId),$=["Tipo camión","Cap.","a. KM base","b. Costo base","c. T. base KM","d. Normal pond."].concat(s?["e. Esp. pond."]:[]).concat([`${s?"f":"e"}. Ajust. normal`]).concat(s?["g. Ajust. especial"]:[]).concat(["Entregas incl.","Entrega adic. costo","Entrega adic. precio","Uso"]);return`<div class="sv-card">
      <div class="tf-tabletitle"><h3>${U(x.nombreTabla)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${U(x.ids.join(", "))}</span></h3>
        <small>${J(I.length)} rutas regionales${r.length?` · KM entre ${J(Math.min(...r))} y ${J(Math.max(...r))}`:""}${s?" · con rutas especiales (isla / extrema)":""}</small>
        ${k.at?`<span class="vt-upd" title="Última actualización de las tarifas de este centro"><span class="material-symbols-outlined">update</span> Actualizado ${fe(k.at)} · ${U(yt(k.by))}</span>`:""}
        ${n&&d.length?`<button class="sv-btn" data-chip data-tcnuevo="${U(x.repId)}" style="margin-left:auto" title="Agrega un camión a la flota del centro: 2–3 t (chico, tarifa propia) o capacidad intermedia (tarifa interpolada entre los camiones vecinos)"><span class="material-symbols-outlined">add</span>Agregar camión</button>`:""}</div>
      <div style="overflow:auto"><table class="sv-table" style="min-width:${s?1480:1280}px">
        <thead><tr>${$.map((v,A)=>`<th class="${A?"r":""}">${U(v)}</th>`).join("")}</tr></thead>
        <tbody>${d.length?d.map(v=>{const A=v.ratePerKmPond||0,O=v.ratePerKmExtrPond||0,V=_e(v),K=Ge(v),T=K?ut(e,v):null,z=K?`<td class="r sv-muted" ${s?'colspan="2"':""}>${T?`Interpolado ${U((T.lo?.type||"—").replace("Camión ",""))} → ${U((T.hi?.type||"—").replace("Camión ",""))} (${J(T.f*100)}%)`:"Sin camiones vecinos"}</td>`:V?`<td class="r sv-muted" ${s?'colspan="2"':""}>Sin motor · tarifa manual</td>`:`<td class="r" style="color:#1e3a8a">${b.has(v.id)?xe(A)+"/km"+t(v,"norm"):'<span class="sv-muted">Sin rutas</span>'}</td>
            ${s?`<td class="r" style="color:#713f12">${O>0?xe(O)+"/km"+t(v,"esp"):"—"}</td>`:""}`,P=l&&v.updated_at&&v.updated_at>l.fijada_at,Z=Number(ue(v,"activo"))===0,q=E.nuevos.some(le=>le.id===v.id),X=E.quitar.has(v.id);return`<tr style="cursor:default;${X?"opacity:.45;text-decoration:line-through;background:#fef2f2":q?"background:#fffbeb":Z?"opacity:.55;background:#f6f7f8":Le(v)?"":"background:#eef4ff;box-shadow:inset 3px 0 0 #3b82f6"}"><td class="sv-b" style="white-space:nowrap">${U(v.type)}${q?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px"><i></i>Nuevo · sin guardar</span>':""}${X?' <span class="sv-pill bad" style="font-size:10.5px;padding:1px 7px"><i></i>Se quitará</span>':""}${Z&&!X?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px" title="No se usa en el centro; sólo referencia para interpolar"><i></i>Inactivo</span>':""}${!Le(v)&&n?` <button class="tf-actbtn" data-chip data-tcdel="${U(v.id)}" title="${X?"Deshacer: mantener el camión":"Quitar este camión de la flota del centro"}"><span class="material-symbols-outlined">${X?"undo":"delete"}</span></button>`:""}
              <div class="sv-sub" style="font-weight:600;color:${K?"#1e3a8a":V?"#713f12":"#5c5f61"}">${U(Vt(v))}</div>
              ${v.updated_at?`<div class="sv-sub" style="font-weight:500;${P?"color:#c2410c":""}" title="Actualizado por ${U(v.updated_by||"—")}">act. ${fe(v.updated_at,!1)}</div>`:""}</td>
            <td class="r">${J(Ce(v))} kg</td>
            <td class="r">${h(v,"Kmbase","km","96px")}</td>
            <td class="r">${h(v,"baseKM","CLP","130px")}</td>
            <td class="r">${h(v,"baseRate","CLP","120px")}</td>
            ${z}
            <td class="r">${h(v,"rateAjustNorm","$/km","116px")}</td>
            ${s?`<td class="r">${h(v,"rateAjustEsp","$/km","116px")}</td>`:""}
            <td class="r">${L(v,"entregas_incluidas","entr.","84px")}</td>
            <td class="r">${L(v,"costo_entrega_adicional","CLP","110px")}</td>
            <td class="r">${L(v,"precio_entrega_adicional","CLP","110px")}</td>
            <td>${y(v)}</td></tr>`}).join(""):`<tr class="sv-empty"><td colspan="${$.length}">Sin tipos de camión para este centro.
          ${n?`<button class="sv-btn" data-chip data-tcadd="${U(x.grupo)}" style="margin-left:8px"><span class="material-symbols-outlined">add</span>Agregar tipos</button>`:""}</td></tr>`}</tbody>
      </table></div>
      <div class="sv-tfoot"><span>ZCAP tarifa = b + c + máx(0, KM − a) × tarifa ajustada · entregas sobre las incluidas se pagan / cobran como entrega adicional (regla general del centro) · camiones proporcionales: cada valor se interpola por capacidad entre los camiones vecinos (vacío = interpolado)</span><span>${x.gruposCalc.length>1?"Ponderado = promedio simple de Santiago y San Bernardo (cada uno ponderado por su densidad logística)":"Ponderado por las toneladas de cada ruta"}</span></div>
    </div>`}const C=Jt(()=>ft(a,m),250);function j(){gt(a),oa(a,e,m),a.querySelectorAll("[data-tccentro]").forEach(x=>x.addEventListener("click",()=>{E.centro=x.dataset.tccentro,m()})),Zt(a,(x,I)=>{const[s,r]=x.split("|"),d=st(e,s);d&&(E.draft[s]=E.draft[s]||{},Number(I)===Number(te(d,r))?delete E.draft[s][r]:E.draft[s][r]=I,Object.keys(E.draft[s]).length||delete E.draft[s],E.refrescado=!1,C())}),Wt(a,()=>{E.draft={},E.refrescado=!1,E.reajuste=null,E.nuevos=[],E.quitar=new Set,m()},R),a.querySelector("#tt-proponer")?.addEventListener("click",_),a.querySelectorAll("[data-tcnuevo]").forEach(x=>x.addEventListener("click",()=>w(x.dataset.tcnuevo))),a.querySelectorAll("[data-tcdel]").forEach(x=>x.addEventListener("click",()=>{const I=x.dataset.tcdel;E.nuevos.some(s=>s.id===I)?(E.nuevos=E.nuevos.filter(s=>s.id!==I),delete E.draft[I]):E.quitar.has(I)?E.quitar.delete(I):E.quitar.add(I),m()})),a.querySelectorAll("[data-tcflag]").forEach(x=>x.addEventListener("change",()=>{const[I,s]=x.dataset.tcflag.split("|"),r=st(e,I);if(!r)return;const d=x.checked?1:0;E.draft[I]=E.draft[I]||{},d===Number(te(r,s))?delete E.draft[I][s]:E.draft[I][s]=d,Object.keys(E.draft[I]).length||delete E.draft[I],m()})),a.querySelectorAll("[data-tcadd]").forEach(x=>x.addEventListener("click",()=>{const I=W(e).find(d=>d.grupo===x.dataset.tcadd),s=I&&(e.logisticsCentres||[]).find(d=>d.id===I.repId);if(!s)return;const r=Ot([s],zt);e.truckTypes=e.truckTypes||[],e.truckTypes.push(...r),F(e,{syncOnly:["truckTypes"]}),D(`${r.length} tipo(s) de camión agregados para ${I.nombre}`),m()}))}async function _(){let x=null;try{const u=await import("./reajuste-tarifa.js?v=12c0602699"),h=u.getReajusteCfg(o),L=Object.keys(h.indices||{}).sort(),S=h.base&&L.includes(h.base)?h.base:L[0],y=L.filter(k=>S&&k>S).reverse().find(k=>u.calcularReajuste(h,S,k,{conBorrador:!1}).ok);if(S&&y){const k=u.calcularReajuste(h,S,y,{conBorrador:!1});x={base:S,corte:y,C:k,rc:h,ITEMS:u.ITEMS}}else x={base:S,corte:null}}catch(u){console.warn("Reajuste:",u.message||u)}const I=u=>{const h=String(u||"").match(/^(\d{4})-(\d{2})$/);return h?new Date(+h[1],+h[2]-1,1).toLocaleDateString("es-CL",{month:"short",year:"numeric"}).replace(".",""):u||"—"},s=document.getElementById("tt-ref-ov");s&&s.remove();const r=document.createElement("div");r.id="tt-ref-ov",r.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const d=E.centro==="all"?new Set:new Set([E.centro]),t=u=>`${u>=0?"+":""}${J(u*100,2)}%`,l=x&&x.C&&x.C.ok;r.innerHTML=`<div class="sv-card" style="background:var(--surface,#fff);max-width:560px;width:100%;max-height:90vh;overflow:auto;margin:0;padding:0;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <div class="tf-tabletitle" style="padding:16px 20px 8px"><h3>Proponer valores</h3><small>Queda como cambio sin guardar: revisas el impacto y guardas.</small></div>
      <div style="padding:0 20px;display:grid;gap:8px">
        <div class="tc-step ${l?"is-ok":"is-on"}"><span class="tc-step-n"><span class="material-symbols-outlined">percent</span></span><div><b>Costo base · reajuste por índices</b>
          <small>${l?`${U(I(x.base))} → ${U(I(x.corte))}: <b>${t(x.C.reajuste)}</b> (factor ${J(x.C.factor,4)}) sobre el costo base de cada camión`:`Sin reajuste: faltan índices de un período posterior a la base (${U(I(x?.base))}). El costo base no cambia.`}</small>
          ${l?"":'<button class="sv-btn" data-chip data-chain-go="tarifas-transporte|reajuste" style="margin-top:6px"><span class="material-symbols-outlined">edit</span>Cargar índices</button>'}</div></div>
        <div class="tc-step is-ok"><span class="tc-step-n"><span class="material-symbols-outlined">calculate</span></span><div><b>Tarifa km · Motor de Costos</b>
          <small>Tarifa km normal y especial ajustadas al costo del motor en las rutas regionales del centro, con el costo base ${l?"reajustado":"actual"}. Sólo camiones base; los camiones fuera del motor no cambian.</small></div></div>
      </div>
      <div style="padding:12px 20px 0"><div class="sv-flbl" style="margin-bottom:6px">Centros</div>
        <label style="display:flex;gap:8px;align-items:center;font-weight:600;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(128,128,128,.3);margin-bottom:6px"><input type="checkbox" id="tt-ref-all"> Todos</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 12px">${i.map(u=>`<label style="display:flex;gap:8px;align-items:center;font-size:13px;padding:3px 0"><input type="checkbox" class="tt-ref-c" value="${U(u.grupo)}" ${d.has(u.grupo)?"checked":""}> ${U(u.nombreTabla)}</label>`).join("")}</div></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;padding:14px 20px;border-top:1px solid rgba(128,128,128,.2);margin-top:12px">
        <button class="sv-btn" id="tt-ref-no">Cancelar</button>
        <button class="sv-btn-p" id="tt-ref-ok"><span class="material-symbols-outlined">auto_fix_high</span>Proponer</button></div></div>`,document.body.appendChild(r),gt(r),r.querySelectorAll("[data-chain-go]").forEach(u=>u.addEventListener("click",()=>r.remove()));const g=()=>[...r.querySelectorAll(".tt-ref-c")];r.querySelector("#tt-ref-all").addEventListener("change",u=>g().forEach(h=>{h.checked=u.target.checked})),r.querySelector("#tt-ref-no").addEventListener("click",()=>r.remove()),r.addEventListener("click",u=>{u.target===r&&r.remove()}),r.querySelector("#tt-ref-ok").addEventListener("click",()=>{const u=new Set(g().filter(y=>y.checked).map(y=>y.value));if(!u.size){D("Elige al menos un centro.","error");return}r.remove();const h=new Map;let L=0;if(l){ja(e,x.C.factor,u).forEach(k=>{h.set(k.t.id,k.nuevo),k.nuevo!==Number(te(k.t,k.campo))&&((E.draft[k.t.id]=E.draft[k.t.id]||{})[k.campo]=k.nuevo,L++)});const y=i.filter(k=>u.has(k.grupo)).map(k=>k.nombreTabla);E.reajuste={base:x.base,corte:x.corte,pesos:{...x.rc.pesos},indicesBase:Object.fromEntries(x.ITEMS.map(k=>[k.k,x.rc.indices[x.base]?.[k.k]??null])),indicesCorte:Object.fromEntries(x.ITEMS.map(k=>[k.k,x.rc.indices[x.corte]?.[k.k]??null])),variaciones:Object.fromEntries(x.C.filas.map(k=>[k.k,k.variacion])),reajuste:x.C.reajuste,factor:x.C.factor,grupos:y,propuesto_at:new Date().toISOString()}}else E.reajuste=null;const S=Sa(e,o,u,h);E.refrescado=!0,m(),D(L+S?`Propuesta en ${u.size} centro(s): ${L} costo(s) base reajustado(s)${l?` (${t(x.C.reajuste)})`:""} y ${S} tarifa(s) km desde el Motor de Costos. Revisa el impacto y guarda.`:"Los centros elegidos ya están al día: no hay valores que cambiar.","success")})}const N=[2,3,4,5,6,7,8,9,10,12,14,15,18,20,25,28];function w(x){const I=i.find($=>$.repId===x),s=[...e.truckTypes||[],...E.nuevos].filter($=>$.Id_centro===x),r=s.some($=>_e($)),d=s.filter($=>!Ge($)).map($=>Ce($)/1e3).sort(($,v)=>$-v),t=$=>$<=3?"chico":Kt.includes($*1e3)?"base":"proporcional",l=$=>{const v=t($);if(v==="chico")return"Tarifa propia: KM base, costo base y tarifa km (2 y 3 t mismo valor)";if(v==="base")return"Motor de Costos";const A=d.filter(V=>V<$).pop(),O=d.find(V=>V>$);return!A&&!O?"Sin camiones de referencia en el centro":!A||!O?`Igual al camión de ${A||O} t (sin vecino ${A?"superior":"inferior"})`:`Interpolada entre ${A} t y ${O} t (${J(($-A)/(O-A)*100)}%)`},g=N.filter($=>!s.some(v=>Ce(v)===$*1e3)&&!($<=3&&r)),u=document.getElementById("tc-add-ov");u&&u.remove();const h=document.createElement("div");h.id="tc-add-ov",h.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const L={chico:["Chico 2–3 t","#713f12","#fef3c7"],base:["Base","#5c5f61","#eef0f2"],proporcional:["Proporcional","#1e3a8a","#dbeafe"]};h.innerHTML=`<div class="sv-card" style="background:var(--surface,#fff);max-width:760px;width:100%;max-height:90vh;overflow:auto;margin:0;padding:0;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <div class="tf-tabletitle" style="padding:16px 20px 8px"><h3>Agregar camión · ${U(I?I.nombreTabla:x)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${U(x)}</span></h3>
        <small>Elige las capacidades que opera el centro. Los intermedios toman su tarifa interpolada entre los camiones vecinos; puedes fijar valores manuales después.</small></div>
      <div style="overflow:auto;padding:0 20px"><table class="sv-table">
        <thead><tr><th style="width:36px"></th><th>Tipo camión</th><th class="r">Cap.</th><th>Tarifa</th><th>Cálculo</th></tr></thead>
        <tbody>${g.length?g.map($=>{const v=t($),[A,O,V]=L[v];return`<tr style="cursor:pointer" data-tcrow="${$}">
          <td><input type="checkbox" class="tc-add-c" value="${$}"></td>
          <td class="sv-b">Camión ${$} Ton</td><td class="r">${J($*1e3)} kg</td>
          <td><span class="sv-pill" style="background:${V};color:${O}">${A}</span></td>
          <td class="sv-sub" style="font-size:12px">${U(l($))}</td></tr>`}).join(""):'<tr class="sv-empty"><td colspan="5">El centro ya tiene todas las capacidades disponibles.</td></tr>'}</tbody></table></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:14px 20px;border-top:1px solid rgba(128,128,128,.2);margin-top:10px">
        <span class="sv-sub" id="tc-add-n">Ningún camión seleccionado</span>
        <div style="display:flex;gap:8px"><button class="sv-btn" id="tc-add-no">Cancelar</button>
          <button class="sv-btn-p" id="tc-add-ok" disabled><span class="material-symbols-outlined">add</span>Agregar</button></div></div></div>`,document.body.appendChild(h);const S=()=>[...h.querySelectorAll(".tc-add-c")],y=()=>S().filter($=>$.checked).map($=>Number($.value)),k=()=>{const $=y(),v=h.querySelector("#tc-add-ok");v.disabled=!$.length,h.querySelector("#tc-add-n").textContent=$.length?`${$.length} seleccionado(s): ${$.map(A=>A+" t").join(", ")}`:"Ningún camión seleccionado",h.querySelectorAll("[data-tcrow]").forEach(A=>{A.style.background=$.includes(Number(A.dataset.tcrow))?"#eff6ff":""})};h.querySelectorAll("[data-tcrow]").forEach($=>$.addEventListener("click",v=>{const A=$.querySelector(".tc-add-c");v.target!==A&&(A.checked=!A.checked),A.checked&&Number(A.value)<=3&&S().forEach(O=>{O!==A&&Number(O.value)<=3&&(O.checked=!1)}),k()})),h.querySelector("#tc-add-no").addEventListener("click",()=>h.remove()),h.addEventListener("click",$=>{$.target===h&&h.remove()}),h.querySelector("#tc-add-ok").addEventListener("click",async()=>{const $=y();if(!$.length)return;h.remove(),$.forEach(A=>{const O=t(A),V=O==="proporcional"?{Kmbase:null,baseKM:null,baseRate:null,rateAjustNorm:null,rateAjustEsp:null,ratePerKm:null}:{Kmbase:0,baseKM:0,baseRate:0,rateAjustNorm:O==="chico"?0:null,ratePerKm:0};E.nuevos.push({id:`${x}-${A}`,Id_centro:x,type:`Camión ${A} Ton`,capacityTons:`Hasta ${A} Tons`,...V,capacidad_kg:A*1e3,metodo_tarifa:O,activo:!0,uso_despacho:!0,uso_retiro:!0,consolidado:O!=="chico",express:!0,camion_sap:String(A)})});const v=$.filter(A=>t(A)==="chico").length;D(`${$.length} camión(es) en el borrador.${v?" Ingresa KM base, costo base y tarifa km del camión chico.":""} Revisa y presiona «Guardar cambios».`,"success"),m()}),k()}async function R(){const x=Ue(e),I=E.nuevos.length,s=E.quitar.size;if(!x.length&&!I&&!s||E.guardando)return;const r=new Set(x.map(y=>y.t.id)).size,d=[...new Set([...x.map(y=>y.t.Id_centro),...E.nuevos.map(y=>y.Id_centro),...[...E.quitar].map(y=>(e.truckTypes||[]).find(k=>k.id===y)?.Id_centro).filter(Boolean)])],t=[I?`${I} camión(es) nuevo(s): ${E.nuevos.map(y=>y.type.replace("Camión ","")).join(", ")}`:"",s?`${s} camión(es) quitado(s)`:""].filter(Boolean).join(" · "),l=It(e,o),g=E.reajuste?` Incluye el reajuste polinómico de ${E.reajuste.reajuste>=0?"+":""}${J(E.reajuste.reajuste*100,2)}% (${E.reajuste.base} → ${E.reajuste.corte}).`:"";if(!await Je(`Guardar cambios de flota y tarifas

${t?t+`.
`:""}${x.length?`Cambian ${x.length} ${x.length===1?"valor":"valores"} de ${r} ${r===1?"camión":"camiones"}`:"Sin cambios de valores"} (centros ${d.join(", ")}).${l?" "+l+".":""}${g}

El ajuste se aplica de inmediato a Tarifas Rutas (ZCAP), Tarifas Clientes ($/Kg, Min/Max, Express), Retiro Retorno, EbemaClick y el Cotizador. Queda registrada la fecha de actualización y la variación contra la tarifa vigente en Variación Tarifa.`,{aceptar:"Actualizar tarifas",icono:"warning"}))return;E.guardando=!0;try{await xt(e)}catch(y){console.warn("Tarifa vigente:",y.message||y),D("Aviso: no se pudo registrar la tarifa vigente previa ("+(y.message||y)+"). Los cambios se guardan igual.","error")}const h=ta(),L=new Date().toISOString();for(const y of E.quitar)try{await lt("truckTypes",y),e.truckTypes=(e.truckTypes||[]).filter(k=>k.id!==y),delete E.draft[y]}catch(k){D("No se pudo quitar "+y+": "+(k.message||k),"error")}E.nuevos.length&&(e.truckTypes=e.truckTypes||[],E.nuevos.forEach(y=>{y.updated_by=h,y.updated_at=L,e.truckTypes.push(y)})),x.forEach(({t:y,c:k,v:$})=>{y[k]=Ve.includes(k)?Number($)===1:Number($)||0,y.updated_by=h,y.updated_at=L}),E.nuevos=[],E.quitar=new Set;const S=["truckTypes"];if(E.reajuste){const y=o.reajuste=o.reajuste||{};y.historial=y.historial||[],y.historial.push({...E.reajuste,aplicado_at:L,aplicado_by:h,valores:x.length}),y.base=E.reajuste.corte,E.reajuste=null,S.push("tariffConfig")}E.draft={},E.refrescado=!1,E.guardando=!1,F(e,{syncOnly:S}),D(`Cambios guardados el ${fe(L)}${t?" · "+t:""}${x.length?` · ${x.length} ${x.length===1?"valor":"valores"}`:""}. Siguiente paso: cargar en SAP y fijar como vigentes.`,"success"),m()}m()}const Aa="https://humhokvdowfqicjopbhf.supabase.co/functions/v1/cne-diesel-price";function Nt(){return new Date().toISOString().slice(0,10)}function Ia(a){return!a||!a.precioLitro?'<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>':a.fuente==="cne"?`<span class="inline-flex flex-col items-center px-2 py-1 rounded bg-blue-100 text-blue-800 font-label-caps text-[10px] leading-tight">
      <span class="flex items-center gap-xs"><span class="material-symbols-outlined text-[12px]">cloud_done</span> API CNE</span>${a.cneRegion?`<br><span class="font-normal text-[10px] opacity-75">${a.cneRegion} ${a.cneMes||""}/${a.cneAnio||""}</span>`:""}
    </span>`:`<span class="inline-flex items-center gap-xs px-2 py-1 rounded bg-surface-container text-secondary font-label-caps text-[10px]">
    <span class="material-symbols-outlined text-[12px]">edit</span> Manual
  </span>`}function rt(a,e,o){const b=W(e),n=new Date;a.innerHTML=`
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
            ${b.map(i=>{const c=o.combustibles[i.repId]||{};let m='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>';if(c.fecha){const j=Math.floor((n-new Date(c.fecha))/864e5);m=j>21?`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">warning</span> ${j}D SIN ACTUALIZAR</span>`:`<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">VIGENTE (${j}D)</span>`}const f=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(j=>j.nombre).join(", ")}</span>`:"",p=Number(c.ivaPct)||0,C=p>0?Math.round(Number(c.precioLitro||0)/(1+p/100)):Number(c.precioLitro||0);return`<tr class="border-b border-outline-variant" data-repid="${i.repId}">
                <td class="p-md font-bold">${i.nombre}${f}</td>
                <td class="p-md w-40">${H(`combustibles.${i.repId}.precioLitro`,c.precioLitro,'data-combustible-repid="'+i.repId+'" data-combustible-field="precio"')}</td>
                <td class="p-md w-28">${H(`combustibles.${i.repId}.ivaPct`,c.ivaPct??19,'data-combustible-repid="'+i.repId+'" data-combustible-field="iva"')}</td>
                <td class="p-md w-36 text-right font-data-mono text-data-mono font-bold text-primary">${C.toLocaleString("es-CL")}</td>
                <td class="p-md w-44">${$t(`combustibles.${i.repId}.fecha`,c.fecha,`data-combustible-repid="${i.repId}" data-combustible-field="fecha"`)}</td>
                <td class="p-md text-center">${m}</td>
                <td class="p-md text-center">${Ia(c)}</td>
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
            ${be.map(i=>{const c=o.rendimientos[i]||{};return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${(i/1e3).toLocaleString("es-CL")}.000 kg</td>
                <td class="p-md w-32">${H(`rendimientos.${i}.cargado`,c.cargado)}</td>
                <td class="p-md w-32">${H(`rendimientos.${i}.vacio`,c.vacio)}</td>
                <td class="p-md text-center font-data-mono text-data-mono">${o.ejes[i]}</td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,a.querySelectorAll("[data-combustible-repid]").forEach(i=>{i.addEventListener("change",()=>{const c=i.dataset.combustibleRepid,m=i.dataset.combustibleField;if(c){if(o.combustibles[c]||(o.combustibles[c]={}),m==="precio"){const f=String(i.value).replace(/\./g,"").replace(",","."),p=f===""?0:Number(f);o.combustibles[c].precioLitro=isNaN(p)?0:p,o.combustibles[c].fuente="manual";const C=Nt();o.combustibles[c].fecha=C,delete o.combustibles[c].cneRegion,delete o.combustibles[c].cneMes,delete o.combustibles[c].cneAnio}else if(m==="iva"){const f=Number(i.value);o.combustibles[c].ivaPct=!f||isNaN(f)||f<=0?19:f}else m==="fecha"&&(o.combustibles[c].fecha=i.value,o.combustibles[c].fuente="manual");i.dataset.handled="1",F(e),rt(a,e,o)}})}),document.getElementById("cne-update-btn")?.addEventListener("click",async()=>{const i=document.getElementById("cne-update-btn"),c=document.getElementById("cne-status");i.disabled=!0,i.innerHTML='<span class="material-symbols-outlined text-[16px] animate-spin">sync</span> Consultando CNE…',c.className="mb-md text-[12px] px-md py-sm rounded border bg-blue-50 border-blue-200 text-blue-800",c.textContent="Conectando con API CNE…",c.classList.remove("hidden");try{const f=await(await fetch(Aa)).json();if(!f.success)throw new Error(f.error||"Error desconocido en Edge Function");const p=f.data,C=Nt();let j=0;b.forEach(_=>{const N=String(_.grupo).toUpperCase(),w=p[N];w&&(o.combustibles[_.repId]||(o.combustibles[_.repId]={}),o.combustibles[_.repId].precioLitro=w.precio,o.combustibles[_.repId].fecha=C,o.combustibles[_.repId].fuente="cne",o.combustibles[_.repId].cneRegion=w.region,o.combustibles[_.repId].cneMes=w.mes,o.combustibles[_.repId].cneAnio=w.anio,o.combustibles[_.repId].ivaPct||(o.combustibles[_.repId].ivaPct=19),j++)}),F(e),c.className="mb-md text-[12px] px-md py-sm rounded border bg-green-50 border-green-200 text-green-800",c.textContent=`✓ ${j} centros actualizados — precio CNE Diésel más reciente. Fecha de actualización: ${C}.`,rt(a,e,o)}catch(m){c.className="mb-md text-[12px] px-md py-sm rounded border bg-red-50 border-red-200 text-red-800",c.textContent=`Error: ${m.message}`,i.disabled=!1,i.innerHTML='<span class="material-symbols-outlined text-[16px]">cloud_download</span> Actualizar desde CNE'}})}function kt(a,e,o){const b=W(e),n=Number(o.variables.valorUF)||0;o.soapTransversal||(o.soapTransversal={}),a.innerHTML=`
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
      <p class="text-[12px] text-secondary mb-md">Valor base mensual en UF por centro. Se convierte a CLP usando el Valor UF indexado. UF actual: <b id="seg-uf-display">${B(n)}</b></p>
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
            ${b.map(i=>{const c=Number(o.seguros[i.repId])||0,m=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(f=>f.nombre).join(", ")}</span>`:"";return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${i.nombre}${m}</td>
                <td class="p-md w-32">${H(`seguros.${i.repId}`,c)}</td>
                <td class="p-md text-right font-data-mono text-data-mono seg-clp-cell" data-uf="${c}">${B(c*n)}</td>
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
                <td class="p-md w-40">${H(`soapTransversal.${i}`,o.soapTransversal[i]||0)}</td>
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
              ${b.map(i=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${i.nombre}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${be.map(i=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${i/1e3}.000 kg</td>
                ${b.map(c=>{const m=`${c.repId}|${i}`,f=o.permisosSoap[m]||{};return`<td class="p-sm w-32">${H(`permisosSoap.${m}.permiso`,f.permiso)}</td>`}).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,document.getElementById("seg-uf-live").addEventListener("input",i=>{const c=Number(i.target.value)||0;document.getElementById("seg-uf-display").textContent=B(c),a.querySelectorAll(".seg-clp-cell").forEach(m=>{const f=Number(m.dataset.uf)||0;m.textContent=B(f*c)})}),document.getElementById("seg-uf-live").addEventListener("change",i=>{o.variables.valorUF=Number(i.target.value)||0,F(e)}),a.querySelectorAll('[data-path^="seguros."]').forEach(i=>{i.addEventListener("change",()=>{const c=Number(document.getElementById("seg-uf-live").value)||0;a.querySelectorAll(".seg-clp-cell").forEach((m,f)=>{const p=b[f];if(!p)return;const C=Number(o.seguros[p.repId])||0;m.dataset.uf=C,m.textContent=B(C*c)})})}),document.getElementById("ps-csv").addEventListener("change",i=>{const c=i.target.files[0];c&&Qe(c,m=>{let f=0;m.forEach(p=>{const C=e.logisticsCentres.find(N=>N.id===(p.Centro_SAP||"").trim()),j=Ct(p.Tipo_Camion_Kg);if(!C||!be.includes(j))return;const _=`${it(e,C.id)}|${j}`;o.permisosSoap[_]=o.permisosSoap[_]||{},o.permisosSoap[_].permiso=Number(p.Permiso_Circulacion)||0,f++}),F(e),D(`${f} registros de Permiso de Circulación actualizados`),kt(a,e,o)})})}function Ta(a,e,o){let b=re(e).historico||[];const n=new Set,i=(e.routes||[]).filter(t=>t.activo),c=W(e),m=new Map((e.transportZones||[]).map(t=>[t.zona,t])),f=new Map;i.forEach(t=>{t.id&&f.set(String(t.id).toUpperCase(),t),t.codigo&&f.set(String(t.codigo).toUpperCase(),t)});const p=["1001","1002","1003"],C=["1005"],j=c.find(t=>t.centroIds.some(l=>p.includes(String(l)))),_=c.find(t=>t.centroIds.some(l=>C.includes(String(l)))),N=[j?.grupo,_?.grupo].filter(Boolean),w=!!(j&&_&&j.grupo!==_.grupo),R=t=>(t||"").toLowerCase().replace(/región\s+(de\s+la\s+|de\s+los\s+|de\s+|del\s+)?/i,"").replace(/región/i,"").replace(/metro\w*/i,"metropolitana").trim();function x(t,l){if(!t||l.size===0)return!0;const g=R(t);return[...l].some(u=>g.includes(u)||u.includes(g))}function I(t,l=null){const g=new Set(t),u=t.flatMap(T=>(c.find(P=>P.grupo===T)?.centroIds||[]).map(String));w&&u.some(T=>[...p,...C].includes(T))&&N.forEach(T=>g.add(T));const h=new Set;[...g].forEach(T=>{(c.find(P=>P.grupo===T)?.centroIds||[]).forEach(P=>h.add(String(P)))});const L=i.filter(T=>(T.tipo||"").toLowerCase()!=="comuna"||T.clasificRuta!=="Regional"?!1:T.origen_grupo?g.has(T.origen_grupo):h.has(String(T.origenId))),S=new Set;L.forEach(T=>{T.id&&S.add(String(T.id).toUpperCase()),T.codigo&&S.add(String(T.codigo).toUpperCase())});const y=new Map((e.transportZones||[]).map(T=>[T.zona,T])),k=new Map;L.forEach(T=>{const z=(T.comuna||T.destino||"").trim().toLowerCase();z&&!k.has(z)&&k.set(z,T.id_zona_transporte||(T.destino||"").trim().toUpperCase())});const $=new Map;b.forEach(T=>{const z=String(T.idRuta).toUpperCase();let P=f.get(z),Z;if(P&&S.has(z))Z=P.id_zona_transporte||(P.destino||"").trim().toUpperCase()||T.idRuta;else if(P&&(P.tipo||"").toLowerCase()==="sector"){const Ie=(y.get(P.id_zona_transporte)?.comuna||"").trim().toLowerCase(),se=Ie?k.get(Ie):null;if(!se)return;Z=se,P=L.find(me=>(me.id_zona_transporte||(me.destino||"").trim().toUpperCase())===se)||P}else return;$.has(Z)||$.set(Z,{ton:0,clientes:new Set,obras:new Set,rutasByGrupo:{}});const q=$.get(Z);q.ton+=T.ton,T.idCliente&&T.idCliente!=="-"&&q.clientes.add(T.idCliente),T.idObra&&T.idObra!=="-"&&q.obras.add(T.idObra);const X=P.origen_grupo||`_id_${P.origenId}`;q.rutasByGrupo[X]||(q.rutasByGrupo[X]=P)});const v=new Map;if(w&&j&&_&&g.has(j.grupo)&&g.has(_.grupo)){const T=new Map;for(const[z,P]of $.entries()){const q=(Object.values(P.rutasByGrupo)[0]?.destino||"").trim().toUpperCase();q&&(T.has(q)||T.set(q,[]),T.get(q).push(z))}for(const z of T.values()){if(z.length<=1)continue;const P=z.find(q=>Object.keys($.get(q).rutasByGrupo).includes(j.grupo))||z[0],Z=$.get(P);for(const q of z){if(q===P)continue;const X=$.get(q);Z.ton+=X.ton,X.clientes.forEach(le=>Z.clientes.add(le)),X.obras.forEach(le=>Z.obras.add(le)),Object.assign(Z.rutasByGrupo,X.rutasByGrupo),v.set(q,P),$.delete(q)}}}let A=0,O=0;for(const T of $.values()){const z=Object.values(T.rutasByGrupo)[0];["ISLA","EXTREMA"].includes((z?.caracteristica||"").toUpperCase())?O+=T.ton:A+=T.ton}let V=L;if(l){const T=c.find(P=>P.grupo===l),z=new Set((T?.centroIds||[]).map(String));V=L.filter(P=>P.origen_grupo?P.origen_grupo===l:z.has(String(P.origenId)))}const K=new Map;return V.forEach(T=>{const z=T.id_zona_transporte||(T.destino||"").trim().toUpperCase()||T.codigo,P=v.get(z)||z;K.has(P)||K.set(P,T)}),[...K.entries()].map(([T,z])=>{const P=$.get(T),Z=P?.ton||0;let q=z.codigo||"";if(P?.rutasByGrupo&&l){const se=c.find(Fe=>Fe.grupo===l),me=new Set((se?.centroIds||[]).map(String)),nt=Object.entries(P.rutasByGrupo).find(([Fe,Lt])=>Fe===l||me.has(String(Lt?.origenId)));nt&&(q=nt[1]?.codigo||q)}const X=P?Object.values(P.rutasByGrupo):[z],le=[...new Set(X.map(se=>se.id).filter(Boolean))],Ie=[...new Set(X.map(se=>se.codigo).filter(Boolean))];return{rutaId:z.id||T,rutaCodigo:q,_allRutaIds:le,_allRutaCodigos:Ie,ruta:z,clientes:P?.clientes.size||0,obras:P?.obras.size||0,toneladas:Z,peso:(()=>{const me=["ISLA","EXTREMA"].includes((z.caracteristica||"").toUpperCase())?O:A;return me>0?Z/me:0})(),zonaTransporte:z.id_zona_transporte||"",caracteristica:z.caracteristica||"NORMAL"}}).sort((T,z)=>z.toneladas-T.toneladas||(T.ruta?.destino||"").localeCompare(z.ruta?.destino||"","es"))}const s=50;function r(t,l,g=!1){const u=t.replace(/[^a-z0-9]/gi,"_");if(!l.length)return`
      <div class="bg-surface-container-lowest border border-outline-variant p-md mb-md shadow-sm">
        <h3 class="font-body-lg font-bold text-on-surface mb-xs">${M(t)}</h3>
        <p class="text-secondary text-[12px]">Sin rutas Regional+COMUNA con zona registrada en el histórico.</p>
      </div>`;const h=l.reduce(($,v)=>$+v.toneladas,0),L=g?l:l.slice(0,s),S=!g&&l.length>s,y=l.filter($=>$.toneladas>0).length;function k($,v){const A=Math.min(100,$.toneladas/(l[0].toneladas||1)*100),O=($.caracteristica||"").toUpperCase(),T=["ISLA","EXTREMA"].includes(O)?'<span class="ml-xs inline-flex px-1 py-0.5 rounded text-[9px] font-bold '+(O==="ISLA"?"bg-blue-100 text-blue-700":"bg-orange-100 text-orange-700")+'">'+O+"</span>":"";return`<tr class="border-b border-outline-variant">
        <td class="p-sm text-right text-secondary font-data-mono text-[11px]">${v+1}</td>
        <td class="p-sm font-data-mono text-[11px] text-primary font-bold">${M($.rutaCodigo)}</td>
        <td class="p-sm">
          ${M($.ruta?.destino||"")}
          ${T}
        </td>
        <td class="p-sm text-secondary text-[11px]">${M($.zonaTransporte)}</td>
        <td class="p-sm text-right">${$.clientes}</td>
        <td class="p-sm text-right">${$.obras}</td>
        <td class="p-sm text-right font-data-mono text-[11px]">${$.toneladas.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
        <td class="p-sm text-right font-bold font-data-mono text-[11px]">${($.peso*100).toFixed(2)}%</td>
        <td class="p-sm">
          ${$.toneladas>0?`<div class="w-20 h-2 bg-surface-container-high rounded-full overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:${A}%"></div></div>`:""}
        </td>
      </tr>`}return`
      <div class="border-2 border-outline-variant shadow-sm mb-xl rounded overflow-hidden" id="part-tabla-${u}">
        <div class="flex items-center justify-between px-lg pt-md pb-sm border-b-2 border-primary bg-surface-container-high">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary text-[20px]">route</span>
            <h3 class="font-headline-sm font-bold text-on-surface">${M(t)}</h3>
          </div>
          <div class="flex items-center gap-md">
            <span class="font-data-mono text-[11px] text-secondary">${y} rutas con histórico · ${h.toLocaleString("es-CL",{maximumFractionDigits:1})} ton · ${l.length} total</span>
            <button class="part-guardar-centro border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-xs rounded flex items-center gap-xs text-[11px] uppercase transition-colors" data-grupo="${M(t)}">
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
            <tbody class="font-body-md text-body-md" id="part-tbody-${u}">
              ${L.map(($,v)=>k($,v)).join("")}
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
        ${S?`
        <div class="px-lg py-sm flex items-center gap-sm border-t border-outline-variant bg-surface-container-lowest">
          <span class="text-[11px] text-secondary">Mostrando ${s} de ${l.length} rutas (${l.length-s} sin histórico ocultas)</span>
          <button class="part-ver-todas ml-auto border border-outline-variant text-secondary hover:bg-surface-container-high px-md py-xs rounded text-[11px] uppercase" data-uid="${u}" data-nombre="${M(t)}">
            Ver todas (${l.length})
          </button>
        </div>`:""}
      </div>`}function d(){const t=b.length>0,l=[],g=new Set;c.forEach(u=>{g.has(u.grupo)||(w&&N.includes(u.grupo)?(N.forEach(h=>{const L=c.find(S=>S.grupo===h);l.push({nombre:L?.nombre||h,grupos:N,filtroGrupo:h})}),N.forEach(h=>g.add(h))):(l.push({nombre:u.nombre||u.grupo,grupos:[u.grupo]}),g.add(u.grupo)))}),console.log("[PART] gruposMostrar:",l.map(u=>u.nombre),"| hasHist:",t,"| histLen:",b.length),t&&l.forEach(u=>{const h=I(u.grupos,u.filtroGrupo||null);console.log("[PART] TABLA",u.nombre,"| filtroGrupo:",u.filtroGrupo,"| resultados:",h.length,"| primeraRuta:",h[0]?.rutaCodigo)}),a.innerHTML=`
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
        <div class="flex items-center justify-between flex-wrap gap-sm">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary">donut_large</span>
            <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Participación Rutas</h2>
            ${t?`<span class="text-[11px] text-secondary font-data-mono">${b.length.toLocaleString("es-CL")} registros · Histórico 6M</span>`:""}
          </div>
          <button id="part-sync-hist" class="border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase transition-colors">
            <span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico
          </button>
        </div>
      </div>
      ${t?l.map(u=>r(u.nombre,I(u.grupos,u.filtroGrupo||null),n.has(u.nombre))).join(""):`
      <div class="bg-amber-50 border border-amber-200 text-amber-800 text-[12px] p-md rounded">
        Sin datos históricos. Presione <b>Actualizar Histórico</b> (fuente FLETE 360, 6 meses móviles).
      </div>`}
    `,document.getElementById("part-sync-hist")?.addEventListener("click",async()=>{const u=document.getElementById("part-sync-hist");u&&(u.disabled=!0,u.textContent="Cargando...");try{const h=await Ee(!0);h&&h.length>0?(b=h,re(e).historico=h,D(`✓ Histórico actualizado: ${h.length} registros.`),d()):(D("No hay datos en caché. Cargue el CSV en Tarifas Clientes → Histórico.","error"),u&&(u.disabled=!1,u.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico'))}catch(h){D("Error: "+h.message,"error"),u&&(u.disabled=!1,u.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico')}}),a.querySelectorAll(".part-ver-todas").forEach(u=>{u.addEventListener("click",()=>{n.add(u.dataset.nombre),d()})}),a.querySelectorAll(".part-guardar-centro").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.grupo,L=l.find(y=>y.nombre===h);if(!L)return;const S=I(L.grupos);if(!S.length){D("Sin datos para guardar.","error");return}try{o.participacionRutas=o.participacionRutas||{},S.forEach(y=>{const k={pct:Math.round(y.peso*1e4)/100,peso:y.peso,cluster:y.peso>=.3?1:y.peso>=.1?2:3,caracteristica:y.caracteristica};o.participacionRutas[y.rutaId]=k,o.participacionRutas[y.rutaCodigo]=k,(y._allRutaIds||[]).forEach($=>{$&&(o.participacionRutas[$]=k)}),(y._allRutaCodigos||[]).forEach($=>{$&&(o.participacionRutas[$]=k)})}),F(e),D(`✓ Participación guardada: ${S.length} rutas de ${h}.`)}catch(y){D("Error: "+y.message,"error")}})})}b.length===0?(a.innerHTML='<div class="flex items-center gap-sm text-secondary p-lg"><span class="material-symbols-outlined animate-spin">refresh</span> Cargando histórico...</div>',Ee().then(t=>{t&&t.length>0&&(b=t,re(e).historico=t),d()}).catch(()=>d())):d()}function Rt(a,e,o){const b=e.logisticsCentres,n=W(e),i=o.variables,c=new Date;let m="";if(i.fechaUF){const f=Math.floor((c-new Date(i.fechaUF))/864e5);f>30&&(m=`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> ${f} DÍAS SIN ACTUALIZAR</span>`)}else m='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> SIN FECHA</span>';a.innerHTML=`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-lg mb-lg">
      <!-- Valor UF y Margen -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Valor UF y Margen de Ganancia</h3>
        <div class="grid grid-cols-2 gap-md">
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">VALOR UF (CLP) ${m}</label>
            ${H("variables.valorUF",i.valorUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">FECHA ACTUALIZACIÓN UF</label>
            ${$t("variables.fechaUF",i.fechaUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">MARGEN DE GANANCIA (%)</label>
            ${H("variables.margenGanancia",i.margenGanancia)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">GPS / CELULAR (UF MENSUAL)</label>
            ${H("variables.gps.costoUF",i.gps.costoUF)}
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
            ${H("variables.chofer.diasHabiles",i.chofer.diasHabiles)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">COMISIÓN POR SERVICIO (%)</label>
            ${H("variables.chofer.comisionPct",i.chofer.comisionPct)}
          </div>
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">SUELDO MÍNIMO POR CENTRO ORIGEN (CLP)</p>
        <div class="space-y-xs">
          ${n.map(f=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${f.nombre}</span>
              ${H(`variables.chofer.sueldoMinimo.${f.repId}`,i.chofer.sueldoMinimo[f.repId])}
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
          ${H("variables.neumaticos.ciclo",i.neumaticos.ciclo)}
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE CAMBIO COMPLETO POR TIPO DE CAMIÓN</p>
        <div class="space-y-xs">
          ${be.map(f=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${f/1e3}.000 kg</span>
              ${H(`variables.neumaticos.costos.${f}`,i.neumaticos.costos[f])}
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
              ${H(`variables.factorRuta.${f}`,i.factorRuta[f])}
            </div>`).join("")}
        </div>
      </div>
    </div>

    <!-- Mantención -->
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Mantención Vehicular</h3>
      <div class="space-y-xs mb-md max-w-xs">
        <label class="font-label-caps text-label-caps text-secondary block">CICLO BASE AJUSTABLE (KM)</label>
        ${H("variables.mantencion.ciclo",i.mantencion.ciclo)}
      </div>
      <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE MANTENCIÓN POR CENTRO ORIGEN Y TIPO DE CAMIÓN</p>
      ${Et(n,(f,p)=>`variables.mantencion.costos.${f}|${p}`,(f,p)=>(i.mantencion.costos||{})[`${f}|${p}`])}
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
      ${Et(n,(f,p)=>`kmOfrecidos.${f}|${p}`,(f,p)=>o.kmOfrecidos[`${f}|${p}`])}
    </div>

  `,document.getElementById("km-csv").addEventListener("change",f=>{const p=f.target.files[0];p&&Qe(p,C=>{let j=0;C.forEach(_=>{const N=b.find(R=>R.id===(_.Centro_SAP||"").trim()),w=Ct(_.Tipo_Camion_Kg);!N||!be.includes(w)||(o.kmOfrecidos[`${it(e,N.id)}|${w}`]=Number(_.KM_Mensual)||0,j++)}),F(e),D(`${j} registros de KM Mensuales actualizados`),Rt(a,e,o)})})}function ae(a,e,o){const b=W(e),n=b.find(t=>t.centroIds.some(l=>["1001","1002","1003"].includes(String(l)))),i=b.find(t=>t.centroIds.some(l=>["1005"].includes(String(l)))),c=!!(n&&i),m=c?[...b.filter(t=>t!==n&&t!==i),{grupo:"__STGO_SB__",nombre:"Santiago + San Bernardo",centroIds:[...n?.centroIds||[],...i?.centroIds||[]],repId:n?.repId}].sort((t,l)=>(t.nombre||"").localeCompare(l.nombre||"","es")):b;let f=ct(e,o);if(ne==="regional"?f=f.filter(t=>(t.ruta.tipo||"").toUpperCase()==="COMUNA"&&t.ruta.clasificRuta==="Regional"):ne==="interregional"&&(f=f.filter(t=>t.ruta.clasificRuta==="Interregional")),G.size>0){const t=new Set(G);t.has("__STGO_SB__")&&c&&(t.delete("__STGO_SB__"),n&&t.add(n.grupo),i&&t.add(i.grupo)),f=f.filter(l=>t.has(l.ruta.origen_grupo))}c&&(G.size===0||G.has("__STGO_SB__")||G.has(n?.grupo)&&G.has(i?.grupo))&&(f=Ea(f,n.grupo,i.grupo));const C=new Set(f.map(t=>t.ruta.destino||t.ruta.nombre||"").filter(Boolean));if(pe&&(f=f.filter(t=>String(t.truckType?.capKg)===pe)),je){const t=je.toLowerCase();f=f.filter(l=>(l.ruta.destino||l.ruta.nombre||"").toLowerCase().includes(t))}const j=ne!=="interregional",_={};b.forEach(t=>{_[t.grupo]=t.nombre});const N=o.participacionRutas||{},w=new Map;(e.extraCosts||[]).filter(t=>t.activo!==!1).forEach(t=>{const l=`${t.zona_id}__${t.ejes}`,g=w.get(l)||{ida:0,vuelta:0};w.set(l,{ida:g.ida+(Number(t.costo_ida)||0),vuelta:g.vuelta+(Number(t.costo_vuelta)||0)})});function R(t,l){const g=l<=1e4?2:3,u=w.get(`${t.id_zona_transporte}__${g}`);return u?u.ida+u.vuelta:0}const x=["Centro","ID Ruta","Destino","Clasificación","Tipo Camión (Kg)","KM","Peajes","Comb. Ida","Comb. Vuelta","Seguros","Costos Extras","Mantención","Neumáticos","GPS","Rem. Chofer","Var. Chofer","Factor","Costo Vuelta","Costo Total","Costo/KM"],I=j?[...x,"Peso","T. Ponderada"]:x;function s(){return G.size===0?"Todos los centros":G.size===1?m.find(t=>G.has(t.grupo))?.nombre||"1 centro":`${G.size} centros seleccionados`}a.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">

      <div class="flex items-center justify-between mb-md border-b border-outline-variant pb-sm">
        <div class="flex items-center gap-sm">
          <span class="material-symbols-outlined text-primary">calculate</span>
          <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Motor de Costo — Resultados</h2>
        </div>
        <div class="flex items-center gap-sm">
          ${ne!=="interregional"?`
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
        <button class="mc-tipo-btn px-md py-xs rounded border text-[12px] font-bold uppercase transition-colors ${ne===t?"bg-primary text-white border-primary":"bg-white border-outline-variant text-on-surface hover:bg-surface-container-high"}"
          data-tipo="${t}">${l}</button>`).join("")}
      </div>

      <!-- Filtros -->
      <div class="flex flex-wrap items-end gap-md mb-md">

        <!-- Multi-select centros -->
        <div class="relative">
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">CENTRO ORIGEN</label>
          <button id="mc-centro-btn" class="border border-[#CED4DA] px-sm py-[9px] bg-white text-left w-56 font-body-md text-body-md flex justify-between items-center gap-sm">
            <span id="mc-centro-label">${s()}</span>
            <span class="material-symbols-outlined text-[18px] text-secondary flex-shrink-0">expand_more</span>
          </button>
          <div id="mc-centro-panel" class="hidden absolute z-50 bg-white border border-[#CED4DA] shadow-lg w-64 max-h-72 overflow-y-auto mt-1">
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer border-b border-outline-variant">
              <input type="checkbox" id="mc-c-all" ${G.size===0?"checked":""}>
              <span class="font-body-md text-body-md font-bold">Todos</span>
            </label>
            ${m.map(t=>`
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer">
              <input type="checkbox" class="mc-c-item" value="${M(t.grupo)}" ${G.has(t.grupo)?"checked":""}>
              <span class="font-body-md text-body-md">${M(t.nombre)}</span>
            </label>`).join("")}
          </div>
        </div>

        <!-- Tipo camión -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO CAMIÓN (KG)</label>
          <select id="mc-f-capkg" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="5000"  ${pe==="5000"?"selected":""}>5.000 Kg</option>
            <option value="10000" ${pe==="10000"?"selected":""}>10.000 Kg</option>
            <option value="15000" ${pe==="15000"?"selected":""}>15.000 Kg</option>
            <option value="28000" ${pe==="28000"?"selected":""}>28.000 Kg</option>
          </select>
        </div>

        <!-- Búsqueda destino (datalist filtrado por centros) -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">BUSCAR DESTINO</label>
          <input id="mc-f-comuna" type="text" list="mc-destinos-list"
            placeholder="Filtrar destino..." value="${M(je)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
          <datalist id="mc-destinos-list">
            ${[...C].sort().map(t=>`<option value="${M(t)}">`).join("")}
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
              ${I.map((t,l)=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase whitespace-nowrap${l>2?" text-right":""}">${t}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-data-mono text-data-mono">
            ${f.length===0?`<tr><td colspan="${I.length}" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>`:f.slice(Q*Pe,(Q+1)*Pe).map(t=>{const g=(N[t.ruta.id]||N[t.ruta.codigo]||(t.ruta._allCodigos||[]).reduce((v,A)=>v||N[A],null)||(t.ruta._allIds||[]).reduce((v,A)=>v||N[A],null))?.pct||0,u=Math.round((t.item11_costoKmFinal||0)*g/100),h=t._merged?(_[t.ruta.origen_grupo]||t.ruta.origen_grupo)+"+SB":_[t.ruta.origen_grupo]||t.ruta.origen_grupo,L=(t.item3_soapKm||0)+(t.item4_seguroKm||0),S=t.truckType?.capKg||t.capKg||0,y=S?S.toLocaleString("es-CL"):"—",k=R(t.ruta,S),$=t.ruta.clasificRuta==="Interregional";return`<tr class="border-b border-outline-variant${$?" bg-blue-50/30":""}">
                    <td class="p-md font-bold whitespace-nowrap">${h}</td>
                    <td class="p-md">${t.ruta.codigo}</td>
                    <td class="p-md whitespace-nowrap">${t.ruta.destino||""}</td>
                    <td class="p-md text-right">${t.ruta.clasificRuta||""}</td>
                    <td class="p-md text-right">${y}</td>
                    <td class="p-md text-right">${t.km}</td>
                    <td class="p-md text-right">${B(t.item1_peajes)}</td>
                    <td class="p-md text-right">${B(t.combIda)}</td>
                    <td class="p-md text-right">${B(t.combVuelta)}</td>
                    <td class="p-md text-right">${B(L)}</td>
                    <td class="p-md text-right ${k>0?"text-amber-700 font-bold":""}">${k>0?B(k):"—"}</td>
                    <td class="p-md text-right">${B(t.item5_mantKm)}</td>
                    <td class="p-md text-right">${B(t.item6_neumKm)}</td>
                    <td class="p-md text-right">${B(t.item7_gpsKm)}</td>
                    <td class="p-md text-right">${B(t.item8_choferBaseDiario)}</td>
                    <td class="p-md text-right">${B(t.item9_varChofer)}</td>
                    <td class="p-md text-right font-bold">${(t.factorRuta||1).toFixed(2)}</td>
                    <td class="p-md text-right">${B(t.costoVuelta)}</td>
                    <td class="p-md text-right font-bold">${B(t.item10_costoRutaTotal)}</td>
                    <td class="p-md text-right font-bold text-primary">${B(t.item11_costoKmFinal)}</td>
                    ${j?`
                    <td class="p-md text-right">${$?"—":g.toFixed(2)+"%"}</td>
                    <td class="p-md text-right">${$?"—":B(u)}</td>`:""}
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${ia(f.length,Q,Pe,"mc-pag-prev","mc-pag-next")}
    </div>
  `,a.querySelectorAll(".mc-tipo-btn").forEach(t=>{t.addEventListener("click",()=>{ne=t.dataset.tipo,Q=0,ae(a,e,o)})});const r=document.getElementById("mc-centro-btn"),d=document.getElementById("mc-centro-panel");r?.addEventListener("click",t=>{t.stopPropagation(),d.classList.toggle("hidden")}),document.addEventListener("click",()=>d?.classList.add("hidden"),{once:!0}),document.getElementById("mc-c-all")?.addEventListener("change",()=>{G.clear(),a.querySelectorAll(".mc-c-item").forEach(t=>t.checked=!1),Q=0,ae(a,e,o)}),a.querySelectorAll(".mc-c-item").forEach(t=>{t.addEventListener("change",()=>{G.clear(),a.querySelectorAll(".mc-c-item:checked").forEach(l=>G.add(l.value)),Q=0,ae(a,e,o)})}),document.getElementById("mc-f-capkg")?.addEventListener("change",t=>{pe=t.target.value,Q=0,ae(a,e,o)}),document.getElementById("mc-f-comuna")?.addEventListener("input",t=>{const l=t.target.selectionStart;je=t.target.value,Q=0,ae(a,e,o);const g=document.getElementById("mc-f-comuna");g&&(g.focus(),g.setSelectionRange(l,l))}),document.getElementById("mc-reset")?.addEventListener("click",()=>{G.clear(),pe="",je="",Q=0,ae(a,e,o)}),document.getElementById("mc-pag-prev")?.addEventListener("click",()=>{Q=Math.max(0,Q-1),ae(a,e,o)}),document.getElementById("mc-pag-next")?.addEventListener("click",()=>{Q=Math.min(Math.ceil(f.length/Pe)-1,Q+1),ae(a,e,o)}),document.getElementById("mc-actualizar")?.addEventListener("click",async()=>{const t=document.getElementById("mc-actualizar");t&&(t.disabled=!0,t.textContent="Calculando...");try{if(!re(e).historico?.length){const h=await Ee();h?.length&&(re(e).historico=h)}const l=De(e);l&&Object.keys(l).length>0&&(o.participacionRutas=l,F(e));const g=G.size===1?[...G][0]:"",u=Be(e,o,g);D(`Tarifas actualizadas — ${u.size} tipo(s) de camión sincronizado(s)`),ae(a,e,o)}finally{t&&(t.disabled=!1,t.textContent="Actualizar Tarifas")}}),document.getElementById("mc-export")?.addEventListener("click",()=>{const t=[...x,...j?["Peso_Pct","Tarifa_Ponderada"]:[]],l=f.map(g=>{const u=g._merged?(_[g.ruta.origen_grupo]||g.ruta.origen_grupo)+"+SB":_[g.ruta.origen_grupo]||g.ruta.origen_grupo,L=(N[g.ruta.id]||N[g.ruta.codigo]||(g.ruta._allCodigos||[]).reduce((O,V)=>O||N[V],null)||(g.ruta._allIds||[]).reduce((O,V)=>O||N[V],null))?.pct||0,S=Math.round((g.item11_costoKmFinal||0)*L/100),y=(g.item3_soapKm||0)+(g.item4_seguroKm||0),k=g.truckType?.capKg||g.capKg||0,$=R(g.ruta,k),v=g.ruta.clasificRuta==="Interregional",A=[u,g.ruta.codigo,g.ruta.destino||"",g.ruta.clasificRuta||"",k||"",g.km,Math.round(g.item1_peajes),Math.round(g.combIda||0),Math.round(g.combVuelta||0),Math.round(y),Math.round($),Math.round(g.item5_mantKm),Math.round(g.item6_neumKm),Math.round(g.item7_gpsKm),Math.round(g.item8_choferBaseDiario),Math.round(g.item9_varChofer),(g.factorRuta||1).toFixed(2),Math.round(g.costoVuelta||0),Math.round(g.item10_costoRutaTotal),Math.round(g.item11_costoKmFinal)];return j&&A.push(v?"":L.toFixed(2),v?"":S),A});Re(`motor_costo_${ne}_${Date.now()}.csv`,ke(t,l)),D("CSV exportado")})}export{ps as gruposReajuste,us as proponerReajusteCamiones,ja as reajusteCamionesFilas,da as renderTariffTransportView,Ha as setActiveSub};
