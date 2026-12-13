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
JSON.stringify({errors,coverage,invalid,questionCount:questions.length,unique:new Set(questions.map(q=>q.id)).size,glossaryCount:CSA_GLOSSARY.length,glossaryUnique:new Set(CSA_GLOSSARY.map(g=>g.k.toLowerCase())).size,simulationCount:simulations.length,allocation,perfect,overlap,contributor,restrict,queryA,queryB,clone,form,analytics,va,tableCount:CSA_CHEATS.length,labCount:labs.length,cardCount:CSA_MASTERY.length+Object.keys(CSA_HIGH_YIELD).length});`;
const r=JSON.parse(vm.runInNewContext(pre+content+'\n'+script+'\n'+checks));
assert.deepEqual(r.errors,[]);
assert.equal(r.coverage,30);assert.equal(r.invalid,0);assert.equal(r.unique,r.questionCount);assert.equal(r.glossaryUnique,r.glossaryCount);
assert.deepEqual(r.allocation,[4,6,12,12,18,8]);
assert.equal(r.overlap,0);
for(const k of ['perfect','contributor','restrict','queryA','queryB','clone','form','analytics','va'])assert.equal(r[k],true,k);
console.log(JSON.stringify(r,null,2));
