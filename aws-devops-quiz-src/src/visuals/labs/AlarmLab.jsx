import React, { useState } from 'react';
import { LabFrame, Range, Readout, Select } from '../../../../shared/exam-kit/Lab.jsx';

// M-of-N CloudWatch alarm with missing-data treatment (simplified: the real
// service may also look further back when data is missing).
export const alarmState = (values, threshold, m, missing) => {
  let breaching = 0;
  let present = 0;
  for (const v of values) {
    if (v === null) {
      if (missing === 'breaching') breaching += 1;
      continue;
    }
    present += 1;
    if (v > threshold) breaching += 1;
  }
  if (present === 0 && missing === 'missing') return 'INSUFFICIENT_DATA';
  return breaching >= m ? 'ALARM' : 'OK';
};

const LEVELS = [20, 45, 70, 90, null]; // click a bar to cycle; null = no data

export default function AlarmLab({ doc }) {
  const [vals, setVals] = useState([30, 85, 40, 88, 92]);
  const [threshold, setThreshold] = useState(80);
  const [m, setM] = useState(3);
  const [missing, setMissing] = useState('missing');
  const state = alarmState(vals, threshold, m, missing);
  const breaches = vals.filter((v) => (v === null ? missing === 'breaching' : v > threshold)).length;
  const cycle = (i) => setVals(vals.map((v, k) => (k === i ? LEVELS[(LEVELS.indexOf(v) + 1) % LEVELS.length] ?? null : v)));
  const y = (v) => 200 - v * 1.5;

  return (
    <LabFrame
      title="M out of N alarm evaluation"
      caption="Tap a bar to change that period's value (the last step is 'no data'). The alarm looks at the last 5 periods."
      doc={doc}
      controls={
        <>
          <Range label="Threshold (CPU %)" value={threshold} min={10} max={95} step={5} display={`> ${threshold}%`} onChange={setThreshold} />
          <Range label="Datapoints to alarm (M)" value={m} min={1} max={5} display={`${m} of 5`} onChange={setM} />
          <Select
            label="Treat missing data as"
            value={missing}
            onChange={setMissing}
            options={[
              { value: 'missing', label: 'missing (default)' },
              { value: 'notBreaching', label: 'notBreaching (good)' },
              { value: 'breaching', label: 'breaching (bad)' },
              { value: 'ignore', label: 'ignore' },
            ]}
          />
        </>
      }
      readout={
        <Readout kicker="Alarm state" value={state} good={state === 'OK'}>
          <p style={{ fontSize: 13.5, margin: '4px 0 0' }}>{breaches} of 5 periods breaching; {m} needed. Breaches do not have to be consecutive.</p>
        </Readout>
      }
      note="M out of N cuts noise from single spikes. Use notBreaching for metrics that only report when work happens."
    >
      <svg viewBox="0 0 420 250" role="img" aria-label={`Alarm is ${state}`}>
        <rect x="6" y="14" width="408" height="198" rx="12" fill="none" stroke={state === 'ALARM' ? '#b0553b' : '#d8e2ea'} strokeDasharray="6 5" />
        <text className="xk-svgtext" x="16" y="34">EVALUATION WINDOW · N = 5</text>
        {vals.map((v, i) => {
          const x = 24 + i * 80;
          const bad = v === null ? missing === 'breaching' : v > threshold;
          return (
            <g key={i} onClick={() => cycle(i)} style={{ cursor: 'pointer' }}>
              <rect x={x} y="40" width="56" height="165" fill="transparent" />
              {v === null ? (
                <rect x={x} y="150" width="56" height="50" rx="6" fill="none" stroke="#8c9bab" strokeDasharray="4 4" />
              ) : (
                <rect x={x} y={y(v)} width="56" height={200 - y(v)} rx="6" fill={bad ? '#b0553b' : '#007a6f'} opacity=".9" />
              )}
              <text className="xk-svgtext ink" x={x + 28} y={v === null ? 144 : y(v) - 6} textAnchor="middle">{v === null ? 'no data' : `${v}%`}</text>
              <text className="xk-svgtext" x={x + 28} y="234" textAnchor="middle">P{i + 1}</text>
            </g>
          );
        })}
        <line x1="10" x2="410" y1={y(threshold)} y2={y(threshold)} stroke="#112638" strokeWidth="1.5" strokeDasharray="6 4" />
      </svg>
    </LabFrame>
  );
}
