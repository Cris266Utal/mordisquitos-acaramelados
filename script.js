// ===== CONFIGURACIÓN: edita estos datos =====
// whatsapp: número con código de país y sin signos (ej. "56912345678")
// instagram: usuario sin @ (ej. "mordisquitos.acaramelados")
// logo: ruta de tu logo dentro de la carpeta img (ej. "img/logo.png")
const CONFIG={whatsapp:"",instagram:"",logo:""};

const $=s=>document.querySelector(s),money=n=>"$"+n.toLocaleString("es-CL"),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T={Navidad:"2026-12-22",Halloween:"2026-10-31"},LEAD=2;
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const now=new Date(),today=iso(now),minD=iso(new Date(now.getTime()+LEAD*864e5)),fmt=d=>d.slice(8)+"/"+d.slice(5,7);
const P=[
["Fracs","Galletas",850,"i","🍪",{d:"Galletas en varios sabores"}],
["Oreo pequeñas","Galletas",300,"i","🍪"],
["Carioca y Serranitas","Galletas",350,"i","🍪"],
["Gomitas","Gomitas",300,"i","🍬",{v:["Flippys","Amberries","Loops"],vl:"Tipo"}],
["Alfajor Panchito","Alfajores",350,"i","🥮",{k:[3,1000]}],
["Alfajor Alfi","Alfajores",350,"i","🥮"],
["Winergy","Chocolates",750,"i","🍫"],
["Capri almendra","Chocolates",500,"i","🍫"],
["Chocman","Chocolates",350,"i","🍫"],
["Tres Negritos","Chocolates",350,"i","🍫",{k:[3,1000]}],
["Ricolate","Chocolates",400,"i","🍫"],
["Golpe","Chocolates",350,"i","🍫"],
["Suflitos de papa y queso","Snacks",400,"i","🥨"],
["Pingüinos","Snacks",650,"i","🧁"],
["Score 473 ml","Energéticas",1100,"i","⚡"],
["Monster Blanca (Ultra)","Energéticas",1850,"i","⚡"],
["Monster tradicional","Energéticas",1850,"i","⚡"],
["Monster Aussie Lemonade","Energéticas",1900,"i","⚡"],
["Gaseosa en lata","Gaseosas",1000,"i","🥤",{v:["Sprite","Coca-Cola","Coca-Cola Zero"],vl:"Sabor"}],
["Inca Kola en lata","Gaseosas",1200,"i","🥤"],
["Bilz en lata","Gaseosas",1100,"i","🥤"],
["Gaseosa 591 ml","Gaseosas",1200,"i","🥤",{v:["Coca-Cola","Sprite","Pap"],vl:"Sabor"}],
["Jugo Watt’s en caja","Jugos",450,"i","🧃",{v:["Manzana","Piña","Durazno"],vl:"Sabor"}],
["Cocadas","Repostería",400,"e","🥥",{k:[3,1000]}],
["Minidonas","Repostería",250,"e","🍩"],
["Galletas Delicia","Repostería",800,"e","🍪"],
["Muffin de chips de chocolate","Repostería",1200,"e","🧁"],
["Cakepop In the Fantasy","Repostería",450,"e","🍡",{d:"Bañado en chocolate blanco, con chubis"}],
["Waffles","Repostería",800,"e","🧇",{x:200,xs:["Manjar","Chocolate","Frutilla","Crema"],d:"Cada topping suma $200"}],
["Galletas mini de Navidad (pack de 3)","Repostería",1200,"e","🎄",{s:"Navidad",v:["Reno","Regalo","Jengibre","Estrella","Guante","Árbol"],vl:"Diseño"}],
["Ojos de bruja","Repostería",400,"e","👁️",{s:"Halloween"}],
["Bombones mágicos","Repostería",1000,"e","👻",{s:"Halloween",v:["Fantasma","Calabaza","Gorro de bruja"],vl:"Forma",w:["Oreo","Bon o Bon","Manjar-nuez"],wl:"Relleno",a:"El relleno de manjar-nuez contiene frutos secos."}],
["Galletas de Halloween","Repostería",1000,"e","🎃",{s:"Halloween",v:["Calabaza","Fantasma"],vl:"Diseño"}],
["Gomitas de ojos","Gomitas",200,"i","👀",{s:"Halloween"}],
["Fanta de Halloween","Gaseosas",1000,"i","🎃",{s:"Halloween"}]
].map((a,i)=>({id:i,n:a[0],c:a[1],p:a[2],t:a[3],e:a[4],...(a[5]||{})}));
const live=p=>!p.s||T[p.s]>=today;
const calc=(p,q,x)=>(p.k?Math.floor(q/p.k[0])*p.k[1]+(q%p.k[0])*p.p:q*p.p)+q*x*(p.x||0);
const hs=n=>[...n].reduce((a,c)=>a+c.charCodeAt(0),0);
const fc=(x,y)=>`<circle class="f" cx="${x-7}" cy="${y}" r="2.6"/><circle class="f" cx="${x+7}" cy="${y}" r="2.6"/><path d="M${x-4} ${y+6}q4 4 8 0" fill="none"/><circle cx="${x-13}" cy="${y+5}" r="3" fill="#F48FB1" stroke="none" opacity=".75"/><circle cx="${x+13}" cy="${y+5}" r="3" fill="#F48FB1" stroke="none" opacity=".75"/>`;
const bar=(a,b,pn)=>`<g transform="rotate(-12 50 50)"><rect x="10" y="33" width="64" height="34" rx="8" fill="${a}"/><rect x="30" y="33" width="26" height="34" fill="${b}"/><rect x="74" y="35" width="18" height="30" rx="7" fill="#9A5B33"/><path d="M76 46h14v8H76z" fill="#F2A93B" stroke="none"/>${pn?`<ellipse cx="82" cy="41" rx="3.5" ry="2.6" fill="#E8C27A"/><ellipse cx="85" cy="59" rx="3.5" ry="2.6" fill="#E8C27A"/>`:""}${fc(43,49)}</g>`;
const ck=`<circle cx="50" cy="52" r="34" fill="#E8B26A"/>${[[34,38],[62,34],[68,62],[40,72],[56,80]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4.5" ry="3.2" fill="#6B3A2A" stroke="none"/>`).join("")}${fc(50,52)}`;
const gm=c=>`<circle cx="30" cy="26" r="11" fill="${c}"/><circle cx="70" cy="26" r="11" fill="${c}"/><circle cx="50" cy="54" r="32" fill="${c}"/><ellipse cx="38" cy="40" rx="6" ry="3.5" fill="#fff" stroke="none" opacity=".5"/>${fc(50,56)}`;
const alf=`<ellipse cx="50" cy="68" rx="36" ry="15" fill="#E8B26A"/><ellipse cx="50" cy="58" rx="36" ry="15" fill="#D98A2B"/><ellipse cx="50" cy="46" rx="36" ry="15" fill="#A0643C"/>${fc(50,45)}`;
const bag=c=>`<path d="M24 14h52l-5 74H29z" fill="${c}"/><path d="M24 14l4.3 7 4.3-7 4.3 7 4.3-7 4.3 7 4.3-7 4.3 7 4.3-7 4.3 7 4.3-7 4.3 7 4.3-7 4.3 7" fill="none"/><circle cx="50" cy="56" r="19" fill="#FFE9A8"/>${fc(50,54)}`;
const can=c=>`<rect x="28" y="16" width="44" height="70" rx="9" fill="${c}"/><rect x="31" y="36" width="38" height="30" fill="#fff" stroke="none" opacity=".85"/><ellipse cx="50" cy="18" rx="22" ry="5" fill="#D9D9D9"/>${fc(50,50)}`;
const bot=c=>`<path d="M42 12h16v14l8 12v46a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6V38l8-12z" fill="${c}"/><rect x="41" y="6" width="18" height="8" rx="3" fill="#F2C230"/><rect x="37" y="50" width="26" height="26" fill="#fff" stroke="none" opacity=".88"/>${fc(50,60)}`;
const box=c=>`<path d="M26 28h48v58a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4z" fill="${c}"/><path d="M26 28l8-12h32l8 12z" fill="#fff"/><path d="M58 16V6h10" fill="none"/><circle cx="50" cy="62" r="18" fill="#fff" stroke="none" opacity=".85"/>${fc(50,60)}`;
const coco=`<path d="M12 80a38 36 0 0 1 76 0z" fill="#F7EBD3"/><path d="M30 52l4 5M58 44l-3 6M68 60l4 4M44 40l5 2" fill="none" stroke="#C9A870"/>${fc(50,68)}`;
const dn=`<circle cx="50" cy="52" r="34" fill="#E8B26A"/><circle cx="50" cy="52" r="30" fill="#F48FB1"/><circle cx="50" cy="48" r="9" class="h"/><path d="M26 38h6M68 34h6M72 58h6M28 62h6" stroke="#fff" fill="none"/>${fc(50,70)}`;
const mf=`<path d="M16 52a34 28 0 0 1 68 0z" fill="#B5702F"/><ellipse cx="38" cy="38" rx="4" ry="3" fill="#6B3A2A" stroke="none"/><ellipse cx="62" cy="34" rx="4" ry="3" fill="#6B3A2A" stroke="none"/><path d="M20 52h60l-6 36H26z" fill="#F7C6D9"/>${fc(50,68)}`;
const pop=`<rect x="47" y="58" width="6" height="36" rx="3" fill="#E8D0A0"/><circle cx="50" cy="38" r="28" fill="#fff"/>${[[34,22,"#F06A8D"],[62,24,"#6FB1E8"],[70,44,"#F5A623"],[30,48,"#7BC96F"],[52,16,"#B39DDB"]].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="3.2" ry="1.8" fill="${c}" stroke="none"/>`).join("")}${fc(50,40)}`;
const wf=`<rect x="14" y="18" width="72" height="64" rx="12" fill="#E8B26A"/><path d="M38 18v64M62 18v64M14 40h72M14 61h72" fill="none"/><rect x="40" y="25" width="20" height="11" rx="3" fill="#FFE27A"/>${fc(50,50)}`;
const star=`<path d="M50 10l12 26 28 3-21 19 6 28-25-14-25 14 6-28L10 39l28-3z" fill="#D98A2B"/>${fc(50,50)}`;
const bon=`<circle cx="50" cy="50" r="22" fill="#A0643C"/><path d="M28 50 10 36v28zM72 50l18-14v28z" fill="#F48FB1"/>${fc(50,50)}`;
function art(p){const n=p.n,k=n.toLowerCase(),h=hs(n),C=["#F06A8D","#7BC96F","#F5A623","#6FB1E8"];let s;
if(k=="winergy")s=bar("#7A3E1D","#7B3FB0",1);
else if(p.c=="Chocolates")s=bar(["#8A4B2D","#6B3A2A","#9A5B33"][h%3],["#C2185B","#1F8A8A","#E67E22","#2F6BB0"][h%4],0);
else if(p.c=="Galletas"||k.includes("delicia"))s=ck;
else if(p.c=="Gomitas")s=gm(C[h%4]);
else if(p.c=="Alfajores")s=alf;
else if(p.c=="Snacks")s=bag(C[h%4]);
else if(p.c=="Energéticas")s=can(k.includes("score")?"#2F6BB0":"#2E9E5B");
else if(p.c=="Gaseosas")s=k.includes("591")?bot("#D0305A"):can(k.includes("inca")?"#F2C230":k.includes("fanta")?"#F5A623":"#D0305A");
else if(p.c=="Jugos")s=box("#F5A623");
else s=k.includes("cocada")?coco:k.includes("donas")?dn:k.includes("muffin")?mf:k.includes("cakepop")?pop:k.includes("waffle")?wf:k.includes("navidad")?star:bon;
return `<svg class="a" viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`}
const pic=p=>p.img?`<img src="img/${p.img}" alt="${p.n}" loading="lazy">`:art(p);
const CAT_T={Galletas:"Crujientes, ideales para compartir.",Gomitas:"Masticables y de colores, para el antojo de la tarde.",Alfajores:"Suaves y rellenos, el clásico para acompañar el café.",Chocolates:"Para cuando el antojo es de chocolate.",Snacks:"Para picar en cualquier momento.",Energéticas:"Para recargar energía cuando la necesites.",Gaseosas:"El clásico para acompañar tu antojo.",Jugos:"Rico y fácil de llevar a todas partes.",Repostería:"Preparado por encargo, especialmente para ti."};
function holo(id){const p=P[id],o=p.v||p.w||p.x||p.t=="e";
const hook=p.k?`Llévate ${p.k[0]} por ${money(p.k[1])}`:p.s?`Disponible solo hasta el ${fmt(T[p.s])}`:p.t=="e"?"Hecho por encargo, solo para ti":"Agrégalo a tu pedido y listo";
const txt=p.d||(p.n.toLowerCase()=="winergy"?"Barra recubierta de chocolate con leche, con caramelo y maní.":CAT_T[p.c]||"");
$("#hl").innerHTML=`<div class="hg"><div class="hs"><div class="ring"></div><div class="beam"></div><div class="pv">${pic(p)}</div><div class="proj"></div></div><div class="hi"><div class="tags">${p.s?`<span class="tg tt">${p.s}</span>`:""}${p.t=="e"?`<span class="tg te">Por encargo</span>`:""}</div><h2>${p.n}</h2><span class="hk">${hook}</span><p class="tx">${txt}</p><div class="pr">${p.x?"Desde ":""}${money(p.p)}</div>${p.k?`<div class="pk">${p.k[0]} por ${money(p.k[1])}</div>`:""}<div class="row"><button class="b b2" data-a="x3">Cerrar</button><button class="b" data-a="${o?"open":"add"}" data-i="${p.id}">${o?"Elegir opciones":"Agregar al carrito"}</button></div></div></div>`;show("#o3")}
let cat="Todas",q="",cart=[],step=0,order=null,cur=null;

function card(p){const o=p.v||p.w||p.x||p.t=="e";
return `<article class="g card"><button class="em" data-a="holo" data-i="${p.id}" aria-label="Ver ${p.n} en grande">${pic(p)}<span class="vz">Ver en grande</span></button><div class="tags">${p.s?`<span class="tg tt">${p.s}</span>`:""}${p.t=="e"?`<span class="tg te">Por encargo</span>`:""}</div><h3>${p.n}</h3>${p.d?`<p class="mu">${p.d}</p>`:""}${p.s?`<p class="mu">Último día para pedir: ${fmt(T[p.s])}</p>`:""}<div class="pr">${p.x?"Desde ":""}${money(p.p)}</div>${p.k?`<div class="pk">${p.k[0]} por ${money(p.k[1])}</div>`:""}<button class="b" data-a="${o?"open":"add"}" data-i="${p.id}">${o?"Elegir opciones":"Agregar"}</button></article>`}

function render(){const L=P.filter(live),S=L.filter(p=>p.s),cats=["Todas",...new Set(L.map(p=>p.c))],list=L.filter(p=>(cat=="Todas"||p.c==cat)&&p.n.toLowerCase().includes(q));
$("#ts").innerHTML=S.length?`<h2>De temporada</h2><div class="grid">${S.map(card).join("")}</div>`:"";
$("#chips").innerHTML=cats.map(c=>`<button class="ch${c==cat?" on":""}" data-a="cat" data-c="${c}">${c}</button>`).join("");
$("#grid").innerHTML=list.length?list.map(card).join(""):`<p class="mu">No encontramos productos con ese nombre. Prueba con otra palabra.</p>`;
$("#np").textContent=L.length;$("#cnt").textContent=cart.reduce((s,l)=>s+l.q,0)}

function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(t.h);t.h=setTimeout(()=>t.style.display="none",1600)}
const show=s=>$(s).classList.add("on"),hide=s=>$(s).classList.remove("on");

function open(id){const p=P[id];cur=p;
const sel=(k,l,a)=>a?`<label>${l}<select id="${k}">${a.map(x=>`<option>${x}</option>`).join("")}</select></label>`:"";
$("#md").innerHTML=`<h2 style="margin:0 0 4px"><span class="ia">${pic(p)}</span>${p.n}</h2>${p.d?`<p class="mu">${p.d}</p>`:""}<div class="pr">${money(p.p)}</div>${p.k?`<div class="pk">${p.k[0]} por ${money(p.k[1])}</div>`:""}
${sel("fv",p.vl,p.v)}${sel("fw",p.wl,p.w)}
<label>Cantidad<input id="fq" type="number" min="1" max="30" value="1"></label>
${p.xs?`<label>Toppings (+${money(p.x)} cada uno)</label>${p.xs.map(x=>`<label class="xk"><input type="checkbox" class="xc" value="${x}">${x}</label>`).join("")}`:""}
${p.t=="e"?`<label>Fecha de entrega<input id="fd" type="date" min="${minD}"></label><p class="mu">Se pide con ${LEAD} días de anticipación como mínimo.</p><div class="er" id="ef"></div>`:""}
<p class="mu" style="margin-top:10px">${p.a||(p.t=="e"?"Consulta los alérgenos al coordinar tu pedido.":"")}</p>
<div style="margin-top:12px"><span class="tot" id="tt"></span> <span class="pk" id="sv"></span></div>
<div class="row"><button class="b b2" data-a="x1">Cerrar</button><button class="b" data-a="addm">Agregar al carrito</button></div>`;
show("#o1");upd()}
function mx(){return [...document.querySelectorAll("input.xc:checked")].map(e=>e.value)}
function upd(){const p=cur,n=Math.max(1,Math.min(30,+$("#fq").value||1)),t=calc(p,n,mx().length);$("#tt").textContent=money(t);const s=p.k?n*p.p-calc(p,n,0):0;$("#sv").textContent=s>0?"Ahorras "+money(s):""}

function add(l){l.key=JSON.stringify([l.id,l.v,l.w,l.xs,l.d]);const f=cart.find(c=>c.key==l.key);f?f.q+=l.q:cart.push(l);render();toast("Agregado al carrito")}

function drawer(){const D=$("#dw");
if(step==2){D.innerHTML=`<h2 style="margin-top:0">¡Pedido listo!</h2><p>Número de pedido: <b>${order.no}</b></p><pre class="g">${esc(order.txt)}</pre><p class="mu">Para terminar, envía tu pedido y te confirmaremos el pago y la entrega.</p><div class="row">${CONFIG.whatsapp?`<a class="b lk" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hola, quiero hacer este pedido ("+order.no+"):\n"+order.txt)}">Enviar por WhatsApp</a>`:""}${CONFIG.instagram?`<a class="b lk" target="_blank" rel="noopener" href="https://ig.me/m/${CONFIG.instagram}">Escribir por Instagram</a>`:""}<button class="b b2" data-a="copy">Copiar pedido</button><button class="b b2" data-a="done">Cerrar</button></div>`;return}
const mixed=new Set(cart.map(l=>P[l.id].t)).size>1,tot=cart.reduce((s,l)=>s+calc(P[l.id],l.q,l.xs.length),0);
const head=`<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">${step?"Finalizar pedido":"Tu carrito"}</h2><button class="b b2" data-a="x2">Cerrar</button></div>`;
if(!cart.length){D.innerHTML=head+`<p class="mu" style="margin-top:16px">Tu carrito está vacío. Agrega productos desde el catálogo.</p>`;return}
if(step==0){D.innerHTML=head+cart.map((l,i)=>{const p=P[l.id],o=[l.v,l.w,...l.xs].filter(Boolean).join(", ");return `<div class="ln"><div><h3><span class="ia">${pic(p)}</span>${p.n}</h3><p class="mu">${esc(o)}${l.d?(o?" · ":"")+"Entrega "+fmt(l.d):""}</p></div><b>${money(calc(p,l.q,l.xs.length))}</b><div class="qt"><button data-a="m" data-i="${i}" aria-label="Menos">−</button>${l.q}<button data-a="p" data-i="${i}" aria-label="Más">+</button></div><button class="ch" data-a="del" data-i="${i}" style="justify-self:end">Quitar</button></div>`}).join("")+`<div style="display:flex;justify-content:space-between;margin-top:18px"><span>Total</span><span class="tot">${money(tot)}</span></div><div class="row"><button class="b" data-a="next">Continuar</button></div>`;return}
D.innerHTML=head+`<label>Nombre<input id="cn" autocomplete="name"></label><div class="er" id="e1"></div><label>Contacto (Instagram o teléfono)<input id="cc"></label><div class="er" id="e2"></div><label>Entrega<select id="ce"><option>Retiro</option><option>Despacho</option></select></label>${mixed?`<label>Tu pedido mezcla productos listos y por encargo. ¿Cómo prefieres recibirlo?</label><label class="xk"><input type="radio" name="pf" value="Todo junto en la fecha del encargo" checked>Todo junto en la fecha del encargo</label><label class="xk"><input type="radio" name="pf" value="Entregas separadas">Entregas separadas</label><p class="mu">Lo confirmamos contigo por mensaje.</p>`:""}<label>Comentarios<textarea id="cm" rows="2"></textarea></label><div style="display:flex;justify-content:space-between;margin-top:16px"><span>Total</span><span class="tot">${money(tot)}</span></div><div class="row"><button class="b b2" data-a="back">Volver</button><button class="b" data-a="send">Enviar pedido</button></div>`}

function send(){let ok=true;const n=$("#cn"),c=$("#cc");
[[n,"#e1","Escribe tu nombre."],[c,"#e2","Escribe un contacto para coordinar el pedido."]].forEach(([i,e,m])=>{const bad=!i.value.trim();i.classList.toggle("bad",bad);$(e).textContent=bad?m:"";if(bad)ok=false});
if(!ok)return;
const pf=document.querySelector("input[name=pf]:checked"),tot=cart.reduce((s,l)=>s+calc(P[l.id],l.q,l.xs.length),0);
const lines=cart.map(l=>{const p=P[l.id],o=[l.v,l.w,...l.xs].filter(Boolean).join(", ");return `• ${l.q} × ${p.n}${o?" ("+o+")":""}${l.d?" · entrega "+fmt(l.d):""} — ${money(calc(p,l.q,l.xs.length))}`});
order={no:"MA-"+(1000+Math.floor(Math.random()*9000)),txt:`${lines.join("\n")}\nTotal: ${money(tot)}\nCliente: ${n.value.trim()} (${c.value.trim()})\n${$("#ce").value}${pf?"\n"+pf.value:""}${$("#cm").value.trim()?"\nComentarios: "+$("#cm").value.trim():""}`};
cart=[];step=2;render();drawer()}

document.addEventListener("click",e=>{
if(e.target.classList.contains("ov")){e.target.classList.remove("on");return}
const t=e.target.closest("[data-a]");if(!t)return;const a=t.dataset.a,i=+t.dataset.i;
if(a=="cat"){cat=t.dataset.c;render()}
else if(a=="go")$("#cat").scrollIntoView();
else if(a=="how")$("#how").scrollIntoView();
else if(a=="open"){hide("#o3");open(i)}
else if(a=="holo")holo(i);
else if(a=="x3")hide("#o3");
else if(a=="add"){add({id:i,q:1,xs:[]});hide("#o3")}
else if(a=="x1")hide("#o1");
else if(a=="x2")hide("#o2");
else if(a=="addm"){const p=cur;let d;
 if(p.t=="e"){d=$("#fd").value;if(!d||d<minD){$("#fd").classList.add("bad");$("#ef").textContent="Elige una fecha de entrega, con al menos "+LEAD+" días de anticipación.";return}}
 add({id:p.id,q:Math.max(1,Math.min(30,+$("#fq").value||1)),v:$("#fv")?$("#fv").value:"",w:$("#fw")?$("#fw").value:"",xs:mx(),d});hide("#o1")}
else if(a=="cart"){step=cart.length&&step==2?0:(step==2?0:step);if(step==2)step=0;drawer();show("#o2")}
else if(a=="m"){const l=cart[i];l.q=Math.max(1,l.q-1);render();drawer()}
else if(a=="p"){cart[i].q=Math.min(30,cart[i].q+1);render();drawer()}
else if(a=="del"){if(t.dataset.c){cart.splice(i,1);render();drawer()}else{t.dataset.c=1;t.textContent="¿Quitar?"}}
else if(a=="next"){step=1;drawer()}
else if(a=="back"){step=0;drawer()}
else if(a=="send")send();
else if(a=="copy"){navigator.clipboard?navigator.clipboard.writeText(order.txt).then(()=>toast("Pedido copiado"),()=>toast("No se pudo copiar")):toast("No se pudo copiar")}
else if(a=="done"){step=0;hide("#o2")}});
document.addEventListener("input",e=>{if(e.target.id=="q"){q=e.target.value.toLowerCase().trim();render()}if(e.target.closest("#md"))upd()});
document.addEventListener("change",e=>{if(e.target.closest("#md"))upd()});
document.addEventListener("keydown",e=>{if(e.key=="Escape"){hide("#o1");hide("#o2");hide("#o3")}});
(function(){const hv=document.getElementById("hv"),l3=document.getElementById("l3");if(!hv||!l3)return;
const ck=l3.querySelector(".ck");[15,12,9,6,3].forEach(z=>{const i=ck.cloneNode();i.className="ex";i.alt="";i.style.transform=`translateZ(${-z}px)`;l3.insertBefore(i,ck)});
const set=(rx,ry,mx,my)=>{l3.style.setProperty("--rx",rx+"deg");l3.style.setProperty("--ry",ry+"deg");l3.style.setProperty("--mx",mx+"%");l3.style.setProperty("--my",my+"%")};
hv.addEventListener("pointermove",e=>{const r=hv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;set(((.5-y)*18).toFixed(1),((x-.5)*22).toFixed(1),(x*100).toFixed(0),(y*100).toFixed(0))});
hv.addEventListener("pointerleave",()=>["--rx","--ry","--mx","--my"].forEach(k=>l3.style.removeProperty(k)))})();
if(CONFIG.logo){const lg=document.querySelector(".logo svg");if(lg)lg.outerHTML=`<img src="${CONFIG.logo}" alt="Logo de Mordisquitos Acaramelados">`}
render();
