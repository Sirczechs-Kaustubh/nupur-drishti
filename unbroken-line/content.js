/* The two small working parts every design shares: the doubt picker and the case check. */
const DOUBTS = [
  { say: 'He does not work where he says he does.', fact: 'Whether the employer, the role and the dates he gave are true.', how: 'Employment and education checks, public records and community references.', not: 'We will not open private bank or phone records.', to: 'Background verification' },
  { say: 'Someone inside is leaking our pricing.', fact: 'Who had access, what left the company and when.', how: 'A review of logs, emails and records your company lawfully holds.', not: 'We will not break into anyone’s private accounts.', to: 'Corporate due diligence' },
  { say: 'Those late meetings do not add up.', fact: 'Where the person goes in public, with times and photographs.', how: 'Observation from public places only, logged as it happens.', not: 'We will not enter private premises or track a phone.', to: 'Discreet surveillance' },
  { say: 'He took the money and disappeared.', fact: 'Whether he can be lawfully located, so legal notice can reach him.', how: 'Open sources, last known addresses and existing case papers.', not: 'We will not find someone for a person who means them harm.', to: 'Skip tracing' }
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
  document.querySelectorAll('[data-next]').forEach(b => b.addEventListener('click', () => {
    document.querySelector('[data-note]').textContent = 'The intake form comes in the next stage. Nothing was sent.';
  }));
})();
