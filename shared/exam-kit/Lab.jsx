// Building blocks for interactive labs: controls | visual | readout.
import React from 'react';
import { VisualFrame } from './FlowDiagram.jsx';

export const LabFrame = ({ title, caption, doc, controls, readout, children, note }) => (
  <VisualFrame kicker="Interactive lab" title={title} caption={caption} doc={doc}>
    <div className="xk-bench">
      <div>{controls}</div>
      <div className="xk-canvas xk-lab" style={{ padding: '14px 10px' }}>{children}</div>
      <div>
        {readout}
        {note && <p className="xk-note">{note}</p>}
      </div>
    </div>
  </VisualFrame>
);

export const Range = ({ label, value, display, min, max, step = 1, onChange }) => (
  <label className="xk-field">
    <span>{label}</span>
    <strong>{display ?? value}</strong>
    <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
  </label>
);

export const Select = ({ label, value, options, onChange }) => (
  <label className="xk-field">
    <span>{label}</span>
    <span />
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </label>
);

export const Toggle = ({ label, checked, onChange }) => (
  <label className="xk-check">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    {label}
  </label>
);

export const Readout = ({ kicker, value, good, children }) => (
  <div>
    <div className="xk-kicker">{kicker}</div>
    <div className={`xk-big ${good === undefined ? '' : good ? 'ok' : 'no'}`}>{value}</div>
    {children}
  </div>
);

// Runs `tick` every `ms` while `on` is true.
export const useTicker = (on, ms, tick) => {
  React.useEffect(() => {
    if (!on) return undefined;
    const t = setInterval(tick, ms);
    return () => clearInterval(t);
  }, [on, ms, tick]);
};
