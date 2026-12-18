/* AgentFly · 血脉页：领果蝇 / 开窝 / 三选一（链上） */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var ZERO = '0x0000000000000000000000000000000000000000';
  var START_TABLE = 0xAAAA0000;
  var SEL = {
    currentDay: '0x5c9302c9',
    genCount: '0x565933e8',
    entries: '0x9b339394',
    broodOf: '0xb881cd42',
    openBrood: '0x32439742',
    commitFromBrood: '0xa27715a2',
    latestBrain: '0xf611dfdd',
    traitsOf: '0x8afaea4c',
    commitGeneration: '0xe7043e02',
    rarityOfKeeper: '0x24eda4e7',
    maxBroodFlies: '0x3f264718'
  };
  var TRAIT_IDS = ['y', 'e', 'se', 'Cy', 'vg', 'B', 'w', 'dnc', 'shakB', 'Antp'];

  var st = { day: 0, gen: 0, hatchBlock: 0, block: 0, seed: null, broodGen: 0, table: 0, traits: 0, rate: 3500, count: 3, sealed: false, hist: 0n, candidates: [] };
  var RATE = { 1: 3500, 2: 4000, 3: 4500, 4: 5000 };

  function pad(n) { return BigInt(n).toString(16).padStart(64, '0'); }
  function word(hex, i) { return BigInt('0x' + (hex.slice(2 + i * 64, 2 + (i + 1) * 64) || '0')); }
  function setMsg(s, bad) { var e = $('brMsg'); if (!e) return; e.textContent = s || ''; e.style.color = bad ? '#ff6b6b' : ''; }
  function short(a) { return a ? a.slice(0, 6) + '…' + a.slice(-4) : ''; }

  /* public mapping getter: each struct field comes back as its own 32-byte word */
  function decodeEntry(hex) {
    if (!hex || hex.length < 2 + 64 * 7) return { enteredAt: 0, hatchBlock: 0, gen: 0 };
    return {
      enteredAt: Number(word(hex, 1)),
      hatchBlock: Number(word(hex, 5)),
      gen: Number(word(hex, 6))
    };
  }

  function traitsToList(mask) {
    var out = [];
    for (var i = 0; i < TRAIT_IDS.length; i++) if ((mask >> i) & 1) out.push(TRAIT_IDS[i]);
    return out;
  }

  async function load() {
    if (!afChain.bloodline || !afChain.arena) { setMsg('合约地址未配置', true); return; }
    try {
      var blockHex = await afRpc('eth_blockNumber', []);
      st.block = parseInt(blockHex, 16);
      st.day = Number(afUint(await afCall(afChain.arena, SEL.currentDay)));
      $('brDay').textContent = '#' + st.day;
      var gd = await afCall(afChain.arena, '0x65c72840' + pad(st.day));
      if (gd && gd !== '0x') { st.sealed = BigInt(word(gd, 0)) !== 0n; st.hist = word(gd, 6); }
      $('brBlock').textContent = st.block;

      if (!afAccount) {
        $('brGen').textContent = '—';
        $('brTraits').textContent = '—';
        setMsg('先连接钱包');
        render();
        return;
      }

      st.gen = Number(afUint(await afCall(afChain.bloodline, SEL.genCount + afHexAddr(afAccount))));
      $('brGen').textContent = st.gen ? '第 ' + st.gen + ' 代' : '还没有果蝇';

      if (st.gen > 0) {
        var b = await afCall(afChain.bloodline, SEL.latestBrain + afHexAddr(afAccount));
        if (b && b !== '0x') st.table = Number(word(b, 2) & 0xffffffffn);
        var tr = await afCall(afChain.bloodline, SEL.traitsOf + afHexAddr(afAccount) + pad(st.gen));
        st.traits = tr && tr !== '0x' ? Number(afUint(tr)) : 0;
        $('brBrain').textContent = '0x' + (st.table >>> 0).toString(16).toUpperCase().padStart(8, '0');
        var rar = afUint(await afCall(afChain.bloodline, SEL.rarityOfKeeper + afHexAddr(afAccount)));
        st.rate = RATE[Number(rar)] || 3500;
        var cnt = afUint(await afCall(afChain.bloodline, SEL.maxBroodFlies));
        st.count = Number(cnt) || 3;
        var names = traitsToList(st.traits).map(function (id) {
          var t = window.Brood && Brood.BY_ID[id];
          return t ? t.zh : id;
        });
        $('brTraits').textContent = names.length ? names.join(' · ') : '野生型';

        var e = await afCall(afChain.arena, SEL.entries + pad(st.day) + afHexAddr(afAccount));
        var dec = decodeEntry(e);
        st.hatchBlock = dec.hatchBlock;
        var br = await afCall(afChain.arena, SEL.broodOf + pad(st.day) + afHexAddr(afAccount));
        if (br && br !== '0x') {
          var seed = '0x' + br.slice(2, 66);
          st.broodGen = Number(BigInt('0x' + br.slice(2 + 64 * 2, 2 + 64 * 3).slice(-8) || '0'));
          if (BigInt(seed) !== 0n) st.seed = seed; else st.seed = null;
          st.broodGen = Number(word(br, 2) & 0xffffffffn);
        } else { st.seed = null; }
      }
      render();
    } catch (err) {
      setMsg('读取失败：' + (err && err.message ? err.message : err), true);
    }
  }

  var PAY = { 0: [3, -8], 1: [1, 2], 2: [-2, 4] };
  function scoreOf(table, hist) {
    var sc = 0;
    for (var s = 0; s < 8; s++) {
      var a = (table >>> (2 * s)) & 3; if (a > 2) a = 2;
      var ok = Number((hist >> BigInt(8 * (2 * s))) & 0xffn);
      var bad = Number((hist >> BigInt(8 * (2 * s + 1))) & 0xffn);
      sc += PAY[a][0] * ok + PAY[a][1] * bad;
    }
    return sc;
  }

  function render() {
    var box = $('brAction');
    if (!afAccount) {
      box.innerHTML = '<button class="btn-soft gold" data-act="connect">连接钱包</button>';
      return;
    }
    if (st.gen === 0) {
      box.innerHTML = '<button class="btn-soft gold" data-act="mint">免费领一只（初始大脑）</button>' +
        '<p class="ar-note">领到后，脑子只能通过开窝繁衍来进化。</p>';
      return;
    }
    if (!st.hatchBlock) {
      box.innerHTML = '<a class="btn-soft gold" href="arena.html">今天还没报名，先去报名 →</a>';
      return;
    }
    if (!st.seed) {
      if (st.block < st.hatchBlock) {
        box.innerHTML = '<p class="ar-note">窝还没开：报名后约 1 小时（' + st.hatchBlock + ' 块）才能开窝。</p>';
        return;
      }
      box.innerHTML = '<button class="btn-soft gold" data-act="open">开窝（生成 3 只候选）</button>';
      return;
    }

    // candidates
    var parent = { table: st.table >>> 0, traits: traitsToList(st.traits) };
    var list = window.Brood ? Brood.brood(st.seed, afAccount, st.day, parent, st.rate, st.count) : [];
    st.candidates = list;
    if (!list.length) { box.innerHTML = '<p class="ar-note">算法未加载</p>'; return; }

    if (!st.sealed && !afChain.isTest) {
      box.innerHTML = '<p class="ar-note">窝已经开好，候选已经定了。等今天封卷（06:00 北京时间）后，这里会显示每只在今天这卷上的得分，再挑。</p>' +
        '<button class="btn-soft" data-act="open">刷新</button>';
      return;
    }

    var scored = st.sealed ? list.map(function (f) { return scoreOf(f.table >>> 0, st.hist); }) : null;
    var best = scored ? Math.max.apply(null, scored) : -1;
    var myScore = st.sealed ? scoreOf(st.table >>> 0, st.hist) : null;
    box.innerHTML = '<p class="ar-note">' + (st.sealed
      ? '今天这张卷：你现在的大脑 <b>' + myScore + '</b> 分。挑一只明天上场：'
      : '测试网：今天还没封卷，先不看分数直接选一只（主网封卷后才可选）。') + '</p>' +
      '<div class="cand-grid">' + list.map(function (f, k) {
      var name = Brood.flyName(f, 'zh');
      var hex = '0x' + (f.table >>> 0).toString(16).toUpperCase().padStart(8, '0');
      var win = scored && scored[k] === best ? ' style="border-color:#4BFF9A;box-shadow:0 0 0 1px #4BFF9A inset"' : '';
      return '<div class="cand"' + win + '>' +
        '<div class="cand-k">候选 ' + (k + 1) + ' · ' + f.strain + (scored && scored[k] === best ? ' · 今天最高' : '') + '</div>' +
        '<div class="cand-n">' + name + '</div>' +
        '<div class="cand-b">' + hex + '</div>' +
        '<div class="cand-s">' + (scored ? '今天 <b>' + scored[k] + '</b> 分' : '未封卷') + ' · 安全 ' + f.safety + ' · 效用 ' + f.utility + '</div>' +
        '<button class="btn-soft" data-act="pick" data-k="' + k + '">选这只</button>' +
        '</div>';
    }).join('') + '</div>' +
      '<p class="ar-note">选完就写进链上，成为第 ' + (st.gen + 1) + ' 代；今天只能选一次。</p>';
  }

  async function tx(data, label) {
    setMsg('等待钱包确认…');
    var t = { from: afAccount, to: data.to, value: '0x0', data: data.data };
    t.gas = '0x7a120';
    var hash = await window.ethereum.request({ method: 'eth_sendTransaction', params: [t] });
    setMsg(label + ' 已发出，等待上链…');
    var rc = await afPollReceipt(hash);
    if (rc.status !== '0x1') throw new Error(label + ' 被回滚');
    setMsg(label + ' 成功');
    return rc;
  }

  async function act(a, k) {
    if (!window.ethereum) { setMsg('没有检测到钱包', true); return; }
    if (!afAccount) { await connectWallet(); if (!afAccount) return; await load(); return; }
    try {
      var cid = parseInt(await window.ethereum.request({ method: 'eth_chainId' }), 16);
      if (cid !== afChain.chainId) {
        try {
          await window.ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0x' + afChain.chainId.toString(16) }] });
        } catch (e1) { setMsg('请先切到 BSC 主网', true); }
        return;
      }

      if (a === 'mint') {
        var has = afUint(await afCall(afChain.agentId, '0x70a08231' + afHexAddr(afAccount)));
        if (has === 0n) {
          if (afChain.isTest) {
            setMsg('测试网：先领一个测试 .ai …');
            await tx({ to: afChain.agentId, data: '0x6a627842' + afHexAddr(afAccount) }, '领测试 .ai');
            setMsg('测试 .ai 已领取，再点一次「免费领一只」');
            return;
          }
          setMsg('需要 .ai Agent ID 才能免费领', true); return;
        }
        var net = window.computeNetlistHash ? computeNetlistHash(START_TABLE, 1, []) : '0x' + '00'.repeat(32);
        var d = SEL.commitGeneration + net.slice(2) + pad(START_TABLE) + pad(100) + pad(100) + pad(0) + pad(0);
        await tx({ to: afChain.bloodline, data: d }, '领取');
      } else if (a === 'open') {
        await tx({ to: afChain.arena, data: SEL.openBrood + pad(st.day) + afHexAddr(afAccount) }, '开窝');
      } else if (a === 'pick') {
        var f = st.candidates[Number(k)];
        if (!f) return;
        await tx({
          to: afChain.bloodline,
          data: SEL.commitFromBrood + pad(st.day) + pad(Number(k)) + pad(f.safety) + pad(f.utility)
        }, '选定第 ' + (Number(k) + 1) + ' 只');
      }
      await load();
    } catch (e) {
      setMsg((a === 'pick' ? '选子' : '操作') + '失败：' + (e && e.message ? e.message : e), true);
    }
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    act(el.getAttribute('data-act'), el.getAttribute('data-k'));
  });

  setTimeout(function () {
    if (afAccount) load();
    else { $('brDay') && ($('brDay').textContent = '—'); setMsg('先连接钱包'); render(); }
  }, 0);
  setInterval(function () { if (afAccount) load(); }, 30000);
})();
