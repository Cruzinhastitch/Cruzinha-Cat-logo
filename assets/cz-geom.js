/* Geometria dos produtos (caixa quadrada, caixa redonda, moldura) e geração de STL. Precisa de earcut. */
function rrect(w,h,r,seg){seg=seg||10;r=Math.max(0.01,Math.min(r,w/2-0.01,h/2-0.01));const p=[],cx=w/2-r,cy=h/2-r;
 for(const [x,y,a0] of [[cx,cy,0],[-cx,cy,90],[-cx,-cy,180],[cx,-cy,270]])for(let i=0;i<=seg;i++){const a=(a0+90*i/seg)*Math.PI/180;p.push([x+r*Math.cos(a),y+r*Math.sin(a)])}
 return p}
function circ(r,seg){seg=seg||120;const p=[];for(let i=0;i<seg;i++){const a=i/seg*2*Math.PI;p.push([r*Math.cos(a),r*Math.sin(a)])}return p}
function area(p){let a=0;for(let i=0;i<p.length;i++){const [x1,y1]=p[i],[x2,y2]=p[(i+1)%p.length];a+=x1*y2-x2*y1}return a/2}
const ccw=p=>area(p)>0?p:p.slice().reverse(), cw=p=>area(p)<0?p:p.slice().reverse();
function tri(T,a,b,c,z,up){const s=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 if((s>0)!==up){const t=b;b=c;c=t}T.push([[a[0],a[1],z],[b[0],b[1],z],[c[0],c[1],z]])}
function face(T,outer,holes,z,up){outer=ccw(outer);holes=holes.map(cw);
 const flat=[],hi=[];outer.forEach(p=>flat.push(p[0],p[1]));holes.forEach(h=>{hi.push(flat.length/2);h.forEach(p=>flat.push(p[0],p[1]))});
 const idx=earcut(flat,hi.length?hi:null,2),P=i=>[flat[2*i],flat[2*i+1]],N=flat.length/2;
 /* reparação de junções em T: se um lado de um triângulo passa por outro vértice, divide o triângulo */
 const onSeg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy;if(L<1e-12)return -1;const t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L;
  if(t<=1e-9||t>=1-1e-9)return -1;const cx=a[0]+t*dx-p[0],cy=a[1]+t*dy-p[1];return cx*cx+cy*cy<1e-12?t:-1};
 for(let i=0;i<idx.length;i+=3){const v=[idx[i],idx[i+1],idx[i+2]],Q=v.map(P),ring=[];let split=false;
  for(let e=0;e<3;e++){const a=Q[e],b=Q[(e+1)%3],mid=[];ring.push(a);
   for(let k=0;k<N;k++){if(k===v[e]||k===v[(e+1)%3])continue;const p=P(k),t=onSeg(p,a,b);if(t>0)mid.push([t,p])}
   if(mid.length){split=true;mid.sort((x,y)=>x[0]-y[0]);mid.forEach(m=>ring.push(m[1]))}}
  if(!split){tri(T,Q[0],Q[1],Q[2],z,up);continue}
  const c=[(Q[0][0]+Q[1][0]+Q[2][0])/3,(Q[0][1]+Q[1][1]+Q[2][1])/3];
  for(let k=0;k<ring.length;k++)tri(T,c,ring[k],ring[(k+1)%ring.length],z,up)}}
function walls(T,loop,z0,z1){for(let i=0;i<loop.length;i++){const a=loop[i],b=loop[(i+1)%loop.length];
 T.push([[a[0],a[1],z0],[b[0],b[1],z0],[b[0],b[1],z1]]);T.push([[a[0],a[1],z0],[b[0],b[1],z1],[a[0],a[1],z1]])}}
function prism(T,outer,holes,z0,z1){face(T,outer,holes,z0,false);face(T,outer,holes,z1,true);walls(T,ccw(outer),z0,z1);holes.forEach(h=>walls(T,cw(h),z0,z1))}

/* Calcula o contorno, a aba e a grelha de furos de um produto.
   o.forma: "quadrada" | "redonda" | "moldura" */
function produto(o){const t=o.passo/2,folgaBorda=0.6;let out,lipO=null,lipI=null,win=null,ok,ext,info={};
 if(o.forma==="redonda"){const R=o.Dm/2,Rl=R-o.parede-o.folga,Ri=Rl-o.aba;out=circ(R);lipO=circ(Rl);lipI=circ(Ri);ext=[2*R,2*R];const fc=o.folgaCt??0.05;info.ct=circ(Ri-fc,360);info.ctI=circ(Ri-fc-0.8,360);
  ok=(x,y)=>Math.hypot(Math.abs(x)+t,Math.abs(y)+t)<=Ri-folgaBorda}
 else if(o.forma==="moldura"){const vert=o.orient!=="h",pw=vert?o.fotoW:o.fotoH,ph=vert?o.fotoH:o.fotoW,ww=pw-2*o.sobre,wh=ph-2*o.sobre,OW=ww+2*o.orla,OH=wh+2*o.orla;
  out=rrect(OW,OH,4);win=rrect(ww,wh,1.5);ext=[OW,OH];info={pw,ph,ww,wh,OW,OH};
  const z=o.zona||"toda",dentro=(x,y)=>Math.abs(x)+t<=OW/2-1.2&&Math.abs(y)+t<=OH/2-1.2&&!(Math.abs(x)-t<ww/2+1.2&&Math.abs(y)-t<wh/2+1.2);
  const zona=(x,y)=>z==="baixo"?y+t<-wh/2-1.2:z==="cimabaixo"?Math.abs(y)-t>wh/2+1.2:z==="cantos"?(Math.abs(y)-t>wh/2+1.2&&Math.abs(x)-t>ww/2+1.2):true;
  ok=(x,y)=>dentro(x,y)&&zona(x,y)}
 else{const r2=Math.max(0.5,o.raio-o.parede),lw=o.L-2*o.parede-2*o.folga,ld=o.D-2*o.parede-2*o.folga,iw=lw-2*o.aba,id=ld-2*o.aba;
  out=rrect(o.L,o.D,o.raio);lipO=rrect(lw,ld,r2);lipI=rrect(iw,id,Math.max(0.3,r2-o.aba));ext=[o.L,o.D];const fc=o.folgaCt??0.05;info.ct=rrect(iw-2*fc,id-2*fc,Math.max(0.3,r2-o.aba-fc));info.ctI=rrect(iw-2*fc-1.6,id-2*fc-1.6,Math.max(0.3,r2-o.aba-fc-0.8));
  ok=(x,y)=>Math.abs(x)+t<=iw/2-folgaBorda&&Math.abs(y)+t<=id/2-folgaBorda}
 /* experimenta as duas paridades da grelha e fica com a que tem mais furos */
 let best=null;
 for(const px of [0,1])for(const py of [0,1]){const nx=2*Math.ceil(ext[0]/o.passo/2)+2+px,ny=2*Math.ceil(ext[1]/o.passo/2)+2+py;
  const xs=[],ys=[];for(let i=0;i<nx;i++)xs.push((i-(nx-1)/2)*o.passo);for(let j=0;j<ny;j++)ys.push((j-(ny-1)/2)*o.passo);
  let n=0;const H=new Uint8Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if(ok(xs[i],ys[j])){H[j*nx+i]=1;n++}
  if(!best||n>best.n)best={n,nx,ny,H}}
 /* recorta às linhas e colunas com furos */
 let i0=1e9,i1=-1,j0=1e9,j1=-1;for(let j=0;j<best.ny;j++)for(let i=0;i<best.nx;i++)if(best.H[j*best.nx+i]){i0=Math.min(i0,i);i1=Math.max(i1,i);j0=Math.min(j0,j);j1=Math.max(j1,j)}
 const nx=i1-i0+1,ny=j1-j0+1,holes=new Uint8Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)holes[j*nx+i]=best.H[(j+j0)*best.nx+i+i0];
 const ox=(i0-(best.nx-1)/2),oy=(j0-(best.ny-1)/2);
 const X=i=>(i+ox)*o.passo,Y=j=>(j+oy)*o.passo,CX=i=>(i+ox-0.5)*o.passo,CY=j=>(j+oy-0.5)*o.passo;
 /* pontos de cruz: célula (r,k) entre furos (k,k+1) e linhas jt=ny-1-r e jt-1 (r=0 é a linha de cima) */
 const W=nx-1,Hc=ny-1,cell=new Uint8Array(W*Hc);
 for(let r=0;r<Hc;r++)for(let k=0;k<W;k++){const jt=ny-1-r,jb=jt-1;cell[r*W+k]=holes[jt*nx+k]&holes[jt*nx+k+1]&holes[jb*nx+k]&holes[jb*nx+k+1]}
 return {forma:o.forma,o,out,lipO,lipI,win,nx,ny,holes,X,Y,CX,CY,W,H:Hc,cell,ext,info,nFuros:best.n}}

/* Preenche uma face com as "telhas" à volta de cada furo (malha regular) e o resto com earcut */
function tileFill(T,C,P,z,up,win){const h=P.o.furo/2,E=new Map(),kp=p=>p[0].toFixed(5)+","+p[1].toFixed(5);
 for(let j=0;j<P.ny;j++)for(let i=0;i<P.nx;i++){if(!P.holes[j*P.nx+i])continue;
  const x=P.X(i),y=P.Y(j),A=[P.CX(i),P.CY(j)],B=[P.CX(i+1),P.CY(j)],Cc=[P.CX(i+1),P.CY(j+1)],D=[P.CX(i),P.CY(j+1)];
  const a=[x-h,y-h],b=[x+h,y-h],c=[x+h,y+h],d=[x-h,y+h];
  for(const [p,q,r] of [[A,B,b],[A,b,a],[B,Cc,c],[B,c,b],[Cc,D,d],[Cc,d,c],[D,A,a],[D,a,d]])tri(T,p,q,r,z,up);
  for(const [p,q] of [[A,B],[B,Cc],[Cc,D],[D,A]]){const rk=kp(q)+">"+kp(p);if(E.has(rk))E.delete(rk);else E.set(kp(p)+">"+kp(q),[p,q])}}
 const S=new Map();for(const [p,q] of E.values()){const k=kp(p);if(!S.has(k))S.set(k,[]);S.get(k).push([p,q])}
 const loops=[];
 while(S.size){const k0=S.keys().next().value,l=[];let k=k0;
  while(S.has(k)){const arr=S.get(k),e=arr.pop();if(!arr.length)S.delete(k);l.push(e[0]);k=kp(e[1]);if(k===k0)break}
  if(l.length>2)loops.push(l)}
 const outerL=loops.filter(l=>area(l)>0),innerL=loops.filter(l=>area(l)<0);
 if(!loops.length){face(T,C,win?[win]:[],z,up);return}
 if(win&&!innerL.length){face(T,C,[...outerL,win],z,up);return}
 face(T,C,outerL,z,up);innerL.forEach(l=>face(T,l.slice().reverse(),win?[win]:[],z,up))}

function placaFurada(P){const T=[],o=P.o,z1=o.esp;
 tileFill(T,P.out,P,0,false,P.win);walls(T,ccw(P.out),0,z1);if(P.win)walls(T,cw(P.win),0,z1);
 const h=o.furo/2;for(let j=0;j<P.ny;j++)for(let i=0;i<P.nx;i++)if(P.holes[j*P.nx+i]){const x=P.X(i),y=P.Y(j);walls(T,cw([[x-h,y-h],[x+h,y-h],[x+h,y+h],[x-h,y+h]]),0,z1)}
 if(P.lipO){const z2=z1+o.abaAlt;face(T,P.out,[P.lipO],z1,true);tileFill(T,P.lipI,P,z1,true,null);
  walls(T,ccw(P.lipO),z1,z2);walls(T,cw(P.lipI),z1,z2);face(T,P.lipO,[P.lipI],z2,true)}
 else tileFill(T,P.out,P,z1,true,P.win);
 return T}

/* Furos só onde há pontos: cada ponto usa os 4 furos dos cantos da sua quadrícula */
function furosDe(P,g){const h=new Uint8Array(P.nx*P.ny);let n=0;
 for(let r=0;r<P.H;r++)for(let k=0;k<P.W;k++){if(!g[r*P.W+k])continue;const jt=P.ny-1-r;
  for(const [i,j] of [[k,jt],[k+1,jt],[k,jt-1],[k+1,jt-1]])if(P.holes[j*P.nx+i]&&!h[j*P.nx+i]){h[j*P.nx+i]=1;n++}}
 return {h,n}}
function comFuros(P,g){const f=furosDe(P,g);return Object.assign({},P,{holes:f.h,nFuros:f.n})}

/* Contra-tampa: encaixa por dentro da aba da tampa e esconde as costas do bordado.
   Placa de 1,2 mm + rebordo de 2 mm que a afasta dos fios. Imprime com a placa na mesa. */
/* densifica um contorno para ter pontos a cada ~0,8 mm (o entalhe precisa deles) */
function denso(pl,max){max=max||0.8;const o=[];for(let i=0;i<pl.length;i++){const a=pl[i],b=pl[(i+1)%pl.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/max));for(let k=0;k<n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}return o}
/* Contra-tampa: encaixa por dentro da aba da tampa e esconde as costas do bordado.
   Placa de 1,2 mm + rebordo de 2 mm que a afasta dos fios, e um entalhe para a tirar com a unha ou a agulha.
   Imprime com a placa na mesa. */
function contraTampa(P){const T=[],o=P.o,e=o.ct||1.2,v=o.vao||2;if(!P.info.ct)return T;
 const rd=P.forma==="redonda",out0=rd?P.info.ct:denso(P.info.ct),inn0=rd?P.info.ctI:denso(P.info.ctI),Y=Math.max(...out0.map(p=>p[1])),w=10,d=5;
 const corta=(pl,lim)=>pl.map(([x,y])=>{if(y>0&&Math.abs(x)<w){const t=Math.abs(x)/w,f=Math.sqrt(Math.max(0,1-t*t));return [x,Math.min(y,lim+(Y-lim)*(1-f))]}return [x,y]});
 const out=corta(out0,Y-d),inn=corta(inn0,Y-d-0.8);
 face(T,out,[],0,false);walls(T,ccw(out),0,e+v);face(T,inn,[],e,true);walls(T,cw(inn),e,e+v);face(T,out,[inn],e+v,true);return T}
/* A tampa imprime-se com a face de fora na mesa: espelha-se para o desenho ficar certo depois de a virar */
function espelho(T){return T.map(([a,b,c])=>[[-a[0],a[1],a[2]],[-c[0],c[1],c[2]],[-b[0],b[1],b[2]]])}

function baseCaixa(P){const o=P.o,T=[],out=P.out;
 const inn=o.forma==="redonda"?circ(o.Dm/2-o.parede):rrect(o.L-2*o.parede,o.D-2*o.parede,Math.max(0.5,o.raio-o.parede));
 face(T,out,[],0,false);walls(T,ccw(out),0,o.A);face(T,out,[inn],o.A,true);walls(T,cw(inn),o.fundo,o.A);face(T,inn,[],o.fundo,true);return T}

/* Costas da moldura: placa com furo para pendurar + calhas em U onde a fotografia entra por cima */
function costasMoldura(P){const o=P.o,{OW,OH,pw,ph}=P.info,T=[],e=2,cal=3;
 const furoP=circ(2.6,40).map(([x,y])=>[x,y+OH/2-14]);
 prism(T,rrect(OW,OH,4),[furoP],0,e);
 const sx=pw/2+0.7,sy=ph/2+0.7,X=OW/2-0.01,Y=OH/2-0.01;
 if(sx<X-3&&sy<Y-3){const U=[[-X,-Y],[X,-Y],[X,Y],[sx,Y],[sx,-sy],[-sx,-sy],[-sx,Y],[-X,Y]];prism(T,U,[],e-0.1,e+cal)}
 return T}
/* Pé para a moldura ficar de pé (cola-se atrás) */
function peMoldura(P){const T=[],h=Math.min(90,P.info.OH*0.55);prism(T,[[0,0],[28,0],[6,h],[0,h]],[],0,5);return T}

function stl(T,name){const buf=new ArrayBuffer(84+50*T.length),v=new DataView(buf);
 const hd=("ponto cruz "+name).slice(0,79);for(let i=0;i<hd.length;i++)v.setUint8(i,hd.charCodeAt(i)&127);
 v.setUint32(80,T.length,true);let p=84;
 for(const [a,b,c] of T){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
  const l=Math.hypot(...n)||1;n=n.map(x=>x/l);for(const x of [...n,...a,...b,...c]){v.setFloat32(p,x,true);p+=4}v.setUint16(p,0,true);p+=2}
 return buf}
