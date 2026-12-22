// Run with a local Wrangler dev server (never points at a deployed board).
// GIFFEN_BOARD_PORT=18787 node tests/leaderboard.mjs
import assert from 'node:assert/strict';
import { randomUUID, createHash } from 'node:crypto';
import {dailyIds,eventFor,evPts,bankVersionFor} from '../worker/leaderboard/rules.mjs';
import bank from '../bank.json' with {type:'json'};
const base='http://127.0.0.1:'+Number(process.env.GIFFEN_BOARD_PORT||18787);
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const ids=dailyIds(date), origin='https://giffen-game.github.io';
async function call(action, data={}, status=200){
  const res=await fetch(base+'/'+action,{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({date,...data})}),text=await res.text();
  assert.equal(res.status,status,action+': '+text);return JSON.parse(text);
}
const entrants=[];
for(const target of [5,5,3,1]){
  const secret=randomUUID(),salt=randomUUID(),name=entrants.length===3?undefined:'Econ '+randomUUID().slice(0,8).replace(/\d/g,d=>'ghijklmnop'[d]);
  const record=ids.map(id=>{const answers=bank.revs[bankVersionFor(date)][id].ans;const [answer,tier]=(entrants.length===1 ? answers.findLast(x=>x[1]===target) : answers.find(x=>x[1]===target))||answers[0];return {id,answer,tier,newAnswer:false}});
  const score=record.reduce((n,x,i)=>n+evPts(eventFor(date),x.tier,i,7),0), data={secret,salt,name,record,score};
  await call('compare',{...data,player:1},403);
  await call('seal',{secret,slot:2,proof:'0'.repeat(64)},400);
  await call('seal',{secret,slot:0,proof:null});
  for(const [i,x] of record.entries()){
    const proof=createHash('sha256').update(JSON.stringify([salt,date,i,x.id,x.answer,x.tier,x.newAnswer])).digest('hex');
    await call('seal',{secret,slot:i+1,proof});
  }
  await call('seal',{secret,slot:1,proof:'0'.repeat(64)},400);
  await call('join',{...data,score:score+1},400);
  await call('join',{...data,record:record.slice(1)},400);
  await call('join',{...data,record:record.map(x=>({...x,answer:null}))},400);
  await call('join',{...data,name:'<tag>'},400);
  if(entrants.length)await call('join',{...data,name:entrants[0].name},409);
  const joined=await call('join',data);assert.equal(joined.mine.score,score);
  // V5.25: the fourth player types no name and gets a generated economics one.
  if(!name)assert.ok(/^[A-Z][a-z]+ [A-Z][a-z]+$/.test(joined.mine.name) && joined.mine.named===false,JSON.stringify(joined.mine));
  const retry=await call('join',data);assert.deepEqual(retry,joined);
  entrants.push({...data,id:joined.mine.id});
}
const board=await call('list');assert.equal(board.leaders.length,4);
assert.deepEqual(board.leaders.map(p=>p.rank),[1,1,3,4]);assert.equal(board.mine,null);
for(const p of board.leaders)assert.deepEqual(Object.keys(p).sort(),['id','name','rank','score']);
const viewer=entrants[3];assert.equal((await call('list',{secret:viewer.secret})).mine.rank,4);
for(const player of board.leaders){
  const {answers}=await call('compare',{...viewer,player:player.id});
  const expected=entrants.find(x=>x.id===player.id);
  assert.deepEqual(answers,expected.record.map((x,i)=>({name:x.answer,points:evPts(eventFor(date),x.tier,i,7)})));
}
await call('compare',{...viewer,player:999999},409);
const renamed=await call('join',{...viewer,name:'Econ Viewer'});assert.equal(renamed.mine.name,'Econ Viewer');assert.equal(renamed.mine.named,true);
await call('join',{...viewer,name:'Econ Twice'},400);
await call('list',{date:'2000-01-01'},400);
assert.equal((await fetch(base+'/list',{method:'POST',body:'{}'})).status,403);
console.log('PASS: real local Worker, ordered checkpoints, tampering, privacy, nicknames, duplicate retries, ties, own rank, generated name and one rename, each individual scorecard in the top 10, unknown-player denial and London date.');
