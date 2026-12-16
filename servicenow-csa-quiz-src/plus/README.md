# CSA add-on (plus.js / plus.css)

Adds to the ServiceNow CSA app in `docs/servicenow-csa-quiz/`, without changing
its content:

- **Animated flows** with a step-by-step walkthrough in 8 lessons (business rule
  timing, update sets, imports and coalesce, catalog fulfilment, notifications,
  ACL evaluation, Workflow Studio, knowledge lifecycle).
- **Self-tests**: "which one?" sorters (UI policy vs client script vs data
  policy vs business rule vs ACL; personalise vs configure vs customise; catalog
  item types), put-in-order tests, and spot-the-misconfiguration diagrams.
- **Lesson score badges** from your practice answers, **lesson search** across
  all domains, **deep links** (`#lesson-5.3`, `#recap`), a sticky lesson header,
  and a printable **Recap** tab (rule to remember + traps for all 30 objectives).
- The app adds **Revise this →** to wrong answers (practice and mock review).

Content lives in `data.js`; `main.js` wires it into the app through
`window.CSAPlus.afterRender(tab)`, called at the end of the app's `render()`.

Build (no npm needed): `./build.sh` → `docs/servicenow-csa-quiz/plus.js` and
`plus.css`. Test: `node test.mjs` (layout, labels, answers, every widget placed).

Both files are in the service worker's offline list (`sw.js`, cache `v2`), so
the installed Android/iOS app gets them and works offline. Bump the cache
version in `sw.js` whenever the cached file list changes.
