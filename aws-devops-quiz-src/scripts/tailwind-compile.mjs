// Builds the Tailwind CSS for the app without the Tailwind CLI, using the
// tailwindcss package's compile() API (v4). Used by build-static.sh when npm
// installs (and so `vite build`) are not available.
// Usage: TAILWIND_DIR=/path/to/node_modules/tailwindcss node tailwind-compile.mjs out.css file...
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const base = process.env.TAILWIND_DIR;
const { compile } = await import(pathToFileURL(path.join(base, 'dist/lib.mjs')).href);
const [out, ...files] = process.argv.slice(2);
const src = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const candidates = [...new Set(src.match(/[a-z0-9:\-\[\]\/.%#]+/gi))];
const c = await compile('@import "tailwindcss";', {
  base,
  loadStylesheet: async (id, b) => {
    const rel = id === 'tailwindcss' ? 'index.css' : id.replace(/^tailwindcss\//, '');
    let file = path.resolve(b, rel);
    if (!fs.existsSync(file)) file = path.join(base, rel);
    return { path: file, base: path.dirname(file), content: fs.readFileSync(file, 'utf8') };
  },
});
fs.writeFileSync(out, c.build(candidates));
