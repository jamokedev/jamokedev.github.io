const O=(n,p,x)=>Object.assign({k:'pl',s:'o',n,p},x||{});
const D=(n,p,x)=>Object.assign({k:'pl',s:'d',n,p},x||{});
const BL=(p,x)=>Object.assign({k:'ball',p},x||{});
const TX=(x,y,s,o)=>Object.assign({k:'tx',x,y,s},o||{});
const BU=(x,y,s,o)=>Object.assign({k:'bu',x,y,s},o||{});
const RAW=(svg,o)=>Object.assign({k:'raw',svg},o||{});
const FOOT=(p,o)=>Object.assign({k:'ft',p},o||{});
const st=(x,y)=>[[0,x,y]];
const ringAt=(x,y,col)=>RAW(`<circle cx="${x}" cy="${y}" r="25" fill="none" stroke="${col}" stroke-width="4.5"/>`,{rev:true});
const ringFollow=(keys,col,from)=>RAW(t=>{if(t<from)return '';const p=at(keys,t);return `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="25" fill="none" stroke="${col}" stroke-width="4.5"/>`;},{rev:true});
const spark=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0-14L4-5L14-5L6 2L9 12L0 6L-9 12L-6 2L-14-5L-4-5Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/></g>`;
const tag=(x,y,text,col)=>{const w=text.length*8.2+24;col=col||C.ink;return `<g><rect x="${f1(x-w/2)}" y="${y}" width="${f1(w)}" height="26" rx="13" fill="#fff" stroke="${col}" stroke-width="2.5"/><text x="${x}" y="${y+18}" text-anchor="middle" font-size="14" font-weight="800" fill="${col}">${text}</text></g>`;};
const pill=(x,y,w,text,col)=>`<g><rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="#fff" stroke="${col}" stroke-width="3"/><text x="${x+w/2}" y="${y+21}" text-anchor="middle" font-size="16" font-weight="800" fill="${col}">${text}</text></g>`;
const HEAD=`<path d="M478 458L478 392" stroke="${C.off}" stroke-width="5" stroke-linecap="round" marker-end="url(#ah-blue)" fill="none"/><text x="466" y="406" text-anchor="end" font-size="13" font-weight="800" fill="${C.ink}" stroke="#fff" stroke-width="4" paint-order="stroke">Offense<tspan x="466" dy="15">heads</tspan><tspan x="466" dy="15">this way</tspan></text>`;
const DIRARROW=RAW(HEAD);
const LANEBOX=RAW(`<rect x="191.5" y="1.5" width="117" height="187" fill="none" stroke="#E0A800" stroke-width="5"/><text x="250" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="#7A5600" stroke="#fff" stroke-width="3.5" paint-order="stroke">THE LANE</text>`);

function arrow(x1,y1,x2,y2,col,dash){
  const m=col===C.bad?'ah-red':col===C.warn?'ah-orange':col===C.def?'ah-dark':'ah-blue';
  return `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${col}" stroke-width="4.5" stroke-linecap="round"${dash?' stroke-dasharray="3 9"':''} marker-end="url(#${m})"/>`;
}

const P0=[250,330];
const pivBody=(dx,dy,a)=>[P0[0]+dx+20*Math.cos(rad(-90+a)),P0[1]+dy+20*Math.sin(rad(-90+a))];
const pivFree=(dx,dy,a)=>[P0[0]+dx+27*Math.cos(rad(-18+a)),P0[1]+dy+27*Math.sin(rad(-18+a))];
const pivBall=(dx,dy,a)=>[P0[0]+dx+46*Math.cos(rad(-72+a)),P0[1]+dy+46*Math.sin(rad(-72+a))];
function pivKeys(fn,dx,dy,a0,a1,t0,t1,n,tEnd){
  const k=[];
  for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,t=t0+(t1-t0)*i/n,p=fn(dx(i/n),dy(i/n),a);k.push([t,p[0],p[1]]);}
  k.unshift([0,...fn(dx(0),dy(0),a0)]);
  k.push([tEnd,...fn(dx(1),dy(1),a1)]);
  return k;
}
const zero=()=>0;
const slide=f=>f*50;
const slideY=f=>-f*55;
const pivLegal=fn=>pivKeys(fn,zero,zero,0,150,0.8,3.0,10,4.0);
const pivBad=fn=>pivKeys(fn,slide,slideY,0,0,1.0,2.4,6,3.6);
const PIVOT_SPOT=(dx,dy)=>[P0[0]+dx,P0[1]+dy];
const PF_BAD=pivBad(PIVOT_SPOT);
const LEGEND=RAW(`<g><ellipse cx="150" cy="238" rx="7.5" ry="13.5" fill="${C.gold}" stroke="#fff" stroke-width="2.5"/><ellipse cx="150" cy="266" rx="7.5" ry="13.5" fill="${C.off}" stroke="#fff" stroke-width="2.5"/></g>`);
const LEGEND_TX=[TX(164,243,'= pivot foot',{a:'start',z:11}),TX(164,271,'= other foot',{a:'start',z:11})];

const OS_OFF=[O('1',st(250,312)),O('2',st(95,215)),O('3',st(405,215)),O('4',st(30,40)),O('5',st(250,112)),BL(st(264,308))];

const SCENES={
TR3:{dur:4.0,view:[130,215,240,190],plain:true,verdict:['ok','✅ OK: pivot foot stays planted'],alt:'Close-up of a player\'s feet. The pivot foot stays in one spot while the other foot swings around it.',
 items:[
  RAW(`<path d="M${f1(P0[0]+27*Math.cos(rad(-18)))} ${f1(P0[1]+27*Math.sin(rad(-18)))}A27 27 0 0 0 ${f1(P0[0]+27*Math.cos(rad(132)))} ${f1(P0[1]+27*Math.sin(rad(132)))}" fill="none" stroke="${C.off}" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>`),
  O('',pivLegal(pivBody),{r:19}),
  FOOT([[0,...P0,0]],{c:'pivot'}),
  FOOT(pivLegal(pivFree),{c:'o'}),
  BL(pivLegal(pivBall)),
  LEGEND,...LEGEND_TX,
 ],
 caps:[[0,'The gold shoe is the pivot foot. It stays planted.'],[0.8,'Spin around on it…'],[3,'The pivot foot never moved. OK!']]},
TR4:{dur:3.6,view:[130,215,240,190],plain:true,verdict:['bad','❌ TRAVELING: pivot foot slid'],alt:'Close-up of a player\'s feet. The pivot foot slides across the floor while the player holds the ball.',altq:'Close-up of a player\'s feet. The gold shoe is the pivot foot. Watch what that foot does.',
 items:[
  RAW(t=>{const c=at(PF_BAD,t);return t>1?`<line x1="${P0[0]}" y1="${P0[1]}" x2="${f1(c[0])}" y2="${f1(c[1])}" stroke="${C.bad}" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round"/>`:'';}),
  O('',pivBad(pivBody),{r:19}),
  FOOT(PF_BAD,{c:'pivot'}),
  FOOT(pivBad(pivFree),{c:'o'}),
  BL(pivBad(pivBall)),
  LEGEND,...LEGEND_TX,
  BU(200,375,'TRAVELING!',{vis:[2.4,9],rev:true,z:12}),
 ],
 caps:[[0,'The gold shoe is the pivot foot.'],[1,'The player slides the pivot foot across the floor…'],[2.4,'Pivot foot moved. That\'s traveling!']]},

S3A:{dur:4.0,view:[0,0,500,380],verdict:['ok','✅ OK: stepped out in time'],alt:'Top-down court with the lane outlined in gold. A teammate stands in the lane for two seconds, then steps out of the lane.',
 items:[
  LANEBOX,
  O('1',st(250,312)),BL(st(264,308)),
  D('1',st(222,78)),
  O('2',[[0,262,108],[2.1,262,108],[2.8,372,113],[4,372,113]]),
  TX(250,182,[[0.9,'1'],[1.9,'2']],{z:64,c:C.ink,vis:[0,2.5]}),
  TX(250,352,[[2.6,'Out! The count starts over.',C.ok]],{z:19,vis:[0,9]}),
 ],
 caps:[[0,'Player 2 is in the lane. The count starts.'],[2.1,'Step out of the lane before 3 seconds…'],[2.8,'Out in time. OK!']]},
S3B:{dur:4.2,view:[0,0,500,380],verdict:['bad','❌ 3 SECONDS in the lane'],alt:'Top-down court with the lane outlined in gold. A teammate stands in the lane while a timer counts one, two, three.',altq:'Top-down court with the lane outlined in gold. A teammate is standing in the lane. Watch the timer.',
 items:[
  LANEBOX,
  O('1',st(250,312)),BL(st(264,308)),
  D('1',st(222,78)),
  O('2',st(262,108)),
  TX(250,182,[[0.9,'1'],[1.9,'2'],[2.9,'3']],{z:64,c:C.ink}),
  BU(392,110,'3 SECONDS!',{vis:[2.9,9],rev:true}),
 ],
 caps:[[0,'Player 2 is in the lane. The count starts.'],[2.9,'3 seconds in the lane. Turnover!']]},

FT1:{dur:4.0,view:[0,0,500,330],verdict:['ok','✅ OK: everyone waits for the rim'],alt:'Top-down view of a free throw. Players start outside the lane on their spots, stay there until the ball touches the rim, then move in for the rebound.',
 items:[
  LANEBOX,
  RAW(`<rect x="150" y="64" width="34" height="22" rx="3" fill="none" stroke="#E4572E" stroke-width="3.5"/><rect x="316" y="64" width="34" height="22" rx="3" fill="none" stroke="#E4572E" stroke-width="3.5"/><text x="78" y="80" text-anchor="end" font-size="15" font-weight="800" fill="#B34A1E">BLOCK</text><text x="422" y="80" font-size="15" font-weight="800" fill="#B34A1E">BLOCK</text>`),
  O('1',st(250,208)),
  BL([[0,264,200],[0.6,264,200],[1.9,250,60],[2.4,284,96],[4,284,96]]),
  D('2',[[0,168,75],[1.9,168,75],[2.7,232,96],[4,232,96]]),
  D('3',[[0,332,75],[1.9,332,75],[2.7,274,88],[4,274,88]]),
  O('2',[[0,168,115],[1.9,168,115],[2.7,226,114],[4,226,114]]),
  O('3',[[0,332,115],[1.9,332,115],[2.7,278,116],[4,278,116]]),
  TX(250,290,[[0.1,'Stay on your block!',C.warn],[1.9,'🔔 Rim touched. GO!',C.ok]],{z:20,rev:true}),
 ],
 caps:[[0,'The shooter is at the line. Everyone else starts outside the lane, on their block.'],[0.6,'The ball is in the air. Nobody moves yet!'],[1.9,'The ball touches the rim. Now everyone can go for the rebound!']]},
FT2:{dur:4.0,view:[0,0,500,330],verdict:['bad','❌ TOO EARLY: left the block before the rim'],alt:'Top-down view of a free throw. Players start outside the lane on their blocks. One player leaves the block while the ball is still in the air.',altq:'Top-down view of a free throw. Players start outside the lane on the blocks. Watch when they move.',
 items:[
  LANEBOX,
  RAW(`<rect x="150" y="64" width="34" height="22" rx="3" fill="none" stroke="#E4572E" stroke-width="3.5"/><rect x="316" y="64" width="34" height="22" rx="3" fill="none" stroke="#E4572E" stroke-width="3.5"/><text x="78" y="80" text-anchor="end" font-size="15" font-weight="800" fill="#B34A1E">BLOCK</text><text x="422" y="80" font-size="15" font-weight="800" fill="#B34A1E">BLOCK</text>`),
  O('1',st(250,208)),
  BL([[0,264,200],[0.6,264,200],[1.9,250,60],[2.4,284,96],[4,284,96]]),
  D('2',[[0,168,75],[1.9,168,75],[2.7,232,96],[4,232,96]]),
  D('3',[[0,332,75],[1.9,332,75],[2.7,274,88],[4,274,88]]),
  O('2',[[0,168,115],[1,168,115],[1.5,236,84],[4,236,84]]),
  O('3',[[0,332,115],[1.9,332,115],[2.7,278,116],[4,278,116]]),
  ringFollow([[0,168,115],[1,168,115],[1.5,236,84],[4,236,84]],C.bad,1.1),
  TX(250,290,[[0.1,'Stay on your block!',C.warn],[1.5,'Too early!',C.bad]],{z:20,vis:[0,1.9],rev:true}),
  BU(110,150,'TOO\nEARLY!',{vis:[1.5,9],rev:true,z:16}),
 ],
 caps:[[0,'The shooter is at the line. Everyone else should start outside the lane, on their block.'],[1,'A player steps in while the ball is still in the air!'],[1.9,'The ball hasn\'t touched the rim yet. Too early. The ref warns first. If it keeps happening, the team that did not break the rule passes the ball in from out of bounds.']]},

HC1:{dur:5.4,view:[0,330,500,290],verdict:['ok','✅ OK: wait for the ball to cross half court'],alt:'Top-down view of the middle of the court. Two defenders wait on their side of the half-court line. They guard the dribbler only after the ball crosses half court.',
 items:[
  DIRARROW,
  O('2',st(105,545)),O('3',st(395,545)),
  O('1',[[0,250,592],[2.2,250,515],[3,250,515],[4.4,250,435],[5.4,250,435]]),
  BL([[0,266,594],[2.2,266,517],[3,266,517],[4.4,266,437],[5.4,266,437]],{bounce:[[0,5.4]]}),
  D('1',st(165,415)),
  D('2',[[0,335,380],[4.2,335,380],[4.8,250,397],[5.4,250,397]]),
  TX(250,352,[[0,'Two defenders wait on their half…',C.ink],[4.2,'Ball crossed! Now guard it.',C.ok]],{z:18}),
 ],
 caps:[[0,'The offense brings the ball up. Two defenders wait in their half.'],[4.2,'The ball is across half court. NOW the defender can guard it!']]},
HC2:{dur:3.6,view:[0,330,500,290],verdict:['bad','❌ TOO EARLY: guarded before half court'],alt:'Top-down view of the middle of the court. Two defenders wait on their side. One defender runs past the half-court line to guard the dribbler before the ball crosses half court.',altq:'Top-down view of the middle of the court. The offense is bringing the ball up. Two defenders wait on their side. Watch where a defender goes.',
 items:[
  DIRARROW,
  O('2',st(105,545)),O('3',st(395,545)),
  O('1',[[0,250,592],[2,250,555],[3.6,250,555]]),
  BL([[0,266,594],[2,266,557],[3.6,266,557]],{bounce:[[0,3.6]]}),
  D('1',st(165,415)),
  D('2',[[0,335,410],[0.8,335,410],[2,250,517],[3.6,250,517]]),
  TX(250,352,[[0,'Two defenders should wait on their half…'],[2,'Ball has NOT crossed half court!',C.bad]],{z:18,rev:true}),
  BU(385,505,'TOO EARLY!',{vis:[2,9],rev:true,z:16}),
 ],
  caps:[[0.8,'A defender runs past half court to guard the dribbler.'],[2,'The ball hasn\'t crossed half court yet. The ref warns first. If it keeps happening, the team that did not break the rule passes the ball in from out of bounds.']]},

PR1:{dur:0,view:[0,330,500,290],verdict:['info','🔒 THIS IS A PRESS: only allowed late in the game'],alt:'Top-down view of the middle of the court. Defenders are guarding in the far half of the court, in front of the offense, before the ball crosses half court.',
 items:[
  DIRARROW,
  O('2',st(95,580)),O('3',st(405,580)),O('4',st(185,565)),O('5',st(315,565)),
  O('1',st(250,592)),BL(st(266,594)),
  D('1',st(250,520)),D('2',st(150,530)),D('3',st(350,530)),D('4',st(95,525)),D('5',st(405,525)),
  TX(250,352,'Defenders chase the ball in the FAR half,\nbefore it crosses half court.',{z:17}),
 ],
 caps:[[0,'A press means guarding before the offense crosses half court. In our league, this is only allowed in the last 4 minutes (and only if the score allows it).']]},

OS1:{dur:0,view:[0,0,500,345],verdict:['ok','✅ OK: only 2 defenders outside'],alt:'Top-down half court. Five defenders. Exactly two of them are outside the 3-point line. Three are inside.',
 items:[
  ...OS_OFF,
  D('1',st(250,272)),D('3',st(372,256)),
  D('2',st(145,180)),D('4',st(85,65)),D('5',st(250,152)),
  ringAt(250,272,'#B35C00'),ringAt(372,256,'#B35C00'),
  RAW(pill(6,308,204,'Outside the line: 2 ✓',C.ok),{rev:true}),
 ],
 caps:[[0,'The orange rings show defenders outside the line. Two is the limit.']]},
OS2:{dur:0,view:[0,0,500,345],verdict:['bad','❌ NOT OK: 3 defenders outside'],alt:'Top-down half court. Five defenders. Three of them are outside the 3-point line.',altq:'Top-down half court with five offensive and five defensive players. Some defenders are inside the 3-point line and some are outside.',
 items:[
  ...OS_OFF,
  D('1',st(250,272)),D('3',st(372,256)),D('2',st(108,252)),
  D('4',st(85,65)),D('5',st(250,152)),
  ringAt(250,272,'#B35C00'),ringAt(372,256,'#B35C00'),ringAt(108,252,C.bad),
  RAW(pill(6,308,204,'Outside the line: 3 ✗',C.bad),{rev:true}),
 ],
 caps:[[0,'Three defenders are outside the line. That\'s one too many!']]},
OS3:{dur:3.0,view:[0,0,500,345],verdict:['ok','✅ OK: started inside, ball in the air'],alt:'Top-down half court. A pass is in the air. A defender who started with both feet inside the 3-point line steps out and steals the pass.',
 items:[
  O('1',st(250,312)),O('2',st(95,215)),O('3',st(405,215)),O('4',st(30,40)),O('5',st(250,112)),
  D('1',st(250,272)),D('3',st(372,256)),
  D('2',[[0,160,182],[0.9,160,182],[1.9,138,222],[3,138,222]],{ring:[0.9,C.ok]}),
  D('4',st(85,65)),D('5',st(250,152)),
  ringAt(250,272,'#B35C00'),ringAt(372,256,'#B35C00'),
  BL([[0,264,308],[0.8,264,308],[1.9,152,232],[3,152,232]]),
  TX(250,26,[[0,'Defender 2 starts with both feet inside.',C.ink],[1.0,'Ball in the air: Defender 2 may step out!',C.ok]],{z:16}),
 ],
 caps:[[0,'A pass is thrown. Defender 2 has both feet inside the line.'],[0.9,'The ball is in the air, so Defender 2 can step out to steal it.'],[2,'Good steal. OK, because Defender 2 started inside!']]},

SC:{dur:0,view:[0,0,500,330],verdict:['info','🏀 How many points?'],alt:'Top-down half court showing a free-throw line worth one point, the area inside the 3-point line worth two points, and the area behind the 3-point line worth three points.',
 items:[
  RAW(`<g font-weight="900" text-anchor="middle"><circle cx="250" cy="190" r="19" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.5"/><text x="250" y="198" font-size="22" fill="${C.ink}">1</text><circle cx="120" cy="105" r="21" fill="${C.off}" stroke="#fff" stroke-width="2.5"/><text x="120" y="113" font-size="24" fill="#fff">2</text><circle cx="380" cy="105" r="21" fill="${C.off}" stroke="#fff" stroke-width="2.5"/><text x="380" y="113" font-size="24" fill="#fff">2</text><circle cx="80" cy="255" r="23" fill="${C.ink}" stroke="#fff" stroke-width="2.5"/><text x="80" y="264" font-size="26" fill="#fff">3</text><circle cx="420" cy="255" r="23" fill="${C.ink}" stroke="#fff" stroke-width="2.5"/><text x="420" y="264" font-size="26" fill="#fff">3</text></g>`+tag(250,214,'free throw = 1',C.ink)+tag(120,134,'inside the line = 2',C.off)+tag(380,134,'inside the line = 2',C.off)+tag(110,284,'behind the line = 3',C.ink)+tag(390,284,'behind the line = 3',C.ink)),
 ],
 caps:[[0,'Free throw = 1 point. Inside the 3-point line = 2 points. Both feet behind the line = 3 points.']]},

OB1:{dur:4.0,view:[0,330,500,290],verdict:['ok','✅ OK: keep moving forward'],alt:'Top-down view of the middle of the court. A dribbler crosses half court and keeps going toward the basket.',
 items:[
  DIRARROW,
  O('1',[[0,250,592],[3.4,250,400],[4,250,400]]),
  BL([[0,266,594],[3.4,266,402],[4,266,402]],{bounce:[[0,4]]}),
  D('1',st(150,392)),
 ],
 caps:[[0,'The dribbler brings the ball up.'],[1.9,'Crossing half court…'],[3.4,'Staying in the front court. OK!']]},
OB2:{dur:4.2,view:[0,330,500,290],verdict:['bad','❌ OVER-AND-BACK: dribbled back over half court'],alt:'Top-down view of the middle of the court. A dribbler crosses half court, then dribbles back over the half-court line.',altq:'Top-down view of the middle of the court. A dribbler crosses half court. Watch where the ball goes next.',
 items:[
  DIRARROW,
  O('1',[[0,250,592],[1.8,250,435],[2.4,250,435],[3.7,250,525],[4.2,250,525]]),
  BL([[0,266,594],[1.8,266,437],[2.4,266,437],[3.7,266,527],[4.2,266,527]],{bounce:[[0,4.2]]}),
  D('1',[[0,300,385],[1.8,262,385],[4.2,262,385]]),
  RAW(t=>t>2.4?arrow(298,440,298,510,C.bad,true):'',{rev:true}),
  BU(385,545,'OVER-AND-\nBACK!',{vis:[3.7,9],rev:true,z:16}),
 ],
  caps:[[0,'The team crosses half court.'],[1.8,'Now the ball is in the front court.'],[2.4,'The dribbler goes back over the half-court line…'],[3.7,'Over-and-back! Turnover.']]},

OOB1:{dur:3.6,view:[0,180,280,280],verdict:['bad','❌ OUT: the ball touched the line'],alt:'Top-down view of the sideline. A dribbler\'s ball rolls out and touches the sideline.',altq:'Top-down view of the sideline. A player is dribbling near the line. Watch the ball.',
 items:[
  O('1',[[0,90,250],[2.2,70,250],[3.6,70,250]]),
  BL([[0,108,252],[1.6,108,252],[2.4,18,252],[3.6,8,252]],{bounce:[[0,2.2]]}),
  D('1',st(140,210)),
  BU(150,300,'OUT!',{vis:[2.4,9],rev:true,z:16}),
 ],
 caps:[[0,'The dribbler is near the sideline.'],[1.6,'The ball rolls toward the line…'],[2.4,'The ball touched the line. Out of bounds. The other team gets it.']]},
OOB2:{dur:3.4,view:[0,180,280,280],verdict:['bad','❌ OUT: a foot touched the line'],alt:'Top-down view of the sideline. A player with the ball steps on the sideline.',altq:'Top-down view of the sideline. A player is holding the ball near the line. Watch the feet.',
 items:[
  O('1',[[0,80,250],[1.8,80,250],[2.6,28,250],[3.4,28,250]]),
  BL([[0,96,246],[1.8,96,246],[2.6,44,246],[3.4,44,246]]),
  D('1',st(140,210)),
  BU(150,300,'OUT!',{vis:[2.6,9],rev:true,z:16}),
 ],
 caps:[[0,'The player has the ball near the sideline.'],[1.8,'Watch the feet…'],[2.6,'A foot touched the line. The player is out, even with the ball in hand.']]},
TU1:{dur:0,view:[80,180,340,260],verdict:['info','🤝 TIE-UP: the possession arrow decides'],alt:'Top-down view. Two players from opposite teams both hold the same ball. The possession arrow shows whose turn it is.',altq:'Top-down view. Two players both have their hands on the same ball.',
 items:[
  O('1',st(210,300)),
  D('2',st(290,300)),
  BL(st(250,300)),
  TX(250,230,'Both hands on the ball',{z:18}),
  RAW(`<g transform="translate(250 360)"><polygon points="0,-16 28,0 0,16" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.5"/><text x="40" y="6" font-size="16" font-weight="800" fill="${C.ink}">arrow</text></g>`,{rev:true}),
 ],
 caps:[[0,'Two players grab the ball at the same time. The possession arrow shows whose turn it is. Then the arrow flips.']]},
OBR:{dur:3.8,view:[0,330,500,290],verdict:['ok','✅ OK: the player ran back. The ball stayed across.'],alt:'Top-down view of the middle of the court. After the ball is across half court, a player without the ball runs back, and the ball stays in the front court.',
 items:[
  DIRARROW,
  O('1',st(250,420)),
  BL(st(266,416)),
  O('2',[[0,180,430],[1.6,180,430],[3.2,180,530],[3.8,180,530]]),
  D('1',st(150,392)),
 ],
 caps:[[0,'The ball is already in the front court.'],[1.6,'A teammate runs back over half court…'],[3.2,'The player can go back. The ball stays across. OK!']]},

BN1:{dur:0,plain:true,view:[0,0,500,280],verdict:['info','Fouls in a quarter: throw-in, then 2 free throws after 5'],alt:'A quarter foul count. Until 5 team fouls, a foul that is not on a shooter is a throw-in. After 5, the fouled player shoots 2 free throws.',
 items:[
  RAW(`<rect x="30" y="40" width="200" height="180" rx="16" fill="#EAF7EF" stroke="#17703A" stroke-width="4"/><text x="130" y="90" text-anchor="middle" font-size="22" font-weight="900" fill="#0E5A2B">5 or fewer</text><text x="130" y="130" text-anchor="middle" font-size="18" font-weight="800" fill="#14213A">team fouls</text><text x="130" y="175" text-anchor="middle" font-size="20" font-weight="900" fill="#0E5A2B">Throw-in</text>`+
    `<rect x="270" y="40" width="200" height="180" rx="16" fill="#FFE9C7" stroke="#B35C00" stroke-width="4"/><text x="370" y="90" text-anchor="middle" font-size="22" font-weight="900" fill="#6E3500">After 5</text><text x="370" y="130" text-anchor="middle" font-size="18" font-weight="800" fill="#14213A">team fouls</text><text x="370" y="175" text-anchor="middle" font-size="20" font-weight="900" fill="#6E3500">2 free throws</text>`),
 ],
 caps:[[0,'Count the fouling team\'s fouls in that quarter. A foul on a shooter is still free throws.']]},
};
