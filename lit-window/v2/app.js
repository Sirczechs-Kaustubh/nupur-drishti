/* Shared by the login, client portal and admin pages. Everything here is sample data: nothing is saved or sent. */
const SERVICES = [
  { key: 'dating', name: 'Dating Safety Check', time: '3–5 days', fee: 6000, site: 'office', scene: 1, text: 'A quick verification before getting serious with someone met online confirming their real identity, job, and whether they are actually single.' },
  { key: 'marriage', name: 'Pre-Marriage Check', time: '10–14 days', fee: 15000, site: 'home', scene: 0, text: 'A complete background check for arranged or love marriages, checking career, education, family background, financial stability, and public court records.' },
  { key: 'loyalty', name: 'Marriage Loyalty Check', time: '2–4 weeks', fee: 25000, site: 'street', scene: 2, text: 'Discreet, legal observation when a spouse suspects dishonesty, giving them clear, objective facts and peace of mind.' },
  { key: 'child', name: 'Child & Home Safety Check', time: '2–3 weeks', fee: 20000, site: 'trail', scene: 3, text: 'Helping parents and family lawyers gather safe, factual proof about a child’s living environment or caregiver habits during custody situations.' }
];
const LAW = 'Lawful methods only: no hacking, call-record theft, trespass or illegal GPS.';
const REFUND = 'If a case cannot be solved after investigation attempts, an eligible refund is issued.';
const FAQ = [["When does work begin?", ["Only after two things have happened: we have approved your case, and your payment is confirmed.", "We review every case first. You will not be asked to pay before it is approved."]], ["How long does a check take?", ["A Dating Safety Check usually takes 3 to 5 days and a Pre-Marriage Check 10 to 14 days. A Child & Home Safety Check takes 2 to 3 weeks, and a Marriage Loyalty Check 2 to 4 weeks.", "You can follow each stage from your account."]], ["Do I need a phone number?", ["No. Any email works and you can use an alias. You can also tell us when it is safe to contact you."]], ["Is my identity kept confidential?", ["Yes. Every briefing and active case is covered by mutual non-disclosure obligations. We never tell the person you ask about, or anyone else, who you are."]], ["What if the case can’t be solved?", ["If it cannot be solved after investigation attempts, an eligible refund is issued.", "We do not promise a particular outcome. We report only what we can verify."]], ["What is off limits?", ["Lawful methods only: no hacking, call-record theft, trespass or illegal GPS. Observation happens in public places, and we never pose as police."]], ["What do I receive at the end?", ["A final report that you download from your account. Times, places and sources are set out so that a lawyer can use it."]], ["What happens to my data after the case closes?", ["Raw investigative files are permanently purged 30 days after final dossier delivery unless you submit a written legal-hold request."]]];
const STAGES = ['Submitted', 'Approved', 'Paid & Unlocked', 'Active / Verification', 'Report Ready'];
const AT = { 'Pending Approval': 0, 'Awaiting Payment': 1, 'In Progress': 2, 'Verification': 3, 'Report Ready': 4 };
const ALL_STAGES = ['Submitted', 'Awaiting Payment', 'Needs Info', 'In Progress', 'Verification', 'Report Ready', 'Cancelled', 'Unsolvable: Refund Initiated', 'Refunded'];
const CLIENTS = [
  { id: 'lotus', name: 'Lotus', email: 'client@drishti.demo', area: 'Indiranagar' }, { id: 'cedar', name: 'Cedar', email: 'cedar@drishti.demo', area: 'Jayanagar' },
  { id: 'monsoon', name: 'Monsoon', email: 'monsoon@drishti.demo', area: 'Whitefield' }, { id: 'kite', name: 'Kite', email: 'kite@drishti.demo', area: 'Koramangala' },
  { id: 'banyan', name: 'Banyan', email: 'banyan@drishti.demo', area: 'Hebbal' }, { id: 'a17', name: '', email: 'a17@drishti.demo', area: '' }
];
const C = (id, client, svc, status, date, more = {}) => ({ id: 'DR-' + id, client, svc, status, date, fee: SERVICES[svc].fee, paid: ['In Progress', 'Verification', 'Report Ready', 'Refunded'].includes(status), updates: [], log: [[date, 'Case submitted']], ...more });
const CASES = [
  C(205, 'cedar', 1, 'Pending Approval', '2 Jan'), C(204, 'lotus', 0, 'Pending Approval', '2 Jan'), C(203, 'kite', 0, 'Pending Approval', '2 Jan'),
  C(202, 'lotus', 1, 'Awaiting Payment', '30 Dec', { log: [['30 Dec', 'Case submitted'], ['31 Dec', 'Approved. Invoice issued.']] }),
  C(201, 'banyan', 2, 'Awaiting Payment', '29 Dec', { log: [['29 Dec', 'Case submitted'], ['30 Dec', 'Approved. Invoice issued.']] }),
  C(200, 'lotus', 0, 'In Progress', '28 Dec', { updates: [['2 Jan', 'Identity check finished. The employment check is next.'], ['31 Dec', 'Work on your case has started.']], log: [['28 Dec', 'Case submitted'], ['29 Dec', 'Approved. Invoice issued.'], ['30 Dec', 'Payment received. Case unlocked.'], ['31 Dec', 'Work started']] }),
  C(199, 'monsoon', 0, 'In Progress', '27 Dec'),
  C(197, 'lotus', 2, 'Needs Info', '18 Dec', { paid: true, prev: 2, ask: ['Which weekdays does the routine change?', 'Which neighbourhood is most relevant?'], updates: [['1 Jan', 'We need two details from you before we go on.']], log: [['18 Dec', 'Case submitted'], ['19 Dec', 'Approved. Invoice issued.'], ['20 Dec', 'Payment received. Case unlocked.'], ['1 Jan', 'Info requested']] }),
  C(196, 'a17', 3, 'In Progress', '17 Dec'), C(195, 'kite', 2, 'Cancelled', '15 Dec', { log: [['15 Dec', 'Case submitted'], ['16 Dec', 'Cancelled by client']] }), C(194, 'monsoon', 1, 'Verification', '14 Dec'),
  C(191, 'cedar', 2, 'Report Ready', '10 Dec'),
  C(189, 'lotus', 3, 'Report Ready', '8 Dec', { updates: [['29 Dec', 'Your final report is unlocked.']], log: [['8 Dec', 'Case submitted'], ['9 Dec', 'Approved. Invoice issued.'], ['10 Dec', 'Payment received. Case unlocked.'], ['29 Dec', 'Final report unlocked']] }),
  C(187, 'banyan', 0, 'Report Ready', '5 Dec'), C(185, 'kite', 1, 'Refunded', '2 Dec', { log: [['2 Dec', 'Case submitted'], ['4 Dec', 'Payment received. Case unlocked.'], ['20 Dec', 'Unsolvable: refund initiated'], ['22 Dec', 'Refunded']] })
];
const TICKETS = [
  { from: 'A public visitor', email: 'visitor@drishti.demo', kase: 'Public inquiry', date: '3 Jan', text: 'Do you work outside Bengaluru?' },
  { from: 'Anonymous', email: 'a17@drishti.demo', kase: 'DR-196', date: '2 Jan', text: 'Can I change my safe contact window to after 8 pm?' },
  { from: 'Lotus', email: 'client@drishti.demo', kase: 'DR-197', date: '1 Jan', text: 'Can I send my answers on Monday evening?', reply: 'Yes. The case stays paused until we hear from you.', when: '2 Jan' }
];
const ICON = {
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  cases: '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
  add: '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>', lock: '<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',
  menu: '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>', today: '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
  clients: '<path d="M14 22v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1"/><path d="M22 16v-1a3 3 0 0 0-3-3h-4"/><circle cx="16" cy="5" r="3"/><circle cx="8" cy="11" r="3"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"/>'
};
const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const inr = n => '₹' + Number(n).toLocaleString('en-IN'), safe = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const who = c => CLIENTS.find(x => x.id === c.client), alias = x => x.name || 'Anonymous', svc = c => SERVICES[c.svc];
const closed = c => ['Cancelled', 'Refunded'].includes(c.status) || c.status.startsWith('Unsolv'), at = c => closed(c) ? -1 : c.status === 'Needs Info' ? c.prev : AT[c.status];
const money = c => c.status === 'Refunded' ? 'Refunded' : c.paid ? 'Paid' : c.status === 'Cancelled' ? 'Nothing due' : 'Unpaid';
/* five windows, one for each stage */
const mark = (c, i) => i <= at(c) ? 'on' : i === at(c) + 1 && !closed(c) ? (c.status === 'Needs Info' ? 'hold' : 'next') : '';
const five = c => `<span class="five" role="img" aria-label="${closed(c) ? 'Closed' : `Stage ${at(c) + 1} of 5: ${STAGES[at(c)]}`}">${STAGES.map((_, i) => `<i class="${mark(c, i)}"></i>`).join('')}</span>`;
const track = c => `<ol class="track">${STAGES.map((s, i) => `<li class="${mark(c, i)}">${s}${i === at(c) + 1 && !closed(c) ? `<small>${c.status === 'Needs Info' ? 'Paused until you reply' : 'Next'}</small>` : ''}</li>`).join('')}</ol>`;
const logList = a => `<ol class="log">${a.map(l => `<li><time>${l[0]}</time><span>${l[1]}</span></li>`).join('')}</ol>`;
const faqList = () => FAQ.map((f, i) => `<details${i ? '' : ' open'}><summary>${f[0]}</summary>${f[1].map((t) => `<p>${t}</p>`).join('')}</details>`).join('');
const note = text => { const n = $('#note'); n.textContent = text; n.classList.add('on'); clearTimeout(note.t); note.t = setTimeout(() => n.classList.remove('on'), 3200); };
const PREVIEW = 'This is a design preview, so nothing was saved or sent.';
document.addEventListener('submit', e => { e.preventDefault(); if (!e.target.matches('[data-own]')) note(PREVIEW); });
document.addEventListener('click', e => { const b = e.target.closest('[data-note]'); if (b) note(b.dataset.note || PREVIEW); });

/* one page, many screens: the part after # picks the screen, so every screen has its own address */
const Screens = (views, home) => {
  const show = first => {
    const name = location.hash.slice(1) || home, key = Object.keys(views).find(k => name === k || (k.endsWith('-') && name.startsWith(k))) || home, root = key.endsWith('-') ? views[key].tab : key;
    document.body.classList.remove('menu'); $$('.tabs button').forEach(b => b.setAttribute('aria-expanded', false));
    const out = views[key].show(name.slice(key.length)); if (out) { const m = $('main'); m.innerHTML = out; m.hidden = false; $$('[data-other]').forEach(x => x.hidden = true); views[key].ready?.(); }
    $$('.side nav a, .tabs a').forEach(a => a.getAttribute('href') === '#' + root ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const h = $('main:not([hidden]) h1, [data-other]:not([hidden]) h1'); document.title = (h ? h.textContent.replace(/\.$/, '') + ' | ' : '') + 'Drishti';
    if (!first) { scrollTo(0, 0); const t = $('main:not([hidden]), [data-other]:not([hidden])'); t?.focus({ preventScroll: true }); }
  };
  addEventListener('hashchange', () => show()); show(true);
  $$('.tabs button').forEach(b => b.addEventListener('click', () => { const on = document.body.classList.toggle('menu'); b.setAttribute('aria-expanded', on); if (on) $('.side a').focus({ preventScroll: true }); }));
  addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('menu'); });
};
const tab = (href, icon, label) => `<a href="#${href}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[icon]}</svg>${label}</a>`;

/* a still view of the night city, used by the login page and the survey */
const Scene = canvas => {
  let city = null, last = null; try { city = City.start(canvas); } catch (e) { city = null; }
  const flat = () => { const x = canvas.getContext('2d'); if (!x || !canvas.clientWidth) return; const w = canvas.width = canvas.clientWidth * 2, h = canvas.height = canvas.clientHeight * 2, k = Math.min(w / 1700, h / 1250); x.fillStyle = '#2C1240'; x.fillRect(0, 0, w, h); x.setTransform(k, 0, 0, k, w / 2 - 1023 * k, h * .42 - 800 * k); x.fillStyle = '#F0C45A'; for (const n of ['hat', 'eye', 'iris']) x.fill(new Path2D(LOGO[n]), 'evenodd'); };
  const draw = () => { if (!city) return flat(); if (!last) return; const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const a = w / h;
    if (last === 'logo') city.set({ t: [0, 16.8, 0], view: Math.max(44 / a, 40), yaw: 0, pitch: 0, shift: [0, 0], rise: 0, lights: [1, 0, 0, 0], scenes: [0, 0, 0, 0] });
    else { const s = SERVICES[last - 1], near = { office: 36, home: 27, street: 25, trail: 33 }[s.site]; city.set({ t: city.sites[s.site], view: near * Math.max(.72, .95 / a), yaw: Math.PI / 4, pitch: .6, shift: [0, 0], rise: 1, lights: [0, .30, 0, 0], scenes: [0, 1, 2, 3].map(i => +(i === s.scene)) }); } };
  new ResizeObserver(draw).observe(canvas);
  return { show(v) { last = v; draw(); } };
};
