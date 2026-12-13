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
JSON.stringify({fullFreshCapacity,fullFreshQuestionCount:allFreshIds.size,repeatedFresh,invalidFreshAllocation,fullFreshExhausted,strictAllFresh,strictMode,strictDecrement,topicReadiness,strictBlocked,regularStillAvailable,stemUnique,explanationsComplete,sourceURLs,multiCount:questions.filter(q=>q.m>1).length,domainCounts:domains.map(d=>coreQuestions.filter(q=>q.c2.startsWith(d.n+'.')).length),coreOnly,optionalOnly,coreCount:coreQuestions.length,excluded,included,mandatory,optional,blocked,ready,idempotent,viewed,missed,history,historyRendered,errors,coverage,invalid,questionCount:questions.length,unique:new Set(questions.map(q=>q.id)).size,glossaryCount:CSA_GLOSSARY.length,glossaryUnique:new Set(CSA_GLOSSARY.map(g=>g.k.toLowerCase())).size,simulationCount:simulations.length,allocation,perfect,overlap,contributor,restrict,queryA,queryB,clone,form,analytics,va,tableCount:CSA_CHEATS.length,labCount:labs.length,cardCount:CSA_MASTERY.length+Object.keys(CSA_HIGH_YIELD).length});`;
const r=JSON.parse(vm.runInNewContext(pre+content+'\n'+script+'\n'+checks));
assert.deepEqual(r.errors,[]);
assert.equal(r.stemUnique,r.questionCount);assert.equal(r.explanationsComplete,true);assert.equal(r.sourceURLs,true);assert.equal(r.coverage,30);assert.equal(r.invalid,0);assert.equal(r.unique,r.questionCount);assert.equal(r.glossaryUnique,r.glossaryCount);
assert.deepEqual(r.allocation,[4,6,12,12,18,8]);
assert.equal(r.overlap,0);
for(const k of ['perfect','contributor','restrict','queryA','queryB','clone','form','analytics','va','excluded','included','mandatory','optional','blocked','ready','idempotent','viewed','missed','history','historyRendered','coreOnly','optionalOnly'])assert.equal(r[k],true,k);
for(const k of ['strictAllFresh','strictMode','strictDecrement','topicReadiness','strictBlocked','regularStillAvailable'])assert.equal(r[k],true,k);
assert.equal(r.repeatedFresh,0);assert.equal(r.invalidFreshAllocation,0);assert.equal(r.fullFreshExhausted,true);assert.equal(r.fullFreshQuestionCount,60*r.fullFreshCapacity);
console.log(JSON.stringify(r,null,2));
