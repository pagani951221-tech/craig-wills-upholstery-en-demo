// The page without the 3D: the cover picker, the quote email, the header. scene.js listens for "cover" and draws it on the chair.
(() => {
  const q = s => document.querySelector(s), CLOTH = { velvet: [['mustard', '#A2701F'], ['plum', '#5E2A48'], ['teal', '#1C5A5C']], leather: [['tan', '#A9622B'], ['oxblood', '#74211F'], ['black', '#2A2827']], vinyl: [['red', '#9E2A2A'], ['sea green', '#3A736D'], ['white', '#CFCCBF']], wool: [['grey', '#7F868D'], ['moss', '#5F7038'], ['rust', '#A8512F']], canvas: [['sand', '#C0AE84'], ['navy', '#2B3D63'], ['olive', '#6A6C40']] };
  const cap = s => s[0].toUpperCase() + s.slice(1); q('#cover').innerHTML = Object.keys(CLOTH).map(k => `<optgroup label="${cap(k)}">${CLOTH[k].map(([n]) => `<option>${cap(n)} ${k}</option>`).join('')}</optgroup>`).join(''); q('#form').addEventListener('submit', e => { e.preventDefault(); const t = q('[name=thing]:checked').value; location.href = `mailto:craigwills@xtra.co.nz?subject=${encodeURIComponent(`Quote for a ${t}`)}&body=${encodeURIComponent(`Hello Craig,\n\nI have a ${t} that ${q('#need').value}. I’m thinking of ${q('#cover').value.toLowerCase()}.\n\nIt’s kept at: (your suburb or street)\nA good time to call me: (time and number)\n\nCould I get a free quote? I’ll attach a photo.\n\nThank you`)}`; q('#note').textContent = 'There should be a draft open in your email app. A photo helps, if you can add one.'; });
})();
// The change: a zip runs down the picture. Behind the slider the two halves fold away from the next one.
const PV = {
  d: 1700, w: .5,
  swap({ box, a, b, W, H, mv, el, copy }) {
    const L = Math.hypot(W, H) * 1.15, X = W / 2, t = Math.max(9, Math.min(W, H) * .016), N = 44;
    const io = (v, p) => { v = Math.min(1, Math.max(0, v)); return v < .5 ? .5 * (2 * v) ** p : 1 - .5 * (2 - 2 * v) ** p; };
    // y of the slider, and how far the halves lean away
    const y = v => -60 + (H + 130) * io((v - .06) / .62, 1.7), g = v => 17 * io((v - .05) / .3, 1.6) + 73 * Math.max(0, (v - .56) / .44) ** 2.2;
    const keys = f => Array.from({ length: N + 1 }, (_, j) => ({ transform: f(y(j / N), g(j / N)), offset: j / N }));
    const teeth = `repeating-linear-gradient(180deg,#f3dda0 0 ${t * .3}px,#a87a2c ${t * .3}px ${t * .62}px,rgba(30,22,8,.85) ${t * .62}px ${t}px)`;
    // the shade the cloth throws on what lies under it
    for (const s of [1, -1]) mv(el('fxl', box, `left:${s > 0 ? 0 : -90}px;top:${-L}px;width:90px;height:${L}px;transform-origin:${s > 0 ? 0 : 90}px ${L}px;background:linear-gradient(${s > 0 ? 90 : 270}deg,rgba(12,16,28,.5),transparent)`), keys((y, g) => `translate(${X}px,${y}px) rotate(${-s * g}deg)`));
    for (const s of [1, -1]) {
      const o = el('fxl', box, `left:${s > 0 ? -L : 0}px;top:${-L}px;width:${L}px;height:${2 * L}px;transform-origin:${s > 0 ? L : 0}px ${L}px`), i = el('fxh', o, `transform-origin:${s > 0 ? L : 0}px ${L}px`), x0 = s > 0 ? L : 0;
      const c = el('fxl', i, `left:${x0 + (s > 0 ? 0 : X)}px;top:${L}px;width:${X}px;height:${H}px`); copy(a, c, s > 0 ? 0 : -X, 0);
      el('fxl', o, `${s > 0 ? 'right' : 'left'}:0;top:0;width:${t * 7}px;height:${L}px;background:linear-gradient(${s > 0 ? 270 : 90}deg,#26324a ${t * 1.1}px,rgba(38,50,74,.92) ${t * 2.6}px,rgba(12,16,28,.34) ${t * 2.7}px,transparent)`);
      el('fxl', o, `${s > 0 ? 'right' : 'left'}:0;top:0;width:${t * .9}px;height:${L}px;background:${teeth}`);
      mv(o, keys((y, g) => `translate(${X}px,${y}px) rotate(${-s * g}deg)`)); mv(i, keys((y, g) => `rotate(${s * g}deg) translate(${-X}px,${-y}px)`));
    }
    // the part that is still closed
    const z = el('fxl', box, `left:${X - t * 3.4}px;top:0;width:${t * 6.8}px;height:${H}px`), zi = el('fxh', z, `background:${teeth} 50% 0/${t * 1.3}px 100% no-repeat,linear-gradient(90deg,transparent,#26324a 12% 88%,transparent)`);
    mv(z, keys(y => `translateY(${Math.max(0, y)}px)`)); mv(zi, keys(y => `translateY(${-Math.max(0, y)}px)`)); mv(z, [{ opacity: 0, offset: 0 }, { opacity: 1, offset: .07 }, { opacity: 1, offset: 1 }]);
    const w = Math.max(44, t * 5), h = w * 2.5;
    mv(el('fxl', box, `left:${X - w / 2}px;top:${-w * .5}px;width:${w}px;height:${h}px;overflow:visible`, `<svg viewBox="0 0 60 150" width="100%" height="100%"><defs><linearGradient id="zg" x1="0" x2="1"><stop offset="0" stop-color="#8a6120"/><stop offset=".35" stop-color="#ffe9ac"/><stop offset=".6" stop-color="#d4a64b"/><stop offset="1" stop-color="#77511a"/></linearGradient></defs><path d="M12 4h36l6 30-14 26H20L6 34Z" fill="url(#zg)" stroke="#5c3f12" stroke-width="1.5"/><path d="M24 20h12v34H24z" fill="#5c3f12" opacity=".55"/><path d="M22 44c0-8 16-8 16 0l5 88c0 14-26 14-26 0Zm8 66a7 7 0 1 0 .1 0Z" fill="url(#zg)" stroke="#5c3f12" stroke-width="1.5" fill-rule="evenodd"/></svg>`), keys(y => `translateY(${y}px)`));
    return b;
  }
};

// Photo version: one full-screen photograph per stop. Scrolling, the buttons, a sideways swipe or a tap on the picture bring the next one.
// How it changes is the site's own PV.swap: it puts the moving pieces into box and returns the scene that lies underneath; going back plays the same thing backwards.
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], { min, max, abs, round } = Math;
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, show = $('.pv'), wall = $('.pw', show), SC = $$('.ps', wall), SAY = $$('.py>*', show), TB = $$('[data-go]', show);
  const N = SC.length - 1, D = PV.d || 1100, EZ = 'cubic-bezier(.66,0,.2,1)';
  let cur = 0, want = 0, busy = false, hold = null, ht = 0, drift = [];
  const el = (c, p, css = '', html = '') => { const e = document.createElement('div'); e.className = c; e.style.cssText = css; e.innerHTML = html; p?.append(e); return e; };
  const poly = P => `polygon(${P.map(p => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(',')})`;

  function prep(a, b, back) {
    const W = wall.clientWidth, H = wall.clientHeight, A = [], box = el('fx');
    box.setAttribute('aria-hidden', 'true');
    // a second copy of a whole scene, in the state it is in now
    const copy = (s, p, x = 0, y = 0) => {
      const c = s.cloneNode(true), t = getComputedStyle($('img', s)).transform;
      c.classList.add('on'); c.style.cssText += `;inset:auto;left:${x}px;top:${y}px;width:${W}px;height:${H}px`;
      $$('img', c).forEach(i => { i.style.transform = t; }); p?.append(c); return c;
    };
    // mv(piece, from, to, start 0..1, end 0..1, easing) or mv(piece, whole list of keyframes)
    const mv = (e, f, to, t0 = 0, t1 = 1, ez = EZ) => {
      let K = f;
      if (!Array.isArray(f)) { K = [{ ...f, offset: 0 }]; if (t0) K.push({ ...f, offset: t0 }); K.at(-1).easing = ez; K.push({ ...to, offset: t1 }); if (t1 < 1) K.push({ ...to, offset: 1 }); }
      A.push(e.animate(K, { duration: D, fill: 'both', direction: back ? 'reverse' : 'normal' })); return e;
    };
    // a window of radius R (css gives its shape) that moves and grows over the picture while scene b stands still behind it; f(0..1) gives x, y from the middle and the scale
    const iris = (R, css, f, t0 = 0, t1 = 1) => {
      const k0 = 2 * R / min(W, H), w = el('fxl', box, `left:${W / 2 - R}px;top:${H / 2 - R}px;width:${2 * R}px;height:${2 * R}px;${css}`), i = el('fxh', w), n = 44, K = [], L = [];
      copy(b, i, W / 2 * -1 + R, H / 2 * -1 + R);
      for (let j = 0; j <= n; j++) {
        const { x = 0, y = 0, s } = f(j / n), g = min(1, s * k0), o = t0 + (t1 - t0) * j / n;
        K.push({ transform: `translate(${x}px,${y}px) scale(${s})`, offset: o }); L.push({ transform: `scale(${min(k0, 1 / s)}) translate(${-x * g}px,${-y * g}px)`, offset: o });
      }
      [K, L].forEach(q => { if (t0) q.unshift({ ...q[0], offset: 0 }); if (t1 < 1) q.push({ ...q.at(-1), offset: 1 }); });
      mv(w, K); mv(i, L); return w;
    };
    // for coverings: scene a is there until the middle, then it is gone
    const till = (t = .5) => mv(copy(a, box), [{ opacity: 1, offset: 0 }, { opacity: 1, offset: t }, { opacity: 0, offset: t }, { opacity: 0, offset: 1 }]);
    const under = PV.swap({ box, a, b, W, H, P: W < H, copy, mv, el, poly, till, iris });
    if (!back && under == b) {
      $$('img', b).forEach(i => mv(i, { transform: 'scale(1.12)' }, { transform: 'none' }, .1, 1, 'cubic-bezier(.2,.6,.2,1)'));
      $$('.pt', b).forEach((e, i) => mv(e, { translate: '0 .4em', opacity: 0 }, { translate: '0 0', opacity: 1 }, min(.6, (PV.w ?? .4) + .08 * i), 1, 'cubic-bezier(.2,.7,.2,1)'));
    }
    return { box, A, under };
  }
  async function swing(a, b, back) {
    const { box, A, under } = prep(a, b, back);
    under.classList.add('on'); wall.append(box); (under == b ? a : b).classList.remove('on');
    await Promise.all(A.map(x => x.finished));
    (back ? a : b).classList.add('on'); (back ? b : a).classList.remove('on'); A.forEach(x => x.cancel()); box.remove();
  }
  const ready = s => Promise.race([Promise.all($$('img', s).map(m => { m.loading = 'eager'; return m.decode().catch(() => { }); })), new Promise(r => setTimeout(r, 900))]);
  const ui = i => {
    show.dataset.i = i;
    const s = SC[i].style;
    document.documentElement.style.setProperty('--hk', s.getPropertyValue('--h') || s.getPropertyValue('--k'));
    SAY.forEach((e, k) => e.classList.toggle('on', k == i));
    TB.forEach(e => e.setAttribute('aria-pressed', e.dataset.go == i));
    dispatchEvent(new CustomEvent('stop', { detail: i }));
  };
  // while a picture stands still the camera moves in a little
  const live = () => { drift.forEach(d => d.cancel()); if (!RM) drift = $$('img', SC[cur]).map(i => i.animate([{ transform: 'none' }, { transform: 'scale(1.05)' }], { duration: 9000, easing: 'cubic-bezier(.35,0,.65,1)', fill: 'forwards' })); };
  async function go(i) {
    want = i; ui(i); if (busy) return; busy = true;
    while (cur != want) {
      const a = cur, b = want;
      await ready(SC[b]);
      if (!RM) await swing(SC[min(a, b)], SC[max(a, b)], b < a);
      cur = b; SC.forEach((s, k) => s.classList.toggle('on', k == b)); live();
    }
    busy = false;
  }
  // with a wall after the pictures (.up) the last picture stays one screen longer, for the wall to come up over it
  const span = () => show.offsetHeight - innerHeight * (show.classList.contains('up') ? 2 : 1), at = () => round(min(1, max(0, (scrollY - show.offsetTop) / span())) * N);
  // a button goes straight to its picture; the scroll position follows without playing the ones in between
  const jump = i => {
    hold = show.offsetTop + span() * i / N; clearTimeout(ht); ht = setTimeout(() => { hold = null; }, 1800);
    scrollTo({ top: hold, behavior: RM ? 'instant' : 'smooth' }); go(i);
  };
  addEventListener('scroll', () => {
    if (hold != null) { if (abs(scrollY - hold) < 3) hold = null; return; }
    const i = at(); if (i != want) go(i);
  }, { passive: true });
  ['wheel', 'touchstart'].forEach(e => addEventListener(e, () => { hold = null; }, { passive: true }));
  TB.forEach(b => b.addEventListener('click', () => jump(+b.dataset.go)));
  let x0 = 0, y0 = 0;
  wall.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
  wall.addEventListener('pointerup', e => {
    if (e.button || e.target.closest('a,button,label')) return;
    const x = e.clientX - x0, y = e.clientY - y0, i = abs(x) > 44 && abs(x) > 1.4 * abs(y) ? want - Math.sign(x) : abs(x) + abs(y) < 9 ? want + 1 : want;
    if (i != want && i >= 0 && i <= N) jump(i);
  });
  // the first time such layers are drawn costs a hitch: draw the middle of one change once, almost transparent, right after loading
  addEventListener('load', async () => {
    for (const s of SC) await ready(s);
    $$('.wk img').forEach(i => { if (i.offsetParent) i.loading = 'eager'; });   // not the wall for the other orientation
    if (RM || busy || cur) return;
    const { box, A } = prep(SC[0], SC[1]);
    box.style.opacity = .004;
    A.forEach(x => { if (box.contains(x.effect.target)) { x.pause(); x.currentTime = D * .45; } else x.cancel(); });
    wall.append(box); setTimeout(() => { A.forEach(x => x.cancel()); box.remove(); }, 250);
  });
  ui(0); live(); if (at()) go(at());
})();
