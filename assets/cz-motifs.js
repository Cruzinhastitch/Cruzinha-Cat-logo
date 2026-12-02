/* 20 modelos desenhados em vetor (espaço 100 × 100) e convertidos para qualquer grelha. */
const DMC=[["453","Cinza concha claro","#D7CECB"],["3756","Azul-bebé muito claro","#EEFCFC"],["648","Cinza castor claro","#BCB4AC"],["841","Bege acastanhado claro","#B69B88"],["758","Terracota muito claro","#EEAA9B"],["778","Malva antigo muito claro","#DFB3BB"],["3052","Verde-acinzentado médio","#889268"],["B5200","Branco neve","#FFFFFF"],["3865","Branco inverno","#F9F7F1"],["762","Cinza muito claro","#ECECEC"],["415","Cinza pérola","#D3D3D6"],["318","Cinza","#ABABAB"],["413","Cinza pedra","#565656"],["310","Preto","#000000"],["433","Castanho","#7A451F"],["435","Castanho mel","#B87748"],["738","Bege","#ECCC9E"],["945","Pele","#FBD5BB"],["307","Limão","#FDED54"],["444","Amarelo","#FFD600"],["727","Amarelo-claro","#FFF1AF"],["725","Amarelo-ouro","#FFC840"],["741","Laranja-claro","#FFA32B"],["740","Tangerina","#FF8313"],["352","Coral claro","#FD9C97"],["350","Coral","#E04848"],["321","Vermelho","#C72B3B"],["816","Grená","#970B23"],["776","Rosa","#FCB0B9"],["600","Fúcsia","#CD2F63"],["553","Violeta","#A3638B"],["3325","Azul-claro","#B8D2E6"],["799","Azul médio","#7495B6"],["798","Azul","#466A8E"],["820","Azul-marinho","#0E365C"],["996","Azul elétrico","#30C2EC"],["704","Verde-lima","#9ECF34"],["703","Verde-claro","#7BB547"],["702","Verde-relva","#47A72F"],["700","Verde vivo","#07731B"],["699","Verde-pinheiro","#056517"]];
const BY=Object.fromEntries(DMC.map(d=>[d[0],d]));
/* Os fios são Anchor Mouliné: as cores continuam identificadas internamente pelo código DMC de origem,
   e o cliente vê sempre o número Anchor equivalente. */
const ANCHOR={"453": "231", "3756": "1037", "648": "900", "841": "1082", "758": "868", "778": "968", "3052": "262", "B5200": "1", "3865": "2", "762": "234", "415": "398", "318": "399", "413": "236", "310": "403", "433": "358", "435": "1046", "738": "361", "945": "881", "307": "289", "444": "290", "727": "293", "725": "305", "741": "304", "740": "316", "352": "9", "350": "11", "321": "9046", "816": "1005", "776": "24", "600": "59", "553": "98", "3325": "129", "799": "136", "798": "131", "820": "134", "996": "433", "704": "256", "703": "238", "702": "226", "700": "228", "699": "923"};
const anc=c=>ANCHOR[c]||c;
let USED=null;const K=c=>{if(USED)USED.add(c);return BY[c][2]};

function P(x,pts,col){x.fillStyle=K(col);x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()}
function Cc(x,cx,cy,r,col){x.fillStyle=K(col);x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
function E(x,cx,cy,rx,ry,rot,col){x.fillStyle=K(col);x.beginPath();x.ellipse(cx,cy,rx,ry,rot||0,0,7);x.fill()}
function Rr(x,a,b,w,h,col){x.fillStyle=K(col);x.fillRect(a,b,w,h)}
function L(x,pts,w,col,cap){x.strokeStyle=K(col);x.lineWidth=w;x.lineCap=cap||"round";x.lineJoin="round";x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}
function star(cx,cy,R,r,n,rot){const p=[];for(let i=0;i<2*n;i++){const a=(rot||-90)*Math.PI/180+i*Math.PI/n,q=i%2?r:R;p.push([cx+q*Math.cos(a),cy+q*Math.sin(a)])}return p}
function heart(x,cx,cy,s,col){x.fillStyle=K(col);x.beginPath();x.moveTo(cx,cy+s*0.9);
 x.bezierCurveTo(cx-s*1.3,cy+s*0.1,cx-s*0.9,cy-s*0.9,cx,cy-s*0.35);x.bezierCurveTo(cx+s*0.9,cy-s*0.9,cx+s*1.3,cy+s*0.1,cx,cy+s*0.9);x.fill()}

function cara(x){Cc(x,50,50,45,"741");Cc(x,50,50,41,"444")}
function boca(x){x.strokeStyle=K("310");x.lineWidth=5;x.lineCap="round";x.beginPath();x.arc(50,52,22,0.18*Math.PI,0.82*Math.PI);x.stroke()}
/* Paleta da loja: 16 cores (fios Anchor) partilhadas por todos os kits */
const PALETA=["310","3865","321","725","741","776","945","738","433","699","703","820","3325","798","799","415"];
const MAPA={"444":"725","307":"725","727":"3865","B5200":"3865","350":"321","816":"321","352":"776","600":"776","996":"3325","762":"3865","413":"310","318":"415","704":"703","702":"703","700":"699","740":"741","435":"433","553":"820"};
function naPaleta(c){if(!c||PALETA.includes(c))return c;if(MAPA[c])return MAPA[c];
 const [r,g,b]=[1,3,5].map(i=>parseInt(BY[c][2].slice(i,i+2),16));let best=PALETA[0],bd=1e9;
 for(const p of PALETA){const [R,G,B]=[1,3,5].map(i=>parseInt(BY[p][2].slice(i,i+2),16)),d=(R-r)**2+(G-g)**2+(B-b)**2;if(d<bd){bd=d;best=p}}return best}
const MODELOS=[
{id:"painatal",nome:"Pai Natal",tema:"Natal",fundo:"738",min:25,d:x=>{
 const neve=(cx,cy,s)=>{L(x,[[cx-s,cy],[cx+s,cy]],3,"3865","butt");L(x,[[cx,cy-s],[cx,cy+s]],3,"3865","butt")};
 neve(12,14,4.5);neve(89,44,4.5);neve(11,52,4.5);neve(88,10,3.5);
 x.fillStyle=K("321");x.beginPath();x.moveTo(28,30);x.bezierCurveTo(29,10,48,4,59,6);x.bezierCurveTo(69,8,76,15,79,24);x.lineTo(73,28);x.closePath();x.fill();
 Cc(x,79,23,6,"3865");
 x.fillStyle=K("3865");x.beginPath();x.roundRect(24,26,52,9,4.5);x.fill();
 x.fillStyle=K("321");x.beginPath();x.roundRect(29,53,42,34,9);x.fill();
 E(x,26,65,6.5,11,0.3,"321");E(x,74,65,6.5,11,-0.3,"321");
 Cc(x,22,75,4.5,"3865");Cc(x,78,75,4.5,"3865");
 Rr(x,29,71,42,6,"310");Rr(x,45,70,10,8,"3865");Rr(x,48,72,4,4,"310");
 Rr(x,50-1.5,53,3,18,"3865");
 Rr(x,29,83,42,5,"3865");
 Rr(x,33,88,13,8,"310");Rr(x,54,88,13,8,"310");
 E(x,50,42,17,8.5,0,"945");
 x.fillStyle=K("3865");x.beginPath();x.moveTo(32,44);x.bezierCurveTo(32,58,41,63,50,63);x.bezierCurveTo(59,63,68,58,68,44);x.bezierCurveTo(62,49,57,50,50,50);x.bezierCurveTo(43,50,38,49,32,44);x.fill();
 Cc(x,43,40,2.6,"310");Cc(x,57,40,2.6,"310");Cc(x,50,45,3,"321");
 Cc(x,22,75,4.5,"3865");Cc(x,78,75,4.5,"3865")}},
{id:"rena",nome:"Rena",tema:"Natal",fundo:"820",sim:true,min:21,d:x=>{
 x.strokeStyle=K("738");x.lineWidth=5;x.lineCap="round";x.lineJoin="round";
 for(const s of [-1,1]){x.beginPath();x.moveTo(50+s*14,30);x.lineTo(50+s*22,14);x.lineTo(50+s*30,4);x.stroke();
  x.beginPath();x.moveTo(50+s*22,14);x.lineTo(50+s*36,14);x.stroke();x.beginPath();x.moveTo(50+s*19,20);x.lineTo(50+s*12,10);x.stroke()}
 E(x,27,44,9,5,-0.5,"433");E(x,73,44,9,5,0.5,"433");
 E(x,50,58,22,27,0,"433");
 E(x,50,77,15,11,0,"738");
 Cc(x,41,52,3.4,"310");Cc(x,59,52,3.4,"310");Cc(x,42,51,1.2,"3865");Cc(x,60,51,1.2,"3865");
 Cc(x,50,70,6.5,"321")}},
{id:"pinguim",nome:"Pinguim",tema:"Natal",fundo:"3325",min:19,d:x=>{
 E(x,50,60,27,34,0,"310");E(x,50,66,18,26,0,"3865");
 x.fillStyle=K("321");x.beginPath();x.moveTo(26,34);x.bezierCurveTo(28,10,72,10,74,34);x.closePath();x.fill();
 Cc(x,50,11,6.5,"3865");x.fillStyle=K("3865");x.beginPath();x.roundRect(23,30,54,8,4);x.fill();
 Cc(x,41,46,5,"3865");Cc(x,59,46,5,"3865");Cc(x,42,47,2.6,"310");Cc(x,58,47,2.6,"310");
 P(x,[[44,54],[56,54],[50,61]],"741");
 Rr(x,30,64,40,6,"321");Rr(x,58,64,8,16,"321");
 E(x,40,95,8,3.5,0,"741");E(x,60,95,8,3.5,0,"741")}},
{id:"coroa",nome:"Coroa de Natal",tema:"Natal",fundo:"3865",sim:true,d:x=>{
 x.strokeStyle=K("703");x.lineWidth=17;x.beginPath();x.arc(50,48,29,0,7);x.stroke();
 for(let k=0;k<14;k++){const a=k*Math.PI*2/14;E(x,50+29*Math.cos(a),48+29*Math.sin(a),6,3.5,a,"699")}
 for(const a of [-2.4,-1.57,-0.74,0.2,2.95]){Cc(x,50+30*Math.cos(a),48+30*Math.sin(a),3.6,"321");Cc(x,50+30*Math.cos(Math.PI-a),48+30*Math.sin(Math.PI-a),3.6,"321")}
 P(x,[[50,78],[32,68],[32,90]],"321");P(x,[[50,78],[68,68],[68,90]],"321");
 P(x,[[46,80],[38,97],[46,95]],"321");P(x,[[54,80],[62,97],[54,95]],"321");Cc(x,50,79,5,"321")}},
{id:"gengibre",nome:"Bolacha de gengibre",tema:"Natal",fundo:"820",sim:true,min:21,d:x=>{
 Cc(x,50,22,15,"433");
 x.fillStyle=K("433");x.beginPath();x.roundRect(35,33,30,36,9);x.fill();
 E(x,28,46,13,7,-0.35,"433");E(x,72,46,13,7,0.35,"433");
 E(x,40,80,8,15,0.25,"433");E(x,60,80,8,15,-0.25,"433");
 Cc(x,44,19,2.6,"3865");Cc(x,56,19,2.6,"3865");
 x.strokeStyle=K("3865");x.lineWidth=2.6;x.lineCap="round";x.beginPath();x.arc(50,23,7,0.2*Math.PI,0.8*Math.PI);x.stroke();
 Cc(x,50,43,3.4,"321");Cc(x,50,55,3.4,"321");
 for(const s of [-1,1]){L(x,[[50+s*22,41],[50+s*19,51]],2.6,"3865");L(x,[[50+s*7,88],[50+s*15,85]],2.6,"3865")}}},
{id:"joaninha",nome:"Joaninha",tema:"Animais",fundo:"703",sim:true,d:x=>{
 x.strokeStyle=K("310");x.lineWidth=3.5;x.lineCap="round";
 for(const s of [-1,1]){x.beginPath();x.moveTo(50+s*6,20);x.quadraticCurveTo(50+s*12,6,50+s*20,8);x.stroke();Cc(x,50+s*20,8,3.5,"310")}
 x.fillStyle=K("310");x.beginPath();x.arc(50,30,15,Math.PI,0);x.fill();
 Cc(x,50,58,34,"321");
 Rr(x,48.5,26,3,66,"310");
 for(const [a,b,r] of [[36,44,6],[64,44,6],[30,62,6.5],[70,62,6.5],[39,80,5.5],[61,80,5.5]])Cc(x,a,b,r,"310");
 Cc(x,44,27,2.4,"3865");Cc(x,56,27,2.4,"3865")}},
{id:"morango",nome:"Morango",tema:"Outros",fundo:"776",sim:true,d:x=>{
 x.fillStyle=K("321");x.beginPath();x.moveTo(50,95);x.bezierCurveTo(26,82,12,52,20,36);x.bezierCurveTo(28,24,72,24,80,36);x.bezierCurveTo(88,52,74,82,50,95);x.fill();
 for(const [a,b] of [[50,44],[36,46],[64,46],[29,58],[43,59],[57,59],[71,58],[36,72],[50,74],[64,72],[44,86],[56,86]])E(x,a,b,2.8,3.8,0,"725");
 P(x,[[50,30],[30,22],[40,30],[34,14],[46,26],[50,10],[54,26],[66,14],[60,30],[70,22]],"703");
 Rr(x,48,4,4,10,"703")}},
{id:"panda",nome:"Panda",tema:"Animais",fundo:"703",sim:true,d:x=>{
 Cc(x,24,24,12,"310");Cc(x,76,24,12,"310");
 E(x,50,55,37,34,0,"3865");
 E(x,35,52,9,12,0.6,"310");E(x,65,52,9,12,-0.6,"310");
 Cc(x,37,51,3,"3865");Cc(x,63,51,3,"3865");
 E(x,50,66,7,5,0,"310");
 x.strokeStyle=K("310");x.lineWidth=3;x.lineCap="round";x.beginPath();x.moveTo(50,70);x.lineTo(50,75);x.stroke();
 x.beginPath();x.arc(45,75,5,0.1*Math.PI,0.9*Math.PI);x.stroke();x.beginPath();x.arc(55,75,5,0.1*Math.PI,0.9*Math.PI);x.stroke();
 Cc(x,27,68,4.5,"776");Cc(x,73,68,4.5,"776")}},
{id:"arvore",fundo:"820",nome:"Árvore de Natal",tema:"Natal",d:x=>{
 P(x,star(50,11,9,4,5),"725");
 P(x,[[50,16],[27,40],[73,40]],"699");P(x,[[50,28],[19,62],[81,62]],"699");P(x,[[50,44],[11,86],[89,86]],"699");
 L(x,[[37,33],[60,37]],4,"725");L(x,[[30,53],[70,57]],4,"725");L(x,[[22,76],[78,81]],4,"725");
 [[44,26],[57,46],[38,47],[64,68],[33,70],[50,62],[72,80],[26,82]].forEach(([a,b])=>Cc(x,a,b,3.6,"321"));
 Rr(x,43,86,14,9,"433")}},
{id:"floco",fundo:"3865",min:19,nome:"Floco de neve",tema:"Natal",d:x=>{
 for(let k=0;k<6;k++){const a=k*Math.PI/3-Math.PI/2,ca=Math.cos(a),sa=Math.sin(a);L(x,[[50,50],[50+44*ca,50+44*sa]],5,"798");
  for(const [t,l] of [[20,11],[33,8]])for(const s of [-1,1]){const b=a+s*0.75;L(x,[[50+t*ca,50+t*sa],[50+t*ca+l*Math.cos(b),50+t*sa+l*Math.sin(b)]],4,"3325")}}
 Cc(x,50,50,7,"820")}},
{id:"estrela",fundo:"820",nome:"Estrela",tema:"Natal",d:x=>{P(x,star(50,53,47,20,5),"725");P(x,star(50,53,26,11,5),"727");Cc(x,50,53,4,"741")}},
{id:"bola",fundo:"738",nome:"Bola de Natal",tema:"Natal",d:x=>{
 x.strokeStyle=K("413");x.lineWidth=3.5;x.beginPath();x.arc(50,13,5,0,7);x.stroke();
 Rr(x,42,17,16,9,"725");Cc(x,50,59,35,"321");
 x.save();x.beginPath();x.arc(50,59,35,0,7);x.clip();Rr(x,10,52,80,14,"725");
 for(let i=0;i<7;i++)Cc(x,18+i*11,59,3,"816");x.restore();Cc(x,37,41,5,"776")}},
{id:"boneco",fundo:"820",min:21,nome:"Boneco de neve",tema:"Natal",d:x=>{
 Cc(x,50,70,24,"799");Cc(x,50,70,20,"762");Cc(x,50,34,17,"799");Cc(x,50,34,13.5,"762");
 Rr(x,34,15,32,5,"310");Rr(x,39,2,22,15,"310");Rr(x,39,11,22,3,"321");
 Rr(x,33,46,34,6,"321");Rr(x,55,46,7,18,"321");
 Cc(x,44,31,2.6,"310");Cc(x,56,31,2.6,"310");P(x,[[50,35],[64,38],[50,39]],"740");
 Cc(x,50,63,2.8,"310");Cc(x,50,73,2.8,"310");Cc(x,50,83,2.8,"310")}},
{id:"bengala",fundo:"3865",min:15,nome:"Bengala doce",tema:"Natal",d:x=>{
 const path=[[60,94],[60,30]];x.strokeStyle=K("321");x.lineWidth=15;x.lineCap="round";x.beginPath();x.moveTo(60,94);x.lineTo(60,32);x.arc(44,32,16,0,Math.PI,true);x.lineTo(28,40);x.stroke();
 x.save();x.beginPath();x.moveTo(60,94);x.lineTo(60,32);x.arc(44,32,16,0,Math.PI,true);x.lineTo(28,40);x.lineWidth=15;x.lineCap="round";x.strokeStyle="rgba(0,0,0,1)";x.globalCompositeOperation="source-atop";
 for(let y=-10;y<110;y+=14)P(x,[[0,y],[100,y-30],[100,y-23],[0,y+7]],"700");x.restore()}},
{id:"sino",fundo:"820",nome:"Sino",tema:"Natal",d:x=>{
 x.fillStyle=K("725");x.beginPath();x.moveTo(50,16);x.bezierCurveTo(28,16,26,38,26,54);x.lineTo(16,76);x.lineTo(84,76);x.lineTo(74,54);x.bezierCurveTo(74,38,72,16,50,16);x.fill();
 Rr(x,18,68,64,8,"741");Cc(x,50,83,7,"433");
 P(x,[[50,14],[34,4],[34,22]],"321");P(x,[[50,14],[66,4],[66,22]],"321");Cc(x,50,14,4.5,"816")}},
{id:"presente",fundo:"738",min:15,quad:true,nome:"Presente",tema:"Natal",d:x=>{
 Rr(x,18,42,64,50,"321");Rr(x,13,32,74,13,"816");Rr(x,45,32,10,60,"725");
 E(x,38,23,13,8,-0.4,"725");E(x,62,23,13,8,0.4,"725");Cc(x,50,28,5,"741")}},
{id:"coracao",fundo:"3865",sim:true,nome:"Coração dos namorados",tema:"Amor",d:x=>{
 heart(x,50,55,38,"321");
 heart(x,21,30,7,"776");heart(x,79,30,7,"776");heart(x,17,70,6,"776");heart(x,83,70,6,"776");heart(x,50,13,6,"776")}},
{id:"azulejo",quad:true,fundo:"3865",sim:true,simV:true,nome:"Azulejo",tema:"Portugal",d:x=>{
 x.strokeStyle=K("820");x.lineWidth=6;x.strokeRect(5,5,90,90);
 P(x,[[50,14],[86,50],[50,86],[14,50]],"820");P(x,[[50,22],[78,50],[50,78],[22,50]],"3325");P(x,[[50,30],[70,50],[50,70],[30,50]],"798");
 for(let k=0;k<4;k++){const a=k*Math.PI/2;E(x,50+9*Math.cos(a),50+9*Math.sin(a),7,4,a,"3325")}Cc(x,50,50,5,"725");
 for(const [a,b] of [[19,19],[81,19],[19,81],[81,81]])P(x,[[a,b-8],[a+8,b],[a,b+8],[a-8,b]],"798")}},
{id:"galo",fundo:"738",min:21,nome:"Galo de Barcelos",tema:"Portugal",d:x=>{
 x.fillStyle=K("310");x.beginPath();x.moveTo(62,52);x.bezierCurveTo(70,24,90,16,94,30);x.bezierCurveTo(96,50,86,66,70,70);x.fill();
 E(x,52,62,27,19,0,"310");P(x,[[30,56],[26,30],[40,30],[44,56]],"310");Cc(x,33,26,10,"310");
 Cc(x,28,15,4.5,"321");Cc(x,35,13,4.5,"321");Cc(x,41,16,4,"321");P(x,[[24,24],[12,28],[24,30]],"725");
 E(x,30,36,3,5,0,"321");Cc(x,32,24,2,"B5200");
 heart(x,54,60,10,"321");Cc(x,40,52,3,"725");Cc(x,68,54,3,"725");Cc(x,62,72,3,"702");Cc(x,44,72,3,"702");
 Cc(x,84,32,3,"321");Cc(x,78,46,3,"725");
 L(x,[[46,80],[44,94]],4,"725");L(x,[[58,80],[60,94]],4,"725")}},
{id:"azulejoflor",quad:true,fundo:"3865",sim:true,simV:true,nome:"Azulejo flor",tema:"Portugal",d:x=>{
 x.strokeStyle=K("798");x.lineWidth=4;x.strokeRect(4,4,92,92);
 for(const [a,b] of [[4,4],[96,4],[4,96],[96,96]]){Cc(x,a,b,18,"820");Cc(x,a,b,10,"799")}
 for(let k=0;k<4;k++){const a=k*Math.PI/2;E(x,50+20*Math.cos(a),50+20*Math.sin(a),17,10,a,"820");E(x,50+21*Math.cos(a),50+21*Math.sin(a),9,4.5,a,"799")}
 for(let k=0;k<4;k++){const a=Math.PI/4+k*Math.PI/2;E(x,50+27*Math.cos(a),50+27*Math.sin(a),9,4,a,"798")}
 Cc(x,50,50,9,"725");Cc(x,50,50,4,"741")}},
{id:"azulejopadrao",quad:true,fundo:"3865",sim:true,simV:true,nome:"Azulejo de padrão",tema:"Portugal",d:x=>{
 for(const [a,b] of [[0,0],[100,0],[0,100],[100,100]]){P(x,[[a,b-32],[a+32,b],[a,b+32],[a-32,b]],"725");P(x,[[a,b-20],[a+20,b],[a,b+20],[a-20,b]],"798")}
 P(x,star(50,50,40,24,8,-90),"798");Cc(x,50,50,17,"3865");P(x,[[50,38],[62,50],[50,62],[38,50]],"725");Cc(x,50,50,4,"798")}},
{id:"coracaoviana",fundo:"321",sim:true,nome:"Coração de Viana",tema:"Portugal",d:x=>{
 P(x,[[50,1],[61,12],[56,22],[44,22],[39,12]],"725");
 heart(x,50,58,44,"725");heart(x,50,58,32,"321");heart(x,50,58,17,"725")}},
{id:"pastelnata",fundo:"820",sim:false,nome:"Pastel de nata",tema:"Portugal",d:x=>{
 Cc(x,50,50,46,"738");x.strokeStyle=K("741");x.lineWidth=2.4;
 for(let k=0;k<16;k++){const a=k*Math.PI/8;x.beginPath();x.moveTo(50+37*Math.cos(a),50+37*Math.sin(a));x.lineTo(50+45*Math.cos(a),50+45*Math.sin(a));x.stroke()}
 Cc(x,50,50,35,"725");
 const sp=[[36,32,4],[58,28,3],[28,54,3.5],[50,48,5],[68,50,3.5],[40,68,4],[62,70,3],[52,62,2.5],[70,34,2.5],[30,40,2.5]];
 for(const [a,b,r] of sp)Cc(x,a,b,r+3.5,"741");for(const [a,b,r] of sp)Cc(x,a,b,r,"433")}},
{id:"manjerico",fundo:"3325",min:21,nome:"Manjerico",tema:"Portugal",d:x=>{
 P(x,[[22,60],[78,60],[70,95],[30,95]],"741");Rr(x,18,57,64,9,"433");
 E(x,50,36,33,27,0,"699");for(const [a,b] of [[34,26],[52,18],[66,30],[42,40],[60,44],[28,42],[74,44],[48,30]])Cc(x,a,b,4,"703");
 L(x,[[72,50],[84,16]],2.4,"433");P(x,[[80,4],[99,4],[99,24],[80,24]],"3865");L(x,[[83,10],[96,10]],2,"321","butt");L(x,[[83,17],[96,17]],2,"321","butt");
 Cc(x,24,28,9,"321");Cc(x,24,28,4,"776")}},
{id:"eletrico",fundo:"3325",min:25,nome:"Elétrico",tema:"Portugal",d:x=>{
 Rr(x,0,82,100,4,"433");L(x,[[0,9],[100,9]],3,"310");L(x,[[50,26],[60,9]],3,"310");
 Rr(x,12,24,76,6,"415");Rr(x,8,30,84,44,"725");Rr(x,8,44,84,5,"3865");
 for(const a of [14,30,46,62])Rr(x,a,33,12,10,"820");Rr(x,78,33,10,30,"820");Rr(x,48,52,10,14,"433");
 Rr(x,8,68,84,6,"433");Cc(x,26,78,6,"310");Cc(x,74,78,6,"310")}},
{id:"andorinha",fundo:"738",sim:true,min:21,nome:"Andorinha",tema:"Portugal",d:x=>{
 x.fillStyle=K("820");x.beginPath();x.moveTo(50,40);x.bezierCurveTo(36,30,16,26,2,34);x.bezierCurveTo(14,42,30,52,46,58);x.fill();
 P(x,[[44,64],[32,96],[50,76]],"820");
 E(x,50,58,11,20,0,"820");E(x,50,64,7,13,0,"3865");Cc(x,50,32,10,"820");Cc(x,50,40,5.5,"321");
 P(x,[[46,24],[50,16],[54,24]],"310");Cc(x,44,30,2.2,"3865")}},
{id:"sardinha",assim:true,fundo:"3865",min:19,nome:"Sardinhas",tema:"Portugal",d:x=>{
 const sard=(cy,dir)=>{x.save();x.translate(50,cy);x.scale(dir,1);x.translate(-50,-cy);
  P(x,[[84,cy],[100,cy-12],[95,cy],[100,cy+12]],"798");
  E(x,48,cy,40,12,0,"415");x.save();x.beginPath();x.ellipse(48,cy,40,12,0,0,7);x.clip();Rr(x,0,cy-14,110,12,"798");Rr(x,0,cy-2,110,2.4,"820");x.restore();
  P(x,[[48,cy-11],[58,cy-19],[64,cy-10]],"798");Cc(x,18,cy-3,3.4,"3865");Cc(x,18,cy-3,1.9,"310");
  x.strokeStyle=K("820");x.lineWidth=2.2;x.beginPath();x.arc(30,cy,8,-1,1);x.stroke();x.restore()};
 sard(30,1);sard(72,-1)}},
{id:"arvorepastel",fundo:"453",min:21,nome:"Árvore de Natal pastel",tema:"Natal",proprias:true,d:x=>{
 E(x,50,100,66,12,0,"648");
 Rr(x,44,74,12,16,"841");
 P(x,[[50,44],[88,79],[12,79]],"3052");L(x,[[21,58.5],[79,58.5]],3,"3756","butt");
 P(x,[[50,26],[80,57],[20,57]],"3052");L(x,[[29,39.5],[71,39.5]],3,"3756","butt");
 P(x,[[50,14],[72,38],[28,38]],"3052");
 for(const [a,b,c] of [[43,31,"758"],[58,46,"778"],[36,50,"758"],[64,66,"758"],[30,70,"778"],[48,63,"778"]])Cc(x,a,b,4.2,c);
 Rr(x,4,77,20,15,"778");Rr(x,12,77,4,15,"841");Rr(x,4,83,20,3.5,"841");
 Rr(x,76,79,18,13,"758");Rr(x,83,79,4,13,"841")},
 post:(g,n)=>{const S=n>=30?["..X..","..X..","XXXXX","..X..","..X.."]:[".X.","XXX",".X."],h=S.length,w=S[0].length,r0=Math.round(0.1*n)-Math.floor(h/2),c0=Math.floor(n/2)-Math.floor(w/2);
  for(let r=0;r<h;r++)for(let c=0;c<w;c++)if(S[r][c]==="X"){const R=r0+r,C=c0+c;if(R>=0&&R<n&&C>=0&&C<n)g[R*n+C]="758"}}},
{id:"sorriso",min:13,sim:true,nome:"Sorriso",tema:"Smiles",fundo:"3325",d:x=>{cara(x);E(x,37,40,4.5,7.5,0,"310");E(x,63,40,4.5,7.5,0,"310");boca(x)}},
{id:"piscadela",min:17,nome:"Piscadela",tema:"Smiles",fundo:"776",d:x=>{cara(x);E(x,37,40,4.5,7.5,0,"310");L(x,[[56,42],[63,36],[70,42]],4.5,"310");boca(x);Cc(x,28,58,5,"352")}},
{id:"apaixonado",min:17,sim:true,nome:"Apaixonado",tema:"Smiles",fundo:"3865",d:x=>{cara(x);boca(x)},
 post:(g,n)=>{const H=n>=30?[".XX.XX.","XXXXXXX","XXXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."]:n>=24?[".XX.XX.","XXXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."]:[".X.X.","XXXXX","XXXXX",".XXX.","..X.."];
  const w=H[0].length,h=H.length,c0=Math.round(n*0.35)-Math.floor(w/2),r0=Math.round(n*0.42)-Math.floor(h/2);
  for(const c of [c0,n-c0-w])H.forEach((row,r)=>[...row].forEach((ch,k)=>{if(ch==="X")g[(r0+r)*n+c+k]="321"}))}},
{id:"riso",min:17,sim:true,nome:"A rir",tema:"Smiles",fundo:"3325",d:x=>{cara(x);L(x,[[29,42],[37,35],[45,42]],4.5,"310");L(x,[[55,42],[63,35],[71,42]],4.5,"310");
 x.fillStyle=K("816");x.beginPath();x.moveTo(28,54);x.lineTo(72,54);x.arc(50,54,22,0,Math.PI);x.closePath();x.fill();Rr(x,31,54,38,5,"B5200");E(x,50,70,10,5,0,"600")}},
{id:"fixe",sim:true,min:17,nome:"Óculos de sol",tema:"Smiles",fundo:"996",d:x=>{cara(x);
 x.fillStyle=K("310");x.beginPath();x.moveTo(20,34);x.lineTo(80,34);x.lineTo(78,40);x.quadraticCurveTo(76,52,64,52);x.quadraticCurveTo(54,52,52,40);x.lineTo(48,40);x.quadraticCurveTo(46,52,36,52);x.quadraticCurveTo(24,52,22,40);x.closePath();x.fill();
 x.strokeStyle=K("310");x.lineWidth=4.5;x.lineCap="round";x.beginPath();x.arc(50,52,20,0.25*Math.PI,0.75*Math.PI);x.stroke()}},
{id:"lingua",min:17,nome:"Língua de fora",tema:"Smiles",fundo:"703",d:x=>{cara(x);E(x,37,40,4.5,7.5,0,"310");E(x,63,40,4.5,7.5,0,"310");L(x,[[32,62],[68,62]],4.5,"310");
 x.fillStyle=K("600");x.beginPath();x.moveTo(44,62);x.lineTo(62,62);x.lineTo(62,72);x.arc(53,72,9,0,Math.PI);x.closePath();x.fill();L(x,[[53,64],[53,74]],2,"816")}},
{id:"timido",min:15,sim:true,nome:"Tímido",tema:"Smiles",fundo:"3865",d:x=>{cara(x);E(x,37,42,4,6,0,"310");E(x,63,42,4,6,0,"310");Cc(x,27,58,7,"776");Cc(x,73,58,7,"776");
 x.strokeStyle=K("310");x.lineWidth=4.5;x.lineCap="round";x.beginPath();x.arc(50,56,10,0.2*Math.PI,0.8*Math.PI);x.stroke()}},
{id:"flor",fundo:"738",nome:"Flor",tema:"Outros",d:x=>{
 L(x,[[50,52],[50,96]],5,"699");E(x,38,80,11,5,0.5,"703");E(x,62,72,11,5,-0.5,"703");
 for(let k=0;k<6;k++){const a=k*Math.PI/3;E(x,50+15*Math.cos(a),36+15*Math.sin(a),13,8,a,"600")}
 Cc(x,50,36,9,"725")}},
{id:"gato",fundo:"738",nome:"Gato",tema:"Animais",d:x=>{
 x.strokeStyle=K("413");x.lineWidth=7;x.lineCap="round";x.beginPath();x.moveTo(70,86);x.bezierCurveTo(94,86,94,58,82,52);x.stroke();
 E(x,50,70,24,23,0,"413");Cc(x,50,34,17,"413");P(x,[[34,30],[34,10],[46,22]],"413");P(x,[[66,30],[66,10],[54,22]],"413");
 E(x,43,33,3.4,4.5,0,"704");E(x,57,33,3.4,4.5,0,"704");P(x,[[47,41],[53,41],[50,44]],"776");
 E(x,40,91,8,4,0,"413");E(x,60,91,8,4,0,"413")}},
{id:"pata",fundo:"3865",nome:"Pata",tema:"Outros",d:x=>{
 x.fillStyle=K("433");x.beginPath();x.moveTo(50,46);x.bezierCurveTo(28,46,18,76,32,84);x.bezierCurveTo(42,90,58,90,68,84);x.bezierCurveTo(82,76,72,46,50,46);x.fill();
 E(x,22,44,8,11,-0.3,"433");E(x,40,24,8.5,12,-0.1,"433");E(x,60,24,8.5,12,0.1,"433");E(x,78,44,8,11,0.3,"433")}},
{id:"lua",fundo:"820",nome:"Lua e estrelas",tema:"Outros",d:x=>{
 x.save();x.beginPath();x.arc(42,52,34,0,7);x.arc(60,42,30,0,7,true);x.clip("evenodd");Cc(x,42,52,34,"725");x.restore();
},
 post:(g,n)=>{const G=[["...X...","...X...","..XXX..","XXXXXXX","..XXX..","...X...","...X..."],["..X..","..X..","XXXXX","..X..","..X.."],[".X.","XXX",".X."],["X"]];
  const sz=n>=30?[0,1,2,3]:n>=24?[1,2,2,3]:[1,2,3,3];
  const pos=[[0.66,0.42],[0.80,0.18],[0.86,0.66],[0.48,0.10]];
  pos.forEach(([fx,fy],i)=>{const S=G[sz[i]],h=S.length,w=S[0].length,r0=Math.round(fy*n)-Math.floor(h/2),c0=Math.round(fx*n)-Math.floor(w/2);
   for(let r=0;r<h;r++)for(let c=0;c<w;c++)if(S[r][c]==="X"){const R=r0+r,C=c0+c;if(R>=0&&R<n&&C>=0&&C<n)g[R*n+C]="3865"}})}},
{id:"arcoiris",fundo:"3325",nome:"Arco-íris",tema:"Outros",d:x=>{
 ["321","740","444","702","798","553"].forEach((c,i)=>{x.strokeStyle=K(c);x.lineWidth=7.2;x.beginPath();x.arc(50,72,42-i*7,Math.PI,0);x.stroke()});
 for(const s of [0,1]){const a=s?80:20;Cc(x,a-8,76,9,"415");Cc(x,a+4,72,11,"415");Cc(x,a+12,78,8,"415")}}},
{id:"cogumelo",fundo:"703",nome:"Cogumelo",tema:"Outros",d:x=>{
 x.fillStyle=K("738");x.beginPath();x.moveTo(38,52);x.lineTo(34,90);x.quadraticCurveTo(50,96,66,90);x.lineTo(62,52);x.fill();
 x.fillStyle=K("321");x.beginPath();x.moveTo(8,56);x.bezierCurveTo(8,10,92,10,92,56);x.closePath();x.fill();
 [[30,34],[52,24],[72,38],[46,46],[18,50],[84,52]].forEach(([a,b],i)=>Cc(x,a,b,i<3?6:4,"3865"));
 Cc(x,44,74,2.4,"433");Cc(x,56,74,2.4,"433")}},
{id:"inicial",min:17,fundo:"3865",nome:"Inicial",tema:"Personalizado",d:(x,o)=>{
 x.strokeStyle=K("321");x.lineWidth=5;x.beginPath();x.arc(50,50,40,0,7);x.stroke();
 for(let k=0;k<6;k++){const a=Math.PI*0.64+k*0.21;E(x,50+40*Math.cos(a),50+40*Math.sin(a),5,2.8,a+1.57,"703");
  const b=Math.PI*0.36-k*0.21;E(x,50+40*Math.cos(b),50+40*Math.sin(b),5,2.8,b+1.57,"703")}
 x.fillStyle=K("820");x.textAlign="center";x.textBaseline="alphabetic";x.font='bold 56px Georgia,"Times New Roman",serif';
 const tl=((o&&o.letra)||"A").slice(0,2);x.strokeStyle=K("820");x.lineWidth=3.5;x.lineJoin="round";x.strokeText(tl,50,70);x.fillText(tl,50,70)}},
];

/* Converte um modelo para uma grelha de n × n pontos */
function rasterizar(m,n,opt){const S=10,c=document.createElement("canvas");c.width=c.height=n*S;const x=c.getContext("2d");
 x.scale(n*S/100,n*S/100);USED=new Set();m.d(x,opt);const cols=[...USED];USED=null;const d=x.getImageData(0,0,n*S,n*S).data;
 const used=cols.map(k=>[k,BY[k][2],[1,3,5].map(i=>parseInt(BY[k][2].slice(i,i+2),16))]);
 const g=new Array(n*n).fill(""),CN=new Array(n*n),OP=new Array(n*n);
 for(let r=0;r<n;r++)for(let k=0;k<n;k++){const cnt={};let opaque=0;
  for(let yy=1;yy<S;yy+=2)for(let xx=1;xx<S;xx+=2){const i=((r*S+yy)*n*S+k*S+xx)*4;if(d[i+3]<128)continue;opaque++;
   let b=null,bd=1e9;for(const u of used){const e=(u[2][0]-d[i])**2+(u[2][1]-d[i+1])**2+(u[2][2]-d[i+2])**2;if(e<bd){bd=e;b=u[0]}}cnt[b]=(cnt[b]||0)+1}
  CN[r*n+k]=cnt;OP[r*n+k]=opaque;
  if(opaque>=0.42*(S/2)**2){let best=null,bv=0;for(const kk in cnt)if(cnt[kk]>bv){bv=cnt[kk];best=kk}g[r*n+k]=best}}
 /* simetria: onde o desenho original é simétrico (espelho em x=50), o par de quadradinhos espelhados decide-se em conjunto */
 if(!m.sim&&!m.assim){const NS=n*S,px=(X,Y)=>{const i=(Y*NS+X)*4;return d[i+3]<128?-1:(d[i]>>4)<<8|(d[i+1]>>4)<<4|(d[i+2]>>4)};
  for(let r=0;r<n;r++)for(let k=0;k<Math.floor(n/2);k++){const k2=n-1-k;let tot=0,ig=0;
   for(let yy=0;yy<S;yy++)for(let xx=0;xx<S;xx++){const Y=r*S+yy,X=k*S+xx;tot++;if(px(X,Y)===px(NS-1-X,Y))ig++}
   if(ig/tot<0.93)continue;const a=CN[r*n+k],b=CN[r*n+k2],c={};for(const q in a)c[q]=(c[q]||0)+a[q];for(const q in b)c[q]=(c[q]||0)+b[q];
   let v="";if(OP[r*n+k]+OP[r*n+k2]>=2*0.42*(S/2)**2){let bv=0;for(const q in c)if(c[q]>bv){bv=c[q];v=q}}g[r*n+k]=v;g[r*n+k2]=v}}
 if(m.sim)for(let r=0;r<n;r++)for(let k=0;k<Math.floor(n/2);k++)g[r*n+n-1-k]=g[r*n+k];
 if(m.simV)for(let r=0;r<Math.floor(n/2);r++)for(let k=0;k<n;k++)g[(n-1-r)*n+k]=g[r*n+k];
 if(m.post)m.post(g,n);
 if(opt&&opt.paleta)for(let i=0;i<g.length;i++)g[i]=naPaleta(g[i]);return g}

/* Escolhe o maior tamanho do desenho que cabe na tampa (com uma casa de margem à volta).
   Começa no tamanho antigo e vai aumentando enquanto todos os pontos caem dentro da zona com furos. */
function encaixa(m,W,H,ok,forma,opt){
 const ok2=(R,C)=>R>=0&&R<H&&C>=0&&C<W&&ok[R*W+C];
 const cabe=(R,C)=>ok2(R,C)&&ok2(R-1,C)&&ok2(R+1,C)&&ok2(R,C-1)&&ok2(R,C+1);
 /* limites da tampa (colunas e linhas com furos) */
 let tc0=W,tc1=-1,tr0=H,tr1=-1;for(let i=0;i<W*H;i++)if(ok[i]){const c=i%W,r=(i-c)/W;if(c<tc0)tc0=c;if(c>tc1)tc1=c;if(r<tr0)tr0=r;if(r>tr1)tr1=r}
 const tenta=(n,livre)=>{const t=rasterizar(m,n,opt);let c0=n,c1=-1,r0=n,r1=-1;
  for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(t[r*n+k]){if(k<c0)c0=k;if(k>c1)c1=k;if(r<r0)r0=r;if(r>r1)r1=r}
  if(c1<0)return null;
  /* centra o desenho (os pontos bordados) na tampa: igual margem à esquerda e à direita */
  const sx=tc0+tc1-c0-c1,sy=tr0+tr1-r0-r1,centrado=sx%2===0,xs=centrado?[sx/2]:[Math.floor(sx/2),Math.ceil(sx/2)];
  const ys=[Math.floor(sy/2),Math.ceil(sy/2),Math.floor((H-n)/2)];for(let d=1;d<=3;d++)ys.push(Math.floor(sy/2)-d,Math.ceil(sy/2)+d);
  const serve=(ox,oy)=>{for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(t[r*n+k]&&!cabe(r+oy,k+ox))return false;return true};
  if(livre)return {n,t,ox:xs[0],oy:Math.floor(sy/2),centrado};
  for(const oy of [...new Set(ys)])for(const ox of xs)if(serve(ox,oy))return {n,t,ox,oy,centrado};return null};
 const n0=Math.max(5,forma==="redonda"&&m.quad?Math.floor(W/1.42):Math.min(W,H)-2);
 let best=null;for(let n=n0;n<=Math.max(W,H);n++){const r=tenta(n);if(r)best=r;else if(best)break}
 if(best){if(!best.centrado)for(let n=best.n-1;n>=best.n-2&&n>=5;n--){const r=tenta(n);if(r&&r.centrado){best=r;break}}return best}
 /* nada cabe com margem: usa o tamanho de base, centrado */
 for(let n=n0;n>=n0-2&&n>=5;n--){const r=tenta(n,true);if(r&&r.centrado)return r}
 return tenta(n0,true)||{n:n0,t:rasterizar(m,n0,opt),ox:Math.floor((W-n0)/2),oy:Math.floor((H-n0)/2)}}
