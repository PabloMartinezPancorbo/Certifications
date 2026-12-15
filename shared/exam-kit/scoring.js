// Pure scoring helpers shared by every exam app. No React here, so tests can
// import this file directly with Node.

export const isMultiple = (question) => Array.isArray(question.correct);

export const isAnswerCorrect = (question, selected) => {
  if (isMultiple(question)) {
    const picked = new Set(selected || []);
    const right = new Set(question.correct);
    return picked.size === right.size && [...picked].every((i) => right.has(i));
  }
  return selected === question.correct;
};

// selected: { [id]: index | index[] }, revealed: { [id]: true }
export const summarize = (questions, selected, revealed) => {
  let answered = 0;
  let correct = 0;
  for (const q of questions) {
    if (!revealed[q.id]) continue;
    answered += 1;
    if (isAnswerCorrect(q, selected[q.id])) correct += 1;
  }
  const percentage = answered ? Math.round((correct / answered) * 100) : 0;
  return { total: questions.length, answered, correct, percentage };
};

export const domainStats = (domains, questions, selected, revealed) =>
  domains.map((domain) => {
    const inDomain = questions.filter((q) => q.domain === domain.id);
    return { ...domain, ...summarize(inDomain, selected, revealed) };
  });

// Which band a score falls in, used for colours and celebrations.
export const scoreTier = (summary, passMark) => {
  if (summary.answered === 0) return 'idle';
  if (summary.percentage === 100) return 'perfect';
  if (summary.percentage >= 95) return 'excellent';
  if (summary.percentage >= passMark) return 'pass';
  return 'fail';
};

// Shuffles each question's options with a fixed seed (its id), remapping
// `correct`, so the right answer isn't always in the same position but the
// order stays stable between visits and saved progress still lines up.
const seededRandom = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

export const shuffleOptions = (questions) =>
  questions.map((q) => {
    const rand = seededRandom(Number(q.id) * 7919 + 17);
    const order = q.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const newIndex = (oldIdx) => order.indexOf(oldIdx);
    return {
      ...q,
      options: order.map((i) => q.options[i]),
      correct: isMultiple(q) ? q.correct.map(newIndex).sort((a, b) => a - b) : newIndex(q.correct),
    };
  });

// Checks a question bank for mistakes. Returns a list of problems (empty = OK).
export const validateBank = (domains, questions) => {
  const problems = [];
  const domainIds = new Set(domains.map((d) => d.id));
  const seen = new Set();
  for (const q of questions) {
    const where = `Question ${q.id}`;
    if (seen.has(q.id)) problems.push(`${where}: duplicate id`);
    seen.add(q.id);
    if (!domainIds.has(q.domain)) problems.push(`${where}: unknown domain ${q.domain}`);
    if (!q.question || !q.explanation) problems.push(`${where}: missing text or explanation`);
    if (!Array.isArray(q.options) || q.options.length < 3) problems.push(`${where}: needs 3+ options`);
    const inRange = (i) => Number.isInteger(i) && i >= 0 && i < q.options.length;
    if (isMultiple(q)) {
      if (q.correct.length < 2) problems.push(`${where}: multi-answer needs 2+ correct`);
      if (!q.correct.every(inRange)) problems.push(`${where}: correct index out of range`);
      if (new Set(q.correct).size !== q.correct.length) problems.push(`${where}: repeated correct index`);
      const n = q.correct.length;
      const word = ['', '', 'TWO', 'THREE', 'FOUR'][n];
      if (word && !q.question.includes(`(Choose ${word}.)`)) problems.push(`${where}: should say (Choose ${word}.)`);
    } else if (!inRange(q.correct)) {
      problems.push(`${where}: correct index out of range`);
    }
    if (new Set(q.options).size !== q.options.length) problems.push(`${where}: duplicate options`);
  }
  return problems;
};
