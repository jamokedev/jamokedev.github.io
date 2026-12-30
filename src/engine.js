const ARC={cx:250,cy:52.5,r:197.5,l:52.5,rt:447.5};
const C={floor:'#F3E2BD',paint:'#CFE3F5',line:'#1B2A41',off:'#0077C0',def:'#16202E',ok:'#17703A',bad:'#C62828',warn:'#B35C00',ink:'#0B1B33',gold:'#FFC72C'};
const rad=d=>d*Math.PI/180;
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const f1=n=>(Math.round(n*10)/10).toString();

function insideArc(x,y,pad){
  if(y<=ARC.cy)return x-pad>=ARC.l&&x+pad<=ARC.rt;
  return Math.hypot(x-ARC.cx,y-ARC.cy)+pad<=ARC.r;
}

function courtMarkup(){
  const L=C.line;
  return `<rect width="500" height="640" fill="${C.floor}"/>`+
  `<rect x="190" y="0" width="120" height="190" fill="${C.paint}" stroke="${L}" stroke-width="3"/>`+
  `<path d="M190 190A60 60 0 0 0 310 190" fill="none" stroke="${L}" stroke-width="3"/>`+
  `<path d="M190 190A60 60 0 0 1 310 190" fill="none" stroke="${L}" stroke-width="3" stroke-dasharray="8 7"/>`+
  `<path d="M${ARC.l} 0V${ARC.cy}A${ARC.r} ${ARC.r} 0 0 0 ${ARC.rt} ${ARC.cy}V0" fill="none" stroke="${L}" stroke-width="3.5"/>`+
  `<rect x="178" y="70" width="12" height="10" fill="${L}"/><rect x="310" y="70" width="12" height="10" fill="${L}"/>`+
  `<path d="M180 110h10M180 140h10M180 170h10M310 110h10M310 140h10M310 170h10" stroke="${L}" stroke-width="2.5"/>`+
  `<line x1="220" y1="40" x2="280" y2="40" stroke="#5A5A5A" stroke-width="5"/>`+
  `<line x1="250" y1="40" x2="250" y2="44" stroke="#E4572E" stroke-width="3"/>`+
  `<circle cx="250" cy="52.5" r="9" fill="none" stroke="#E4572E" stroke-width="3.5"/>`+
  `<line x1="0" y1="470" x2="500" y2="470" stroke="${L}" stroke-width="4"/>`+
  `<circle cx="250" cy="470" r="60" fill="none" stroke="${L}" stroke-width="3"/>`+
  `<text x="12" y="461" font-size="13" font-weight="800" fill="${L}" opacity=".75">HALF-COURT LINE</text>`+
  `<rect x="2" y="2" width="496" height="636" fill="none" stroke="${L}" stroke-width="4"/>`;
}
function fullCourtMarkup(){
  const L=C.line,H=940,half=470;
  const hoop=(boardY,neckY,rimY)=>
    `<line x1="220" y1="${boardY}" x2="280" y2="${boardY}" stroke="#5A5A5A" stroke-width="5"/>`+
    `<line x1="250" y1="${boardY}" x2="250" y2="${neckY}" stroke="#E4572E" stroke-width="3"/>`+
    `<circle cx="250" cy="${rimY}" r="9" fill="none" stroke="#E4572E" stroke-width="3.5"/>`;
  return `<rect width="500" height="${H}" fill="${C.floor}"/>`+
  `<rect x="190" y="0" width="120" height="190" fill="${C.paint}" stroke="${L}" stroke-width="3"/>`+
  `<path d="M190 190A60 60 0 0 0 310 190" fill="none" stroke="${L}" stroke-width="3"/>`+
  `<path d="M190 190A60 60 0 0 1 310 190" fill="none" stroke="${L}" stroke-width="3" stroke-dasharray="8 7"/>`+
  `<path d="M${ARC.l} 0V${ARC.cy}A${ARC.r} ${ARC.r} 0 0 0 ${ARC.rt} ${ARC.cy}V0" fill="none" stroke="${L}" stroke-width="3.5"/>`+
  `<rect x="178" y="70" width="12" height="10" fill="${L}"/><rect x="310" y="70" width="12" height="10" fill="${L}"/>`+
  `<path d="M180 110h10M180 140h10M180 170h10M310 110h10M310 140h10M310 170h10" stroke="${L}" stroke-width="2.5"/>`+
  hoop(40,44,52.5)+
  `<rect x="190" y="${H-190}" width="120" height="190" fill="${C.paint}" stroke="${L}" stroke-width="3"/>`+
  `<path d="M190 ${H-190}A60 60 0 0 1 310 ${H-190}" fill="none" stroke="${L}" stroke-width="3"/>`+
  `<path d="M190 ${H-190}A60 60 0 0 0 310 ${H-190}" fill="none" stroke="${L}" stroke-width="3" stroke-dasharray="8 7"/>`+
  `<path d="M${ARC.l} ${H}V${H-ARC.cy}A${ARC.r} ${ARC.r} 0 0 1 ${ARC.rt} ${H-ARC.cy}V${H}" fill="none" stroke="${L}" stroke-width="3.5"/>`+
  `<rect x="178" y="${H-80}" width="12" height="10" fill="${L}"/><rect x="310" y="${H-80}" width="12" height="10" fill="${L}"/>`+
  `<path d="M180 ${H-110}h10M180 ${H-140}h10M180 ${H-170}h10M310 ${H-110}h10M310 ${H-140}h10M310 ${H-170}h10" stroke="${L}" stroke-width="2.5"/>`+
  hoop(H-40,H-44,H-52.5)+
  `<line x1="0" y1="${half}" x2="500" y2="${half}" stroke="${L}" stroke-width="4"/>`+
  `<circle cx="250" cy="${half}" r="60" fill="none" stroke="${L}" stroke-width="3"/>`+
  `<text x="12" y="${half-9}" font-size="13" font-weight="800" fill="${L}" opacity=".75">HALF-COURT LINE</text>`+
  `<text x="250" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="${L}" opacity=".75">BASKET THE DEFENSE PROTECTS</text>`+
  `<text x="250" y="${H-12}" text-anchor="middle" font-size="13" font-weight="800" fill="${L}" opacity=".75">OFFENSE BASELINE</text>`+
  `<rect x="2" y="2" width="496" height="${H-4}" fill="none" stroke="${L}" stroke-width="4"/>`;
}
const COURT=courtMarkup();
const FULLCOURT=fullCourtMarkup();
const PLAIN=`<rect width="500" height="640" fill="${C.floor}"/>`;

function at(k,t){
  if(t<=k[0][0])return k[0].slice(1);
  for(let i=1;i<k.length;i++){
    if(t<=k[i][0]){
      const a=k[i-1],b=k[i],d=b[0]-a[0],f=d>0?(t-a[0])/d:1,r=[];
      for(let j=1;j<Math.max(a.length,b.length);j++){const av=a[j]??0,bv=b[j]??av;r.push(av+(bv-av)*f);}
      return r;
    }
  }
  return k[k.length-1].slice(1);
}

function lines(s,x,y,size,extra){
  const parts=String(s).split('\n');
  return parts.map((p,i)=>`<tspan x="${f1(x)}" dy="${i?size*1.15:0}">${esc(p)}</tspan>`).join('');
}

function drawItem(it,t){
  switch(it.k){
    case 'pl':{
      const [x,y]=at(it.p,t),rr=it.r||16,fill=it.s==='o'?C.off:C.def;
      let g=`<g transform="translate(${f1(x)} ${f1(y)})">`;
      if(it.ring&&t>=it.ring[0]&&(it.ring[2]===undefined||t<=it.ring[2]))g+=`<circle r="${rr+9}" fill="none" stroke="${it.ring[1]}" stroke-width="4.5"/>`;
      g+=`<circle r="${rr}" fill="${fill}" stroke="${it.s==='o'?'#fff':'#C4CED4'}" stroke-width="2.5"${it.alpha?` opacity="${it.alpha}"`:''}/>`;
      if(it.n!=='')g+=`<text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${esc(it.n)}</text>`;
      return g+'</g>';
    }
    case 'fig':return drawFig(it,t);
    case 'ball':{
      const [x,y]=it.f?it.f(t):at(it.p,t),R=(it.r||8)/8;
      let s=1,rip='';
      const b=(it.bounce||[]).find(w=>t>=w[0]&&t<=w[1]);
      if(b){const ph=Math.abs(Math.sin(t*Math.PI*3.2));s=1+0.55*ph;rip=`<circle r="${f1(9+13*(1-ph))}" fill="none" stroke="#7a3e00" stroke-opacity="${(0.5*(1-ph)).toFixed(2)}" stroke-width="2"/>`;}
      return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(s*R).toFixed(2)})">${rip}<circle r="8" fill="#F28C28" stroke="#7a3e00" stroke-width="1.8"/><path d="M-8 0H8M0-8V8" stroke="#7a3e00" stroke-width="1.2" fill="none"/></g>`;
    }
    case 'ft':{
      const [x,y,r]=at(it.p,t),f=it.c==='pivot'?C.gold:it.c==='bad'?C.bad:C.off;
      return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r||0)})"><ellipse rx="7.5" ry="13.5" fill="${f}" stroke="#fff" stroke-width="2.5"/><path d="M-3.5 -5H3.5M-3.5 0H3.5M-3.5 5H3.5" stroke="${it.c==='pivot'?C.ink:'#fff'}" stroke-width="1.6" opacity=".85"/></g>`;
    }
    case 'tx':{
      let s=it.s,col=it.c||C.ink;
      if(typeof s!=='string'){
        let cur=null;
        for(const e of s)if(t>=e[0])cur=e;
        if(!cur||!cur[1])return '';
        s=cur[1];col=cur[2]||it.c||C.ink;
      }
      const [x,y]=it.p?at(it.p,t):[it.x,it.y],z=it.z||19;
      return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${it.a||'middle'}" font-size="${z}" font-weight="800" fill="${col}" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${lines(s,x,y,z)}</text>`;
    }
    case 'bu':{
      const c=it.c||C.bad,z=it.z||17,rows=String(it.s).split('\n'),w=Math.max(...rows.map(r=>r.length))*z*0.62+30,h=rows.length*z*1.2+16;
      return `<g transform="translate(${f1(it.x)} ${f1(it.y)}) rotate(-4)"><rect x="${f1(-w/2)}" y="${f1(-h/2)}" width="${f1(w)}" height="${f1(h)}" rx="12" fill="${c}" stroke="#fff" stroke-width="3"/><text text-anchor="middle" font-size="${z}" font-weight="900" fill="#fff" y="${f1(-h/2+z+4)}">${lines(it.s,0,0,z)}</text></g>`;
    }
    case 'raw':return typeof it.svg==='function'?it.svg(t):it.svg;
  }
  return '';
}

function sceneLabel(d,quiz){
  if(quiz)return d.altq||d.alt||'A basketball play. Watch it, then make the call.';
  return d.alt||'';
}

class Scene{
  constructor(d,host,o){
    o=o||{};
    this.d=d;this.quiz=!!o.quiz;this.lesson=!!o.lesson;this.rev=false;this.called=false;
    this.dur=d.dur||0;this.t=0;this.raf=0;this.playing=false;this.lastCap='';
    const v=d.view||[0,0,500,380],moving=this.dur>0;
    const call=this.lesson?this.callMarkup():'';
    host.classList.add('scene-card');
    host.innerHTML=`<div class="verdict"></div>`+
      `<svg viewBox="${v.join(' ')}" role="img" aria-label="${esc(sceneLabel(d,this.quiz||this.lesson))}" focusable="false">${d.bg||(d.plain?PLAIN:COURT)}<g class="dyn"></g></svg>`+
      (moving?`<div class="ctl"><button type="button" class="play">▶ Play</button><input class="scrub" type="range" min="0" max="${Math.round(this.dur*100)}" value="0" aria-label="Move through the animation"></div>`:'')+
      call+
      `<p class="cap" aria-live="polite"></p>`;
    this.host=host;
    this.dyn=host.querySelector('.dyn');
    this.vd=host.querySelector('.verdict');
    this.cap=host.querySelector('.cap');
    this.btn=host.querySelector('.play');
    this.scrub=host.querySelector('.scrub');
    this.callBox=host.querySelector('.callit');
    if(this.btn){
      this.btn.addEventListener('click',()=>this.play());
      this.scrub.addEventListener('input',()=>{this.pause();this.t=this.scrub.value/100;this.draw();});
    }
    if(this.callBox){
      this.callBox.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>this.makeCall(b.dataset.call)));
    }
    this.draw();
  }
  callMarkup(){
    const v=this.d.verdict,kind=v?v[0]:'info';
    if(kind==='info'){
      return `<div class="callit"><p>Look at the picture. Then tap to see the note.</p><div class="call-btns"><button type="button" class="btn dark small" data-call="show">Show the note</button></div></div>`;
    }
    const foul=kind==='foul';
    return `<div class="callit"><p>What's the call?</p><div class="call-btns">`+
      `<button type="button" class="btn dark small" data-call="ok">${foul?'No foul':'OK'}</button>`+
      `<button type="button" class="btn dark small" data-call="bad">${foul?'Foul':'Not OK'}</button>`+
      `</div></div>`;
  }
  setCap(text){
    if(this.lastCap===text)return;
    this.lastCap=text;
    this.cap.textContent=text;
  }
  draw(){
    const t=this.t,out=[];
    for(const it of this.d.items){
      if(it.rev&&!this.rev)continue;
      const v=it.vis||[0,1e9];
      if(t<v[0]||t>v[1])continue;
      out.push(drawItem(it,t));
    }
    this.dyn.innerHTML=out.join('');
    if(this.scrub)this.scrub.value=Math.round(t*100);
    if(this.rev){
      const v=this.d.verdict;
      this.vd.className='verdict '+(v?v[0]:'info');
      this.vd.textContent=v?v[1]:'';
      this.vd.style.display=v?'':'none';
      let c='';
      for(const e of this.d.caps||[])if(t>=e[0])c=e[1];
      this.setCap(c);
    }else{
      this.vd.className='verdict q';
      this.vd.textContent=this.lesson?'👀 Watch, then make the call.':'👀 What\'s the call?';
      this.vd.style.display='';
      this.setCap(this.dur?'Press Play to watch what happens.':'Look closely at the picture.');
    }
    if(this.btn&&!this.playing)this.btn.textContent=t>=this.dur-0.02?'↻ Replay':'▶ Play';
  }
  play(thenReveal){
    if(this.playing){this.pause();return;}
    if(this.t>=this.dur-0.02)this.t=0;
    this.playing=true;
    if(thenReveal)this.afterPlay=thenReveal;
    if(this.btn)this.btn.textContent='⏸ Pause';
    let last=null;
    const step=ts=>{
      if(!this.playing)return;
      if(last===null)last=ts;
      this.t=Math.min(this.dur,this.t+(ts-last)/1000*(this.d.rate||1));last=ts;
      this.draw();
      if(this.t>=this.dur){
        const done=this.afterPlay;this.afterPlay=null;
        this.pause();
        if(done)done();
        return;
      }
      this.raf=requestAnimationFrame(step);
    };
    this.raf=requestAnimationFrame(step);
  }
  pause(){
    this.playing=false;cancelAnimationFrame(this.raf);
    if(this.btn)this.btn.textContent=this.t>=this.dur-0.02?'↻ Replay':'▶ Play';
  }
  makeCall(){
    if(this.called)return;
    this.called=true;
    this.pause();
    this.rev=true;
    this.draw();
    const svg=this.host.querySelector('svg');
    if(svg&&this.d.alt)svg.setAttribute('aria-label',this.d.alt);
    if(this.callBox)this.callBox.hidden=true;
  }
  reveal(){
    this.rev=true;this.pause();this.t=this.dur;this.draw();
    const svg=this.host.querySelector('svg');
    if(svg&&this.d.alt)svg.setAttribute('aria-label',this.d.alt);
    if(this.callBox)this.callBox.hidden=true;
  }
  restart(){if(this.dur){this.t=0;this.playing=false;this.play();}}
}
