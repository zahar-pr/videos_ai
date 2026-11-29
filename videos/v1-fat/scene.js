/* Film 1 — "Where does fat go?"  Format experiment: quiz hook -> follow one molecule (continuous camera) -> number split.
   Look: the airy mint-to-blue gradient of the clinic's Laura avatar, white rounded card, pink highlight pill. */
(function () {
  const E = EHC, T = E.T, L = E.L, Le = E.Le, TL = E.TL;
  const C = { ink: '#092E39', teal: '#489BB2', sky: '#8BCBDD', pale: '#EEF7FA', pink: '#FF91B8', hot: '#FF659C', cream: '#FDF7DA', gold: '#F0D46A', gold2: '#E2B93B', coral: '#FF9A80', white: '#fff' };
  const waves = `<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">
    <g fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round" opacity=".75">
     <path d="M-40,300 C140,330 160,520 60,640 C-20,740 60,900 -40,960"/><path d="M1120,60 C960,120 900,260 980,380 C1040,470 1010,560 1120,640"/>
     <path d="M-40,1560 C120,1600 220,1700 180,1840 C170,1880 190,1920 220,1960"/><path d="M1120,1330 C1010,1380 960,1500 1010,1620 C1050,1720 1030,1800 1120,1880"/></g>
    <rect x="40" y="480" width="1000" height="860" rx="48" fill="#fff" opacity=".72"/></svg>`;
  E.init({ theme: { bg: 'linear-gradient(105deg,#C9FBDD 0%,#B3E3EC 45%,#9DBEFB 100%)', bgHTML: waves, ink: C.ink, dim: 'rgba(9,46,57,.55)', accent: C.hot },
    logo: { variant: 'color', x: 56, y: 92, w: 190 }, captions: { style: 'pill', y: 262, size: 70, weight: 800, dimOpacity: 0.55 } });
  E.scenesEl.style.clipPath = 'inset(480px 40px 580px 40px round 48px)';
  const svg = (inner) => `<svg viewBox="0 0 1080 1920" width="1080" height="1920">${inner}</svg>`;
  const lbl = (id, x, y, text, o) => { o = o || {}; const w = o.w || (text.length * (o.size || 34) * 0.56 + 44); const h = (o.size || 34) + 26;
    return `<g id="${id}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${o.bg || C.ink}"/><text x="${x}" y="${y + (o.size || 34) * 0.34}" text-anchor="middle" class="lbl" font-size="${o.size || 34}" fill="${o.fg || '#fff'}">${text}</text></g>`; };

  /* ---------- presenter ---------- */
  const ch = E.Character(Object.assign({}, E.CAST.laura, { x: 540, scale: 1.12 }));
  ch.pose(T('actually'), 'up').pose(L(1), 'present').pose(L(2), 'both').pose(T('follow'), 'one').pose(L(4), 'aim').pose(T('fuel'), 'present')
    .pose(L(6), 'aimR').pose(L(7), 'aim').pose(T('carbon', 1), 'up').pose(L(8), 'both').pose(L(9), 'aim').pose(L(10), 'present').pose(T('eight'), 'up')
    .pose(L(11), 'aim').pose(L(12), 'both').pose(T('moving'), 'thumb').pose(L(13), 'point').pose(T('opens'), 'thumbs');

  /* ================= S0  hook: the fat that vanishes ================= */
  const S0 = E.scene('s0', svg(`
    <g id="s0scale"><rect x="330" y="1010" width="420" height="250" rx="54" fill="${C.ink}"/><rect x="350" y="1026" width="380" height="16" rx="8" fill="#0F4354"/>
      <rect x="420" y="1082" width="240" height="110" rx="26" fill="${C.pale}"/><text id="s0num" x="540" y="1160" text-anchor="middle" class="lbl" font-size="72" fill="${C.ink}">180</text>
      <text x="676" y="1160" class="lbl" font-size="30" fill="${C.teal}"></text></g>
    <g id="s0blob"><path d="M540,600 C660,590 730,680 720,790 C712,890 640,950 540,950 C440,950 366,890 360,790 C352,680 420,610 540,600 Z" fill="${C.gold}"/>
      <path d="M470,680 C440,720 430,770 440,810" stroke="#fff" stroke-width="18" stroke-linecap="round" fill="none" opacity=".7"/>
      <text x="540" y="820" text-anchor="middle" class="lbl" font-size="70" fill="${C.ink}" opacity=".85">FAT</text></g>
    <path id="s0ghost" d="M540,600 C660,590 730,680 720,790 C712,890 640,950 540,950 C440,950 366,890 360,790 C352,680 420,610 540,600 Z" fill="none" stroke="${C.gold2}" stroke-width="7" stroke-dasharray="4 22" stroke-linecap="round"/>
    <g id="s0q" class="lbl" font-size="150" fill="${C.hot}" text-anchor="middle"><text x="540" y="830">?</text><text x="320" y="700" font-size="96" fill="${C.teal}">?</text><text x="770" y="690" font-size="110" fill="${C.sky}">?</text></g>
    <g id="s0minus">${''}<rect x="770" y="1090" width="200" height="84" rx="42" fill="${C.hot}"/><text x="870" y="1147" text-anchor="middle" class="lbl" font-size="44" fill="#fff">−10 lb</text></g>
  `), 0, L(1, -0.12), { in: 'fade', dIn: 0.01, out: 'left' });
  gsap.set('#s0ghost', { autoAlpha: 0 }); gsap.set('#s0q text', { scale: 0, transformOrigin: '50% 60%' });
  E.to('#s0blob', { scale: 1.06, transformOrigin: '50% 50%', duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0.1);
  E.count('#s0num', T('lose'), 180, 170, 0.75);
  E.pop('#s0minus', T('fat'), {});
  E.to('#s0blob', { scale: 0.05, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.in(1.4)' }, T('where', 1, -0.15));
  E.to('#s0ghost', { autoAlpha: 1, duration: 0.3 }, T('where', 1, 0.05));
  E.to('#s0q text', { scale: 1, duration: 0.45, ease: 'back.out(2.2)', stagger: 0.14 }, T('actually', 1, -0.05));
  E.onFrame((t) => { if (t < L(1)) { document.getElementById('s0ghost').style.strokeDashoffset = -t * 40; } });

  /* ================= S1  the three wrong answers ================= */
  const card = (id, x, label, icon) => `<g id="${id}"><g class="cardin"><rect x="${x - 142}" y="700" width="284" height="380" rx="40" fill="#fff"/><rect x="${x - 142}" y="700" width="284" height="380" rx="40" fill="none" stroke="${C.sky}" stroke-width="5"/>
     <g transform="translate(${x},850)">${icon}</g><text x="${x}" y="1026" text-anchor="middle" class="lbl" font-size="46" fill="${C.ink}">${label}</text>
     <g class="xm" transform="translate(${x},850)"><circle r="92" fill="${C.hot}" opacity=".16"/><path d="M-56,-56 L56,56 M56,-56 L-56,56" stroke="${C.hot}" stroke-width="26" stroke-linecap="round"/></g></g></g>`;
  const bolt = `<polygon points="14,-86 -46,10 -6,10 -18,86 48,-16 6,-16" fill="${C.gold}" stroke="${C.gold2}" stroke-width="5" stroke-linejoin="round"/>`;
  const flame = `<path d="M0,-88 C40,-44 62,-10 62,26 A62,62 0 0 1 -62,26 C-62,-6 -38,-20 -28,-56 C-12,-38 -6,-62 0,-88 Z" fill="${C.coral}"/><path d="M0,-22 C18,0 30,14 30,34 A30,30 0 0 1 -30,34 C-30,14 -14,6 0,-22 Z" fill="${C.cream}"/>`;
  const dumb = `<g fill="${C.teal}"><rect x="-58" y="-9" width="116" height="18" rx="6"/><rect x="-78" y="-46" width="26" height="92" rx="9"/><rect x="52" y="-46" width="26" height="92" rx="9"/><rect x="-98" y="-30" width="18" height="60" rx="7" fill="${C.ink}"/><rect x="80" y="-30" width="18" height="60" rx="7" fill="${C.ink}"/></g>`;
  E.scene('s1', svg(`<text id="s1q" x="540" y="620" text-anchor="middle" class="lbl" font-size="44" fill="${C.teal}">Where does lost fat go?</text>` + card('s1a', 220, 'Energy', bolt) + card('s1b', 540, 'Heat', flame) + card('s1c', 860, 'Muscle', dumb)),
    L(1, -0.05), L(2, 0.5), { in: 'right', out: 'fade', dOut: 0.15 });
  gsap.set('#s1 .xm', { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' });
  [['#s1a', T('energy')], ['#s1b', T('heat')], ['#s1c', T('muscle')]].forEach(([s, t], i) => { gsap.set(s, { y: 520, autoAlpha: 0, rotation: [-6, 3, 7][i], transformOrigin: '50% 50%' });
    E.to(s, { y: 0, autoAlpha: 1, rotation: [-3, 0, 3][i], duration: 0.5, ease: 'back.out(1.5)' }, t - 0.18); });
  E.to('#s1 .xm', { scale: 1, autoAlpha: 1, duration: 0.26, ease: 'back.out(3)', stagger: 0.09 }, L(2, -0.05));
  E.to('#s1 .cardin', { x: '+=10', duration: 0.05, repeat: 5, yoyo: true, ease: 'none' }, L(2, 0.0));
  E.to(['#s1a', '#s1b', '#s1c'], { y: 700, rotation: (i) => [-24, 8, 26][i], duration: 0.42, ease: 'power2.in', stagger: 0.05 }, L(2, 0.2));

  /* ================= S2  you breathe it out ================= */
  const lungs = (id) => `<g id="${id}"><rect x="-17" y="-250" width="34" height="170" rx="17" fill="${C.hot}"/><g stroke="#fff" stroke-width="5" opacity=".6"><path d="M-17,-214 h34 M-17,-184 h34 M-17,-154 h34 M-17,-124 h34"/></g>
     <path d="M0,-96 L-78,-22 M0,-96 L78,-22" stroke="${C.hot}" stroke-width="30" stroke-linecap="round"/>
     <g class="lobes"><path d="M-36,-130 C-150,-134 -226,10 -214,160 C-208,214 -158,228 -104,206 C-50,184 -30,146 -30,84 Z" fill="${C.pink}"/><path d="M36,-130 C150,-134 226,10 214,160 C208,214 158,228 104,206 C50,184 30,146 30,84 Z" fill="${C.pink}"/>
     <g stroke="#FFD0DF" stroke-width="10" fill="none" stroke-linecap="round"><path d="M-70,-30 C-120,0 -150,60 -160,130 M-96,-6 C-90,50 -96,100 -86,150 M-124,34 L-174,50"/><path d="M70,-30 C120,0 150,60 160,130 M96,-6 C90,50 96,100 86,150 M124,34 L174,50"/></g></g></g>`;
  const co2 = (id, x, y, s) => `<g id="${id}" transform="translate(${x},${y})"><g class="in" transform="scale(${s || 1})"><circle cx="-38" r="22" fill="${C.sky}"/><circle cx="38" r="22" fill="${C.sky}"/><circle r="26" fill="${C.ink}"/><text y="10" text-anchor="middle" class="lbl" font-size="28" fill="#fff">C</text></g></g>`;
  E.scene('s2', svg(`<g transform="translate(540,1070)"><g id="s2lung">${lungs('s2l')}</g></g>
     ${[0, 1, 2, 3, 4, 5].map((i) => co2('s2c' + i, 540, 810, 1)).join('')}
     ${lbl('s2lab', 540, 548, 'CO₂ — carbon dioxide', { bg: C.ink, size: 38 })}`), L(2, 0.58), L(3, 0.0), { in: 'zoomout', dIn: 0.3, out: 'zoomin', dOut: 0.22, origin: '540px 1000px' });
  E.pop('#s2lab', T('out', 1, 0.0));
  for (let i = 0; i < 6; i++) { gsap.set('#s2c' + i, { autoAlpha: 0 });
    E.tl.fromTo('#s2c' + i, { x: 540, y: 810, autoAlpha: 0, scale: 0.3 }, { y: [660, 700, 640, 720, 650, 690][i], x: 540 + [-170, 200, -330, 90, -60, 350][i], autoAlpha: 1, scale: 1, duration: 1.2, ease: 'power1.out', immediateRender: false }, T('breathe', 1, 0.05) + i * 0.13);
    E.to('#s2c' + i, { autoAlpha: 0, duration: 0.3 }, T('breathe', 1, 1.15) + i * 0.13); }
  E.onFrame((t) => { const el = document.querySelector('#s2l .lobes'); if (el && t > 6.5 && t < 12) { const s = 1 + 0.045 * Math.sin((t - 7.3) * 5.2); el.setAttribute('transform', `scale(${s})`); } });

  /* ================= WORLD  fat cell -> blood -> muscle (one continuous camera) ================= */
  const HX = 540, HY = 860;                       // hero molecule position in world space
  const tail = (id, dy, n, col) => `<g id="${id}">${Array.from({ length: n }, (_, k) => `<circle cx="${HX - 22 + k * 14}" cy="${HY + dy + (k % 2 ? 4 : -4)}" r="7.5" fill="${col || C.gold2}"/>`).join('')}</g>`;
  const mini = (x, y, r, o) => `<g transform="translate(${x},${y}) rotate(${r})" opacity="${o}"><path d="M0,-12 v24" stroke="${C.teal}" stroke-width="5" stroke-linecap="round"/><path d="M4,-12 h38 M4,0 h44 M4,12 h36" stroke="${C.gold2}" stroke-width="6" stroke-linecap="round"/></g>`;
  let minis = ''; for (let i = 0; i < 34; i++) { const a = E.rnd(i) * 6.283, r = 70 + E.rnd(i + 50) * 190; const x = 540 + Math.cos(a) * r, y = 870 + Math.sin(a) * r * 0.96; if (Math.abs(x - HX) < 120 && Math.abs(y - HY) < 70) continue; minis += mini(x - 20, y, E.rnd(i + 9) * 80 - 40, 0.55); }
  const mito = (x, y, s, id) => `<g ${id ? `id="${id}"` : ''} transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-58" width="240" height="116" rx="58" fill="${C.pale}" stroke="${C.teal}" stroke-width="9"/>
     <path d="M-84,-50 v44 q0,14 12,14 t12,-14 v-44 M-36,-52 v60 q0,14 12,14 t12,-14 v-60 M12,-52 v52 q0,14 12,14 t12,-14 v-52 M60,-50 v40 q0,14 12,14 t12,-14 v-40" fill="none" stroke="${C.teal}" stroke-width="7" stroke-linecap="round"/></g>`;
  let fibers = ''; for (let r = 0; r < 6; r++) { const y = 520 + r * 118; fibers += `<rect x="1440" y="${y}" width="1100" height="104" rx="30" fill="#FFC4B5"/>`;
    for (let k = 0; k < 40; k++) fibers += `<rect x="${1462 + k * 27}" y="${y + 10}" width="9" height="84" rx="4" fill="${C.coral}" opacity=".75"/>`; }
  let rbc = ''; for (let i = 0; i < 16; i++) rbc += `<ellipse class="rbc" data-i="${i}" cx="0" cy="${1262 + E.rnd(i + 3) * 50}" rx="30" ry="19" fill="${C.hot}" opacity=".55"/>`;
  E.scene('world', svg(`<g id="cam">
      <g id="neigh" fill="#FFF3C4" stroke="${C.gold}" stroke-width="10"><circle cx="20" cy="640" r="250"/><circle cx="1090" cy="700" r="270"/><circle cx="120" cy="1130" r="200"/></g>
      <rect x="-400" y="1226" width="3300" height="124" fill="#FFD9E6"/><rect x="-400" y="1216" width="3300" height="14" rx="7" fill="${C.pink}"/><rect x="-400" y="1346" width="3300" height="14" rx="7" fill="${C.pink}"/>${rbc}
      <g id="muscle">${fibers}${mito(1700, 700, 0.62)}${mito(2200, 620, 0.6)}${mito(2140, 1070, 0.62)}${mito(1640, 1090, 0.55)}${mito(1930, 862, 1, 'heroMito')}</g>
      <g id="cell"><circle cx="540" cy="880" r="318" fill="${C.cream}" stroke="${C.gold}" stroke-width="13"/><circle cx="540" cy="872" r="278" fill="#FBEBA6" opacity=".75"/>
        <ellipse cx="768" cy="1070" rx="44" ry="30" fill="${C.teal}" transform="rotate(-42 768 1070)"/>${minis}</g>
      <circle id="ping" cx="540" cy="880" r="318" fill="none" stroke="${C.hot}" stroke-width="10"/>
      <g id="hero"><circle id="heroRing" cx="${HX + 22}" cy="${HY}" r="92" fill="#fff" opacity=".9"/><circle id="heroRing2" cx="${HX + 22}" cy="${HY}" r="92" fill="none" stroke="${C.hot}" stroke-width="5"/>
        <g id="backbone"><path d="M${HX - 40},${HY - 30} v60" stroke="${C.teal}" stroke-width="9" stroke-linecap="round"/><circle cx="${HX - 40}" cy="${HY - 30}" r="9" fill="${C.teal}"/><circle cx="${HX - 40}" cy="${HY}" r="9" fill="${C.teal}"/><circle cx="${HX - 40}" cy="${HY + 30}" r="9" fill="${C.teal}"/></g>
        ${tail('tail1', -30, 9)}${tail('tail2', 0, 10)}${tail('tail3', 30, 8)}</g>
    </g>
    ${lbl('wl1', 540, 1250, '1 fat molecule', { bg: C.hot })}<text id="wl1b" x="540" y="1312" text-anchor="middle" class="lbl" font-size="28" fill="${C.teal}">a triglyceride</text>
    ${lbl('wl2', 270, 560, 'Fat cell', { bg: C.ink })}${lbl('wl3', 790, 1150, 'storage tank', { bg: C.gold2, fg: C.ink })}
    ${lbl('wl4', 330, 1010, 'fatty acids', { bg: C.hot })}${lbl('wl5', 250, 1170, 'Blood', { bg: C.hot })}
    ${lbl('wl6', 300, 560, 'Muscle fiber', { bg: C.ink })}${lbl('wl7', 760, 720, 'Mitochondrion', { bg: C.teal })}
  `), L(3, 0.2), L(7, -0.12), { in: 'fade', dIn: 0.3, out: 'fade', dOut: 0.14 });
  const camAt = (cx, cy, s) => ({ x: 540 - s * cx, y: 910 - s * cy, scale: s });
  gsap.set('#cam', Object.assign({ svgOrigin: '0 0' }, camAt(HX + 22, HY, 3.4)));
  gsap.set('#ping', { autoAlpha: 0, transformOrigin: '50% 50%' });
  ['#wl1', '#wl1b', '#wl2', '#wl3', '#wl4', '#wl5', '#wl6', '#wl7'].forEach((s) => gsap.set(s, { autoAlpha: 0 }));
  E.pop('#wl1', T('one')); E.show('#wl1b', T('molecule', 1, 0.1)); E.hide(['#wl1', '#wl1b'], L(4, -0.1));
  E.to('#heroRing2', { scale: 1.25, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.9, repeat: 1, ease: 'power1.out' }, T('follow'));
  E.to('#cam', Object.assign({ duration: 1.25, ease: 'power3.inOut' }, camAt(540, 900, 1)), L(4, -0.25));          // pull out: the whole cell
  E.to('#heroRing', { opacity: 0.55, duration: 0.5 }, L(4));
  E.pop('#wl2', T('fat', 3)); E.pop('#wl3', T('storage')); E.hide(['#wl2', '#wl3'], T('fuel', 1, 0.3));
  // "needs fuel": signal pings the membrane
  E.tl.fromTo('#ping', { scale: 1.3, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'power2.in', immediateRender: false }, T('fuel', 1, -0.1));
  E.to('#ping', { autoAlpha: 0, duration: 0.4 }, T('fuel', 1, 0.3));
  E.to('#cell', { scale: 1.02, transformOrigin: '50% 50%', duration: 0.14, yoyo: true, repeat: 1 }, T('fuel', 1, 0.22));
  // "breaks it down": tails come off the backbone
  E.to('#heroRing', { autoAlpha: 0, duration: 0.3 }, T('breaks', 1, -0.1));
  E.to('#tail1', { x: 34, y: -22, rotation: -10, transformOrigin: '0% 50%', duration: 0.4, ease: 'back.out(2)' }, T('breaks'));
  E.to('#tail2', { x: 50, duration: 0.4, ease: 'back.out(2)' }, T('breaks', 1, 0.06));
  E.to('#tail3', { x: 34, y: 22, rotation: 10, transformOrigin: '0% 50%', duration: 0.4, ease: 'back.out(2)' }, T('breaks', 1, 0.12));
  E.to('#backbone', { x: -30, autoAlpha: 0.45, duration: 0.4 }, T('breaks'));
  E.pop('#wl4', T('down', 1, 0.05)); E.hide('#wl4', T('releases', 1, 0.2));
  // "releases it into your blood": camera tilts down, tails drop into the vessel
  E.to('#cam', Object.assign({ duration: 1.0, ease: 'power2.inOut' }, camAt(560, 1010, 1.12)), T('releases', 1, -0.25));
  E.to('#tail1', { x: 90, y: 440, rotation: 0, duration: 0.95, ease: 'power2.inOut' }, T('releases', 1, 0.0));
  E.to('#tail2', { x: -10, y: 428, duration: 0.95, ease: 'power2.inOut' }, T('releases', 1, 0.1));
  E.to('#tail3', { x: 150, y: 372, rotation: 0, duration: 0.95, ease: 'power2.inOut' }, T('releases', 1, 0.2));
  E.pop('#wl5', T('blood')); E.hide('#wl5', L(6, 0.1));
  // travel with the blood to the muscle
  const tr0 = L(6, -0.1), trD = 1.85;
  E.to('#cam', Object.assign({ duration: trD, ease: 'power2.inOut' }, camAt(1900, 930, 1)), tr0);
  E.to('#tail2', { x: 1180, duration: trD, ease: 'power2.inOut' }, tr0);
  E.to('#tail1', { x: 1640, duration: trD + 0.5, ease: 'power1.in' }, tr0); E.to('#tail3', { x: 1900, duration: trD + 0.4, ease: 'power1.in' }, tr0);
  E.pop('#wl6', T('muscle', 2)); E.hide('#wl6', L(7, -0.1));
  // into the mitochondrion
  E.to('#tail2', { motionPath: { path: [{ x: 1250, y: 300 }, { x: 1290, y: 60 }, { x: 1322, y: 2 }], curviness: 1.2 }, duration: 0.95, ease: 'power2.inOut' }, T('goes', 1, 0.05));
  E.pop('#wl7', T('mitochondria', 1, 0.1));
  E.to('#heroMito', { scale: 1.08, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, T('mitochondria', 1, 0.35));
  E.hide('#wl7', L(7, -0.05));
  E.to('#cam', Object.assign({ duration: 0.5, ease: 'power2.in' }, camAt(1930, 862, 3.2)), L(7, -0.5));
  const rb = Array.from(document.querySelectorAll('#world .rbc'));
  E.onFrame((t) => { if (t < 8 || t > 24) return; rb.forEach((el, i) => { const x = ((i * 207 + E.rnd(i) * 90 + t * (70 + (i % 3) * 16)) % 3300) - 400; el.setAttribute('cx', x.toFixed(1)); }); });

  /* ================= S7/S8  inside the mitochondrion: carbon -> CO2 ================= */
  const BX = (k) => 190 + k * 100;
  let beads = ''; for (let k = 0; k < 8; k++) beads += `<g id="b${k}" transform="translate(${BX(k)},910)"><g class="flip"><circle class="au" r="37" fill="${C.gold2}"/><circle class="au" cx="-11" cy="-12" r="9" fill="#fff" opacity=".5"/><g class="cc"><circle r="37" fill="${C.ink}"/><text y="14" text-anchor="middle" class="lbl" font-size="40" fill="#fff">C</text></g></g></g>`;
  let bonds = ''; for (let k = 0; k < 7; k++) bonds += `<rect id="bd${k}" x="${BX(k) + 30}" y="902" width="40" height="16" rx="8" fill="${C.gold}"/>`;
  let cuts = ''; for (let k = 0; k < 3; k++) cuts += `<path id="cut${k}" d="M${BX(2 * k + 1) + 50},846 l0,128" stroke="${C.hot}" stroke-width="10" stroke-linecap="round" stroke-dasharray="4 20"/>`;
  E.scene('s7', svg(`
     <rect x="70" y="566" width="940" height="690" rx="330" fill="${C.pale}" stroke="${C.teal}" stroke-width="16"/>
     <g fill="none" stroke="${C.sky}" stroke-width="14" stroke-linecap="round" opacity=".8">
       <path d="M250,590 v90 q0,26 26,26 t26,-26 v-96 M400,574 v120 q0,26 26,26 t26,-26 v-120 M560,574 v112 q0,26 26,26 t26,-26 v-112 M720,582 v92 q0,26 26,26 t26,-26 v-88"/>
       <path d="M250,1232 v-90 q0,-26 26,-26 t26,26 v96 M400,1248 v-120 q0,-26 26,-26 t26,26 v120 M560,1248 v-112 q0,-26 26,-26 t26,26 v112 M720,1240 v-92 q0,-26 26,-26 t26,26 v88"/></g>
     <g id="chain">${bonds}${cuts}${beads}</g>
     <g id="ox"><g id="o1"><circle r="66" fill="${C.sky}"/><text y="20" text-anchor="middle" class="lbl" font-size="60" fill="${C.ink}">O</text></g><g id="o2"><circle r="66" fill="${C.sky}"/><text y="20" text-anchor="middle" class="lbl" font-size="60" fill="${C.ink}">O</text></g>
       <rect id="dbl1" x="384" y="890" width="72" height="14" rx="7" fill="${C.ink}"/><rect id="dbl2" x="384" y="916" width="72" height="14" rx="7" fill="${C.ink}"/><rect id="dbl3" x="624" y="890" width="72" height="14" rx="7" fill="${C.ink}"/><rect id="dbl4" x="624" y="916" width="72" height="14" rx="7" fill="${C.ink}"/></g>
     ${lbl('s7l1', 540, 640, 'fatty acid chain', { bg: C.gold2, fg: C.ink })}${lbl('s7l2', 540, 1130, 'carbon atoms', { bg: C.ink })}
     <g id="s8co2"><rect x="330" y="1060" width="420" height="124" rx="62" fill="${C.ink}"/><text x="540" y="1146" text-anchor="middle" class="lbl" font-size="76" fill="#fff">CO<tspan dy="14" font-size="48">2</tspan></text></g>
     <text id="s8sub" x="540" y="640" text-anchor="middle" class="lbl" font-size="40" fill="${C.teal}">carbon + oxygen</text>
  `), L(7, 0.0), L(9, -0.12), { in: 'zoom', dIn: 0.45, out: 'left', dOut: 0.25 });
  gsap.set('#s7 .cc', { autoAlpha: 0 }); gsap.set(['#s7 [id^=cut]', '#ox', '#s7l1', '#s7l2', '#s8co2', '#s8sub'], { autoAlpha: 0 });
  gsap.set('#chain', { x: -1100 }); E.to('#chain', { x: 0, duration: 0.7, ease: 'power3.out' }, L(7, 0.0));
  E.pop('#s7l1', T('gets', 1, 0.05)); E.hide('#s7l1', T('piece', 1, -0.05));
  // snip, pair by pair
  const snips = [T('apart', 1, 0.0), T('piece', 1, 0.0), T('piece', 2, 0.0)];
  [1, 3, 5].forEach((k, i) => { const t = snips[i]; E.tl.fromTo('#cut' + i, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.5, immediateRender: false }, t); E.to('#bd' + k, { scaleX: 0, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.15 }, t + 0.05); });
  const off = [-66, -66, -22, -22, 22, 22, 66, 66], oy = [-30, -30, 34, 34, -30, -30, 34, 34];
  [[0, 1, 0], [2, 3, 1], [4, 5, 2], [6, 7, 2]].forEach(([a, b, si]) => { [a, b].forEach((k) => E.to('#b' + k, { x: BX(k) + off[k] * (si === 0 ? 1 : 1), y: 910 + oy[k], duration: 0.45, ease: 'back.out(2)' }, snips[Math.min(si, 2)] + 0.08)); });
  [0, 2, 4, 6].forEach((k) => { E.to('#bd' + k, { x: off[k], y: oy[k], duration: 0.45, ease: 'back.out(2)' }, snips[Math.min(k / 2 | 0, 2)] + 0.08); });
  // "mostly carbon": gold beads flip into C atoms
  for (let k = 0; k < 8; k++) { const t = T('mostly', 1, -0.1) + k * 0.06; E.to(`#b${k} .flip`, { scaleX: 0, duration: 0.12, ease: 'power2.in' }, t); E.tl.set(`#b${k} .cc`, { autoAlpha: 1 }, t + 0.12); E.tl.set(`#b${k} .au`, { autoAlpha: 0 }, t + 0.12); E.to(`#b${k} .flip`, { scaleX: 1, duration: 0.2, ease: 'back.out(2.4)' }, t + 0.12); }
  E.to('#s7 [id^=bd]', { autoAlpha: 0, duration: 0.2 }, T('mostly', 1, 0));
  E.pop('#s7l2', T('carbon', 1, 0.0)); E.hide('#s7l2', L(8, 0.0));
  // "each carbon grabs oxygen"
  [0, 1, 2, 4, 5, 6, 7].forEach((k) => E.to('#b' + k, { autoAlpha: 0.0, scale: 0.6, duration: 0.4 }, L(8, 0.05)));
  E.to('#b3', { x: 540, y: 910, scale: 1.9, transformOrigin: '50% 50%', duration: 0.55, ease: 'power3.out' }, L(8, 0.0));
  gsap.set('#o1', { x: -80, y: 910 }); gsap.set('#o2', { x: 1160, y: 910 }); E.tl.set('#ox', { autoAlpha: 1 }, T('grabs', 1, -0.1));
  gsap.set(['#dbl1', '#dbl2', '#dbl3', '#dbl4'], { scaleX: 0, transformOrigin: '50% 50%' });
  E.to('#o1', { x: 306, duration: 0.5, ease: 'back.out(1.6)' }, T('grabs', 1, 0.0)); E.to('#o2', { x: 774, duration: 0.5, ease: 'back.out(1.6)' }, T('oxygen', 1, 0.0));
  E.to(['#dbl1', '#dbl2'], { scaleX: 1, duration: 0.2 }, T('grabs', 1, 0.42)); E.to(['#dbl3', '#dbl4'], { scaleX: 1, duration: 0.2 }, T('oxygen', 1, 0.42));
  E.show('#s8sub', T('grabs', 1, 0.1)); E.hide('#s8sub', T('becomes', 1, 0));
  E.pop('#s8co2', T('carbon', 3, 0.0));
  E.onFrame((t) => { if (t > L(8) + 0.8 && t < L(9) + 0.5) { const g = document.getElementById('chain'); } });

  /* ================= S9  blood -> lungs -> out ================= */
  E.scene('s9', svg(`
     <path id="s9v" d="M-40,1250 C260,1250 330,1180 400,1060" fill="none" stroke="${C.pink}" stroke-width="96" stroke-linecap="round"/><path d="M-40,1250 C260,1250 330,1180 400,1060" fill="none" stroke="#FFD9E6" stroke-width="70" stroke-linecap="round"/>
     <g transform="translate(580,1010)"><g id="s9lung">${lungs('s9l')}</g></g>
     ${[0, 1, 2, 3, 4].map((i) => co2('s9c' + i, -80, 1250, 0.8)).join('')}
     ${[0, 1, 2, 3, 4, 5, 6].map((i) => co2('s9p' + i, 580, 760, 0.95)).join('')}
     ${lbl('s9lab', 850, 1180, 'exhaled', { bg: C.ink, size: 40 })}
  `), L(9, 0.05), L(10, -0.2), { in: 'left', out: 'fade', dOut: 0.15 });
  gsap.set('#s9lab', { autoAlpha: 0 });
  for (let i = 0; i < 5; i++) { gsap.set('#s9c' + i, { autoAlpha: 0 });
    E.tl.to('#s9c' + i, { motionPath: { path: [{ x: -80, y: 1250 }, { x: 200, y: 1246 }, { x: 340, y: 1160 }, { x: 430, y: 1040 }, { x: 500 + i * 30, y: 960 + (i % 2) * 40 }], curviness: 1.1 }, duration: 1.25, ease: 'power1.inOut' }, L(9, 0.05) + i * 0.16);
    E.tl.set('#s9c' + i, { autoAlpha: 1 }, L(9, 0.05) + i * 0.16); E.to('#s9c' + i, { autoAlpha: 0, scale: 0.5, duration: 0.25 }, L(9, 1.2) + i * 0.16); }
  for (let i = 0; i < 7; i++) { gsap.set('#s9p' + i, { autoAlpha: 0 });
    E.tl.fromTo('#s9p' + i, { x: 580, y: 760, autoAlpha: 0, scale: 0.4 }, { x: 580 + [-190, 150, -40, 260, -300, 60, 200][i], y: 560 + (i % 3) * 40, autoAlpha: 1, scale: 1, duration: 1.0, ease: 'power1.out', immediateRender: false }, T('out', 2, -0.1) + i * 0.1);
    E.to('#s9p' + i, { autoAlpha: 0, y: '-=40', duration: 0.3 }, T('out', 2, 0.75) + i * 0.1); }
  E.pop('#s9lab', T('goes', 2, 0.0));
  E.onFrame((t) => { const el = document.querySelector('#s9l .lobes'); if (el && t > L(9) - 0.5 && t < L(10) + 0.5) { const s = 1 + 0.05 * Math.sin((t - L(9)) * 4.6); el.setAttribute('transform', `scale(${s})`); } });

  /* ================= S10/S11  the numbers ================= */
  const BY = 1250, BH = 640, BW = 250, BXL = 120;       // bar: bottom y, height, width, left x
  const hCO2 = BH * 0.84, hW = BH * 0.16;
  E.scene('s10', svg(`
     <text x="540" y="566" text-anchor="middle" class="lbl" font-size="38" fill="${C.teal}">Lose 10 lb of fat. Where does it go?</text>
     <g id="barfat"><rect x="${BXL}" y="${BY - BH}" width="${BW}" height="${BH}" rx="34" fill="${C.gold}"/><text x="${BXL + BW / 2}" y="${BY - BH / 2 - 8}" text-anchor="middle" class="lbl" font-size="84" fill="${C.ink}">10</text><text x="${BXL + BW / 2}" y="${BY - BH / 2 + 46}" text-anchor="middle" class="lbl" font-size="38" fill="${C.ink}">lb of fat</text></g>
     <g id="barsplit"><path id="segA" d="M${BXL},${BY - hW - 8} v${-(hCO2 - 34 - 8)} q0,-34 34,-34 h${BW - 68} q34,0 34,34 v${hCO2 - 34 - 8} z" fill="${C.sky}"/>
        <path id="segB" d="M${BXL},${BY - hW + 4} h${BW} v${hW - 38} q0,34 -34,34 h${-(BW - 68)} q-34,0 -34,-34 z" fill="${C.hot}"/></g>
     <g id="rowA"><path d="M${BXL + BW + 16},${BY - hW - hCO2 / 2} h60" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
        <text x="470" y="${BY - hW - hCO2 / 2 - 24}" class="lbl" font-size="150" fill="${C.ink}"><tspan id="numA">8.4</tspan><tspan font-size="60" dx="10">lb</tspan></text>
        <text x="474" y="${BY - hW - hCO2 / 2 + 46}" class="lbl" font-size="44" fill="${C.teal}">breathed out as CO₂</text>
        <g transform="translate(596,${BY - hW - hCO2 / 2 + 150}) scale(.36)">${lungs('s10l')}</g></g>
     <g id="rowB"><path d="M${BXL + BW + 16},${BY - hW / 2} h60" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
        <text x="470" y="${BY - hW / 2 + 10}" class="lbl" font-size="96" fill="${C.hot}">1.6<tspan font-size="46" dx="10">lb</tspan></text>
        <text x="716" y="${BY - hW / 2 + 6}" class="lbl" font-size="44" fill="${C.teal}">as water</text>
        <path id="drop" d="M958,${BY - hW / 2 - 58} c26,36 40,56 40,78 a40,40 0 0 1 -80,0 c0,-22 14,-42 40,-78 z" fill="${C.sky}"/></g>
  `), L(10, -0.02), L(12, -0.22), { in: 'up', out: 'left', dOut: 0.2 });
  gsap.set(['#barsplit', '#rowA', '#rowB'], { autoAlpha: 0 });
  gsap.set('#barfat', { scaleY: 0, transformOrigin: '50% 100%' }); E.to('#barfat', { scaleY: 1, duration: 0.6, ease: 'back.out(1.3)' }, T('ten', 1, -0.15));
  E.tl.set('#barsplit', { autoAlpha: 1 }, T('about', 1, -0.05)); E.to('#barfat', { autoAlpha: 0, duration: 0.3 }, T('about', 1, -0.05));
  E.tl.from('#segA', { y: 16, duration: 0.4, ease: 'back.out(2)' }, T('about', 1, -0.05)); E.tl.from('#segB', { y: -10, duration: 0.4, ease: 'back.out(2)' }, T('about', 1, -0.05));
  E.rise('#rowA', T('eight', 1, -0.1)); E.count('#numA', T('eight', 1, -0.1), 0, 8.4, 0.8, (v) => v.toFixed(1));
  E.to('#segA', { scale: 1.04, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, T('exhale', 1, 0));
  E.rise('#rowB', T('rest', 1, -0.05)); E.to('#segB', { scale: 1.08, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, T('water', 1, 0));
  E.tl.from('#drop', { y: -90, autoAlpha: 0, duration: 0.45, ease: 'bounce.out' }, T('water', 1, -0.05));
  E.note('Source: ' + E.D.source, L(10, 0.3), L(12, -0.1), 78, 1282);

  /* ================= S12  faster breathing won't help — moving will ================= */
  const runner = `<g stroke="${C.ink}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="30" cy="-118" r="30" fill="${C.ink}" stroke="none"/>
     <path d="M10,-70 L-14,10"/><path id="rA1" d="M8,-58 L62,-30 L98,-58"/><path id="rA2" d="M4,-56 L-54,-36 L-72,8"/><path id="rL1" d="M-14,10 L42,52 L26,124"/><path id="rL2" d="M-14,10 L-70,60 L-128,48"/></g>`;
  E.scene('s12', svg(`
     <g id="s12a"><rect x="80" y="560" width="440" height="700" rx="44" fill="#fff"/><g transform="translate(300,900) scale(.74)"><g id="s12lw">${lungs('s12l')}</g></g>
        <text x="300" y="1150" text-anchor="middle" class="lbl" font-size="40" fill="${C.ink}">Breathing faster</text>
        <g id="s12x" transform="translate(300,860)"><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="${C.hot}" stroke-width="34" stroke-linecap="round"/></g>
        <g class="lbl" font-size="30" fill="${C.sky}"><text x="130" y="690">huff</text><text x="400" y="650">puff</text></g></g>
     <g id="s12b"><rect x="560" y="560" width="440" height="700" rx="44" fill="${C.ink}"/><g transform="translate(790,900) scale(1.5)"><g id="runner" style="--c:#fff">${runner.replace(new RegExp(C.ink, 'g'), '#fff')}</g></g>
        <path d="M620,1090 h320" stroke="${C.teal}" stroke-width="10" stroke-linecap="round" stroke-dasharray="40 30" id="s12road"/>
        <text x="780" y="1190" text-anchor="middle" class="lbl" font-size="40" fill="#fff">Moving more</text>
        <g id="s12ok" transform="translate(920,640)"><circle r="54" fill="${C.sky}"/><path d="M-24,2 L-6,22 L28,-18" stroke="${C.ink}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  `), L(12, 0.0), L(13, -0.22), { in: 'right', out: 'zoom', dOut: 0.2 });
  gsap.set('#s12b', { autoAlpha: 0, x: 80 }); gsap.set('#s12x', { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' }); gsap.set('#s12ok', { scale: 0, transformOrigin: '50% 50%' });
  E.to('#s12x', { scale: 1, autoAlpha: 1, duration: 0.3, ease: 'back.out(2.6)' }, T("won't", 1, -0.02)); E.to('#s12a', { opacity: 0.55, duration: 0.4 }, T('moving', 1, -0.1));
  E.to('#s12b', { autoAlpha: 1, x: 0, duration: 0.45, ease: 'back.out(1.4)' }, T('moving', 1, -0.15)); E.to('#s12ok', { scale: 1, duration: 0.35, ease: 'back.out(2.6)' }, T('will', 1, 0.0));
  E.onFrame((t) => { if (t < L(12) - 0.3 || t > L(13) + 0.4) return;
    const el = document.querySelector('#s12l .lobes'); el.setAttribute('transform', `scale(${1 + 0.07 * Math.sin((t - L(12)) * 17)})`);
    const ph = Math.sin((t - L(12)) * 11), run = document.getElementById('runner'); run.setAttribute('transform', `translate(0 ${(-Math.abs(ph) * 8).toFixed(1)}) rotate(${(ph * 2).toFixed(1)})`);
    const sw = ph * 26; const set = (id, d) => document.getElementById(id).setAttribute('d', d);
    set('rL1', `M-14,10 L${(42 + sw).toFixed(0)},${(52 - Math.abs(sw) * 0.3).toFixed(0)} L${(26 + sw * 2.2).toFixed(0)},124`); set('rL2', `M-14,10 L${(-70 - sw).toFixed(0)},60 L${(-128 - sw * 1.6).toFixed(0)},${(48 + sw * 0.8).toFixed(0)}`);
    set('rA1', `M8,-58 L${(62 - sw * 0.8).toFixed(0)},-30 L${(98 - sw * 1.4).toFixed(0)},${(-58 + sw * 0.5).toFixed(0)}`); set('rA2', `M4,-56 L${(-54 + sw * 0.8).toFixed(0)},-36 L${(-72 + sw * 1.4).toFixed(0)},${(8 - sw * 0.5).toFixed(0)}`);
    document.getElementById('s12road').style.strokeDashoffset = (t * 260).toFixed(0); });

  /* ================= S13  next episode ================= */
  E.scene('s13', svg(`
     <g id="s13cell"><circle cx="540" cy="900" r="250" fill="${C.cream}" stroke="${C.gold}" stroke-width="13"/><circle cx="540" cy="894" r="214" fill="#FBEBA6" opacity=".75"/><ellipse cx="716" cy="1050" rx="36" ry="24" fill="${C.teal}" transform="rotate(-42 716 1050)"/>
        <g id="s13lock" transform="translate(540,900)"><path d="M-46,-20 v-36 a46,46 0 0 1 92,0 v36" fill="none" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/><rect x="-78" y="-22" width="156" height="128" rx="28" fill="${C.ink}"/><circle cy="30" r="18" fill="${C.gold}"/><rect x="-7" y="34" width="14" height="38" rx="7" fill="${C.gold}"/></g></g>
     <g id="s13key" transform="translate(880,720) rotate(28)"><circle r="44" fill="none" stroke="${C.hot}" stroke-width="20"/><rect x="-10" y="40" width="20" height="130" rx="8" fill="${C.hot}"/><rect x="6" y="120" width="40" height="18" rx="6" fill="${C.hot}"/><rect x="6" y="150" width="30" height="18" rx="6" fill="${C.hot}"/></g>
     <g id="s13next"><rect x="190" y="1196" width="700" height="96" rx="48" fill="${C.ink}"/><text x="540" y="1258" text-anchor="middle" class="lbl" font-size="40" fill="#fff">Next: what opens the fat cell?</text></g>
     <g id="s13follow"><rect x="390" y="548" width="300" height="92" rx="46" fill="${C.hot}"/><text x="540" y="610" text-anchor="middle" class="lbl" font-size="46" fill="#fff">+ Follow</text></g>
  `), L(13, -0.05), null, { in: 'zoomout' });
  E.pop('#s13follow', L(13, 0.0)); E.to('#s13follow', { scale: 1.1, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, L(13, 0.45));
  gsap.set('#s13key', { autoAlpha: 0, x: 1100, y: 620 }); E.to('#s13key', { autoAlpha: 1, x: 860, y: 720, duration: 0.6, ease: 'back.out(1.5)' }, T('what', 1, 0.0));
  E.to('#s13lock', { rotation: 7, transformOrigin: '50% 50%', duration: 0.08, yoyo: true, repeat: 7, ease: 'sine.inOut' }, T('opens', 1, 0.0));
  E.rise('#s13next', T('next', 1, 0.0));
})();
