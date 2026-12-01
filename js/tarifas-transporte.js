import{getDatabase as It,saveDatabase as B,getCentreName as Ie,getTariffConfig as Tt,getClientTariffConfig as oe,truckCapKg as Te,getOrigenGroups as J,getGroupRepId as ot,buildTruckTypes as Rt,TRUCK_BASE_TYPES as Nt,loadHistoricoFlete360 as ye,deleteRow as rt}from"./data.js?v=99b844b255";import{CAP_LIST as pe,calcularMatrizCostos as nt,calcularCostoRuta as Lt}from"./tarifas-engine.js?v=381c16145a";import{formatCLP as V,parseCSV as Ue,showAlert as z,toCSV as Re,downloadFile as Ne,escapeHtml as L}from"./utils.js";import{supabase as kt}from"./supabase-client.js?v=fd17fd7d20";import{getField as X}from"./zonas-transporte.js?v=ae3cbe6686";import{renderZcapView as it,calcZcapRow as lt}from"./zcap.js?v=618f114e10";import{capKgRow as $e,esBase as Le,esChico as Ee,esProporcional as Fe,interpolarComponentes as ct,etiquetaMetodo as Mt,CAPS_BASE as Pt}from"./flota.js?v=979e63dbe7";import{can as dt}from"./permisos.js?v=a8b193e9fb";import{renderPeajesV2 as qe,setPeajesTab as pt,renderCombustiblesV2 as Ot,renderSegurosV2 as zt,renderCostosExtrasV2 as Dt,renderVariablesV2 as Vt,renderMotorV2 as Bt}from"./tarifas-insumos.js?v=4dfbbdb33d";import{esc as K,fmt as Q,clp as fe,numIn as ut,wireNumIns as Kt,rerenderKeepFocus as mt,debounce as Ut,chainHtml as Ft,wireChain as qt,changesBarHtml as Gt,wireChangesBar as Ht,textoImpacto as Zt,setParamPill as Jt,usuarioSesion as Ge}from"./tarifas-ui.js?v=8f647317b7";import{confirmar as Ce}from"./confirmar.js?v=84d7f13f40";import{cargarVigente as Xt,vigenteCache as bt,onVigente as Qt,asegurarVigente as ke,avisoCamionesHtml as Wt,wireAvisoCamiones as Yt,valorParam as ft,ultimaActualizacion as ea,fechaHora as Me,usuarioCorto as ta,estilosVigente as aa}from"./tarifa-vigente.js?v=d83c465247";window.addEventListener("db_sync_error",t=>{const e=t.detail||"Error desconocido";typeof z=="function"&&z("Error al guardar en servidor: "+e+". Los cambios están guardados localmente pero podrían perderse al recargar.","error")});let Y="peajes";function Ba(t){Y=t}let Ka="",_e="",ue="",se=!1,ie=!1,Pe="",ge="",le=!1,xe=!1,Ua="",Fa="",qa="",re="regional",q=new Set,ce="",we="",H=0,Ga="",Ha="",Za="",Ja="",Xa=0,Qa=0;const Oe=50;function sa(t,e,s,m,r){if(t<=s)return"";const i=Math.ceil(t/s),l=e*s+1,h=Math.min((e+1)*s,t),g=e===0?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer",d=e>=i-1?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer";return`<div class="flex items-center justify-between mt-sm pt-sm border-t border-outline-variant text-[12px] text-secondary">
    <span>${l.toLocaleString("es-CL")}–${h.toLocaleString("es-CL")} de ${t.toLocaleString("es-CL")} filas</span>
    <div class="flex items-center gap-xs">
      <button id="${m}" class="px-sm py-xs border border-outline-variant rounded ${g}" ${e===0?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_left</span>
      </button>
      <span class="px-sm">Pág. ${e+1} / ${i}</span>
      <button id="${r}" class="px-sm py-xs border border-outline-variant rounded ${d}" ${e>=i-1?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_right</span>
      </button>
    </div>
  </div>`}function oa(t,e,s){const m=e.split(".");let r=t;for(let i=0;i<m.length-1;i++)(typeof r[m[i]]!="object"||r[m[i]]===null)&&(r[m[i]]={}),r=r[m[i]];r[m[m.length-1]]=s}function Wa(t,e,s){const m=e.split(".");let r=t;for(const i of m){if(r==null)return s;r=r[i]}return r===void 0?s:r}const je="w-full border border-[#CED4DA] p-xs font-data-mono text-data-mono text-right focus:border-primary focus:ring-0 transition-all bg-white rounded";function G(t,e,s=""){const m=Number(e??0),r=isNaN(m)?"0":m.toLocaleString("es-CL",{maximumFractionDigits:6});return`<input type="text" inputmode="decimal" class="${je}" data-path="${t}" data-numeric="1" value="${r}" ${s}>`}function gt(t,e,s=""){return`<input type="date" class="${je} text-left" data-path="${t}" value="${e||""}" ${s}>`}function Ya(t,e,s=""){return`<input type="text" class="${je} text-left" data-path="${t}" value="${e||""}" ${s}>`}function xt(t,e,s){return`
    <div class="bg-surface border border-outline-variant overflow-x-auto rounded">
      <table class="w-full zebra-table border-collapse">
        <thead>
          <tr class="bg-surface-container-high text-left border-b border-outline-variant">
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo Camión</th>
            ${t.map(m=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${m.nombre}</th>`).join("")}
          </tr>
        </thead>
        <tbody class="font-body-md text-body-md">
          ${pe.map(m=>`
            <tr class="border-b border-outline-variant">
              <td class="p-md font-bold font-data-mono text-data-mono">${m/1e3}.000 kg</td>
              ${t.map(r=>`<td class="p-sm w-28">${G(e(r.repId,m),s(r.repId,m))}</td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}function He(t,e){const s=new FileReader;s.onload=m=>e(Ue(m.target.result)),s.readAsText(t,"UTF-8")}function ht(t){let e=Number(String(t).replace(/[^\d.]/g,""));return e?(e<=28&&(e=e*1e3),e):0}const ra=["peajes","peajes-inter","concesiones"];function na(t){const e=It(),s=Tt(e),m=ra.includes(Y),r=["camiones","zcap","peajes","peajes-inter","concesiones","combustibles","seguros","costos-extras","variables","resultados","resultados-inter","variacion","reajuste"];if(ke(e).catch(l=>console.warn("Tarifa vigente:",l.message||l)),r.includes(Y)){t.innerHTML='<div id="tt-content"></div>';const l=document.getElementById("tt-content");switch(Y){case"camiones":_t(l,e,s);break;case"zcap":it(l);break;case"variacion":import("./variacion-tarifa.js?v=375450442f").then(h=>h.renderVariacionTarifa(l)).catch(h=>{console.error(h),l.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Variación Tarifa: ${L(h.message||String(h))}</div>`});break;case"reajuste":import("./reajuste-tarifa.js?v=eff5336d37").then(h=>h.renderReajusteTarifa(l)).catch(h=>{console.error(h),l.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Reajuste Polinómico: ${L(h.message||String(h))}</div>`});break;case"peajes":qe(l,e,s);break;case"peajes-inter":pt("inter"),qe(l,e,s);break;case"concesiones":pt("conc"),qe(l,e,s);break;case"combustibles":Ot(l,e,s);break;case"seguros":zt(l,e,s);break;case"costos-extras":Dt(l,e,s);break;case"variables":Vt(l,e,s);break;default:Bt(l,e,s,{onActualizarPonderados:()=>ya(e,s)})}if(Y==="camiones"||Y==="resultados"){const h=Y;va(e,s).then(g=>{g&&Y===h&&t.isConnected&&na(t)}).catch(g=>console.warn("Participación automática:",g.message||g))}return}t.innerHTML=`
    <div class="mb-xl">
      <h1 class="font-headline-lg text-headline-lg text-on-surface">Administrador de Tarifas Transporte</h1>
      <p class="font-body-lg text-body-lg text-secondary">Gestione las variables operacionales y monetarias que alimentan el motor de costos (ZCAP) por ruta y tipo de camión.</p>
    </div>

    ${m?`
    <div class="flex gap-sm mb-lg border-b border-outline-variant pb-sm overflow-x-auto" id="tt-subtabs">
      ${Ze("peajes","toll","Peajes Regionales")}
      ${Ze("peajes-inter","alt_route","Peajes Interregionales")}
      ${Ze("concesiones","account_balance","Administrador de Concesiones")}
    </div>`:""}

    <div id="tt-content"></div>
  `,m&&document.querySelectorAll(".tt-subtab").forEach(l=>{l.addEventListener("click",()=>{Y=l.dataset.sub,i()})}),i();function i(){document.querySelectorAll(".tt-subtab").forEach(h=>{h.className=h.dataset.sub===Y?"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-primary text-white cursor-pointer whitespace-nowrap":"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary hover:text-primary cursor-pointer whitespace-nowrap"});const l=document.getElementById("tt-content");switch(Y){case"peajes":da(l,e,s);break;case"peajes-inter":ve(l,e,s);break;case"concesiones":ca(l,e,s);break;case"camiones":_t(l,e,s);break;case"combustibles":at(l,e,s);break;case"seguros":jt(l,e,s);break;case"costos-extras":vt(l,e,s);break;case"participacion":wa(l,e,s);break;case"variables":St(l,e,s);break;case"resultados":re="regional",H=0,ee(l,e,s);break;case"resultados-inter":re="interregional",H=0,ee(l,e,s);break;case"zcap":it(l);break}l._hasChangeListener||(l._hasChangeListener=!0,l.addEventListener("change",h=>{const g=h.target.dataset.path;if(!g)return;if(h.target.dataset.handled==="1"){delete h.target.dataset.handled;return}let d=h.target.value;h.target.type==="number"?d=d===""?0:Number(d):h.target.dataset.numeric&&(d=d===""?0:Number(String(d).replace(/\./g,"").replace(",",".")),isNaN(d)&&(d=0)),oa(s,g,d),B(e)}))}}const ia=["BARCAZA","TRAVESÍA","ACARREO","PEAJE ESPECIAL","PERNOCTE","ESCOLTA","DESCARRILAMIENTO","FLETE ESPECIAL"],la={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"};function vt(t,e,s){const m=J(e),r=(e.routes||[]).filter(n=>n.activo);e.extraCosts=e.extraCosts||[];const i=new Map((e.transportZones||[]).map(n=>[n.zona,n]));let l=window._ceFiltroCentro||"",h=window._ceFiltroBuscar||"",g=window._ceFiltroEjes||"";function d(n){let f=r.filter(b=>b.id_zona_transporte);if(n){const b=m.find(u=>u.grupo===n),p=b?b.centroIds:[];f=f.filter(u=>p.includes(u.origenId)||u.origen_grupo===n)}const a=new Set;return f.filter(b=>a.has(b.id_zona_transporte)?!1:(a.add(b.id_zona_transporte),!0)).map(b=>{const p=i.get(b.id_zona_transporte);return{id:b.id_zona_transporte,label:p&&(p.denominacion||p.comuna)||b.id_zona_transporte}}).sort((b,p)=>b.label.localeCompare(p.label))}function $(n){const f=i.get(n);return f&&(f.denominacion||f.comuna)||n}function E(){let n=e.extraCosts.filter(f=>f.activo!==!1);if(l){const f=new Set(d(l).map(a=>a.id));n=n.filter(a=>f.has(a.zona_id))}if(g&&(n=n.filter(f=>Number(f.ejes)===Number(g))),h){const f=h.toLowerCase();n=n.filter(a=>$(a.zona_id).toLowerCase().includes(f)||a.zona_id?.toLowerCase().includes(f))}return n}function _(){window._ceFiltroCentro=l,window._ceFiltroBuscar=h,window._ceFiltroEjes=g,vt(t,e,s)}const j=E(),x=e.extraCosts.filter(n=>n.activo!==!1).length,v=[...new Set(e.extraCosts.filter(n=>n.activo!==!1).map(n=>n.zona_id))].length,y=j.reduce((n,f)=>n+(Number(f.costo_ida)||0)+(Number(f.costo_vuelta)||0),0),A=m.map(n=>({id:n.grupo,nombre:n.nombre}));t.innerHTML=`
    <datalist id="ce-items-list">
      ${ia.map(n=>`<option value="${L(n)}">`).join("")}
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${x}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Zonas con Costos Extras</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${v}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Total Visible (Ida + Vuelta)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-primary">${V(y)}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="ce-f-centro" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${A.map(n=>`<option value="${L(n.id)}" ${n.id===l?"selected":""}>${L(n.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">BUSCAR ZONA</label>
          <input id="ce-f-buscar" type="text" placeholder="Nombre o código de zona…" value="${L(h)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">TIPO CAMIÓN</label>
          <select id="ce-f-ejes" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="2" ${g==="2"?"selected":""}>2 Ejes (5 y 10 Ton)</option>
            <option value="3" ${g==="3"?"selected":""}>3 Ejes (15 y 28 Ton)</option>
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
            ${j.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay costos extras registrados. Usa "Agregar Ítem" para crear uno.</td></tr>':j.map(n=>{const f=(Number(n.costo_ida)||0)+(Number(n.costo_vuelta)||0),a=$(n.zona_id);return`<tr class="border-b border-outline-variant">
                    <td class="p-md font-data-mono text-data-mono text-secondary">${L(n.zona_id||"—")}</td>
                    <td class="p-md font-bold">${L(a)}</td>
                    <td class="p-md">${la[n.ejes]||n.ejes}</td>
                    <td class="p-md">
                      <span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[11px]">
                        ${L(n.item||"—")}
                      </span>
                    </td>
                    <td class="p-md text-right font-data-mono text-data-mono">${V(n.costo_ida)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono">${V(n.costo_vuelta)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono font-bold">${V(f)}</td>
                    <td class="p-md text-center flex items-center justify-center gap-sm">
                      <button class="ce-editar text-secondary hover:text-primary" data-ce-id="${L(n.id)}" title="Editar">
                        <span class="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button class="ce-eliminar text-secondary hover:text-red-600" data-ce-id="${L(n.id)}" title="Eliminar">
                        <span class="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,t.querySelector("#ce-f-centro")?.addEventListener("change",n=>{l=n.target.value,_()}),t.querySelector("#ce-f-ejes")?.addEventListener("change",n=>{g=n.target.value,_()}),t.querySelector("#ce-f-buscar")?.addEventListener("input",n=>{const f=n.target.selectionStart;h=n.target.value,_();const a=t.querySelector("#ce-f-buscar");a&&(a.focus(),a.setSelectionRange(f,f))}),t.querySelector("#ce-agregar")?.addEventListener("click",()=>o(null)),t.querySelectorAll(".ce-editar").forEach(n=>{n.addEventListener("click",()=>{const f=e.extraCosts.find(a=>a.id===n.dataset.ceId);f&&o(f)})}),t.querySelectorAll(".ce-eliminar").forEach(n=>{n.addEventListener("click",async()=>{if(!await Ce("¿Eliminar este ítem de costo extra?"))return;const f=n.dataset.ceId;e.extraCosts=e.extraCosts.filter(a=>a.id!==f),B(e,{syncOnly:["extraCosts"]}),rt("extraCosts",f).catch(a=>console.error("Error al borrar costo extra en Supabase:",a.message||a)),_()})});function o(n){const f=!n,a=d(""),b=document.createElement("div");b.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",b.innerHTML=`
      <div class="bg-white rounded-lg shadow-xl p-lg w-full max-w-lg">
        <div class="flex items-center gap-sm mb-md border-b border-outline-variant pb-sm">
          <span class="material-symbols-outlined text-primary">add_circle</span>
          <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">${f?"Agregar Ítem de Costo Extra":"Editar Ítem de Costo Extra"}</h3>
        </div>

        <div class="space-y-md">
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">ZONA DE TRANSPORTE</label>
            <select id="ce-m-zona" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white">
              <option value="">— Seleccionar zona —</option>
              ${a.map(p=>`<option value="${L(p.id)}" ${n&&n.zona_id===p.id?"selected":""}>${L(p.id)} — ${L(p.label)}</option>`).join("")}
            </select>
            <p class="text-[11px] text-secondary mt-xs">El costo se aplicará a <b>todas las rutas</b> que tengan asignada esta zona.</p>
          </div>
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO DE CAMIÓN</label>
            <select id="ce-m-ejes" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white">
              <option value="2" ${!n||Number(n.ejes)===2?"selected":""}>2 Ejes — 5 Ton y 10 Ton</option>
              <option value="3" ${n&&Number(n.ejes)===3?"selected":""}>3 Ejes — 15 Ton y 28 Ton</option>
            </select>
          </div>
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">ÍTEM DE COSTO</label>
            <input id="ce-m-item" list="ce-items-list" type="text" placeholder="Ej: BARCAZA, TRAVESÍA…"
              value="${L(n?n.item:"")}"
              class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md">
            <p class="text-[11px] text-secondary mt-xs">Puedes escribir cualquier etiqueta o elegir una sugerida.</p>
          </div>
          <div class="grid grid-cols-2 gap-md">
            <div>
              <label class="font-label-caps text-label-caps text-secondary block mb-xs">COSTO IDA (CLP)</label>
              <input id="ce-m-ida" type="number" min="0" step="1000"
                value="${n&&n.costo_ida||0}"
                class="w-full border border-[#CED4DA] p-sm font-data-mono text-data-mono">
            </div>
            <div>
              <label class="font-label-caps text-label-caps text-secondary block mb-xs">COSTO VUELTA (CLP)</label>
              <input id="ce-m-vuelta" type="number" min="0" step="1000"
                value="${n&&n.costo_vuelta||0}"
                class="w-full border border-[#CED4DA] p-sm font-data-mono text-data-mono">
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-sm mt-lg">
          <button id="ce-m-cancel" class="px-md py-sm rounded border border-outline text-secondary font-bold text-[12px] uppercase">Cancelar</button>
          <button id="ce-m-save" class="px-md py-sm rounded bg-primary text-white font-bold text-[12px] uppercase">Guardar</button>
        </div>
      </div>
    `,document.body.appendChild(b),b.querySelector("#ce-m-cancel").addEventListener("click",()=>b.remove()),b.querySelector("#ce-m-save").addEventListener("click",()=>{const p=b.querySelector("#ce-m-zona").value.trim(),u=Number(b.querySelector("#ce-m-ejes").value),C=b.querySelector("#ce-m-item").value.trim().toUpperCase(),R=Number(b.querySelector("#ce-m-ida").value)||0,I=Number(b.querySelector("#ce-m-vuelta").value)||0;if(!p){alert("Selecciona una zona de transporte.");return}if(!C){alert("Ingresa un ítem de costo (ej: BARCAZA).");return}const c=new Date().toISOString();f?e.extraCosts.push({id:`ce_${p}_${u}_${Date.now()}`,zona_id:p,ejes:u,item:C,costo_ida:R,costo_vuelta:I,activo:!0,created_at:c,updated_at:c}):Object.assign(n,{zona_id:p,ejes:u,item:C,costo_ida:R,costo_vuelta:I,updated_at:c}),B(e),b.remove(),_()})}}function Ze(t,e,s){return`<button class="tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary cursor-pointer whitespace-nowrap" data-sub="${t}">
    <span class="material-symbols-outlined text-[16px]">${e}</span> ${s}
  </button>`}const Je={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"},he=500;function ze(t,e,s){return(t.routeTolls||[]).find(m=>m.route_id===e&&Number(m.ejes)===s)}function De(t,e,s,m){return`<input type="number" step="any" class="${je}" data-toll-route="${t}" data-toll-ejes="${e}" data-toll-field="${s}" value="${m??0}">`}const Xe=[{nombre:"COPSA",ruta:"Ruta 5 Norte",tramo:"Los Vilos – La Serena",region:"Coquimbo",tipo:"Autopista",activa:!0},{nombre:"COVICORVI",ruta:"Ruta 5 Norte",tramo:"La Serena – Vallenar",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Nuevo Camino",ruta:"Ruta 5 Norte",tramo:"Vallenar – Caldera",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Autopista del Itata",ruta:"Ruta 5 Sur",tramo:"Talca – Chillán",region:"Maule / Ñuble",tipo:"Autopista",activa:!0},{nombre:"Ruta del Maipo",ruta:"Ruta 5 Sur",tramo:"Chillán – Collipulli",region:"Ñuble / La Araucanía",tipo:"Autopista",activa:!0},{nombre:"COVISUR",ruta:"Ruta 5 Sur",tramo:"Collipulli – Temuco",region:"La Araucanía",tipo:"Autopista",activa:!0},{nombre:"Ruta de la Araucanía",ruta:"Ruta 5 Sur",tramo:"Temuco – Río Bueno",region:"La Araucanía / Los Ríos",tipo:"Autopista",activa:!0},{nombre:"Ruta de los Ríos",ruta:"Ruta 5 Sur",tramo:"Río Bueno – Puerto Montt",region:"Los Ríos / Los Lagos",tipo:"Autopista",activa:!0},{nombre:"Autopista Central",ruta:"Ruta 5 / Norte-Sur",tramo:"Autopista Urbana Norte-Sur",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Costanera Norte",ruta:"Ruta 78",tramo:"Costanera Norte expreso",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Vespucio Norte Express",ruta:"Américo Vespucio Norte",tramo:"Avenida Las Rejas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Américo Vespucio Sur Express",ruta:"Américo Vespucio Sur",tramo:"Lo Ovalle – Príncipe de Gales",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Autopista Vespucio Oriente",ruta:"Américo Vespucio Oriente",tramo:"Las Vizcachas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Túnel San Cristóbal",ruta:"Ruta Sin Número",tramo:"Providencia – Recoleta",region:"Región Metropolitana",tipo:"Túnel",activa:!0},{nombre:"Acceso Nororiente",ruta:"Ruta G-21",tramo:"Príncipe de Gales – Av. El Golf",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Rutas del Pacífico",ruta:"Ruta 68",tramo:"Santiago – Valparaíso / Viña",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Litoral Central",ruta:"Ruta 68",tramo:"Casablanca – Larapinta",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Autopista Los Libertadores",ruta:"Ruta 57 CH",tramo:"Santiago – Los Andes",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Túnel El Melón",ruta:"Ruta 60 CH",tramo:"Nogales – Calera (Túnel)",region:"Valparaíso",tipo:"Túnel",activa:!0},{nombre:"Autopista del Sol",ruta:"Ruta 78",tramo:"Santiago – San Antonio",region:"Región Metropolitana",tipo:"Autopista",activa:!0},{nombre:"Variante Melipilla",ruta:"Ruta 78",tramo:"Santiago – Melipilla",region:"Región Metropolitana",tipo:"Autopista",activa:!0}];function ca(t,e,s){s.concesionesVariacion=s.concesionesVariacion||{};const m=[...new Set(Xe.map($=>$.region))];let r="",i="",l="",h={};function g($){return new Set((s.peajes||[]).filter(E=>E.concesionaria===$).map(E=>E.rutaId)).size}function d(){let $=Xe.filter(x=>{if(r&&x.region!==r||i&&x.tipo!==i)return!1;if(l){const v=l.toLowerCase();if(!x.nombre.toLowerCase().includes(v)&&!x.tramo.toLowerCase().includes(v)&&!x.ruta.toLowerCase().includes(v))return!1}return!0});const E=[...new Set(Xe.map(x=>x.tipo))],_=x=>x==="Urbana TAG"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">TAG</span>':x==="Túnel"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">TÚNEL</span>':'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">AUTOPISTA</span>',j=Object.keys(s.concesionesVariacion).some(x=>s.concesionesVariacion[x]);t.innerHTML=`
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
          ${j?`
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
              ${m.map(x=>`<option value="${L(x)}" ${r===x?"selected":""}>${L(x)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">TIPO</label>
            <select id="con-f-tipo" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-40">
              <option value="">Todos</option>
              ${E.map(x=>`<option value="${L(x)}" ${i===x?"selected":""}>${L(x)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">BUSCAR</label>
            <input id="con-f-buscar" type="text" placeholder="Nombre, ruta o tramo..."
              value="${L(l)}"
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
              ${$.length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>':$.map((x,v)=>{const y=s.concesionesVariacion[x.nombre]??"",A=g(x.nombre),o=y!==""&&Number(y)!==0;return`
                  <tr class="border-b border-outline-variant ${v%2===0?"":"bg-surface-container-lowest"}">
                    <td class="p-md font-bold text-on-surface">${L(x.nombre)}</td>
                    <td class="p-md font-data-mono text-data-mono text-secondary">${L(x.ruta)}</td>
                    <td class="p-md">${L(x.tramo)}</td>
                    <td class="p-md text-secondary">${L(x.region)}</td>
                    <td class="p-md">${_(x.tipo)}</td>
                    <td class="p-md text-right">
                      ${A>0?`<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-container-high text-secondary">${A}</span>`:'<span class="text-secondary">—</span>'}
                    </td>
                    <td class="p-md text-center">
                      <div class="flex items-center justify-center gap-xs">
                        <input
                          type="number" step="0.1" min="0" max="100"
                          placeholder="0.0"
                          value="${L(String(y))}"
                          data-nombre="${L(x.nombre)}"
                          class="con-var-input border border-[#CED4DA] p-xs font-data-mono text-data-mono bg-white w-20 text-right ${o?"border-amber-400 bg-amber-50":""}">
                        <span class="text-secondary font-bold">%</span>
                        ${o?`<span class="inline-flex px-1 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700">+${Number(y).toFixed(1)}%</span>`:""}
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
    `,t.querySelector("#con-f-region")?.addEventListener("change",x=>{r=x.target.value,d()}),t.querySelector("#con-f-tipo")?.addEventListener("change",x=>{i=x.target.value,d()}),t.querySelector("#con-f-buscar")?.addEventListener("input",x=>{const v=x.target.selectionStart;l=x.target.value,d();const y=t.querySelector("#con-f-buscar");y&&(y.focus(),y.setSelectionRange(v,v))}),t.querySelectorAll(".con-var-input").forEach(x=>{x.addEventListener("change",v=>{h[v.target.dataset.nombre]=v.target.value===""?null:Number(v.target.value)})}),t.querySelector("#con-guardar")?.addEventListener("click",()=>{t.querySelectorAll(".con-var-input").forEach(x=>{h[x.dataset.nombre]=x.value===""?null:Number(x.value)}),Object.entries(h).forEach(([x,v])=>{v===null||v===0?delete s.concesionesVariacion[x]:s.concesionesVariacion[x]=v}),h={},B(e),z("✓ Variaciones de concesiones guardadas"),d()})}d()}function da(t,e,s){ne(t,e,s)}function ne(t,e,s){const m=(e.routes||[]).filter(o=>o.activo&&o.clasificRuta==="Regional"&&(o.tipo||"").toUpperCase()==="COMUNA"),r=J(e),i=r.map(o=>({id:o.grupo,nombre:o.nombre})),l=new Map((e.transportZones||[]).map(o=>[o.zona,o])),h=ue?(()=>{const o=r.find(n=>n.grupo===ue);return o?m.filter(n=>n.origen_grupo?n.origen_grupo===o.grupo:o.centroIds.includes(n.origenId)):m})():m,g=[...new Map(h.map(o=>{const n=l.get(o.id_zona_transporte);return n?{id:n.zona,label:n.denominacion||n.zona}:null}).filter(Boolean).map(o=>[o.id,o])).values()].sort((o,n)=>o.label.localeCompare(n.label));let d=[];if(m.forEach(o=>{[2,3].forEach(n=>{d.push({ruta:o,ejes:n,toll:ze(e,o.id,n)})})}),_e&&(d=d.filter(o=>o.ruta.id_zona_transporte===_e)),ue){const o=r.find(n=>n.grupo===ue);o&&(d=d.filter(n=>n.ruta.origen_grupo?n.ruta.origen_grupo===o.grupo:o.centroIds.includes(n.ruta.origenId)))}const $=d,E=[...new Set($.map(o=>o.ruta.id))],_=$.filter(o=>!o.toll||!o.toll.calculado_en).length,j=$.filter(o=>o.toll&&o.toll.needs_review).length,x=E.length,v=$.length;ie?d=d.filter(o=>o.toll&&o.toll.needs_review):se&&(d=d.filter(o=>!o.toll||!o.toll.calculado_en));const y=d.length,A=d.slice(0,he);t.innerHTML=`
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
        <button id="pj-kpi-todas" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${!se&&!ie?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Rutas Registradas</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${x}</p>
        </button>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${v}</p>
        </div>
        <button id="pj-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${se?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${_}</p>
        </button>
        <button id="pj-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ie?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${j>0?"text-primary":"text-on-surface"}">${j}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pj-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${g.map(o=>`<option value="${L(o.id)}" ${o.id===_e?"selected":""}>${L(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pj-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${i.map(o=>`<option value="${L(o.id)}" ${o.id===ue?"selected":""}>${L(o.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary flex items-center gap-xs cursor-pointer">
            <input type="checkbox" id="pj-f-pend" ${se?"checked":""}> SOLO PENDIENTES / REVISIÓN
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
            ${A.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas que coincidan con los filtros.</td></tr>':A.map(({ruta:o,ejes:n,toll:f})=>{const a=r.find(I=>I.grupo===o.origen_grupo)||r.find(I=>I.centroIds.includes(o.origenId)),b=a?a.nombre:Ie(e,o.origenId)||"",p=o.km!=null?o.km.toFixed(1)+" KM":"—";let u;return!f||!f.calculado_en?u='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':f.notFound||f.not_found?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':f.needs_review?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':u='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${f&&(f.notFound||f.not_found)?"border-b border-outline-variant bg-amber-50":f&&f.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${L(o.codigo||"")}</td>
                  <td class="p-md">${L(b)}</td>
                  <td class="p-md">${L(o.destino||"")}</td>
                  <td class="p-md">${Je[n]}</td>
                  <td class="p-md w-32">
                    ${De(o.id,n,"peaje_ida",f?f.peaje_ida:0)}
                    ${f&&(f.mainline_ida||f.ramp_ida||f.electronic_ida)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${f.mainline_ida?`<span title="Troncal">T:${V(f.mainline_ida)}</span> `:""}${f.ramp_ida?`<span title="Lateral">L:${V(f.ramp_ida)}</span> `:""}${f.electronic_ida?`<span title="TAG">E:${V(f.electronic_ida)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md w-32">
                    ${De(o.id,n,"peaje_vuelta",f?f.peaje_vuelta:0)}
                    ${f&&(f.mainline_vuelta||f.ramp_vuelta||f.electronic_vuelta)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${f.mainline_vuelta?`<span title="Troncal">T:${V(f.mainline_vuelta)}</span> `:""}${f.ramp_vuelta?`<span title="Lateral">L:${V(f.ramp_vuelta)}</span> `:""}${f.electronic_vuelta?`<span title="TAG">E:${V(f.electronic_vuelta)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md text-right font-data-mono text-data-mono">${p}</td>
                  <td class="p-md text-center">${u}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${y>he?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${he} de ${y} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,t.querySelectorAll("[data-toll-route]").forEach(o=>{o.addEventListener("change",n=>{const f=n.target.dataset.tollRoute,a=Number(n.target.dataset.tollEjes),b=n.target.dataset.tollField,p=n.target.value===""?0:Number(n.target.value);let u=ze(e,f,a);u||(u={id:`tj_${f}_${a}`,route_id:f,ejes:a,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(u)),u[b]=p,u.needs_review=!1,u.updated_at=new Date().toISOString(),B(e)})}),document.getElementById("pj-f-comuna").addEventListener("change",o=>{_e=o.target.value,ne(t,e,s)}),document.getElementById("pj-f-origen").addEventListener("change",o=>{ue=o.target.value,ne(t,e,s)}),document.getElementById("pj-f-pend").addEventListener("change",o=>{se=o.target.checked,ne(t,e,s)}),document.getElementById("pj-kpi-todas").addEventListener("click",()=>{se=!1,ie=!1,_e="",ue="",ne(t,e,s)}),document.getElementById("pj-kpi-pendientes").addEventListener("click",()=>{se=!se,se&&(ie=!1),ne(t,e,s)}),document.getElementById("pj-kpi-revision").addEventListener("click",()=>{ie=!ie,ie&&(se=!1),ne(t,e,s)}),document.getElementById("pj-export").addEventListener("click",()=>ua(e,d))}function ve(t,e,s){const m=(e.routes||[]).filter(o=>o.activo&&o.clasificRuta==="Interregional"&&(o.tipo||"").toUpperCase()==="COMUNA"),r=J(e),i=r.map(o=>({id:o.grupo,nombre:o.nombre})),l=new Map((e.transportZones||[]).map(o=>[o.zona,o])),h=ge?(()=>{const o=r.find(n=>n.grupo===ge);return o?m.filter(n=>n.origen_grupo?n.origen_grupo===o.grupo:o.centroIds.includes(n.origenId)):m})():m,g=[...new Map(h.map(o=>{const n=l.get(o.id_zona_transporte);return n?{id:n.zona,label:n.denominacion||n.zona}:null}).filter(Boolean).map(o=>[o.id,o])).values()].sort((o,n)=>o.label.localeCompare(n.label));let d=[];if(m.forEach(o=>{[2,3].forEach(n=>{d.push({ruta:o,ejes:n,toll:ze(e,o.id,n)})})}),Pe&&(d=d.filter(o=>o.ruta.id_zona_transporte===Pe)),ge){const o=r.find(n=>n.grupo===ge);o&&(d=d.filter(n=>n.ruta.origen_grupo?n.ruta.origen_grupo===o.grupo:o.centroIds.includes(n.ruta.origenId)))}const $=d,E=[...new Set($.map(o=>o.ruta.id))],_=$.filter(o=>!o.toll||!o.toll.calculado_en).length,j=$.filter(o=>o.toll&&o.toll.needs_review).length,x=E.length,v=$.length;xe?d=d.filter(o=>o.toll&&o.toll.needs_review):le&&(d=d.filter(o=>!o.toll||!o.toll.calculado_en));const y=d.length,A=d.slice(0,he);t.innerHTML=`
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${x}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${v}</p>
        </div>
        <button id="pji-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${le?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${_}</p>
        </button>
        <button id="pji-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${xe?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${j>0?"text-primary":"text-on-surface"}">${j}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pji-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${g.map(o=>`<option value="${L(o.id)}" ${o.id===Pe?"selected":""}>${L(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pji-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${i.map(o=>`<option value="${L(o.id)}" ${o.id===ge?"selected":""}>${L(o.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary flex items-center gap-xs cursor-pointer">
            <input type="checkbox" id="pji-f-pend" ${le?"checked":""}> SOLO PENDIENTES / REVISIÓN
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
            ${A.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas interregionales que coincidan con los filtros.</td></tr>':A.map(({ruta:o,ejes:n,toll:f})=>{const a=r.find(I=>I.grupo===o.origen_grupo)||r.find(I=>I.centroIds.includes(o.origenId)),b=a?a.nombre:Ie(e,o.origenId)||"",p=o.km!=null?o.km.toFixed(1)+" KM":"—";let u;return!f||!f.calculado_en?u='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':f.notFound||f.not_found?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':f.needs_review?u='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':u='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${f&&(f.notFound||f.not_found)?"border-b border-outline-variant bg-amber-50":f&&f.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${L(o.codigo||"")}</td>
                  <td class="p-md">${L(b)}</td>
                  <td class="p-md">${L(o.destino||"")}</td>
                  <td class="p-md">${Je[n]}</td>
                  <td class="p-md w-32">${De(o.id,n,"peaje_ida",f?f.peaje_ida:0)}</td>
                  <td class="p-md w-32">${De(o.id,n,"peaje_vuelta",f?f.peaje_vuelta:0)}</td>
                  <td class="p-md text-right font-data-mono text-data-mono">${p}</td>
                  <td class="p-md text-center">${u}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${y>he?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${he} de ${y} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,t.querySelectorAll("[data-toll-route]").forEach(o=>{o.addEventListener("change",n=>{const f=n.target.dataset.tollRoute,a=Number(n.target.dataset.tollEjes),b=n.target.dataset.tollField,p=n.target.value===""?0:Number(n.target.value);let u=ze(e,f,a);if(u||(u={id:`tj_${f}_${a}`,route_id:f,ejes:a,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(u)),u[b]=p,b==="peaje_ida"){u.peaje_vuelta=p;const C=t.querySelector(`[data-toll-route="${f}"][data-toll-ejes="${a}"][data-toll-field="peaje_vuelta"]`);C&&(C.value=p)}u.needs_review=!1,u.updated_at=new Date().toISOString(),B(e)})}),document.getElementById("pji-f-comuna").addEventListener("change",o=>{Pe=o.target.value,ve(t,e,s)}),document.getElementById("pji-f-origen").addEventListener("change",o=>{ge=o.target.value,ve(t,e,s)}),document.getElementById("pji-f-pend").addEventListener("change",o=>{le=o.target.checked,ve(t,e,s)}),document.getElementById("pji-kpi-pendientes").addEventListener("click",()=>{le=!le,le&&(xe=!1),ve(t,e,s)}),document.getElementById("pji-kpi-revision").addEventListener("click",()=>{xe=!xe,xe&&(le=!1),ve(t,e,s)})}const pa={2:["5T","10T"],3:["15T","28T"]};function ua(t,e){const s=J(t),m=["RUTA","ORIGEN","DESTINO","TIPO_CAMION","PEAJE_IDA","PEAJE_VUELTA"],r=[];for(const{ruta:i,ejes:l,toll:h}of e){const g=s.find(_=>_.grupo===i.origen_grupo)||s.find(_=>_.centroIds.includes(i.origenId)),d=g?g.nombre:Ie(t,i.origenId)||"",$=h?Math.round(h.peaje_ida||0):0,E=h?Math.round(h.peaje_vuelta||0):0;for(const _ of pa[l]||[Je[l]])r.push([i.codigo,d,i.destino||"",_,$,E])}Ne(`peajes_rutas_${Date.now()}.csv`,Re(m,r)),z("Archivo CSV de peajes exportado")}function es(t){const e=t.routeTolls||[];if(e.length===0){z("No hay datos en cache de API para exportar.","info");return}const s=["ROUTE_ID","EJES","PEAJE_IDA","PEAJE_VUELTA","KM_IDA","KM_VUELTA","NEEDS_REVIEW","CALCULADO_EN"],m=e.map(r=>[r.route_id,r.ejes,Math.round(r.peaje_ida||0),Math.round(r.peaje_vuelta||0),r.km_ida!=null?r.km_ida:"",r.km_vuelta!=null?r.km_vuelta:"",r.needs_review?1:0,r.calculado_en||""]);Ne(`route_tolls_cache_${Date.now()}.csv`,Re(s,m)),z(`Cache API exportado: ${m.length} registros.`)}function ts(t,e){const s=new FileReader;s.onload=function(m){try{const r=new TextDecoder("utf-8").decode(m.target.result),i=Ue(r);if(i.length===0){z("El archivo CSV está vacío.","error");return}e.routeTolls=e.routeTolls||[];let l=0;i.forEach(h=>{const g=(X(h,"route_id","ROUTE_ID")||"").trim(),d=Number(X(h,"ejes","EJES"));if(!g||!d)return;let $=e.routeTolls.find(j=>j.route_id===g&&Number(j.ejes)===d);$||($={id:`tj_${g}_${d}`,route_id:g,ejes:d,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push($)),$.peaje_ida=Number(X(h,"peaje_ida","PEAJE_IDA"))||0,$.peaje_vuelta=Number(X(h,"peaje_vuelta","PEAJE_VUELTA"))||0;const E=Number(X(h,"km_ida","KM_IDA")),_=Number(X(h,"km_vuelta","KM_VUELTA"));isNaN(E)||($.km_ida=E),isNaN(_)||($.km_vuelta=_),$.needs_review=Number(X(h,"needs_review","NEEDS_REVIEW"))===1,$.calculado_en=X(h,"calculado_en","CALCULADO_EN")||new Date().toISOString(),$.updated_at=new Date().toISOString(),l++}),B(e,{syncOnly:["routeTolls"]}),z(`Cache API importado: ${l} registros actualizados/insertados.`)}catch(r){z("Error al importar cache: "+(r.message||r),"error")}},s.readAsArrayBuffer(t)}function yt(t){return new Promise(e=>setTimeout(e,t))}async function $t(t,e,s,m){const{data:r,error:i}=await kt.functions.invoke("google-distance",{body:{originLat:t,originLng:e,destLat:s,destLng:m}});if(i)throw i;if(r&&r.error)throw new Error(r.error);return r}function ma(t,e,s,m,r){t.routeTolls=t.routeTolls||[];let i=t.routeTolls.find(h=>h.route_id===e&&Number(h.ejes)===s);i||(i={id:`tj_${e}_${s}`,route_id:e,ejes:s,peaje_ida:0,peaje_vuelta:0,needs_review:!1},t.routeTolls.push(i));const l=new Date().toISOString();return i.peaje_ida=Math.round(m||0),i.peaje_vuelta=Math.round(r||0),i.needs_review=!1,i.calculado_en=l,i.updated_at=l,i}function ba(t,e,s){const m=(t.transportZones||[]).find(d=>d.zona===s),r=t.routes||[],i=r.filter(d=>d.activo&&d.origenId===e&&d.id_zona_transporte===s);let l=[];if(m&&m.comuna){const d=(t.transportZones||[]).filter($=>$.tipo==="Sector"&&$.comuna===m.comuna&&$.zona!==s).map($=>$.zona);d.length&&(l=r.filter($=>$.activo&&$.origenId===e&&d.includes($.id_zona_transporte)))}const h=[...i,...l],g=new Set;return h.filter(d=>g.has(d.id)?!1:(g.add(d.id),!0))}function fa(t){const e=(X(t,"id_centro_origen","centro_origen","id_centro","centro")||"").toString().trim(),s=(X(t,"id_zona_transporte","zona_transporte","id_zona","zona")||"").toString().trim(),m=Number((X(t,"eje","ejes")||"").toString().trim()),r=Number(X(t,"peaje_ida","valor_peaje_ida","peajeida"))||0,i=Number(X(t,"peaje_vuelta","valor_peaje_vuelta","peajevuelta"))||0;return{centroId:e,zonaId:s,ejes:m,peajeIda:r,peajeVuelta:i}}function ga(t){const e=["id_centro_origen","centro_origen","id_zona_transporte","comuna","eje","peaje_ida","peaje_vuelta"],s=new Map;(t.routes||[]).filter(r=>r.activo&&r.origenId&&r.id_zona_transporte).forEach(r=>{const i=(t.transportZones||[]).find(h=>h.zona===r.id_zona_transporte);if(i&&i.tipo==="Sector")return;const l=`${r.origenId}__${r.id_zona_transporte}`;s.has(l)||s.set(l,{centroId:r.origenId,zonaId:r.id_zona_transporte,comuna:r.comuna||(i?i.comuna:"")||""})});const m=[];s.forEach(r=>{[2,3].forEach(i=>{m.push([r.centroId,Ie(t,r.centroId)||"",r.zonaId,r.comuna,i,0,0])})}),Ne(`plantilla_peajes_por_comuna_${Date.now()}.csv`,Re(e,m)),z("Plantilla de carga masiva de peajes por comuna descargada")}function as(t,e,s){const m=document.createElement("div");m.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",m.innerHTML=`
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
    </div>`,document.body.appendChild(m);let r=[];m.querySelector("#pjc-cancel").addEventListener("click",()=>m.remove()),m.querySelector("#pjc-plantilla").addEventListener("click",()=>ga(e));function i(){const l=r.filter(d=>!d.error),h=l.reduce((d,$)=>d+$.rutas.length,0);m.querySelector("#pjc-preview").innerHTML=`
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
            ${r.map(d=>`<tr class="${d.error?"bg-red-50":""}">
              <td class="p-sm">${L(d.centroNombre)}</td>
              <td class="p-sm">${L(d.zonaNombre)} <span class="text-secondary">(${L(d.zonaId)})</span></td>
              <td class="p-sm text-center">${d.ejes||"—"}</td>
              <td class="p-sm text-right">${V(d.peajeIda)}</td>
              <td class="p-sm text-right">${V(d.peajeVuelta)}</td>
              <td class="p-sm text-center">${d.error?"—":d.rutas.length}</td>
              <td class="p-sm">${d.error?`<span class="text-red-700">${L(d.error)}</span>`:'<span class="text-green-700">OK</span>'}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="text-[11px] text-secondary mt-sm">${l.length} de ${r.length} fila(s) válida(s) · ${h} registro(s) (ruta × eje) serán actualizados.</p>
    `;const g=m.querySelector("#pjc-importar");l.length>0?(g.disabled=!1,g.classList.remove("opacity-50","cursor-not-allowed")):(g.disabled=!0,g.classList.add("opacity-50","cursor-not-allowed"))}m.querySelector("#pjc-file").addEventListener("change",l=>{const h=l.target.files[0];if(!h)return;const g=new FileReader;g.onload=d=>{const $=d.target.result;let E=new TextDecoder("utf-8").decode($);E.includes("�")&&(E=new TextDecoder("windows-1252").decode($)),r=Ue(E).map(j=>{const{centroId:x,zonaId:v,ejes:y,peajeIda:A,peajeVuelta:o}=fa(j),n=(e.logisticsCentres||[]).find(p=>p.id===x),f=(e.transportZones||[]).find(p=>p.zona===v);let a="";!x||!n?a="Centro origen no encontrado":!v||!f?a="Zona de transporte no encontrada":y!==2&&y!==3&&(a="Eje inválido (debe ser 2 o 3)");const b=a?[]:ba(e,x,v);return!a&&b.length===0&&(a="Sin rutas activas para este centro y comuna"),{centroId:x,zonaId:v,ejes:y,peajeIda:A,peajeVuelta:o,rutas:b,error:a,centroNombre:n?n.nombre:x||"—",zonaNombre:f?f.comuna||f.denominacion||v:v||"—"}}),i()},g.readAsArrayBuffer(h)}),m.querySelector("#pjc-importar").addEventListener("click",()=>{const l=r.filter(g=>!g.error);if(l.length===0)return;let h=0;l.forEach(g=>{g.rutas.forEach(d=>{ma(e,d.id,g.ejes,g.peajeIda,g.peajeVuelta),h++})}),B(e,{syncOnly:["routeTolls"]}),m.remove(),z(`Carga masiva de peajes por comuna aplicada: ${h} registro(s) actualizado(s) en ${l.length} fila(s).`),ne(t,e,s)})}function xa(t){const e=document.createElement("div");return e.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center",e.innerHTML=`
    <div class="bg-white rounded-lg shadow-xl p-lg w-full max-w-md">
      <div class="flex items-center gap-sm mb-md">
        <span class="material-symbols-outlined text-primary">toll</span>
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">Calculando Peajes…</h3>
      </div>
      <p id="ptj-status" class="text-[12px] text-secondary mb-sm break-all">Iniciando…</p>
      <div class="w-full bg-surface-container-high rounded-full h-3 overflow-hidden mb-sm">
        <div id="ptj-bar" class="bg-primary h-3 rounded-full transition-all" style="width:0%"></div>
      </div>
      <p id="ptj-count" class="text-[11px] text-secondary text-right mb-md">0 / ${t}</p>
      <button id="ptj-cancel" class="w-full bg-surface-container-high hover:bg-surface-container text-on-surface font-bold px-md py-sm rounded text-[12px] uppercase">Cancelar</button>
    </div>`,document.body.appendChild(e),{cancelBtn:e.querySelector("#ptj-cancel"),update(s,m,r){e.querySelector("#ptj-status").textContent=r,e.querySelector("#ptj-count").textContent=`${s} / ${m}`,e.querySelector("#ptj-bar").style.width=`${m>0?Math.round(s/m*100):0}%`},close(){e.remove()}}}async function ss(t,e,s,m){if(!m||m.length===0){z("No hay rutas para calcular KM","error");return}const r=m.filter(_=>!(e.routeTolls||[]).find(x=>x.route_id===_.id&&x.km_ida!=null)),i=r.filter(_=>_.lat!=null&&_.lon!=null),l=r.length-i.length,h=m.length-r.length;if(i.length===0){const _=h===m.length?"Todas las rutas seleccionadas ya tienen KM calculado (cache).":"No hay rutas con coordenadas para calcular KM.";z(_,"info");return}const g=h>0?`
${h} ruta(s) ya tienen KM y serán omitidas (cache).`:"",d=l>0?`
${l} ruta(s) sin coordenadas serán omitidas.`:"";if(!await Ce(`Se calcularán KMs (vía Google Distance Matrix) para ${i.length} ruta(s).${g}${d}

¿Continuar?`))return;const $=xa(i.length);let E=!1;$.cancelBtn.addEventListener("click",()=>{E=!0}),e.routeTolls=e.routeTolls||[];for(let _=0;_<i.length&&!E;_++){const j=i[_],v=(j.origen_grupo?(e.logisticsCentres||[]).find(y=>y.origen_grupo===j.origen_grupo&&y.lat!=null):null)||(e.logisticsCentres||[]).find(y=>y.id===j.origenId);if($.update(_,i.length,`${j.codigo} — ${j.destino||""}`),!v||v.lat==null||v.lon==null){console.warn("Centro sin coordenadas para KM:",v?.id,v?.nombre);continue}try{const y=await $t(v.lat,v.lon,j.lat,j.lon);await yt(300);const A=await $t(j.lat,j.lon,v.lat,v.lon);await yt(300),[2,3].forEach(o=>{let n=e.routeTolls.find(f=>f.route_id===j.id&&Number(f.ejes)===o);n||(n={id:`tj_${j.id}_${o}`,route_id:j.id,ejes:o,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(n)),n.km_ida=y?y.distanceKm:null,n.km_vuelta=A?A.distanceKm:null,n.updated_at=new Date().toISOString()})}catch(y){console.error("Error calculando KM para",j.codigo,y)}(_+1)%10===0&&B(e,{syncOnly:["routeTolls"]})}$.update(i.length,i.length,E?"Cancelado":"Finalizado"),B(e,{syncOnly:["routeTolls"]}),$.close(),z(E?"Cálculo de KM cancelado (avance guardado)":"Cálculo de KM finalizado"),ne(t,e,s)}function Qe(t,e,s){const m=e.routes;t.innerHTML=`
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
            ${m.map(r=>`<option value="${r.id}">${r.codigo} — ${r.destino}</option>`).join("")}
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
          ${(s.peajes||[]).length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">No hay peajes registrados.</td></tr>':s.peajes.map(r=>{const i=m.find(l=>l.id===r.rutaId);return`<tr class="border-b border-outline-variant">
                <td class="p-md">${i?`${i.codigo} — ${i.destino}`:"(ruta eliminada)"}</td>
                <td class="p-md font-data-mono text-data-mono">${r.ejes}</td>
                <td class="p-md">${r.concesionaria}</td>
                <td class="p-md">${r.plazaPeaje}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${V(r.valorPeaje)}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${V(r.valorPeaje)}</td>
                <td class="p-md text-center">
                  <button class="pj-del text-secondary hover:text-primary" data-id="${r.id}" title="Eliminar">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>
  `,document.getElementById("pj-form").addEventListener("submit",r=>{r.preventDefault(),s.peajes=s.peajes||[],s.peajes.push({id:"pj"+Date.now(),rutaId:document.getElementById("pj-ruta").value,ejes:Number(document.getElementById("pj-ejes").value),concesionaria:document.getElementById("pj-conc").value.trim(),plazaPeaje:document.getElementById("pj-plaza").value.trim(),valorPeaje:Number(document.getElementById("pj-valor").value)||0}),B(e),z("Peaje agregado correctamente"),Qe(t,e,s)}),document.querySelectorAll(".pj-del").forEach(r=>{r.addEventListener("click",()=>{s.peajes=s.peajes.filter(i=>i.id!==r.dataset.id),B(e),Qe(t,e,s)})}),document.getElementById("pj-csv").addEventListener("change",r=>{const i=r.target.files[0];i&&He(i,l=>{let h=0;s.peajes=s.peajes||[],l.forEach(g=>{const d=(g.Id_Ruta||"").trim(),$=e.routes.find(E=>E.codigo.toLowerCase()===d.toLowerCase()||E.id===d);$&&(s.peajes.push({id:"pj"+Date.now()+Math.random().toString(16).slice(2),rutaId:$.id,ejes:Number(g.Ejes)||2,concesionaria:g.Concesionaria||"",plazaPeaje:g.Plaza_Peaje||"",valorPeaje:Number(g.Valor_Peaje)||0}),h++)}),B(e),z(`${h} peajes cargados desde CSV`),Qe(t,e,s)})})}function os(t,e,s){return`<input type="number" step="any" class="${je}" data-truck-id="${t}" data-truck-field="${e}" value="${s??0}">`}function ha(t,e,s){const m=new Set([e,s]),r=t.filter(d=>m.has(d.ruta?.origen_grupo)),i=t.filter(d=>!m.has(d.ruta?.origen_grupo)),l=["km","item1_peajes","combIda","combVuelta","item3_soapKm","item4_seguroKm","item5_mantKm","item6_neumKm","item7_gpsKm","item8_choferBaseDiario","item9_varChofer","costoVuelta","item10_costoRutaTotal","item11_costoKmFinal","factorRuta"],h=new Map;r.forEach(d=>{const $=`${d.ruta.id_zona_transporte||d.ruta.destino||d.ruta.codigo}__${d.capKg||""}`;h.has($)||h.set($,[]),h.get($).push(d)});const g=[...h.values()].map(d=>{if(d.length===1)return d[0];const $=d[0],E=j=>d.reduce((x,v)=>x+(Number(v[j])||0),0)/d.length,_={...$};return l.forEach(j=>{_[j]=E(j)}),_.ruta={...$.ruta,origen_grupo:e,codigo:d.map(j=>j.ruta.codigo).join("/"),destino:$.ruta.destino,_allCodigos:d.map(j=>j.ruta.codigo),_allIds:d.map(j=>j.ruta.id).filter(Boolean)},_._merged=!0,_});return[...i,...g]}function Ve(t){const e=oe(t).historico||[];if(!e.length)return null;const s=(t.routes||[]).filter(E=>E.activo),m=J(t),r=["1001","1002","1003"],i=["1005"],l=m.find(E=>E.centroIds.some(_=>r.includes(String(_)))),h=m.find(E=>E.centroIds.some(_=>i.includes(String(_)))),g=!1,d=new Map;s.forEach(E=>{E.id&&d.set(String(E.id).toUpperCase(),E),E.codigo&&d.set(String(E.codigo).toUpperCase(),E)});const $={};return m.forEach(E=>{if(g&&h&&E.grupo===h.grupo)return;const _=g&&l&&E.grupo===l.grupo?[l,h]:[E],j=new Set(_.map(b=>b.grupo)),x=new Set(_.flatMap(b=>(b.centroIds||[]).map(String))),v=s.filter(b=>(b.tipo||"").toLowerCase()!=="comuna"||b.clasificRuta!=="Regional"?!1:b.origen_grupo?j.has(b.origen_grupo):x.has(String(b.origenId))),y=new Set;v.forEach(b=>{b.id&&y.add(String(b.id).toUpperCase()),b.codigo&&y.add(String(b.codigo).toUpperCase())});const A=new Map((t.transportZones||[]).map(b=>[b.zona,b])),o=new Map;v.forEach(b=>{const p=(b.comuna||b.destino||"").trim().toLowerCase();p&&!o.has(p)&&o.set(p,b.id_zona_transporte||(b.destino||"").trim().toUpperCase())});const n=new Map;if(e.forEach(b=>{const p=String(b.idRuta).toUpperCase();let u=d.get(p),C;if(u&&y.has(p))C=u.id_zona_transporte||(u.destino||"").trim().toUpperCase()||b.idRuta;else if(u&&(u.tipo||"").toLowerCase()==="sector"){const c=(A.get(u.id_zona_transporte)?.comuna||"").trim().toLowerCase(),S=c?o.get(c):null;if(!S)return;C=S,u=v.find(w=>(w.id_zona_transporte||(w.destino||"").trim().toUpperCase())===S)||u}else return;n.has(C)||n.set(C,{ton:0,rutas:new Map});const R=n.get(C);R.ton+=b.ton,R.rutas.has(u.id)||R.rutas.set(u.id,u)}),g&&_.length>1){const b=new Map;for(const[p,u]of n.entries()){const C=([...u.rutas.values()][0]?.destino||"").trim().toUpperCase();C&&(b.has(C)||b.set(C,[]),b.get(C).push(p))}for(const p of b.values()){if(p.length<=1)continue;const u=p[0],C=n.get(u);for(const R of p.slice(1)){const I=n.get(R);C.ton+=I.ton,I.rutas.forEach((c,S)=>{C.rutas.has(S)||C.rutas.set(S,c)}),n.delete(R)}}}let f=0,a=0;for(const b of n.values()){const p=[...b.rutas.values()][0];["ISLA","EXTREMA"].includes((p?.caracteristica||"").toUpperCase())?a+=b.ton:f+=b.ton}for(const b of n.values()){const p=[...b.rutas.values()][0],C=["ISLA","EXTREMA"].includes((p?.caracteristica||"").toUpperCase())?a:f,R=C>0?Math.round(b.ton/C*1e4)/100:0,I={pct:R,peso:R/100};b.rutas.forEach(c=>{c.id&&($[c.id]=I),c.codigo&&($[c.codigo]=I)})}}),$}async function va(t,e){const s=oe(t);if(!s.historico?.length){const g=await ye();g?.length&&(s.historico=g)}const m=Ve(t);if(!m||!Object.keys(m).length)return!1;const r=e.participacionRutas||{},i=Object.keys(m),l=Object.keys(r);return i.length===l.length&&i.every(g=>r[g]&&Math.abs(Number(r[g].pct)-m[g].pct)<.005)?!1:(e.participacionRutas=m,dt("editar")&&B(t,{syncOnly:["tariffConfig"]}),Be(t,e,""),!0)}async function ya(t,e){if(!oe(t).historico?.length){const r=await ye();r?.length&&(oe(t).historico=r)}const s=Ve(t);s&&Object.keys(s).length>0&&(e.participacionRutas=s,B(t,{syncOnly:["tariffConfig"]}));const m=Be(t,e,"");z(`Ponderados actualizados — ${m.size} tipo(s) de camión`)}let We={};function Be(t,e,s=""){const m=J(t),r=s?m.filter(o=>o.grupo===s):m,i=nt(t,e),l=e.participacionRutas||{},h=Object.keys(l).length>0?l:Ve(t)||{},g=new Set;let d=!1;const $=["SANTIAGO","SAN BERNARDO"],E=m.find(o=>o.grupo==="SANTIAGO"),_=m.find(o=>o.grupo==="SAN BERNARDO");function j(o){const n=o.filter(p=>(p.ruta.caracteristica||"NORMAL").toUpperCase()==="NORMAL"),f=o.filter(p=>(p.ruta.caracteristica||"NORMAL").toUpperCase()!=="NORMAL");function a(p){let u=0;const C=p.reduce((R,I)=>{const c=h[I.ruta.id]||h[I.ruta.codigo]||(I.ruta._allCodigos||[]).reduce((w,k)=>w||h[k],null)||(I.ruta._allIds||[]).reduce((w,k)=>w||h[k],null),S=Number(c?.pct)||0;return u+=S,R+(I.item11_costoKmFinal||0)*S},0);return u>0?C/u:0}function b(p){return p.length?p.reduce((u,C)=>u+(C.item11_costoKmFinal||0),0)/p.length:0}return{pondNorm:Math.round(a(n))||Math.round(b(n)),promNorm:Math.round(b(n)),pondEsp:Math.round(a(f))||Math.round(b(f)),promEsp:Math.round(b(f)),hasEsp:f.length>0,hasItems:o.length>0}}const x=o=>(o.ruta.tipo||"").toUpperCase()==="COMUNA"&&o.ruta.clasificRuta==="Regional",v=(o,n)=>i.filter(f=>f.ruta.origen_grupo===o&&f.capKg===n&&x(f)),y=o=>{const n=o.filter(f=>Number(f)>0);return n.length?Math.round(n.reduce((f,a)=>f+a,0)/n.length):0};We={};const A=new Set(r.map(o=>o.grupo==="SAN BERNARDO"&&E?"SANTIAGO":o.grupo));return m.filter(o=>A.has(o.grupo)).forEach(o=>{if(o.grupo==="SAN BERNARDO"&&E)return;const n=o.grupo==="SANTIAGO"&&!!_;(t.truckTypes||[]).filter(a=>a.Id_centro===o.repId).forEach(a=>{const b=Te(a.type),p=[{grupo:o.grupo,items:v(o.grupo,b)}];n&&p.push({grupo:_.grupo,items:v(_.grupo,b)});const u=p.filter(c=>c.items.length>0);if(!u.length)return;g.add(a.id);const C=u.map(c=>({grupo:c.grupo,...j(c.items)})),R=C.filter(c=>c.hasEsp),I={pondNorm:y(C.map(c=>c.pondNorm)),promNorm:y(C.map(c=>c.promNorm)),pondEsp:y(R.map(c=>c.pondEsp)),promEsp:y(R.map(c=>c.promEsp)),hasEsp:R.length>0};n&&(We[a.id]=Object.fromEntries(C.map(c=>[c.grupo,{norm:c.pondNorm,esp:c.hasEsp?c.pondEsp:0}]))),a.ratePerKmPond!==I.pondNorm&&(a.ratePerKmPond=I.pondNorm,d=!0),a.ratePerKmProm!==I.promNorm&&(a.ratePerKmProm=I.promNorm,d=!0),a.ratePerKm!==I.pondNorm&&(a.ratePerKm=I.pondNorm,d=!0),I.hasEsp&&(a.ratePerKmExtrPond!==I.pondEsp&&(a.ratePerKmExtrPond=I.pondEsp,d=!0),a.ratePerKmExtrProm!==I.promEsp&&(a.ratePerKmExtrProm=I.promEsp,d=!0),a.ratePerKmExtrema!==I.pondEsp&&(a.ratePerKmExtrema=I.pondEsp,d=!0)),(a.rateAjustNorm===void 0||a.rateAjustNorm===null)&&(a.rateAjustNorm=I.pondNorm,d=!0),I.hasEsp&&(a.rateAjustEsp===void 0||a.rateAjustEsp===null)&&(a.rateAjustEsp=I.pondEsp,d=!0)})}),d&&B(t,{syncOnly:["truckTypes"]}),g}const N={centro:"all",draft:{},guardando:!1,refrescado:!1,reajuste:null},$a=["Kmbase","baseKM","baseRate","rateAjustNorm","rateAjustEsp"],Et=t=>["ISLA","EXTREMA"].includes(String(t.caracteristica||"").toUpperCase());function Ye(t,e){const s=N.draft[t.id];return s&&e in s?s[e]:e==="rateAjustNorm"?t.rateAjustNorm??t.ratePerKmPond??0:e==="rateAjustEsp"?t.rateAjustEsp??t.ratePerKmExtrPond??0:Number(t[e])||0}function me(t,e){return e==="rateAjustNorm"?t.rateAjustNorm??t.ratePerKmPond??0:e==="rateAjustEsp"?t.rateAjustEsp??t.ratePerKmExtrPond??0:Number(t[e])||0}function et(t){const e=[];return Object.entries(N.draft).forEach(([s,m])=>{const r=(t.truckTypes||[]).find(i=>i.id===s);r&&Object.entries(m).forEach(([i,l])=>{Number(l)!==Number(me(r,i))&&e.push({t:r,c:i,v:l})})}),e}function rs(t){return Se(t)}function ns(t,e,s=null){const m=[];return Se(t).forEach(r=>{s&&!s.has(r.grupo)||(t.truckTypes||[]).filter(i=>i.Id_centro===r.repId).sort((i,l)=>Te(i.type)-Te(l.type)).forEach(i=>{["baseKM"].forEach(l=>{const h=Number(me(i,l))||0;h>0&&m.push({grupo:r.grupo,nombreTabla:r.nombreTabla,t:i,campo:l,actual:h,nuevo:Math.round(h*e)})})})}),m}function is(t,e,s){e.forEach(m=>{m.nuevo!==Number(me(m.t,m.campo))&&((N.draft[m.t.id]=N.draft[m.t.id]||{})[m.campo]=m.nuevo)}),N.centro="all",N.refrescado=!1,N.reajuste={...s,propuesto_at:new Date().toISOString()}}function Se(t){const e=J(t),s=e.find(r=>r.grupo==="SANTIAGO"),m=e.find(r=>r.grupo==="SAN BERNARDO");return e.filter(r=>!(s&&m&&r.grupo==="SAN BERNARDO")).map(r=>({...r,gruposCalc:r.grupo==="SANTIAGO"&&m?["SANTIAGO","SAN BERNARDO"]:[r.grupo],nombreTabla:r.grupo==="SANTIAGO"&&m?"Santiago + San Bernardo":r.nombre,ids:r.grupo==="SANTIAGO"&&m?[...r.centroIds,...m.centroIds]:r.centroIds}))}function tt(t,e,s){const m=new Set(e.variables?.troncalesRoutes||[]);return(t.routes||[]).filter(r=>r.activo&&r.clasificRuta==="Regional"&&!m.has(r.codigo)&&s.includes(r.origen_grupo))}function Ct(t,e){if(!et(t).length)return"";const m=new Set(e.variables?.troncalesRoutes||[]),r={},i={};return Se(t).forEach(l=>{const h=(t.truckTypes||[]).filter(d=>d.Id_centro===l.repId);if(!h.some(d=>N.draft[d.id]))return;const g=tt(t,e,l.gruposCalc);h.forEach(d=>{const $={...d};$a.forEach(E=>{N.draft[d.id]&&E in N.draft[d.id]&&($[E]=N.draft[d.id][E])}),g.forEach(E=>{const _=E.codigo+"||"+d.type;r[_]=lt(t,e,E,d,m),i[_]=lt(t,e,E,$,m)})})}),Zt(r,i,"ZCAP regionales")}function Ea(t,e,s){let m=0;return Se(t).forEach(r=>{if(s?!s.has(r.grupo):N.centro!=="all"&&N.centro!==r.grupo)return;const i=tt(t,e,r.gruposCalc).filter(l=>(l.tipo||"").toUpperCase()==="COMUNA"&&Number(l.km)>0);i.length&&(t.truckTypes||[]).filter(l=>l.Id_centro===r.repId).forEach(l=>{const h=Te(l.type);if(!h||!Le(l))return;const g=Ye(l,"Kmbase"),d=Ye(l,"baseRate"),$=i.map(u=>({x:Math.max(0,Number(u.km)-g),y:Lt(t,e,u,h).zcap||0,e:Et(u)})).filter(u=>u.y>0),E=$.filter(u=>!u.e),_=$.filter(u=>u.e);if(!E.length)return;const j=u=>u.reduce((C,R)=>C+R,0)/(u.length||1),x=Number(l.ratePerKmPond)||0;let v,y;const A=j(E.map(u=>u.x)),o=j(E.map(u=>u.y)),n=E.reduce((u,C)=>u+(C.x-A)**2,0);if(E.length>=2&&n>0?(v=E.reduce((u,C)=>u+(C.x-A)*(C.y-o),0)/n,y=o-v*A):(v=x,y=j(E.map(u=>u.y-u.x*v))),y<d||v<0){y=d;const u=E.reduce((C,R)=>C+R.x*R.x,0);v=u>0?E.reduce((C,R)=>C+R.x*(R.y-d),0)/u:x}let f=0;if(_.length){const u=_.reduce((C,R)=>C+R.x*R.x,0);f=u>0?_.reduce((C,R)=>C+R.x*(R.y-y),0)/u:v,f<=0&&(f=v)}const a=u=>y+u.x*(u.e&&f?f:v),b=j($.map(u=>u.y))-j($.map(a));if(y+b>=d)y+=b;else{const u=j($.map(a)),C=u-y?(j($.map(R=>R.y))-y)/(u-y):1;v*=C,f*=C}if(!(v>0)||!isFinite(v)||!isFinite(y))return;f>0||(f=v);const p={baseKM:Math.max(0,Math.round((y-d)/100)*100),rateAjustNorm:Math.round(v)};_.length&&(p.rateAjustEsp=Math.round(f)),Object.entries(p).forEach(([u,C])=>{Number(C)!==Number(me(l,u))?((N.draft[l.id]=N.draft[l.id]||{})[u]=C,m++):N.draft[l.id]&&delete N.draft[l.id][u]})})}),m}function _t(t,e,s){const m=Be(e,s),r=dt("editar"),i=Se(e);Jt(s),aa();const l=Qt(()=>{if(!t.isConnected){l();return}mt(t,h)});if(bt()===void 0&&Xt().catch(x=>console.warn("Tarifa vigente:",x.message||x)),!document.getElementById("tc-flag-css")){const x=document.createElement("style");x.id="tc-flag-css",x.textContent=".tc-flags{display:flex;gap:4px;flex-wrap:nowrap}.tc-flag{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:2px 6px;border-radius:10px;background:#eef0f2;color:#5c5f61;cursor:pointer;white-space:nowrap}.tc-flag.is-on{background:#dbeafe;color:#1e3a8a}.tc-flag input{margin:0;width:12px;height:12px}",document.head.appendChild(x)}function h(){const x=et(e),v=N.centro==="all"?i:i.filter(y=>y.grupo===N.centro);t.innerHTML=`<div class="sv-view">
      ${Gt(x.length,Ct(e,s),N.guardando)}
      ${Wt(e,r)}
      ${N.reajuste&&x.length?`<div class="vt-note is-info"><span class="material-symbols-outlined">percent</span><span>Propuesta de <b>reajuste polinómico ${N.reajuste.reajuste>=0?"+":""}${Q(N.reajuste.reajuste*100,2)}%</b> (factor ${Q(N.reajuste.factor,4)} · ${K(N.reajuste.base)} → ${K(N.reajuste.corte)}) en ${K((N.reajuste.grupos||[]).join(", "))}. Revisa el impacto y guarda para aplicarla; al guardar queda en el historial del reajuste.</span></div>`:""}
      <div class="sv-vhead">
        <div style="min-width:0"><h1 class="sv-h1">Tarifas por Camión</h1>
          <div class="sv-desc">Tarifas km por centro. Definen el ZCAP de las rutas regionales.</div></div>
        <div class="sv-actions">${r?`<button class="sv-btn-p" data-chip id="tt-refresh" title="Propone b, f y g ajustados al Motor de Costos (queda como cambio sin guardar)">
          <span class="material-symbols-outlined">${N.refrescado?"check":"refresh"}</span>${N.refrescado?"Tarifas refrescadas":"Refrescar tarifas"}</button>`:""}</div>
      </div>
      ${Ft("transporte","camiones")}
      <div class="sv-filters"><div class="sv-frow"><span class="sv-flbl">Centro origen</span>
        <button class="sv-chip ${N.centro==="all"?"is-on":""}" data-chip data-tccentro="all">Todos</button>
        ${i.map(y=>`<button class="sv-chip ${N.centro===y.grupo?"is-on":""}" data-chip data-tccentro="${K(y.grupo)}">${K(y.nombreTabla)}</button>`).join("")}
      </div></div>
      ${v.map(y=>g(y)).join("")}
    </div>`,$()}function g(x){const v=tt(e,s,x.gruposCalc),y=v.some(Et),A=v.map(c=>Number(c.km)||0).filter(c=>c>0),o=(e.truckTypes||[]).filter(c=>c.Id_centro===x.repId).sort((c,S)=>$e(c)-$e(S)),n=(c,S)=>{const w=We[c.id];if(!w||x.gruposCalc.length<2)return"";const k=w.SANTIAGO?.[S],P=w["SAN BERNARDO"]?.[S];return`<div class="sv-sub" style="font-size:10.5px;color:#5c5f61">Stgo ${k>0?fe(k):"—"} · SB ${P>0?fe(P):"—"}</div>`},f=bt(),a=c=>f&&f.data?(f.data.truckTypes||[]).find(S=>S.id===c):null,b=(c,S,w)=>{if(!f)return"";const k=a(c.id);if(!k)return'<div class="vt-was">nuevo vs vigente</div>';const P=ft(k,S);return P===ft(c,S)?"":`<div class="vt-was" title="Tarifa vigente del ${Me(f.fijada_at)}">vigente ${w==="km"?Q(P)+" km":fe(P)}</div>`},p=(c,S,w,k)=>{const P=Ye(c,S);if(Fe(c)){const O=ct(e,c),F=O?O.comp[S]:0,W=Number(P)>0;return ut(`${c.id}|${S}`,W?P:"",{changed:Number(P)!==Number(me(c,S)),unit:w,w:k,disabled:!r,placeholder:Q(F),label:`${c.type} ${S}`})+(W?`<div class="vt-was" title="Valor manual; vacío = interpolado">interp. ${w==="km"?Q(F)+" km":fe(F)}</div>`:"")}return ut(`${c.id}|${S}`,P,{changed:Number(P)!==Number(me(c,S)),unit:w,w:k,disabled:!r,label:`${c.type} ${S}`})+b(c,S,w)},u=(c,S,w,k,P=!1)=>{const O=S==="consolidado"&&Ee(c)?c.consolidado===!0:c[S]!==!1;return`<label class="tc-flag ${O?"is-on":""}" title="${K(k)}${P?" (siempre activo)":""}"><input type="checkbox" data-tcflag="${K(c.id)}|${S}" ${O?"checked":""} ${!r||P?"disabled":""}>${w}</label>`},C=c=>`<div class="tc-flags">${u(c,"activo","Activo",Le(c)?"Camión operativo en el centro. Inactivo: sale de Tarifas Rutas, Tarifas Clientes, carga SAP y Cotizador, pero sigue como referencia de cálculo para interpolar los camiones intermedios":"Camión operativo en el centro")}${u(c,"uso_despacho","Desp.","Despacho a clientes")}${u(c,"uso_retiro","Ret.","Retiros (fábrica / cliente)")}${u(c,"consolidado","Cons.",Ee(c)?"Consolidable: entra al $/kg y define la tarifa mínima del centro":"Consolidado ($/kg)")}${u(c,"express","Expr.","Express / exclusivo",Ee(c))}</div>`,R=ea(e,x.repId),I=["Tipo camión","Cap.","a. KM base","b. Costo base","c. T. base KM","d. Normal pond."].concat(y?["e. Esp. pond."]:[]).concat([`${y?"f":"e"}. Ajust. normal`]).concat(y?["g. Ajust. especial"]:[]).concat(["Uso"]);return`<div class="sv-card">
      <div class="tf-tabletitle"><h3>${K(x.nombreTabla)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${K(x.ids.join(", "))}</span></h3>
        <small>${Q(v.length)} rutas regionales${A.length?` · KM entre ${Q(Math.min(...A))} y ${Q(Math.max(...A))}`:""}${y?" · con rutas especiales (isla / extrema)":""}</small>
        ${R.at?`<span class="vt-upd" title="Última actualización de las tarifas de este centro"><span class="material-symbols-outlined">update</span> Actualizado ${Me(R.at)} · ${K(ta(R.by))}</span>`:""}
        ${r&&o.length?`<button class="sv-btn" data-chip data-tcnuevo="${K(x.repId)}" style="margin-left:auto" title="Agrega un camión a la flota del centro: 2–3 t (chico, tarifa propia) o capacidad intermedia (tarifa interpolada entre los camiones vecinos)"><span class="material-symbols-outlined">add</span>Agregar camión</button>`:""}</div>
      <div style="overflow:auto"><table class="sv-table" style="min-width:${y?1060:860}px">
        <thead><tr>${I.map((c,S)=>`<th class="${S?"r":""}">${K(c)}</th>`).join("")}</tr></thead>
        <tbody>${o.length?o.map(c=>{const S=c.ratePerKmPond||0,w=c.ratePerKmExtrPond||0,k=Ee(c),P=Fe(c),O=P?ct(e,c):null,F=P?`<td class="r sv-muted" ${y?'colspan="2"':""}>${O?`Interpolado ${K((O.lo?.type||"—").replace("Camión ",""))} → ${K((O.hi?.type||"—").replace("Camión ",""))} (${Q(O.f*100)}%)`:"Sin camiones vecinos"}</td>`:k?`<td class="r sv-muted" ${y?'colspan="2"':""}>Sin motor · tarifa manual</td>`:`<td class="r" style="color:#1e3a8a">${m.has(c.id)?fe(S)+"/km"+n(c,"norm"):'<span class="sv-muted">Sin rutas</span>'}</td>
            ${y?`<td class="r" style="color:#713f12">${w>0?fe(w)+"/km"+n(c,"esp"):"—"}</td>`:""}`,W=f&&c.updated_at&&c.updated_at>f.fijada_at,T=c.activo===!1;return`<tr style="cursor:default;${T?"opacity:.55;background:#f6f7f8":""}"><td class="sv-b" style="white-space:nowrap">${K(c.type)}${T?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px" title="No se usa en el centro; sólo referencia para interpolar"><i></i>Inactivo</span>':""}${!Le(c)&&r?` <button class="tf-actbtn" data-chip data-tcdel="${K(c.id)}" title="Quitar este camión de la flota del centro"><span class="material-symbols-outlined">delete</span></button>`:""}
              <div class="sv-sub" style="font-weight:600;color:${P?"#1e3a8a":k?"#713f12":"#5c5f61"}">${K(Mt(c))}</div>
              ${c.updated_at?`<div class="sv-sub" style="font-weight:500;${W?"color:#c2410c":""}" title="Actualizado por ${K(c.updated_by||"—")}">act. ${Me(c.updated_at,!1)}</div>`:""}</td>
            <td class="r">${Q($e(c))} kg</td>
            <td class="r">${p(c,"Kmbase","km","96px")}</td>
            <td class="r">${p(c,"baseKM","CLP","130px")}</td>
            <td class="r">${p(c,"baseRate","CLP","120px")}</td>
            ${F}
            <td class="r">${p(c,"rateAjustNorm","$/km","116px")}</td>
            ${y?`<td class="r">${p(c,"rateAjustEsp","$/km","116px")}</td>`:""}
            <td>${C(c)}</td></tr>`}).join(""):`<tr class="sv-empty"><td colspan="${I.length}">Sin tipos de camión para este centro.
          ${r?`<button class="sv-btn" data-chip data-tcadd="${K(x.grupo)}" style="margin-left:8px"><span class="material-symbols-outlined">add</span>Agregar tipos</button>`:""}</td></tr>`}</tbody>
      </table></div>
      <div class="sv-tfoot"><span>ZCAP tarifa = b + c + máx(0, KM − a) × tarifa ajustada · camiones proporcionales: cada valor se interpola por capacidad entre los camiones vecinos (vacío = interpolado)</span><span>${x.gruposCalc.length>1?"Ponderado = promedio simple de Santiago y San Bernardo (cada uno ponderado por su densidad logística)":"Ponderado por las toneladas de cada ruta"}</span></div>
    </div>`}const d=Ut(()=>mt(t,h),250);function $(){qt(t),Yt(t,e,h),t.querySelectorAll("[data-tccentro]").forEach(x=>x.addEventListener("click",()=>{N.centro=x.dataset.tccentro,h()})),Kt(t,(x,v)=>{const[y,A]=x.split("|"),o=(e.truckTypes||[]).find(n=>n.id===y);o&&(N.draft[y]=N.draft[y]||{},Number(v)===Number(me(o,A))?delete N.draft[y][A]:N.draft[y][A]=v,Object.keys(N.draft[y]).length||delete N.draft[y],N.refrescado=!1,d())}),Ht(t,()=>{N.draft={},N.refrescado=!1,N.reajuste=null,h()},j),t.querySelector("#tt-refresh")?.addEventListener("click",()=>{const x=document.getElementById("tt-ref-ov");x&&x.remove();const v=document.createElement("div");v.id="tt-ref-ov",v.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const y=N.centro==="all"?new Set:new Set([N.centro]);v.innerHTML=`<div style="background:var(--surface,#fff);color:inherit;border-radius:10px;max-width:420px;width:100%;padding:20px;box-shadow:0 10px 40px rgba(0,0,0,.3);max-height:90vh;overflow:auto">
        <h3 style="margin:0 0 4px;font-size:16px;font-weight:700">Refrescar tarifas</h3>
        <p style="margin:0 0 12px;font-size:12px;opacity:.75">Elige las sucursales a ajustar al Motor de Costos. Queda como cambio sin guardar; las demás no se tocan.</p>
        <label style="display:flex;gap:8px;align-items:center;font-weight:600;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(128,128,128,.3);margin-bottom:6px"><input type="checkbox" id="tt-ref-all"> Todas</label>
        ${i.map(o=>`<label style="display:flex;gap:8px;align-items:center;font-size:13px;padding:3px 0"><input type="checkbox" class="tt-ref-c" value="${K(o.grupo)}" ${y.has(o.grupo)?"checked":""}> ${K(o.nombreTabla)}</label>`).join("")}
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px">
          <button class="sv-btn" id="tt-ref-no">Cancelar</button>
          <button class="sv-btn-p" id="tt-ref-ok">Refrescar</button></div></div>`,document.body.appendChild(v);const A=()=>[...v.querySelectorAll(".tt-ref-c")];v.querySelector("#tt-ref-all").addEventListener("change",o=>A().forEach(n=>{n.checked=o.target.checked})),v.querySelector("#tt-ref-no").addEventListener("click",()=>v.remove()),v.addEventListener("click",o=>{o.target===v&&v.remove()}),v.querySelector("#tt-ref-ok").addEventListener("click",()=>{const o=new Set(A().filter(f=>f.checked).map(f=>f.value));if(!o.size){z("Elige al menos una sucursal.","error");return}v.remove(),N.reajuste=null;const n=Ea(e,s,o);N.refrescado=!0,h(),z(n?`Propuesta ajustada al Motor de Costos en ${o.size} sucursal(es): ${n} valor(es) cambian. Revisa el impacto y guarda para aplicarla.`:"Las sucursales elegidas ya están ajustadas al Motor de Costos.","success")})}),t.querySelectorAll("[data-tcnuevo]").forEach(x=>x.addEventListener("click",()=>_(x.dataset.tcnuevo))),t.querySelectorAll("[data-tcdel]").forEach(x=>x.addEventListener("click",async()=>{const v=x.dataset.tcdel,y=(e.truckTypes||[]).find(A=>A.id===v);if(!(!y||Le(y))&&await Ce(`¿Quitar el ${y.type} de la flota de este centro?

Sale de Tarifas Rutas, Tarifas Clientes ($/Kg, Min/Max, Express), Retiro Retorno, la carga SAP y el Cotizador.`,{aceptar:"Quitar"}))try{try{await ke(e)}catch(A){console.warn("Tarifa vigente:",A.message||A)}await rt("truckTypes",v),e.truckTypes=(e.truckTypes||[]).filter(A=>A.id!==v),delete N.draft[v],z(`${y.type} quitado de la flota.`,"success"),h()}catch(A){z("No se pudo quitar: "+(A.message||A),"error")}})),t.querySelectorAll("[data-tcflag]").forEach(x=>x.addEventListener("change",async()=>{const[v,y]=x.dataset.tcflag.split("|"),A=(e.truckTypes||[]).find(o=>o.id===v);if(A){if(y==="activo"&&!x.checked&&!await Ce(`¿Desactivar el ${A.type} en este centro?

Sale de Tarifas Rutas, Tarifas Clientes ($/Kg, Min/Max, Express), la carga SAP y el Cotizador. Sigue calculándose como referencia para interpolar los camiones intermedios. Si era el camión consolidable más chico, la tarifa mínima del centro pasa al siguiente camión.`,{aceptar:"Desactivar"})){x.checked=!0;return}A[y]=x.checked,A.updated_by=Ge(),A.updated_at=new Date().toISOString(),B(e,{syncOnly:["truckTypes"]}),h()}})),t.querySelectorAll("[data-tcadd]").forEach(x=>x.addEventListener("click",()=>{const v=J(e).find(o=>o.grupo===x.dataset.tcadd),y=v&&(e.logisticsCentres||[]).find(o=>o.id===v.repId);if(!y)return;const A=Rt([y],Nt);e.truckTypes=e.truckTypes||[],e.truckTypes.push(...A),B(e,{syncOnly:["truckTypes"]}),z(`${A.length} tipo(s) de camión agregados para ${v.nombre}`),h()}))}const E=[2,3,4,5,6,7,8,9,10,12,14,15,18,20,25,28];function _(x){const v=i.find(c=>c.repId===x),y=(e.truckTypes||[]).filter(c=>c.Id_centro===x),A=y.some(c=>Ee(c)),o=y.filter(c=>!Fe(c)).map(c=>$e(c)/1e3).sort((c,S)=>c-S),n=c=>c<=3?"chico":Pt.includes(c*1e3)?"base":"proporcional",f=c=>{const S=n(c);if(S==="chico")return"Tarifa propia: KM base, costo base y tarifa km (2 y 3 t mismo valor)";if(S==="base")return"Motor de Costos";const w=o.filter(P=>P<c).pop(),k=o.find(P=>P>c);return!w&&!k?"Sin camiones de referencia en el centro":!w||!k?`Igual al camión de ${w||k} t (sin vecino ${w?"superior":"inferior"})`:`Interpolada entre ${w} t y ${k} t (${Q((c-w)/(k-w)*100)}%)`},a=E.filter(c=>!y.some(S=>$e(S)===c*1e3)&&!(c<=3&&A)),b=document.getElementById("tc-add-ov");b&&b.remove();const p=document.createElement("div");p.id="tc-add-ov",p.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const u={chico:["Chico 2–3 t","#713f12","#fef3c7"],base:["Base","#5c5f61","#eef0f2"],proporcional:["Proporcional","#1e3a8a","#dbeafe"]};p.innerHTML=`<div class="sv-card" style="background:var(--surface,#fff);max-width:760px;width:100%;max-height:90vh;overflow:auto;margin:0;padding:0;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <div class="tf-tabletitle" style="padding:16px 20px 8px"><h3>Agregar camión · ${K(v?v.nombreTabla:x)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${K(x)}</span></h3>
        <small>Elige las capacidades que opera el centro. Los intermedios toman su tarifa interpolada entre los camiones vecinos; puedes fijar valores manuales después.</small></div>
      <div style="overflow:auto;padding:0 20px"><table class="sv-table">
        <thead><tr><th style="width:36px"></th><th>Tipo camión</th><th class="r">Cap.</th><th>Tarifa</th><th>Cálculo</th></tr></thead>
        <tbody>${a.length?a.map(c=>{const S=n(c),[w,k,P]=u[S];return`<tr style="cursor:pointer" data-tcrow="${c}">
          <td><input type="checkbox" class="tc-add-c" value="${c}"></td>
          <td class="sv-b">Camión ${c} Ton</td><td class="r">${Q(c*1e3)} kg</td>
          <td><span class="sv-pill" style="background:${P};color:${k}">${w}</span></td>
          <td class="sv-sub" style="font-size:12px">${K(f(c))}</td></tr>`}).join(""):'<tr class="sv-empty"><td colspan="5">El centro ya tiene todas las capacidades disponibles.</td></tr>'}</tbody></table></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:14px 20px;border-top:1px solid rgba(128,128,128,.2);margin-top:10px">
        <span class="sv-sub" id="tc-add-n">Ningún camión seleccionado</span>
        <div style="display:flex;gap:8px"><button class="sv-btn" id="tc-add-no">Cancelar</button>
          <button class="sv-btn-p" id="tc-add-ok" disabled><span class="material-symbols-outlined">add</span>Agregar</button></div></div></div>`,document.body.appendChild(p);const C=()=>[...p.querySelectorAll(".tc-add-c")],R=()=>C().filter(c=>c.checked).map(c=>Number(c.value)),I=()=>{const c=R(),S=p.querySelector("#tc-add-ok");S.disabled=!c.length,p.querySelector("#tc-add-n").textContent=c.length?`${c.length} seleccionado(s): ${c.map(w=>w+" t").join(", ")}`:"Ningún camión seleccionado",p.querySelectorAll("[data-tcrow]").forEach(w=>{w.style.background=c.includes(Number(w.dataset.tcrow))?"#eff6ff":""})};p.querySelectorAll("[data-tcrow]").forEach(c=>c.addEventListener("click",S=>{const w=c.querySelector(".tc-add-c");S.target!==w&&(w.checked=!w.checked),w.checked&&Number(w.value)<=3&&C().forEach(k=>{k!==w&&Number(k.value)<=3&&(k.checked=!1)}),I()})),p.querySelector("#tc-add-no").addEventListener("click",()=>p.remove()),p.addEventListener("click",c=>{c.target===p&&p.remove()}),p.querySelector("#tc-add-ok").addEventListener("click",async()=>{const c=R();if(!c.length)return;p.remove();try{await ke(e)}catch(O){console.warn("Tarifa vigente:",O.message||O)}const S=Ge(),w=new Date().toISOString();e.truckTypes=e.truckTypes||[],c.forEach(O=>{const F=n(O),W=F==="proporcional"?{Kmbase:null,baseKM:null,baseRate:null,rateAjustNorm:null,rateAjustEsp:null,ratePerKm:null}:{Kmbase:0,baseKM:0,baseRate:0,rateAjustNorm:F==="chico"?0:null,ratePerKm:0};e.truckTypes.push({id:`${x}-${O}`,Id_centro:x,type:`Camión ${O} Ton`,capacityTons:`Hasta ${O} Tons`,...W,capacidad_kg:O*1e3,metodo_tarifa:F,activo:!0,uso_despacho:!0,uso_retiro:!0,consolidado:F!=="chico",express:!0,camion_sap:String(O),updated_by:S,updated_at:w})}),B(e,{syncOnly:["truckTypes"]});const k=c.filter(O=>n(O)==="proporcional").length,P=c.filter(O=>n(O)==="chico").length;z(`${c.length} camión(es) agregado(s).${k?" Los proporcionales toman su tarifa interpolada; puedes fijar valores manuales.":""}${P?" Al camión chico ingrésale KM base, costo base y tarifa km, y guarda.":""}`,"success"),h()}),I()}async function j(){const x=et(e);if(!x.length||N.guardando)return;const v=new Set(x.map(p=>p.t.id)).size,y=[...new Set(x.map(p=>p.t.Id_centro))],A=Ct(e,s),o=N.reajuste?` Incluye el reajuste polinómico de ${N.reajuste.reajuste>=0?"+":""}${Q(N.reajuste.reajuste*100,2)}% (${N.reajuste.base} → ${N.reajuste.corte}).`:"";if(!await Ce(`Actualizar tarifas de transportistas

Cambian ${x.length} ${x.length===1?"valor":"valores"} de ${v} ${v===1?"camión":"camiones"} (centros ${y.join(", ")}).${A?" "+A+".":""}${o}

El ajuste se aplica de inmediato a Tarifas Rutas (ZCAP), Tarifas Clientes ($/Kg, Min/Max, Express), Retiro Retorno, EbemaClick y el Cotizador. Queda registrada la fecha de actualización y la variación contra la tarifa vigente en Variación Tarifa.`,{aceptar:"Actualizar tarifas",icono:"warning"}))return;N.guardando=!0;try{await ke(e)}catch(p){console.warn("Tarifa vigente:",p.message||p),z("Aviso: no se pudo registrar la tarifa vigente previa ("+(p.message||p)+"). Los cambios se guardan igual.","error")}const f=Ge(),a=new Date().toISOString();x.forEach(({t:p,c:u,v:C})=>{p[u]=Number(C)||0,p.updated_by=f,p.updated_at=a});const b=["truckTypes"];if(N.reajuste){const p=s.reajuste=s.reajuste||{};p.historial=p.historial||[],p.historial.push({...N.reajuste,aplicado_at:a,aplicado_by:f,valores:x.length}),p.base=N.reajuste.corte,N.reajuste=null,b.push("tariffConfig")}N.draft={},N.refrescado=!1,N.guardando=!1,B(e,{syncOnly:b}),z(`Tarifas actualizadas el ${Me(a)} (${x.length} ${x.length===1?"valor":"valores"}). Revisa el impacto por centro en Variación Tarifa.`,"success"),h()}h()}const Ca="https://humhokvdowfqicjopbhf.supabase.co/functions/v1/cne-diesel-price";function wt(){return new Date().toISOString().slice(0,10)}function _a(t){return!t||!t.precioLitro?'<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>':t.fuente==="cne"?`<span class="inline-flex flex-col items-center px-2 py-1 rounded bg-blue-100 text-blue-800 font-label-caps text-[10px] leading-tight">
      <span class="flex items-center gap-xs"><span class="material-symbols-outlined text-[12px]">cloud_done</span> API CNE</span>${t.cneRegion?`<br><span class="font-normal text-[10px] opacity-75">${t.cneRegion} ${t.cneMes||""}/${t.cneAnio||""}</span>`:""}
    </span>`:`<span class="inline-flex items-center gap-xs px-2 py-1 rounded bg-surface-container text-secondary font-label-caps text-[10px]">
    <span class="material-symbols-outlined text-[12px]">edit</span> Manual
  </span>`}function at(t,e,s){const m=J(e),r=new Date;t.innerHTML=`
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
            ${m.map(i=>{const l=s.combustibles[i.repId]||{};let h='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>';if(l.fecha){const E=Math.floor((r-new Date(l.fecha))/864e5);h=E>21?`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">warning</span> ${E}D SIN ACTUALIZAR</span>`:`<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">VIGENTE (${E}D)</span>`}const g=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(E=>E.nombre).join(", ")}</span>`:"",d=Number(l.ivaPct)||0,$=d>0?Math.round(Number(l.precioLitro||0)/(1+d/100)):Number(l.precioLitro||0);return`<tr class="border-b border-outline-variant" data-repid="${i.repId}">
                <td class="p-md font-bold">${i.nombre}${g}</td>
                <td class="p-md w-40">${G(`combustibles.${i.repId}.precioLitro`,l.precioLitro,'data-combustible-repid="'+i.repId+'" data-combustible-field="precio"')}</td>
                <td class="p-md w-28">${G(`combustibles.${i.repId}.ivaPct`,l.ivaPct??19,'data-combustible-repid="'+i.repId+'" data-combustible-field="iva"')}</td>
                <td class="p-md w-36 text-right font-data-mono text-data-mono font-bold text-primary">${$.toLocaleString("es-CL")}</td>
                <td class="p-md w-44">${gt(`combustibles.${i.repId}.fecha`,l.fecha,`data-combustible-repid="${i.repId}" data-combustible-field="fecha"`)}</td>
                <td class="p-md text-center">${h}</td>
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
            ${pe.map(i=>{const l=s.rendimientos[i]||{};return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${(i/1e3).toLocaleString("es-CL")}.000 kg</td>
                <td class="p-md w-32">${G(`rendimientos.${i}.cargado`,l.cargado)}</td>
                <td class="p-md w-32">${G(`rendimientos.${i}.vacio`,l.vacio)}</td>
                <td class="p-md text-center font-data-mono text-data-mono">${s.ejes[i]}</td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,t.querySelectorAll("[data-combustible-repid]").forEach(i=>{i.addEventListener("change",()=>{const l=i.dataset.combustibleRepid,h=i.dataset.combustibleField;if(l){if(s.combustibles[l]||(s.combustibles[l]={}),h==="precio"){const g=String(i.value).replace(/\./g,"").replace(",","."),d=g===""?0:Number(g);s.combustibles[l].precioLitro=isNaN(d)?0:d,s.combustibles[l].fuente="manual";const $=wt();s.combustibles[l].fecha=$,delete s.combustibles[l].cneRegion,delete s.combustibles[l].cneMes,delete s.combustibles[l].cneAnio}else if(h==="iva"){const g=Number(i.value);s.combustibles[l].ivaPct=!g||isNaN(g)||g<=0?19:g}else h==="fecha"&&(s.combustibles[l].fecha=i.value,s.combustibles[l].fuente="manual");i.dataset.handled="1",B(e),at(t,e,s)}})}),document.getElementById("cne-update-btn")?.addEventListener("click",async()=>{const i=document.getElementById("cne-update-btn"),l=document.getElementById("cne-status");i.disabled=!0,i.innerHTML='<span class="material-symbols-outlined text-[16px] animate-spin">sync</span> Consultando CNE…',l.className="mb-md text-[12px] px-md py-sm rounded border bg-blue-50 border-blue-200 text-blue-800",l.textContent="Conectando con API CNE…",l.classList.remove("hidden");try{const g=await(await fetch(Ca)).json();if(!g.success)throw new Error(g.error||"Error desconocido en Edge Function");const d=g.data,$=wt();let E=0;m.forEach(_=>{const j=String(_.grupo).toUpperCase(),x=d[j];x&&(s.combustibles[_.repId]||(s.combustibles[_.repId]={}),s.combustibles[_.repId].precioLitro=x.precio,s.combustibles[_.repId].fecha=$,s.combustibles[_.repId].fuente="cne",s.combustibles[_.repId].cneRegion=x.region,s.combustibles[_.repId].cneMes=x.mes,s.combustibles[_.repId].cneAnio=x.anio,s.combustibles[_.repId].ivaPct||(s.combustibles[_.repId].ivaPct=19),E++)}),B(e),l.className="mb-md text-[12px] px-md py-sm rounded border bg-green-50 border-green-200 text-green-800",l.textContent=`✓ ${E} centros actualizados — precio CNE Diésel más reciente. Fecha de actualización: ${$}.`,at(t,e,s)}catch(h){l.className="mb-md text-[12px] px-md py-sm rounded border bg-red-50 border-red-200 text-red-800",l.textContent=`Error: ${h.message}`,i.disabled=!1,i.innerHTML='<span class="material-symbols-outlined text-[16px]">cloud_download</span> Actualizar desde CNE'}})}function jt(t,e,s){const m=J(e),r=Number(s.variables.valorUF)||0;s.soapTransversal||(s.soapTransversal={}),t.innerHTML=`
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
      <p class="text-[12px] text-secondary mb-md">Valor base mensual en UF por centro. Se convierte a CLP usando el Valor UF indexado. UF actual: <b id="seg-uf-display">${V(r)}</b></p>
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
            ${m.map(i=>{const l=Number(s.seguros[i.repId])||0,h=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(g=>g.nombre).join(", ")}</span>`:"";return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${i.nombre}${h}</td>
                <td class="p-md w-32">${G(`seguros.${i.repId}`,l)}</td>
                <td class="p-md text-right font-data-mono text-data-mono seg-clp-cell" data-uf="${l}">${V(l*r)}</td>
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
            ${pe.map(i=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${i/1e3}.000 kg</td>
                <td class="p-md w-40">${G(`soapTransversal.${i}`,s.soapTransversal[i]||0)}</td>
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
            ${pe.map(i=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${i/1e3}.000 kg</td>
                ${m.map(l=>{const h=`${l.repId}|${i}`,g=s.permisosSoap[h]||{};return`<td class="p-sm w-32">${G(`permisosSoap.${h}.permiso`,g.permiso)}</td>`}).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,document.getElementById("seg-uf-live").addEventListener("input",i=>{const l=Number(i.target.value)||0;document.getElementById("seg-uf-display").textContent=V(l),t.querySelectorAll(".seg-clp-cell").forEach(h=>{const g=Number(h.dataset.uf)||0;h.textContent=V(g*l)})}),document.getElementById("seg-uf-live").addEventListener("change",i=>{s.variables.valorUF=Number(i.target.value)||0,B(e)}),t.querySelectorAll('[data-path^="seguros."]').forEach(i=>{i.addEventListener("change",()=>{const l=Number(document.getElementById("seg-uf-live").value)||0;t.querySelectorAll(".seg-clp-cell").forEach((h,g)=>{const d=m[g];if(!d)return;const $=Number(s.seguros[d.repId])||0;h.dataset.uf=$,h.textContent=V($*l)})})}),document.getElementById("ps-csv").addEventListener("change",i=>{const l=i.target.files[0];l&&He(l,h=>{let g=0;h.forEach(d=>{const $=e.logisticsCentres.find(j=>j.id===(d.Centro_SAP||"").trim()),E=ht(d.Tipo_Camion_Kg);if(!$||!pe.includes(E))return;const _=`${ot(e,$.id)}|${E}`;s.permisosSoap[_]=s.permisosSoap[_]||{},s.permisosSoap[_].permiso=Number(d.Permiso_Circulacion)||0,g++}),B(e),z(`${g} registros de Permiso de Circulación actualizados`),jt(t,e,s)})})}function wa(t,e,s){let m=oe(e).historico||[];const r=new Set,i=(e.routes||[]).filter(a=>a.activo),l=J(e),h=new Map((e.transportZones||[]).map(a=>[a.zona,a])),g=new Map;i.forEach(a=>{a.id&&g.set(String(a.id).toUpperCase(),a),a.codigo&&g.set(String(a.codigo).toUpperCase(),a)});const d=["1001","1002","1003"],$=["1005"],E=l.find(a=>a.centroIds.some(b=>d.includes(String(b)))),_=l.find(a=>a.centroIds.some(b=>$.includes(String(b)))),j=[E?.grupo,_?.grupo].filter(Boolean),x=!!(E&&_&&E.grupo!==_.grupo),v=a=>(a||"").toLowerCase().replace(/región\s+(de\s+la\s+|de\s+los\s+|de\s+|del\s+)?/i,"").replace(/región/i,"").replace(/metro\w*/i,"metropolitana").trim();function y(a,b){if(!a||b.size===0)return!0;const p=v(a);return[...b].some(u=>p.includes(u)||u.includes(p))}function A(a,b=null){const p=new Set(a),u=a.flatMap(T=>(l.find(M=>M.grupo===T)?.centroIds||[]).map(String));x&&u.some(T=>[...d,...$].includes(T))&&j.forEach(T=>p.add(T));const C=new Set;[...p].forEach(T=>{(l.find(M=>M.grupo===T)?.centroIds||[]).forEach(M=>C.add(String(M)))});const R=i.filter(T=>(T.tipo||"").toLowerCase()!=="comuna"||T.clasificRuta!=="Regional"?!1:T.origen_grupo?p.has(T.origen_grupo):C.has(String(T.origenId))),I=new Set;R.forEach(T=>{T.id&&I.add(String(T.id).toUpperCase()),T.codigo&&I.add(String(T.codigo).toUpperCase())});const c=new Map((e.transportZones||[]).map(T=>[T.zona,T])),S=new Map;R.forEach(T=>{const D=(T.comuna||T.destino||"").trim().toLowerCase();D&&!S.has(D)&&S.set(D,T.id_zona_transporte||(T.destino||"").trim().toUpperCase())});const w=new Map;m.forEach(T=>{const D=String(T.idRuta).toUpperCase();let M=g.get(D),Z;if(M&&I.has(D))Z=M.id_zona_transporte||(M.destino||"").trim().toUpperCase()||T.idRuta;else if(M&&(M.tipo||"").toLowerCase()==="sector"){const Ae=(c.get(M.id_zona_transporte)?.comuna||"").trim().toLowerCase(),ae=Ae?S.get(Ae):null;if(!ae)return;Z=ae,M=R.find(de=>(de.id_zona_transporte||(de.destino||"").trim().toUpperCase())===ae)||M}else return;w.has(Z)||w.set(Z,{ton:0,clientes:new Set,obras:new Set,rutasByGrupo:{}});const U=w.get(Z);U.ton+=T.ton,T.idCliente&&T.idCliente!=="-"&&U.clientes.add(T.idCliente),T.idObra&&T.idObra!=="-"&&U.obras.add(T.idObra);const te=M.origen_grupo||`_id_${M.origenId}`;U.rutasByGrupo[te]||(U.rutasByGrupo[te]=M)});const k=new Map;if(x&&E&&_&&p.has(E.grupo)&&p.has(_.grupo)){const T=new Map;for(const[D,M]of w.entries()){const U=(Object.values(M.rutasByGrupo)[0]?.destino||"").trim().toUpperCase();U&&(T.has(U)||T.set(U,[]),T.get(U).push(D))}for(const D of T.values()){if(D.length<=1)continue;const M=D.find(U=>Object.keys(w.get(U).rutasByGrupo).includes(E.grupo))||D[0],Z=w.get(M);for(const U of D){if(U===M)continue;const te=w.get(U);Z.ton+=te.ton,te.clientes.forEach(be=>Z.clientes.add(be)),te.obras.forEach(be=>Z.obras.add(be)),Object.assign(Z.rutasByGrupo,te.rutasByGrupo),k.set(U,M),w.delete(U)}}}let P=0,O=0;for(const T of w.values()){const D=Object.values(T.rutasByGrupo)[0];["ISLA","EXTREMA"].includes((D?.caracteristica||"").toUpperCase())?O+=T.ton:P+=T.ton}let F=R;if(b){const T=l.find(M=>M.grupo===b),D=new Set((T?.centroIds||[]).map(String));F=R.filter(M=>M.origen_grupo?M.origen_grupo===b:D.has(String(M.origenId)))}const W=new Map;return F.forEach(T=>{const D=T.id_zona_transporte||(T.destino||"").trim().toUpperCase()||T.codigo,M=k.get(D)||D;W.has(M)||W.set(M,T)}),[...W.entries()].map(([T,D])=>{const M=w.get(T),Z=M?.ton||0;let U=D.codigo||"";if(M?.rutasByGrupo&&b){const ae=l.find(Ke=>Ke.grupo===b),de=new Set((ae?.centroIds||[]).map(String)),st=Object.entries(M.rutasByGrupo).find(([Ke,At])=>Ke===b||de.has(String(At?.origenId)));st&&(U=st[1]?.codigo||U)}const te=M?Object.values(M.rutasByGrupo):[D],be=[...new Set(te.map(ae=>ae.id).filter(Boolean))],Ae=[...new Set(te.map(ae=>ae.codigo).filter(Boolean))];return{rutaId:D.id||T,rutaCodigo:U,_allRutaIds:be,_allRutaCodigos:Ae,ruta:D,clientes:M?.clientes.size||0,obras:M?.obras.size||0,toneladas:Z,peso:(()=>{const de=["ISLA","EXTREMA"].includes((D.caracteristica||"").toUpperCase())?O:P;return de>0?Z/de:0})(),zonaTransporte:D.id_zona_transporte||"",caracteristica:D.caracteristica||"NORMAL"}}).sort((T,D)=>D.toneladas-T.toneladas||(T.ruta?.destino||"").localeCompare(D.ruta?.destino||"","es"))}const o=50;function n(a,b,p=!1){const u=a.replace(/[^a-z0-9]/gi,"_");if(!b.length)return`
      <div class="bg-surface-container-lowest border border-outline-variant p-md mb-md shadow-sm">
        <h3 class="font-body-lg font-bold text-on-surface mb-xs">${L(a)}</h3>
        <p class="text-secondary text-[12px]">Sin rutas Regional+COMUNA con zona registrada en el histórico.</p>
      </div>`;const C=b.reduce((w,k)=>w+k.toneladas,0),R=p?b:b.slice(0,o),I=!p&&b.length>o,c=b.filter(w=>w.toneladas>0).length;function S(w,k){const P=Math.min(100,w.toneladas/(b[0].toneladas||1)*100),O=(w.caracteristica||"").toUpperCase(),T=["ISLA","EXTREMA"].includes(O)?'<span class="ml-xs inline-flex px-1 py-0.5 rounded text-[9px] font-bold '+(O==="ISLA"?"bg-blue-100 text-blue-700":"bg-orange-100 text-orange-700")+'">'+O+"</span>":"";return`<tr class="border-b border-outline-variant">
        <td class="p-sm text-right text-secondary font-data-mono text-[11px]">${k+1}</td>
        <td class="p-sm font-data-mono text-[11px] text-primary font-bold">${L(w.rutaCodigo)}</td>
        <td class="p-sm">
          ${L(w.ruta?.destino||"")}
          ${T}
        </td>
        <td class="p-sm text-secondary text-[11px]">${L(w.zonaTransporte)}</td>
        <td class="p-sm text-right">${w.clientes}</td>
        <td class="p-sm text-right">${w.obras}</td>
        <td class="p-sm text-right font-data-mono text-[11px]">${w.toneladas.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
        <td class="p-sm text-right font-bold font-data-mono text-[11px]">${(w.peso*100).toFixed(2)}%</td>
        <td class="p-sm">
          ${w.toneladas>0?`<div class="w-20 h-2 bg-surface-container-high rounded-full overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:${P}%"></div></div>`:""}
        </td>
      </tr>`}return`
      <div class="border-2 border-outline-variant shadow-sm mb-xl rounded overflow-hidden" id="part-tabla-${u}">
        <div class="flex items-center justify-between px-lg pt-md pb-sm border-b-2 border-primary bg-surface-container-high">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary text-[20px]">route</span>
            <h3 class="font-headline-sm font-bold text-on-surface">${L(a)}</h3>
          </div>
          <div class="flex items-center gap-md">
            <span class="font-data-mono text-[11px] text-secondary">${c} rutas con histórico · ${C.toLocaleString("es-CL",{maximumFractionDigits:1})} ton · ${b.length} total</span>
            <button class="part-guardar-centro border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-xs rounded flex items-center gap-xs text-[11px] uppercase transition-colors" data-grupo="${L(a)}">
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
              ${R.map((w,k)=>S(w,k)).join("")}
            </tbody>
            <tfoot>
              <tr class="bg-surface-container-high border-t-2 border-outline-variant font-bold">
                <td colspan="6" class="p-sm text-right">Total histórico</td>
                <td class="p-sm text-right font-data-mono text-[11px]">${C.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
                <td class="p-sm text-right font-data-mono text-[11px]">100%</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
        ${I?`
        <div class="px-lg py-sm flex items-center gap-sm border-t border-outline-variant bg-surface-container-lowest">
          <span class="text-[11px] text-secondary">Mostrando ${o} de ${b.length} rutas (${b.length-o} sin histórico ocultas)</span>
          <button class="part-ver-todas ml-auto border border-outline-variant text-secondary hover:bg-surface-container-high px-md py-xs rounded text-[11px] uppercase" data-uid="${u}" data-nombre="${L(a)}">
            Ver todas (${b.length})
          </button>
        </div>`:""}
      </div>`}function f(){const a=m.length>0,b=[],p=new Set;l.forEach(u=>{p.has(u.grupo)||(x&&j.includes(u.grupo)?(j.forEach(C=>{const R=l.find(I=>I.grupo===C);b.push({nombre:R?.nombre||C,grupos:j,filtroGrupo:C})}),j.forEach(C=>p.add(C))):(b.push({nombre:u.nombre||u.grupo,grupos:[u.grupo]}),p.add(u.grupo)))}),console.log("[PART] gruposMostrar:",b.map(u=>u.nombre),"| hasHist:",a,"| histLen:",m.length),a&&b.forEach(u=>{const C=A(u.grupos,u.filtroGrupo||null);console.log("[PART] TABLA",u.nombre,"| filtroGrupo:",u.filtroGrupo,"| resultados:",C.length,"| primeraRuta:",C[0]?.rutaCodigo)}),t.innerHTML=`
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
        <div class="flex items-center justify-between flex-wrap gap-sm">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary">donut_large</span>
            <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Participación Rutas</h2>
            ${a?`<span class="text-[11px] text-secondary font-data-mono">${m.length.toLocaleString("es-CL")} registros · Histórico 6M</span>`:""}
          </div>
          <button id="part-sync-hist" class="border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase transition-colors">
            <span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico
          </button>
        </div>
      </div>
      ${a?b.map(u=>n(u.nombre,A(u.grupos,u.filtroGrupo||null),r.has(u.nombre))).join(""):`
      <div class="bg-amber-50 border border-amber-200 text-amber-800 text-[12px] p-md rounded">
        Sin datos históricos. Presione <b>Actualizar Histórico</b> (fuente FLETE 360, 6 meses móviles).
      </div>`}
    `,document.getElementById("part-sync-hist")?.addEventListener("click",async()=>{const u=document.getElementById("part-sync-hist");u&&(u.disabled=!0,u.textContent="Cargando...");try{const C=await ye(!0);C&&C.length>0?(m=C,oe(e).historico=C,z(`✓ Histórico actualizado: ${C.length} registros.`),f()):(z("No hay datos en caché. Cargue el CSV en Tarifas Clientes → Histórico.","error"),u&&(u.disabled=!1,u.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico'))}catch(C){z("Error: "+C.message,"error"),u&&(u.disabled=!1,u.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico')}}),t.querySelectorAll(".part-ver-todas").forEach(u=>{u.addEventListener("click",()=>{r.add(u.dataset.nombre),f()})}),t.querySelectorAll(".part-guardar-centro").forEach(u=>{u.addEventListener("click",()=>{const C=u.dataset.grupo,R=b.find(c=>c.nombre===C);if(!R)return;const I=A(R.grupos);if(!I.length){z("Sin datos para guardar.","error");return}try{s.participacionRutas=s.participacionRutas||{},I.forEach(c=>{const S={pct:Math.round(c.peso*1e4)/100,peso:c.peso,cluster:c.peso>=.3?1:c.peso>=.1?2:3,caracteristica:c.caracteristica};s.participacionRutas[c.rutaId]=S,s.participacionRutas[c.rutaCodigo]=S,(c._allRutaIds||[]).forEach(w=>{w&&(s.participacionRutas[w]=S)}),(c._allRutaCodigos||[]).forEach(w=>{w&&(s.participacionRutas[w]=S)})}),B(e),z(`✓ Participación guardada: ${I.length} rutas de ${C}.`)}catch(c){z("Error: "+c.message,"error")}})})}m.length===0?(t.innerHTML='<div class="flex items-center gap-sm text-secondary p-lg"><span class="material-symbols-outlined animate-spin">refresh</span> Cargando histórico...</div>',ye().then(a=>{a&&a.length>0&&(m=a,oe(e).historico=a),f()}).catch(()=>f())):f()}function St(t,e,s){const m=e.logisticsCentres,r=J(e),i=s.variables,l=new Date;let h="";if(i.fechaUF){const g=Math.floor((l-new Date(i.fechaUF))/864e5);g>30&&(h=`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> ${g} DÍAS SIN ACTUALIZAR</span>`)}else h='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> SIN FECHA</span>';t.innerHTML=`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-lg mb-lg">
      <!-- Valor UF y Margen -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Valor UF y Margen de Ganancia</h3>
        <div class="grid grid-cols-2 gap-md">
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">VALOR UF (CLP) ${h}</label>
            ${G("variables.valorUF",i.valorUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">FECHA ACTUALIZACIÓN UF</label>
            ${gt("variables.fechaUF",i.fechaUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">MARGEN DE GANANCIA (%)</label>
            ${G("variables.margenGanancia",i.margenGanancia)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">GPS / CELULAR (UF MENSUAL)</label>
            ${G("variables.gps.costoUF",i.gps.costoUF)}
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
            ${G("variables.chofer.diasHabiles",i.chofer.diasHabiles)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">COMISIÓN POR SERVICIO (%)</label>
            ${G("variables.chofer.comisionPct",i.chofer.comisionPct)}
          </div>
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">SUELDO MÍNIMO POR CENTRO ORIGEN (CLP)</p>
        <div class="space-y-xs">
          ${r.map(g=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${g.nombre}</span>
              ${G(`variables.chofer.sueldoMinimo.${g.repId}`,i.chofer.sueldoMinimo[g.repId])}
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
          ${G("variables.neumaticos.ciclo",i.neumaticos.ciclo)}
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE CAMBIO COMPLETO POR TIPO DE CAMIÓN</p>
        <div class="space-y-xs">
          ${pe.map(g=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${g/1e3}.000 kg</span>
              ${G(`variables.neumaticos.costos.${g}`,i.neumaticos.costos[g])}
            </div>`).join("")}
        </div>
      </div>

      <!-- Factor Ruta -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Factor Ruta (Geográfico)</h3>
        <p class="text-[12px] text-secondary mb-md">Multiplicador aplicado al Costo Ruta Total según la característica de la ruta (ver Administración de Rutas).</p>
        <div class="space-y-xs">
          ${["NORMAL","ISLA","EXTREMA"].map(g=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary font-bold">${g}</span>
              ${G(`variables.factorRuta.${g}`,i.factorRuta[g])}
            </div>`).join("")}
        </div>
      </div>
    </div>

    <!-- Mantención -->
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Mantención Vehicular</h3>
      <div class="space-y-xs mb-md max-w-xs">
        <label class="font-label-caps text-label-caps text-secondary block">CICLO BASE AJUSTABLE (KM)</label>
        ${G("variables.mantencion.ciclo",i.mantencion.ciclo)}
      </div>
      <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE MANTENCIÓN POR CENTRO ORIGEN Y TIPO DE CAMIÓN</p>
      ${xt(r,(g,d)=>`variables.mantencion.costos.${g}|${d}`,(g,d)=>(i.mantencion.costos||{})[`${g}|${d}`])}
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
      ${xt(r,(g,d)=>`kmOfrecidos.${g}|${d}`,(g,d)=>s.kmOfrecidos[`${g}|${d}`])}
    </div>

  `,document.getElementById("km-csv").addEventListener("change",g=>{const d=g.target.files[0];d&&He(d,$=>{let E=0;$.forEach(_=>{const j=m.find(v=>v.id===(_.Centro_SAP||"").trim()),x=ht(_.Tipo_Camion_Kg);!j||!pe.includes(x)||(s.kmOfrecidos[`${ot(e,j.id)}|${x}`]=Number(_.KM_Mensual)||0,E++)}),B(e),z(`${E} registros de KM Mensuales actualizados`),St(t,e,s)})})}function ee(t,e,s){const m=J(e),r=m.find(a=>a.centroIds.some(b=>["1001","1002","1003"].includes(String(b)))),i=m.find(a=>a.centroIds.some(b=>["1005"].includes(String(b)))),l=!!(r&&i),h=l?[...m.filter(a=>a!==r&&a!==i),{grupo:"__STGO_SB__",nombre:"Santiago + San Bernardo",centroIds:[...r?.centroIds||[],...i?.centroIds||[]],repId:r?.repId}].sort((a,b)=>(a.nombre||"").localeCompare(b.nombre||"","es")):m;let g=nt(e,s);if(re==="regional"?g=g.filter(a=>(a.ruta.tipo||"").toUpperCase()==="COMUNA"&&a.ruta.clasificRuta==="Regional"):re==="interregional"&&(g=g.filter(a=>a.ruta.clasificRuta==="Interregional")),q.size>0){const a=new Set(q);a.has("__STGO_SB__")&&l&&(a.delete("__STGO_SB__"),r&&a.add(r.grupo),i&&a.add(i.grupo)),g=g.filter(b=>a.has(b.ruta.origen_grupo))}l&&(q.size===0||q.has("__STGO_SB__")||q.has(r?.grupo)&&q.has(i?.grupo))&&(g=ha(g,r.grupo,i.grupo));const $=new Set(g.map(a=>a.ruta.destino||a.ruta.nombre||"").filter(Boolean));if(ce&&(g=g.filter(a=>String(a.truckType?.capKg)===ce)),we){const a=we.toLowerCase();g=g.filter(b=>(b.ruta.destino||b.ruta.nombre||"").toLowerCase().includes(a))}const E=re!=="interregional",_={};m.forEach(a=>{_[a.grupo]=a.nombre});const j=s.participacionRutas||{},x=new Map;(e.extraCosts||[]).filter(a=>a.activo!==!1).forEach(a=>{const b=`${a.zona_id}__${a.ejes}`,p=x.get(b)||{ida:0,vuelta:0};x.set(b,{ida:p.ida+(Number(a.costo_ida)||0),vuelta:p.vuelta+(Number(a.costo_vuelta)||0)})});function v(a,b){const p=b<=1e4?2:3,u=x.get(`${a.id_zona_transporte}__${p}`);return u?u.ida+u.vuelta:0}const y=["Centro","ID Ruta","Destino","Clasificación","Tipo Camión (Kg)","KM","Peajes","Comb. Ida","Comb. Vuelta","Seguros","Costos Extras","Mantención","Neumáticos","GPS","Rem. Chofer","Var. Chofer","Factor","Costo Vuelta","Costo Total","Costo/KM"],A=E?[...y,"Peso","T. Ponderada"]:y;function o(){return q.size===0?"Todos los centros":q.size===1?h.find(a=>q.has(a.grupo))?.nombre||"1 centro":`${q.size} centros seleccionados`}t.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">

      <div class="flex items-center justify-between mb-md border-b border-outline-variant pb-sm">
        <div class="flex items-center gap-sm">
          <span class="material-symbols-outlined text-primary">calculate</span>
          <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Motor de Costo — Resultados</h2>
        </div>
        <div class="flex items-center gap-sm">
          ${re!=="interregional"?`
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
        ${[["regional","Regional"],["interregional","Interregional"],["todas","Todas"]].map(([a,b])=>`
        <button class="mc-tipo-btn px-md py-xs rounded border text-[12px] font-bold uppercase transition-colors ${re===a?"bg-primary text-white border-primary":"bg-white border-outline-variant text-on-surface hover:bg-surface-container-high"}"
          data-tipo="${a}">${b}</button>`).join("")}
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
              <input type="checkbox" id="mc-c-all" ${q.size===0?"checked":""}>
              <span class="font-body-md text-body-md font-bold">Todos</span>
            </label>
            ${h.map(a=>`
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer">
              <input type="checkbox" class="mc-c-item" value="${L(a.grupo)}" ${q.has(a.grupo)?"checked":""}>
              <span class="font-body-md text-body-md">${L(a.nombre)}</span>
            </label>`).join("")}
          </div>
        </div>

        <!-- Tipo camión -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO CAMIÓN (KG)</label>
          <select id="mc-f-capkg" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="5000"  ${ce==="5000"?"selected":""}>5.000 Kg</option>
            <option value="10000" ${ce==="10000"?"selected":""}>10.000 Kg</option>
            <option value="15000" ${ce==="15000"?"selected":""}>15.000 Kg</option>
            <option value="28000" ${ce==="28000"?"selected":""}>28.000 Kg</option>
          </select>
        </div>

        <!-- Búsqueda destino (datalist filtrado por centros) -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">BUSCAR DESTINO</label>
          <input id="mc-f-comuna" type="text" list="mc-destinos-list"
            placeholder="Filtrar destino..." value="${L(we)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
          <datalist id="mc-destinos-list">
            ${[...$].sort().map(a=>`<option value="${L(a)}">`).join("")}
          </datalist>
        </div>

        <!-- Limpiar filtros -->
        <button id="mc-reset" class="border border-outline-variant px-md py-sm text-[12px] text-secondary hover:bg-surface-container-high rounded flex items-center gap-xs">
          <span class="material-symbols-outlined text-[16px]">filter_alt_off</span> Limpiar
        </button>
      </div>

      <div class="text-[12px] text-secondary mb-sm">${g.length} fila(s) encontrada(s)</div>

      <!-- Tabla -->
      <div class="bg-surface border border-outline-variant overflow-hidden rounded overflow-x-auto">
        <table class="w-full zebra-table border-collapse text-[12px]">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              ${A.map((a,b)=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase whitespace-nowrap${b>2?" text-right":""}">${a}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-data-mono text-data-mono">
            ${g.length===0?`<tr><td colspan="${A.length}" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>`:g.slice(H*Oe,(H+1)*Oe).map(a=>{const p=(j[a.ruta.id]||j[a.ruta.codigo]||(a.ruta._allCodigos||[]).reduce((k,P)=>k||j[P],null)||(a.ruta._allIds||[]).reduce((k,P)=>k||j[P],null))?.pct||0,u=Math.round((a.item11_costoKmFinal||0)*p/100),C=a._merged?(_[a.ruta.origen_grupo]||a.ruta.origen_grupo)+"+SB":_[a.ruta.origen_grupo]||a.ruta.origen_grupo,R=(a.item3_soapKm||0)+(a.item4_seguroKm||0),I=a.truckType?.capKg||a.capKg||0,c=I?I.toLocaleString("es-CL"):"—",S=v(a.ruta,I),w=a.ruta.clasificRuta==="Interregional";return`<tr class="border-b border-outline-variant${w?" bg-blue-50/30":""}">
                    <td class="p-md font-bold whitespace-nowrap">${C}</td>
                    <td class="p-md">${a.ruta.codigo}</td>
                    <td class="p-md whitespace-nowrap">${a.ruta.destino||""}</td>
                    <td class="p-md text-right">${a.ruta.clasificRuta||""}</td>
                    <td class="p-md text-right">${c}</td>
                    <td class="p-md text-right">${a.km}</td>
                    <td class="p-md text-right">${V(a.item1_peajes)}</td>
                    <td class="p-md text-right">${V(a.combIda)}</td>
                    <td class="p-md text-right">${V(a.combVuelta)}</td>
                    <td class="p-md text-right">${V(R)}</td>
                    <td class="p-md text-right ${S>0?"text-amber-700 font-bold":""}">${S>0?V(S):"—"}</td>
                    <td class="p-md text-right">${V(a.item5_mantKm)}</td>
                    <td class="p-md text-right">${V(a.item6_neumKm)}</td>
                    <td class="p-md text-right">${V(a.item7_gpsKm)}</td>
                    <td class="p-md text-right">${V(a.item8_choferBaseDiario)}</td>
                    <td class="p-md text-right">${V(a.item9_varChofer)}</td>
                    <td class="p-md text-right font-bold">${(a.factorRuta||1).toFixed(2)}</td>
                    <td class="p-md text-right">${V(a.costoVuelta)}</td>
                    <td class="p-md text-right font-bold">${V(a.item10_costoRutaTotal)}</td>
                    <td class="p-md text-right font-bold text-primary">${V(a.item11_costoKmFinal)}</td>
                    ${E?`
                    <td class="p-md text-right">${w?"—":p.toFixed(2)+"%"}</td>
                    <td class="p-md text-right">${w?"—":V(u)}</td>`:""}
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${sa(g.length,H,Oe,"mc-pag-prev","mc-pag-next")}
    </div>
  `,t.querySelectorAll(".mc-tipo-btn").forEach(a=>{a.addEventListener("click",()=>{re=a.dataset.tipo,H=0,ee(t,e,s)})});const n=document.getElementById("mc-centro-btn"),f=document.getElementById("mc-centro-panel");n?.addEventListener("click",a=>{a.stopPropagation(),f.classList.toggle("hidden")}),document.addEventListener("click",()=>f?.classList.add("hidden"),{once:!0}),document.getElementById("mc-c-all")?.addEventListener("change",()=>{q.clear(),t.querySelectorAll(".mc-c-item").forEach(a=>a.checked=!1),H=0,ee(t,e,s)}),t.querySelectorAll(".mc-c-item").forEach(a=>{a.addEventListener("change",()=>{q.clear(),t.querySelectorAll(".mc-c-item:checked").forEach(b=>q.add(b.value)),H=0,ee(t,e,s)})}),document.getElementById("mc-f-capkg")?.addEventListener("change",a=>{ce=a.target.value,H=0,ee(t,e,s)}),document.getElementById("mc-f-comuna")?.addEventListener("input",a=>{const b=a.target.selectionStart;we=a.target.value,H=0,ee(t,e,s);const p=document.getElementById("mc-f-comuna");p&&(p.focus(),p.setSelectionRange(b,b))}),document.getElementById("mc-reset")?.addEventListener("click",()=>{q.clear(),ce="",we="",H=0,ee(t,e,s)}),document.getElementById("mc-pag-prev")?.addEventListener("click",()=>{H=Math.max(0,H-1),ee(t,e,s)}),document.getElementById("mc-pag-next")?.addEventListener("click",()=>{H=Math.min(Math.ceil(g.length/Oe)-1,H+1),ee(t,e,s)}),document.getElementById("mc-actualizar")?.addEventListener("click",async()=>{const a=document.getElementById("mc-actualizar");a&&(a.disabled=!0,a.textContent="Calculando...");try{if(!oe(e).historico?.length){const C=await ye();C?.length&&(oe(e).historico=C)}const b=Ve(e);b&&Object.keys(b).length>0&&(s.participacionRutas=b,B(e));const p=q.size===1?[...q][0]:"",u=Be(e,s,p);z(`Tarifas actualizadas — ${u.size} tipo(s) de camión sincronizado(s)`),ee(t,e,s)}finally{a&&(a.disabled=!1,a.textContent="Actualizar Tarifas")}}),document.getElementById("mc-export")?.addEventListener("click",()=>{const a=[...y,...E?["Peso_Pct","Tarifa_Ponderada"]:[]],b=g.map(p=>{const u=p._merged?(_[p.ruta.origen_grupo]||p.ruta.origen_grupo)+"+SB":_[p.ruta.origen_grupo]||p.ruta.origen_grupo,R=(j[p.ruta.id]||j[p.ruta.codigo]||(p.ruta._allCodigos||[]).reduce((O,F)=>O||j[F],null)||(p.ruta._allIds||[]).reduce((O,F)=>O||j[F],null))?.pct||0,I=Math.round((p.item11_costoKmFinal||0)*R/100),c=(p.item3_soapKm||0)+(p.item4_seguroKm||0),S=p.truckType?.capKg||p.capKg||0,w=v(p.ruta,S),k=p.ruta.clasificRuta==="Interregional",P=[u,p.ruta.codigo,p.ruta.destino||"",p.ruta.clasificRuta||"",S||"",p.km,Math.round(p.item1_peajes),Math.round(p.combIda||0),Math.round(p.combVuelta||0),Math.round(c),Math.round(w),Math.round(p.item5_mantKm),Math.round(p.item6_neumKm),Math.round(p.item7_gpsKm),Math.round(p.item8_choferBaseDiario),Math.round(p.item9_varChofer),(p.factorRuta||1).toFixed(2),Math.round(p.costoVuelta||0),Math.round(p.item10_costoRutaTotal),Math.round(p.item11_costoKmFinal)];return E&&P.push(k?"":R.toFixed(2),k?"":I),P});Ne(`motor_costo_${re}_${Date.now()}.csv`,Re(a,b)),z("CSV exportado")})}export{rs as gruposReajuste,is as proponerReajusteCamiones,ns as reajusteCamionesFilas,na as renderTariffTransportView,Ba as setActiveSub};
