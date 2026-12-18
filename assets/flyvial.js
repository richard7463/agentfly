/* AgentFly · 果蝇瓶：大厅中央那只活的果蝇
   一支实验室培养瓶：海绵塞、瓶底的玉米粉培养基、瓶身标签。果蝇在里面爬、飞、理毛、吃东西。
   - 突变会改变它的样子和行为：黄体 / 黑檀体 / 白眼 / 褐眼 / 棒眼 / 卷翅 / 残翅 / 触角足；震颤 B 会发抖，笨笨会乱转
   - 饿了会变慢、趴在瓶底；饿死后侧躺在培养基上
   - 喂食：一滴酵母从移液枪滴下来，它飞过去吃
   - 点它或快速扫向它：逃逸反射，起飞乱撞
   - 有一窝待开时，蛹贴在瓶壁上；开窝时蛹裂开，三只小果蝇飞出来 */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = t => 1 - Math.pow(1 - t, 3);

  const BODY = { wild: ['#C99A5E', '#8E6236', '#5A3A1E'], y: ['#E8C860', '#C9A33A', '#8F7022'], e: ['#4A3A2E', '#2C221B', '#17110D'] };
  const EYE = { wild: '#C8262E', w: '#F2EEE6', se: '#6E2E22' };

  function FlyVial(canvas, opt) {
    this.cv = canvas; this.g = canvas.getContext('2d');
    this.o = Object.assign({ label: 'AF · Gen 1', sub: '', traits: [], sex: '♂', state: 'ok', pupae: 0 }, opt || {});
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.t0 = performance.now(); this.prev = this.t0;
    this.fly = { x: 0, y: 0, a: 0, vx: 0, vy: 0, mode: 'walk', until: 0, tx: 0, ty: 0, leg: 0, buzz: 0, z: 0, groom: 0 };
    this.drops = []; this.sparks = []; this.babies = []; this.pupaCrack = 0; this.flash = 0;
    this.vis = true;
    const self = this;
    this.resize = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      self.W = r.width; self.H = r.height; canvas.width = Math.max(2, Math.round(r.width * dpr)); canvas.height = Math.max(2, Math.round(r.height * dpr));
      self.dpr = dpr; self.layout();
    };
    new ResizeObserver(this.resize).observe(canvas); this.resize();
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { self.vis = es[0].isIntersecting; }).observe(canvas);
    canvas.addEventListener('pointerdown', e => {
      const r = canvas.getBoundingClientRect(); self.startle(e.clientX - r.left, e.clientY - r.top);
    });
    this.place();
    const loop = now => { if (self.vis && !document.hidden) self.frame(now); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  FlyVial.prototype.set = function (o) {
    const wasDead = this.o.state === 'dead';
    Object.assign(this.o, o);
    if (wasDead && this.o.state !== 'dead') this.place();
    if (this.o.state === 'dead') { this.fly.mode = 'dead'; }
  };

  /* 瓶子的几何 */
  FlyVial.prototype.layout = function () {
    const W = this.W, H = this.H;
    const vh = Math.min(H * .9, W * 1.9), vw = Math.min(vh * .42, W * .72);
    const cx = W * (this.o.cx || .5), x0 = Math.min(W - vw - 8, Math.max(8, cx - vw / 2)), y0 = (H - vh) / 2 + vh * .01;
    this.V = { x0, y0, w: vw, h: vh, x1: x0 + vw, y1: y0 + vh, r: vw * .2,
      plugB: y0 + vh * .16, food: y0 + vh * .77, wall: vw * .035 };
    this.S = vw / 175;                                     // 果蝇尺寸系数
  };
  FlyVial.prototype.inner = function () {
    const V = this.V, p = 26 * this.S;
    return { l: V.x0 + V.wall + p, r: V.x1 - V.wall - p, t: V.plugB + p * .9, b: V.food - p * .55 };
  };
  FlyVial.prototype.place = function () {
    const I = this.inner(), f = this.fly;
    f.x = rnd(I.l, I.r); f.y = rnd(I.t + (I.b - I.t) * .3, I.b); f.a = rnd(0, TAU); f.mode = 'walk'; this.pickTarget();
  };
  FlyVial.prototype.pickTarget = function (near) {
    const I = this.inner(), f = this.fly;
    const hungry = this.o.state === 'hungry';
    f.tx = near ? clamp(f.x + rnd(-60, 60) * this.S, I.l, I.r) : rnd(I.l, I.r);
    f.ty = hungry ? rnd(I.b - (I.b - I.t) * .25, I.b) : (near ? clamp(f.y + rnd(-60, 60) * this.S, I.t, I.b) : rnd(I.t, I.b));
  };

  /* ---------- 交互 ---------- */
  FlyVial.prototype.startle = function (sx, sy, strength) {
    const f = this.fly; if (this.o.state === 'dead') return false;
    if (this.o.traits.includes('vg')) {                    // 残翅：飞不起来，只能蹦一下
      f.mode = 'hop'; f.until = performance.now() + 420; f.z = 0; f.vx = (f.x - sx) * .02; f.vy = -2.2 * this.S; this.flash = .5; return true;
    }
    const I = this.inner(), dx = f.x - sx, dy = f.y - sy, d = Math.hypot(dx, dy) || 1;
    f.mode = 'escape'; f.until = performance.now() + 900 + Math.random() * 400;
    const sp = (7 + 5 * (strength || 1)) * this.S;
    f.vx = dx / d * sp + rnd(-2, 2); f.vy = dy / d * sp + rnd(-3, 1);
    this.flash = 1; this.bounces = 0;
    for (let i = 0; i < 10; i++) this.sparks.push({ x: f.x, y: f.y, vx: rnd(-3, 3), vy: rnd(-3, 3), life: 1, c: '75,255,154' });
    return true;
  };
  FlyVial.prototype.feed = function () {
    const V = this.V, x = V.x0 + V.w * rnd(.35, .65);
    this.drops.push({ x, y: V.plugB + 4, vy: 0, done: false });
    this.pipette = { x, t: performance.now() };
  };
  FlyVial.prototype.hatch = function () {                  // 开窝：蛹裂开，三只小果蝇飞出来
    const V = this.V; this.pupaCrack = performance.now();
    const n = Math.max(1, this.o.pupae || 3);
    for (let i = 0; i < n; i++) {
      const p = this.pupaPos(i, n);
      this.babies.push({ x: p[0], y: p[1], vx: rnd(-3, 3) * this.S, vy: rnd(-5, -2.5) * this.S, a: rnd(0, TAU), life: 1, delay: i * 260 });
    }
    setTimeout(() => { this.o.pupae = 0; }, 900);
  };
  FlyVial.prototype.pupaPos = function (i, n) {
    const V = this.V, gap = V.w * .16, x = V.x0 + V.wall + 16 * this.S + i * gap + (n === 3 ? V.w * .06 : 0);
    return [x + V.w * .12, V.food - 18 * this.S - (i % 2) * 14 * this.S];
  };

  /* ---------- 行为 ---------- */
  FlyVial.prototype.step = function (dt, now) {
    const f = this.fly, I = this.inner(), S = this.S, st = this.o.state, tr = this.o.traits;
    if (st === 'dead') { f.mode = 'dead'; f.y += (this.V.food - 8 * S - f.y) * Math.min(1, dt * 4); f.buzz = 0; return; }
    const slow = st === 'hungry' ? .45 : 1;
    if (f.mode === 'escape') {
      f.x += f.vx * dt * 60; f.y += f.vy * dt * 60; f.vy += .25 * S * dt * 60;
      if (f.x < I.l || f.x > I.r) { f.vx *= -.8; f.x = clamp(f.x, I.l, I.r); this.tink(f.x, f.y); }
      if (f.y < I.t || f.y > I.b) { f.vy *= -.75; f.y = clamp(f.y, I.t, I.b); this.tink(f.x, f.y); }
      f.a = Math.atan2(f.vx, -f.vy); f.buzz = 1;
      if (now > f.until) { f.mode = 'walk'; this.pickTarget(); }
      return;
    }
    if (f.mode === 'hop') { f.z = Math.sin((1 - (f.until - now) / 420) * Math.PI) * 18 * S; if (now > f.until) { f.mode = 'walk'; f.z = 0; } return; }
    if (f.mode === 'fly') {
      const k = clamp((now - f.t0) / f.dur, 0, 1), e = ease(k);
      f.x = f.sx + (f.tx - f.sx) * e; f.y = f.sy + (f.ty - f.sy) * e - Math.sin(k * Math.PI) * 50 * S;
      f.a = Math.atan2(f.tx - f.sx, -(f.ty - f.sy)); f.buzz = k < 1 ? 1 : 0;
      if (k >= 1) { f.mode = this.food && this.food.eat ? 'eat' : 'walk'; f.until = now + (f.mode === 'eat' ? 2600 : 0); if (f.mode === 'walk') this.pickTarget(true); }
      return;
    }
    f.buzz = Math.max(0, f.buzz - dt * 4);
    if (f.mode === 'eat') { f.leg += dt * 2; if (now > f.until) { f.mode = 'walk'; this.food = null; this.pickTarget(); } return; }
    if (f.mode === 'groom') { f.groom += dt * 9; if (now > f.until) { f.mode = 'walk'; this.pickTarget(true); } return; }
    // 走
    const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy);
    if (d < 4 * S) {
      const r = Math.random();
      if (this.calm) { f.mode = 'groom'; f.until = now + 4000; return; }
      if (r < .32) { f.mode = 'groom'; f.until = now + rnd(900, 2200) / slow; }
      else if (r < .52 && st !== 'hungry' && !tr.includes('vg')) { this.flyTo(rnd(I.l, I.r), rnd(I.t, I.b)); }
      else this.pickTarget(Math.random() < .6);
      return;
    }
    const want = Math.atan2(dx, -dy);
    let da = ((want - f.a + Math.PI * 3) % TAU) - Math.PI;
    const wobble = tr.includes('dnc') ? Math.sin(now / 260) * 1.6 : 0;   // 笨笨：总是走歪
    f.a += clamp(da + wobble * dt, -5 * dt, 5 * dt);
    const v = (tr.includes('dnc') ? 34 : 46) * S * slow;
    f.x += Math.sin(f.a) * v * dt; f.y -= Math.cos(f.a) * v * dt;
    f.x = clamp(f.x, I.l, I.r); f.y = clamp(f.y, I.t, I.b);
    f.leg += dt * 14 * slow;
  };
  FlyVial.prototype.flyTo = function (x, y) {
    const f = this.fly; f.mode = 'fly'; f.sx = f.x; f.sy = f.y; f.tx = x; f.ty = y; f.t0 = performance.now();
    f.dur = 520 + Math.hypot(x - f.x, y - f.y) * 2.2;
  };
  FlyVial.prototype.tink = function (x, y) {
    if ((this.bounces = (this.bounces || 0) + 1) > 6) return;
    for (let i = 0; i < 4; i++) this.sparks.push({ x, y, vx: rnd(-2, 2), vy: rnd(-2, 2), life: .7, c: '228,236,238' });
  };

  /* ---------- 画 ---------- */
  FlyVial.prototype.frame = function (now) {
    const dt = Math.min(.05, (now - this.prev) / 1000); this.prev = now;
    this.step(dt, now);
    const g = this.g, W = this.W, H = this.H, V = this.V, S = this.S;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, W, H);
    const t = (now - this.t0) / 1000;

    // 台灯的光
    const lx = V.x0 + V.w / 2, lamp = g.createRadialGradient(lx, V.y0 + V.h * .55, 10, lx, V.y0 + V.h * .55, V.h * .75);
    lamp.addColorStop(0, this.o.state === 'dead' ? 'rgba(255,77,109,.10)' : 'rgba(75,255,154,.13)'); lamp.addColorStop(1, 'rgba(75,255,154,0)');
    g.fillStyle = lamp; g.fillRect(0, 0, W, H);
    // 台面
    const benchY = V.y1 + 2;
    const bench = g.createLinearGradient(0, benchY, 0, H);
    bench.addColorStop(0, 'rgba(190,225,215,.10)'); bench.addColorStop(1, 'rgba(190,225,215,0)');
    g.fillStyle = bench; g.fillRect(0, benchY, W, H - benchY);
    g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(lx, benchY + 2, V.w * .62, 7 * S + 3, 0, 0, TAU); g.fill();

    // 瓶内
    this.tube(g, true);
    g.save(); this.tube(g, false); g.clip();
    g.fillStyle = 'rgba(160,220,200,.035)'; g.fillRect(V.x0, V.y0, V.w, V.h);
    // 培养基
    const fy = V.food;
    const med = g.createLinearGradient(0, fy, 0, V.y1);
    const fed = this.food ? 1 : 0;
    med.addColorStop(0, fed ? '#F0C46A' : '#D9A24C'); med.addColorStop(.35, '#B07A30'); med.addColorStop(1, '#6A4318');
    g.fillStyle = med; g.beginPath(); g.moveTo(V.x0, fy + 6 * S);
    for (let i = 0; i <= 12; i++) { const x = V.x0 + V.w * i / 12; g.lineTo(x, fy + Math.sin(i * 1.7) * 3 * S); }
    g.lineTo(V.x1, V.y1); g.lineTo(V.x0, V.y1); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,245,220,.55)';
    for (let i = 0; i < 46; i++) { const u = Math.sin(i * 12.9898) * 43758.5453, v = Math.sin(i * 78.233) * 12345.678; const x = V.x0 + V.w * (u - Math.floor(u)), y = fy + 6 * S + (V.y1 - fy - 10 * S) * (v - Math.floor(v)); g.globalAlpha = .25 + (i % 3) * .2; g.fillRect(x, y, 1.6, 1.6); } g.globalAlpha = 1;
    // 酵母滴落后的亮斑
    if (this.food) { const k = clamp((now - this.food.t) / 3000, 0, 1); g.fillStyle = 'rgba(255,236,170,' + (.55 * (1 - k)) + ')'; g.beginPath(); g.ellipse(this.food.x, fy + 1, 22 * S, 5 * S, 0, 0, TAU); g.fill(); }
    // 蛹：贴在瓶壁靠近培养基的地方
    const n = this.o.pupae || 0;
    for (let i = 0; i < n; i++) {
      const p = this.pupaPos(i, n), k = this.pupaCrack ? clamp((now - this.pupaCrack) / 700, 0, 1) : 0;
      g.save(); g.translate(p[0], p[1]); g.rotate(-.25 + i * .22);
      g.globalAlpha = 1 - k;
      const pg = g.createLinearGradient(-5 * S, 0, 5 * S, 0); pg.addColorStop(0, '#7A4E22'); pg.addColorStop(.5, '#B98446'); pg.addColorStop(1, '#5E3A18');
      g.fillStyle = pg; g.beginPath(); g.ellipse(0, 0, 5.5 * S, 13 * S, 0, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(40,20,8,.6)'; g.lineWidth = .8;
      for (let j = -2; j <= 2; j++) { g.beginPath(); g.moveTo(-5 * S, j * 4 * S); g.quadraticCurveTo(0, j * 4 * S + 1.5 * S, 5 * S, j * 4 * S); g.stroke(); }
      if (!this.calm && !this.pupaCrack) { g.fillStyle = 'rgba(255,190,110,' + (.18 + .12 * Math.sin(t * 2 + i)) + ')'; g.beginPath(); g.ellipse(0, 0, 9 * S, 17 * S, 0, 0, TAU); g.fill(); }
      g.restore(); g.globalAlpha = 1;
    }
    // 果蝇
    const f = this.fly;
    this.drawFly(g, f.x, f.y - f.z, f.a, S, now, { traits: this.o.traits, sex: this.o.sex, buzz: f.buzz, leg: f.leg, groom: f.mode === 'groom' ? f.groom : 0, dead: this.o.state === 'dead', eat: f.mode === 'eat', hungry: this.o.state === 'hungry' });
    // 小果蝇
    for (let i = this.babies.length - 1; i >= 0; i--) {
      const b = this.babies[i];
      if (b.delay > 0) { b.delay -= dt * 1000; continue; }
      b.x += b.vx * dt * 60; b.y += b.vy * dt * 60; b.vy += .02 * S * dt * 60; b.life -= dt * .5;
      if (b.life <= 0) { this.babies.splice(i, 1); continue; }
      g.globalAlpha = Math.min(1, b.life * 1.5);
      this.drawFly(g, b.x, b.y, Math.atan2(b.vx, -b.vy), S * .55, now, { traits: [], sex: '♀', buzz: 1, leg: 0, teneral: true });
      g.globalAlpha = 1;
    }
    // 火花
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i]; s.x += s.vx; s.y += s.vy; s.life -= dt * 2.2;
      if (s.life <= 0) { this.sparks.splice(i, 1); continue; }
      g.fillStyle = 'rgba(' + s.c + ',' + s.life + ')'; g.fillRect(s.x, s.y, 2, 2);
    }
    // 酵母滴
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i]; d.vy += 900 * dt; d.y += d.vy * dt;
      g.fillStyle = '#F6DCA0'; g.beginPath(); g.ellipse(d.x, d.y, 5 * S, 7 * S, 0, 0, TAU); g.fill();
      if (d.y >= V.food) {
        this.drops.splice(i, 1); this.food = { x: d.x, t: now, eat: true };
        for (let k = 0; k < 14; k++) this.sparks.push({ x: d.x, y: V.food, vx: rnd(-2.5, 2.5), vy: rnd(-3.5, -.5), life: 1, c: '255,226,150' });
        if (this.o.state !== 'dead') this.flyTo(clamp(d.x + rnd(-14, 14) * S, this.inner().l, this.inner().r), V.food - 16 * S);
      }
    }
    g.restore();
    // 移液枪尖
    if (this.pipette) {
      const k = (now - this.pipette.t) / 1400;
      if (k > 1) this.pipette = null;
      else { const y = V.y0 - 40 * S + Math.sin(Math.min(1, k * 2) * Math.PI) * 70 * S; g.fillStyle = 'rgba(228,236,238,.85)'; g.beginPath(); g.moveTo(this.pipette.x - 6 * S, y - 60 * S); g.lineTo(this.pipette.x + 6 * S, y - 60 * S); g.lineTo(this.pipette.x + 1.5 * S, y); g.lineTo(this.pipette.x - 1.5 * S, y); g.closePath(); g.fill(); }
    }
    // 海绵塞 + 玻璃
    this.plug(g, t);
    this.glass(g);
    this.label(g);
    if (this.flash > 0) { g.fillStyle = 'rgba(255,61,187,' + this.flash * .12 + ')'; g.fillRect(0, 0, W, H); this.flash = Math.max(0, this.flash - dt * 2.5); }
  };

  FlyVial.prototype.tube = function (g, fill) {
    const V = this.V, r = V.r;
    g.beginPath();
    g.moveTo(V.x0, V.y0); g.lineTo(V.x1, V.y0); g.lineTo(V.x1, V.y1 - r);
    g.quadraticCurveTo(V.x1, V.y1, V.x1 - r, V.y1); g.lineTo(V.x0 + r, V.y1); g.quadraticCurveTo(V.x0, V.y1, V.x0, V.y1 - r); g.closePath();
    if (fill) { g.fillStyle = 'rgba(8,14,16,.65)'; g.fill(); }
  };
  FlyVial.prototype.glass = function (g) {
    const V = this.V;
    this.tube(g, false);
    g.strokeStyle = 'rgba(200,235,225,.42)'; g.lineWidth = 1.6; g.stroke();
    // 高光
    const hl = g.createLinearGradient(V.x0, 0, V.x0 + V.w * .22, 0);
    hl.addColorStop(0, 'rgba(255,255,255,.0)'); hl.addColorStop(.35, 'rgba(255,255,255,.16)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = hl; g.fillRect(V.x0 + V.w * .05, V.y0 + V.h * .03, V.w * .16, V.h * .86);
    g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(V.x1 - V.w * .12, V.y0 + V.h * .2, V.w * .035, V.h * .5);
    // 瓶口
    g.strokeStyle = 'rgba(200,235,225,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(V.x0 - 3, V.y0); g.lineTo(V.x1 + 3, V.y0); g.stroke();
  };
  FlyVial.prototype.plug = function (g) {
    const V = this.V, top = V.y0 - V.h * .035, h = V.plugB - top;
    const pg = g.createLinearGradient(0, top, 0, V.plugB);
    pg.addColorStop(0, '#E9E3D3'); pg.addColorStop(1, '#BDB49E');
    g.fillStyle = pg; g.beginPath();
    const x0 = V.x0 + V.wall * .4, x1 = V.x1 - V.wall * .4;
    g.moveTo(x0, V.plugB); g.lineTo(x0 - 2, top + 8); g.quadraticCurveTo((x0 + x1) / 2, top - 10 * this.S, x1 + 2, top + 8); g.lineTo(x1, V.plugB); g.closePath(); g.fill();
    g.fillStyle = 'rgba(120,108,84,.35)';
    for (let i = 0; i < 70; i++) { const x = x0 + ((i * .754) % 1) * (x1 - x0), y = top + 6 + ((i * .391) % 1) * (h - 8); g.beginPath(); g.arc(x, y, 1.1, 0, TAU); g.fill(); }
  };
  FlyVial.prototype.label = function (g) {
    const V = this.V, S = this.S, w = V.w * .62, h = 34 * S, x = V.x0 + (V.w - w) / 2 + V.w * .06, y = V.food + (V.y1 - V.food) * .32;
    g.save(); g.translate(x, y); g.rotate(-.035);
    g.fillStyle = 'rgba(236,230,214,.88)'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, h - 3, w, 3);
    g.fillStyle = '#2A2520'; g.font = '600 ' + Math.round(9.5 * S + 2) + 'px "Geist Mono", ui-monospace, monospace'; g.textBaseline = 'top';
    g.fillText(this.o.label, 7 * S, 5 * S);
    g.fillStyle = '#6A6052'; g.font = Math.round(7.5 * S + 2) + 'px "Geist Mono", ui-monospace, monospace';
    g.fillText(this.o.sub || '', 7 * S, 19 * S);
    g.restore();
  };

  /* 一只俯视的果蝇：头在 -y 方向 */
  FlyVial.prototype.drawFly = function (g, x, y, a, s, now, o) {
    const tr = o.traits || [], has = id => tr.includes(id);
    const body = has('e') ? BODY.e : has('y') ? BODY.y : BODY.wild;
    const eye = has('w') ? EYE.w : has('se') ? EYE.se : EYE.wild;
    const male = o.sex === '♂';
    g.save(); g.translate(x, y);
    if (has('shakB') && !o.dead) g.translate(Math.sin(now / 23) * 1.2 * s, Math.cos(now / 29) * 1.2 * s);
    g.rotate(a);
    if (o.dead) g.rotate(Math.PI * .5);
    if (o.teneral) g.filter = 'brightness(1.6) saturate(.5)';
    // 影子
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(2 * s, 4 * s, 13 * s, 26 * s, 0, 0, TAU); g.fill();
    // 腿：三角步态
    g.strokeStyle = body[2]; g.lineWidth = 1.5 * s; g.lineCap = 'round';
    const legs = [[-13, -1, -1], [-4, 1, 1], [5, -1, 1], [-13, 1, -1], [-4, -1, -1], [5, 1, -1]];
    legs.forEach(([ly, side, ph], i) => {
      const sd = i < 3 ? -1 : 1, sw = o.dead ? Math.sin(now / 300 + i) * .1 : Math.sin(o.leg + (ph > 0 ? 0 : Math.PI)) * .32;
      const rx = sd * 6 * s, ry = ly * s;
      const kx = rx + sd * 10 * s, ky = ry + (ly < -8 ? -6 : ly > 0 ? 6 : 0) * s + sw * 7 * s;
      const fx = kx + sd * 7 * s, fy = ky + (ly < -8 ? -9 : ly > 0 ? 11 : 2) * s + sw * 5 * s;
      g.beginPath(); g.moveTo(rx, ry); g.lineTo(kx, ky); g.lineTo(fx, fy); g.stroke();
    });
    // 腹部
    const abL = male ? 15 : 18, abW = male ? 8.5 : 9.5;
    const ab = g.createLinearGradient(-abW * s, 0, abW * s, 0); ab.addColorStop(0, body[1]); ab.addColorStop(.5, body[0]); ab.addColorStop(1, body[1]);
    g.fillStyle = ab; g.beginPath(); g.ellipse(0, 12 * s, abW * s, abL * s, 0, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.ellipse(0, 12 * s, abW * s, abL * s, 0, 0, TAU); g.clip();
    g.fillStyle = body[2];
    for (let i = 0; i < 5; i++) { const by = (1 + i * 5.2) * s; g.globalAlpha = .75; g.fillRect(-abW * s, by + 2.5 * s, abW * 2 * s, 2.2 * s); }
    if (male) { g.globalAlpha = .95; g.fillRect(-abW * s, 19 * s, abW * 2 * s, 12 * s); }
    g.restore(); g.globalAlpha = 1;
    // 胸
    const th = g.createRadialGradient(-2 * s, -9 * s, 1, 0, -7 * s, 9 * s); th.addColorStop(0, body[0]); th.addColorStop(1, body[1]);
    g.fillStyle = th; g.beginPath(); g.ellipse(0, -7 * s, 7.5 * s, 8.5 * s, 0, 0, TAU); g.fill();
    g.strokeStyle = body[2]; g.lineWidth = .7 * s;
    for (let i = -1; i <= 1; i += 2) for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(i * 2.5 * s, (-11 + j * 3) * s); g.lineTo(i * 4 * s, (-13 + j * 3) * s); g.stroke(); }
    // 翅
    const buzz = o.buzz || 0, open = buzz > 0 ? .5 + buzz * .85 : .22, wingA = o.groom ? .22 + Math.abs(Math.sin(o.groom)) * .25 : open;
    [-1, 1].forEach(sd => {
      g.save(); g.translate(sd * 3 * s, -4 * s); g.rotate(sd * (Math.PI - wingA));
      if (buzz > .5) { g.globalAlpha = .35; for (let k = -2; k <= 2; k++) { g.save(); g.rotate(k * .18 * buzz); this.wing(g, s, has, true); g.restore(); } }
      else this.wing(g, s, has, false);
      g.restore(); g.globalAlpha = 1;
    });
    // 头
    g.fillStyle = body[1]; g.beginPath(); g.ellipse(0, -18 * s, 6.5 * s, 4.8 * s, 0, 0, TAU); g.fill();
    // 复眼
    const ew = has('B') ? 1.6 : 4, eh = has('B') ? 4.2 : 5;
    [-1, 1].forEach(sd => {
      const ex = sd * (has('B') ? 4.8 : 5.4) * s;
      const eg = g.createRadialGradient(ex - sd * s, -19.5 * s, .5, ex, -18.5 * s, eh * s); eg.addColorStop(0, eye === EYE.w ? '#FFFFFF' : '#FF6A55'); eg.addColorStop(.4, eye); eg.addColorStop(1, eye === EYE.w ? '#CFC8BC' : '#4A0D10');
      g.fillStyle = eg; g.beginPath(); g.ellipse(ex, -18.5 * s, ew * s, eh * s, sd * .3, 0, TAU); g.fill();
    });
    // 触角 / 触角足
    g.strokeStyle = body[2]; g.lineWidth = 1.1 * s;
    if (has('Antp')) {
      [-1, 1].forEach(sd => { g.lineWidth = 1.8 * s; g.beginPath(); g.moveTo(sd * 1.6 * s, -22 * s); g.lineTo(sd * 5 * s, -28 * s); g.lineTo(sd * 3.5 * s, -34 * s); g.lineTo(sd * 5 * s, -37 * s); g.stroke(); });
    } else {
      [-1, 1].forEach(sd => { g.beginPath(); g.moveTo(sd * 1.4 * s, -22 * s); g.lineTo(sd * 2.2 * s, -24.5 * s); g.stroke(); g.strokeStyle = 'rgba(228,236,238,.6)'; g.lineWidth = .6 * s; g.beginPath(); g.moveTo(sd * 2.2 * s, -24.5 * s); g.quadraticCurveTo(sd * 5 * s, -27 * s, sd * 6.5 * s, -26 * s); g.stroke(); g.strokeStyle = body[2]; g.lineWidth = 1.1 * s; });
    }
    if (o.eat) { g.fillStyle = 'rgba(255,226,150,.7)'; g.beginPath(); g.arc(0, -24 * s + Math.sin(now / 90) * s, 1.6 * s, 0, TAU); g.fill(); }
    g.restore();
  };
  FlyVial.prototype.wing = function (g, s, has, blur) {
    let L = 26, Wd = 7.5;
    if (has('vg')) { L = 7; Wd = 4; }
    g.beginPath();
    if (has('Cy') && !blur) { g.moveTo(0, 0); g.bezierCurveTo(Wd * s, -L * .3 * s, Wd * 1.1 * s, -L * .75 * s, -1 * s, -L * .85 * s); g.bezierCurveTo(-Wd * .6 * s, -L * .55 * s, -Wd * .4 * s, -L * .2 * s, 0, 0); }
    else g.ellipse(0, -L / 2 * s, Wd * s, L / 2 * s, 0, 0, TAU);
    g.fillStyle = blur ? 'rgba(210,235,228,.18)' : 'rgba(200,228,220,.22)'; g.fill();
    if (!blur) {
      g.strokeStyle = 'rgba(228,236,238,.55)'; g.lineWidth = .7 * s; g.stroke();
      g.strokeStyle = 'rgba(75,255,154,.28)'; g.lineWidth = .5 * s;
      if (!has('vg')) for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(0, -2 * s); g.quadraticCurveTo(k * 3 * s, -L * .5 * s, k * 2.5 * s, -L * (has('Cy') ? .75 : .92) * s); g.stroke(); }
    }
  };

  root.FlyVial = FlyVial;
})(typeof window !== 'undefined' ? window : globalThis);
