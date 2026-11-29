/* Film 3 — "Coffee doesn't give you energy."  Format experiment: a METAPHOR story.
   Adenosine receptors are chairs in a brain-cell room; adenosine are sleepy little characters that sit down;
   caffeine is a wide-awake impostor of almost the same shape that takes the chairs first.
   Look: warm paper (cream -> soft pink), dotted grid, marker-underline captions, presenter bottom-left,
   a persistent "sleepiness" meter bottom-right. */
(function () {
  const E = EHC, T = E.T, L = E.L, Le = E.Le;
  const C = { ink: '#092E39', teal: '#489BB2', teal2: '#3B7E91', sky: '#8BCBDD', pale: '#EEF7FA', pink: '#FF91B8', hot: '#FF659C', blush: '#FBE4EC', cream: '#FDF7DA', gold: '#F0D46A', gold2: '#E2B93B', skin: '#FFD9C8', coral: '#FF9A80' };
  const deco = `<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(9,46,57,.09) 2.6px,transparent 3px);background-size:44px 44px"></div>
   <svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">
     <circle cx="980" cy="160" r="250" fill="#FFE9B8" opacity=".55"/><circle cx="60" cy="1180" r="300" fill="#FFD3E2" opacity=".5"/><circle cx="1010" cy="1760" r="260" fill="#FFF1C2" opacity=".6"/>
     </svg>`;
  E.init({ theme: { bg: 'linear-gradient(165deg,#FDF7DA 0%,#FCEEDC 48%,#FBE4EC 100%)', bgHTML: deco, ink: C.ink, dim: 'rgba(9,46,57,.6)', accent: C.hot },
    logo: { variant: 'color', x: 56, y: 92, w: 190 }, captions: { style: 'marker', y: 262, size: 70, weight: 800, dimOpacity: 0.55 } });
  const svg = (inner) => `<svg viewBox="0 0 1080 1920" width="1080" height="1920">${inner}</svg>`;
  const lbl = (id, x, y, text, o) => { o = o || {}; const sz = o.size || 38; const w = o.w || (text.length * sz * 0.56 + 48); const h = sz + 28;
    return `<g id="${id}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${o.bg || C.ink}"/><text x="${x}" y="${y + sz * 0.34}" text-anchor="middle" class="lbl" font-size="${sz}" fill="${o.fg || '#fff'}">${text}</text></g>`; };

  /* ---------- presenter: Nora, bottom-left ---------- */
  const ch = E.Character(Object.assign({}, E.CAST.nora, { x: 300, scale: 1.12 }));
  ch.pose(T("doesn't"), 'up').pose(L(1), 'present').pose(L(2), 'one').pose(L(3), 'aimR').pose(T('leave'), 'present').pose(T('adenosine', 1), 'point')
    .pose(L(4), 'aimR').pose(T('chairs', 1), 'both').pose(L(5), 'aimR').pose(T('sleepier'), 'present')
    .pose(L(6), 'up').pose(T('almost'), 'two').pose(T('slides'), 'aimR').pose(L(7), 'present').pose(T('nowhere'), 'both').pose(T('so', 2), 'point')
    .pose(L(8), 'aimR').pose(T('five'), 'up').pose(T('half', 1), 'present').pose(L(9), 'aimR').pose(T('half', 2), 'point')
    .pose(L(10), 'present').pose(T('sits', 2), 'both').pose(T("that's"), 'up').pose(L(11), 'point').pose(T('best'), 'thumb');

  /* ---------- little characters ---------- */
  const aden = (id) => `<g id="${id}" class="mol aden"><g class="bob">
     <circle cx="-30" cy="-58" r="24" fill="${C.sky}"/><circle cx="28" cy="-62" r="28" fill="${C.sky}"/>
     <rect x="-60" y="-58" width="120" height="122" rx="48" fill="${C.sky}"/><ellipse cx="0" cy="30" rx="34" ry="22" fill="#B9E2EE"/>
     <path d="M-36,-8 q11,10 22,0 M14,-8 q11,10 22,0" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>
     <ellipse cx="0" cy="16" rx="7" ry="5" fill="${C.ink}"/><rect x="-50" y="4" width="18" height="11" rx="5.5" fill="${C.pink}"/><rect x="32" y="4" width="18" height="11" rx="5.5" fill="${C.pink}"/>
     <text class="zz lbl" x="46" y="-84" font-size="46" fill="${C.teal}" opacity="0">z</text>
     <text class="qq lbl" x="0" y="-102" text-anchor="middle" font-size="60" fill="${C.hot}">?</text></g></g>`;
  const caff = (id) => `<g id="${id}" class="mol caff"><g class="bob">
     <circle cx="-36" cy="-54" r="21" fill="${C.ink}"/><circle cx="0" cy="-68" r="21" fill="${C.ink}"/><circle cx="36" cy="-54" r="21" fill="${C.ink}"/>
     <rect x="-60" y="-58" width="120" height="122" rx="48" fill="${C.ink}"/>
     <circle cx="-23" cy="-8" r="18" fill="#fff"/><circle cx="23" cy="-8" r="18" fill="#fff"/><circle cx="-19" cy="-6" r="8.5" fill="${C.ink}"/><circle cx="27" cy="-6" r="8.5" fill="${C.ink}"/>
     <path d="M-42,-36 l28,5 M42,-36 l-28,5" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>
     <path d="M-22,24 h44 q0,22 -22,22 q-22,0 -22,-22 z" fill="#fff"/></g></g>`;
  const mug = (level, id) => `<g ${id ? `id="${id}"` : ''}><path d="M96,-40 a52,52 0 0 1 0,104" fill="none" stroke="${C.teal}" stroke-width="26" stroke-linecap="round"/>
     <path d="M-100,-90 h200 v130 q0,56 -56,56 h-88 q-56,0 -56,-56 z" fill="#fff"/>
     <clipPath id="mc${id}"><path d="M-84,-74 h168 v112 q0,42 -42,42 h-84 q-42,0 -42,-42 z"/></clipPath>
     <rect class="cof" clip-path="url(#mc${id})" x="-90" y="${80 - 154 * level}" width="180" height="${154 * level + 10}" fill="${C.ink}"/>
     <path d="M-100,-90 h200 v130 q0,56 -56,56 h-88 q-56,0 -56,-56 z" fill="none" stroke="${C.teal}" stroke-width="12" stroke-linejoin="round"/></g>`;

  /* ================= S0  hook: energy? no — a mask ================= */
  E.scene('s0', svg(`
     <g id="h_cup"><g id="h_cupin">
       <g id="h_steam" fill="none" stroke="${C.sky}" stroke-width="16" stroke-linecap="round"><path d="M470,640 q-30,-40 0,-80 t0,-80"/><path d="M560,660 q-30,-40 0,-80 t0,-80"/><path d="M650,640 q-30,-40 0,-80 t0,-80"/></g>
       <rect x="290" y="1090" width="540" height="42" rx="21" fill="${C.teal2}"/>
       <path d="M740,800 a84,84 0 0 1 0,190" fill="none" stroke="${C.teal}" stroke-width="44" stroke-linecap="round"/>
       <path d="M360,720 h400 v250 q0,120 -120,120 h-160 q-120,0 -120,-120 z" fill="${C.teal}"/>
       <ellipse cx="560" cy="722" rx="200" ry="34" fill="${C.ink}"/><ellipse cx="560" cy="722" rx="200" ry="34" fill="none" stroke="#5DB1C8" stroke-width="12"/>
       <rect x="400" y="790" width="26" height="180" rx="13" fill="#fff" opacity=".28"/></g></g>
     <g id="h_bat"><g id="h_batin"><rect x="452" y="842" width="196" height="118" rx="26" fill="#fff"/><rect x="648" y="878" width="20" height="46" rx="8" fill="#fff"/>
       <rect x="468" y="858" width="164" height="86" rx="16" fill="${C.gold}"/><polygon points="566,862 520,908 548,908 536,942 584,894 556,894" fill="${C.ink}"/>
       <text x="550" y="1022" text-anchor="middle" class="lbl" font-size="50" fill="#fff">energy</text></g>
       <g id="h_x"><path d="M470,820 L640,1000 M640,820 L470,1000" stroke="${C.hot}" stroke-width="34" stroke-linecap="round"/></g></g>
     <g transform="translate(16,90) scale(0.9)"><g id="h_face"><circle cx="760" cy="900" r="170" fill="${C.skin}"/>
       <path d="M640,790 q40,-70 120,-64 q90,6 120,74 q-60,-34 -120,-30 q-70,4 -120,20 z" fill="${C.ink}"/>
       <path d="M676,882 h64 M780,882 h64" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M680,884 a28,24 0 0 0 56,0 z M784,884 a28,24 0 0 0 56,0 z" fill="${C.ink}"/>
       <path d="M678,930 q30,14 60,0 M782,930 q30,14 60,0" stroke="${C.coral}" stroke-width="8" fill="none" stroke-linecap="round"/>
       <path d="M724,996 q36,-20 72,0" stroke="${C.ink}" stroke-width="10" fill="none" stroke-linecap="round"/>
       <text class="lbl" x="930" y="760" font-size="64" fill="${C.teal}" id="h_z1">z</text><text class="lbl" x="976" y="700" font-size="46" fill="${C.sky}" id="h_z2">z</text></g>
     <g id="h_mask"><rect x="742" y="1040" width="24" height="230" rx="12" fill="${C.teal2}" transform="rotate(8 754 1040)"/>
       <ellipse cx="760" cy="900" rx="196" ry="184" fill="#fff"/><ellipse cx="760" cy="900" rx="196" ry="184" fill="none" stroke="${C.teal}" stroke-width="14"/>
       <path d="M672,866 q30,-36 60,0 M788,866 q30,-36 60,0" stroke="${C.ink}" stroke-width="13" fill="none" stroke-linecap="round"/>
       <path d="M676,940 h168 q0,84 -84,84 q-84,0 -84,-84 z" fill="${C.hot}"/><rect x="640" y="900" width="44" height="26" rx="13" fill="${C.pink}"/><rect x="836" y="900" width="44" height="26" rx="13" fill="${C.pink}"/></g></g>
     ${lbl('h_tired', 610, 1160, 'actually tired', { bg: C.ink, size: 46 })}
  `), 0, L(2, -0.12), { in: 'fade', dIn: 0.01, out: 'left', dOut: 0.3 });
  gsap.set('#h_x', { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' });
  gsap.set(['#h_face', '#h_tired'], { autoAlpha: 0 }); gsap.set('#h_mask', { autoAlpha: 0, x: -520, rotation: -30, transformOrigin: '50% 50%' });
  E.tl.from('#h_bat', { scale: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, 0.12);
  E.to('#h_x', { scale: 1, autoAlpha: 1, duration: 0.24, ease: 'back.out(3)' }, T('energy', 1, -0.08));
  E.to('#h_batin', { opacity: 0.35, duration: 0.2 }, T('energy', 1, 0.05));
  E.to('#h_cupin', { x: '+=12', duration: 0.05, repeat: 5, yoyo: true, ease: 'none' }, T('energy', 1, -0.04));
  // "It just hides how tired you are": cup steps aside, the tired face appears, the mask covers it
  E.to('#h_bat', { autoAlpha: 0, y: 160, rotation: 14, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.in' }, L(1, -0.3));
  E.to('#h_cup', { x: -290, y: 20, scale: 0.66, transformOrigin: '50% 60%', duration: 0.5, ease: 'power3.inOut' }, L(1, -0.25));
  E.tl.fromTo('#h_face', { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, L(1, -0.05));
  E.to('#h_mask', { autoAlpha: 1, x: 0, rotation: 0, duration: 0.5, ease: 'back.out(1.3)' }, T('hides', 1, -0.12));
  E.to('#h_mask', { x: 190, y: -70, rotation: 22, duration: 0.45, ease: 'power3.out' }, T('tired', 1, -0.1));
  E.pop('#h_tired', T('tired', 1, 0.0));
  E.onFrame((t) => { if (t > L(2)) return; const s = document.getElementById('h_steam'); s.setAttribute('transform', `translate(${(Math.sin(t * 3) * 6).toFixed(1)} ${(-((t * 26) % 20)).toFixed(1)})`); s.setAttribute('opacity', (0.55 + 0.3 * Math.sin(t * 4)).toFixed(2));
    document.getElementById('h_z1').setAttribute('y', (760 - ((t * 40) % 50)).toFixed(0)); document.getElementById('h_z2').setAttribute('y', (700 - ((t * 40 + 20) % 50)).toFixed(0)); });

  /* ================= S1  "Here's the trick": into the brain ================= */
  E.scene('s1', svg(`<g id="b_brain">
       <path d="M540,620 C440,560 300,610 290,730 C210,770 200,900 280,950 C260,1050 360,1120 450,1090 C490,1140 590,1140 630,1090 C720,1120 820,1050 800,950 C880,900 870,770 790,730 C780,610 640,560 540,620 Z" fill="${C.pink}"/>
       <g fill="none" stroke="#FFC4D9" stroke-width="16" stroke-linecap="round"><path d="M540,640 V1090"/><path d="M360,760 q60,-50 120,0 M330,900 q70,40 140,-10 M400,1010 q50,-40 90,0"/><path d="M720,760 q-60,-50 -120,0 M750,900 q-70,40 -140,-10 M680,1010 q-50,-40 -90,0"/></g>
       <path d="M500,1110 q10,90 70,150" stroke="${C.hot}" stroke-width="44" fill="none" stroke-linecap="round"/></g>
     <g id="b_ring"><circle cx="420" cy="860" r="74" fill="none" stroke="${C.ink}" stroke-width="12"/><path d="M472,914 l70,74" stroke="${C.ink}" stroke-width="20" stroke-linecap="round"/></g>
     ${lbl('b_lab', 540, 560, 'inside your brain', { bg: C.ink, size: 44 })}
  `), L(2, -0.05), L(3, 0.2), { in: 'right', dIn: 0.35, out: 'zoomin', dOut: 0.4, origin: '420px 860px' });
  E.pop('#b_lab', T('trick', 1, -0.05)); E.pop('#b_ring', T('trick', 1, 0.15));
  E.to('#b_brain', { scale: 1.04, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, T('trick', 1, 0));

  /* ================= S2  all day the cell burns fuel and leaves adenosine behind ================= */
  let dend = ''; [[-150, -120, -330, -260, -420, -230], [150, -120, 320, -270, 430, -250], [-180, 60, -380, 120, -450, 240], [180, 60, 380, 110, 460, 230], [-60, 180, -120, 330, -60, 420], [70, 180, 150, 320, 110, 420]]
    .forEach((p) => { dend += `<path d="M0,0 Q${p[0]},${p[1]} ${p[2]},${p[3]}" stroke="${C.pink}" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M${p[2]},${p[3]} L${p[4]},${p[5]}" stroke="${C.pink}" stroke-width="30" fill="none" stroke-linecap="round"/>`; });
  E.scene('s2', svg(`
     <path id="d_arc" d="M150,700 Q540,380 930,700" fill="none" stroke="${C.gold2}" stroke-width="7" stroke-dasharray="4 22" stroke-linecap="round" opacity=".8"/>
     <g id="d_sun"><circle r="52" fill="${C.gold}"/><g stroke="${C.gold}" stroke-width="12" stroke-linecap="round">${Array.from({ length: 8 }, (_, k) => `<path d="M0,-72 v-22" transform="rotate(${k * 45})"/>`).join('')}</g></g>
     
     <g id="d_cell" transform="translate(470,1010)">${dend}<circle r="210" fill="${C.pink}"/><circle r="168" fill="#FFB3CE"/><circle cx="-60" cy="-56" r="54" fill="${C.hot}" opacity=".55"/>
       <g id="d_fire" transform="translate(30,40)"><path d="M0,-96 C44,-48 68,-10 68,28 A68,68 0 0 1 -68,28 C-68,-8 -42,-22 -30,-62 C-14,-42 -6,-68 0,-96 Z" fill="${C.gold}"/><path d="M0,-24 C20,0 32,16 32,38 A32,32 0 0 1 -32,38 C-32,16 -16,6 0,-24 Z" fill="#fff"/></g></g>
     <g id="d_fuel">${Array.from({ length: 7 }, (_, i) => `<circle class="fu" r="15" fill="${C.gold2}"/>`).join('')}</g>
     ${lbl('d_m', 130, 600, 'morning', { bg: '#fff', fg: C.teal2, size: 34 })}${lbl('d_e', 950, 600, 'evening', { bg: '#fff', fg: C.teal2, size: 34 })}${lbl('d_l1', 250, 1262, 'brain cell', { bg: C.hot, size: 40 })}${lbl('d_l2', 196, 884, 'fuel', { bg: C.gold2, fg: C.ink, size: 40 })}
     ${['d_a0', 'd_a1', 'd_a2', 'd_a3'].map(aden).join('')}
     ${lbl('d_l3', 800, 1262, 'adenosine', { bg: C.teal, size: 50 })}
  `), L(3, 0.0), L(4, -0.1), { in: 'zoom', dIn: 0.45, out: 'left', dOut: 0.3 });
  gsap.set(['#d_l1', '#d_l2', '#d_l3'], { autoAlpha: 0 }); gsap.set('#s2 .qq', { autoAlpha: 0 });
  ['#d_a0', '#d_a1', '#d_a2', '#d_a3'].forEach((s) => gsap.set(s, { x: 560, y: 1010, scale: 0.2, autoAlpha: 0, transformOrigin: '50% 50%' }));
  gsap.set('#d_sun', { x: 150, y: 700 });
  E.to('#d_sun', { motionPath: { path: '#d_arc', align: '#d_arc', alignOrigin: [0.5, 0.5] }, duration: Le(3) - L(3) - 0.3, ease: 'none' }, L(3, 0.05));
  E.pop('#d_l1', T('brain', 1, 0)); E.pop('#d_l2', T('fuel', 1, -0.1)); E.hide(['#d_l1', '#d_l2'], T('leave', 1, 0.1));
  E.to('#d_fire', { scale: 1.25, transformOrigin: '50% 80%', duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T('burn', 1, -0.05));
  const outP = [[760, 880, 0.62], [900, 1010, 0.62], [770, 1130, 0.62], [800, 1010, 1.25]];
  ['#d_a0', '#d_a1', '#d_a2'].forEach((s, i) => E.to(s, { x: outP[i][0], y: outP[i][1], scale: outP[i][2], autoAlpha: 1, duration: 0.55, ease: 'back.out(1.5)' }, T('leave', 1, 0.0) + i * 0.3));
  E.to(['#d_a0', '#d_a1', '#d_a2'], { autoAlpha: 0.0, scale: 0.4, duration: 0.3 }, T('called', 1, 0.1));
  E.to('#d_a3', { x: 800, y: 1010, scale: 1.7, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.6)' }, T('adenosine', 1, -0.2));
  E.pop('#d_l3', T('adenosine', 1, 0.05));
  const fu = Array.from(document.querySelectorAll('#d_fuel .fu'));
  E.onFrame((t) => { if (t < L(3) - 0.5 || t > L(4) + 0.3) return;
    const on = E.clamp((t - T('burn', 1, -0.5)) / 0.3) * E.clamp((T('called') - t) / 0.4);
    fu.forEach((el, i) => { const p = ((t * 0.55 + i / 7) % 1); el.setAttribute('cx', (60 + p * 380).toFixed(1)); el.setAttribute('cy', (940 + Math.sin(p * 3.14) * -20 + p * 70).toFixed(1)); el.setAttribute('opacity', (on * Math.sin(p * 3.14)).toFixed(2)); });
    const f = document.getElementById('d_fire'); });

  /* ================= ROOM  receptors = chairs ================= */
  const CX = [170, 355, 540, 725, 910], SEAT = 1058;
  const chair = (i) => { const x = CX[i]; return `<g id="chair${i}" class="chair"><rect x="${x - 64}" y="960" width="128" height="170" rx="28" fill="${C.teal}"/><rect x="${x - 40}" y="984" width="80" height="14" rx="7" fill="#fff" opacity=".3"/>
     <rect x="${x - 62}" y="1140" width="20" height="92" rx="9" fill="${C.teal2}"/><rect x="${x + 42}" y="1140" width="20" height="92" rx="9" fill="${C.teal2}"/><rect x="${x - 76}" y="1118" width="152" height="30" rx="15" fill="${C.teal2}"/></g>`; };
  const A = ['a0', 'a1', 'a2', 'a3', 'a4'], K = ['c0', 'c1', 'c2', 'c3', 'c4'], B = ['b0', 'b1', 'b2', 'b3', 'b4'];
  const room = E.scene('room', svg(`
     <rect x="50" y="500" width="980" height="830" rx="46" fill="#fff" opacity=".86"/>
     <path d="M50,1232 h980 v52 q0,46 -46,46 h-888 q-46,0 -46,-46 z" fill="#F8D9E5"/>
     <g opacity=".5" fill="none" stroke="${C.blush}" stroke-width="12" stroke-linecap="round"><path d="M120,640 q80,-60 150,0 t150,0 M660,620 q80,-60 150,0 t150,0 M380,820 q80,-60 150,0 t150,0"/></g>
     ${[0, 1, 2, 3, 4].map(chair).join('')}
     ${A.map(aden).join('')}${B.map(aden).join('')}${K.map(caff).join('')}
     <rect id="r_dim" x="50" y="500" width="980" height="830" rx="46" fill="${C.ink}"/>
     ${aden('aBig')}<text id="r_eq" x="540" y="770" text-anchor="middle" class="lbl" font-size="130" fill="${C.hot}">≈</text>
     ${lbl('r_tag', 262, 560, 'inside a brain cell', { bg: C.pale, fg: C.teal2, size: 34 })}
     ${lbl('r_l1', 540, 890, 'receptors', { bg: C.ink, size: 46 })}${lbl('r_l2', 540, 890, 'receptors = chairs', { bg: C.hot, size: 46 })}
     <g id="r_morn"><rect x="640" y="524" width="356" height="76" rx="38" fill="${C.gold}"/><circle cx="686" cy="562" r="20" fill="#fff"/><text x="838" y="576" text-anchor="middle" class="lbl" font-size="38" fill="${C.ink}">next morning</text></g>
     ${lbl('r_l3', 540, 900, 'caffeine', { bg: C.ink, size: 50 })}${lbl('r_l4', 540, 900, 'almost the same shape', { bg: C.hot, size: 46 })}
     ${lbl('r_l5', 540, 890, 'nowhere to sit', { bg: C.ink, size: 46 })}
     ${lbl('r_l6', 540, 760, 'the crash', { bg: C.hot, size: 84 })}
  `), L(4, 0.0), L(8, -0.05), { in: 'right', dIn: 0.4, out: 'fade', dOut: 0.25 });
  E.tl.to(room, { autoAlpha: 1, duration: 0.3 }, L(10, -0.1)); E.tl.to(room, { autoAlpha: 0, x: -260, duration: 0.3, ease: 'power2.in' }, L(11, -0.12));
  ['#r_l1', '#r_l2', '#r_morn', '#r_l3', '#r_l4', '#r_l5', '#r_l6', '#r_eq', '#aBig', '#r_dim'].forEach((s) => gsap.set(s, { autoAlpha: 0 }));
  gsap.set('#room .qq', { autoAlpha: 0 });
  A.forEach((id, i) => gsap.set('#' + id, { x: -140, y: 620 + (i % 2) * 70 }));
  B.forEach((id, i) => gsap.set('#' + id, { x: -160 - i * 40, y: 640 + (i % 2) * 60 }));
  K.forEach((id) => gsap.set('#' + id, { x: 1240, y: 700 }));
  const sit = (id, i, t) => { E.to('#' + id, { x: CX[i], y: SEAT, duration: 0.44, ease: 'bounce.out' }, t); E.to('#chair' + i, { scaleY: 0.95, transformOrigin: '50% 100%', duration: 0.08, yoyo: true, repeat: 1 }, t + 0.16); };
  const drift = (id, t, pts, d) => E.to('#' + id, { motionPath: { path: pts, curviness: 1.3 }, duration: d, ease: 'sine.inOut' }, t);
  /* sleepiness meter (driven by M.v) */
  const M = { v: 0.04 };
  const meter = E.scene('meter', svg(`
     <rect x="690" y="1440" width="340" height="400" rx="42" fill="#fff" opacity=".92"/>
     <text x="860" y="1502" text-anchor="middle" class="lbl" font-size="36" fill="${C.teal}">Sleepiness</text>
     <rect x="738" y="1536" width="88" height="268" rx="44" fill="${C.pale}"/>
     <clipPath id="mclip"><rect x="738" y="1536" width="88" height="268" rx="44"/></clipPath>
     <rect id="m_fill" clip-path="url(#mclip)" x="738" y="1790" width="88" height="14" fill="${C.sky}"/>
     <g stroke="#fff" stroke-width="5" opacity=".8"><path d="M738,1603 h30 M738,1670 h30 M738,1737 h30"/></g>
     <g id="m_face" transform="translate(930,1626)"><circle r="62" fill="${C.gold}"/><g id="m_eo"><circle cx="-22" cy="-8" r="9" fill="${C.ink}"/><circle cx="22" cy="-8" r="9" fill="${C.ink}"/><path d="M-22,22 q22,18 44,0" stroke="${C.ink}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
        <g id="m_ec"><path d="M-34,-6 q12,10 24,0 M10,-6 q12,10 24,0" stroke="${C.ink}" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cy="26" rx="10" ry="8" fill="${C.ink}"/></g></g>
     <g class="lbl" font-size="38" text-anchor="middle"><text id="m_t0" x="930" y="1760" fill="${C.teal}">awake</text><text id="m_t1" x="930" y="1760" fill="${C.teal2}">drowsy</text><text id="m_t2" x="930" y="1760" fill="${C.ink}">sleepy</text><text id="m_t3" x="930" y="1760" fill="${C.hot}">crash!</text></g>
  `), L(4, 0.15), L(11, -0.1), { in: 'up', dIn: 0.45, out: 'down', dOut: 0.3 });
  const mEls = { f: document.getElementById('m_fill'), t: [0, 1, 2, 3].map((i) => document.getElementById('m_t' + i)), eo: document.getElementById('m_eo'), ec: document.getElementById('m_ec'), face: document.getElementById('m_face') };
  let crashT = 1e9;
  E.onFrame((t) => { const v = E.clamp(M.v, 0, 1.06); const h = 268 * Math.min(v, 1.04);
    mEls.f.setAttribute('y', (1804 - h).toFixed(1)); mEls.f.setAttribute('height', (h + 2).toFixed(1));
    mEls.f.setAttribute('fill', v > 0.9 ? (t >= crashT ? C.hot : C.ink) : v > 0.5 ? C.teal : C.sky);
    const st = t >= crashT ? 3 : v < 0.3 ? 0 : v < 0.75 ? 1 : 2; mEls.t.forEach((el, i) => (el.style.display = i === st ? '' : 'none'));
    mEls.eo.style.display = st === 0 ? '' : 'none'; mEls.ec.style.display = st === 0 ? 'none' : '';
    mEls.face.setAttribute('transform', `translate(930,1626) rotate(${(st >= 2 ? 10 + 3 * Math.sin(t * 2) : 0).toFixed(1)})`); });
  const mset = (v, t, d, ease) => E.tl.to(M, { v, duration: d || 0.45, ease: ease || 'back.out(2)' }, t);

  // L4: first adenosine drifts over and sits down
  drift('a0', L(4, 0.05), [{ x: 60, y: 600 }, { x: 250, y: 730 }, { x: 170, y: 800 }], T('sits', 1) - L(4) - 0.1);
  sit('a0', 0, T('sits', 1, 0.05)); mset(0.2, T('down', 1, 0.15));
  E.pop('#r_l1', T('receptors', 1, 0.0));
  E.to('.chair', { y: -26, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out', stagger: 0.07 }, T('chairs', 1, -0.12));
  E.to('#a0', { y: SEAT - 26, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, T('chairs', 1, -0.12));
  E.hide('#r_l1', T('chairs', 1, -0.15)); E.pop('#r_l2', T('chairs', 1, -0.05)); E.hide('#r_l2', L(5, 0.35));
  // L5: the more chairs get filled, the sleepier you feel
  const sitT = [T('more', 1, 0.0), T('chairs', 2, 0.1), T('filled', 1, 0.05), T('the', 3, -0.05)];
  [1, 2, 3, 4].forEach((i, k) => { const t0 = sitT[k]; drift('a' + i, t0 - 0.55, [{ x: CX[i] - 260, y: 640 }, { x: CX[i] - 40, y: 760 }, { x: CX[i], y: 800 }], 0.6); sit('a' + i, i, t0 + 0.05); mset(0.2 + 0.2 * (k + 1), t0 + 0.2); });
  E.to('#r_dim', { autoAlpha: 0.14, duration: 0.6 }, T('sleepier', 1, 0));
  // L6: next morning — fresh chairs, and caffeine shows up
  E.to(A.map((s) => '#' + s), { y: 380, autoAlpha: 0, duration: 0.35, ease: 'power2.in', stagger: 0.03 }, L(6, -0.32));
  E.to('#r_dim', { autoAlpha: 0, duration: 0.3 }, L(6, -0.3)); mset(0.04, L(6, -0.2), 0.4, 'power2.out');
  E.pop('#r_morn', L(6, -0.12)); E.hide('#r_morn', T('so', 1, -0.1));
  gsap.set('#c0', { x: 540, y: 720, scale: 0, transformOrigin: '50% 50%' });
  E.to('#c0', { scale: 1.6, duration: 0.45, ease: 'back.out(1.8)' }, T('caffeine', 1, -0.12)); E.pop('#r_l3', T('caffeine', 1, 0.05)); E.hide('#r_l3', T('almost', 1, -0.1));
  gsap.set('#aBig', { x: 350, y: 720, scale: 0, transformOrigin: '50% 50%' });
  E.to('#c0', { x: 730, duration: 0.4, ease: 'power3.out' }, T('almost', 1, -0.1));
  E.to('#aBig', { scale: 1.6, autoAlpha: 1, duration: 0.4, ease: 'back.out(1.8)' }, T('almost', 1, -0.05));
  E.pop('#r_eq', T('same', 1, -0.05)); E.pop('#r_l4', T('same', 1, 0.0));
  E.hide(['#r_eq', '#r_l4'], T('so', 1, -0.05)); E.to('#aBig', { scale: 0, autoAlpha: 0, duration: 0.3, ease: 'back.in(1.6)' }, T('so', 1, -0.05));
  // "it slides in and takes the chairs first"
  E.to('#c0', { scale: 1, x: CX[0], y: 800, duration: 0.42, ease: 'power3.inOut' }, T('slides', 1, -0.2)); sit('c0', 0, T('slides', 1, 0.22));
  const kT = [T('in', 2, 0.1), T('takes', 1, 0.0), T('chairs', 3, -0.05), T('first', 1, -0.1)];
  [1, 2, 3, 4].forEach((i, k) => { E.to('#c' + i, { x: CX[i], y: 800, duration: 0.4, ease: 'power3.out' }, kT[k] - 0.4); sit('c' + i, i, kT[k]); });
  E.to(K.map((s) => '#' + s), { y: SEAT - 22, duration: 0.14, yoyo: true, repeat: 1, stagger: 0.04 }, T('first', 1, 0.45));
  // L7: adenosine is still there, with nowhere to sit
  const HV = [[150, 700], [345, 630], [540, 710], [735, 640], [925, 700]];
  B.forEach((id, i) => drift(id, L(7, 0.0) + i * 0.16, [{ x: -120, y: 600 }, { x: HV[i][0] * 0.6, y: HV[i][1] + 60 }, { x: HV[i][0], y: HV[i][1] }], 1.05));
  E.to(['#b1 .qq', '#b3 .qq', '#b0 .qq', '#b4 .qq'], { autoAlpha: 1, duration: 0.2, stagger: 0.12 }, T('nowhere', 1, -0.05));
  E.pop('#r_l5', T('nowhere', 1, 0.1)); E.hide('#r_l5', L(8, -0.3));
  E.to('#meter', { scale: 1.08, transformOrigin: '860px 1640px', duration: 0.22, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T("don't", 1, -0.05));
  // L10: caffeine finally clears -> everyone sits at once -> the crash
  E.tl.set('#room .qq', { autoAlpha: 0 }, L(10, -0.2));
  K.forEach((id, i) => E.to('#' + id, { y: 560, autoAlpha: 0, scale: 0.5, transformOrigin: '50% 50%', duration: 0.5, ease: 'power2.in' }, T('finally', 1, 0.0) + i * 0.17));
  B.forEach((id, i) => E.to('#' + id, { x: CX[i], y: 800, duration: 0.6, ease: 'sine.inOut' }, T('all', 2, 0.0) + i * 0.06));
  crashT = T('down', 2, 0.12);
  B.forEach((id, i) => sit(id, i, crashT - 0.3));
  E.to(room, { y: 16, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, crashT - 0.02);
  mset(1.0, crashT - 0.12, 0.5, 'elastic.out(1.1,0.45)');
  E.to('#meter', { scale: 1.1, transformOrigin: '860px 1640px', duration: 0.16, yoyo: true, repeat: 1 }, crashT);
  E.to('#r_dim', { autoAlpha: 0.2, duration: 0.5 }, crashT + 0.2);
  E.pop('#r_l6', T('crash', 1, -0.1));
  // bobbing while hovering, z's while seated, wobble while waiting
  const mols = Array.from(document.querySelectorAll('#room .mol')).map((el, i) => ({ el, i, bob: el.querySelector('.bob'), zz: el.querySelector('.zz'), ad: el.classList.contains('aden') }));
  E.onFrame((t) => { if (t < L(4) - 0.5) return;
    mols.forEach((m) => { const y = gsap.getProperty(m.el, 'y'); const hov = E.clamp((SEAT - 30 - y) / 80);
      const wait = m.ad && t > T('nowhere') && t < crashT - 0.4 ? 1 : 0;
      m.bob.setAttribute('transform', `translate(${(wait * Math.sin(t * 5 + m.i * 2) * 9).toFixed(1)} ${(hov * Math.sin(t * 2.6 + m.i * 1.7) * 9).toFixed(1)}) rotate(${(hov * Math.sin(t * 2.1 + m.i) * 4).toFixed(1)})`);
      if (m.zz) { const seated = y > SEAT - 12 && gsap.getProperty(m.el, 'opacity') > 0.5; const ph = (t * 0.7 + m.i * 0.37) % 1;
        m.zz.setAttribute('opacity', seated ? Math.sin(ph * 3.14).toFixed(2) : 0); m.zz.setAttribute('y', (-84 - ph * 60).toFixed(0)); m.zz.setAttribute('x', (46 + ph * 18).toFixed(0)); } }); });

  /* ================= S6  half-life: the clock ================= */
  const KX = 540, KY = 770, KR = 212; let nums = '';
  for (let h = 1; h <= 12; h++) { const a = (h * 30 * Math.PI) / 180; const x = KX + 160 * Math.sin(a), y = KY - 160 * Math.cos(a);
    nums += (h === 3 || h === 8 ? `<circle id="k_d${h}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="36" fill="${C.hot}"/>` : '') + `<text id="k_n${h}" x="${x.toFixed(1)}" y="${(y + 13).toFixed(1)}" text-anchor="middle" class="lbl" font-size="38" fill="${C.ink}">${h}</text>`; }
  E.scene('s6', svg(`
     <circle cx="${KX}" cy="${KY}" r="${KR + 16}" fill="${C.ink}"/><circle cx="${KX}" cy="${KY}" r="${KR}" fill="#fff"/>
     <path id="k_arc" d="" fill="${C.hot}" opacity=".22"/>${nums}
     <path id="k_hand" d="M${KX},${KY} v-118" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/><circle cx="${KX}" cy="${KY}" r="18" fill="${C.ink}"/>
     ${lbl('k_5h', 540, 1052, '5 hours later', { bg: C.hot, size: 46 })}
     <g id="k_row">${Array.from({ length: 8 }, (_, i) => `<g id="k_m${i}" transform="translate(${162 + i * 108},1176)"><g transform="scale(.62)">${caff('k_c' + i)}</g></g>`).join('')}</g>
     <text id="k_half" x="540" y="1296" text-anchor="middle" class="lbl" font-size="42" fill="${C.ink}">half of it is still in your blood</text>
     <g id="k_cups"><g id="k_cupA" transform="translate(280,1150) scale(.86)">${mug(1, 'A')}</g>${lbl('k_la', 280, 1294, '3 PM', { bg: C.ink, size: 44 })}
        <g id="k_arrow"><path d="M440,1150 h180" stroke="${C.teal}" stroke-width="14" stroke-linecap="round"/><path d="M604,1118 l36,32 l-36,32" stroke="${C.teal}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
        <g id="k_cupB" transform="translate(790,1150) scale(.86)">${mug(0.5, 'B')}</g>${lbl('k_lb', 790, 1294, '8 PM', { bg: C.hot, size: 44 })}</g>
  `), L(8, 0.0), L(10, -0.15), { in: 'up', dIn: 0.4, out: 'fade', dOut: 0.2 });
  gsap.set(['#k_5h', '#k_half', '#k_cupA', '#k_cupB', '#k_la', '#k_lb', '#k_arrow', '#k_d8'], { autoAlpha: 0 });
  gsap.set('#k_n3', { fill: '#fff' });
  const H = { a: 90 };
  E.tl.to(H, { a: 240, duration: T('hours', 1, 0.35) - T('after', 1), ease: 'power1.inOut' }, T('after', 1, -0.05));
  E.pop('#k_5h', T('five', 1, 0.0));
  E.tl.to('#k_d8', { autoAlpha: 1, duration: 0.2 }, T('hours', 1, 0.25)); E.tl.to('#k_n8', { fill: '#fff', duration: 0.2 }, T('hours', 1, 0.25));
  E.tl.from('#k_row > g', { y: '+=60', autoAlpha: 0, duration: 0.35, ease: 'back.out(1.6)', stagger: 0.05 }, T('hangs', 1, -0.1));
  [4, 5, 6, 7].forEach((i, k) => E.to('#k_m' + i, { autoAlpha: 0.16, duration: 0.3 }, T('half', 1, -0.1) + k * 0.07));
  E.rise('#k_half', T('half', 1, 0.05));
  E.hide(['#k_row', '#k_half'], L(9, -0.2));
  E.pop('#k_cupA', L(9, 0.1), { scale: 0.86 }); E.pop('#k_la', T('three', 1, 0.0));
  E.show('#k_arrow', T('means', 1, 0.0)); E.pop('#k_cupB', T('half', 2, -0.05), { scale: 0.86 }); E.pop('#k_lb', T('eight', 1, -0.05));
  E.to('#k_d3', { scale: 1.3, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, T('three', 1, 0)); E.to('#k_d8', { scale: 1.3, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, T('eight', 1, 0));
  E.note('Source: ' + E.D.source, L(8, 0.5), L(10, -0.2), 604, 1380);
  E.onFrame((t) => { if (t < L(8) - 0.5 || t > L(10) + 0.3) return; const a = (H.a * Math.PI) / 180, a0 = Math.PI / 2;
    document.getElementById('k_hand').setAttribute('transform', `rotate(${H.a.toFixed(2)} ${KX} ${KY})`);
    const r = KR - 6, p = (ang) => `${(KX + r * Math.sin(ang)).toFixed(1)},${(KY - r * Math.cos(ang)).toFixed(1)}`;
    document.getElementById('k_arc').setAttribute('d', H.a > 91 ? `M${KX},${KY} L${p(a0)} A${r},${r} 0 ${H.a - 90 > 180 ? 1 : 0} 1 ${p(a)} Z` : ''); });

  /* ================= S8  end card ================= */
  E.scene('s8', svg(`
     <g id="e_follow"><rect x="380" y="530" width="320" height="100" rx="50" fill="${C.hot}"/><text x="540" y="598" text-anchor="middle" class="lbl" font-size="50" fill="#fff">+ Follow</text></g>
     <clipPath id="e_clip"><rect x="60" y="640" width="960" height="430"/></clipPath>
     <g clip-path="url(#e_clip)"><g id="e_sun"><g stroke="${C.gold}" stroke-width="20" stroke-linecap="round">${Array.from({ length: 12 }, (_, k) => `<path d="M540,${1070 - 290} v-60" transform="rotate(${k * 30} 540 1070)"/>`).join('')}</g>
        <circle cx="540" cy="1070" r="250" fill="${C.gold}"/><circle cx="540" cy="1070" r="212" fill="#fff"/>
        <g fill="${C.ink}">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => `<rect x="534" y="${1070 - 196}" width="12" height="${k % 3 ? 22 : 40}" rx="6" transform="rotate(${k * 30} 540 1070)"/>`).join('')}</g>
        <path id="e_h1" d="M540,1070 v-150" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/><path id="e_h2" d="M540,1070 v-96" stroke="${C.hot}" stroke-width="20" stroke-linecap="round"/><circle cx="540" cy="1070" r="20" fill="${C.ink}"/></g></g>
     <rect x="60" y="1066" width="960" height="14" rx="7" fill="${C.ink}"/>
     <g id="e_cup" transform="translate(830,950) scale(.9)">${mug(1, 'E')}</g>
     <g id="e_next"><rect x="80" y="1150" width="920" height="170" rx="46" fill="${C.ink}"/><text x="540" y="1220" text-anchor="middle" class="lbl" font-size="40" fill="${C.sky}">Next</text><text x="540" y="1284" text-anchor="middle" class="lbl" font-size="48" fill="#fff">The best time for your first cup</text></g>
  `), L(11, 0.0), null, { in: 'right', dIn: 0.4 });
  E.pop('#e_follow', L(11, 0.05)); E.to('#e_follow', { scale: 1.1, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, L(11, 0.5));
  gsap.set('#e_sun', { y: 300 }); E.to('#e_sun', { y: 0, duration: 1.3, ease: 'power2.out' }, T('next', 1, -0.2));
  E.rise('#e_next', T('next', 1, 0.0)); E.pop('#e_cup', T('first', 2, -0.1), { scale: 0.9 });
  E.onFrame((t) => { if (t < L(11) - 0.3) return; const k = t - L(11);
    document.getElementById('e_h1').setAttribute('transform', `rotate(${(k * 150).toFixed(1)} 540 1070)`); document.getElementById('e_h2').setAttribute('transform', `rotate(${(-70 + k * 12.5).toFixed(1)} 540 1070)`); });
})();
