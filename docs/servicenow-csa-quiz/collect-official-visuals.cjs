// Build a URL-only manifest of public ServiceNow documentation images.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {chromium}=require('playwright');
const base=__dirname;
const lessons=JSON.parse(vm.runInNewContext(fs.readFileSync(path.join(base,'content.js'),'utf8')+'\nJSON.stringify(CSA_GUIDES[0].chapters.map(c=>({id:c.id,html:c.html})))'));
const doc='https://www.servicenow.com/docs/r/';
const dev='https://developer.servicenow.com/print_page.do?category=learning-plans&identifier=servicenow_application_developer&module=learning+plan&release=yokohama';
const extras={
 '1.4':['platform-user-interface/using-the-next-experience-global-header.html'],
 '2.3':['employee-service-management/employee-experience-foundation/ec-and-ecpro-landing-page.html'],
 '3.1':['platform-user-interface/c_ConditionBuilder.html','platform-user-interface/create-cond-state-using-cond-build.html','platform-user-interface/c_UsingORConditions.html'],
 '3.3':['platform-administration/configure-form-layout.html'],
 '3.7':['platform-user-interface/visual-task-boards/vtb-elements.html','platform-user-interface/visual-task-boards/vtb-types.html','platform-user-interface/visual-task-boards/t_ConfigureTheTaskBoard.html'],
 '4.3':['build-workflows/workflow-studio/build-your-first-flow.html','https://developer.servicenow.com/print_page.do?category=courses&identifier=app_store_learnv2_flowdesigner_zurich_flow_designer&module=course&release=zurich'],
 '5.3':['https://developer.servicenow.com/print_page.do?category=learning-module&identifier=app_store_learnv2_importingdata_xanadu_importing_data_objectives%2Cnew_to_servicenow&module=learning+plan&release=xanadu']
};
const keywords=['platform|application|module|table','workflow|catalog|knowledge|analytics','instance|clone|environment','navigation|header|favorite|history|menu','plugin|application manager|install|dependenc','personaliz|personalisation|preference|theme|property','employee center|workspace|portal|ui builder|experience','filter|condition builder|breadcrumb|tag|sort','form|list|record|activity','form layout|form designer|form builder|section|view','template|save|insert|submit','related list|formatter|annotation|embedded','task|assignment|incident','task board|swimlane|lane|card','dashboard|visualization|report|analytics','notification|recipient|event|email','knowledge|article|criteria','catalog|request|variable|order guide|record producer','flow|trigger|data pill|approval|action','virtual agent|chat|topic|conversation','dictionary|schema|table|reference','acl|access control|role|impersonat','import|transform|coalesce|mapping','cmdb|configuration item|relationship|csdm','security center|posture|hardening|scan','responsibility|compliance|trust','ui polic|data polic|mandatory|read.only','business rule|server.side','update set|preview|commit|conflict','script|gliderecord|glideajax'];
const official=u=>{try{const x=new URL(u);return x.protocol==='https:'&&(x.hostname==='servicenow.com'||x.hostname.endsWith('.servicenow.com'))}catch{return false}};
const tidy=s=>String(s||'').replace(/\s+/g,' ').trim();
async function main(){
 const browser=await chromium.launch({headless:true}),ctx=await browser.newContext(),cache=new Map();
 function inspect(url){
  if(cache.has(url))return cache.get(url);
  const p=(async()=>{const page=await ctx.newPage();try{
   await page.goto(url,{waitUntil:'domcontentloaded',timeout:25000});if(!official(page.url()))return [];
   await page.locator('img').first().waitFor({state:'attached',timeout:5000}).catch(()=>{});
   await page.evaluate(()=>document.querySelectorAll('img').forEach(i=>{i.loading='eager'}));
   await page.waitForTimeout(2200);
   const imgs=await page.evaluate(()=>Array.from(document.images).map(i=>({src:i.currentSrc||i.src,alt:i.alt||i.title||i.closest('figure')?.querySelector('figcaption')?.textContent||'',w:i.naturalWidth,h:i.naturalHeight})));
   return imgs.filter(i=>official(i.src)&&i.w>=320&&i.h>=100&&i.w/i.h<9&&tidy(i.alt).length>=7&&!/logo|avatar|icon|spinner|decorative|cookie|sparkle/i.test(i.alt+' '+i.src)).map(i=>({...i,alt:tidy(i.alt),source:url}));
  }catch(e){console.log('Source unavailable:',url,e.message.slice(0,100));return []}finally{await page.close()}})();cache.set(url,p);return p;
 }
 const candidates={};let cursor=0;
 await Promise.all(Array.from({length:4},async()=>{while(cursor<lessons.length){const n=cursor++,l=lessons[n],regex=new RegExp(keywords[n]||'interface','i');const urls=[...new Set([...(extras[l.id]||[]).map(u=>u.startsWith('https:')?u:doc+u),...Array.from(l.html.matchAll(/href="(https:\/\/[^"]+)"/g),m=>m[1].replace(/&amp;/g,'&')).filter(u=>official(u)&&u.includes('/docs/r/')).slice(0,4)])];const found=[];for(const u of urls)found.push(...await inspect(u));if(found.filter(i=>regex.test(i.alt)).length<3)found.push(...await inspect(dev));candidates[l.id]=found.filter(i=>regex.test(i.alt));}}));
 await browser.close();
 const file=path.join(base,'official-visuals.js');let previous={};if(fs.existsSync(file)){previous=JSON.parse(fs.readFileSync(file,'utf8').replace(/^window\.CSA_OFFICIAL_VISUALS\s*=\s*/,'').replace(/;\s*$/,''))}
 const result={},used=new Set();
 for(let round=0;round<3;round++)for(const l of lessons){const items=[...(previous[l.id]||[]),...(candidates[l.id]||[])];const x=items.find(x=>official(x.src)&&official(x.source)&&!used.has(x.src));if(!x)continue;used.add(x.src);(result[l.id]||=[]).push({src:x.src,source:x.source,alt:x.alt,title:x.title||x.alt.slice(0,150),note:'Inspect the actual interface controls relevant to this objective. Appearance can differ across releases.'})}
 const count=used.size;console.log('Discovered official image URLs:',count,'covered objectives:',Object.keys(result).length);
 if(count<48)throw Error('Insufficient verified URLs for the 50-image target (including two manual Employee Center images). No partial manifest published.');
 fs.writeFileSync(file,'window.CSA_OFFICIAL_VISUALS = '+JSON.stringify(result,null,2)+';\n');
}
main().catch(e=>{console.error(e);process.exit(1)});
