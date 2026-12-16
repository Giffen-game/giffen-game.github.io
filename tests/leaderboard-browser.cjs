// Run after leaderboard.mjs has populated a fresh local board with four players.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),path=require('node:path');
const root=path.join(__dirname,'..'),origin='https://giffen-game.github.io';
const local='http://127.0.0.1:'+Number(process.env.GIFFEN_BOARD_PORT||18787);
(async()=>{
  const browser=await chromium.launch();
  try {
    const ctx=await browser.newContext({viewport:{width:360,height:800},serviceWorkers:'block',reducedMotion:'reduce'});
    const errors=[],calls=[];let outage=false;
    await ctx.route('**/*',async route=>{
      const req=route.request(),u=new URL(req.url());
      if(u.hostname==='giffen-leaderboard.giffen-game.workers.dev'){
        calls.push(u.pathname);
        if(outage)return route.abort();
        const reply=await fetch(local+u.pathname,{method:req.method(),headers:{origin,'content-type':'application/json'},body:req.postData()});
        return route.fulfill({status:reply.status,headers:Object.fromEntries(reply.headers),body:await reply.text()});
      }
      if(u.origin===origin){
        const file=path.join(root,u.pathname==='/'?'index.html':u.pathname);
        return route.fulfill({path:file});
      }
      return route.fulfill({status:200,contentType:u.hostname.includes('cloudflareinsights')?'text/javascript':'application/json',body:u.hostname.includes('cloudflareinsights')?'':'{"ok":true}'});
    });
    const page=await ctx.newPage();page.on('pageerror',e=>errors.push(String(e)));
    await page.goto(origin);await page.locator('#introOk').click();
    await page.locator('#homeBoard').click();await page.locator('p.board-player').first().waitFor();
    assert.equal(await page.locator('button.board-player').count(),0);
    await page.locator('#boardClose').click();
    await page.locator('#hGo').click();
    const {dailyIds,bankVersionFor}=await import('../worker/leaderboard/rules.mjs');
    const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    // The four players from leaderboard.mjs score by the day's event (on a Recession day the all-Free-good player scores 0), so work out our rank rather than assume last.
    const {evPts,eventFor}=await import('../worker/leaderboard/rules.mjs');
    const others=(await (await fetch(local+'/list',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({date})})).json()).leaders;
    const rank='#'+(1+others.filter(p=>p.score>evPts(eventFor(date),3,0,7)).length)+' of 5';
    const personal=require('../bank.json').revs[bankVersionFor(date)][dailyIds(date)[0]].ans.find(a=>a[1]===3)[0];
    for(let i=0;i<7;i++){
      if(i===3){await page.reload();await page.locator('#hGo').click();}
      if(i===0){
        await page.getByRole('textbox',{name:'Your answer'}).fill(personal);
        await page.getByRole('button',{name:'Trade',exact:true}).click();
      }else await page.locator('#pass').click();
      await page.getByRole('button',{name:i===6?'Close the session':'Next prompt',exact:true}).click();
    }
    // V5.25: finishing enters you automatically under a generated economics name.
    await page.getByRole('heading',{name:'You’re on today’s leaderboard'}).waitFor();
    const keep=page.getByRole('button',{name:/^Keep [A-Z][a-z]+ [A-Z][a-z]+$/});await keep.waitFor();
    const generated=(await keep.innerText()).replace('Keep ','');
    assert.ok(await page.getByText(rank+' · listed as '+generated).isVisible());
    await keep.click();
    assert.equal(calls.filter(c=>c==='/join').length,1);
    await page.locator('#endBoard').click();
    const leaders=page.locator('button.board-player');await leaders.first().waitFor();
    assert.equal(await leaders.count(),5,'top 3 on the podium, places 4 and 5 in the list');
    assert.equal(await page.locator('.board-rest li').count(),2);
    assert.ok(await page.getByText('You · '+generated+' · '+rank,{exact:false}).isVisible());
    for(let i=0;i<3;i++){
      await leaders.nth(i).click();
      await page.locator('.board-prompt').last().waitFor();
      assert.equal(await page.locator('.board-prompt').count(),7);
      const nickname=(await page.locator('#boardCompare h3').innerText()).replace('You vs ','');
      assert.ok((await leaders.nth(i).innerText()).includes(nickname));
      assert.equal(await page.locator('.board-answer small').getByText(nickname,{exact:true}).count(),7);
      assert.equal(await page.getByText('No accepted answer',{exact:true}).count(),6);
      assert.equal(await page.locator('.board-answer span').first().innerText(),personal);
    }
    assert.ok(await page.locator('#dailyBoard').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
    await page.locator('#boardNickname').fill('Browser Tester');
    await page.getByRole('button',{name:'Use this name'}).click();
    await page.getByText('Your name is on the board.').waitFor();
    assert.ok(await page.getByText('You · Browser Tester · '+rank,{exact:false}).isVisible());
    assert.equal(await page.locator('#boardNickname').count(),0,'one rename only');
    assert.ok((await page.locator('.board-rest strong').allInnerTexts()).includes('Browser Tester'));
    await page.setViewportSize({width:1280,height:900});
    await page.locator('#boardClose').click();await page.reload();
    await page.locator('#homeBoard').click();await page.getByText(/You · Browser Tester · #/).waitFor();
    await page.locator('button.board-player').first().click();await page.locator('.board-prompt').first().waitFor();
    const columns=await page.locator('.board-prompt').first().evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);
    assert.equal(columns,2);
    outage=true;await page.locator('#boardClose').click();await page.locator('#homeBoard').click();
    await page.getByText(/leaderboard is offline/).waitFor();await page.locator('#boardClose').click();
    await page.locator('#hGo').click();assert.ok(await page.locator('#endBoard').isVisible());
    assert.ok(calls.includes('/seal'));
    // New local save, no verification, no service. A Daily still finishes and reopens.
    await page.evaluate(()=>localStorage.clear());
    await page.reload();await page.locator('#introOk').click();
    const sealsBefore=calls.filter(c=>c==='/seal').length;
    await page.locator('#boardOpt').uncheck();await page.locator('#hGo').click();
    for(let i=0;i<7;i++){
      await page.locator('#pass').click();
      await page.getByRole('button',{name:i===6?'Close the session':'Next prompt',exact:true}).click();
    }
    assert.ok(await page.locator('#endBoard').isVisible());
    assert.equal(calls.filter(c=>c==='/seal').length,sealsBefore);
    outage=false;
    await page.locator('#endBoard').click();await page.getByText(/played without leaderboard verification/).waitFor();
    assert.equal(await page.locator('button.board-player').count(),0);
    assert.deepEqual(errors,[]);
    console.log('PASS: mobile and desktop, locked podium, full Daily with refresh, automatic entry with a generated name, top 10 list, comparisons, one rename, saved rank and outage recovery.');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
