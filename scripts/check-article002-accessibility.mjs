import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {calculateIncome, incomeLimits} from '../src/assets/js/side-hustle-income.js';

const {chromium} = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:8082';
const live = new URL(origin).hostname === 'wealthandscrubs.com';
const route = '/2026/06/02/15-side-hustles-nurses-can-start-this-weekend/';
const browser = await chromium.launch({channel:'chrome', headless:true});
const results = [];
const defaults = {hourly:35, hours:8, weeks:48, expenses:15, tax:25};
const cases = [defaults, {...defaults,hourly:0}, {...defaults,expenses:0}, {...defaults,hourly:1,hours:1,expenses:20}, {hourly:28.75,hours:7.5,weeks:46.5,expenses:12.34,tax:22.5}, {hourly:0,hours:0,weeks:0,expenses:0,tax:0}, {...defaults,weeks:0}, {...defaults,hours:0}, {...defaults,tax:0}, {...defaults,tax:100}, {hourly:10000,hours:168,weeks:52,expenses:100000,tax:100}];
try {
  for (const width of [1440,820,390,320]) {
    const page = await browser.newPage({viewport:{width,height:1000}});
    if(live) await page.addInitScript(()=>{window['ga-disable-G-BBMW70ZFHE']=true;Object.defineProperty(navigator,'doNotTrack',{get:()=> '1'});});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if(message.type() === 'error') errors.push(message.text()); });
    await page.goto(origin + route, {waitUntil:'networkidle'});
    await page.evaluate(() => document.fonts.ready);
    for (const input of cases) {
      for (const [key,value] of Object.entries(input)) await page.locator('#income-'+key).fill(String(value));
      const expected = calculateIncome(input);
      for (const key of ['gross','expenses','reserve','net','monthly','weekly']) assert.equal(await page.locator(`[data-income-result="${key}"]`).textContent(), new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(expected[key]));
    }
    for (const [key,max] of Object.entries(incomeLimits)) {
      for (const invalid of ['-1',String(max+1),'0.001','']) {
        await page.locator('.sh-income button').click();
        await page.waitForFunction(() => document.querySelector('#income-hourly').value === '35');
        await page.locator('#income-'+key).fill(invalid);
        assert.equal(await page.locator('#income-'+key).getAttribute('aria-invalid'), 'true');
        assert.ok((await page.locator('.sh-income-error').textContent()).length);
      }
    }
    await page.locator('.sh-income button').click();
    await page.waitForFunction(() => document.querySelector('[data-income-result="net"]').textContent === '$9,540.00');
    for (const item of await page.locator('.side-hustles-guide details').all()) await item.evaluate(e => e.open = true);
    const review = await page.evaluate(() => {
      const article = document.querySelector('.side-hustles-guide');
      const visible = [...article.querySelectorAll('*')].filter(e => e.checkVisibility() && !e.classList.contains('sh-sr-only'));
      const overflow = visible.filter(e => { const r=e.getBoundingClientRect(); return r.width && (r.left < -1 || r.right > innerWidth+1); }).map(e => e.tagName+'.'+e.className);
      const unlabeled = [...article.querySelectorAll('input,select,button')].filter(e => !e.labels?.length && !e.getAttribute('aria-label') && !e.textContent.trim()).map(e => e.id);
      const rgb = color => (color.match(/[\d.]+/g) || []).map(Number);
      const luminance = c => c.slice(0,3).map(v => { v/=255; return v<=.04045 ? v/12.92 : ((v+.055)/1.055)**2.4; }).reduce((v,c,i) => v+c*[.2126,.7152,.0722][i],0);
      const failures = [];
      let checked = 0, minimum = 100;
      for (const e of visible) {
        if(![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
        const style = getComputedStyle(e), foreground=rgb(style.color);
        let parent=e, background;
        while(parent) { const c=rgb(getComputedStyle(parent).backgroundColor); if(c.length===3 || c[3]===1){background=c;break;} parent=parent.parentElement; }
        if(!background || foreground[3]===0) continue;
        const a=luminance(foreground), b=luminance(background), ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
        const size=parseFloat(style.fontSize), large=size>=24 || (size>=18.66 && Number(style.fontWeight)>=700);
        checked++; minimum=Math.min(minimum,ratio);
        if(ratio < (large?3:4.5)) failures.push({tag:e.tagName,text:e.textContent.trim().slice(0,65),ratio,size,color:style.color,background});
      }
      return {scrollWidth:document.documentElement.scrollWidth, overflow, unlabeled, contrast:{checked,minimum,failures}};
    });
    assert.ok(review.scrollWidth <= width);
    assert.deepEqual(review.overflow, []);
    assert.deepEqual(review.unlabeled, []);
    assert.deepEqual(review.contrast.failures, []);
    await page.keyboard.press('Tab');
    await page.locator('.sh-eyebrow').focus();
    const focus = await page.locator('.sh-eyebrow').evaluate(e => ({color:getComputedStyle(e).outlineColor,style:getComputedStyle(e).outlineStyle}));
    assert.equal(focus.style,'solid');
    assert.equal(focus.color,'rgb(214, 180, 106)');
    assert.ok(await page.locator('.sh-return a').first().evaluate(e => e.getBoundingClientRect().height >= 24));
    for (const control of await page.locator('.sh-finder select,.sh-income input,.sh-finder button,.sh-income button').all()) assert.ok(await control.evaluate(e=>e.getBoundingClientRect().height>=44));
    for (const img of await page.locator('img').all()) {
      if(await img.isVisible()) {
        await img.scrollIntoViewIfNeeded();
        await img.evaluate(e => e.decode());
      } else {
        const response = await page.request.get(await img.evaluate(e=>e.src));
        assert.equal(response.status(),200);
      }
    }
    const images = await page.locator('img').evaluateAll(elements => elements.map(e=>({src:e.currentSrc||e.src,visible:e.checkVisibility(),loaded:e.complete&&e.naturalWidth>0,alt:e.getAttribute('alt'),loading:e.loading,width:e.width,height:e.height})));
    assert.ok(images.every(e=>!e.visible||e.loaded), JSON.stringify(images));
    const resources = await page.evaluate(() => ({resources:performance.getEntriesByType('resource').map(e=>({name:e.name,bytes:e.transferSize,duration:Math.round(e.duration)})),domContentLoaded:Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)}));
    assert.deepEqual(errors, []);
    results.push({width,...review,focus,touchTargets:'44px tool controls; 24px return links; inline text links excepted',calculatorCases:cases.length,invalidBrowserCases:20,images,resources,errors});
    await page.close();
  }
} finally { await browser.close(); }
await fs.writeFile(`output/playwright/side-hustles-${live?'phase7-live':'phase6'}-accessibility.json`,JSON.stringify(results,null,2));
console.log(JSON.stringify(results.map(({width,contrast,calculatorCases,invalidBrowserCases,errors})=>({width,contrast,calculatorCases,invalidBrowserCases,errors})),null,2));
