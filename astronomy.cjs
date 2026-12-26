/* Node 24. Run with a local AR-school checkout. No repository files are changed. */
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm')
const assert = require('node:assert/strict'), cp = require('node:child_process')
const root = process.argv[2]
const commit = 'c32201757486d5d96eddcfe98ac9f3f3a8a1fdf6'
const git = (...a) => cp.execFileSync('git',['-C',root,...a],{encoding:'utf8'})
assert.equal(git('rev-parse',commit+':shared/utils.js').trim(),'730aeff86ff492ee2fe490fa3282a4523a17a287')
const source = git('show',commit+':shared/utils.js')
const guarded=git('show','335943c8df7b43a3860e69bd8500398e1dba8712:shared/utils.js')
function setup(text){
  const buttons=[], sounds=[], requested=[], pending=new Map()
  let visible=null
  const document={
    createElement:()=>({style:{},classList:{add(){}}}),
    getElementById:id=>id==='modelCarousel'?{children:buttons,appendChild:b=>buttons.push(b)}:{appendChild(){}}
  }
  const THREE={
    Object3D: class {},
    GLTFLoader:class { load(file,done){pending.set(file,done)} },
    AnimationMixer:class {stopAllAction(){} clipAction(){return {play(){},setDuration(){}}}}
  }
  const window={}
  class Audio{
    constructor(file){this.file=file;this.paused=true}
    play(){this.paused=false;sounds.push(this.file)}
    pause(){this.paused=true}
  }
  const ctx={document,window,THREE,Audio}
  new vm.Script(text).runInNewContext(ctx)
  const app=window.ARApp
  app.reticle={position:{}}
  app.rootScene={add(model){visible=model.file},remove(){visible=null}}
  app.initUI()
  assert.equal(buttons.length,14)
  return {app,buttons,sounds,requested,visible:()=>visible,pending,
    async finish(i){
      const file=app.glbFilePaths[i]
      assert(pending.has(file))
      pending.get(file)({scene:{file,scale:{set(){}},position:{copy(){}}},animations:[{duration:1}]})
      pending.delete(file)
      await new Promise(resolve=>setImmediate(resolve))
    }}
}
async function main(){
  const {app}=setup(source)
  const models=Array.from(app.glbFilePaths), audio=Array.from(app.sounds)
  assert.equal(new Set(models).size,14);assert.equal(new Set(audio).size,14)
  const inventory=git('ls-tree','-rl',commit).trimEnd().split('\n')
  const assets=models.map((m,i)=>{
    const sizes=[m,audio[i]].map(f=>{
      const line=inventory.find(row=>row.endsWith('\t'+f))
      assert(line);return Number(line.split('\t')[0].trim().split(/\s+/).at(-1))
    })
    return [m,audio[i],...sizes].join(',')
  })
  const rows=[], totals={}
  for(const [version,code] of [['original',source],['latest',guarded]]){
    for(const order of ['sequential','in_order','reverse','second_cached']){
      const summary=totals[version+'_'+order]={cases:0,wrongEnd:0,obsoletePlay:0}
      const trial=setup(code)
      const {app:t,buttons,sounds,finish}=trial
      for(let i=0;i<14;i++)for(let j=0;j<14;j++)if(i!==j){
        assert.equal(trial.pending.size,0)
        t.models.fill(null);t.mixers.fill(null);t.currentlyShownModel=null;t.currentlyPlayingAudio=null
        if(order==='second_cached')await warm()
        async function warm(){buttons[j].onclick();await finish(j)}
        buttons[i].onclick()
        if(order==='sequential')await finish(i)
        sounds.length=0
        buttons[j].onclick()
        if(order==='in_order'){await finish(i);await finish(j)}
        if(order==='reverse'){await finish(j);await finish(i)}
        if(order==='second_cached')await finish(i)
        if(order==='sequential')await finish(j)
        assert.equal(trial.pending.size,0)
        const end=models.indexOf(trial.visible()), last=audio.indexOf(sounds.at(-1))
        assert.equal(end,last);assert([i,j].includes(end))
        const stale=sounds.includes(audio[i])
        summary.cases++;summary.wrongEnd+=Number(end!==j);summary.obsoletePlay+=Number(stale)
        rows.push([version,order,i,j,end,last,sounds.map(f=>audio.indexOf(f)).join('|')].join(','))
      }
    }
  }
  assert.equal(rows.length,1456)
  for(const k of Object.keys(totals))assert.equal(totals[k].cases,182)
  for(const k of Object.keys(totals).filter(k=>k.startsWith('latest_'))){
    assert.equal(totals[k].wrongEnd,0)
    assert.equal(totals[k].obsoletePlay,0)
  }
  fs.writeFileSync(path.join(__dirname,'astronomy.csv'),'variant,order,first,second,final_model,final_audio,play_calls_after_second\n'+rows.join('\n')+'\n')
  fs.writeFileSync(path.join(__dirname,'assets.csv'),'model,audio,model_bytes,audio_bytes\n'+assets.join('\n')+'\n')
  console.log(JSON.stringify(totals,null,1))
}
main().catch(e=>{console.error(e);process.exitCode=1})

