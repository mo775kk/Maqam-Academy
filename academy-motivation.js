(()=>{
'use strict';
if(document.getElementById('maqamMotivation'))return;
const home=document.getElementById('home');if(!home)return;
const KEY='maqamMotivation_v1',today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fmt=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const shift=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return fmt(d)};
const weekStart=s=>{const d=parse(s),day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return fmt(d)};
const labels={lesson:'إنهاء درس تعليمي',hifz:'حفظ أو مراجعة آية',session:'تسجيل جلسة دراسة',voice:'إكمال تمرين صوتي'};
const tasks=[
{type:'lesson',title:'خطوة علمية جديدة',desc:'أكمل درسًا قصيرًا وتعلّم فكرة واحدة بإتقان.',go:'learn',button:'اذهب إلى الدروس'},
{type:'hifz',title:'موعد مع الحفظ',desc:'استمع، وردّد، ثم جرّب الاسترجاع بهدوء.',go:'hifz',button:'افتح الحفظ'},
{type:'session',title:'ثبّت ما تعلمته',desc:'سجّل جلسة حفظ أو مراجعة في مركز الدراسة.',go:'hifz',button:'سجّل جلستك'},
{type:'voice',title:'اعتنِ بصوتك',desc:'أكمل تمرينًا لطيفًا دون إجهاد أو رفع قسري للطبقة.',go:'voice',button:'ابدأ تمرين الصوت'}
];
let data={days:{},goalDays:3,badges:[]};
try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');if(v&&typeof v==='object'){data.days=v.days&&typeof v.days==='object'?v.days:{};data.goalDays=[3,5,7].includes(v.goalDays)?v.goalDays:3;data.badges=Array.isArray(v.badges)?v.badges:[]}}catch(e){}
const persist=()=>{const cutoff=shift(today(),-370);Object.keys(data.days).forEach(k=>{if(k<cutoff)delete data.days[k]});localStorage.setItem(KEY,JSON.stringify(data));render()};
const weekDays=()=>{const start=weekStart(today());return Array.from({length:7},(_,i)=>shift(start,i))};
const active=d=>!!(d&&Object.values(d).some(v=>v===true));
const streak=()=>{let s=0,d=today();if(!active(data.days[d]))d=shift(d,-1);while(active(data.days[d])&&s<370){s++;d=shift(d,-1)}return s};
const weeklyPlan=['lesson','hifz','session','voice','lesson','hifz','session'];
const currentTask=()=>tasks.find(t=>t.type===weeklyPlan[parse(today()).getDay()]);
const completedToday=type=>!!data.days[today()]?.[type];
const countDays=arr=>arr.filter(d=>active(data.days[d])).length;
const badgeDefs=[['first','أول خطوة','أكملت أول نشاط تعليمي.'],['three','ثلاثة أيام','ثلاثة أيام من المواظبة.'],['week','أسبوع من الاستمرار','سبعة أيام متتابعة.'],['twoWeeks','أسبوعان','أربعة عشر يومًا متتابعًا.'],['month','شهر من الثبات','ثلاثون يومًا متتابعًا.'],['lessons','خمسة أيام من التعلم','حافظت على التعلم في خمسة أيام.'],['review','عشرة أيام من الدراسة','سجلت جلسات دراسة في عشرة أيام.']];
function unlock(id){if(!data.badges.includes(id))data.badges.push(id)}
function checkBadges(){const st=streak(),days=Object.values(data.days);if(days.some(active))unlock('first');if(st>=3)unlock('three');if(st>=7)unlock('week');if(st>=14)unlock('twoWeeks');if(st>=30)unlock('month');if(days.filter(d=>d.lesson).length>=5)unlock('lessons');if(days.filter(d=>d.session).length>=10)unlock('review')}
function track(type){
if(!labels[type])return;
const date=today();data.days[date]??={};
if(data.days[date][type])return;
data.days[date][type]=true;
const task=currentTask();
if(task.type===type&&!data.days[date].challenge){data.days[date].challenge=true;data.days[date].stars=(data.days[date].stars||0)+1}
checkBadges();persist();
}
const box=document.createElement('section');box.id='maqamMotivation';box.className='card';box.style.marginTop='16px';
box.innerHTML='<div class="sectionhead"><div><span class="tag">رحلتك التعليمية</span><h2>كل يوم خطوة… ومع الوقت تصنع الفرق</h2><p class="muted">لا مقارنة مع أحد. تقدّمك يُقاس باستمرارك وتعلّمك أنت.</p></div><span class="badge">مجاني • خاص بك</span></div><div class="mm-top"><div class="mm-stat"><span>🔥 أيام متتابعة</span><b id="mmStreak">0</b><small>ابدأ من جديد متى شئت</small></div><div class="mm-stat"><span>⭐ نجوم إكمال المهام</span><b id="mmStars">0</b><small>للمشاركة والالتزام فقط</small></div><div class="mm-stat"><span>🏅 الشارات</span><b id="mmBadges">0</b><small>إنجازاتك التعليمية</small></div></div><div class="mm-mission"><div class="mm-mission-head"><div><span class="tag">مهمة اليوم</span><h3 id="mmTaskTitle">خطوة اليوم</h3></div><span id="mmTaskState" class="badge">بانتظارك</span></div><p id="mmTaskDesc"></p><button class="btn gold" id="mmGo">ابدأ المهمة</button></div><div class="mm-week"><div class="sectionhead"><div><h3>إيقاع أسبوعك</h3><p class="muted">هدف مرن، اختر عدد الأيام المناسب لظروفك.</p></div><select id="mmGoal" class="field mm-select" aria-label="هدف الأيام الأسبوعي"><option value="3">3 أيام</option><option value="5">5 أيام</option><option value="7">7 أيام</option></select></div><div id="mmWeekCells" class="mm-days"></div><div class="progress"><i id="mmProgress"></i></div><p id="mmWeekText" class="muted"></p></div><div class="mm-badges"><h3>شارات رحلتك</h3><div id="mmBadgeList" class="mm-badge-list"></div></div><p class="mm-foot">هذه مؤشرات للمواظبة التعليمية فقط؛ لا تقيس جودة التلاوة أو الحفظ ولا تمنح حكمًا دينيًا. يمكنك التوقف والعودة دون لوم.</p>';
const style=document.createElement('style');style.textContent='#maqamMotivation .mm-top{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:12px 0}#maqamMotivation .mm-stat{background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:12px}#maqamMotivation .mm-stat b{display:block;font-size:1.7rem;color:var(--green)}#maqamMotivation .mm-stat small{color:var(--muted)}#maqamMotivation .mm-mission{border:1px solid #d7c18b;background:linear-gradient(120deg,#fffaf0,#f7f0dc);border-radius:16px;padding:16px;margin:12px 0}#maqamMotivation .mm-mission-head{display:flex;justify-content:space-between;align-items:center;gap:8px}#maqamMotivation .mm-mission h3{margin:6px 0;color:var(--green)}#maqamMotivation .mm-select{width:auto;min-width:100px;margin:0}#maqamMotivation .mm-days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:12px 0}#maqamMotivation .mm-day{text-align:center;border:1px solid var(--line);border-radius:10px;padding:8px 2px;background:white;font-size:.76rem;color:var(--muted)}#maqamMotivation .mm-day b{display:block;font-size:1rem;color:var(--ink)}#maqamMotivation .mm-day.done{background:var(--soft);border-color:var(--green);color:var(--green)}#maqamMotivation .mm-badge-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#maqamMotivation .mm-badge{border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--paper);opacity:.48}#maqamMotivation .mm-badge.earned{opacity:1;border-color:#c4a35e;background:#fffaf0}#maqamMotivation .mm-badge b{display:block;color:var(--green)}#maqamMotivation .mm-foot{font-size:.8rem;color:var(--muted);border-top:1px solid var(--line);padding-top:10px;margin-top:12px}@media(max-width:540px){#maqamMotivation .mm-top{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}#maqamMotivation .mm-stat{padding:8px;font-size:.78rem}#maqamMotivation .mm-stat b{font-size:1.35rem}#maqamMotivation .mm-badge-list{grid-template-columns:1fr}}';
document.head.append(style);home.append(box);
function render(){
checkBadges();
const st=streak(),week=weekDays(),done=countDays(week),task=currentTask(),todayData=data.days[today()]||{},earned=Object.values(data.days).reduce((n,d)=>n+(+d.stars||0),0);
box.querySelector('#mmStreak').textContent=st;box.querySelector('#mmStars').textContent=earned;box.querySelector('#mmBadges').textContent=data.badges.length;
box.querySelector('#mmTaskTitle').textContent=task.title;box.querySelector('#mmTaskDesc').textContent=task.desc;
const finished=!!todayData[task.type];box.querySelector('#mmTaskState').textContent=finished?'اكتملت ✓':'بانتظارك';box.querySelector('#mmGo').textContent=finished?'راجع مسارك':'ابدأ المهمة';box.querySelector('#mmGo').dataset.go=task.go;
box.querySelector('#mmGoal').value=String(data.goalDays);
const names=['إث','ث','ر','خ','ج','س','أحد'];
box.querySelector('#mmWeekCells').innerHTML=week.map((d,i)=>'<div class="mm-day '+(active(data.days[d])?'done':'')+'"><span>'+names[i]+'</span><b>'+(active(data.days[d])?'✓':'·')+'</b></div>').join('');
box.querySelector('#mmProgress').style.width=Math.min(100,done/data.goalDays*100)+'%';
box.querySelector('#mmWeekText').textContent='أنجزت نشاطًا في '+done+' من '+data.goalDays+' أيام مستهدفة هذا الأسبوع.';
box.querySelector('#mmBadgeList').innerHTML=badgeDefs.map(([id,name,desc])=>'<div class="mm-badge '+(data.badges.includes(id)?'earned':'')+'"><b>'+(data.badges.includes(id)?'🏅 ':'🔒 ')+name+'</b><small>'+desc+'</small></div>').join('');
}
box.querySelector('#mmGoal').addEventListener('change',e=>{const n=+e.target.value;if([3,5,7].includes(n)){data.goalDays=n;persist()}});
box.querySelector('#mmGo').addEventListener('click',()=>{const id=box.querySelector('#mmGo').dataset.go;const btn=document.querySelector('[data-go="'+id+'"]')||document.querySelector('[data-view="'+id+'"]');if(btn)btn.click();else{const nav=document.querySelector('[data-view="'+id+'"]');if(nav)nav.click()}});
document.addEventListener('click',e=>{
const t=e.target.closest('button');if(!t)return;
if(t.id==='completeLesson'){setTimeout(()=>{try{const s=JSON.parse(localStorage.getItem('maqamAcademy_v2')||'{}');if(Array.isArray(s.done)&&s.done.length)track('lesson')}catch(_){}} ,30)}
if(t.id==='saveHifz')setTimeout(()=>track('hifz'),20);
if(t.id==='shSaveSession')setTimeout(()=>{if(document.getElementById('shStatus')?.textContent.startsWith('سُجلت الجلسة'))track('session')},30);
if(t.id==='nextHifz'&&document.getElementById('hifzStep')?.textContent.includes('الخطوة 4 من 4'))track('hifz');
},{passive:true});
const label=document.getElementById('exerciseLabel');
if(label&&window.MutationObserver){new MutationObserver(()=>{if(label.textContent.includes('أحسنت، انتهى التمرين'))track('voice')}).observe(label,{childList:true,characterData:true,subtree:true})}
window.addEventListener('storage',e=>{if(e.key===KEY){try{const v=JSON.parse(e.newValue||'{}');data={...data,...v};render()}catch(_){}}});
render();
})();