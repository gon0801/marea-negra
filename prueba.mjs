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
{const L=(...h)=>M.lado([{x:1,y:1,hp:h[0],tipo:'lancha',tesoro:true},{x:5,y:5,hp:h[1],tipo:'velero'},{x:6,y:2,hp:h[2],tipo:'acorazado'}]),f=()=>L(1,2,4),mv=(b,x,y)=>({t:'mover',b,x,y}),s=(x,y)=>({t:'sonar',x,y}),t=(x,y)=>({t:'torpedo',b:1,x,y});
 assert.equal(M.preparar(f(),[mv(0,1,4)],1).length,1);assert.equal(M.preparar(f(),[mv(0,1,5)],1).length,0);assert.equal(M.preparar(f(),[mv(1,5,3)],1).length,0);
 const l=f();assert.equal(M.preparar(l,[mv(2,6,3)],1).length,1);assert.equal(M.preparar(l,[mv(2,6,4)],2).length,0);assert.equal(M.preparar(l,[mv(2,6,4)],3).length,1);
 let o=M.resolver([f(),f()],[[s(1,1),s(4,4)],[]],1).obs;assert.deepEqual(o[1].rivalSonares,[{x:4,y:4}]);assert.equal(o[1].rivalSecretos,1);assert.equal(o[0].sonares.length,2);
 o=M.resolver([L(1,0,4),f()],[[s(1,1)],[]],1).obs;assert.equal(o[1].rivalSonares.length,1);assert.deepEqual(o[1].rivalCaidos,[1]);
 const g=[f(),f()],tres=[s(0,0),s(3,3),s(6,6),s(0,6)];M.resolver(g,[[t(5,5)],[]],1);assert.equal(g[1].furia,true);assert.equal(g[0].furia,false);
 assert.equal(M.preparar(M.copia(g[1]),tres,2).length,4);assert.equal(M.preparar(M.copia(g[0]),tres,2).length,3);assert.equal(M.preparar(M.copia(g[1]),[t(0,0),t(1,1)],2).length,1);
 M.resolver(g,[[],[]],2);assert.equal(g[1].furia,false)}
assert.deepEqual([1,11,12,16,17,21,22,30].map(M.anillo),[0,0,1,1,2,2,3,3]);
// Uso: node prueba.mjs [azar|capitan]; sin argumento corre las dos.
for(const [n,A,B] of [['Capitán vs azar',M.Capitan,Azar],['Capitán vs capitán',M.Capitan,M.Capitan]].filter(k=>!process.argv[2]||k[0].endsWith(process.argv[2].replace('capitan','capitán')))){let w=[0,0,0],rs=[];for(let i=0;i<150;i++){const g=juega(A,B);w[g.fin==='empate'?2:g.fin]++;rs.push(g.r)}rs.sort((a,b)=>a-b);console.log(n,'gana/pierde/empata',w.join('/'),'rondas mediana',rs[75],'min',rs[0],'max',rs[149])}
