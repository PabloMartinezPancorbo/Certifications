// Reusable exam-prep app: Overview, Cheatsheet, Practice Questions, Resources.
// Each exam supplies a config object (see aws-devops-quiz-src/src/exam.config.js)
// and renders <ExamApp config={config} />.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle, BookOpen, Brain, CheckCircle, ChevronDown, ChevronRight,
  ExternalLink, FileText, RotateCcw, Target,
} from 'lucide-react';
import { domainStats, isAnswerCorrect, isMultiple, scoreTier, summarize } from './scoring.js';
import { themes } from './themes.js';
import './exam-kit.css';

const AWS_LOGO =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/2560px-Amazon_Web_Services_Logo.svg.png';

// ---------- small text helpers ----------

const renderInlineCode = (text) =>
  text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code key={i} className="bg-gray-100 px-1 py-0.5 rounded text-xs font-mono text-gray-800">
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );

const splitSentences = (text) =>
  text.split(/(?<!\b(?:e\.g|i\.e|vs))\.\s+/i).map((s) => s.trim()).filter(Boolean);

const ResourceLink = ({ href, children, small }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 ${small ? 'text-sm' : 'gap-2'}`}
  >
    <ExternalLink className={small ? 'w-3 h-3' : 'w-4 h-4'} />
    {children}
  </a>
);

// ---------- persistence (per exam, per browser) ----------

const usePersistentState = (key, initial) => {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable: keep in memory only */
    }
  }, [key, value]);
  return [value, setValue];
};

// ---------- cheatsheet ----------

const CheatsheetItem = ({ item }) => (
  <div className="border-l-4 border-blue-500 pl-4">
    <h4 className="font-semibold text-gray-800 mb-2">{item.topic}</h4>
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
      <div className="mt-4 overflow-x-auto">
        {item.table.title && <p className="text-sm font-semibold text-gray-700 mb-2">{item.table.title}</p>}
        <table className="min-w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              {item.table.headers.map((h) => (
                <th key={h} className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-700">{h}</th>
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
    {item.resources && (
      <div className="mt-3 flex flex-col gap-1">
        {item.resources.map((r) => (
          <ResourceLink key={r.url} href={r.url} small>{r.name}</ResourceLink>
        ))}
      </div>
    )}
  </div>
);

const CheatsheetDomain = ({ data, expanded, toggle }) => (
  <div>
    <h2 className="text-2xl font-bold mb-4 text-gray-800">{data.title}</h2>
    <div className="space-y-6">
      {data.sections.map((section, idx) => {
        const key = `${data.title}-${idx}`;
        const open = !!expanded[key];
        return (
          <div key={key} className="bg-white rounded-lg shadow-md overflow-hidden">
            <button
              onClick={() => toggle(key)}
              className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between text-left"
            >
              <h3 className="text-lg font-semibold text-gray-800">{section.title}</h3>
              {open ? <ChevronDown className="w-5 h-5 text-gray-600 shrink-0" /> : <ChevronRight className="w-5 h-5 text-gray-600 shrink-0" />}
            </button>
            {open && (
              <div className="px-6 py-4 space-y-4">
                {section.content.map((item, i) => <CheatsheetItem key={i} item={item} />)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>
);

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

const QuestionCard = ({ question, number, domainName, selected, revealed, onSelect, onReveal }) => {
  const multiple = isMultiple(question);
  const picked = selected ?? (multiple ? [] : undefined);
  const answered = multiple ? picked.length > 0 : picked !== undefined;
  const correct = isAnswerCorrect(question, picked);
  const isRight = (idx) => (multiple ? question.correct.includes(idx) : idx === question.correct);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <div className="flex flex-col gap-2 mb-4">
        {revealed && (
          <span className="self-start bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded">
            Domain {question.domain}: {domainName}
          </span>
        )}
        <div className="flex items-start gap-3">
          <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded">{number}</span>
          <p className="text-gray-800 font-medium flex-1">{question.question}</p>
        </div>
        {multiple && (
          <span className="self-start text-xs bg-purple-100 text-purple-700 rounded px-2 py-0.5 font-semibold">Select all that apply</span>
        )}
      </div>

      <div className="space-y-2 mb-4">
        {question.options.map((option, idx) => {
          const checked = multiple ? picked.includes(idx) : picked === idx;
          let style = 'border-gray-300 hover:bg-gray-50';
          if (revealed) {
            if (isRight(idx)) style = 'border-green-500 bg-green-50';
            else if (checked) style = 'border-red-500 bg-red-50';
          } else if (checked) {
            style = 'border-blue-500 bg-blue-50';
          }
          return (
            <label key={idx} className={`flex items-start p-3 rounded-lg border cursor-pointer transition-colors ${style}`}>
              <input
                type={multiple ? 'checkbox' : 'radio'}
                name={`question-${question.id}`}
                checked={checked}
                disabled={revealed}
                onChange={() => onSelect(multiple ? (checked ? picked.filter((i) => i !== idx) : [...picked, idx]) : idx)}
                className="mr-3 mt-1"
              />
              <span className="text-gray-700 flex-1">{option}</span>
              {revealed && isRight(idx) && <CheckCircle className="w-5 h-5 text-green-600 ml-2 shrink-0" />}
            </label>
          );
        })}
      </div>

      {!revealed && (
        <button
          onClick={onReveal}
          disabled={!answered}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            answered ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Check Answer
        </button>
      )}

      {revealed && (
        <div className={`mt-4 p-4 rounded-lg ${correct ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
          <div className="flex items-start gap-2">
            {correct ? <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 shrink-0" /> : <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 shrink-0" />}
            <div className="space-y-2">
              <p className="text-gray-700 text-sm">{renderInlineCode(question.explanation)}</p>
              {question.reference && <ResourceLink href={question.reference.url} small>{question.reference.name}</ResourceLink>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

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
  { id: 'resources', label: 'Resources', Icon: BookOpen },
];

export default function ExamApp({ config }) {
  const theme = themes[config.theme] || themes.orange;
  const { domains, questions, passMark } = config;
  const storeKey = `exam-kit:${config.code}`;

  const [activeTab, setActiveTab] = useState('overview');
  const [expanded, setExpanded] = useState({});
  const [selected, setSelected] = usePersistentState(`${storeKey}:selected`, {});
  const [revealed, setRevealed] = usePersistentState(`${storeKey}:revealed`, {});
  const [filter, setFilter] = useState(null);
  const [showFloating, setShowFloating] = useState(false);
  const [celebration, setCelebration] = useState(null);
  const scoreRef = useRef(null);

  const domainName = useMemo(() => Object.fromEntries(domains.map((d) => [d.id, d.name])), [domains]);
  const summary = summarize(questions, selected, revealed);
  const tier = scoreTier(summary, passMark);
  const stats = domainStats(domains, questions, selected, revealed);
  const visible = filter === null ? questions : questions.filter((q) => q.domain === filter);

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
      <div className={`${theme.header} text-white py-8`}>
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">{config.title}</h1>
          <p className={theme.subtitle}>{config.subtitle}</p>
          <p className={`${theme.disclaimer} text-xs mt-2 italic`}>
            Disclaimer: This is unofficial study material. Not affiliated with, endorsed by, or sponsored by Amazon Web Services (AWS).
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md p-1 mb-6">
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
          <div className="space-y-6">
            {config.cheatsheetTip && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800 text-sm">💡 <strong>Pro Tip:</strong> {config.cheatsheetTip}</p>
              </div>
            )}
            {config.cheatsheet.map((data) => (
              <CheatsheetDomain
                key={data.title}
                data={data}
                expanded={expanded}
                toggle={(k) => setExpanded((p) => ({ ...p, [k]: !p[k] }))}
              />
            ))}
          </div>
        )}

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

            {visible.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                number={questions.indexOf(q) + 1}
                domainName={domainName[q.domain]}
                selected={selected[q.id]}
                revealed={!!revealed[q.id]}
                onSelect={(value) => setSelected((p) => ({ ...p, [q.id]: value }))}
                onReveal={() => setRevealed((p) => ({ ...p, [q.id]: true }))}
              />
            ))}
          </div>
        )}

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
