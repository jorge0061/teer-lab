const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
new vm.Script(scripts.join('\n'));
new Function('require',scripts[0]+"\nconst assert=require('node:assert/strict');const s=defaults(),a=kine(s),b=kine({...s,push:6}),c=kine({...s,push:-6});const near=(a,b)=>Math.abs(a-b)<1e-8;\nassert.deepEqual(a.punct,b.punct);assert.deepEqual(a.dc.t,b.dc.t);assert.ok(near(b.hub[0]-a.hub[0],-6));assert.ok(near(c.hub[0]-a.hub[0],6));assert.ok(near(b.hub[1],a.hub[1])&&near(b.hub[2],a.hub[2]));assert.ok(near(D(S(a.arms[0],a.hub),a.dc.t),-9*Math.cos(R(s.open/2))));assert.ok(D(S(fossa(12,0),fossa(-12,0)),Sup)>0);assert.ok(D(S(fossa(0,-12),fossa(0,12)),M(Post,-1))>0);\nfor(const push of [-6,0,6])for(const torque of [-65,0,65])for(const m of [-35,0,35])for(const ap of [-35,0,35])for(const str of [-6,0,6]){const q=kine({...s,push,torque,m,ap,str});assert.ok(q.hub.every(Number.isFinite));assert.ok(near(Math.hypot(...q.dc.t),1));assert.ok(near(D(q.dc.t,q.armAxis),0));}console.log('PASS: push/pull invariants, arm direction, TSP axis signs, 243 sampled configurations');\n")(require);

new Function('require',scripts[0]+`
const assert=require('node:assert/strict'),near=(x,y)=>Math.abs(x-y)<1e-8,diff=(a,b,v)=>D(S(a,b),v);
for(const dirs of [[Head,Anterior,Right],[Sup,Post,RA], ...Object.values(camPresets).map(b=>[b.r,b.u,b.d])]){
 for(const d of dirs)assert.ok(near(Math.hypot(...d),1));
 for(let i=0;i<3;i++)for(let j=0;j<i;j++)assert.ok(near(D(dirs[i],dirs[j]),0));
}
const anteriorHinge=mvHinge(1.5*PI),posteriorHinge=mvHinge(.5*PI);
for(const dir of [Anterior,Head]){
 assert.ok(diff(anteriorHinge,posteriorHinge,dir)>0);
 assert.ok(diff(aoBase,[0,0,0],dir)>0);
 assert.ok(diff(ncSinus,F,dir)>0);
}
assert.ok(diff(aoAsc,aoSTJ,Head)>0);
assert.ok(diff(RAcenter,LAcenter,Right)>0&&diff(RAcenter,LAcenter,Anterior)>0&&diff(RAcenter,LAcenter,Head)<0);
assert.ok(diff(SVC,RAcenter,Head)>0&&diff(IVC,RAcenter,Head)<0);
for(let i=0;i<=20;i++){const u=i/20;assert.deepEqual(materialCurtain(u,0),mvHinge(PI*(1.22+.56*u)));assert.deepEqual(materialCurtain(u,1),aoArc(aoBase,9.2,PI*(.8-.6*u)))}
assert.deepEqual(camPresets['body-side'].u,Head);assert.deepEqual(camPresets['body-front'].u,Head);
assert.ok(near(D(camPresets['body-cranial'].d,Head),1));assert.ok(near(D(camPresets['body-caudal'].d,Head),-1));
for(const d of [Head,Anterior,Right]) assert.ok(Number.isFinite(D(kine(defaults()).hub,d)));
console.log('PASS patient camera, tilted annulus, aortomitral attachment, anterior/superior NCC, RA/LA, SVC/IVC');
`)(require);
