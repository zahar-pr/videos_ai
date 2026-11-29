/* Film 5 — "Two hormones decide when you're hungry."
   Format experiment: a VERSUS split screen (pink corner vs blue corner) with two mascot characters that stay on
   screen for the whole film: boxing-card intro -> signals to the brain -> seesaw that tips -> calendar -> end card.
   Captions: emphasised words switch to Fraunces italic. */
(function () {
  const E = EHC, T = E.T, L = E.L, TL = E.TL;
  const C = { ink: '#092E39', teal: '#489BB2', sky: '#8BCBDD', pale: '#EEF7FA', blue: '#E4F3F4', pinkbg: '#FBE4EC', pink: '#FF91B8', hot: '#FF659C', hot2: '#E84D88',
    cream: '#FDF7DA', gold: '#F0D46A', coral: '#FF9A80', white: '#fff' };
  const GH = { x: 270, y: 800 }, LP = { x: 810, y: 800 };           // the two corners

  const bg = `<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">
     <circle cx="60" cy="1500" r="330" fill="#FDD3E1" opacity=".55"/><circle cx="470" cy="120" r="210" fill="#FDD3E1" opacity=".45"/>
     <circle cx="1040" cy="1560" r="350" fill="#D3ECF1" opacity=".7"/><circle cx="650" cy="90" r="190" fill="#D3ECF1" opacity=".6"/>
     <rect x="535" y="476" width="10" height="900" rx="5" fill="#fff"/></svg>`;
  E.init({ theme: { bg: 'linear-gradient(90deg,#FBE4EC 0%,#FBE4EC 50%,#E4F3F4 50%,#E4F3F4 100%)', bgHTML: bg, ink: C.ink, dim: 'rgba(9,46,57,.6)', accent: C.hot },
    logo: { variant: 'color', x: 56, y: 92, w: 186 }, captions: { style: 'serif', y: 258, size: 68, weight: 800, dimOpacity: 0.55, emInk: '#F2457F' } });
  document.head.insertAdjacentHTML('beforeend', '<style>#captions .w{font-variation-settings:"opsz" 14,"WONK" 0,"SOFT" 0}</style>');
  const svg = (inner) => `<svg viewBox="0 0 1080 1920" width="1080" height="1920">${inner}</svg>`;
  const lbl = (id, x, y, text, o) => { o = o || {}; const sz = o.size || 36; const w = o.w || (text.length * sz * 0.56 + 48); const h = sz + 28;
    return `<g id="${id}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${o.bg || C.ink}"/><text x="${x}" y="${y + sz * 0.35}" text-anchor="middle" class="lbl" font-size="${sz}" fill="${o.fg || '#fff'}">${text}</text></g>`; };

  /* ---------- presenter ---------- */
  const ch = E.Character(Object.assign({}, E.CAST.maya, { x: 540, scale: 0.95 }));
  ch.pose(T('two'), 'two').pose(L(1), 'presentL').pose(T('eat', 1, -0.1), 'aim').pose(L(2), 'presentL').pose(L(3), 'present').pose(T("we're"), 'aimR')
    .pose(L(4), 'both').pose(T('same'), 'one').pose(T('hypothalamus'), 'up').pose(L(5), 'both').pose(T('stop'), 'thumb').pose(L(6), 'up').pose(T('losing'), 'both')
    .pose(L(7), 'present').pose(TL(7, 'and'), 'presentL').pose(L(8), 'one').pose(T('still'), 'both').pose(L(9), 'present').pose(T('chemistry'), 'up')
    .pose(L(10), 'point').pose(T('down', 1, -0.1), 'thumbs');

  /* ---------- reusable drawings ---------- */
  const plate = (food) => `<circle r="150" fill="#fff"/><circle r="112" fill="none" stroke="${C.blue}" stroke-width="10"/>
     <g class="food">${food ? `<circle class="f1" cx="-44" cy="-30" r="42" fill="${C.hot}"/><ellipse class="f2" cx="46" cy="-34" rx="44" ry="26" fill="${C.teal}" transform="rotate(-24 46 -34)"/><path class="f3" d="M-50,40 q50,-34 100,0 q-10,44 -50,44 q-40,0 -50,-44 z" fill="${C.gold}"/>` : ''}</g>
     <g fill="${C.ink}"><rect x="-216" y="-110" width="12" height="230" rx="6"/><rect x="-232" y="-110" width="8" height="74" rx="4"/><rect x="-196" y="-110" width="8" height="74" rx="4"/><rect x="-232" y="-52" width="44" height="14" rx="7"/>
     <rect x="204" y="-10" width="12" height="130" rx="6"/><path d="M204,-112 q30,10 30,60 v44 h-30 z"/></g>`;
  const stomach = `<g><rect x="2" y="-176" width="40" height="110" rx="20" fill="${C.pink}"/>
     <ellipse cx="14" cy="6" rx="112" ry="84" fill="${C.pink}" transform="rotate(-28 14 6)"/><ellipse cx="-52" cy="52" rx="74" ry="58" fill="${C.pink}"/>
     <rect x="-170" y="58" width="96" height="38" rx="19" fill="${C.pink}" transform="rotate(24 -122 77)"/>
     <ellipse cx="6" cy="12" rx="80" ry="54" fill="#FFC6D9" transform="rotate(-28 6 12)"/><ellipse cx="-50" cy="54" rx="46" ry="34" fill="#FFC6D9"/></g>`;
  const fatCells = [[-84, -44, 64], [44, -64, 72], [128, 30, 58], [-18, 54, 68], [-134, 52, 46], [74, 106, 50]].map((c, i) =>
    `<g class="fc fc${i}"><circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${C.cream}" stroke="${C.gold}" stroke-width="9"/><circle cx="${c[0] - 4}" cy="${c[1] - 4}" r="${c[2] * 0.7}" fill="#FBEBA6" opacity=".7"/>
      <ellipse cx="${c[0] + c[2] * 0.56}" cy="${c[1] + c[2] * 0.5}" rx="${c[2] * 0.2}" ry="${c[2] * 0.13}" fill="${C.teal}" transform="rotate(-42 ${c[0] + c[2] * 0.56} ${c[1] + c[2] * 0.5})"/></g>`).join('');
  const arrow = (dir, col) => `<path d="M0,${dir * 34} V${-dir * 20} M-24,${-dir * 2} L0,${-dir * 34} L24,${-dir * 2}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* ================= DUEL  the boxing card (rays, banners, mystery silhouettes, VS) ================= */
  const rays = (id, x, y, col) => { let w = ''; for (let k = 0; k < 12; k++) { const a = (k * 30) * Math.PI / 180, b = (k * 30 + 15) * Math.PI / 180, R = 760;
      w += `<path d="M0,0 L${(Math.cos(a) * R).toFixed(0)},${(Math.sin(a) * R).toFixed(0)} L${(Math.cos(b) * R).toFixed(0)},${(Math.sin(b) * R).toFixed(0)} Z"/>`; }
    return `<g id="${id}" clip-path="url(#${id}c)"><g transform="translate(${x},${y})"><g class="spin" fill="url(#${id}g)">${w}</g></g></g>
      <defs><clipPath id="${id}c"><rect x="${x < 540 ? 0 : 545}" y="0" width="535" height="1920"/></clipPath>
      <radialGradient id="${id}g" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="620"><stop offset="0" stop-color="${col}" stop-opacity="1"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>`; };
  const sil = (id, x, y) => `<g id="${id}" transform="translate(${x},${y})"><g class="in"><path d="M0,-125 C88,-130 138,-62 132,18 C128,98 76,130 0,130 C-76,130 -128,98 -132,18 C-138,-62 -88,-130 0,-125 Z" fill="${C.ink}" opacity=".16"/>
     <text y="52" text-anchor="middle" class="lbl" font-size="170" fill="#fff">?</text></g></g>`;
  E.scene('duel', svg(`${rays('rayG', GH.x, GH.y, '#FFC2D6')}${rays('rayL', LP.x, LP.y, '#BFE3EA')}
     ${sil('silG', GH.x, GH.y)}${sil('silL', LP.x, LP.y)}
     <g id="banG"><text x="${GH.x}" y="590" text-anchor="middle" class="lbl" font-size="74" font-weight="900" fill="${C.ink}" letter-spacing="2">GHRELIN</text><rect x="${GH.x - 150}" y="608" width="300" height="12" rx="6" fill="${C.hot}"/>
        <text id="banGs" x="${GH.x}" y="1010" text-anchor="middle" class="lbl" font-size="36" fill="${C.ink}" opacity=".75">the hunger hormone</text></g>
     <g id="banL"><text x="${LP.x}" y="590" text-anchor="middle" class="lbl" font-size="74" font-weight="900" fill="${C.ink}" letter-spacing="2">LEPTIN</text><rect x="${LP.x - 130}" y="608" width="260" height="12" rx="6" fill="${C.teal}"/>
        <text id="banLs" x="${LP.x}" y="1010" text-anchor="middle" class="lbl" font-size="36" fill="${C.ink}" opacity=".75">the fullness hormone</text></g>
     <g id="vs" transform="translate(540,800)"><g class="in"><circle r="66" fill="#fff"/><circle r="54" fill="${C.ink}"/><text y="17" text-anchor="middle" font-family="Fraunces" font-style="italic" font-weight="800" font-size="50" fill="#fff">vs</text></g></g>
  `), T('two', 1, -0.12), L(4, -0.3), { in: 'fade', dIn: 0.2, out: 'fade', dOut: 0.25 });
  gsap.set(['#rayG', '#rayL', '#banG', '#banL'], { autoAlpha: 0 });
  gsap.set(['#silG .in', '#silL .in', '#vs .in'], { scale: 0, transformOrigin: '50% 50%' });
  E.to('#silG .in', { scale: 1, duration: 0.4, ease: 'back.out(2)' }, T('two', 1, -0.05)); E.to('#silL .in', { scale: 1, duration: 0.4, ease: 'back.out(2)' }, T('hormones', 1, 0.0));
  E.to('#vs .in', { scale: 1, duration: 0.4, ease: 'back.out(2.6)' }, T('do', 1, -0.02));
  E.to('#rayG', { autoAlpha: 1, duration: 0.4 }, L(1, -0.05)); E.to('#silG .in', { scale: 1.12, duration: 0.2, yoyo: true, repeat: 1 }, T('corner', 1, -0.05));
  E.to('#silG .in', { scale: 0, duration: 0.18, ease: 'power2.in' }, T('ghrelin', 1, -0.14)); E.rise('#banG', T('ghrelin', 1, -0.08));
  E.to('#silL .in', { opacity: 0.55, duration: 0.3 }, L(1)); E.to('#silL .in', { opacity: 1, duration: 0.3 }, L(3, -0.1));
  E.to('#rayL', { autoAlpha: 1, duration: 0.4 }, L(3, -0.05)); E.to('#silL .in', { scale: 1.12, duration: 0.2, yoyo: true, repeat: 1 }, T('corner', 2, -0.05));
  E.to('#silL .in', { scale: 0, duration: 0.18, ease: 'power2.in' }, T('leptin', 1, -0.14)); E.rise('#banL', T('leptin', 1, -0.08));
  E.to('#rayG', { autoAlpha: 0.45, duration: 0.4 }, L(3)); E.hide(['#banGs', '#banLs'], L(4, -0.6));
  const spinG = document.querySelector('#rayG .spin'), spinL = document.querySelector('#rayL .spin');
  E.onFrame((t) => { if (t > L(4) + 0.2) return; spinG.setAttribute('transform', `rotate(${(t * 9).toFixed(2)})`); spinL.setAttribute('transform', `rotate(${(-t * 9).toFixed(2)})`); });

  /* ================= HOOK  the switch you don't control ================= */
  E.scene('hook', svg(`<rect x="230" y="530" width="620" height="640" rx="56" fill="#fff"/>
     <text x="540" y="650" text-anchor="middle" class="lbl" font-size="76" font-weight="900" fill="${C.ink}" letter-spacing="3">HUNGRY</text>
     <rect id="hkTrack" x="370" y="720" width="340" height="150" rx="75" fill="#D0D7D9"/><circle id="hkKnob" cx="445" cy="795" r="58" fill="#fff"/>
     <text x="412" y="810" text-anchor="middle" class="lbl" font-size="34" fill="#fff" id="hkOn">ON</text>
     <g id="hkYou"><rect x="425" y="960" width="230" height="110" rx="55" fill="${C.ink}"/><text x="540" y="1036" text-anchor="middle" class="lbl" font-size="60" fill="#fff">you</text>
        <path d="M540,950 V900 M518,922 L540,898 L562,922" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
     <path id="hkStrike" d="M404,1040 L676,990" stroke="${C.hot}" stroke-width="18" stroke-linecap="round" fill="none"/>
     <g id="hkSpark" stroke="${C.hot}" stroke-width="10" stroke-linecap="round"><path d="M730,740 l40,-28 M742,795 h52 M730,850 l40,28"/></g>
  `), 0, T('two', 1, -0.22), { in: 'fade', dIn: 0.01, out: 'zoomout', dOut: 0.2, origin: '540px 850px' });
  gsap.set(['#hkOn', '#hkSpark'], { autoAlpha: 0 });
  E.draw('#hkStrike', T("don't", 1, 0.0), { duration: 0.28 }); E.to('#hkYou', { opacity: 0.45, duration: 0.3 }, T('decide', 1, 0.0));
  E.to('#hkKnob', { attr: { cx: 635 }, duration: 0.28, ease: 'back.out(2)' }, T('hungry', 1, 0.0)); E.to('#hkTrack', { fill: C.hot, duration: 0.2 }, T('hungry', 1, 0.0));
  E.show('#hkOn', T('hungry', 1, 0.1), { duration: 0.15 }); E.show('#hkSpark', T('hungry', 1, 0.1), { duration: 0.15 });
  E.to('#hkSpark', { x: 14, autoAlpha: 0, duration: 0.35 }, T('hungry', 1, 0.3));
  // scene.out 'zoomout' is not an engine option for exits, so shrink it by hand
  E.to('#hook', { scale: 0.6, duration: 0.2, ease: 'power2.in' }, T('two', 1, -0.22));

  /* ================= STOMACH (left) ================= */
  E.scene('stom', svg(`<g transform="translate(${GH.x + 6},1190) scale(.82)"><g id="stomIn">${stomach}</g></g>
     ${[0, 1, 2, 3].map((i) => `<circle class="gdot" cx="${GH.x}" cy="1000" r="13" fill="${C.hot}"/>`).join('')}
     ${lbl('stomLab', GH.x, 1338, 'made in the stomach', { bg: C.hot, size: 34 })}`), T('made', 1, -0.05), L(2, -0.2), { in: 'up', dIn: 0.4, out: 'down', dOut: 0.25 });
  gsap.set('#stomLab', { autoAlpha: 0 }); E.pop('#stomLab', T('stomach', 1, 0.0));
  E.to('#stomIn', { scale: 1.08, transformOrigin: '50% 50%', duration: 0.16, yoyo: true, repeat: 3 }, T('stomach', 1, 0.0));
  const gdots = Array.from(document.querySelectorAll('#stom .gdot'));
  E.onFrame((t) => { const t0 = T('stomach'); gdots.forEach((d, i) => { const f = ((t - t0) * 0.9 + i / 4) % 1; const on = t > t0 && t < L(2);
      d.setAttribute('cy', (1050 - f * 90).toFixed(1)); d.setAttribute('cx', (GH.x + Math.sin(f * 6 + i) * 16).toFixed(1)); d.style.opacity = on ? Math.sin(f * Math.PI).toFixed(2) : 0; }); });

  /* ================= CHART (left): rises before a meal, drops after ================= */
  E.scene('chart', svg(`<rect x="36" y="1010" width="468" height="350" rx="40" fill="#fff"/>
     <path d="M84,1272 H456" stroke="${C.blue}" stroke-width="8" stroke-linecap="round"/>
     <path id="chMeal" d="M300,1118 V1272" stroke="${C.teal}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>
     <path id="chUp" d="M84,1238 C150,1234 205,1210 250,1160 C272,1136 288,1122 300,1118" fill="none" stroke="${C.hot}" stroke-width="12" stroke-linecap="round"/>
     <path id="chDn" d="M300,1118 C322,1118 330,1210 360,1236 C394,1256 426,1254 456,1250" fill="none" stroke="${C.hot}" stroke-width="12" stroke-linecap="round"/>
     <circle id="chDot" cx="84" cy="1238" r="15" fill="${C.hot}"/>
     <g id="chPlate" transform="translate(300,1066)"><g class="in" transform="scale(.19)">${plate(true)}</g></g>
     <text id="chMealT" x="350" y="1080" class="lbl" font-size="34" fill="${C.teal}">meal</text>
     <text id="chB" x="176" y="1328" text-anchor="middle" class="lbl" font-size="34" fill="${C.ink}">before</text><text id="chA" x="392" y="1328" text-anchor="middle" class="lbl" font-size="34" fill="${C.ink}">after</text>
  `), L(2, -0.05), L(4, -0.3), { in: 'up', dIn: 0.35, out: 'down', dOut: 0.25 });
  gsap.set(['#chMeal', '#chMealT', '#chB', '#chA'], { autoAlpha: 0 }); gsap.set('#chPlate .in', { scale: 0, transformOrigin: '50% 50%' });
  E.draw('#chUp', T('rises', 1, 0.0), { duration: 0.85, ease: 'power1.inOut' }); E.draw('#chDn', T('drops', 1, 0.0), { duration: 0.5, ease: 'power2.in' });
  E.to('#chDot', { motionPath: { path: '#chUp', align: '#chUp', alignOrigin: [0.5, 0.5] }, duration: 0.85, ease: 'power1.inOut' }, T('rises', 1, 0.0));
  E.to('#chDot', { motionPath: { path: '#chDn', align: '#chDn', alignOrigin: [0.5, 0.5] }, duration: 0.5, ease: 'power2.in' }, T('drops', 1, 0.0));
  E.show('#chB', T('before', 1, 0.0)); E.to('#chPlate .in', { scale: 0.19, duration: 0.35, ease: 'back.out(2.4)' }, T('meal', 1, -0.05));
  E.show(['#chMeal', '#chMealT'], T('meal', 1, 0.0)); E.show('#chA', T('after', 1, 0.0));

  /* ================= FAT CELLS (right) ================= */
  E.scene('fat', svg(`<g transform="translate(${LP.x},1180) scale(.84)"><g id="fatIn">${fatCells}</g></g>
     ${[0, 1, 2, 3].map((i) => `<circle class="ldot" cx="${LP.x}" cy="1000" r="13" fill="${C.teal}"/>`).join('')}
     ${lbl('fatLab', LP.x, 1338, 'made by fat cells', { bg: C.teal, size: 34 })}`), T('made', 2, -0.05), L(4, -0.3), { in: 'up', dIn: 0.4, out: 'down', dOut: 0.25 });
  gsap.set('#fatLab', { autoAlpha: 0 }); E.pop('#fatLab', T('fat', 1, 0.0));
  E.to('#fatIn .fc', { scale: 1.1, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1, stagger: 0.05 }, T('fat', 1, 0.0));
  const ldots = Array.from(document.querySelectorAll('#fat .ldot'));
  E.onFrame((t) => { const t0 = T('cells'); ldots.forEach((d, i) => { const f = ((t - t0) * 0.7 + i / 4) % 1; const on = t > t0 && t < L(4) - 0.3;
      d.setAttribute('cy', (1060 - f * 100).toFixed(1)); d.setAttribute('cx', (LP.x + Math.sin(f * 6 + i) * 16).toFixed(1)); d.style.opacity = on ? Math.sin(f * Math.PI).toFixed(2) : 0; }); });

  /* ================= BRAIN  both signals land in the same spot ================= */
  const SPOT = { x: 548, y: 836 };
  E.scene('brain', svg(`<rect x="150" y="500" width="780" height="520" rx="56" fill="#fff"/>
     <g transform="translate(540,750)"><g id="brIn">
       <rect x="52" y="96" width="62" height="130" rx="28" fill="${C.coral}" transform="rotate(14 83 160)"/>
       <ellipse cx="176" cy="112" rx="78" ry="52" fill="#FFB09C"/><path d="M118,104 h116 M126,128 h100" stroke="${C.coral}" stroke-width="8" stroke-linecap="round"/>
       <path d="M-250,20 C-272,-90 -182,-192 -60,-190 C0,-232 132,-212 182,-150 C262,-120 282,-20 242,50 C232,122 150,152 80,130 C40,152 -20,152 -50,120 C-140,152 -240,100 -250,20 Z" fill="#FFC4B5"/>
       <g fill="none" stroke="${C.coral}" stroke-width="12" stroke-linecap="round"><path d="M-190,-20 C-150,-70 -100,-60 -86,-20 C-70,20 -110,40 -140,24"/><path d="M-60,-150 C-20,-120 -30,-70 10,-70 C50,-70 60,-110 100,-100"/>
         <path d="M150,-90 C120,-40 170,-10 210,-30"/><path d="M-30,10 C10,-20 60,0 60,40"/><path d="M-160,70 C-120,50 -80,70 -70,100"/></g></g></g>
     <path id="sigG" d="M210,1080 C210,960 330,930 ${SPOT.x - 6},${SPOT.y + 4}" fill="none" stroke="${C.hot}" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 22"/>
     <path id="sigL" d="M870,1080 C870,960 760,930 ${SPOT.x + 6},${SPOT.y + 4}" fill="none" stroke="${C.teal}" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 22"/>
     ${[0, 1, 2].map(() => `<circle class="sg" r="14" fill="${C.hot}"/>`).join('')}${[0, 1, 2].map(() => `<circle class="sl" r="14" fill="${C.teal}"/>`).join('')}
     <g id="spot" transform="translate(${SPOT.x},${SPOT.y})"><circle class="ring" r="30" fill="none" stroke="${C.ink}" stroke-width="7"/><circle class="core" r="20" fill="${C.ink}"/></g>
     <g id="hyLab"><path d="M${SPOT.x + 26},${SPOT.y + 14} L640,930" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>${lbl('hyPill', 700, 960, 'Hypothalamus', { bg: C.ink, size: 40 })}</g>
     <text id="brTiny" x="320" y="968" text-anchor="middle" class="lbl" font-size="36" fill="${C.teal}">a tiny control room</text>
  `), L(4, -0.1), L(5, -0.3), { in: 'zoomout', dIn: 0.45, out: 'fade', dOut: 0.25, origin: '540px 760px' });
  gsap.set(['#sigG', '#sigL', '#hyLab', '#brTiny'], { autoAlpha: 0 }); gsap.set('#spot', { scale: 0, transformOrigin: '50% 50%' });
  E.show(['#sigG', '#sigL'], T('signals', 1, 0.0));
  E.to('#spot', { scale: 1, duration: 0.4, ease: 'back.out(2.5)' }, T('same', 1, 0.0));
  E.to('#spot .ring', { scale: 2.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.9, repeat: 3, ease: 'power1.out' }, T('spot', 1, 0.0));
  E.show('#brTiny', T('tiny', 1, 0.0)); E.show('#hyLab', T('hypothalamus', 1, 0.0)); E.pop('#hyPill', T('hypothalamus', 1, 0.0));
  const sigG = document.getElementById('sigG'), sigL = document.getElementById('sigL'), lenG = sigG.getTotalLength(), lenL = sigL.getTotalLength();
  const sgs = Array.from(document.querySelectorAll('#brain .sg')), sls = Array.from(document.querySelectorAll('#brain .sl'));
  E.onFrame((t) => { const t0 = T('signals'); const on = t > t0 && t < L(5);
    [[sgs, sigG, lenG], [sls, sigL, lenL]].forEach(([arr, p, len]) => arr.forEach((d, i) => { const f = ((t - t0) * 0.75 + i / 3) % 1; const pt = p.getPointAtLength(f * len);
      d.setAttribute('cx', pt.x.toFixed(1)); d.setAttribute('cy', pt.y.toFixed(1)); d.style.opacity = on ? Math.min(1, Math.sin(f * Math.PI) * 2).toFixed(2) : 0; }));
    sigG.style.strokeDashoffset = (-t * 60).toFixed(0); sigL.style.strokeDashoffset = (-t * 60).toFixed(0); });

  /* ================= SEESAW  balanced -> tipped ================= */
  const PV = { x: 540, y: 1232 }, ARM = 330;                     // pivot and half-length of the beam
  const SS = { ang: 0 };
  E.scene('seesaw', svg(`<path d="M${PV.x},${PV.y + 6} L${PV.x + 78},${PV.y + 118} H${PV.x - 78} Z" fill="${C.ink}"/><rect x="${PV.x - 120}" y="${PV.y + 108}" width="240" height="22" rx="11" fill="${C.ink}"/>
     <g id="beam"><rect x="${PV.x - ARM - 70}" y="${PV.y - 13}" width="${2 * ARM + 140}" height="26" rx="13" fill="${C.ink}"/>
        <rect x="${PV.x - ARM - 70}" y="${PV.y - 13}" width="150" height="26" rx="13" fill="${C.hot}"/><rect x="${PV.x + ARM - 80}" y="${PV.y - 13}" width="150" height="26" rx="13" fill="${C.teal}"/></g>
     <circle cx="${PV.x}" cy="${PV.y}" r="20" fill="#fff"/><circle cx="${PV.x}" cy="${PV.y}" r="9" fill="${C.ink}"/>
  `), L(5, -0.15), L(10, -0.15), { in: 'up', dIn: 0.4, out: 'down', dOut: 0.25 });
  const beam = document.getElementById('beam');
  E.tl.to(SS, { ang: -3.5, duration: 0.16, ease: 'sine.inOut' }, T('tips', 1, 0.0)); E.tl.to(SS, { ang: 2.5, duration: 0.2, ease: 'sine.inOut' }, T('tips', 1, 0.16));
  E.tl.to(SS, { ang: 0, duration: 0.25, ease: 'sine.out' }, T('tips', 1, 0.36));
  E.tl.to(SS, { ang: -5, duration: 0.6, ease: 'power2.inOut' }, T('less', 1, 0.0)); E.tl.to(SS, { ang: -12, duration: 0.7, ease: 'back.out(1.6)' }, T('more', 1, 0.0));
  E.tl.to(SS, { ang: -6.5, duration: 0.45, ease: 'power2.out' }, T('still', 1, 0.0)); E.tl.to(SS, { ang: -12, duration: 0.5, ease: 'bounce.out' }, T("hadn't", 1, 0.25));

  /* ---- plate: eat when you need to, then stop ---- */
  E.scene('plate', svg(`<rect x="200" y="500" width="680" height="560" rx="56" fill="#fff" opacity=".85"/><g transform="translate(540,740)"><g id="plIn">${plate(true)}</g></g>
     ${lbl('plEat', 400, 990, 'eat', { bg: C.hot, size: 42, w: 170 })}${lbl('plStop', 680, 990, 'stop', { bg: C.teal, size: 42, w: 190 })}
     <g id="plOk" transform="translate(690,610)"><g class="in"><circle r="56" fill="${C.teal}"/><path d="M-24,2 L-6,22 L28,-18" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  `), L(5, 0.0), L(6, -0.12), { in: 'zoomout', dIn: 0.4, out: 'fade', dOut: 0.22, origin: '540px 760px' });
  gsap.set(['#plEat', '#plStop'], { autoAlpha: 0 }); gsap.set('#plOk .in', { scale: 0, transformOrigin: '50% 50%' });
  E.pop('#plEat', T('eat', 2, 0.0));
  ['.f1', '.f2', '.f3'].forEach((s, i) => E.to('#plIn ' + s, { scale: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'back.in(2)' }, T('eat', 2, 0.15) + i * 0.33));
  E.pop('#plStop', T('stop', 1, 0.0)); E.to('#plOk .in', { scale: 1, duration: 0.35, ease: 'back.out(2.6)' }, T('stop', 1, 0.0));

  /* ---- losing weight: what changes on each side ---- */
  E.scene('lose', svg(`
     <g id="lsHead"><rect x="290" y="496" width="500" height="104" rx="52" fill="${C.ink}"/><text x="540" y="565" text-anchor="middle" class="lbl" font-size="50" fill="#fff">Losing weight</text></g>
     <g id="lsScale" transform="translate(540,800)"><g class="in"><rect x="-150" y="-110" width="300" height="230" rx="52" fill="#fff"/><rect x="-96" y="-66" width="192" height="98" rx="24" fill="${C.blue}"/>
        <g transform="translate(0,-17)">${arrow(-1, C.hot)}</g><rect x="-70" y="66" width="140" height="18" rx="9" fill="${C.blue}"/></g></g>
     <g id="lsL"><rect x="590" y="650" width="440" height="330" rx="44" fill="#fff" opacity=".9"/><g transform="translate(770,790) scale(.5)"><g id="lsFat">${fatCells}</g></g>
        <g transform="translate(960,790)">${arrow(-1, C.teal)}</g><text x="810" y="946" text-anchor="middle" class="lbl" font-size="40" fill="${C.teal}">less leptin</text></g>
     <g id="lsG"><rect x="50" y="650" width="440" height="330" rx="44" fill="#fff" opacity=".9"/><g transform="translate(232,800) scale(.5)"><g id="lsStom">${stomach}</g></g>
        <g transform="translate(420,790)">${arrow(1, C.hot)}</g><text x="270" y="946" text-anchor="middle" class="lbl" font-size="40" fill="${C.hot2}">more ghrelin</text></g>
  `), T('losing', 1, -0.1), L(8, -0.15), { in: 'fade', dIn: 0.2, out: 'fade', dOut: 0.22 });
  gsap.set(['#lsL', '#lsG'], { autoAlpha: 0, y: 40 }); gsap.set(['#lsHead', '#lsScale .in'], { scale: 0, transformOrigin: '50% 50%' });
  E.to('#lsHead', { scale: 1, duration: 0.4, ease: 'back.out(2)' }, T('losing', 1, -0.05)); E.to('#lsScale .in', { scale: 1, duration: 0.4, ease: 'back.out(2)' }, T('weight', 1, 0.0));
  E.to('#lsScale .in', { scale: 0, duration: 0.2, ease: 'power2.in' }, L(7, 0.05));
  E.to('#lsL', { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, TL(7, 'fat', 2, -0.1));
  E.to('#lsFat .fc', { scale: 0.55, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.inOut', stagger: 0.04 }, T('less', 1, -0.1));
  E.to('#lsG', { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, TL(7, 'stomach', 1, -0.1));
  E.to('#lsStom', { scale: 1.22, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T('more', 1, -0.05));

  /* ---- calendar: a full year later ---- */
  const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  E.scene('cal', svg(`<g transform="translate(540,760)"><g id="calIn">
       <rect x="-230" y="-220" width="460" height="460" rx="52" fill="#fff"/><path d="M-230,-110 v-58 q0,-52 52,-52 h356 q52,0 52,52 v58 z" fill="${C.hot}"/>
       <rect x="-130" y="-256" width="26" height="84" rx="13" fill="${C.ink}"/><rect x="104" y="-256" width="26" height="84" rx="13" fill="${C.ink}"/>
       <g id="calPage"><text id="calMon" y="96" text-anchor="middle" class="lbl" font-size="150" font-weight="900" fill="${C.ink}">JAN</text></g>
       <g id="calYear"><text y="60" text-anchor="middle" class="lbl" font-size="150" font-weight="900" fill="${C.ink}">1 year</text><text y="150" text-anchor="middle" class="lbl" font-size="64" fill="${C.teal}">later</text></g></g></g>
     <text id="calSub" x="620" y="1076" text-anchor="middle" class="lbl" font-size="38" fill="${C.ink}">hormones still shifted</text>
  `), L(8, -0.05), L(9, -0.12), { in: 'zoomout', dIn: 0.4, out: 'left', dOut: 0.25, origin: '540px 760px' });
  gsap.set(['#calYear', '#calSub'], { autoAlpha: 0 });
  const tFlip0 = TL(8, 'a', 1, -0.1), tFlip1 = TL(8, 'year', 1, 0.2);
  E.tl.set('#calPage', { autoAlpha: 0 }, tFlip1); E.tl.set('#calYear', { autoAlpha: 1 }, tFlip1);
  E.tl.fromTo('#calIn', { scale: 1.12 }, { scale: 1, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2.5)', immediateRender: false }, tFlip1);
  E.show('#calSub', T('still', 1, 0.0));
  const calMon = document.getElementById('calMon'), calPage = document.getElementById('calPage');
  E.onFrame((t) => { if (t < L(8) - 0.3 || t > tFlip1) return; const f = E.clamp((t - tFlip0) / (tFlip1 - tFlip0)) * 12; const i = Math.min(11, Math.floor(f)); const fr = f - Math.floor(f);
    calMon.textContent = MON[i]; calPage.setAttribute('transform', `translate(0 ${(-(1 - Math.min(1, fr * 2.2)) * 26).toFixed(1)})`); calPage.style.opacity = (0.35 + 0.65 * Math.min(1, fr * 2.2)).toFixed(2); });
  const src = E.note('Source: ' + E.D.source, L(8, 0.1), L(9, 0.2), 60, 1394); src.style.fontSize = '26px'; src.style.fontWeight = 600;

  /* ---- not weakness: chemistry ---- */
  E.scene('will', svg(`
     <g id="wlTag"><rect x="290" y="640" width="500" height="150" rx="75" fill="#fff"/><text x="540" y="740" text-anchor="middle" class="lbl" font-size="74" fill="${C.ink}">willpower</text></g>
     <path id="wlStrike" d="M320,744 L760,690" stroke="${C.hot}" stroke-width="20" stroke-linecap="round" fill="none"/>
     <g id="flask" transform="translate(540,790)"><g class="in">
        <path d="M-40,-190 h80 v96 l112,186 q18,42 -28,42 h-248 q-46,0 -28,-42 l112,-186 z" fill="#fff"/>
        <path d="M-83,-22 h166 l69,114 q18,42 -28,42 h-248 q-46,0 -28,-42 z" fill="${C.sky}"/>
        <rect x="-58" y="-210" width="116" height="30" rx="15" fill="${C.ink}"/>
        ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<circle class="bub" r="${12 + (i % 3) * 5}" fill="${i % 2 ? C.hot : C.teal}"/>`).join('')}</g></g>
     ${lbl('wlChem', 670, 1016, 'hormones, not weakness', { bg: C.ink, size: 40 })}
  `), L(9, 0.0), L(10, -0.15), { in: 'up', dIn: 0.35, out: 'fade', dOut: 0.22 });
  gsap.set('#wlChem', { autoAlpha: 0 }); gsap.set('#flask .in', { scale: 0, transformOrigin: '50% 50%' });
  E.draw('#wlStrike', T("isn't", 1, 0.0), { duration: 0.3 });
  E.to('#wlTag', { x: '+=9', duration: 0.05, repeat: 5, yoyo: true, ease: 'none' }, T('weakness', 1, 0.0));
  E.to(['#wlTag', '#wlStrike'], { y: 240, rotation: -8, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'power2.in' }, TL(9, "It's", 1, -0.2));
  E.to('#flask .in', { scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, T('chemistry', 1, -0.12)); E.pop('#wlChem', T('chemistry', 1, 0.25));
  const bubs = Array.from(document.querySelectorAll('#flask .bub'));
  E.onFrame((t) => { const t0 = T('chemistry') - 0.1; if (t < t0 - 0.5 || t > L(10) + 0.2) return;
    bubs.forEach((b, i) => { const f = ((t - t0) * (0.45 + (i % 3) * 0.12) + E.rnd(i + 2)) % 1; const y = 90 - f * 330; const spread = y > -20 ? 70 - (y > 0 ? 0 : 0) : 22;
      b.setAttribute('cy', y.toFixed(1)); b.setAttribute('cx', ((E.rnd(i + 11) - 0.5) * 2 * (y > -30 ? 60 : 16) + Math.sin(f * 9 + i) * 6).toFixed(1));
      b.style.opacity = (t > t0 ? Math.min(1, Math.sin(f * Math.PI) * 2.2) : 0).toFixed(2); }); });

  /* ================= END CARD ================= */
  const VOL = { x: 760 };
  E.scene('end', svg(`<rect x="150" y="640" width="780" height="540" rx="56" fill="#fff" opacity=".9"/>
     <g id="enFollow"><rect x="380" y="512" width="320" height="100" rx="50" fill="${C.hot}"/><text x="540" y="579" text-anchor="middle" class="lbl" font-size="50" fill="#fff">+ Follow</text></g>
     <g id="enVol"><path d="M236,1094 h26 l34,-28 v88 l-34,-28 h-26 z" fill="${C.ink}"/>
        <rect x="330" y="1098" width="450" height="24" rx="12" fill="${C.blue}"/><rect id="enFill" x="330" y="1098" width="430" height="24" rx="12" fill="${C.hot}"/><circle id="enKnob" cx="760" cy="1110" r="32" fill="${C.ink}"/></g>
     <g id="enNext"><rect x="150" y="1220" width="780" height="100" rx="50" fill="${C.ink}"/><text x="540" y="1285" text-anchor="middle" class="lbl" font-size="42" fill="#fff">Next: what helps quiet ghrelin</text></g>
  `), L(10, -0.05), null, { in: 'zoomout', dIn: 0.4, origin: '540px 900px' });
  E.pop('#enFollow', L(10, 0.0)); E.to('#enFollow', { scale: 1.1, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, L(10, 0.45));
  E.rise('#enNext', T('next', 1, 0.0)); E.rise('#enVol', T('what', 2, -0.1));
  E.tl.to(VOL, { x: 376, duration: 0.85, ease: 'power2.inOut' }, T('quiet', 1, 0.0));
  const enKnob = document.getElementById('enKnob'), enFill = document.getElementById('enFill');
  E.onFrame(() => { enKnob.setAttribute('cx', VOL.x.toFixed(1)); enFill.setAttribute('width', Math.max(24, VOL.x - 330).toFixed(1)); });

  /* ================= CAST  the two mascots (always on top) ================= */
  const ghrelin = `<g class="bob">
     <path d="M-66,-80 L-96,-138 L-34,-100 Z" fill="${C.hot2}"/><path d="M66,-80 L96,-138 L34,-100 Z" fill="${C.hot2}"/>
     <path d="M-98,6 q-40,-8 -50,-50" fill="none" stroke="${C.hot}" stroke-width="24" stroke-linecap="round"/><path d="M98,6 q40,-8 50,-50" fill="none" stroke="${C.hot}" stroke-width="24" stroke-linecap="round"/>
     <g class="fork"><path d="M150,-44 V-128" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><path d="M136,-128 v-30 M150,-128 v-34 M164,-128 v-30 M136,-128 h28" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" fill="none"/></g>
     <ellipse cx="-42" cy="108" rx="28" ry="13" fill="${C.hot2}"/><ellipse cx="42" cy="108" rx="28" ry="13" fill="${C.hot2}"/>
     <path d="M0,-102 C72,-106 112,-52 108,14 C104,80 62,106 0,106 C-62,106 -104,80 -108,14 C-112,-52 -72,-106 0,-102 Z" fill="${C.hot}"/>
     <ellipse cx="0" cy="56" rx="62" ry="38" fill="${C.pink}" opacity=".7"/>
     <g class="hungry"><circle cx="-38" cy="-34" r="24" fill="#fff"/><circle cx="38" cy="-34" r="24" fill="#fff"/><circle class="pu" cx="-32" cy="-30" r="11" fill="${C.ink}"/><circle class="pu" cx="44" cy="-30" r="11" fill="${C.ink}"/>
        <path d="M-66,-70 L-16,-56 M66,-70 L16,-56" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
        <path d="M-46,6 Q0,-8 46,6 Q42,66 0,66 Q-42,66 -46,6 Z" fill="${C.ink}"/><rect x="-28" y="2" width="20" height="18" rx="5" fill="#fff"/><rect x="8" y="2" width="20" height="18" rx="5" fill="#fff"/><ellipse cx="0" cy="52" rx="22" ry="10" fill="${C.pink}"/></g>
     <g class="calm" style="display:none"><path d="M-56,-30 q18,14 36,0 M20,-30 q18,14 36,0" stroke="${C.ink}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-22,22 q22,16 44,0" stroke="${C.ink}" stroke-width="9" fill="none" stroke-linecap="round"/>
        <text x="96" y="-110" class="lbl" font-size="54" fill="${C.ink}">z</text><text x="134" y="-150" class="lbl" font-size="40" fill="${C.ink}">z</text></g></g>`;
  const leptin = `<g class="bob">
     <path d="M-94,22 q-34,16 -30,52" fill="none" stroke="${C.teal}" stroke-width="24" stroke-linecap="round"/><path d="M94,22 q34,16 30,52" fill="none" stroke="${C.teal}" stroke-width="24" stroke-linecap="round"/>
     <ellipse cx="-40" cy="108" rx="28" ry="13" fill="#3B7E91"/><ellipse cx="40" cy="108" rx="28" ry="13" fill="#3B7E91"/>
     <path d="M0,-112 C64,-112 102,-54 102,12 C102,76 60,106 0,106 C-60,106 -102,76 -102,12 C-102,-54 -64,-112 0,-112 Z" fill="${C.teal}"/>
     <ellipse cx="-44" cy="-56" rx="15" ry="26" fill="#fff" opacity=".28" transform="rotate(24 -44 -56)"/>
     <path d="M-58,-18 q17,-18 34,0 M24,-18 q17,-18 34,0" stroke="${C.ink}" stroke-width="9" fill="none" stroke-linecap="round"/>
     <ellipse cx="-62" cy="14" rx="17" ry="10" fill="${C.sky}"/><ellipse cx="62" cy="14" rx="17" ry="10" fill="${C.sky}"/>
     <path d="M-26,24 q26,24 52,0" stroke="${C.ink}" stroke-width="9" fill="none" stroke-linecap="round"/></g>`;
  const bubble = (id, x, y, w, h, text, col, size, tailX) => `<g id="${id}" transform="translate(${x},${y})"><g class="in"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff"/>
     <path d="M${tailX - 22},${h / 2 - 8} L${tailX},${h / 2 + 34} L${tailX + 26},${h / 2 - 8} Z" fill="#fff"/><text y="${size * 0.35}" text-anchor="middle" class="lbl" font-size="${size}" font-weight="900" fill="${col}">${text}</text></g></g>`;
  const cast = E.scene('cast', svg(`<g id="mLp">${leptin}</g><g id="mGh">${ghrelin}</g>
     ${bubble('bubG', 372, 664, 230, 116, 'EAT!', C.hot2, 68, -50)}${bubble('bubL', 716, 668, 330, 104, "we're good", C.teal, 50, 50)}`), 0, null, { in: 'fade', dIn: 0.01 });
  gsap.set(['#bubG .in', '#bubL .in'], { scale: 0, transformOrigin: '50% 100%' });
  const G = { x: GH.x, y: GH.y, s: 0, r: 0, a: 0, seat: 0 }, P = { x: LP.x, y: LP.y, s: 0, r: 0, a: 0, seat: 0 };
  const tl = E.tl;
  // ghrelin steps into its corner
  tl.set(G, { a: 1 }, T('ghrelin', 1, -0.1)); tl.to(G, { s: 1.22, duration: 0.5, ease: 'back.out(2)' }, T('ghrelin', 1, -0.08));
  E.to('#bubG .in', { scale: 1, duration: 0.35, ease: 'back.out(2.6)' }, T('eat', 1, -0.05));
  E.to('#bubG .in', { scale: 1.16, duration: 0.14, yoyo: true, repeat: 3 }, T('eat', 1, 0.3));
  tl.to(G, { s: 1.46, y: 792, duration: 0.85, ease: 'power1.inOut' }, T('rises', 1, 0.0)); E.to('#bubG .in', { scale: 0, duration: 0.2, ease: 'power2.in' }, T('drops', 1, -0.05));
  tl.to(G, { s: 1.0, y: 812, duration: 0.5, ease: 'power2.in' }, T('drops', 1, 0.0)); tl.to(G, { s: 1.12, y: 800, duration: 0.4 }, L(3, -0.1));
  // leptin steps into its corner
  tl.set(P, { a: 1 }, T('leptin', 1, -0.1)); tl.to(P, { s: 1.22, duration: 0.5, ease: 'back.out(2)' }, T('leptin', 1, -0.08));
  E.to('#bubL .in', { scale: 1, duration: 0.35, ease: 'back.out(2.6)' }, T("we're", 1, -0.05)); E.to('#bubL .in', { scale: 0, duration: 0.2, ease: 'power2.in' }, L(4, -0.35));
  // both move down and send signals up to the brain
  tl.to(G, { x: 196, y: 1162, s: 0.8, duration: 0.7, ease: 'power3.inOut' }, L(4, -0.3)); tl.to(P, { x: 884, y: 1162, s: 0.8, duration: 0.7, ease: 'power3.inOut' }, L(4, -0.3));
  // take their seats on the seesaw
  tl.to([G, P], { seat: 1, duration: 0.5, ease: 'power2.inOut' }, L(5, -0.15));
  tl.to(P, { s: 0.52, duration: 0.6, ease: 'power2.inOut' }, T('less', 1, 0.0)); tl.to(G, { s: 1.08, duration: 0.7, ease: 'back.out(2)' }, T('more', 1, 0.0));
  // end card: ghrelin takes the centre and calms down
  tl.set(G, { x: 540, y: 880 }, L(10, -0.2)); tl.set(P, { x: 884, y: 1500 }, L(10, -0.2));
  tl.to(G, { seat: 0, s: 1.3, duration: 0.6, ease: 'power3.inOut' }, L(10, -0.18)); tl.to(P, { seat: 0, a: 0, duration: 0.35, ease: 'power2.in' }, L(10, -0.18));
  tl.to(G, { s: 1.02, y: 900, duration: 0.85, ease: 'power2.inOut' }, T('quiet', 1, 0.0));
  const mGh = document.getElementById('mGh'), mLp = document.getElementById('mLp'), bobG = mGh.querySelector('.bob'), bobL = mLp.querySelector('.bob');
  const hungry = mGh.querySelector('.hungry'), calm = mGh.querySelector('.calm'), fork = mGh.querySelector('.fork'), tCalm = T('down', 1, -0.15);
  const seatPos = (side, s) => { const a = SS.ang * Math.PI / 180; const ex = PV.x + side * ARM * Math.cos(a), ey = PV.y + side * ARM * Math.sin(a); return { x: ex, y: ey - 13 - 118 * s }; };
  const place = (el, o, side) => { let x = o.x, y = o.y; if (o.seat > 0) { const sp = seatPos(side, o.s); x += (sp.x - x) * o.seat; y += (sp.y - y) * o.seat; }
    el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(o.r + SS.ang * 0.6 * o.seat).toFixed(2)}) scale(${Math.max(0.001, o.s).toFixed(3)})`); el.style.opacity = o.a; };
  E.onFrame((t) => {
    beam.setAttribute('transform', `rotate(${SS.ang.toFixed(2)} ${PV.x} ${PV.y})`);
    place(mGh, G, -1); place(mLp, P, 1);
    const isCalm = t >= tCalm; hungry.style.display = isCalm ? 'none' : ''; calm.style.display = isCalm ? '' : 'none'; fork.style.display = isCalm ? 'none' : '';
    const k = isCalm ? 0.25 : 1;
    bobG.setAttribute('transform', `translate(0 ${(Math.sin(t * 5.2) * 5 * k).toFixed(2)}) rotate(${(Math.sin(t * 8.6) * 2.6 * k).toFixed(2)})`);
    bobL.setAttribute('transform', `translate(0 ${(Math.sin(t * 2.1 + 1) * 5).toFixed(2)}) rotate(${(Math.sin(t * 1.3) * 2).toFixed(2)})`);
  });
})();
