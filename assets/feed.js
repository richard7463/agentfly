/* AgentFly · 大厅按钮：喂食 feed() 与 报名 enter()（独立动作） */
(function () {
  function pad(n) { return BigInt(n).toString(16).padStart(64, '0'); }
  function note(s) {
    var c = document.getElementById('claimChain'); if (c) c.textContent = s;
    var h = document.getElementById('lbHint'); if (h) h.textContent = s;
    var t = document.getElementById('afToast');
    if (!t) { t = document.createElement('div'); t.id = 'afToast'; t.style.cssText = 'position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:99999;max-width:90%;padding:12px 18px;border-radius:12px;background:#0b1210;border:1px solid #4BFF9A;color:#e6f5ec;font-size:14px;box-shadow:0 8px 30px rgba(0,0,0,.5)'; document.body.appendChild(t); }
    t.textContent = s; t.style.display = 'block';
  }
  function A() { return afChain.arena; }
  function send(tx) { return window.ethereum.request({ method: 'eth_sendTransaction', params: [tx] }); }

  async function ensureConn() {
    if (!window.ethereum) { note('没有检测到钱包'); return false; }
    if (!afAccount) { await connectWallet(); if (!afAccount) { note('未连接钱包'); return false; } }
    return true;
  }
  async function ensureChain() {
    var hexId = '0x' + afChain.chainId.toString(16);
    if (parseInt(await window.ethereum.request({ method: 'eth_chainId' }), 16) !== afChain.chainId) {
      note('正在切换网络…');
      try { await window.ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: hexId }] }); }
      catch (e) { if (e && e.code === 4001) note('你取消了切换'); }
      return false;
    }
    return true;
  }
  async function gen() { return Number(afUint(await afCall(afChain.bloodline, '0x565933e8' + afHexAddr(afAccount)))); }
  async function ensureFly() {
    if (await gen() === 0) { note('先领一只果蝇…'); if (typeof afClaimGenesis === 'function') await afClaimGenesis(); return false; }
    return true;
  }

  /* 喂食 feed()：首次免费，之后付 ENTER_PRICE（全进奖池） */
  window.afFeedFly = async function () {
    try {
      if (!(await ensureConn())) return;
      if (!(await ensureChain())) return;
      if (!(await ensureFly())) return;
      var fed = afUint(await afCall(A(), '0x9b44f62f' + afHexAddr(afAccount)));
      var price = fed > 0n ? afUint(await afCall(A(), '0x390ed6a6')) : 0n;
      note('等待钱包确认（喂食）…');
      var hash = await send({ from: afAccount, to: A(), value: '0x' + BigInt(price).toString(16), data: '0x37a7b7d8', gas: '0x7a120' });
      note('已发出，等待上链…');
      var rc = await afPollReceipt(hash);
      if (rc.status !== '0x1') throw new Error('回滚');
      note('喂食成功 · 已续命，约 1 小时后开窝');
      if (typeof window.__afLoadChain === 'function') window.__afLoadChain(afAccount);
    } catch (e) { note('喂食失败：' + (e && e.message ? e.message : e)); }
  };

  /* 报名 enter()：ENTER_FEE（默认 0），需要已羽化的大脑或花 30 食物催熟 */
  window.afGoArena = async function () {
    try {
      if (!(await ensureConn())) return;
      if (!(await ensureChain())) return;
      if (!(await ensureFly())) return;
      var day = Number(afUint(await afCall(A(), '0x5c9302c9')));
      var dawn = day * 86400 - 7200;
      var br = await afCall(afChain.bloodline, '0xf611dfdd' + afHexAddr(afAccount));
      var born = br && br !== '0x' ? Number(BigInt('0x' + br.slice(2 + 64 * 6, 2 + 64 * 7))) : 0;
      var warm = born > dawn;
      var efee = afUint(await afCall(A(), '0xc52ff530'));
      if (warm) {
        var food = afUint(await afCall(A(), '0xde13725a' + afHexAddr(afAccount)));
        if (food < 30n) {
          var fp = afUint(await afCall(A(), '0xa849114a'));
          note('果蝇还没羽化，先买食物催熟（' + (Number(fp) / 1e18).toFixed(4) + ' BNB）…');
          var fh = await send({ from: afAccount, to: A(), value: '0x' + BigInt(fp).toString(16), data: '0xf3fd47a0', gas: '0x7a120' });
          await afPollReceipt(fh);
        }
      }
      note('等待钱包确认（报名）…');
      var hash = await send({ from: afAccount, to: A(), value: '0x' + BigInt(efee).toString(16), data: '0xf3979591' + pad(warm ? 1 : 0), gas: '0x7a120' });
      note('已发出，等待上链…');
      var rc = await afPollReceipt(hash);
      if (rc.status !== '0x1') throw new Error('回滚');
      note('报名成功 · 明早 6 点封卷看排名');
      if (typeof window.__afLoadChain === 'function') window.__afLoadChain(afAccount);
    } catch (e) { note('报名失败：' + (e && e.message ? e.message : e)); }
  };
})();
