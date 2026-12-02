import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {load} from 'cheerio';
import {calculateIncome, incomeLimits} from '../src/assets/js/side-hustle-income.js';

const run = promisify(execFile);
const route = '/2026/06/02/15-side-hustles-nurses-can-start-this-weekend/';
const canonical = 'https://wealthandscrubs.com' + route;
const $ = load(await fs.readFile('_site' + route + 'index.html', 'utf8'));
assert.equal($('link[rel=canonical]').attr('href'), canonical);
assert.equal($('h1').length, 1);
assert.equal($('meta[name=robots]').attr('content'), 'index, follow');
assert.equal($('meta[property="og:url"]').attr('content'), canonical);
assert.equal($('meta[property="og:type"]').attr('content'), 'article');
assert.equal($('meta[name="twitter:card"]').attr('content'), 'summary_large_image');
assert.equal($('meta[property="og:image:width"]').attr('content'), '1200');
assert.ok($('meta[property="og:image:alt"]').attr('content').includes('stethoscope'));
const graph = JSON.parse($('script[type="application/ld+json"]').first().text())['@graph'];
const schema = graph.find(item => item['@type'] === 'BlogPosting');
assert.equal(schema.headline, $('h1').text());
assert.equal(schema.author.name, 'Brooke | Wealth & Scrubs');
assert.equal(schema.mainEntityOfPage, canonical);
assert.equal(schema.datePublished, '2026-06-02T00:00:00.000Z');
assert.equal(schema.dateModified, '2026-12-01T00:00:00.000Z');
assert.equal(schema.image, $('meta[property="og:image"]').attr('content'));
const sitemap = load(await fs.readFile('_site/sitemap.xml', 'utf8'), {xmlMode:true});
assert.equal(sitemap('url').filter((_, e) => sitemap(e).find('loc').text() === canonical).find('lastmod').text(), schema.dateModified);
assert.ok(!(await fs.readFile('_site/robots.txt', 'utf8')).includes('Disallow: /\n'));
const headingLevels = $('.side-hustles-guide :is(h1,h2,h3,h4)').toArray().map(e => Number(e.tagName.slice(1)));
assert.ok(headingLevels.every((level, i) => !i || level <= headingLevels[i-1] + 1));
const affiliate = $('.side-hustles-guide a[rel*=sponsored]');
assert.equal(affiliate.length, 1);
assert.equal(affiliate.attr('href'), 'https://uniformadvantage.sjv.io/rEyxQd');
assert.ok(affiliate.attr('rel').includes('nofollow'));
assert.ok($('.sh-intro').text().includes('may earn a commission'));
assert.ok($('.side-hustles-guide').text().indexOf('Affiliate disclosure:') < $('.side-hustles-guide').text().indexOf('Uniform Advantage (affiliate link)'));
assert.equal($('.side-hustles-guide a[href*="amzn.to"],.side-hustles-guide a[href*="tag="]').length, 0);

const defaults = {hourly:35, hours:8, weeks:48, expenses:15, tax:25};
const cases = [
  ['defaults', defaults], ['zero earnings', {...defaults, hourly:0}],
  ['zero expenses', {...defaults, expenses:0}], ['loss', {...defaults, hourly:1, hours:1, expenses:20}],
  ['decimals', {hourly:28.75, hours:7.5, weeks:46.5, expenses:12.34, tax:22.5}],
  ['all zero', {hourly:0, hours:0, weeks:0, expenses:0, tax:0}],
  ['zero weeks', {...defaults, weeks:0}], ['zero hours', {...defaults, hours:0}],
  ['no reserve', {...defaults, tax:0}], ['full reserve', {...defaults, tax:100}],
  ['bounds', {hourly:10000, hours:168, weeks:52, expenses:100000, tax:100}]
];
const calculations = cases.map(([name, inputs]) => {
  const result = calculateIncome(inputs);
  const gross = inputs.hourly * inputs.hours * inputs.weeks;
  const expenses = inputs.expenses * inputs.weeks;
  const reserve = Math.max(gross-expenses, 0) * inputs.tax / 100;
  for (const [key, expected] of Object.entries({gross, expenses, reserve, net:gross-expenses-reserve, monthly:(gross-expenses-reserve)/12, weekly:(gross-expenses-reserve)/52})) assert.ok(Math.abs(result[key]-expected) < 0.000001, name + ' ' + key);
  return {name, inputs, result};
});
let invalidValues = 0;
for (const [key, max] of Object.entries(incomeLimits)) {
  for (const value of [-1, max+1, NaN, Infinity, -Infinity, '35', undefined, null, 0.001]) {
    assert.throws(() => calculateIncome({...defaults, [key]:value}), RangeError);
    invalidValues++;
  }
}
const links = [...new Set($('.side-hustles-guide a[href^="https:"]').map((_, e) => e.attribs.href).get())];
const external = [];
// A denied automated request is recorded for manual review, not treated as proof of a broken page.
for (const url of links) {
  try {
    const {stdout} = await run('curl', ['-sSL', '--max-time', '15', '-o', '/dev/null', '-w', '%{http_code}\n%{url_effective}', url], {timeout:20000});
    const [status, destination] = stdout.trim().split('\n');
    external.push({url, status:Number(status), destination});
  } catch (error) { external.push({url, status:0, error:error.message.slice(0,180)}); }
}
const result = {checkedAt:new Date().toISOString(), seo:{title:$('title').text().trim(), description:$('meta[name=description]').attr('content'), canonical, schema, headingHierarchy:'passed', sitemap:'passed', indexability:'passed'}, affiliate:{link:affiliate.attr('href'), disclosureBeforeRecommendation:true, trackingUnchanged:true}, calculations, invalidValues, external};
await fs.mkdir('output/playwright', {recursive:true});
await fs.writeFile('output/playwright/side-hustles-phase6-audit.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
