// Animated architecture diagram with a step-by-step walkthrough.
// Spec format and layout rules: see diagram-geometry.js.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { canvasSize, edgePath, flip, laneRect, NODE_H, nodeW, STACK, stackLayout, stackRoutes } from './diagram-geometry.js';
import './visuals.css';

// Service tile colours by kind (original palette, not AWS artwork).
export const KIND_COLORS = {
  dev: '#2f6fd6', // developer tools
  compute: '#d9661b',
  storage: '#3f8a2e',
  database: '#7b46c9',
  network: '#6352b8',
  security: '#c43a4b',
  mgmt: '#b8307a', // management and governance
  integration: '#a2368f',
  analytics: '#2b7f9e',
  account: '#0d2434',
  user: '#5a6d80',
};

const useReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!m) return undefined;
    setReduced(m.matches);
    const on = () => setReduced(m.matches);
    m.addEventListener?.('change', on);
    return () => m.removeEventListener?.('change', on);
  }, []);
  return reduced;
};

// True when the element is narrower than `px` (diagram switches to top-to-bottom).
export const useNarrow = (ref, px = 640) => {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    if (!ref.current || !window.ResizeObserver) return undefined;
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < px));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [ref, px]);
  return narrow;
};

export const VisualFrame = ({ kicker, title, caption, doc, children, foot }) => (
  <figure className="xk-visual">
    <div className="xk-head">
      <div className="xk-kicker"><span className="xk-dot" />{kicker}</div>
      <div className="xk-title">{title}</div>
      {caption && <p className="xk-caption">{caption}</p>}
    </div>
    {children}
    {(doc || foot) && (
      <div className="xk-foot">
        {doc && <a href={doc.url} target="_blank" rel="noopener noreferrer">AWS docs: {doc.name} ↗</a>}
        {foot}
      </div>
    )}
  </figure>
);

const Node = ({ n, p, on, dim, w, mark, onClick }) => {
  const x = p.x - w / 2;
  const y = p.y - NODE_H / 2;
  const color = KIND_COLORS[n.kind] || KIND_COLORS.user;
  return (
 <g
      className={`xk-node${on ? ' on' : ''}${dim ? ' dim' : ''}${mark ? ` ${mark}` : ''}${onClick ? ' click' : ''}`}
      onClick={onClick ? () => onClick(n.id) : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(n.id); } } : undefined}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? 'button' : undefined}
      aria-label={onClick ? `${n.label}, ${n.sub || ''}` : undefined}
    >
      <rect className="box" x={x} y={y} width={w} height={NODE_H} rx="12" filter={on ? 'url(#xk-glow)' : undefined} />
      <rect x={x + 10} y={p.y - 15} width="30" height="30" rx="8" fill={color} />
      <text className="ic" x={x + 25} y={p.y + 4} textAnchor="middle">{n.icon}</text>
      <text className="l" x={x + 48} y={n.sub ? p.y - 3 : p.y + 5}>{n.label}</text>
      {n.sub && <text className="s" x={x + 48} y={p.y + 14}>{n.sub}</text>}
    </g>
  );
};

const Defs = ({ id }) => (
  <defs>
    <filter id="xk-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="5" result="b" />
      <feFlood floodColor="#007a6f" floodOpacity=".35" />
      <feComposite in2="b" operator="in" />
      <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" fill="context-stroke" />
    </marker>
  </defs>
);

// Negative begin: packets start mid-path instead of waiting at (0,0).
const Packets = ({ d, on, bad, dashed, i }) => [0, 1].map((k) => (
  <circle key={k} r={on ? 4.5 : 3.2} className={`xk-packet${bad ? ' bad' : ''}`} opacity={on ? 1 : 0.55}>
    <animateMotion dur={`${dashed ? 3.6 : 2.4}s`} begin={`${-(k * (dashed ? 1.8 : 1.2) + (i % 4) * 0.3) || 0}s`} repeatCount="indefinite" path={d} />
  </circle>
));

// Phone layout: one readable column, grouped by lane.
const StackSvg = ({ spec, id, cur, onNodes, onEdges, reduced, marks, onNode }) => {
  const layout = stackLayout(spec);
  const { pos, lanes, height, boxW } = layout;
  const routes = stackRoutes(spec, layout);
  return (
    <svg className="xk-stack" viewBox={`0 0 ${STACK.W} ${height}`} role="img" aria-label={`${spec.title} diagram`}>
      <Defs id={id} />
      {lanes.map((l) => (
        <g className="xk-lane" key={l.label}>
          <rect x="2" y={l.top} width={STACK.W - 4} height={l.bottom - l.top} rx="14" />
        </g>
      ))}
      {spec.edges.map((e, i) => {
        const path = routes[i];
        const on = onEdges.has(i);
        return (
          <g key={`e${i}`} className={`xk-edge${on ? ' on' : ''}${cur && !on ? ' dim' : ''}${e.bad ? ' bad' : ''}${e.dashed ? ' dash' : ''}`}>
            <path d={path.d} markerEnd={`url(#${id}-arrow)`} />
            {!reduced && (cur ? on : true) && <Packets d={path.d} on={on} bad={e.bad} dashed={e.dashed} i={i} />}
            {e.label && path.straight && <text className="xk-stacklabel" x={path.mid.x + 10} y={path.labelY}>{e.label}</text>}
          </g>
        );
      })}
      {lanes.map((l) => (
        <g className="xk-lanelabel" key={`ll-${l.label}`}>
          <rect x="8" y={l.top + 6} width={l.label.length * 7.6 + 14} height="18" rx="6" />
          <text x="14" y={l.top + 19}>{l.label}</text>
        </g>
      ))}
      {spec.nodes.map((n) => (
        <Node key={n.id} n={n} w={boxW} p={pos[n.id]} on={onNodes.has(n.id)} dim={cur && !onNodes.has(n.id)} mark={marks?.[n.id]} onClick={onNode} />
      ))}
    </svg>
  );
};

// `onNode` makes nodes clickable; `marks` maps node id -> 'good' | 'bad'.
// `bare` renders only the drawing (no frame, no walkthrough) for embedding.
export default function FlowDiagram({ spec, onNode, marks, bare }) {
  const wrap = useRef(null);
  const vertical = useNarrow(wrap);
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0); // 0 = overview, 1..n = walkthrough steps
  const [playing, setPlaying] = useState(false);
  const steps = spec.steps || [];
  const W = nodeW(spec);
  const f = flip(vertical);
  const size = canvasSize(spec, vertical);
  const pos = useMemo(() => Object.fromEntries(spec.nodes.map((n) => [n.id, f(n)])), [spec, vertical]);
  const cur = step > 0 ? steps[step - 1] : null;
  const onNodes = new Set(cur ? cur.nodes || [] : []);
  const onEdges = new Set(cur ? cur.edges || [] : []);

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => {
      if (step >= steps.length) setPlaying(false);
      else setStep(step + 1);
    }, step === 0 ? 400 : 3600);
    return () => clearTimeout(t);
  }, [playing, step, steps.length]);

  const id = `xk-${spec.id}`;
  const canvas = (
      <div className="xk-canvas" ref={wrap}>
        {vertical ? (
          <StackSvg spec={spec} id={id} cur={cur} onNodes={onNodes} onEdges={onEdges} reduced={reduced} marks={marks} onNode={onNode} />
        ) : (
        <svg viewBox={`0 0 ${size.w} ${size.h}`} role="img" aria-label={`${spec.title} diagram`}>
          <defs>
            <filter id="xk-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="b" />
              <feFlood floodColor="#007a6f" floodOpacity=".35" />
              <feComposite in2="b" operator="in" />
              <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill="context-stroke" />
            </marker>
          </defs>
          {(spec.lanes || []).map((lane) => {
            const r = laneRect(lane, vertical);
            return (
              <g className="xk-lane" key={lane.label}>
                <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="14" />
                <text x={r.x + 12} y={r.y + 18}>{lane.label}</text>
              </g>
            );
          })}
          {spec.edges.map((e, i) => {
            const path = edgePath(pos[e.from], pos[e.to], W);
            const on = onEdges.has(i);
            const dim = cur && !on;
            const show = !reduced && (cur ? on : true);
            return (
              <g key={`e${i}`} className={`xk-edge${on ? ' on' : ''}${dim ? ' dim' : ''}${e.bad ? ' bad' : ''}${e.dashed ? ' dash' : ''}`}>
                <path id={`${id}-p${i}`} d={path.d} markerEnd={`url(#${id}-arrow)`} />
                {show && [0, 1].map((k) => (
                  <circle key={k} r={on ? 4.5 : 3.2} className={`xk-packet${e.bad ? ' bad' : ''}`} opacity={on ? 1 : 0.55}>
                    <animateMotion dur={`${e.dashed ? 3.6 : 2.4}s`} begin={`${-(k * (e.dashed ? 1.8 : 1.2) + (i % 4) * 0.3) || 0}s`} repeatCount="indefinite" path={path.d} />
                  </circle>
                ))}
              </g>
            );
          })}
          {spec.edges.map((e, i) => {
            if (!e.label) return null;
            const { mid } = edgePath(pos[e.from], pos[e.to], W);
            const w = e.label.length * 6.2 + 10;
            return (
              <g key={`l${i}`} className={`xk-label${cur && !onEdges.has(i) ? ' dim' : ''}`}>
                <rect x={mid.x - w / 2} y={mid.y - 9} width={w} height="18" rx="5" />
                <text x={mid.x} y={mid.y + 4} textAnchor="middle">{e.label}</text>
              </g>
            );
          })}
          {spec.nodes.map((n) => (
            <Node key={n.id} n={n} w={W} p={pos[n.id]} on={onNodes.has(n.id)} dim={cur && !onNodes.has(n.id)} mark={marks?.[n.id]} onClick={onNode} />
          ))}
        </svg>
        )}
      </div>
  );
  if (bare) return canvas;
  return (
    <VisualFrame
      kicker={spec.kicker || 'Architecture'}
      title={spec.title}
      caption={spec.caption}
      doc={spec.doc}
    >
      {canvas}
      {steps.length > 0 && (
        <div className="xk-steps">
          <div className="xk-progress"><i style={{ width: `${(step / steps.length) * 100}%` }} /></div>
          <div className="xk-steptext" aria-live="polite">
            {cur ? (
              <>
                <b>{step}. {cur.title}</b>
                <span>{cur.text}</span>
              </>
            ) : (
              <>
                <b>Overview</b>
                <span>Press Play to walk through the flow, or step through it yourself.</span>
              </>
            )}
          </div>
          <div className="xk-steprow">
            <span className="xk-mono" style={{ fontSize: 12, color: 'var(--xk-muted)' }}>{step} / {steps.length}</span>
            <span style={{ display: 'flex', gap: 8 }}>
              <button className="xk-btn" disabled={step === 0} onClick={() => { setPlaying(false); setStep(step - 1); }}>Previous</button>
              <button
                className="xk-btn primary"
                onClick={() => {
                  if (playing) setPlaying(false);
                  else { if (step >= steps.length) setStep(0); setPlaying(true); }
                }}
              >
                {playing ? 'Pause' : step >= steps.length ? 'Replay' : 'Play'}
              </button>
              <button className="xk-btn" disabled={step >= steps.length} onClick={() => { setPlaying(false); setStep(step + 1); }}>Next</button>
            </span>
          </div>
        </div>
      )}
    </VisualFrame>
  );
}

// Numbered steps with service tiles: for processes that are a sequence,
// not an architecture.
export const StepList = ({ kicker, title, caption, doc, steps }) => (
  <VisualFrame kicker={kicker || 'How it works'} title={title} caption={caption} doc={doc}>
    <ol className="xk-steplist">
      {steps.map((s, i) => (
        <li key={s.name}>
          <span className="xk-steptile" style={{ background: KIND_COLORS[s.kind] || KIND_COLORS.user }}>{s.icon}</span>
          <div>
            <b>{i + 1}. {s.name}</b> <span className="xk-stepsvc">{s.service}</span>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  </VisualFrame>
);
