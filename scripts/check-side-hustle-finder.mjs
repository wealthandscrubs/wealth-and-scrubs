import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {load} from 'cheerio';
import {finderOptions, findSideHustles, hustleProfiles} from '../src/assets/js/side-hustle-finder.js';
import {calculateIncome} from '../src/assets/js/side-hustle-income.js';

const article = load(await fs.readFile(new URL('../src/posts/2026-06-02-15-side-hustles-nurses-can-start-this-weekend.html', import.meta.url), 'utf8'));
const budgets = {none:0, low:1, medium:2, high:3};
const times = {short:0, part:1, steady:2, more:3};
let combinations = [{}];
for (const [key, values] of Object.entries({...finderOptions, instructor:[false,true], equipment:[false,true]})) {
  combinations = combinations.flatMap(choices => values.map(value => ({...choices, [key]:value})));
}
const reached = new Set();
let noMatches = 0;
for (const choices of combinations) {
  const results = findSideHustles(choices);
  assert.ok(results.length <= 3);
  assert.equal(new Set(results.map(result => result.id)).size, results.length);
  if (!results.length) noMatches++;
  for (const result of results) {
    reached.add(result.id);
    assert.ok(result.backgrounds.includes(choices.background));
    assert.ok(choices.environment === 'either' || result.environments.includes(choices.environment));
    assert.ok(result.minimumBudget <= budgets[choices.budget]);
    assert.ok(result.time <= times[choices.time]);
    assert.ok(Object.hasOwn(result.goals, choices.goal));
    for (const key of ['name','why','startup','qualifications','income','considerations']) assert.ok(result[key]?.length);
    assert.equal(article('#' + result.id).length, 1);
    if (['student','other'].includes(choices.background)) assert.ok(!['per-diem','private-duty','clinics','research'].includes(result.id));
    if (choices.background === 'cna') assert.ok(!['private-duty','clinics'].includes(result.id));
    if (result.id === 'cpr') assert.equal(choices.instructor, true);
    if (result.id === 'research') assert.ok(['cna','lpn','rn'].includes(choices.background));
    if (result.id === 'per-diem' && choices.background === 'cna') assert.ok(result.qualifications.includes('CNA assignments only'));
  }
}
assert.equal(combinations.length, 3840);
assert.equal(hustleProfiles.length, 15);
assert.equal(reached.size, 15);
assert.deepEqual(findSideHustles(null), []);
assert.deepEqual(findSideHustles({}), []);
const base = {background:'rn', environment:'person', budget:'low', time:'steady', goal:'quick', instructor:false};
assert.deepEqual(findSideHustles(base).map(result => result.id), ['per-diem','clinics','private-duty']);
assert.deepEqual(findSideHustles({...base, background:'cna'}).map(result => result.id), ['per-diem','tutoring','delivery']);
assert.deepEqual(findSideHustles({...base, background:'student', budget:'none', time:'short'}), []);
const equipped = {...base, budget:'none', equipment:true};
for (const background of ['cna','lpn','rn']) assert.ok(findSideHustles({...base,background,environment:'home',budget:'none',time:'short',goal:'flexible'}).some(result=>result.id==='research'));
assert.ok(findSideHustles({...equipped, background:'student', time:'short'}).some(result => result.id === 'tutoring'));
assert.ok(findSideHustles({...equipped, background:'other', goal:'business', instructor:true}).some(result => result.id === 'cpr'));
assert.ok(!findSideHustles({...equipped, background:'other', goal:'business', instructor:false}).some(result => result.id === 'cpr'));
assert.ok(findSideHustles({...equipped, background:'other', environment:'home', goal:'flexible'}).some(result => result.id === 'remote-support'));
assert.ok(findSideHustles({...equipped, background:'other', environment:'home', goal:'scalable'}).some(result => result.id === 'kdp'));
const defaults = {hourly:35, hours:8, weeks:48, expenses:15, tax:25};
assert.deepEqual(calculateIncome(defaults), {gross:13440, expenses:720, profit:12720, reserve:3180, net:9540, monthly:795, weekly:9540/52});
assert.equal(calculateIncome({...defaults, hourly:0}).net, -720);
assert.equal(calculateIncome({...defaults, hourly:0}).reserve, 0);
assert.equal(calculateIncome({...defaults, expenses:0}).net, 10080);
assert.throws(() => calculateIncome({...defaults, hourly:NaN}), RangeError);
assert.equal(article('#side-hustle-finder').next().attr('id'), 'compare');
assert.equal(article('#compare').next().attr('id'), 'income-calculator');
console.log(JSON.stringify({test:fileURLToPath(import.meta.url), combinations:combinations.length, reachable:reached.size, noMatches, calculatorRegression:'passed', result:'passed'}, null, 2));
