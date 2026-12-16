// Framework-free animated flow diagram, same spec format and look as the
// React FlowDiagram (see ../diagram-geometry.js for the layout rules).
//   mountFlow(el, spec, { docLabel })              full card with walkthrough
//   flowSvg(spec, { narrow, step, marks, click })   just the drawing (string)
import { canvasSize, edgePath, flip, laneRect, NODE_H, nodeW, STACK, stackLayout, stackRoutes } from '../diagram-geometry.js';
import { esc, frame, onWidth, reducedMotion } from './dom.js';

export const KIND_COLORS = {
  user: '#5a6d80', ui: '#2f6fd6', server: '#d9661b', data: '#7b46c9', security: '#c43a4b',
  flow: '#087454', integration: '#a2368f', mgmt: '#0d2434', analytics: '#2b7f9e',
};

let uid = 0;

const node = (n, p, w, cls, click) => {
  const x = p.x - w / 2;
  const y = p.y - NODE_H / 2;
  const color = KIND_COLORS[n.kind] || KIND_COLORS.user;
  const a = click ? ` tabindex="0" role="button" data-node="${esc(n.id)}" aria-label="${esc(`${n.label}, ${n.sub || ''}`)}"` : '';
  return `<g class="xk-node${cls}${click ? ' click' : ''}"${a}>
<rect class="box" x="${x}" y="${y}" width="${w}" height="${NODE_H}" rx="12"${cls.includes(' on') ? ' filter="url(#xk-glow)"' : ''}/>
<rect x="${x + 10}" y="${p.y - 15}" width="30" height="30" rx="8" fill="${color}"/>
<text class="ic" x="${x + 25}" y="${p.y + 4}" text-anchor="middle">${esc(n.icon)}</text>
<text class="l" x="${x + 48}" y="${n.sub ? p.y - 3 : p.y + 5}">${esc(n.label)}</text>
${n.sub ? `<text class="s" x="${x + 48}" y="${p.y + 14}">${esc(n.sub)}</text>` : ''}</g>`;
};

const defs = (id) => `<defs><filter id="xk-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feFlood flood-color="#007a6f" flood-opacity=".35"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<marker id="${id}-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>`;

// Negative begin: packets start mid-path instead of waiting at (0,0).
const packets = (d, on, e, i) => [0, 1].map((k) => `<circle r="${on ? 4.5 : 3.2}" class="xk-packet${e.bad ? ' bad' : ''}" opacity="${on ? 1 : 0.55}"><animateMotion dur="${e.dashed ? 3.6 : 2.4}s" begin="${-(k * (e.dashed ? 1.8 : 1.2) + (i % 4) * 0.3) || 0}s" repeatCount="indefinite" path="${d}"/></circle>`).join('');

const edgeCls = (e, on, cur) => `xk-edge${on ? ' on' : ''}${cur && !on ? ' dim' : ''}${e.bad ? ' bad' : ''}${e.dashed ? ' dash' : ''}`;

// step: index into spec.steps (or -1 for the overview).
export const flowSvg = (spec, { narrow = false, step = -1, marks = {}, click = false } = {}) => {
  const id = `xkv${uid += 1}`;
  const cur = step >= 0 ? spec.steps[step] : null;
  const onN = new Set(cur ? cur.nodes || [] : []);
  const onE = new Set(cur ? cur.edges || [] : []);
  const moving = !reducedMotion();
  const ncls = (n) => `${onN.has(n.id) ? ' on' : ''}${cur && !onN.has(n.id) ? ' dim' : ''}${marks[n.id] ? ` ${marks[n.id]}` : ''}`;
  if (narrow) {
    const layout = stackLayout(spec);
    const routes = stackRoutes(spec, layout);
    const { pos, lanes, height, boxW } = layout;
    return `<svg class="xk-stack" viewBox="0 0 ${STACK.W} ${height}" role="img" aria-label="${esc(spec.title)} diagram">${defs(id)}
${lanes.map((l) => `<g class="xk-lane"><rect x="2" y="${l.top}" width="${STACK.W - 4}" height="${l.bottom - l.top}" rx="14"/></g>`).join('')}
${spec.edges.map((e, i) => {
    const r = routes[i];
    const on = onE.has(i);
    return `<g class="${edgeCls(e, on, cur)}"><path d="${r.d}" marker-end="url(#${id}-arrow)"/>${moving && (cur ? on : true) ? packets(r.d, on, e, i) : ''}${e.label && r.straight ? `<text class="xk-stacklabel" x="${r.mid.x + 10}" y="${r.labelY}">${esc(e.label)}</text>` : ''}</g>`;
  }).join('')}
${lanes.map((l) => `<g class="xk-lanelabel"><rect x="8" y="${l.top + 6}" width="${l.label.length * 7.6 + 14}" height="18" rx="6"/><text x="14" y="${l.top + 19}">${esc(l.label)}</text></g>`).join('')}
${spec.nodes.map((n) => node(n, pos[n.id], boxW, ncls(n), click)).join('')}</svg>`;
  }
  const W = nodeW(spec);
  const size = canvasSize(spec, false);
  const f = flip(false);
  const pos = Object.fromEntries(spec.nodes.map((n) => [n.id, f(n)]));
  const paths = spec.edges.map((e) => edgePath(pos[e.from], pos[e.to], W));
  return `<svg viewBox="0 0 ${size.w} ${size.h}" role="img" aria-label="${esc(spec.title)} diagram">${defs(id)}
${(spec.lanes || []).map((lane) => { const r = laneRect(lane, false); return `<g class="xk-lane"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="14"/><text x="${r.x + 12}" y="${r.y + 18}">${esc(lane.label)}</text></g>`; }).join('')}
${spec.edges.map((e, i) => { const on = onE.has(i); return `<g class="${edgeCls(e, on, cur)}"><path d="${paths[i].d}" marker-end="url(#${id}-arrow)"/>${moving && (cur ? on : true) ? packets(paths[i].d, on, e, i) : ''}</g>`; }).join('')}
${spec.edges.map((e, i) => { if (!e.label) return ''; const { mid } = paths[i]; const w = e.label.length * 6.2 + 10; return `<g class="xk-label${cur && !onE.has(i) ? ' dim' : ''}"><rect x="${mid.x - w / 2}" y="${mid.y - 9}" width="${w}" height="18" rx="5"/><text x="${mid.x}" y="${mid.y + 4}" text-anchor="middle">${esc(e.label)}</text></g>`; }).join('')}
${spec.nodes.map((n) => node(n, pos[n.id], W, ncls(n), click)).join('')}</svg>`;
};

// Full card: drawing + Play / Previous / Next walkthrough.
export const mountFlow = (el, spec, { docLabel = 'Docs' } = {}) => {
  const steps = spec.steps || [];
  let step = 0; // 0 = overview, 1..n
  let narrow = false;
  let timer = null;
  el.innerHTML = frame({ kicker: spec.kicker || 'How it flows', title: spec.title, caption: spec.caption, doc: spec.doc, docLabel },
    `<div class="xk-canvas"></div><div class="xk-steps"><div class="xk-progress"><i></i></div><div class="xk-steptext" aria-live="polite"></div>
<div class="xk-steprow"><span class="xk-mono xk-count" style="font-size:12px;color:var(--xk-muted)"></span><span style="display:flex;gap:8px">
<button class="xk-btn" data-act="prev">Previous</button><button class="xk-btn primary" data-act="play">Play</button><button class="xk-btn" data-act="next">Next</button></span></div></div>`);
  const canvas = el.querySelector('.xk-canvas');
  const draw = () => {
    canvas.innerHTML = flowSvg(spec, { narrow, step: step - 1 });
    const cur = step ? steps[step - 1] : null;
    el.querySelector('.xk-steptext').innerHTML = cur
      ? `<b>${step}. ${esc(cur.title)}</b><span>${esc(cur.text)}</span>`
      : '<b>Overview</b><span>Press Play to walk through the flow, or step through it yourself.</span>';
    el.querySelector('.xk-progress i').style.width = `${(step / steps.length) * 100}%`;
    el.querySelector('.xk-count').textContent = `${step} / ${steps.length}`;
    el.querySelector('[data-act=prev]').disabled = step === 0;
    el.querySelector('[data-act=next]').disabled = step >= steps.length;
    el.querySelector('[data-act=play]').textContent = timer ? 'Pause' : step >= steps.length ? 'Replay' : 'Play';
  };
  const stop = () => { clearTimeout(timer); timer = null; };
  const tick = () => {
    if (!el.isConnected || step >= steps.length) { stop(); draw(); return; }
    step += 1;
    timer = setTimeout(tick, 3600);
    draw();
  };
  el.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'play') {
      if (timer) stop();
      else { if (step >= steps.length) step = 0; timer = setTimeout(tick, step === 0 ? 400 : 0); }
    } else { stop(); step += act === 'next' ? 1 : -1; }
    draw();
  });
  onWidth(canvas, 560, (n) => { narrow = n; draw(); });
};
