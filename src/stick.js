const BG_HOOP=stageBg(true);
const BG_OPEN=stageBg(false);
const LABEL=(list,o)=>TX(0,0,list,Object.assign({x:210,y:34,z:19},o||{}));
const HOLD1=[32,82];
const HOLD2=[32,82];

function travelScene(legal){
  const ST=0.42,GP=0.06,S2=0.34,TG=ST*3+GP*2;
  const P=runPoses(0.85);
  const b=GB(1,92,P.C1,0);
  runSegs(b,P,5,ST,GP);
  const t1=TG+GP+S2,t2=t1+GP+S2,t3=t2+GP+S2;
  b.seg(GP,P.C2,2,null,'C2');
  b.seg(S2,P.L2,2,null,'L2');
  b.seg(GP,P.C1,1,null,'C1');
  b.seg(S2,P.L1,1,null,'L1');
  let tHold,tApex,dur;
  const arm=P.L1.slice(1,5);
  if(legal){
    const TAKE=[4,...arm,75,0,-18,-22],APEX=[0,...arm,70,0,-10,-60],LAND=[8,...arm,20,-10,-5,-25],REST=[4,...arm,6,0,-4,0];
    b.seg(GP,P.C2,2,null,'C2');
    const tTake=b.t+0.28;
    b.seg(0.28,TAKE,2,null,'TAKE');
    tApex=tTake+0.30;
    b.seg(0.30,APEX,0,{dx:14,l:28},'APEX');
    b.seg(0.30,LAND,0,{dx:12,l:0},'LAND');
    b.seg(0.50,REST,1,null,'REST');
    b.seg(1.60,REST,1,null,'END');
    tHold=tApex;
    dur=b.t-1.0;
  }else{
    const REST=[8,...arm,14,-6,-6,-12];
    b.seg(GP,P.C2,2,null,'C2');
    b.seg(S2,P.L2,2,null,'L2');
    b.seg(GP,P.C1,1,null,'C1');
    b.seg(0.40,REST,1,null,'REST');
    b.seg(1.60,REST,1,null,'END');
    dur=b.t-0.9;
  }
  const A1=legal?
    [[0,20,65],[TG,20,65],[TG+0.26,...HOLD1],[t2,60,110],[t2+0.34,150,170],[tApex,168,176],[tApex+0.30,60,100],[tApex+0.75,8,30],[99,8,30]]:
    [[0,20,65],[TG,20,65],[TG+0.26,...HOLD1],[t3+0.4,...HOLD1],[99,30,80]];
  const A2=legal?
    [[TG,-35,30],[TG+0.26,...HOLD2],[t2,55,105],[t2+0.34,140,165],[tApex,150,170],[tApex+0.30,70,110],[tApex+0.75,-5,10],[99,-5,10]]:
    [[TG,-35,30],[TG+0.26,...HOLD2],[t3+0.4,...HOLD2],[99,30,80]];
  const armsA=armAdj(A1,null,[[0,TG,TG/3]]);
  const F=FIG('o',b.keys,{adj:(t,v)=>{
    armsA(t,v);
    if(t>=TG){const a=at(A2,t);v[5]=a[0];v[6]=a[1];}
    return v;
  }});
  const drib=dribBall(F,[0,TG,TG/3]);
  const follow1=t=>{const h=handOf(F,t,0);return [h[0]+5,h[1]+BR+2];};
  const held=t=>heldAt(F,t);
  const pickup=blendBall(TG,0.26,follow1,held);
  let ball;
  if(legal){
    const fy=FL-BR-1,tf=tApex+0.74,td=tf+0.5;
    ball=seqBall([
      [TG,drib],[TG+0.26,pickup],[tApex,held],
      [tf,flyBall(tApex,tf,heldAt(F,tApex),RIM,44)],
      [td,dropBall(tf,td,RIM[0],RIM[1],fy)],
      [td+0.3,t=>{const s=(t-td)/0.3;return [RIM[0],fy-28*4*s*(1-s)];}],
      [999,()=>[RIM[0],fy]]
    ]);
  }else{
    ball=seqBall([[TG,drib],[TG+0.26,pickup],[999,held]]);
  }
  const mk=legal?
    [stepMark(F,t1,1,1),stepMark(F,t2,2,2)]:
    [stepMark(F,t1,1,1),stepMark(F,t2,2,2),stepMark(F,t3,1,3)];
  const base=[[0,'Dribbling',C.off],[TG,'Ball picked up. Dribble is over.',C.warn],[t1,'Step 1',C.ink],[t2,'Step 2',C.ink]];
  const label=LABEL(legal?[...base,[tApex-0.3,'Shoot!',C.ok]]:[...base,[t3,'Step 3',C.ink]]);
  const items=[F,BALLFN(ball),...mk,label];
  if(!legal)items.push(BU(290,120,'TRAVELING!',{vis:[t3,99],rev:true}));
  return {
    dur,view:[0,0,500,330],bg:BG_HOOP,
    verdict:legal?['ok','✅ LEGAL: 2 steps, then shoot']:['bad','❌ TRAVELING: 3 steps with the ball'],
    alt:legal?'Side view of a stick figure player. The player dribbles, picks up the ball, takes two steps, and shoots a layup.':'Side view of a stick figure player. The player dribbles, picks up the ball, then takes three steps while still holding it.',
    altq:legal?'Side view of a stick figure player. The player dribbles, then picks up the ball. Watch the feet.':'Side view of a stick figure player. The player dribbles, then picks up the ball. Watch the feet.',
    items,
    caps:legal?
      [[0,'Dribble up the court.'],[TG,'Pick up the ball. The dribble is over.'],[t1,'Step 1…'],[t2,'Step 2…'],[tApex-0.3,'…and shoot! Two steps, then shoot. Legal!']]:
      [[0,'Dribble up the court.'],[TG,'Pick up the ball. The dribble is over.'],[t1,'Step 1…'],[t2,'Step 2…'],[t3,'Step 3 with the ball. That\'s traveling! Turnover.']]
  };
}

const STANCE=(a2)=>[14,20,65,...(a2||[40,90]),26,2,-8,-24];

function dribbleScene(legal){
  const TG=1.84,P=TG/4,xA=legal?150:220;
  const bA=GB(1,xA,STANCE(),0);
  const tHold=legal?2.9:3.0;
  bA.seg(legal?4.8:4.6,STANCE(),1,null,'END');
  const A1=legal?
    [[0,20,65],[TG,20,65],[TG+0.26,...HOLD1],[tHold,...HOLD1],[tHold+0.3,86,90],[tHold+0.7,86,90],[tHold+1.1,...HOLD1],[99,...HOLD1]]:
    [[0,20,65],[TG,20,65],[TG+0.26,...HOLD1],[tHold,...HOLD1],[tHold+0.12,20,65],[99,20,65]];
  const A2=legal?
    [[TG,40,90],[TG+0.26,...HOLD2],[tHold,...HOLD2],[tHold+0.3,86,90],[tHold+0.7,86,90],[tHold+1.1,...HOLD2],[99,...HOLD2]]:
    [[TG,40,90],[TG+0.26,...HOLD2],[tHold,...HOLD2],[tHold+0.12,40,90],[99,40,90]];
  const dr=legal?[[0,TG,P]]:[[0,TG,P],[tHold+0.12,99,0.4]];
  const armsA=armAdj(A1,null,dr);
  const F=FIG('o',bA.keys,{adj:(t,v)=>{
    armsA(t,v);
    if(t>=TG&&t<tHold+0.12){const a=at(A2,t);v[5]=a[0];v[6]=a[1];}
    return v;
  }});
  const follow1=t=>{const h=handOf(F,t,0);return [h[0]+5,h[1]+BR+2];};
  const held=t=>heldAt(F,t);
  const pickup=blendBall(TG,0.26,follow1,held);
  const items=[F];
  let ball,label,caps,verdict,alt,altq,dur;
  if(legal){
    const bB=GB(-1,380,STANCE([62,98]),0);
    bB.seg(5,STANCE([62,98]),1,null,'END');
    const tRel=tHold+0.3,tCatch=tRel+0.62;
    const B1=[[0,62,98],[tRel,62,98],[tCatch,86,90],[tCatch+0.4,...HOLD1],[99,...HOLD1]];
    const armsB=armAdj(B1,B1,null);
    const B=FIG('o',bB.keys,{d:-1,adj:(t,v)=>{armsB(t,v);return v;}});
    const toB=flyBall(tRel,tCatch,heldAt(F,tRel),heldAt(B,tCatch),8);
    ball=seqBall([[TG,dribBall(F,[0,TG,P])],[TG+0.26,pickup],[tRel,held],[tCatch,toB],[999,t=>heldAt(B,t)]]);
    items.unshift(B);
    label=LABEL([[0,'Dribbling',C.off],[TG,'Holding the ball. Dribble is over.',C.warn],[tRel-0.1,'Pass!',C.ok]],{x:250});
    caps=[[0,'The player dribbles.'],[TG,'Stop dribbling. Now you can only pass, shoot, or pivot.'],[tRel-0.1,'Pass to a teammate. Legal!']];
    verdict=['ok','✅ LEGAL: stop dribbling, then pass'];
    alt='Side view of two stick figure players. One dribbles in place, stops and holds the ball, then passes it to a teammate.';
    altq=alt;
    dur=tCatch+0.9;
  }else{
    const t2=tHold+0.12;
    const second=dribBall(F,[t2,99,0.4]);
    ball=seqBall([[TG,dribBall(F,[0,TG,P])],[TG+0.26,pickup],[tHold,held],[t2,blendBall(tHold,0.12,held,follow1)],[999,second]]);
    label=LABEL([[0,'Dribbling',C.off],[TG,'Holding the ball.',C.warn],[tHold,'Dribbling',C.off]],{x:250});
    items.push(TX(250,60,[[tHold,'AGAIN ✗',C.bad]],{z:19,rev:true}));
    items.push(BU(385,120,'DOUBLE\nDRIBBLE!',{vis:[tHold+0.45,99],rev:true}));
    caps=[[0,'The player dribbles.'],[TG,'Stop dribbling. The dribble is over.'],[tHold,'Start dribbling again…'],[tHold+0.45,'Double dribble! Turnover.']];
    verdict=['bad','❌ DOUBLE DRIBBLE: dribbled again'];
    alt='Side view of a stick figure player. The player dribbles, stops and holds the ball, then starts dribbling again.';
    altq='Side view of a stick figure player. The player dribbles, then holds the ball. Watch what happens next.';
    dur=4.6;
  }
  items.push(BALLFN(ball),label);
  return {dur,view:[0,0,500,330],bg:BG_OPEN,verdict,alt,altq,items,caps};
}

function ik2(sh,T,d){
  const r0=Math.hypot(T[0]-sh[0],T[1]-sh[1]),r=Math.min(r0,RG.ua+RG.fa-0.5);
  const th=Math.atan2(d*(T[0]-sh[0]),T[1]-sh[1])*180/Math.PI;
  const al=Math.acos((RG.ua*RG.ua+r*r-RG.fa*RG.fa)/(2*RG.ua*r))*180/Math.PI;
  const ua=th+al,e=[sh[0]+d*RG.ua*sinD(ua),sh[1]+RG.ua*cosD(ua)];
  const fa=Math.atan2(d*(T[0]-e[0]),T[1]-e[1])*180/Math.PI;
  return [ua,fa,r0];
}
const shiftKeys=(keys,dx)=>keys.map(k=>[k[0],k[1]+dx,...k.slice(2)]);
const forearmMid=(F,t)=>{const J=figNow(F,t);return [(J.e[0][0]+J.h[0][0])/2,(J.e[0][1]+J.h[0][1])/2];};

function dribbleRunner(x0,n,st,gp,amp){
  const P=runPoses(amp);
  const b=GB(1,x0,P.C1,0);
  runSegs(b,P,n,st,gp);
  b.seg(0.3,b.p,1,null,'END');
  const armsA=armAdj([[0,20,65],[999,20,65]],null,[[0,999,0.48]]);
  const F=FIG('o',b.keys,{adj:(t,v)=>armsA(t,v)});
  return {F,b,ball:BALLFN(dribBall(F,[0,999,0.48]))};
}

function faceOffScene(push){
  const P=runPoses(0.75);
  const bA=GB(1,60,P.C1,0);
  runSegs(bA,P,5,0.42,0.06);
  runSegs(bA,P,2,0.55,0.08);
  const ts=bA.t,xs=bA.x;
  const recoil=[...bA.p];recoil[0]=bA.p[0]-12;
  if(push)bA.seg(2.0,bA.p,1,null,'END');
  else{bA.seg(0.45,bA.p,1,null,'BUMP');bA.seg(0.4,recoil,0,{dx:-16},'BACK');bA.seg(1.0,recoil,1,null,'END');}
  const tp=ts+0.45,dur=push?tp+1.3:ts+1.9;
  const xB0=170,xBe=xs+(push?58:38);
  const UP1=[150,168],UP2=[140,160];
  const DA=[4,...UP1,...UP2,55,-15,-30,-45],DB=[4,...UP1,...UP2,40,-10,-20,-35];
  const bB=GB(-1,xB0,DA,0);
  const xB=t=>xB0+(xBe-xB0)*Math.min(1,t/ts);
  let k=0,tt=0;
  while(tt+0.24<=ts){bB.seg(0.24,k%2?DA:DB,0,{dx:xB(tt+0.24)-xB(tt)});tt+=0.24;k++;}
  bB.seg(Math.max(0.01,ts-tt),DA,0,{dx:xBe-bB.x});
  if(push){
    bB.seg(0.45,DA,1);
    bB.seg(0.30,[-14,...UP1,...UP2,25,-10,-20,-35],0,{dx:26});
    bB.seg(1.3,[-8,...UP1,...UP2,20,-8,-14,-28],1);
  }else bB.seg(1.5,DA,1);
  const hold=[32,82],low=[12,25];
  const A1=[[0,20,65],[ts,20,65],[ts+0.26,...low],[99,...low]];
  const A2r=[[ts,45,100],[ts+0.26,...hold],[99,...hold]];
  const armsA=armAdj(A1,null,[[0,ts,0.46]]);
  const FA=FIG('o',bA.keys,{adj:(t,v)=>{
    armsA(t,v);
    if(t>=ts){const a=at(A2r,t);v[5]=a[0];v[6]=a[1];}
    return v;
  }});
  let T=null;
  if(push){
    const FBtmp=FIG('d',bB.keys,{d:-1});
    const jb=figNow(FBtmp,tp),sh=figNow(FA,tp).sh;
    T=[jb.sh[0],jb.sh[1]+5];
    const sol=ik2(sh,T,1);
    A2r.length=0;
    A2r.push([ts,45,100],[tp-0.2,60,95],[tp,sol[0],sol[1]],[tp+0.3,sol[0],sol[1]],[tp+0.7,40,90],[99,40,90]);
  }
  const R1=[[0,...UP1],[tp,...UP1],[tp+0.25,105,100],[99,105,100]],R2=[[0,...UP2],[tp,...UP2],[tp+0.25,90,85],[99,90,85]];
  const FB=FIG('d',bB.keys,{d:-1,adj:push?(t,v)=>{
    const a=at(R1,t),b=at(R2,t);v[3]=a[0];v[4]=a[1];v[5]=b[0];v[6]=b[1];return v;
  }:null});
  const follow1=t=>{const h=handOf(FA,t,0);return [h[0]+5,h[1]+BR+2];};
  const one=t=>{const h=handOf(FA,t,0);return [h[0]+2,h[1]-5];};
  const ball=BALLFN(seqBall([[ts,dribBall(FA,[0,ts,0.46])],[ts+0.26,blendBall(ts,0.26,follow1,one)],[999,one]]));
  const items=[FB,FA,ball];
  let verdict,alt,caps;
  if(push){
    items.push(RAW(t=>t>=tp&&t<tp+0.5?spark(f1(T[0]-4),f1(T[1]-2)):'',{rev:true}));
    items.push(LABEL([[0,'The dribbler drives at a defender.',C.ink],[tp-0.3,'',C.ink]],{x:230}));
    items.push(LABEL([[tp-0.3,'The dribbler shoves with an arm…',C.ink],[tp+0.35,'Pushing off! Not OK.',C.warn]],{x:230,rev:true}));
    items.push(BU(150,140,'OFFENSIVE\nFOUL!',{vis:[tp+0.3,99],rev:true,c:C.warn}));
    verdict=['foul','🚫 OFFENSIVE FOUL: pushing off'];
    alt='Side view of two stick figure players. A dribbler drives at a defender who is standing in front, then shoves the defender back with an arm.';
    caps=[[0,'The dribbler drives at a defender who is in front.'],[tp-0.3,'The dribbler shoves the defender away with an arm…'],[tp+0.35,'Pushing off is a foul on the offense. The other team gets the ball.']];
  }else{
    items.push(RAW(t=>{
      if(t<ts||t>ts+0.55)return '';
      const a=figNow(FA,t),b=figNow(FB,t);
      const cx=(a.hip[0]+0.65*(a.nk[0]-a.hip[0])+b.hip[0]+0.65*(b.nk[0]-b.hip[0]))/2,cy=(a.hip[1]+0.65*(a.nk[1]-a.hip[1])+b.hip[1]+0.65*(b.nk[1]-b.hip[1]))/2;
      return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="17" fill="none" stroke="${C.ok}" stroke-width="5"/>`;
    }));
    items.push(LABEL([[0,'Feet moving. Hands up.',C.ok],[ts,'Chest to chest. No pushing. That\'s OK!',C.ok]],{x:230}));
    verdict=['ok','✅ OK CONTACT: standing your ground'];
    alt='Side view of two stick figure players. A dribbler drives and the defender slides to stay in front with hands up. They meet chest to chest with no pushing or holding.';
    caps=[[0,'The dribbler drives. The defender slides their feet to stay in front, hands up.'],[ts,'The defender stands their ground. Body contact like this is OK when nobody pushes, holds, or reaches in.']];
  }
  return {dur,view:[0,0,500,330],bg:BG_HOOP,verdict,alt,altq:push?'Side view of two stick figure players. A dribbler drives at a defender who is standing in front, and the dribbler\'s arm makes contact with the defender.':undefined,items,caps};
}

function reachFoulScene(){
  const tc=2.3,tr=tc-0.45,dur=tc+0.55;
  const A=dribbleRunner(140,14,0.42,0.06,0.75);
  const Pb=runPoses(0.85,{lean:34,f1:[40,70],b1:[-30,40],f2:[45,100],b2:[-35,30]});
  const bB=GB(1,0,Pb.C1,0);
  runSegs(bB,Pb,17,0.40,0.06);
  const Jb=figJ(at(bB.keys,tc),1,FL);
  const T=forearmMid(A.F,tc);
  const dx=T[0]-46-Jb.sh[0];
  const keysB=shiftKeys(bB.keys,dx);
  const shB=[Jb.sh[0]+dx,Jb.sh[1]];
  const sol=ik2(shB,T,1);
  const p0=at(keysB,tr);
  const R1=[[tr,p0[3],p0[4]],[tc,sol[0],sol[1]],[999,sol[0],sol[1]]];
  const B=FIG('d',keysB,{adj:(t,v)=>{
    if(t>=tr){const a=at(R1,t);v[3]=a[0];v[4]=a[1];}
    return v;
  }});
  const contact=RAW(t=>{
    if(t<tc)return '';
    const m=forearmMid(A.F,t);
    return spark(f1(m[0]+6),f1(m[1]-2));
  },{rev:true});
  return {
    dur,view:[0,0,500,330],bg:BG_HOOP,
    verdict:['foul','🚫 FOUL: reaching in'],
    alt:'Side view of two stick figure players. An offensive player dribbles toward the basket. A defender chases from behind, reaches in, and hits the dribbler\'s arm.',
    altq:'Side view of two stick figure players. An offensive player dribbles toward the basket while a defender chases from behind and makes contact near the dribbler\'s arm.',
    items:[B,A.F,A.ball,contact,
      LABEL([[0,'The dribbler drives. A defender chases.',C.ink],[tr,'',C.ink]],{x:230}),
      LABEL([[tr,'The defender reaches in…',C.ink],[tc,'Contact on the arm, not the ball!',C.warn]],{x:230,rev:true}),
      BU(190,140,'FOUL!\nReaching',{vis:[tc,99],rev:true,c:C.warn})],
    caps:[[0,'The dribbler goes up the court. A defender chases from behind.'],[tr,'The defender reaches in…'],[tc,'…and hits the dribbler\'s arm instead of the ball. Reaching foul! Play the ball, not the body.']]
  };
}


function shootFoulScene(){
  const tc=1.15,dur=3.0;
  const arm=[32,82];
  const S=[14,...arm,...arm,10,0,-4,-8],CR=[14,...arm,...arm,45,-20,30,-35],UP=[4,...arm,...arm,4,-8,-4,-14],UP2=[0,...arm,...arm,2,-6,-2,-12],LD=[6,...arm,...arm,20,-10,-5,-25],RS=[6,...arm,...arm,6,0,-4,0];
  const bA=GB(1,250,S,0);
  bA.seg(0.55,S,1,null,'hold');
  bA.seg(0.30,CR,1,null,'crouch');
  bA.seg(0.30,UP,0,{dx:2,l:32},'up');
  bA.seg(0.12,UP2,0,{dx:2,l:34},'apex');
  bA.seg(0.45,LD,0,{dx:2,l:0},'land');
  bA.seg(1.0,RS,1,null,'rest');
  const A1=[[0,...arm],[0.55,...arm],[0.85,80,125],[1.15,150,168],[1.27,168,176],[1.7,60,100],[2.5,8,30],[99,8,30]];
  const A2=[[0,...arm],[0.55,...arm],[0.85,90,105],[1.15,115,110],[1.27,125,110],[1.7,60,100],[2.5,-5,10],[99,-5,10]];
  const A=FIG('o',bA.keys,{adj:(t,v)=>{
    const a=at(A1,t),b=at(A2,t);
    v[3]=a[0];v[4]=a[1];v[5]=b[0];v[6]=b[1];
    return v;
  }});
  const T=forearmMid(A,tc);
  const Pb=runPoses(0.85,{lean:8,f1:[40,70],b1:[-30,40],f2:[45,100],b2:[-35,30]});
  const bB=GB(-1,0,Pb.C1,0);
  runSegs(bB,Pb,3,0.30,0.05);
  bB.seg(0.05,Pb.C1,1,null,'C1');
  const armB=Pb.L1.slice(1,5);
  bB.seg(0.15,[8,...armB,60,0,-14,-20],1,null,'take');
  bB.seg(0.30,[0,...armB,40,0,-6,-50],0,{dx:-14,l:38},'apex');
  bB.seg(0.30,[6,...armB,20,-10,-5,-25],0,{dx:8,l:0},'land');
  bB.seg(1.2,[6,...armB,8,0,-4,0],1,null,'rest');
  const Jb=figJ(at(bB.keys,tc),-1,FL);
  const dx=T[0]+30-Jb.sh[0];
  const keysB=shiftKeys(bB.keys,dx);
  const shB=[Jb.sh[0]+dx,Jb.sh[1]];
  const sol=ik2(shB,T,-1);
  const p0=at(keysB,0.6);
  const R1=[[0.6,p0[3],p0[4]],[0.85,150,165],[tc,sol[0],sol[1]],[1.45,sol[0],sol[1]],[1.9,10,20],[99,10,20]];
  const R2=[[0.6,p0[5],p0[6]],[0.85,150,165],[1.15,165,170],[1.5,165,170],[1.9,-5,10],[99,-5,10]];
  const B=FIG('d',keysB,{d:-1,adj:(t,v)=>{
    if(t>=0.6){const a=at(R1,t),b=at(R2,t);v[3]=a[0];v[4]=a[1];v[5]=b[0];v[6]=b[1];}
    return v;
  }});
  const p1=heldAt(A,tc),fy=FL-BR-1,tf=tc+0.7;
  const ball=seqBall([
    [tc,t=>heldAt(A,t)],
    [tf,flyBall(tc,tf,p1,[p1[0]+150,fy],46)],
    [tf+0.3,t=>{const s=(t-tf)/0.3;return [p1[0]+150+30*s,fy-22*4*s*(1-s)];}],
    [999,()=>[p1[0]+180,fy]]
  ]);
  const contact=RAW(t=>t>=tc&&t<tc+0.6?spark(f1(T[0]-6),f1(T[1]-4)):'',{rev:true});
  return {
    dur,view:[0,0,500,330],bg:BG_HOOP,
    verdict:['foul','🚫 SHOOTING FOUL: free throws!'],
    alt:'Side view of two stick figure players. A player jumps to shoot. A defender jumps in and hits the shooter\'s arm during the shot.',
    altq:'Side view of two stick figure players. A player jumps to shoot. A defender jumps in and makes contact with the shooter during the shot.',
    items:[B,A,BALLFN(ball),contact,
      LABEL([[0,'A player goes up to shoot.',C.ink],[tc,'',C.ink]],{x:200}),
      LABEL([[tc,'The defender hits the shooter\'s arm.',C.warn]],{x:200,rev:true}),
      BU(120,130,'SHOOTING\nFOUL!',{vis:[tc,99],rev:true,c:C.warn})],
    caps:[[0,'A player goes up for a shot.'],[tc,'A defender hits the shooter\'s arm.'],[tc+0.8,'Hitting the shooter\'s arm is a shooting foul. The shooter gets free throws!']]
  };
}

const STICK={
  TR1:travelScene(true),
  TR2:travelScene(false),
  DD1:dribbleScene(true),
  DD2:dribbleScene(false),
  FR1:faceOffScene(false),
  FO:faceOffScene(true),
  FR2:reachFoulScene(),
  FS:shootFoulScene(),
};
Object.keys(STICK).forEach(k=>{STICK[k].rate=1.3;});
Object.assign(SCENES,STICK);
