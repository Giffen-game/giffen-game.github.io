// Focused regression for the first-time feedback and the full-bank concept audit.
const assert=require('node:assert/strict');
const {openGame,closeAll}=require('./harness');
const date='2026-12-08T12:00:00Z';
(async()=>{
  const game=await openGame({time:date}),{page}=game;
  try {
    const audit=await page.evaluate(()=>{
      const G=__G, groups=[
        ['asymmetric information','asymetric information','assymetric information','asymmetirc informaton'],
        ['adverse selection','adveres selection'],['moral hazard','moral hazrad'],
        ['disinflation','disinflaiton'],['deflation','deflaiton'],['inflation','inflaiton']
      ];
      const clean=(s)=>s.toLowerCase().replace(/\b(?:lower|falling) inflation\b/g,"disinflation");
      const identified=s=>groups.findIndex(([term])=>new RegExp('\\b'+term+'\\b').test(clean(s)));
      const spellings=groups.map(group=>group.map(text=>[text,G.aiFix(text)]));
      const mismatches=[];let cases=0;
      for(const revision of [35,4,5,6])for(const q of G.bankFor(revision)){
        if(revision===6 && q.id===262){
          for(const [text,fixed] of spellings[0]){
            const award=G.match(text,q)||G.match(fixed,q);
            if(award?.a.name!=='Reducing asymmetric information'||award.a.tier!==2)throw Error('Wrong award for '+text);
          }
        }
        for(const [i,group] of spellings.entries())for(const [text,fixed] of group){
          cases++;
          const hit=G.match(text,q)||G.match(fixed,q), dest=hit&&!hit.want?identified(hit.a.name):-1;
          if(dest>=0&&dest!==i)mismatches.push({revision,id:q.id,text,answer:hit.a.name});
        }
      }
      return {cases,mismatches};
    });
    assert.deepEqual(audit.mismatches,[]);
    console.log(audit.cases+' checks across all four bank revisions');
    await page.locator('#introOk').click();
    await page.locator('#hHow').click();
    assert.equal(await page.locator('#introPrices [data-tier]').count(),5);
    await page.locator('#introPrices [data-tier="1"]').click();
    assert.match(await page.locator('#tierRarity').innerText(),/most obvious answers/);
    await page.locator('#tierDialog button').click();
    await page.locator('#introOk').click();
    await page.locator('#practiceBtn').click();
    const daily=await page.evaluate(()=>JSON.stringify(__G.store.daily));
    const firstPrompt=await page.locator('#pQ').innerText();
    const firstAnswer=await page.evaluate(()=>__G.S.list[0].ans[0].name);
    await page.locator('#inp').fill(firstAnswer);
    await page.locator('#inp').press('Enter');
    await page.locator('#reveal .tname[data-tier]').click();
    assert.ok(await page.locator('#tierDialog').isVisible());
    await page.locator('#tierDialog button').click();
    const life=await page.evaluate(()=>__G.store.life);
    await page.reload();
    await page.getByRole('button',{name:'Resume practice round'}).click();
    assert.equal(await page.locator('#pQ').innerText(),firstPrompt);
    assert.equal(await page.evaluate(()=>__G.store.life),life);
    await page.locator('#next').click();
    const prompt=await page.locator('#pQ').innerText();
    await page.locator('#inp').fill('unfinished draft');
    await page.locator('#practiceExit').click();
    await page.locator('#leaveStay').click();
    await page.locator('#logoHome').click();
    await page.locator('#leaveHome').click();
    await page.getByRole('button',{name:'Resume practice round'}).click();
    assert.equal(await page.locator('#pQ').innerText(),prompt);
    assert.equal(await page.locator('#inp').inputValue(),'unfinished draft');
    await page.goBack();
    await page.getByRole('button',{name:'Resume practice round'}).click();
    assert.equal(await page.locator('#pQ').innerText(),prompt);
    await page.reload();
    await page.getByRole('button',{name:'Resume practice round'}).click();
    assert.equal(await page.locator('#inp').inputValue(),'unfinished draft');
    for(let i=1;i<7;i++){await page.locator('#pass').click();await page.locator('#next').click();}
    assert.equal(await page.evaluate(()=>JSON.stringify(__G.store.daily)),daily);
    assert.equal(await page.evaluate(()=>__G.store.history.length),1);
    assert.equal(await page.evaluate(()=>__G.store.practice),undefined);
    assert.deepEqual(game.errors.filter(x=>!x.startsWith('console:')),[]);
    console.log('Price List and practice exit, Back, reload, resume and completion passed');
  }finally{await game.close();}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(closeAll);
