const fs=require('fs'),assert=require('node:assert/strict')
const h=fs.readFileSync('index.html','utf8'),kin=h.split('<script id="kinematics">')[1].split('</script>')[0]
const planes=h.slice(h.indexOf('function plane(name'),h.indexOf('function basis('))
new Function(h.split('</script><script>')[1].split('</script>')[0])
eval(kin+planes+`
const base=defaults(),q=kine(base)
assert(D(S(RAcenter,LAcenter),Right)>0&&D(S(RAcenter,LAcenter),Anterior)>0)
assert(D(S(ncSinus,F),Post)<0&&D(S(ncSinus,F),Sup)>0)
assert(D(S(IVC,F),Head)<0&&D(S(SVC,F),Head)>0)
for(const [key,axis,sign] of [['push',0,-1],['torque',1,1],['m',0,1],['m',1,-1],['ap',1,1],['ap',0,1],['advance',2,-1],['plus',1,1]]){
 for(const d of [-2,2])assert((kine({...base,[key]:base[key]+d}).hub[axis]-q.hub[axis])*d*sign>0,key)
}
for(const u of [.12,.25,.5,.75,.88]){
 const hub=mvEdge(u),[x,y]=S(mvEdge(u+.0001),mvEdge(u-.0001)),dc={t:[0,0,-1]}
 assert(armError({hub,dc,armAxis:[-y,x,0]})<.001)
 assert(armError({hub,dc,armAxis:[x,y,0]})>89.999)
}
let count=0,s,geo,mode,track=true
for(const experiment of [0,1,2])for(const si of [-16,4,16])for(const p of [-12,4,12])for(const torque of [-65,0,65])for(const push of [-6,6])for(const plus of [-21,22]){
 s={...base,experiment,si,p,torque,push,plus};geo=kine(s)
 const err=armError(geo)
 assert(err===null||err>=0&&err<=90)
 for(mode of ['tsp','steer'])for(const plane of getPlanes()){
  assert(Math.abs(D(S(mode==='tsp'?geo.punct:geo.hub,plane.o),plane.n))<1e-6)
  if(plane.name==='LVOT / LAX')assert(Math.abs(D(S(aoBase,plane.o),plane.n))<1e-6)
  assert(Math.abs(D(plane.x,plane.y))<1e-6)
  count++
 }
}
console.log(count,'TEE sections passed')
`)
eval(fs.readFileSync('ct.js','utf8')+`
assert.equal(ctSurfaces.length,5)
for(const [points,tris] of ctSurfaces){
 assert(points.every(Number.isFinite))
 assert(tris.every(i=>Number.isInteger(i)&&i>=0&&3*i<points.length))
 assert.equal(tris.length%3,0)
}
assert(Math.abs(ctStats[0]-Math.hypot(...ctStats.slice(2,5)))<.2)
console.log('CT mean geometry passed')
`)
eval(kin+fs.readFileSync('ct.js','utf8')+fs.readFileSync('walls.js','utf8')+`
assert(Math.abs(Math.hypot(...aoBase)-ctStats[0])<.01)
assert(Math.abs(G(Math.acos(-aoDir[2]))-ctStats[1])<.01)
for(const [points,tris] of heartWalls){
 assert(points.every(Number.isFinite))
 assert(tris.every(i=>Number.isInteger(i)&&i>=0&&3*i<points.length))
}
console.log('CT-informed operating model passed')
`)
eval(kin+`
const dist=(a,b)=>Math.hypot(...S(a,b))
for(let j=0;j<72;j++){
 const a=j*2*PI/72
 assert(dist(sinusPoint(a,1),ascendingPoint(a,0))<1e-8)
 assert(dist(sinusPoint(a,0),aoArc(aoBase,9.2,a))<1e-8)
 const t=N(S(sinusPoint(a,1),sinusPoint(a,.9999)))
 const u=N(S(ascendingPoint(a,.0001),ascendingPoint(a,0)))
 assert(D(t,u)>.99999)
}
for(let j=0;j<3;j++){
 const a=sinusPhase+j*sector
 assert(sinusRadius(a,.5)>sinusRadius(a+sector/2,.5)+2)
}
console.log('Three sinuses and STJ continuity passed')
`)
