/* Cruzinha · molduras de animais 15×15: cartões com as 13 cores, o desenho «salta» da tela e o pedido segue pelo WhatsApp com o código CZ1 */
(function(){
const g=document.getElementById("mgrid");if(!g)return;
const BASE=g.dataset.base||"";
const CORES=[["#f5f3ec","Branco marfim","marfim"],["#d9d3c4","Branco osso","osso"],["#1a1a1a","Preto carvão","preto"],["#1f3a5f","Azul escuro","azul-escuro"],["#a3d8e1","Azul gelo","azul-gelo"],["#5c6b45","Verde escuro","verde-escuro"],["#61c680","Verde relva","verde-relva"],["#c5e38d","Verde maçã","verde-maca"],["#e1d3a8","Bege deserto","bege"],["#4d3324","Chocolate","chocolate"],["#f5d45e","Amarelo limão","amarelo"],["#f59a5f","Laranja tangerina","laranja"],["#ae96d4","Lilás","lilas"]];
const M=[{id:"raposa",nome:"Raposa",pts:1053,cores:7},{id:"coruja",nome:"Coruja",pts:1156,cores:7},{id:"ourico",nome:"Ouriço",pts:1242,cores:9}];
const num=s=>parseFloat(String(s||"").replace(",","."))||0,eur=v=>v.toFixed(2).replace(".",",").replace(",00","")+" €";
const PK=num(g.dataset.kit),PA=num(g.dataset.kitAntes),PB=num(g.dataset.bordado);
const desc=PA>PK?Math.round((1-PK/PA)*100):0;
const tempo=n=>{const s=n*15,h=Math.floor(s/3600),m=Math.round(s%3600/60/5)*5;return `${h} h ${m?m+" min":""}`.trim()};
const est={};M.forEach(m=>est[m.id]={cor:0,tipo:"kit"});
const url=(id,c)=>BASE+"cz-mold-"+id+"-"+c+".webp";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
g.innerHTML=M.map(m=>`<div class="mcard" data-id="${m.id}">
 ${desc?'<span class="selo">Lançamento</span>':""}
 <button class="peca" type="button" aria-label="Encomendar a moldura ${esc(m.nome)}"><img class="base" src="${url(m.id,"marfim")}" alt="" width="480" height="476" loading="lazy"><img class="fig" src="${url(m.id,"pontos")}" alt="${esc(m.nome)} bordado em ponto de cruz" width="480" height="476" loading="lazy"></button>
 <h3>${esc(m.nome)}</h3>
 <span class="pr">${eur(PK)}${desc?` <s>${eur(PA)}</s> <span>(−${desc}%)</span>`:""}</span>
 <span class="cn">${m.pts} pontos · ${m.cores} cores · cerca de ${tempo(m.pts)} · Moldura: <b>Branco marfim</b></span>
 <div class="cores" role="group" aria-label="Cor da moldura">${CORES.map((c,i)=>`<button type="button" data-c="${i}" class="${i?"":"on"}" style="background:${c[0]}" title="${c[1]}" aria-label="${c[1]}" aria-pressed="${i?"false":"true"}"></button>`).join("")}</div>
 <div class="acoes"><button type="button" class="optb on" data-t="kit">Kit para bordar · ${eur(PK)}</button><button type="button" class="optb" data-t="bordado">Já bordado · ${eur(PB)}</button></div>
 <button type="button" class="cta enc" style="justify-content:center">Encomendar</button>
</div>`).join("");
g.addEventListener("click",async e=>{const card=e.target.closest(".mcard");if(!card)return;const id=card.dataset.id,s=est[id],m=M.find(x=>x.id===id);
 const c=e.target.closest(".cores button");if(c){s.cor=+c.dataset.c;card.querySelector("img.base").src=url(id,CORES[s.cor][2]);card.querySelectorAll(".cores button").forEach((b,i)=>{b.classList.toggle("on",i===s.cor);b.setAttribute("aria-pressed",i===s.cor)});card.querySelector(".cn b").textContent=CORES[s.cor][1];return}
 const t=e.target.closest("[data-t]");if(t){s.tipo=t.dataset.t;card.querySelectorAll("[data-t]").forEach(b=>b.classList.toggle("on",b===t));return}
 if(e.target.closest(".enc")||e.target.closest(".peca")){
  if(e.target.closest(".peca")){card.querySelector(".enc").focus();return}
  const z={id,tipo:s.tipo,fundo:0,forma:"moldura",tam:150,alt:0,cor:CORES[s.cor][0],base:""};
  const b=new TextEncoder().encode(JSON.stringify(z));let bin="";b.forEach(x=>bin+=String.fromCharCode(x));
  const cod="CZ1."+btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  const pr=s.tipo==="kit"?PK:PB;
  const txt=[`Olá! Queria encomendar:`,`• Moldura de animais 15 × 15 cm · ${m.nome}`,`  ${s.tipo==="kit"?"Kit para bordar":"Já bordado"} · moldura ${CORES[s.cor][1]} · com 2 pés`,`  Quantidade: 1 · ${pr.toFixed(2).replace(".",",")} €`,``,`Código do pedido: ${cod}`].join("\n");
  const L=window.CZloja;if(L&&L.pedirDirect)L.pedirDirect(txt);else location.href="https://wa.me/?text="+encodeURIComponent(txt)}});
/* links do menu: abrir no animal certo */
document.querySelectorAll("[data-moldura]").forEach(a=>a.addEventListener("click",()=>{const c=g.querySelector(`.mcard[data-id="${a.dataset.moldura}"]`);if(c)setTimeout(()=>c.classList.add("pop"),500),setTimeout(()=>c.classList.remove("pop"),2200)}));
/* no telemóvel não há rato: o desenho salta quando o cartão aparece no ecrã */
if(matchMedia("(hover: none)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver" in window){
 const io=new IntersectionObserver(es=>es.forEach(x=>x.target.classList.toggle("pop",x.isIntersecting&&x.intersectionRatio>.6)),{threshold:[0,.6,1]});
 g.querySelectorAll(".mcard").forEach(c=>io.observe(c))}
})();
