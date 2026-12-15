// Checks the question bank and the option shuffle. Run with `npm test`.
import { validateBank, shuffleOptions, isAnswerCorrect } from '../../shared/exam-kit/scoring.js';
import { questions } from '../src/data/questions.js';
import { domains } from '../src/exam.config.js';

const problems = validateBank(domains, questions);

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

console.log(`${questions.length} questions; per domain`, counts, '; correct-answer positions after shuffle', positions);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All questions valid.');
