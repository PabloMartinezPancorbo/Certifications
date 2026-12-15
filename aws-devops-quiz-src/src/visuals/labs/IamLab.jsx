import React, { useState } from 'react';
import { LabFrame, Readout, Toggle } from '../../../../shared/exam-kit/Lab.jsx';

// Simplified IAM policy evaluation for a request made by a role.
// Order follows the AWS evaluation logic: explicit deny → SCPs → RCPs →
// resource-based policy → identity-based policy → permissions boundary.
export const evaluate = (s) => {
  if (s.deny) return { allowed: false, at: 0, why: 'An explicit Deny in any applicable policy always wins.' };
  if (!s.scp) return { allowed: false, at: 1, why: 'SCPs cap what principals in member accounts can do; no SCP allow means denied.' };
  if (!s.rcp) return { allowed: false, at: 2, why: 'Resource control policies cap what can be done to resources in member accounts.' };
  if (!s.cross && s.resource) return { allowed: true, at: 3, why: 'Same account: a resource-based policy that names the principal can allow on its own (with some boundary and session nuances).' };
  if (!s.identity) return { allowed: false, at: 4, why: s.cross ? 'Cross-account: both the identity policy and the resource policy must allow.' : 'No identity or resource policy allows it: implicit deny.' };
  if (!s.boundary) return { allowed: false, at: 5, why: 'A permissions boundary limits the maximum permissions of the role.' };
  if (s.cross && !s.resource) return { allowed: false, at: 3, why: 'Cross-account: the resource owner must allow the caller in a resource-based policy.' };
  return { allowed: true, at: 6, why: s.cross ? 'Both accounts agree: identity policy, boundary and resource policy all allow.' : 'Identity policy allows and the boundary permits it.' };
};

const GATES = ['Explicit deny', 'SCP', 'RCP', 'Resource policy', 'Identity policy', 'Boundary'];
const X = (i) => 60 + i * 60;

export default function IamLab({ doc }) {
  const [s, setS] = useState({ cross: false, deny: false, scp: true, rcp: true, resource: false, identity: true, boundary: true });
  const set = (k) => (v) => setS({ ...s, [k]: v });
  const r = evaluate(s);
  const stopX = r.at >= 6 ? 400 : X(r.at);
  const gateState = (i) => {
    if (i === r.at && !r.allowed) return 'fail';
    if (r.allowed && r.at === 3 && i > 3) return 'skip';
    if (i < r.at || r.allowed) return 'pass';
    return 'idle';
  };
  const colors = { pass: '#007a6f', fail: '#b0553b', skip: '#c3cfd9', idle: '#c3cfd9' };

  return (
    <LabFrame
      title="How AWS decides allow or deny"
      caption="Toggle the policies that apply to a request from a role, and watch where the request stops."
      doc={doc}
      controls={
        <>
          <Toggle label="Cross-account request" checked={s.cross} onChange={set('cross')} />
          <hr style={{ border: 0, borderTop: '1px solid var(--xk-line)', margin: '8px 0' }} />
          <Toggle label="Explicit Deny somewhere" checked={s.deny} onChange={set('deny')} />
          <Toggle label="SCP allows" checked={s.scp} onChange={set('scp')} />
          <Toggle label="RCP allows" checked={s.rcp} onChange={set('rcp')} />
          <Toggle label="Resource policy allows" checked={s.resource} onChange={set('resource')} />
          <Toggle label="Identity policy allows" checked={s.identity} onChange={set('identity')} />
          <Toggle label="Boundary allows" checked={s.boundary} onChange={set('boundary')} />
        </>
      }
      readout={
        <Readout kicker="Decision" value={r.allowed ? 'Allowed' : 'Denied'} good={r.allowed}>
          <p style={{ fontSize: 13.5, margin: '4px 0 0' }}>{r.why}</p>
        </Readout>
      }
      note="Simplified: session policies, KMS key policies and some same-account boundary rules add extra checks. The order of checks is what the exam tests."
    >
      <svg viewBox="0 0 420 210" role="img" aria-label={`Request ${r.allowed ? 'allowed' : 'denied'}`}>
        <line x1="10" y1="100" x2="410" y2="100" stroke="#d8e2ea" strokeWidth="2" />
        {r.allowed && r.at === 3 && <path d={`M${X(3)},70 C${X(4)},20 ${X(5) + 20},20 400,74`} fill="none" stroke="#007a6f" strokeWidth="2" strokeDasharray="5 4" />}
        {GATES.map((g, i) => {
          const st = gateState(i);
          return (
            <g key={g}>
              <rect x={X(i) - 6} y="64" width="12" height="72" rx="6" fill={colors[st]} opacity={st === 'idle' || st === 'skip' ? 0.6 : 1} />
              <text className="xk-svgtext" x={X(i)} y={i % 2 ? 182 : 160} textAnchor="middle">{g}</text>
            </g>
          );
        })}
        <rect x="384" y="82" width="32" height="36" rx="9" fill={r.allowed ? '#007a6f' : '#f4f6f9'} stroke={r.allowed ? '#007a6f' : '#c3cfd9'} />
        <text x="400" y="106" textAnchor="middle" fontSize="16" fill={r.allowed ? '#fff' : '#8c9bab'}>✓</text>
        <circle r="9" cy="100" cx="0" fill={r.allowed ? '#007a6f' : '#b0553b'} style={{ transform: `translateX(${r.allowed ? 400 : stopX - 16}px)`, transition: 'transform .9s cubic-bezier(.2,.7,.2,1)' }} />
        <text className="xk-svgtext" x="10" y="54">request →</text>
      </svg>
    </LabFrame>
  );
}
