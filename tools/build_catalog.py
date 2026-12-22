"""Builds content/catalog.js and content/ayat.js.
Run from the project folder:  python3 tools/build_catalog.py
The story list (story-list.md) is the single source for the 110 titles."""
import json, re, os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# stories that are written: id -> (English title, cover scene, caution flag)
READY = {
    4: ("Prophet Nuh's Ship", "nuh2", 0), 9: ("The Fire That Turned Cool", "ibr3", 0),
    29: ("Prophet Sulayman and the Ant", "sul3", 0), 32: ("Prophet Yunus and the Whale", "yun3", 0),
    52: ("The Cave of Thawr", "thw3", 0), 61: ("“The Firewood Is Mine”", "hzm4", 0),
    77: ("Three Nights of Iftar", "hal3", 0), 82: ("The Old Man's Wudu", "wdu1", 0),
    91: ("The Sacks in the Night", "saj2", 0), 103: ("The Boy Who Did Not Run", "jwd1", 1),
    # batch 2 (Farsi only)
    7: (None, "str1", 0), 8: (None, "idl1", 0), 13: (None, "kab3", 0), 21: (None, "mus2", 0), 22: (None, "mad2", 0),
    25: (None, "bhr3", 0), 30: (None, "hud2", 0), 34: (None, "mry3", 0), 37: (None, "khf3", 0), 38: (None, "bgh1", 0),
    58: (None, "slm1", 0), 60: (None, "bos1", 0), 63: (None, "qra2", 0), 68: (None, "rng2", 0), 75: (None, "nwa3", 0),
    78: (None, "jar2", 0), 86: (None, "sfr1", 0), 92: (None, "kuz1", 0), 96: (None, "nan1", 0), 100: (None, "sfa2", 0),
    111: (None, "dar1", 0),
    # batch 3
    15: (None, "ysf1", 0), 17: (None, "ysf8", 0), 18: (None, "ysf10", 0), 59: (None, "sjd1", 0),
    1: (None, "adm2", 0), 2: (None, "adm6", 0), 16: (None, "ysf12", 0), 23: (None, "tur2", 0), 24: (None, "jdg3", 0),
    31: (None, "sab3", 0), 33: (None, "zkr1", 0), 53: (None, "mdn2", 0), 62: (None, "sjd1", 0), 64: (None, "shtr1", 0),
    74: (None, "bzr2", 0), 79: (None, "grd1", 0), 80: (None, "hal2", 0), 85: (None, "gul1", 0), 93: (None, "krv1", 0),
    94: (None, "sjd1", 0),
    # batch 4 (Farsi and English)
    5: ("Prophet Hud and the Wind", "aad2", 0), 6: ("Prophet Salih’s She-Camel", "slh2", 0),
    10: ("Prophet Ibrahim and the Four Birds", "prn4", 0), 11: ("Prophet Ibrahim’s Guests", "mhm1", 0),
    12: ("The Spring of Zamzam", "zmz2", 0), 19: ("Prophet Ayyub the Patient", "ayb3", 0),
    20: ("Prophet Shuʿayb and the Scales", "shb3", 0), 26: ("Prophet Musa and the Wise Servant", "khz2", 0),
    27: ("Prophet Dawud and Jalut", "jlt3", 0), 35: ("Prophet ʿIsa in the Cradle", "isa2", 0),
    40: ("The People of the Elephant", "fil1", 0), 42: ("Muhammad the Trustworthy and the Black Stone", "hjr2", 0),
    44: ("Mount Hira", "hra3", 0), 51: ("The Night of the Hijra", "mbt2", 0),
    57: ("The Trunk That Wept", "hnn2", 0), 66: ("Born in the Kaʿba", "mld1", 0),
    69: ("Ghadir Khumm", "ghd2", 0), 71: ("The Fellow Traveller on the Road to Kufa", "hms2", 0),
    99: ("The Farm of the Man with the Sharp Tongue", "mzr1", 0), 110: ("The Advice of Luqman the Wise", "lqm1", 0),
    # batch 5 (seven stories for ages 9+, Farsi and English)
    3: ("The Two Brothers and the Crow", "hbl4", 0), 14: ("Prophet Ibrahim’s Dream", "zbh4", 0),
    39: ("Dhul-Qarnayn and the Iron Wall", "zul6", 0), 47: ("The Migrants and the King of Habasha", "hbs1", 0),
    49: ("The Journey to Taʾif", "tyf4", 0), 73: ("The Brother and the Heated Iron", "aql2", 0),
    97: ("Too Much Profit", "sud3", 0),
    # batch 6 (three prayer stories 112–114, and seven from the waiting list; Farsi and English)
    112: ("Imam Reza’s Eid Prayer", "eid4", 0), 113: ("The Noon Prayer of Ashura", "ksh5", 0), 114: ("Seven Takbirs", "tkb2", 0),
    41: ("A Child in the Desert", "hlm5", 0), 45: ("The Meal for the Kin", "dwt2", 0), 76: ("Dawn in Kufa", "kuf3", 0),
    87: ("Water for the Thirsty Army", "abt3", 0), 88: ("The Return of Hurr", "hur2", 0),
    106: ("The Child’s Prayer", "nmk3", 0), 109: ("Bilal: “One, One”", "bll3", 0),
    # one more for ages 9+
    48: ("The Termites and the Pact", "pmn5", 0),
    55: ("The Archers of Mount Uhud", "ohd2", 0), 105: ("The Jailers", "ask1", 0),
    28: ("Prophet Dawud, the Mountains and the Birds", "dwd1", 0),
    36: ("The Table from Heaven", "mdh1", 0), 50: ("The Night Journey", "isr1", 0),
    101: ("The Caravan at Nishapur", "nsh1", 0),
    56: ("Digging the Trench", "khn1", 0),
    107: ("Salman’s Search for the Truth", "sln1", 0),
    65: ("The Day of Forgiveness", "fth1", 0),
    67: ("The Flag of Khaybar", "khb3", 0),
    81: ("The Five Under the Cloak", "kis1", 0),
    70: ("The Christian and the Armour", "zrh2", 0),
    46: ("The Sun in My Right Hand", "aft4", 0), 83: ("The Harsh-Tongued Guest", "shm5", 0),
    72: ("The Oven and the Orphans", "tnr5", 0), 84: ("The Servant and the Dog", "ghl2", 0),
    95: ("Imam Baqir and the Christian Man", "bqr4", 0), 102: ("The Stranger in the Bathhouse", "hmm2", 0),
    43: ("Lady Khadija, the First to Stand by Him", "khd2", 0), 54: ("The Pact of Brotherhood", "ukh5", 0),
    90: ("Lady Zaynab, the Lady of Patience", "znb3", 0), 98: ("A Servant or a Free Man?", "bsh4", 0), 104: ("Imam Hadi and the Lions", "hdi5", 0),
    89: ("Hazrat ʿAbbas and the Waterskin", "abs5", 0), 108: ("Abu Dharr, Alone in the Desert", "abz3", 0),
    # added on request after the first 114
    115: ("The Day of Mubahala", "mbh6", 0),
}
rows, group = [], None
for line in open(os.path.join(root, "story-list.md"), encoding="utf-8"):
    m = re.match(r"## ([A-D])\. ", line)
    if m: group = m.group(1)
    if line.startswith("## Reserve"): group = None
    m = re.match(r"\| (\d+) \| (.+?) \| (.+?) \| (.+?) \| (\S+) \| (\d)\+ \|", line)
    if m and group:
        i = int(m.group(1))
        r = {"id": i, "fa": m.group(2).strip(), "about": m.group(3).strip(), "src": m.group(4).replace("⚠", "").strip(),
             "type": m.group(5), "age": int(m.group(6)), "group": group}
        if i in READY:
            r.update(ready=1, cover=READY[i][1])
            if READY[i][0]: r["en"] = READY[i][0]
            if READY[i][2]: r["caution"] = 1
        rows.append(r)
assert len(rows) == 115, len(rows)
groups = {"A": {"fa": "قرآن و پیامبران", "en": "Qur'an and the prophets"}, "B": {"fa": "پیامبر (ص)", "en": "The Prophet"},
          "C": {"fa": "اهل بیت (ع)", "en": "Ahl al-Bayt"}, "D": {"fa": "یاران و حکیمان", "en": "Companions and the wise"}}
with open(os.path.join(root, "content", "catalog.js"), "w", encoding="utf-8") as f:
    f.write("// Generated by tools/build_catalog.py from story-list.md. Do not edit by hand.\n")
    f.write("export const GROUPS = " + json.dumps(groups, ensure_ascii=False) + ";\n")
    f.write("export const CATALOG = [\n" + ",\n".join("  " + json.dumps(r, ensure_ascii=False) for r in rows) + "\n];\n")
# verse text lives in tools/ayat.json (fetched from api.alquran.cloud, edition quran-simple)
ayp = sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, "tools", "ayat.json")
if os.path.exists(ayp):
    ay = json.load(open(ayp, encoding="utf-8"))
    ay = {k: v.replace("۞ ", "").strip() for k, v in ay.items()}
    assert "FAILED" not in ay.values()
    with open(os.path.join(root, "content", "ayat.js"), "w", encoding="utf-8") as f:
        f.write("// Qur'an text from Tanzil.net (simple, fully vowelled), fetched via api.alquran.cloud. Verbatim; do not edit.\n")
        f.write("export const A = " + json.dumps(ay, ensure_ascii=False, indent=1) + ";\n")
# the pages search engines read (fa/N/, en/N/, the list inside index.html, sitemap.xml): tools/build_pages.mjs
import subprocess, shutil
if shutil.which("node"):
    subprocess.run(["node", "--no-warnings", os.path.join(root, "tools", "build_pages.mjs")], check=True)
else:
    print("WARNING: node was not found, so the story pages and sitemap were NOT rebuilt.")
# keep the offline list in sw.js in step with the written stories
sw = os.path.join(root, "sw.js"); t = open(sw, encoding="utf-8").read()
t = re.sub(r"\.\.\.\[[\d, ]+\]\.map", "...[" + ", ".join(str(i) for i in sorted(READY)) + "].map", t)
# name the cache after the content of everything the app serves: any change gives installed copies a new version
import hashlib
h = hashlib.sha1()
for d, _, fs in sorted(os.walk(root)):
    rel = os.path.relpath(d, root).replace(os.sep, "/")
    if not (rel == "." or rel.split("/")[0] in ("css", "js", "content", "fonts", "icons")): continue
    for f in sorted(fs):
        if rel == "." and f not in ("index.html", "privacy.html", "manifest.webmanifest"): continue
        if f.startswith("."): continue
        h.update((rel + "/" + f).encode()); h.update(open(os.path.join(d, f), "rb").read())
h.update(re.sub(r"const CACHE = '[^']*';", "", t).encode())
t = re.sub(r"const CACHE = '[^']*';", "const CACHE = 'qasas-" + h.hexdigest()[:10] + "';", t)
open(sw, "w", encoding="utf-8").write(t)
print("catalog:", len(rows), "ready:", sum(1 for r in rows if r.get("ready")))
