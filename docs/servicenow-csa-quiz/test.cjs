// Run from repository root: node docs/servicenow-csa-quiz/test.cjs
// Pure-JS regression suite. Does not replace real-browser or PDI testing.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const base=__dirname;
const content=fs.readFileSync(path.join(base,'content.js'),'utf8');
const html=fs.readFileSync(path.join(base,'index.html'),'utf8');
const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const pre=`const els={};const document={getElementById:id=>els[id]||(els[id]={innerHTML:'',textContent:'',value:'',checked:false}),addEventListener:()=>{}};const localStorage={getItem:()=>null,setItem:()=>{}};const window={scrollTo:()=>{}};const alert=()=>{};const confirm=()=>true;const setInterval=()=>1;const clearInterval=()=>{};`;
const checks=`
const errors=[];
for(const t of tabs.map(x=>x[0])){try{tab=t;render();if(!app.innerHTML)errors.push(t+' empty')}catch(e){errors.push(t+': '+e.message)}}
for(const [id] of simulations){try{simId=id;sim()}catch(e){errors.push(id+': '+e.message)}}
const objectiveIds=domains.flatMap(d=>d.tasks.map(t=>t.id));
const coverage=objectiveIds.filter(id=>questions.some(q=>q.c2===id)&&lessons.some(l=>l.id===id)).length;
const invalid=questions.filter(q=>!q.a.length||q.a.some(i=>!Number.isInteger(i)||i<0||i>=q.o.length)||new Set(q.a).size!==q.a.length||q.x.length!==q.o.length||!objectiveIds.includes(q.c2)||!q.u).length;
const sample=weighted(), allocation=domains.map(d=>sample.filter(q=>q.c2.startsWith(d.n+'.')).length);
start('exam'); const first=session.items.map(q=>q.id);session.items.forEach(q=>session.answers[q.id]=q.a.slice());finish();const perfect=app.innerHTML.includes('100%');
const next=weighted(),overlap=next.filter(q=>first.includes(q.id)).length;
simId='knowledge';$('contributor').checked=true;$('articledeny').checked=true;$('applyarticle').checked=false;simUpdate();const contributor=$('simresult').innerHTML.includes('ALLOWED');$('applyarticle').checked=true;simUpdate();const restrict=$('simresult').innerHTML.includes('DENIED');
simId='query';$('grouping').value='Active AND (High OR Medium)';simUpdate();const queryA=$('simresult').innerHTML.includes('2 matches');$('grouping').value='(Active AND High) OR Medium';simUpdate();const queryB=$('simresult').innerHTML.includes('3 matches');
simId='clone';$('excludeSource').checked=true;$('preserveTarget').checked=true;simUpdate();const clone=$('simresult').innerHTML.includes('Source rows excluded')&&$('simresult').innerHTML.includes('target data reapplied');
simId='saveform';$('saveaction').value='Insert and Stay';simUpdate();const form=$('simresult').innerHTML.includes('CREATE new record');
simId='analytics';$('dept').value='HR';simUpdate();const analytics=$('simresult').innerHTML.includes('4 incidents')&&$('simresult').innerHTML.includes('18 records');
simId='va';$('human').checked=false;$('topicmatch').checked=false;$('searchfallback').checked=true;simUpdate();const va=$('simresult').innerHTML.includes('AI Search fallback');
simId='eventrec';$('recipient1').checked=true;$('readparm1').checked=true;$('creator').checked=true;$('sendcreator').checked=false;simUpdate();const excluded=$('simresult').innerHTML.includes('Sam')&&!$('simresult').innerHTML.includes('Alex');$('sendcreator').checked=true;simUpdate();const included=$('simresult').innerHTML.includes('Alex, Sam');
simId='catpolicy';$('ordera').value='100';$('orderb').value='150';simUpdate();const mandatory=$('simresult').innerHTML.includes('Mandatory');$('ordera').value='200';simUpdate();const optional=$('simresult').innerHTML.includes('Optional');
simId='preview';$('appavailable').checked=true;$('previewdone').checked=true;$('conflictfree').checked=false;simUpdate();const blocked=$('simresult').innerHTML.includes('BLOCKED');$('conflictfree').checked=true;simUpdate();const ready=$('simresult').innerHTML.includes('READY');
const oldCount=saved.mocks.length;finish();const idempotent=saved.mocks.length===oldCount;start('exam');const unseenCount=session.unseenAtStart.length,viewed=!!saved.seen[session.items[0].id];const missedId=session.items[59].id;session.items.slice(0,59).forEach(q=>session.answers[q.id]=q.a.slice());finish();const missed=saved.answers[missedId]===false,history=saved.mocks.at(-1).correct===59&&saved.mocks.at(-1).unseen===unseenCount;tab='mastery';render();const historyRendered=app.innerHTML.includes('59/60');
const coreOnly=weighted().every(q=>!q.supplementary);start('supplementary');const optionalOnly=session.items.length===questions.filter(q=>q.supplementary).length&&session.items.every(q=>q.supplementary);const stemUnique=new Set(questions.map(q=>q.q.trim().toLowerCase())).size;const explanationsComplete=questions.every(q=>q.e&&q.x.every(x=>typeof x==='string'&&x.trim().length>0));const sourceURLs=questions.every(q=>q.u.startsWith('https://')&&q.u.split('/')[2].endsWith('.servicenow.com'));const snapshotSeen={...saved.seen},snapshotAnswers={...saved.answers};saved.seen={};saved.answers={};const fullFreshCapacity=freshCapacity(),allFreshIds=new Set();let repeatedFresh=0,invalidFreshAllocation=0;for(let i=0;i<fullFreshCapacity;i++){const pool=weighted(true);if(pool.length!==60||JSON.stringify(domains.map(d=>pool.filter(q=>q.c2.startsWith(d.n+'.')).length))!=='[4,6,12,12,18,8]')invalidFreshAllocation++;for(const q of pool){if(allFreshIds.has(q.id))repeatedFresh++;allFreshIds.add(q.id);saved.seen[q.id]=true}}const fullFreshExhausted=freshCapacity()===0&&weighted(true).length===0;saved.seen=snapshotSeen;saved.answers=snapshotAnswers;const beforeStrict=freshCapacity();const strictPool=weighted(true);const strictAllFresh=strictPool.length===60&&strictPool.every(q=>!seen(q));start('strict');const strictMode=session.mode==='exam'&&session.unseenAtStart.length===60;session.items.forEach(q=>session.answers[q.id]=q.a.slice());finish();const strictDecrement=freshCapacity()===beforeStrict-1;tab='mastery';render();const topicReadiness=app.innerHTML.includes('Objective readiness')&&app.innerHTML.includes('5.2 Application/Access Control');coreQuestions.filter(q=>q.c2.startsWith('2.')).forEach(q=>saved.seen[q.id]=true);const strictBlocked=weighted(true).length===0&&freshCapacity()===0;const regularStillAvailable=weighted().length===60;
simId='aclgrant';$('restrict').checked=true;$('grantstate').value='absent';simUpdate();const aclDefaultAllow=$('simresult').innerHTML.includes('ALLOWED');$('grantstate').value='fail';simUpdate();const aclPositiveFail=$('simresult').innerHTML.includes('DENIED');$('grantstate').value='pass';simUpdate();const aclPositivePass=$('simresult').innerHTML.includes('ALLOWED');$('restrict').checked=false;simUpdate();const aclRestrictionFail=$('simresult').innerHTML.includes('DENIED');
domain=0;tab='learn';render();const lessonVisualCount=(app.innerHTML.match(/<figure class="diagram"/g)||[]).length;const allObjectiveModels=domains.flatMap(d=>d.tasks).every(t=>visualModels[t.id]&&visualDiagram(t.id).includes('Remember')&&visualDiagram(t.id).includes('diagram-stage'));const layoutTypes=new Set(Object.values(visualModels).map(v=>v[0])).size;const specialModels=['1.1','1.2','1.4','2.3','3.1','3.2','3.3','3.7','4.2','4.3','5.1','5.2','5.3','5.4','6.1','6.2'].every(id=>specialDiagram(id).length>0);tab='overview';render();const premiumOverview=app.innerHTML.includes('Build a mental model')&&app.innerHTML.includes('data-resume-learn');tab='sim';render();const simulationLibrary=simGroups.flatMap(g=>g[1]);const completeSimLibrary=simulationLibrary.length===simulations.length&&new Set(simulationLibrary).size===simulations.length&&simulations.every(s=>simulationLibrary.includes(s[0]));tab='tables';render();const richHighYield=Object.keys(CSA_HIGH_YIELD).every(k=>highYieldVisuals[k]&&visualModels[highYieldVisuals[k]])&&(app.innerHTML.match(/<figure class="diagram"/g)||[]).length===Object.keys(CSA_HIGH_YIELD).length;
const studioLinks=CSA_GLOSSARY.every((g,i)=>relatedLessons(i).length>0)&&Object.values(conceptGroups).flat().every(i=>CSA_GLOSSARY[i]);const allConceptStrips=taskIndex.every(t=>conceptStrip(t.id).includes('data-concept'));const conceptLookup=conceptId('ACL')===93&&conceptId('Service instance')===107;const planDate=daysToExam('2027-01-01','2026-12-13')===19&&daysToExam('2027-02-30','2026-12-13')===null;const audioDefault=!studio.audio&&!studio.music;const studioSeen={...saved.seen},studioAnswers={...saved.answers},studioMocks=saved.mocks.slice();saved.seen={};saved.answers={};saved.mocks=[];const initialPlan=planMetrics('2027-01-12','2026-12-13');let planUsed=new Set();for(let i=0;i<25;i++){const pool=planPracticePool(5,40);pool.forEach(q=>{planUsed.add(q.id);saved.seen[q.id]=true})}const planReservation=freshCapacity()>=3;const planMath=initialPlan.days===30&&initialPlan.workDays===28&&initialPlan.practiceQuestions===Math.max(0,initialPlan.remainingQuestions-180)&&initialPlan.perDay===Math.ceil(initialPlan.workMinutes/28);saved.seen=studioSeen;saved.answers=studioAnswers;saved.mocks=studioMocks;const bespokeCount=Object.keys(visualModels).filter(id=>specialDiagram(id)).length;
const allBespoke=Object.keys(visualModels).every(id=>specialDiagram(id).length>0);const microChecks=Object.keys(visualModels).filter(id=>specialDiagram(id).includes('data-mini-check=')).length;const microCorrect=Object.entries(miniAnswerKey).every(([id,[correct]])=>miniResponse(id,correct).correct&&!miniResponse(id,(correct+1)%3).correct);const scopeLinks=['Personalise','Configure','Customise'].every(k=>conceptId(k)!==null&&relatedLessons(conceptId(k)).some(t=>t.id==='2.2'));const compactScope=visualDiagram('2.2').includes('scope-matrix')&&!visualDiagram('2.2').includes('Worked example');
const fullLessonChecks=lessons.filter(ch=>(visualDiagram(ch.id)+lessonChapters(ch,ch.id)).includes('data-mini-check=')).length;const chapterSections=lessons.reduce((n,ch)=>n+(lessonChapters(ch,ch.id).match(/class="chapter-block/g)||[]).length,0);const sourceFacts=lessons.reduce((n,ch)=>n+(ch.html.match(/<li>/g)||[]).length,0);const retainedFacts=lessons.reduce((n,ch)=>n+(lessonChapters(ch,ch.id).match(/<li>/g)||[]).length,0);const secondaryCount=lessons.filter(ch=>lessonChapters(ch,ch.id).includes('data-secondary-model=')).length;const chapterSources=lessons.every(ch=>lessonChapters(ch,ch.id).includes('Official CSA blueprint'));const allMiniLogic=Object.entries(miniAnswerKey).every(([id,[correct]])=>miniResponse(id,correct).correct&&!miniResponse(id,(correct+1)%3).correct);const codeUntouched=linkLessonText('<pre><code>GlideRecord</code></pre><p>GlideRecord</p>','6.4').startsWith('<pre><code>GlideRecord</code></pre>');
const noLegacyVisuals=Object.keys(visualModels).every(id=>!specialDiagram(id).match(/class="diagram-(branch|pipeline|box|comparison|stack)( |")/));const modelCatalog=specialDiagram('4.2').includes('catalog-order')&&specialDiagram('4.2').includes('2 RITMs')&&specialDiagram('4.2').includes('3 SCTASKs');const modelBusiness=specialDiagram('6.2').includes('lifecycle-lane')&&specialDiagram('6.2').includes('separate scheduled path');const modelPolicy=specialDiagram('6.1').includes('data-policy-demo')&&policyRequired('hardware',false,false)&&policyRequired('software',false,true)&&!policyRequired('software',true,true)&&!policyRequired('software',false,false);
const simDesigns=simulations.every(([id])=>simCanvas(id).includes('data-sim-canvas=')&&!simCanvas(id).includes('class="flow"'));const completeLabGuides=labs.every(l=>CSA_GUIDED_LABS[l.id]?.steps.length>=4&&CSA_GUIDED_LABS[l.id].requires&&CSA_GUIDED_LABS[l.id].outcome&&CSA_GUIDED_LABS[l.id].reflection&&labSource(l).startsWith('https://'));const labStepTotal=Object.values(CSA_GUIDED_LABS).reduce((sum,l)=>sum+l.steps.length,0);const installBlocked=simStageStates('installapp',id=>id==='available',()=>null).join(',')==='pass,blocked,waiting,waiting';const installReady=simStageStates('installapp',()=>true,()=>null).every(x=>x==='pass');const responsiveTopologies=simCanvas('schema').includes('sim-fork-children')&&simCanvas('clone').includes('sim-clone-restore')&&simCanvas('rules').includes('data-timing-choice');const savedLabStep=labStepState['navigation:0'];labStepState['navigation:0']=true;const stepCountOK=labStepCount('navigation')===1;labStepState['navigation:0']=savedLabStep;labPage();const labRendered=app.innerHTML.includes('data-lab-step=')&&app.innerHTML.includes('Expected result');
JSON.stringify({simDesigns,completeLabGuides,labStepTotal,installBlocked,installReady,responsiveTopologies,stepCountOK,labRendered,noLegacyVisuals,modelCatalog,modelBusiness,modelPolicy,fullLessonChecks,chapterSections,sourceFacts,retainedFacts,secondaryCount,chapterSources,allMiniLogic,codeUntouched,allBespoke,microChecks,microCorrect,scopeLinks,compactScope,studioLinks,allConceptStrips,conceptLookup,planDate,audioDefault,planReservation,planMath,bespokeCount,lessonVisualCount,allObjectiveModels,layoutTypes,specialModels,premiumOverview,completeSimLibrary,richHighYield,aclDefaultAllow,aclPositiveFail,aclPositivePass,aclRestrictionFail,fullFreshCapacity,fullFreshQuestionCount:allFreshIds.size,repeatedFresh,invalidFreshAllocation,fullFreshExhausted,strictAllFresh,strictMode,strictDecrement,topicReadiness,strictBlocked,regularStillAvailable,stemUnique,explanationsComplete,sourceURLs,multiCount:questions.filter(q=>q.m>1).length,domainCounts:domains.map(d=>coreQuestions.filter(q=>q.c2.startsWith(d.n+'.')).length),coreOnly,optionalOnly,coreCount:coreQuestions.length,excluded,included,mandatory,optional,blocked,ready,idempotent,viewed,missed,history,historyRendered,errors,coverage,invalid,questionCount:questions.length,unique:new Set(questions.map(q=>q.id)).size,glossaryCount:CSA_GLOSSARY.length,glossaryUnique:new Set(CSA_GLOSSARY.map(g=>g.k.toLowerCase())).size,simulationCount:simulations.length,allocation,perfect,overlap,contributor,restrict,queryA,queryB,clone,form,analytics,va,tableCount:CSA_CHEATS.length,labCount:labs.length,cardCount:CSA_MASTERY.length+Object.keys(CSA_HIGH_YIELD).length});`;
const r=JSON.parse(vm.runInNewContext(pre+content+'\n'+script+'\n'+checks));
const visualChecks = `
const expected=taskIndex.map(t=>t.id);
const assets=expected.flatMap(id=>officialAssetsFor(id));
const isServiceNow=s=>{try{const u=new URL(s);return u.protocol==='https:'&&(u.hostname==='servicenow.com'||u.hostname.endsWith('.servicenow.com'));}catch{return false;}};
JSON.stringify({coverage:visualCoverage(),duplicates:assets.length-new Set(assets.map(v=>v.src)).size,valid:assets.every(v=>isServiceNow(v.src)&&(!v.source||isServiceNow(v.source))&&v.title&&v.alt&&v.note),rendered:expected.every(id=>{const markup=officialVisuals(id);return officialAssetsFor(id).length>0&&(markup.match(/<img /g)||[]).length===officialAssetsFor(id).length&&markup.includes('loading="lazy"')&&markup.includes('official-image-fallback')&&markup.includes('Original ServiceNow image');})});`;
const visuals=JSON.parse(vm.runInNewContext(pre+content+'\n'+script+'\n'+visualChecks,{URL}));
assert.equal(visuals.coverage.total,30);
assert.equal(visuals.coverage.covered,30);
assert(visuals.coverage.images>=98,'Do not regress official visual coverage');
assert.equal(visuals.duplicates,0);
assert.equal(visuals.valid,true);
assert.equal(visuals.rendered,true);
console.log('Official visual checks:',JSON.stringify(visuals));
assert.deepEqual(r.errors,[]);
assert.equal(r.stemUnique,r.questionCount);assert.equal(r.explanationsComplete,true);assert.equal(r.sourceURLs,true);assert.equal(r.coverage,30);assert.equal(r.invalid,0);assert.equal(r.unique,r.questionCount);assert.equal(r.glossaryUnique,r.glossaryCount);
assert.deepEqual(r.allocation,[4,6,12,12,18,8]);
assert.equal(r.overlap,0);
for(const k of ['perfect','contributor','restrict','queryA','queryB','clone','form','analytics','va','excluded','included','mandatory','optional','blocked','ready','idempotent','viewed','missed','history','historyRendered','coreOnly','optionalOnly'])assert.equal(r[k],true,k);
for(const k of ['strictAllFresh','strictMode','strictDecrement','topicReadiness','strictBlocked','regularStillAvailable'])assert.equal(r[k],true,k);
assert.equal(r.repeatedFresh,0);assert.equal(r.invalidFreshAllocation,0);assert.equal(r.fullFreshExhausted,true);assert.equal(r.fullFreshQuestionCount,60*r.fullFreshCapacity);
for(const k of ['aclDefaultAllow','aclPositiveFail','aclPositivePass','aclRestrictionFail'])assert.equal(r[k],true,k);
assert.equal(r.lessonVisualCount,30);assert(r.layoutTypes>=5);for(const k of ['allObjectiveModels','specialModels','premiumOverview','completeSimLibrary','richHighYield'])assert.equal(r[k],true,k);
for(const k of ['studioLinks','allConceptStrips','conceptLookup','planDate','audioDefault','planReservation','planMath'])assert.equal(r[k],true,k);assert.equal(r.bespokeCount,30);
assert.equal(r.microChecks,8);for(const k of ['allBespoke','microCorrect','scopeLinks','compactScope'])assert.equal(r[k],true,k);
assert.equal(r.fullLessonChecks,30);assert.equal(r.chapterSections,127);assert(r.retainedFacts>=r.sourceFacts);assert.equal(r.secondaryCount,7);for(const k of ['chapterSources','allMiniLogic','codeUntouched'])assert.equal(r[k],true,k);
for(const k of ['noLegacyVisuals','modelCatalog','modelBusiness','modelPolicy'])assert.equal(r[k],true,k);
assert.equal(r.labStepTotal,162);for(const k of ['simDesigns','completeLabGuides','installBlocked','installReady','responsiveTopologies','stepCountOK','labRendered'])assert.equal(r[k],true,k);
console.log(JSON.stringify(r,null,2));


const modeChecks = `
const assert=(ok,message)=>{if(!ok)throw Error(message)};
domain=1;tab='practice';practice();
assert(app.innerHTML.includes('data-style="exam"')&&app.innerHTML.includes('data-style="practice"'),'Both modes available');
start('practice','1.1','practice');
assert(session.mode==='practice'&&!session.deadline,'Topic practice untimed');
let q=session.items[0];session.answers[q.id]=q.a.slice();session.marked[q.id]=true;practice();
assert(app.innerHTML.includes('Official reference')&&app.innerHTML.includes('result good'),'Practice feedback visible');
const prior=saved.mocks.length;
start('practice','1.1','exam');
assert(session.mode==='exam'&&session.fullMock===false&&session.items.every(q=>q.c2==='1.1'),'Focused topic exam');
q=session.items[0];session.answers[q.id]=q.a.slice();session.marked[q.id]=true;practice();
assert(!app.innerHTML.includes('data-check=')&&!app.innerHTML.includes('Official reference')&&!app.innerHTML.includes('result good'),'Exam feedback withheld');
assert(session.deadline-session.startedAt===session.items.length*90000,'Focused exam duration');
switchTab('learn');assert(tab==='practice','Exam focus');
finish();assert(saved.mocks.length===prior&&app.innerHTML.includes('Official reference'),'Focused exam review separate from mocks');
domain=0;start('exam');
assert(session.fullMock&&session.items.length===60&&session.deadline-session.startedAt===5400000,'Full mock duration');
session.items.forEach(q=>session.answers[q.id]=q.a.slice());finish();
assert(saved.mocks.length===prior+1&&app.innerHTML.includes('100%'),'Full mock history');
for(const pool of ['practice','wrong','unseen','advanced','supplementary']){
  domain=0;const candidate=coreQuestions.find(q=>!q.supplementary);saved.answers[candidate.id]=false;
  start(pool,undefined,'exam');
  assert(session.mode==='exam'&&session.fullMock===false&&session.pool===pool&&session.items.length<=60,'Focused '+pool);
  assert(session.items.every(q=>pool==='supplementary'?q.supplementary:!q.supplementary),'Pool integrity '+pool);
}
true;`;
assert.equal(vm.runInNewContext(pre+content+'\n'+script+'\n'+modeChecks),true);
console.log('CSA practice/exam mode checks passed');


const rationaleChecks=`
const assert=(ok,message)=>{if(!ok)throw Error(message)};
for(const q of questions){
  const review=answerReview(q,[]);
  assert(q.x.length===q.o.length&&q.x.every(x=>x.trim()&&!/^(correct|incorrect|wrong|right)[.!]?$/i.test(x.trim()))&&q.e.trim(),q.id+' rationale');
  assert((review.match(/class="answer-text"/g)||[]).length===q.o.length,q.id+' coverage');
  assert((review.match(/Why it is right:/g)||[]).length===q.a.length,q.id+' correct labels');
  assert((review.match(/Why it is wrong:/g)||[]).length===q.o.length-q.a.length,q.id+' incorrect labels');
}
start('practice');
const multi=session.items.find(q=>q.a.length>1);
const wrong=multi.o.findIndex((o,i)=>!multi.a.includes(i));
const review=answerReview(multi,[multi.a[0],wrong]);
assert(review.includes('Missed correct answer')&&review.includes('Your answer · incorrect')&&review.includes('Your answer · correct'),'Multi-select feedback');
start('exam');assert(!app.innerHTML.includes('Why it is right:'),'Exam feedback withheld');
finish();assert(app.innerHTML.includes('Why it is right:')&&app.innerHTML.includes('Unanswered'),'Exam feedback after submission');
true;`;
assert.equal(vm.runInNewContext(pre+content+'\n'+script+'\n'+rationaleChecks),true);
console.log('All question option rationale checks passed');

const integratedChecks = `
const assert=(ok,message)=>{if(!ok)throw Error(message)};
tab='learn';domain=0;render();
assert(primaryTabs.map(t=>t[0]).join(',')==='overview,learn,practice,mastery','Four primary destinations');
const integratedSims=[...app.innerHTML.matchAll(/data-embed-sim="([^"]+)"/g)].map(m=>m[1]);
assert(integratedSims.length===simulations.length&&new Set(integratedSims).size===simulations.length,'All experiments mapped once');
const integratedLabs=[...app.innerHTML.matchAll(/id="guided-([^"]+)"/g)].map(m=>m[1]);
assert(integratedLabs.length===labs.length-1&&new Set(integratedLabs).size===labs.length-1,'All objective labs mapped once; readiness is library-only');
assert(CSA_CHEATS.every(c=>taskIndex.some(t=>t.id===comparisonObjectives[c.id])),'All comparison tables mapped');
const scenarios=[
 ['query',{grouping:'Active AND (High OR Medium)'},'2</strong>'],
 ['query',{grouping:'(Active AND High) OR Medium'},'3</strong>'],
 ['analytics',{dept:'HR'},'4</strong>'],
 ['import',{incoming:'EMP-001',coalesce:true},'UPDATE</strong>'],
 ['import',{incoming:'EMP-001',coalesce:false},'INSERT</strong>'],
 ['catalog',{approval:'Approved'},'Created'],
 ['catalog',{approval:'Rejected'},'Item rejected'],
 ['acl',{deny:true,table:true,field:true},'ALLOW</strong>'],
 ['acl',{deny:true,table:true,field:false},'DENY</strong>'],
 ['updates',{complete:true,preview:true,conflict:false},'READY</strong>'],
 ['updates',{complete:true,preview:true,conflict:true},'BLOCKED</strong>']
];
for(const [id,inputs,wanted] of scenarios)assert(liveExperimentMarkup(id,k=>!!inputs[k],k=>inputs[k]).includes(wanted),id+' '+wanted);
true;`;
assert.equal(vm.runInNewContext(pre+content+'\n'+script+'\n'+integratedChecks),true);
console.log('Unified study navigation, contextual resources and six live workbenches passed');
