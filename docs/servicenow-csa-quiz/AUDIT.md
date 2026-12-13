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

## Third mastery iteration — 2026-12-13

Current inventory: 399 questions, 232 unique glossary entries, 24 simulations, 28 decision tables, 108 study/scenario cards, 30 lessons and 30 practical labs. Added 39 original questions and associated glossary entries/cards, 11 tables and 6 simulations focused on previously underrepresented instance cloning, installation, form configuration, analytics, Virtual Agent and Security Center objectives. Source links were reviewed against official documentation search results; full claim-level independent audit is still pending. The new glossary entries include overlapping learning concepts and distinct terminology; card count is not a count of unique underlying concepts.

Added reproducible Node regression script at test.cjs. Its JavaScript checks were executed against fetched source files in the tool runtime (not a real browser or Node process). Results:
```json
{
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 399,
  "unique": 399,
  "glossaryCount": 232,
  "glossaryUnique": 232,
  "simulationCount": 24,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 28,
  "labCount": 30,
  "cardCount": 108
}
```

GitHub Pages URL was attempted, but the web tool could not access it. Public deployment remains unconfirmed. Outstanding: diverse question expansion to 1200, glossary to 350, simulations to 30, tables to 40; real-browser/mobile, actual PDI and claim-level verification. Study-card and lab numerical targets now met.

## Fourth mastery iteration — 2026-12-13

Inventory: 427 questions, 278 unique glossary entries, 30 simulations, 40 decision tables, 108 study/scenario cards, 30 lessons and 30 practical labs. Added 28 source-linked original questions, 46 glossary entries, 12 tables and six interactive models covering personalization, notifications, catalog UI policies, CMDB Health and update-set context/preview. Official documentation retrieved for the targeted expansion; this is not an independent audit of every legacy or new claim. New tracking distinguishes exposures from answered questions, migrates old answered IDs without changing local storage key, records mock history and unseen-at-start scores, adds flag for review, and counts omitted mock answers as incorrect. Earlier app versions did not record viewed-only questions; historical unseen status cannot be reconstructed fully.

Executed regression logic using the actual source and a stub document in tool runtime (not a real browser):
```json
{
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 427,
  "unique": 427,
  "glossaryCount": 278,
  "glossaryUnique": 278,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

Remaining numerical targets: 773 questions and 72 glossary entries. Browser/mobile and PDI verification and full factual audit remain pending. Attempted to open the public URL using web access; the tool reported URL inaccessible, so Pages deployment is unconfirmed.

## Fifth mastery iteration — 2026-12-13

Inventory: 489 questions (469 core, 20 explicitly supplementary API questions), 350 unique glossary entries, 30 simulations, 40 decision tables, 108 study/scenario cards, 30 lessons and 30 practical labs. Added 62 source-linked original scenarios and 72 glossary entries, emphasizing navigation, task management, analytics, flow branching, knowledge and scripting. Supplementary API questions are available in their own practice mode and excluded from weighted mocks and core domain readiness. Glossary count includes technical methods and terminology, not 350 independently published exam objectives. Targeted source review is not a full factual audit.

Added desktop/mobile Chromium smoke test and GitHub Actions workflow; actual browser results must be confirmed from CI, not inferred from the stub tests. Executed JavaScript regression checks against current source in tool runtime:
```json
{
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 469,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 489,
  "unique": 489,
  "glossaryCount": 350,
  "glossaryUnique": 350,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

Remaining numerical target: 711 questions overall (731 if 1200 core questions are desired). Full factual audit, practical developer-instance verification and public deployment verification are outstanding; direct public URL remained inaccessible via web tool.

## Sixth mastery iteration — 2026-12-13

Inventory: 555 questions (535 core, 20 supplementary), 109 multi-select, 350 glossary entries, 30 simulations, 40 decision tables, 108 study/scenario cards, 30 lessons and 30 labs. Added 66 original higher-difficulty questions (21 multi-select) with individualized distractor explanations and direct official documentation links. Focus: flow execution roles, subflow isolation, ACL evaluation, import matching and mandatory enforcement, form configuration, catalog eligibility, UI policy inheritance and deployment. Targeted primary documentation was retrieved for these scenarios; whole-bank independent factual audit remains unfinished.

Regression logic executed against fetched app source with stub document: 555 unique IDs, 555 distinct normalized exact stems, complete explanations, all question source URL hosts under servicenow.com, 0 invalid references, 30/30 objective coverage, core counts by domain [38,34,122,108,145,88], correct mock allocation [4,6,12,12,18,8], perfect scoring and zero overlap for consecutive fresh mocks. All existing simulator and history checks passed. URL host checks do not validate every link or every claim; distinct exact stems do not establish conceptual independence.

CI remains unresolved: prior GitHub workflow runs failed with missing step summaries and log blob 404; local container could not resolve github.com to clone. Separated Node logic and Chromium browser into independent jobs to improve diagnosis; no browser pass confirmed. Latest workflow metadata: [{"id":49053647658,"name":"CSA Visual Academy tests","status":"completed","conclusion":"failure"}]. Outstanding: 645 questions to 1200 overall (665 to 1200 core), independent source audit, actual browser and PDI verification, public deployment confirmation.

## Seventh mastery iteration — 2026-12-13

Inventory: 581 questions (561 core, 20 supplementary), 120 multi-select, 350 glossary entries, 30 simulations, 40 tables, 108 cards, 30 lessons and 30 labs. Added 26 original source-linked scenarios covering navigation, installation, preferences, Virtual Agent and security. Targeted Zurich documentation reviewed; complete factual audit is outstanding. Domain counts [44,43,122,116,148,88]; normalized exact unique stems 581. Strict unseen mocks enforce freshness for each weighted domain; capacity starts at seven non-overlapping 60-question mocks. Topic-level readiness tracks all 30 objectives. Stub-environment regression results:
```json
{
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 581,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 120,
  "domainCounts": [
    44,
    43,
    122,
    116,
    148,
    88
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 561,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 581,
  "unique": 581,
  "glossaryCount": 350,
  "glossaryUnique": 350,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

Local Chromium and Python Playwright are installed but the container could not resolve raw.githubusercontent.com or the public GitHub Pages host, so exact source could not be transferred for a real browser run. No claim of passing browser/CI/deployment verification. Earlier CI failure logs remain unavailable. Remaining 619 questions to 1200 overall (639 core), complete claim-level source audit, browser/PDI/deployment verification.

## Eighth mastery iteration — 2026-12-13

Inventory: 617 questions (597 core and 20 supplementary), 129 multi-select, 350 glossary entries, 30 simulations, 40 decision tables, 108 study cards, 30 lessons and 30 practical labs. Added 36 original questions after targeted review of official documentation covering dictionary settings, cascade rules, dependent fields, CSDM v5, Security Center, preferences and upgrade management. Corrected CSDM naming in glossary and study guide (Service Instance formerly Application Service; Technology Management Service formerly Technical Service), maintaining legacy labels and existing progress IDs. Core question allocation by domain: [44,53,122,116,174,88]. Full fresh capacity increased from seven to eight 60-question weighted mocks.

Expanded regression suite tests exhaustion of the entire fresh mock capacity, not just a pair of mocks. Results from executing the source and test logic with a stub document in tool runtime (not real browser):
```json
{
  "fullFreshCapacity": 8,
  "fullFreshQuestionCount": 480,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 617,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 129,
  "domainCounts": [
    44,
    53,
    122,
    116,
    174,
    88
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 597,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 617,
  "unique": 617,
  "glossaryCount": 350,
  "glossaryUnique": 350,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

Remaining: 583 questions to 1200 overall (603 core), full claim-level audit, real browser/PDI testing and deployment verification. Prior CI failures remain unresolved; no CI or deployment success is claimed. Distinct IDs and stems do not prove conceptual independence or accuracy.

## Ninth mastery iteration — 2026-12-13

Inventory: 646 questions (626 core, 20 supplementary), 131 multi-select, 350 glossary entries, 30 simulations, 40 tables, 108 cards, 30 lessons and 30 labs. Added 29 original, source-linked questions covering installation compatibility and scheduling, dependencies, workspace preferences, ACL configuration and workflow errors/approvals. Reviewed the relevant official Zurich documentation. This is targeted review, not full independent factual auditing. Core question counts by domain [44,65,122,124,183,88]. Strict fresh mock capacity is now 10 weighted 60-question mocks. Regression logic executed against current source in a stub document:
```json
{
  "fullFreshCapacity": 10,
  "fullFreshQuestionCount": 600,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 646,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 131,
  "domainCounts": [
    44,
    65,
    122,
    124,
    183,
    88
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 626,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 646,
  "unique": 646,
  "glossaryCount": 350,
  "glossaryUnique": 350,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

Public CV project listing independently verified at https://pablomartinezpancorbo.github.io/ and clicking its CSA project link returned the live academy HTML shell at https://pablomartinezpancorbo.github.io/Certifications/servicenow-csa-quiz/ . This confirms public page availability, not successful client-side execution, current content version, or CI success. Earlier direct URL retrieval failures and browser CI failure remain unresolved; browser and PDI testing outstanding. Remaining: 554 questions to 1200 overall (574 core) and whole-bank factual verification.

## Additional security and data integrity scenarios

Added ten reference-linked core scenarios; full claim-level audit remains pending. Regression results (stub DOM):
```json
{
  "fullFreshCapacity": 10,
  "fullFreshQuestionCount": 600,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 690,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 138,
  "domainCounts": [
    44,
    65,
    136,
    132,
    193,
    100
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 670,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 690,
  "unique": 690,
  "glossaryCount": 350,
  "glossaryUnique": 350,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

## Focused ACL and data management audit — 2026-12-13

Added 24 original source-checked questions with individualized distractor explanations. Corrected legacy questions mastery035 and advanced001, glossary, mastery card, decision tables, visual guide, and simulator: failing matching Deny-Unless blocks access; where all matching restrictions pass, absence of a matching Allow-If has documented default-permit semantics, distinct from failed applicable positive rules. Other ACL layers still apply. Also corrected misleading first-match wording for positive ACL specificity. Zurich documentation (November 17, 2025) and Brazil documentation (October 27, 2026) agree on the no-match fallback. Existing question IDs retained; previous answer history may reflect earlier content, not the revised semantics. New questions cover event script lifecycle and IRE authority/precedence. Full-bank audit and live PDI verification remain outstanding. Regression results from stub DOM:
```json
{
  "aclDefaultAllow": true,
  "aclPositiveFail": true,
  "aclPositivePass": true,
  "aclRestrictionFail": true,
  "fullFreshCapacity": 10,
  "fullFreshQuestionCount": 600,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 714,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 142,
  "domainCounts": [
    44,
    65,
    136,
    132,
    217,
    100
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 694,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 714,
  "unique": 714,
  "glossaryCount": 350,
  "glossaryUnique": 350,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

714 total questions, 694 core; 506 more core questions needed for 20 fully unseen weighted mocks. No browser or public deployment success claimed.

## Visual experience redesign — 2026-12-13

Paused question expansion at 714 questions (694 core, 20 supplementary) in favour of visual learning UX, per user direction. Introduced a coherent light/dark design system: deep evergreen header, restrained semantic accent palette, editorial typography and spacing, responsive navigation, accessible focus states and reduced-motion handling. Redesigned the overview with progress-driven actions, curriculum cards and learning metrics. Replaced generic lesson flows with 30 objective-specific visual models across five reusable layouts and four bespoke diagrams (list/form example, request hierarchy, UI Policy branches, Business Rule timing). The 12 high-yield cards now use relevant concept models rather than generic placeholder diagrams. Grouped all 30 simulations in a navigable library. Existing lessons, practice questions, progress storage and exam engine retained. Browser smoke tests extended for mobile/desktop visual structure and overflow; real-browser rendering and public deployment remain unverified due to unresolved network/CI restrictions. No corporate affiliation or official endorsement is claimed.

Stub-DOM regression results:
```json
{
  "lessonVisualCount": 30,
  "allObjectiveModels": true,
  "layoutTypes": 5,
  "specialModels": true,
  "premiumOverview": true,
  "completeSimLibrary": true,
  "richHighYield": true,
  "aclDefaultAllow": true,
  "aclPositiveFail": true,
  "aclPositivePass": true,
  "aclRestrictionFail": true,
  "fullFreshCapacity": 10,
  "fullFreshQuestionCount": 600,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 714,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 142,
  "domainCounts": [
    44,
    65,
    136,
    132,
    217,
    100
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 694,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 714,
  "unique": 714,
  "glossaryCount": 350,
  "glossaryUnique": 350,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

## Responsive editorial redesign

Removed redundant nested lesson frames, simplified mobile navigation to a full-width two-row grid, reduced mobile padding and repetitive labels, and added semantic illustrations. 30 visual models and worked examples remain; 16 objectives use bespoke illustrations. Added browser smoke assertions for each of 30 lesson diagrams at 320, 390, 768 and 1440 CSS pixels, including navigation fit and horizontal overflow. Browser smoke assertions are committed but have not executed successfully in a real browser in this session: the container cannot resolve GitHub Pages and web retrieval is unavailable. Stub-DOM regression passed: {"lessonVisualCount":30,"allObjectiveModels":true,"layoutTypes":5,"specialModels":true,"premiumOverview":true,"completeSimLibrary":true,"richHighYield":true,"aclDefaultAllow":true,"aclPositiveFail":true,"aclPositivePass":true,"aclRestrictionFail":true,"fullFreshCapacity":10,"fullFreshQuestionCount":600,"repeatedFresh":0,"invalidFreshAllocation":0,"fullFreshExhausted":true,"strictAllFresh":true,"strictMode":true,"strictDecrement":true,"topicReadiness":true,"strictBlocked":true,"regularStillAvailable":true,"stemUnique":714,"explanationsComplete":true,"sourceURLs":true,"multiCount":142,"domainCounts":[44,65,136,132,217,100],"coreOnly":true,"optionalOnly":true,"coreCount":694,"excluded":true,"included":true,"mandatory":true,"optional":true,"blocked":true,"ready":true,"idempotent":true,"viewed":true,"missed":true,"history":true,"historyRendered":true,"errors":[],"coverage":30,"invalid":0,"questionCount":714,"unique":714,"glossaryCount":350,"glossaryUnique":350,"simulationCount":30,"allocation":[4,6,12,12,18,8],"perfect":true,"overlap":0,"contributor":true,"restrict":true,"queryA":true,"queryB":true,"clone":true,"form":true,"analytics":true,"va":true,"tableCount":40,"labCount":30,"cardCount":108}. No public deployment or browser visual verification claimed.

## Connected learning studio

All 350 existing glossary terms explicitly indexed to related lessons; all 30 objectives have concept strips and references, with clickable mapped diagram labels. Native reference dialogs, keyboard dismissal and linked lessons. Original responsive diagrams increased to 22 bespoke models; no third-party image licensing or hotlink dependencies. Added locally stored exam date, study time budget, activity history, streak, milestone cues, optional original Web Audio synthesis and reduced-motion-aware effects. Audio defaults off and pauses during active timed mocks. Daily practice reserves unseen domain quotas for remaining target mocks. Planner estimates and readiness goals are heuristic, not official passing criteria. Added browser smoke assertions but real browser and deployment verification remain outstanding. Logic regression (stub DOM):
```json
{
  "studioLinks": true,
  "allConceptStrips": true,
  "conceptLookup": true,
  "planDate": true,
  "audioDefault": true,
  "planReservation": true,
  "planMath": true,
  "bespokeCount": 22,
  "lessonVisualCount": 30,
  "allObjectiveModels": true,
  "layoutTypes": 5,
  "specialModels": true,
  "premiumOverview": true,
  "completeSimLibrary": true,
  "richHighYield": true,
  "aclDefaultAllow": true,
  "aclPositiveFail": true,
  "aclPositivePass": true,
  "aclRestrictionFail": true,
  "fullFreshCapacity": 10,
  "fullFreshQuestionCount": 600,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 714,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 142,
  "domainCounts": [
    44,
    65,
    136,
    132,
    217,
    100
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 694,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 714,
  "unique": 714,
  "glossaryCount": 350,
  "glossaryUnique": 350,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

## Complete bespoke visual curriculum

Replaced remaining eight generic lesson diagrams with a scope comparison matrix, record-action routes, annotated form anatomy, task assignment model, example Virtual Agent conversation, security remediation sequence, shared responsibility map and client/server sequence. Eight embedded mini checks, three additional connected glossary terms, less duplicate explanatory text. All 30 objectives now render bespoke models; 353 glossary terms linked. Source links accompany new concepts but full factual audit remains outstanding. Expanded browser smoke assertions; real-browser and deployment verification still not performed successfully in this environment. Stub-DOM regression:
```json
{
  "allBespoke": true,
  "microChecks": 8,
  "microCorrect": true,
  "scopeLinks": true,
  "compactScope": true,
  "studioLinks": true,
  "allConceptStrips": true,
  "conceptLookup": true,
  "planDate": true,
  "audioDefault": true,
  "planReservation": true,
  "planMath": true,
  "bespokeCount": 30,
  "lessonVisualCount": 30,
  "allObjectiveModels": true,
  "layoutTypes": 5,
  "specialModels": true,
  "premiumOverview": true,
  "completeSimLibrary": true,
  "richHighYield": true,
  "aclDefaultAllow": true,
  "aclPositiveFail": true,
  "aclPositivePass": true,
  "aclRestrictionFail": true,
  "fullFreshCapacity": 10,
  "fullFreshQuestionCount": 600,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 714,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 142,
  "domainCounts": [
    44,
    65,
    136,
    132,
    217,
    100
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 694,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 714,
  "unique": 714,
  "glossaryCount": 353,
  "glossaryUnique": 353,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

## Editorial subsection redesign

All 127 lesson subsections render as numbered editorial chapters with progressive disclosure, inline glossary links (where unambiguous and mapped), original source links, and practical guidance. All 335 original list items preserved. Seven secondary visual examples gain purpose-built illustrations; original examples remain expandable. All 30 objectives now include embedded knowledge checks (8 earlier, 22 new), separate from the 714-question exam bank. New checks do not consume unseen mock questions. Logic tests passed in stub DOM; browser tests expanded but not executed successfully; visual and deployment verification remain outstanding.
```json
{
  "fullLessonChecks": 30,
  "chapterSections": 127,
  "sourceFacts": 335,
  "retainedFacts": 340,
  "secondaryCount": 7,
  "chapterSources": true,
  "allMiniLogic": true,
  "codeUntouched": true,
  "allBespoke": true,
  "microChecks": 8,
  "microCorrect": true,
  "scopeLinks": true,
  "compactScope": true,
  "studioLinks": true,
  "allConceptStrips": true,
  "conceptLookup": true,
  "planDate": true,
  "audioDefault": true,
  "planReservation": true,
  "planMath": true,
  "bespokeCount": 30,
  "lessonVisualCount": 30,
  "allObjectiveModels": true,
  "layoutTypes": 5,
  "specialModels": true,
  "premiumOverview": true,
  "completeSimLibrary": true,
  "richHighYield": true,
  "aclDefaultAllow": true,
  "aclPositiveFail": true,
  "aclPositivePass": true,
  "aclRestrictionFail": true,
  "fullFreshCapacity": 10,
  "fullFreshQuestionCount": 600,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 714,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 142,
  "domainCounts": [
    44,
    65,
    136,
    132,
    217,
    100
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 694,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 714,
  "unique": 714,
  "glossaryCount": 353,
  "glossaryUnique": 353,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

## Visual refinement v7

Replaced all eight remaining uses of the generic diagram-box/branch/pipeline pattern inside the main lesson illustrations, including 4.2 catalog hierarchy, 6.1 live policy state demo, 6.2 lifecycle lanes, and five compact traces. Scope comparison (2.2) retains the previously committed comparison matrix. Removed generic fallback and detached worked-example blocks from main figures; original worked material remains in lesson chapters. Added version marker v7, browser tests for live UI policy behavior and legacy class absence, and regression check. Policy demonstration assumes initially optional field, one policy, and no conflicting policies. Stub DOM tests passed; real-browser rendering and live deployment remain unverified. Regression:
```json
{
  "noLegacyVisuals": true,
  "modelCatalog": true,
  "modelBusiness": true,
  "modelPolicy": true,
  "fullLessonChecks": 30,
  "chapterSections": 127,
  "sourceFacts": 335,
  "retainedFacts": 340,
  "secondaryCount": 7,
  "chapterSources": true,
  "allMiniLogic": true,
  "codeUntouched": true,
  "allBespoke": true,
  "microChecks": 8,
  "microCorrect": true,
  "scopeLinks": true,
  "compactScope": true,
  "studioLinks": true,
  "allConceptStrips": true,
  "conceptLookup": true,
  "planDate": true,
  "audioDefault": true,
  "planReservation": true,
  "planMath": true,
  "bespokeCount": 30,
  "lessonVisualCount": 30,
  "allObjectiveModels": true,
  "layoutTypes": 5,
  "specialModels": true,
  "premiumOverview": true,
  "completeSimLibrary": true,
  "richHighYield": true,
  "aclDefaultAllow": true,
  "aclPositiveFail": true,
  "aclPositivePass": true,
  "aclRestrictionFail": true,
  "fullFreshCapacity": 10,
  "fullFreshQuestionCount": 600,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 714,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 142,
  "domainCounts": [
    44,
    65,
    136,
    132,
    217,
    100
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 694,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 714,
  "unique": 714,
  "glossaryCount": 353,
  "glossaryUnique": 353,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```

## V8 simulation and guided lab studio

Replaced 30 simulation displays with non-wrapping connected rails, container-responsive vertical layouts, status-aware gates, contextual experiments, and related lesson links. Added bespoke inheritance, clone preservation and rule timing models. All 30 labs rewritten into 162 explicit steps with prerequisites, expected outcomes, reflection prompts, references, persistent checklists and estimated durations. Original lab IDs and briefs retained in content source; existing completion history unchanged. Planner uses estimated PDI work of 694 minutes initially; mock review overlaps timed examination preparation. Some navigation and features vary by release and permissions. Selected official Zurich references verified; other links reused from existing content. No real PDI execution or real-browser verification claimed. Public v8 URL retrieval failed. Browser smoke suite updated. Stub-DOM results:
```json
{
  "simDesigns": true,
  "completeLabGuides": true,
  "labStepTotal": 162,
  "installBlocked": true,
  "installReady": true,
  "responsiveTopologies": true,
  "stepCountOK": true,
  "labRendered": true,
  "noLegacyVisuals": true,
  "modelCatalog": true,
  "modelBusiness": true,
  "modelPolicy": true,
  "fullLessonChecks": 30,
  "chapterSections": 127,
  "sourceFacts": 335,
  "retainedFacts": 340,
  "secondaryCount": 7,
  "chapterSources": true,
  "allMiniLogic": true,
  "codeUntouched": true,
  "allBespoke": true,
  "microChecks": 8,
  "microCorrect": true,
  "scopeLinks": true,
  "compactScope": true,
  "studioLinks": true,
  "allConceptStrips": true,
  "conceptLookup": true,
  "planDate": true,
  "audioDefault": true,
  "planReservation": true,
  "planMath": true,
  "bespokeCount": 30,
  "lessonVisualCount": 30,
  "allObjectiveModels": true,
  "layoutTypes": 5,
  "specialModels": true,
  "premiumOverview": true,
  "completeSimLibrary": true,
  "richHighYield": true,
  "aclDefaultAllow": true,
  "aclPositiveFail": true,
  "aclPositivePass": true,
  "aclRestrictionFail": true,
  "fullFreshCapacity": 10,
  "fullFreshQuestionCount": 600,
  "repeatedFresh": 0,
  "invalidFreshAllocation": 0,
  "fullFreshExhausted": true,
  "strictAllFresh": true,
  "strictMode": true,
  "strictDecrement": true,
  "topicReadiness": true,
  "strictBlocked": true,
  "regularStillAvailable": true,
  "stemUnique": 714,
  "explanationsComplete": true,
  "sourceURLs": true,
  "multiCount": 142,
  "domainCounts": [
    44,
    65,
    136,
    132,
    217,
    100
  ],
  "coreOnly": true,
  "optionalOnly": true,
  "coreCount": 694,
  "excluded": true,
  "included": true,
  "mandatory": true,
  "optional": true,
  "blocked": true,
  "ready": true,
  "idempotent": true,
  "viewed": true,
  "missed": true,
  "history": true,
  "historyRendered": true,
  "errors": [],
  "coverage": 30,
  "invalid": 0,
  "questionCount": 714,
  "unique": 714,
  "glossaryCount": 353,
  "glossaryUnique": 353,
  "simulationCount": 30,
  "allocation": [
    4,
    6,
    12,
    12,
    18,
    8
  ],
  "perfect": true,
  "overlap": 0,
  "contributor": true,
  "restrict": true,
  "queryA": true,
  "queryB": true,
  "clone": true,
  "form": true,
  "analytics": true,
  "va": true,
  "tableCount": 40,
  "labCount": 30,
  "cardCount": 108
}
```
