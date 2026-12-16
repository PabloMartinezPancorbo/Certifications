// Geometry and checks for FlowDiagram specs. No React, so tests can import it.
//
// A spec is drawn on a 1000-wide canvas (height = spec.height). On narrow
// screens the whole diagram is transposed (x <-> y) so it flows top to bottom
// and stays readable on a phone. Layout rules that keep both orientations tidy:
//   - node centres sit on a grid: x 100..900 step >= 200, y step >= 165
//   - labels <= 13 characters, sub-labels <= 18

export const CANVAS_W = 1000;
export const NODE_W = 150;
export const NODE_H = 58;
export const LABEL_MAX = 13;
export const SUB_MAX = 18;
// Official documentation hosts a diagram may link to.
export const DOC_HOSTS = /^https:\/\/(docs\.aws\.amazon\.com|www\.servicenow\.com\/docs)\//;

// Specs can ask for wider boxes (nodeW 180) for longer labels.
export const nodeW = (spec) => spec.nodeW || NODE_W;
export const limits = (spec) => (nodeW(spec) >= 180 ? { label: 15, sub: 20 } : { label: LABEL_MAX, sub: SUB_MAX });

export const flip = (vertical) => (p) => (vertical ? { x: p.y, y: p.x } : p);

export const canvasSize = (spec, vertical) =>
  vertical ? { w: spec.height, h: CANVAS_W } : { w: CANVAS_W, h: spec.height };

export const laneRect = (lane, vertical) =>
  vertical ? { x: lane.y, y: lane.x, w: lane.h, h: lane.w } : { x: lane.x, y: lane.y, w: lane.w, h: lane.h };

// Point on the edge of a node box facing `toward`.
const anchor = (c, toward, horizontal, w) => {
  if (horizontal) return { x: c.x + Math.sign(toward.x - c.x) * (w / 2), y: c.y };
  return { x: c.x, y: c.y + Math.sign(toward.y - c.y) * (NODE_H / 2) };
};

// Smooth path between two node centres (already in screen orientation).
export const edgePath = (a, b, w = NODE_W) => {
  const horizontal = Math.abs(b.x - a.x) >= Math.abs(b.y - a.y) * 1.2;
  const p = anchor(a, b, horizontal, w);
  const q = anchor(b, a, horizontal, w);
  if (horizontal) {
    const mx = (p.x + q.x) / 2;
    return { d: `M${p.x},${p.y} C${mx},${p.y} ${mx},${q.y} ${q.x},${q.y}`, mid: { x: mx, y: (p.y + q.y) / 2 } };
  }
  const my = (p.y + q.y) / 2;
  return { d: `M${p.x},${p.y} C${p.x},${my} ${q.x},${my} ${q.x},${q.y}`, mid: { x: (p.x + q.x) / 2, y: my } };
};

// Returns a list of problems with a spec (empty = OK).
export const checkSpec = (spec) => {
  const out = [];
  const where = `Diagram ${spec.id}`;
  const ids = new Set();
  const W = nodeW(spec);
  const lim = limits(spec);
  for (const n of spec.nodes) {
    if (ids.has(n.id)) out.push(`${where}: duplicate node ${n.id}`);
    ids.add(n.id);
    if (n.label.length > lim.label) out.push(`${where}: label too long "${n.label}"`);
    if (n.sub && n.sub.length > lim.sub) out.push(`${where}: sub-label too long "${n.sub}"`);
    if (n.x - W / 2 < 0 || n.x + W / 2 > CANVAS_W) out.push(`${where}: node ${n.id} off canvas (x)`);
    if (n.y - NODE_H / 2 < 0 || n.y + NODE_H / 2 > spec.height) out.push(`${where}: node ${n.id} off canvas (y)`);
  }
  // No overlaps in either orientation (horizontal and transposed).
  for (const vertical of [false, true]) {
    const f = flip(vertical);
    for (let i = 0; i < spec.nodes.length; i += 1) {
      for (let j = i + 1; j < spec.nodes.length; j += 1) {
        const a = f(spec.nodes[i]);
        const b = f(spec.nodes[j]);
        if (Math.abs(a.x - b.x) < W + 8 && Math.abs(a.y - b.y) < NODE_H + 8) {
          out.push(`${where}: ${spec.nodes[i].id} and ${spec.nodes[j].id} overlap${vertical ? ' on phones' : ''}`);
        }
      }
    }
  }
  spec.edges.forEach((e, i) => {
    if (!ids.has(e.from) || !ids.has(e.to)) out.push(`${where}: edge ${i} points to a missing node`);
  });
  (spec.steps || []).forEach((s, i) => {
    (s.nodes || []).forEach((n) => { if (!ids.has(n)) out.push(`${where}: step ${i + 1} highlights missing node ${n}`); });
    (s.edges || []).forEach((e) => { if (!spec.edges[e]) out.push(`${where}: step ${i + 1} highlights missing edge ${e}`); });
  });
  if (!spec.doc || !DOC_HOSTS.test(spec.doc.url)) out.push(`${where}: needs an official docs link`);
  if (!spec.steps || spec.steps.length < 3) out.push(`${where}: needs a walkthrough of 3+ steps`);
  return out;
};

// Builds a spec from a lesson's steps. Uses `topology` (rows of step indexes,
// left to right, with edges) when given; otherwise a zig-zag chain.
export const specFromSteps = ({ id, kicker, title, caption, doc, steps, topology }) => {
  const W = 180;
  let place;
  let height;
  if (topology) {
    const cols = topology.rows.length;
    const gap = CANVAS_W / cols;
    const twoHigh = topology.rows.some((r) => r.length > 1);
    height = twoHigh ? 380 : 200;
    place = {};
    topology.rows.forEach((row, c) => row.forEach((i, k) => {
      const y = row.length === 1 ? height / 2 : k === 0 ? 90 : 290;
      place[i] = { x: Math.round(gap * c + gap / 2), y };
    }));
  } else {
    height = 345;
    place = Object.fromEntries(steps.map((_, i) => [i, { x: 100 + i * 200, y: i % 2 ? 255 : 90 }]));
  }
  const nodes = steps.map((s, i) => ({ id: `n${i}`, ...place[i], icon: s.icon, label: s.name, sub: s.service, kind: s.kind }));
  const edges = topology
    ? topology.edges.map(([a, b]) => ({ from: `n${a}`, to: `n${b}` }))
    : steps.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
  const stepList = steps.map((s, i) => ({
    title: s.name,
    text: s.text,
    nodes: [`n${i}`],
    edges: edges.map((e, k) => (e.to === `n${i}` ? k : -1)).filter((k) => k >= 0),
  }));
  return { id, kicker, title, caption, doc, height, nodeW: W, nodes, edges, steps: stepList };
};

// Phone layout: one column of full-width boxes in reading order, grouped by
// lane. Consecutive nodes are joined by straight connectors; other edges
// arc around the right-hand side.
export const STACK = { W: 330, BOX_X: 10, BOX_H: 56, GAP: 30, LANE_HEAD: 28, TRACK_STEP: 12, MIN_BOX_W: 222, MAX_BOX_W: 262 };

export const stackLayout = (spec) => {
  const laneOf = (n) => (spec.lanes || []).findIndex((l) => n.x >= l.x && n.x <= l.x + l.w && n.y >= l.y && n.y <= l.y + l.h);
  const sorted = [...spec.nodes].sort((a, b) => {
    const la = laneOf(a);
    const lb = laneOf(b);
    return (la < 0 ? 99 : la) - (lb < 0 ? 99 : lb) || a.x - b.x || a.y - b.y;
  });
  // Follow the flow: after a node, place its next step (same lane) directly
  // beneath it, so chains stay together and need no side arrows.
  const order = [];
  const seen = new Set();
  const next = (n) => spec.edges
    .filter((e) => e.from === n.id)
    .map((e) => sorted.find((m) => m.id === e.to))
    .find((m) => m && !seen.has(m.id) && laneOf(m) === laneOf(n));
  for (const start of sorted) {
    let n = seen.has(start.id) ? null : start;
    while (n) {
      order.push(n);
      seen.add(n.id);
      n = next(n);
    }
  }
  const pos = {};
  const lanes = [];
  let y = 8;
  let current = -2;
  order.forEach((n, index) => {
    const li = laneOf(n);
    if (li !== current) {
      if (lanes.length && lanes[lanes.length - 1].bottom === undefined) lanes[lanes.length - 1].bottom = y - STACK.GAP + 10;
      if (li >= 0) {
        lanes.push({ label: spec.lanes[li].label, top: y });
        y += STACK.LANE_HEAD;
      }
      current = li;
    }
    pos[n.id] = { y: y + STACK.BOX_H / 2, index };
    y += STACK.BOX_H + STACK.GAP;
  });
  if (lanes.length && lanes[lanes.length - 1].bottom === undefined) lanes[lanes.length - 1].bottom = y - STACK.GAP + 10;
  // Give every non-neighbour edge its own gutter track; shortest spans inside.
  const arcs = spec.edges
    .map((e, i) => ({ i, a: pos[e.from], b: pos[e.to] }))
    .filter((r) => Math.abs(r.a.index - r.b.index) !== 1)
    .map((r) => ({ ...r, top: Math.min(r.a.y, r.b.y), bottom: Math.max(r.a.y, r.b.y) }));
  arcs.sort((x, z) => (x.bottom - x.top) - (z.bottom - z.top) || x.top - z.top);
  const tracks = [];
  for (const r of arcs) {
    let t = 0;
    while ((tracks[t] || []).some((o) => !(r.bottom + 10 < o.top || r.top - 10 > o.bottom))) t += 1;
    (tracks[t] = tracks[t] || []).push(r);
    r.track = t;
  }
  const gutter = 14 + Math.max(1, tracks.length) * STACK.TRACK_STEP + 8;
  const boxW = Math.max(STACK.MIN_BOX_W, Math.min(STACK.MAX_BOX_W, STACK.W - STACK.BOX_X - gutter));
  Object.values(pos).forEach((p) => { p.x = STACK.BOX_X + boxW / 2; });
  const trackOf = Object.fromEntries(arcs.map((r) => [r.i, r.track]));
  return { pos, lanes, height: y - STACK.GAP + 16, boxW, trackOf };
};

// Routes for the phone layout. Neighbours in reading order get a short
// straight connector; every other edge runs as a right-angled line in its own
// track in the right-hand gutter (no two tracks overlap where they run side by
// side), leaving and entering boxes horizontally at spread-out points.
export const stackRoutes = (spec, layout) => {
  const { pos, boxW, trackOf } = layout;
  const h = STACK.BOX_H / 2;
  const right = STACK.BOX_X + boxW;
  const arcs = [];
  const routes = spec.edges.map((e, i) => {
    const a = pos[e.from];
    const b = pos[e.to];
    if (Math.abs(a.index - b.index) === 1) {
      const down = b.index > a.index;
      const y1 = a.y + (down ? h : -h);
      const y2 = b.y + (down ? -h : h);
      return { i, d: `M${a.x},${y1} L${b.x},${y2}`, mid: { x: a.x, y: (y1 + y2) / 2 }, labelY: (down ? y1 : y2) + 15, straight: true };
    }
    const r = { i, a, b, track: trackOf[i], straight: false };
    arcs.push(r);
    return r;
  });
  // Spread attachment points on each box's right side, outer tracks lowest/highest.
  const ports = {};
  arcs.forEach((r) => { [r.a, r.b].forEach((p) => { (ports[p.index] = ports[p.index] || []).push(r); }); });
  Object.values(ports).forEach((list) => list.sort((x, z) => x.track - z.track));
  const portY = (p, r) => {
    const list = ports[p.index];
    if (list.length === 1) return p.y;
    const k = list.indexOf(r);
    const spread = Math.min(11, 34 / (list.length - 1));
    return p.y + (k - (list.length - 1) / 2) * spread;
  };
  const R = 6;
  for (const r of arcs) {
    const x = right + 14 + r.track * STACK.TRACK_STEP;
    const y1 = portY(r.a, r);
    const y2 = portY(r.b, r);
    const s = y2 > y1 ? 1 : -1;
    r.d = `M${right},${y1} H${x - R} Q${x},${y1} ${x},${y1 + s * R} V${y2 - s * R} Q${x},${y2} ${x - R},${y2} H${right + 2}`;
    r.mid = { x, y: (y1 + y2) / 2 };
  }
  return routes;
};
