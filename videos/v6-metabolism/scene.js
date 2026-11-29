/* Film 6 — "Your metabolism did not slow down at 30."  Format experiment: FAST. Hard cuts (no fades), a new background
   on almost every beat, punch-zooms, stamps with camera shake and flash, giant type, presenter jump-cuts between
   close-up and corner. Captions are big upper-case "punch" captions, 1–3 words at a time. */
(function () {
  const E = EHC, T = E.T, L = E.L, TL = E.TL, D = E.D;
  const C = { ink: '#092E39', teal: '#489BB2', sky: '#8BCBDD', pale: '#EEF7FA', pink: '#FF91B8', hot: '#FF659C', cream: '#FDF7DA', gold: '#F0D46A', coral: '#FF9A80', blush: '#FBE4EC' };
  E.init({ theme: { bg: C.ink, ink: '#fff', dim: 'rgba(255,255,255,.6)', accent: C.hot }, logo: { variant: 'white', x: 56, y: 92, w: 190 }, captions: { y: 250, size: 60 } });
  document.head.insertAdjacentHTML('beforeend', `<style>.cap{display:none!important}
    .pc{position:absolute;left:50px;width:980px;top:236px;text-align:center;font-family:Hanken;font-weight:900;font-size:98px;line-height:1.08;letter-spacing:-.02em;text-transform:uppercase;visibility:hidden}
    .pc .w{display:inline-block;margin:0 .1em;padding:0 .06em;position:relative}
    .pc .w.em{padding:.02em .2em;border-radius:.16em;color:#fff}
    #flash{position:absolute;left:0;top:0;width:1080px;height:1920px;background:#fff;opacity:0;z-index:6;pointer-events:none}
    .big{font-family:Hanken;font-weight:900;letter-spacing:-.04em}</style>`);
  const flashEl = document.createElement('div'); flashEl.id = 'flash'; document.getElementById('stage').appendChild(flashEl);
  const svg = (inner) => `<svg viewBox="0 0 1080 1920" width="1080" height="1920">${inner}</svg>`;

  /* ---------- cut list: time, background, text colour, accent, presenter framing ---------- */
  const DARK = { ink: '#fff', acc: C.hot, logo: 'white' }, HOT = { ink: '#fff', acc: C.ink, logo: 'white' }, SKY = { ink: '#fff', acc: C.hot, logo: 'white' }, CRM = { ink: C.ink, acc: C.hot, logo: 'color' }, BLS = { ink: C.ink, acc: C.hot, logo: 'color' };
  const P = { close: { x: 540, s: 1.75 }, r: { x: 830, s: 0.86 }, l: { x: 250, s: 0.86 }, mid: { x: 540, s: 1.05 }, huge: { x: 540, s: 2.25 }, off: { x: 540, s: 0 } };
  const cuts = [
    { id: 'hook', t: 0, bg: C.ink, th: DARK, p: P.r },
    { id: 'n30', t: T('thirty.', 1, -0.04), bg: C.hot, th: HOT, p: P.l },
    { id: 'n40', t: T('forty.', 1, -0.04), bg: C.teal, th: SKY, p: P.r },
    { id: 'n50', t: T('fifty.', 1, -0.04), bg: C.cream, th: CRM, p: P.l },
    { id: 'iknow', t: L(2, -0.04), bg: C.ink, th: DARK, p: P.close },
    { id: 'says', t: T('Everyone', 1, -0.04), bg: C.blush, th: BLS, p: P.mid },
    { id: 'check', t: T('So', 1, -0.04), bg: C.ink, th: DARK, p: P.r },
    { id: 'ppl', t: L(3, -0.04), bg: C.hot, th: HOT, p: P.l },
    { id: 'ctry', t: T('Twenty-nine', 1, -0.04), bg: C.teal, th: SKY, p: P.r },
    { id: 'ages', t: T('Ages', 1, -0.04), bg: C.cream, th: CRM, p: P.mid },
    { id: 'chart', t: L(4, -0.04), bg: C.ink, th: DARK, p: P.r },
    { id: 'chart', t: T('Four', 1, -0.04), bg: C.ink, th: DARK, p: P.r, same: true },
    { id: 'chart', t: L(5, -0.04), bg: C.ink, th: DARK, p: P.r, same: true },
    { id: 'chart', t: L(6, -0.04), bg: C.ink, th: DARK, p: P.r, same: true },
    { id: 'chart', t: L(7, -0.04), bg: C.ink, th: DARK, p: P.l, same: true },
    { id: 'nobody', t: TL(7, 'And', 1, -0.04), bg: C.hot, th: HOT, p: P.huge },
    { id: 'chart', t: TL(7, 'From', 1, -0.04), bg: C.ink, th: DARK, p: P.l },
    { id: 'chart', t: TL(7, 'Flat.', 1, -0.03), bg: C.ink, th: DARK, p: P.l, same: true },
    { id: 'chart', t: L(8, -0.04), bg: C.ink, th: DARK, p: P.l, same: true },
    { id: 'scale', t: L(9, -0.04), bg: C.cream, th: CRM, p: P.r },
    { id: 'blame', t: TL(9, "don't", 1, -0.04), bg: C.ink, th: DARK, p: P.l },
    { id: 'else', t: T('Something', 1, -0.04), bg: C.hot, th: HOT, p: P.close },
    { id: 'follow', t: L(10, -0.04), bg: C.ink, th: DARK, p: P.mid },
  ];
  const shakes = [], flashes = [];
  const slam = (t, amp) => { shakes.push({ t, amp: amp || 22 }); flashes.push(t); };
  const cutAt = (t) => { let c = cuts[0]; for (const k of cuts) if (k.t <= t + 1e-6) c = k; return c; };

  /* ---------- scenes: visible only between their cuts (true hard cuts) ---------- */
  const sc = {};
  const S = (id, html) => { const d = document.createElement('div'); d.className = 'scene'; d.id = 'sc_' + id; d.style.opacity = 1; d.innerHTML = svg(html); E.scenesEl.appendChild(d); sc[id] = d; return d; };
  const cutT = (id, n) => cuts.filter((c) => c.id === id)[(n || 1) - 1].t;

  /* ---------- presenter ---------- */
  E.CAST.leo = { tag: 'Leo', style: 'short', hair: '#D8A23A', browInk: '#9A7426', skin: '#FFD9C8', shade: '#FF9A80', outfit: '#1C3B6E', outfit2: '#16305A', lashes: false, ears: 2 };
  const ch = E.Character(Object.assign({}, E.CAST.leo, { x: 540, scale: 1 }));
  const pw = document.createElement('div'); pw.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 1920px'; E.presenterEl.appendChild(pw); pw.appendChild(ch.el);
  ch.pose(T('not'), 'up').pose(cutT('n30'), 'present').pose(cutT('n40'), 'presentL').pose(cutT('n50'), 'both').pose(cutT('iknow'), 'idle').pose(cutT('says'), 'both').pose(cutT('check'), 'point')
    .pose(T('checked.'), 'thumb').pose(cutT('ppl'), 'aimR').pose(cutT('ctry'), 'aim').pose(cutT('ages'), 'both').pose(cutT('chart'), 'aim').pose(T('Four'), 'three').pose(L(5), 'one').pose(TL(5, 'fifty'), 'aim')
    .pose(L(6), 'two').pose(L(7), 'three').pose(cutT('nobody'), 'idle').pose(TL(7, 'From'), 'aimR').pose(TL(7, 'Flat.'), 'both').pose(L(8), 'aimR').pose(TL(8, 'one'), 'one')
    .pose(cutT('scale'), 'aim').pose(cutT('blame'), 'aimR').pose(cutT('else'), 'idle').pose(cutT('follow'), 'point').pose(TL(10, 'what.'), 'thumbs');

  /* ---------- punch captions ---------- */
  const chunks = []; let cur = null;
  D.words.forEach((w) => { if (!cur || cur.line !== w.line || cur.chunk !== w.chunk) { cur = { line: w.line, chunk: w.chunk, words: [] }; chunks.push(cur); } cur.words.push(w); });
  chunks.forEach((c, i) => { c.s = c.words[0].s - 0.05; const n = chunks[i + 1]; c.e = n ? Math.min(n.words[0].s - 0.05, c.words[c.words.length - 1].e + 0.6) : c.words[c.words.length - 1].e + 0.8;
    const el = document.createElement('div'); el.className = 'pc'; c.el = el;
    c.words.forEach((w) => { const s = document.createElement('span'); s.className = 'w' + (w.em ? ' em' : ''); s.textContent = w.w.replace(/[.,]$/, ''); w.el2 = s; el.appendChild(s); el.appendChild(document.createTextNode(' ')); });
    E.captionsEl.appendChild(el); });

  const stampIn = (sel, t, from, dur, ease, origin, extra) => { gsap.set(sel, { autoAlpha: 0, transformOrigin: origin || '50% 50%' }); E.tl.set(sel, Object.assign({ autoAlpha: 1, scale: from }, extra || {}), t);
    const to = { scale: 1, duration: dur || 0.15, ease: ease || 'power4.in' }; if (extra) Object.keys(extra).forEach((k) => (to[k] = 0)); E.tl.to(sel, to, t); };
  const punchIn = (sel, t, from, dur, ease, origin) => { gsap.set(sel, { transformOrigin: origin || '50% 50%' }); E.tl.set(sel, { scale: from }, t); E.tl.to(sel, { scale: 1, duration: dur || 0.2, ease: ease || 'power3.out' }, t); };
  /* ================= scenes ================= */
  const flame = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-150 C70,-76 108,-18 108,46 A108,108 0 0 1 -108,46 C-108,-10 -66,-34 -48,-98 C-20,-66 -10,-108 0,-150 Z" fill="${C.coral}"/><path d="M0,-40 C32,0 52,24 52,60 A52,52 0 0 1 -52,60 C-52,24 -24,10 0,-40 Z" fill="${C.cream}"/></g>`;
  const stamp = (id, x, y, text, rot, o) => { o = o || {}; const fs = o.size || 120, w = o.w || text.length * fs * 0.66 + 90, h = fs + 70;
    return `<g id="${id}" transform="translate(${x},${y}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${o.fill || 'none'}" stroke="${o.col || C.hot}" stroke-width="16"/><text y="${fs * 0.35}" text-anchor="middle" class="big" font-size="${fs}" fill="${o.col || C.hot}" style="letter-spacing:.02em">${text}</text></g>`; };

  // --- hook
  S('hook', `${flame(540, 850, 1.7)}<text x="540" y="1160" text-anchor="middle" class="big" font-size="92" fill="#fff" style="letter-spacing:.04em">METABOLISM</text>
     <g id="hk_down"><path d="M540,1200 v130 m0,0 l-52,-56 m52,56 l52,-56" stroke="${C.sky}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
     ${stamp('hk_not', 540, 860, 'NOT', -11, { size: 300, col: C.hot, fill: C.ink, w: 760 })}`);
  E.tl.from('#sc_hook > svg > g:first-child', { scale: 0.2, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(1.7)' }, 0.02);
  E.to('#hk_down', { y: 26, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.3);
  gsap.set('#hk_not', { autoAlpha: 0 }); stampIn('#hk_not', T('not', 1, -0.14), 2.6, 0.16, 'power4.in', '50% 50%'); slam(T('not', 1, 0.02), 30);

  // --- 30 / 40 / 50
  const num = (id, n, col, strike) => `<text id="${id}_n" x="540" y="1120" text-anchor="middle" class="big" font-size="640" fill="${col}">${n}</text><path id="${id}_s" d="M120,980 L960,820" stroke="${strike}" stroke-width="44" stroke-linecap="round" fill="none"/>
     <text x="540" y="1250" text-anchor="middle" class="big" font-size="64" fill="${col}" opacity=".75" style="letter-spacing:.06em">NOT AT ${n}</text>`;
  S('n30', num('n30', 30, '#fff', C.ink)); S('n40', num('n40', 40, '#fff', C.ink)); S('n50', num('n50', 50, C.ink, C.hot));
  ['n30', 'n40', 'n50'].forEach((id) => { const t = cutT(id); punchIn('#' + id + '_n', t, 1.5, 0.2, 'power3.out', '50% 60%'); E.draw('#' + id + '_s', t + 0.14, { duration: 0.14, ease: 'power2.in' }); shakes.push({ t: t + 0.27, amp: 14 }); });

  // --- "I know." (close-up, type only)
  S('iknow', `<g opacity=".12" stroke="#fff" stroke-width="10" stroke-linecap="round">${Array.from({ length: 16 }, (_, k) => { const a = k * 22.5 * Math.PI / 180; return `<path d="M${540 + Math.cos(a) * 330},${1240 + Math.sin(a) * 330} L${540 + Math.cos(a) * 900},${1240 + Math.sin(a) * 900}"/>`; }).join('')}</g>`);

  // --- "Everyone says it does": bubbles
  const bub = (id, x, y, text, col, rot, tail) => { const w = text.length * 25 + 76; return `<g id="${id}" transform="translate(${x},${y}) rotate(${rot})"><rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="52" fill="${col}"/><path d="M${tail},40 l-6,56 l52,-52 z" fill="${col}"/><text y="15" text-anchor="middle" class="lbl" font-size="42" fill="${col === '#fff' ? C.ink : '#fff'}">${text}</text></g>`; };
  S('says', bub('sb0', 330, 560, '“it slows at 30”', C.ink, -5, -80) + bub('sb1', 730, 700, '“it’s my metabolism”', C.hot, 4, 60) + bub('sb2', 320, 850, '“slow metabolism!”', C.teal, 3, -60) + bub('sb3', 740, 990, '“I’m getting older”', '#fff', -4, 70) + bub('sb4', 380, 1130, '“used to eat anything”', C.ink, 5, -90));
  for (let i = 0; i < 5; i++) { gsap.set('#sb' + i, { scale: 0, transformOrigin: '50% 50%' }); E.to('#sb' + i, { scale: 1, duration: 0.18, ease: 'back.out(2.6)' }, cutT('says') + 0.04 + i * 0.13); }

  // --- "scientists actually checked"
  S('check', `<g id="ck_board"><rect x="250" y="560" width="580" height="700" rx="46" fill="${C.pale}"/><rect x="430" y="520" width="220" height="92" rx="34" fill="${C.teal}"/>
     ${[0, 1, 2].map((i) => `<g><rect x="320" y="${690 + i * 160}" width="96" height="96" rx="24" fill="#fff" stroke="${C.sky}" stroke-width="8"/><path id="ck_t${i}" d="M340,${740 + i * 160} l26,28 l44,-54" stroke="${C.hot}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="450" y="${712 + i * 160}" width="${[300, 240, 270][i]}" height="22" rx="11" fill="${C.sky}"/><rect x="450" y="${752 + i * 160}" width="${[200, 280, 160][i]}" height="22" rx="11" fill="${C.sky}" opacity=".55"/></g>`).join('')}</g>
     ${stamp('ck_st', 560, 900, 'CHECKED', -9, { size: 124, col: C.hot, fill: C.ink })}`);
  [0, 1, 2].forEach((i) => E.draw('#ck_t' + i, cutT('check') + 0.2 + i * 0.22, { duration: 0.14 }));
  gsap.set('#ck_st', { autoAlpha: 0 }); stampIn('#ck_st', T('checked.', 1, -0.1), 2.4, 0.15, 'power4.in', '50% 50%'); slam(T('checked.', 1, 0.05), 26);

  // --- stats
  let ppl = ''; for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) ppl += `<g class="pp" transform="translate(${116 + c * 77},${1010 + r * 54})"><circle cy="-16" r="11" fill="#fff"/><rect x="-13" y="-3" width="26" height="30" rx="11" fill="#fff"/></g>`;
  S('ppl', `<text id="pp_n" x="540" y="820" text-anchor="middle" class="big" font-size="300" fill="#fff">6,000+</text><text x="540" y="930" text-anchor="middle" class="big" font-size="92" fill="${C.ink}" style="letter-spacing:.06em">PEOPLE</text>${ppl}`);
  punchIn('#pp_n', cutT('ppl'), 1.4, 0.2, 'power3.out', '50% 60%');
  E.tl.from('#sc_ppl .pp', { autoAlpha: 0, duration: 0.02, stagger: { each: 0.006, from: 'random' } }, cutT('ppl') + 0.1);
  S('ctry', `<text id="ct_n" x="540" y="860" text-anchor="middle" class="big" font-size="460" fill="#fff">29</text><text x="540" y="970" text-anchor="middle" class="big" font-size="92" fill="${C.ink}" style="letter-spacing:.06em">COUNTRIES</text>
     <g id="ct_globe" transform="translate(540,1140)"><circle r="130" fill="#fff"/><g fill="none" stroke="${C.ink}" stroke-width="10"><circle r="130"/><ellipse id="ct_m1" rx="60" ry="130"/><path d="M-130,0 h260 M-112,-64 h224 M-112,64 h224"/></g></g>`);
  punchIn('#ct_n', cutT('ctry'), 1.4, 0.2, 'power3.out', '50% 60%');
  S('ages', `<path d="M170,900 H910" stroke="${C.ink}" stroke-width="14" stroke-linecap="round" opacity=".2"/><path id="ag_line" d="M170,900 H910" stroke="${C.hot}" stroke-width="18" stroke-linecap="round"/>
     <g id="ag_a"><circle cx="170" cy="900" r="62" fill="${C.ink}"/><circle cx="170" cy="888" r="26" fill="${C.cream}"/><rect x="146" y="906" width="48" height="26" rx="13" fill="${C.cream}"/><text x="170" y="1050" text-anchor="middle" class="big" font-size="76" fill="${C.ink}">1 week</text></g>
     <g id="ag_b"><circle cx="910" cy="900" r="62" fill="${C.ink}"/><circle cx="910" cy="884" r="24" fill="${C.cream}"/><rect x="884" y="906" width="52" height="28" rx="13" fill="${C.cream}"/><path d="M948,880 v64" stroke="${C.cream}" stroke-width="9" stroke-linecap="round"/><text x="880" y="1050" text-anchor="middle" class="big" font-size="76" fill="${C.hot}">95 years</text></g>
     <text x="540" y="720" text-anchor="middle" class="big" font-size="84" fill="${C.ink}" style="letter-spacing:.06em">EVERY AGE</text>`);
  E.draw('#ag_line', T('one', 1, -0.05), { duration: T('ninety-five.', 1) - T('one', 1) + 0.1, ease: 'power1.inOut' }); gsap.set('#ag_b', { autoAlpha: 0 });
  stampIn('#ag_b', T('ninety-five.', 1, 0.0), 0.2, 0.2, 'back.out(2.4)', '50% 50%'); shakes.push({ t: T('ninety-five.', 1, 0.1), amp: 12 });

  // --- the chart (four phases)
  const YA = 1010, y = (pct) => YA - pct * 7, X = { 0: 150, 1: 270, 20: 480, 60: 800, 95: 990 };
  const seg = [`M${X[0]},${YA} C${X[0] + 50},${YA - 10} ${X[1] - 50},${y(50)} ${X[1]},${y(50)}`, `M${X[1]},${y(50)} C${X[1] + 70},${y(50)} ${X[20] - 90},${YA - 6} ${X[20]},${YA}`, `M${X[20]},${YA} L${X[60]},${YA}`, `M${X[60]},${YA} L${X[95]},${y(-24.5)}`];
  const SC = [C.hot, C.gold, C.sky, C.pink], CHX = [210, 378, 640, 895];
  S('chart', `<text id="chT" x="110" y="506" class="lbl" font-size="38" fill="${C.sky}" style="letter-spacing:.08em">CALORIES BURNED, FOR YOUR SIZE</text>
     <g id="chAx"><path d="M110,600 V1230 H1000" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/><path d="M110,${YA} H1000" stroke="#fff" stroke-width="5" stroke-dasharray="12 14" opacity=".4"/>
       <text x="1000" y="${YA - 16}" text-anchor="end" class="lbl" font-size="30" fill="#fff" opacity=".6">adult level</text>
       ${[[0, 'birth'], [1, '1'], [20, '20'], [60, '60'], [95, '95']].map(([a, l]) => `<path d="M${X[a]},1216 v28" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/><text x="${X[a]}" y="1290" text-anchor="middle" class="lbl" font-size="38" fill="#fff">${l}</text>`).join('')}
       <text x="1000" y="1340" text-anchor="end" class="lbl" font-size="30" fill="#fff" opacity=".6">AGE →</text></g>
     <rect id="chBand" x="${X[20]}" y="640" width="${X[60] - X[20]}" height="590" rx="26" fill="${C.sky}" fill-opacity=".16"/>
     ${seg.map((d, i) => `<path id="sg${i}" d="${d}" fill="none" stroke="${SC[i]}" stroke-width="22" stroke-linecap="round"/>`).join('')}
     ${CHX.map((x, i) => `<g id="chip${i}" transform="translate(${x},596)"><circle r="46" fill="${C.ink}" stroke="#fff" stroke-width="7" opacity=".9"/><circle class="on" r="46" fill="${SC[i]}"/><text y="20" text-anchor="middle" class="big" font-size="58" fill="#fff">${i + 1}</text></g>`).join('')}
     <g id="chBaby" transform="translate(196,1120)"><circle r="54" fill="${C.cream}"/><circle cx="-18" cy="-6" r="7" fill="${C.ink}"/><circle cx="18" cy="-6" r="7" fill="${C.ink}"/><path d="M-14,18 q14,14 28,0" stroke="${C.ink}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-10,-52 q10,-22 26,-4" stroke="${C.gold}" stroke-width="9" fill="none" stroke-linecap="round"/></g>
     <g id="ch50" transform="translate(610,810) rotate(-5)"><rect x="-190" y="-86" width="380" height="172" rx="40" fill="${C.hot}"/><text y="44" text-anchor="middle" class="big" font-size="136" fill="#fff">+50%</text></g>
     <path id="ch50l" d="M410,750 L300,676" stroke="${C.hot}" stroke-width="10" stroke-linecap="round"/>
     <g id="ch20"><circle cx="${X[20]}" cy="${YA}" r="26" fill="${C.ink}" stroke="${C.gold}" stroke-width="12"/><text x="${X[20] + 4}" y="${YA - 50}" text-anchor="middle" class="big" font-size="76" fill="${C.gold}">20</text></g>
     <text id="chQ" x="${(X[20] + X[60]) / 2}" y="900" text-anchor="middle" class="big" font-size="300" fill="${C.sky}">?</text>
     <text id="chFlat" x="${(X[20] + X[60]) / 2 + 20}" y="850" text-anchor="middle" class="big" font-size="150" fill="#fff" style="letter-spacing:.02em">FLAT</text>
     <g id="chMarks">${[30, 40, 50].map((a) => { const x = X[20] + (X[60] - X[20]) * (a - 20) / 40; return `<g class="mk"><circle cx="${x}" cy="${YA}" r="20" fill="#fff"/><text x="${x}" y="${YA + 76}" text-anchor="middle" class="big" font-size="54" fill="#fff">${a}</text></g>`; }).join('')}</g>
     <g id="ch1" transform="translate(720,820) rotate(-4)"><rect x="-250" y="-70" width="500" height="140" rx="36" fill="${C.cream}"/><text y="36" text-anchor="middle" class="big" font-size="96" fill="${C.ink}">&lt;1% a year</text></g>
     <text id="chNote" x="110" y="1396" class="lbl" font-size="26" fill="#fff" opacity=".55">Source: ${D.source} · illustration, age axis not to scale</text>`);
  gsap.set(['#chBand', '#chBaby', '#ch50', '#ch50l', '#ch20', '#chQ', '#chFlat', '#ch1'], { autoAlpha: 0 }); gsap.set('#chMarks .mk', { autoAlpha: 0 }); gsap.set('#sc_chart .on', { autoAlpha: 0 });
  seg.forEach((_, i) => gsap.set('#sg' + i, { drawSVG: '0%' })); for (let i = 0; i < 4; i++) gsap.set('#chip' + i, { scale: 0, transformOrigin: '50% 50%' });
  E.tl.from('#chAx', { autoAlpha: 0, x: -60, duration: 0.25 }, cutT('chart'));
  for (let i = 0; i < 4; i++) E.to('#chip' + i, { scale: 1, duration: 0.18, ease: 'back.out(2.8)' }, T('Four', 1, 0.0) + i * 0.09);
  const phase = (i, t) => { E.tl.set('#chip' + i + ' .on', { autoAlpha: 1 }, t); E.tl.fromTo('#chip' + i, { scale: 1.7 }, { scale: 1.18, duration: 0.22, ease: 'power3.out', immediateRender: false }, t); if (i > 0) { E.tl.set('#chip' + (i - 1), { scale: 1 }, t); E.to('#sg' + (i - 1), { opacity: 0.45, duration: 0.15 }, t); } };
  // 1: babies
  phase(0, L(5)); stampIn('#chBaby', TL(5, 'Babies.', 1, -0.02), 0, 0.2, 'back.out(2.6)', '50% 50%');
  E.to('#sg0', { drawSVG: '100%', duration: 0.9, ease: 'power2.inOut' }, TL(5, 'By', 1, 0.0));
  stampIn('#ch50', TL(5, 'fifty', 1, -0.1), 2.4, 0.15, 'power4.in', '50% 50%'); slam(TL(5, 'fifty', 1, 0.05), 24); E.tl.set('#ch50l', { autoAlpha: 1 }, TL(5, 'fifty', 1, 0.06));
  // 2: slows to 20
  phase(1, L(6)); E.to(['#ch50', '#ch50l'], { autoAlpha: 0, duration: 0.1 }, L(6)); E.to('#sg1', { drawSVG: '100%', duration: T('twenty.', 1) - TL(6, 'it', 1) + 0.05, ease: 'power1.inOut' }, TL(6, 'it', 1, 0.0));
  stampIn('#ch20', T('twenty.', 1, 0.0), 0, 0.2, 'back.out(2.8)', '50% 50%'); shakes.push({ t: T('twenty.', 1, 0.08), amp: 10 });
  // 3: flat
  phase(2, L(7)); E.tl.set(['#chBand', '#chQ'], { autoAlpha: 1 }, TL(7, 'From', 1, 0.0)); punchIn('#chQ', TL(7, 'From', 1, 0.0), 0.3, 0.22, 'back.out(2.4)', '50% 50%');
  E.tl.set('#chQ', { autoAlpha: 0 }, TL(7, 'Flat.', 1, -0.03)); E.to('#sg2', { drawSVG: '100%', duration: 0.2, ease: 'power3.out' }, TL(7, 'Flat.', 1, -0.03));
  stampIn('#chFlat', TL(7, 'Flat.', 1, -0.03), 2.2, 0.15, 'power4.in', '50% 50%'); slam(TL(7, 'Flat.', 1, 0.12), 30);
  E.to('#chMarks .mk', { autoAlpha: 1, duration: 0.02, stagger: 0.16 }, TL(7, 'Basically', 1, 0.0)); E.tl.from('#chMarks .mk', { y: -40, duration: 0.2, ease: 'bounce.out', stagger: 0.16 }, TL(7, 'Basically', 1, 0.0));
  // 4: after 60
  phase(3, L(8)); E.to(['#chFlat', '#chBand'], { autoAlpha: 0, duration: 0.1 }, L(8)); E.to('#sg3', { drawSVG: '100%', duration: TL(8, 'drop.', 1) - TL(8, 'Only', 1) + 0.2, ease: 'power1.inOut' }, TL(8, 'Only', 1, 0.0));
  stampIn('#ch1', TL(8, 'one', 1, -0.1), 2.4, 0.15, 'power4.in', '50% 50%'); slam(TL(8, 'one', 1, 0.05), 24);

  // --- "the part nobody believes" (pattern interrupt)
  S('nobody', `<g opacity=".16" stroke="#fff" stroke-width="12" stroke-linecap="round">${Array.from({ length: 18 }, (_, k) => { const a = k * 20 * Math.PI / 180; return `<path d="M${540 + Math.cos(a) * 360},${1300 + Math.sin(a) * 360} L${540 + Math.cos(a) * 1100},${1300 + Math.sin(a) * 1100}"/>`; }).join('')}</g>`);
  flashes.push(cutT('nobody'));

  // --- the scale creeps up
  S('scale', `<rect x="250" y="760" width="580" height="420" rx="80" fill="${C.ink}"/><rect x="290" y="800" width="500" height="26" rx="13" fill="#0F4354"/><rect x="360" y="880" width="360" height="190" rx="40" fill="${C.pale}"/>
     <text id="sl_n" x="540" y="1022" text-anchor="middle" class="big" font-size="150" fill="${C.ink}">165</text>
     <g id="sl_up"><path d="M900,1060 V800 m0,0 l-56,60 m56,-60 l56,60" stroke="${C.hot}" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
     <text x="540" y="660" text-anchor="middle" class="big" font-size="110" fill="${C.hot}">IN YOUR 30s</text>`);
  E.count('#sl_n', cutT('scale') + 0.1, 165, 174, 1.4); E.tl.from('#sl_up', { y: 120, autoAlpha: 0, duration: 0.3, ease: 'back.out(2)' }, T('creeps', 1, 0.0)); E.to('#sl_up', { y: -24, duration: 0.2, yoyo: true, repeat: 3 }, T('up', 1, 0.0));

  // --- don't blame your metabolism
  S('blame', `${flame(540, 860, 1.5)}<text x="540" y="1150" text-anchor="middle" class="big" font-size="92" fill="#fff" style="letter-spacing:.04em">METABOLISM</text>
     ${stamp('bl_st', 540, 900, 'NOT GUILTY', -10, { size: 128, col: C.sky, fill: C.ink })}`);
  gsap.set('#bl_st', { autoAlpha: 0 }); stampIn('#bl_st', TL(9, 'metabolism.', 1, -0.1), 2.4, 0.15, 'power4.in', '50% 50%'); slam(TL(9, 'metabolism.', 1, 0.05), 28);

  // --- something else changed
  S('else', `<text id="el_q" x="540" y="1010" text-anchor="middle" class="big" font-size="500" fill="${C.ink}">?</text>`);
  punchIn('#el_q', cutT('else'), 0.3, 0.3, 'back.out(2)', '50% 50%'); shakes.push({ t: T('changed.', 1, 0.0), amp: 16 });

  // --- follow
  S('follow', `<g id="fw_b"><rect x="230" y="620" width="620" height="170" rx="85" fill="${C.hot}"/><text x="540" y="738" text-anchor="middle" class="big" font-size="104" fill="#fff">+ FOLLOW</text></g>
     <g id="fw_n"><rect x="150" y="860" width="780" height="230" rx="46" fill="#fff"/><text x="540" y="950" text-anchor="middle" class="lbl" font-size="40" fill="${C.teal}" style="letter-spacing:.1em">NEXT</text><text x="540" y="1036" text-anchor="middle" class="big" font-size="72" fill="${C.ink}">What actually changed</text></g>
     <g id="fw_c"><path d="M0,0 l0,86 l24,-22 l18,40 l20,-9 l-18,-40 l32,-2 z" fill="#fff" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/></g>`);
  punchIn('#fw_b', cutT('follow'), 0.2, 0.25, 'back.out(2.2)', '50% 50%'); gsap.set('#fw_c', { x: 980, y: 1260 });
  E.to('#fw_c', { x: 700, y: 730, duration: 0.45, ease: 'power3.out' }, cutT('follow') + 0.15); E.to('#fw_b', { scale: 0.92, transformOrigin: '50% 50%', duration: 0.08, yoyo: true, repeat: 1 }, cutT('follow') + 0.62); flashes.push(cutT('follow') + 0.66);
  E.tl.from('#fw_n', { y: 200, autoAlpha: 0, duration: 0.3, ease: 'back.out(1.6)' }, T("I'll", 1, -0.05)); E.to('#fw_n', { scale: 1.06, transformOrigin: '50% 50%', duration: 0.14, yoyo: true, repeat: 1 }, TL(10, 'what.', 1, 0.0));

  window.__sfx = { cuts: cuts.filter((c) => !c.same && c.t > 0.1).map((c) => c.t), slams: shakes.filter((x) => x.amp >= 20).map((x) => x.t), pops: shakes.filter((x) => x.amp < 20).map((x) => x.t) };
  /* ---------- per-frame: hard cuts, punch zoom, shake, flash, presenter jump cuts, captions ---------- */
  const order = ['hook', 'n30', 'n40', 'n50', 'iknow', 'says', 'check', 'ppl', 'ctry', 'ages', 'chart', 'nobody', 'scale', 'blame', 'else', 'follow'];
  const logoImg = E.logoEl.querySelector('img'); let lastLogo = '';
  E.onFrame((t) => {
    const c = cutAt(t); E.bgEl.style.background = c.bg;
    order.forEach((id) => { sc[id].style.visibility = id === c.id ? 'visible' : 'hidden'; });
    if (c.th.logo !== lastLogo) { lastLogo = c.th.logo; logoImg.src = '../../brand/' + (c.th.logo === 'white' ? 'logo-white.svg' : 'logo-full.svg'); }
    let sx = 0, sy = 0; for (const s of shakes) { const d = t - s.t; if (d >= 0 && d < 0.4) { const a = s.amp * Math.exp(-d / 0.09); sx += a * Math.sin(d * 95); sy += a * 0.7 * Math.cos(d * 78); } }
    const dc = t - c.t, punch = c.same ? 0.05 * Math.exp(-dc / 0.07) : 0.12 * Math.exp(-dc / 0.07);
    E.scenesEl.style.transformOrigin = '540px 900px'; E.scenesEl.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(${(1 + punch).toFixed(4)})`;
    E.captionsEl.style.transform = `translate(${(sx * 0.6).toFixed(1)}px,${(sy * 0.6).toFixed(1)}px)`;
    let fl = 0; for (const f of flashes) { const d = t - f; if (d >= 0 && d < 0.13) fl = Math.max(fl, 0.5 * (1 - d / 0.13)); } flashEl.style.opacity = fl.toFixed(3);
    const pp = c.p; pw.style.transform = `translate(${pp.x - 540 + sx * 0.4}px,${(c.same ? 0 : 40 * Math.exp(-dc / 0.06)).toFixed(1)}px) scale(${(pp.s * (1 + (c.same ? 0 : 0.07 * Math.exp(-dc / 0.08)))).toFixed(4)})`;
    for (const k of chunks) { const on = t >= k.s && t < k.e; k.el.style.visibility = on ? 'visible' : 'hidden'; if (!on) continue;
      k.el.style.color = c.th.ink; k.el.style.top = (c.id === 'iknow' || c.id === 'nobody' ? 420 : 236) + 'px';
      k.words.forEach((w, i) => { const p = E.clamp((t - (w.s - 0.04)) / 0.13), q = p <= 0 ? 0 : E.ease.back(p); const el = w.el2;
        el.style.opacity = p > 0 ? 1 : 0; el.style.transform = `scale(${(0.5 + 0.5 * q).toFixed(3)}) rotate(${w.em ? -3 : 0}deg)`;
        if (w.em) { el.style.background = c.th.acc; el.style.color = c.th.acc === C.ink ? '#fff' : '#fff'; } }); }
  });
})();
