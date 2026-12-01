import{getDatabase as Mt,saveDatabase as F,getCentreName as Te,getTariffConfig as Pt,getClientTariffConfig as re,truckCapKg as ke,getOrigenGroups as Q,getGroupRepId as nt,buildTruckTypes as Ot,TRUCK_BASE_TYPES as zt,loadHistoricoFlete360 as Ee,deleteRow as it}from"./data.js?v=99b844b255";import{CAP_LIST as ue,calcularMatrizCostos as lt,calcularCostoRuta as Dt}from"./tarifas-engine.js?v=6a4e66f577";import{formatCLP as V,parseCSV as qe,showAlert as B,toCSV as Ne,downloadFile as Re,escapeHtml as M}from"./utils.js";import{supabase as Bt}from"./supabase-client.js?v=fd17fd7d20";import{getField as W}from"./zonas-transporte.js?v=ae3cbe6686";import{renderZcapView as ct,calcZcapRow as dt}from"./zcap.js?v=384543f7e6";import{capKgRow as Ce,esBase as Le,esChico as _e,esProporcional as Ge,interpolarComponentes as pt,etiquetaMetodo as Vt,CAPS_BASE as Kt}from"./flota.js?v=bf24405fb4";import{can as ut}from"./permisos.js?v=a8b193e9fb";import{renderPeajesV2 as He,setPeajesTab as mt,renderCombustiblesV2 as Ut,renderSegurosV2 as Ft,renderCostosExtrasV2 as qt,renderVariablesV2 as Gt,renderMotorV2 as Ht}from"./tarifas-insumos.js?v=c48bf9f65f";import{esc as K,fmt as Z,clp as xe,numIn as bt,wireNumIns as Zt,rerenderKeepFocus as ft,debounce as Jt,chainHtml as Xt,wireChain as gt,changesBarHtml as Qt,wireChangesBar as Wt,textoImpacto as Yt,setParamPill as ea,usuarioSesion as ta}from"./tarifas-ui.js?v=00c1967c3d";import{confirmar as Ze}from"./confirmar.js?v=84d7f13f40";import{cargarVigente as aa,vigenteCache as Je,onVigente as sa,asegurarVigente as xt,wireAvisoCamiones as oa,valorParam as ht,ultimaActualizacion as vt,fechaHora as me,usuarioCorto as yt,estilosVigente as ra,diffCamiones as na}from"./tarifa-vigente.js?v=e467e081b5";window.addEventListener("db_sync_error",a=>{const e=a.detail||"Error desconocido";typeof B=="function"&&B("Error al guardar en servidor: "+e+". Los cambios están guardados localmente pero podrían perderse al recargar.","error")});let ee="peajes";function Ha(a){ee=a}let Za="",we="",be="",se=!1,le=!1,Me="",he="",ce=!1,ve=!1,Ja="",Xa="",Qa="",ne="regional",q=new Set,de="",je="",X=0,Wa="",Ya="",es="",ts="",as=0,ss=0;const Pe=50;function ia(a,e,o,f,n){if(a<=o)return"";const i=Math.ceil(a/o),c=e*o+1,b=Math.min((e+1)*o,a),g=e===0?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer",u=e>=i-1?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer";return`<div class="flex items-center justify-between mt-sm pt-sm border-t border-outline-variant text-[12px] text-secondary">
    <span>${c.toLocaleString("es-CL")}–${b.toLocaleString("es-CL")} de ${a.toLocaleString("es-CL")} filas</span>
    <div class="flex items-center gap-xs">
      <button id="${f}" class="px-sm py-xs border border-outline-variant rounded ${g}" ${e===0?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_left</span>
      </button>
      <span class="px-sm">Pág. ${e+1} / ${i}</span>
      <button id="${n}" class="px-sm py-xs border border-outline-variant rounded ${u}" ${e>=i-1?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_right</span>
      </button>
    </div>
  </div>`}function la(a,e,o){const f=e.split(".");let n=a;for(let i=0;i<f.length-1;i++)(typeof n[f[i]]!="object"||n[f[i]]===null)&&(n[f[i]]={}),n=n[f[i]];n[f[f.length-1]]=o}function os(a,e,o){const f=e.split(".");let n=a;for(const i of f){if(n==null)return o;n=n[i]}return n===void 0?o:n}const Se="w-full border border-[#CED4DA] p-xs font-data-mono text-data-mono text-right focus:border-primary focus:ring-0 transition-all bg-white rounded";function G(a,e,o=""){const f=Number(e??0),n=isNaN(f)?"0":f.toLocaleString("es-CL",{maximumFractionDigits:6});return`<input type="text" inputmode="decimal" class="${Se}" data-path="${a}" data-numeric="1" value="${n}" ${o}>`}function $t(a,e,o=""){return`<input type="date" class="${Se} text-left" data-path="${a}" value="${e||""}" ${o}>`}function rs(a,e,o=""){return`<input type="text" class="${Se} text-left" data-path="${a}" value="${e||""}" ${o}>`}function Et(a,e,o){return`
    <div class="bg-surface border border-outline-variant overflow-x-auto rounded">
      <table class="w-full zebra-table border-collapse">
        <thead>
          <tr class="bg-surface-container-high text-left border-b border-outline-variant">
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo Camión</th>
            ${a.map(f=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${f.nombre}</th>`).join("")}
          </tr>
        </thead>
        <tbody class="font-body-md text-body-md">
          ${ue.map(f=>`
            <tr class="border-b border-outline-variant">
              <td class="p-md font-bold font-data-mono text-data-mono">${f/1e3}.000 kg</td>
              ${a.map(n=>`<td class="p-sm w-28">${G(e(n.repId,f),o(n.repId,f))}</td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}function Xe(a,e){const o=new FileReader;o.onload=f=>e(qe(f.target.result)),o.readAsText(a,"UTF-8")}function Ct(a){let e=Number(String(a).replace(/[^\d.]/g,""));return e?(e<=28&&(e=e*1e3),e):0}const ca=["peajes","peajes-inter","concesiones"];function da(a){const e=Mt(),o=Pt(e),f=ca.includes(ee),n=["camiones","zcap","peajes","peajes-inter","concesiones","combustibles","seguros","costos-extras","variables","resultados","resultados-inter","variacion","reajuste","contratos"];if(xt(e).catch(c=>console.warn("Tarifa vigente:",c.message||c)),n.includes(ee)){a.innerHTML='<div id="tt-content"></div>';const c=document.getElementById("tt-content");switch(ee){case"camiones":Tt(c,e,o);break;case"zcap":ct(c);break;case"variacion":import("./variacion-tarifa.js?v=d79b8bf6da").then(b=>b.renderVariacionTarifa(c)).catch(b=>{console.error(b),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Variación Tarifa: ${M(b.message||String(b))}</div>`});break;case"reajuste":import("./reajuste-tarifa.js?v=d572f27656").then(b=>b.renderReajusteTarifa(c)).catch(b=>{console.error(b),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Reajuste Polinómico: ${M(b.message||String(b))}</div>`});break;case"contratos":import("./contratos.js?v=d572f27656").then(b=>b.renderContratos(c)).catch(b=>{console.error(b),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Contratos: ${M(b.message||String(b))}</div>`});break;case"peajes":He(c,e,o);break;case"peajes-inter":mt("inter"),He(c,e,o);break;case"concesiones":mt("conc"),He(c,e,o);break;case"combustibles":Ut(c,e,o);break;case"seguros":Ft(c,e,o);break;case"costos-extras":qt(c,e,o);break;case"variables":Gt(c,e,o);break;default:Ht(c,e,o,{onActualizarPonderados:()=>_a(e,o)})}if(ee==="camiones"||ee==="resultados"){const b=ee;Ca(e,o).then(g=>{g&&ee===b&&a.isConnected&&da(a)}).catch(g=>console.warn("Participación automática:",g.message||g))}return}a.innerHTML=`
    <div class="mb-xl">
      <h1 class="font-headline-lg text-headline-lg text-on-surface">Administrador de Tarifas Transporte</h1>
      <p class="font-body-lg text-body-lg text-secondary">Gestione las variables operacionales y monetarias que alimentan el motor de costos (ZCAP) por ruta y tipo de camión.</p>
    </div>

    ${f?`
    <div class="flex gap-sm mb-lg border-b border-outline-variant pb-sm overflow-x-auto" id="tt-subtabs">
      ${Qe("peajes","toll","Peajes Regionales")}
      ${Qe("peajes-inter","alt_route","Peajes Interregionales")}
      ${Qe("concesiones","account_balance","Administrador de Concesiones")}
    </div>`:""}

    <div id="tt-content"></div>
  `,f&&document.querySelectorAll(".tt-subtab").forEach(c=>{c.addEventListener("click",()=>{ee=c.dataset.sub,i()})}),i();function i(){document.querySelectorAll(".tt-subtab").forEach(b=>{b.className=b.dataset.sub===ee?"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-primary text-white cursor-pointer whitespace-nowrap":"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary hover:text-primary cursor-pointer whitespace-nowrap"});const c=document.getElementById("tt-content");switch(ee){case"peajes":ba(c,e,o);break;case"peajes-inter":$e(c,e,o);break;case"concesiones":ma(c,e,o);break;case"camiones":Tt(c,e,o);break;case"combustibles":ot(c,e,o);break;case"seguros":Nt(c,e,o);break;case"costos-extras":_t(c,e,o);break;case"participacion":Ta(c,e,o);break;case"variables":Rt(c,e,o);break;case"resultados":ne="regional",X=0,te(c,e,o);break;case"resultados-inter":ne="interregional",X=0,te(c,e,o);break;case"zcap":ct(c);break}c._hasChangeListener||(c._hasChangeListener=!0,c.addEventListener("change",b=>{const g=b.target.dataset.path;if(!g)return;if(b.target.dataset.handled==="1"){delete b.target.dataset.handled;return}let u=b.target.value;b.target.type==="number"?u=u===""?0:Number(u):b.target.dataset.numeric&&(u=u===""?0:Number(String(u).replace(/\./g,"").replace(",",".")),isNaN(u)&&(u=0)),la(o,g,u),F(e)}))}}const pa=["BARCAZA","TRAVESÍA","ACARREO","PEAJE ESPECIAL","PERNOCTE","ESCOLTA","DESCARRILAMIENTO","FLETE ESPECIAL"],ua={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"};function _t(a,e,o){const f=Q(e),n=(e.routes||[]).filter(r=>r.activo);e.extraCosts=e.extraCosts||[];const i=new Map((e.transportZones||[]).map(r=>[r.zona,r]));let c=window._ceFiltroCentro||"",b=window._ceFiltroBuscar||"",g=window._ceFiltroEjes||"";function u(r){let d=n.filter(l=>l.id_zona_transporte);if(r){const l=f.find(m=>m.grupo===r),x=l?l.centroIds:[];d=d.filter(m=>x.includes(m.origenId)||m.origen_grupo===r)}const t=new Set;return d.filter(l=>t.has(l.id_zona_transporte)?!1:(t.add(l.id_zona_transporte),!0)).map(l=>{const x=i.get(l.id_zona_transporte);return{id:l.id_zona_transporte,label:x&&(x.denominacion||x.comuna)||l.id_zona_transporte}}).sort((l,x)=>l.label.localeCompare(x.label))}function E(r){const d=i.get(r);return d&&(d.denominacion||d.comuna)||r}function w(){let r=e.extraCosts.filter(d=>d.activo!==!1);if(c){const d=new Set(u(c).map(t=>t.id));r=r.filter(t=>d.has(t.zona_id))}if(g&&(r=r.filter(d=>Number(d.ejes)===Number(g))),b){const d=b.toLowerCase();r=r.filter(t=>E(t.zona_id).toLowerCase().includes(d)||t.zona_id?.toLowerCase().includes(d))}return r}function C(){window._ceFiltroCentro=c,window._ceFiltroBuscar=b,window._ceFiltroEjes=g,_t(a,e,o)}const A=w(),_=e.extraCosts.filter(r=>r.activo!==!1).length,R=[...new Set(e.extraCosts.filter(r=>r.activo!==!1).map(r=>r.zona_id))].length,h=A.reduce((r,d)=>r+(Number(d.costo_ida)||0)+(Number(d.costo_vuelta)||0),0),S=f.map(r=>({id:r.grupo,nombre:r.nombre}));a.innerHTML=`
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${_}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Zonas con Costos Extras</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${R}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Total Visible (Ida + Vuelta)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-primary">${V(h)}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="ce-f-centro" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${S.map(r=>`<option value="${M(r.id)}" ${r.id===c?"selected":""}>${M(r.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">BUSCAR ZONA</label>
          <input id="ce-f-buscar" type="text" placeholder="Nombre o código de zona…" value="${M(b)}"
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
            ${A.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay costos extras registrados. Usa "Agregar Ítem" para crear uno.</td></tr>':A.map(r=>{const d=(Number(r.costo_ida)||0)+(Number(r.costo_vuelta)||0),t=E(r.zona_id);return`<tr class="border-b border-outline-variant">
                    <td class="p-md font-data-mono text-data-mono text-secondary">${M(r.zona_id||"—")}</td>
                    <td class="p-md font-bold">${M(t)}</td>
                    <td class="p-md">${ua[r.ejes]||r.ejes}</td>
                    <td class="p-md">
                      <span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[11px]">
                        ${M(r.item||"—")}
                      </span>
                    </td>
                    <td class="p-md text-right font-data-mono text-data-mono">${V(r.costo_ida)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono">${V(r.costo_vuelta)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono font-bold">${V(d)}</td>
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
  `,a.querySelector("#ce-f-centro")?.addEventListener("change",r=>{c=r.target.value,C()}),a.querySelector("#ce-f-ejes")?.addEventListener("change",r=>{g=r.target.value,C()}),a.querySelector("#ce-f-buscar")?.addEventListener("input",r=>{const d=r.target.selectionStart;b=r.target.value,C();const t=a.querySelector("#ce-f-buscar");t&&(t.focus(),t.setSelectionRange(d,d))}),a.querySelector("#ce-agregar")?.addEventListener("click",()=>s(null)),a.querySelectorAll(".ce-editar").forEach(r=>{r.addEventListener("click",()=>{const d=e.extraCosts.find(t=>t.id===r.dataset.ceId);d&&s(d)})}),a.querySelectorAll(".ce-eliminar").forEach(r=>{r.addEventListener("click",async()=>{if(!await Ze("¿Eliminar este ítem de costo extra?"))return;const d=r.dataset.ceId;e.extraCosts=e.extraCosts.filter(t=>t.id!==d),F(e,{syncOnly:["extraCosts"]}),it("extraCosts",d).catch(t=>console.error("Error al borrar costo extra en Supabase:",t.message||t)),C()})});function s(r){const d=!r,t=u(""),l=document.createElement("div");l.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",l.innerHTML=`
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
              ${t.map(x=>`<option value="${M(x.id)}" ${r&&r.zona_id===x.id?"selected":""}>${M(x.id)} — ${M(x.label)}</option>`).join("")}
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
    `,document.body.appendChild(l),l.querySelector("#ce-m-cancel").addEventListener("click",()=>l.remove()),l.querySelector("#ce-m-save").addEventListener("click",()=>{const x=l.querySelector("#ce-m-zona").value.trim(),m=Number(l.querySelector("#ce-m-ejes").value),v=l.querySelector("#ce-m-item").value.trim().toUpperCase(),N=Number(l.querySelector("#ce-m-ida").value)||0,j=Number(l.querySelector("#ce-m-vuelta").value)||0;if(!x){alert("Selecciona una zona de transporte.");return}if(!v){alert("Ingresa un ítem de costo (ej: BARCAZA).");return}const y=new Date().toISOString();d?e.extraCosts.push({id:`ce_${x}_${m}_${Date.now()}`,zona_id:x,ejes:m,item:v,costo_ida:N,costo_vuelta:j,activo:!0,created_at:y,updated_at:y}):Object.assign(r,{zona_id:x,ejes:m,item:v,costo_ida:N,costo_vuelta:j,updated_at:y}),F(e),l.remove(),C()})}}function Qe(a,e,o){return`<button class="tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary cursor-pointer whitespace-nowrap" data-sub="${a}">
    <span class="material-symbols-outlined text-[16px]">${e}</span> ${o}
  </button>`}const We={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"},ye=500;function Oe(a,e,o){return(a.routeTolls||[]).find(f=>f.route_id===e&&Number(f.ejes)===o)}function ze(a,e,o,f){return`<input type="number" step="any" class="${Se}" data-toll-route="${a}" data-toll-ejes="${e}" data-toll-field="${o}" value="${f??0}">`}const Ye=[{nombre:"COPSA",ruta:"Ruta 5 Norte",tramo:"Los Vilos – La Serena",region:"Coquimbo",tipo:"Autopista",activa:!0},{nombre:"COVICORVI",ruta:"Ruta 5 Norte",tramo:"La Serena – Vallenar",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Nuevo Camino",ruta:"Ruta 5 Norte",tramo:"Vallenar – Caldera",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Autopista del Itata",ruta:"Ruta 5 Sur",tramo:"Talca – Chillán",region:"Maule / Ñuble",tipo:"Autopista",activa:!0},{nombre:"Ruta del Maipo",ruta:"Ruta 5 Sur",tramo:"Chillán – Collipulli",region:"Ñuble / La Araucanía",tipo:"Autopista",activa:!0},{nombre:"COVISUR",ruta:"Ruta 5 Sur",tramo:"Collipulli – Temuco",region:"La Araucanía",tipo:"Autopista",activa:!0},{nombre:"Ruta de la Araucanía",ruta:"Ruta 5 Sur",tramo:"Temuco – Río Bueno",region:"La Araucanía / Los Ríos",tipo:"Autopista",activa:!0},{nombre:"Ruta de los Ríos",ruta:"Ruta 5 Sur",tramo:"Río Bueno – Puerto Montt",region:"Los Ríos / Los Lagos",tipo:"Autopista",activa:!0},{nombre:"Autopista Central",ruta:"Ruta 5 / Norte-Sur",tramo:"Autopista Urbana Norte-Sur",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Costanera Norte",ruta:"Ruta 78",tramo:"Costanera Norte expreso",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Vespucio Norte Express",ruta:"Américo Vespucio Norte",tramo:"Avenida Las Rejas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Américo Vespucio Sur Express",ruta:"Américo Vespucio Sur",tramo:"Lo Ovalle – Príncipe de Gales",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Autopista Vespucio Oriente",ruta:"Américo Vespucio Oriente",tramo:"Las Vizcachas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Túnel San Cristóbal",ruta:"Ruta Sin Número",tramo:"Providencia – Recoleta",region:"Región Metropolitana",tipo:"Túnel",activa:!0},{nombre:"Acceso Nororiente",ruta:"Ruta G-21",tramo:"Príncipe de Gales – Av. El Golf",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Rutas del Pacífico",ruta:"Ruta 68",tramo:"Santiago – Valparaíso / Viña",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Litoral Central",ruta:"Ruta 68",tramo:"Casablanca – Larapinta",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Autopista Los Libertadores",ruta:"Ruta 57 CH",tramo:"Santiago – Los Andes",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Túnel El Melón",ruta:"Ruta 60 CH",tramo:"Nogales – Calera (Túnel)",region:"Valparaíso",tipo:"Túnel",activa:!0},{nombre:"Autopista del Sol",ruta:"Ruta 78",tramo:"Santiago – San Antonio",region:"Región Metropolitana",tipo:"Autopista",activa:!0},{nombre:"Variante Melipilla",ruta:"Ruta 78",tramo:"Santiago – Melipilla",region:"Región Metropolitana",tipo:"Autopista",activa:!0}];function ma(a,e,o){o.concesionesVariacion=o.concesionesVariacion||{};const f=[...new Set(Ye.map(E=>E.region))];let n="",i="",c="",b={};function g(E){return new Set((o.peajes||[]).filter(w=>w.concesionaria===E).map(w=>w.rutaId)).size}function u(){let E=Ye.filter(_=>{if(n&&_.region!==n||i&&_.tipo!==i)return!1;if(c){const R=c.toLowerCase();if(!_.nombre.toLowerCase().includes(R)&&!_.tramo.toLowerCase().includes(R)&&!_.ruta.toLowerCase().includes(R))return!1}return!0});const w=[...new Set(Ye.map(_=>_.tipo))],C=_=>_==="Urbana TAG"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">TAG</span>':_==="Túnel"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">TÚNEL</span>':'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">AUTOPISTA</span>',A=Object.keys(o.concesionesVariacion).some(_=>o.concesionesVariacion[_]);a.innerHTML=`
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
          ${A?`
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
              ${f.map(_=>`<option value="${M(_)}" ${n===_?"selected":""}>${M(_)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">TIPO</label>
            <select id="con-f-tipo" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-40">
              <option value="">Todos</option>
              ${w.map(_=>`<option value="${M(_)}" ${i===_?"selected":""}>${M(_)}</option>`).join("")}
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
              ${E.length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>':E.map((_,R)=>{const h=o.concesionesVariacion[_.nombre]??"",S=g(_.nombre),s=h!==""&&Number(h)!==0;return`
                  <tr class="border-b border-outline-variant ${R%2===0?"":"bg-surface-container-lowest"}">
                    <td class="p-md font-bold text-on-surface">${M(_.nombre)}</td>
                    <td class="p-md font-data-mono text-data-mono text-secondary">${M(_.ruta)}</td>
                    <td class="p-md">${M(_.tramo)}</td>
                    <td class="p-md text-secondary">${M(_.region)}</td>
                    <td class="p-md">${C(_.tipo)}</td>
                    <td class="p-md text-right">
                      ${S>0?`<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-container-high text-secondary">${S}</span>`:'<span class="text-secondary">—</span>'}
                    </td>
                    <td class="p-md text-center">
                      <div class="flex items-center justify-center gap-xs">
                        <input
                          type="number" step="0.1" min="0" max="100"
                          placeholder="0.0"
                          value="${M(String(h))}"
                          data-nombre="${M(_.nombre)}"
                          class="con-var-input border border-[#CED4DA] p-xs font-data-mono text-data-mono bg-white w-20 text-right ${s?"border-amber-400 bg-amber-50":""}">
                        <span class="text-secondary font-bold">%</span>
                        ${s?`<span class="inline-flex px-1 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700">+${Number(h).toFixed(1)}%</span>`:""}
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
    `,a.querySelector("#con-f-region")?.addEventListener("change",_=>{n=_.target.value,u()}),a.querySelector("#con-f-tipo")?.addEventListener("change",_=>{i=_.target.value,u()}),a.querySelector("#con-f-buscar")?.addEventListener("input",_=>{const R=_.target.selectionStart;c=_.target.value,u();const h=a.querySelector("#con-f-buscar");h&&(h.focus(),h.setSelectionRange(R,R))}),a.querySelectorAll(".con-var-input").forEach(_=>{_.addEventListener("change",R=>{b[R.target.dataset.nombre]=R.target.value===""?null:Number(R.target.value)})}),a.querySelector("#con-guardar")?.addEventListener("click",()=>{a.querySelectorAll(".con-var-input").forEach(_=>{b[_.dataset.nombre]=_.value===""?null:Number(_.value)}),Object.entries(b).forEach(([_,R])=>{R===null||R===0?delete o.concesionesVariacion[_]:o.concesionesVariacion[_]=R}),b={},F(e),B("✓ Variaciones de concesiones guardadas"),u()})}u()}function ba(a,e,o){ie(a,e,o)}function ie(a,e,o){const f=(e.routes||[]).filter(s=>s.activo&&s.clasificRuta==="Regional"&&(s.tipo||"").toUpperCase()==="COMUNA"),n=Q(e),i=n.map(s=>({id:s.grupo,nombre:s.nombre})),c=new Map((e.transportZones||[]).map(s=>[s.zona,s])),b=be?(()=>{const s=n.find(r=>r.grupo===be);return s?f.filter(r=>r.origen_grupo?r.origen_grupo===s.grupo:s.centroIds.includes(r.origenId)):f})():f,g=[...new Map(b.map(s=>{const r=c.get(s.id_zona_transporte);return r?{id:r.zona,label:r.denominacion||r.zona}:null}).filter(Boolean).map(s=>[s.id,s])).values()].sort((s,r)=>s.label.localeCompare(r.label));let u=[];if(f.forEach(s=>{[2,3].forEach(r=>{u.push({ruta:s,ejes:r,toll:Oe(e,s.id,r)})})}),we&&(u=u.filter(s=>s.ruta.id_zona_transporte===we)),be){const s=n.find(r=>r.grupo===be);s&&(u=u.filter(r=>r.ruta.origen_grupo?r.ruta.origen_grupo===s.grupo:s.centroIds.includes(r.ruta.origenId)))}const E=u,w=[...new Set(E.map(s=>s.ruta.id))],C=E.filter(s=>!s.toll||!s.toll.calculado_en).length,A=E.filter(s=>s.toll&&s.toll.needs_review).length,_=w.length,R=E.length;le?u=u.filter(s=>s.toll&&s.toll.needs_review):se&&(u=u.filter(s=>!s.toll||!s.toll.calculado_en));const h=u.length,S=u.slice(0,ye);a.innerHTML=`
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
        <button id="pj-kpi-todas" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${!se&&!le?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Rutas Registradas</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${_}</p>
        </button>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${R}</p>
        </div>
        <button id="pj-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${se?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${C}</p>
        </button>
        <button id="pj-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${le?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${A>0?"text-primary":"text-on-surface"}">${A}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pj-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${g.map(s=>`<option value="${M(s.id)}" ${s.id===we?"selected":""}>${M(s.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pj-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${i.map(s=>`<option value="${M(s.id)}" ${s.id===be?"selected":""}>${M(s.nombre)}</option>`).join("")}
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
            ${S.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas que coincidan con los filtros.</td></tr>':S.map(({ruta:s,ejes:r,toll:d})=>{const t=n.find(j=>j.grupo===s.origen_grupo)||n.find(j=>j.centroIds.includes(s.origenId)),l=t?t.nombre:Te(e,s.origenId)||"",x=s.km!=null?s.km.toFixed(1)+" KM":"—";let m;return!d||!d.calculado_en?m='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':d.notFound||d.not_found?m='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':d.needs_review?m='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':m='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${d&&(d.notFound||d.not_found)?"border-b border-outline-variant bg-amber-50":d&&d.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${M(s.codigo||"")}</td>
                  <td class="p-md">${M(l)}</td>
                  <td class="p-md">${M(s.destino||"")}</td>
                  <td class="p-md">${We[r]}</td>
                  <td class="p-md w-32">
                    ${ze(s.id,r,"peaje_ida",d?d.peaje_ida:0)}
                    ${d&&(d.mainline_ida||d.ramp_ida||d.electronic_ida)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${d.mainline_ida?`<span title="Troncal">T:${V(d.mainline_ida)}</span> `:""}${d.ramp_ida?`<span title="Lateral">L:${V(d.ramp_ida)}</span> `:""}${d.electronic_ida?`<span title="TAG">E:${V(d.electronic_ida)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md w-32">
                    ${ze(s.id,r,"peaje_vuelta",d?d.peaje_vuelta:0)}
                    ${d&&(d.mainline_vuelta||d.ramp_vuelta||d.electronic_vuelta)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${d.mainline_vuelta?`<span title="Troncal">T:${V(d.mainline_vuelta)}</span> `:""}${d.ramp_vuelta?`<span title="Lateral">L:${V(d.ramp_vuelta)}</span> `:""}${d.electronic_vuelta?`<span title="TAG">E:${V(d.electronic_vuelta)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md text-right font-data-mono text-data-mono">${x}</td>
                  <td class="p-md text-center">${m}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${h>ye?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${ye} de ${h} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(s=>{s.addEventListener("change",r=>{const d=r.target.dataset.tollRoute,t=Number(r.target.dataset.tollEjes),l=r.target.dataset.tollField,x=r.target.value===""?0:Number(r.target.value);let m=Oe(e,d,t);m||(m={id:`tj_${d}_${t}`,route_id:d,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(m)),m[l]=x,m.needs_review=!1,m.updated_at=new Date().toISOString(),F(e)})}),document.getElementById("pj-f-comuna").addEventListener("change",s=>{we=s.target.value,ie(a,e,o)}),document.getElementById("pj-f-origen").addEventListener("change",s=>{be=s.target.value,ie(a,e,o)}),document.getElementById("pj-f-pend").addEventListener("change",s=>{se=s.target.checked,ie(a,e,o)}),document.getElementById("pj-kpi-todas").addEventListener("click",()=>{se=!1,le=!1,we="",be="",ie(a,e,o)}),document.getElementById("pj-kpi-pendientes").addEventListener("click",()=>{se=!se,se&&(le=!1),ie(a,e,o)}),document.getElementById("pj-kpi-revision").addEventListener("click",()=>{le=!le,le&&(se=!1),ie(a,e,o)}),document.getElementById("pj-export").addEventListener("click",()=>ga(e,u))}function $e(a,e,o){const f=(e.routes||[]).filter(s=>s.activo&&s.clasificRuta==="Interregional"&&(s.tipo||"").toUpperCase()==="COMUNA"),n=Q(e),i=n.map(s=>({id:s.grupo,nombre:s.nombre})),c=new Map((e.transportZones||[]).map(s=>[s.zona,s])),b=he?(()=>{const s=n.find(r=>r.grupo===he);return s?f.filter(r=>r.origen_grupo?r.origen_grupo===s.grupo:s.centroIds.includes(r.origenId)):f})():f,g=[...new Map(b.map(s=>{const r=c.get(s.id_zona_transporte);return r?{id:r.zona,label:r.denominacion||r.zona}:null}).filter(Boolean).map(s=>[s.id,s])).values()].sort((s,r)=>s.label.localeCompare(r.label));let u=[];if(f.forEach(s=>{[2,3].forEach(r=>{u.push({ruta:s,ejes:r,toll:Oe(e,s.id,r)})})}),Me&&(u=u.filter(s=>s.ruta.id_zona_transporte===Me)),he){const s=n.find(r=>r.grupo===he);s&&(u=u.filter(r=>r.ruta.origen_grupo?r.ruta.origen_grupo===s.grupo:s.centroIds.includes(r.ruta.origenId)))}const E=u,w=[...new Set(E.map(s=>s.ruta.id))],C=E.filter(s=>!s.toll||!s.toll.calculado_en).length,A=E.filter(s=>s.toll&&s.toll.needs_review).length,_=w.length,R=E.length;ve?u=u.filter(s=>s.toll&&s.toll.needs_review):ce&&(u=u.filter(s=>!s.toll||!s.toll.calculado_en));const h=u.length,S=u.slice(0,ye);a.innerHTML=`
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${_}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${R}</p>
        </div>
        <button id="pji-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ce?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${C}</p>
        </button>
        <button id="pji-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ve?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${A>0?"text-primary":"text-on-surface"}">${A}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pji-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${g.map(s=>`<option value="${M(s.id)}" ${s.id===Me?"selected":""}>${M(s.label)}</option>`).join("")}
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
            <input type="checkbox" id="pji-f-pend" ${ce?"checked":""}> SOLO PENDIENTES / REVISIÓN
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
            ${S.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas interregionales que coincidan con los filtros.</td></tr>':S.map(({ruta:s,ejes:r,toll:d})=>{const t=n.find(j=>j.grupo===s.origen_grupo)||n.find(j=>j.centroIds.includes(s.origenId)),l=t?t.nombre:Te(e,s.origenId)||"",x=s.km!=null?s.km.toFixed(1)+" KM":"—";let m;return!d||!d.calculado_en?m='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':d.notFound||d.not_found?m='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':d.needs_review?m='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':m='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${d&&(d.notFound||d.not_found)?"border-b border-outline-variant bg-amber-50":d&&d.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${M(s.codigo||"")}</td>
                  <td class="p-md">${M(l)}</td>
                  <td class="p-md">${M(s.destino||"")}</td>
                  <td class="p-md">${We[r]}</td>
                  <td class="p-md w-32">${ze(s.id,r,"peaje_ida",d?d.peaje_ida:0)}</td>
                  <td class="p-md w-32">${ze(s.id,r,"peaje_vuelta",d?d.peaje_vuelta:0)}</td>
                  <td class="p-md text-right font-data-mono text-data-mono">${x}</td>
                  <td class="p-md text-center">${m}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${h>ye?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${ye} de ${h} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(s=>{s.addEventListener("change",r=>{const d=r.target.dataset.tollRoute,t=Number(r.target.dataset.tollEjes),l=r.target.dataset.tollField,x=r.target.value===""?0:Number(r.target.value);let m=Oe(e,d,t);if(m||(m={id:`tj_${d}_${t}`,route_id:d,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(m)),m[l]=x,l==="peaje_ida"){m.peaje_vuelta=x;const v=a.querySelector(`[data-toll-route="${d}"][data-toll-ejes="${t}"][data-toll-field="peaje_vuelta"]`);v&&(v.value=x)}m.needs_review=!1,m.updated_at=new Date().toISOString(),F(e)})}),document.getElementById("pji-f-comuna").addEventListener("change",s=>{Me=s.target.value,$e(a,e,o)}),document.getElementById("pji-f-origen").addEventListener("change",s=>{he=s.target.value,$e(a,e,o)}),document.getElementById("pji-f-pend").addEventListener("change",s=>{ce=s.target.checked,$e(a,e,o)}),document.getElementById("pji-kpi-pendientes").addEventListener("click",()=>{ce=!ce,ce&&(ve=!1),$e(a,e,o)}),document.getElementById("pji-kpi-revision").addEventListener("click",()=>{ve=!ve,ve&&(ce=!1),$e(a,e,o)})}const fa={2:["5T","10T"],3:["15T","28T"]};function ga(a,e){const o=Q(a),f=["RUTA","ORIGEN","DESTINO","TIPO_CAMION","PEAJE_IDA","PEAJE_VUELTA"],n=[];for(const{ruta:i,ejes:c,toll:b}of e){const g=o.find(C=>C.grupo===i.origen_grupo)||o.find(C=>C.centroIds.includes(i.origenId)),u=g?g.nombre:Te(a,i.origenId)||"",E=b?Math.round(b.peaje_ida||0):0,w=b?Math.round(b.peaje_vuelta||0):0;for(const C of fa[c]||[We[c]])n.push([i.codigo,u,i.destino||"",C,E,w])}Re(`peajes_rutas_${Date.now()}.csv`,Ne(f,n)),B("Archivo CSV de peajes exportado")}function ns(a){const e=a.routeTolls||[];if(e.length===0){B("No hay datos en cache de API para exportar.","info");return}const o=["ROUTE_ID","EJES","PEAJE_IDA","PEAJE_VUELTA","KM_IDA","KM_VUELTA","NEEDS_REVIEW","CALCULADO_EN"],f=e.map(n=>[n.route_id,n.ejes,Math.round(n.peaje_ida||0),Math.round(n.peaje_vuelta||0),n.km_ida!=null?n.km_ida:"",n.km_vuelta!=null?n.km_vuelta:"",n.needs_review?1:0,n.calculado_en||""]);Re(`route_tolls_cache_${Date.now()}.csv`,Ne(o,f)),B(`Cache API exportado: ${f.length} registros.`)}function is(a,e){const o=new FileReader;o.onload=function(f){try{const n=new TextDecoder("utf-8").decode(f.target.result),i=qe(n);if(i.length===0){B("El archivo CSV está vacío.","error");return}e.routeTolls=e.routeTolls||[];let c=0;i.forEach(b=>{const g=(W(b,"route_id","ROUTE_ID")||"").trim(),u=Number(W(b,"ejes","EJES"));if(!g||!u)return;let E=e.routeTolls.find(A=>A.route_id===g&&Number(A.ejes)===u);E||(E={id:`tj_${g}_${u}`,route_id:g,ejes:u,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(E)),E.peaje_ida=Number(W(b,"peaje_ida","PEAJE_IDA"))||0,E.peaje_vuelta=Number(W(b,"peaje_vuelta","PEAJE_VUELTA"))||0;const w=Number(W(b,"km_ida","KM_IDA")),C=Number(W(b,"km_vuelta","KM_VUELTA"));isNaN(w)||(E.km_ida=w),isNaN(C)||(E.km_vuelta=C),E.needs_review=Number(W(b,"needs_review","NEEDS_REVIEW"))===1,E.calculado_en=W(b,"calculado_en","CALCULADO_EN")||new Date().toISOString(),E.updated_at=new Date().toISOString(),c++}),F(e,{syncOnly:["routeTolls"]}),B(`Cache API importado: ${c} registros actualizados/insertados.`)}catch(n){B("Error al importar cache: "+(n.message||n),"error")}},o.readAsArrayBuffer(a)}function wt(a){return new Promise(e=>setTimeout(e,a))}async function jt(a,e,o,f){const{data:n,error:i}=await Bt.functions.invoke("google-distance",{body:{originLat:a,originLng:e,destLat:o,destLng:f}});if(i)throw i;if(n&&n.error)throw new Error(n.error);return n}function xa(a,e,o,f,n){a.routeTolls=a.routeTolls||[];let i=a.routeTolls.find(b=>b.route_id===e&&Number(b.ejes)===o);i||(i={id:`tj_${e}_${o}`,route_id:e,ejes:o,peaje_ida:0,peaje_vuelta:0,needs_review:!1},a.routeTolls.push(i));const c=new Date().toISOString();return i.peaje_ida=Math.round(f||0),i.peaje_vuelta=Math.round(n||0),i.needs_review=!1,i.calculado_en=c,i.updated_at=c,i}function ha(a,e,o){const f=(a.transportZones||[]).find(u=>u.zona===o),n=a.routes||[],i=n.filter(u=>u.activo&&u.origenId===e&&u.id_zona_transporte===o);let c=[];if(f&&f.comuna){const u=(a.transportZones||[]).filter(E=>E.tipo==="Sector"&&E.comuna===f.comuna&&E.zona!==o).map(E=>E.zona);u.length&&(c=n.filter(E=>E.activo&&E.origenId===e&&u.includes(E.id_zona_transporte)))}const b=[...i,...c],g=new Set;return b.filter(u=>g.has(u.id)?!1:(g.add(u.id),!0))}function va(a){const e=(W(a,"id_centro_origen","centro_origen","id_centro","centro")||"").toString().trim(),o=(W(a,"id_zona_transporte","zona_transporte","id_zona","zona")||"").toString().trim(),f=Number((W(a,"eje","ejes")||"").toString().trim()),n=Number(W(a,"peaje_ida","valor_peaje_ida","peajeida"))||0,i=Number(W(a,"peaje_vuelta","valor_peaje_vuelta","peajevuelta"))||0;return{centroId:e,zonaId:o,ejes:f,peajeIda:n,peajeVuelta:i}}function ya(a){const e=["id_centro_origen","centro_origen","id_zona_transporte","comuna","eje","peaje_ida","peaje_vuelta"],o=new Map;(a.routes||[]).filter(n=>n.activo&&n.origenId&&n.id_zona_transporte).forEach(n=>{const i=(a.transportZones||[]).find(b=>b.zona===n.id_zona_transporte);if(i&&i.tipo==="Sector")return;const c=`${n.origenId}__${n.id_zona_transporte}`;o.has(c)||o.set(c,{centroId:n.origenId,zonaId:n.id_zona_transporte,comuna:n.comuna||(i?i.comuna:"")||""})});const f=[];o.forEach(n=>{[2,3].forEach(i=>{f.push([n.centroId,Te(a,n.centroId)||"",n.zonaId,n.comuna,i,0,0])})}),Re(`plantilla_peajes_por_comuna_${Date.now()}.csv`,Ne(e,f)),B("Plantilla de carga masiva de peajes por comuna descargada")}function ls(a,e,o){const f=document.createElement("div");f.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",f.innerHTML=`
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
    </div>`,document.body.appendChild(f);let n=[];f.querySelector("#pjc-cancel").addEventListener("click",()=>f.remove()),f.querySelector("#pjc-plantilla").addEventListener("click",()=>ya(e));function i(){const c=n.filter(u=>!u.error),b=c.reduce((u,E)=>u+E.rutas.length,0);f.querySelector("#pjc-preview").innerHTML=`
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
              <td class="p-sm">${M(u.centroNombre)}</td>
              <td class="p-sm">${M(u.zonaNombre)} <span class="text-secondary">(${M(u.zonaId)})</span></td>
              <td class="p-sm text-center">${u.ejes||"—"}</td>
              <td class="p-sm text-right">${V(u.peajeIda)}</td>
              <td class="p-sm text-right">${V(u.peajeVuelta)}</td>
              <td class="p-sm text-center">${u.error?"—":u.rutas.length}</td>
              <td class="p-sm">${u.error?`<span class="text-red-700">${M(u.error)}</span>`:'<span class="text-green-700">OK</span>'}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="text-[11px] text-secondary mt-sm">${c.length} de ${n.length} fila(s) válida(s) · ${b} registro(s) (ruta × eje) serán actualizados.</p>
    `;const g=f.querySelector("#pjc-importar");c.length>0?(g.disabled=!1,g.classList.remove("opacity-50","cursor-not-allowed")):(g.disabled=!0,g.classList.add("opacity-50","cursor-not-allowed"))}f.querySelector("#pjc-file").addEventListener("change",c=>{const b=c.target.files[0];if(!b)return;const g=new FileReader;g.onload=u=>{const E=u.target.result;let w=new TextDecoder("utf-8").decode(E);w.includes("�")&&(w=new TextDecoder("windows-1252").decode(E)),n=qe(w).map(A=>{const{centroId:_,zonaId:R,ejes:h,peajeIda:S,peajeVuelta:s}=va(A),r=(e.logisticsCentres||[]).find(x=>x.id===_),d=(e.transportZones||[]).find(x=>x.zona===R);let t="";!_||!r?t="Centro origen no encontrado":!R||!d?t="Zona de transporte no encontrada":h!==2&&h!==3&&(t="Eje inválido (debe ser 2 o 3)");const l=t?[]:ha(e,_,R);return!t&&l.length===0&&(t="Sin rutas activas para este centro y comuna"),{centroId:_,zonaId:R,ejes:h,peajeIda:S,peajeVuelta:s,rutas:l,error:t,centroNombre:r?r.nombre:_||"—",zonaNombre:d?d.comuna||d.denominacion||R:R||"—"}}),i()},g.readAsArrayBuffer(b)}),f.querySelector("#pjc-importar").addEventListener("click",()=>{const c=n.filter(g=>!g.error);if(c.length===0)return;let b=0;c.forEach(g=>{g.rutas.forEach(u=>{xa(e,u.id,g.ejes,g.peajeIda,g.peajeVuelta),b++})}),F(e,{syncOnly:["routeTolls"]}),f.remove(),B(`Carga masiva de peajes por comuna aplicada: ${b} registro(s) actualizado(s) en ${c.length} fila(s).`),ie(a,e,o)})}function $a(a){const e=document.createElement("div");return e.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center",e.innerHTML=`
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
    </div>`,document.body.appendChild(e),{cancelBtn:e.querySelector("#ptj-cancel"),update(o,f,n){e.querySelector("#ptj-status").textContent=n,e.querySelector("#ptj-count").textContent=`${o} / ${f}`,e.querySelector("#ptj-bar").style.width=`${f>0?Math.round(o/f*100):0}%`},close(){e.remove()}}}async function cs(a,e,o,f){if(!f||f.length===0){B("No hay rutas para calcular KM","error");return}const n=f.filter(C=>!(e.routeTolls||[]).find(_=>_.route_id===C.id&&_.km_ida!=null)),i=n.filter(C=>C.lat!=null&&C.lon!=null),c=n.length-i.length,b=f.length-n.length;if(i.length===0){const C=b===f.length?"Todas las rutas seleccionadas ya tienen KM calculado (cache).":"No hay rutas con coordenadas para calcular KM.";B(C,"info");return}const g=b>0?`
${b} ruta(s) ya tienen KM y serán omitidas (cache).`:"",u=c>0?`
${c} ruta(s) sin coordenadas serán omitidas.`:"";if(!await Ze(`Se calcularán KMs (vía Google Distance Matrix) para ${i.length} ruta(s).${g}${u}

¿Continuar?`))return;const E=$a(i.length);let w=!1;E.cancelBtn.addEventListener("click",()=>{w=!0}),e.routeTolls=e.routeTolls||[];for(let C=0;C<i.length&&!w;C++){const A=i[C],R=(A.origen_grupo?(e.logisticsCentres||[]).find(h=>h.origen_grupo===A.origen_grupo&&h.lat!=null):null)||(e.logisticsCentres||[]).find(h=>h.id===A.origenId);if(E.update(C,i.length,`${A.codigo} — ${A.destino||""}`),!R||R.lat==null||R.lon==null){console.warn("Centro sin coordenadas para KM:",R?.id,R?.nombre);continue}try{const h=await jt(R.lat,R.lon,A.lat,A.lon);await wt(300);const S=await jt(A.lat,A.lon,R.lat,R.lon);await wt(300),[2,3].forEach(s=>{let r=e.routeTolls.find(d=>d.route_id===A.id&&Number(d.ejes)===s);r||(r={id:`tj_${A.id}_${s}`,route_id:A.id,ejes:s,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(r)),r.km_ida=h?h.distanceKm:null,r.km_vuelta=S?S.distanceKm:null,r.updated_at=new Date().toISOString()})}catch(h){console.error("Error calculando KM para",A.codigo,h)}(C+1)%10===0&&F(e,{syncOnly:["routeTolls"]})}E.update(i.length,i.length,w?"Cancelado":"Finalizado"),F(e,{syncOnly:["routeTolls"]}),E.close(),B(w?"Cálculo de KM cancelado (avance guardado)":"Cálculo de KM finalizado"),ie(a,e,o)}function et(a,e,o){const f=e.routes;a.innerHTML=`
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
            ${f.map(n=>`<option value="${n.id}">${n.codigo} — ${n.destino}</option>`).join("")}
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
          ${(o.peajes||[]).length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">No hay peajes registrados.</td></tr>':o.peajes.map(n=>{const i=f.find(c=>c.id===n.rutaId);return`<tr class="border-b border-outline-variant">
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
  `,document.getElementById("pj-form").addEventListener("submit",n=>{n.preventDefault(),o.peajes=o.peajes||[],o.peajes.push({id:"pj"+Date.now(),rutaId:document.getElementById("pj-ruta").value,ejes:Number(document.getElementById("pj-ejes").value),concesionaria:document.getElementById("pj-conc").value.trim(),plazaPeaje:document.getElementById("pj-plaza").value.trim(),valorPeaje:Number(document.getElementById("pj-valor").value)||0}),F(e),B("Peaje agregado correctamente"),et(a,e,o)}),document.querySelectorAll(".pj-del").forEach(n=>{n.addEventListener("click",()=>{o.peajes=o.peajes.filter(i=>i.id!==n.dataset.id),F(e),et(a,e,o)})}),document.getElementById("pj-csv").addEventListener("change",n=>{const i=n.target.files[0];i&&Xe(i,c=>{let b=0;o.peajes=o.peajes||[],c.forEach(g=>{const u=(g.Id_Ruta||"").trim(),E=e.routes.find(w=>w.codigo.toLowerCase()===u.toLowerCase()||w.id===u);E&&(o.peajes.push({id:"pj"+Date.now()+Math.random().toString(16).slice(2),rutaId:E.id,ejes:Number(g.Ejes)||2,concesionaria:g.Concesionaria||"",plazaPeaje:g.Plaza_Peaje||"",valorPeaje:Number(g.Valor_Peaje)||0}),b++)}),F(e),B(`${b} peajes cargados desde CSV`),et(a,e,o)})})}function ds(a,e,o){return`<input type="number" step="any" class="${Se}" data-truck-id="${a}" data-truck-field="${e}" value="${o??0}">`}function Ea(a,e,o){const f=new Set([e,o]),n=a.filter(u=>f.has(u.ruta?.origen_grupo)),i=a.filter(u=>!f.has(u.ruta?.origen_grupo)),c=["km","item1_peajes","combIda","combVuelta","item3_soapKm","item4_seguroKm","item5_mantKm","item6_neumKm","item7_gpsKm","item8_choferBaseDiario","item9_varChofer","costoVuelta","item10_costoRutaTotal","item11_costoKmFinal","factorRuta"],b=new Map;n.forEach(u=>{const E=`${u.ruta.id_zona_transporte||u.ruta.destino||u.ruta.codigo}__${u.capKg||""}`;b.has(E)||b.set(E,[]),b.get(E).push(u)});const g=[...b.values()].map(u=>{if(u.length===1)return u[0];const E=u[0],w=A=>u.reduce((_,R)=>_+(Number(R[A])||0),0)/u.length,C={...E};return c.forEach(A=>{C[A]=w(A)}),C.ruta={...E.ruta,origen_grupo:e,codigo:u.map(A=>A.ruta.codigo).join("/"),destino:E.ruta.destino,_allCodigos:u.map(A=>A.ruta.codigo),_allIds:u.map(A=>A.ruta.id).filter(Boolean)},C._merged=!0,C});return[...i,...g]}function De(a){const e=re(a).historico||[];if(!e.length)return null;const o=(a.routes||[]).filter(w=>w.activo),f=Q(a),n=["1001","1002","1003"],i=["1005"],c=f.find(w=>w.centroIds.some(C=>n.includes(String(C)))),b=f.find(w=>w.centroIds.some(C=>i.includes(String(C)))),g=!1,u=new Map;o.forEach(w=>{w.id&&u.set(String(w.id).toUpperCase(),w),w.codigo&&u.set(String(w.codigo).toUpperCase(),w)});const E={};return f.forEach(w=>{if(g&&b&&w.grupo===b.grupo)return;const C=g&&c&&w.grupo===c.grupo?[c,b]:[w],A=new Set(C.map(l=>l.grupo)),_=new Set(C.flatMap(l=>(l.centroIds||[]).map(String))),R=o.filter(l=>(l.tipo||"").toLowerCase()!=="comuna"||l.clasificRuta!=="Regional"?!1:l.origen_grupo?A.has(l.origen_grupo):_.has(String(l.origenId))),h=new Set;R.forEach(l=>{l.id&&h.add(String(l.id).toUpperCase()),l.codigo&&h.add(String(l.codigo).toUpperCase())});const S=new Map((a.transportZones||[]).map(l=>[l.zona,l])),s=new Map;R.forEach(l=>{const x=(l.comuna||l.destino||"").trim().toLowerCase();x&&!s.has(x)&&s.set(x,l.id_zona_transporte||(l.destino||"").trim().toUpperCase())});const r=new Map;if(e.forEach(l=>{const x=String(l.idRuta).toUpperCase();let m=u.get(x),v;if(m&&h.has(x))v=m.id_zona_transporte||(m.destino||"").trim().toUpperCase()||l.idRuta;else if(m&&(m.tipo||"").toLowerCase()==="sector"){const y=(S.get(m.id_zona_transporte)?.comuna||"").trim().toLowerCase(),I=y?s.get(y):null;if(!I)return;v=I,m=R.find(p=>(p.id_zona_transporte||(p.destino||"").trim().toUpperCase())===I)||m}else return;r.has(v)||r.set(v,{ton:0,rutas:new Map});const N=r.get(v);N.ton+=l.ton,N.rutas.has(m.id)||N.rutas.set(m.id,m)}),g&&C.length>1){const l=new Map;for(const[x,m]of r.entries()){const v=([...m.rutas.values()][0]?.destino||"").trim().toUpperCase();v&&(l.has(v)||l.set(v,[]),l.get(v).push(x))}for(const x of l.values()){if(x.length<=1)continue;const m=x[0],v=r.get(m);for(const N of x.slice(1)){const j=r.get(N);v.ton+=j.ton,j.rutas.forEach((y,I)=>{v.rutas.has(I)||v.rutas.set(I,y)}),r.delete(N)}}}let d=0,t=0;for(const l of r.values()){const x=[...l.rutas.values()][0];["ISLA","EXTREMA"].includes((x?.caracteristica||"").toUpperCase())?t+=l.ton:d+=l.ton}for(const l of r.values()){const x=[...l.rutas.values()][0],v=["ISLA","EXTREMA"].includes((x?.caracteristica||"").toUpperCase())?t:d,N=v>0?Math.round(l.ton/v*1e4)/100:0,j={pct:N,peso:N/100};l.rutas.forEach(y=>{y.id&&(E[y.id]=j),y.codigo&&(E[y.codigo]=j)})}}),E}async function Ca(a,e){const o=re(a);if(!o.historico?.length){const g=await Ee();g?.length&&(o.historico=g)}const f=De(a);if(!f||!Object.keys(f).length)return!1;const n=e.participacionRutas||{},i=Object.keys(f),c=Object.keys(n);return i.length===c.length&&i.every(g=>n[g]&&Math.abs(Number(n[g].pct)-f[g].pct)<.005)?!1:(e.participacionRutas=f,ut("editar")&&F(a,{syncOnly:["tariffConfig"]}),Be(a,e,""),!0)}async function _a(a,e){if(!re(a).historico?.length){const n=await Ee();n?.length&&(re(a).historico=n)}const o=De(a);o&&Object.keys(o).length>0&&(e.participacionRutas=o,F(a,{syncOnly:["tariffConfig"]}));const f=Be(a,e,"");B(`Ponderados actualizados — ${f.size} tipo(s) de camión`)}let tt={};function Be(a,e,o=""){const f=Q(a),n=o?f.filter(s=>s.grupo===o):f,i=lt(a,e),c=e.participacionRutas||{},b=Object.keys(c).length>0?c:De(a)||{},g=new Set;let u=!1;const E=["SANTIAGO","SAN BERNARDO"],w=f.find(s=>s.grupo==="SANTIAGO"),C=f.find(s=>s.grupo==="SAN BERNARDO");function A(s){const r=s.filter(x=>(x.ruta.caracteristica||"NORMAL").toUpperCase()==="NORMAL"),d=s.filter(x=>(x.ruta.caracteristica||"NORMAL").toUpperCase()!=="NORMAL");function t(x){let m=0;const v=x.reduce((N,j)=>{const y=b[j.ruta.id]||b[j.ruta.codigo]||(j.ruta._allCodigos||[]).reduce((p,k)=>p||b[k],null)||(j.ruta._allIds||[]).reduce((p,k)=>p||b[k],null),I=Number(y?.pct)||0;return m+=I,N+(j.item11_costoKmFinal||0)*I},0);return m>0?v/m:0}function l(x){return x.length?x.reduce((m,v)=>m+(v.item11_costoKmFinal||0),0)/x.length:0}return{pondNorm:Math.round(t(r))||Math.round(l(r)),promNorm:Math.round(l(r)),pondEsp:Math.round(t(d))||Math.round(l(d)),promEsp:Math.round(l(d)),hasEsp:d.length>0,hasItems:s.length>0}}const _=s=>(s.ruta.tipo||"").toUpperCase()==="COMUNA"&&s.ruta.clasificRuta==="Regional",R=(s,r)=>i.filter(d=>d.ruta.origen_grupo===s&&d.capKg===r&&_(d)),h=s=>{const r=s.filter(d=>Number(d)>0);return r.length?Math.round(r.reduce((d,t)=>d+t,0)/r.length):0};tt={};const S=new Set(n.map(s=>s.grupo==="SAN BERNARDO"&&w?"SANTIAGO":s.grupo));return f.filter(s=>S.has(s.grupo)).forEach(s=>{if(s.grupo==="SAN BERNARDO"&&w)return;const r=s.grupo==="SANTIAGO"&&!!C;(a.truckTypes||[]).filter(t=>t.Id_centro===s.repId).forEach(t=>{const l=ke(t.type),x=[{grupo:s.grupo,items:R(s.grupo,l)}];r&&x.push({grupo:C.grupo,items:R(C.grupo,l)});const m=x.filter(y=>y.items.length>0);if(!m.length)return;g.add(t.id);const v=m.map(y=>({grupo:y.grupo,...A(y.items)})),N=v.filter(y=>y.hasEsp),j={pondNorm:h(v.map(y=>y.pondNorm)),promNorm:h(v.map(y=>y.promNorm)),pondEsp:h(N.map(y=>y.pondEsp)),promEsp:h(N.map(y=>y.promEsp)),hasEsp:N.length>0};r&&(tt[t.id]=Object.fromEntries(v.map(y=>[y.grupo,{norm:y.pondNorm,esp:y.hasEsp?y.pondEsp:0}]))),t.ratePerKmPond!==j.pondNorm&&(t.ratePerKmPond=j.pondNorm,u=!0),t.ratePerKmProm!==j.promNorm&&(t.ratePerKmProm=j.promNorm,u=!0),t.ratePerKm!==j.pondNorm&&(t.ratePerKm=j.pondNorm,u=!0),j.hasEsp&&(t.ratePerKmExtrPond!==j.pondEsp&&(t.ratePerKmExtrPond=j.pondEsp,u=!0),t.ratePerKmExtrProm!==j.promEsp&&(t.ratePerKmExtrProm=j.promEsp,u=!0),t.ratePerKmExtrema!==j.pondEsp&&(t.ratePerKmExtrema=j.pondEsp,u=!0)),(t.rateAjustNorm===void 0||t.rateAjustNorm===null)&&(t.rateAjustNorm=j.pondNorm,u=!0),j.hasEsp&&(t.rateAjustEsp===void 0||t.rateAjustEsp===null)&&(t.rateAjustEsp=j.pondEsp,u=!0)})}),u&&F(a,{syncOnly:["truckTypes"]}),g}const $={centro:"all",draft:{},guardando:!1,refrescado:!1,reajuste:null,nuevos:[],quitar:new Set},Ve=["activo","uso_despacho","uso_retiro","consolidado","express"],Ke=(a,e)=>e==="consolidado"&&_e(a)?a.consolidado===!0:a[e]!==!1,at=(a,e)=>(a.truckTypes||[]).find(o=>o.id===e)||$.nuevos.find(o=>o.id===e),St=a=>Ue(a).length+$.nuevos.length+$.quitar.size,wa=["Kmbase","baseKM","baseRate","rateAjustNorm","rateAjustEsp"],At=a=>["ISLA","EXTREMA"].includes(String(a.caracteristica||"").toUpperCase());function fe(a,e){const o=$.draft[a.id];return o&&e in o?o[e]:Ve.includes(e)?Ke(a,e)?1:0:e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function oe(a,e){return Ve.includes(e)?Ke(a,e)?1:0:e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function Ue(a){const e=[];return Object.entries($.draft).forEach(([o,f])=>{const n=at(a,o);!n||$.quitar.has(o)||Object.entries(f).forEach(([i,c])=>{Number(c)!==Number(oe(n,i))&&e.push({t:n,c:i,v:c})})}),e}function ps(a){return Ae(a)}function ja(a,e,o=null){const f=[];return Ae(a).forEach(n=>{o&&!o.has(n.grupo)||(a.truckTypes||[]).filter(i=>i.Id_centro===n.repId).sort((i,c)=>ke(i.type)-ke(c.type)).forEach(i=>{["baseKM"].forEach(c=>{const b=Number(oe(i,c))||0;b>0&&f.push({grupo:n.grupo,nombreTabla:n.nombreTabla,t:i,campo:c,actual:b,nuevo:Math.round(b*e)})})})}),f}function us(a,e,o){e.forEach(f=>{f.nuevo!==Number(oe(f.t,f.campo))&&(($.draft[f.t.id]=$.draft[f.t.id]||{})[f.campo]=f.nuevo)}),$.centro="all",$.refrescado=!1,$.reajuste={...o,propuesto_at:new Date().toISOString()}}function Ae(a){const e=Q(a),o=e.find(n=>n.grupo==="SANTIAGO"),f=e.find(n=>n.grupo==="SAN BERNARDO");return e.filter(n=>!(o&&f&&n.grupo==="SAN BERNARDO")).map(n=>({...n,gruposCalc:n.grupo==="SANTIAGO"&&f?["SANTIAGO","SAN BERNARDO"]:[n.grupo],nombreTabla:n.grupo==="SANTIAGO"&&f?"Santiago + San Bernardo":n.nombre,ids:n.grupo==="SANTIAGO"&&f?[...n.centroIds,...f.centroIds]:n.centroIds}))}function st(a,e,o){const f=new Set(e.variables?.troncalesRoutes||[]);return(a.routes||[]).filter(n=>n.activo&&n.clasificRuta==="Regional"&&!f.has(n.codigo)&&o.includes(n.origen_grupo))}function It(a,e){if(!Ue(a).length)return"";const f=new Set(e.variables?.troncalesRoutes||[]),n={},i={};return Ae(a).forEach(c=>{const b=(a.truckTypes||[]).filter(u=>u.Id_centro===c.repId);if(!b.some(u=>$.draft[u.id]))return;const g=st(a,e,c.gruposCalc);b.forEach(u=>{const E={...u};wa.forEach(w=>{$.draft[u.id]&&w in $.draft[u.id]&&(E[w]=$.draft[u.id][w])}),g.forEach(w=>{const C=w.codigo+"||"+u.type;n[C]=dt(a,e,w,u,f),i[C]=dt(a,e,w,E,f)})})}),Yt(n,i,"ZCAP regionales")}function Sa(a,e,o,f=new Map){let n=0;return Ae(a).forEach(i=>{if(o?!o.has(i.grupo):$.centro!=="all"&&$.centro!==i.grupo)return;const c=st(a,e,i.gruposCalc).filter(b=>(b.tipo||"").toUpperCase()==="COMUNA"&&Number(b.km)>0);c.length&&(a.truckTypes||[]).filter(b=>b.Id_centro===i.repId).forEach(b=>{const g=ke(b.type);if(!g||!Le(b))return;const u=fe(b,"Kmbase"),E=fe(b,"baseRate"),C=(f.has(b.id)?f.get(b.id):Number(fe(b,"baseKM"))||0)+E,A=c.map(d=>({x:Math.max(0,Number(d.km)-u),y:Dt(a,e,d,g).zcap||0,e:At(d)})).filter(d=>d.y>0&&d.x>0),_=d=>{const t=d.reduce((l,x)=>l+x.x*x.x,0);return t>0?d.reduce((l,x)=>l+x.x*(x.y-C),0)/t:0},R=A.filter(d=>!d.e),h=A.filter(d=>d.e);if(!R.length)return;const S=_(R);if(!(S>0)||!isFinite(S))return;let s=h.length?_(h):0;h.length&&!(s>0)&&(s=S);const r={rateAjustNorm:Math.round(S)};h.length&&(r.rateAjustEsp=Math.round(s)),Object.entries(r).forEach(([d,t])=>{Number(t)!==Number(oe(b,d))?(($.draft[b.id]=$.draft[b.id]||{})[d]=t,n++):$.draft[b.id]&&delete $.draft[b.id][d]})})}),n}function Tt(a,e,o){const f=Be(e,o),n=ut("editar"),i=Ae(e);ea(o),ra();const c=sa(()=>{if(!a.isConnected){c();return}ft(a,b)});if(Je()===void 0&&aa().catch(h=>console.warn("Tarifa vigente:",h.message||h)),!document.getElementById("tc-flag-css")){const h=document.createElement("style");h.id="tc-flag-css",h.textContent=".tc-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 0 4px}.tc-step{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid #e3e5e8;border-radius:8px;background:#fff;font-size:12.5px;color:#5c5f61}.tc-step b{display:block;color:#1b1c1d;font-size:13px}.tc-step small{display:block;line-height:1.35}.tc-step-n{flex:0 0 26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:700;background:#eef0f2;color:#5c5f61}.tc-step-n .material-symbols-outlined{font-size:17px}.tc-step.is-ok .tc-step-n{background:#dcfce7;color:#15803d}.tc-step.is-on{border-color:#f59e0b;background:#fffbeb}.tc-step.is-on .tc-step-n{background:#f59e0b;color:#fff}.tt-prop-op{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:none;background:none;padding:8px 10px;border-radius:6px;cursor:pointer;color:inherit;font:inherit}.tt-prop-op:hover{background:#f3f4f6}.tt-prop-op b{display:block;font-size:13px}.tt-prop-op small{display:block;font-size:11.5px;color:#5c5f61}@media(max-width:900px){.tc-flow{grid-template-columns:1fr 1fr}}.tc-flags{display:flex;gap:4px;flex-wrap:nowrap}.tc-flag{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:2px 6px;border-radius:10px;background:#eef0f2;color:#5c5f61;cursor:pointer;white-space:nowrap}.tc-flag.is-on{background:#dbeafe;color:#1e3a8a}.tc-flag input{margin:0;width:12px;height:12px}",document.head.appendChild(h)}function b(){const h=Ue(e),S=$.centro==="all"?i:i.filter(s=>s.grupo===$.centro);a.innerHTML=`<div class="sv-view">
      ${Qt(St(e),It(e,o),$.guardando)}
      ${g()}
      ${$.reajuste&&h.length?`<div class="vt-note is-info"><span class="material-symbols-outlined">percent</span><span>Propuesta: costo base con <b>reajuste por índices ${$.reajuste.reajuste>=0?"+":""}${Z($.reajuste.reajuste*100,2)}%</b> (factor ${Z($.reajuste.factor,4)} · ${K($.reajuste.base)} → ${K($.reajuste.corte)}) en ${K(($.reajuste.grupos||[]).join(", "))}. Revisa el impacto y guarda para aplicarla; al guardar queda en el historial del reajuste.</span></div>`:""}
      <div class="sv-vhead">
        <div style="min-width:0"><h1 class="sv-h1">Tarifas por Camión</h1>
          <div class="sv-desc">Flota y tarifas km por centro. Definen el costo (ZCAP) de las rutas regionales.</div></div>
        <div class="sv-actions">${n?`<button class="sv-btn-p" data-chip id="tt-proponer" title="Costo base reajustado por índices + tarifa km desde el Motor de Costos. Queda como cambio sin guardar">
          <span class="material-symbols-outlined">auto_fix_high</span>Proponer valores</button>`:""}</div>
      </div>
      ${Xt("transporte","camiones")}
      <div class="sv-filters"><div class="sv-frow"><span class="sv-flbl">Centro origen</span>
        <button class="sv-chip ${$.centro==="all"?"is-on":""}" data-chip data-tccentro="all">Todos</button>
        ${i.map(s=>`<button class="sv-chip ${$.centro===s.grupo?"is-on":""}" data-chip data-tccentro="${K(s.grupo)}">${K(s.nombreTabla)}</button>`).join("")}
      </div></div>
      ${S.map(s=>u(s)).join("")}
    </div>`,w()}function g(){const h=Je(),S=St(e),s=h&&h.data&&h.data.truckTypes||[],r=new Map(s.map(m=>[m.id,m])),d=h?na(e,h).length+(e.truckTypes||[]).filter(m=>!r.has(m.id)).length+s.filter(m=>!(e.truckTypes||[]).some(v=>v.id===m.id)).length+(e.truckTypes||[]).filter(m=>r.has(m.id)&&Ve.some(v=>Ke(m,v)!==Ke(r.get(m.id),v))).length:0,t=S?2:d?3:0,l=vt(e),x=(m,v,N,j="")=>{const y=t===0||m<t?"ok":m===t||t===3&&m===4?"on":"";return`<div class="tc-step ${y?"is-"+y:""}"><span class="tc-step-n">${y==="ok"?'<span class="material-symbols-outlined">check</span>':m}</span>
        <div style="min-width:0"><b>${v}</b><small>${N}</small>${j}</div></div>`};return`<div class="tc-flow">
      ${x(1,"Editar","Flota, valores o «Proponer valores»")}
      ${x(2,"Guardar cambios",S?`${Z(S)} ${S===1?"cambio pendiente":"cambios pendientes"} en la barra amarilla`:l.at?`Último guardado ${me(l.at)} · ${K(yt(l.by))}`:"Sin cambios pendientes")}
      ${x(3,"Cargar a SAP",d?"Descarga la carga SAP desde Tarifas Clientes · $/Kg":"Sin tarifas nuevas por cargar",d?'<button class="sv-btn" data-chip data-chain-go="tarifas-clientes|zfmp" style="margin-top:6px"><span class="material-symbols-outlined">upload_file</span>Ir a carga SAP</button>':"")}
      ${x(4,"Fijar vigentes",h?d?`Después de cargar en SAP · ${Z(d)} ${d===1?"diferencia":"diferencias"} con la vigente del ${me(h.fijada_at,!1)}`:`Vigente desde ${me(h.fijada_at)}`:"Sin tarifa vigente registrada",d&&n&&!S?'<button class="sv-btn-p" data-chip data-vt-fijar style="margin-top:6px"><span class="material-symbols-outlined">verified</span>Fijar como vigentes</button>':"")}
    </div>`}function u(h){const S=st(e,o,h.gruposCalc),s=S.some(At),r=S.map(p=>Number(p.km)||0).filter(p=>p>0),d=[...e.truckTypes||[],...$.nuevos].filter(p=>p.Id_centro===h.repId).sort((p,k)=>Ce(p)-Ce(k)),t=(p,k)=>{const L=tt[p.id];if(!L||h.gruposCalc.length<2)return"";const O=L.SANTIAGO?.[k],D=L["SAN BERNARDO"]?.[k];return`<div class="sv-sub" style="font-size:10.5px;color:#5c5f61">Stgo ${O>0?xe(O):"—"} · SB ${D>0?xe(D):"—"}</div>`},l=Je(),x=p=>l&&l.data?(l.data.truckTypes||[]).find(k=>k.id===p):null,m=(p,k,L)=>{if(!l)return"";const O=x(p.id);if(!O)return'<div class="vt-was">nuevo vs vigente</div>';const D=ht(O,k);return D===ht(p,k)?"":`<div class="vt-was" title="Tarifa vigente del ${me(l.fijada_at)}">vigente ${L==="km"?Z(D)+" km":xe(D)}</div>`},v=(p,k,L,O)=>{const D=fe(p,k);if(Ge(p)){const J=pt(e,p),T=J?J.comp[k]:0,z=Number(D)>0;return bt(`${p.id}|${k}`,z?D:"",{changed:Number(D)!==Number(oe(p,k)),unit:L,w:O,disabled:!n,placeholder:Z(T),label:`${p.type} ${k}`})+(z?`<div class="vt-was" title="Valor manual; vacío = interpolado">interp. ${L==="km"?Z(T)+" km":xe(T)}</div>`:"")}return bt(`${p.id}|${k}`,D,{changed:Number(D)!==Number(oe(p,k)),unit:L,w:O,disabled:!n,label:`${p.type} ${k}`})+m(p,k,L)},N=(p,k,L,O,D=!1)=>{const J=Number(fe(p,k))===1,T=Number(fe(p,k))!==Number(oe(p,k));return`<label class="tc-flag ${J?"is-on":""}" style="${T?"outline:2px solid #f59e0b":""}" title="${K(O)}${D?" (siempre activo)":""}"><input type="checkbox" data-tcflag="${K(p.id)}|${k}" ${J?"checked":""} ${!n||D?"disabled":""}>${L}</label>`},j=p=>`<div class="tc-flags">${N(p,"activo","Activo",Le(p)?"Camión operativo en el centro. Inactivo: sale de Tarifas Rutas, Tarifas Clientes, carga SAP y Cotizador, pero sigue como referencia de cálculo para interpolar los camiones intermedios":"Camión operativo en el centro")}${N(p,"uso_despacho","Desp.","Despacho a clientes")}${N(p,"uso_retiro","Ret.","Retiros (fábrica / cliente)")}${N(p,"consolidado","Cons.",_e(p)?"Consolidable: entra al $/kg y define la tarifa mínima del centro":"Consolidado ($/kg)")}${N(p,"express","Expr.","Express / exclusivo",_e(p))}</div>`,y=vt(e,h.repId),I=["Tipo camión","Cap.","a. KM base","b. Costo base","c. T. base KM","d. Normal pond."].concat(s?["e. Esp. pond."]:[]).concat([`${s?"f":"e"}. Ajust. normal`]).concat(s?["g. Ajust. especial"]:[]).concat(["Uso"]);return`<div class="sv-card">
      <div class="tf-tabletitle"><h3>${K(h.nombreTabla)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${K(h.ids.join(", "))}</span></h3>
        <small>${Z(S.length)} rutas regionales${r.length?` · KM entre ${Z(Math.min(...r))} y ${Z(Math.max(...r))}`:""}${s?" · con rutas especiales (isla / extrema)":""}</small>
        ${y.at?`<span class="vt-upd" title="Última actualización de las tarifas de este centro"><span class="material-symbols-outlined">update</span> Actualizado ${me(y.at)} · ${K(yt(y.by))}</span>`:""}
        ${n&&d.length?`<button class="sv-btn" data-chip data-tcnuevo="${K(h.repId)}" style="margin-left:auto" title="Agrega un camión a la flota del centro: 2–3 t (chico, tarifa propia) o capacidad intermedia (tarifa interpolada entre los camiones vecinos)"><span class="material-symbols-outlined">add</span>Agregar camión</button>`:""}</div>
      <div style="overflow:auto"><table class="sv-table" style="min-width:${s?1060:860}px">
        <thead><tr>${I.map((p,k)=>`<th class="${k?"r":""}">${K(p)}</th>`).join("")}</tr></thead>
        <tbody>${d.length?d.map(p=>{const k=p.ratePerKmPond||0,L=p.ratePerKmExtrPond||0,O=_e(p),D=Ge(p),J=D?pt(e,p):null,T=D?`<td class="r sv-muted" ${s?'colspan="2"':""}>${J?`Interpolado ${K((J.lo?.type||"—").replace("Camión ",""))} → ${K((J.hi?.type||"—").replace("Camión ",""))} (${Z(J.f*100)}%)`:"Sin camiones vecinos"}</td>`:O?`<td class="r sv-muted" ${s?'colspan="2"':""}>Sin motor · tarifa manual</td>`:`<td class="r" style="color:#1e3a8a">${f.has(p.id)?xe(k)+"/km"+t(p,"norm"):'<span class="sv-muted">Sin rutas</span>'}</td>
            ${s?`<td class="r" style="color:#713f12">${L>0?xe(L)+"/km"+t(p,"esp"):"—"}</td>`:""}`,z=l&&p.updated_at&&p.updated_at>l.fijada_at,P=Number(fe(p,"activo"))===0,H=$.nuevos.some(Y=>Y.id===p.id),U=$.quitar.has(p.id);return`<tr style="cursor:default;${U?"opacity:.45;text-decoration:line-through;background:#fef2f2":H?"background:#fffbeb":P?"opacity:.55;background:#f6f7f8":Le(p)?"":"background:#eef4ff;box-shadow:inset 3px 0 0 #3b82f6"}"><td class="sv-b" style="white-space:nowrap">${K(p.type)}${H?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px"><i></i>Nuevo · sin guardar</span>':""}${U?' <span class="sv-pill bad" style="font-size:10.5px;padding:1px 7px"><i></i>Se quitará</span>':""}${P&&!U?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px" title="No se usa en el centro; sólo referencia para interpolar"><i></i>Inactivo</span>':""}${!Le(p)&&n?` <button class="tf-actbtn" data-chip data-tcdel="${K(p.id)}" title="${U?"Deshacer: mantener el camión":"Quitar este camión de la flota del centro"}"><span class="material-symbols-outlined">${U?"undo":"delete"}</span></button>`:""}
              <div class="sv-sub" style="font-weight:600;color:${D?"#1e3a8a":O?"#713f12":"#5c5f61"}">${K(Vt(p))}</div>
              ${p.updated_at?`<div class="sv-sub" style="font-weight:500;${z?"color:#c2410c":""}" title="Actualizado por ${K(p.updated_by||"—")}">act. ${me(p.updated_at,!1)}</div>`:""}</td>
            <td class="r">${Z(Ce(p))} kg</td>
            <td class="r">${v(p,"Kmbase","km","96px")}</td>
            <td class="r">${v(p,"baseKM","CLP","130px")}</td>
            <td class="r">${v(p,"baseRate","CLP","120px")}</td>
            ${T}
            <td class="r">${v(p,"rateAjustNorm","$/km","116px")}</td>
            ${s?`<td class="r">${v(p,"rateAjustEsp","$/km","116px")}</td>`:""}
            <td>${j(p)}</td></tr>`}).join(""):`<tr class="sv-empty"><td colspan="${I.length}">Sin tipos de camión para este centro.
          ${n?`<button class="sv-btn" data-chip data-tcadd="${K(h.grupo)}" style="margin-left:8px"><span class="material-symbols-outlined">add</span>Agregar tipos</button>`:""}</td></tr>`}</tbody>
      </table></div>
      <div class="sv-tfoot"><span>ZCAP tarifa = b + c + máx(0, KM − a) × tarifa ajustada · camiones proporcionales: cada valor se interpola por capacidad entre los camiones vecinos (vacío = interpolado)</span><span>${h.gruposCalc.length>1?"Ponderado = promedio simple de Santiago y San Bernardo (cada uno ponderado por su densidad logística)":"Ponderado por las toneladas de cada ruta"}</span></div>
    </div>`}const E=Jt(()=>ft(a,b),250);function w(){gt(a),oa(a,e,b),a.querySelectorAll("[data-tccentro]").forEach(h=>h.addEventListener("click",()=>{$.centro=h.dataset.tccentro,b()})),Zt(a,(h,S)=>{const[s,r]=h.split("|"),d=at(e,s);d&&($.draft[s]=$.draft[s]||{},Number(S)===Number(oe(d,r))?delete $.draft[s][r]:$.draft[s][r]=S,Object.keys($.draft[s]).length||delete $.draft[s],$.refrescado=!1,E())}),Wt(a,()=>{$.draft={},$.refrescado=!1,$.reajuste=null,$.nuevos=[],$.quitar=new Set,b()},R),a.querySelector("#tt-proponer")?.addEventListener("click",C),a.querySelectorAll("[data-tcnuevo]").forEach(h=>h.addEventListener("click",()=>_(h.dataset.tcnuevo))),a.querySelectorAll("[data-tcdel]").forEach(h=>h.addEventListener("click",()=>{const S=h.dataset.tcdel;$.nuevos.some(s=>s.id===S)?($.nuevos=$.nuevos.filter(s=>s.id!==S),delete $.draft[S]):$.quitar.has(S)?$.quitar.delete(S):$.quitar.add(S),b()})),a.querySelectorAll("[data-tcflag]").forEach(h=>h.addEventListener("change",()=>{const[S,s]=h.dataset.tcflag.split("|"),r=at(e,S);if(!r)return;const d=h.checked?1:0;$.draft[S]=$.draft[S]||{},d===Number(oe(r,s))?delete $.draft[S][s]:$.draft[S][s]=d,Object.keys($.draft[S]).length||delete $.draft[S],b()})),a.querySelectorAll("[data-tcadd]").forEach(h=>h.addEventListener("click",()=>{const S=Q(e).find(d=>d.grupo===h.dataset.tcadd),s=S&&(e.logisticsCentres||[]).find(d=>d.id===S.repId);if(!s)return;const r=Ot([s],zt);e.truckTypes=e.truckTypes||[],e.truckTypes.push(...r),F(e,{syncOnly:["truckTypes"]}),B(`${r.length} tipo(s) de camión agregados para ${S.nombre}`),b()}))}async function C(){let h=null;try{const m=await import("./reajuste-tarifa.js?v=d572f27656"),v=m.getReajusteCfg(o),N=Object.keys(v.indices||{}).sort(),j=v.base&&N.includes(v.base)?v.base:N[0],y=N.filter(I=>j&&I>j).reverse().find(I=>m.calcularReajuste(v,j,I,{conBorrador:!1}).ok);if(j&&y){const I=m.calcularReajuste(v,j,y,{conBorrador:!1});h={base:j,corte:y,C:I,rc:v,ITEMS:m.ITEMS}}else h={base:j,corte:null}}catch(m){console.warn("Reajuste:",m.message||m)}const S=m=>{const v=String(m||"").match(/^(\d{4})-(\d{2})$/);return v?new Date(+v[1],+v[2]-1,1).toLocaleDateString("es-CL",{month:"short",year:"numeric"}).replace(".",""):m||"—"},s=document.getElementById("tt-ref-ov");s&&s.remove();const r=document.createElement("div");r.id="tt-ref-ov",r.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const d=$.centro==="all"?new Set:new Set([$.centro]),t=m=>`${m>=0?"+":""}${Z(m*100,2)}%`,l=h&&h.C&&h.C.ok;r.innerHTML=`<div class="sv-card" style="background:var(--surface,#fff);max-width:560px;width:100%;max-height:90vh;overflow:auto;margin:0;padding:0;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <div class="tf-tabletitle" style="padding:16px 20px 8px"><h3>Proponer valores</h3><small>Queda como cambio sin guardar: revisas el impacto y guardas.</small></div>
      <div style="padding:0 20px;display:grid;gap:8px">
        <div class="tc-step ${l?"is-ok":"is-on"}"><span class="tc-step-n"><span class="material-symbols-outlined">percent</span></span><div><b>Costo base · reajuste por índices</b>
          <small>${l?`${K(S(h.base))} → ${K(S(h.corte))}: <b>${t(h.C.reajuste)}</b> (factor ${Z(h.C.factor,4)}) sobre el costo base de cada camión`:`Sin reajuste: faltan índices de un período posterior a la base (${K(S(h?.base))}). El costo base no cambia.`}</small>
          ${l?"":'<button class="sv-btn" data-chip data-chain-go="tarifas-transporte|reajuste" style="margin-top:6px"><span class="material-symbols-outlined">edit</span>Cargar índices</button>'}</div></div>
        <div class="tc-step is-ok"><span class="tc-step-n"><span class="material-symbols-outlined">calculate</span></span><div><b>Tarifa km · Motor de Costos</b>
          <small>Tarifa km normal y especial ajustadas al costo del motor en las rutas regionales del centro, con el costo base ${l?"reajustado":"actual"}. Sólo camiones base; los camiones fuera del motor no cambian.</small></div></div>
      </div>
      <div style="padding:12px 20px 0"><div class="sv-flbl" style="margin-bottom:6px">Centros</div>
        <label style="display:flex;gap:8px;align-items:center;font-weight:600;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(128,128,128,.3);margin-bottom:6px"><input type="checkbox" id="tt-ref-all"> Todos</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 12px">${i.map(m=>`<label style="display:flex;gap:8px;align-items:center;font-size:13px;padding:3px 0"><input type="checkbox" class="tt-ref-c" value="${K(m.grupo)}" ${d.has(m.grupo)?"checked":""}> ${K(m.nombreTabla)}</label>`).join("")}</div></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;padding:14px 20px;border-top:1px solid rgba(128,128,128,.2);margin-top:12px">
        <button class="sv-btn" id="tt-ref-no">Cancelar</button>
        <button class="sv-btn-p" id="tt-ref-ok"><span class="material-symbols-outlined">auto_fix_high</span>Proponer</button></div></div>`,document.body.appendChild(r),gt(r),r.querySelectorAll("[data-chain-go]").forEach(m=>m.addEventListener("click",()=>r.remove()));const x=()=>[...r.querySelectorAll(".tt-ref-c")];r.querySelector("#tt-ref-all").addEventListener("change",m=>x().forEach(v=>{v.checked=m.target.checked})),r.querySelector("#tt-ref-no").addEventListener("click",()=>r.remove()),r.addEventListener("click",m=>{m.target===r&&r.remove()}),r.querySelector("#tt-ref-ok").addEventListener("click",()=>{const m=new Set(x().filter(y=>y.checked).map(y=>y.value));if(!m.size){B("Elige al menos un centro.","error");return}r.remove();const v=new Map;let N=0;if(l){ja(e,h.C.factor,m).forEach(I=>{v.set(I.t.id,I.nuevo),I.nuevo!==Number(oe(I.t,I.campo))&&(($.draft[I.t.id]=$.draft[I.t.id]||{})[I.campo]=I.nuevo,N++)});const y=i.filter(I=>m.has(I.grupo)).map(I=>I.nombreTabla);$.reajuste={base:h.base,corte:h.corte,pesos:{...h.rc.pesos},indicesBase:Object.fromEntries(h.ITEMS.map(I=>[I.k,h.rc.indices[h.base]?.[I.k]??null])),indicesCorte:Object.fromEntries(h.ITEMS.map(I=>[I.k,h.rc.indices[h.corte]?.[I.k]??null])),variaciones:Object.fromEntries(h.C.filas.map(I=>[I.k,I.variacion])),reajuste:h.C.reajuste,factor:h.C.factor,grupos:y,propuesto_at:new Date().toISOString()}}else $.reajuste=null;const j=Sa(e,o,m,v);$.refrescado=!0,b(),B(N+j?`Propuesta en ${m.size} centro(s): ${N} costo(s) base reajustado(s)${l?` (${t(h.C.reajuste)})`:""} y ${j} tarifa(s) km desde el Motor de Costos. Revisa el impacto y guarda.`:"Los centros elegidos ya están al día: no hay valores que cambiar.","success")})}const A=[2,3,4,5,6,7,8,9,10,12,14,15,18,20,25,28];function _(h){const S=i.find(p=>p.repId===h),s=[...e.truckTypes||[],...$.nuevos].filter(p=>p.Id_centro===h),r=s.some(p=>_e(p)),d=s.filter(p=>!Ge(p)).map(p=>Ce(p)/1e3).sort((p,k)=>p-k),t=p=>p<=3?"chico":Kt.includes(p*1e3)?"base":"proporcional",l=p=>{const k=t(p);if(k==="chico")return"Tarifa propia: KM base, costo base y tarifa km (2 y 3 t mismo valor)";if(k==="base")return"Motor de Costos";const L=d.filter(D=>D<p).pop(),O=d.find(D=>D>p);return!L&&!O?"Sin camiones de referencia en el centro":!L||!O?`Igual al camión de ${L||O} t (sin vecino ${L?"superior":"inferior"})`:`Interpolada entre ${L} t y ${O} t (${Z((p-L)/(O-L)*100)}%)`},x=A.filter(p=>!s.some(k=>Ce(k)===p*1e3)&&!(p<=3&&r)),m=document.getElementById("tc-add-ov");m&&m.remove();const v=document.createElement("div");v.id="tc-add-ov",v.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const N={chico:["Chico 2–3 t","#713f12","#fef3c7"],base:["Base","#5c5f61","#eef0f2"],proporcional:["Proporcional","#1e3a8a","#dbeafe"]};v.innerHTML=`<div class="sv-card" style="background:var(--surface,#fff);max-width:760px;width:100%;max-height:90vh;overflow:auto;margin:0;padding:0;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <div class="tf-tabletitle" style="padding:16px 20px 8px"><h3>Agregar camión · ${K(S?S.nombreTabla:h)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${K(h)}</span></h3>
        <small>Elige las capacidades que opera el centro. Los intermedios toman su tarifa interpolada entre los camiones vecinos; puedes fijar valores manuales después.</small></div>
      <div style="overflow:auto;padding:0 20px"><table class="sv-table">
        <thead><tr><th style="width:36px"></th><th>Tipo camión</th><th class="r">Cap.</th><th>Tarifa</th><th>Cálculo</th></tr></thead>
        <tbody>${x.length?x.map(p=>{const k=t(p),[L,O,D]=N[k];return`<tr style="cursor:pointer" data-tcrow="${p}">
          <td><input type="checkbox" class="tc-add-c" value="${p}"></td>
          <td class="sv-b">Camión ${p} Ton</td><td class="r">${Z(p*1e3)} kg</td>
          <td><span class="sv-pill" style="background:${D};color:${O}">${L}</span></td>
          <td class="sv-sub" style="font-size:12px">${K(l(p))}</td></tr>`}).join(""):'<tr class="sv-empty"><td colspan="5">El centro ya tiene todas las capacidades disponibles.</td></tr>'}</tbody></table></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:14px 20px;border-top:1px solid rgba(128,128,128,.2);margin-top:10px">
        <span class="sv-sub" id="tc-add-n">Ningún camión seleccionado</span>
        <div style="display:flex;gap:8px"><button class="sv-btn" id="tc-add-no">Cancelar</button>
          <button class="sv-btn-p" id="tc-add-ok" disabled><span class="material-symbols-outlined">add</span>Agregar</button></div></div></div>`,document.body.appendChild(v);const j=()=>[...v.querySelectorAll(".tc-add-c")],y=()=>j().filter(p=>p.checked).map(p=>Number(p.value)),I=()=>{const p=y(),k=v.querySelector("#tc-add-ok");k.disabled=!p.length,v.querySelector("#tc-add-n").textContent=p.length?`${p.length} seleccionado(s): ${p.map(L=>L+" t").join(", ")}`:"Ningún camión seleccionado",v.querySelectorAll("[data-tcrow]").forEach(L=>{L.style.background=p.includes(Number(L.dataset.tcrow))?"#eff6ff":""})};v.querySelectorAll("[data-tcrow]").forEach(p=>p.addEventListener("click",k=>{const L=p.querySelector(".tc-add-c");k.target!==L&&(L.checked=!L.checked),L.checked&&Number(L.value)<=3&&j().forEach(O=>{O!==L&&Number(O.value)<=3&&(O.checked=!1)}),I()})),v.querySelector("#tc-add-no").addEventListener("click",()=>v.remove()),v.addEventListener("click",p=>{p.target===v&&v.remove()}),v.querySelector("#tc-add-ok").addEventListener("click",async()=>{const p=y();if(!p.length)return;v.remove(),p.forEach(L=>{const O=t(L),D=O==="proporcional"?{Kmbase:null,baseKM:null,baseRate:null,rateAjustNorm:null,rateAjustEsp:null,ratePerKm:null}:{Kmbase:0,baseKM:0,baseRate:0,rateAjustNorm:O==="chico"?0:null,ratePerKm:0};$.nuevos.push({id:`${h}-${L}`,Id_centro:h,type:`Camión ${L} Ton`,capacityTons:`Hasta ${L} Tons`,...D,capacidad_kg:L*1e3,metodo_tarifa:O,activo:!0,uso_despacho:!0,uso_retiro:!0,consolidado:O!=="chico",express:!0,camion_sap:String(L)})});const k=p.filter(L=>t(L)==="chico").length;B(`${p.length} camión(es) en el borrador.${k?" Ingresa KM base, costo base y tarifa km del camión chico.":""} Revisa y presiona «Guardar cambios».`,"success"),b()}),I()}async function R(){const h=Ue(e),S=$.nuevos.length,s=$.quitar.size;if(!h.length&&!S&&!s||$.guardando)return;const r=new Set(h.map(y=>y.t.id)).size,d=[...new Set([...h.map(y=>y.t.Id_centro),...$.nuevos.map(y=>y.Id_centro),...[...$.quitar].map(y=>(e.truckTypes||[]).find(I=>I.id===y)?.Id_centro).filter(Boolean)])],t=[S?`${S} camión(es) nuevo(s): ${$.nuevos.map(y=>y.type.replace("Camión ","")).join(", ")}`:"",s?`${s} camión(es) quitado(s)`:""].filter(Boolean).join(" · "),l=It(e,o),x=$.reajuste?` Incluye el reajuste polinómico de ${$.reajuste.reajuste>=0?"+":""}${Z($.reajuste.reajuste*100,2)}% (${$.reajuste.base} → ${$.reajuste.corte}).`:"";if(!await Ze(`Guardar cambios de flota y tarifas

${t?t+`.
`:""}${h.length?`Cambian ${h.length} ${h.length===1?"valor":"valores"} de ${r} ${r===1?"camión":"camiones"}`:"Sin cambios de valores"} (centros ${d.join(", ")}).${l?" "+l+".":""}${x}

El ajuste se aplica de inmediato a Tarifas Rutas (ZCAP), Tarifas Clientes ($/Kg, Min/Max, Express), Retiro Retorno, EbemaClick y el Cotizador. Queda registrada la fecha de actualización y la variación contra la tarifa vigente en Variación Tarifa.`,{aceptar:"Actualizar tarifas",icono:"warning"}))return;$.guardando=!0;try{await xt(e)}catch(y){console.warn("Tarifa vigente:",y.message||y),B("Aviso: no se pudo registrar la tarifa vigente previa ("+(y.message||y)+"). Los cambios se guardan igual.","error")}const v=ta(),N=new Date().toISOString();for(const y of $.quitar)try{await it("truckTypes",y),e.truckTypes=(e.truckTypes||[]).filter(I=>I.id!==y),delete $.draft[y]}catch(I){B("No se pudo quitar "+y+": "+(I.message||I),"error")}$.nuevos.length&&(e.truckTypes=e.truckTypes||[],$.nuevos.forEach(y=>{y.updated_by=v,y.updated_at=N,e.truckTypes.push(y)})),h.forEach(({t:y,c:I,v:p})=>{y[I]=Ve.includes(I)?Number(p)===1:Number(p)||0,y.updated_by=v,y.updated_at=N}),$.nuevos=[],$.quitar=new Set;const j=["truckTypes"];if($.reajuste){const y=o.reajuste=o.reajuste||{};y.historial=y.historial||[],y.historial.push({...$.reajuste,aplicado_at:N,aplicado_by:v,valores:h.length}),y.base=$.reajuste.corte,$.reajuste=null,j.push("tariffConfig")}$.draft={},$.refrescado=!1,$.guardando=!1,F(e,{syncOnly:j}),B(`Cambios guardados el ${me(N)}${t?" · "+t:""}${h.length?` · ${h.length} ${h.length===1?"valor":"valores"}`:""}. Siguiente paso: cargar en SAP y fijar como vigentes.`,"success"),b()}b()}const Aa="https://humhokvdowfqicjopbhf.supabase.co/functions/v1/cne-diesel-price";function kt(){return new Date().toISOString().slice(0,10)}function Ia(a){return!a||!a.precioLitro?'<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>':a.fuente==="cne"?`<span class="inline-flex flex-col items-center px-2 py-1 rounded bg-blue-100 text-blue-800 font-label-caps text-[10px] leading-tight">
      <span class="flex items-center gap-xs"><span class="material-symbols-outlined text-[12px]">cloud_done</span> API CNE</span>${a.cneRegion?`<br><span class="font-normal text-[10px] opacity-75">${a.cneRegion} ${a.cneMes||""}/${a.cneAnio||""}</span>`:""}
    </span>`:`<span class="inline-flex items-center gap-xs px-2 py-1 rounded bg-surface-container text-secondary font-label-caps text-[10px]">
    <span class="material-symbols-outlined text-[12px]">edit</span> Manual
  </span>`}function ot(a,e,o){const f=Q(e),n=new Date;a.innerHTML=`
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
            ${f.map(i=>{const c=o.combustibles[i.repId]||{};let b='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>';if(c.fecha){const w=Math.floor((n-new Date(c.fecha))/864e5);b=w>21?`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">warning</span> ${w}D SIN ACTUALIZAR</span>`:`<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">VIGENTE (${w}D)</span>`}const g=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(w=>w.nombre).join(", ")}</span>`:"",u=Number(c.ivaPct)||0,E=u>0?Math.round(Number(c.precioLitro||0)/(1+u/100)):Number(c.precioLitro||0);return`<tr class="border-b border-outline-variant" data-repid="${i.repId}">
                <td class="p-md font-bold">${i.nombre}${g}</td>
                <td class="p-md w-40">${G(`combustibles.${i.repId}.precioLitro`,c.precioLitro,'data-combustible-repid="'+i.repId+'" data-combustible-field="precio"')}</td>
                <td class="p-md w-28">${G(`combustibles.${i.repId}.ivaPct`,c.ivaPct??19,'data-combustible-repid="'+i.repId+'" data-combustible-field="iva"')}</td>
                <td class="p-md w-36 text-right font-data-mono text-data-mono font-bold text-primary">${E.toLocaleString("es-CL")}</td>
                <td class="p-md w-44">${$t(`combustibles.${i.repId}.fecha`,c.fecha,`data-combustible-repid="${i.repId}" data-combustible-field="fecha"`)}</td>
                <td class="p-md text-center">${b}</td>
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
            ${ue.map(i=>{const c=o.rendimientos[i]||{};return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${(i/1e3).toLocaleString("es-CL")}.000 kg</td>
                <td class="p-md w-32">${G(`rendimientos.${i}.cargado`,c.cargado)}</td>
                <td class="p-md w-32">${G(`rendimientos.${i}.vacio`,c.vacio)}</td>
                <td class="p-md text-center font-data-mono text-data-mono">${o.ejes[i]}</td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,a.querySelectorAll("[data-combustible-repid]").forEach(i=>{i.addEventListener("change",()=>{const c=i.dataset.combustibleRepid,b=i.dataset.combustibleField;if(c){if(o.combustibles[c]||(o.combustibles[c]={}),b==="precio"){const g=String(i.value).replace(/\./g,"").replace(",","."),u=g===""?0:Number(g);o.combustibles[c].precioLitro=isNaN(u)?0:u,o.combustibles[c].fuente="manual";const E=kt();o.combustibles[c].fecha=E,delete o.combustibles[c].cneRegion,delete o.combustibles[c].cneMes,delete o.combustibles[c].cneAnio}else if(b==="iva"){const g=Number(i.value);o.combustibles[c].ivaPct=!g||isNaN(g)||g<=0?19:g}else b==="fecha"&&(o.combustibles[c].fecha=i.value,o.combustibles[c].fuente="manual");i.dataset.handled="1",F(e),ot(a,e,o)}})}),document.getElementById("cne-update-btn")?.addEventListener("click",async()=>{const i=document.getElementById("cne-update-btn"),c=document.getElementById("cne-status");i.disabled=!0,i.innerHTML='<span class="material-symbols-outlined text-[16px] animate-spin">sync</span> Consultando CNE…',c.className="mb-md text-[12px] px-md py-sm rounded border bg-blue-50 border-blue-200 text-blue-800",c.textContent="Conectando con API CNE…",c.classList.remove("hidden");try{const g=await(await fetch(Aa)).json();if(!g.success)throw new Error(g.error||"Error desconocido en Edge Function");const u=g.data,E=kt();let w=0;f.forEach(C=>{const A=String(C.grupo).toUpperCase(),_=u[A];_&&(o.combustibles[C.repId]||(o.combustibles[C.repId]={}),o.combustibles[C.repId].precioLitro=_.precio,o.combustibles[C.repId].fecha=E,o.combustibles[C.repId].fuente="cne",o.combustibles[C.repId].cneRegion=_.region,o.combustibles[C.repId].cneMes=_.mes,o.combustibles[C.repId].cneAnio=_.anio,o.combustibles[C.repId].ivaPct||(o.combustibles[C.repId].ivaPct=19),w++)}),F(e),c.className="mb-md text-[12px] px-md py-sm rounded border bg-green-50 border-green-200 text-green-800",c.textContent=`✓ ${w} centros actualizados — precio CNE Diésel más reciente. Fecha de actualización: ${E}.`,ot(a,e,o)}catch(b){c.className="mb-md text-[12px] px-md py-sm rounded border bg-red-50 border-red-200 text-red-800",c.textContent=`Error: ${b.message}`,i.disabled=!1,i.innerHTML='<span class="material-symbols-outlined text-[16px]">cloud_download</span> Actualizar desde CNE'}})}function Nt(a,e,o){const f=Q(e),n=Number(o.variables.valorUF)||0;o.soapTransversal||(o.soapTransversal={}),a.innerHTML=`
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
            ${f.map(i=>{const c=Number(o.seguros[i.repId])||0,b=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(g=>g.nombre).join(", ")}</span>`:"";return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${i.nombre}${b}</td>
                <td class="p-md w-32">${G(`seguros.${i.repId}`,c)}</td>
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
            ${ue.map(i=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${i/1e3}.000 kg</td>
                <td class="p-md w-40">${G(`soapTransversal.${i}`,o.soapTransversal[i]||0)}</td>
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
              ${f.map(i=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${i.nombre}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${ue.map(i=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${i/1e3}.000 kg</td>
                ${f.map(c=>{const b=`${c.repId}|${i}`,g=o.permisosSoap[b]||{};return`<td class="p-sm w-32">${G(`permisosSoap.${b}.permiso`,g.permiso)}</td>`}).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,document.getElementById("seg-uf-live").addEventListener("input",i=>{const c=Number(i.target.value)||0;document.getElementById("seg-uf-display").textContent=V(c),a.querySelectorAll(".seg-clp-cell").forEach(b=>{const g=Number(b.dataset.uf)||0;b.textContent=V(g*c)})}),document.getElementById("seg-uf-live").addEventListener("change",i=>{o.variables.valorUF=Number(i.target.value)||0,F(e)}),a.querySelectorAll('[data-path^="seguros."]').forEach(i=>{i.addEventListener("change",()=>{const c=Number(document.getElementById("seg-uf-live").value)||0;a.querySelectorAll(".seg-clp-cell").forEach((b,g)=>{const u=f[g];if(!u)return;const E=Number(o.seguros[u.repId])||0;b.dataset.uf=E,b.textContent=V(E*c)})})}),document.getElementById("ps-csv").addEventListener("change",i=>{const c=i.target.files[0];c&&Xe(c,b=>{let g=0;b.forEach(u=>{const E=e.logisticsCentres.find(A=>A.id===(u.Centro_SAP||"").trim()),w=Ct(u.Tipo_Camion_Kg);if(!E||!ue.includes(w))return;const C=`${nt(e,E.id)}|${w}`;o.permisosSoap[C]=o.permisosSoap[C]||{},o.permisosSoap[C].permiso=Number(u.Permiso_Circulacion)||0,g++}),F(e),B(`${g} registros de Permiso de Circulación actualizados`),Nt(a,e,o)})})}function Ta(a,e,o){let f=re(e).historico||[];const n=new Set,i=(e.routes||[]).filter(t=>t.activo),c=Q(e),b=new Map((e.transportZones||[]).map(t=>[t.zona,t])),g=new Map;i.forEach(t=>{t.id&&g.set(String(t.id).toUpperCase(),t),t.codigo&&g.set(String(t.codigo).toUpperCase(),t)});const u=["1001","1002","1003"],E=["1005"],w=c.find(t=>t.centroIds.some(l=>u.includes(String(l)))),C=c.find(t=>t.centroIds.some(l=>E.includes(String(l)))),A=[w?.grupo,C?.grupo].filter(Boolean),_=!!(w&&C&&w.grupo!==C.grupo),R=t=>(t||"").toLowerCase().replace(/región\s+(de\s+la\s+|de\s+los\s+|de\s+|del\s+)?/i,"").replace(/región/i,"").replace(/metro\w*/i,"metropolitana").trim();function h(t,l){if(!t||l.size===0)return!0;const x=R(t);return[...l].some(m=>x.includes(m)||m.includes(x))}function S(t,l=null){const x=new Set(t),m=t.flatMap(T=>(c.find(P=>P.grupo===T)?.centroIds||[]).map(String));_&&m.some(T=>[...u,...E].includes(T))&&A.forEach(T=>x.add(T));const v=new Set;[...x].forEach(T=>{(c.find(P=>P.grupo===T)?.centroIds||[]).forEach(P=>v.add(String(P)))});const N=i.filter(T=>(T.tipo||"").toLowerCase()!=="comuna"||T.clasificRuta!=="Regional"?!1:T.origen_grupo?x.has(T.origen_grupo):v.has(String(T.origenId))),j=new Set;N.forEach(T=>{T.id&&j.add(String(T.id).toUpperCase()),T.codigo&&j.add(String(T.codigo).toUpperCase())});const y=new Map((e.transportZones||[]).map(T=>[T.zona,T])),I=new Map;N.forEach(T=>{const z=(T.comuna||T.destino||"").trim().toLowerCase();z&&!I.has(z)&&I.set(z,T.id_zona_transporte||(T.destino||"").trim().toUpperCase())});const p=new Map;f.forEach(T=>{const z=String(T.idRuta).toUpperCase();let P=g.get(z),H;if(P&&j.has(z))H=P.id_zona_transporte||(P.destino||"").trim().toUpperCase()||T.idRuta;else if(P&&(P.tipo||"").toLowerCase()==="sector"){const Ie=(y.get(P.id_zona_transporte)?.comuna||"").trim().toLowerCase(),ae=Ie?I.get(Ie):null;if(!ae)return;H=ae,P=N.find(pe=>(pe.id_zona_transporte||(pe.destino||"").trim().toUpperCase())===ae)||P}else return;p.has(H)||p.set(H,{ton:0,clientes:new Set,obras:new Set,rutasByGrupo:{}});const U=p.get(H);U.ton+=T.ton,T.idCliente&&T.idCliente!=="-"&&U.clientes.add(T.idCliente),T.idObra&&T.idObra!=="-"&&U.obras.add(T.idObra);const Y=P.origen_grupo||`_id_${P.origenId}`;U.rutasByGrupo[Y]||(U.rutasByGrupo[Y]=P)});const k=new Map;if(_&&w&&C&&x.has(w.grupo)&&x.has(C.grupo)){const T=new Map;for(const[z,P]of p.entries()){const U=(Object.values(P.rutasByGrupo)[0]?.destino||"").trim().toUpperCase();U&&(T.has(U)||T.set(U,[]),T.get(U).push(z))}for(const z of T.values()){if(z.length<=1)continue;const P=z.find(U=>Object.keys(p.get(U).rutasByGrupo).includes(w.grupo))||z[0],H=p.get(P);for(const U of z){if(U===P)continue;const Y=p.get(U);H.ton+=Y.ton,Y.clientes.forEach(ge=>H.clientes.add(ge)),Y.obras.forEach(ge=>H.obras.add(ge)),Object.assign(H.rutasByGrupo,Y.rutasByGrupo),k.set(U,P),p.delete(U)}}}let L=0,O=0;for(const T of p.values()){const z=Object.values(T.rutasByGrupo)[0];["ISLA","EXTREMA"].includes((z?.caracteristica||"").toUpperCase())?O+=T.ton:L+=T.ton}let D=N;if(l){const T=c.find(P=>P.grupo===l),z=new Set((T?.centroIds||[]).map(String));D=N.filter(P=>P.origen_grupo?P.origen_grupo===l:z.has(String(P.origenId)))}const J=new Map;return D.forEach(T=>{const z=T.id_zona_transporte||(T.destino||"").trim().toUpperCase()||T.codigo,P=k.get(z)||z;J.has(P)||J.set(P,T)}),[...J.entries()].map(([T,z])=>{const P=p.get(T),H=P?.ton||0;let U=z.codigo||"";if(P?.rutasByGrupo&&l){const ae=c.find(Fe=>Fe.grupo===l),pe=new Set((ae?.centroIds||[]).map(String)),rt=Object.entries(P.rutasByGrupo).find(([Fe,Lt])=>Fe===l||pe.has(String(Lt?.origenId)));rt&&(U=rt[1]?.codigo||U)}const Y=P?Object.values(P.rutasByGrupo):[z],ge=[...new Set(Y.map(ae=>ae.id).filter(Boolean))],Ie=[...new Set(Y.map(ae=>ae.codigo).filter(Boolean))];return{rutaId:z.id||T,rutaCodigo:U,_allRutaIds:ge,_allRutaCodigos:Ie,ruta:z,clientes:P?.clientes.size||0,obras:P?.obras.size||0,toneladas:H,peso:(()=>{const pe=["ISLA","EXTREMA"].includes((z.caracteristica||"").toUpperCase())?O:L;return pe>0?H/pe:0})(),zonaTransporte:z.id_zona_transporte||"",caracteristica:z.caracteristica||"NORMAL"}}).sort((T,z)=>z.toneladas-T.toneladas||(T.ruta?.destino||"").localeCompare(z.ruta?.destino||"","es"))}const s=50;function r(t,l,x=!1){const m=t.replace(/[^a-z0-9]/gi,"_");if(!l.length)return`
      <div class="bg-surface-container-lowest border border-outline-variant p-md mb-md shadow-sm">
        <h3 class="font-body-lg font-bold text-on-surface mb-xs">${M(t)}</h3>
        <p class="text-secondary text-[12px]">Sin rutas Regional+COMUNA con zona registrada en el histórico.</p>
      </div>`;const v=l.reduce((p,k)=>p+k.toneladas,0),N=x?l:l.slice(0,s),j=!x&&l.length>s,y=l.filter(p=>p.toneladas>0).length;function I(p,k){const L=Math.min(100,p.toneladas/(l[0].toneladas||1)*100),O=(p.caracteristica||"").toUpperCase(),T=["ISLA","EXTREMA"].includes(O)?'<span class="ml-xs inline-flex px-1 py-0.5 rounded text-[9px] font-bold '+(O==="ISLA"?"bg-blue-100 text-blue-700":"bg-orange-100 text-orange-700")+'">'+O+"</span>":"";return`<tr class="border-b border-outline-variant">
        <td class="p-sm text-right text-secondary font-data-mono text-[11px]">${k+1}</td>
        <td class="p-sm font-data-mono text-[11px] text-primary font-bold">${M(p.rutaCodigo)}</td>
        <td class="p-sm">
          ${M(p.ruta?.destino||"")}
          ${T}
        </td>
        <td class="p-sm text-secondary text-[11px]">${M(p.zonaTransporte)}</td>
        <td class="p-sm text-right">${p.clientes}</td>
        <td class="p-sm text-right">${p.obras}</td>
        <td class="p-sm text-right font-data-mono text-[11px]">${p.toneladas.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
        <td class="p-sm text-right font-bold font-data-mono text-[11px]">${(p.peso*100).toFixed(2)}%</td>
        <td class="p-sm">
          ${p.toneladas>0?`<div class="w-20 h-2 bg-surface-container-high rounded-full overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:${L}%"></div></div>`:""}
        </td>
      </tr>`}return`
      <div class="border-2 border-outline-variant shadow-sm mb-xl rounded overflow-hidden" id="part-tabla-${m}">
        <div class="flex items-center justify-between px-lg pt-md pb-sm border-b-2 border-primary bg-surface-container-high">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary text-[20px]">route</span>
            <h3 class="font-headline-sm font-bold text-on-surface">${M(t)}</h3>
          </div>
          <div class="flex items-center gap-md">
            <span class="font-data-mono text-[11px] text-secondary">${y} rutas con histórico · ${v.toLocaleString("es-CL",{maximumFractionDigits:1})} ton · ${l.length} total</span>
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
            <tbody class="font-body-md text-body-md" id="part-tbody-${m}">
              ${N.map((p,k)=>I(p,k)).join("")}
            </tbody>
            <tfoot>
              <tr class="bg-surface-container-high border-t-2 border-outline-variant font-bold">
                <td colspan="6" class="p-sm text-right">Total histórico</td>
                <td class="p-sm text-right font-data-mono text-[11px]">${v.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
                <td class="p-sm text-right font-data-mono text-[11px]">100%</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
        ${j?`
        <div class="px-lg py-sm flex items-center gap-sm border-t border-outline-variant bg-surface-container-lowest">
          <span class="text-[11px] text-secondary">Mostrando ${s} de ${l.length} rutas (${l.length-s} sin histórico ocultas)</span>
          <button class="part-ver-todas ml-auto border border-outline-variant text-secondary hover:bg-surface-container-high px-md py-xs rounded text-[11px] uppercase" data-uid="${m}" data-nombre="${M(t)}">
            Ver todas (${l.length})
          </button>
        </div>`:""}
      </div>`}function d(){const t=f.length>0,l=[],x=new Set;c.forEach(m=>{x.has(m.grupo)||(_&&A.includes(m.grupo)?(A.forEach(v=>{const N=c.find(j=>j.grupo===v);l.push({nombre:N?.nombre||v,grupos:A,filtroGrupo:v})}),A.forEach(v=>x.add(v))):(l.push({nombre:m.nombre||m.grupo,grupos:[m.grupo]}),x.add(m.grupo)))}),console.log("[PART] gruposMostrar:",l.map(m=>m.nombre),"| hasHist:",t,"| histLen:",f.length),t&&l.forEach(m=>{const v=S(m.grupos,m.filtroGrupo||null);console.log("[PART] TABLA",m.nombre,"| filtroGrupo:",m.filtroGrupo,"| resultados:",v.length,"| primeraRuta:",v[0]?.rutaCodigo)}),a.innerHTML=`
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
        <div class="flex items-center justify-between flex-wrap gap-sm">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary">donut_large</span>
            <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Participación Rutas</h2>
            ${t?`<span class="text-[11px] text-secondary font-data-mono">${f.length.toLocaleString("es-CL")} registros · Histórico 6M</span>`:""}
          </div>
          <button id="part-sync-hist" class="border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase transition-colors">
            <span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico
          </button>
        </div>
      </div>
      ${t?l.map(m=>r(m.nombre,S(m.grupos,m.filtroGrupo||null),n.has(m.nombre))).join(""):`
      <div class="bg-amber-50 border border-amber-200 text-amber-800 text-[12px] p-md rounded">
        Sin datos históricos. Presione <b>Actualizar Histórico</b> (fuente FLETE 360, 6 meses móviles).
      </div>`}
    `,document.getElementById("part-sync-hist")?.addEventListener("click",async()=>{const m=document.getElementById("part-sync-hist");m&&(m.disabled=!0,m.textContent="Cargando...");try{const v=await Ee(!0);v&&v.length>0?(f=v,re(e).historico=v,B(`✓ Histórico actualizado: ${v.length} registros.`),d()):(B("No hay datos en caché. Cargue el CSV en Tarifas Clientes → Histórico.","error"),m&&(m.disabled=!1,m.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico'))}catch(v){B("Error: "+v.message,"error"),m&&(m.disabled=!1,m.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico')}}),a.querySelectorAll(".part-ver-todas").forEach(m=>{m.addEventListener("click",()=>{n.add(m.dataset.nombre),d()})}),a.querySelectorAll(".part-guardar-centro").forEach(m=>{m.addEventListener("click",()=>{const v=m.dataset.grupo,N=l.find(y=>y.nombre===v);if(!N)return;const j=S(N.grupos);if(!j.length){B("Sin datos para guardar.","error");return}try{o.participacionRutas=o.participacionRutas||{},j.forEach(y=>{const I={pct:Math.round(y.peso*1e4)/100,peso:y.peso,cluster:y.peso>=.3?1:y.peso>=.1?2:3,caracteristica:y.caracteristica};o.participacionRutas[y.rutaId]=I,o.participacionRutas[y.rutaCodigo]=I,(y._allRutaIds||[]).forEach(p=>{p&&(o.participacionRutas[p]=I)}),(y._allRutaCodigos||[]).forEach(p=>{p&&(o.participacionRutas[p]=I)})}),F(e),B(`✓ Participación guardada: ${j.length} rutas de ${v}.`)}catch(y){B("Error: "+y.message,"error")}})})}f.length===0?(a.innerHTML='<div class="flex items-center gap-sm text-secondary p-lg"><span class="material-symbols-outlined animate-spin">refresh</span> Cargando histórico...</div>',Ee().then(t=>{t&&t.length>0&&(f=t,re(e).historico=t),d()}).catch(()=>d())):d()}function Rt(a,e,o){const f=e.logisticsCentres,n=Q(e),i=o.variables,c=new Date;let b="";if(i.fechaUF){const g=Math.floor((c-new Date(i.fechaUF))/864e5);g>30&&(b=`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> ${g} DÍAS SIN ACTUALIZAR</span>`)}else b='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> SIN FECHA</span>';a.innerHTML=`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-lg mb-lg">
      <!-- Valor UF y Margen -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Valor UF y Margen de Ganancia</h3>
        <div class="grid grid-cols-2 gap-md">
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">VALOR UF (CLP) ${b}</label>
            ${G("variables.valorUF",i.valorUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">FECHA ACTUALIZACIÓN UF</label>
            ${$t("variables.fechaUF",i.fechaUF)}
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
          ${n.map(g=>`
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
          ${ue.map(g=>`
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
      ${Et(n,(g,u)=>`variables.mantencion.costos.${g}|${u}`,(g,u)=>(i.mantencion.costos||{})[`${g}|${u}`])}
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
      ${Et(n,(g,u)=>`kmOfrecidos.${g}|${u}`,(g,u)=>o.kmOfrecidos[`${g}|${u}`])}
    </div>

  `,document.getElementById("km-csv").addEventListener("change",g=>{const u=g.target.files[0];u&&Xe(u,E=>{let w=0;E.forEach(C=>{const A=f.find(R=>R.id===(C.Centro_SAP||"").trim()),_=Ct(C.Tipo_Camion_Kg);!A||!ue.includes(_)||(o.kmOfrecidos[`${nt(e,A.id)}|${_}`]=Number(C.KM_Mensual)||0,w++)}),F(e),B(`${w} registros de KM Mensuales actualizados`),Rt(a,e,o)})})}function te(a,e,o){const f=Q(e),n=f.find(t=>t.centroIds.some(l=>["1001","1002","1003"].includes(String(l)))),i=f.find(t=>t.centroIds.some(l=>["1005"].includes(String(l)))),c=!!(n&&i),b=c?[...f.filter(t=>t!==n&&t!==i),{grupo:"__STGO_SB__",nombre:"Santiago + San Bernardo",centroIds:[...n?.centroIds||[],...i?.centroIds||[]],repId:n?.repId}].sort((t,l)=>(t.nombre||"").localeCompare(l.nombre||"","es")):f;let g=lt(e,o);if(ne==="regional"?g=g.filter(t=>(t.ruta.tipo||"").toUpperCase()==="COMUNA"&&t.ruta.clasificRuta==="Regional"):ne==="interregional"&&(g=g.filter(t=>t.ruta.clasificRuta==="Interregional")),q.size>0){const t=new Set(q);t.has("__STGO_SB__")&&c&&(t.delete("__STGO_SB__"),n&&t.add(n.grupo),i&&t.add(i.grupo)),g=g.filter(l=>t.has(l.ruta.origen_grupo))}c&&(q.size===0||q.has("__STGO_SB__")||q.has(n?.grupo)&&q.has(i?.grupo))&&(g=Ea(g,n.grupo,i.grupo));const E=new Set(g.map(t=>t.ruta.destino||t.ruta.nombre||"").filter(Boolean));if(de&&(g=g.filter(t=>String(t.truckType?.capKg)===de)),je){const t=je.toLowerCase();g=g.filter(l=>(l.ruta.destino||l.ruta.nombre||"").toLowerCase().includes(t))}const w=ne!=="interregional",C={};f.forEach(t=>{C[t.grupo]=t.nombre});const A=o.participacionRutas||{},_=new Map;(e.extraCosts||[]).filter(t=>t.activo!==!1).forEach(t=>{const l=`${t.zona_id}__${t.ejes}`,x=_.get(l)||{ida:0,vuelta:0};_.set(l,{ida:x.ida+(Number(t.costo_ida)||0),vuelta:x.vuelta+(Number(t.costo_vuelta)||0)})});function R(t,l){const x=l<=1e4?2:3,m=_.get(`${t.id_zona_transporte}__${x}`);return m?m.ida+m.vuelta:0}const h=["Centro","ID Ruta","Destino","Clasificación","Tipo Camión (Kg)","KM","Peajes","Comb. Ida","Comb. Vuelta","Seguros","Costos Extras","Mantención","Neumáticos","GPS","Rem. Chofer","Var. Chofer","Factor","Costo Vuelta","Costo Total","Costo/KM"],S=w?[...h,"Peso","T. Ponderada"]:h;function s(){return q.size===0?"Todos los centros":q.size===1?b.find(t=>q.has(t.grupo))?.nombre||"1 centro":`${q.size} centros seleccionados`}a.innerHTML=`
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
              <input type="checkbox" id="mc-c-all" ${q.size===0?"checked":""}>
              <span class="font-body-md text-body-md font-bold">Todos</span>
            </label>
            ${b.map(t=>`
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer">
              <input type="checkbox" class="mc-c-item" value="${M(t.grupo)}" ${q.has(t.grupo)?"checked":""}>
              <span class="font-body-md text-body-md">${M(t.nombre)}</span>
            </label>`).join("")}
          </div>
        </div>

        <!-- Tipo camión -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO CAMIÓN (KG)</label>
          <select id="mc-f-capkg" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="5000"  ${de==="5000"?"selected":""}>5.000 Kg</option>
            <option value="10000" ${de==="10000"?"selected":""}>10.000 Kg</option>
            <option value="15000" ${de==="15000"?"selected":""}>15.000 Kg</option>
            <option value="28000" ${de==="28000"?"selected":""}>28.000 Kg</option>
          </select>
        </div>

        <!-- Búsqueda destino (datalist filtrado por centros) -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">BUSCAR DESTINO</label>
          <input id="mc-f-comuna" type="text" list="mc-destinos-list"
            placeholder="Filtrar destino..." value="${M(je)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
          <datalist id="mc-destinos-list">
            ${[...E].sort().map(t=>`<option value="${M(t)}">`).join("")}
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
              ${S.map((t,l)=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase whitespace-nowrap${l>2?" text-right":""}">${t}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-data-mono text-data-mono">
            ${g.length===0?`<tr><td colspan="${S.length}" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>`:g.slice(X*Pe,(X+1)*Pe).map(t=>{const x=(A[t.ruta.id]||A[t.ruta.codigo]||(t.ruta._allCodigos||[]).reduce((k,L)=>k||A[L],null)||(t.ruta._allIds||[]).reduce((k,L)=>k||A[L],null))?.pct||0,m=Math.round((t.item11_costoKmFinal||0)*x/100),v=t._merged?(C[t.ruta.origen_grupo]||t.ruta.origen_grupo)+"+SB":C[t.ruta.origen_grupo]||t.ruta.origen_grupo,N=(t.item3_soapKm||0)+(t.item4_seguroKm||0),j=t.truckType?.capKg||t.capKg||0,y=j?j.toLocaleString("es-CL"):"—",I=R(t.ruta,j),p=t.ruta.clasificRuta==="Interregional";return`<tr class="border-b border-outline-variant${p?" bg-blue-50/30":""}">
                    <td class="p-md font-bold whitespace-nowrap">${v}</td>
                    <td class="p-md">${t.ruta.codigo}</td>
                    <td class="p-md whitespace-nowrap">${t.ruta.destino||""}</td>
                    <td class="p-md text-right">${t.ruta.clasificRuta||""}</td>
                    <td class="p-md text-right">${y}</td>
                    <td class="p-md text-right">${t.km}</td>
                    <td class="p-md text-right">${V(t.item1_peajes)}</td>
                    <td class="p-md text-right">${V(t.combIda)}</td>
                    <td class="p-md text-right">${V(t.combVuelta)}</td>
                    <td class="p-md text-right">${V(N)}</td>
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
                    ${w?`
                    <td class="p-md text-right">${p?"—":x.toFixed(2)+"%"}</td>
                    <td class="p-md text-right">${p?"—":V(m)}</td>`:""}
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${ia(g.length,X,Pe,"mc-pag-prev","mc-pag-next")}
    </div>
  `,a.querySelectorAll(".mc-tipo-btn").forEach(t=>{t.addEventListener("click",()=>{ne=t.dataset.tipo,X=0,te(a,e,o)})});const r=document.getElementById("mc-centro-btn"),d=document.getElementById("mc-centro-panel");r?.addEventListener("click",t=>{t.stopPropagation(),d.classList.toggle("hidden")}),document.addEventListener("click",()=>d?.classList.add("hidden"),{once:!0}),document.getElementById("mc-c-all")?.addEventListener("change",()=>{q.clear(),a.querySelectorAll(".mc-c-item").forEach(t=>t.checked=!1),X=0,te(a,e,o)}),a.querySelectorAll(".mc-c-item").forEach(t=>{t.addEventListener("change",()=>{q.clear(),a.querySelectorAll(".mc-c-item:checked").forEach(l=>q.add(l.value)),X=0,te(a,e,o)})}),document.getElementById("mc-f-capkg")?.addEventListener("change",t=>{de=t.target.value,X=0,te(a,e,o)}),document.getElementById("mc-f-comuna")?.addEventListener("input",t=>{const l=t.target.selectionStart;je=t.target.value,X=0,te(a,e,o);const x=document.getElementById("mc-f-comuna");x&&(x.focus(),x.setSelectionRange(l,l))}),document.getElementById("mc-reset")?.addEventListener("click",()=>{q.clear(),de="",je="",X=0,te(a,e,o)}),document.getElementById("mc-pag-prev")?.addEventListener("click",()=>{X=Math.max(0,X-1),te(a,e,o)}),document.getElementById("mc-pag-next")?.addEventListener("click",()=>{X=Math.min(Math.ceil(g.length/Pe)-1,X+1),te(a,e,o)}),document.getElementById("mc-actualizar")?.addEventListener("click",async()=>{const t=document.getElementById("mc-actualizar");t&&(t.disabled=!0,t.textContent="Calculando...");try{if(!re(e).historico?.length){const v=await Ee();v?.length&&(re(e).historico=v)}const l=De(e);l&&Object.keys(l).length>0&&(o.participacionRutas=l,F(e));const x=q.size===1?[...q][0]:"",m=Be(e,o,x);B(`Tarifas actualizadas — ${m.size} tipo(s) de camión sincronizado(s)`),te(a,e,o)}finally{t&&(t.disabled=!1,t.textContent="Actualizar Tarifas")}}),document.getElementById("mc-export")?.addEventListener("click",()=>{const t=[...h,...w?["Peso_Pct","Tarifa_Ponderada"]:[]],l=g.map(x=>{const m=x._merged?(C[x.ruta.origen_grupo]||x.ruta.origen_grupo)+"+SB":C[x.ruta.origen_grupo]||x.ruta.origen_grupo,N=(A[x.ruta.id]||A[x.ruta.codigo]||(x.ruta._allCodigos||[]).reduce((O,D)=>O||A[D],null)||(x.ruta._allIds||[]).reduce((O,D)=>O||A[D],null))?.pct||0,j=Math.round((x.item11_costoKmFinal||0)*N/100),y=(x.item3_soapKm||0)+(x.item4_seguroKm||0),I=x.truckType?.capKg||x.capKg||0,p=R(x.ruta,I),k=x.ruta.clasificRuta==="Interregional",L=[m,x.ruta.codigo,x.ruta.destino||"",x.ruta.clasificRuta||"",I||"",x.km,Math.round(x.item1_peajes),Math.round(x.combIda||0),Math.round(x.combVuelta||0),Math.round(y),Math.round(p),Math.round(x.item5_mantKm),Math.round(x.item6_neumKm),Math.round(x.item7_gpsKm),Math.round(x.item8_choferBaseDiario),Math.round(x.item9_varChofer),(x.factorRuta||1).toFixed(2),Math.round(x.costoVuelta||0),Math.round(x.item10_costoRutaTotal),Math.round(x.item11_costoKmFinal)];return w&&L.push(k?"":N.toFixed(2),k?"":j),L});Re(`motor_costo_${ne}_${Date.now()}.csv`,Ne(t,l)),B("CSV exportado")})}export{ps as gruposReajuste,us as proponerReajusteCamiones,ja as reajusteCamionesFilas,da as renderTariffTransportView,Ha as setActiveSub};
