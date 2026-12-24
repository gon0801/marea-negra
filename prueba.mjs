// Simula partidas para revisar que terminan y que razonar gana a disparar al azar.
import {readFileSync} from 'node:fs';import assert from 'node:assert';
const h=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const M=new Function(h.match(/<script id="motor">([\s\S]*?)<\/script>/)[1]+';return Motor')();
class Azar{plan(yo,r){const v=yo.barcos.map((b,i)=>i).filter(i=>yo.barcos[i].hp>0),c=()=>{let x,y;do{x=M.azar(8);y=M.azar(8)}while(!M.abierta(x,y,r));return{x,y}},p=[];
 for(const i of v){const b=yo.barcos[i];if(!M.abierta(b.x,b.y,r)){const a=M.anillo(r);p.push(b.x<a||b.x>7-a?{t:'mover',b:i,x:b.x+(b.x<4?1:-1),y:b.y}:{t:'mover',b:i,x:b.x,y:b.y+(b.y<4?1:-1)})}}
 p.push({t:'torpedo',b:v[M.azar(v.length)],...c()},{t:'sonar',...c()});return p}observar(){}}
function juega(A,B){const l=[M.lado(M.flota()),M.lado(M.flota())],c=[new A,new B];const ini=M.azar(2);for(let r=1;;r++){const pri=(ini+r-1)%2,{obs,fin}=M.resolver(l,c.map((k,i)=>k.plan(M.copia(l[i]),r,pri===i)),r,pri);if(fin!==null)return{fin,r};c.forEach((k,i)=>k.observar(obs[i],r));assert(r<=M.MAXR);
 l.forEach(s=>{const v=s.barcos.filter(b=>b.hp>0);assert.equal(new Set(v.map(b=>b.x+','+b.y)).size,v.length)})}}
// Reglas concretas
{const f=()=>M.lado([{x:1,y:1,hp:2,tesoro:true},{x:5,y:5,hp:2},{x:6,y:2,hp:2}]);
 const t=(x,y)=>M.resolver([f(),f()],[[{t:'torpedo',b:1,x,y}],[]],1).obs;
 assert.equal(t(1,1)[0].torpedo.res,'hit');assert.equal(t(2,2)[0].torpedo.res,'near');assert.equal(t(3,3)[0].torpedo.res,'miss');assert.equal(t(3,3)[1].rivalTorpedo.fila,5);
 const l=f();assert.equal(M.preparar(l,[{t:'torpedo',b:0,x:0,y:0},{t:'torpedo',b:0,x:1,y:0}],1).length,1);
 const d=M.resolver([f(),f()],[[{t:'sonar',x:1,y:1}],[{t:'senuelo',x:2,y:2}]],1).obs;assert.equal(d[0].sonares[0].n,2);
 const e=[f(),f()];e[0].barcos[0].hp=e[1].barcos[0].hp=1;const tt=[0,1].map(()=>[{t:'torpedo',b:1,x:1,y:1}]);
 for(const pri of [0,1]){const g=M.copia(e),{fin,obs}=M.resolver(g,tt,1,pri);assert.equal(fin,pri);assert.equal(obs[1-pri].cancelado,true);assert.equal(obs[pri].rivalCancelado,true);assert.equal(obs[pri].rivalTorpedo,null);assert.equal(g[pri].barcos[0].hp,1)}
 // Hundir al que dispara cancela su tiro; si solo lo daña, el tiro sale.
 for(const hp of [1,2]){const g=[f(),f()];g[1].barcos[2].hp=hp;const {fin,obs}=M.resolver(g,[[{t:'torpedo',b:1,x:6,y:2}],[{t:'torpedo',b:2,x:5,y:5}]],1,0);assert.equal(fin,null);assert.equal(obs[1].cancelado,hp===1);assert.equal(g[0].barcos[1].hp,hp===1?2:1)}
 // Ganar por torpedo detiene la marea de esa ronda.
 const w=[f(),f()];w[0].barcos[0]={x:0,y:0,hp:1,tesoro:true};w[1].barcos[0]={x:3,y:3,hp:1,tesoro:true};assert.equal(M.resolver(w,[[{t:'torpedo',b:1,x:3,y:3}],[]],12,1).fin,0)}
// Tipos de barco y Furia
{const L=(...h)=>M.lado([{x:1,y:1,hp:h[0],tipo:'patrullera',tesoro:true},{x:5,y:5,hp:h[1],tipo:'fragata'},{x:6,y:2,hp:h[2],tipo:'portaaviones'}]),f=()=>L(1,2,4),mv=(b,x,y)=>({t:'mover',b,x,y}),s=(x,y)=>({t:'sonar',x,y}),t=(x,y)=>({t:'torpedo',b:1,x,y});
 assert.equal(M.preparar(f(),[mv(0,1,4)],1).length,1);assert.equal(M.preparar(f(),[mv(0,1,5)],1).length,0);assert.equal(M.preparar(f(),[mv(1,5,3)],1).length,0);
 const l=f();assert.equal(M.preparar(l,[mv(2,6,3)],1).length,1);assert.equal(M.preparar(l,[mv(2,6,4)],2).length,0);assert.equal(M.preparar(l,[mv(2,6,4)],3).length,1);
 let o=M.resolver([f(),f()],[[s(1,1),s(4,4)],[]],1).obs;assert.deepEqual(o[1].rivalSonares,[{x:4,y:4}]);assert.equal(o[1].rivalSecretos,1);assert.equal(o[0].sonares.length,2);
 o=M.resolver([L(1,0,4),f()],[[s(1,1)],[]],1).obs;assert.equal(o[1].rivalSonares.length,1);assert.deepEqual(o[1].rivalCaidos,['fragata']);
 const g=[f(),f()],tres=[s(0,0),s(3,3),s(6,6),s(0,6)];M.resolver(g,[[t(5,5)],[]],1);assert.equal(g[1].furia,true);assert.equal(g[0].furia,false);
 assert.equal(M.preparar(M.copia(g[1]),tres,2).length,4);assert.equal(M.preparar(M.copia(g[0]),tres,2).length,3);assert.equal(M.preparar(M.copia(g[1]),[t(0,0),t(1,1)],2).length,1);
 M.resolver(g,[[],[]],2);assert.equal(g[1].furia,false)}
assert.deepEqual([1,11,12,16,17,21,22,30].map(M.anillo),[0,0,1,1,2,2,3,3]);
// Flotas: 3 tipos distintos de 4, y los sabidos siempre van.
for(let i=0;i<200;i++){const t=M.flota().map(b=>b.tipo);assert.equal(new Set(t).size,3);const k=M.elegir(['minador','fragata']);assert.equal(k.length,3);assert(k.includes('minador')&&k.includes('fragata'))}
// Minas
{const L=(...h)=>M.lado([{x:1,y:1,hp:h[0],tipo:'patrullera',tesoro:true},{x:5,y:5,hp:h[1],tipo:'minador'},{x:6,y:2,hp:h[2],tipo:'portaaviones'}]),f=()=>L(2,2,4),mina=(x,y)=>({t:'mina',x,y}),mv=(b,x,y)=>({t:'mover',b,x,y}),t=(b,x,y)=>({t:'torpedo',b,x,y});
 assert.equal(M.preparar(f(),[mina(0,0),mina(0,0)],1).length,1);assert.equal(M.preparar(f(),[mina(0,0),mina(1,0),mina(2,0)],1).length,2);assert.equal(M.preparar(L(2,0,4),[mina(0,0)],1).length,0);
 // No se puede minar una casilla que se cierra la próxima ronda.
 assert.equal(M.preparar(f(),[mina(0,3)],11).length,0);assert.equal(M.preparar(f(),[mina(1,3)],11).length,1);assert.equal(M.preparar(f(),[mina(0,3)],10).length,1);
 // La mina no actúa la ronda en que se pone ni bajo un barco quieto.
 let g=[f(),f()],o=M.resolver(g,[[mina(2,1),mina(6,2)],[mv(0,2,1)]],1).obs;assert.equal(o[0].minas.length,0);assert.equal(g[0].minas.length,2);
 o=M.resolver(g,[[],[]],2).obs;assert.equal(o[0].minas.length,0);assert.equal(g[1].barcos[2].hp,4);
 // Explota al pasar (horizontal y luego vertical), avisa a los dos y se gasta.
 g=[f(),f()];M.resolver(g,[[mina(2,1)],[]],1);let z=M.resolver(g,[[],[mv(0,3,2)]],2);assert.equal(g[1].barcos[0].hp,1);assert.deepEqual([g[1].barcos[0].x,g[1].barcos[0].y],[3,2]);assert.deepEqual(z.obs[0].minas,[{x:2,y:1,hundio:null,oro:false}]);assert.deepEqual(z.obs[1].rivalMinas,z.obs[0].minas);assert.equal(g[0].minas.length,0);assert.equal(g[1].furia,false);
 g=[f(),f()];M.resolver(g,[[mina(1,2)],[]],1);M.resolver(g,[[],[mv(0,2,2)]],2);assert.equal(g[1].barcos[0].hp,2);
 // Hundir la insignia con una mina gana antes de los torpedos.
 g=[f(),L(1,2,4)];g[0].minas=[{x:1,y:2}];g[0].barcos[0].hp=1;z=M.resolver(g,[[],[mv(0,1,2),t(1,1,1)]],3,1);assert.equal(z.fin,0);assert.equal(z.obs[1].cancelado,true);assert.equal(z.obs[1].porMina,'combate');assert.equal(g[0].barcos[0].hp,1);
 // Un barco que se hunde en una mina no dispara ni pone minas; los demás sí.
 g=[f(),L(2,1,4)];g[0].minas=[{x:5,y:4}];z=M.resolver(g,[[],[mv(1,5,4),mina(0,0)]],3);assert.equal(z.fin,null);assert.equal(z.obs[0].minas[0].hundio,'minador');assert.deepEqual(z.obs[0].rivalCaidos,['minador']);assert.equal(g[1].minas.length,0);
 g=[f(),L(2,1,4)];g[0].minas=[{x:5,y:4}];z=M.resolver(g,[[],[mv(1,5,4),t(1,1,1)]],3);assert.equal(z.obs[1].cancelado,true);assert.equal(z.obs[1].porMina,'barco');assert.equal(z.obs[0].rivalPorMina,'barco');assert.equal(g[0].barcos[0].hp,2);
 // Dos insignias hundidas por minas a la vez: empate. La marea borra las minas del borde.
 g=[L(1,2,4),L(1,2,4)];g.forEach(l=>l.minas=[{x:1,y:2}]);assert.equal(M.resolver(g,[[mv(0,1,2)],[mv(0,1,2)]],3).fin,'empate');
 g=[f(),f()];g[0].minas=[{x:0,y:3},{x:3,y:3}];M.resolver(g,[[],[]],12);assert.deepEqual(g[0].minas,[{x:3,y:3}])}
// Marea: un solo golpe y empujón adentro; nadie queda atrapado, ni en la esquina ni con sus barcos alrededor.
{const L=(hp=2)=>M.lado([{x:0,y:0,hp,tipo:'fragata',tesoro:true},{x:1,y:1,hp:2,tipo:'minador'},{x:5,y:5,hp:4,tipo:'portaaviones'}]);
 let g=[L(),L()];g[0].minas=[{x:2,y:1}];let z=M.resolver(g,[[],[]],12);assert.equal(z.obs[0].marea.length,1);assert.equal(g[0].barcos[0].hp,1);// Va a la abierta más cercana que esté libre, y el empujón no activa la mina que hay ahí.
 assert.deepEqual([g[1].barcos[0].x,g[1].barcos[0].y],[2,1]);assert.equal(g[1].barcos[0].hp,1);assert.equal(z.obs[0].minas.length,0);assert.deepEqual(g[0].minas,[{x:2,y:1}]);
 z=M.resolver(g,[[],[]],13);assert.equal(z.obs[0].marea.length,0);assert.equal(g[0].barcos[0].hp,1);
 // Dos barcos fuera a la vez: cada uno a su casilla más cercana.
 g=[L(),L()];Object.assign(g[0].barcos[1],{x:7,y:4});Object.assign(g[0].barcos[0],{x:0,y:4});M.resolver(g,[[],[]],12);assert.deepEqual(g[0].barcos.slice(0,2).map(b=>[b.x,b.y]),[[1,4],[6,4]]);
 g=[L(1),L()];z=M.resolver(g,[[],[]],12);assert.equal(z.fin,null);assert.equal(z.obs[0].marea[0].golpe,false);assert.equal(g[0].barcos[0].hp,1);assert(M.abierta(g[0].barcos[0].x,g[0].barcos[0].y,12));
 // Mar mínimo de 2×2 lleno de barcos y señuelos: también cabe.
 g=[M.lado([{x:3,y:3,hp:2,tipo:'fragata',tesoro:true},{x:4,y:4,hp:2,tipo:'minador'},{x:2,y:2,hp:2,tipo:'patrullera'}]),L()];g[0].senuelos=[{x:3,y:4,ttl:3},{x:4,y:3,ttl:3}];g[1].barcos.forEach((b,i)=>Object.assign(b,{x:3+i%2,y:3+(i>>1)}));M.resolver(g,[[],[]],22);assert(M.abierta(g[0].barcos[2].x,g[0].barcos[2].y,22));assert.equal(g[0].senuelos.length,1);
 // El portaaviones puede salir de una casilla que se cierra aunque se haya movido.
 const p={x:0,y:3,hp:4,tipo:'portaaviones',movio:10};assert.equal(M.descansa(p,11),false);assert.equal(M.descansa({...p,x:3},11),true)}
// Celular: el mar que se ve y la acción elegida coinciden siempre.
{const o=(res,minas=[],marea=[])=>({rivalTorpedo:res&&{res},rivalMinas:minas,marea});
 for(const her of ['mover','senuelo','sonar','torpedo','mina'])for(const [k,mar] of [[o('hit'),'mio'],[o('near'),'mio'],[o('miss'),'suyo'],[o('decoy'),'suyo'],[o(null),'suyo'],[o(null,[1]),'mio'],[o(null,[],[1]),'mio']]){const v=M.vista(k,her);assert.equal(v.mar,mar);assert.equal(M.marDe(v.her),mar);if(M.marDe(her)===mar)assert.equal(v.her,her)}}
// Uso: node prueba.mjs [azar|capitan]; sin argumento corre las dos.
for(const [n,A,B] of [['Capitán vs azar',M.Capitan,Azar],['Capitán vs capitán',M.Capitan,M.Capitan]].filter(k=>!process.argv[2]||k[0].endsWith(process.argv[2].replace('capitan','capitán')))){let w=[0,0,0],rs=[];for(let i=0;i<150;i++){const g=juega(A,B);w[g.fin==='empate'?2:g.fin]++;rs.push(g.r)}rs.sort((a,b)=>a-b);console.log(n,'gana/pierde/empata',w.join('/'),'rondas mediana',rs[75],'min',rs[0],'max',rs[149])}
