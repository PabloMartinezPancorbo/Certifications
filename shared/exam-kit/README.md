# exam-kit

Shared engine for the exam-prep apps in this repo: the Overview, Cheatsheet,
Practice Questions and Resources tabs, scoring, per-domain stats, saved
progress and the end-of-test celebration.

## Use it in a new exam app

1. Copy `aws-devops-quiz-src/` to `<name>-src/` and change `base`/`outDir` in `vite.config.js`.
2. Replace the files in `src/data/` and the facts in `src/exam.config.js`.
3. Copy `.github/workflows/build_devops_quiz.yml`, changing the folder names.
4. Run `npm test` (checks every question) and `npm run build`.

## Config shape

| Field | Meaning |
| --- | --- |
| `code` | Exam code, also used as the saved-progress key |
| `title`, `subtitle`, `theme` | Header text; theme is `orange`, `indigo` or `teal` |
| `passMark` | Percentage used to colour scores and decide the celebration |
| `examFacts`, `successFactors`, `studyTips` | Lists of strings |
| `domains` | `[{ id, name, weight, tasks? }]` |
| `cheatsheet` | `[{ title, sections: [{ title, content: [{ topic, details, table?, resources? }] }] }]` |
| `questions` | `[{ id, domain, question, options, correct, explanation, reference? }]` — `correct` is an index, or an array of indexes for "Choose TWO/THREE" |
| `resources` | `[{ title, links: [{ name, url }] }]` |

Icons are inline SVGs in `icons.jsx`, so no icon package is needed. Vite needs `resolve.dedupe` for `react` and `react-dom`, and
Tailwind's `content` must include `../shared/**/*.{js,jsx}`; both are already
set in the DevOps app's config.
