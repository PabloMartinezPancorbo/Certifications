import React, { useCallback, useRef, useState } from 'react';
import { useNarrow, VisualFrame } from '../../../shared/exam-kit/FlowDiagram.jsx';
import { useTicker } from '../../../shared/exam-kit/Lab.jsx';

// CodeDeploy lifecycle events per platform. `script: false` = run by CodeDeploy, not scriptable.
const TRACKS = [
  {
    name: 'EC2 / on-premises (in-place, with load balancer)',
    hooks: [
      ['BeforeBlockTraffic', true, 'Runs before the instance is taken out of the load balancer.'],
      ['BlockTraffic', false, 'CodeDeploy deregisters the instance from the load balancer.'],
      ['AfterBlockTraffic', true, 'Instance no longer receives traffic.'],
      ['ApplicationStop', true, 'Stops the app; uses the script from the PREVIOUS successful revision.'],
      ['DownloadBundle', false, 'The agent copies the revision to a temporary folder.'],
      ['BeforeInstall', true, 'Pre-install tasks such as decrypting files or backing up.'],
      ['Install', false, 'The agent copies files to their final location.'],
      ['AfterInstall', true, 'Configure the app, change file permissions.'],
      ['ApplicationStart', true, 'Start services stopped in ApplicationStop.'],
      ['ValidateService', true, 'Verify the deployment worked; a non-zero exit fails it.'],
      ['BeforeAllowTraffic', true, 'Runs before the instance is registered again.'],
      ['AllowTraffic', false, 'CodeDeploy registers the instance with the load balancer.'],
      ['AfterAllowTraffic', true, 'Instance is serving traffic again.'],
    ],
  },
  {
    name: 'ECS (blue/green)',
    hooks: [
      ['BeforeInstall', true, 'Runs before the replacement task set is created.'],
      ['Install', false, 'Replacement task set created and attached to the green target group.'],
      ['AfterInstall', true, 'Replacement tasks are running, no traffic yet.'],
      ['AllowTestTraffic', false, 'Test listener routes to the replacement task set.'],
      ['AfterAllowTestTraffic', true, 'Run integration tests through the test listener.'],
      ['BeforeAllowTraffic', true, 'Last check before production traffic moves.'],
      ['AllowTraffic', false, 'Production traffic shifts (canary, linear or all at once).'],
      ['AfterAllowTraffic', true, 'Validate after the shift; failures roll back.'],
    ],
  },
  {
    name: 'Lambda',
    hooks: [
      ['BeforeAllowTraffic', true, 'Lambda hook function runs before the alias weight changes.'],
      ['AllowTraffic', false, 'Alias weights shift to the new version.'],
      ['AfterAllowTraffic', true, 'Lambda hook function validates after the shift.'],
    ],
  },
];

export default function HookTimeline({ doc }) {
  const [track, setTrack] = useState(0);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const box = useRef(null);
  const narrow = useNarrow(box, 640);
  const t = TRACKS[track];
  const tick = useCallback(() => setI((x) => {
    if (x >= TRACKS[track].hooks.length - 1) { setPlaying(false); return x; }
    return x + 1;
  }), [track]);
  useTicker(playing, 1300, tick);
  const [name, script, text] = t.hooks[i];

  return (
    <VisualFrame
      kicker="Domain 1 · Deployment"
      title="CodeDeploy lifecycle hooks, in order"
      caption="Solid hooks run your scripts or Lambda functions; outlined steps are done by CodeDeploy itself and cannot be scripted."
      doc={doc}
    >
      <div style={{ padding: '10px 20px 0', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {TRACKS.map((x, k) => (
          <button key={x.name} className="xk-btn" aria-pressed={track === k} onClick={() => { setTrack(k); setI(0); setPlaying(false); }}>{x.name.split(' (')[0]}</button>
        ))}
      </div>
      <div ref={box}>
        {narrow ? (
          <ol className="xk-vtl" aria-label="Lifecycle events in order">
            {t.hooks.map(([h, sc], k) => (
              <li key={h + k}>
                <span
                  className="dot"
                  style={{
                    background: k === i ? '#007a6f' : sc ? '#0d2434' : '#fff',
                    color: k === i || sc ? '#fff' : '#5a6d80',
                    border: sc || k === i ? 'none' : '1.5px dashed #8c9bab',
                  }}
                >
                  {k + 1}
                </span>
                <button
                  onClick={() => { setPlaying(false); setI(k); }}
                  className="xk-mono"
                  style={{ fontSize: 13, padding: '6px 10px', borderRadius: 8, cursor: 'pointer', border: 0, background: k === i ? '#e2eff0' : 'transparent', color: sc ? '#112638' : '#5a6d80', fontWeight: k === i ? 600 : 500 }}
                >
                  {h}{sc ? '' : ' · CodeDeploy'}
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <div style={{ padding: '14px 20px 4px', display: 'flex', flexWrap: 'wrap', gap: '8px 0', alignItems: 'center' }}>
            {t.hooks.map(([h, sc], k) => (
              <span key={h + k} style={{ display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap' }}>
                <button
                  onClick={() => { setPlaying(false); setI(k); }}
                  className="xk-mono"
                  style={{
                    fontSize: 12,
                    padding: '7px 10px',
                    borderRadius: 999,
                    cursor: 'pointer',
                    border: `1.5px ${sc ? 'solid' : 'dashed'} ${k === i ? '#007a6f' : sc ? '#0d2434' : '#8c9bab'}`,
                    background: k === i ? '#007a6f' : sc ? '#0d2434' : 'transparent',
                    color: k === i || sc ? '#fff' : '#5a6d80',
                    boxShadow: k === i ? '0 0 14px rgba(0,122,111,.45)' : 'none',
                    transition: 'all .3s',
                  }}
                >
                  {h}
                </button>
                {k < t.hooks.length - 1 && <span style={{ color: '#8c9bab', padding: '0 6px' }}>→</span>}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="xk-steps">
        <div className="xk-progress"><i style={{ width: `${((i + 1) / t.hooks.length) * 100}%` }} /></div>
        <div className="xk-steptext" aria-live="polite">
          <b>{name} {script ? '· your script' : '· run by CodeDeploy'}</b>
          <span>{text}</span>
        </div>
        <div className="xk-steprow">
          <span className="xk-mono" style={{ fontSize: 12, color: 'var(--xk-muted)' }}>{t.name}</span>
          <span style={{ display: 'flex', gap: 8 }}>
            <button className="xk-btn" disabled={i === 0} onClick={() => { setPlaying(false); setI(i - 1); }}>Previous</button>
            <button className="xk-btn primary" onClick={() => { if (i >= t.hooks.length - 1) setI(0); setPlaying(!playing); }}>{playing ? 'Pause' : 'Play'}</button>
            <button className="xk-btn" disabled={i >= t.hooks.length - 1} onClick={() => { setPlaying(false); setI(i + 1); }}>Next</button>
          </span>
        </div>
      </div>
    </VisualFrame>
  );
}
