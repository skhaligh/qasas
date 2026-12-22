# قصص (Qasas)

A free, offline story companion: a parent reads grounded stories from the Qur'an and the lives of the prophets and Imams to their children, with pictures, ambient sound and a reading log. The app never narrates; the parent is the reader. Everything a family writes or records stays on their device; the app only counts usage anonymously (see `privacy.html`).

## Run it

No build step and no dependencies. Serve the folder and open it:

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173. To install it on a phone or tablet (and use it offline) it must be served over https from a real host.

## What is where

| Path | What |
|---|---|
| `story-list.md` | The planned stories with sources (115 so far; the list keeps growing). Single source for titles, ages and types. |
| `content/stories/NNN.js` | One file per written story: Farsi and English text, pages, sounds, sources, questions. |
| `content/catalog.js`, `content/ayat.js` | Generated. Do not edit by hand. |
| `tools/build_catalog.py` | Rebuilds the two generated files, then runs `tools/build_pages.mjs`. |
| `tools/build_pages.mjs` | Builds what search engines and bots read (needs Node): `fa/N/` and `en/N/` story pages, the story list inside `index.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, the IndexNow key file. |
| `tools/site.mjs` | The site's public address (`SITE`), the search engines' verification codes, the IndexNow key. |
| `tools/indexnow.mjs` | Tells Bing, Yandex and the other IndexNow engines which pages changed. Run after a push. |
| `fa/`, `en/`, `sitemap.xml`, `robots.txt`, `llms.txt`, `<key>.txt` | Generated. Do not edit by hand. |
| `js/count.js` | Anonymous usage counting. Sends to the counter, which lives beside the Noorestan API (`api/qasas.js` in that project). |
| `stats.html` | The owner's private usage page. Asks for the stats key. |
| `icons/apps/` | The icons of our other apps, Noorestan and Tasnim, for «برنامه‌های دیگر ما» (`OTHER_APPS` in `js/app.js`: cards in Settings, one line under the story list). The same section exists in both of those apps. |
| `privacy.html`, `LICENSE.md` | What families are told about privacy, and the licence (CC BY-NC 4.0). |
| `js/art/` | Pictures, drawn in code (`lib.js` = shared pieces, `scenes.js` and `scenes2.js` = one function per picture). |
| `js/audio.js` | Sounds, synthesised in the browser (no audio files). |
| `js/app.js`, `js/store.js` | The app and the on-device reading log. |
| `js/rec.js` | Family voices: recording a story page by page, playing it back, and children's voice notes. Audio stays in the device's own store (IndexedDB); nothing is uploaded. |
| `tools/ayat.json` | The Qur'an verses the stories quote, as fetched. Add verses here, then rerun the builder. |
| `art-preview.html` | Contact sheet of every picture (`?p=nuh` filters, `?move=1` animates). |

## Rules for stories

1. Nothing invented. Every story is written from the source text, and the passage is kept in the story's `roots` so a parent can check it.
2. Qur'an text is never retyped: it is quoted from `content/ayat.js` with `ay('11:41')` or `cut('11:41', 4, 7)`.
3. In the text, `{{…}}` marks words taken from the source (shown in gold), `[[knock]]` is a sound button, `((…))` is a note for the reader.
4. `roots.ours` says what the storyteller added; `roots.left` says what popular versions have that we left out; `roots.caution` flags a weak or doubted report.
5. Pictures show places, objects, animals and nature only. No holy figures, and nothing the sources do not support.
6. Sounds are natural and environmental only. No instruments.
7. Prophets and Imams are always named with a respectful title in narration: «حضرت نوح (ع)», «پیامبر (ص)», «امام علی (ع)», «حضرت فاطمه (س)». Words quoted from a source inside `{{…}}` stay as the source has them.
8. Where reports differ, follow the Shia sources (al-Kafi, al-Saduq's books, Tafsir al-Qummi, Majma' al-Bayan) and say in `roots` which report each part comes from.
9. English is written for the ten pilot stories and for every story from the fourth batch on (the user asked for it on 2026-11-26). Batches 2 and 3 are Farsi only (they leave out `en`). An English story mirrors the Farsi paragraph for paragraph, and the Qur'an glosses are our own plain translations, not a published one.
10. Length: the short version (ages 3–5) is 1–1½ minutes; the full version is 350–500 words (5–6 minutes). A source that is only a few lines is joined with related verified reports, never padded.
11. Stories marked 6+ or 9+ also carry `more` («بیشتر بدانیم», for the older children): a list of paragraphs shown behind a button on the last page. A line starting with `## ` is a small heading. Same sourcing rules as the story.

## Adding a story

1. Fetch and read the source passages; add any new ayat to the ayat JSON and rerun the tool.
2. Write `content/stories/NNN.js` (copy an existing one).
3. Add the story to `READY` in `tools/build_catalog.py`, then run `python3 tools/build_catalog.py` (it also updates the offline list in `sw.js`). Raise `CACHE` in `sw.js`.

## Deploying

The app is hosted on GitHub Pages from the `main` branch of `skhaligh/qasas` and served at https://skhaligh.github.io/qasas/. (A move to qasas.noorestan.com was tried twice in December 2026 and rolled back: GitHub never issued its HTTPS certificate, stuck in `bad_authz`. The DNS record `qasas` → `skhaligh.github.io` is still in Liara's DNS; to try again, add the domain in the repo's Pages settings, which commits a `CNAME` file, and change `SITE`.) Push to `main` and the site updates in a minute or two. Always run `python3 tools/build_catalog.py` before pushing: it names the cache in `sw.js` after the content of the app's files, so any change gives installed copies a new version. An installed copy keeps running its current version until the new one has been fetched in full, then reloads itself once (never in the middle of a story or a recording).

## Being found in search

Every written story has its own address, `fa/N/` (and `en/N/` when it has English). That page is the app itself, opened on that story, with the story's text also written into the page so a search engine can read it. Inside the app the same text is on the story's first page under «متن کامل قصه». The public address of the site is one constant, `SITE`, in `tools/site.mjs`: when the site moves, change it, rebuild, and give the new `sitemap.xml` to Google Search Console and Bing Webmaster Tools.

What each kind of reader gets:

- **Search engines:** `sitemap.xml` lists every story page with its Farsi/English pair; each page has its own title, description, canonical address and structured data (an `Article` with its dates, and a breadcrumb); the home page carries the full story list, also as an `ItemList`. `robots.txt` points to the sitemap, but only counts at the top of a host, so on `…github.io/qasas/` the sitemap has to be submitted by hand.
- **AI assistants and their crawlers:** `llms.txt` is a plain map of the site: what Qasas is, how the stories are sourced, how to credit them, and every story with a link and a one-line summary. `robots.txt` lets every crawler in.
- **Proving ownership:** Google Search Console and Bing Webmaster Tools each give a meta tag; paste its `content` value into `VERIFY` in `tools/site.mjs` and rebuild. It is written into `index.html`.
- **IndexNow:** after a push that adds or changes stories, wait for the site to update, then run `node tools/indexnow.mjs` (or `--all` after a move). It sends the pages whose date changed since the last ping, and records the date in `tools/indexnow-last.txt`. Google does not use IndexNow; for Google the sitemap is enough.

## Usage counting

The app posts small anonymous events (opened, story opened / started / finished, stars, a few feature uses, the referring site) to `https://api.noorestan.com/qasas/v1/track`. The counter is a guest in the Noorestan API: its own file (`api/qasas.js`), its own database (`/data/qasas.sqlite`) and its own secret (`QASAS_STATS_KEY`), so the two apps' numbers never mix. Because the counter has its own address, counting keeps working when this site moves. `stats.html` shows the totals after asking for that key. A parent can switch counting off in Settings; nothing is counted on localhost. To test against a local counter, set `localStorage['qasas.api']` to its `/qasas/v1/track` address.

## Credits

- Qur'an text: Tanzil Project (tanzil.net), "simple" text, quoted unchanged.
- Font: Vazirmatn by Saber Rastikerdar and the Vazirmatn Project Authors, SIL Open Font License 1.1 (see `fonts/LICENSE.md`).

## Licence

Free to use and share with credit, not for commercial use: CC BY-NC 4.0. See `LICENSE.md` (the Qur'an text and the font have their own terms).
