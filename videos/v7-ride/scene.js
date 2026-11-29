/* Film 7 (second version) — "Riding harder doesn't burn more fat."
   A woman rides a road bike inside a clean panel; her effort follows the narration. The page colour, a big fuel bar
   and a flame show what her muscles are burning. Flat presenter in the clinic's avatar style. Hooks: 2 stamps, 4 cuts. */
(function () {
  const E = EHC, T = E.T, L = E.L, TL = E.TL, D = E.D, clamp = E.clamp;
  const C = { ink: '#092E39', teal: '#489BB2', sky: '#8BCBDD', pale: '#EEF7FA', pink: '#FF91B8', hot: '#FF659C', cream: '#FDF7DA', gold: '#F0D46A', gold2: '#E2B93B', skin: '#FFD0C0', shade: '#FF9A80', navy: '#1C3B6E' };
  E.init({ theme: { bg: '#C9FBDD', ink: C.ink, dim: 'rgba(9,46,57,.55)', accent: C.hot }, logo: { variant: 'color', x: 56, y: 92, w: 190 }, captions: { y: 250, size: 60 } });
  document.head.insertAdjacentHTML('beforeend', `<style>.cap{display:none!important}
    .pc{position:absolute;left:50px;width:980px;top:226px;text-align:center;font-family:Hanken;font-weight:900;font-size:86px;line-height:1.1;letter-spacing:-.02em;text-transform:uppercase;visibility:hidden;color:${C.ink}}
    .pc .w{display:inline-block;margin:0 .1em;padding:0 .05em}.pc .w.em{padding:.02em .2em;border-radius:.16em;color:#fff;background:${C.hot}}
    #flash{position:absolute;left:0;top:0;width:1080px;height:1920px;background:#fff;opacity:0;z-index:6;pointer-events:none}
    .big{font-family:Hanken;font-weight:900;letter-spacing:-.03em}.zone{position:absolute;left:0;top:0;width:1080px;height:1920px}</style>`);
  const flashEl = document.createElement('div'); flashEl.id = 'flash'; document.getElementById('stage').appendChild(flashEl);
  const svg = (inner, style) => `<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible;${style || ''}">${inner}</svg>`;
  const N = Math.ceil(E.dur * 30) + 2, el = (id) => document.getElementById(id);

  /* ---------- effort over time, keyed to the narration (0 easy … 1 all-out) ---------- */
  const tPush = L(3, 0.0), tSprint = L(5, 0.0), tSum = L(6, -0.04), tCta = L(7, -0.04);
  const keys = [[0, 0.5], [L(2, 0.3), 0.5], [T('cruising.', 1, 0.3), 0.2], [tPush, 0.2], [T('jumps,', 1, 0.2), 0.56], [tSprint, 0.56], [T('sprints.', 1, 0.5), 1], [E.dur, 1]];
  const effort = (t) => { for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const a = keys[i - 1], b = keys[i]; return a[1] + (b[1] - a[1]) * E.ease.io(clamp((t - a[0]) / Math.max(1e-6, b[0] - a[0]))); } return 1; };
  const dist = new Float32Array(N), crank = new Float32Array(N);
  for (let f = 1; f < N; f++) { const I = effort(f / 30); dist[f] = dist[f - 1] + (260 + 950 * I) / 30; crank[f] = crank[f - 1] + 2 * Math.PI * (1.0 + 0.85 * I) / 30; }
  const lerpPts = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const a = pts[i - 1], b = pts[i], p = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * p)) / 2; } return pts[pts.length - 1][1]; };
  const fatShare = (I) => lerpPts([[0, 0.8], [0.2, 0.76], [0.56, 0.5], [0.85, 0.16], [1, 0.06]], I);
  const fatRate = (I) => lerpPts([[0, 0.4], [0.2, 0.58], [0.56, 1], [0.8, 0.45], [1, 0.1]], I);

  /* ---------- page colour per effort zone (the cuts) ---------- */
  const zones = [['zEasy', 'linear-gradient(170deg,#C9FBDD 0%,#B3E3EC 55%,#9DBEFB 100%)'], ['zMod', 'linear-gradient(170deg,#FDF7DA 0%,#F9E9A8 60%,#F0D46A 100%)'], ['zHard', 'linear-gradient(170deg,#FFE0EC 0%,#FFB5D0 55%,#FF8DB6 100%)']];
  zones.forEach(([id, bg]) => { const d = document.createElement('div'); d.className = 'zone'; d.id = id; d.style.background = bg; E.bgEl.appendChild(d); });

  /* ---------- the ride panel ---------- */
  const PX = 40, PY = 480, PW = 1000, PH = 800, GY = 1196;          // panel rect, ground line
  const hill = (w, h, col) => `<path d="M0,${GY} C${w * 0.12},${GY - h} ${w * 0.3},${GY - h * 1.1} ${w * 0.45},${GY - h * 0.5} C${w * 0.6},${GY - h * 0.1} ${w * 0.75},${GY - h * 0.9} ${w * 0.9},${GY - h * 0.6} C${w * 0.96},${GY - h * 0.45} ${w},${GY - h * 0.2} ${w},${GY} Z" fill="${col}"/>`;
  const cloud = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" fill="#fff"><ellipse rx="92" ry="32"/><ellipse cx="-46" cy="-22" rx="50" ry="32"/><ellipse cx="34" cy="-30" rx="62" ry="40"/></g>`;
  const wheel = (id, x) => `<g transform="translate(${x},-132)"><circle r="124" fill="#fff" opacity=".5"/><circle r="124" fill="none" stroke="${C.ink}" stroke-width="18"/>
      <g id="${id}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity=".55">${Array.from({ length: 4 }, (_, k) => `<path d="M${(-Math.cos(k * Math.PI / 4) * 114).toFixed(1)},${(-Math.sin(k * Math.PI / 4) * 114).toFixed(1)} L${(Math.cos(k * Math.PI / 4) * 114).toFixed(1)},${(Math.sin(k * Math.PI / 4) * 114).toFixed(1)}"/>`).join('')}</g>
      <circle r="15" fill="${C.ink}"/></g>`;
  E.scenesEl.insertAdjacentHTML('beforeend', svg(`
    <clipPath id="pclip"><rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="56"/></clipPath>
    <g clip-path="url(#pclip)">
      <rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="#F4FBFD"/>
      <g id="clouds">${cloud(160, 640, 1)}${cloud(620, 590, 0.75)}${cloud(1160, 660, 1.1)}${cloud(1640, 600, 0.85)}</g>
      <g id="hf"><g>${hill(1300, 250, '#CDEBF1')}</g><g transform="translate(1300,0)">${hill(1300, 250, '#CDEBF1')}</g></g>
      <g id="hn"><g>${hill(1100, 130, '#A9DCE6')}</g><g transform="translate(1100,0)">${hill(1100, 130, '#A9DCE6')}</g></g>
      <rect x="${PX}" y="${GY}" width="${PW}" height="${PY + PH - GY}" fill="#174352"/><rect x="${PX}" y="${GY}" width="${PW}" height="9" fill="#2A6072"/>
      <g id="dash">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 170}" y="${GY + 24}" width="90" height="10" rx="5" fill="#fff" opacity=".6"/>`).join('')}</g>
      <g id="spd" stroke="${C.ink}" stroke-linecap="round" opacity="0"><path d="M60,760 h170" stroke-width="10"/><path d="M30,880 h240" stroke-width="8"/><path d="M80,1010 h150" stroke-width="10"/><path d="M40,1110 h210" stroke-width="7"/></g>
      <g id="rider" transform="translate(500,${GY - 4}) scale(0.86)">
        <ellipse cx="0" cy="8" rx="320" ry="13" fill="#061F27" opacity=".3"/>
        <path id="legF_t" stroke="#E9B5A2" stroke-width="42" stroke-linecap="round" fill="none"/><path id="legF_s" stroke="#E9B5A2" stroke-width="30" stroke-linecap="round" fill="none"/><path id="legF_sh" stroke="#142C52" stroke-width="50" stroke-linecap="round" fill="none"/><g id="shoeF"></g>
        <path id="crkF" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
        ${wheel('whR', -232)}${wheel('whF', 232)}
        <g fill="none" stroke="${C.hot}" stroke-linecap="round" stroke-linejoin="round" stroke-width="17"><path d="M-44,-116 L-232,-132 L-98,-330 Z"/><path d="M-98,-330 L150,-326 L162,-264 L-44,-116 Z"/><path d="M150,-326 L162,-264 L232,-132"/></g>
        <path d="M-98,-330 L-110,-368" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><rect x="-158" y="-388" width="96" height="22" rx="11" fill="${C.ink}"/>
        <path d="M150,-326 L176,-356 L214,-356 q22,2 22,26 q0,16 -16,20" fill="none" stroke="${C.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-44" cy="-116" r="33" fill="${C.ink}"/><circle cx="-44" cy="-116" r="19" fill="${C.sky}"/>
        <path id="torso" stroke="#fff" stroke-width="80" stroke-linecap="round" fill="none"/><path id="stripe" stroke="${C.hot}" stroke-width="16" stroke-linecap="round" fill="none"/>
        <circle cx="-104" cy="-374" r="44" fill="${C.navy}"/>
        <path id="pony" stroke="#7A4526" stroke-width="30" stroke-linecap="round" fill="none"/>
        <g id="head"><circle r="62" fill="${C.skin}"/><path d="M54,-2 q20,8 16,22 q-4,8 -18,4 z" fill="${C.skin}"/><rect x="2" y="12" width="34" height="19" rx="9.5" fill="${C.shade}" opacity=".85"/>
          <path d="M-62,2 C-66,-70 60,-78 64,-8 C40,-26 6,-30 -22,-26 C-40,-22 -54,-12 -62,2 Z" fill="#7A4526"/>
          <path d="M-70,-8 C-74,-92 72,-98 76,-12 C50,-40 -34,-46 -70,-8 Z" fill="${C.hot}"/><path d="M-44,-58 q44,-22 94,4" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/>
          <ellipse cx="34" cy="-4" rx="7" ry="9" fill="#1B1B19"/><path d="M22,-24 q12,-8 24,-1" stroke="#7A4526" stroke-width="7" fill="none" stroke-linecap="round"/>
          <path id="rmouth" stroke="#A8433A" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse id="rmouthO" cx="44" cy="30" rx="9" ry="12" fill="#A8433A"/></g>
        <path id="armU" stroke="${C.skin}" stroke-width="26" stroke-linecap="round" fill="none"/><path id="armL" stroke="${C.skin}" stroke-width="24" stroke-linecap="round" fill="none"/><path id="sleeve" stroke="#fff" stroke-width="42" stroke-linecap="round" fill="none"/>
        <circle id="hand" r="18" fill="${C.skin}"/>
        <path id="crkN" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
        <path id="legN_t" stroke="${C.skin}" stroke-width="44" stroke-linecap="round" fill="none"/><path id="legN_s" stroke="${C.skin}" stroke-width="31" stroke-linecap="round" fill="none"/><path id="legN_sh" stroke="${C.navy}" stroke-width="54" stroke-linecap="round" fill="none"/><g id="shoeN"></g>
        <g id="sweat" fill="${C.sky}"><circle r="9"/><circle r="7"/><circle r="8"/></g>
      </g>
    </g>
    <g id="chip" transform="translate(${PX + 36},${PY + 36})"><rect width="330" height="84" rx="42" fill="${C.ink}"/><text id="chipT" x="165" y="57" text-anchor="middle" class="big" font-size="46" fill="#fff" style="letter-spacing:.04em">EASY PACE</text></g>
    <g id="think"><circle cx="640" cy="716" r="10" fill="${C.ink}"/><circle cx="668" cy="690" r="16" fill="${C.ink}"/><rect x="650" y="504" width="364" height="170" rx="58" fill="${C.ink}"/>
       <text x="832" y="576" text-anchor="middle" class="big" font-size="50" fill="#fff">harder =</text><text x="832" y="636" text-anchor="middle" class="big" font-size="50" fill="${C.pink}">more fat?</text></g>
    <g id="nope" transform="translate(800,600) rotate(-9) scale(.86)"><rect x="-240" y="-104" width="480" height="208" rx="30" fill="#fff" stroke="${C.hot}" stroke-width="18"/><text y="60" text-anchor="middle" class="big" font-size="172" fill="${C.hot}" style="letter-spacing:.02em">NOPE</text></g>
    <g id="chat"><rect x="700" y="540" width="260" height="124" rx="52" fill="${C.ink}"/><path d="M736,650 l-44,54 l82,-50 z" fill="${C.ink}"/><g id="chatdots" fill="#fff"><circle cx="776" cy="602" r="14"/><circle cx="830" cy="602" r="14"/><circle cx="884" cy="602" r="14"/></g></g>
    <g id="peak" transform="translate(846,596) rotate(-7)"><rect x="-190" y="-104" width="380" height="208" rx="30" fill="${C.ink}" stroke="${C.hot}" stroke-width="14"/><text y="-36" text-anchor="middle" class="big" font-size="50" fill="#fff" style="letter-spacing:.06em">FAT BURN</text><text y="72" text-anchor="middle" class="big" font-size="116" fill="${C.hot}">PEAK</text></g>
    <text id="src" x="${PX + 36}" y="${PY + PH - 22}" class="lbl" font-size="21" fill="#fff" opacity=".7">Source: Achten et al., MSSE 2002 · fuel used during the ride, not fat lost over time</text>
    <g id="hr" transform="translate(860,620)"><g id="hrin"><path d="M0,40 C-84,-12 -52,-84 0,-40 C52,-84 84,-12 0,40 Z" fill="${C.hot}"/></g></g>`));
  gsap.set(['#nope', '#chat', '#hr', '#peak'], { autoAlpha: 0, transformOrigin: '50% 50%' });
  const HIP = [-104, -368], BB = [-44, -116], TH = 170, SH = 168, BAR = [222, -334];
  const leg = (p, th, far) => { const px = BB[0] + 60 * Math.cos(th), py = BB[1] + 60 * Math.sin(th); const ax = px - 6, ay = py - 36;
    const dx = ax - HIP[0], dy = ay - HIP[1], d = Math.min(TH + SH - 1, Math.hypot(dx, dy)); const a = Math.atan2(dy, dx), k = Math.acos(clamp((TH * TH + d * d - SH * SH) / (2 * TH * d), -1, 1));
    const kx = HIP[0] + TH * Math.cos(a - k), ky = HIP[1] + TH * Math.sin(a - k);
    el(p + '_t').setAttribute('d', `M${HIP[0]},${HIP[1]} L${kx.toFixed(1)},${ky.toFixed(1)}`); el(p + '_s').setAttribute('d', `M${kx.toFixed(1)},${ky.toFixed(1)} L${ax.toFixed(1)},${ay.toFixed(1)}`);
    el(p + '_sh').setAttribute('d', `M${HIP[0]},${HIP[1]} L${(HIP[0] + (kx - HIP[0]) * 0.6).toFixed(1)},${(HIP[1] + (ky - HIP[1]) * 0.6).toFixed(1)}`);
    el(p === 'legN' ? 'shoeN' : 'shoeF').innerHTML = `<g transform="translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${(6 + 12 * Math.sin(th - 0.6)).toFixed(1)})"><rect x="-22" y="-62" width="34" height="30" rx="8" fill="#fff"/><rect x="-46" y="-38" width="94" height="36" rx="17" fill="${far ? '#0E3F4E' : C.ink}"/><rect x="-24" y="-2" width="48" height="9" rx="4" fill="${C.ink}"/></g>`;
    el(p === 'legN' ? 'crkN' : 'crkF').setAttribute('d', `M${BB[0]},${BB[1]} L${px.toFixed(1)},${py.toFixed(1)}`); };

  /* ---------- fuel card (bottom left) ---------- */
  const FX = 50, FY = 1340, FW = 540;
  const flame = `<path d="M0,-150 C70,-76 108,-18 108,46 A108,108 0 0 1 -108,46 C-108,-10 -66,-34 -48,-98 C-20,-66 -10,-108 0,-150 Z" fill="#FF8A5C"/><path d="M0,-40 C32,0 52,24 52,60 A52,52 0 0 1 -52,60 C-52,24 -24,10 0,-40 Z" fill="${C.gold}"/>`;
  E.notesEl.insertAdjacentHTML('beforeend', svg(`<g id="fuel">
     <rect x="${FX}" y="${FY}" width="${FW}" height="440" rx="48" fill="#fff"/>
     <text x="${FX + 36}" y="${FY + 62}" class="lbl" font-size="34" fill="${C.teal}" style="letter-spacing:.14em">HER FUEL RIGHT NOW</text>
     <rect x="${FX + 36}" y="${FY + 86}" width="${FW - 72}" height="96" rx="30" fill="${C.hot}"/><rect id="fatbar" x="${FX + 36}" y="${FY + 86}" width="200" height="96" rx="30" fill="${C.gold}"/>
     <text id="fatlab" x="${FX + 62}" y="${FY + 151}" class="big" font-size="52" fill="${C.ink}">FAT</text><text id="suglab" x="${FX + FW - 62}" y="${FY + 151}" text-anchor="end" class="big" font-size="52" fill="#fff">SUGAR</text>
     <g id="burn"><text x="${FX + 36}" y="${FY + 268}" class="big" font-size="54" fill="${C.ink}">FAT BURN</text><text x="${FX + 36}" y="${FY + 318}" class="lbl" font-size="32" fill="${C.teal}">per minute</text>
       <g transform="translate(${FX + FW - 110},${FY + 262})"><g id="flameG">${flame}</g></g>
       <g id="lvl">${[0, 1, 2, 3, 4].map((i) => `<rect class="lv" x="${FX + 36 + i * 50}" y="${FY + 352}" width="38" height="46" rx="12" fill="${C.pale}"/>`).join('')}</g></g>
     </g>
`));
  gsap.set(['#fuel', '#src', '#burn'], { autoAlpha: 0 });  
  const lv = Array.from(document.querySelectorAll('#lvl .lv'));

  /* ---------- presenter: simple flat cast, with gestures ---------- */
  E.CAST.kate = { tag: 'Kate', style: 'long', hair: '#7A4526', skin: '#FFD0C0', shade: '#FF9A80', outfit: '#FF659C', outfit2: '#E9538B', lashes: true, ears: 1, tagBg: '#FFFFFF', tagInk: '#092E39' };
  const NX = 850, ch = E.Character(Object.assign({}, E.CAST.kate, { x: NX, scale: 1.0 }));
  const pw = document.createElement('div'); pw.style.cssText = `position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:${NX}px 1920px`; E.presenterEl.appendChild(pw); pw.appendChild(ch.el);
  ch.pose(T('watch'), 'aim').pose(T('mistake!'), 'up').pose(L(1), 'present').pose(T('Nope!'), 'both').pose(L(2), 'aim').pose(T('chat'), 'present').pose(TL(2, 'And'), 'up').pose(TL(2, 'mostly'), 'thumb')
    .pose(tPush, 'aim').pose(T('Why?'), 'both').pose(TL(3, 'Sugar'), 'point').pose(L(4), 'up').pose(T('peaks'), 'aim').pose(TL(4, 'Not', 1), 'one').pose(TL(4, 'Not', 2), 'two').pose(TL(4, 'Right'), 'present')
    .pose(tSprint, 'aim').pose(T('surprise!'), 'both').pose(T('nothing.'), 'up').pose(tSum, 'present').pose(TL(6, 'And'), 'presentL').pose(TL(6, 'They'), 'both').pose(tCta, 'point').pose(TL(7, 'pick!'), 'thumbs');

  /* ---------- hooks: 2 stamps, 4 hard cuts ---------- */
  const shakes = [], flashes = []; const slam = (t, amp) => { shakes.push({ t, amp }); flashes.push(t); };
  const tNope = T('Nope!', 1, -0.1), tPeak = T('peaks', 1, -0.08);
  const cutsList = [tPush, tSprint, tSum, tCta];
  E.to('#think', { autoAlpha: 0, duration: 0.01 }, 0); E.tl.set('#think', { autoAlpha: 1 }, L(1, 0.0)); E.tl.from('#think', { scale: 0.3, transformOrigin: '30% 100%', duration: 0.3, ease: 'back.out(2)' }, L(1, 0.0));
  E.tl.set('#nope', { autoAlpha: 1, scale: 2.4 }, tNope); E.tl.to('#nope', { scale: 0.86, duration: 0.15, ease: 'power4.in' }, tNope); slam(tNope + 0.15, 26);
  E.to(['#think', '#nope'], { autoAlpha: 0, y: -50, duration: 0.25, ease: 'power2.in' }, L(2, 0.0));
  E.tl.fromTo('#chip', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, immediateRender: false }, T('cruising.', 1, 0.0)); gsap.set('#chip', { autoAlpha: 0 });
  E.tl.fromTo('#fuel', { autoAlpha: 0, y: 120 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'back.out(1.5)', immediateRender: false }, TL(2, 'And', 1, -0.1)); E.to('#src', { autoAlpha: 0.7, duration: 0.3 }, TL(2, 'And', 1, 0.2));
  E.tl.set('#chat', { autoAlpha: 1, scale: 0 }, T('chat', 1, -0.25)); E.to('#chat', { scale: 1, duration: 0.3, ease: 'back.out(2)' }, T('chat', 1, -0.25)); E.to('#chat', { autoAlpha: 0, duration: 0.2 }, TL(2, 'And', 1, -0.15));
  E.tl.set('#hr', { autoAlpha: 1, scale: 0 }, T('heart', 1, -0.1)); E.to('#hr', { scale: 1, duration: 0.3, ease: 'back.out(2)' }, T('heart', 1, -0.1)); E.to('#hr', { autoAlpha: 0, duration: 0.2 }, TL(3, 'and', 1, 0.2));
  E.to('#burn', { autoAlpha: 1, duration: 0.3 }, L(4, 0.0));
  E.tl.set('#peak', { autoAlpha: 1, scale: 2.4 }, tPeak); E.tl.to('#peak', { scale: 0.84, duration: 0.15, ease: 'power4.in' }, tPeak); slam(tPeak + 0.15, 24); E.to('#peak', { autoAlpha: 0, duration: 0.2 }, tSprint);

  // summary + call to action (cover the ride panel)
  const ov = (id, html) => { const g = document.createElement('div'); g.id = id; g.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;visibility:hidden'; g.innerHTML = svg(html); E.scenesEl.appendChild(g); return g; };
  const card = (id, y, col, title, sub, icon, ink) => `<g id="${id}"><rect x="${PX}" y="${y}" width="${PW}" height="370" rx="56" fill="${col}"/><text x="${PX + 60}" y="${y + 150}" class="big" font-size="118" fill="${ink}">${title}</text><text x="${PX + 60}" y="${y + 258}" class="lbl" font-size="62" fill="${ink}">${sub}</text><g transform="translate(${PX + PW - 150},${y + 185})">${icon}</g></g>`;
  const drop = `<path d="M0,-100 c52,70 80,112 80,154 a80,80 0 0 1 -160,0 c0,-42 28,-84 80,-154 z" fill="${C.ink}"/><ellipse cx="-26" cy="48" rx="14" ry="26" fill="#fff" opacity=".35"/>`;
  const cubes = `<g fill="#fff"><rect x="-86" y="-8" width="82" height="82" rx="16"/><rect x="8" y="-8" width="82" height="82" rx="16"/><rect x="-38" y="-98" width="82" height="82" rx="16"/></g>`;
  const ovSum = ov('ovSum', `<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="56" fill="#F4FBFD"/>` + card('sumA', PY + 20, C.gold, 'EASY RIDE', 'mostly fat', drop, C.ink) + card('sumB', PY + 410, C.hot, 'HARD RIDE', 'mostly sugar', cubes, '#fff'));
  gsap.set(['#sumA', '#sumB'], { autoAlpha: 0, transformOrigin: '50% 50%' });
  E.tl.set('#sumA', { autoAlpha: 1, scale: 0.6 }, tSum); E.to('#sumA', { scale: 1, duration: 0.22, ease: 'back.out(2)' }, tSum);
  E.tl.set('#sumB', { autoAlpha: 1, scale: 0.6 }, TL(6, 'And', 1, 0.0)); E.to('#sumB', { scale: 1, duration: 0.22, ease: 'back.out(2)' }, TL(6, 'And', 1, 0.0));
  const ovCta = ov('ovCta', `<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="56" fill="${C.ink}"/>
     <g id="ctaB"><rect x="210" y="590" width="660" height="190" rx="95" fill="${C.hot}"/><text x="540" y="722" text-anchor="middle" class="big" font-size="116" fill="#fff">+ FOLLOW</text></g>
     <g id="ctaN"><rect x="120" y="880" width="840" height="290" rx="56" fill="#fff"/><text x="540" y="984" text-anchor="middle" class="lbl" font-size="44" fill="${C.teal}" style="letter-spacing:.1em">NEXT</text><text x="540" y="1090" text-anchor="middle" class="big" font-size="84" fill="${C.ink}">Which ride to pick</text></g>
     <g id="ctaC"><path d="M0,0 l0,86 l24,-22 l18,40 l20,-9 l-18,-40 l32,-2 z" fill="#fff" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/></g>`);
  gsap.set(['#ctaB', '#ctaN'], { transformOrigin: '50% 50%' }); gsap.set('#ctaC', { x: 960, y: 1180 });
  E.tl.set('#ctaB', { scale: 0.3 }, tCta); E.to('#ctaB', { scale: 1, duration: 0.25, ease: 'back.out(2.2)' }, tCta); E.to('#ctaC', { x: 730, y: 720, duration: 0.45, ease: 'power3.out' }, tCta + 0.15);
  E.to('#ctaB', { scale: 0.92, duration: 0.08, yoyo: true, repeat: 1 }, tCta + 0.62); flashes.push(tCta + 0.66);
  E.tl.from('#ctaN', { y: 200, autoAlpha: 0, duration: 0.3, ease: 'back.out(1.6)' }, TL(7, 'next', 1, 0.0)); E.to('#fuel', { autoAlpha: 0, duration: 0.01 }, tSum);
  window.__sfx = { cuts: cutsList, slams: [tNope + 0.15, tPeak + 0.15], pops: [] };

  /* ---------- captions (punch style of film 6) ---------- */
  const chunks = []; let cur = null;
  D.words.forEach((w) => { if (!cur || cur.line !== w.line || cur.chunk !== w.chunk) { cur = { line: w.line, chunk: w.chunk, words: [] }; chunks.push(cur); } cur.words.push(w); });
  chunks.forEach((c, i) => { c.s = c.words[0].s - 0.05; const n = chunks[i + 1]; c.e = n ? Math.min(n.words[0].s - 0.05, c.words[c.words.length - 1].e + 0.6) : c.words[c.words.length - 1].e + 0.8;
    const d = document.createElement('div'); d.className = 'pc'; c.el = d;
    c.words.forEach((w) => { const s = document.createElement('span'); s.className = 'w' + (w.em ? ' em' : ''); s.textContent = w.w.replace(/[.,:]$/, ''); w.el2 = s; d.appendChild(s); d.appendChild(document.createTextNode(' ')); });
    E.captionsEl.appendChild(d); });

  /* ---------- per frame ---------- */
  E.onFrame((t) => {
    const f = Math.min(N - 1, Math.round(t * 30)), I = effort(t), d = dist[f], th = crank[f];
    el('zMod').style.opacity = t >= tPush && t < tSprint ? 1 : 0; el('zHard').style.opacity = t >= tSprint && t < tSum ? 1 : 0;
    el('chipT').textContent = t >= tSprint ? 'ALL-OUT' : t >= tPush ? 'MODERATE' : 'EASY PACE';
    el('clouds').setAttribute('transform', `translate(${(-((d * 0.03) % 1300)).toFixed(1)} 0)`); el('hf').setAttribute('transform', `translate(${(-((d * 0.1) % 1300)).toFixed(1)} 0)`);
    el('hn').setAttribute('transform', `translate(${(-((d * 0.3) % 1100)).toFixed(1)} 0)`); el('dash').setAttribute('transform', `translate(${(-(d % 170)).toFixed(1)} 0)`);
    const wa = (d / 132) * 180 / Math.PI; el('whR').setAttribute('transform', `rotate(${(wa % 360).toFixed(1)})`); el('whF').setAttribute('transform', `rotate(${((wa + 25) % 360).toFixed(1)})`);
    leg('legF', th + Math.PI, true); leg('legN', th, false);
    const bob = Math.sin(th * 2) * (2 + 5 * I), ang = (56 - 18 * I) * Math.PI / 180, TL2 = 214;
    const sx = HIP[0] + TL2 * Math.cos(ang), sy = HIP[1] - TL2 * Math.sin(ang) + bob;
    el('torso').setAttribute('d', `M${HIP[0] + 14},${HIP[1] - 26} L${sx.toFixed(1)},${sy.toFixed(1)}`); el('stripe').setAttribute('d', `M${(HIP[0] + 44).toFixed(1)},${(HIP[1] - 70).toFixed(1)} L${(sx - 30).toFixed(1)},${(sy + 18).toFixed(1)}`);
    const hx = sx + 62, hy = sy - 74; el('head').setAttribute('transform', `translate(${hx.toFixed(1)},${hy.toFixed(1)}) rotate(${(6 - 5 * I + Math.sin(th) * 1.5).toFixed(1)})`);
    const sway = Math.sin(t * (6 + 8 * I)) * (8 + 14 * I);
    el('pony').setAttribute('d', `M${(hx - 54).toFixed(1)},${(hy + 4).toFixed(1)} Q${(hx - 120).toFixed(1)},${(hy - 6 - 12 * I).toFixed(1)} ${(hx - 176 - 36 * I).toFixed(1)},${(hy + 34 - 34 * I + sway).toFixed(1)}`);
    const ex = (sx + BAR[0]) / 2 + 4, ey = (sy + BAR[1]) / 2 + 34 - 14 * I;
    el('armU').setAttribute('d', `M${sx.toFixed(1)},${sy.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}`); el('armL').setAttribute('d', `M${ex.toFixed(1)},${ey.toFixed(1)} L${BAR[0]},${BAR[1]}`);
    el('sleeve').setAttribute('d', `M${sx.toFixed(1)},${sy.toFixed(1)} L${(sx + (ex - sx) * 0.4).toFixed(1)},${(sy + (ey - sy) * 0.4).toFixed(1)}`); el('hand').setAttribute('transform', `translate(${BAR[0]},${BAR[1]})`);
    const hard = clamp((I - 0.62) / 0.3); el('rmouth').setAttribute('d', `M30,28 q12,${(10 - 7 * hard).toFixed(1)} 22,-2`); el('rmouth').style.opacity = 1 - hard; el('rmouthO').style.opacity = hard;
    el('spd').setAttribute('opacity', (0.35 * clamp((I - 0.45) / 0.4)).toFixed(2)); el('spd').setAttribute('transform', `translate(${(-((t * 900) % 300)).toFixed(0)} 0)`);
    Array.from(el('sweat').children).forEach((c, i) => { const ph = ((t * 1.6 + i * 0.37) % 1); c.setAttribute('cx', (hx - 40 - ph * 240).toFixed(1)); c.setAttribute('cy', (hy - 10 + ph * ph * 130 + i * 14).toFixed(1)); c.setAttribute('opacity', (hard * (1 - ph)).toFixed(2)); });
    el('hrin').setAttribute('transform', `scale(${(1 + 0.18 * Math.max(0, Math.sin(t * (9 + 10 * I)))).toFixed(3)})`);
    Array.from(el('chatdots').children).forEach((c, i) => c.setAttribute('cy', (602 - 10 * Math.max(0, Math.sin(t * 9 - i * 0.9))).toFixed(1)));
    // fuel card
    const fs = fatShare(I), bw = (FW - 72) * Math.max(0.12, fs); el('fatbar').setAttribute('width', bw.toFixed(1)); el('fatlab').setAttribute('opacity', fs > 0.3 ? 1 : 0); el('suglab').setAttribute('opacity', fs < 0.66 ? 1 : 0);
    const fr = fatRate(I); el('flameG').setAttribute('transform', `translate(0 ${(154 * (1 - (0.18 + 0.52 * fr))).toFixed(1)}) scale(${(0.18 + 0.52 * fr + 0.02 * Math.sin(t * 11)).toFixed(3)})`); lv.forEach((r, i) => r.setAttribute('fill', i < Math.round(fr * 5) ? C.hot : C.pale));
    // overlays and hooks
    const inSum = t >= tSum && t < tCta, inCta = t >= tCta; ovSum.style.visibility = inSum ? 'visible' : 'hidden'; ovCta.style.visibility = inCta ? 'visible' : 'hidden';
    el('chip').style.visibility = inSum || inCta ? 'hidden' : 'visible';
    let sx2 = 0, sy2 = 0; for (const s of shakes) { const dd = t - s.t; if (dd >= 0 && dd < 0.4) { const a = s.amp * Math.exp(-dd / 0.09); sx2 += a * Math.sin(dd * 95); sy2 += a * 0.7 * Math.cos(dd * 78); } }
    let lastCut = -9; for (const c of cutsList) if (c <= t) lastCut = c; const dc = t - lastCut, punch = 0.09 * Math.exp(-dc / 0.07);
    E.scenesEl.style.transformOrigin = '540px 880px'; E.scenesEl.style.transform = `translate(${sx2.toFixed(1)}px,${sy2.toFixed(1)}px) scale(${(1 + punch).toFixed(4)})`;
    E.notesEl.style.transform = `translate(${(sx2 * 0.5).toFixed(1)}px,${(sy2 * 0.5).toFixed(1)}px)`;
    let fl = 0; for (const x of flashes) { const dd = t - x; if (dd >= 0 && dd < 0.13) fl = Math.max(fl, 0.5 * (1 - dd / 0.13)); } for (const c of cutsList) { const dd = t - c; if (dd >= 0 && dd < 0.1) fl = Math.max(fl, 0.35 * (1 - dd / 0.1)); } flashEl.style.opacity = fl.toFixed(3);
    const tCard = TL(2, 'And', 1, -0.1), side = t >= tSum ? 0 : E.ease.io(clamp((t - tCard) / 0.45)); pw.style.transform = `translate(${((540 - NX) * (1 - side)).toFixed(1)}px,${(30 * Math.exp(-dc / 0.06)).toFixed(1)}px) scale(${((1.24 - 0.24 * side) * (1 + 0.06 * Math.exp(-dc / 0.08))).toFixed(4)})`;
    for (const k of chunks) { const on = t >= k.s && t < k.e; k.el.style.visibility = on ? 'visible' : 'hidden'; if (!on) continue;
      k.words.forEach((w) => { const p = clamp((t - (w.s - 0.04)) / 0.14), q = p <= 0 ? 0 : E.ease.back(p); const e2 = w.el2; e2.style.opacity = p > 0 ? 1 : 0; e2.style.transform = `scale(${(0.6 + 0.4 * q).toFixed(3)}) rotate(${w.em ? -2 : 0}deg)`; }); }
  });
})();
