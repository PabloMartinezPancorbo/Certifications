import React, { useState } from 'react';
import { LabFrame, Range, Readout } from '../../../../shared/exam-kit/Lab.jsx';

// Backlog-per-instance target tracking for SQS workers (AWS recommended method).
export default function ScalingLab({ doc }) {
  const [queue, setQueue] = useState(1200);
  const [latency, setLatency] = useState(60);
  const [proc, setProc] = useState(3);
  const target = latency / proc; // acceptable backlog per instance
  const workers = Math.max(1, Math.ceil(queue / target));
  const dots = Math.min(99, Math.round(queue / 50));
  const shownWorkers = Math.min(16, workers);

  return (
    <LabFrame
      title="Scale queue workers on backlog per instance"
      caption="Target backlog per instance = acceptable latency ÷ processing time per message. Desired workers = queue depth ÷ target."
      doc={doc}
      controls={
        <>
          <Range label="Messages in the queue" value={queue} min={0} max={5000} step={50} onChange={setQueue} />
          <Range label="Acceptable latency" value={latency} min={10} max={600} step={10} display={`${latency} s`} onChange={setLatency} />
          <Range label="Processing time per message" value={proc} min={0.5} max={20} step={0.5} display={`${proc} s`} onChange={setProc} />
        </>
      }
      readout={
        <Readout kicker="Desired workers" value={workers}>
          <p style={{ fontSize: 13.5, margin: '4px 0 0' }}>
            Target tracking keeps <b className="xk-mono">{target.toFixed(1)}</b> messages per worker. Publish backlog per instance as a custom metric and track it.
          </p>
        </Readout>
      }
      note="Raw queue depth or CPU does not scale correctly with fleet size. Also watch ApproximateAgeOfOldestMessage, and add a DLQ for poison messages."
    >
      <svg viewBox="0 0 420 250" role="img" aria-label={`${queue} messages, ${workers} workers`}>
        <text className="xk-svgtext" x="8" y="22">SQS queue</text>
        <rect x="4" y="32" width="172" height="210" rx="12" fill="none" stroke="#d8e2ea" strokeDasharray="6 5" />
        {Array.from({ length: dots }, (_, i) => (
          <circle key={i} cx={20 + (i % 9) * 18} cy={228 - Math.floor(i / 9) * 18} r="6" fill="#a2368f" opacity=".85" />
        ))}
        <text className="xk-svgtext" x="246" y="22">Workers{workers > shownWorkers ? ` (16 of ${workers})` : ''}</text>
        <rect x="244" y="32" width="172" height="210" rx="12" fill="none" stroke="#d8e2ea" strokeDasharray="6 5" />
        {Array.from({ length: shownWorkers }, (_, i) => (
          <g key={i}>
            <rect x={256 + (i % 4) * 40} y={44 + Math.floor(i / 4) * 48} width="32" height="38" rx="7" fill="#d9661b" />
            <text x={272 + (i % 4) * 40} y={68 + Math.floor(i / 4) * 48} textAnchor="middle" fontSize="11" fill="#fff" className="xk-mono">EC2</text>
          </g>
        ))}
        {queue > 0 && [0, 1, 2, 3].map((k) => (
          <circle key={k} r="5" fill="#a2368f">
            <animateMotion dur={`${Math.max(0.6, 2.2 - workers / 30)}s`} begin={`${k * 0.45}s`} repeatCount="indefinite" path={`M176,${80 + k * 40} C210,${80 + k * 40} 210,${90 + k * 35} 244,${90 + k * 35}`} />
          </circle>
        ))}
      </svg>
    </LabFrame>
  );
}
