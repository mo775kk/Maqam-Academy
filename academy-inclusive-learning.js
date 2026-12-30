(()=>{'use strict';
const $=(root,sel)=>root.querySelector(sel);
const style=document.createElement('style');
style.textContent=`
.mrp-catalog-tools{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:9px;align-items:center;margin:12px 0}
.mrp-catalog-tools input{width:100%;min-height:46px;border:1px solid #cfc6ad;border-radius:12px;padding:10px 13px;background:#fff;color:#19372f;font:inherit}
.mrp-catalog-count{font-size:.85rem;color:var(--muted,#66766d);white-space:nowrap}
.mrp-catalog-help{font-size:.82rem;color:var(--muted,#66766d);margin:5px 0 10px}
#maqamInclusivePath{margin:16px 0 20px;padding:16px;border:1px solid var(--line,#e5ddc9);border-radius:18px;background:linear-gradient(135deg,#fffdf7,#f0f4ec)}
#maqamInclusivePath h2{margin:0 0 5px;color:var(--green,#164d3e);font-size:1.15rem}
#maqamInclusivePath p{margin:0 0 10px;color:var(--muted,#66766d)}
.miq-audience{display:flex;flex-wrap:wrap;gap:8px}
.miq-audience button{border:1px solid #cfc6ad;border-radius:999px;padding:9px 14px;background:#fff;color:#214737;font:inherit;cursor:pointer}
.miq-audience button[aria-pressed=true]{background:#164d3e;color:#fff;border-color:#164d3e}
#miqPathHint{margin-top:10px;padding:10px 12px;border-radius:12px;background:#edf3e9;color:#214737;font-size:.92rem}
body.miq-senior{line-height:2}
body.miq-senior .card p,body.miq-senior .muted,body.miq-senior .navbtn{font-size:1.08em}
body.miq-child .card{border-radius:22px}
body.miq-child .btn,body.miq-child .navbtn{min-height:48px}
@media(max-width:620px){.mrp-catalog-tools{grid-template-columns:1fr}.mrp-catalog-count{white-space:normal}}
`;
document.head.append(style);
function addAudiencePath(){
 const home=document.getElementById('home');if(!home||document.getElementById('maqamInclusivePath'))return;
 const panel=document.createElement('section');panel.id='maqamInclusivePath';panel.setAttribute('aria-labelledby','miqPathTitle');
 panel.innerHTML='<h2 id="miqPathTitle">اختر طريقة التعلم المناسبة لك</h2><p>لا نطلب عمرك ولا نجمع بيانات شخصية؛ اختر أسلوب العرض فقط ويمكنك تغييره في أي وقت.</p><div class="miq-audience" role="group" aria-label="أسلوب التعلم"><button type="button" data-audience="child" aria-pressed="false">🌱 الطفل</button><button type="button" data-audience="starter" aria-pressed="true">📘 المبتدئ</button><button type="button" data-audience="youth" aria-pressed="false">🎯 الشاب</button><button type="button" data-audience="adult" aria-pressed="false">📖 البالغ</button><button type="button" data-audience="senior" aria-pressed="false">🌿 كبير السن</button></div><div id="miqPathHint" aria-live="polite">ابدأ بالحروف والمخارج، ثم التجويد والمصحف، وبعدها الحفظ والتدريب الصوتي.</div>';
 const hero=home.querySelector('.hero');if(hero)hero.insertAdjacentElement('afterend',panel);else home.prepend(panel);
 const hints={
 child:['أسلوب مبسط: حروف وحركات، كلمات قصيرة، تكرار لطيف وجلسات قصيرة. يفضّل أن يتابع الطفل ولي أمره أو معلمه.','tajweed'],
 starter:['ابدأ بالحروف والمخارج، ثم التجويد والمصحف، وبعدها الحفظ والتدريب الصوتي.','tajweed'],
 youth:['مسار عملي: تأسيس سريع دون تجاوز التجويد، ثم الحفظ والتسجيل والاستماع والمقارنة.','hifz'],
 adult:['تعلم على مهل: درس واضح، تطبيق قصير، مراجعة محفوظة، ثم انتقال تدريجي للمقامات.','tajweed'],
 senior:['عرض أهدأ وخط أكبر وتباعد مريح: اقرأ من المصحف، استخدم السابق/التالي، وخذ استراحات منتظمة.','hifz']
 };
 const buttons=[...panel.querySelectorAll('[data-audience]')];
 buttons.forEach(btn=>btn.addEventListener('click',()=>{
  const key=btn.dataset.audience;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  document.body.classList.remove('miq-child','miq-senior');if(key==='child')document.body.classList.add('miq-child');if(key==='senior'){document.body.classList.add('miq-senior');const up=document.getElementById('fontUp');if(up)up.click()}
  const hint=panel.querySelector('#miqPathHint');hint.textContent=hints[key][0];
  try{localStorage.setItem('maqam_audience_mode_v1',key)}catch(_){}
  const target=document.querySelector('[data-go="'+hints[key][1]+'"]');if(target)target.focus({preventScroll:true});
 }));
 try{const saved=localStorage.getItem('maqam_audience_mode_v1');const b=buttons.find(x=>x.dataset.audience===saved);if(b)b.click()}catch(_){}
}
async function addLiveReciterCatalogue(){
 const root=document.getElementById('maqamReciterPractice');if(!root||root.dataset.catalogEnhanced)return;root.dataset.catalogEnhanced='1';
 const select=$('#',root); // intentionally unused selector guard
 const reciterSelect=root.querySelector('#mrpReciter');if(!reciterSelect)return;
 const tools=document.createElement('div');tools.className='mrp-catalog-tools';
 const search=document.createElement('input');search.type='search';search.id='mrpReciterSearch';search.placeholder='ابحث باسم الشيخ أو بالاسم اللاتيني…';search.setAttribute('aria-label','البحث في أسماء القراء');search.autocomplete='off';
 const count=document.createElement('span');count.className='mrp-catalog-count';count.id='mrpReciterCount';count.textContent='القائمة الأساسية متاحة';
 tools.append(search,count);reciterSelect.parentElement.insertBefore(tools,reciterSelect);
 const help=document.createElement('p');help.className='mrp-catalog-help';help.textContent='يتم جلب فهرس القراء من MP3Quran عند الاتصال بالإنترنت. اختر قارئًا ثم الرواية التي تظهر له؛ قد تختلف السور والتوقيتات المتاحة.';tools.insertAdjacentElement('afterend',help);
 let catalogue=[];
 const old=[...reciterSelect.options].map(o=>({code:o.value,name:o.textContent,latin:''}));
 function render(query=''){
  const q=query.trim().toLocaleLowerCase('ar');const filtered=catalogue.filter(r=>!q||(r.name+' '+r.latin+' '+r.code).toLocaleLowerCase('ar').includes(q));
  const current=reciterSelect.value;reciterSelect.replaceChildren();
  filtered.forEach(r=>{const o=document.createElement('option');o.value=r.code;o.textContent=r.name+(r.latin?' — '+r.latin:'');reciterSelect.append(o)});
  if(filtered.some(r=>r.code===current))reciterSelect.value=current;
  count.textContent='عرض '+filtered.length+' من '+catalogue.length+' قارئ';
  if(!filtered.length){const o=document.createElement('option');o.value='';o.textContent='لا توجد نتائج مطابقة';reciterSelect.append(o)}
 }
 search.addEventListener('input',()=>render(search.value));
 try{
  const res=await fetch('https://api.mp3quran.net/v4/reciters?all=true&limit=200',{headers:{Accept:'application/json'}});
  if(!res.ok)throw Error('HTTP '+res.status);
  const json=await res.json();const rows=Array.isArray(json.data)?json.data:[];
  catalogue=rows.filter(r=>r&&typeof r.code==='string'&&typeof r.name==='string').map(r=>({code:r.code,name:r.name,latin:r.name_latin||''})).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  if(catalogue.length<1)throw Error('empty catalogue');
  render();count.textContent='تم تحميل '+catalogue.length+' قارئ من الفهرس';
  if(reciterSelect.value)reciterSelect.dispatchEvent(new Event('change',{bubbles:true}));
 }catch(err){
  catalogue=old.map(r=>({code:r.code,name:r.name,latin:r.latin}));render();
  count.textContent='تعذر الاتصال؛ القائمة الأساسية متاحة ('+catalogue.length+')';
 }
}
function boot(){addAudiencePath();addLiveReciterCatalogue()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
const observer=new MutationObserver(()=>{addLiveReciterCatalogue()});
observer.observe(document.querySelector('.main')||document.body,{childList:true,subtree:true});
})();