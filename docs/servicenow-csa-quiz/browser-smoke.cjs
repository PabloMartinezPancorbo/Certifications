// Run after installing playwright: node docs/servicenow-csa-quiz/browser-smoke.cjs
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const base = __dirname;
const server = http.createServer((req,res)=>{
  const file = {'/':'index.html','/index.html':'index.html','/content.js':'content.js','/official-visuals.js':'official-visuals.js','/plus.js':'plus.js','/plus.css':'plus.css'}[req.url];
  if(!file){res.writeHead(404);return res.end('not found');}
  res.writeHead(200,{'Content-Type':file.endsWith('.js')?'text/javascript; charset=utf-8':file.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8'});
  res.end(fs.readFileSync(path.join(base,file)));
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({headless:true});
  try {
    const url='http://127.0.0.1:'+server.address().port+'/';
    for(const viewport of [{width:1440,height:900},{width:768,height:1024},{width:390,height:844},{width:320,height:700}]){
      const context=await browser.newContext({viewport});
      const page=await context.newPage();const errors=[];
      // Test layout deterministically; external availability is not a browser regression.
      await page.route(/^https:\/\/[^/]+\.servicenow\.com\//,route=>{
        if(route.request().resourceType()!=='image')return route.continue();
        if(route.request().url().includes('incident_form_2x_78ac222d33'))return route.abort('failed');
        return route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#d1d5db"/></svg>'});
      });
      page.on('pageerror',e=>errors.push(e.message));
      page.on('dialog',d=>d.accept());
      await page.goto(url);
      await page.getByRole('button',{name:'Continue learning',exact:true}).waitFor();
      assert.equal(await page.locator('.overview-metrics .card').count(),4);
      assert.equal(await page.locator('.overview-domain-grid .card').count(),6);
      const noOverflow=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Horizontal viewport overflow');
      await noOverflow();
      await page.locator('#nav [data-tab="learn"]').click();
      assert.equal(await page.locator('.lesson .diagram').count(),30);
      assert.equal(await page.locator('.lesson .official-visuals').count(),30);
      assert(await page.locator('.lesson .official-image img').count()>=98);
      assert.match(await page.locator('.visual-coverage').textContent(),/30\/30 objectives with images/);
      const navFits=await page.locator('#nav').evaluate(el=>[...el.querySelectorAll('button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&b.scrollWidth<=b.clientWidth+2}));
      assert(navFits,'Every navigation tab should fit at '+viewport.width);
      const lessonIds=await page.locator('.lesson').evaluateAll(nodes=>nodes.map(n=>n.id));
      for(const id of lessonIds){
        const lesson=page.locator('[id="'+id+'"]');
        await lesson.locator(':scope > summary').click();
        await lesson.locator('.diagram-stage').waitFor();
        assert(await lesson.locator('.official-image').count()>0);
        if(id==='lesson-1.1'){
          const failed=lesson.locator('.official-image').first();
          await lesson.locator('.study-resource').filter({hasText:'Product screenshots & documentation'}).locator('summary').first().click();
          await failed.scrollIntoViewIfNeeded();
          await failed.locator('.official-image-fallback').waitFor({state:'visible'});
          assert.equal(await failed.locator('img').isVisible(),false);
          assert.match(await failed.getAttribute('href'),/^https:\/\//);
        }
        assert.equal(await lesson.locator('.diagram-stage .diagram-branch,.diagram-stage .diagram-pipeline,.diagram-stage .diagram-box').count(),0);

        assert.equal(await lesson.locator('.lesson-chapters').count(),1);
        assert.equal(await lesson.locator('[data-mini-check]').count(),1);
        assert(await lesson.locator('.chapter-block').count()>=4);
        if(await lesson.locator('[data-secondary-model]').count()){const section=lesson.locator('[data-secondary-model]');assert(await section.evaluate(el=>el.scrollWidth<=el.clientWidth+2),'Secondary diagram overflow: '+id);}
        if(await lesson.locator('.fact-more').count()){await lesson.locator('.fact-more summary').click();await noOverflow();}

        await noOverflow();
        const diagramFits=await lesson.locator('.diagram-stage').evaluate(el=>el.scrollWidth<=el.clientWidth+2);
        assert(diagramFits,'Diagram overflow: '+id+' at '+viewport.width);
        await lesson.locator(':scope > summary').click();
      }
      assert.equal(await page.locator('#nav button').count(),4);
      assert.equal(await page.locator('#study-nav button').count(),6);
      const queryLesson=page.locator('[id="lesson-3.1"]');
      await queryLesson.locator('summary').first().click();
      await queryLesson.locator('.study-resource').filter({hasText:'Interactive experiments'}).locator('summary').first().click();
      await queryLesson.locator('[data-embed-sim="query"]').click();
      await page.locator('#simbody .live-table').waitFor();
      assert.equal(await page.locator('#simbody .live-table tr.match').count(),2);
      await page.locator('#grouping').selectOption({label:'(Active AND High) OR Medium'});
      assert.equal(await page.locator('#simbody .live-table tr.match').count(),3);
      await noOverflow();
      await queryLesson.locator('summary').first().click();
      const accessLesson=page.locator('[id="lesson-5.2"]');
      await accessLesson.locator('summary').first().click();
      await accessLesson.locator('.study-resource').filter({hasText:'Interactive experiments'}).locator('summary').first().click();
      await accessLesson.locator('[data-embed-sim="acl"]').click();
      assert.equal(await page.locator('#simbody').count(),1);
      await page.locator('#field').check();
      assert.match(await page.locator('#simresult').textContent(),/ALLOWED/);
      await noOverflow();
      await accessLesson.locator('summary').first().click();
      const policy=page.locator('[id="lesson-6.1"]');
      await policy.locator(':scope > summary').click();
      const field=policy.locator('[data-policy-field]');
      assert.equal(await field.textContent(),'Required');
      await policy.locator('[data-policy-reverse]').uncheck();
      await policy.locator('[data-policy-category]').selectOption('software');
      assert.equal(await field.textContent(),'Required');
      await policy.locator('[data-policy-reverse]').check();
      assert.equal(await field.textContent(),'Optional');
      await policy.locator('[data-policy-category]').selectOption('hardware');
      assert.equal(await field.textContent(),'Required');
      await noOverflow();
      await policy.locator(':scope > summary').click();
      const scope=page.locator('[id="lesson-2.2"]');
      await scope.locator(':scope > summary').click();
      await scope.locator('.scope-matrix').waitFor();
      await scope.locator('[data-mini-answer="1"]').click();
      assert.match(await scope.locator('.micro-feedback').textContent(),/Not quite/);
      await scope.locator('[data-mini-answer="0"]').click();
      assert.match(await scope.locator('.micro-feedback').textContent(),/Correct/);
      await scope.getByRole('button',{name:'Explain Personalise',exact:true}).click();
      await page.locator('#reference-dialog[open]').waitFor();
      assert.match(await page.locator('#reference-body').textContent(),/Personalisation/);
      await page.keyboard.press('Escape');
      await scope.locator(':scope > summary').click();
      await page.locator('[id="lesson-1.1"] > summary').click();
      await page.locator('[id="lesson-1.1"] .concept-strip [data-concept]').first().click();
      await page.locator('#reference-dialog[open]').waitFor();
      assert.match(await page.locator('#reference-body').textContent(),/Related lessons/);
      await page.locator('#reference-body [data-open-lesson="1.1"]').click();
      assert.equal(await page.locator('[id="lesson-1.1"]').evaluate(e=>e.open),true);
      await page.locator('#nav [data-tab="learn"]').click();
      await page.locator('#study-nav [data-tab="glossary"]').click();
      await page.locator('#search').fill('Coalesce');
      await page.locator('.gloss-row [data-concept]').first().click();
      await page.locator('#reference-dialog[open]').waitFor();
      await page.keyboard.press('Escape');
      await page.locator('#reference-dialog[open]').waitFor({state:'hidden'});
      await page.locator('[data-settings]').click();
      await page.locator('#reference-dialog[open]').waitFor();
      assert.equal(await page.locator('#studio-audio').isChecked(),false);
      assert.equal(await page.locator('#studio-music').isChecked(),false);
      await page.locator('[data-close-ref]').click();
      await page.locator('#nav [data-tab="mastery"]').click();
      const future=await page.evaluate(()=>{const d=new Date();d.setDate(d.getDate()+30);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')});
      await page.locator('#exam-date').fill(future);
      await page.locator('#study-minutes').fill('60');
      await page.locator('[data-save-plan]').click();
      assert.match(await page.locator('.study-plan').textContent(),/30 days to exam/);
      await noOverflow();
      await page.locator('#app').getByText('Mastery dashboard',{exact:true}).waitFor();
      await page.locator('#nav [data-tab="learn"]').click();
      await page.locator('#study-nav [data-tab="sim"]').click();
      const ids=await page.locator('[data-sim]').evaluateAll(nodes=>nodes.map(n=>n.dataset.sim));assert.equal(new Set(ids).size,30);
      const selectSim=async id=>{if(await page.locator('#sim-select').isVisible())await page.locator('#sim-select').selectOption(id);else await page.locator('[data-sim="'+id+'"]').click();};
      for(const id of ids){await selectSim(id);await page.locator('#simresult').waitFor();
        assert((await page.locator('#simresult').textContent()).trim().length>0);
        await page.locator('.sim-canvas').waitFor();
        assert.equal(await page.locator('#simbody .flow').count(),0);
        assert(await page.locator('.sim-canvas').evaluate(el=>el.scrollWidth<=el.clientWidth+2),'Simulation overflow '+id);
        await noOverflow();
      }
      await selectSim('installapp');
      assert.match(await page.locator('#simresult').textContent(),/BLOCKED/);
      await page.locator('#entitled').check();
      assert.match(await page.locator('#simresult').textContent(),/READY FOR TEST INSTALLATION/);
      await selectSim('eventrec');
      await page.locator('#sendcreator').check();
      assert.match(await page.locator('#simresult').textContent(),/Alex, Sam/);
      await page.locator('#nav [data-tab="learn"]').click();
      await page.locator('#study-nav [data-tab="labs"]').click();
      assert.equal(await page.locator('.guided-lab').count(),30);
      await page.locator('#guided-navigation summary').click();
      await page.locator('[data-lab-step="navigation:0"]').check();
      assert.match(await page.locator('#guided-navigation [data-lab-progress]').first().textContent(),/1\/5/);
      await page.reload();
      await page.locator('#nav [data-tab="learn"]').click();
      await page.locator('#study-nav [data-tab="labs"]').click();
      await page.locator('#guided-navigation summary').click();
      assert(await page.locator('[data-lab-step="navigation:0"]').isChecked());
      await noOverflow();
      await page.locator('#nav [data-tab="learn"]').click();
      await page.locator('#app details').first().locator(':scope > summary').click();
      await page.locator('#app [data-learn]').first().click();
      await noOverflow();
      await page.reload();
      assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('csa-visual-academy-v1')).learned['1.1']),true);
      await page.locator('#nav [data-tab="practice"]').click();
      await page.locator('[data-start="exam"]').click();
      await noOverflow();
      assert.match(await page.locator('#app').textContent(),/Question 1 \/ 60/);
      assert.match(await page.locator('#app').textContent(),/60\/60 unseen at start/);
      await page.locator('[data-choice]').first().click();
      await page.locator('[data-flag]').click();
      assert.match(await page.locator('[data-flag]').textContent(),/Flagged/);
      await page.locator('[data-finish]').click();
      assert.match(await page.locator('#app').textContent(),/Session results/);
      await page.locator('#nav [data-tab="mastery"]').click();
      assert.match(await page.locator('#app').textContent(),/Mock exam history/);
      const history=await page.evaluate(()=>JSON.parse(localStorage.getItem('csa-visual-academy-v1')).mocks);
      assert.equal(history.length,1);assert.equal(history[0].total,60);assert.equal(history[0].unseen,60);
      assert(history[0].correct<=1);
      assert.deepEqual(errors,[]);
      await context.close();
      console.log('Passed browser smoke:',viewport.width,viewport.height);
    }
  } finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
