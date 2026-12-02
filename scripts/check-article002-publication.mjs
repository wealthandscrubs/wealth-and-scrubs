import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {load} from 'cheerio';

const phase=process.argv[2];
assert.ok(['before','after'].includes(phase));
const root='output/article002-phase7';
const origin='https://wealthandscrubs.com';
const article='/2026/06/02/15-side-hustles-nurses-can-start-this-weekend/';
const expectedRoot=`${root}/${phase==='before'?'baseline-source':'release-source'}/_site`;
const digest=value=>crypto.createHash('sha256').update(value).digest('hex');
function normalize(html) {
  const $=load(html);
  // Cloudflare's independently injected performance beacon is not repository content.
  $('script[data-cf-beacon],script[src*="cloudflareinsights.com"]').remove();
  return $.html().replace(/\s+/g,' ').trim();
}
async function get(url) {
  const r=await fetch(new URL(url,origin),{signal:AbortSignal.timeout(30000),headers:{DNT:'1'}});
  return {status:r.status,url:r.url,headers:r.headers,body:Buffer.from(await r.arrayBuffer())};
}
const report={phase,checkedAt:new Date().toISOString(),pages:[],protectedAssets:[]};
for(const file of (await fs.readdir(expectedRoot,{recursive:true})).filter(p=>p.endsWith('.html'))) {
  const route='/'+file.replace(/index\.html$/,'');
  const r=await get(route),html=r.body.toString();
  const finalPath=new URL(r.url).pathname;
  const finalFile=finalPath.endsWith('/')?finalPath.slice(1)+'index.html':finalPath.slice(1);
  const expected=await fs.readFile(path.join(expectedRoot,finalFile),'utf8');
  const record={route,status:r.status,finalUrl:r.url,hash:digest(html),normalizedHash:digest(normalize(html)),matchesExpected:normalize(html)===normalize(expected)};
  if(phase==='after') {
    const before=JSON.parse(await fs.readFile(`${root}/before-verification.json`,'utf8')).pages.find(p=>p.route===route);
    record.changedFromBefore=before.normalizedHash!==record.normalizedHash;
  }
  const target=`${root}/${phase}/${file}`;
  await fs.mkdir(path.dirname(target),{recursive:true});
  await fs.writeFile(target,r.body);
  report.pages.push(record);
}
for(const route of ['/assets/css/site.css?v=20260906-home-final','/assets/js/site.js','/planners/']) {
  const r=await get(route);
  report.protectedAssets.push({route,status:r.status,hash:digest(r.body)});
}
const response=await get(article),$=load(response.body.toString());
report.metadata={title:$('title').text(),description:$('meta[name=description]').attr('content'),canonical:$('link[rel=canonical]').attr('href'),robots:$('meta[name=robots]').attr('content'),googlebot:$('meta[name=googlebot]').attr('content'),xRobotsTag:response.headers.get('x-robots-tag'),og:Object.fromEntries($('meta[property^="og:"]').toArray().map(e=>[e.attribs.property,e.attribs.content])),twitter:Object.fromEntries($('meta[name^="twitter:"]').toArray().map(e=>[e.attribs.name,e.attribs.content])),schema:JSON.parse($('script[type="application/ld+json"]').first().text())};
if(phase==='after') {
  const before=JSON.parse(await fs.readFile(`${root}/before-verification.json`,'utf8'));
  report.changedPages=report.pages.filter(p=>p.changedFromBefore).map(p=>p.route);
  report.protectedUnchanged=report.protectedAssets.every(p=>before.protectedAssets.some(b=>b.route===p.route&&b.status===p.status&&b.hash===p.hash));
  report.assets=[];
  const urls=new Set($('img[src],script[src],link[rel=stylesheet]').toArray().map(e=>e.attribs.src||e.attribs.href).filter(u=>u.startsWith('/')));
  $('img[srcset]').each((_,e)=>e.attribs.srcset.split(',').forEach(part=>urls.add(part.trim().split(/\s+/)[0])));
  urls.add(report.metadata.og['og:image']);
  for(const url of urls) {const r=await get(url);report.assets.push({url,status:r.status,type:r.headers.get('content-type'),bytes:r.body.length});}
  const sitemapResponse=await get('/sitemap.xml'),sitemap=load(sitemapResponse.body.toString(),{xmlMode:true});
  const entry=sitemap('url').filter((_,e)=>sitemap(e).find('loc').text()===origin+article);
  report.sitemap={status:sitemapResponse.status,lastmod:entry.find('lastmod').text()};
  report.robotsTxt=(await get('/robots.txt')).body.toString();
  const affiliate=await get('https://uniformadvantage.sjv.io/rEyxQd');
  report.affiliate={source:$('.side-hustles-guide a[rel*=sponsored]').attr('href'),status:affiliate.status,destination:affiliate.url,attributes:$('.side-hustles-guide a[rel*=sponsored]').attr('rel'),disclosure:$('.sh-intro .sh-note').text()};
  report.sections=$('.sh-opportunity').toArray().map(e=>({id:e.attribs.id,title:$(e).find('h3').text().trim()}));
  report.crawlers=[];
  for(const agent of ['facebookexternalhit/1.1','Pinterestbot/1.0','Googlebot/2.1']) {
    const r=await fetch(origin+article,{headers:{'User-Agent':agent,DNT:'1'},signal:AbortSignal.timeout(30000)});
    const doc=load(await r.text());
    report.crawlers.push({agent,status:r.status,title:doc('meta[property="og:title"]').attr('content'),canonical:doc('link[rel=canonical]').attr('href')});
  }
  assert.equal(response.status,200);
  assert.equal($('h1').length,1);
  assert.equal(report.sections.length,15);
  assert.equal(report.metadata.canonical,origin+article);
  assert.equal(report.metadata.robots,'index, follow');
  assert.ok(!/noindex/i.test(report.metadata.xRobotsTag||''));
  assert.equal(report.sitemap.lastmod,'2026-12-01T00:00:00.000Z');
  const schema=report.metadata.schema['@graph'].find(e=>e['@type']==='BlogPosting');
  assert.equal(schema.datePublished,'2026-06-02T00:00:00.000Z');
  assert.equal(schema.dateModified,report.sitemap.lastmod);
  assert.equal(schema.image,report.metadata.og['og:image']);
  assert.ok(report.assets.every(a=>a.status===200));
  assert.equal(report.affiliate.source,'https://uniformadvantage.sjv.io/rEyxQd');
  assert.equal(report.affiliate.status,200);
  assert.equal(new URL(report.affiliate.destination).hostname,'www.uniformadvantage.com');
  assert.equal(new URL(report.affiliate.destination).searchParams.get('irpid'),'6872210');
  assert.ok(report.affiliate.disclosure.includes('may earn a commission'));
  assert.equal($('.side-hustles-guide a[rel*=sponsored]').length,1);
  assert.equal($('.side-hustles-guide a[href*="amzn.to"],.side-hustles-guide a[href*="tag="]').length,0);
  assert.equal(report.protectedUnchanged,true);
  assert.deepEqual(report.changedPages,[article]);
  assert.ok(report.crawlers.every(c=>c.status===200&&c.canonical===origin+article&&c.title===report.metadata.og['og:title']));
}
await fs.writeFile(`${root}/${phase}-verification.json`,JSON.stringify(report,null,2));
assert.ok(report.pages.every(p=>p.status===200&&p.matchesExpected),JSON.stringify(report.pages.filter(p=>p.status!==200||!p.matchesExpected)));
console.log(JSON.stringify({phase,pages:report.pages.length,changed:report.changedPages,protectedUnchanged:report.protectedUnchanged,assets:report.assets?.length,metadata:report.metadata.title,sitemap:report.sitemap},null,2));
