// A subset of Amazon EventBridge event pattern matching, for the tester.
// Supports: exact values (in arrays), nested objects, arrays in events (any
// element matches), prefix, suffix, anything-but (value, list or {prefix}),
// numeric ranges, exists, equals-ignore-case.

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

const matchNumeric = (v, conds) => {
  if (typeof v !== 'number') return false;
  for (let i = 0; i < conds.length; i += 2) {
    const op = conds[i];
    const n = conds[i + 1];
    const ok = { '=': v === n, '>': v > n, '>=': v >= n, '<': v < n, '<=': v <= n }[op];
    if (!ok) return false;
  }
  return true;
};

const matchOne = (rule, v, present) => {
  if (!isObj(rule)) return present && v === rule;
  if ('exists' in rule) return rule.exists === present;
  if (!present) return false;
  if ('prefix' in rule) return typeof v === 'string' && v.startsWith(rule.prefix);
  if ('suffix' in rule) return typeof v === 'string' && v.endsWith(rule.suffix);
  if ('equals-ignore-case' in rule) return typeof v === 'string' && v.toLowerCase() === String(rule['equals-ignore-case']).toLowerCase();
  if ('numeric' in rule) return matchNumeric(v, rule.numeric);
  if ('anything-but' in rule) {
    const ab = rule['anything-but'];
    if (isObj(ab) && 'prefix' in ab) return !(typeof v === 'string' && v.startsWith(ab.prefix));
    const list = Array.isArray(ab) ? ab : [ab];
    return !list.includes(v);
  }
  throw new Error(`Unsupported rule: ${JSON.stringify(rule)}`);
};

const matchField = (rules, value, present) => {
  const values = Array.isArray(value) ? value : [value];
  return rules.some((rule) => (isObj(rule) && 'exists' in rule
    ? matchOne(rule, value, present)
    : values.some((v) => matchOne(rule, v, present))));
};

export const matches = (pattern, event) => {
  for (const [k, rule] of Object.entries(pattern)) {
    const present = event !== null && typeof event === 'object' && k in event;
    const value = present ? event[k] : undefined;
    if (Array.isArray(rule)) {
      if (!matchField(rule, value, present)) return false;
    } else if (isObj(rule)) {
      if (!present || !isObj(value) || !matches(rule, value)) return false;
    } else {
      throw new Error(`"${k}": values in a pattern must be arrays, e.g. ["${rule}"]`);
    }
  }
  return true;
};

// Parses text to a pattern; returns { pattern } or { error }.
export const parsePattern = (text) => {
  try {
    const pattern = JSON.parse(text);
    if (!isObj(pattern)) return { error: 'A pattern must be a JSON object.' };
    matches(pattern, {}); // surfaces structural errors early
    return { pattern };
  } catch (e) {
    return { error: e.message };
  }
};
