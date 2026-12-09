// Checks every written story: pictures, sounds, references, matching Farsi/English paragraphs, respectful names.
// Run from the project folder:  node tools/validate.mjs
import path from 'path'; import { fileURLToPath } from 'url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { CATALOG } = await import(path.join(root, 'content/catalog.js'));
const { SCENES } = await import(path.join(root, 'js/art/scenes.js'));
const { Sound } = await import(path.join(root, 'js/audio.js'));
const BARE = /(?<!حضرت )(?<!امام )(?<!ای )(?<![ء-غف-يٮ-ۓ])(نوح|ابراهیم|اسماعیل|موسی|سلیمان|یونس|داوود|زکریا|مریم|عیسی|شعیب|لوط|علی|فاطمه|حسن|حسین)(?![ء-غف-يٮ-ۓ])/g;
const only = process.argv.slice(2).map(Number).filter(Boolean);
let problems = 0; const err = (id, m) => { problems++; console.log(`✗ ${id} ${m}`); };
const words = (pages) => pages.flatMap((p) => p.fa).join(' ').replace(/\(\(.*?\)\)|\[\[.*?\]\]|[{}]/g, '').split(/\s+/).filter(Boolean).length;
for (const c of CATALOG.filter((r) => r.ready && (!only.length || only.includes(r.id)))) {
  let st; try { st = (await import(path.join(root, 'content/stories', String(c.id).padStart(3, '0') + '.js'))).default; } catch (e) { err(c.id, 'cannot load: ' + e.message); continue; }
  if (st.id !== c.id) err(c.id, 'id mismatch'); if (st.title.fa !== c.fa) err(c.id, `title differs from story-list: «${st.title.fa}» / «${c.fa}»`);
  if (!SCENES[st.cover]) err(c.id, 'cover scene missing: ' + st.cover); if (st.cover !== c.cover) err(c.id, 'cover differs from builder');
  if (!!st.title.en !== !!c.en) err(c.id, 'English title in story but not builder, or the reverse');
  const refIds = new Set(st.roots.list.map((r) => r.id)), used = new Set();
  for (const ver of ['short', 'full']) for (const [i, pg] of (st[ver] || []).entries()) {
    const at = `${ver} p${i + 1}`;
    if (!SCENES[pg.art]) err(c.id, `${at} scene missing: ${pg.art}`); if (pg.amb && !Sound.hasAmb(pg.amb)) err(c.id, `${at} ambience missing: ${pg.amb}`);
    for (const r of pg.refs || []) { used.add(r); if (!refIds.has(r)) err(c.id, `${at} unknown ref ${r}`); }
    if (st.title.en && (!pg.en || pg.en.length !== pg.fa.length)) err(c.id, `${at} fa/en paragraph count differs`);
    for (const lang of ['fa', 'en']) for (const t of pg[lang] || []) {
      for (const m of t.matchAll(/\[\[(\w+)\]\]/g)) if (!Sound.has(m[1])) err(c.id, `${at} unknown cue ${m[1]}`);
      if ((t.match(/\{\{/g) || []).length !== (t.match(/\}\}/g) || []).length || (t.match(/\(\(/g) || []).length !== (t.match(/\)\)/g) || []).length) err(c.id, `${at} unbalanced markup: ${t.slice(0, 40)}`);
      if (lang === 'fa') { const b = t.replace(/\{\{.*?\}\}/g, '').match(BARE); if (b) err(c.id, `bare name ${b.join(',')} in: ${t.slice(0, 50)}`); }
    }
  }
  if (st.more) { if (st.title.en && (!st.more.en || st.more.en.length !== st.more.fa.length)) err(c.id, 'more fa/en count differs'); for (const t of st.more.fa) { if (/\[\[\w+\]\]/.test(t)) err(c.id, 'cue in more'); const b = t.replace(/\{\{.*?\}\}/g, '').match(BARE); if (b) err(c.id, `bare name in more: ${b.join(',')} in ${t.slice(0, 50)}`); } }
  for (const r of refIds) if (!used.has(r)) console.log(`  note ${c.id} ref never shown on a page: ${r}`);
  if (only.length) console.log(`${c.id} ${c.age}+ ${c.type} full ${words(st.full)}w/${st.full.length}p` + (st.short ? ` short ${words(st.short)}w/${st.short.length}p` : '') + (st.more ? ` more ${st.more.fa.filter((t) => !t.startsWith('##')).join(' ').split(/\s+/).length}w` : ''));
}
console.log(`${problems} problem(s) | scenes: ${Object.keys(SCENES).length}`);
