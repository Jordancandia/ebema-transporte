import{getDatabase as It,saveDatabase as D,getCentreName as Se,getTariffConfig as Tt,getClientTariffConfig as ae,truckCapKg as Ae,getOrigenGroups as Z,getGroupRepId as st,buildTruckTypes as Rt,TRUCK_BASE_TYPES as Nt,loadHistoricoFlete360 as ve,deleteRow as ot}from"./data.js?v=99b844b255";import{CAP_LIST as de,calcularMatrizCostos as rt,calcularCostoRuta as Lt}from"./tarifas-engine.js?v=6f09803a22";import{formatCLP as O,parseCSV as Ke,showAlert as P,toCSV as Ie,downloadFile as Te,escapeHtml as R}from"./utils.js";import{supabase as Mt}from"./supabase-client.js?v=fd17fd7d20";import{getField as J}from"./zonas-transporte.js?v=ae3cbe6686";import{renderZcapView as nt,calcZcapRow as it}from"./zcap.js?v=7e8ccf8986";import{capKgRow as Re,esBase as Ue,esChico as ye,esProporcional as lt,interpolarComponentes as ct,etiquetaMetodo as Pt,CAPS_BASE as kt}from"./flota.js?v=c198e54aa5";import{can as dt}from"./permisos.js?v=a8b193e9fb";import{renderPeajesV2 as Fe,setPeajesTab as pt,renderCombustiblesV2 as Ot,renderSegurosV2 as zt,renderCostosExtrasV2 as Dt,renderVariablesV2 as Vt,renderMotorV2 as Bt}from"./tarifas-insumos.js?v=efb26b2358";import{esc as B,fmt as X,clp as be,numIn as ut,wireNumIns as Kt,rerenderKeepFocus as mt,debounce as Ut,chainHtml as Ft,wireChain as qt,changesBarHtml as Gt,wireChangesBar as Ht,textoImpacto as Zt,setParamPill as Jt,usuarioSesion as qe}from"./tarifas-ui.js?v=8f647317b7";import{confirmar as Ne}from"./confirmar.js?v=84d7f13f40";import{cargarVigente as Xt,vigenteCache as bt,onVigente as Qt,asegurarVigente as Le,avisoCamionesHtml as Wt,wireAvisoCamiones as Yt,valorParam as ft,ultimaActualizacion as ea,fechaHora as Me,usuarioCorto as ta,estilosVigente as aa}from"./tarifa-vigente.js?v=d338e3b7a3";window.addEventListener("db_sync_error",a=>{const e=a.detail||"Error desconocido";typeof P=="function"&&P("Error al guardar en servidor: "+e+". Los cambios están guardados localmente pero podrían perderse al recargar.","error")});let Q="peajes";function Ba(a){Q=a}let Ka="",Ee="",pe="",te=!1,re=!1,Pe="",fe="",ne=!1,ge=!1,Ua="",Fa="",qa="",se="regional",K=new Set,ie="",$e="",G=0,Ga="",Ha="",Za="",Ja="",Xa=0,Qa=0;const ke=50;function sa(a,e,s,d,r){if(a<=s)return"";const n=Math.ceil(a/s),l=e*s+1,f=Math.min((e+1)*s,a),m=e===0?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer",c=e>=n-1?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer";return`<div class="flex items-center justify-between mt-sm pt-sm border-t border-outline-variant text-[12px] text-secondary">
    <span>${l.toLocaleString("es-CL")}–${f.toLocaleString("es-CL")} de ${a.toLocaleString("es-CL")} filas</span>
    <div class="flex items-center gap-xs">
      <button id="${d}" class="px-sm py-xs border border-outline-variant rounded ${m}" ${e===0?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_left</span>
      </button>
      <span class="px-sm">Pág. ${e+1} / ${n}</span>
      <button id="${r}" class="px-sm py-xs border border-outline-variant rounded ${c}" ${e>=n-1?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_right</span>
      </button>
    </div>
  </div>`}function oa(a,e,s){const d=e.split(".");let r=a;for(let n=0;n<d.length-1;n++)(typeof r[d[n]]!="object"||r[d[n]]===null)&&(r[d[n]]={}),r=r[d[n]];r[d[d.length-1]]=s}function Wa(a,e,s){const d=e.split(".");let r=a;for(const n of d){if(r==null)return s;r=r[n]}return r===void 0?s:r}const Ce="w-full border border-[#CED4DA] p-xs font-data-mono text-data-mono text-right focus:border-primary focus:ring-0 transition-all bg-white rounded";function U(a,e,s=""){const d=Number(e??0),r=isNaN(d)?"0":d.toLocaleString("es-CL",{maximumFractionDigits:6});return`<input type="text" inputmode="decimal" class="${Ce}" data-path="${a}" data-numeric="1" value="${r}" ${s}>`}function gt(a,e,s=""){return`<input type="date" class="${Ce} text-left" data-path="${a}" value="${e||""}" ${s}>`}function Ya(a,e,s=""){return`<input type="text" class="${Ce} text-left" data-path="${a}" value="${e||""}" ${s}>`}function xt(a,e,s){return`
    <div class="bg-surface border border-outline-variant overflow-x-auto rounded">
      <table class="w-full zebra-table border-collapse">
        <thead>
          <tr class="bg-surface-container-high text-left border-b border-outline-variant">
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo Camión</th>
            ${a.map(d=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${d.nombre}</th>`).join("")}
          </tr>
        </thead>
        <tbody class="font-body-md text-body-md">
          ${de.map(d=>`
            <tr class="border-b border-outline-variant">
              <td class="p-md font-bold font-data-mono text-data-mono">${d/1e3}.000 kg</td>
              ${a.map(r=>`<td class="p-sm w-28">${U(e(r.repId,d),s(r.repId,d))}</td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}function Ge(a,e){const s=new FileReader;s.onload=d=>e(Ke(d.target.result)),s.readAsText(a,"UTF-8")}function ht(a){let e=Number(String(a).replace(/[^\d.]/g,""));return e?(e<=28&&(e=e*1e3),e):0}const ra=["peajes","peajes-inter","concesiones"];function na(a){const e=It(),s=Tt(e),d=ra.includes(Q),r=["camiones","zcap","peajes","peajes-inter","concesiones","combustibles","seguros","costos-extras","variables","resultados","resultados-inter","variacion","reajuste"];if(Le(e).catch(l=>console.warn("Tarifa vigente:",l.message||l)),r.includes(Q)){a.innerHTML='<div id="tt-content"></div>';const l=document.getElementById("tt-content");switch(Q){case"camiones":_t(l,e,s);break;case"zcap":nt(l);break;case"variacion":import("./variacion-tarifa.js?v=5976e9c988").then(f=>f.renderVariacionTarifa(l)).catch(f=>{console.error(f),l.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Variación Tarifa: ${R(f.message||String(f))}</div>`});break;case"reajuste":import("./reajuste-tarifa.js?v=141e62e271").then(f=>f.renderReajusteTarifa(l)).catch(f=>{console.error(f),l.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Reajuste Polinómico: ${R(f.message||String(f))}</div>`});break;case"peajes":Fe(l,e,s);break;case"peajes-inter":pt("inter"),Fe(l,e,s);break;case"concesiones":pt("conc"),Fe(l,e,s);break;case"combustibles":Ot(l,e,s);break;case"seguros":zt(l,e,s);break;case"costos-extras":Dt(l,e,s);break;case"variables":Vt(l,e,s);break;default:Bt(l,e,s,{onActualizarPonderados:()=>ya(e,s)})}if(Q==="camiones"||Q==="resultados"){const f=Q;va(e,s).then(m=>{m&&Q===f&&a.isConnected&&na(a)}).catch(m=>console.warn("Participación automática:",m.message||m))}return}a.innerHTML=`
    <div class="mb-xl">
      <h1 class="font-headline-lg text-headline-lg text-on-surface">Administrador de Tarifas Transporte</h1>
      <p class="font-body-lg text-body-lg text-secondary">Gestione las variables operacionales y monetarias que alimentan el motor de costos (ZCAP) por ruta y tipo de camión.</p>
    </div>

    ${d?`
    <div class="flex gap-sm mb-lg border-b border-outline-variant pb-sm overflow-x-auto" id="tt-subtabs">
      ${He("peajes","toll","Peajes Regionales")}
      ${He("peajes-inter","alt_route","Peajes Interregionales")}
      ${He("concesiones","account_balance","Administrador de Concesiones")}
    </div>`:""}

    <div id="tt-content"></div>
  `,d&&document.querySelectorAll(".tt-subtab").forEach(l=>{l.addEventListener("click",()=>{Q=l.dataset.sub,n()})}),n();function n(){document.querySelectorAll(".tt-subtab").forEach(f=>{f.className=f.dataset.sub===Q?"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-primary text-white cursor-pointer whitespace-nowrap":"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary hover:text-primary cursor-pointer whitespace-nowrap"});const l=document.getElementById("tt-content");switch(Q){case"peajes":da(l,e,s);break;case"peajes-inter":he(l,e,s);break;case"concesiones":ca(l,e,s);break;case"camiones":_t(l,e,s);break;case"combustibles":tt(l,e,s);break;case"seguros":jt(l,e,s);break;case"costos-extras":vt(l,e,s);break;case"participacion":wa(l,e,s);break;case"variables":St(l,e,s);break;case"resultados":se="regional",G=0,W(l,e,s);break;case"resultados-inter":se="interregional",G=0,W(l,e,s);break;case"zcap":nt(l);break}l._hasChangeListener||(l._hasChangeListener=!0,l.addEventListener("change",f=>{const m=f.target.dataset.path;if(!m)return;if(f.target.dataset.handled==="1"){delete f.target.dataset.handled;return}let c=f.target.value;f.target.type==="number"?c=c===""?0:Number(c):f.target.dataset.numeric&&(c=c===""?0:Number(String(c).replace(/\./g,"").replace(",",".")),isNaN(c)&&(c=0)),oa(s,m,c),D(e)}))}}const ia=["BARCAZA","TRAVESÍA","ACARREO","PEAJE ESPECIAL","PERNOCTE","ESCOLTA","DESCARRILAMIENTO","FLETE ESPECIAL"],la={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"};function vt(a,e,s){const d=Z(e),r=(e.routes||[]).filter(i=>i.activo);e.extraCosts=e.extraCosts||[];const n=new Map((e.transportZones||[]).map(i=>[i.zona,i]));let l=window._ceFiltroCentro||"",f=window._ceFiltroBuscar||"",m=window._ceFiltroEjes||"";function c(i){let b=r.filter(p=>p.id_zona_transporte);if(i){const p=d.find(u=>u.grupo===i),x=p?p.centroIds:[];b=b.filter(u=>x.includes(u.origenId)||u.origen_grupo===i)}const t=new Set;return b.filter(p=>t.has(p.id_zona_transporte)?!1:(t.add(p.id_zona_transporte),!0)).map(p=>{const x=n.get(p.id_zona_transporte);return{id:p.id_zona_transporte,label:x&&(x.denominacion||x.comuna)||p.id_zona_transporte}}).sort((p,x)=>p.label.localeCompare(x.label))}function $(i){const b=n.get(i);return b&&(b.denominacion||b.comuna)||i}function _(){let i=e.extraCosts.filter(b=>b.activo!==!1);if(l){const b=new Set(c(l).map(t=>t.id));i=i.filter(t=>b.has(t.zona_id))}if(m&&(i=i.filter(b=>Number(b.ejes)===Number(m))),f){const b=f.toLowerCase();i=i.filter(t=>$(t.zona_id).toLowerCase().includes(b)||t.zona_id?.toLowerCase().includes(b))}return i}function g(){window._ceFiltroCentro=l,window._ceFiltroBuscar=f,window._ceFiltroEjes=m,vt(a,e,s)}const y=_(),h=e.extraCosts.filter(i=>i.activo!==!1).length,E=[...new Set(e.extraCosts.filter(i=>i.activo!==!1).map(i=>i.zona_id))].length,C=y.reduce((i,b)=>i+(Number(b.costo_ida)||0)+(Number(b.costo_vuelta)||0),0),N=d.map(i=>({id:i.grupo,nombre:i.nombre}));a.innerHTML=`
    <datalist id="ce-items-list">
      ${ia.map(i=>`<option value="${R(i)}">`).join("")}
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${h}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Zonas con Costos Extras</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${E}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Total Visible (Ida + Vuelta)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-primary">${O(C)}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="ce-f-centro" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${N.map(i=>`<option value="${R(i.id)}" ${i.id===l?"selected":""}>${R(i.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">BUSCAR ZONA</label>
          <input id="ce-f-buscar" type="text" placeholder="Nombre o código de zona…" value="${R(f)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">TIPO CAMIÓN</label>
          <select id="ce-f-ejes" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="2" ${m==="2"?"selected":""}>2 Ejes (5 y 10 Ton)</option>
            <option value="3" ${m==="3"?"selected":""}>3 Ejes (15 y 28 Ton)</option>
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
            ${y.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay costos extras registrados. Usa "Agregar Ítem" para crear uno.</td></tr>':y.map(i=>{const b=(Number(i.costo_ida)||0)+(Number(i.costo_vuelta)||0),t=$(i.zona_id);return`<tr class="border-b border-outline-variant">
                    <td class="p-md font-data-mono text-data-mono text-secondary">${R(i.zona_id||"—")}</td>
                    <td class="p-md font-bold">${R(t)}</td>
                    <td class="p-md">${la[i.ejes]||i.ejes}</td>
                    <td class="p-md">
                      <span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[11px]">
                        ${R(i.item||"—")}
                      </span>
                    </td>
                    <td class="p-md text-right font-data-mono text-data-mono">${O(i.costo_ida)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono">${O(i.costo_vuelta)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono font-bold">${O(b)}</td>
                    <td class="p-md text-center flex items-center justify-center gap-sm">
                      <button class="ce-editar text-secondary hover:text-primary" data-ce-id="${R(i.id)}" title="Editar">
                        <span class="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button class="ce-eliminar text-secondary hover:text-red-600" data-ce-id="${R(i.id)}" title="Eliminar">
                        <span class="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,a.querySelector("#ce-f-centro")?.addEventListener("change",i=>{l=i.target.value,g()}),a.querySelector("#ce-f-ejes")?.addEventListener("change",i=>{m=i.target.value,g()}),a.querySelector("#ce-f-buscar")?.addEventListener("input",i=>{const b=i.target.selectionStart;f=i.target.value,g();const t=a.querySelector("#ce-f-buscar");t&&(t.focus(),t.setSelectionRange(b,b))}),a.querySelector("#ce-agregar")?.addEventListener("click",()=>o(null)),a.querySelectorAll(".ce-editar").forEach(i=>{i.addEventListener("click",()=>{const b=e.extraCosts.find(t=>t.id===i.dataset.ceId);b&&o(b)})}),a.querySelectorAll(".ce-eliminar").forEach(i=>{i.addEventListener("click",async()=>{if(!await Ne("¿Eliminar este ítem de costo extra?"))return;const b=i.dataset.ceId;e.extraCosts=e.extraCosts.filter(t=>t.id!==b),D(e,{syncOnly:["extraCosts"]}),ot("extraCosts",b).catch(t=>console.error("Error al borrar costo extra en Supabase:",t.message||t)),g()})});function o(i){const b=!i,t=c(""),p=document.createElement("div");p.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",p.innerHTML=`
      <div class="bg-white rounded-lg shadow-xl p-lg w-full max-w-lg">
        <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
          <span class="material-symbols-outlined text-primary">add_circle</span>
          <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">${b?"Agregar Ítem de Costo Extra":"Editar Ítem de Costo Extra"}</h3>
        </div>

        <div class="space-y-md">
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">ZONA DE TRANSPORTE</label>
            <select id="ce-m-zona" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white">
              <option value="">— Seleccionar zona —</option>
              ${t.map(x=>`<option value="${R(x.id)}" ${i&&i.zona_id===x.id?"selected":""}>${R(x.id)} — ${R(x.label)}</option>`).join("")}
            </select>
            <p class="text-[11px] text-secondary mt-xs">El costo se aplicará a <b>todas las rutas</b> que tengan asignada esta zona.</p>
          </div>
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO DE CAMIÓN</label>
            <select id="ce-m-ejes" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white">
              <option value="2" ${!i||Number(i.ejes)===2?"selected":""}>2 Ejes — 5 Ton y 10 Ton</option>
              <option value="3" ${i&&Number(i.ejes)===3?"selected":""}>3 Ejes — 15 Ton y 28 Ton</option>
            </select>
          </div>
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">ÍTEM DE COSTO</label>
            <input id="ce-m-item" list="ce-items-list" type="text" placeholder="Ej: BARCAZA, TRAVESÍA…"
              value="${R(i?i.item:"")}"
              class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md">
            <p class="text-[11px] text-secondary mt-xs">Puedes escribir cualquier etiqueta o elegir una sugerida.</p>
          </div>
          <div class="grid grid-cols-2 gap-md">
            <div>
              <label class="font-label-caps text-label-caps text-secondary block mb-xs">COSTO IDA (CLP)</label>
              <input id="ce-m-ida" type="number" min="0" step="1000"
                value="${i&&i.costo_ida||0}"
                class="w-full border border-[#CED4DA] p-sm font-data-mono text-data-mono">
            </div>
            <div>
              <label class="font-label-caps text-label-caps text-secondary block mb-xs">COSTO VUELTA (CLP)</label>
              <input id="ce-m-vuelta" type="number" min="0" step="1000"
                value="${i&&i.costo_vuelta||0}"
                class="w-full border border-[#CED4DA] p-sm font-data-mono text-data-mono">
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-sm mt-lg">
          <button id="ce-m-cancel" class="px-md py-sm rounded border border-outline text-secondary font-bold text-[12px] uppercase">Cancelar</button>
          <button id="ce-m-save" class="px-md py-sm rounded bg-primary text-white font-bold text-[12px] uppercase">Guardar</button>
        </div>
      </div>
    `,document.body.appendChild(p),p.querySelector("#ce-m-cancel").addEventListener("click",()=>p.remove()),p.querySelector("#ce-m-save").addEventListener("click",()=>{const x=p.querySelector("#ce-m-zona").value.trim(),u=Number(p.querySelector("#ce-m-ejes").value),w=p.querySelector("#ce-m-item").value.trim().toUpperCase(),v=Number(p.querySelector("#ce-m-ida").value)||0,j=Number(p.querySelector("#ce-m-vuelta").value)||0;if(!x){alert("Selecciona una zona de transporte.");return}if(!w){alert("Ingresa un ítem de costo (ej: BARCAZA).");return}const S=new Date().toISOString();b?e.extraCosts.push({id:`ce_${x}_${u}_${Date.now()}`,zona_id:x,ejes:u,item:w,costo_ida:v,costo_vuelta:j,activo:!0,created_at:S,updated_at:S}):Object.assign(i,{zona_id:x,ejes:u,item:w,costo_ida:v,costo_vuelta:j,updated_at:S}),D(e),p.remove(),g()})}}function He(a,e,s){return`<button class="tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary cursor-pointer whitespace-nowrap" data-sub="${a}">
    <span class="material-symbols-outlined text-[16px]">${e}</span> ${s}
  </button>`}const Ze={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"},xe=500;function Oe(a,e,s){return(a.routeTolls||[]).find(d=>d.route_id===e&&Number(d.ejes)===s)}function ze(a,e,s,d){return`<input type="number" step="any" class="${Ce}" data-toll-route="${a}" data-toll-ejes="${e}" data-toll-field="${s}" value="${d??0}">`}const Je=[{nombre:"COPSA",ruta:"Ruta 5 Norte",tramo:"Los Vilos – La Serena",region:"Coquimbo",tipo:"Autopista",activa:!0},{nombre:"COVICORVI",ruta:"Ruta 5 Norte",tramo:"La Serena – Vallenar",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Nuevo Camino",ruta:"Ruta 5 Norte",tramo:"Vallenar – Caldera",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Autopista del Itata",ruta:"Ruta 5 Sur",tramo:"Talca – Chillán",region:"Maule / Ñuble",tipo:"Autopista",activa:!0},{nombre:"Ruta del Maipo",ruta:"Ruta 5 Sur",tramo:"Chillán – Collipulli",region:"Ñuble / La Araucanía",tipo:"Autopista",activa:!0},{nombre:"COVISUR",ruta:"Ruta 5 Sur",tramo:"Collipulli – Temuco",region:"La Araucanía",tipo:"Autopista",activa:!0},{nombre:"Ruta de la Araucanía",ruta:"Ruta 5 Sur",tramo:"Temuco – Río Bueno",region:"La Araucanía / Los Ríos",tipo:"Autopista",activa:!0},{nombre:"Ruta de los Ríos",ruta:"Ruta 5 Sur",tramo:"Río Bueno – Puerto Montt",region:"Los Ríos / Los Lagos",tipo:"Autopista",activa:!0},{nombre:"Autopista Central",ruta:"Ruta 5 / Norte-Sur",tramo:"Autopista Urbana Norte-Sur",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Costanera Norte",ruta:"Ruta 78",tramo:"Costanera Norte expreso",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Vespucio Norte Express",ruta:"Américo Vespucio Norte",tramo:"Avenida Las Rejas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Américo Vespucio Sur Express",ruta:"Américo Vespucio Sur",tramo:"Lo Ovalle – Príncipe de Gales",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Autopista Vespucio Oriente",ruta:"Américo Vespucio Oriente",tramo:"Las Vizcachas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Túnel San Cristóbal",ruta:"Ruta Sin Número",tramo:"Providencia – Recoleta",region:"Región Metropolitana",tipo:"Túnel",activa:!0},{nombre:"Acceso Nororiente",ruta:"Ruta G-21",tramo:"Príncipe de Gales – Av. El Golf",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Rutas del Pacífico",ruta:"Ruta 68",tramo:"Santiago – Valparaíso / Viña",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Litoral Central",ruta:"Ruta 68",tramo:"Casablanca – Larapinta",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Autopista Los Libertadores",ruta:"Ruta 57 CH",tramo:"Santiago – Los Andes",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Túnel El Melón",ruta:"Ruta 60 CH",tramo:"Nogales – Calera (Túnel)",region:"Valparaíso",tipo:"Túnel",activa:!0},{nombre:"Autopista del Sol",ruta:"Ruta 78",tramo:"Santiago – San Antonio",region:"Región Metropolitana",tipo:"Autopista",activa:!0},{nombre:"Variante Melipilla",ruta:"Ruta 78",tramo:"Santiago – Melipilla",region:"Región Metropolitana",tipo:"Autopista",activa:!0}];function ca(a,e,s){s.concesionesVariacion=s.concesionesVariacion||{};const d=[...new Set(Je.map($=>$.region))];let r="",n="",l="",f={};function m($){return new Set((s.peajes||[]).filter(_=>_.concesionaria===$).map(_=>_.rutaId)).size}function c(){let $=Je.filter(h=>{if(r&&h.region!==r||n&&h.tipo!==n)return!1;if(l){const E=l.toLowerCase();if(!h.nombre.toLowerCase().includes(E)&&!h.tramo.toLowerCase().includes(E)&&!h.ruta.toLowerCase().includes(E))return!1}return!0});const _=[...new Set(Je.map(h=>h.tipo))],g=h=>h==="Urbana TAG"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">TAG</span>':h==="Túnel"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">TÚNEL</span>':'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">AUTOPISTA</span>',y=Object.keys(s.concesionesVariacion).some(h=>s.concesionesVariacion[h]);a.innerHTML=`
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
          ${y?`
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
              ${d.map(h=>`<option value="${R(h)}" ${r===h?"selected":""}>${R(h)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">TIPO</label>
            <select id="con-f-tipo" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-40">
              <option value="">Todos</option>
              ${_.map(h=>`<option value="${R(h)}" ${n===h?"selected":""}>${R(h)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">BUSCAR</label>
            <input id="con-f-buscar" type="text" placeholder="Nombre, ruta o tramo..."
              value="${R(l)}"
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
              ${$.length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>':$.map((h,E)=>{const C=s.concesionesVariacion[h.nombre]??"",N=m(h.nombre),o=C!==""&&Number(C)!==0;return`
                  <tr class="border-b border-outline-variant ${E%2===0?"":"bg-surface-container-lowest"}">
                    <td class="p-md font-bold text-on-surface">${R(h.nombre)}</td>
                    <td class="p-md font-data-mono text-data-mono text-secondary">${R(h.ruta)}</td>
                    <td class="p-md">${R(h.tramo)}</td>
                    <td class="p-md text-secondary">${R(h.region)}</td>
                    <td class="p-md">${g(h.tipo)}</td>
                    <td class="p-md text-right">
                      ${N>0?`<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-container-high text-secondary">${N}</span>`:'<span class="text-secondary">—</span>'}
                    </td>
                    <td class="p-md text-center">
                      <div class="flex items-center justify-center gap-xs">
                        <input
                          type="number" step="0.1" min="0" max="100"
                          placeholder="0.0"
                          value="${R(String(C))}"
                          data-nombre="${R(h.nombre)}"
                          class="con-var-input border border-[#CED4DA] p-xs font-data-mono text-data-mono bg-white w-20 text-right ${o?"border-amber-400 bg-amber-50":""}">
                        <span class="text-secondary font-bold">%</span>
                        ${o?`<span class="inline-flex px-1 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700">+${Number(C).toFixed(1)}%</span>`:""}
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
    `,a.querySelector("#con-f-region")?.addEventListener("change",h=>{r=h.target.value,c()}),a.querySelector("#con-f-tipo")?.addEventListener("change",h=>{n=h.target.value,c()}),a.querySelector("#con-f-buscar")?.addEventListener("input",h=>{const E=h.target.selectionStart;l=h.target.value,c();const C=a.querySelector("#con-f-buscar");C&&(C.focus(),C.setSelectionRange(E,E))}),a.querySelectorAll(".con-var-input").forEach(h=>{h.addEventListener("change",E=>{f[E.target.dataset.nombre]=E.target.value===""?null:Number(E.target.value)})}),a.querySelector("#con-guardar")?.addEventListener("click",()=>{a.querySelectorAll(".con-var-input").forEach(h=>{f[h.dataset.nombre]=h.value===""?null:Number(h.value)}),Object.entries(f).forEach(([h,E])=>{E===null||E===0?delete s.concesionesVariacion[h]:s.concesionesVariacion[h]=E}),f={},D(e),P("✓ Variaciones de concesiones guardadas"),c()})}c()}function da(a,e,s){oe(a,e,s)}function oe(a,e,s){const d=(e.routes||[]).filter(o=>o.activo&&o.clasificRuta==="Regional"&&(o.tipo||"").toUpperCase()==="COMUNA"),r=Z(e),n=r.map(o=>({id:o.grupo,nombre:o.nombre})),l=new Map((e.transportZones||[]).map(o=>[o.zona,o])),f=pe?(()=>{const o=r.find(i=>i.grupo===pe);return o?d.filter(i=>i.origen_grupo?i.origen_grupo===o.grupo:o.centroIds.includes(i.origenId)):d})():d,m=[...new Map(f.map(o=>{const i=l.get(o.id_zona_transporte);return i?{id:i.zona,label:i.denominacion||i.zona}:null}).filter(Boolean).map(o=>[o.id,o])).values()].sort((o,i)=>o.label.localeCompare(i.label));let c=[];if(d.forEach(o=>{[2,3].forEach(i=>{c.push({ruta:o,ejes:i,toll:Oe(e,o.id,i)})})}),Ee&&(c=c.filter(o=>o.ruta.id_zona_transporte===Ee)),pe){const o=r.find(i=>i.grupo===pe);o&&(c=c.filter(i=>i.ruta.origen_grupo?i.ruta.origen_grupo===o.grupo:o.centroIds.includes(i.ruta.origenId)))}const $=c,_=[...new Set($.map(o=>o.ruta.id))],g=$.filter(o=>!o.toll||!o.toll.calculado_en).length,y=$.filter(o=>o.toll&&o.toll.needs_review).length,h=_.length,E=$.length;re?c=c.filter(o=>o.toll&&o.toll.needs_review):te&&(c=c.filter(o=>!o.toll||!o.toll.calculado_en));const C=c.length,N=c.slice(0,xe);a.innerHTML=`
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
        <button id="pj-kpi-todas" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${!te&&!re?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Rutas Registradas</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${h}</p>
        </button>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${E}</p>
        </div>
        <button id="pj-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${te?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${g}</p>
        </button>
        <button id="pj-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${re?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${y>0?"text-primary":"text-on-surface"}">${y}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pj-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${m.map(o=>`<option value="${R(o.id)}" ${o.id===Ee?"selected":""}>${R(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pj-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${n.map(o=>`<option value="${R(o.id)}" ${o.id===pe?"selected":""}>${R(o.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary flex items-center gap-xs cursor-pointer">
            <input type="checkbox" id="pj-f-pend" ${te?"checked":""}> SOLO PENDIENTES / REVISIÓN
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
            ${N.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas que coincidan con los filtros.</td></tr>':N.map(({ruta:o,ejes:i,toll:b})=>{const t=r.find(j=>j.grupo===o.origen_grupo)||r.find(j=>j.centroIds.includes(o.origenId)),p=t?t.nombre:Se(e,o.origenId)||"",x=o.km!=null?o.km.toFixed(1)+" KM":"—";let u;return!b||!b.calculado_en?u='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':b.notFound||b.not_found?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':b.needs_review?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':u='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${b&&(b.notFound||b.not_found)?"border-b border-outline-variant bg-amber-50":b&&b.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${R(o.codigo||"")}</td>
                  <td class="p-md">${R(p)}</td>
                  <td class="p-md">${R(o.destino||"")}</td>
                  <td class="p-md">${Ze[i]}</td>
                  <td class="p-md w-32">
                    ${ze(o.id,i,"peaje_ida",b?b.peaje_ida:0)}
                    ${b&&(b.mainline_ida||b.ramp_ida||b.electronic_ida)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${b.mainline_ida?`<span title="Troncal">T:${O(b.mainline_ida)}</span> `:""}${b.ramp_ida?`<span title="Lateral">L:${O(b.ramp_ida)}</span> `:""}${b.electronic_ida?`<span title="TAG">E:${O(b.electronic_ida)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md w-32">
                    ${ze(o.id,i,"peaje_vuelta",b?b.peaje_vuelta:0)}
                    ${b&&(b.mainline_vuelta||b.ramp_vuelta||b.electronic_vuelta)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${b.mainline_vuelta?`<span title="Troncal">T:${O(b.mainline_vuelta)}</span> `:""}${b.ramp_vuelta?`<span title="Lateral">L:${O(b.ramp_vuelta)}</span> `:""}${b.electronic_vuelta?`<span title="TAG">E:${O(b.electronic_vuelta)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md text-right font-data-mono text-data-mono">${x}</td>
                  <td class="p-md text-center">${u}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${C>xe?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${xe} de ${C} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(o=>{o.addEventListener("change",i=>{const b=i.target.dataset.tollRoute,t=Number(i.target.dataset.tollEjes),p=i.target.dataset.tollField,x=i.target.value===""?0:Number(i.target.value);let u=Oe(e,b,t);u||(u={id:`tj_${b}_${t}`,route_id:b,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(u)),u[p]=x,u.needs_review=!1,u.updated_at=new Date().toISOString(),D(e)})}),document.getElementById("pj-f-comuna").addEventListener("change",o=>{Ee=o.target.value,oe(a,e,s)}),document.getElementById("pj-f-origen").addEventListener("change",o=>{pe=o.target.value,oe(a,e,s)}),document.getElementById("pj-f-pend").addEventListener("change",o=>{te=o.target.checked,oe(a,e,s)}),document.getElementById("pj-kpi-todas").addEventListener("click",()=>{te=!1,re=!1,Ee="",pe="",oe(a,e,s)}),document.getElementById("pj-kpi-pendientes").addEventListener("click",()=>{te=!te,te&&(re=!1),oe(a,e,s)}),document.getElementById("pj-kpi-revision").addEventListener("click",()=>{re=!re,re&&(te=!1),oe(a,e,s)}),document.getElementById("pj-export").addEventListener("click",()=>ua(e,c))}function he(a,e,s){const d=(e.routes||[]).filter(o=>o.activo&&o.clasificRuta==="Interregional"&&(o.tipo||"").toUpperCase()==="COMUNA"),r=Z(e),n=r.map(o=>({id:o.grupo,nombre:o.nombre})),l=new Map((e.transportZones||[]).map(o=>[o.zona,o])),f=fe?(()=>{const o=r.find(i=>i.grupo===fe);return o?d.filter(i=>i.origen_grupo?i.origen_grupo===o.grupo:o.centroIds.includes(i.origenId)):d})():d,m=[...new Map(f.map(o=>{const i=l.get(o.id_zona_transporte);return i?{id:i.zona,label:i.denominacion||i.zona}:null}).filter(Boolean).map(o=>[o.id,o])).values()].sort((o,i)=>o.label.localeCompare(i.label));let c=[];if(d.forEach(o=>{[2,3].forEach(i=>{c.push({ruta:o,ejes:i,toll:Oe(e,o.id,i)})})}),Pe&&(c=c.filter(o=>o.ruta.id_zona_transporte===Pe)),fe){const o=r.find(i=>i.grupo===fe);o&&(c=c.filter(i=>i.ruta.origen_grupo?i.ruta.origen_grupo===o.grupo:o.centroIds.includes(i.ruta.origenId)))}const $=c,_=[...new Set($.map(o=>o.ruta.id))],g=$.filter(o=>!o.toll||!o.toll.calculado_en).length,y=$.filter(o=>o.toll&&o.toll.needs_review).length,h=_.length,E=$.length;ge?c=c.filter(o=>o.toll&&o.toll.needs_review):ne&&(c=c.filter(o=>!o.toll||!o.toll.calculado_en));const C=c.length,N=c.slice(0,xe);a.innerHTML=`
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${h}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${E}</p>
        </div>
        <button id="pji-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ne?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${g}</p>
        </button>
        <button id="pji-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ge?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${y>0?"text-primary":"text-on-surface"}">${y}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pji-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${m.map(o=>`<option value="${R(o.id)}" ${o.id===Pe?"selected":""}>${R(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pji-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${n.map(o=>`<option value="${R(o.id)}" ${o.id===fe?"selected":""}>${R(o.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary flex items-center gap-xs cursor-pointer">
            <input type="checkbox" id="pji-f-pend" ${ne?"checked":""}> SOLO PENDIENTES / REVISIÓN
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
            ${N.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas interregionales que coincidan con los filtros.</td></tr>':N.map(({ruta:o,ejes:i,toll:b})=>{const t=r.find(j=>j.grupo===o.origen_grupo)||r.find(j=>j.centroIds.includes(o.origenId)),p=t?t.nombre:Se(e,o.origenId)||"",x=o.km!=null?o.km.toFixed(1)+" KM":"—";let u;return!b||!b.calculado_en?u='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':b.notFound||b.not_found?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':b.needs_review?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':u='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${b&&(b.notFound||b.not_found)?"border-b border-outline-variant bg-amber-50":b&&b.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${R(o.codigo||"")}</td>
                  <td class="p-md">${R(p)}</td>
                  <td class="p-md">${R(o.destino||"")}</td>
                  <td class="p-md">${Ze[i]}</td>
                  <td class="p-md w-32">${ze(o.id,i,"peaje_ida",b?b.peaje_ida:0)}</td>
                  <td class="p-md w-32">${ze(o.id,i,"peaje_vuelta",b?b.peaje_vuelta:0)}</td>
                  <td class="p-md text-right font-data-mono text-data-mono">${x}</td>
                  <td class="p-md text-center">${u}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${C>xe?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${xe} de ${C} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(o=>{o.addEventListener("change",i=>{const b=i.target.dataset.tollRoute,t=Number(i.target.dataset.tollEjes),p=i.target.dataset.tollField,x=i.target.value===""?0:Number(i.target.value);let u=Oe(e,b,t);if(u||(u={id:`tj_${b}_${t}`,route_id:b,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(u)),u[p]=x,p==="peaje_ida"){u.peaje_vuelta=x;const w=a.querySelector(`[data-toll-route="${b}"][data-toll-ejes="${t}"][data-toll-field="peaje_vuelta"]`);w&&(w.value=x)}u.needs_review=!1,u.updated_at=new Date().toISOString(),D(e)})}),document.getElementById("pji-f-comuna").addEventListener("change",o=>{Pe=o.target.value,he(a,e,s)}),document.getElementById("pji-f-origen").addEventListener("change",o=>{fe=o.target.value,he(a,e,s)}),document.getElementById("pji-f-pend").addEventListener("change",o=>{ne=o.target.checked,he(a,e,s)}),document.getElementById("pji-kpi-pendientes").addEventListener("click",()=>{ne=!ne,ne&&(ge=!1),he(a,e,s)}),document.getElementById("pji-kpi-revision").addEventListener("click",()=>{ge=!ge,ge&&(ne=!1),he(a,e,s)})}const pa={2:["5T","10T"],3:["15T","28T"]};function ua(a,e){const s=Z(a),d=["RUTA","ORIGEN","DESTINO","TIPO_CAMION","PEAJE_IDA","PEAJE_VUELTA"],r=[];for(const{ruta:n,ejes:l,toll:f}of e){const m=s.find(g=>g.grupo===n.origen_grupo)||s.find(g=>g.centroIds.includes(n.origenId)),c=m?m.nombre:Se(a,n.origenId)||"",$=f?Math.round(f.peaje_ida||0):0,_=f?Math.round(f.peaje_vuelta||0):0;for(const g of pa[l]||[Ze[l]])r.push([n.codigo,c,n.destino||"",g,$,_])}Te(`peajes_rutas_${Date.now()}.csv`,Ie(d,r)),P("Archivo CSV de peajes exportado")}function es(a){const e=a.routeTolls||[];if(e.length===0){P("No hay datos en cache de API para exportar.","info");return}const s=["ROUTE_ID","EJES","PEAJE_IDA","PEAJE_VUELTA","KM_IDA","KM_VUELTA","NEEDS_REVIEW","CALCULADO_EN"],d=e.map(r=>[r.route_id,r.ejes,Math.round(r.peaje_ida||0),Math.round(r.peaje_vuelta||0),r.km_ida!=null?r.km_ida:"",r.km_vuelta!=null?r.km_vuelta:"",r.needs_review?1:0,r.calculado_en||""]);Te(`route_tolls_cache_${Date.now()}.csv`,Ie(s,d)),P(`Cache API exportado: ${d.length} registros.`)}function ts(a,e){const s=new FileReader;s.onload=function(d){try{const r=new TextDecoder("utf-8").decode(d.target.result),n=Ke(r);if(n.length===0){P("El archivo CSV está vacío.","error");return}e.routeTolls=e.routeTolls||[];let l=0;n.forEach(f=>{const m=(J(f,"route_id","ROUTE_ID")||"").trim(),c=Number(J(f,"ejes","EJES"));if(!m||!c)return;let $=e.routeTolls.find(y=>y.route_id===m&&Number(y.ejes)===c);$||($={id:`tj_${m}_${c}`,route_id:m,ejes:c,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push($)),$.peaje_ida=Number(J(f,"peaje_ida","PEAJE_IDA"))||0,$.peaje_vuelta=Number(J(f,"peaje_vuelta","PEAJE_VUELTA"))||0;const _=Number(J(f,"km_ida","KM_IDA")),g=Number(J(f,"km_vuelta","KM_VUELTA"));isNaN(_)||($.km_ida=_),isNaN(g)||($.km_vuelta=g),$.needs_review=Number(J(f,"needs_review","NEEDS_REVIEW"))===1,$.calculado_en=J(f,"calculado_en","CALCULADO_EN")||new Date().toISOString(),$.updated_at=new Date().toISOString(),l++}),D(e,{syncOnly:["routeTolls"]}),P(`Cache API importado: ${l} registros actualizados/insertados.`)}catch(r){P("Error al importar cache: "+(r.message||r),"error")}},s.readAsArrayBuffer(a)}function yt(a){return new Promise(e=>setTimeout(e,a))}async function Et(a,e,s,d){const{data:r,error:n}=await Mt.functions.invoke("google-distance",{body:{originLat:a,originLng:e,destLat:s,destLng:d}});if(n)throw n;if(r&&r.error)throw new Error(r.error);return r}function ma(a,e,s,d,r){a.routeTolls=a.routeTolls||[];let n=a.routeTolls.find(f=>f.route_id===e&&Number(f.ejes)===s);n||(n={id:`tj_${e}_${s}`,route_id:e,ejes:s,peaje_ida:0,peaje_vuelta:0,needs_review:!1},a.routeTolls.push(n));const l=new Date().toISOString();return n.peaje_ida=Math.round(d||0),n.peaje_vuelta=Math.round(r||0),n.needs_review=!1,n.calculado_en=l,n.updated_at=l,n}function ba(a,e,s){const d=(a.transportZones||[]).find(c=>c.zona===s),r=a.routes||[],n=r.filter(c=>c.activo&&c.origenId===e&&c.id_zona_transporte===s);let l=[];if(d&&d.comuna){const c=(a.transportZones||[]).filter($=>$.tipo==="Sector"&&$.comuna===d.comuna&&$.zona!==s).map($=>$.zona);c.length&&(l=r.filter($=>$.activo&&$.origenId===e&&c.includes($.id_zona_transporte)))}const f=[...n,...l],m=new Set;return f.filter(c=>m.has(c.id)?!1:(m.add(c.id),!0))}function fa(a){const e=(J(a,"id_centro_origen","centro_origen","id_centro","centro")||"").toString().trim(),s=(J(a,"id_zona_transporte","zona_transporte","id_zona","zona")||"").toString().trim(),d=Number((J(a,"eje","ejes")||"").toString().trim()),r=Number(J(a,"peaje_ida","valor_peaje_ida","peajeida"))||0,n=Number(J(a,"peaje_vuelta","valor_peaje_vuelta","peajevuelta"))||0;return{centroId:e,zonaId:s,ejes:d,peajeIda:r,peajeVuelta:n}}function ga(a){const e=["id_centro_origen","centro_origen","id_zona_transporte","comuna","eje","peaje_ida","peaje_vuelta"],s=new Map;(a.routes||[]).filter(r=>r.activo&&r.origenId&&r.id_zona_transporte).forEach(r=>{const n=(a.transportZones||[]).find(f=>f.zona===r.id_zona_transporte);if(n&&n.tipo==="Sector")return;const l=`${r.origenId}__${r.id_zona_transporte}`;s.has(l)||s.set(l,{centroId:r.origenId,zonaId:r.id_zona_transporte,comuna:r.comuna||(n?n.comuna:"")||""})});const d=[];s.forEach(r=>{[2,3].forEach(n=>{d.push([r.centroId,Se(a,r.centroId)||"",r.zonaId,r.comuna,n,0,0])})}),Te(`plantilla_peajes_por_comuna_${Date.now()}.csv`,Ie(e,d)),P("Plantilla de carga masiva de peajes por comuna descargada")}function as(a,e,s){const d=document.createElement("div");d.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",d.innerHTML=`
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
    </div>`,document.body.appendChild(d);let r=[];d.querySelector("#pjc-cancel").addEventListener("click",()=>d.remove()),d.querySelector("#pjc-plantilla").addEventListener("click",()=>ga(e));function n(){const l=r.filter(c=>!c.error),f=l.reduce((c,$)=>c+$.rutas.length,0);d.querySelector("#pjc-preview").innerHTML=`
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
            ${r.map(c=>`<tr class="${c.error?"bg-red-50":""}">
              <td class="p-sm">${R(c.centroNombre)}</td>
              <td class="p-sm">${R(c.zonaNombre)} <span class="text-secondary">(${R(c.zonaId)})</span></td>
              <td class="p-sm text-center">${c.ejes||"—"}</td>
              <td class="p-sm text-right">${O(c.peajeIda)}</td>
              <td class="p-sm text-right">${O(c.peajeVuelta)}</td>
              <td class="p-sm text-center">${c.error?"—":c.rutas.length}</td>
              <td class="p-sm">${c.error?`<span class="text-red-700">${R(c.error)}</span>`:'<span class="text-green-700">OK</span>'}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="text-[11px] text-secondary mt-sm">${l.length} de ${r.length} fila(s) válida(s) · ${f} registro(s) (ruta × eje) serán actualizados.</p>
    `;const m=d.querySelector("#pjc-importar");l.length>0?(m.disabled=!1,m.classList.remove("opacity-50","cursor-not-allowed")):(m.disabled=!0,m.classList.add("opacity-50","cursor-not-allowed"))}d.querySelector("#pjc-file").addEventListener("change",l=>{const f=l.target.files[0];if(!f)return;const m=new FileReader;m.onload=c=>{const $=c.target.result;let _=new TextDecoder("utf-8").decode($);_.includes("�")&&(_=new TextDecoder("windows-1252").decode($)),r=Ke(_).map(y=>{const{centroId:h,zonaId:E,ejes:C,peajeIda:N,peajeVuelta:o}=fa(y),i=(e.logisticsCentres||[]).find(x=>x.id===h),b=(e.transportZones||[]).find(x=>x.zona===E);let t="";!h||!i?t="Centro origen no encontrado":!E||!b?t="Zona de transporte no encontrada":C!==2&&C!==3&&(t="Eje inválido (debe ser 2 o 3)");const p=t?[]:ba(e,h,E);return!t&&p.length===0&&(t="Sin rutas activas para este centro y comuna"),{centroId:h,zonaId:E,ejes:C,peajeIda:N,peajeVuelta:o,rutas:p,error:t,centroNombre:i?i.nombre:h||"—",zonaNombre:b?b.comuna||b.denominacion||E:E||"—"}}),n()},m.readAsArrayBuffer(f)}),d.querySelector("#pjc-importar").addEventListener("click",()=>{const l=r.filter(m=>!m.error);if(l.length===0)return;let f=0;l.forEach(m=>{m.rutas.forEach(c=>{ma(e,c.id,m.ejes,m.peajeIda,m.peajeVuelta),f++})}),D(e,{syncOnly:["routeTolls"]}),d.remove(),P(`Carga masiva de peajes por comuna aplicada: ${f} registro(s) actualizado(s) en ${l.length} fila(s).`),oe(a,e,s)})}function xa(a){const e=document.createElement("div");return e.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center",e.innerHTML=`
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
    </div>`,document.body.appendChild(e),{cancelBtn:e.querySelector("#ptj-cancel"),update(s,d,r){e.querySelector("#ptj-status").textContent=r,e.querySelector("#ptj-count").textContent=`${s} / ${d}`,e.querySelector("#ptj-bar").style.width=`${d>0?Math.round(s/d*100):0}%`},close(){e.remove()}}}async function ss(a,e,s,d){if(!d||d.length===0){P("No hay rutas para calcular KM","error");return}const r=d.filter(g=>!(e.routeTolls||[]).find(h=>h.route_id===g.id&&h.km_ida!=null)),n=r.filter(g=>g.lat!=null&&g.lon!=null),l=r.length-n.length,f=d.length-r.length;if(n.length===0){const g=f===d.length?"Todas las rutas seleccionadas ya tienen KM calculado (cache).":"No hay rutas con coordenadas para calcular KM.";P(g,"info");return}const m=f>0?`
${f} ruta(s) ya tienen KM y serán omitidas (cache).`:"",c=l>0?`
${l} ruta(s) sin coordenadas serán omitidas.`:"";if(!await Ne(`Se calcularán KMs (vía Google Distance Matrix) para ${n.length} ruta(s).${m}${c}

¿Continuar?`))return;const $=xa(n.length);let _=!1;$.cancelBtn.addEventListener("click",()=>{_=!0}),e.routeTolls=e.routeTolls||[];for(let g=0;g<n.length&&!_;g++){const y=n[g],E=(y.origen_grupo?(e.logisticsCentres||[]).find(C=>C.origen_grupo===y.origen_grupo&&C.lat!=null):null)||(e.logisticsCentres||[]).find(C=>C.id===y.origenId);if($.update(g,n.length,`${y.codigo} — ${y.destino||""}`),!E||E.lat==null||E.lon==null){console.warn("Centro sin coordenadas para KM:",E?.id,E?.nombre);continue}try{const C=await Et(E.lat,E.lon,y.lat,y.lon);await yt(300);const N=await Et(y.lat,y.lon,E.lat,E.lon);await yt(300),[2,3].forEach(o=>{let i=e.routeTolls.find(b=>b.route_id===y.id&&Number(b.ejes)===o);i||(i={id:`tj_${y.id}_${o}`,route_id:y.id,ejes:o,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(i)),i.km_ida=C?C.distanceKm:null,i.km_vuelta=N?N.distanceKm:null,i.updated_at=new Date().toISOString()})}catch(C){console.error("Error calculando KM para",y.codigo,C)}(g+1)%10===0&&D(e,{syncOnly:["routeTolls"]})}$.update(n.length,n.length,_?"Cancelado":"Finalizado"),D(e,{syncOnly:["routeTolls"]}),$.close(),P(_?"Cálculo de KM cancelado (avance guardado)":"Cálculo de KM finalizado"),oe(a,e,s)}function Xe(a,e,s){const d=e.routes;a.innerHTML=`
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
            ${d.map(r=>`<option value="${r.id}">${r.codigo} — ${r.destino}</option>`).join("")}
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
          ${(s.peajes||[]).length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">No hay peajes registrados.</td></tr>':s.peajes.map(r=>{const n=d.find(l=>l.id===r.rutaId);return`<tr class="border-b border-outline-variant">
                <td class="p-md">${n?`${n.codigo} — ${n.destino}`:"(ruta eliminada)"}</td>
                <td class="p-md font-data-mono text-data-mono">${r.ejes}</td>
                <td class="p-md">${r.concesionaria}</td>
                <td class="p-md">${r.plazaPeaje}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${O(r.valorPeaje)}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${O(r.valorPeaje)}</td>
                <td class="p-md text-center">
                  <button class="pj-del text-secondary hover:text-primary" data-id="${r.id}" title="Eliminar">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>
  `,document.getElementById("pj-form").addEventListener("submit",r=>{r.preventDefault(),s.peajes=s.peajes||[],s.peajes.push({id:"pj"+Date.now(),rutaId:document.getElementById("pj-ruta").value,ejes:Number(document.getElementById("pj-ejes").value),concesionaria:document.getElementById("pj-conc").value.trim(),plazaPeaje:document.getElementById("pj-plaza").value.trim(),valorPeaje:Number(document.getElementById("pj-valor").value)||0}),D(e),P("Peaje agregado correctamente"),Xe(a,e,s)}),document.querySelectorAll(".pj-del").forEach(r=>{r.addEventListener("click",()=>{s.peajes=s.peajes.filter(n=>n.id!==r.dataset.id),D(e),Xe(a,e,s)})}),document.getElementById("pj-csv").addEventListener("change",r=>{const n=r.target.files[0];n&&Ge(n,l=>{let f=0;s.peajes=s.peajes||[],l.forEach(m=>{const c=(m.Id_Ruta||"").trim(),$=e.routes.find(_=>_.codigo.toLowerCase()===c.toLowerCase()||_.id===c);$&&(s.peajes.push({id:"pj"+Date.now()+Math.random().toString(16).slice(2),rutaId:$.id,ejes:Number(m.Ejes)||2,concesionaria:m.Concesionaria||"",plazaPeaje:m.Plaza_Peaje||"",valorPeaje:Number(m.Valor_Peaje)||0}),f++)}),D(e),P(`${f} peajes cargados desde CSV`),Xe(a,e,s)})})}function os(a,e,s){return`<input type="number" step="any" class="${Ce}" data-truck-id="${a}" data-truck-field="${e}" value="${s??0}">`}function ha(a,e,s){const d=new Set([e,s]),r=a.filter(c=>d.has(c.ruta?.origen_grupo)),n=a.filter(c=>!d.has(c.ruta?.origen_grupo)),l=["km","item1_peajes","combIda","combVuelta","item3_soapKm","item4_seguroKm","item5_mantKm","item6_neumKm","item7_gpsKm","item8_choferBaseDiario","item9_varChofer","costoVuelta","item10_costoRutaTotal","item11_costoKmFinal","factorRuta"],f=new Map;r.forEach(c=>{const $=`${c.ruta.id_zona_transporte||c.ruta.destino||c.ruta.codigo}__${c.capKg||""}`;f.has($)||f.set($,[]),f.get($).push(c)});const m=[...f.values()].map(c=>{if(c.length===1)return c[0];const $=c[0],_=y=>c.reduce((h,E)=>h+(Number(E[y])||0),0)/c.length,g={...$};return l.forEach(y=>{g[y]=_(y)}),g.ruta={...$.ruta,origen_grupo:e,codigo:c.map(y=>y.ruta.codigo).join("/"),destino:$.ruta.destino,_allCodigos:c.map(y=>y.ruta.codigo),_allIds:c.map(y=>y.ruta.id).filter(Boolean)},g._merged=!0,g});return[...n,...m]}function De(a){const e=ae(a).historico||[];if(!e.length)return null;const s=(a.routes||[]).filter(_=>_.activo),d=Z(a),r=["1001","1002","1003"],n=["1005"],l=d.find(_=>_.centroIds.some(g=>r.includes(String(g)))),f=d.find(_=>_.centroIds.some(g=>n.includes(String(g)))),m=!1,c=new Map;s.forEach(_=>{_.id&&c.set(String(_.id).toUpperCase(),_),_.codigo&&c.set(String(_.codigo).toUpperCase(),_)});const $={};return d.forEach(_=>{if(m&&f&&_.grupo===f.grupo)return;const g=m&&l&&_.grupo===l.grupo?[l,f]:[_],y=new Set(g.map(p=>p.grupo)),h=new Set(g.flatMap(p=>(p.centroIds||[]).map(String))),E=s.filter(p=>(p.tipo||"").toLowerCase()!=="comuna"||p.clasificRuta!=="Regional"?!1:p.origen_grupo?y.has(p.origen_grupo):h.has(String(p.origenId))),C=new Set;E.forEach(p=>{p.id&&C.add(String(p.id).toUpperCase()),p.codigo&&C.add(String(p.codigo).toUpperCase())});const N=new Map((a.transportZones||[]).map(p=>[p.zona,p])),o=new Map;E.forEach(p=>{const x=(p.comuna||p.destino||"").trim().toLowerCase();x&&!o.has(x)&&o.set(x,p.id_zona_transporte||(p.destino||"").trim().toUpperCase())});const i=new Map;if(e.forEach(p=>{const x=String(p.idRuta).toUpperCase();let u=c.get(x),w;if(u&&C.has(x))w=u.id_zona_transporte||(u.destino||"").trim().toUpperCase()||p.idRuta;else if(u&&(u.tipo||"").toLowerCase()==="sector"){const S=(N.get(u.id_zona_transporte)?.comuna||"").trim().toLowerCase(),L=S?o.get(S):null;if(!L)return;w=L,u=E.find(A=>(A.id_zona_transporte||(A.destino||"").trim().toUpperCase())===L)||u}else return;i.has(w)||i.set(w,{ton:0,rutas:new Map});const v=i.get(w);v.ton+=p.ton,v.rutas.has(u.id)||v.rutas.set(u.id,u)}),m&&g.length>1){const p=new Map;for(const[x,u]of i.entries()){const w=([...u.rutas.values()][0]?.destino||"").trim().toUpperCase();w&&(p.has(w)||p.set(w,[]),p.get(w).push(x))}for(const x of p.values()){if(x.length<=1)continue;const u=x[0],w=i.get(u);for(const v of x.slice(1)){const j=i.get(v);w.ton+=j.ton,j.rutas.forEach((S,L)=>{w.rutas.has(L)||w.rutas.set(L,S)}),i.delete(v)}}}let b=0,t=0;for(const p of i.values()){const x=[...p.rutas.values()][0];["ISLA","EXTREMA"].includes((x?.caracteristica||"").toUpperCase())?t+=p.ton:b+=p.ton}for(const p of i.values()){const x=[...p.rutas.values()][0],w=["ISLA","EXTREMA"].includes((x?.caracteristica||"").toUpperCase())?t:b,v=w>0?Math.round(p.ton/w*1e4)/100:0,j={pct:v,peso:v/100};p.rutas.forEach(S=>{S.id&&($[S.id]=j),S.codigo&&($[S.codigo]=j)})}}),$}async function va(a,e){const s=ae(a);if(!s.historico?.length){const m=await ve();m?.length&&(s.historico=m)}const d=De(a);if(!d||!Object.keys(d).length)return!1;const r=e.participacionRutas||{},n=Object.keys(d),l=Object.keys(r);return n.length===l.length&&n.every(m=>r[m]&&Math.abs(Number(r[m].pct)-d[m].pct)<.005)?!1:(e.participacionRutas=d,dt("editar")&&D(a,{syncOnly:["tariffConfig"]}),Ve(a,e,""),!0)}async function ya(a,e){if(!ae(a).historico?.length){const r=await ve();r?.length&&(ae(a).historico=r)}const s=De(a);s&&Object.keys(s).length>0&&(e.participacionRutas=s,D(a,{syncOnly:["tariffConfig"]}));const d=Ve(a,e,"");P(`Ponderados actualizados — ${d.size} tipo(s) de camión`)}let Qe={};function Ve(a,e,s=""){const d=Z(a),r=s?d.filter(o=>o.grupo===s):d,n=rt(a,e),l=e.participacionRutas||{},f=Object.keys(l).length>0?l:De(a)||{},m=new Set;let c=!1;const $=["SANTIAGO","SAN BERNARDO"],_=d.find(o=>o.grupo==="SANTIAGO"),g=d.find(o=>o.grupo==="SAN BERNARDO");function y(o){const i=o.filter(x=>(x.ruta.caracteristica||"NORMAL").toUpperCase()==="NORMAL"),b=o.filter(x=>(x.ruta.caracteristica||"NORMAL").toUpperCase()!=="NORMAL");function t(x){let u=0;const w=x.reduce((v,j)=>{const S=f[j.ruta.id]||f[j.ruta.codigo]||(j.ruta._allCodigos||[]).reduce((A,z)=>A||f[z],null)||(j.ruta._allIds||[]).reduce((A,z)=>A||f[z],null),L=Number(S?.pct)||0;return u+=L,v+(j.item11_costoKmFinal||0)*L},0);return u>0?w/u:0}function p(x){return x.length?x.reduce((u,w)=>u+(w.item11_costoKmFinal||0),0)/x.length:0}return{pondNorm:Math.round(t(i))||Math.round(p(i)),promNorm:Math.round(p(i)),pondEsp:Math.round(t(b))||Math.round(p(b)),promEsp:Math.round(p(b)),hasEsp:b.length>0,hasItems:o.length>0}}const h=o=>(o.ruta.tipo||"").toUpperCase()==="COMUNA"&&o.ruta.clasificRuta==="Regional",E=(o,i)=>n.filter(b=>b.ruta.origen_grupo===o&&b.capKg===i&&h(b)),C=o=>{const i=o.filter(b=>Number(b)>0);return i.length?Math.round(i.reduce((b,t)=>b+t,0)/i.length):0};Qe={};const N=new Set(r.map(o=>o.grupo==="SAN BERNARDO"&&_?"SANTIAGO":o.grupo));return d.filter(o=>N.has(o.grupo)).forEach(o=>{if(o.grupo==="SAN BERNARDO"&&_)return;const i=o.grupo==="SANTIAGO"&&!!g;(a.truckTypes||[]).filter(t=>t.Id_centro===o.repId).forEach(t=>{const p=Ae(t.type),x=[{grupo:o.grupo,items:E(o.grupo,p)}];i&&x.push({grupo:g.grupo,items:E(g.grupo,p)});const u=x.filter(S=>S.items.length>0);if(!u.length)return;m.add(t.id);const w=u.map(S=>({grupo:S.grupo,...y(S.items)})),v=w.filter(S=>S.hasEsp),j={pondNorm:C(w.map(S=>S.pondNorm)),promNorm:C(w.map(S=>S.promNorm)),pondEsp:C(v.map(S=>S.pondEsp)),promEsp:C(v.map(S=>S.promEsp)),hasEsp:v.length>0};i&&(Qe[t.id]=Object.fromEntries(w.map(S=>[S.grupo,{norm:S.pondNorm,esp:S.hasEsp?S.pondEsp:0}]))),t.ratePerKmPond!==j.pondNorm&&(t.ratePerKmPond=j.pondNorm,c=!0),t.ratePerKmProm!==j.promNorm&&(t.ratePerKmProm=j.promNorm,c=!0),t.ratePerKm!==j.pondNorm&&(t.ratePerKm=j.pondNorm,c=!0),j.hasEsp&&(t.ratePerKmExtrPond!==j.pondEsp&&(t.ratePerKmExtrPond=j.pondEsp,c=!0),t.ratePerKmExtrProm!==j.promEsp&&(t.ratePerKmExtrProm=j.promEsp,c=!0),t.ratePerKmExtrema!==j.pondEsp&&(t.ratePerKmExtrema=j.pondEsp,c=!0)),(t.rateAjustNorm===void 0||t.rateAjustNorm===null)&&(t.rateAjustNorm=j.pondNorm,c=!0),j.hasEsp&&(t.rateAjustEsp===void 0||t.rateAjustEsp===null)&&(t.rateAjustEsp=j.pondEsp,c=!0)})}),c&&D(a,{syncOnly:["truckTypes"]}),m}const I={centro:"all",draft:{},guardando:!1,refrescado:!1,reajuste:null},Ea=["Kmbase","baseKM","baseRate","rateAjustNorm","rateAjustEsp"],$t=a=>["ISLA","EXTREMA"].includes(String(a.caracteristica||"").toUpperCase());function We(a,e){const s=I.draft[a.id];return s&&e in s?s[e]:e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function ue(a,e){return e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function Ye(a){const e=[];return Object.entries(I.draft).forEach(([s,d])=>{const r=(a.truckTypes||[]).find(n=>n.id===s);r&&Object.entries(d).forEach(([n,l])=>{Number(l)!==Number(ue(r,n))&&e.push({t:r,c:n,v:l})})}),e}function rs(a){return _e(a)}function ns(a,e,s=null){const d=[];return _e(a).forEach(r=>{s&&!s.has(r.grupo)||(a.truckTypes||[]).filter(n=>n.Id_centro===r.repId).sort((n,l)=>Ae(n.type)-Ae(l.type)).forEach(n=>{["baseKM"].forEach(l=>{const f=Number(ue(n,l))||0;f>0&&d.push({grupo:r.grupo,nombreTabla:r.nombreTabla,t:n,campo:l,actual:f,nuevo:Math.round(f*e)})})})}),d}function is(a,e,s){e.forEach(d=>{d.nuevo!==Number(ue(d.t,d.campo))&&((I.draft[d.t.id]=I.draft[d.t.id]||{})[d.campo]=d.nuevo)}),I.centro="all",I.refrescado=!1,I.reajuste={...s,propuesto_at:new Date().toISOString()}}function _e(a){const e=Z(a),s=e.find(r=>r.grupo==="SANTIAGO"),d=e.find(r=>r.grupo==="SAN BERNARDO");return e.filter(r=>!(s&&d&&r.grupo==="SAN BERNARDO")).map(r=>({...r,gruposCalc:r.grupo==="SANTIAGO"&&d?["SANTIAGO","SAN BERNARDO"]:[r.grupo],nombreTabla:r.grupo==="SANTIAGO"&&d?"Santiago + San Bernardo":r.nombre,ids:r.grupo==="SANTIAGO"&&d?[...r.centroIds,...d.centroIds]:r.centroIds}))}function et(a,e,s){const d=new Set(e.variables?.troncalesRoutes||[]);return(a.routes||[]).filter(r=>r.activo&&r.clasificRuta==="Regional"&&!d.has(r.codigo)&&s.includes(r.origen_grupo))}function Ct(a,e){if(!Ye(a).length)return"";const d=new Set(e.variables?.troncalesRoutes||[]),r={},n={};return _e(a).forEach(l=>{const f=(a.truckTypes||[]).filter(c=>c.Id_centro===l.repId);if(!f.some(c=>I.draft[c.id]))return;const m=et(a,e,l.gruposCalc);f.forEach(c=>{const $={...c};Ea.forEach(_=>{I.draft[c.id]&&_ in I.draft[c.id]&&($[_]=I.draft[c.id][_])}),m.forEach(_=>{const g=_.codigo+"||"+c.type;r[g]=it(a,e,_,c,d),n[g]=it(a,e,_,$,d)})})}),Zt(r,n,"ZCAP regionales")}function $a(a,e,s){let d=0;return _e(a).forEach(r=>{if(s?!s.has(r.grupo):I.centro!=="all"&&I.centro!==r.grupo)return;const n=et(a,e,r.gruposCalc).filter(l=>(l.tipo||"").toUpperCase()==="COMUNA"&&Number(l.km)>0);n.length&&(a.truckTypes||[]).filter(l=>l.Id_centro===r.repId).forEach(l=>{const f=Ae(l.type);if(!f||!Ue(l))return;const m=We(l,"Kmbase"),c=We(l,"baseRate"),$=n.map(u=>({x:Math.max(0,Number(u.km)-m),y:Lt(a,e,u,f).zcap||0,e:$t(u)})).filter(u=>u.y>0),_=$.filter(u=>!u.e),g=$.filter(u=>u.e);if(!_.length)return;const y=u=>u.reduce((w,v)=>w+v,0)/(u.length||1),h=Number(l.ratePerKmPond)||0;let E,C;const N=y(_.map(u=>u.x)),o=y(_.map(u=>u.y)),i=_.reduce((u,w)=>u+(w.x-N)**2,0);if(_.length>=2&&i>0?(E=_.reduce((u,w)=>u+(w.x-N)*(w.y-o),0)/i,C=o-E*N):(E=h,C=y(_.map(u=>u.y-u.x*E))),C<c||E<0){C=c;const u=_.reduce((w,v)=>w+v.x*v.x,0);E=u>0?_.reduce((w,v)=>w+v.x*(v.y-c),0)/u:h}let b=0;if(g.length){const u=g.reduce((w,v)=>w+v.x*v.x,0);b=u>0?g.reduce((w,v)=>w+v.x*(v.y-C),0)/u:E,b<=0&&(b=E)}const t=u=>C+u.x*(u.e&&b?b:E),p=y($.map(u=>u.y))-y($.map(t));if(C+p>=c)C+=p;else{const u=y($.map(t)),w=u-C?(y($.map(v=>v.y))-C)/(u-C):1;E*=w,b*=w}if(!(E>0)||!isFinite(E)||!isFinite(C))return;b>0||(b=E);const x={baseKM:Math.max(0,Math.round((C-c)/100)*100),rateAjustNorm:Math.round(E)};g.length&&(x.rateAjustEsp=Math.round(b)),Object.entries(x).forEach(([u,w])=>{Number(w)!==Number(ue(l,u))?((I.draft[l.id]=I.draft[l.id]||{})[u]=w,d++):I.draft[l.id]&&delete I.draft[l.id][u]})})}),d}function _t(a,e,s){const d=Ve(e,s),r=dt("editar"),n=_e(e);Jt(s),aa();const l=Qt(()=>{if(!a.isConnected){l();return}mt(a,f)});if(bt()===void 0&&Xt().catch(g=>console.warn("Tarifa vigente:",g.message||g)),!document.getElementById("tc-flag-css")){const g=document.createElement("style");g.id="tc-flag-css",g.textContent=".tc-flags{display:flex;gap:4px;flex-wrap:nowrap}.tc-flag{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:2px 6px;border-radius:10px;background:#eef0f2;color:#5c5f61;cursor:pointer;white-space:nowrap}.tc-flag.is-on{background:#dbeafe;color:#1e3a8a}.tc-flag input{margin:0;width:12px;height:12px}",document.head.appendChild(g)}function f(){const g=Ye(e),y=I.centro==="all"?n:n.filter(h=>h.grupo===I.centro);a.innerHTML=`<div class="sv-view">
      ${Gt(g.length,Ct(e,s),I.guardando)}
      ${Wt(e,r)}
      ${I.reajuste&&g.length?`<div class="vt-note is-info"><span class="material-symbols-outlined">percent</span><span>Propuesta de <b>reajuste polinómico ${I.reajuste.reajuste>=0?"+":""}${X(I.reajuste.reajuste*100,2)}%</b> (factor ${X(I.reajuste.factor,4)} · ${B(I.reajuste.base)} → ${B(I.reajuste.corte)}) en ${B((I.reajuste.grupos||[]).join(", "))}. Revisa el impacto y guarda para aplicarla; al guardar queda en el historial del reajuste.</span></div>`:""}
      <div class="sv-vhead">
        <div style="min-width:0"><h1 class="sv-h1">Tarifas por Camión</h1>
          <div class="sv-desc">Tarifas km por centro. Definen el ZCAP de las rutas regionales.</div></div>
        <div class="sv-actions">${r?`<button class="sv-btn-p" data-chip id="tt-refresh" title="Propone b, f y g ajustados al Motor de Costos (queda como cambio sin guardar)">
          <span class="material-symbols-outlined">${I.refrescado?"check":"refresh"}</span>${I.refrescado?"Tarifas refrescadas":"Refrescar tarifas"}</button>`:""}</div>
      </div>
      ${Ft("transporte","camiones")}
      <div class="sv-filters"><div class="sv-frow"><span class="sv-flbl">Centro origen</span>
        <button class="sv-chip ${I.centro==="all"?"is-on":""}" data-chip data-tccentro="all">Todos</button>
        ${n.map(h=>`<button class="sv-chip ${I.centro===h.grupo?"is-on":""}" data-chip data-tccentro="${B(h.grupo)}">${B(h.nombreTabla)}</button>`).join("")}
      </div></div>
      ${y.map(h=>m(h)).join("")}
    </div>`,$()}function m(g){const y=et(e,s,g.gruposCalc),h=y.some($t),E=y.map(v=>Number(v.km)||0).filter(v=>v>0),C=(e.truckTypes||[]).filter(v=>v.Id_centro===g.repId).sort((v,j)=>Re(v)-Re(j)),N=(v,j)=>{const S=Qe[v.id];if(!S||g.gruposCalc.length<2)return"";const L=S.SANTIAGO?.[j],A=S["SAN BERNARDO"]?.[j];return`<div class="sv-sub" style="font-size:10.5px;color:#5c5f61">Stgo ${L>0?be(L):"—"} · SB ${A>0?be(A):"—"}</div>`},o=bt(),i=v=>o&&o.data?(o.data.truckTypes||[]).find(j=>j.id===v):null,b=(v,j,S)=>{if(!o)return"";const L=i(v.id);if(!L)return'<div class="vt-was">nuevo vs vigente</div>';const A=ft(L,j);return A===ft(v,j)?"":`<div class="vt-was" title="Tarifa vigente del ${Me(o.fijada_at)}">vigente ${S==="km"?X(A)+" km":be(A)}</div>`},t=(v,j,S,L)=>{const A=We(v,j);if(lt(v)){const z=ct(e,v),F=z?z.comp[j]:0,q=Number(A)>0;return ut(`${v.id}|${j}`,q?A:"",{changed:Number(A)!==Number(ue(v,j)),unit:S,w:L,disabled:!r,placeholder:X(F),label:`${v.type} ${j}`})+(q?`<div class="vt-was" title="Valor manual; vacío = interpolado">interp. ${S==="km"?X(F)+" km":be(F)}</div>`:"")}return ut(`${v.id}|${j}`,A,{changed:Number(A)!==Number(ue(v,j)),unit:S,w:L,disabled:!r,label:`${v.type} ${j}`})+b(v,j,S)},p=(v,j,S,L,A=!1)=>{const z=j==="consolidado"&&ye(v)?v.consolidado===!0:v[j]!==!1;return`<label class="tc-flag ${z?"is-on":""}" title="${B(L)}${A?" (siempre activo)":""}"><input type="checkbox" data-tcflag="${B(v.id)}|${j}" ${z?"checked":""} ${!r||A?"disabled":""}>${S}</label>`},x=v=>`<div class="tc-flags">${p(v,"uso_despacho","Desp.","Despacho a clientes")}${p(v,"uso_retiro","Ret.","Retiros (fábrica / cliente)")}${p(v,"consolidado","Cons.",ye(v)?"Consolidable: entra al $/kg y define la tarifa mínima del centro":"Consolidado ($/kg)")}${p(v,"express","Expr.","Express / exclusivo",ye(v))}</div>`,u=ea(e,g.repId),w=["Tipo camión","Cap.","a. KM base","b. Costo base","c. T. base KM","d. Normal pond."].concat(h?["e. Esp. pond."]:[]).concat([`${h?"f":"e"}. Ajust. normal`]).concat(h?["g. Ajust. especial"]:[]).concat(["Uso"]);return`<div class="sv-card">
      <div class="tf-tabletitle"><h3>${B(g.nombreTabla)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${B(g.ids.join(", "))}</span></h3>
        <small>${X(y.length)} rutas regionales${E.length?` · KM entre ${X(Math.min(...E))} y ${X(Math.max(...E))}`:""}${h?" · con rutas especiales (isla / extrema)":""}</small>
        ${u.at?`<span class="vt-upd" title="Última actualización de las tarifas de este centro"><span class="material-symbols-outlined">update</span> Actualizado ${Me(u.at)} · ${B(ta(u.by))}</span>`:""}
        ${r&&C.length?`<button class="sv-btn" data-chip data-tcnuevo="${B(g.repId)}" style="margin-left:auto" title="Agrega un camión a la flota del centro: 2–3 t (chico, tarifa propia) o capacidad intermedia (tarifa interpolada entre los camiones vecinos)"><span class="material-symbols-outlined">add</span>Agregar camión</button>`:""}</div>
      <div style="overflow:auto"><table class="sv-table" style="min-width:${h?1060:860}px">
        <thead><tr>${w.map((v,j)=>`<th class="${j?"r":""}">${B(v)}</th>`).join("")}</tr></thead>
        <tbody>${C.length?C.map(v=>{const j=v.ratePerKmPond||0,S=v.ratePerKmExtrPond||0,L=ye(v),A=lt(v),z=A?ct(e,v):null,F=A?`<td class="r sv-muted" ${h?'colspan="2"':""}>${z?`Interpolado ${B((z.lo?.type||"—").replace("Camión ",""))} → ${B((z.hi?.type||"—").replace("Camión ",""))} (${X(z.f*100)}%)`:"Sin camiones vecinos"}</td>`:L?`<td class="r sv-muted" ${h?'colspan="2"':""}>Sin motor · tarifa manual</td>`:`<td class="r" style="color:#1e3a8a">${d.has(v.id)?be(j)+"/km"+N(v,"norm"):'<span class="sv-muted">Sin rutas</span>'}</td>
            ${h?`<td class="r" style="color:#713f12">${S>0?be(S)+"/km"+N(v,"esp"):"—"}</td>`:""}`,q=o&&v.updated_at&&v.updated_at>o.fijada_at;return`<tr style="cursor:default"><td class="sv-b" style="white-space:nowrap">${B(v.type)}${!Ue(v)&&r?` <button class="tf-actbtn" data-chip data-tcdel="${B(v.id)}" title="Quitar este camión de la flota del centro"><span class="material-symbols-outlined">delete</span></button>`:""}
              <div class="sv-sub" style="font-weight:600;color:${A?"#1e3a8a":L?"#713f12":"#5c5f61"}">${B(Pt(v))}</div>
              ${v.updated_at?`<div class="sv-sub" style="font-weight:500;${q?"color:#c2410c":""}" title="Actualizado por ${B(v.updated_by||"—")}">act. ${Me(v.updated_at,!1)}</div>`:""}</td>
            <td class="r">${X(Re(v))} kg</td>
            <td class="r">${t(v,"Kmbase","km","96px")}</td>
            <td class="r">${t(v,"baseKM","CLP","130px")}</td>
            <td class="r">${t(v,"baseRate","CLP","120px")}</td>
            ${F}
            <td class="r">${t(v,"rateAjustNorm","$/km","116px")}</td>
            ${h?`<td class="r">${t(v,"rateAjustEsp","$/km","116px")}</td>`:""}
            <td>${x(v)}</td></tr>`}).join(""):`<tr class="sv-empty"><td colspan="${w.length}">Sin tipos de camión para este centro.
          ${r?`<button class="sv-btn" data-chip data-tcadd="${B(g.grupo)}" style="margin-left:8px"><span class="material-symbols-outlined">add</span>Agregar tipos</button>`:""}</td></tr>`}</tbody>
      </table></div>
      <div class="sv-tfoot"><span>ZCAP tarifa = b + c + máx(0, KM − a) × tarifa ajustada · camiones proporcionales: cada valor se interpola por capacidad entre los camiones vecinos (vacío = interpolado)</span><span>${g.gruposCalc.length>1?"Ponderado = promedio simple de Santiago y San Bernardo (cada uno ponderado por su densidad logística)":"Ponderado por las toneladas de cada ruta"}</span></div>
    </div>`}const c=Ut(()=>mt(a,f),250);function $(){qt(a),Yt(a,e,f),a.querySelectorAll("[data-tccentro]").forEach(g=>g.addEventListener("click",()=>{I.centro=g.dataset.tccentro,f()})),Kt(a,(g,y)=>{const[h,E]=g.split("|"),C=(e.truckTypes||[]).find(N=>N.id===h);C&&(I.draft[h]=I.draft[h]||{},Number(y)===Number(ue(C,E))?delete I.draft[h][E]:I.draft[h][E]=y,Object.keys(I.draft[h]).length||delete I.draft[h],I.refrescado=!1,c())}),Ht(a,()=>{I.draft={},I.refrescado=!1,I.reajuste=null,f()},_),a.querySelector("#tt-refresh")?.addEventListener("click",()=>{const g=document.getElementById("tt-ref-ov");g&&g.remove();const y=document.createElement("div");y.id="tt-ref-ov",y.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const h=I.centro==="all"?new Set:new Set([I.centro]);y.innerHTML=`<div style="background:var(--surface,#fff);color:inherit;border-radius:10px;max-width:420px;width:100%;padding:20px;box-shadow:0 10px 40px rgba(0,0,0,.3);max-height:90vh;overflow:auto">
        <h3 style="margin:0 0 4px;font-size:16px;font-weight:700">Refrescar tarifas</h3>
        <p style="margin:0 0 12px;font-size:12px;opacity:.75">Elige las sucursales a ajustar al Motor de Costos. Queda como cambio sin guardar; las demás no se tocan.</p>
        <label style="display:flex;gap:8px;align-items:center;font-weight:600;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(128,128,128,.3);margin-bottom:6px"><input type="checkbox" id="tt-ref-all"> Todas</label>
        ${n.map(C=>`<label style="display:flex;gap:8px;align-items:center;font-size:13px;padding:3px 0"><input type="checkbox" class="tt-ref-c" value="${B(C.grupo)}" ${h.has(C.grupo)?"checked":""}> ${B(C.nombreTabla)}</label>`).join("")}
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px">
          <button class="sv-btn" id="tt-ref-no">Cancelar</button>
          <button class="sv-btn-p" id="tt-ref-ok">Refrescar</button></div></div>`,document.body.appendChild(y);const E=()=>[...y.querySelectorAll(".tt-ref-c")];y.querySelector("#tt-ref-all").addEventListener("change",C=>E().forEach(N=>{N.checked=C.target.checked})),y.querySelector("#tt-ref-no").addEventListener("click",()=>y.remove()),y.addEventListener("click",C=>{C.target===y&&y.remove()}),y.querySelector("#tt-ref-ok").addEventListener("click",()=>{const C=new Set(E().filter(o=>o.checked).map(o=>o.value));if(!C.size){P("Elige al menos una sucursal.","error");return}y.remove(),I.reajuste=null;const N=$a(e,s,C);I.refrescado=!0,f(),P(N?`Propuesta ajustada al Motor de Costos en ${C.size} sucursal(es): ${N} valor(es) cambian. Revisa el impacto y guarda para aplicarla.`:"Las sucursales elegidas ya están ajustadas al Motor de Costos.","success")})}),a.querySelectorAll("[data-tcnuevo]").forEach(g=>g.addEventListener("click",async()=>{const y=g.dataset.tcnuevo,h=(e.truckTypes||[]).filter(b=>b.Id_centro===y),E=window.prompt(`Capacidad del camión en toneladas (2 a 28).
2–3 t = camión chico con tarifa propia · capacidades intermedias (4, 6, 7, 8, 12, 20…) = tarifa interpolada entre los camiones vecinos.`,"");if(E==null)return;const C=Number(String(E).replace(",","."));if(!(C>=2&&C<=28)||Math.round(C)!==C){P("Ingresa una capacidad entera entre 2 y 28 t.","error");return}const N=C*1e3;if(h.some(b=>Re(b)===N)){P(`El centro ya tiene un camión de ${C} t.`,"error");return}const o=C<=3?"chico":kt.includes(N)?"base":"proporcional";if(o==="chico"&&h.some(b=>ye(b))){P("El centro ya tiene un camión chico (2–3 t): una sola tarifa para ambos.","error");return}try{await Le(e)}catch(b){console.warn("Tarifa vigente:",b.message||b)}const i=o==="proporcional"?{Kmbase:null,baseKM:null,baseRate:null,rateAjustNorm:null,rateAjustEsp:null,ratePerKm:null}:{Kmbase:0,baseKM:0,baseRate:0,rateAjustNorm:o==="chico"?0:null,ratePerKm:0};e.truckTypes=e.truckTypes||[],e.truckTypes.push({id:`${y}-${C}`,Id_centro:y,type:`Camión ${C} Ton`,capacityTons:`Hasta ${C} Tons`,...i,capacidad_kg:N,metodo_tarifa:o,activo:!0,uso_despacho:!0,uso_retiro:!0,consolidado:o!=="chico",express:!0,camion_sap:String(C),updated_by:qe(),updated_at:new Date().toISOString()}),D(e,{syncOnly:["truckTypes"]}),P(o==="proporcional"?`Camión ${C} Ton agregado: su tarifa se interpola entre los camiones vecinos. Puedes fijar un valor manual en cualquier columna.`:o==="chico"?`Camión ${C} Ton (chico) agregado: ingresa KM base, costo base y tarifa km, y guarda.`:`Camión ${C} Ton agregado.`,"success"),f()})),a.querySelectorAll("[data-tcdel]").forEach(g=>g.addEventListener("click",async()=>{const y=g.dataset.tcdel,h=(e.truckTypes||[]).find(E=>E.id===y);if(!(!h||Ue(h))&&await Ne(`¿Quitar el ${h.type} de la flota de este centro?

Sale de Tarifas Rutas, Tarifas Clientes ($/Kg, Min/Max, Express), Retiro Retorno, la carga SAP y el Cotizador.`,{aceptar:"Quitar"}))try{try{await Le(e)}catch(E){console.warn("Tarifa vigente:",E.message||E)}await ot("truckTypes",y),e.truckTypes=(e.truckTypes||[]).filter(E=>E.id!==y),delete I.draft[y],P(`${h.type} quitado de la flota.`,"success"),f()}catch(E){P("No se pudo quitar: "+(E.message||E),"error")}})),a.querySelectorAll("[data-tcflag]").forEach(g=>g.addEventListener("change",()=>{const[y,h]=g.dataset.tcflag.split("|"),E=(e.truckTypes||[]).find(C=>C.id===y);E&&(E[h]=g.checked,E.updated_by=qe(),E.updated_at=new Date().toISOString(),D(e,{syncOnly:["truckTypes"]}),f())})),a.querySelectorAll("[data-tcadd]").forEach(g=>g.addEventListener("click",()=>{const y=Z(e).find(C=>C.grupo===g.dataset.tcadd),h=y&&(e.logisticsCentres||[]).find(C=>C.id===y.repId);if(!h)return;const E=Rt([h],Nt);e.truckTypes=e.truckTypes||[],e.truckTypes.push(...E),D(e,{syncOnly:["truckTypes"]}),P(`${E.length} tipo(s) de camión agregados para ${y.nombre}`),f()}))}async function _(){const g=Ye(e);if(!g.length||I.guardando)return;const y=new Set(g.map(t=>t.t.id)).size,h=[...new Set(g.map(t=>t.t.Id_centro))],E=Ct(e,s),C=I.reajuste?` Incluye el reajuste polinómico de ${I.reajuste.reajuste>=0?"+":""}${X(I.reajuste.reajuste*100,2)}% (${I.reajuste.base} → ${I.reajuste.corte}).`:"";if(!await Ne(`Actualizar tarifas de transportistas

Cambian ${g.length} ${g.length===1?"valor":"valores"} de ${y} ${y===1?"camión":"camiones"} (centros ${h.join(", ")}).${E?" "+E+".":""}${C}

El ajuste se aplica de inmediato a Tarifas Rutas (ZCAP), Tarifas Clientes ($/Kg, Min/Max, Express), Retiro Retorno, EbemaClick y el Cotizador. Queda registrada la fecha de actualización y la variación contra la tarifa vigente en Variación Tarifa.`,{aceptar:"Actualizar tarifas",icono:"warning"}))return;I.guardando=!0;try{await Le(e)}catch(t){console.warn("Tarifa vigente:",t.message||t),P("Aviso: no se pudo registrar la tarifa vigente previa ("+(t.message||t)+"). Los cambios se guardan igual.","error")}const o=qe(),i=new Date().toISOString();g.forEach(({t,c:p,v:x})=>{t[p]=Number(x)||0,t.updated_by=o,t.updated_at=i});const b=["truckTypes"];if(I.reajuste){const t=s.reajuste=s.reajuste||{};t.historial=t.historial||[],t.historial.push({...I.reajuste,aplicado_at:i,aplicado_by:o,valores:g.length}),t.base=I.reajuste.corte,I.reajuste=null,b.push("tariffConfig")}I.draft={},I.refrescado=!1,I.guardando=!1,D(e,{syncOnly:b}),P(`Tarifas actualizadas el ${Me(i)} (${g.length} ${g.length===1?"valor":"valores"}). Revisa el impacto por centro en Variación Tarifa.`,"success"),f()}f()}const Ca="https://humhokvdowfqicjopbhf.supabase.co/functions/v1/cne-diesel-price";function wt(){return new Date().toISOString().slice(0,10)}function _a(a){return!a||!a.precioLitro?'<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>':a.fuente==="cne"?`<span class="inline-flex flex-col items-center px-2 py-1 rounded bg-blue-100 text-blue-800 font-label-caps text-[10px] leading-tight">
      <span class="flex items-center gap-xs"><span class="material-symbols-outlined text-[12px]">cloud_done</span> API CNE</span>${a.cneRegion?`<br><span class="font-normal text-[10px] opacity-75">${a.cneRegion} ${a.cneMes||""}/${a.cneAnio||""}</span>`:""}
    </span>`:`<span class="inline-flex items-center gap-xs px-2 py-1 rounded bg-surface-container text-secondary font-label-caps text-[10px]">
    <span class="material-symbols-outlined text-[12px]">edit</span> Manual
  </span>`}function tt(a,e,s){const d=Z(e),r=new Date;a.innerHTML=`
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
            ${d.map(n=>{const l=s.combustibles[n.repId]||{};let f='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>';if(l.fecha){const _=Math.floor((r-new Date(l.fecha))/864e5);f=_>21?`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">warning</span> ${_}D SIN ACTUALIZAR</span>`:`<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">VIGENTE (${_}D)</span>`}const m=n.centros.length>1?`<br><span class="text-secondary text-[11px]">${n.centros.map(_=>_.nombre).join(", ")}</span>`:"",c=Number(l.ivaPct)||0,$=c>0?Math.round(Number(l.precioLitro||0)/(1+c/100)):Number(l.precioLitro||0);return`<tr class="border-b border-outline-variant" data-repid="${n.repId}">
                <td class="p-md font-bold">${n.nombre}${m}</td>
                <td class="p-md w-40">${U(`combustibles.${n.repId}.precioLitro`,l.precioLitro,'data-combustible-repid="'+n.repId+'" data-combustible-field="precio"')}</td>
                <td class="p-md w-28">${U(`combustibles.${n.repId}.ivaPct`,l.ivaPct??19,'data-combustible-repid="'+n.repId+'" data-combustible-field="iva"')}</td>
                <td class="p-md w-36 text-right font-data-mono text-data-mono font-bold text-primary">${$.toLocaleString("es-CL")}</td>
                <td class="p-md w-44">${gt(`combustibles.${n.repId}.fecha`,l.fecha,`data-combustible-repid="${n.repId}" data-combustible-field="fecha"`)}</td>
                <td class="p-md text-center">${f}</td>
                <td class="p-md text-center">${_a(l)}</td>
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
            ${de.map(n=>{const l=s.rendimientos[n]||{};return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${(n/1e3).toLocaleString("es-CL")}.000 kg</td>
                <td class="p-md w-32">${U(`rendimientos.${n}.cargado`,l.cargado)}</td>
                <td class="p-md w-32">${U(`rendimientos.${n}.vacio`,l.vacio)}</td>
                <td class="p-md text-center font-data-mono text-data-mono">${s.ejes[n]}</td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,a.querySelectorAll("[data-combustible-repid]").forEach(n=>{n.addEventListener("change",()=>{const l=n.dataset.combustibleRepid,f=n.dataset.combustibleField;if(l){if(s.combustibles[l]||(s.combustibles[l]={}),f==="precio"){const m=String(n.value).replace(/\./g,"").replace(",","."),c=m===""?0:Number(m);s.combustibles[l].precioLitro=isNaN(c)?0:c,s.combustibles[l].fuente="manual";const $=wt();s.combustibles[l].fecha=$,delete s.combustibles[l].cneRegion,delete s.combustibles[l].cneMes,delete s.combustibles[l].cneAnio}else if(f==="iva"){const m=Number(n.value);s.combustibles[l].ivaPct=!m||isNaN(m)||m<=0?19:m}else f==="fecha"&&(s.combustibles[l].fecha=n.value,s.combustibles[l].fuente="manual");n.dataset.handled="1",D(e),tt(a,e,s)}})}),document.getElementById("cne-update-btn")?.addEventListener("click",async()=>{const n=document.getElementById("cne-update-btn"),l=document.getElementById("cne-status");n.disabled=!0,n.innerHTML='<span class="material-symbols-outlined text-[16px] animate-spin">sync</span> Consultando CNE…',l.className="mb-md text-[12px] px-md py-sm rounded border bg-blue-50 border-blue-200 text-blue-800",l.textContent="Conectando con API CNE…",l.classList.remove("hidden");try{const m=await(await fetch(Ca)).json();if(!m.success)throw new Error(m.error||"Error desconocido en Edge Function");const c=m.data,$=wt();let _=0;d.forEach(g=>{const y=String(g.grupo).toUpperCase(),h=c[y];h&&(s.combustibles[g.repId]||(s.combustibles[g.repId]={}),s.combustibles[g.repId].precioLitro=h.precio,s.combustibles[g.repId].fecha=$,s.combustibles[g.repId].fuente="cne",s.combustibles[g.repId].cneRegion=h.region,s.combustibles[g.repId].cneMes=h.mes,s.combustibles[g.repId].cneAnio=h.anio,s.combustibles[g.repId].ivaPct||(s.combustibles[g.repId].ivaPct=19),_++)}),D(e),l.className="mb-md text-[12px] px-md py-sm rounded border bg-green-50 border-green-200 text-green-800",l.textContent=`✓ ${_} centros actualizados — precio CNE Diésel más reciente. Fecha de actualización: ${$}.`,tt(a,e,s)}catch(f){l.className="mb-md text-[12px] px-md py-sm rounded border bg-red-50 border-red-200 text-red-800",l.textContent=`Error: ${f.message}`,n.disabled=!1,n.innerHTML='<span class="material-symbols-outlined text-[16px]">cloud_download</span> Actualizar desde CNE'}})}function jt(a,e,s){const d=Z(e),r=Number(s.variables.valorUF)||0;s.soapTransversal||(s.soapTransversal={}),a.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <div class="flex items-center justify-between gap-sm mb-md border-b border-outline-variant pb-sm">
        <div class="flex items-center gap-sm">
          <span class="material-symbols-outlined text-primary">shield</span>
          <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Seguro de Carga (Colectivo Corporativo)</h2>
        </div>
        <div class="flex items-center gap-sm">
          <label class="font-label-caps text-label-caps text-secondary text-[11px]">Valor UF:</label>
          <input id="seg-uf-live" type="number" min="0" step="1" value="${r}" data-path="variables.valorUF"
            class="border border-[#CED4DA] p-xs font-data-mono text-data-mono w-28 text-right">
        </div>
      </div>
      <p class="text-[12px] text-secondary mb-md">Valor base mensual en UF por centro. Se convierte a CLP usando el Valor UF indexado. UF actual: <b id="seg-uf-display">${O(r)}</b></p>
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
            ${d.map(n=>{const l=Number(s.seguros[n.repId])||0,f=n.centros.length>1?`<br><span class="text-secondary text-[11px]">${n.centros.map(m=>m.nombre).join(", ")}</span>`:"";return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${n.nombre}${f}</td>
                <td class="p-md w-32">${U(`seguros.${n.repId}`,l)}</td>
                <td class="p-md text-right font-data-mono text-data-mono seg-clp-cell" data-uf="${l}">${O(l*r)}</td>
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
            ${de.map(n=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${n/1e3}.000 kg</td>
                <td class="p-md w-40">${U(`soapTransversal.${n}`,s.soapTransversal[n]||0)}</td>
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
              ${d.map(n=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${n.nombre}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${de.map(n=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${n/1e3}.000 kg</td>
                ${d.map(l=>{const f=`${l.repId}|${n}`,m=s.permisosSoap[f]||{};return`<td class="p-sm w-32">${U(`permisosSoap.${f}.permiso`,m.permiso)}</td>`}).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,document.getElementById("seg-uf-live").addEventListener("input",n=>{const l=Number(n.target.value)||0;document.getElementById("seg-uf-display").textContent=O(l),a.querySelectorAll(".seg-clp-cell").forEach(f=>{const m=Number(f.dataset.uf)||0;f.textContent=O(m*l)})}),document.getElementById("seg-uf-live").addEventListener("change",n=>{s.variables.valorUF=Number(n.target.value)||0,D(e)}),a.querySelectorAll('[data-path^="seguros."]').forEach(n=>{n.addEventListener("change",()=>{const l=Number(document.getElementById("seg-uf-live").value)||0;a.querySelectorAll(".seg-clp-cell").forEach((f,m)=>{const c=d[m];if(!c)return;const $=Number(s.seguros[c.repId])||0;f.dataset.uf=$,f.textContent=O($*l)})})}),document.getElementById("ps-csv").addEventListener("change",n=>{const l=n.target.files[0];l&&Ge(l,f=>{let m=0;f.forEach(c=>{const $=e.logisticsCentres.find(y=>y.id===(c.Centro_SAP||"").trim()),_=ht(c.Tipo_Camion_Kg);if(!$||!de.includes(_))return;const g=`${st(e,$.id)}|${_}`;s.permisosSoap[g]=s.permisosSoap[g]||{},s.permisosSoap[g].permiso=Number(c.Permiso_Circulacion)||0,m++}),D(e),P(`${m} registros de Permiso de Circulación actualizados`),jt(a,e,s)})})}function wa(a,e,s){let d=ae(e).historico||[];const r=new Set,n=(e.routes||[]).filter(t=>t.activo),l=Z(e),f=new Map((e.transportZones||[]).map(t=>[t.zona,t])),m=new Map;n.forEach(t=>{t.id&&m.set(String(t.id).toUpperCase(),t),t.codigo&&m.set(String(t.codigo).toUpperCase(),t)});const c=["1001","1002","1003"],$=["1005"],_=l.find(t=>t.centroIds.some(p=>c.includes(String(p)))),g=l.find(t=>t.centroIds.some(p=>$.includes(String(p)))),y=[_?.grupo,g?.grupo].filter(Boolean),h=!!(_&&g&&_.grupo!==g.grupo),E=t=>(t||"").toLowerCase().replace(/región\s+(de\s+la\s+|de\s+los\s+|de\s+|del\s+)?/i,"").replace(/región/i,"").replace(/metro\w*/i,"metropolitana").trim();function C(t,p){if(!t||p.size===0)return!0;const x=E(t);return[...p].some(u=>x.includes(u)||u.includes(x))}function N(t,p=null){const x=new Set(t),u=t.flatMap(T=>(l.find(M=>M.grupo===T)?.centroIds||[]).map(String));h&&u.some(T=>[...c,...$].includes(T))&&y.forEach(T=>x.add(T));const w=new Set;[...x].forEach(T=>{(l.find(M=>M.grupo===T)?.centroIds||[]).forEach(M=>w.add(String(M)))});const v=n.filter(T=>(T.tipo||"").toLowerCase()!=="comuna"||T.clasificRuta!=="Regional"?!1:T.origen_grupo?x.has(T.origen_grupo):w.has(String(T.origenId))),j=new Set;v.forEach(T=>{T.id&&j.add(String(T.id).toUpperCase()),T.codigo&&j.add(String(T.codigo).toUpperCase())});const S=new Map((e.transportZones||[]).map(T=>[T.zona,T])),L=new Map;v.forEach(T=>{const k=(T.comuna||T.destino||"").trim().toLowerCase();k&&!L.has(k)&&L.set(k,T.id_zona_transporte||(T.destino||"").trim().toUpperCase())});const A=new Map;d.forEach(T=>{const k=String(T.idRuta).toUpperCase();let M=m.get(k),H;if(M&&j.has(k))H=M.id_zona_transporte||(M.destino||"").trim().toUpperCase()||T.idRuta;else if(M&&(M.tipo||"").toLowerCase()==="sector"){const je=(S.get(M.id_zona_transporte)?.comuna||"").trim().toLowerCase(),ee=je?L.get(je):null;if(!ee)return;H=ee,M=v.find(ce=>(ce.id_zona_transporte||(ce.destino||"").trim().toUpperCase())===ee)||M}else return;A.has(H)||A.set(H,{ton:0,clientes:new Set,obras:new Set,rutasByGrupo:{}});const V=A.get(H);V.ton+=T.ton,T.idCliente&&T.idCliente!=="-"&&V.clientes.add(T.idCliente),T.idObra&&T.idObra!=="-"&&V.obras.add(T.idObra);const Y=M.origen_grupo||`_id_${M.origenId}`;V.rutasByGrupo[Y]||(V.rutasByGrupo[Y]=M)});const z=new Map;if(h&&_&&g&&x.has(_.grupo)&&x.has(g.grupo)){const T=new Map;for(const[k,M]of A.entries()){const V=(Object.values(M.rutasByGrupo)[0]?.destino||"").trim().toUpperCase();V&&(T.has(V)||T.set(V,[]),T.get(V).push(k))}for(const k of T.values()){if(k.length<=1)continue;const M=k.find(V=>Object.keys(A.get(V).rutasByGrupo).includes(_.grupo))||k[0],H=A.get(M);for(const V of k){if(V===M)continue;const Y=A.get(V);H.ton+=Y.ton,Y.clientes.forEach(me=>H.clientes.add(me)),Y.obras.forEach(me=>H.obras.add(me)),Object.assign(H.rutasByGrupo,Y.rutasByGrupo),z.set(V,M),A.delete(V)}}}let F=0,q=0;for(const T of A.values()){const k=Object.values(T.rutasByGrupo)[0];["ISLA","EXTREMA"].includes((k?.caracteristica||"").toUpperCase())?q+=T.ton:F+=T.ton}let le=v;if(p){const T=l.find(M=>M.grupo===p),k=new Set((T?.centroIds||[]).map(String));le=v.filter(M=>M.origen_grupo?M.origen_grupo===p:k.has(String(M.origenId)))}const we=new Map;return le.forEach(T=>{const k=T.id_zona_transporte||(T.destino||"").trim().toUpperCase()||T.codigo,M=z.get(k)||k;we.has(M)||we.set(M,T)}),[...we.entries()].map(([T,k])=>{const M=A.get(T),H=M?.ton||0;let V=k.codigo||"";if(M?.rutasByGrupo&&p){const ee=l.find(Be=>Be.grupo===p),ce=new Set((ee?.centroIds||[]).map(String)),at=Object.entries(M.rutasByGrupo).find(([Be,At])=>Be===p||ce.has(String(At?.origenId)));at&&(V=at[1]?.codigo||V)}const Y=M?Object.values(M.rutasByGrupo):[k],me=[...new Set(Y.map(ee=>ee.id).filter(Boolean))],je=[...new Set(Y.map(ee=>ee.codigo).filter(Boolean))];return{rutaId:k.id||T,rutaCodigo:V,_allRutaIds:me,_allRutaCodigos:je,ruta:k,clientes:M?.clientes.size||0,obras:M?.obras.size||0,toneladas:H,peso:(()=>{const ce=["ISLA","EXTREMA"].includes((k.caracteristica||"").toUpperCase())?q:F;return ce>0?H/ce:0})(),zonaTransporte:k.id_zona_transporte||"",caracteristica:k.caracteristica||"NORMAL"}}).sort((T,k)=>k.toneladas-T.toneladas||(T.ruta?.destino||"").localeCompare(k.ruta?.destino||"","es"))}const o=50;function i(t,p,x=!1){const u=t.replace(/[^a-z0-9]/gi,"_");if(!p.length)return`
      <div class="bg-surface-container-lowest border border-outline-variant p-md mb-md shadow-sm">
        <h3 class="font-body-lg font-bold text-on-surface mb-xs">${R(t)}</h3>
        <p class="text-secondary text-[12px]">Sin rutas Regional+COMUNA con zona registrada en el histórico.</p>
      </div>`;const w=p.reduce((A,z)=>A+z.toneladas,0),v=x?p:p.slice(0,o),j=!x&&p.length>o,S=p.filter(A=>A.toneladas>0).length;function L(A,z){const F=Math.min(100,A.toneladas/(p[0].toneladas||1)*100),q=(A.caracteristica||"").toUpperCase(),T=["ISLA","EXTREMA"].includes(q)?'<span class="ml-xs inline-flex px-1 py-0.5 rounded text-[9px] font-bold '+(q==="ISLA"?"bg-blue-100 text-blue-700":"bg-orange-100 text-orange-700")+'">'+q+"</span>":"";return`<tr class="border-b border-outline-variant">
        <td class="p-sm text-right text-secondary font-data-mono text-[11px]">${z+1}</td>
        <td class="p-sm font-data-mono text-[11px] text-primary font-bold">${R(A.rutaCodigo)}</td>
        <td class="p-sm">
          ${R(A.ruta?.destino||"")}
          ${T}
        </td>
        <td class="p-sm text-secondary text-[11px]">${R(A.zonaTransporte)}</td>
        <td class="p-sm text-right">${A.clientes}</td>
        <td class="p-sm text-right">${A.obras}</td>
        <td class="p-sm text-right font-data-mono text-[11px]">${A.toneladas.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
        <td class="p-sm text-right font-bold font-data-mono text-[11px]">${(A.peso*100).toFixed(2)}%</td>
        <td class="p-sm">
          ${A.toneladas>0?`<div class="w-20 h-2 bg-surface-container-high rounded-full overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:${F}%"></div></div>`:""}
        </td>
      </tr>`}return`
      <div class="border-2 border-outline-variant shadow-sm mb-xl rounded overflow-hidden" id="part-tabla-${u}">
        <div class="flex items-center justify-between px-lg pt-md pb-sm border-b-2 border-primary bg-surface-container-high">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary text-[20px]">route</span>
            <h3 class="font-headline-sm font-bold text-on-surface">${R(t)}</h3>
          </div>
          <div class="flex items-center gap-md">
            <span class="font-data-mono text-[11px] text-secondary">${S} rutas con histórico · ${w.toLocaleString("es-CL",{maximumFractionDigits:1})} ton · ${p.length} total</span>
            <button class="part-guardar-centro border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-xs rounded flex items-center gap-xs text-[11px] uppercase transition-colors" data-grupo="${R(t)}">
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
              ${v.map((A,z)=>L(A,z)).join("")}
            </tbody>
            <tfoot>
              <tr class="bg-surface-container-high border-t-2 border-outline-variant font-bold">
                <td colspan="6" class="p-sm text-right">Total histórico</td>
                <td class="p-sm text-right font-data-mono text-[11px]">${w.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
                <td class="p-sm text-right font-data-mono text-[11px]">100%</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
        ${j?`
        <div class="px-lg py-sm flex items-center gap-sm border-t border-outline-variant bg-surface-container-lowest">
          <span class="text-[11px] text-secondary">Mostrando ${o} de ${p.length} rutas (${p.length-o} sin histórico ocultas)</span>
          <button class="part-ver-todas ml-auto border border-outline-variant text-secondary hover:bg-surface-container-high px-md py-xs rounded text-[11px] uppercase" data-uid="${u}" data-nombre="${R(t)}">
            Ver todas (${p.length})
          </button>
        </div>`:""}
      </div>`}function b(){const t=d.length>0,p=[],x=new Set;l.forEach(u=>{x.has(u.grupo)||(h&&y.includes(u.grupo)?(y.forEach(w=>{const v=l.find(j=>j.grupo===w);p.push({nombre:v?.nombre||w,grupos:y,filtroGrupo:w})}),y.forEach(w=>x.add(w))):(p.push({nombre:u.nombre||u.grupo,grupos:[u.grupo]}),x.add(u.grupo)))}),console.log("[PART] gruposMostrar:",p.map(u=>u.nombre),"| hasHist:",t,"| histLen:",d.length),t&&p.forEach(u=>{const w=N(u.grupos,u.filtroGrupo||null);console.log("[PART] TABLA",u.nombre,"| filtroGrupo:",u.filtroGrupo,"| resultados:",w.length,"| primeraRuta:",w[0]?.rutaCodigo)}),a.innerHTML=`
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
        <div class="flex items-center justify-between flex-wrap gap-sm">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary">donut_large</span>
            <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Participación Rutas</h2>
            ${t?`<span class="text-[11px] text-secondary font-data-mono">${d.length.toLocaleString("es-CL")} registros · Histórico 6M</span>`:""}
          </div>
          <button id="part-sync-hist" class="border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase transition-colors">
            <span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico
          </button>
        </div>
      </div>
      ${t?p.map(u=>i(u.nombre,N(u.grupos,u.filtroGrupo||null),r.has(u.nombre))).join(""):`
      <div class="bg-amber-50 border border-amber-200 text-amber-800 text-[12px] p-md rounded">
        Sin datos históricos. Presione <b>Actualizar Histórico</b> (fuente FLETE 360, 6 meses móviles).
      </div>`}
    `,document.getElementById("part-sync-hist")?.addEventListener("click",async()=>{const u=document.getElementById("part-sync-hist");u&&(u.disabled=!0,u.textContent="Cargando...");try{const w=await ve(!0);w&&w.length>0?(d=w,ae(e).historico=w,P(`✓ Histórico actualizado: ${w.length} registros.`),b()):(P("No hay datos en caché. Cargue el CSV en Tarifas Clientes → Histórico.","error"),u&&(u.disabled=!1,u.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico'))}catch(w){P("Error: "+w.message,"error"),u&&(u.disabled=!1,u.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico')}}),a.querySelectorAll(".part-ver-todas").forEach(u=>{u.addEventListener("click",()=>{r.add(u.dataset.nombre),b()})}),a.querySelectorAll(".part-guardar-centro").forEach(u=>{u.addEventListener("click",()=>{const w=u.dataset.grupo,v=p.find(S=>S.nombre===w);if(!v)return;const j=N(v.grupos);if(!j.length){P("Sin datos para guardar.","error");return}try{s.participacionRutas=s.participacionRutas||{},j.forEach(S=>{const L={pct:Math.round(S.peso*1e4)/100,peso:S.peso,cluster:S.peso>=.3?1:S.peso>=.1?2:3,caracteristica:S.caracteristica};s.participacionRutas[S.rutaId]=L,s.participacionRutas[S.rutaCodigo]=L,(S._allRutaIds||[]).forEach(A=>{A&&(s.participacionRutas[A]=L)}),(S._allRutaCodigos||[]).forEach(A=>{A&&(s.participacionRutas[A]=L)})}),D(e),P(`✓ Participación guardada: ${j.length} rutas de ${w}.`)}catch(S){P("Error: "+S.message,"error")}})})}d.length===0?(a.innerHTML='<div class="flex items-center gap-sm text-secondary p-lg"><span class="material-symbols-outlined animate-spin">refresh</span> Cargando histórico...</div>',ve().then(t=>{t&&t.length>0&&(d=t,ae(e).historico=t),b()}).catch(()=>b())):b()}function St(a,e,s){const d=e.logisticsCentres,r=Z(e),n=s.variables,l=new Date;let f="";if(n.fechaUF){const m=Math.floor((l-new Date(n.fechaUF))/864e5);m>30&&(f=`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> ${m} DÍAS SIN ACTUALIZAR</span>`)}else f='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> SIN FECHA</span>';a.innerHTML=`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-lg mb-lg">
      <!-- Valor UF y Margen -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Valor UF y Margen de Ganancia</h3>
        <div class="grid grid-cols-2 gap-md">
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">VALOR UF (CLP) ${f}</label>
            ${U("variables.valorUF",n.valorUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">FECHA ACTUALIZACIÓN UF</label>
            ${gt("variables.fechaUF",n.fechaUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">MARGEN DE GANANCIA (%)</label>
            ${U("variables.margenGanancia",n.margenGanancia)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">GPS / CELULAR (UF MENSUAL)</label>
            ${U("variables.gps.costoUF",n.gps.costoUF)}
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
            ${U("variables.chofer.diasHabiles",n.chofer.diasHabiles)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">COMISIÓN POR SERVICIO (%)</label>
            ${U("variables.chofer.comisionPct",n.chofer.comisionPct)}
          </div>
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">SUELDO MÍNIMO POR CENTRO ORIGEN (CLP)</p>
        <div class="space-y-xs">
          ${r.map(m=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${m.nombre}</span>
              ${U(`variables.chofer.sueldoMinimo.${m.repId}`,n.chofer.sueldoMinimo[m.repId])}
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
          ${U("variables.neumaticos.ciclo",n.neumaticos.ciclo)}
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE CAMBIO COMPLETO POR TIPO DE CAMIÓN</p>
        <div class="space-y-xs">
          ${de.map(m=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${m/1e3}.000 kg</span>
              ${U(`variables.neumaticos.costos.${m}`,n.neumaticos.costos[m])}
            </div>`).join("")}
        </div>
      </div>

      <!-- Factor Ruta -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Factor Ruta (Geográfico)</h3>
        <p class="text-[12px] text-secondary mb-md">Multiplicador aplicado al Costo Ruta Total según la característica de la ruta (ver Administración de Rutas).</p>
        <div class="space-y-xs">
          ${["NORMAL","ISLA","EXTREMA"].map(m=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary font-bold">${m}</span>
              ${U(`variables.factorRuta.${m}`,n.factorRuta[m])}
            </div>`).join("")}
        </div>
      </div>
    </div>

    <!-- Mantención -->
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Mantención Vehicular</h3>
      <div class="space-y-xs mb-md max-w-xs">
        <label class="font-label-caps text-label-caps text-secondary block">CICLO BASE AJUSTABLE (KM)</label>
        ${U("variables.mantencion.ciclo",n.mantencion.ciclo)}
      </div>
      <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE MANTENCIÓN POR CENTRO ORIGEN Y TIPO DE CAMIÓN</p>
      ${xt(r,(m,c)=>`variables.mantencion.costos.${m}|${c}`,(m,c)=>(n.mantencion.costos||{})[`${m}|${c}`])}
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
      ${xt(r,(m,c)=>`kmOfrecidos.${m}|${c}`,(m,c)=>s.kmOfrecidos[`${m}|${c}`])}
    </div>

  `,document.getElementById("km-csv").addEventListener("change",m=>{const c=m.target.files[0];c&&Ge(c,$=>{let _=0;$.forEach(g=>{const y=d.find(E=>E.id===(g.Centro_SAP||"").trim()),h=ht(g.Tipo_Camion_Kg);!y||!de.includes(h)||(s.kmOfrecidos[`${st(e,y.id)}|${h}`]=Number(g.KM_Mensual)||0,_++)}),D(e),P(`${_} registros de KM Mensuales actualizados`),St(a,e,s)})})}function W(a,e,s){const d=Z(e),r=d.find(t=>t.centroIds.some(p=>["1001","1002","1003"].includes(String(p)))),n=d.find(t=>t.centroIds.some(p=>["1005"].includes(String(p)))),l=!!(r&&n),f=l?[...d.filter(t=>t!==r&&t!==n),{grupo:"__STGO_SB__",nombre:"Santiago + San Bernardo",centroIds:[...r?.centroIds||[],...n?.centroIds||[]],repId:r?.repId}].sort((t,p)=>(t.nombre||"").localeCompare(p.nombre||"","es")):d;let m=rt(e,s);if(se==="regional"?m=m.filter(t=>(t.ruta.tipo||"").toUpperCase()==="COMUNA"&&t.ruta.clasificRuta==="Regional"):se==="interregional"&&(m=m.filter(t=>t.ruta.clasificRuta==="Interregional")),K.size>0){const t=new Set(K);t.has("__STGO_SB__")&&l&&(t.delete("__STGO_SB__"),r&&t.add(r.grupo),n&&t.add(n.grupo)),m=m.filter(p=>t.has(p.ruta.origen_grupo))}l&&(K.size===0||K.has("__STGO_SB__")||K.has(r?.grupo)&&K.has(n?.grupo))&&(m=ha(m,r.grupo,n.grupo));const $=new Set(m.map(t=>t.ruta.destino||t.ruta.nombre||"").filter(Boolean));if(ie&&(m=m.filter(t=>String(t.truckType?.capKg)===ie)),$e){const t=$e.toLowerCase();m=m.filter(p=>(p.ruta.destino||p.ruta.nombre||"").toLowerCase().includes(t))}const _=se!=="interregional",g={};d.forEach(t=>{g[t.grupo]=t.nombre});const y=s.participacionRutas||{},h=new Map;(e.extraCosts||[]).filter(t=>t.activo!==!1).forEach(t=>{const p=`${t.zona_id}__${t.ejes}`,x=h.get(p)||{ida:0,vuelta:0};h.set(p,{ida:x.ida+(Number(t.costo_ida)||0),vuelta:x.vuelta+(Number(t.costo_vuelta)||0)})});function E(t,p){const x=p<=1e4?2:3,u=h.get(`${t.id_zona_transporte}__${x}`);return u?u.ida+u.vuelta:0}const C=["Centro","ID Ruta","Destino","Clasificación","Tipo Camión (Kg)","KM","Peajes","Comb. Ida","Comb. Vuelta","Seguros","Costos Extras","Mantención","Neumáticos","GPS","Rem. Chofer","Var. Chofer","Factor","Costo Vuelta","Costo Total","Costo/KM"],N=_?[...C,"Peso","T. Ponderada"]:C;function o(){return K.size===0?"Todos los centros":K.size===1?f.find(t=>K.has(t.grupo))?.nombre||"1 centro":`${K.size} centros seleccionados`}a.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">

      <div class="flex items-center justify-between mb-md border-b border-outline-variant pb-sm">
        <div class="flex items-center gap-sm">
          <span class="material-symbols-outlined text-primary">calculate</span>
          <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Motor de Costo — Resultados</h2>
        </div>
        <div class="flex items-center gap-sm">
          ${se!=="interregional"?`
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
        ${[["regional","Regional"],["interregional","Interregional"],["todas","Todas"]].map(([t,p])=>`
        <button class="mc-tipo-btn px-md py-xs rounded border text-[12px] font-bold uppercase transition-colors ${se===t?"bg-primary text-white border-primary":"bg-white border-outline-variant text-on-surface hover:bg-surface-container-high"}"
          data-tipo="${t}">${p}</button>`).join("")}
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
              <input type="checkbox" id="mc-c-all" ${K.size===0?"checked":""}>
              <span class="font-body-md text-body-md font-bold">Todos</span>
            </label>
            ${f.map(t=>`
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer">
              <input type="checkbox" class="mc-c-item" value="${R(t.grupo)}" ${K.has(t.grupo)?"checked":""}>
              <span class="font-body-md text-body-md">${R(t.nombre)}</span>
            </label>`).join("")}
          </div>
        </div>

        <!-- Tipo camión -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO CAMIÓN (KG)</label>
          <select id="mc-f-capkg" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="5000"  ${ie==="5000"?"selected":""}>5.000 Kg</option>
            <option value="10000" ${ie==="10000"?"selected":""}>10.000 Kg</option>
            <option value="15000" ${ie==="15000"?"selected":""}>15.000 Kg</option>
            <option value="28000" ${ie==="28000"?"selected":""}>28.000 Kg</option>
          </select>
        </div>

        <!-- Búsqueda destino (datalist filtrado por centros) -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">BUSCAR DESTINO</label>
          <input id="mc-f-comuna" type="text" list="mc-destinos-list"
            placeholder="Filtrar destino..." value="${R($e)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
          <datalist id="mc-destinos-list">
            ${[...$].sort().map(t=>`<option value="${R(t)}">`).join("")}
          </datalist>
        </div>

        <!-- Limpiar filtros -->
        <button id="mc-reset" class="border border-outline-variant px-md py-sm text-[12px] text-secondary hover:bg-surface-container-high rounded flex items-center gap-xs">
          <span class="material-symbols-outlined text-[16px]">filter_alt_off</span> Limpiar
        </button>
      </div>

      <div class="text-[12px] text-secondary mb-sm">${m.length} fila(s) encontrada(s)</div>

      <!-- Tabla -->
      <div class="bg-surface border border-outline-variant overflow-hidden rounded overflow-x-auto">
        <table class="w-full zebra-table border-collapse text-[12px]">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              ${N.map((t,p)=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase whitespace-nowrap${p>2?" text-right":""}">${t}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-data-mono text-data-mono">
            ${m.length===0?`<tr><td colspan="${N.length}" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>`:m.slice(G*ke,(G+1)*ke).map(t=>{const x=(y[t.ruta.id]||y[t.ruta.codigo]||(t.ruta._allCodigos||[]).reduce((z,F)=>z||y[F],null)||(t.ruta._allIds||[]).reduce((z,F)=>z||y[F],null))?.pct||0,u=Math.round((t.item11_costoKmFinal||0)*x/100),w=t._merged?(g[t.ruta.origen_grupo]||t.ruta.origen_grupo)+"+SB":g[t.ruta.origen_grupo]||t.ruta.origen_grupo,v=(t.item3_soapKm||0)+(t.item4_seguroKm||0),j=t.truckType?.capKg||t.capKg||0,S=j?j.toLocaleString("es-CL"):"—",L=E(t.ruta,j),A=t.ruta.clasificRuta==="Interregional";return`<tr class="border-b border-outline-variant${A?" bg-blue-50/30":""}">
                    <td class="p-md font-bold whitespace-nowrap">${w}</td>
                    <td class="p-md">${t.ruta.codigo}</td>
                    <td class="p-md whitespace-nowrap">${t.ruta.destino||""}</td>
                    <td class="p-md text-right">${t.ruta.clasificRuta||""}</td>
                    <td class="p-md text-right">${S}</td>
                    <td class="p-md text-right">${t.km}</td>
                    <td class="p-md text-right">${O(t.item1_peajes)}</td>
                    <td class="p-md text-right">${O(t.combIda)}</td>
                    <td class="p-md text-right">${O(t.combVuelta)}</td>
                    <td class="p-md text-right">${O(v)}</td>
                    <td class="p-md text-right ${L>0?"text-amber-700 font-bold":""}">${L>0?O(L):"—"}</td>
                    <td class="p-md text-right">${O(t.item5_mantKm)}</td>
                    <td class="p-md text-right">${O(t.item6_neumKm)}</td>
                    <td class="p-md text-right">${O(t.item7_gpsKm)}</td>
                    <td class="p-md text-right">${O(t.item8_choferBaseDiario)}</td>
                    <td class="p-md text-right">${O(t.item9_varChofer)}</td>
                    <td class="p-md text-right font-bold">${(t.factorRuta||1).toFixed(2)}</td>
                    <td class="p-md text-right">${O(t.costoVuelta)}</td>
                    <td class="p-md text-right font-bold">${O(t.item10_costoRutaTotal)}</td>
                    <td class="p-md text-right font-bold text-primary">${O(t.item11_costoKmFinal)}</td>
                    ${_?`
                    <td class="p-md text-right">${A?"—":x.toFixed(2)+"%"}</td>
                    <td class="p-md text-right">${A?"—":O(u)}</td>`:""}
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${sa(m.length,G,ke,"mc-pag-prev","mc-pag-next")}
    </div>
  `,a.querySelectorAll(".mc-tipo-btn").forEach(t=>{t.addEventListener("click",()=>{se=t.dataset.tipo,G=0,W(a,e,s)})});const i=document.getElementById("mc-centro-btn"),b=document.getElementById("mc-centro-panel");i?.addEventListener("click",t=>{t.stopPropagation(),b.classList.toggle("hidden")}),document.addEventListener("click",()=>b?.classList.add("hidden"),{once:!0}),document.getElementById("mc-c-all")?.addEventListener("change",()=>{K.clear(),a.querySelectorAll(".mc-c-item").forEach(t=>t.checked=!1),G=0,W(a,e,s)}),a.querySelectorAll(".mc-c-item").forEach(t=>{t.addEventListener("change",()=>{K.clear(),a.querySelectorAll(".mc-c-item:checked").forEach(p=>K.add(p.value)),G=0,W(a,e,s)})}),document.getElementById("mc-f-capkg")?.addEventListener("change",t=>{ie=t.target.value,G=0,W(a,e,s)}),document.getElementById("mc-f-comuna")?.addEventListener("input",t=>{const p=t.target.selectionStart;$e=t.target.value,G=0,W(a,e,s);const x=document.getElementById("mc-f-comuna");x&&(x.focus(),x.setSelectionRange(p,p))}),document.getElementById("mc-reset")?.addEventListener("click",()=>{K.clear(),ie="",$e="",G=0,W(a,e,s)}),document.getElementById("mc-pag-prev")?.addEventListener("click",()=>{G=Math.max(0,G-1),W(a,e,s)}),document.getElementById("mc-pag-next")?.addEventListener("click",()=>{G=Math.min(Math.ceil(m.length/ke)-1,G+1),W(a,e,s)}),document.getElementById("mc-actualizar")?.addEventListener("click",async()=>{const t=document.getElementById("mc-actualizar");t&&(t.disabled=!0,t.textContent="Calculando...");try{if(!ae(e).historico?.length){const w=await ve();w?.length&&(ae(e).historico=w)}const p=De(e);p&&Object.keys(p).length>0&&(s.participacionRutas=p,D(e));const x=K.size===1?[...K][0]:"",u=Ve(e,s,x);P(`Tarifas actualizadas — ${u.size} tipo(s) de camión sincronizado(s)`),W(a,e,s)}finally{t&&(t.disabled=!1,t.textContent="Actualizar Tarifas")}}),document.getElementById("mc-export")?.addEventListener("click",()=>{const t=[...C,..._?["Peso_Pct","Tarifa_Ponderada"]:[]],p=m.map(x=>{const u=x._merged?(g[x.ruta.origen_grupo]||x.ruta.origen_grupo)+"+SB":g[x.ruta.origen_grupo]||x.ruta.origen_grupo,v=(y[x.ruta.id]||y[x.ruta.codigo]||(x.ruta._allCodigos||[]).reduce((q,le)=>q||y[le],null)||(x.ruta._allIds||[]).reduce((q,le)=>q||y[le],null))?.pct||0,j=Math.round((x.item11_costoKmFinal||0)*v/100),S=(x.item3_soapKm||0)+(x.item4_seguroKm||0),L=x.truckType?.capKg||x.capKg||0,A=E(x.ruta,L),z=x.ruta.clasificRuta==="Interregional",F=[u,x.ruta.codigo,x.ruta.destino||"",x.ruta.clasificRuta||"",L||"",x.km,Math.round(x.item1_peajes),Math.round(x.combIda||0),Math.round(x.combVuelta||0),Math.round(S),Math.round(A),Math.round(x.item5_mantKm),Math.round(x.item6_neumKm),Math.round(x.item7_gpsKm),Math.round(x.item8_choferBaseDiario),Math.round(x.item9_varChofer),(x.factorRuta||1).toFixed(2),Math.round(x.costoVuelta||0),Math.round(x.item10_costoRutaTotal),Math.round(x.item11_costoKmFinal)];return _&&F.push(z?"":v.toFixed(2),z?"":j),F});Te(`motor_costo_${se}_${Date.now()}.csv`,Ie(t,p)),P("CSV exportado")})}export{rs as gruposReajuste,is as proponerReajusteCamiones,ns as reajusteCamionesFilas,na as renderTariffTransportView,Ba as setActiveSub};
