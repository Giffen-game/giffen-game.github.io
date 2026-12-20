// node tests/simulate519.mjs [bank.json ...] (also accepts a single rev-6 array).
// Independent, successful answers in the seven scheduled prompts. No player data.
import {readFileSync} from 'node:fs';
import {TIERS, dailyIds, eventFor, evPts} from '../worker/leaderboard/rules.mjs';
const files=process.argv.slice(2);
if(!files.length)files.push('bank.json');
const banks=files.map(f=>{const b=JSON.parse(readFileSync(f));return b.revs?.[6]??b});
const days=Array.from({length:365},(_,d)=>new Date(Date.UTC(2027,0,1+d)).toISOString().slice(0,10));
const maxima=[];
for(const [idx,bank] of banks.entries()){
 const counts=TIERS.map(()=>0);
 for(const q of bank)for(const [,t] of q.ans)counts[t]++;
 console.log(files[idx],counts,counts.reduce((s,n,i)=>s+n*TIERS[i].p,0)/counts.reduce((a,b)=>a+b));
 for(const weighted of [false,true]){
  let seed=2449,score=0,giffen=0,veblen=0,bull=0,maxTotal=0,changed=0;
  function draw(){seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
  for(const [d,date] of days.entries()){
   const ev=eventFor(date);
   const choices=dailyIds(date).map((id,i)=>{
    let total=0;
    const options=bank[id].ans.map(([,t])=>{
     total+=weighted?[0,8,4,2,1,.5][t]:1;
     return {t,points:evPts(ev,t,i,7),end:total}
    });
    return {total,options,max:Math.max(...options.map(a=>a.points))}
   });
   const max=choices.reduce((s,c)=>s+c.max,0);
   if(!idx)maxima[d]=max;
   if(max!==maxima[d])changed++;
   maxTotal+=max;
   for(let n=0;n<1000;n++){
    let g=0,v=0,s=0;
    for(const c of choices){
     const r=draw()*c.total,a=c.options.find(a=>a.end>r);
     s+=a.points;g+=a.t===5;v+=a.t===4
    }
    score+=s;giffen+=g>=3;veblen+=v>=3;bull+=7*s>=4*max
   }
  }
  console.log({weighted,score:score/365000,giffen:giffen/3650,veblen:veblen/3650,bull:bull/3650,meanMax:maxTotal/365,changed})
 }
}
