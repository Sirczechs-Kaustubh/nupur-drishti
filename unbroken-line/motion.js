/* Scroll scenes. Each [data-scene] element gets --p, from 0 to 1.
   pin:   progress through a tall section with a sticky stage inside
   pass:  from first showing at the bottom to leaving at the top
   enter: from 95% down the screen to 40% down it                      */
const Motion = (() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.toggle('still', still);
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const scenes = [...document.querySelectorAll('[data-scene]')].map(el => ({ el, kind: el.dataset.scene, p: -1, fns: [] }));
  const goal = s => {
    if (still) return s.kind === 'pass' ? .5 : 1;
    const r = s.el.getBoundingClientRect(), v = innerHeight;
    if (s.kind === 'pin') return clamp(-r.top / Math.max(1, r.height - v));
    if (s.kind === 'pass') return clamp((v - r.top) / (v + r.height));
    return clamp((v * .95 - r.top) / (v * .55));
  };
  let on = false;
  const tick = () => {
    let busy = false;
    for (const s of scenes) {
      const g = goal(s), first = s.p < 0;
      const p = first || Math.abs(g - s.p) < .0006 ? g : s.p + (g - s.p) * .16;
      if (p !== s.p) { s.p = p; s.el.style.setProperty('--p', p.toFixed(4)); s.fns.forEach(f => f(p)); if (p !== g) busy = true; }
    }
    on = busy; if (busy) requestAnimationFrame(tick);
  };
  const wake = () => { if (!on) { on = true; requestAnimationFrame(tick); } };
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake);
  requestAnimationFrame(tick);
  return { still, clamp, wake, seg: (p, a, b) => clamp((p - a) / (b - a)),
    on(sel, f) { const s = scenes.find(s => s.el === document.querySelector(sel)); s.fns.push(f); if (s.p >= 0) f(s.p); } };
})();
