/* A more realistic narrator: shaded skin, almond eyes with iris and catch-light, shaped nose and lips, hair with
   strands, sports jacket. Same behaviour as the flat cast: mouth follows the voice, blinks, nods, raises brows on
   emphasised words, glances toward the picture. */
(function () {
  const E = window.EHC;
  E.RealPresenter = function (cfg) {
    const c = Object.assign({ x: 540, scale: 1, dy: 0, enter: 0, skin1: '#F7D0B4', skin2: '#ECB692', shade: '#C98464', hair1: '#7A4A2C', hair2: '#3B2014', hairHi: '#A8703F', iris1: '#8C6238', iris2: '#3F2712',
      lip: '#CF6E73', lipDark: '#A94E58', jacket1: '#145468', jacket2: '#092E39', trim: '#FF659C', tee: '#FFFFFF', brow: '#4A2A18' }, cfg);
    const W = 600, H = 620, id = 'rp' + Math.round(E.rnd(c.x * 3.3 + c.scale) * 1e6);
    const eye = (flip) => `<g transform="${flip ? 'scale(-1,1)' : ''}">
        <clipPath id="${id}ec${flip ? 'L' : 'R'}"><path d="M-27,3 Q-11,-16 8,-14 Q23,-10 29,3 Q13,14 -6,13 Q-20,10 -27,3 Z"/></clipPath>
        <path d="M-27,3 Q-11,-16 8,-14 Q23,-10 29,3 Q13,14 -6,13 Q-20,10 -27,3 Z" fill="#fff"/>
        <g clip-path="url(#${id}ec${flip ? 'L' : 'R'})"><path d="M-30,-20 h62 v13 q-30,-8 -62,2 z" fill="#B9A198" opacity=".55"/>
          <g class="iris"><circle cx="1" cy="-1" r="12.6" fill="url(#${id}iris)"/><circle cx="1" cy="-1" r="12.6" fill="none" stroke="#2A1809" stroke-width="2.2"/><circle cx="1" cy="-1" r="5.6" fill="#140A04"/><circle cx="${flip ? -4 : 6}" cy="-6" r="3.4" fill="#fff"/><circle cx="${flip ? 5 : -4}" cy="4" r="1.6" fill="#fff" opacity=".6"/></g></g>
        <path d="M-29,4 Q-11,-19 9,-17 Q25,-12 32,2" fill="none" stroke="#2E1A10" stroke-width="5" stroke-linecap="round"/>
        <path d="M29,-1 l6,-4" stroke="#2E1A10" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M-22,9 Q-4,16 16,11" fill="none" stroke="${c.shade}" stroke-width="2" stroke-linecap="round" opacity=".55"/>
        <path d="M-24,-13 Q-4,-29 26,-17" fill="none" stroke="${c.shade}" stroke-width="2.6" stroke-linecap="round" opacity=".6"/></g>`;
    const eyeShut = (flip) => `<g transform="${flip ? 'scale(-1,1)' : ''}"><path d="M-27,3 Q-11,-16 8,-14 Q23,-10 29,3 Q13,14 -6,13 Q-20,10 -27,3 Z" fill="${c.skin2}"/><path d="M-28,3 Q0,15 31,3" fill="none" stroke="#2E1A10" stroke-width="5" stroke-linecap="round"/><path d="M26,6 l8,5 M17,9 l5,8 M-18,8 l-5,6" stroke="#2E1A10" stroke-width="3" stroke-linecap="round"/></g>`;
    // mouth: o = opening in px
    const mouth = (o, cls) => { const up = `<path d="M-31,${o ? -1 : 0} Q-17,-10 -6,-7 Q0,-4 6,-7 Q17,-10 31,${o ? -1 : 0} Q15,${o ? 2 : 3} 0,${o ? 3 : 4} Q-15,${o ? 2 : 3} -31,${o ? -1 : 0} Z" fill="${c.lipDark}"/>`;
      const inner = o ? `<path d="M-27,0 Q0,5 27,0 Q${17 + o * 0.1},${o + 3} 0,${o + 5} Q${-17 - o * 0.1},${o + 3} -27,0 Z" fill="#5E2228"/><path d="M-22,1 Q0,6 22,1 Q14,${Math.min(9, o * 0.7 + 2)} 0,${Math.min(10, o * 0.7 + 3)} Q-14,${Math.min(9, o * 0.7 + 2)} -22,1 Z" fill="#fff"/>` + (o > 14 ? `<ellipse cx="0" cy="${o + 0.5}" rx="13" ry="${o * 0.22}" fill="#E0858A"/>` : '') : '';
      const lowY = o ? o + 1 : 1;
      const low = `<path d="M-30,${o ? 1 : 0} Q-15,${lowY + 3} 0,${lowY + 4} Q15,${lowY + 3} 30,${o ? 1 : 0} Q18,${lowY + 17} 0,${lowY + 18} Q-18,${lowY + 17} -30,${o ? 1 : 0} Z" fill="${c.lip}"/><ellipse cx="0" cy="${lowY + 11}" rx="10" ry="3.2" fill="#fff" opacity=".28"/>`;
      return `<g class="${cls}">${inner}${up}${low}<path d="M-33,-1 q-4,-1 -6,-4 M33,-1 q4,-1 6,-4" stroke="${c.shade}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/></g>`; };
    const mouthO = `<g class="m4"><ellipse cx="0" cy="8" rx="17" ry="16" fill="${c.lip}"/><ellipse cx="0" cy="8" rx="9" ry="9" fill="#5E2228"/><path d="M-12,-3 Q-5,-9 0,-6 Q5,-9 12,-3" fill="none" stroke="${c.lipDark}" stroke-width="5" stroke-linecap="round"/></g>`;
    const svg = `
<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="position:absolute;left:0;top:0;overflow:visible">
 <defs>
  <linearGradient id="${id}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.skin1}"/><stop offset="1" stop-color="${c.skin2}"/></linearGradient>
  <linearGradient id="${id}skn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.shade}"/><stop offset=".55" stop-color="${c.skin2}"/></linearGradient>
  <linearGradient id="${id}hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.hair1}"/><stop offset="1" stop-color="${c.hair2}"/></linearGradient>
  <linearGradient id="${id}jk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.jacket1}"/><stop offset="1" stop-color="${c.jacket2}"/></linearGradient>
  <radialGradient id="${id}iris"><stop offset="0" stop-color="${c.iris1}"/><stop offset=".55" stop-color="${c.iris1}"/><stop offset="1" stop-color="${c.iris2}"/></radialGradient>
  <radialGradient id="${id}bl"><stop offset="0" stop-color="#F08A7E" stop-opacity=".3"/><stop offset="1" stop-color="#F08A7E" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}hl"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}jaw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c.shade}" stop-opacity=".3"/><stop offset=".2" stop-color="${c.shade}" stop-opacity="0"/><stop offset=".78" stop-color="${c.shade}" stop-opacity="0"/><stop offset="1" stop-color="${c.shade}" stop-opacity=".34"/></linearGradient>
 </defs>
 <g class="bust">
  <path d="M386,176 C452,196 472,290 450,388 C444,420 426,446 406,464 C418,404 416,326 380,256 Z" fill="url(#${id}hr)"/>
  <path d="M438,278 C448,328 442,378 426,416" fill="none" stroke="${c.hairHi}" stroke-width="5" stroke-linecap="round" opacity=".5"/>
  <path d="M252,340 L348,340 L356,456 L244,456 Z" fill="url(#${id}skn)"/>
  <path d="M252,372 Q300,420 348,372 L348,340 L252,340 Z" fill="${c.shade}" opacity=".45"/>
  <path d="M66,620 C70,520 108,468 196,446 L256,424 Q300,486 344,424 L404,446 C492,468 530,520 534,620 Z" fill="url(#${id}jk)"/>
  <path d="M256,424 Q300,486 344,424 L344,436 Q300,512 256,436 Z" fill="${c.tee}"/>
  <path d="M256,424 L226,462 L286,520 L300,486 Q270,462 256,424 Z" fill="${c.jacket2}"/><path d="M344,424 L374,462 L314,520 L300,486 Q330,462 344,424 Z" fill="${c.jacket2}"/>
  <path d="M300,490 V620" stroke="${c.trim}" stroke-width="7"/><rect x="292" y="500" width="16" height="26" rx="5" fill="${c.trim}"/>
  <path d="M120,520 C140,490 176,470 206,462" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".14"/><path d="M480,520 C460,490 424,470 394,462" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".14"/>
  <path d="M398,540 h70" stroke="${c.trim}" stroke-width="9" stroke-linecap="round"/>
  <g class="headpos" transform="translate(0,44)"><g class="head">
   <path d="M203,232 C180,78 420,78 397,232 C398,250 394,262 388,270 L212,270 C206,262 202,250 203,232 Z" fill="url(#${id}hr)"/>
   <ellipse cx="211" cy="236" rx="15" ry="27" fill="${c.skin2}"/><path d="M206,222 q9,10 4,30" fill="none" stroke="${c.shade}" stroke-width="4" stroke-linecap="round" opacity=".8"/><circle cx="210" cy="266" r="5.5" fill="#F0D46A"/>
   <ellipse cx="389" cy="236" rx="15" ry="27" fill="${c.skin2}"/><path d="M394,222 q-9,10 -4,30" fill="none" stroke="${c.shade}" stroke-width="4" stroke-linecap="round" opacity=".8"/><circle cx="390" cy="266" r="5.5" fill="#F0D46A"/>
   <path d="M213,202 C211,118 389,118 387,202 C387,252 373,294 345,320 C327,336 314,342 300,342 C286,342 273,336 255,320 C227,294 213,252 213,202 Z" fill="url(#${id}sk)"/>
   <path d="M213,202 C211,118 389,118 387,202 C387,252 373,294 345,320 C327,336 314,342 300,342 C286,342 273,336 255,320 C227,294 213,252 213,202 Z" fill="url(#${id}jaw)"/>
   <ellipse cx="300" cy="166" rx="70" ry="30" fill="url(#${id}hl)"/><ellipse cx="246" cy="268" rx="34" ry="24" fill="url(#${id}bl)"/><ellipse cx="354" cy="268" rx="34" ry="24" fill="url(#${id}bl)"/>
   <path d="M291,214 C288,238 284,256 281,268 Q282,282 300,285 Q318,282 319,268" fill="none" stroke="${c.shade}" stroke-width="3.4" stroke-linecap="round" opacity=".75"/>
   <ellipse cx="290" cy="278" rx="6" ry="3" fill="#A9684E" opacity=".75"/><ellipse cx="310" cy="278" rx="6" ry="3" fill="#A9684E" opacity=".75"/><ellipse cx="301" cy="266" rx="8" ry="6" fill="#fff" opacity=".25"/>
   <path d="M293,292 q7,4 14,0" fill="none" stroke="${c.shade}" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>
   <g class="eyes"><g transform="translate(344,216)">${eye(false)}</g><g transform="translate(256,216)">${eye(true)}</g></g>
   <g class="shut" style="display:none"><g transform="translate(344,216)">${eyeShut(false)}</g><g transform="translate(256,216)">${eyeShut(true)}</g></g>
   <g class="brows"><path d="M316,186 Q346,170 378,184 Q382,188 378,191 Q346,180 318,193 Q312,190 316,186 Z" fill="${c.brow}"/><path d="M284,186 Q254,170 222,184 Q218,188 222,191 Q254,180 282,193 Q288,190 284,186 Z" fill="${c.brow}"/></g>
   <g class="mouth" transform="translate(300,306)">${mouth(0, 'm0')}${mouth(7, 'm1')}${mouth(15, 'm2')}${mouth(24, 'm3')}${mouthO}</g>
   <path d="M286,338 q14,6 28,0" fill="none" stroke="${c.shade}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>
   <path d="M206,224 C196,116 258,90 318,94 C372,98 404,136 394,226 C386,176 366,146 336,132 C304,160 252,170 226,184 C216,196 210,210 206,224 Z" fill="url(#${id}hr)"/>
   
   <g fill="none" stroke="${c.hairHi}" stroke-linecap="round" opacity=".55"><path d="M244,128 Q294,104 348,122" stroke-width="5"/><path d="M228,158 Q270,132 322,128" stroke-width="4"/><path d="M352,138 Q376,160 384,196" stroke-width="4"/></g>
  </g></g>
 </g>
</svg>`;
    const wrap = document.createElement('div');
    wrap.style.cssText = `position:absolute;left:${c.x - (W * c.scale) / 2}px;top:${1920 - H * c.scale + c.dy}px;width:${W}px;height:${H}px;transform-origin:0 0;transform:scale(${c.scale})`;
    wrap.innerHTML = svg; E.presenterEl.appendChild(wrap);
    const q = (s) => wrap.querySelector(s); const head = q('.head'), brows = q('.brows'), bust = q('.bust'), eyes = q('.eyes'), shut = q('.shut'); const irises = wrap.querySelectorAll('.iris');
    const mouths = [0, 1, 2, 3, 4].map((i) => q('.m' + i));
    if (c.enter > 0) { gsap.set(wrap, { y: 700 * c.scale }); E.tl.to(wrap, { y: 0, duration: 0.55, ease: 'back.out(1.2)' }, c.enter); }
    const D = E.D, fps = E.fps; const blinks = []; { let t = 1.3, i = 0; while (t < E.dur) { blinks.push(t); t += 2.4 + E.rnd(i++ + 5) * 2.8; } }
    const looks = c.looks || [];   // [{t0,t1,x,y}] glance offsets
    E.onFrame((t) => {
      const f = Math.round(t * fps), f2 = f - (f % 2); const e = Math.max(D.env[f2] || 0, D.env[f2 + 1] || 0, 0.5 * (D.env[f2 - 1] || 0));
      let m = e < 0.07 ? 0 : e < 0.24 ? 1 : e < 0.5 ? 2 : 3; if (m === 2 && E.rnd(f2 + 3) > 0.74) m = 4;
      mouths.forEach((el, i) => (el.style.display = i === m ? '' : 'none'));
      const bl = blinks.some((b) => t >= b && t < b + 0.12); eyes.style.display = bl ? 'none' : ''; shut.style.display = bl ? '' : 'none';
      let em = 0; for (const w of D.words) { if (w.em && t > w.s - 0.1 && t < w.e + 0.25) { em = Math.min(E.clamp((t - (w.s - 0.1)) / 0.12), E.clamp((w.e + 0.25 - t) / 0.2)); break; } }
      let lx = 0, ly = 0; for (const g of looks) { if (t >= g.t0 && t < g.t1) { const k = Math.min(E.clamp((t - g.t0) / 0.15), E.clamp((g.t1 - t) / 0.15)); lx = g.x * k; ly = g.y * k; } }
      irises.forEach((ir) => ir.setAttribute('transform', `translate(${lx.toFixed(1)} ${ly.toFixed(1)})`));
      const rot = 1.6 * Math.sin(t * 0.95 + 1) + 0.8 * Math.sin(t * 2.2) + em * 2.4 + lx * 0.25;
      head.setAttribute('transform', `rotate(${rot.toFixed(2)} 300 340) translate(0 ${(-em * 5 - (m > 1 ? 1.5 : 0)).toFixed(2)})`);
      brows.setAttribute('transform', `translate(0 ${(-em * 6 - (ly < 0 ? 2 : 0)).toFixed(2)})`);
      bust.setAttribute('transform', `translate(0 ${(1.8 * Math.sin(t * 1.6)).toFixed(2)})`);
    });
    return { el: wrap, cfg: c };
  };
})();
