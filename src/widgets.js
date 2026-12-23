function initPressCheck(root){
  const btns=[...root.querySelectorAll('[data-time]')],slider=root.querySelector('input'),lead=root.querySelector('.lead'),res=root.querySelector('.result');
  let late=false;
  function update(){
    const v=+slider.value;
    lead.textContent=v===0?'The game is tied':v>0?`We are ahead by ${v}`:`We are behind by ${-v}`;
    slider.setAttribute('aria-valuetext',lead.textContent);
    let cls,msg;
    if(!late){cls='bad';msg='❌ No press. There is more than 4 minutes left, so play half-court defense.';}
    else if(v>=10){cls='bad';msg=`❌ No press. We are ahead by ${v}. When you lead by 10 or more, you can't press, even in the last 4 minutes.`;}
    else if(v>0){cls='ok';msg=`✅ You may press! It's the last 4 minutes and we lead by only ${v} (less than 10).`;}
    else if(v===0){cls='ok';msg='✅ You may press! It\'s the last 4 minutes and the game is tied.';}
    else{cls='ok';msg=`✅ You may press! It's the last 4 minutes and we are behind by ${-v}.`;}
    res.className='result '+cls;res.textContent=msg;
  }
  btns.forEach(b=>b.addEventListener('click',()=>{late=b.dataset.time==='late';btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));update();}));
  slider.addEventListener('input',update);
  update();
}

function initArcTry(root){
  const OFF=[{n:'1',x:250,y:312},{n:'2',x:95,y:215},{n:'3',x:405,y:215},{n:'4',x:30,y:40},{n:'5',x:250,y:112}];
  const START=[{n:1,x:250,y:272},{n:2,x:145,y:180},{n:3,x:372,y:256},{n:4,x:85,y:65},{n:5,x:250,y:152}];
  let defs=START.map(d=>({...d})),air=false,started=new Set();
  root.innerHTML=`<svg class="arc-svg" viewBox="0 0 500 350" role="group" aria-label="Half court with five defenders you can move"><g class="bg">${COURT}</g><g class="offs"></g><g class="ballg"></g><g class="defs"></g></svg>`+
    `<div class="result info" aria-live="polite"></div>`+
    `<div class="arc-btns"><button type="button" class="btn dark small" data-act="pass">🏀 Throw a pass</button><button type="button" class="btn dark small" data-act="reset">↺ Reset</button></div>`;
  const svg=root.querySelector('svg'),offs=root.querySelector('.offs'),ballg=root.querySelector('.ballg'),dg=root.querySelector('.defs'),res=root.querySelector('.result'),passBtn=root.querySelector('[data-act=pass]');
  offs.innerHTML=OFF.map(o=>`<g transform="translate(${o.x} ${o.y})"><circle r="16" fill="${C.off}" stroke="#fff" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${o.n}</text></g>`).join('');
  const els=defs.map(d=>{
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');
    g.setAttribute('class','drag');g.setAttribute('tabindex','0');g.setAttribute('role','button');
    g.innerHTML=`<circle class="ring" r="25" fill="none" stroke-width="4.5" opacity="0"/><circle class="body" r="16" fill="${C.def}" stroke="#C4CED4" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" pointer-events="none">${d.n}</text>`;
    dg.appendChild(g);
    return g;
  });
  const inside=d=>insideArc(d.x,d.y,12);
  function update(){
    const outs=defs.filter(d=>!inside(d));
    const counted=air?outs.filter(d=>!started.has(d.n)):outs;
    defs.forEach((d,i)=>{
      const g=els[i],ring=g.querySelector('.ring'),isOut=!inside(d);
      g.setAttribute('transform',`translate(${f1(d.x)} ${f1(d.y)})`);
      let col='none';
      if(isOut){col=air&&started.has(d.n)?C.ok:counted.length>2?C.bad:'#E07B00';}
      ring.setAttribute('stroke',col);ring.setAttribute('opacity',isOut?'1':'0');
      g.setAttribute('aria-label',`Defender ${d.n}, ${isOut?'outside':'inside'} the 3-point line. Drag or use arrow keys to move.`);
    });
    ballg.innerHTML=air?`<path d="M250 312L95 215" stroke="${C.ink}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round" fill="none"/><g transform="translate(172 263)"><circle r="9" fill="#F28C28" stroke="#7a3e00" stroke-width="1.8"/><path d="M-9 0H9M0-9V9" stroke="#7a3e00" stroke-width="1.2"/></g><text x="250" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="${C.ink}" stroke="#fff" stroke-width="5" paint-order="stroke">🏀 Ball in the air!</text>`:`<g transform="translate(266 308)"><circle r="8" fill="#F28C28" stroke="#7a3e00" stroke-width="1.8"/><path d="M-8 0H8M0-8V8" stroke="#7a3e00" stroke-width="1.2"/></g>`;
    let cls,msg;
    if(air){
      if(counted.length>2){cls='bad';msg=`❌ ${counted.length} defenders are outside who did NOT start inside. Only 2 are allowed.`;}
      else{cls='ok';msg='🏀 Ball in the air! Defenders who started with both feet inside (green ring) may step out to steal the pass. Try it!';}
    }else{
      if(outs.length>2){cls='bad';msg=`❌ Too many! ${outs.length} defenders are outside the line. Only 2 are allowed. Drag one back inside.`;}
      else{cls='ok';msg=`✅ Legal! ${outs.length} defender${outs.length===1?' is':'s are'} outside the line (2 allowed). Drag a defender to test the rule.`;}
    }
    res.className='result '+cls;res.textContent=msg;
    passBtn.textContent=air?'🙌 Catch the pass':'🏀 Throw a pass';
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
    started=air?new Set(defs.filter(inside).map(d=>d.n)):new Set();
    update();
  });
  update();
}
