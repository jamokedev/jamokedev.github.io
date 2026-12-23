const RG={head:13,neck:5,torso:46,ua:25,fa:24,th:36,sh:36,ft:11,ank:3.6};
const FL=306;
const sinD=a=>Math.sin(rad(a));
const cosD=a=>Math.cos(rad(a));

function figJ(v,d,fl){
  const [x,lift,lean,ua1,fa1,ua2,fa2,t1,s1,t2,s2]=v;
  const dn=(p,L,a)=>[p[0]+d*L*sinD(a),p[1]+L*cosD(a)];
  const up=(p,L,a)=>[p[0]+d*L*sinD(a),p[1]-L*cosD(a)];
  const leg=(t,s)=>{const k=dn([0,0],RG.th,t);return {k,a:dn(k,RG.sh,s)};};
  const l1=leg(t1,s1),l2=leg(t2,s2);
  const hy=fl-RG.ank-Math.max(l1.a[1],l2.a[1])-lift;
  const hip=[x,hy];
  const ofs=p=>[hip[0]+p[0],hip[1]+p[1]];
  const toe=(a,s)=>[a[0]+d*RG.ft*sinD(s+90),a[1]+RG.ft*cosD(s+90)];
  const k1=ofs(l1.k),a1=ofs(l1.a),k2=ofs(l2.k),a2=ofs(l2.a);
  const sh=up(hip,RG.torso-3,lean),nk=up(hip,RG.torso,lean),hd=up(hip,RG.torso+RG.neck+RG.head,lean);
  const e1=dn(sh,RG.ua,ua1),h1=dn(e1,RG.fa,fa1),e2=dn(sh,RG.ua,ua2),h2=dn(e2,RG.fa,fa2);
  return {hip,k:[k1,k2],a:[a1,a2],t:[toe(a1,s1),toe(a2,s2)],sh,nk,hd,e:[e1,e2],h:[h1,h2],lift};
}

function figPose(it,t){
  const v=at(it.p,t);
  return it.adj?it.adj(t,v):v;
}

function figNow(it,t){return figJ(figPose(it,t),it.d||1,FL);}

function drawFig(it,t){
  const J=figNow(it,t),col=it.s==='d'?C.def:C.off;
  const pl=(pts,w)=>`<polyline points="${pts.map(p=>f1(p[0])+','+f1(p[1])).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const d=it.d||1,lift=Math.max(0,J.lift);
  const shadow=`<ellipse cx="${f1(J.hip[0])}" cy="${FL+3}" rx="${f1(Math.max(12,28-lift*0.25))}" ry="4" fill="#000" opacity="${(0.16-Math.min(lift,40)*0.002).toFixed(2)}"/>`;
  const far=`<g opacity=".5">${pl([J.hip,J.k[1],J.a[1],J.t[1]],5.5)}${pl([J.sh,J.e[1],J.h[1]],5)}</g>`;
  const torso=pl([J.hip,J.nk],8);
  const head=`<circle cx="${f1(J.hd[0])}" cy="${f1(J.hd[1])}" r="${RG.head}" fill="${col}" stroke="#fff" stroke-width="2"/><circle cx="${f1(J.hd[0]+d*4.5)}" cy="${f1(J.hd[1]-1.5)}" r="1.9" fill="#fff"/>`;
  const near=pl([J.hip,J.k[0],J.a[0],J.t[0]],6)+pl([J.sh,J.e[0],J.h[0]],5.5);
  return `<g${it.alpha?` opacity="${it.alpha}"`:''}>${shadow}${far}${torso}${head}${near}</g>`;
}

const offB=(p,f)=>f===1?RG.th*sinD(p[5])+RG.sh*sinD(p[6]):RG.th*sinD(p[7])+RG.sh*sinD(p[8]);

function GB(d,x0,pose,t0){
  const o={d,t:t0||0,x:x0,p:pose,keys:[[t0||0,x0,0,...pose]],marks:[]};
  o.seg=(dt,p,f,opt,name)=>{
    opt=opt||{};
    o.t+=dt;
    const nx=f?o.x+d*(offB(o.p,f)-offB(p,f)):o.x+(opt.dx||0);
    o.keys.push([o.t,nx,opt.l||0,...p]);
    if(name)o.marks.push([o.t,name]);
    o.x=nx;o.p=p;
    return o;
  };
  o.hold=(dt,f)=>o.seg(dt,o.p,f||1);
  return o;
}

function runPoses(a,arms){
  const A=arms||{},f2=A.f2||[45,100],b2=A.b2||[-35,30],a1=A.a1||[20,65],f1_=A.f1||a1,b1=A.b1||a1,lean=A.lean===undefined?14:A.lean;
  const mk=(a1_,a2_,legs)=>[lean,...a1_,...a2_,...legs];
  return {
    C1:mk(b1,f2,[28*a,12*a,-12*a,-85*a]),
    L1:mk(f1_,b2,[-22*a,-30*a,38*a,8*a]),
    C2:mk(f1_,b2,[-12*a,-85*a,28*a,12*a]),
    L2:mk(b1,f2,[38*a,8*a,-22*a,-30*a]),
  };
}
const RUN_SEQ=[['L1',1,'s'],['C2',2,'g'],['L2',2,'s'],['C1',1,'g']];
function runSegs(b,P,n,stance,gap){
  for(let i=0;i<n;i++){
    const e=RUN_SEQ[(b.i||0)%4];
    b.seg(e[2]==='s'?stance:gap,P[e[0]],e[1],null,e[0]);
    b.i=(b.i||0)+1;
  }
  return b;
}

function armAdj(A1,A2,drib){
  return (t,v)=>{
    const a=at(A1,t);
    v[3]=a[0];v[4]=a[1];
    if(A2){const b=at(A2,t);v[5]=b[0];v[6]=b[1];}
    for(const w of drib||[]){
      if(t>=w[0]&&t<w[1]){
        const u=((t-w[0])/w[2])%1,pf=u<0.3?Math.sin(Math.PI*u/0.3):0;
        v[3]-=12*pf;v[4]-=60*pf;
        break;
      }
    }
    return v;
  };
}

const FIG=(s,keys,o)=>Object.assign({k:'fig',s,p:keys,d:1},o||{});
const handOf=(F,t,i)=>figNow(F,t).h[i||0];
const heldAt=(F,t)=>{const J=figNow(F,t);return [(J.h[0][0]+J.h[1][0])/2+(F.d||1)*2,(J.h[0][1]+J.h[1][1])/2-5];};
const lerp=(a,b,s)=>a+(b-a)*s;
const BR=13;

function dribBall(F,w){
  const t0=w[0],P=w[2];
  return t=>{
    const u=((t-t0)/P)%1,h=handOf(F,t,0),fy=FL-BR-1;
    const top=h[1]+BR+2;
    if(u<0.15)return [h[0]+5,top];
    const tr=t-(u-0.15)*P,hr=handOf(F,tr,0),y0=hr[1]+BR+2;
    if(u<0.5){const s=(u-0.15)/0.35;return [h[0]+5,lerp(y0,fy,s*s)];}
    const s=(1-u)/0.5;
    return [h[0]+5,lerp(top,fy,s*s)];
  };
}
function seqBall(list){
  return t=>{
    for(const e of list)if(t<e[0])return e[1](t);
    return list[list.length-1][1](t);
  };
}
function blendBall(t0,dur,fromFn,toFn){
  return t=>{
    const s=Math.min(1,Math.max(0,(t-t0)/dur)),a=fromFn(t),b=toFn(t);
    return [lerp(a[0],b[0],s),lerp(a[1],b[1],s)];
  };
}
function flyBall(t0,t1,p0,p1,arch){
  return t=>{
    const s=Math.min(1,Math.max(0,(t-t0)/(t1-t0)));
    return [lerp(p0[0],p1[0],s),lerp(p0[1],p1[1],s)-arch*4*s*(1-s)];
  };
}
function dropBall(t0,t1,x,y0,y1){
  return t=>{
    const s=Math.min(1,Math.max(0,(t-t0)/(t1-t0)));
    return [x,lerp(y0,y1,s*s)];
  };
}
const BALLFN=(f,o)=>Object.assign({k:'ball',f,r:BR},o||{});

const RIM=[456,84];
function stageBg(hoop){
  let s=`<rect width="500" height="330" fill="#EAF2FA"/>`+
    `<rect y="${FL}" width="500" height="24" fill="${C.floor}"/>`+
    `<line x1="0" y1="${FL}" x2="500" y2="${FL}" stroke="${C.line}" stroke-width="3"/>`;
  if(hoop){
    const y=RIM[1];
    s+=`<rect x="486" y="${y-2}" width="8" height="${FL-y+2}" fill="#9AA5B1"/>`+
      `<rect x="474" y="${y-40}" width="7" height="78" rx="2" fill="#fff" stroke="#5A5A5A" stroke-width="2.5"/>`+
      `<line x1="481" y1="${y}" x2="488" y2="${y}" stroke="#5A5A5A" stroke-width="3"/>`+
      `<path d="M442 ${y+2}L449 ${y+30}M452 ${y+2}L454 ${y+30}M462 ${y+2}L459 ${y+30}M471 ${y+2}L465 ${y+30}M445 ${y+12}H468M448 ${y+21}H465" fill="none" stroke="#fff" stroke-width="1.6" stroke-opacity=".9"/>`+
      `<line x1="440" y1="${y}" x2="473" y2="${y}" stroke="#E4572E" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  return s;
}

const stepMark=(F,t0,foot,n)=>RAW(t=>{
  if(t<t0)return '';
  const J=figNow(F,t0),a=J.a[foot-1];
  return `<g><circle cx="${f1(a[0])}" cy="${FL+13}" r="10.5" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/><text x="${f1(a[0])}" y="${FL+18}" text-anchor="middle" font-size="14" font-weight="900" fill="${C.ink}">${n}</text></g>`;
});
