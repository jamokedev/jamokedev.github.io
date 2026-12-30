const TF=['True','False'];
const CALL=['Legal play','Traveling','Double dribble'];
const LESSON={travel:'Traveling',double:'Double dribble',three:'3 seconds',fouls:'Fouls',freethrows:'Free throws',half:'Half-court defense',press:'The press rule',outside:'2 outside the arc',scoring:'Scoring',oob:'Out of bounds',overback:'Over-and-back',poss:'Possession'};

const QUESTIONS=[
 {id:'T1',tag:'travel',lesson:'travel',q:'True or false: You are holding the ball. You can walk or run with it as long as you don\'t dribble.',o:TF,a:1,why:'Once you stop dribbling, you can\'t walk or run with the ball. Pivot, pass, or shoot!'},
 {id:'T2',tag:'travel',lesson:'travel',scene:'TR2',q:'Watch the play. What\'s the call?',o:CALL,a:1,why:'The player took 3 steps with the ball. Two steps are OK when you pick up the ball, but a third step is traveling.'},
 {id:'T3',tag:'travel',lesson:'travel',q:'You stopped dribbling and your left foot is your pivot foot. What can you do?',o:['Spin on your left foot, then pass or shoot','Slide your left foot closer to the basket','Run 3 steps toward the basket','Hop on your left foot to get past the defender'],a:0,why:'Your pivot foot stays planted. You can spin on it, then pass or shoot. You can\'t slide it, hop, or run.'},
 {id:'T4',tag:'travel',lesson:'travel',q:'True or false: You catch a pass while running and take two steps to shoot a layup. That\'s traveling.',o:TF,a:1,why:'Up to two steps while you pick up the ball and shoot or pass is legal. Layups are safe!'},
 {id:'T5',tag:'travel',lesson:'travel',scene:'TR4',q:'Watch the player\'s feet. What\'s the call?',o:CALL,a:1,why:'The pivot foot slid across the floor. A pivot foot has to stay planted.'},

 {id:'D1',tag:'double',lesson:'double',q:'True or false: You dribble, catch the ball with both hands, then start dribbling again. That\'s a double dribble.',o:TF,a:0,why:'Once you stop dribbling, you can\'t start again. Pass or shoot instead!'},
 {id:'D2',tag:'double',lesson:'double',scene:'DD2',q:'Watch the play. What\'s the call?',o:CALL,a:2,why:'The player stopped dribbling and held the ball, then dribbled again. That\'s a double dribble.'},
 {id:'D4',tag:'double',lesson:'double',q:'You just stopped your dribble. What is OK to do next?',o:['Pass or shoot','Start dribbling again','Run with the ball'],a:0,why:'After you stop dribbling you can pivot, pass, or shoot. You can\'t dribble again.'},

 {id:'S1',tag:'three',lesson:'three',q:'True or false: The 3-seconds-in-the-lane rule is for players on the team that has the ball (the offense).',o:TF,a:0,why:'Right! If your team has the ball, don\'t stay in the lane for 3 seconds in a row.'},
 {id:'S2',tag:'three',lesson:'three',scene:'S3B',q:'Watch the timer. What\'s the call?',o:['Legal play','3 seconds in the lane','Traveling'],a:1,why:'The player stayed in the lane for 3 seconds in a row while the team had the ball.'},
 {id:'S3',tag:'three',lesson:'three',q:'You\'ve been in the lane for 2 seconds while your team has the ball. What should you do?',o:['Step out of the lane with both feet','Stay put and hope nobody counts','Keep one foot in the lane and one foot out','Jump up and down in the lane'],a:0,why:'Step out with both feet, and the count starts over. One foot in the lane still counts as in the lane.'},

 {id:'F1',tag:'fouls',lesson:'fouls',scene:'FR2',q:'Watch the play. What\'s the call?',o:['No foul','Reaching foul','Traveling'],a:1,why:'The defender reached in and hit the dribbler\'s arm instead of the ball.'},
 {id:'F2',tag:'fouls',lesson:'fouls',q:'True or false: When you guard a player who has the ball, good defense means moving your feet, not reaching in.',o:TF,a:0,why:'Slide your feet to stay in front of the player and keep your hands up.'},
 {id:'F3',tag:'fouls',lesson:'fouls',q:'A defender hits your arm while you are shooting. What\'s the call?',o:['Shooting foul, so you get free throws','No foul. Hitting the arm is OK','Reaching foul, with no free throws','Traveling'],a:0,why:'Hitting a shooter\'s arm or body is a shooting foul. The shooter gets free throws.'},
 {id:'F4',tag:'fouls',lesson:'fouls',q:'Which one of these is a foul?',o:['Shoving a player from behind','Standing in front of a dribbler with your hands up','Stealing a pass without touching anyone'],a:0,why:'Pushing is a foul. The other two are great defense!'},
 {id:'F5',tag:'fouls',lesson:'fouls',q:'A player is fouled while NOT shooting. The fouling team has 3 fouls in the quarter. What happens?',o:['The fouled team throws the ball in','The fouled team shoots free throws','There is a jump ball','The fouled team gets a free basket'],a:0,why:'Until the fouling team has 5 fouls in the quarter, a foul that is not on a shooter is a throw-in.'},
 {id:'F12',tag:'fouls',lesson:'fouls',q:'A player is fouled while NOT shooting. The fouling team has 6 fouls in the quarter. What happens?',o:['The fouled player shoots 2 free throws','The fouled team throws the ball in','There is a jump ball','The fouled team gets a free basket'],a:0,why:'After 5 team fouls in the quarter, a foul that is not on a shooter gives the fouled player 2 free throws.'},
 {id:'F6',tag:'fouls',lesson:'fouls',q:'True or false: A defender has to get out of the way when a dribbler drives at them.',o:TF,a:1,why:'No. A defender can stand their ground and slide their feet to stay in front. What matters is HOW you make contact: no pushing, holding, or reaching in.'},
 {id:'F7',tag:'fouls',lesson:'fouls',scene:'FO',q:'Watch the play. What\'s the call?',o:['No foul. Contact is part of the game','Offensive foul: pushing off','Reaching foul'],a:1,why:'The dribbler shoved the defender away with an arm. Pushing off is a foul on the offense.'},
 {id:'F8',tag:'fouls',lesson:'fouls',q:'Which one of these is OK on defense?',o:['Standing your ground in front of the dribbler with your hands up','Reaching in and slapping the dribbler\'s arm','Holding the dribbler\'s jersey','Pushing the dribbler out of the way'],a:0,why:'Standing your ground is great defense. The other three are fouls.'},
 {id:'F9',tag:'fouls',lesson:'fouls',q:'Which one of these is OK on offense?',o:['Protecting the ball with your body while you drive','Shoving the defender to get open','Running over a defender who is standing still','Swinging your elbows to make room'],a:0,why:'Protecting the ball and driving hard is fine. Pushing off, running over a set defender, and swinging elbows are fouls.'},
 {id:'F10',tag:'fouls',lesson:'fouls',scene:'FS',q:'Watch the play. What\'s the call?',o:['Shooting foul, so the shooter gets free throws','No foul','Traveling'],a:0,why:'The defender hit the shooter\'s arm during the shot. That\'s a shooting foul, and the shooter goes to the free-throw line.'},
 {id:'F11',tag:'fouls',lesson:'fouls',last:true,q:'You get fouled on a shot, but the ref misses it. What do you do?',o:['Yell at the ref and stop the play','Yell at the other player on the court','Stomp around and complain out loud','Keep playing and talk to your coaches'],a:3,why:'Every ref misses a call sometimes. Keep playing, and talk to your coaches. They\'ll handle it with the refs.'},

 {id:'FT1',tag:'ft',lesson:'freethrows',q:'True or false: A free throw is worth 1 point.',o:TF,a:0,why:'Free throws are worth 1 point each.'},
 {id:'FT2',tag:'ft',lesson:'freethrows',q:'A player is fouled while shooting a 3-pointer and misses. How many free throws do they get?',o:['1 free throw','2 free throws','3 free throws'],a:2,why:'Fouled on a missed 3-point shot = 3 free throws. Fouled on a missed 2-point shot = 2 free throws.'},
 {id:'FT3',tag:'ft',lesson:'freethrows',q:'You make your shot AND get fouled while shooting. What happens?',o:['The basket counts and you get 1 free throw','The basket does not count and you get 2 free throws','The basket counts and the other team gets the ball','Nothing. Play on'],a:0,why:'Your basket counts, plus you get 1 extra free throw. People call this an "and-one."'},
 {id:'FT4',tag:'ft',lesson:'freethrows',q:'True or false: On a free throw, the shooter can step over the free-throw line before the ball hits the rim.',o:TF,a:1,why:'On a free throw, the shooter stays behind the line until the ball touches the rim.'},

 {id:'FB1',tag:'ftblock',lesson:'freethrows',q:'True or false: On a free throw, lane players can leave the block when the shooter lets go.',o:TF,a:1,why:'Wait until the ball touches the rim. Rim first, then go!'},
 {id:'FB2',tag:'ftblock',lesson:'freethrows',q:'During a free throw, when can players lined up along the lane move in for the rebound?',o:['When the ball touches the rim','When the shooter picks up the ball','As soon as the free throw leaves the shooter\'s hand','When the ball reaches the top of its arc'],a:0,why:'On a free throw in our league, players stay on the block until the ball touches the rim. The rest of the time, players can be in the lane. Offensive players just can\'t stay there 3 seconds in a row.'},
 {id:'FB3',tag:'ftblock',lesson:'freethrows',scene:'FT2',q:'On this free throw, a teammate steps in while the ball is still in the air. What\'s the call?',o:['Too early. Stay on the block until the rim','Legal play. Players can move any time','Reaching foul','Traveling'],a:0,why:'The ref gives a warning the first time. If it keeps happening, the ref blows the whistle and the team that did not break the rule passes the ball in from out of bounds.'},

 {id:'H1',tag:'half',lesson:'half',q:'True or false: Most of the game, defenders can start guarding the ball handler before the ball crosses half court.',o:TF,a:1,why:'Most of the game we play half-court defense. Wait for the ball to cross half court.'},
 {id:'H2',tag:'half',lesson:'half',scene:'HC2',q:'It\'s the middle of the game. What\'s wrong with this play?',o:['The defender went to guard before the ball crossed half court','The dribbler is traveling','The defender fouled','Nothing. It\'s legal'],a:0,why:'Defenders wait in their half until the ball crosses half court.'},
 {id:'H3',tag:'half',lesson:'half',q:'Most of the game, where should defenders wait for the offense?',o:['In their own half, until the ball crosses half court','Anywhere on the court','Near the other team\'s basket'],a:0,why:'Half-court defense: wait for the ball at half court, then guard it.'},

 {id:'P1',tag:'press',lesson:'press',q:'When can a team press?',o:['Last 4 minutes, unless ahead by 10 or more','Any time the coach says so','Only in the first 4 minutes','Only when ahead by 10 or more'],a:0,why:'A press is only allowed in the last 4 minutes. Ahead by 10 or more: no press. A tie can press.'},
 {id:'P2',tag:'press',lesson:'press',q:'5 minutes are left and your team is down by 6. Can you press?',o:['No. There is more than 4 minutes left','Yes. You are losing','Yes. It\'s a close game'],a:0,why:'You can only press in the last 4 minutes, no matter the score.'},
 {id:'P3',tag:'press',lesson:'press',q:'3 minutes are left and your team is ahead by 12. Can you press?',o:['No. You are ahead by 10 or more','Yes. It\'s the last 4 minutes','Yes. You want to score more'],a:0,why:'When you lead by 10 or more, you can\'t press, even in the last 4 minutes.'},
 {id:'P4',tag:'press',lesson:'press',q:'2 minutes are left and your team is down by 15. Can you press?',o:['Yes. You are losing and it\'s the last 4 minutes','No. You are losing by too much','No. Pressing is never allowed'],a:0,why:'If you\'re losing by any amount in the last 4 minutes, you may press.'},
 {id:'P5',tag:'press',lesson:'press',q:'3 minutes are left and your team is ahead by 6. Can you press?',o:['Yes. It\'s the last 4 minutes and you lead by less than 10','No. You are winning','No. Only losing teams can press'],a:0,why:'In the last 4 minutes you may press if you lead by less than 10.'},

 {id:'O1',tag:'outside',lesson:'outside',q:'True or false: When we count defenders outside the 3-point line, a defender with one foot on the line counts as outside.',o:TF,a:0,why:'A foot on the line counts as outside. Both feet must be inside to be "inside."'},
 {id:'O2',tag:'outside',lesson:'outside',scene:'OS2',q:'Count the defenders outside the 3-point line. What\'s going on?',o:['3 defenders are outside the line. That\'s too many','The offense has too many players','Nothing. It\'s legal','A defender is in the lane too long'],a:0,why:'Only 2 defenders can be outside the 3-point line at one time.'},
 {id:'O3',tag:'outside',lesson:'outside',q:'2 defenders are already outside. A pass is in the air. A defender who started inside steps out to steal it. OK?',o:['Yes. A defender who started inside can step out','No. Only 2 defenders may ever be outside','Only if the ref says so'],a:0,why:'That\'s the exception. Started inside, and the ball is in the air or loose, so you can step out. After the play, get back inside.'},
 {id:'O4',tag:'outside',lesson:'outside',q:'True or false: A pass is in the air. A defender with one foot outside counts as inside and can step out to steal it.',o:TF,a:1,why:'Both feet have to be inside when the ball is in the air. A foot on the line counts as outside.'},
 {id:'O5',tag:'outside',lesson:'outside',q:'A 3rd defender goes outside while the offense holds the ball. What happens the first time?',o:['The ref gives a warning','The offense gets 2 free throws','The defender is out of the game','The offense gets a point'],a:0,why:'The first time is a warning. If it keeps happening, the ref blows the whistle and the team that did not break the rule passes the ball in from out of bounds.'},

 {id:'B1',tag:'basics',lesson:'scoring',q:'A player makes a shot with both feet behind the 3-point line. How many points is it worth?',o:['1','2','3'],a:2,why:'Behind the line = 3 points. Inside the line = 2. Free throw = 1.'},
 {id:'B2',tag:'basics',lesson:'oob',q:'The ball goes out of bounds and you touched it last. Who gets the ball?',o:['The other team','Your team again','Jump ball'],a:0,why:'The team that did NOT touch the ball last gets it.'},
 {id:'B3',tag:'basics',lesson:'overback',scene:'OB2',q:'Watch the play. What\'s the call?',o:['Legal play','Over-and-back','Double dribble'],a:1,why:'Once your team has the ball past half court, it can\'t go back over the half-court line.'},
 {id:'B4',tag:'basics',lesson:'overback',q:'True or false: The ball is across half court. You can dribble it back over the line.',o:TF,a:1,why:'The ball can\'t go back over half court. A player can still run back.'},
 {id:'B5',tag:'basics',lesson:'poss',q:'True or false: When two players both grab the ball (a tie-up), the possession arrow decides who gets it.',o:TF,a:0,why:'The teams take turns getting the ball. The arrow shows whose turn it is.'},
];

const QUIZ_LEN=15;
const RANKS=[[14,'🏆','Hall of Famer','Amazing! You know the rules like a pro.'],[12,'⭐','All-Star','Great job! Just a couple to review.'],[9,'🏀','Starter','Solid! Review the rules you missed and try again.'],[0,'🌱','Rookie','Everyone starts here! Read the lessons you missed, then try again.']];

function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function pickQuestions(all,n){
  const closers=all.filter(q=>q.last),bank=all.filter(q=>!q.last);
  n-=closers.length;
  const byLesson={};
  bank.forEach(q=>(byLesson[q.lesson]=byLesson[q.lesson]||[]).push(q));
  const picked=[];
  Object.values(byLesson).forEach(list=>picked.push(shuffle(list)[0]));
  const rest=shuffle(bank.filter(q=>!picked.includes(q)));
  const counts={};
  picked.forEach(q=>counts[q.lesson]=(counts[q.lesson]||0)+1);
  while(picked.length<n&&rest.length){
    rest.sort((a,b)=>(counts[a.lesson]||0)-(counts[b.lesson]||0));
    const lowest=counts[rest[0].lesson]||0;
    const pool=rest.filter(q=>(counts[q.lesson]||0)===lowest);
    const q=pool[Math.floor(Math.random()*pool.length)];
    picked.push(q);counts[q.lesson]=(counts[q.lesson]||0)+1;
    rest.splice(rest.indexOf(q),1);
  }
  return shuffle(picked).slice(0,n).concat(closers);
}

function initQuiz(root){
  let list=[],i=0,score=0,missed=[],scene=null,mode='new';
  function start(qs,label){
    list=qs;i=0;score=0;missed=[];mode=label;
    show();
  }
  function newQuiz(){start(pickQuestions(QUESTIONS,QUIZ_LEN),'new');}
  function intro(){
    root.innerHTML=`<div class="quiz-intro"><p>Ready to test yourself? You get ${QUIZ_LEN} questions. Some have a short play to watch. There's no timer, and nothing is saved or sent to anyone. You can take it as many times as you like. Each time the questions change.</p><button type="button" class="btn dark" data-act="go">🏀 Start the quiz</button></div>`;
    root.querySelector('[data-act=go]').addEventListener('click',newQuiz);
  }
  function show(){
    if(i>=list.length){finish();return;}
    const q=list[i],order=shuffle(q.o.map((t,idx)=>idx)),isTF=q.o===TF,opts=isTF?q.o.map((t,idx)=>idx):order;
    root.innerHTML=`<div class="qmeta"><span>${mode==='retry'?'Retry: ':''}Question ${i+1} of ${list.length}</span><span>Score: ${score}</span></div><div class="qbar" role="progressbar" aria-valuemin="0" aria-valuemax="${list.length}" aria-valuenow="${i}" aria-label="Quiz progress"><i style="width:${i/list.length*100}%"></i></div>`+
      `<h3 class="qtext" tabindex="-1" data-id="${q.id}">${esc(q.q)}</h3>`+
      (q.scene?`<div class="qscene"></div>`:'')+
      `<div class="choices" role="group" aria-label="Answer choices">${opts.map(idx=>`<button type="button" class="choice" data-i="${idx}">${esc(q.o[idx])}</button>`).join('')}</div>`+
      `<div class="fb" aria-live="polite"></div>`;
    scene=null;
    if(q.scene){scene=new Scene(SCENES[q.scene],root.querySelector('.qscene'),{quiz:true});}
    root.querySelectorAll('.choice').forEach(b=>b.addEventListener('click',()=>answer(+b.dataset.i)));
    root.querySelector('.qtext').focus({preventScroll:true});
  }
  function answer(idx){
    const q=list[i],ok=idx===q.a;
    if(ok)score++;else missed.push(q);
    root.querySelectorAll('.choice').forEach(b=>{
      const n=+b.dataset.i;b.disabled=true;
      if(n===q.a)b.classList.add('correct');
      else if(n===idx)b.classList.add('wrong');
      else b.classList.add('dim');
      if(n===q.a)b.insertAdjacentText('afterbegin','✅ ');
      else if(n===idx)b.insertAdjacentText('afterbegin','❌ ');
    });
    if(scene)scene.reveal();
    const last=i===list.length-1;
    root.querySelector('.fb').innerHTML=`<div class="feedback ${ok?'ok':'bad'}"><h4>${ok?'✅ Nice! That\'s right.':'❌ Not quite.'}</h4><p>${esc(q.why)}</p><p><a href="#${q.lesson==='scoring'||q.lesson==='oob'||q.lesson==='overback'||q.lesson==='poss'?'basics-'+q.lesson:q.lesson}">📖 Review: ${LESSON[q.lesson]}</a></p></div><div class="qbtns"><button type="button" class="btn dark" data-act="next">${last?'See my score':'Next question →'}</button></div>`;
    const nb=root.querySelector('[data-act=next]');
    nb.addEventListener('click',()=>{i++;show();root.scrollIntoView({block:'start',behavior:'smooth'});});
    nb.focus({preventScroll:true});
    root.querySelector('.fb').scrollIntoView({block:'nearest',behavior:'smooth'});
    root.querySelector('.qbar i').style.width=((i+1)/list.length*100)+'%';
    root.querySelector('.qbar').setAttribute('aria-valuenow',String(i+1));
    root.querySelector('.qmeta').lastElementChild.textContent='Score: '+score;
  }
  function finish(){
    const n=list.length;
    let html;
    if(mode==='retry'){
      html=`<div class="rank"><div class="emoji">💪</div><div class="score">${score} / ${n}</div><div class="title">${score===n?'You fixed them all!':'Getting better!'}</div><p>${score===n?'Now you know those rules.':'Read the lessons for the ones you still missed.'}</p></div>`;
    }else{
      const r=RANKS.find(x=>score>=x[0]);
      html=`<div class="rank"><div class="emoji">${r[1]}</div><div class="score">${score} / ${n}</div><div class="title">${r[2]}</div><p>${r[3]}</p></div>`;
    }
    if(missed.length){
      const seen={};
      missed.forEach(q=>seen[q.lesson]=1);
      html+=`<div class="missed"><strong>Rules to review:</strong><ul>${Object.keys(seen).map(k=>`<li><a href="#${['scoring','oob','overback','poss'].includes(k)?'basics-'+k:k}">${LESSON[k]}</a></li>`).join('')}</ul></div>`;
    }
    html+=`<div class="qbtns">${missed.length?'<button type="button" class="btn dark" data-act="retry">💪 Retry my misses</button>':''}<button type="button" class="btn dark" data-act="again">🔄 New quiz</button></div>`;
    root.innerHTML=html;
    const r=root.querySelector('[data-act=retry]');
    if(r)r.addEventListener('click',()=>start(shuffle(missed),'retry'));
    root.querySelector('[data-act=again]').addEventListener('click',newQuiz);
  }
  intro();
}
