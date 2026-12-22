import bundled from '../../bank.json' with { type: 'json' };
import { dailyIds, bankVersionFor, evPts, eventFor } from './rules.mjs';

const origin = 'https://giffen-game.github.io';
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date());
const headers = { 'Access-Control-Allow-Origin': origin, 'Cache-Control':'no-store', 'Vary':'Origin' };
const reply = (value, status=200) => Response.json(value, {status, headers});
class Invalid extends Error {}
function requireValue(ok, message) { if (!ok) throw new Invalid(message); }
const safeName = /^[A-Za-z0-9][A-Za-z0-9 _-]{1,17}$/;
// Checked on the name with spaces, digits-for-letters and repeated letters folded, so "F_u_u_c_k" or "sh1t" are caught too.
const BAD_PART = /fuck|fuk|shit|(?<!s)cunt|nig+(?:a|er|ga)|fag+ot|hitler|nazi|wank|twat|bitch|slut|whore|pus+y|bastard|retard|porn|penis|vagina|nonce|paedo|pedo|bel+end|tos+er|kike|tran+y|spastic|kkk|wh?ite ?power/;
const BAD_WORD = /^(?:dick|cock|cum|anal|sex|rape|tits?|boobs?|paki|coon|dyke|spaz|prick|arse|piss|knob|jizz|fanny|gays?|homos?|lesbos?|slags?|sket|thots?|hoes?|minger|mong|incel|kys|suicide|die|molest|milf|pikey|chinks?|gook|wog|yid|negro|gyppo|cocaine|heroin|snap(?:chat)?|insta(?:gram)?|whatsapp|discord|nudes?|sexy|horny|minge|stfu|terrorist)$/;
// V5.41: more abuse, telling someone to harm themselves, and contact details (many players are under 18).
const BAD_PART2 = /cnut|fck|(?<!s)kil+(?:(?:yo)?u?rself|me$|you|al+)|suckmy|send ?nudes|bollocks|titties|selfharm|(?<!the)rapist|molester|groomer|onlyfans|hentai|blowjob|handjob|dildo|dickhead|arsehole|asshole|cocksuck|raghead|towelhead|gaschamber|holocaust|binladen/, SPACED = /^(?:kys|gay|slag|dick|cock|cum|rape|sex)$/;
export function nicknameOk(name) {
  if (typeof name !== 'string' || !safeName.test(name)) return false;
  if (/\d{6}/.test(name.replace(/[ _-]/g, ''))) return false; // a phone number or a date of birth
  const lower = name.toLowerCase().replace(/[0134578]/g, c => ({0:'o',1:'i',3:'e',4:'a',5:'s',7:'t',8:'b'})[c]);
  const words = lower.split(/[ _-]+/).filter(Boolean), squashed = words.join('');
  if ([squashed, squashed.replace(/(.)\1+/g, '$1')].some(t => BAD_PART.test(t) || BAD_PART2.test(t))) return false;
  if (SPACED.test(squashed)) return false; // "k y s"
  return !words.some(w => BAD_WORD.test(w) || BAD_WORD.test(w.replace(/(.)\1+/g, '$1')));
}
// V5.25: players who don't pick a nickname get an economics one, e.g. "Elastic Bull". Adjectives are at most 8 letters and
// nouns at most 9, so every pair fits the 18-character limit.
const NAME_ADJ = 'Elastic Marginal Sticky Liquid Fiscal Frugal Thrifty Bullish Bearish Hedged Rational Perfect Floating Nominal Prudent Solvent Optimal Dovish Hawkish Golden Inferior Normal Giffen Veblen Luxury Canny Shrewd Steady Savvy Lucky'.split(' ');
const NAME_NOUN = 'Trader Broker Banker Bull Bear Dove Hawk Sterling Bond Gilt Dividend Tariff Surplus Merchant Saver Investor Economist Auditor Cartel Ledger Quant Buyer Seller Firm Shilling Guinea Farthing Sovereign Monopoly Market'.split(' ');
export const NAME_PARTS = { adj: NAME_ADJ, noun: NAME_NOUN };
const pick = list => list[crypto.getRandomValues(new Uint32Array(1))[0] % list.length];
export function economicsName(taken) {
  for (let i = 0; i < 30; i++) { const n = pick(NAME_ADJ) + ' ' + pick(NAME_NOUN); if (!taken(n)) return n; }
  for (;;) { const n = pick(NAME_NOUN) + ' ' + (1000 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000); if (!taken(n)) return n; }
}
// The live answer bank, so adding answers to bank.json needs no redeploy. The bundled copy covers a failed fetch.
let live = { bank: bundled, at: 0 };
export async function currentBank(env = {}) {
  if (Date.now() - live.at < 120000) return live.bank;
  live.at = Date.now();
  try {
    const r = await fetch(env.BANK_URL || origin + '/bank.json', { cf: { cacheTtl: 60 } });
    if (r.ok) { const b = await r.json(); if (b && b.revs) live.bank = b; }
  } catch { /* keep the last good copy */ }
  return live.bank;
}
export function resetBank() { live = { bank: bundled, at: 0 }; }
async function sameKey(a, b) {
  // A key pasted into the Cloudflare dashboard can carry a stray space or line break.
  if (typeof a !== 'string' || typeof b !== 'string' || !(a = a.trim()) || !(b = b.trim())) return false;
  const [x, y] = await Promise.all([digest(a), digest(b)]);
  let d = 0; for (let i = 0; i < x.length; i++) d |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return d === 0;
}
async function digest(value) {
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash), x=>x.toString(16).padStart(2,'0')).join('');
}
async function ownerId(secret) {
  requireValue(typeof secret === 'string' && /^[0-9a-f-]{36}$/.test(secret), 'This browser needs a player key.');
  return digest(secret);
}
async function verify(date, record, checker, bank) {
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
    this.sql.exec('CREATE TABLE IF NOT EXISTS removed (owner TEXT PRIMARY KEY)');
    // V5.25: named=0 marks a generated name the player may replace once. Entries from before it were all chosen names.
    try { this.sql.exec('ALTER TABLE entries ADD COLUMN named INTEGER NOT NULL DEFAULT 1'); } catch { /* already there */ }
    this.fails = new Map();
  }
  // Owner tools for stats.html: list today's board and remove an entry (that browser can't rejoin today).
  async admin(action, key, peer, id) {
    const f = this.fails.get(peer);
    if (f && f.n >= 5 && Date.now() - f.at < 15 * 60000) return reply({error:'Too many wrong keys. Try again in 15 minutes.'}, 429);
    if (!(await sameKey(key, this.env.ADMIN_KEY))) {
      this.fails.set(peer, { n: (f && Date.now() - f.at < 15 * 60000 ? f.n : 0) + 1, at: Date.now() });
      return reply({error:'Wrong admin key.'}, 401);
    }
    this.fails.delete(peer);
    if (action === 'admin-remove') {
      requireValue(Number.isInteger(id), 'Choose an entry.');
      const row = this.sql.exec('SELECT owner FROM entries WHERE id=?', id).toArray()[0];
      if (row) { this.sql.exec('INSERT OR IGNORE INTO removed(owner) VALUES(?)', row.owner); this.sql.exec('DELETE FROM entries WHERE id=?', id); }
    }
    return reply({entries: this.sql.exec('SELECT id,name,score FROM entries ORDER BY score DESC,id').toArray()});
  }
  summary(owner) {
    const leaders=this.sql.exec('SELECT id,name,score FROM entries ORDER BY score DESC,id LIMIT 10').toArray();
    leaders.forEach((player,i)=>{player.rank=i && player.score===leaders[i-1].score ? leaders[i-1].rank : i+1;});
    const mine=owner && this.sql.exec('SELECT id,name,score,named FROM entries WHERE owner=?',owner).toArray()[0];
    if(mine){mine.rank=1+this.sql.exec('SELECT COUNT(*) AS n FROM entries WHERE score>?',mine.score).one().n;mine.named=!!mine.named;}
    return {leaders,mine:mine||null,count:this.sql.exec('SELECT COUNT(*) AS n FROM entries').one().n};
  }
  async fetch(req) {
    const {action,date,secret,salt,slot,proof,record,name,player,score,adminKey,peer,id}=await req.json();
    try {
      requireValue(date===today(),'Today’s Daily has changed. Reopen the board.');
      if(action.startsWith('admin-')) return await this.admin(action,adminKey,peer,id);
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
      const taken=n=>this.sql.exec('SELECT id FROM entries WHERE name=?',n).toArray().length>0;
      const checkName=()=>{
        requireValue(typeof name==='string' && safeName.test(name),'Choose a nickname of 2–18 letters, numbers, spaces, hyphens or underscores.');
        requireValue(nicknameOk(name),'Please choose a different nickname.');
      };
      // V5.25: everyone who finishes is entered with a generated name; a chosen name replaces it once.
      const entered=action==='join' && this.summary(owner).mine;
      if(entered){
        if(name!=null && name!==entered.name){
          requireValue(!entered.named,'You’ve already chosen today’s name.');
          checkName();
          if(taken(name))return reply({error:'That nickname is taken today.'},409);
          this.sql.exec('UPDATE entries SET name=?,named=1 WHERE owner=?',name,owner);
        }
        return reply(this.summary(owner));
      }
      const verified=await verify(date,record,this.env.CHECKER,await currentBank(this.env));
      requireValue(verified.score===score,'The verified total differs from this saved result.');
      if(action==='compare'){
        const selected=this.summary(owner).leaders.find(p=>p.id===player);
        if(!selected)return reply({error:'The top 10 has changed. Reopen the board.'},409);
        return reply({player:selected,answers:JSON.parse(this.sql.exec('SELECT answers FROM entries WHERE id=?',player).one().answers)});
      }
      if(name!=null)checkName();
      requireValue(!this.sql.exec('SELECT owner FROM removed WHERE owner=?',owner).toArray().length,'This browser’s entry was removed from today’s board.');
      // All writes after the last await are synchronous. First submission wins, including across retries.
      if (!this.summary(owner).mine) {
        if (name!=null && taken(name)) return reply({error:'That nickname is taken today.'},409);
        this.sql.exec('INSERT INTO entries(owner,name,score,answers,named) VALUES(?,?,?,?,?)',owner,name??economicsName(taken),verified.score,JSON.stringify(verified.answers),name!=null?1:0);
        // V5.17: an anonymous count for the stats page's past-boards table (date and score only; boards are deleted after 2 days).
        try{this.env.STATS?.writeDataPoint({blobs:['join',date],doubles:[1,verified.score],indexes:[date]});}catch{}
        // V5.34: and an exact count in the checker's D1 table (Analytics Engine keeps only a sample). Best effort, after the reply's writes.
        if(this.env.CHECKER){const c=this.env.CHECKER.fetch('https://checker/board-count',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({d:date,s:verified.score})}).catch(()=>{});this.ctx.waitUntil?.(c);}
      }
      return reply(this.summary(owner));
    } catch(e){return e instanceof Invalid ? reply({error:e.message},400) : reply({error:'Verification is unavailable. Try again later.'},503);}
  }
  async alarm(){await this.ctx.storage.deleteAll();}
}

export default { async fetch(req,env) {
  if(req.headers.get('Origin')!==origin) return new Response(null,{status:403});
  const action=new URL(req.url).pathname.slice(1);
  if(!['list','compare','join','seal','admin-list','admin-remove'].includes(action))return reply({error:'Unknown board action.'},404);
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'Content-Type, Authorization'}});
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
    const adminKey=(req.headers.get('Authorization')||'').replace(/^Bearer /,'');
    return await board.fetch('https://board/',{method:'POST',body:JSON.stringify({...body,action,adminKey,peer})});
  }catch{return reply({error:'The leaderboard is unavailable.'},503);}
}};
