import{getDatabase as Lt,saveDatabase as B,getCentreName as Te,getTariffConfig as Pt,getClientTariffConfig as oe,truckCapKg as Ne,getOrigenGroups as X,getGroupRepId as nt,buildTruckTypes as Mt,TRUCK_BASE_TYPES as zt,loadHistoricoFlete360 as Ee,deleteRow as it}from"./data.js?v=99b844b255";import{CAP_LIST as ue,calcularMatrizCostos as lt,calcularCostoRuta as Ot}from"./tarifas-engine.js?v=6a4e66f577";import{formatCLP as V,parseCSV as qe,showAlert as D,toCSV as Re,downloadFile as ke,escapeHtml as L}from"./utils.js";import{supabase as Dt}from"./supabase-client.js?v=fd17fd7d20";import{getField as Q}from"./zonas-transporte.js?v=ae3cbe6686";import{renderZcapView as ct,calcZcapRow as dt}from"./zcap.js?v=9fa1961c2e";import{capKgRow as Ce,esBase as Le,esChico as _e,esProporcional as Ge,interpolarComponentes as pt,etiquetaMetodo as Vt,CAPS_BASE as Bt}from"./flota.js?v=bf24405fb4";import{can as ut}from"./permisos.js?v=a8b193e9fb";import{renderPeajesV2 as He,setPeajesTab as mt,renderCombustiblesV2 as Kt,renderSegurosV2 as Ut,renderCostosExtrasV2 as Ft,renderVariablesV2 as qt,renderMotorV2 as Gt}from"./tarifas-insumos.js?v=b851822b9a";import{esc as K,fmt as Z,clp as ge,numIn as bt,wireNumIns as Ht,rerenderKeepFocus as ft,debounce as Zt,chainHtml as Jt,wireChain as Xt,changesBarHtml as Qt,wireChangesBar as Wt,textoImpacto as Yt,setParamPill as ea,usuarioSesion as ta}from"./tarifas-ui.js?v=ae8de72c16";import{confirmar as Ze}from"./confirmar.js?v=84d7f13f40";import{cargarVigente as aa,vigenteCache as Je,onVigente as sa,asegurarVigente as gt,wireAvisoCamiones as oa,valorParam as xt,ultimaActualizacion as ht,fechaHora as me,usuarioCorto as vt,estilosVigente as ra,diffCamiones as na}from"./tarifa-vigente.js?v=4f5090eb08";window.addEventListener("db_sync_error",a=>{const e=a.detail||"Error desconocido";typeof D=="function"&&D("Error al guardar en servidor: "+e+". Los cambios están guardados localmente pero podrían perderse al recargar.","error")});let Y="peajes";function Ga(a){Y=a}let Ha="",we="",be="",se=!1,le=!1,Pe="",xe="",ce=!1,he=!1,Za="",Ja="",Xa="",re="regional",G=new Set,de="",je="",J=0,Qa="",Wa="",Ya="",es="",ts=0,as=0;const Me=50;function ia(a,e,s,m,n){if(a<=s)return"";const i=Math.ceil(a/s),c=e*s+1,x=Math.min((e+1)*s,a),b=e===0?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer",p=e>=i-1?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer";return`<div class="flex items-center justify-between mt-sm pt-sm border-t border-outline-variant text-[12px] text-secondary">
    <span>${c.toLocaleString("es-CL")}–${x.toLocaleString("es-CL")} de ${a.toLocaleString("es-CL")} filas</span>
    <div class="flex items-center gap-xs">
      <button id="${m}" class="px-sm py-xs border border-outline-variant rounded ${b}" ${e===0?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_left</span>
      </button>
      <span class="px-sm">Pág. ${e+1} / ${i}</span>
      <button id="${n}" class="px-sm py-xs border border-outline-variant rounded ${p}" ${e>=i-1?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_right</span>
      </button>
    </div>
  </div>`}function la(a,e,s){const m=e.split(".");let n=a;for(let i=0;i<m.length-1;i++)(typeof n[m[i]]!="object"||n[m[i]]===null)&&(n[m[i]]={}),n=n[m[i]];n[m[m.length-1]]=s}function ss(a,e,s){const m=e.split(".");let n=a;for(const i of m){if(n==null)return s;n=n[i]}return n===void 0?s:n}const Se="w-full border border-[#CED4DA] p-xs font-data-mono text-data-mono text-right focus:border-primary focus:ring-0 transition-all bg-white rounded";function H(a,e,s=""){const m=Number(e??0),n=isNaN(m)?"0":m.toLocaleString("es-CL",{maximumFractionDigits:6});return`<input type="text" inputmode="decimal" class="${Se}" data-path="${a}" data-numeric="1" value="${n}" ${s}>`}function yt(a,e,s=""){return`<input type="date" class="${Se} text-left" data-path="${a}" value="${e||""}" ${s}>`}function os(a,e,s=""){return`<input type="text" class="${Se} text-left" data-path="${a}" value="${e||""}" ${s}>`}function $t(a,e,s){return`
    <div class="bg-surface border border-outline-variant overflow-x-auto rounded">
      <table class="w-full zebra-table border-collapse">
        <thead>
          <tr class="bg-surface-container-high text-left border-b border-outline-variant">
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo Camión</th>
            ${a.map(m=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${m.nombre}</th>`).join("")}
          </tr>
        </thead>
        <tbody class="font-body-md text-body-md">
          ${ue.map(m=>`
            <tr class="border-b border-outline-variant">
              <td class="p-md font-bold font-data-mono text-data-mono">${m/1e3}.000 kg</td>
              ${a.map(n=>`<td class="p-sm w-28">${H(e(n.repId,m),s(n.repId,m))}</td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}function Xe(a,e){const s=new FileReader;s.onload=m=>e(qe(m.target.result)),s.readAsText(a,"UTF-8")}function Et(a){let e=Number(String(a).replace(/[^\d.]/g,""));return e?(e<=28&&(e=e*1e3),e):0}const ca=["peajes","peajes-inter","concesiones"];function da(a){const e=Lt(),s=Pt(e),m=ca.includes(Y),n=["camiones","zcap","peajes","peajes-inter","concesiones","combustibles","seguros","costos-extras","variables","resultados","resultados-inter","variacion","reajuste"];if(gt(e).catch(c=>console.warn("Tarifa vigente:",c.message||c)),n.includes(Y)){a.innerHTML='<div id="tt-content"></div>';const c=document.getElementById("tt-content");switch(Y){case"camiones":It(c,e,s);break;case"zcap":ct(c);break;case"variacion":import("./variacion-tarifa.js?v=3f54d9a8a3").then(x=>x.renderVariacionTarifa(c)).catch(x=>{console.error(x),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Variación Tarifa: ${L(x.message||String(x))}</div>`});break;case"reajuste":import("./reajuste-tarifa.js?v=d7b21a3782").then(x=>x.renderReajusteTarifa(c)).catch(x=>{console.error(x),c.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Reajuste Polinómico: ${L(x.message||String(x))}</div>`});break;case"peajes":He(c,e,s);break;case"peajes-inter":mt("inter"),He(c,e,s);break;case"concesiones":mt("conc"),He(c,e,s);break;case"combustibles":Kt(c,e,s);break;case"seguros":Ut(c,e,s);break;case"costos-extras":Ft(c,e,s);break;case"variables":qt(c,e,s);break;default:Gt(c,e,s,{onActualizarPonderados:()=>_a(e,s)})}if(Y==="camiones"||Y==="resultados"){const x=Y;Ca(e,s).then(b=>{b&&Y===x&&a.isConnected&&da(a)}).catch(b=>console.warn("Participación automática:",b.message||b))}return}a.innerHTML=`
    <div class="mb-xl">
      <h1 class="font-headline-lg text-headline-lg text-on-surface">Administrador de Tarifas Transporte</h1>
      <p class="font-body-lg text-body-lg text-secondary">Gestione las variables operacionales y monetarias que alimentan el motor de costos (ZCAP) por ruta y tipo de camión.</p>
    </div>

    ${m?`
    <div class="flex gap-sm mb-lg border-b border-outline-variant pb-sm overflow-x-auto" id="tt-subtabs">
      ${Qe("peajes","toll","Peajes Regionales")}
      ${Qe("peajes-inter","alt_route","Peajes Interregionales")}
      ${Qe("concesiones","account_balance","Administrador de Concesiones")}
    </div>`:""}

    <div id="tt-content"></div>
  `,m&&document.querySelectorAll(".tt-subtab").forEach(c=>{c.addEventListener("click",()=>{Y=c.dataset.sub,i()})}),i();function i(){document.querySelectorAll(".tt-subtab").forEach(x=>{x.className=x.dataset.sub===Y?"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-primary text-white cursor-pointer whitespace-nowrap":"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary hover:text-primary cursor-pointer whitespace-nowrap"});const c=document.getElementById("tt-content");switch(Y){case"peajes":ba(c,e,s);break;case"peajes-inter":ye(c,e,s);break;case"concesiones":ma(c,e,s);break;case"camiones":It(c,e,s);break;case"combustibles":ot(c,e,s);break;case"seguros":Nt(c,e,s);break;case"costos-extras":Ct(c,e,s);break;case"participacion":Ia(c,e,s);break;case"variables":Rt(c,e,s);break;case"resultados":re="regional",J=0,ee(c,e,s);break;case"resultados-inter":re="interregional",J=0,ee(c,e,s);break;case"zcap":ct(c);break}c._hasChangeListener||(c._hasChangeListener=!0,c.addEventListener("change",x=>{const b=x.target.dataset.path;if(!b)return;if(x.target.dataset.handled==="1"){delete x.target.dataset.handled;return}let p=x.target.value;x.target.type==="number"?p=p===""?0:Number(p):x.target.dataset.numeric&&(p=p===""?0:Number(String(p).replace(/\./g,"").replace(",",".")),isNaN(p)&&(p=0)),la(s,b,p),B(e)}))}}const pa=["BARCAZA","TRAVESÍA","ACARREO","PEAJE ESPECIAL","PERNOCTE","ESCOLTA","DESCARRILAMIENTO","FLETE ESPECIAL"],ua={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"};function Ct(a,e,s){const m=X(e),n=(e.routes||[]).filter(r=>r.activo);e.extraCosts=e.extraCosts||[];const i=new Map((e.transportZones||[]).map(r=>[r.zona,r]));let c=window._ceFiltroCentro||"",x=window._ceFiltroBuscar||"",b=window._ceFiltroEjes||"";function p(r){let d=n.filter(u=>u.id_zona_transporte);if(r){const u=m.find(l=>l.grupo===r),g=u?u.centroIds:[];d=d.filter(l=>g.includes(l.origenId)||l.origen_grupo===r)}const t=new Set;return d.filter(u=>t.has(u.id_zona_transporte)?!1:(t.add(u.id_zona_transporte),!0)).map(u=>{const g=i.get(u.id_zona_transporte);return{id:u.id_zona_transporte,label:g&&(g.denominacion||g.comuna)||u.id_zona_transporte}}).sort((u,g)=>u.label.localeCompare(g.label))}function $(r){const d=i.get(r);return d&&(d.denominacion||d.comuna)||r}function C(){let r=e.extraCosts.filter(d=>d.activo!==!1);if(c){const d=new Set(p(c).map(t=>t.id));r=r.filter(t=>d.has(t.zona_id))}if(b&&(r=r.filter(d=>Number(d.ejes)===Number(b))),x){const d=x.toLowerCase();r=r.filter(t=>$(t.zona_id).toLowerCase().includes(d)||t.zona_id?.toLowerCase().includes(d))}return r}function w(){window._ceFiltroCentro=c,window._ceFiltroBuscar=x,window._ceFiltroEjes=b,Ct(a,e,s)}const I=C(),A=e.extraCosts.filter(r=>r.activo!==!1).length,h=[...new Set(e.extraCosts.filter(r=>r.activo!==!1).map(r=>r.zona_id))].length,E=I.reduce((r,d)=>r+(Number(d.costo_ida)||0)+(Number(d.costo_vuelta)||0),0),_=m.map(r=>({id:r.grupo,nombre:r.nombre}));a.innerHTML=`
    <datalist id="ce-items-list">
      ${pa.map(r=>`<option value="${L(r)}">`).join("")}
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${A}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Zonas con Costos Extras</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${h}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Total Visible (Ida + Vuelta)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-primary">${V(E)}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="ce-f-centro" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${_.map(r=>`<option value="${L(r.id)}" ${r.id===c?"selected":""}>${L(r.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">BUSCAR ZONA</label>
          <input id="ce-f-buscar" type="text" placeholder="Nombre o código de zona…" value="${L(x)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">TIPO CAMIÓN</label>
          <select id="ce-f-ejes" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="2" ${b==="2"?"selected":""}>2 Ejes (5 y 10 Ton)</option>
            <option value="3" ${b==="3"?"selected":""}>3 Ejes (15 y 28 Ton)</option>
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
            ${I.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay costos extras registrados. Usa "Agregar Ítem" para crear uno.</td></tr>':I.map(r=>{const d=(Number(r.costo_ida)||0)+(Number(r.costo_vuelta)||0),t=$(r.zona_id);return`<tr class="border-b border-outline-variant">
                    <td class="p-md font-data-mono text-data-mono text-secondary">${L(r.zona_id||"—")}</td>
                    <td class="p-md font-bold">${L(t)}</td>
                    <td class="p-md">${ua[r.ejes]||r.ejes}</td>
                    <td class="p-md">
                      <span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[11px]">
                        ${L(r.item||"—")}
                      </span>
                    </td>
                    <td class="p-md text-right font-data-mono text-data-mono">${V(r.costo_ida)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono">${V(r.costo_vuelta)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono font-bold">${V(d)}</td>
                    <td class="p-md text-center flex items-center justify-center gap-sm">
                      <button class="ce-editar text-secondary hover:text-primary" data-ce-id="${L(r.id)}" title="Editar">
                        <span class="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button class="ce-eliminar text-secondary hover:text-red-600" data-ce-id="${L(r.id)}" title="Eliminar">
                        <span class="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,a.querySelector("#ce-f-centro")?.addEventListener("change",r=>{c=r.target.value,w()}),a.querySelector("#ce-f-ejes")?.addEventListener("change",r=>{b=r.target.value,w()}),a.querySelector("#ce-f-buscar")?.addEventListener("input",r=>{const d=r.target.selectionStart;x=r.target.value,w();const t=a.querySelector("#ce-f-buscar");t&&(t.focus(),t.setSelectionRange(d,d))}),a.querySelector("#ce-agregar")?.addEventListener("click",()=>o(null)),a.querySelectorAll(".ce-editar").forEach(r=>{r.addEventListener("click",()=>{const d=e.extraCosts.find(t=>t.id===r.dataset.ceId);d&&o(d)})}),a.querySelectorAll(".ce-eliminar").forEach(r=>{r.addEventListener("click",async()=>{if(!await Ze("¿Eliminar este ítem de costo extra?"))return;const d=r.dataset.ceId;e.extraCosts=e.extraCosts.filter(t=>t.id!==d),B(e,{syncOnly:["extraCosts"]}),it("extraCosts",d).catch(t=>console.error("Error al borrar costo extra en Supabase:",t.message||t)),w()})});function o(r){const d=!r,t=p(""),u=document.createElement("div");u.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",u.innerHTML=`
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
              ${t.map(g=>`<option value="${L(g.id)}" ${r&&r.zona_id===g.id?"selected":""}>${L(g.id)} — ${L(g.label)}</option>`).join("")}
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
              value="${L(r?r.item:"")}"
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
    `,document.body.appendChild(u),u.querySelector("#ce-m-cancel").addEventListener("click",()=>u.remove()),u.querySelector("#ce-m-save").addEventListener("click",()=>{const g=u.querySelector("#ce-m-zona").value.trim(),l=Number(u.querySelector("#ce-m-ejes").value),v=u.querySelector("#ce-m-item").value.trim().toUpperCase(),k=Number(u.querySelector("#ce-m-ida").value)||0,y=Number(u.querySelector("#ce-m-vuelta").value)||0;if(!g){alert("Selecciona una zona de transporte.");return}if(!v){alert("Ingresa un ítem de costo (ej: BARCAZA).");return}const T=new Date().toISOString();d?e.extraCosts.push({id:`ce_${g}_${l}_${Date.now()}`,zona_id:g,ejes:l,item:v,costo_ida:k,costo_vuelta:y,activo:!0,created_at:T,updated_at:T}):Object.assign(r,{zona_id:g,ejes:l,item:v,costo_ida:k,costo_vuelta:y,updated_at:T}),B(e),u.remove(),w()})}}function Qe(a,e,s){return`<button class="tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary cursor-pointer whitespace-nowrap" data-sub="${a}">
    <span class="material-symbols-outlined text-[16px]">${e}</span> ${s}
  </button>`}const We={2:"2 Ejes (5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"},ve=500;function ze(a,e,s){return(a.routeTolls||[]).find(m=>m.route_id===e&&Number(m.ejes)===s)}function Oe(a,e,s,m){return`<input type="number" step="any" class="${Se}" data-toll-route="${a}" data-toll-ejes="${e}" data-toll-field="${s}" value="${m??0}">`}const Ye=[{nombre:"COPSA",ruta:"Ruta 5 Norte",tramo:"Los Vilos – La Serena",region:"Coquimbo",tipo:"Autopista",activa:!0},{nombre:"COVICORVI",ruta:"Ruta 5 Norte",tramo:"La Serena – Vallenar",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Nuevo Camino",ruta:"Ruta 5 Norte",tramo:"Vallenar – Caldera",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Autopista del Itata",ruta:"Ruta 5 Sur",tramo:"Talca – Chillán",region:"Maule / Ñuble",tipo:"Autopista",activa:!0},{nombre:"Ruta del Maipo",ruta:"Ruta 5 Sur",tramo:"Chillán – Collipulli",region:"Ñuble / La Araucanía",tipo:"Autopista",activa:!0},{nombre:"COVISUR",ruta:"Ruta 5 Sur",tramo:"Collipulli – Temuco",region:"La Araucanía",tipo:"Autopista",activa:!0},{nombre:"Ruta de la Araucanía",ruta:"Ruta 5 Sur",tramo:"Temuco – Río Bueno",region:"La Araucanía / Los Ríos",tipo:"Autopista",activa:!0},{nombre:"Ruta de los Ríos",ruta:"Ruta 5 Sur",tramo:"Río Bueno – Puerto Montt",region:"Los Ríos / Los Lagos",tipo:"Autopista",activa:!0},{nombre:"Autopista Central",ruta:"Ruta 5 / Norte-Sur",tramo:"Autopista Urbana Norte-Sur",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Costanera Norte",ruta:"Ruta 78",tramo:"Costanera Norte expreso",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Vespucio Norte Express",ruta:"Américo Vespucio Norte",tramo:"Avenida Las Rejas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Américo Vespucio Sur Express",ruta:"Américo Vespucio Sur",tramo:"Lo Ovalle – Príncipe de Gales",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Autopista Vespucio Oriente",ruta:"Américo Vespucio Oriente",tramo:"Las Vizcachas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Túnel San Cristóbal",ruta:"Ruta Sin Número",tramo:"Providencia – Recoleta",region:"Región Metropolitana",tipo:"Túnel",activa:!0},{nombre:"Acceso Nororiente",ruta:"Ruta G-21",tramo:"Príncipe de Gales – Av. El Golf",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Rutas del Pacífico",ruta:"Ruta 68",tramo:"Santiago – Valparaíso / Viña",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Litoral Central",ruta:"Ruta 68",tramo:"Casablanca – Larapinta",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Autopista Los Libertadores",ruta:"Ruta 57 CH",tramo:"Santiago – Los Andes",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Túnel El Melón",ruta:"Ruta 60 CH",tramo:"Nogales – Calera (Túnel)",region:"Valparaíso",tipo:"Túnel",activa:!0},{nombre:"Autopista del Sol",ruta:"Ruta 78",tramo:"Santiago – San Antonio",region:"Región Metropolitana",tipo:"Autopista",activa:!0},{nombre:"Variante Melipilla",ruta:"Ruta 78",tramo:"Santiago – Melipilla",region:"Región Metropolitana",tipo:"Autopista",activa:!0}];function ma(a,e,s){s.concesionesVariacion=s.concesionesVariacion||{};const m=[...new Set(Ye.map($=>$.region))];let n="",i="",c="",x={};function b($){return new Set((s.peajes||[]).filter(C=>C.concesionaria===$).map(C=>C.rutaId)).size}function p(){let $=Ye.filter(A=>{if(n&&A.region!==n||i&&A.tipo!==i)return!1;if(c){const h=c.toLowerCase();if(!A.nombre.toLowerCase().includes(h)&&!A.tramo.toLowerCase().includes(h)&&!A.ruta.toLowerCase().includes(h))return!1}return!0});const C=[...new Set(Ye.map(A=>A.tipo))],w=A=>A==="Urbana TAG"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">TAG</span>':A==="Túnel"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">TÚNEL</span>':'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">AUTOPISTA</span>',I=Object.keys(s.concesionesVariacion).some(A=>s.concesionesVariacion[A]);a.innerHTML=`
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
          ${I?`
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
              ${m.map(A=>`<option value="${L(A)}" ${n===A?"selected":""}>${L(A)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">TIPO</label>
            <select id="con-f-tipo" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-40">
              <option value="">Todos</option>
              ${C.map(A=>`<option value="${L(A)}" ${i===A?"selected":""}>${L(A)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">BUSCAR</label>
            <input id="con-f-buscar" type="text" placeholder="Nombre, ruta o tramo..."
              value="${L(c)}"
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
              ${$.length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>':$.map((A,h)=>{const E=s.concesionesVariacion[A.nombre]??"",_=b(A.nombre),o=E!==""&&Number(E)!==0;return`
                  <tr class="border-b border-outline-variant ${h%2===0?"":"bg-surface-container-lowest"}">
                    <td class="p-md font-bold text-on-surface">${L(A.nombre)}</td>
                    <td class="p-md font-data-mono text-data-mono text-secondary">${L(A.ruta)}</td>
                    <td class="p-md">${L(A.tramo)}</td>
                    <td class="p-md text-secondary">${L(A.region)}</td>
                    <td class="p-md">${w(A.tipo)}</td>
                    <td class="p-md text-right">
                      ${_>0?`<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-container-high text-secondary">${_}</span>`:'<span class="text-secondary">—</span>'}
                    </td>
                    <td class="p-md text-center">
                      <div class="flex items-center justify-center gap-xs">
                        <input
                          type="number" step="0.1" min="0" max="100"
                          placeholder="0.0"
                          value="${L(String(E))}"
                          data-nombre="${L(A.nombre)}"
                          class="con-var-input border border-[#CED4DA] p-xs font-data-mono text-data-mono bg-white w-20 text-right ${o?"border-amber-400 bg-amber-50":""}">
                        <span class="text-secondary font-bold">%</span>
                        ${o?`<span class="inline-flex px-1 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700">+${Number(E).toFixed(1)}%</span>`:""}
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
    `,a.querySelector("#con-f-region")?.addEventListener("change",A=>{n=A.target.value,p()}),a.querySelector("#con-f-tipo")?.addEventListener("change",A=>{i=A.target.value,p()}),a.querySelector("#con-f-buscar")?.addEventListener("input",A=>{const h=A.target.selectionStart;c=A.target.value,p();const E=a.querySelector("#con-f-buscar");E&&(E.focus(),E.setSelectionRange(h,h))}),a.querySelectorAll(".con-var-input").forEach(A=>{A.addEventListener("change",h=>{x[h.target.dataset.nombre]=h.target.value===""?null:Number(h.target.value)})}),a.querySelector("#con-guardar")?.addEventListener("click",()=>{a.querySelectorAll(".con-var-input").forEach(A=>{x[A.dataset.nombre]=A.value===""?null:Number(A.value)}),Object.entries(x).forEach(([A,h])=>{h===null||h===0?delete s.concesionesVariacion[A]:s.concesionesVariacion[A]=h}),x={},B(e),D("✓ Variaciones de concesiones guardadas"),p()})}p()}function ba(a,e,s){ne(a,e,s)}function ne(a,e,s){const m=(e.routes||[]).filter(o=>o.activo&&o.clasificRuta==="Regional"&&(o.tipo||"").toUpperCase()==="COMUNA"),n=X(e),i=n.map(o=>({id:o.grupo,nombre:o.nombre})),c=new Map((e.transportZones||[]).map(o=>[o.zona,o])),x=be?(()=>{const o=n.find(r=>r.grupo===be);return o?m.filter(r=>r.origen_grupo?r.origen_grupo===o.grupo:o.centroIds.includes(r.origenId)):m})():m,b=[...new Map(x.map(o=>{const r=c.get(o.id_zona_transporte);return r?{id:r.zona,label:r.denominacion||r.zona}:null}).filter(Boolean).map(o=>[o.id,o])).values()].sort((o,r)=>o.label.localeCompare(r.label));let p=[];if(m.forEach(o=>{[2,3].forEach(r=>{p.push({ruta:o,ejes:r,toll:ze(e,o.id,r)})})}),we&&(p=p.filter(o=>o.ruta.id_zona_transporte===we)),be){const o=n.find(r=>r.grupo===be);o&&(p=p.filter(r=>r.ruta.origen_grupo?r.ruta.origen_grupo===o.grupo:o.centroIds.includes(r.ruta.origenId)))}const $=p,C=[...new Set($.map(o=>o.ruta.id))],w=$.filter(o=>!o.toll||!o.toll.calculado_en).length,I=$.filter(o=>o.toll&&o.toll.needs_review).length,A=C.length,h=$.length;le?p=p.filter(o=>o.toll&&o.toll.needs_review):se&&(p=p.filter(o=>!o.toll||!o.toll.calculado_en));const E=p.length,_=p.slice(0,ve);a.innerHTML=`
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${A}</p>
        </button>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${h}</p>
        </div>
        <button id="pj-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${se?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${w}</p>
        </button>
        <button id="pj-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${le?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${I>0?"text-primary":"text-on-surface"}">${I}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pj-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${b.map(o=>`<option value="${L(o.id)}" ${o.id===we?"selected":""}>${L(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pj-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${i.map(o=>`<option value="${L(o.id)}" ${o.id===be?"selected":""}>${L(o.nombre)}</option>`).join("")}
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
            ${_.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas que coincidan con los filtros.</td></tr>':_.map(({ruta:o,ejes:r,toll:d})=>{const t=n.find(y=>y.grupo===o.origen_grupo)||n.find(y=>y.centroIds.includes(o.origenId)),u=t?t.nombre:Te(e,o.origenId)||"",g=o.km!=null?o.km.toFixed(1)+" KM":"—";let l;return!d||!d.calculado_en?l='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':d.notFound||d.not_found?l='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':d.needs_review?l='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':l='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${d&&(d.notFound||d.not_found)?"border-b border-outline-variant bg-amber-50":d&&d.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${L(o.codigo||"")}</td>
                  <td class="p-md">${L(u)}</td>
                  <td class="p-md">${L(o.destino||"")}</td>
                  <td class="p-md">${We[r]}</td>
                  <td class="p-md w-32">
                    ${Oe(o.id,r,"peaje_ida",d?d.peaje_ida:0)}
                    ${d&&(d.mainline_ida||d.ramp_ida||d.electronic_ida)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${d.mainline_ida?`<span title="Troncal">T:${V(d.mainline_ida)}</span> `:""}${d.ramp_ida?`<span title="Lateral">L:${V(d.ramp_ida)}</span> `:""}${d.electronic_ida?`<span title="TAG">E:${V(d.electronic_ida)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md w-32">
                    ${Oe(o.id,r,"peaje_vuelta",d?d.peaje_vuelta:0)}
                    ${d&&(d.mainline_vuelta||d.ramp_vuelta||d.electronic_vuelta)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${d.mainline_vuelta?`<span title="Troncal">T:${V(d.mainline_vuelta)}</span> `:""}${d.ramp_vuelta?`<span title="Lateral">L:${V(d.ramp_vuelta)}</span> `:""}${d.electronic_vuelta?`<span title="TAG">E:${V(d.electronic_vuelta)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md text-right font-data-mono text-data-mono">${g}</td>
                  <td class="p-md text-center">${l}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${E>ve?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${ve} de ${E} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(o=>{o.addEventListener("change",r=>{const d=r.target.dataset.tollRoute,t=Number(r.target.dataset.tollEjes),u=r.target.dataset.tollField,g=r.target.value===""?0:Number(r.target.value);let l=ze(e,d,t);l||(l={id:`tj_${d}_${t}`,route_id:d,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(l)),l[u]=g,l.needs_review=!1,l.updated_at=new Date().toISOString(),B(e)})}),document.getElementById("pj-f-comuna").addEventListener("change",o=>{we=o.target.value,ne(a,e,s)}),document.getElementById("pj-f-origen").addEventListener("change",o=>{be=o.target.value,ne(a,e,s)}),document.getElementById("pj-f-pend").addEventListener("change",o=>{se=o.target.checked,ne(a,e,s)}),document.getElementById("pj-kpi-todas").addEventListener("click",()=>{se=!1,le=!1,we="",be="",ne(a,e,s)}),document.getElementById("pj-kpi-pendientes").addEventListener("click",()=>{se=!se,se&&(le=!1),ne(a,e,s)}),document.getElementById("pj-kpi-revision").addEventListener("click",()=>{le=!le,le&&(se=!1),ne(a,e,s)}),document.getElementById("pj-export").addEventListener("click",()=>ga(e,p))}function ye(a,e,s){const m=(e.routes||[]).filter(o=>o.activo&&o.clasificRuta==="Interregional"&&(o.tipo||"").toUpperCase()==="COMUNA"),n=X(e),i=n.map(o=>({id:o.grupo,nombre:o.nombre})),c=new Map((e.transportZones||[]).map(o=>[o.zona,o])),x=xe?(()=>{const o=n.find(r=>r.grupo===xe);return o?m.filter(r=>r.origen_grupo?r.origen_grupo===o.grupo:o.centroIds.includes(r.origenId)):m})():m,b=[...new Map(x.map(o=>{const r=c.get(o.id_zona_transporte);return r?{id:r.zona,label:r.denominacion||r.zona}:null}).filter(Boolean).map(o=>[o.id,o])).values()].sort((o,r)=>o.label.localeCompare(r.label));let p=[];if(m.forEach(o=>{[2,3].forEach(r=>{p.push({ruta:o,ejes:r,toll:ze(e,o.id,r)})})}),Pe&&(p=p.filter(o=>o.ruta.id_zona_transporte===Pe)),xe){const o=n.find(r=>r.grupo===xe);o&&(p=p.filter(r=>r.ruta.origen_grupo?r.ruta.origen_grupo===o.grupo:o.centroIds.includes(r.ruta.origenId)))}const $=p,C=[...new Set($.map(o=>o.ruta.id))],w=$.filter(o=>!o.toll||!o.toll.calculado_en).length,I=$.filter(o=>o.toll&&o.toll.needs_review).length,A=C.length,h=$.length;he?p=p.filter(o=>o.toll&&o.toll.needs_review):ce&&(p=p.filter(o=>!o.toll||!o.toll.calculado_en));const E=p.length,_=p.slice(0,ve);a.innerHTML=`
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${A}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${h}</p>
        </div>
        <button id="pji-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ce?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${w}</p>
        </button>
        <button id="pji-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${he?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${I>0?"text-primary":"text-on-surface"}">${I}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pji-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${b.map(o=>`<option value="${L(o.id)}" ${o.id===Pe?"selected":""}>${L(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pji-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${i.map(o=>`<option value="${L(o.id)}" ${o.id===xe?"selected":""}>${L(o.nombre)}</option>`).join("")}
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
            ${_.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas interregionales que coincidan con los filtros.</td></tr>':_.map(({ruta:o,ejes:r,toll:d})=>{const t=n.find(y=>y.grupo===o.origen_grupo)||n.find(y=>y.centroIds.includes(o.origenId)),u=t?t.nombre:Te(e,o.origenId)||"",g=o.km!=null?o.km.toFixed(1)+" KM":"—";let l;return!d||!d.calculado_en?l='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':d.notFound||d.not_found?l='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':d.needs_review?l='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':l='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${d&&(d.notFound||d.not_found)?"border-b border-outline-variant bg-amber-50":d&&d.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${L(o.codigo||"")}</td>
                  <td class="p-md">${L(u)}</td>
                  <td class="p-md">${L(o.destino||"")}</td>
                  <td class="p-md">${We[r]}</td>
                  <td class="p-md w-32">${Oe(o.id,r,"peaje_ida",d?d.peaje_ida:0)}</td>
                  <td class="p-md w-32">${Oe(o.id,r,"peaje_vuelta",d?d.peaje_vuelta:0)}</td>
                  <td class="p-md text-right font-data-mono text-data-mono">${g}</td>
                  <td class="p-md text-center">${l}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${E>ve?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${ve} de ${E} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,a.querySelectorAll("[data-toll-route]").forEach(o=>{o.addEventListener("change",r=>{const d=r.target.dataset.tollRoute,t=Number(r.target.dataset.tollEjes),u=r.target.dataset.tollField,g=r.target.value===""?0:Number(r.target.value);let l=ze(e,d,t);if(l||(l={id:`tj_${d}_${t}`,route_id:d,ejes:t,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push(l)),l[u]=g,u==="peaje_ida"){l.peaje_vuelta=g;const v=a.querySelector(`[data-toll-route="${d}"][data-toll-ejes="${t}"][data-toll-field="peaje_vuelta"]`);v&&(v.value=g)}l.needs_review=!1,l.updated_at=new Date().toISOString(),B(e)})}),document.getElementById("pji-f-comuna").addEventListener("change",o=>{Pe=o.target.value,ye(a,e,s)}),document.getElementById("pji-f-origen").addEventListener("change",o=>{xe=o.target.value,ye(a,e,s)}),document.getElementById("pji-f-pend").addEventListener("change",o=>{ce=o.target.checked,ye(a,e,s)}),document.getElementById("pji-kpi-pendientes").addEventListener("click",()=>{ce=!ce,ce&&(he=!1),ye(a,e,s)}),document.getElementById("pji-kpi-revision").addEventListener("click",()=>{he=!he,he&&(ce=!1),ye(a,e,s)})}const fa={2:["5T","10T"],3:["15T","28T"]};function ga(a,e){const s=X(a),m=["RUTA","ORIGEN","DESTINO","TIPO_CAMION","PEAJE_IDA","PEAJE_VUELTA"],n=[];for(const{ruta:i,ejes:c,toll:x}of e){const b=s.find(w=>w.grupo===i.origen_grupo)||s.find(w=>w.centroIds.includes(i.origenId)),p=b?b.nombre:Te(a,i.origenId)||"",$=x?Math.round(x.peaje_ida||0):0,C=x?Math.round(x.peaje_vuelta||0):0;for(const w of fa[c]||[We[c]])n.push([i.codigo,p,i.destino||"",w,$,C])}ke(`peajes_rutas_${Date.now()}.csv`,Re(m,n)),D("Archivo CSV de peajes exportado")}function rs(a){const e=a.routeTolls||[];if(e.length===0){D("No hay datos en cache de API para exportar.","info");return}const s=["ROUTE_ID","EJES","PEAJE_IDA","PEAJE_VUELTA","KM_IDA","KM_VUELTA","NEEDS_REVIEW","CALCULADO_EN"],m=e.map(n=>[n.route_id,n.ejes,Math.round(n.peaje_ida||0),Math.round(n.peaje_vuelta||0),n.km_ida!=null?n.km_ida:"",n.km_vuelta!=null?n.km_vuelta:"",n.needs_review?1:0,n.calculado_en||""]);ke(`route_tolls_cache_${Date.now()}.csv`,Re(s,m)),D(`Cache API exportado: ${m.length} registros.`)}function ns(a,e){const s=new FileReader;s.onload=function(m){try{const n=new TextDecoder("utf-8").decode(m.target.result),i=qe(n);if(i.length===0){D("El archivo CSV está vacío.","error");return}e.routeTolls=e.routeTolls||[];let c=0;i.forEach(x=>{const b=(Q(x,"route_id","ROUTE_ID")||"").trim(),p=Number(Q(x,"ejes","EJES"));if(!b||!p)return;let $=e.routeTolls.find(I=>I.route_id===b&&Number(I.ejes)===p);$||($={id:`tj_${b}_${p}`,route_id:b,ejes:p,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push($)),$.peaje_ida=Number(Q(x,"peaje_ida","PEAJE_IDA"))||0,$.peaje_vuelta=Number(Q(x,"peaje_vuelta","PEAJE_VUELTA"))||0;const C=Number(Q(x,"km_ida","KM_IDA")),w=Number(Q(x,"km_vuelta","KM_VUELTA"));isNaN(C)||($.km_ida=C),isNaN(w)||($.km_vuelta=w),$.needs_review=Number(Q(x,"needs_review","NEEDS_REVIEW"))===1,$.calculado_en=Q(x,"calculado_en","CALCULADO_EN")||new Date().toISOString(),$.updated_at=new Date().toISOString(),c++}),B(e,{syncOnly:["routeTolls"]}),D(`Cache API importado: ${c} registros actualizados/insertados.`)}catch(n){D("Error al importar cache: "+(n.message||n),"error")}},s.readAsArrayBuffer(a)}function _t(a){return new Promise(e=>setTimeout(e,a))}async function wt(a,e,s,m){const{data:n,error:i}=await Dt.functions.invoke("google-distance",{body:{originLat:a,originLng:e,destLat:s,destLng:m}});if(i)throw i;if(n&&n.error)throw new Error(n.error);return n}function xa(a,e,s,m,n){a.routeTolls=a.routeTolls||[];let i=a.routeTolls.find(x=>x.route_id===e&&Number(x.ejes)===s);i||(i={id:`tj_${e}_${s}`,route_id:e,ejes:s,peaje_ida:0,peaje_vuelta:0,needs_review:!1},a.routeTolls.push(i));const c=new Date().toISOString();return i.peaje_ida=Math.round(m||0),i.peaje_vuelta=Math.round(n||0),i.needs_review=!1,i.calculado_en=c,i.updated_at=c,i}function ha(a,e,s){const m=(a.transportZones||[]).find(p=>p.zona===s),n=a.routes||[],i=n.filter(p=>p.activo&&p.origenId===e&&p.id_zona_transporte===s);let c=[];if(m&&m.comuna){const p=(a.transportZones||[]).filter($=>$.tipo==="Sector"&&$.comuna===m.comuna&&$.zona!==s).map($=>$.zona);p.length&&(c=n.filter($=>$.activo&&$.origenId===e&&p.includes($.id_zona_transporte)))}const x=[...i,...c],b=new Set;return x.filter(p=>b.has(p.id)?!1:(b.add(p.id),!0))}function va(a){const e=(Q(a,"id_centro_origen","centro_origen","id_centro","centro")||"").toString().trim(),s=(Q(a,"id_zona_transporte","zona_transporte","id_zona","zona")||"").toString().trim(),m=Number((Q(a,"eje","ejes")||"").toString().trim()),n=Number(Q(a,"peaje_ida","valor_peaje_ida","peajeida"))||0,i=Number(Q(a,"peaje_vuelta","valor_peaje_vuelta","peajevuelta"))||0;return{centroId:e,zonaId:s,ejes:m,peajeIda:n,peajeVuelta:i}}function ya(a){const e=["id_centro_origen","centro_origen","id_zona_transporte","comuna","eje","peaje_ida","peaje_vuelta"],s=new Map;(a.routes||[]).filter(n=>n.activo&&n.origenId&&n.id_zona_transporte).forEach(n=>{const i=(a.transportZones||[]).find(x=>x.zona===n.id_zona_transporte);if(i&&i.tipo==="Sector")return;const c=`${n.origenId}__${n.id_zona_transporte}`;s.has(c)||s.set(c,{centroId:n.origenId,zonaId:n.id_zona_transporte,comuna:n.comuna||(i?i.comuna:"")||""})});const m=[];s.forEach(n=>{[2,3].forEach(i=>{m.push([n.centroId,Te(a,n.centroId)||"",n.zonaId,n.comuna,i,0,0])})}),ke(`plantilla_peajes_por_comuna_${Date.now()}.csv`,Re(e,m)),D("Plantilla de carga masiva de peajes por comuna descargada")}function is(a,e,s){const m=document.createElement("div");m.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",m.innerHTML=`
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
    </div>`,document.body.appendChild(m);let n=[];m.querySelector("#pjc-cancel").addEventListener("click",()=>m.remove()),m.querySelector("#pjc-plantilla").addEventListener("click",()=>ya(e));function i(){const c=n.filter(p=>!p.error),x=c.reduce((p,$)=>p+$.rutas.length,0);m.querySelector("#pjc-preview").innerHTML=`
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
              <td class="p-sm">${L(p.centroNombre)}</td>
              <td class="p-sm">${L(p.zonaNombre)} <span class="text-secondary">(${L(p.zonaId)})</span></td>
              <td class="p-sm text-center">${p.ejes||"—"}</td>
              <td class="p-sm text-right">${V(p.peajeIda)}</td>
              <td class="p-sm text-right">${V(p.peajeVuelta)}</td>
              <td class="p-sm text-center">${p.error?"—":p.rutas.length}</td>
              <td class="p-sm">${p.error?`<span class="text-red-700">${L(p.error)}</span>`:'<span class="text-green-700">OK</span>'}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="text-[11px] text-secondary mt-sm">${c.length} de ${n.length} fila(s) válida(s) · ${x} registro(s) (ruta × eje) serán actualizados.</p>
    `;const b=m.querySelector("#pjc-importar");c.length>0?(b.disabled=!1,b.classList.remove("opacity-50","cursor-not-allowed")):(b.disabled=!0,b.classList.add("opacity-50","cursor-not-allowed"))}m.querySelector("#pjc-file").addEventListener("change",c=>{const x=c.target.files[0];if(!x)return;const b=new FileReader;b.onload=p=>{const $=p.target.result;let C=new TextDecoder("utf-8").decode($);C.includes("�")&&(C=new TextDecoder("windows-1252").decode($)),n=qe(C).map(I=>{const{centroId:A,zonaId:h,ejes:E,peajeIda:_,peajeVuelta:o}=va(I),r=(e.logisticsCentres||[]).find(g=>g.id===A),d=(e.transportZones||[]).find(g=>g.zona===h);let t="";!A||!r?t="Centro origen no encontrado":!h||!d?t="Zona de transporte no encontrada":E!==2&&E!==3&&(t="Eje inválido (debe ser 2 o 3)");const u=t?[]:ha(e,A,h);return!t&&u.length===0&&(t="Sin rutas activas para este centro y comuna"),{centroId:A,zonaId:h,ejes:E,peajeIda:_,peajeVuelta:o,rutas:u,error:t,centroNombre:r?r.nombre:A||"—",zonaNombre:d?d.comuna||d.denominacion||h:h||"—"}}),i()},b.readAsArrayBuffer(x)}),m.querySelector("#pjc-importar").addEventListener("click",()=>{const c=n.filter(b=>!b.error);if(c.length===0)return;let x=0;c.forEach(b=>{b.rutas.forEach(p=>{xa(e,p.id,b.ejes,b.peajeIda,b.peajeVuelta),x++})}),B(e,{syncOnly:["routeTolls"]}),m.remove(),D(`Carga masiva de peajes por comuna aplicada: ${x} registro(s) actualizado(s) en ${c.length} fila(s).`),ne(a,e,s)})}function $a(a){const e=document.createElement("div");return e.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center",e.innerHTML=`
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
    </div>`,document.body.appendChild(e),{cancelBtn:e.querySelector("#ptj-cancel"),update(s,m,n){e.querySelector("#ptj-status").textContent=n,e.querySelector("#ptj-count").textContent=`${s} / ${m}`,e.querySelector("#ptj-bar").style.width=`${m>0?Math.round(s/m*100):0}%`},close(){e.remove()}}}async function ls(a,e,s,m){if(!m||m.length===0){D("No hay rutas para calcular KM","error");return}const n=m.filter(w=>!(e.routeTolls||[]).find(A=>A.route_id===w.id&&A.km_ida!=null)),i=n.filter(w=>w.lat!=null&&w.lon!=null),c=n.length-i.length,x=m.length-n.length;if(i.length===0){const w=x===m.length?"Todas las rutas seleccionadas ya tienen KM calculado (cache).":"No hay rutas con coordenadas para calcular KM.";D(w,"info");return}const b=x>0?`
${x} ruta(s) ya tienen KM y serán omitidas (cache).`:"",p=c>0?`
${c} ruta(s) sin coordenadas serán omitidas.`:"";if(!await Ze(`Se calcularán KMs (vía Google Distance Matrix) para ${i.length} ruta(s).${b}${p}

¿Continuar?`))return;const $=$a(i.length);let C=!1;$.cancelBtn.addEventListener("click",()=>{C=!0}),e.routeTolls=e.routeTolls||[];for(let w=0;w<i.length&&!C;w++){const I=i[w],h=(I.origen_grupo?(e.logisticsCentres||[]).find(E=>E.origen_grupo===I.origen_grupo&&E.lat!=null):null)||(e.logisticsCentres||[]).find(E=>E.id===I.origenId);if($.update(w,i.length,`${I.codigo} — ${I.destino||""}`),!h||h.lat==null||h.lon==null){console.warn("Centro sin coordenadas para KM:",h?.id,h?.nombre);continue}try{const E=await wt(h.lat,h.lon,I.lat,I.lon);await _t(300);const _=await wt(I.lat,I.lon,h.lat,h.lon);await _t(300),[2,3].forEach(o=>{let r=e.routeTolls.find(d=>d.route_id===I.id&&Number(d.ejes)===o);r||(r={id:`tj_${I.id}_${o}`,route_id:I.id,ejes:o,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(r)),r.km_ida=E?E.distanceKm:null,r.km_vuelta=_?_.distanceKm:null,r.updated_at=new Date().toISOString()})}catch(E){console.error("Error calculando KM para",I.codigo,E)}(w+1)%10===0&&B(e,{syncOnly:["routeTolls"]})}$.update(i.length,i.length,C?"Cancelado":"Finalizado"),B(e,{syncOnly:["routeTolls"]}),$.close(),D(C?"Cálculo de KM cancelado (avance guardado)":"Cálculo de KM finalizado"),ne(a,e,s)}function et(a,e,s){const m=e.routes;a.innerHTML=`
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
  `,document.getElementById("pj-form").addEventListener("submit",n=>{n.preventDefault(),s.peajes=s.peajes||[],s.peajes.push({id:"pj"+Date.now(),rutaId:document.getElementById("pj-ruta").value,ejes:Number(document.getElementById("pj-ejes").value),concesionaria:document.getElementById("pj-conc").value.trim(),plazaPeaje:document.getElementById("pj-plaza").value.trim(),valorPeaje:Number(document.getElementById("pj-valor").value)||0}),B(e),D("Peaje agregado correctamente"),et(a,e,s)}),document.querySelectorAll(".pj-del").forEach(n=>{n.addEventListener("click",()=>{s.peajes=s.peajes.filter(i=>i.id!==n.dataset.id),B(e),et(a,e,s)})}),document.getElementById("pj-csv").addEventListener("change",n=>{const i=n.target.files[0];i&&Xe(i,c=>{let x=0;s.peajes=s.peajes||[],c.forEach(b=>{const p=(b.Id_Ruta||"").trim(),$=e.routes.find(C=>C.codigo.toLowerCase()===p.toLowerCase()||C.id===p);$&&(s.peajes.push({id:"pj"+Date.now()+Math.random().toString(16).slice(2),rutaId:$.id,ejes:Number(b.Ejes)||2,concesionaria:b.Concesionaria||"",plazaPeaje:b.Plaza_Peaje||"",valorPeaje:Number(b.Valor_Peaje)||0}),x++)}),B(e),D(`${x} peajes cargados desde CSV`),et(a,e,s)})})}function cs(a,e,s){return`<input type="number" step="any" class="${Se}" data-truck-id="${a}" data-truck-field="${e}" value="${s??0}">`}function Ea(a,e,s){const m=new Set([e,s]),n=a.filter(p=>m.has(p.ruta?.origen_grupo)),i=a.filter(p=>!m.has(p.ruta?.origen_grupo)),c=["km","item1_peajes","combIda","combVuelta","item3_soapKm","item4_seguroKm","item5_mantKm","item6_neumKm","item7_gpsKm","item8_choferBaseDiario","item9_varChofer","costoVuelta","item10_costoRutaTotal","item11_costoKmFinal","factorRuta"],x=new Map;n.forEach(p=>{const $=`${p.ruta.id_zona_transporte||p.ruta.destino||p.ruta.codigo}__${p.capKg||""}`;x.has($)||x.set($,[]),x.get($).push(p)});const b=[...x.values()].map(p=>{if(p.length===1)return p[0];const $=p[0],C=I=>p.reduce((A,h)=>A+(Number(h[I])||0),0)/p.length,w={...$};return c.forEach(I=>{w[I]=C(I)}),w.ruta={...$.ruta,origen_grupo:e,codigo:p.map(I=>I.ruta.codigo).join("/"),destino:$.ruta.destino,_allCodigos:p.map(I=>I.ruta.codigo),_allIds:p.map(I=>I.ruta.id).filter(Boolean)},w._merged=!0,w});return[...i,...b]}function De(a){const e=oe(a).historico||[];if(!e.length)return null;const s=(a.routes||[]).filter(C=>C.activo),m=X(a),n=["1001","1002","1003"],i=["1005"],c=m.find(C=>C.centroIds.some(w=>n.includes(String(w)))),x=m.find(C=>C.centroIds.some(w=>i.includes(String(w)))),b=!1,p=new Map;s.forEach(C=>{C.id&&p.set(String(C.id).toUpperCase(),C),C.codigo&&p.set(String(C.codigo).toUpperCase(),C)});const $={};return m.forEach(C=>{if(b&&x&&C.grupo===x.grupo)return;const w=b&&c&&C.grupo===c.grupo?[c,x]:[C],I=new Set(w.map(u=>u.grupo)),A=new Set(w.flatMap(u=>(u.centroIds||[]).map(String))),h=s.filter(u=>(u.tipo||"").toLowerCase()!=="comuna"||u.clasificRuta!=="Regional"?!1:u.origen_grupo?I.has(u.origen_grupo):A.has(String(u.origenId))),E=new Set;h.forEach(u=>{u.id&&E.add(String(u.id).toUpperCase()),u.codigo&&E.add(String(u.codigo).toUpperCase())});const _=new Map((a.transportZones||[]).map(u=>[u.zona,u])),o=new Map;h.forEach(u=>{const g=(u.comuna||u.destino||"").trim().toLowerCase();g&&!o.has(g)&&o.set(g,u.id_zona_transporte||(u.destino||"").trim().toUpperCase())});const r=new Map;if(e.forEach(u=>{const g=String(u.idRuta).toUpperCase();let l=p.get(g),v;if(l&&E.has(g))v=l.id_zona_transporte||(l.destino||"").trim().toUpperCase()||u.idRuta;else if(l&&(l.tipo||"").toLowerCase()==="sector"){const T=(_.get(l.id_zona_transporte)?.comuna||"").trim().toLowerCase(),f=T?o.get(T):null;if(!f)return;v=f,l=h.find(S=>(S.id_zona_transporte||(S.destino||"").trim().toUpperCase())===f)||l}else return;r.has(v)||r.set(v,{ton:0,rutas:new Map});const k=r.get(v);k.ton+=u.ton,k.rutas.has(l.id)||k.rutas.set(l.id,l)}),b&&w.length>1){const u=new Map;for(const[g,l]of r.entries()){const v=([...l.rutas.values()][0]?.destino||"").trim().toUpperCase();v&&(u.has(v)||u.set(v,[]),u.get(v).push(g))}for(const g of u.values()){if(g.length<=1)continue;const l=g[0],v=r.get(l);for(const k of g.slice(1)){const y=r.get(k);v.ton+=y.ton,y.rutas.forEach((T,f)=>{v.rutas.has(f)||v.rutas.set(f,T)}),r.delete(k)}}}let d=0,t=0;for(const u of r.values()){const g=[...u.rutas.values()][0];["ISLA","EXTREMA"].includes((g?.caracteristica||"").toUpperCase())?t+=u.ton:d+=u.ton}for(const u of r.values()){const g=[...u.rutas.values()][0],v=["ISLA","EXTREMA"].includes((g?.caracteristica||"").toUpperCase())?t:d,k=v>0?Math.round(u.ton/v*1e4)/100:0,y={pct:k,peso:k/100};u.rutas.forEach(T=>{T.id&&($[T.id]=y),T.codigo&&($[T.codigo]=y)})}}),$}async function Ca(a,e){const s=oe(a);if(!s.historico?.length){const b=await Ee();b?.length&&(s.historico=b)}const m=De(a);if(!m||!Object.keys(m).length)return!1;const n=e.participacionRutas||{},i=Object.keys(m),c=Object.keys(n);return i.length===c.length&&i.every(b=>n[b]&&Math.abs(Number(n[b].pct)-m[b].pct)<.005)?!1:(e.participacionRutas=m,ut("editar")&&B(a,{syncOnly:["tariffConfig"]}),Ve(a,e,""),!0)}async function _a(a,e){if(!oe(a).historico?.length){const n=await Ee();n?.length&&(oe(a).historico=n)}const s=De(a);s&&Object.keys(s).length>0&&(e.participacionRutas=s,B(a,{syncOnly:["tariffConfig"]}));const m=Ve(a,e,"");D(`Ponderados actualizados — ${m.size} tipo(s) de camión`)}let tt={};function Ve(a,e,s=""){const m=X(a),n=s?m.filter(o=>o.grupo===s):m,i=lt(a,e),c=e.participacionRutas||{},x=Object.keys(c).length>0?c:De(a)||{},b=new Set;let p=!1;const $=["SANTIAGO","SAN BERNARDO"],C=m.find(o=>o.grupo==="SANTIAGO"),w=m.find(o=>o.grupo==="SAN BERNARDO");function I(o){const r=o.filter(g=>(g.ruta.caracteristica||"NORMAL").toUpperCase()==="NORMAL"),d=o.filter(g=>(g.ruta.caracteristica||"NORMAL").toUpperCase()!=="NORMAL");function t(g){let l=0;const v=g.reduce((k,y)=>{const T=x[y.ruta.id]||x[y.ruta.codigo]||(y.ruta._allCodigos||[]).reduce((S,N)=>S||x[N],null)||(y.ruta._allIds||[]).reduce((S,N)=>S||x[N],null),f=Number(T?.pct)||0;return l+=f,k+(y.item11_costoKmFinal||0)*f},0);return l>0?v/l:0}function u(g){return g.length?g.reduce((l,v)=>l+(v.item11_costoKmFinal||0),0)/g.length:0}return{pondNorm:Math.round(t(r))||Math.round(u(r)),promNorm:Math.round(u(r)),pondEsp:Math.round(t(d))||Math.round(u(d)),promEsp:Math.round(u(d)),hasEsp:d.length>0,hasItems:o.length>0}}const A=o=>(o.ruta.tipo||"").toUpperCase()==="COMUNA"&&o.ruta.clasificRuta==="Regional",h=(o,r)=>i.filter(d=>d.ruta.origen_grupo===o&&d.capKg===r&&A(d)),E=o=>{const r=o.filter(d=>Number(d)>0);return r.length?Math.round(r.reduce((d,t)=>d+t,0)/r.length):0};tt={};const _=new Set(n.map(o=>o.grupo==="SAN BERNARDO"&&C?"SANTIAGO":o.grupo));return m.filter(o=>_.has(o.grupo)).forEach(o=>{if(o.grupo==="SAN BERNARDO"&&C)return;const r=o.grupo==="SANTIAGO"&&!!w;(a.truckTypes||[]).filter(t=>t.Id_centro===o.repId).forEach(t=>{const u=Ne(t.type),g=[{grupo:o.grupo,items:h(o.grupo,u)}];r&&g.push({grupo:w.grupo,items:h(w.grupo,u)});const l=g.filter(T=>T.items.length>0);if(!l.length)return;b.add(t.id);const v=l.map(T=>({grupo:T.grupo,...I(T.items)})),k=v.filter(T=>T.hasEsp),y={pondNorm:E(v.map(T=>T.pondNorm)),promNorm:E(v.map(T=>T.promNorm)),pondEsp:E(k.map(T=>T.pondEsp)),promEsp:E(k.map(T=>T.promEsp)),hasEsp:k.length>0};r&&(tt[t.id]=Object.fromEntries(v.map(T=>[T.grupo,{norm:T.pondNorm,esp:T.hasEsp?T.pondEsp:0}]))),t.ratePerKmPond!==y.pondNorm&&(t.ratePerKmPond=y.pondNorm,p=!0),t.ratePerKmProm!==y.promNorm&&(t.ratePerKmProm=y.promNorm,p=!0),t.ratePerKm!==y.pondNorm&&(t.ratePerKm=y.pondNorm,p=!0),y.hasEsp&&(t.ratePerKmExtrPond!==y.pondEsp&&(t.ratePerKmExtrPond=y.pondEsp,p=!0),t.ratePerKmExtrProm!==y.promEsp&&(t.ratePerKmExtrProm=y.promEsp,p=!0),t.ratePerKmExtrema!==y.pondEsp&&(t.ratePerKmExtrema=y.pondEsp,p=!0)),(t.rateAjustNorm===void 0||t.rateAjustNorm===null)&&(t.rateAjustNorm=y.pondNorm,p=!0),y.hasEsp&&(t.rateAjustEsp===void 0||t.rateAjustEsp===null)&&(t.rateAjustEsp=y.pondEsp,p=!0)})}),p&&B(a,{syncOnly:["truckTypes"]}),b}const j={centro:"all",draft:{},guardando:!1,refrescado:!1,reajuste:null,nuevos:[],quitar:new Set},Be=["activo","uso_despacho","uso_retiro","consolidado","express"],Ke=(a,e)=>e==="consolidado"&&_e(a)?a.consolidado===!0:a[e]!==!1,at=(a,e)=>(a.truckTypes||[]).find(s=>s.id===e)||j.nuevos.find(s=>s.id===e),jt=a=>Ue(a).length+j.nuevos.length+j.quitar.size,wa=["Kmbase","baseKM","baseRate","rateAjustNorm","rateAjustEsp"],St=a=>["ISLA","EXTREMA"].includes(String(a.caracteristica||"").toUpperCase());function $e(a,e){const s=j.draft[a.id];return s&&e in s?s[e]:Be.includes(e)?Ke(a,e)?1:0:e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function ie(a,e){return Be.includes(e)?Ke(a,e)?1:0:e==="rateAjustNorm"?a.rateAjustNorm??a.ratePerKmPond??0:e==="rateAjustEsp"?a.rateAjustEsp??a.ratePerKmExtrPond??0:Number(a[e])||0}function Ue(a){const e=[];return Object.entries(j.draft).forEach(([s,m])=>{const n=at(a,s);!n||j.quitar.has(s)||Object.entries(m).forEach(([i,c])=>{Number(c)!==Number(ie(n,i))&&e.push({t:n,c:i,v:c})})}),e}function ds(a){return Ae(a)}function ps(a,e,s=null){const m=[];return Ae(a).forEach(n=>{s&&!s.has(n.grupo)||(a.truckTypes||[]).filter(i=>i.Id_centro===n.repId).sort((i,c)=>Ne(i.type)-Ne(c.type)).forEach(i=>{["baseKM"].forEach(c=>{const x=Number(ie(i,c))||0;x>0&&m.push({grupo:n.grupo,nombreTabla:n.nombreTabla,t:i,campo:c,actual:x,nuevo:Math.round(x*e)})})})}),m}function us(a,e,s){e.forEach(m=>{m.nuevo!==Number(ie(m.t,m.campo))&&((j.draft[m.t.id]=j.draft[m.t.id]||{})[m.campo]=m.nuevo)}),j.centro="all",j.refrescado=!1,j.reajuste={...s,propuesto_at:new Date().toISOString()}}function Ae(a){const e=X(a),s=e.find(n=>n.grupo==="SANTIAGO"),m=e.find(n=>n.grupo==="SAN BERNARDO");return e.filter(n=>!(s&&m&&n.grupo==="SAN BERNARDO")).map(n=>({...n,gruposCalc:n.grupo==="SANTIAGO"&&m?["SANTIAGO","SAN BERNARDO"]:[n.grupo],nombreTabla:n.grupo==="SANTIAGO"&&m?"Santiago + San Bernardo":n.nombre,ids:n.grupo==="SANTIAGO"&&m?[...n.centroIds,...m.centroIds]:n.centroIds}))}function st(a,e,s){const m=new Set(e.variables?.troncalesRoutes||[]);return(a.routes||[]).filter(n=>n.activo&&n.clasificRuta==="Regional"&&!m.has(n.codigo)&&s.includes(n.origen_grupo))}function At(a,e){if(!Ue(a).length)return"";const m=new Set(e.variables?.troncalesRoutes||[]),n={},i={};return Ae(a).forEach(c=>{const x=(a.truckTypes||[]).filter(p=>p.Id_centro===c.repId);if(!x.some(p=>j.draft[p.id]))return;const b=st(a,e,c.gruposCalc);x.forEach(p=>{const $={...p};wa.forEach(C=>{j.draft[p.id]&&C in j.draft[p.id]&&($[C]=j.draft[p.id][C])}),b.forEach(C=>{const w=C.codigo+"||"+p.type;n[w]=dt(a,e,C,p,m),i[w]=dt(a,e,C,$,m)})})}),Yt(n,i,"ZCAP regionales")}function ja(a,e,s){let m=0;return Ae(a).forEach(n=>{if(s?!s.has(n.grupo):j.centro!=="all"&&j.centro!==n.grupo)return;const i=st(a,e,n.gruposCalc).filter(c=>(c.tipo||"").toUpperCase()==="COMUNA"&&Number(c.km)>0);i.length&&(a.truckTypes||[]).filter(c=>c.Id_centro===n.repId).forEach(c=>{const x=Ne(c.type);if(!x||!Le(c))return;const b=$e(c,"Kmbase"),p=$e(c,"baseRate"),$=i.map(l=>({x:Math.max(0,Number(l.km)-b),y:Ot(a,e,l,x).zcap||0,e:St(l)})).filter(l=>l.y>0),C=$.filter(l=>!l.e),w=$.filter(l=>l.e);if(!C.length)return;const I=l=>l.reduce((v,k)=>v+k,0)/(l.length||1),A=Number(c.ratePerKmPond)||0;let h,E;const _=I(C.map(l=>l.x)),o=I(C.map(l=>l.y)),r=C.reduce((l,v)=>l+(v.x-_)**2,0);if(C.length>=2&&r>0?(h=C.reduce((l,v)=>l+(v.x-_)*(v.y-o),0)/r,E=o-h*_):(h=A,E=I(C.map(l=>l.y-l.x*h))),E<p||h<0){E=p;const l=C.reduce((v,k)=>v+k.x*k.x,0);h=l>0?C.reduce((v,k)=>v+k.x*(k.y-p),0)/l:A}let d=0;if(w.length){const l=w.reduce((v,k)=>v+k.x*k.x,0);d=l>0?w.reduce((v,k)=>v+k.x*(k.y-E),0)/l:h,d<=0&&(d=h)}const t=l=>E+l.x*(l.e&&d?d:h),u=I($.map(l=>l.y))-I($.map(t));if(E+u>=p)E+=u;else{const l=I($.map(t)),v=l-E?(I($.map(k=>k.y))-E)/(l-E):1;h*=v,d*=v}if(!(h>0)||!isFinite(h)||!isFinite(E))return;d>0||(d=h);const g={baseKM:Math.max(0,Math.round((E-p)/100)*100),rateAjustNorm:Math.round(h)};w.length&&(g.rateAjustEsp=Math.round(d)),Object.entries(g).forEach(([l,v])=>{Number(v)!==Number(ie(c,l))?((j.draft[c.id]=j.draft[c.id]||{})[l]=v,m++):j.draft[c.id]&&delete j.draft[c.id][l]})})}),m}function It(a,e,s){const m=Ve(e,s),n=ut("editar"),i=Ae(e);ea(s),ra();const c=sa(()=>{if(!a.isConnected){c();return}ft(a,x)});if(Je()===void 0&&aa().catch(h=>console.warn("Tarifa vigente:",h.message||h)),!document.getElementById("tc-flag-css")){const h=document.createElement("style");h.id="tc-flag-css",h.textContent=".tc-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 0 4px}.tc-step{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid #e3e5e8;border-radius:8px;background:#fff;font-size:12.5px;color:#5c5f61}.tc-step b{display:block;color:#1b1c1d;font-size:13px}.tc-step small{display:block;line-height:1.35}.tc-step-n{flex:0 0 26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:700;background:#eef0f2;color:#5c5f61}.tc-step-n .material-symbols-outlined{font-size:17px}.tc-step.is-ok .tc-step-n{background:#dcfce7;color:#15803d}.tc-step.is-on{border-color:#f59e0b;background:#fffbeb}.tc-step.is-on .tc-step-n{background:#f59e0b;color:#fff}.tt-prop-op{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:none;background:none;padding:8px 10px;border-radius:6px;cursor:pointer;color:inherit;font:inherit}.tt-prop-op:hover{background:#f3f4f6}.tt-prop-op b{display:block;font-size:13px}.tt-prop-op small{display:block;font-size:11.5px;color:#5c5f61}@media(max-width:900px){.tc-flow{grid-template-columns:1fr 1fr}}.tc-flags{display:flex;gap:4px;flex-wrap:nowrap}.tc-flag{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:2px 6px;border-radius:10px;background:#eef0f2;color:#5c5f61;cursor:pointer;white-space:nowrap}.tc-flag.is-on{background:#dbeafe;color:#1e3a8a}.tc-flag input{margin:0;width:12px;height:12px}",document.head.appendChild(h)}function x(){const h=Ue(e),E=j.centro==="all"?i:i.filter(_=>_.grupo===j.centro);a.innerHTML=`<div class="sv-view">
      ${Qt(jt(e),At(e,s),j.guardando)}
      ${b()}
      ${j.reajuste&&h.length?`<div class="vt-note is-info"><span class="material-symbols-outlined">percent</span><span>Propuesta de <b>reajuste polinómico ${j.reajuste.reajuste>=0?"+":""}${Z(j.reajuste.reajuste*100,2)}%</b> (factor ${Z(j.reajuste.factor,4)} · ${K(j.reajuste.base)} → ${K(j.reajuste.corte)}) en ${K((j.reajuste.grupos||[]).join(", "))}. Revisa el impacto y guarda para aplicarla; al guardar queda en el historial del reajuste.</span></div>`:""}
      <div class="sv-vhead">
        <div style="min-width:0"><h1 class="sv-h1">Tarifas por Camión</h1>
          <div class="sv-desc">Flota y tarifas km por centro. Definen el costo (ZCAP) de las rutas regionales.</div></div>
        <div class="sv-actions" style="position:relative">${n?`<button class="sv-btn-p" data-chip id="tt-proponer" title="Propone nuevos valores; quedan como cambios sin guardar">
          <span class="material-symbols-outlined">auto_fix_high</span>Proponer valores<span class="material-symbols-outlined" style="font-size:18px">expand_more</span></button>
          <div id="tt-prop-menu" class="sv-card" style="display:none;position:absolute;right:0;top:calc(100% + 6px);z-index:50;margin:0;padding:6px;min-width:300px;box-shadow:0 8px 24px rgba(0,0,0,.18)">
            <button class="tt-prop-op" id="tt-refresh"><span class="material-symbols-outlined">calculate</span><span><b>Desde Motor de Costos</b><small>Ajusta costo base y tarifa km al costo calculado por el motor</small></span></button>
            <button class="tt-prop-op" data-chain-go="tarifas-transporte|reajuste"><span class="material-symbols-outlined">percent</span><span><b>Reajuste por índices</b><small>Petróleo, dólar, IPC e ingreso mínimo (enero y julio)</small></span></button>
          </div>`:""}</div>
      </div>
      ${Jt("transporte","camiones")}
      <div class="sv-filters"><div class="sv-frow"><span class="sv-flbl">Centro origen</span>
        <button class="sv-chip ${j.centro==="all"?"is-on":""}" data-chip data-tccentro="all">Todos</button>
        ${i.map(_=>`<button class="sv-chip ${j.centro===_.grupo?"is-on":""}" data-chip data-tccentro="${K(_.grupo)}">${K(_.nombreTabla)}</button>`).join("")}
      </div></div>
      ${E.map(_=>p(_)).join("")}
    </div>`,C()}function b(){const h=Je(),E=jt(e),_=h&&h.data&&h.data.truckTypes||[],o=new Map(_.map(g=>[g.id,g])),r=h?na(e,h).length+(e.truckTypes||[]).filter(g=>!o.has(g.id)).length+_.filter(g=>!(e.truckTypes||[]).some(l=>l.id===g.id)).length+(e.truckTypes||[]).filter(g=>o.has(g.id)&&Be.some(l=>Ke(g,l)!==Ke(o.get(g.id),l))).length:0,d=E?2:r?3:0,t=ht(e),u=(g,l,v,k="")=>{const y=d===0||g<d?"ok":g===d||d===3&&g===4?"on":"";return`<div class="tc-step ${y?"is-"+y:""}"><span class="tc-step-n">${y==="ok"?'<span class="material-symbols-outlined">check</span>':g}</span>
        <div style="min-width:0"><b>${l}</b><small>${v}</small>${k}</div></div>`};return`<div class="tc-flow">
      ${u(1,"Editar","Flota, valores o «Proponer valores»")}
      ${u(2,"Guardar cambios",E?`${Z(E)} ${E===1?"cambio pendiente":"cambios pendientes"} en la barra amarilla`:t.at?`Último guardado ${me(t.at)} · ${K(vt(t.by))}`:"Sin cambios pendientes")}
      ${u(3,"Cargar a SAP",r?"Descarga la carga SAP desde Tarifas Clientes · $/Kg":"Sin tarifas nuevas por cargar",r?'<button class="sv-btn" data-chip data-chain-go="tarifas-clientes|zfmp" style="margin-top:6px"><span class="material-symbols-outlined">upload_file</span>Ir a carga SAP</button>':"")}
      ${u(4,"Fijar vigentes",h?r?`Después de cargar en SAP · ${Z(r)} ${r===1?"diferencia":"diferencias"} con la vigente del ${me(h.fijada_at,!1)}`:`Vigente desde ${me(h.fijada_at)}`:"Sin tarifa vigente registrada",r&&n&&!E?'<button class="sv-btn-p" data-chip data-vt-fijar style="margin-top:6px"><span class="material-symbols-outlined">verified</span>Fijar como vigentes</button>':"")}
    </div>`}function p(h){const E=st(e,s,h.gruposCalc),_=E.some(St),o=E.map(f=>Number(f.km)||0).filter(f=>f>0),r=[...e.truckTypes||[],...j.nuevos].filter(f=>f.Id_centro===h.repId).sort((f,S)=>Ce(f)-Ce(S)),d=(f,S)=>{const N=tt[f.id];if(!N||h.gruposCalc.length<2)return"";const M=N.SANTIAGO?.[S],z=N["SAN BERNARDO"]?.[S];return`<div class="sv-sub" style="font-size:10.5px;color:#5c5f61">Stgo ${M>0?ge(M):"—"} · SB ${z>0?ge(z):"—"}</div>`},t=Je(),u=f=>t&&t.data?(t.data.truckTypes||[]).find(S=>S.id===f):null,g=(f,S,N)=>{if(!t)return"";const M=u(f.id);if(!M)return'<div class="vt-was">nuevo vs vigente</div>';const z=xt(M,S);return z===xt(f,S)?"":`<div class="vt-was" title="Tarifa vigente del ${me(t.fijada_at)}">vigente ${N==="km"?Z(z)+" km":ge(z)}</div>`},l=(f,S,N,M)=>{const z=$e(f,S);if(Ge(f)){const q=pt(e,f),W=q?q.comp[S]:0,R=Number(z)>0;return bt(`${f.id}|${S}`,R?z:"",{changed:Number(z)!==Number(ie(f,S)),unit:N,w:M,disabled:!n,placeholder:Z(W),label:`${f.type} ${S}`})+(R?`<div class="vt-was" title="Valor manual; vacío = interpolado">interp. ${N==="km"?Z(W)+" km":ge(W)}</div>`:"")}return bt(`${f.id}|${S}`,z,{changed:Number(z)!==Number(ie(f,S)),unit:N,w:M,disabled:!n,label:`${f.type} ${S}`})+g(f,S,N)},v=(f,S,N,M,z=!1)=>{const q=Number($e(f,S))===1,W=Number($e(f,S))!==Number(ie(f,S));return`<label class="tc-flag ${q?"is-on":""}" style="${W?"outline:2px solid #f59e0b":""}" title="${K(M)}${z?" (siempre activo)":""}"><input type="checkbox" data-tcflag="${K(f.id)}|${S}" ${q?"checked":""} ${!n||z?"disabled":""}>${N}</label>`},k=f=>`<div class="tc-flags">${v(f,"activo","Activo",Le(f)?"Camión operativo en el centro. Inactivo: sale de Tarifas Rutas, Tarifas Clientes, carga SAP y Cotizador, pero sigue como referencia de cálculo para interpolar los camiones intermedios":"Camión operativo en el centro")}${v(f,"uso_despacho","Desp.","Despacho a clientes")}${v(f,"uso_retiro","Ret.","Retiros (fábrica / cliente)")}${v(f,"consolidado","Cons.",_e(f)?"Consolidable: entra al $/kg y define la tarifa mínima del centro":"Consolidado ($/kg)")}${v(f,"express","Expr.","Express / exclusivo",_e(f))}</div>`,y=ht(e,h.repId),T=["Tipo camión","Cap.","a. KM base","b. Costo base","c. T. base KM","d. Normal pond."].concat(_?["e. Esp. pond."]:[]).concat([`${_?"f":"e"}. Ajust. normal`]).concat(_?["g. Ajust. especial"]:[]).concat(["Uso"]);return`<div class="sv-card">
      <div class="tf-tabletitle"><h3>${K(h.nombreTabla)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${K(h.ids.join(", "))}</span></h3>
        <small>${Z(E.length)} rutas regionales${o.length?` · KM entre ${Z(Math.min(...o))} y ${Z(Math.max(...o))}`:""}${_?" · con rutas especiales (isla / extrema)":""}</small>
        ${y.at?`<span class="vt-upd" title="Última actualización de las tarifas de este centro"><span class="material-symbols-outlined">update</span> Actualizado ${me(y.at)} · ${K(vt(y.by))}</span>`:""}
        ${n&&r.length?`<button class="sv-btn" data-chip data-tcnuevo="${K(h.repId)}" style="margin-left:auto" title="Agrega un camión a la flota del centro: 2–3 t (chico, tarifa propia) o capacidad intermedia (tarifa interpolada entre los camiones vecinos)"><span class="material-symbols-outlined">add</span>Agregar camión</button>`:""}</div>
      <div style="overflow:auto"><table class="sv-table" style="min-width:${_?1060:860}px">
        <thead><tr>${T.map((f,S)=>`<th class="${S?"r":""}">${K(f)}</th>`).join("")}</tr></thead>
        <tbody>${r.length?r.map(f=>{const S=f.ratePerKmPond||0,N=f.ratePerKmExtrPond||0,M=_e(f),z=Ge(f),q=z?pt(e,f):null,W=z?`<td class="r sv-muted" ${_?'colspan="2"':""}>${q?`Interpolado ${K((q.lo?.type||"—").replace("Camión ",""))} → ${K((q.hi?.type||"—").replace("Camión ",""))} (${Z(q.f*100)}%)`:"Sin camiones vecinos"}</td>`:M?`<td class="r sv-muted" ${_?'colspan="2"':""}>Sin motor · tarifa manual</td>`:`<td class="r" style="color:#1e3a8a">${m.has(f.id)?ge(S)+"/km"+d(f,"norm"):'<span class="sv-muted">Sin rutas</span>'}</td>
            ${_?`<td class="r" style="color:#713f12">${N>0?ge(N)+"/km"+d(f,"esp"):"—"}</td>`:""}`,R=t&&f.updated_at&&f.updated_at>t.fijada_at,O=Number($e(f,"activo"))===0,P=j.nuevos.some(U=>U.id===f.id),F=j.quitar.has(f.id);return`<tr style="cursor:default;${F?"opacity:.45;text-decoration:line-through;background:#fef2f2":P?"background:#fffbeb":O?"opacity:.55;background:#f6f7f8":Le(f)?"":"background:#eef4ff;box-shadow:inset 3px 0 0 #3b82f6"}"><td class="sv-b" style="white-space:nowrap">${K(f.type)}${P?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px"><i></i>Nuevo · sin guardar</span>':""}${F?' <span class="sv-pill bad" style="font-size:10.5px;padding:1px 7px"><i></i>Se quitará</span>':""}${O&&!F?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px" title="No se usa en el centro; sólo referencia para interpolar"><i></i>Inactivo</span>':""}${!Le(f)&&n?` <button class="tf-actbtn" data-chip data-tcdel="${K(f.id)}" title="${F?"Deshacer: mantener el camión":"Quitar este camión de la flota del centro"}"><span class="material-symbols-outlined">${F?"undo":"delete"}</span></button>`:""}
              <div class="sv-sub" style="font-weight:600;color:${z?"#1e3a8a":M?"#713f12":"#5c5f61"}">${K(Vt(f))}</div>
              ${f.updated_at?`<div class="sv-sub" style="font-weight:500;${R?"color:#c2410c":""}" title="Actualizado por ${K(f.updated_by||"—")}">act. ${me(f.updated_at,!1)}</div>`:""}</td>
            <td class="r">${Z(Ce(f))} kg</td>
            <td class="r">${l(f,"Kmbase","km","96px")}</td>
            <td class="r">${l(f,"baseKM","CLP","130px")}</td>
            <td class="r">${l(f,"baseRate","CLP","120px")}</td>
            ${W}
            <td class="r">${l(f,"rateAjustNorm","$/km","116px")}</td>
            ${_?`<td class="r">${l(f,"rateAjustEsp","$/km","116px")}</td>`:""}
            <td>${k(f)}</td></tr>`}).join(""):`<tr class="sv-empty"><td colspan="${T.length}">Sin tipos de camión para este centro.
          ${n?`<button class="sv-btn" data-chip data-tcadd="${K(h.grupo)}" style="margin-left:8px"><span class="material-symbols-outlined">add</span>Agregar tipos</button>`:""}</td></tr>`}</tbody>
      </table></div>
      <div class="sv-tfoot"><span>ZCAP tarifa = b + c + máx(0, KM − a) × tarifa ajustada · camiones proporcionales: cada valor se interpola por capacidad entre los camiones vecinos (vacío = interpolado)</span><span>${h.gruposCalc.length>1?"Ponderado = promedio simple de Santiago y San Bernardo (cada uno ponderado por su densidad logística)":"Ponderado por las toneladas de cada ruta"}</span></div>
    </div>`}const $=Zt(()=>ft(a,x),250);function C(){Xt(a),oa(a,e,x),a.querySelectorAll("[data-tccentro]").forEach(E=>E.addEventListener("click",()=>{j.centro=E.dataset.tccentro,x()})),Ht(a,(E,_)=>{const[o,r]=E.split("|"),d=at(e,o);d&&(j.draft[o]=j.draft[o]||{},Number(_)===Number(ie(d,r))?delete j.draft[o][r]:j.draft[o][r]=_,Object.keys(j.draft[o]).length||delete j.draft[o],j.refrescado=!1,$())}),Wt(a,()=>{j.draft={},j.refrescado=!1,j.reajuste=null,j.nuevos=[],j.quitar=new Set,x()},A);const h=a.querySelector("#tt-prop-menu");a.querySelector("#tt-proponer")?.addEventListener("click",E=>{E.stopPropagation(),h.style.display=h.style.display==="none"?"block":"none",h.style.display==="block"&&setTimeout(()=>document.addEventListener("click",()=>{h.style.display="none"},{once:!0}),0)}),a.querySelector("#tt-refresh")?.addEventListener("click",()=>{const E=document.getElementById("tt-ref-ov");E&&E.remove();const _=document.createElement("div");_.id="tt-ref-ov",_.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const o=j.centro==="all"?new Set:new Set([j.centro]);_.innerHTML=`<div style="background:var(--surface,#fff);color:inherit;border-radius:10px;max-width:420px;width:100%;padding:20px;box-shadow:0 10px 40px rgba(0,0,0,.3);max-height:90vh;overflow:auto">
        <h3 style="margin:0 0 4px;font-size:16px;font-weight:700">Refrescar tarifas</h3>
        <p style="margin:0 0 12px;font-size:12px;opacity:.75">Elige las sucursales a ajustar al Motor de Costos. Queda como cambio sin guardar; las demás no se tocan.</p>
        <label style="display:flex;gap:8px;align-items:center;font-weight:600;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(128,128,128,.3);margin-bottom:6px"><input type="checkbox" id="tt-ref-all"> Todas</label>
        ${i.map(d=>`<label style="display:flex;gap:8px;align-items:center;font-size:13px;padding:3px 0"><input type="checkbox" class="tt-ref-c" value="${K(d.grupo)}" ${o.has(d.grupo)?"checked":""}> ${K(d.nombreTabla)}</label>`).join("")}
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px">
          <button class="sv-btn" id="tt-ref-no">Cancelar</button>
          <button class="sv-btn-p" id="tt-ref-ok">Refrescar</button></div></div>`,document.body.appendChild(_);const r=()=>[..._.querySelectorAll(".tt-ref-c")];_.querySelector("#tt-ref-all").addEventListener("change",d=>r().forEach(t=>{t.checked=d.target.checked})),_.querySelector("#tt-ref-no").addEventListener("click",()=>_.remove()),_.addEventListener("click",d=>{d.target===_&&_.remove()}),_.querySelector("#tt-ref-ok").addEventListener("click",()=>{const d=new Set(r().filter(u=>u.checked).map(u=>u.value));if(!d.size){D("Elige al menos una sucursal.","error");return}_.remove(),j.reajuste=null;const t=ja(e,s,d);j.refrescado=!0,x(),D(t?`Propuesta ajustada al Motor de Costos en ${d.size} sucursal(es): ${t} valor(es) cambian. Revisa el impacto y guarda para aplicarla.`:"Las sucursales elegidas ya están ajustadas al Motor de Costos.","success")})}),a.querySelectorAll("[data-tcnuevo]").forEach(E=>E.addEventListener("click",()=>I(E.dataset.tcnuevo))),a.querySelectorAll("[data-tcdel]").forEach(E=>E.addEventListener("click",()=>{const _=E.dataset.tcdel;j.nuevos.some(o=>o.id===_)?(j.nuevos=j.nuevos.filter(o=>o.id!==_),delete j.draft[_]):j.quitar.has(_)?j.quitar.delete(_):j.quitar.add(_),x()})),a.querySelectorAll("[data-tcflag]").forEach(E=>E.addEventListener("change",()=>{const[_,o]=E.dataset.tcflag.split("|"),r=at(e,_);if(!r)return;const d=E.checked?1:0;j.draft[_]=j.draft[_]||{},d===Number(ie(r,o))?delete j.draft[_][o]:j.draft[_][o]=d,Object.keys(j.draft[_]).length||delete j.draft[_],x()})),a.querySelectorAll("[data-tcadd]").forEach(E=>E.addEventListener("click",()=>{const _=X(e).find(d=>d.grupo===E.dataset.tcadd),o=_&&(e.logisticsCentres||[]).find(d=>d.id===_.repId);if(!o)return;const r=Mt([o],zt);e.truckTypes=e.truckTypes||[],e.truckTypes.push(...r),B(e,{syncOnly:["truckTypes"]}),D(`${r.length} tipo(s) de camión agregados para ${_.nombre}`),x()}))}const w=[2,3,4,5,6,7,8,9,10,12,14,15,18,20,25,28];function I(h){const E=i.find(f=>f.repId===h),_=[...e.truckTypes||[],...j.nuevos].filter(f=>f.Id_centro===h),o=_.some(f=>_e(f)),r=_.filter(f=>!Ge(f)).map(f=>Ce(f)/1e3).sort((f,S)=>f-S),d=f=>f<=3?"chico":Bt.includes(f*1e3)?"base":"proporcional",t=f=>{const S=d(f);if(S==="chico")return"Tarifa propia: KM base, costo base y tarifa km (2 y 3 t mismo valor)";if(S==="base")return"Motor de Costos";const N=r.filter(z=>z<f).pop(),M=r.find(z=>z>f);return!N&&!M?"Sin camiones de referencia en el centro":!N||!M?`Igual al camión de ${N||M} t (sin vecino ${N?"superior":"inferior"})`:`Interpolada entre ${N} t y ${M} t (${Z((f-N)/(M-N)*100)}%)`},u=w.filter(f=>!_.some(S=>Ce(S)===f*1e3)&&!(f<=3&&o)),g=document.getElementById("tc-add-ov");g&&g.remove();const l=document.createElement("div");l.id="tc-add-ov",l.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const v={chico:["Chico 2–3 t","#713f12","#fef3c7"],base:["Base","#5c5f61","#eef0f2"],proporcional:["Proporcional","#1e3a8a","#dbeafe"]};l.innerHTML=`<div class="sv-card" style="background:var(--surface,#fff);max-width:760px;width:100%;max-height:90vh;overflow:auto;margin:0;padding:0;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <div class="tf-tabletitle" style="padding:16px 20px 8px"><h3>Agregar camión · ${K(E?E.nombreTabla:h)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${K(h)}</span></h3>
        <small>Elige las capacidades que opera el centro. Los intermedios toman su tarifa interpolada entre los camiones vecinos; puedes fijar valores manuales después.</small></div>
      <div style="overflow:auto;padding:0 20px"><table class="sv-table">
        <thead><tr><th style="width:36px"></th><th>Tipo camión</th><th class="r">Cap.</th><th>Tarifa</th><th>Cálculo</th></tr></thead>
        <tbody>${u.length?u.map(f=>{const S=d(f),[N,M,z]=v[S];return`<tr style="cursor:pointer" data-tcrow="${f}">
          <td><input type="checkbox" class="tc-add-c" value="${f}"></td>
          <td class="sv-b">Camión ${f} Ton</td><td class="r">${Z(f*1e3)} kg</td>
          <td><span class="sv-pill" style="background:${z};color:${M}">${N}</span></td>
          <td class="sv-sub" style="font-size:12px">${K(t(f))}</td></tr>`}).join(""):'<tr class="sv-empty"><td colspan="5">El centro ya tiene todas las capacidades disponibles.</td></tr>'}</tbody></table></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:14px 20px;border-top:1px solid rgba(128,128,128,.2);margin-top:10px">
        <span class="sv-sub" id="tc-add-n">Ningún camión seleccionado</span>
        <div style="display:flex;gap:8px"><button class="sv-btn" id="tc-add-no">Cancelar</button>
          <button class="sv-btn-p" id="tc-add-ok" disabled><span class="material-symbols-outlined">add</span>Agregar</button></div></div></div>`,document.body.appendChild(l);const k=()=>[...l.querySelectorAll(".tc-add-c")],y=()=>k().filter(f=>f.checked).map(f=>Number(f.value)),T=()=>{const f=y(),S=l.querySelector("#tc-add-ok");S.disabled=!f.length,l.querySelector("#tc-add-n").textContent=f.length?`${f.length} seleccionado(s): ${f.map(N=>N+" t").join(", ")}`:"Ningún camión seleccionado",l.querySelectorAll("[data-tcrow]").forEach(N=>{N.style.background=f.includes(Number(N.dataset.tcrow))?"#eff6ff":""})};l.querySelectorAll("[data-tcrow]").forEach(f=>f.addEventListener("click",S=>{const N=f.querySelector(".tc-add-c");S.target!==N&&(N.checked=!N.checked),N.checked&&Number(N.value)<=3&&k().forEach(M=>{M!==N&&Number(M.value)<=3&&(M.checked=!1)}),T()})),l.querySelector("#tc-add-no").addEventListener("click",()=>l.remove()),l.addEventListener("click",f=>{f.target===l&&l.remove()}),l.querySelector("#tc-add-ok").addEventListener("click",async()=>{const f=y();if(!f.length)return;l.remove(),f.forEach(N=>{const M=d(N),z=M==="proporcional"?{Kmbase:null,baseKM:null,baseRate:null,rateAjustNorm:null,rateAjustEsp:null,ratePerKm:null}:{Kmbase:0,baseKM:0,baseRate:0,rateAjustNorm:M==="chico"?0:null,ratePerKm:0};j.nuevos.push({id:`${h}-${N}`,Id_centro:h,type:`Camión ${N} Ton`,capacityTons:`Hasta ${N} Tons`,...z,capacidad_kg:N*1e3,metodo_tarifa:M,activo:!0,uso_despacho:!0,uso_retiro:!0,consolidado:M!=="chico",express:!0,camion_sap:String(N)})});const S=f.filter(N=>d(N)==="chico").length;D(`${f.length} camión(es) en el borrador.${S?" Ingresa KM base, costo base y tarifa km del camión chico.":""} Revisa y presiona «Guardar cambios».`,"success"),x()}),T()}async function A(){const h=Ue(e),E=j.nuevos.length,_=j.quitar.size;if(!h.length&&!E&&!_||j.guardando)return;const o=new Set(h.map(y=>y.t.id)).size,r=[...new Set([...h.map(y=>y.t.Id_centro),...j.nuevos.map(y=>y.Id_centro),...[...j.quitar].map(y=>(e.truckTypes||[]).find(T=>T.id===y)?.Id_centro).filter(Boolean)])],d=[E?`${E} camión(es) nuevo(s): ${j.nuevos.map(y=>y.type.replace("Camión ","")).join(", ")}`:"",_?`${_} camión(es) quitado(s)`:""].filter(Boolean).join(" · "),t=At(e,s),u=j.reajuste?` Incluye el reajuste polinómico de ${j.reajuste.reajuste>=0?"+":""}${Z(j.reajuste.reajuste*100,2)}% (${j.reajuste.base} → ${j.reajuste.corte}).`:"";if(!await Ze(`Guardar cambios de flota y tarifas

${d?d+`.
`:""}${h.length?`Cambian ${h.length} ${h.length===1?"valor":"valores"} de ${o} ${o===1?"camión":"camiones"}`:"Sin cambios de valores"} (centros ${r.join(", ")}).${t?" "+t+".":""}${u}

El ajuste se aplica de inmediato a Tarifas Rutas (ZCAP), Tarifas Clientes ($/Kg, Min/Max, Express), Retiro Retorno, EbemaClick y el Cotizador. Queda registrada la fecha de actualización y la variación contra la tarifa vigente en Variación Tarifa.`,{aceptar:"Actualizar tarifas",icono:"warning"}))return;j.guardando=!0;try{await gt(e)}catch(y){console.warn("Tarifa vigente:",y.message||y),D("Aviso: no se pudo registrar la tarifa vigente previa ("+(y.message||y)+"). Los cambios se guardan igual.","error")}const l=ta(),v=new Date().toISOString();for(const y of j.quitar)try{await it("truckTypes",y),e.truckTypes=(e.truckTypes||[]).filter(T=>T.id!==y),delete j.draft[y]}catch(T){D("No se pudo quitar "+y+": "+(T.message||T),"error")}j.nuevos.length&&(e.truckTypes=e.truckTypes||[],j.nuevos.forEach(y=>{y.updated_by=l,y.updated_at=v,e.truckTypes.push(y)})),h.forEach(({t:y,c:T,v:f})=>{y[T]=Be.includes(T)?Number(f)===1:Number(f)||0,y.updated_by=l,y.updated_at=v}),j.nuevos=[],j.quitar=new Set;const k=["truckTypes"];if(j.reajuste){const y=s.reajuste=s.reajuste||{};y.historial=y.historial||[],y.historial.push({...j.reajuste,aplicado_at:v,aplicado_by:l,valores:h.length}),y.base=j.reajuste.corte,j.reajuste=null,k.push("tariffConfig")}j.draft={},j.refrescado=!1,j.guardando=!1,B(e,{syncOnly:k}),D(`Cambios guardados el ${me(v)}${d?" · "+d:""}${h.length?` · ${h.length} ${h.length===1?"valor":"valores"}`:""}. Siguiente paso: cargar en SAP y fijar como vigentes.`,"success"),x()}x()}const Sa="https://humhokvdowfqicjopbhf.supabase.co/functions/v1/cne-diesel-price";function Tt(){return new Date().toISOString().slice(0,10)}function Aa(a){return!a||!a.precioLitro?'<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>':a.fuente==="cne"?`<span class="inline-flex flex-col items-center px-2 py-1 rounded bg-blue-100 text-blue-800 font-label-caps text-[10px] leading-tight">
      <span class="flex items-center gap-xs"><span class="material-symbols-outlined text-[12px]">cloud_done</span> API CNE</span>${a.cneRegion?`<br><span class="font-normal text-[10px] opacity-75">${a.cneRegion} ${a.cneMes||""}/${a.cneAnio||""}</span>`:""}
    </span>`:`<span class="inline-flex items-center gap-xs px-2 py-1 rounded bg-surface-container text-secondary font-label-caps text-[10px]">
    <span class="material-symbols-outlined text-[12px]">edit</span> Manual
  </span>`}function ot(a,e,s){const m=X(e),n=new Date;a.innerHTML=`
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
            ${m.map(i=>{const c=s.combustibles[i.repId]||{};let x='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>';if(c.fecha){const C=Math.floor((n-new Date(c.fecha))/864e5);x=C>21?`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">warning</span> ${C}D SIN ACTUALIZAR</span>`:`<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">VIGENTE (${C}D)</span>`}const b=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(C=>C.nombre).join(", ")}</span>`:"",p=Number(c.ivaPct)||0,$=p>0?Math.round(Number(c.precioLitro||0)/(1+p/100)):Number(c.precioLitro||0);return`<tr class="border-b border-outline-variant" data-repid="${i.repId}">
                <td class="p-md font-bold">${i.nombre}${b}</td>
                <td class="p-md w-40">${H(`combustibles.${i.repId}.precioLitro`,c.precioLitro,'data-combustible-repid="'+i.repId+'" data-combustible-field="precio"')}</td>
                <td class="p-md w-28">${H(`combustibles.${i.repId}.ivaPct`,c.ivaPct??19,'data-combustible-repid="'+i.repId+'" data-combustible-field="iva"')}</td>
                <td class="p-md w-36 text-right font-data-mono text-data-mono font-bold text-primary">${$.toLocaleString("es-CL")}</td>
                <td class="p-md w-44">${yt(`combustibles.${i.repId}.fecha`,c.fecha,`data-combustible-repid="${i.repId}" data-combustible-field="fecha"`)}</td>
                <td class="p-md text-center">${x}</td>
                <td class="p-md text-center">${Aa(c)}</td>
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
            ${ue.map(i=>{const c=s.rendimientos[i]||{};return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${(i/1e3).toLocaleString("es-CL")}.000 kg</td>
                <td class="p-md w-32">${H(`rendimientos.${i}.cargado`,c.cargado)}</td>
                <td class="p-md w-32">${H(`rendimientos.${i}.vacio`,c.vacio)}</td>
                <td class="p-md text-center font-data-mono text-data-mono">${s.ejes[i]}</td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,a.querySelectorAll("[data-combustible-repid]").forEach(i=>{i.addEventListener("change",()=>{const c=i.dataset.combustibleRepid,x=i.dataset.combustibleField;if(c){if(s.combustibles[c]||(s.combustibles[c]={}),x==="precio"){const b=String(i.value).replace(/\./g,"").replace(",","."),p=b===""?0:Number(b);s.combustibles[c].precioLitro=isNaN(p)?0:p,s.combustibles[c].fuente="manual";const $=Tt();s.combustibles[c].fecha=$,delete s.combustibles[c].cneRegion,delete s.combustibles[c].cneMes,delete s.combustibles[c].cneAnio}else if(x==="iva"){const b=Number(i.value);s.combustibles[c].ivaPct=!b||isNaN(b)||b<=0?19:b}else x==="fecha"&&(s.combustibles[c].fecha=i.value,s.combustibles[c].fuente="manual");i.dataset.handled="1",B(e),ot(a,e,s)}})}),document.getElementById("cne-update-btn")?.addEventListener("click",async()=>{const i=document.getElementById("cne-update-btn"),c=document.getElementById("cne-status");i.disabled=!0,i.innerHTML='<span class="material-symbols-outlined text-[16px] animate-spin">sync</span> Consultando CNE…',c.className="mb-md text-[12px] px-md py-sm rounded border bg-blue-50 border-blue-200 text-blue-800",c.textContent="Conectando con API CNE…",c.classList.remove("hidden");try{const b=await(await fetch(Sa)).json();if(!b.success)throw new Error(b.error||"Error desconocido en Edge Function");const p=b.data,$=Tt();let C=0;m.forEach(w=>{const I=String(w.grupo).toUpperCase(),A=p[I];A&&(s.combustibles[w.repId]||(s.combustibles[w.repId]={}),s.combustibles[w.repId].precioLitro=A.precio,s.combustibles[w.repId].fecha=$,s.combustibles[w.repId].fuente="cne",s.combustibles[w.repId].cneRegion=A.region,s.combustibles[w.repId].cneMes=A.mes,s.combustibles[w.repId].cneAnio=A.anio,s.combustibles[w.repId].ivaPct||(s.combustibles[w.repId].ivaPct=19),C++)}),B(e),c.className="mb-md text-[12px] px-md py-sm rounded border bg-green-50 border-green-200 text-green-800",c.textContent=`✓ ${C} centros actualizados — precio CNE Diésel más reciente. Fecha de actualización: ${$}.`,ot(a,e,s)}catch(x){c.className="mb-md text-[12px] px-md py-sm rounded border bg-red-50 border-red-200 text-red-800",c.textContent=`Error: ${x.message}`,i.disabled=!1,i.innerHTML='<span class="material-symbols-outlined text-[16px]">cloud_download</span> Actualizar desde CNE'}})}function Nt(a,e,s){const m=X(e),n=Number(s.variables.valorUF)||0;s.soapTransversal||(s.soapTransversal={}),a.innerHTML=`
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
            ${m.map(i=>{const c=Number(s.seguros[i.repId])||0,x=i.centros.length>1?`<br><span class="text-secondary text-[11px]">${i.centros.map(b=>b.nombre).join(", ")}</span>`:"";return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${i.nombre}${x}</td>
                <td class="p-md w-32">${H(`seguros.${i.repId}`,c)}</td>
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
                <td class="p-md w-40">${H(`soapTransversal.${i}`,s.soapTransversal[i]||0)}</td>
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
            ${ue.map(i=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${i/1e3}.000 kg</td>
                ${m.map(c=>{const x=`${c.repId}|${i}`,b=s.permisosSoap[x]||{};return`<td class="p-sm w-32">${H(`permisosSoap.${x}.permiso`,b.permiso)}</td>`}).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,document.getElementById("seg-uf-live").addEventListener("input",i=>{const c=Number(i.target.value)||0;document.getElementById("seg-uf-display").textContent=V(c),a.querySelectorAll(".seg-clp-cell").forEach(x=>{const b=Number(x.dataset.uf)||0;x.textContent=V(b*c)})}),document.getElementById("seg-uf-live").addEventListener("change",i=>{s.variables.valorUF=Number(i.target.value)||0,B(e)}),a.querySelectorAll('[data-path^="seguros."]').forEach(i=>{i.addEventListener("change",()=>{const c=Number(document.getElementById("seg-uf-live").value)||0;a.querySelectorAll(".seg-clp-cell").forEach((x,b)=>{const p=m[b];if(!p)return;const $=Number(s.seguros[p.repId])||0;x.dataset.uf=$,x.textContent=V($*c)})})}),document.getElementById("ps-csv").addEventListener("change",i=>{const c=i.target.files[0];c&&Xe(c,x=>{let b=0;x.forEach(p=>{const $=e.logisticsCentres.find(I=>I.id===(p.Centro_SAP||"").trim()),C=Et(p.Tipo_Camion_Kg);if(!$||!ue.includes(C))return;const w=`${nt(e,$.id)}|${C}`;s.permisosSoap[w]=s.permisosSoap[w]||{},s.permisosSoap[w].permiso=Number(p.Permiso_Circulacion)||0,b++}),B(e),D(`${b} registros de Permiso de Circulación actualizados`),Nt(a,e,s)})})}function Ia(a,e,s){let m=oe(e).historico||[];const n=new Set,i=(e.routes||[]).filter(t=>t.activo),c=X(e),x=new Map((e.transportZones||[]).map(t=>[t.zona,t])),b=new Map;i.forEach(t=>{t.id&&b.set(String(t.id).toUpperCase(),t),t.codigo&&b.set(String(t.codigo).toUpperCase(),t)});const p=["1001","1002","1003"],$=["1005"],C=c.find(t=>t.centroIds.some(u=>p.includes(String(u)))),w=c.find(t=>t.centroIds.some(u=>$.includes(String(u)))),I=[C?.grupo,w?.grupo].filter(Boolean),A=!!(C&&w&&C.grupo!==w.grupo),h=t=>(t||"").toLowerCase().replace(/región\s+(de\s+la\s+|de\s+los\s+|de\s+|del\s+)?/i,"").replace(/región/i,"").replace(/metro\w*/i,"metropolitana").trim();function E(t,u){if(!t||u.size===0)return!0;const g=h(t);return[...u].some(l=>g.includes(l)||l.includes(g))}function _(t,u=null){const g=new Set(t),l=t.flatMap(R=>(c.find(P=>P.grupo===R)?.centroIds||[]).map(String));A&&l.some(R=>[...p,...$].includes(R))&&I.forEach(R=>g.add(R));const v=new Set;[...g].forEach(R=>{(c.find(P=>P.grupo===R)?.centroIds||[]).forEach(P=>v.add(String(P)))});const k=i.filter(R=>(R.tipo||"").toLowerCase()!=="comuna"||R.clasificRuta!=="Regional"?!1:R.origen_grupo?g.has(R.origen_grupo):v.has(String(R.origenId))),y=new Set;k.forEach(R=>{R.id&&y.add(String(R.id).toUpperCase()),R.codigo&&y.add(String(R.codigo).toUpperCase())});const T=new Map((e.transportZones||[]).map(R=>[R.zona,R])),f=new Map;k.forEach(R=>{const O=(R.comuna||R.destino||"").trim().toLowerCase();O&&!f.has(O)&&f.set(O,R.id_zona_transporte||(R.destino||"").trim().toUpperCase())});const S=new Map;m.forEach(R=>{const O=String(R.idRuta).toUpperCase();let P=b.get(O),F;if(P&&y.has(O))F=P.id_zona_transporte||(P.destino||"").trim().toUpperCase()||R.idRuta;else if(P&&(P.tipo||"").toLowerCase()==="sector"){const Ie=(T.get(P.id_zona_transporte)?.comuna||"").trim().toLowerCase(),ae=Ie?f.get(Ie):null;if(!ae)return;F=ae,P=k.find(pe=>(pe.id_zona_transporte||(pe.destino||"").trim().toUpperCase())===ae)||P}else return;S.has(F)||S.set(F,{ton:0,clientes:new Set,obras:new Set,rutasByGrupo:{}});const U=S.get(F);U.ton+=R.ton,R.idCliente&&R.idCliente!=="-"&&U.clientes.add(R.idCliente),R.idObra&&R.idObra!=="-"&&U.obras.add(R.idObra);const te=P.origen_grupo||`_id_${P.origenId}`;U.rutasByGrupo[te]||(U.rutasByGrupo[te]=P)});const N=new Map;if(A&&C&&w&&g.has(C.grupo)&&g.has(w.grupo)){const R=new Map;for(const[O,P]of S.entries()){const U=(Object.values(P.rutasByGrupo)[0]?.destino||"").trim().toUpperCase();U&&(R.has(U)||R.set(U,[]),R.get(U).push(O))}for(const O of R.values()){if(O.length<=1)continue;const P=O.find(U=>Object.keys(S.get(U).rutasByGrupo).includes(C.grupo))||O[0],F=S.get(P);for(const U of O){if(U===P)continue;const te=S.get(U);F.ton+=te.ton,te.clientes.forEach(fe=>F.clientes.add(fe)),te.obras.forEach(fe=>F.obras.add(fe)),Object.assign(F.rutasByGrupo,te.rutasByGrupo),N.set(U,P),S.delete(U)}}}let M=0,z=0;for(const R of S.values()){const O=Object.values(R.rutasByGrupo)[0];["ISLA","EXTREMA"].includes((O?.caracteristica||"").toUpperCase())?z+=R.ton:M+=R.ton}let q=k;if(u){const R=c.find(P=>P.grupo===u),O=new Set((R?.centroIds||[]).map(String));q=k.filter(P=>P.origen_grupo?P.origen_grupo===u:O.has(String(P.origenId)))}const W=new Map;return q.forEach(R=>{const O=R.id_zona_transporte||(R.destino||"").trim().toUpperCase()||R.codigo,P=N.get(O)||O;W.has(P)||W.set(P,R)}),[...W.entries()].map(([R,O])=>{const P=S.get(R),F=P?.ton||0;let U=O.codigo||"";if(P?.rutasByGrupo&&u){const ae=c.find(Fe=>Fe.grupo===u),pe=new Set((ae?.centroIds||[]).map(String)),rt=Object.entries(P.rutasByGrupo).find(([Fe,kt])=>Fe===u||pe.has(String(kt?.origenId)));rt&&(U=rt[1]?.codigo||U)}const te=P?Object.values(P.rutasByGrupo):[O],fe=[...new Set(te.map(ae=>ae.id).filter(Boolean))],Ie=[...new Set(te.map(ae=>ae.codigo).filter(Boolean))];return{rutaId:O.id||R,rutaCodigo:U,_allRutaIds:fe,_allRutaCodigos:Ie,ruta:O,clientes:P?.clientes.size||0,obras:P?.obras.size||0,toneladas:F,peso:(()=>{const pe=["ISLA","EXTREMA"].includes((O.caracteristica||"").toUpperCase())?z:M;return pe>0?F/pe:0})(),zonaTransporte:O.id_zona_transporte||"",caracteristica:O.caracteristica||"NORMAL"}}).sort((R,O)=>O.toneladas-R.toneladas||(R.ruta?.destino||"").localeCompare(O.ruta?.destino||"","es"))}const o=50;function r(t,u,g=!1){const l=t.replace(/[^a-z0-9]/gi,"_");if(!u.length)return`
      <div class="bg-surface-container-lowest border border-outline-variant p-md mb-md shadow-sm">
        <h3 class="font-body-lg font-bold text-on-surface mb-xs">${L(t)}</h3>
        <p class="text-secondary text-[12px]">Sin rutas Regional+COMUNA con zona registrada en el histórico.</p>
      </div>`;const v=u.reduce((S,N)=>S+N.toneladas,0),k=g?u:u.slice(0,o),y=!g&&u.length>o,T=u.filter(S=>S.toneladas>0).length;function f(S,N){const M=Math.min(100,S.toneladas/(u[0].toneladas||1)*100),z=(S.caracteristica||"").toUpperCase(),R=["ISLA","EXTREMA"].includes(z)?'<span class="ml-xs inline-flex px-1 py-0.5 rounded text-[9px] font-bold '+(z==="ISLA"?"bg-blue-100 text-blue-700":"bg-orange-100 text-orange-700")+'">'+z+"</span>":"";return`<tr class="border-b border-outline-variant">
        <td class="p-sm text-right text-secondary font-data-mono text-[11px]">${N+1}</td>
        <td class="p-sm font-data-mono text-[11px] text-primary font-bold">${L(S.rutaCodigo)}</td>
        <td class="p-sm">
          ${L(S.ruta?.destino||"")}
          ${R}
        </td>
        <td class="p-sm text-secondary text-[11px]">${L(S.zonaTransporte)}</td>
        <td class="p-sm text-right">${S.clientes}</td>
        <td class="p-sm text-right">${S.obras}</td>
        <td class="p-sm text-right font-data-mono text-[11px]">${S.toneladas.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
        <td class="p-sm text-right font-bold font-data-mono text-[11px]">${(S.peso*100).toFixed(2)}%</td>
        <td class="p-sm">
          ${S.toneladas>0?`<div class="w-20 h-2 bg-surface-container-high rounded-full overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:${M}%"></div></div>`:""}
        </td>
      </tr>`}return`
      <div class="border-2 border-outline-variant shadow-sm mb-xl rounded overflow-hidden" id="part-tabla-${l}">
        <div class="flex items-center justify-between px-lg pt-md pb-sm border-b-2 border-primary bg-surface-container-high">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary text-[20px]">route</span>
            <h3 class="font-headline-sm font-bold text-on-surface">${L(t)}</h3>
          </div>
          <div class="flex items-center gap-md">
            <span class="font-data-mono text-[11px] text-secondary">${T} rutas con histórico · ${v.toLocaleString("es-CL",{maximumFractionDigits:1})} ton · ${u.length} total</span>
            <button class="part-guardar-centro border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-xs rounded flex items-center gap-xs text-[11px] uppercase transition-colors" data-grupo="${L(t)}">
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
            <tbody class="font-body-md text-body-md" id="part-tbody-${l}">
              ${k.map((S,N)=>f(S,N)).join("")}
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
        ${y?`
        <div class="px-lg py-sm flex items-center gap-sm border-t border-outline-variant bg-surface-container-lowest">
          <span class="text-[11px] text-secondary">Mostrando ${o} de ${u.length} rutas (${u.length-o} sin histórico ocultas)</span>
          <button class="part-ver-todas ml-auto border border-outline-variant text-secondary hover:bg-surface-container-high px-md py-xs rounded text-[11px] uppercase" data-uid="${l}" data-nombre="${L(t)}">
            Ver todas (${u.length})
          </button>
        </div>`:""}
      </div>`}function d(){const t=m.length>0,u=[],g=new Set;c.forEach(l=>{g.has(l.grupo)||(A&&I.includes(l.grupo)?(I.forEach(v=>{const k=c.find(y=>y.grupo===v);u.push({nombre:k?.nombre||v,grupos:I,filtroGrupo:v})}),I.forEach(v=>g.add(v))):(u.push({nombre:l.nombre||l.grupo,grupos:[l.grupo]}),g.add(l.grupo)))}),console.log("[PART] gruposMostrar:",u.map(l=>l.nombre),"| hasHist:",t,"| histLen:",m.length),t&&u.forEach(l=>{const v=_(l.grupos,l.filtroGrupo||null);console.log("[PART] TABLA",l.nombre,"| filtroGrupo:",l.filtroGrupo,"| resultados:",v.length,"| primeraRuta:",v[0]?.rutaCodigo)}),a.innerHTML=`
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
      ${t?u.map(l=>r(l.nombre,_(l.grupos,l.filtroGrupo||null),n.has(l.nombre))).join(""):`
      <div class="bg-amber-50 border border-amber-200 text-amber-800 text-[12px] p-md rounded">
        Sin datos históricos. Presione <b>Actualizar Histórico</b> (fuente FLETE 360, 6 meses móviles).
      </div>`}
    `,document.getElementById("part-sync-hist")?.addEventListener("click",async()=>{const l=document.getElementById("part-sync-hist");l&&(l.disabled=!0,l.textContent="Cargando...");try{const v=await Ee(!0);v&&v.length>0?(m=v,oe(e).historico=v,D(`✓ Histórico actualizado: ${v.length} registros.`),d()):(D("No hay datos en caché. Cargue el CSV en Tarifas Clientes → Histórico.","error"),l&&(l.disabled=!1,l.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico'))}catch(v){D("Error: "+v.message,"error"),l&&(l.disabled=!1,l.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico')}}),a.querySelectorAll(".part-ver-todas").forEach(l=>{l.addEventListener("click",()=>{n.add(l.dataset.nombre),d()})}),a.querySelectorAll(".part-guardar-centro").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.grupo,k=u.find(T=>T.nombre===v);if(!k)return;const y=_(k.grupos);if(!y.length){D("Sin datos para guardar.","error");return}try{s.participacionRutas=s.participacionRutas||{},y.forEach(T=>{const f={pct:Math.round(T.peso*1e4)/100,peso:T.peso,cluster:T.peso>=.3?1:T.peso>=.1?2:3,caracteristica:T.caracteristica};s.participacionRutas[T.rutaId]=f,s.participacionRutas[T.rutaCodigo]=f,(T._allRutaIds||[]).forEach(S=>{S&&(s.participacionRutas[S]=f)}),(T._allRutaCodigos||[]).forEach(S=>{S&&(s.participacionRutas[S]=f)})}),B(e),D(`✓ Participación guardada: ${y.length} rutas de ${v}.`)}catch(T){D("Error: "+T.message,"error")}})})}m.length===0?(a.innerHTML='<div class="flex items-center gap-sm text-secondary p-lg"><span class="material-symbols-outlined animate-spin">refresh</span> Cargando histórico...</div>',Ee().then(t=>{t&&t.length>0&&(m=t,oe(e).historico=t),d()}).catch(()=>d())):d()}function Rt(a,e,s){const m=e.logisticsCentres,n=X(e),i=s.variables,c=new Date;let x="";if(i.fechaUF){const b=Math.floor((c-new Date(i.fechaUF))/864e5);b>30&&(x=`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> ${b} DÍAS SIN ACTUALIZAR</span>`)}else x='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> SIN FECHA</span>';a.innerHTML=`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-lg mb-lg">
      <!-- Valor UF y Margen -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Valor UF y Margen de Ganancia</h3>
        <div class="grid grid-cols-2 gap-md">
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">VALOR UF (CLP) ${x}</label>
            ${H("variables.valorUF",i.valorUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">FECHA ACTUALIZACIÓN UF</label>
            ${yt("variables.fechaUF",i.fechaUF)}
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
          ${n.map(b=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${b.nombre}</span>
              ${H(`variables.chofer.sueldoMinimo.${b.repId}`,i.chofer.sueldoMinimo[b.repId])}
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
          ${ue.map(b=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${b/1e3}.000 kg</span>
              ${H(`variables.neumaticos.costos.${b}`,i.neumaticos.costos[b])}
            </div>`).join("")}
        </div>
      </div>

      <!-- Factor Ruta -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Factor Ruta (Geográfico)</h3>
        <p class="text-[12px] text-secondary mb-md">Multiplicador aplicado al Costo Ruta Total según la característica de la ruta (ver Administración de Rutas).</p>
        <div class="space-y-xs">
          ${["NORMAL","ISLA","EXTREMA"].map(b=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary font-bold">${b}</span>
              ${H(`variables.factorRuta.${b}`,i.factorRuta[b])}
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
      ${$t(n,(b,p)=>`variables.mantencion.costos.${b}|${p}`,(b,p)=>(i.mantencion.costos||{})[`${b}|${p}`])}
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
      ${$t(n,(b,p)=>`kmOfrecidos.${b}|${p}`,(b,p)=>s.kmOfrecidos[`${b}|${p}`])}
    </div>

  `,document.getElementById("km-csv").addEventListener("change",b=>{const p=b.target.files[0];p&&Xe(p,$=>{let C=0;$.forEach(w=>{const I=m.find(h=>h.id===(w.Centro_SAP||"").trim()),A=Et(w.Tipo_Camion_Kg);!I||!ue.includes(A)||(s.kmOfrecidos[`${nt(e,I.id)}|${A}`]=Number(w.KM_Mensual)||0,C++)}),B(e),D(`${C} registros de KM Mensuales actualizados`),Rt(a,e,s)})})}function ee(a,e,s){const m=X(e),n=m.find(t=>t.centroIds.some(u=>["1001","1002","1003"].includes(String(u)))),i=m.find(t=>t.centroIds.some(u=>["1005"].includes(String(u)))),c=!!(n&&i),x=c?[...m.filter(t=>t!==n&&t!==i),{grupo:"__STGO_SB__",nombre:"Santiago + San Bernardo",centroIds:[...n?.centroIds||[],...i?.centroIds||[]],repId:n?.repId}].sort((t,u)=>(t.nombre||"").localeCompare(u.nombre||"","es")):m;let b=lt(e,s);if(re==="regional"?b=b.filter(t=>(t.ruta.tipo||"").toUpperCase()==="COMUNA"&&t.ruta.clasificRuta==="Regional"):re==="interregional"&&(b=b.filter(t=>t.ruta.clasificRuta==="Interregional")),G.size>0){const t=new Set(G);t.has("__STGO_SB__")&&c&&(t.delete("__STGO_SB__"),n&&t.add(n.grupo),i&&t.add(i.grupo)),b=b.filter(u=>t.has(u.ruta.origen_grupo))}c&&(G.size===0||G.has("__STGO_SB__")||G.has(n?.grupo)&&G.has(i?.grupo))&&(b=Ea(b,n.grupo,i.grupo));const $=new Set(b.map(t=>t.ruta.destino||t.ruta.nombre||"").filter(Boolean));if(de&&(b=b.filter(t=>String(t.truckType?.capKg)===de)),je){const t=je.toLowerCase();b=b.filter(u=>(u.ruta.destino||u.ruta.nombre||"").toLowerCase().includes(t))}const C=re!=="interregional",w={};m.forEach(t=>{w[t.grupo]=t.nombre});const I=s.participacionRutas||{},A=new Map;(e.extraCosts||[]).filter(t=>t.activo!==!1).forEach(t=>{const u=`${t.zona_id}__${t.ejes}`,g=A.get(u)||{ida:0,vuelta:0};A.set(u,{ida:g.ida+(Number(t.costo_ida)||0),vuelta:g.vuelta+(Number(t.costo_vuelta)||0)})});function h(t,u){const g=u<=1e4?2:3,l=A.get(`${t.id_zona_transporte}__${g}`);return l?l.ida+l.vuelta:0}const E=["Centro","ID Ruta","Destino","Clasificación","Tipo Camión (Kg)","KM","Peajes","Comb. Ida","Comb. Vuelta","Seguros","Costos Extras","Mantención","Neumáticos","GPS","Rem. Chofer","Var. Chofer","Factor","Costo Vuelta","Costo Total","Costo/KM"],_=C?[...E,"Peso","T. Ponderada"]:E;function o(){return G.size===0?"Todos los centros":G.size===1?x.find(t=>G.has(t.grupo))?.nombre||"1 centro":`${G.size} centros seleccionados`}a.innerHTML=`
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
        ${[["regional","Regional"],["interregional","Interregional"],["todas","Todas"]].map(([t,u])=>`
        <button class="mc-tipo-btn px-md py-xs rounded border text-[12px] font-bold uppercase transition-colors ${re===t?"bg-primary text-white border-primary":"bg-white border-outline-variant text-on-surface hover:bg-surface-container-high"}"
          data-tipo="${t}">${u}</button>`).join("")}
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
              <input type="checkbox" id="mc-c-all" ${G.size===0?"checked":""}>
              <span class="font-body-md text-body-md font-bold">Todos</span>
            </label>
            ${x.map(t=>`
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer">
              <input type="checkbox" class="mc-c-item" value="${L(t.grupo)}" ${G.has(t.grupo)?"checked":""}>
              <span class="font-body-md text-body-md">${L(t.nombre)}</span>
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
            placeholder="Filtrar destino..." value="${L(je)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
          <datalist id="mc-destinos-list">
            ${[...$].sort().map(t=>`<option value="${L(t)}">`).join("")}
          </datalist>
        </div>

        <!-- Limpiar filtros -->
        <button id="mc-reset" class="border border-outline-variant px-md py-sm text-[12px] text-secondary hover:bg-surface-container-high rounded flex items-center gap-xs">
          <span class="material-symbols-outlined text-[16px]">filter_alt_off</span> Limpiar
        </button>
      </div>

      <div class="text-[12px] text-secondary mb-sm">${b.length} fila(s) encontrada(s)</div>

      <!-- Tabla -->
      <div class="bg-surface border border-outline-variant overflow-hidden rounded overflow-x-auto">
        <table class="w-full zebra-table border-collapse text-[12px]">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              ${_.map((t,u)=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase whitespace-nowrap${u>2?" text-right":""}">${t}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-data-mono text-data-mono">
            ${b.length===0?`<tr><td colspan="${_.length}" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>`:b.slice(J*Me,(J+1)*Me).map(t=>{const g=(I[t.ruta.id]||I[t.ruta.codigo]||(t.ruta._allCodigos||[]).reduce((N,M)=>N||I[M],null)||(t.ruta._allIds||[]).reduce((N,M)=>N||I[M],null))?.pct||0,l=Math.round((t.item11_costoKmFinal||0)*g/100),v=t._merged?(w[t.ruta.origen_grupo]||t.ruta.origen_grupo)+"+SB":w[t.ruta.origen_grupo]||t.ruta.origen_grupo,k=(t.item3_soapKm||0)+(t.item4_seguroKm||0),y=t.truckType?.capKg||t.capKg||0,T=y?y.toLocaleString("es-CL"):"—",f=h(t.ruta,y),S=t.ruta.clasificRuta==="Interregional";return`<tr class="border-b border-outline-variant${S?" bg-blue-50/30":""}">
                    <td class="p-md font-bold whitespace-nowrap">${v}</td>
                    <td class="p-md">${t.ruta.codigo}</td>
                    <td class="p-md whitespace-nowrap">${t.ruta.destino||""}</td>
                    <td class="p-md text-right">${t.ruta.clasificRuta||""}</td>
                    <td class="p-md text-right">${T}</td>
                    <td class="p-md text-right">${t.km}</td>
                    <td class="p-md text-right">${V(t.item1_peajes)}</td>
                    <td class="p-md text-right">${V(t.combIda)}</td>
                    <td class="p-md text-right">${V(t.combVuelta)}</td>
                    <td class="p-md text-right">${V(k)}</td>
                    <td class="p-md text-right ${f>0?"text-amber-700 font-bold":""}">${f>0?V(f):"—"}</td>
                    <td class="p-md text-right">${V(t.item5_mantKm)}</td>
                    <td class="p-md text-right">${V(t.item6_neumKm)}</td>
                    <td class="p-md text-right">${V(t.item7_gpsKm)}</td>
                    <td class="p-md text-right">${V(t.item8_choferBaseDiario)}</td>
                    <td class="p-md text-right">${V(t.item9_varChofer)}</td>
                    <td class="p-md text-right font-bold">${(t.factorRuta||1).toFixed(2)}</td>
                    <td class="p-md text-right">${V(t.costoVuelta)}</td>
                    <td class="p-md text-right font-bold">${V(t.item10_costoRutaTotal)}</td>
                    <td class="p-md text-right font-bold text-primary">${V(t.item11_costoKmFinal)}</td>
                    ${C?`
                    <td class="p-md text-right">${S?"—":g.toFixed(2)+"%"}</td>
                    <td class="p-md text-right">${S?"—":V(l)}</td>`:""}
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${ia(b.length,J,Me,"mc-pag-prev","mc-pag-next")}
    </div>
  `,a.querySelectorAll(".mc-tipo-btn").forEach(t=>{t.addEventListener("click",()=>{re=t.dataset.tipo,J=0,ee(a,e,s)})});const r=document.getElementById("mc-centro-btn"),d=document.getElementById("mc-centro-panel");r?.addEventListener("click",t=>{t.stopPropagation(),d.classList.toggle("hidden")}),document.addEventListener("click",()=>d?.classList.add("hidden"),{once:!0}),document.getElementById("mc-c-all")?.addEventListener("change",()=>{G.clear(),a.querySelectorAll(".mc-c-item").forEach(t=>t.checked=!1),J=0,ee(a,e,s)}),a.querySelectorAll(".mc-c-item").forEach(t=>{t.addEventListener("change",()=>{G.clear(),a.querySelectorAll(".mc-c-item:checked").forEach(u=>G.add(u.value)),J=0,ee(a,e,s)})}),document.getElementById("mc-f-capkg")?.addEventListener("change",t=>{de=t.target.value,J=0,ee(a,e,s)}),document.getElementById("mc-f-comuna")?.addEventListener("input",t=>{const u=t.target.selectionStart;je=t.target.value,J=0,ee(a,e,s);const g=document.getElementById("mc-f-comuna");g&&(g.focus(),g.setSelectionRange(u,u))}),document.getElementById("mc-reset")?.addEventListener("click",()=>{G.clear(),de="",je="",J=0,ee(a,e,s)}),document.getElementById("mc-pag-prev")?.addEventListener("click",()=>{J=Math.max(0,J-1),ee(a,e,s)}),document.getElementById("mc-pag-next")?.addEventListener("click",()=>{J=Math.min(Math.ceil(b.length/Me)-1,J+1),ee(a,e,s)}),document.getElementById("mc-actualizar")?.addEventListener("click",async()=>{const t=document.getElementById("mc-actualizar");t&&(t.disabled=!0,t.textContent="Calculando...");try{if(!oe(e).historico?.length){const v=await Ee();v?.length&&(oe(e).historico=v)}const u=De(e);u&&Object.keys(u).length>0&&(s.participacionRutas=u,B(e));const g=G.size===1?[...G][0]:"",l=Ve(e,s,g);D(`Tarifas actualizadas — ${l.size} tipo(s) de camión sincronizado(s)`),ee(a,e,s)}finally{t&&(t.disabled=!1,t.textContent="Actualizar Tarifas")}}),document.getElementById("mc-export")?.addEventListener("click",()=>{const t=[...E,...C?["Peso_Pct","Tarifa_Ponderada"]:[]],u=b.map(g=>{const l=g._merged?(w[g.ruta.origen_grupo]||g.ruta.origen_grupo)+"+SB":w[g.ruta.origen_grupo]||g.ruta.origen_grupo,k=(I[g.ruta.id]||I[g.ruta.codigo]||(g.ruta._allCodigos||[]).reduce((z,q)=>z||I[q],null)||(g.ruta._allIds||[]).reduce((z,q)=>z||I[q],null))?.pct||0,y=Math.round((g.item11_costoKmFinal||0)*k/100),T=(g.item3_soapKm||0)+(g.item4_seguroKm||0),f=g.truckType?.capKg||g.capKg||0,S=h(g.ruta,f),N=g.ruta.clasificRuta==="Interregional",M=[l,g.ruta.codigo,g.ruta.destino||"",g.ruta.clasificRuta||"",f||"",g.km,Math.round(g.item1_peajes),Math.round(g.combIda||0),Math.round(g.combVuelta||0),Math.round(T),Math.round(S),Math.round(g.item5_mantKm),Math.round(g.item6_neumKm),Math.round(g.item7_gpsKm),Math.round(g.item8_choferBaseDiario),Math.round(g.item9_varChofer),(g.factorRuta||1).toFixed(2),Math.round(g.costoVuelta||0),Math.round(g.item10_costoRutaTotal),Math.round(g.item11_costoKmFinal)];return C&&M.push(N?"":k.toFixed(2),N?"":y),M});ke(`motor_costo_${re}_${Date.now()}.csv`,Re(t,u)),D("CSV exportado")})}export{ds as gruposReajuste,us as proponerReajusteCamiones,ps as reajusteCamionesFilas,da as renderTariffTransportView,Ga as setActiveSub};
