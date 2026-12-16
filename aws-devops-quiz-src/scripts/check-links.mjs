// Checks every AWS docs link used by the DevOps app. Exits non-zero if any
// link is broken. Needs internet access: run in GitHub Actions (see
// .github/workflows/check_devops_links.yml) or locally with `npm run check-links`.
import fs from 'fs';
import path from 'path';

const roots = ['src', '../shared/exam-kit'];
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p);
  else if (/\.(js|jsx)$/.test(e.name)) files.push(p);
});
roots.forEach(walk);

const urls = new Set();
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/https:\/\/docs\.aws\.amazon\.com\/[^\s'"`)]+/g)) urls.add(m[0]);
  // doc('Name', 'service/path.html') helpers that prepend the docs host
  for (const m of s.matchAll(/doc\('[^']*',\s*'([a-zA-Z][^']+\.html)'\)/g)) urls.add(`https://docs.aws.amazon.com/${m[1]}`);
}

const broken = [];
const list = [...urls].filter((u) => !u.includes('docs.aws.amazon.com/https:') && !u.includes('${')).sort();
for (const url of list) {
  try {
    const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'link-check' } });
    const body = res.ok ? await res.text() : '';
    if (!res.ok || /<title>[^<]*(Page Not Found|404)/i.test(body)) broken.push(`${res.status} ${url}`);
  } catch (e) {
    broken.push(`ERR ${url} (${e.message})`);
  }
}
console.log(`Checked ${list.length} AWS docs links.`);
if (broken.length) {
  console.error(`Broken:\n${broken.join('\n')}`);
  process.exit(1);
}
console.log('All links OK.');
