// Timed mock exam: questions weighted by domain, no feedback until the end,
// flag-for-review, question map, auto-submit at time-up, results and review.
// Progress is saved in the browser, so a refresh does not lose the attempt.
import React, { useEffect, useMemo, useState } from 'react';
import { Flag, RotateCcw, Timer } from './icons.jsx';
import { isAnswerCorrect, isMultiple, pickMockExam, summarize } from './scoring.js';
import { QuestionCard, renderInlineCode, usePersistentState } from './ui.jsx';

const fmt = (ms) => {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h ? `${h}:` : ''}${String(m).padStart(h ? 2 : 1, '0')}:${String(sec).padStart(2, '0')}`;
};

const Start = ({ config, mock, history, onStart, theme }) => (
  <div className="space-y-6">
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-2">Mock Exam</h2>
      <p className="text-gray-600 mb-4">
        {mock.questions} questions drawn at random from the {config.questions.length}-question bank, weighted by domain like the real exam.
        You have {mock.minutes} minutes. Answers are only marked when you submit. Pass mark used here: {config.passMark}%.
      </p>
      <ul className="text-sm text-gray-600 space-y-1 mb-6">
        <li>• Flag questions to come back to them from the question map.</li>
        <li>• The exam submits itself when time runs out.</li>
        <li>• Your attempt is saved in this browser, so a refresh will not lose it.</li>
      </ul>
      <button onClick={onStart} className={`px-5 py-3 rounded-lg font-semibold ${theme.tabActive}`}>
        <Timer className="w-4 h-4 inline-block mr-2" />
        Start mock exam
      </button>
    </div>
    {history.length > 0 && (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-3">Previous attempts</h3>
        <div className="space-y-2">
          {history.map((h) => (
            <div key={h.at} className="flex items-center gap-3 text-sm">
              <span className="text-gray-500 w-36 shrink-0">{new Date(h.at).toLocaleString()}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2.5">
                <div className={`h-2.5 rounded-full ${h.pct >= config.passMark ? 'bg-green-600' : 'bg-red-600'}`} style={{ width: `${h.pct}%` }} />
              </div>
              <span className={`font-semibold w-12 text-right ${h.pct >= config.passMark ? 'text-green-600' : 'text-red-600'}`}>{h.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

const Results = ({ config, attempt, exam, onRetake, theme, reviseFor }) => {
  const [show, setShow] = useState('wrong');
  const domainName = Object.fromEntries(config.domains.map((d) => [d.id, d.name]));
  const all = Object.fromEntries(exam.map((q) => [q.id, true]));
  const sum = summarize(exam, attempt.answers, all);
  const passed = sum.percentage >= config.passMark;
  const used = attempt.submittedAt - attempt.startedAt;
  const byDomain = config.domains.map((d) => ({ ...d, ...summarize(exam.filter((q) => q.domain === d.id), attempt.answers, all) }));
  const list = exam.filter((q) => show === 'all' || !isAnswerCorrect(q, attempt.answers[q.id]));

  return (
    <div className="space-y-6">
      <div className={`rounded-lg shadow-md p-6 border ${passed ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className={`text-5xl font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>{sum.percentage}%</div>
            <div className="text-lg text-gray-700">
              {passed ? 'Pass' : 'Not yet'} · {sum.correct} of {sum.total} correct · time used {fmt(used)}
              {attempt.timedOut ? ' (time ran out)' : ''}
            </div>
          </div>
          <button onClick={onRetake} className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${theme.tabActive}`}>
            <RotateCcw className="w-4 h-4" /> New mock exam
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Score by domain</h3>
        <div className="space-y-3">
          {byDomain.map((d) => (
            <div key={d.id}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-800">{d.id}. {d.name} <span className="text-gray-500">({d.correct}/{d.total})</span></span>
                <span className={`font-semibold ${d.percentage >= config.passMark ? 'text-green-600' : 'text-red-600'}`}>{d.total ? `${d.percentage}%` : '–'}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className={`h-2.5 rounded-full ${d.percentage >= config.passMark ? 'bg-green-600' : 'bg-red-600'}`} style={{ width: `${d.percentage}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4 flex flex-wrap gap-2 items-center">
        <span className="font-semibold mr-2">Review:</span>
        {[['wrong', `Wrong answers (${sum.total - sum.correct})`], ['all', `All questions (${sum.total})`]].map(([id, label]) => (
          <button key={id} onClick={() => setShow(id)} className={`px-3 py-1.5 rounded-lg text-sm ${show === id ? theme.tabActive : 'border border-gray-300 text-gray-700'}`}>{label}</button>
        ))}
      </div>
      {list.map((q) => (
        <QuestionCard
          key={q.id}
          question={q}
          number={exam.indexOf(q) + 1}
          domainName={domainName[q.domain]}
          skillName={config.skills?.[q.skill]}
          selected={attempt.answers[q.id]}
          revise={reviseFor ? reviseFor(q) : null}
          revealed
          onSelect={() => {}}
          onReveal={() => {}}
        />
      ))}
    </div>
  );
};

export default function MockExam({ config, theme, reviseFor }) {
  const mock = { questions: 75, minutes: 180, ...(config.mockExam || {}) };
  const key = `exam-kit:${config.code}:mock`;
  const [attempt, setAttempt] = usePersistentState(key, null);
  const [history, setHistory] = usePersistentState(`${key}:history`, []);
  const [now, setNow] = useState(Date.now());
  const [confirming, setConfirming] = useState(false);

  const byId = useMemo(() => Object.fromEntries(config.questions.map((q) => [q.id, q])), [config.questions]);
  const exam = attempt ? attempt.ids.map((id) => byId[id]).filter(Boolean) : [];
  const deadline = attempt ? attempt.startedAt + mock.minutes * 60000 : 0;
  const running = attempt && !attempt.submittedAt;

  const submit = (timedOut = false) => {
    if (!attempt || attempt.submittedAt) return;
    const done = { ...attempt, submittedAt: Math.min(Date.now(), deadline), timedOut };
    const all = Object.fromEntries(exam.map((q) => [q.id, true]));
    const pct = summarize(exam, done.answers, all).percentage;
    setAttempt(done);
    setHistory((h) => [{ at: done.submittedAt, pct }, ...h].slice(0, 10));
    setConfirming(false);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (!running) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (running && now >= deadline) submit(true);
  }, [now, running, deadline]);

  const start = () => {
    setAttempt({
      ids: pickMockExam(config.questions, config.domains, mock.questions),
      answers: {},
      flagged: {},
      current: 0,
      startedAt: Date.now(),
      submittedAt: null,
    });
    setNow(Date.now());
    window.scrollTo({ top: 0 });
  };

  if (!attempt || !exam.length) return <Start config={config} mock={mock} history={history} onStart={start} theme={theme} />;
  if (attempt.submittedAt) return <Results config={config} attempt={attempt} exam={exam} onRetake={() => setAttempt(null)} theme={theme} reviseFor={reviseFor} />;

  const idx = Math.min(attempt.current, exam.length - 1);
  const q = exam[idx];
  const multiple = isMultiple(q);
  const picked = attempt.answers[q.id] ?? (multiple ? [] : undefined);
  const answeredCount = exam.filter((x) => {
    const a = attempt.answers[x.id];
    return Array.isArray(a) ? a.length > 0 : a !== undefined;
  }).length;
  const flaggedCount = Object.values(attempt.flagged).filter(Boolean).length;
  const left = deadline - now;
  const go = (i) => { setAttempt((a) => ({ ...a, current: i })); window.scrollTo({ top: 0 }); };
  const choose = (value) => setAttempt((a) => ({ ...a, answers: { ...a.answers, [q.id]: value } }));
  const flagged = !!attempt.flagged[q.id];

  return (
    <div className="space-y-4">
      <div className="sticky top-0 z-40 bg-white rounded-lg shadow-md p-3 flex flex-wrap items-center justify-between gap-3">
        <span className={`inline-flex items-center gap-2 font-mono text-lg font-semibold ${left < 10 * 60000 ? 'text-red-600' : 'text-gray-800'}`}>
          <Timer className="w-5 h-5" /> {fmt(left)}
        </span>
        <span className="text-sm text-gray-600">
          Question {idx + 1} of {exam.length} · {answeredCount} answered{flaggedCount ? ` · ${flaggedCount} flagged` : ''}
        </span>
        <button onClick={() => setConfirming(true)} className="px-4 py-2 rounded-lg bg-gray-800 text-white font-medium hover:bg-gray-900">
          Submit exam
        </button>
      </div>

      {confirming && (
        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-gray-800">
            Submit now? {exam.length - answeredCount > 0 ? `${exam.length - answeredCount} question(s) are unanswered and will count as wrong.` : 'All questions are answered.'}
          </span>
          <span className="flex gap-2">
            <button onClick={() => setConfirming(false)} className="px-3 py-2 rounded-lg border border-gray-300 bg-white">Keep going</button>
            <button onClick={() => submit(false)} className="px-3 py-2 rounded-lg bg-red-600 text-white">Submit</button>
          </span>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-start justify-between gap-3 mb-4">
          <p className="text-gray-800 font-medium flex-1">
            <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded mr-2">{idx + 1}</span>
            {renderInlineCode(q.question)}
          </p>
          <button
            onClick={() => setAttempt((a) => ({ ...a, flagged: { ...a.flagged, [q.id]: !flagged } }))}
            className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-sm ${flagged ? 'bg-amber-100 border-amber-400 text-amber-800' : 'border-gray-300 text-gray-600'}`}
          >
            <Flag className="w-4 h-4" /> {flagged ? 'Flagged' : 'Flag'}
          </button>
        </div>
        {multiple && <p className="text-xs bg-purple-100 text-purple-700 rounded px-2 py-0.5 font-semibold inline-block mb-3">Select all that apply</p>}
        <div className="space-y-2">
          {q.options.map((option, i) => {
            const checked = multiple ? picked.includes(i) : picked === i;
            return (
              <label key={i} className={`flex items-start p-3 rounded-lg border cursor-pointer transition-colors ${checked ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:bg-gray-50'}`}>
                <input
                  type={multiple ? 'checkbox' : 'radio'}
                  name={`mock-${q.id}`}
                  checked={checked}
                  onChange={() => choose(multiple ? (checked ? picked.filter((x) => x !== i) : [...picked, i]) : i)}
                  className="mr-3 mt-1"
                />
                <span className="text-gray-700 flex-1">{option}</span>
              </label>
            );
          })}
        </div>
        <div className="flex justify-between mt-6">
          <button disabled={idx === 0} onClick={() => go(idx - 1)} className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-40">Previous</button>
          {idx < exam.length - 1 ? (
            <button onClick={() => go(idx + 1)} className={`px-4 py-2 rounded-lg font-medium ${theme.tabActive}`}>Next</button>
          ) : (
            <button onClick={() => setConfirming(true)} className="px-4 py-2 rounded-lg bg-gray-800 text-white">Finish</button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Question map</h3>
        <div className="grid gap-1.5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(2.5rem, 1fr))' }}>
          {exam.map((x, i) => {
            const a = attempt.answers[x.id];
            const done = Array.isArray(a) ? a.length > 0 : a !== undefined;
            const f = attempt.flagged[x.id];
            return (
              <button
                key={x.id}
                onClick={() => go(i)}
                className={`h-10 rounded text-sm font-medium border ${i === idx ? 'ring-2 ring-blue-500' : ''} ${
                  f ? 'bg-amber-100 border-amber-400 text-amber-800' : done ? 'bg-blue-100 border-blue-300 text-blue-800' : 'bg-white border-gray-300 text-gray-600'
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-gray-500 mt-3">Blue: answered · Amber: flagged · White: not answered</p>
      </div>
    </div>
  );
}
