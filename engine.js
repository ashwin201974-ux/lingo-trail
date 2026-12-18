const families=['Thermal Engineering','Mechanical Design'];
const names=['Engineering Thermodynamics','Engineering Mechanics'];
let saved={read:{},subject:0,module:'T1',topic:0};
try{saved={...saved,...JSON.parse(localStorage.getItem('mechanica-progress-v2')||'{}')}}catch{}
let subject=saved.subject===1?1:0, selected=saved.module, topic=saved.topic||0, view='roadmap';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const modules=()=>courseData.filter(m=>m.id[0]===(subject?'M':'T'));
const isRead=(id,i)=>!!saved.read[id+':'+i];
const complete=m=>m.lessons.every((_,i)=>isRead(m.id,i));
const unlocked=m=>m.deps.every(id=>complete(courseData.find(x=>x.id===id)));
const count=()=>modules().reduce((n,m)=>n+m.lessons.filter((_,i)=>isRead(m.id,i)).length,0);
const total=()=>modules().reduce((n,m)=>n+m.lessons.length,0);
function persist(){saved.subject=subject;saved.module=selected;saved.topic=topic;localStorage.setItem('mechanica-progress-v2',JSON.stringify(saved))}
const shapes={
 grid:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="14" y="3" width="7" height="8" rx="2"/><rect x="3" y="14" width="8" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 book:'<path d="M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2zM12 7v14"/>',
 chart:'<path d="M3 20h18M6 16v-5m6 5V5m6 11V8"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 gear:'<circle cx="12" cy="12" r="4"/><path d="M10 2h4l1 3 3 2 3-1 2 4-3 2v2l2 2-2 4-3-1-3 2-1 2h-4l-1-3-3-2-3 1-2-4 3-2v-2L2 7l2-4 3 1z"/>',
 heat:'<path d="M6 21c-5-6 4-9 2-15 7 5 1 8 6 10 4-3 1-9 1-14 9 8 10 14 4 19z"/>',
 force:'<path d="M3 19h18M6 16l10-11m-6 0h6v6"/>'};
function ico(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+shapes[k]+'</svg>'}
function logo(){return '<div class="logo"><span class="mark">'+ico('gear')+'</span><span>Mechanica<small>LEARNING LAB</small></span></div>'}
function art(thermal){return thermal?'<svg class="heroart" viewBox="0 0 210 150" aria-hidden="true"><g fill="none" stroke="#95e6d1" stroke-width="2" opacity=".6"><circle cx="110" cy="72" r="58"/><circle cx="110" cy="72" r="43"/><path d="M15 72h185M110 4v140"/></g><g stroke="#d5fff0" stroke-width="3" stroke-linejoin="round"><path d="M70 51h80v68H70z" fill="#278c80"/><path d="M64 48h92v10H64zM65 116h90v8H65z" fill="#62bba7"/><path d="M101 15h18v33h-18z" fill="#8edcc5"/><path d="M73 90h74v20H73z" fill="#49a99a"/></g><path d="M83 82c-12-13 12-16 0-29m26 29c-12-13 12-16 0-29m26 29c-12-13 12-16 0-29" fill="none" stroke="#ffce76" stroke-width="4" stroke-linecap="round"/></svg>':'<svg class="heroart" viewBox="0 0 210 150" aria-hidden="true"><g fill="none" stroke="#a7c5ff" stroke-width="2" opacity=".6"><circle cx="105" cy="75" r="59"/><path d="M12 75h186M105 5v140"/></g><path d="m45 111 62-69 60 69z" fill="#5c8cde" stroke="#e2ecff" stroke-width="3"/><path d="M38 115h135" stroke="#e2ecff" stroke-width="6"/><path d="M107 10v28m-8-9 8 9 8-9M23 70h41m-9-8 9 8-9 8" stroke="#ffd17c" fill="none" stroke-width="4" stroke-linecap="round"/></svg>'}
function side(){return '<aside class="sidebar">'+logo()+'<div class="sidecaption">WORKSPACE</div><nav><button data-view="roadmap" class="'+(view==='roadmap'?'active':'')+'">'+ico('grid')+'<span>Learning paths</span></button><button data-view="progress" class="'+(view==='progress'?'active':'')+'">'+ico('chart')+'<span>My progress</span></button></nav><div class="sidecaption">SUBJECT FAMILIES</div><div class="familylist">'+families.map((f,i)=>'<button class="family '+(subject===i?'chosen':'')+'" data-subject="'+i+'">'+ico(i?'force':'heat')+'<span>'+f+'<small>Foundation</small></span></button>').join('')+'<div class="future">Manufacturing <small>Planned</small></div><div class="future">Industrial & Modern <small>Planned</small></div></div><div class="sidefoot">Phase 2 · Lesson library</div></aside>'}
function renderTop(){return '<div class="topbar"><div class="breadcrumb">Learning lab <span> / </span> Foundations</div><div class="topbadge"><i></i> Local progress</div></div>'}
function hero(){return '<header class="hero '+(subject?'blue':'')+'"><div><div class="kicker">FOUNDATION COURSE · '+(subject?'DESIGN':'THERMAL')+'</div><h1>'+names[subject]+'</h1><p>'+(subject?'Understand forces, equilibrium and motion from the ground up.':'Explore energy, heat and physical processes from first principles.')+'</p></div>'+art(!subject)+'</header>'}
function progressbar(n,t){return '<div class="track"><div style="width:'+(t?100*n/t:0)+'%"></div></div>'}
function roadmap(){return hero()+'<section class="summary"><div><b>Course progress</b><small>'+count()+' of '+total()+' lessons reviewed</small></div><strong>'+Math.round(100*count()/total())+'%</strong>'+progressbar(count(),total())+'</section><div class="sectiontitle"><div><div class="kicker dark">CURRICULUM</div><h2>Learning roadmap</h2></div><span class="count">11 modules</span></div><p class="sub">Follow the modules in prerequisite order. Read each lesson, study its example and confirm your understanding.</p><div class="modules">'+modules().map((m,i)=>'<button class="module '+(!unlocked(m)?'locked':'')+'" data-module="'+m.id+'"><span class="number">'+String(i+1).padStart(2,'0')+'</span><span class="moduletext"><strong>'+esc(m.title)+'</strong><small>'+m.lessons.length+' lessons · '+esc(m.priority)+(m.deps.length?' · Needs '+m.deps.join(', '):' · Start here')+'</small>'+progressbar(m.lessons.filter((_,j)=>isRead(m.id,j)).length,m.lessons.length)+'</span><span class="arrow">'+(complete(m)?ico('check'):ico('arrow'))+'</span></button>').join('')+'</div>'}
function currentModule(){return courseData.find(m=>m.id===selected)||modules()[0]}
function diagram(m){if(m.id==='T1')return '<figure class="diagram"><svg viewBox="0 0 320 125" role="img" aria-label="System boundary separating system and surroundings"><rect x="85" y="14" width="150" height="96" rx="12" fill="#dff2ec" stroke="#087f73" stroke-dasharray="6 4" stroke-width="2"/><text x="160" y="64" text-anchor="middle">System</text><text x="8" y="65">Outside</text><text x="240" y="65">Boundary</text></svg><figcaption>Choose a boundary around the part you want to study.</figcaption></figure>';
if(m.id==='M2'||m.id==='M4')return '<figure class="diagram"><svg viewBox="0 0 320 135" role="img" aria-label="Free body diagram of a block with upward normal force and downward weight"><rect x="126" y="47" width="68" height="40" rx="5" fill="#dce8fa" stroke="#3764a5" stroke-width="2"/><path d="M160 47V12m-7 8 7-8 7 8M160 87v36m-7-8 7 8 7-8" stroke="#3764a5" stroke-width="3" fill="none"/><text x="174" y="25">Normal</text><text x="174" y="119">Weight</text><text x="160" y="72" text-anchor="middle">Block</text></svg><figcaption>Free-body diagram of a resting block on a horizontal surface.</figcaption></figure>';
return ''}
function reader(){let m=currentModule(),l=m.lessons[topic];if(!l){topic=0;l=m.lessons[0]}
return '<button class="back" data-view="roadmap">← Learning roadmap</button><div class="kicker dark">'+m.id+' · '+esc(m.title)+'</div><h1 class="readerTitle">'+esc(l[0])+'</h1><p class="sub">Lesson '+(topic+1)+' of '+m.lessons.length+' · '+esc(m.priority)+'</p><div class="lessonnav">'+m.lessons.map((x,i)=>'<button data-topic="'+i+'" class="'+(i===topic?'selected':'')+'">'+(isRead(m.id,i)?'✓ ': '')+(i+1)+'. '+esc(x[0])+'</button>').join('')+'</div><article class="reading">'+diagram(m)+'<div class="kicker dark">01 · BUILD INTUITION</div><h2>Physical meaning</h2><p>'+esc(l[1])+'</p><div class="example"><b>In everyday life</b><p>'+esc(l[2])+'</p></div><h2>Check the distinction</h2><p>'+esc(l[3])+'</p>'+(l[5]?'<div class="equation"><b>Technical relationship</b><p>'+esc(l[5])+'</p></div>':'')+'<h2>Worked example</h2><p>'+esc(l[4])+'</p><h2>Connect the concepts</h2><p>'+esc(subject?'This foundation supports Strength of Materials, machine design and Theory of Machines.':'This foundation supports heat transfer, fluid mechanics and thermal equipment analysis.')+'</p><div class="mastery"><b>Mastery checkpoint</b><p>Before continuing, explain the physical idea in your own words, identify relevant units and interpret the example. Confirm when you feel ready.</p><button class="primary" data-action="review">'+(isRead(m.id,topic)?'Reviewed · Continue':'I understand · Continue')+' →</button></div></article>'}
function progress(){return '<div class="kicker dark">YOUR WORKSPACE</div><h1 class="readerTitle">My progress</h1><p class="sub">Self-reported lesson reviews are saved on this device.</p>'+[0,1].map(s=>{let list=courseData.filter(m=>m.id[0]===(s?'M':'T')),n=list.reduce((a,m)=>a+m.lessons.filter((_,i)=>isRead(m.id,i)).length,0),t=list.reduce((a,m)=>a+m.lessons.length,0);return '<section class="summary"><div><b>'+names[s]+'</b><small>'+n+' of '+t+' lessons reviewed</small></div><strong>'+Math.round(n/t*100)+'%</strong>'+progressbar(n,t)+'<button class="back" data-subject="'+s+'">Open course →</button></section>'}).join('')}
function render(){document.getElementById('app').innerHTML='<div class="layout">'+side()+'<main>'+renderTop()+'<div class="content">'+(view==='roadmap'?roadmap():view==='reader'?reader():progress())+'</div></main></div><div id="notice" role="status"></div>'}
function notice(msg){let n=document.getElementById('notice');n.textContent=msg;n.className='show';setTimeout(()=>{n.className=''},3500)}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;
 if(d.subject!==undefined){subject=+d.subject;selected=modules()[0].id;topic=0;view='roadmap'}
 else if(d.view){view=d.view}
 else if(d.module){let m=courseData.find(x=>x.id===d.module);if(!unlocked(m)){notice('Complete '+m.deps.filter(id=>!complete(courseData.find(x=>x.id===id))).join(', ')+' first.');return}selected=m.id;topic=Math.max(0,m.lessons.findIndex((_,i)=>!isRead(m.id,i)));view='reader'}
 else if(d.topic!==undefined){let i=+d.topic,m=currentModule();if(i>0&&!isRead(m.id,i-1)){notice('Review the previous lesson first.');return}topic=i}
 else if(d.action==='review'){let m=currentModule();saved.read[m.id+':'+topic]=true;if(topic<m.lessons.length-1)topic++;else view='roadmap'}
 else return;
 persist();render();window.scrollTo(0,0);
});
render();



