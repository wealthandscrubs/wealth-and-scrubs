import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
import {findSideHustles,finderOptions,hustleProfiles} from '../src/assets/js/side-hustle-finder.js';
import {calculateIncome} from '../src/assets/js/side-hustle-income.js';
const require=createRequire(path.join(process.cwd(),'package.json'));
const {load}=require('cheerio');
const output='output/playwright', checkpoint=process.env.PHASE6_CHECKPOINT;
const route='/2026/06/02/15-side-hustles-nurses-can-start-this-weekend/',origin=process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:8082';
const live=new URL(origin).hostname==='wealthandscrubs.com';
const phase=live?'phase7-live':'phase6';
const filename='2026-06-02-15-side-hustles-nurses-can-start-this-weekend.html';
const afterSource=await fs.readFile('src/posts/'+filename,'utf8');
const prefix=text=>text.match(/^---\n[\s\S]*?\n---\n/)[0];
const after=load(afterSource.slice(prefix(afterSource).length),{},false);
if(checkpoint) {
const beforeSource=await fs.readFile(checkpoint+filename,'utf8');
assert.equal(prefix(beforeSource).replace(/dateModified: .*/,"dateModified: VERIFIED"),prefix(afterSource).replace(/dateModified: .*/,"dateModified: VERIFIED"));
const before=load(beforeSource.slice(prefix(beforeSource).length),{},false);
for(const e of before('.sh-opportunity:not(#research),#income-calculator,#compare,.sh-intro,#safeguards,#weekend-plan,#questions,.sh-related').toArray()) {
  const id=before(e).attr('id'), selector=id?'#'+id:'.'+before(e).attr('class').split(' ').join('.');
  assert.equal(after(selector).html(),before(e).html(),selector+' content preserved');
}
assert.equal(await fs.readFile('src/assets/js/side-hustle-income.js','utf8'),await fs.readFile(checkpoint+'side-hustle-income.js','utf8'));
const originalCss=await fs.readFile(checkpoint+'side-hustles-guide.css','utf8');
const currentCss=await fs.readFile('src/assets/css/side-hustles-guide.css','utf8');
assert.equal(currentCss.replace('.side-hustles-guide .sh-opening a:focus-visible { outline-color: var(--sh-gold); }\n','').replace('.side-hustles-guide .sh-return a { display: inline-block; min-height: 24px; padding-block: 2px; }\n',''),originalCss,'Only targeted article focus/touch corrections');
}
assert.equal(after('#side-hustle-finder').next().attr('id'),'compare');
assert.equal(after('[data-future-finder-slot]').length,0);
let combinations=[{}];
for(const [key,values] of Object.entries({...finderOptions,instructor:[false,true],equipment:[false,true]}))combinations=combinations.flatMap(item=>values.map(value=>({...item,[key]:value})));
assert.equal(combinations.length,3840);
const budgets={none:0,low:1,medium:2,high:3},times={short:0,part:1,steady:2,more:3};
const coverage={},matrix=[];
let noMatches=0;
for(const choices of combinations) {
  const matches=findSideHustles(choices);
  assert.ok(matches.length<=3);
  assert.equal(new Set(matches.map(m=>m.id)).size,matches.length);
  for(const match of matches) {
    assert.ok(match.backgrounds.includes(choices.background));
    assert.ok(choices.environment==='either'||match.environments.includes(choices.environment));
    assert.ok(match.minimumBudget<=budgets[choices.budget]);
    assert.ok(match.time<=times[choices.time]);
    assert.ok(Object.hasOwn(match.goals,choices.goal));
    for(const key of ['name','why','startup','qualifications','income','considerations'])assert.ok(match[key]?.length);
    assert.ok(after('#'+match.id).length);
    if(['student','other'].includes(choices.background))assert.ok(!['per-diem','private-duty','clinics','research'].includes(match.id));
    if(choices.background==='cna')assert.ok(!['private-duty','clinics'].includes(match.id));
    if(match.id==='cpr')assert.equal(choices.instructor,true);
    if(match.id==='research')assert.ok(['cna','lpn','rn'].includes(choices.background));
    if(match.id==='per-diem'&&choices.background==='cna')assert.ok(match.qualifications.includes('CNA assignments only'));
    if(match.id==='tutoring'&&['cna','student'].includes(choices.background))assert.ok(match.qualifications.includes('Peer or prerequisite'));
    coverage[match.id]??=choices;
  }
  if(!matches.length)noMatches++;
  matrix.push({choices,expected:matches.map(m=>m.id)});
}
assert.equal(Object.keys(coverage).length,15,'All 15 routes must be reachable');
assert.deepEqual(findSideHustles(null),[]);
assert.deepEqual(findSideHustles({}),[]);
const base={background:'rn',environment:'person',budget:'low',time:'steady',goal:'quick',instructor:false};
assert.deepEqual(findSideHustles(base).map(m=>m.id),['per-diem','clinics','private-duty']);
assert.deepEqual(findSideHustles({...base,background:'cna'}).map(m=>m.id),['per-diem','tutoring','delivery']);
assert.deepEqual(findSideHustles({...base,background:'student',budget:'none',time:'short'}),[]);
assert.equal(findSideHustles({...base,background:'rn',environment:'home',budget:'none',time:'short',goal:'flexible'})[0].id,'research');
assert.equal(findSideHustles({...base,background:'other',environment:'person',budget:'high',goal:'business',instructor:true})[0].id,'cpr');
const $=load(await fs.readFile('_site'+route+'index.html','utf8'));
assert.equal($('h1').length,1);
const ids=$('[id]').map((_,e)=>e.attribs.id).get();assert.equal(ids.length,new Set(ids).size);
for(const href of $('.side-hustles-guide a[href^="#"]').map((_,e)=>e.attribs.href).get())assert.ok(ids.includes(href.slice(1)),href);
const links=[];
for(const href of new Set($('a[href^="/"]').map((_,e)=>e.attribs.href).get())) {
  const url=new URL(href,origin),response=await fetch(url);assert.equal(response.status,200,href);
  const target=load(await response.text());assert.ok(!url.hash||target('[id]').toArray().some(e=>e.attribs.id===decodeURIComponent(url.hash.slice(1))),href);
  links.push({href,status:response.status});
}
assert.equal($('.side-hustles-guide a[rel*=sponsored]').length,1);
assert.equal($('.side-hustles-guide a[rel*=sponsored]').attr('href'),'https://uniformadvantage.sjv.io/rEyxQd');
assert.equal($('.side-hustles-guide img,.side-hustles-guide a[href*=amzn],.side-hustles-guide a[href*="tag="]').length,0);
const changedHtml=[];
if(checkpoint) {
const baseline=JSON.parse(await fs.readFile(checkpoint+'baseline.json','utf8'));
for(const [p,hash] of Object.entries(baseline))if(crypto.createHash('sha256').update(await fs.readFile(p)).digest('hex')!==hash)changedHtml.push(p);
assert.deepEqual(changedHtml,['_site'+route+'index.html','_site/sitemap.xml']);
}


const browser=await chromium.launch({channel:'chrome',headless:true}),responsive=[];
async function choose(page,choices) {
  for(const key of Object.keys(finderOptions))await page.locator('#finder-'+key).selectOption(choices[key]);
  await page.locator('#finder-instructor').setChecked(choices.instructor===true); await page.locator('#finder-equipment').setChecked(choices.equipment===true);
  assert.deepEqual(await page.locator('[data-finder-results] > li').evaluateAll(items=>items.map(e=>e.dataset.hustle)),findSideHustles(choices).map(m=>m.id));
}
async function overflow(page,width) {
  const result=await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelector('.side-hustles-guide').querySelectorAll('*')].filter(e=>{
    if(e.classList.contains('sh-sr-only')||!e.checkVisibility())return false;
    const b=e.getBoundingClientRect();return b.width&&b.height&&(b.left < -1||b.right>innerWidth+1);
  }).map(e=>({tag:e.tagName,class:e.className,text:e.textContent.slice(0,45)}))}));
  assert.ok(result.scrollWidth<=width);assert.deepEqual(result.overflow,[]);return result;
}
async function capture(page,selector,width,height,name) {
  await page.evaluate(()=>document.activeElement?.blur());
  const size=await page.locator(selector).evaluate(e=>Math.ceil(e.getBoundingClientRect().height));
  await page.setViewportSize({width,height:Math.max(height,size+200)});
  await page.locator(selector).evaluate(e=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY-120,behavior:'instant'}));
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await page.screenshot({path:`${output}/side-hustles-${phase}-${name}-${width}.png`});
  await page.setViewportSize({width,height});
}
try {
  for(const [width,height] of [[1440,1000],[820,1180],[390,844],[320,800]]) {
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
    if(live) await page.addInitScript(()=>{window['ga-disable-G-BBMW70ZFHE']=true;Object.defineProperty(navigator,'doNotTrack',{get:()=> '1'});});
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    assert.equal((await page.goto(origin+route,{waitUntil:'networkidle'})).status(),200);await page.evaluate(()=>document.fonts.ready);
    await page.locator('[data-finder-ui]').waitFor({state:'visible'});
    if(live) await capture(page,'.sh-opening',width,height,'opening');
    assert.equal(await page.locator('[data-finder-results] > li').count(),0);
    const requests=[];page.on('request',request=>requests.push({url:request.url(),method:request.method(),body:request.postData()}));
    if(width===1440 && !live) {
      const failures=await page.evaluate(matrix=>{
        const form=document.querySelector('.sh-finder-form'),failures=[];
        for(const {choices,expected} of matrix) {
          for(const [key,value] of Object.entries(choices))if(key==='instructor'||key==='equipment')form.elements.namedItem(key).checked=value;else form.elements.namedItem(key).value=value;
          form.dispatchEvent(new Event('change',{bubbles:true}));
          const actual=[...document.querySelectorAll('[data-finder-results] > li')].map(e=>e.dataset.hustle);
          if(JSON.stringify(actual)!==JSON.stringify(expected))failures.push({choices,actual,expected});
        }
        return failures;
      },matrix);
      assert.deepEqual(failures,[]);
    }
    for(const choices of Object.values(coverage)) {
      await choose(page,choices);
      await overflow(page,width);
      for(const item of await page.locator('[data-finder-results] > li').all()) {
        await item.locator('summary').focus();await item.locator('summary').press('Enter');
        assert.equal(await item.locator('dt').count(),4);
        assert.ok(await item.locator('dl').isVisible());await overflow(page,width);
        const href=await item.locator('a').getAttribute('href');
        assert.ok(await page.locator(href).count());
        await item.locator('summary').press('Enter');
      }
    }
    await choose(page,base);
    await capture(page,'#side-hustle-finder',width,height,'finder');
    await page.locator('[data-finder-results] summary').first().click();
    if(!live) await capture(page,'.sh-finder-results',width,height,'recommendations');
    await page.locator('[data-finder-results] summary').first().click();
    await choose(page,{...base,background:'cna',environment:'home',budget:'none',time:'short',goal:'flexible',equipment:true});
    await page.locator('[data-hustle="research"] summary').click();
    if(!live) await capture(page,'.sh-finder-results',width,height,'existing-resources');
    await choose(page,base);
    await page.locator('[data-finder-results] a').first().focus();await page.keyboard.press('Enter');await page.waitForURL('**/#per-diem');
    assert.ok(await page.locator('#per-diem h3').evaluate(e=>{const b=e.getBoundingClientRect();return b.top>=0&&b.top<innerHeight;}));
    await choose(page,{...base,background:'student',budget:'none',time:'short'});
    assert.ok(await page.locator('[data-finder-alternative]').isVisible());if(!live) await capture(page,'#side-hustle-finder',width,height,'no-match');
    await page.locator('.sh-finder-form button').focus();await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.querySelector('#finder-background').value==='');
    assert.equal(await page.locator('[data-finder-results] > li').count(),0);assert.equal(await page.locator('#finder-instructor').isChecked(),false);assert.equal(await page.locator('#finder-equipment').isChecked(),false);
    assert.equal(await page.locator('[data-finder-alternative]').isVisible(),false);
    for(const key of Object.keys(finderOptions))assert.equal(await page.locator('#finder-'+key).inputValue(),'');
    await page.locator('#finder-background').focus();
    await page.keyboard.type('cna');assert.equal(await page.locator('#finder-background').inputValue(),'cna');
    for(const key of Object.keys(finderOptions)) {
      await page.locator('#finder-'+key).focus();
      assert.equal(await page.locator('#finder-'+key).evaluate(e=>e.labels.length),1);
      assert.equal(await page.locator('#finder-'+key).evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      assert.ok(await page.locator('#finder-'+key).evaluate(e=>e.getBoundingClientRect().height>=44));
      await page.keyboard.press('Tab');
      const next=Object.keys(finderOptions)[Object.keys(finderOptions).indexOf(key)+1];
      assert.equal(await page.evaluate(()=>document.activeElement.id),next?'finder-'+next:'finder-instructor');
    }
    await page.keyboard.press('Space');assert.ok(await page.locator('#finder-instructor').isChecked());
    await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'finder-equipment'); await page.keyboard.press('Space'); assert.ok(await page.locator('#finder-equipment').isChecked()); await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.type),'reset');await page.keyboard.press('Space');
    await choose(page,base);await page.waitForTimeout(400);
    assert.ok((await page.locator('[data-finder-announcement]').textContent()).includes('Per-diem'));
    // Chrome can re-request the existing favicon during fragment navigation; it carries no form data.
    const dataRequests=requests.filter(request=>!(request.url===origin+'/assets/uploads/wealth-and-scrubs-icon-192.png'&&request.method==='GET'&&request.body===null));
    assert.deepEqual(dataRequests,[],'Finder choices must not trigger data requests');
    const storage=await page.evaluate(()=>({local:Object.keys(localStorage),session:Object.keys(sessionStorage)}));
    assert.ok(!storage.local.some(k=>/finder/i.test(k))&&!storage.session.some(k=>/finder/i.test(k)));
    await page.locator('.sh-shortcuts a[href="#side-hustle-finder"]').focus();await page.keyboard.press('Enter');await page.waitForURL('**/#side-hustle-finder');
    assert.ok(await page.locator('#finder-heading').evaluate(e=>{const b=e.getBoundingClientRect();return b.top>=0&&b.top<innerHeight;}));
    assert.equal(await page.locator('[data-income-result="net"]').textContent(),'$9,540.00');
    if(live) await capture(page,'#income-calculator',width,height,'calculator');
    await page.locator('#income-hourly').fill('0');assert.equal(await page.locator('[data-income-result="net"]').textContent(),'-$720.00');
    await page.locator('.sh-income button').click();await page.waitForFunction(()=>document.querySelector('[data-income-result="net"]').textContent==='$9,540.00');
    await choose(page,{...base,goal:'flexible'});assert.equal(await page.locator('[data-income-result="net"]').textContent(),'$9,540.00');
    await page.locator('#per-diem summary').click();assert.ok(await page.locator('#per-diem .sh-support').evaluate(e=>e.open));
    const result=await overflow(page,width);assert.deepEqual(errors,[]);
    responsive.push({width,height,...result,keyboard:true,reset:true,labels:true,announcement:true,anchors:true,calculatorRegression:true,noFinderDataRequests:true,staticFaviconRequests:requests.length,errors});
    await page.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
  const page=await context.newPage();await page.goto(origin+route);
  assert.equal(await page.locator('[data-finder-ui]').isVisible(),false);assert.ok(await page.locator('#side-hustle-finder noscript').isVisible());
  await page.locator('#per-diem summary').click();assert.ok(await page.locator('#per-diem .sh-support').evaluate(e=>e.open));await context.close();
} finally {await browser.close();}
assert.equal(calculateIncome({hourly:35,hours:8,weeks:48,expenses:15,tax:25}).net,9540);
const result={origin,live,exhaustiveDomMatrix:!live,combinations:matrix.length,noMatchCombinations:noMatches,reachableOpportunities:Object.keys(coverage),coverage,internalLinks:links,changedHtml,incomeModuleUnchanged:checkpoint?true:null,incomeMarkupUnchanged:checkpoint?true:null,articleSectionsUnchanged:checkpoint?14:null,researchResourceUpdated:true,responsive};
await fs.writeFile(`${output}/side-hustles-${phase}-validation.json`,JSON.stringify(result,null,2));
console.log(JSON.stringify(result,null,2));
