/* Flat presenter in the style of the clinic's own "Laura" avatar: no outlines, peach skin, coral shading,
   solid uniform, name tag. Talks (mouth follows the voice envelope), blinks, nods, raises brows on
   emphasised words and changes hand pose on cue. Fully parametric so every film gets its own person. */
(function () {
  const E = window.EHC;
  const INK = '#1B1B19';

  function hair(c) {
    const h = c.hair, s = c.style; let back = '', front = '';
    if (s === 'long') {
      back = `<path d="M168,600 C140,430 150,230 196,138 C232,66 370,62 408,136 C452,222 462,430 436,600 Z" fill="${h}"/>`;
      front = `<path d="M330,92 C282,84 224,112 214,196 C236,170 278,138 336,118 C352,150 372,176 386,196 C392,150 372,104 330,92 Z" fill="${h}"/>
               <path d="M386,190 C398,250 392,300 380,330 C372,290 372,240 370,176 Z" fill="${h}"/>`;
    } else if (s === 'short') {
      back = `<path d="M210,196 C196,92 404,92 390,196 C380,170 372,160 366,150 L234,150 C228,160 220,170 210,196 Z" fill="${h}"/>`;
      front = `<path d="M214,176 C212,112 250,90 304,90 C356,90 390,116 386,176 C376,150 352,132 330,128 C300,140 250,136 232,128 C222,142 216,158 214,176 Z" fill="${h}"/>`;
    } else if (s === 'bun') {
      back = `<circle cx="300" cy="74" r="40" fill="${h}"/><path d="M206,214 C192,98 408,98 394,214 L380,214 L220,214 Z" fill="${h}"/>`;
      front = `<path d="M300,98 C250,96 216,130 212,200 C226,170 262,140 300,118 C338,140 374,170 388,200 C384,130 350,96 300,98 Z" fill="${h}"/>`;
    } else if (s === 'side') {
      back = `<path d="M208,200 C194,96 406,96 392,200 L380,170 L220,170 Z" fill="${h}"/>`;
      front = `<path d="M212,184 C204,118 246,88 310,90 C362,92 394,126 388,186 C378,158 366,140 346,128 C310,150 262,150 238,138 C226,150 216,166 212,184 Z" fill="${h}"/>`;
    } else if (s === 'curly') {
      const pts = [[226,150,40],[252,104,42],[300,84,44],[348,104,42],[376,150,40],[206,206,36],[394,206,36],[200,262,32],[400,262,32],[212,312,28],[388,312,28],[276,92,34],[326,92,34]];
      back = pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${h}"/>`).join('');
      front = [[244,128,30],[284,112,30],[324,112,30],[360,130,30]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${h}"/>`).join('');
    }
    return { back, front };
  }

  function handShape(kind, c) {
    const sk = c.skin, sh = c.shade;
    const fist = `<rect x="-30" y="-62" width="60" height="64" rx="22" fill="${sk}"/>`;
    const knuck = `<path d="M-12,-30 v16 M3,-30 v16 M17,-30 v14" stroke="${sh}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    const finger = (x, h, r) => `<rect x="${x}" y="${-52 - h}" width="19" height="${h + 16}" rx="9.5" fill="${sk}" ${r ? `transform="rotate(${r} ${x + 9} -52)"` : ''}/>`;
    const thumbSide = `<rect x="18" y="-58" width="20" height="40" rx="10" fill="${sk}" transform="rotate(28 28 -40)"/>`;
    if (kind === 'point') return fist + finger(-26, 62) + thumbSide + knuck;
    if (kind === 'two') return fist + finger(-28, 62, -7) + finger(-6, 66, 5) + thumbSide + `<path d="M17,-30 v14" stroke="${sh}" stroke-width="4" stroke-linecap="round"/>`;
    if (kind === 'three') return fist + finger(-30, 56, -9) + finger(-9, 66, 0) + finger(12, 58, 9) + `<rect x="-40" y="-40" width="20" height="36" rx="10" fill="${sk}" transform="rotate(-30 -30 -22)"/>`;
    if (kind === 'thumb') return `<rect x="-34" y="-58" width="66" height="60" rx="22" fill="${sk}"/><rect x="-28" y="-112" width="24" height="70" rx="12" fill="${sk}" transform="rotate(-6 -16 -60)"/>` +
      `<path d="M2,-40 h22 M2,-26 h24 M2,-12 h20" stroke="${sh}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    if (kind === 'fist') return `<rect x="-34" y="-66" width="68" height="68" rx="24" fill="${sk}"/><rect x="-40" y="-40" width="26" height="34" rx="13" fill="${sk}"/>` +
      `<path d="M-14,-62 v18 M2,-64 v18 M18,-62 v16" stroke="${sh}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    // open palm
    return `<rect x="-32" y="-60" width="64" height="62" rx="22" fill="${sk}"/>` + finger(-31, 40, -10) + finger(-11, 52, -2) + finger(9, 48, 6) +
      `<rect x="24" y="-84" width="17" height="46" rx="8.5" fill="${sk}" transform="rotate(18 32 -52)"/>` +
      `<rect x="-52" y="-52" width="20" height="44" rx="10" fill="${sk}" transform="rotate(-42 -42 -24)"/>`;
  }
  function arm(kind, c) {
    return `<g>${handShape(kind, c)}<path d="M-33,-6 h66 l10,330 h-86 z" fill="${c.outfit}"/><rect x="-36" y="-10" width="72" height="22" rx="9" fill="${c.cuff || c.outfit2}"/></g>`;
  }
  // pose -> list of arms: side, kind, x, y, rotation(deg)
  const POSES = {
    idle: [],
    point: [['R', 'point', 506, 420, 10]],
    pointL: [['L', 'point', 94, 420, -10]],
    up: [['R', 'point', 500, 380, -4]],
    aim: [['L', 'point', 104, 400, -34]],
    aimR: [['R', 'point', 496, 400, 34]],
    present: [['R', 'open', 512, 452, 36]],
    presentL: [['L', 'open', 88, 452, -36]],
    both: [['L', 'open', 82, 446, -30], ['R', 'open', 518, 446, 30]],
    thumb: [['R', 'thumb', 506, 440, 8]],
    thumbs: [['L', 'thumb', 94, 440, -8], ['R', 'thumb', 506, 440, 8]],
    fist: [['R', 'fist', 504, 420, 6]],
    one: [['R', 'point', 506, 410, 4]],
    two: [['R', 'two', 506, 410, 4]],
    three: [['R', 'three', 506, 410, 4]],
  };

  E.Character = function (cfg) {
    const c = Object.assign({ skin: '#FFD0C0', shade: '#FF9A80', hair: INK, style: 'long', outfit: '#1C3B6E', outfit2: '#16305A', tag: 'Laura', tagBg: '#FFD0C0', tagInk: '#9A4A4A',
      glasses: false, glassInk: '#092E39', beard: false, lashes: true, ears: 1, coat: false, earring: null, x: 540, scale: 1, enter: 0, mouthInk: '#A8433A', tongue: '#FF8A7A', browInk: null }, cfg);
    const id = 'ch' + Math.round(E.rnd(c.x + c.scale * 7 + (c.tag || '').length) * 1e6);
    const hr = hair(c); const brow = c.browInk || (c.style === 'side' ? '#7C8A90' : c.hair);
    const W = 600, H = 560;
    const ears = `<ellipse cx="214" cy="212" rx="17" ry="21" fill="${c.skin}"/><path d="M208,204 q10,6 6,20" stroke="${c.shade}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
      (c.ears > 1 ? `<ellipse cx="386" cy="212" rx="17" ry="21" fill="${c.skin}"/><path d="M392,204 q-10,6 -6,20" stroke="${c.shade}" stroke-width="5" fill="none" stroke-linecap="round"/>` : '');
    const ear2 = c.earring ? `<circle cx="212" cy="240" r="7" fill="${c.earring}"/>` + (c.ears > 1 ? `<circle cx="388" cy="240" r="7" fill="${c.earring}"/>` : '') : '';
    const body = c.coat
      ? `<rect x="264" y="380" width="72" height="80" fill="${c.skin}"/>
         <path d="M92,560 C92,470 118,424 188,404 L262,384 L300,446 L338,384 L412,404 C482,424 508,470 508,560 Z" fill="${c.shirt || '#8BCBDD'}"/>
         <path d="M92,560 C92,470 118,424 188,404 L258,382 L282,560 Z" fill="${c.outfit}"/><path d="M508,560 C508,470 482,424 412,404 L342,382 L318,560 Z" fill="${c.outfit}"/>
         <path d="M258,382 L226,440 L262,470 L282,560 L290,560 L300,446 Z" fill="${c.outfit2}"/><path d="M342,382 L374,440 L338,470 L318,560 L310,560 L300,446 Z" fill="${c.outfit2}"/>`
      : `<rect x="264" y="380" width="72" height="80" fill="${c.skin}"/>
         <path d="M92,560 C92,470 118,424 188,404 L262,384 L300,446 L338,384 L412,404 C482,424 508,470 508,560 Z" fill="${c.outfit}"/>`;
    const tag = c.tag ? `<g class="tag" transform="translate(${226 - (34 + c.tag.length * 15)},478) rotate(2)"><rect width="${34 + c.tag.length * 15}" height="34" rx="12" fill="${c.tagBg}"/><text x="${17 + c.tag.length * 7.5}" y="25" text-anchor="middle" font-family="Hanken" font-weight="800" font-size="23" fill="${c.tagInk}">${c.tag}</text></g>` : '';
    const beard = c.beard ? `<path d="M218,214 C214,300 258,338 300,338 C342,338 386,300 382,214 C374,254 352,274 300,274 C248,274 226,254 218,214 Z" fill="${c.hair}"/>` : '';
    const glasses = c.glasses === 'round'
      ? `<g fill="none" stroke="${c.glassInk}" stroke-width="7"><circle cx="258" cy="194" r="31"/><circle cx="342" cy="194" r="31"/><path d="M289,190 q11,-8 22,0"/><path d="M227,188 l-14,-4 M373,188 l14,-4" stroke-linecap="round"/></g>`
      : c.glasses === 'rect' ? `<g fill="none" stroke="${c.glassInk}" stroke-width="7" stroke-linejoin="round"><rect x="226" y="172" width="64" height="44" rx="13"/><rect x="310" y="172" width="64" height="44" rx="13"/><path d="M290,188 h20"/><path d="M226,186 l-14,-3 M374,186 l14,-3" stroke-linecap="round"/></g>` : '';
    const lash = c.lashes ? `<path d="M244,186 l-9,-6 M356,186 l9,-6" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` : '';
    const svg = `
<svg id="${id}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="position:absolute;left:0;top:0;overflow:visible">
 <g class="poses"></g>
 <g class="bust">
  <g class="hairback">${hr.back}</g>
  <path d="M264,290 h72 v104 h-72 z" fill="${c.skin}"/>
  <path d="M264,300 h72 v26 q-30,52 -72,8 z" fill="${c.shade}"/>
  ${body}${tag}
  <g class="head">
   <g class="hb2" style="display:none"></g>
   ${ears}${ear2}
   <path d="M216,196 C214,112 386,112 384,196 C384,262 346,322 300,322 C254,322 216,262 216,196 Z" fill="${c.skin}"/>
   ${beard}
   <rect x="232" y="222" width="38" height="22" rx="11" fill="${c.shade}" opacity="${c.beard ? 0.55 : 0.9}"/><rect x="330" y="222" width="38" height="22" rx="11" fill="${c.shade}" opacity="${c.beard ? 0.55 : 0.9}"/>
   <path d="M300,184 L302,222" stroke="${c.shade}" stroke-width="5" stroke-linecap="round"/>
   <g class="eyes"><ellipse cx="258" cy="196" rx="9" ry="11.5" fill="${INK}"/><ellipse cx="342" cy="196" rx="9" ry="11.5" fill="${INK}"/>${lash}</g>
   <g class="blink" style="display:none"><path d="M247,198 q11,8 22,0 M331,198 q11,8 22,0" stroke="${INK}" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>
   <g class="brows"><path d="M236,170 Q256,157 280,164" stroke="${brow}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M320,164 Q344,157 364,170" stroke="${brow}" stroke-width="10" fill="none" stroke-linecap="round"/></g>
   <g class="mouth">
    <path class="m0" d="M278,258 Q300,276 322,258" stroke="${c.mouthInk}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path class="m1" d="M280,256 h40 q0,16 -20,16 q-20,0 -20,-16 z" fill="#fff"/>
    <path class="m2" d="M273,252 h54 q0,30 -27,30 q-27,0 -27,-30 z" fill="#fff"/>
    <g class="m3"><path d="M274,250 h52 q2,42 -26,42 q-28,0 -26,-42 z" fill="${c.mouthInk}"/><path d="M274,250 h52 q0,12 -6,12 h-40 q-6,0 -6,-12 z" fill="#fff"/><ellipse cx="300" cy="283" rx="15" ry="8" fill="${c.tongue}"/></g>
    <ellipse class="m4" cx="300" cy="266" rx="14" ry="17" fill="${c.mouthInk}"/>
   </g>
   ${glasses}
   <g class="hairfront">${hr.front}</g>
  </g>
 </g>
</svg>`;
    const wrap = document.createElement('div');
    wrap.style.cssText = `position:absolute;left:${c.x - (W * c.scale) / 2}px;top:${1920 - H * c.scale + (c.dy || 0)}px;width:${W}px;height:${H}px;transform-origin:0 0;transform:scale(${c.scale})`;
    wrap.innerHTML = svg; E.presenterEl.appendChild(wrap);
    const root = wrap.querySelector('svg'); const q = (s) => root.querySelector(s);
    const head = q('.head'), brows = q('.brows'), bust = q('.bust'), eyes = q('.eyes'), blink = q('.blink');
    const mouths = [0, 1, 2, 3, 4].map((i) => q('.m' + i));
    // poses
    const posesG = q('.poses'); const poseEls = {};
    Object.keys(POSES).forEach((name) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = POSES[name].map((a) => `<g transform="translate(${a[2]},${a[3]}) rotate(${a[4]}) ${a[0] === 'L' ? 'scale(-1,1)' : ''}">${arm(a[1], c)}</g>`).join('');
      posesG.appendChild(g); poseEls[name] = g; gsap.set(g, { y: 420, autoAlpha: 0 });
    });
    // put arms in front of the body
    root.appendChild(posesG);
    let last = 'idle';
    const api = { el: wrap, cfg: c,
      pose(t, name) {
        if (!poseEls[name]) throw new Error('no pose ' + name);
        if (name === last) return api;
        E.tl.to(poseEls[last], { y: 420, autoAlpha: 0, duration: 0.16, ease: 'power2.in' }, t - 0.06);
        E.tl.set(poseEls[name], { autoAlpha: 1 }, t + 0.05); E.tl.to(poseEls[name], { y: 0, duration: 0.36, ease: 'back.out(1.5)' }, t + 0.06);
        const tg = q('.tag'); if (tg) E.tl.to(tg, { autoAlpha: POSES[name].some((a) => a[0] === 'L') ? 0 : 1, duration: 0.14 }, t - 0.04);
        last = name; return api;
      } };
    // entrance
    if (c.enter > 0) { gsap.set(wrap, { y: 640 * c.scale }); E.tl.to(wrap, { y: 0, duration: 0.55, ease: 'back.out(1.25)' }, c.enter); }
    if (c.exit) E.tl.to(wrap, { y: 640 * c.scale, duration: 0.4, ease: 'power2.in' }, c.exit);
    const D = E.D, fps = E.fps;
    const blinks = []; { let t = 1.7; let i = 0; while (t < E.dur) { blinks.push(t); t += 2.2 + E.rnd(i++ + c.x) * 2.6; } }
    E.onFrame((t) => {
      const f = Math.round(t * fps), f2 = f - (f % 2);
      const e = Math.max(D.env[f2] || 0, D.env[f2 + 1] || 0, 0.55 * (D.env[f2 - 1] || 0));
      let m = e < 0.07 ? 0 : e < 0.26 ? 1 : e < 0.55 ? 2 : 3;
      if (m === 2 && E.rnd(f2) > 0.72) m = 4;
      mouths.forEach((el, i) => (el.style.display = i === m ? '' : 'none'));
      const bl = blinks.some((b) => t >= b && t < b + 0.13);
      eyes.style.display = bl ? 'none' : ''; blink.style.display = bl ? '' : 'none';
      // emphasis: brows + nod
      let em = 0; for (const w of D.words) { if (w.em && t > w.s - 0.1 && t < w.e + 0.25) { em = Math.min(E.clamp((t - (w.s - 0.1)) / 0.12), E.clamp((w.e + 0.25 - t) / 0.2)); break; } }
      const talk = e > 0.07 ? 1 : 0;
      const rot = 1.4 * Math.sin(t * 1.05 + c.x) + 0.7 * Math.sin(t * 2.4 + 1) + em * 2.2;
      head.setAttribute('transform', `rotate(${rot.toFixed(2)} 300 330) translate(0 ${(-em * 5 - talk * e * 2.5).toFixed(2)})`);
      brows.setAttribute('transform', `translate(0 ${(-em * 7).toFixed(2)})`);
      bust.setAttribute('transform', `translate(0 ${(1.6 * Math.sin(t * 1.7 + c.x)).toFixed(2)})`);
    });
    return api;
  };
  E.POSES = POSES;

  E.CAST = {
    laura: { tag: 'Laura', style: 'long', hair: '#1B1B19', skin: '#FFD0C0', shade: '#FF9A80', outfit: '#1C3B6E', outfit2: '#16305A', lashes: true, ears: 1 },
    marcus: { tag: 'Marcus', style: 'short', hair: '#2A1C17', skin: '#C98A63', shade: '#A9684A', outfit: '#489BB2', outfit2: '#3B7E91', beard: true, lashes: false, ears: 2, tagBg: '#EEF7FA', tagInk: '#092E39', mouthInk: '#7A2F2A', tongue: '#E07A6E' },
    nora: { tag: 'Nora', style: 'bun', hair: '#A8452F', skin: '#FFD9C8', shade: '#FF9A80', outfit: '#FF91B8', outfit2: '#F57DB0', glasses: 'round', glassInk: '#092E39', lashes: true, ears: 2, tagBg: '#FFFFFF', tagInk: '#092E39' },
    paul: { tag: 'Dr. Paul', style: 'side', hair: '#DCE4E8', skin: '#F6C7AE', shade: '#E8937A', outfit: '#FFFFFF', outfit2: '#E3ECF0', coat: true, shirt: '#8BCBDD', glasses: 'rect', glassInk: '#0B2530', lashes: false, ears: 2, tagBg: '#092E39', tagInk: '#FFFFFF' },
    maya: { tag: 'Maya', style: 'curly', hair: '#2B1A15', skin: '#A86B4C', shade: '#8A4E36', outfit: '#8BCBDD', outfit2: '#6DB6CB', lashes: true, ears: 2, earring: '#FFD27A', tagBg: '#FFFFFF', tagInk: '#092E39', mouthInk: '#5E211D', tongue: '#D9766B' },
  };
})();
