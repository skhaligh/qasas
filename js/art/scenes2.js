// Pictures for the second batch of stories. Same rule as lib.js:
// places, objects, animals and nature only; nothing the sources do not support.
import * as L from './lib.js';
const { P } = L;

export default function add(S, H) {
  const { R, E, Pth, floor, woodPile, ridgeArmy, toys, room, windowArch, lane, laneDoors, stones, idolBits } = H;
  const G = (x, y, s, inner, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;

  // ---------- shared pieces ----------
  const sheep = (x, y, s = 1, flip = false, wool = '#f4f1ea') => G(x, y, s, `<rect x="-16" y="-14" width="5" height="16" fill="#3a3436"/><rect x="10" y="-14" width="5" height="16" fill="#3a3436"/><ellipse cx="0" cy="-24" rx="26" ry="16" fill="${wool}"/><circle cx="-16" cy="-30" r="10" fill="${wool}"/><circle cx="2" cy="-36" r="11" fill="${wool}"/><circle cx="16" cy="-28" r="10" fill="${wool}"/><ellipse cx="29" cy="-30" rx="9" ry="7" fill="#3a3436"/><ellipse cx="24" cy="-37" rx="4" ry="2.5" fill="#3a3436"/>`, flip);
  const goat = (x, y, s = 1, flip = false) => G(x, y, s, `<g fill="#7a5a44"><rect x="-18" y="-20" width="5" height="22"/><rect x="-8" y="-20" width="5" height="22"/><rect x="10" y="-20" width="5" height="22"/><rect x="18" y="-20" width="5" height="22"/><ellipse cx="2" cy="-30" rx="28" ry="14"/><path d="M22 -36 L36 -56 L46 -50 L34 -28Z"/><ellipse cx="44" cy="-56" rx="11" ry="7"/><path d="M42 -50 l2 12 l4 -11Z"/><path d="M-26 -34 l-8 -8 l4 12Z"/></g><path d="M40 -62 q-6 -14 -16 -14 M46 -62 q-2 -14 -10 -18" stroke="#3a2a20" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="48" cy="-58" r="1.8" fill="#1a1410"/><ellipse cx="-2" cy="-17" rx="7" ry="5" fill="#e8c9b0"/>`, flip);
  const hoopoe = (x, y, s = 1, flip = false) => G(x, y, s, `<path d="M-46 4 L-80 -6 L-76 14 L-46 12Z" fill="#2a2420"/><path d="M-70 -2 l8 14 M-60 0 l8 12" stroke="#f4f1ea" stroke-width="3"/><ellipse cx="-14" cy="6" rx="36" ry="16" fill="#d98a4e"/><g class="flap"><path d="M-30 2 Q-14 -66 30 -44 Q10 -20 6 4Z" fill="#2a2420"/><path d="M-16 -20 Q0 -40 20 -34 M-22 -6 Q-2 -26 14 -22" stroke="#f4f1ea" stroke-width="4" fill="none"/></g><circle cx="24" cy="-6" r="13" fill="#e09a5c"/><path d="M34 -8 L68 0 L34 0Z" fill="#3a2a20"/><circle cx="28" cy="-9" r="2.2" fill="#1a1410"/>${[-52, -34, -16, 2, 20].map((a) => `<g transform="rotate(${a} 22 -12)"><path d="M22 -12 L18 -44 L26 -44Z" fill="#e09a5c"/><circle cx="22" cy="-45" r="4" fill="#2a2420"/></g>`).join('')}`, flip);
  const dog = (x, y, s = 1, flip = false, c = '#c9a06a') => G(x, y, s, `<ellipse cx="-10" cy="-14" rx="40" ry="15" fill="${c}"/><path d="M-46 -16 q-22 -6 -20 12 q8 -8 20 -2Z" fill="${c}"/><rect x="18" y="-10" width="46" height="9" rx="4.5" fill="${c}"/><rect x="14" y="-3" width="44" height="8" rx="4" fill="#b98d58"/><circle cx="34" cy="-28" r="14" fill="${c}"/><path d="M24 -38 l-6 -14 l14 6Z M38 -40 l4 -14 l8 12Z" fill="#8a6a44"/><ellipse cx="46" cy="-23" rx="9" ry="6" fill="#b98d58"/><circle cx="53" cy="-25" r="2.5" fill="${P.ink}"/><path d="M32 -31 q4 3 8 0" stroke="${P.ink}" stroke-width="1.6" fill="none"/>`, flip);
  const tree = (x, y, s = 1, leaf = P.leaf2, fruit = '#d4472a', seed = 1) => { const r = L.rng(seed); let f = ''; if (fruit) for (let i = 0; i < 8; i++) f += `<circle cx="${Math.round((r() - 0.5) * 76)}" cy="${Math.round(-74 - r() * 50)}" r="5.5" fill="${fruit}"/>`; return G(x, y, s, `<path d="M-6 0 L-4 -60 L4 -60 L6 0Z" fill="${P.wood3}"/><circle cx="-22" cy="-84" r="28" fill="${leaf}"/><circle cx="22" cy="-84" r="28" fill="${leaf}"/><circle cx="0" cy="-108" r="30" fill="${leaf}"/><circle cx="0" cy="-76" r="26" fill="${leaf}"/>${f}`); };
  const burnt = (x, y, s = 1) => G(x, y, s, `<g stroke="#17131a" stroke-linecap="round" fill="none"><path d="M0 0 L0 -70" stroke-width="9"/><path d="M0 -50 L-30 -92 M0 -60 L28 -100 M0 -70 L-6 -118 M-18 -74 L-40 -78 M16 -82 L40 -80" stroke-width="5"/></g>`);
  const idol = (x, y, s = 1, c = ['#6d6672', '#8b8490', '#9a939f']) => G(x, y, s, `<rect x="-30" y="-16" width="60" height="16" fill="${c[0]}"/><path d="M-20 -16 L-16 -96 Q0 -110 16 -96 L20 -16Z" fill="${c[1]}"/><rect x="-14" y="-126" width="28" height="30" rx="6" fill="${c[2]}"/><rect x="-8" y="-116" width="5" height="3" fill="#4b4552"/><rect x="3" y="-116" width="5" height="3" fill="#4b4552"/>`);
  const temple = () => L.sky('room') + floor(400, '#3b2a22') + [70, 230, 570, 730].map((x) => R(x - 18, 60, 36, 350, '#5d4a40') + R(x - 28, 50, 56, 16, '#75604f') + R(x - 28, 400, 56, 14, '#75604f')).join('');
  const kaaba = (x, y, w, h, full = true) => {
    let s = R(x - w / 2, y - h, w, h, '#8f857c'); const rows = Math.max(1, Math.round(h / 22)), rh = h / rows;
    for (let i = 0; i < rows; i++) { const yy = y - (i + 1) * rh; s += `<line x1="${x - w / 2}" y1="${yy}" x2="${x + w / 2}" y2="${yy}" stroke="#6a6058" stroke-width="2"/>`; for (let j = (i % 2 ? 0.5 : 1); j < 6; j++) s += `<line x1="${x - w / 2 + j * (w / 6)}" y1="${yy}" x2="${x - w / 2 + j * (w / 6)}" y2="${yy + rh}" stroke="#6a6058" stroke-width="2"/>`; }
    if (full) s += R(x - w / 2 - 4, y - h - 6, w + 8, 8, '#6a6058') + R(x + w * 0.12, y - h * 0.5, w * 0.2, h * 0.5, '#2a221c');
    return s;
  };
  const rocks = (pts, fill = '#8f857c') => pts.map(([x, y, r = 16]) => E(x, y, r, r * 0.6, fill)).join('');
  const chest = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="bob"><rect x="-44" y="-34" width="88" height="34" rx="4" fill="${P.wood2}"/><path d="M-44 -34 Q0 -58 44 -34Z" fill="${P.wood1}"/><rect x="-44" y="-22" width="88" height="5" fill="${P.wood4}"/><rect x="-6" y="-30" width="12" height="14" rx="2" fill="${P.gold}"/></g></g>`;
  const well = (x, y, s = 1) => G(x, y, s, `<rect x="-58" y="-150" width="8" height="150" fill="${P.wood3}"/><rect x="50" y="-150" width="8" height="150" fill="${P.wood3}"/><rect x="-66" y="-156" width="132" height="10" rx="4" fill="${P.wood4}"/><line x1="0" y1="-146" x2="0" y2="-70" stroke="#d8c8a0" stroke-width="3"/><path d="M-14 -70 L14 -70 L10 -44 L-10 -44Z" fill="${P.wood2}"/><ellipse cx="0" cy="-4" rx="70" ry="18" fill="#7d7a80"/><rect x="-70" y="-40" width="140" height="36" fill="#9c999f"/><ellipse cx="0" cy="-40" rx="70" ry="18" fill="#bdbac0"/><ellipse cx="0" cy="-40" rx="54" ry="12" fill="${P.sea3}"/>`);
  const trough = (x, y, s = 1) => G(x, y, s, `<path d="M-80 -22 L80 -22 L70 0 L-70 0Z" fill="#9c999f"/><path d="M-76 -22 L76 -22 L72 -13 L-72 -13Z" fill="${P.sea1}"/>`);
  const throne = (x, y, s = 1) => G(x, y, s, `<rect x="-90" y="-20" width="180" height="20" fill="#8a6a2a"/><rect x="-70" y="-40" width="140" height="20" fill="#a9822f"/><rect x="-44" y="-170" width="88" height="130" rx="8" fill="${P.gold}"/><path d="M-44 -166 Q0 -214 44 -166Z" fill="#f0c868"/><rect x="-52" y="-100" width="104" height="60" rx="6" fill="${P.terra}"/><rect x="-62" y="-110" width="16" height="70" rx="5" fill="#a9822f"/><rect x="46" y="-110" width="16" height="70" rx="5" fill="#a9822f"/><circle cx="0" cy="-150" r="9" fill="${P.sea1}"/>`);
  const scroll = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-40" y="-9" width="80" height="18" rx="9" fill="#f1e2c0"/><circle cx="-40" cy="0" r="10" fill="#e3cf9f"/><circle cx="40" cy="0" r="10" fill="#e3cf9f"/><rect x="-5" y="-11" width="10" height="22" fill="${P.terra}"/></g>`;
  const tray = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="90" ry="20" fill="#b98d3a"/><ellipse cx="0" cy="-5" rx="80" ry="15" fill="${P.gold}"/>` + [[-44, -18, '#d4472a'], [-18, -24, '#f0a030'], [8, -20, '#7a3d8a'], [34, -22, '#d4472a'], [-30, -40, '#8fb548'], [-4, -44, '#f0c040'], [22, -42, '#f08a3c'], [-10, -62, '#d4472a']].map(([cx, cy, c]) => `<circle cx="${cx}" cy="${cy}" r="14" fill="${c}"/><path d="M${cx} ${cy - 13} q3 -7 8 -7" stroke="${P.leaf3}" stroke-width="2.5" fill="none"/>`).join(''));
  const niche = (x, y, w = 200, h = 300, fill = '#3b2a22') => `<path d="M${x - w / 2 - 14} ${y} v${-h + w / 2} a${w / 2 + 14} ${w / 2 + 14} 0 0 1 ${w + 28} 0 v${h - w / 2}Z" fill="${P.clay4}"/><path d="M${x - w / 2} ${y} v${-h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2}Z" fill="${fill}"/>`;
  const mat = (x, y, w = 200, c = '#2f6f8b') => `<path d="M${x - w / 2} ${y} L${x - w / 2 + 30} ${y - 46} L${x + w / 2 - 30} ${y - 46} L${x + w / 2} ${y}Z" fill="${c}"/><path d="M${x - w / 2 + 16} ${y - 8} L${x - w / 2 + 38} ${y - 40} L${x + w / 2 - 38} ${y - 40} L${x + w / 2 - 16} ${y - 8}Z" fill="none" stroke="${P.gold}" stroke-width="2.5"/>`;
  const hangLamp = (x, y, len = 70) => `<line x1="${x}" y1="${y - len}" x2="${x}" y2="${y}" stroke="${P.gold}" stroke-width="2"/>` + L.glow(x, y + 14, 80, '#ffcf6b', 0.5) + `<path d="M${x - 12} ${y} h24 l-4 22 h-16Z" fill="${P.gold}"/><ellipse cx="${x}" cy="${y + 12}" rx="6" ry="8" fill="#fff0b8"/>`;
  const pcol = (x, top, bottom) => R(x - 11, top, 22, bottom - top, P.wood3) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${x - 11} ${top + 14 + i * ((bottom - top) / 8)} l11 8 l11 -8" stroke="${P.wood4}" stroke-width="2.5" fill="none"/>`).join('');
  const fronds = (x0, x1, y, fill = P.leaf3) => { let s = ''; for (let x = x0; x < x1; x += 80) s += Pth(`M${x} ${y} q40 28 80 0Z`, fill); return s; };
  const openDoor = (x, y, w, h, kind = 'day') => { const c = { day: ['#86c5d8', '#f7e8c6'], dawn: ['#c96f6e', '#f6c98a'] }[kind], i = L.uid('od'), r = w / 2; return `<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><path d="M${x - r - 16} ${y} v${-h + r - 8} a${r + 16} ${r + 16} 0 0 1 ${w + 32} 0 v${h - r + 8}Z" fill="${P.clay4}"/><path d="M${x - r} ${y} v${-h + r} a${r} ${r} 0 0 1 ${w} 0 v${h - r}Z" fill="url(#${i})"/>`; };
  const smallDoor = (x, y, w, h) => `<path d="M${x - w / 2 - 6} ${y} v${-h + w / 2} a${w / 2 + 6} ${w / 2 + 6} 0 0 1 ${w + 12} 0 v${h - w / 2}Z" fill="${P.clay4}"/><path d="M${x - w / 2} ${y} v${-h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2}Z" fill="${P.wood3}"/><circle cx="${x + w * 0.22}" cy="${y - h * 0.4}" r="4" fill="${P.gold}"/>`;
  const coin = (x, y, gold = true) => E(x, y, 17, 7, gold ? '#b98d3a' : '#9aa0aa') + E(x, y - 3, 17, 7, gold ? P.gold : '#d9dce2');
  const bits = (pts) => pts.map(([x, y, r = 0]) => `<path transform="rotate(${r} ${x} ${y})" d="M${x - 20} ${y} q8 -14 22 -10 q14 2 16 10 q-18 6 -38 0Z" fill="#d9a55c"/><path transform="rotate(${r} ${x} ${y})" d="M${x - 14} ${y - 2} q8 -8 18 -6" stroke="#e9c07c" stroke-width="3" fill="none"/>`).join('');
  const palace = (x, y, w, h, wall = '#f1dfbd', cols = 5) => { let s = R(x - w / 2, y - h, w, h, wall) + R(x - w / 2 - 10, y - h - 14, w + 20, 16, '#b98d3a'); for (let i = 0; i < cols; i++) { const cx = x - w / 2 + (w / cols) * (i + 0.5); s += R(cx - 9, y - h + 8, 18, h - 8, '#fbf3df') + R(cx - 13, y - h + 2, 26, 8, '#d6ac7c'); } return s; };

  // ---------- 7. Ibrahim and the stars ----------
  const nightHills = () => L.peaks(360, '#141838', 3, 5, 70) + L.land(400, '#1b1838', 4, 20) + L.palm(120, 424, 120, 8, '#0d0f24', '#0d0f24') + L.palm(700, 432, 100, -8, '#0d0f24', '#0d0f24') + L.land(455, '#0f1230', 6, 12);
  S.str1 = () => L.sky('night') + L.stars(71, 36, 300) + L.glow(520, 130, 100, '#fff6d8', 0.7) + `<path class="tw" d="M520 92 L529 121 L558 130 L529 139 L520 168 L511 139 L482 130 L511 121Z" fill="#fff6d8"/>` + nightHills();
  S.str2 = () => L.sky('night') + L.stars(72, 44, 240) + L.moon(400, 240, 74, false) + nightHills();
  S.str3 = () => L.sky('dawn') + L.sun(400, 300, 84) + L.peaks(360, '#5a3f72', 3, 5, 70) + L.land(400, '#8a5a6a', 4, 20) + L.palm(120, 424, 120, 8, '#3a2444', '#3a2444') + L.palm(700, 432, 100, -8, '#3a2444', '#3a2444') + L.land(455, '#6a4458', 6, 12) + L.flock(300, 130, 5, 6, 120, 1.1);
  S.str4 = () => L.sky('dusk') + L.stars(74, 16, 170) + L.land(330, '#6b5178', 3, 30) + L.land(390, '#5a4470', 5, 22)
    + Pth('M330 500 Q420 440 380 404 Q350 376 430 352 L446 354 Q400 382 430 406 Q490 446 450 500Z', '#a98ab0', 'opacity=".55"') + L.palm(660, 400, 110, -8, '#2a1f44', '#2a1f44') + L.land(456, '#3a2a55', 9, 12);

  // ---------- 8. Ibrahim and the idols ----------
  S.idl1 = () => temple() + Pth('M330 0 L470 0 L560 500 L240 500Z', '#f3d9a0', 'opacity=".12"') + idol(150, 430, 1.2) + idol(290, 446, 1) + idol(520, 446, 1) + idol(650, 430, 1.2) + idol(400, 442, 2.1);
  S.idl2 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(200, 90, 1) + L.town(320, 81, 8, [P.clay1, P.clay2, '#eedcb8'], 0, 0, 800, 40, 80)
    + palace(400, 322, 220, 140, '#b9a48a', 4) + Pth('M378 322 v-50 a22 22 0 0 1 44 0 v50Z', '#2a1d18') + L.land(324, P.sand1, 3, 6)
    + Pth('M290 500 L380 324 L420 324 L510 500Z', '#f3e3bb') + L.steps(396, 480, 7, 3, -22, P.sand4, 1.4) + L.palm(110, 420, 140, 8) + L.palm(700, 426, 130, -8) + L.land(480, P.sand3, 9, 5);
  S.idl3 = () => temple() + Pth('M300 0 L500 0 L620 500 L180 500Z', '#f3d9a0', 'opacity=".16"') + idolBits(150, 452, 1.4) + idolBits(650, 458, 1.5) + idolBits(300, 476, 0.9) + idol(400, 472, 3);

  // ---------- 13. The House of God ----------
  const valley = (far = P.rock1, near = P.rock2) => L.peaks(300, far, 3, 4, 160) + L.peaks(350, near, 7, 5, 100) + L.land(384, P.sand2, 4, 10);
  S.kab1 = () => L.sky('day') + L.sun(650, 90, 36) + valley() + L.land(430, P.sand3, 6, 8) + kaaba(400, 436, 190, 22, false) + rocks([[200, 452], [240, 466, 12], [590, 456], [640, 470, 13], [140, 476, 10]]);
  S.kab2 = () => L.sky('dawn') + L.sun(160, 250, 44) + valley('#7a6a90', '#5a4a72') + L.land(430, '#c9a070', 6, 8) + kaaba(400, 440, 200, 110, false) + rocks([[210, 458], [250, 470, 12], [180, 474, 14], [590, 460], [630, 474, 13], [560, 478, 11]]);
  S.kab3 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(600, 90, 1) + valley() + L.land(430, P.sand3, 6, 8) + kaaba(400, 440, 210, 220, true) + L.flock(580, 150, 6, 6, 90, 1);
  S.kab4 = () => L.sky('noon') + L.sun(650, 80, 36) + L.peaks(280, P.rock1, 3, 5, 110) + L.land(300, P.sand1, 4, 8) + kaaba(400, 318, 76, 80, true)
    + L.land(330, P.sand2, 5, 8) + Pth('M0 420 Q220 350 372 322 L380 330 Q230 370 0 470Z', '#f3e3bb') + Pth('M800 420 Q580 350 428 322 L420 330 Q570 370 800 470Z', '#f3e3bb') + Pth('M330 500 Q380 400 394 330 L406 330 Q420 400 470 500Z', '#f3e3bb')
    + L.camel(130, 408, 0.6, P.rock3) + L.camel(210, 386, 0.5, P.rock4) + L.camel(280, 368, 0.42, P.rock3)
    + G(670, 408, 0.6, L.camel(0, 0, 1, P.rock3), true) + G(590, 386, 0.5, L.camel(0, 0, 1, P.rock4), true)
    + L.steps(398, 480, 6, 1, -22, P.sand4, 1.3) + L.land(486, P.sand3, 9, 4);

  // ---------- 21. Musa: the chest on the water ----------
  const bank = () => L.land(250, '#cfe0b0', 3, 12) + L.palm(100, 252, 110, 8) + L.palm(720, 254, 120, -8) + L.palm(650, 250, 80, 5);
  const reedsFront = () => L.grass(20, 500, 9, 130, 3, P.leaf3) + L.grass(690, 500, 9, 150, 5, P.leaf2) + L.grass(120, 500, 5, 80, 8, P.leaf1);
  S.mus1 = () => L.sky('day') + L.sun(120, 90, 36) + L.cloud(560, 80, 1.1) + L.land(300, '#cfe0b0', 3, 14) + L.palm(620, 302, 120, -8) + L.palm(690, 306, 90, 6)
    + L.house(170, 302, 160, 96, P.clay1, { win: true }) + L.sea(312, [P.sea1, P.sea2, P.sea3], 4, 120, 56) + reedsFront();
  S.mus2 = () => L.sky('day') + L.cloud(220, 80, 1.1) + bank() + L.sea(262, [P.sea1], 5, 130, 0) + chest(400, 344, 1.5) + L.sea(340, [P.sea2, P.sea3], 5, 120, 62) + reedsFront();
  S.mus3 = () => L.sky('day') + L.sun(660, 90, 36) + palace(330, 300, 460, 200, '#ead2aa', 6) + R(240, 300, 180, 12, '#d0bfa6') + R(220, 312, 220, 12, '#bfae94')
    + L.palm(680, 300, 150, -8) + L.palm(740, 304, 100, 6) + L.sea(322, [P.sea1], 4, 120, 0) + chest(600, 392, 1.1) + L.sea(388, [P.sea2, P.sea3], 5, 120, 56) + L.grass(20, 500, 8, 120, 3, P.leaf3);
  S.mus4 = () => L.sky('night') + L.stars(91, 60, 260) + L.moon(650, 90, 28) + L.town(330, 92, 7, ['#2a2a55', '#232349'], 0.15, 0, 800, 40, 70) + L.land(334, '#262148', 3, 6)
    + L.house(270, 432, 260, 150, '#3d396b', { win: true, lit: true, winAt: 0.75, doorAt: 0.35 }) + L.palm(620, 432, 160, -10, '#1a1838', '#1f3a36') + L.land(436, '#1b1838', 6, 6);

  // ---------- 22. Musa at the water of Madyan ----------
  S.mad1 = () => L.sky('noon') + L.sun(140, 90, 40) + L.land(300, '#e6cf9f', 3, 26) + L.town(306, 101, 4, [P.clay1, P.clay2], 0, 560, 760, 24, 44) + L.palm(540, 306, 60, 4) + L.palm(774, 308, 50, -4)
    + L.land(350, P.sand2, 6, 20) + L.land(420, P.sand3, 9, 12) + L.steps(100, 472, 10, 46, -12, P.sand4, 1.3) + L.shrub(690, 446, 1.2, 3);
  S.mad2 = () => L.sky('day') + L.sun(660, 90, 36) + L.land(290, '#e6cf9f', 3, 20) + L.land(350, P.sand2, 6, 12)
    + sheep(690, 372, 0.7) + sheep(736, 384, 0.7, true) + sheep(650, 390, 0.65)
    + well(360, 414, 1) + trough(520, 430, 1) + sheep(200, 420, 1) + sheep(250, 448, 0.95, false, '#e6e0d2') + sheep(130, 450, 0.9) + sheep(470, 462, 1, false, '#ece7dc') + sheep(590, 464, 1, true) + L.land(476, P.sand3, 9, 5);
  S.mad3 = () => L.sky('day') + L.sun(660, 80, 34) + L.land(300, '#e6cf9f', 3, 20) + L.land(360, P.sand2, 6, 12) + E(300, 436, 190, 26, '#a9773f', 'opacity=".45"')
    + tree(300, 430, 2.5, '#3d8262', null) + trough(590, 440, 1) + sheep(520, 462, 1) + sheep(650, 466, 1, true) + sheep(720, 450, 0.85, true, '#e6e0d2') + L.land(478, P.sand3, 9, 5);
  S.mad4 = () => L.sky('dawn') + L.sun(620, 240, 44) + L.land(300, '#b98a7a', 3, 20) + L.house(250, 424, 320, 170, '#e3c29a', { win: true, winAt: 0.8, doorAt: 0.4 }) + L.palm(650, 424, 170, -10) + L.palm(190, 426, 120, 8)
    + [70, 100, 130, 160, 190].map((x) => R(x, 400, 5, 40, P.wood3)).join('') + R(62, 410, 140, 5, P.wood2) + R(62, 426, 140, 5, P.wood2) + sheep(110, 452, 0.8) + sheep(160, 458, 0.7, true) + L.land(440, P.sand2, 6, 6);

  // ---------- 25. Musa: a road through the sea ----------
  S.bhr1 = () => L.sky('night') + L.stars(111, 70, 260) + L.moon(140, 90, 30) + L.town(300, 112, 9, ['#2a2a55', '#232349', '#30305e'], 0.3, 0, 800, 30, 60) + L.land(304, '#262148', 3, 8)
    + L.land(360, '#2e2a52', 5, 24) + L.land(430, '#1b1838', 8, 14) + L.steps(100, 482, 13, 46, -9, '#6a66a0', 1.3) + L.steps(150, 446, 11, 44, -7, '#6a66a0', 1);
  S.bhr2 = () => L.sky('dawn') + L.sun(400, 190, 56) + L.land(250, '#8a5a6a', 3, 20) + ridgeArmy(262, 5, 24, 0.9) + L.land(266, '#a0685a', 4, 10) + L.dust(250, 284, 1.3, '#e9c3a0', 0.5) + L.dust(560, 290, 1.4, '#e9c3a0', 0.5)
    + L.land(330, '#c99560', 6, 10) + L.steps(300, 396, 6, 30, -8, '#8a563f', 1.2) + L.steps(430, 400, 5, 28, -8, '#8a563f', 1.1) + L.sea(412, [P.sea1, P.sea2, P.sea3], 6, 100, 30);
  S.bhr3 = () => L.sky('day') + L.sun(400, 110, 44) + R(0, 300, 800, 200, P.sea3)
    + Pth('M240 500 L384 300 L416 300 L560 500Z', '#e9d3a0') + Pth('M330 500 L392 300 L408 300 L470 500Z', '#f3e3bb', 'opacity=".6"')
    + Pth('M0 500 L0 130 Q130 96 230 170 Q320 236 384 300 L240 500Z', P.sea1) + Pth('M240 500 L384 300 Q340 268 300 250 L130 500Z', P.sea3, 'opacity=".55"')
    + Pth('M800 500 L800 130 Q670 96 570 170 Q480 236 416 300 L560 500Z', P.sea1) + Pth('M560 500 L416 300 Q460 268 500 250 L670 500Z', P.sea3, 'opacity=".55"')
    + `<path d="M0 130 Q130 96 230 170 Q320 236 384 300 M800 130 Q670 96 570 170 Q480 236 416 300" stroke="#e8f6f8" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + [[90, 250], [150, 340], [60, 410], [710, 250], [650, 340], [740, 410]].map(([x, y], i) => `<path class="ripple" style="animation-delay:${i * 0.4}s" d="M${x - 24} ${y} q12 -8 24 0 q12 8 24 0" stroke="#d8f0f4" stroke-width="2.5" fill="none"/>`).join('')
    + L.steps(398, 484, 5, 1, -30, P.sand4, 1.3);
  S.bhr4 = () => L.sky('day') + L.sun(650, 90, 38) + L.cloud(200, 90, 1.1) + L.sea(230, [P.sea1, P.sea2], 5, 110, 40) + L.land(330, P.sand1, 4, 14) + L.land(400, P.sand2, 7, 10)
    + L.steps(280, 472, 8, 34, -14, P.sand4, 1.3) + L.steps(400, 482, 7, 32, -13, P.sand4, 1.1) + L.palm(710, 404, 150, -10) + L.flock(400, 130, 7, 7, 120, 1.1);

  // ---------- 30. Sulayman and the hoopoe ----------
  const sulPalace = (x, y, s = 1) => G(x, y, s, L.house(-150, 0, 110, 90, P.clay1, { dome: true, domeFill: P.gold, win: true }) + L.house(-50, 0, 140, 140, '#f1dfbd', { dome: true, domeFill: P.gold, win: true, winAt: 0.25 }) + L.house(80, 0, 100, 80, P.clay1, { dome: true, domeFill: P.gold, win: true }));
  S.hud1 = () => L.sky('day') + L.sun(120, 90, 36) + L.cloud(600, 80, 1) + L.land(330, '#a9c79a', 3, 30) + sulPalace(580, 332, 0.9) + L.land(396, P.leaf1, 6, 16)
    + R(110, 372, 480, 8, P.wood3) + R(130, 372, 8, 110, P.wood4) + R(562, 372, 8, 110, P.wood4)
    + L.dove(160, 354, 1) + L.dove(232, 354, 1, '#dfe3e7') + L.dove(304, 354, 1, '#c9b08a') + L.dove(452, 354, 1, '#dfe3e7', true) + L.dove(530, 354, 1, '#eef0f2', true)
    + L.land(468, P.leaf2, 9, 8) + L.flock(300, 150, 11, 7, 130, 1.2);
  S.hud2 = () => L.sky('day') + L.cloud(160, 110, 1.1) + L.cloud(640, 70, 0.9) + L.peaks(390, P.rock1, 4, 5, 70) + L.land(420, '#d8c39a', 3, 20) + L.land(460, P.sand2, 6, 12) + hoopoe(400, 240, 2.3);
  S.hud3 = () => L.sky('noon') + L.sun(400, 104, 64, '#ffd24a') + L.land(330, '#d8c39a', 3, 16) + palace(400, 340, 420, 150, '#f1dfbd', 6) + L.palm(110, 344, 160, 10) + L.palm(700, 344, 160, -10)
    + L.land(352, P.sand2, 5, 8) + throne(400, 452, 1.15) + L.land(476, P.sand3, 8, 5);
  S.hud4 = () => L.sky('day') + L.cloud(620, 90, 1.1) + L.land(370, '#a9c79a', 3, 30) + sulPalace(180, 372, 0.7) + L.land(430, P.leaf1, 6, 16) + L.land(474, P.leaf2, 9, 8) + scroll(398, 292, 1, -8) + hoopoe(430, 220, 2);

  // ---------- 34. Maryam and the fruit of the mihrab ----------
  S.mry1 = () => L.sky('day') + L.sun(120, 90, 36) + L.cloud(580, 80, 1) + L.peaks(330, P.rock1, 5, 5, 60) + L.land(352, '#cdb98f', 3, 14)
    + palace(400, 352, 300, 190, '#ead2aa', 4) + Pth('M372 352 v-70 a28 28 0 0 1 56 0 v70Z', '#3b2a22') + R(230, 352, 340, 12, '#d0bfa6') + R(210, 364, 380, 12, '#bfae94')
    + L.land(380, P.sand2, 5, 8) + L.palm(100, 410, 140, 8) + L.palm(710, 414, 130, -8) + L.land(456, P.sand3, 8, 8);
  const mihrab = () => room('#5a4636', '#3b2a22') + niche(400, 384, 230, 330, '#2c1f1a') + Pth('M226 60 Q262 200 240 384 L196 384 L196 60Z', '#7a3d4a') + Pth('M574 60 Q538 200 560 384 L604 384 L604 60Z', '#7a3d4a') + hangLamp(400, 150, 80);
  S.mry2 = () => mihrab() + mat(400, 474, 280, '#2f6f8b');
  S.mry3 = () => mihrab() + Pth('M360 60 L440 60 L520 384 L280 384Z', '#fff3c4', 'opacity=".12"') + mat(400, 474, 280, '#2f6f8b') + R(330, 410, 140, 10, P.wood2, 'rx="4"') + R(344, 420, 8, 26, P.wood3) + R(448, 420, 8, 26, P.wood3) + tray(400, 408, 1);

  // ---------- 37. The Companions of the Cave ----------
  S.khf1 = () => L.sky('day') + L.sun(660, 90, 36) + L.town(320, 131, 9, [P.clay1, P.clay2, '#eedcb8'], 0, 0, 800, 40, 80) + palace(400, 324, 200, 130, '#b9a48a', 4) + Pth('M374 324 v-56 a26 26 0 0 1 52 0 v56Z', '#2a1d18')
    + L.land(326, P.sand1, 3, 6) + idol(250, 420, 1.4) + idol(550, 420, 1.4) + L.land(424, P.sand2, 5, 8) + L.land(472, P.sand3, 8, 6);
  S.khf2 = () => L.sky('day') + L.cloud(150, 90, 1) + L.peaks(380, P.rock1, 5, 5, 90) + Pth('M120 500 L300 180 L380 110 L470 150 L560 260 L700 500Z', P.rock2) + Pth('M380 110 L470 150 L560 260 L460 230 L400 180Z', P.rock1)
    + E(420, 206, 34, 26, '#1a1420') + Pth('M388 208 q32 -40 66 0Z', '#1a1420')
    + `<path d="M250 500 Q330 430 300 380 Q280 340 360 300 Q410 270 404 232" stroke="#e6d6c0" stroke-width="5" fill="none" stroke-dasharray="3 12" stroke-linecap="round" opacity=".8"/>`
    + L.land(472, P.rock3, 6, 10) + L.shrub(640, 462, 1.2, 3, '#2a1f38') + L.shrub(130, 470, 1, 5, '#2a1f38');
  S.khf3 = () => L.sky('day') + L.sun(470, 170, 40) + L.cloud(330, 150, 0.8) + L.land(340, '#b9c79a', 6, 20) + L.land(400, '#8fa878', 3, 10)
    + Pth('M0 0 H800 V500 H0Z M400 80 C560 70 660 190 640 330 C630 410 540 440 400 440 C260 440 170 410 160 330 C140 190 240 70 400 80Z', '#17131f', 'fill-rule="evenodd"')
    + Pth('M0 0 H800 V500 H0Z M400 50 C590 40 700 180 680 340 C668 440 560 470 400 470 C240 470 132 440 120 340 C100 180 210 40 400 50Z', '#231d2e', 'fill-rule="evenodd"')
    + Pth('M330 96 L520 84 L700 500 L470 500Z', '#fff3c4', 'opacity=".08"') + dog(390, 452, 1.7);
  S.khf4 = () => L.sky('dawn') + L.sun(560, 250, 50) + L.peaks(330, '#5a3f72', 2, 4, 80) + Pth('M0 500 L0 240 L120 150 L230 220 L300 330 L340 500Z', '#4a3a66') + Pth('M120 150 L230 220 L300 330 L220 300 L150 230Z', '#5a4a78') + E(150, 262, 28, 22, '#1a1420')
    + L.town(352, 141, 6, ['#c79a80', '#b98a7a', '#d6ac8c'], 0, 390, 800, 36, 70) + L.land(356, '#c99560', 3, 8) + L.land(424, '#b07e48', 6, 10) + L.flock(480, 140, 9, 7, 120, 1.1);

  // ---------- 38. The owners of the garden ----------
  const rowX = [[80, 200, 320, 440, 560, 680], [140, 290, 440, 590, 730]];
  S.bgh1 = () => L.sky('day') + L.sun(120, 90, 36) + L.cloud(580, 80, 1.1) + L.land(300, '#a9c79a', 3, 20) + rowX[0].map((x) => tree(x, 336, 0.9, P.leaf3, '#f08a3c', x)).join('') + L.land(346, P.leaf1, 5, 10)
    + rowX[1].map((x) => tree(x, 440, 1.45, P.leaf2, '#d4472a', x + 1)).join('') + L.land(448, P.leaf2, 8, 8) + L.flock(420, 110, 3, 5, 100, 1);
  S.bgh2 = () => L.sky('night') + L.stars(151, 30, 160) + L.land(300, '#1a2a2a', 3, 20) + rowX[0].map((x) => tree(x, 336, 0.9, '#16302a', null)).join('') + L.land(346, '#14262a', 5, 10)
    + rowX[1].map((x) => tree(x, 440, 1.45, '#1c3a32', null)).join('') + L.land(448, '#102024', 8, 8)
    + L.cloud(400, 150, 2.8, '#0a0810', 0.92) + L.cloud(180, 200, 1.9, '#141018', 0.88) + L.cloud(640, 210, 2, '#141018', 0.88);
  S.bgh3 = () => L.sky('storm') + L.land(300, '#4a4d55', 3, 20) + rowX[0].map((x) => burnt(x, 336, 0.9)).join('') + L.land(346, '#3a3c44', 5, 10) + rowX[1].map((x) => burnt(x, 440, 1.45)).join('') + L.land(448, '#2a2c33', 8, 8)
    + [[180, 250], [460, 230], [640, 260]].map(([x, y], i) => `<path class="drift" style="animation-delay:${i}s" d="M${x} ${y} q-16 -30 4 -56 q18 -26 -2 -54" stroke="#b9b6bc" stroke-width="7" fill="none" opacity=".4" stroke-linecap="round"/>`).join('');

  // ---------- 58. Greeting the children ----------
  S.slm1 = () => L.sky('day') + L.sun(120, 90, 36) + L.cloud(580, 80, 1.1) + L.town(300, 161, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 34, 70) + L.palm(620, 302, 110, -6) + L.palm(180, 302, 90, 6)
    + L.land(306, P.sand1, 3, 6) + Pth('M240 500 L360 312 L440 312 L560 500Z', '#f3e3bb') + toys(400, 452) + L.land(490, P.sand3, 9, 3);
  S.slm2 = () => L.sky('day') + L.cloud(600, 80, 1) + L.land(280, '#e6cf9f', 3, 20) + L.palm(110, 336, 150, 10) + L.land(344, P.sand2, 6, 10)
    + mat(570, 452, 320, P.terra) + L.bowl(520, 428, 0.9, P.clay3, false) + L.loaf(610, 422, 0.8) + L.loaf(650, 436, 0.7)
    + goat(240, 446, 1.5) + L.bowl(340, 462, 0.8, P.clay2, false) + E(340, 444.5, 29, 5, '#fbf9f4') + L.land(482, P.sand3, 9, 4);
  S.slm3 = () => L.sky('dawn') + L.sun(400, 290, 50) + L.town(400, 42, 4, ['#b98a7a', '#c79a80'], 0, 250, 550, 60, 110) + lane('#caa07c', '#b98d6c', '#e0c49a') + laneDoors(false) + toys(400, 470) + L.flock(400, 150, 12, 7, 120, 1.1);

  // ---------- 60. A father's kiss ----------
  S.bos1 = () => L.sky('day') + L.sun(660, 100, 40) + L.cloud(170, 110, 1.1) + L.land(430, '#e6cf9f', 3, 16) + L.palm(400, 500, 320, 0) + L.nest(404, 206, 1.7) + L.dove(380, 176, 1.3) + L.dove(520, 128, 1.1, '#dfe3e7', true) + L.land(476, P.sand2, 6, 8);
  S.bos2 = () => L.sky('day') + L.sun(120, 90, 36) + L.town(330, 22, 7, [P.clay1, P.clay2], 0, 0, 800, 40, 70) + L.land(332, P.sand1, 3, 6)
    + L.house(250, 430, 300, 170, '#ead2aa', { win: true, winAt: 0.8, doorAt: 0.4 }) + L.palm(620, 430, 170, -10) + L.land(432, P.sand2, 6, 6)
    + L.dove(130, 456, 0.9) + L.dove(196, 462, 0.6, '#dfe3e7', true) + L.dove(166, 478, 0.45, '#f4f1ea') + L.flock(400, 120, 8, 6, 140, 1);

  // ---------- 63. Firewood from the bare land ----------
  const bare = () => L.sky('noon') + L.sun(650, 90, 40) + L.land(300, '#e9d6ad', 3, 10) + L.land(350, '#dcc391', 5, 8) + L.land(410, '#cdb07a', 8, 6)
    + `<path d="M90 446 l40 14 l30 -10 l50 16 M430 436 l36 18 l44 -8 M610 466 l30 -12 l40 10 l34 -14 M250 484 l40 -10 l30 12" stroke="#a98a55" stroke-width="2.5" fill="none"/>`;
  S.qra1 = () => bare() + L.camel(130, 360, 0.5, '#8a6a4a', true) + L.camel(196, 362, 0.5, '#7a5a3a', true) + L.camel(262, 360, 0.5, '#8a6a4a', true);
  S.qra2 = () => bare() + woodPile(400, 446, 1.9) + L.sticks(130, 468, 1.1, false) + L.sticks(680, 472, 1, false);

  // ---------- 68. The ring given in ruku ----------
  S.rng1 = () => R(0, 0, 800, 500, '#e7d2ab') + floor(392, '#cdb07a') + R(0, 0, 800, 64, P.wood3) + fronds(0, 800, 64) + niche(400, 392, 130, 210, '#b98d5c')
    + pcol(110, 64, 400) + pcol(280, 64, 400) + pcol(520, 64, 400) + pcol(690, 64, 400) + mat(210, 476, 240, P.terra) + mat(590, 476, 240, '#2f6f8b');
  S.rng2 = () => R(0, 0, 800, 500, '#3b2a22') + L.glow(400, 260, 320, '#f6e7c4', 0.16) + E(400, 440, 300, 54, '#7a3d4a') + E(400, 436, 250, 40, '#8a4a58')
    + `<ellipse cx="400" cy="296" rx="108" ry="118" fill="none" stroke="#aeb3bd" stroke-width="32"/><ellipse cx="400" cy="296" rx="108" ry="118" fill="none" stroke="#e6e9ee" stroke-width="10" stroke-dasharray="150 600" transform="rotate(-50 400 296)"/>`
    + E(400, 178, 66, 36, '#8f949e') + E(400, 172, 58, 30, '#d9dce2') + E(400, 172, 40, 19, '#c2c6ce')
    + [[300, 150], [520, 210], [340, 380]].map(([x, y], i) => `<path class="tw" style="animation-delay:${i * 0.7}s" d="M${x} ${y - 12} L${x + 3} ${y - 3} L${x + 12} ${y} L${x + 3} ${y + 3} L${x} ${y + 12} L${x - 3} ${y + 3} L${x - 12} ${y} L${x - 3} ${y - 3}Z" fill="#fff"/>`).join('');
  S.rng3 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(200, 90, 1) + L.land(300, '#e6cf9f', 3, 16) + R(140, 236, 520, 180, '#e3c9a0') + R(130, 222, 540, 16, P.wood3) + fronds(130, 670, 238)
    + pcol(230, 250, 416) + pcol(570, 250, 416) + Pth('M364 416 v-90 a36 36 0 0 1 72 0 v90Z', '#3b2a22') + L.palm(70, 416, 200, 10) + L.palm(740, 416, 180, -10)
    + L.land(418, P.sand2, 6, 6) + L.steps(398, 486, 5, 1, -14, P.sand4, 1.2) + L.land(492, P.sand3, 9, 3);

  // ---------- 75. The load of date stones ----------
  const pits = (x0, x1, y0, y1, seed, count = 40, s = 1) => { const r = L.rng(seed); let o = ''; for (let i = 0; i < count; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); o += `<ellipse cx="${Math.round(x)}" cy="${Math.round(y)}" rx="${7 * s}" ry="${3.2 * s}" fill="${r() > 0.5 ? '#6a4226' : '#7d5230'}" transform="rotate(${Math.round(r() * 180)} ${Math.round(x)} ${Math.round(y)})"/>`; } return o; };
  S.nwa1 = () => L.sky('day') + L.sun(120, 90, 36) + L.cloud(580, 80, 1) + L.land(300, '#e6cf9f', 3, 24) + L.palm(690, 314, 90, -6) + L.land(360, P.sand2, 6, 14)
    + L.camel(330, 446, 1.7, P.rock3, true) + L.sack(300, 360, 0.75) + L.sack(360, 364, 0.7, '#a88a5c') + L.sack(570, 462, 1) + pits(620, 720, 452, 474, 5, 14) + L.land(484, P.sand3, 9, 4);
  S.nwa2 = () => L.sky('day') + L.land(240, '#e6cf9f', 3, 16) + L.land(320, P.sand2, 6, 10) + L.land(390, P.sand3, 8, 6) + L.sack(230, 452, 2.1) + pits(330, 720, 420, 482, 9, 46, 1.5)
    + `<g transform="rotate(24 640 300)"><rect x="634" y="200" width="12" height="190" rx="5" fill="${P.wood2}"/><path d="M612 380 h56 l-6 62 q-22 14 -44 0Z" fill="#7d7a80"/></g>`;
  S.nwa3 = () => L.sky('day') + L.sun(650, 90, 38) + L.cloud(200, 90, 1) + L.land(284, '#cfe0b0', 3, 12) + [50, 130, 210, 290, 370, 450, 530, 610, 690, 770].map((x, i) => L.palm(x, 292, 54, i % 2 ? 3 : -3)).join('')
    + L.land(300, P.leaf1, 4, 8) + [40, 150, 260, 370, 480, 590, 700].map((x, i) => L.palm(x, 356, 92, i % 2 ? -5 : 5)).join('') + L.land(364, '#a9c79a', 6, 8)
    + Pth('M360 500 Q390 430 396 366 L410 366 Q420 430 460 500Z', P.sea1) + [110, 300, 540, 730].map((x, i) => L.palm(x, 456, 170, i % 2 ? -8 : 8)).join('') + L.land(470, P.leaf2, 9, 6) + L.flock(400, 120, 7, 6, 130, 1);

  // ---------- 78. "The neighbour first" ----------
  S.jar1 = () => room('#3f2c22', '#2a1d18') + windowArch(610, 250, 'night') + L.lamp(120, 386, 1.2) + mat(390, 474, 320, '#2f6f8b');
  const street = (cols, sideCols, lit) => L.town(330, 182, 8, cols, lit ? 0.5 : 0, 0, 800, 40, 80) + L.house(60, 444, 190, 110, sideCols[0], { win: true, lit: false, winAt: 0.7 }) + L.house(560, 444, 200, 124, sideCols[0], { win: true, lit, winAt: 0.3 })
    + L.house(290, 444, 220, 156, sideCols[1], { win: true, lit, winAt: 0.72, doorAt: 0.3 });
  S.jar2 = () => L.sky('night') + L.stars(181, 80, 280) + L.moon(660, 80, 26) + street(['#2a2a55', '#232349', '#30305e'], ['#2a2853', '#34315f'], true) + L.land(446, '#1b1838', 6, 6);
  S.jar3 = () => L.sky('dawn') + L.sun(400, 296, 56) + street(['#b98a7a', '#a87a70', '#c79a80'], ['#d6ac8c', '#e3c29a'], false) + L.land(446, P.sand2, 6, 6) + L.flock(400, 130, 9, 8, 150, 1.2);

  // ---------- 86. The poor men's meal ----------
  const road = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(220, 90, 1) + L.land(290, '#e6cf9f', 3, 22) + L.palm(110, 336, 150, 10) + L.palm(700, 326, 110, -8) + L.land(350, P.sand2, 6, 12) + Pth('M0 424 Q400 384 800 424 L800 500 L0 500Z', '#f0dcb0');
  S.sfr1 = () => road() + Pth('M270 476 L310 414 L490 414 L530 476Z', '#5a4a6a') + Pth('M286 470 L318 422 L482 422 L514 470Z', 'none', 'stroke="#8a7a9a" stroke-width="2.5"') + bits([[350, 446, -8], [400, 436, 6], [446, 450, 14], [384, 462, -4], [452, 432, -12]]);
  S.sfr2 = () => L.sky('day') + L.land(230, '#e6cf9f', 3, 18) + L.palm(90, 300, 150, 10) + L.land(300, P.sand2, 6, 10) + Pth('M0 360 Q400 330 800 360 L800 500 L0 500Z', '#f0dcb0')
    + Pth('M150 490 L240 370 L560 370 L650 490Z', '#5a4a6a') + Pth('M180 480 L254 384 L546 384 L620 480Z', 'none', 'stroke="#8a7a9a" stroke-width="3"')
    + G(0, 0, 1, bits([[300, 430, -8], [380, 414, 6], [460, 436, 14], [350, 460, -4], [470, 402, -12], [410, 452, 10], [320, 404, 18]])) + L.jug(590, 430, 0.9);
  S.sfr3 = () => L.sky('day') + L.sun(120, 90, 36) + L.town(330, 22, 7, [P.clay1, P.clay2], 0, 0, 800, 40, 70) + L.land(332, P.sand1, 3, 6)
    + L.house(280, 432, 300, 176, '#ead2aa', { win: true, winAt: 0.8, doorAt: 0.4, doorFill: '#f6c98a' }) + L.palm(650, 432, 170, -10) + L.land(434, P.sand2, 6, 6) + L.steps(110, 486, 8, 36, -6, P.sand4, 1.3) + L.steps(150, 468, 6, 36, -6, P.sand4, 1.1);

  // ---------- 92. The ewer and the three phrases ----------
  const brass = '#b98d3a';
  const washRoom = () => room() + windowArch(640, 250, 'day') + Pth('M596 250 L684 250 L600 500 L420 500Z', '#f6e7c4', 'opacity=".12"') + mat(330, 482, 360, '#6a2f4e') + L.bowl(330, 452, 1.5, brass, true);
  S.kuz1 = () => washRoom() + L.jug(170, 470, 1.5, brass);
  S.kuz2 = () => washRoom() + E(160, 478, 96, 12, P.sea1, 'opacity=".7"') + `<path class="ripple" d="M110 478 q20 -6 40 0 q20 6 40 0" stroke="#d8f0f4" stroke-width="2" fill="none"/>` + `<g transform="translate(210 468) rotate(-82)">${L.jug(0, 0, 1.5, brass)}</g>`;
  S.kuz3 = () => room('#5a3f2e', '#3b2a22') + openDoor(400, 384, 180, 290, 'day') + Pth('M310 384 L490 384 L610 500 L190 500Z', '#f6e7c4', 'opacity=".22"') + L.flock(400, 230, 5, 4, 40, 0.8) + L.jug(150, 470, 1.3, brass) + L.lamp(660, 440, 1);

  // ---------- 96. Bread on a rainy night ----------
  S.nan1 = () => L.sky('storm') + L.town(400, 42, 4, ['#1a1c2e', '#20222e'], 0.2, 250, 550, 60, 110) + lane('#262a38', '#20242f', '#30343f') + laneDoors(false)
    + E(400, 470, 110, 12, '#4a5a6a', 'opacity=".6"') + [[300, 446], [364, 466], [430, 448], [498, 474], [256, 482], [540, 444]].map(([x, y]) => L.loaf(x, y, 0.7)).join('') + L.sack(650, 478, 1.1, '#a39a86') + L.rain(8, 110);
  S.nan2 = () => L.sky('storm') + L.land(380, '#30343f', 3, 6) + R(140, 190, 14, 220, P.wood4) + R(646, 190, 14, 220, P.wood4) + R(393, 150, 14, 260, P.wood4)
    + Pth('M90 196 L400 124 L710 196 L710 214 L400 146 L90 214Z', P.wood3) + Pth('M90 196 L400 124 L710 196 L400 112Z', '#3a4a3a')
    + mat(250, 446, 190, '#4a3a5a') + mat(550, 446, 190, '#3a4a5a') + mat(400, 486, 190, '#5a4a3a') + L.loaf(340, 440, 0.6) + L.loaf(640, 440, 0.6) + L.loaf(486, 480, 0.6) + L.loaf(512, 472, 0.5) + L.rain(9, 90);

  // ---------- 100. Everyone at one table ----------
  S.sfa1 = () => L.sky('day') + L.sun(660, 90, 36) + L.peaks(300, P.rock1, 3, 5, 70) + L.land(320, '#e6cf9f', 3, 20) + L.tent(200, 404, 1.6) + L.tent(610, 394, 1.3, '#e9dcc0', '#2f6f8b')
    + L.camel(380, 384, 0.8, P.rock3, true) + L.camel(470, 388, 0.7, P.rock4, true) + L.land(414, P.sand2, 6, 10) + stones(400, 466) + L.pot(400, 458, 0.9) + L.land(488, P.sand3, 9, 3);
  S.sfa2 = () => L.sky('day') + L.land(200, '#e6cf9f', 3, 16) + L.tent(130, 256, 1.2) + L.tent(690, 250, 1.1, '#e9dcc0', '#2f6f8b') + L.land(264, P.sand2, 5, 8)
    + Pth('M60 486 L210 300 L590 300 L740 486Z', '#efe2c4') + Pth('M96 474 L226 314 L574 314 L704 474Z', 'none', `stroke="${P.terra}" stroke-width="3"`)
    + [250, 325, 400, 475, 550].map((x) => L.bowl(x, 330, 0.42, P.clay3)).join('') + [290, 400, 510].map((x) => L.loaf(x, 362, 0.6)).join('')
    + tray(400, 410, 0.7) + [240, 560].map((x) => L.loaf(x, 412, 0.8)).join('')
    + [150, 275, 400, 525, 650].map((x) => L.bowl(x, 468, 0.78, P.clay3)).join('') + [212, 337, 462, 588].map((x) => L.loaf(x, 452, 0.7)).join('');
  S.sfa3 = () => L.sky('night') + L.stars(201, 70, 260) + L.moon(140, 90, 28) + L.land(320, '#262148', 3, 20) + L.tent(250, 414, 1.7, '#3d396b', '#6a2f4e') + L.tent(610, 404, 1.3, '#34315f', '#2f6f8b')
    + L.land(424, '#1b1838', 6, 8) + L.lamp(420, 462, 1.2) + L.camel(700, 440, 0.7, '#14122a', true);

  // ---------- 111. The big door ----------
  const front = () => L.sky('day') + L.sun(120, 80, 34) + R(0, 150, 800, 284, '#e7cfa6') + R(0, 138, 800, 16, P.clay3) + R(0, 434, 800, 66, '#d9c08f');
  S.dar1 = () => front() + L.door(330, 434, 190, 290) + smallDoor(650, 434, 64, 120) + L.palm(60, 434, 230, 8) + L.palm(760, 434, 150, -6) + L.steps(330, 486, 4, 2, -12, P.sand4, 1.2);
  S.dar2 = () => R(0, 0, 800, 500, '#4a3226') + R(0, 330, 800, 170, '#6a4226') + R(0, 322, 800, 12, P.wood4) + L.lamp(110, 330, 1.3)
    + Pth('M230 440 L262 150 L560 158 L590 448Z', '#f6ecd2') + R(250, 132, 322, 26, '#e3cf9f', 'rx="13"')
    + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${286 - i * 3}" y1="${196 + i * 30}" x2="${(i === 7 ? 420 : 540) + i * 3}" y2="${199 + i * 30}" stroke="#8a7a5a" stroke-width="4" stroke-linecap="round" opacity=".75"/>`).join('')
    + E(660, 420, 30, 12, '#2c2a33') + R(634, 384, 52, 38, '#2c2a33', 'rx="8"') + `<line x1="668" y1="388" x2="730" y2="300" stroke="${P.wood1}" stroke-width="5" stroke-linecap="round"/>`;
  S.dar3 = () => R(0, 0, 800, 500, '#4a3226') + R(0, 330, 800, 170, '#6a4226') + R(0, 322, 800, 12, P.wood4) + E(400, 440, 300, 50, '#7a3d4a') + L.sack(280, 446, 1.5, '#8a5a34')
    + [[430, 440, 1], [470, 448, 0], [510, 436, 1], [550, 452, 0], [590, 440, 1], [470, 420, 1], [520, 414, 0], [400, 462, 0], [620, 462, 1], [560, 426, 1]].map(([x, y, g]) => coin(x, y, !!g)).join('')
    + [0, 1, 2, 3].map((i) => coin(380, 430 - i * 7, true)).join('') + [0, 1, 2].map((i) => coin(650, 440 - i * 7, false)).join('');
  S.dar4 = () => R(0, 0, 800, 500, '#5a3f2e') + floor(400, '#3b2a22') + openDoor(400, 400, 300, 360, 'day') + Pth('M250 400 L550 400 L700 500 L100 500Z', '#f6e7c4', 'opacity=".25"')
    + L.flock(400, 200, 7, 5, 70, 0.9) + `<circle cx="470" cy="150" r="26" fill="#ffe08a" opacity=".9"/>`;

  // ---------- extra scenes for the lengthened stories ----------
  // 78: the plain of Arafat at the end of the day
  S.jar4 = () => L.sky('dusk') + L.sun(400, 250, 50, '#ffc98a') + L.peaks(330, '#5a3f72', 2, 4, 70) + Pth('M240 392 Q400 240 560 392Z', '#6b5178') + Pth('M400 262 Q470 320 560 392 L470 392Z', '#7a6088')
    + L.land(388, '#8f6a58', 3, 10) + [[90, 420, 0.5], [170, 432, 0.6], [270, 440, 0.55], [540, 438, 0.55], [640, 430, 0.6], [720, 422, 0.5], [400, 462, 0.8], [230, 474, 0.75], [580, 476, 0.75]].map(([x, y, s], i) => L.tent(x, y, s, i % 2 ? '#e9dcc0' : '#f1e6cf', i % 3 ? P.terra : '#2f6f8b')).join('') + L.land(484, '#7a5548', 6, 5);
  // 75: the spring at Yanbu
  S.ynb1 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(190, 90, 1) + L.land(300, '#e6cf9f', 3, 22) + L.palm(110, 350, 150, 10) + L.palm(700, 344, 130, -8) + L.land(366, P.sand2, 6, 12)
    + E(400, 446, 170, 30, P.sea2) + E(400, 442, 150, 24, P.sea1)
    + `<g class="bob"><path d="M384 444 Q372 330 400 268 Q428 330 416 444Z" fill="#bfe6ee"/><path d="M394 444 Q388 350 400 300 Q412 350 406 444Z" fill="#e8f6f8"/></g>`
    + [[366, 300], [438, 310], [352, 350], [450, 356], [380, 270], [424, 278]].map(([x, y], i) => `<circle class="tw" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="5" fill="#d8f0f4"/>`).join('')
    + `<path class="ripple" d="M300 446 q25 -8 50 0 q25 8 50 0" stroke="#d8f0f4" stroke-width="2.5" fill="none"/><path class="ripple" d="M430 452 q20 -6 40 0" stroke="#d8f0f4" stroke-width="2" fill="none"/>`
    + `<g transform="rotate(-20 620 420)"><rect x="614" y="320" width="11" height="130" rx="5" fill="${P.wood2}"/><path d="M596 440 h48 l-5 46 q-19 12 -38 0Z" fill="#7d7a80"/></g>` + rocks([[250, 470, 14], [560, 476, 12], [210, 484, 10]], '#b9a48a') + L.land(490, P.sand3, 9, 3);

  // ---------- 15–18. Yusuf ----------
  const cow = (x, y, s = 1, fat = true, c = '#a9773f') => G(x, y, s, `<g fill="${c}"><rect x="-26" y="-20" width="6" height="20"/><rect x="-14" y="-20" width="6" height="20"/><rect x="14" y="-20" width="6" height="20"/><rect x="24" y="-20" width="6" height="20"/><ellipse cx="2" cy="${fat ? -34 : -29}" rx="36" ry="${fat ? 20 : 10}"/><path d="M30 -38 L46 -48 L50 -30 L36 -24Z"/><ellipse cx="50" cy="-42" rx="12" ry="9"/></g><path d="M44 -50 q-2 -10 -10 -10 M54 -50 q4 -10 10 -8" stroke="#f1e2c0" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="54" cy="-44" r="1.8" fill="#1a1410"/>${fat ? '<ellipse cx="-8" cy="-38" rx="13" ry="9" fill="#f1e2c0" opacity=".7"/>' : '<path d="M-16 -34 v9 M-6 -35 v11 M4 -35 v11 M14 -34 v9" stroke="#5a3a1e" stroke-width="2"/>'}`);
  const shirt = (x, y, s = 1, stain = false) => G(x, y, s, `<path d="M-40 -60 L-70 -40 L-58 -20 L-40 -32 L-40 30 L40 30 L40 -32 L58 -20 L70 -40 L40 -60 Q0 -44 -40 -60Z" fill="#f4f1ea"/><path d="M-14 -56 Q0 -44 14 -56" stroke="#cfc9bb" stroke-width="3" fill="none"/>${stain ? '<path d="M-12 -12 q14 -12 26 0 q8 14 -6 22 q-16 6 -22 -6Z" fill="#8a2a2a"/>' : ''}`);
  const silo = (x, y, w, h) => R(x - w / 2, y - h, w, h, '#e7c9a0') + Pth(`M${x - w / 2} ${y - h} a${w / 2} ${w / 2} 0 0 1 ${w} 0Z`, '#d6ac7c') + R(x - 9, y - h * 0.55, 18, h * 0.3, P.wood4);
  const bigStar = (x, y, r, i) => `<path class="tw" style="animation-delay:${i * 0.25}s" transform="translate(${x} ${y}) scale(${r})" d="M0 -10 L2.8 -2.8 L10 0 L2.8 2.8 L0 10 L-2.8 2.8 L-10 0 L-2.8 -2.8Z" fill="#fff3c4"/>`;
  S.ysf1 = () => L.sky('night') + L.stars(121, 34, 300) + L.sun(150, 150, 28, '#ffd98a') + L.moon(650, 150, 30, false)
    + Array.from({ length: 11 }, (_, i) => bigStar(200 + i * 40, 210 - Math.sin((i / 10) * Math.PI) * 110, 1.5, i)).join('')
    + L.peaks(380, '#141838', 3, 5, 60) + L.land(410, '#1b1838', 4, 16) + L.tent(400, 450, 1.3, '#2a2853', '#6a2f4e') + L.palm(620, 446, 110, -8, '#0d0f24', '#0d0f24') + L.land(462, '#0f1230', 6, 8);
  S.ysf2 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(200, 90, 1.1) + L.land(300, '#cfe0b0', 3, 22) + L.tent(170, 372, 1.5) + L.tent(320, 362, 1.1, '#e9dcc0', '#2f6f8b') + L.palm(60, 372, 130, 8)
    + L.land(376, P.leaf1, 5, 14) + sheep(480, 420, 0.9) + sheep(560, 436, 1, true) + sheep(650, 418, 0.85) + sheep(720, 444, 0.9, true, '#e6e0d2') + sheep(420, 456, 1, false, '#ece7dc') + L.land(468, P.leaf2, 8, 8);
  S.ysf3 = () => L.sky('noon') + L.sun(140, 90, 38) + L.land(290, '#e6cf9f', 3, 26) + L.shrub(150, 320, 0.9, 2) + L.shrub(660, 314, 1, 4) + L.land(350, P.sand2, 6, 16) + L.land(420, P.sand3, 8, 8)
    + well(400, 452, 1.25) + rocks([[220, 470, 16], [600, 474, 14], [650, 486, 10]], '#b9a48a') + L.steps(110, 486, 6, 40, -6, P.sand4, 1.2);
  const nightHome = () => L.sky('night') + L.stars(131, 60, 260) + L.moon(660, 90, 26) + L.peaks(350, '#141838', 5, 5, 60) + L.land(372, '#262148', 3, 8)
    + L.tent(260, 440, 2.1, '#34315f', '#6a2f4e') + L.tent(560, 430, 1.4, '#2a2853', '#2f6f8b') + L.land(444, '#1b1838', 6, 6) + L.lamp(420, 470, 1.2);
  S.ysf4 = () => nightHome() + shirt(640, 470, 0.7, true);
  S.ysf11 = () => nightHome();
  S.ysf5 = () => L.sky('day') + L.sun(120, 90, 36) + L.cloud(580, 80, 1) + L.land(300, '#e6cf9f', 3, 22) + L.land(360, P.sand2, 6, 14)
    + L.camel(140, 430, 1.1, P.rock3) + L.camel(250, 440, 1, P.rock4) + L.camel(60, 446, 0.9, P.rock4) + L.sack(330, 452, 0.6) + well(560, 444, 1.1) + L.land(470, P.sand3, 9, 6);
  S.ysf6 = () => R(0, 0, 800, 500, '#2e2a35') + [100, 200, 300].map((y) => `<line x1="0" y1="${y}" x2="800" y2="${y}" stroke="#231f2a" stroke-width="4"/>`).join('')
    + [[120, 0], [380, 0], [640, 0], [250, 100], [510, 100], [120, 200], [380, 200], [640, 200], [250, 300], [510, 300]].map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 100}" stroke="#231f2a" stroke-width="4"/>`).join('')
    + floor(400, '#1f1c25') + R(540, 80, 130, 100, '#86c5d8') + [566, 592, 618, 644].map((x) => R(x - 4, 80, 8, 100, '#17131a')).join('') + R(532, 72, 146, 10, '#17131a') + R(532, 178, 146, 10, '#17131a')
    + Pth('M540 180 L670 180 L520 500 L250 500Z', '#f6e7c4', 'opacity=".13"') + L.jug(170, 470, 1.1, '#7d7a80') + mat(430, 480, 260, '#4a3a5a');
  S.ysf7 = () => L.sky('day') + L.sun(650, 90, 38) + L.cloud(200, 90, 1) + L.land(290, '#e3c768', 3, 18) + silo(120, 330, 90, 110) + silo(220, 336, 80, 90) + silo(310, 332, 70, 70)
    + L.land(340, '#d9b548', 5, 12) + L.grass(420, 430, 30, 90, 7, '#c99a2a') + L.grass(60, 450, 26, 80, 9, '#d9a520') + L.land(430, '#c9a23a', 7, 8)
    + L.grass(0, 500, 34, 110, 3, '#d9a520') + L.grass(330, 500, 34, 120, 5, '#c99a2a') + L.grass(620, 500, 22, 110, 11, '#d9a520') + L.flock(480, 150, 5, 5, 100, 1);
  S.ysf8 = () => L.sky('dusk') + L.stars(141, 20, 150) + L.land(250, '#6b5178', 3, 16) + L.sea(262, ['#4a6f8f'], 4, 120, 0) + L.land(300, '#7a8a5a', 5, 10)
    + Array.from({ length: 7 }, (_, i) => cow(70 + i * 108, 356 - (i % 2) * 8, 0.85, true, i % 2 ? '#a9773f' : '#c9995a')).join('') + L.land(372, '#6a7a4a', 7, 8)
    + Array.from({ length: 7 }, (_, i) => cow(110 + i * 104, 462 - (i % 2) * 8, 0.85, false, i % 2 ? '#6a5a4a' : '#7d6a56')).join('') + L.land(476, '#4a5a3a', 9, 5);
  S.ysf9 = () => L.sky('day') + L.sun(120, 90, 36) + L.cloud(600, 80, 1) + palace(560, 330, 320, 180, '#ead2aa', 5) + silo(110, 336, 100, 130) + silo(222, 340, 90, 100) + silo(316, 338, 70, 76)
    + L.land(340, P.sand1, 3, 8) + L.palm(740, 346, 120, -6) + L.sack(230, 440, 0.9) + L.sack(300, 448, 0.8, '#a88a5c') + L.sack(170, 452, 0.7) + pits(340, 420, 436, 452, 3, 14, 0.8)
    + L.camel(520, 446, 1, P.rock3, true) + L.camel(640, 450, 0.9, P.rock4, true) + L.land(470, P.sand2, 6, 6);
  S.ysf10 = () => L.sky('dawn') + L.sun(170, 240, 46) + L.land(290, '#b98a7a', 3, 24) + L.town(296, 151, 4, ['#c79a80', '#b98a7a'], 0, 20, 220, 26, 50)
    + L.camel(360, 300, 0.5, '#4a3048') + L.camel(430, 304, 0.5, '#4a3048') + L.camel(500, 300, 0.5, '#4a3048') + L.camel(570, 306, 0.5, '#4a3048') + L.land(340, '#d2a070', 5, 18)
    + Pth('M560 500 Q520 440 600 400 Q660 372 600 344 L616 342 Q700 372 640 406 Q580 444 660 500Z', '#f0dcb0', 'opacity=".7"') + L.land(430, P.sand2, 8, 12)
    + E(300, 470, 150, 22, '#7a3d4a') + shirt(300, 440, 1, false) + L.land(494, P.sand3, 11, 3);

  // 58: a simple meal on the ground
  S.slm4 = () => L.sky('day') + L.sun(120, 90, 36) + L.cloud(600, 80, 1) + L.land(280, '#e6cf9f', 3, 20) + L.house(520, 340, 220, 110, P.clay1, { win: true, winAt: 0.75, doorAt: 0.3 }) + L.palm(110, 344, 150, 10)
    + L.land(346, P.sand2, 6, 10) + mat(400, 470, 440, '#8a5a34') + L.bowl(330, 440, 1, P.clay3, false) + pits(306, 354, 418, 424, 4, 9, 0.8) + L.loaf(430, 432, 1) + L.loaf(480, 446, 0.9) + L.jug(560, 452, 0.8) + L.bowl(250, 452, 0.7, P.clay2);
  // 59: the mosque at prayer time
  S.sjd1 = () => R(0, 0, 800, 500, '#e7d2ab') + floor(392, '#cdb07a') + R(0, 0, 800, 64, P.wood3) + fronds(0, 800, 64) + niche(400, 392, 150, 240, '#b98d5c')
    + pcol(90, 64, 400) + pcol(250, 64, 400) + pcol(550, 64, 400) + pcol(710, 64, 400) + Pth('M350 64 L450 64 L560 500 L240 500Z', '#fff3c4', 'opacity=".16"') + mat(400, 482, 420, '#2f6f8b') + hangLamp(400, 150, 86);

  // ================= third batch =================
  const sandal = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="0" cy="0" rx="24" ry="9" fill="${P.wood2}"/><path d="M-6 -6 Q4 -16 14 -4" stroke="${P.wood4}" stroke-width="3.5" fill="none"/></g>`;
  const snake = (x, y, s = 1, c = '#5a7a3a', flip = false) => G(x, y, s, `<path d="M-110 0 q20 -26 40 0 t40 0 t40 0 t40 0 q14 -12 22 -30" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/><ellipse cx="74" cy="-34" rx="15" ry="10" fill="${c}"/><circle cx="80" cy="-37" r="2.5" fill="#fff6d8"/><path d="M88 -32 l14 2 M88 -32 l13 -5" stroke="#b9573d" stroke-width="2"/>`, flip);
  const staff = (x, y, len = 150, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-4" y="${-len}" width="8" height="${len}" rx="4" fill="${P.wood2}"/><path d="M0 ${-len} q-2 -22 16 -22" stroke="${P.wood2}" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
  const rope = (x, y, s = 1, c = '#d8c8a0', r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-70 0 q14 -20 28 0 t28 0 t28 0 t28 0 t28 0" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="14 3"/>`;
  const clay = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="2" rx="120" ry="20" fill="#6a4226"/><path d="M-90 0 Q-60 -64 0 -68 Q60 -64 90 0Z" fill="#a8743f"/><path d="M-60 0 Q-34 -46 0 -50 Q28 -46 46 -22 Q18 -36 -12 -26 Q-40 -16 -60 0Z" fill="#bd8a5c"/>`);
  const bolts = (x, y, s = 1) => G(x, y, s, [['#b9573d', 0], ['#2f6f8b', 1], ['#e6b450', 2], ['#6a2f4e', 3]].map(([c, i]) => `<rect x="${-50 + i * 6}" y="${-14 - i * 13}" width="${100 - i * 12}" height="13" rx="6" fill="${c}"/>`).join(''));
  const shirt2 = (x, y, s, fill, trim) => G(x, y, s, `<line x1="0" y1="-78" x2="0" y2="-50" stroke="${P.wood4}" stroke-width="3"/><path d="M-40 -60 L-70 -40 L-58 -20 L-40 -32 L-40 30 L40 30 L40 -32 L58 -20 L70 -40 L40 -60 Q0 -44 -40 -60Z" fill="${fill}"/><path d="M-14 -56 Q0 -44 14 -56" stroke="${trim || '#bfb6a2'}" stroke-width="${trim ? 5 : 3}" fill="none"/>${trim ? `<path d="M-40 22 H40 M-66 -34 L-56 -18 M66 -34 L56 -18" stroke="${trim}" stroke-width="5"/>` : ''}`);
  const fish = (x, y, s = 1, c = '#f08a3c', flip = false) => G(x, y, s, `<path d="M-16 0 q10 -10 22 0 q-12 10 -22 0Z M4 0 l13 -8 v16Z" fill="${c}"/>`, flip);
  const basil = (x, y, s = 1) => G(x, y, s, [-50, -30, -12, 6, 24, 44].map((a, i) => `<g transform="rotate(${a})"><path d="M0 0 L0 -150" stroke="#3d8262" stroke-width="5"/>` + [-140, -112, -84].map((yy, j) => `<ellipse cx="-16" cy="${yy}" rx="18" ry="10" fill="${(i + j) % 2 ? '#4fa06a' : '#3d8a5a'}" transform="rotate(-30 -16 ${yy})"/><ellipse cx="16" cy="${yy + 8}" rx="18" ry="10" fill="${(i + j) % 2 ? '#3d8a5a' : '#5fb07a'}" transform="rotate(30 16 ${yy + 8})"/>`).join('') + `<ellipse cx="0" cy="-158" rx="12" ry="16" fill="#5fb07a"/></g>`).join('') + `<path d="M-14 0 L14 0 L18 40 L-18 40Z" fill="#3d8262"/><rect x="-18" y="-8" width="36" height="14" rx="5" fill="${P.sand1}"/>`);

  // ---------- 1–2. Adam ----------
  S.adm1 = () => L.sky('dawn') + L.sun(400, 230, 60) + L.peaks(310, '#5a4a78', 3, 5, 120) + L.peaks(340, '#6b5a70', 8, 6, 60) + L.land(360, '#7a9a72', 3, 20) + L.land(410, P.leaf1, 5, 16)
    + Pth('M380 500 Q440 440 400 410 Q370 388 420 366 L432 368 Q396 388 428 410 Q480 444 440 500Z', P.sea1) + tree(140, 430, 1.1, P.leaf3, null) + tree(660, 436, 1.3, P.leaf2, null) + L.land(474, P.leaf2, 8, 8) + L.flock(560, 150, 4, 5, 90, 1);
  S.adm2 = () => L.sky('dawn') + L.glow(400, 120, 300, '#fff3c4', 0.5) + L.peaks(330, '#6b5a78', 5, 5, 80) + L.land(350, '#a98a6a', 3, 14) + L.sea(372, [P.sea1, P.sea2], 4, 120, 30)
    + L.land(424, '#b98d5c', 6, 10) + Pth('M340 0 L460 0 L580 450 L220 450Z', '#fff3c4', 'opacity=".22"') + clay(400, 452, 1.3) + L.land(486, '#94623e', 9, 5);
  S.adm3 = () => L.sky('day') + L.sun(130, 90, 36) + L.cloud(560, 80, 1) + L.peaks(300, P.rock1, 3, 5, 130) + L.peaks(330, P.rock2, 9, 4, 70) + L.land(350, '#a9c79a', 3, 20)
    + Pth('M560 500 Q600 430 540 400 Q500 380 560 352 L574 354 Q526 380 566 400 Q640 434 620 500Z', P.sea1) + tree(160, 420, 1.3, P.leaf2, '#d4472a', 3) + L.land(424, P.leaf1, 6, 12)
    + sheep(300, 440, 0.8) + sheep(360, 452, 0.7, true, '#e6e0d2') + L.dove(700, 420, 0.8) + mat(400, 494, 260, P.terra) + L.flock(420, 140, 6, 6, 110, 1.1);
  S.adm4 = () => L.sky('dusk') + L.stars(241, 14, 140) + L.land(360, '#4a3a55', 3, 16) + L.land(424, '#3a2a44', 6, 10) + L.fire(230, 446, 1.7) + clay(570, 446, 1.2) + L.land(484, '#2a1f38', 9, 5);
  const gardenBg = () => L.sky('day') + L.sun(650, 90, 40) + L.cloud(180, 90, 1.1) + L.land(290, '#a9d0a0', 3, 22) + [70, 190, 310, 430, 550, 670, 770].map((x, i) => tree(x, 330, 0.9, i % 2 ? P.leaf3 : P.leaf2, ['#f08a3c', '#d4472a', '#f0c040'][i % 3], x)).join('') + L.land(340, P.leaf1, 5, 14);
  const petals = (pts) => pts.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2" fill="#f0c040"/>`).join('');
  S.adm5 = () => gardenBg() + Pth('M300 500 Q380 440 340 410 Q300 384 400 350 L420 352 Q340 386 380 410 Q440 444 400 500Z', P.sea1) + tree(150, 446, 1.5, P.leaf2, '#d4472a', 11) + tree(640, 452, 1.6, P.leaf3, '#f0c040', 12) + L.land(472, P.leaf2, 8, 8)
    + petals([[240, 474, '#f4a0b0'], [270, 486, '#fff'], [520, 478, '#fff'], [556, 488, '#f4a0b0'], [470, 490, '#fff']]) + L.dove(470, 452, 0.7) + L.flock(400, 130, 5, 6, 120, 1);
  S.adm6 = () => gardenBg() + L.land(404, P.leaf2, 8, 10) + L.glow(400, 250, 210, '#fff3c4', 0.4)
    + G(400, 462, 1, `<path d="M-14 0 L-8 -120 L8 -120 L14 0Z" fill="${P.wood3}"/>` + [[-60, -150, 50], [60, -150, 50], [0, -200, 60], [0, -140, 52], [-36, -196, 40], [38, -198, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f7a5a"/>`).join('') + [[-40, -170], [30, -210], [50, -150], [-10, -130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#3d9a6e" opacity=".6"/>`).join(''))
    + L.land(480, P.leaf3, 9, 6) + petals([[200, 470, '#fff'], [600, 474, '#f4a0b0']]);
  S.adm7 = () => L.sky('dusk') + L.glow(400, 150, 240, '#fff3c4', 0.55) + L.cloud(230, 150, 1.6, '#6b5178', 0.8) + L.cloud(580, 140, 1.7, '#6b5178', 0.8) + Pth('M360 110 L440 110 L580 500 L220 500Z', '#fff3c4', 'opacity=".16"')
    + L.land(300, '#4a6a5a', 3, 22) + [90, 230, 570, 710].map((x) => tree(x, 350, 1, '#2a4a40', null)).join('') + L.land(360, '#3a5a4a', 5, 14) + L.land(430, '#2a4a3c', 8, 8)
    + [[300, 452, 20], [360, 470, -30], [430, 448, 50], [480, 476, 10], [540, 456, -40], [250, 478, 70], [400, 486, -10]].map(([x, y, r]) => `<path transform="rotate(${r} ${x} ${y})" d="M${x - 18} ${y} Q${x} ${y - 14} ${x + 18} ${y} Q${x} ${y + 14} ${x - 18} ${y}Z" fill="#5fa57c"/>`).join('');

  // ---------- 16. Yusuf (2): the house of the Aziz ----------
  S.ysf12 = () => R(0, 0, 800, 500, '#5a4636') + floor(390, '#3b2a22') + R(0, 382, 800, 10, '#2c1f1a') + [70, 730].map((x) => R(x - 20, 40, 40, 344, '#75604f') + R(x - 30, 30, 60, 16, '#8a7460') + R(x - 30, 376, 60, 14, '#8a7460')).join('')
    + L.door(540, 388, 170, 280, true) + hangLamp(250, 130, 80) + E(270, 458, 170, 24, '#7a3d4a') + shirt(270, 430, 1.5, false)
    + `<path d="M270 356 l-9 18 l11 16 l-11 18 l10 18 l-8 18 l7 22" stroke="#7a6a5a" stroke-width="5" fill="none" stroke-linejoin="round"/>`;

  // ---------- 23. Musa (3): the fire on the mountain ----------
  S.tur1 = () => L.sky('night') + L.stars(231, 70, 260) + L.peaks(330, '#141838', 4, 4, 150) + Pth('M420 500 L560 170 L640 130 L720 200 L800 330 L800 500Z', '#1a1f45') + L.glow(610, 250, 90, '#ffb347', 0.8) + `<circle class="tw" cx="610" cy="250" r="7" fill="#ffd866"/>`
    + L.land(390, '#1b1838', 3, 16) + L.tent(190, 440, 1.3, '#2a2853', '#6a2f4e') + sheep(310, 452, 0.7, false, '#8a8aa0') + sheep(356, 462, 0.65, true, '#7a7a92') + L.land(466, '#0f1230', 6, 8) + L.steps(300, 488, 7, 40, -10, '#6a66a0', 1.1);
  const litTree = (x, y, s = 1) => G(x, y, s, `<path d="M-10 0 L-6 -110 L6 -110 L10 0Z" fill="#3a2a20"/><path d="M0 -70 L-50 -130 M0 -80 L46 -140 M0 -100 L-10 -170" stroke="#3a2a20" stroke-width="7" stroke-linecap="round"/>` + [[-56, -150, 40], [52, -160, 42], [0, -200, 50], [-6, -140, 40]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2f7a5a"/>`).join('') + `<g class="flick">` + [[-56, -150, 30], [52, -160, 32], [0, -200, 38], [-6, -140, 30]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe08a" opacity=".6"/>`).join('') + `</g>`);
  S.tur2 = () => L.sky('night') + L.stars(232, 40, 200) + L.peaks(340, '#141838', 6, 4, 140) + L.land(380, '#1b1838', 3, 14) + L.glow(400, 270, 270, '#ffcf6b', 0.7) + litTree(400, 446, 1.15)
    + L.land(450, '#2a2444', 6, 8) + sandal(236, 476, -10) + sandal(282, 484, 8);
  S.tur3 = () => L.sky('night') + L.stars(233, 30, 180) + L.peaks(330, '#141838', 6, 4, 130) + L.glow(690, 300, 230, '#ffcf6b', 0.55) + litTree(700, 400, 0.6) + L.land(384, '#2a2444', 3, 12) + L.land(440, '#3a3058', 6, 8)
    + staff(150, 476, 170, 78) + snake(480, 466, 1.6, '#6a8a3a') + L.shrub(90, 430, 1, 3, '#1a1630');

  // ---------- 24. Musa (4): the staff and the magicians ----------
  const arena = () => L.sky('day') + L.sun(140, 100, 40) + palace(400, 300, 520, 190, '#ead2aa', 7) + R(140, 300, 520, 12, '#d0bfa6') + L.palm(60, 312, 150, 8) + L.palm(740, 312, 150, -8) + L.land(312, P.sand1, 3, 6);
  S.jdg1 = () => arena() + ridgeArmy(332, 7, 26, 0.9) + L.land(336, P.sand2, 4, 8) + E(400, 440, 300, 50, '#f3e3bb') + L.steps(200, 486, 8, 30, -6, P.sand4, 1.2) + L.steps(480, 490, 8, 30, -6, P.sand4, 1.2);
  S.jdg2 = () => arena() + L.land(336, P.sand2, 4, 8) + E(400, 440, 330, 56, '#f3e3bb') + L.glow(400, 430, 280, '#b98ad8', 0.3) + rope(230, 420, 1.1, '#d8c8a0', -8) + rope(420, 402, 1, '#c9b58a', 6) + rope(580, 432, 1.1, '#d8c8a0', -4) + rope(330, 464, 1.2, '#c9b58a', 4) + rope(520, 472, 1, '#d8c8a0', -10)
    + staff(150, 470, 110, 70) + staff(660, 462, 120, -72) + staff(400, 446, 100, 84);
  S.jdg3 = () => arena() + L.land(336, P.sand2, 4, 8) + E(400, 440, 330, 56, '#f3e3bb') + L.glow(400, 400, 260, '#fff3c4', 0.4) + rope(650, 462, 0.7, '#d8c8a0', -6) + staff(120, 470, 80, 70) + snake(380, 456, 2.6, '#4a7a3a');

  // ---------- 74. Two shirts ----------
  const bazaar = () => L.sky('day') + L.sun(400, 110, 36) + L.town(400, 242, 4, [P.clay1, P.clay2], 0, 250, 550, 60, 110) + lane('#dcc099', '#cdb088', '#ecd9b0') + laneDoors(false)
    + Pth('M10 250 L240 290 L250 318 L60 316Z', P.terra) + Pth('M790 250 L560 290 L550 318 L740 316Z', '#2f6f8b') + Pth('M10 250 L240 290 L240 296 L10 258Z', '#8a3d2a') + Pth('M790 250 L560 290 L560 296 L790 258Z', '#1f4f66');
  S.bzr1 = () => bazaar() + L.sack(110, 480, 1) + L.sack(184, 464, 0.8, '#a88a5c') + L.jug(650, 472, 1) + L.jug(704, 486, 1.1, P.clay2) + bolts(596, 452, 0.8) + L.steps(360, 488, 6, 14, -14, P.sand4, 1.2);
  S.bzr2 = () => R(0, 0, 800, 500, '#e7d2ab') + R(0, 0, 800, 60, P.terra) + fronds(0, 800, 60, P.terra) + R(90, 100, 620, 10, P.wood3, 'rx="5"') + shirt2(270, 238, 1.75, '#fbf7ec', P.gold) + shirt2(540, 238, 1.75, '#c9b48c', null)
    + R(0, 404, 800, 96, P.wood2) + R(0, 394, 800, 12, P.wood3) + bolts(90, 394, 0.9) + bolts(714, 394, 0.9) + [236, 270, 304].map((x) => coin(x, 388, false)).join('') + [523, 557].map((x) => coin(x, 388, false)).join('');

  // ---------- 79. The blessed necklace ----------
  S.grd1 = () => R(0, 0, 800, 500, '#3b2a22') + L.glow(400, 250, 360, '#f6e7c4', 0.2) + E(400, 290, 330, 176, '#7a3d4a') + E(400, 286, 300, 156, '#8a4a58')
    + [-90, -45, 0, 45, 90].map((d) => `<path d="M${130 + Math.abs(d) * 0.9} ${286 + d} Q400 ${300 + d} ${670 - Math.abs(d) * 0.9} ${286 + d}" stroke="#e6b450" stroke-width="2" fill="none" opacity=".35"/>`).join('')
    + `<path d="M270 170 Q400 470 530 170" stroke="#b98d3a" stroke-width="4" fill="none"/>`
    + Array.from({ length: 13 }, (_, i) => { const t = (i + 1) / 14, u = 1 - t, x = u * u * 270 + 2 * t * u * 400 + t * t * 530, y = u * u * 170 + 2 * t * u * 470 + t * t * 170; return i === 6 ? '' : `<circle cx="${Math.round(x)}" cy="${Math.round(y)}" r="${i % 2 ? 9 : 12}" fill="${i % 2 ? '#e6b450' : '#2f8ea6'}"/>`; }).join('')
    + `<path d="M400 310 l19 28 l-19 36 l-19 -36Z" fill="#e6b450"/><path d="M400 322 l8 16 l-8 20 l-8 -20Z" fill="#fff3c4"/>`
    + [[250, 250], [560, 300], [330, 400]].map(([x, y], i) => bigStar(x, y, 1.1, i)).join('');

  // ---------- 85. The bunch of basil ----------
  S.gul1 = () => room('#5a3f2e', '#3b2a22') + windowArch(650, 240, 'day') + Pth('M606 240 L694 240 L640 500 L380 500Z', '#f6e7c4', 'opacity=".14"') + mat(400, 490, 440, '#6a2f4e') + E(400, 446, 160, 22, '#b98d3a') + E(400, 440, 142, 16, P.gold) + basil(400, 404, 1.3);

  // ---------- 93. The unknown servant of the caravan ----------
  S.krv1 = () => L.sky('day') + L.sun(660, 90, 38) + L.peaks(300, P.rock1, 5, 5, 110) + L.land(320, '#e6cf9f', 3, 20)
    + [0, 1, 2, 3, 4].map((i) => L.camel(150 + i * 120, 374 - (i % 2) * 4, 0.7, i % 2 ? P.rock4 : P.rock3) + L.sack(144 + i * 120, 336 - (i % 2) * 4, 0.28, '#b99a6b')).join('') + L.land(380, P.sand2, 6, 12)
    + `<path d="M0 470 Q300 420 800 446" stroke="#f0dcb0" stroke-width="40" fill="none" opacity=".7"/>` + L.steps(120, 464, 12, 50, -2, P.sand4, 1.2) + L.shrub(700, 482, 1.1, 3) + L.shrub(90, 424, 0.9, 5);

  // ---------- 53. The camel and the mosque of Madina ----------
  S.kba1 = () => L.sky('day') + L.sun(130, 90, 36) + L.cloud(560, 90, 1) + L.peaks(300, '#6a5a66', 4, 5, 60) + L.land(310, '#cfe0b0', 3, 14) + [60, 150, 240, 560, 650, 740].map((x, i) => L.palm(x, 322, 80 + (i % 3) * 14, i % 2 ? 5 : -5)).join('')
    + L.house(300, 342, 90, 56, P.clay1, { win: true }) + L.house(400, 346, 110, 70, P.clay2, { win: true, winAt: 0.75, doorAt: 0.35 }) + L.land(350, P.sand1, 5, 10) + L.palm(110, 440, 190, 10) + L.palm(690, 446, 170, -10)
    + Pth('M330 500 Q390 420 400 352 L416 352 Q430 420 480 500Z', '#f3e3bb') + rocks([[230, 456, 16], [270, 470, 12], [560, 462, 15], [600, 476, 11]], '#4a4450');
  S.mdn1 = () => L.sky('day') + L.sun(400, 100, 40) + L.town(310, 251, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 34, 70) + [40, 130, 670, 760].map((x, i) => L.palm(x, 314, 100, i % 2 ? 5 : -5)).join('') + L.land(316, P.sand1, 3, 6)
    + L.house(30, 444, 200, 120, '#ead2aa', { win: true, winAt: 0.25, doorAt: 0.7, doorFill: '#f6c98a' }) + L.house(570, 444, 200, 130, '#e3c9a0', { win: true, winAt: 0.75, doorAt: 0.3, doorFill: '#f6c98a' })
    + Pth('M240 500 L372 320 L428 320 L560 500Z', '#f3e3bb') + L.camel(400, 400, 0.95, P.rock3) + L.steps(398, 486, 5, 1, -16, P.sand4, 1.2);
  S.mdn2 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(200, 90, 1) + L.town(300, 252, 8, [P.clay1, P.clay2], 0, 0, 800, 30, 60) + L.land(304, P.sand1, 3, 6) + L.house(590, 374, 170, 96, '#ead2aa', { win: true, winAt: 0.75, doorAt: 0.3 })
    + L.palm(90, 382, 170, 10) + L.palm(180, 374, 120, -6) + L.land(378, P.sand2, 5, 8) + E(390, 450, 270, 40, '#ecd9b0') + pits(170, 310, 432, 466, 6, 30, 1) + L.camel(440, 444, 1.6, P.rock3, true);

  // ---------- 64. The runaway camel ----------
  S.shtr1 = () => L.sky('noon') + L.sun(130, 90, 38) + L.land(300, '#e6cf9f', 3, 26) + L.dust(250, 376, 1.5, '#e9d3a6', 0.6) + L.dust(120, 390, 1.1, '#e9d3a6', 0.5) + L.land(384, P.sand2, 6, 14)
    + G(480, 392, 1.25, `<g transform="rotate(-7)">${L.camel(0, 0, 1, P.rock3)}</g>`) + L.land(436, P.sand3, 8, 8) + L.steps(110, 426, 9, 36, -3, P.sand4, 1.2) + L.grass(640, 478, 8, 50, 4, '#8fb548') + L.shrub(730, 468, 1, 2);

  // ---------- 31. Sulayman and the queen of Saba ----------
  const box = `<rect x="-44" y="-34" width="88" height="34" rx="4" fill="${P.wood2}"/><path d="M-44 -34 Q0 -58 44 -34Z" fill="${P.wood1}"/><rect x="-6" y="-30" width="12" height="14" rx="2" fill="${P.gold}"/>`;
  S.sab1 = () => L.sky('day') + L.sun(130, 90, 36) + L.cloud(420, 80, 1) + L.land(320, '#a9c79a', 3, 26) + sulPalace(600, 322, 0.9) + L.land(380, P.leaf1, 6, 14) + Pth('M0 470 Q300 430 560 336 L600 340 Q340 450 0 500Z', '#f3e3bb')
    + [2, 1, 0].map((i) => { const k = 1 - i * 0.14, x = 130 + i * 140, y = 446 - i * 30; return L.camel(x, y, k, i % 2 ? P.rock4 : P.rock3) + G(x - 6, y - 58 * k, k * 0.42, box); }).join('') + L.land(490, P.leaf2, 9, 5);
  S.sab2 = () => L.sky('day') + L.cloud(160, 90, 1) + L.land(330, '#a9c79a', 3, 20) + sulPalace(400, 344, 1.5) + L.land(356, P.leaf1, 5, 8) + E(400, 466, 270, 34, '#f3e3bb') + L.glow(400, 360, 250, '#fff3c4', 0.55) + throne(400, 466, 1.2)
    + [[250, 300], [560, 280], [280, 410], [530, 420], [400, 216]].map(([x, y], i) => bigStar(x, y, 1.3, i)).join('');
  S.sab3 = () => R(0, 0, 800, 500, '#f1dfbd') + R(0, 20, 800, 14, '#b98d3a') + Pth('M320 296 v-150 a80 80 0 0 1 160 0 v150Z', '#86c5d8') + [100, 250, 550, 700].map((x) => R(x - 16, 44, 32, 252, '#fbf3df') + R(x - 24, 34, 48, 14, '#d6ac7c') + R(x - 24, 284, 48, 12, '#d6ac7c')).join('')
    + Pth('M0 500 L140 296 L660 296 L800 500Z', P.sea1) + fish(300, 370, 1.1) + fish(520, 350, 0.9, '#f0c040', true) + fish(420, 440, 1.5, '#f08a3c') + fish(200, 460, 1.3, '#e6e9ee', true) + fish(620, 450, 1.2, '#f0c040')
    + `<path class="ripple" d="M250 420 q20 -6 40 0 q20 6 40 0" stroke="#d8f0f4" stroke-width="2" fill="none"/><path class="ripple" d="M480 400 q20 -6 40 0" stroke="#d8f0f4" stroke-width="2" fill="none"/>`
    + Pth('M0 500 L140 296 L660 296 L800 500Z', '#e8f6f8', 'opacity=".28"') + [0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="${Math.round(140 + i * 86.7)}" y1="296" x2="${Math.round(i * 133.3)}" y2="500" stroke="#fff" stroke-width="2" opacity=".55"/>`).join('')
    + [330, 376, 436].map((y) => { const l = Math.round(140 - (140 * (y - 296)) / 204); return `<line x1="${l}" y1="${y}" x2="${800 - l}" y2="${y}" stroke="#fff" stroke-width="2" opacity=".55"/>`; }).join('') + Pth('M190 500 L300 296 L350 296 L290 500Z', '#fff', 'opacity=".2"');

  // ---------- 33. Zakariyya and Yahya ----------
  S.zkr1 = () => mihrab() + Pth('M360 60 L440 60 L540 384 L260 384Z', '#fff3c4', 'opacity=".2"') + L.glow(400, 210, 210, '#fff3c4', 0.4) + mat(400, 474, 280, '#2f6f8b') + [[330, 150], [470, 170], [400, 110]].map(([x, y], i) => bigStar(x, y, 1, i)).join('');
  S.zkr2 = () => room('#5a4636', '#3b2a22') + windowArch(160, 250, 'day') + Pth('M116 250 L204 250 L440 500 L220 500Z', '#f6e7c4', 'opacity=".14"') + hangLamp(620, 140, 80) + mat(400, 490, 400, '#2f6f8b')
    + `<path d="M340 474 L460 404 M460 474 L340 404" stroke="${P.wood3}" stroke-width="12" stroke-linecap="round"/>` + Pth('M300 400 L400 424 L500 400 L500 384 L400 408 L300 384Z', P.wood2)
    + Pth('M310 382 Q356 370 400 396 Q444 370 490 382 L490 300 Q444 288 400 314 Q356 288 310 300Z', '#f8efdc') + `<line x1="400" y1="314" x2="400" y2="396" stroke="#cfc0a0" stroke-width="3"/>`
    + [0, 1, 2, 3].map((i) => `<path d="M326 ${318 + i * 15} q32 -8 60 6 M474 ${318 + i * 15} q-32 -8 -60 6" stroke="#b9a888" stroke-width="2.5" fill="none"/>`).join('');

  // ================= fourth batch =================
  const donkey = (x, y, s = 1, flip = false, c = '#8d8a90') => G(x, y, s, `<g fill="${c}"><rect x="-26" y="-22" width="6" height="22"/><rect x="-14" y="-22" width="6" height="22"/><rect x="14" y="-22" width="6" height="22"/><rect x="24" y="-22" width="6" height="22"/><ellipse cx="2" cy="-34" rx="34" ry="15"/><path d="M26 -40 L40 -62 L52 -56 L40 -30Z"/><ellipse cx="52" cy="-62" rx="15" ry="9"/><path d="M40 -68 l-4 -24 l10 18Z M48 -70 l2 -24 l8 20Z"/><path d="M-32 -36 q-10 6 -8 22" stroke="${c}" stroke-width="4" fill="none"/></g><ellipse cx="62" cy="-60" rx="6" ry="6" fill="#e6e0d2"/><circle cx="54" cy="-65" r="1.8" fill="#1a1410"/>`, flip);
  const spring = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="110" ry="20" fill="${P.sea2}"/><ellipse cx="0" cy="-3" rx="96" ry="15" fill="${P.sea1}"/><g class="bob"><path d="M-12 -2 Q-20 -70 0 -104 Q20 -70 12 -2Z" fill="#bfe6ee"/><path d="M-5 -2 Q-8 -56 0 -84 Q8 -56 5 -2Z" fill="#e8f6f8"/></g><path class="ripple" d="M-70 0 q18 -6 36 0 q18 6 36 0" stroke="#d8f0f4" stroke-width="2.5" fill="none"/>`);
  const hut = (x, y, s = 1, wall = '#8a6a54', roof = '#5a4234') => G(x, y, s, `<path d="M-90 0 L-90 -70 L0 -120 L90 -70 L90 0Z" fill="${wall}"/><path d="M-104 -66 L0 -128 L104 -66 L96 -58 L0 -114 L-96 -58Z" fill="${roof}"/><path d="M-16 0 v-46 a16 16 0 0 1 32 0 v46Z" fill="#2a1d18"/>`);
  const brickWall = (x, y, w, h, rot = 0, c = '#d6ac7c') => { let s = R(-w / 2, -h, w, h, c); const rows = Math.round(h / 22), rh = h / rows; for (let i = 0; i < rows; i++) { const yy = -h + i * rh; s += `<line x1="${-w / 2}" y1="${yy}" x2="${w / 2}" y2="${yy}" stroke="#94623e" stroke-width="2"/>`; for (let j = (i % 2 ? 0.5 : 1); j < 6; j++) s += `<line x1="${-w / 2 + j * (w / 6)}" y1="${yy}" x2="${-w / 2 + j * (w / 6)}" y2="${yy + rh}" stroke="#94623e" stroke-width="2"/>`; } return `<g transform="translate(${x} ${y}) rotate(${rot})">${s}</g>`; };
  const scales = (x, y, s = 1, tilt = 0) => G(x, y, s, `<rect x="-5" y="-200" width="10" height="200" fill="${P.wood3}"/><rect x="-50" y="-8" width="100" height="12" rx="5" fill="${P.wood4}"/><g transform="rotate(${tilt} 0 -196)"><rect x="-130" y="-200" width="260" height="8" rx="4" fill="${P.gold}"/>` + [-120, 120].map((dx) => `<g transform="rotate(${-tilt} ${dx} -196)"><path d="M${dx} -196 l-34 90 M${dx} -196 l34 90" stroke="#8a6a2a" stroke-width="2.5"/><path d="M${dx - 44} -106 h88 q-6 30 -44 30 q-38 0 -44 -30Z" fill="#b98d3a"/></g>`).join('') + `</g><circle cx="0" cy="-200" r="9" fill="${P.gold}"/>`);
  const gusts = (seed, cnt = 9, c = '#e9d3a6') => { const r = L.rng(seed); let o = ''; for (let i = 0; i < cnt; i++) { const x = Math.round(r() * 700), y = Math.round(120 + r() * 300), w = Math.round(120 + r() * 160); o += `<path class="drift" style="animation-delay:${(i * 0.3).toFixed(1)}s" d="M${x} ${y} q${Math.round(w / 2)} -18 ${w} 0" stroke="${c}" stroke-width="${3 + Math.round(r() * 4)}" fill="none" opacity=".5" stroke-linecap="round"/>`; } return o; };

  // ---------- 5. Hud and the wind ----------
  const pillarHall = (x, y, w, h, cnt = 5, c = '#d8c39a') => { let s = R(x - w / 2 - 8, y - h, w + 16, 14, '#b98d5c') + R(x - w / 2 - 8, y - 12, w + 16, 12, '#b98d5c'); for (let i = 0; i < cnt; i++) { const cx = x - w / 2 + (w / (cnt - 1)) * i; s += R(cx - 9, y - h + 14, 18, h - 26, c); } return s; };
  const fallenPalm = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-90" y="-8" width="170" height="16" rx="8" fill="${P.wood3}"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-80 + i * 28} -8 l8 8 l-8 8" stroke="${P.wood4}" stroke-width="2.5" fill="none"/>`).join('') + `<path d="M80 0 q40 -30 70 -10 M80 0 q44 0 70 18 M80 0 q30 -44 56 -40" stroke="#5a6a3a" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  S.aad1 = () => L.sky('day') + L.sun(660, 90, 38) + L.peaks(310, P.rock1, 4, 5, 120) + L.land(330, '#e6cf9f', 3, 20) + pillarHall(230, 344, 220, 190, 6) + pillarHall(560, 348, 260, 250, 7, '#e3cfa6') + pillarHall(400, 354, 110, 120, 4, '#cdb88a')
    + L.land(358, P.sand2, 5, 10) + L.palm(70, 436, 180, 10) + L.palm(740, 440, 170, -10) + [170, 310, 500, 640].map((x, i) => tree(x, 446, 0.9, P.leaf2, i % 2 ? '#d4472a' : '#f0c040', x)).join('') + Pth('M360 500 Q390 440 398 364 L412 364 Q420 440 450 500Z', P.sea1) + L.land(490, P.sand3, 9, 3);
  S.aad2 = () => L.sky('day') + L.cloud(400, 190, 4.2, '#4a4d5a', 0.95, '') + L.cloud(170, 226, 3, '#5a5d6a', 0.9, '') + L.cloud(650, 236, 3.2, '#3d404c', 0.92, '') + L.land(334, '#e6cf9f', 3, 20) + pillarHall(400, 354, 300, 150, 7) + L.land(362, P.sand2, 5, 10)
    + L.palm(110, 444, 170, 10) + L.palm(700, 444, 160, -10) + L.land(472, P.sand3, 8, 6);
  S.aad3 = () => L.sky('storm') + L.land(320, '#6a6050', 3, 20) + L.dust(200, 300, 2.2, '#b9a888', 0.6) + L.dust(600, 320, 2.4, '#a89878', 0.6) + L.land(380, '#8a7a5a', 5, 12) + fallenPalm(240, 420, 1, -6) + fallenPalm(540, 448, 1.1, 8) + fallenPalm(360, 482, 0.9, -3) + gusts(5, 12);
  S.aad4 = () => L.sky('dawn') + L.sun(560, 240, 46) + L.land(320, '#b98a7a', 3, 20) + [[150, 150], [220, 90], [300, 190], [470, 120], [560, 60], [640, 160]].map(([x, h]) => R(x - 10, 356 - h, 20, h, '#cdb88a')).join('') + L.land(350, '#d2a070', 5, 22) + L.land(414, P.sand2, 7, 14) + L.land(472, P.sand3, 9, 6) + L.flock(300, 150, 4, 5, 90, 1);

  // ---------- 6. Salih and the she-camel ----------
  const cliff = (c1 = '#b0765a', c2 = '#94623e') => Pth('M0 500 L0 190 L90 150 L200 180 L300 120 L430 150 L540 110 L660 160 L800 130 L800 500Z', c1) + Pth('M0 260 L800 240 L800 280 L0 300Z', c2, 'opacity=".35"');
  const carved = (pts, dark = '#2a1a14', frame = '#7a4a34') => pts.map(([x, y, w = 44, h = 70]) => `<path d="M${x - w / 2 - 8} ${y} v${-h - 6} h${w + 16} v${h + 6}Z" fill="${frame}"/><path d="M${x - w / 2} ${y} v${-h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2}Z" fill="${dark}"/>`).join('');
  const thamud = [[140, 360], [260, 340, 50, 84], [400, 350], [530, 330, 54, 90], [660, 356]];
  S.slh1 = () => L.sky('day') + L.sun(130, 80, 36) + cliff() + carved(thamud) + R(0, 360, 800, 12, '#94623e') + L.land(374, P.sand2, 3, 8) + L.palm(60, 444, 150, 8) + L.palm(740, 444, 140, -8) + tree(330, 456, 1, P.leaf2, '#d4472a', 4) + tree(470, 460, 1, P.leaf3, null) + L.land(468, P.sand3, 8, 6);
  S.slh2 = () => L.sky('day') + L.sun(660, 90, 36) + cliff('#b98a6a', '#a0765a') + L.land(360, '#cfe0b0', 3, 12) + E(230, 436, 160, 28, P.sea2) + E(230, 432, 142, 21, P.sea1) + `<path class="ripple" d="M170 432 q20 -6 40 0 q20 6 40 0" stroke="#d8f0f4" stroke-width="2.5" fill="none"/>`
    + G(520, 446, 2.1, L.camel(0, 0, 1, '#c9995a'), true) + L.land(474, P.leaf1, 7, 8) + L.grass(640, 486, 10, 50, 3, P.leaf3) + L.grass(40, 490, 8, 44, 5, P.leaf2);
  S.slh3 = () => L.sky('storm') + cliff('#6a5248', '#4a3a34') + carved(thamud, '#17100c', '#4a342a') + R(0, 360, 800, 12, '#4a3a34') + L.land(374, '#7a6a58', 3, 8) + L.bolt(560, 30, 1) + E(230, 446, 150, 22, '#3a4a55') + L.land(470, '#5a4c40', 8, 6);

  // ---------- 20. Shu'ayb and the scales ----------
  S.shb1 = () => bazaar() + L.sack(110, 480, 1) + L.sack(184, 464, 0.8, '#a88a5c') + scales(610, 486, 0.72, 0) + L.steps(360, 488, 6, 14, -14, P.sand4, 1.2);
  const stall = (c) => R(0, 0, 800, 500, '#e7d2ab') + R(0, 0, 800, 60, c) + fronds(0, 800, 60, c) + R(0, 404, 800, 96, P.wood2) + R(0, 394, 800, 12, P.wood3);
  const weights = (x, y) => [0, 1, 2].map((i) => R(x + i * 30, y - 20 - i * 6, 24, 20 + i * 6, '#7d7a80', 'rx="3"')).join('');
  S.shb2 = () => stall(P.terra) + scales(400, 396, 1.35, 10) + L.sack(120, 394, 1.1) + weights(630, 394);
  S.shb3 = () => stall('#2f6f8b') + L.glow(400, 200, 260, '#fff3c4', 0.5) + scales(400, 396, 1.35, 0) + L.sack(120, 394, 1.1) + weights(630, 394);
  S.shb4 = () => L.sky('dusk') + L.cloud(400, 150, 4.6, '#2a2430', 0.96, '') + L.cloud(160, 190, 3, '#3a3440', 0.92, '') + L.cloud(660, 200, 3.2, '#241e2a', 0.94, '') + L.town(340, 311, 9, ['#6b5178', '#5a4470', '#7a5b7c'], 0, 0, 800, 40, 80) + L.land(344, '#8f6a58', 3, 6) + L.land(410, '#7a5548', 6, 10) + L.land(468, '#5a3f38', 9, 6);

  // ---------- 26. Musa and the wise servant ----------
  S.khz1 = () => L.sky('day') + L.sun(400, 90, 40) + L.sea(230, [P.sea1, P.sea2], 5, 110, 50) + Pth('M0 500 L0 330 Q200 300 330 360 Q400 400 470 360 Q600 300 800 330 L800 500Z', P.sand1) + Pth('M330 360 Q400 400 470 360 Q446 424 400 432 Q354 424 330 360Z', P.sea1)
    + E(230, 410, 100, 44, '#8f857c') + E(222, 398, 78, 30, '#a39a90') + `<path d="M190 380 h60 l-8 -34 h-44Z" fill="${P.wood1}"/><path d="M190 380 h60" stroke="${P.wood4}" stroke-width="4"/>` + `<path d="M270 392 Q330 372 380 392" stroke="#d8f0f4" stroke-width="3" fill="none" stroke-dasharray="4 8"/>` + fish(404, 398, 1.4, '#c9d8dc', true);
  S.khz2 = () => L.sky('day') + L.cloud(200, 90, 1.1) + L.sun(660, 90, 36) + L.sea(300, [P.sea1], 5, 120, 0) + L.boat(400, 384, 1.5, '') + `<path d="M372 346 l26 -6 l6 18 l-28 8Z" fill="#17131a"/>` + L.sea(380, [P.sea2, P.sea3], 5, 120, 50) + `<g class="bob"><rect x="570" y="400" width="64" height="12" rx="3" fill="${P.wood1}" transform="rotate(-12 600 406)"/></g>`;
  const khzTown = (kind, far, ground, front) => L.sky(kind) + L.town(330, 301, 8, far, 0.3, 0, 800, 40, 80) + L.land(334, ground, 3, 6) + L.house(50, 444, 190, 120, far[0], { win: true, winAt: 0.3, doorAt: 0.7 });
  S.khz3 = () => khzTown('dusk', ['#7a5b7c', '#6b5178', '#5a4470'], '#8f6a58') + brickWall(480, 446, 260, 170, 10, '#c79a80') + L.land(448, '#7a5548', 6, 6) + rocks([[640, 462, 14], [670, 474, 10], [330, 470, 12]], '#c79a80');
  S.khz4 = () => khzTown('dawn', ['#c79a80', '#b98a7a', '#d6ac8c'], '#c99560') + L.sun(660, 250, 44) + brickWall(480, 446, 260, 170, 0) + L.land(448, P.sand2, 6, 6) + L.glow(480, 478, 90, '#ffe08a', 0.8) + R(446, 464, 68, 28, P.gold, 'rx="4"') + [0, 1, 2].map((i) => `<line x1="454" y1="${471 + i * 7}" x2="506" y2="${471 + i * 7}" stroke="#8a6a2a" stroke-width="2"/>`).join('');

  // ---------- 27. Dawud and Jalut ----------
  S.jlt1 = () => L.sky('noon') + L.sun(140, 90, 40) + L.peaks(280, P.rock1, 6, 5, 80) + L.land(290, '#e6cf9f', 3, 16) + ridgeArmy(316, 9, 24, 0.9) + L.land(320, P.sand2, 4, 8) + Pth('M0 350 Q200 326 400 350 T800 340 L800 410 Q600 424 400 410 T0 420Z', P.sea1)
    + `<path class="ripple" d="M180 380 q25 -8 50 0 q25 8 50 0" stroke="#d8f0f4" stroke-width="2.5" fill="none"/><path class="ripple" d="M520 384 q25 -8 50 0" stroke="#d8f0f4" stroke-width="2.5" fill="none"/>` + L.land(432, P.sand3, 7, 8) + L.grass(60, 446, 8, 50, 3, P.leaf2) + L.grass(680, 450, 8, 50, 5, P.leaf3) + L.steps(360, 474, 5, 20, -6, P.sand4, 1.2);
  S.jlt2 = () => L.sky('day') + L.sun(660, 80, 34) + L.land(250, '#d8c39a', 3, 20) + ridgeArmy(274, 11, 46, 1.1, 20, 780) + L.land(278, P.sand2, 4, 12) + L.dust(200, 300, 1.3) + L.dust(580, 306, 1.4) + L.land(350, P.sand1, 6, 16) + ridgeArmy(450, 4, 7, 1.5, 290, 520) + L.land(456, P.sand3, 8, 8);

  // ---------- 35. Isa in the cradle ----------
  const cradle = (x, y, s = 1) => G(x, y, s, L.glow(0, -60, 130, '#fff3c4', 0.7) + `<path d="M-80 0 Q0 26 80 0" stroke="${P.wood4}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-70 -70 L-60 -6 L60 -6 L70 -70Z" fill="${P.wood2}"/><path d="M-70 -70 L70 -70 L66 -52 L-66 -52Z" fill="${P.wood1}"/><path d="M-62 -70 Q0 -96 62 -70Z" fill="#f8efdc"/>` + [-40, -14, 12, 38].map((dx) => `<rect x="${dx}" y="-50" width="6" height="42" fill="${P.wood3}"/>`).join(''));
  S.isa1 = () => L.sky('dawn') + L.sun(160, 240, 44) + L.peaks(320, '#5a3f72', 3, 5, 80) + L.land(340, '#b98a7a', 3, 20) + L.land(400, '#c99560', 6, 12) + Pth('M520 500 Q560 450 500 430 Q460 416 480 400 L494 402 Q480 416 520 430 Q590 452 560 500Z', P.sea1)
    + L.palm(400, 456, 280, 6) + [[392, 196], [408, 204], [420, 198], [400, 214], [414, 216]].map(([x, y]) => E(x, y, 6, 8, '#d98a2a')).join('') + [[380, 300], [436, 360], [404, 440], [452, 448], [366, 452]].map(([x, y]) => E(x, y, 5, 7, '#d98a2a')).join('') + L.land(478, P.sand2, 8, 6);
  S.isa2 = () => room('#5a4636', '#3b2a22') + windowArch(160, 250, 'day') + Pth('M116 250 L204 250 L480 500 L260 500Z', '#f6e7c4', 'opacity=".14"') + hangLamp(620, 140, 80) + mat(400, 492, 420, '#2f6f8b') + cradle(400, 452, 1.5);

  // ---------- 110. Luqman's advice ----------
  S.lqm1 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(180, 90, 1) + L.peaks(310, P.rock1, 7, 5, 80) + L.land(330, '#cfe0b0', 3, 20) + L.land(390, P.leaf1, 6, 12) + E(400, 456, 240, 30, '#3a6a4a', 'opacity=".5"') + tree(400, 450, 2.8, '#3d8262', null) + mat(290, 486, 180, P.terra) + mat(510, 486, 180, '#2f6f8b');
  S.lqm2 = () => L.sky('night') + L.stars(261, 60, 240) + L.peaks(350, '#141838', 4, 5, 90) + L.land(380, '#1b1838', 3, 10) + Pth('M250 470 L290 330 L370 280 L470 290 L540 350 L570 470Z', '#4a4458') + Pth('M290 330 L370 280 L470 290 L420 340 L330 350Z', '#5a546a')
    + `<path d="M400 300 l-8 40 l12 30 l-10 50" stroke="#17131f" stroke-width="5" fill="none"/>` + L.glow(398, 372, 46, '#ffe08a', 0.9) + `<circle class="tw" cx="398" cy="372" r="5" fill="#ffe08a"/>` + L.land(468, '#0f1230', 6, 6);
  S.lqm3 = () => L.sky('day') + L.sun(130, 90, 36) + L.town(320, 271, 8, [P.clay1, P.clay2], 0, 0, 800, 36, 70) + L.land(324, P.sand1, 3, 6) + Pth('M240 500 L372 326 L428 326 L560 500Z', '#f3e3bb') + L.palm(90, 444, 170, 10) + donkey(650, 456, 1.4, true) + L.steps(398, 488, 6, 1, -20, P.sand4, 1.2);

  // ---------- 19. Ayyub the patient ----------
  S.ayb1 = () => L.sky('day') + L.sun(130, 90, 36) + L.cloud(560, 80, 1) + L.land(300, '#cfe0b0', 3, 22) + L.house(520, 334, 200, 100, '#ead2aa', { win: true, winAt: 0.75, doorAt: 0.3 }) + tree(460, 338, 0.9, P.leaf2, '#d4472a', 2) + tree(760, 342, 0.8, P.leaf3, null) + L.land(344, P.leaf1, 5, 14)
    + L.grass(40, 424, 30, 70, 7, '#c99a2a') + cow(340, 414, 0.9, true) + cow(440, 428, 0.8, true, '#c9995a') + sheep(560, 434, 0.9) + sheep(630, 448, 0.9, true) + sheep(700, 432, 0.8, false, '#e6e0d2') + L.camel(210, 452, 0.9, P.rock3) + L.land(474, P.leaf2, 8, 8);
  S.ayb2 = () => L.sky('dusk') + L.stars(251, 16, 150) + L.town(310, 302, 6, ['#6b5178', '#5a4470'], 0.3, 440, 800, 30, 60) + L.land(316, '#6a5a6a', 3, 14) + L.land(384, '#5a4a5a', 6, 12) + hut(260, 446, 1) + burnt(500, 446, 1.1) + L.land(456, '#4a3a4a', 8, 8) + L.jug(370, 470, 0.8, '#7d7a80');
  S.ayb3 = () => L.sky('dawn') + L.sun(620, 230, 50) + L.land(316, '#8fa878', 3, 14) + L.land(384, P.leaf1, 6, 12) + hut(230, 446, 1, '#b98d6c', '#7a5a44') + tree(560, 446, 1.3, P.leaf2, '#d4472a', 5) + L.land(456, P.leaf2, 8, 8) + spring(400, 480, 1) + L.flock(420, 130, 6, 6, 110, 1);

  // ---------- shared pieces for the sira stories ----------
  const elephant = (x, y, s = 1, flip = false, c = '#7d7a86', kneel = false) => G(x, y, s, `<g fill="${c}">` + (kneel ? `<rect x="-50" y="-14" width="104" height="14" rx="6"/>` : `<rect x="-46" y="-44" width="18" height="44"/><rect x="-20" y="-44" width="18" height="44"/><rect x="16" y="-44" width="18" height="44"/><rect x="40" y="-44" width="18" height="44"/>`) + `<g transform="translate(0 ${kneel ? 30 : 0})"><ellipse cx="4" cy="-74" rx="62" ry="40"/><circle cx="62" cy="-96" r="32"/><path d="M84 -90 Q104 -70 96 -30 Q94 -14 106 -12 L108 -4 Q84 -2 84 -30 Q86 -60 70 -74Z"/><path d="M-56 -84 q-12 10 -8 34" stroke="${c}" stroke-width="5" fill="none"/></g></g><g transform="translate(0 ${kneel ? 30 : 0})"><path d="M40 -116 Q18 -128 26 -84 Q34 -62 54 -78Z" fill="#6a6772"/><path d="M76 -76 q18 6 24 22" stroke="#f1e2c0" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="72" cy="-102" r="3" fill="#1a1410"/></g>`, flip);
  const acacia = (x, y, s = 1, leaf = '#5a7a4a') => G(x, y, s, `<path d="M-5 0 L-3 -70 L-40 -104 M-3 -70 L36 -108 M-3 -60 L3 -110" stroke="${P.wood3}" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-116" rx="92" ry="24" fill="${leaf}"/><ellipse cx="-30" cy="-128" rx="50" ry="16" fill="#6a8a56"/>`);
  const saddle = (x, y, s = 1, c = P.wood2, cloth = P.terra) => G(x, y, s, `<path d="M-44 0 Q-40 -34 -22 -40 Q0 -24 22 -40 Q40 -34 44 0Z" fill="${c}"/><path d="M-30 -8 Q0 -22 30 -8 L30 0 L-30 0Z" fill="${cloth}"/>`);
  const blackStone = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="40" ry="30" fill="#c9ccd4"/><ellipse cx="0" cy="0" rx="28" ry="20" fill="#17131a"/><ellipse cx="-8" cy="-6" rx="8" ry="5" fill="#3a3440"/>`);
  const noonValley = () => L.sky('noon') + L.sun(400, 90, 46) + L.peaks(300, P.rock1, 5, 5, 70) + Pth('M40 360 Q150 200 260 360Z', '#9a8676') + Pth('M540 360 Q660 180 780 360Z', '#9a8676') + L.land(356, '#e9d6ad', 3, 8) + L.land(410, '#dcc391', 5, 6);

  // ---------- 12. The spring of Zamzam ----------
  S.zmz1 = () => noonValley() + L.steps(250, 436, 8, 40, 0, P.sand4, 1.2) + L.shrub(110, 452, 0.9, 2) + L.shrub(700, 460, 1, 4) + `<g transform="translate(420 480) rotate(78)">${L.jug(0, 0, 0.9, '#8a5a34')}</g>` + L.land(492, '#cdb07a', 8, 3);
  S.zmz2 = () => noonValley() + L.steps(250, 436, 8, 40, 0, P.sand4, 1.2) + `<ellipse cx="400" cy="474" rx="150" ry="28" fill="none" stroke="#c9995a" stroke-width="14"/>` + spring(400, 472, 1.15) + L.flock(400, 190, 9, 8, 110, 1.2);
  S.zmz3 = () => L.sky('dusk') + L.stars(271, 16, 150) + L.peaks(300, '#5a3f72', 5, 5, 70) + Pth('M40 360 Q150 200 260 360Z', '#6b5178') + Pth('M540 360 Q660 180 780 360Z', '#6b5178') + L.land(356, '#b98a7a', 3, 8)
    + L.tent(150, 420, 1.1) + L.tent(260, 430, 0.9, '#e9dcc0', '#2f6f8b') + L.tent(640, 424, 1.1) + L.camel(540, 430, 0.7, P.rock3, true) + L.land(432, '#c99560', 5, 6) + spring(400, 476, 0.9) + L.palm(480, 470, 90, 6) + L.flock(400, 170, 6, 7, 120, 1.1);

  // ---------- 40. The army of the elephant ----------
  S.fil1 = () => L.sky('day') + L.sun(660, 90, 38) + L.peaks(300, P.rock1, 3, 5, 110) + L.land(320, '#e6cf9f', 3, 16) + ridgeArmy(340, 13, 30, 1) + L.land(344, P.sand2, 4, 10) + L.dust(180, 380, 1.4) + L.dust(640, 386, 1.3) + elephant(400, 456, 1.5) + L.land(476, P.sand3, 8, 6);
  S.fil2 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(600, 90, 1) + valley() + kaaba(400, 396, 100, 104, true) + L.land(400, P.sand2, 5, 8)
    + [[110, 300, 0.5], [190, 320, 0.55], [640, 306, 0.5], [710, 326, 0.55], [150, 460, 0.9], [270, 470, 1], [560, 466, 0.95], [680, 472, 0.9]].map(([x, y, s], i) => G(x, y, s, L.camel(0, 0, 1, i % 2 ? P.rock3 : P.rock4), i > 1 && i < 4 || i > 5)).join('') + L.land(486, P.sand3, 8, 4);
  S.fil3 = () => L.sky('day') + L.flock(200, 110, 31, 16, 180, 1.3) + L.flock(560, 130, 32, 16, 180, 1.3) + L.flock(400, 70, 33, 12, 200, 1.1) + L.peaks(310, P.rock1, 3, 5, 100) + L.land(330, '#e6cf9f', 3, 16)
    + [[180, 250], [260, 300], [340, 230], [440, 280], [520, 240], [610, 310], [300, 350], [480, 360]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#3a2a20"/>`).join('') + L.land(380, P.sand2, 5, 10)
    + elephant(400, 450, 1.5, false, '#7d7a86', true) + `<g transform="translate(180 470) rotate(70)">${L.banner(0, 0, 70, P.terra, 1.2)}</g><g transform="translate(640 476) rotate(-64)">${L.banner(0, 0, 70, '#2f6f8b', 1.2)}</g>` + L.land(488, P.sand3, 8, 4);

  // ---------- 42. The Trustworthy and the Black Stone ----------
  S.hjr1 = () => L.sky('day') + L.sun(650, 90, 36) + valley() + L.land(430, P.sand3, 6, 8) + kaaba(400, 440, 220, 110, false) + rocks([[170, 458], [210, 470, 12], [140, 474, 14], [620, 460], [660, 474, 13], [590, 478, 11]]) + L.sticks(250, 478, 1, false) + L.sticks(560, 482, 0.9, false);
  S.hjr2 = () => L.sky('day') + R(0, 0, 800, 250, '#8f857c') + [50, 100, 150, 200].map((y) => `<line x1="0" y1="${y}" x2="800" y2="${y}" stroke="#6a6058" stroke-width="2"/>`).join('') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<line x1="${i * 100 + 50}" y1="50" x2="${i * 100 + 50}" y2="100" stroke="#6a6058" stroke-width="2"/><line x1="${i * 100}" y1="100" x2="${i * 100}" y2="150" stroke="#6a6058" stroke-width="2"/><line x1="${i * 100 + 50}" y1="150" x2="${i * 100 + 50}" y2="200" stroke="#6a6058" stroke-width="2"/>`).join('')
    + R(0, 250, 800, 250, P.sand2) + Pth('M180 470 L250 300 L550 300 L620 470Z', '#f4f1ea') + Pth('M206 456 L264 314 L536 314 L594 456Z', 'none', `stroke="${P.terra}" stroke-width="4"`) + [[180, 470], [250, 300], [550, 300], [620, 470]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#e6dcc6"/>`).join('') + blackStone(400, 384, 1.5);
  S.hjr3 = () => L.sky('day') + L.sun(130, 80, 34) + kaaba(470, 500, 620, 420, false) + R(150, 80, 20, 420, '#6a6058') + blackStone(190, 330, 1.25) + L.glow(190, 330, 110, '#fff3c4', 0.5) + L.flock(80, 150, 5, 4, 50, 0.9);

  // ---------- 44. The cave of Hira ----------
  const nur = (c1, c2) => Pth('M150 500 L330 170 L400 110 L470 150 L560 260 L700 500Z', c1) + Pth('M400 110 L470 150 L560 260 L470 230 L420 180Z', c2);
  S.hra1 = () => L.sky('night') + L.stars(281, 80, 280) + L.moon(660, 90, 28) + L.peaks(380, '#141838', 5, 5, 90) + nur('#1a1f45', '#232a58') + E(432, 196, 22, 16, '#0a0c1c') + L.glow(432, 196, 46, '#ffe08a', 0.5)
    + L.town(452, 282, 7, ['#2a2a55', '#232349'], 0.25, 0, 300, 24, 44) + R(96, 414, 30, 34, '#0e0c16') + R(96, 422, 30, 4, P.gold) + L.land(456, '#0f1230', 6, 6);
  S.hra2 = () => L.sky('night') + L.stars(282, 60, 260) + L.moon(520, 130, 22) + L.peaks(330, '#141838', 4, 5, 80) + L.land(350, '#1b1838', 3, 10) + L.town(372, 283, 8, ['#2a2a55', '#232349', '#30305e'], 0.3, 220, 580, 20, 40) + R(388, 340, 26, 30, '#0e0c16') + R(388, 346, 26, 3, P.gold) + L.land(376, '#262148', 5, 6)
    + Pth('M0 0 H800 V500 H0Z M400 70 C560 60 650 190 630 340 C620 420 540 440 400 440 C260 440 180 420 170 340 C150 190 240 60 400 70Z', '#17131f', 'fill-rule="evenodd"')
    + Pth('M0 0 H800 V500 H0Z M400 40 C590 30 700 180 680 350 C668 450 560 474 400 474 C240 474 132 450 120 350 C100 180 210 30 400 40Z', '#231d2e', 'fill-rule="evenodd"') + mat(400, 486, 200, '#3a4a5a');
  S.hra3 = () => L.sky('dawn') + L.peaks(380, '#5a3f72', 5, 5, 90) + Pth('M432 196 L300 0 L560 0Z', '#fff3c4', 'opacity=".3"') + nur('#4a3a66', '#5a4a78') + L.glow(432, 196, 150, '#fff3c4', 0.9) + E(432, 196, 22, 16, '#fff6d8')
    + L.town(452, 284, 7, ['#c79a80', '#b98a7a'], 0, 0, 300, 24, 44) + R(96, 414, 30, 34, '#2a221c') + R(96, 422, 30, 4, P.gold) + L.land(456, '#8a5a6a', 6, 6) + L.flock(600, 140, 7, 6, 90, 1);

  // ---------- 51. The night of the hijra ----------
  S.mbt1 = () => L.sky('night') + L.stars(291, 80, 300) + L.moon(400, 110, 26) + L.town(400, 42, 4, ['#1a1c3e', '#20224a'], 0.2, 250, 550, 60, 110) + lane('#232349', '#1c1c40', '#2e2a52') + laneDoors(false)
    + [[40, 480, -8], [90, 470, 6], [150, 452, -4], [650, 452, 5], [710, 470, -6], [760, 480, 8]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><line x1="0" y1="0" x2="0" y2="-150" stroke="#0d0f24" stroke-width="4"/><path d="M-6 -150 l6 -22 l6 22Z" fill="#aeb3bd"/></g>`).join('');
  S.mbt2 = () => room('#3a3050', '#2a2238') + windowArch(640, 240, 'night') + L.lamp(130, 392, 1.1) + R(220, 420, 360, 16, P.wood3, 'rx="4"') + R(232, 436, 12, 30, P.wood4) + R(556, 436, 12, 30, P.wood4) + R(232, 392, 336, 30, '#d8cdb4', 'rx="8"')
    + Pth('M262 384 L540 384 L560 426 L244 426Z', '#2f7a4a') + Pth('M276 392 L528 392 L540 418 L264 418Z', 'none', `stroke="${P.gold}" stroke-width="2.5"`);

  // ---------- 57. The moaning trunk ----------
  const masjid = () => R(0, 0, 800, 500, '#e7d2ab') + floor(392, '#cdb07a') + R(0, 0, 800, 64, P.wood3) + fronds(0, 800, 64) + pcol(90, 64, 400) + pcol(710, 64, 400);
  const minbar = (x, y) => R(x, y - 34, 190, 34, P.wood2) + R(x + 60, y - 68, 130, 34, P.wood1) + R(x + 120, y - 102, 70, 34, P.wood2) + R(x + 176, y - 190, 14, 190, P.wood3) + [0, 60, 120].map((d) => R(x + d, y - 34 - (d / 60) * 34, 70, 5, P.wood4)).join('');
  S.hnn1 = () => masjid() + niche(560, 392, 130, 210, '#b98d5c') + pcol(300, 64, 420) + R(280, 412, 40, 12, P.wood4, 'rx="4"') + mat(300, 486, 300, '#2f6f8b');
  S.hnn2 = () => masjid() + niche(400, 392, 120, 200, '#b98d5c') + L.glow(230, 250, 150, '#fff3c4', 0.7) + pcol(230, 64, 420) + R(210, 412, 40, 12, P.wood4, 'rx="4"') + minbar(500, 440) + mat(360, 492, 260, '#2f6f8b');

  // ---------- 66. Born in the Ka'ba ----------
  S.mld1 = () => L.sky('day') + kaaba(400, 500, 700, 470, false) + L.glow(400, 280, 220, '#fff3c4', 0.8) + `<path d="M400 60 l-14 60 l20 50 l-22 60 l24 56 l-18 60 l16 70 l-10 84" stroke="#fff6d8" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="M400 60 l-14 60 l20 50 l-22 60 l24 56 l-18 60 l16 70 l-10 84" stroke="#ffe08a" stroke-width="5" fill="none" stroke-linejoin="round"/>`;
  S.mld2 = () => L.sky('dawn') + L.sun(160, 250, 44) + valley('#7a6a90', '#5a4a72') + L.land(430, '#c9a070', 6, 8) + L.glow(400, 330, 240, '#fff3c4', 0.5) + kaaba(400, 440, 210, 220, true) + L.dove(250, 452, 0.9) + L.dove(560, 458, 0.8, '#dfe3e7', true) + L.flock(580, 150, 6, 6, 90, 1);

  // ---------- 69. Ghadir Khumm ----------
  const ghadir = (kind = 'noon') => L.sky(kind) + L.sun(400, 80, 50, '#fff0a8') + L.peaks(290, P.rock1, 7, 5, 60) + L.land(310, '#e9d6ad', 3, 14) + L.land(370, '#dcc391', 5, 10);
  S.ghd1 = () => ghadir() + [0, 1, 2, 3].map((i) => L.camel(70 + i * 80, 350 - (i % 2) * 4, 0.55, i % 2 ? P.rock4 : P.rock3)).join('') + [0, 1, 2, 3].map((i) => G(730 - i * 80, 352 - (i % 2) * 4, 0.55, L.camel(0, 0, 1, i % 2 ? P.rock3 : P.rock4), true)).join('')
    + E(400, 430, 150, 26, P.sea2) + E(400, 426, 132, 19, P.sea1) + acacia(250, 440, 1.2) + acacia(560, 446, 1.3) + acacia(660, 420, 0.8) + L.land(480, '#cdb07a', 8, 5);
  S.ghd2 = () => ghadir() + acacia(210, 440, 1.7) + acacia(600, 444, 1.8) + E(400, 462, 190, 22, '#cdb07a') + [[-66, 0], [-22, 0], [22, 0], [66, 0], [-44, -34], [0, -34], [44, -34], [-22, -68], [22, -68]].map(([dx, dy], i) => saddle(400 + dx, 460 + dy, 1, i % 2 ? P.wood2 : P.wood1, i % 3 ? P.terra : '#2f6f8b')).join('') + R(340, 356, 120, 8, '#f4f1ea', 'rx="4"');
  S.ghd3 = () => L.sky('dusk') + L.stars(295, 16, 140) + L.peaks(290, '#5a3f72', 7, 5, 60) + L.land(310, '#b98a7a', 3, 14) + ridgeArmy(340, 17, 20, 0.8) + L.land(344, '#c99560', 5, 10) + L.tent(400, 452, 2.2, '#f1e6cf', '#2f7a4a') + L.tent(150, 440, 1.2) + L.tent(660, 444, 1.3, '#e9dcc0', '#2f6f8b') + L.steps(250, 484, 6, 22, -4, P.sand4, 1.2) + L.steps(470, 486, 6, 22, 4, P.sand4, 1.2);

  // ---------- 71. The fellow traveller ----------
  S.hms1 = () => road() + L.steps(120, 452, 12, 50, -2, P.sand4, 1.3) + L.steps(140, 474, 12, 50, -2, '#8a5a34', 1.3);
  S.hms2 = () => L.sky('day') + L.sun(400, 90, 38) + L.land(280, '#e6cf9f', 3, 18) + L.town(296, 291, 6, [P.clay1, P.clay2, '#eedcb8'], 0, 30, 300, 26, 56) + L.palm(40, 300, 70, 4) + L.palm(310, 300, 60, -4) + L.house(620, 300, 80, 44, P.clay2, { win: true }) + L.palm(720, 300, 60, -4) + L.land(304, P.sand2, 5, 8)
    + Pth('M330 500 Q380 420 300 380 Q220 340 170 306 L196 304 Q260 336 340 372 Q440 420 470 500Z', '#f3e3bb') + Pth('M400 440 Q480 400 560 360 Q620 330 650 306 L672 308 Q650 340 590 372 Q520 410 450 470Z', '#f3e3bb')
    + L.steps(470, 430, 5, 34, -22, P.sand4, 1.2) + L.steps(486, 446, 5, 34, -22, '#8a5a34', 1.2) + L.shrub(120, 440, 1, 3) + L.shrub(700, 450, 1, 5);

  // ---------- 99. The farm ----------
  const rowsGreen = (y0, y1, cnt, c1 = '#5fa57c', c2 = '#4a8a64') => Array.from({ length: cnt }, (_, i) => { const y = y0 + ((y1 - y0) / cnt) * i, h = (y1 - y0) / cnt; return R(0, y, 800, h + 1, i % 2 ? c1 : c2); }).join('');
  S.mzr1 = () => L.sky('day') + L.sun(130, 90, 36) + L.cloud(560, 80, 1) + L.land(290, '#cfe0b0', 3, 16) + L.house(560, 316, 150, 80, '#ead2aa', { win: true, winAt: 0.75, doorAt: 0.3 }) + L.palm(740, 318, 110, -6) + L.palm(500, 318, 90, 5) + rowsGreen(320, 500, 9)
    + L.grass(0, 400, 80, 40, 3, '#3d8262') + L.grass(0, 470, 86, 46, 5, '#2a634a') + donkey(250, 420, 1.3, false, '#b9a48a');
  S.mzr2 = () => L.sky('day') + L.land(200, '#cfe0b0', 3, 16) + rowsGreen(230, 500, 8) + L.grass(0, 330, 86, 44, 3, '#3d8262') + E(400, 440, 190, 34, '#c9995a') + L.sack(380, 440, 1.1, '#6a2f4e') + [[460, 436, 1], [496, 444, 1], [530, 434, 1], [476, 420, 1], [512, 418, 1], [446, 452, 1], [540, 452, 1]].map(([x, y]) => coin(x, y, true)).join('') + L.grass(0, 500, 86, 40, 7, '#2a634a');

  // ---------- 11. Ibrahim's guests ----------
  S.mhm1 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(200, 90, 1) + L.peaks(300, P.rock1, 9, 5, 70) + L.land(320, '#e6cf9f', 3, 18) + L.land(380, P.sand2, 5, 10) + tree(620, 440, 1.6, P.leaf2, null) + L.tent(330, 446, 2.4, '#f1e6cf', P.terra) + L.land(450, P.sand3, 7, 6)
    + Pth('M330 500 Q340 470 330 448 L344 448 Q370 470 400 500Z', '#f3e3bb') + L.jug(480, 470, 0.9) + sheep(120, 440, 0.8) + cow(190, 452, 0.8, true);
  S.mhm2 = () => R(0, 0, 800, 500, '#e9dcc0') + Pth('M0 0 L400 -120 L800 0 L800 90 L400 20 L0 90Z', P.terra) + R(0, 340, 800, 160, '#c9995a') + Pth('M110 480 L220 350 L580 350 L690 480Z', '#efe2c4') + Pth('M140 468 L234 362 L566 362 L660 468Z', 'none', `stroke="${P.terra}" stroke-width="3"`)
    + E(400, 420, 130, 26, '#b98d3a') + E(400, 414, 116, 20, P.gold) + Pth('M320 412 Q340 350 400 346 Q470 350 480 412Z', '#a8643a') + Pth('M340 404 Q360 366 400 362 Q430 364 448 384 Q420 372 390 380 Q360 388 340 404Z', '#c98a52')
    + L.loaf(250, 400, 0.8) + L.loaf(550, 400, 0.8) + L.loaf(280, 444, 0.8) + L.loaf(520, 444, 0.8) + L.bowl(400, 462, 0.7, P.clay3);

  // ---------- 10. Ibrahim and the four birds ----------
  const eagle = (x, y, s = 1, flip = false) => G(x, y, s, `<path d="M-40 -20 L-66 -6 L-60 10 L-36 -4Z" fill="#5a3d28"/><ellipse cx="-6" cy="-22" rx="34" ry="20" fill="#6a4a30"/><path d="M-24 -30 Q-4 -62 26 -40 Q6 -24 -2 -12Z" fill="#4a3220"/><circle cx="26" cy="-40" r="13" fill="#f4f1ea"/><path d="M36 -42 L54 -36 L38 -30Z" fill="#e6b450"/><circle cx="29" cy="-43" r="2.2" fill="#1a1410"/><path d="M-10 -4 v14 M4 -4 v14" stroke="#e6b450" stroke-width="3.5"/>`, flip);
  const rooster = (x, y, s = 1, flip = false) => G(x, y, s, `<path d="M-30 -24 Q-62 -64 -34 -70 Q-50 -44 -20 -34Z" fill="#2a634a"/><path d="M-28 -22 Q-54 -50 -44 -66 Q-36 -40 -16 -32Z" fill="#b9573d"/><ellipse cx="-4" cy="-24" rx="28" ry="18" fill="#c9773a"/><path d="M12 -30 Q20 -58 28 -56 L30 -28Z" fill="#c9773a"/><circle cx="26" cy="-58" r="11" fill="#d98a4e"/><path d="M18 -68 q4 -10 8 0 q4 -10 8 0 q4 -8 6 2 l-22 2Z" fill="#d4472a"/><path d="M36 -58 L48 -54 L36 -50Z" fill="#e6b450"/><path d="M30 -48 q4 10 -4 12Z" fill="#d4472a"/><circle cx="29" cy="-60" r="2" fill="#1a1410"/><path d="M-8 -6 v16 M6 -6 v16" stroke="#e6b450" stroke-width="3.5"/>`, flip);
  const duck = (x, y, s = 1, flip = false) => G(x, y, s, `<ellipse cx="-4" cy="-16" rx="32" ry="17" fill="#f4f1ea"/><path d="M-34 -18 l-14 -10 l6 16Z" fill="#e6e0d2"/><path d="M14 -22 Q18 -46 28 -46 L30 -20Z" fill="#f4f1ea"/><circle cx="28" cy="-48" r="11" fill="#3d8262"/><path d="M36 -50 h16 q4 4 0 7 h-16Z" fill="#f0a030"/><circle cx="31" cy="-51" r="2" fill="#1a1410"/><path d="M-6 0 l-6 8 h12Z M8 0 l-6 8 h12Z" fill="#f0a030"/>`, flip);
  const peacock = (x, y, s = 1, flip = false) => G(x, y, s, `<path d="M-10 -20 Q-110 -30 -150 20 Q-90 0 -10 -6Z" fill="#2a8a6a"/>` + [[-130, 12], [-104, 0], [-78, -6], [-52, -10]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="8" fill="#e6b450"/><circle cx="${cx}" cy="${cy}" r="4" fill="#2f6f8b"/>`).join('') + `<ellipse cx="0" cy="-20" rx="24" ry="16" fill="#1f6f9b"/><path d="M12 -28 Q16 -66 26 -66 L28 -24Z" fill="#1f6f9b"/><circle cx="26" cy="-70" r="9" fill="#2580b0"/><path d="M33 -72 L44 -68 L33 -65Z" fill="#e6b450"/><circle cx="28" cy="-72" r="1.8" fill="#1a1410"/><path d="M22 -78 l-2 -12 M26 -79 l0 -13 M30 -78 l2 -12" stroke="#1f6f9b" stroke-width="2"/><circle cx="20" cy="-91" r="2.5" fill="#e6b450"/><circle cx="26" cy="-93" r="2.5" fill="#e6b450"/><circle cx="32" cy="-91" r="2.5" fill="#e6b450"/><path d="M-4 -4 v14 M8 -4 v14" stroke="#8a6a44" stroke-width="3"/>`, flip);
  const meadow = () => L.sky('day') + L.sun(650, 90, 38) + L.cloud(190, 90, 1) + L.peaks(300, P.rock1, 4, 5, 80) + L.land(320, '#cfe0b0', 3, 18) + L.land(390, P.leaf1, 6, 12);
  S.prn1 = () => L.sky('day') + L.sun(650, 90, 38) + L.cloud(200, 90, 1.1) + L.sea(240, [P.sea1, P.sea2, P.sea3], 6, 110, 40) + fish(250, 336, 1.3, '#c9d8dc') + fish(440, 352, 1.1, '#f0c040', true) + L.land(384, P.sand1, 4, 16) + L.land(444, P.sand2, 7, 10)
    + rocks([[570, 424, 26], [612, 440, 18]], '#8f857c') + L.shrub(120, 454, 1.1, 3) + L.steps(250, 484, 7, 34, -6, P.sand4, 1.2);
  S.prn2 = () => meadow() + peacock(300, 450, 1.5) + duck(450, 466, 1.4) + rooster(580, 452, 1.4) + eagle(712, 444, 1.5, true) + L.land(488, P.leaf2, 9, 4);
  const hill = (x, y, r, c) => Pth(`M${x - r} ${y + 80} Q${x} ${y - r} ${x + r} ${y + 80}Z`, c);
  S.prn3 = () => L.sky('day') + L.cloud(200, 80, 1) + L.cloud(620, 110, 0.9) + [[60, 250, 70], [170, 232, 86], [290, 252, 74], [410, 228, 92], [530, 250, 76], [650, 234, 84], [750, 254, 66]].map(([x, y, r], i) => hill(x, y, r, i % 2 ? P.rock1 : P.rock2)).join('')
    + L.land(324, '#cfe0b0', 3, 14) + [[130, 350, 80], [400, 340, 96], [670, 350, 80]].map(([x, y, r]) => hill(x, y, r, '#8aa878')).join('') + L.land(414, P.leaf1, 6, 10) + mat(400, 490, 260, P.terra) + L.bowl(340, 466, 0.7, P.clay3) + L.bowl(460, 466, 0.7, P.clay3, false) + pits(438, 482, 440, 448, 3, 10, 0.5);
  S.prn4 = () => meadow() + mat(400, 492, 320, P.terra) + L.bowl(330, 470, 0.9, P.clay3) + L.bowl(470, 470, 0.9, P.clay3, false) + pits(440, 500, 440, 450, 3, 12, 0.6) + rooster(170, 452, 1.2) + peacock(330, 440, 1.1) + duck(540, 456, 1.1, true) + eagle(660, 446, 1.2, true)
    + [[250, 300], [400, 260], [560, 300], [330, 360], [480, 350]].map(([x, y], i) => bigStar(x, y, 1.2, i)).join('') + L.flock(400, 140, 5, 6, 120, 1);

  // ---------- 27. Dawud: the sling, and the Ark ----------
  S.jlt3 = () => L.sky('day') + L.sun(130, 90, 36) + L.peaks(300, P.rock1, 6, 5, 80) + L.land(320, '#cfe0b0', 3, 18) + sheep(600, 376, 0.7) + sheep(660, 388, 0.7, true) + sheep(540, 394, 0.65, false, '#e6e0d2') + L.land(400, P.leaf1, 6, 12)
    + Pth('M0 470 Q400 430 800 470 L800 500 L0 500Z', P.sand2) + L.sack(250, 474, 0.9, '#8a5a34') + `<path d="M330 456 Q380 408 430 452 Q470 484 520 434" stroke="${P.wood4}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="430" cy="456" rx="30" ry="12" fill="${P.wood2}"/>` + L.glow(430, 444, 50, '#fff3c4', 0.8) + E(430, 448, 15, 11, '#8f857c') + E(426, 445, 6, 4, '#bdbac0');
  S.jlt4 = () => L.sky('dawn') + L.sun(400, 250, 60) + L.peaks(330, '#5a3f72', 2, 4, 80) + L.land(350, '#8a5a6a', 3, 16) + L.town(366, 312, 7, ['#c79a80', '#b98a7a'], 0, 0, 800, 30, 56) + L.land(370, '#c99560', 5, 8) + L.glow(400, 400, 200, '#fff3c4', 0.7)
    + G(400, 460, 2.2, `<rect x="-66" y="-30" width="132" height="5" rx="2" fill="${P.wood4}"/><rect x="-50" y="-40" width="100" height="40" rx="4" fill="${P.wood2}"/><rect x="-54" y="-46" width="108" height="10" rx="3" fill="${P.gold}"/><rect x="-50" y="-22" width="100" height="5" fill="${P.gold}"/><circle cx="-36" cy="-10" r="4" fill="${P.gold}"/><circle cx="36" cy="-10" r="4" fill="${P.gold}"/>`)
    + L.land(490, '#b07e48', 8, 3) + [[270, 330], [530, 320], [400, 280]].map(([x, y], i) => bigStar(x, y, 1.3, i)).join('');

  // ---------- 110. Luqman: a ship on the deep sea ----------
  S.lqm4 = () => L.sky('dawn') + L.sun(400, 240, 60) + L.sea(270, ['#4a6f8f'], 4, 140, 0) + L.boat(400, 372, 1.5) + L.sea(366, [P.sea2, P.sea3, P.sea4], 6, 120, 44) + L.flock(580, 150, 5, 5, 80, 1);

  // ====================== batch 5: seven stories for the older children ======================
  const pebbles = (pts, c = '#7d7a80') => pts.map(([x, y, r = 6]) => E(x, y, r, r * 0.7, c)).join('');
  const wheat = (x0, x1, y, seed, h = 46, c = '#d9a94a') => L.grass(x0, y, Math.round((x1 - x0) / 10), h, seed, c);
  const ram = (x, y, s = 1, flip = false) => G(x, y, s, sheep(0, 0, 1) + `<path d="M24 -38 q-12 -12 -2 -20 q14 -6 16 8 q0 8 -8 6" stroke="#b9a48a" stroke-width="5" fill="none" stroke-linecap="round"/>`, flip);

  // ---------- 3. The two brothers and the crow ----------
  const crow = (x, y, s = 1, flip = false, down = false) => G(x, y, s, `<ellipse cx="-4" cy="-20" rx="30" ry="15" fill="#17131a"/><path d="M-28 -22 L-60 -10 L-52 -2 L-26 -12Z" fill="#17131a"/>` + (down ? `<path d="M16 -24 Q30 -22 34 -6 L22 -10Z" fill="#17131a"/><circle cx="32" cy="-6" r="10" fill="#17131a"/><path d="M36 0 L42 14 L30 4Z" fill="#3a3440"/><circle cx="35" cy="-8" r="1.8" fill="#e9e4d8"/>` : `<path d="M14 -26 Q22 -46 30 -44 L28 -20Z" fill="#17131a"/><circle cx="28" cy="-46" r="10" fill="#17131a"/><path d="M36 -48 L52 -44 L36 -40Z" fill="#3a3440"/><circle cx="31" cy="-48" r="1.8" fill="#e9e4d8"/>`) + `<path d="M-8 -6 v16 M4 -6 v16" stroke="#3a3440" stroke-width="3"/>`, flip);
  const sheaf = (x, y, s = 1, c = '#d9a94a') => G(x, y, s, [-24, -14, -5, 5, 14, 24].map((a) => `<g transform="rotate(${a})"><path d="M0 0 L0 -70" stroke="${c}" stroke-width="4"/><ellipse cx="0" cy="-78" rx="5" ry="13" fill="${c}"/></g>`).join('') + `<rect x="-12" y="-30" width="24" height="7" rx="3" fill="${P.wood3}"/>`);
  const altar = (x, y, s = 1) => G(x, y, s, `<path d="M-60 0 L-50 -34 L50 -34 L60 0Z" fill="#8f857c"/><path d="M-50 -34 L-44 -46 L44 -46 L50 -34Z" fill="#a39a90"/><path d="M-30 0 v-34 M10 0 v-34 M-52 -17 h104" stroke="#6f665e" stroke-width="2"/>`);
  S.hbl1 = () => L.sky('day') + L.sun(400, 90, 38) + L.cloud(180, 90, 1) + L.cloud(620, 120, 0.9) + L.peaks(300, P.rock1, 4, 5, 80) + L.land(320, '#cfe0b0', 3, 18) + R(0, 372, 372, 128, '#c9a04a') + wheat(0, 372, 420, 3, 50) + wheat(0, 372, 468, 5, 56)
    + Pth('M400 500 L400 372 Q600 344 800 372 L800 500Z', P.leaf1) + Pth('M350 500 Q384 430 368 372 L404 372 Q424 430 440 500Z', '#e6cf9f') + sheep(540, 426, 0.9) + sheep(650, 446, 1, true) + sheep(730, 416, 0.8, false, '#e6e0d2') + ram(590, 488, 1.1) + wheat(0, 360, 504, 7, 50);
  S.hbl2 = () => L.sky('day') + L.cloud(200, 100, 1.2) + L.peaks(330, P.rock1, 6, 5, 70) + Pth('M0 500 L0 420 Q400 250 800 420 L800 500Z', '#b9c890') + Pth('M560 0 L640 0 L700 392 L500 392Z', '#fff3c4', 'opacity=".4"') + L.glow(600, 340, 130, '#ffe08a', 0.75)
    + altar(220, 404, 1.3) + sheaf(220, 346, 0.62, '#b99a5a') + altar(600, 396, 1.3) + ram(596, 338, 0.9) + L.grass(0, 504, 86, 36, 3, P.leaf2);
  S.hbl3 = () => L.sky('storm') + L.cloud(220, 110, 2.4, '#2a2e3a', 0.9, '') + L.cloud(600, 140, 2.6, '#22262f', 0.9, '') + L.peaks(330, '#3a3f4c', 6, 5, 70) + Pth('M0 500 L0 420 Q400 280 800 420 L800 500Z', '#5a6050') + burnt(640, 400, 1.3) + rocks([[300, 430, 30], [350, 444, 18], [250, 446, 14]], '#4a4a50') + L.steps(420, 462, 7, 44, 5, '#33382f', 1.3);
  S.hbl4 = () => L.sky('dusk') + L.peaks(330, '#5a3f72', 6, 5, 70) + Pth('M0 500 L0 350 Q400 270 800 350 L800 500Z', '#8a7a5a') + burnt(660, 330, 1.1) + E(440, 372, 74, 16, '#5a4a38') + Pth('M476 372 Q526 322 580 372Z', '#6a5844') + crow(350, 356, 1.7, false, true) + L.land(450, '#7a6a4c', 7, 6) + rocks([[150, 440, 22], [190, 452, 12], [640, 446, 16]], '#6a5a44') + L.land(488, '#6a5a44', 9, 4);
  S.hbl5 = () => L.sky('dawn') + L.sun(400, 260, 56) + L.peaks(330, '#5a3f72', 3, 5, 70) + L.land(350, '#8a6a7a', 3, 14) + L.land(400, '#a9b890', 6, 10) + L.glow(400, 410, 130, '#fff3c4', 0.7) + `<path d="M400 474 Q398 430 400 392" stroke="${P.leaf3}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M400 424 Q368 408 358 380 Q392 388 400 424Z M400 406 Q432 390 444 360 Q408 370 400 406Z" fill="${P.leaf1}"/>` + L.land(470, '#8aa070', 8, 4) + L.flock(580, 150, 5, 5, 80, 1);

  // ---------- 14. Ibrahim's dream ----------
  const mina = (c = '#b79a8a') => Pth('M0 500 L0 270 L140 190 L280 280 L400 220 L540 290 L680 210 L800 270 L800 500Z', c);
  S.zbh1 = () => L.sky('night') + L.stars(311, 90, 300) + L.moon(640, 90, 26) + mina('#141838') + L.land(380, '#1b1838', 4, 14) + L.glow(400, 400, 150, '#ffe08a', 0.3) + L.tent(400, 456, 2.3, '#3a3660', '#6a5a8a') + L.land(474, '#0f1230', 6, 8);
  S.zbh2 = () => L.sky('dawn') + L.sun(560, 240, 50) + mina('#6b5178') + L.land(360, '#b98a7a', 3, 10) + Pth('M290 500 Q420 430 396 380 Q386 350 430 330 L450 332 Q424 352 444 384 Q476 430 430 500Z', '#e6c9a0') + L.steps(336, 484, 5, 14, -26, '#5a3f38', 1.4) + L.steps(376, 490, 5, 14, -26, '#7a5548', 1) + L.shrub(640, 440, 1.1, 3) + L.shrub(120, 420, 1, 5);
  S.zbh3 = () => L.sky('day') + L.sun(140, 90, 38) + mina() + L.land(350, '#e6cf9f', 3, 10) + L.land(420, P.sand2, 6, 8)
    + [[200, 424, 0.8], [400, 444, 1], [600, 424, 0.8]].map(([x, y, s]) => G(x, y, s, `<ellipse cx="0" cy="0" rx="64" ry="13" fill="#cdb07a"/><rect x="-18" y="-92" width="36" height="92" fill="#8f857c"/><rect x="-23" y="-98" width="46" height="10" fill="#a39a90"/>`)).join('')
    + pebbles([[330, 462, 7], [352, 474, 6], [372, 458, 6], [430, 468, 7], [452, 456, 6], [470, 476, 7], [300, 484, 6], [500, 488, 6], [396, 486, 7], [416, 480, 5], [342, 490, 5], [468, 492, 5]]);
  S.zbh4 = () => L.sky('day') + L.sun(400, 80, 44, '#fff0a8') + Pth('M310 0 L490 0 L640 430 L200 430Z', '#fff3c4', 'opacity=".3"') + mina() + Pth('M0 500 L0 420 Q400 300 800 420 L800 500Z', '#d9c08f') + L.glow(420, 330, 150, '#ffe08a', 0.7) + ram(420, 378, 1.8) + rocks([[220, 410, 34], [262, 426, 18]], '#8f857c') + L.shrub(650, 410, 1.1, 3) + L.land(470, '#c9a878', 7, 6);
  S.zbh5 = () => L.sky('day') + L.sun(650, 80, 36) + mina() + L.land(330, '#e6cf9f', 3, 10) + [[90, 362, 0.9], [230, 358, 0.9], [370, 364, 0.9], [510, 358, 0.9], [650, 362, 0.9], [760, 366, 0.8]].map(([x, y, s]) => L.tent(x, y, s, '#f4f1ea', '#2f7a4a')).join('') + L.land(382, P.sand2, 6, 8)
    + [[160, 444, 1.4], [400, 456, 1.6], [640, 444, 1.4]].map(([x, y, s]) => L.tent(x, y, s, '#f4f1ea', P.terra)).join('') + L.land(472, P.sand3, 8, 5) + sheep(280, 490, 0.8) + sheep(530, 494, 0.8, true);

  // ---------- 39. Dhul-Qarnayn and the iron wall ----------
  const twoMts = (c1, c2) => Pth('M0 500 L0 150 L110 70 L230 130 L330 400 L330 500Z', c1) + Pth('M800 500 L800 140 L700 60 L570 130 L470 400 L470 500Z', c1) + Pth('M110 70 L230 130 L330 400 L250 300 L180 180Z', c2) + Pth('M700 60 L570 130 L470 400 L540 300 L620 170Z', c2);
  const ironWall = (rows, hot) => { let s = ''; for (let r = 0; r < rows; r++) { const y = 400 - (r + 1) * 30, half = 74 + (r + 1) * 11.5; for (let x = 400 - half; x < 400 + half - 1; x += 29) s += R(Math.round(x), y, 27, 28, hot ? (r % 2 ? '#d4572a' : '#b9432a') : (r % 2 ? '#5a5560' : '#4a4650'), 'rx="2"'); } return s; };
  const village = (lit) => L.land(400, '#cfe0b0', 3, 8) + L.town(440, 325, 6, [P.clay1, P.clay2], lit, 60, 320, 26, 50) + [[520, 448, 0.6], [600, 452, 0.7], [690, 446, 0.6]].map(([x, y, s]) => hut(x, y, s)).join('') + L.land(450, P.leaf1, 6, 6) + rowsGreen(470, 500, 2);
  S.zul1 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(560, 90, 1.1) + L.peaks(290, P.rock1, 8, 6, 90) + L.land(310, '#cfe0b0', 3, 16) + ridgeArmy(350, 13, 22, 0.9) + L.land(354, P.sand1, 5, 10) + Pth('M300 500 Q380 420 360 354 L392 354 Q440 420 500 500Z', '#f3e3bb') + L.camel(200, 444, 0.9) + L.camel(610, 454, 1, P.rock3) + L.land(490, P.sand3, 8, 4);
  S.zul2 = () => L.sky('dusk') + L.sun(400, 300, 70, '#ffb060') + L.land(300, '#5a3f52', 3, 10) + Pth('M0 320 Q400 290 800 320 L800 424 Q400 444 0 424Z', '#3a2f3a') + Pth('M270 326 Q400 314 530 326 L600 404 Q400 418 200 404Z', '#e08a50', 'opacity=".45"') + `<path class="ripple" d="M300 360 q25 -8 50 0 q25 8 50 0" stroke="#f0c090" stroke-width="2.5" fill="none"/><path class="ripple" d="M430 388 q25 -8 50 0" stroke="#f0c090" stroke-width="2.5" fill="none"/>`
    + L.land(428, '#4a3540', 6, 8) + L.grass(20, 444, 10, 90, 3, '#2a2430') + L.grass(660, 448, 12, 100, 5, '#2a2430') + [[130, 474, 0.9], [250, 484, 0.8]].map(([x, y, s]) => hut(x, y, s, '#3a2c34', '#241c24')).join('') + L.land(490, '#30242c', 8, 4);
  S.zul3 = () => L.sky('dawn') + L.glow(400, 300, 330, '#ffd070', 0.5) + L.sun(400, 300, 90, '#ffe08a') + L.land(300, '#d9a070', 3, 6) + L.land(360, '#e0b080', 5, 5) + L.land(430, '#c99560', 8, 4) + L.steps(120, 470, 9, 60, -2, '#8a5a34', 1.2) + pebbles([[300, 400, 8], [520, 416, 6], [640, 388, 7], [180, 380, 5]], '#a9775a');
  S.zul4 = () => L.sky('day') + L.cloud(400, 90, 1.2) + L.peaks(330, '#8a86a0', 5, 6, 60) + twoMts('#7d6a72', '#94808a') + village(0);
  S.zul5 = () => L.sky('dusk') + L.peaks(330, '#5a3f72', 5, 6, 60) + ironWall(5, true) + L.glow(400, 330, 210, '#ff9a40', 0.55) + twoMts('#4a3d4a', '#5a4a58') + L.land(400, '#6a5548', 3, 8) + L.fire(300, 444, 0.6) + L.fire(500, 444, 0.6) + L.fire(400, 456, 0.5)
    + [[190, 474], [610, 474]].map(([x, y], i) => G(x, y, 1.2, `<path d="M-40 0 L-30 -34 L20 -24 L44 -10 L20 0Z" fill="${P.wood2}"/><path d="M-30 -34 L20 -24 L20 0 L-40 0Z" fill="#8a5a44" opacity=".6"/><rect x="40" y="-13" width="26" height="6" fill="#4a4650"/>`, i === 1)).join('') + [[110, 492], [146, 496], [660, 492], [696, 496]].map(([x, y]) => R(x, y - 16, 30, 16, '#4a4650', 'rx="2"')).join('');
  S.zul6 = () => L.sky('dawn') + L.sun(400, 100, 40) + L.peaks(330, '#5a3f72', 5, 6, 60) + ironWall(9, false) + [338, 278, 218, 158].map((y) => R(180, y, 440, 3, '#c9773a', 'opacity=".8"')).join('') + twoMts('#7d6a72', '#94808a') + village(0.4) + sheep(420, 474, 0.6) + sheep(470, 482, 0.6, true);

  // ---------- 47. The migrants and the king of Habasha ----------
  const court = () => room('#6a4a3a', '#4a3226') + [110, 250, 550, 690].map((x) => R(x - 16, 40, 32, 340, '#8a6a4a') + R(x - 24, 30, 48, 14, '#b98d3a') + R(x - 24, 368, 48, 12, '#b98d3a')).join('') + Pth('M330 500 L372 380 L428 380 L470 500Z', '#8a2f3a') + throne(400, 380, 0.9);
  S.hbs1 = () => L.sky('dawn') + L.sun(620, 230, 50) + L.sea(270, ['#4a6f8f'], 4, 140, 0) + Pth('M0 272 Q120 232 260 262 Q340 250 420 272Z', '#3d6a52') + L.boat(300, 372, 1.3) + L.boat(560, 350, 0.9) + L.sea(366, [P.sea2, P.sea3, P.sea4], 6, 120, 44) + L.flock(200, 140, 5, 5, 80, 1);
  S.hbs2 = () => L.sky('day') + L.sun(650, 90, 38) + L.cloud(200, 90, 1.2) + L.peaks(290, '#6a8a7a', 4, 5, 110) + L.land(310, '#8fc08a', 3, 22) + acacia(120, 352, 1) + acacia(700, 348, 1.1) + L.land(360, P.leaf1, 5, 14) + [[250, 434, 1], [420, 424, 1.2], [600, 440, 1]].map(([x, y, s]) => hut(x, y, s, '#c9a878', '#8a6a44')).join('') + L.land(444, P.leaf2, 7, 8) + goat(160, 484, 0.8) + L.jug(700, 488, 0.9) + L.grass(300, 504, 20, 30, 3, P.leaf3);
  S.hbs3 = () => court() + G(180, 474, 1.3, box) + bolts(640, 474, 1) + [[540, 490], [596, 496]].map(([x, y]) => Pth(`M${x - 40} ${y} q10 -18 40 -16 q30 -2 40 16Z`, '#a8643a')).join('') + L.sack(262, 488, 0.8);
  S.hbs4 = () => court() + Pth('M360 0 L440 0 L530 500 L270 500Z', '#fff3c4', 'opacity=".14"') + scroll(240, 456, 1.3, -8) + scroll(570, 460, 1.2, 10) + L.glow(400, 464, 80, '#fff3c4', 0.6) + `<path d="M356 474 L444 458" stroke="${P.wood2}" stroke-width="5" stroke-linecap="round"/><path d="M420 462 l12 -13" stroke="${P.wood2}" stroke-width="3" stroke-linecap="round"/>`;

  // ---------- 49. The journey to Ta'if ----------
  const grapes = (x, y, s = 1, c = '#6a2f6e') => G(x, y, s, [[0, 0], [-10, 0], [10, 0], [-5, 9], [5, 9], [-15, 9], [15, 9], [0, 18], [-10, 18], [10, 18], [-5, 27], [5, 27], [0, 36]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="6" fill="${c}"/>`).join('') + `<path d="M0 -6 v-12" stroke="${P.wood3}" stroke-width="3"/><path d="M0 -14 q14 -12 24 -2 q-12 8 -24 2Z" fill="${P.leaf2}"/>`);
  const vine = (x0, x1, y) => { let s = `<path d="M${x0} ${y} ` + Array.from({ length: Math.ceil((x1 - x0) / 80) }, () => 'q20 -16 40 0 t40 0').join(' ') + `" stroke="${P.wood3}" stroke-width="5" fill="none"/>`; for (let x = x0 + 20, i = 0; x < x1; x += 40, i++) s += `<path d="M${x} ${y - 4} q-16 -18 -2 -30 q18 8 2 30Z" fill="${i % 2 ? P.leaf2 : P.leaf1}"/>` + (i % 3 === 1 ? grapes(x + 10, y + 14, 0.7) : ''); return s; };
  S.tyf1 = () => L.sky('day') + L.sun(130, 90, 38) + L.peaks(280, P.rock1, 6, 5, 110) + Pth('M300 500 L300 310 Q520 200 800 250 L800 500Z', '#9aa878') + L.town(266, 331, 6, [P.clay1, '#eedcb8', P.clay2], 0, 520, 790, 26, 54) + [500, 560, 640, 720, 780].map((x, i) => tree(x, 292 + (i % 2) * 8, 0.5, P.leaf2, i % 2 ? '#7a3d8a' : null, i + 1)).join('') + L.land(330, '#d9c08f', 3, 18)
    + Pth('M100 500 Q260 440 330 380 Q420 320 560 286 L580 292 Q460 334 380 398 Q320 450 260 500Z', '#f3e3bb') + L.steps(190, 474, 6, 30, -22, P.sand4, 1.2) + L.shrub(620, 440, 1.1, 3) + L.shrub(80, 420, 1, 5);
  S.tyf2 = () => L.sky('dusk') + L.town(300, 341, 8, ['#7a5b7c', '#6b5178', '#5a4470'], 0.2, 0, 800, 40, 90) + L.land(304, '#8f6a58', 3, 6) + Pth('M240 500 Q360 400 380 304 L420 304 Q440 400 560 500Z', '#b98a7a')
    + pebbles([[330, 420, 9], [372, 396, 7], [430, 430, 10], [404, 470, 12], [470, 460, 8], [350, 462, 8], [300, 484, 10], [500, 488, 9], [392, 350, 6], [420, 372, 6], [200, 470, 9], [610, 466, 8], [150, 440, 7], [660, 430, 7]], '#5a4a50') + L.steps(384, 484, 6, 5, -26, '#5a3f38', 1.1) + sandal(462, 404, 30);
  S.tyf3 = () => L.sky('dusk') + L.peaks(300, '#5a3f72', 6, 5, 90) + L.land(320, '#8f6a58', 3, 10) + [120, 300, 520, 700].map((x, i) => tree(x, 340, 0.8, P.leaf3, null, i + 2)).join('') + brickWall(400, 440, 800, 130, 0, '#c79a80') + vine(0, 800, 316) + vine(-30, 800, 352) + R(0, 440, 800, 60, '#7a5548') + Pth('M200 440 L600 440 L680 500 L120 500Z', '#5a3f38', 'opacity=".5"') + L.steps(330, 484, 3, 26, -4, '#3a2a24', 1.1);
  S.tyf4 = () => L.sky('dusk') + vine(0, 800, 60) + vine(-30, 800, 112) + R(0, 330, 800, 170, '#c79a80') + R(0, 318, 800, 18, '#a97a62') + [0, 1, 2, 3, 4].map((i) => `<line x1="${i * 180 + 60}" y1="336" x2="${i * 180 + 60}" y2="500" stroke="#a97a62" stroke-width="3"/>`).join('') + L.glow(400, 290, 160, '#fff3c4', 0.5) + E(400, 318, 130, 22, '#8a6a44') + E(400, 312, 116, 16, P.clay1) + grapes(356, 258, 1.5) + grapes(436, 266, 1.3, '#7a3d8a') + grapes(396, 276, 1.2, '#5a2a5e');
  S.tyf5 = () => L.sky('night') + L.stars(321, 90, 300) + L.moon(640, 90, 26) + nightHills() + L.steps(260, 480, 8, 40, -3, '#3a3660', 1.2);

  // ---------- 73. The brother and the heated iron ----------
  const brazier = (x, y, s = 1) => G(x, y, s, `<path d="M-70 -40 L70 -40 L50 0 L-50 0Z" fill="#4a4650"/><rect x="-78" y="-48" width="156" height="12" rx="5" fill="#5a5560"/><rect x="-44" y="0" width="8" height="26" fill="#3a3640"/><rect x="36" y="0" width="8" height="26" fill="#3a3640"/>` + [[-44, -52], [-14, -56], [18, -52], [46, -54]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="12" fill="#d4472a"/><circle cx="${cx}" cy="${cy - 2}" r="6" fill="#f0a030"/>`).join(''));
  S.aql1 = () => room('#5a4636', '#3b2a22') + windowArch(640, 250, 'day') + Pth('M596 250 L684 250 L600 500 L420 500Z', '#f6e7c4', 'opacity=".12"') + [[110, 474, 1.3], [204, 484, 1.2], [156, 424, 1.1], [296, 488, 1.1]].map(([x, y, s], i) => L.sack(x, y, s, i % 2 ? '#a88a5c' : '#b99a6b')).join('') + scales(480, 480, 0.8, 0) + G(690, 474, 1, box);
  S.aql2 = () => room('#2a1d18', '#1f1512') + L.glow(400, 290, 280, '#ff9a40', 0.5) + brazier(400, 400, 1.6) + `<g transform="translate(396 312) rotate(-24)"><rect x="-10" y="-6" width="150" height="12" rx="4" fill="#f0a030"/><rect x="-10" y="-6" width="64" height="12" rx="4" fill="#ffd070"/><rect x="140" y="-8" width="60" height="16" rx="5" fill="${P.wood3}"/></g>` + mat(150, 490, 200, '#6a2f4e');
  S.aql3 = () => L.sky('night') + L.stars(331, 40, 110) + R(0, 110, 800, 334, '#3a3050') + R(0, 100, 800, 14, '#2a2440') + L.door(400, 444, 150, 250, false) + R(0, 444, 800, 56, '#2a2440') + L.lamp(570, 444, 1) + L.glow(250, 462, 90, '#fff3c4', 0.4) + E(250, 480, 66, 12, '#8a6a44') + Pth('M194 476 Q250 420 306 476Z', '#d8c8a0') + `<circle cx="250" cy="446" r="6" fill="#b98d3a"/>`;
  S.aql4 = () => L.sky('day') + L.land(260, '#e6cf9f', 3, 10) + L.land(330, P.sand2, 5, 8) + L.grass(40, 424, 8, 150, 3, P.leaf2) + L.grass(650, 434, 9, 170, 5, P.leaf3) + L.land(420, P.sand1, 7, 6) + L.glow(430, 420, 130, '#fff3c4', 0.6) + L.ant(400, 444, 3.2) + `<path d="M446 432 q34 -22 60 4 q-30 14 -60 -4Z" fill="#d9a94a"/><path d="M450 432 q30 -8 54 4" stroke="#a9773f" stroke-width="2" fill="none"/>` + L.ant(180, 474, 1.2, true) + L.ant(640, 480, 1.1);

  // ---------- 97. The profit that was too much ----------
  const pouch = (x, y, s = 1, c = '#6a2f4e') => G(x, y, s, `<path d="M-34 0 Q-50 -40 -16 -58 L16 -58 Q50 -40 34 0Z" fill="${c}"/><path d="M-18 -58 Q0 -78 18 -58 Q0 -50 -18 -58Z" fill="${c}"/><rect x="-18" y="-62" width="36" height="7" rx="3" fill="${P.gold}"/>`);
  S.sud1 = () => room('#5a4636', '#3b2a22') + windowArch(160, 250, 'day') + Pth('M116 250 L204 250 L420 500 L200 500Z', '#f6e7c4', 'opacity=".12"') + mat(420, 456, 380, '#2f6f8b') + pouch(400, 436, 1.6) + [[484, 432], [516, 440], [504, 422], [544, 430], [326, 442]].map(([x, y]) => coin(x, y, true)).join('') + L.lamp(660, 386, 1.1);
  S.sud2 = () => L.sky('day') + L.sun(660, 90, 38) + L.land(280, '#e6cf9f', 3, 10) + L.town(300, 345, 7, [P.clay1, '#eedcb8', P.clay2], 0, 420, 800, 30, 70) + [440, 520, 610, 700, 770].map((x, i) => L.palm(x, 306, 70 + (i % 2) * 20, i % 2 ? 5 : -5)).join('') + Pth('M380 298 Q600 288 800 302 L800 332 Q600 318 380 328Z', P.sea1) + L.land(330, P.sand1, 5, 8)
    + [0, 1, 2, 3].map((i) => L.camel(120 + i * 130, 424 + (i % 2) * 8, 0.9, i % 2 ? P.rock3 : P.rock4) + L.sack(112 + i * 130, 375 + (i % 2) * 8, 0.36, '#8a5a34')).join('') + L.land(474, P.sand3, 8, 5);
  S.sud3 = () => room('#5a4636', '#3b2a22') + windowArch(640, 250, 'day') + mat(400, 456, 460, '#2f6f8b') + L.glow(300, 400, 100, '#fff3c4', 0.4) + pouch(300, 436, 1.6) + pouch(500, 436, 1.6, '#2a634a');
  S.sud4 = () => room('#5a4636', '#3b2a22') + windowArch(400, 240, 'day') + [[130, 474, 1.4, '#b99a6b'], [234, 484, 1.2, '#a88a5c'], [600, 478, 1.3, '#8a7a5c'], [694, 486, 1.1, '#9a8a6a']].map(([x, y, s, c]) => L.sack(x, y, s, c)).join('') + L.mill(400, 474, 1) + L.loaf(310, 492, 0.9) + L.loaf(490, 492, 0.9);

  // ====================== batch 6: prayer stories, and seven from the waiting list ======================
  const horse = (x, y, s = 1, flip = false, c = '#6a4a3a', cloth = null) => G(x, y, s, `<g fill="${c}"><rect x="-34" y="-34" width="7" height="34"/><rect x="-22" y="-34" width="7" height="34"/><rect x="18" y="-34" width="7" height="34"/><rect x="30" y="-34" width="7" height="34"/><ellipse cx="2" cy="-48" rx="42" ry="18"/><path d="M28 -54 L48 -94 L64 -86 L46 -40Z"/><path d="M46 -96 L78 -84 L80 -72 L56 -74Z"/><path d="M48 -98 l3 -11 l7 9Z"/><path d="M-38 -56 q-24 6 -20 44 q10 -20 22 -28Z"/></g><path d="M30 -58 L47 -94" stroke="#2a1d18" stroke-width="7" stroke-linecap="round"/><circle cx="66" cy="-85" r="2" fill="#1a1410"/>` + (cloth ? `<path d="M-22 -66 L22 -66 L27 -40 L-27 -40Z" fill="${cloth}"/><rect x="-27" y="-45" width="54" height="5" fill="${P.gold}"/><path d="M48 -90 L70 -80" stroke="${P.gold}" stroke-width="2.5"/>` : ''), flip);
  const boot = (x, y, r = 0, c = '#5a3a2a') => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-9 -36 L9 -36 L9 -10 L28 -5 Q33 0 28 5 L-9 5Z" fill="${c}"/><rect x="-10" y="-39" width="20" height="7" rx="2" fill="#8a5a34"/></g>`;

  // ---------- 112. Imam Reza's Eid prayer ----------
  const marwWall = (y, c = '#e7cfa6') => R(0, y - 150, 800, 150, c) + R(0, y - 162, 800, 14, P.clay3) + Array.from({ length: 14 }, (_, i) => R(i * 60 + 6, y - 178, 30, 18, P.clay3)).join('');
  S.eid1 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(560, 90, 1.1) + L.peaks(280, P.rock1, 9, 6, 100) + L.land(300, '#e6cf9f', 3, 18) + L.town(296, 412, 9, [P.clay1, '#eedcb8', P.clay2], 0, 420, 790, 30, 70) + R(410, 296, 390, 16, P.clay3) + palace(610, 300, 130, 84, '#f1dfbd', 4)
    + L.land(330, P.sand1, 5, 10) + Pth('M120 500 Q300 430 380 372 Q460 322 600 312 L612 320 Q480 338 420 390 Q360 450 300 500Z', '#f3e3bb') + L.camel(210, 404, 0.8) + L.camel(300, 380, 0.6, P.rock3) + scroll(620, 450, 1.3, -10) + L.land(490, P.sand3, 8, 4);
  S.eid2 = () => room('#3f2c22', '#2a1d18') + windowArch(610, 250, 'night') + L.lamp(150, 386, 1.2) + mat(390, 474, 340, '#2f6f8b') + scroll(330, 440, 1.2, -8) + scroll(460, 448, 1.1, 12);
  S.eid3 = () => L.sky('dawn') + L.sun(660, 120, 40) + marwWall(420) + L.door(400, 420, 130, 220, false) + R(0, 420, 800, 80, '#d9c08f')
    + [[90, 0], [200, 1], [600, 0], [710, 1]].map(([x, i]) => L.banner(x, 420, 150, i ? '#2f6f8b' : P.terra, 1.5)).join('')
    + horse(150, 478, 1.3, false, '#6a4a3a', P.terra) + horse(650, 478, 1.3, true, '#3a3038', '#2f6f8b') + horse(40, 452, 1, false, '#8a6a4a', '#7a3d6a') + horse(762, 452, 1, true, '#7a5a44', P.terra);
  S.eid4 = () => room('#9a7d62', '#6a5040') + openDoor(400, 380, 170, 280, 'dawn') + Pth('M315 380 L485 380 L640 500 L160 500Z', '#f6e7c4', 'opacity=".2"') + L.glow(400, 250, 200, '#fff3c4', 0.5)
    + staff(516, 380, 190, 8) + boot(246, 372, 0, '#3a2418') + boot(282, 374, 0, '#2f1c12') + L.steps(392, 396, 4, 4, 26, '#3b2a22', 1.5);
  S.eid5 = () => L.sky('day') + L.sun(400, 90, 44, '#fff0a8') + L.town(400, 512, 4, [P.clay1, P.clay2], 0, 250, 550, 60, 110) + lane('#dcc099', '#cdb088', '#ecd9b0') + laneDoors(false)
    + L.steps(392, 480, 5, 3, -17, '#b99a6b', 1.6) + [[250, 452, -70], [300, 474, 20], [520, 462, 80], [470, 486, -30], [580, 482, 110], [200, 486, 60]].map(([x, y, r], i) => boot(x, y, r, i % 2 ? '#4a3024' : '#5a3a2a')).join('')
    + horse(104, 470, 1.2, false, '#6a4a3a', P.terra) + horse(700, 470, 1.2, true, '#3a3038', '#2f6f8b') + L.flock(400, 170, 7, 9, 150, 1);
  S.eid6 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(200, 90, 1.1) + L.peaks(280, P.rock1, 9, 6, 90) + L.land(296, '#e6cf9f', 3, 10) + L.town(300, 422, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 380, 26, 60) + L.land(318, P.sand1, 5, 8)
    + [[400, 380, 300], [400, 430, 420], [400, 486, 560]].map(([x, y, w]) => mat(x, y, w, '#6f9a8f')).join('') + L.land(494, P.sand3, 8, 3);

  // ---------- shared pieces for the Karbala and Kufa stories ----------
  const camp = (y, xs, s = 1, fill = '#e9dcc0', stripe = P.terra, lit = 0) => xs.map((x, i) => (lit ? L.glow(x, y - 30 * s, 60 * s, '#ffcf6b', lit) : '') + L.tent(x, y + (i % 2) * 6, s * (i % 3 === 1 ? 1.1 : 1), fill, stripe)).join('');
  const shield = (x, y, r = 34, c = '#8a5a34') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.08}" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.72}" ry="${r * 0.78}" fill="none" stroke="${P.gold}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="${P.gold}"/>`;
  const arrow = (x, y, len = 60, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><line x1="0" y1="0" x2="0" y2="${-len}" stroke="${P.wood4}" stroke-width="3"/><path d="M-6 ${-len} L0 ${-len + 12} L6 ${-len} L0 ${-len - 6}Z" fill="#c9c6cf"/></g>`;
  const spear = (x, y, len = 150, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-2.5" y="${-len}" width="5" height="${len}" fill="${P.wood3}"/><path d="M-7 ${-len} L0 ${-len - 26} L7 ${-len}Z" fill="#c9c6cf"/></g>`;
  const karb = (kind, c1, c2, c3) => L.sky(kind) + L.land(300, c1, 3, 8) + L.land(380, c2, 6, 6) + L.land(470, c3, 8, 4);
  const cushions = (pts, cs = ['#7a3d4a', '#2f6f8b', '#8a6a2a', '#5a7a4a']) => pts.map(([x, y, r = 0], i) => `<ellipse transform="rotate(${r} ${x} ${y})" cx="${x}" cy="${y}" rx="34" ry="13" fill="${cs[i % cs.length]}"/><ellipse transform="rotate(${r} ${x} ${y})" cx="${x}" cy="${y - 4}" rx="28" ry="8" fill="#ffffff" opacity=".12"/>`).join('');
  const skin = (x, y, s = 1) => G(x, y, s, `<path d="M-40 -6 Q-46 -40 -10 -44 Q30 -48 40 -22 Q44 0 10 4 Q-30 8 -40 -6Z" fill="#6a4a3a"/><path d="M36 -26 q16 -8 22 4" stroke="#6a4a3a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-30 -20 Q0 -36 30 -22" stroke="#8a6a54" stroke-width="3" fill="none"/>`);
  const basin = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="46" ry="12" fill="#8a6a2a"/><ellipse cx="0" cy="-5" rx="46" ry="12" fill="${P.gold}"/><ellipse cx="0" cy="-5" rx="38" ry="8" fill="${P.sea1}"/>`);
  const ladder = (x, y, h, lean = 14) => `<g transform="translate(${x} ${y}) rotate(${lean})"><rect x="-13" y="${-h}" width="5" height="${h}" fill="${P.wood3}"/><rect x="9" y="${-h}" width="5" height="${h}" fill="${P.wood3}"/>` + Array.from({ length: Math.floor(h / 26) }, (_, i) => `<rect x="-13" y="${-18 - i * 26}" width="27" height="4" fill="${P.wood4}"/>`).join('') + `</g>`;
  const goose = (x, y, s = 1, flip = false) => G(x, y, s, `<ellipse cx="0" cy="-22" rx="30" ry="18" fill="#f4f1ea"/><path d="M-26 -26 L-46 -34 L-30 -14Z" fill="#e6e0d2"/><path d="M18 -30 Q30 -62 22 -80" stroke="#f4f1ea" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="24" cy="-84" r="9" fill="#f4f1ea"/><path d="M31 -86 L46 -82 L31 -78Z" fill="#f08a3c"/><circle cx="26" cy="-86" r="1.8" fill="#1a1410"/><path d="M-6 -4 v12 M8 -4 v12" stroke="#f08a3c" stroke-width="4"/>`, flip);

  // ---------- 113. The noon prayer of Ashura ----------
  S.ksh1 = () => karb('day', '#e6cf9f', P.sand2, P.sand3) + L.sun(130, 90, 38) + Pth('M520 300 Q660 288 800 296 L800 312 Q660 304 520 314Z', P.sea1) + [560, 640, 720, 780].map((x, i) => L.palm(x, 304, 60 + (i % 2) * 16, i % 2 ? 4 : -4)).join('') + ridgeArmy(376, 21, 12, 0.8, 440, 790) + camp(452, [90, 190, 290], 1.1);
  S.ksh2 = () => karb('dusk', '#8f6a58', '#7a5548', '#5a3f38') + L.sun(660, 250, 46, '#ffb060') + ridgeArmy(374, 23, 13, 0.85, 430, 790) + camp(452, [80, 180, 280], 1.1, '#cdb9a0', '#7a3d4a') + horse(400, 446, 1.1, false, '#e9e4d8', '#2f7a4a');
  S.ksh3 = () => L.sky('night') + L.stars(613, 110, 300) + L.moon(640, 90, 28, false) + L.land(330, '#141838', 3, 8) + L.land(400, '#1b1838', 6, 6) + camp(470, [130, 270, 400, 530, 670], 1.3, '#3a3660', '#6a5a8a', 0.5) + L.land(482, '#0f1230', 8, 4);
  S.ksh4 = () => karb('noon', '#e9d6ad', '#dcc391', '#cdb07a') + L.sun(400, 70, 52, '#fff0a8') + camp(372, [70, 150, 230], 0.7) + ridgeArmy(372, 27, 9, 0.7, 540, 790) + E(404, 446, 26, 7, '#8a6a44') + spear(400, 444, 190);
  S.ksh5 = () => karb('noon', '#e9d6ad', '#dcc391', '#cdb07a') + L.sun(400, 60, 46, '#fff0a8') + [[400, 430, 300], [400, 488, 440]].map(([x, y, w]) => mat(x, y, w, '#6f9a8f')).join('')
    + shield(330, 300, 44) + shield(470, 300, 44, '#6a4a3a') + [[318, 286, 60, -62], [344, 310, 54, -75], [458, 290, 60, 68], [484, 318, 52, 80], [396, 368, 58, 30], [250, 376, 56, -24], [560, 372, 56, 22]].map(([x, y, l, r]) => arrow(x, y, l, r)).join('');
  S.ksh6 = () => karb('dusk', '#8f6a58', '#7a5548', '#5a3f38') + L.sun(400, 290, 64, '#ffb060') + L.glow(400, 300, 260, '#ff9a40', 0.35) + camp(388, [80, 160], 0.7, '#cdb9a0', '#7a3d4a') + mat(400, 462, 240, '#2f7a4a') + E(400, 434, 12, 5, '#b99a6b') + L.banner(600, 440, 150, '#2f7a4a', 1.4) + L.flock(250, 140, 9, 6, 100, 1);

  // ---------- 114. Seven takbirs ----------
  const smat = (x, y, sc, c) => G(x, y, sc, mat(0, 0, 200, c));
  S.tkb1 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(200, 90, 1) + L.town(300, 733, 8, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 30, 60) + [60, 150, 660, 750].map((x, i) => L.palm(x, 310, 100, i % 2 ? 5 : -5)).join('') + L.land(306, P.sand1, 3, 6)
    + Pth('M300 500 Q380 420 372 306 L428 306 Q420 420 500 500Z', '#f3e3bb') + L.steps(392, 480, 6, 2, -28, P.sand4, 1.5);
  S.tkb2 = () => masjid() + niche(400, 392, 130, 210, '#b98d5c') + hangLamp(400, 120, 50) + smat(370, 410, 0.85, '#2f6f8b') + smat(506, 410, 0.45, '#7a3d6a') + [140, 270, 400, 530, 660].map((x) => mat(x, 470, 116, '#6f9a8f')).join('');
  S.tkb3 = () => masjid() + niche(400, 392, 130, 210, '#b98d5c') + [130, 220, 310, 400, 490, 580, 670].map((x, i) => hangLamp(x, 150 + Math.abs(i - 3) * 14, 60)).join('') + smat(370, 440, 0.85, '#2f6f8b') + smat(506, 440, 0.45, '#7a3d6a');
  S.tkb4 = () => masjid() + niche(250, 392, 130, 210, '#b98d5c') + [120, 250, 380].map((x) => mat(x, 480, 116, '#6f9a8f')).join('') + cradle(600, 470, 1.1);
  S.tkb5 = () => room('#3f2c22', '#2a1d18') + windowArch(610, 250, 'night') + L.lamp(130, 386, 1.2) + L.glow(360, 440, 200, '#ffcf6b', 0.18) + smat(220, 470, 0.85, '#2f6f8b') + [370, 480, 590].map((x, i) => smat(x, 470, 0.45, ['#7a3d6a', '#2f7a4a', '#b98d3a'][i])).join('');

  // ---------- 41. A child in the desert ----------
  const dryLand = () => L.sky('noon') + L.sun(640, 80, 46, '#fff0a8') + L.peaks(300, '#b79a8a', 7, 5, 70) + L.land(310, '#e9d6ad', 3, 10) + L.land(390, '#dcc391', 5, 6) + [[120, 430], [300, 446], [520, 436], [700, 452]].map(([x, y]) => `<path d="M${x} ${y} l30 12 l-14 16 l34 10" stroke="#b99a6b" stroke-width="2.5" fill="none"/>`).join('');
  S.hlm1 = () => dryLand() + burnt(110, 396, 0.8) + burnt(700, 400, 0.7) + L.camel(560, 440, 0.9, '#a08a78') + donkey(300, 458, 1.2, false, '#9a938c') + L.land(486, '#cdb07a', 8, 4);
  S.hlm3 = () => L.sky('night') + L.stars(641, 110, 300) + L.moon(660, 90, 26) + nightHills() + L.glow(300, 420, 150, '#ffcf6b', 0.5) + L.tent(300, 470, 2, '#4a4470', '#8a7aa8') + L.camel(560, 474, 1, '#3a3458', true) + E(470, 478, 26, 8, '#8a6a2a') + E(470, 474, 22, 6, '#f6f1e6');
  S.hlm4 = () => road() + L.dust(220, 420, 1.1) + donkey(170, 436, 0.7, false, '#a8a2a8') + donkey(90, 444, 0.6, false, '#8d8a90') + donkey(260, 448, 0.65, false, '#9a938c') + donkey(560, 470, 1.5, false, '#9a938c') + L.glow(560, 400, 110, '#fff3c4', 0.5);
  S.hlm5 = () => L.sky('dusk') + L.sun(140, 240, 50, '#ffb060') + L.peaks(300, '#6b5178', 7, 5, 70) + L.land(310, '#9aa878', 3, 12) + camp(352, [600, 690], 0.8, '#e9dcc0', P.terra) + L.land(366, '#8aa070', 5, 8)
    + [[150, 366, 1.1, 0], [260, 382, 1.3, 0], [380, 360, 1.1, 1], [470, 386, 1.3, 0], [330, 420, 1.2, 0], [200, 432, 1.1, 1]].map(([x, y, s, f]) => sheep(x, y, s, !!f)).join('') + L.land(470, '#7a9060', 8, 5);

  // ---------- 45. The meal for the kin ----------
  const sofra = () => room('#5a4636', '#3b2a22') + windowArch(640, 240, 'day') + Pth('M150 470 L240 350 L560 350 L650 470Z', '#e6dcc0') + Pth('M178 460 L254 360 L546 360 L622 460Z', 'none', `stroke="${P.terra}" stroke-width="3"`);
  const ring = [[200, 342, -8], [290, 334, 0], [400, 332, 0], [510, 334, 0], [600, 342, 6], [150, 390, -20], [650, 390, 20], [110, 440, -30], [690, 440, 30], [250, 486, 0], [400, 492, 0], [550, 486, 0]];
  S.dwt2 = () => sofra() + cushions(ring) + E(370, 408, 70, 18, '#8a6a2a') + E(370, 402, 62, 14, P.gold) + `<path d="M340 398 q20 -26 50 -12 q16 8 6 18 q-30 8 -56 -6Z" fill="#a8643a"/><rect x="388" y="386" width="26" height="7" rx="3" fill="#f1e2c0"/>` + L.bowl(490, 412, 1, brass, false) + E(490, 392, 20, 5, '#f6f1e6');
  S.dwt3 = () => room('#5a4636', '#3b2a22') + openDoor(400, 380, 150, 250, 'day') + Pth('M150 500 L230 420 L570 420 L650 500Z', '#e6dcc0') + cushions([[190, 420, 30], [300, 410, -40], [520, 412, 50], [620, 440, -20], [120, 470, 70]]) + L.steps(396, 470, 5, 2, -20, '#3b2a22', 1.4) + L.steps(430, 480, 5, 4, -21, '#3b2a22', 1.3);
  S.dwt4 = () => sofra() + cushions(ring) + Pth('M560 0 L640 0 L740 500 L600 500Z', '#fff3c4', 'opacity=".2"') + L.glow(650, 390, 90, '#fff3c4', 0.6) + E(370, 408, 70, 18, '#8a6a2a') + E(370, 402, 62, 14, P.gold);

  // ---------- 87. Water for the thirsty army ----------
  S.abt1 = () => L.sky('night') + L.stars(871, 110, 300) + L.moon(120, 90, 24) + nightHills() + well(400, 460, 0.9) + L.camel(170, 470, 1, '#3a3458') + skin(160, 420, 0.7) + L.camel(640, 474, 1, '#3a3458', true) + skin(640, 436, 0.7) + skin(540, 482, 0.8);
  S.abt2 = () => karb('noon', '#e9d6ad', '#dcc391', '#cdb07a') + L.sun(400, 70, 52, '#fff0a8') + ridgeArmy(304, 31, 30, 0.9, 40, 780) + L.dust(250, 320, 1.4) + L.dust(560, 322, 1.3) + rocks([[150, 440, 22], [640, 450, 18]], '#b99a6b');
  S.abt3 = () => karb('noon', '#e9d6ad', '#dcc391', '#cdb07a') + L.sun(130, 80, 44, '#fff0a8') + camp(318, [640, 720], 0.6) + horse(210, 400, 1.3, false, '#6a4a3a', P.terra) + horse(600, 400, 1.3, true, '#3a3038', '#2f6f8b') + horse(410, 372, 1, false, '#8a6a4a')
    + basin(310, 404, 1.1) + basin(500, 404, 1.1) + basin(400, 440, 1.3) + skin(400, 492, 1.1);
  S.abt4 = () => karb('noon', '#e9d6ad', '#dcc391', '#cdb07a') + L.sun(660, 80, 44, '#fff0a8') + L.camel(300, 450, 1.6, P.rock4, true) + skin(300, 364, 1.5) + `<path d="M392 340 q30 30 36 80" stroke="${P.sea1}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="432" cy="440" rx="36" ry="8" fill="${P.sea1}" opacity=".7"/>` + horse(600, 452, 1.2, true, '#3a3038');
  S.abt5 = () => karb('noon', '#e9d6ad', '#dcc391', '#cdb07a') + L.sun(400, 60, 46, '#fff0a8') + mat(400, 380, 120, '#2f7a4a') + [[400, 430, 420], [400, 486, 620]].map(([x, y, w]) => mat(x, y, w, '#6f9a8f')).join('') + horse(90, 400, 0.9, false, '#6a4a3a') + horse(720, 400, 0.9, true, '#3a3038') + spear(60, 402, 110) + spear(752, 402, 110);

  // ---------- 88. The return of Hurr ----------
  const twoCamps = (kind = 'day') => karb(kind, '#e6cf9f', P.sand2, P.sand3) + camp(420, [70, 160, 250], 1) + ridgeArmy(400, 37, 12, 1, 520, 790) + ridgeArmy(430, 39, 9, 1.1, 560, 790);
  S.hur1 = () => twoCamps() + L.sun(400, 90, 40);
  S.hur2 = () => twoCamps() + L.sun(400, 90, 40) + L.dust(510, 394, 0.8) + horse(400, 412, 1.3, true, '#3a3038', P.terra) + L.steps(460, 424, 5, 22, 1, P.sand4, 1.2);
  S.hur3 = () => karb('day', '#e6cf9f', P.sand2, P.sand3) + L.sun(660, 90, 38) + L.glow(260, 380, 200, '#fff3c4', 0.6) + camp(450, [120, 260, 400], 1.5) + horse(580, 470, 1.4, true, '#3a3038', P.terra);
  S.hur4 = () => karb('dusk', '#8f6a58', '#7a5548', '#5a3f38') + L.sun(400, 290, 64, '#ffb060') + L.glow(400, 300, 260, '#ff9a40', 0.35) + camp(388, [90, 170], 0.7, '#cdb9a0', '#7a3d4a') + shield(380, 440, 36, '#6a4a3a') + spear(440, 470, 150, 60) + horse(620, 452, 1.1, true, '#3a3038', P.terra);

  // ---------- 76. Dawn in Kufa ----------
  const kufa = (lit) => L.sky('night') + L.stars(761, 110, 280) + L.moon(660, 90, 28, false) + L.town(330, 763, 9, ['#1a1c3e', '#20224a', '#262854'], lit, 0, 800, 40, 90) + L.land(334, '#141838', 3, 6);
  S.kuf1 = () => kufa(0.3) + pillarHall(400, 440, 420, 150, 6, '#3a3660') + R(182, 440, 436, 60, '#262148') + [150, 650].map((x) => L.palm(x, 450, 150, x < 400 ? 8 : -8, '#0d0f24', '#0d0f24')).join('') + L.glow(400, 380, 120, '#ffcf6b', 0.35);
  S.kuf2 = () => L.sky('night') + L.stars(767, 60, 150) + R(0, 150, 800, 290, '#3a3050') + R(0, 138, 800, 16, '#2a2440') + L.door(600, 440, 130, 220, false) + R(0, 440, 800, 60, '#2a2440') + L.lamp(160, 440, 1.1) + goose(300, 476, 1.1) + goose(400, 486, 1.2, true) + goose(220, 492, 1);
  S.kuf3 = () => R(0, 0, 800, 500, '#4a3a4a') + floor(392, '#3a2c3a') + R(0, 0, 800, 64, '#2a1d2a') + pcol(90, 64, 400) + pcol(710, 64, 400) + openDoor(400, 392, 150, 260, 'dawn') + Pth('M325 392 L475 392 L600 500 L200 500Z', '#f6c98a', 'opacity=".22"') + hangLamp(230, 150, 70) + hangLamp(570, 150, 70) + [200, 400, 600].map((x) => mat(x, 486, 150, '#6f9a8f')).join('');
  S.kuf4 = () => room('#3f2c22', '#2a1d18') + smallDoor(560, 380, 120, 230) + L.lamp(160, 386, 1.2) + L.glow(420, 440, 110, '#ffcf6b', 0.3) + tray(400, 470, 0.5) + L.loaf(330, 480, 1) + L.jug(470, 476, 1.1, brass);
  S.kuf5 = () => room('#3f2c22', '#2a1d18') + windowArch(610, 250, 'night') + L.lamp(150, 386, 1.2) + mat(400, 478, 360, '#2f6f8b') + scroll(380, 444, 1.6, -6) + `<path d="M470 452 l40 -50" stroke="#f4f1ea" stroke-width="5" stroke-linecap="round"/><ellipse cx="520" cy="456" rx="14" ry="7" fill="#1a1410"/>`;
  S.kuf6 = () => L.sky('dawn') + L.sun(400, 280, 60) + L.glow(400, 290, 240, '#fff3c4', 0.4) + L.town(300, 781, 7, ['#6b5178', '#7a5b7c'], 0, 0, 300, 30, 60) + L.land(304, '#8f6a78', 3, 8) + [560, 640, 730].map((x, i) => L.palm(x, 330, 90 + i * 14, -5, '#3a2a40', '#3a2a40')).join('') + L.land(380, '#a98a8a', 6, 6) + L.land(460, '#8a6a70', 8, 4);

  // ---------- 109. Bilal ----------
  S.bll1 = () => L.sky('noon') + L.sun(400, 70, 56, '#fff0a8') + valley('#b79a8a', '#a08672') + L.land(400, '#e0c79a', 6, 6) + [[160, 440, 8], [240, 462, 6], [560, 450, 7], [650, 470, 9], [330, 480, 6], [480, 486, 7]].map(([x, y, r]) => E(x, y, r, r * 0.6, '#b99a6b')).join('') + E(400, 452, 96, 14, '#b99a6b') + Pth('M316 450 Q330 372 400 366 Q476 364 486 450Z', '#7d7a80') + Pth('M400 366 Q476 364 486 450 L440 450 Q440 400 400 366Z', '#6a676d');
  S.bll3 = () => L.sky('dawn') + L.sun(640, 250, 54) + L.town(330, 913, 8, ['#7a5b7c', '#6b5178'], 0.2, 0, 800, 30, 60) + L.land(334, '#8f6a78', 3, 6) + R(200, 250, 400, 200, '#c9a888') + R(190, 236, 420, 18, P.wood3) + fronds(190, 610, 254) + [240, 330, 470, 560].map((x) => R(x - 7, 254, 14, 196, P.wood3)).join('') + smallDoor(400, 450, 70, 130) + ladder(600, 452, 230, -8) + R(0, 450, 800, 50, '#a98a78') + L.flock(300, 130, 11, 7, 120, 1);
  S.bll4 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(600, 90, 1) + valley() + L.land(430, P.sand3, 6, 8) + kaaba(400, 440, 210, 220, true) + ladder(540, 442, 236, -12) + idolBits(160, 470, 1) + idolBits(660, 476, 0.9) + L.flock(580, 150, 6, 6, 90, 1);
  S.bll5 = () => L.sky('night') + L.stars(919, 110, 300) + L.moon(640, 100, 30) + L.town(340, 921, 9, ['#1a1c3e', '#20224a', '#262854'], 0.25, 0, 800, 36, 80) + L.land(344, '#141838', 3, 6) + R(280, 300, 240, 150, '#262148') + R(272, 290, 256, 14, '#1b1838') + ladder(520, 452, 170, -8) + R(0, 450, 800, 50, '#1b1838') + [80, 720].map((x) => L.palm(x, 456, 140, x < 400 ? 8 : -8, '#0d0f24', '#0d0f24')).join('');

  // ---------- 106. The child's prayer ----------
  const malwiya = (x, y, s = 1, c = '#d9c08f') => G(x, y, s, [0, 1, 2, 3, 4].map((i) => `<path d="M${-44 + i * 7} ${-i * 30} L${44 - i * 7} ${-i * 30} L${38 - i * 7} ${-i * 30 - 30} L${-38 + i * 7} ${-i * 30 - 30}Z" fill="${i % 2 ? '#c9ac78' : c}"/>`).join('') + `<rect x="-9" y="-176" width="18" height="26" fill="${c}"/>`);
  S.nmk1 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(560, 90, 1) + L.town(330, 1061, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 36, 80) + malwiya(660, 332, 0.9) + L.land(334, P.sand1, 3, 6) + L.house(330, 456, 260, 130, '#ead2aa', { win: true, winAt: 0.78, doorAt: 0.4 }) + spear(180, 456, 130) + spear(480, 456, 130) + R(0, 456, 800, 44, '#d9c08f');
  S.nmk2 = () => road() + horse(380, 440, 1.3, false, '#6a4a3a', '#2f6f8b') + G(374, 384, 0.7, box) + scroll(560, 470, 1.1, -12) + L.steps(120, 466, 8, 30, -2, P.sand4, 1.2);
  S.nmk3 = () => room('#8a7460', '#5a4838') + openDoor(400, 380, 160, 270, 'day') + Pth('M320 380 L320 130 Q330 110 352 106 Q336 240 350 380Z', '#2f7a4a') + Pth('M480 380 L480 130 Q470 110 448 106 Q464 240 450 380Z', '#2f7a4a') + L.glow(400, 260, 180, '#fff3c4', 0.6) + Pth('M350 380 L450 380 L560 500 L240 500Z', '#f6e7c4', 'opacity=".2"') + mat(400, 470, 150, '#2f6f8b') + sandal(366, 396, -10) + sandal(392, 398, 8);
  S.nmk4 = () => room('#5a4636', '#3b2a22') + windowArch(160, 250, 'day') + mat(420, 462, 400, '#2f6f8b') + pouch(420, 440, 1.5, '#2a634a') + scroll(290, 446, 1.1, -12) + scroll(300, 426, 1, 8) + scroll(560, 446, 1.1, 14) + [[500, 446], [526, 452], [488, 456]].map(([x, y]) => coin(x, y, true)).join('');
  S.nmk5 = () => L.sky('night') + L.stars(1067, 110, 300) + L.glow(400, 150, 150, '#fff3c4', 0.5) + bigStar(400, 150, 3.2, 0) + L.town(340, 1069, 9, ['#1a1c3e', '#20224a', '#262854'], 0.25, 0, 800, 36, 80) + malwiya(660, 342, 0.9, '#262854') + L.land(344, '#141838', 3, 6) + L.land(420, '#1b1838', 6, 6);

  // ---------- 48. The termites and the pact ----------
  const sheet = (x, y, w, h, eaten) => { const r = L.rng(487); let o = R(x - w / 2, y - h, w, h, '#f1e2c0', 'rx="6"') + R(x - w / 2 - 8, y - h - 10, w + 16, 14, P.wood3, 'rx="7"') + R(x - w / 2 - 8, y - 4, w + 16, 14, P.wood3, 'rx="7"') + R(x - w * 0.3, y - h + 22, w * 0.6, 9, P.gold, 'rx="4"');
    for (let i = 0; i < 7; i++) { const yy = y - h + 50 + i * ((h - 70) / 7); if (!eaten) o += R(x - w / 2 + 18, yy, w - 36 - (i % 3) * 20, 5, '#8a6a54', 'rx="2"'); else for (let k = 0; k < 5; k++) o += E(x - w / 2 + 30 + r() * (w - 60), yy + r() * 10, 10 + r() * 16, 6 + r() * 8, '#5a4636'); }
    if (!eaten) for (let i = 0; i < 8; i++) o += `<circle cx="${x - w / 2 + 20 + i * ((w - 40) / 7)}" cy="${y - 14}" r="6" fill="${P.terra}"/>`;
    return o; };
  S.pmn1 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(600, 90, 1) + valley() + L.land(430, P.sand3, 6, 8) + kaaba(400, 440, 300, 270, true) + sheet(330, 360, 90, 120, false) + L.flock(600, 150, 6, 6, 90, 1);
  S.pmn2 = () => L.sky('dusk') + L.sun(400, 250, 44, '#ffb060') + L.peaks(330, '#5a3f72', 5, 6, 60) + twoMts('#4a3d4a', '#5a4a58') + L.land(400, '#6a5548', 3, 8) + camp(452, [330, 400, 470], 0.75, '#cdb9a0', '#7a3d4a') + L.fire(400, 482, 0.5) + L.land(490, '#5a4638', 8, 3);
  S.pmn3 = () => room('#3a2e3a', '#2a2030') + Pth('M0 0 L800 0 L800 60 Q400 130 0 60Z', '#4a3d4a') + L.lamp(660, 386, 1.1) + L.glow(300, 430, 180, '#ffcf6b', 0.18) + smat(250, 470, 0.9, '#2f6f8b') + smat(470, 470, 0.9, '#7a3d4a') + E(210, 440, 30, 10, '#e6dcc0') + E(430, 440, 30, 10, '#e6dcc0')
    + `<g transform="translate(120 384) rotate(16)"><rect x="-4" y="-150" width="8" height="150" rx="3" fill="#c9c6cf"/><rect x="-16" y="-4" width="32" height="8" rx="3" fill="${P.gold}"/><rect x="-5" y="4" width="10" height="30" rx="3" fill="${P.wood3}"/></g>`;
  S.pmn4 = () => L.sky('night') + L.stars(483, 110, 300) + L.moon(130, 90, 24) + twoMts('#141838', '#1f1c40') + L.land(400, '#1b1838', 3, 8) + camp(430, [380, 430], 0.5, '#3a3660', '#6a5a8a', 0.4) + L.camel(250, 470, 1.1, '#3a3458') + L.sack(246, 414, 0.5, '#6a5a44') + L.camel(120, 480, 0.9, '#2f2a4a') + L.sack(116, 434, 0.42, '#6a5a44') + L.steps(330, 470, 4, 20, -8, '#3a3660', 1.1);
  S.pmn5 = () => room('#5a4636', '#3b2a22') + L.glow(400, 230, 230, '#fff3c4', 0.35) + sheet(400, 340, 300, 230, true) + [[250, 350, 1.3, 0], [560, 330, 1.2, 1], [330, 372, 1, 0], [480, 368, 1.1, 1], [600, 372, 0.9, 0]].map(([x, y, s, f]) => L.ant(x, y, s, !!f, '#c9a878')).join('');
  S.pmn6 = () => L.sky('dawn') + L.sun(400, 230, 56) + L.glow(400, 250, 230, '#fff3c4', 0.4) + L.peaks(330, '#8a86a0', 5, 6, 60) + twoMts('#7d6a72', '#94808a') + L.land(400, '#d9c08f', 3, 8) + Pth('M330 500 Q390 440 384 400 L416 400 Q410 440 470 500Z', '#f3e3bb') + L.steps(396, 420, 5, 2, 16, P.sand4, 1.3) + L.flock(580, 140, 5, 6, 90, 1);

  // ---------- 105. The jailers ----------
  const cell = (wall = '#3f3a46', fl = '#2c2832') => R(0, 0, 800, 500, wall) + floor(384, fl) + R(0, 376, 800, 10, '#211d26') + [[90, 120], [250, 220], [560, 90], [700, 260], [420, 300]].map(([x, y]) => R(x, y, 70, 26, '#48424f', 'rx="3"')).join('');
  const bars = (x, y) => windowArch(x, y, 'day') + [-22, 0, 22].map((d) => `<line x1="${x + d}" y1="${y - 118}" x2="${x + d}" y2="${y}" stroke="#211d26" stroke-width="6"/>`).join('') + `<line x1="${x - 44}" y1="${y - 50}" x2="${x + 44}" y2="${y - 50}" stroke="#211d26" stroke-width="6"/>`;
  const lion = (x, y, s = 1, flip = false) => G(x, y, s, `<path d="M-46 -18 q-30 -4 -34 -30" stroke="#c9a06a" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-80" cy="-50" r="7" fill="#8a5a34"/><ellipse cx="0" cy="-18" rx="50" ry="19" fill="#c9a06a"/><rect x="26" y="-8" width="40" height="11" rx="5" fill="#c9a06a"/><circle cx="42" cy="-34" r="26" fill="#8a5a34"/><circle cx="50" cy="-32" r="16" fill="#d9b47a"/><circle cx="44" cy="-48" r="5" fill="#d9b47a"/><circle cx="60" cy="-46" r="5" fill="#d9b47a"/><ellipse cx="60" cy="-28" rx="6" ry="4" fill="#8a5a34"/><circle cx="50" cy="-36" r="2" fill="#1a1410"/>`, flip);
  S.ask1 = () => cell() + bars(400, 210) + Pth('M356 210 L444 210 L560 384 L240 384Z', '#f6e7c4', 'opacity=".16"') + L.glow(400, 330, 170, '#fff3c4', 0.35) + smat(400, 384, 0.95, '#2f7a4a') + E(400, 352, 13, 5, '#d8c8a0');
  S.ask2 = () => cell() + smallDoor(400, 380, 130, 240) + R(352, 200, 96, 30, '#211d26') + [370, 390, 410, 430].map((x) => `<line x1="${x}" y1="200" x2="${x}" y2="230" stroke="#6a6470" stroke-width="4"/>`).join('') + spear(250, 382, 190, -7) + spear(550, 382, 190, 7) + L.lamp(120, 386, 1.1) + smat(250, 474, 0.6, '#6f9a8f') + smat(550, 474, 0.6, '#6f9a8f');
  S.ask3 = () => cell() + bars(620, 200) + Pth('M576 200 L664 200 L640 384 L420 384Z', '#f6e7c4', 'opacity=".12"') + spear(260, 452, 220, 82) + `<path d="M440 450 q-30 -30 0 -40 q34 -8 30 22 q-6 24 -40 18 q-50 -12 -70 20" stroke="#5a3a2a" stroke-width="7" fill="none" stroke-linecap="round"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${560 + i * 22}" cy="${456 + (i % 2) * 5}" rx="13" ry="8" fill="none" stroke="#8d8a90" stroke-width="5"/>`).join('');
  S.ask4 = () => L.sky('night') + L.stars(1051, 60, 160) + L.moon(660, 70, 22) + R(0, 150, 800, 240, '#3a3050') + Array.from({ length: 14 }, (_, i) => R(i * 60 + 4, 132, 34, 20, '#3a3050')).join('') + R(0, 384, 800, 116, '#2a2440') + L.glow(400, 380, 190, '#fff3c4', 0.45) + smat(400, 420, 0.95, '#2f7a4a')
    + lion(170, 430, 1.2) + lion(630, 430, 1.2, true) + lion(270, 488, 1) + lion(540, 490, 1, true);
  S.ask5 = () => cell('#5a4c44', '#3b302a') + openDoor(580, 380, 140, 250, 'day') + Pth('M510 380 L650 380 L560 500 L260 500Z', '#f6e7c4', 'opacity=".2"') + G(280, 450, 1.2, `<path d="M-56 -44 L56 -44 L44 0 L-44 0Z" fill="#a8743a"/><path d="M-60 -52 L60 -52 L56 -40 L-56 -40Z" fill="#8a5a2a"/><path d="M-50 -30 h100 M-46 -16 h92" stroke="#8a5a2a" stroke-width="3"/><path d="M-30 -52 Q0 -92 30 -52" stroke="#8a5a2a" stroke-width="6" fill="none"/><circle cx="0" cy="-46" r="9" fill="${P.terra}"/>`) + L.loaf(400, 462, 1) + L.loaf(446, 470, 0.9);

  // ---------- 55. The archers of Mount Uhud ----------
  const uhud = (c1 = '#9a5a44', c2 = '#b3705a') => Pth('M0 500 L0 300 L90 220 L200 150 L300 190 L400 110 L520 170 L620 130 L720 210 L800 250 L800 500Z', c1) + Pth('M400 110 L520 170 L620 130 L720 210 L640 240 L540 220 L460 250Z', c2) + Pth('M90 220 L200 150 L300 190 L240 250 L160 240Z', c2);
  const bow = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -60 Q36 0 0 60" stroke="${P.wood3}" stroke-width="6" fill="none" stroke-linecap="round"/><line x1="0" y1="-60" x2="0" y2="60" stroke="#e6dcc0" stroke-width="2"/></g>`;
  const quiver = (x, y, s = 1) => G(x, y, s, `<path d="M-10 0 L-13 -50 L13 -50 L10 0Z" fill="#8a5a34"/><rect x="-14" y="-54" width="28" height="7" rx="3" fill="${P.gold}"/>` + [-7, 0, 7].map((d) => `<line x1="${d}" y1="-54" x2="${d * 1.6}" y2="-82" stroke="${P.wood4}" stroke-width="2.5"/><path d="M${d * 1.6 - 4} -82 l4 -9 l4 9Z" fill="#c9c6cf"/>`).join(''));
  const passMts = (c1, c2) => Pth('M0 500 L0 120 L120 60 L240 130 L350 380 L350 500Z', c1) + Pth('M800 500 L800 110 L690 50 L560 130 L450 380 L450 500Z', c1) + Pth('M120 60 L240 130 L350 380 L270 280 L190 170Z', c2) + Pth('M690 50 L560 130 L450 380 L530 280 L610 160Z', c2);
  const post = (n) => Array.from({ length: n }, (_, i) => { const x = 400 - (n - 1) * 17 + i * 34, y = 392 + (i % 2) * 14; return bow(x, y - 36, 0.6, i % 2 ? 8 : -8) + quiver(x + 12, y, 0.5); }).join('');
  S.ohd1 = () => L.sky('day') + L.sun(130, 80, 36) + L.cloud(620, 70, 1) + uhud() + L.land(330, '#e6cf9f', 3, 10) + ridgeArmy(372, 551, 11, 0.8, 250, 560) + [60, 130, 690, 760].map((x, i) => L.palm(x, 400, 90 + (i % 2) * 20, i % 2 ? 5 : -5)).join('') + L.land(400, P.sand2, 6, 8) + L.land(470, P.sand3, 8, 4);
  S.ohd2 = () => L.sky('day') + L.sun(400, 70, 40) + L.peaks(330, '#b98a7a', 5, 6, 60) + passMts('#9a5a44', '#b3705a') + L.land(396, '#e0c79a', 3, 6) + post(9) + L.land(470, P.sand3, 8, 4);
  S.ohd3 = () => L.sky('day') + L.sun(660, 80, 38) + uhud('#a86a54', '#bd8068') + L.land(330, '#e6cf9f', 3, 10) + L.dust(180, 330, 1.3) + L.dust(600, 336, 1.2) + L.land(390, P.sand2, 6, 8) + L.camel(140, 430, 0.9) + L.camel(670, 440, 0.9, P.rock3) + L.tent(400, 420, 1, '#e9dcc0', '#7a3d6a')
    + shield(250, 452, 24) + shield(560, 458, 22, '#6a4a3a') + L.sack(310, 470, 0.8) + L.sack(500, 474, 0.7, '#a88a5c') + G(410, 480, 0.8, box) + [[220, 482], [246, 488], [590, 486]].map(([x, y]) => coin(x, y, true)).join('') + spear(350, 484, 130, 70);
  S.ohd4 = () => L.sky('day') + L.sun(400, 70, 40) + L.peaks(330, '#b98a7a', 5, 6, 60) + L.dust(400, 330, 1.4) + horse(400, 372, 0.9, false, '#2a2228') + horse(350, 384, 0.8, false, '#3a3038') + horse(452, 384, 0.8, true, '#3a3038') + passMts('#9a5a44', '#b3705a') + L.land(396, '#e0c79a', 3, 6)
    + bow(330, 430, 0.6, 70) + quiver(360, 452, 0.5) + bow(470, 440, 0.6, -60) + bow(410, 462, 0.6, 85) + L.land(480, P.sand3, 8, 4);
  S.ohd5 = () => L.sky('dusk') + uhud('#6b4a52', '#7d5a60') + L.land(330, '#8f6a58', 3, 10) + L.land(400, '#7a5548', 6, 8) + L.glow(400, 280, 210, '#fff3c4', 0.6)
    + `<g transform="translate(400 392)"><rect x="-7" y="-150" width="14" height="150" fill="#d9dce2"/><path d="M-7 -150 L-20 -196 L-3 -168 L0 -176 L3 -168 L20 -196 L7 -150Z" fill="#d9dce2"/><rect x="-26" y="-6" width="52" height="10" rx="4" fill="${P.gold}"/><rect x="-6" y="4" width="12" height="34" rx="4" fill="${P.wood3}"/></g>`
    + `<g transform="translate(250 452) rotate(70)"><rect x="-5" y="-60" width="10" height="60" fill="#9aa0aa"/><rect x="-16" y="0" width="32" height="8" rx="3" fill="#8a6a2a"/></g><path d="M300 456 l34 -10 l6 10 l-30 8Z" fill="#9aa0aa"/>` + shield(560, 446, 30, '#6a4a3a') + L.land(480, '#5a3f38', 8, 4);
  S.ohd6 = () => L.sky('dusk') + L.sun(640, 250, 50, '#ffb060') + uhud('#5a3f52', '#6b4a5e') + L.land(330, '#8f6a58', 3, 10) + L.land(400, '#7a5548', 6, 8) + L.banner(400, 430, 150, '#2f7a4a', 1.4) + bow(300, 456, 0.6, 75) + quiver(520, 470, 0.6) + L.flock(220, 130, 9, 6, 100, 1) + L.land(480, '#5a3f38', 8, 4);

  // ---------- 28: Prophet Dawud, the mountains and the birds ----------
  // A coat of mail: rings woven together (34:11 «سابغات»). Origin = middle of the hem.
  const mail = (x, y, s = 1) => {
    const id = L.uid('ml'), d = 'M-40 -170 Q0 -150 40 -170 L92 -150 L106 -84 L76 -78 L62 -120 L60 0 L-60 0 L-62 -120 L-76 -78 L-106 -84 L-92 -150Z';
    const ring = (cx, cy, c) => `<circle cx="${cx}" cy="${cy}" r="3.4" fill="none" stroke="${c}" stroke-width="1.5"/>`;
    return `<defs><pattern id="${id}" width="10" height="9" patternUnits="userSpaceOnUse">${ring(5, 4.5, '#dde2e8')}${[[0, 0], [10, 0], [0, 9], [10, 9]].map(([a, b]) => ring(a, b, '#a9b0ba')).join('')}</pattern></defs>`
      + G(x, y, s, `<path d="${d}" fill="#5e6570"/><path d="${d}" fill="url(#${id})"/><path d="M-60 -5 L60 -5" stroke="#8a919c" stroke-width="5"/><path d="M-40 -170 Q0 -150 40 -170" stroke="#8a919c" stroke-width="5" fill="none"/>`);
  };
  const anvil = (x, y, s = 1) => G(x, y, s, `<path d="M-34 0 L-22 -32 L22 -32 L34 0Z" fill="#34343c"/><rect x="-16" y="-52" width="32" height="22" fill="#45454f"/><path d="M-74 -74 L60 -74 Q96 -72 108 -58 Q84 -50 60 -50 L-62 -50Z" fill="#585864"/><rect x="-74" y="-78" width="134" height="6" fill="#7c7c8a"/>`);
  const hammer = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-4" y="-62" width="8" height="66" rx="3" fill="${P.wood2}"/><rect x="-18" y="-74" width="36" height="16" rx="3" fill="#4a4a54"/></g>`;
  const rings = (pts, c = '#b8bec8') => pts.map(([x, y, r = 6]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="2.5"/>`).join('');
  const birdRing = (cx, cy, rx, ry, n, s, c, turn = 0) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + turn; return L.bird(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry), s, c, 'flap'); }).join('');
  // mountains at sunrise, birds in the air
  S.dwd1 = () => L.sky('dawn') + L.glow(400, 260, 320, '#ffd9a0', 0.45) + L.sun(400, 250, 56) + L.peaks(300, '#6a5a8a', 41, 5, 160) + L.peaks(340, '#4e4170', 42, 6, 110)
    + L.flock(250, 150, 43, 9, 110, 1.2) + L.flock(560, 130, 44, 9, 110, 1.2) + L.flock(400, 80, 45, 6, 150, 1) + L.land(380, '#6f6070', 3, 18) + L.land(440, '#8a7a5a', 6, 10)
    + rocks([[150, 452, 34], [630, 458, 38], [710, 474, 22]], '#7a6e68') + L.dove(150, 428, 0.7) + L.dove(636, 430, 0.8, '#dfe3e7', true) + L.grass(0, 500, 20, 60, 46, '#6a7a4a') + L.grass(520, 500, 20, 60, 47, '#6a7a4a');
  // evening: the birds gathered in rings above the mountains, wild goats on the slope (38:18–19)
  S.dwd2 = () => L.sky('dusk') + L.sun(400, 300, 64, '#ffb060') + L.glow(400, 300, 260, '#ff9a40', 0.35) + L.peaks(320, '#4a3858', 51, 5, 170) + L.peaks(360, '#3a2c48', 52, 6, 110)
    + birdRing(400, 160, 230, 70, 16, 1.1, '#2a2036') + birdRing(400, 160, 140, 42, 10, 0.95, '#2a2036', 0.3) + L.land(400, '#5a4248', 3, 14) + goat(230, 450, 1.35) + goat(590, 458, 1.15, true) + L.land(472, '#4a3438', 8, 6);
  // a room before dawn: lamp, mat and the scroll of the Zabur
  S.dwd3 = () => room('#4a3628', '#2e2119') + openDoor(250, 384, 160, 270, 'dawn') + Pth('M170 384 L330 384 L420 500 L120 500Z', '#f6c98a', 'opacity=".16"') + mat(520, 478, 280, '#2f6f8b') + scroll(520, 446, 1.3) + L.lamp(690, 430, 1.1);
  // a workshop by day, no fire: anvil, hammer, loose rings and a finished coat of mail on its stand
  S.dwd4 = () => room('#5a4636', '#3b2a22') + windowArch(160, 250, 'day') + Pth('M116 250 L204 250 L420 500 L200 500Z', '#f6e7c4', 'opacity=".12"') + anvil(370, 476, 1.9) + hammer(400, 318, 1.5, 84)
    + rings([[296, 322, 8], [326, 318, 8], [250, 482, 9], [470, 488, 9], [504, 474, 9], [214, 470, 7], [536, 494, 7]], '#c9ced6') + G(640, 486, 1, `<rect x="-5" y="-260" width="10" height="260" fill="${P.wood3}"/><rect x="-84" y="-246" width="168" height="10" rx="4" fill="${P.wood2}"/><rect x="-34" y="-4" width="68" height="8" fill="${P.wood4}"/>`) + mail(640, 420, 1);
  // finished coats of mail hanging from a rail, loose rings on the bench
  S.dwd5 = () => stall('#2f6f8b') + R(0, 118, 800, 8, P.wood3) + [200, 260, 520, 580].map((x) => `<line x1="${x}" y1="126" x2="${x}" y2="212" stroke="${P.wood4}" stroke-width="3"/>`).join('') + mail(230, 380, 0.95) + mail(550, 380, 0.95)
    + rings([[370, 420, 8], [398, 426, 8], [426, 418, 8], [660, 426, 9], [688, 420, 9]], '#c9ced6') + hammer(120, 430, 1.2, 80);

  // ---------- 36: the table from heaven ----------
  // A spread cloth with covered dishes; what was on it is not said, so the dishes stay covered.
  const sufra = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="bob"><rect x="-130" y="-14" width="260" height="20" rx="6" fill="#f1e2c0"/><rect x="-130" y="2" width="260" height="6" fill="${P.gold}"/>`
    + [-80, 0, 80].map((dx) => `<path d="M${dx - 32} -14 Q${dx} -64 ${dx + 32} -14Z" fill="#d9c08a"/><circle cx="${dx}" cy="-48" r="4.5" fill="${P.gold}"/>`).join('') + `</g></g>`;
  const rays = (x, y, len, n, c = '#fff6d0', op = 0.3) => `<g opacity="${op}">` + Array.from({ length: n }, (_, i) => { const a = Math.PI * (0.25 + (0.5 * i) / (n - 1)), ex = Math.round(x + Math.cos(a) * len), ey = Math.round(y + Math.sin(a) * len); return `<path d="M${x} ${y} L${ex - 18} ${ey} L${ex + 18} ${ey}Z" fill="${c}"/>`; }).join('') + `</g>`;
  S.mdh1 = () => L.sky('day') + L.glow(400, 60, 340, '#fff6d0', 0.8) + rays(400, 30, 470, 7) + L.cloud(190, 100, 1.3) + L.cloud(630, 86, 1.4) + L.peaks(340, P.rock1, 61, 5, 90) + L.land(370, '#cfe0b0', 3, 14) + L.land(430, P.leaf1, 6, 10)
    + sufra(400, 270, 1.9) + mat(250, 492, 220, P.terra) + mat(560, 492, 220, '#2f6f8b');
  S.mdh2 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(200, 90, 1) + L.peaks(310, P.rock1, 62, 5, 80) + L.town(330, 63, 7, [P.clay1, '#eedcb8', P.clay2], 0, 0, 380, 30, 60) + L.land(340, '#cfe0b0', 3, 18) + L.land(400, P.leaf1, 6, 12)
    + tree(570, 452, 2.2, P.leaf2, null, 64) + mat(330, 486, 220, P.terra) + mat(560, 496, 200, '#2f6f8b');
  S.mdh3 = () => L.sky('night') + L.stars(65, 80, 300) + L.moon(640, 90, 26) + L.peaks(330, '#141838', 66, 5, 100) + L.land(370, '#1d2348', 3, 14) + L.land(440, '#151a38', 8, 6) + L.glow(400, 400, 150, '#ffe08a', 0.3) + mat(400, 478, 240, '#2f4f6b');
  // evening on the hillside, a soft light above
  S.mdh4 = () => L.sky('dusk') + L.sun(400, 300, 60, '#ffb060') + L.glow(400, 70, 120, '#fff3c4', 0.25) + L.peaks(330, '#4a3858', 67, 5, 100) + L.land(370, '#6a5060', 3, 14) + L.land(430, '#5a4248', 6, 10)
    + mat(250, 492, 220, '#7a3d3d') + mat(560, 492, 220, '#2f4f6b');

  // ---------- 50: the night journey ----------
  S.isr1 = () => L.sky('night') + L.stars(71, 120, 320) + [[150, 90], [620, 150], [300, 60]].map(([x, y], i) => bigStar(x, y, 1, i)).join('') + L.moon(660, 90, 24) + valley('#1a1f45', '#232a58') + L.land(384, '#3a3658', 4, 10) + L.land(440, '#2a2a48', 6, 8)
    + L.glow(400, 330, 260, '#fff3c4', 0.2) + kaaba(400, 456, 250, 220, true);
  S.isr2 = () => L.sky('night') + L.stars(72, 90, 260) + L.moon(160, 100, 30, false) + L.peaks(320, '#1a1f45', 73, 5, 80) + L.land(330, '#2a2f55', 3, 30)
    + L.town(318, 74, 6, ['#3a3a62', '#44446c'], 0.4, 250, 550, 30, 60) + R(230, 300, 340, 70, '#3a3a5e') + Array.from({ length: 12 }, (_, i) => R(232 + i * 29, 288, 16, 14, '#3a3a5e')).join('') + R(380, 326, 40, 44, '#1e1e3a', 'rx="20"')
    + L.land(420, '#232a4a', 6, 10) + [[110, 452, 1], [210, 470, 0.8], [600, 462, 1.1], [710, 476, 0.85]].map(([x, y, s], i) => tree(x, y, s, '#4f6f5a', null, 80 + i)).join('') + L.land(476, '#1a1f3a', 8, 6);
  S.isr3 = () => L.sky('night') + L.stars(75, 220, 460) + L.glow(400, 40, 300, '#fff3c4', 0.5)
    + [380, 320, 260, 200, 140].map((y, i) => `<path d="M-20 ${y} Q400 ${y - 130} 820 ${y}" stroke="#fff3c4" stroke-opacity="${0.12 + i * 0.07}" stroke-width="${2 + i}" fill="none"/>`).join('')
    + [[120, 240], [690, 220], [260, 120], [560, 90], [400, 170]].map(([x, y], i) => bigStar(x, y, 1.2, i)).join('') + L.peaks(470, '#0a0c1c', 76, 6, 50);
  S.isr4 = () => L.sky('night') + L.glow(400, 250, 380, '#fff3c4', 0.6) + L.stars(77, 70, 200) + L.land(400, '#2a3a5a', 3, 10)
    + tree(140, 446, 1.2, '#3d6a5a', null, 78) + tree(670, 452, 1.3, '#3d6a5a', null, 79) + tree(400, 448, 3.1, '#5a9a7a', '#fff3c4', 90)
    + [[300, 200], [500, 180], [360, 130], [460, 240], [420, 90], [330, 260]].map(([x, y], i) => `<circle class="tw" style="animation-delay:${i * 0.4}s" cx="${x}" cy="${y}" r="3.5" fill="#fff"/>`).join('') + L.land(472, '#1f2c48', 8, 6);

  // ---------- 101: کاروان نیشابور ----------
  {
    // A grey mule («بغلة شهباء», Abu al-Salt) carrying a closed litter («العمارية»); no one is shown inside.
    // Origin = between the hooves; faces right. step = walking; reins = reins hanging down to the ground in front.
    const muleBody = (step, reins, c = '#aeacb0') => {
      const d = '#807e84', legs = step
        ? `<path d="M-34 -36 L-42 0 L-35 0 L-27 -36Z"/><rect x="-21" y="-36" width="7" height="36"/><path d="M17 -36 L26 0 L33 0 L24 -36Z"/><rect x="30" y="-36" width="7" height="36"/>`
        : `<rect x="-34" y="-36" width="7" height="36"/><rect x="-21" y="-36" width="7" height="36"/><rect x="17" y="-36" width="7" height="36"/><rect x="30" y="-36" width="7" height="36"/>`;
      return `<g fill="${d}">${legs}</g><g fill="${c}"><ellipse cx="2" cy="-50" rx="42" ry="19"/><path d="M26 -58 L46 -98 L62 -90 L44 -40Z"/><path d="M44 -100 L76 -86 L80 -72 L58 -71 L48 -84Z"/><path d="M47 -97 L39 -128 L53 -101Z"/><path d="M55 -99 L60 -130 L63 -96Z"/></g>`
        + `<path d="M77 -82 L80 -72 L66 -71Z" fill="#5f5d62"/><circle cx="61" cy="-89" r="2.2" fill="#1a1410"/><path d="M30 -62 L46 -96" stroke="#6f6d73" stroke-width="4" stroke-linecap="round"/>`
        + `<path d="M-38 -58 q-14 12 -10 40" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="-48" cy="-16" rx="5" ry="9" fill="#5f5d62"/>`
        + `<path d="M48 -92 L76 -80 M58 -76 L50 -88" stroke="#5a3a2a" stroke-width="2.5" fill="none"/>`
        + (reins ? `<path d="M74 -76 Q92 -40 104 -4 L140 0" stroke="#5a3a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '');
    };
    const litter = (c1, c2 = P.gold) => `<path d="M-30 -66 L34 -66 L38 -42 L-34 -42Z" fill="${P.terra}"/><rect x="-34" y="-47" width="72" height="5" fill="${c2}"/>`
      + `<rect x="-32" y="-120" width="68" height="54" rx="3" fill="${P.wood2}"/><rect x="-27" y="-114" width="58" height="46" fill="${c1}"/>`
      + `<path d="M2 -114 L2 -68" stroke="${c2}" stroke-width="2"/><path d="M-27 -112 q14 16 29 0 q15 16 29 0" stroke="${c2}" stroke-width="2.5" fill="none"/>`
      + `<path d="M-38 -120 Q2 -158 42 -120Z" fill="${c1}"/><path d="M-38 -120 L42 -120" stroke="${P.wood3}" stroke-width="5" stroke-linecap="round"/><circle cx="2" cy="-145" r="5" fill="${c2}"/>`;
    const mount = (x, y, s = 1, flip = false, step = false, reins = false, c1 = '#2f6f8b') => G(x, y, s, muleBody(step, reins) + `<g transform="matrix(0.8 0 0 0.8 0.4 -12.8)">${litter(c1)}</g>`, flip);
    // footprints of many feet, gathered round (no people are drawn)
    const crowd = (trails, col = '#c4a978') => trails.map(([x, y, n, dx, dy, s = 1.3]) => L.steps(x, y, n, dx, dy, col, s)).join('');
    const square = (y, c = '#e6d3aa', line = '#d6be8e') => R(0, y, 800, 500 - y, c) + [y + 30, y + 72, y + 124, y + 188].map((yy) => `<line x1="0" y1="${yy}" x2="800" y2="${yy}" stroke="${line}" stroke-width="2"/>`).join('')
      + [-600, -300, 0, 300, 600].map((dx) => `<line x1="${400 + dx * 0.12}" y1="${y}" x2="${400 + dx}" y2="500" stroke="${line}" stroke-width="2"/>`).join('');
    const nshTown = (y, seed, x0 = 0, x1 = 800, hMin = 44, hMax = 104, fills = [P.clay1, '#eedcb8', P.clay2]) => L.town(y, seed, Math.max(3, Math.round((x1 - x0) / 80)), fills, 0, x0, x1, hMin, hMax);
    const crenels = (x, y, w, c, n) => Array.from({ length: n }, (_, i) => R(Math.round(x + (i * w) / n + 4), y - 16, Math.round(w / n - 8), 16, c)).join('');
    // A gold chain link: face-on ring or edge-on bar, turned along the chain.
    const link = (x, y, rot, s, face) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">` + (face
      ? `<ellipse cx="0" cy="0" rx="31" ry="17" fill="none" stroke="#a87a2c" stroke-width="12"/><ellipse cx="0" cy="0" rx="31" ry="17" fill="none" stroke="${P.gold}" stroke-width="7"/><path d="M-22 -10 Q0 -19 22 -10" stroke="#fff0b8" stroke-width="2.5" fill="none" opacity=".8"/>`
      : `<rect x="-35" y="-7" width="70" height="14" rx="7" fill="#a87a2c"/><rect x="-32" y="-4" width="64" height="5" rx="2.5" fill="${P.gold}"/>`) + `</g>`;
    // links along a curve from p0 through p1 towards p2, shrinking as they rise
    const chain = (p0, p1, p2, s0 = 1.2, s1 = 0.6) => {
      const at = (t) => [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];
      const out = []; let t = 0, prev = at(0), i = 0;
      while (t <= 1 && i < 30) {
        const s = s0 + (s1 - s0) * t, q = at(Math.min(1, t + 0.01)), rot = Math.round((Math.atan2(q[1] - prev[1], q[0] - prev[0]) * 180) / Math.PI);
        out.push([Math.round(prev[0]), Math.round(prev[1]), rot, Math.round(s * 100) / 100]);
        let tt = t, p = prev; while (tt < 1 && Math.hypot(p[0] - prev[0], p[1] - prev[1]) < 46 * s) { tt += 0.002; p = at(tt); }
        t = tt; prev = p; i++; if (tt >= 1) break;
      }
      return out.map(([x, y, r, s], k) => link(x, y, r, s, k % 2 === 0)).join('');
    };

    // the square of Nishapur in the morning: the grey mule with its litter has stopped, its reins hanging; footprints all round
    S.nsh1 = () => L.sky('day') + L.sun(130, 92, 36) + L.cloud(580, 80, 1) + L.peaks(250, P.rock1, 101, 6, 80) + nshTown(300, 1011)
      + tree(64, 312, 0.95, P.leaf2, null, 3) + tree(748, 314, 1.05, P.leaf3, null, 4) + square(300)
      + crowd([[30, 486, 8, 34, -7], [774, 484, 8, -34, -6], [220, 338, 5, 30, 14, 1.1], [610, 336, 5, -28, 14, 1.1], [130, 410, 5, 40, 6, 1.2], [700, 404, 5, -40, 8, 1.2]])
      + mount(380, 458, 1.75, false, false, true);
    // the long road east at sunrise, Nishapur far ahead; the mule and its litter on the way
    S.nsh2 = () => L.sky('dawn') + L.sun(570, 262, 40) + L.peaks(272, '#7a6a90', 102, 6, 120) + L.peaks(300, '#5a4a72', 103, 5, 70) + L.town(302, 1021, 5, ['#8a6a7a', '#7a5a6a', '#94707e'], 0, 490, 660, 14, 30)
      + L.land(306, '#c9a070', 4, 10) + Pth('M120 500 Q300 420 420 380 Q530 344 566 310 L584 310 Q560 352 470 394 Q360 446 330 500Z', '#ebd2a0') + L.land(470, '#b98a5a', 8, 6)
      + L.dust(150, 452, 0.9, '#e9d3a6', 0.45) + mount(290, 452, 1.15, false, true) + L.steps(250, 486, 5, -24, 6, '#a9773f', 1.1);
    // a gold chain rising from the city into the sky, link after link, until it goes out of sight
    S.nsh3 = () => L.sky('day') + L.cloud(620, 110, 1.2) + L.cloud(180, 70, 0.8) + L.sun(120, 160, 30) + L.peaks(330, P.rock1, 104, 6, 70) + nshTown(400, 1031, 0, 800, 50, 120) + L.land(404, '#e6d3aa', 3, 4)
      + chain([150, 330], [300, 150], [700, -70]) + L.flock(560, 250, 105, 5, 80, 0.9) + square(440);
    // a fortress on a hill: thick walls, two towers, its great gate standing open; footprints going in
    S.nsh4 = () => {
      const x = 400, y = 330, w = 420, h = 130, wall = '#c9a87a', tow = '#b8956a';
      return L.sky('day') + L.sun(660, 90, 38) + L.cloud(200, 90, 1) + L.peaks(250, P.rock1, 106, 5, 70) + Pth('M0 500 L0 360 Q200 300 400 296 Q600 300 800 360 L800 500Z', '#b9a070')
        + tree(330, 200, 0.75, P.leaf2, null, 7) + tree(470, 196, 0.8, P.leaf3, null, 8) + L.palm(410, 200, 70, 5)
        + R(x - w / 2, y - h, w, h, wall) + crenels(x - w / 2, y - h, w, wall, 12)
        + [x - w / 2, x + w / 2].map((tx) => R(tx - 38, y - h - 44, 76, h + 44, tow) + crenels(tx - 44, y - h - 44, 88, tow, 4) + R(tx - 6, y - h - 10, 12, 26, '#6a4a34', 'rx="6"')).join('')
        + [[x - 150, y - 92], [x + 120, y - 60], [x - 90, y - 40], [x + 60, y - 104], [x - 190, y - 30]].map(([sx, sy]) => R(sx, sy, 40, 12, '#b8956a')).join('')
        + Pth(`M${x - 48} ${y} v-72 a48 48 0 0 1 96 0 v72Z`, '#7a5a3a') + Pth(`M${x - 40} ${y} v-70 a40 40 0 0 1 80 0 v70Z`, '#f3e3bb')
        + Pth(`M${x - 40} ${y} L${x - 76} ${y + 12} L${x - 76} ${y - 96} L${x - 40} ${y - 70}Z`, P.wood3) + Pth(`M${x + 40} ${y} L${x + 76} ${y + 12} L${x + 76} ${y - 96} L${x + 40} ${y - 70}Z`, P.wood3)
        + Pth(`M${x - 40} ${y} L${x + 40} ${y} Q${x + 70} ${y + 90} ${x + 160} 500 L${x - 120} 500 Q${x - 60} ${y + 90} ${x - 40} ${y}Z`, '#e9d3a6')
        + L.steps(x - 10, 486, 7, 2, -22, '#a9773f', 1.3) + L.flock(560, 150, 107, 6, 90, 1) + L.grass(40, 500, 9, 50, 108, '#6a7a4a') + L.grass(690, 500, 9, 50, 109, '#6a7a4a');
    };
    // leaving the city: the mule and its litter on the road out of the gate, a little dust behind
    S.nsh5 = () => {
      const gx = 190, gy = 360;
      return L.sky('day') + L.sun(680, 100, 40) + L.cloud(470, 80, 0.9) + L.peaks(280, P.rock1, 110, 5, 100) + L.land(300, '#e6cf9f', 3, 12)
        + nshTown(250, 1051, 0, 380, 30, 70) + R(0, gy - 140, 380, 140, '#d9bf94') + crenels(0, gy - 140, 380, '#d9bf94', 9)
        + Pth(`M${gx - 56} ${gy} v-80 a56 56 0 0 1 112 0 v80Z`, '#94623e') + Pth(`M${gx - 46} ${gy} v-78 a46 46 0 0 1 92 0 v78Z`, '#5a3f2e')
        + L.land(gy + 4, P.sand1, 5, 6) + Pth(`M${gx - 46} ${gy} L${gx + 46} ${gy} Q420 380 800 420 L800 470 Q400 430 ${gx - 80} 500 L${gx - 200} 500Z`, '#f3e3bb')
        + crowd([[gx - 20, 470, 4, 10, -26, 1.2], [gx + 40, 478, 4, -4, -26, 1.2], [80, 440, 4, 26, -10, 1.1]], '#c4a978') + L.dust(470, 420, 0.8, '#e9d3a6', 0.5)
        + L.steps(500, 436, 6, 30, 1, '#a9773f', 1.1) + mount(640, 440, 1.2, false, true) + L.land(486, P.sand3, 9, 4);
    };
  }

  // ---------- 56: کندن خندق ----------
  {
    // a pickaxe («المعول», Bukhari 4101). Origin = foot of the handle.
    const pick = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-3.5" y="-98" width="7" height="100" rx="3" fill="${P.wood2}"/><path d="M-48 -80 Q-14 -104 0 -100 Q14 -104 48 -80 Q12 -92 0 -90 Q-12 -92 -48 -80Z" fill="#5d5d68"/><rect x="-7" y="-106" width="14" height="18" rx="3" fill="#45454f"/></g>`;
    // a heap of dug earth, shaded on its right, with a few clods at its foot
    const heap = (x, y, w, h, c = '#a07a4f', c2 = '#86684e') => Pth(`M${x - w / 2} ${y} Q${x - w / 4} ${y - h} ${x} ${y - h} Q${x + w / 4} ${y - h} ${x + w / 2} ${y}Z`, c)
      + Pth(`M${x} ${y - h} Q${x + w / 4} ${y - h} ${x + w / 2} ${y} L${x + w / 6} ${y}Z`, c2, 'opacity=".5"') + E(x - w / 5, y - 3, w / 14, w / 30, c2) + E(x + w / 3, y - 2, w / 18, w / 38, c2);
    // the clay oven («التنور»): a beehive of clay, open at the top, glowing inside
    const oven = (x, y, s = 1, covered = false) => G(x, y, s, `<path d="M-66 0 Q-78 -96 -34 -116 L34 -116 Q78 -96 66 0Z" fill="#b9805a"/><path d="M-66 0 Q-78 -96 -34 -116 L-20 -116 Q-56 -92 -46 0Z" fill="#c99470"/>`
      + (covered ? `<path d="M-40 -112 Q0 -140 40 -112 Q0 -104 -40 -112Z" fill="#e6dcc0"/><path d="M-40 -112 Q-44 -96 -34 -90 M40 -112 Q44 -96 34 -90" stroke="#e6dcc0" stroke-width="6" fill="none"/>` : `<ellipse cx="0" cy="-116" rx="34" ry="9" fill="#5a3422"/><ellipse cx="0" cy="-117" rx="26" ry="6" fill="#ffb347" opacity=".8"/>`)
      + `<path d="M-16 0 v-22 a16 16 0 0 1 32 0 v22Z" fill="#3a2016"/><g class="flick"><path d="M-10 0 q4 -16 10 -8 q4 -12 10 8Z" fill="#f08a2c"/></g>`);
    // the pot («البرمة») on its three stones («الأثافي»), a small fire under it, steam rising
    const hearth = (x, y, s = 1, covered = false) => G(x, y, s, L.glow(0, -14, 90, '#ffb347', 0.4) + `<g class="flick"><path d="M-22 0 C-30 -18 -14 -26 -10 -40 C-2 -28 6 -34 4 -48 C20 -32 28 -18 22 0Z" fill="#f08a2c"/></g>`
      + E(-40, -2, 17, 12, '#7d7a80') + E(40, -2, 17, 12, '#6d6a70') + L.pot(0, -12, 0.9) + E(0, 6, 18, 11, '#8d8a90')
      + (covered ? `<path d="M-40 -52 Q0 -84 40 -52 Q0 -44 -40 -52Z" fill="#e6dcc0"/>` : '')
      + [-14, 6, 24].map((d, i) => `<path class="drift" d="M${d} ${covered ? -66 : -58} q-10 -16 0 -32 q10 -16 0 -32" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${0.35 - i * 0.07}"/>`).join(''));
    // Madina beyond the plain: hills, flat roofs, palms
    const plain = (kind = 'day') => L.sky(kind) + L.peaks(288, '#8f8296', 561, 5, 70) + L.town(300, 563, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 30, 62)
      + [50, 140, 670, 760].map((x, i) => L.palm(x, 304, 84 + (i % 2) * 18, i % 2 ? 5 : -5)).join('') + L.land(306, '#e0c79a', 3, 6);

    // the trench across the plain before Madina, earth heaped along its far side, a pickaxe in the near heap (Bukhari 4100, 4106)
    S.khn1 = () => plain('day') + L.sun(640, 90, 34, '#fff3c8') + L.cloud(260, 80, 1, '#ffffff', 0.75)
      + Pth('M0 396 L800 322 L800 336 L0 474Z', '#4e3524') + Pth('M0 396 L800 322 L800 328 L0 428Z', '#8a6440')
      + [0.04, 0.17, 0.3, 0.43, 0.56, 0.69, 0.82, 0.94].map((t) => { const x = Math.round(30 + t * 740), k = 1 - x / 1300; return heap(x, Math.round(394 - x * 0.0925), Math.round(130 * k), Math.round(40 * k), '#b08a5c', '#8a6a44'); }).join('')
      + heap(610, 476, 210, 58, '#c29a68', '#9a7650') + pick(620, 446, 1.15, 14) + pick(250, 474, 0.85, -84) + rocks([[60, 482, 14], [330, 488, 11], [760, 470, 13]], '#9a8676');
    // a cold morning at the trench: long heaps of earth, dust in the air, pickaxes left on the near side (Bukhari 4099, 4104)
    const coldSky = () => { const i = L.uid('cs'); return `<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9bbf"/><stop offset=".6" stop-color="#c3d2e0"/><stop offset="1" stop-color="#f1e0cc"/></linearGradient></defs><rect width="800" height="500" fill="url(#${i})"/>`; };
    S.khn2 = () => coldSky() + L.sun(160, 262, 40, '#fff0d0') + L.cloud(560, 110, 1.1, '#eef2f6', 0.75) + L.cloud(300, 70, 0.8, '#eef2f6', 0.65) + L.peaks(300, '#7d84a0', 565, 5, 60) + L.land(306, '#b89a88', 3, 6)
      + heap(110, 336, 240, 74, '#9a7a62', '#7e604a') + heap(340, 332, 280, 90, '#a68468', '#86684e') + heap(590, 336, 250, 78, '#9a7a62', '#7e604a') + heap(770, 338, 190, 58, '#a68468', '#86684e')
      + Pth('M0 342 Q400 332 800 342 L800 446 L0 446Z', '#3e2a20') + Pth('M0 342 Q400 332 800 342 L800 366 Q400 356 0 366Z', '#7a5a44')
      + L.dust(250, 312, 1.3, '#efd9c8', 0.45) + L.dust(560, 306, 1.1, '#efd9c8', 0.4) + L.land(432, '#c2a088', 5, 8)
      + heap(430, 492, 220, 44, '#b0907a', '#94745e') + pick(160, 478, 1.1, -24) + pick(660, 484, 1.1, 20) + L.dust(430, 470, 0.7, '#efd9c8', 0.35);
    // down in the trench: the hard rock that the pickaxes could not break (Bukhari 4101 «كدية»)
    S.khn3 = () => L.sky('day') + L.cloud(400, 70, 0.9, '#ffffff', 0.7)
      + Pth('M300 190 L500 190 L500 360 L300 360Z', '#5a3f2c') + Pth('M300 190 L500 190 L470 230 L330 230Z', '#7a5a40')
      + Pth('M0 500 L0 50 L300 190 L300 360Z', '#8a6440') + Pth('M800 500 L800 50 L500 190 L500 360Z', '#6e4e34') + Pth('M0 500 L300 360 L500 360 L800 500Z', '#5e4430')
      + [[0, 150, 300, 230], [0, 260, 300, 280], [0, 380, 300, 330]].map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" stroke="#a07a52" stroke-width="5" opacity=".5"/><path d="M${800 - a} ${b} L${800 - c} ${d}" stroke="#56391f" stroke-width="5" opacity=".5"/>`).join('')
      + E(400, 452, 190, 26, '#3e2c20') + Pth('M228 452 Q214 350 300 316 Q400 270 492 306 Q580 344 572 452Z', '#8d8a90') + Pth('M300 316 Q400 270 492 306 Q440 300 400 312 Q340 330 300 316Z', '#b3b0b6')
      + Pth('M492 306 Q580 344 572 452 L520 452 Q540 380 492 306Z', '#6d6a70') + `<path d="M380 318 l-14 40 l20 30 l-10 40 M436 312 l10 36 l-16 26" stroke="#5a575e" stroke-width="3" fill="none" stroke-linecap="round"/>`
      + pick(612, 476, 1.25, -18) + pick(196, 486, 1, 70) + rocks([[150, 470, 12], [660, 486, 10], [700, 470, 8]], '#7d7a80');
    // a home's kitchen: the hand mill, the leather bag of barley, the pot on three stones, the clay oven (Bukhari 4101, 4102)
    S.khn4 = () => room('#6a5040', '#4a382c') + windowArch(150, 230, 'day') + Pth('M106 230 L194 230 L330 500 L150 500Z', '#f6e7c4', 'opacity=".12"')
      + oven(620, 440, 1.25) + hearth(390, 452, 1.15) + L.mill(170, 476, 0.85) + L.sack(270, 470, 0.62, '#7a5a3a') + E(226, 482, 26, 6, '#e4cf8f');
    // after the meal: footprints from the open door, the pot and the oven covered with cloths, bread broken and still left over (Bukhari 4101)
    S.khn5 = () => room('#6a5040', '#4a382c') + openDoor(160, 380, 150, 250, 'day') + Pth('M85 380 L235 380 L330 500 L0 500Z', '#f6e7c4', 'opacity=".16"')
      + L.steps(130, 470, 7, 34, -10, '#3a2a20', 1.3) + L.steps(160, 492, 7, 36, -14, '#3a2a20', 1.3) + L.steps(110, 440, 6, 34, -8, '#3a2a20', 1.1)
      + oven(660, 420, 1.1, true) + hearth(480, 440, 1, true)
      + mat(420, 500, 360, '#e6dcc0') + L.loaf(330, 476, 0.9) + L.loaf(392, 470, 0.8) + bits([[460, 478, -10], [500, 470, 6], [540, 480, 12]]);
  }

  // ---------- 107: سلمان در جستجوی حقیقت ----------
  {
    // a cypress of the Iranian plateau. x,y = foot of the tree
    const cypress = (x, y, h = 120, c = '#2f5a44') => Pth(`M${x} ${y - h} Q${x + h * 0.17} ${y - h * 0.45} ${x + h * 0.09} ${y} L${x - h * 0.09} ${y} Q${x - h * 0.17} ${y - h * 0.45} ${x} ${y - h}Z`, c);
    // a stone stand with a metal bowl on top, for a fire that is never let go out. x,y = bottom centre; the bowl's rim is 172*s above y
    const fireStand = (x, y, s = 1) => G(x, y, s, `<rect x="-70" y="-20" width="140" height="20" fill="#7d7480"/><rect x="-54" y="-40" width="108" height="20" fill="#958c98"/><rect x="-24" y="-132" width="48" height="92" fill="#a39aa6"/><path d="M-24 -100 h48 M-24 -70 h48" stroke="#857c88" stroke-width="3"/><rect x="-40" y="-142" width="80" height="10" fill="#857c88"/><path d="M-66 -172 L66 -172 Q52 -142 0 -142 Q-52 -142 -66 -172Z" fill="#8a6a3a"/><path d="M-66 -172 L66 -172" stroke="#b98d3a" stroke-width="4"/>`);
    // a small stone church: nave, a square tower, lamplit door and windows. x,y = middle of the nave's foot
    const church = (x, y, s = 1, lit = true) => {
      const w = lit ? '#ffd27a' : '#2a2030';
      return G(x, y, s, `<rect x="-90" y="-96" width="150" height="96" fill="#a89a8c"/><path d="M-100 -96 L-15 -150 L70 -96Z" fill="#6a4a4a"/><rect x="60" y="-150" width="46" height="150" fill="#968878"/><path d="M54 -150 L83 -184 L112 -150Z" fill="#5a3e3e"/><path d="M74 -112 v-12 a9 9 0 0 1 18 0 v12Z" fill="${w}"/>`
        + `<path d="M-30 0 v-40 a15 15 0 0 1 30 0 v40Z" fill="${w}"/><path d="M-72 -50 v-16 a8 8 0 0 1 16 0 v16Z" fill="${w}"/><path d="M26 -50 v-16 a8 8 0 0 1 16 0 v16Z" fill="${w}"/>`)
        + (lit ? L.glow(x - 15 * s, y - 20 * s, 70 * s, '#ffcf6b', 0.45) : '');
    };
    // a young date palm just set in its hole. x,y = foot
    const sapling = (x, y, s = 1, inHole = true) => G(x, y, s, (inHole ? `<ellipse cx="0" cy="2" rx="22" ry="7" fill="#5a3f28"/>` : '') + `<path d="M-2 0 L-1 -16 L1 -16 L2 0Z" fill="${P.wood3}"/>` + [[-20, -24], [-12, -34], [0, -38], [12, -34], [20, -24]].map(([dx, dy]) => `<path d="M0 -15 Q${dx * 0.5} ${dy - 6} ${dx} ${dy} Q${dx * 0.45} ${dy * 0.6} 0 -12Z" fill="${P.leaf2}"/>`).join(''));
    const hole = (x, y, s = 1) => E(x, y, 22 * s, 7 * s, '#5a3f28') + E(x, y - 2 * s, 16 * s, 4 * s, '#3b2a1c');
    // black lava rock (a harra). pts = jagged outline left to right, base = bottom y
    const harra = (pts, base, c1, c2) => Pth(`M${pts[0][0]} ${base} ` + pts.map(([px, py]) => `L${px} ${py}`).join(' ') + ` L${pts[pts.length - 1][0]} ${base}Z`, c1) + rocks(pts.slice(1, -1).map(([px, py], i) => [px, py + 26 + (i % 2) * 10, 10 + (i % 3) * 4]), c2);

    // 1. the fire in the house at Jayy, kept burning day and night; a window on the night
    S.sln1 = () => room('#4a3628', '#2e2119') + windowArch(150, 250, 'night') + L.glow(420, 250, 300, '#ffb347', 0.3) + fireStand(420, 452, 1) + L.fire(420, 282, 0.7)
      + L.sticks(640, 456, 1.1) + L.sticks(690, 470, 0.9, false) + L.jug(230, 456, 1);
    // 2. the road to the farm passes a church; sunset over the fields and the cypresses
    S.sln2 = () => L.sky('dusk') + L.sun(650, 300, 46, '#ffb060') + L.peaks(300, '#5a3f72', 1071, 5, 90) + L.land(330, '#6e5060', 1072, 14) + cypress(130, 362, 120, '#2a3a40') + church(330, 360, 1) + cypress(480, 362, 100, '#2a3a40') + cypress(515, 366, 76, '#2a3a40')
      + L.land(372, '#7a5a50', 1073, 8) + Array.from({ length: 5 }, (_, i) => R(0, 392 + i * 22, 800, 22, i % 2 ? '#8a6a48' : '#7d6040')).join('') + `<path d="M140 500 Q230 430 314 364" stroke="#e8cfa0" stroke-width="30" fill="none" opacity=".55"/>`
      + L.steps(168, 478, 6, 24, -18, '#5a4030', 1) + L.flock(520, 150, 1074, 6, 90, 0.9, '#2a2036');
    // 3. teacher to teacher: a long road through the hills from town to town, a caravan at first light
    S.sln3 = () => L.sky('dawn') + L.sun(400, 300, 50) + L.peaks(290, '#6a5a8a', 1075, 6, 110) + L.land(320, '#8a6a7a', 1076, 22)
      + [[110, 300], [400, 288], [690, 296]].map(([tx, ty], i) => L.town(ty, 1077 + i, 3, ['#c9b09a', '#b99a88'], 1, tx - 50, tx + 50, 14, 26)).join('')
      + L.land(360, '#9a7a6a', 1080, 12) + `<path d="M400 500 Q250 450 330 410 Q420 370 250 340 Q180 326 110 304 M330 410 Q520 380 560 350 Q600 320 690 298 M250 340 Q330 314 400 290" stroke="#e8cfa0" stroke-width="12" fill="none" opacity=".55"/>`
      + L.land(440, '#a8846a', 1081, 8) + [0, 1, 2].map((i) => L.camel(300 + i * 110, 470 - i * 6, 0.75, i % 2 ? P.rock4 : P.rock3) + L.sack(294 + i * 110, 432 - i * 6, 0.3, '#b99a6b')).join('') + L.shrub(120, 480, 1, 1082) + L.shrub(720, 470, 0.9, 1083);
    // 4. "a land between two fields of black rock, with palm trees between them": Madina from afar
    S.sln4 = () => L.sky('day') + L.sun(400, 80, 36) + L.cloud(620, 90, 0.9) + L.land(300, '#d9c08f', 1084, 10)
      + harra([[0, 250], [60, 238], [130, 262], [200, 276], [260, 300], [310, 336], [340, 376]], 500, '#3a3438', '#2a2628') + harra([[460, 376], [490, 336], [560, 296], [620, 270], [690, 252], [750, 240], [800, 246]], 500, '#3a3438', '#2a2628')
      + [250, 290, 330, 370, 410, 450, 490, 530].map((x, i) => L.palm(x, 336 + (i % 2) * 6, 56 + (i % 3) * 10, i % 2 ? 4 : -4)).join('') + L.town(352, 1085, 4, [P.clay1, P.clay2], 0, 320, 480, 18, 30)
      + Pth('M150 500 Q250 400 310 352 Q400 334 490 352 Q550 400 650 500Z', '#cdb27e') + [250, 330, 410, 490, 560].map((x, i) => L.palm(x, 430 + (i % 2) * 14, 96 + (i % 2) * 22, i % 2 ? -6 : 6)).join('')
      + harra([[0, 392], [80, 372], [160, 398], [230, 440], [270, 500]], 500, '#2a2628', '#1d1a1c') + harra([[530, 500], [580, 436], [650, 400], [730, 384], [800, 392]], 500, '#2a2628', '#1d1a1c');
    // 5. three hundred young palms set in their holes, the grown grove behind; a digging hoe and a basket
    S.sln5 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(560, 80, 1) + L.land(260, '#cfe0b0', 1086, 10) + [40, 120, 200, 280, 360, 440, 520, 600, 680, 760].map((x, i) => L.palm(x, 276, 70 + (i % 3) * 12, i % 2 ? 4 : -4)).join('')
      + R(0, 280, 800, 220, '#b08a5c') + `<path d="M0 300 Q400 290 800 304" stroke="${P.sea1}" stroke-width="5" fill="none" opacity=".8"/>`
      + [[310, 9, 0.6], [350, 8, 0.8], [400, 7, 1], [460, 6, 1.2]].map(([y, n, s]) => Array.from({ length: n }, (_, i) => { const x = Math.round(400 + (i - (n - 1) / 2) * (800 / n) * 0.9); return (i === 0 && y === 460) ? hole(x, y, s) : sapling(x, y, s); }).join('')).join('')
      + `<g transform="translate(168 494) rotate(-26) scale(.9)"><rect x="-4" y="-120" width="8" height="120" rx="3" fill="${P.wood2}"/><path d="M-4 -120 L-36 -112 L-34 -96 L-4 -106Z" fill="#8d8a90"/></g>` + G(700, 486, 1, `<path d="M-40 -40 L40 -40 L32 0 L-32 0Z" fill="#c9a06a"/><path d="M-40 -40 L40 -40" stroke="#a8743f" stroke-width="5"/><path d="M-36 -26 h72 M-34 -12 h68" stroke="#a8743f" stroke-width="2.5"/>`) + sapling(684, 448, 0.8, false) + sapling(712, 450, 0.7, false);
  }

  // ---------- 65: روز بخشش ----------
  {
    // three colourings for the idols, so a crowd of them does not look like one repeated stone
    const idolC = [['#6d6672', '#8b8490', '#9a939f'], ['#7a5a44', '#94704f', '#a8825c'], ['#5e5a52', '#7d786c', '#918b7e']];
    const idolRow = (n, x0, x1, y, s, seed, dy = 0) => { const r = L.rng(seed); let o = ''; for (let i = 0; i < n; i++) { const x = Math.round(x0 + ((x1 - x0) * (i + 0.5)) / n + (r() - 0.5) * 10); o += idol(x, Math.round(y + (r() - 0.5) * dy), Math.round(s * (0.8 + r() * 0.35) * 100) / 100, idolC[Math.floor(r() * 3)]); } return o; };
    // a tuft of dry grass: thin and pale yellow-green
    const dryGrass = (x, y, s = 1, seed = 1) => L.grass(x, y, 7, 46 * s, seed, '#b7b25e') + L.grass(x + 6, y, 5, 34 * s, seed + 1, '#9fa04e');
    // the way down into Makka from the hills at sunrise: the town, the Ka'ba, and camels on the path (Bukhari 4281: he came on his she-camel)
    S.fth1 = () => L.sky('dawn') + L.glow(560, 250, 300, '#ffd9a0', 0.45) + L.sun(560, 252, 48) + L.peaks(290, '#6a5a8a', 651, 5, 150) + L.peaks(326, '#58487a', 652, 6, 96)
      + L.town(354, 653, 9, ['#b89a8a', '#a88a7e', '#c8aa96'], 0, 330, 800, 22, 44) + L.land(358, '#9a7a72', 3, 4) + E(560, 366, 74, 9, '#c8aa8e') + kaaba(560, 368, 46, 44, true)
      + Pth('M0 500 L0 300 Q130 300 230 362 Q320 420 380 500Z', '#7a5a6a') + Pth('M0 316 Q140 324 214 378 Q262 418 296 500 L344 500 Q296 414 238 370 Q150 306 0 300Z', '#c9a888')
      + [[40, 318, 0.3], [104, 330, 0.36], [168, 350, 0.44], [222, 390, 0.56], [266, 450, 0.7]].map(([x, y, s], i) => L.camel(x, y, s, i % 2 ? '#3a2c48' : '#2f2440')).join('')
      + L.flock(640, 150, 654, 5, 70, 0.9, '#3a2c48') + L.land(476, '#5a4248', 8, 6);
    // the House with idols set all round it (Bukhari 4287: «وحول البيت ستون وثلاثمائة نصب»)
    S.fth2 = () => L.sky('noon') + L.sun(130, 80, 36) + valley() + L.land(400, P.sand2, 5, 6) + idolRow(9, 150, 650, 404, 0.3, 661, 4) + kaaba(400, 436, 200, 190, true)
      + idolRow(7, 20, 270, 448, 0.42, 662, 10) + idolRow(7, 530, 780, 448, 0.42, 663, 10) + idolRow(9, 0, 800, 492, 0.58, 664, 8) + L.land(496, P.sand3, 9, 3);
    // close to the House: its door open, the plain wall inside with the pictures wiped away (Kafi 4/225), light falling on the empty ground
    S.fth3 = () => L.sky('day') + L.sun(720, 70, 32) + L.cloud(80, 90, 0.8) + kaaba(400, 452, 540, 392, false) + R(124, 54, 552, 10, '#6a6058')
      + R(330, 196, 140, 256, P.wood4) + R(344, 210, 112, 242, '#f3e6c8') + L.glow(400, 330, 120, '#fff3c4', 0.6) + R(344, 210, 112, 8, '#e6d6b2') + R(330, 196, 14, 256, P.wood2) + R(456, 196, 14, 256, P.wood2)
      + Pth('M470 452 L470 196 L538 214 L538 452Z', P.wood3) + [250, 300, 350, 400].map((y) => `<circle cx="522" cy="${y}" r="3.5" fill="${P.gold}"/>`).join('')
      + L.land(452, P.sand3, 6, 3) + Pth('M344 452 L456 452 L560 500 L240 500Z', '#f6e7c4', 'opacity=".3"') + L.dove(150, 482, 0.8) + L.dove(660, 488, 0.75, '#dfe3e7', true);
    // late afternoon over Makka: the Ka'ba, lamplit houses, doves coming down to the ground
    S.fth5 = () => L.sky('dusk') + L.sun(400, 300, 60, '#ffb060') + L.glow(400, 300, 260, '#ff9a40', 0.35) + L.peaks(306, '#4a3858', 655, 5, 150) + L.peaks(334, '#3e3050', 656, 6, 80)
      + L.town(358, 657, 10, ['#5a4248', '#4e3a44', '#64484e'], 0.35, 0, 800, 24, 50) + L.land(362, '#4a3438', 3, 4) + E(400, 380, 130, 12, '#6a5048') + kaaba(400, 384, 92, 86, true) + R(350, 292, 100, 92, '#2a2036', 'opacity=".3"')
      + L.flock(260, 150, 658, 7, 110, 1, '#2a2036') + L.flock(580, 120, 659, 5, 90, 0.9, '#2a2036') + L.land(440, '#3a2a30', 8, 6)
      + L.dove(250, 470, 0.85, '#e8dcd0') + L.dove(330, 480, 0.7, '#d8ccc0', true) + L.dove(560, 474, 0.8, '#e8dcd0', true) + L.land(492, '#2e2228', 9, 3);
    // the sanctuary: doves on the ground, a thorn tree, fresh grass and tufts of dry grass, the Ka'ba beyond (Kafi 4/226; Bukhari 1834)
    S.fth4 = () => L.sky('day') + L.sun(660, 86, 36) + L.cloud(220, 80, 0.9) + valley() + L.land(400, P.sand2, 5, 8) + kaaba(400, 408, 92, 86, true)
      + acacia(130, 440, 1.15) + acacia(690, 424, 0.8, '#6a8a56') + L.land(440, P.sand3, 6, 6)
      + L.grass(40, 470, 8, 50, 665, P.leaf2) + dryGrass(230, 476, 1, 666) + dryGrass(520, 470, 0.9, 667) + L.grass(700, 486, 8, 46, 668, P.leaf1)
      + L.dove(330, 462, 0.95) + L.dove(420, 476, 0.8, '#dfe3e7', true) + L.dove(610, 466, 0.85, '#e4e6ea') + L.flock(480, 170, 669, 6, 90, 0.9) + L.land(496, P.sand4, 9, 3);
  }

  // ---------- 67: پرچم خیبر ----------
  {
    // A stone fortress on a rise: wall with battlements, two towers, an arched gate (Bukhari 4211 «الحصن»). Origin = middle of the base.
    const fort = (x, y, s = 1, c = ['#a08a72', '#8a7660', '#5e4e40'], lit = 0) => {
      const [c1, c2, c3] = c;
      let o = R(-130, -80, 260, 80, c1);
      for (let i = 0; i < 10; i++) o += R(-96 + i * 20, -93, 12, 14, c1);
      for (let j = 1; j < 4; j++) o += `<line x1="-100" y1="${-j * 20}" x2="100" y2="${-j * 20}" stroke="${c3}" stroke-width="2" opacity=".3"/>`;
      for (const tx of [-150, 100]) {
        o += R(tx, -132, 50, 132, c2);
        for (let i = 0; i < 3; i++) o += R(tx + i * 19, -146, 12, 15, c2);
        o += R(tx + 21, -110, 8, 22, lit ? '#ffd27a' : c3, 'rx="4"');
      }
      o += `<path d="M-26 0 V-42 A26 26 0 0 1 26 -42 V0Z" fill="${c3}"/><path d="M-19 0 V-40 A19 19 0 0 1 19 -40 V0Z" fill="${lit ? '#2a2030' : P.wood3}"/>`;
      return G(x, y, s, o);
    };
    // a rocky rise with a flat top at (x, top)
    const mound = (x, top, w, c) => Pth(`M${x - w} 500 Q${x - w * 0.55} ${top} ${x} ${top} Q${x + w * 0.55} ${top} ${x + w} 500Z`, c);
    // a row of date palms (Khaybar's palms: al-Kafi 5/266)
    const grove = (y, seed, count, x0 = 0, x1 = 800, hMin = 80, c = null) => { const r = L.rng(seed); let o = ''; for (let i = 0; i < count; i++) { const x = x0 + (i + 0.5) * ((x1 - x0) / count) + (r() - 0.5) * 30; o += L.palm(Math.round(x), Math.round(y + r() * 16), Math.round(hMin + r() * 40), Math.round((r() - 0.5) * 22), c || P.wood3, c || P.leaf3); } return o; };
    // the flag: furled for the night, or flying
    const furled = (x, y, h = 190, c = '#2f7a4a') => `<g transform="translate(${x} ${y})"><rect x="-3" y="${-h}" width="6" height="${h}" fill="${P.wood3}"/><path d="M-6 ${-h} L0 ${-h - 18} L6 ${-h}Z" fill="#9aa0aa"/><path d="M3 ${-h + 6} q18 34 7 74 q-4 16 -7 26Z" fill="${c}"/><path d="M3 ${-h + 30} l10 7 M3 ${-h + 58} l9 7" stroke="#1d4a30" stroke-width="2.5"/></g>`;
    const flagUp = (x, y, h = 300, c = '#2f7a4a') => `<g transform="translate(${x} ${y})"><rect x="-4" y="${-h}" width="8" height="${h}" fill="${P.wood3}"/><path d="M-7 ${-h} L0 ${-h - 24} L7 ${-h}Z" fill="#c9c6cf"/><path class="flag" d="M4 ${-h + 6} q60 -18 124 4 q-12 42 0 86 q-62 -20 -124 0Z" fill="${c}"/><path d="M4 ${-h + 52} q60 -16 120 4" stroke="#256a3e" stroke-width="3" fill="none" opacity=".6"/></g>`;
    const redCamel = (x, y, s, c, flip = false, kneel = false) => G(x, y, 1, L.camel(0, 0, s, c, kneel), flip);
    // Khaybar by day: the fortress on a dark rocky rise, date palms and fields below (al-Kafi 5/266 «أرضها ونخلها»)
    S.khb1 = () => L.sky('day') + L.sun(660, 80, 36) + L.cloud(180, 80, 1) + L.cloud(470, 116, 0.7) + L.peaks(282, '#9a90a0', 671, 6, 70)
      + mound(610, 226, 210, '#6a626c') + mound(220, 242, 250, '#585058') + fort(220, 246, 0.85)
      + L.land(362, '#cbb488', 673, 10) + grove(424, 674, 10, 0, 800, 64) + L.land(450, '#9cb06a', 675, 8) + L.land(480, '#86a05a', 676, 5);
    // the night before: the camp below the dark fortress, the flag furled beside a tent
    S.khb2 = () => L.sky('night') + L.stars(677, 90, 250) + L.moon(650, 84, 24) + mound(230, 248, 250, '#1d1b32') + fort(230, 252, 0.85, ['#2c2a44', '#26243e', '#15132a'], 1)
      + mound(620, 236, 200, '#232139') + L.land(372, '#161632', 678, 10)
      + camp(436, [110, 250, 560, 700], 0.9, '#3a3660', '#6a5a8a', 0.4) + L.glow(400, 360, 120, '#ffcf6b', 0.18) + furled(400, 452) + L.palm(30, 480, 140, 10, '#0d0f24', '#0d0f24') + L.palm(780, 484, 120, -10, '#0d0f24', '#0d0f24') + L.land(474, '#0f1230', 680, 6);
    // morning: the flag flying before the camp, the sun coming up beside the fortress
    S.khb3 = () => L.sky('dawn') + L.glow(500, 300, 300, '#ffd9a0', 0.45) + L.sun(500, 300, 46) + mound(230, 240, 250, '#4c3c54') + fort(230, 244, 0.8, ['#7d6472', '#6c5564', '#4a3848'])
      + mound(670, 254, 200, '#56425c') + L.land(364, '#8a6a68', 681, 10)
      + camp(414, [100, 210, 610, 720], 0.85, '#e6d2b8', P.terra) + L.glow(380, 220, 170, '#fff3c4', 0.35) + flagUp(330, 486, 310) + L.land(476, '#6a4a48', 682, 5);
    // red camels at pasture: «حُمْر النَّعَم», the most prized of possessions
    S.khb4 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(560, 90, 1) + L.peaks(300, '#a99aa6', 683, 5, 70) + L.land(330, '#e0c79a', 684, 12)
      + acacia(740, 372, 0.85) + acacia(110, 360, 0.65) + L.land(384, P.sand2, 685, 8) + L.grass(40, 500, 8, 40, 686, '#8a9a5a') + L.grass(700, 500, 8, 40, 687, '#8a9a5a')
      + redCamel(640, 412, 0.8, '#a9573a', true) + redCamel(250, 436, 1.15, '#b5633f') + redCamel(450, 428, 1.0, '#a4502f', true) + redCamel(360, 482, 1.0, '#c0714a', false, true) + redCamel(590, 478, 1.3, '#9e4a2c', true);
    // the fortress gate: a great closed door, a road up to it, dust, and the flag at the foot of the road
    S.khb5 = () => L.sky('noon') + L.sun(120, 70, 34) + L.peaks(300, '#9a90a0', 688, 5, 60) + mound(560, 190, 420, '#5e5660')
      + R(300, 150, 500, 250, '#a08a72') + Array.from({ length: 13 }, (_, i) => R(304 + i * 38, 134, 22, 18, '#a08a72')).join('') + [1, 2, 3, 4, 5].map((j) => `<line x1="300" y1="${150 + j * 44}" x2="800" y2="${150 + j * 44}" stroke="#5e4e40" stroke-width="2" opacity=".25"/>`).join('')
      + R(290, 90, 90, 310, '#8a7660') + [0, 1, 2].map((i) => R(292 + i * 32, 74, 22, 18, '#8a7660')).join('') + R(330, 150, 10, 30, '#5e4e40', 'rx="5"')
      + L.door(570, 400, 160, 210) + L.land(442, '#8a7a68', 689, 8) + Pth('M490 400 L650 400 L580 500 L270 500Z', '#d6bf90')
      + rocks([[200, 452, 28], [90, 478, 40], [720, 470, 34], [780, 446, 22]], '#4f4850') + L.dust(330, 478, 1) + flagUp(150, 490, 250);
  }

  // ---------- 81: زیر یک عبا ----------
  {
    // a large striped woollen cloak (kisa) spread on the floor, seen in perspective, with a fringe; origin = middle of its near edge
    const kisa = (x, y, w = 340, h = 90, k = 0.74, base = '#7a4a34', band = '#d9b77a') => {
      const id = L.uid('ks'), d = `M${-w / 2} 0 Q${-w / 4} 8 0 3 Q${w / 4} -2 ${w / 2} 4 L${(w * k) / 2} ${-h} Q0 ${-h - 6} ${(-w * k) / 2} ${-h}Z`;
      let st = ''; for (let xb = -w / 2 + 22; xb < w / 2 - 10; xb += 46) st += `<path d="M${xb} 12 L${xb + 11} 12 L${Math.round((xb + 11) * k)} ${-h - 10} L${Math.round(xb * k)} ${-h - 10}Z" fill="${band}"/><path d="M${xb + 18} 12 L${xb + 22} 12 L${Math.round((xb + 22) * k)} ${-h - 10} L${Math.round((xb + 18) * k)} ${-h - 10}Z" fill="${band}" opacity=".55"/>`;
      const fr = Array.from({ length: Math.floor(w / 11) }, (_, i) => { const fx = Math.round(-w / 2 + 6 + i * 11); return `<line x1="${fx}" y1="2" x2="${fx - 2}" y2="15" stroke="${band}" stroke-width="2.2"/>`; }).join('');
      return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g transform="translate(${x} ${y})">${fr}<path d="${d}" fill="${base}"/><g clip-path="url(#${id})">${st}<ellipse cx="${-w / 6}" cy="${-h / 2}" rx="${w / 5}" ry="${h / 3}" fill="#000" opacity=".1"/><ellipse cx="${w / 5}" cy="${-h / 3}" rx="${w / 6}" ry="${h / 4}" fill="#fff" opacity=".07"/></g></g>`;
    };
    // a wrap woven of black hair with a pattern of small saddle shapes (Muslim 2424: «مرط مرحل من شعر أسود»), hung over a pole; origin = middle of the pole
    const mirt = (x, y, w = 220, h = 200) => {
      const id = L.uid('mr'), d = `M${-w / 2} 0 L${w / 2} 0 L${w / 2 + 10} ${h} Q${w / 4} ${h - 12} 0 ${h - 2} Q${-w / 4} ${h + 8} ${-w / 2 - 10} ${h - 6}Z`;
      let pat = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const px = Math.round(-w / 2 + 24 + c * ((w - 48) / 5) + (r % 2 ? 10 : 0)), py = 34 + r * 44; pat += `<path d="M${px - 12} ${py + 9} L${px - 6} ${py - 5} L${px + 6} ${py - 5} L${px + 12} ${py + 9}" stroke="#a8977e" stroke-width="3" fill="none" stroke-linejoin="round"/>`; }
      return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g transform="translate(${x} ${y})"><path d="${d}" fill="#2a2628"/><g clip-path="url(#${id})">${pat}${[0, 1, 2, 3].map((r) => R(-w / 2 - 20, 56 + r * 44, w + 40, 3, '#4a4244')).join('')}<path d="M${-w / 6} 0 Q${-w / 6 - 8} ${h / 2} ${-w / 6 + 4} ${h}" stroke="#000" stroke-opacity=".3" stroke-width="10" fill="none"/></g>${R(-w / 2 - 44, -7, w + 88, 12, P.wood3, 'rx="6"')}</g>`;
    };
    // the cloak spread on a mat in a room with an open door (al-Kafi 1/287: under the kisa, in the house of Umm Salama)
    S.kis1 = () => room('#6a4f3c', '#4a3528') + openDoor(640, 380, 130, 240, 'day') + Pth('M575 380 L705 380 L770 500 L480 500Z', '#f6e7c4', 'opacity=".18"') + niche(150, 340, 90, 160, '#3b2a22') + L.jug(150, 334, 0.8)
      + L.glow(360, 430, 220, '#fff3c4', 0.22) + mat(370, 496, 520, '#2f6f8b') + kisa(370, 474, 380, 92) + cushions([[140, 470, -12], [600, 478, 12]]);
    // Madina by day: flat-roofed houses, palms, doves on a roof
    S.kis2 = () => L.sky('day') + L.sun(140, 90, 38) + L.cloud(560, 80, 1) + L.town(322, 811, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 40, 90) + L.land(328, P.sand1, 3, 6)
      + L.palm(80, 440, 170, 8) + L.palm(690, 440, 150, -8) + L.house(220, 460, 360, 150, '#ead2aa', { win: true, winAt: 0.8, doorAt: 0.3 }) + L.dove(300, 293, 0.8) + L.dove(372, 292, 0.7, '#dfe3e7', true) + L.flock(520, 150, 812, 5, 80, 0.9) + R(0, 460, 800, 40, '#d9c08f');
    // a quiet room: daylight through an arched window, a scroll on a mat, a jug in the niche
    S.kis3 = () => room('#6a5444', '#4a3a2e') + windowArch(560, 250, 'day') + Pth('M516 250 L604 250 L700 500 L380 500Z', '#f6e7c4', 'opacity=".16"') + L.glow(560, 200, 120, '#fff3c4', 0.4) + L.dove(590, 238, 0.55, '#eef0f2', true)
      + niche(180, 372, 110, 200, '#3b2a22') + L.jug(180, 366, 0.9) + mat(420, 482, 320, '#2f6f8b') + scroll(420, 450, 1.5, -4);
    // the doorway of the room, its curtain tied back; a jug, a bowl, and the cloak folded by the wall
    S.kis4 = () => room('#6a4f3c', '#4a3528') + openDoor(400, 380, 150, 260, 'day') + Pth('M325 380 L475 380 L560 500 L240 500Z', '#f6e7c4', 'opacity=".2"')
      + Pth('M309 140 L372 140 Q352 250 374 304 Q342 330 336 380 L309 380Z', '#7a3d4a') + `<path d="M326 150 Q320 260 324 370 M344 150 Q336 250 350 300" stroke="#5a2a36" stroke-width="4" fill="none"/>` + E(366, 300, 9, 6, P.gold)
      + L.jug(160, 470, 1) + L.bowl(250, 482, 0.8) + kisa(620, 482, 220, 46, 0.86);
  }

  // ---------- 108. Abu Dharr, alone in the desert ----------
  const tabuk = (kind = 'noon') => karb(kind, '#e9d6ad', '#dcc391', '#cdb07a') + L.peaks(300, '#c9a888', 5, 6, 50);
  const bundle = (x, y, s = 1) => G(x, y, s, `<path d="M-30 0 Q-40 -36 -6 -44 Q34 -46 32 -8 Q30 4 -30 0Z" fill="#b99a6b"/><path d="M-18 -30 Q0 -44 22 -28" stroke="#8a6a44" stroke-width="3" fill="none"/><path d="M-6 -44 q6 -12 16 -4" stroke="#8a6a44" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  S.abz1 = () => tabuk() + L.sun(400, 70, 52, '#fff0a8') + ridgeArmy(304, 1081, 22, 0.7, 380, 780) + L.dust(600, 318, 1.2) + Pth('M80 500 Q260 420 420 372 Q560 334 780 316 L784 324 Q580 348 450 388 Q300 440 180 500Z', '#f3e3bb') + L.camel(170, 470, 1, '#8f7350') + L.steps(250, 452, 6, 40, -14, P.sand4, 1.1);
  S.abz2 = () => tabuk() + L.sun(130, 80, 46, '#fff0a8') + Pth('M0 470 Q400 400 800 440 L800 500 L0 500Z', '#f3e3bb') + L.camel(300, 452, 1.5, '#8f7350', true) + bundle(470, 456, 1) + L.steps(520, 458, 7, 36, -10, P.sand4, 1.2) + burnt(700, 400, 0.6);
  S.abz3 = () => tabuk() + L.sun(660, 80, 46, '#fff0a8') + L.glow(400, 300, 170, '#fff3c4', 0.45) + Pth('M520 404 Q524 330 580 318 Q640 312 660 404Z', '#8d867f') + Pth('M236 404 Q230 330 290 296 L352 272 Q430 258 492 282 L540 318 Q572 350 566 404Z', '#9a938c') + Pth('M352 272 Q430 258 492 282 L540 318 Q572 350 566 404 L498 404 Q506 336 430 306Z', '#857e78') + E(400, 300, 62, 13, P.sea1) + E(400, 298, 46, 8, '#cfeaf2') + skin(300, 428, 1) + L.steps(120, 470, 5, 30, -8, P.sand4, 1.2) + L.steps(560, 440, 5, 36, 6, P.sand4, 1.2);
  S.abz4 = () => tabuk() + L.sun(400, 70, 50, '#fff0a8') + camp(452, [100, 210, 320], 1.1) + L.dust(650, 318, 0.8) + L.steps(520, 430, 8, 34, -14, P.sand4, 1.1) + L.banner(390, 450, 120, '#2f7a4a', 1.3);
  S.abz5 = () => tabuk() + L.sun(130, 80, 44, '#fff0a8') + camp(388, [620, 710], 0.8) + L.glow(400, 400, 150, '#fff3c4', 0.5) + mat(400, 456, 300, '#2f6f8b') + skin(360, 430, 1.3) + L.bowl(480, 440, 1, brass, true);
  S.abz6 = () => karb('dusk', '#8f6a58', '#7a5548', '#5a3f38') + L.sun(640, 250, 46, '#ffb060') + L.stars(1087, 20, 160) + L.tent(200, 430, 1.2, '#cdb9a0', '#7a3d4a') + Pth('M360 500 Q470 420 560 372 Q660 328 800 316 L800 326 Q670 344 590 384 Q500 430 430 500Z', '#a9887a') + L.camel(650, 372, 0.6, '#3a2f3a') + L.camel(710, 360, 0.5, '#3a2f3a') + L.camel(600, 392, 0.7, '#3a2f3a') + L.dust(700, 350, 0.7, '#c9a890', 0.4);

  // ---------- 89. Hazrat Abbas and the waterskin ----------
  const furat = (y, c = P.sea2) => Pth(`M0 ${y} Q200 ${y - 14} 400 ${y} T800 ${y} L800 ${y + 70} Q600 ${y + 84} 400 ${y + 70} T0 ${y + 70}Z`, c) + `<path class="ripple" d="M120 ${y + 28} q25 -8 50 0 q25 8 50 0" stroke="#cfeaf2" stroke-width="2.5" fill="none"/><path class="ripple" d="M520 ${y + 44} q25 -8 50 0 q25 8 50 0" stroke="#cfeaf2" stroke-width="2.5" fill="none"/>`;
  S.abs1 = () => L.sky('night') + L.stars(891, 110, 300) + L.moon(590, 120, 40, false) + L.glow(590, 120, 130, '#fff3c4', 0.35) + L.land(330, '#141838', 3, 8) + L.land(400, '#1b1838', 6, 6) + camp(470, [120, 240, 560, 680], 1.2, '#3a3660', '#6a5a8a', 0.35) + L.banner(400, 470, 210, '#2f7a4a', 1.5) + skin(450, 470, 0.9) + L.land(484, '#0f1230', 8, 4);
  S.abs2 = () => L.sky('night') + L.stars(893, 110, 240) + L.moon(660, 80, 24) + L.land(300, '#141838', 3, 8) + [60, 150, 690, 760].map((x, i) => L.palm(x, 330, 110 + (i % 2) * 20, i % 2 ? 6 : -6, '#0d0f24', '#0d0f24')).join('') + furat(330, '#24406a') + L.land(410, '#1b1838', 6, 6)
    + [300, 360, 420, 480, 540].map((x, i) => skin(x, 440 + (i % 2) * 14, 0.8)).join('') + horse(150, 478, 1.1, false, '#2a2440') + horse(660, 478, 1.1, true, '#2a2440') + L.land(490, '#0f1230', 8, 3);
  S.abs3 = () => twoCamps('dusk') + L.sun(400, 240, 46, '#ffb060') + scroll(400, 452, 1.4, -10) + `<path d="M372 436 L428 470 M428 436 L372 470" stroke="#7a3d4a" stroke-width="6" stroke-linecap="round"/>`;
  S.abs5 = () => L.sky('day') + L.sun(130, 80, 40, '#fff0a8') + L.land(280, '#e6cf9f', 3, 8) + [600, 680, 750].map((x, i) => L.palm(x, 300, 90 + i * 12, -5)).join('') + furat(290) + L.land(366, P.sand2, 6, 6) + Pth('M0 392 Q400 356 800 392 L800 420 Q400 388 0 420Z', '#c9a878')
    + L.glow(400, 330, 150, '#fff3c4', 0.5) + L.banner(400, 400, 230, '#2f7a4a', 1.6) + skin(330, 404, 1.2) + L.land(470, P.sand3, 8, 4);
  S.abs6 = () => L.sky('dusk') + L.sun(400, 280, 60, '#ffb060') + L.glow(400, 190, 220, '#fff3c4', 0.5) + L.stars(897, 30, 150) + L.land(300, '#8f6a58', 3, 8) + [70, 150, 660, 740].map((x, i) => L.palm(x, 320, 100 + (i % 2) * 16, i % 2 ? 6 : -6, '#3a2a40', '#3a2a40')).join('') + furat(310, '#6a5a7a') + L.land(386, '#7a5548', 6, 6) + L.banner(400, 440, 170, '#2f7a4a', 1.4) + L.land(476, '#5a3f38', 8, 4);

  // ---------- 70. The Christian and the armour ----------
  const zirh = (x, y, s = 1) => G(x, y, s, `<path d="M-46 -96 L-18 -106 Q0 -90 18 -106 L46 -96 L80 -58 L58 -38 L42 -54 L42 -2 Q0 10 -42 -2 L-42 -54 L-58 -38 L-80 -58Z" fill="#8f98a3"/><path d="M-46 -96 L-18 -106 Q0 -90 18 -106 L46 -96 L42 -78 Q0 -62 -42 -78Z" fill="#a7b0ba"/>`
    + [-70, -58, -46, -34, -22, -10].map((yy, i) => `<path d="M${-40 + (i % 2) * 4} ${yy} ${'q4 5 8 0 '.repeat(i % 2 ? 9 : 10)}" stroke="#5d6570" stroke-width="1.6" fill="none"/>`).join('')
    + `<path d="M-42 -2 Q0 10 42 -2" stroke="#c9b060" stroke-width="5" fill="none"/><path d="M-18 -106 Q0 -90 18 -106" stroke="#c9b060" stroke-width="4" fill="none"/>`);
  const peg = (x, y, h = 190) => R(x - 6, y - h, 12, h, P.wood4) + R(x - 74, y - h + 4, 148, 10, P.wood3) + E(x, y, 46, 9, P.wood4);
  const qadiRoom = (kind = 'day') => room('#dcc59c', '#b9976a') + windowArch(170, 230, kind) + windowArch(630, 230, kind) + R(0, 96, 800, 14, '#b98d5c') + mat(400, 372, 230, '#7a3d4a') + cushions([[400, 336]], ['#2f6f8b']);
  S.zrh1 = () => L.sky('day') + L.sun(130, 90, 40, '#fff0a8') + L.town(340, 771, 9, [P.clay1, P.clay2, '#d9b98a'], 0, 0, 800, 50, 110) + L.land(340, P.sand2, 4, 6) + [90, 700].map((x, i) => L.palm(x, 380, 130, i ? -7 : 7)).join('') + L.land(430, '#e4cf9f', 6, 5) + peg(400, 440) + zirh(400, 420, 1.25) + L.sack(190, 452, 0.9) + L.jug(610, 450, 0.9) + L.land(474, P.sand3, 8, 4);
  S.zrh2 = () => qadiRoom() + L.glow(400, 400, 150, '#fff3c4', 0.5) + mat(400, 478, 330, '#2f6f8b') + zirh(400, 452, 0.95) + scroll(250, 360, 0.8, -8);
  S.zrh3 = () => qadiRoom() + L.glow(400, 300, 170, '#fff3c4', 0.45) + scales(400, 470, 0.95, 0) + zirh(620, 470, 0.6) + scroll(250, 360, 0.8, -8);
  S.zrh4 = () => room('#dcc59c', '#b9976a') + R(0, 96, 800, 14, '#b98d5c') + windowArch(170, 230, 'day') + openDoor(600, 384, 140, 250, 'day') + mat(240, 470, 260, '#7a3d4a') + L.steps(330, 452, 5, 46, -10, '#6a4a2e', 1.7) + L.steps(556, 446, 4, -46, 12, '#2f5f3a', 1.7);
  S.zrh5 = () => L.sky('day') + L.sun(660, 90, 40, '#fff0a8') + L.town(340, 777, 9, [P.clay1, P.clay2, '#d9b98a'], 0, 0, 800, 50, 110) + L.land(340, P.sand2, 4, 6) + L.palm(110, 390, 140, 8) + L.land(430, '#e4cf9f', 6, 5) + L.glow(400, 380, 170, '#fff3c4', 0.45) + horse(520, 452, 1.5, true, '#6a4a3a', '#2f7a4a') + peg(260, 446, 170) + zirh(260, 428, 1.05) + L.land(480, P.sand3, 8, 4);
  S.zrh6 = () => L.sky('dusk') + L.sun(400, 250, 56, '#ffb060') + L.town(340, 781, 9, ['#8f6a58', '#7a5548', '#9a7662'], 0.2, 0, 800, 50, 110) + L.land(340, '#8f6a58', 4, 6) + L.land(420, '#7a5548', 6, 5) + L.glow(400, 290, 190, '#fff3c4', 0.5) + scales(400, 462, 1.15, 0) + L.land(480, '#5a3f38', 8, 4);

  // ---------- 83. The harsh-tongued guest ----------
  const mule = (x, y, s = 1, flip = false) => horse(x, y, s, flip, '#8a8078', '#2f7a4a') + G(x, y, s, `<path d="M50 -98 l-3 -24 l10 18Z M58 -96 l5 -22 l6 20Z" fill="#8a8078"/>`, flip);
  S.shm1 = () => L.sky('day') + L.sun(660, 90, 38, '#fff0a8') + L.cloud(200, 90, 1) + L.town(310, 831, 9, [P.clay1, P.clay2, '#d9b98a'], 0, 120, 680, 40, 90) + L.land(310, '#e6cf9f', 3, 10) + L.palm(110, 350, 150, 10) + L.palm(700, 340, 110, -8) + L.land(360, P.sand2, 6, 12) + Pth('M0 440 Q400 380 800 440 L800 500 L0 500Z', '#f0dcb0') + L.camel(230, 446, 1.4, '#8f7350') + bundle(360, 456, 0.9) + L.steps(420, 452, 6, 40, -12, P.sand4, 1.2);
  S.shm2 = () => L.sky('day') + L.town(400, 842, 4, [P.clay1, P.clay2], 0, 250, 550, 60, 110) + lane('#cdb088', '#bfa27a', '#e4cf9f') + laneDoors(false) + mule(400, 456, 1.5) + gusts(832, 11, '#6a5a50') + L.dust(240, 456, 1, '#b8a58a', 0.4) + L.dust(590, 464, 0.9, '#b8a58a', 0.35);
  S.shm3 = () => L.sky('day') + L.sun(400, 110, 40, '#fff0a8') + L.town(400, 842, 4, [P.clay1, P.clay2], 0, 250, 550, 60, 110) + lane('#dcc099', '#cdb088', '#ecd9b0') + laneDoors(false) + L.glow(400, 380, 200, '#fff3c4', 0.6) + mule(400, 456, 1.5) + L.dove(220, 470, 0.9) + L.dove(590, 474, 0.8, '#dfe3e7', true) + L.flock(400, 150, 833, 6, 90, 1);
  S.shm4 = () => sofra() + shirt(200, 250, 1.05) + tray(400, 412, 0.8) + L.loaf(262, 432, 1) + L.loaf(316, 448, 0.9) + L.jug(548, 432, 0.9) + L.bowl(478, 452, 0.8) + pouch(606, 456, 0.5);
  S.shm5 = () => room('#dcc59c', '#b9976a') + R(0, 96, 800, 14, '#b98d5c') + windowArch(170, 230, 'day') + openDoor(570, 384, 150, 260, 'day') + L.glow(570, 300, 200, '#fff3c4', 0.5) + hangLamp(370, 150, 60) + mat(270, 470, 300, '#2f6f8b') + cushions([[210, 422], [322, 426, 6]]) + bundle(520, 462, 1.25);
  S.shm6 = () => L.sky('night') + L.stars(835, 110, 280) + L.moon(140, 90, 28) + L.town(330, 836, 9, ['#1a1c3e', '#20224a', '#262854'], 0.4, 0, 800, 40, 90) + L.land(334, '#141838', 3, 6) + L.house(300, 452, 230, 130, '#2a2c5a', { win: true, lit: true, winAt: 0.3 }) + L.glow(400, 400, 150, '#ffcf6b', 0.35) + L.palm(640, 446, 150, -8, '#0d0f24', '#0d0f24') + L.camel(170, 462, 1.2, '#3a3552', true) + L.land(474, '#0f1230', 6, 6);

  // ---------- 46. The sun in my right hand ----------
  const makkaNight = (far, near, ground) => L.peaks(300, far, 3, 4, 160) + L.peaks(350, near, 7, 5, 100) + L.land(384, ground, 4, 10);
  const majlis = () => room('#cdb28a', '#a8865c') + R(0, 96, 800, 14, '#a67c4e') + windowArch(160, 230, 'day') + windowArch(640, 230, 'day');
  S.aft1 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(600, 90, 1) + valley() + L.land(430, P.sand3, 6, 8) + kaaba(400, 440, 190, 200, true) + idol(170, 456, 0.7) + idol(232, 466, 0.5) + idol(620, 458, 0.7) + idol(680, 470, 0.5) + L.flock(580, 150, 461, 6, 90, 1);
  S.aft2 = () => majlis() + hangLamp(400, 150, 60) + mat(400, 474, 560, '#7a3d4a') + cushions([[180, 436, -8], [292, 420], [400, 414], [508, 420], [620, 436, 8]]) + L.jug(720, 404, 0.8);
  S.aft3 = () => L.sky('dusk') + L.town(400, 463, 4, ['#8f6a58', '#7a5548'], 0.2, 250, 550, 60, 110) + lane('#8a6a58', '#7a5a4c', '#a08068') + laneDoors(false) + gusts(463, 11, '#3a2f38') + L.steps(250, 484, 6, 34, -11, '#4a342e', 1.4) + L.steps(330, 492, 5, 34, -12, '#4a342e', 1.3) + L.steps(450, 490, 5, -6, -14, '#4a342e', 1.3);
  S.aft4 = () => L.sky('night') + L.stars(464, 70, 250) + L.glow(170, 130, 90, '#dfe6ff', 0.35) + L.moon(170, 130, 44) + L.glow(640, 140, 250, '#ffd27a', 0.8) + L.sun(640, 140, 58, '#ffe08a') + makkaNight('#3a3358', '#2a2548', '#5a4a5e') + L.land(430, '#6a5560', 6, 8) + L.glow(400, 400, 170, '#fff3c4', 0.3) + kaaba(400, 446, 124, 128, true);
  S.aft5 = () => room('#cdb28a', '#a8865c') + R(0, 96, 800, 14, '#a67c4e') + windowArch(160, 230, 'day') + openDoor(610, 384, 140, 250, 'day') + L.glow(610, 300, 190, '#fff3c4', 0.5) + mat(250, 470, 300, '#7a3d4a') + cushions([[196, 424], [308, 428, 6]]) + L.steps(340, 436, 5, 46, -5, '#6a4a2e', 1.8) + L.steps(566, 452, 4, -46, 5, '#2f5f3a', 1.8);
  S.aft6 = () => L.sky('night') + L.stars(466, 110, 280) + L.moon(660, 90, 28) + makkaNight('#1a1c3e', '#141838', '#262148') + L.land(430, '#20224a', 6, 8) + kaaba(450, 444, 150, 156, true) + L.house(90, 456, 200, 116, '#2a2c5a', { win: true, lit: true, winAt: 0.5 }) + L.glow(190, 400, 130, '#ffcf6b', 0.4) + L.land(478, '#0f1230', 6, 6);

  // ---------- 72. The oven and the orphans ----------
  // a hand basket («زنبيل») with food in it. Origin = middle of its base.
  const zanbil = (x, y, s = 1) => G(x, y, s, `<path d="M-36 -34 Q0 -100 36 -34" stroke="#a07a44" stroke-width="5" fill="none"/><path d="M-26 -34 q8 -16 20 -8 q8 -12 22 -2 q10 -6 14 10Z" fill="#e6c98a"/><circle cx="-12" cy="-40" r="7" fill="#7a3d2a"/><circle cx="12" cy="-42" r="7" fill="#8a4a30"/><path d="M-44 -34 Q-40 0 -30 0 L30 0 Q40 0 44 -34Z" fill="#c9a064"/><path d="M-42 -24 H42 M-38 -12 H38" stroke="#a07a44" stroke-width="3" fill="none"/><path d="M-44 -34 Q0 -24 44 -34" stroke="#8a6a3c" stroke-width="4" fill="none"/>`);
  // the clay bread oven («التنور»), with its fire lit or not. Origin = middle of its base.
  const tanur = (x, y, s = 1, lit = true) => G(x, y, s, `<path d="M-66 0 Q-78 -96 -34 -116 L34 -116 Q78 -96 66 0Z" fill="#b9805a"/><path d="M-66 0 Q-78 -96 -34 -116 L-20 -116 Q-56 -92 -46 0Z" fill="#c99470"/><ellipse cx="0" cy="-116" rx="34" ry="9" fill="#5a3422"/>`
    + (lit ? `<ellipse cx="0" cy="-117" rx="26" ry="6" fill="#ffb347" opacity=".9"/><g class="flick"><path d="M-22 -116 C-30 -140 -12 -150 -8 -170 C0 -152 8 -160 6 -180 C22 -158 30 -140 22 -116Z" fill="#f08a2c"/><path d="M-10 -116 C-14 -130 -4 -138 0 -150 C6 -138 12 -130 10 -116Z" fill="#ffd27a"/></g>` : '')
    + `<path d="M-16 0 v-22 a16 16 0 0 1 32 0 v22Z" fill="#3a2016"/>`);
  const shutDoor = (x, y, w, h) => `<path d="M${x - w / 2 - 10} ${y} v${-h + w / 2} a${w / 2 + 10} ${w / 2 + 10} 0 0 1 ${w + 20} 0 v${h - w / 2}Z" fill="#a67c4e"/><path d="M${x - w / 2} ${y} v${-h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2}Z" fill="#6a4a2e"/><path d="M${x} ${y} v${-h}" stroke="#4a3220" stroke-width="3"/><circle cx="${x - 14}" cy="${y - h * 0.45}" r="6" fill="#c9a23a"/><circle cx="${x + 14}" cy="${y - h * 0.45}" r="6" fill="#c9a23a"/>`;
  S.tnr1 = () => L.sky('day') + L.sun(400, 110, 38, '#fff0a8') + L.town(400, 721, 4, [P.clay1, P.clay2], 0, 250, 550, 60, 110) + lane('#dcc099', '#cdb088', '#ecd9b0') + laneDoors(false) + skin(330, 468, 1.6) + L.steps(420, 470, 6, 30, -11, '#a08060', 1.3);
  S.tnr2 = () => L.sky('night') + L.stars(722, 90, 260) + L.moon(650, 90, 30) + L.town(330, 722, 9, ['#1a1c3e', '#20224a', '#262854'], 0.15, 0, 800, 40, 90) + L.land(334, '#141838', 3, 6) + L.house(250, 452, 240, 130, '#2a2c5a', { win: true, lit: true, winAt: 0.5 }) + L.glow(370, 396, 150, '#ffcf6b', 0.4) + L.land(474, '#0f1230', 6, 6) + zanbil(580, 478, 1.1);
  S.tnr3 = () => front() + shutDoor(420, 434, 130, 230) + windowArch(180, 300, 'day') + zanbil(590, 470, 1.3) + L.steps(730, 480, 4, -30, -3, '#b89868', 1.3);
  S.tnr4 = () => room('#cdb28a', '#a8865c') + R(0, 96, 800, 14, '#a67c4e') + windowArch(160, 230, 'day') + mat(300, 480, 380, '#7a3d4a') + L.bowl(210, 446, 1.3, P.clay3, false) + Pth('M165 418 Q210 384 255 418Z', '#f3e6c8')
    + E(390, 448, 54, 13, '#b98d3a') + E(390, 444, 46, 10, P.gold) + [[-24, -2], [-8, -6], [8, -3], [22, -6], [0, -12]].map(([dx, dy]) => E(390 + dx, 442 + dy, 9, 5.5, '#5a2e1e')).join('')
    + E(585, 470, 17, 12, '#7d7a80') + E(665, 470, 17, 12, '#6d6a70') + L.glow(625, 450, 80, '#ffb347', 0.4) + L.fire(625, 476, 0.55) + L.pot(625, 458, 1.1);
  S.tnr5 = () => room('#5a4636', '#3b2a22') + L.glow(400, 300, 320, '#ffb347', 0.5) + tanur(400, 474, 1.9) + L.glow(400, 200, 130, '#ffd27a', 0.5) + L.sticks(640, 474, 1) + L.bowl(170, 462, 1.1, P.clay3, false) + Pth('M132 438 Q170 410 208 438Z', '#f3e6c8');
  S.tnr6 = () => room('#dcc59c', '#b9976a') + R(0, 96, 800, 14, '#b98d5c') + openDoor(580, 384, 150, 260, 'day') + L.glow(580, 300, 200, '#fff3c4', 0.5) + L.glow(200, 330, 110, '#ffb347', 0.4) + tanur(200, 474, 1.25) + zanbil(370, 474, 1) + skin(490, 480, 1.1);

  // ---------- 84. The servant and the dog ----------
  const halfLoaf = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-34 0 A34 34 0 0 1 34 0Z" fill="#d9a85c"/><path d="M-26 -2 A26 26 0 0 1 26 -2Z" fill="#edc98a"/><path d="M-34 0 l8 -4 l8 5 l9 -5 l9 5 l9 -5 l9 5 l8 -4 l8 3Z" fill="#f6e2b4"/></g>`;
  // a walled garden («حائط»): fruit trees behind a low clay wall
  const orchard = (seed) => L.sky('day') + L.sun(130, 90, 38) + L.cloud(600, 90, 1) + L.land(300, '#a9c79a', 3, 20) + [90, 250, 410, 570, 730].map((x, i) => tree(x, 372, 1.15, i % 2 ? P.leaf3 : P.leaf2, i % 2 ? '#f0a030' : '#d4472a', seed + i)).join('')
    + R(0, 340, 800, 50, '#d6b98a') + R(0, 334, 800, 10, '#c4a070') + L.land(396, '#cfe0b0', 6, 8);
  S.ghl1 = () => orchard(841) + L.flock(430, 130, 842, 6, 90, 1) + L.loaf(310, 456, 1.2) + dog(500, 470, 1.6);
  S.ghl2 = () => L.sky('day') + L.land(240, '#a9c79a', 3, 20) + tree(110, 340, 1.7, P.leaf2, '#d4472a', 843) + tree(700, 336, 1.6, P.leaf3, '#f0a030', 844) + L.land(350, '#cfe0b0', 6, 10) + L.glow(360, 430, 220, '#fff3c4', 0.5)
    + halfLoaf(250, 462, 1.7, -8) + halfLoaf(400, 466, 1.7, 8) + dog(590, 474, 2.1);
  S.ghl3 = () => orchard(845) + smallDoor(400, 392, 74, 112) + L.steps(430, 420, 6, 44, 10, '#9db08a', 1.4) + halfLoaf(190, 462, 1) + dog(280, 472, 1.3);
  S.ghl4 = () => orchard(846) + openDoor(400, 392, 84, 122, 'day') + L.glow(400, 380, 150, '#fff3c4', 0.5) + L.steps(690, 478, 6, -44, -9, '#9db08a', 1.4) + dog(250, 472, 1.3);
  S.ghl5 = () => L.sky('day') + L.sun(660, 90, 40) + L.cloud(190, 90, 1.1) + L.land(290, '#a9d0a0', 3, 22) + [100, 260, 420, 580, 740].map((x, i) => tree(x, 344, 1, P.leaf2, '#d4472a', 847 + i)).join('') + L.land(352, '#bfe0a8', 5, 10)
    + [170, 400, 630].map((x, i) => tree(x, 452, 1.7, i === 1 ? P.leaf3 : P.leaf2, i === 1 ? '#f0a030' : '#d4472a', 853 + i)).join('') + L.land(456, P.leaf2, 8, 8) + L.flock(400, 120, 857, 8, 120, 1) + L.dove(290, 474, 0.9) + dog(540, 482, 1.2);
  S.ghl6 = () => sofra() + L.loaf(300, 420, 1) + L.loaf(380, 440, 0.9) + L.bowl(470, 430, 0.9) + L.jug(540, 418, 0.8) + halfLoaf(600, 484, 0.9) + dog(700, 486, 1.2, true);

  // ---------- 102. The stranger in the bathhouse ----------
  // a town bathhouse from outside: low walls, three domes with glass roundels. Origin = middle of its base.
  const hmHouse = (x, y, s = 1) => G(x, y, s, [-130, 0, 130].map((dx) => `<path d="M${dx - 64} -156 A64 64 0 0 1 ${dx + 64} -156Z" fill="#cdb088"/><circle cx="${dx - 26}" cy="-180" r="6" fill="#bfe6ee"/><circle cx="${dx}" cy="-198" r="6" fill="#bfe6ee"/><circle cx="${dx + 26}" cy="-180" r="6" fill="#bfe6ee"/>`).join('')
    + `<rect x="-214" y="-150" width="428" height="150" fill="#dcc099"/><rect x="-220" y="-160" width="440" height="14" fill="#b98d5c"/><path d="M-44 0 v-76 a44 44 0 0 1 88 0 v76Z" fill="#a67c4e"/><path d="M-34 0 v-74 a34 34 0 0 1 68 0 v74Z" fill="#4a3226"/>`
    + [-150, 150].map((dx) => `<path d="M${dx - 14} -70 v-22 a14 14 0 0 1 28 0 v22Z" fill="#6a4a3a"/>`).join(''));
  const steam = (x, y, s = 1, op = 0.45) => G(x, y, s, `<g class="bob" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="${op}"><path d="M-24 0 q-14 -22 0 -44 q14 -22 0 -44"/><path d="M4 -8 q-14 -22 0 -44 q14 -22 0 -44"/><path d="M30 0 q-14 -22 0 -44 q14 -22 0 -44"/></g>`);
  // inside the bathhouse: stone walls, arched alcoves, light falling from the roundels in the dome
  const hmRoom = () => room('#c9b89a', '#9a8f80') + [130, 400, 670].map((x) => `<path d="M${x - 92} 392 v-170 a92 92 0 0 1 184 0 v170Z" fill="#b5a385"/>`).join('')
    + [250, 400, 550].map((x) => `<circle cx="${x}" cy="34" r="13" fill="#fff3c4"/>` + Pth(`M${x - 13} 34 L${x + 13} 34 L${x + 74} 500 L${x - 74} 500Z`, '#fff3c4', 'opacity=".12"')).join('');
  const lung = (x, y, s = 1, c = '#b5433a') => G(x, y, s, `<rect x="-52" y="-24" width="104" height="24" rx="7" fill="${c}"/><rect x="-52" y="-18" width="104" height="4" fill="#f1e2c0"/><rect x="-52" y="-9" width="104" height="4" fill="#f1e2c0"/>`);
  // a plate of «جوزينج» (walnut-and-sugar sweets)
  const jawz = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="70" ry="17" fill="${brass}"/><ellipse cx="0" cy="-4" rx="62" ry="13" fill="${P.gold}"/>`
    + [[-34, -8], [0, -6], [34, -8], [-17, -20], [17, -20], [0, -33]].map(([dx, dy]) => `<path d="M${dx - 18} ${dy} l18 -9 l18 9 l-18 9Z" fill="#d9a85c"/><path d="M${dx - 18} ${dy} l18 9 l18 -9 v5 l-18 9 l-18 -9Z" fill="#b9803a"/><ellipse cx="${dx}" cy="${dy - 1}" rx="5" ry="3.5" fill="#7a4a2a"/>`).join(''));
  S.hmm1 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(190, 90, 1) + L.town(336, 1021, 8, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 36, 70) + L.land(340, '#e6cf9f', 3, 6)
    + steam(280, 250, 0.9, 0.5) + steam(540, 256, 0.8, 0.45) + hmHouse(400, 446, 1) + L.palm(90, 456, 170, 6) + L.palm(720, 458, 150, -8) + L.land(452, P.sand2, 6, 6) + L.steps(400, 492, 4, 0, -11, '#b89868', 1.2);
  S.hmm2 = () => hmRoom() + E(400, 440, 240, 52, '#8d8a90') + E(400, 432, 222, 44, P.sea1) + `<path class="ripple" d="M300 430 q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0" stroke="#d8f0f4" stroke-width="2.5" fill="none"/>`
    + steam(310, 400, 1, 0.5) + steam(500, 396, 1.1, 0.45) + L.bowl(130, 474, 1.1, brass, true) + L.jug(690, 470, 1.1, brass) + lung(640, 486, 0.8);
  S.hmm3 = () => hmRoom() + L.glow(400, 330, 220, '#fff3c4', 0.4) + R(180, 430, 440, 30, '#8d8a90', 'rx="6"') + R(180, 430, 440, 8, '#a5a2a8', 'rx="4"') + L.bowl(400, 428, 1.7, brass, true)
    + `<path class="ripple" d="M366 412 q17 -6 34 0 q17 6 34 0" stroke="#d8f0f4" stroke-width="2" fill="none"/>` + lung(250, 430, 0.9) + L.jug(560, 428, 1, brass) + steam(400, 380, 1, 0.5) + sandal(330, 486, -10) + sandal(380, 492, 8);
  S.hmm4 = () => front() + openDoor(400, 434, 150, 250, 'day') + steam(400, 190, 1, 0.5) + windowArch(150, 300, 'day') + windowArch(650, 300, 'day')
    + [[250, 470, -12], [292, 480, 6], [520, 466, 10], [562, 478, -8], [330, 452, 4], [470, 450, -6], [610, 462, 14], [200, 458, 8]].map(([x, y, r]) => sandal(x, y, r)).join('');
  S.hmm5 = () => room('#4a4060', '#33294a') + windowArch(170, 230, 'night') + windowArch(630, 230, 'night') + hangLamp(400, 150, 60) + L.glow(400, 330, 240, '#ffcf6b', 0.3)
    + mat(400, 474, 560, '#7a3d4a') + cushions([[180, 436, -8], [292, 420], [400, 414], [508, 420], [620, 436, 8]]);
  S.hmm6 = () => sofra() + jawz(400, 426, 1.5) + L.loaf(250, 436, 0.8) + L.bowl(550, 432, 0.8) + L.jug(600, 404, 0.7);

  // ---------- 95. Imam Baqir and the Christian man ----------
  S.bqr1 = () => masjid() + niche(400, 392, 130, 210, '#b98d5c') + hangLamp(400, 120, 50) + mat(400, 486, 360, '#2f6f8b') + L.glow(400, 446, 130, '#fff3c4', 0.5) + scroll(330, 452, 1.2, -8) + scroll(472, 456, 1.1, 10);
  S.bqr2 = () => L.sky('day') + L.sun(400, 110, 38, '#fff0a8') + L.town(400, 951, 4, [P.clay1, P.clay2], 0, 250, 550, 60, 110) + lane('#dcc099', '#cdb088', '#ecd9b0') + laneDoors(false)
    + L.steps(270, 484, 4, 26, -8, '#a08060', 1.3) + L.steps(530, 452, 4, -26, 6, '#a08060', 1.3);
  S.bqr3 = () => room('#cdb28a', '#a8865c') + R(0, 96, 800, 14, '#a67c4e') + windowArch(640, 230, 'day') + R(90, 250, 250, 10, P.wood2) + [130, 200, 270].map((x) => L.bowl(x, 250, 0.6, P.clay3, false)).join('') + L.jug(315, 250, 0.6)
    + L.glow(300, 440, 110, '#ffb347', 0.45) + E(256, 480, 20, 13, '#7d7a80') + E(344, 480, 20, 13, '#6d6a70') + L.fire(300, 484, 0.7) + L.pot(300, 462, 1.5) + L.sticks(500, 478, 1) + L.loaf(620, 470, 1) + L.loaf(636, 456, 0.9);
  S.bqr4 = () => L.sky('day') + L.sun(400, 130, 48, '#fff0a8') + L.glow(400, 130, 280, '#fff3c4', 0.5) + L.cloud(150, 110, 1) + L.cloud(660, 90, 0.9) + L.land(330, '#e6cf9f', 3, 14) + L.palm(110, 420, 190, 8) + L.palm(700, 424, 170, -8)
    + L.land(420, P.sand2, 6, 8) + L.dove(320, 452, 1.4) + L.dove(480, 452, 1.4, '#dfe3e7', true) + L.grass(200, 470, 6, 16, 953) + L.grass(600, 474, 6, 16, 954);
  S.bqr5 = () => room('#5a3f2e', '#3b2a22') + openDoor(400, 384, 180, 290, 'day') + Pth('M310 384 L490 384 L610 500 L190 500Z', '#f6e7c4', 'opacity=".22"') + L.flock(400, 230, 955, 4, 40, 0.8) + L.steps(400, 492, 4, 0, -24, '#f6e7c4', 1.2);
  S.bqr6 = () => court() + hangLamp(200, 130, 60) + hangLamp(600, 130, 60) + throne(400, 378, 0.9);
  S.bqr7 = () => majlis() + L.glow(400, 330, 200, '#fff3c4', 0.35) + mat(400, 474, 560, '#2f6f8b') + cushions([[180, 436, -8], [292, 420], [508, 420], [620, 436, 8]]) + cushions([[400, 404]], ['#7a3d4a']) + scroll(400, 452, 1, 0) + L.jug(720, 404, 0.8);

  // ---------- 43. Lady Khadija, the first to stand by him ----------
  const bale = (x, y, s = 1, c = '#a34a3a', band = '#e6c98a') => G(x, y, s, `<rect x="-40" y="-46" width="80" height="46" rx="10" fill="${c}"/><rect x="-40" y="-46" width="80" height="12" rx="6" fill="#ffffff" opacity=".12"/><rect x="-22" y="-46" width="6" height="46" fill="${band}"/><rect x="16" y="-46" width="6" height="46" fill="${band}"/>`);
  const loaded = (x, y, s = 1, c = '#a34a3a', kneel = false) => L.camel(x, y, s, '#a9824f', kneel) + bale(x - 2 * s, y - (kneel ? 36 : 58) * s, s * 0.5, c);
  const cellTower = (x, y, s = 1) => G(x, y, s, `<rect x="-46" y="-150" width="92" height="150" fill="#cdb79a"/><rect x="-46" y="-150" width="22" height="150" fill="#dcc8ac"/><path d="M-56 -150 Q0 -214 56 -150Z" fill="#a8866a"/><path d="M-14 -62 v-34 a14 14 0 0 1 28 0 v34Z" fill="#3b2a22"/><circle cx="0" cy="-76" r="5" fill="#ffcf6b"/><path d="M-18 0 v-34 a18 18 0 0 1 36 0 v34Z" fill="#5a3f2e"/>` + [[-30, -120], [22, -128], [-8, -24], [30, -40]].map(([a, b]) => `<rect x="${a}" y="${b}" width="14" height="7" rx="2" fill="#b9a184"/>`).join(''));
  const makka = (sun = 650) => L.sky('day') + L.sun(sun, 90, 36) + valley() + L.town(372, 431, 7, [P.clay1, P.clay2, P.clay3], 0, 0, 800, 36, 76) + L.land(404, P.sand3, 6, 8);
  S.khd1 = () => makka() + L.house(40, 470, 250, 150, '#e3c99c', { win: true, winAt: 0.72, doorAt: 0.3 })
    + bale(380, 476, 1.1) + bale(470, 478, 1.1, '#2f6f8b') + bale(424, 432, 1.05, '#8a6a2a') + L.sack(560, 478, 1.1) + L.sack(612, 482, 1, '#a98a5b') + L.jug(680, 480, 1) + L.jug(722, 484, 0.85, P.clay2) + chest(330, 484, 0.8);
  S.khd2 = () => L.sky('day') + L.sun(660, 90, 40) + L.cloud(180, 90, 1) + L.peaks(300, '#c9a98a', 432, 5, 80) + L.land(316, '#e6cf9f', 3, 12)
    + [0, 1, 2].map((i) => loaded(400 + i * 92, 338 - i * 3, 0.72, ['#a34a3a', '#2f6f8b', '#5a7a4a'][i])).join('')
    + L.land(392, P.sand2, 6, 8) + cellTower(704, 430, 1) + E(250, 452, 150, 20, '#8a7a5a', 'opacity=".35"') + tree(250, 452, 1.9, P.leaf2, null, 433)
    + L.grass(120, 470, 5, 16, 434) + L.grass(420, 474, 5, 14, 435);
  S.khd3 = () => bazaar() + scales(400, 470, 0.95, 0) + bale(160, 478, 1.1) + bale(238, 480, 1.1, '#2f6f8b') + bale(198, 434, 1.05, '#8a6a2a') + bale(590, 478, 1.1, '#5a7a4a') + bale(668, 480, 1.1) + bale(628, 434, 1.05, '#2f6f8b')
    + [[330, 484], [346, 480], [362, 486], [440, 484], [456, 480], [472, 486]].map(([x, y]) => coin(x, y)).join('');
  S.khd4 = () => L.sky('night') + L.stars(436, 60, 260) + L.moon(140, 90, 28) + L.peaks(330, '#141838', 437, 5, 70) + L.town(360, 438, 7, ['#2a2853', '#34315f', '#262148'], 0.4, 0, 800, 36, 70) + L.land(392, '#1b1838', 4, 8)
    + L.glow(400, 330, 170, '#ffcf6b', 0.35) + L.house(280, 468, 240, 170, '#3d3766', { win: true, lit: true, winAt: 0.7, doorAt: 0.3 }) + L.lamp(560, 470, 1.2)
    + L.steps(700, 486, 5, -30, -3, '#6a6590', 1.2);
  S.khd5 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(600, 90, 1) + valley() + L.land(410, P.sand3, 6, 8) + kaaba(400, 404, 150, 150, true)
    + mat(400, 492, 620, '#7a3d4a') + cushions([[170, 462, -8], [260, 452], [540, 452], [630, 462, 8]]) + tray(400, 464, 0.8) + L.jug(700, 452, 0.8);
  S.khd6 = () => room('#3a3050', '#2a2238') + windowArch(660, 240, 'night') + hangLamp(400, 110, 60) + L.glow(400, 330, 220, '#ffcf6b', 0.3)
    + smat(400, 420, 0.8, '#2f6f8b') + smat(300, 486, 0.95, '#7a3d4a') + smat(520, 486, 0.95, '#5a7a4a');
  S.khd7 = () => L.sky('night') + L.stars(439, 80, 300) + L.glow(400, 130, 170, '#fff6d8', 0.6) + bigStar(400, 130, 4, 0) + [[300, 180], [500, 180], [350, 90], [450, 90]].map(([x, y], i) => bigStar(x, y, 1.3, i + 1)).join('')
    + nightHills() + L.glow(400, 440, 90, '#ffcf6b', 0.35) + L.house(330, 474, 140, 86, '#2f2b55', { win: true, lit: true, winAt: 0.7, doorAt: 0.3 });
  // ---------- 54. The pact of brotherhood ----------
  const madina = (sun = 400) => L.sky('day') + L.sun(sun, 100, 40) + L.cloud(160, 90, 0.9) + L.town(310, 541, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 34, 70) + [40, 130, 670, 760].map((x, i) => L.palm(x, 314, 100, i % 2 ? 5 : -5)).join('') + L.land(316, P.sand1, 3, 6);
  const dates = (x, y, s = 1) => G(x, y, s, [[-8, 0], [0, 6], [8, 0], [-4, 12], [4, 12], [0, 20]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="5" ry="7" fill="#8a4a20"/>`).join(''));
  const keyS = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><circle cx="-34" cy="0" r="15" fill="none" stroke="${P.gold}" stroke-width="8"/><rect x="-20" y="-4" width="66" height="8" rx="3" fill="${P.gold}"/><rect x="28" y="2" width="7" height="14" fill="${P.gold}"/><rect x="40" y="2" width="6" height="10" fill="${P.gold}"/></g>`;
  S.ukh1 = () => madina(620) + Pth('M330 500 Q380 400 400 318 Q420 400 470 500Z', '#ecd9b0') + L.steps(396, 486, 7, 2, -22, '#b99a6b', 1.3) + L.steps(424, 476, 6, -2, -22, '#b99a6b', 1.2)
    + bale(180, 478, 0.9, '#8a6a2a') + L.sack(236, 482, 0.9) + staff(150, 480, 120, -12) + L.sack(620, 480, 0.9, '#a98a5b') + L.jug(664, 484, 0.8);
  S.ukh2 = () => madina() + mat(400, 498, 700, '#cdb07a')
    + cushions([[120, 444, -6], [196, 444, 6], [330, 432, -6], [406, 432, 6], [540, 444, -6], [616, 444, 6], [224, 484, -6], [300, 484, 6], [470, 484, -6], [546, 484, 6]], ['#7a3d4a', '#7a3d4a', '#2f6f8b', '#2f6f8b', '#5a7a4a', '#5a7a4a', '#8a6a2a', '#8a6a2a', '#6a2f6e', '#6a2f6e'])
    + L.dove(676, 474, 1.1) + L.dove(726, 480, 1, '#dfe3e7', true);
  S.ukh3 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(600, 90, 1) + L.land(300, '#a9c79a', 3, 20) + [90, 250, 410, 570, 730].map((x, i) => L.palm(x, 380, 190 + (i % 2) * 24, i % 2 ? 8 : -8) + dates(x + (i % 2 ? 22 : -4), 380 - 176 - (i % 2) * 24, 1.3)).join('')
    + L.land(396, '#8fb37a', 5, 10) + zanbil(300, 478, 1.2) + zanbil(480, 480, 1.2) + L.grass(120, 480, 6, 18, 542) + L.grass(660, 482, 6, 18, 543);
  S.ukh4 = () => L.sky('night') + L.stars(544, 60, 260) + L.moon(660, 90, 28) + L.town(340, 545, 8, ['#2a2853', '#34315f', '#262148'], 0.6, 0, 800, 34, 70) + L.palm(70, 352, 110, 6, '#0d0f24', '#0d0f24') + L.palm(730, 352, 100, -6, '#0d0f24', '#0d0f24') + L.land(352, '#1b1838', 4, 8)
    + L.glow(400, 440, 190, '#ffb347', 0.4) + mat(400, 498, 520, '#5a3f4e') + L.fire(400, 430, 0.8) + L.pot(400, 410, 1.2)
    + L.bowl(250, 470, 0.9, P.clay3, false) + L.bowl(320, 478, 0.9, P.clay3, false) + L.bowl(480, 478, 0.9, P.clay3, false) + L.bowl(550, 470, 0.9, P.clay3, false) + halfLoaf(214, 486, 1, -8) + halfLoaf(590, 486, 1, 8);
  S.ukh5 = () => masjid() + niche(400, 392, 130, 210, '#b98d5c') + hangLamp(400, 120, 50) + L.glow(400, 440, 170, '#fff3c4', 0.55) + smat(318, 478, 0.9, '#2f6f8b') + smat(482, 478, 0.9, '#2f6f8b');
  S.ukh6 = () => L.sky('night') + L.stars(546, 70, 280) + L.moon(400, 90, 30) + L.peaks(340, '#141838', 547, 5, 60) + L.land(372, '#1b1838', 4, 8)
    + L.glow(250, 400, 110, '#ffcf6b', 0.3) + L.glow(550, 400, 110, '#ffcf6b', 0.3) + L.house(150, 462, 200, 120, '#3d3766', { win: true, lit: true, winAt: 0.3, doorAt: 0.72 }) + L.house(450, 462, 200, 120, '#34315f', { win: true, lit: true, winAt: 0.7, doorAt: 0.28 })
    + L.palm(400, 462, 150, 0, '#0d0f24', '#0d0f24') + Pth('M300 462 Q400 500 500 462 L500 472 Q400 512 300 472Z', '#6a6590', 'opacity=".5"') + keyS(400, 486, 0.6, -10);
  // ---------- 104. Imam Hadi and the lions ----------
  const pit = (wall = '#5a4c44', fl = '#3b302a') => R(0, 0, 800, 500, wall) + floor(384, fl) + R(0, 0, 800, 54, '#2c221d') + R(0, 376, 800, 10, '#2c221d') + [[80, 130], [230, 240], [520, 110], [690, 250], [400, 300], [150, 320], [620, 330]].map(([x, y]) => R(x, y, 76, 26, '#66574e', 'rx="3"')).join('');
  S.hdi1 = () => L.sky('day') + L.sun(660, 90, 36) + L.cloud(220, 90, 1) + L.town(330, 1041, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 36, 80) + malwiya(140, 332, 0.9) + L.land(334, P.sand1, 3, 6) + palace(470, 448, 440, 170, '#ead2aa', 6) + R(0, 448, 800, 52, '#d9c08f') + L.palm(740, 456, 160, -8);
  S.hdi2 = () => court() + hangLamp(200, 130, 60) + hangLamp(600, 130, 60) + cushions([[150, 456, -8], [250, 444], [550, 444], [650, 456, 8]]);
  S.hdi3 = () => court() + Pth('M360 0 L440 0 L530 500 L270 500Z', '#fff3c4', 'opacity=".12"') + scroll(240, 462, 1.2, -8) + cushions([[560, 448], [660, 460, 8]]) + L.glow(400, 470, 90, '#fff3c4', 0.4);
  S.hdi4 = () => L.sky('day') + L.sun(130, 90, 36) + R(0, 170, 800, 220, '#e3cfa6') + Array.from({ length: 14 }, (_, i) => R(i * 60 + 4, 152, 34, 20, '#e3cfa6')).join('') + R(0, 384, 800, 116, '#d9c08f') + Pth('M240 414 L560 414 L620 492 L180 492Z', '#2c221d') + Pth('M240 414 L560 414 L566 424 L234 424Z', '#b99a6b') + ladder(470, 486, 210, 10) + spear(90, 386, 150) + spear(710, 386, 150);
  S.hdi5 = () => pit() + Pth('M640 54 L780 54 L800 384 L560 384Z', '#f6e7c4', 'opacity=".13"') + ladder(752, 404, 360, 6) + L.glow(400, 436, 170, '#fff3c4', 0.5) + lion(110, 412, 0.8) + lion(290, 426, 0.85) + lion(170, 488, 1) + lion(670, 412, 0.8, true) + lion(510, 426, 0.85, true) + lion(630, 488, 1, true);
  S.hdi6 = () => pit() + Pth('M330 54 L470 54 L540 500 L260 500Z', '#f6e7c4', 'opacity=".16"') + ladder(400, 478, 430, 0) + lion(90, 430, 0.75) + lion(190, 478, 0.85) + lion(150, 404, 0.6) + lion(710, 430, 0.75, true) + lion(610, 478, 0.85, true) + lion(650, 404, 0.6, true);
  S.hdi7 = () => majlis() + hangLamp(400, 150, 60) + L.glow(400, 340, 210, '#fff3c4', 0.35) + mat(400, 474, 460, '#7a3d4a') + tray(400, 452, 1.2) + L.loaf(330, 458, 0.9) + L.jug(540, 440, 0.9) + cushions([[230, 440, -8], [600, 446, 8]]);

  // ---------- 98. A servant or a free man? ----------
  const note = (x, y, s = 1, c = '#8a5a2a') => G(x, y, s, `<ellipse cx="0" cy="0" rx="7" ry="5" fill="${c}"/><rect x="5" y="-24" width="3" height="24" fill="${c}"/><path d="M8 -24 q12 2 10 12" stroke="${c}" stroke-width="3" fill="none"/>`);
  const scraps = (x, y) => [[0, 0, 20], [26, 8, -30], [-22, 10, 50], [10, 18, 0], [44, 20, 70], [-40, 22, -10]].map(([dx, dy, r]) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="13" ry="5" fill="${Math.abs(r) > 25 ? P.leaf2 : P.leaf3}" transform="rotate(${r} ${x + dx} ${y + dy})"/>`).join('');
  S.bsh1 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(600, 90, 1) + L.town(330, 983, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 36, 80) + L.land(334, P.sand1, 3, 6) + L.house(230, 462, 340, 190, '#ead2aa', { win: true, winAt: 0.26, doorAt: 0.7 }) + R(0, 462, 800, 38, '#d9c08f') + L.palm(110, 468, 180, 8) + L.palm(700, 468, 150, -8) + note(300, 250, 1.1) + note(350, 212, 0.9, '#a8643a') + note(262, 196, 0.8) + note(410, 176, 0.7, '#a8643a');
  S.bsh2 = () => R(0, 0, 800, 500, '#ead2aa') + R(0, 0, 800, 40, '#d9c08f') + L.door(400, 404, 170, 280, true) + R(0, 404, 800, 96, '#d9c08f') + scraps(230, 444) + G(600, 440, 1.1, `<path d="M-40 -30 L40 -30 L30 0 L-30 0Z" fill="#b98d5c"/><path d="M-44 -36 L44 -36 L40 -26 L-40 -26Z" fill="#8a6a3a"/>`) + note(120, 150, 0.9) + note(690, 120, 0.8, '#a8643a');
  S.bsh3 = () => room('#5a4636', '#3b2a22') + hangLamp(400, 130, 60) + L.glow(400, 330, 230, '#ffcf6b', 0.32) + mat(400, 474, 580, '#7a3d4a') + cushions([[170, 436, -8], [290, 420], [510, 420], [630, 436, 8]]) + tray(400, 452, 1.2) + L.jug(332, 440, 0.8) + L.bowl(470, 452, 0.8, P.clay3, false) + `<line x1="560" y1="476" x2="700" y2="456" stroke="#d9b47a" stroke-width="7" stroke-linecap="round"/>` + [590, 615, 640, 665].map((x, i) => `<circle cx="${x}" cy="${471.5 - i * 3.6}" r="2" fill="#5a3a1a"/>`).join('') + `<circle cx="130" cy="466" r="30" fill="#e6c98a" stroke="#8a5a2a" stroke-width="7"/>`;
  S.bsh4 = () => L.sky('day') + L.sun(660, 96, 40) + L.town(330, 987, 7, [P.clay1, '#eedcb8', P.clay2], 0, 380, 800, 30, 70) + L.land(334, P.sand1, 3, 6) + R(0, 120, 380, 310, '#ead2aa') + R(0, 108, 392, 16, '#d0b78c') + L.door(210, 430, 150, 250, true) + R(0, 430, 800, 70, '#d9c08f') + sandal(296, 452, -12) + sandal(340, 464, 14) + L.steps(400, 470, 8, 46, -9, '#b99a6b', 1.2) + L.dust(480, 452, 1);
  S.bsh5 = () => L.sky('day') + L.sun(130, 90, 38) + L.cloud(560, 90, 1) + L.town(330, 985, 9, [P.clay1, '#eedcb8', P.clay2], 0, 0, 800, 36, 86) + L.land(334, P.sand1, 3, 6) + Pth('M0 392 Q400 362 800 402 L800 468 Q400 428 0 458Z', P.sea1) + L.land(462, P.sand2, 6, 6) + [70, 200, 620, 740].map((x, i) => L.palm(x, 470, 150 + (i % 2) * 20, i % 2 ? 6 : -6)).join('') + L.flock(430, 150, 7, 7, 120, 1.1);
  S.bsh6 = () => L.sky('night') + L.stars(989, 110, 300) + L.moon(650, 90, 28) + L.peaks(340, '#141838', 5, 5, 70) + L.land(372, '#1b1838', 4, 8) + L.land(450, '#141230', 7, 5) + L.glow(400, 400, 170, '#fff3c4', 0.35) + loaded(400, 452, 1.3, '#a34a3a');

  S.bsh7 = () => L.sky('night') + L.stars(991, 50, 130) + L.moon(650, 70, 22) + R(0, 150, 800, 260, '#3a3050') + R(0, 138, 800, 16, '#2a2440') + brickWall(400, 410, 800, 260, 0, '#40365a') + Pth('M392 190 l10 40 l-12 36 l14 44 l-8 40 l-4 0 l6 -40 l-14 -44 l12 -36 l-10 -40Z', '#1a1528') + L.glow(398, 300, 90, '#fff3c4', 0.55) + `<rect x="380" y="286" width="38" height="26" rx="2" fill="#f6f1e6" transform="rotate(-8 399 299)"/><path d="M386 296 h24 M388 303 h18" stroke="#8a6a2a" stroke-width="2" transform="rotate(-8 399 299)"/>` + R(0, 410, 800, 90, '#2a2440') + G(560, 448, 1, `<path d="M-14 0 q-10 -30 6 -40 v-12 h16 v12 q16 10 6 40Z" fill="#6f9a8f"/><rect x="-4" y="-60" width="24" height="8" rx="3" fill="${P.gold}"/>`) + L.steps(120, 470, 5, 44, -4, '#3d3766', 1.1);
  // ---------- 90. Lady Zaynab, the lady of patience ----------
  const hall = () => R(0, 0, 800, 500, '#4a3a4a') + floor(392, '#3a2c3a') + R(0, 0, 800, 64, '#2a1d2a') + [90, 250, 550, 710].map((x) => pcol(x, 64, 400)).join('');
  const bangle = (x, y, rx = 24, ry = 14) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#8a6a2a" stroke-width="9"/><ellipse cx="${x}" cy="${y - 2}" rx="${rx}" ry="${ry}" fill="none" stroke="${P.gold}" stroke-width="6"/>`;
  S.znb1 = () => madina(620) + L.house(250, 462, 300, 160, '#ead2aa', { win: true, winAt: 0.26, doorAt: 0.7 }) + R(0, 462, 800, 38, '#d9c08f') + L.palm(130, 468, 170, 8) + L.palm(680, 468, 150, -8) + L.dove(330, 296, 1) + L.dove(470, 298, 0.9, '#eef0f2', true);
  S.znb2 = () => L.sky('night') + L.stars(907, 110, 300) + L.moon(140, 90, 28, false) + L.land(330, '#141838', 3, 8) + L.land(400, '#1b1838', 6, 6) + camp(462, [110, 250, 560, 700], 1.2, '#3a3660', '#6a5a8a', 0.2) + L.glow(400, 430, 130, '#ffcf6b', 0.6) + L.tent(400, 480, 1.7, '#4a4478', '#8a7ab0') + L.land(488, '#0f1230', 8, 4);
  S.znb3 = () => L.sky('noon') + L.sun(400, 84, 50, '#fff0a8') + street(['#b98a7a', '#a87a70', '#c79a80'], ['#d6ac8c', '#e3c29a'], false) + L.land(446, P.sand2, 6, 6) + L.camel(250, 452, 0.8, '#8a6a4a') + L.camel(400, 458, 0.9, '#7a5a3a') + L.camel(550, 452, 0.8, '#8a6a4a') + L.dust(400, 470, 1.2);
  S.znb4 = () => hall() + throne(400, 392, 0.9) + Pth('M30 64 L150 64 L270 500 L0 500Z', '#fff3c4', 'opacity=".16"') + L.glow(130, 446, 100, '#fff3c4', 0.45) + hangLamp(400, 130, 60);
  S.znb5 = () => hall() + Pth('M340 64 L460 64 L560 500 L240 500Z', '#fff3c4', 'opacity=".14"') + L.glow(400, 440, 150, '#fff3c4', 0.55) + spear(170, 484, 190, 84) + spear(640, 488, 190, -84);
  S.znb6 = () => L.sky('night') + L.stars(911, 110, 280) + L.moon(660, 86, 28) + L.peaks(330, '#141838', 913, 5, 90) + L.land(350, '#1b1838', 4, 8) + palace(400, 440, 500, 190, '#3a3660', 7) + R(0, 440, 800, 60, '#262148') + L.glow(400, 400, 120, '#ffcf6b', 0.3) + L.palm(80, 446, 150, 8, '#0d0f24', '#0d0f24') + L.palm(730, 446, 150, -8, '#0d0f24', '#0d0f24');
  S.znb7 = () => L.sky('dawn') + L.sun(400, 296, 56) + L.town(330, 915, 6, ['#7a5a6a', '#8a6a70', '#6a4f62'], 0, 250, 550, 20, 44) + L.land(332, '#c79a80', 3, 8) + L.land(400, P.sand2, 6, 6) + L.camel(150, 388, 0.55, '#7a5a3a') + L.camel(230, 392, 0.55, '#8a6a4a') + L.camel(310, 388, 0.55, '#7a5a3a') + Pth('M300 478 Q400 446 500 478 Q400 500 300 478Z', '#f1e2c0') + L.glow(400, 466, 90, '#fff3c4', 0.5) + bangle(366, 470) + bangle(432, 472) + bangle(398, 462, 16, 9);

  // ---------- 115. The day of Mubahala ----------
  const naqus = (x, y) => `<line x1="${x - 46}" y1="${y - 86}" x2="${x - 40}" y2="${y}" stroke="${P.wood4}" stroke-width="2.5"/><line x1="${x + 46}" y1="${y - 86}" x2="${x + 40}" y2="${y}" stroke="${P.wood4}" stroke-width="2.5"/>` + R(x - 60, y, 120, 20, P.wood3) + R(x - 60, y, 120, 5, '#b98d5c') + `<line x1="${x + 84}" y1="${y + 52}" x2="${x + 102}" y2="${y + 2}" stroke="${P.wood4}" stroke-width="6" stroke-linecap="round"/><circle cx="${x + 104}" cy="${y - 4}" r="11" fill="${P.wood3}"/>`;
  const letter = (x, y) => Pth(`M${x - 110} ${y} L${x + 110} ${y} L${x + 86} ${y - 62} L${x - 86} ${y - 62}Z`, '#f1e2c0') + [0, 1, 2, 3].map((i) => `<line x1="${x - 78 - i * 5}" y1="${y - 50 + i * 12}" x2="${x + 78 + i * 5 - (i === 3 ? 60 : 0)}" y2="${y - 50 + i * 12}" stroke="#8a6a4a" stroke-width="2.5" opacity=".7"/>`).join('') + `<circle cx="${x + 70}" cy="${y - 10}" r="9" fill="${P.terra}"/>` + E(x + 160, y - 14, 20, 9, '#3b2a22') + R(x + 144, y - 34, 32, 22, '#5a4030') + `<line x1="${x + 162}" y1="${y - 34}" x2="${x + 196}" y2="${y - 92}" stroke="#c9a86a" stroke-width="4" stroke-linecap="round"/>`;
  S.mbh1 = () => madina(640) + L.land(404, P.sand2, 6, 6) + loaded(170, 428, 0.85, '#7a3d8a') + loaded(320, 446, 0.95, '#2f6f8b') + loaded(480, 430, 0.85, '#a34a3a') + loaded(630, 448, 0.95, '#b98d3a') + L.dust(560, 478, 0.6) + L.palm(748, 476, 170, -8);
  S.mbh2 = () => masjid() + Pth('M540 64 L640 64 L760 500 L440 500Z', '#fff3c4', 'opacity=".16"') + naqus(250, 190) + hangLamp(470, 130, 50) + smat(270, 478, 0.9, '#2f6f8b') + smat(540, 478, 0.9, '#7a3d4a');
  S.mbh3 = () => L.sky('night') + L.stars(1151, 110, 280) + L.town(330, 1153, 8, ['#1a1c3e', '#20224a', '#262854'], 0.3, 0, 800, 36, 74) + L.land(334, '#141838', 3, 6) + L.land(410, '#1b1838', 6, 6) + Pth('M372 0 L428 0 L530 452 L270 452Z', '#fff3c4', 'opacity=".2"') + L.glow(400, 440, 170, '#fff3c4', 0.6) + E(400, 452, 82, 22, '#8a6248') + E(400, 444, 52, 17, '#a87a58') + E(400, 438, 26, 10, '#c79a70');
  S.mbh4 = () => masjid() + hangLamp(400, 120, 50) + L.glow(400, 440, 160, '#fff3c4', 0.5) + cushions([[130, 428], [210, 452], [130, 478]], ['#7a3d8a', '#b98d3a', '#a34a3a']) + cushions([[670, 428], [590, 452], [670, 478]], ['#2f6f8b', '#5a7a4a', '#2f6f8b']) + smat(400, 482, 0.8, '#2f6f8b');
  S.mbh5 = () => L.sky('night') + L.stars(1157, 110, 300) + L.moon(660, 88, 28) + L.peaks(330, '#141838', 1159, 5, 80) + L.land(346, '#1b1838', 4, 8) + camp(446, [130, 290, 520, 680], 1.2, '#3a3660', '#6a5a8a', 0.25) + L.land(470, '#141230', 6, 5) + L.glow(404, 462, 110, '#ff9a3c', 0.7) + `<line x1="376" y1="484" x2="436" y2="472" stroke="#3b2a22" stroke-width="7" stroke-linecap="round"/><line x1="374" y1="472" x2="434" y2="486" stroke="#3b2a22" stroke-width="7" stroke-linecap="round"/>` + Pth('M392 478 q-20 -30 8 -58 q4 22 18 30 q12 14 -2 28Z', '#ffb03c') + Pth('M400 478 q-9 -16 5 -32 q7 12 7 20 q0 8 -4 12Z', '#fff0a8');
  S.mbh6 = () => madina(400) + L.glow(400, 100, 240, '#fff3c4', 0.45) + L.land(400, P.sand2, 6, 6) + Pth('M376 318 L424 318 L580 500 L220 500Z', '#f3e3b8', 'opacity=".75"') + L.glow(400, 418, 190, '#fff3c4', 0.75) + L.glow(400, 430, 80, '#ffffff', 0.5) + L.tent(690, 452, 1.15, '#7a3d8a', '#e0c070') + L.tent(762, 486, 1.35, '#8a4a6a', '#e0c070') + L.palm(70, 470, 180, 8) + L.dove(300, 210, 0.7) + L.dove(360, 180, 0.6, '#eef0f2', true);
  S.mbh7 = () => majlis() + Pth('M116 230 L204 230 L420 500 L60 500Z', '#f6e7c4', 'opacity=".14"') + smat(400, 492, 1.5, '#7a3d4a') + letter(380, 462) + scroll(610, 470, 0.8, -8) + hangLamp(400, 150, 54);
}
