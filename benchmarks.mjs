// Node.js 24, no npm dependencies. Pass the path of the pinned Flutter Lens checkout.
import {writeFileSync as save} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const csv=(name,header,rows)=>save(new URL(name+'.csv',import.meta.url),[header,...rows.map(r=>r.join(','))].join('\n')+'\n')
const seq=(n)=>Array.from({length:n},(_,i)=>i)

// A standalone behavioural model. Inputs are recognizer events, never real speech.
const rows=[]
for(const policy of ['each','final'])for(const n of [3,5,10])for(const start of seq(n))
for(const dir of [1,-1])for(const [label,interim] of Object.entries({none:[],same:[dir],twice:[dir,dir],revised:[-dir]})){
 const bound=k=>Math.min(n-1,Math.max(0,k))
 let at=start, moves=0
 for(const step of [...(policy==='each'?interim:[]),dir]){
   const after=bound(at+step)
   if(after!==at)moves++
   at=after
 }
 const wanted=bound(start+dir)
 rows.push([policy,n,start,dir,label,wanted,at,moves,+(wanted!==at)])
}
assert.equal(rows.length,288)
for(const p of ['each','final'])assert.equal(rows.filter(r=>r[0]===p&&r[8]).length,p==='each'?72:0)
csv('speech','policy,length,start,direction,interim,expected,observed,moves,wrong',rows)

// Assign 24 view indices to two equal blocks, each with two target bones.
// Visibility and landmark quality still need review by an anatomist.
const trials=[]
for(const schedule of ['interleaved','adjacent'])for(const offset of seq(24)){
 const train=seq(12).map(i=>(offset+i*(schedule==='interleaved'?2:1))%24)
 for(const v of seq(24).filter(i=>!train.includes(i))){
   const gap=Math.min(...train.map(j=>Math.min(Math.abs(v-j),24-Math.abs(v-j))))*15
   for(const target of ['radius','ulna'])trials.push([schedule,offset*15,v*15,target,gap])
 }
}
assert.equal(trials.length,1152)
for(const s of ['interleaved','adjacent'])for(const v of seq(24))
 assert.equal(trials.filter(r=>r[0]===s&&r[2]===v*15).length,24)
csv('views','plan,offset_deg,test_deg,bone,nearest_practice_deg',trials)

// Discrete model of a pending permission to send a summary to a virtual room.
// A change in membership invalidates a prior approval even if membership later returns.
const events=['approve','join','leave','send']
const traces=[]
function enumerate(trace){
 if(trace.length===5){
  for(const policy of ['sticky','roster','versioned']){
   let guest=false,approval=null,epoch=0,sent=0,stale=0,extra=0
   for(const e of trace){
    if(e==='approve')approval={epoch,guest}
    if(e==='join'||e==='leave'){
     if(guest===(e==='join'))return
     guest=!guest;epoch++
    }
    if(e==='send'&&approval){
     if(policy==='sticky'||(policy==='roster'&&approval.guest===guest)||approval.epoch===epoch){
      sent++
      if(approval.epoch!==epoch)stale++
      if(!approval.guest&&guest)extra++
     }
     approval=null
    }
   }
   traces.push([policy,trace.join('|'),sent,stale,extra])
  }
 }else for(const e of events)enumerate([...trace,e])
}
enumerate([])
assert.equal(traces.length,3*3**5)
assert(traces.every(r=>r[0]!=='versioned'||r[3]===0))
csv('room','policy,actions,sends,stale_sends,added_recipient',traces)

const root=resolve(process.argv[2])
assert.equal(execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),'89b92a4d38e7c1701bb1b821fc0eb6356cd352c2')
const {encodeRgba,comparePng}=await import(pathToFileURL(resolve(root,'skills/flutter-lens/scripts/png.mjs')))
const pixels=[]
const patch=(tone,a)=>encodeRgba(1,1,Buffer.from([tone,tone,tone,a]))
for(const tone of [0,64,127,191,255])for(const alpha of seq(256)){
 const a=patch(tone,0),b=patch(tone,alpha)
 for(const t of [0,8,32]){
  const result=comparePng(a,b,{threshold:t})
  const delta=bg=>Math.round(Math.abs(tone-bg)*alpha/255)
  assert.equal(result.maxDifference,delta(255))
  assert.equal(result.changedPixels,Number(delta(255)>t))
  const dark=comparePng(patch(0,255),patch(delta(0),255),{threshold:t})
  assert.equal(dark.changedPixels,Number(delta(0)>t))
  pixels.push([tone,alpha,t,result.changedPixels,dark.changedPixels])
 }
}
assert.equal(pixels.length,3840)
csv('lens','tone,alpha,threshold,white,black',pixels)
console.log('Checks passed. Speech, views, room, lens:',rows.length,trials.length,traces.length,pixels.length)
