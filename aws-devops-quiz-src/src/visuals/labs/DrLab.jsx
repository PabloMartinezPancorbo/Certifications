import React, { useState } from 'react';
import { LabFrame, Range, Readout } from '../../../../shared/exam-kit/Lab.jsx';

// Indicative RPO/RTO per strategy from the AWS "Disaster Recovery of Workloads
// on AWS" whitepaper: hours / tens of minutes / minutes / real time.
const SCALE = ['Real time', 'Minutes', 'Tens of minutes', 'Hours', 'A day'];
const STRATEGIES = [
  { id: 'aa', name: 'Multi-site active/active', reach: 0, cost: 4, dr: { dns: 'serve', lb: 'on', app: 3, db: 'on' }, text: 'Both Regions serve users all the time; data replicated continuously (for example DynamoDB global tables or Aurora Global Database).' },
  { id: 'ws', name: 'Warm standby', reach: 1, cost: 3, dr: { dns: 'standby', lb: 'on', app: 1, db: 'on' }, text: 'A smaller but fully working copy runs in the recovery Region; on failover you scale it up and switch traffic.' },
  { id: 'pl', name: 'Pilot light', reach: 2, cost: 2, dr: { dns: 'standby', lb: 'off', app: 0, db: 'on' }, text: 'Data is replicated live, but app servers are off (AMIs and templates ready). Recovery means starting them.' },
  { id: 'br', name: 'Backup and restore', reach: 3, cost: 1, dr: { dns: 'standby', lb: 'off', app: 0, db: 'backup' }, text: 'Only backups are copied to the recovery Region. Everything is rebuilt from IaC and restored after a disaster.' },
];

const Box = ({ x, y, w = 150, label, state }) => {
  const on = state === 'on' || state === 'serve';
  const stroke = on ? '#007a6f' : state === 'backup' ? '#9a6517' : '#c3cfd9';
  return (
    <g>
      <rect x={x} y={y} width={w} height="40" rx="9" fill={on ? '#ffffff' : '#f4f6f9'} stroke={stroke} strokeWidth={on ? 2 : 1.4} strokeDasharray={on || state === 'backup' ? undefined : '5 4'} />
      <text className={`xk-svgtext ${on ? 'ink' : ''}`} x={x + w / 2} y={y + 25} textAnchor="middle">{label}</text>
    </g>
  );
};

export default function DrLab({ doc }) {
  const [rpo, setRpo] = useState(2);
  const [rto, setRto] = useState(3);
  const meets = (s) => s.reach <= rpo && s.reach <= rto;
  const best = [...STRATEGIES].reverse().find(meets);
  const [pick, setPick] = useState(null);
  const shown = STRATEGIES.find((s) => s.id === pick) || best;
  const d = shown.dr;
  const repl = d.db === 'on';

  return (
    <LabFrame
      title="Choose a disaster recovery strategy"
      caption="Set the business targets. The cheapest strategy that meets both is picked, and the recovery Region shows what has to be running."
      doc={doc}
      controls={
        <>
          <Range label="RPO target (data loss allowed)" value={rpo} min={0} max={4} display={SCALE[rpo]} onChange={(v) => { setRpo(v); setPick(null); }} />
          <Range label="RTO target (downtime allowed)" value={rto} min={0} max={4} display={SCALE[rto]} onChange={(v) => { setRto(v); setPick(null); }} />
          <div className="xk-kicker" style={{ margin: '6px 0 8px' }}>Compare strategies</div>
          <div style={{ display: 'grid', gap: 6 }}>
            {STRATEGIES.map((s) => (
              <button key={s.id} className="xk-btn" aria-pressed={shown.id === s.id} onClick={() => setPick(s.id)} style={{ textAlign: 'left', display: 'flex', justifyContent: 'space-between' }}>
                <span>{meets(s) ? '✓' : '✗'} {s.name}</span>
                <span className="xk-mono">{'$'.repeat(s.cost)}</span>
              </button>
            ))}
          </div>
        </>
      }
      readout={
        <Readout kicker={pick && pick !== best.id ? 'Viewing' : 'Cheapest that meets both'} value={shown.name} good={meets(shown)}>
          <p style={{ fontSize: 13.5, margin: '4px 0 0' }}>{shown.text}</p>
          <p className="xk-note">Typical: RPO/RTO {SCALE[shown.reach].toLowerCase()} · relative cost {'$'.repeat(shown.cost)}</p>
        </Readout>
      }
      note="Ranges are indicative (AWS DR whitepaper). Real RPO and RTO must be measured in failover tests."
    >
      <svg viewBox="0 0 420 320" role="img" aria-label={`${shown.name}: what runs in each Region`}>
        <rect x="4" y="44" width="202" height="230" rx="14" fill="none" stroke="#d8e2ea" strokeDasharray="6 5" />
        <rect x="214" y="44" width="202" height="230" rx="14" fill="none" stroke="#d8e2ea" strokeDasharray="6 5" />
        <text className="xk-svgtext" x="14" y="64">PRIMARY</text>
        <text className="xk-svgtext" x="224" y="64">RECOVERY</text>
        <rect x="150" y="4" width="120" height="28" rx="8" fill="#6352b8" />
        <text x="210" y="23" textAnchor="middle" fill="#fff" fontSize="13" className="xk-mono">Route 53</text>
        <path d="M180,32 L106,84" stroke="#007a6f" strokeWidth="2" fill="none" />
        <path d="M240,32 L314,84" stroke={d.dns === 'serve' ? '#007a6f' : '#c3cfd9'} strokeWidth="2" strokeDasharray={d.dns === 'serve' ? undefined : '5 4'} fill="none" />
        <Box x={31} y={84} label="Load balancer" state="on" />
        {[0, 1, 2].map((i) => <Box key={i} x={16 + i * 62} y={146} w={54} label="App" state="on" />)}
        <Box x={31} y={208} label="Database" state="on" />
        <Box x={239} y={84} label="Load balancer" state={d.lb} />
        {[0, 1, 2].map((i) => <Box key={i} x={226 + i * 62} y={146} w={54} label="App" state={i < d.app ? 'on' : 'off'} />)}
        <Box x={239} y={208} label={d.db === 'backup' ? 'Backups only' : 'Replica'} state={d.db} />
        <path d="M181,228 L239,228" stroke={repl ? '#007a6f' : '#9a6517'} strokeWidth="2" fill="none" strokeDasharray={repl ? undefined : '6 5'} />
        <text className="xk-svgtext" x="210" y="300" textAnchor="middle">{repl ? 'continuous replication' : 'periodic backup copies'}</text>
        {[0, 1, 2].map((k) => (
          <circle key={`${shown.id}${k}`} r="4" fill={repl ? '#007a6f' : '#9a6517'}>
            <animateMotion dur={repl ? '1.4s' : '4s'} begin={`${k * (repl ? 0.45 : 1.3)}s`} repeatCount="indefinite" path="M181,228 L239,228" />
          </circle>
        ))}
      </svg>
    </LabFrame>
  );
}
