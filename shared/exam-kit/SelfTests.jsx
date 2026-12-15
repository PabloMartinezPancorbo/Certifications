// Reusable interactive self-tests for the cheatsheet:
//   ScenarioSorter — read a scenario, pick the right option, see why
//   OrderTester    — tap items in the right order
//   SpotTheFault   — tap the broken component in an architecture diagram
import React, { useMemo, useState } from 'react';
import FlowDiagram, { VisualFrame } from './FlowDiagram.jsx';

const shuffled = (arr, seed) => {
  const a = [...arr];
  let x = seed;
  for (let i = a.length - 1; i > 0; i -= 1) {
    x = (x * 1103515245 + 12345) % 2147483648;
    const j = x % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const Progress = ({ i, n, score }) => (
  <div className="xk-steprow" style={{ marginBottom: 4 }}>
    <span className="xk-score">Round {Math.min(i + 1, n)} of {n}</span>
    <span className="xk-score">Score {score}</span>
  </div>
);

// rounds: [{ scenario, answer, why }], options: string[] (shared by all rounds)
export const ScenarioSorter = ({ title, caption, options, rounds, doc }) => {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const done = i >= rounds.length;
  const r = rounds[Math.min(i, rounds.length - 1)];
  const choose = (o) => {
    if (pick) return;
    setPick(o);
    if (o === r.answer) setScore((s) => s + 1);
  };
  return (
    <VisualFrame kicker="Test yourself" title={title} caption={caption} doc={doc}>
      <div className="xk-test">
        <Progress i={i} n={rounds.length} score={`${score}/${rounds.length}`} />
        {done ? (
          <div className={`xk-feedback ${score === rounds.length ? 'ok' : 'no'}`}>
            <b>{score} of {rounds.length} right.</b> {score === rounds.length ? 'Nice — you know this one.' : 'Have another go, then check the table above.'}
            <div style={{ marginTop: 10 }}><button className="xk-btn primary" onClick={() => { setI(0); setPick(null); setScore(0); }}>Start again</button></div>
          </div>
        ) : (
          <>
            <p className="xk-q">{r.scenario}</p>
            <div className="xk-opts">
              {options.map((o) => (
                <button
                  key={o}
                  className={`xk-btn${pick && o === r.answer ? ' right' : ''}${pick === o && o !== r.answer ? ' wrong' : ''}`}
                  onClick={() => choose(o)}
                  aria-pressed={pick === o}
                >
                  {o}
                </button>
              ))}
            </div>
            {pick && (
              <div className={`xk-feedback ${pick === r.answer ? 'ok' : 'no'}`}>
                <b>{pick === r.answer ? 'Right.' : `Not quite — it's ${r.answer}.`}</b> {r.why}
                <div style={{ marginTop: 10 }}><button className="xk-btn primary" onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 < rounds.length ? 'Next scenario' : 'See score'}</button></div>
              </div>
            )}
          </>
        )}
      </div>
    </VisualFrame>
  );
};

// sets: [{ name, items: [correct order], note }]
export const OrderTester = ({ title, caption, sets, doc }) => {
  const [k, setK] = useState(0);
  const set = sets[k];
  const pool = useMemo(() => shuffled(set.items, 7 + k * 13), [k]);
  const [placed, setPlaced] = useState([]);
  const [checked, setChecked] = useState(false);
  const reset = (nk = k) => { setK(nk); setPlaced([]); setChecked(false); };
  const allRight = checked && placed.every((x, i) => x === set.items[i]);
  return (
    <VisualFrame kicker="Test yourself" title={title} caption={caption} doc={doc}>
      <div className="xk-test">
        <div className="xk-chips" style={{ marginBottom: 8 }}>
          {sets.map((s, i) => <button key={s.name} className="xk-btn" aria-pressed={k === i} onClick={() => reset(i)}>{s.name}</button>)}
        </div>
        <p className="xk-q">Tap the hooks in the order they run.</p>
        <div className="xk-slots" aria-label="Your order">
          {placed.length === 0 && <span className="xk-score">Your order appears here</span>}
          {placed.map((x, i) => (
            <button key={x} className={`xk-chip ${checked ? (x === set.items[i] ? 'right' : 'wrong') : 'placed'}`} onClick={() => !checked && setPlaced(placed.filter((y) => y !== x))}>
              {i + 1}. {x}
            </button>
          ))}
        </div>
        <div className="xk-chips">
          {pool.filter((x) => !placed.includes(x)).map((x) => (
            <button key={x} className="xk-chip" onClick={() => setPlaced([...placed, x])}>{x}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="xk-btn primary" disabled={placed.length !== set.items.length || checked} onClick={() => setChecked(true)}>Check order</button>
          <button className="xk-btn" onClick={() => reset()}>Reset</button>
        </div>
        {checked && (
          <div className={`xk-feedback ${allRight ? 'ok' : 'no'}`}>
            <b>{allRight ? 'All in order.' : 'Some are out of place (red).'}</b> Correct order: {set.items.join(' → ')}. {set.note}
          </div>
        )}
      </div>
    </VisualFrame>
  );
};

// scenarios: [{ spec, fault: nodeId, question, why }]
export const SpotTheFault = ({ title, caption, scenarios, doc }) => {
  const [k, setK] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const done = k >= scenarios.length;
  const sc = scenarios[Math.min(k, scenarios.length - 1)];
  const marks = pick ? { [sc.fault]: 'good', ...(pick !== sc.fault ? { [pick]: 'bad' } : {}) } : undefined;
  return (
    <VisualFrame kicker="Test yourself" title={title} caption={caption} doc={doc}>
      <div className="xk-test">
        <Progress i={k} n={scenarios.length} score={`${score}/${scenarios.length}`} />
        {done ? (
          <div className={`xk-feedback ${score === scenarios.length ? 'ok' : 'no'}`}>
            <b>{score} of {scenarios.length} found.</b>
            <div style={{ marginTop: 10 }}><button className="xk-btn primary" onClick={() => { setK(0); setPick(null); setScore(0); }}>Start again</button></div>
          </div>
        ) : (
          <>
            <p className="xk-q">{sc.question} <span className="xk-score">Tap the component.</span></p>
            <FlowDiagram
              bare
              key={sc.spec.id}
              spec={sc.spec}
              marks={marks}
              onNode={(id) => { if (pick) return; setPick(id); if (id === sc.fault) setScore((s) => s + 1); }}
            />
            {pick && (
              <div className={`xk-feedback ${pick === sc.fault ? 'ok' : 'no'}`}>
                <b>{pick === sc.fault ? 'Found it.' : 'Not that one — the fault is highlighted in green.'}</b> {sc.why}
                <div style={{ marginTop: 10 }}><button className="xk-btn primary" onClick={() => { setK(k + 1); setPick(null); }}>{k + 1 < scenarios.length ? 'Next diagram' : 'See score'}</button></div>
              </div>
            )}
          </>
        )}
      </div>
    </VisualFrame>
  );
};
