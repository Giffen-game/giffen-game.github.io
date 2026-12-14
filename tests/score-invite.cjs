// Exercise the real Daily completion flow against a mocked board: finishing a verified Daily enters you automatically (V5.25).
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const origin = 'https://giffen-game.github.io';

(async () => {
  const browser = await chromium.launch();
  try {
    for (const action of ['post', 'decline', 'close', 'escape', 'opt-out', 'practice']) {
      const context = await browser.newContext({ viewport: {width: 375, height: 812}, serviceWorkers: 'block', reducedMotion:'reduce' });
      const page = await context.newPage(), joins = [], errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route('**/*', async route => {
        const req = route.request(), url = new URL(req.url());
        if (url.origin === origin) return route.fulfill({path: path.join(root, url.pathname === '/' ? 'index.html' : url.pathname)});
        if (url.pathname === '/join') {
          joins.push(req.postDataJSON());
          const last = joins[joins.length-1], name = last.name || 'Elastic Bull';
          return route.fulfill({json:{leaders:[{id:1,name,score:last.score,rank:1}], count:1, mine:{id:1,name, score:last.score, rank:1, named:!!last.name}}});
        }
        return route.fulfill(url.hostname.includes('cloudflareinsights') ? {body:''} : {json:{leaders:[], count:0, mine:null}});
      });
      await page.goto(origin);
      await page.locator('#introOk').click();
      if (action === 'opt-out') await page.locator('#boardOpt').uncheck();
      await page.locator(action === 'practice' ? '#practiceBtn' : '#hGo').click();
      for (let i=0;i<7;i++) {
        await page.locator('#pass').click();
        await page.locator('#next').click();
      }
      const dialog = page.locator('#dailyBoard');
      if (action === 'opt-out' || action === 'practice') {
        assert.equal(await dialog.isVisible(), false);
        assert.equal(joins.length,0);
      } else {
        assert.equal(await dialog.isVisible(), true);
        assert.equal(await dialog.locator('.board-invite-score').innerText(), '0 pts');
        await page.getByText('#1 of 1 · listed as Elastic Bull').waitFor();
        assert.equal(joins.length,1);
        assert.equal(joins[0].name,undefined);
        assert.equal(joins[0].score,0);
        assert.equal(await dialog.evaluate(d=>d.scrollWidth <= d.clientWidth+1),true);
        if (action === 'post') {
          await page.locator('#boardNickname').fill('Test Player');
          await page.getByRole('button',{name:'Use this name'}).click();
          await page.getByText('Your name is on the board.').waitFor();
          assert.equal(joins.length,2);
          assert.equal(joins[1].name,'Test Player');
          await page.locator('#boardClose').click();
        } else {
          if (action === 'escape') await page.keyboard.press('Escape');
          else await page.getByRole('button',{name: action === 'close' ? 'Close' : 'Keep Elastic Bull',exact:true}).click();
          assert.equal(joins.length,1);
        }
        assert.equal(await dialog.isVisible(),false);
        await page.reload();
        await page.locator('#hGo').click();
        assert.equal(await dialog.isVisible(),false);
        await page.locator('#endBoard').click();
        await page.getByRole('heading',{name:'Today’s leaderboard'}).waitFor();
      }
      assert.deepEqual(errors,[]);
      await context.close();
      console.log(action+' passed');
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
