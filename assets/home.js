/* AgentFly · 首页：一个固定舞台、一台相机。
   粒子汇聚成脑 → 滚动推镜穿过 LC4、LPLC2、蘑菇体，最后沿巨型纤维下行。之后是可倾斜的 16 孔板。 */
(function () {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const mobile = matchMedia('(max-width: 900px)').matches;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const body = document.body;

  const GLYPHS = 'ABCDEFGHIKLMNOPRSTUVWXYZ0123456789';
  function scramble(el, text, ms) {
    if (calm) { el.textContent = text; return; }
    const t0 = performance.now(), dur = ms || 420; clearInterval(el._sc);
    el._sc = setInterval(() => {
      const k = (performance.now() - t0) / dur;
      if (k >= 1) { el.textContent = text; clearInterval(el._sc); return; }
      const n = Math.floor(text.length * k);
      el.textContent = text.slice(0, n) + [...text.slice(n)].map(c => c === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('');
    }, 34);
  }

  /* ---------- 舞台 ---------- */
  const scene = $('scene'), stage = $('stage'), cv = $('brain');
  if (scene && cv) {
    const KEYS = ['lc4', 'lplc2', 'mb', 'gf'];
    // 相机关键帧：p 为整段滚动进度
    const D = [
      { p: 0,    yaw: 0,    pitch: .06, dist: 13.2, tx: 0,    ty: -.25, tz: 0,    ox: .13,  oy: 0 },
      { p: .13,  yaw: .7,   pitch: .3,  dist: 10.5, tx: -1.2, ty: .2,   tz: 0,    ox: .2,   oy: 0 },
      { p: .2,   yaw: .5,   pitch: .12, dist: 6.4,  tx: -2.0, ty: .35,  tz: .18,  ox: .2,   oy: 0 },
      { p: .34,  yaw: .62,  pitch: .16, dist: 6.0,  tx: -2.0, ty: .35,  tz: .18,  ox: .2,   oy: 0 },
      { p: .41,  yaw: 1.1,  pitch: .28, dist: 6.0,  tx: -2.3, ty: .8,   tz: -.15, ox: .2,   oy: 0 },
      { p: .54,  yaw: 1.25, pitch: .3,  dist: 5.6,  tx: -2.3, ty: .8,   tz: -.15, ox: .2,   oy: 0 },
      { p: .62,  yaw: -.55, pitch: .5,  dist: 6.4,  tx: -1.0, ty: 1.1,  tz: -.35, ox: .2,   oy: 0 },
      { p: .75,  yaw: -.7,  pitch: .46, dist: 6.0,  tx: -1.0, ty: 1.1,  tz: -.35, ox: .2,   oy: 0 },
      { p: .83,  yaw: .3,   pitch: -.05, dist: 10.5, tx: 0,   ty: -1.0, tz: 0,    ox: .2,   oy: 0 },
      { p: 1,    yaw: .1,   pitch: -.2, dist: 9.5,  tx: 0,    ty: -1.6, tz: 0,    ox: .2,   oy: 0 }
    ];
    const M = D.map(k => Object.assign({}, k, { ox: 0, oy: k.p === 0 ? .1 : .2, dist: k.dist * (k.p === 0 ? 1.18 : 1.12) }));
    const KF = mobile ? M : D;
    const STEP_AT = [.17, .38, .59, .8];                         // 每个神经元的起点
    const camAt = p => {
      let i = 0; while (i < KF.length - 2 && p > KF[i + 1].p) i++;
      const a = KF[i], b = KF[i + 1], t = ease(clamp((p - a.p) / (b.p - a.p), 0, 1)), o = {};
      for (const k of ['yaw', 'pitch', 'dist', 'tx', 'ty', 'tz', 'ox', 'oy']) o[k] = lerp(a[k], b[k], t);
      return o;
    };

    let B = null, is3D = false;
    try { if (window.Brain3D && Brain3D.supported()) { B = new Brain3D(cv, Object.assign({ drag: stage, ambient: true }, camAt(0), { offsetX: KF[0].ox, offsetY: KF[0].oy })); is3D = true; } } catch (e) { B = null; }
    if (!B && window.Confocal) B = new Confocal(cv, mobile ? { zoom: 1.4, anchorX: .5, anchorY: .32 } : { zoom: 1.02, anchorX: .62, anchorY: .45 });
    if (is3D) body.classList.add('is-3d');

    const evt = $('hudEvt'), z = $('hudZ');
    const NAMES = { lc4: 'LC4', lplc2: 'LPLC2', mb: 'MB', gf: 'GF' };
    const showEvt = txt => { if (!evt) return; evt.textContent = txt; evt.classList.add('on'); clearTimeout(evt._t); evt._t = setTimeout(() => evt.classList.remove('on'), 1700); };
    if (B) B.onescape = () => showEvt('LC4 ▸ GF · DENY · 0.01 s');

    // 开场：粒子从四周汇聚成脑 → 回路点亮 → 标题落下
    const total = is3D ? B.count : 0;
    const begin = () => { body.classList.add('go'); };
    if (B && is3D && !calm) {
      begin();
      const t0 = performance.now();
      const zt = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / 2400); if (z) z.textContent = 'n = ' + Math.round(total * k * k).toLocaleString('en-US') + ' · ' + t('hud_n'); if (k >= 1) clearInterval(zt); }, 40);
      B.assemble(2600, () => { body.classList.remove('is-intro'); B.escape(); });
    } else {
      begin(); body.classList.remove('is-intro');
      if (z) z.textContent = total ? 'n = ' + total.toLocaleString('en-US') + ' · ' + t('hud_n') : 'AF-GF/1';
    }

    { const prevRefresh = window.pageRefresh;
      window.pageRefresh = function () { if (prevRefresh) prevRefresh(); if (z && total && !body.classList.contains('is-intro')) z.textContent = 'n = ' + total.toLocaleString('en-US') + ' · ' + t('hud_n'); }; }
    // 准星与点击刺激（3D 用屏幕拾取，2D 回退用原方法）
    const ret = $('reticle'), xy = $('retXY');
    const tap = e => {
      const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (scroll.p > .1) return;
      const k = B && B.fireAt ? B.fireAt(x, y) : null;
      if (k) showEvt(t('hud_stim') + ' ▸ ' + NAMES[k]);
      if (ret) { ret.classList.remove('hit'); void ret.offsetWidth; ret.classList.add('hit'); }
    };
    if (is3D) B.ontap = tap; else stage.addEventListener('click', e => { if (!e.target.closest('a,button')) tap(e); });
    if (fine && ret) {
      stage.addEventListener('pointermove', e => {
        const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        const over = e.target.closest('a,button,.hud') || scroll.p > .1;
        ret.classList.toggle('on', !over); stage.classList.toggle('aim', !over);
        ret.style.transform = 'translate(' + x + 'px,' + y + 'px)';
        xy.textContent = 'x ' + Math.round(x - r.width / 2) + ' · y ' + Math.round(r.height / 2 - y);
      });
      stage.addEventListener('pointerleave', () => { ret.classList.remove('on'); stage.classList.remove('aim'); });
    }

    // 滚动驱动
    const heroL = $('heroLayer'), storyL = $('storyLayer');
    const steps = [...document.querySelectorAll('.st')], rail = [...document.querySelectorAll('#stRail i')];
    const count = $('stCount'), anno = $('anno'), annoT = $('annoT');
    const LABEL = { lc4: 'LC4 · lobula → glomerulus', lplc2: 'LPLC2 · lobula plate', mb: 'Mushroom body · calyx', gf: 'Giant Fiber · descending' };
    const CAM2D = { lc4: { cx: 360, cy: 300, zoom: 2.1 }, lplc2: { cx: 352, cy: 270, zoom: 2.1 }, mb: { cx: 440, cy: 185, zoom: 2.2 }, gf: { cx: 497, cy: 360, zoom: 1.35 } };
    const scroll = { p: 0 };
    let cur = -2, fireTimer = 0;
    const setStep = i => {
      if (i === cur) return; cur = i;
      steps.forEach((s, j) => { s.classList.toggle('on', j === i); s.classList.toggle('past', j < i); });
      clearInterval(fireTimer);
      if (i < 0) { B && B.focus(null); if (B) B.o.ambient = true; anno.classList.remove('on'); return; }
      const k = KEYS[i];
      if (B) { B.o.ambient = false; B.focus(k, is3D ? null : CAM2D[k]); }
      if (count) count.textContent = '0' + (i + 1);
      annoT.textContent = LABEL[k];
      anno.classList.remove('on'); clearTimeout(anno._t); anno._t = setTimeout(() => anno.classList.add('on'), 600);
      if (!calm && B) { const go = () => { if (k === 'gf') B.escape(); else B.fire(k, 4); }; go(); fireTimer = setInterval(go, k === 'gf' ? 2800 : 650); }
    };
    if (B) B.onframe = b => {
      if (cur < 0) return;
      const k = KEYS[cur];
      const p = is3D ? b.project(BRAIN3D_ANCHORS[k]) : b.project(CONFOCAL_ANCHORS[k][0], CONFOCAL_ANCHORS[k][1]);
      anno.style.transform = 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px)';
      const lw = annoT.offsetWidth, off = Math.min(28, innerWidth - 14 - lw - p[0]);
      annoT.style.left = off + 'px'; anno.classList.toggle('tight', off < 28);
    };
    const onScroll = () => {
      const r = scene.getBoundingClientRect(), span = r.height - innerHeight;
      const p = scroll.p = clamp(-r.top / span, 0, 1);
      // 首屏文字：两行向两侧散开，淡出
      const h = clamp(p / .09, 0, 1);
      stage.style.setProperty('--h', h.toFixed(3));
      heroL.style.visibility = h >= 1 ? 'hidden' : 'visible';
      stage.style.setProperty('--s', clamp((p - .12) / .05, 0, 1).toFixed(3));
      // 第几步
      let i = -1; for (let j = 0; j < 4; j++) if (p >= STEP_AT[j]) i = j;
      setStep(i);
      rail.forEach((el, j) => { const a = STEP_AT[j], b = j < 3 ? STEP_AT[j + 1] : 1; el.style.setProperty('--p', clamp((p - a) / (b - a), 0, 1).toFixed(3)); });
      if (is3D) Object.assign(B.tgt, camAt(p));
    };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
    if (is3D) Object.assign(B.cam, camAt(scroll.p));
  }

  /* ---------- 16 孔板：三维倾斜 + 逐孔成像 ---------- */
  const grid = $('plateGrid');
  if (grid && typeof evaluateBrain === 'function') {
    const T = WORLD_CHAMPION_TABLE, NAMES = ['ALLOW', 'ASK', 'DENY'];
    const explain = b => {
      if (b.kill) return t('exp_kill_desc');
      if (b.lc4 && b.lplc2) return t('exp_combo_desc');
      if (b.lc4) return b.mushroom ? t('exp_mushRapid_desc') : t('exp_worm_desc');
      if (b.lplc2) return b.mushroom ? t('exp_mushBig_desc') : t('exp_approve_desc');
      if (b.mushroom) return t('exp_coffee_desc');
      return t('exp_stranger_desc');
    };
    let sel = 4, imaged = calm;
    const read = (i, animate) => {
      sel = i;
      const a = evaluateBrain(T, i), b = { lc4: !!(i & 1), lplc2: !!(i & 2), mushroom: !!(i & 4), kill: !!(i & 8) };
      $('rdI').textContent = i;
      const v = $('rdV'); v.className = 'read-v a' + a;
      if (animate) scramble(v, NAMES[a]); else v.textContent = NAMES[a];
      $('rdBits').innerHTML = [['lc4', 'b_lc4'], ['lplc2', 'b_lplc2'], ['mushroom', 'b_mush'], ['kill', 'b_kill']]
        .map(([k, key]) => '<div class="' + (b[k] ? 'on' : '') + '"><b>' + (b[k] ? 1 : 0) + '</b>' + t(key) + '</div>').join('');
      const p = $('rdP'); p.textContent = explain(b);
      if (animate && !calm) { p.classList.remove('swap'); void p.offsetWidth; p.classList.add('swap'); }
      grid.querySelectorAll('.well').forEach(w => w.classList.toggle('on', +w.dataset.i === i));
    };
    const build = () => {
      grid.innerHTML = '';
      for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
        const i = (row >> 1) * 8 + (row & 1) * 4 + (col >> 1) * 2 + (col & 1), a = evaluateBrain(T, i);
        const w = document.createElement('button');
        w.className = 'well a' + a + (imaged ? ' lit' : ' dark'); w.dataset.i = i;
        w.setAttribute('aria-label', 'i=' + i + ' ' + NAMES[a]);
        w.innerHTML = '<span>' + i + '</span>';
        w.onclick = () => { read(i, true); w.classList.remove('ping'); void w.offsetWidth; w.classList.add('ping'); };
        grid.appendChild(w);
      }
      read(sel, false);
    };
    build();
    const rig = $('plateRig');
    if (!imaged) {
      const io = new IntersectionObserver(es => {
        if (!es[0].isIntersecting) return;
        io.disconnect(); imaged = true;
        rig.classList.add('in');
        const plate = grid.closest('.plate'); plate.classList.add('scanning');
        [...grid.children].forEach((w, k) => setTimeout(() => { w.classList.remove('dark'); w.classList.add('lit', 'flash'); }, 500 + k * 55));
        setTimeout(() => { plate.classList.remove('scanning'); read(sel, true); }, 500 + 16 * 55 + 200);
      }, { threshold: .3 });
      io.observe(grid);
    } else if (rig) rig.classList.add('in');
    // 指针倾斜
    if (rig && fine && !calm) {
      const pl = rig.firstElementChild;
      rig.addEventListener('pointermove', e => {
        const r = rig.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        pl.style.setProperty('--rx', (24 - y * 14).toFixed(2) + 'deg'); pl.style.setProperty('--ry', (x * 18).toFixed(2) + 'deg');
        pl.style.setProperty('--gx', (50 + x * 60).toFixed(1) + '%'); pl.style.setProperty('--gy', (50 + y * 60).toFixed(1) + '%');
      });
      rig.addEventListener('pointerleave', () => { pl.style.removeProperty('--rx'); pl.style.removeProperty('--ry'); });
    }
    const prev = window.pageRefresh;
    window.pageRefresh = function () { if (prev) prev(); build(); };
  }

  /* ---------- 实时：全服数据 / 存活榜 / 昨夜开窝 ---------- */
  if ($('lvBoard') && window.VialData) {
    const NAMES = { zh: ['普通', '稀有', '史诗', '传说'], en: ['Common', 'Rare', 'Epic', 'Legendary'] };
    let B = null;
    const draw = () => {
      if (!B) return;
      const L = typeof LANG !== 'undefined' ? LANG : 'zh';
      $('lvFed').textContent = B.fedToday;
      $('lvAlive').textContent = B.alivePlayers;
      $('lvPool').textContent = (B.pool || 0).toFixed(2) + ' BNB';
      $('lvBlock').textContent = B.block ? '#' + B.block.toLocaleString('en-US') : '—';
      $('lvBoard').innerHTML = B.board.map((r, i) => '<div class="live-row"><code>' + (i + 1) + ' · ' + (r.who.length > 14 ? r.who.slice(0, 6) + '…' + r.who.slice(-4) : r.who) + '</code><b>' + t('lv_days', { n: r.alive }) + '</b></div>').join('');
      $('lvFeed').innerHTML = B.feed.slice(0, 5).map(r => '<div class="live-row"><code>' + r.who + '</code><span class="r' + r.fly.rarity + '">' + t('lv_got') + ' ' + Brood.flyName(r.fly, L) + ' · ' + NAMES[L === 'en' ? 'en' : 'zh'][r.fly.rarity] + '</span></div>').join('') || '<div class="live-row">—</div>';
      $('lvNote').textContent = B.mode === 'demo' ? t('lv_demo') : '';
    };
    VialData.board().then(b => { B = b; draw(); });
    const prev2 = window.pageRefresh;
    window.pageRefresh = function () { if (prev2) prev2(); draw(); };
  }
})();
