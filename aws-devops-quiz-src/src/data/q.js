// Compact question builder: domain comes from the skill id's first digit.
export const q = (id, skill, question, options, correct, explanation) => ({
  id,
  domain: Number(skill[0]),
  skill,
  question,
  options,
  correct,
  explanation,
});
