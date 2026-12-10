// Verification runs in the background. Opening the board, comparing and joining are separate user actions.
function setupDailyBoard(getDaily) {
  const el=id=>document.getElementById(id);
  const dialog=el('dailyBoard'), content=el('boardContent'), status=el('boardStatus');
  const endpoint='https://giffen-leaderboard.giffen-game.workers.dev/';
  const nameKey='giffen-board-name';
  let serial=0, view, inviting=false;
  function stored(key){try{return localStorage.getItem(key)}catch{return null}}
  const runKey='giffen-board-run-v1';
  let pending=Promise.resolve();
  function run(){
    try{return JSON.parse(stored(runKey))}catch{return null}
  }
  function saveRun(r){localStorage.setItem(runKey,JSON.stringify(r));}
  async function sendSeal(r,slot,proof){
    const response=await fetch(endpoint+'seal',{method:'POST',credentials:'omit',cache:'no-store',
      headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(6000),
      body:JSON.stringify({date:r.date,secret:r.secret,slot,proof})});
    if(!response.ok)throw Error('Daily verification unavailable.');
  }
  function begin(date){
    if(!el('boardOpt').checked || !crypto.subtle)return;
    try {
      if(run()?.date===date)return;
      const r={date,secret:crypto.randomUUID(),salt:crypto.randomUUID(),through:-1};
      saveRun(r);queue(date,[]);
    }catch{/* Storage or verification may be unavailable. Play continues locally. */}
  }
  function queue(date,record){
    pending=pending.then(async()=>{
      const r=run();if(!r || r.date!==date || r.through>=record.length)return;
      // An offline game cannot be enrolled retroactively after all seven answers are known.
      if(r.through<0 && record.length===7)return;
      if(r.through<0){await sendSeal(r,0,null);r.through=0;if(run()?.date===date)saveRun(r);}
      for(let i=r.through;i<record.length;i++){
        const item=record[i];
        const bytes=new TextEncoder().encode(JSON.stringify([r.salt,date,i,item.id,item.answer,item.tier,item.newAnswer]));
        const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
        await sendSeal(r,i+1,hash);r.through=i+1;if(run()?.date===date)saveRun(r);
      }
    }).catch(()=>{});
    return pending;
  }
  function element(tag,text,cls){
    const node=document.createElement(tag); if(text!=null)node.textContent=text;
    if(cls)node.className=cls; return node;
  }
  function button(label,cls,action){
    const node=element('button',label,cls);node.type='button';node.onclick=action;return node;
  }
  async function request(action,data,onSuccess){
    const ticket=++serial;
    status.textContent='Loading…';
    try {
      if(view.date!==getDaily().date)throw Error('A new Daily has opened. Close and reopen the board.');
      if(action!=='list') {
        await queue(view.date,view.record);
        if(ticket!==serial || !dialog.open)return;
        if(run()?.through!==7 || run()?.date!==view.date)throw Error('Only Dailies verified during play can unlock comparisons or enter the board.');
      }
      const r=run();
      const res=await fetch(endpoint+action,{method:'POST',credentials:'omit',cache:'no-store',
        signal:AbortSignal.timeout(9000),headers:{'Content-Type':'application/json'},
        body:JSON.stringify({date:view.date,secret:r?.date===view.date?r.secret:null,salt:action==='list'?undefined:r?.salt,...data})});
      const value=await res.json();
      if(!res.ok)throw Error(value.error||'The board is unavailable.');
      if(ticket!==serial || !dialog.open)return;
      if(view.date!==getDaily().date)throw Error('A new Daily has opened. Close and reopen the board.');
      status.textContent='';onSuccess(value);
    }catch(e){
      if(ticket!==serial || !dialog.open)return;
      status.textContent=e instanceof TypeError || e.name==='TimeoutError' || e instanceof SyntaxError ?
        'The leaderboard is offline. Your Daily is saved on this device.' : e.message;
    }
  }
  function compare(player){
    const area=el('boardCompare');
    const top=area.getBoundingClientRect().top;
    area.replaceChildren(); // Remove the previously selected player's answers while loading.
    for(const node of content.querySelectorAll('[data-player]'))node.setAttribute('aria-pressed',String(node.dataset.player===String(player.id)));
    request('compare',{player:player.id,record:view.record,score:view.score},result=>{
      const heading=element('h3','You vs '+result.player.name);
      area.append(heading,element('p',view.score+' pts vs '+result.player.score+' pts','board-totals'));
      view.prompts.forEach((prompt,i)=>{
        const row=element('section',null,'board-prompt');
        row.append(element('h4',prompt));
        for(const [label,answer] of [['You',view.own[i]],[result.player.name,result.answers[i]]]){
          const cell=element('div',null,'board-answer');
          const meter=element('i',null,'trade-meter');
          meter.setAttribute('aria-hidden','true');
          meter.style.setProperty('--paid',100*answer.points/Math.max(1,view.own[i].points,result.answers[i].points)+'%');
          cell.append(element('small',label),element('span',answer.name||'No accepted answer'),element('b',answer.points+' pts'),meter);row.append(cell);
        }
        area.append(row);
      });
      if(top<0)area.scrollIntoView({block:'start'});
    });
  }
  function joinForm(invitation=false){
    const form=element('form',null,'board-form'),label=element('label','Nickname'),input=element('input');
    input.id='boardNickname';label.htmlFor=input.id;input.maxLength=18;input.minLength=2;input.required=true;
    input.pattern='[A-Za-z0-9][A-Za-z0-9 _\\-]{1,17}';input.autocomplete='off';input.value=stored(nameKey)||'';
    const submit=element('button','Add my score','btn small');submit.type='submit';
    form.append(label,input,submit,element('p','Your nickname and score will be public. If you reach the top three, Daily finishers can see your accepted answers.','dim'));
    if(invitation){
      form.classList.add('board-invite-form');
      const actions=element('div',null,'row');
      actions.append(submit,button('Not now','link',()=>dialog.close()));
      form.append(actions);
    }
    form.onsubmit=async event=>{
      event.preventDefault();const name=input.value.trim();
      if(submit.disabled)return;
      submit.disabled=true;
      await request('join',{name,score:view.score,record:view.record},value=>{
        try{localStorage.setItem(nameKey,value.mine.name)}catch{}
        el('boardTitle').textContent='Today’s leaderboard';
        render(value);status.textContent='Your score is on the board.';
      });
      submit.disabled=false;
    };return form;
  }
  function render(value){
    content.replaceChildren();
    if(value.count===0)content.append(element('p','No scores posted yet.'));
    // Pixel podium: rows stay in rank order for screen readers and tests; CSS puts 1st in the middle, raised.
    const podium=element('div',null,'podium');
    value.leaders.forEach((player,place)=>{
      const label=player.name;
      const eligible=view.record && run()?.date===view.date;
      const row=eligible?button(label,'board-player',()=>compare(player)):element('p',label,'board-player');
      const medal=element('span',null,'medal'),step=element('span',String(player.rank),'podium-step');
      medal.setAttribute('aria-hidden','true');step.setAttribute('aria-hidden','true');
      row.replaceChildren(medal,element('span','#'+player.rank,'podium-rank sr'),element('strong',player.name),element('b',player.score+' pts'),step);
      row.dataset.rank=Math.min(3,player.rank);row.dataset.place=place+1;
      if(eligible){row.dataset.player=player.id;row.setAttribute('aria-pressed','false');}
      podium.append(row);
    });
    if(value.leaders.length)content.append(podium);
    if(view.record && run()?.date!==view.date){content.append(element('p','This Daily was played without leaderboard verification. You can enter with your next Daily.','dim'));return;}
    if(!view.record){content.append(element('p','Finish today’s Daily to compare answers.','dim'));return;}
    if(value.leaders.length)content.append(element('p','Select a player to compare answers for all seven prompts. Your Daily result is sent for verification.','dim'));
    if(value.mine)content.append(element('p','You · #'+value.mine.rank+' of '+value.count+' · '+value.mine.score+' pts','board-totals'));
    else content.append(joinForm());
    const area=element('section');area.id='boardCompare';area.setAttribute('aria-live','polite');content.append(area);
  }
  function invite(date){
    const daily=getDaily();
    if(dialog.open||daily.date!==date||!daily.record||run()?.date!==date)return;
    view=daily;inviting=true;
    el('boardTitle').textContent='Add your score to today’s leaderboard?';
    el('boardDate').textContent=date+' · London';
    content.replaceChildren(element('p',daily.score+' pts','board-invite-score'),joinForm(true));
    status.textContent='';
    dialog.showModal();
  }
  function open(){
    inviting=false;el('boardTitle').textContent='Today’s leaderboard';
    view=getDaily();content.replaceChildren();el('boardDate').textContent=view.date+' · London';
    dialog.showModal();
    content.append(button('Refresh board','link',()=>request('list',{},render)));
    request('list',{},render);
  }
  el('homeBoard').onclick=open;el('endBoard').onclick=open;el('boardClose').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{serial++;if(inviting){inviting=false;el('endBoard').focus({preventScroll:true});}});
  return {begin,queue,invite};
}
