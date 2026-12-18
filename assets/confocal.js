/* ═══════════════════════════════════════════════════
   AgentFly · 共聚焦果蝇脑渲染器
   程序化生成一张「荧光显微镜」风格的果蝇脑：
   品红 = 神经纤维网（nc82 染色）；绿 = GFP 标记的逃逸回路；蓝 = 细胞核。
   神经元类别：LC4、LPLC2（视叶 → 视觉小球）、蘑菇体、巨型纤维（下行至颈部）。
   多个实例共享一次性预渲染的图层；逐帧只合成 + 画信号脉冲。
   ═══════════════════════════════════════════════════ */
(function () {
  const BW = 1000, BH = 620;                       // 脑空间
  const GFP = [75, 255, 154], RFP = [255, 61, 187], DAPI = [76, 125, 255];
  const CLASSES = ['lc4', 'lplc2', 'mb', 'gf'];

  /* ---------- 随机与噪声（固定种子：每次都是同一只脑） ---------- */
  let seed = 7;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const rr = (a, b) => a + (b - a) * rnd();
  const H = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = H(xi, yi), b = H(xi + 1, yi), c = H(xi, yi + 1), d = H(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };

  /* ---------- 解剖形状 ---------- */
  function inCB(x, y) {                               // 中脑
    const dx = (x - 500) / 178, dy = (y - 300) / 168;
    const r = dx * dx + dy * dy, wob = 1 + .07 * (noise(x * .012, y * .012) - .5);
    const hole = ((x - 500) / 24) ** 2 + ((y - 372) / 30) ** 2 < 1;   // 食道孔
    return r < wob && !hole;
  }
  function inOL(x, y, side) {                         // 视叶（左右）
    const cx = side < 0 ? 228 : 772, ang = side < 0 ? .14 : -.14;
    const X = x - cx, Y = y - 300;
    const xr = X * Math.cos(ang) + Y * Math.sin(ang), yr = -X * Math.sin(ang) + Y * Math.cos(ang);
    const r = (xr / 116) ** 2 + (yr / 205) ** 2;
    return r < 1 + .08 * (noise(x * .015, y * .015) - .5);
  }
  const inBrain = (x, y) => inCB(x, y) || inOL(x, y, -1) || inOL(x, y, 1);

  /* ---------- 神经元几何（每条纤维 = 三次贝塞尔） ---------- */
  const fibers = { lc4: [], lplc2: [], mb: [], gf: [] };
  function bez(p0, p1, p2, p3) { return [p0, p1, p2, p3]; }
  function at(b, t) {
    const m = 1 - t;
    return [m * m * m * b[0][0] + 3 * m * m * t * b[1][0] + 3 * m * t * t * b[2][0] + t * t * t * b[3][0],
            m * m * m * b[0][1] + 3 * m * m * t * b[1][1] + 3 * m * t * t * b[2][1] + t * t * t * b[3][1]];
  }
  function buildGeometry() {
    seed = 7;
    for (const s of [-1, 1]) {
      const mx = x => 500 + s * (500 - x);              // 以中线镜像（s=-1 为左）
      for (let i = 0; i < 20; i++) {                    // LC4：视叶内缘 → 视觉小球
        const y0 = rr(205, 395), x0 = rr(318, 346);
        fibers.lc4.push(bez([mx(x0), y0], [mx(rr(360, 380)), y0 * .7 + 300 * .3], [mx(rr(385, 400)), rr(286, 314)], [mx(rr(410, 420)), rr(292, 308)]));
      }
      for (let i = 0; i < 16; i++) {                    // LPLC2：视叶板 → 背侧小球
        const y0 = rr(228, 372), x0 = rr(296, 326);
        fibers.lplc2.push(bez([mx(x0), y0], [mx(rr(350, 372)), y0 * .6 + 262 * .4], [mx(rr(392, 404)), rr(258, 276)], [mx(rr(414, 424)), rr(262, 274)]));
      }
      for (let i = 0; i < 26; i++) {                    // 蘑菇体：萼 → 柄 → 垂直叶 / 内侧叶
        const a = rr(0, Math.PI * 2), r0 = rr(6, 30);
        const c0 = [mx(418 + Math.cos(a) * r0), 152 + Math.sin(a) * r0 * .8];
        fibers.mb.push(bez(c0, [mx(rr(432, 446)), rr(200, 214)], [mx(rr(452, 462)), rr(246, 256)], [mx(rr(456, 466)), rr(262, 272)]));
        if (i % 2) fibers.mb.push(bez([mx(rr(456, 466)), rr(262, 272)], [mx(rr(450, 458)), rr(238, 248)], [mx(rr(446, 454)), rr(214, 224)], [mx(rr(444, 454)), rr(188, 198)]));
        else fibers.mb.push(bez([mx(rr(456, 466)), rr(262, 272)], [mx(rr(470, 478)), rr(268, 276)], [mx(rr(482, 488)), rr(270, 278)], [mx(rr(490, 497)), rr(270, 280)]));
      }
      // 巨型纤维：树突（接小球）+ 胞体 + 粗轴突下行出颈部
      for (let i = 0; i < 9; i++) fibers.gf.push(bez([mx(rr(412, 424)), rr(262, 312)], [mx(rr(430, 440)), rr(280, 300)], [mx(452), rr(286, 296)], [mx(466), 292]));
      fibers.gf.push(bez([mx(456), 182], [mx(458), 220], [mx(462), 262], [mx(466), 292]));          // 原发神经突
      fibers.gf.push(bez([mx(466), 292], [mx(482), 330], [mx(492), 400], [mx(494), 460]));          // 轴突上段
      fibers.gf.push(bez([mx(494), 460], [mx(495), 520], [mx(496), 580], [mx(497), 660]));          // 轴突下段 → 颈部
    }
  }

  /* ---------- 预渲染（共享图层） ---------- */
  let shared = null;
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function prerender(pxW) {
    if (shared && shared.pxW >= pxW) return shared;
    if (!fibers.lc4.length) buildGeometry();
    const k = pxW / BW, pxH = Math.round(BH * k);
    const mk = () => { const c = document.createElement('canvas'); c.width = pxW; c.height = pxH; const x = c.getContext('2d'); x.scale(k, k); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; return [c, x]; };

    // 底层：神经纤维网 + 视叶分层 + 视觉小球 + 细胞核
    const [base, b] = mk();
    seed = 99;
    for (let y = 70; y < 545; y += 7) for (let x = 90; x < 912; x += 7) {   // 染色云：柔和的品红底
      const jx = x + rr(-3, 3), jy = y + rr(-3, 3);
      if (!inBrain(jx, jy)) continue;
      const d = noise(jx * .018, jy * .018) * .7 + noise(jx * .05 + 3, jy * .05) * .3;
      const r = rr(7, 13), g = b.createRadialGradient(jx, jy, 0, jx, jy, r);
      g.addColorStop(0, rgba(RFP, (.012 + .05 * d * d).toFixed(4))); g.addColorStop(1, rgba(RFP, 0));
      b.fillStyle = g; b.fillRect(jx - r, jy - r, r * 2, r * 2);
    }
    for (let i = 0; i < 16000; i++) {
      const x = rr(90, 910), y = rr(70, 540);
      if (!inBrain(x, y)) continue;
      const ang = noise(x * .02, y * .02) * Math.PI * 4, len = rr(3, 11);
      const d = .35 + .65 * noise(x * .03 + 9, y * .03);
      b.strokeStyle = rgba(rnd() < .08 ? [255, 170, 230] : RFP, (.03 + .08 * d).toFixed(3));
      b.lineWidth = rr(.4, 1.1);
      b.beginPath(); b.moveTo(x, y); b.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); b.stroke();
    }
    for (const s of [-1, 1]) {                         // 视叶髓质的分层条纹
      const cx = s < 0 ? 228 : 772;
      for (let j = 0; j < 22; j++) {
        const r = 70 + j * 4.2 + rr(-1.5, 1.5);
        b.strokeStyle = rgba(RFP, (.05 + .05 * rnd()).toFixed(3)); b.lineWidth = rr(.8, 1.8);
        b.beginPath();
        const a0 = s < 0 ? Math.PI * .58 : -Math.PI * .42, a1 = a0 + Math.PI * .84;
        b.ellipse(cx + s * -18, 300, r * .78, r * 1.62, s * .14, a0, a1); b.stroke();
      }
    }
    for (const s of [-1, 1]) for (let j = 0; j < 10; j++) {   // 视觉小球
      const gx = 500 + s * (500 - rr(404, 424)), gy = rr(250, 320), gr = rr(7, 13);
      const g = b.createRadialGradient(gx, gy, 0, gx, gy, gr);
      g.addColorStop(0, rgba(RFP, .28)); g.addColorStop(1, rgba(RFP, 0));
      b.fillStyle = g; b.beginPath(); b.arc(gx, gy, gr, 0, 7); b.fill();
    }
    for (let i = 0; i < 900; i++) {                    // 皮层细胞核（蓝）
      const x = rr(60, 940), y = rr(60, 560);
      if (!inBrain(x, y) || inBrain(x + rr(-26, 26), y + rr(-26, 26)) && rnd() < .85) continue;
      b.fillStyle = rgba(DAPI, (.12 + .2 * rnd()).toFixed(3));
      b.beginPath(); b.arc(x, y, rr(1.2, 2.8), 0, 7); b.fill();
    }

    // 绿色：每类神经元单独一层，便于高亮
    const layers = {};
    for (const cls of CLASSES) {
      const [c, x] = mk();
      x.shadowColor = rgba(GFP, .9); x.shadowBlur = cls === 'gf' ? 14 : 8;
      for (const f of fibers[cls]) {
        const thick = cls === 'gf' ? (f[3][1] > 400 || f[0][1] > 400 ? 3.6 : 2.2) : rr(.7, 1.4);
        x.strokeStyle = rgba(cls === 'mb' ? [120, 255, 190] : GFP, cls === 'gf' ? .78 : (.28 + .28 * rnd()).toFixed(3));
        x.lineWidth = thick;
        x.beginPath(); x.moveTo(f[0][0], f[0][1]); x.bezierCurveTo(f[1][0], f[1][1], f[2][0], f[2][1], f[3][0], f[3][1]); x.stroke();
      }
      if (cls === 'gf') for (const s of [-1, 1]) {      // 胞体
        const sx = 500 + s * 44, g = x.createRadialGradient(sx, 182, 0, sx, 182, 12);
        g.addColorStop(0, 'rgba(220,255,235,.95)'); g.addColorStop(.4, rgba(GFP, .7)); g.addColorStop(1, rgba(GFP, 0));
        x.shadowBlur = 0; x.fillStyle = g; x.beginPath(); x.arc(sx, 182, 12, 0, 7); x.fill();
      }
      if (cls === 'mb') for (const s of [-1, 1]) {      // 萼
        const sx = 500 + s * 82, g = x.createRadialGradient(sx, 152, 0, sx, 152, 38);
        g.addColorStop(0, rgba(GFP, .25)); g.addColorStop(1, rgba(GFP, 0));
        x.shadowBlur = 0; x.fillStyle = g; x.beginPath(); x.arc(sx, 152, 38, 0, 7); x.fill();
      }
      layers[cls] = c;
    }
    // 泛光：缩小再放大的柔光层
    const bloom = document.createElement('canvas'); bloom.width = Math.round(pxW / 10); bloom.height = Math.round(pxH / 10);
    const bx = bloom.getContext('2d'); bx.globalCompositeOperation = 'lighter';
    bx.globalAlpha = .7; bx.drawImage(base, 0, 0, bloom.width, bloom.height);
    bx.globalAlpha = 1; for (const cls of CLASSES) bx.drawImage(layers[cls], 0, 0, bloom.width, bloom.height);
    shared = { pxW, pxH, k, base, layers, bloom };
    return shared;
  }

  /* ---------- 实例 ---------- */
  function Confocal(canvas, opts) {
    this.cv = canvas; this.ctx = canvas.getContext('2d');
    this.o = Object.assign({ cx: 500, cy: 310, zoom: 1, fit: 'contain', ambient: true, anchorX: .5, anchorY: .5 }, opts || {});
    this.cam = { cx: this.o.cx, cy: this.o.cy, zoom: this.o.zoom };
    this.tgt = { cx: this.o.cx, cy: this.o.cy, zoom: this.o.zoom };
    this.gain = { base: 1, lc4: 1, lplc2: 1, mb: 1, gf: 1 };
    this.gainT = Object.assign({}, this.gain);
    this.ptr = { x: .5, y: .5, tx: .5, ty: .5 };
    this.pulses = []; this.ripples = []; this.scan = null; this.flash = 0; this.lastEvt = 0; this.vis = true; this.onframe = null;
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const self = this;
    this.resize = function () {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(1.75, devicePixelRatio || 1);
      self.W = r.width; self.H = r.height; canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
      self.dpr = dpr;
      prerender(Math.min(2000, Math.round(Math.max(r.width, 900) * dpr)));
      if (self.calm) self.draw(0);
    };
    new ResizeObserver(this.resize).observe(canvas); this.resize();
    new IntersectionObserver(es => { self.vis = es[0].isIntersecting; }).observe(canvas);
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
      addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); self.ptr.tx = (e.clientX - r.left) / r.width; self.ptr.ty = (e.clientY - r.top) / r.height; }, { passive: true });
    }
    if (!this.calm) { const loop = t => { if (self.vis && !document.hidden) self.draw(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  }
  Confocal.prototype.scale = function () {
    const s = this.o.fit === 'cover' ? Math.max(this.W / BW, this.H / BH) : Math.min(this.W / BW, this.H / BH);
    return s * this.cam.zoom;
  };
  Confocal.prototype.project = function (x, y) {
    const s = this.scale();
    return [this.W * this.o.anchorX + (x - this.cam.cx) * s, this.H * this.o.anchorY + (y - this.cam.cy) * s];
  };
  Confocal.prototype.unproject = function (x, y) {
    const s = this.scale();
    return [(x - this.W * this.o.anchorX) / s + this.cam.cx, (y - this.H * this.o.anchorY) / s + this.cam.cy];
  };
  /* 开场「采集」：激光扫描线自上而下，先显组织，后点亮回路 */
  Confocal.prototype.acquire = function (ms, done) {
    if (this.calm) { if (done) done(); return; }
    const self = this, keep = Object.assign({}, this.gainT);
    for (const k of CLASSES) { this.gain[k] = this.gainT[k] = .08; }
    this.scan = { t0: performance.now(), dur: ms || 1500 };
    setTimeout(() => {
      self.scan = null; Object.assign(self.gainT, keep);
      for (const k of CLASSES) self.gain[k] = Math.max(self.gain[k], 1.9);
      self.flash = .8; self.escape(); if (done) done();
    }, ms || 1500);
  };
  /* 点击刺激：找最近的纤维，从那里放电，并留下一圈涟漪 */
  Confocal.prototype.fireAt = function (sx, sy) {
    const [bx, by] = this.unproject(sx, sy), hits = [];
    for (const cls of CLASSES) for (const f of fibers[cls]) {
      let best = 1e9; for (let u = 0; u <= 1; u += .125) { const q = at(f, u), dx = q[0] - bx, dy = q[1] - by, d = dx * dx + dy * dy; if (d < best) best = d; }
      hits.push([best, f, cls]);
    }
    hits.sort((a, b) => a[0] - b[0]);
    hits.slice(0, 6).forEach(([, f, cls], i) => this.pulses.push({ f, t: 0, v: .7 + i * .06, cls, big: cls === 'gf' }));
    this.ripples.push({ x: bx, y: by, t: 0 });
    if (hits.length && (hits[0][2] === 'gf' || Math.random() < .25)) this.escape();
    return hits.length ? hits[0][2] : null;
  };
  Confocal.prototype.focus = function (cls, cam) {
    for (const k of CLASSES) this.gainT[k] = cls ? (k === cls ? 1.8 : .12) : 1;
    this.gainT.base = cls ? .45 : 1;
    if (cam) Object.assign(this.tgt, cam);
  };
  Confocal.prototype.fire = function (cls, n) {
    const list = fibers[cls]; if (!list || !list.length) return;
    for (let i = 0; i < (n || 1); i++) {
      const f = list[Math.floor(Math.random() * list.length)];
      this.pulses.push({ f, t: 0, v: (cls === 'gf' ? .9 : .55) + Math.random() * .35, cls });
    }
  };
  Confocal.prototype.escape = function () {           // 逃逸事件：LC4 齐射 → 巨型纤维下行 → 闪
    const self = this;
    this.fire('lc4', 10); this.fire('lplc2', 4);
    setTimeout(() => { const ax = fibers.gf.filter(f => f[0][1] >= 290); ax.forEach(f => self.pulses.push({ f, t: 0, v: 1.3, cls: 'gf', big: true })); self.gainT.gf = Math.max(self.gainT.gf, 1.6); }, 650);
    setTimeout(() => { self.flash = 1; if (self.onescape) self.onescape(); }, 1300);
    setTimeout(() => { if (self.gainT.gf === 1.6) self.gainT.gf = 1; }, 1900);
  };
  Confocal.prototype.draw = function (t) {
    const c = this.ctx, L = shared; if (!L || !this.W) return;
    const dt = this.prevT ? Math.min(.05, (t - this.prevT) / 1000) : .016; this.prevT = t;
    const e = 1 - Math.pow(.02, dt);                   // 平滑系数
    for (const k in this.cam) this.cam[k] += (this.tgt[k] - this.cam[k]) * e;
    for (const k in this.gain) this.gain[k] += (this.gainT[k] - this.gain[k]) * e * 1.4;
    this.ptr.x += (this.ptr.tx - this.ptr.x) * e; this.ptr.y += (this.ptr.ty - this.ptr.y) * e;

    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    c.fillStyle = '#020304'; c.fillRect(0, 0, this.W, this.H);
    c.globalCompositeOperation = 'lighter';
    const s = this.scale(), px = (this.ptr.x - .5), py = (this.ptr.y - .5);
    const breathe = this.calm ? 1 : .92 + .08 * Math.sin(t / 1600);
    const put = (img, depth, a) => {
      if (a <= .01) return;
      const [x0, y0] = this.project(0, 0);
      c.globalAlpha = Math.min(1, a);
      c.drawImage(img, x0 - px * depth, y0 - py * depth, BW * s, BH * s);
      if (a > 1) { c.globalAlpha = Math.min(1, a - 1); c.drawImage(img, x0 - px * depth, y0 - py * depth, BW * s, BH * s); }
    };
    c.imageSmoothingQuality = 'high';
    let scanY = -1;
    if (this.scan) {
      const k = Math.min(1, (performance.now() - this.scan.t0) / this.scan.dur);
      scanY = this.H * (1 - Math.pow(1 - k, 2.2)) * 1.04;
      c.save(); c.beginPath(); c.rect(0, 0, this.W, scanY); c.clip();
    }
    put(L.bloom, 8, (.55 + .25 * this.gain.gf / 1.8) * breathe);
    put(L.base, 10, this.gain.base * breathe);
    put(L.layers.mb, 18, this.gain.mb);
    put(L.layers.lplc2, 22, this.gain.lplc2);
    put(L.layers.lc4, 22, this.gain.lc4);
    put(L.layers.gf, 26, this.gain.gf * (1 + this.flash * .8));
    if (scanY >= 0) {
      c.restore();
      const band = c.createLinearGradient(0, scanY - 90, 0, scanY + 2);
      band.addColorStop(0, 'rgba(255,61,187,0)'); band.addColorStop(.8, 'rgba(255,61,187,.10)'); band.addColorStop(1, 'rgba(255,210,240,.35)');
      c.globalAlpha = 1; c.fillStyle = band; c.fillRect(0, scanY - 90, this.W, 92);
      c.fillStyle = 'rgba(235,255,245,.9)'; c.fillRect(0, scanY - 1, this.W, 1.5);
      const gl = c.createLinearGradient(0, scanY - 14, 0, scanY + 14);
      gl.addColorStop(0, 'rgba(75,255,154,0)'); gl.addColorStop(.5, 'rgba(75,255,154,.35)'); gl.addColorStop(1, 'rgba(75,255,154,0)');
      c.fillStyle = gl; c.fillRect(0, scanY - 14, this.W, 28);
    }

    // 环境放电
    if (this.o.ambient && !this.calm) {
      if (Math.random() < .06) this.fire(CLASSES[Math.floor(Math.random() * 3)], 1);
      if (t - this.lastEvt > 6500) { this.lastEvt = t; this.escape(); }
    }
    // 脉冲
    c.globalAlpha = 1;
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const p = this.pulses[i]; p.t += p.v * dt;
      if (p.t >= 1) { this.pulses.splice(i, 1); continue; }
      const g = this.gain[p.cls]; if (g < .3) continue;
      const depth = p.cls === 'gf' ? 26 : p.cls === 'mb' ? 18 : 22;
      for (let k = 0; k < 5; k++) {                     // 拖尾
        const tt = Math.max(0, p.t - k * .018), q = at(p.f, tt);
        const [x, y] = this.project(q[0], q[1]);
        const r = (p.big ? 9 : 5) * (1 - k / 6) * Math.max(.6, s * 1.1);
        const gr = c.createRadialGradient(x - px * depth, y - py * depth, 0, x - px * depth, y - py * depth, r);
        gr.addColorStop(0, 'rgba(235,255,245,' + (.9 - k * .16) + ')'); gr.addColorStop(.35, 'rgba(75,255,154,' + (.55 - k * .1) + ')'); gr.addColorStop(1, 'rgba(75,255,154,0)');
        c.fillStyle = gr; c.beginPath(); c.arc(x - px * depth, y - py * depth, r, 0, 7); c.fill();
      }
    }
    // 刺激涟漪
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i]; r.t += dt * 1.1;
      if (r.t >= 1) { this.ripples.splice(i, 1); continue; }
      const [x, y] = this.project(r.x, r.y);
      c.globalAlpha = (1 - r.t) * .9; c.strokeStyle = 'rgba(235,255,245,1)'; c.lineWidth = 1.2;
      c.beginPath(); c.arc(x - px * 22, y - py * 22, 6 + r.t * 70, 0, 7); c.stroke();
      c.globalAlpha = (1 - r.t) * .5; c.beginPath(); c.arc(x - px * 22, y - py * 22, 3 + r.t * 34, 0, 7); c.stroke();
    }
    // 熔断闪光：沿巨型纤维轴突
    if (this.flash > .01) {
      const [x, y] = this.project(500, 470);
      const R = 260 * s, gr = c.createRadialGradient(x, y, 0, x, y, R);
      gr.addColorStop(0, 'rgba(75,255,154,' + (.28 * this.flash) + ')'); gr.addColorStop(1, 'rgba(75,255,154,0)');
      c.globalAlpha = 1; c.fillStyle = gr; c.fillRect(x - R, y - R, R * 2, R * 2);
      this.flash *= Math.pow(.15, dt);
    }
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    if (this.onframe) this.onframe(this);
  };

  window.Confocal = Confocal;
  window.CONFOCAL_ANCHORS = {                         // 叙事标注用的解剖位置
    lc4: [340, 300], lplc2: [312, 262], mb: [418, 152], gf: [497, 470]
  };
})();
