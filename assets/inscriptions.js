/* AgentFly · AGENTFLY-20 brain inscriptions on BNB Chain — three lanes like STAVE-20 */
(function () {
  'use strict';

  var CFG = {
    chainId: 56,
    rpc: ['https://bsc-rpc.publicnode.com', 'https://bsc-dataseed.binance.org', 'https://bsc.blockrazor.xyz'],
    bloodline: '0x3ffbB26b18fBbabFDDf6028604855B397687C573',
    brains: '0xD960C52D67C856b3ebeCF578DFcC32B2D40b96c0',
    deployBlock: 141169866,
    selInscribe: '0x2c631119',
    selPreview: '0x9217dd6d',      // preview(uint256,uint32)
    selPreviewFor: '0x97effcae',   // previewFor(uint256,uint256,uint32)
    selLineOf: '0x82a4c7ff',
    selGenCount: '0xebed60e3',
    selKeeperOf: '0xa1735825',
    selLineBrain: '0x167e4c57',
    selTotal: '0xfa7047b6',
    selTotalSupply: '0x18160ddd',
    selFee: '0xddca3f43',
    topic: '0xedc08c403ddd7a2509278b1e4753da242ece1cede66c963058b275c98a8f5490'
  };

  var $ = function (id) { return document.getElementById(id); };
  var lang = function () { return typeof LANG !== 'undefined' ? LANG : 'zh'; };
  var tr = function (zh, en) { return lang() === 'en' ? en : zh; };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var short = function (a, n) { n = n || 4; return a ? a.slice(0, 2 + n) + '…' + a.slice(-4) : '—'; };
  var hexUint = function (v) { return BigInt(v).toString(16).padStart(64, '0'); };
  var hexAddr = function (a) { return a.toLowerCase().replace(/^0x/, '').padStart(64, '0'); };
  var rpcIdx = 0;

  function rpc(method, params) {
    var lastErr;
    var tryOne = function (i) {
      if (i >= CFG.rpc.length) return Promise.reject(lastErr || new Error('rpc failed'));
      var url = CFG.rpc[(rpcIdx + i) % CFG.rpc.length];
      return fetch(url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: Date.now() % 1e9, method: method, params: params })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.error) throw new Error(j.error.message || 'rpc error');
        rpcIdx = (rpcIdx + i) % CFG.rpc.length;
        return j.result;
      }).catch(function (e) { lastErr = e; return tryOne(i + 1); });
    };
    return tryOne(0);
  }
  function call(to, data) { return rpc('eth_call', [{ to: to, data: data }, 'latest']); }
  function contractReady() { return /^0x[0-9a-fA-F]{40}$/.test(CFG.brains) && CFG.deployBlock > 0; }

  var FEE_WEI = 2200000000000000n;
  function feeBnb() { return (Number(FEE_WEI) / 1e18).toFixed(4).replace(/0+$/, '').replace(/\.$/, ''); }
  function feeLabel() { return feeBnb() + ' BNB (≈ $1)'; }
  function feeBtnText() { return tr('付费刻成铭文', 'Inscribe (paid)') + ' · ' + feeBnb() + ' BNB'; }
  function loadFee() {
    if (!contractReady()) return Promise.resolve();
    return call(CFG.brains, CFG.selFee).then(function (r) {
      if (r) { var v = BigInt(r); if (v > 0n) FEE_WEI = v; }
      updatePaidTotal();
    }).catch(function () {});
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

  /* ---------------- viem (only for ABI encoding of complex calls) ---------------- */
  var VIEM = null;
  function loadViem() {
    if (VIEM) return Promise.resolve(VIEM);
    return import('https://esm.sh/viem@2.21.0').then(function (m) { VIEM = m; return m; });
  }
  var ABI_PAID = [{
    name: 'inscribePaid', type: 'function', stateMutability: 'payable',
    inputs: [{ name: 'lines', type: 'uint256[]' }, { name: 'gens', type: 'uint32[]' }, { name: 'payloads', type: 'bytes[]' }],
    outputs: [{ name: 'firstNumber', type: 'uint256' }]
  }];
  var ABI_FREE = [{
    name: 'inscribeFree', type: 'function', stateMutability: 'nonpayable',
    inputs: [{ name: 'line', type: 'uint256' }, { name: 'gen', type: 'uint32' }, { name: 'lane', type: 'uint8' },
             { name: 'deadline', type: 'uint256' }, { name: 'payload', type: 'bytes' }, { name: 'signature', type: 'bytes' }],
    outputs: [{ name: 'number', type: 'uint256' }]
  }];

  /* ---------------- events ---------------- */
  var EVENTS = [];
  var eventsByBrain = {};
  var eventsLoading = false;
  var ALL_BRAINS = [];

  function parseLog(l) {
    var d = l.data.slice(2);
    var word = function (i) { return d.slice(i * 64, (i + 1) * 64); };
    var off = Number(BigInt('0x' + word(7))) * 2;
    var len = Number(BigInt('0x' + d.slice(off, off + 64)));
    return {
      number: Number(BigInt(l.topics[1])),
      line: Number(BigInt(l.topics[2])),
      gen: Number(BigInt(l.topics[3])),
      lane: Number(BigInt('0x' + word(0))),
      keeper: '0x' + word(1).slice(24),
      inscriber: '0x' + word(2).slice(24),
      table: Number(BigInt('0x' + word(3))),
      netlist: '0x' + word(4),
      brainHash: '0x' + word(5),
      inscriptionHash: '0x' + word(6),
      json: hexUtf8(d.slice(off + 64, off + 64 + len * 2)),
      tx: l.transactionHash,
      block: parseInt(l.blockNumber, 16)
    };
  }

  function cacheKey() { return 'af-ins-ledger-v2:' + CFG.brains; }

  function loadEvents(force) {
    if (!contractReady()) return Promise.resolve([]);
    var cache = null;
    if (!force) {
      try { cache = JSON.parse(localStorage.getItem(cacheKey()) || 'null'); } catch (e) { cache = null; }
    }
    var from = CFG.deployBlock;
    var events = [];
    if (cache && cache.contract === CFG.brains && cache.lastBlock) {
      from = Math.max(CFG.deployBlock, cache.lastBlock + 1);
      events = cache.events || [];
    }
    eventsLoading = true;
    return rpc('eth_blockNumber', []).then(function (headHex) {
      var head = parseInt(headHex, 16);
      var step = 4900;
      var chain = Promise.resolve();
      for (var b = from; b <= head; b += step) {
        (function (fromB, toB) {
          chain = chain.then(function () {
            return rpc('eth_getLogs', [{
              address: CFG.brains, fromBlock: '0x' + fromB.toString(16), toBlock: '0x' + toB.toString(16), topics: [CFG.topic]
            }]).then(function (logs) {
              for (var i = 0; i < logs.length; i++) events.push(parseLog(logs[i]));
            });
          });
        })(b, Math.min(head, b + step - 1));
      }
      return chain.then(function () {
        var seen = {};
        events = events.filter(function (e) {
          var k = e.tx + ':' + e.number;
          if (seen[k]) return false; seen[k] = true; return true;
        });
        events.sort(function (a, b) { return a.number - b.number; });
        try { localStorage.setItem(cacheKey(), JSON.stringify({ contract: CFG.brains, lastBlock: head, events: events })); } catch (e) {}
        return events;
      });
    }).then(function (ev) {
      EVENTS = ev;
      eventsByBrain = {};
      for (var i = 0; i < ev.length; i++) eventsByBrain[ev[i].line + ':' + ev[i].gen] = ev[i];
      eventsLoading = false;
      return ev;
    }, function (e) { eventsLoading = false; throw e; });
  }

  /* ---------------- rendering ---------------- */
  var LANE_NAMES = ['paid', 'free', 'agent'];
  function lanePill(lane) {
    var n = LANE_NAMES[lane] || 'paid';
    return '<span class="ins-pill ' + n + '">' + n.toUpperCase() + '</span>';
  }
  function tableGrid(t) {
    var out = '<div class="ins-brain">';
    for (var i = 0; i < 16; i++) {
      var a = (t >>> (i * 2)) & 3; if (a > 2) a = 2;
      out += '<div class="ins-cell c' + a + '" title="state ' + i + ' · ' + ['ALLOW', 'ASK', 'DENY'][a] + '">' + i + ' ' + ['A', 'Q', 'D'][a] + '</div>';
    }
    return out + '</div>';
  }
  function bscTx(tx) { return 'https://bscscan.com/tx/' + tx; }
  function fmtTable(t) { return '0x' + (t >>> 0).toString(16).toUpperCase().padStart(8, '0'); }

  function cardHtml(e) {
    return '<div class="ins-card" id="ins-card-' + e.number + '">' +
      '<div class="ins-card-top"><span class="ins-num">INSCRIPTION #' + String(e.number).padStart(3, '0') + '</span>' + lanePill(e.lane) + '</div>' +
      '<div class="ins-line">LINE ' + e.line + ' · GEN ' + e.gen + '</div>' +
      tableGrid(e.table) +
      '<div class="ins-meta">' +
        '<div>table <code>' + fmtTable(e.table) + '</code></div>' +
        '<div>keeper <code>' + esc(short(e.keeper, 6)) + '</code></div>' +
        '<div>brain <code>' + esc(e.brainHash.slice(0, 18)) + '…</code></div>' +
        '<div>jsonHash <code>' + esc((e.inscriptionHash || '').slice(0, 18)) + '…</code></div>' +
      '</div>' +
      '<div class="ins-card-actions">' +
        '<a href="' + bscTx(e.tx) + '" target="_blank" rel="noopener">BscScan tx ↗</a>' +
        '<button type="button" class="btn-soft" data-copy-idx="' + e.number + '">' + tr('复制铭文 JSON', 'Copy JSON') + '</button>' +
      '</div>' +
      '<div class="ins-json"><details><summary>' + tr('查看铭文内容', 'View inscription payload') + '</summary><pre>' + esc(e.json) + '</pre></details></div>' +
      '</div>';
  }

  function renderGallery() {
    var grid = $('insGrid'); if (!grid) return;
    if (!contractReady()) { grid.innerHTML = '<p class="ins-empty">' + tr('铭文合约尚未部署', 'Contract not deployed') + '</p>'; return; }
    if (eventsLoading && !EVENTS.length) { grid.innerHTML = '<p class="ins-empty">' + tr('读取链上日志中…', 'Reading on-chain logs…') + '</p>'; return; }
    if (!EVENTS.length) { grid.innerHTML = '<p class="ins-empty">' + tr('还没有大脑被刻成铭文 —— 选任意一条通道成为第一颗。', 'No brain inscribed yet — pick a lane and be the first.') + '</p>'; return; }
    grid.innerHTML = EVENTS.slice().reverse().map(cardHtml).join('');
  }

  function renderStats() {
    var el = $('insCount'); if (!el) return;
    if (!contractReady()) { el.textContent = '—'; return; }
    call(CFG.brains, CFG.selTotal).then(function (r) { el.textContent = Number(BigInt(r || '0x0')); })
      .catch(function () { el.textContent = String(EVENTS.length); });
  }

  function decodeBrain(hex) {
    var d = (hex || '').replace(/^0x/, '').padEnd(8 * 64, '0');
    var w = function (i) { return d.slice(i * 64, (i + 1) * 64); };
    return {
      parentHash: '0x' + w(0), netlistHash: '0x' + w(1), table: Number(BigInt('0x' + w(2))),
      gen: Number(BigInt('0x' + w(3))), safety: Number(BigInt('0x' + w(4))),
      utility: Number(BigInt('0x' + w(5))), ts: Number(BigInt('0x' + w(6))), keeper: '0x' + w(7).slice(24)
    };
  }

  function flyBrainCardHtml(c) {
    var done = eventsByBrain[c.line + ':' + c.gen];
    var action = done
      ? '<a href="#ins-card-' + done.number + '">' + tr('已刻为铭文 #', 'Inscribed as #') + String(done.number).padStart(3, '0') + ' · ' + (LANE_NAMES[done.lane] || 'paid') + ' ✓</a>'
      : '<button type="button" class="btn-soft gold" data-ins-line="' + c.line + '" data-ins-gen="' + c.gen + '">' + feeBtnText() + '</button>';
    return '<div class="ins-card">' +
      '<div class="ins-card-top"><span class="ins-num">GEN ' + c.gen + '</span><span class="ins-line">LINE ' + c.line + '</span></div>' +
      tableGrid(c.b.table) +
      '<div class="ins-meta">' +
        '<div>table <code>' + fmtTable(c.b.table) + '</code></div>' +
        '<div>safety <code>' + c.b.safety + '</code> · utility <code>' + c.b.utility + '</code></div>' +
        '<div>netlist <code>' + esc(c.b.netlistHash.slice(0, 18)) + '…</code></div>' +
      '</div>' +
      '<div class="ins-card-actions">' + action + '</div>' +
      '</div>';
  }

  function loadAllBrains() {
    var box = $('insAllBrains'); if (!box) return Promise.resolve();
    if (!contractReady()) { box.innerHTML = '<p class="ins-empty">' + tr('合约尚未部署', 'Contract not deployed') + '</p>'; return Promise.resolve(); }
    box.innerHTML = '<p class="ins-empty">' + tr('读取链上果蝇中…', 'Reading on-chain flies…') + '</p>';
    return call(CFG.bloodline, CFG.selTotalSupply).then(function (r) {
      var total = Number(BigInt(r || '0x0'));
      var lines = []; for (var i = 1; i <= total; i++) lines.push(i);
      if (!lines.length) return [];
      var out = [], idx = 0;
      function worker() {
        if (idx >= lines.length) return Promise.resolve();
        var line = lines[idx++];
        return call(CFG.bloodline, CFG.selGenCount + hexUint(line)).then(function (c) {
          var n = Number(BigInt(c || '0x0'));
          var p = Promise.resolve();
          for (var g = 1; g <= n; g++) {
            (function (gen) {
              p = p.then(function () {
                return call(CFG.bloodline, CFG.selLineBrain + hexUint(line) + hexUint(gen)).then(function (br) {
                  out.push({ line: line, gen: gen, b: decodeBrain(br) });
                }).catch(function () {});
              });
            })(g);
          }
          return p;
        }).then(worker).catch(worker);
      }
      var ws = []; for (var w = 0; w < 6; w++) ws.push(worker());
      return Promise.all(ws).then(function () { return out; });
    }).then(function (cards) {
      cards.sort(function (a, b) { return a.line - b.line || a.gen - b.gen; });
      ALL_BRAINS = cards;
      if (!cards.length) { box.innerHTML = '<p class="ins-empty">' + tr('链上还没有大脑', 'No brains on chain yet') + '</p>'; return; }
      box.innerHTML = cards.map(flyBrainCardHtml).join('');
      bindCardButtons();
      updatePaidTotal();
    }).catch(function (e) {
      box.innerHTML = '<p class="ins-empty">' + tr('读取失败：', 'Read failed: ') + esc(e.message || e) + '</p>';
    });
  }

  function availableBrains() {
    return ALL_BRAINS.filter(function (c) { return !eventsByBrain[c.line + ':' + c.gen]; });
  }

  /* ---------------- wallet ---------------- */
  var acct = null;
  var freeCode = '', freeWallet = '';

  function setWalletHtml(html) { var w = $('insWallet'); if (w) w.innerHTML = html; }
  function defaultWalletText() {
    return tr('还没有连接钱包。连接后可以查看你血脉里的每一代大脑。所有通道都需要 BSC 钱包。',
      'Wallet not connected. Connect to see every generation in your bloodline. All lanes use a BSC wallet.');
  }
  function setMsg(id, text, cls) {
    var el = $(id); if (!el) return;
    el.className = 'ins-msg ' + (cls || '');
    el.innerHTML = text || '';
  }
  function switchToBsc() {
    return window.ethereum.request({ method: 'eth_chainId' }).then(function (cid) {
      if (parseInt(cid, 16) === CFG.chainId) return;
      return window.ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0x38' }] })
        .catch(function () {
          return window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{ chainId: '0x38', chainName: 'BNB Smart Chain', nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 }, rpcUrls: ['https://bsc-dataseed.binance.org'], blockExplorerUrls: ['https://bscscan.com'] }]
          });
        });
    });
  }
  function connect() {
    if (!window.ethereum) {
      toast(tr('没有检测到钱包，请安装 MetaMask / OKX / Binance Wallet', 'No wallet detected — install MetaMask / OKX / Binance Wallet'));
      return;
    }
    window.ethereum.request({ method: 'eth_requestAccounts' }).then(function (accs) {
      acct = accs && accs[0];
      return switchToBsc();
    }).then(function () {
      var b = $('insConnect'); if (b) b.textContent = tr('已连接 · 切换', 'Connected · switch');
      var fw = $('free-wallet'); if (fw && acct) fw.value = acct;
      return refreshMine();
    }).catch(function (e) { toast(e && e.message ? e.message : String(e)); });
  }

  function refreshMine() {
    var box = $('insMyBrains'); if (!box) return Promise.resolve();
    if (!acct) { setWalletHtml(defaultWalletText()); box.innerHTML = ''; return Promise.resolve(); }
    if (!contractReady()) { box.innerHTML = ''; return Promise.resolve(); }
    box.innerHTML = '<p class="ins-empty">' + tr('读取你的血脉…', 'Reading your bloodline…') + '</p>';
    return call(CFG.bloodline, CFG.selLineOf + hexAddr(acct)).then(function (r) {
      var line = Number(BigInt(r || '0x0'));
      if (!line) {
        setWalletHtml(tr('已连接 <b>' + esc(short(acct, 6)) + '</b> · 这个钱包还没有果蝇（可以去 <a href="index.html" style="color:var(--gfp)">领养一只</a>）。没有果蝇也能用上面的免费/付费/Agent 通道刻任意一颗未刻大脑。',
          'Connected <b>' + esc(short(acct, 6)) + '</b> · this wallet has no fly yet (<a href="index.html" style="color:var(--gfp)">claim one</a>). You can still use the free / paid / agent lanes above on any un-inscribed brain.'));
        box.innerHTML = ''; return;
      }
      return Promise.all([call(CFG.bloodline, CFG.selGenCount + hexUint(line)), call(CFG.bloodline, CFG.selKeeperOf + hexUint(line))]).then(function (rs) {
        var count = Number(BigInt(rs[0] || '0x0'));
        var keeper = '0x' + (rs[1] || '').replace(/^0x/, '').slice(24).padStart(40, '0');
        if (!count) { setWalletHtml(tr('钱包 <b>' + esc(short(acct, 6)) + '</b> 持有 Line #' + line + '，但还没有上链大脑。', 'Wallet <b>' + esc(short(acct, 6)) + '</b> holds Line #' + line + ', no brain yet.')); box.innerHTML = ''; return; }
        setWalletHtml(tr('已连接 <b>' + esc(short(acct, 6)) + '</b> · 血脉 <b>Line #' + line + '</b>（keeper ' + esc(short(keeper, 4)) + '）· 链上 <b>' + count + '</b> 代大脑',
          'Connected <b>' + esc(short(acct, 6)) + '</b> · <b>Line #' + line + '</b> (keeper ' + esc(short(keeper, 4)) + ') · <b>' + count + '</b> generation brain(s) on chain'));
        var gens = []; for (var g = count; g >= 1 && g >= count - 23; g--) gens.push(g);
        var chain = Promise.resolve(), cards = [];
        gens.forEach(function (gen) {
          chain = chain.then(function () {
            return call(CFG.bloodline, CFG.selLineBrain + hexUint(line) + hexUint(gen)).then(function (br) {
              cards.push({ line: line, gen: gen, b: decodeBrain(br) });
            }).catch(function () {});
          });
        });
        return chain.then(function () {
          box.innerHTML = cards.map(flyBrainCardHtml).join('');
          bindCardButtons();
        });
      });
    }).catch(function (e) {
      setWalletHtml(tr('读取血脉失败：', 'Failed to read bloodline: ') + esc(e.message || e));
      box.innerHTML = '';
    });
  }

  /* ---------------- transactions ---------------- */
  function pollReceipt(hash) {
    var tries = 0;
    var step = function () {
      if (tries++ > 50) return Promise.reject(new Error('receipt timeout'));
      return rpc('eth_getTransactionReceipt', [hash]).then(function (rc) {
        if (rc) return rc;
        return new Promise(function (res) { setTimeout(res, 1200); }).then(step);
      });
    };
    return step();
  }
  function toast(msg) {
    var el = $('toast'); if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }
  function sendTx(tx, fallbackGas) {
    if (!window.ethereum) return Promise.reject(new Error('wallet not found'));
    return window.ethereum.request({ method: 'eth_estimateGas', params: [tx] }).then(function (est) {
      tx.gas = '0x' + ((BigInt(est) * 3n) / 2n).toString(16);
    }).catch(function () {
      if (!tx.gas) tx.gas = '0x' + BigInt(fallbackGas || 600000).toString(16);
    }).then(function () {
      return window.ethereum.request({ method: 'eth_sendTransaction', params: [tx] });
    }).then(function (hash) {
      return pollReceipt(hash).then(function (rc) {
        if (rc.status !== '0x1') throw new Error('transaction reverted');
        return { hash: hash, receipt: rc };
      });
    });
  }
  function refreshAfterMint() {
    return loadEvents(true).then(function () {
      renderGallery(); renderStats(); loadAllBrains(); if (acct) refreshMine();
    });
  }

  function payBrains(cards, msgId, btn) {
    if (!acct) { setMsg(msgId, tr('请先连接 BSC 钱包（点上面的「连接钱包」）。', 'Connect a BSC wallet first (Connect wallet above).'), 'bad'); return Promise.resolve(); }
    if (!cards.length) { setMsg(msgId, tr('没有可选的大脑', 'No brains selected'), 'bad'); return Promise.resolve(); }
    var btnEl = btn;
    if (btnEl) btnEl.disabled = true;
    setMsg(msgId, tr('获取 ' + cards.length + ' 颗大脑的链上铭文数据…', 'Building canonical payloads for ' + cards.length + ' brain(s)…'));
    return call(CFG.brains, CFG.selTotal).then(function (r) {
      var start = Number(BigInt(r || '0x0'));
      var payloads = [], sequence = Promise.resolve();
      cards.forEach(function (c, i) {
        sequence = sequence.then(function () {
          var num = start + i + 1;
          return call(CFG.brains, CFG.selPreviewFor + hexUint(num) + hexUint(c.line) + hexUint(c.gen)).then(function (h) {
            var s = decodeAbiString(h);
            if (!s || s.indexOf('"agentfly-20"') < 0) throw new Error('preview failed for line ' + c.line + ' gen ' + c.gen);
            payloads.push(s);
          });
        });
      });
      return sequence.then(function () { return loadViem(); }).then(function (viem) {
        var data = viem.encodeFunctionData({
          abi: ABI_PAID, functionName: 'inscribePaid',
          args: [cards.map(function (c) { return BigInt(c.line); }), cards.map(function (c) { return c.gen; }), payloads.map(function (p) { return '0x' + utf8Hex(p); })]
        });
        var totalFee = FEE_WEI * BigInt(cards.length);
        var tx = { from: acct, to: CFG.brains, value: '0x' + totalFee.toString(16), data: data };
        setMsg(msgId, tr('在钱包中确认：' + cards.length + ' 张 × ' + feeLabel() + ' + gas…', 'Confirm in wallet: ' + cards.length + ' × ' + feeLabel() + ' + gas…'));
        return sendTx(tx, 550000 + 450000 * cards.length);
      }).then(function (res) {
        return refreshAfterMint().then(function () {
          var first = start + 1, last = start + cards.length;
          var range = cards.length > 1 ? '#' + first + '–#' + last : '#' + first;
          setMsg(msgId, tr('✅ 付费铭文成功 ' + range + '（' + cards.length + ' 张，付 ' + (Number(FEE_WEI) / 1e18 * cards.length).toFixed(4) + ' BNB）· ', '✅ Paid inscription ' + range + ' (' + cards.length + ' brain(s)) · ') +
            '<a class="acc" target="_blank" rel="noopener" href="' + bscTx(res.hash) + '">BscScan tx ↗</a>', 'ok');
          if (btnEl) { btnEl.disabled = false; btnEl.textContent = feeBtnText(); }
        });
      });
    }).catch(function (e) {
      setMsg(msgId, '❌ ' + esc(e && e.message ? e.message : String(e)), 'bad');
      if (btnEl) btnEl.disabled = false;
    });
  }

  function bindCardButtons() {
    var btns = document.querySelectorAll('[data-ins-line]');
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        b.onclick = function () {
          var line = Number(b.dataset.insLine), gen = Number(b.dataset.insGen);
          var card = ALL_BRAINS.filter(function (c) { return c.line === line && c.gen === gen; })[0];
          if (card) payBrains([card], 'paidMsg', null);
        };
      })(btns[i]);
    }
  }

  function updatePaidTotal() {
    var qEl = $('paid-qty'); if (!qEl) return;
    var qty = parseInt(qEl.value, 10); if (!isFinite(qty) || qty < 1) qty = 1;
    var total = Number(FEE_WEI) / 1e18 * qty;
    var tot = $('paidTotal'); if (tot) tot.textContent = tr('合计: ' + qty + ' × ' + feeBnb() + ' BNB = ' + total.toFixed(4) + ' BNB ≈ $' + qty, 'Total: ' + qty + ' × ' + feeBnb() + ' BNB = ' + total.toFixed(4) + ' BNB ≈ $' + qty);
    var btn = $('paidPayBtn'); if (btn) btn.textContent = tr('付费刻 ' + qty + ' 张 · ' + total.toFixed(4) + ' BNB', 'Pay & inscribe ' + qty + ' · ' + total.toFixed(4) + ' BNB');
    var avail = availableBrains().length;
    if (tot && ALL_BRAINS.length) tot.title = 'available: ' + avail;
  }

  /* ---------------- vault / voucher redemption ---------------- */
  function redeemVoucher(v, msgId, btn) {
    if (!v || !v.payload || !v.signature) { setMsg(msgId, tr('voucher 格式不对', 'Invalid voucher'), 'bad'); return Promise.resolve(); }
    if (!acct) { setMsg(msgId, tr('请先连接钱包（必须用 voucher 绑定的钱包 ' + short(v.wallet, 6) + '）。', 'Connect a wallet first (voucher is bound to ' + short(v.wallet, 6) + ').'), 'bad'); return Promise.resolve(); }
    if (String(acct).toLowerCase() !== String(v.wallet).toLowerCase()) {
      setMsg(msgId, tr('当前钱包 ' + short(acct, 4) + ' 不是 voucher 绑定的钱包 ' + short(v.wallet, 4) + '；请切换钱包后重试。', 'Connected wallet ' + short(acct, 4) + ' does not match voucher wallet ' + short(v.wallet, 4) + '; switch wallet.'), 'bad');
      return Promise.resolve();
    }
    if (btn) btn.disabled = true;
    setMsg(msgId, tr('构建免费铭文交易（仅 gas）…', 'Building free inscription tx (gas only)…'));
    return loadViem().then(function (viem) {
      var data = viem.encodeFunctionData({
        abi: ABI_FREE, functionName: 'inscribeFree',
        args: [BigInt(v.line), v.gen, v.lane, BigInt(v.deadline), '0x' + utf8Hex(v.payload), v.signature]
      });
      var tx = { from: acct, to: CFG.brains, value: '0x0', data: data };
      setMsg(msgId, tr('在钱包中确认（仅 BNB gas，约 0.00001 BNB）…', 'Confirm in wallet (BNB gas only, ~0.00001 BNB)…'));
      return sendTx(tx, 500000);
    }).then(function (res) {
      return refreshAfterMint().then(function () {
        var ev = EVENTS.filter(function (e) { return e.tx === res.hash; })[0];
        var label = ev ? ('#' + ev.number + ' · ' + (LANE_NAMES[ev.lane] || '')) : '';
        setMsg(msgId, tr('✅ 免费铭文成功 ' + label + ' · 仅付 gas · ', '✅ Free inscription ' + label + ' · gas only · ') +
          '<a class="acc" target="_blank" rel="noopener" href="' + bscTx(res.hash) + '">BscScan tx ↗</a>', 'ok');
        toast(tr('✅ 铭文成功 ' + label, '✅ Inscribed ' + label));
        if (btn) btn.disabled = false;
      });
    }).catch(function (e) {
      setMsg(msgId, '❌ ' + esc(e && e.message ? e.message : String(e)), 'bad');
      if (btn) btn.disabled = false;
    });
  }

  function apiPost(path, body) {
    return fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) throw new Error(d.detail || d.message || ('HTTP ' + r.status));
        return d;
      }); });
  }

  /* ---------------- lane 1: free tweet ---------------- */
  function freeStart() {
    var handle = ($('free-x').value || '').trim().replace(/^@/, '');
    var wallet = acct || ($('free-wallet').value || '').trim();
    if (!handle) { setMsg('freeMsg', tr('填 X handle', 'Enter X handle'), 'bad'); return; }
    if (!/^0x[0-9a-fA-F]{40}$/.test(wallet)) { setMsg('freeMsg', tr('需要 BSC 钱包地址（先连接钱包）', 'Need a BSC wallet address (connect wallet first)'), 'bad'); return; }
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
      setMsg('freeMsg', tr('推文码 ' + r.code + ' · 目标大脑 line ' + r.line + ' gen ' + r.gen + ' · 发推后贴链接', 'Code ' + r.code + ' · target line ' + r.line + ' gen ' + r.gen + ' · post then paste URL'), '');
      btn.disabled = false;
    }).catch(function (e) {
      setMsg('freeMsg', '❌ ' + esc(e.message), 'bad'); btn.disabled = false;
    });
  }
  function freeCheck() {
    var url = ($('freeUrl').value || '').trim();
    if (!freeCode) { setMsg('freeMsg', tr('先生成验证推文', 'Get a verification tweet first'), 'bad'); return; }
    if (!url) { setMsg('freeMsg', tr('贴推文链接', 'Paste tweet URL'), 'bad'); return; }
    if (!acct || String(acct).toLowerCase() !== String(freeWallet).toLowerCase()) {
      setMsg('freeMsg', tr('请连接发起验证时用的钱包 ' + short(freeWallet, 6), 'Connect the wallet used at start: ' + short(freeWallet, 6)), 'bad'); return;
    }
    var btn = $('freeCheckBtn'); btn.disabled = true;
    setMsg('freeMsg', tr('验证推文（X oEmbed）…', 'Verifying tweet (X oEmbed)…'));
    apiPost('/api/free/check', { code: freeCode, tweet_url: url }).then(function (r) {
      setMsg('freeMsg', tr('✅ 推文验证通过，正在请求钱包确认（免费，仅 gas）…', '✅ Tweet verified, confirm free tx in wallet (gas only)…'), 'ok');
      return redeemVoucher(r.voucher, 'freeMsg', btn);
    }).catch(function (e) {
      setMsg('freeMsg', '❌ ' + esc(e.message), 'bad'); btn.disabled = false;
    });
  }

  /* ---------------- lane 3: agent voucher ---------------- */
  function agentRedeem() {
    var raw = ($('agentVoucherInput').value || '').trim();
    if (!raw) { setMsg('agentMsg', tr('把 AI 返回的 voucher JSON 贴进来', 'Paste the voucher JSON from your AI'), 'bad'); return; }
    var parsed;
    try { parsed = JSON.parse(raw); } catch (e) { setMsg('agentMsg', tr('JSON 解析失败', 'Invalid JSON'), 'bad'); return; }
    var v = parsed.voucher || parsed;
    redeemVoucher(v, 'agentMsg', $('agentRedeemBtn'));
  }

  /* ---------------- language + boot ---------------- */
  function applyLang() {
    var els = document.querySelectorAll('[data-z]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.innerHTML = lang() === 'en' ? el.dataset.e : el.dataset.z;
    }
    if (!acct) setWalletHtml(defaultWalletText());
    updatePaidTotal();
  }

  var prevRefresh = window.pageRefresh;
  window.pageRefresh = function () {
    if (prevRefresh) { try { prevRefresh(); } catch (e) {} }
    applyLang();
    renderGallery();
    bindCardButtons();
    if (acct) refreshMine();
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-copy-idx]') : null;
    if (b) {
      var n = Number(b.dataset.copyIdx), ev = null;
      for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].number === n) ev = EVENTS[i];
      if (ev && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ev.json).then(function () { toast(tr('已复制铭文 JSON', 'JSON copied')); });
    }
  });

  function boot() {
    applyLang();
    loadFee();
    var cb = $('insConnect'); if (cb) cb.onclick = function () { connect(); };
    var fs = $('freeStartBtn'); if (fs) fs.onclick = freeStart;
    var fc = $('freeCheckBtn'); if (fc) fc.onclick = freeCheck;
    var cp = $('freeCopyBtn'); if (cp) cp.onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText($('freeTweetText').textContent || ''); toast(tr('已复制推文', 'Tweet copied')); };
    var pq = $('paid-qty'); if (pq) pq.oninput = updatePaidTotal;
    var pb = $('paidPayBtn'); if (pb) pb.onclick = function () {
      var qty = parseInt(($('paid-qty').value || '1'), 10); if (!isFinite(qty) || qty < 1) qty = 1;
      var avail = availableBrains();
      if (!avail.length) { setMsg('paidMsg', tr('没有可刻大脑或列表还在加载', 'No available brains or list still loading'), 'bad'); return; }
      if (qty > avail.length) { setMsg('paidMsg', tr('最多可刻 ' + avail.length + ' 张（剩余未刻大脑不足）', 'Only ' + avail.length + ' un-inscribed brain(s) available'), 'bad'); return; }
      payBrains(avail.slice(0, qty), 'paidMsg', pb);
    };
    var ac = $('agentCopyMcp'); if (ac) ac.onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText('https://agentfly.xyz/mcp'); toast(tr('已复制 MCP 地址', 'MCP URL copied')); };
    var ar = $('agentRedeemBtn'); if (ar) ar.onclick = agentRedeem;
    var rb = $('insRefresh'); if (rb) rb.onclick = function () {
      rb.disabled = true;
      loadEvents(false).then(function () { renderGallery(); renderStats(); loadAllBrains(); if (acct) refreshMine(); })
        .catch(function (e) { toast(tr('刷新失败：', 'Refresh failed: ') + (e.message || e)); })
        .then(function () { rb.disabled = false; });
    };
    var arb = $('insAllRefresh'); if (arb) arb.onclick = function () { arb.disabled = true; loadAllBrains().then(function () { arb.disabled = false; }); };

    var init = function (accs) {
      if (accs && accs[0]) {
        acct = accs[0];
        var cb2 = $('insConnect'); if (cb2) cb2.textContent = tr('已连接 · 切换', 'Connected · switch');
        var fw = $('free-wallet'); if (fw) fw.value = acct;
      }
      return loadEvents(false).then(function () {
        renderStats(); renderGallery(); loadAllBrains(); if (acct) refreshMine();
      });
    };
    if (window.ethereum) {
      window.ethereum.on && window.ethereum.on('accountsChanged', function (accs) {
        acct = accs && accs[0] || null;
        var fw = $('free-wallet'); if (fw) fw.value = acct || '';
        if (acct) refreshMine(); else { setWalletHtml(defaultWalletText()); var box = $('insMyBrains'); if (box) box.innerHTML = ''; }
      });
      window.ethereum.request({ method: 'eth_accounts' }).then(init).catch(function () { return init([]); }).catch(function (e) {
        renderGallery();
        var grid = $('insGrid'); if (grid) grid.innerHTML = '<p class="ins-empty">' + tr('读取链上日志失败：', 'Failed to read logs: ') + esc(e.message || e) + '</p>';
      });
    } else {
      init([]).catch(function (e) {
        var grid = $('insGrid'); if (grid) grid.innerHTML = '<p class="ins-empty">' + tr('读取链上日志失败：', 'Failed to read logs: ') + esc(e.message || e) + '</p>';
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
