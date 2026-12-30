function initPressCheck(root){
  const btns=[...root.querySelectorAll('[data-time]')],slider=root.querySelector('input'),lead=root.querySelector('.lead'),res=root.querySelector('.result');
  let late=false;
  function update(){
    const v=+slider.value;
    lead.textContent=v===0?'The game is tied':v>0?`We are ahead by ${v}`:`We are behind by ${-v}`;
    slider.setAttribute('aria-valuetext',lead.textContent);
    let cls,msg;
    if(!late){cls='bad';msg='❌ No press. There is more than 4 minutes left, so play half-court defense.';}
    else if(v>=10){cls='bad';msg=`❌ No press. We are ahead by ${v}. Ahead by 10 or more: no press, even in the last 4 minutes.`;}
    else if(v>0){cls='ok';msg=`✅ You may press! It's the last 4 minutes and we lead by only ${v} (less than 10).`;}
    else if(v===0){cls='ok';msg='✅ You may press! It\'s the last 4 minutes and the game is tied.';}
    else{cls='ok';msg=`✅ You may press! It's the last 4 minutes and we are behind by ${-v}.`;}
    res.className='result '+cls;res.textContent=msg;
  }
  btns.forEach(b=>b.addEventListener('click',()=>{late=b.dataset.time==='late';btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));update();}));
  slider.addEventListener('input',update);
  update();

  const box=root.querySelector('#presschallenge');
  if(!box)return;
  const boards=[
    {t:'3 minutes left, up 10. Press?',ok:false,why:'No. Ahead by 10 or more: no press.'},
    {t:'3 minutes left, tied. Press?',ok:true,why:'Yes. Last 4 minutes, and a tie can press.'},
    {t:'3 minutes left, up 9. Press?',ok:true,why:'Yes. Ahead by less than 10, and it is the last 4 minutes.'},
    {t:'5 minutes left, down 6. Press?',ok:false,why:'No. There is more than 4 minutes left.'},
    {t:'2 minutes left, down 15. Press?',ok:true,why:'Yes. Losing, and it is the last 4 minutes.'}
  ];
  let i=0;
  const prompt=box.querySelector('.step-n'),out=box.querySelector('[data-challenge-result]');
  function showBoard(){prompt.textContent='Challenge: '+boards[i].t;out.className='result info';out.textContent='';}
  box.querySelectorAll('[data-press]').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.press==='next'){i=(i+1)%boards.length;showBoard();return;}
    const yes=b.dataset.press==='yes',right=yes===boards[i].ok;
    out.className='result '+(right?'ok':'bad');
    out.textContent=(right?'✅ ':'❌ ')+boards[i].why;
  }));
  showBoard();
}

function footPts(d){return [{x:d.x-8,y:d.y+13},{x:d.x+8,y:d.y+13}];}
function feetInside(d){return footPts(d).every(f=>insideArc(f.x,f.y,4));}

function initArcTry(root){
  const OFF=[{n:'1',x:250,y:312},{n:'2',x:95,y:215},{n:'3',x:405,y:215},{n:'4',x:30,y:40},{n:'5',x:250,y:112}];
  const START=[{n:1,x:250,y:272},{n:2,x:145,y:180},{n:3,x:372,y:256},{n:4,x:85,y:65},{n:5,x:250,y:152}];
  let defs=START.map(d=>({...d})),air=false,started=new Set();
  root.innerHTML=`<svg class="arc-svg" viewBox="0 0 500 350" role="group" aria-label="Half court with five defenders you can move"><g class="bg">${COURT}</g><g class="offs"></g><g class="ballg"></g><g class="defs"></g></svg>`+
    `<div class="result info" aria-live="polite"></div>`+
    `<div class="arc-btns"><button type="button" class="btn dark small" data-act="pass">🏀 Ball is up, steal it</button><button type="button" class="btn dark small" data-act="reset">↺ Reset</button></div>`;
  const svg=root.querySelector('svg'),offs=root.querySelector('.offs'),ballg=root.querySelector('.ballg'),dg=root.querySelector('.defs'),res=root.querySelector('.result'),passBtn=root.querySelector('[data-act=pass]');
  offs.innerHTML=OFF.map(o=>`<g transform="translate(${o.x} ${o.y})"><circle r="16" fill="${C.off}" stroke="#fff" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${o.n}</text></g>`).join('');
  const els=defs.map(d=>{
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');
    g.setAttribute('class','drag');g.setAttribute('tabindex','0');g.setAttribute('role','button');
    g.innerHTML=`<circle class="ring" r="25" fill="none" stroke-width="4.5" opacity="0"/><circle class="body" r="16" fill="${C.def}" stroke="#C4CED4" stroke-width="2.5"/><ellipse class="foot" cx="-8" cy="13" rx="4.5" ry="7" fill="${C.gold}" stroke="#fff" stroke-width="1.5"/><ellipse class="foot" cx="8" cy="13" rx="4.5" ry="7" fill="${C.gold}" stroke="#fff" stroke-width="1.5"/><text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" pointer-events="none">${d.n}</text>`;
    dg.appendChild(g);
    return g;
  });
  function update(){
    const outs=defs.filter(d=>!feetInside(d));
    const counted=air?outs.filter(d=>!started.has(d.n)):outs;
    defs.forEach((d,i)=>{
      const g=els[i],ring=g.querySelector('.ring'),isOut=!feetInside(d);
      g.setAttribute('transform',`translate(${f1(d.x)} ${f1(d.y)})`);
      let col='none';
      if(isOut){col=air&&started.has(d.n)?C.ok:counted.length>2?C.bad:'#B35C00';}
      ring.setAttribute('stroke',col);ring.setAttribute('opacity',isOut?'1':'0');
      g.setAttribute('aria-label',`Defender ${d.n}, ${isOut?'a foot is outside':'both feet inside'} the 3-point line. Drag or use arrow keys to move.`);
    });
    ballg.innerHTML=air?`<path d="M250 312L95 215" stroke="${C.ink}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round" fill="none"/><g transform="translate(172 263)"><circle r="9" fill="#F28C28" stroke="#7a3e00" stroke-width="1.8"/><path d="M-9 0H9M0-9V9" stroke="#7a3e00" stroke-width="1.2"/></g><text x="250" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="${C.ink}" stroke="#fff" stroke-width="5" paint-order="stroke">🏀 Ball in the air!</text>`:`<g transform="translate(266 308)"><circle r="8" fill="#F28C28" stroke="#7a3e00" stroke-width="1.8"/><path d="M-8 0H8M0-8V8" stroke="#7a3e00" stroke-width="1.2"/></g>`;
    let cls,msg;
    if(air){
      if(counted.length>2){cls='bad';msg=`❌ ${counted.length} defenders are outside who did NOT start inside. Only 2 are allowed.`;}
      else{cls='ok';msg='🏀 Ball is up! Defenders who started with both feet inside (green ring) may step out to steal it. After the play, get back inside.';}
    }else{
      if(outs.length>2){cls='bad';msg=`❌ Too many! ${outs.length} defenders have a foot outside the line. Only 2 are allowed. Drag one back inside.`;}
      else{cls='ok';msg=`✅ Legal! ${outs.length} defender${outs.length===1?' has':'s have'} a foot outside the line (2 allowed). A foot on the line counts as outside.`;}
    }
    res.className='result '+cls;res.textContent=msg;
    passBtn.textContent=air?'🙌 Catch the pass':'🏀 Ball is up, steal it';
  }
  function toSvg(e){
    const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
    const m=pt.matrixTransform(svg.getScreenCTM().inverse());
    return {x:Math.max(18,Math.min(482,m.x)),y:Math.max(18,Math.min(332,m.y))};
  }
  els.forEach((g,i)=>{
    let drag=false;
    g.addEventListener('pointerdown',e=>{drag=true;g.setPointerCapture(e.pointerId);e.preventDefault();});
    g.addEventListener('pointermove',e=>{if(!drag)return;const p=toSvg(e);defs[i].x=p.x;defs[i].y=p.y;update();});
    const end=()=>{drag=false;};
    g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
    g.addEventListener('keydown',e=>{
      const s={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];
      if(!s)return;e.preventDefault();
      defs[i].x=Math.max(18,Math.min(482,defs[i].x+s[0]));defs[i].y=Math.max(18,Math.min(332,defs[i].y+s[1]));update();
    });
  });
  root.querySelector('[data-act=reset]').addEventListener('click',()=>{defs=START.map(d=>({...d}));air=false;started=new Set();update();});
  passBtn.addEventListener('click',()=>{
    air=!air;
    started=air?new Set(defs.filter(feetInside).map(d=>d.n)):new Set();
    update();
  });
  update();
}

function initStepCount(root){
  let n=0;
  const label=root.querySelector('.step-n'),res=root.querySelector('.result');
  function show(){label.textContent='Steps: '+n;}
  root.querySelector('[data-act=step]').addEventListener('click',()=>{
    n++;show();
    if(n>=3){res.className='result bad';res.textContent='❌ 3 steps with the ball. That\'s traveling.';}
    else{res.className='result info';res.textContent='Keep going, or shoot or pass.';}
  });
  root.querySelector('[data-act=go]').addEventListener('click',()=>{
    if(n<=2){res.className='result ok';res.textContent='✅ Legal. Up to 2 steps, then shoot or pass.';}
    else{res.className='result bad';res.textContent='❌ You already took 3 steps. That\'s traveling.';}
  });
  root.querySelector('[data-act=reset]').addEventListener('click',()=>{n=0;show();res.className='result info';res.textContent='';});
  show();
}

function initPivotDrag(root){
  const host=root.querySelector('#pivotpad');
  const plant={x:120,y:110};
  let foot={x:120,y:110},spin=0;
  host.innerHTML=`<svg class="pivot-svg" viewBox="0 0 240 180" role="img" aria-label="A gold pivot foot on the floor. Drag it or use the arrow keys."><rect width="240" height="180" fill="#F3E2BD"/><circle cx="120" cy="110" r="16" fill="none" stroke="#1B2A41" stroke-width="2" stroke-dasharray="3 4"/><g class="goldfoot" tabindex="0" role="button" aria-label="Gold pivot foot. Drag or use arrow keys."><ellipse rx="10" ry="16" fill="#FFC72C" stroke="#0B1B33" stroke-width="2.5"/></g><ellipse class="other" cx="150" cy="110" rx="10" ry="16" fill="#0077C0" stroke="#fff" stroke-width="2.5"/></svg>`+
    `<div class="arc-btns"><button type="button" class="btn dark small" data-act="spin">Spin</button><button type="button" class="btn dark small" data-act="reset">Reset</button></div>`+
    `<div class="result info" aria-live="polite"></div>`;
  const svg=host.querySelector('svg'),g=host.querySelector('.goldfoot'),other=host.querySelector('.other'),res=host.querySelector('.result');
  function draw(){
    g.setAttribute('transform',`translate(${f1(foot.x)} ${f1(foot.y)})`);
    const a=spin*Math.PI/180;
    other.setAttribute('cx',f1(plant.x+30*Math.cos(a)));
    other.setAttribute('cy',f1(plant.y+30*Math.sin(a)));
    const moved=Math.hypot(foot.x-plant.x,foot.y-plant.y)>8;
    res.className='result '+(moved?'bad':'ok');
    res.textContent=moved?'❌ The pivot foot slid. That\'s traveling.':'✅ The gold foot stayed planted. You can spin.';
  }
  function toSvg(e){
    const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
    const m=pt.matrixTransform(svg.getScreenCTM().inverse());
    return {x:Math.max(16,Math.min(224,m.x)),y:Math.max(16,Math.min(164,m.y))};
  }
  let drag=false;
  g.addEventListener('pointerdown',e=>{drag=true;g.setPointerCapture(e.pointerId);e.preventDefault();});
  g.addEventListener('pointermove',e=>{if(!drag)return;foot=toSvg(e);draw();});
  const end=()=>{drag=false;};
  g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
  g.addEventListener('keydown',e=>{
    const s={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];
    if(!s)return;e.preventDefault();
    foot={x:Math.max(16,Math.min(224,foot.x+s[0])),y:Math.max(16,Math.min(164,foot.y+s[1]))};draw();
  });
  host.querySelector('[data-act=spin]').addEventListener('click',()=>{spin=(spin+40)%360;draw();});
  host.querySelector('[data-act=reset]').addEventListener('click',()=>{foot={x:120,y:110};spin=0;draw();});
  draw();
}

function initLaneStep(root){
  let n=0,timer=0,running=false;
  const label=root.querySelector('.step-n'),res=root.querySelector('.result');
  function stop(){running=false;clearInterval(timer);}
  function show(){label.textContent='Count: '+n;}
  root.querySelector('[data-act=start]').addEventListener('click',()=>{
    stop();n=0;running=true;show();
    res.className='result info';res.textContent='You are in the lane. Step out before 3.';
    timer=setInterval(()=>{
      n++;show();
      if(n>=3){stop();res.className='result bad';res.textContent='❌ 3 seconds in the lane. Turnover. Step out next time.';}
    },1000);
  });
  root.querySelector('[data-act=out]').addEventListener('click',()=>{
    if(!running&&n===0){res.className='result info';res.textContent='Start the count first.';return;}
    if(n>=3){res.className='result bad';res.textContent='❌ Too late. The count already hit 3.';return;}
    stop();res.className='result ok';res.textContent='✅ You stepped out in time. The count starts over.';
  });
  show();
}

function initFtTiming(root){
  let phase='ready',timer=0;
  const label=root.querySelector('.step-n'),res=root.querySelector('.result');
  function set(p,text){phase=p;label.textContent=text;}
  root.querySelector('[data-act=shoot]').addEventListener('click',()=>{
    clearTimeout(timer);
    set('air','Ball: in the air');
    res.className='result info';res.textContent='Stay on the block. Wait for the rim.';
    timer=setTimeout(()=>{set('rim','Ball: touched the rim');res.className='result info';res.textContent='Rim! Now they can move.';},1600);
  });
  root.querySelector('[data-act=move]').addEventListener('click',()=>{
    if(phase==='ready'){res.className='result info';res.textContent='Shoot the free throw first.';return;}
    if(phase==='air'){res.className='result bad';res.textContent='❌ Too early. Wait until the ball touches the rim.';return;}
    res.className='result ok';res.textContent='✅ Yes. Rim first, then go.';
  });
}
