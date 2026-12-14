// node verify_G26.js; no external dependencies.
// Faces from Mohar–Steffen–Vodopivec, Ars Math. Contemp. 1 (2008), §1.
const F=[[1,2,5,9,4],[2,1,3,8,14,18,12,6],[3,1,4,10,7],[5,2,6,11,13,8,3,7],[5,7,10,16,25,26,23,15,9],[4,9,15,22,24,16,10],[11,6,12,19,17],[8,13,20,21,14],[13,11,17,24,22,20],[12,18,26,25,19],[18,14,21,23,26],[17,19,25,16,24],[21,20,22,15,23]];
const E=new Map(), V=new Map(), rot=new Map();
let nextEdge=0;
F.forEach((f,i)=>{
 if(new Set(f).size!==f.length)throw Error("repeated face vertex");
 for(let j=0;j<f.length;j++){
  let u=f[j],v=f[(j+1)%f.length],p=f[(j+f.length-1)%f.length];
  let k=[u,v].sort((a,b)=>a-b).join(",");
  if(!E.has(k))E.set(k,[]);
  E.get(k).push([i+1,u<v?1:-1]);
  if(!rot.has(u))rot.set(u,new Map());
  if(rot.get(u).has(p))throw Error("not a rotation");
  rot.get(u).set(p,v);
 }
});
let facePairs=new Map();
for(let [e,d] of E){
 if(d.length!==2||d[0][1]+d[1][1])throw Error("inconsistent orientation");
 let k=d.map(x=>x[0]).join(",");
 if(!facePairs.has(k))facePairs.set(k,[]);
 facePairs.get(k).push(e);
 for(let u of e.split(",").map(Number)){
  if(!V.has(u))V.set(u,[]);
  V.get(u).push(nextEdge);
 }
 nextEdge++;
}
const nb=[],gr=new Map([...V.keys()].map(u=>[u,[]]));
for(let k of E.keys()){let [u,v]=k.split(",").map(Number);gr.get(u).push(v);gr.get(v).push(u);}
const visited=new Set,stack=[[...V.keys()][0]];
while(stack.length){let u=stack.pop();if(visited.has(u))continue;visited.add(u);stack.push(...gr.get(u));}
if(visited.size!==V.size)throw Error("disconnected");
for(let [u,L] of V){
 if(L.length!==3)throw Error("non-cubic");
 let m=rot.get(u),p=gr.get(u)[0],q=p,vis=new Set;
 do{if(q==null||vis.has(q))throw Error("bad rotation orbit");vis.add(q);q=m.get(q);}while(q!==p);
 if(vis.size!==3)throw Error("bad rotation length");
 for(let e of L){if(!nb[e])nb[e]=[];nb[e].push(...L.filter(f=>f!==e));}
}
let chi=V.size-E.size+F.length;
if(chi!==0)throw Error("not a torus");
const color=new Uint16Array(nextEdge);
[...V.values()][0].forEach((e,i)=>color[e]=1<<i);
let calls=0;
function hasColoring(){
 ++calls;let best=-1,bc=4,choices=0;
 for(let e=0;e<nextEdge;e++)if(!color[e]){
  let c=7;for(let f of nb[e])c&=~color[f];
  let n=Number(!!(c&1))+Number(!!(c&2))+Number(!!(c&4));if(!n)return false;
  if(n<bc){bc=n;choices=c;best=e;}
 }
 if(best<0)return true;
 while(choices){let a=choices&-choices;choices^=a;color[best]=a;if(hasColoring())return true;}
 color[best]=0;return false;
}
const says={V:V.size,E:E.size,F:F.length,chi,pairs:[...facePairs].filter(x=>x[1].length>1),colorable:hasColoring(),nodes:calls};
if(says.colorable||says.nodes!==603||JSON.stringify(says.pairs)!==JSON.stringify([["2,4",["3,8","2,6"]],["5,6",["10,16","9,15"]]]))
 throw Error(JSON.stringify(says));
console.log(JSON.stringify(says));
