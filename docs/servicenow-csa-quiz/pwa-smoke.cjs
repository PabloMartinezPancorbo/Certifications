// Run with Playwright installed: node docs/servicenow-csa-quiz/pwa-smoke.cjs
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const scope='/Certifications/servicenow-csa-quiz/';
const files={'index.html':'text/html; charset=utf-8','content.js':'text/javascript; charset=utf-8','official-visuals.js':'text/javascript; charset=utf-8','pwa.js':'text/javascript; charset=utf-8','plus.js':'text/javascript; charset=utf-8','plus.css':'text/css; charset=utf-8','sw.js':'text/javascript; charset=utf-8','manifest.webmanifest':'application/manifest+json','icon-192.png':'image/png','icon-512.png':'image/png','icon-maskable.png':'image/png'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 const file=url.pathname===scope?'index.html':url.pathname.startsWith(scope)?url.pathname.slice(scope.length):'';
 if(!Object.hasOwn(files,file)){res.writeHead(404);return res.end('Not found')}
 res.writeHead(200,{'Content-Type':files[file],'Cache-Control':'no-cache'});res.end(fs.readFileSync(path.join(__dirname,file)));
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
  const page=await context.newPage(),url='http://127.0.0.1:'+server.address().port+scope;
  await page.goto(url);
  await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
  await page.getByText('Core study materials available offline',{exact:true}).waitFor();
  const info=await page.evaluate(async()=>{
   const m=await(await fetch('manifest.webmanifest')).json();
   const sizes=await Promise.all(m.icons.map(async i=>{const bmp=await createImageBitmap(await(await fetch(i.src)).blob());return bmp.width+'x'+bmp.height}));
   return {m,sizes,cacheNames:await caches.keys()};
  });
  assert.deepEqual(info.sizes,['192x192','512x512','512x512']);
  assert.equal(info.m.display,'standalone');assert.equal(info.m.scope,'./');
  assert(info.cacheNames.includes('csa-study-pwa-v2'));
  await page.locator('#nav [data-tab="learn"]').click();
  assert.equal(await page.locator('.lesson').count(),30);
  await context.setOffline(true);
  await page.goto(url+'?offline-test=1');
  await page.locator('#nav [data-tab="learn"]').click();
  assert.equal(await page.locator('.lesson').count(),30);
  // The add-on (diagrams, self-tests, recap) must work offline in the installed app too.
  await page.goto(url+'?offline-test=2#lesson-6.3');
  await page.locator('[id="lesson-6.3"] .vk-plus .xk-visual').first().waitFor();
  assert.equal(await page.locator('[id="lesson-6.3"] .vk-plus .xk-visual').count(),3);
  assert(await page.evaluate(()=>getComputedStyle(document.querySelector('.vk-plus .xk-visual')).borderRadius==='18px'),'plus.css cached');
  await page.locator('#study-nav [data-tab="recap"]').click();
  assert.equal(await page.locator('.vk-recap-lesson').count(),30);
  await page.locator('#nav [data-tab="practice"]').click();
  await page.locator('[data-start="exam"]').click();
  assert.match(await page.locator('#app').textContent(),/Question 1 \/ 60/);
  await context.close();
  console.log('PWA offline launch, manifest icons, study, diagrams, self-tests, recap and exam passed. Native Android installation requires device verification.');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
