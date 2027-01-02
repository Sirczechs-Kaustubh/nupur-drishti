/* The two small working parts every design shares: the doubt picker and the case check. */
const DOUBTS = [
  { say: 'He does not work where he says he does.', fact: 'Whether his name, his job and his single status are true.', how: 'Identity and employment checks, and public records.', not: 'We will not open private messages, bank or phone records.', to: 'Dating Safety Check' },
  { say: 'Their family’s story keeps changing.', fact: 'Whether the career, education and family background you were told hold up.', how: 'Career and education checks, family background and public court records.', not: 'We will not open private bank records.', to: 'Pre-Marriage Check' },
  { say: 'Those late meetings do not add up.', fact: 'Where the person goes in public, with times and photographs.', how: 'Observation from public places only, logged as it happens.', not: 'We will not enter private premises or track a phone.', to: 'Marriage Loyalty Check' },
  { say: 'I worry about my child at the other house.', fact: 'What the living conditions and the care are like, set down as facts.', how: 'Lawful, factual notes, written so a family lawyer can review them.', not: 'We will not enter the home or approach your child.', to: 'Child & Home Safety Check' }
];
(() => {
  const pick = document.querySelector('[data-doubts]');
  if (pick) {
    const btns = [...pick.querySelectorAll('[data-doubt]')], out = pick.querySelector('[data-answer]'), home = out.parentNode, next = out.nextSibling, small = matchMedia('(max-width: 899px)'); let now = 0;
    btns.forEach(b => { const e = document.createElement('em'); b.append(e); });
    /* on a phone the answer opens directly under the doubt that was tapped */
    const place = () => { if (small.matches) btns[now].after(out); else if (out.parentNode !== home) home.insertBefore(out, next); };
    const show = (i, tapped) => {
      const y = btns[i].getBoundingClientRect().top; now = i;
      btns.forEach((b, n) => { b.setAttribute('aria-pressed', n === i); b.lastChild.textContent = n === i ? 'Answer shown' : 'See the answer'; });
      for (const k of ['fact', 'how', 'not', 'to']) out.querySelector(`[data-${k}]`).textContent = DOUBTS[i][k];
      place(); if (tapped) scrollBy({ top: btns[i].getBoundingClientRect().top - y, behavior: 'instant' });
      if (tapped && !Motion.still) { out.animate([{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
      pick.dispatchEvent(new CustomEvent('pick', { detail: i }));
    };
    btns.forEach((b, i) => b.addEventListener('click', () => show(i, true))); small.addEventListener('change', place); show(0);
  }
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
  /* contact form: choosing a service starts the message for the visitor */
  const ask = document.querySelector('[data-ask]'), note = ask.querySelector('[data-note]'); let started = '';
  document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click', () => {
    if (ask.message.value === started) ask.message.value = started = `I would like to ask about the ${a.dataset.service}.\n`;
  }));
  ask.addEventListener('submit', e => { e.preventDefault(); note.textContent = 'This is a design preview, so nothing was sent.'; });
  /* the record: build the windows, then light them once when they come into view */
  document.querySelectorAll('.rec > div').forEach(box => {
    const kind = ['wall', 'blinds', 'nights'].find(k => k in box.dataset), n = +box.dataset[kind], win = box.querySelector('.r-win'), num = box.querySelector('[data-to]'), to = +num.dataset.to;
    if (kind !== 'wall') win.style.setProperty('--n', n);
    let r = 7; const rand = () => (r = r * 16807 % 2147483647) / 2147483647; rand();
    for (let i = 0; i < n; i++) { const w = document.createElement('i'), q = rand(); if (kind === 'wall' && q > .8) w.className = 'w'; w.style.setProperty('--d', (kind === 'wall' ? (i / n * .55 + q * .45) * 1500 : i * 130) + 'ms'); win.append(w); }
    if (Motion.still) { box.classList.add('on'); return; }
    /* the real figure stays in the page until the box comes into view, so search engines and screen readers never read 0 */
    let ready = false, begun = false;
    const eye = new IntersectionObserver(e => { const now = e[e.length - 1]; if (!now.isIntersecting) return; if (!ready) { ready = true; num.textContent = 0; setTimeout(begin, 1500); } if (now.intersectionRatio >= .35) begin(); }, { threshold: [0, .35] });
    const begin = () => { if (begun) return; begun = true; eye.disconnect(); box.classList.add('on'); let t0; const run = t => { t0 = t0 || t; const p = Math.min(1, (t - t0) / (kind === 'wall' ? 1800 : 1200)); num.textContent = Math.round(to * p); if (p < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); };
    eye.observe(box);
  });
})();
