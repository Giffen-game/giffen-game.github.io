// Builds preview/giffen-preview.html: the whole game in one file (CSS, JS, art inlined) that opens straight from a
// downloaded file. Nothing leaves the page: the answer checker is "unavailable" and the leaderboard is a sample with
// made-up players. For owner review only; preview/ is git-ignored so it never goes live.  node tools/build-preview.cjs
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const dataUri = f => 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, f)).toString('base64');
const safeJs = js => js.replace(/<\/script/gi, '<\\/script');

const css = read('styles.css').replace(/url\(["']?(art\/[\w-]+\.png)["']?\)/g, (_, f) => `url(${dataUri(f)})`)
  .replace(/url\(["']?(fonts\/[\w-]+\.woff2)["']?\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')})`);
const shim = `<script>
// Preview only: fake network. Answer checks report "unavailable"; the leaderboard has sample players.
(()=>{const real=window.fetch.bind(window),json=(b,s=200)=>Promise.resolve(new Response(JSON.stringify(b),{status:s,headers:{'content-type':'application/json'}}));
 const players=[{id:1,name:'Keynesian Kid'},{id:2,name:'Adam Smithers'},{id:3,name:'PotatoBaron'}];let mine=null;
 // Each sample player gets a fixed tier pattern on today's seven prompts; scores are the sum, so board and comparisons agree.
 const PAT=[[5,4,5,3,4,2,3],[4,3,5,2,3,4,0],[3,5,2,4,1,3,2]];
 const answersOf=p=>p.answers||(p.answers=(()=>{const P=window.__P,d=P.ldnKey(),bank=P.bankFor(P.bankVersionFor(d));
   return P.dailyIds(d).map((id,i)=>{const want=PAT[p.id-1][i],a=want&&bank[id].ans.slice().sort((x,y)=>Math.abs(x.tier-want)-Math.abs(y.tier-want))[0];
     return a?{name:a.name,points:P.TIERS[a.tier].p}:{name:null,points:0}})})());
 const scoreOf=p=>answersOf(p).reduce((s,a)=>s+a.points,0);
 const summary=()=>{const all=players.map(p=>({id:p.id,name:p.name,score:scoreOf(p)})).concat(mine?[mine]:[]).sort((a,b)=>b.score-a.score);
   const leaders=all.slice(0,3).map((p,i)=>({...p,rank:i+1}));return{leaders,count:41+(mine?1:0),mine:mine&&{...mine,rank:1+all.filter(p=>p.score>mine.score).length}}};
 window.fetch=(url,opt={})=>{const u=String(url);
  if(u.includes('giffen-leaderboard')){const a=u.split('/').pop(),b=JSON.parse(opt.body||'{}');
   if(a==='seal')return json({ok:true});
   if(a==='list')return json(summary());
   if(a==='compare'){const p=players.find(x=>x.id===b.player);return json({player:{id:p.id,name:p.name,score:scoreOf(p)},answers:answersOf(p)})}
   if(a==='join'){mine={id:9,name:b.name,score:b.score};return json(summary())}
   return json({error:'Unknown board action.'},404)}
  if(u.includes('workers.dev'))return json({verdict:'unavailable'});
  return real(url,opt)}})();
</script>`;

let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="styles\.css[^"]*">/, () => `<style>${css}</style>`);
html = html.replace(/<script src="leaderboard\.js[^"]*"><\/script>/, () => `<script>${safeJs(read('leaderboard.js'))}</script>`);
html = html.replace(/<script src="question-bank\.js[^"]*"><\/script>/, () => `<script>${safeJs(read('question-bank.js'))}</script>`);
html = html.replace(/<script defer src='https:\/\/static\.cloudflareinsights[^\n]*<\/script>/, '');
html = html.replace(/<link rel="(manifest|icon|apple-touch-icon|preload)"[^>]*>\n?/g, '');
html = html.replace('<head>', '<head>\n' + shim);
// The sample leaderboard reads the bank through these getters (the same hook the regression harness uses).
const end = html.lastIndexOf('\n}\n</script>');
html = html.slice(0, end) + '\n;window.__P={get bankFor(){return bankFor},get bankVersionFor(){return bankVersionFor},get ldnKey(){return ldnKey},get dailyIds(){return dailyIds},get TIERS(){return TIERS}};' + html.slice(end);
for (const must of ['styles.css?', 'leaderboard.js?', 'question-bank.js?', 'url(art/', 'url(fonts/', 'cloudflareinsights']) if (html.includes(must)) throw new Error('preview still references ' + must);
fs.mkdirSync(path.join(ROOT, 'preview'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'preview', 'giffen-preview.html'), html);
console.log('wrote preview/giffen-preview.html', Math.round(html.length / 1024) + ' KB');
