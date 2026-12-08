import bank from '../../bank.json' with { type: 'json' };
import { dailyIds, bankVersionFor, evPts, eventFor } from './rules.mjs';

const origin = 'https://giffen-game.github.io';
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date());
const headers = { 'Access-Control-Allow-Origin': origin, 'Cache-Control':'no-store', 'Vary':'Origin' };
const reply = (value, status=200) => Response.json(value, {status, headers});
class Invalid extends Error {}
function requireValue(ok, message) { if (!ok) throw new Invalid(message); }
const safeName = /^[A-Za-z0-9][A-Za-z0-9 _-]{1,17}$/;
const unsuitable = /fuck|shit|cunt|nigg|fagg|hitler|nazi/i;
async function digest(value) {
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash), x=>x.toString(16).padStart(2,'0')).join('');
}
async function ownerId(secret) {
  requireValue(typeof secret === 'string' && /^[0-9a-f-]{36}$/.test(secret), 'This browser needs a player key.');
  return digest(secret);
}
async function verify(date, record, checker) {
  const ids = dailyIds(date), revision = bankVersionFor(date), event = eventFor(date);
  requireValue(Array.isArray(record) && record.length === ids.length, 'Finish all seven Daily prompts first.');
  const answers = [];
  for (const [i,id] of ids.entries()) {
    const item = record[i], q = bank.revs[revision][id];
    requireValue(item && item.id === id && q.id === id, 'This result belongs to a different Daily.');
    let name = null, tier = 0;
    if (item.newAnswer === true) {
      const input=item.answer;
      requireValue(typeof input==='string' && input.trim() && input.length<=120, 'Invalid checker answer.');
      // Only replay the stored, original answer. An untrusted spelling correction must not validate unrelated text.
      const res=await checker.fetch('https://checker/board-verdict',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({rev:revision,id,h:q.h,a:input,c:item.corrected||''})});
      const verdict=await res.json();
      if (!res.ok) throw new Error('Checker unavailable');
      requireValue(verdict.confirmed===true,'The checker could not confirm this saved answer.');
      name=input; tier=3;
    } else if (item.answer !== null) {
      const answer=q.ans.find(([label,level])=>label===item.answer && level===item.tier);
      requireValue(answer,'An answer does not match today’s bank.');
      [name,tier]=answer;
    }
    answers.push({name,points:evPts(event,tier,i,ids.length)});
  }
  const score=answers.reduce((n,a)=>n+a.points,0);
  return {answers,score};
}

export class DailyBoard {
  constructor(ctx,env) {
    this.ctx=ctx; this.env=env; this.sql=ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS entries (id INTEGER PRIMARY KEY, owner TEXT UNIQUE, name TEXT COLLATE NOCASE UNIQUE, score INTEGER NOT NULL, answers TEXT NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS seals (owner TEXT, slot INTEGER, proof TEXT, PRIMARY KEY(owner,slot))');
    this.sql.exec('CREATE INDEX IF NOT EXISTS ranking ON entries(score DESC,id)');
  }
  summary(owner) {
    const leaders=this.sql.exec('SELECT id,name,score FROM entries ORDER BY score DESC,id LIMIT 3').toArray();
    leaders.forEach((player,i)=>{player.rank=i && player.score===leaders[i-1].score ? leaders[i-1].rank : i+1;});
    const mine=owner && this.sql.exec('SELECT id,name,score FROM entries WHERE owner=?',owner).toArray()[0];
    if(mine) mine.rank=1+this.sql.exec('SELECT COUNT(*) AS n FROM entries WHERE score>?',mine.score).one().n;
    return {leaders,mine:mine||null,count:this.sql.exec('SELECT COUNT(*) AS n FROM entries').one().n};
  }
  async fetch(req) {
    const {action,date,secret,salt,slot,proof,record,name,player,score}=await req.json();
    try {
      requireValue(date===today(),'Today’s Daily has changed. Reopen the board.');
      const owner=secret ? await ownerId(secret) : null;
      if(action==='list') return reply(this.summary(owner));
      requireValue(owner,'A verified Daily is required.');
      if(action==='seal'){
        requireValue(Number.isInteger(slot) && slot>=0 && slot<=7 && (slot===0 ? proof===null : typeof proof==='string' && /^[0-9a-f]{64}$/.test(proof)), 'Invalid prompt checkpoint.');
        if(slot===0 && await this.ctx.storage.getAlarm()===null)await this.ctx.storage.setAlarm(Date.parse(date+'T00:00:00Z')+2*86400000);
        if(slot>0) requireValue(this.sql.exec('SELECT slot FROM seals WHERE owner=? AND slot=?',owner,slot-1).toArray().length,'Missing earlier checkpoint.');
        const previous=this.sql.exec('SELECT proof FROM seals WHERE owner=? AND slot=?',owner,slot).toArray()[0];
        if(previous)requireValue(previous.proof===proof,'This prompt was already settled.');
        else this.sql.exec('INSERT INTO seals(owner,slot,proof) VALUES(?,?,?)',owner,slot,proof);
        return reply({ok:true});
      }
      const seals=this.sql.exec('SELECT proof FROM seals WHERE owner=? AND slot>0 ORDER BY slot',owner).toArray();
      if(seals.length!==7)return reply({error:'Complete a verified Daily first.'},403);
      requireValue(Array.isArray(record) && record.length===7 && typeof salt==='string' && salt.length===36,'Invalid Daily result.');
      for(const [i,item] of record.entries()){
        requireValue(item && seals[i].proof===await digest(JSON.stringify([salt,date,i,item.id,item.answer,item.tier,item.newAnswer])),'This result differs from the one settled during play.');
      }
      const verified=await verify(date,record,this.env.CHECKER);
      requireValue(verified.score===score,'The verified total differs from this saved result.');
      if(action==='compare'){
        const selected=this.summary(owner).leaders.find(p=>p.id===player);
        if(!selected)return reply({error:'The podium has changed. Reopen the board.'},409);
        return reply({player:selected,answers:JSON.parse(this.sql.exec('SELECT answers FROM entries WHERE id=?',player).one().answers)});
      }
      requireValue(owner && typeof name==='string' && safeName.test(name) && !unsuitable.test(name),'Choose a nickname of 2–18 letters, numbers, spaces, hyphens or underscores.');
      // All writes after the last await are synchronous. First submission wins, including across retries.
      if (!this.summary(owner).mine) {
        if (this.sql.exec('SELECT id FROM entries WHERE name=?',name).toArray().length) return reply({error:'That nickname is taken today.'},409);
        this.sql.exec('INSERT INTO entries(owner,name,score,answers) VALUES(?,?,?,?)',owner,name,verified.score,JSON.stringify(verified.answers));
      }
      return reply(this.summary(owner));
    } catch(e){return e instanceof Invalid ? reply({error:e.message},400) : reply({error:'Verification is unavailable. Try again later.'},503);}
  }
  async alarm(){await this.ctx.storage.deleteAll();}
}

export default { async fetch(req,env) {
  if(req.headers.get('Origin')!==origin) return new Response(null,{status:403});
  const action=new URL(req.url).pathname.slice(1);
  if(!['list','compare','join','seal'].includes(action))return reply({error:'Unknown board action.'},404);
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'Content-Type'}});
  if(req.method!=='POST')return reply({error:'Method not allowed.'},405);
  try {

    const raw=await req.text();
    if(raw.length>8192)return reply({error:'Result too large.'},413);
    let body;try{body=JSON.parse(raw);}catch{return reply({error:'Invalid result.'},400);}
    if(body?.date!==today())return reply({error:'Reopen today’s Daily.'},400);
    const peer=req.headers.get('cf-connecting-ip')||'unknown';
    const key=typeof body.secret==='string' && body.secret.length===36 ? peer+':'+body.secret : peer;
    if(!(await env.LIMIT.limit({key})).success || !(await env.IP_LIMIT.limit({key:peer})).success)return reply({error:'Please try again in a minute.'},429);
    const board=env.BOARDS.get(env.BOARDS.idFromName(body.date));
    return await board.fetch('https://board/',{method:'POST',body:JSON.stringify({...body,action})});
  }catch{return reply({error:'The leaderboard is unavailable.'},503);}
}};
