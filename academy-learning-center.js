(()=>{'use strict';
const host=document.getElementById('studycenter');if(!host)return;
const existing=document.getElementById('maqamLearningCenter');
if(existing&&existing.querySelectorAll('#lcWeek .lc-day').length===7)return;
const KEY='maqamLearningCenter_v1';
let state={week:{},goal:5};
try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');if(saved&&typeof saved==='object'){state.week=saved.week&&typeof saved.week==='object'?saved.week:{};if([3,5,7].includes(Number(saved.goal)))state.goal=Number(saved.goal)}}catch(_){}
const el=existing||document.createElement('section');el.id='maqamLearningCenter';el.className='card';
el.innerHTML='<div class="sectionhead"><div><h2>خطة الأسبوع</h2><p class="muted">علّم اليوم بعد إتمام جلسة تعلم فعلية.</p></div></div><label for="lcGoal">عدد أيام التعلم المستهدف</label><select id="lcGoal" class="field"><option value="3">3 أيام</option><option value="5">5 أيام</option><option value="7">7 أيام</option></select><div id="lcWeek" class="lc-week"></div><div class="progress"><i id="lcBar"></i></div><p id="lcSummary" class="muted" aria-live="polite"></p>';
if(!existing)host.append(el);
const $=selector=>el.querySelector(selector.startsWith('#')?selector:'#'+selector);
const names=['الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'];
function weekDates(){const now=new Date(),day=(now.getDay()+6)%7,start=new Date(now);start.setDate(now.getDate()-day);return Array.from({length:7},(_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(_){}render()}
function render(){const dates=weekDates(),done=dates.filter(d=>state.week[d]).length;$('#lcGoal').value=String(state.goal);$('#lcWeek').replaceChildren();dates.forEach((date,i)=>{const label=document.createElement('label');label.className='lc-day';const text=document.createElement('span');text.textContent=names[i];const input=document.createElement('input');input.type='checkbox';input.checked=!!state.week[date];input.setAttribute('aria-label',names[i]);input.addEventListener('change',()=>{state.week[date]=input.checked;persist()});label.append(text,input);$('#lcWeek').append(label)});$('#lcBar').style.width=Math.min(100,done/state.goal*100)+'%';$('#lcSummary').textContent='أتممت '+done+' من '+state.goal+' أيام هذا الأسبوع.'}
$('#lcGoal').addEventListener('change',e=>{const n=Number(e.target.value);if([3,5,7].includes(n)){state.goal=n;persist()}});
render();
})();