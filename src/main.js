(function(){
  const scenes=[];
  document.querySelectorAll('[data-scene]').forEach(el=>{
    const d=SCENES[el.dataset.scene];
    if(d)scenes.push(new Scene(d,el,{lesson:true}));
  });
  const pc=document.getElementById('presscheck');
  if(pc)initPressCheck(pc);
  const at=document.getElementById('arctry');
  if(at)initArcTry(at);
  const sc=document.getElementById('stepcount');
  if(sc)initStepCount(sc);
  const pv=document.getElementById('pivotdrag');
  if(pv)initPivotDrag(pv);
  const ln=document.getElementById('lanestep');
  if(ln)initLaneStep(ln);
  const ft=document.getElementById('fttiming');
  if(ft)initFtTiming(ft);
  const q=document.getElementById('quiz');
  if(q)initQuiz(q);

  const pages={};
  document.querySelectorAll('.page').forEach(el=>{pages[el.dataset.page]=el;});
  const navLinks=[...document.querySelectorAll('.topnav a[data-nav]')];
  const pageTops={top:'home','part-moving':'moving','part-fouls':'fouls','part-ft':'ft',league:'league',basics:'basics','quiz-top':'quiz'};
  let current=null;
  function showPage(name){
    if(current===name)return false;
    for(const k in pages)pages[k].hidden=k!==name;
    navLinks.forEach(a=>{
      if(a.dataset.nav===name){
        a.setAttribute('aria-current','page');
        const w=a.parentElement;
        w.scrollLeft=a.offsetLeft-(w.clientWidth-a.offsetWidth)/2;
      }else a.removeAttribute('aria-current');
    });
    current=name;
    return true;
  }
  function go(id,push){
    if(!id)id='top';
    if(id==='parents'){
      const note=document.getElementById('parents');
      showPage('home');
      if(note){note.open=true;note.scrollIntoView({block:'start'});}
      if(push&&location.hash!=='#parents')history.pushState(null,'','#parents');
      return;
    }
    let name=pageTops[id],target=null;
    if(!name){
      target=document.getElementById(id);
      const pg=target&&target.closest('.page');
      if(!pg)return;
      name=pg.dataset.page;
    }
    const changed=showPage(name);
    if(push&&('#'+id)!==location.hash)history.pushState(null,'','#'+id);
    if(target){
      target.scrollIntoView({block:'start',behavior:changed?'instant':'smooth'});
    }else{
      window.scrollTo({top:0,behavior:'instant'});
    }
    if(changed){
      const h=pages[name].querySelector('h1,h2');
      if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}
    }
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;
    const id=a.getAttribute('href').slice(1);
    e.preventDefault();
    go(id,true);
  });
  window.addEventListener('popstate',()=>go(location.hash.slice(1),false));
  document.querySelectorAll('.js-up').forEach(el=>el.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'})));
  go(location.hash.slice(1),false);

  document.querySelectorAll('.js-print').forEach(el=>el.addEventListener('click',()=>window.print()));
})();
