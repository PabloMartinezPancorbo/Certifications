// Reusable exam-prep app: Overview, Cheatsheet, Practice Questions, Resources.
// Each exam supplies a config object (see aws-devops-quiz-src/src/exam.config.js)
// and renders <ExamApp config={config} />.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Brain, FileText, RotateCcw, Target, Timer } from './icons.jsx';
import Cheatsheet, { Recap } from './Cheatsheet.jsx';
import { domainStats, scoreTier, summarize } from './scoring.js';
import { QuestionCard, ResourceLink, usePersistentState } from './ui.jsx';
import MockExam from './MockExam.jsx';
import { themes } from './themes.js';
import './exam-kit.css';

const AWS_LOGO =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/2560px-Amazon_Web_Services_Logo.svg.png';

// ---------- practice ----------

const tierStyles = {
  idle: { bg: 'bg-gradient-to-r from-gray-50 to-slate-50', border: 'border-gray-300', pct: 'text-gray-500' },
  perfect: {
    bg: 'bg-gradient-to-r from-red-50 via-yellow-50 via-green-50 via-blue-50 to-purple-50',
    border: 'border-purple-400',
    pct: 'bg-gradient-to-r from-red-600 via-yellow-600 via-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent',
  },
  excellent: { bg: 'bg-gradient-to-r from-green-50 to-emerald-50', border: 'border-green-300', pct: 'text-green-600' },
  pass: { bg: 'bg-gradient-to-r from-blue-50 to-indigo-50', border: 'border-indigo-300', pct: 'text-indigo-600' },
  fail: { bg: 'bg-gradient-to-r from-red-50 to-rose-50', border: 'border-red-300', pct: 'text-red-600' },
};

const ScoreCard = React.forwardRef(({ summary, tier, compact }, ref) => {
  const s = tierStyles[tier];
  if (compact) {
    return (
      <div className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 ${s.bg} rounded-lg shadow-lg p-4 border-2 ${s.border} z-50 min-w-[140px]`}>
        <div className="text-center">
          {tier === 'idle' ? (
            <>
              <div className="text-xl font-bold text-gray-400 mb-1">Ready?</div>
              <div className="text-xs text-gray-500">0/{summary.total}</div>
            </>
          ) : (
            <>
              <div className={`text-3xl font-bold ${s.pct} mb-1`}>{summary.percentage}%</div>
              <div className="text-xs text-gray-700">{summary.correct}/{summary.answered} correct</div>
              <div className="text-xs text-gray-500">{summary.answered}/{summary.total} done</div>
            </>
          )}
        </div>
      </div>
    );
  }
  return (
    <div ref={ref} className={`${s.bg} rounded-lg shadow-md p-6 mb-6 border ${s.border} relative`}>
      <div className="absolute top-4 right-4 opacity-20">
        <img src={AWS_LOGO} alt="AWS logo" className="h-12 w-auto" />
      </div>
      <div className="text-center">
        {tier === 'idle' ? (
          <>
            <div className="text-4xl font-bold text-gray-400 mb-3">Ready to Start?</div>
            <div className="text-lg text-gray-600 mb-2">Answer the questions below to challenge your understanding</div>
            <div className="text-sm text-gray-500">0 / {summary.total} questions completed</div>
          </>
        ) : (
          <>
            <div className={`text-6xl font-bold ${s.pct} mb-2`}>{summary.percentage}%</div>
            <div className="text-lg text-gray-700 mb-1">{summary.correct} correct out of {summary.answered} answered</div>
            <div className="text-sm text-gray-500">{summary.answered} / {summary.total} questions completed</div>
          </>
        )}
      </div>
    </div>
  );
});

const DomainStats = ({ stats, passMark, filter, setFilter, theme }) => (
  <div className="bg-white rounded-lg shadow-md p-6 mb-6">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
      <h3 className="text-lg font-semibold">Performance by Domain</h3>
      {filter !== null && (
        <button onClick={() => setFilter(null)} className="text-sm text-blue-600 hover:text-blue-800">
          Show all domains
        </button>
      )}
    </div>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {stats.map((d) => {
        const active = filter === d.id;
        return (
          <button
            key={d.id}
            onClick={() => setFilter(active ? null : d.id)}
            className={`text-left border rounded-lg p-4 transition-colors ${active ? `${theme.ring} bg-white` : 'bg-gray-50 hover:bg-gray-100'}`}
          >
            <div className="font-medium text-gray-800 mb-2 text-sm">
              {d.id}. {d.name}
              <span className="text-gray-500 ml-2">({d.weight})</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">{d.answered}/{d.total} answered</span>
              {d.answered > 0 && (
                <span className={`font-semibold ${d.percentage >= passMark ? 'text-green-600' : 'text-red-600'}`}>{d.percentage}%</span>
              )}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className={`h-2.5 rounded-full ${d.answered ? (d.percentage >= passMark ? 'bg-green-600' : 'bg-red-600') : 'bg-gray-400'}`}
                style={{ width: `${d.answered ? d.percentage : 0}%` }}
              />
            </div>
          </button>
        );
      })}
    </div>
    <p className="text-xs text-gray-500 mt-3">Tap a domain to practise only that domain.</p>
  </div>
);

const Celebration = ({ tier, message }) => (
  <div className="fixed inset-0 z-[100] pointer-events-none">
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-confetti"
          style={{ left: `${(i * 37) % 100}%`, top: '-10%', animationDelay: `${(i % 10) * 0.3}s`, animationDuration: `${3 + (i % 5) * 0.4}s` }}
        >
          <div
            className={`w-3 h-3 ${
              tier === 'perfect'
                ? ['bg-red-500', 'bg-yellow-500', 'bg-green-500', 'bg-blue-500', 'bg-purple-500'][i % 5]
                : tier === 'excellent'
                ? ['bg-green-500', 'bg-emerald-500', 'bg-teal-500'][i % 3]
                : ['bg-blue-500', 'bg-indigo-500', 'bg-cyan-500'][i % 3]
            }`}
            style={{ transform: `rotate(${i * 47}deg)` }}
          />
        </div>
      ))}
    </div>
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-4">
      <div className={`text-4xl md:text-6xl font-bold mb-4 animate-bounce ${tierStyles[tier].pct}`}>{message}</div>
      <div className="text-3xl">{tier === 'perfect' ? '🎉 🎊 ✨' : tier === 'excellent' ? '🌟 💪 🚀' : '✅ 👏 📚'}</div>
    </div>
  </div>
);

// ---------- app ----------

const TABS = [
  { id: 'overview', label: 'Overview', Icon: Target },
  { id: 'cheatsheet', label: 'Cheatsheet', Icon: FileText },
  { id: 'practice', label: 'Practice Questions', Icon: Brain },
  { id: 'mock', label: 'Mock Exam', Icon: Timer },
  { id: 'resources', label: 'Resources', Icon: BookOpen },
];

export default function ExamApp({ config }) {
  const theme = themes[config.theme] || themes.orange;
  const { domains, questions, passMark } = config;
  const storeKey = `exam-kit:${config.code}`;

  // #overview, #cheatsheet, #practice, #mock, #resources or #recap opens that
  // view; #cheatsheet/<section-id> also opens and scrolls to a section.
  const parseHash = () => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    const [tab, section] = h.split('/');
    return { tab: TABS.some((t) => t.id === tab) || tab === 'recap' ? tab : 'overview', section: section || null };
  };
  const [activeTab, setActiveTabState] = useState(() => parseHash().tab);
  const [deepLink, setDeepLink] = useState(() => {
    const { section } = parseHash();
    return section ? { id: section, n: 0 } : null;
  });
  const setActiveTab = (id) => {
    setActiveTabState(id);
    try { window.history.replaceState(null, '', `#${id}`); } catch { /* ignore */ }
  };
  useEffect(() => {
    const on = () => {
      const { tab, section } = parseHash();
      setActiveTabState(tab);
      if (section) setDeepLink((d) => ({ id: section, n: (d?.n || 0) + 1 }));
      if (tab === 'recap') window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const [selected, setSelected] = usePersistentState(`${storeKey}:selected`, {});
  const [revealed, setRevealed] = usePersistentState(`${storeKey}:revealed`, {});
  const [filter, setFilter] = useState(null);
  // When on, holds the ids already checked at the moment it was switched on,
  // so a question stays visible (with its explanation) after you check it.
  const [onlyOpen, setOnlyOpen] = useState(null);
  const [topicFilter, setTopicFilter] = useState(null); // { title, skills, sectionId }
  const [showFloating, setShowFloating] = useState(false);
  const [celebration, setCelebration] = useState(null);
  const scoreRef = useRef(null);

  const domainName = useMemo(() => Object.fromEntries(domains.map((d) => [d.id, d.name])), [domains]);
  const summary = summarize(questions, selected, revealed);
  const tier = scoreTier(summary, passMark);
  const stats = domainStats(domains, questions, selected, revealed);
  const visible = questions.filter((q) => (filter === null || q.domain === filter)
    && (!onlyOpen || !onlyOpen[q.id])
    && (!topicFilter || topicFilter.skills.includes(q.skill)));

  // Cheatsheet <-> questions: each skill's home section, and per-section scores.
  const allSections = useMemo(() => (config.cheatsheet || []).flatMap((d) => d.sections), [config.cheatsheet]);
  const skillHome = useMemo(() => {
    const m = {};
    allSections.forEach((sec) => (sec.skills || []).forEach((sk) => { if (!m[sk]) m[sk] = sec; }));
    return m;
  }, [allSections]);
  const sectionScore = (sec) => {
    if (!sec.skills || !sec.skills.length) return null;
    return summarize(questions.filter((q) => sec.skills.includes(q.skill)), selected, revealed);
  };
  const testTopic = (sec) => {
    setTopicFilter({ title: sec.title, skills: sec.skills, sectionId: sec.id });
    setFilter(null);
    setOnlyOpen(null);
    setActiveTab('practice');
    window.scrollTo({ top: 0 });
  };
  const reviseFor = (q) => {
    const sec = skillHome[q.skill];
    if (!sec) return null;
    return { label: sec.title, href: `#cheatsheet/${sec.id}` };
  };

  // Celebrate once, when the last question is checked.
  const finished = summary.answered === summary.total && summary.total > 0;
  const prevFinished = useRef(finished);
  useEffect(() => {
    if (finished && !prevFinished.current && ['perfect', 'excellent', 'pass'].includes(tier)) {
      const message =
        tier === 'perfect'
          ? 'Perfect score! You are AWSome!'
          : tier === 'excellent'
          ? `${summary.percentage}% correct! You are absolutely ready to take the exam!`
          : `You passed the practice test with ${summary.percentage}% correct answers!`;
      setCelebration({ tier, message });
      const t = setTimeout(() => setCelebration(null), 5000);
      prevFinished.current = finished;
      return () => clearTimeout(t);
    }
    prevFinished.current = finished;
  }, [finished, tier, summary.percentage]);

  // Floating score once the main card scrolls out of view.
  useEffect(() => {
    const onScroll = () => {
      setShowFloating(activeTab === 'practice' && !!scoreRef.current && scoreRef.current.getBoundingClientRect().bottom < 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeTab]);

  const reset = () => {
    if (!summary.answered) return;
    setSelected({});
    setRevealed({});
    setFilter(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className={`${theme.header} text-white py-8 print:hidden`}>
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">{config.title}</h1>
          <p className={theme.subtitle}>{config.subtitle}</p>
          <p className={`${theme.disclaimer} text-xs mt-2 italic`}>
            Disclaimer: This is unofficial study material. Not affiliated with, endorsed by, or sponsored by Amazon Web Services (AWS).
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md p-1 mb-6 print:hidden">
          <div className="flex flex-wrap gap-1">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === id ? theme.tabActive : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <Icon className="w-4 h-4 inline-block mr-2" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Exam Overview</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Exam Details</h3>
                  <ul className="space-y-2 text-gray-600">
                    {config.examFacts.map((f) => <li key={f}>• {f}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Key Success Factors</h3>
                  <ul className="space-y-2 text-gray-600">
                    {config.successFactors.map((f) => <li key={f}>• {f}</li>)}
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Exam Domains</h2>
              <div className="space-y-3">
                {domains.map((d) => (
                  <div key={d.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-medium text-gray-800">Domain {d.id}: {d.name}</span>
                      <span className={`${theme.accentText} font-semibold`}>{d.weight}</span>
                    </div>
                    {d.tasks && (
                      <ul className="mt-2 text-sm text-gray-600 space-y-1">
                        {d.tasks.map((t) => <li key={t}>– {t}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cheatsheet' && (
          <Cheatsheet config={config} theme={theme} openTarget={deepLink} sectionScore={sectionScore} onTest={testTopic} />
        )}

        {activeTab === 'recap' && <Recap config={config} />}

        {activeTab === 'practice' && (
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">Practice Questions</h2>
                <p className="text-gray-600">
                  {questions.length} exam-style scenarios across all domains. Pass mark used here: {passMark}%. Your progress is saved in this browser.
                </p>
              </div>
              <button
                onClick={reset}
                disabled={!summary.answered}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <RotateCcw className="w-4 h-4" /> Reset answers
              </button>
            </div>

            <ScoreCard ref={scoreRef} summary={summary} tier={tier} />
            <DomainStats stats={stats} passMark={passMark} filter={filter} setFilter={setFilter} theme={theme} />

            {topicFilter && (
              <div className="mb-4 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-indigo-900">
                  Testing <b>{topicFilter.title}</b>: {visible.length} question{visible.length === 1 ? '' : 's'}
                </span>
                <span className="flex gap-2">
                  <a href={`#cheatsheet/${topicFilter.sectionId}`} className="px-3 py-1.5 rounded-lg border border-indigo-300 bg-white text-sm text-indigo-800">Back to the section</a>
                  <button onClick={() => setTopicFilter(null)} className="px-3 py-1.5 rounded-lg border border-indigo-300 bg-white text-sm text-indigo-800">Show all questions</button>
                </span>
              </div>
            )}

            <label className="flex items-center gap-2 mb-4 text-gray-700">
              <input type="checkbox" checked={!!onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked ? { ...revealed } : null)} />
              Show only questions I haven't checked yet ({visible.length} shown)
            </label>

            {visible.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                number={questions.indexOf(q) + 1}
                domainName={domainName[q.domain]}
                skillName={config.skills?.[q.skill]}
                revise={reviseFor(q)}
                selected={selected[q.id]}
                revealed={!!revealed[q.id]}
                onSelect={(value) => setSelected((p) => ({ ...p, [q.id]: value }))}
                onReveal={() => setRevealed((p) => ({ ...p, [q.id]: true }))}
              />
            ))}
          </div>
        )}

        {activeTab === 'mock' && <MockExam config={config} theme={theme} reviseFor={reviseFor} />}

        {activeTab === 'resources' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Essential Resources</h2>
            <div className="space-y-6">
              {config.resources.map((group) => (
                <div key={group.title}>
                  <h3 className="text-lg font-semibold mb-3">{group.title}</h3>
                  <ul className="space-y-2">
                    {group.links.map((l) => (
                      <li key={l.url}><ResourceLink href={l.url}>{l.name}</ResourceLink></li>
                    ))}
                  </ul>
                </div>
              ))}
              {config.studyTips && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Study Tips</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <ul className="space-y-2 text-gray-700">
                      {config.studyTips.map((t) => <li key={t}>• {t}</li>)}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {showFloating && activeTab === 'practice' && <ScoreCard compact summary={summary} tier={tier} />}
      {celebration && <Celebration tier={celebration.tier} message={celebration.message} />}
    </div>
  );
}
