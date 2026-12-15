// Turns cheatsheet-layout.js into the cheatsheet the app renders, pulling
// items from cheatsheet.js / cheatsheet-extras.js / lessons.js. Pure: tests
// import it to check that nothing is lost or duplicated.
import { cheatsheet as base } from './cheatsheet.js';
import { compare, moreTopics, traps } from './cheatsheet-extras.js';
import { examTechnique, layout } from './cheatsheet-layout.js';
import { lessons } from './lessons.js';

const lessonById = Object.fromEntries(lessons.map((l) => [l.id, l]));

// Every reusable item, by topic name. Comparison tables are recap material.
export const itemPool = () => {
  const pool = new Map();
  base.forEach((d) => d.sections.forEach((s) => s.content.forEach((it) => pool.set(it.topic, { ...it }))));
  Object.values(compare).flat().forEach((it) => pool.set(it.topic, { ...it, recap: true }));
  Object.values(moreTopics).forEach((it) => pool.set(it.topic, { ...it }));
  return pool;
};

const textOf = (v) => (typeof v === 'string' ? v : Array.isArray(v) ? v.map(textOf).join(' ') : v && typeof v === 'object' ? Object.values(v).map(textOf).join(' ') : '');

export const buildCheatsheet = () => {
  const pool = itemPool();
  const seenLesson = new Set();
  const domains = layout.map(({ domain, sections }) => {
    const baseDomain = base[domain - 1];
    const built = sections.map((s) => {
      const content = s.items.map((it) => {
        if (it.base) {
          const found = pool.get(it.base);
          if (!found) throw new Error(`Section ${s.id}: no item "${it.base}"`);
          const out = { ...found };
          (it.omit || []).forEach((k) => delete out[k]);
          if (it.topic) out.topic = it.topic;
          return out;
        }
        if (it.lesson) {
          const l = lessonById[it.lesson];
          if (!l) throw new Error(`Section ${s.id}: no lesson "${it.lesson}"`);
          const notes = !seenLesson.has(it.lesson);
          seenLesson.add(it.lesson);
          return { lesson: it.lesson, mode: it.mode, notes, search: textOf(l) };
        }
        return { ...it };
      });
      return { ...s, content, searchText: `${s.title} ${s.summary} ${textOf(content)}`.toLowerCase() };
    });
    built.push({
      id: `d${domain}-recap`,
      title: 'Recap: exam traps',
      summary: 'The details that rule out wrong answers in this domain.',
      skills: [],
      recapSection: true,
      content: [{ topic: 'Exam traps', details: traps[domain], recap: true }],
      searchText: `exam traps ${textOf(traps[domain])}`.toLowerCase(),
    });
    return { title: baseDomain.title, domain, sections: built };
  });
  const intro = { ...examTechnique, searchText: `${examTechnique.title} ${textOf(examTechnique.items)}`.toLowerCase(), content: examTechnique.items };
  return { domains, intro };
};
