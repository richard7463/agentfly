/* AgentFly · 内页页头：同一颗三维大脑，每页一个机位、聚焦一个神经元 */
(function () {
  const cv = document.querySelector('.ph-brain');
  if (!cv) return;
  const k = cv.dataset.focus, m = matchMedia('(max-width: 900px)').matches;
  const CAM3 = {
    gf:    { yaw: .25,  pitch: -.05, dist: 9.2, tx: 0,    ty: -.9, tz: 0 },
    mb:    { yaw: -.6,  pitch: .45,  dist: 6.6, tx: -1.0, ty: 1.1, tz: -.3 },
    lplc2: { yaw: 1.1,  pitch: .28,  dist: 6.2, tx: -2.3, ty: .8,  tz: -.15 },
    lc4:   { yaw: .55,  pitch: .14,  dist: 6.2, tx: -2.0, ty: .35, tz: .18 },
    all:   { yaw: .35,  pitch: .2,   dist: 12,  tx: 0,    ty: 0,   tz: 0 }
  };
  let B = null;
  try {
    if (window.Brain3D && Brain3D.supported()) {
      const c = CAM3[k] || CAM3.all;
      B = new Brain3D(cv, Object.assign({ ambient: k === 'all', drag: cv, rock: .12 }, c, { offsetX: m ? 0 : .22, offsetY: m ? .16 : 0 }));
    }
  } catch (e) { B = null; }
  if (B) {
    document.body.classList.add('is-3d');
    if (k !== 'all') B.focus(k);
    B.assemble(1900, () => { if (k === 'gf') B.escape(); });
  } else if (window.Confocal) {
    const CAM = { gf: { cx: 497, cy: 330, zoom: 1.35 }, mb: { cx: 440, cy: 190, zoom: 2.0 }, lplc2: { cx: 360, cy: 272, zoom: 1.9 }, lc4: { cx: 365, cy: 300, zoom: 1.9 }, all: { cx: 500, cy: 310, zoom: 1 } };
    B = new Confocal(cv, { ambient: k === 'all', zoom: CAM[k].zoom, cx: CAM[k].cx, cy: CAM[k].cy, anchorX: m ? .55 : .72, anchorY: m ? .34 : .5 });
    if (k !== 'all') B.focus(k, CAM[k]);
  }
  if (B && k !== 'all' && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    setInterval(() => { if (k === 'gf') B.escape(); else B.fire(k, 3); }, k === 'gf' ? 3400 : 800);
  window.__pageBrain = B;
})();
