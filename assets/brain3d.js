/* AgentFly · 三维果蝇脑（WebGL2，无依赖）
   约 11 万个粒子：nc82 组织（品红）、DAPI 细胞核（蓝）、GFP 逃逸回路（绿：LC4 / LPLC2 / 蘑菇体 / 巨型纤维）
   景深 + HDR 泛光 + 镜头色散；开场粒子汇聚；可拖拽旋转；滚动时相机穿行。
   API：new Brain3D(canvas, opts) · focus(cls, cam) · fire(cls, n) · escape() · fireAt(sx, sy) · assemble(ms, done) · project([x,y,z]) */
(function () {
  'use strict';
  const CLS = { base: 0, lc4: 1, lplc2: 2, mb: 3, gf: 4, pulse: 5 };
  const KEYS = ['lc4', 'lplc2', 'mb', 'gf'];

  /* ---------- 随机与噪声 ---------- */
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647, (seed - 1) / 2147483646);
  const gauss = () => { let u = 0; while (!u) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * rnd()); };
  function hash(x, y, z) { let h = (x * 374761393 + y * 668265263 + z * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
  function noise(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
    const l = (a, b, t) => a + (b - a) * t;
    return l(l(l(hash(xi, yi, zi), hash(xi + 1, yi, zi), u), l(hash(xi, yi + 1, zi), hash(xi + 1, yi + 1, zi), u), v),
             l(l(hash(xi, yi, zi + 1), hash(xi + 1, yi, zi + 1), u), l(hash(xi, yi + 1, zi + 1), hash(xi + 1, yi + 1, zi + 1), u), v), w);
  }
  const fbm = (x, y, z) => noise(x, y, z) * .55 + noise(x * 2.1 + 7, y * 2.1, z * 2.1) * .3 + noise(x * 4.3, y * 4.3 + 3, z * 4.3) * .15;
  const ell = (x, y, z, c, r) => ((x - c[0]) / r[0]) ** 2 + ((y - c[1]) / r[1]) ** 2 + ((z - c[2]) / r[2]) ** 2;

  /* ---------- 解剖：坐标单位约 60 µm，x 向右，y 向上，z 朝向观察者 ---------- */
  const CB = [[0, .15, 0], [2.45, 2.05, 1.55]];
  function inBrain(x, y, z) {
    let m = 0;
    const cb = ell(x, y, z, CB[0], CB[1]);
    if (cb < 1 && ((x / .42) ** 2 + ((y + .95) / .5) ** 2) > 1) m = Math.max(m, 1 - cb * .35);
    for (const s of [-1, 1]) {
      const me = ell(x, y, z, [s * 3.95, .1, -.25], [.95, 2.45, 1.25]);           // 髓质
      if (me < 1) { const r = Math.sqrt(me); m = Math.max(m, .3 + .7 * Math.pow(Math.sin(r * 15), 4)); }
      const lo = ell(x, y, z, [s * 3.0, .05, -.05], [.55, 1.75, 1.0]);            // 小叶复合体
      if (lo < 1) m = Math.max(m, .9);
      const al = ell(x, y, z, [s * .78, -.55, 1.2], [.6, .55, .45]);              // 触角叶
      if (al < 1) m = Math.max(m, .65 + .35 * noise(x * 9, y * 9, z * 9));
      const ca = ell(x, y, z, [s * 1.15, 1.55, -1.05], [.48, .4, .42]);           // 蘑菇体萼
      if (ca < 1) m = Math.max(m, 1);
    }
    return m;
  }

  /* 三次贝塞尔折线 */
  function bez(p0, p1, p2, p3, n) {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, m = 1 - t, a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
      out.push([a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1], a * p0[2] + b * p1[2] + c * p2[2] + d * p3[2]]);
    }
    return out;
  }
  const J = (p, s) => [p[0] + gauss() * s, p[1] + gauss() * s, p[2] + gauss() * s];
  function polyLen(pl) { const c = [0]; for (let i = 1; i < pl.length; i++) { const a = pl[i - 1], b = pl[i]; c.push(c[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])); } return c; }

  let GEO = null;
  function build(lite) {
    if (GEO && GEO.lite === lite) return GEO;
    seed = 11;
    const fibers = { lc4: [], lplc2: [], mb: [], gf: [] };
    const add = (k, pl, w) => fibers[k].push({ pl, cum: polyLen(pl), w: w || 1 });
    for (const s of [-1, 1]) {
      const X = x => s * x;
      const gLC4 = [X(2.0), .35, .18], gLP = [X(2.05), .82, -.05];
      for (let i = 0; i < 26; i++) {                                       // LC4：小叶 → 视觉小球
        const y = -1.35 + 2.7 * (i + rnd()) / 26, a = [X(3.05 + rnd() * .25), y, -.35 + rnd() * .7];
        add('lc4', bez(a, [X(2.75), y * .7 + .1, a[2] + .25], [X(2.35), .35 + (y - .35) * .25, .3], J(gLC4, .05), 46));
      }
      for (let i = 0; i < 20; i++) {                                       // LPLC2：小叶板 → 视觉小球
        const y = -1.25 + 2.5 * (i + rnd()) / 20, a = [X(3.35 + rnd() * .2), y, -.75 + rnd() * .3];
        add('lplc2', bez(a, [X(3.0), y * .8 + .2, -.55], [X(2.45), .82 + (y - .8) * .3, -.25], J(gLP, .05), 46));
      }
      for (let i = 0; i < 46; i++) {                                       // 蘑菇体：萼 → 柄 → 垂直叶 / 内侧叶
        const c0 = J([X(1.15), 1.55, -1.05], .17), ped = J([X(.85), .45, .55], .05);
        const a = bez(c0, J([X(1.05), 1.25, -.5], .08), J([X(.95), .75, .05], .05), ped, 30);
        const b = i % 2 ? bez(ped, J([X(.85), .75, .95], .05), J([X(.86), 1.25, 1.0], .07), J([X(.9), 1.62, .95], .09), 24)
                        : bez(ped, J([X(.6), .38, .95], .04), J([X(.35), .36, 1.0], .05), J([X(.1), .38, .98], .06), 24);
        add('mb', a.concat(b.slice(1)));
      }
      const hub = [X(.95), .3, .05];                                        // 巨型纤维
      add('gf', bez([X(.6), 1.3, -1.15], [X(.75), 1.0, -.7], [X(.9), .6, -.2], hub, 36), 1.6);
      for (let i = 0; i < 14; i++) add('gf', bez(hub, [X(1.35), .32 + gauss() * .05, .1], J([X(1.75), .35, .15], .08), J(i % 2 ? gLC4 : gLP, .12), 30), 1.2);
      add('gf', bez(hub, [X(.55), .2, 0], [X(.2), -.45, -.05], [X(.16), -1.4, -.2], 40), 2.2);
      add('gf', bez([X(.16), -1.4, -.2], [X(.14), -2.2, -.3], [X(.13), -3.0, -.4], [X(.12), -3.9, -.45], 44), 2.2);
    }

    const N = lite ? 70000 : 110000;
    const pts = [];                                                         // [x,y,z, r,g,b,a, size, cls, rand, delay]
    // nc82 组织云：密度 × 分形噪声 → 团块与纤维感
    let tries = 0;
    while (pts.length < N && tries < N * 30) {
      tries++;
      const x = (rnd() * 2 - 1) * 5.1, y = (rnd() * 2 - 1) * 2.75, z = (rnd() * 2 - 1) * 1.7;
      const m = inBrain(x, y, z); if (!m) continue;
      const n = fbm(x * 1.7, y * 1.7, z * 1.7);
      if (rnd() > m * Math.pow(n, 2.6) * 3.2) continue;
      const hot = Math.pow(n, 4) * 2.2;
      pts.push([x, y, z, 1, .18 + .2 * n, .66 + .12 * n, (.05 + .22 * hot) * (.6 + .4 * m), .034 + rnd() * .03, 0, rnd(), rnd() * .55]);
    }
    // 联合纤维束（品红稍亮）
    for (let i = 0; i < (lite ? 70 : 140); i++) {
      const a = [(rnd() * 2 - 1) * 2.1, (rnd() * 2 - 1) * 1.5, (rnd() * 2 - 1) * 1.1], b = [-a[0] * (.4 + rnd() * .6), a[1] + gauss() * .5, a[2] + gauss() * .4];
      const pl = bez(a, J([(a[0] + b[0]) / 2, a[1] + .3, a[2]], .4), J([(a[0] + b[0]) / 2, b[1] - .3, b[2]], .4), b, 40);
      for (const p of pl) if (inBrain(p[0], p[1], p[2])) pts.push([p[0], p[1], p[2], 1, .32, .8, .22, .03, 0, rnd(), .2 + rnd() * .4]);
    }
    // DAPI：皮层细胞核
    for (let i = 0; i < (lite ? 1600 : 3200); i++) {
      const s = rnd() < .5 ? -1 : 1, which = rnd();
      let c, r;
      if (which < .55) { c = CB[0]; r = CB[1]; } else { c = [s * 3.95, .1, -.25]; r = [.95, 2.45, 1.25]; }
      const th = rnd() * 6.2832, ph = Math.acos(rnd() * 2 - 1), k = 1.0 + rnd() * .09;
      const p = [c[0] + r[0] * k * Math.sin(ph) * Math.cos(th), c[1] + r[1] * k * Math.cos(ph), c[2] + r[2] * k * Math.sin(ph) * Math.sin(th)];
      pts.push([p[0], p[1], p[2], .38, .55, 1, .35 + rnd() * .3, .05 + rnd() * .035, 0, rnd(), rnd() * .5]);
    }
    // GFP 回路
    for (const k of KEYS) for (const f of fibers[k]) {
      const cls = CLS[k], pl = f.pl;
      for (let i = 0; i < pl.length - 1; i++) {
        const a = pl[i], b = pl[i + 1], segs = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / .022));
        for (let j = 0; j < segs; j++) {
          const t = j / segs, bead = rnd() < .06 ? 1.8 : 1;
          pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, .32, 1, .62, (.2 + .08 * rnd()) * Math.min(f.w, 1.5) * (k === 'mb' ? .55 : 1), .032 * Math.sqrt(f.w) * bead, cls, rnd(), .55 + .35 * (i / pl.length)]);
        }
      }
    }
    // 胞体 / 萼的亮团
    for (const s of [-1, 1]) {
      for (let i = 0; i < 90; i++) { const p = J([s * .6, 1.3, -1.15], .06); pts.push([p[0], p[1], p[2], .5, 1, .7, .5, .05, 4, rnd(), .6]); }
      for (let i = 0; i < 260; i++) { const p = J([s * 1.15, 1.55, -1.05], .17); pts.push([p[0], p[1], p[2], .32, 1, .62, .2, .04, 3, rnd(), .6]); }
      for (let i = 0; i < 120; i++) { const p = J([s * 2.0, .35, .18], .07); pts.push([p[0], p[1], p[2], .4, 1, .66, .35, .04, 1, rnd(), .7]); }
      for (let i = 0; i < 100; i++) { const p = J([s * 2.05, .82, -.05], .07); pts.push([p[0], p[1], p[2], .4, 1, .66, .35, .04, 2, rnd(), .7]); }
    }
    const data = new Float32Array(pts.length * 11);
    pts.forEach((p, i) => data.set(p, i * 11));
    // 屏幕拾取用的采样点
    const picks = [];
    for (const k of KEYS) fibers[k].forEach((f, fi) => { for (let i = 0; i < f.pl.length; i += 4) picks.push([f.pl[i], k, fi]); });
    GEO = { lite, data, count: pts.length, fibers, picks };
    return GEO;
  }

  /* ---------- 矩阵 ---------- */
  function persp(fov, asp, n, f) { const t = 1 / Math.tan(fov / 2), r = 1 / (n - f); return [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (n + f) * r, -1, 0, 0, 2 * n * f * r, 0]; }
  function lookAt(e, c, u) {
    let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2], l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
    let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx; l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return [xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0, -(xx * e[0] + xy * e[1] + xz * e[2]), -(yx * e[0] + yy * e[1] + yz * e[2]), -(zx * e[0] + zy * e[1] + zz * e[2]), 1];
  }
  const mulv = (m, v) => [m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12] * v[3], m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13] * v[3], m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14] * v[3], m[3] * v[0] + m[7] * v[1] + m[11] * v[2] + m[15] * v[3]];

  /* ---------- 着色器 ---------- */
  const VS = `#version 300 es
  layout(location=0) in vec3 aPos; layout(location=1) in vec4 aCol; layout(location=2) in vec4 aAux;
  uniform mat4 uView, uProj; uniform float uScale, uTime, uAsm, uFocus, uDof, uGain[6], uMaxPt;
  out vec3 vCol;
  void main(){
    float k = clamp((uAsm - aAux.w) / .45, 0., 1.); k = 1. - pow(1. - k, 3.);
    float r = aAux.z * 6.2831;
    vec3 dir = normalize(vec3(sin(r * 7.1), cos(r * 3.7), sin(r * 5.3)) + 1e-3);
    vec3 p = mix(aPos * 2.2 + dir * (7. + 9. * fract(aAux.z * 13.)), aPos, k);
    p += vec3(sin(uTime * .6 + r * 40.), cos(uTime * .5 + r * 31.), sin(uTime * .4 + r * 17.)) * .006;
    vec4 mv = uView * vec4(p, 1.);
    float depth = max(.1, -mv.z);
    float coc = abs(depth - uFocus) * uDof;
    float s0 = aAux.x, s = s0 + coc;
    float px = s * uScale / depth;
    gl_PointSize = clamp(px, 1., uMaxPt);
    gl_Position = uProj * mv;
    float g = uGain[int(aAux.y + .5)];
    float spread = (s0 / s) * (s0 / s);
    float sub = min(1., px * px / 4.);                     // 小于 2px 的点按面积衰减，防止闪烁
    vCol = aCol.rgb * aCol.a * g * k * max(spread, .04) * mix(1., sub, step(px, 2.)) * (1.3 - .3 * k) * smoothstep(1.2, 3.2, depth);
  }`;
  const FS = `#version 300 es
  precision mediump float; in vec3 vCol; out vec4 o;
  void main(){ vec2 d = gl_PointCoord * 2. - 1.; float r = dot(d, d); if (r > 1.) discard; o = vec4(vCol * exp(-r * 3.2), 1.); }`;
  const QV = `#version 300 es
  out vec2 vUv; void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); vUv = p; gl_Position = vec4(p * 2. - 1., 0., 1.); }`;
  const DOWN = `#version 300 es
  precision mediump float; in vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx; uniform float uThr; out vec4 o;
  void main(){ vec3 c = (texture(uTex, vUv + uPx * vec2(-1,-1)).rgb + texture(uTex, vUv + uPx * vec2(1,-1)).rgb + texture(uTex, vUv + uPx * vec2(-1,1)).rgb + texture(uTex, vUv + uPx * vec2(1,1)).rgb) * .25;
    float l = max(c.r, max(c.g, c.b)); o = vec4(c * max(0., l - uThr) / max(l, 1e-4), 1.); }`;
  const BLUR = `#version 300 es
  precision mediump float; in vec2 vUv; uniform sampler2D uTex; uniform vec2 uDir; out vec4 o;
  void main(){ vec3 c = texture(uTex, vUv).rgb * .227;
    c += (texture(uTex, vUv + uDir * 1.385).rgb + texture(uTex, vUv - uDir * 1.385).rgb) * .316;
    c += (texture(uTex, vUv + uDir * 3.231).rgb + texture(uTex, vUv - uDir * 3.231).rgb) * .07; o = vec4(c, 1.); }`;
  const COMP = `#version 300 es
  precision highp float; in vec2 vUv; uniform sampler2D uScene, uB1, uB2, uB3; uniform float uTime, uExp, uBloom, uFlash; uniform vec2 uRes; out vec4 o;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main(){
    vec2 c = vUv - .5; float d = dot(c, c);
    vec2 ca = c * d * .035;
    vec3 col = vec3(texture(uScene, vUv + ca).r, texture(uScene, vUv).g, texture(uScene, vUv - ca).b);
    vec3 b = texture(uB1, vUv).rgb * .55 + texture(uB2, vUv).rgb * .75 + texture(uB3, vUv).rgb * 1.0;
    col += b * uBloom * (1. + uFlash * 1.5);
    col = 1. - exp(-col * uExp);
    col *= 1. - smoothstep(.18, .75, d) * .75;
    col += (h(vUv * uRes + fract(uTime) * 91.) - .5) * .028;
    o = vec4(max(col, 0.), 1.);
  }`;

  function sh(gl, type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  function prog(gl, vs, fs) {
    const p = gl.createProgram(); gl.attachShader(p, sh(gl, gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl, gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i), nm = a.name.replace('[0]', ''); u[nm] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  }

  /* ---------- 渲染器 ---------- */
  function Brain3D(canvas, opts) {
    const o = this.o = Object.assign({ yaw: 0, pitch: .08, dist: 15, tx: 0, ty: -.1, tz: 0, ambient: true, drag: false, offsetX: 0, offsetY: 0, rock: .22 }, opts || {});
    this.cv = canvas;
    const gl = this.gl = canvas.getContext('webgl2', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('webgl2');
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.lite = matchMedia('(max-width: 900px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
    const G = build(this.lite);
    this.fibers = G.fibers; this.picks = G.picks;
    this.hdr = !!gl.getExtension('EXT_color_buffer_float');
    this.P = prog(gl, VS, FS); this.D = prog(gl, QV, DOWN); this.B = prog(gl, QV, BLUR); this.C = prog(gl, QV, COMP);
    this.maxPt = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1];
    // 静态粒子
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, G.data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 44, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 44, 28);
    this.count = G.count;
    // 动态脉冲
    this.pvao = gl.createVertexArray(); gl.bindVertexArray(this.pvao);
    this.pbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.pbuf); this.pdata = new Float32Array(11 * 2400); gl.bufferData(gl.ARRAY_BUFFER, this.pdata.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 44, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 44, 28);
    gl.bindVertexArray(null);
    this.quad = gl.createVertexArray();

    this.cam = { yaw: o.yaw, pitch: o.pitch, dist: o.dist, tx: o.tx, ty: o.ty, tz: o.tz, ox: o.offsetX, oy: o.offsetY };
    this.tgt = Object.assign({}, this.cam);
    this.gain = [1, 1, 1, 1, 1, 1]; this.gainT = [1, 1, 1, 1, 1, 1];
    this.pulses = []; this.flash = 0; this.asm = 1.6; this.t0 = performance.now(); this.lastEvt = this.t0;
    this.drag = { on: false, yaw: 0, pitch: 0, vy: 0, vp: 0 }; this.ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    this.vis = true;

    const self = this;
    this.resize = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, self.lite ? 1.5 : 1.6);
      let w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
      const cap = 2.6e6; if (w * h > cap) { const k = Math.sqrt(cap / (w * h)); w = Math.round(w * k); h = Math.round(h * k); }
      if (w === self.W && h === self.H) return;
      self.W = canvas.width = w; self.H = canvas.height = h; self.cssW = r.width; self.cssH = r.height;
      self.makeTargets();
    };
    new ResizeObserver(this.resize).observe(canvas); this.resize();
    new IntersectionObserver(es => { self.vis = es[0].isIntersecting; }).observe(canvas);
    if (matchMedia('(hover:hover) and (pointer:fine)').matches)
      addEventListener('pointermove', e => { self.ptr.tx = e.clientX / innerWidth - .5; self.ptr.ty = e.clientY / innerHeight - .5; }, { passive: true });
    if (o.drag) this.bindDrag(o.drag === true ? canvas : o.drag);
    const loop = t => { if (self.vis && !document.hidden) self.draw(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  Brain3D.supported = function () { try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch (e) { return false; } };

  Brain3D.prototype.makeTargets = function () {
    const gl = this.gl, self = this;
    const mk = (w, h) => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, self.hdr ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, self.hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      return { t, f, w, h };
    };
    if (this.rt) for (const r of this.rt) { gl.deleteTexture(r.t); gl.deleteFramebuffer(r.f); }
    const W = this.W, H = this.H, L = [[W, H]];
    for (let i = 1; i <= 3; i++) L.push([Math.max(2, W >> (i + 1)), Math.max(2, H >> (i + 1))]);
    this.rt = [mk(W, H)];
    for (let i = 1; i <= 3; i++) { this.rt.push(mk(L[i][0], L[i][1])); this.rt.push(mk(L[i][0], L[i][1])); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  Brain3D.prototype.bindDrag = function (el) {
    const d = this.drag, self = this; let sx = 0, sy = 0, lx = 0, ly = 0, moved = 0;
    el.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; d.on = true; d.mouse = e.pointerType === 'mouse'; moved = 0; sx = lx = e.clientX; sy = ly = e.clientY; el.setPointerCapture && el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => {
      if (!d.on) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy));
      if (moved > 6 && d.mouse) { d.vy = dx * .006; d.vp = dy * .004; d.yaw += d.vy; d.pitch = Math.max(-.7, Math.min(.7, d.pitch + d.vp)); el.classList.add('dragging'); }
    });
    const up = e => { if (!d.on) return; d.on = false; el.classList.remove('dragging'); if (moved <= 6 && self.ontap) self.ontap(e); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  };

  Brain3D.prototype.matrices = function () {
    const c = this.cam, d = this.drag, t = (performance.now() - this.t0) / 1000;
    const rock = this.calm ? 0 : Math.sin(t * .16) * this.o.rock;
    const yaw = c.yaw + d.yaw + rock + this.ptr.x * .25, pitch = c.pitch + d.pitch + this.ptr.y * .12;
    const eye = [c.tx + c.dist * Math.sin(yaw) * Math.cos(pitch), c.ty + c.dist * Math.sin(pitch), c.tz + c.dist * Math.cos(yaw) * Math.cos(pitch)];
    const asp = this.W / this.H, fov = .62;
    const P = persp(fov, asp, .1, 80);
    // 画面中心偏移（让大脑偏到构图的一侧）
    P[8] = -c.ox * 2; P[9] = -c.oy * 2;
    this.view = lookAt(eye, [c.tx, c.ty, c.tz], [0, 1, 0]); this.proj = P; this.eyeD = c.dist;
    this.scaleK = this.H / (2 * Math.tan(fov / 2));
  };
  /* 世界坐标 → CSS 像素 */
  Brain3D.prototype.project = function (p) {
    if (!this.view) this.matrices();
    const v = mulv(this.view, [p[0], p[1], p[2], 1]), c = mulv(this.proj, v);
    return [(c[0] / c[3] * .5 + .5) * this.cssW, (1 - (c[1] / c[3] * .5 + .5)) * this.cssH, -v[2]];
  };

  Brain3D.prototype.focus = function (cls, cam) {
    for (let i = 1; i <= 4; i++) this.gainT[i] = cls ? (KEYS[i - 1] === cls ? 1.9 : .1) : 1;
    this.gainT[0] = cls ? .28 : 1;
    if (cam) Object.assign(this.tgt, cam);
  };
  Brain3D.prototype.setGains = function (map) {          // { lc4:1, lplc2:0, ... } 用于神经演示页
    for (let i = 1; i <= 4; i++) this.gainT[i] = map[KEYS[i - 1]];
    if (map.base != null) this.gainT[0] = map.base;
  };
  Brain3D.prototype.fire = function (cls, n, opt) {
    const list = this.fibers[cls]; if (!list) return;
    for (let i = 0; i < (n || 1); i++) {
      const f = (opt && opt.f) || list[Math.floor(Math.random() * list.length)];
      this.pulses.push({ f, t: 0, v: (cls === 'gf' ? .75 : .5) + Math.random() * .35, cls, big: opt && opt.big });
    }
  };
  Brain3D.prototype.escape = function () {
    const self = this;
    this.fire('lc4', 14); this.fire('lplc2', 8);
    setTimeout(() => { self.fibers.gf.filter(f => f.w >= 2).forEach(f => self.pulses.push({ f, t: 0, v: 1.2, cls: 'gf', big: true })); self.boost = 1; }, 700);
    setTimeout(() => { self.flash = 1; if (self.onescape) self.onescape(); }, 1350);
  };
  Brain3D.prototype.fireAt = function (sx, sy) {
    this.matrices();
    let best = null, bd = 1e9;
    for (const [p, k, fi] of this.picks) { const q = this.project(p), d = (q[0] - sx) ** 2 + (q[1] - sy) ** 2; if (d < bd) { bd = d; best = [k, fi]; } }
    if (!best) return null;
    const [k] = best, list = this.fibers[k];
    for (let i = 0; i < 5; i++) this.fire(k, 1, { f: list[(best[1] + i) % list.length], big: k === 'gf' });
    if (k === 'gf' || Math.random() < .3) this.escape();
    this.flash = Math.max(this.flash, .35);
    return k;
  };
  Brain3D.prototype.assemble = function (ms, done) {
    if (this.calm) { this.asm = 1.6; if (done) done(); return; }
    this.asm = 0; this.asmStart = performance.now(); this.asmDur = ms || 2400; this.asmDone = done; this.lastEvt = performance.now() + ms;
  };

  Brain3D.prototype.pulsePoint = function (p) {
    const f = p.f, cum = f.cum, L = cum[cum.length - 1] * p.t;
    let i = 1; while (i < cum.length - 1 && cum[i] < L) i++;
    const a = f.pl[i - 1], b = f.pl[i], k = (L - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  };

  Brain3D.prototype.draw = function (now) {
    const gl = this.gl; if (!this.W) return;
    const dt = this.prev ? Math.min(.05, (now - this.prev) / 1000) : .016; this.prev = now;
    const e = 1 - Math.pow(.035, dt);
    for (const k in this.cam) this.cam[k] += (this.tgt[k] - this.cam[k]) * e;
    for (let i = 0; i < 6; i++) this.gain[i] += (this.gainT[i] - this.gain[i]) * Math.min(1, e * 1.5);
    const d = this.drag; if (!d.on) { d.yaw += d.vy; d.vy *= Math.pow(.04, dt); d.vp = 0; d.pitch *= Math.pow(.25, dt); }
    this.ptr.x += (this.ptr.tx - this.ptr.x) * e * .7; this.ptr.y += (this.ptr.ty - this.ptr.y) * e * .7;
    if (this.asmStart != null) {
      this.asm = Math.min(1.6, (now - this.asmStart) / this.asmDur * 1.6);
      if (this.asm >= 1.6) { this.asmStart = null; this.asm = 1.6; if (this.asmDone) { const f = this.asmDone; this.asmDone = null; f(); } }
    }
    if (this.boost) { this.boost *= Math.pow(.3, dt); if (this.boost < .02) this.boost = 0; }
    this.matrices();
    const t = (now - this.t0) / 1000;

    if (this.o.ambient && !this.calm && this.asmStart == null) {
      if (Math.random() < .08) this.fire(KEYS[Math.floor(Math.random() * 3)], 1);
      if (now - this.lastEvt > 7000) { this.lastEvt = now; this.escape(); }
    }
    // 脉冲 → 动态缓冲
    let n = 0; const pd = this.pdata;
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const p = this.pulses[i]; p.t += p.v * dt * (p.f.w >= 2 ? .8 : 1.2);
      if (p.t >= 1) { this.pulses.splice(i, 1); continue; }
      const g = this.gain[CLS[p.cls]]; if (g < .3) continue;
      const tail = p.big ? 10 : 6;
      for (let k = 0; k < tail && n < 2390; k++) {
        const q = this.pulsePoint({ f: p.f, t: Math.max(0, p.t - k * .012) }), fall = 1 - k / tail;
        pd.set([q[0], q[1], q[2], .75, 1, .85, (p.big ? 2.6 : 1.6) * fall, (p.big ? .1 : .065) * (1 - k / (tail * 1.6)), 5, 0, 0], n * 11); n++;
      }
    }

    // 1) 场景
    const P = this.P, rt = this.rt;
    gl.bindFramebuffer(gl.FRAMEBUFFER, rt[0].f); gl.viewport(0, 0, this.W, this.H);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.disable(gl.DEPTH_TEST);
    gl.useProgram(P.p);
    gl.uniformMatrix4fv(P.u.uView, false, this.view); gl.uniformMatrix4fv(P.u.uProj, false, this.proj);
    gl.uniform1f(P.u.uScale, this.scaleK); gl.uniform1f(P.u.uTime, this.calm ? 0 : t);
    gl.uniform1f(P.u.uAsm, this.asm); gl.uniform1f(P.u.uFocus, this.eyeD); gl.uniform1f(P.u.uDof, this.o.dof != null ? this.o.dof : .022);
    gl.uniform1f(P.u.uMaxPt, Math.min(this.maxPt, 96));
    const gg = this.gain.slice(); gg[4] *= 1 + (this.boost || 0) * .8 + this.flash * .6;
    gl.uniform1fv(P.u.uGain, gg);
    gl.bindVertexArray(this.vao); gl.drawArrays(gl.POINTS, 0, this.count);
    if (n) {
      gl.uniform1f(P.u.uAsm, 1.6);
      gl.bindVertexArray(this.pvao); gl.bindBuffer(gl.ARRAY_BUFFER, this.pbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pd, 0, n * 11);
      gl.drawArrays(gl.POINTS, 0, n);
    }
    gl.disable(gl.BLEND);
    // 2) 泛光：逐级降采样 + 高斯
    gl.bindVertexArray(this.quad);
    let src = rt[0];
    for (let lv = 0; lv < 3; lv++) {
      const a = rt[1 + lv * 2], b = rt[2 + lv * 2];
      gl.useProgram(this.D.p); gl.bindFramebuffer(gl.FRAMEBUFFER, a.f); gl.viewport(0, 0, a.w, a.h);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.t); gl.uniform1i(this.D.u.uTex, 0);
      gl.uniform2f(this.D.u.uPx, .5 / src.w, .5 / src.h); gl.uniform1f(this.D.u.uThr, lv === 0 ? .2 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.useProgram(this.B.p);
      for (let it = 0; it < 2; it++) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.bindTexture(gl.TEXTURE_2D, a.t); gl.uniform1i(this.B.u.uTex, 0); gl.uniform2f(this.B.u.uDir, 1 / a.w, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, a.f); gl.bindTexture(gl.TEXTURE_2D, b.t); gl.uniform2f(this.B.u.uDir, 0, 1 / a.h); gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      src = a;
    }
    // 3) 合成
    const C = this.C;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.W, this.H); gl.useProgram(C.p);
    [rt[0], rt[1], rt[3], rt[5]].forEach((r, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, r.t); });
    gl.uniform1i(C.u.uScene, 0); gl.uniform1i(C.u.uB1, 1); gl.uniform1i(C.u.uB2, 2); gl.uniform1i(C.u.uB3, 3);
    gl.uniform1f(C.u.uTime, t); gl.uniform1f(C.u.uExp, this.o.exposure || 1.25); gl.uniform1f(C.u.uBloom, this.o.bloom || .85); gl.uniform1f(C.u.uFlash, this.flash);
    gl.uniform2f(C.u.uRes, this.W, this.H);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0);
    this.flash *= Math.pow(.12, dt);
    if (this.onframe) this.onframe(this);
  };

  window.Brain3D = Brain3D;
  window.BRAIN3D_ANCHORS = { lc4: [-2.0, .35, .18], lplc2: [-2.05, .82, -.05], mb: [-1.15, 1.55, -1.05], gf: [-.16, -1.6, -.2] };
})();
