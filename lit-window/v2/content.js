/* The case check, the contact form and the numbers. */
(() => {
  const check = document.querySelector('[data-check]');
  if (check) {
    const res = check.querySelector('[data-result]'), ans = {};
    const paint = () => {
      const v = Object.values(ans), yes = v.includes('yes'), clear = v.length === 3 && !yes;
      check.dataset.state = yes ? 'no' : clear ? 'ok' : 'open';
      res.querySelector('h3').textContent = yes ? 'We cannot take this case.' : clear ? 'You can go ahead to intake.' : 'Answer the three questions.';
      res.querySelector('p').textContent = yes ? 'Intake stops here and nothing is kept. If you or someone else is in danger, call 112.' : clear ? 'Next you read the mutual agreement, then tell us what you need to know.' : 'One yes stops the intake before any details are taken.';
    };
    check.querySelectorAll('[data-q] button').forEach(b => b.addEventListener('click', () => {
      const q = b.closest('[data-q]'); ans[q.dataset.q] = b.value;
      q.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b)); paint();
    }));
  }
  const ask = document.querySelector('[data-ask]'), note = ask.querySelector('[data-note]');
  ask.addEventListener('submit', e => { e.preventDefault(); note.textContent = 'This is a design preview, so nothing was sent.'; });
  /* the record: build the windows, then light them once when they come into view */
  document.querySelectorAll('.rec > div').forEach(box => {
    const kind = ['wall', 'blinds', 'nights'].find(k => k in box.dataset), n = +box.dataset[kind], win = box.querySelector('.r-win'), num = box.querySelector('[data-to]'), to = +num.dataset.to; if (kind !== 'wall') win.style.setProperty('--n', n);
    let r = 7; const rand = () => (r = r * 16807 % 2147483647) / 2147483647; rand();
    for (let i = 0; i < n; i++) { const w = document.createElement('i'), q = rand(); if (kind === 'wall' && q > .8) w.className = 'w'; w.style.setProperty('--d', (kind === 'wall' ? (i / n * .5 + q * .5) * 1600 : i * 150) + 'ms'); win.append(w); }
    if (Motion.still) { box.classList.add('on'); return; }
    /* the real figure stays in the page until the box comes into view, so search engines and screen readers never read 0 */
    let ready = false, begun = false;
    const begin = () => { if (begun) return; begun = true; eye.disconnect(); box.classList.add('on'); let t0; const run = t => { t0 = t0 || t; const p = Math.min(1, (t - t0) / 1800); num.textContent = Math.round(to * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); };
    const eye = new IntersectionObserver(e => { const now = e[e.length - 1]; if (!now.isIntersecting) return; if (!ready) { ready = true; num.textContent = 0; setTimeout(begin, 1500); } if (now.intersectionRatio >= .35) begin(); }, { threshold: [0, .35] });
    eye.observe(box);
  });
  /* phone and tablet menu */
  const open = document.querySelector('.open'), menu = on => { document.body.classList.toggle('menu', on); open.setAttribute('aria-expanded', on); open.textContent = on ? 'Close' : 'Menu'; };
  open.addEventListener('click', () => menu(!document.body.classList.contains('menu')));
  document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => menu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu')) { menu(false); open.focus(); } });
})();
