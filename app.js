const paths={
 learn:'<path d="M3 11 12 3l9 8v10h-6v-7H9v7H3z"/>',
 practice:'<path d="M4 14v-3a8 8 0 0 1 16 0v3"/><rect x="2" y="12" width="5" height="8" rx="2"/><rect x="17" y="12" width="5" height="8" rx="2"/>',
 league:'<path d="M7 3h10v6c0 5-2 7-5 7s-5-2-5-7zM7 5H3v3c0 3 2 5 5 5m9-8h4v3c0 3-2 5-5 5M12 16v4m-5 1h10"/>',
 quest:'<rect x="5" y="5" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="5" rx="2"/><path d="m8 13 3 3 5-6"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8z"/>',
 flame:'<path d="M13 2c2 5-1 7 2 10 1-2 3-3 4-5 3 5 4 9 1 13-3 4-11 4-15-1C1 14 7 8 9 6c0 4 2 5 2 5 2-3 3-6 2-9z"/>',
gem:'<path d="m2 8 5-6h10l5 6-10 14zM2 8h20M7 2l3 6 2 14 2-14 3-6"/>',
heart:'<path d="M12 21 3 12C-2 6 6 0 12 7c6-7 14-1 9 5z"/>',
star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
book:'<path d="M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2zM12 6v15"/>',
chat:'<path d="M3 4h18v13H10l-5 4v-4H3zM7 9h10M7 13h7"/>',
bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
flag:'<path d="M5 22V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0"/>',
sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8c3 2 3 6 0 8m3-11c5 4 5 10 0 14"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
};
const colors={flame:'#ff8b22',gem:'#1cb0f6',heart:'#f24655',league:'#e7a51b',quest:'#f4b52c',bolt:'#ffb900'};
function icon(name,fill=false){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:'+(colors[name]||'inherit')+'">'+(paths[name]||paths.star)+'</svg>'}
function mascot(){return '<svg class="brandmark" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4cae2b" d="M5 18 3 5l13 6a25 25 0 0 1 16 0l13-6-2 13c4 8 3 21-4 25-8 5-22 5-30 0C2 37 1 26 5 18z"/><path fill="#79d34b" d="M7 20c7-7 27-7 34 0v13c-3 9-13 12-17 12S10 42 7 33z"/><ellipse cx="16" cy="23" rx="8" ry="10" fill="#fff"/><ellipse cx="32" cy="23" rx="8" ry="10" fill="#fff"/><circle cx="18" cy="24" r="3.5" fill="#35434b"/><circle cx="30" cy="24" r="3.5" fill="#35434b"/><path d="m20 30 4 6 4-6-4-2z" fill="#ffb923"/></svg>'}
function art(){return '<svg class="unitart" viewBox="0 0 110 90" aria-hidden="true"><path d="M16 69 54 85l43-20-39-14z" fill="#348c20" opacity=".5"/><g transform="rotate(-8 55 47)"><path d="M14 31 51 42l40-14v33L53 76 14 61z" fill="#e8a727"/><path d="M17 30 52 42v29L17 58z" fill="#fff3b6"/><path d="m52 42 36-14v29L52 71z" fill="#ffe38c"/><path d="M13 26c14-4 27-1 39 9 11-13 25-17 41-14l-4 12c-13-1-26 4-37 13-11-9-25-14-39-13z" fill="#ffcb45"/><path d="M52 35v11" stroke="#e4a323" stroke-width="3"/><path d="m23 43 19 7m-19-1 19 7m19-9 19-7m-19 13 19-7" stroke="#e4bd63" stroke-width="2.5" stroke-linecap="round"/></g><path d="m91 6 2 5 6 2-6 2-2 6-2-6-6-2 6-2zM12 7l2 4 4 2-4 1-2 5-1-5-5-1 5-2z" fill="#ffe178"/></svg>'}
function chest(){return '<svg viewBox="0 0 70 70" aria-hidden="true"><path d="M9 31c0-10 6-17 16-17h21c10 0 15 7 15 17v20c0 4-4 7-8 7H17c-5 0-8-3-8-7z" fill="#d98b20" stroke="#b97418" stroke-width="3"/><path d="M10 31c0-10 6-17 16-17h20c9 0 15 7 15 17z" fill="#f9bd37"/><path d="M10 34h51M22 15v42m26-42v42" stroke="#ffdb66" stroke-width="6"/><rect x="29" y="29" width="13" height="14" rx="3" fill="#ffe078" stroke="#b97418" stroke-width="2"/><circle cx="35.5" cy="35" r="2" fill="#aa7019"/></svg>'}
const lessons=[
 {name:'Greetings',items:[['Hola','Hello','Goodbye','Please'],['Buenos días','Good morning','Good night','Thank you'],['¿Cómo estás?','How are you?','What is your name?','Where are you?']]},
 {name:'Everyday words',items:[['Gracias','Thank you','Sorry','Goodbye'],['Por favor','Please','You are welcome','Hello'],['Sí','Yes','No','Maybe']]},
 {name:'Introduce yourself',items:[['Me llamo Ana','My name is Ana','I am tired','I like Ana'],['Mucho gusto','Nice to meet you','See you later','Good morning'],['Soy estudiante','I am a student','You are a teacher','I am hungry']]},
 {name:'Food and drink',items:[['El agua','The water','The bread','The milk'],['El pan','The bread','The cheese','The apple'],['Un café','A coffee','A tea','A salad']]},
 {name:'At the café',items:[['Una mesa','A table','A chair','A cup'],['La cuenta','The bill','The menu','The door'],['Quiero té','I want tea','I drink coffee','I am cold']]},
 {name:'Numbers',items:[['Uno','One','Two','Three'],['Cinco','Five','Six','Four'],['Diez','Ten','Nine','Eight']]},
 {name:'Family',items:[['La madre','The mother','The father','The sister'],['El hermano','The brother','The son','The aunt'],['Mi familia','My family','My friend','My house']]},
 {name:'Places',items:[['La casa','The house','The school','The city'],['La calle','The street','The park','The store'],['El parque','The park','The station','The beach']]},
 {name:'Travel basics',items:[['El tren','The train','The bus','The plane'],['Un boleto','A ticket','A bag','A map'],['¿Dónde está?','Where is it?','How much is it?','Who is it?']]},
 {name:'Colors',items:[['Rojo','Red','Blue','Green'],['Azul','Blue','Yellow','White'],['Verde','Green','Black','Orange']]},
 {name:'Daily routines',items:[['Buenos días','Good morning','Good evening','Good night'],['Dormir','To sleep','To eat','To walk'],['Comer','To eat','To read','To run']]},
 {name:'Review',items:[['Hasta luego','See you later','Good morning','Thank you'],['De nada','You are welcome','Please','Sorry'],['¿Cuánto cuesta?','How much does it cost?','Where is it?','What is it?']]}
];
const units=[['First words','Greetings and introductions'],['Food and numbers','Everyday phrases and numbers'],['People and places','Family, travel and colors']];
const nav=[['learn','Learn'],['practice','Practice'],['league','Leagues'],['quest','Quests'],['profile','Profile']];
const today=()=>new Date().toLocaleDateString('en-CA');
const initial={completed:0,xp:0,gems:20,hearts:5,days:[],lessonsToday:0,today:today(),lastLesson:''};
let data;try{data={...initial,...JSON.parse(localStorage.getItem('lingo-trail-v1')||'{}')}}catch{data={...initial}}
if(data.today!==today()){data.today=today();data.lessonsToday=0}
const save=()=>localStorage.setItem('lingo-trail-v1',JSON.stringify(data));
let page='learn',modal=null,session=null;
function streak(){let n=0;let d=new Date();if(!data.days.includes(d.toLocaleDateString('en-CA')))d.setDate(d.getDate()-1);while(data.days.includes(d.toLocaleDateString('en-CA'))){n++;d.setDate(d.getDate()-1)}return n}
function metrics(){return [['flame',streak()],['gem',data.gems],['heart',data.hearts]].map(([i,v])=>'<button class="stat" data-modal="'+i+'" aria-label="'+i+' '+v+'">'+icon(i,true)+v+'</button>').join('')}
function brand(){return '<div class="brand">'+mascot()+'<span>LingoTrail</span></div>'}
function pathView(){let out='';for(let u=0;u<3;u++){
 const active=data.completed>=u*4;
 out+=active?'<header class="unit"><div class="unitcopy"><div class="eyebrow">Unit '+(u+1)+'</div><h1>'+units[u][1]+'</h1></div>'+art()+'</header>':'<div class="sectionbanner">'+icon('lock')+'<div><small>Unit '+(u+1)+'</small><strong>'+units[u][0]+'</strong></div></div>';
 out+='<div class="pathmap">';
 for(let k=0;k<4;k++){let i=u*4+k,offset=[0,43,20,-29][k],status=i<data.completed?'done':i===data.completed?'current':'locked',ic=['chat','book','star','bolt'][k];
 out+='<div class="stop" style="--offset:'+offset+'px">'+(status==='current'?'<span class="bubble">START</span>':'')+'<button class="node '+status+'" aria-label="'+lessons[i].name+' '+status+'" data-lesson="'+i+'">'+icon(status==='locked'?'lock':ic,status!=='locked')+'</button></div>'}
 out+='<div class="stop" style="--offset:0px"><button class="node reward" data-chest="'+u+'" aria-label="Unit '+(u+1)+' reward">'+chest()+'</button></div></div>'}
 return out;
}
function aside(){return '<aside class="aside"><div class="stats">'+metrics()+'</div><section class="card"><h2>'+icon('league')+' League</h2><div class="leaguehead"><div class="badge">'+icon('league',true)+'</div><div><strong>Bronze League</strong><div class="muted">Your weekly leaderboard</div></div></div><button class="outline" data-page="league">View league</button></section><section class="card"><h2>'+icon('quest')+' Daily quest</h2><div class="quest"><div class="questicon">'+icon('bolt',true)+'</div><div class="questbody"><strong>Complete 3 lessons</strong><div class="track"><div class="fill" style="width:'+Math.min(100,data.lessonsToday/3*100)+'%"></div></div><div class="tracklabel">'+Math.min(3,data.lessonsToday)+' / 3</div></div></div><button class="outline" data-page="quest">View quests</button></section><div class="footnote">LingoTrail · Spanish course<br>Independent learning demo</div></aside>'}
function panel(){if(page==='learn')return pathView();
 if(page==='practice')return '<h1 class="paneltitle">Practice</h1><p class="panelintro">Review useful Spanish words and phrases.</p><div class="stack"><div class="rowcard">'+icon('practice')+'<div><strong>Mixed practice</strong><div class="muted">Three quick translation questions</div></div></div><button class="primary" data-practice="0">Start practice</button></div>';
 if(page==='league')return '<h1 class="paneltitle">Bronze League</h1><p class="panelintro">Your weekly practice leaderboard. Demo learners are included for comparison.</p><section class="card">'+[['1','Maya',120],['2','Leo',85],['3','Sofia',60],['4','You',data.xp],['5','Nico',20]].sort((a,b)=>b[2]-a[2]).map((r,i)=>'<div class="leagueentry"><span class="pill">'+(i+1)+'</span><span>'+r[1]+'</span><b>'+r[2]+' XP</b></div>').join('')+'</section>';
 if(page==='quest')return '<h1 class="paneltitle">Daily quests</h1><p class="panelintro">Build a habit with a little practice every day.</p><section class="card"><h2>'+icon('bolt',true)+' Complete 3 lessons</h2><div class="track"><div class="fill" style="width:'+Math.min(100,data.lessonsToday/3*100)+'%"></div></div><div class="tracklabel">'+Math.min(3,data.lessonsToday)+' / 3</div><p class="muted">'+(data.lessonsToday>=3?'Quest complete!':'Complete lessons to finish this quest.')+'</p><button class="outline" data-page="learn">Go to learning path</button></section>';
 return '<h1 class="paneltitle">Your profile</h1><p class="panelintro">Your progress in Spanish.</p><section class="card"><h2>'+mascot()+' Learner</h2><div class="leagueentry">Total XP <b>'+data.xp+'</b></div><div class="leagueentry">Lessons completed <b>'+data.completed+'</b></div><div class="leagueentry">Current streak <b>'+streak()+' days</b></div><div class="leagueentry">Course <b>Spanish</b></div></section>';
}
function render(){document.getElementById('app').innerHTML='<div class="shell"><aside class="sidebar">'+brand()+'<nav class="nav" aria-label="Main navigation">'+nav.map(([id,label])=>'<button class="navbtn '+(page===id?'active':'')+'" data-page="'+id+'" aria-label="'+label+'">'+icon(id,page===id)+'<span>'+label+'</span></button>').join('')+'</nav></aside><main class="workspace"><div class="path"><div class="mobilehead">'+brand()+'<div class="mobilemetrics">'+metrics()+'</div></div>'+panel()+'</div>'+aside()+'</main></div><div id="layer"></div>';if(modal)renderModal()}
function openModal(type,value){modal={type,value};renderModal()}
function closeModal(){modal=null;session=null;document.getElementById('layer').innerHTML=''}
function startLesson(i,practice=false){let items=practice?[lessons[0].items[0],lessons[1].items[0],lessons[3].items[0]]:lessons[i].items;session={i,practice,items,index:0,selected:null,checked:false};openModal('lesson')}
function renderModal(){let layer=document.getElementById('layer');if(!modal||!layer)return;
 let body='';
 if(modal.type==='lesson'&&session){let s=session;
  if(s.index>=s.items.length){body='<div class="center"><div class="celebrate">🏆</div><h2>Lesson complete!</h2><p class="muted">Great work. You earned 10 XP.</p><button class="primary" data-action="finish">Continue</button></div>'}
  else{let q=s.items[s.index],opts=[q[2],q[3],q[1]];if(s.index%2)opts=[q[1],q[3],q[2]];
  body='<div class="lessonhead"><button class="close" data-action="close" aria-label="Close lesson">×</button><div class="track"><div class="fill" style="width:'+((s.index+(s.checked&&s.selected===q[1]?1:0))/s.items.length*100)+'%"></div></div><span>'+icon('heart',true)+'</span></div><p class="prompt">Choose the translation</p><div class="questionword"><span>'+q[0]+'</span><button class="sound" data-say="'+q[0]+'" aria-label="Listen to Spanish">'+icon('sound')+'</button></div><div class="answers">'+opts.map(a=>'<button class="answer '+(s.checked?(a===q[1]?'correct':a===s.selected?'wrong':''):s.selected===a?'selected':'')+'" data-answer="'+a+'" '+(s.checked?'disabled':'')+'>'+a+'</button>').join('')+'</div>'+(s.checked?'<div class="feedback '+(s.selected===q[1]?'good':'bad')+'">'+(s.selected===q[1]?'Correct!':'Correct answer: '+q[1])+'</div>':'')+'<button class="primary" data-action="'+(s.checked?'next':'check')+'" '+(s.selected===null?'disabled':'')+'>'+(s.checked?'Continue':'Check')+'</button>'}
 }else if(modal.type==='locked'){body='<h2>Lesson locked</h2><p class="muted">Complete the previous lessons to unlock '+lessons[modal.value].name+'.</p><button class="primary" data-action="close">Got it</button>'}
 else if(modal.type==='chest'){let unlocked=data.completed>=(modal.value+1)*4;body='<div class="center"><div class="celebrate" style="height:75px">'+chest()+'</div><h2>Treasure chest</h2><p class="muted">'+(unlocked?'Unit completed! Your reward is ready.':'Complete all four lessons in this unit to unlock the chest.')+'</p><button class="primary" data-action="'+(unlocked&&!data["chest"+modal.value]?'claim':'close')+'">'+(unlocked&&!data["chest"+modal.value]?'Claim 10 gems':'Continue')+'</button></div>'}
 else{let details={flame:['Day streak','Complete a lesson each day to build your streak.'],gem:['Gems','Earn gems from unit treasure chests.'],heart:['Hearts','Incorrect answers use a heart. Hearts refill when you complete a lesson.']};let d=details[modal.type]||['Progress',''];body='<h2>'+d[0]+'</h2><p class="muted">'+d[1]+'</p><button class="primary" data-action="close">Got it</button>'}
 layer.innerHTML='<div class="overlay"><section class="dialog" role="dialog" aria-modal="true" aria-label="Learning activity">'+(modal.type!=='lesson'?'<div class="dialogtop"><span></span><button class="close" data-action="close" aria-label="Close">×</button></div>':'')+body+'</section></div>';
}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;
 if(d.page){page=d.page;closeModal();render();window.scrollTo(0,0)}
 else if(d.lesson!==undefined){let i=+d.lesson;if(i<=data.completed)startLesson(i);else openModal('locked',i)}
 else if(d.practice!==undefined)startLesson(+d.practice,true);
 else if(d.modal)openModal(d.modal);
 else if(d.chest!==undefined)openModal('chest',+d.chest);
 else if(d.answer!==undefined&&session&&!session.checked){session.selected=d.answer;renderModal()}
 else if(d.say){if('speechSynthesis' in window){let u=new SpeechSynthesisUtterance(d.say);u.lang='es-ES';speechSynthesis.cancel();speechSynthesis.speak(u)}}
 else if(d.action==='close')closeModal();
 else if(d.action==='check'&&session){session.checked=true;if(session.selected!==session.items[session.index][1]){data.hearts=Math.max(0,data.hearts-1);save()}renderModal()}
 else if(d.action==='next'&&session){session.index++;session.selected=null;session.checked=false;
 if(session.index>=session.items.length){data.xp+=10;if(!session.practice&&session.i===data.completed)data.completed++;data.hearts=5;data.lessonsToday++;if(!data.days.includes(today()))data.days.push(today());save()}renderModal()}
 else if(d.action==='finish'){closeModal();render()}
 else if(d.action==='claim'){let key='chest'+modal.value;if(!data[key]){data[key]=true;data.gems+=10;save()}closeModal();render()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal)closeModal()});
render();

