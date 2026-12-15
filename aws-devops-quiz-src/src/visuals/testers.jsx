// DevOps-specific interactive testers: EventBridge patterns, CloudWatch Logs
// filter patterns, and an SCP Region-deny checker.
import React, { useMemo, useState } from 'react';
import { VisualFrame } from '../../../shared/exam-kit/FlowDiagram.jsx';
import { Readout, Select } from '../../../shared/exam-kit/Lab.jsx';
import { matches, parsePattern } from './match/event-pattern.js';
import { compileFilter } from './match/log-filter.js';
import {
  evaluateScp, filterChallenges, patternChallenges, SCP, sampleEvents, sampleLogs, scpActions, scpPrincipals, scpRegions,
} from './testers-data.js';

const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

const Challenge = ({ list, k, setK, solved }) => (
  <div style={{ marginBottom: 10 }}>
    <div className="xk-chips" style={{ marginBottom: 8 }}>
      {list.map((c, i) => <button key={c.task} className="xk-btn" aria-pressed={k === i} onClick={() => setK(i)}>Task {i + 1}</button>)}
    </div>
    <p className="xk-q" style={{ marginBottom: 6 }}>{list[k].task}</p>
    <div className={`xk-feedback ${solved ? 'ok' : 'no'}`} style={{ marginTop: 0, padding: '8px 12px' }}>
      {solved ? 'Solved: exactly the right lines match.' : 'Edit the pattern until exactly the target lines match (marked ★).'}
    </div>
  </div>
);

export const EventPatternTester = () => {
  const [k, setK] = useState(0);
  const [texts, setTexts] = useState(patternChallenges.map((c) => c.start));
  const text = texts[k];
  const parsed = useMemo(() => parsePattern(text), [text]);
  const hits = parsed.pattern ? sampleEvents.filter((e) => matches(parsed.pattern, e.event)).map((e) => e.id) : [];
  const target = patternChallenges[k].target;
  return (
    <VisualFrame
      kicker="Test yourself"
      title="EventBridge pattern tester"
      caption="Write an event pattern and see which sample events it matches. Values go in arrays; use prefix, anything-but, numeric and exists for content filtering."
      doc={{ name: 'Event patterns', url: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html' }}
    >
      <div className="xk-test">
        <Challenge list={patternChallenges} k={k} setK={setK} solved={!!parsed.pattern && sameSet(hits, target)} />
        <textarea className="xk-code" spellCheck="false" aria-label="Event pattern" value={text} onChange={(e) => setTexts(texts.map((t, i) => (i === k ? e.target.value : t)))} />
        {parsed.error && <div className="xk-err">{parsed.error}</div>}
        <p className="xk-note">Hint: {'{"numeric": [">=", 7]}'}, {'{"anything-but": ["running"]}'}, {'{"prefix": "Authorize"}'}.</p>
        <div className="xk-events">
          {sampleEvents.map((e) => (
            <div className="xk-event" key={e.id}>
              <span className={`xk-pill ${hits.includes(e.id) ? 'yes' : 'nope'}`}>{hits.includes(e.id) ? 'match' : 'no match'}{target.includes(e.id) ? ' ★' : ''}</span>
              <pre><b>{e.label}</b>{'\n'}{JSON.stringify(e.event)}</pre>
            </div>
          ))}
        </div>
      </div>
    </VisualFrame>
  );
};

export const LogFilterTester = () => {
  const [k, setK] = useState(0);
  const [texts, setTexts] = useState(filterChallenges.map((c) => c.start));
  const text = texts[k];
  const f = useMemo(() => compileFilter(text), [text]);
  const hits = f.test ? sampleLogs.map((l, i) => (f.test(l) ? i : -1)).filter((i) => i >= 0) : [];
  const target = filterChallenges[k].target;
  return (
    <VisualFrame
      kicker="Test yourself"
      title="CloudWatch Logs filter pattern tester"
      caption="The same syntax is used by metric filters and subscription filters. Terms are case-sensitive."
      doc={{ name: 'Filter pattern syntax', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html' }}
    >
      <div className="xk-test">
        <Challenge list={filterChallenges} k={k} setK={setK} solved={!!f.test && sameSet(hits, target)} />
        <textarea className="xk-code" style={{ minHeight: 60 }} spellCheck="false" aria-label="Filter pattern" value={text} onChange={(e) => setTexts(texts.map((t, i) => (i === k ? e.target.value : t)))} />
        {f.error && <div className="xk-err">{f.error}</div>}
        <p className="xk-note">Hint: JSON uses {'{ $.status >= 500 && $.latencyMs > 1000 }'} or ||; text uses ?ERROR ?WARN for "any", -term to exclude, * as wildcard inside JSON strings.</p>
        <div className="xk-events">
          {sampleLogs.map((l, i) => (
            <div className="xk-event" key={l}>
              <span className={`xk-pill ${hits.includes(i) ? 'yes' : 'nope'}`}>{hits.includes(i) ? 'match' : 'no match'}{target.includes(i) ? ' ★' : ''}</span>
              <pre>{l}</pre>
            </div>
          ))}
        </div>
      </div>
    </VisualFrame>
  );
};

export const ScpChecker = () => {
  const [principal, setPrincipal] = useState('dev');
  const [action, setAction] = useState('ec2:RunInstances');
  const [region, setRegion] = useState('us-east-1');
  const r = evaluateScp(principal, action, region);
  const policy = JSON.stringify({
    Version: '2012-10-17',
    Statement: [{
      Sid: 'DenyOutsideApprovedRegions',
      Effect: 'Deny',
      NotAction: SCP.global,
      Resource: '*',
      Condition: {
        StringNotEquals: { 'aws:RequestedRegion': SCP.allowed },
        ArnNotLike: { 'aws:PrincipalArn': [SCP.exempt] },
      },
    }],
  }, null, 2);
  return (
    <VisualFrame
      kicker="Test yourself"
      title="Does the Region-deny SCP block this call?"
      caption="A common guardrail: deny everything outside two Regions, except global services and a break-glass role. Pick who calls what, where."
      doc={{ name: 'SCP example: deny access based on Region', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples_general.html' }}
    >
      <div className="xk-bench">
        <div>
          <Select label="Who" value={principal} onChange={setPrincipal} options={scpPrincipals.map((p) => ({ value: p.id, label: p.label }))} />
          <Select label="Action" value={action} onChange={setAction} options={scpActions.map((a) => ({ value: a, label: a }))} />
          <Select label="Region" value={region} onChange={setRegion} options={scpRegions.map((x) => ({ value: x, label: x }))} />
        </div>
        <div className="xk-canvas"><pre className="xk-code" style={{ margin: 0, whiteSpace: 'pre-wrap', minHeight: 0, overflowX: 'auto' }}>{policy}</pre></div>
        <div>
          <Readout kicker="SCP result" value={r.allowed ? 'Not blocked' : 'Denied'} good={r.allowed}>
            <p style={{ fontSize: 13.5, margin: '4px 0 0' }}>{r.why}</p>
          </Readout>
          <p className="xk-note">"Not blocked" still needs an IAM allow: SCPs only ever limit.</p>
        </div>
      </div>
    </VisualFrame>
  );
};
