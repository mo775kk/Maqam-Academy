(()=>{'use strict';
const home=document.getElementById('home');if(!home||document.getElementById('academyGlobalSearch'))return;
const box=document.createElement('section');box.id='academyGlobalSearch';box.setAttribute('aria-label','البحث في الأكاديمية');box.style.setProperty('display','block','important');
box.innerHTML='<div class="ags-head"><h2>ابحث في الأكاديمية</h2><span class="ags-hint">درس • تجويد • مقام • حفظ • تدريب</span></div><div class="ags-row"><input id="agsQuery" class="field" type="search" autocomplete="off" placeholder="اكتب ما تريد تعلمه أو الوصول إليه..." aria-label="ابحث في دروس وأقسام الأكاديمية"><button id="agsClear" class="btn light" type="button">مسح</button></div><div id="agsResults" class="ags-results" aria-live="polite"></div>';
const hero=home.querySelector('.hero');if(hero)hero.insertAdjacentElement('afterend',box);else home.prepend(box);
const getViews=()=>[...document.querySelectorAll('.view')].map(v=>({id:v.id,title:v.querySelector('h1,h2')?.textContent?.trim()||v.id,body:v.innerText||''}));
const synonyms=[['مصحف','recitation'],['قرآن','recitation'],['حفظ','hifz'],['مراجعة','hifz'],['تجويد','tajweed'],['مخارج','tajweed'],['صفات الحروف','tajweed'],['مقام','learn'],['بياتي','learn'],['رست','learn'],['حجاز','learn'],['نهاوند','learn'],['صبا','learn'],['سيكاه','learn'],['كرد','learn'],['عجم','learn'],['صوت','voice'],['تنفس','voice'],['طبقة','identify'],['تسجيل','identify'],['تحليل','identify'],['قارئ','reciters'],['شيخ','reciters'],['مقارنة','imitate'],['إنجاز','progress'],['تقدم','progress'],['اختبار','maqamAssessment'],['مواقيت','prayer-times'],['الصلاة','prayer-times'],['الختمة','khatmah'],['ورد','khatmah'],['أذكار','azkar'],['مسبحة','azkar'],['إذاعة','radio'],['راديو','radio'],['قراء','reciters']];
const input=document.getElementById('agsQuery'),results=document.getElementById('agsResults');
function show(query){const views=getViews();const q=query.trim().toLocaleLowerCase('ar');results.replaceChildren();if(!q){results.innerHTML='<div class="ags-empty">ابدأ بالكتابة للوصول السريع إلى القسم أو الدرس المطلوب.</div>';return}
const ids=new Set();for(const [word,id] of synonyms)if(word.includes(q)||q.includes(word))ids.add(id);
const mapped=views.filter(v=>ids.has(v.id));
const matches=views.filter(v=>v.title.toLocaleLowerCase('ar').includes(q)||v.body.toLocaleLowerCase('ar').includes(q));
const unique=[...new Map([...mapped,...matches].map(v=>[v.id,v])).values()].slice(0,8);
if(!unique.length){results.innerHTML='<div class="ags-empty">لم نجد نتيجة مطابقة. جرّب كلمة مثل: الحفظ، التجويد، البياتي، الصوت.</div>';return}
unique.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='ags-result';const t=document.createElement('span');t.textContent=v.title;const arrow=document.createElement('span');arrow.textContent='فتح ←';b.append(t,arrow);b.addEventListener('click',()=>{if(typeof window.go==='function')window.go(v.id);else{document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x.id===v.id));}box.scrollIntoView({behavior:'smooth',block:'start'});});results.append(b)});
}
input.addEventListener('input',()=>show(input.value));document.getElementById('agsClear').addEventListener('click',()=>{input.value='';show('');input.focus()});show('');
})();