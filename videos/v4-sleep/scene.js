/* Film 4 — "Your brain's night shift".  Format experiment: full-bleed NIGHT theme, no card; the brain as a city whose
   cells (lit windows by day, dark by night) shrink in deep sleep so a cleaning crew can wash the waste out.
   Captions: glow. Presenter: Dr. Paul, enters after the hook. */
(function () {
  const E = EHC, T = E.T, L = E.L, TL = E.TL;
  const C = { bg0: '#061E27', bg1: '#092E39', panel: '#0F3A48', mid: '#164657', night: '#2C6475', teal: '#489BB2', sky: '#8BCBDD', pale: '#EEF7FA',
    pink: '#FF91B8', hot: '#FF659C', cream: '#FDF7DA', gold: '#F0D46A', ink: '#092E39' };

  /* ---------- night sky ---------- */
  let stars = '';
  for (let i = 0; i < 70; i++) { const x = E.rnd(i) * 1080, y = E.rnd(i + 200) * 1920, r = 1.6 + E.rnd(i + 400) * 2.6;
    stars += `<circle class="st" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff"/>`; }
  const sky = `<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">
     <defs><mask id="moonm"><rect x="840" y="50" width="240" height="240" fill="#fff"/><circle cx="982" cy="134" r="52" fill="#000"/></mask>
       <radialGradient id="halo"><stop offset="0" stop-color="#8BCBDD" stop-opacity=".22"/><stop offset="1" stop-color="#8BCBDD" stop-opacity="0"/></radialGradient></defs>
     <circle cx="950" cy="156" r="170" fill="url(#halo)"/>${stars}
     <circle cx="950" cy="156" r="62" fill="${C.cream}" mask="url(#moonm)"/></svg>`;
  E.init({ theme: { bg: `linear-gradient(180deg,${C.bg0} 0%,${C.bg1} 55%,#0B3442 100%)`, bgHTML: sky, ink: '#FFFFFF', dim: 'rgba(255,255,255,.6)', accent: C.sky },
    logo: { variant: 'white', x: 56, y: 92, w: 190 }, captions: { style: 'glow', y: 262, size: 70, weight: 800, dimOpacity: 0.5 } });
  const starEls = Array.from(document.querySelectorAll('#bg .st'));
  E.onFrame((t) => { starEls.forEach((s, i) => { s.style.opacity = (0.3 + 0.3 * E.rnd(i + 9) + 0.3 * Math.sin(t * (0.8 + E.rnd(i) * 2.2) + i)).toFixed(2); }); });

  const svg = (inner) => `<svg viewBox="0 0 1080 1920" width="1080" height="1920">${inner}</svg>`;
  const lbl = (id, x, y, text, o) => { o = o || {}; const fs = o.size || 38; const w = o.w || (text.length * fs * 0.56 + 52); const h = fs + 30;
    return `<g id="${id}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${o.bg || C.sky}"/><text x="${x}" y="${y + fs * 0.35}" text-anchor="middle" class="lbl" font-size="${fs}" fill="${o.fg || C.ink}">${text}</text></g>`; };

  /* ---------- reusable drawings ---------- */
  const brain = (id) => `<g id="${id}"><rect x="52" y="120" width="64" height="104" rx="28" fill="#BFDDE7" transform="rotate(-14 84 172)"/>
     <g fill="${C.pale}">${[[-120, -50, 92], [-20, -95, 100], [100, -70, 96], [165, 10, 84], [-160, 45, 80], [-60, 60, 110], [70, 70, 108], [0, -10, 120]].map((c) => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('')}</g>
     <g fill="none" stroke="${C.sky}" stroke-width="13" stroke-linecap="round"><path d="M-14,-188 C-40,-150 -6,-120 -26,-84"/><path d="M-160,-96 q44,6 56,46"/><path d="M96,-150 q-34,34 4,66"/><path d="M196,-44 q-52,-4 -70,34"/><path d="M-214,30 q44,-22 72,10"/><path d="M-150,112 q20,-30 54,-22"/><path d="M150,104 q-10,-34 -48,-34"/></g>
     <g class="f-awake"><ellipse cx="-46" cy="14" rx="13" ry="17" fill="${C.ink}"/><ellipse cx="46" cy="14" rx="13" ry="17" fill="${C.ink}"/><path d="M-26,56 q26,24 52,0" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/></g>
     <g class="f-sleep"><path d="M-64,16 q18,14 36,0 M28,16 q18,14 36,0" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><ellipse cx="0" cy="62" rx="10" ry="8" fill="${C.ink}"/></g>
     <g class="f-tired"><ellipse cx="-46" cy="18" rx="13" ry="13" fill="${C.ink}"/><ellipse cx="46" cy="18" rx="13" ry="13" fill="${C.ink}"/><rect x="-66" y="0" width="40" height="16" fill="${C.pale}"/><rect x="26" y="0" width="40" height="16" fill="${C.pale}"/>
        <path d="M-64,4 h36 M28,4 h36" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><path d="M-66,40 q20,10 38,2 M28,42 q20,8 38,-2" stroke="${C.sky}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M-24,66 q12,-12 24,0 t24,0" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/></g></g>`;
  const bag = (id) => `<g id="${id}"><path d="M0,-34 C30,-34 40,-6 38,14 C36,36 20,42 0,42 C-20,42 -36,36 -38,14 C-40,-6 -30,-34 0,-34Z" fill="${C.pink}"/><path d="M-13,-32 l13,-20 l13,20 z" fill="${C.hot}"/><path d="M-16,4 q8,14 2,26" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5"/></g>`;
  const sun = `<circle r="20" fill="${C.gold}"/><g stroke="${C.gold}" stroke-width="7" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0,-30 v-10" transform="rotate(${a})"/>`).join('')}</g>`;
  const moon = (bg) => `<circle r="26" fill="${C.cream}"/><circle cx="14" cy="-10" r="23" fill="${bg}"/>`;
  const clock = (id) => `<g id="${id}"><circle cx="-54" cy="-74" r="30" fill="${C.sky}"/><circle cx="54" cy="-74" r="30" fill="${C.sky}"/><rect x="-8" y="-112" width="16" height="30" rx="8" fill="${C.pale}"/>
     <path d="M-50,70 l-22,34 M50,70 l22,34" stroke="${C.sky}" stroke-width="16" stroke-linecap="round"/><circle r="88" fill="${C.sky}"/><circle r="68" fill="${C.cream}"/>
     <path d="M0,0 v-44 M0,0 l30,18" stroke="${C.ink}" stroke-width="11" stroke-linecap="round"/><circle r="9" fill="${C.ink}"/></g>`;
  const spark = (x, y, s, cls) => `<path class="${cls}" transform="translate(${x},${y}) scale(${s})" d="M0,-30 C4,-8 8,-4 30,0 C8,4 4,8 0,30 C-4,8 -8,4 -30,0 C-8,-4 -4,-8 0,-30Z" fill="#fff"/>`;
  // a brain cell: lit window by day, dark and dozing by night
  const cell = (id, x, y, w, h, look) => { const cx = x + w / 2, cy = y + h / 2, lx = (look || 0) * 6;
    return `<g id="${id}" class="cellg"><g class="cin"><rect class="cb" x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) * 0.3}" fill="${C.cream}"/>
     <rect class="hi" x="${x + 26}" y="${y + 22}" width="${w * 0.34}" height="16" rx="8" fill="#fff" opacity=".7"/>
     <g class="awake"><ellipse cx="${cx - 44 + lx}" cy="${cy - 8}" rx="11" ry="15" fill="${C.ink}"/><ellipse cx="${cx + 44 + lx}" cy="${cy - 8}" rx="11" ry="15" fill="${C.ink}"/><path d="M${cx - 22 + lx},${cy + 34} q22,20 44,0" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/></g>
     <g class="asleep"><path d="M${cx - 60},${cy - 6} q16,13 32,0 M${cx + 28},${cy - 6} q16,13 32,0" fill="none" stroke="${C.sky}" stroke-width="8" stroke-linecap="round"/><ellipse cx="${cx}" cy="${cy + 36}" rx="9" ry="7" fill="${C.sky}"/></g></g></g>`; };

  /* ---------- presenter ---------- */
  const ch = E.Character(Object.assign({}, E.CAST.paul, { x: 540, scale: 1.1, enter: 3.5 }));
  ch.pose(L(1, 0.4), 'present').pose(T('waste', 1), 'aim').pose(T('beta-amyloid'), 'up').pose(L(2), 'aim').pose(T('so', 1, 0, 2), 'both').pose(L(3), 'point')
    .pose(T('shrink'), 'aimR').pose(T('sixty'), 'up').pose(L(4), 'present').pose(T('washes'), 'both').pose(L(5), 'aim').pose(T('twice'), 'two').pose(L(6), 'up')
    .pose(T('night', 1, 0, 6), 'present').pose(L(7), 'point').pose(T('crew', 1, 0, 7), 'both').pose(L(8), 'aim').pose(T('cleaning', 1, 0, 8), 'thumb').pose(L(9), 'point').pose(T('what', 1, 0, 9), 'thumbs');

  /* ================= S0  hook: the brain takes out the trash ================= */
  E.scene('s0', svg(`
     <g transform="translate(470,900) scale(1.42)">${brain('h_brain')}</g>
     <g id="h_bin" transform="translate(850,1420)"><path d="M-84,-100 h168 l-18,210 q-2,18 -20,18 h-92 q-18,0 -20,-18 z" fill="${C.teal}"/><path d="M-40,-60 l8,150 M0,-60 v150 M40,-60 l-8,150" stroke="#3B7E91" stroke-width="12" stroke-linecap="round"/>
        <g id="h_lid"><rect x="-100" y="-134" width="200" height="30" rx="15" fill="${C.sky}"/><rect x="-26" y="-154" width="52" height="24" rx="12" fill="${C.sky}"/></g></g>
     ${[0, 1, 2].map((i) => bag('h_bag' + i)).join('')}
     <g id="h_z" class="lbl" fill="${C.sky}"><text x="770" y="700" font-size="70">z</text><text x="830" y="630" font-size="96">z</text><text x="910" y="540" font-size="130">Z</text></g>
     ${lbl('h_lab', 300, 1420, 'night shift', { bg: C.sky, size: 48 })}
  `), 0, 3.38, { in: 'fade', dIn: 0.01, out: 'down', dOut: 0.22 });
  gsap.set('#h_brain .f-sleep, #h_brain .f-tired', { autoAlpha: 0 }); gsap.set('#h_z text', { autoAlpha: 0, y: 40 }); gsap.set('#h_lab', { autoAlpha: 0 });
  [T('takes'), T('out'), T('trash.')].forEach((t, i) => { gsap.set('#h_bag' + i, { x: 720, y: 930, scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' });
    E.tl.to('#h_bag' + i, { scale: 1.5, autoAlpha: 1, duration: 0.18, ease: 'back.out(2)' }, t - 0.1);
    E.tl.to('#h_bag' + i, { motionPath: { path: [{ x: 720, y: 930 }, { x: 860, y: 880 }, { x: 870, y: 1100 }, { x: 852, y: 1300 }], curviness: 1.4 }, rotation: 200 + i * 60, duration: 0.62, ease: 'power1.in' }, t + 0.04);
    E.tl.to('#h_bag' + i, { autoAlpha: 0, duration: 0.06 }, t + 0.62);
    E.tl.to('#h_lid', { rotation: -24, transformOrigin: '0% 100%', duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }, t + 0.46);
    E.tl.to('#h_bin', { scaleY: 0.93, transformOrigin: '50% 100%', duration: 0.1, yoyo: true, repeat: 1 }, t + 0.64); });
  E.tl.to('#h_brain .f-awake', { autoAlpha: 0, duration: 0.12 }, T('while', 1, -0.1)); E.tl.to('#h_brain .f-sleep', { autoAlpha: 1, duration: 0.12 }, T('while', 1, -0.1));
  E.tl.to('#h_z text', { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.16, ease: 'back.out(2)' }, T('you', 1, -0.1));
  E.tl.to('#h_lab', { autoAlpha: 1, duration: 0.3 }, T('sleep.', 1, -0.05));
  E.onFrame((t) => { if (t > 3.6) return; const b = document.getElementById('h_brain'); b.setAttribute('transform', `translate(0 ${(8 * Math.sin(t * 2.4)).toFixed(1)}) rotate(${(1.6 * Math.sin(t * 1.7)).toFixed(2)})`); });

  /* ================= CELLS  day -> deep sleep -> wash (one persistent set) ================= */
  const GX = 74, GY = 512, CW = 300, CH = 258, GAP = 16;
  const VX = [GX + CW + GAP / 2, GX + 2 * CW + GAP * 1.5], HY = [GY + CH + GAP / 2, GY + 2 * CH + GAP * 1.5];   // channel centre lines
  const GB = GY + 3 * CH + 2 * GAP, GR = GX + 3 * CW + 2 * GAP;
  let cells = ''; for (let i = 0; i < 9; i++) cells += cell('c' + i, GX + (i % 3) * (CW + GAP), GY + Math.floor(i / 3) * (CH + GAP), CW, CH, [1, -1, 0, -1, 1, 1, 0, 1, -1][i]);
  const dotPos = [];
  [560, 676, 862, 968, 1140, 1244].forEach((y, k) => { dotPos.push([VX[0] + (k % 2 ? 5 : -5), y, 'v']); dotPos.push([VX[1] + (k % 2 ? -5 : 5), y + 36, 'v']); });
  [150, 282, 470, 600, 812, 936].forEach((x, k) => { dotPos.push([x, HY[0] + (k % 2 ? 4 : -4), 'h']); dotPos.push([x + 44, HY[1] + (k % 2 ? -4 : 4), 'h']); });
  const dots = dotPos.map((d, i) => `<circle id="w${i}" class="waste" cx="${d[0]}" cy="${d[1]}" r="${13 + (i % 3) * 2}" fill="${i % 4 === 0 ? C.hot : C.pink}"/>`).join('');
  const chan = (cls, extra) => `<g class="${cls}" fill="none" stroke-linecap="round" ${extra}><path d="M${VX[0]},${GY - 10} V${GB + 60}"/><path d="M${VX[1]},${GY - 10} V${GB + 60}"/><path d="M${GX - 80},${HY[0]} H${GR + 80}"/><path d="M${GX - 80},${HY[1]} H${GR + 80}"/></g>`;
  E.scene('cells', svg(`
     ${chan('glowc', `stroke="${C.sky}" stroke-width="52" opacity=".22"`)}
     ${chan('stream', `stroke="${C.sky}" stroke-width="46" opacity=".85"`)}
     ${chan('dash', `stroke="#fff" stroke-width="9" stroke-dasharray="34 62" opacity=".8"`)}
     <g id="cellsG">${cells}</g><g id="dotsG">${dots}</g>
     ${[0, 1, 2, 3, 4].map((i) => spark([VX[0], VX[1], 230, 540, 860][i], [700, 1100, HY[0], HY[1], HY[0]][i], [1.3, 1.1, 1, 1.4, 1.1][i], 'spk')).join('')}
     <g id="daybadge" transform="translate(986,500)"><circle r="56" fill="${C.panel}" stroke="${C.sky}" stroke-width="5"/><g class="sunI">${sun}</g><g class="moonI">${moon(C.panel)}</g></g>
     ${lbl('cl_cells', 250, 500, 'brain cells', { bg: C.sky, size: 42 })}
     <g id="lens"><circle cx="540" cy="900" r="168" fill="${C.panel}" stroke="${C.pink}" stroke-width="8"/>
        <path d="M454,846 q28,-44 56,0 t56,0 t56,0 M468,912 q26,-40 52,0 t52,0 t42,0 M456,972 q28,-40 56,0 t56,0" fill="none" stroke="${C.pink}" stroke-width="24" stroke-linecap="round"/>
        <circle cx="630" cy="972" r="20" fill="${C.hot}"/></g>
     ${lbl('cl_ba', 540, 1118, 'beta-amyloid', { bg: C.pink, size: 50 })}
     <g id="arrows" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M${VX[0] - 24},640 h48 m-12,-12 l12,12 l-12,12 M${VX[0] - 24},640 l12,-12 m-12,12 l12,12"/><path d="M${VX[1] - 24},1180 h48 m-12,-12 l12,12 l-12,12 M${VX[1] - 24},1180 l12,-12 m-12,12 l12,12"/></g>
     <g id="gauge"><rect x="330" y="800" width="420" height="200" rx="46" fill="${C.bg0}" stroke="${C.sky}" stroke-width="6"/>
        <text x="540" y="906" text-anchor="middle" class="lbl" font-size="104" fill="${C.sky}">+<tspan id="gnum">0</tspan>%</text>
        <text x="540" y="966" text-anchor="middle" class="lbl" font-size="36" fill="#fff">space between cells</text></g>
  `), L(1, -0.2), L(2, -0.22), { in: 'up', dIn: 0.45, out: 'fade', dOut: 0.2 });
  gsap.set('#cells .asleep, #cells .stream, #cells .dash, #cells .glowc, #cells .spk, #cl_cells, #lens, #cl_ba, #arrows, #gauge, #daybadge .moonI', { autoAlpha: 0 });
  gsap.set('#cells .waste', { scale: 0, transformOrigin: '50% 50%' });
  gsap.set('#cells .spk', { scale: 0, transformOrigin: '50% 50%' });
  E.pop('#cl_cells', T('cells', 1, -0.05)); E.hide('#cl_cells', T('produce', 1, -0.1));
  // "busy": cells bounce (onFrame), then shed waste
  dotPos.forEach((d, i) => E.tl.to('#w' + i, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, T('produce', 1, 0.1) + ((i * 7) % dotPos.length) * 0.075));
  E.tl.fromTo('#lens', { scale: 0.1, autoAlpha: 0, transformOrigin: '50% 50%' }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.6)', immediateRender: false }, T('one', 1, 0.0));
  E.pop('#cl_ba', T('beta-amyloid', 1, -0.05));
  // --- back after the lymph interlude: deep sleep ---
  E.tl.set(['#lens', '#cl_ba'], { autoAlpha: 0 }, L(2, 0.2));
  E.tl.fromTo('#cells', { autoAlpha: 0, y: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, L(3, -0.2));
  const tS = T('deep', 1, -0.05);
  E.tl.to('#daybadge .sunI', { autoAlpha: 0, rotation: 90, scale: 0.3, transformOrigin: '50% 50%', duration: 0.3 }, tS);
  E.tl.fromTo('#daybadge .moonI', { autoAlpha: 0, scale: 0.3, rotation: -90, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, tS + 0.2);
  for (let i = 0; i < 9; i++) { const t = tS + 0.1 + ((i * 4) % 9) * 0.06;
    E.tl.to(`#c${i} .cb`, { fill: C.night, duration: 0.4 }, t); E.tl.to(`#c${i} .hi`, { autoAlpha: 0.12, duration: 0.4 }, t);
    E.tl.to(`#c${i} .awake`, { autoAlpha: 0, duration: 0.15 }, t); E.tl.to(`#c${i} .asleep`, { autoAlpha: 1, duration: 0.2 }, t + 0.1);
    E.tl.to('#c' + i, { scale: 0.8, transformOrigin: '50% 50%', duration: 0.95, ease: 'power2.inOut' }, T('shrink', 1, -0.15) + (i % 3) * 0.04); }
  E.tl.to('#cells .glowc', { autoAlpha: 1, duration: 0.5 }, T('space', 1, -0.1));
  E.tl.to('#arrows', { autoAlpha: 1, duration: 0.3 }, T('between', 1, 0));
  E.tl.fromTo('#gauge', { scale: 0.4, autoAlpha: 0, transformOrigin: '50% 50%' }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(1.8)', immediateRender: false }, T('opens', 1, 0.0));
  E.count('#gnum', T('around', 1, 0.05), 0, 60, 0.75);
  E.tl.to('#gauge', { scale: 1.08, transformOrigin: '50% 50%', duration: 0.16, yoyo: true, repeat: 1 }, T('percent.', 1, 0));
  // --- fluid rushes through and washes the waste away ---
  E.tl.to(['#gauge', '#arrows'], { autoAlpha: 0, scale: 0.8, transformOrigin: '50% 50%', duration: 0.25 }, L(4, -0.12));
  gsap.set('#cells .stream path', { drawSVG: '0%' });
  E.tl.set('#cells .stream', { autoAlpha: 1 }, T('fluid', 1, -0.05)); E.tl.to('#cells .stream path', { drawSVG: '100%', duration: 0.7, ease: 'power2.in', stagger: 0.08 }, T('fluid', 1, -0.05));
  E.tl.to('#cells .dash', { autoAlpha: 1, duration: 0.3 }, T('rushes', 1, 0.2));
  dotPos.forEach((d, i) => { const t = T('rushes', 1, 0.25) + ((i * 5) % dotPos.length) * 0.085;
    if (d[2] === 'v') E.tl.to('#w' + i, { attr: { cy: GB + 90 }, duration: 0.3 + (GB + 90 - d[1]) / 700, ease: 'power1.in' }, t);
    else E.tl.to('#w' + i, { attr: { cx: GR + 120 }, duration: 0.3 + (GR + 120 - d[0]) / 800, ease: 'power1.in' }, t);
    E.tl.to('#w' + i, { autoAlpha: 0, duration: 0.2 }, t + 0.3 + (d[2] === 'v' ? (GB + 90 - d[1]) / 700 : (GR + 120 - d[0]) / 800) - 0.2); });
  E.tl.to('#cells .spk', { autoAlpha: 1, scale: 1, duration: 0.32, ease: 'back.out(3)', stagger: 0.09 }, T('away.', 1, -0.1));
  E.tl.to('#cells .spk', { autoAlpha: 0, scale: 0.2, duration: 0.25, stagger: 0.09 }, T('away.', 1, 0.42));
  E.tl.to('#cells', { autoAlpha: 0, x: -200, duration: 0.3, ease: 'power2.in' }, L(5, -0.28));
  const cin = Array.from(document.querySelectorAll('#cells .cin')), dashEls = Array.from(document.querySelectorAll('#cells .dash path'));
  E.onFrame((t) => { if (t < 3.4 || t > 29) return;
    const busy = t < L(2) ? 1 : 0;
    cin.forEach((el, i) => { const y = busy ? -Math.abs(Math.sin(t * 5.2 + i * 1.3)) * 9 : Math.sin(t * 1.6 + i) * 2.5; el.setAttribute('transform', `translate(0 ${y.toFixed(1)})`); });
    dashEls.forEach((el, i) => { el.style.strokeDashoffset = (-t * 430 - i * 40).toFixed(0); }); });

  /* ================= S2  no lymph vessels in brain tissue ================= */
  const BXc = 310;
  E.scene('s2', svg(`
     <g id="bodyG"><g stroke="${C.mid}" stroke-width="64" stroke-linecap="round" fill="none"><path d="M${BXc - 92},790 L${BXc - 176},1010"/><path d="M${BXc + 92},790 L${BXc + 176},1010"/><path d="M${BXc - 50},1050 V1300"/><path d="M${BXc + 50},1050 V1300"/></g>
        <rect x="${BXc - 118}" y="736" width="236" height="350" rx="70" fill="${C.mid}"/><rect x="${BXc - 30}" y="690" width="60" height="70" fill="${C.mid}"/><circle cx="${BXc}" cy="626" r="98" fill="${C.mid}"/>
        <g transform="translate(${BXc},622) scale(.36)">${brain('s2_mini')}</g></g>
     <g id="lymph" fill="none" stroke="${C.sky}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M${BXc},752 V1060"/><path d="M${BXc},800 H${BXc - 80} L${BXc - 166},1000"/><path d="M${BXc},800 H${BXc + 80} L${BXc + 166},1000"/>
        <path d="M${BXc},1060 L${BXc - 50},1090 V1290"/><path d="M${BXc},1060 L${BXc + 50},1090 V1290"/>
        <path d="M${BXc},880 h-60 M${BXc},940 h62 M${BXc},1000 h-56 M${BXc - 120},894 l-30,-8 M${BXc + 120},894 l30,-8 M${BXc - 50},1180 h-24 M${BXc + 50},1180 h24 M${BXc},752 l-34,-22 M${BXc},752 l34,-22"/></g>
     <g id="nodes" fill="${C.sky}">${[[BXc, 752], [BXc - 80, 800], [BXc + 80, 800], [BXc, 880], [BXc, 940], [BXc, 1000], [BXc - 50, 1090], [BXc + 50, 1090], [BXc - 124, 900], [BXc + 124, 900]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="13"/>`).join('')}</g>
     ${lbl('s2_l1', BXc, 1232, 'lymph vessels', { bg: C.sky, size: 40 })}
     <circle id="s2_ring" cx="${BXc}" cy="626" r="124" fill="none" stroke="${C.pink}" stroke-width="8" stroke-dasharray="6 22" stroke-linecap="round"/>
     <path id="s2_link" d="M${BXc + 124},612 C520,560 540,640 610,650" fill="none" stroke="${C.pink}" stroke-width="7" stroke-linecap="round" stroke-dasharray="4 18"/>
     <g id="s2_panel"><rect x="600" y="500" width="430" height="560" rx="52" fill="${C.panel}"/>
        <g transform="translate(815,700) scale(.72)">${brain('s2_big')}</g>
        <g id="s2_no"><rect x="652" y="906" width="326" height="100" rx="50" fill="${C.pink}"/><text x="815" y="948" text-anchor="middle" class="lbl" font-size="34" fill="${C.ink}">no lymph vessels</text><text x="815" y="986" text-anchor="middle" class="lbl" font-size="30" fill="${C.ink}">in brain tissue</text></g>
        <g id="s2_own"><rect x="652" y="906" width="326" height="100" rx="50" fill="${C.sky}"/><text x="815" y="970" text-anchor="middle" class="lbl" font-size="40" fill="${C.ink}">its own system</text></g>
        <g id="s2_swirl" fill="none" stroke="${C.sky}" stroke-width="12" stroke-linecap="round"><path d="M815,512 a188,188 0 0 1 163,94"/><path d="M815,888 a188,188 0 0 1 -163,-94"/><path d="M627,700 a188,188 0 0 1 94,-163"/><path d="M1003,700 a188,188 0 0 1 -94,163"/></g></g>
  `), L(2, -0.05), L(3, -0.3), { in: 'left', dIn: 0.45, out: 'fade', dOut: 0.2 });
  gsap.set('#s2_mini .f-sleep, #s2_mini .f-tired, #s2_mini .f-awake, #s2_big .f-sleep, #s2_big .f-tired', { autoAlpha: 0 });
  gsap.set('#s2_ring, #s2_link, #s2_panel, #s2_own, #s2_swirl, #s2_l1', { autoAlpha: 0 }); gsap.set('#lymph path', { drawSVG: '0%' }); gsap.set('#nodes circle', { scale: 0, transformOrigin: '50% 50%' });
  E.tl.to('#s2_ring', { autoAlpha: 1, duration: 0.3 }, T("doesn't", 1, -0.05, 2));
  E.tl.to('#lymph path', { drawSVG: '100%', duration: 0.8, ease: 'power2.out', stagger: 0.07 }, T('lymph', 1, -0.1));
  E.tl.to('#nodes circle', { scale: 1, duration: 0.3, ease: 'back.out(3)', stagger: 0.05 }, T('vessels', 1, 0.0));
  E.pop('#s2_l1', T('rest', 1, 0.0));
  E.tl.to('#s2_link', { autoAlpha: 1, duration: 0.3 }, T('body', 1, 0.0));
  E.tl.fromTo('#s2_panel', { autoAlpha: 0, x: 120 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'back.out(1.3)', immediateRender: false }, T('body', 1, 0.05));
  E.tl.to('#s2_no', { autoAlpha: 0, duration: 0.2 }, T('runs', 1, 0.0)); E.tl.to('#s2_own', { autoAlpha: 1, duration: 0.25 }, T('different', 1, -0.1));
  E.tl.to('#s2_swirl', { autoAlpha: 1, duration: 0.3 }, T('runs', 1, 0.0));
  E.tl.to('#bodyG, #lymph, #nodes, #s2_l1, #s2_ring, #s2_link', { opacity: 0.35, duration: 0.4 }, T('runs', 1, 0.0));
  E.onFrame((t) => { if (t < L(2) - 0.3 || t > L(3)) return; document.getElementById('s2_ring').style.strokeDashoffset = (-t * 46).toFixed(0);
    document.getElementById('s2_swirl').setAttribute('transform', `rotate(${(t * 70).toFixed(1)} 815 700)`); });

  /* ================= S5  the mouse study ================= */
  const mouse = `<path d="M-60,6 C-110,10 -124,-30 -150,-18" fill="none" stroke="${C.pink}" stroke-width="9" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="68" ry="44" fill="${C.pale}"/><circle cx="60" cy="-8" r="34" fill="${C.pale}"/>
     <circle cx="44" cy="-42" r="22" fill="${C.pale}"/><circle cx="44" cy="-42" r="12" fill="${C.pink}"/><circle cx="78" cy="-40" r="18" fill="${C.pale}"/><circle cx="78" cy="-40" r="9" fill="${C.pink}"/>
     <circle cx="72" cy="-12" r="6" fill="${C.ink}"/><circle cx="94" cy="-2" r="8" fill="${C.pink}"/>`;
  const BW = 880, BX0 = 100;
  E.scene('s5', svg(`
     <g id="s5_head"><g transform="translate(340,584)">${mouse}</g><rect x="470" y="536" width="300" height="96" rx="48" fill="${C.sky}"/><text x="620" y="602" text-anchor="middle" class="lbl" font-size="52" fill="${C.ink}">in mice</text></g>
     <text id="s5_t" x="${BX0}" y="736" class="lbl" font-size="40" fill="#fff" opacity=".85">How fast the waste cleared</text>
     <g id="s5_a"><g transform="translate(${BX0 + 34},820)">${sun}</g><text x="${BX0 + 86}" y="836" class="lbl" font-size="46" fill="#fff">Awake</text>
        <rect x="${BX0}" y="866" width="${BW}" height="84" rx="42" fill="${C.panel}"/><rect id="s5_fa" x="${BX0}" y="866" width="${BW / 2}" height="84" rx="42" fill="${C.teal}"/></g>
     <g id="s5_b"><g transform="translate(${BX0 + 34},1050)">${moon(C.bg1)}</g><text x="${BX0 + 86}" y="1066" class="lbl" font-size="46" fill="#fff">Asleep</text>
        <rect x="${BX0}" y="1096" width="${BW}" height="84" rx="42" fill="${C.panel}"/><rect id="s5_fb" x="${BX0}" y="1096" width="${BW}" height="84" rx="42" fill="${C.sky}"/></g>
     <g id="s5_x"><rect x="560" y="992" width="430" height="88" rx="44" fill="${C.pink}"/><text x="775" y="1052" text-anchor="middle" class="lbl" font-size="46" fill="${C.ink}">about 2× faster</text></g>
  `), L(5, -0.05), L(6, -0.2), { in: 'right', dIn: 0.45, out: 'fade', dOut: 0.2 });
  gsap.set('#s5_head, #s5_t, #s5_a, #s5_b, #s5_x', { autoAlpha: 0 });
  const clipA = { w: 84 }, clipB = { w: 84 };
  const setBars = () => { document.getElementById('s5_fa').setAttribute('width', clipA.w.toFixed(1)); document.getElementById('s5_fb').setAttribute('width', clipB.w.toFixed(1)); }; setBars();
  E.tl.fromTo('#s5_head', { autoAlpha: 0, scale: 0.5, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.8)', immediateRender: false }, L(5, 0.12));
  E.to('#s5_head', { scale: 1.08, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, T('mice.', 1, -0.05));
  E.rise('#s5_t', T('watched', 1, 0.0)); E.rise('#s5_b', T('sleeping', 1, -0.1)); E.rise('#s5_a', T('sleeping', 1, 0.15));
  const tB = T('cleared', 1, -0.05), dB = 1.5;
  E.tl.to(clipA, { w: BW / 2, duration: dB, ease: 'none', onUpdate: setBars }, tB); E.tl.to(clipB, { w: BW, duration: dB, ease: 'none', onUpdate: setBars }, tB);
  E.tl.fromTo('#s5_x', { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2.2)', immediateRender: false }, T('twice', 1, -0.02));
  E.tl.to('#s5_a', { opacity: 0.55, duration: 0.3 }, T('twice', 1, 0.3)); E.tl.to('#s5_a', { opacity: 1, duration: 0.25 }, T('awake', 1, -0.05));
  E.note('Source: ' + E.D.source, L(5, 0.4), L(6, -0.25), 100, 1250, 'rgba(255,255,255,.7)').style.fontSize = '28px';

  /* ================= S6/S7  the glymphatic night crew — and the alarm ================= */
  const crewOne = (id) => `<g id="${id}"><g class="cw"><rect class="lg1" x="-20" y="-26" width="15" height="28" rx="7" fill="${C.pale}"/><rect class="lg2" x="5" y="-26" width="15" height="28" rx="7" fill="${C.pale}"/>
     <path d="M24,-58 L92,-2" stroke="${C.cream}" stroke-width="9" stroke-linecap="round"/><rect x="70" y="-14" width="50" height="22" rx="7" fill="${C.gold}" transform="rotate(8 95 -3)"/>
     <rect x="-42" y="-118" width="84" height="98" rx="40" fill="${C.sky}"/><path d="M-36,-102 q36,-46 72,0 z" fill="#fff"/><rect x="2" y="-108" width="52" height="12" rx="6" fill="#fff"/>
     <circle cx="8" cy="-76" r="6" fill="${C.ink}"/><circle cx="28" cy="-76" r="6" fill="${C.ink}"/><circle cx="26" cy="-52" r="10" fill="${C.pale}"/></g></g>`;
  const pile = (id, x) => `<g id="${id}" transform="translate(${x},1052)">${[[0, 0, 15], [24, -4, 13], [12, -22, 14], [40, 2, 11], [-16, 2, 11]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${i % 2 ? C.hot : C.pink}"/>`).join('')}</g>`;
  let rowT = '', rowB = ''; for (let i = 0; i < 3; i++) { rowT += cell('t' + i, 74 + i * 316, 664, 300, 190, 0); rowB += cell('u' + i, 74 + i * 316, 1114, 300, 190, 0); }
  E.scene('s6', svg(`
     <rect x="-20" y="880" width="1120" height="208" fill="${C.sky}" opacity=".22"/><rect x="-20" y="1056" width="1120" height="32" fill="${C.sky}" opacity=".3"/>
     <path id="s6_dash" d="M-40,1072 H1120" stroke="#fff" stroke-width="8" stroke-dasharray="34 62" stroke-linecap="round" opacity=".6"/>
     <g id="s6_cells">${rowT}${rowB}</g>
     ${[0, 1, 2].map((i) => pile('pl' + i, 0)).join('')}${[0, 1, 2].map((i) => crewOne('cr' + i)).join('')}
     <g id="s6_stray">${[[944, 1040, 14], [1000, 1054, 12], [968, 1010, 12], [900, 1056, 11], [1034, 1026, 13]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${i % 2 ? C.pink : C.hot}"/>`).join('')}</g>
     <g id="s6_title"><rect x="170" y="516" width="740" height="118" rx="59" fill="${C.sky}"/><text x="540" y="596" text-anchor="middle" class="lbl" font-size="62" fill="${C.ink}">glymphatic system</text></g>
     <g id="s6_alarm" transform="translate(540,588)"><g id="s6_alarmIn" transform="scale(.92)">${clock('s6_ck')}</g>
        <g id="s6_ring" fill="none" stroke="${C.pink}" stroke-width="10" stroke-linecap="round"><path d="M-150,-70 q-30,40 -10,90 M150,-70 q30,40 10,90 M-196,-92 q-44,60 -14,134 M196,-92 q44,60 14,134"/></g></g>
     ${lbl('s6_nf', 540, 960, 'not finished', { bg: C.pink, size: 54 })}
  `), L(6, -0.05), L(8, -0.22), { in: 'left', dIn: 0.45, out: 'fade', dOut: 0.2 });
  gsap.set('#s6_cells .awake, #s6_alarm, #s6_nf', { autoAlpha: 0 }); gsap.set('#s6_cells .cb', { fill: C.night }); gsap.set('#s6_cells .hi', { autoAlpha: 0.12 });
  gsap.set('#s6_title', { autoAlpha: 0 });
  E.tl.fromTo('#s6_title', { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.8)', immediateRender: false }, T('glymphatic', 1, -0.08));
  // crew walks in on "night cleaning crew"; position is a function of time
  const crewIn = T('think', 1, -0.05), crewStop = T('crew', 1, 0.0, 7), crewX0 = [-560, -330, -100], crewV = 150;
  const crewPos = (i, t) => { const tt = Math.min(t, crewStop); let x = crewX0[i] + (tt - crewIn) * crewV + 360 * E.ease.out(E.clamp((tt - crewIn) / 1.0));
    if (t > crewStop) x -= 1500 * Math.pow(E.clamp((t - crewStop) / 0.6), 2); return x; };
  const crewEls = [0, 1, 2].map((i) => document.getElementById('cr' + i)), pileEls = [0, 1, 2].map((i) => document.getElementById('pl' + i));
  E.onFrame((t) => { if (t < L(6) - 0.4 || t > L(8) + 0.2) return;
    document.getElementById('s6_dash').style.strokeDashoffset = (-t * 260).toFixed(0);
    crewEls.forEach((el, i) => { const x = crewPos(i, t), fleeing = t > crewStop, ph = Math.sin(t * (fleeing ? 26 : 11) + i * 2);
      el.setAttribute('transform', `translate(${x.toFixed(1)},${(1062 - Math.abs(ph) * 5).toFixed(1)}) scale(${fleeing ? -1 : 1},1)`);
      el.querySelector('.lg1').setAttribute('y', (-26 - Math.max(0, ph) * 8).toFixed(1)); el.querySelector('.lg2').setAttribute('y', (-26 - Math.max(0, -ph) * 8).toFixed(1));
      el.querySelector('.cw').setAttribute('transform', `rotate(${(ph * 3).toFixed(1)})`);
      pileEls[i].setAttribute('transform', `translate(${(crewPos(i, Math.min(t, crewStop)) + 126).toFixed(1)},1052)`); });
    if (t > L(7) - 0.1) { document.getElementById('s6_ck').setAttribute('transform', `rotate(${(t < T('and', 1, 0.2, 7) + 0.6 ? Math.sin(t * 58) * 9 : 0).toFixed(1)})`);
      const r = document.getElementById('s6_ring'); r.style.opacity = t < T('and', 1, 0.2, 7) + 0.6 ? (0.5 + 0.5 * Math.sin(t * 30)).toFixed(2) : 0; } });
  // alarm: the night is cut short
  E.tl.to('#s6_title', { autoAlpha: 0, scale: 0.7, transformOrigin: '50% 50%', duration: 0.2 }, L(7, -0.16));
  E.tl.fromTo('#s6_alarm', { autoAlpha: 0, y: 430 }, { autoAlpha: 1, y: 588, duration: 0.3, ease: 'back.out(2.2)', immediateRender: false }, L(7, -0.05));
  for (let i = 0; i < 3; i++) ['t', 'u'].forEach((p, k) => { const t = T('short,', 1, -0.1) + i * 0.05 + k * 0.04;
    E.tl.to(`#${p}${i} .cb`, { fill: C.cream, duration: 0.2 }, t); E.tl.to(`#${p}${i} .hi`, { autoAlpha: 0.7, duration: 0.2 }, t); E.tl.to(`#${p}${i} .asleep`, { autoAlpha: 0, duration: 0.1 }, t); E.tl.to(`#${p}${i} .awake`, { autoAlpha: 1, duration: 0.12 }, t + 0.06); });
  E.tl.fromTo('#s6_nf', { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2.2)', immediateRender: false }, T('finish.', 1, -0.05));
  E.tl.to('#s6_stray, #pl0, #pl1, #pl2', { opacity: 0.55, duration: 0.16, yoyo: true, repeat: 3 }, T('finish.', 1, 0.1));

  /* ================= S8  not switched off — cleaning up ================= */
  E.scene('s8', svg(`
     <g transform="translate(540,800) scale(1.3)">${brain('s8_brain')}</g>
     <g id="s8_sw" transform="translate(830,570)"><rect x="-130" y="-56" width="260" height="112" rx="56" fill="${C.panel}" stroke="${C.sky}" stroke-width="6"/><circle cx="-72" cy="0" r="40" fill="${C.pale}"/><text x="40" y="18" text-anchor="middle" class="lbl" font-size="50" fill="#fff">OFF</text>
        <g id="s8_x"><path d="M-150,-76 L150,76 M150,-76 L-150,76" stroke="${C.hot}" stroke-width="24" stroke-linecap="round"/></g></g>
     <g id="s8_sign"><path d="M540,1012 L420,1094 M540,1012 L660,1094" stroke="${C.cream}" stroke-width="8" stroke-linecap="round"/><circle cx="540" cy="1010" r="14" fill="${C.cream}"/>
        <rect x="330" y="1086" width="420" height="190" rx="34" fill="${C.cream}"/><text x="540" y="1164" text-anchor="middle" class="lbl" font-size="52" fill="${C.ink}">CLEANING</text><text x="540" y="1228" text-anchor="middle" class="lbl" font-size="46" fill="${C.teal}">in progress</text></g>
     ${[0, 1, 2, 3].map((i) => spark([230, 850, 180, 900][i], [660, 800, 960, 1010][i], [1.5, 1.2, 1.1, 1.4][i], 'spk8')).join('')}
     <g id="s8_z" class="lbl" fill="${C.sky}"><text x="250" y="640" font-size="74">z</text><text x="190" y="570" font-size="100">Z</text></g>
  `), L(8, -0.05), L(9, -0.2), { in: 'zoomout', dIn: 0.45, out: 'fade', dOut: 0.2 });
  gsap.set('#s8_brain .f-awake, #s8_brain .f-tired, #s8_sw, #s8_x, #s8_sign, #s8 .spk8', { autoAlpha: 0 }); gsap.set('#s8 .spk8', { scale: 0, transformOrigin: '50% 50%' });
  E.tl.fromTo('#s8_sw', { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.8)', immediateRender: false }, T('switching', 1, -0.1));
  E.tl.fromTo('#s8_x', { autoAlpha: 0, scale: 0.2, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(3)', immediateRender: false }, T('off.', 1, 0.0));
  E.tl.to('#s8_sw', { autoAlpha: 0, y: -60, duration: 0.3 }, T("it's", 2, -0.25));
  E.tl.fromTo('#s8_sign', { autoAlpha: 0, y: -200 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'bounce.out', immediateRender: false }, T('cleaning', 1, -0.1, 8));
  E.tl.to('#s8 .spk8', { autoAlpha: 1, scale: 1, duration: 0.32, ease: 'back.out(3)', stagger: 0.1 }, T('up.', 1, -0.05));
  E.onFrame((t) => { if (t < L(8) - 0.3 || t > L(9) + 0.2) return;
    document.getElementById('s8_brain').setAttribute('transform', `translate(0 ${(6 * Math.sin(t * 2.2)).toFixed(1)}) scale(${(1 + 0.015 * Math.sin(t * 2.2)).toFixed(3)})`);
    document.getElementById('s8_sign').setAttribute('transform-origin', '540 1010');
    document.querySelectorAll('#s8_z text').forEach((z, i) => { z.setAttribute('transform', `translate(${(6 * Math.sin(t * 2 + i)).toFixed(1)} ${(-8 * Math.sin(t * 1.6 + i * 2)).toFixed(1)})`); }); });

  /* ================= S9  next ================= */
  E.scene('s9', svg(`
     <g id="s9_follow"><rect x="370" y="520" width="340" height="104" rx="52" fill="${C.sky}"/><text x="540" y="590" text-anchor="middle" class="lbl" font-size="52" fill="${C.ink}">+ Follow</text></g>
     <g transform="translate(450,900) scale(1.12)">${brain('s9_brain')}</g>
     <g id="s9_dots">${[[330, 760, 20], [590, 730, 16], [660, 880, 22], [250, 930, 17], [480, 1060, 19], [390, 690, 14]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${i % 2 ? C.hot : C.pink}"/>`).join('')}</g>
     <g id="s9_ck" transform="translate(850,960)"><g transform="scale(.9)">${clock('s9_clock')}</g></g>
     <g id="s9_next"><rect x="150" y="1190" width="780" height="110" rx="55" fill="${C.pale}"/><text x="540" y="1262" text-anchor="middle" class="lbl" font-size="46" fill="${C.ink}">Next: what one bad night does</text></g>
  `), L(9, -0.05), null, { in: 'zoomout', dIn: 0.4 });
  gsap.set('#s9_brain .f-awake, #s9_brain .f-sleep', { autoAlpha: 0 }); gsap.set('#s9_dots circle', { scale: 0, transformOrigin: '50% 50%' }); gsap.set('#s9_ck', { autoAlpha: 0 });
  E.pop('#s9_follow', L(9, 0.0)); E.to('#s9_follow', { scale: 1.1, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, L(9, 0.45));
  E.rise('#s9_next', T('next', 1, 0.0));
  E.tl.to('#s9_dots circle', { scale: 1, duration: 0.3, ease: 'back.out(3)', stagger: 0.07 }, T('what', 1, -0.1, 9));
  E.tl.fromTo('#s9_ck', { autoAlpha: 0, x: 1150 }, { autoAlpha: 1, x: 850, duration: 0.5, ease: 'back.out(1.5)', immediateRender: false }, T('bad', 1, -0.15));
  E.onFrame((t) => { if (t < L(9) - 0.3) return; document.getElementById('s9_clock').setAttribute('transform', `rotate(${(t > T('bad') + 0.3 && t < T('bad') + 1.4 ? Math.sin(t * 58) * 8 : 0).toFixed(1)})`); });
})();
