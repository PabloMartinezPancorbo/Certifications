# CSA Visual Academy — content and verification status (2026-12-13)

Independent, unofficial preparation. Published blueprint: https://learning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554

## Current inventory

- 30/30 published objectives with lessons and questions; 324 questions, including 88 multiple-select; 129 glossary entries; 12 existing high-yield cards plus 57 applied scenario cards (not necessarily unique new concepts); 17 comparison tables; 30 developer-instance labs; 12 simplified simulations.
- Preserved original Cert Prep question IDs and local storage keys. New question IDs use mastery/advanced prefixes.
- New content links to official documentation; source-linked does not mean independent claim-by-claim fact certification. Some references are broad entry points, and new scenario cards intentionally revisit core concepts. Original questions require an independent factual audit. Practical exercises require actual developer-instance execution to verify.
- Exam format modeled as 60 questions, 90 minutes, with weight allocation 4/6/12/12/18/8. Official passing threshold undisclosed. Study accuracy is not an official exam score.

## Automated checks (JavaScript execution with stub document, not a browser)

```json
{
  "errs": [],
  "questions": 324,
  "invalid": 0,
  "unique": 324,
  "multi": 88,
  "counts": [
    26,
    22,
    73,
    51,
    91,
    61
  ],
  "mock": 60,
  "weights": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "labs": 30,
  "tables": 17,
  "simulations": 12
}
````

## Remaining work

Full browser/mobile and deployment testing; source verification for every legacy and new claim, release-specific behaviors and lab execution; expand toward 1200 diverse original questions, 350 distinct concepts, 30 simulations, 40 decision tables, 100 study cards. Question quantity alone is not proof of mastery. Do not represent this as comprehensive official training or a guaranteed pass.

## Second mastery iteration — 2026-12-13

Current inventory supersedes the earlier snapshot: 360 questions, 193 unique glossary concepts, 18 interactive simulations, 30 lessons, 30 labs, 17 decision tables and 69 study/scenario cards. Added 64 distinct glossary concepts and 36 original scenarios based on targeted primary-documentation review. Corrected the knowledge base contributor exception in csa052 while preserving its identifier. Six new simulations cover knowledge eligibility, query grouping, client script events, data pills, data policies and reference storage.

Regression checks executed against the actual content and inline app script in a stub document: no rendering exceptions across tabs and 18 simulations, correct knowledge contributor exception and property-dependent denial, correct two-versus-three query matches, and 100% mock score on a correct answer set. 360 unique question IDs and no invalid answer indices or missing references. Not full browser tests. GitHub Pages live URL could not be retrieved via the available web tool; deployment remains independently unconfirmed. Targeted documentation review is not a complete factual audit. Outstanding targets: 1200 questions, 350 concepts, 30 simulations, 40 tables, 100 cards, actual browser and developer-instance verification.
