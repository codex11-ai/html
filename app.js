/* Inside the desktop phone frame there is no real safe area: reserve room for the home indicator */
try{if(window.top!==window)document.documentElement.classList.add("framed");}catch(e){document.documentElement.classList.add("framed");}
/* ---------- analytics ---------- */
function track(ev, props){console.log("[CX] analytics", ev, JSON.stringify(props||{}));}

/* ---------- icons (Lucide) ---------- */
const IC={
 search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 pill:'<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
 history:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
 chev:'<path d="m9 18 6-6-6-6"/>', left:'<path d="m15 18-6-6 6-6"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
 layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
 clip:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
 bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
 settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
 msg:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>', list:'<path d="M3 12h.01M3 18h.01M3 6h.01M8 12h13M8 18h13M8 6h13"/>',
 ban:'<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
 alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
 clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
 salad:'<path d="M7 21h10"/><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1"/><path d="m13 12 4-4"/><path d="M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2"/>',
 droplet:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
 file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
 car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
 ext:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
 share:'<path d="M12 2v13"/><path d="m16 6-4-4-4 4"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>',
 sparkles:'<path d="M9.94 14.06A2 2 0 0 0 8.5 12.6L2.37 11a.5.5 0 0 1 0-.96L8.5 8.46A2 2 0 0 0 9.94 7l1.58-6.13a.5.5 0 0 1 .96 0L14.06 7A2 2 0 0 0 15.5 8.46l6.13 1.58a.5.5 0 0 1 0 .96L15.5 12.6a2 2 0 0 0-1.44 1.45l-1.58 6.13a.5.5 0 0 1-.96 0z"/>',
 edit:'<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.38 2.63a1 1 0 0 1 3 3l-9.01 9.01a2 2 0 0 1-.85.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.85z"/>',
 up:'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
 patient:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/>',
 xcircle:'<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" opacity=".45"/><path d="m15 9-6 6M9 9l6 6" stroke="#fff"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 checkc:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
 audio:'<path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3"/>'
};
const ic=(n,style)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${style?` style="${style}"`:""}>${IC[n]||""}</svg>`;
function paintIcons(root){(root||document).querySelectorAll("[data-i]").forEach(el=>{if(!el.dataset.done){el.insertAdjacentHTML("afterbegin",ic(el.dataset.i));el.dataset.done=1;}});}

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
/* The app scrolls inside .app, never the document: nothing slides under the browser bars */
const SC=document.querySelector(".app");
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const fold=s=>(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const clean=s=>(s||"").replace(/[\u2012\u2013\u2014\u2015\u2212]/g,"-").trim();
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
function pretty(raw){return (raw||"").split(" ").filter(Boolean).map(w=>{const m=w.match(/^([\d,.\/]+)(MG|G|ML|MCG)(\/[\d,.]*ML)?$/);if(m)return m[1]+" "+m[2].toLowerCase()+(m[3]||"").toLowerCase();return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase();}).join(" ");}
const prodName=p=>(pretty(p.name)+" "+(p.strength||"").replace(/MG/g," mg")).trim();
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("show"),1800);}
const DOC=(kod,t)=>`https://prehledy.sukl.gov.cz/dlp/v1/dokumenty/${kod}/${t}`;

/* ---------- data ---------- */
let CARDS={}, PRODUCTS=[], BATCH="", PROD={}, HAS={};
const SHARDS=8, shardP={};
function loadShard(i){return shardP[i]||(shardP[i]=fetch(`cards-${i}.json`).then(r=>r.json()).then(list=>{list.forEach(d=>{if(!CARDS[d.id])CARDS[d.id]=d;});track("cards_shard_loaded",{shard:i,cards:list.length});}).catch(e=>{delete shardP[i];track("cards_shard_failed",{shard:i,error:String(e)});}));}
const hasCard=id=>!!(CARDS[id]||HAS[id]);
/* Specialties: same list and order as the iOS app ("Kdo jste?") */
const SPECS=[
 ["farma","Farmaceut",[],["Ibuprofen","Paracetamol","Cetirizin","Omeprazol","Ambroxol","Diosmin"]],
 ["praktik","Praktický lékař",[],["Ibuprofen","Paracetamol","Amoxicilin","Omeprazol","Metformin","Ramipril"]],
 ["kardio","Kardiolog",["C","B01"],["Warfarin","Bisoprolol","Ramipril","Atorvastatin","Amiodaron","Apixaban"]],
 ["intern","Internista",["C","A10","B01","A02"],["Metformin","Ramipril","Atorvastatin","Furosemid","Pantoprazol","Apixaban"]],
 ["diabeto","Diabetolog",["A10","H03"],["Metformin","Gliklazid","Empagliflozin","Semaglutid","Glargin","Levothyroxin"]],
 ["neuro","Neurolog",["N03","N04","N02C","N07"],["Levetiracetam","Lamotrigin","Valproát","Levodopa","Sumatriptan","Gabapentin"]],
 ["psych","Psychiatr",["N05","N06"],["Sertralin","Escitalopram","Kvetiapin","Olanzapin","Lithium","Alprazolam"]],
 ["alergo","Alergolog",["R06","R03","H02"],["Cetirizin","Bilastin","Desloratadin","Montelukast","Adrenalin","Budesonid"]],
 ["infekce","Infekcionista",["J01","J02","J05"],["Amoxicilin","Klarithromycin","Ciprofloxacin","Doxycyklin","Flukonazol","Aciklovir"]],
 ["gastro","Gastroenterolog",["A02","A03","A06","A07"],["Omeprazol","Pantoprazol","Mesalazin","Loperamid","Itoprid","Laktulosa"]],
 ["revma","Revmatolog",["M01","M04","L04A","H02"],["Methotrexát","Ibuprofen","Prednison","Alopurinol","Kolchicin","Diklofenak"]],
 ["nefro","Nefrolog",["C03","B03XA","V03AE","H05BX"],["Furosemid","Spironolakton","Kalcitriol","Sevelamer","Epoetin","Ramipril"]],
];
let SPEC=store.get("cx_specs",[]);
const chosenSpecs=()=>SPECS.filter(x=>SPEC.includes(x[0]));
function specExamples(){const list=chosenSpecs().length?chosenSpecs():[SPECS[2]];const out=[];for(const x of list)for(const e of x[3])if(!out.includes(e))out.push(e);return out.slice(0,list.length>1?9:6);}
const specATC=()=>chosenSpecs().flatMap(x=>x[2]);
function toggleSpec(id){SPEC=SPEC.includes(id)?SPEC.filter(x=>x!==id):[...SPEC,id];store.set("cx_specs",SPEC);track("specialty_toggle",{id,on:SPEC.includes(id)});}
const specChips=(filter)=>SPECS.filter(x=>!filter||fold(x[1]).includes(fold(filter))).map(([id,name])=>{const on=SPEC.includes(id);return `<button class="schip${on?" on":""}" data-spec="${id}" data-ev="specialty_chip" aria-pressed="${on}">${on?ic("check"):""}${esc(name)}</button>`;}).join("");
const CH=[["4.1","Terapeutické indikace"],["4.2","Dávkování a způsob podání"],["4.3","Kontraindikace"],["4.4","Zvláštní upozornění a opatření"],["4.5","Interakce s jinými léčivými přípravky"],["4.6","Fertilita, těhotenství a kojení"],["4.7","Účinky na schopnost řídit"],["4.8","Nežádoucí účinky"],["4.9","Předávkování"],["!","Mimořádné situace"]];

function transform(d){
 const a=d.ai_detail||{};const o=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};const arr=v=>Array.isArray(v)?v:[];const s=v=>typeof v==="string"?clean(v):null;const strs=v=>arr(v).filter(x=>typeof x==="string").map(clean);
 const code=d.sukl_code||"";if(!code)return null;
 const interactions=arr(o(a.interakce).interakce).map(it=>{const sev=s(it.zavaznost)||"";return {group:s(it.lek_skupina),severity:sev,high:sev.toLowerCase().startsWith("vysok"),consequence:s(it.clinical_consequence),recommendation:s(it.doporuceni),examples:strs(it.examples),mechanism:s(it.mechanism)};}).sort((x,y)=>(y.high?1:0)-(x.high?1:0));
 const nu=o(o(a.nezadouci_ucinky).nezadouci_ucinky),rep=o(o(a.reprodukce).reprodukce),pred=o(o(a.predavkovani).predavkovani),rs=o(a.rychle_shrnuti);
 const rawName=d.name||"",rawStrength=d.strength||"";
 return {id:code,sukl:code,name:pretty(rawName),fullName:pretty(rawName+" "+rawStrength),strength:rawStrength.replace(/MG/g," mg").trim(),
  form:s(d.form),route:s(d.route),atc:d.atc_code||"",cls:s(d.subtitle)||"",substance:strs(d.active_substance_display).join(", ").toLowerCase(),
  holder:s(d.drzitel_nazev),dispense:s(d.dlp_dispense_type_label),spcUrl:s(d.spc_url),pilUrl:s(d.pil_url),spcRevision:s(d.spc_revision_date),
  quick:{target:s(rs.ceho_dosahnout),start:s(rs.jak_zahajit),monitor:s(rs.jak_monitorovat),caution:s(rs.na_co_si_dat_pozor)},
  contraindications:strs(o(a.kontraindikace).kontraindikace),interactions,
  indications:arr(o(a.terapeuticke_indikace).terapeuticke_indikace).map(x=>({title:s(x.title),text:s(x.description)})),
  warnings:arr(o(a.zvlastni_upozorneni).zvlastni_upozorneni).map(x=>({title:s(x.title),severity:s(x.severity),action:s(x.action),items:strs(x.items)})),
  adverse:{main:s(nu.nejvyznamnejsi),rare:arr(nu.klinicky_vyznamne_vzacne_structured).map(x=>({reaction:s(x.reakce),frequency:s(x.frekvence),action:s(x.co_udelat),why:s(x.proc_dulezite)}))},
  overdose:{antidote:s(o(pred.antidotum).nazev),antidoteNote:s(o(pred.antidotum).rada),text:s(pred.obecny_text),steps:arr(pred.postup).map(x=>({state:s(x.stav),do:s(x.doporuceni)}))},
  pregnancy:{status:s(o(rep.tehotenstvi).status),text:s(o(rep.tehotenstvi).summary),breastfeeding:s(o(rep.kojeni).summary)},
  driving:s(o(o(a.rizeni).rizeni).schopnost_rizeni),
  emergencies:arr(o(a.mimoradne_situace).mimoradne_situace).map(m=>({title:s(m.title),items:arr(m.items).map(x=>({label:s(x.label),text:s(x.text)}))})),
  advice:[]};
}
const fetching={};
async function getCard(id){
 if(CARDS[id])return CARDS[id];
 if(HAS[id]){await loadShard(Number(id)%SHARDS);if(CARDS[id])return CARDS[id];}
 const cached=store.get("cx_card_"+id,null);if(cached){CARDS[id]=cached;return cached;}
 if(fetching[id])return fetching[id];
 fetching[id]=(async()=>{
  try{const r=await fetch(`https://codex11.cz/proxy/cce/api/v1/drugs/by-sukl-code/${id}`);if(!r.ok){track("card_fetch_miss",{drug:id,http:r.status});return null;}
   const d=transform(await r.json());if(!d)return null;CARDS[id]=d;store.set("cx_card_"+id,d);track("card_fetched",{drug:id,ki:d.contraindications.length,int:d.interactions.length});return d;}
  catch(e){track("card_fetch_error",{drug:id,error:String(e)});return null;}
  finally{delete fetching[id];}
 })();
 return fetching[id];
}

/* patient advice generated from the card when no curated advice exists (mirror of iOS PatientAdvice.generated) */
function advice(d){
 if(d.advice&&d.advice.length)return d.advice;
 const out=[];const route=(d.route||"").toLowerCase();
 if(route.includes("perorál"))out.push({icon:"clock",text:"Berte lék podle pokynů lékaře, každý den ve stejnou dobu"});
 else if(/intramusk|subkut|intraven/.test(route))out.push({icon:"clock",text:"Po injekci zůstaňte ještě asi 15 minut v ordinaci"});
 const hi=d.interactions.find(i=>i.high);
 if(hi){const what=hi.examples.slice(0,2).join(", ");out.push({icon:"ban",text:"Bez porady s lékařem neberte "+(what||(hi.group||"jiné léky").toLowerCase())});}
 else if(d.interactions.length)out.push({icon:"ban",text:"Řekněte lékaři o všech lécích, které užíváte"});
 const ki=d.contraindications.join(" ").toLowerCase();
 if(/hypersenzit|přecitliv|alerg/.test(ki))out.push({icon:"alert",text:"Otok obličeje, vyrážka nebo dušnost: hned volejte 155"});
 const r=d.adverse.rare[0]&&d.adverse.rare[0].reaction;if(r)out.push({icon:"droplet",text:`Při příznacích jako ${r.toLowerCase()} se hned ozvěte lékaři`});
 if(d.pregnancy.status==="contraindicated")out.push({icon:"alert",text:"Jste-li těhotná nebo těhotenství plánujete, řekněte to lékaři"});
 const dr=(d.driving||"").toLowerCase();if(dr&&!/neovliv|zanedbateln|není relevant|žádný/.test(dr))out.push({icon:"car",text:"Lék může ovlivnit řízení, buďte za volantem opatrní"});
 if(!out.length)out.push({icon:"alert",text:"Při jakýchkoli nových potížích se ozvěte lékaři"});
 return out.slice(0,5);
}

/* ---------- state + navigation: every screen is its own HTML page ---------- */
const PAGE=document.body.dataset.page, QS=new URLSearchParams(location.search);
const S={tab:document.body.dataset.tab||"",prod:null,drug:null,filter:"all",saved:new Set(store.get("cx_saved",[])),recent:store.get("cx_recent",[])};
const TABURL={leky:"home.html",diag:"diagnozy.html",komb:"kombinace.html",ulo:"saved.html",asist:"assistant.html"};
function pageUrl(v){
 const id=S.prod&&S.prod.id;
 if(v==="card")return `drug.html?id=${encodeURIComponent(id)}`;
 if(v==="spc")return `spc.html?id=${encodeURIComponent(id)}${S.jumpTo?"&ch="+encodeURIComponent(S.jumpTo):""}`;
 if(v==="docs")return `docs.html?id=${encodeURIComponent(id)}`;
 if(v==="settings")return "settings.html";
 if(v==="assistant")return "assistant.html";
 return "home.html";
}
function go(v){location.href=pageUrl(v);}
function back(){
 let same=false;try{same=!!document.referrer&&new URL(document.referrer).origin===location.origin;}catch(e){}
 if(same&&history.length>1){history.back();return;}
 location.href=(PAGE==="spc"||PAGE==="docs")&&QS.get("id")?`drug.html?id=${encodeURIComponent(QS.get("id"))}`:"home.html";
}
const RP=store.get("cx_recent_p",{});
function product(id){return PROD[id]||RP[id]||(CARDS[id]&&{id,name:CARDS[id].name.toUpperCase(),strength:CARDS[id].strength,form:CARDS[id].form||"",route:CARDS[id].route||"",atc:CARDS[id].atc,substance:CARDS[id].substance,holder:CARDS[id].holder||"",rx:true,supplied:true});}
function openProduct(id){
 S.recent=[id,...S.recent.filter(x=>x!==id)].slice(0,5);store.set("cx_recent",S.recent);
 const p=product(id);if(p){RP[id]={id:p.id,name:p.name,strength:p.strength,form:p.form,route:p.route,atc:p.atc,substance:p.substance,holder:p.holder,rx:p.rx,supplied:p.supplied};for(const k of Object.keys(RP))if(!S.recent.includes(k))delete RP[k];store.set("cx_recent_p",RP);}
 track("drug_open",{drug:id});
 location.href=`drug.html?id=${encodeURIComponent(id)}`;
}

/* ---------- home ---------- */
function renderHome(){
 const rec=S.recent.map(product).filter(Boolean);
 $("#recentWrap").hidden=!rec.length;
 $("#recent").innerHTML=rec.map(p=>resultRow(p,"home_recent_tap",false)).join("");
 $("#examples").innerHTML=specExamples().map(e=>`<button class="chip" data-q="${esc(e)}" data-ev="home_example_tap">${esc(e)}</button>`).join("");
}
/* ---------- search: whole SÚKL index in memory, products with a Codex11 card first ---------- */
function search(query,limit){
 const words=fold(query).split(/\s+/).filter(Boolean);if(!words.length)return [];
 const hits=[];for(const p of PRODUCTS){if(words.every(w=>p.search.includes(w))){hits.push(p);if(hits.length>=400)break;}}
 const atc=specATC();hits.sort((a,b)=>{const ea=hasCard(a.id),eb=hasCard(b.id);if(ea!==eb)return ea?-1:1;const sa=atc.some(x=>a.atc.startsWith(x)),sb=atc.some(x=>b.atc.startsWith(x));if(sa!==sb)return sa?-1:1;const pa=a.search.startsWith(words[0]),pb=b.search.startsWith(words[0]);if(pa!==pb)return pa?-1:1;if(a.supplied!==b.supplied)return a.supplied?-1:1;return a.name<b.name?-1:a.name>b.name?1:0;});
 return hits.slice(0,limit||60);
}
function resultRow(p,ev,badges){
 const d=CARDS[p.id],k=d?[d.contraindications.length,d.interactions.length]:HAS[p.id];
 const b=badges&&k?`<span class="badges"><span class="badge dark">${ic("ban")}${k[0]} nepodávat</span><span class="badge">${ic("alert")}${k[1]} interakcí</span></span>`:"";
 return `<button class="row" data-drug="${esc(p.id)}" data-ev="${ev}"><span class="grow"><span class="t" style="display:block">${esc(prodName(p))}</span><span class="s" style="display:block">${esc(p.form)}${p.substance?" · "+esc(p.substance):""}${p.atc?" · "+esc(p.atc):""}</span>${b}</span><span class="chev">${ic("chev")}</span></button>`;
}
let qTimer=null;
/* ---------- inline autocompletion: best drug name, substance or ATC code for the typed prefix ---------- */
let TERMS=null;
function buildTerms(){
 const m=new Map();
 const add=(t,w)=>{t=(t||"").trim();if(t.length<3)return;const k=fold(t);const c=m.get(k);if(c)c.w+=w;else m.set(k,{t,k,w});};
 for(const p of PRODUCTS){
  const w=(hasCard(p.id)?50:1)+(p.supplied?1:0);
  add(pretty(p.name.split(/[\s\/]/)[0]),w);
  const inn=(p.substance||"").split(/[,;]/)[0].trim().split(/[\s\/-]/)[0];add(inn.toLowerCase(),w);
  if(p.atc)add(p.atc,w/2);
 }
 TERMS=[...m.values()].sort((a,b)=>b.w-a.w||a.t.length-b.t.length);
}
function suggest(raw){
 if(raw.length<2||/\s$/.test(raw)||!PRODUCTS.length)return "";
 if(!TERMS)buildTerms();
 const k=fold(raw);
 for(const x of TERMS){if(x.k.length>k.length&&x.k.startsWith(k))return x.t.slice(raw.length);}
 return "";
}
function paintGhost(){
 const q=$("#q"),rest=$("#qrest");if(!q||!rest)return;
 const atEnd=q.selectionStart===q.value.length;
 const r=document.activeElement===q&&atEnd?suggest(q.value):"";
 $("#qtyped").textContent=q.value;rest.textContent=r;
 const g=$("#qghost");g.scrollLeft=q.scrollLeft;
}
function acceptGhost(){
 const r=$("#qrest")&&$("#qrest").textContent;if(!r)return false;
 const q=$("#q");q.value+=r;track("search_suggestion_accept",{q:q.value});doSearch();paintGhost();
 q.focus({preventScroll:true});q.setSelectionRange(q.value.length,q.value.length);return true;
}
function suggestList(raw){
 if(raw.length<2||!PRODUCTS.length)return [];
 if(!TERMS)buildTerms();const k=fold(raw);const out=[];
 for(const x of TERMS){if(x.k.length>k.length&&x.k.startsWith(k)){out.push(x.t);if(out.length===5)break;}}
 return out;
}
function paintSugg(){
 const el=$("#sugg");if(!el)return;const q=$("#q");const raw=q.value.trim();
 const list=document.activeElement===q?suggestList(raw):[];
 el.hidden=!list.length;
 el.innerHTML=list.map(t=>`<button class="row srow" data-sugg="${esc(t)}" data-ev="search_suggestion_tap">${ic("search")}<span class="grow">${esc(t)}</span></button>`).join("");
}
function doSearch(){
 const raw=$("#q").value.trim();$("#qx").hidden=!raw;paintSugg();const sub=$("#homeSub");if(sub)sub.hidden=!!raw;
 if(!PRODUCTS.length){$("#homeIdle").hidden=!!raw;$("#qinfo").hidden=!raw;$("#qinfo").textContent="Načítám databázi SÚKL…";return;}
 const t0=performance.now();const res=search(raw);const ms=Math.round(performance.now()-t0);
 const word=n=>n===1?"přípravek":n<5?"přípravky":"přípravků";
 $("#homeIdle").hidden=!!raw;$("#qinfo").hidden=!raw&&!!PRODUCTS.length;
 try{sessionStorage.setItem("cx_q",raw);}catch(e){}
 $("#qinfo").textContent=raw?(res.length?`${res.length===60?"60+":res.length} ${word(res.length)} z ${PRODUCTS.length.toLocaleString("cs-CZ")} v databázi SÚKL`:"Nic jsme nenašli. Zkuste látku nebo ATC kód."):`Hledejte v ${PRODUCTS.length.toLocaleString("cs-CZ")} přípravcích SÚKL podle názvu, látky, ATC nebo kódu SÚKL.`;
 $("#results").hidden=!res.length;
 $("#results").innerHTML=res.map(p=>resultRow(p,"search_result_tap",true)).join("");
 try{sessionStorage.setItem("cx_res",JSON.stringify({q:raw,info:$("#qinfo").textContent,html:$("#results").innerHTML}));}catch(e){}
 clearTimeout(qTimer);if(raw)qTimer=setTimeout(()=>track("search_query",{q:raw,results:res.length,ms}),600);
}

/* ---------- drug card ---------- */
const TABS=[["s43","Nepodávat"],["s45","Interakce"],["s42","Dávkování"]];
const kiItem=t=>`<div class="item"><span class="dot"></span><div class="t">${esc(t)}</div></div>`;
const intItem=(x,hollow,short)=>`<div class="item"><span class="dot${hollow?" hollow":""}"></span><div><div class="t">${esc(x.group)}</div><div class="note">${esc(short?x.consequence:x.recommendation)}</div></div></div>`;
const quickRows=q=>[["Cíl",q.target],["Zahájení",q.start],["Kontroly",q.monitor],["Pozor",q.caution]].filter(x=>x[1]);
function renderCard(){
 const p=S.prod,d=S.drug;const nt=$("#navTitle");if(nt)nt.textContent=d?d.name:pretty(p.name);
 $("#btnSave").innerHTML=ic("bookmark",S.saved.has(p.id)?"fill:currentColor":"");
 $("#btnPatient").hidden=!d;$("[data-go=spc]").hidden=!d;
 $("#cardTabs").innerHTML=d?TABS.map(([id,l],i)=>`<button class="chip${i===0?" on":""}" data-jump="${id}" data-ev="card_section_tap">${l}</button>`).join(""):"";
 if(!d){
  $("#cardBody").innerHTML=`<div class="dhead"><h1>${esc(prodName(p))}</h1><p class="sub">${esc(p.form)}${p.route?" · "+esc(p.route.toLowerCase()):""} · ${p.rx?"Rx":"volně"}</p><div class="meta">${p.atc?`<span>ATC ${esc(p.atc)}</span>`:""}<span>SÚKL ${esc(p.id)}</span></div></div>
  ${S.loading?`<div class="spin" role="status" aria-label="Načítám"></div><p class="hint" style="text-align:center;margin:0">Načítám kartu Codex11…</p>`:
  `<section class="card"><div class="shead">${ic("file")}<div class="grow"><div class="t">Karta Codex11 zatím není</div><div class="s">Kontraindikace a interakce najdete v SPC</div></div></div></section>
  <section class="card" style="gap:6px"><div class="glabel" style="color:var(--mute)">ÚČINNÁ LÁTKA</div><div style="font-size:17px">${esc(p.substance||"-")}</div><hr style="margin:8px 0"><div class="glabel" style="color:var(--mute)">DRŽITEL</div><div style="font-size:17px">${esc(p.holder||"-")}</div></section>`}
  <div class="list">${docRows(p.id)}</div>`;
  return;
 }
 const hi=d.interactions.filter(x=>x.high),lo=d.interactions.filter(x=>!x.high);const q=d.quick||{};const qr=quickRows(q);
 $("#cardBody").innerHTML=`
 <div class="dhead"><h1>${esc(d.fullName)}</h1><p class="sub">${esc(d.form||"")} · ${esc((d.route||"").toLowerCase())} · ${d.dispense&&d.dispense.includes("předpis")?"Rx":"volně"}</p><div class="meta"><span>${esc((d.cls||"").split(",")[0])}</span><span>ATC ${esc(d.atc)}</span><span>SÚKL ${esc(d.sukl)}</span></div></div>
 <section class="card inv" id="s43"><div class="shead">${ic("ban")}<div class="grow"><div class="t">Nepodávat</div><div class="s">Kontraindikace · ${d.contraindications.length}</div></div><span class="sec">4.3</span></div><hr>${d.contraindications.slice(0,6).map(kiItem).join("")||`<div class="note">Bez kontraindikací v databázi.</div>`}${d.contraindications.length>6?`<button class="more" data-chap="4.3" data-ev="card_all_ki_tap" style="color:#fff">Všech ${d.contraindications.length} kontraindikací ${ic("chev")}</button>`:""}</section>
 <section class="card" id="s45"><div class="shead">${ic("alert")}<div class="grow"><div class="t">Interakce</div><div class="s">${d.interactions.length} skupin · nejdřív nejrizikovější</div></div><span class="sec">4.5</span></div><hr>
  ${hi.length?`<div class="glabel">VYSOKÉ RIZIKO · ${hi.length}</div>${hi.map(x=>intItem(x,false,true)).join("")}${lo.length?"<hr>":""}`:""}
  ${lo.length?`<div class="glabel">LZE, ALE SLEDOVAT · ${lo.length}</div>${lo.slice(0,5).map(x=>intItem(x,true,false)).join("")}`:""}
  ${d.interactions.length?`<button class="more" data-chap="4.5" data-ev="card_all_int_tap">Všech ${d.interactions.length} interakcí ${ic("chev")}</button>`:`<div class="note">Bez interakcí v databázi.</div>`}</section>
 <section class="card" id="s42"><div class="shead">${ic("clock")}<div class="grow"><div class="t">Dávkování</div><div class="s">Rychlé shrnutí ze SPC</div></div><span class="sec">4.2</span></div><hr>
  ${qr.map(([l,t])=>`<div><div class="glabel" style="margin-bottom:3px">${l.toUpperCase()}</div><div style="font-size:16px;line-height:1.5">${md(t)}</div></div>`).join("")||`<div class="note">Dávkování najdete v SPC.</div>`}</section>
 <button class="card" data-go="spc" data-ev="card_full_spc_tap" style="flex-direction:row;align-items:center">${ic("file")}<span class="grow"><b style="display:block;font-size:17px">Celé SPC podle kapitol</b><span class="note">4.1 až 4.9 · mimořádné situace</span></span><span class="chev">${ic("chev")}</span></button>
 <p class="hint" style="margin:0">Zdroj: databáze Codex11 z SPC SÚKL${d.spcRevision?`, revize ${esc(d.spcRevision.split("-").reverse().join(". "))}`:""}.</p>`;
 requestAnimationFrame(()=>document.documentElement.style.setProperty("--stick",($("#cardSticky").offsetHeight+10)+"px"));
}
function onScroll(){
 if(PAGE==="drug"&&S.drug){
  const st=$("#cardSticky"),y=SC.scrollTop;st.classList.toggle("shadow",y>4);
  let cur="s43";for(const [id] of TABS){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<st.offsetHeight+60)cur=id;}
  document.querySelectorAll("#cardTabs .chip").forEach(c=>c.classList.toggle("on",c.dataset.jump===cur));
 }
 if(PAGE==="spc"&&S.drug&&!S.jumping){
  const st=$("#spcSticky");st.classList.toggle("shadow",SC.scrollTop>4);
  let cur=CH[0][0];for(const [n] of CH){const el=document.getElementById("ch-"+n);if(el&&el.getBoundingClientRect().top<st.offsetHeight+80)cur=n;}
  if((SC.clientHeight+SC.scrollTop)>=SC.scrollHeight-4)cur=CH[CH.length-1][0];
  setRail(cur);
 }
}
function docRows(id){
 return [["spc","SPC","Souhrn údajů o přípravku"],["pil","PIL","Příbalová informace"],["obal","OBAL","Text na obalu"]].map(([t,n,l])=>`<a class="row" href="${DOC(id,t)}" target="_blank" rel="noopener" data-ev="doc_open_${t}"><span class="num">${n}</span><span class="grow" style="font-size:16px;font-weight:500">${l}</span><span class="chev">${ic("ext","width:17px;height:17px")}</span></a>`).join("");
}

/* ---------- patient sheet ---------- */
function summaryText(d){
 const plain=s=>(s||"").replace(/\*\*/g,"");const L=[d.fullName,`${d.form||""} · ${(d.route||"").toLowerCase()}`,""];
 if(d.quick.start)L.push("Jak užívat:",plain(d.quick.start),"");
 if(d.quick.monitor)L.push("Kontroly:",plain(d.quick.monitor),"");
 const a=advice(d);if(a.length){L.push("Co dodržovat:",...a.map(x=>"• "+x.text),"");}
 const hi=d.interactions.filter(i=>i.high).map(i=>i.group).filter(Boolean);if(hi.length){L.push("Bez porady s lékařem nekombinujte s:",...hi.map(x=>"• "+x),"");}
 L.push("Zdroj: Codex11, SPC SÚKL. Řiďte se pokyny svého lékaře.");return L.join("\n");
}
function openSheet(){
 const d=S.drug;$("#shT").textContent="Co říct pacientovi";$(".sheet .foot").hidden=false;$("#adv").innerHTML=advice(d).map(a=>`<div class="adv"><span class="ibox">${ic(IC[a.icon]?a.icon:"alert")}</span><span>${esc(a.text)}</span></div>`).join("");
 const bd=$("#bd"),sh=$("#sheet");bd.hidden=false;sh.hidden=false;requestAnimationFrame(()=>{bd.classList.add("show");sh.classList.add("show");});
 track("patient_sheet_open",{drug:d.sukl});
}
function closeSheet(){const bd=$("#bd"),sh=$("#sheet");bd.classList.remove("show");sh.classList.remove("show");setTimeout(()=>{bd.hidden=true;sh.hidden=true;},280);}
async function shareSummary(){
 const t=summaryText(S.drug);
 try{if(navigator.share){await navigator.share({title:S.drug.fullName,text:t});track("patient_share_done",{drug:S.drug.sukl,via:"share"});return;}}catch(e){if(e&&e.name==="AbortError")return;}
 try{await navigator.clipboard.writeText(t);toast("Zkopírováno do schránky");track("patient_share_done",{drug:S.drug.sukl,via:"clipboard"});}catch(e){toast("Sdílení není dostupné");}
}

/* ---------- SPC: one long scroll, rail follows ---------- */
function chapBody(d,num){
 const box=(t)=>`<div class="card"><div class="prose">${t}</div></div>`;
 if(num==="4.1")return d.indications.map(i=>`<div class="card"><b style="font-size:17px">${esc(i.title)}</b><div class="prose" style="color:var(--mid)">${esc(i.text)}</div></div>`).join("")||box("Bez údajů.");
 if(num==="4.2"){const r=quickRows(d.quick||{});return `<div class="card">${r.map(([l,t])=>`<div><div class="glabel" style="margin-bottom:3px">${l.toUpperCase()}</div><div class="prose">${md(t)}</div></div>`).join("")||`<div class="note">Dávkování najdete v SPC.</div>`}</div>`;}
 if(num==="4.3")return `<div class="card inv">${d.contraindications.map(kiItem).join("")||"Bez údajů."}</div>`;
 if(num==="4.4")return d.warnings.map(w=>`<div class="card"><b style="font-size:17px">${esc(w.title)}</b>${w.items.map(t=>`<div class="item"><span class="dot"></span><div class="prose">${esc(t)}</div></div>`).join("")}${w.action?`<div class="act">→ ${esc(w.action)}</div>`:""}</div>`).join("")||box("Bez zvláštních upozornění v databázi.");
 if(num==="4.5"){const f=S.filter;const hi=d.interactions.filter(x=>x.high).length;const list=d.interactions.filter(x=>f==="all"||(f==="ne"?x.high:!x.high));
  return `<div class="chips"><button class="chip sm${f==="all"?" on":""}" data-filter="all" data-ev="int_filter">Vše ${d.interactions.length}</button><button class="chip sm${f==="ne"?" on":""}" data-filter="ne" data-ev="int_filter">Vysoké riziko ${hi}</button><button class="chip sm${f==="so"?" on":""}" data-filter="so" data-ev="int_filter">Sledovat ${d.interactions.length-hi}</button></div>
  <div class="list">${list.map(x=>`<div class="irow"><span class="tag${x.high?" ne":""}">${x.high?"VYSOKÉ":"SLEDOVAT"}</span><div class="grow"><div style="font-size:17px;font-weight:600">${esc(x.group)}</div>${x.examples.length?`<div class="note">${esc(x.examples.slice(0,6).join(", "))}</div>`:""}<div class="note">${esc(x.consequence)}</div>${x.recommendation?`<div class="act">→ ${esc(x.recommendation)}</div>`:""}</div></div>`).join("")||`<div class="irow note">Bez interakcí.</div>`}</div>`;}
 if(num==="4.6"){const p=d.pregnancy;return `<div class="card${p.status==="contraindicated"?" inv":""}"><b style="font-size:17px">Těhotenství</b><div class="prose">${esc(p.text||"Bez údajů.")}</div></div><div class="card"><b style="font-size:17px">Kojení</b><div class="prose">${esc(p.breastfeeding||"Bez údajů.")}</div></div>`;}
 if(num==="4.7")return box(esc(d.driving||"Bez údajů."));
 if(num==="4.8")return `<div class="card"><b style="font-size:17px">Nejvýznamnější</b><div class="prose">${esc(d.adverse.main||"Bez údajů.")}</div></div>${d.adverse.rare.map(r=>`<div class="card"><div class="shead"><b class="grow" style="font-size:17px">${esc(r.reaction)}</b>${r.frequency?`<span class="cnt">${esc(r.frequency)}</span>`:""}</div>${r.why?`<div class="note">${esc(r.why)}</div>`:""}${r.action?`<div class="act">→ ${esc(r.action)}</div>`:""}</div>`).join("")}`;
 if(num==="4.9"){const o=d.overdose;return `${o.antidote?`<div class="card inv"><b style="font-size:17px">Antidotum: ${esc(o.antidote)}</b>${o.antidoteNote?`<div class="note">${esc(o.antidoteNote)}</div>`:""}</div>`:""}<div class="card"><div class="prose">${esc(o.text||"Bez údajů.")}</div>${o.steps.map(s=>`<div><b style="font-size:16px">${esc(s.state)}</b><div class="act">→ ${esc(s.do)}</div></div>`).join("")}</div>`;}
 if(num==="!")return d.emergencies.map(e=>`<div class="card"><b style="font-size:17px">${esc(e.title)}</b>${e.items.map(i=>`<div><div class="glabel" style="color:var(--mute)">${({kdy_zpozornet:"KDY ZPOZORNĚT",co_overit:"CO OVĚŘIT",co_udelat:"CO UDĚLAT",kam_dal:"DALŠÍ POSTUP"})[i.label]||""}</div><div class="prose">${esc(i.text)}</div></div>`).join("")}</div>`).join("")||box("Bez mimořádných situací v databázi.");
 return "";
}
function renderSpc(){
 const d=S.drug;$("#spcDrug").textContent=d.fullName;
 $("#rail").innerHTML=CH.map(([n])=>`<button data-rail="${n}" data-ev="spc_rail_tap">${n}</button>`).join("");
 $("#spcBody").innerHTML=CH.map(([n,t])=>`<section class="chap" id="ch-${n}"><div><div class="n">${n==="!"?"Mimořádné":n}</div><h2>${esc(t)}</h2></div>${chapBody(d,n)}${n!=="!"?`<a class="more" href="${DOC(d.sukl,"spc")}" target="_blank" rel="noopener" data-ev="spc_original_tap" style="color:var(--mute)">Původní text v SPC ${ic("ext","width:15px;height:15px")}</a>`:""}</section>`).join("");
 setRail(CH[0][0]);
 requestAnimationFrame(()=>document.documentElement.style.setProperty("--stickc",($("#spcSticky").offsetHeight+12)+"px"));
}
function setRail(n){document.querySelectorAll("#rail button").forEach(b=>{const on=b.dataset.rail===n;if(on&&!b.classList.contains("on")){const r=b.parentElement;r.scrollTo({left:b.offsetLeft-(r.clientWidth-b.offsetWidth)/2,behavior:"smooth"});}b.classList.toggle("on",on);});}
function jumpChap(n,smooth){
 const el=document.getElementById("ch-"+n);if(!el)return;S.jumping=true;setRail(n);
 const y=el.getBoundingClientRect().top+SC.scrollTop-$("#spcSticky").offsetHeight-8;
 SC.scrollTo({top:y,behavior:smooth&&!matchMedia("(prefers-reduced-motion:reduce)").matches?"smooth":"auto"});
 clearTimeout(S.jt);S.jt=setTimeout(()=>{S.jumping=false;},700);
}
function chapText(d,n){
 const m={"4.1":d.indications.map(i=>i.title+" "+i.text),"4.2":Object.values(d.quick||{}),"4.3":d.contraindications,"4.4":d.warnings.map(w=>w.title+" "+w.items.join(" ")),"4.5":d.interactions.map(i=>i.group+" "+i.examples.join(" ")+" "+i.consequence),"4.6":[d.pregnancy.text,d.pregnancy.breastfeeding],"4.7":[d.driving],"4.8":[d.adverse.main,...d.adverse.rare.map(r=>r.reaction)],"4.9":[d.overdose.text,d.overdose.antidote],"!":d.emergencies.map(e=>e.title)};
 return (m[n]||[]).join(" ");
}
function renderDocs(){
 const d=S.drug;$("#docsDrug").textContent=d.fullName;const q=fold($("#tq").value.trim());
 const cnt=n=>n==="4.3"?`<span class="cnt dark">${d.contraindications.length}</span>`:n==="4.5"?`<span class="cnt">${d.interactions.length}</span>`:"";
 $("#toc").innerHTML=CH.filter(([n,t])=>!q||fold(n+" "+t+" "+chapText(d,n)).includes(q)).map(([n,t])=>`<button class="row" data-chap="${n}" data-ev="toc_chapter_tap"><span class="num${n==="4.3"?" dark":""}">${n}</span><span class="grow" style="font-size:16px;font-weight:500">${esc(t)}</span>${cnt(n)}<span class="chev">${ic("chev","width:17px;height:17px")}</span></button>`).join("")||`<div class="row hint">Nic nenalezeno</div>`;
 $("#docs").innerHTML=docRows(d.sukl);
}

/* ---------- settings ---------- */
function renderSettings(){
 $("#settingsBody").innerHTML=`<div class="label">Obor</div>
 <div class="schips" id="specList">${specChips("")}</div>
 <p class="hint" style="margin:0">Podle oboru seřadíme léky a nabídneme příklady na záložce Léky. Lze vybrat více oborů.</p>
 <div class="label">Offline databáze</div>
 <div class="card"><div class="shead">${ic("checkc")}<div class="grow"><div class="t" style="font-size:20px">Databáze nainstalována</div></div></div>
 <div class="note">${PRODUCTS.length.toLocaleString("cs-CZ")} léků SÚKL · vydání ${esc(BATCH)}. Hledání funguje okamžitě i bez internetu.</div></div>
 <div class="label">Siri a Zkratky</div>
 <div class="card" style="gap:10px"><div class="shead">${ic("audio")}<b>„Hledej lék v Codex11“</b></div><div class="shead">${ic("pill")}<b>„Otevři Warfarin v Codex11“</b></div><div class="note">Hledat můžete i hlasem přes diktování na klávesnici.</div></div>`;
}

/* ---------- assistant (mirror of iOS AssistantEngine) ---------- */
let CHAT=store.get("cx_chat",[]);
const SUGGEST=["Co nekombinovat s warfarinem?","Warfarin a ibuprofen","Dávkování Eliquis","Concor v těhotenství","Kdy nepodávat Xarelto?","Co říct pacientovi u Tritace?"];
let CHATS=store.get("cx_chats",[]);
function archiveChat(){if(CHAT.length){CHATS=[{at:Date.now(),title:(CHAT.find(m=>m.me)||{}).text||"Chat",msgs:CHAT},...CHATS].slice(0,30);store.set("cx_chats",CHATS);}}
function openHistory(){
 $("#shT").textContent="Historie chatů";$(".sheet .foot").hidden=true;
 const day=t=>{const d=new Date(t),n=new Date();const k=x=>x.toDateString();if(k(d)===k(n))return "Dnes";const y=new Date(n-864e5);if(k(d)===k(y))return "Včera";return d.toLocaleDateString("cs-CZ");};
 let last="";$("#adv").innerHTML=CHATS.length?CHATS.map((c,i)=>{const g=day(c.at);const h=g!==last?`<div class="label" style="padding-top:12px">${g}</div>`:"";last=g;return h+`<button class="row" data-chat="${i}" data-ev="assistant_open_history">${ic("msg")}<span class="grow t" style="font-size:16px;font-weight:500">${esc(c.title)}</span></button>`;}).join(""):`<p class="sub">Zatím žádné chaty.</p>`;
 const bd=$("#bd"),sh=$("#sheet");bd.hidden=false;sh.hidden=false;requestAnimationFrame(()=>{bd.classList.add("show");sh.classList.add("show");});
}
function intent(q){const f=fold(q);const has=k=>k.some(x=>f.includes(x));
 if(has(["kontraind","nepodav","nesmi","kdy ne"]))return "ki";if(has(["interak","kombin","s cim","dohromady","spolu"]))return "int";
 if(has(["davk","jak uzivat","kolik","inr","zahaj"]))return "dose";if(has(["tehot","kojen","fertil"]))return "preg";
 if(has(["rizen","ridit","volant"]))return "drive";if(has(["nezadouc","vedlejs"]))return "adv";if(has(["predavk","antidot"]))return "over";
 if(has(["pacient","rict","rady"]))return "pat";return "sum";}
function mentioned(q){
 const stop=new Set(["mohu","nebo","leku","kdy","jake","jaky","dohromady","spolu","nekombinovat","kombinovat","davkovani","nepodavat","pacientovi"]);
 const words=fold(q).split(/[^a-z0-9]+/).filter(w=>w.length>=4&&!stop.has(w));const out=[];
 for(const w of words){const stem=w.slice(0,Math.max(4,w.length-2));
  const c=Object.values(CARDS).find(d=>fold(d.name).startsWith(stem)||fold(d.substance).includes(stem));
  if(c){if(!out.some(p=>p.id===c.id))out.push(product(c.id));continue;}
  const match=p=>p.search.startsWith(stem)||fold(p.substance).includes(stem);
  const p=PRODUCTS.find(p=>HAS[p.id]&&match(p))||PRODUCTS.find(p=>p.supplied&&match(p));
  if(p&&!out.some(x=>x.name===p.name))out.push(p);}
 return out;}
const CLASS=[["M01A",["nsaid","nesteroid"]],["N02BA",["kyselina acetylsal","salicyl"]],["B01AC",["antiagreg","destick"]],["B01AA",["antikoag","kumarin"]],["B01AF",["antikoag","inhibitor faktoru xa"]],["B01AE",["antikoag","inhibitor trombinu"]],["C01BD",["antiarytm","amiodaron"]],["C07",["betablok","beta-blok"]],["C09A",["ace"]],["C09C",["sartan"]],["C10AA",["statin","hmg-coa"]],["C03C",["diuretik","klickov"]],["C03D",["draslik","kalium"]],["J01",["antibiot"]],["J02",["azol","antimykot"]],["N06AB",["ssri","serotonin"]]];
const classKeys=atc=>CLASS.filter(([p])=>(atc||"").startsWith(p)).flatMap(x=>x[1]);
const keysOf=arr=>arr.flatMap(s=>fold(s).split(/[^a-z0-9]+/)).filter(w=>w.length>=5).map(w=>w.slice(0,6));
async function answer(q){
 const found=mentioned(q);const it=intent(q);
 if(!found.length)return {text:"Nenašel jsem v otázce žádný lék. Napište název nebo účinnou látku, například „Co nekombinovat s warfarinem?“"};
 const p=found[0];const a=await getCard(p.id);
 if(!a)return {text:`${prodName(p)}: karta Codex11 není k dispozici. Otevřete SPC.`,blocks:[{title:prodName(p),lines:[p.substance,"ATC "+p.atc],drug:p.id}]};
 if(found.length>=2){
  const bp=found[1];const b=await getCard(bp.id);
  const hits=(d,keys)=>d.interactions.filter(i=>{const t=fold([i.group||"",...i.examples].join(" "));return keys.some(k=>t.includes(k));});
  let f=hits(a,keysOf([bp.name,bp.substance,...(b?[b.substance,b.name]:[])]).concat(classKeys(bp.atc)));
  if(!f.length&&b)f=hits(b,keysOf([a.name,a.substance]).concat(classKeys(a.atc)));
  const title=`${a.name} + ${b?b.name:pretty(bp.name)}`;
  if(!f.length)return {text:`${title}: v databázi Codex11 jsem interakci nenašel. Přesto ověřte v SPC, kapitola 4.5.`,blocks:[{title:"Interakce nenalezena",lines:["Zkontrolováno v kartách obou léků."],drug:a.id,chap:"4.5"}]};
  return {text:f.some(i=>i.high)?`${title}: pozor, vysoké riziko.`:`${title}: lze, ale sledovat.`,blocks:f.map(i=>({title:i.group||"Interakce",lines:[i.consequence,i.recommendation&&"→ "+i.recommendation].filter(Boolean),danger:i.high,drug:a.id,chap:"4.5"}))};
 }
 const hi=a.interactions.filter(i=>i.high),lo=a.interactions.filter(i=>!i.high);
 switch(it){
  case "ki":return {text:`${a.fullName}: kdy nepodávat.`,blocks:[{title:`Nepodávat · ${a.contraindications.length}`,lines:a.contraindications,danger:true,drug:a.id,chap:"4.3"}]};
  case "int":return {text:`${a.fullName}: ${a.interactions.length} skupin interakcí, nejdřív nejrizikovější.`,blocks:[hi.length&&{title:"Vysoké riziko",lines:hi.map(i=>`${i.group}: ${i.recommendation||i.consequence||""}`),danger:true,drug:a.id,chap:"4.5"},lo.length&&{title:"Lze, ale sledovat",lines:lo.slice(0,5).map(i=>`${i.group}: ${i.recommendation||""}`),drug:a.id,chap:"4.5"}].filter(Boolean)};
  case "dose":{const r=quickRows(a.quick).map(([l,t])=>`${l}: ${t.replace(/\*\*/g,"")}`);return {text:`${a.fullName}: dávkování podle SPC.`,blocks:[{title:"Dávkování",lines:r.length?r:["Viz SPC, kapitola 4.2."],drug:a.id,chap:"4.2"}]};}
  case "preg":return {text:`${a.fullName}: těhotenství a kojení.`,blocks:[{title:"Těhotenství a kojení",lines:[a.pregnancy.text,a.pregnancy.breastfeeding].filter(Boolean),danger:a.pregnancy.status==="contraindicated",drug:a.id,chap:"4.6"}]};
  case "drive":return {text:`${a.fullName}: řízení vozidel.`,blocks:[{title:"Řízení",lines:[a.driving||"Bez údajů."],drug:a.id,chap:"4.7"}]};
  case "adv":return {text:`${a.fullName}: nežádoucí účinky.`,blocks:[{title:"Nežádoucí účinky",lines:[a.adverse.main,...a.adverse.rare.map(r=>`${r.reaction}: ${r.action||""}`)].filter(Boolean),drug:a.id,chap:"4.8"}]};
  case "over":return {text:`${a.fullName}: předávkování.`,blocks:[{title:"Předávkování",lines:[a.overdose.antidote&&"Antidotum: "+a.overdose.antidote,a.overdose.text].filter(Boolean),danger:true,drug:a.id,chap:"4.9"}]};
  case "pat":return {text:`${a.fullName}: co říct pacientovi.`,blocks:[{title:"Co říct pacientovi",lines:advice(a).map(x=>x.text),drug:a.id}]};
  default:return {text:`${a.fullName} · ${(a.cls||"").split(",")[0]}`,blocks:[{title:`Nepodávat · ${a.contraindications.length}`,lines:a.contraindications.slice(0,3),danger:true,drug:a.id,chap:"4.3"},{title:`Interakce · ${a.interactions.length}`,lines:hi.slice(0,3).map(i=>i.group),drug:a.id,chap:"4.5"}]};
 }
}
function renderChat(){
 const m=$("#msgs");
 if(!CHAT.length){m.innerHTML=`<div class="stack" style="padding-top:4px;gap:16px"><p class="sub" style="margin:0">Zeptejte se na lék. Odpovídám z databáze Codex11 a SPC SÚKL, i bez internetu.</p><div class="label">Zkuste například</div><div class="chips">${SUGGEST.map(x=>`<button class="chip" data-ask="${esc(x)}" data-ev="assistant_suggestion_tap">${esc(x)}</button>`).join("")}</div></div>`;return;}
 m.innerHTML=CHAT.map(x=>x.me?`<div class="bub me">${esc(x.text)}</div>`:`<div class="bub ai">${esc(x.text)}</div>${(x.blocks||[]).map(b=>`<div class="blk${b.danger?" danger":""}"><b>${esc(b.title)}</b>${b.lines.map(l=>`<div class="l">${esc(l)}</div>`).join("")}${b.drug?`<button class="more" data-drug="${esc(b.drug)}" ${b.chap?`data-open-chap="${b.chap}"`:""} data-ev="assistant_block_open">${b.chap?"Otevřít SPC "+b.chap:"Otevřít kartu"} ${ic("chev")}</button>`:""}</div>`).join("")}`).join("")+(S.thinking?`<div class="bub ai" style="color:var(--mute)">Hledám…</div>`:"");
 requestAnimationFrame(()=>SC.scrollTo(0,SC.scrollHeight));
}
async function ask(q){
 q=q.trim();if(!q||S.thinking)return;CHAT.push({me:true,text:q});S.thinking=true;renderChat();$("#ain").value="";$("#asend").disabled=true;
 track("assistant_ask",{q});
 const r=await answer(q);S.thinking=false;CHAT.push({me:false,text:r.text,blocks:r.blocks||[]});store.set("cx_chat",CHAT.slice(-40));renderChat();
}

/* ---------- tabs ---------- */
const TABDEF=[["leky","pill","Léky"],["diag","clip","Diagnózy"],["komb","layers","Kombinace"],["ulo","bookmark","Uložené"],["asist","sparkles","Asistent"]];
function renderTabbars(){document.querySelectorAll("[data-tabbar]").forEach(n=>{n.innerHTML=TABDEF.map(([id,i,l])=>`<button class="tab${S.tab===id?" on":""}" data-tab="${id}" data-ev="tabbar_tap">${ic(i)}${l}</button>`).join("");});}
function renderOther(){
 if(S.tab==="ulo"){const list=[...S.saved].map(product).filter(Boolean);
  $("#otherBody").innerHTML=list.length?`<div class="list">${list.map(p=>resultRow(p,"saved_open",false)).join("")}</div>`:`<p class="sub" style="margin:0">Zatím nic. Na kartě léku uložíte lék ikonou záložky.</p>`;return;}
 const icon=S.tab==="komb"?"layers":"clip";
 $("#otherBody").innerHTML=`<div class="card" style="gap:8px">${ic(icon,"width:28px;height:28px")}<div class="prose" style="color:var(--mute)">Tuto část připravujeme. V prototypu je hotová záložka Léky.</div></div>`;
}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
 const b=e.target.closest("button,a[data-ev]");if(!b)return;
 if(b.dataset.ev)track(b.dataset.ev,{label:(b.textContent||b.getAttribute("aria-label")||"").trim().slice(0,40),drug:S.prod&&S.prod.id});
 if(b.tagName==="A")return;
 if(b.hasAttribute("data-back")){back();return;}
 if(b.dataset.q!=null){$("#q").value=b.dataset.q;doSearch();return;}
 if(b.dataset.drug){if(b.dataset.openChap){S.prod={id:b.dataset.drug};S.jumpTo=b.dataset.openChap;go("spc");return;}openProduct(b.dataset.drug);return;}
 if(b.dataset.chap){S.jumpTo=b.dataset.chap;if(PAGE==="docs"){location.replace(pageUrl("spc"));return;}go("spc");return;}
 if(b.dataset.rail){jumpChap(b.dataset.rail,true);return;}
 if(b.dataset.go){go(b.dataset.go);return;}
 if(b.dataset.jump){const el=document.getElementById(b.dataset.jump);if(el)SC.scrollTo({top:el.getBoundingClientRect().top+SC.scrollTop-$("#cardSticky").offsetHeight-10,behavior:"smooth"});return;}
 if(b.dataset.filter){S.filter=b.dataset.filter;const y=SC.scrollTop;renderSpc();SC.scrollTo(0,y);return;}
 if(b.dataset.tab){if(b.dataset.tab!==S.tab||PAGE!=="home")location.href=TABURL[b.dataset.tab]||"home.html";return;}
 if(b.dataset.ask){ask(b.dataset.ask);return;}
 if(b.id==="btnPatient"){openSheet();return;}
 if(b.id==="shX"){closeSheet();return;}
 if(b.id==="shShare"){shareSummary();return;}
 if(b.id==="qx"){$("#q").value="";doSearch();$("#q").focus({preventScroll:true});return;}
 if(b.id==="asend"){ask($("#ain").value);return;}
 if(b.id==="newChat"){archiveChat();CHAT=[];store.set("cx_chat",CHAT);renderChat();return;}
 if(b.id==="chatHistory"){openHistory();return;}
 if(b.dataset.chat){const c=CHATS[+b.dataset.chat];if(c){archiveChat();CHATS=CHATS.filter(x=>x!==c);store.set("cx_chats",CHATS);CHAT=c.msgs;store.set("cx_chat",CHAT);closeSheet();renderChat();}return;}
 if(b.dataset.sugg){$("#q").value=b.dataset.sugg;$("#q").blur();doSearch();$("#sugg").hidden=true;track("search_suggestion_accept",{q:b.dataset.sugg});return;}
 if(b.dataset.spec){toggleSpec(b.dataset.spec);const l=$("#specList");if(l)l.innerHTML=specChips($("#specQ")?$("#specQ").value:"");const go=$("#specGo");if(go)go.disabled=!SPEC.length;return;}
 if(b.id==="specGo"){track("specialty_done",{ids:SPEC.join(",")});$("#onboard").remove();renderHome();return;}
 if(b.id==="btnSave"){const id=S.prod.id;S.saved.has(id)?S.saved.delete(id):S.saved.add(id);store.set("cx_saved",[...S.saved]);const on=S.saved.has(id);b.innerHTML=ic("bookmark",on?"fill:currentColor":"");toast(on?"Uloženo":"Odebráno z uložených");track("card_bookmark_toggle",{drug:id,saved:on});return;}
});
const on=(sel,ev,fn)=>{const el=$(sel);if(el)el.addEventListener(ev,fn);};
const isText=el=>!!el&&el.matches&&el.matches("input,textarea");
/* Keyboard open (visual viewport shrinks, not pinch zoom): keep the tab bar under the keyboard */
function kbCheck(){const v=window.visualViewport;if(!v)return;const open=v.scale<1.05&&window.innerHeight-v.height>120&&isText(document.activeElement);document.body.classList.toggle("kbv",open);}
if(window.visualViewport){visualViewport.addEventListener("resize",kbCheck);visualViewport.addEventListener("scroll",kbCheck);}
document.addEventListener("focusin",e=>{if(isText(e.target))document.body.classList.add("kb");});
document.addEventListener("focusout",()=>{setTimeout(()=>{if(!isText(document.activeElement)){document.body.classList.remove("kb");document.body.classList.remove("kbv");}},50);});
on("#bd","click",closeSheet);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#sheet").hidden)closeSheet();});
on("#q","input",doSearch);
on("#q","keydown",e=>{
 if((e.key==="Tab"||e.key==="ArrowRight")&&$("#qrest")&&$("#qrest").textContent&&$("#q").selectionStart===$("#q").value.length){e.preventDefault();acceptGhost();return;}
 if(e.key==="Enter")$("#q").blur();
});
on("#q","focus",paintGhost);on("#q","blur",()=>setTimeout(paintGhost,0));
on("#q","select",paintGhost);on("#q","scroll",paintGhost);
on("#qrest","pointerdown",e=>{e.preventDefault();acceptGhost();});
/* One tap on the field while a grey suggestion is shown accepts it */
on("#q","focus",paintSugg);on("#q","blur",()=>setTimeout(paintSugg,150));
on("#tq","input",renderDocs);
on("#ain","input",()=>{const t=$("#ain");$("#asend").disabled=!t.value.trim();t.style.height="auto";t.style.height=Math.min(140,t.scrollHeight)+"px";});
on("#ain","keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();ask($("#ain").value);}});
SC.addEventListener("scroll",onScroll,{passive:true});
(()=>{let y0=null;const sh=$("#sheet");sh.addEventListener("touchstart",e=>{y0=e.touches[0].clientY;},{passive:true});sh.addEventListener("touchend",e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>70&&sh.querySelector(".body").scrollTop<=0)closeSheet();y0=null;},{passive:true});})();
paintIcons();

/* ---------- boot: each page loads the data it needs, then renders ---------- */
const getJSON=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u+" "+r.status);return r.json();});
const loadCardio=getJSON("cardio.json").then(d=>{d.drugs.forEach(x=>{CARDS[x.id]=x;});}).catch(()=>{});
const loadHas=getJSON("cards-index.json").then(m=>{HAS=m;}).catch(()=>{});
let dlpP=null;
function loadDLP(){
 if(dlpP)return dlpP;const t0=performance.now();
 return dlpP=getJSON("dlp-index.json").then(ix=>{PRODUCTS=ix.products;BATCH=ix.batch;PROD={};for(const p of PRODUCTS)PROD[p.id]=p;track("db_loaded",{products:PRODUCTS.length,ms:Math.round(performance.now()-t0)});})
  .catch(e=>{track("db_failed",{error:String(e)});const i=$("#dbinfo");if(i)i.textContent="Databázi SÚKL se nepodařilo načíst.";});
}
function sessionGet(k){try{return JSON.parse(sessionStorage.getItem(k)||"null");}catch(e){return null;}}
function sessionSet(k,v){try{sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}}
async function boot(){
 const id=QS.get("id");
 /* first visit: "Kdo jste?" specialty picker, same as the iOS app */
 if(PAGE==="home"&&!SPEC.length){
  document.body.insertAdjacentHTML("beforeend",`<div class="onboard" id="onboard" role="dialog" aria-modal="true" aria-labelledby="obT"><div class="obScroll"><div class="pad stack" style="gap:18px;padding-block:calc(16px + env(safe-area-inset-top,0px)) 24px"><span class="obIcon">${ic("pill")}</span><h1 id="obT">Kdo jste?</h1><p class="sub" style="margin:0;font-size:17px;color:var(--mid)">Podle oboru seřadíme léky a budeme stahovat jen aktualizace, které potřebujete.</p><label class="nsearch big"><span>${ic("search")}</span><input id="specQ" type="search" placeholder="Hledat obor" aria-label="Hledat obor"></label><div class="schips" id="specList">${specChips("")}</div></div></div><div class="obFoot pad"><button class="primary" id="specGo" data-ev="specialty_done" disabled>Pokračovat</button><p class="hint" style="margin:10px 0 0">Obor můžete kdykoli změnit v Nastavení.</p></div></div>`);
  on("#specQ","input",()=>{$("#specList").innerHTML=specChips($("#specQ").value);});
  track("screen_view",{screen:"specialty_picker"});
 }
 if(PAGE==="home"){
  try{const q=sessionStorage.getItem("cx_q");if(q)$("#q").value=q;}catch(e){}
  renderHome();
  /* paint the last results at once so nothing shifts while the database loads */
  let cached=null;try{cached=JSON.parse(sessionStorage.getItem("cx_res")||"null");}catch(e){}
  const raw0=$("#q").value.trim();
  if(raw0&&cached&&cached.q===raw0){$("#qx").hidden=false;$("#homeIdle").hidden=true;$("#qinfo").hidden=false;$("#qinfo").textContent=cached.info;$("#results").hidden=false;$("#results").innerHTML=cached.html;}
  else doSearch();
  await Promise.all([loadCardio,loadHas,loadDLP()]);TERMS=null;
  for(const id of S.recent){const p=PROD[id];if(p&&!RP[id])RP[id]=p;}store.set("cx_recent_p",RP);
  renderHome();if(raw0)doSearch();
 } else if(PAGE==="drug"){
  /* card opened in this session: paint it at once, no empty frame */
  const hot=sessionGet("cx_open_"+id);
  if(hot){S.drug=hot.d;S.prod=hot.p;renderCard();}
  await Promise.all([loadCardio,loadHas]);
  const d=await getCard(id);if(!d||!product(id))await loadDLP();
  const p=product(id);if(!p){location.replace("home.html");return;}
  if(!hot){S.drug=d;S.prod=p;renderCard();}
  sessionSet("cx_open_"+id,{d,p});
 } else if(PAGE==="spc"||PAGE==="docs"){
  const hot=sessionGet("cx_open_"+id);
  if(hot&&hot.d){S.drug=hot.d;S.prod=hot.p;}
  else{await Promise.all([loadCardio,loadHas]);S.drug=await getCard(id);
   if(!S.drug){location.replace(`drug.html?id=${encodeURIComponent(id||"")}`);return;}
   S.prod=product(id);}
  if(PAGE==="spc"){renderSpc();const ch=QS.get("ch");if(ch)requestAnimationFrame(()=>jumpChap(ch,false));}
  else renderDocs();
 } else if(PAGE==="settings"){
  await Promise.all([loadCardio,loadHas,loadDLP()]);renderSettings();
 } else if(PAGE==="assistant"){
  renderChat();await Promise.all([loadCardio,loadHas,loadDLP()]);
 } else {
  if(S.tab==="ulo"){await Promise.all([loadCardio,loadHas,loadDLP()]);}
  renderOther();
 }
 paintIcons();
 track("screen_view",{screen:PAGE,drug:id||undefined});
}
boot();
track("app_open",{});
