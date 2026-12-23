(()=>{const s=document.getElementById("pizarra");if(!s)return;
const b=s.querySelector(".pz"),ls=[...s.querySelectorAll(".pz-l")],t=s.querySelector(".pz-t");let id=0,espera=0;
const fin=()=>{ls.forEach(l=>l.style.clipPath="none");t.style.opacity=0};
const quieto=matchMedia("(prefers-reduced-motion: reduce)");let visto=false,ult=0;
function chispa(x,y,r){const e=document.createElement("span");e.className="pz-b";e.textContent=Math.random()<.6?"✦":"•";
e.style.cssText=`left:${x}px;top:${y}px;font-size:${6+Math.random()*12}px;--x:${(Math.random()-.5)*r}px;--y:${(Math.random()-.7)*r}px`;
e.onanimationend=()=>e.remove();b.append(e)}
new IntersectionObserver(e=>visto=e[0].isIntersecting).observe(b);
setInterval(()=>{if(visto&&!quieto.matches)chispa(b.clientWidth*(.13+Math.random()*.72),b.clientHeight*(.22+Math.random()*.55),20)},350);
const m=s.querySelector(".pz-m"),trazos=[...m.querySelectorAll("g path:not(.pz-e),g rect,g circle")];
trazos.forEach((e,i)=>{e.setAttribute("pathLength","1");e.classList.add("trazo");e.style.animationDelay=i*.4+"s"});
m.querySelector("text").style.animationDelay=trazos.length*.4+"s";
function dibujar(){m.classList.remove("dibuja");m.getBoundingClientRect();m.classList.add("dibuja")}
function escribir(){cancelAnimationFrame(id);clearTimeout(espera);
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return fin();
dibujar();ls.forEach(l=>l.style.clipPath="inset(-30% 105% -30% -5%)");t.style.opacity=1;
let i=0,ini=0;
const paso=now=>{const l=ls[i];if(!l){fin();espera=setTimeout(escribir,3500);return}ini=ini||now;
const dur=l.textContent.length*(l.tagName=="CITE"?45:75),p=Math.min(1,(now-ini)/dur);
l.style.clipPath=p<1?`inset(-30% ${105-p*110}% -30% -5%)`:"none";
const r=l.getBoundingClientRect(),o=b.getBoundingClientRect();
t.style.transform=`translate(${r.left-o.left+r.width*p}px,${r.top-o.top+r.height*(.55+.2*Math.sin(now/60))}px)`;
if(now-ult>45){ult=now;chispa(r.left-o.left+r.width*p,r.top-o.top+r.height*.55,70)}
if(p==1){i++;ini=0}id=requestAnimationFrame(paso)};
id=requestAnimationFrame(paso)}
ls.forEach(l=>l.style.clipPath="inset(0 100% 0 0)");
document.fonts.load("600 20px \"Cursiva Pizarra\"").finally(()=>{let activa=false;
new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v==activa)return;activa=v;
if(v)escribir();else{cancelAnimationFrame(id);clearTimeout(espera)}}).observe(b)})})();
