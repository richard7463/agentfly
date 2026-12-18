/* AgentFly · 链上报名面板：真实 BSC 主网擂台（arena 合约） */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  if (!$('ceBtn')) return;

  var A = '';
  var last = { day: 0, entrants: 0, pool: 0n, price: 0n };
  var st = { gen: -1 };

  function pad(n) { return BigInt(n).toString(16).padStart(64, '0'); }
  function setStatus(s, bad) {
    var el = $('ceStatus');
    if (!el) return;
    el.textContent = s || '';
    el.style.color = bad ? '#ff6b6b' : '';
  }
  function fmtBnb(v) { return (Number(v) / 1e18).toFixed(6); }
  function fmtLocal(ts) {
    var d = new Date(ts * 1000);
    var mm = String(d.getMonth() + 1), dd = String(d.getDate());
    var hh = String(d.getHours()).padStart(2, '0'), mi = String(d.getMinutes()).padStart(2, '0');
    return mm + '/' + dd + ' ' + hh + ':' + mi;
  }

  /* entries(day, who) -> packed Entry: [truthTable|enteredAt..] [..enteredAt|flags|hatchBlock|gen] */
  function enteredAtOf(hex) {
    if (!hex || hex === '0x') return 0;
    var h = hex.slice(2);
    var w0 = BigInt('0x' + (h.slice(0, 64) || '0'));
    var w1 = BigInt('0x' + (h.slice(64, 128) || '0'));
    return Number(((w0 >> 32n) & 0xffffffffn) | ((w1 & 0xffn) << 32n));
  }

  async function refresh() {
    A = (window.afChain && afChain.arena) || '';
    if (!A) { setStatus('arena 未配置', true); return; }
    try {
      var day = Number(afUint(await afCall(A, AF_ABI.arenaDay)));
      var g = (await afCall(A, AF_ABI.arenaGetDay + pad(day))) || '0x';
      var h = g.slice(2);
      var entrants = h.length >= 256 ? parseInt(h.slice(192, 256) || '0', 16) : 0;
      var pool = afUint(await afCall(A, AF_ABI.freePool));
      var price = afUint(await afCall(A, AF_ABI.arenaEnterPrice));
      last = { day: day, entrants: entrants, pool: pool, price: price };

      if ($('ceDay')) $('ceDay').textContent = '#' + day;
      if ($('ceEntrants')) $('ceEntrants').textContent = entrants + ' 只';
      if ($('cePool')) $('cePool').textContent = fmtBnb(pool) + ' BNB';
      if ($('ceDeadline')) $('ceDeadline').textContent = fmtLocal((day + 1) * 86400 - 7200);

      if (afChain && afChain.label && $('poolChainLabel')) $('poolChainLabel').textContent = '🏆 今日奖池（' + afChain.label + ' · 合约实时读取）';
      if (afChain && afChain.label && $('ceHead')) $('ceHead').textContent = '链上报名 · ' + afChain.label;

      if (afAccount) {
        var gcount = afUint(await afCall(afChain.bloodline, AF_ABI.getGenerationCount + afHexAddr(afAccount)));
        st.gen = Number(gcount);
        if ($('ceBtn')) $('ceBtn').textContent = st.gen > 0 ? '报名今天的擂台' : '免费领一只果蝇';
        var e = await afCall(A, AF_ABI.arenaEntries + pad(day) + afHexAddr(afAccount));
        var at = enteredAtOf(e);
        if ($('ceMine')) $('ceMine').textContent = at ? '已报名' : '未报名';
      } else if ($('ceMine')) {
        $('ceMine').textContent = '—';
      }
    } catch (err) {
      setStatus('读取失败：' + (err && err.message ? err.message : err), true);
    }
  }

  function withTimeout(p, ms) {
    return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('钱包 90 秒没有响应')); }, ms || 90000); })]);
  }

  async function ensureChain() {
    try {
      var cid = parseInt(await window.ethereum.request({ method: 'eth_chainId' }), 16);
      if (cid === afChain.chainId) return true;
      setStatus('正在切换到 ' + afChain.label + ' …');
      var hexId = '0x' + afChain.chainId.toString(16);
      try {
        await window.ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: hexId }] });
      } catch (e1) {
        if (e1 && e1.code === 4001) { setStatus('你取消了切换网络'); return false; }
        try {
          await window.ethereum.request({ method: 'wallet_addEthereumChain', params: [{
            chainId: hexId,
            chainName: afChain.label,
            nativeCurrency: { name: afChain.chainId === 97 ? 'tBNB' : 'BNB', symbol: afChain.chainId === 97 ? 'tBNB' : 'BNB', decimals: 18 },
            rpcUrls: [afChain.rpc],
            blockExplorerUrls: [afChain.chainId === 97 ? 'https://testnet.bscscan.com' : 'https://bscscan.com']
          }] });
        } catch (e2) { setStatus('请手动把钱包切到 ' + afChain.label, true); return false; }
      }
      await new Promise(function (r) { setTimeout(r, 500); });
      cid = parseInt(await window.ethereum.request({ method: 'eth_chainId' }), 16);
      if (cid !== afChain.chainId) { setStatus('还不在 ' + afChain.label + '，请手动切换', true); return false; }
      return true;
    } catch (e) { setStatus('网络检查失败：' + (e && e.message ? e.message : e), true); return false; }
  }

  async function enter() {
    if (!window.ethereum) { setStatus('没有检测到钱包', true); return; }
    if (!afAccount) {
      await connectWallet();
      if (!afAccount) { setStatus('未连接钱包', true); return; }
      await refresh();                       // update the button label right away
    }
    try {
      if (!(await ensureChain())) return;
      var cnt = afUint(await afCall(afChain.agentId, AF_ABI.agentIdBalanceOf + afHexAddr(afAccount)));
      if (cnt === 0n) {
        if (afChain.isTest) {
          setStatus('测试网：先领一个测试 .ai …');
          var t2 = { from: afAccount, to: afChain.agentId, value: '0x0', data: '0x6a627842' + afHexAddr(afAccount) };
          t2.gas = '0x7a120';
          var h2 = await withTimeout(window.ethereum.request({ method: 'eth_sendTransaction', params: [t2] }));
          await afPollReceipt(h2);
          setStatus('测试 .ai 已领取，再点一次「报名」即可');
          return;
        }
        setStatus('需要 .ai Agent ID 才能报名', true); return;
      }
      var bal = afUint(await afCall(afChain.bloodline, AF_ABI.getGenerationCount + afHexAddr(afAccount)));
      if (bal === 0n) {
        var bnb = afUint(await afRpc('eth_getBalance', [afAccount, 'latest']));
        if (bnb < 500000000000000n) {
          setStatus('这个钱包没有测试 BNB（不够付 gas）。地址：' + afAccount + ' — 发我，我转 0.01 tBNB 给你', true);
          return;
        }
        setStatus('这个地址还没有果蝇，先免费领一只…');
        var net = window.computeNetlistHash ? computeNetlistHash(0xAAAA0000, 1, []) : '0x' + '00'.repeat(32);
        var md = AF_ABI.commitGeneration + net.slice(2) + pad(0xAAAA0000) + pad(0) + pad(0) + pad(0) + pad(0);
        var mt = { from: afAccount, to: afChain.bloodline, value: '0x0', data: md };
        mt.gas = '0x7a120';
        var mh = await withTimeout(window.ethereum.request({ method: 'eth_sendTransaction', params: [mt] }));
        await afPollReceipt(mh);
        setStatus('果蝇领到了，再点一次「报名今天的擂台」');
        await refresh();
        return;
      }

      // 今天刚铸的果蝇还没羽化：先用食物催熟（30），再以 warmUp=true 报名
      var day = Number(afUint(await afCall(A, AF_ABI.arenaDay)));
      var dawn = day * 86400 - 7200;                        // 今天黎明（UTC）
      var br = await afCall(afChain.bloodline, '0xf611dfdd' + afHexAddr(afAccount));
      var born = br && br !== '0x' ? Number(BigInt('0x' + br.slice(2 + 64 * 6, 2 + 64 * 7))) : 0;
      var warm = born > dawn;
      var fed = afUint(await afCall(A, '0x9b44f62f' + afHexAddr(afAccount)));   // hasFed
      if (warm) {
        var food = afUint(await afCall(A, AF_ABI.food + afHexAddr(afAccount)));
        if (food < 30n) {
          var fprice = afUint(await afCall(A, AF_ABI.foodPrice));
          setStatus('果蝇还没羽化，先买一次食物催熟（' + (Number(fprice) / 1e18).toFixed(4) + ' BNB）…');
          var ft = { from: afAccount, to: A, value: '0x' + BigInt(fprice).toString(16), data: AF_ABI.buyFood, gas: '0x7a120' };
          var fh = await withTimeout(window.ethereum.request({ method: 'eth_sendTransaction', params: [ft] }));
          var fr = await afPollReceipt(fh);
          if (fr.status !== '0x1') throw new Error('买食物失败');
        }
      }

      var efee = afUint(await afCall(A, '0xc52ff530'));   // ENTER_FEE (default 0)
      var value = '0x' + BigInt(efee).toString(16);
      setStatus(warm ? '等待钱包确认（催熟报名）…' : '等待钱包确认…');
      var tx = { from: afAccount, to: A, value: value, data: AF_ABI.arenaEnter + pad(warm ? 1 : 0), gas: '0x7a120' };
      var hash = await withTimeout(window.ethereum.request({ method: 'eth_sendTransaction', params: [tx] }));
      setStatus('已发出，等待上链…');
      var rc = await afPollReceipt(hash);
      if (rc.status !== '0x1') throw new Error('交易被回滚（可能今天已经报过名）');
      setStatus(warm ? '催熟报名成功，今天就能参赛' : '报名成功，06:00（UTC+8）封卷');
      await refresh();
    } catch (e) {
      setStatus('报名失败：' + (e && e.message ? e.message : e), true);
    }
  }

  $('ceBtn').addEventListener('click', async function () {
    var b = $('ceBtn');
    if (b && b.disabled) return;
    if (b) { b.disabled = true; b.style.opacity = '0.6'; }
    try { await enter(); } finally { if (b) { b.disabled = false; b.style.opacity = ''; } }
  });

  setTimeout(refresh, 0);   // afChain 在后面的内联脚本里才切到主网
  setInterval(refresh, 30000);
})();
