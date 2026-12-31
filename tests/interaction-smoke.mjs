import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
  let pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  if(pathname==='/')pathname='/index.html';
  const file=path.resolve(root,'.'+pathname);
  if(!file.startsWith(root+path.sep)&&file!==path.join(root,'index.html')){res.writeHead(403).end();return;}
  try{const body=fs.readFileSync(file);res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(body)}
  catch{res.writeHead(404).end('Not found')}
});
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const page=await browser.newPage({serviceWorkers:'block'});
const errors=[];
let quranApiOffline=false;
page.on('pageerror',e=>errors.push(e.stack||e.message));
page.on('console',m=>{if(m.type()==='error'&&!/favicon|manifest/i.test(m.text()))errors.push('console: '+m.text())});
await page.route('https://api.alquran.cloud/v1/**',async route=>{
  const u=new URL(route.request().url()),p=u.pathname;
  if(quranApiOffline && p.startsWith('/v1/page/') && p.endsWith('/quran-uthmani')) return route.abort();
  let data={};
  if(p==='/v1/surah')data=Array.from({length:114},(_,i)=>({number:i+1,name:i===0?'الفاتحة':'سورة '+(i+1),numberOfAyahs:i===0?7:5}));
  else if(p==='/v1/surah/1/quran-uthmani')data={number:1,name:'الفاتحة',ayahs:Array.from({length:7},(_,i)=>({numberInSurah:i+1,text:'آية تجريبية '+(i+1)}))};
  else if(p.startsWith('/v1/page/') && p.endsWith('/quran-uthmani')){const pageNo=Number(p.split('/')[3]);data={number:pageNo,ayahs:[{numberInSurah:1,text:'آية تجريبية للصفحة '+pageNo,surah:{number:1,name:'الفاتحة'}}]};}
  else if(/^\/v1\/ayah\/\d+\/quran-uthmani$/.test(p)){const n=Number(p.split('/')[3]);data={number:n,numberInSurah:((n-1)%7)+1,text:'آية اليوم التجريبية',surah:{number:1,name:'الفاتحة'},page:1,juz:1};}
  else if(p.includes('/search/'))data={matches:[{numberInSurah:1,text:'الحمد لله رب العالمين',surah:{number:1,name:'الفاتحة'}}]};
  else data={};
  await route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},contentType:'application/json',body:JSON.stringify({code:200,data})});
});
await page.route('https://api.mp3quran.net/v4/**',async route=>{
  const u=new URL(route.request().url()),p=u.pathname;
  let data={};
  if(p==='/v4/reciters')data={data:Array.from({length:110},(_,i)=>({slug:'test-reciter-'+(i+1),name:'قارئ تجريبي '+(i+1),english_name:'Test Reciter '+(i+1)}))};
  else if(p==='/v4/recitations')data={data:[{code:'mahmoud-husary/r1',style:'murattal',has_ayah_timings:true,coverage:{surahs:[1,2]},riwayahs:[{name:'حَفْص عَن عَاصِم'}]}]};
  else if(p==='/v4/recitations/mahmoud-husary/r1/surahs/1')data={data:{surah:1,files:{original:{url:'https://audio.test/husary-001.mp3'}}}};
  else if(p==='/v4/recitations/mahmoud-husary/r1/surahs/1/ayah-timings')data={data:{ayahs:[[1,0,1000],[2,1000,2000],[3,2000,3000],[4,3000,4000],[5,4000,5000],[6,5000,6000],[7,6000,7000]]}};
  else data={data:[]};
  await route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},contentType:'application/json',body:JSON.stringify(data)});
});

const reciterSampleRate=8000,reciterSampleFrames=800,reciterSampleAudio=Buffer.alloc(44+reciterSampleFrames*2);reciterSampleAudio.write('RIFF',0);reciterSampleAudio.writeUInt32LE(36+reciterSampleFrames*2,4);reciterSampleAudio.write('WAVE',8);reciterSampleAudio.write('fmt ',12);reciterSampleAudio.writeUInt32LE(16,16);reciterSampleAudio.writeUInt16LE(1,20);reciterSampleAudio.writeUInt16LE(1,22);reciterSampleAudio.writeUInt32LE(reciterSampleRate,24);reciterSampleAudio.writeUInt32LE(reciterSampleRate*2,28);reciterSampleAudio.writeUInt16LE(2,32);reciterSampleAudio.writeUInt16LE(16,34);reciterSampleAudio.write('data',36);reciterSampleAudio.writeUInt32LE(reciterSampleFrames*2,40);for(let n=0;n<reciterSampleFrames;n++)reciterSampleAudio.writeInt16LE(Math.round(Math.sin(2*Math.PI*220*n/reciterSampleRate)*2500),44+n*2);
await page.route('https://audio.test/**',route=>route.fulfill({status:200,contentType:'audio/wav',body:reciterSampleAudio}));
await page.addInitScript(()=>{try{if(sessionStorage.getItem('maqamKeepResumeTest')==='1')sessionStorage.removeItem('maqamKeepResumeTest');else localStorage.clear()}catch{}});
await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
const assert=(condition,message)=>{if(!condition)throw new Error(message)};
const navigate=async id=>{if(id==='assessment'){await page.evaluate(()=>window.go&&window.go('home'));await page.locator('.side [data-view="assessment"]').click();return;}await page.evaluate(id=>window.go&&window.go(id),id)};

await page.waitForSelector('#maqamCompletePath',{state:'attached'});
await page.waitForSelector('#maqamDailyAyah',{state:'attached'});
await page.waitForFunction(()=>document.querySelector('#maqamDailyAyah [data-ayah-text]')?.textContent==='آية اليوم التجريبية');
assert((await page.locator('#maqamDailyAyah [data-ayah-meta]').textContent()).includes('الفاتحة'),'Daily ayah must show its surah attribution');
assert(await page.locator('#maqamDailyAyah a[href*="alquran.cloud"]').count()===1,'Daily ayah must attribute the Quran text API source');
await navigate('curriculum');
assert(await page.locator('#curriculum').isVisible(),'Complete curriculum must have its own page');
assert(await page.locator('#mcpStages .mcp-stage').count()===10,'Complete learning path must contain ten ordered stages');
await page.locator('#maqamCompletePath .mcp-stage-picker > summary').click();
assert(await page.locator('#mcpStages [data-stage="0"]').isVisible(),'Stage picker must open before selecting a stage');
await page.locator('#mcpStages [data-stage="0"]').click();
assert(await page.locator('#mcpLesson h2').count()===1,'Selected foundation lesson must render');
for(let i=0;i<3;i++){
  await page.locator('#mcpPracticeDone').check();
  await page.locator('#mcpComplete').click();
}
assert(await page.locator('#mcpQuiz').isVisible(),'Completing all foundation lessons must open the stage quiz');
await page.locator('#mcpQuiz input[name="mcpq0"][value="1"]').check();
await page.locator('#mcpQuiz input[name="mcpq1"][value="2"]').check();
await page.locator('#mcpQuiz input[name="mcpq2"][value="0"]').check();
await page.locator('#mcpSubmit').click();
assert((await page.locator('#mcpResult').textContent()).includes('اجتزت المرحلة'),'Learning path stage quiz did not unlock the next stage');
await page.locator('#mcpResult button').click();
assert(await page.locator('#mcpStages [data-stage="1"]').isEnabled(),'Second stage did not unlock after first stage quiz');

await page.waitForSelector('#maqamFoundationCourse',{state:'attached'});
await page.waitForSelector('#maqamAssessment',{state:'attached'});
await page.locator('#maqamTutorFab').click();
await page.locator('#mtExplainBtn').click();
assert((await page.locator('#mtExplain').textContent()).trim().length>0,'Voice tutor explanation did not render');
await page.locator('#mtNextBtn').click();
await page.locator('#mtClose').click();
for(const id of ['home','learn','identify','imitate','hifz','voice','tajweed','progress','curriculum','studycenter','recitation','audiolab','references','reviewcenter','more']){
  await navigate(id);
  assert(await page.locator('.view.active').first().getAttribute('id')===id,'Navigation failed: '+id);
  assert(await page.locator('.view.active').count()===1,'More than one section is visible after navigation: '+id);
}
await navigate('more');
const moreDestinations=await page.locator('#more .more-tool').evaluateAll(items=>[...new Set(items.map(item=>item.dataset.go).filter(Boolean))]);
const requiredMoreDestinations=['practice','imitate','curriculum','studycenter','recitation','audiolab','references','reviewcenter','maqamAssessment','reciters','agent-team','prayer-times','khatmah','azkar','radio'];
assert(requiredMoreDestinations.every(id=>moreDestinations.includes(id))&&moreDestinations.length===15,'More tools directory must expose fifteen unique destinations including the expert council and daily services; found: '+moreDestinations.join(', '));
await page.locator('#more [data-go="curriculum"]').click();
assert(await page.locator('#curriculum').isVisible(),'More tools directory must open its selected tool');
await navigate('studycenter');
assert(await page.locator('#maqamLearningCenter').isVisible(),'Study center must have its own page');
assert(await page.locator('#lcWeek .lc-day').count()===7,'Study center must show seven days in the weekly planner');
await navigate('assessment');
assert(await page.locator('#maqamAssessment').evaluate(e=>e.classList.contains('active')),'Assessment navigation failed');

await navigate('references');
assert(await page.locator('#maqamReferenceLibrary').count()===1,'Maqam reference library did not render');
assert(await page.locator('#mrlGrid .mrl-card').count()===8,'Reference library must show eight maqamat');
assert(await page.locator('#mrlGrid a[href]').count()===2,'Only the two documented external lessons should be linked');
await page.locator('#mrlSearch').fill('الحجاز');
assert(await page.locator('#mrlGrid .mrl-card').count()===1,'Maqam library search failed');
await page.locator('#mrlSearch').fill('');
await page.locator('#mrlGrid [data-detail="bayati"]').click();
assert(!(await page.locator('#mrl-detail-bayati').evaluate(e=>e.hidden)),'Maqam learning steps did not open');
await page.locator('#mrlGrid [data-upload="bayati"]').click();
const libRate=8000,libFrames=libRate,libWav=Buffer.alloc(44+libFrames*2);
libWav.write('RIFF',0);libWav.writeUInt32LE(36+libFrames*2,4);libWav.write('WAVE',8);libWav.write('fmt ',12);libWav.writeUInt32LE(16,16);libWav.writeUInt16LE(1,20);libWav.writeUInt16LE(1,22);libWav.writeUInt32LE(libRate,24);libWav.writeUInt32LE(libRate*2,28);libWav.writeUInt16LE(2,32);libWav.writeUInt16LE(16,34);libWav.write('data',36);libWav.writeUInt32LE(libFrames*2,40);
for(let n=0;n<libFrames;n++)libWav.writeInt16LE(Math.round(Math.sin(2*Math.PI*180*n/libRate)*3000),44+n*2);
await page.locator('#mrlGrid [data-file="bayati"]').setInputFiles({name:'bayati-reference.wav',mimeType:'audio/wav',buffer:libWav});
assert(await page.locator('#mrl-audio-bayati').evaluate(e=>!e.hidden&&!!e.src),'Local maqam reference player did not load');
assert((await page.locator('#mrl-file-status-bayati').textContent()).includes('لا يُرفع'),'Local-only audio privacy note missing');
await page.locator('#mrlGrid [data-remove="bayati"]').click();
assert(await page.locator('#mrlGrid [data-remove="bayati"]').evaluateAll(nodes=>nodes.every(node=>node.hidden)),'Local maqam reference removal failed');
await navigate('learn');
assert(await page.locator('#academyMaqamAtlas').isVisible(),'The focused maqam atlas must be the single visible maqam learning interface');
assert(!(await page.locator('#maqamList').isVisible()),'Legacy duplicate maqam cards must remain hidden to avoid duplicate learning interfaces');
await page.locator('#amaLevel').selectOption('all');
await page.locator('#amaSearch').fill('');
await page.locator('#amaCards [data-id="bayati"]').click();
assert(!(await page.locator('#amaDetail').evaluate(e=>e.hidden)),'Focused maqam lesson details did not open');

await navigate('tajweed');
await page.waitForFunction(()=>document.querySelector('#tajweed')?.classList.contains('active'));
const foundationButtons=await page.locator('#fcList .fcOpen').count();
console.log('Foundation lesson buttons:',foundationButtons,'tajweed active:',await page.locator('#tajweed').evaluate(e=>e.classList.contains('active')),'fcList:',await page.locator('#fcList').innerHTML().catch(e=>'missing'),'page errors:',errors);
assert(foundationButtons===11,'Foundation course did not render all 11 lesson buttons');
await page.locator('#fcList .fcOpen').first().click();
await page.locator('#fcAnswers button').nth(1).click();
assert(!(await page.locator('#fcComplete').isDisabled()),'Foundation lesson answer did not unlock completion');
await page.locator('#fcComplete').click();

await page.locator('#tajweedModules [data-module]').first().click();
await page.locator('#markTajweedDone').click();
await page.locator('#planNext').click();
await page.locator('#togglePlanDay').click();
await page.locator('#academyNoteText').fill('ملاحظة اختبار');
await page.locator('#saveAcademyNote').click();
assert((await page.locator('#academyNotesList').textContent()).includes('ملاحظة اختبار'),'Tajweed notes save failed');

await navigate('reviewcenter');
assert(await page.locator('#maqamStudyHub').isVisible(),'Review center must have its own page');
await page.locator('#maqamStudyHub [data-tab="marks"]').click();
assert(!(await page.locator('#maqamStudyHub [data-pane="marks"]').evaluate(e=>e.hidden)),'Study hub tab failed');
await page.locator('#shMarkSurah').fill('الفاتحة');
await page.locator('#shAddMark').click();
await page.locator('#maqamStudyHub [data-tab="sessions"]').click();
await page.locator('#shSurah').fill('الفاتحة');
await page.locator('#shSaveSession').click();
assert((await page.locator('#shSessionList').textContent()).includes('الفاتحة'),'Study session save failed');

await navigate('assessment');
await page.locator('#assessmentStages [data-exam="tajweed"]').click();
const radios=page.locator('#examPanel input[type="radio"]');
const count=await radios.count();
for(let i=0;i<count;i+=4)await radios.nth(i).check();
await page.locator('#submitExam').click();
assert((await page.locator('#examPanel').textContent()).includes('نتيجة الاختبار'),'Assessment submit failed');

await navigate('tajweed');
await page.locator('#alGroups button').first().click();
await page.locator('#alPractice').click();
await page.locator('#alNote').fill('اختبار');
await page.locator('#alSave').click();
await page.locator('#qualityCards .openQuality').first().click();
await page.locator('#qualityNote').fill('تدريب');
await page.locator('#qualityDone').check();
await page.locator('#saveQuality').click();

await navigate('recitation');
assert(await page.locator('#recitationStudio').isVisible(),'Recitation studio must have its own page');
await page.locator('#loadSurah').click();
await page.waitForFunction(()=>document.querySelector('#quranStatus')?.textContent.includes('تم عرض'));
await page.locator('#loadMushafPage').click();
await page.waitForFunction(()=>document.querySelector('#mushafPageStatus')?.textContent.includes('الصفحة 1'));
await page.locator('#recitationStudio .maqam-review-fold > summary').click();
await page.locator('#addAyahReview').click();
assert((await page.locator('#ayahReviewList').textContent()).includes('الفاتحة'),'Ayah review add failed');

// Download all 604 page records and prove the last page opens without the Quran API.
await page.locator('#downloadMushafPages').click();
await page.waitForFunction(()=>document.querySelector('#mushafPageStatus')?.textContent.includes('اكتمل حفظ صفحات المصحف الـ604'),{timeout:45000});
const cachedPageCount=await page.evaluate(()=>new Promise((resolve,reject)=>{const req=indexedDB.open('maqam-quran-cache-v1',2);req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result;if(!db.objectStoreNames.contains('pages')){resolve(0);return}const count=db.transaction('pages').objectStore('pages').count();count.onsuccess=()=>resolve(count.result);count.onerror=()=>reject(count.error)}}));
assert(cachedPageCount===604,'Offline Mushaf download did not cache all 604 pages; found '+cachedPageCount);
quranApiOffline=true;
await page.locator('#mushafPage').selectOption('604');
await page.locator('#loadMushafPage').click();
await page.waitForFunction(()=>document.querySelector('#mushafPageStatus')?.textContent.includes('الصفحة 604'));
assert((await page.locator('#mushafPageView').textContent()).includes('آية تجريبية للصفحة 604'),'Last Mushaf page did not load from local IndexedDB while API was offline');

// Visual maqam route and guided memorization path.
await navigate('audiolab');
assert(await page.locator('#maqamVisualStudio').count()===1,'Visual maqam studio did not render');
assert(await page.locator('#maqamVisualStudio').isVisible(),'Visual maqam studio must be visible in the audio analysis workspace');
assert(await page.locator('#mvsChart').count()===1,'Pitch route chart missing');
assert((await page.locator('#mvsTargetPath').getAttribute('d')).startsWith('M'),'Maqam guide path was not drawn');
await page.locator('#mvsMaqam').selectOption('hijaz');
assert((await page.locator('#mvsChartName').textContent()).includes('الحجاز'),'Visual maqam selection did not update');
await page.locator('#mvsNext').click();
assert((await page.locator('#mvsStepCount').textContent()).includes('٢'),'Visual maqam practice steps did not advance');
await navigate('hifz');
assert(await page.locator('#mvsHifzPath').count()===1,'Guided memorization roadmap missing');
await page.locator('#mvsHifzDone').click();
assert((await page.locator('#mvsHifzProgress').textContent()).includes('١'),'Memorization roadmap progress did not update');
await navigate('audiolab');
assert(await page.locator('#audiolab').evaluate(e=>e.classList.contains('active')),'Live audio lab must have its own page');

// Live audio lab: UI, tone examples, microphone capture, and local recording.
assert(await page.locator('#liveAudioCoach').count()===1,'Live audio coach did not render');
assert(await page.locator('#liveAudioCoach').isVisible(),'Live audio coach must be visible in the voice lab');
assert(await page.locator('#lacMaqamPanel').count()===1,'Live maqam monitor did not render');
assert(await page.locator('#lacSpectrum').count()===1,'Live audio spectrum display did not render');
assert(await page.locator('.lac-example-grid').count()===1,'Verified specialist audio lessons did not render');
assert(await page.locator('.lac-load-example').count()===2,'Specialist lesson play controls missing');
assert(await page.locator('#lacRegisterTarget').count()===1,'Live register guide did not render');
assert(await page.locator('#lacReferenceFile').count()===1,'Local reference audio input did not render');
assert(await page.locator('#lacConfidence').count()===1,'Pitch clarity metric did not render');
await page.locator('.lac-load-example').first().click();
assert(await page.locator('.lac-example iframe').count()===1,'Specialist lesson player did not load on demand');
await page.locator('#lacTarget').selectOption('hijaz');
await page.locator('#lacRegisterTarget').selectOption('qarar');
assert((await page.locator('#lacRegisterAdvice').textContent()).length>0,'Register guidance missing');
assert((await page.locator('#lacTargetHint').textContent()).includes('الحجاز'),'Maqam practice guidance did not update');
const sampleRate=44100,frameCount=sampleRate*2,wav=Buffer.alloc(44+frameCount*2);
wav.write('RIFF',0);wav.writeUInt32LE(36+frameCount*2,4);wav.write('WAVE',8);wav.write('fmt ',12);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(sampleRate,24);wav.writeUInt32LE(sampleRate*2,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(frameCount*2,40);
for(let i=0;i<frameCount;i++)wav.writeInt16LE(Math.round(Math.sin(2*Math.PI*220*i/sampleRate)*5000),44+i*2);
await page.locator('#lacReferenceFile').setInputFiles({name:'reference.wav',mimeType:'audio/wav',buffer:wav});
await page.locator('#lacAnalyzeReference').click();
await page.waitForFunction(()=>document.querySelector('#lacReferenceStatus')?.textContent.includes('تم تحليل'),{timeout:10000});
assert(await page.locator('#lacReferenceAudio').evaluate(e=>!e.hidden),'Local reference player did not appear');
assert(await page.locator('#lacClearReference').isEnabled(),'Reference clear control did not enable');
await page.locator('#lacClearReference').click();
assert((await page.locator('#lacReferenceStatus').textContent()).includes('إزالة المرجع'),'Reference removal did not complete');
await page.locator('#liveAudioCoach [data-tone="196"]').click();
assert(await page.locator('#lacObjectiveTests').isVisible(),'Practical live audio tests must be visible in the main lab');
assert(await page.locator('#lacTestSteady').count()===1,'Steady-pitch test control missing');
assert(await page.locator('#lacTestGlide').count()===1,'Register-transition test control missing');
assert(await page.locator('#lacTestSignal').count()===1,'Signal quality test control missing');
assert(await page.locator('.side [data-view="audiolab"]').count()===1,'Main navigation must open the actual live audio lab');
assert(await page.locator('.bottomnav [data-view="audiolab"]').count()===1,'Mobile navigation must open the actual live audio lab');
await page.locator('#lacStart').click();
await page.waitForFunction(()=>document.querySelector('#lacState')?.textContent==='الميكروفون يعمل',{timeout:8000});
await page.locator('#lacTestSteady').click();
await page.waitForFunction(()=>document.querySelector('#lacTestResult')?.textContent.includes('العينات الصالحة'),{timeout:12000});
assert((await page.locator('#lacTestResult').textContent()).includes('متوسط الطبقة'),'Steady-pitch test must calculate frequency measurements');
await page.locator('#lacTestGlide').click();
await page.waitForFunction(()=>document.querySelector('#lacTestResult')?.textContent.includes('العودة'),{timeout:14000});
assert((await page.locator('#lacTestResult').textContent()).includes('الجواب'),'Register transition test must report all four stages');
await page.locator('#lacTestSignal').click();
await page.waitForFunction(()=>document.querySelector('#lacTestResult')?.textContent.includes('متوسط مستوى الإشارة'),{timeout:10000});
assert((await page.locator('#lacTestResult').textContent()).includes('عينات الطبقة الصالحة'),'Signal test must report captured signal measurements');
assert(await page.locator('#lacPracticalTraining').count()===1,'Practical voice training room did not render');
assert(await page.locator('#lacDrillType option').count()===4,'Four guided practical drills are not available');
await page.locator('#lacDrillType').selectOption('steady');
await page.locator('#lacDrillStart').click();
assert((await page.locator('#lacDrillPhase').textContent()).includes('جارٍ التدريب'),'Guided drill did not start');
await page.waitForTimeout(700);
assert((await page.locator('#lacDrillProgress').evaluate(e=>parseFloat(e.style.width)))>0,'Guided drill timer did not progress');
await page.locator('#lacDrillPause').click();
assert((await page.locator('#lacDrillPhase').textContent()).includes('جاهز'),'Guided drill did not pause');
await page.locator('#lacDrillStart').click();
await page.locator('#lacDrillReset').click();
assert((await page.locator('#lacDrillClock').textContent()).startsWith('00:00'),'Guided drill reset failed');
assert(await page.locator('#lacLivePitch').count()===1,'Large live pitch readout missing');
await page.waitForTimeout(900);
assert((await page.locator('#mvsUserPath').getAttribute('d')).length>0,'Live user pitch trace did not appear in the visual chart');
await page.locator('#lacStop').click();
await page.waitForFunction(()=>document.querySelector('#lacDownload')?.disabled===false,{timeout:8000});
assert(await page.locator('#lacPlayback').evaluate(e=>!e.hidden),'Processed local audio playback did not appear');
await navigate('recitation');
await page.locator('#recitationStudio details.maqam-reader-fold').filter({has:page.locator('#startRecitation')}).locator('summary').click();
assert(await page.locator('#startRecitation').isVisible(),'Main recitation recorder must remain in the dedicated Mushaf workspace');
await page.locator('#startRecitation').click();
await page.waitForFunction(()=>document.querySelector('#micState')?.textContent.includes('معالجة خفيفة'),{timeout:8000});
assert((await page.locator('#mixerState').textContent()).includes('يُطبّق'),'Mixer did not report active processing during recording');
await page.waitForTimeout(500);
await page.locator('#stopRecitation').click();
await page.waitForFunction(()=>document.querySelector('#downloadRecitation')?.disabled===false,{timeout:8000});
assert((await page.locator('#mixerState').textContent()).includes('جاهز'),'Mixer state did not reset after recording');
assert(await page.locator('#recitationPlayback').evaluate(e=>!e.hidden),'Enhanced main recitation recording did not become playable');
for(const id of ['mixerGain','mixerPresence','mixerCompression','mixerThreshold','mixerLow','mixerAir','mixerWindCut','mixerNoise','mixerReset']) assert(await page.locator('#'+id).count()===1,'Missing recording mixer control: '+id);
await page.locator('#mixerGain').evaluate(e=>{e.value='3';e.dispatchEvent(new Event('input',{bubbles:true}))});
assert((await page.locator('#mixerGainValue').textContent()).includes('3.0'),'Mixer gain readout did not update');
await page.locator('#mixerPresence').evaluate(e=>{e.value='2';e.dispatchEvent(new Event('input',{bubbles:true}))});
assert((await page.locator('#mixerPresenceValue').textContent()).includes('2.0'),'Mixer presence readout did not update');
await page.locator('#mixerWindCut').evaluate(e=>{e.value='150';e.dispatchEvent(new Event('input',{bubbles:true}))});
assert((await page.locator('#mixerWindCutValue').textContent()).includes('150 Hz'),'High-pass filter control did not update');
await page.locator('#mixerReset').click();
assert((await page.locator('#mixerGainValue').textContent()).includes('0.0'),'Mixer reset did not restore neutral gain');
assert(await page.locator('#exportMasterWav').isEnabled(),'Mastering export did not unlock after recording');
await page.locator('#trimStart').fill('0');
await page.locator('#trimEnd').fill('0.25');
await page.locator('#masterFormat').selectOption('44100');
const wavDownloadPromise=page.waitForEvent('download');
await page.locator('#exportMasterWav').click();
const wavDownload=await wavDownloadPromise;
assert(wavDownload.suggestedFilename().endsWith('.wav'),'Mastering export did not create a WAV file');
const wavPath=await wavDownload.path();
assert(wavPath&&fs.statSync(wavPath).size>44,'Mastering WAV file is empty or incomplete');
assert(fs.readFileSync(wavPath).subarray(0,4).toString()==='RIFF','Mastering output is not a valid RIFF/WAV container');
assert((await page.locator('#masteringState').textContent()).includes('تم تجهيز'),'Mastering status did not confirm WAV export');



// Local expert council: nine clearly labelled specialist guides with explicit routing.
await navigate('agent-team');
assert(await page.locator('#agent-team').evaluate(e=>e.classList.contains('active')),'Expert council view did not open');
assert(await page.locator('#agent-team .expert-row').count()===9,'Expert council must render nine specialist roles');
await page.locator('#agent-team [data-expert="maqam"]').click();
assert(await page.locator('#maqamExpertReader.is-open').isVisible(),'Maqam expert details did not open');
assert((await page.locator('#maqamExpertTitle').textContent()).includes('المقامات'),'Maqam expert title is missing');
await page.locator('#maqamExpertGo').click();
assert(await page.locator('#learn').evaluate(e=>e.classList.contains('active')),'Maqam expert did not route to the maqam school');



await page.evaluate(()=>window.go&&window.go('reciters'));
assert(await page.locator('#reciters').evaluate(e=>e.classList.contains('active')),'Reciter practice page did not open');
assert(await page.locator('#mrpReciter option').count()===8,'Known reciter catalogue must render');
await page.waitForFunction(()=>document.querySelectorAll('#mrpStyle option').length>0,{timeout:10000});
await page.locator('#mrpLoad').click();
await page.waitForFunction(()=>document.querySelector('#mrpVerses')?.children.length===7,{timeout:10000});
assert((await page.locator('#mrpSource').textContent()).includes('MP3Quran API'),'Reciter source attribution missing');
await page.locator('#mrpVerses [data-verse="2"]').click();
assert((await page.locator('#mrpCurrentAyah').textContent()).includes('الآية 3'),'Ayah selection did not update current verse');
assert(await page.locator('#maqamSegmentTrainer').isVisible(),'Manual phrase segment trainer must appear in reciter practice');
for(const id of ['mstStart','mstEnd','mstCount','mstSpeed','mstMarkStart','mstMarkEnd','mstPlay','mstStop']) assert(await page.locator('#'+id).count()===1,'Missing segment trainer control: '+id);
await page.locator('#mstStart').fill('0.2');
await page.locator('#mstEnd').fill('0.8');
await page.locator('#mstCount').selectOption('3');
await page.locator('#mstSpeed').selectOption('0.85');
await page.locator('#mstStop').click();
assert((await page.locator('#mstStatus').textContent()).includes('إيقاف'),'Segment trainer stop action did not respond');

await navigate('reviewcenter');
assert(await page.locator('#reviewcenter').evaluate(e=>e.classList.contains('active')),'Review management must open in its dedicated review center');
assert(await page.locator('#maqamReviewManager').count()===1,'Review management center must render in its dedicated page');
await page.evaluate(()=>localStorage.setItem('maqamAyahReview_v1',JSON.stringify([{surah:1,surahName:'الفاتحة',ayah:1,type:'مخرج حرف',note:'اختبار مراجعة',createdAt:new Date().toISOString(),dueAt:new Date().toISOString(),status:'جديد'}])));
await page.locator('#mrmRefresh').click();
await page.waitForFunction(()=>document.querySelector('#mrmTotal')?.textContent.includes('1 موضع'));
assert(await page.locator('#mrmList .mrm-row').count()===1,'Review manager must show newly saved review item');
await page.locator('#mrmSearch').fill('لا يوجد تطابق');
assert((await page.locator('#mrmList').textContent()).includes('لا توجد مواضع مطابقة'),'Review search filter did not apply');
await page.locator('#mrmSearch').fill('');
page.once('dialog',dialog=>dialog.accept());
await page.locator('#mrmList [data-remove]').click();
await page.waitForFunction(()=>document.querySelector('#mrmTotal')?.textContent.includes('0 موضع'));
await page.evaluate(()=>localStorage.setItem('maqamAyahReview_v1',JSON.stringify([{surah:1,surahName:'الفاتحة',ayah:2,type:'حفظ',note:'اختبار الجدولة التكيفية',createdAt:new Date().toISOString(),dueAt:new Date().toISOString(),status:'جديد'}])));
await page.locator('#mrmRefresh').click();
await page.locator('#mrmList [data-grade="3"]').click();
const adaptiveReview=await page.evaluate(()=>JSON.parse(localStorage.getItem('maqamAyahReview_v1'))[0]);
assert(adaptiveReview.lastRecall===3&&adaptiveReview.intervalDays===4&&adaptiveReview.repetitions===1,'Adaptive review rating did not schedule the next interval');
assert(Date.parse(adaptiveReview.dueAt)>Date.now(),'Adaptive review due date was not moved into the future');
await page.locator('#mrmList [data-grade="1"]').click();
const resetReview=await page.evaluate(()=>JSON.parse(localStorage.getItem('maqamAyahReview_v1'))[0]);
assert(resetReview.intervalDays===1&&resetReview.repetitions===0,'Difficult recall must reset the interval safely');
await page.evaluate(()=>localStorage.removeItem('maqamAyahReview_v1'));

await navigate('home');
assert(await page.locator('#maqamDashboard').isVisible(),'Professional learning dashboard must render');
assert(/^\d+%$/.test((await page.locator('#maProgressValue').textContent()).trim()),'Progress ring must display a valid percentage');
await page.locator('#maqamDashboard [data-go="tajweed"]').first().click();
assert(await page.locator('#tajweed').isVisible(),'Dashboard path must navigate to Tajweed');
await navigate('home');
assert(await page.locator('#academyGlobalSearch').isVisible(),'Global academy search must be visible');
await page.locator('#agsQuery').fill('مصحف');
assert(await page.locator('#agsResults .ags-result').count()>0,'Global academy search must return matching learning sections');
await page.locator('#agsResults .ags-result').first().click();
assert(await page.locator('.view.active').first().getAttribute('id')==='hifz','Global search must open the relevant Quran memorization section');
await navigate('home');
await page.locator('#agsQuery').fill('مواقيت الصلاة');
assert(await page.locator('#agsResults .ags-result').count()>0,'Global search must discover dynamically added prayer services');
await page.locator('#agsResults .ags-result').first().click();
assert(await page.locator('.view.active').first().getAttribute('id')==='prayer-times','Global search must open the prayer times service');

await navigate('reciters');
await page.locator('#mrpRefresh').click();
await page.waitForFunction(()=>document.querySelector('#mrpCatalogStatus')?.textContent.includes('100 قارئًا') && document.querySelectorAll('#mrpReciter option').length===100);
assert(await page.locator('#mrpReciter option').count()===100,'Reciter directory must cap the visible live catalogue at 100 entries');
await page.locator('#mrpReciterSearch').first().fill('قارئ تجريبي 42');
assert(await page.locator('#mrpReciter option').count()===1,'Reciter directory search must filter the live catalogue');
assert((await page.locator('#mrpReciter option').first().textContent()).includes('42'),'Reciter search returned the wrong result');
await page.locator('#mrpReciterSearch').first().fill('');
await page.setViewportSize({width:390,height:844});
await page.reload({waitUntil:'domcontentloaded'});
await page.waitForSelector('#maqamFoundationCourse',{state:'attached'});
for(const id of ['home','learn','identify','imitate','hifz','progress','practice','prayer-times','khatmah','azkar','radio','reciters']){
  await navigate(id);
  assert(await page.locator('.view.active').first().getAttribute('id')===id,'Mobile navigation failed: '+id);
}

await navigate('learn');
assert(await page.locator('#academyMaqamAtlas').isVisible(),'Expanded maqam atlas must render');
assert(await page.locator('#amaCards .ama-card').count()===8,'Maqam atlas must contain eight maqam profiles');
await page.locator('#amaCards [data-id="bayati"]').click();
assert(await page.locator('#amaDetail').isVisible(),'Maqam lesson detail must open');
assert((await page.locator('#amaDetail').textContent()).includes('تدريب الأذن'),'Maqam lesson must include ear-training steps');
await page.locator('#amaDetail input[name="ama-check"][value="yes"]').check();
await page.locator('#amaComplete').click();
assert((await page.locator('#amaStatus').textContent()).includes('حُفظ'),'Maqam lesson progress must save locally');
await page.locator('#amaSearch').fill('الحجاز');
assert(await page.locator('#amaCards .ama-card').count()===1,'Maqam atlas search must filter profiles');
await page.locator('#amaSearch').fill('');
await page.locator('#amaLevel').selectOption('متقدم');
assert(await page.locator('#amaCards .ama-card').count()===1,'Maqam atlas level filter must work');

await navigate('home');
await page.locator('#maqamDashboard [data-go="practice"]').click();
assert(await page.locator('#practice').evaluate(e=>e.classList.contains('active')),'Guided practice route must open from the dashboard');
assert(await page.locator('#maqamGuidedPractice').isVisible(),'Guided practice studio must render');
await page.locator('#mgpTrack').selectOption('maqam');
await page.locator('#mgpDuration').selectOption('10');
await page.locator('#mgpGoal').fill('اختبار جلسة المقامات');
await page.locator('#mgpStart').click();
assert(await page.locator('#mgpSession').isVisible(),'Guided practice session did not start');
assert((await page.locator('#mgpStageTitle').textContent()).includes('استحضار'),'Guided practice first step is missing');
await page.locator('#mgpPause').click();
assert((await page.locator('#mgpPause').textContent()).includes('استئناف'),'Guided practice pause action failed');
await page.locator('#mgpPause').click();
assert((await page.locator('#mgpPause').textContent()).includes('إيقاف'),'Guided practice resume action failed');
await page.locator('#mgpResetTimer').click();
for(let i=0;i<5;i++)await page.locator('#mgpNext').click();
assert(await page.locator('#mgpComplete').isVisible(),'Guided practice completion screen did not appear');
await page.locator('#mgpReflection').fill('تم اختبار مسار التدريب وحفظ الملاحظة.');
await page.locator('#mgpSave').click();
const guidedHistory=await page.evaluate(()=>JSON.parse(localStorage.getItem('maqamGuidedPractice_v1')||'[]'));
assert(guidedHistory.length===1&&guidedHistory[0].track==='maqam','Guided practice session did not persist locally');
assert((await page.locator('#minutesCount').textContent()).trim()==='10','Guided practice minutes must update the academy progress dashboard');
assert((await page.locator('#mgpHistory').textContent()).includes('اختبار جلسة المقامات'),'Guided practice history did not render');
page.once('dialog',dialog=>dialog.accept());
await page.locator('#mgpClear').click();
assert(await page.evaluate(()=>JSON.parse(localStorage.getItem('maqamGuidedPractice_v1')||'[]').length===0),'Guided practice history clear action failed');

// Reference-inspired daily services: prayer calculation, local khatma and tasbih.
await navigate('khatmah');
await page.locator('#mpsKDays').selectOption('30');
await page.locator('#mpsKStart').fill('600');
await page.locator('#mpsKCreate').click();
const referenceKhatmahPlan=await page.evaluate(()=>JSON.parse(localStorage.getItem('maqamKhatmah_v1')||'null'));
assert(referenceKhatmahPlan&&referenceKhatmahPlan.schedule.length===30,'Khatmah plan must create the requested number of days');
assert(referenceKhatmahPlan.schedule.reduce((n,d)=>n+d.count,0)===604,'Khatmah plan must distribute all 604 pages');
assert(referenceKhatmahPlan.schedule[0].ranges[0][0]===600,'Khatmah plan must respect the selected start page');
await page.locator('#mpsKPlan [data-kday="1"]').check();
assert((await page.locator('#mpsKSummary').textContent()).includes('١ / ٣٠'),'Khatmah completion must update immediately');
await navigate('azkar');
await page.locator('#mpsZTap').click();
assert((await page.locator('#mpsZDisplay').textContent()).trim()==='١','Tasbih counter must increment');
assert((await page.evaluate(()=>JSON.parse(localStorage.getItem('maqamTasbih_v1')||'{}').count))===1,'Tasbih count must persist locally');
await page.route('https://api.aladhan.com/**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({code:200,data:{timings:{Fajr:'04:30',Sunrise:'05:55',Dhuhr:'11:50',Asr:'15:10',Maghrib:'17:45',Isha:'19:00'},date:{readable:'31 Dec 2026'},meta:{timezone:'Africa/Cairo'}}})}));
await navigate('prayer-times');
await page.locator('#mpsPrayerForm button[type="submit"]').click();
await page.waitForFunction(()=>document.querySelector('#mpsPrayerStatus')?.textContent.includes('تم تحديث'));
assert((await page.locator('#mpsPrayerTimes').textContent()).includes('04:30'),'Prayer times must render the returned daily timings');
await navigate('radio');
assert(await page.locator('#radio a[href="https://misrquran.gov.eg/home"]').count()===1,'Radio screen must link to the official broadcaster without rehosting its stream');
await navigate('home');
assert(await page.locator('#maqamPlatformServices .mps-home-grid button').count()===4,'Home must expose the four daily service shortcuts');

// Home resume card must recover the last saved Mushaf and ayah positions.
await page.evaluate(()=>{localStorage.setItem('maqamQuranPosition',JSON.stringify({surah:18,ayah:1}));localStorage.setItem('maqamMushafPosition',JSON.stringify({page:293}));sessionStorage.setItem('maqamKeepResumeTest','1')});
await page.reload({waitUntil:'domcontentloaded'});
await page.waitForSelector('#mpsResumeReading');
assert((await page.locator('#mpsResumeTitle').textContent()).includes('استأنف'),'Home must offer to resume the last reading position');
assert((await page.locator('#mpsResumeDetail').textContent()).includes('٢٩٣'),'Home resume card must show the saved Mushaf page');
assert((await page.locator('#mpsResumeDetail').textContent()).includes('١٨'),'Home resume card must show the saved surah number');
await page.locator('#mpsResumeReading [data-go="recitation"]').click();
assert(await page.locator('#recitation').evaluate(e=>e.classList.contains('active')),'Resume card must open the dedicated Mushaf reader');
await page.waitForFunction(()=>document.querySelector('#mushafPage')?.value==='293');
assert(errors.length===0,'Browser JavaScript errors:\n'+errors.join('\n'));
console.log('PASS: navigation, lessons, quizzes, tajweed, study hub, assessment, articulation, skills lab, Quran loading, review actions, live audio capture, and guided practice workflow.');
await browser.close();
server.close();
