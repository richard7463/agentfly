/* AgentFly · 动效层
   一套语言，全部来自显微镜和神经元：
   - 逼近即惊飞：鼠标快速扫向大脑 = 真实果蝇的「逼近刺激」，LC4 / LPLC2 → 巨型纤维 → 起飞
   - 动作电位：按下按钮，一条膜电位曲线（去极化 → 超射 → 复极化 → 超极化）划过按钮
   - 激光扫描：标题第一次进入视野时，像共聚焦显微镜逐行扫描一样被「写」出来
   - 对焦：卡片滚进焦平面时由虚到实（CSS 滚动驱动，不占主线程）
   - 激光光斑：指针在卡片上，荧光跟着走
   - 计数器：数字像滚轮一样转到目标值
   全部尊重 prefers-reduced-motion。 */
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const M = {};

  /* ---------- 逼近检测：速度够快、方向朝着目标 ---------- */
  M.looming = function (el, center, onLoom, opt) {
    const o = Object.assign({ speed: 1.5, cooldown: 1100 }, opt || {});
    const S = []; let last = 0;
    el.addEventListener('pointermove', e => {
      const now = e.timeStamp || performance.now(); S.push([now, e.clientX, e.clientY]);
      while (S.length > 2 && now - S[0][0] > 100) S.shift();
      if (S.length < 2 || now - last < o.cooldown) return;
      const a = S[0], b = S[S.length - 1], dt = b[0] - a[0]; if (dt < 8) return;
      if (M.debug) M.debug(Math.hypot(b[1] - a[1], b[2] - a[2]) / dt);
      const vx = (b[1] - a[1]) / dt, vy = (b[2] - a[2]) / dt, sp = Math.hypot(vx, vy);
      if (sp < o.speed) return;
      const c = center(); if (!c) return;
      const r = el.getBoundingClientRect(), px = b[1] - r.left, py = b[2] - r.top;
      const tx = c[0] - px, ty = c[1] - py, dist = Math.hypot(tx, ty) || 1;
      const cos = (tx * vx + ty * vy) / (dist * sp);
      const reach = Math.max(180, Math.min(r.width, r.height) * .42);
      const miss = Math.abs(tx * vy - ty * vx) / sp;        // 射线离中心的最近距离
      if (cos > .5 && miss < reach * .75 && dist < reach * 1.6) {
        last = now; S.length = 0;
        onLoom({ x: px, y: py, vx, vy, speed: sp, strength: Math.min(1.6, sp / 2.2) });
      }
    }, { passive: true });
  };

  /* ---------- 动作电位：按钮按下 ---------- */
  const AP = 'M0 30 L34 30 C40 30 42 29 44 27 L48 2 L52 2 L55 34 C57 39 60 40 66 37 L76 32 L100 30';
  function spike(btn, e) {
    if (calm) return;
    const cs = getComputedStyle(btn);
    if (cs.position === 'static') btn.style.position = 'relative';
    btn.classList.add('ap-host');
    const r = btn.getBoundingClientRect();
    const w = document.createElement('span'); w.className = 'ap';
    w.innerHTML = '<svg viewBox="0 0 100 42" preserveAspectRatio="none"><path d="' + AP + '" pathLength="1"/></svg>';
    const ring = document.createElement('span'); ring.className = 'ap-ring';
    ring.style.left = ((e && e.clientX ? e.clientX : r.left + r.width / 2) - r.left) + 'px';
    ring.style.top = ((e && e.clientY ? e.clientY : r.top + r.height / 2) - r.top) + 'px';
    btn.append(w, ring);
    setTimeout(() => { w.remove(); ring.remove(); }, 900);
  }
  M.spike = spike;
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.btn,.btn-soft,.btn-mini,.ar-nav,.cmd-copy,.sit,.lang-seg button,.fc-pick,.sc-btn,[data-spike]');
    if (b && !b.disabled) spike(b, e);
  }, { passive: true });

  /* ---------- 激光扫描：标题第一次进入视野 ---------- */
  function scanHeadings() {
    if (calm || !('IntersectionObserver' in window)) return;
    const hs = [...document.querySelectorAll('main h2, section h2, .sec-head h2')].filter(h => !h.closest('.stage,.page-hero,.hero,.story-layer,dialog'));
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const h = en.target; io.unobserve(h);
      h.classList.add('scan'); h.classList.remove('scan-wait');
      setTimeout(() => h.classList.add('scanned'), 1100);
    }), { rootMargin: '0px 0px -18% 0px' });
    hs.forEach(h => {
      const r = h.getBoundingClientRect();
      if (r.top < innerHeight * .82) return;                // 已经在视野里的不藏
      if (getComputedStyle(h).textAlign !== 'center') h.classList.add('scan-fit');
      h.classList.add('scan-wait'); io.observe(h);
    });
  }

  /* ---------- 对焦：卡片滚进焦平面（CSS 滚动驱动） ---------- */
  const FOCUS = '.ar-card,.bio-card,.flow-step,.flow-src,.live-grid>div,.day-st,.faq-list details,.snav-row,.eco-card,.life-st,.v-card,.explain-card,.af-card,.chain-block';
  function focusPull() {
    if (calm || !CSS.supports('animation-timeline: view()')) return;
    document.querySelectorAll(FOCUS).forEach(el => { if (!el.closest('.stage,.page-hero')) el.classList.add('fp'); });
  }

  /* ---------- 激光光斑：指针跟随的荧光 ---------- */
  const SPOT = '.ar-card,.bio-card,.live-grid>div,.snav-row,.fly-c,.dex-t,.v-card,.eco-card,.day-st,.ai-handoff,.chain-block,.explain-card,.af-card,.flow-step,.flow-src';
  function laser() {
    if (!fine || calm) return;
    document.addEventListener('pointermove', e => {
      const el = e.target.closest && e.target.closest(SPOT); if (!el) return;
      if (!el._lz) {
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        const s = document.createElement('i'); s.className = 'lz'; s.setAttribute('aria-hidden', 'true'); el.appendChild(s); el._lz = s; el.classList.add('lz-host');
      }
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px'); el.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
    }, { passive: true });
  }

  /* ---------- 滚轮计数器 ---------- */
  M.count = function (el, value, opt) {
    if (!el) return;
    const txt = String(value);
    if (calm || !/^\d[\d,]*$/.test(txt)) { el.textContent = txt; return; }
    const prev = el._od || '';
    if (prev === txt) return; el._od = txt;
    const digits = [...txt];
    el.classList.add('od');
    el.setAttribute('aria-label', txt);
    el.innerHTML = digits.map((d, i) => d === ',' ? '<span class="od-c">,</span>'
      : '<span class="od-d"><span class="od-s">' + '0123456789'.split('').map(n => '<span>' + n + '</span>').join('') + '</span></span>').join('');
    const strips = el.querySelectorAll('.od-s');
    const roll = () => { let k = 0; digits.forEach((d, i) => {
      if (d === ',') return;
      const s = strips[k++]; s.style.transitionDelay = (opt && opt.stagger != null ? opt.stagger : 70) * i + 'ms'; s.style.transform = 'translateY(' + (-Number(d) * 10) + '%)';
    }); };
    const r = el.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) requestAnimationFrame(() => requestAnimationFrame(roll));
    else { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); setTimeout(roll, 150); } }); io.observe(el); }
  };

  M.flash = function (host) {
    const f = document.createElement('i'); f.className = 'loom-flash'; host.appendChild(f); setTimeout(() => f.remove(), 800);
  };

  /* ---------- 内页页头：同样可以惊飞 ---------- */
  function pageHeroLoom() {
    const hero = document.querySelector('.page-hero'); if (!hero || calm) return;
    const wait = setInterval(() => {
      const B = window.__pageBrain; if (!B || !B.startle) return; clearInterval(wait);
      M.looming(hero, () => { const p = B.project([-.9, .2, -.2]); return [p[0], p[1]]; }, ev => {
        B.startle(ev.x, ev.y, ev.vx, ev.vy, ev.strength);
        M.flash(hero);
      });
    }, 200);
    setTimeout(() => clearInterval(wait), 8000);
  }

  const boot = () => { scanHeadings(); focusPull(); laser(); pageHeroLoom(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.Motion = M;
})();
