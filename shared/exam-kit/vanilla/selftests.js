// Framework-free self-tests. Same data format as ../SelfTests.jsx.
//   mountSorter(el, { title, caption, options, rounds:[{scenario, answer, why}] })
//   mountOrder(el,  { title, caption, prompt, sets:[{name, items, note}] })
//   mountFault(el,  { title, caption, scenarios:[{spec, fault, question, why}] })
import { esc, frame, onWidth, shuffled } from './dom.js';
import { flowSvg } from './flow.js';

const progress = (i, n, score) => n === 1 ? '' : `<div class="xk-steprow" style="margin-bottom:4px"><span class="xk-score">Round ${Math.min(i + 1, n)} of ${n}</span><span class="xk-score">Score ${score}/${n}</span></div>`;
const doneBox = (score, n, extra = '') => `<div class="xk-feedback ${score === n ? 'ok' : 'no'}"><b>${score} of ${n} right.</b> ${score === n ? 'Nice — you know this one.' : 'Have another go after re-reading the lesson.'}${extra}<div style="margin-top:10px"><button class="xk-btn primary" data-act="restart">Start again</button></div></div>`;

const shell = (el, cfg, docLabel) => {
  el.innerHTML = frame({ kicker: 'Test yourself', ...cfg, docLabel }, '<div class="xk-test"></div>');
  return el.querySelector('.xk-test');
};

export const mountSorter = (el, cfg, { docLabel, onDone } = {}) => {
  const box = shell(el, cfg, docLabel);
  const { options, rounds } = cfg;
  let i = 0; let pick = null; let score = 0;
  const draw = () => {
    if (i >= rounds.length) { box.innerHTML = progress(i, rounds.length, score) + doneBox(score, rounds.length); return; }
    const r = rounds[i];
    box.innerHTML = `${progress(i, rounds.length, score)}<p class="xk-q">${esc(r.scenario)}</p><div class="xk-opts">${options.map((o) => `<button class="xk-btn${pick && o === r.answer ? ' right' : ''}${pick === o && o !== r.answer ? ' wrong' : ''}" data-opt="${esc(o)}" aria-pressed="${pick === o}">${esc(o)}</button>`).join('')}</div>${pick ? `<div class="xk-feedback ${pick === r.answer ? 'ok' : 'no'}"><b>${pick === r.answer ? 'Right.' : `Not quite — it's ${esc(r.answer)}.`}</b> ${esc(r.why)}<div style="margin-top:10px"><button class="xk-btn primary" data-act="next">${i + 1 < rounds.length ? 'Next scenario' : 'See score'}</button></div></div>` : ''}`;
  };
  box.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.opt !== undefined && !pick) { pick = b.dataset.opt; if (pick === rounds[i].answer) score += 1; }
    else if (b.dataset.act === 'next') { i += 1; pick = null; if (i >= rounds.length) onDone?.(score, rounds.length); }
    else if (b.dataset.act === 'restart') { i = 0; pick = null; score = 0; }
    else return;
    draw();
  });
  draw();
};

export const mountOrder = (el, cfg, { docLabel } = {}) => {
  const box = shell(el, cfg, docLabel);
  const { sets, prompt = 'Tap the items in the right order.' } = cfg;
  let k = 0; let placed = []; let checked = false;
  const draw = () => {
    const set = sets[k];
    const pool = shuffled(set.items, 7 + k * 13);
    const right = checked && placed.every((x, i) => x === set.items[i]);
    box.innerHTML = `${sets.length > 1 ? `<div class="xk-chips" style="margin-bottom:8px">${sets.map((s, i) => `<button class="xk-btn" data-set="${i}" aria-pressed="${k === i}">${esc(s.name)}</button>`).join('')}</div>` : ''}
<p class="xk-q">${esc(prompt)}</p>
<div class="xk-slots" aria-label="Your order">${placed.length ? placed.map((x, i) => `<button class="xk-chip ${checked ? (x === set.items[i] ? 'right' : 'wrong') : 'placed'}" data-unplace="${esc(x)}">${i + 1}. ${esc(x)}</button>`).join('') : '<span class="xk-score">Your order appears here</span>'}</div>
<div class="xk-chips">${pool.filter((x) => !placed.includes(x)).map((x) => `<button class="xk-chip" data-place="${esc(x)}">${esc(x)}</button>`).join('')}</div>
<div style="display:flex;gap:8px;margin-top:12px"><button class="xk-btn primary" data-act="check"${placed.length !== set.items.length || checked ? ' disabled' : ''}>Check order</button><button class="xk-btn" data-act="reset">Reset</button></div>
${checked ? `<div class="xk-feedback ${right ? 'ok' : 'no'}"><b>${right ? 'All in order.' : 'Some are out of place (red).'}</b> Correct order: ${set.items.map(esc).join(' → ')}. ${esc(set.note || '')}</div>` : ''}`;
  };
  box.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.set !== undefined) { k = Number(d.set); placed = []; checked = false; }
    else if (d.place !== undefined) placed.push(d.place);
    else if (d.unplace !== undefined && !checked) placed = placed.filter((x) => x !== d.unplace);
    else if (d.act === 'check') checked = true;
    else if (d.act === 'reset') { placed = []; checked = false; }
    else return;
    draw();
  });
  draw();
};

export const mountFault = (el, cfg, { docLabel } = {}) => {
  const box = shell(el, cfg, docLabel);
  const { scenarios } = cfg;
  let k = 0; let pick = null; let score = 0; let narrow = false;
  const draw = () => {
    if (k >= scenarios.length) { box.innerHTML = progress(k, scenarios.length, score) + doneBox(score, scenarios.length); return; }
    const sc = scenarios[k];
    const marks = pick ? { [sc.fault]: 'good', ...(pick !== sc.fault ? { [pick]: 'bad' } : {}) } : {};
    box.innerHTML = `${progress(k, scenarios.length, score)}<p class="xk-q">${esc(sc.question)} <span class="xk-score">Tap the component.</span></p><div class="xk-canvas">${flowSvg(sc.spec, { narrow, marks, click: !pick })}</div>
${pick ? `<div class="xk-feedback ${pick === sc.fault ? 'ok' : 'no'}"><b>${pick === sc.fault ? 'Found it.' : 'Not that one — the fault is highlighted in green.'}</b> ${esc(sc.why)}<div style="margin-top:10px"><button class="xk-btn primary" data-act="next">${k + 1 < scenarios.length ? 'Next diagram' : scenarios.length === 1 ? 'Try again' : 'See score'}</button></div></div>` : ''}`;
  };
  const choose = (id) => { if (pick) return; pick = id; if (id === scenarios[k].fault) score += 1; draw(); };
  box.addEventListener('click', (ev) => {
    const n = ev.target.closest('[data-node]');
    if (n) { choose(n.dataset.node); return; }
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.act === 'next') { if (scenarios.length === 1) { score = 0; } else k += 1; pick = null; }
    else if (b.dataset.act === 'restart') { k = 0; pick = null; score = 0; }
    draw();
  });
  box.addEventListener('keydown', (ev) => {
    const n = ev.target.closest?.('[data-node]');
    if (n && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); choose(n.dataset.node); }
  });
  onWidth(box, 560, (v) => { narrow = v; draw(); });
};
