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
