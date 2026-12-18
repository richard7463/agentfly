/* AgentFly · 神经演示页：开关传感器时，三维大脑里对应的神经元亮起并放电 */
(function () {
  const cv = document.getElementById('demoBrain'), hud = document.getElementById('demoHud');
  if (!cv || !window.Brain3D || !Brain3D.supported()) return;
  let B;
  try {
    B = new Brain3D(cv, { ambient: false, drag: cv, rock: .18, yaw: .32, pitch: .16, dist: 10.8, tx: 0, ty: -.15, tz: 0, offsetX: 0, offsetY: 0, dof: .016 });
  } catch (e) { return; }
  cv.closest('.svg-box').classList.add('has-3d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COL = ['var(--allow)', 'var(--ask)', 'var(--deny)'], NAME = ['ALLOW', 'ASK', 'DENY'];
  let timer = 0, last = -1;
  window.demo3d = function (bits, act, idx) {
    const on = { lc4: bits.lc4, lplc2: bits.lplc2, mb: bits.mushroom };
    B.setGains({ lc4: on.lc4 ? 1.9 : .14, lplc2: on.lplc2 ? 1.9 : .14, mb: on.mb ? 1.7 : .14, gf: act === 2 ? 1.9 : act === 1 ? 1.0 : .3, base: bits.kill ? .2 : .42 });
    clearInterval(timer);
    const tick = () => {
      if (on.lc4) B.fire('lc4', 3);
      if (on.lplc2) B.fire('lplc2', 2);
      if (on.mb) B.fire('mb', 3);
      if (act === 1) B.fire('gf', 2);
    };
    if (!calm) { tick(); timer = setInterval(tick, 650); }
    if (act === 2 && last !== idx && !calm) B.escape();
    if (bits.kill) B.flash = 1;
    last = idx;
    const ch = [['lc4', 'LC4', on.lc4], ['lplc2', 'LPLC2', on.lplc2], ['mb', 'MB', on.mb], ['kill', 'KILL', bits.kill]]
      .map(([k, n, v]) => '<span class="dh-ch' + (v ? ' on' : '') + '" data-k="' + k + '">' + n + '</span>').join('');
    hud.innerHTML = '<div class="dh-row">' + ch + '</div><div class="dh-out">GF ▸ <b style="color:' + COL[act] + '">' + NAME[act] + '</b> · i = ' + idx + '</div>';
  };
})();
