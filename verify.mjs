import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
function read(name,n){
 const rows=readFileSync(new URL(name+'.csv',import.meta.url),'utf8').trim().split(/\r?\n/).slice(1).map(s=>s.split(','))
 assert.equal(rows.length,n)
 return rows
}
const ar=read('astronomy',1456)
for(const version of ['original','latest']){
 for(const [i,schedule] of ['sequential','in_order','reverse','second_cached'].entries()){
  const cases=ar.filter(r=>r[0]===version&&r[1]===schedule)
  assert.equal(new Set(cases.map(r=>r[2]+'-'+r[3])).size,182)
  for(const [, ,a,b,m,s,calls] of cases){
   assert.equal(m,s)
   assert.equal(m!==b,version==='original'&&i>=2)
   assert.equal(calls.split('|').includes(a),version==='original'&&i>0)
  }
 }
}
const speech=read('speech',288)
for(const policy of ['each','final'])for(const prior of ['none','same','twice','revised']){
 const cases=speech.filter(r=>r[0]===policy&&r[4]===prior)
 assert.equal(cases.length,36)
 assert.equal(cases.filter(r=>r[5]!==r[6]).length,policy==='each'&&prior!=='none'?24:0)
 assert.equal(cases.filter(r=>r[5]===r[6]&&Number(r[7])>1).length,policy==='each'&&prior==='revised'?6:0)
}
const angles=read('views',1152)
for(const [key,expected] of Object.entries({interleaved:[576,0,0,0,0,0],adjacent:[96,96,96,96,96,96]})){
 const rows=angles.filter(r=>r[0]===key)
 assert.deepEqual([15,30,45,60,75,90].map(g=>rows.filter(r=>+r[4]===g).length),expected)
}
const rooms=read('room',729)
for(const [key,expected] of Object.entries({sticky:[142,34,21],roster:[114,6,0],versioned:[108,0,0]})){
 const rows=rooms.filter(r=>r[0]===key)
 assert.equal(new Set(rows.map(r=>r[1])).size,243)
 assert.deepEqual([2,3,4].map(i=>rows.reduce((a,r)=>a+Number(r[i]),0)),expected)
}
const lens=read('lens',3840)
for(const [t,expected] of Object.entries({0:[762,257,256,5],8:[682,270,269,59],32:[442,310,309,219]})){
 const rows=lens.filter(r=>r[2]===t)
 assert.deepEqual(['11','10','01','00'].map(key=>rows.filter(r=>r[3]+r[4]===key).length),expected)
}
console.log('All five sets of tables agree with the supplied rows.')
