// node servicenow-csa-quiz-src/plus/test.mjs — checks the CSA visual content.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { checkSpec, stackLayout, stackRoutes, STACK } from '../../shared/exam-kit/diagram-geometry.js';
import { faults, flows, lessonWidgets, orders, sorters } from './data.js';

const problems = [];
const ctx = {};
vm.runInNewContext(fs.readFileSync(new URL('../../docs/servicenow-csa-quiz/content.js', import.meta.url), 'utf8').replace(/^const (CSA_\w+)=/gm, 'this.$1='), ctx);
const lessonIds = new Set(ctx.CSA_BLUEPRINTS.csa.domains.flatMap((d) => d.tasks.map((t) => t.id)));

const phoneOk = (spec) => {
  const layout = stackLayout(spec);
  const routes = stackRoutes(spec, layout);
  if (routes.some((r) => !r.d || /NaN/.test(r.d))) problems.push(`${spec.id}: bad phone route`);
  const right = Math.max(...routes.filter((r) => !r.straight).map((r) => r.mid.x), 0);
  if (right > STACK.W) problems.push(`${spec.id}: phone arrows leave the screen`);
};

for (const spec of Object.values(flows)) { problems.push(...checkSpec(spec)); phoneOk(spec); }
for (const f of Object.values(faults)) {
  for (const sc of f.scenarios) {
    // Fault diagrams have no walkthrough or docs link of their own.
    problems.push(...checkSpec(sc.spec).filter((p) => !/docs link|walkthrough/.test(p)));
    if (!sc.spec.nodes.some((x) => x.id === sc.fault)) problems.push(`${sc.spec.id}: fault node missing`);
    phoneOk(sc.spec);
  }
}
for (const [k, s] of Object.entries(sorters)) {
  s.rounds.forEach((r, i) => { if (!s.options.includes(r.answer)) problems.push(`sorter ${k} round ${i + 1}: answer not an option`); });
  for (const o of s.options) if (!s.rounds.some((r) => r.answer === o)) problems.push(`sorter ${k}: option ${o} never used`);
}
for (const [k, o] of Object.entries(orders)) for (const set of o.sets) {
  if (new Set(set.items).size !== set.items.length) problems.push(`order ${k}: duplicate items`);
  if (set.items.length < 3) problems.push(`order ${k}: too short`);
}
const pools = { flow: flows, sorter: sorters, order: orders, fault: faults };
for (const [id, list] of Object.entries(lessonWidgets)) {
  if (!lessonIds.has(id)) problems.push(`lessonWidgets: unknown lesson ${id}`);
  for (const [kind, key] of list) if (!pools[kind]?.[key]) problems.push(`lesson ${id}: missing ${kind} ${key}`);
}
const used = new Set(Object.values(lessonWidgets).flat().map(([k, v]) => `${k}:${v}`));
for (const [kind, pool] of Object.entries(pools)) for (const key of Object.keys(pool)) if (!used.has(`${kind}:${key}`)) problems.push(`${kind} ${key} is not placed in any lesson`);

assert.deepEqual(problems, []);
console.log(`CSA visuals: ${Object.keys(flows).length} flows, ${Object.keys(sorters).length} sorters, ${Object.keys(orders).length} order tests, ${Object.keys(faults).length} fault diagrams across ${Object.keys(lessonWidgets).length} lessons — all valid.`);
