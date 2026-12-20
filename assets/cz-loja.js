/* Cruzinha · tema Shopify · loja (montra, ficha do produto, carrinho) · v3 (altura) */
(function(){
const $=id=>document.getElementById(id);
const CZ=window.CZ||{produtos:[]};
const ROOT=(window.Shopify&&Shopify.routes&&Shopify.routes.root)||"/";
const ORDEM=["frase","desenho","painatal","boneco","lua","coracao","inicial","apaixonado","riso","fixe","piscadela","rena","pinguim","coroa","gengibre","joaninha","morango","panda","azulejo","azulejoflor","azulejopadrao","coracaoviana","pastelnata","sardinha","andorinha","manjerico","eletrico","galo","gato"];
const TAM=[85,100,125],ALTURAS=[3,5,7];
const altDe=s=>{const m=/(\d+)\s*cm/i.exec(String(s||""));return m?+m[1]:5};
const TIPOS={kit:"Kit para bordar",bordado:"Já bordado"};
const TIPO_DE={"kit para bordar":"kit","kit":"kit","kit com fundo bordado":"kitf","já bordado":"bordado","ja bordado":"bordado","já bordado com fundo":"bordadof","ja bordado com fundo":"bordadof"};
const vt=i=>i.tipo+(i.fundo?"f":"");
const CORES=[["#f5f3ec","Branco marfim"],["#d9d3c4","Branco osso"],["#1a1a1a","Preto carvão"],["#1f3a5f","Azul escuro"],["#a3d8e1","Azul gelo"],["#5c6b45","Verde escuro"],["#61c680","Verde relva"],["#c5e38d","Verde maçã"],["#e1d3a8","Bege deserto"],["#4d3324","Chocolate"],["#f5d45e","Amarelo limão"],["#f59a5f","Laranja tangerina"],["#ae96d4","Lilás"]];
const PADRAO={frase:"#f5f3ec",desenho:"#a3d8e1",painatal:"#5c6b45",boneco:"#1f3a5f",lua:"#1f3a5f",coracao:"#f5f3ec",inicial:"#f5f3ec",apaixonado:"#1f3a5f",riso:"#1f3a5f",fixe:"#1a1a1a",piscadela:"#a3d8e1",galo:"#e1d3a8",azulejo:"#f5f3ec",gato:"#4d3324",rena:"#1f3a5f",pinguim:"#1f3a5f",coroa:"#f5f3ec",gengibre:"#d9d3c4",joaninha:"#61c680",morango:"#f5f3ec",panda:"#a3d8e1",azulejoflor:"#f5f3ec",azulejopadrao:"#f5f3ec",coracaoviana:"#f5f3ec",pastelnata:"#1f3a5f",sardinha:"#f5d45e",andorinha:"#e1d3a8",manjerico:"#61c680",eletrico:"#ae96d4"};
const BASE={parede:2,fundo:1.6,raio:6,esp:1.6,abaAlt:5,aba:1.4,folga:0.25,passo:2.2,furo:1.32,A:48.4};
const PR={};for(const f of ["redonda","quadrada"])for(const t of TAM)PR[f+t]=produto({...BASE,forma:f,L:t,D:t,Dm:t});
const nomeCaixa=(f,t,a=5)=>(f==="redonda"?`Caixa redonda Ø ${t} mm`:`Caixa quadrada ${t} × ${t} mm`)+` · ${a} cm de altura`;
const EXTRAS={frase:{id:"frase",nome:"A tua frase",tema:"Personalizado",custom:true},desenho:{id:"desenho",nome:"Desenha a tua",tema:"Personalizado",custom:true}};
const mod=id=>EXTRAS[id]||MODELOS.find(m=>m.id===id);
const GRATIS=(CZ.gratis||0)/100,DUO=(CZ.duo||0)/100;
/* modo catálogo: sem carrinho, encomendas pelo Direct do Instagram */
const WA=String(CZ.wa||"").replace(/\D/g,""),CAT=!!CZ.catalogo,IG=String(CZ.ig||"cruzinha.pt").replace(/^@/,"").trim(),TXT_ENC=CZ.txtEncomendar||"Encomendar por mensagem";
const semHtml=s=>{const d=document.createElement("textarea");d.innerHTML=String(s).replace(/<[^>]*>/g,"");return d.value};
async function copiar(txt){try{await navigator.clipboard.writeText(txt);return true}catch(e){}
 try{const a=document.createElement("textarea");a.value=txt;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();return ok}catch(e){return false}}
/* pop-up do pedido: copia o resumo e só abre o Direct quando a pessoa carrega no link */
function modalPedido(){let m=document.getElementById("pedido");if(m)return m;
 m=document.createElement("div");m.className="pmodal";m.id="pedido";m.hidden=true;m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-labelledby","pedTit");
 m.innerHTML=`<div class="pbox" style="padding:22px;text-align:center">
  <p style="font-size:40px;margin:0">✅</p>
  <h2 id="pedTit" style="margin:4px 0 8px;font-size:24px"></h2>
  <p id="pedInfo" style="margin:0 0 12px"></p>
  <pre id="pedTxt" style="text-align:left;white-space:pre-wrap;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px;margin:0 0 14px;overflow-wrap:anywhere;font:600 14px/1.45 Nunito,system-ui,sans-serif;user-select:all;-webkit-user-select:all;max-height:30vh;overflow:auto"></pre>
  <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
   <a class="cta" id="pedWa" target="_blank" rel="noopener" hidden>Enviar pelo WhatsApp</a>
   <a class="cta" id="pedAbrir" target="_blank" rel="noopener">Abrir o Direct do Instagram</a>
   <button class="chip" id="pedCopiar">Copiar outra vez</button>
   <button class="chip" id="pedFechar">Fechar</button>
  </div>
  <p class="hint" id="pedDica" style="margin:12px 0 0">No Direct, carrega sem largar na caixa de mensagem e escolhe «Colar».</p>
 </div>`;
 document.body.appendChild(m);
 const fechaP=()=>{m.hidden=true};
 m.addEventListener("click",e=>{if(e.target===m)fechaP()});
 m.querySelector("#pedFechar").onclick=fechaP;
 m.querySelector("#pedAbrir").addEventListener("click",()=>setTimeout(fechaP,300));m.querySelector("#pedWa").addEventListener("click",()=>setTimeout(fechaP,300));
 m.querySelector("#pedCopiar").onclick=async()=>{const ok=await copiar(m.querySelector("#pedTxt").textContent);toast(ok?"Copiado outra vez":"Seleciona o texto e copia-o à mão")};
 document.addEventListener("keydown",e=>{if(e.key==="Escape")fechaP()});
 return m}
async function pedirDirect(txt){const ok=await copiar(txt),m=modalPedido(),wa=m.querySelector("#pedWa"),ig=m.querySelector("#pedAbrir");
 if(WA){m.querySelector("#pedTit").textContent="O teu pedido está pronto";
  m.querySelector("#pedInfo").textContent="Carrega em «Enviar pelo WhatsApp»: a mensagem abre já escrita, só tens de a enviar.";
  m.querySelector("#pedTxt").textContent=txt;wa.href="https://wa.me/"+WA+"?text="+encodeURIComponent(txt);wa.hidden=false;
  ig.textContent="Prefiro o Instagram";ig.className="chip";ig.style.textDecoration="none";ig.href="https://ig.me/m/"+encodeURIComponent(IG);
  m.querySelector("#pedDica").textContent=ok?"Se preferires o Instagram, o pedido já está copiado: no Direct, carrega sem largar na caixa de mensagem e escolhe «Colar».":"Se preferires o Instagram, copia o texto acima e cola-o no Direct.";
  m.hidden=false;wa.focus();return}
 wa.hidden=true;ig.className="cta";ig.textContent="Abrir o Direct do Instagram";m.querySelector("#pedDica").textContent="No Direct, carrega sem largar na caixa de mensagem e escolhe «Colar».";
 m.querySelector("#pedTit").textContent=ok?"Pedido copiado!":"Copia o teu pedido";
 m.querySelector("#pedInfo").textContent=ok?"O resumo do teu pedido já está copiado. Abre o Direct do Instagram e cola-o na conversa.":"Não conseguimos copiar sozinhos: seleciona o texto abaixo, copia-o e cola-o no Direct do Instagram.";
 m.querySelector("#pedTxt").textContent=txt;m.querySelector("#pedAbrir").href="https://ig.me/m/"+encodeURIComponent(IG);
 m.hidden=false;m.querySelector("#pedAbrir").focus()}

/* produtos da Shopify: cada produto tem a etiqueta modelo:<id> e variantes Tipo / Forma / Tamanho */
const PROD={};let VALE=null;
const RETIRADOS=new Set((CZ.retirados||[]).map(t=>String(t).trim().toLowerCase()).filter(Boolean));
for(const p of CZ.produtos||[]){if(p.g){VALE=VALE||p;continue}const m=p.m;if(!m||!mod(m)||RETIRADOS.has(m))continue;
 PROD[m]={h:p.h,t:p.t,u:p.u,tags:(p.tags||[]).map(t=>t.toLowerCase()),v:(p.v||[]).map(v=>({id:v.id,tipo:TIPO_DE[String(v.o[0]||"").trim().toLowerCase()]||"outro",forma:/quad/i.test(v.o[1]||"")?"quadrada":"redonda",tam:parseInt(v.o[2])||85,alt:altDe(v.o[2]),p:v.p/100,a:v.a!==false}))}}
if(CZ.vale&&CZ.vale.v&&CZ.vale.v.length)VALE=CZ.vale;
const KITS=[...ORDEM.filter(id=>PROD[id]),...Object.keys(PROD).filter(id=>!ORDEM.includes(id))];
const varOf=(id,tipo,forma,tam,alt=5)=>(PROD[id]?PROD[id].v:[]).find(v=>v.tipo===tipo&&v.forma===forma&&v.tam===tam&&v.alt===(alt||5));
const vars=id=>PROD[id]?PROD[id].v:[];
const tiposDe=id=>Object.keys(TIPOS).filter(t=>vars(id).some(v=>v.tipo===t));
const formasDe=(id,tipo)=>["redonda","quadrada"].filter(f=>vars(id).some(v=>v.tipo===tipo&&v.forma===f));
const tamsDe=(id,tipo,forma)=>TAM.filter(t=>vars(id).some(v=>v.tipo===tipo&&v.forma===forma&&v.tam===t));
const altsDe=(id,tipo,forma,tam)=>ALTURAS.filter(a=>varOf(id,tipo,forma,tam,a));
const minP=l=>l.length?Math.min(...l.map(v=>v.p)):NaN;
function precoItem(i){if(i.tipo==="vale")return i.valor;const v=varOf(i.id,vt(i),i.forma,i.tam,i.alt);return v?v.p:NaN}
const fundoOK=i=>!!varOf(i.id,i.tipo+"f",i.forma,i.tam,i.alt);
const extraFundo=i=>{const a=varOf(i.id,i.tipo+"f",i.forma,i.tam,i.alt),b=varOf(i.id,i.tipo,i.forma,i.tam,i.alt);return a&&b?a.p-b.p:0};
const preco=id=>minP(vars(id).filter(v=>v.tipo==="kit"));
const eur=v=>v.toFixed(2).replace(".",",")+" €";
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lum=([r,g,b])=>0.299*r+0.587*g+0.114*b;
const corNome=c=>(CORES.find(k=>k[0]===c)||["","—"])[1];
const nomeCores=i=>!i.base||i.base===i.cor?`${corNome(i.cor)}`:`tampa ${corNome(i.cor).toLowerCase()}, base ${corNome(i.base).toLowerCase()}`;
const limpaLetra=s=>(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase().replace(/[^A-Z0-9&]/g,"").slice(0,2)||"A";
/* letras para a frase: 5x7 (grande) e 3x5 (pequena) */
const F57={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,17,25,21,19,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],"0":[14,17,19,21,25,17,14],"1":[4,12,4,4,4,4,14],"2":[14,17,1,2,4,8,31],"3":[31,2,4,2,1,17,14],"4":[2,6,10,18,31,2,2],"5":[31,16,30,1,1,17,14],"6":[6,8,16,30,17,17,14],"7":[31,1,2,4,8,8,8],"8":[14,17,17,14,17,17,14],"9":[14,17,17,15,1,2,12],"♥":[0,10,31,31,14,4,0],"!":[4,4,4,4,4,0,4],"?":[14,17,1,2,4,0,4],".":[0,0,0,0,0,12,12],",":[0,0,0,0,12,4,8],"-":[0,0,0,14,0,0,0],"&":[12,18,20,8,21,18,13]," ":[0,0,0,0,0,0,0]};
const F35={A:[2,5,7,5,5],B:[6,5,6,5,6],C:[3,4,4,4,3],D:[6,5,5,5,6],E:[7,4,6,4,7],F:[7,4,6,4,4],G:[3,4,5,5,3],H:[5,5,7,5,5],I:[7,2,2,2,7],J:[1,1,1,5,2],K:[5,5,6,5,5],L:[4,4,4,4,7],M:[5,7,7,5,5],N:[5,7,7,7,5],O:[2,5,5,5,2],P:[6,5,6,4,4],Q:[2,5,5,7,3],R:[6,5,6,5,5],S:[3,4,2,1,6],T:[7,2,2,2,2],U:[5,5,5,5,7],V:[5,5,5,5,2],W:[5,5,7,7,5],X:[5,5,2,5,5],Y:[5,5,2,2,2],Z:[7,1,2,4,7],"0":[7,5,5,5,7],"1":[2,6,2,2,7],"2":[6,1,2,4,7],"3":[6,1,2,1,6],"4":[5,5,7,1,1],"5":[7,4,6,1,6],"6":[3,4,7,5,7],"7":[7,1,2,2,2],"8":[7,5,7,5,7],"9":[7,5,7,1,6],"♥":[5,7,7,2,0],"!":[2,2,2,0,2],"?":[6,1,2,0,2],".":[0,0,0,0,2],",":[0,0,0,2,4],"-":[0,0,7,0,0],"&":[2,5,2,5,3]," ":[0,0,0,0,0]};
const FONTES=[{nome:"letra grande",g:F57,w:5,h:7},{nome:"letra pequena",g:F35,w:3,h:5}];
const limpaFrase=s=>(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9 ♥!?.,&\n-]/g,"").replace(/[ ]+/g," ");
const ladoFrase=(P,forma)=>Math.max(5,forma==="redonda"?Math.floor(P.W/1.42):Math.min(P.W,P.H)-2);
function capacidade(n,f){return {porLinha:Math.floor((n+1)/(f.w+1)),linhas:Math.floor((n+2)/(f.h+2))}}
function paginar(txt,n){const t=limpaFrase(txt).trim();if(!t)return {vazio:true};
 for(const f of FONTES){const {porLinha,linhas}=capacidade(n,f),out=[];let ok=true;
  for(const par of t.split("\n")){let cur="";for(const w of par.trim().split(" ").filter(Boolean)){if([...w].length>porLinha){ok=false;break}
    if(!cur)cur=w;else if([...cur].length+1+[...w].length<=porLinha)cur+=" "+w;else{out.push(cur);cur=w}}if(!ok)break;if(cur)out.push(cur)}
  if(ok&&out.length&&out.length<=linhas)return {f,linhas:out,porLinha,max:linhas}}
 return null}
const codDes=(arr)=>arr.map(v=>v?String.fromCharCode(97+PALETA.indexOf(v)):".").join("");
const decDes=(s,len)=>{const a=new Array(len).fill("");if(s)for(let i=0;i<Math.min(len,s.length);i++)if(s[i]!==".")a[i]=PALETA[s.charCodeAt(i)-97]||"";return a};
/* bordado na grelha da tampa, com fundo e paleta da loja */
const cacheG={};
function grelhaCustom(m,forma,tam,d){const P=PR[forma+tam],W=P.W,H=P.H,ok=P.cell,g=new Array(W*H).fill("");let n=ladoFrase(P,forma);
 if(m.id==="frase"){const L=paginar(d.txt||"",n);if(L&&!L.vazio){const f=L.f,bh=L.linhas.length*f.h+(L.linhas.length-1)*2,oy=Math.floor((H-bh)/2);
   L.linhas.forEach((ln,li)=>{const ch=[...ln],lw=ch.length*(f.w+1)-1,ox=Math.floor((W-lw)/2),y0=oy+li*(f.h+2);
    ch.forEach((c,ci)=>(f.g[c]||f.g[" "]).forEach((bits,y)=>{for(let x=0;x<f.w;x++)if(bits>>(f.w-1-x)&1){const i=(y0+y)*W+ox+ci*(f.w+1)+x;if(ok[i])g[i]=d.tcor||"321"}}))})}}
 else{const a=d.draw||[];for(let i=0;i<g.length;i++)if(ok[i]&&a[i])g[i]=a[i]}
 const bg=d.fundo;if(bg)for(let i=0;i<g.length;i++)if(ok[i]&&!g[i])g[i]=bg;
 const cont={};g.forEach(v=>{if(v)cont[v]=(cont[v]||0)+1});return {W,H,g,n,cont,pontos:g.filter(Boolean).length}}
function grelha(m,forma,letra,tam=85,d){if(m.custom)return grelhaCustom(m,forma,tam,d||{});const cf=!!(d&&d.comFundo),k=m.id+"|"+forma+tam+"|"+(letra||"")+"|"+cf;if(cacheG[k])return cacheG[k];
 const P=PR[forma+tam],W=P.W,H=P.H,ok=P.cell,g=new Array(W*H).fill("");
 const {n,t,ox,oy}=encaixa(m,W,H,ok,forma,{letra,paleta:true});
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){const v=t[r*n+c],i=(r+oy)*W+c+ox;if(v&&ok[i])g[i]=v}
 if(cf){const bg=naPaleta(m.fundo||"3865");for(let i=0;i<g.length;i++)if(ok[i]&&!g[i])g[i]=bg}
 const cont={};g.forEach(v=>{if(v)cont[v]=(cont[v]||0)+1});
 return cacheG[k]={W,H,g,n,cont,pontos:g.filter(Boolean).length}}
/* desenha a caixa bordada, vista de cima com um pouco de profundidade */
function desenha(c,m,forma,cor,letra,px,tam=85,corBase,d){corBase=corBase||cor;const P=PR[forma+tam],G=grelha(m,forma,letra,tam,d),x=c.getContext("2d"),dpr=Math.min(window.devicePixelRatio||1,2),S=Math.round(px*dpr);
 c.width=S;c.height=Math.round(S*1.06);const ext=Math.max(P.ext[0],P.ext[1]),s=S*0.84/ext,cx=S/2,cy=S*0.46,dep=Math.round(S*0.085);
 const path=(pl,dy)=>{x.beginPath();pl.forEach(([a,b],i)=>{const X=cx+a*s,Y=cy-b*s+dy;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath()};
 const R=rgb(cor),sh=f=>`rgb(${R.map(v=>Math.min(255,Math.round(v*f)))})`,RB=rgb(corBase),shB=f=>`rgb(${RB.map(v=>Math.min(255,Math.round(v*f)))})`;
 c._t={cx,cy,s,P};x.clearRect(0,0,c.width,c.height);
 x.fillStyle="rgba(0,0,0,.30)";x.beginPath();x.ellipse(cx,cy+P.ext[1]*s/2+dep+S*0.012,ext*s*0.47,S*0.03,0,0,7);x.fill();
 for(let d=dep;d>0;d-=1){path(P.out,d);x.fillStyle=shB(lum(RB)<60?1.25:0.72);x.fill()}
 try{relevoLateral(x,P,cx,cy,s,dep,corBase)}catch(e){}
 path(P.out,dep*0.2);x.fillStyle=sh(lum(R)<60?1.6:0.55);x.fill();
 for(let d=dep*0.17;d>0;d-=1){path(P.out,d);x.fillStyle=sh(lum(R)<60?1.3:0.78);x.fill()}
 try{relevoLateral(x,P,cx,cy,s,dep,cor,0,dep*0.2)}catch(e){}
 path(P.out,0);x.fillStyle=cor;x.fill();
 const cell=P.o.passo*s,hh=cell*0.2,dark=lum(R)<110;x.fillStyle=dark?sh(0.5):sh(0.66);
 const pp=(a,b)=>[cx+a*s,cy-b*s];
 const FH=furosDe(P,G.g).h;for(let j=0;j<P.ny;j++)for(let i=0;i<P.nx;i++)if(FH[j*P.nx+i]){const [a,b]=pp(P.X(i),P.Y(j));x.fillRect(a-hh,b-hh,2*hh,2*hh)}
 x.lineCap="round";const GR=d&&d.grelha;
 for(let r=0;r<G.H;r++)for(let k=0;k<G.W;k++){const v=G.g[r*G.W+k];if(!v)continue;const col=BY[v][2],dk=rgb(col).map(t=>Math.round(t*0.7)),jt=P.ny-1-r;
  const [ax,ay]=pp(P.X(k),P.Y(jt)),[bx,by]=pp(P.X(k+1),P.Y(jt-1)),i0=(bx-ax)*0.1,x0=ax+i0,y0=ay+i0,x1=bx-i0,y1=by-i0;
  for(const [w,st] of [[cell*0.4,`rgb(${dk})`],[cell*0.29,col]]){x.lineWidth=w;x.strokeStyle=st;x.beginPath();x.moveTo(x0,y1);x.lineTo(x1,y0);x.stroke();x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke()}}
 if(GR)grelhaDesenho(x,P,pp,dark)}
/* "Desenha a tua": quadrícula visível, com linha grossa de 5 em 5 (contada a partir do centro, como no esquema) */
function grelhaDesenho(x,P,pp,dark){const W=P.W,H=P.H,ok=(r,k)=>r>=0&&k>=0&&r<H&&k<W&&P.cell[r*W+k],c0=Math.floor(W/2),r0=Math.floor(H/2);
 const fino=dark?"rgba(255,255,255,.30)":"rgba(20,34,63,.22)",grosso=dark?"rgba(255,255,255,.75)":"rgba(20,34,63,.60)";
 const lin=(a,b,c,e,g)=>{const [x1,y1]=pp(a,b),[x2,y2]=pp(c,e);x.strokeStyle=g?grosso:fino;x.lineWidth=g?Math.max(1.6,Math.abs(x2-x1+y2-y1)*0.07):1;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
 x.lineCap="butt";
 for(let r=0;r<H;r++)for(let k=0;k<=W;k++){if(!ok(r,k)&&!ok(r,k-1))continue;const jt=P.ny-1-r;lin(P.X(k),P.Y(jt),P.X(k),P.Y(jt-1),(k-c0)%5===0)}
 for(let r=0;r<=H;r++)for(let k=0;k<W;k++){if(!ok(r,k)&&!ok(r-1,k))continue;const jt=P.ny-1-r;lin(P.X(k),P.Y(jt),P.X(k+1),P.Y(jt),(r-r0)%5===0)}}
/* relevo das laterais: riscas diagonais cruzadas (39°, 48 em cada sentido), como nas caixas impressas */
function relevoLateral(x,P,cx,cy,s,dep,cor,ya,yb){ya=ya||0;yb=yb??dep;const out=P.out,n=out.length,cv=x.canvas;
 const xs=out.map(p=>p[0]),x0=Math.min(...xs),x1=Math.max(...xs),N=Math.max(40,Math.round((x1-x0)*s));
 const low=new Float64Array(N+1);for(let i=0;i<=N;i++){const a=x0+(x1-x0)*i/N;let yb=-1e9;for(let j=0;j<n;j++){const [ax,ay]=out[j],[bx,by]=out[(j+1)%n];if((ax-a)*(bx-a)>0||ax===bx)continue;const t=(a-ax)/(bx-ax),y=ay+t*(by-ay);if(-y>yb)yb=-y}low[i]=yb}
 const arc=new Float64Array(N+1);let mid=Math.round(N/2);for(let i=mid+1;i<=N;i++){const dx=(x1-x0)/N,dy=low[i]-low[i-1];arc[i]=arc[i-1]+Math.min(Math.hypot(dx,dy),dx*6)}for(let i=mid-1;i>=0;i--){const dx=(x1-x0)/N,dy=low[i]-low[i+1];arc[i]=arc[i+1]-Math.min(Math.hypot(dx,dy),dx*6)}
 let per=0;for(let j=0;j<n;j++){const [ax,ay]=out[j],[bx,by]=out[(j+1)%n];per+=Math.hypot(bx-ax,by-ay)}
 const pitch=per/48,tg=Math.tan(39*Math.PI/180),ca=Math.cos(39*Math.PI/180),Hmm=30,X0=Math.max(0,Math.floor(cx+x0*s)),X1=Math.min(cv.width-1,Math.ceil(cx+x1*s));
 const Y0=Math.max(0,Math.floor(cy+Math.min(...low)*s)),Y1=Math.min(cv.height-1,Math.ceil(cy+Math.max(...low)*s+dep+1));if(X1<=X0||Y1<=Y0)return;
 const img=x.getImageData(X0,Y0,X1-X0+1,Y1-Y0+1),D=img.data,w=X1-X0+1,dark=lum(rgb(cor))<70;
 for(let X=X0;X<=X1;X++){const fi=((X-cx)/s-x0)/(x1-x0)*N,i=Math.max(0,Math.min(N,Math.round(fi))),yt=cy+low[i]*s,sa=arc[i];
  for(let Y=Math.max(Y0,Math.ceil(yt+ya));Y<=Math.min(Y1,yt+yb);Y++){const z=(1-(Y-yt)/dep)*Hmm;let h=0,g=0;
   for(const sg of [1,-1]){const u=(sa+sg*z*tg)/pitch,f=u-Math.round(u),dd=Math.abs(f)*pitch*ca,v=Math.max(0,Math.min(1,(1.1-dd)/0.7));if(v>h){h=v;g=f*sg}}
   if(h<=0)continue;const k=((Y-Y0)*w+(X-X0))*4;if(D[k+3]<200)continue;const luz=dark?1+0.6*h:1+0.24*h,somb=g>0?0.92:1;
   for(let c=0;c<3;c++)D[k+c]=Math.max(0,Math.min(255,D[k+c]*luz*(h>0.15&&h<0.6?somb:1)))}}
 x.putImageData(img,X0,Y0)}
/* cor da caixa: sem fundo, o plástico faz de fundo; avisa se o desenho se perde */
const distC=(a,b)=>{const [r1,g1,b1]=rgb(a),[r2,g2,b2]=rgb(b),rm=(r1+r2)/2;return Math.sqrt((2+rm/256)*(r1-r2)**2+4*(g1-g2)**2+(2+(255-rm)/256)*(b1-b2)**2)};
function perde(G,cor){let n=0,t=0;for(const [k,v] of Object.entries(G.cont)){t+=v;if(distC(BY[k][2],cor)<110)n+=v}return t?n/t:0}
function corSugerida(id,G){const p=PADRAO[id];if(p&&perde(G,p)<0.12)return p;return CORES.map(([c])=>[c,perde(G,c)]).sort((a,b)=>a[1]-b[1])[0][0]}
const SIMB="●■▲◆★♥○□△◇☆♡✕▼▽✚♣♠♦";
function desenhaEsquema(c,m,forma,letra,px,tam,d){const P=PR[forma+tam],G=grelha(m,forma,letra,tam,d),dpr=Math.min(window.devicePixelRatio||1,2),S=Math.round(px*dpr),x=c.getContext("2d");
 c.width=S;c.height=Math.round(S*1.06);const cell=Math.floor(S*0.94/Math.max(G.W,G.H)),ox=Math.round((S-cell*G.W)/2),oy=Math.round((c.height-cell*G.H)/2);
 const cods=Object.entries(G.cont).sort((a,b)=>b[1]-a[1]).map(e=>e[0]),sim=Object.fromEntries(cods.map((k,i)=>[k,SIMB[i%SIMB.length]]));
 x.fillStyle="#fff";x.fillRect(ox-6,oy-6,cell*G.W+12,cell*G.H+12);x.textAlign="center";x.textBaseline="middle";x.font=`${Math.round(cell*0.66)}px system-ui,"Segoe UI Symbol",sans-serif`;
 for(let r=0;r<G.H;r++)for(let k=0;k<G.W;k++){const i=r*G.W+k,X=ox+k*cell,Y=oy+r*cell;if(!P.cell[i]){x.fillStyle="#ece9e2";x.fillRect(X,Y,cell,cell);continue}
  const v=G.g[i];if(!v)continue;const h=BY[v][2];x.fillStyle=h;x.fillRect(X,Y,cell,cell);if(cell>=9){x.fillStyle=lum(rgb(h))<140?"#fff":"#000";x.fillText(sim[v],X+cell/2,Y+cell/2+1)}}
 const th=(i,n)=>{const lo=Math.floor(n/2),hi=Math.ceil(n/2);return i===0||i===n||(i<=lo?(lo-i)%5===0:(i-hi)%5===0)};
 for(let i=0;i<=G.W;i++){const t=th(i,G.W);x.fillStyle=t?"#3a3a3a":"#cfcfcf";x.fillRect(ox+i*cell-(t?1:0.5),oy,t?2:1,G.H*cell)}
 for(let i=0;i<=G.H;i++){const t=th(i,G.H);x.fillStyle=t?"#3a3a3a":"#cfcfcf";x.fillRect(ox,oy+i*cell-(t?1:0.5),G.W*cell,t?2:1)}
 return cods.map(k=>[k,sim[k]])}
const tempo=n=>{const m=Math.round(n*15/60/15)*15,h=Math.floor(m/60),r=m%60;return "≈ "+(h?(r?`${h} h ${r}`:`${h} h`):`${r} min`)};
const nivel=G=>{const c=Object.keys(G.cont).length,n=G.pontos||0;return c<=4&&n<=450?"Fácil":c<=6&&n<=900?"Médio":"Desafiante"};

/* montra */
const AMOSTRA={frase:{txt:"MAE ♥",tcor:"321",fundo:""},desenho:null};
function amostra(id,forma,tam){if(id!=="desenho")return AMOSTRA[id];const P=PR[forma+tam],n=Math.min(P.W,P.H)-8,t=rasterizar(mod("flor"),n,{paleta:true}),a=new Array(P.W*P.H).fill(""),o=Math.floor((P.W-n)/2),oy=Math.floor((P.H-n)/2);
 for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(t[r*n+k])a[(r+oy)*P.W+k+o]=t[r*n+k];return {draw:a,fundo:""}}
const COLECOES=(CZ.colecoes||[]).map(c=>({...c,kits:KITS.filter(id=>PROD[id].tags.includes(String(c.tag||c.nome).toLowerCase()))})).filter(c=>c.kits.length);
let filtro="Todos";
const temas=["Smiles","Animais"].filter(t=>KITS.some(id=>mod(id).tema===t||PROD[id].tags.includes(t.toLowerCase())));
const FILTROS=["Todos","Para principiantes",...COLECOES.map(c=>c.nome),...temas.filter(t=>!COLECOES.some(c=>c.nome===t))];
const facil=id=>{const m=mod(id);return !m.custom&&!m.min&&Object.keys(grelha(m,"redonda","A").cont).length<=4};
const passa=(id,f)=>{if(f==="Todos")return true;if(f==="Para principiantes")return facil(id);const c=COLECOES.find(c=>c.nome===f);if(c)return c.kits.includes(id);return mod(id).tema===f||PROD[id].tags.includes(f.toLowerCase())};
function hero(){document.querySelectorAll("canvas[data-hero]").forEach(c=>{const m=mod(c.dataset.hero);if(m)desenha(c,m,"redonda",c.dataset.cor||PADRAO[c.dataset.hero]||"#f5f3ec","A",240)})}
function colecoes(){const el=$("cols");if(!el)return;if(!COLECOES.length){const s=el.closest("section");if(s)s.hidden=true;return}
 el.innerHTML=COLECOES.map(c=>`<button class="col" data-col="${esc(c.nome)}" style="--cf:${c.fundo||"#e3ecf6"};--cc:${c.cor||"#1f3a5f"}"><div class="cpics">${c.kits.slice(0,3).map(()=>"<canvas></canvas>").join("")}</div><span class="cdata">${esc(c.data||"")}</span><b>${esc(c.nome)}</b><span class="cver">Ver coleção →</span></button>`).join("");
 [...el.querySelectorAll(".col")].forEach((b,i)=>b.querySelectorAll("canvas").forEach((cv,k)=>{const id=COLECOES[i].kits[k];desenha(cv,mod(id),"redonda",PADRAO[id]||"#f5f3ec","A",130)}));
 el.addEventListener("click",e=>{const b=e.target.closest("[data-col]");if(!b)return;filtro=b.dataset.col;montra();{const t=$("todos");if(t)t.hidden=false}const k=$("kits");if(k)k.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})})}
const CORCX=[["#f5f3ec","Branco marfim"],["#d9d3c4","Branco osso"],["#1a1a1a","Preto carvão"],["#1f3a5f","Azul escuro"],["#a3d8e1","Azul gelo"],["#5c6b45","Verde escuro"],["#61c680","Verde relva"],["#c5e38d","Verde maçã"],["#e1d3a8","Bege deserto"],["#4d3324","Chocolate"],["#f5d45e","Amarelo limão"],["#f59a5f","Laranja tangerina"],["#ae96d4","Lilás"]];
function corCaixa(e){const d=e.target.closest("[data-cx]");if(!d)return false;e.preventDefault();e.stopPropagation();const card=d.closest(".prod"),id=card.dataset.id,c=d.dataset.cx;card.querySelectorAll("[data-cx]").forEach(x=>x.classList.toggle("on",x===d));const n=card.querySelector(".corcx b");if(n)n.textContent=d.title;card.dataset.cor=c;desenha(card.querySelector("canvas"),mod(id),"redonda",c,"A",300,85,undefined,amostra(id,"redonda",85));return true}
function montra(){const grade=$("grade");if(!grade)return;
 const so=(grade.dataset.so||"").split(",").map(s=>s.trim()).filter(Boolean);
 const base=so.length?KITS.filter(id=>so.includes(id)):KITS;
 const fl=$("filtros");if(fl)fl.innerHTML=so.length?"":FILTROS.filter(f=>f==="Todos"||base.some(id=>passa(id,f))).map(t=>`<button class="chip${t===filtro?" on":""}" data-f="${esc(t)}">${esc(t)}</button>`).join("");
 const list=base.filter(id=>passa(id,filtro));
 const nivelTxt=id=>id==="frase"?"Escreves o que quiseres":id==="desenho"?"Desenhas tu":"";
 if(!list.length){grade.innerHTML=`<p class="hint">Ainda não há kits aqui.</p>`;return}
 grade.innerHTML=list.map(id=>{const m=mod(id),G=m.custom?grelha(m,"redonda","A",85,amostra(id,"redonda",85)):grelha(m,"redonda","A");const nt=nivelTxt(id),pr=preco(id);
  return `<a class="prod" href="${PROD[id].u}" data-id="${id}"><div class="pic"><div class="tags">${m.tema==="Natal"?'<span class="tag gold">Natal</span>':""}${facil(id)?'<span class="tag green">Principiante</span>':""}${m.tema==="Personalizado"?'<span class="tag">Personalizável</span>':""}</div><canvas></canvas></div>
  <div class="info"><h3>${esc(PROD[id].t||m.nome)}</h3><span class="meta">${nt||`${nivel(G)} · ${G.pontos} pontos · ${tempo(G.pontos)} a bordar`}</span>
  <div class="row"><span class="price"><small style="font-size:13px;color:var(--soft);font-family:Nunito,system-ui,sans-serif;font-weight:700">desde </small>${isNaN(pr)?"":eur(pr)}</span></div><span class="corcx">Caixa: <b>${esc((CORCX.find(c=>c[0]===(PADRAO[id]||"#f5f3ec"))||CORCX[0])[1])}</b></span><span class="cores" role="group" aria-label="Cor da caixa">${CORCX.map(c=>`<span role="button" tabindex="0" data-cx="${c[0]}" class="${c[0]===(PADRAO[id]||"#f5f3ec")?"on":""}" style="background:${c[0]}" title="${c[1]}" aria-label="${c[1]}"></span>`).join("")}</span></div></a>`}).join("");
 const cards=[...grade.querySelectorAll(".prod")];let i=0;
 const step=()=>{const e=Math.min(i+2,cards.length);for(;i<e;i++){const id=cards[i].dataset.id;desenha(cards[i].querySelector("canvas"),mod(id),"redonda",PADRAO[id]||"#f5f3ec","A",300,85,undefined,amostra(id,"redonda",85))}if(i<cards.length)requestAnimationFrame(step)};step()}

/* caixas em destaque: poucos cartões grandes; as miniaturas por baixo são a mesma caixa nas 13 cores */
function destaques(){const box=$("destaques");if(!box)return;
 const ids=(box.dataset.ids||"").split(",").map(x=>x.trim()).filter(id=>id&&PROD[id]&&mod(id));if(!ids.length){box.hidden=true;return}
 const ini=id=>{const c=PADRAO[id]||"#f5f3ec";return CORCX.some(x=>x[0]===c)?c:CORCX[0][0]};
 box.innerHTML=ids.map(id=>{const m=mod(id),G=grelha(m,"redonda","A"),pr=preco(id),c=ini(id),nm=(CORCX.find(x=>x[0]===c)||CORCX[0])[1];
  const selo=m.tema==="Natal"?"Natal":facil(id)?"Principiante":"";
  return `<div class="dcard" data-id="${id}" data-cor="${c}">
  <a class="dpic" href="${PROD[id].u}" aria-label="${esc(PROD[id].t||m.nome)}">${selo?`<span class="selo">${selo}</span>`:""}<canvas class="big"></canvas></a>
  <h3><a href="${PROD[id].u}">${esc(PROD[id].t||m.nome)}</a></h3>
  <span class="dmeta">${nivel(G)} · ${G.pontos} pontos · ${tempo(G.pontos)} a bordar</span>
  <span class="dpr">desde ${isNaN(pr)?"":eur(pr)} · Caixa: <b>${esc(nm)}</b></span>
  <div class="thumbs" role="group" aria-label="Cor da caixa">${CORCX.map(x=>`<button type="button" data-tc="${x[0]}" class="${x[0]===c?"on":""}" title="${x[1]}" aria-label="${x[1]}" aria-pressed="${x[0]===c}"><canvas></canvas></button>`).join("")}</div>
 </div>`}).join("");
 const jobs=[];box.querySelectorAll(".dcard").forEach(card=>{const id=card.dataset.id,m=mod(id),a=amostra(id,"redonda",85);
  jobs.push(()=>desenha(card.querySelector("canvas.big"),m,"redonda",card.dataset.cor,"A",420,85,undefined,a));
  card.querySelectorAll("[data-tc]").forEach(b=>jobs.push(()=>desenha(b.querySelector("canvas"),m,"redonda",b.dataset.tc,"A",64,85,undefined,a)))});
 box.querySelectorAll(".thumbs").forEach(t=>{const o=t.querySelector(".on");if(o)t.scrollLeft=Math.max(0,o.offsetLeft-t.offsetLeft-60)});
 let k=0;const run=()=>{const e=Math.min(k+6,jobs.length);for(;k<e;k++)jobs[k]();if(k<jobs.length)requestAnimationFrame(run)};run();
 box.addEventListener("click",e=>{const b=e.target.closest("[data-tc]");const card=e.target.closest(".dcard");if(!card)return;const id=card.dataset.id;
  if(b){const c=b.dataset.tc;card.dataset.cor=c;card.querySelectorAll("[data-tc]").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});card.querySelector(".dpr b").textContent=b.title;desenha(card.querySelector("canvas.big"),mod(id),"redonda",c,"A",420,85,undefined,amostra(id,"redonda",85));return}
  const a=e.target.closest("a");if(!a||e.metaKey||e.ctrlKey||e.shiftKey||!$("ficha")||$("ficha").classList.contains("inline"))return;e.preventDefault();abrirFicha(id,card.dataset.cor)});
 document.querySelectorAll("[data-todos]").forEach(a=>a.addEventListener("click",()=>{const t=$("todos"),v=$("verTodos");if(t){t.hidden=false;if(v){v.setAttribute("aria-expanded",true);v.querySelector("span.t").textContent="Esconder os desenhos"}}}));
 const vt=$("verTodos"),td=$("todos");if(vt&&td)vt.addEventListener("click",()=>{const abre=td.hidden;td.hidden=!abre;vt.setAttribute("aria-expanded",abre);vt.querySelector("span.t").textContent=abre?"Esconder os desenhos":"Ver os desenhos todos";if(abre)td.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})})}
function ligarMontra(){const fl=$("filtros");if(fl)fl.addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;filtro=b.dataset.f;montra()});
 const g=$("grade");if(g){g.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.closest("[data-cx]"))corCaixa(e)})}if(g)g.addEventListener("click",e=>{if(corCaixa(e))return;const b=e.target.closest(".prod");if(!b||e.metaKey||e.ctrlKey||e.shiftKey||!$("ficha")||$("ficha").classList.contains("inline"))return;e.preventDefault();abrirFicha(b.dataset.id,b.dataset.cor)});
 document.querySelectorAll("[data-n-desenhos]").forEach(el=>el.textContent=KITS.filter(id=>!mod(id).custom).length)}

/* painéis */
let aberto=null,ultimoFoco=null;
function abrir(id){const el=$(id);if(!el)return;if(el.classList.contains("inline")){el.classList.add("open");return}ultimoFoco=document.activeElement;$("scrim").classList.add("open");el.classList.add("open");aberto=id;document.body.style.overflow="hidden";setTimeout(()=>{const b=el.querySelector("button");if(b)b.focus()},30)}
function fechar(){if(!aberto)return;$(aberto).classList.remove("open");$("scrim").classList.remove("open");aberto=null;document.body.style.overflow="";if(ultimoFoco&&ultimoFoco.focus)ultimoFoco.focus()}

/* ficha do produto */
const F={vista:"bordado",txt:"",tcor:"321",tfundo:"3865",des:{},dcor:"321",dfundo:"3325",ferr:"pincel",id:"painatal",tipo:"kit",fundo:false,forma:"redonda",tam:85,alt:3,cor:"#5c6b45",base:"",letra:"A",qtd:1,zoom:1};
function ajusta(){const ts=tiposDe(F.id);if(!ts.includes(F.tipo))F.tipo=ts[0]||"kit";const fs=formasDe(F.id,F.tipo);if(!fs.includes(F.forma))F.forma=fs[0]||"redonda";const tm=tamsDe(F.id,F.tipo,F.forma);if(!tm.includes(F.tam))F.tam=tm[0]||85;const al=altsDe(F.id,F.tipo,F.forma,F.tam);if(!al.includes(F.alt))F.alt=al[0]||5}
function abrirFicha(id,cor){if(!PROD[id])return;Object.assign(F,{vista:"bordado",id,tipo:"kit",fundo:false,forma:"redonda",tam:85,alt:3,cor:cor||PADRAO[id]||"#f5f3ec",base:"",letra:"A",qtd:1,zoom:1});ajusta();$("fLetra").value="A";if(id==="frase"){F.txt="";$("fTxt").value=""}ficha();abrir("ficha")}
function dadosF(){const P=PR[F.forma+F.tam],k=F.forma+F.tam;if(!F.des[k])F.des[k]=new Array(P.W*P.H).fill("");
 return F.id==="frase"?{txt:F.txt,tcor:F.tcor,fundo:F.fundo?F.tfundo:""}:F.id==="desenho"?{draw:F.des[k],fundo:F.fundo?F.dfundo:"",grelha:true}:{comFundo:F.fundo}}
function ficha(){ajusta();if(!fundoOK(F))F.fundo=false;const m=mod(F.id),G=grelha(m,F.forma,F.letra,F.tam,dadosF()),v=varOf(F.id,vt(F),F.forma,F.tam);
 $("fNome").textContent=PROD[F.id].t||m.nome;$("fTema").textContent=m.tema;$("fPreco").textContent=isNaN(precoItem(F))?"":eur(precoItem(F));
 $("fTipo").innerHTML=tiposDe(F.id).map(k=>`<button class="optb${k===F.tipo?" on":""}" data-v="${k}">${TIPOS[k]}<small>desde ${eur(minP(vars(F.id).filter(x=>x.tipo===k)))}</small></button>`).join("");
 const okF=fundoOK(F),temF=vars(F.id).some(x=>x.tipo===F.tipo+"f");$("fFundoWrap").hidden=!temF;
 $("fFundo").innerHTML=`<button class="optb${!F.fundo?" on":""}" data-f="0">Sem fundo<small>o plástico faz de fundo</small></button><button class="optb${F.fundo?" on":""}" data-f="1"${okF?"":" disabled"}>Com fundo bordado<small>${okF?"+ "+eur(extraFundo(F)):"só na redonda de 85 mm"}</small></button>`;
 $("fTam").innerHTML=tamsDe(F.id,F.tipo,F.forma).map(t=>{const al=altsDe(F.id,F.tipo,F.forma,t),a=al.includes(F.alt)?F.alt:al[0];return `<button class="optb${t===F.tam?" on":""}" data-t="${t}">${t} mm<small>${eur(precoItem({...F,tam:t,alt:a}))}</small></button>`}).join("");
 {const al=altsDe(F.id,F.tipo,F.forma,F.tam),p0=Math.min(...al.map(a=>precoItem({...F,alt:a})));$("fAltWrap").hidden=al.length<2;
  $("fAlt").innerHTML=al.map(a=>{const d=precoItem({...F,alt:a})-p0;return `<button class="optb${a===F.alt?" on":""}" data-a="${a}">${a} cm<small>${!isFinite(d)||Math.abs(d)<0.005?"incluída":"+ "+eur(d)}</small></button>`}).join("")}
 const fs=formasDe(F.id,F.tipo);
 document.querySelectorAll("#fForma .optb").forEach(b=>{b.hidden=!fs.includes(b.dataset.v);b.classList.toggle("on",b.dataset.v===F.forma)});
 document.querySelector('#fForma [data-v="redonda"] small').textContent="Ø "+F.tam+" mm";document.querySelector('#fForma [data-v="quadrada"] small').textContent=F.tam+" × "+F.tam+" mm";
 $("fLetraBox").style.display=F.id==="inicial"?"block":"none";
 $("fFraseBox").style.display=F.id==="frase"?"block":"none";$("fDesBox").style.display=F.id==="desenho"?"block":"none";$("ficha").classList.toggle("desenho",F.id==="desenho");$("fCanvas").classList.toggle("pintar",F.id==="desenho");
 const pal=(sel,extra)=>(extra?`<button class="dot none${!sel?" on":""}" data-c="" title="Sem fundo" aria-label="Sem fundo"></button>`:"")+PALETA.map(c=>`<button class="dot sm${c===sel?" on":""}" data-c="${c}" style="background:${BY[c][2]}" title="Anchor ${anc(c)} · ${BY[c][1]}" aria-label="Anchor ${anc(c)} ${BY[c][1]}"></button>`).join("");
 if(F.id==="frase"){const P=PR[F.forma+F.tam],n=ladoFrase(P,F.forma),cg=capacidade(n,FONTES[0]),cp=capacidade(n,FONTES[1]),L=paginar(F.txt,n);
  $("fCap").textContent=`Nesta caixa cabem ${cg.linhas} linha${cg.linhas>1?"s":""} de ${cg.porLinha} letras grandes, ou ${cp.linhas} linhas de ${cp.porLinha} letras pequenas.`;
  $("fTxt").maxLength=cp.porLinha*cp.linhas+cp.linhas;$("fTxtN").textContent=`${[...F.txt].length}/${$("fTxt").maxLength}`;
  $("fTxtErr").textContent=L===null?"Não cabe: encurta a frase, divide palavras compridas ou escolhe uma caixa maior.":"";
  $("fTxtInfo").textContent=L&&!L.vazio?`Vai em ${L.f.nome}, ${L.linhas.length} linha${L.linhas.length>1?"s":""}.`:"";
  $("fTCor").innerHTML=pal(F.tcor);$("fTFundo").innerHTML=pal(F.tfundo);$("fTFundoBox").style.display=F.fundo?"block":"none"}
 if(F.id==="desenho"){$("fDCor").innerHTML=pal(F.dcor);$("fDFundo").innerHTML=pal(F.dfundo);$("fDFundoBox").style.display=F.fundo?"block":"none"}
 const Gd=F.fundo?null:grelha(m,F.forma,F.letra,F.tam,F.id==="frase"?{...dadosF(),fundo:""}:F.id==="desenho"?{...dadosF(),fundo:""}:{}),sug=Gd&&Gd.pontos?corSugerida(F.id,Gd):PADRAO[F.id];
 $("fCor").innerHTML=CORES.map(([c,n])=>`<button class="dot${c===F.cor?" on":""}${c===sug?" sug":""}" data-c="${c}" style="background:${c}" title="${n}${c===sug?" · a cor sugerida":""}" aria-label="Tampa ${n}${c===sug?", sugerida":""}"></button>`).join("");
 const pp=Gd&&Gd.pontos?perde(Gd,F.cor):0;
 $("fCorAviso").innerHTML=pp>=0.12?`Nesta cor, ${Math.round(pp*100)}% dos pontos quase não se veem. ${F.cor!==sug?`Sugerimos <button class="lnk" data-c="${sug}">${corNome(sug).toLowerCase()}</button>${F.id==="frase"||F.id==="desenho"?" ou outras cores de fio":""}.`:"Experimenta outras cores de fio."}`:F.cor===sug&&!F.fundo?"A cor sugerida para este desenho.":"";
 $("fCorAviso").classList.toggle("mau",pp>=0.12);
 $("fBase").innerHTML=`<button class="dot igual${!F.base?" on":""}" data-c="" title="Igual à tampa" aria-label="Base igual à tampa" style="background:${F.cor}"><span>=</span></button>`+CORES.map(([c,n])=>`<button class="dot${c===F.base?" on":""}" data-c="${c}" style="background:${c}" title="${n}" aria-label="Base ${n}"></button>`).join("");
 $("fCorNome").textContent=corNome(F.cor);$("fBaseNome").textContent=F.base?corNome(F.base):"igual à tampa";
 $("fPontos").textContent=G.pontos;$("fTempo").textContent=F.tipo==="bordado"?"Pronto":tempo(G.pontos);$("fTempoLab").textContent=F.tipo==="bordado"?"já bordado":"a bordar";$("fPontosLab").textContent=F.fundo?"pontos com fundo":"pontos";$("fCores").textContent=Object.keys(G.cont).length;if($("fNivel"))$("fNivel").textContent=F.tipo==="bordado"?"—":F.id==="desenho"&&!G.pontos?"—":nivel(G);
 const nc=Object.keys(G.cont).length;
 $("fInkit").innerHTML=(F.tipo==="bordado"?["Caixa impressa em 3D, já bordada à mão",F.fundo?"Com o fundo todo bordado":"O desenho bordado; a cor da caixa faz de fundo","Contra-tampa já posta: não se veem as costas","Feita por encomenda, com as cores que escolheres"]
  :[`Caixa impressa em 3D: base, ${F.fundo?"tampa toda furada para o fundo":"tampa com furos só onde há pontos"} e contra-tampa`,`Fios Anchor das ${nc} cores, cortados à medida e enrolados em bobines`,"Agulha de ponta romba (não pica)","Folheto com o esquema a cores e as instruções passo a passo","Tirinha de papel para enfiar a linha na agulha"]).map(t=>`<li>${t}</li>`).join("");
 $("fAviso").textContent=m.min&&G.n<m.min?"Este desenho tem muito detalhe; fica melhor na caixa maior.":"";
 $("fQtd").textContent=F.qtd;document.querySelectorAll("#fVista button").forEach(b=>b.classList.toggle("on",b.dataset.v===F.vista));
 if(F.vista==="esquema"&&CZ.verEsquema){const leg=desenhaEsquema($("fCanvas"),m,F.forma,F.letra,460,F.tam,dadosF());$("fLeg").innerHTML=leg.map(([k,s])=>`<span><i style="background:${BY[k][2]};color:${lum(rgb(BY[k][2]))<140?"#fff":"#000"}">${s}</i>Anchor ${anc(k)}</span>`).join("");$("fLeg").hidden=false}
 else{desenha($("fCanvas"),m,F.forma,F.cor,F.letra,pxF(),F.tam,F.base,dadosF());$("fLeg").hidden=true}
 aplicaZoom();
 const ok=v&&v.a;$("fJuntar").disabled=!ok;if(CAT){$("fJuntar").disabled=!v;$("fJuntar").textContent=v?TXT_ENC:"Indisponível"}else $("fJuntar").textContent=!v?"Indisponível":ok?"Juntar ao carrinho":"Esgotado";
 $("fPreco2").textContent=isNaN(precoItem(F))?"":eur(precoItem(F)*F.qtd)}
function ligarFicha(){
 $("fVista").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(!b)return;F.vista=b.dataset.v;ficha()});
 $("fTam").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(!b)return;F.tam=+b.dataset.t;ficha()});
 $("fAlt").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;F.alt=+b.dataset.a;ficha()});
 $("fForma").addEventListener("click",e=>{const b=e.target.closest(".optb");if(!b)return;F.forma=b.dataset.v;ficha()});
 $("fCor").addEventListener("click",e=>{const b=e.target.closest(".dot");if(!b)return;F.cor=b.dataset.c;if(F.base===F.cor)F.base="";ficha()});
 $("fBase").addEventListener("click",e=>{const b=e.target.closest(".dot");if(!b)return;F.base=b.dataset.c===F.cor?"":b.dataset.c;ficha()});
 $("fLetra").addEventListener("input",e=>{F.letra=limpaLetra(e.target.value);ficha()});
 $("fTipo").addEventListener("click",e=>{const b=e.target.closest(".optb");if(!b)return;F.tipo=b.dataset.v;ficha()});
$("fFundo").addEventListener("click",e=>{const b=e.target.closest(".optb");if(!b||b.disabled)return;F.fundo=b.dataset.f==="1";ficha()});
$("fCorAviso").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b){F.cor=b.dataset.c;ficha()}});
 $("fTxt").addEventListener("input",e=>{F.txt=e.target.value;ficha()});
 $("fTCor").addEventListener("click",e=>{const b=e.target.closest(".dot");if(b){F.tcor=b.dataset.c;ficha()}});
 $("fTFundo").addEventListener("click",e=>{const b=e.target.closest(".dot");if(b){F.tfundo=b.dataset.c;ficha()}});
 $("fDCor").addEventListener("click",e=>{const b=e.target.closest(".dot");if(b){F.dcor=b.dataset.c;if(F.ferr==="borracha")F.ferr="pincel";ficha()}});
 $("fDFundo").addEventListener("click",e=>{const b=e.target.closest(".dot");if(b){F.dfundo=b.dataset.c;ficha()}});
 $("fFerr").addEventListener("click",e=>{const b=e.target.closest(".optb");if(!b)return;if(b.dataset.v==="limpar"){F.des[F.forma+F.tam]=null;ficha();return}F.ferr=b.dataset.v;ficha()});
 ligarDesenho();
 $("fMenos").onclick=()=>{F.qtd=Math.max(1,F.qtd-1);$("fQtd").textContent=F.qtd;$("fPreco2").textContent=eur(precoItem(F)*F.qtd)};
 $("fMais").onclick=()=>{F.qtd=Math.min(20,F.qtd+1);$("fQtd").textContent=F.qtd;$("fPreco2").textContent=eur(precoItem(F)*F.qtd)};
 $("fJuntar").onclick=async()=>{
  if(F.id==="frase"){const L=paginar(F.txt,ladoFrase(PR[F.forma+F.tam],F.forma));if(!L||L.vazio){$("fTxtErr").textContent=L?"Escreve a tua frase.":"A frase não cabe nesta caixa.";return}}
  if(F.id==="desenho"){const a=F.des[F.forma+F.tam]||[];if(!a.some(Boolean)){$("fDesErr").textContent="Desenha alguma coisa na tampa primeiro.";return}}
  const extra=F.id==="frase"?{txt:limpaFrase(F.txt).trim(),tcor:F.tcor,tfundo:F.fundo?F.tfundo:""}:F.id==="desenho"?{dz:codDes(F.des[F.forma+F.tam]),dfundo:F.fundo?F.dfundo:""}:{};
  if(CAT){const it={...F,...extra,fundo:F.fundo&&fundoOK(F)?1:0,letra:F.id==="inicial"?F.letra:"",base:F.base};
   const pr=precoItem(F),linhas=["Olá! Queria encomendar:",semHtml(tituloItem(it)),semHtml(detalheItem(it)),`Quantidade: ${F.qtd}`+(isNaN(pr)?"":` · ${eur(pr*F.qtd)}`)];
   linhas.push("","Código do pedido (não apagues):",codPedido(it));
   await pedirDirect(linhas.join("\n"));return}
  const b=$("fJuntar");b.disabled=true;b.textContent="A juntar…";
  try{await juntar({...F,...extra,fundo:F.fundo&&fundoOK(F)?1:0,letra:F.id==="inicial"?F.letra:"",base:F.base});
   const nome=PROD[F.id].t||mod(F.id).nome;if(!$("ficha").classList.contains("inline"))fechar();toast(`${nome} juntou-se ao carrinho`);abrirCarrinho()}
  catch(err){toast(err.message||"Não foi possível juntar ao carrinho")}
  finally{ficha()}}}
/* desenhar na tampa */
let aPintar=false;
function celula(e){const c=$("fCanvas"),t=c._t;if(!t)return -1;const r=c.getBoundingClientRect(),sc=c.width/r.width,P=t.P;
 const xm=((e.clientX-r.left)*sc-t.cx)/t.s,ym=(t.cy-(e.clientY-r.top)*sc)/t.s,k=Math.floor((xm-P.X(0))/P.o.passo),row=P.ny-2-Math.floor((ym-P.Y(0))/P.o.passo);
 if(k<0||k>=P.W||row<0||row>=P.H)return -1;const i=row*P.W+k;return P.cell[i]?i:-1}
function pinta(e){const i=celula(e);if(i<0)return;$("fDesErr").textContent="";const P=PR[F.forma+F.tam],a=F.des[F.forma+F.tam];
 if(F.ferr==="balde"){const alvo=a[i],nova=F.dcor;if(alvo===nova)return;const st=[i];while(st.length){const q=st.pop();if(q<0||q>=a.length||!P.cell[q]||a[q]!==alvo)continue;a[q]=nova;const r=Math.floor(q/P.W),c=q%P.W;
   if(c>0)st.push(q-1);if(c<P.W-1)st.push(q+1);st.push(q-P.W,q+P.W)}}
 else a[i]=F.ferr==="borracha"?"":F.dcor;
 desenha($("fCanvas"),mod("desenho"),F.forma,F.cor,"A",pxF(),F.tam,F.base,dadosF())}
/* zoom para desenhar com mais detalhe */
const ZOOMS=[1,1.5,2,3,4],zAtivo=()=>F.id==="desenho"&&F.vista==="bordado";
const pxF=()=>{const z=zAtivo()?F.zoom:1,dpr=Math.min(window.devicePixelRatio||1,2);return Math.min(460*z,3200/dpr)};
function aplicaZoom(){const z=zAtivo()?F.zoom:1;$("fCanvas").style.width=(z*100)+"%";$("fZoom").hidden=!zAtivo();$("fZv").textContent=Math.round(z*100)+"%";
 $("fZm").disabled=z<=1;$("fZp").disabled=z>=4;$("fZw").classList.toggle("zoomed",z>1);if(z<=1&&F.ferr==="mover")F.ferr="pincel";$("fMover").hidden=z<=1;
 $("fMover").classList.toggle("on",F.ferr==="mover");document.querySelectorAll("#fFerr .optb").forEach(b=>b.classList.toggle("on",b.dataset.v===F.ferr));$("fCanvas").classList.toggle("mover",F.ferr==="mover")}
function mudaZoom(dir,cx,cy){const w=$("fZw"),i=ZOOMS.indexOf(F.zoom),n=ZOOMS[Math.max(0,Math.min(ZOOMS.length-1,i+dir))];if(n===F.zoom)return;
 const r=w.getBoundingClientRect();cx=cx??r.width/2;cy=cy??r.height/2;const fx=(w.scrollLeft+cx)/w.scrollWidth,fy=(w.scrollTop+cy)/w.scrollHeight;
 F.zoom=n;ficha();w.scrollLeft=fx*w.scrollWidth-cx;w.scrollTop=fy*w.scrollHeight-cy}
$("fZm").onclick=()=>mudaZoom(-1);$("fZp").onclick=()=>mudaZoom(1);
$("fMover").onclick=()=>{F.ferr=F.ferr==="mover"?"pincel":"mover";aplicaZoom()};
$("fZw").addEventListener("wheel",e=>{if(!zAtivo()||!(e.ctrlKey||e.metaKey))return;e.preventDefault();const r=$("fZw").getBoundingClientRect();mudaZoom(e.deltaY<0?1:-1,e.clientX-r.left,e.clientY-r.top)},{passive:false});
let arrasto=null;
$("fCanvas").addEventListener("pointerdown",e=>{if(F.id!=="desenho"||F.vista!=="bordado")return;e.preventDefault();
 if(F.ferr==="mover"){const w=$("fZw");arrasto={x:e.clientX,y:e.clientY,l:w.scrollLeft,t:w.scrollTop};$("fCanvas").setPointerCapture(e.pointerId);return}
 $("fCanvas").setPointerCapture(e.pointerId);aPintar=true;pinta(e)});
function destaca(e){const h=$("fHover");if(!h)return;const i=F.id==="desenho"&&F.ferr!=="mover"&&e?celula(e):-1;if(i<0){h.hidden=true;return}
 const c=$("fCanvas"),t=c._t,P=t.P,r=c.getBoundingClientRect(),sc=r.width/c.width,k=i%P.W,row=Math.floor(i/P.W),jt=P.ny-1-row,
 L=(t.cx+P.X(k)*t.s)*sc+c.offsetLeft,T=(t.cy-P.Y(jt)*t.s)*sc+c.offsetTop,Z=P.o.passo*t.s*sc;
 Object.assign(h.style,{left:L+"px",top:T+"px",width:Z+"px",height:Z+"px",borderColor:F.ferr==="borracha"?"#fff":BY[F.dcor][2]});h.hidden=false}
$("fCanvas").addEventListener("pointerleave",()=>destaca(null));
$("fCanvas").addEventListener("pointermove",e=>{destaca(e);if(arrasto){const w=$("fZw");w.scrollLeft=arrasto.l-(e.clientX-arrasto.x);w.scrollTop=arrasto.t-(e.clientY-arrasto.y);return}if(aPintar&&F.ferr!=="balde")pinta(e)});
const pararPintar=()=>{arrasto=null;if(aPintar){aPintar=false;ficha()}};$("fCanvas").addEventListener("pointerup",pararPintar);$("fCanvas").addEventListener("pointercancel",pararPintar);
function ligarDesenho(){}

/* código do pedido para a app dos kits: o mesmo _cz, compacto (desenho em RLE) e em base64url */
function zCZ(i){const z={id:i.id,tipo:i.tipo,fundo:i.fundo?1:0,forma:i.forma,tam:i.tam,alt:i.alt||5,cor:i.cor,base:i.base||""};
 if(i.id==="inicial")z.letra=i.letra||"";if(i.id==="frase")Object.assign(z,{txt:i.txt||"",tcor:i.tcor||"",tfundo:i.fundo?i.tfundo||"":""});if(i.id==="desenho")Object.assign(z,{dz:i.dz||"",dfundo:i.fundo?i.dfundo||"":""});return z}
const rle=s=>String(s||"").replace(/(.)\1*/g,r=>r[0]+(r.length>1?r.length:""));
function codPedido(i){const z=zCZ(i);if(z.dz){z.dzr=rle(z.dz);delete z.dz}const b=new TextEncoder().encode(JSON.stringify(z));let t="";b.forEach(c=>t+=String.fromCharCode(c));
 return "CZ1."+btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
/* propriedades da encomenda: visíveis para o cliente e, em _cz, tudo o que é preciso para produzir */
function props(i){const p={};p["Cor da tampa"]=corNome(i.cor);p["Cor da base"]=i.base?corNome(i.base):"Igual à tampa";p["Altura da caixa"]=`${i.alt||5} cm`;
 if(i.id==="inicial")p["Letra"]=i.letra;
 if(i.id==="frase"){p["Frase"]=i.txt.replace(/\n/g," / ");p["Cor das letras"]=`Anchor ${anc(i.tcor)}`;p["Fundo bordado"]=i.fundo&&i.tfundo?`Anchor ${anc(i.tfundo)}`:"Sem fundo"}
 if(i.id==="desenho"){p["Desenho"]=`${decDes(i.dz,1e5).filter(Boolean).length} pontos desenhados`;p["Fundo bordado"]=i.fundo&&i.dfundo?`Anchor ${anc(i.dfundo)}`:"Sem fundo"}
 p["_cz"]=JSON.stringify(zCZ(i));
 return p}

/* carrinho da Shopify */
let SC={items:[],item_count:0,total_price:0,original_total_price:0,requires_shipping:false};
async function api(u,o){const r=await fetch(ROOT+u,{headers:{"Content-Type":"application/json",Accept:"application/json"},...o});let j=null;try{j=await r.json()}catch(e){}
 if(!r.ok)throw new Error((j&&(j.description||j.message))||"Não foi possível atualizar o carrinho");return j}
async function lerCarrinho(){try{SC=await api("cart.js")}catch(e){}conta();if($("cVista")&&(aberto==="carrinho"||!$("carrinho")))vistaCarrinho()}
async function juntar(it){let item;
 if(it.tipo==="vale")item={id:it.vid,quantity:1,properties:it.props};
 else{const v=varOf(it.id,vt(it),it.forma,it.tam,it.alt);if(!v)throw new Error("Esta opção não está disponível.");item={id:v.id,quantity:it.qtd||1,properties:props(it)}}
 await api("cart/add.js",{method:"POST",body:JSON.stringify({items:[item]})});await lerCarrinho()}
function conta(){const n=$("nCart");if(n)n.textContent=SC.item_count||0}
const itemCZ=li=>{try{const o=JSON.parse((li.properties&&li.properties._cz)||"null");if(o&&/f$/.test(o.tipo||"")){o.tipo=o.tipo.slice(0,-1);o.fundo=1}if(o&&!ALTURAS.includes(o.alt))o.alt=5;return o&&o.tipo!=="tampa"&&mod(o.id)&&PR[o.forma+o.tam]?o:null}catch(e){return null}};
const visiveis=li=>Object.entries(li.properties||{}).filter(([k,v])=>v&&!k.startsWith("_")&&!k.startsWith("__")).map(([k,v])=>`${esc(k==="Recipient name"?"Para":k==="Recipient email"?"Email":k==="Message"?"Mensagem":k)}: ${esc(v)}`).join(" · ");
function abrirCarrinho(){if($("carrinho")){vistaCarrinho();abrir("carrinho")}else if($("cVista"))vistaCarrinho();else location.href=ROOT+"cart"}
function vistaCarrinho(){const V=$("cVista");if(!V)return;const items=SC.items||[];
 const total=SC.total_price/100,orig=(SC.original_total_price||SC.total_price)/100,desc=Math.max(0,orig-total);
 const fis=!!SC.requires_shipping,falta=Math.max(0,GRATIS-total),pct=GRATIS?Math.min(100,total/GRATIS*100):100;
 const barra=items.length&&fis&&GRATIS?`<div class="frete"><p>${falta>0?`Faltam <b>${eur(falta)}</b> para teres portes grátis`:"<b>Tens portes grátis!</b> 🎉"}</p><div class="fbar"><i style="width:${pct}%"></i></div></div>`:"";
 const cz=items.map(itemCZ),nk=items.reduce((a,li,k)=>a+(cz[k]&&(cz[k].tipo==="kit"||cz[k].tipo==="bordado")?li.quantity:0),0);
 const sug=[];if(DUO&&nk%2===1)sug.push(`<button class="sug" data-s="duo"><b>Junta outro kit</b><small>e poupas ${eur(DUO)} com o Pack Duo</small></button>`);
 const kt=cz.findIndex(i=>i&&i.tipo==="kit"&&!i.fundo&&!mod(i.id).custom&&fundoOK(i));
 if(kt>=0){const i=cz[kt];sug.push(`<button class="sug" data-s="fundo" data-k="${kt}"><b>Fundo bordado em ${esc(PROD[i.id].t||mod(i.id).nome)}</b><small>a tampa vem toda furada, + ${eur(extraFundo(i))}</small></button>`)}
 const titulos=[...new Set([...(SC.cart_level_discount_applications||[]).map(d=>d.title),...items.flatMap(li=>(li.line_level_discount_allocations||[]).map(a=>a.discount_application&&a.discount_application.title))].filter(Boolean))];
 V.innerHTML=`<h2 id="cTitulo" style="margin:4px 0 12px;font-size:28px">O teu carrinho</h2>`+barra+(items.length?items.map((li,ix)=>{const i=cz[ix];
   const tit=i?tituloItem(i):esc(li.product_title)+(li.variant_title&&!/default/i.test(li.variant_title)?` · ${esc(li.variant_title)}`:"");
   const det=i?detalheItem(i):visiveis(li);
   const pr=li.final_line_price!==li.original_line_price?`<s style="color:var(--soft);font-weight:600">${eur(li.original_line_price/100)}</s> ${eur(li.final_line_price/100)}`:eur(li.final_line_price/100);
   const img=i||li.gift_card?`<canvas data-ix="${ix}"></canvas>`:li.image?`<img src="${li.image}&width=144" alt="" width="72" height="72">`:`<canvas data-ix="${ix}"></canvas>`;
   return `<div class="cit">${img}<div><h4>${tit}</h4><p>${det}</p><p><b>${pr}</b></p></div>
   <div class="qty"><button data-q="-1" data-ix="${ix}" aria-label="Menos">−</button><span>${li.quantity}</span><button data-q="1" data-ix="${ix}" aria-label="Mais">+</button></div></div>`}).join("")+
   `<div class="tot"><span>Subtotal</span><span>${eur(orig)}</span>${desc>0.004?`<span>${esc(titulos.join(", ")||"Descontos")}</span><span>−${eur(desc)}</span>`:""}<span>Envio</span><span>${!fis?"Sem portes":GRATIS&&total>=GRATIS?"Grátis":"Calculado no pagamento"}</span><span class="big">Total</span><span class="big">${eur(total)}</span></div>
   ${sug.length?`<div class="lab" style="margin-top:4px">Sugestões</div><div class="sugs">${sug.slice(0,3).join("")}</div>`:""}
   <button class="cta" style="width:100%;justify-content:center" id="cSeguir">Finalizar encomenda</button>
   <p class="hint" style="text-align:center;margin-top:8px">Pagamento seguro. Os portes e os descontos aparecem no passo seguinte.</p>`
  :`<div class="empty"><p style="font-size:44px;margin:0">🧵</p><p>O carrinho está vazio.</p><a class="cta" href="${ROOT}#kits" data-fechar>Ver os kits</a></div>`);
 V.querySelectorAll("canvas[data-ix]").forEach(c=>{const li=items[+c.dataset.ix],i=cz[+c.dataset.ix];if(i)desenha(c,mod(i.id),i.forma,i.cor,i.letra||"A",72,i.tam,i.base,dadosItem(i));else desenhaVale(c,Math.round(li.final_price/100),72)});
 const s=$("cSeguir");if(s)s.onclick=()=>{s.disabled=true;s.textContent="A abrir o pagamento…";location.href=ROOT+"checkout"}}
function ligarCarrinho(){const V=$("cVista");if(!V)return;
 V.addEventListener("click",async e=>{const s=e.target.closest("[data-s]");
  if(s){if(s.dataset.s==="duo"){if($("grade")){fechar();filtro="Todos";montra();$("kits").scrollIntoView({behavior:"smooth"})}else location.href=ROOT+"#kits";return}
   if(s.dataset.s==="fundo"){const k=+s.dataset.k,li=SC.items[k],i=itemCZ(li);if(i){s.disabled=true;try{await juntar({...i,fundo:1,qtd:li.quantity});SC=await api("cart/change.js",{method:"POST",body:JSON.stringify({line:k+1,quantity:0})});conta();vistaCarrinho();toast("Fundo bordado juntado")}catch(err){toast(err.message)}}return}}
  const b=e.target.closest("[data-q]");if(!b)return;const ix=+b.dataset.ix,li=SC.items[ix];if(!li)return;
  V.classList.add("busy");try{SC=await api("cart/change.js",{method:"POST",body:JSON.stringify({line:ix+1,quantity:Math.max(0,li.quantity+(+b.dataset.q))})})}catch(err){toast(err.message)}
  V.classList.remove("busy");conta();vistaCarrinho()});
 document.querySelectorAll("[data-abrir-carrinho]").forEach(b=>b.addEventListener("click",e=>{if(!$("carrinho"))return;e.preventDefault();abrirCarrinho()}))}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function dadosItem(i){if(i.id==="frase")return {txt:i.txt,tcor:i.tcor,fundo:i.fundo?i.tfundo:""};if(i.id==="desenho"){const P=PR[i.forma+i.tam];return {draw:decDes(i.dz,P.W*P.H),fundo:i.fundo?i.dfundo:""}}return {comFundo:!!i.fundo}}
function tituloItem(i){if(i.tipo==="vale")return `Vale-oferta de ${eur(i.valor)}`;const m=mod(i.id);return `${m.nome}${i.letra?` · «${i.letra}»`:""}${i.id==="frase"?` · «${esc(i.txt.replace(/\n/g," / "))}»`:""}${i.tipo!=="kit"?` · ${TIPOS[i.tipo]}`:""}${i.fundo?" · com fundo bordado":""}`}
function detalheItem(i){if(i.tipo==="vale")return `Para ${esc(i.para)}${i.de?`, de ${esc(i.de)}`:""}${i.msg?` · «${esc(i.msg)}»`:""} · enviado por email`;
 const ex=i.id==="frase"?` · letras ${BY[i.tcor][1].toLowerCase()} (Anchor ${anc(i.tcor)})${i.tfundo?`, fundo ${BY[i.tfundo][1].toLowerCase()}`:""}`:i.id==="desenho"?` · desenho do cliente, ${decDes(i.dz,1e5).filter(Boolean).length} pontos${i.dfundo?` + fundo ${BY[i.dfundo][1].toLowerCase()}`:""}`:"";
 return `${nomeCaixa(i.forma,i.tam,i.alt||5)} · ${nomeCores(i)}`+ex}
function desenhaVale(c,valor,px){const dpr=Math.min(window.devicePixelRatio||1,2),S=Math.round(px*dpr),x=c.getContext("2d");c.width=S;c.height=S;
 x.fillStyle="#14223f";x.fillRect(0,0,S,S);x.fillStyle="#c72b3b";x.beginPath();x.roundRect(S*0.1,S*0.24,S*0.8,S*0.52,S*0.08);x.fill();
 x.strokeStyle="#ffc840";x.lineWidth=S*0.04;x.beginPath();x.moveTo(S*0.62,S*0.24);x.lineTo(S*0.62,S*0.76);x.stroke();
 x.fillStyle="#fff";x.font=`700 ${Math.round(S*0.2)}px Fredoka,Nunito,sans-serif`;x.textAlign="center";x.textBaseline="middle";x.fillText(valor+"€",S*0.36,S*0.51)}
function tituloVale(){return ""}

/* vale-oferta (cartão de oferta da Shopify) */
function ligarVale(){const box=$("vVal");if(!box)return;const vs=VALE?VALE.v.filter(v=>v.a!==false):[];if(!vs.length){const s=box.closest("section");if(s)s.hidden=true;return}
 const valor=v=>parseFloat(String(v.o[0]||"").replace(",","."))||v.p/100;let sel=vs[Math.min(1,vs.length-1)];
 const pinta=()=>{box.innerHTML=vs.map(v=>`<button class="optb${v===sel?" on":""}" data-v="${v.id}">${eur(v.p/100)}</button>`).join("");$("vValor").textContent=eur(sel.p/100)};pinta();
 box.addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(!b)return;sel=vs.find(v=>String(v.id)===b.dataset.v);pinta()});
 ["vPara","vEmail","vMsg"].forEach(id=>{const el=$(id);if(el)el.addEventListener("input",()=>$("vErro").textContent="")});
 $("vJuntar").onclick=async()=>{const para=$("vPara").value.trim(),email=$("vEmail").value.trim(),msg=$("vMsg").value.trim().slice(0,200);
  if(!para){$("vErro").textContent="Escreve o nome de quem recebe o vale.";return}
  if(email&&!/^\S+@\S+\.\S+$/.test(email)){$("vErro").textContent="O email de quem recebe não parece válido.";return}
  const p=email?{"__shopify_send_gift_card_to_recipient":"on","Recipient email":email,"Recipient name":para,"Message":msg}:{"Para":para,...(msg?{"Mensagem":msg}:{})};
  if(CAT){await pedirDirect([`Olá! Queria um vale-oferta de ${eur(sel.p/100)}.`,`Para: ${para}`,email?`Email de quem recebe: ${email}`:"",msg?`Mensagem: ${msg}`:""].filter(Boolean).join("\n"));return}
  const b=$("vJuntar");b.disabled=true;
  try{await juntar({tipo:"vale",vid:sel.id,props:p});toast(`Vale de ${eur(sel.p/100)} juntou-se ao carrinho`);["vPara","vEmail","vMsg"].forEach(id=>$(id).value="");abrirCarrinho()}
  catch(err){$("vErro").textContent=err.message}finally{b.disabled=false}}}

/* partilhar a caixa personalizada */
let imgPartilha=null;
async function gerarPartilha(){const m=mod(F.id),S=1080,c=document.createElement("canvas");c.width=S;c.height=S;const x=c.getContext("2d");
 const g=x.createRadialGradient(S/2,S*0.45,S*0.1,S/2,S/2,S*0.75);g.addColorStop(0,"#1d3160");g.addColorStop(1,"#14223f");x.fillStyle=g;x.fillRect(0,0,S,S);
 const b=document.createElement("canvas");desenha(b,m,F.forma,F.cor,F.letra,760,F.tam,F.base,dadosF());x.drawImage(b,(S-760*b.width/b.width)/2,120,760,760*b.height/b.width);
 x.fillStyle="#ffc840";x.font="700 64px Fredoka,Nunito,sans-serif";x.textAlign="center";x.fillText(F.id==="frase"||F.id==="desenho"?"Feito por mim":m.nome,S/2,96);
 x.fillStyle="#fff";x.font="700 40px Fredoka,Nunito,sans-serif";x.fillText("Cruzinha · kits de ponto de cruz",S/2,S-60);
 for(let k=0;k<20;k++){x.fillStyle=["#c72b3b","#ffffff","#3f7a3a","#ffffff"][k%4];x.fillRect(k*S/20,S-18,S/20,18)}
 return await new Promise(r=>c.toBlob(r,"image/png"))}
function ligarPartilha(){const b=$("fPartilhar");if(!b)return;
 b.onclick=async()=>{imgPartilha=await gerarPartilha();$("pImg").src=URL.createObjectURL(imgPartilha);$("pMsg").textContent="";
  $("pPartilhar").hidden=!(navigator.canShare&&navigator.canShare({files:[new File([imgPartilha],"cruzinha.png",{type:"image/png"})]}));$("partilha").hidden=false};
 $("pFechar").onclick=()=>{$("partilha").hidden=true};
 $("pPartilhar").onclick=async()=>{try{await navigator.share({files:[new File([imgPartilha],"cruzinha.png",{type:"image/png"})],title:"A minha caixa Cruzinha"})}catch(e){if(e&&e.name!=="AbortError")$("pMsg").textContent="Não foi possível partilhar daqui: guarda a imagem e partilha-a depois."}};
 $("pGuardar").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(imgPartilha);a.download="a-minha-caixa-cruzinha.png";document.body.appendChild(a);a.click();a.remove();$("pMsg").textContent="Imagem guardada."}}

/* 13. decoração de Natal: neve discreta e luzes no cabeçalho; liga de 20 nov a 6 jan (inclusive) */
function natal(){if(!CZ.natal)return;const d=new Date(),m=d.getMonth(),dia=d.getDate();if(!((m===10&&dia>=20)||m===11||(m===0&&dia<=6)))return;
 const reduz=matchMedia("(prefers-reduced-motion: reduce)").matches,hd=document.querySelector("header");document.body.classList.add("natal");
 if(hd&&!hd.querySelector(".luzes")){const L=document.createElement("div");L.className="luzes";L.setAttribute("aria-hidden","true");const cores=["#c72b3b","#f5d45e","#61c680","#a3d8e1","#f59a5f"];
  const n=Math.max(12,Math.round(innerWidth/46));L.innerHTML=Array.from({length:n},(_,i)=>`<i style="--c:${cores[i%cores.length]};--d:${(i%5)*0.37}s"></i>`).join("");hd.appendChild(L)}
 if(reduz)return;const c=document.createElement("canvas");c.className="neve";c.setAttribute("aria-hidden","true");document.body.appendChild(c);const x=c.getContext("2d");
 let W,H,fl=[];const tam=()=>{W=c.width=innerWidth;H=c.height=innerHeight;const n=Math.round(Math.min(70,W*H/26000));while(fl.length<n)fl.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.2,v:0.25+Math.random()*0.6,o:Math.random()*6});fl.length=n};
 tam();addEventListener("resize",tam);let t=0;const step=()=>{if(document.hidden){requestAnimationFrame(step);return}t+=0.01;x.clearRect(0,0,W,H);x.fillStyle="rgba(255,255,255,.85)";
  for(const f of fl){f.y+=f.v;f.x+=Math.sin(t+f.o)*0.3;if(f.y>H+4){f.y=-4;f.x=Math.random()*W}x.globalAlpha=0.35+f.r/5;x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()}x.globalAlpha=1;requestAnimationFrame(step)};step()}
let tt=null;function toast(t){const el=$("toast");if(!el)return;el.textContent=t;el.style.display="block";clearTimeout(tt);tt=setTimeout(()=>el.style.display="none",2400)}
function faixa(){const el=$("faixa");if(!el)return;let fechada=false;try{fechada=sessionStorage.getItem("faixa-fechada")==="1"}catch(e){}
 const ate=el.dataset.ate?new Date(el.dataset.ate+"T23:59:59"):null;if(fechada||(ate&&!isNaN(ate)&&new Date()>ate)){el.remove();return}el.hidden=false;
 el.querySelector("button").onclick=()=>{el.remove();try{sessionStorage.setItem("faixa-fechada","1")}catch(e){}}}

/* arranque */
const sc=$("scrim");if(sc)sc.addEventListener("click",fechar);
document.addEventListener("click",e=>{if(e.target.closest("[data-fechar]"))fechar()});
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#guia"]');if(a){const g=$("guia");if(g)g.open=true}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){fechar();const p=$("partilha");if(p)p.hidden=true}});
faixa();natal();hero();colecoes();montra();destaques();ligarMontra();ligarVale();ligarCarrinho();
if($("ficha")){ligarFicha();ligarPartilha();const fi=$("ficha");if(fi.classList.contains("inline")){const m=fi.dataset.modelo;if(PROD[m])abrirFicha(m)}}
if(!CAT){conta();lerCarrinho()}
if(CAT)document.querySelectorAll('header a.cartbtn').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();pedirDirect("Olá! Gostava de encomendar um kit Cruzinha.")}));
window.CZloja={abrirFicha,abrirCarrinho,lerCarrinho,desenha,mod,PADRAO,amostra,pedirDirect,toast};
})();
