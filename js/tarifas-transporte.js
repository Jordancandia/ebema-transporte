import{getDatabase as oa,saveDatabase as J,getCentreName as Ve,getTariffConfig as ra,getClientTariffConfig as ue,truckCapKg as wt,getOrigenGroups as se,getGroupRepId as jt,buildTruckTypes as na,TRUCK_BASE_TYPES as ia,loadHistoricoFlete360 as Le,deleteRow as St}from"./data.js?v=3a43d68663";import{CAP_LIST as Ee,calcularMatrizCostos as At,calcularCostoRuta as It}from"./tarifas-engine.js?v=19ff5ddeca";import{formatCLP as q,parseCSV as rt,showAlert as F,toCSV as Ke,downloadFile as Ue,escapeHtml as P}from"./utils.js";import{supabase as Tt}from"./supabase-client.js?v=fd17fd7d20";import{getField as oe}from"./zonas-transporte.js?v=eae3e68c59";import{renderZcapView as Nt,calcZcapRow as kt}from"./zcap.js?v=fd11cfe8e9";import{capKgRow as me,esBase as Rt,esChico as Fe,esProporcional as Lt,etiquetaMetodo as nt,interpolarComponentes as la,capsEnUso as Mt,enMotor as it,capMotor as qe,tonTxt as ca,CAPS_BASE as da,CAPS_MOTOR as pa}from"./flota.js?v=2f5c0c1b3e";import{can as Pt}from"./permisos.js?v=5a31dec210";import{renderPeajesV2 as lt,setPeajesTab as Ot,renderCombustiblesV2 as ua,renderSegurosV2 as ma,renderCostosExtrasV2 as ba,renderVariablesV2 as fa,renderMotorV2 as ga}from"./tarifas-insumos.js?v=1271a64bed";import{esc as G,fmt as ee,clp as Ce,numIn as Ge,wireNumIns as xa,rerenderKeepFocus as zt,debounce as ha,chainHtml as Dt,wireChain as ct,changesBarHtml as Bt,wireChangesBar as Vt,textoImpacto as va,setParamPill as ya,usuarioSesion as $a}from"./tarifas-ui.js?v=27a979606e";import{confirmar as dt}from"./confirmar.js?v=14b4143bc6";import{cargarVigente as Ea,vigenteCache as pt,onVigente as Ca,asegurarVigente as Kt,wireAvisoCamiones as _a,valorParam as Ut,ultimaActualizacion as Ft,fechaHora as _e,usuarioCorto as qt,estilosVigente as wa,diffCamiones as ja}from"./tarifa-vigente.js?v=ed6a4dab5d";window.addEventListener("db_sync_error",t=>{const e=t.detail||"Error desconocido";typeof F=="function"&&F("Error al guardar en servidor: "+e+". Los cambios están guardados localmente pero podrían perderse al recargar.","error")});let le="peajes";function ms(t){le=t}let bs="",Me="",we="",be=!1,ve=!1,He="",Se="",ye=!1,Ae=!1,fs="",gs="",xs="",ge="regional",X=new Set,$e="",Pe="",te=0,hs="",vs="",ys="",$s="",Es=0,Cs=0;const Ze=50;function Sa(t,e,a,p,n){if(t<=a)return"";const o=Math.ceil(t/a),l=e*a+1,b=Math.min((e+1)*a,t),i=e===0?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer",d=e>=o-1?"disabled opacity-40 cursor-default":"hover:bg-surface-container-high cursor-pointer";return`<div class="flex items-center justify-between mt-sm pt-sm border-t border-outline-variant text-[12px] text-secondary">
    <span>${l.toLocaleString("es-CL")}–${b.toLocaleString("es-CL")} de ${t.toLocaleString("es-CL")} filas</span>
    <div class="flex items-center gap-xs">
      <button id="${p}" class="px-sm py-xs border border-outline-variant rounded ${i}" ${e===0?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_left</span>
      </button>
      <span class="px-sm">Pág. ${e+1} / ${o}</span>
      <button id="${n}" class="px-sm py-xs border border-outline-variant rounded ${d}" ${e>=o-1?"disabled":""}>
        <span class="material-symbols-outlined text-[16px] align-middle">chevron_right</span>
      </button>
    </div>
  </div>`}function Aa(t,e,a){const p=e.split(".");let n=t;for(let o=0;o<p.length-1;o++)(typeof n[p[o]]!="object"||n[p[o]]===null)&&(n[p[o]]={}),n=n[p[o]];n[p[p.length-1]]=a}function _s(t,e,a){const p=e.split(".");let n=t;for(const o of p){if(n==null)return a;n=n[o]}return n===void 0?a:n}const Oe="w-full border border-[#CED4DA] p-xs font-data-mono text-data-mono text-right focus:border-primary focus:ring-0 transition-all bg-white rounded";function W(t,e,a=""){const p=Number(e??0),n=isNaN(p)?"0":p.toLocaleString("es-CL",{maximumFractionDigits:6});return`<input type="text" inputmode="decimal" class="${Oe}" data-path="${t}" data-numeric="1" value="${n}" ${a}>`}function Gt(t,e,a=""){return`<input type="date" class="${Oe} text-left" data-path="${t}" value="${e||""}" ${a}>`}function ws(t,e,a=""){return`<input type="text" class="${Oe} text-left" data-path="${t}" value="${e||""}" ${a}>`}function Ht(t,e,a){return`
    <div class="bg-surface border border-outline-variant overflow-x-auto rounded">
      <table class="w-full zebra-table border-collapse">
        <thead>
          <tr class="bg-surface-container-high text-left border-b border-outline-variant">
            <th class="p-md font-label-caps text-label-caps text-secondary uppercase">Tipo Camión</th>
            ${t.map(p=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${p.nombre}</th>`).join("")}
          </tr>
        </thead>
        <tbody class="font-body-md text-body-md">
          ${Ee.map(p=>`
            <tr class="border-b border-outline-variant">
              <td class="p-md font-bold font-data-mono text-data-mono">${p/1e3}.000 kg</td>
              ${t.map(n=>`<td class="p-sm w-28">${W(e(n.repId,p),a(n.repId,p))}</td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}function ut(t,e){const a=new FileReader;a.onload=p=>e(rt(p.target.result)),a.readAsText(t,"UTF-8")}function Zt(t){let e=Number(String(t).replace(/[^\d.]/g,""));return e?(e<=28&&(e=e*1e3),e):0}const Ia=["peajes","peajes-inter","concesiones"];function Ta(t){const e=oa(),a=ra(e),p=Ia.includes(le),n=["flota","camiones","zcap","peajes","peajes-inter","concesiones","combustibles","seguros","costos-extras","variables","resultados","resultados-inter","variacion","reajuste","contratos","troncales"];if(Kt(e).catch(l=>console.warn("Tarifa vigente:",l.message||l)),n.includes(le)){t.innerHTML='<div id="tt-content"></div>';const l=document.getElementById("tt-content");switch(le){case"flota":Et(l,e,a,"flota");break;case"camiones":Et(l,e,a);break;case"zcap":Nt(l);break;case"variacion":import("./variacion-tarifa.js?v=48e21e780e").then(b=>b.renderVariacionTarifa(l)).catch(b=>{console.error(b),l.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Variación Tarifa: ${P(b.message||String(b))}</div>`});break;case"reajuste":import("./reajuste-tarifa.js?v=c3f11aef36").then(b=>b.renderReajusteTarifa(l)).catch(b=>{console.error(b),l.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Reajuste Polinómico: ${P(b.message||String(b))}</div>`});break;case"contratos":import("./contratos.js?v=c3f11aef36").then(b=>b.renderContratos(l)).catch(b=>{console.error(b),l.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Contratos: ${P(b.message||String(b))}</div>`});break;case"troncales":import("./troncales-transportista.js?v=0e9b103cb1").then(b=>b.renderTroncalesTransportista(l)).catch(b=>{console.error(b),l.innerHTML=`<div class="sv-card" style="padding:32px;color:#b5000b">No se pudo cargar Troncales por Transportista: ${P(b.message||String(b))}</div>`});break;case"peajes":lt(l,e,a);break;case"peajes-inter":Ot("inter"),lt(l,e,a);break;case"concesiones":Ot("conc"),lt(l,e,a);break;case"combustibles":ua(l,e,a);break;case"seguros":ma(l,e,a);break;case"costos-extras":ba(l,e,a);break;case"variables":fa(l,e,a);break;default:ga(l,e,a,{onActualizarPonderados:()=>Fa(e,a)})}if(le==="camiones"||le==="resultados"){const b=le;Ua(e,a).then(i=>{i&&le===b&&t.isConnected&&Ta(t)}).catch(i=>console.warn("Participación automática:",i.message||i))}return}t.innerHTML=`
    <div class="mb-xl">
      <h1 class="font-headline-lg text-headline-lg text-on-surface">Administrador de Tarifas Transporte</h1>
      <p class="font-body-lg text-body-lg text-secondary">Gestione las variables operacionales y monetarias que alimentan el motor de costos (ZCAP) por ruta y tipo de camión.</p>
    </div>

    ${p?`
    <div class="flex gap-sm mb-lg border-b border-outline-variant pb-sm overflow-x-auto" id="tt-subtabs">
      ${mt("peajes","toll","Peajes Regionales")}
      ${mt("peajes-inter","alt_route","Peajes Interregionales")}
      ${mt("concesiones","account_balance","Administrador de Concesiones")}
    </div>`:""}

    <div id="tt-content"></div>
  `,p&&document.querySelectorAll(".tt-subtab").forEach(l=>{l.addEventListener("click",()=>{le=l.dataset.sub,o()})}),o();function o(){document.querySelectorAll(".tt-subtab").forEach(b=>{b.className=b.dataset.sub===le?"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-primary text-white cursor-pointer whitespace-nowrap":"tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary hover:text-primary cursor-pointer whitespace-nowrap"});const l=document.getElementById("tt-content");switch(le){case"peajes":La(l,e,a);break;case"peajes-inter":Te(l,e,a);break;case"concesiones":Ra(l,e,a);break;case"camiones":Et(l,e,a);break;case"combustibles":Ct(l,e,a);break;case"seguros":ta(l,e,a);break;case"costos-extras":Jt(l,e,a);break;case"participacion":Qa(l,e,a);break;case"variables":aa(l,e,a);break;case"resultados":ge="regional",te=0,de(l,e,a);break;case"resultados-inter":ge="interregional",te=0,de(l,e,a);break;case"zcap":Nt(l);break}l._hasChangeListener||(l._hasChangeListener=!0,l.addEventListener("change",b=>{const i=b.target.dataset.path;if(!i)return;if(b.target.dataset.handled==="1"){delete b.target.dataset.handled;return}let d=b.target.value;b.target.type==="number"?d=d===""?0:Number(d):b.target.dataset.numeric&&(d=d===""?0:Number(String(d).replace(/\./g,"").replace(",",".")),isNaN(d)&&(d=0)),Aa(a,i,d),J(e)}))}}const Na=["BARCAZA","TRAVESÍA","ACARREO","PEAJE ESPECIAL","PERNOCTE","ESCOLTA","DESCARRILAMIENTO","FLETE ESPECIAL"],ka={2:"2 Ejes (3, 5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"};function Jt(t,e,a){const p=se(e),n=(e.routes||[]).filter(c=>c.activo);e.extraCosts=e.extraCosts||[];const o=new Map((e.transportZones||[]).map(c=>[c.zona,c]));let l=window._ceFiltroCentro||"",b=window._ceFiltroBuscar||"",i=window._ceFiltroEjes||"";function d(c){let f=n.filter(u=>u.id_zona_transporte);if(c){const u=p.find($=>$.grupo===c),g=u?u.centroIds:[];f=f.filter($=>g.includes($.origenId)||$.origen_grupo===c)}const s=new Set;return f.filter(u=>s.has(u.id_zona_transporte)?!1:(s.add(u.id_zona_transporte),!0)).map(u=>{const g=o.get(u.id_zona_transporte);return{id:u.id_zona_transporte,label:g&&(g.denominacion||g.comuna)||u.id_zona_transporte}}).sort((u,g)=>u.label.localeCompare(g.label))}function C(c){const f=o.get(c);return f&&(f.denominacion||f.comuna)||c}function T(){let c=e.extraCosts.filter(f=>f.activo!==!1);if(l){const f=new Set(d(l).map(s=>s.id));c=c.filter(s=>f.has(s.zona_id))}if(i&&(c=c.filter(f=>Number(f.ejes)===Number(i))),b){const f=b.toLowerCase();c=c.filter(s=>C(s.zona_id).toLowerCase().includes(f)||s.zona_id?.toLowerCase().includes(f))}return c}function j(){window._ceFiltroCentro=l,window._ceFiltroBuscar=b,window._ceFiltroEjes=i,Jt(t,e,a)}const N=T(),A=e.extraCosts.filter(c=>c.activo!==!1).length,M=[...new Set(e.extraCosts.filter(c=>c.activo!==!1).map(c=>c.zona_id))].length,O=N.reduce((c,f)=>c+(Number(f.costo_ida)||0)+(Number(f.costo_vuelta)||0),0),B=p.map(c=>({id:c.grupo,nombre:c.nombre}));t.innerHTML=`
    <datalist id="ce-items-list">
      ${Na.map(c=>`<option value="${P(c)}">`).join("")}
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${M}</p>
        </div>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Total Visible (Ida + Vuelta)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-primary">${q(O)}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="ce-f-centro" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${B.map(c=>`<option value="${P(c.id)}" ${c.id===l?"selected":""}>${P(c.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">BUSCAR ZONA</label>
          <input id="ce-f-buscar" type="text" placeholder="Nombre o código de zona…" value="${P(b)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">TIPO CAMIÓN</label>
          <select id="ce-f-ejes" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="2" ${i==="2"?"selected":""}>2 Ejes (3, 5 y 10 Ton)</option>
            <option value="3" ${i==="3"?"selected":""}>3 Ejes (15 y 28 Ton)</option>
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
            ${N.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay costos extras registrados. Usa "Agregar Ítem" para crear uno.</td></tr>':N.map(c=>{const f=(Number(c.costo_ida)||0)+(Number(c.costo_vuelta)||0),s=C(c.zona_id);return`<tr class="border-b border-outline-variant">
                    <td class="p-md font-data-mono text-data-mono text-secondary">${P(c.zona_id||"—")}</td>
                    <td class="p-md font-bold">${P(s)}</td>
                    <td class="p-md">${ka[c.ejes]||c.ejes}</td>
                    <td class="p-md">
                      <span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[11px]">
                        ${P(c.item||"—")}
                      </span>
                    </td>
                    <td class="p-md text-right font-data-mono text-data-mono">${q(c.costo_ida)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono">${q(c.costo_vuelta)}</td>
                    <td class="p-md text-right font-data-mono text-data-mono font-bold">${q(f)}</td>
                    <td class="p-md text-center flex items-center justify-center gap-sm">
                      <button class="ce-editar text-secondary hover:text-primary" data-ce-id="${P(c.id)}" title="Editar">
                        <span class="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button class="ce-eliminar text-secondary hover:text-red-600" data-ce-id="${P(c.id)}" title="Eliminar">
                        <span class="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,t.querySelector("#ce-f-centro")?.addEventListener("change",c=>{l=c.target.value,j()}),t.querySelector("#ce-f-ejes")?.addEventListener("change",c=>{i=c.target.value,j()}),t.querySelector("#ce-f-buscar")?.addEventListener("input",c=>{const f=c.target.selectionStart;b=c.target.value,j();const s=t.querySelector("#ce-f-buscar");s&&(s.focus(),s.setSelectionRange(f,f))}),t.querySelector("#ce-agregar")?.addEventListener("click",()=>r(null)),t.querySelectorAll(".ce-editar").forEach(c=>{c.addEventListener("click",()=>{const f=e.extraCosts.find(s=>s.id===c.dataset.ceId);f&&r(f)})}),t.querySelectorAll(".ce-eliminar").forEach(c=>{c.addEventListener("click",async()=>{if(!await dt("¿Eliminar este ítem de costo extra?"))return;const f=c.dataset.ceId;e.extraCosts=e.extraCosts.filter(s=>s.id!==f),J(e,{syncOnly:["extraCosts"]}),St("extraCosts",f).catch(s=>console.error("Error al borrar costo extra en Supabase:",s.message||s)),j()})});function r(c){const f=!c,s=d(""),u=document.createElement("div");u.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",u.innerHTML=`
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
              ${s.map(g=>`<option value="${P(g.id)}" ${c&&c.zona_id===g.id?"selected":""}>${P(g.id)} — ${P(g.label)}</option>`).join("")}
            </select>
            <p class="text-[11px] text-secondary mt-xs">El costo se aplicará a <b>todas las rutas</b> que tengan asignada esta zona.</p>
          </div>
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO DE CAMIÓN</label>
            <select id="ce-m-ejes" class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md bg-white">
              <option value="2" ${!c||Number(c.ejes)===2?"selected":""}>2 Ejes — 3, 5 y 10 Ton</option>
              <option value="3" ${c&&Number(c.ejes)===3?"selected":""}>3 Ejes — 15 Ton y 28 Ton</option>
            </select>
          </div>
          <div>
            <label class="font-label-caps text-label-caps text-secondary block mb-xs">ÍTEM DE COSTO</label>
            <input id="ce-m-item" list="ce-items-list" type="text" placeholder="Ej: BARCAZA, TRAVESÍA…"
              value="${P(c?c.item:"")}"
              class="w-full border border-[#CED4DA] p-sm font-body-md text-body-md">
            <p class="text-[11px] text-secondary mt-xs">Puedes escribir cualquier etiqueta o elegir una sugerida.</p>
          </div>
          <div class="grid grid-cols-2 gap-md">
            <div>
              <label class="font-label-caps text-label-caps text-secondary block mb-xs">COSTO IDA (CLP)</label>
              <input id="ce-m-ida" type="number" min="0" step="1000"
                value="${c&&c.costo_ida||0}"
                class="w-full border border-[#CED4DA] p-sm font-data-mono text-data-mono">
            </div>
            <div>
              <label class="font-label-caps text-label-caps text-secondary block mb-xs">COSTO VUELTA (CLP)</label>
              <input id="ce-m-vuelta" type="number" min="0" step="1000"
                value="${c&&c.costo_vuelta||0}"
                class="w-full border border-[#CED4DA] p-sm font-data-mono text-data-mono">
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-sm mt-lg">
          <button id="ce-m-cancel" class="px-md py-sm rounded border border-outline text-secondary font-bold text-[12px] uppercase">Cancelar</button>
          <button id="ce-m-save" class="px-md py-sm rounded bg-primary text-white font-bold text-[12px] uppercase">Guardar</button>
        </div>
      </div>
    `,document.body.appendChild(u),u.querySelector("#ce-m-cancel").addEventListener("click",()=>u.remove()),u.querySelector("#ce-m-save").addEventListener("click",()=>{const g=u.querySelector("#ce-m-zona").value.trim(),$=Number(u.querySelector("#ce-m-ejes").value),R=u.querySelector("#ce-m-item").value.trim().toUpperCase(),m=Number(u.querySelector("#ce-m-ida").value)||0,x=Number(u.querySelector("#ce-m-vuelta").value)||0;if(!g){alert("Selecciona una zona de transporte.");return}if(!R){alert("Ingresa un ítem de costo (ej: BARCAZA).");return}const y=new Date().toISOString();f?e.extraCosts.push({id:`ce_${g}_${$}_${Date.now()}`,zona_id:g,ejes:$,item:R,costo_ida:m,costo_vuelta:x,activo:!0,created_at:y,updated_at:y}):Object.assign(c,{zona_id:g,ejes:$,item:R,costo_ida:m,costo_vuelta:x,updated_at:y}),J(e),u.remove(),j()})}}function mt(t,e,a){return`<button class="tt-subtab flex items-center gap-xs px-md py-sm rounded-lg font-bold text-[12px] uppercase tracking-wide bg-surface-container-high text-secondary cursor-pointer whitespace-nowrap" data-sub="${t}">
    <span class="material-symbols-outlined text-[16px]">${e}</span> ${a}
  </button>`}const bt={2:"2 Ejes (3, 5 y 10 Ton)",3:"3 Ejes (15 y 28 Ton)"},Ie=500;function Je(t,e,a){return(t.routeTolls||[]).find(p=>p.route_id===e&&Number(p.ejes)===a)}function Qe(t,e,a,p){return`<input type="number" step="any" class="${Oe}" data-toll-route="${t}" data-toll-ejes="${e}" data-toll-field="${a}" value="${p??0}">`}const ft=[{nombre:"COPSA",ruta:"Ruta 5 Norte",tramo:"Los Vilos – La Serena",region:"Coquimbo",tipo:"Autopista",activa:!0},{nombre:"COVICORVI",ruta:"Ruta 5 Norte",tramo:"La Serena – Vallenar",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Nuevo Camino",ruta:"Ruta 5 Norte",tramo:"Vallenar – Caldera",region:"Atacama",tipo:"Autopista",activa:!0},{nombre:"Autopista del Itata",ruta:"Ruta 5 Sur",tramo:"Talca – Chillán",region:"Maule / Ñuble",tipo:"Autopista",activa:!0},{nombre:"Ruta del Maipo",ruta:"Ruta 5 Sur",tramo:"Chillán – Collipulli",region:"Ñuble / La Araucanía",tipo:"Autopista",activa:!0},{nombre:"COVISUR",ruta:"Ruta 5 Sur",tramo:"Collipulli – Temuco",region:"La Araucanía",tipo:"Autopista",activa:!0},{nombre:"Ruta de la Araucanía",ruta:"Ruta 5 Sur",tramo:"Temuco – Río Bueno",region:"La Araucanía / Los Ríos",tipo:"Autopista",activa:!0},{nombre:"Ruta de los Ríos",ruta:"Ruta 5 Sur",tramo:"Río Bueno – Puerto Montt",region:"Los Ríos / Los Lagos",tipo:"Autopista",activa:!0},{nombre:"Autopista Central",ruta:"Ruta 5 / Norte-Sur",tramo:"Autopista Urbana Norte-Sur",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Costanera Norte",ruta:"Ruta 78",tramo:"Costanera Norte expreso",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Vespucio Norte Express",ruta:"Américo Vespucio Norte",tramo:"Avenida Las Rejas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Américo Vespucio Sur Express",ruta:"Américo Vespucio Sur",tramo:"Lo Ovalle – Príncipe de Gales",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Autopista Vespucio Oriente",ruta:"Américo Vespucio Oriente",tramo:"Las Vizcachas – El Salto",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Túnel San Cristóbal",ruta:"Ruta Sin Número",tramo:"Providencia – Recoleta",region:"Región Metropolitana",tipo:"Túnel",activa:!0},{nombre:"Acceso Nororiente",ruta:"Ruta G-21",tramo:"Príncipe de Gales – Av. El Golf",region:"Región Metropolitana",tipo:"Urbana TAG",activa:!0},{nombre:"Rutas del Pacífico",ruta:"Ruta 68",tramo:"Santiago – Valparaíso / Viña",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Litoral Central",ruta:"Ruta 68",tramo:"Casablanca – Larapinta",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Autopista Los Libertadores",ruta:"Ruta 57 CH",tramo:"Santiago – Los Andes",region:"Valparaíso",tipo:"Autopista",activa:!0},{nombre:"Túnel El Melón",ruta:"Ruta 60 CH",tramo:"Nogales – Calera (Túnel)",region:"Valparaíso",tipo:"Túnel",activa:!0},{nombre:"Autopista del Sol",ruta:"Ruta 78",tramo:"Santiago – San Antonio",region:"Región Metropolitana",tipo:"Autopista",activa:!0},{nombre:"Variante Melipilla",ruta:"Ruta 78",tramo:"Santiago – Melipilla",region:"Región Metropolitana",tipo:"Autopista",activa:!0}];function Ra(t,e,a){a.concesionesVariacion=a.concesionesVariacion||{};const p=[...new Set(ft.map(C=>C.region))];let n="",o="",l="",b={};function i(C){return new Set((a.peajes||[]).filter(T=>T.concesionaria===C).map(T=>T.rutaId)).size}function d(){let C=ft.filter(A=>{if(n&&A.region!==n||o&&A.tipo!==o)return!1;if(l){const M=l.toLowerCase();if(!A.nombre.toLowerCase().includes(M)&&!A.tramo.toLowerCase().includes(M)&&!A.ruta.toLowerCase().includes(M))return!1}return!0});const T=[...new Set(ft.map(A=>A.tipo))],j=A=>A==="Urbana TAG"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">TAG</span>':A==="Túnel"?'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">TÚNEL</span>':'<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">AUTOPISTA</span>',N=Object.keys(a.concesionesVariacion).some(A=>a.concesionesVariacion[A]);t.innerHTML=`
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
              ${p.map(A=>`<option value="${P(A)}" ${n===A?"selected":""}>${P(A)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">TIPO</label>
            <select id="con-f-tipo" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-40">
              <option value="">Todos</option>
              ${T.map(A=>`<option value="${P(A)}" ${o===A?"selected":""}>${P(A)}</option>`).join("")}
            </select>
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">BUSCAR</label>
            <input id="con-f-buscar" type="text" placeholder="Nombre, ruta o tramo..."
              value="${P(l)}"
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
              ${C.length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>':C.map((A,M)=>{const O=a.concesionesVariacion[A.nombre]??"",B=i(A.nombre),r=O!==""&&Number(O)!==0;return`
                  <tr class="border-b border-outline-variant ${M%2===0?"":"bg-surface-container-lowest"}">
                    <td class="p-md font-bold text-on-surface">${P(A.nombre)}</td>
                    <td class="p-md font-data-mono text-data-mono text-secondary">${P(A.ruta)}</td>
                    <td class="p-md">${P(A.tramo)}</td>
                    <td class="p-md text-secondary">${P(A.region)}</td>
                    <td class="p-md">${j(A.tipo)}</td>
                    <td class="p-md text-right">
                      ${B>0?`<span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-container-high text-secondary">${B}</span>`:'<span class="text-secondary">—</span>'}
                    </td>
                    <td class="p-md text-center">
                      <div class="flex items-center justify-center gap-xs">
                        <input
                          type="number" step="0.1" min="0" max="100"
                          placeholder="0.0"
                          value="${P(String(O))}"
                          data-nombre="${P(A.nombre)}"
                          class="con-var-input border border-[#CED4DA] p-xs font-data-mono text-data-mono bg-white w-20 text-right ${r?"border-amber-400 bg-amber-50":""}">
                        <span class="text-secondary font-bold">%</span>
                        ${r?`<span class="inline-flex px-1 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700">+${Number(O).toFixed(1)}%</span>`:""}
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
    `,t.querySelector("#con-f-region")?.addEventListener("change",A=>{n=A.target.value,d()}),t.querySelector("#con-f-tipo")?.addEventListener("change",A=>{o=A.target.value,d()}),t.querySelector("#con-f-buscar")?.addEventListener("input",A=>{const M=A.target.selectionStart;l=A.target.value,d();const O=t.querySelector("#con-f-buscar");O&&(O.focus(),O.setSelectionRange(M,M))}),t.querySelectorAll(".con-var-input").forEach(A=>{A.addEventListener("change",M=>{b[M.target.dataset.nombre]=M.target.value===""?null:Number(M.target.value)})}),t.querySelector("#con-guardar")?.addEventListener("click",()=>{t.querySelectorAll(".con-var-input").forEach(A=>{b[A.dataset.nombre]=A.value===""?null:Number(A.value)}),Object.entries(b).forEach(([A,M])=>{M===null||M===0?delete a.concesionesVariacion[A]:a.concesionesVariacion[A]=M}),b={},J(e),F("✓ Variaciones de concesiones guardadas"),d()})}d()}function La(t,e,a){xe(t,e,a)}function xe(t,e,a){const p=(e.routes||[]).filter(r=>r.activo&&r.clasificRuta==="Regional"&&(r.tipo||"").toUpperCase()==="COMUNA"),n=se(e),o=n.map(r=>({id:r.grupo,nombre:r.nombre})),l=new Map((e.transportZones||[]).map(r=>[r.zona,r])),b=we?(()=>{const r=n.find(c=>c.grupo===we);return r?p.filter(c=>c.origen_grupo?c.origen_grupo===r.grupo:r.centroIds.includes(c.origenId)):p})():p,i=[...new Map(b.map(r=>{const c=l.get(r.id_zona_transporte);return c?{id:c.zona,label:c.denominacion||c.zona}:null}).filter(Boolean).map(r=>[r.id,r])).values()].sort((r,c)=>r.label.localeCompare(c.label));let d=[];if(p.forEach(r=>{[2,3].forEach(c=>{d.push({ruta:r,ejes:c,toll:Je(e,r.id,c)})})}),Me&&(d=d.filter(r=>r.ruta.id_zona_transporte===Me)),we){const r=n.find(c=>c.grupo===we);r&&(d=d.filter(c=>c.ruta.origen_grupo?c.ruta.origen_grupo===r.grupo:r.centroIds.includes(c.ruta.origenId)))}const C=d,T=[...new Set(C.map(r=>r.ruta.id))],j=C.filter(r=>!r.toll||!r.toll.calculado_en).length,N=C.filter(r=>r.toll&&r.toll.needs_review).length,A=T.length,M=C.length;ve?d=d.filter(r=>r.toll&&r.toll.needs_review):be&&(d=d.filter(r=>!r.toll||!r.toll.calculado_en));const O=d.length,B=d.slice(0,Ie);t.innerHTML=`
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
        <button id="pj-kpi-todas" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${!be&&!ve?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Rutas Registradas</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${A}</p>
        </button>
        <div class="bg-surface-container-low p-md rounded">
          <p class="font-label-caps text-label-caps text-secondary">Combinaciones (Ruta × Tipo Camión)</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${M}</p>
        </div>
        <button id="pj-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${be?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${j}</p>
        </button>
        <button id="pj-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ve?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${N>0?"text-primary":"text-on-surface"}">${N}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pj-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${i.map(r=>`<option value="${P(r.id)}" ${r.id===Me?"selected":""}>${P(r.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pj-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${o.map(r=>`<option value="${P(r.id)}" ${r.id===we?"selected":""}>${P(r.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary flex items-center gap-xs cursor-pointer">
            <input type="checkbox" id="pj-f-pend" ${be?"checked":""}> SOLO PENDIENTES / REVISIÓN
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
            ${B.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas que coincidan con los filtros.</td></tr>':B.map(({ruta:r,ejes:c,toll:f})=>{const s=n.find(x=>x.grupo===r.origen_grupo)||n.find(x=>x.centroIds.includes(r.origenId)),u=s?s.nombre:Ve(e,r.origenId)||"",g=r.km!=null?r.km.toFixed(1)+" KM":"—";let $;return!f||!f.calculado_en?$='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':f.notFound||f.not_found?$='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':f.needs_review?$='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':$='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${f&&(f.notFound||f.not_found)?"border-b border-outline-variant bg-amber-50":f&&f.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${P(r.codigo||"")}</td>
                  <td class="p-md">${P(u)}</td>
                  <td class="p-md">${P(r.destino||"")}</td>
                  <td class="p-md">${bt[c]}</td>
                  <td class="p-md w-32">
                    ${Qe(r.id,c,"peaje_ida",f?f.peaje_ida:0)}
                    ${f&&(f.mainline_ida||f.ramp_ida||f.electronic_ida)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${f.mainline_ida?`<span title="Troncal">T:${q(f.mainline_ida)}</span> `:""}${f.ramp_ida?`<span title="Lateral">L:${q(f.ramp_ida)}</span> `:""}${f.electronic_ida?`<span title="TAG">E:${q(f.electronic_ida)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md w-32">
                    ${Qe(r.id,c,"peaje_vuelta",f?f.peaje_vuelta:0)}
                    ${f&&(f.mainline_vuelta||f.ramp_vuelta||f.electronic_vuelta)?`<div class="text-[10px] text-secondary mt-1 leading-tight">
                      ${f.mainline_vuelta?`<span title="Troncal">T:${q(f.mainline_vuelta)}</span> `:""}${f.ramp_vuelta?`<span title="Lateral">L:${q(f.ramp_vuelta)}</span> `:""}${f.electronic_vuelta?`<span title="TAG">E:${q(f.electronic_vuelta)}</span>`:""}
                    </div>`:""}
                  </td>
                  <td class="p-md text-right font-data-mono text-data-mono">${g}</td>
                  <td class="p-md text-center">${$}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${O>Ie?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${Ie} de ${O} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,t.querySelectorAll("[data-toll-route]").forEach(r=>{r.addEventListener("change",c=>{const f=c.target.dataset.tollRoute,s=Number(c.target.dataset.tollEjes),u=c.target.dataset.tollField,g=c.target.value===""?0:Number(c.target.value);let $=Je(e,f,s);$||($={id:`tj_${f}_${s}`,route_id:f,ejes:s,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push($)),$[u]=g,$.needs_review=!1,$.updated_at=new Date().toISOString(),J(e)})}),document.getElementById("pj-f-comuna").addEventListener("change",r=>{Me=r.target.value,xe(t,e,a)}),document.getElementById("pj-f-origen").addEventListener("change",r=>{we=r.target.value,xe(t,e,a)}),document.getElementById("pj-f-pend").addEventListener("change",r=>{be=r.target.checked,xe(t,e,a)}),document.getElementById("pj-kpi-todas").addEventListener("click",()=>{be=!1,ve=!1,Me="",we="",xe(t,e,a)}),document.getElementById("pj-kpi-pendientes").addEventListener("click",()=>{be=!be,be&&(ve=!1),xe(t,e,a)}),document.getElementById("pj-kpi-revision").addEventListener("click",()=>{ve=!ve,ve&&(be=!1),xe(t,e,a)}),document.getElementById("pj-export").addEventListener("click",()=>Pa(e,d))}function Te(t,e,a){const p=(e.routes||[]).filter(r=>r.activo&&r.clasificRuta==="Interregional"&&(r.tipo||"").toUpperCase()==="COMUNA"),n=se(e),o=n.map(r=>({id:r.grupo,nombre:r.nombre})),l=new Map((e.transportZones||[]).map(r=>[r.zona,r])),b=Se?(()=>{const r=n.find(c=>c.grupo===Se);return r?p.filter(c=>c.origen_grupo?c.origen_grupo===r.grupo:r.centroIds.includes(c.origenId)):p})():p,i=[...new Map(b.map(r=>{const c=l.get(r.id_zona_transporte);return c?{id:c.zona,label:c.denominacion||c.zona}:null}).filter(Boolean).map(r=>[r.id,r])).values()].sort((r,c)=>r.label.localeCompare(c.label));let d=[];if(p.forEach(r=>{[2,3].forEach(c=>{d.push({ruta:r,ejes:c,toll:Je(e,r.id,c)})})}),He&&(d=d.filter(r=>r.ruta.id_zona_transporte===He)),Se){const r=n.find(c=>c.grupo===Se);r&&(d=d.filter(c=>c.ruta.origen_grupo?c.ruta.origen_grupo===r.grupo:r.centroIds.includes(c.ruta.origenId)))}const C=d,T=[...new Set(C.map(r=>r.ruta.id))],j=C.filter(r=>!r.toll||!r.toll.calculado_en).length,N=C.filter(r=>r.toll&&r.toll.needs_review).length,A=T.length,M=C.length;Ae?d=d.filter(r=>r.toll&&r.toll.needs_review):ye&&(d=d.filter(r=>!r.toll||!r.toll.calculado_en));const O=d.length,B=d.slice(0,Ie);t.innerHTML=`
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
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${M}</p>
        </div>
        <button id="pji-kpi-pendientes" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${ye?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Sin Calcular</p>
          <p class="font-headline-sm text-headline-sm font-bold text-on-surface">${j}</p>
        </button>
        <button id="pji-kpi-revision" class="bg-surface-container-low p-md rounded text-left hover:bg-secondary-container transition-colors ${Ae?"ring-2 ring-primary":""}">
          <p class="font-label-caps text-label-caps text-secondary">Para Revisión</p>
          <p class="font-headline-sm text-headline-sm font-bold ${N>0?"text-primary":"text-on-surface"}">${N}</p>
        </button>
      </div>

      <div class="flex flex-wrap gap-sm items-end mb-md">
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">COMUNA</label>
          <select id="pji-f-comuna" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
            <option value="">Todas</option>
            ${i.map(r=>`<option value="${P(r.id)}" ${r.id===He?"selected":""}>${P(r.label)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary block">CENTRO ORIGEN</label>
          <select id="pji-f-origen" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-48">
            <option value="">Todos</option>
            ${o.map(r=>`<option value="${P(r.id)}" ${r.id===Se?"selected":""}>${P(r.nombre)}</option>`).join("")}
          </select>
        </div>
        <div class="space-y-xs">
          <label class="font-label-caps text-label-caps text-secondary flex items-center gap-xs cursor-pointer">
            <input type="checkbox" id="pji-f-pend" ${ye?"checked":""}> SOLO PENDIENTES / REVISIÓN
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
            ${B.length===0?'<tr><td colspan="8" class="p-md text-center text-secondary">No hay rutas interregionales que coincidan con los filtros.</td></tr>':B.map(({ruta:r,ejes:c,toll:f})=>{const s=n.find(x=>x.grupo===r.origen_grupo)||n.find(x=>x.centroIds.includes(r.origenId)),u=s?s.nombre:Ve(e,r.origenId)||"",g=r.km!=null?r.km.toFixed(1)+" KM":"—";let $;return!f||!f.calculado_en?$='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN CALCULAR</span>':f.notFound||f.not_found?$='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 font-label-caps text-[10px]" title="Destino no encontrado — ajustar coordenadas de la ruta"><span class="material-symbols-outlined text-[14px]">location_off</span> REVISIÓN</span>':f.needs_review?$='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">error</span> ERROR</span>':$='<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">PEAJE CALCULADO</span>',`<tr class="${f&&(f.notFound||f.not_found)?"border-b border-outline-variant bg-amber-50":f&&f.needs_review?"border-b border-outline-variant bg-red-50":"border-b border-outline-variant"}">
                  <td class="p-md font-bold">${P(r.codigo||"")}</td>
                  <td class="p-md">${P(u)}</td>
                  <td class="p-md">${P(r.destino||"")}</td>
                  <td class="p-md">${bt[c]}</td>
                  <td class="p-md w-32">${Qe(r.id,c,"peaje_ida",f?f.peaje_ida:0)}</td>
                  <td class="p-md w-32">${Qe(r.id,c,"peaje_vuelta",f?f.peaje_vuelta:0)}</td>
                  <td class="p-md text-right font-data-mono text-data-mono">${g}</td>
                  <td class="p-md text-center">${$}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${O>Ie?`<p class="text-[11px] text-secondary mt-sm">Mostrando ${Ie} de ${O} resultados. Use los filtros para acotar la búsqueda.</p>`:""}
    </div>
  `,t.querySelectorAll("[data-toll-route]").forEach(r=>{r.addEventListener("change",c=>{const f=c.target.dataset.tollRoute,s=Number(c.target.dataset.tollEjes),u=c.target.dataset.tollField,g=c.target.value===""?0:Number(c.target.value);let $=Je(e,f,s);if($||($={id:`tj_${f}_${s}`,route_id:f,ejes:s,peaje_ida:0,peaje_vuelta:0,needs_review:!1,calculado_en:new Date().toISOString()},e.routeTolls=e.routeTolls||[],e.routeTolls.push($)),$[u]=g,u==="peaje_ida"){$.peaje_vuelta=g;const R=t.querySelector(`[data-toll-route="${f}"][data-toll-ejes="${s}"][data-toll-field="peaje_vuelta"]`);R&&(R.value=g)}$.needs_review=!1,$.updated_at=new Date().toISOString(),J(e)})}),document.getElementById("pji-f-comuna").addEventListener("change",r=>{He=r.target.value,Te(t,e,a)}),document.getElementById("pji-f-origen").addEventListener("change",r=>{Se=r.target.value,Te(t,e,a)}),document.getElementById("pji-f-pend").addEventListener("change",r=>{ye=r.target.checked,Te(t,e,a)}),document.getElementById("pji-kpi-pendientes").addEventListener("click",()=>{ye=!ye,ye&&(Ae=!1),Te(t,e,a)}),document.getElementById("pji-kpi-revision").addEventListener("click",()=>{Ae=!Ae,Ae&&(ye=!1),Te(t,e,a)})}const Ma={2:["3T","5T","10T"],3:["15T","28T"]};function Pa(t,e){const a=se(t),p=["RUTA","ORIGEN","DESTINO","TIPO_CAMION","PEAJE_IDA","PEAJE_VUELTA"],n=[];for(const{ruta:o,ejes:l,toll:b}of e){const i=a.find(j=>j.grupo===o.origen_grupo)||a.find(j=>j.centroIds.includes(o.origenId)),d=i?i.nombre:Ve(t,o.origenId)||"",C=b?Math.round(b.peaje_ida||0):0,T=b?Math.round(b.peaje_vuelta||0):0;for(const j of Ma[l]||[bt[l]])n.push([o.codigo,d,o.destino||"",j,C,T])}Ue(`peajes_rutas_${Date.now()}.csv`,Ke(p,n)),F("Archivo CSV de peajes exportado")}function js(t){const e=t.routeTolls||[];if(e.length===0){F("No hay datos en cache de API para exportar.","info");return}const a=["ROUTE_ID","EJES","PEAJE_IDA","PEAJE_VUELTA","KM_IDA","KM_VUELTA","NEEDS_REVIEW","CALCULADO_EN"],p=e.map(n=>[n.route_id,n.ejes,Math.round(n.peaje_ida||0),Math.round(n.peaje_vuelta||0),n.km_ida!=null?n.km_ida:"",n.km_vuelta!=null?n.km_vuelta:"",n.needs_review?1:0,n.calculado_en||""]);Ue(`route_tolls_cache_${Date.now()}.csv`,Ke(a,p)),F(`Cache API exportado: ${p.length} registros.`)}function Ss(t,e){const a=new FileReader;a.onload=function(p){try{const n=new TextDecoder("utf-8").decode(p.target.result),o=rt(n);if(o.length===0){F("El archivo CSV está vacío.","error");return}e.routeTolls=e.routeTolls||[];let l=0;o.forEach(b=>{const i=(oe(b,"route_id","ROUTE_ID")||"").trim(),d=Number(oe(b,"ejes","EJES"));if(!i||!d)return;let C=e.routeTolls.find(N=>N.route_id===i&&Number(N.ejes)===d);C||(C={id:`tj_${i}_${d}`,route_id:i,ejes:d,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(C)),C.peaje_ida=Number(oe(b,"peaje_ida","PEAJE_IDA"))||0,C.peaje_vuelta=Number(oe(b,"peaje_vuelta","PEAJE_VUELTA"))||0;const T=Number(oe(b,"km_ida","KM_IDA")),j=Number(oe(b,"km_vuelta","KM_VUELTA"));isNaN(T)||(C.km_ida=T),isNaN(j)||(C.km_vuelta=j),C.needs_review=Number(oe(b,"needs_review","NEEDS_REVIEW"))===1,C.calculado_en=oe(b,"calculado_en","CALCULADO_EN")||new Date().toISOString(),C.updated_at=new Date().toISOString(),l++}),J(e,{syncOnly:["routeTolls"]}),F(`Cache API importado: ${l} registros actualizados/insertados.`)}catch(n){F("Error al importar cache: "+(n.message||n),"error")}},a.readAsArrayBuffer(t)}function Qt(t){return new Promise(e=>setTimeout(e,t))}async function Xt(t,e,a,p){const{data:n,error:o}=await Tt.functions.invoke("google-distance",{body:{originLat:t,originLng:e,destLat:a,destLng:p}});if(o)throw o;if(n&&n.error)throw new Error(n.error);return n}function Oa(t,e,a,p,n){t.routeTolls=t.routeTolls||[];let o=t.routeTolls.find(b=>b.route_id===e&&Number(b.ejes)===a);o||(o={id:`tj_${e}_${a}`,route_id:e,ejes:a,peaje_ida:0,peaje_vuelta:0,needs_review:!1},t.routeTolls.push(o));const l=new Date().toISOString();return o.peaje_ida=Math.round(p||0),o.peaje_vuelta=Math.round(n||0),o.needs_review=!1,o.calculado_en=l,o.updated_at=l,o}function za(t,e,a){const p=(t.transportZones||[]).find(d=>d.zona===a),n=t.routes||[],o=n.filter(d=>d.activo&&d.origenId===e&&d.id_zona_transporte===a);let l=[];if(p&&p.comuna){const d=(t.transportZones||[]).filter(C=>C.tipo==="Sector"&&C.comuna===p.comuna&&C.zona!==a).map(C=>C.zona);d.length&&(l=n.filter(C=>C.activo&&C.origenId===e&&d.includes(C.id_zona_transporte)))}const b=[...o,...l],i=new Set;return b.filter(d=>i.has(d.id)?!1:(i.add(d.id),!0))}function Da(t){const e=(oe(t,"id_centro_origen","centro_origen","id_centro","centro")||"").toString().trim(),a=(oe(t,"id_zona_transporte","zona_transporte","id_zona","zona")||"").toString().trim(),p=Number((oe(t,"eje","ejes")||"").toString().trim()),n=Number(oe(t,"peaje_ida","valor_peaje_ida","peajeida"))||0,o=Number(oe(t,"peaje_vuelta","valor_peaje_vuelta","peajevuelta"))||0;return{centroId:e,zonaId:a,ejes:p,peajeIda:n,peajeVuelta:o}}function Ba(t){const e=["id_centro_origen","centro_origen","id_zona_transporte","comuna","eje","peaje_ida","peaje_vuelta"],a=new Map;(t.routes||[]).filter(n=>n.activo&&n.origenId&&n.id_zona_transporte).forEach(n=>{const o=(t.transportZones||[]).find(b=>b.zona===n.id_zona_transporte);if(o&&o.tipo==="Sector")return;const l=`${n.origenId}__${n.id_zona_transporte}`;a.has(l)||a.set(l,{centroId:n.origenId,zonaId:n.id_zona_transporte,comuna:n.comuna||(o?o.comuna:"")||""})});const p=[];a.forEach(n=>{[2,3].forEach(o=>{p.push([n.centroId,Ve(t,n.centroId)||"",n.zonaId,n.comuna,o,0,0])})}),Ue(`plantilla_peajes_por_comuna_${Date.now()}.csv`,Ke(e,p)),F("Plantilla de carga masiva de peajes por comuna descargada")}function As(t,e,a){const p=document.createElement("div");p.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-md",p.innerHTML=`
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
    </div>`,document.body.appendChild(p);let n=[];p.querySelector("#pjc-cancel").addEventListener("click",()=>p.remove()),p.querySelector("#pjc-plantilla").addEventListener("click",()=>Ba(e));function o(){const l=n.filter(d=>!d.error),b=l.reduce((d,C)=>d+C.rutas.length,0);p.querySelector("#pjc-preview").innerHTML=`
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
            ${n.map(d=>`<tr class="${d.error?"bg-red-50":""}">
              <td class="p-sm">${P(d.centroNombre)}</td>
              <td class="p-sm">${P(d.zonaNombre)} <span class="text-secondary">(${P(d.zonaId)})</span></td>
              <td class="p-sm text-center">${d.ejes||"—"}</td>
              <td class="p-sm text-right">${q(d.peajeIda)}</td>
              <td class="p-sm text-right">${q(d.peajeVuelta)}</td>
              <td class="p-sm text-center">${d.error?"—":d.rutas.length}</td>
              <td class="p-sm">${d.error?`<span class="text-red-700">${P(d.error)}</span>`:'<span class="text-green-700">OK</span>'}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="text-[11px] text-secondary mt-sm">${l.length} de ${n.length} fila(s) válida(s) · ${b} registro(s) (ruta × eje) serán actualizados.</p>
    `;const i=p.querySelector("#pjc-importar");l.length>0?(i.disabled=!1,i.classList.remove("opacity-50","cursor-not-allowed")):(i.disabled=!0,i.classList.add("opacity-50","cursor-not-allowed"))}p.querySelector("#pjc-file").addEventListener("change",l=>{const b=l.target.files[0];if(!b)return;const i=new FileReader;i.onload=d=>{const C=d.target.result;let T=new TextDecoder("utf-8").decode(C);T.includes("�")&&(T=new TextDecoder("windows-1252").decode(C)),n=rt(T).map(N=>{const{centroId:A,zonaId:M,ejes:O,peajeIda:B,peajeVuelta:r}=Da(N),c=(e.logisticsCentres||[]).find(g=>g.id===A),f=(e.transportZones||[]).find(g=>g.zona===M);let s="";!A||!c?s="Centro origen no encontrado":!M||!f?s="Zona de transporte no encontrada":O!==2&&O!==3&&(s="Eje inválido (debe ser 2 o 3)");const u=s?[]:za(e,A,M);return!s&&u.length===0&&(s="Sin rutas activas para este centro y comuna"),{centroId:A,zonaId:M,ejes:O,peajeIda:B,peajeVuelta:r,rutas:u,error:s,centroNombre:c?c.nombre:A||"—",zonaNombre:f?f.comuna||f.denominacion||M:M||"—"}}),o()},i.readAsArrayBuffer(b)}),p.querySelector("#pjc-importar").addEventListener("click",()=>{const l=n.filter(i=>!i.error);if(l.length===0)return;let b=0;l.forEach(i=>{i.rutas.forEach(d=>{Oa(e,d.id,i.ejes,i.peajeIda,i.peajeVuelta),b++})}),J(e,{syncOnly:["routeTolls"]}),p.remove(),F(`Carga masiva de peajes por comuna aplicada: ${b} registro(s) actualizado(s) en ${l.length} fila(s).`),xe(t,e,a)})}function Va(t){const e=document.createElement("div");return e.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center",e.innerHTML=`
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
    </div>`,document.body.appendChild(e),{cancelBtn:e.querySelector("#ptj-cancel"),update(a,p,n){e.querySelector("#ptj-status").textContent=n,e.querySelector("#ptj-count").textContent=`${a} / ${p}`,e.querySelector("#ptj-bar").style.width=`${p>0?Math.round(a/p*100):0}%`},close(){e.remove()}}}async function Is(t,e,a,p){if(!p||p.length===0){F("No hay rutas para calcular KM","error");return}const n=p.filter(j=>!(e.routeTolls||[]).find(A=>A.route_id===j.id&&A.km_ida!=null)),o=n.filter(j=>j.lat!=null&&j.lon!=null),l=n.length-o.length,b=p.length-n.length;if(o.length===0){const j=b===p.length?"Todas las rutas seleccionadas ya tienen KM calculado (cache).":"No hay rutas con coordenadas para calcular KM.";F(j,"info");return}const i=b>0?`
${b} ruta(s) ya tienen KM y serán omitidas (cache).`:"",d=l>0?`
${l} ruta(s) sin coordenadas serán omitidas.`:"";if(!await dt(`Se calcularán KMs (vía Google Distance Matrix) para ${o.length} ruta(s).${i}${d}

¿Continuar?`))return;const C=Va(o.length);let T=!1;C.cancelBtn.addEventListener("click",()=>{T=!0}),e.routeTolls=e.routeTolls||[];for(let j=0;j<o.length&&!T;j++){const N=o[j],M=(N.origen_grupo?(e.logisticsCentres||[]).find(O=>O.origen_grupo===N.origen_grupo&&O.lat!=null):null)||(e.logisticsCentres||[]).find(O=>O.id===N.origenId);if(C.update(j,o.length,`${N.codigo} — ${N.destino||""}`),!M||M.lat==null||M.lon==null){console.warn("Centro sin coordenadas para KM:",M?.id,M?.nombre);continue}try{const O=await Xt(M.lat,M.lon,N.lat,N.lon);await Qt(300);const B=await Xt(N.lat,N.lon,M.lat,M.lon);await Qt(300),[2,3].forEach(r=>{let c=e.routeTolls.find(f=>f.route_id===N.id&&Number(f.ejes)===r);c||(c={id:`tj_${N.id}_${r}`,route_id:N.id,ejes:r,peaje_ida:0,peaje_vuelta:0,needs_review:!1},e.routeTolls.push(c)),c.km_ida=O?O.distanceKm:null,c.km_vuelta=B?B.distanceKm:null,c.updated_at=new Date().toISOString()})}catch(O){console.error("Error calculando KM para",N.codigo,O)}(j+1)%10===0&&J(e,{syncOnly:["routeTolls"]})}C.update(o.length,o.length,T?"Cancelado":"Finalizado"),J(e,{syncOnly:["routeTolls"]}),C.close(),F(T?"Cálculo de KM cancelado (avance guardado)":"Cálculo de KM finalizado"),xe(t,e,a)}function gt(t,e,a){const p=e.routes;t.innerHTML=`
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
            ${p.map(n=>`<option value="${n.id}">${n.codigo} — ${n.destino}</option>`).join("")}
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
          ${(a.peajes||[]).length===0?'<tr><td colspan="7" class="p-md text-center text-secondary">No hay peajes registrados.</td></tr>':a.peajes.map(n=>{const o=p.find(l=>l.id===n.rutaId);return`<tr class="border-b border-outline-variant">
                <td class="p-md">${o?`${o.codigo} — ${o.destino}`:"(ruta eliminada)"}</td>
                <td class="p-md font-data-mono text-data-mono">${n.ejes}</td>
                <td class="p-md">${n.concesionaria}</td>
                <td class="p-md">${n.plazaPeaje}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${q(n.valorPeaje)}</td>
                <td class="p-md text-right font-data-mono text-data-mono">${q(n.valorPeaje)}</td>
                <td class="p-md text-center">
                  <button class="pj-del text-secondary hover:text-primary" data-id="${n.id}" title="Eliminar">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>
  `,document.getElementById("pj-form").addEventListener("submit",n=>{n.preventDefault(),a.peajes=a.peajes||[],a.peajes.push({id:"pj"+Date.now(),rutaId:document.getElementById("pj-ruta").value,ejes:Number(document.getElementById("pj-ejes").value),concesionaria:document.getElementById("pj-conc").value.trim(),plazaPeaje:document.getElementById("pj-plaza").value.trim(),valorPeaje:Number(document.getElementById("pj-valor").value)||0}),J(e),F("Peaje agregado correctamente"),gt(t,e,a)}),document.querySelectorAll(".pj-del").forEach(n=>{n.addEventListener("click",()=>{a.peajes=a.peajes.filter(o=>o.id!==n.dataset.id),J(e),gt(t,e,a)})}),document.getElementById("pj-csv").addEventListener("change",n=>{const o=n.target.files[0];o&&ut(o,l=>{let b=0;a.peajes=a.peajes||[],l.forEach(i=>{const d=(i.Id_Ruta||"").trim(),C=e.routes.find(T=>T.codigo.toLowerCase()===d.toLowerCase()||T.id===d);C&&(a.peajes.push({id:"pj"+Date.now()+Math.random().toString(16).slice(2),rutaId:C.id,ejes:Number(i.Ejes)||2,concesionaria:i.Concesionaria||"",plazaPeaje:i.Plaza_Peaje||"",valorPeaje:Number(i.Valor_Peaje)||0}),b++)}),J(e),F(`${b} peajes cargados desde CSV`),gt(t,e,a)})})}function Ts(t,e,a){return`<input type="number" step="any" class="${Oe}" data-truck-id="${t}" data-truck-field="${e}" value="${a??0}">`}function Ka(t,e,a){const p=new Set([e,a]),n=t.filter(d=>p.has(d.ruta?.origen_grupo)),o=t.filter(d=>!p.has(d.ruta?.origen_grupo)),l=["km","item1_peajes","combIda","combVuelta","item3_soapKm","item4_seguroKm","item5_mantKm","item6_neumKm","item7_gpsKm","item8_choferBaseDiario","item9_varChofer","costoVuelta","item10_costoRutaTotal","item11_costoKmFinal","factorRuta"],b=new Map;n.forEach(d=>{const C=`${d.ruta.id_zona_transporte||d.ruta.destino||d.ruta.codigo}__${d.capKg||""}`;b.has(C)||b.set(C,[]),b.get(C).push(d)});const i=[...b.values()].map(d=>{if(d.length===1)return d[0];const C=d[0],T=N=>d.reduce((A,M)=>A+(Number(M[N])||0),0)/d.length,j={...C};return l.forEach(N=>{j[N]=T(N)}),j.ruta={...C.ruta,origen_grupo:e,codigo:d.map(N=>N.ruta.codigo).join("/"),destino:C.ruta.destino,_allCodigos:d.map(N=>N.ruta.codigo),_allIds:d.map(N=>N.ruta.id).filter(Boolean)},j._merged=!0,j});return[...o,...i]}function Xe(t){const e=ue(t).historico||[];if(!e.length)return null;const a=(t.routes||[]).filter(T=>T.activo),p=se(t),n=["1001","1002","1003"],o=["1005"],l=p.find(T=>T.centroIds.some(j=>n.includes(String(j)))),b=p.find(T=>T.centroIds.some(j=>o.includes(String(j)))),i=!1,d=new Map;a.forEach(T=>{T.id&&d.set(String(T.id).toUpperCase(),T),T.codigo&&d.set(String(T.codigo).toUpperCase(),T)});const C={};return p.forEach(T=>{if(i&&b&&T.grupo===b.grupo)return;const j=i&&l&&T.grupo===l.grupo?[l,b]:[T],N=new Set(j.map(u=>u.grupo)),A=new Set(j.flatMap(u=>(u.centroIds||[]).map(String))),M=a.filter(u=>(u.tipo||"").toLowerCase()!=="comuna"||u.clasificRuta!=="Regional"?!1:u.origen_grupo?N.has(u.origen_grupo):A.has(String(u.origenId))),O=new Set;M.forEach(u=>{u.id&&O.add(String(u.id).toUpperCase()),u.codigo&&O.add(String(u.codigo).toUpperCase())});const B=new Map((t.transportZones||[]).map(u=>[u.zona,u])),r=new Map;M.forEach(u=>{const g=(u.comuna||u.destino||"").trim().toLowerCase();g&&!r.has(g)&&r.set(g,u.id_zona_transporte||(u.destino||"").trim().toUpperCase())});const c=new Map;if(e.forEach(u=>{const g=String(u.idRuta).toUpperCase();let $=d.get(g),R;if($&&O.has(g))R=$.id_zona_transporte||($.destino||"").trim().toUpperCase()||u.idRuta;else if($&&($.tipo||"").toLowerCase()==="sector"){const y=(B.get($.id_zona_transporte)?.comuna||"").trim().toLowerCase(),I=y?r.get(y):null;if(!I)return;R=I,$=M.find(_=>(_.id_zona_transporte||(_.destino||"").trim().toUpperCase())===I)||$}else return;c.has(R)||c.set(R,{ton:0,rutas:new Map});const m=c.get(R);m.ton+=u.ton,m.rutas.has($.id)||m.rutas.set($.id,$)}),i&&j.length>1){const u=new Map;for(const[g,$]of c.entries()){const R=([...$.rutas.values()][0]?.destino||"").trim().toUpperCase();R&&(u.has(R)||u.set(R,[]),u.get(R).push(g))}for(const g of u.values()){if(g.length<=1)continue;const $=g[0],R=c.get($);for(const m of g.slice(1)){const x=c.get(m);R.ton+=x.ton,x.rutas.forEach((y,I)=>{R.rutas.has(I)||R.rutas.set(I,y)}),c.delete(m)}}}let f=0,s=0;for(const u of c.values()){const g=[...u.rutas.values()][0];["ISLA","EXTREMA"].includes((g?.caracteristica||"").toUpperCase())?s+=u.ton:f+=u.ton}for(const u of c.values()){const g=[...u.rutas.values()][0],R=["ISLA","EXTREMA"].includes((g?.caracteristica||"").toUpperCase())?s:f,m=R>0?Math.round(u.ton/R*1e4)/100:0,x={pct:m,peso:m/100};u.rutas.forEach(y=>{y.id&&(C[y.id]=x),y.codigo&&(C[y.codigo]=x)})}}),C}async function Ua(t,e){const a=ue(t);if(!a.historico?.length){const i=await Le();i?.length&&(a.historico=i)}const p=Xe(t);if(!p||!Object.keys(p).length)return!1;const n=e.participacionRutas||{},o=Object.keys(p),l=Object.keys(n);return o.length===l.length&&o.every(i=>n[i]&&Math.abs(Number(n[i].pct)-p[i].pct)<.005)?!1:(e.participacionRutas=p,Pt("editar")&&J(t,{syncOnly:["tariffConfig"]}),We(t,e,""),!0)}async function Fa(t,e){if(!ue(t).historico?.length){const n=await Le();n?.length&&(ue(t).historico=n)}const a=Xe(t);a&&Object.keys(a).length>0&&(e.participacionRutas=a,J(t,{syncOnly:["tariffConfig"]}));const p=We(t,e,"");F(`Ponderados actualizados — ${p.size} tipo(s) de camión`)}let xt={};function We(t,e,a=""){const p=se(t),n=a?p.filter(r=>r.grupo===a):p,o=At(t,e),l=e.participacionRutas||{},b=Object.keys(l).length>0?l:Xe(t)||{},i=new Set;let d=!1;const C=["SANTIAGO","SAN BERNARDO"],T=p.find(r=>r.grupo==="SANTIAGO"),j=p.find(r=>r.grupo==="SAN BERNARDO");function N(r){const c=r.filter(g=>(g.ruta.caracteristica||"NORMAL").toUpperCase()==="NORMAL"),f=r.filter(g=>(g.ruta.caracteristica||"NORMAL").toUpperCase()!=="NORMAL");function s(g){let $=0;const R=g.reduce((m,x)=>{const y=b[x.ruta.id]||b[x.ruta.codigo]||(x.ruta._allCodigos||[]).reduce((_,D)=>_||b[D],null)||(x.ruta._allIds||[]).reduce((_,D)=>_||b[D],null),I=Number(y?.pct)||0;return $+=I,m+(x.item11_costoKmFinal||0)*I},0);return $>0?R/$:0}function u(g){return g.length?g.reduce(($,R)=>$+(R.item11_costoKmFinal||0),0)/g.length:0}return{pondNorm:Math.round(s(c))||Math.round(u(c)),promNorm:Math.round(u(c)),pondEsp:Math.round(s(f))||Math.round(u(f)),promEsp:Math.round(u(f)),hasEsp:f.length>0,hasItems:r.length>0}}const A=r=>(r.ruta.tipo||"").toUpperCase()==="COMUNA"&&r.ruta.clasificRuta==="Regional",M=(r,c)=>o.filter(f=>f.ruta.origen_grupo===r&&f.capKg===c&&A(f)),O=r=>{const c=r.filter(f=>Number(f)>0);return c.length?Math.round(c.reduce((f,s)=>f+s,0)/c.length):0};xt={};const B=new Set(n.map(r=>r.grupo==="SAN BERNARDO"&&T?"SANTIAGO":r.grupo));return p.filter(r=>B.has(r.grupo)).forEach(r=>{if(r.grupo==="SAN BERNARDO"&&T)return;const c=r.grupo==="SANTIAGO"&&!!j;(t.truckTypes||[]).filter(s=>s.Id_centro===r.repId).forEach(s=>{const u=qe(s),g=[{grupo:r.grupo,items:M(r.grupo,u)}];c&&g.push({grupo:j.grupo,items:M(j.grupo,u)});const $=g.filter(y=>y.items.length>0);if(!$.length)return;i.add(s.id);const R=$.map(y=>({grupo:y.grupo,...N(y.items)})),m=R.filter(y=>y.hasEsp),x={pondNorm:O(R.map(y=>y.pondNorm)),promNorm:O(R.map(y=>y.promNorm)),pondEsp:O(m.map(y=>y.pondEsp)),promEsp:O(m.map(y=>y.promEsp)),hasEsp:m.length>0};c&&(xt[s.id]=Object.fromEntries(R.map(y=>[y.grupo,{norm:y.pondNorm,esp:y.hasEsp?y.pondEsp:0}]))),s.ratePerKmPond!==x.pondNorm&&(s.ratePerKmPond=x.pondNorm,d=!0),s.ratePerKmProm!==x.promNorm&&(s.ratePerKmProm=x.promNorm,d=!0),s.ratePerKm!==x.pondNorm&&(s.ratePerKm=x.pondNorm,d=!0),x.hasEsp&&(s.ratePerKmExtrPond!==x.pondEsp&&(s.ratePerKmExtrPond=x.pondEsp,d=!0),s.ratePerKmExtrProm!==x.promEsp&&(s.ratePerKmExtrProm=x.promEsp,d=!0),s.ratePerKmExtrema!==x.pondEsp&&(s.ratePerKmExtrema=x.pondEsp,d=!0)),(s.rateAjustNorm===void 0||s.rateAjustNorm===null)&&(s.rateAjustNorm=x.pondNorm,d=!0),x.hasEsp&&(s.rateAjustEsp===void 0||s.rateAjustEsp===null)&&(s.rateAjustEsp=x.pondEsp,d=!0)})}),d&&J(t,{syncOnly:["truckTypes"]}),i}const h={centro:"all",draft:{},guardando:!1,refrescado:!1,reajuste:null,nuevos:[],quitar:new Set},Ye=["activo","uso_despacho","uso_retiro","consolidado","express"],et=(t,e)=>e==="consolidado"&&Fe(t)?t.consolidado===!0:t[e]!==!1,ht=(t,e)=>(t.truckTypes||[]).find(a=>a.id===e)||h.nuevos.find(a=>a.id===e),vt=t=>at(t).length+h.nuevos.length+h.quitar.size,qa=["Kmbase","baseKM","baseRate","rateAjustNorm","rateAjustEsp"],yt=["entregas_incluidas","costo_entrega_adicional"];function tt(t,e,a){if(yt.includes(e)){const p=t[e],n=a==null||a==="",o=p==null||p==="";return n||o?n&&o:Number(a)===Number(p)}return Number(a)===Number(ce(t,e))}const $t=t=>["ISLA","EXTREMA"].includes(String(t.caracteristica||"").toUpperCase());function fe(t,e){const a=h.draft[t.id];return a&&e in a?a[e]:Ye.includes(e)?et(t,e)?1:0:e==="rateAjustNorm"?t.rateAjustNorm??t.ratePerKmPond??0:e==="rateAjustEsp"?t.rateAjustEsp??t.ratePerKmExtrPond??0:Number(t[e])||0}function ce(t,e){return Ye.includes(e)?et(t,e)?1:0:e==="rateAjustNorm"?t.rateAjustNorm??t.ratePerKmPond??0:e==="rateAjustEsp"?t.rateAjustEsp??t.ratePerKmExtrPond??0:Number(t[e])||0}const ze=(t,e)=>[...t.truckTypes||[],...h.nuevos].filter(a=>a.Id_centro===e),De=t=>!h.quitar.has(t.id)&&Number(fe(t,"activo"))===1,Ne=(t,e)=>ze(t,e).filter(De).sort((a,p)=>me(a)-me(p));function at(t){const e=[];return Object.entries(h.draft).forEach(([a,p])=>{const n=ht(t,a);!n||h.quitar.has(a)||Object.entries(p).forEach(([o,l])=>{tt(n,o,l)||e.push({t:n,c:o,v:l})})}),e}function Ns(t){return Be(t)}function Ga(t,e,a=null){const p=[];return Be(t).forEach(n=>{a&&!a.has(n.grupo)||(t.truckTypes||[]).filter(o=>o.Id_centro===n.repId).sort((o,l)=>wt(o.type)-wt(l.type)).forEach(o=>{["baseKM"].forEach(l=>{const b=Number(ce(o,l))||0;b>0&&p.push({grupo:n.grupo,nombreTabla:n.nombreTabla,t:o,campo:l,actual:b,nuevo:Math.round(b*e)})})})}),p}function ks(t,e,a){e.forEach(p=>{p.nuevo!==Number(ce(p.t,p.campo))&&((h.draft[p.t.id]=h.draft[p.t.id]||{})[p.campo]=p.nuevo)}),h.centro="all",h.refrescado=!1,h.reajuste={...a,propuesto_at:new Date().toISOString()}}function Be(t){const e=se(t),a=e.find(n=>n.grupo==="SANTIAGO"),p=e.find(n=>n.grupo==="SAN BERNARDO");return e.filter(n=>!(a&&p&&n.grupo==="SAN BERNARDO")).map(n=>({...n,gruposCalc:n.grupo==="SANTIAGO"&&p?["SANTIAGO","SAN BERNARDO"]:[n.grupo],nombreTabla:n.grupo==="SANTIAGO"&&p?"Santiago + San Bernardo":n.nombre,ids:n.grupo==="SANTIAGO"&&p?[...n.centroIds,...p.centroIds]:n.centroIds}))}function st(t,e,a){const p=new Set(e.variables?.troncalesRoutes||[]);return(t.routes||[]).filter(n=>n.activo&&n.clasificRuta==="Regional"&&!p.has(n.codigo)&&a.includes(n.origen_grupo))}function Wt(t,e,a,p){const n=e.participacionRutas||{};let o=0,l=0,b=0,i=0;return st(t,e,[a]).filter(d=>(d.tipo||"").toUpperCase()==="COMUNA"&&Number(d.km)>0&&!$t(d)).forEach(d=>{const C=It(t,e,d,p).item11_costoKmFinal||0,T=Number((n[d.id]||n[d.codigo])?.pct)||0;o+=C*T,l+=T,b+=C,i++}),Math.round(l>0?o/l:i?b/i:0)}function Yt(t,e){if(!at(t).length)return"";const p=new Set(e.variables?.troncalesRoutes||[]),n={},o={},l=Object.create(t);return l.truckTypes=(t.truckTypes||[]).map(b=>{if(!h.draft[b.id])return b;const i={...b};return qa.forEach(d=>{d in h.draft[b.id]&&(i[d]=h.draft[b.id][d])}),i}),Be(t).forEach(b=>{const i=(t.truckTypes||[]).filter(C=>C.Id_centro===b.repId);if(!i.some(C=>h.draft[C.id]))return;const d=st(t,e,b.gruposCalc);i.filter(C=>C.activo!==!1).forEach(C=>{const T=l.truckTypes.find(j=>j.id===C.id);d.forEach(j=>{const N=j.codigo+"||"+C.type;n[N]=kt(t,e,j,C,p),o[N]=kt(l,e,j,T,p)})})}),va(n,o,"ZCAP regionales")}function Ha(t,e,a,p=new Map){let n=0;return Be(t).forEach(o=>{if(a?!a.has(o.grupo):h.centro!=="all"&&h.centro!==o.grupo)return;const l=st(t,e,o.gruposCalc).filter(i=>(i.tipo||"").toUpperCase()==="COMUNA"&&Number(i.km)>0);if(!l.length)return;const b=Mt(t,o.repId,Ne(t,o.repId));(t.truckTypes||[]).filter(i=>i.Id_centro===o.repId).forEach(i=>{const d=qe(i);if(!d||!it(i)||!b.has(d))return;const C=fe(i,"Kmbase"),T=fe(i,"baseRate"),N=(p.has(i.id)?p.get(i.id):Number(fe(i,"baseKM"))||0)+T,A=l.map(s=>({x:Math.max(0,Number(s.km)-C),y:It(t,e,s,d).zcap||0,e:$t(s)})).filter(s=>s.y>0&&s.x>0),M=s=>{const u=s.reduce((g,$)=>g+$.x*$.x,0);return u>0?s.reduce((g,$)=>g+$.x*($.y-N),0)/u:0},O=A.filter(s=>!s.e),B=A.filter(s=>s.e);if(!O.length)return;const r=M(O);if(!(r>0)||!isFinite(r))return;let c=B.length?M(B):0;B.length&&!(c>0)&&(c=r);const f={rateAjustNorm:Math.round(r)};B.length&&(f.rateAjustEsp=Math.round(c)),Object.entries(f).forEach(([s,u])=>{Number(u)!==Number(ce(i,s))?((h.draft[i.id]=h.draft[i.id]||{})[s]=u,n++):h.draft[i.id]&&delete h.draft[i.id][s]})})}),n}function Et(t,e,a,p="tarifas"){const n=We(e,a),o=Pt("editar"),l=Be(e);ya(a),wa();const b=Ca(()=>{if(!t.isConnected){b();return}zt(t,i)});if(pt()===void 0&&Ea().catch(m=>console.warn("Tarifa vigente:",m.message||m)),!document.getElementById("tc-flag-css")){const m=document.createElement("style");m.id="tc-flag-css",m.textContent=".tc-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 0 4px}.tc-step{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid #e3e5e8;border-radius:8px;background:#fff;font-size:12.5px;color:#5c5f61}.tc-step b{display:block;color:#1b1c1d;font-size:13px}.tc-step small{display:block;line-height:1.35}.tc-step-n{flex:0 0 26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:700;background:#eef0f2;color:#5c5f61}.tc-step-n .material-symbols-outlined{font-size:17px}.tc-step.is-ok .tc-step-n{background:#dcfce7;color:#15803d}.tc-step.is-on{border-color:#f59e0b;background:#fffbeb}.tc-step.is-on .tc-step-n{background:#f59e0b;color:#fff}.tt-prop-op{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:none;background:none;padding:8px 10px;border-radius:6px;cursor:pointer;color:inherit;font:inherit}.tt-prop-op:hover{background:#f3f4f6}.tt-prop-op b{display:block;font-size:13px}.tt-prop-op small{display:block;font-size:11.5px;color:#5c5f61}@media(max-width:900px){.tc-flow{grid-template-columns:1fr 1fr}}.tc-flags{display:flex;gap:4px;flex-wrap:nowrap}.tc-flag{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:2px 6px;border-radius:10px;background:#eef0f2;color:#5c5f61;cursor:pointer;white-space:nowrap}.tc-flag.is-on{background:#dbeafe;color:#1e3a8a}.tc-flag input{margin:0;width:12px;height:12px}",document.head.appendChild(m)}function i(){if(p==="flota"){$();return}const m=at(e),x=h.centro==="all"?l:l.filter(y=>y.grupo===h.centro);t.innerHTML=`<div class="sv-view">
      ${Bt(vt(e),Yt(e,a),h.guardando)}
      ${d()}
      ${h.reajuste&&m.length?`<div class="vt-note is-info"><span class="material-symbols-outlined">percent</span><span>Propuesta: costo base con <b>reajuste por índices ${h.reajuste.reajuste>=0?"+":""}${ee(h.reajuste.reajuste*100,2)}%</b> (factor ${ee(h.reajuste.factor,4)} · ${G(h.reajuste.base)} → ${G(h.reajuste.corte)}) en ${G((h.reajuste.grupos||[]).join(", "))}. Revisa el impacto y guarda para aplicarla; al guardar queda en el historial del reajuste.</span></div>`:""}
      <div class="sv-vhead">
        <div style="min-width:0"><h1 class="sv-h1">Tarifas por Camión</h1>
          <div class="sv-desc">Flota y tarifas km por centro. Definen el costo (ZCAP) de las rutas regionales.</div></div>
        <div class="sv-actions">${o?`<button class="sv-btn-p" data-chip id="tt-proponer" title="Costo base reajustado por índices + tarifa km desde el Motor de Costos. Queda como cambio sin guardar">
          <span class="material-symbols-outlined">auto_fix_high</span>Proponer valores</button>`:""}</div>
      </div>
      ${Dt("transporte","camiones")}
      <div class="sv-filters"><div class="sv-frow"><span class="sv-flbl">Centro origen</span>
        <button class="sv-chip ${h.centro==="all"?"is-on":""}" data-chip data-tccentro="all">Todos</button>
        ${l.map(y=>`<button class="sv-chip ${h.centro===y.grupo?"is-on":""}" data-chip data-tccentro="${G(y.grupo)}">${G(y.nombreTabla)}</button>`).join("")}
      </div></div>
      ${x.map(y=>C(y)).join("")}
    </div>`,j()}function d(){const m=pt(),x=vt(e),y=m&&m.data&&m.data.truckTypes||[],I=new Map(y.map(L=>[L.id,L])),_=m?ja(e,m).length+(e.truckTypes||[]).filter(L=>!I.has(L.id)).length+y.filter(L=>!(e.truckTypes||[]).some(V=>V.id===L.id)).length+(e.truckTypes||[]).filter(L=>I.has(L.id)&&Ye.some(V=>et(L,V)!==et(I.get(L.id),V))).length:0,D=x?2:_?3:0,U=Ft(e),H=(L,V,v,S="")=>{const E=D===0||L<D?"ok":L===D||D===3&&L===4?"on":"";return`<div class="tc-step ${E?"is-"+E:""}"><span class="tc-step-n">${E==="ok"?'<span class="material-symbols-outlined">check</span>':L}</span>
        <div style="min-width:0"><b>${V}</b><small>${v}</small>${S}</div></div>`};return`<div class="tc-flow">
      ${H(1,"Editar","Flota, valores o «Proponer valores»")}
      ${H(2,"Guardar cambios",x?`${ee(x)} ${x===1?"cambio pendiente":"cambios pendientes"} en la barra amarilla`:U.at?`Último guardado ${_e(U.at)} · ${G(qt(U.by))}`:"Sin cambios pendientes")}
      ${H(3,"Cargar a SAP",_?"Descarga la carga SAP desde Tarifas Clientes · $/Kg":"Sin tarifas nuevas por cargar",_?'<button class="sv-btn" data-chip data-chain-go="tarifas-clientes|zfmp" style="margin-top:6px"><span class="material-symbols-outlined">upload_file</span>Ir a carga SAP</button>':"")}
      ${H(4,"Fijar vigentes",m?_?`Después de cargar en SAP · ${ee(_)} ${_===1?"diferencia":"diferencias"} con la vigente del ${_e(m.fijada_at,!1)}`:`Vigente desde ${_e(m.fijada_at)}`:"Sin tarifa vigente registrada",_&&o&&!x?'<button class="sv-btn-p" data-chip data-vt-fijar style="margin-top:6px"><span class="material-symbols-outlined">verified</span>Fijar como vigentes</button>':"")}
    </div>`}function C(m){const x=st(e,a,m.gruposCalc),y=x.some($t),I=x.map(w=>Number(w.km)||0).filter(w=>w>0),_=Mt(e,m.repId,Ne(e,m.repId)),D=ze(e,m.repId).filter(w=>!De(w)&&!h.quitar.has(w.id)&&!(it(w)&&_.has(qe(w)))),U=ze(e,m.repId).filter(w=>!D.includes(w)).sort((w,z)=>me(w)-me(z)),H=(w,z)=>{const Z=xt[w.id];if(!Z||m.gruposCalc.length<2)return"";const ae=Z.SANTIAGO?.[z],Q=Z["SAN BERNARDO"]?.[z];return`<div class="sv-sub" style="font-size:10.5px;color:#5c5f61">Stgo ${ae>0?Ce(ae):"—"} · SB ${Q>0?Ce(Q):"—"}</div>`},L=pt(),V=w=>L&&L.data?(L.data.truckTypes||[]).find(z=>z.id===w):null,v=(w,z,Z)=>{if(!L)return"";const ae=V(w.id);if(!ae)return'<div class="vt-was">nuevo vs vigente</div>';const Q=Ut(ae,z);return Q===Ut(w,z)?"":`<div class="vt-was" title="Tarifa vigente del ${_e(L.fijada_at)}">vigente ${Z==="km"?ee(Q)+" km":Ce(Q)}</div>`},S={truckTypes:ze(e,m.repId).map(w=>{const z={...w};return["Kmbase","baseKM","baseRate","rateAjustNorm","rateAjustEsp"].forEach(Z=>{h.draft[w.id]&&Z in h.draft[w.id]&&(z[Z]=h.draft[w.id][Z])}),z})},E=w=>la(S,w)?.comp||{},k=(w,z,Z,ae)=>{const Q=fe(w,z);if(Lt(w)){const he=E(w)[z]||0,je=Number(Q)>0;return Ge(`${w.id}|${z}`,je?Q:"",{changed:Number(Q)!==Number(ce(w,z)),unit:Z,w:ae,disabled:!o,placeholder:ee(he),label:`${w.type} ${z}`})+(je?`<div class="vt-was" title="Valor propio; vacío = proporcional">proporcional ${Z==="km"?ee(he)+" km":Ce(he)}</div>`:"")}return Ge(`${w.id}|${z}`,Q,{changed:Number(Q)!==Number(ce(w,z)),unit:Z,w:ae,disabled:!o,label:`${w.type} ${z}`})+v(w,z,Z)},K=(w,z)=>{const Z=h.draft[w.id];return Z&&z in Z?Z[z]:w[z]},Y=(w,z,Z,ae)=>{const Q=K(w,z);return Ge(`${w.id}|${z}`,Q==null||Q===""?"":Q,{changed:!tt(w,z,Q),unit:Z,w:ae,disabled:!o,placeholder:"—",label:`${w.type} ${z}`})},pe=w=>{const z=K(w,"entregas_incluidas");return Ge(`${w.id}|adic_desde`,z==null||z===""?"":Number(z)+1,{changed:!tt(w,"entregas_incluidas",z),unit:"N°",w:"84px",disabled:!o,placeholder:"—",label:`${w.type} entrega adicional desde N°`})},ne=(w,z,Z,ae,Q=!1)=>{const he=Number(fe(w,z))===1,je=Number(fe(w,z))!==Number(ce(w,z));return`<label class="tc-flag ${he?"is-on":""}" style="${je?"outline:2px solid #f59e0b":""}" title="${G(ae)}${Q?" (siempre activo)":""}"><input type="checkbox" data-tcflag="${G(w.id)}|${z}" ${he?"checked":""} ${!o||Q?"disabled":""}>${Z}</label>`},re=w=>`<div class="tc-flags">${ne(w,"uso_despacho","Desp.","Despacho a clientes")}${ne(w,"uso_retiro","Ret.","Retiros (fábrica / cliente)")}${ne(w,"consolidado","Cons.",Fe(w)?"Consolidable: entra al $/kg y define la tarifa mínima del centro":"Consolidado ($/kg)")}${ne(w,"express","Expr.","Express / exclusivo",Fe(w))}</div>`,ie=Ft(e,m.repId),ke=["Tipo camión","Cap.","a. KM base","b. Costo base","c. T. base KM","d. Normal pond."].concat(y?["e. Esp. pond."]:[]).concat([`${y?"f":"e"}. Ajust. normal`]).concat(y?["g. Ajust. especial"]:[]).concat(["Entrega adic. desde N°","Costo entrega adic.","Uso"]);return`<div class="sv-card">
      <div class="tf-tabletitle"><h3>${G(m.nombreTabla)} <span class="sv-mono" style="color:#5c5f61;font-size:12px">${G(m.ids.join(", "))}</span></h3>
        <small>${ee(x.length)} rutas regionales${I.length?` · KM entre ${ee(Math.min(...I))} y ${ee(Math.max(...I))}`:""}${y?" · con rutas especiales (isla / extrema)":""}</small>
        ${ie.at?`<span class="vt-upd" title="Última actualización de las tarifas de este centro"><span class="material-symbols-outlined">update</span> Actualizado ${_e(ie.at)} · ${G(qt(ie.by))}</span>`:""}
        ${o&&U.length?'<button class="sv-btn" data-chip data-chain-go="tarifas-transporte|flota" style="margin-left:auto" title="Elige qué camiones tiene habilitados el centro"><span class="material-symbols-outlined">local_shipping</span>Camiones habilitados</button>':""}</div>
      <div style="overflow:auto"><table class="sv-table" style="min-width:${y?1480:1280}px">
        <thead><tr>${ke.map((w,z)=>`<th class="${z?"r":""}">${G(w)}</th>`).join("")}</tr></thead>
        <tbody>${U.length?U.map(w=>{const z=w.ratePerKmPond||0,Z=w.ratePerKmExtrPond||0,ae=Fe(w),Q=Lt(w),he=Q?`<td class="r sv-muted" ${y?'colspan="2"':""}>${G(nt(w))}</td>`:`<td class="r" style="color:#1e3a8a">${n.has(w.id)?Ce(z)+"/km"+H(w,"norm"):h.nuevos.includes(w)?Ce(Wt(e,a,m.grupo,qe(w)))+"/km":'<span class="sv-muted">Sin rutas</span>'}</td>
            ${y?`<td class="r" style="color:#713f12">${Z>0?Ce(Z)+"/km"+H(w,"esp"):"—"}</td>`:""}`,je=L&&w.updated_at&&w.updated_at>L.fijada_at,ot=Number(fe(w,"activo"))===0,_t=h.nuevos.some(sa=>sa.id===w.id),Re=h.quitar.has(w.id);return`<tr style="cursor:default;${Re?"opacity:.45;text-decoration:line-through;background:#fef2f2":_t?"background:#fffbeb":ot?"background:#f6f7f8":it(w)?"":"background:#eef4ff;box-shadow:inset 3px 0 0 #3b82f6"}"><td class="sv-b" style="white-space:nowrap">${G(w.type)}${_t?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px"><i></i>Nuevo · sin guardar</span>':""}${Re?' <span class="sv-pill bad" style="font-size:10.5px;padding:1px 7px"><i></i>Se quitará</span>':""}${ot&&!Re?' <span class="sv-pill warn" style="font-size:10.5px;padding:1px 7px" title="El centro no lo opera; con sus valores se calcula el proporcional de los camiones intermedios"><i></i>Sólo referencia</span>':""}${!Rt(w)&&o?` <button class="tf-actbtn" data-chip data-tcdel="${G(w.id)}" title="${Re?"Deshacer: mantener el camión":"Quitar este camión de la flota del centro"}"><span class="material-symbols-outlined">${Re?"undo":"delete"}</span></button>`:""}
              <div class="sv-sub" style="font-weight:600;color:${Q?"#1e3a8a":ae?"#713f12":"#5c5f61"}">${G(nt(w))}</div>
              ${w.updated_at?`<div class="sv-sub" style="font-weight:500;${je?"color:#c2410c":""}" title="Actualizado por ${G(w.updated_by||"—")}">act. ${_e(w.updated_at,!1)}</div>`:""}</td>
            <td class="r">${ee(me(w))} kg</td>
            <td class="r">${k(w,"Kmbase","km","96px")}</td>
            <td class="r">${k(w,"baseKM","CLP","130px")}</td>
            <td class="r">${k(w,"baseRate","CLP","120px")}</td>
            ${he}
            <td class="r">${k(w,"rateAjustNorm","$/km","116px")}</td>
            ${y?`<td class="r">${k(w,"rateAjustEsp","$/km","116px")}</td>`:""}
            <td class="r">${pe(w)}</td>
            <td class="r">${Y(w,"costo_entrega_adicional","CLP","110px")}</td>
            <td>${ot?"":re(w)}</td></tr>`}).join(""):`<tr class="sv-empty"><td colspan="${ke.length}">Sin tipos de camión para este centro.
          ${o?`<button class="sv-btn" data-chip data-tcadd="${G(m.grupo)}" style="margin-left:8px"><span class="material-symbols-outlined">add</span>Agregar tipos</button>`:""}</td></tr>`}</tbody>
      </table></div>
      <div class="sv-tfoot"><span>ZCAP tarifa = b + c + máx(0, KM − a) × tarifa ajustada · entregas adicionales (pago al transportista, no se cobra al cliente): punto = ID de obra distinto del viaje; cada punto desde la entrega N° (inclusive) se paga al costo por entrega adicional — ej. desde la 3ª a $4.000 con 5 obras → puntos 3, 4 y 5 = $12.000 (regla general del centro) · los camiones intermedios pagan el proporcional entre sus vecinos: 7 t = 40% entre 5 y 10 t (vacío = proporcional) · 2 t usa el costo de 3 t${D.length?` · no habilitados: ${D.map(w=>ca(me(w))).join(", ")}`:""}</span><span>${m.gruposCalc.length>1?"Ponderado = promedio simple de Santiago y San Bernardo (cada uno ponderado por su densidad logística)":"Ponderado por las toneladas de cada ruta"}</span></div>
    </div>`}const T=ha(()=>zt(t,i),250);function j(){ct(t),_a(t,e,i),t.querySelectorAll("[data-tccentro]").forEach(m=>m.addEventListener("click",()=>{h.centro=m.dataset.tccentro,i()})),xa(t,(m,x,y)=>{let[I,_]=m.split("|");const D=ht(e,I);if(!D)return;const U=String(y??"").trim()==="";_==="adic_desde"?(_="entregas_incluidas",x=U?null:Math.max(0,Math.round(Number(x)||1)-1)):yt.includes(_)&&U&&(x=null),h.draft[I]=h.draft[I]||{},tt(D,_,x)?delete h.draft[I][_]:h.draft[I][_]=x,Object.keys(h.draft[I]).length||delete h.draft[I],h.refrescado=!1,T()}),Vt(t,()=>{h.draft={},h.refrescado=!1,h.reajuste=null,h.nuevos=[],h.quitar=new Set,i()},R),t.querySelector("#tt-proponer")?.addEventListener("click",N),t.querySelectorAll("[data-tcdel]").forEach(m=>m.addEventListener("click",()=>{const x=m.dataset.tcdel;h.nuevos.some(y=>y.id===x)?(h.nuevos=h.nuevos.filter(y=>y.id!==x),delete h.draft[x]):h.quitar.has(x)?h.quitar.delete(x):h.quitar.add(x),i()})),t.querySelectorAll("[data-tcflag]").forEach(m=>m.addEventListener("change",()=>{const[x,y]=m.dataset.tcflag.split("|"),I=ht(e,x);if(!I)return;const _=m.checked?1:0;h.draft[x]=h.draft[x]||{},_===Number(ce(I,y))?delete h.draft[x][y]:h.draft[x][y]=_,Object.keys(h.draft[x]).length||delete h.draft[x],i()})),t.querySelectorAll("[data-tcadd]").forEach(m=>m.addEventListener("click",()=>{const x=se(e).find(_=>_.grupo===m.dataset.tcadd),y=x&&(e.logisticsCentres||[]).find(_=>_.id===x.repId);if(!y)return;const I=na([y],ia);e.truckTypes=e.truckTypes||[],e.truckTypes.push(...I),J(e,{syncOnly:["truckTypes"]}),F(`${I.length} tipo(s) de camión agregados para ${x.nombre}`),i()}))}async function N(){let m=null;try{const L=await import("./reajuste-tarifa.js?v=c3f11aef36"),V=L.getReajusteCfg(a),v=Object.keys(V.indices||{}).sort(),S=V.base&&v.includes(V.base)?V.base:v[0],E=v.filter(k=>S&&k>S).reverse().find(k=>L.calcularReajuste(V,S,k,{conBorrador:!1}).ok);if(S&&E){const k=L.calcularReajuste(V,S,E,{conBorrador:!1});m={base:S,corte:E,C:k,rc:V,ITEMS:L.ITEMS}}else m={base:S,corte:null}}catch(L){console.warn("Reajuste:",L.message||L)}const x=L=>{const V=String(L||"").match(/^(\d{4})-(\d{2})$/);return V?new Date(+V[1],+V[2]-1,1).toLocaleDateString("es-CL",{month:"short",year:"numeric"}).replace(".",""):L||"—"},y=document.getElementById("tt-ref-ov");y&&y.remove();const I=document.createElement("div");I.id="tt-ref-ov",I.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";const _=h.centro==="all"?new Set:new Set([h.centro]),D=L=>`${L>=0?"+":""}${ee(L*100,2)}%`,U=m&&m.C&&m.C.ok;I.innerHTML=`<div class="sv-card" style="background:var(--surface,#fff);max-width:560px;width:100%;max-height:90vh;overflow:auto;margin:0;padding:0;box-shadow:0 10px 40px rgba(0,0,0,.3)">
      <div class="tf-tabletitle" style="padding:16px 20px 8px"><h3>Proponer valores</h3><small>Queda como cambio sin guardar: revisas el impacto y guardas.</small></div>
      <div style="padding:0 20px;display:grid;gap:8px">
        <div class="tc-step ${U?"is-ok":"is-on"}"><span class="tc-step-n"><span class="material-symbols-outlined">percent</span></span><div><b>Costo base · reajuste por índices</b>
          <small>${U?`${G(x(m.base))} → ${G(x(m.corte))}: <b>${D(m.C.reajuste)}</b> (factor ${ee(m.C.factor,4)}) sobre el costo base de cada camión`:`Sin reajuste: faltan índices de un período posterior a la base (${G(x(m?.base))}). El costo base no cambia.`}</small>
          ${U?"":'<button class="sv-btn" data-chip data-chain-go="tarifas-transporte|reajuste" style="margin-top:6px"><span class="material-symbols-outlined">edit</span>Cargar índices</button>'}</div></div>
        <div class="tc-step is-ok"><span class="tc-step-n"><span class="material-symbols-outlined">calculate</span></span><div><b>Tarifa km · Motor de Costos</b>
          <small>Tarifa km normal y especial ajustadas al costo del motor en las rutas regionales del centro, con el costo base ${U?"reajustado":"actual"}. Sólo camiones de 3, 5, 10, 15 y 28 t; los intermedios siguen a sus vecinos.</small></div></div>
      </div>
      <div style="padding:12px 20px 0"><div class="sv-flbl" style="margin-bottom:6px">Centros</div>
        <label style="display:flex;gap:8px;align-items:center;font-weight:600;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(128,128,128,.3);margin-bottom:6px"><input type="checkbox" id="tt-ref-all"> Todos</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 12px">${l.map(L=>`<label style="display:flex;gap:8px;align-items:center;font-size:13px;padding:3px 0"><input type="checkbox" class="tt-ref-c" value="${G(L.grupo)}" ${_.has(L.grupo)?"checked":""}> ${G(L.nombreTabla)}</label>`).join("")}</div></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;padding:14px 20px;border-top:1px solid rgba(128,128,128,.2);margin-top:12px">
        <button class="sv-btn" id="tt-ref-no">Cancelar</button>
        <button class="sv-btn-p" id="tt-ref-ok"><span class="material-symbols-outlined">auto_fix_high</span>Proponer</button></div></div>`,document.body.appendChild(I),ct(I),I.querySelectorAll("[data-chain-go]").forEach(L=>L.addEventListener("click",()=>I.remove()));const H=()=>[...I.querySelectorAll(".tt-ref-c")];I.querySelector("#tt-ref-all").addEventListener("change",L=>H().forEach(V=>{V.checked=L.target.checked})),I.querySelector("#tt-ref-no").addEventListener("click",()=>I.remove()),I.addEventListener("click",L=>{L.target===I&&I.remove()}),I.querySelector("#tt-ref-ok").addEventListener("click",()=>{const L=new Set(H().filter(E=>E.checked).map(E=>E.value));if(!L.size){F("Elige al menos un centro.","error");return}I.remove();const V=new Map;let v=0;if(U){Ga(e,m.C.factor,L).forEach(k=>{V.set(k.t.id,k.nuevo),k.nuevo!==Number(ce(k.t,k.campo))&&((h.draft[k.t.id]=h.draft[k.t.id]||{})[k.campo]=k.nuevo,v++)});const E=l.filter(k=>L.has(k.grupo)).map(k=>k.nombreTabla);h.reajuste={base:m.base,corte:m.corte,pesos:{...m.rc.pesos},indicesBase:Object.fromEntries(m.ITEMS.map(k=>[k.k,m.rc.indices[m.base]?.[k.k]??null])),indicesCorte:Object.fromEntries(m.ITEMS.map(k=>[k.k,m.rc.indices[m.corte]?.[k.k]??null])),variaciones:Object.fromEntries(m.C.filas.map(k=>[k.k,k.variacion])),reajuste:m.C.reajuste,factor:m.C.factor,grupos:E,propuesto_at:new Date().toISOString()}}else h.reajuste=null;const S=Ha(e,a,L,V);h.refrescado=!0,i(),F(v+S?`Propuesta en ${L.size} centro(s): ${v} costo(s) base reajustado(s)${U?` (${D(m.C.reajuste)})`:""} y ${S} tarifa(s) km desde el Motor de Costos. Revisa el impacto y guarda.`:"Los centros elegidos ya están al día: no hay valores que cambiar.","success")})}const A=m=>m<=3?"chico":da.includes(m*1e3)?"base":"proporcional",M=se(e),O=(m,x)=>(h.uso||[]).find(y=>y.grupo===m.grupo&&Number(y.cap)===x)?.viajes||0,B=(m,x)=>ze(e,m).find(y=>me(y)===x*1e3),r=(m,x)=>{const y=B(m,x);return!!y&&De(y)};function c(m,x){const y=A(x),I=y==="chico"?(ue(e)?.camion2t||{})[String(m.grupo).replace(/\s/g,"_")]||{}:{},_=Number(I.costoMin)||(m.repId==="1160"?35e3:33e3),D=y==="proporcional"?{Kmbase:null,baseKM:null,baseRate:null,rateAjustNorm:null,rateAjustEsp:null,ratePerKm:null}:y==="chico"?{Kmbase:m.repId==="1160"?20:25,baseKM:_,baseRate:0,rateAjustNorm:Wt(e,a,m.grupo,3e3),ratePerKm:0}:{Kmbase:0,baseKM:0,baseRate:0,rateAjustNorm:null,ratePerKm:0};return{id:`${m.repId}-${x}`,Id_centro:m.repId,type:`Camión ${x} Ton`,capacityTons:`Hasta ${x} Tons`,...D,capacidad_kg:x*1e3,metodo_tarifa:y,activo:!0,uso_despacho:!0,uso_retiro:!0,consolidado:y!=="chico",express:!0,camion_sap:String(x)}}function f(m,x,y){const I=B(m.repId,x);if(!y){if(x===4&&(h.nuevos=h.nuevos.filter(_=>!(_.Id_centro===m.repId&&_.capacidad_kg===3e3&&_.activo===!1&&!h.draft[_.id]))),!I)return;h.nuevos.includes(I)?(h.nuevos=h.nuevos.filter(_=>_!==I),delete h.draft[I.id]):De(I)&&s(I,0);return}x<=3&&f(m,x===2?3:2,!1),x===4&&!B(m.repId,2)&&!B(m.repId,3)&&h.nuevos.push({...c(m,3),activo:!1}),I?(h.quitar.delete(I.id),De(I)||s(I,1)):h.nuevos.push(c(m,x))}function s(m,x){const y=h.draft[m.id]=h.draft[m.id]||{};x===Number(ce(m,"activo"))?delete y.activo:y.activo=x,Object.keys(y).length||delete h.draft[m.id]}const u=5;function g(m){const x=[...new Set((h.uso||[]).filter(_=>_.grupo===m.grupo&&_.viajes>=u).map(_=>Number(_.cap)))].filter(_=>_>=2&&_<=28);if(!x.length)return[];const y=Ne(e,m.repId).filter(_=>!Rt(_)).map(_=>me(_)/1e3),I=y.find(_=>_<=3)||(x.some(_=>_<=3)?O(m,2)>=O(m,3)?2:3:null);return[...new Set([...x,...y].filter(_=>_>3).concat(I||[]))].sort((_,D)=>_-D)}function $(){const m=[2,3,4,5,6,7,8,10,12,15,20,28],x=M.flatMap(v=>[...Ne(e,v.repId).map(S=>me(S)/1e3),...g(v)]),y=[...new Set([...m,...x])].sort((v,S)=>v-S),I=[["Motor de Costos (3, 5, 10, 15 y 28 t) · los intermedios, proporcional",()=>!0]].map(([v,S])=>[v,y.filter(S)]).filter(v=>v[1].length),_=new Set(I.map(v=>v[1][0])),D=v=>_.has(v)?"border-left:1px solid var(--sv-line);":"",U=v=>{const S=g(v),E=y.filter(k=>r(v.repId,k));return h.uso&&S.length&&(S.length!==E.length||S.some(k=>!E.includes(k)))},H=M.filter(U).length;t.innerHTML=`<div class="sv-view">
      ${Bt(vt(e),"define qué camiones entran a rutas, tarifas a clientes, carga SAP y Cotizador",h.guardando)}
      <div class="sv-vhead"><div style="min-width:0"><h1 class="sv-h1">Camiones por Centro</h1>
        <div class="sv-desc">Qué camiones opera cada centro. El Motor de Costos calcula 3, 5, 10, 15 y 28 t; los intermedios pagan el proporcional entre sus vecinos.</div></div>
        <div class="sv-actions">${o&&H?`<button class="sv-btn" data-chip id="fl-uso-all" title="Habilita los camiones con ${u} o más viajes en 6 meses y desmarca los de 5, 10, 15 y 28 t que no se usan. Queda como cambio sin guardar"><span class="material-symbols-outlined">auto_fix_high</span>Ajustar todos al uso real</button>`:""}</div></div>
      ${Dt("transporte","flota")}
      <div class="sv-card">
        <div class="tf-tabletitle"><div><h3>Camiones habilitados</h3><small>Marca o desmarca una capacidad. El número es la cantidad de viajes pagados en los últimos 6 meses; en amarillo, camiones que se usan y no están habilitados</small></div></div>
        <div class="sv-tablewrap" style="max-height:none"><table class="sv-table" style="min-width:${330+y.length*66}px">
          <thead><tr><th rowspan="2">Centro</th>${I.map(([v,S])=>`<th colspan="${S.length}" style="text-align:center;border-left:1px solid var(--sv-line);white-space:normal">${v}</th>`).join("")}<th rowspan="2"></th></tr>
            <tr>${y.map(v=>{const S=pa.includes(v*1e3);return`<th style="text-align:center;${D(v)}${S?"":"font-weight:500"}" title="${S?"Motor de Costos":G(nt({capacidad_kg:v*1e3}))}">${v} t${S?" •":""}</th>`}).join("")}</tr></thead>
          <tbody>${M.map(v=>`<tr style="cursor:default"><td><span class="sv-b">${G(v.nombre)}</span><div class="sv-sub">${G(v.centroIds.join(" · "))}</div></td>
            ${y.map(S=>{const E=r(v.repId,S),k=B(v.repId,S),K=O(v,S),Y=!E&&K>=u&&!(S<=3&&r(v.repId,S===2?3:2)),pe=k?h.nuevos.includes(k)&&E||E!==(ce(k,"activo")===1):!1,ne=E&&S<=3&&!(Number(fe(k,"baseKM"))>0||Number(fe(k,"rateAjustNorm"))>0);return`<td style="text-align:center;padding:6px 4px;${D(S)}${pe?"background:#fffbeb":""}"><button data-chip data-flcap="${G(v.repId)}|${S}" aria-pressed="${E}" ${o?"":"disabled"} aria-label="${G(v.nombre)} ${S} t" title="${E?"Habilitado":Y?"Se usa pero no está habilitado":"No habilitado"}"
                style="width:34px;height:30px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;border:1px ${E?"solid #15803d":Y?"solid #ca8a04":"dashed #c5c7c9"};background:${E?"#15803d":Y?"#fef3c7":"#fff"};color:${E?"#fff":"#c5c7c9"};cursor:${o?"pointer":"default"}">${E?'<span class="material-symbols-outlined" style="font-size:18px">check</span>':""}</button>
                <div class="sv-sub" style="margin:3px 0 0;text-align:center;${Y?"color:#92400e;font-weight:700":""}">${K?ee(K):"·"}</div>${ne?'<div style="font-size:10.5px;color:#b5000b;font-weight:700">sin tarifa</div>':""}</td>`}).join("")}
            <td class="r">${o&&U(v)?`<button class="sv-btn-g" data-chip data-fluso="${G(v.repId)}" title="Habilitar: ${g(v).map(S=>S+" t").join(", ")}" style="white-space:nowrap">Ajustar al uso</button>`:""}</td></tr>`).join("")}</tbody>
        </table></div>
        <div class="sv-tfoot"><span>• calculado por el Motor de Costos · 2 y 3 t son el mismo camión chico, sólo para express: se habilita uno por centro · San Bernardo elige sus camiones, pero paga los valores de Santiago</span><span>${h.uso?"":"Cargando viajes…"}</span></div>
      </div></div>`,ct(t),Vt(t,()=>{h.draft={},h.refrescado=!1,h.reajuste=null,h.nuevos=[],h.quitar=new Set,i()},R);const L=v=>M.find(S=>String(S.repId)===v);t.querySelectorAll("[data-flcap]").forEach(v=>v.addEventListener("click",()=>{const[S,E]=v.dataset.flcap.split("|"),k=Number(E),K=r(S,k);if(K&&Ne(e,S).length===1){F("El centro necesita al menos un camión habilitado.","error");return}f(L(S),k,!K),i()}));const V=v=>{const S=g(v);S.length&&(S.forEach(E=>f(v,E,!0)),Ne(e,v.repId).map(E=>me(E)/1e3).filter(E=>!S.includes(E)).forEach(E=>f(v,E,!1)))};t.querySelectorAll("[data-fluso]").forEach(v=>v.addEventListener("click",()=>{V(L(v.dataset.fluso)),i()})),t.querySelector("#fl-uso-all")?.addEventListener("click",()=>{M.filter(U).forEach(V),i()}),!h.uso&&!h.usoPide&&(h.usoPide=!0,Tt.rpc("fn_flota_uso_6m").then(({data:v,error:S})=>{h.usoPide=!1,S?(console.warn("Uso de camiones:",S.message),h.uso=[],F("No se pudieron leer los viajes de los últimos 6 meses.","error")):h.uso=v||[],t.isConnected&&t.querySelector("[data-flcap]")&&i()}))}async function R(){const m=at(e),x=h.nuevos.length,y=h.quitar.size;if(!m.length&&!x&&!y||h.guardando)return;const I=new Set(m.map(E=>E.t.id)).size,_=[...new Set([...m.map(E=>E.t.Id_centro),...h.nuevos.map(E=>E.Id_centro),...[...h.quitar].map(E=>(e.truckTypes||[]).find(k=>k.id===E)?.Id_centro).filter(Boolean)])],D=[x?`${x} camión(es) nuevo(s): ${h.nuevos.map(E=>E.type.replace("Camión ","")).join(", ")}`:"",y?`${y} camión(es) quitado(s)`:""].filter(Boolean).join(" · "),U=Yt(e,a),H=h.reajuste?` Incluye el reajuste polinómico de ${h.reajuste.reajuste>=0?"+":""}${ee(h.reajuste.reajuste*100,2)}% (${h.reajuste.base} → ${h.reajuste.corte}).`:"";if(!await dt(`Guardar cambios de flota y tarifas

${D?D+`.
`:""}${m.length?`Cambian ${m.length} ${m.length===1?"valor":"valores"} de ${I} ${I===1?"camión":"camiones"}`:"Sin cambios de valores"} (centros ${_.join(", ")}).${U?" "+U+".":""}${H}

El ajuste se aplica de inmediato a Tarifas Rutas (ZCAP), Tarifas Clientes ($/Kg, Min/Max, Express), Retiro Retorno, EbemaClick y el Cotizador. Queda registrada la fecha de actualización y la variación contra la tarifa vigente en Variación Tarifa.`,{aceptar:"Actualizar tarifas",icono:"warning"}))return;h.guardando=!0;try{await Kt(e)}catch(E){console.warn("Tarifa vigente:",E.message||E),F("Aviso: no se pudo registrar la tarifa vigente previa ("+(E.message||E)+"). Los cambios se guardan igual.","error")}const V=$a(),v=new Date().toISOString();for(const E of h.quitar)try{await St("truckTypes",E),e.truckTypes=(e.truckTypes||[]).filter(k=>k.id!==E),delete h.draft[E]}catch(k){F("No se pudo quitar "+E+": "+(k.message||k),"error")}h.nuevos.length&&(e.truckTypes=e.truckTypes||[],h.nuevos.forEach(E=>{E.updated_by=V,E.updated_at=v,e.truckTypes.push(E)})),m.forEach(({t:E,c:k,v:K})=>{E[k]=Ye.includes(k)?Number(K)===1:yt.includes(k)?K==null||K===""?null:Number(K):Number(K)||0,E.updated_by=V,E.updated_at=v}),h.nuevos=[],h.quitar=new Set;const S=["truckTypes"];if(h.reajuste){const E=a.reajuste=a.reajuste||{};E.historial=E.historial||[],E.historial.push({...h.reajuste,aplicado_at:v,aplicado_by:V,valores:m.length}),E.base=h.reajuste.corte,h.reajuste=null,S.push("tariffConfig")}h.draft={},h.refrescado=!1,h.guardando=!1,J(e,{syncOnly:S}),F(`Cambios guardados el ${_e(v)}${D?" · "+D:""}${m.length?` · ${m.length} ${m.length===1?"valor":"valores"}`:""}. Siguiente paso: cargar en SAP y fijar como vigentes.`,"success"),i()}i()}const Za="https://humhokvdowfqicjopbhf.supabase.co/functions/v1/cne-diesel-price";function ea(){return new Date().toISOString().slice(0,10)}function Ja(t){return!t||!t.precioLitro?'<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>':t.fuente==="cne"?`<span class="inline-flex flex-col items-center px-2 py-1 rounded bg-blue-100 text-blue-800 font-label-caps text-[10px] leading-tight">
      <span class="flex items-center gap-xs"><span class="material-symbols-outlined text-[12px]">cloud_done</span> API CNE</span>${t.cneRegion?`<br><span class="font-normal text-[10px] opacity-75">${t.cneRegion} ${t.cneMes||""}/${t.cneAnio||""}</span>`:""}
    </span>`:`<span class="inline-flex items-center gap-xs px-2 py-1 rounded bg-surface-container text-secondary font-label-caps text-[10px]">
    <span class="material-symbols-outlined text-[12px]">edit</span> Manual
  </span>`}function Ct(t,e,a){const p=se(e),n=new Date;t.innerHTML=`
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
            ${p.map(o=>{const l=a.combustibles[o.repId]||{};let b='<span class="inline-flex items-center px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-caps text-[10px]">SIN DATOS</span>';if(l.fecha){const T=Math.floor((n-new Date(l.fecha))/864e5);b=T>21?`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px]"><span class="material-symbols-outlined text-[14px]">warning</span> ${T}D SIN ACTUALIZAR</span>`:`<span class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-800 font-label-caps text-[10px]">VIGENTE (${T}D)</span>`}const i=o.centros.length>1?`<br><span class="text-secondary text-[11px]">${o.centros.map(T=>T.nombre).join(", ")}</span>`:"",d=Number(l.ivaPct)||0,C=d>0?Math.round(Number(l.precioLitro||0)/(1+d/100)):Number(l.precioLitro||0);return`<tr class="border-b border-outline-variant" data-repid="${o.repId}">
                <td class="p-md font-bold">${o.nombre}${i}</td>
                <td class="p-md w-40">${W(`combustibles.${o.repId}.precioLitro`,l.precioLitro,'data-combustible-repid="'+o.repId+'" data-combustible-field="precio"')}</td>
                <td class="p-md w-28">${W(`combustibles.${o.repId}.ivaPct`,l.ivaPct??19,'data-combustible-repid="'+o.repId+'" data-combustible-field="iva"')}</td>
                <td class="p-md w-36 text-right font-data-mono text-data-mono font-bold text-primary">${C.toLocaleString("es-CL")}</td>
                <td class="p-md w-44">${Gt(`combustibles.${o.repId}.fecha`,l.fecha,`data-combustible-repid="${o.repId}" data-combustible-field="fecha"`)}</td>
                <td class="p-md text-center">${b}</td>
                <td class="p-md text-center">${Ja(l)}</td>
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
            ${Ee.map(o=>{const l=a.rendimientos[o]||{};return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${(o/1e3).toLocaleString("es-CL")}.000 kg</td>
                <td class="p-md w-32">${W(`rendimientos.${o}.cargado`,l.cargado)}</td>
                <td class="p-md w-32">${W(`rendimientos.${o}.vacio`,l.vacio)}</td>
                <td class="p-md text-center font-data-mono text-data-mono">${a.ejes[o]}</td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,t.querySelectorAll("[data-combustible-repid]").forEach(o=>{o.addEventListener("change",()=>{const l=o.dataset.combustibleRepid,b=o.dataset.combustibleField;if(l){if(a.combustibles[l]||(a.combustibles[l]={}),b==="precio"){const i=String(o.value).replace(/\./g,"").replace(",","."),d=i===""?0:Number(i);a.combustibles[l].precioLitro=isNaN(d)?0:d,a.combustibles[l].fuente="manual";const C=ea();a.combustibles[l].fecha=C,delete a.combustibles[l].cneRegion,delete a.combustibles[l].cneMes,delete a.combustibles[l].cneAnio}else if(b==="iva"){const i=Number(o.value);a.combustibles[l].ivaPct=!i||isNaN(i)||i<=0?19:i}else b==="fecha"&&(a.combustibles[l].fecha=o.value,a.combustibles[l].fuente="manual");o.dataset.handled="1",J(e),Ct(t,e,a)}})}),document.getElementById("cne-update-btn")?.addEventListener("click",async()=>{const o=document.getElementById("cne-update-btn"),l=document.getElementById("cne-status");o.disabled=!0,o.innerHTML='<span class="material-symbols-outlined text-[16px] animate-spin">sync</span> Consultando CNE…',l.className="mb-md text-[12px] px-md py-sm rounded border bg-blue-50 border-blue-200 text-blue-800",l.textContent="Conectando con API CNE…",l.classList.remove("hidden");try{const i=await(await fetch(Za)).json();if(!i.success)throw new Error(i.error||"Error desconocido en Edge Function");const d=i.data,C=ea();let T=0;p.forEach(j=>{const N=String(j.grupo).toUpperCase(),A=d[N];A&&(a.combustibles[j.repId]||(a.combustibles[j.repId]={}),a.combustibles[j.repId].precioLitro=A.precio,a.combustibles[j.repId].fecha=C,a.combustibles[j.repId].fuente="cne",a.combustibles[j.repId].cneRegion=A.region,a.combustibles[j.repId].cneMes=A.mes,a.combustibles[j.repId].cneAnio=A.anio,a.combustibles[j.repId].ivaPct||(a.combustibles[j.repId].ivaPct=19),T++)}),J(e),l.className="mb-md text-[12px] px-md py-sm rounded border bg-green-50 border-green-200 text-green-800",l.textContent=`✓ ${T} centros actualizados — precio CNE Diésel más reciente. Fecha de actualización: ${C}.`,Ct(t,e,a)}catch(b){l.className="mb-md text-[12px] px-md py-sm rounded border bg-red-50 border-red-200 text-red-800",l.textContent=`Error: ${b.message}`,o.disabled=!1,o.innerHTML='<span class="material-symbols-outlined text-[16px]">cloud_download</span> Actualizar desde CNE'}})}function ta(t,e,a){const p=se(e),n=Number(a.variables.valorUF)||0;a.soapTransversal||(a.soapTransversal={}),t.innerHTML=`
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
      <p class="text-[12px] text-secondary mb-md">Valor base mensual en UF por centro. Se convierte a CLP usando el Valor UF indexado. UF actual: <b id="seg-uf-display">${q(n)}</b></p>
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
            ${p.map(o=>{const l=Number(a.seguros[o.repId])||0,b=o.centros.length>1?`<br><span class="text-secondary text-[11px]">${o.centros.map(i=>i.nombre).join(", ")}</span>`:"";return`<tr class="border-b border-outline-variant">
                <td class="p-md font-bold">${o.nombre}${b}</td>
                <td class="p-md w-32">${W(`seguros.${o.repId}`,l)}</td>
                <td class="p-md text-right font-data-mono text-data-mono seg-clp-cell" data-uf="${l}">${q(l*n)}</td>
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
            ${Ee.map(o=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${o/1e3}.000 kg</td>
                <td class="p-md w-40">${W(`soapTransversal.${o}`,a.soapTransversal[o]||0)}</td>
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
              ${p.map(o=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase text-right">${o.nombre}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-body-md text-body-md">
            ${Ee.map(o=>`
              <tr class="border-b border-outline-variant">
                <td class="p-md font-bold font-data-mono text-data-mono">${o/1e3}.000 kg</td>
                ${p.map(l=>{const b=`${l.repId}|${o}`,i=a.permisosSoap[b]||{};return`<td class="p-sm w-32">${W(`permisosSoap.${b}.permiso`,i.permiso)}</td>`}).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,document.getElementById("seg-uf-live").addEventListener("input",o=>{const l=Number(o.target.value)||0;document.getElementById("seg-uf-display").textContent=q(l),t.querySelectorAll(".seg-clp-cell").forEach(b=>{const i=Number(b.dataset.uf)||0;b.textContent=q(i*l)})}),document.getElementById("seg-uf-live").addEventListener("change",o=>{a.variables.valorUF=Number(o.target.value)||0,J(e)}),t.querySelectorAll('[data-path^="seguros."]').forEach(o=>{o.addEventListener("change",()=>{const l=Number(document.getElementById("seg-uf-live").value)||0;t.querySelectorAll(".seg-clp-cell").forEach((b,i)=>{const d=p[i];if(!d)return;const C=Number(a.seguros[d.repId])||0;b.dataset.uf=C,b.textContent=q(C*l)})})}),document.getElementById("ps-csv").addEventListener("change",o=>{const l=o.target.files[0];l&&ut(l,b=>{let i=0;b.forEach(d=>{const C=e.logisticsCentres.find(N=>N.id===(d.Centro_SAP||"").trim()),T=Zt(d.Tipo_Camion_Kg);if(!C||!Ee.includes(T))return;const j=`${jt(e,C.id)}|${T}`;a.permisosSoap[j]=a.permisosSoap[j]||{},a.permisosSoap[j].permiso=Number(d.Permiso_Circulacion)||0,i++}),J(e),F(`${i} registros de Permiso de Circulación actualizados`),ta(t,e,a)})})}function Qa(t,e,a){let p=ue(e).historico||[];const n=new Set,o=(e.routes||[]).filter(s=>s.activo),l=se(e),b=new Map((e.transportZones||[]).map(s=>[s.zona,s])),i=new Map;o.forEach(s=>{s.id&&i.set(String(s.id).toUpperCase(),s),s.codigo&&i.set(String(s.codigo).toUpperCase(),s)});const d=["1001","1002","1003"],C=["1005"],T=l.find(s=>s.centroIds.some(u=>d.includes(String(u)))),j=l.find(s=>s.centroIds.some(u=>C.includes(String(u)))),N=[T?.grupo,j?.grupo].filter(Boolean),A=!!(T&&j&&T.grupo!==j.grupo),M=s=>(s||"").toLowerCase().replace(/región\s+(de\s+la\s+|de\s+los\s+|de\s+|del\s+)?/i,"").replace(/región/i,"").replace(/metro\w*/i,"metropolitana").trim();function O(s,u){if(!s||u.size===0)return!0;const g=M(s);return[...u].some($=>g.includes($)||$.includes(g))}function B(s,u=null){const g=new Set(s),$=s.flatMap(v=>(l.find(E=>E.grupo===v)?.centroIds||[]).map(String));A&&$.some(v=>[...d,...C].includes(v))&&N.forEach(v=>g.add(v));const R=new Set;[...g].forEach(v=>{(l.find(E=>E.grupo===v)?.centroIds||[]).forEach(E=>R.add(String(E)))});const m=o.filter(v=>(v.tipo||"").toLowerCase()!=="comuna"||v.clasificRuta!=="Regional"?!1:v.origen_grupo?g.has(v.origen_grupo):R.has(String(v.origenId))),x=new Set;m.forEach(v=>{v.id&&x.add(String(v.id).toUpperCase()),v.codigo&&x.add(String(v.codigo).toUpperCase())});const y=new Map((e.transportZones||[]).map(v=>[v.zona,v])),I=new Map;m.forEach(v=>{const S=(v.comuna||v.destino||"").trim().toLowerCase();S&&!I.has(S)&&I.set(S,v.id_zona_transporte||(v.destino||"").trim().toUpperCase())});const _=new Map;p.forEach(v=>{const S=String(v.idRuta).toUpperCase();let E=i.get(S),k;if(E&&x.has(S))k=E.id_zona_transporte||(E.destino||"").trim().toUpperCase()||v.idRuta;else if(E&&(E.tipo||"").toLowerCase()==="sector"){const ne=(y.get(E.id_zona_transporte)?.comuna||"").trim().toLowerCase(),re=ne?I.get(ne):null;if(!re)return;k=re,E=m.find(ie=>(ie.id_zona_transporte||(ie.destino||"").trim().toUpperCase())===re)||E}else return;_.has(k)||_.set(k,{ton:0,clientes:new Set,obras:new Set,rutasByGrupo:{}});const K=_.get(k);K.ton+=v.ton,v.idCliente&&v.idCliente!=="-"&&K.clientes.add(v.idCliente),v.idObra&&v.idObra!=="-"&&K.obras.add(v.idObra);const Y=E.origen_grupo||`_id_${E.origenId}`;K.rutasByGrupo[Y]||(K.rutasByGrupo[Y]=E)});const D=new Map;if(A&&T&&j&&g.has(T.grupo)&&g.has(j.grupo)){const v=new Map;for(const[S,E]of _.entries()){const K=(Object.values(E.rutasByGrupo)[0]?.destino||"").trim().toUpperCase();K&&(v.has(K)||v.set(K,[]),v.get(K).push(S))}for(const S of v.values()){if(S.length<=1)continue;const E=S.find(K=>Object.keys(_.get(K).rutasByGrupo).includes(T.grupo))||S[0],k=_.get(E);for(const K of S){if(K===E)continue;const Y=_.get(K);k.ton+=Y.ton,Y.clientes.forEach(pe=>k.clientes.add(pe)),Y.obras.forEach(pe=>k.obras.add(pe)),Object.assign(k.rutasByGrupo,Y.rutasByGrupo),D.set(K,E),_.delete(K)}}}let U=0,H=0;for(const v of _.values()){const S=Object.values(v.rutasByGrupo)[0];["ISLA","EXTREMA"].includes((S?.caracteristica||"").toUpperCase())?H+=v.ton:U+=v.ton}let L=m;if(u){const v=l.find(E=>E.grupo===u),S=new Set((v?.centroIds||[]).map(String));L=m.filter(E=>E.origen_grupo?E.origen_grupo===u:S.has(String(E.origenId)))}const V=new Map;return L.forEach(v=>{const S=v.id_zona_transporte||(v.destino||"").trim().toUpperCase()||v.codigo,E=D.get(S)||S;V.has(E)||V.set(E,v)}),[...V.entries()].map(([v,S])=>{const E=_.get(v),k=E?.ton||0;let K=S.codigo||"";if(E?.rutasByGrupo&&u){const re=l.find(w=>w.grupo===u),ie=new Set((re?.centroIds||[]).map(String)),ke=Object.entries(E.rutasByGrupo).find(([w,z])=>w===u||ie.has(String(z?.origenId)));ke&&(K=ke[1]?.codigo||K)}const Y=E?Object.values(E.rutasByGrupo):[S],pe=[...new Set(Y.map(re=>re.id).filter(Boolean))],ne=[...new Set(Y.map(re=>re.codigo).filter(Boolean))];return{rutaId:S.id||v,rutaCodigo:K,_allRutaIds:pe,_allRutaCodigos:ne,ruta:S,clientes:E?.clientes.size||0,obras:E?.obras.size||0,toneladas:k,peso:(()=>{const ie=["ISLA","EXTREMA"].includes((S.caracteristica||"").toUpperCase())?H:U;return ie>0?k/ie:0})(),zonaTransporte:S.id_zona_transporte||"",caracteristica:S.caracteristica||"NORMAL"}}).sort((v,S)=>S.toneladas-v.toneladas||(v.ruta?.destino||"").localeCompare(S.ruta?.destino||"","es"))}const r=50;function c(s,u,g=!1){const $=s.replace(/[^a-z0-9]/gi,"_");if(!u.length)return`
      <div class="bg-surface-container-lowest border border-outline-variant p-md mb-md shadow-sm">
        <h3 class="font-body-lg font-bold text-on-surface mb-xs">${P(s)}</h3>
        <p class="text-secondary text-[12px]">Sin rutas Regional+COMUNA con zona registrada en el histórico.</p>
      </div>`;const R=u.reduce((_,D)=>_+D.toneladas,0),m=g?u:u.slice(0,r),x=!g&&u.length>r,y=u.filter(_=>_.toneladas>0).length;function I(_,D){const U=Math.min(100,_.toneladas/(u[0].toneladas||1)*100),H=(_.caracteristica||"").toUpperCase(),v=["ISLA","EXTREMA"].includes(H)?'<span class="ml-xs inline-flex px-1 py-0.5 rounded text-[9px] font-bold '+(H==="ISLA"?"bg-blue-100 text-blue-700":"bg-orange-100 text-orange-700")+'">'+H+"</span>":"";return`<tr class="border-b border-outline-variant">
        <td class="p-sm text-right text-secondary font-data-mono text-[11px]">${D+1}</td>
        <td class="p-sm font-data-mono text-[11px] text-primary font-bold">${P(_.rutaCodigo)}</td>
        <td class="p-sm">
          ${P(_.ruta?.destino||"")}
          ${v}
        </td>
        <td class="p-sm text-secondary text-[11px]">${P(_.zonaTransporte)}</td>
        <td class="p-sm text-right">${_.clientes}</td>
        <td class="p-sm text-right">${_.obras}</td>
        <td class="p-sm text-right font-data-mono text-[11px]">${_.toneladas.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
        <td class="p-sm text-right font-bold font-data-mono text-[11px]">${(_.peso*100).toFixed(2)}%</td>
        <td class="p-sm">
          ${_.toneladas>0?`<div class="w-20 h-2 bg-surface-container-high rounded-full overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:${U}%"></div></div>`:""}
        </td>
      </tr>`}return`
      <div class="border-2 border-outline-variant shadow-sm mb-xl rounded overflow-hidden" id="part-tabla-${$}">
        <div class="flex items-center justify-between px-lg pt-md pb-sm border-b-2 border-primary bg-surface-container-high">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary text-[20px]">route</span>
            <h3 class="font-headline-sm font-bold text-on-surface">${P(s)}</h3>
          </div>
          <div class="flex items-center gap-md">
            <span class="font-data-mono text-[11px] text-secondary">${y} rutas con histórico · ${R.toLocaleString("es-CL",{maximumFractionDigits:1})} ton · ${u.length} total</span>
            <button class="part-guardar-centro border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-xs rounded flex items-center gap-xs text-[11px] uppercase transition-colors" data-grupo="${P(s)}">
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
            <tbody class="font-body-md text-body-md" id="part-tbody-${$}">
              ${m.map((_,D)=>I(_,D)).join("")}
            </tbody>
            <tfoot>
              <tr class="bg-surface-container-high border-t-2 border-outline-variant font-bold">
                <td colspan="6" class="p-sm text-right">Total histórico</td>
                <td class="p-sm text-right font-data-mono text-[11px]">${R.toLocaleString("es-CL",{maximumFractionDigits:1})}</td>
                <td class="p-sm text-right font-data-mono text-[11px]">100%</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
        ${x?`
        <div class="px-lg py-sm flex items-center gap-sm border-t border-outline-variant bg-surface-container-lowest">
          <span class="text-[11px] text-secondary">Mostrando ${r} de ${u.length} rutas (${u.length-r} sin histórico ocultas)</span>
          <button class="part-ver-todas ml-auto border border-outline-variant text-secondary hover:bg-surface-container-high px-md py-xs rounded text-[11px] uppercase" data-uid="${$}" data-nombre="${P(s)}">
            Ver todas (${u.length})
          </button>
        </div>`:""}
      </div>`}function f(){const s=p.length>0,u=[],g=new Set;l.forEach($=>{g.has($.grupo)||(A&&N.includes($.grupo)?(N.forEach(R=>{const m=l.find(x=>x.grupo===R);u.push({nombre:m?.nombre||R,grupos:N,filtroGrupo:R})}),N.forEach(R=>g.add(R))):(u.push({nombre:$.nombre||$.grupo,grupos:[$.grupo]}),g.add($.grupo)))}),console.log("[PART] gruposMostrar:",u.map($=>$.nombre),"| hasHist:",s,"| histLen:",p.length),s&&u.forEach($=>{const R=B($.grupos,$.filtroGrupo||null);console.log("[PART] TABLA",$.nombre,"| filtroGrupo:",$.filtroGrupo,"| resultados:",R.length,"| primeraRuta:",R[0]?.rutaCodigo)}),t.innerHTML=`
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
        <div class="flex items-center justify-between flex-wrap gap-sm">
          <div class="flex items-center gap-sm">
            <span class="material-symbols-outlined text-primary">donut_large</span>
            <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Participación Rutas</h2>
            ${s?`<span class="text-[11px] text-secondary font-data-mono">${p.length.toLocaleString("es-CL")} registros · Histórico 6M</span>`:""}
          </div>
          <button id="part-sync-hist" class="border border-primary text-primary hover:bg-primary hover:text-white font-bold px-md py-sm rounded flex items-center gap-xs text-[12px] uppercase transition-colors">
            <span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico
          </button>
        </div>
      </div>
      ${s?u.map($=>c($.nombre,B($.grupos,$.filtroGrupo||null),n.has($.nombre))).join(""):`
      <div class="bg-amber-50 border border-amber-200 text-amber-800 text-[12px] p-md rounded">
        Sin datos históricos. Presione <b>Actualizar Histórico</b> (fuente FLETE 360, 6 meses móviles).
      </div>`}
    `,document.getElementById("part-sync-hist")?.addEventListener("click",async()=>{const $=document.getElementById("part-sync-hist");$&&($.disabled=!0,$.textContent="Cargando...");try{const R=await Le(!0);R&&R.length>0?(p=R,ue(e).historico=R,F(`✓ Histórico actualizado: ${R.length} registros.`),f()):(F("No hay datos en caché. Cargue el CSV en Tarifas Clientes → Histórico.","error"),$&&($.disabled=!1,$.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico'))}catch(R){F("Error: "+R.message,"error"),$&&($.disabled=!1,$.innerHTML='<span class="material-symbols-outlined text-[18px]">refresh</span> Actualizar Histórico')}}),t.querySelectorAll(".part-ver-todas").forEach($=>{$.addEventListener("click",()=>{n.add($.dataset.nombre),f()})}),t.querySelectorAll(".part-guardar-centro").forEach($=>{$.addEventListener("click",()=>{const R=$.dataset.grupo,m=u.find(y=>y.nombre===R);if(!m)return;const x=B(m.grupos);if(!x.length){F("Sin datos para guardar.","error");return}try{a.participacionRutas=a.participacionRutas||{},x.forEach(y=>{const I={pct:Math.round(y.peso*1e4)/100,peso:y.peso,cluster:y.peso>=.3?1:y.peso>=.1?2:3,caracteristica:y.caracteristica};a.participacionRutas[y.rutaId]=I,a.participacionRutas[y.rutaCodigo]=I,(y._allRutaIds||[]).forEach(_=>{_&&(a.participacionRutas[_]=I)}),(y._allRutaCodigos||[]).forEach(_=>{_&&(a.participacionRutas[_]=I)})}),J(e),F(`✓ Participación guardada: ${x.length} rutas de ${R}.`)}catch(y){F("Error: "+y.message,"error")}})})}p.length===0?(t.innerHTML='<div class="flex items-center gap-sm text-secondary p-lg"><span class="material-symbols-outlined animate-spin">refresh</span> Cargando histórico...</div>',Le().then(s=>{s&&s.length>0&&(p=s,ue(e).historico=s),f()}).catch(()=>f())):f()}function aa(t,e,a){const p=e.logisticsCentres,n=se(e),o=a.variables,l=new Date;let b="";if(o.fechaUF){const i=Math.floor((l-new Date(o.fechaUF))/864e5);i>30&&(b=`<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> ${i} DÍAS SIN ACTUALIZAR</span>`)}else b='<span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-100 text-red-800 font-label-caps text-[10px] ml-sm"><span class="material-symbols-outlined text-[14px]">warning</span> SIN FECHA</span>';t.innerHTML=`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-lg mb-lg">
      <!-- Valor UF y Margen -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Valor UF y Margen de Ganancia</h3>
        <div class="grid grid-cols-2 gap-md">
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">VALOR UF (CLP) ${b}</label>
            ${W("variables.valorUF",o.valorUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">FECHA ACTUALIZACIÓN UF</label>
            ${Gt("variables.fechaUF",o.fechaUF)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">MARGEN DE GANANCIA (%)</label>
            ${W("variables.margenGanancia",o.margenGanancia)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">GPS / CELULAR (UF MENSUAL)</label>
            ${W("variables.gps.costoUF",o.gps.costoUF)}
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
            ${W("variables.chofer.diasHabiles",o.chofer.diasHabiles)}
          </div>
          <div class="space-y-xs">
            <label class="font-label-caps text-label-caps text-secondary block">COMISIÓN POR SERVICIO (%)</label>
            ${W("variables.chofer.comisionPct",o.chofer.comisionPct)}
          </div>
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">SUELDO MÍNIMO POR CENTRO ORIGEN (CLP)</p>
        <div class="space-y-xs">
          ${n.map(i=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${i.nombre}</span>
              ${W(`variables.chofer.sueldoMinimo.${i.repId}`,o.chofer.sueldoMinimo[i.repId])}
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
          ${W("variables.neumaticos.ciclo",o.neumaticos.ciclo)}
        </div>
        <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE CAMBIO COMPLETO POR TIPO DE CAMIÓN</p>
        <div class="space-y-xs">
          ${Ee.map(i=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary">${i/1e3}.000 kg</span>
              ${W(`variables.neumaticos.costos.${i}`,o.neumaticos.costos[i])}
            </div>`).join("")}
        </div>
      </div>

      <!-- Factor Ruta -->
      <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm">
        <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Factor Ruta (Geográfico)</h3>
        <p class="text-[12px] text-secondary mb-md">Multiplicador aplicado al Costo Ruta Total según la característica de la ruta (ver Administración de Rutas).</p>
        <div class="space-y-xs">
          ${["NORMAL","ISLA","EXTREMA"].map(i=>`
            <div class="grid grid-cols-2 gap-md items-center">
              <span class="text-[12px] text-secondary font-bold">${i}</span>
              ${W(`variables.factorRuta.${i}`,o.factorRuta[i])}
            </div>`).join("")}
        </div>
      </div>
    </div>

    <!-- Mantención -->
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">
      <h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-md">Mantención Vehicular</h3>
      <div class="space-y-xs mb-md max-w-xs">
        <label class="font-label-caps text-label-caps text-secondary block">CICLO BASE AJUSTABLE (KM)</label>
        ${W("variables.mantencion.ciclo",o.mantencion.ciclo)}
      </div>
      <p class="font-label-caps text-label-caps text-secondary mb-xs">COSTO DE MANTENCIÓN POR CENTRO ORIGEN Y TIPO DE CAMIÓN</p>
      ${Ht(n,(i,d)=>`variables.mantencion.costos.${i}|${d}`,(i,d)=>(o.mantencion.costos||{})[`${i}|${d}`])}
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
      ${Ht(n,(i,d)=>`kmOfrecidos.${i}|${d}`,(i,d)=>a.kmOfrecidos[`${i}|${d}`])}
    </div>

  `,document.getElementById("km-csv").addEventListener("change",i=>{const d=i.target.files[0];d&&ut(d,C=>{let T=0;C.forEach(j=>{const N=p.find(M=>M.id===(j.Centro_SAP||"").trim()),A=Zt(j.Tipo_Camion_Kg);!N||!Ee.includes(A)||(a.kmOfrecidos[`${jt(e,N.id)}|${A}`]=Number(j.KM_Mensual)||0,T++)}),J(e),F(`${T} registros de KM Mensuales actualizados`),aa(t,e,a)})})}function de(t,e,a){const p=se(e),n=p.find(s=>s.centroIds.some(u=>["1001","1002","1003"].includes(String(u)))),o=p.find(s=>s.centroIds.some(u=>["1005"].includes(String(u)))),l=!!(n&&o),b=l?[...p.filter(s=>s!==n&&s!==o),{grupo:"__STGO_SB__",nombre:"Santiago + San Bernardo",centroIds:[...n?.centroIds||[],...o?.centroIds||[]],repId:n?.repId}].sort((s,u)=>(s.nombre||"").localeCompare(u.nombre||"","es")):p;let i=At(e,a);if(ge==="regional"?i=i.filter(s=>(s.ruta.tipo||"").toUpperCase()==="COMUNA"&&s.ruta.clasificRuta==="Regional"):ge==="interregional"&&(i=i.filter(s=>s.ruta.clasificRuta==="Interregional")),X.size>0){const s=new Set(X);s.has("__STGO_SB__")&&l&&(s.delete("__STGO_SB__"),n&&s.add(n.grupo),o&&s.add(o.grupo)),i=i.filter(u=>s.has(u.ruta.origen_grupo))}l&&(X.size===0||X.has("__STGO_SB__")||X.has(n?.grupo)&&X.has(o?.grupo))&&(i=Ka(i,n.grupo,o.grupo));const C=new Set(i.map(s=>s.ruta.destino||s.ruta.nombre||"").filter(Boolean));if($e&&(i=i.filter(s=>String(s.truckType?.capKg)===$e)),Pe){const s=Pe.toLowerCase();i=i.filter(u=>(u.ruta.destino||u.ruta.nombre||"").toLowerCase().includes(s))}const T=ge!=="interregional",j={};p.forEach(s=>{j[s.grupo]=s.nombre});const N=a.participacionRutas||{},A=new Map;(e.extraCosts||[]).filter(s=>s.activo!==!1).forEach(s=>{const u=`${s.zona_id}__${s.ejes}`,g=A.get(u)||{ida:0,vuelta:0};A.set(u,{ida:g.ida+(Number(s.costo_ida)||0),vuelta:g.vuelta+(Number(s.costo_vuelta)||0)})});function M(s,u){const g=u<=1e4?2:3,$=A.get(`${s.id_zona_transporte}__${g}`);return $?$.ida+$.vuelta:0}const O=["Centro","ID Ruta","Destino","Clasificación","Tipo Camión (Kg)","KM","Peajes","Comb. Ida","Comb. Vuelta","Seguros","Costos Extras","Mantención","Neumáticos","GPS","Rem. Chofer","Var. Chofer","Factor","Costo Vuelta","Costo Total","Costo/KM"],B=T?[...O,"Peso","T. Ponderada"]:O;function r(){return X.size===0?"Todos los centros":X.size===1?b.find(s=>X.has(s.grupo))?.nombre||"1 centro":`${X.size} centros seleccionados`}t.innerHTML=`
    <div class="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm mb-lg">

      <div class="flex items-center justify-between mb-md border-b border-outline-variant pb-sm">
        <div class="flex items-center gap-sm">
          <span class="material-symbols-outlined text-primary">calculate</span>
          <h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Motor de Costo — Resultados</h2>
        </div>
        <div class="flex items-center gap-sm">
          ${ge!=="interregional"?`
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
        ${[["regional","Regional"],["interregional","Interregional"],["todas","Todas"]].map(([s,u])=>`
        <button class="mc-tipo-btn px-md py-xs rounded border text-[12px] font-bold uppercase transition-colors ${ge===s?"bg-primary text-white border-primary":"bg-white border-outline-variant text-on-surface hover:bg-surface-container-high"}"
          data-tipo="${s}">${u}</button>`).join("")}
      </div>

      <!-- Filtros -->
      <div class="flex flex-wrap items-end gap-md mb-md">

        <!-- Multi-select centros -->
        <div class="relative">
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">CENTRO ORIGEN</label>
          <button id="mc-centro-btn" class="border border-[#CED4DA] px-sm py-[9px] bg-white text-left w-56 font-body-md text-body-md flex justify-between items-center gap-sm">
            <span id="mc-centro-label">${r()}</span>
            <span class="material-symbols-outlined text-[18px] text-secondary flex-shrink-0">expand_more</span>
          </button>
          <div id="mc-centro-panel" class="hidden absolute z-50 bg-white border border-[#CED4DA] shadow-lg w-64 max-h-72 overflow-y-auto mt-1">
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer border-b border-outline-variant">
              <input type="checkbox" id="mc-c-all" ${X.size===0?"checked":""}>
              <span class="font-body-md text-body-md font-bold">Todos</span>
            </label>
            ${b.map(s=>`
            <label class="flex items-center gap-sm p-sm hover:bg-surface-container-high cursor-pointer">
              <input type="checkbox" class="mc-c-item" value="${P(s.grupo)}" ${X.has(s.grupo)?"checked":""}>
              <span class="font-body-md text-body-md">${P(s.nombre)}</span>
            </label>`).join("")}
          </div>
        </div>

        <!-- Tipo camión -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">TIPO CAMIÓN (KG)</label>
          <select id="mc-f-capkg" class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-44">
            <option value="">Todos</option>
            <option value="5000"  ${$e==="5000"?"selected":""}>5.000 Kg</option>
            <option value="10000" ${$e==="10000"?"selected":""}>10.000 Kg</option>
            <option value="15000" ${$e==="15000"?"selected":""}>15.000 Kg</option>
            <option value="28000" ${$e==="28000"?"selected":""}>28.000 Kg</option>
          </select>
        </div>

        <!-- Búsqueda destino (datalist filtrado por centros) -->
        <div>
          <label class="font-label-caps text-label-caps text-secondary block mb-xs">BUSCAR DESTINO</label>
          <input id="mc-f-comuna" type="text" list="mc-destinos-list"
            placeholder="Filtrar destino..." value="${P(Pe)}"
            class="border border-[#CED4DA] p-sm font-body-md text-body-md bg-white w-52">
          <datalist id="mc-destinos-list">
            ${[...C].sort().map(s=>`<option value="${P(s)}">`).join("")}
          </datalist>
        </div>

        <!-- Limpiar filtros -->
        <button id="mc-reset" class="border border-outline-variant px-md py-sm text-[12px] text-secondary hover:bg-surface-container-high rounded flex items-center gap-xs">
          <span class="material-symbols-outlined text-[16px]">filter_alt_off</span> Limpiar
        </button>
      </div>

      <div class="text-[12px] text-secondary mb-sm">${i.length} fila(s) encontrada(s)</div>

      <!-- Tabla -->
      <div class="bg-surface border border-outline-variant overflow-hidden rounded overflow-x-auto">
        <table class="w-full zebra-table border-collapse text-[12px]">
          <thead>
            <tr class="bg-surface-container-high text-left border-b border-outline-variant">
              ${B.map((s,u)=>`<th class="p-md font-label-caps text-label-caps text-secondary uppercase whitespace-nowrap${u>2?" text-right":""}">${s}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="font-data-mono text-data-mono">
            ${i.length===0?`<tr><td colspan="${B.length}" class="p-md text-center text-secondary">Sin resultados para los filtros seleccionados.</td></tr>`:i.slice(te*Ze,(te+1)*Ze).map(s=>{const g=(N[s.ruta.id]||N[s.ruta.codigo]||(s.ruta._allCodigos||[]).reduce((D,U)=>D||N[U],null)||(s.ruta._allIds||[]).reduce((D,U)=>D||N[U],null))?.pct||0,$=Math.round((s.item11_costoKmFinal||0)*g/100),R=s._merged?(j[s.ruta.origen_grupo]||s.ruta.origen_grupo)+"+SB":j[s.ruta.origen_grupo]||s.ruta.origen_grupo,m=(s.item3_soapKm||0)+(s.item4_seguroKm||0),x=s.truckType?.capKg||s.capKg||0,y=x?x.toLocaleString("es-CL"):"—",I=M(s.ruta,x),_=s.ruta.clasificRuta==="Interregional";return`<tr class="border-b border-outline-variant${_?" bg-blue-50/30":""}">
                    <td class="p-md font-bold whitespace-nowrap">${R}</td>
                    <td class="p-md">${s.ruta.codigo}</td>
                    <td class="p-md whitespace-nowrap">${s.ruta.destino||""}</td>
                    <td class="p-md text-right">${s.ruta.clasificRuta||""}</td>
                    <td class="p-md text-right">${y}</td>
                    <td class="p-md text-right">${s.km}</td>
                    <td class="p-md text-right">${q(s.item1_peajes)}</td>
                    <td class="p-md text-right">${q(s.combIda)}</td>
                    <td class="p-md text-right">${q(s.combVuelta)}</td>
                    <td class="p-md text-right">${q(m)}</td>
                    <td class="p-md text-right ${I>0?"text-amber-700 font-bold":""}">${I>0?q(I):"—"}</td>
                    <td class="p-md text-right">${q(s.item5_mantKm)}</td>
                    <td class="p-md text-right">${q(s.item6_neumKm)}</td>
                    <td class="p-md text-right">${q(s.item7_gpsKm)}</td>
                    <td class="p-md text-right">${q(s.item8_choferBaseDiario)}</td>
                    <td class="p-md text-right">${q(s.item9_varChofer)}</td>
                    <td class="p-md text-right font-bold">${(s.factorRuta||1).toFixed(2)}</td>
                    <td class="p-md text-right">${q(s.costoVuelta)}</td>
                    <td class="p-md text-right font-bold">${q(s.item10_costoRutaTotal)}</td>
                    <td class="p-md text-right font-bold text-primary">${q(s.item11_costoKmFinal)}</td>
                    ${T?`
                    <td class="p-md text-right">${_?"—":g.toFixed(2)+"%"}</td>
                    <td class="p-md text-right">${_?"—":q($)}</td>`:""}
                  </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${Sa(i.length,te,Ze,"mc-pag-prev","mc-pag-next")}
    </div>
  `,t.querySelectorAll(".mc-tipo-btn").forEach(s=>{s.addEventListener("click",()=>{ge=s.dataset.tipo,te=0,de(t,e,a)})});const c=document.getElementById("mc-centro-btn"),f=document.getElementById("mc-centro-panel");c?.addEventListener("click",s=>{s.stopPropagation(),f.classList.toggle("hidden")}),document.addEventListener("click",()=>f?.classList.add("hidden"),{once:!0}),document.getElementById("mc-c-all")?.addEventListener("change",()=>{X.clear(),t.querySelectorAll(".mc-c-item").forEach(s=>s.checked=!1),te=0,de(t,e,a)}),t.querySelectorAll(".mc-c-item").forEach(s=>{s.addEventListener("change",()=>{X.clear(),t.querySelectorAll(".mc-c-item:checked").forEach(u=>X.add(u.value)),te=0,de(t,e,a)})}),document.getElementById("mc-f-capkg")?.addEventListener("change",s=>{$e=s.target.value,te=0,de(t,e,a)}),document.getElementById("mc-f-comuna")?.addEventListener("input",s=>{const u=s.target.selectionStart;Pe=s.target.value,te=0,de(t,e,a);const g=document.getElementById("mc-f-comuna");g&&(g.focus(),g.setSelectionRange(u,u))}),document.getElementById("mc-reset")?.addEventListener("click",()=>{X.clear(),$e="",Pe="",te=0,de(t,e,a)}),document.getElementById("mc-pag-prev")?.addEventListener("click",()=>{te=Math.max(0,te-1),de(t,e,a)}),document.getElementById("mc-pag-next")?.addEventListener("click",()=>{te=Math.min(Math.ceil(i.length/Ze)-1,te+1),de(t,e,a)}),document.getElementById("mc-actualizar")?.addEventListener("click",async()=>{const s=document.getElementById("mc-actualizar");s&&(s.disabled=!0,s.textContent="Calculando...");try{if(!ue(e).historico?.length){const R=await Le();R?.length&&(ue(e).historico=R)}const u=Xe(e);u&&Object.keys(u).length>0&&(a.participacionRutas=u,J(e));const g=X.size===1?[...X][0]:"",$=We(e,a,g);F(`Tarifas actualizadas — ${$.size} tipo(s) de camión sincronizado(s)`),de(t,e,a)}finally{s&&(s.disabled=!1,s.textContent="Actualizar Tarifas")}}),document.getElementById("mc-export")?.addEventListener("click",()=>{const s=[...O,...T?["Peso_Pct","Tarifa_Ponderada"]:[]],u=i.map(g=>{const $=g._merged?(j[g.ruta.origen_grupo]||g.ruta.origen_grupo)+"+SB":j[g.ruta.origen_grupo]||g.ruta.origen_grupo,m=(N[g.ruta.id]||N[g.ruta.codigo]||(g.ruta._allCodigos||[]).reduce((H,L)=>H||N[L],null)||(g.ruta._allIds||[]).reduce((H,L)=>H||N[L],null))?.pct||0,x=Math.round((g.item11_costoKmFinal||0)*m/100),y=(g.item3_soapKm||0)+(g.item4_seguroKm||0),I=g.truckType?.capKg||g.capKg||0,_=M(g.ruta,I),D=g.ruta.clasificRuta==="Interregional",U=[$,g.ruta.codigo,g.ruta.destino||"",g.ruta.clasificRuta||"",I||"",g.km,Math.round(g.item1_peajes),Math.round(g.combIda||0),Math.round(g.combVuelta||0),Math.round(y),Math.round(_),Math.round(g.item5_mantKm),Math.round(g.item6_neumKm),Math.round(g.item7_gpsKm),Math.round(g.item8_choferBaseDiario),Math.round(g.item9_varChofer),(g.factorRuta||1).toFixed(2),Math.round(g.costoVuelta||0),Math.round(g.item10_costoRutaTotal),Math.round(g.item11_costoKmFinal)];return T&&U.push(D?"":m.toFixed(2),D?"":x),U});Ue(`motor_costo_${ge}_${Date.now()}.csv`,Ke(s,u)),F("CSV exportado")})}export{Ns as gruposReajuste,ks as proponerReajusteCamiones,Ga as reajusteCamionesFilas,Ta as renderTariffTransportView,ms as setActiveSub};
