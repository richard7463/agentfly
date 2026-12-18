/* AgentFly · 标本卡：头部 / 翅 / 腹部 三个显微视野，按突变绘制。不画整只卡通果蝇。 */
(function (root) {
  'use strict';
  const EYE = { wild: '#FF3B30', se: '#8A4B2A', w: '#EEF5FF' };
  const BODY = { wild: ['#B8894A', '#3A2817'], y: ['#E8C547', '#A8892E'], e: ['#3A322B', '#151210'] };
  let uid = 0;

  function eyeDots(cx, cy, rx, ry, color, id) {
    let s = '<g clip-path="url(#ce' + id + ')" filter="url(#gl' + id + ')">';
    for (let y = cy - ry; y <= cy + ry; y += 4.6) {
      const row = Math.round((y - cy + ry) / 4.6);
      for (let x = cx - rx + (row % 2 ? 2.3 : 0); x <= cx + rx; x += 4.6) s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.9" fill="' + color + '"/>';
    }
    return s + '</g>';
  }

  function svg(traits, sex, opt) {
    opt = opt || {};
    const id = ++uid, has = t => traits.indexOf(t) !== -1;
    const eyeColor = has('w') ? EYE.w : has('se') ? EYE.se : EYE.wild;
    const body = has('e') ? BODY.e : has('y') ? BODY.y : BODY.wild;
    const bar = has('B');
    const male = sex === '♂';
    const lab = opt.labels !== false;
    let s = '<svg viewBox="0 0 300 ' + (lab ? 128 : 112) + '" xmlns="http://www.w3.org/2000/svg" class="specimen">';
    s += '<defs><radialGradient id="bg' + id + '" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#0F171B"/><stop offset="1" stop-color="#020304"/></radialGradient>' +
      '<filter id="gl' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<clipPath id="ce' + id + '"><ellipse cx="' + (bar ? 40 : 38) + '" cy="64" rx="' + (bar ? 7 : 24) + '" ry="' + (bar ? 26 : 29) + '"/></clipPath>' +
      [0, 1, 2].map(k => '<clipPath id="cf' + id + k + '"><circle cx="' + (52 + k * 98) + '" cy="56" r="46"/></clipPath>').join('') + '</defs>';
    for (let k = 0; k < 3; k++) {
      const cx = 52 + k * 98;
      s += '<circle cx="' + cx + '" cy="56" r="46" fill="url(#bg' + id + ')"/>';
      // 组织背景：品红点
      s += '<g clip-path="url(#cf' + id + k + ')" opacity=".55">';
      for (let i = 0; i < 26; i++) { const a = (i * 137.5 + k * 40) * Math.PI / 180, r = 8 + (i * 7) % 40; s += '<circle cx="' + (cx + Math.cos(a) * r).toFixed(1) + '" cy="' + (56 + Math.sin(a) * r).toFixed(1) + '" r="' + (0.8 + (i % 3) * .5) + '" fill="#FF3DBB" opacity="' + (.15 + (i % 4) * .08) + '"/>'; }
      s += '</g>';
    }
    /* 头部：复眼 + 触角（触角足：长出一条腿） */
    const ex = bar ? 40 : 38, ey = 64;
 s += '<g clip-path="url(#cf' + id + '0)"><g class="sp-body">';
    s += '<ellipse cx="44" cy="62" rx="40" ry="40" fill="' + body[0] + '" opacity=".13"/>';
    s += eyeDots(ex, ey, bar ? 7 : 24, bar ? 26 : 29, eyeColor, id);
    s += '<ellipse cx="' + ex + '" cy="' + ey + '" rx="' + (bar ? 7.5 : 24.5) + '" ry="' + (bar ? 26.5 : 29.5) + '" fill="none" stroke="' + eyeColor + '" stroke-opacity=".5"/>';
    if (has('Antp')) {
      s += '<g fill="none" stroke="' + body[0] + '" stroke-linecap="round" stroke-linejoin="round" filter="url(#gl' + id + ')">' +
        '<path d="M60 40 L67 26" stroke-width="4.6"/><path d="M67 26 L80 22" stroke-width="3.6"/><path d="M80 22 L84 27 L87 31 L89 35" stroke-width="2.4"/>' +
        '<path d="M89 35 l3 1 M89 35 l1 3" stroke-width="1.2"/></g>' +
        '<g fill="' + body[0] + '"><circle cx="67" cy="26" r="3"/><circle cx="80" cy="22" r="2.6"/><circle cx="84" cy="27" r="1.6"/><circle cx="87" cy="31" r="1.4"/></g>';
    } else {
      s += '<g stroke="' + body[0] + '" stroke-linecap="round" fill="none"><path d="M60 40 L64 32" stroke-width="3.4"/><circle cx="67" cy="28" r="4.2" fill="' + body[0] + '" stroke="none"/>' +
        '<path d="M70 25 Q 78 18 86 16" stroke-width="1.1" stroke="#E4ECEE" stroke-opacity=".8"/>' +
        [0, 1, 2, 3].map(i => '<path d="M' + (73 + i * 3.4) + ' ' + (21.5 - i * 1.4) + ' l1.5 -4.5 M' + (73 + i * 3.4) + ' ' + (21.5 - i * 1.4) + ' l2.5 3.5" stroke-width=".7" stroke="#E4ECEE" stroke-opacity=".7"/>').join('') + '</g>';
    }
    if (has('dnc') || has('shakB')) {                    // 神经突变：在头部视野里标出受影响的神经结构
      s += '<g transform="translate(66 80)" filter="url(#gl' + id + ')"><circle r="13" fill="#020304" stroke="#FF3DBB" stroke-opacity=".6"/>';
      if (has('dnc')) s += '<g fill="none" stroke="#4BFF9A" stroke-width="1.6" stroke-linecap="round"><circle cx="-4" cy="-5" r="3"/><circle cx="4" cy="-5" r="3"/><path d="M0 -2 L0 6 M0 2 L-6 7 M0 2 L6 7"/></g><path d="M-8 8 L8 -8" stroke="#FF4D6D" stroke-width="1.6"/>';
      if (has('shakB')) s += '<g stroke="#4BFF9A" stroke-width="2" stroke-linecap="round"><path d="M0 -9 L0 -2"/><path d="M0 2 L0 9"/></g><path d="M-4 -1 L4 1" stroke="#FF4D6D" stroke-width="1.6"/><circle cy="-9" r="2" fill="#4BFF9A"/>';
      s += '</g>';
    }
    s += '</g></g>';
    /* 翅：正常 / 卷翅 / 残翅（刚羽化时皱成一团，几分钟内展开） */
    const wx = 150;
    s += '<g clip-path="url(#cf' + id + '1)"><g class="sp-wing">';
    if (has('vg')) {
      s += '<path d="M' + (wx - 34) + ' 58 q 8 -10 18 -6 q 6 -6 10 2 q 6 4 -2 10 q -4 8 -14 4 q -10 2 -12 -10 z" fill="rgba(190,225,215,.10)" stroke="rgba(228,236,238,.7)" stroke-width="1.2"/>';
    } else {
      const curl = has('Cy');
      const d = curl ? 'M' + (wx - 40) + ' 62 C ' + (wx - 22) + ' 46 ' + (wx) + ' 34 ' + (wx + 20) + ' 22 C ' + (wx + 32) + ' 15 ' + (wx + 40) + ' 22 ' + (wx + 34) + ' 32 C ' + (wx + 22) + ' 48 ' + (wx - 10) + ' 64 ' + (wx - 38) + ' 70 Z'
        : 'M' + (wx - 40) + ' 60 C ' + (wx - 14) + ' 40 ' + (wx + 24) + ' 36 ' + (wx + 42) + ' 50 C ' + (wx + 48) + ' 60 ' + (wx + 30) + ' 74 ' + (wx + 4) + ' 74 C ' + (wx - 16) + ' 74 ' + (wx - 30) + ' 68 ' + (wx - 40) + ' 64 Z';
      s += '<path d="' + d + '" fill="rgba(190,225,215,.09)" stroke="rgba(228,236,238,.75)" stroke-width="1.2"/>';
      const veins = curl ? ['M' + (wx - 38) + ' 64 C ' + (wx - 14) + ' 48 ' + (wx + 8) + ' 34 ' + (wx + 30) + ' 22', 'M' + (wx - 38) + ' 66 C ' + (wx - 10) + ' 54 ' + (wx + 10) + ' 42 ' + (wx + 32) + ' 30', 'M' + (wx - 36) + ' 68 C ' + (wx - 10) + ' 60 ' + (wx + 8) + ' 52 ' + (wx + 24) + ' 42']
        : ['M' + (wx - 38) + ' 62 C ' + (wx - 6) + ' 50 ' + (wx + 22) + ' 46 ' + (wx + 42) + ' 52', 'M' + (wx - 38) + ' 63 C ' + (wx - 4) + ' 58 ' + (wx + 20) + ' 58 ' + (wx + 38) + ' 62', 'M' + (wx - 38) + ' 64 C ' + (wx - 8) + ' 66 ' + (wx + 12) + ' 70 ' + (wx + 24) + ' 72', 'M' + (wx + 2) + ' 52 L ' + (wx + 4) + ' 62'];
      s += '<g fill="none" stroke="#4BFF9A" stroke-opacity=".55" stroke-width=".9" filter="url(#gl' + id + ')">' + veins.map(v => '<path d="' + v + '"/>').join('') + '</g>';
    }
    s += '</g></g>';
    /* 腹部：背板条纹；雄蝇腹末全黑（刚羽化时体色浅，随后变深） */
    const ax = 248;
    s += '<g clip-path="url(#cf' + id + '2)"><g class="sp-body">';
    for (let i = 0; i < 6; i++) {
      const w = 62 - i * 6, y = 20 + i * 12, dark = male && i >= 4;
      s += '<rect x="' + (ax - w / 2) + '" y="' + y + '" width="' + w + '" height="11" rx="5.5" fill="' + (dark ? body[1] : body[0]) + '" opacity=".92"/>';
      if (!dark) s += '<rect x="' + (ax - w / 2) + '" y="' + (y + 6.5) + '" width="' + w + '" height="4.5" rx="2.2" fill="' + body[1] + '" opacity=".85"/>';
    }
    s += '</g></g>';
    for (let k = 0; k < 3; k++) s += '<circle cx="' + (52 + k * 98) + '" cy="56" r="46" fill="none" stroke="rgba(190,225,215,.22)"/>';
    if (lab) {
      const L = opt.lang === 'en' ? ['HEAD ×40', 'WING ×20', 'ABDOMEN ×10'] : ['头部 ×40', '翅 ×20', '腹部 ×10'];
      L.forEach((t, k) => { s += '<text x="' + (52 + k * 98) + '" y="122" text-anchor="middle" font-family="Geist Mono, ui-monospace, monospace" font-size="9.5" fill="#7F8C91">' + t + '</text>'; });
    }
    return s + '</svg>';
  }
  root.Specimen = { svg };
})(typeof window !== 'undefined' ? window : globalThis);
