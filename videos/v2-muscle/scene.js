/* Film 2 — "Muscles don't grow in the gym."  Format experiment: a 48-hour TIMELINE. A scrubber rail and a big hour
   read-out stay on screen; each "Hour N" chapter swaps the illustration; the film pays off in one chart.
   Look: the clinic's deep teal, full-bleed (no card), white logo, light-blue frame captions, presenter bottom-right. */
(function () {
  const E = EHC, T = E.T, L = E.L, TL = E.TL;
  const C = { bg: '#092E39', bg2: '#0F4354', bg3: '#174F61', teal: '#489BB2', sky: '#8BCBDD', pale: '#EEF7FA', pink: '#FF91B8', hot: '#FF659C', cream: '#FDF7DA', gold: '#F0D46A', coral: '#FF9A80', coral2: '#FFC4B5', skin: '#C98A63', shade: '#A9684A', white: '#fff' };
  let grid = ''; for (let x = 0; x <= 1080; x += 90) grid += `<path d="M${x},0 V1920" />`; for (let y = 0; y <= 1920; y += 90) grid += `<path d="M0,${y} H1080" />`;
  E.init({ theme: { bg: 'radial-gradient(120% 70% at 50% 42%, #10485A 0%, #092E39 62%, #061F27 100%)', bgHTML: `<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0"><g stroke="#fff" stroke-width="1.5" opacity=".05">${grid}</g></svg>`,
      ink: '#fff', dim: 'rgba(255,255,255,.55)', accent: C.sky },
    logo: { variant: 'white', x: 56, y: 92, w: 190 }, captions: { style: 'frame', y: 258, size: 70, weight: 800, dimOpacity: 0.5 } });
  document.head.insertAdjacentHTML('beforeend', '<style>#stage svg text[font-family="Fraunces"]{font-variant-numeric:lining-nums;font-variation-settings:"WONK" 0,"SOFT" 0}</style>');
  const svg = (inner) => `<svg viewBox="0 0 1080 1920" width="1080" height="1920">${inner}</svg>`;
  const lbl = (id, x, y, text, o) => { o = o || {}; const fs = o.size || 36; const w = o.w || (text.length * fs * 0.56 + 48); const h = fs + 28;
    return `<g id="${id}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${o.bg || C.sky}"/><text x="${x}" y="${y + fs * 0.34}" text-anchor="middle" class="lbl" font-size="${fs}" fill="${o.fg || C.bg}">${text}</text></g>`; };

  /* ---------- presenter (bottom-right) ---------- */
  const ch = E.Character(Object.assign({}, E.CAST.marcus, { x: 790, scale: 1.0 }));
  ch.pose(T("don't"), 'up').pose(L(1), 'present').pose(L(2), 'aim').pose(L(3), 'one').pose(T('lift'), 'fist').pose(T('That'), 'up')
    .pose(L(4), 'three').pose(T('Inside'), 'aim').pose(T('flips'), 'point').pose(T('twice'), 'two').pose(L(5), 'present').pose(T('But'), 'up').pose(T('sixty'), 'aim')
    .pose(L(6), 'present').pose(T('amino'), 'point').pose(L(7), 'aim').pose(T('third'), 'up').pose(L(8), 'present').pose(T('delivery'), 'thumb')
    .pose(L(9), 'fist').pose(TL(9, 'Sleep.'), 'present').pose(TL(9, 'repeat.'), 'thumb').pose(L(10), 'point');

  /* ---------- persistent UI: timeline rail + hour read-out (bottom-left) ---------- */
  const RX = [110, 397, 683, 970], RY = 1352, RL = ['0 h', '3 h', '24 h', '48 h'];
  E.notesEl.insertAdjacentHTML('beforeend', svg(`
    <g id="rail"><path d="M${RX[0]},${RY} H${RX[3]}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".18"/>
      <path id="railfill" d="M${RX[0]},${RY} H${RX[3]}" stroke="${C.sky}" stroke-width="8" stroke-linecap="round"/>
      ${RX.map((x, i) => `<g id="tick${i}"><circle cx="${x}" cy="${RY}" r="13" fill="${C.bg}" stroke="#fff" stroke-width="5" opacity=".9"/><text x="${x}" y="${RY - 34}" text-anchor="middle" class="lbl" font-size="30" fill="#fff" opacity=".7">${RL[i]}</text></g>`).join('')}
      <g id="head"><circle cx="${RX[0]}" cy="${RY}" r="30" fill="${C.sky}" opacity=".3"/><circle cx="${RX[0]}" cy="${RY}" r="17" fill="${C.sky}"/></g></g>
    <g id="hour"><text x="72" y="1500" class="lbl" font-size="40" fill="${C.sky}" letter-spacing="10">HOUR</text>
      <text id="hourn" x="64" y="1716" font-family="Hanken" font-weight="800" font-size="236" fill="#fff" letter-spacing="-6">0</text>
      <text id="hourc" x="72" y="1786" class="lbl" font-size="36" fill="#fff" opacity=".65">the workout</text></g>`));
  gsap.set(['#rail', '#hour'], { autoAlpha: 0 }); gsap.set('#railfill', { drawSVG: '0% 0%' });
  E.to('#rail', { autoAlpha: 1, duration: 0.4 }, L(2, 0.0)); E.tl.from('#rail', { y: 60, duration: 0.5, ease: 'back.out(1.6)' }, L(2, 0.0));
  E.tl.from('[id^=tick]', { scale: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2.5)', stagger: 0.09 }, T('timeline'));
  E.to('#hour', { autoAlpha: 1, duration: 0.35 }, L(3, -0.05));
  const hours = [[L(3), 0, 'the workout'], [L(4), 3, 'later'], [L(5), 24, 'later'], [L(7), 48, 'later']];
  const hn = () => document.getElementById('hourn'), hc = () => document.getElementById('hourc');
  hours.forEach(([t, n, cap], i) => {
    if (i > 0) { E.to('#head', { x: RX[i] - RX[0], duration: 0.7, ease: 'power3.inOut' }, t - 0.1); E.to('#railfill', { drawSVG: `0% ${(RX[i] - RX[0]) / (RX[3] - RX[0]) * 100}%`, duration: 0.7, ease: 'power3.inOut' }, t - 0.1);
      const o = { v: hours[i - 1][1] }; E.tl.to(o, { v: n, duration: 0.6, ease: 'power2.out', onUpdate: () => { hn().textContent = Math.round(o.v); } }, t - 0.05);
      E.tl.fromTo('#hourn', { y: 34, autoAlpha: 0.2 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: 'back.out(2)', immediateRender: false }, t - 0.05); }
    E.tl.call(() => {}, null, t); });
  E.onFrame((t) => { let cap = 'the workout'; for (const h of hours) if (t >= h[0] - 0.05) cap = h[1] === 0 ? 'the workout' : 'hours after'; const el = hc(); if (el && el.textContent !== cap) el.textContent = cap;
    let n = 0; hours.forEach((h, i) => { if (t >= h[0] + 0.6) n = h[1]; }); /* settle exact value when seeking */ if (t < L(4) - 0.1) hn().textContent = '0'; else if (t > L(7) + 0.6) hn().textContent = '48'; else if (t > L(5) + 0.6 && t < L(7) - 0.1) hn().textContent = '24'; else if (t > L(4) + 0.6 && t < L(5) - 0.1) hn().textContent = '3'; });
  E.to(['#rail', '#hour'], { autoAlpha: 0, duration: 0.3 }, L(8, -0.15));

  /* ---------- reusable drawings ---------- */
  const arm = (p) => `<g id="${p}">
      <rect x="-60" y="900" width="250" height="250" rx="60" fill="${C.teal}"/>
      <path d="M120,930 h380 a70,70 0 0 1 0,140 h-380 z" fill="${C.skin}"/>
      <ellipse id="${p}bi" cx="330" cy="936" rx="150" ry="56" fill="${C.skin}"/>
      <path d="M210,1066 q130,26 250,0" stroke="${C.shade}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>
      <g id="${p}fore"><path d="M452,1000 a62,62 0 0 1 124,0 v-250 a56,56 0 0 0 -112,0 z" fill="${C.skin}" transform="translate(-4,0)"/>
        <g transform="translate(514,720)"><rect x="-190" y="-13" width="380" height="26" rx="10" fill="${C.pale}"/>
          <rect x="-196" y="-78" width="40" height="156" rx="14" fill="${C.sky}"/><rect x="-232" y="-56" width="30" height="112" rx="12" fill="${C.teal}"/>
          <rect x="156" y="-78" width="40" height="156" rx="14" fill="${C.sky}"/><rect x="202" y="-56" width="30" height="112" rx="12" fill="${C.teal}"/>
          <rect x="-58" y="-60" width="116" height="112" rx="44" fill="${C.skin}"/><path d="M-26,-22 v40 M0,-24 v42 M26,-22 v40" stroke="${C.shade}" stroke-width="8" stroke-linecap="round"/></g></g></g>`;
  const ribo = (p, x, y, s) => `<g id="${p}" transform="translate(${x},${y}) scale(${s || 1})"><path d="M-170,26 h340" stroke="${C.pale}" stroke-width="10" stroke-linecap="round" opacity=".5" stroke-dasharray="26 16"/>
      <ellipse cx="0" cy="34" rx="92" ry="54" fill="${C.teal}"/><ellipse cx="0" cy="-30" rx="112" ry="72" fill="${C.sky}"/><circle cx="-34" cy="-40" r="12" fill="${C.bg}"/><circle cx="34" cy="-40" r="12" fill="${C.bg}"/><path d="M-22,-8 q22,18 44,0" stroke="${C.bg}" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
  const AA = [C.hot, C.gold, C.pale, C.coral, C.pink, C.cream];
  const chain = (p, n, x0, y0, dx, amp) => Array.from({ length: n }, (_, k) => `<g id="${p}${k}" transform="translate(${x0 + k * dx},${y0 + Math.sin(k * 0.75) * amp})"><circle r="${dx * 0.56}" fill="${AA[k % AA.length]}"/></g>`).join('');

  /* ================= S0  hook: not in the gym ================= */
  E.scene('s0', svg(`<g transform="translate(30,70)">${arm('a0')}</g>
     <g id="s0sign"> <rect x="680" y="510" width="330" height="150" rx="34" fill="none" stroke="${C.sky}" stroke-width="10"/><text x="845" y="618" text-anchor="middle" class="lbl" font-size="96" fill="${C.sky}" letter-spacing="8">GYM</text>
        <g id="s0x"><path d="M716,520 L974,650 M974,520 L716,650" stroke="${C.hot}" stroke-width="26" stroke-linecap="round"/></g></g>
     <g id="s0zero">${lbl('s0z', 760, 1240, 'growth here: 0', { bg: C.hot, fg: '#fff', size: 40 })}</g>`), 0, L(1, -0.18), { dIn: 0.01, out: 'left', dOut: 0.22 });
  gsap.set('#s0x', { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' }); gsap.set('#s0zero', { autoAlpha: 0 });
  gsap.set('#a0fore', { svgOrigin: '514 1000', rotation: 58 });
  E.to('#a0fore', { rotation: 6, duration: 0.42, ease: 'power2.inOut', yoyo: true, repeat: 3 }, 0.12);
  E.to('#a0bi', { scaleY: 1.28, transformOrigin: '50% 100%', duration: 0.42, ease: 'power2.inOut', yoyo: true, repeat: 3 }, 0.12);
  E.to('#s0x', { scale: 1, autoAlpha: 1, duration: 0.28, ease: 'back.out(2.6)' }, T("don't", 1, 0.05)); E.pop('#s0zero', T('gym.', 1, -0.05));

  /* ================= S1  ...but in the 48 hours after ================= */
  E.scene('s1', svg(`<circle cx="540" cy="880" r="300" fill="none" stroke="#fff" stroke-width="26" opacity=".12"/><circle id="s1ring" cx="540" cy="880" r="300" fill="none" stroke="${C.sky}" stroke-width="26" stroke-linecap="round" transform="rotate(-90 540 880)"/>
     <text x="540" y="930" text-anchor="middle" font-family="Hanken" font-weight="800" font-size="230" fill="#fff"><tspan id="s1n">0</tspan></text>
     <text x="540" y="1020" text-anchor="middle" class="lbl" font-size="50" fill="${C.sky}" letter-spacing="6">HOURS AFTER</text>
     ${Array.from({ length: 12 }, (_, k) => `<rect x="534" y="548" width="12" height="${k % 3 ? 22 : 40}" rx="6" fill="#fff" opacity=".5" transform="rotate(${k * 30} 540 880)"/>`).join('')}`), L(1, 0.0), L(2, -0.15), { in: 'right', dIn: 0.35, out: 'zoom', dOut: 0.2 });
  E.draw('#s1ring', L(1, 0.15), { duration: 1.5, ease: 'power2.inOut' }); E.count('#s1n', L(1, 0.15), 0, 48, 1.5);
  E.to('#s1n', { scale: 1.12, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, T('after.', 1, 0.0));

  /* ================= S2  "here's the timeline" (the rail itself is the star) ================= */
  E.scene('s2', svg(`<g id="s2arrow"><path d="M540,640 V1180" stroke="${C.sky}" stroke-width="16" stroke-linecap="round" stroke-dasharray="6 36"/><path d="M490,1140 L540,1210 L590,1140" fill="none" stroke="${C.sky}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></g>
     <text x="540" y="590" text-anchor="middle" font-family="Hanken" font-weight="800" font-size="96" fill="#fff">48 hours</text>`), L(2, 0.0), L(3, -0.18), { in: 'up', dIn: 0.3, out: 'fade', dOut: 0.15 });
  E.onFrame((t) => { if (t > L(2) - 0.2 && t < L(3)) document.querySelector('#s2arrow path').style.strokeDashoffset = (-t * 120).toFixed(0); });

  /* ================= S3  hour 0: tension is the signal ================= */
  let fib = ''; for (let r = 0; r < 5; r++) { const y = -130 + r * 56; fib += `<g class="fb"><rect x="-190" y="${y}" width="380" height="44" rx="22" fill="${C.coral2}"/>${Array.from({ length: 13 }, (_, k) => `<rect x="${-170 + k * 27}" y="${y + 6}" width="8" height="32" rx="4" fill="${C.coral}"/>`).join('')}</g>`; }
  E.scene('s3', svg(`<g transform="translate(20,-70) scale(.92)">${arm('a3')}</g>
     <path id="s3link" d="M330,800 C420,770 500,860 590,930" fill="none" stroke="${C.sky}" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 20"/>
     <g id="s3lens" transform="translate(826,985)"><circle r="200" fill="${C.bg2}" stroke="${C.sky}" stroke-width="12"/><clipPath id="s3clip"><circle r="190"/></clipPath><g clip-path="url(#s3clip)"><g id="s3fib">${fib}</g></g>
        <g id="s3arrL"><path d="M-100,-150 h-70 m0,0 l26,-22 m-26,22 l26,22" stroke="${C.hot}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
        <g id="s3arrR"><path d="M100,-150 h70 m0,0 l-26,-22 m26,22 l-26,22" stroke="${C.hot}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
     ${lbl('s3l1', 826, 1190, 'muscle fibers', { bg: C.sky, size: 40 })}${lbl('s3l2', 826, 1190, 'tension', { bg: C.hot, fg: '#fff', size: 46 })}
     <g id="s3sig" transform="translate(826,985)"><circle r="200" fill="none" stroke="${C.gold}" stroke-width="10"/><circle id="s3sig2" r="200" fill="none" stroke="${C.gold}" stroke-width="10"/></g>
      <g id="s3tag"><rect x="70" y="1138" width="580" height="104" rx="52" fill="${C.gold}"/><text x="360" y="1206" text-anchor="middle" class="lbl" font-size="46" fill="${C.bg}">tension = the signal</text></g>`), L(3, 0.0), L(4, -0.18), { in: 'left', dIn: 0.35, out: 'left', dOut: 0.2 });
  gsap.set(['#s3link', '#s3lens', '#s3l1', '#s3l2', '#s3arrL', '#s3arrR', '#s3sig', '#s3tag'], { autoAlpha: 0 });
  gsap.set('#a3fore', { svgOrigin: '514 1000', rotation: 20 });
  E.to('#a3fore', { rotation: -12, duration: 0.55, ease: 'power2.inOut', yoyo: true, repeat: 7 }, T('lift', 1, -0.1));
  E.to('#a3bi', { scaleY: 1.3, transformOrigin: '50% 100%', duration: 0.55, ease: 'power2.inOut', yoyo: true, repeat: 7 }, T('lift', 1, -0.1));
  E.show('#s3link', T('fibers', 1, -0.1)); E.pop('#s3lens', T('fibers', 1, -0.05), { duration: 0.5 }); E.pop('#s3l1', T('fibers', 1, 0.2)); E.hide('#s3l1', T('feel', 1, -0.05));
  E.show(['#s3arrL', '#s3arrR'], T('feel', 1, 0.0)); E.pop('#s3l2', T('tension.', 1, -0.05));
  E.to('#s3fib', { scaleX: 1.16, scaleY: 0.9, transformOrigin: '50% 50%', duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T('feel', 1, 0.0));
  E.to('#s3arrL', { x: -22, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T('feel', 1, 0.0)); E.to('#s3arrR', { x: 22, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T('feel', 1, 0.0));
  E.tl.set('#s3sig', { autoAlpha: 1 }, T('That', 1, 0)); 
  E.tl.fromTo('#s3sig circle', { scale: 1, autoAlpha: 0.9 }, { scale: 1.5, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.9, ease: 'power1.out', stagger: 0.3, repeat: 1, immediateRender: false }, T('That', 1, 0.0));
  E.pop('#s3tag', T('signal.', 1, -0.1));

  /* ================= S4  hour 3: mTOR flips on, protein building doubles ================= */
  const NB = 14, CX0 = 356, CDX = 44;
  E.scene('s4', svg(`<rect x="50" y="500" width="980" height="770" rx="60" fill="${C.bg2}"/>
     ${[520, 1206].map((y) => `<g><rect x="80" y="${y}" width="920" height="42" rx="21" fill="${C.coral2}"/>${Array.from({ length: 33 }, (_, k) => `<rect x="${100 + k * 27}" y="${y + 6}" width="8" height="30" rx="4" fill="${C.coral}"/>`).join('')}</g>`).join('')}
     <text x="540" y="614" text-anchor="middle" class="lbl" font-size="34" fill="#fff" opacity=".55" letter-spacing="4">INSIDE THE FIBER</text>
     <g id="sw" transform="translate(540,800)"><text id="swt" x="0" y="-78" text-anchor="middle" font-family="Hanken" font-weight="800" font-size="78" fill="#fff">mTOR</text>
        <rect id="swtrack" x="-150" y="-52" width="300" height="124" rx="62" fill="${C.bg3}"/><rect id="swon" x="-150" y="-52" width="300" height="124" rx="62" fill="${C.hot}"/>
        <text id="swoff" x="64" y="24" text-anchor="middle" class="lbl" font-size="38" fill="#fff" opacity=".5">OFF</text><text id="swont" x="-62" y="24" text-anchor="middle" class="lbl" font-size="38" fill="#fff">ON</text>
        <circle id="swknob" cx="-88" cy="10" r="50" fill="#fff"/></g>
     <g id="s4rays" stroke="${C.gold}" stroke-width="10" stroke-linecap="round">${Array.from({ length: 10 }, (_, k) => { const a = k * 36 * Math.PI / 180; return `<path d="M${540 + Math.cos(a) * 196},${810 + Math.sin(a) * 110} L${540 + Math.cos(a) * 236},${810 + Math.sin(a) * 138}"/>`; }).join('')}</g>
     ${ribo('s4r', 232, 1050, 0.9)}<g id="s4chain">${chain('s4b', NB, CX0, 1026, CDX, 26)}</g>
     ${lbl('s4l1', 800, 940, 'new protein', { bg: C.sky, size: 40 })}
     <g id="s4x2"><rect x="560" y="1100" width="410" height="110" rx="55" fill="${C.gold}"/><text x="765" y="1174" text-anchor="middle" class="lbl" font-size="56" fill="${C.bg}">2× normal</text></g>`), L(4, 0.0), L(5, -0.18), { in: 'left', dIn: 0.35, out: 'left', dOut: 0.2 });
  gsap.set(['#sw', '#swon', '#swont', '#s4rays', '#s4r', '#s4l1', '#s4x2'], { autoAlpha: 0 }); for (let k = 0; k < NB; k++) gsap.set('#s4b' + k, { scale: 0, transformOrigin: '50% 50%' });
  E.tl.fromTo('#sw', { autoAlpha: 0, y: 760 }, { autoAlpha: 1, y: 800, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, L(4, 0.35));
  E.to('#swt', { scale: 1.15, transformOrigin: '50% 100%', duration: 0.2, yoyo: true, repeat: 1 }, T('mTOR', 1, 0.0));
  const fl = T('flips', 1, 0.1);
  E.to('#swknob', { attr: { cx: 88 }, duration: 0.28, ease: 'back.out(2.2)' }, fl); E.to(['#swon', '#swont'], { autoAlpha: 1, duration: 0.2 }, fl); E.to('#swoff', { autoAlpha: 0, duration: 0.15 }, fl);
  E.tl.fromTo('#s4rays', { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)', immediateRender: false }, fl + 0.1); E.to('#s4rays', { autoAlpha: 0.35, duration: 0.5 }, fl + 0.7);
  E.tl.fromTo('#s4r', { autoAlpha: 0, x: 120, y: 1050 }, { autoAlpha: 1, x: 232, y: 1050, duration: 0.45, ease: 'back.out(1.5)', immediateRender: false }, L(4, 0.6));
  const t1 = T('building', 1, 0.0), t2 = T('twice', 1, 0.0), slow = 5, tEnd = L(5, -0.3);
  for (let k = 0; k < NB; k++) { const t = k < slow ? t1 + (k * (t2 - t1)) / slow : t2 + ((k - slow) * (tEnd - t2)) / (NB - slow); E.to('#s4b' + k, { scale: 1, duration: 0.25, ease: 'back.out(2.6)' }, t); }
  E.pop('#s4l1', T('protein.', 1, 0.0)); E.pop('#s4x2', T('twice', 1, 0.0));
  E.onFrame((t) => { if (t < L(4) || t > L(5)) return; const r = document.getElementById('s4r'); const sp = t > t2 ? 16 : 8; r.setAttribute('transform', `translate(232,${1050 + Math.sin(t * sp) * (t > t1 ? 5 : 0)}) scale(.9)`); });

  /* ================= S5  hour 24: at home, still building (+60%) ================= */
  E.scene('s5', svg(`
     <g id="s5home"><rect x="70" y="1110" width="940" height="16" rx="8" fill="#fff" opacity=".2"/>
        <rect x="120" y="560" width="250" height="300" rx="26" fill="${C.bg2}" stroke="#fff" stroke-opacity=".3" stroke-width="8"/><path d="M245,560 V860 M120,710 H370" stroke="#fff" stroke-opacity=".3" stroke-width="8"/><circle cx="300" cy="640" r="34" fill="${C.cream}"/><circle cx="316" cy="630" r="30" fill="${C.bg2}"/>
        <rect x="150" y="900" width="640" height="210" rx="50" fill="${C.teal}"/><rect x="110" y="860" width="110" height="250" rx="50" fill="${C.sky}"/><rect x="720" y="860" width="110" height="250" rx="50" fill="${C.sky}"/>
        <rect x="230" y="840" width="440" height="110" rx="55" fill="${C.pale}"/><circle cx="286" cy="840" r="60" fill="${C.skin}"/><path d="M232,822 a56,56 0 0 1 108,-14 q-50,-18 -108,14 z" fill="#2A1C17"/>
        <path d="M262,846 q10,8 20,0 M300,846 q10,8 20,0" stroke="#1B1B19" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="600" y="852" width="150" height="70" rx="35" fill="${C.skin}"/>
        <g id="s5z" class="lbl" fill="${C.sky}"><text x="372" y="770" font-size="56">z</text><text x="424" y="714" font-size="74">z</text><text x="490" y="642" font-size="96">z</text></g></g>
     <g id="s5bub"><circle cx="760" cy="700" r="210" fill="${C.bg2}" stroke="${C.sky}" stroke-width="12"/><circle cx="596" cy="900" r="26" fill="${C.sky}"/><circle cx="560" cy="954" r="15" fill="${C.sky}"/>
        ${ribo('s5r', 660, 720, 0.6)}<g>${chain('s5b', 7, 742, 706, 34, 16)}</g><text x="760" y="842" text-anchor="middle" class="lbl" font-size="34" fill="#fff" opacity=".8">still building</text></g>
     <g id="s5num"><text x="96" y="1260" font-family="Hanken" font-weight="800" font-size="150" fill="${C.gold}">+<tspan id="s5n">0</tspan>%</text><text x="470" y="1210" class="lbl" font-size="44" fill="#fff">above</text><text x="470" y="1262" class="lbl" font-size="44" fill="#fff">baseline</text></g>`), L(5, 0.0), L(6, -0.18), { in: 'left', dIn: 0.35, out: 'left', dOut: 0.2 });
  gsap.set(['#s5bub', '#s5num'], { autoAlpha: 0 }); for (let k = 0; k < 7; k++) gsap.set('#s5b' + k, { scale: 0, transformOrigin: '50% 50%' });
  E.tl.from('#s5z text', { autoAlpha: 0, y: 30, duration: 0.4, stagger: 0.22 }, T('doing', 1, 0.0));
  E.pop('#s5bub', T('But', 1, 0.0), { duration: 0.5 });
  for (let k = 0; k < 7; k++) E.to('#s5b' + k, { scale: 1, duration: 0.25, ease: 'back.out(2.6)' }, T('building', 2, 0.0) + k * 0.36);
  E.rise('#s5num', T('around', 1, 0.0)); E.count('#s5n', T('sixty', 1, -0.1), 0, 60, 0.7);
  E.onFrame((t) => { if (t < L(5) || t > L(6)) return; const z = document.getElementById('s5z'); z.setAttribute('transform', `translate(0 ${(Math.sin(t * 2.2) * 8).toFixed(1)})`); });

  /* ================= S6  the raw material: amino acids ================= */
  const NA = 12; let aas = ''; for (let k = 0; k < NA; k++) aas += `<circle id="s6a${k}" cx="${250 + (k % 4) * 60 - 90}" cy="${800 + Math.floor(k / 4) * 60 - 60}" r="24" fill="${AA[k % AA.length]}"/>`;
  E.scene('s6', svg(`
     <g id="s6plate"><circle cx="300" cy="820" r="228" fill="${C.pale}"/><circle cx="300" cy="820" r="170" fill="#fff"/>
        <g id="s6food"><path d="M214,760 c60,-50 150,-30 170,30 c16,50 -30,100 -100,96 c-70,-4 -110,-80 -70,-126 z" fill="${C.coral}"/><circle cx="278" cy="820" r="20" fill="${C.cream}"/>
          <ellipse cx="388" cy="900" rx="56" ry="46" fill="#fff" stroke="${C.pale}" stroke-width="8"/><circle cx="392" cy="902" r="22" fill="${C.gold}"/>
          <g fill="${C.teal}"><ellipse cx="220" cy="910" rx="22" ry="14" transform="rotate(-20 220 910)"/><ellipse cx="262" cy="934" rx="22" ry="14" transform="rotate(14 262 934)"/><ellipse cx="208" cy="950" rx="22" ry="14" transform="rotate(30 208 950)"/></g></g></g>
     <text id="s6t" x="300" y="1120" text-anchor="middle" class="lbl" font-size="40" fill="#fff" opacity=".8">protein you eat</text>
     ${aas}
     <path id="s6path" d="M470,820 C560,700 640,700 720,800" fill="none" stroke="${C.sky}" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 22" opacity=".6"/>
     ${ribo('s6r', 800, 880, 1.0)}<g>${chain('s6b', 6, 690, 1070, 50, 14)}</g>
     ${lbl('s6l', 660, 590, 'amino acids', { bg: C.gold, size: 48 })}`), L(6, 0.0), L(7, -0.18), { in: 'left', dIn: 0.35, out: 'left', dOut: 0.2 });
  gsap.set(['#s6l', '#s6path', '#s6t'], { autoAlpha: 0 }); for (let k = 0; k < NA; k++) gsap.set('#s6a' + k, { scale: 0, transformOrigin: '50% 50%' }); for (let k = 0; k < 6; k++) gsap.set('#s6b' + k, { scale: 0, transformOrigin: '50% 50%' });
  gsap.set('#s6r', { autoAlpha: 0 }); E.to('#s6r', { autoAlpha: 1, duration: 0.4 }, T('raw', 1, 0.0));
  const am = T('amino', 1, -0.05);
  E.to('#s6food', { scale: 0.2, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.in(1.6)' }, am);
  for (let k = 0; k < NA; k++) { E.to('#s6a' + k, { scale: 1, duration: 0.3, ease: 'back.out(2.6)' }, am + 0.2 + k * 0.03);
    E.to('#s6a' + k, { motionPath: { path: [{ x: 250 + (k % 3) * 20, y: -120 - (k % 4) * 16 }, { x: 440, y: -70 }, { x: 560 - (k % 4) * 60 + 90 + 20, y: 90 - Math.floor(k / 4) * 60 + 60 - 20 }], curviness: 1.3 }, scale: 0.4, autoAlpha: 0, duration: 0.9, ease: 'power2.in' }, T('from', 1, -0.3) + k * 0.11); }
  E.pop('#s6l', am + 0.15); E.show('#s6path', T('from', 1, -0.3)); E.show('#s6t', T('protein', 2, -0.05));
  for (let k = 0; k < 6; k++) E.to('#s6b' + k, { scale: 1, duration: 0.25, ease: 'back.out(2.6)' }, T('from', 1, 0.45) + k * 0.2);
  E.onFrame((t) => { if (t < L(6) || t > L(7)) return; document.getElementById('s6path').style.strokeDashoffset = (-t * 90).toFixed(0); });

  /* ================= S7  hour 48: the whole curve ================= */
  const X0 = 150, X1 = 950, YB = 1150, U = 380; const xh = (h) => X0 + (X1 - X0) * h / 48, yr = (r) => YB - (r - 1) * U;
  const curve = `M${X0},${YB} C${xh(1)},${yr(1.5)} ${xh(2)},${yr(2.12)} ${xh(3)},${yr(2.12)} C${xh(10)},${yr(2.05)} ${xh(17)},${yr(1.8)} ${xh(24)},${yr(1.65)} C${xh(34)},${yr(1.45)} ${xh(42)},${yr(1.37)} ${xh(48)},${yr(1.34)}`;
  const pt = (id, h, r, big, small, dy) => `<g id="${id}"><circle cx="${xh(h)}" cy="${yr(r)}" r="20" fill="${C.bg}" stroke="${C.gold}" stroke-width="10"/><text x="${xh(h) + (h > 40 ? -4 : 30)}" y="${yr(r) + dy}" text-anchor="${h > 40 ? 'end' : 'start'}" font-family="Hanken" font-weight="800" font-size="88" fill="#fff">${big}</text><text x="${xh(h) + (h > 40 ? -4 : 32)}" y="${yr(r) + dy + 42}" text-anchor="${h > 40 ? 'end' : 'start'}" class="lbl" font-size="34" fill="${C.sky}">${small}</text></g>`;
  E.scene('s7', svg(`<text x="96" y="548" class="lbl" font-size="38" fill="${C.sky}" letter-spacing="3">MUSCLE-BUILDING RATE</text>
     <path d="M${X0},${YB} H${X1}" stroke="#fff" stroke-width="6" stroke-dasharray="14 14" opacity=".5"/><text x="${X1}" y="${YB + 50}" text-anchor="end" class="lbl" font-size="34" fill="#fff" opacity=".6">normal</text>
     <clipPath id="s7clip"><rect id="s7wipe" x="${X0 - 20}" y="560" width="0" height="640"/></clipPath>
     <path d="${curve} L${X1},${YB} L${X0},${YB} Z" fill="${C.sky}" opacity=".22" clip-path="url(#s7clip)"/>
     <path id="s7curve" d="${curve}" fill="none" stroke="${C.sky}" stroke-width="14" stroke-linecap="round"/>
     ${[0, 3, 24, 48].map((h) => `<path d="M${xh(h)},${YB - 14} v28" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`).join('')}
     ${pt('s7p1', 3, 2.12, '≈2×', 'hour 3', -76)}${pt('s7p2', 24, 1.65, '+60%', 'hour 24', -80)}${pt('s7p3', 48, 1.34, '+⅓', 'hour 48', -104)}
     <g id="s7down"><path d="M${xh(40)},${yr(1.12)} l52,32 m0,0 l-34,2 m34,-2 l-12,-32" stroke="${C.hot}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`), L(7, 0.0), L(8, -0.2), { in: 'left', dIn: 0.35, out: 'down', dOut: 0.2 });
  gsap.set(['#s7p1', '#s7p2', '#s7p3', '#s7down'], { autoAlpha: 0 });
  E.draw('#s7curve', L(7, 0.25), { duration: 2.3, ease: 'power1.inOut' }); E.to('#s7wipe', { attr: { width: X1 - X0 + 40 }, duration: 2.3, ease: 'power1.inOut' }, L(7, 0.25));
  E.pop('#s7p1', L(7, 0.75)); E.pop('#s7p2', L(7, 1.6)); E.pop('#s7p3', T('third', 1, -0.1)); E.to('#s7p3', { scale: 1.15, transformOrigin: '100% 50%', duration: 0.2, yoyo: true, repeat: 1 }, T('third', 1, 0.3));
  E.show('#s7down', T('drifting', 1, 0.0)); E.to('#s7down', { x: 14, y: 9, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T('drifting', 1, 0.0));
  E.note('Source: ' + E.D.source, L(7, 0.5), L(8, -0.3), 96, 1236, 'rgba(255,255,255,.5)');

  /* ================= S8  the order vs the delivery ================= */
  E.scene('s8', svg(`
     <g id="s8order" transform="translate(290,880) rotate(-5)"><path d="M-190,-290 h380 v520 l-38,30 l-38,-30 l-38,30 l-38,-30 l-38,30 l-38,-30 l-38,30 l-38,-30 l-38,30 l-38,-30 z" fill="${C.pale}"/>
        <text x="0" y="-200" text-anchor="middle" class="lbl" font-size="60" fill="${C.bg}" letter-spacing="6">ORDER</text><path d="M-140,-166 h280" stroke="${C.bg}" stroke-width="6" stroke-dasharray="10 10" opacity=".5"/>
        <g transform="translate(0,-60) scale(.62)"><rect x="-150" y="-13" width="300" height="26" rx="10" fill="${C.bg}"/><rect x="-156" y="-78" width="40" height="156" rx="14" fill="${C.teal}"/><rect x="116" y="-78" width="40" height="156" rx="14" fill="${C.teal}"/></g>
        <text x="0" y="70" text-anchor="middle" class="lbl" font-size="40" fill="${C.bg}">1 workout</text><text x="0" y="150" text-anchor="middle" font-family="Fraunces" font-style="italic" font-weight="700" font-size="50" fill="${C.teal}">more muscle</text></g>
     <g id="s8truck"><rect x="540" y="760" width="330" height="250" rx="30" fill="${C.sky}"/><path d="M870,840 h100 l70,90 v80 h-170 z" fill="${C.teal}"/><rect x="900" y="866" width="74" height="60" rx="12" fill="${C.pale}"/>
        <circle cx="640" cy="1024" r="52" fill="${C.bg}" stroke="#fff" stroke-width="12"/><circle cx="950" cy="1024" r="52" fill="${C.bg}" stroke="#fff" stroke-width="12"/>
        <g transform="translate(705,885) scale(.5)"><ellipse cx="0" cy="-10" rx="150" ry="70" fill="${C.skin}"/><rect x="-190" y="20" width="380" height="110" rx="55" fill="${C.skin}"/></g>
        <text x="705" y="982" text-anchor="middle" class="lbl" font-size="32" fill="${C.bg}">48 hours</text></g>
     <g id="s8speed" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"><path d="M420,800 h80 M380,880 h110 M430,960 h70"/></g>
     ${lbl('s8l1', 290, 1210, 'the order', { bg: C.pale, size: 44 })}${lbl('s8l2', 790, 1210, 'the delivery', { bg: C.sky, size: 44 })}`), L(8, 0.0), L(9, -0.2), { in: 'up', dIn: 0.3, out: 'left', dOut: 0.2 });
  gsap.set(['#s8truck', '#s8speed', '#s8l1', '#s8l2'], { autoAlpha: 0 });
  E.tl.from('#s8order', { y: 400, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.5)' }, T('workout', 1, -0.15)); E.pop('#s8l1', T('order.', 1, 0.0));
  E.tl.fromTo('#s8truck', { x: 700, autoAlpha: 1 }, { x: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out', immediateRender: false }, T('rest', 1, -0.1));
  E.tl.fromTo('#s8speed', { autoAlpha: 0.6 }, { autoAlpha: 0, duration: 0.7, immediateRender: false }, T('rest', 1, 0.0)); E.pop('#s8l2', T('delivery.', 1, 0.0));
  E.to('#s8truck', { y: -8, duration: 0.12, yoyo: true, repeat: 5 }, T('delivery.', 1, 0.0));

  /* ================= S9  the loop: train, eat, sleep, repeat ================= */
  const ic = (id, x, y, body, lab) => `<g id="${id}"><circle cx="${x}" cy="${y}" r="120" fill="${C.bg2}" stroke="${C.sky}" stroke-width="10"/><g transform="translate(${x},${y})">${body}</g><text x="${x}" y="${y + 176}" text-anchor="middle" class="lbl" font-size="44" fill="#fff">${lab}</text></g>`;
  E.scene('s9', svg(`
     <g id="s9loop"><circle cx="540" cy="870" r="250" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="6 26" stroke-linecap="round" opacity=".45"/></g>
     ${ic('s9a', 540, 620, `<rect x="-62" y="-9" width="124" height="18" rx="8" fill="#fff"/><rect x="-78" y="-44" width="24" height="88" rx="10" fill="${C.sky}"/><rect x="54" y="-44" width="24" height="88" rx="10" fill="${C.sky}"/>`, 'Train')}
     ${ic('s9b', 800, 990, `<circle r="66" fill="${C.pale}"/><circle r="44" fill="#fff"/><path d="M-22,-10 c20,-20 50,-10 54,14 c2,22 -26,34 -50,24 c-18,-8 -16,-28 -4,-38 z" fill="${C.coral}"/>`, 'Protein')}
     ${ic('s9c', 280, 990, `<circle r="56" fill="${C.cream}"/><circle cx="26" cy="-18" r="50" fill="${C.bg2}"/>`, 'Sleep')}
     <g id="s9rep" transform="translate(0,90)"><path d="M470,870 a70,70 0 1 1 28,56" fill="none" stroke="${C.gold}" stroke-width="18" stroke-linecap="round"/><path d="M462,918 l38,12 l-6,-42" fill="none" stroke="${C.gold}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>`), L(9, 0.0), L(10, -0.2), { in: 'zoomout', dIn: 0.3, out: 'zoom', dOut: 0.2 });
  E.pop('#s9a', TL(9, 'Train.', 1, -0.05)); E.pop('#s9b', TL(9, 'Eat', 1, -0.05)); E.pop('#s9c', TL(9, 'Sleep.', 1, -0.05)); E.pop('#s9rep', TL(9, 'Then', 1, 0.0));
  E.to('#s9rep', { rotation: 360, transformOrigin: '50% 50%', duration: 1.1, ease: 'power2.inOut' }, TL(9, 'repeat.', 1, 0.0));
  E.onFrame((t) => { if (t > L(9) - 0.2 && t < L(10)) document.querySelector('#s9loop circle').style.strokeDashoffset = (-t * 60).toFixed(0); });

  /* ================= S10  next ================= */
  E.scene('s10', svg(`
     <g id="s10f"><rect x="370" y="548" width="340" height="104" rx="52" fill="${C.hot}"/><text x="540" y="618" text-anchor="middle" class="lbl" font-size="52" fill="#fff">+ Follow</text></g>
     <g id="s10bed"><rect x="250" y="900" width="580" height="130" rx="40" fill="${C.teal}"/><rect x="220" y="800" width="60" height="280" rx="24" fill="${C.sky}"/><rect x="800" y="900" width="60" height="180" rx="24" fill="${C.sky}"/><rect x="300" y="850" width="170" height="80" rx="36" fill="${C.pale}"/>
        <g class="lbl" fill="${C.sky}" opacity=".9"><text x="560" y="820" font-size="70">z</text><text x="620" y="760" font-size="92">z</text></g>
        <g id="s10x"><path d="M420,740 L680,1060 M680,740 L420,1060" stroke="${C.hot}" stroke-width="34" stroke-linecap="round"/></g></g>
     <g id="s10n"><rect x="120" y="1150" width="840" height="110" rx="55" fill="#fff"/><text x="540" y="1220" text-anchor="middle" class="lbl" font-size="42" fill="${C.bg}">Next: what if you skip the rest?</text></g>`), L(10, 0.0), null, { in: 'zoomout', dIn: 0.3 });
  E.pop('#s10f', L(10, 0.0)); E.to('#s10f', { scale: 1.1, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, L(10, 0.45));
  E.rise('#s10bed', T('next', 1, 0.0)); gsap.set('#s10x', { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' }); E.to('#s10x', { scale: 1, autoAlpha: 1, duration: 0.3, ease: 'back.out(2.6)' }, T('skip', 1, 0.0)); E.rise('#s10n', T('what', 1, 0.0));
})();
