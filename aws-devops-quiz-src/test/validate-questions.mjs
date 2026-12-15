// Checks the question bank and the option shuffle. Run with `npm test`.
import { validateBank, shuffleOptions, isAnswerCorrect } from '../../shared/exam-kit/scoring.js';
import { questions } from '../src/data/questions.js';
import { domains } from '../src/exam.config.js';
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
