// CSA add-on: animated flows and self-tests inside lessons, lesson scores,
// lesson search, deep links (#lesson-5.3, #recap) and a printable recap.
// Runs after the app's own script and reads its globals (saved, coreQuestions,
// taskIndex, visualModels, conceptGroups, CSA_GLOSSARY, domains, openLesson,
// switchTab). The app calls CSAPlus.afterRender(tab) at the end of render().
/* global render, domain, saved, coreQuestions, taskIndex, visualModels, conceptGroups, CSA_GLOSSARY, domains, openLesson, switchTab, examActive */
import { esc, mountFault, mountFlow, mountOrder, mountSorter } from '../../shared/exam-kit/vanilla/index.js';
import { faults, flows, lessonWidgets, orders, sorters } from './data.js';

const DOCS = 'ServiceNow docs';
const mounters = {
  flow: (el, k) => mountFlow(el, flows[k], { docLabel: DOCS }),
  sorter: (el, k) => mountSorter(el, sorters[k], { docLabel: DOCS }),
  order: (el, k) => mountOrder(el, orders[k], { docLabel: DOCS }),
  fault: (el, k) => mountFault(el, faults[k], { docLabel: DOCS }),
};

export const lessonScore = (id) => {
  const qs = coreQuestions.filter((q) => q.c2 === id);
  const done = qs.filter((q) => Object.hasOwn(saved.answers, q.id));
  const right = done.filter((q) => saved.answers[q.id]).length;
  return { total: qs.length, done: done.length, right };
};

const scoreBadge = (id) => {
  const s = lessonScore(id);
  if (!s.done) return '<span class="vk-badge">Not practised</span>';
  const pct = Math.round((s.right / s.done) * 100);
  const level = pct >= 80 ? 'good' : pct >= 60 ? 'mid' : 'low';
  return `<span class="vk-badge ${level}" title="${s.right} of ${s.done} answered correctly (${s.total} questions)">${pct}% · ${s.right}/${s.done}</span>`;
};

const widgetCount = (id) => (lessonWidgets[id] || []).length;

function mountWidgets(details, id) {
  if (details.dataset.vkMounted || !widgetCount(id)) return;
  details.dataset.vkMounted = '1';
  const host = document.createElement('section');
  host.className = 'vk-plus';
  host.setAttribute('aria-label', 'Visualise and test yourself');
  host.innerHTML = '<div class="section-eyebrow">Visualise &amp; test yourself</div>';
  lessonWidgets[id].forEach(([kind, key]) => {
    const el = document.createElement('div');
    host.appendChild(el);
    mounters[kind](el, key);
  });
  const anchor = details.querySelector('.objective-resources');
  if (anchor) anchor.before(host);
  else (details.querySelector('.lesson-content') || details).appendChild(host);
}

// ---------- search ----------
let query = '';
function applySearch() {
  const lessons = [...document.querySelectorAll('details.lesson')];
  const q = query.trim().toLowerCase();
  let hits = 0;
  lessons.forEach((d) => {
    const show = !q || d.textContent.toLowerCase().includes(q);
    d.hidden = !show;
    if (show) hits += 1;
  });
  document.querySelectorAll('.domain-section').forEach((s) => {
    s.hidden = !!q && !s.querySelector('details.lesson:not([hidden])');
  });
  const out = document.getElementById('vk-search-count');
  if (out) out.textContent = q ? `${hits} lesson${hits === 1 ? '' : 's'} mention “${query.trim()}”` : '';
}

function refocus() {
  const input = document.getElementById('vk-search');
  if (!input) return;
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
}

function addSearch() {
  const anchor = document.querySelector('#app .subnav');
  if (!anchor || document.getElementById('vk-search')) return;
  const box = document.createElement('div');
  box.className = 'vk-search';
  box.innerHTML = '<label for="vk-search">Search lessons</label><input id="vk-search" type="search" placeholder="e.g. coalesce, g_scratchpad, ACL" autocomplete="off"><small id="vk-search-count" aria-live="polite"></small>';
  anchor.after(box);
  const input = box.querySelector('input');
  input.value = query;
  input.addEventListener('input', () => {
    query = input.value;
    // Search every domain, not just the one picked in the filter.
    if (query.trim() && typeof domain !== 'undefined' && domain !== 0) { domain = 0; render(); refocus(); return; } // eslint-disable-line no-undef
    applySearch();
  });
  applySearch();
}

// ---------- deep links ----------
const setHash = (h) => {
  const want = h ? `#${h}` : '';
  if (location.hash !== want) history.replaceState(null, '', location.pathname + location.search + want);
};

function decorateLessons() {
  document.querySelectorAll('details.lesson').forEach((d) => {
    const id = d.id.replace(/^lesson-/, '');
    const summary = d.querySelector('summary');
    if (summary && !summary.querySelector('.vk-badge')) {
      const slot = summary.querySelector('.lesson-complete');
      const html = scoreBadge(id) + (widgetCount(id) ? '<span class="vk-badge vis" title="Animated flow or self-test inside">Interactive</span>' : '');
      if (slot) slot.insertAdjacentHTML('beforebegin', `<span class="vk-badges">${html}</span>`);
    }
    if (d.dataset.vkBound) return;
    d.dataset.vkBound = '1';
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      mountWidgets(d, id);
      setHash(`lesson-${id}`);
    });
    if (d.open) mountWidgets(d, id);
  });
}

// ---------- recap ----------
function trapsFor(id) {
  const seen = new Set();
  return (conceptGroups[id] || []).map((i) => CSA_GLOSSARY[i]?.t).filter((t) => t && !seen.has(t) && seen.add(t)).slice(0, 3);
}

export function recap() {
  const app = document.getElementById('app');
  app.innerHTML = `<div class="page-intro vk-recap-head"><div class="section-eyebrow">Study · recap</div><h2>One-page recap</h2><p>The rule to remember and the common traps for every objective, with your practice score. Print it or save it as a PDF for the last days before the exam.</p><div class="row vk-noprint"><button class="primary" id="vk-print">Print or save as PDF</button></div></div>${
    domains.map((d) => `<section class="vk-recap-domain"><h3><span class="vk-dnum">${d.n}</span>${esc(d.name)} <small>${d.w}% of the exam</small></h3>${
      d.tasks.map((t) => {
        const take = visualModels[t.id]?.[4];
        const traps = trapsFor(t.id);
        return `<article class="vk-recap-lesson"><div class="vk-recap-top"><button class="vk-link" data-open-lesson="${esc(t.id)}">${esc(t.id)} ${esc(t.t)}</button>${scoreBadge(t.id)}</div>${take ? `<p><b>Remember:</b> ${esc(take)}</p>` : ''}${traps.length ? `<ul>${traps.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</article>`;
      }).join('')}</section>`).join('')}`;
  document.getElementById('vk-print')?.addEventListener('click', () => window.print());
}

// ---------- hooks ----------
function afterRender(tab) {
  if (tab === 'learn') { decorateLessons(); addSearch(); }
  if (tab === 'recap') setHash('recap');
  else if (tab !== 'learn' && /^#(lesson-|recap)/.test(location.hash)) setHash('');
}

function handleHash() {
  if (typeof examActive === 'function' && examActive()) return false;
  const m = /^#lesson-(\d+\.\d+)$/.exec(location.hash);
  if (m && taskIndex.some((t) => t.id === m[1])) { openLesson(m[1]); return true; }
  if (location.hash === '#recap') { switchTab('recap'); return true; }
  return false;
}

// Keep sticky lesson headers just under the sticky tab bar.
function trackNav() {
  const nav = document.querySelector('body > nav');
  if (!nav) return;
  const set = () => document.documentElement.style.setProperty('--vk-top', `${nav.offsetHeight}px`);
  set();
  if (window.ResizeObserver) new ResizeObserver(set).observe(nav);
}

window.CSAPlus = { afterRender, recap, lessonScore };
window.addEventListener('hashchange', handleHash);
trackNav();
// A deep link wins over the page the app opened on; otherwise decorate that page.
if (!handleHash()) afterRender(typeof tab === 'undefined' ? '' : tab); // eslint-disable-line no-undef
