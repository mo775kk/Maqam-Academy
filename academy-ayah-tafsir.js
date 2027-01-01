(()=>{'use strict';
const API='https://api.alquran.cloud/v1';
const RECITERS=[{id:'ar.alafasy',name:'مشاري العفاسي'},{id:'ar.husary',name:'محمود خليل الحصري'},{id:'ar.minshawi',name:'محمد صديق المنشاوي'}];
const TAFSIR_SOURCES=[{id:'ar.muyassar',name:'التفسير الميسر — مجمع الملك فهد',provider:'alquran'},{id:'ar-tafsir-al-mukhtasar',name:'المختصر في التفسير',provider:'cdn'},{id:'ar-tafsir-as-saadi',name:'تفسير السعدي',provider:'cdn'},{id:'ar-tafsir-ibn-kathir',name:'تفسير ابن كثير',provider:'cdn'},{id:'ar-tafsir-al-jalalayn',name:'تفسير الجلالين',provider:'cdn'},{id:'ar-tafsir-al-wasit',name:'التفسير الوسيط',provider:'cdn'},{id:'ar-tafseer-al-qurtubi',name:'تفسير القرطبي',provider:'cdn'}];
const TAFSIR_CDN='https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@v1.4.1/tafsir';
const $=(selector,root=document)=>root.querySelector(selector);
const cleanHTML=html=>{const doc=new DOMParser().parseFromString(String(html||''),'text/html');doc.querySelectorAll('script,style,iframe,object,form').forEach(n=>n.remove());return(doc.body.textContent||'').replace(/\s+/g,' ').trim()};
function init(){
 const studio=document.getElementById('recitationStudio');if(!studio||studio.dataset.ayahTafsirReady)return false;
 const verses=$('#quranVerses',studio);if(!verses)return false;studio.dataset.ayahTafsirReady='1';
 const panel=document.createElement('section');panel.id='maqamAyahTafsir';panel.className='card maqam-tafsir-panel';
 panel.innerHTML=[
 '<div class="sectionhead"><div><h3>📚 تفسير الآيات أثناء الاستماع</h3><p class="muted">اختر آية لقراءة تفسيرها الميسر، أو استمع إلى تلاوة الشيخ آيةً آيةً مع متابعة الشرح.</p></div><span class="badge">التفسير الميسر</span></div>',
 '<div class="notice">يعرض هذا القسم نص التفسير الميسر من مصدره، ولا ينشئ تفسيرًا من عنده. الشرح موجز للمعنى، وليس بديلًا عن كتب التفسير الموسعة أو سؤال أهل العلم.</div>',
 '<div class="maqam-tafsir-player"><div class="rec-grid"><div><label for="maqamTafsirReciter">القارئ</label><select id="maqamTafsirReciter" class="field">'+RECITERS.map(r=>'<option value="'+r.id+'">'+r.name+'</option>').join('')+'</select></div><div><label for="maqamTafsirAuto">متابعة التلاوة</label><label class="maqam-tafsir-check"><input id="maqamTafsirAuto" type="checkbox"> تشغيل الآية التالية تلقائيًا</label></div></div>',
 '<div class="maqam-tafsir-current"><strong id="maqamTafsirLocation">اختر آية من القائمة</strong><p id="maqamTafsirVerse" class="maqam-tafsir-verse">سيظهر نص الآية هنا.</p></div><audio id="maqamTafsirAudio" controls preload="none" class="audio" aria-label="تلاوة الآية المختارة بصوت الشيخ"></audio>',
 '<div class="rec-actions"><button type="button" class="btn light" id="maqamTafsirPrev">الآية السابقة</button><button type="button" class="btn gold" id="maqamTafsirPlay">استمع للآية</button><button type="button" class="btn light" id="maqamTafsirNext">الآية التالية</button></div></div>',
 '<article class="maqam-tafsir-explanation" aria-live="polite"><div class="rec-grid"><div><h4>شرح الآية ومصادر التفسير</h4><label for="maqamTafsirSource">اختر كتاب التفسير</label><select id="maqamTafsirSource" class="field">'+TAFSIR_SOURCES.map(x=>'<option value="'+x.id+'">'+x.name+'</option>').join('')+'</select></div></div><p id="maqamTafsirText" class="muted">اختر «شرح الآية» بجوار أي آية لعرض تفسيرها.</p><small id="maqamTafsirAttribution">المصدر المختار سيظهر هنا. النصوص تُعرض من مصادرها دون إعادة صياغة آلية.</small></article>',
 '<div class="sectionhead"><div><h3>قائمة آيات السورة وشرحها</h3><p class="muted">لكل آية شرح مستقل؛ افتح الشرح عند الحاجة.</p></div><span class="badge" id="maqamTafsirCount">بانتظار السورة</span></div><div id="maqamTafsirList" class="maqam-tafsir-list"><p class="muted">حمّل سورة من فهرس المصحف لتظهر الآيات هنا.</p></div>',
 '<p class="muted maqam-tafsir-foot">التزامن هنا آيةً آيةً باستخدام تسجيلات مجزأة من القارئ المختار، وليس تعرّفًا آليًا على موضع الشيخ في بث خارجي أو ملف صوتي عشوائي.</p>'
 ].join('');
 verses.insertAdjacentElement('afterend',panel);
 const list=$('#maqamTafsirList',panel),audio=$('#maqamTafsirAudio',panel),tafsirText=$('#maqamTafsirText',panel);
 let items=[],current=-1,requestToken=0;const tafsirCache=new Map(),audioCache=new Map();
 const cacheKey=(s,a)=>'maqamTafsirMuyassar:'+s+':'+a;
 function getVerseItems(){return [...verses.querySelectorAll('.ayah')].map(node=>({surah:Number(node.dataset.surah||$('#recSurah',studio)?.value||1),ayah:Number(node.dataset.ayah),text:node.textContent.trim()})).filter(x=>x.ayah&&x.text)}
 function markCurrent(){list.querySelectorAll('.maqam-tafsir-row').forEach((el,i)=>el.classList.toggle('is-current',i===current))}
 function drawList(){
  const nextItems=getVerseItems(),oldKey=items.map(v=>v.surah+':'+v.ayah).join('|'),newKey=nextItems.map(v=>v.surah+':'+v.ayah).join('|');
  if(oldKey&&oldKey!==newKey){current=-1;audio.pause();audio.removeAttribute('src');audio.load();tafsirText.textContent='اختر آية من السورة الجديدة لعرض تفسيرها.'}
  items=nextItems;$('#maqamTafsirCount',panel).textContent=items.length?items.length+' آية':'بانتظار السورة';
  if(!items.length){list.innerHTML='<p class="muted">حمّل سورة من فهرس المصحف لتظهر الآيات هنا.</p>';return}
  list.replaceChildren();const frag=document.createDocumentFragment();
  items.forEach((v,i)=>{const row=document.createElement('article');row.className='maqam-tafsir-row';
   const head=document.createElement('div');head.className='maqam-tafsir-row-head';const label=document.createElement('strong');label.textContent='الآية '+v.ayah.toLocaleString('ar-EG');
   const actions=document.createElement('div');actions.className='rec-actions';const explain=document.createElement('button');explain.type='button';explain.className='btn light';explain.textContent='شرح الآية';explain.dataset.tafsirIndex=String(i);
   const play=document.createElement('button');play.type='button';play.className='btn gold';play.textContent='استمع';play.dataset.playIndex=String(i);actions.append(explain,play);head.append(label,actions);
   const text=document.createElement('p');text.className='maqam-tafsir-row-verse';text.textContent=v.text;row.append(head,text);frag.append(row);
  });list.append(frag);markCurrent();
 }
 async function fetchTafsir(v){
  const sourceId=$('#maqamTafsirSource',panel)?.value||'ar.muyassar';
  const source=TAFSIR_SOURCES.find(x=>x.id===sourceId)||TAFSIR_SOURCES[0];
  const key=cacheKey(v.surah,v.ayah)+':'+sourceId;if(tafsirCache.has(key))return tafsirCache.get(key);
  try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved?.text){tafsirCache.set(key,saved);return saved}}catch(_){}
  let json;
  if(source.provider==='alquran'){
   const res=await fetch(API+'/ayah/'+v.surah+':'+v.ayah+'/'+sourceId,{headers:{Accept:'application/json'}});
   if(!res.ok)throw new Error('تعذر الاتصال بمصدر التفسير (HTTP '+res.status+').');
   json=await res.json();if(json?.code!==200)throw new Error('لم يرجع مصدر التفسير شرحًا لهذه الآية.');
  }else{
   const url=TAFSIR_CDN+'/'+sourceId+'/'+v.surah+'/'+v.ayah+'.json';
   let res=await fetch(url,{headers:{Accept:'application/json'}});
   if(!res.ok&&res.status>=500)res=await fetch(url.replace('cdn.jsdelivr.net','fastly.jsdelivr.net'),{headers:{Accept:'application/json'}});
   if(!res.ok)throw new Error(res.status===404?'لا يتوفر نص لهذا الموضع في هذا الكتاب؛ جرّب مصدرًا آخر.':'تعذر تحميل كتاب التفسير (HTTP '+res.status+').');
   json=await res.json();
  }
  const raw=json?.data?.text??json?.data?.tafsir??json?.text??json?.tafsir;
  if(typeof raw!=='string'||!raw.trim())throw new Error('لا يتوفر نص تفسير لهذه الآية في المصدر المختار.');
  const result={text:raw.trim(),source:source.name};tafsirCache.set(key,result);try{localStorage.setItem(key,JSON.stringify(result))}catch(_){}return result;
 }
 async function showTafsir(index){
  const v=items[index];if(!v)return;current=index;markCurrent();$('#maqamTafsirLocation',panel).textContent='السورة '+v.surah+' · الآية '+v.ayah.toLocaleString('ar-EG');
  $('#maqamTafsirVerse',panel).textContent=v.text;tafsirText.textContent='جارٍ تحميل التفسير الميسر…';const token=++requestToken;
  try{const result=await fetchTafsir(v);if(token!==requestToken)return;tafsirText.textContent=cleanHTML(result.text)||'لا يوجد نص تفسير متاح لهذه الآية.';$('#maqamTafsirAttribution',panel).textContent='المصدر: '+(result.source||'التفسير المختار')+' — يُعرض النص كما ورد من المصدر.'}
  catch(error){if(token===requestToken)tafsirText.textContent=error.message+' يمكنك إعادة المحاولة عند توفر الاتصال.'}
 }
 async function playVerse(index){
  const v=items[index];if(!v)return;current=index;markCurrent();showTafsir(index);$('#maqamTafsirLocation',panel).textContent='السورة '+v.surah+' · الآية '+v.ayah.toLocaleString('ar-EG');$('#maqamTafsirVerse',panel).textContent=v.text;
  const button=$('#maqamTafsirPlay',panel);button.disabled=true;button.textContent='جارٍ تجهيز التلاوة…';
  try{const reciter=$('#maqamTafsirReciter',panel).value,key=v.surah+':'+v.ayah+':'+reciter;let url=audioCache.get(key);
   if(!url){const res=await fetch(API+'/ayah/'+v.surah+':'+v.ayah+'/'+reciter,{headers:{Accept:'application/json'}});if(!res.ok)throw new Error('تعذر تحميل صوت القارئ.');const json=await res.json();url=json?.data?.audio;if(json.code!==200||!url)throw new Error('لم يتوفر تسجيل لهذه الآية بهذا القارئ.');audioCache.set(key,url)}
   audio.src=url;audio.load();await audio.play();
  }catch(error){tafsirText.textContent='تعذر تشغيل التلاوة: '+error.message}
  finally{button.disabled=false;button.textContent='استمع للآية'}
 }
 list.addEventListener('click',e=>{const explain=e.target.closest('[data-tafsir-index]'),play=e.target.closest('[data-play-index]');if(explain)showTafsir(Number(explain.dataset.tafsirIndex));if(play)playVerse(Number(play.dataset.playIndex))});
 $('#maqamTafsirPlay',panel).addEventListener('click',()=>playVerse(current<0?0:current));
 $('#maqamTafsirPrev',panel).addEventListener('click',()=>{if(current>0)playVerse(current-1)});
 $('#maqamTafsirNext',panel).addEventListener('click',()=>{if(current<items.length-1)playVerse(current+1)});
 audio.addEventListener('ended',()=>{if($('#maqamTafsirAuto',panel).checked&&current<items.length-1)playVerse(current+1)});
 $('#maqamTafsirReciter',panel).addEventListener('change',()=>{audio.pause();audio.removeAttribute('src');audio.load()});
 const observer=new MutationObserver(drawList);observer.observe(verses,{childList:true,subtree:true,characterData:true});drawList();
 studio.addEventListener('click',e=>{const ayah=e.target.closest('.ayah');if(!ayah||!studio.contains(ayah))return;const s=Number(ayah.dataset.surah||$('#recSurah',studio)?.value||1),a=Number(ayah.dataset.ayah),i=items.findIndex(v=>v.surah===s&&v.ayah===a);if(i>=0){current=i;markCurrent();$('#maqamTafsirLocation',panel).textContent='تم تحديد الآية '+a.toLocaleString('ar-EG')+' — اضغط شرح الآية لقراءة التفسير.';$('#maqamTafsirVerse',panel).textContent=items[i].text}},true);
 return true;
}
if(!init()){const observer=new MutationObserver(()=>{if(init())observer.disconnect()});observer.observe(document.documentElement,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),20000)}
})();