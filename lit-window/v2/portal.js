/* Client portal. Cases are grouped by whose turn it is: yours, ready for you, or with Drishti. */
const MINE = CASES.filter(c => c.client === 'lotus'), ME = CLIENTS[0];
const step = {
  'Pending Approval': c => ['We are reviewing your request. No payment is due yet.', `<a class="btn2" href="#case-${c.id}">Open case</a>`],
  'Awaiting Payment': c => [`Approved. Pay ${inr(c.fee)} to start the work.`, `<button class="btn" data-note="Payment opens here. ${PREVIEW}">Pay ${inr(c.fee)}</button>`],
  'Needs Info': c => ['Paused until you answer two questions.', `<a class="btn" href="#case-${c.id}">Answer now</a>`],
  'In Progress': c => [c.updates[0]?.[1] || 'Work is under way.', `<a class="btn2" href="#case-${c.id}">Open case</a>`],
  'Verification': c => ['We are verifying the findings.', `<a class="btn2" href="#case-${c.id}">Open case</a>`],
  'Report Ready': c => ['Your final report is unlocked.', `<button class="btn" data-note="Your report downloads here. ${PREVIEW}">Download report</button>`]
};
const row = c => { const s = step[c.status](c); return `<li><div><p class="name"><a href="#case-${c.id}">${svc(c).name}</a></p><p class="soft">${c.id}</p></div>${five(c)}<p>${s[0]}</p>${s[1]}</li>`; };
const list = (title, a) => a.length ? `<section><h2>${title}</h2><ul class="rows">${a.map(row).join('')}</ul></section>` : '';
const answer = c => `<form class="fields">${c.ask.map((q, i) => `<label>${q}<textarea name="a${i}"></textarea></label>`).join('')}<div class="acts"><button class="btn">Send answers</button></div></form>`;
const head = (h, p = '', side = '') => `<div class="head"><div><h1>${h}</h1>${p ? `<p class="soft">${p}</p>` : ''}</div>${side}</div>`;
const is = (...s) => MINE.filter(c => s.includes(c.status));

const room = c => {
  const ready = c.status === 'Report Ready', s = step[c.status](c);
  const action = c.status === 'Needs Info' ? `<section class="turn"><div><h2>We need two answers from you</h2><p class="soft">The case is paused. Work goes on once you reply.</p></div>${answer(c)}</section>`
    : c.status === 'Awaiting Payment' ? `<section class="turn"><div><h2>Pay ${inr(c.fee)} to start the work</h2><p class="soft">${REFUND}</p></div><div class="acts"><button class="btn" data-note="Payment opens here. ${PREVIEW}">Pay by UPI</button><button class="btn2" data-note="Payment opens here. ${PREVIEW}">Pay by card</button></div></section>`
    : `<section><p>${s[0]}</p></section>`;
  return `<a class="back" href="#cases">My cases</a>${head(svc(c).name, `${c.id}, submitted ${c.date}`)}${track(c)}
  ${action}
  <div class="split sec"><div>${c.updates.length ? `<section><h2>Updates from Drishti</h2>${logList(c.updates)}</section>` : `<section><h2>Updates from Drishti</h2><p class="soft">Updates appear here once work starts.</p></section>`}<section><h2>Activity</h2>${logList([...c.log].reverse())}</section></div>
  <div><div class="panel"><h2>Final report</h2><div class="pane ${ready ? 'lit' : ''}" aria-hidden="true"></div><p class="soft" style="margin-top:var(--s16)">${ready ? 'Unlocked. Raw files are purged 30 days after delivery.' : 'Sealed until the case reaches Report Ready.'}</p>${ready ? `<button class="btn" data-note="Your report downloads here. ${PREVIEW}">Download report</button>` : ''}</div>
  <div class="panel"><h2>Details</h2><dl class="facts"><dt>Fee</dt><dd>${inr(c.fee)}</dd><dt>Payment</dt><dd>${money(c)}</dd><dt>Usual time</dt><dd>${svc(c).time}</dd><dt>Shown as</dt><dd>Anonymous</dd><dt>Confidentiality</dt><dd>NDA protected</dd></dl>${['Pending Approval', 'Awaiting Payment'].includes(c.status) ? `<p class="soft" style="margin-top:var(--s24)">You can cancel any time before you pay.</p><button class="btn2" data-note="You would confirm here first. ${PREVIEW}">Cancel request</button>` : ''}</div></div></div>`;
};

const VIEWS = {
  home: { show() { const c = is('Needs Info')[0]; return `${head('One case is waiting for your answer.', 'Welcome back, Lotus.', '<a class="btn2" href="#new">Start a new case</a>')}
    <section class="turn" style="margin-top:0"><div><p class="name" style="font-size:var(--t4);line-height:var(--l4)">${svc(c).name}</p><p class="soft">${c.id}, paused since 1 Jan</p><p style="margin-top:var(--s24)">${five(c)}</p><p style="margin-top:var(--s24)"><a href="#case-${c.id}">Open the full case</a></p></div>${answer(c)}</section>
    ${list('Also your turn', is('Awaiting Payment'))}${list('Ready for you', is('Report Ready'))}${list('With Drishti', is('In Progress', 'Verification', 'Pending Approval'))}
    <p class="soft sec">Work begins only after Drishti Admin approves the case and payment is confirmed.</p>`; } },
  cases: { show() { return `${head('My cases', `${MINE.length} cases, newest first.`, '<a class="btn2" href="#new">Start a new case</a>')}<ul class="rows">${MINE.map(row).join('')}</ul>`; } },
  'case-': { tab: 'cases', show(id) { const c = MINE.find(x => x.id === id.toUpperCase()); return c ? room(c) : `${head('This case is not in your list.')}<a class="btn2" href="#cases">See my cases</a>`; } },
  vault: { show() { const due = MINE.filter(c => c.status === 'Awaiting Payment'); return `${head('Vault', 'Your reports and payments.')}
    <section><h2>Reports</h2>${MINE.filter(c => c.paid).sort((a, b) => at(b) - at(a)).map(c => { const r = c.status === 'Report Ready'; return `<div class="report"><div class="pane ${r ? 'lit' : ''}" aria-hidden="true"></div><div><p class="name">${svc(c).name}</p><p class="soft">${c.id}. ${r ? 'Unlocked on 29 Dec.' : 'Sealed until the report is ready.'}</p></div>${r ? `<button class="btn" data-note="Your report downloads here. ${PREVIEW}">Download report</button>` : `<a class="btn2" href="#case-${c.id}">Open case</a>`}</div>`; }).join('')}</section>
    <section><h2>Payments</h2><table class="stack short"><thead><tr><th>Case</th><th>Service</th><th>Status</th><th class="r">Amount</th></tr></thead><tbody>${MINE.map(c => `<tr><td class="under"><a href="#case-${c.id}">${c.id}</a></td><td class="service">${svc(c).name}</td><td class="end">${c.status === 'Pending Approval' ? 'Not due yet' : money(c)}</td><td class="r num">${inr(c.fee)}</td></tr>`).join('')}</tbody></table><p style="margin-top:var(--s24)">Paid so far: <strong>${inr(MINE.filter(c => c.paid).reduce((a, c) => a + c.fee, 0))}</strong>. Due now: <strong>${inr(due.reduce((a, c) => a + c.fee, 0))}</strong>.</p></section>`; } },
  profile: { show() { return `${head('Profile', 'We only need an email. Everything else is up to you.')}
    <ul class="shield"><li><i aria-hidden="true"></i>Alias set</li><li><i aria-hidden="true"></i>Email verified</li><li><i aria-hidden="true"></i>Confidentiality agreed</li></ul>
    <form class="fields sec" style="max-width:38rem"><label>Alias <span>(the only name we use)</span><input name="name" value="${ME.name}"></label><label>Area <span>(optional)</span><input name="city" value="${ME.area}"></label><label>Email<input type="email" value="${ME.email}" readonly></label>
    <label class="tick"><input type="checkbox" checked>I agree to confidentiality</label><label class="tick"><input type="checkbox">Hide my alias on the home screen</label><div class="acts"><button class="btn">Save profile</button></div></form>`; } },
  faq: { show() { return `${head('FAQ and about')}<div class="split"><section>${faqList()}</section><div class="panel"><h2>About Drishti</h2><p>Drishti is a Bengaluru verification service. Facts before feelings: lawful methods, need-to-know access and calm, documented reporting.</p></div></div>`; } },
  support: { show() { const t = TICKETS.find(x => x.from === 'Lotus'); return `${head('Support', 'Ask about a case or anything else.')}<div class="split"><section><h2>${t.kase}</h2><div class="talk"><p><time>You, ${t.date}</time>${t.text}</p><p class="us"><time>Drishti, ${t.when}</time>${t.reply}</p></div></section>
    <form class="panel fields"><h2 style="margin:0">New message</h2><label>About<select><option>No case</option>${MINE.map(c => `<option>${c.id}</option>`).join('')}</select></label><label>Message<textarea></textarea></label><button class="btn">Send message</button></form></div>`; } },
  'new': { show() { Survey.open(''); } }, 'new-': { tab: 'new', show(k) { Survey.open(k); } }
};

/* the survey: consent, the person, the questions for the chosen service, then a review */
const Survey = (() => {
  const ABOUT = ['Your relationship to the subject', 'Your preferred alias', 'Safe contact window', 'Emergency safe-word', 'Subject name or alias', 'Subject age', 'Subject city'];
  const HINT = { 'Safe contact window': 'for example, weekdays 7 to 9 pm', 'Emergency safe-word': 'so we know it is really you' };
  const ASK = [
    ['Where did you meet, and how long have you been talking?', 'Claimed employer, role and city', 'Public social handles or phone', 'Red flags to verify'],
    [['Arranged or love marriage', 'Arranged', 'Love'], 'Wedding timeline', 'Claimed education, employer and income', 'Family hometown or address', ['Priority check', 'Court records', 'Prior marriage', 'Debts / lifestyle', 'All of these']],
    ['Areas and weekly routine', 'Vehicle make, colour, plate (if public)', 'Exact questions to answer', ['Sign-off']],
    [['Child’s age group', '0–5', '6–12', '13–17'], 'School or daycare routine', 'Custody or legal context', ['Primary concern', 'Caregiver conduct', 'Living conditions', 'Supervision'], 'Locations and safe windows', ['Report format', 'Lawyer-review format', 'Plain summary']]
  ];
  const LONG = ['Where did you meet, and how long have you been talking?', 'Red flags to verify', 'Areas and weekly routine', 'Exact questions to answer', 'Custody or legal context', 'School or daycare routine', 'Claimed education, employer and income', 'Locations and safe windows'];
  const STEP = ['Consent', 'You and them', 'The case', 'Review'];
  const box = $('#survey'), form = $('form', box), canvas = $('canvas', box); let scene, now = 0, pick = 0; const ans = {};
  const name = q => Array.isArray(q) ? q[0] : q;
  const field = q => { const n = name(q), v = safe(ans[n] || '');
    if (n === 'Sign-off') return `<div class="wide q">Sign-off<label class="tick" style="margin-top:var(--s8)"><input type="checkbox" name="${n}" value="Observation in public spaces only" ${v ? 'checked' : ''}>I accept observation in public spaces only</label></div>`;
    if (Array.isArray(q)) return `<fieldset class="wide"><legend class="q">${n}</legend><div class="pick">${q.slice(1).map(o => `<label><input type="radio" name="${n}" value="${o}" ${ans[n] === o ? 'checked' : ''}><span>${o}</span></label>`).join('')}</div></fieldset>`;
    return `<label class="${LONG.includes(n) ? 'wide' : ''}">${n}${HINT[n] ? ` <span>(${HINT[n]})</span>` : ''}${LONG.includes(n) ? `<textarea name="${n}">${v}</textarea>` : `<input name="${n}" ${n === 'Subject age' ? 'inputmode="numeric"' : ''} value="${v}">`}</label>`; };
  const review = (title, qs, to) => `<section><div class="head" style="margin:0 0 var(--s8)"><h2>${title}</h2><button type="button" class="link" data-go="${to}">Change</button></div><dl class="brief">${qs.map(q => `<dt>${name(q)}</dt><dd>${ans[name(q)] ? safe(ans[name(q)]) : '<span class="soft">Not answered</span>'}</dd>`).join('')}</dl></section>`;
  const BODY = [
    () => `<h1>Before you start</h1><p class="soft">Four short steps. Use an alias if you prefer.</p><div class="lawful"><p>${LAW}</p><p>${REFUND}</p></div><label class="tick" style="margin-top:var(--s24)"><input type="checkbox" name="Consent" value="Yes" ${ans.Consent ? 'checked' : ''}><span style="color:#fff">I confirm a lawful interest. I understand the Indian legal limits and the refund policy above.</span></label>`,
    () => `<h1>You, and the person you are asking about</h1><p class="soft">Share what you know. You can leave gaps.</p><div class="fields two">${ABOUT.map(field).join('')}<label class="wide">Photo <span>(optional)</span><input type="file" accept="image/*"></label><fieldset class="wide"><legend class="q">Safety flags</legend><div class="pick">${['None known', 'Violence', 'Weapons', 'Police history'].map(o => `<label><input type="radio" name="Safety flags" value="${o}" ${(ans['Safety flags'] || 'None known') === o ? 'checked' : ''}><span>${o}</span></label>`).join('')}</div></fieldset></div>`,
    () => `<h1>What should we check?</h1><p class="soft">The questions change with the service you choose.</p><fieldset><legend class="q">Service</legend><div class="pick choose">${SERVICES.map((s, i) => `<label><input type="radio" name="Service" value="${i}" ${i === pick ? 'checked' : ''}><span>${s.name}<small>${s.time}, from ${inr(s.fee)}</small></span></label>`).join('')}</div></fieldset><div class="fields two sec">${ASK[pick].map(field).join('')}</div>`,
    () => `<h1>Check your answers</h1><p class="soft">We review every case before any work. You pay only after we approve it.</p>${review(SERVICES[pick].name, ASK[pick], 2)}${review('You and them', [...ABOUT, 'Safety flags'], 1)}`,
    () => `<h1>Your case is in review.</h1><p class="soft">This is what a client sees after submitting. ${PREVIEW}</p>${track({ status: 'Pending Approval' })}<section><p>DR-206, ${SERVICES[pick].name}. We review each case before any work. You will see the invoice here once it is approved.</p></section>`
  ];
  const paint = () => { const s = SERVICES[pick]; $('.scene .name', box).textContent = s.name; $('.scene .soft', box).textContent = s.text; $('.scene strong', box).textContent = `${s.time}, starting from ${inr(s.fee)}`; scene?.show(pick + 1); };
  const draw = move => {
    box.dataset.step = now;
    $('.steps', box).hidden = now > 3; $('.steps', box).innerHTML = STEP.map((t, i) => `<li class="${i <= now ? 'on' : ''}" ${i === now ? 'aria-current="step"' : ''}>${t}</li>`).join('');
    $('[data-body]', box).innerHTML = BODY[now](); $('.acts', box).innerHTML = now > 3 ? '<a class="btn" href="#home">Go to my cases</a>' : `${now ? '<button type="button" class="btn2" data-go="back">Back</button>' : '<a class="btn2" href="index.html#services">Back to services</a>'}<button class="btn">${['Continue', 'Continue', 'Review answers', 'Submit case'][now]}</button>`;
    paint(); if (move) { scrollTo(0, 0); const h = $('h1', box); h.tabIndex = -1; h.focus({ preventScroll: true }); h.style.outline = 'none'; }
  };
  const keep = () => { if (now < 3) for (const [k, v] of new FormData(form)) if (typeof v === 'string' && k !== 'Service') ans[k] = v; };
  form.addEventListener('submit', () => { keep(); now++; draw(true); });
  form.addEventListener('change', e => { if (e.target.name === 'Service') { keep(); pick = +e.target.value; const y = scrollY; draw(); scrollTo(0, y); $(`input[name=Service][value="${pick}"]`, form).focus({ preventScroll: true }); } });
  form.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; keep(); now = b.dataset.go === 'back' ? now - 1 : +b.dataset.go; draw(true); });
  return { open(key) { const i = SERVICES.findIndex(s => s.key === key); if (i >= 0) pick = i; if (now > 3) now = 0; $('main').hidden = true; box.hidden = false; scene ||= Scene(canvas); draw(); } };
})();
$('.tabs').innerHTML = tab('home', 'home', 'Home') + tab('cases', 'cases', 'Cases') + tab('new', 'add', 'New case') + tab('vault', 'lock', 'Vault') + `<button type="button" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON.menu}</svg>More</button>`;
Screens(VIEWS, 'home');
