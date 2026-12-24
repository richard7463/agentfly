/* AgentFly · AGENTFLY-20 brain inscriptions on BNB Chain — three lanes like STAVE-20 */
(function () {
  'use strict';

  var CFG = {
    chainId: 56,
    rpc: ['https://bsc-rpc.publicnode.com', 'https://bsc-dataseed.binance.org'],
    bloodline: '0x3ffbB26b18fBbabFDDf6028604855B397687C573',
    brains: '0xa403e35AbEadf2342D3d73dcD56075F183409fad',
    deployBlock: 141179358,
    selPreviewFor: '0x97effcae',
    selLineOf: '0x82a4c7ff',
    selGenCount: '0xebed60e3',
    selTotal: '0xfa7047b6',
    selFee: '0xddca3f43',
    topic: '0xedc08c403ddd7a2509278b1e4753da242ece1cede66c963058b275c98a8f5490'
  };

  var $ = function (id) { return document.getElementById(id); };
  var lang = function () { return typeof LANG !== 'undefined' ? LANG : 'en'; };
  var tr = function (zh, en) { return lang() === 'en' ? en : zh; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var short = function (a, n) { n = n || 4; return a ? a.slice(0, 2 + n) + '…' + a.slice(-4) : '—'; };
  var hexUint = function (v) { return BigInt(v).toString(16).padStart(64, '0'); };
  var hexAddr = function (a) { return a.toLowerCase().replace(/^0x/, '').padStart(64, '0'); };
  var rpcIdx = 0;

  function rpc(method, params) {
    var lastErr;
    var tryOne = function (i) {
      if (i >= CFG.rpc.length) return Promise.reject(lastErr || new Error('rpc failed'));
      var url = CFG.rpc[(rpcIdx + i) % CFG.rpc.length];
      return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: Date.now() % 1e9, method: method, params: params }) })
        .then(function (r) { return r.json(); }).then(function (j) {
          if (j && j.error) throw new Error(j.error.message || 'rpc error');
          rpcIdx = (rpcIdx + i) % CFG.rpc.length; return j.result;
        }).catch(function (e) { lastErr = e; return tryOne(i + 1); });
    };
    return tryOne(0);
  }
  function call(to, data) { return rpc('eth_call', [{ to: to, data: data }, 'latest']); }

  var FEE_WEI = 2200000000000000n;
  var OPEN_TS_MS = 1798124400 * 1000; // fallback: 2026-12-24 23:00 UTC+8 (15:00 UTC)
  var GATE_STATE = null;
  function gateOpen() { return Date.now() >= OPEN_TS_MS; }
  function fmtRemain(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function tickGate() {
    var el = $('openBanner'); if (!el) return;
    var rem = Math.ceil((OPEN_TS_MS - Date.now()) / 1000);
    var open = rem <= 0;
    if (open) {
      el.className = 'open-banner open';
      el.textContent = tr('🟢 AGENTFLY-20 已开放 · 三条通道现在都可以刻', '🟢 AGENTFLY-20 is OPEN · all three lanes are live now');
    } else {
      el.className = 'open-banner';
      el.textContent = tr('🔒 AGENTFLY-20 今晚 23:00（UTC+8 / 15:00 UTC）开放 · 倒计时 ' + fmtRemain(rem), '🔒 AGENTFLY-20 opens at 23:00 UTC+8 (15:00 UTC) tonight · opens in ' + fmtRemain(rem));
    }
    if (GATE_STATE !== open) {
      GATE_STATE = open;
      ['freeStartBtn', 'freeCheckBtn', 'paidPayBtn', 'agentRedeemBtn'].forEach(function (id) {
        var b = $(id); if (b) b.disabled = !open;
      });
    }
  }
  function loadOpenInfo() {
    return fetch('/api/stats').then(function (r) { return r.json(); }).then(function (d) {
      if (d && typeof d.opens_in_sec === 'number') OPEN_TS_MS = Date.now() + d.opens_in_sec * 1000;
    }).catch(function () {}).then(function () { tickGate(); });
  }
  function feeBnb() { return (Number(FEE_WEI) / 1e18).toFixed(4).replace(/0+$/, '').replace(/\.$/, ''); }
  function feeLabel() { return feeBnb() + ' BNB (≈ $1)'; }
  function loadFee() {
    return call(CFG.brains, CFG.selFee).then(function (r) { if (r) { var v = BigInt(r); if (v > 0n) FEE_WEI = v; } updatePaidTotal(); }).catch(function () {});
  }

  function hexUtf8(hex) {
    try {
      var bytes = new Uint8Array(hex.length / 2);
      for (var i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
      return new TextDecoder().decode(bytes);
    } catch (e) { return ''; }
  }
  function utf8Hex(str) {
    var bytes = new TextEncoder().encode(str), out = '';
    for (var i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0');
    return out;
  }
  function decodeAbiString(hex) {
    var d = (hex || '').replace(/^0x/, '');
    if (d.length < 128) return '';
    var off = Number(BigInt('0x' + d.slice(0, 64))) * 2;
    if (d.length < off + 64) return '';
    var len = Number(BigInt('0x' + d.slice(off, off + 64)));
    return hexUtf8(d.slice(off + 64, off + 64 + len * 2));
  }

  var VIEM = null;
  function loadViem() { if (VIEM) return Promise.resolve(VIEM); return import('https://esm.sh/viem@2.21.0').then(function (m) { VIEM = m; return m; }); }
  var ABI_PAID = [{ name: 'inscribePaid', type: 'function', stateMutability: 'payable', inputs: [{ name: 'lines', type: 'uint256[]' }, { name: 'gens', type: 'uint32[]' }, { name: 'payloads', type: 'bytes[]' }], outputs: [{ name: 'firstNumber', type: 'uint256' }] }];
  var ABI_FREE = [{ name: 'inscribeFree', type: 'function', stateMutability: 'nonpayable', inputs: [{ name: 'line', type: 'uint256' }, { name: 'gen', type: 'uint32' }, { name: 'lane', type: 'uint8' }, { name: 'deadline', type: 'uint256' }, { name: 'payload', type: 'bytes' }, { name: 'signature', type: 'bytes' }], outputs: [{ name: 'number', type: 'uint256' }] }];

  /* ---------------- events / ledger ---------------- */
  var EVENTS = [], eventsByBrain = {}, eventsLoading = false;

  function parseLog(l) {
    var d = l.data.slice(2);
    var word = function (i) { return d.slice(i * 64, (i + 1) * 64); };
    var off = Number(BigInt('0x' + word(7))) * 2;
    var len = Number(BigInt('0x' + d.slice(off, off + 64)));
    return {
      number: Number(BigInt(l.topics[1])), line: Number(BigInt(l.topics[2])), gen: Number(BigInt(l.topics[3])),
      lane: Number(BigInt('0x' + word(0))), keeper: '0x' + word(1).slice(24), inscriber: '0x' + word(2).slice(24),
      table: Number(BigInt('0x' + word(3))), inscriptionHash: '0x' + word(6),
      json: hexUtf8(d.slice(off + 64, off + 64 + len * 2)), tx: l.transactionHash, block: parseInt(l.blockNumber, 16)
    };
  }
  function cacheKey() { return 'af-ins-ledger-v3:' + CFG.brains; }
  function loadEvents(force) {
    var cache = null;
    if (!force) { try { cache = JSON.parse(localStorage.getItem(cacheKey()) || 'null'); } catch (e) { cache = null; } }
    var from = CFG.deployBlock, events = [];
    if (cache && cache.contract === CFG.brains && cache.lastBlock) { from = Math.max(CFG.deployBlock, cache.lastBlock + 1); events = cache.events || []; }
    eventsLoading = true;
    return rpc('eth_blockNumber', []).then(function (headHex) {
      var head = parseInt(headHex, 16), step = 4900, chain = Promise.resolve();
      for (var b = from; b <= head; b += step) {
        (function (fromB, toB) {
          chain = chain.then(function () {
            return rpc('eth_getLogs', [{ address: CFG.brains, fromBlock: '0x' + fromB.toString(16), toBlock: '0x' + toB.toString(16), topics: [CFG.topic] }]).then(function (logs) {
              for (var i = 0; i < logs.length; i++) events.push(parseLog(logs[i]));
            });
          });
        })(b, Math.min(head, b + step - 1));
      }
      return chain.then(function () {
        var seen = {};
        events = events.filter(function (e) { var k = e.tx + ':' + e.number; if (seen[k]) return false; seen[k] = true; return true; });
        events.sort(function (a, b) { return a.number - b.number; });
        try { localStorage.setItem(cacheKey(), JSON.stringify({ contract: CFG.brains, lastBlock: head, events: events })); } catch (e) {}
        return events;
      });
    }).then(function (ev) {
      EVENTS = ev; eventsByBrain = {};
      for (var i = 0; i < ev.length; i++) eventsByBrain[ev[i].line + ':' + ev[i].gen] = ev[i];
      eventsLoading = false; return ev;
    }, function (e) { eventsLoading = false; throw e; });
  }

  var LANE_NAMES = ['paid', 'free', 'agent'];
  function lanePill(lane) { var n = LANE_NAMES[lane] || 'paid'; return '<span class="ins-pill ' + n + '">' + n.toUpperCase() + '</span>'; }
  function bscTx(tx) { return 'https://bscscan.com/tx/' + tx; }
  function fmtTable(t) { return '0x' + (t >>> 0).toString(16).toUpperCase().padStart(8, '0'); }

  function renderGallery() {
    var box = $('insGrid'); if (!box) return;
    if (eventsLoading && !EVENTS.length) { box.className = 'ins-empty'; box.textContent = tr('读取链上日志中…', 'Reading on-chain logs…'); return; }
    if (!EVENTS.length) { box.className = 'ins-empty'; box.textContent = tr('还没有铭文 —— 用上面三条通道成为第一颗。', 'No inscriptions yet — pick a lane above and be the first.'); return; }
    box.className = 'ins-ledger';
    box.innerHTML = EVENTS.slice().reverse().map(function (e) {
      return '<div class="ins-row" id="ins-card-' + e.number + '">' +
        '<span class="n">#' + String(e.number).padStart(3, '0') + '</span>' + lanePill(e.lane) +
        '<span class="ln">line ' + e.line + ' · gen ' + e.gen + '</span>' +
        '<span class="tb">' + fmtTable(e.table) + '</span>' +
        '<span class="kp">keeper ' + esc(short(e.keeper, 4)) + ' · hash ' + esc((e.inscriptionHash || '').slice(0, 10)) + '…</span>' +
        '<span class="lk"><a href="' + bscTx(e.tx) + '" target="_blank" rel="noopener">BscScan tx ↗</a><button type="button" data-copy-idx="' + e.number + '">copy JSON</button></span>' +
        '</div>';
    }).join('');
  }
  function renderStats() {
    var el = $('insCount'); if (!el) return;
    call(CFG.brains, CFG.selTotal).then(function (r) { el.textContent = Number(BigInt(r || '0x0')); }).catch(function () { el.textContent = String(EVENTS.length); });
  }

  /* ---------------- wallet ---------------- */
  var acct = null, freeCode = '', freeWallet = '';
  function toast(msg) { var el = $('toast'); if (!el) return; el.textContent = msg; el.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('show'); }, 2600); }
  function setMsg(id, text, cls) { var el = $(id); if (!el) return; el.className = 'ins-msg ' + (cls || ''); el.innerHTML = text || ''; }
  function switchToBsc() {
    return window.ethereum.request({ method: 'eth_chainId' }).then(function (cid) {
      if (parseInt(cid, 16) === CFG.chainId) return;
      return window.ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0x38' }] }).catch(function () {
        return window.ethereum.request({ method: 'wallet_addEthereumChain', params: [{ chainId: '0x38', chainName: 'BNB Smart Chain', nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 }, rpcUrls: ['https://bsc-dataseed.binance.org'], blockExplorerUrls: ['https://bscscan.com'] }] });
      });
    });
  }
  function defaultWalletHtml() { return tr('还没有连接钱包。所有通道都需要 BSC 钱包。', 'Wallet not connected. All lanes use a BSC wallet.'); }
  function connect() {
    if (!window.ethereum) { toast(tr('没有检测到钱包', 'No wallet detected')); return; }
    window.ethereum.request({ method: 'eth_requestAccounts' }).then(function (accs) { acct = accs && accs[0]; return switchToBsc(); })
      .then(function () {
        var b = $('insConnect'); if (b) b.textContent = tr('已连接 · 切换', 'Connected · switch');
        var fw = $('free-wallet'); if (fw && acct) fw.value = acct;
        return refreshWallet();
      }).catch(function (e) { toast(e && e.message ? e.message : String(e)); });
  }
  function refreshWallet() {
    var w = $('insWallet'); if (!w) return Promise.resolve();
    if (!acct) { w.innerHTML = defaultWalletHtml(); return Promise.resolve(); }
    w.innerHTML = tr('已连接 <b>' + esc(short(acct, 6)) + '</b>', 'Connected <b>' + esc(short(acct, 6)) + '</b>');
    return call(CFG.bloodline, CFG.selLineOf + hexAddr(acct)).then(function (r) {
      var line = Number(BigInt(r || '0x0'));
      if (!line) { w.innerHTML += tr(' · 这个钱包还没有果蝇，但仍可用上面三条通道刻任意未刻大脑。', ' · no fly in this wallet yet; you can still use any lane above on un-inscribed brains.'); return; }
      return call(CFG.bloodline, CFG.selGenCount + hexUint(line)).then(function (c) {
        var count = Number(BigInt(c || '0x0'));
        w.innerHTML += tr(' · 你的血脉 <b>Line #' + line + '</b>（' + count + ' 代大脑）', ' · your bloodline <b>Line #' + line + '</b> (' + count + ' generation brain(s))');
      });
    }).catch(function () {});
  }

  /* ---------------- tx helpers ---------------- */
  function pollReceipt(hash) {
    var tries = 0;
    var step = function () {
      if (tries++ > 50) return Promise.reject(new Error('receipt timeout'));
      return rpc('eth_getTransactionReceipt', [hash]).then(function (rc) { if (rc) return rc; return new Promise(function (res) { setTimeout(res, 1200); }).then(step); });
    };
    return step();
  }
  function sendTx(tx, fallbackGas) {
    if (!window.ethereum) return Promise.reject(new Error('wallet not found'));
    return window.ethereum.request({ method: 'eth_estimateGas', params: [tx] }).then(function (est) {
      tx.gas = '0x' + ((BigInt(est) * 3n) / 2n).toString(16);
    }).catch(function (e) {
      var m = (e && (e.message || e.shortMessage)) || String(e);
      if (/revert|execution|invalid|expired|already|mismatch|insufficient|denied/i.test(m)) {
        throw new Error('Transaction would revert (not sent): ' + m);
      }
      if (!tx.gas) tx.gas = '0x' + BigInt(fallbackGas || 600000).toString(16);
    })
      .then(function () { return window.ethereum.request({ method: 'eth_sendTransaction', params: [tx] }); })
      .then(function (hash) { return pollReceipt(hash).then(function (rc) { if (rc.status !== '0x1') throw new Error('transaction reverted'); return { hash: hash, receipt: rc }; }); });
  }
  function refreshAfterMint() { return loadEvents(true).then(function () { renderGallery(); renderStats(); }); }
  function apiPost(path, body) {
    return fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(d.detail || d.message || ('HTTP ' + r.status)); return d; });
    });
  }
  function apiGet(path) {
    return fetch(path).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(d.detail || ('HTTP ' + r.status)); return d; }); });
  }

  /* ---------------- lane 2: paid + quantity ---------------- */
  function updatePaidTotal() {
    var qEl = $('paid-qty'); if (!qEl) return;
    var qty = parseInt(qEl.value, 10); if (!isFinite(qty) || qty < 1) qty = 1;
    var total = Number(FEE_WEI) / 1e18 * qty;
    var tot = $('paidTotal'); if (tot) tot.textContent = tr('合计 ' + qty + ' 张 = ' + total.toFixed(4) + ' BNB ≈ $' + qty, 'Total ' + qty + ' = ' + total.toFixed(4) + ' BNB ≈ $' + qty);
    var btn = $('paidPayBtn'); if (btn) btn.textContent = tr('付费刻 ' + qty + ' 张 · ' + total.toFixed(4) + ' BNB', 'Pay & inscribe ' + qty + ' · ' + total.toFixed(4) + ' BNB');
  }
  function paySelected() {
    var msgId = 'paidMsg', btn = $('paidPayBtn');
    if (!gateOpen()) { setMsg(msgId, tr('还没到开放时间（今晚 23:00 UTC+8）', 'Not open yet (23:00 UTC+8 tonight)'), 'bad'); return; }
    if (!acct) { setMsg(msgId, tr('请先连接 BSC 钱包（点上面的「连接钱包」）。', 'Connect a BSC wallet first.'), 'bad'); return; }
    var qty = parseInt(($('paid-qty').value || '1'), 10); if (!isFinite(qty) || qty < 1) qty = 1;
    if (qty > 200) { setMsg(msgId, tr('单笔最多 200 张', 'Max 200 per tx'), 'bad'); return; }
    btn.disabled = true;
    setMsg(msgId, tr('选择下一批未刻大脑…', 'Picking the next un-inscribed brains…'));
    apiGet('/api/next-brains?limit=' + qty).then(function (d) {
      var cards = d.brains || [];
      if (cards.length < qty) throw new Error(tr('只剩 ' + cards.length + ' 颗未刻大脑', 'Only ' + cards.length + ' un-inscribed brain(s) left'));
      setMsg(msgId, tr('获取 ' + qty + ' 颗大脑的链上铭文数据…', 'Building canonical payloads for ' + qty + ' brain(s)…'));
      return call(CFG.brains, CFG.selTotal).then(function (r) {
        var start = Number(BigInt(r || '0x0'));
        var payloads = [], seq = Promise.resolve();
        cards.forEach(function (c, i) {
          seq = seq.then(function () {
            var num = start + i + 1;
            return call(CFG.brains, CFG.selPreviewFor + hexUint(num) + hexUint(c.line) + hexUint(c.gen)).then(function (h) {
              var s = decodeAbiString(h);
              if (!s || s.indexOf('"agentfly-20"') < 0) throw new Error('preview failed for line ' + c.line + ' gen ' + c.gen);
              payloads.push(s);
            });
          });
        });
        return seq.then(function () { return loadViem(); }).then(function (viem) {
          var data = viem.encodeFunctionData({ abi: ABI_PAID, functionName: 'inscribePaid', args: [cards.map(function (c) { return BigInt(c.line); }), cards.map(function (c) { return c.gen; }), payloads.map(function (p) { return '0x' + utf8Hex(p); })] });
          var totalFee = FEE_WEI * BigInt(qty);
          var tx = { from: acct, to: CFG.brains, value: '0x' + totalFee.toString(16), data: data };
          setMsg(msgId, tr('在钱包中确认：' + qty + ' 张 × ' + feeLabel() + ' + gas…', 'Confirm in wallet: ' + qty + ' × ' + feeLabel() + ' + gas…'));
          return sendTx(tx, 550000 + 450000 * qty);
        }).then(function (res) {
          return refreshAfterMint().then(function () {
            var range = qty > 1 ? '#' + (start + 1) + '–#' + (start + qty) : '#' + (start + 1);
            setMsg(msgId, tr('✅ 付费铭文成功 ' + range + '（' + qty + ' 张，' + (Number(FEE_WEI) / 1e18 * qty).toFixed(4) + ' BNB）· ', '✅ Paid inscription ' + range + ' (' + qty + ' brain(s)) · ') + '<a class="acc" target="_blank" rel="noopener" href="' + bscTx(res.hash) + '">BscScan tx ↗</a>', 'ok');
            toast(tr('✅ 铭文成功 ' + range, '✅ Inscribed ' + range));
            btn.disabled = false;
          });
        });
      });
    }).catch(function (e) { setMsg(msgId, '❌ ' + esc(e && e.message ? e.message : String(e)), 'bad'); btn.disabled = false; });
  }

  /* ---------------- voucher redemption (free + agent) ---------------- */
  function redeemVoucher(v, msgId, btn) {
    if (!gateOpen()) { setMsg(msgId, tr('还没到开放时间（今晚 23:00 UTC+8）', 'Not open yet (23:00 UTC+8 tonight)'), 'bad'); return Promise.resolve(); }
    if (!v || !v.payload || !v.signature) { setMsg(msgId, tr('voucher 格式不对', 'Invalid voucher'), 'bad'); return Promise.resolve(); }
    if (!acct) { setMsg(msgId, tr('请先连接钱包（必须是 voucher 绑定的 ' + short(v.wallet, 6) + '）。', 'Connect a wallet first (voucher bound to ' + short(v.wallet, 6) + ').'), 'bad'); return Promise.resolve(); }
    if (String(acct).toLowerCase() !== String(v.wallet).toLowerCase()) { setMsg(msgId, tr('当前钱包不是 voucher 绑定的钱包 ' + short(v.wallet, 4) + '，请切换钱包。', 'Wallet mismatch: voucher is bound to ' + short(v.wallet, 4) + '.'), 'bad'); return Promise.resolve(); }
    if (btn) btn.disabled = true;
    setMsg(msgId, tr('构建免费铭文交易（仅 gas）…', 'Building free inscription tx (gas only)…'));
    return loadViem().then(function (viem) {
      var data = viem.encodeFunctionData({ abi: ABI_FREE, functionName: 'inscribeFree', args: [BigInt(v.line), v.gen, v.lane, BigInt(v.deadline), '0x' + utf8Hex(v.payload), v.signature] });
      var tx = { from: acct, to: CFG.brains, value: '0x0', data: data };
      setMsg(msgId, tr('在钱包中确认（仅 BNB gas，约 0.00001 BNB）…', 'Confirm in wallet (BNB gas only, ~0.00001 BNB)…'));
      return sendTx(tx, 500000);
    }).then(function (res) {
      return refreshAfterMint().then(function () {
        var ev = EVENTS.filter(function (e) { return e.tx === res.hash; })[0];
        var label = ev ? ('#' + ev.number + ' · ' + (LANE_NAMES[ev.lane] || '')) : '';
        setMsg(msgId, tr('✅ 免费铭文成功 ' + label + ' · 仅付 gas · ', '✅ Free inscription ' + label + ' · gas only · ') + '<a class="acc" target="_blank" rel="noopener" href="' + bscTx(res.hash) + '">BscScan tx ↗</a>', 'ok');
        toast(tr('✅ 铭文成功 ' + label, '✅ Inscribed ' + label));
        if (btn) btn.disabled = false;
      });
    }).catch(function (e) { setMsg(msgId, '❌ ' + esc(e && e.message ? e.message : String(e)), 'bad'); if (btn) btn.disabled = false; });
  }

  /* ---------------- lane 1: free tweet ---------------- */
  function freeStart() {
    if (!gateOpen()) { setMsg('freeMsg', tr('还没到开放时间（今晚 23:00 UTC+8）', 'Not open yet (23:00 UTC+8 tonight)'), 'bad'); return; }
    var handle = ($('free-x').value || '').trim().replace(/^@/, '');
    var wallet = acct || ($('free-wallet').value || '').trim();
    if (!handle) { setMsg('freeMsg', tr('填 X handle', 'Enter X handle'), 'bad'); return; }
    if (!/^0x[0-9a-fA-F]{40}$/.test(wallet)) { setMsg('freeMsg', tr('需要 BSC 钱包地址（先连接钱包）', 'Need a BSC wallet (connect first)'), 'bad'); return; }
    var body = { x_handle: handle, wallet: wallet };
    var ln = ($('free-line').value || '').trim(), gn = ($('free-gen').value || '').trim();
    if (ln && gn) { body.line = Number(ln); body.gen = Number(gn); }
    var btn = $('freeStartBtn'); btn.disabled = true;
    setMsg('freeMsg', tr('生成验证推文…', 'Creating verification tweet…'));
    apiPost('/api/free/start', body).then(function (r) {
      freeCode = r.code; freeWallet = r.wallet;
      $('freeTweetText').textContent = r.tweet_text;
      $('freeIntent').href = r.intent_url;
      $('freeBox').style.display = 'flex';
      setMsg('freeMsg', tr('目标大脑 line ' + r.line + ' gen ' + r.gen + ' · 发推后贴链接', 'Target line ' + r.line + ' gen ' + r.gen + ' · post then paste URL'), '');
      btn.disabled = false;
    }).catch(function (e) { setMsg('freeMsg', '❌ ' + esc(e.message), 'bad'); btn.disabled = false; });
  }
  function freeCheck() {
    if (!gateOpen()) { setMsg('freeMsg', tr('还没到开放时间（今晚 23:00 UTC+8）', 'Not open yet (23:00 UTC+8 tonight)'), 'bad'); return; }
    var url = ($('freeUrl').value || '').trim();
    if (!freeCode) { setMsg('freeMsg', tr('先生成验证推文', 'Get a verification tweet first'), 'bad'); return; }
    if (!url) { setMsg('freeMsg', tr('贴推文链接', 'Paste tweet URL'), 'bad'); return; }
    if (!acct || String(acct).toLowerCase() !== String(freeWallet).toLowerCase()) { setMsg('freeMsg', tr('请连接发起验证时用的钱包 ' + short(freeWallet, 6), 'Connect the wallet used at start: ' + short(freeWallet, 6)), 'bad'); return; }
    var btn = $('freeCheckBtn'); btn.disabled = true;
    setMsg('freeMsg', tr('验证推文（X oEmbed）…', 'Verifying tweet (X oEmbed)…'));
    apiPost('/api/free/check', { code: freeCode, tweet_url: url }).then(function (r) {
      setMsg('freeMsg', tr('✅ 推文验证通过，请在钱包确认（免费，仅 gas）…', '✅ Tweet verified, confirm free tx in wallet (gas only)…'), 'ok');
      return redeemVoucher(r.voucher, 'freeMsg', btn);
    }).catch(function (e) { setMsg('freeMsg', '❌ ' + esc(e.message), 'bad'); btn.disabled = false; });
  }

  /* ---------------- lane 3: agent voucher ---------------- */
  function agentRedeem() {
    if (!gateOpen()) { setMsg('agentMsg', tr('还没到开放时间（今晚 23:00 UTC+8）', 'Not open yet (23:00 UTC+8 tonight)'), 'bad'); return; }
    var raw = ($('agentVoucherInput').value || '').trim();
    if (!raw) { setMsg('agentMsg', tr('把 AI 返回的 voucher JSON 贴进来', 'Paste the voucher JSON from your AI'), 'bad'); return; }
    var parsed;
    try { parsed = JSON.parse(raw); } catch (e) { setMsg('agentMsg', tr('JSON 解析失败', 'Invalid JSON'), 'bad'); return; }
    redeemVoucher(parsed.voucher || parsed, 'agentMsg', $('agentRedeemBtn'));
  }

  /* ---------------- language + boot ---------------- */
  function applyLang() {
    var els = document.querySelectorAll('[data-z]');
    for (var i = 0; i < els.length; i++) els[i].innerHTML = lang() === 'en' ? els[i].dataset.e : els[i].dataset.z;
    if (!acct) { var w = $('insWallet'); if (w) w.innerHTML = defaultWalletHtml(); }
    updatePaidTotal();
  }
  var prevRefresh = window.pageRefresh;
  window.pageRefresh = function () { if (prevRefresh) { try { prevRefresh(); } catch (e) {} } applyLang(); renderGallery(); tickGate(); };

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-copy-idx]') : null;
    if (!b) return;
    var n = Number(b.dataset.copyIdx), ev = null;
    for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].number === n) ev = EVENTS[i];
    if (ev && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ev.json).then(function () { toast(tr('已复制铭文 JSON', 'JSON copied')); });
  });

  function boot() {
    applyLang();
    loadFee();
    loadOpenInfo();
    setInterval(tickGate, 1000);
    $('insConnect').onclick = connect;
    $('freeStartBtn').onclick = freeStart;
    $('freeCheckBtn').onclick = freeCheck;
    $('freeCopyBtn').onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText($('freeTweetText').textContent || ''); toast(tr('已复制推文', 'Tweet copied')); };
    $('paid-qty').oninput = updatePaidTotal;
    $('paidPayBtn').onclick = paySelected;
    $('agentCopyMcp').onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText('https://agentfly.xyz/mcp'); toast(tr('已复制 MCP 地址', 'MCP URL copied')); };
    $('agentRedeemBtn').onclick = agentRedeem;
    $('insRefresh').onclick = function () {
      var rb = $('insRefresh'); rb.disabled = true;
      loadEvents(false).then(function () { renderGallery(); renderStats(); if (acct) refreshWallet(); })
        .catch(function (e) { toast(tr('刷新失败：', 'Refresh failed: ') + (e.message || e)); }).then(function () { rb.disabled = false; });
    };
    var init = function (accs) {
      if (accs && accs[0]) { acct = accs[0]; var cb = $('insConnect'); if (cb) cb.textContent = tr('已连接 · 切换', 'Connected · switch'); var fw = $('free-wallet'); if (fw) fw.value = acct; }
      return loadEvents(false).then(function () { renderStats(); renderGallery(); if (acct) refreshWallet(); });
    };
    if (window.ethereum) {
      window.ethereum.on && window.ethereum.on('accountsChanged', function (accs) {
        acct = accs && accs[0] || null; var fw = $('free-wallet'); if (fw) fw.value = acct || ''; refreshWallet();
      });
      window.ethereum.request({ method: 'eth_accounts' }).then(init).catch(function () { return init([]); }).catch(showError);
    } else init([]).catch(showError);
  }
  function showError(e) {
    var box = $('insGrid'); if (box) { box.className = 'ins-empty'; box.textContent = tr('读取链上日志失败：', 'Failed to read logs: ') + (e.message || e); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
