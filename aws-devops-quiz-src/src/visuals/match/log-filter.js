// A subset of CloudWatch Logs filter pattern syntax, for the tester.
//   Terms:  ERROR            all terms must appear (case-sensitive)
//           "Exact phrase"   quoted phrase
//           ?ERROR ?WARN     any of the ?-terms
//           ERROR -health    exclude events containing "health"
//   JSON:   { $.status >= 500 && $.path = "/api/*" }
//           operators = != > < >= <=, && and ||, * wildcard in strings,
//           field selectors with dots and [n] array indexes.

const get = (obj, path) => path.split(/\.|\[(\d+)\]/).filter((p) => p !== undefined && p !== '').reduce((o, p) => (o == null ? undefined : o[p]), obj);

const compare = (actual, op, expected) => {
  if (actual === undefined) return false;
  if (typeof expected === 'string') {
    if (op !== '=' && op !== '!=') return false;
    const re = new RegExp(`^${expected.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`);
    const ok = re.test(String(actual));
    return op === '=' ? ok : !ok;
  }
  const a = Number(actual);
  if (Number.isNaN(a)) return false;
  return { '=': a === expected, '!=': a !== expected, '>': a > expected, '<': a < expected, '>=': a >= expected, '<=': a <= expected }[op];
};

const parseJsonPattern = (body) => {
  // Split on || first (lower precedence), then &&.
  const ors = body.split('||').map((part) => part.split('&&').map((c) => {
    const m = c.trim().match(/^\$\.([\w.[\]]+)\s*(!=|>=|<=|=|>|<)\s*(".*"|-?\d+(?:\.\d+)?)$/);
    if (!m) throw new Error(`Cannot read condition: ${c.trim()}`);
    const value = m[3].startsWith('"') ? m[3].slice(1, -1) : Number(m[3]);
    return { path: m[1], op: m[2], value };
  }));
  return (line) => {
    let obj;
    try { obj = JSON.parse(line); } catch { return false; }
    return ors.some((ands) => ands.every((c) => compare(get(obj, c.path), c.op, c.value)));
  };
};

const parseTerms = (text) => {
  const tokens = text.match(/[?-]?"[^"]*"|\S+/g) || [];
  const all = [];
  const any = [];
  const none = [];
  for (const t of tokens) {
    const bare = t.replace(/^[?-]/, '').replace(/^"|"$/g, '');
    if (t.startsWith('?')) any.push(bare);
    else if (t.startsWith('-')) none.push(bare);
    else all.push(bare);
  }
  return (line) => all.every((t) => line.includes(t)) && (!any.length || any.some((t) => line.includes(t))) && !none.some((t) => line.includes(t));
};

// Returns { test(line) } or { error }.
export const compileFilter = (pattern) => {
  const p = pattern.trim();
  try {
    if (!p) return { test: () => true };
    if (p.startsWith('{')) {
      if (!p.endsWith('}')) return { error: 'A JSON pattern must end with }' };
      return { test: parseJsonPattern(p.slice(1, -1)) };
    }
    if (p.startsWith('[')) return { error: 'Space-delimited [ ] patterns are not covered by this tester.' };
    return { test: parseTerms(p) };
  } catch (e) {
    return { error: e.message };
  }
};
