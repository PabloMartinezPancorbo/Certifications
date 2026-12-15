// Cheatsheet tab: sticky navigation (domain chips, search, expand all,
// printable recap), sections with one-line summaries, a score from the
// practice questions on the section's skills, "Test this topic", and deep
// links (#cheatsheet/<section-id>).
import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, FileText } from './icons.jsx';
import { renderInlineCode, ResourceLink, splitSentences } from './ui.jsx';

export const CheatsheetItem = ({ item, renderItem }) => {
  const custom = renderItem ? renderItem(item) : null;
  if (item.updates) {
    return (
      <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
        <div className="text-xs font-semibold tracking-wider text-sky-800 uppercase mb-1">Changed since the exam guide</div>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-800">
          {item.updates.map((u) => <li key={u}>{u}</li>)}
        </ul>
      </div>
    );
  }
  return (
    <div className={custom && !item.details && !item.table ? '' : 'border-l-4 border-blue-500 pl-4'}>
      {item.topic && !custom && <h4 className="font-semibold text-gray-800 mb-2">{item.topic}</h4>}
      {item.details && (
        <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
          {item.details.map((detail, i) =>
            typeof detail === 'string' ? (
              <li key={i}>{renderInlineCode(detail)}</li>
            ) : (
              <li key={i} className="list-none ml-1">
                <div className="flex items-start gap-2">
                  <span className="text-gray-500">⤷</span>
                  <span className="text-gray-700 text-sm font-semibold">{detail.name}:</span>
                </div>
                <div className="ml-6 mt-1 space-y-0.5">
                  {splitSentences(detail.text).map((s, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <span className="text-gray-400">→</span>
                      <span className="text-gray-600 text-sm">{renderInlineCode(s)}</span>
                    </div>
                  ))}
                </div>
              </li>
            ),
          )}
        </ul>
      )}
      {item.table && (
        <div className="mt-3 overflow-x-auto">
          {item.table.title && <p className="text-sm font-semibold text-gray-700 mb-2">{item.table.title}</p>}
          <table className="min-w-full border border-gray-300 text-sm">
            <thead className="bg-gray-100">
              <tr>
                {item.table.headers.map((h, i) => (
                  <th key={`${h}${i}`} className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-700">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {item.table.rows.map((row, r) => (
                <tr key={r} className="hover:bg-gray-50">
                  {row.map((cell, c) => (
                    <td key={c} className="border border-gray-300 px-3 py-2 text-gray-600">{renderInlineCode(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {custom}
      {item.resources && (
        <div className="mt-3 flex flex-col gap-1">
          {item.resources.map((r) => <ResourceLink key={r.url} href={r.url} small>{r.name}</ResourceLink>)}
        </div>
      )}
    </div>
  );
};

const scoreColour = (s, passMark) => (!s.answered ? 'bg-gray-100 text-gray-500' : s.percentage >= passMark ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800');

const Section = ({ section, open, toggle, renderItem, score, passMark, onTest, theme }) => (
  <div id={`sec-${section.id}`} className="bg-white rounded-lg shadow-md overflow-hidden scroll-mt-28">
    <button onClick={toggle} aria-expanded={open} className="w-full px-5 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-start justify-between gap-3 text-left">
      <span className="min-w-0">
        <span className="block text-lg font-semibold text-gray-800">{section.title}</span>
        {section.summary && <span className="block text-sm text-gray-500 mt-0.5">{section.summary}</span>}
      </span>
      <span className="flex items-center gap-2 shrink-0 mt-1">
        {score && score.total > 0 && (
          <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${scoreColour(score, passMark)}`} title="Practice questions on this section">
            {score.answered ? `${score.correct}/${score.answered}` : `${score.total} Qs`}
          </span>
        )}
        {open ? <ChevronDown className="w-5 h-5 text-gray-600" /> : <ChevronRight className="w-5 h-5 text-gray-600" />}
      </span>
    </button>
    {open && (
      <div className="px-5 py-4 space-y-5">
        {score && score.total > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-gray-50 border border-gray-200 px-4 py-3">
            <span className="text-sm text-gray-700">
              {score.answered
                ? <>You've answered <b>{score.answered}</b> of {score.total} questions on this section: <b>{score.percentage}%</b> correct.</>
                : <>{score.total} practice questions cover this section.</>}
            </span>
            <button onClick={onTest} className={`px-4 py-2 rounded-lg font-medium ${theme.tabActive}`}>Test this topic →</button>
          </div>
        )}
        {section.content.map((item, i) => <CheatsheetItem key={i} item={item} renderItem={renderItem} />)}
      </div>
    )}
  </div>
);

export default function Cheatsheet({ config, theme, openTarget, sectionScore, onTest }) {
  const [expanded, setExpanded] = useState({});
  const [query, setQuery] = useState('');
  const domains = config.cheatsheet;
  const intro = config.cheatsheetIntro;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (s) => words.every((w) => (s.searchText || s.title.toLowerCase()).includes(w));
  const allIds = useMemo(() => [intro?.id, ...domains.flatMap((d) => d.sections.map((s) => s.id))].filter(Boolean), [domains, intro]);
  const allOpen = allIds.every((id) => expanded[id]);

  // Deep link: open the section and scroll to it.
  // openTarget = { id, n }: n changes on every link click, so the same section can be reopened.
  useEffect(() => {
    if (!openTarget?.id) return;
    setQuery('');
    setExpanded((e) => ({ ...e, [openTarget.id]: true }));
    setTimeout(() => document.getElementById(`sec-${openTarget.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  }, [openTarget]);

  const toggle = (id) => setExpanded((e) => ({ ...e, [id]: !e[id] }));
  const shortName = (t) => t.replace(/^Domain \d+:\s*/, '').replace(/\s*\(\d+%\)$/, '');
  const matchCount = words.length ? domains.flatMap((d) => d.sections).filter(hit).length + (intro && hit(intro) ? 1 : 0) : 0;

  const renderSection = (s) => (
    <Section
      key={s.id}
      section={s}
      open={words.length ? true : !!expanded[s.id]}
      toggle={() => toggle(s.id)}
      renderItem={config.renderItem}
      score={sectionScore(s)}
      passMark={config.passMark}
      onTest={() => onTest(s)}
      theme={theme}
    />
  );

  return (
    <div className="space-y-6">
      <div className="sticky top-0 z-30 -mx-4 px-4 py-3 bg-gray-100/95 backdrop-blur border-b border-gray-200 space-y-2">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {intro && <a href={`#cheatsheet/${intro.id}`} className="shrink-0 text-sm px-3 py-1.5 rounded-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50">Exam technique</a>}
          {domains.map((d) => (
            <a key={d.title} href={`#cheatsheet/${d.sections[0].id}`} className="shrink-0 text-sm px-3 py-1.5 rounded-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50">
              {d.domain}. {shortName(d.title)}
            </a>
          ))}
        </div>
        <div className="flex gap-2 items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search (e.g. KMS, canary, DLQ)"
            aria-label="Search the cheatsheet"
            className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-gray-300 bg-white text-base"
          />
          <button
            onClick={() => setExpanded(allOpen ? {} : Object.fromEntries(allIds.map((id) => [id, true])))}
            className="shrink-0 px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50"
          >
            {allOpen ? 'Collapse' : 'Expand'}<span className="hidden sm:inline"> all</span>
          </button>
          <a href="#recap" aria-label="One-page recap" className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50">
            <FileText className="w-4 h-4" /><span className="hidden sm:inline"> One-page recap</span><span className="sm:hidden">Recap</span>
          </a>
        </div>
        {words.length > 0 && <p className="text-sm text-gray-600">{matchCount} section{matchCount === 1 ? '' : 's'} match “{query}”.</p>}
      </div>

      {config.cheatsheetTip && !words.length && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800 text-sm">💡 <strong>Pro Tip:</strong> {config.cheatsheetTip}</p>
        </div>
      )}

      {intro && (!words.length || hit(intro)) && renderSection(intro)}

      {domains.map((d) => {
        const sections = words.length ? d.sections.filter(hit) : d.sections;
        if (!sections.length) return null;
        return (
          <div key={d.title}>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">{d.title}</h2>
            <div className="space-y-4">{sections.map(renderSection)}</div>
          </div>
        );
      })}
    </div>
  );
}

// Printable one-page recap: every exam trap and comparison table.
export const Recap = ({ config }) => (
  <div className="bg-white rounded-lg shadow-md p-6 print:shadow-none print:p-0">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4 print:hidden">
      <a href="#cheatsheet" className="text-blue-600 hover:text-blue-800">← Back to the cheatsheet</a>
      <button onClick={() => { try { window.print(); } catch { /* ignore */ } }} className="px-4 py-2 rounded-lg bg-gray-800 text-white">Print or save as PDF</button>
    </div>
    <h2 className="text-2xl font-bold mb-1">{config.code} last-24-hours recap</h2>
    <p className="text-sm text-gray-500 mb-6">Exam traps and "which service?" tables from the cheatsheet.</p>
    <div className="space-y-8 text-sm">
      {config.cheatsheet.map((d) => (
        <section key={d.title} className="break-inside-avoid-page">
          <h3 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3">{d.title}</h3>
          <div className="space-y-4">
            {d.sections.flatMap((s) => s.content.filter((it) => it.recap)).map((it) => (
              <CheatsheetItem key={it.topic} item={it} />
            ))}
          </div>
        </section>
      ))}
    </div>
  </div>
);
