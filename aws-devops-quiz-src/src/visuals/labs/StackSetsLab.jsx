import React, { useCallback, useState } from 'react';
import { LabFrame, Range, Readout, useTicker } from '../../../../shared/exam-kit/Lab.jsx';

// StackSet rollout in one Region with STRICT failure tolerance: concurrency
// is held to (failure tolerance + 1) so tolerance can never be overshot.
// The operation stops when failures exceed the tolerance; queued accounts are cancelled.
const ACCOUNTS = 20;

export const simulate = (maxConc, tolerance, failing) => {
  const conc = Math.max(1, Math.min(maxConc, tolerance + 1));
  const batches = [];
  let failures = 0;
  for (let i = 0; i < ACCOUNTS && failures <= tolerance; i += conc) {
    const batch = [];
    for (let k = i; k < Math.min(ACCOUNTS, i + conc); k += 1) batch.push(k);
    batches.push(batch);
    failures += batch.filter((k) => failing.has(k)).length;
  }
  return { conc, batches, stopped: failures > tolerance };
};

export default function StackSetsLab({ doc }) {
  const [maxConc, setMaxConc] = useState(5);
  const [tol, setTol] = useState(2);
  const [failing, setFailing] = useState(new Set([6, 7, 13]));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const sim = simulate(maxConc, tol, failing);
  const doneBatches = Math.min(step, sim.batches.length);
  const status = (k) => {
    for (let b = 0; b < doneBatches; b += 1) if (sim.batches[b].includes(k)) return failing.has(k) ? 'failed' : 'ok';
    if (doneBatches === sim.batches.length && sim.stopped) return 'cancelled';
    if (doneBatches < sim.batches.length && sim.batches[doneBatches].includes(k) && playing) return 'running';
    return 'queued';
  };
  const finished = doneBatches === sim.batches.length;
  const reset = () => { setStep(0); setPlaying(false); };
  const tick = useCallback(() => setStep((s) => s + 1), []);
  useTicker(playing && !finished, 900, tick);
  if (playing && finished) setTimeout(() => setPlaying(false), 0);
  const fill = { ok: '#007a6f', failed: '#b0553b', cancelled: '#f4f6f9', running: '#e2eff0', queued: '#ffffff' };

  return (
    <LabFrame
      title="StackSet rollout and failure tolerance"
      caption="Tap accounts to make them fail, then run the rollout. Strict failure tolerance limits concurrency to tolerance + 1."
      doc={doc}
      controls={
        <>
          <Range label="Max concurrent accounts" value={maxConc} min={1} max={10} onChange={(v) => { setMaxConc(v); reset(); }} />
          <Range label="Failure tolerance" value={tol} min={0} max={5} onChange={(v) => { setTol(v); reset(); }} />
          <button className="xk-btn primary" style={{ width: '100%', marginTop: 6 }} onClick={() => { if (finished) setStep(0); setPlaying(true); }}>
            {finished ? 'Run again' : 'Run rollout'}
          </button>
        </>
      }
      readout={
        <Readout kicker="Effective concurrency" value={`${sim.conc} at a time`} good={!(finished && sim.stopped)}>
          <p style={{ fontSize: 13.5, margin: '4px 0 0' }}>
            {!finished ? `${sim.batches.length} batches planned.` : sim.stopped ? `Stopped: more than ${tol} failure(s). Remaining accounts cancelled.` : 'All accounts processed within tolerance.'}
          </p>
        </Readout>
      }
      note="Soft failure tolerance can use full concurrency and may overshoot. Region order (sequential or parallel) is a separate setting."
    >
      <svg viewBox="0 0 420 274" role="img" aria-label="StackSet rollout grid">
        {Array.from({ length: ACCOUNTS }, (_, k) => {
          const x = 4 + (k % 4) * 104;
          const yy = 4 + Math.floor(k / 4) * 54;
          const st = status(k);
          return (
            <g key={k} onClick={() => { const f = new Set(failing); if (f.has(k)) f.delete(k); else f.add(k); setFailing(f); reset(); }} style={{ cursor: 'pointer' }}>
              <rect x={x} y={yy} width="96" height="46" rx="10" fill={fill[st]} stroke={failing.has(k) ? '#b0553b' : '#d8e2ea'} strokeWidth={failing.has(k) ? 2 : 1.2} strokeDasharray={st === 'cancelled' ? '4 4' : undefined} />
              <text className="xk-mono" x={x + 48} y={yy + 21} textAnchor="middle" fontSize="14" fill={st === 'ok' || st === 'failed' ? '#fff' : '#112638'}>acct-{String(k + 1).padStart(2, '0')}</text>
              <text x={x + 48} y={yy + 38} textAnchor="middle" fontSize="12.5" fill={st === 'ok' || st === 'failed' ? '#fff' : '#5a6d80'}>{failing.has(k) && st === 'queued' ? 'will fail' : st}</text>
            </g>
          );
        })}
      </svg>
    </LabFrame>
  );
}
