import React, { useCallback, useState } from 'react';
import { LabFrame, Range, Readout, Select, Toggle, useTicker } from '../../../../shared/exam-kit/Lab.jsx';

// CodeDeploy predefined ECS configurations (same shapes exist for Lambda).
const CONFIGS = {
  canary: { label: 'ECSCanary10Percent5Minutes', done: 5, pct: (t) => (t < 5 ? 10 : 100) },
  linear: { label: 'ECSLinear10PercentEvery1Minutes', done: 9, pct: (t) => Math.min(100, (Math.floor(t) + 1) * 10) },
  all: { label: 'ECSAllAtOnce', done: 0, pct: () => 100 },
};
const ALARM_AT = 3;
const BLUE = '#2f6fd6';
const GREEN = '#007a6f';

export default function TrafficLab({ doc }) {
  const [cfg, setCfg] = useState('canary');
  const [t, setT] = useState(0);
  const [alarm, setAlarm] = useState(false);
  const [playing, setPlaying] = useState(false);
  const c = CONFIGS[cfg];
  const rolledBack = alarm && ALARM_AT < c.done && t >= ALARM_AT;
  const green = rolledBack ? 0 : c.pct(t);
  const done = !rolledBack && t >= c.done;

  const tick = useCallback(() => setT((x) => {
    if (x >= 10) { setPlaying(false); return 10; }
    return Math.min(10, x + 0.25);
  }), []);
  useTicker(playing, 250, tick);

  // Green share over time, for the chart.
  const series = [];
  for (let x = 0; x <= 10; x += 0.25) {
    const rb = alarm && ALARM_AT < c.done && x >= ALARM_AT;
    series.push([x, rb ? 0 : c.pct(x)]);
  }
  const cx = (x) => 50 + x * 35;
  const cy = (p) => 350 - p;
  const toGreen = Math.round(green / 10);
  const userToAlb = 'M44,110 L150,110';
  const albBlue = 'C250,110 250,65 290,65';
  const albGreen = 'C250,110 250,165 290,165';

  let status = `Shifting: ${green}% on green`;
  if (rolledBack) status = 'Alarm → automatic rollback';
  else if (done) status = 'Deployment complete';
  else if (t === 0) status = `Deployment started: ${green}% on green`;

  return (
    <LabFrame
      title="Traffic shifting with alarm rollback"
      caption="Pick a CodeDeploy configuration, then scrub or play the clock. Turn on the alarm to see an automatic rollback."
      doc={doc}
      controls={
        <>
          <Select label="Deployment configuration" value={cfg} onChange={(v) => { setCfg(v); setT(0); }} options={Object.entries(CONFIGS).map(([value, x]) => ({ value, label: x.label }))} />
          <Range label="Minutes since start" value={t} min={0} max={10} step={0.25} display={`${t.toFixed(2)} min`} onChange={(v) => { setPlaying(false); setT(v); }} />
          <Toggle label={`Error alarm fires at minute ${ALARM_AT}`} checked={alarm} onChange={setAlarm} />
          <button className="xk-btn primary" style={{ width: '100%', marginTop: 8 }} onClick={() => { if (t >= 10) setT(0); setPlaying(!playing); }}>
            {playing ? 'Pause' : t >= 10 ? 'Replay' : 'Play'}
          </button>
        </>
      }
      readout={
        <Readout kicker="Traffic on green" value={`${green}%`} good={!rolledBack}>
          <p style={{ fontSize: 13.5, margin: '4px 0 0' }}>{status}</p>
        </Readout>
      }
      note="Rollback on alarms happens while a deployment is still running. With AllAtOnce the deployment is already complete at minute 3, so the alarm no longer rolls it back. Lambda uses the same canary/linear shapes on alias weights."
    >
      <svg viewBox="0 0 420 385" role="img" aria-label="Traffic split between blue and green target groups">
        <text className="xk-svgtext" x="12" y="84">Users</text>
        <circle cx="30" cy="110" r="14" fill="#5a6d80" />
        <rect x="150" y="88" width="54" height="44" rx="10" fill="#6352b8" />
        <text x="177" y="115" textAnchor="middle" fill="#fff" className="xk-mono" fontSize="13">ALB</text>
        <rect x="290" y="40" width="124" height="50" rx="10" fill="#fff" stroke={BLUE} strokeWidth="2" />
        <text className="xk-svgtext big" x="352" y="61" textAnchor="middle">Blue</text>
        <text className="xk-svgtext" x="352" y="81" textAnchor="middle">{100 - green}% · current</text>
        <rect x="290" y="140" width="124" height="50" rx="10" fill="#fff" stroke={GREEN} strokeWidth={green ? 2.5 : 1.5} />
        <text className="xk-svgtext big" x="352" y="161" textAnchor="middle">Green</text>
        <text className="xk-svgtext" x="352" y="181" textAnchor="middle">{green}% · new</text>
        {[userToAlb, `M204,110 ${albBlue}`, `M204,110 ${albGreen}`].map((d) => <path key={d} d={d} fill="none" stroke="#d8e2ea" strokeWidth="2" />)}
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={`${cfg}-${i}-${toGreen > i}`} r="4.5" fill={i < toGreen ? GREEN : BLUE}>
            <animateMotion dur="2s" begin={`${i * 0.2}s`} repeatCount="indefinite" path={`${userToAlb} L204,110 ${i < toGreen ? albGreen : albBlue}`} />
          </circle>
        ))}
        <text className="xk-svgtext ink" x="50" y="236">Share of traffic on green</text>
        <line x1="50" y1="350" x2="400" y2="350" stroke="#d8e2ea" />
        <line x1="50" y1="250" x2="400" y2="250" stroke="#d8e2ea" strokeDasharray="3 4" />
        <text className="xk-svgtext" x="44" y="255" textAnchor="end">100%</text>
        <text className="xk-svgtext" x="44" y="355" textAnchor="end">0%</text>
        {[0, 2, 4, 6, 8, 10].map((m) => <text key={m} className="xk-svgtext" x={cx(m)} y="374" textAnchor="middle">{m}m</text>)}
        <polyline fill="none" stroke={GREEN} strokeWidth="2.5" points={series.map(([x, p]) => `${cx(x)},${cy(p)}`).join(' ')} />
        {alarm && ALARM_AT < c.done && <line x1={cx(ALARM_AT)} x2={cx(ALARM_AT)} y1="244" y2="350" stroke="#b0553b" strokeDasharray="4 3" />}
        <line x1={cx(t)} x2={cx(t)} y1="242" y2="352" stroke="#112638" strokeWidth="1.5" />
        <circle cx={cx(t)} cy={cy(green)} r="5" fill={rolledBack ? '#b0553b' : GREEN} />
      </svg>
    </LabFrame>
  );
}
