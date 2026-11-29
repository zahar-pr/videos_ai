/* Film 7 — "Riding harder doesn't burn more fat."  One continuous shot of a woman on a road bike; her effort changes
   with the narration and a fuel read-out follows it. Hooks as in film 6 but four times fewer: 2 stamps, 4 hard cuts.
   Narrator: the more realistic presenter. Voice: Microsoft neural, female. */
(function () {
  const E = EHC, T = E.T, L = E.L, TL = E.TL, D = E.D, clamp = E.clamp;
  const C = { ink: '#092E39', deep: '#0C3A48', teal: '#489BB2', sky: '#8BCBDD', pale: '#EEF7FA', pink: '#FF91B8', hot: '#FF659C', cream: '#FDF7DA', gold: '#F0D46A', gold2: '#E2B93B', skin: '#F2C3A2', skin2: '#DDA381', navy: '#1C3B6E' };
  E.init({ theme: { bg: 'linear-gradient(180deg,#C9FBDD 0%,#B5E6EC 38%,#A3C8F8 62%)', ink: C.ink, dim: 'rgba(255,255,255,.6)', accent: C.hot }, logo: { variant: 'color', x: 56, y: 92, w: 190 }, captions: { y: 250, size: 60 } });
  document.head.insertAdjacentHTML('beforeend', `<style>.cap{display:none!important}
    .pc{position:absolute;left:50px;width:980px;top:232px;text-align:center;font-family:Hanken;font-weight:900;font-size:88px;line-height:1.1;letter-spacing:-.02em;text-transform:uppercase;visibility:hidden}
    .pc .w{display:inline-block;margin:0 .1em;padding:0 .05em}.pc .w.em{padding:.02em .2em;border-radius:.16em;color:#fff}
    #flash{position:absolute;left:0;top:0;width:1080px;height:1920px;background:#fff;opacity:0;z-index:6;pointer-events:none}
    .big{font-family:Hanken;font-weight:900;letter-spacing:-.03em}.ov{position:absolute;left:0;top:0;width:1080px;height:1920px;visibility:hidden}</style>`);
  const flashEl = document.createElement('div'); flashEl.id = 'flash'; document.getElementById('stage').appendChild(flashEl);
  const svg = (inner) => `<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible">${inner}</svg>`;
  const N = Math.ceil(E.dur * 30) + 2;

  /* ---------- effort over time (0 easy … 1 all-out), keyed to the narration ---------- */
  const keys = [[0, 0.86], [L(2, -0.1), 0.86], [T('cruising.', 1, 0.2), 0.2], [L(3, 0.0), 0.2], [T('climbs,', 1, 0.3), 0.56], [L(5, 0.0), 0.56], [T('sprints.', 1, 0.5), 1], [E.dur, 1]];
  const effort = (t) => { for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const a = keys[i - 1], b = keys[i]; const p = clamp((t - a[0]) / Math.max(1e-6, b[0] - a[0])); return a[1] + (b[1] - a[1]) * E.ease.io(p); } return 1; };
  const dist = new Float32Array(N), crank = new Float32Array(N);
  for (let f = 1; f < N; f++) { const I = effort(f / 30); dist[f] = dist[f - 1] + (250 + 900 * I) / 30; crank[f] = crank[f - 1] + 2 * Math.PI * (1.0 + 0.8 * I) / 30; }
  const lerpPts = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const a = pts[i - 1], b = pts[i], p = (x - a[0]) / (b[0] - a[0]); const q = (1 - Math.cos(Math.PI * p)) / 2; return a[1] + (b[1] - a[1]) * q; } return pts[pts.length - 1][1]; };
  const fatShare = (I) => lerpPts([[0, 0.8], [0.2, 0.74], [0.56, 0.5], [0.85, 0.16], [1, 0.05]], I);
  const fatRate = (I) => lerpPts([[0, 0.34], [0.2, 0.6], [0.56, 1], [0.8, 0.5], [1, 0.05]], I);

  /* ---------- the world: sky, hills, road ---------- */
  const GY = 1262;                                    // ground line (wheel bottoms)
  const cloud = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" fill="#fff" opacity=".85"><ellipse cx="0" cy="0" rx="90" ry="34"/><ellipse cx="-50" cy="-22" rx="52" ry="34"/><ellipse cx="30" cy="-32" rx="64" ry="42"/></g>`;
  const hillsFar = `<path d="M0,1040 C120,960 240,930 380,990 C520,1050 640,900 800,940 C960,980 1080,1020 1200,960 C1300,912 1360,980 1400,1040 V1210 H0 Z" fill="#9CD3DD"/>`;
  const tree = (x, s) => `<g transform="translate(${x},1150) scale(${s})"><rect x="-7" y="-10" width="14" height="60" rx="5" fill="#2F6F7F"/><ellipse cx="0" cy="-50" rx="46" ry="64" fill="#3F8FA3"/><ellipse cx="-12" cy="-64" rx="20" ry="30" fill="#58A8BA" opacity=".7"/></g>`;
  const hillsNear = `<path d="M0,1120 C160,1040 300,1090 460,1110 C640,1132 760,1040 940,1070 C1100,1096 1200,1130 1300,1120 V1220 H0 Z" fill="#6DB6CB"/>${tree(140, 0.9)}${tree(250, 1.25)}${tree(560, 1.0)}${tree(900, 1.35)}${tree(1010, 0.85)}${tree(1190, 1.1)}`;
  const BG = E.bgEl; BG.insertAdjacentHTML('beforeend', svg(`
     <g id="clouds">${cloud(180, 560, 1.1)}${cloud(700, 480, 0.8)}${cloud(1180, 620, 1.2)}${cloud(1640, 520, 0.9)}${cloud(2060, 590, 1.05)}</g>
     <g id="hf"><g>${hillsFar}</g><g transform="translate(1400,0)">${hillsFar}</g></g>
     <g id="hn"><g>${hillsNear}</g><g transform="translate(1300,0)">${hillsNear}</g></g>
     <rect x="0" y="1196" width="1080" height="30" fill="#3F8FA3"/><rect x="0" y="1218" width="1080" height="96" fill="#1B4A5A"/><rect x="0" y="1218" width="1080" height="8" fill="#2A6072"/>
     <g id="dash">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 160}" y="1286" width="84" height="9" rx="4" fill="#fff" opacity=".55"/>`).join('')}</g>
     <rect x="0" y="1314" width="1080" height="606" fill="${C.ink}"/><rect x="0" y="1314" width="1080" height="8" fill="#061F27"/>`));

  /* ---------- the rider ---------- */
  const RX = 432, RS = 1.1;                             // rider position on screen / scale
  const wheel = (id, x) => `<g transform="translate(${x},-135)"><circle r="128" fill="none" stroke="#0A2630" stroke-width="15"/><circle r="116" fill="none" stroke="${C.sky}" stroke-width="5"/>
      <g id="${id}"><g stroke="#DCEFF4" stroke-width="4" opacity=".8">${Array.from({ length: 6 }, (_, k) => `<path d="M0,0 L${(Math.cos(k * Math.PI / 3) * 114).toFixed(1)},${(Math.sin(k * Math.PI / 3) * 114).toFixed(1)}"/>`).join('')}</g>
      <rect x="-5" y="-100" width="10" height="34" rx="5" fill="${C.hot}"/><rect x="-5" y="66" width="10" height="34" rx="5" fill="${C.gold}"/></g><circle r="13" fill="#0A2630"/><circle r="5" fill="${C.sky}"/></g>`;
  E.scenesEl.insertAdjacentHTML('beforeend', svg(`
    <g id="rider" transform="translate(${RX},${GY}) scale(${RS})">
      <ellipse cx="0" cy="6" rx="330" ry="14" fill="#061F27" opacity=".35"/>
      <g id="spd" stroke="#fff" stroke-linecap="round" opacity="0"><path d="M-520,-470 h150" stroke-width="9"/><path d="M-560,-380 h210" stroke-width="7"/><path d="M-500,-250 h130" stroke-width="9"/><path d="M-590,-150 h200" stroke-width="6"/></g>
      <path id="legF_t" stroke="${C.skin2}" stroke-width="44" stroke-linecap="round" fill="none"/><path id="legF_s" stroke="${C.skin2}" stroke-width="32" stroke-linecap="round" fill="none"/><path id="legF_sh" stroke="#142C52" stroke-width="50" stroke-linecap="round" fill="none"/><g id="shoeF"></g>
      <path id="crkF" stroke="#0A2630" stroke-width="12" stroke-linecap="round"/>
      ${wheel('whR', -235)}${wheel('whF', 235)}
      <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-45,-118 L-235,-135 L-100,-336 Z" stroke="${C.hot}" stroke-width="15"/><path d="M-100,-336 L152,-332 L164,-268 L-45,-118 L-100,-336" stroke="${C.hot}" stroke-width="17"/>
        <path d="M152,-332 L164,-268 L235,-135" stroke="${C.hot}" stroke-width="15"/><path d="M-100,-336 L-112,-372" stroke="#0A2630" stroke-width="13"/><path d="M152,-332 L178,-362 L214,-362 q22,2 22,26 q0,16 -16,20" stroke="#0A2630" stroke-width="13"/>
        <path d="M-60,-272 L120,-268" stroke="#fff" stroke-width="5" opacity=".35"/></g>
      <path d="M-150,-378 q30,-16 76,-4 q10,4 4,12 h-70 q-10,0 -10,-8 z" fill="#0A2630"/>
      <circle cx="-45" cy="-118" r="34" fill="#0A2630"/><circle cx="-45" cy="-118" r="22" fill="${C.sky}"/><circle cx="-45" cy="-118" r="8" fill="#0A2630"/>
      <path id="torso" stroke="${C.hot}" stroke-width="84" stroke-linecap="round" fill="none"/><path id="stripe" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".85"/>
      <path id="neck" stroke="${C.skin2}" stroke-width="30" stroke-linecap="round" fill="none"/>
      <path id="pony" stroke="#5A3521" stroke-width="26" stroke-linecap="round" fill="none"/><path id="pony2" stroke="#7A4A2C" stroke-width="9" stroke-linecap="round" fill="none"/>
      <g id="head"><circle r="46" fill="${C.skin}"/><path d="M38,-6 q18,8 16,20 q-2,8 -14,6 z" fill="${C.skin}"/><ellipse cx="14" cy="16" rx="13" ry="9" fill="#F29C8E" opacity=".45"/>
        <path d="M-46,-4 C-50,-58 44,-66 50,-10 C30,-22 6,-26 -18,-22 C-30,-20 -40,-12 -46,-4 Z" fill="#5A3521"/>
        <path d="M-56,-10 C-60,-78 58,-84 62,-12 C40,-34 -26,-38 -56,-10 Z" fill="#fff"/><path d="M-56,-10 C-60,-78 58,-84 62,-12 C40,-34 -26,-38 -56,-10 Z" fill="${C.pink}" opacity=".9"/>
        <path d="M-30,-52 q30,-16 62,2 M-42,-34 q40,-18 92,4" stroke="${C.hot}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-8,-22 L4,34" stroke="#0A2630" stroke-width="4" opacity=".6"/>
        <ellipse cx="24" cy="-4" rx="5.5" ry="6.5" fill="#1B1B19"/><path d="M14,-18 q10,-6 20,-1" stroke="#5A3521" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path id="rmouth" stroke="#A94E58" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse id="rmouthO" cx="34" cy="24" rx="7" ry="9" fill="#7A2F35"/></g>
      <path id="armU" stroke="${C.skin}" stroke-width="27" stroke-linecap="round" fill="none"/><path id="armL" stroke="${C.skin}" stroke-width="24" stroke-linecap="round" fill="none"/><path id="sleeve" stroke="${C.hot}" stroke-width="40" stroke-linecap="round" fill="none"/>
      <circle id="hand" r="17" fill="${C.skin}"/>
      <path id="crkN" stroke="#0A2630" stroke-width="12" stroke-linecap="round"/>
      <path id="legN_t" stroke="${C.skin}" stroke-width="46" stroke-linecap="round" fill="none"/><path id="legN_s" stroke="${C.skin}" stroke-width="33" stroke-linecap="round" fill="none"/><path id="legN_sh" stroke="${C.navy}" stroke-width="54" stroke-linecap="round" fill="none"/><g id="shoeN"></g>
      <g id="sweat" fill="${C.sky}"><circle r="8"/><circle r="6"/><circle r="7"/></g>
      <g id="puff" fill="#fff"><circle r="12"/><circle r="9"/><circle r="15"/></g>
    </g>
    <g id="think"><circle cx="596" cy="610" r="12" fill="#fff"/><circle cx="632" cy="566" r="19" fill="#fff"/><rect x="560" y="330" width="470" height="210" rx="70" fill="#fff"/>
       <text x="795" y="420" text-anchor="middle" class="big" font-size="62" fill="${C.ink}">harder =</text><text x="795" y="494" text-anchor="middle" class="big" font-size="62" fill="${C.hot}">more fat?</text></g>
    <g id="nope" transform="translate(790,440) rotate(-9)"><rect x="-250" y="-110" width="500" height="220" rx="30" fill="${C.ink}" stroke="${C.hot}" stroke-width="16"/><text y="62" text-anchor="middle" class="big" font-size="180" fill="${C.hot}" style="letter-spacing:.02em">NOPE</text></g>
    <g id="chat"><rect x="590" y="560" width="300" height="140" rx="56" fill="#fff"/><path d="M640,690 l-30,54 l72,-50 z" fill="#fff"/><g id="chatdots" fill="${C.teal}"><circle cx="680" cy="630" r="15"/><circle cx="740" cy="630" r="15"/><circle cx="800" cy="630" r="15"/></g></g>
    <g id="hr" transform="translate(880,700)"><g id="hrin"><path d="M0,34 C-70,-10 -44,-70 0,-34 C44,-70 70,-10 0,34 Z" fill="${C.hot}"/></g><path d="M52,-20 v-64 m0,0 l-22,24 m22,-24 l22,24" stroke="${C.hot}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g id="inset"><path d="M768,850 L590,960" stroke="#fff" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"/><circle cx="890" cy="790" r="158" fill="${C.ink}" stroke="#fff" stroke-width="10"/>
       <clipPath id="insc"><circle cx="890" cy="790" r="150"/></clipPath><g clip-path="url(#insc)">
         ${[0, 1, 2].map((r) => `<rect x="730" y="${702 + r * 64}" width="330" height="50" rx="25" fill="#FFC4B5" opacity=".9"/>`).join('')}
         <g id="fuelp">${Array.from({ length: 16 }, () => `<circle r="13"/>`).join('')}</g>
         <g transform="translate(1000,790) scale(.5)"><path d="M0,-150 C70,-76 108,-18 108,46 A108,108 0 0 1 -108,46 C-108,-10 -66,-34 -48,-98 C-20,-66 -10,-108 0,-150 Z" fill="#FF9A80"/><path d="M0,-40 C32,0 52,24 52,60 A52,52 0 0 1 -52,60 C-52,24 -24,10 0,-40 Z" fill="${C.cream}"/></g></g>
       <rect x="736" y="950" width="308" height="60" rx="30" fill="${C.ink}"/><text x="890" y="992" text-anchor="middle" class="lbl" font-size="34" fill="#fff">inside her muscle</text></g>`));
  gsap.set(['#nope', '#chat', '#hr', '#inset'], { autoAlpha: 0, transformOrigin: '50% 50%' });
  const el = (id) => document.getElementById(id);
  const HIP = [-108, -372], BB = [-45, -118], TH = 172, SH = 170, BAR = [222, -340];
  const leg = (p, th, far) => { const px = BB[0] + 62 * Math.cos(th), py = BB[1] + 62 * Math.sin(th); const ax = px - 6, ay = py - 34;
    const dx = ax - HIP[0], dy = ay - HIP[1], d = Math.min(TH + SH - 1, Math.hypot(dx, dy)); const a = Math.atan2(dy, dx), k = Math.acos(clamp((TH * TH + d * d - SH * SH) / (2 * TH * d), -1, 1));
    const kx = HIP[0] + TH * Math.cos(a - k), ky = HIP[1] + TH * Math.sin(a - k);
    el(p + '_t').setAttribute('d', `M${HIP[0]},${HIP[1]} L${kx.toFixed(1)},${ky.toFixed(1)}`); el(p + '_s').setAttribute('d', `M${kx.toFixed(1)},${ky.toFixed(1)} L${ax.toFixed(1)},${ay.toFixed(1)}`);
    el(p + '_sh').setAttribute('d', `M${HIP[0]},${HIP[1]} L${(HIP[0] + (kx - HIP[0]) * 0.56).toFixed(1)},${(HIP[1] + (ky - HIP[1]) * 0.56).toFixed(1)}`);
    const tilt = 8 + 14 * Math.sin(th - 0.6);
    el(p === 'legN' ? 'shoeN' : 'shoeF').innerHTML = `<g transform="translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${tilt.toFixed(1)})"><rect x="-46" y="-36" width="92" height="34" rx="16" fill="${far ? '#C9D6DB' : '#fff'}"/><rect x="-46" y="-10" width="96" height="11" rx="5" fill="${far ? '#B24B74' : C.hot}"/><rect x="-22" y="-2" width="44" height="9" rx="4" fill="#0A2630"/></g>`;
    el(p === 'legN' ? 'crkN' : 'crkF').setAttribute('d', `M${BB[0]},${BB[1]} L${px.toFixed(1)},${py.toFixed(1)}`); };

  /* ---------- fuel read-out (lower left) ---------- */
  const HX = 60, HY = 1366, HW = 500;
  const curvePts = Array.from({ length: 41 }, (_, i) => { const I = i / 40; return [HX + 30 + I * (HW - 60), HY + 384 - fatRate(I) * 150]; });
  E.notesEl.insertAdjacentHTML('beforeend', svg(`<g id="hud">
     <text x="${HX}" y="${HY}" class="lbl" font-size="34" fill="${C.sky}" style="letter-spacing:.14em">HER FUEL RIGHT NOW</text>
     <text x="${HX + 4}" y="${HY + 54}" class="big" font-size="40" fill="${C.gold}">FAT</text><text x="${HX + HW - 4}" y="${HY + 54}" text-anchor="end" class="big" font-size="40" fill="${C.pink}">SUGAR</text>
     <rect x="${HX}" y="${HY + 68}" width="${HW}" height="66" rx="24" fill="${C.hot}"/><rect id="fatbar" x="${HX}" y="${HY + 68}" width="${HW * 0.5}" height="66" rx="24" fill="${C.gold}"/>
     <g id="curve"><text x="${HX}" y="${HY + 186}" class="lbl" font-size="30" fill="#fff" opacity=".7">fat burned per minute</text>
       <path d="M${HX + 20},${HY + 210} V${HY + 396} H${HX + HW - 10}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>
       <path d="M${curvePts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L')}" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
       <circle id="cdot" r="19" fill="#fff" stroke="${C.hot}" stroke-width="9"/>
       <g class="lbl" font-size="26" fill="#fff" opacity=".75"><text x="${HX + 30}" y="${HY + 430}">easy</text><text x="${HX + HW / 2 + 16}" y="${HY + 430}" text-anchor="middle">moderate</text><text x="${HX + HW - 14}" y="${HY + 430}" text-anchor="end">all-out</text></g>
       <g id="peak" transform="translate(${(HX + 30 + 0.56 * (HW - 60) + 128).toFixed(0)},${HY + 262}) rotate(-6)"><rect x="-92" y="-42" width="184" height="78" rx="20" fill="${C.hot}"/><text y="18" text-anchor="middle" class="big" font-size="54" fill="#fff">PEAK</text></g></g>
     <text x="${HX}" y="${HY + 478}" class="lbl" font-size="21" fill="#fff" opacity=".5">Source: ${D.source}.</text><text x="${HX}" y="${HY + 506}" class="lbl" font-size="21" fill="#fff" opacity=".5">Fuel used during the ride, not fat lost over time.</text></g>`));
  gsap.set(['#hud', '#curve'], { autoAlpha: 0 }); gsap.set('#peak', { autoAlpha: 0, transformOrigin: '50% 50%' });

  /* ---------- narrator ---------- */
  const NX = 810;
  const pr = E.RealPresenter({ x: NX, scale: 1.28, dy: 170, jacket1: '#FF8DB6', jacket2: '#E7528A', trim: '#FFFFFF', tee: '#FFFFFF',
    looks: [{ t0: T('Watch', 1, 0), t1: L(2, 1.6), x: -6, y: -5 }, { t0: L(3, 0), t1: L(3, 1.6), x: -6, y: -5 }, { t0: L(4, 2.0), t1: L(4, 3.2), x: -7, y: 1 }, { t0: L(5, 0), t1: L(5, 1.2), x: -6, y: -5 }] });
  const pw = document.createElement('div'); pw.style.cssText = `position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:${NX}px 1920px`; E.presenterEl.appendChild(pw); pw.appendChild(pr.el);

  /* ---------- the few hooks: 2 stamps, 4 hard cuts ---------- */
  const shakes = [], flashes = []; const slam = (t, amp) => { shakes.push({ t, amp }); flashes.push(t); };
  const tNope = T("doesn't.", 1, -0.08), tPeak = T('peaks', 1, -0.05);
  const cutIn = TL(5, 'And', 1, -0.04), cutOut = TL(5, 'Fat', 1, -0.04), cutSum = L(6, -0.04), cutCta = L(7, -0.04);
  E.tl.set('#nope', { autoAlpha: 1, scale: 2.6 }, tNope); E.tl.to('#nope', { scale: 1, duration: 0.15, ease: 'power4.in' }, tNope); slam(tNope + 0.15, 26);
  E.to(['#think', '#nope'], { autoAlpha: 0, y: -60, duration: 0.25, ease: 'power2.in' }, T('Watch', 1, 0.05));
  E.tl.fromTo('#hud', { autoAlpha: 0, x: -80 }, { autoAlpha: 1, x: 0, duration: 0.4, ease: 'back.out(1.5)', immediateRender: false }, T('Watch', 1, 0.05));
  E.tl.set('#chat', { autoAlpha: 1, scale: 0 }, T('chat', 1, -0.2)); E.to('#chat', { scale: 1, duration: 0.3, ease: 'back.out(2)' }, T('chat', 1, -0.2)); E.to('#chat', { autoAlpha: 0, duration: 0.2 }, TL(2, 'And', 1, -0.1));
  E.tl.set('#inset', { autoAlpha: 1, scale: 0 }, TL(2, 'And', 1, 0.0)); E.to('#inset', { scale: 1, duration: 0.35, ease: 'back.out(1.7)' }, TL(2, 'And', 1, 0.0));
  E.to('#inset', { autoAlpha: 0, duration: 0.2 }, L(3, 0.2)); E.tl.set('#hr', { autoAlpha: 1, scale: 0 }, T('heart', 1, -0.1)); E.to('#hr', { scale: 1, duration: 0.3, ease: 'back.out(2)' }, T('heart', 1, -0.1)); E.to('#hr', { autoAlpha: 0, duration: 0.2 }, TL(3, 'and', 1, 0.0));
  E.tl.set('#inset', { autoAlpha: 1, scale: 0 }, TL(3, 'and', 1, 0.1)); E.to('#inset', { scale: 1, duration: 0.35, ease: 'back.out(1.7)' }, TL(3, 'and', 1, 0.1)); E.to('#inset', { autoAlpha: 0, duration: 0.2 }, L(4, 0.0));
  E.to('#curve', { autoAlpha: 1, duration: 0.3 }, L(4, 0.0));
  E.tl.set('#peak', { autoAlpha: 1, scale: 2.6 }, tPeak); E.tl.to('#peak', { scale: 1, duration: 0.15, ease: 'power4.in' }, tPeak); slam(tPeak + 0.15, 22);
  E.tl.set('#inset', { autoAlpha: 1, scale: 1 }, cutOut);

  // overlays for the hard cuts
  const ov = (id, html, bg) => { const d = document.createElement('div'); d.className = 'ov'; d.id = id; d.style.background = bg; d.innerHTML = svg(html); E.scenesEl.appendChild(d); return d; };
  const rays = `<g opacity=".5" stroke="#fff" stroke-width="14" stroke-linecap="round">${Array.from({ length: 18 }, (_, k) => { const a = k * 20 * Math.PI / 180; return `<path d="M${540 + Math.cos(a) * 420},${1250 + Math.sin(a) * 420} L${540 + Math.cos(a) * 1300},${1250 + Math.sin(a) * 1300}"/>`; }).join('')}</g>`;
  const ovSurprise = ov('ovS', rays, C.cream);
  const card = (id, y, col, title, sub, icon, ink) => `<g id="${id}"><rect x="70" y="${y}" width="940" height="300" rx="56" fill="${col}"/><text x="130" y="${y + 120}" class="big" font-size="96" fill="${ink}">${title}</text><text x="130" y="${y + 214}" class="lbl" font-size="54" fill="${ink}">${sub}</text><g transform="translate(860,${y + 150})">${icon}</g></g>`;
  const drop = `<path d="M0,-84 c44,60 68,94 68,130 a68,68 0 0 1 -136,0 c0,-36 24,-70 68,-130 z" fill="${C.ink}"/><ellipse cx="-22" cy="40" rx="12" ry="22" fill="#fff" opacity=".35"/>`;
  const cubes = `<g fill="#fff"><rect x="-74" y="-10" width="72" height="72" rx="14"/><rect x="6" y="-10" width="72" height="72" rx="14"/><rect x="-34" y="-86" width="72" height="72" rx="14"/></g>`;
  const ovSum = ov('ovSum', card('sumA', 470, C.gold, 'EASY RIDE', 'runs mostly on fat', drop, C.ink) + card('sumB', 800, C.hot, 'HARD RIDE', 'runs mostly on sugar', cubes, '#fff') +
    `<g id="sumC"><rect x="150" y="1136" width="780" height="120" rx="60" fill="${C.ink}"/><text x="540" y="1216" text-anchor="middle" class="big" font-size="62" fill="#fff">different fuel, not better</text></g>`, C.cream);
  ovSum.style.height = '1314px';
  gsap.set(['#sumA', '#sumB', '#sumC'], { autoAlpha: 0, transformOrigin: '50% 50%' });
  E.tl.set('#sumA', { autoAlpha: 1, scale: 0.6 }, cutSum); E.to('#sumA', { scale: 1, duration: 0.22, ease: 'back.out(2)' }, cutSum);
  E.tl.set('#sumB', { autoAlpha: 1, scale: 0.6 }, TL(6, 'And', 1, 0.0)); E.to('#sumB', { scale: 1, duration: 0.22, ease: 'back.out(2)' }, TL(6, 'And', 1, 0.0));
  E.tl.set('#sumC', { autoAlpha: 1, scale: 0.5 }, TL(6, 'They', 1, 0.0)); E.to('#sumC', { scale: 1, duration: 0.25, ease: 'back.out(2.2)' }, TL(6, 'They', 1, 0.0));
  const ovCta = ov('ovCta', `<g id="ctaB"><rect x="230" y="560" width="620" height="170" rx="85" fill="${C.hot}"/><text x="540" y="678" text-anchor="middle" class="big" font-size="104" fill="#fff">+ FOLLOW</text></g>
     <g id="ctaN"><rect x="130" y="810" width="820" height="250" rx="50" fill="#fff"/><text x="540" y="906" text-anchor="middle" class="lbl" font-size="40" fill="${C.teal}" style="letter-spacing:.1em">NEXT</text><text x="540" y="1000" text-anchor="middle" class="big" font-size="76" fill="${C.ink}">Which ride to pick</text></g>
     <g id="ctaC"><path d="M0,0 l0,86 l24,-22 l18,40 l20,-9 l-18,-40 l32,-2 z" fill="#fff" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/></g>`, C.ink);
  ovCta.style.height = '1314px'; gsap.set(['#ctaB', '#ctaN'], { transformOrigin: '50% 50%' }); gsap.set('#ctaC', { x: 980, y: 1200 });
  E.tl.set('#ctaB', { scale: 0.3 }, cutCta); E.to('#ctaB', { scale: 1, duration: 0.25, ease: 'back.out(2.2)' }, cutCta); E.to('#ctaC', { x: 700, y: 670, duration: 0.45, ease: 'power3.out' }, cutCta + 0.15);
  E.to('#ctaB', { scale: 0.92, duration: 0.08, yoyo: true, repeat: 1 }, cutCta + 0.62); flashes.push(cutCta + 0.66);
  E.tl.from('#ctaN', { y: 200, autoAlpha: 0, duration: 0.3, ease: 'back.out(1.6)' }, TL(7, 'next', 1, 0.0));
  const cutsList = [cutIn, cutOut, cutSum, cutCta];
  window.__sfx = { cuts: cutsList, slams: [tNope + 0.15, tPeak + 0.15], pops: [] };

  /* ---------- captions (punch style of film 6, a little calmer) ---------- */
  const chunks = []; let cur = null;
  D.words.forEach((w) => { if (!cur || cur.line !== w.line || cur.chunk !== w.chunk) { cur = { line: w.line, chunk: w.chunk, words: [] }; chunks.push(cur); } cur.words.push(w); });
  chunks.forEach((c, i) => { c.s = c.words[0].s - 0.05; const n = chunks[i + 1]; c.e = n ? Math.min(n.words[0].s - 0.05, c.words[c.words.length - 1].e + 0.6) : c.words[c.words.length - 1].e + 0.8;
    const d = document.createElement('div'); d.className = 'pc'; c.el = d;
    c.words.forEach((w) => { const s = document.createElement('span'); s.className = 'w' + (w.em ? ' em' : ''); s.textContent = w.w.replace(/[.,]$/, ''); w.el2 = s; d.appendChild(s); d.appendChild(document.createTextNode(' ')); });
    E.captionsEl.appendChild(d); });

  /* ---------- per frame ---------- */
  const fuelDots = Array.from(document.querySelectorAll('#fuelp circle')); const logoImg = E.logoEl.querySelector('img'); let lastLogo = 'color';
  E.onFrame((t) => {
    const f = Math.min(N - 1, Math.round(t * 30)), I = effort(t), d = dist[f], th = crank[f];
    // world
    el('clouds').setAttribute('transform', `translate(${(-((d * 0.03) % 1100)).toFixed(1)} 0)`); el('hf').setAttribute('transform', `translate(${(-((d * 0.1) % 1400)).toFixed(1)} 0)`);
    el('hn').setAttribute('transform', `translate(${(-((d * 0.28) % 1300)).toFixed(1)} 0)`); el('dash').setAttribute('transform', `translate(${(-(d % 160)).toFixed(1)} 0)`);
    // bike + body
    const wa = (d / 135) * 180 / Math.PI; el('whR').setAttribute('transform', `rotate(${(wa % 360).toFixed(1)})`); el('whF').setAttribute('transform', `rotate(${((wa + 40) % 360).toFixed(1)})`);
    leg('legF', th + Math.PI, true); leg('legN', th, false);
    const bob = Math.sin(th * 2) * (2 + 5 * I), ang = (54 - 17 * I) * Math.PI / 180, TL2 = 218;
    const sx = HIP[0] + TL2 * Math.cos(ang), sy = HIP[1] - TL2 * Math.sin(ang) + bob;
    el('torso').setAttribute('d', `M${HIP[0] + 8},${HIP[1] - 16} L${sx.toFixed(1)},${sy.toFixed(1)}`); el('stripe').setAttribute('d', `M${(HIP[0] + 40).toFixed(1)},${(HIP[1] - 78).toFixed(1)} L${(sx - 34).toFixed(1)},${(sy + 20).toFixed(1)}`);
    const hx = sx + 58, hy = sy - 60; el('neck').setAttribute('d', `M${(sx + 16).toFixed(1)},${(sy - 20).toFixed(1)} L${(hx - 12).toFixed(1)},${(hy + 22).toFixed(1)}`);
    el('head').setAttribute('transform', `translate(${hx.toFixed(1)},${hy.toFixed(1)}) rotate(${(8 - 6 * I + Math.sin(th) * 1.5).toFixed(1)})`);
    const sway = Math.sin(t * (6 + 8 * I)) * (8 + 16 * I), px2 = hx - 150 - 40 * I, py2 = hy + 26 - 30 * I + sway;
    el('pony').setAttribute('d', `M${(hx - 40).toFixed(1)},${(hy - 2).toFixed(1)} Q${(hx - 96).toFixed(1)},${(hy - 12 - 10 * I).toFixed(1)} ${px2.toFixed(1)},${py2.toFixed(1)}`);
    el('pony2').setAttribute('d', `M${(hx - 50).toFixed(1)},${(hy - 6).toFixed(1)} Q${(hx - 98).toFixed(1)},${(hy - 18 - 10 * I).toFixed(1)} ${(px2 + 22).toFixed(1)},${(py2 - 6).toFixed(1)}`);
    const ex = (sx + BAR[0]) / 2 + 6, ey = (sy + BAR[1]) / 2 + 34 - 14 * I;
    el('sleeve').setAttribute('d', `M${sx.toFixed(1)},${sy.toFixed(1)} L${(sx + (ex - sx) * 0.42).toFixed(1)},${(sy + (ey - sy) * 0.42).toFixed(1)}`);
    el('armU').setAttribute('d', `M${sx.toFixed(1)},${sy.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}`); el('armL').setAttribute('d', `M${ex.toFixed(1)},${ey.toFixed(1)} L${BAR[0]},${BAR[1]}`); el('hand').setAttribute('transform', `translate(${BAR[0]},${BAR[1]})`);
    const hard = clamp((I - 0.62) / 0.3); el('rmouth').setAttribute('d', `M22,22 q10,${(8 - 6 * hard).toFixed(1)} 18,-2`); el('rmouth').style.opacity = 1 - hard; el('rmouthO').style.opacity = hard;
    el('spd').setAttribute('opacity', (0.75 * clamp((I - 0.45) / 0.4)).toFixed(2)); el('spd').setAttribute('transform', `translate(${(-((t * 900) % 260)).toFixed(0)} 0)`);
    Array.from(el('sweat').children).forEach((c, i) => { const ph = ((t * 1.6 + i * 0.37) % 1); c.setAttribute('cx', (hx - 30 - ph * 230).toFixed(1)); c.setAttribute('cy', (hy - 10 + ph * ph * 120 + i * 12).toFixed(1)); c.setAttribute('opacity', (hard * (1 - ph)).toFixed(2)); });
    Array.from(el('puff').children).forEach((c, i) => { const ph = ((t * 2.2 + i * 0.33) % 1); c.setAttribute('cx', (hx + 70 + ph * 70).toFixed(1)); c.setAttribute('cy', (hy + 26 - ph * 30 + i * 6).toFixed(1)); c.setAttribute('opacity', (0.7 * hard * (1 - ph)).toFixed(2)); });
    // small annotations
    el('hrin').setAttribute('transform', `scale(${(1 + 0.16 * Math.max(0, Math.sin(t * (9 + 10 * I)))).toFixed(3)})`);
    Array.from(el('chatdots').children).forEach((c, i) => c.setAttribute('cy', (630 - 10 * Math.max(0, Math.sin(t * 9 - i * 0.9))).toFixed(1)));
    const fs = fatShare(I);
    fuelDots.forEach((c, i) => { const ph = ((t * (0.5 + 0.7 * I) + i / 16) % 1); c.setAttribute('cx', (740 + ph * 240).toFixed(1)); c.setAttribute('cy', (727 + (i % 3) * 64 + Math.sin(ph * 9 + i) * 6).toFixed(1));
      c.setAttribute('fill', E.rnd(i * 7 + 1) < fs ? C.gold : C.hot); c.setAttribute('opacity', (ph > 0.86 ? (1 - ph) / 0.14 : 1).toFixed(2)); });
    // fuel read-out
    el('fatbar').setAttribute('width', (HW * Math.max(0.1, fs)).toFixed(1));
    el('cdot').setAttribute('cx', (HX + 30 + I * (HW - 60)).toFixed(1)); el('cdot').setAttribute('cy', (HY + 384 - fatRate(I) * 150).toFixed(1));
    // hard cuts
    const inS = t >= cutIn && t < cutOut, inSum = t >= cutSum && t < cutCta, inCta = t >= cutCta;
    ovSurprise.style.visibility = inS ? 'visible' : 'hidden'; ovSum.style.visibility = inSum ? 'visible' : 'hidden'; ovCta.style.visibility = inCta ? 'visible' : 'hidden';
    E.notesEl.style.visibility = inS ? 'hidden' : 'visible';
    const lg = inCta ? 'white' : 'color'; if (lg !== lastLogo) { lastLogo = lg; logoImg.src = '../../brand/' + (lg === 'white' ? 'logo-white.svg' : 'logo-full.svg'); }
    let sx2 = 0, sy2 = 0; for (const s of shakes) { const dd = t - s.t; if (dd >= 0 && dd < 0.4) { const a = s.amp * Math.exp(-dd / 0.09); sx2 += a * Math.sin(dd * 95); sy2 += a * 0.7 * Math.cos(dd * 78); } }
    let lastCut = -9; for (const c of cutsList) if (c <= t) lastCut = c; const dc = t - lastCut, punch = 0.1 * Math.exp(-dc / 0.07);
    E.scenesEl.style.transformOrigin = '540px 800px'; E.scenesEl.style.transform = `translate(${sx2.toFixed(1)}px,${sy2.toFixed(1)}px) scale(${(1 + punch).toFixed(4)})`;
    let fl = 0; for (const x of flashes) { const dd = t - x; if (dd >= 0 && dd < 0.13) fl = Math.max(fl, 0.5 * (1 - dd / 0.13)); } flashEl.style.opacity = fl.toFixed(3);
    pw.style.transform = inS ? `translate(${540 - NX}px,${(-150 + 40 * Math.exp(-dc / 0.06)).toFixed(1)}px) scale(${(1.55 * (1 + 0.07 * Math.exp(-dc / 0.08))).toFixed(4)})` : `translate(0px,${(dc < 0.4 && lastCut === cutOut ? 30 * Math.exp(-dc / 0.06) : 0).toFixed(1)}px) scale(1)`;
    // captions
    const capInk = inCta ? '#fff' : C.ink;
    for (const k of chunks) { const on = t >= k.s && t < k.e; k.el.style.visibility = on ? 'visible' : 'hidden'; if (!on) continue; k.el.style.color = capInk; k.el.style.top = (inS ? 300 : 232) + 'px';
      k.words.forEach((w) => { const p = clamp((t - (w.s - 0.04)) / 0.14), q = p <= 0 ? 0 : E.ease.back(p); const e2 = w.el2; e2.style.opacity = p > 0 ? 1 : 0; e2.style.transform = `scale(${(0.6 + 0.4 * q).toFixed(3)}) rotate(${w.em ? -2 : 0}deg)`; if (w.em) e2.style.background = C.hot; }); }
  });
})();
