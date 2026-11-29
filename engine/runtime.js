/* EHC video runtime: deterministic, seekable stage. Everything on screen is a pure function of time t,
   so a headless browser can render frame by frame. Animation cues are looked up by spoken word. */
(function () {
  const D = window.DATA;
  const E = (window.EHC = { D, fps: D.fps, dur: D.duration, frameFns: [], t: 0 });
  gsap.registerPlugin(MotionPathPlugin, DrawSVGPlugin, MorphSVGPlugin, CustomEase);
  gsap.ticker.lagSmoothing(0);
  gsap.defaults({ lazy: false, overwrite: false, ease: 'power2.out' });
  E.tl = gsap.timeline({ paused: true });

  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');
  function find(word, n, line) {
    const k = norm(word); let c = 0;
    for (const w of D.words) {
      if (line != null && w.line !== line) continue;
      if (norm(w.w) === k && ++c === (n || 1)) return w;
    }
    throw new Error('cue not found: "' + word + '" #' + (n || 1) + (line != null ? ' in line ' + line : ''));
  }
  /** time the n-th occurrence of a word starts (optionally inside one script line) */
  E.T = (word, n, off, line) => find(word, n, line).s + (off || 0);
  E.Te = (word, n, off, line) => find(word, n, line).e + (off || 0);
  E.TL = (line, word, n, off) => find(word, n, line).s + (off || 0);
  E.L = (i, off) => D.lines[i].s + (off || 0);
  E.Le = (i, off) => D.lines[i].e + (off || 0);
  E.onFrame = (fn) => E.frameFns.push(fn);
  E.clamp = (x, a, b) => Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, x));
  E.ease = { out: (p) => 1 - Math.pow(1 - p, 3), io: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    back: (p) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); } };
  /** deterministic pseudo-random in [0,1) */
  E.rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  const stage = document.getElementById('stage');
  ['bg', 'scenes', 'notes', 'presenter', 'captions', 'logo'].forEach((id) => {
    const d = document.createElement('div'); d.id = id; stage.appendChild(d); E[id + 'El'] = d;
  });

  E.init = function (cfg) {
    E.cfg = cfg; const th = (E.theme = cfg.theme);
    E.bgEl.style.background = th.bg;
    if (th.bgHTML) E.bgEl.innerHTML = th.bgHTML;
    // logo
    const lg = Object.assign({ x: 56, y: 92, w: 176, variant: 'color', opacity: 1 }, cfg.logo || {});
    E.logoEl.innerHTML = '<img src="../../brand/' + (lg.variant === 'white' ? 'logo-white.svg' : 'logo-full.svg') +
      '" style="position:absolute;left:' + lg.x + 'px;top:' + lg.y + 'px;width:' + lg.w + 'px;opacity:' + lg.opacity + '">';
    buildCaptions(Object.assign({ y: 250, size: 68, style: 'pill', weight: 800, font: 'Hanken', dimOpacity: 0.5 }, cfg.captions || {}));
  };

  /* ---------- scenes ---------- */
  E.scene = function (id, html, tIn, tOut, opt) {
    opt = Object.assign({ in: 'fade', out: 'fade', dIn: 0.4, dOut: 0.3 }, opt || {});
    const s = document.createElement('div'); s.className = 'scene'; s.id = id; s.innerHTML = html; E.scenesEl.appendChild(s);
    const from = { autoAlpha: 0 }, to = { autoAlpha: 1, duration: opt.dIn, ease: 'power2.out' };
    if (opt.in === 'zoom') { from.scale = 1.25; to.scale = 1; to.ease = 'power3.out'; }
    if (opt.in === 'zoomout') { from.scale = 0.8; to.scale = 1; to.ease = 'power3.out'; }
    if (opt.in === 'up') { from.y = 120; to.y = 0; to.ease = 'power3.out'; }
    if (opt.in === 'left') { from.x = 240; to.x = 0; to.ease = 'power3.out'; }
    if (opt.in === 'right') { from.x = -240; to.x = 0; to.ease = 'power3.out'; }
    gsap.set(s, Object.assign({ transformOrigin: opt.origin || '540px 920px' }, from));
    E.tl.to(s, to, tIn);
    if (tOut != null) {
      const o = { autoAlpha: 0, duration: opt.dOut, ease: 'power2.in' };
      if (opt.out === 'zoom') o.scale = 1.35;
      if (opt.out === 'zoomin') o.scale = 2.2;
      if (opt.out === 'down') o.y = 140;
      if (opt.out === 'left') o.x = -260;
      if (opt.out === 'right') o.x = 260;
      E.tl.to(s, o, tOut);
    }
    return s;
  };
  /** small source / disclaimer line */
  E.note = function (text, tIn, tOut, x, y, color) {
    const n = document.createElement('div'); n.className = 'note'; n.textContent = text;
    n.style.left = (x == null ? 70 : x) + 'px'; n.style.top = (y == null ? 1392 : y) + 'px'; n.style.color = color || E.theme.dim;
    E.notesEl.appendChild(n);
    E.tl.to(n, { opacity: 1, duration: 0.3 }, tIn); if (tOut != null) E.tl.to(n, { opacity: 0, duration: 0.25 }, tOut);
    return n;
  };
  /* convenience tweens on the master timeline */
  E.set = (sel, vars) => gsap.set(sel, vars);
  E.to = (sel, vars, t) => E.tl.to(sel, vars, t);
  E.pop = (sel, t, vars) => { gsap.set(sel, { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' });
    return E.tl.to(sel, Object.assign({ scale: 1, autoAlpha: 1, duration: 0.42, ease: 'back.out(1.8)' }, vars || {}), t); };
  E.show = (sel, t, vars) => { gsap.set(sel, { autoAlpha: 0 }); return E.tl.to(sel, Object.assign({ autoAlpha: 1, duration: 0.3 }, vars || {}), t); };
  E.rise = (sel, t, vars) => { gsap.set(sel, { autoAlpha: 0, y: 40 }); return E.tl.to(sel, Object.assign({ autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out' }, vars || {}), t); };
  E.hide = (sel, t, vars) => E.tl.to(sel, Object.assign({ autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, vars || {}), t);
  E.draw = (sel, t, vars) => { gsap.set(sel, { drawSVG: '0%' }); return E.tl.to(sel, Object.assign({ drawSVG: '100%', duration: 0.6, ease: 'power2.inOut' }, vars || {}), t); };
  /** animated number: el.textContent = fmt(value) */
  E.count = (sel, t, from, to, dur, fmt) => { const o = { v: from }; const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
    el.textContent = (fmt || String)(from);
    return E.tl.to(o, { v: to, duration: dur || 0.8, ease: 'power2.out', onUpdate: () => { el.textContent = (fmt || ((v) => Math.round(v)))(o.v); } }, t); };

  /* ---------- captions: word by word, locked to the voice ---------- */
  function buildCaptions(c) {
    const th = E.theme; const chunks = []; let cur = null;
    D.words.forEach((w, i) => {
      if (!cur || cur.line !== w.line || cur.chunk !== w.chunk) { cur = { line: w.line, chunk: w.chunk, words: [] }; chunks.push(cur); }
      cur.words.push(w); w.i = i;
    });
    chunks.forEach((ch, ci) => {
      ch.s = ch.words[0].s - 0.06;
      const nxt = chunks[ci + 1];
      ch.e = nxt ? Math.min(nxt.words[0].s - 0.06, ch.words[ch.words.length - 1].e + 0.55) : ch.words[ch.words.length - 1].e + 0.7;
      const el = document.createElement('div'); el.className = 'cap';
      el.style.cssText += ';top:' + c.y + 'px;font-size:' + c.size + 'px;font-weight:' + c.weight + ';font-family:' + c.font + ';color:' + th.ink + ';letter-spacing:-0.01em';
      ch.words.forEach((w) => {
        const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = w.w; w.el = sp;
        if (w.em) {
          const d = document.createElement('span'); d.className = 'deco'; w.deco = d; sp.appendChild(d);
          const st = c.style;
          if (st === 'pill') d.style.cssText = 'left:-.22em;right:-.22em;top:.04em;bottom:-.02em;border-radius:.3em;background:' + th.accent + ';transform-origin:0 50%';
          if (st === 'frame') { d.style.cssText = 'left:-.2em;right:-.2em;top:.02em;bottom:-.02em;border:5px solid ' + th.accent + ';border-radius:.12em;transform-origin:0 50%';
            d.innerHTML = '<i style="position:absolute;left:-12px;top:-12px;width:19px;height:19px;border-radius:50%;background:' + th.accent + '"></i><i style="position:absolute;right:-12px;bottom:-12px;width:19px;height:19px;border-radius:50%;background:' + th.accent + '"></i>'; }
          if (st === 'marker') d.style.cssText = 'left:-.1em;right:-.1em;bottom:.02em;height:.34em;border-radius:.2em .5em .25em .6em;background:' + th.accent + ';opacity:.85;transform-origin:0 50%;transform:rotate(-1.2deg)';
          if (st === 'under') d.style.cssText = 'left:0;right:0;bottom:-.06em;height:.11em;border-radius:.1em;background:' + th.accent + ';transform-origin:0 50%';
          if (st === 'serif') { sp.style.fontFamily = 'Fraunces'; sp.style.fontStyle = 'italic'; sp.style.fontWeight = 700; sp.style.letterSpacing = '-0.02em'; }
        }
        el.appendChild(sp); el.appendChild(document.createTextNode(' '));
      });
      E.captionsEl.appendChild(el); ch.el = el;
    });
    const emInk = c.emInk || (c.style === 'pill' ? '#fff' : (c.style === 'glow' || c.style === 'serif') ? th.accent : th.ink);
    E.onFrame((t) => {
      for (const ch of chunks) {
        const on = t >= ch.s && t < ch.e;
        ch.el.style.visibility = on ? 'visible' : 'hidden';
        if (!on) continue;
        const fade = E.clamp((ch.e - t) / 0.12);
        ch.el.style.opacity = fade;
        ch.words.forEach((w, k) => {
          const p = E.clamp((t - (w.s - 0.05)) / 0.16), q = E.ease.back(p);
          const nx = ch.words[k + 1]; const active = t >= w.s - 0.05 && (!nx || t < nx.s - 0.05);
          w.el.style.opacity = p <= 0 ? 0 : (active || w.em ? 1 : c.dimOpacity + (1 - c.dimOpacity) * (1 - E.clamp((t - (nx ? nx.s : w.e)) / 0.2)));
          w.el.style.transform = 'translateY(' + (1 - q) * 22 + 'px) scale(' + (0.86 + 0.14 * q) + ')';
          if (w.em) {
            const g = E.ease.out(E.clamp((t - w.s) / 0.22));
            w.el.style.color = g > 0.3 ? emInk : th.ink;
            if (w.deco && c.style !== 'serif') w.deco.style.transform = 'scaleX(' + g + ')' + (c.style === 'marker' ? ' rotate(-1.2deg)' : '');
            if (c.style === 'glow') w.el.style.textShadow = '0 0 ' + 26 * g + 'px ' + th.accent;
          }
        });
      }
    });
  }

  E.seek = function (t) {
    E.t = t; E.tl.time(t, false);
    for (const fn of E.frameFns) fn(t);
  };
  E.start = function () {
    const done = () => { E.seek(0); window.__ready = true; };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => {
      const imgs = Array.from(document.images).filter((i) => !i.complete);
      if (!imgs.length) return done();
      let n = imgs.length; imgs.forEach((i) => { i.onload = i.onerror = () => { if (--n === 0) done(); }; });
    });
  };
})();
