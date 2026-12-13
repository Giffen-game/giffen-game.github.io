// Run from the repository root with node tests/audit519.cjs [--build].
// Exercise the same pure game functions as the browser harness, without a DOM.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const CASES=require('./cases'),html=fs.readFileSync('index.html','utf8');
function section(a,b,src=html){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)
}
const line=a=>section(a,'\n');
const game=[fs.readFileSync('question-bank.js','utf8'),line('const TIERS='),line('const MAXC='),
 section('const { BATCHES','const COUNT='),line('const keyDate='),line('const shiftKey='),line('const DAYNO='),
 section('function rng(seed)','/* ---------- pixel sprites'),section('const EVENTS=[','const evById='),line('const evById='),line('function evPts('),line('const evMax='),
 section('const AI_LUX_FROM=', '// Spelling correction before'),line('const aiSig='),
 'globalThis.__G={Q,ACTIVE,RETIRED,bankFor,bankVersionFor,GAME_VERSION,aiSig,aiExcluded,aiBlocked,norm,match,multi,TIERS,evPts,evById,evMax,EVENTS,dailyIds,hash,DAYNO,shiftKey,unpack,pack,AUDIT519,V6_RANKED,V6_MISS,aiNewTier};'].join('\n');
const context=vm.createContext({console,dated:()=>false});
vm.runInContext(game,context);
const G=context.__G;
const page={evaluate:(fn,arg)=>vm.runInContext('('+fn+')(arg)',Object.assign(context,{arg}))};
context.window=context;
let checks=0,bad=0;
function check(group,title,ok,detail){checks++;if(!ok){bad++;console.error(group,title,JSON.stringify(detail).slice(0,800))}}
const testSrc=fs.readFileSync('tests/regression.js','utf8');
const tests=new Function('CASES','check','REVIEW',section('const PAGE_HELPERS','async function timezoneTests',testSrc)+';return {PAGE_HELPERS,matcherTests,sweepTests,distinctTests,historicalMatchTests,scoringTests,dailyTests}')(CASES,check,[]);
(async()=>{
 global.window=context;
 const build=require('../tools/build-bank');
 const text=await build.build(page);
 assert.deepEqual([...G.V6_MISS],[]);
 if(process.argv.includes('--build'))fs.writeFileSync(build.OUT,text);
 assert.equal(fs.readFileSync(build.OUT,'utf8'),text,'rebuild bank.json');
 const b=JSON.parse(text);
 for(const [id,ranked] of Object.entries(G.V6_RANKED)){
  assert.ok(!G.AUDIT519[id],'ranked prompt in rarity audit: '+id);
  const expected=Array.from(ranked,([tier,name])=>[name,tier]);
  assert.deepEqual(Array.from(G.Q[id].ans,a=>[a.name,a.tier]),expected,'ranked prompt '+id);
  assert.deepEqual(b.revs[6][id].ans,expected,'exported ranked prompt '+id);
 }
 assert.equal(G.aiBlocked(G.Q[156],'vietnam'),true);
 assert.equal(G.aiBlocked(G.bankFor(5)[156],'vietnam'),false);
 const frozen=require('node:crypto').createHash('sha256').update(JSON.stringify([35,4,5].map(i=>b.revs[i]))).digest('hex');
 assert.equal(frozen,'42dbad8fcc93e180beb6c7826fadfa3ef52a4e836c6798635cae0b0a01ee13e2','pre-2027 bank changed');
 assert.equal(G.bankVersionFor('2026-12-31'),5);
 assert.equal(G.bankVersionFor('2027-01-01'),6);
 console.log('Bank built',b.version);
 // Replay the exact V5.18 group owners before applying the manifest.
 const base=vm.createContext({console});
 vm.runInContext(game.replace('if(revision===6)apply519(active,id,pairs);',''),base);
 let moved=0,aliases=0,saves=0;
 for(const [id,changes] of Object.entries(G.AUDIT519)){
  const before=base.__G.Q[id],after=G.Q[id];
  for(const row of changes){
   const owner=before.ans.find(a=>a.name===row.names[0]);
   for(const name of row.names){
    const a=before.ans.find(x=>x.name===name);
    const old={id:+id,i:name,a:a.idx,n:name,t:a.tier,p:G.TIERS[a.tier].p};
    const saved=G.pack(G.unpack(old,null,0,7,6));
    for(const key of Object.keys(old))assert.equal(saved[key],old[key]);
    saves++;
    if(!row.points||name===row.names[0])continue;
    moved++;
    for(const key of a.keys){
     if((row.block||[]).some(n=>G.norm(n)===key.n))continue;
     assert.equal(G.match(key.n,after)?.a.idx,owner.idx,id+' '+key.n);
     aliases++;
    }
   }
  }
 }
 console.log({moved,aliases,saves});
 await page.evaluate(tests.PAGE_HELPERS);
 for(const key of ['main','P0_1','P0_2','P1','AIV49','AIV53','AIV54','AIV56','AIV59','AIV518','AIV519']){
  const list=key==='main'?CASES:CASES[key];if(list)await tests.matcherTests(page,key,false,list)
 }
 for(const [i,n,t] of CASES.P1_TIERS){
  const a=G.match(n,G.Q[i])?.a;
  check('P1 tiers',n,a?.tier===t&&G.match(n,G.Q[i])?.a.tier===t&&G.bankFor(5)[i].ans.find(x=>x.name===n)?.tier===1,[a?.tier,t]);
 }
 for(const [i,n,oldTier,newTier] of CASES.P1_RETIERED)check('retiered',n,G.match(n,G.bankFor(5)[i])?.a.tier===oldTier&&G.match(n,G.Q[i])?.a.tier===newTier,i)
 for(const [i,n] of CASES.P1_SAME_TIER)check('unchanged',n,G.match(n,G.Q[i])?.a.tier===G.match(n,G.bankFor(5)[i])?.a.tier,i)
 for(const [i,rows] of Object.entries(G.AUDIT519)){
  const q=G.Q[i];
  for(const r of rows){
   for(const n of [...r.names,...r.aliases||[]]){
    if(!r.points||r.block?.includes(n.toLowerCase()))continue;
    const m=G.match(n,q);
    check('group',i+' '+n,m&&!m.want&&m.a.name===(r.rename||r.names[0])&&G.TIERS[m.a.tier].p===r.points,[m?.a.name,r])
   }
   for(const n of r.block||[])check('exclusion',i+' '+n,!G.match(n,q)&&G.aiBlocked(q,n)&&b.revs[6][i].no.includes(n),i)
  }
 }
 for(const [i,name,idx,tier,points] of [[79,'Nickel ore',27,1,10],[38,'Natural rate of unemployment',15,5,100],[21,'Economies of scope',14,4,70]]){
  const old={id:i,i:name,a:idx,n:name,t:tier,p:points};
  const saved=G.pack(G.unpack(old,null,0,7,6));
  for(const k of Object.keys(old))assert.equal(saved[k],old[k]);
 }
 console.log('cases',checks,bad);
 await tests.scoringTests(page);await tests.dailyTests(page);
 const rules=await import('../worker/leaderboard/rules.mjs');
 for(let d='2026-12-01';d<'2029-01-01';d=G.shiftKey(d,1)){
  assert.deepEqual([...G.dailyIds(d)],rules.dailyIds(d));assert.equal(G.bankVersionFor(d),rules.bankVersionFor(d));
  const e=rules.eventFor(d);assert.equal(e.id,G.EVENTS[G.hash('event|'+d)%7].id);
  for(let t=0;t<=5;t++)for(let i=0;i<7;i++)assert.equal(G.evPts(e,t,i,7),rules.evPts(e,t,i,7));
 }
 assert.equal(G.TIERS[G.aiNewTier()].p,45);
 for(const rev of [5,6])for(const q of G.bankFor(rev))for(const a of q.ans){
  const m=G.match(a.name,q);check('canonical',q.id+' '+a.name,m&&!m.want&&m.a.idx===a.idx&&m.a.tier===a.tier,rev)
 }
 console.log('canonical',checks,bad);
 const sweep=await tests.sweepTests(page);console.log('active keys',sweep.keys);
 await tests.distinctTests(page);await tests.historicalMatchTests(page);
 console.log('assertions',checks,'failed',bad);if(bad)process.exitCode=1
})().catch(e=>{console.error(String(e.stack).slice(0,800));process.exitCode=1});
