/* AgentFly · 我的果蝇瓶 */
(function () {
  const $ = id => document.getElementById(id);
  if (!$('vBrood') || !window.VialData) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hex8 = v => '0x' + (v >>> 0).toString(16).toUpperCase().padStart(8, '0');
  const lang = () => (typeof LANG !== 'undefined' ? LANG : 'zh');
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const toast = msg => { const el = $('toast'); if (!el) return; el.textContent = msg; el.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 1800); };
  const copy = txt => (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(() => {});
  const TIERC = ['r0', 'r1', 'r2', 'r3'];
  let data = null, addr = null;

  function rarityName(r) { return r < 0 ? t('v_wild') : (lang() === 'en' ? Brood.TIER[r].en : Brood.TIER[r].zh); }
  function sexOf(cur) {
    if (cur && cur.fromBrood) { const b = data.broods.find(x => x.day === cur.fromBrood.day); if (b) return b.flies[cur.fromBrood.k].sex; }
    return (cur && cur.table & 1) ? '♀' : '♂';
  }

  function renderTop() {
    const d = data, L = d.life || {};
    $('vMode').innerHTML = d.mode === 'demo'
      ? '<span class="pill demo">' + t('v_mode_demo') + '</span>' + (addr && addr !== 'demo' ? '<span>' + t('v_mode_demo_addr') + '</span>' : '')
      : '<span class="pill live">' + t('v_mode_live') + '</span><code>' + d.addr.slice(0, 6) + '…' + d.addr.slice(-4) + '</code>' + (d.hasAgentId ? '' : '<span class="warn">' + t('v_no_id') + '</span>');
    const dead = L.generation && !L.alive;
    $('vAlive').textContent = L.generation ? (dead ? 0 : L.aliveDays) : 0;
    $('vBest').textContent = (L.best || 0) + ' ' + t('v_days');
    $('vFood').textContent = d.food;
    $('vGen').textContent = d.current ? 'Gen ' + d.current.generation : '—';
    let st;
    if (!L.generation && !d.current) st = ['idle', t('v_st_none')];
    else if (!L.generation) st = ['idle', t('v_st_first')];
    else if (dead) st = ['dead', t('v_st_dead')];
    else if (d.fedToday) st = ['ok', t('v_st_fed')];
    else {
      const left = d.starveAt - Math.floor(Date.now() / 1000), h = Math.max(0, Math.floor(left / 3600));
      st = [left < 86400 ? 'hungry' : 'ok', t('v_st_hungry', { h })];
    }
    $('vStatus').className = 'v-status ' + st[0];
    $('vStatus').textContent = st[1];
    document.querySelector('.v-life').classList.toggle('dead', !!dead);
    const cur = d.current;
    $('vCurSpec').innerHTML = cur ? Specimen.svg(cur.traits, sexOf(cur), { lang: lang() }) : '';
    $('vCurName').innerHTML = cur ? '<b>' + Brood.flyName({ sex: sexOf(cur), traits: cur.traits }, lang()) + '</b><code>' + hex8(cur.table) + '</code>' : t('v_st_none');
    const n = d.collected;
    $('vTitle').textContent = Brood.titleFor(n, lang());
    $('vProg').style.width = (n * 10) + '%';
    const next = Brood.TITLES.find(x => x[0] > n);
    $('vProgT').textContent = t('v_prog', { n }) + (next ? ' · ' + t('v_next', { k: next[0] - n, title: lang() === 'en' ? next[2] : next[1] }) : '');
  }

  function flyCard(f, b, i) {
    const r = f.rarity, ex = Arena.exam(b.seed), sc = Arena.score(f.table, ex.hist);
    const brainNote = f.traits.filter(id => Brood.BY_ID[id].brain).map(id => '<div class="fc-brain">' + t('v_brain_' + id) + '</div>').join('');
    return '<div class="fly-c ' + (r >= 0 ? TIERC[r] : 'rw') + '" data-i="' + i + '">' +
      '<div class="pupa" aria-hidden="true"><i></i><span>' + t('v_pupa') + '</span></div>' +
      '<div class="fc-in">' +
      '<div class="fc-top"><span class="fc-tier">' + rarityName(r) + '</span><span class="fc-k">#' + (i + 1) + '</span></div>' +
      Specimen.svg(f.traits, f.sex, { lang: lang() }) +
      '<div class="fc-name">' + Brood.flyName(f, lang()) + '</div>' +
      '<div class="fc-meta"><code>' + hex8(f.table) + '</code><span>' + t('v_preview', { s: sc }) + '</span></div>' + brainNote +
      '<button class="btn-soft fc-pick" data-day="' + b.day + '" data-k="' + i + '">' + t('v_pick') + '</button>' +
      '</div></div>';
  }

  function renderBrood(animate) {
    const d = data, b = d.broods[0];
    $('vReplay').style.display = b ? '' : 'none';
    $('vSkip').style.display = 'none';
    if (!b) {
      $('vBroodH').textContent = t('v_brood_h');
      $('vBrood').innerHTML = '';
      $('vBroodEmpty').innerHTML = d.pending.length ? t('v_empty_pending') : t('v_empty_none');
      $('vBroodEmpty').style.display = '';
    } else {
      $('vBroodEmpty').style.display = 'none';
      $('vBroodH').textContent = t('v_brood_of', { date: VialData.dateOf(b.day) });
      $('vBrood').innerHTML = b.flies.map((f, i) => flyCard(f, b, i)).join('');
      const key = 'af-open-' + d.addr + '-' + b.day;
      const cards = [...$('vBrood').children];
      if (!animate && (store.get(key) || calm)) cards.forEach(c => c.classList.add('open'));
      else {
        $('vSkip').style.display = '';
        $('vBrood').classList.add('closed');
        const go = () => {
          $('vBrood').classList.remove('closed');
          cards.forEach((c, i) => setTimeout(() => { c.classList.add('crack'); setTimeout(() => { c.classList.add('open'); c.classList.remove('crack'); }, 520); }, 250 + i * 750));
          setTimeout(() => { $('vSkip').style.display = 'none'; }, 250 + cards.length * 750 + 600);
          store.set(key, '1');
        };
        $('vBrood').onclick = e => { if ($('vBrood').classList.contains('closed')) go(); };
        $('vSkip').onclick = () => { $('vBrood').classList.remove('closed'); cards.forEach(c => c.classList.add('open')); $('vSkip').style.display = 'none'; store.set(key, '1'); };
        if (!animate) {
          const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); setTimeout(() => { if ($('vBrood').classList.contains('closed')) go(); }, 500); } }, { threshold: .5 });
          io.observe($('vBrood'));
        } else go();
      }
    }
    $('vHist').innerHTML = d.broods.slice(1, 7).map(x => '<div class="hist-row"><span class="hist-d">' + VialData.dateOf(x.day) + '</span>' +
      x.flies.map(f => '<div class="hist-f ' + (f.rarity >= 0 ? TIERC[f.rarity] : 'rw') + '" title="' + Brood.flyName(f, lang()) + '">' + Specimen.svg(f.traits, f.sex, { labels: false }) + '<span>' + Brood.flyName(f, lang()) + '</span></div>').join('') + '</div>').join('');
    document.querySelectorAll('.fc-pick').forEach(btn => btn.onclick = e => {
      e.stopPropagation();
      const phrase = t('v_pick_say', { date: VialData.dateOf(+btn.dataset.day), k: +btn.dataset.k + 1 });
      copy(phrase); toast(t('v_pick_toast', { s: phrase }));
    });
  }

  function renderDex() {
    const c = data.collection;
    const tiles = [{ id: 'wild', tier: -1, zh: '野生型', en: 'Wild type', sym: '+', fzh: '没有任何突变的「标准」果蝇：红眼、正常翅、黄褐色身体。实验室里的对照组。', fen: 'The standard fly with no mutation: red eyes, normal wings, tan body. Every lab\'s control.' }].concat(Brood.TRAITS);
    $('vDex').innerHTML = tiles.map(tr => {
      const n = c[tr.id] || 0, got = n > 0;
      const traits = tr.id === 'wild' ? [] : [tr.id];
      return '<button class="dex-t ' + (tr.tier >= 0 ? TIERC[tr.tier] : 'rw') + (got ? ' got' : ' locked') + '" data-id="' + tr.id + '">' +
        '<div class="dex-spec">' + Specimen.svg(traits, '♀', { labels: false }) + (got ? '' : '<span class="dex-q">?</span>') + '</div>' +
        '<div class="dex-n"><b>' + (lang() === 'en' ? tr.en : tr.zh) + '</b><i>' + tr.sym + '</i></div>' +
        '<div class="dex-m"><span class="fc-tier">' + rarityName(tr.tier) + '</span><span>' + (got ? '×' + n : t('v_locked')) + '</span></div>' +
        '<p class="dex-f">' + (lang() === 'en' ? tr.fen : tr.fzh) + '</p></button>';
    }).join('');
    document.querySelectorAll('.dex-t').forEach(el => el.onclick = () => el.classList.toggle('show'));
  }

  function renderAll(animate) { if (!data) return; renderTop(); renderBrood(animate); renderDex(); }

  async function load(a) {
    addr = a;
    $('vBrood').innerHTML = '<div class="v-loading">' + t('v_loading') + '</div>';
    try { data = await VialData.load(a); }
    catch (e) { data = await VialData.load('demo'); toast(t('v_err')); }
    renderAll(false);
  }

  const q = new URLSearchParams(location.search).get('w');
  const saved = store.get('af-vial-addr');
  const start = q && /^0x[0-9a-fA-F]{40}$/.test(q) ? q : saved || 'demo';
  if (start !== 'demo') $('vAddr').value = start;
  $('vGo').onclick = () => {
    const v = $('vAddr').value.trim();
    if (!/^0x[0-9a-fA-F]{40}$/.test(v)) { toast(t('v_bad_addr')); return; }
    store.set('af-vial-addr', v); history.replaceState(null, '', '?w=' + v); load(v);
  };
  $('vAddr').addEventListener('keydown', e => { if (e.key === 'Enter') $('vGo').click(); });
  $('vDemo').onclick = () => { $('vAddr').value = ''; history.replaceState(null, '', location.pathname); load('demo'); };
  $('vReplay').onclick = () => renderBrood(true);
  const prev = window.pageRefresh;
  window.pageRefresh = function () { if (prev) prev(); renderAll(false); };
  load(start);
})();
