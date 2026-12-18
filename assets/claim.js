/* AgentFly · 领养面板：复用 web3.js 的同一套连接/上链逻辑（与擂台页一致） */
(function () {
  var pad = function (n) { return BigInt(n).toString(16).padStart(64, '0'); };
  var START = 0xAAAA0000;
  var MINT_PRICE = 7500000000000000n; // 0.0075 BNB
  var C = {
    gen: '0x565933e8',          // getGenerationCount(address)
    aiBalance: '0x70a08231',    // balanceOf(address) on the .ai registry
    commit: '0xe7043e02'        // commitGeneration(...)
  };

  function $ (id) { return document.getElementById(id); }
  function set(id, s) { var e = $(id); if (e) e.textContent = s; if (id === 'claimChain') { var h = document.getElementById('lbHint'); if (h) h.textContent = s; } }
  function netlist() {
    return (typeof computeNetlistHash === 'function')
      ? computeNetlistHash(START, 1, [])
      : '0x' + '00'.repeat(32);
  }

  /* 面板刷新：把两个「—」填成真实状态 */
  window.afClaimRefresh = async function () {
    if (!afChain) afChain = AF_CHAINS.mainnet;
    var info = $('claimInfo');
    var chain = $('claimChain');
    var btn = $('claimBtn');
    if (!window.ethereum || !afAccount) {
      if (info) info.textContent = '还没连接钱包';
      if (chain) chain.textContent = '先点「连接钱包」';
      return;
    }
    try {
      var hasAi = afUint(await afCall(afChain.agentId, C.aiBalance + afHexAddr(afAccount)));
      var gen = Number(afUint(await afCall(afChain.bloodline, C.gen + afHexAddr(afAccount))));
      if (gen > 0) {
        if (info) info.textContent = '你已经有果蝇了（第 ' + gen + ' 代）';
        if (btn) btn.textContent = '你已经有果蝇了';
      } else {
        if (info) info.textContent = hasAi > 0n ? '可免费领一只（终身一次）' : '没有 .ai：付 0.0075 BNB 可直接领';
        if (btn) btn.textContent = hasAi > 0n ? '免费领养' : '花 0.0075 BNB 领养';
      }
      if (chain) chain.textContent = '已连接 ' + afAccount.slice(0, 6) + '…' + afAccount.slice(-4) + ' · ' + afChain.label;
      if (typeof window.afSyncHomeCta === 'function') window.afSyncHomeCta();
    } catch (e) {
      if (chain) chain.textContent = '读取失败：' + (e && e.message ? e.message : e);
    }
  };

  /* 切链包装（缺失的 afSwitchChainWrapper） */
  window.afSwitchChainWrapper = async function () {
    if (!window.ethereum) { set('claimChain', '没有检测到钱包'); return; }
    try {
      var hexId = '0x' + afChain.chainId.toString(16);
      try {
        await window.ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: hexId }] });
      } catch (e1) {
        if (e1 && e1.code === 4001) { set('claimChain', '你取消了切换'); return; }
        await window.ethereum.request({ method: 'wallet_addEthereumChain', params: [{
          chainId: hexId, chainName: 'BNB Smart Chain',
          nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
          rpcUrls: [afChain.rpc], blockExplorerUrls: ['https://bscscan.com']
        }] });
      }
      afClaimRefresh();
    } catch (e) { set('claimChain', '切换失败：' + (e && e.message ? e.message : e)); }
  };

  /* 领养（缺失的 afClaimGenesis） */
  window.afClaimGenesis = async function () {
    var btn = $('claimBtn');
    if (btn) { btn.disabled = true; btn.style.opacity = '0.6'; }
    try {
      if (!window.ethereum) { set('claimChain', '没有检测到钱包'); return; }
      if (!afAccount) { await connectWallet(); if (!afAccount) { set('claimChain', '未连接钱包'); return; } }
      var hexId = '0x' + afChain.chainId.toString(16);
      var cid = await window.ethereum.request({ method: 'eth_chainId' });
      if (parseInt(cid, 16) !== afChain.chainId) { await window.afSwitchChainWrapper(); return; }
      var hasAi = afUint(await afCall(afChain.agentId, C.aiBalance + afHexAddr(afAccount)));
      var gen = Number(afUint(await afCall(afChain.bloodline, C.gen + afHexAddr(afAccount))));
      if (gen > 0) { set('claimChain', '你已经领过一只了'); await afClaimRefresh(); return; }
      var value = hasAi > 0n ? '0x0' : '0x' + MINT_PRICE.toString(16);
      var data = C.commit + netlist().slice(2) + pad(START) + pad(0) + pad(0) + pad(0) + pad(0);
      set('claimChain', '等待钱包确认…');
      var tx = { from: afAccount, to: afChain.bloodline, value: value, data: data, gas: '0x7a120' };
      var hash = await window.ethereum.request({ method: 'eth_sendTransaction', params: [tx] });
      set('claimChain', '已发出，等待上链…');
      var rc = await afPollReceipt(hash);
      if (rc.status !== '0x1') throw new Error('交易被回滚');
      set('claimChain', '领养成功！');
      await afClaimRefresh();
      if (typeof window.afSyncHomeCta === 'function') window.afSyncHomeCta();
    } catch (e) {
      set('claimChain', '领养失败：' + (e && e.message ? e.message : e));
    } finally {
      if (btn) { btn.disabled = false; btn.style.opacity = ''; }
    }
  };

  /* 首页 CTA 同步 */
  window.afSyncHomeCta = async function () {
    if (!afAccount) return;
    try {
      var gen = Number(afUint(await afCall(afChain.bloodline, C.gen + afHexAddr(afAccount))));
      var cta = $('claimCta');
      if (cta && gen > 0) cta.innerHTML = '🪰 我的果蝇 · 第 ' + gen + ' 代';
    } catch (e) {}
  };

  if (typeof window.afClaimRefresh === 'function' && $('mClaim')) afClaimRefresh();

  /* 右上角钱包按钮 */
  window.afNavWallet = async function () {
    var b = document.getElementById('navWalletBtn');
    if (!afAccount) { try { await connectWallet(); } catch (e) {} }
    if (!afAccount) return;
    if (b) b.textContent = '已连接 ' + afAccount.slice(0, 6) + '…' + afAccount.slice(-4);
  };
  window.afNavWalletSync = function () {
    var b = document.getElementById('navWalletBtn');
    if (b && afAccount) b.textContent = '已连接 ' + afAccount.slice(0, 6) + '…' + afAccount.slice(-4);
  };
  if (typeof window.afNavWalletSync === 'function') window.afNavWalletSync();

  /* 大厅「喂食」= 报名擂台：复用擂台页已验证的 enter 逻辑 */
  window.afFeedFly = async function () {
    var pad2 = function (n) { return BigInt(n).toString(16).padStart(64, '0'); };
    try {
      if (!window.ethereum) { set('claimChain', '没有检测到钱包'); return; }
      if (!afAccount) { await connectWallet(); if (!afAccount) return; }
      var hexId = '0x' + afChain.chainId.toString(16);
      if (parseInt(await window.ethereum.request({ method: 'eth_chainId' }), 16) !== afChain.chainId) { await window.afSwitchChainWrapper(); return; }
      var A = afChain.arena;
      var gen = Number(afUint(await afCall(afChain.bloodline, C.gen + afHexAddr(afAccount))));
      if (gen === 0) { set('claimChain', '先领一只果蝇'); await window.afClaimGenesis(); return; }
      var day = Number(afUint(await afCall(A, '0x5c9302c9')));
      var dawn = day * 86400 - 7200;
      var br = await afCall(afChain.bloodline, '0xf611dfdd' + afHexAddr(afAccount));
      var born = br && br !== '0x' ? Number(BigInt('0x' + br.slice(2 + 64 * 5, 2 + 64 * 6))) : 0;
      var warm = born > dawn;
      var fed = afUint(await afCall(A, '0x9b44f62f' + afHexAddr(afAccount)));
      if (warm) {
        var food = afUint(await afCall(A, '0xde13725a' + afHexAddr(afAccount)));
        if (food < 30n) {
          var fp = afUint(await afCall(A, '0xa849114a'));
          set('claimChain', '果蝇还没羽化，先买食物催熟…');
          var ft = { from: afAccount, to: A, value: '0x' + BigInt(fp).toString(16), data: '0xf3fd47a0', gas: '0x7a120' };
          var fh = await window.ethereum.request({ method: 'eth_sendTransaction', params: [ft] });
          await afPollReceipt(fh);
        }
      }
      var value = '0x0';
      if (fed > 0n) { var ep = afUint(await afCall(A, '0x390ed6a6')); value = '0x' + BigInt(ep).toString(16); }
      set('claimChain', '等待钱包确认…');
      var tx = { from: afAccount, to: A, value: value, data: '0xf3979591' + pad2(warm ? 1 : 0), gas: '0x7a120' };
      var hash = await window.ethereum.request({ method: 'eth_sendTransaction', params: [tx] });
      set('claimChain', '已发出，等待上链…');
      var rc = await afPollReceipt(hash);
      if (rc.status !== '0x1') throw new Error('回滚');
      set('claimChain', '喂食成功 · 已报名今天的擂台');
      if (typeof window.__afLoadChain === 'function') window.__afLoadChain(afAccount);
    } catch (e) { set('claimChain', '喂食失败：' + (e && e.message ? e.message : e)); }
  };
})();

/* AgentFly · TapeCode-Test1 快照免费领（前 200，先到先得） */
(function () {
  var SNAP_API = 'https://agentfly.xyz/api/snapshot';
  function $ (id) { return document.getElementById(id); }
  function snapSet(s) { var e = $('snapStatus'); if (e) e.textContent = s; }
  function snapMsg(addr) { return 'AgentFly snapshot claim\naddress: ' + String(addr).toLowerCase(); }
  function utf8Hex (s) {
    var bytes = (typeof TextEncoder !== 'undefined') ? new TextEncoder().encode(s) : null;
    if (!bytes) {
      var out = '';
      for (var i = 0; i < s.length; i++) {
        var c = s.charCodeAt(i);
        if (c < 0x80) out += ('0' + c.toString(16)).slice(-2);
        else if (c < 0x800) out += ('0' + (0xc0 | (c >> 6)).toString(16)).slice(-2) + ('0' + (0x80 | (c & 63)).toString(16)).slice(-2);
        else out += ('0' + (0xe0 | (c >> 12)).toString(16)).slice(-2) + ('0' + (0x80 | ((c >> 6) & 63)).toString(16)).slice(-2) + ('0' + (0x80 | (c & 63)).toString(16)).slice(-2);
      }
      return '0x' + out;
    }
    return '0x' + Array.prototype.map.call(bytes, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }

  window.afSnapshotRefresh = async function () {
    try {
      var r = await fetch(SNAP_API + '/status', { cache: 'no-store' });
      var j = await r.json();
      if (!j || !j.ok) return;
      var base = '前 200 名 · 已领 ' + j.claimed + ' / 200 · 剩 ' + j.remaining;
      if (!afAccount) { snapSet(base + ' · 先连接钱包'); return; }
      var c = await fetch(SNAP_API + '/check?address=' + encodeURIComponent(afAccount), { cache: 'no-store' }).then(function (x) { return x.json(); }).catch(function () { return null; });
      if (c && c.alreadyHasFly) { snapSet('这个地址已经有果蝇了'); return; }
      if (c && !c.inList) { snapSet(base + ' · 这个地址不在快照名单里'); return; }
      snapSet(base + ' · 你在名单里，可以领');
    } catch (e) {}
  };

  window.afSnapshotClaim = async function () {
    var btn = $('snapBtn');
    if (btn) { btn.disabled = true; btn.style.opacity = '0.6'; }
    try {
      if (!window.ethereum) { snapSet('没有检测到钱包'); return; }
      if (!afAccount) { await connectWallet(); if (!afAccount) { snapSet('未连接钱包'); return; } }
      var hexId = '0x' + afChain.chainId.toString(16);
      if (parseInt(await window.ethereum.request({ method: 'eth_chainId' }), 16) !== afChain.chainId) {
        await window.afSwitchChainWrapper();
        snapSet('切到 BSC 主网后再点一次');
        return;
      }
      var addr = String(afAccount).toLowerCase();
      snapSet('检查快照资格…');
      var c = await fetch(SNAP_API + '/check?address=' + encodeURIComponent(addr), { cache: 'no-store' }).then(function (x) { return x.json(); });
      if (!c || !c.inList) { snapSet('这个地址不在 TapeCode-Test1 快照名单里'); return; }
      if (c.alreadyHasFly) { snapSet('这个地址已经有果蝇了'); return; }
      if (c.remaining <= 0) { snapSet('200 个名额已经领完'); return; }

      snapSet('请在钱包里签名（免费，不发交易）…');
      var sig = await window.ethereum.request({ method: 'personal_sign', params: [utf8Hex(snapMsg(addr)), afAccount] });
      snapSet('正在为你上链领取…');
      var r = await fetch(SNAP_API + '/claim', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ address: addr, signature: sig })
      });
      var j = await r.json().catch(function () { return {}; });
      if (r.ok && j.ok) {
        snapSet('领取成功！Token #' + j.tokenId + ' · 剩余 ' + j.remaining + ' 个名额');
        if (typeof window.__afLoadChain === 'function') window.__afLoadChain(afAccount);
        if (typeof window.afClaimRefresh === 'function') window.afClaimRefresh();
      } else {
        var map = {
          not_in_snapshot: '这个地址不在快照名单里',
          already_claimed: '这个地址已经领过了',
          already_has_fly: '这个地址已经有果蝇了',
          sold_out: '200 个名额已经领完',
          bad_signature: '签名校验失败，请重试',
          in_progress: '正在处理，请稍等几秒'
        };
        snapSet(map[j.error] || ('领取失败：' + (j.error || r.status)));
      }
    } catch (e) {
      snapSet('领取失败：' + (e && e.message ? e.message : e));
    } finally {
      if (btn) { btn.disabled = false; btn.style.opacity = ''; }
    }
  };

  setTimeout(function () { if (typeof window.afSnapshotRefresh === 'function') window.afSnapshotRefresh(); }, 800);
})();
