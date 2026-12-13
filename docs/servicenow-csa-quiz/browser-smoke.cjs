// Run after installing playwright: node docs/servicenow-csa-quiz/browser-smoke.cjs
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const base = __dirname;
const server = http.createServer((req,res)=>{
  const file = {'/':'index.html','/index.html':'index.html','/content.js':'content.js'}[req.url];
  if(!file){res.writeHead(404);return res.end('not found');}
  res.writeHead(200,{'Content-Type':file.endsWith('.js')?'text/javascript; charset=utf-8':'text/html; charset=utf-8'});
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
      const navFits=await page.locator('#nav').evaluate(el=>[...el.querySelectorAll('button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&b.scrollWidth<=b.clientWidth+2}));
      assert(navFits,'Every navigation tab should fit at '+viewport.width);
      const lessonIds=await page.locator('.lesson').evaluateAll(nodes=>nodes.map(n=>n.id));
      for(const id of lessonIds){
        const lesson=page.locator('[id="'+id+'"]');
        await lesson.locator('summary').click();
        await lesson.locator('.diagram-stage').waitFor();
        await noOverflow();
        const diagramFits=await lesson.locator('.diagram-stage').evaluate(el=>el.scrollWidth<=el.clientWidth+2);
        assert(diagramFits,'Diagram overflow: '+id+' at '+viewport.width);
        await lesson.locator('summary').click();
      }
      await page.locator('#nav [data-tab="mastery"]').click();
      await page.locator('#app').getByText('Mastery dashboard',{exact:true}).waitFor();
      await page.locator('#nav [data-tab="sim"]').click();
      const ids=await page.locator('[data-sim]').evaluateAll(nodes=>nodes.map(n=>n.dataset.sim));assert.equal(new Set(ids).size,30);
      for(const id of ids){const button=page.locator('[data-sim="'+id+'"]');
        await button.click();await page.locator('#simresult').waitFor();
        assert((await page.locator('#simresult').textContent()).trim().length>0);
      }
      await page.locator('[data-sim="eventrec"]').click();
      await page.locator('#sendcreator').check();
      assert.match(await page.locator('#simresult').textContent(),/Alex, Sam/);
      await page.locator('#nav [data-tab="learn"]').click();
      await page.locator('#app details').first().locator('summary').click();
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
