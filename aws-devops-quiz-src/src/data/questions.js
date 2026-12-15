// All DOP-C02 questions. Each one has a `skill` id from skills.js.
import { coreQuestions } from './questions-core.js';
import { d1 } from './questions-d1.js';
import { d2 } from './questions-d2.js';
import { d3 } from './questions-d3.js';
import { d4 } from './questions-d4.js';
import { d5 } from './questions-d5.js';
import { d6 } from './questions-d6.js';

export const questions = [...coreQuestions, ...d1, ...d2, ...d3, ...d4, ...d5, ...d6].sort(
  (a, b) => a.domain - b.domain || a.id - b.id,
);
