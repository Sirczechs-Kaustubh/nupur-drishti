/* The mark cut with one line: a square spiral that swells where the image is.
   The mark thins away completely, then the words swell in: the two never overlap. */
const CUT_FRAG = `
uniform vec2 R, C, O; uniform sampler2D M, T; uniform float Z, P, E, D, W, F, B; uniform vec3 G, N;
vec2 mark(vec2 s){ vec2 u = s/2048.; if (u.x<0.||u.y<0.||u.x>1.||u.y>1.) return vec2(0.); return texture2D(M, u).rg; }
void main(){
  vec2 px = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y), v = px - C;
  float up = step(0., v.y), cx = mix(P*.5, 0., up), off = mix(.5, 0., up);
  vec2 q = vec2(v.x - cx, v.y), a = abs(q); float r = max(a.x, a.y);
  float k = floor(r/P - off + .5), ro = (k + off)*P, d = abs(r - ro);
  vec2 on = q; if (a.x > a.y) on.x = sign(q.x)*ro; else on.y = sign(q.y)*ro;
  on.x += cx;
  float word = step(.5, W), show = abs(W*2. - 1.);
  vec2 sp = px/R;
  vec2 tx = mix(mark(O + v/Z), texture2D(T, sp).rg, word); float t = tx.r, clear = 1. - smoothstep(.015, .10, tx.g)*smoothstep(.0, .5, show);
  float body = smoothstep(.35, .65, t);
  float w = mix(.07, mix(.07, mix(.44, .56, max(word, B)), show), body)*P;
  float line = smoothstep(w + .7*D, w - .7*D, d);
  float along = up > .5 ? atan(a.y, q.x)/3.14159 : 1. - atan(a.y, q.x)/3.14159;
  float drawn = step(ro + along*P*.5, E);
  vec3 ground = G, thin = N, gold = vec3(.824,.671,.204);
  float fade = mix(1. - smoothstep(F*.55, F, r), 1., word);
  vec3 c = mix(ground, mix(mix(ground, thin, fade*clear), gold, body*smoothstep(.0, .12, show)), line*drawn);
  gl_FragColor = vec4(c, 1.);
}`;
const NS = 'http://www.w3.org/2000/svg', pt = (x, y) => x.toFixed(1) + ' ' + y.toFixed(1), poly = a => 'M' + a.map(p => pt(...p)).join('L');
/* a set of strokes, each drawn between two scroll positions */
function Strokes(svg) {
  let segs = [], on = false;
  const step = () => { on = false; let busy = false; for (const s of segs) if (s.goal !== s.k) { s.k = Math.abs(s.goal - s.k) < .003 ? s.goal : s.k + (s.goal - s.k) * .34; s.e.style.strokeDashoffset = s.n * (1 - s.k); s.e.style.visibility = s.k > .0005 ? 'visible' : 'hidden'; if (s.k !== s.goal) busy = true; } if (busy) { on = true; requestAnimationFrame(step); } };
  return { clear() { svg.innerHTML = ''; segs = []; },
    add(d, a, b) { if (!d) return; const e = document.createElementNS(NS, 'path'); e.setAttribute('d', d); svg.append(e); const n = e.getTotalLength(), k = Motion.still ? 1 : 0; e.style.strokeDasharray = n + ' ' + (n + 60); e.style.strokeDashoffset = n * (1 - k); e.style.visibility = k ? 'visible' : 'hidden'; segs.push({ e, n, a, b: Math.max(b, a + 1), k, goal: k }); },
    to(tip) { if (Motion.still) return; for (const s of segs) s.goal = Motion.clamp((tip - s.a) / (s.b - s.a)); if (!on) { on = true; requestAnimationFrame(step); } } };
}
/* down the page: straight runs and right angles only */
const Thread = (() => {
  const svg = document.querySelector('.thread'), st = Strokes(svg), wide = () => document.documentElement.clientWidth, small = () => wide() < 900;
  const lane = () => small() ? 9 : Math.min(44, wide() * .028);
  const art = {
    via: b => ({ from: [b.x, b.y, 'd'], to: [b.x, b.y, 'd'] }),
    box(b) { const x = b.x + b.w / 2; return { from: [x, b.y, 'd'], to: [x, b.y + b.h, 'd'], d: poly([[x, b.y], [x, b.y + b.h]]) }; },
    rule(b) { const y = b.y + b.h / 2, g = lane(), W = wide(); return { from: [g, y - 1, 'd'], to: [W - g, y + 1, 'd'], d: poly([[g, y - 1], [g, y], [W - g, y], [W - g, y + 1]]) }; },
    pair(b) { const X = b.x, Y = b.y, R = X + b.w, B = Y + b.h, m = X + b.w / 2, n = Y + b.h / 2; return { from: [R, Y, 'd'], to: [R, B, 'd'], d: poly(small() ? [[R, Y], [X, Y], [X, n], [R, n], [X, n], [X, B], [R, B], [R, Y], [R, B]] : [[R, Y], [X, Y], [X, B], [m, B], [m, Y], [m, B], [R, B], [R, Y], [R, B]]) }; },
    frame(b) { const g = small() ? 9 : 16, x = b.x - g, y = b.y - g, X = b.x + b.w + g, Y = b.y + b.h + g, c = b.x + b.w / 2, m = b.y + b.h / 2; return small() ? { from: [c, y, 'd'], to: [c, y, 'd'], d: poly([[c, y], [X, y], [X, Y], [x, Y], [x, y], [c + 1, y]]) } : { from: [x, m, 'r'], to: [x, m, 'r'], d: poly([[x, m], [x, y], [X, y], [X, Y], [x, Y], [x, m - 1]]) }; }
  };
  const join = ([x0, y0], [x1, y1, h1], early) => { const n = small() ? 26 : 74, s = y1 - y0, ym = early ? y0 + Math.min(n, s * .4) : y1 - Math.min(n, s * .4); return h1 === 'r' ? poly([[x0, y0], [x0, y1], [x1, y1]]) : poly(Math.abs(x0 - x1) < 1 ? [[x0, y0], [x1, y1]] : [[x0, y0], [x0, ym], [x1, ym], [x1, y1]]); };
  const draw = () => { const e = document.documentElement; st.to(scrollY + innerHeight > e.scrollHeight - 6 ? 1e9 : scrollY + innerHeight * .72); };
  addEventListener('scroll', draw, { passive: true });
  return { build() {
    st.clear(); svg.style.height = 0; const H = document.documentElement.scrollHeight; svg.style.height = H + 'px'; svg.setAttribute('viewBox', `0 0 ${wide()} ${H}`); let last = null;
    document.querySelectorAll('[data-draw]').forEach(el => { if (getComputedStyle(el).display === 'none') return; const r = el.getBoundingClientRect(), b = { x: r.left, y: r.top + scrollY, w: r.width, h: r.height }, a = art[el.dataset.draw](b);
      if ('start' in el.dataset) { last = { to: a.to, y: b.y }; return; }
      if (last) { const y = Math.max(a.from[1], last.y + 1); st.add(join(last.to, a.from, 'early' in el.dataset), last.y, y); last.y = y; }
      const s = last ? last.y : b.y, e = Math.max(s + 1, b.y + b.h * .9); st.add(a.d, s, e); last = { to: a.to, y: a.d ? e : s }; }); draw(); } };
})();
/* sideways: one line runs through all four services and never lifts */
const Rail = (() => {
  const sec = document.querySelector('.rail-sec'), rail = sec.querySelector('.rail'), svg = rail.querySelector('svg.line'), st = Strokes(svg), fills = svg.nextElementSibling; let W = 0, G = 0, p = 0, stamps = [...rail.querySelectorAll('.stamp')];
  const poly2 = (pts, cls, at) => `<path class="${cls}" data-at="${at}" d="${poly(pts)}Z"/>`; let parts = [];
  function build() {
    const n = 4, h = rail.clientHeight, ph = innerWidth < 900; W = rail.clientWidth / n; st.clear(); svg.setAttribute('viewBox', `0 0 ${W * n} ${h}`); fills.setAttribute('viewBox', `0 0 ${W * n} ${h}`);
    G = ph ? h * .50 : h * .86; const S = ph ? Math.min(W * .84, G - 100) : Math.min(W * .47, G - 118), X = i => W * i + (ph ? (W - S) / 2 : W * .94 - S), T = G - S; let f = '', x = 0; const run = to => { st.add(poly([[x, G], [to, G]]), x, to); x = to; }, art = (pts, i) => { run(X(i)); st.add(poly(pts), X(i), X(i) + S); x = X(i) + S; run(W * (i + 1)); };
    /* 1. two squares meet; the overlap is an eye */
    { const o = X(0), big = !ph, a = S * (big ? .40 : .29), L = o + S * (big ? .30 : .32), R = o + S * (big ? .70 : .68), c = G - a, m = (L + R) / 2, k = a - (R - L) / 2; f += poly2([[m, c - k], [m + k, c], [m, c + k], [m - k, c]], 'w', X(0) + S * .8) + poly2([[m, c - k * .45], [m + k * .45, c], [m, c + k * .45], [m - k * .45, c]], 'g', X(0) + S * .92); art([[o, G], [L, G], [L - a, c], [L, c - a], [L + a, c], [L, G], [R, G], [R - a, c], [R, c - a], [R + a, c], [R, G], [o + S, G]], 0); }
    /* 2. a row of accounts; one is leaving */
    { const o = X(1), b = S * .135, pts = [[o, G]]; let q = o + S * .02; for (const hh of [.34, .5, .66, .82]) { pts.push([q, G], [q, G - S * hh], [q + b, G - S * hh], [q + b, G]); q += b * 1.36; } const t = [[q + b * .1, G], [q + b * 1.35, G - S * .86], [q + b * 2.33, G - S * .82], [q + b * 1.1, G]]; f += poly2(t, 'w', X(1) + S * .95); pts.push(...t, [o + S, G]); art(pts, 1); }
    /* 3. the route, logged from public places */
    { const o = X(2), u = S / 6, P = (a, b) => [o + a * u, G - b * u]; const pts = [P(0, 0), P(0, 2), P(2, 2), P(2, 4), P(.6, 4), P(.6, 5.4), P(4.1, 5.4), P(4.1, 3.3), P(5.6, 3.3), P(5.6, 1.4), P(3.3, 1.4), P(3.3, 0), P(6, 0)]; for (const [a, b, at] of [[2, 2, .3], [4.1, 5.4, .65], [5.6, 1.4, .92]]) { const [cx, cy] = P(a, b), r = u * .3; f += poly2([[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r]], 'w', X(2) + S * at); }
      [[2, 2, u * .3 + 12, -9], [4.1, 5.4, u * .3 + 12, -9], [5.6, 1.4, -u * .3, u * .3 + 12]].forEach(([a, b, dx, dy], i) => { const [cx, cy] = P(a, b); if (stamps[i]) stamps[i].style.cssText = `left:${cx + dx}px;top:${cy + dy}px`; }); art(pts, 2); }
    /* 4. a maze with a way in and the same way out */
    { const o = X(3), turns = 3, s = S / (turns * 4 + 1), inn = [], out = []; const cx = o + S / 2, L = i => o + i * 2 * s, Rr = i => o + S - i * 2 * s, Tt = i => T + i * 2 * s, Bb = i => G - i * 2 * s;
      for (let i = 0; i < turns; i++) { inn.push([L(i), i ? Bb(i - 1) - 2 * s + 0 : G], [L(i), Tt(i)], [Rr(i), Tt(i)], [Rr(i), Bb(i) - 2 * s], [L(i + 1), Bb(i) - 2 * s]); }
      const I = [[L(0), G]]; for (let i = 0; i < turns; i++) { I.push([L(i), Tt(i)], [Rr(i), Tt(i)], [Rr(i), Bb(i + 1)], [L(i + 1), Bb(i + 1)]); } const c = [L(turns), Tt(turns)]; I.push(c, [Rr(turns), Tt(turns)]);
      const m = [(L(turns) + Rr(turns)) / 2 + s * .2, (Tt(turns) + Bb(turns + 1)) / 2]; f += poly2([[cx - s * .8, m[1] - s * .8], [cx + s * .8, m[1] - s * .8], [cx + s * .8, m[1] + s * .8], [cx - s * .8, m[1] + s * .8]], 'w', X(3) + S * .95); run(X(3)); st.add(poly(I), X(3), X(3) + S); x = X(3); st.add(poly([[X(3), G], [W * 4, G]]), X(3) + S * .5, W * 4); }
    fills.innerHTML = f; parts = [...fills.children]; set(p);
  }
  const set = v => { p = v; const q = p * 3, i = Math.min(2, Math.floor(q)), g = Motion.seg(q - i, .30, .92), x = W * (i + (g < .5 ? 4 * g ** 3 : 1 - (-2 * g + 2) ** 3 / 2)); if (!Motion.still) rail.style.transform = `translate3d(${-x}px,0,0)`; const tip = Motion.still ? 1e9 : W * (q * 1.02 + .72 + .28 * Motion.seg(q, 0, .3)); st.to(tip); for (const e of parts) e.classList.toggle('on', tip > +e.dataset.at); stamps.forEach((s, i) => s.classList.toggle('on', tip > W * 2 + W * [.5, .74, .9][i])); };
  return { build, set };
})();
