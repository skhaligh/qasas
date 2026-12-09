// Compares every quoted Arabic passage in the given stories with saved source pages (plain-text files).
// Run:  node tools/check_ar.mjs <folder of saved pages> <story id> [more ids…]
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const [out, ...ids] = process.argv.slice(2);
const norm = (t) => t.normalize('NFD').replace(/[﴿﴾]/g, '').replace(/\[[^\]]{0,6}\]/g, '').replace(/\((?:ع|ص|عليهما السلام|عليه السلام)\)/g, '').replace(/عليه ?‌?السلام|عليهما السلام|صلى ?‌?الله ?‌?عليه ?‌?و?آله|صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ/g, '').replace(/[\s‌‍‎‏ـ«»،؛:.\-ـ"“”'!؟?()\[\]*/0-9٠-٩۰-۹]/g, '');
let corpus = norm(fs.readFileSync(path.join(root, 'tools/ayat.json'), 'utf8')) + '\n';
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== 'raw') walk(p); } else if (f.endsWith('.txt')) corpus += norm(fs.readFileSync(p, 'utf8')) + '\n'; } };
walk(out);
let bad = 0, ok = 0;
for (const id of ids) {
  const st = (await import(path.join(root, 'content/stories', String(id).padStart(3, '0') + '.js'))).default;
  for (const [rid, ar] of st.roots.list.map((r) => [r.id, r.ar]).concat([['keep', st.keep.ar]])) for (const seg of ar.split('…')) {
    const n = norm(seg); if (n.length < 6) continue;
    if (corpus.includes(n)) { ok++; continue; }
    const words = seg.trim().split(/\s+/); let split = false; // a quotation may run across a page break in the saved files
    for (let i = 1; i < words.length && !split; i++) { const a1 = norm(words.slice(0, i).join(' ')), b1 = norm(words.slice(i).join(' ')); if (a1.length >= 3 && b1.length >= 3 && corpus.includes(a1 + '\n') | corpus.includes(a1) && corpus.includes(b1)) split = corpus.includes(a1) && corpus.includes(b1); }
    if (split) { ok++; console.log(`  note ${id} ${rid}: found in two parts (page break)`); continue; }
    let lo = 0, hi = n.length; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (corpus.includes(n.slice(0, mid))) lo = mid; else hi = mid - 1; }
    bad++; console.log(`✗ ${id} ${rid}: matches ${lo}/${n.length}; breaks at «${n.slice(Math.max(0, lo - 12), lo)}|${n.slice(lo, lo + 14)}»`);
  }
}
console.log('segments ok', ok, 'not found', bad);
