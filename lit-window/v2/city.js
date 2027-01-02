/* A night city: one orthographic camera, graded light, a soft glow pass, no libraries.
   kind: 0 wall, 1 window, 2 lamp, 3 trail tile, 4 wedding light, 5 light beam, 6 ground */
const City = (() => {
  const C = { ground: [.085, .035, .120], front: [.190, .082, .245], side: [.052, .210, .195], top: [.255, .118, .320], front2: [.222, .094, .280], side2: [.060, .248, .222], gold: [.824, .671, .204], white: [1, 1, 1], black: [.045, .012, .06], darkF: [.115, .045, .155], darkS: [.030, .130, .125] };
  let up = 0; /* 1 for anything that rises out of the ground when the camera turns */
  const V = [], push = (p, c, k, s, g) => V.push(p[0], p[1], p[2], c[0], c[1], c[2], k, s, g, up);
  const quad = (a, b, c, d, col, k = 0, s = 0, g = 0) => { for (const p of [a, b, c, a, c, d]) push(p, col, k, s, g); };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const box = (x0, y0, z0, x1, y1, z1, f = C.front, s = C.side, t = C.top, k = 0) => { quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], f, k); quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], s, k); quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], t, k); };
  /* group: 0 city, 1 logo, 2 the one window, 3 office floor, 5 dim (behind text) */
  const winF = (x, y, z, w, h, g, s = rnd()) => quad([x, y, z + .03], [x + w, y, z + .03], [x + w, y + h, z + .03], [x, y + h, z + .03], C.darkF, 1, s, g);
  const winS = (x, y, z, w, h, g, s = rnd()) => quad([x + .03, y, z], [x + .03, y, z - w], [x + .03, y + h, z - w], [x + .03, y + h, z], C.darkS, 1, s, g);
  const tower = (x, z, w, d, h, o = {}) => { up = z > .5 ? 1 : 0; const v = rnd() > .5; box(x, 0, z - d, x + w, h, z, v ? C.front : C.front2, v ? C.side : C.side2, C.top); const nx = Math.max(2, Math.round(w / 2.7)), nz = Math.max(2, Math.round(d / 2.7)), ny = Math.floor((h - 1) / 3.1); for (let j = 0; j < ny; j++) { const y = 1.3 + j * 3.1; for (let i = 0; i < nx; i++) winF(x + (i + .23) * w / nx, y, z, w / nx * .54, 1.7, o.g || 0); for (let i = 0; i < nz; i++) winS(x + w, y, z - (i + .23) * d / nz, d / nz * .54, 1.7, o.g || 0); } if (rnd() > .55) box(x + w * .25, h, z - d * .7, x + w * .6, h + 1.4, z - d * .3); };
  /* a person in a hat, from blocks */
  const man = (x, z, s = 1) => { const b = (a, y0, c, d, y1, e) => box(x + a * s, y0 * s, z + c * s, x + d * s, y1 * s, z + e * s, C.black, C.black, [.10, .03, .13]); b(-.42, 0, -.2, -.08, 1.1, .2); b(.08, 0, -.2, .42, 1.1, .2); b(-.62, .8, -.36, .62, 2.7, .36); b(-.3, 2.7, -.3, .3, 3.3, .3); b(-.75, 3.25, -.75, .75, 3.42, .75); b(-.42, 3.42, -.42, .42, 4.1, .42); };
  const sites = {}, beam = [];
  function make(logoAt) {
    const NX = 50, NY = 36, W = 40, H = 29, ox = -W / 2, oy = 2.4, cw = W / NX, ch = H / NY;
    box(ox - 1.2, 0, -7, ox + W + 1.2, oy + H + 1.4, 0, C.front, C.side, C.top);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) winF(ox + (i + .14) * cw, oy + (j + .16) * ch, 0, cw * .74, ch * .70, logoAt((i + .5) / NX, 1 - (j + .5) / NY) ? 1 : 6, .06 + .78 * (i / NX * .62 + j / NY * .38) + rnd() * .10);
    for (let j = 0; j < 9; j++) for (let i = 0; i < 2; i++) winS(ox + W + 1.2, 3 + j * 3.1, -1 - i * 3.1, 1.7, 1.7, 0);
    /* blocks on a grid, keeping streets and the four scenes clear */
    const keep = [[-24, 24, -10, 26], [28, 50, -6, 22], [58, 82, -8, 22], [28, 58, 28, 62], [-30, 14, 34, 70], [72, 118, 36, 76]];
    for (let gx = -9; gx < 13; gx++) for (let gz = -8; gz < 9; gz++) { const x = gx * 11, z = gz * 11, w = 6.2 + rnd() * 2.2, d = 6.2 + rnd() * 2.2; if (keep.some(k => x + w > k[0] && x < k[1] && z > k[2] && z - d < k[3])) continue; const far = Math.abs(gx - 1) + Math.abs(gz), h = z > 6 ? 3 + rnd() * 6 : 7 + rnd() * (far > 7 ? 26 : 17); tower(x, z, w, d, h, { g: x < -20 && z < 8 ? 5 : 0 }); }
    up = 1;
    /* the one window that stays on */
    { const x = 34, z = 4; box(x, 0, z - 8, x + 9, 19, z, C.front2, C.side, C.top); for (let j = 0; j < 6; j++) { for (let i = 0; i < 3; i++) winF(x + .85 + i * 2.75, 1.5 + j * 2.95, z, 1.8, 1.8, j === 3 && i === 1 ? 2 : 0); for (let i = 0; i < 3; i++) winS(x + 9, 1.5 + j * 2.95, z - .8 - i * 2.4, 1.6, 1.8, 0); } sites.one = [x + .85 + 2.75 + .9, 1.5 + 3 * 2.95 + .9, z]; }
    /* a wedding house, dressed in strings of light, and the dark house beside it */
    { const x = 60, z = 6; box(x, 0, z - 8, x + 9, 9.5, z, C.front2, C.side2, C.top); box(x + 1, 9.5, z - 7, x + 5, 12.4, z - 3, C.front2, C.side2, C.top); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) winF(x + 1.2 + i * 2.6, 1.6 + j * 2.7, z, 1.5, 1.6, 0); const L = .24, G = 1.06; for (let i = 0; i < 9; i++) for (let y = .7; y < 9.3; y += .78) quad([x + .2 + i * G, y, z + .09], [x + .2 + i * G + L, y, z + .09], [x + .2 + i * G + L, y + L, z + .09], [x + .2 + i * G, y + L, z + .09], C.gold, 4, i / 10, 4); for (let i = 0; i < 8; i++) for (let y = .7; y < 9.3; y += .78) quad([x + 9.09, y, z - .3 - i * G], [x + 9.09, y, z - .3 - i * G - L], [x + 9.09, y + L, z - .3 - i * G - L], [x + 9.09, y + L, z - .3 - i * G], C.gold, 4, i / 9, 4); box(x + 13, 0, z - 8, x + 20, 7.6, z, C.front, C.side, C.top); for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) winF(x + 13.7 + i * 2.1, 1.7 + j * 2.9, z, 1.3, 1.6, j === 1 && i === 1 ? 7 : 8); sites.home = [x + 9.5, 5.6, z - 2]; }
    /* an office tower with one floor awake */
    { const x = 36, z = 48, w = 11, d = 11, h = 34; box(x, 0, z - d, x + w, h, z, C.front2, C.side2, C.top); for (let j = 0; j < 10; j++) { for (let i = 0; i < 4; i++) winF(x + .55 + i * 2.6, 1.6 + j * 3.2, z, 2.1, 2.2, j === 6 ? 3 : 8, i / 8); for (let i = 0; i < 4; i++) winS(x + w, 1.6 + j * 3.2, z - .55 - i * 2.6, 2.1, 2.2, j === 6 ? 3 : 8, .5 + i / 8); } sites.office = [x + w * .6, 19, z - 3]; }
    /* a street, a lamp, a pool of light, somebody waiting */
    { const x = -14, z = 58; quad([x - 9, .04, z + 7], [x + 13, .04, z + 7], [x + 13, .04, z - 7], [x - 9, .04, z - 7], [.125, .052, .170], 6); for (let i = 0; i < 6; i++) quad([x - 8 + i * 3.7, .06, z - 5.2], [x - 6 + i * 3.7, .06, z - 5.2], [x - 6 + i * 3.7, .06, z - 5.7], [x - 8 + i * 3.7, .06, z - 5.7], [.349, .141, .420]); const n = 40, r = 7.4, cx = x + 2, cz = z; for (let i = 0; i < n; i++) { const a = (i + .5) / n * 6.2832, b = (i + 1.5) / n * 6.2832; quad([cx, .08, cz], [cx + r * Math.cos(a), .08, cz - r * Math.sin(a)], [cx + r * Math.cos(b), .08, cz - r * Math.sin(b)], [cx, .08, cz], [.16, .07, .215], 6); } sites.lampAt = [cx + .1, 0, cz];
      box(cx - 4.4, 0, cz - .2, cx - 4, 11.5, cz + .2, [.30, .21, .34], C.side2, C.top); box(cx - 4.4, 11.1, cz - .2, cx + .5, 11.5, cz + .2, [.30, .21, .34], C.side2, C.top); box(cx - .7, 10.7, cz - .5, cx + .9, 11.1, cz + .5, C.white, C.white, C.top, 2); beam.push([cx + .1, 10.7, cz, 6.2]); man(cx + .6, cz + .4, 1.25); const s = 1.25; quad([cx + .1, .1, cz + .9], [cx + 1.4, .1, cz - .1], [cx + 9.6, .1, cz + 4.6], [cx + 7.4, .1, cz + 6.6], C.black); sites.street = [cx + 1.6, 4.9, cz]; }
    /* a trail across open ground that ends at a door */
    { const x = 2, z = 40, path = [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [4, 2], [5, 2], [6, 2], [6, 1], [6, 0], [7, 0], [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4]], u = 1.7, X = 82, Z = 48; const at = i => [X + path[i][0] * u, Z + path[i][1] * u]; quad([X - 6, .03, Z + 11], [X + 30, .03, Z + 11], [X + 30, .03, Z - 8], [X - 6, .03, Z - 8], [.125, .052, .170], 6); path.forEach((p, i) => { const [a, b] = at(i); quad([a, .08, b + 1.2], [a + 1.2, .08, b + 1.2], [a + 1.2, .08, b], [a, .08, b], C.gold, 3, i / path.length, 10); }); const bx = X + 18.6, bz = Z + 5.8; box(bx, 0, bz - 9, bx + 8.4, 8.4, bz, C.front2, C.side2, C.top); quad([bx + 1.7, .05, bz + .04], [bx + 3.6, .05, bz + .04], [bx + 3.6, 3.5, bz + .04], [bx + 1.7, 3.5, bz + .04], C.white, 3, .97, 10); for (let i = 0; i < 2; i++) winF(bx + 4.9 + i * 1.6, 4.8, bz, 1.1, 1.5, 8); sites.trail = [X + 12, 1.2, Z + 1]; }
    up = 0; quad([-260, 0, 260], [320, 0, 260], [320, 0, -260], [-260, 0, -260], C.ground, 6);
    const solid = V.length / 10; up = 1; for (const [bx, by, bz, br] of beam) { const e = br * .7071; /* faces the camera at 45 degrees */ for (const p of [[bx - .5 * .7071, by, bz + .5 * .7071, 0], [bx + .5 * .7071, by, bz - .5 * .7071, 0], [bx + e, .1, bz - e, 1], [bx - .5 * .7071, by, bz + .5 * .7071, 0], [bx + e, .1, bz - e, 1], [bx - e, .1, bz + e, 1]]) push(p, C.gold, 5, p[3], 0); }
    return { data: new Float32Array(V), solid };
  }
  const VS = `attribute vec3 p, c; attribute vec4 q; uniform vec3 T; uniform vec4 V; uniform vec4 L, S; uniform vec2 K; uniform float H; varying vec3 col, emi, wp; varying float dep, kd, sd;
  const vec3 AMBER = vec3(.93,.70,.24), PALE = vec3(1.,.90,.66);
  float turn(float s, float x){ return smoothstep(s, s + .13, x*1.14); }
  void main(){ vec3 w = p; if (q.w > .5) w.y *= H; vec3 r = w - T; float cy = cos(V.x), sy = sin(V.x), cp = cos(V.y), sp = sin(V.y);
    float x = r.x*cy - r.z*sy, z = r.x*sy + r.z*cy, y = r.y*cp - z*sp, d = r.y*sp + z*cp;
    gl_Position = vec4(x*V.z, y*V.w, -d/420., 1.) + vec4(K, 0., 0.);
    wp = w; kd = q.x; sd = q.y; dep = -d; col = c; emi = vec3(0.); float k = q.x, s = q.y, g = q.z, tint = fract(s*37.3);
    if (k > .5 && k < 1.5) { float on = 0.;
      if (g < .5) on = turn(s, L.y); else if (g < 1.5) on = turn(s, L.x); else if (g < 2.5) on = 1.; else if (g < 3.5) on = turn(s, S.y); else if (g < 5.5) on = 0.; else if (g < 6.5) on = 0.; else if (g < 7.5) on = S.x;
      vec3 lit = mix(AMBER*.78, PALE, tint*tint*.8); if (g > .5 && g < 1.5) lit = mix(AMBER*.92, PALE, tint*.22); if ((g > 1.5 && g < 3.5) || (g > 6.5 && g < 7.5)) lit = vec3(1.,.95,.82);
      vec3 rest = (g > .5 && g < 1.5) || g > 5.5 && g < 6.5 ? mix(c, vec3(.190,.082,.245), .30 + .62*H) : c; col = mix(rest, lit, on); emi = lit*on*((g > 1.5 && g < 2.5) ? 1.25 : (g > .5 && g < 1.5) ? .62 : .8); }
    if (k > 1.5 && k < 2.5) { col = PALE; emi = PALE*1.3; }
    if (k > 2.5 && k < 3.5) { float on = turn(s*.86, S.w); col = mix(vec3(.24,.11,.31), s > .96 ? vec3(1.,.95,.82) : AMBER, on); emi = col*on; }
    if (k > 3.5 && k < 4.5) { float on = turn(s*.86, S.x); col = mix(vec3(.22,.10,.28), PALE, on); emi = PALE*on*1.05; }
  }`;
  const FS = `precision highp float; varying vec3 col, emi, wp; varying float dep, kd, sd; uniform float M; uniform vec4 S; uniform vec4 A[3]; uniform float N;
  float h1(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
  void main(){
    if (kd > 4.5 && kd < 5.5) { float a = pow(1. - sd, 1.35)*.42*S.z; gl_FragColor = vec4(vec3(1.,.80,.40)*a*(M > .5 ? .35 : 1.), 1.); return; }
    if (M > .5) { gl_FragColor = vec4(emi, 1.); return; }
    float e = max(emi.r, max(emi.g, emi.b)); vec3 c = col;
    if (e < .02) { float hi = clamp(wp.y/24., 0., 1.);
      if (kd < 1.5) { c *= mix(.66, 1.22, hi); c += vec3(.30,.15,.08)*exp(-wp.y*.34)*.26*N; }
      vec3 glow = vec3(0.); for (int i = 0; i < 3; i++) { vec3 d = wp - A[i].xyz; float w = A[i].w, r2 = dot(d*vec3(1.,.55,1.), d*vec3(1.,.55,1.)); glow += w*exp(-r2/34.); } float lum = dot(c, vec3(.34,.42,.24)); c = mix(c, vec3(lum), min(.75, glow.x*.8)) + lum*4.8*smoothstep(.025, .085, lum)*vec3(1.,.74,.33)*glow; }
    float fog = smoothstep(18., 120., dep); vec3 haze = mix(vec3(.085,.035,.120), vec3(.255,.095,.215), smoothstep(30., 130., dep)); c = mix(c, haze, fog*.86);
    c = c/(1. + c*.16)*1.10; gl_FragColor = vec4(c + (h1(gl_FragCoord.xy) - .5)/150., 1.); }`;
  const QV = 'attribute vec2 a; varying vec2 v; void main(){ v = a*.5 + .5; gl_Position = vec4(a, .9999, 1.); }';
  const SKY = 'precision highp float; varying vec2 v; uniform float Y; float h1(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); } void main(){ float t = clamp((v.y - Y)/(1. - Y), 0., 1.); vec3 c = mix(vec3(.40,.155,.245), vec3(.185,.070,.205), smoothstep(0., .34, t)); c = mix(c, vec3(.070,.030,.110), smoothstep(.22, 1., t)); if (v.y < Y) c = vec3(.085,.035,.120); gl_FragColor = vec4(c + (h1(gl_FragCoord.xy) - .5)/120., 1.); }';
  const BLUR = 'precision mediump float; varying vec2 v; uniform sampler2D X; uniform vec2 D; void main(){ vec3 c = texture2D(X, v).rgb*.196; c += (texture2D(X, v+D*1.41).rgb + texture2D(X, v-D*1.41).rgb)*.297*.98; c += (texture2D(X, v+D*3.29).rgb + texture2D(X, v-D*3.29).rgb)*.0945*1.02; c += (texture2D(X, v+D*5.18).rgb + texture2D(X, v-D*5.18).rgb)*.0104; gl_FragColor = vec4(c, 1.); }';
  const ADD = 'precision mediump float; varying vec2 v; uniform sampler2D X, X2; void main(){ gl_FragColor = vec4(texture2D(X, v).rgb*.55 + texture2D(X2, v).rgb*.95*vec3(1.,.82,.62), 1.); }';
  function start(canvas) {
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false }); if (!gl) return null;
    const a = document.createElement('canvas'); a.width = 300; a.height = 216; const x = a.getContext('2d'), s = 300 / 1230; x.setTransform(s, 0, 0, s, -(1023 - 615) * s, -(800 - 443) * s); x.fillStyle = '#fff'; for (const k of ['hat', 'eye', 'iris']) x.fill(new Path2D(LOGO[k]), 'evenodd'); const px = x.getImageData(0, 0, 300, 216).data;
    const { data, solid } = make((u, v) => { let n = 0; for (const dx of [-1.5, 1.5]) for (const dy of [-1.5, 1.5]) n += px[(Math.max(0, Math.min(215, Math.round(v * 216 + dy))) * 300 + Math.max(0, Math.min(299, Math.round(u * 300 + dx)))) * 4 + 3]; return n > 480; });
    const sh = (t, c) => { const o = gl.createShader(t); gl.shaderSource(o, c); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
    const prog = (v, f, at, un) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); at.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); return { p, u: Object.fromEntries(un.map(n => [n, gl.getUniformLocation(p, n)])) }; };
    const main = prog(VS, FS, ['p', 'c', 'q'], ['T', 'V', 'L', 'S', 'K', 'H', 'M', 'A', 'N']), sky = prog(QV, SKY, ['a'], ['Y']), blur = prog(QV, BLUR, ['a'], ['X', 'D']), add = prog(QV, ADD, ['a'], ['X', 'X2']);
    const vb = gl.createBuffer(), qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0);
    const n = data.length / 10, targets = []; let st = null, want = false, seen = true, bw = 0, bh = 0, most = 3.2e6, prev = 0, slow = 0, frames = 0;
    const target = (w, h, deep) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let rb; if (deep) { rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb); } return { t, f, w, h, rb }; };
    const resize = () => { targets.splice(0).forEach(o => { gl.deleteTexture(o.t); gl.deleteFramebuffer(o.f); if (o.rb) gl.deleteRenderbuffer(o.rb); }); const w = Math.max(2, bw >> 2), h = Math.max(2, bh >> 2); targets.push(target(w, h, true), target(w, h), target(w >> 1, h >> 1), target(w >> 1, h >> 1)); };
    const quad2 = () => { gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const pass = (src, dst, dx, dy) => { gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, dst.w, dst.h); gl.useProgram(blur.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.t); gl.uniform1i(blur.u.X, 0); gl.uniform2f(blur.u.D, dx / dst.w, dy / dst.h); quad2(); };
    const city = (mode, w, h) => { const u = main.u; gl.useProgram(main.p); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 40, 12); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 40, 24);
      gl.uniform3f(u.T, ...st.t); gl.uniform4f(u.V, st.yaw, st.pitch, 2 / (st.view * w / h), 2 / st.view); gl.uniform4f(u.L, ...st.lights); gl.uniform4f(u.S, ...st.scenes); gl.uniform2f(u.K, ...st.shift); gl.uniform1f(u.H, st.rise); gl.uniform1f(u.M, mode); gl.uniform1f(u.N, st.rise);
      const q = sites.lampAt, o = sites.one, m = sites.home; gl.uniform4fv(u.A, [q[0], 0, q[2], st.scenes[2] * 1.15, o[0], o[1], o[2] + 1, .42 * st.lights[3], m[0] - 4, 3, m[2] + 3.5, .5 * st.scenes[0]]);
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true); gl.drawArrays(gl.TRIANGLES, 0, solid); if (st.scenes[2] > .001) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.drawArrays(gl.TRIANGLES, solid, n - solid); gl.depthMask(true); gl.disable(gl.BLEND); } };
    /* slow graphics (older phones, TVs): draw fewer pixels until the motion is smooth */
    const pace = now => { const gap = now - prev; prev = now; if (gap > 250) return; slow += (gap - slow) * .15; if (++frames > 14 && slow > 36 && most > 6e5) { most = Math.max(6e5, most * .55); frames = slow = 0; } };
    const draw = now => { want = false; if (!st || !seen) return; if (now) pace(now); const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(most / (w * h))), W = Math.round(w * d), H = Math.round(h * d); if (bw !== W || bh !== H) { bw = canvas.width = W; bh = canvas.height = H; resize(); }
      const [a, b, c, e] = targets; gl.bindFramebuffer(gl.FRAMEBUFFER, a.f); gl.viewport(0, 0, a.w, a.h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); city(1, w, h); gl.disable(gl.DEPTH_TEST);
      pass(a, b, 1, 0); pass(b, a, 0, 1); pass(a, c, 1.6, 0); pass(c, e, 0, 1.6); pass(e, c, 3, 0); pass(c, e, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.useProgram(sky.p); gl.uniform1f(sky.u.Y, (st.shift[1] - st.t[1] * 2 / st.view) * .5 + .5); quad2(); city(0, w, h);
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR); gl.useProgram(add.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, e.t); gl.uniform1i(add.u.X, 0); gl.uniform1i(add.u.X2, 1); quad2(); gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE0); };
    new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (seen) draw(); }).observe(canvas);
    return { sites, set(v) { st = v; if (!want) { want = true; requestAnimationFrame(draw); } } };
  }
  return { start };
})();
