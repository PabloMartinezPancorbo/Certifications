// Tiny helpers shared by the framework-free widgets.
export const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const reducedMotion = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Seeded shuffle, so a set looks the same each time it is opened.
export const shuffled = (arr, seed) => {
  const a = [...arr];
  let x = seed;
  for (let i = a.length - 1; i > 0; i -= 1) {
    x = (x * 1103515245 + 12345) % 2147483648;
    const j = x % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Card frame used by every widget (same markup as the React VisualFrame).
export const frame = ({ kicker, title, caption, doc, docLabel = 'Docs' }, body) => `
<figure class="xk-visual">
  <div class="xk-head">
    <div class="xk-kicker"><span class="xk-dot"></span>${esc(kicker)}</div>
    <div class="xk-title">${esc(title)}</div>
    ${caption ? `<p class="xk-caption">${esc(caption)}</p>` : ''}
  </div>
  ${body}
  ${doc ? `<div class="xk-foot"><a href="${esc(doc.url)}" target="_blank" rel="noopener noreferrer">${esc(docLabel)}: ${esc(doc.name)} ↗</a></div>` : ''}
</figure>`;

// Calls fn(width) now and whenever the element's width crosses `px`.
export const onWidth = (el, px, fn) => {
  let narrow = null;
  const check = (w) => {
    const n = w < px;
    if (n !== narrow) { narrow = n; fn(n); }
  };
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(([e]) => { if (e.contentRect.width > 0) check(e.contentRect.width); });
    ro.observe(el);
  }
  check(el.getBoundingClientRect().width || window.innerWidth);
};
