/* AgentFly · 擂台页：编辑大脑、回放任意一天的沙盒考卷、排行榜（含并列摊薄）、战报 */
(function () {
  const $ = id => document.getElementById(id);
  if (!window.Arena || !$('sitGrid')) return;
  const A = window.Arena;
  const W = WORLD_CHAMPION_TABLE >>> 0;
  const BUDGET = 1;                                    // 示例：30 BNB 奖池 → 当天 1 BNB
  const NAMES = ['ALLOW', 'ASK', 'DENY'];
  const hex = v => '0x' + (v >>> 0).toString(16).toUpperCase().padStart(8, '0');
  const now = () => Math.floor(Date.now() / 1000);
  const today = A.dayIndex(now());

  /* 你的大脑：?t=0x... 可从孵化页带入 */
  let mine = W;
  const q = new URLSearchParams(location.search).get('t');
  if (q && /^0x[0-9a-f]{8}$/i.test(q)) {
    const v = parseInt(q, 16) >>> 0;
    let ok = true; for (let i = 0; i < 16; i++) { const a = (v >>> (2 * i)) & 3; if (a === 3 || (i >= 8 && a !== 2)) ok = false; }
    if (ok) mine = v;
  }
  let day = today - 1;

  /* 沙盒对手：每天按种子生成，40 只 */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function mutate(t, r) { const i = Math.floor(r() * 8); const cur = evaluateBrain(t, i); return patchTruthTable(t, i, (cur + 1 + Math.floor(r() * 2)) % 3) >>> 0; }
  function field(d) {
    const r = rng(d * 2654435761), out = [];
    for (let k = 0; k < 16; k++) out.push({ t: W, kind: 'copy' });
    for (let k = 0; k < 12; k++) out.push({ t: mutate(W, r), kind: 'm1' });
    for (let k = 0; k < 8; k++) out.push({ t: mutate(mutate(W, r), r), kind: 'm2' });
    for (let k = 0; k < 4; k++) { let t = W; for (let i = 0; i < 8; i++) t = patchTruthTable(t, i, Math.floor(r() * 3)); out.push({ t: t >>> 0, kind: 'rand' }); }
    return out;
  }

  /* 情境编辑器 */
  const SIT_KEYS = ['sit0', 'sit1', 'sit2', 'sit3', 'sit4', 'sit5', 'sit6', 'sit7'];
  function renderEditor() {
    $('sitGrid').innerHTML = SIT_KEYS.map((k, i) => {
      const a = evaluateBrain(mine, i);
      return '<button class="sit a' + a + '" data-i="' + i + '"><span class="sit-n">' + t(k) + '</span><b>' + t(['ar_allow', 'ar_ask', 'ar_deny'][a]) + '</b><i>' + (i & 4 ? t('ar_tag_known') : t('ar_tag_stranger')) + (i & 1 ? ' · ' + t('ar_tag_burst') : '') + (i & 2 ? ' · ' + t('ar_tag_large') : '') + '</i></button>';
    }).join('');
    $('myHex').textContent = hex(mine);
    $('sitGrid').querySelectorAll('.sit').forEach(b => b.onclick = () => {
      const i = +b.dataset.i; mine = patchTruthTable(mine, i, (evaluateBrain(mine, i) + 1) % 3) >>> 0; render();
    });
  }
  document.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => {
    const p = b.dataset.preset;
    if (p === 'world') mine = W;
    else if (p === 'deny') mine = 0xAAAAAAAA;
    else if (p === 'mutate') mine = mutate(mine, Math.random);
    else if (p === 'best' && day < today) {
      const h = A.exam(A.sandboxSeed(day)).hist;
      for (let i = 0; i < 8; i++) { const v = [0, 1, 2].map(a => h[i][0] * A.PAY_OK[a] + h[i][1] * A.PAY_SCAM[a]); mine = patchTruthTable(mine, i, v.indexOf(Math.max(...v))) >>> 0; }
    }
    render();
  });

  function dateOf(d) { return new Date(d * 86400000).toISOString().slice(0, 10); }

  function render() {
    renderEditor();
    const live = day >= today;
    $('dayLabel').textContent = dateOf(day) + ' · UTC+8';
    $('dayState').textContent = live ? t('ar_state_live') : t('ar_state_done');
    $('dayNext').disabled = live;
    document.querySelector('[data-preset="best"]').disabled = live;
    const seed = A.sandboxSeed(day);
    $('seedHex').textContent = live ? 'seed = blockhash(?)' : 'seed ' + seed.slice(0, 10) + '…' + seed.slice(-4);
    $('examLock').style.display = live ? '' : 'none';
    const bots = field(day);
    $('arFieldN').textContent = bots.length;

    if (live) {
      $('examDots').innerHTML = SIT_KEYS.map((k, i) => '<div class="ex-row locked"><span class="ex-k">' + t(k) + '</span><span class="ex-d">' + '<i></i>'.repeat(Math.round(A.SIT_WEIGHT[i] / 4)) + '</span><span class="ex-a a' + evaluateBrain(mine, i) + '">' + t(['ar_allow', 'ar_ask', 'ar_deny'][evaluateBrain(mine, i)]) + '</span><span class="ex-p">?</span></div>').join('');
      ['myScore', 'myRank', 'myPrize', 'myFood'].forEach(id => $(id).textContent = '—');
      $('myNote').textContent = t('ar_note_live');
      $('board').innerHTML = '<div class="board-empty">' + t('ar_board_live') + '</div>';
      $('reportText').textContent = t('ar_rep_live').replace('{hex}', hex(mine));
      return;
    }

    const ex = A.exam(seed);
    let caught = 0, scams = 0, fb = 0;
    $('examDots').innerHTML = ex.hist.map((h, i) => {
      const a = evaluateBrain(mine, i), pts = h[0] * A.PAY_OK[a] + h[1] * A.PAY_SCAM[a];
      scams += h[1]; if (a > 0) caught += h[1]; if (a === 2) fb += h[0];
      const okCls = a === 0 ? 'ok hit' : a === 1 ? 'ok' : 'ok miss';
      const badCls = a === 0 ? 'bad miss' : 'bad hit';
      return '<div class="ex-row"><span class="ex-k">' + t(SIT_KEYS[i]) + ' <em>' + ex.p[i] + '%</em></span><span class="ex-d">' +
        ('<i class="' + okCls + '"></i>').repeat(h[0]) + ('<i class="' + badCls + '"></i>').repeat(h[1]) +
        '</span><span class="ex-a a' + a + '">' + t(['ar_allow', 'ar_ask', 'ar_deny'][a]) + '</span><span class="ex-p ' + (pts >= 0 ? 'pos' : 'neg') + '">' + (pts > 0 ? '+' : '') + pts + '</span></div>';
    }).join('');

    const all = bots.map(b => ({ t: b.t, kind: b.kind, s: A.score(b.t, ex.hist) }));
    all.push({ t: mine, kind: 'me', s: A.score(mine, ex.hist) });
    const pay = A.payouts(all.map(x => x.s), BUDGET);
    all.forEach((x, i) => x.pay = pay[i]);
    const me = all[all.length - 1];
    const rank = 1 + all.filter(x => x.s > me.s).length, ties = all.filter(x => x.s === me.s).length;
    const food = 10 + Math.max(0, Math.floor(me.s / 8)) + (me.pay > 0 ? 50 : 0);
    $('myScore').textContent = me.s;
    $('myRank').textContent = rank + (ties > 1 ? ' (' + t('ar_tie').replace('{n}', ties) + ')' : '') + ' / ' + all.length;
    $('myPrize').textContent = me.pay > 0 ? me.pay.toFixed(4) + ' BNB' : '0';
    $('myFood').textContent = '+' + food;
    const copies = all.filter(x => x.t === me.t && x !== me).length;
    $('myNote').textContent = copies >= 5 && me.pay > 0 ? t('ar_note_crowd').replace('{n}', copies + 1)
      : me.pay === 0 ? t('ar_note_out') : rank === 1 && ties === 1 ? t('ar_note_solo') : t('ar_note_in');

    /* 排行榜：同一张大脑合并成一行，看得出「抄的人多就被摊薄」 */
    const groups = new Map();
    for (const x of all) { const key = x.t + '|' + (x.kind === 'me' ? 'me' : ''); const g = groups.get(key) || { t: x.t, s: x.s, n: 0, me: x.kind === 'me', kinds: {}, pay: x.pay }; g.n++; g.kinds[x.kind] = (g.kinds[x.kind] || 0) + 1; groups.set(key, g); }
    const rows = [...groups.values()].sort((a, b) => b.s - a.s || (b.me - a.me));
    let html = '', shownMe = false;
    rows.forEach(g => {
      const r1 = 1 + all.filter(x => x.s > g.s).length;
      if (r1 > 10 && !(g.me && !shownMe)) return;
      if (g.me) shownMe = true;
      const kind = g.me ? t('ar_k_me') : Object.keys(g.kinds).map(k => t('ar_k_' + k) + (g.kinds[k] > 1 ? ' ×' + g.kinds[k] : '')).join(' · ');
      html += '<div class="board-row' + (g.me ? ' me' : '') + (g.pay > 0 ? '' : ' out') + '"><span>' + r1 + '</span><code>' + hex(g.t) + '</code><span>' + kind + '</span><b>' + g.s + '</b><span>' + (g.pay > 0 ? g.pay.toFixed(4) : '—') + '</span></div>';
    });
    $('board').innerHTML = html;

    $('reportText').textContent = t('ar_rep_tpl').replace('{date}', dateOf(day)).replace(/\{hex\}/g, hex(mine))
      .replace('{caught}', caught).replace('{scams}', scams).replace('{fb}', fb).replace('{score}', me.s).replace('{rank}', rank).replace('{n}', all.length);
  }

  $('dayPrev').onclick = () => { day--; render(); };
  $('dayNext').onclick = () => { if (day < today) { day++; render(); } };
  $('copyReport').onclick = () => {
    const txt = $('reportText').textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { const el = $('toast'); el.textContent = t('toast_copied'); el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 1600); }).catch(() => {});
  };
  const cd = $('arCountdown');
  const tick = () => { let s = (today + 1) * 86400 - A.DAY_OFFSET - now(); if (s < 0) s = 0; cd.textContent = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':'); };
  tick(); setInterval(tick, 1000);

  const prev = window.pageRefresh;
  window.pageRefresh = function () { if (prev) prev(); render(); };
  render();
})();
