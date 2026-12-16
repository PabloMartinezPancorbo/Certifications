# exam-kit

Shared engine for the exam-prep apps in this repo: the Overview, Cheatsheet,
Practice Questions, Mock Exam and Resources tabs, scoring, per-domain stats, saved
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
| `skills` | Optional `{ '1.1a': 'label' }`; questions carry `skill`, the validator checks coverage |
| `mockExam` | Optional `{ questions: 75, minutes: 180 }` for the timed mock exam |
| `resources` | `[{ title, links: [{ name, url }] }]` |

Icons are inline SVGs in `icons.jsx`, so no icon package is needed. Vite needs `resolve.dedupe` for `react` and `react-dom`, and
Tailwind's `content` must include `../shared/**/*.{js,jsx}`; both are already
set in the DevOps app's config.

## Files

- `ExamApp.jsx` — the app shell and tabs
- `MockExam.jsx` — timed exam weighted by domain, question map, flags, results
- `ui.jsx` — question card, text helpers, saved state
- `scoring.js` — scoring, shuffle, mock-exam picker, question validator (no React)
- `icons.jsx`, `themes.js`, `exam-kit.css`

## Building without GitHub Actions

If Actions can't run, build with esbuild and commit `docs/<app>/` directly;
see the commit "Publish DevOps Pro quiz build" for the exact commands.

## Diagrams and labs

- `FlowDiagram.jsx` draws an animated architecture from a spec (nodes on a
  grid, lanes for accounts/Regions, edges with moving packets, a step-by-step
  walkthrough). Phones get a one-column layout automatically.
- `diagram-geometry.js` has the layout maths, `specFromSteps()` (build a spec
  from a list of steps) and `checkSpec()` (tests fail on overlaps or long labels).
- `Lab.jsx` gives the controls | visual | readout frame used by interactive labs.
- Apps plug extra cheatsheet content in with `config.renderItem(item)`.

## Cheatsheet features (Cheatsheet.jsx, SelfTests.jsx)

- Sections carry `id`, `summary` and `skills`. Skills link the cheatsheet to the
  question bank: a score per section, "Test this topic" (filters Practice to
  those skills) and "Revise this" on wrong answers (practice and mock review).
- Navigation: sticky domain chips, search, expand/collapse all, deep links
  `#cheatsheet/<section-id>`, and `#recap` (printable traps + comparison tables;
  items marked `recap: true`).
- `config.cheatsheetIntro` renders a section above the domains.
- Self-tests: `ScenarioSorter`, `OrderTester`, `SpotTheFault` (tap the broken
  node in a FlowDiagram), plus `FlowDiagram` props `onNode`, `marks`, `bare`,
  and `StepList` for processes that are a sequence rather than an architecture.

## Without React (vanilla/)

For apps that are not React (the ServiceNow CSA app is plain HTML and JS),
`vanilla/` renders the same diagrams and self-tests from the same spec format
and styles (`visuals.css`), using the same `diagram-geometry.js`:

```js
import { mountFlow, mountSorter, mountOrder, mountFault } from '../shared/exam-kit/vanilla/index.js';
mountFlow(el, spec, { docLabel: 'ServiceNow docs' });   // diagram + Play / Previous / Next
mountSorter(el, { title, options, rounds });            // "which one?" scenarios
mountOrder(el, { title, prompt, sets });                 // tap items in order
mountFault(el, { title, scenarios });                    // tap the broken node
```

Bundle with esbuild (`--format=iife`) and ship `visuals.css` next to it.
`checkSpec()` accepts AWS and ServiceNow docs links.
