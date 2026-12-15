// Checks the question bank and the option shuffle. Run with `npm test`.
import { validateBank, shuffleOptions, isAnswerCorrect } from '../../shared/exam-kit/scoring.js';
import { questions } from '../src/data/questions.js';
import { domains } from '../src/data/domains.js';
import { skills, MIN_PER_SKILL } from '../src/data/skills.js';

const problems = validateBank(domains, questions, skills, MIN_PER_SKILL);

// Near-duplicate question text.
const seenText = new Map();
for (const q of questions) {
  const key = q.question.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 80);
  if (seenText.has(key)) problems.push(`Question ${q.id}: same opening as ${seenText.get(key)}`);
  seenText.set(key, q.id);
}

// The shuffle must keep the same correct answer text.
const shuffled = shuffleOptions(questions);
shuffled.forEach((q, i) => {
  const orig = questions[i];
  const text = (qq) => [].concat(qq.correct).map((c) => qq.options[c]).sort().join('|');
  if (text(q) !== text(orig)) problems.push(`Question ${q.id}: shuffle changed the correct answer`);
  if (!isAnswerCorrect(q, q.correct)) problems.push(`Question ${q.id}: scoring rejects its own answer`);
});

const counts = Object.fromEntries(domains.map((d) => [d.id, questions.filter((q) => q.domain === d.id).length]));
const positions = shuffled.filter((q) => !Array.isArray(q.correct)).reduce((a, q) => ({ ...a, [q.correct]: (a[q.correct] || 0) + 1 }), {});

const perSkill = Object.keys(skills).map((id) => questions.filter((q) => q.skill === id).length);
console.log(`${questions.length} questions; per domain`, counts, '; correct-answer positions after shuffle', positions);
console.log(`${Object.keys(skills).length} skills; questions per skill min ${Math.min(...perSkill)}, max ${Math.max(...perSkill)}`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All questions valid.');

// Mock exam picker: right size, no repeats, weighted like the exam guide.
import { pickMockExam } from '../../shared/exam-kit/scoring.js';
const ids = pickMockExam(questions, domains, 75);
const mockDomains = Object.fromEntries(domains.map((d) => [d.id, ids.filter((id) => questions.find((q) => q.id === id).domain === d.id).length]));
if (ids.length !== 75 || new Set(ids).size !== 75) {
  console.error('Mock exam picker returned', ids.length, 'ids,', new Set(ids).size, 'unique');
  process.exit(1);
}
console.log('Mock exam domain split', mockDomains);

// Diagrams and cheatsheet: every diagram lays out cleanly on desktop and phone,
// every lesson has its docs link, distinction and practice, every domain has traps
// and comparisons.
import { checkSpec, specFromSteps } from '../../shared/exam-kit/diagram-geometry.js';
import { diagrams } from '../src/visuals/diagrams.js';
import { lessons } from '../src/data/lessons.js';
import { compare, traps } from '../src/data/cheatsheet-extras.js';
const vproblems = [];
for (const l of lessons) {
  const spec = l.diagram ? diagrams[l.diagram] : specFromSteps({ id: l.id, title: l.title, doc: { url: l.doc }, steps: l.steps, topology: l.topology });
  if (!spec) vproblems.push(`Lesson ${l.id}: missing diagram ${l.diagram}`);
  else vproblems.push(...checkSpec(spec));
  if (!/^https:\/\/docs\.aws\.amazon\.com\//.test(l.doc)) vproblems.push(`Lesson ${l.id}: docs link`);
  if (!l.distinction || !l.practice) vproblems.push(`Lesson ${l.id}: missing distinction or practice`);
}
for (const d of domains) {
  if (!lessons.some((l) => l.domain === d.id)) vproblems.push(`Domain ${d.id}: no architecture lessons`);
  if (!(traps[d.id] || []).length) vproblems.push(`Domain ${d.id}: no exam traps`);
  if (!(compare[d.id] || []).length) vproblems.push(`Domain ${d.id}: no comparisons`);
  for (const c of compare[d.id] || []) if (!c.resources?.length) vproblems.push(`Domain ${d.id}: comparison "${c.topic}" has no docs link`);
}
if (vproblems.length) { console.error(vproblems.join('\n')); process.exit(1); }
console.log(`${lessons.length} lessons, ${Object.keys(diagrams).length} hand-drawn diagrams: layout OK on desktop and phone.`);

// ---------- cheatsheet structure, self-tests and matchers ----------
import { buildCheatsheet, itemPool } from '../src/data/build-cheatsheet.js';
import { layout } from '../src/data/cheatsheet-layout.js';
import { hookOrder, sorters, spotFault, patternChallenges, sampleEvents, filterChallenges, sampleLogs, evaluateScp } from '../src/visuals/testers-data.js';
import { matches, parsePattern } from '../src/visuals/match/event-pattern.js';
import { compileFilter } from '../src/visuals/match/log-filter.js';

const cp = [];
const { domains: sheet, intro } = buildCheatsheet();
const used = new Map();
const lessonUse = new Map();
const testerIds = [...Object.keys(sorters), 'hookOrder', 'spotFault', 'eventPattern', 'logFilter', 'scpChecker'];
const sectionIds = new Set();
for (const d of layout) for (const s of d.sections) {
  if (sectionIds.has(s.id)) cp.push(`Section id ${s.id} is used twice`);
  sectionIds.add(s.id);
  if (!s.summary) cp.push(`Section ${s.id}: no summary`);
  for (const sk of s.skills) if (!skills[sk]) cp.push(`Section ${s.id}: unknown skill ${sk}`);
  let docs = 0;
  for (const it of s.items) {
    if (it.base) used.set(it.base, (used.get(it.base) || 0) + 1);
    if (it.lesson) { lessonUse.set(it.lesson, (lessonUse.get(it.lesson) || 0) + 1); docs += 1; }
    if (it.tester && !testerIds.includes(it.tester)) cp.push(`Section ${s.id}: unknown tester ${it.tester}`);
    if (it.tester || it.visual || it.resources) docs += 1;
    if (it.base && itemPool().get(it.base)?.resources) docs += 1;
  }
  if (!docs) cp.push(`Section ${s.id}: no AWS docs link anywhere in it`);
}
const deliberatelyDropped = ['DR strategies']; // replaced by the DR lab
for (const topic of itemPool().keys()) {
  const n = used.get(topic) || 0;
  if (n === 0 && !deliberatelyDropped.includes(topic)) cp.push(`Cheatsheet item "${topic}" is not placed in any section`);
  if (n > 1) cp.push(`Cheatsheet item "${topic}" appears ${n} times`);
}
for (const l of lessons) if (!lessonUse.has(l.id)) cp.push(`Lesson ${l.id} is not placed in any section`);
for (const sk of Object.keys(skills)) {
  if (!layout.some((d) => d.sections.some((s) => s.skills.includes(sk)))) cp.push(`Skill ${sk} has no cheatsheet section`);
}
if (!intro || !sheet.every((d) => d.sections.at(-1).recapSection)) cp.push('Intro or recap sections missing');

for (const [id, so] of Object.entries(sorters)) for (const r of so.rounds) if (!so.options.includes(r.answer)) cp.push(`Sorter ${id}: answer "${r.answer}" is not an option`);
for (const set of hookOrder.sets) if (new Set(set.items).size !== set.items.length) cp.push(`Hook order ${set.name}: duplicates`);
for (const sc of spotFault.scenarios) {
  cp.push(...checkSpec(sc.spec).filter((e) => !/docs link|walkthrough/.test(e)));
  if (!sc.spec.nodes.some((x) => x.id === sc.fault)) cp.push(`Spot the fault ${sc.spec.id}: fault node missing`);
}

// Every tester challenge must be solvable, and its starting text must not already solve it.
const patternSolutions = [
  { source: ['aws.config'], detail: { newEvaluationResult: { complianceType: ['NON_COMPLIANT'] } } },
  { source: ['aws.guardduty'], detail: { severity: [{ numeric: ['>=', 7] }] } },
  { source: ['aws.ec2'], 'detail-type': ['EC2 Instance State-change Notification'], detail: { state: ['stopped', 'terminated'] } },
  { 'detail-type': ['AWS API Call via CloudTrail'], detail: { eventName: [{ prefix: 'AuthorizeSecurityGroup' }] } },
];
patternChallenges.forEach((c, i) => {
  const hits = (p) => sampleEvents.filter((e) => matches(p, e.event)).map((e) => e.id).sort().join();
  if (hits(patternSolutions[i]) !== [...c.target].sort().join()) cp.push(`Pattern task ${i + 1}: reference solution does not solve it`);
  const start = parsePattern(c.start);
  if (start.pattern && hits(start.pattern) === [...c.target].sort().join()) cp.push(`Pattern task ${i + 1}: already solved at start`);
});
const filterSolutions = ['{ $.status >= 500 }', '{ $.path = "/api/orders*" && $.latencyMs > 1000 }', '?ERROR ?WARN -{', '{ $.path != "/health" }'];
filterChallenges.forEach((c, i) => {
  const run = (p) => { const f = compileFilter(p); return f.test ? sampleLogs.map((l, k) => (f.test(l) ? k : -1)).filter((k) => k >= 0).join() : `ERR ${f.error}`; };
  if (run(filterSolutions[i]) !== c.target.join()) cp.push(`Filter task ${i + 1}: reference solution gives ${run(filterSolutions[i])}`);
  if (run(c.start) === c.target.join()) cp.push(`Filter task ${i + 1}: already solved at start`);
});
if (evaluateScp('dev', 'ec2:RunInstances', 'us-east-1').allowed) cp.push('SCP: should deny EC2 outside allowed Regions');
if (!evaluateScp('dev', 'iam:CreateRole', 'us-east-1').allowed) cp.push('SCP: global services should pass');
if (!evaluateScp('mgmt', 'ec2:RunInstances', 'us-east-1').allowed) cp.push('SCP: management account is never restricted');

if (cp.length) { console.error(cp.join('\n')); process.exit(1); }
console.log(`Cheatsheet: ${sectionIds.size} sections, every item and lesson placed once, every skill covered; ${testerIds.length} self-tests all solvable.`);
