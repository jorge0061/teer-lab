// Run with node geometry/guide-test.cjs from the repository root.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync('index.html','utf8')
const code=html.split('<script id="kinematics">')[1].split('</script>')[0]
eval(code+`
for(let si=-16;si<=16;si++)for(let p=-12;p<=12;p++){
 const s={...defaults(),si,p},q=kine(s)
 const direction=N(planeComponent(S(q.punct,IVC),Head)),normal=C(direction,Head)
 assert(D(q.t0,RA)<0)
 assert(Math.hypot(...S(accessPath(q).at(-1),q.punct))<1e-7)
 for(const push of [-6,0,6]){
  const v=kine({...s,push})
  if(push===0)for(const pt of accessPath(v).slice(v.access.last))assert(Math.abs(D(S(pt,IVC),normal))<1e-7)
  let prev=-Infinity;assert(D(N(planeComponent(v.t0,Head)),direction)>.99999)
  for(const x of [...v.entry.ps,...v.sg.ps,v.out]){
   const delta=S(x,IVC),along=D(delta,direction)
   assert(Math.abs(D(delta,normal))<1e-7)
   assert(along>=prev-1e-7)
   prev=along
  }
  assert(v.hub.every(Number.isFinite))
 }
}
console.log('Neutral guide projections passed')
`)
eval(code+`
const length=q=>q.access.points.reduce((v,p,i,a)=>v+(i?Math.hypot(...S(p,a[i-1])):0),0)
for(let si=-16;si<=16;si++)for(let p=-12;p<=12;p++){
 const base={...defaults(),si,p},q=kine(base)
 for(const torque of [-65,-30,30,65]){
  const v=kine({...base,torque}),path=accessPath(v)
  assert.deepEqual(path.slice(0,2),accessPath(q).slice(0,2))
  assert.deepEqual(path.at(-1),q.punct)
  assert(Math.abs(length(v)-length(q))<.002)
  assert(path.slice(0,-1).every(x=>D(S(x,q.punct),RA)>0))
  assert(D(v.t0,RA)<0)
  assert(Math.hypot(...S(path[34],accessPath(q)[34]))>.01)
  assert(v.hub.every(Number.isFinite))
  if(si===4&&p===4){
   assert((v.out[1]-q.out[1])*torque>0)
   assert((path[34][1]-accessPath(q)[34][1])*torque<0)
  }
 }
}
console.log('Guide rotation passed')
`)
// Changing torque alone should reorient the full LA guide without adding a second roll.
eval(code+`
for(const p of [-8,4,8,12])for(const plus of [-15,0,12])for(const torque of [-60,-20,20,60]){
 const s={...defaults(),p,plus},a=kine(s),b=kine({...s,torque})
 for(const key of ['bendStart','out']){
  const expected=rot(S(a[key],a.punct),Head,b.access.yaw)
  assert(Math.hypot(...S(expected,S(b[key],b.punct)))<1e-7)
 }
 assert(Math.hypot(...S(rot(a.sg.end.t,Head,b.access.yaw),b.sg.end.t))<1e-7)
}
console.log('LA guide rigid steering passed')
`)
// Check the rendered stripe, not only the analytical bend plane.
eval(code+html.slice(html.indexOf('function tube(ps'),html.indexOf('function ell(p'))+`
let stripe=[];function face(ps,c){if(c[0]===124)stripe.push(ps)}
for(const torque of [-65,-30,0,30,65])for(const push of [-6,0,6])for(const p of [-12,4,12]){
 let prev=0
 for(const plus of [-21,-10,0,10,22]){
  stripe=[];

  const q=kine({...defaults(),torque,push,p,plus})
  tube([...accessPath(q),...q.entry.ps,...q.sg.ps,q.out],4.05,[1,2,3],'device',1,q)
  const angle=Math.acos(D(q.t0,q.sg.end.t));assert(angle>prev);prev=angle
  for(const arc of [q.sg.ps])for(let i=1;i<24;i++){
   const inner=N(A(S(arc[i-1],arc[i]),S(arc[i+1],arc[i])))
   const idx=(accessPath(q).length-1+(arc===q.sg.ps?q.entry.ps.length-1:0)+i)*2
   const mark=N(S(mix(stripe[idx][0],stripe[idx+1][2],.5),arc[i]))
   assert(D(mark,inner)>.9999)
  }
 }
}
console.log('Stripe and bend tests passed')
`)
eval(code+`
for(const torque of [-35,0,35])for(const plus of [-21,0,22]){
 let prev
 for(let push=-6;push<=6;push++){
  const q=kine({...defaults(),torque,plus,push})
  if(prev){
   assert.deepEqual(q.punct,prev.punct)
   assert(D(S(q.out,prev.out),q.t0)>0)
   assert(Math.abs(D(q.t0,q.sg.end.t)-D(prev.t0,prev.sg.end.t))<1e-8)
   assert(Math.hypot(...S(q.t0,prev.t0))>1e-5)
   assert(Math.hypot(...S(accessPath(q)[30],accessPath(prev)[30]))>1e-6)
   if(!torque&&!plus)assert(q.hub[0]<prev.hub[0])
  }
  prev=q
 }
}
console.log('System insertion tests passed')
`)

eval(code+html.slice(html.indexOf('const alignmentExamples='),html.indexOf('function alignmentPanel'))+`
for(const ex of alignmentExamples){
 const q=kine({...defaults(),...ex}),t=q.dc.t,v=S(q.hub,mvEdge(.5))
 assert(G(Math.acos(-t[2]))<1)
 assert(Math.hypot(...S(v,M(t,v[2]/t[2])))<.2)
 assert(Math.abs(v[2]-8)<.5)
}
console.log('A2/P2 examples passed')
`)
eval(code+html.slice(html.indexOf('const alignmentExamples='),html.indexOf('function alignmentPanel'))+`
for(const ex of comparisonExamples.flat()){
 const s={...defaults(),...ex},q=kine(s),v=S(q.hub,mvEdge(.5)),t=q.dc.t
 assert(Math.hypot(...A(v,M(t,-v[2]/t[2])))<1 && -t[2]>Math.cos(R(1)))
 assert(Math.hypot(...S(q.punct,fossa(4,s.p-(s.experiment===1?4:0))))<1e-7)
}
`)
