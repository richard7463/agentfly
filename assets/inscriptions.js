/* AgentFly · AGENTFLY-20 brain inscriptions on BNB Chain */
(function () {
  'use strict';

  var CFG = {
    chainId: 56,
    rpc: ['https://bsc-rpc.publicnode.com', 'https://bsc-dataseed.binance.org', 'https://bsc.blockrazor.xyz'],
    bloodline: '0x3ffbB26b18fBbabFDDf6028604855B397687C573',
    brains: '0xa5687AD1F565bbd5e03c97A63B2a1Aa57f71eC98',
    deployBlock: 141165720,
    selInscribe: '0x2c631119',   // inscribe(uint256,uint32,bytes)
    selPreview: '0x9217dd6d',    // preview(uint256,uint32)
    selLineOf: '0x82a4c7ff',     // lineOf(address)
    selGenCount: '0xebed60e3',   // lineGenerationCount(uint256)
    selKeeperOf: '0xa1735825',   // keeperOf(uint256)
    selLineBrain: '0x167e4c57',  // lineBrain(uint256,uint32)
    selTotal: '0xfa7047b6',      // totalInscribed()
    selTotalSupply: '0x18160ddd', // totalSupply()
    selFee: '0xddca3f43',         // fee()
    topic: '0x1c527ee06d0f1f51f2026b26406a0418ef4a7f6c729b240b37b72247b79926a8'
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
  var hexU32 = function (v) { return hexUint(v); };
  var rpcIdx = 0;

  function rpc(method, params) {
    var lastErr;
    var tryOne = function (i) {
      if (i >= CFG.rpc.length) return Promise.reject(lastErr || new Error('rpc failed'));
      var url = CFG.rpc[(rpcIdx + i) % CFG.rpc.length];
      return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
  function feeBtnText() { return tr('付费刻成铭文', 'Inscribe (paid)') + ' · ' + feeBnb() + ' BNB + gas'; }
  function loadFee() {
    if (!contractReady()) return Promise.resolve();
    return call(CFG.brains, CFG.selFee).then(function (r) {
      if (r) { var v = BigInt(r); if (v > 0n) FEE_WEI = v; }
    }).catch(function () {});
  }

  /* ---------------- event log parsing ---------------- */
  var EVENTS = [];
  var eventsByBrain = {};
  var eventsLoading = false;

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

  function parseLog(l) {
    var d = l.data.slice(2);
    var word = function (i) { return d.slice(i * 64, (i + 1) * 64); };
    var off = Number(BigInt('0x' + word(6))) * 2;
    var len = Number(BigInt('0x' + d.slice(off, off + 64)));
    return {
      number: Number(BigInt(l.topics[1])),
      line: Number(BigInt(l.topics[2])),
      gen: Number(BigInt(l.topics[3])),
      keeper: '0x' + word(0).slice(24),
      inscriber: '0x' + word(1).slice(24),
      table: Number(BigInt('0x' + word(2))),
      netlist: '0x' + word(3),
      brainHash: '0x' + word(4),
      inscriptionHash: '0x' + word(5),
      json: hexUtf8(d.slice(off + 64, off + 64 + len * 2)),
      tx: l.transactionHash,
      block: parseInt(l.blockNumber, 16)
    };
  }

  function encodeInscribe(line, gen, payload) {
    var strHex = utf8Hex(payload);
    var len = strHex.length / 2;
    var padded = strHex + '0'.repeat((64 - (strHex.length % 64)) % 64);
    return CFG.selInscribe + hexUint(line) + hexUint(gen) + hexUint(96) + hexUint(len) + padded;
  }

  function fetchPreview(line, gen) {
    return call(CFG.brains, CFG.selPreview + hexUint(line) + hexUint(gen)).then(function (r) {
      var s = decodeAbiString(r);
      if (!s || s.indexOf('"agentfly-20"') < 0) throw new Error('preview failed');
      return s;
    });
  }

  function cacheKey() { return 'af-ins-ledger-v1:' + CFG.brains; }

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
              address: CFG.brains,
              fromBlock: '0x' + fromB.toString(16),
              toBlock: '0x' + toB.toString(16),
              topics: [CFG.topic]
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
          if (seen[k]) return false;
          seen[k] = true;
          return true;
        });
        events.sort(function (a, b) { return a.number - b.number; });
        try {
          localStorage.setItem(cacheKey(), JSON.stringify({ contract: CFG.brains, lastBlock: head, events: events }));
        } catch (e) {}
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
  function cssCell(t, i) {
    var a = (t >>> (i * 2)) & 3;
    if (a > 2) a = 2;
    return '<div class="ins-cell c' + a + '" title="state ' + i + ' · ' + ['ALLOW', 'ASK', 'DENY'][a] + '">' + i + ' ' + ['A', 'Q', 'D'][a] + '</div>';
  }
  function tableGrid(t) {
    var out = '<div class="ins-brain">';
    for (var i = 0; i < 16; i++) out += cssCell(t, i);
    return out + '</div>';
  }
  function bscTx(tx) { return 'https://bscscan.com/tx/' + tx; }
  function bscAddr(a) { return 'https://bscscan.com/address/' + a; }
  function fmtTable(t) { return '0x' + (t >>> 0).toString(16).toUpperCase().padStart(8, '0'); }

  function cardHtml(e, fresh) {
    return '<div class="ins-card' + (fresh ? ' fresh' : '') + '" id="ins-card-' + e.number + '">' +
      '<div class="ins-card-top"><span class="ins-num">INSCRIPTION #' + String(e.number).padStart(3, '0') + '</span>' +
      '<span class="ins-line">LINE ' + e.line + ' · GEN ' + e.gen + '</span></div>' +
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
    var grid = $('insGrid');
    if (!grid) return;
    if (!contractReady()) {
      grid.innerHTML = '<p class="ins-empty">' + tr('大脑铭文合约尚未部署（等待主网部署地址）。', 'The brain inscription contract is not deployed yet.') + '</p>';
      return;
    }
    if (eventsLoading && !EVENTS.length) {
      grid.innerHTML = '<p class="ins-empty">' + tr('读取链上日志中…', 'Reading on-chain logs…') + '</p>';
      return;
    }
    if (!EVENTS.length) {
      grid.innerHTML = '<p class="ins-empty">' + tr('还没有大脑被刻成铭文 —— 连接钱包，成为第一颗。', 'No brain inscribed yet — connect a wallet and be the first.') + '</p>';
      return;
    }
    grid.innerHTML = EVENTS.slice().reverse().map(function (e) { return cardHtml(e, false); }).join('');
  }

  function renderStats() {
    var el = $('insCount');
    if (!el) return;
    if (!contractReady()) { el.textContent = '—'; return; }
    call(CFG.brains, CFG.selTotal).then(function (r) {
      el.textContent = Number(BigInt(r || '0x0'));
    }).catch(function () { el.textContent = String(EVENTS.length); });
  }

  function flyBrainCardHtml(c) {
    var done = eventsByBrain[c.line + ':' + c.gen];
    var action = done
      ? '<a href="#ins-card-' + done.number + '">' + tr('已刻为铭文 #', 'Inscribed as #') + String(done.number).padStart(3, '0') + ' ✓</a>'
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
    var box = $('insAllBrains');
    if (!box) return Promise.resolve();
    if (!contractReady()) { box.innerHTML = '<p class="ins-empty">' + tr('合约尚未部署', 'Contract not deployed yet') + '</p>'; return Promise.resolve(); }
    box.innerHTML = '<p class="ins-empty">' + tr('读取链上果蝇中…', 'Reading on-chain flies…') + '</p>';
    return call(CFG.bloodline, CFG.selTotalSupply).then(function (r) {
      var total = Number(BigInt(r || '0x0'));
      var lines = [];
      for (var i = 1; i <= total; i++) lines.push(i);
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
      var ws = [];
      for (var w = 0; w < 6; w++) ws.push(worker());
      return Promise.all(ws).then(function () { return out; });
    }).then(function (cards) {
      if (!cards.length) { box.innerHTML = '<p class="ins-empty">' + tr('链上还没有大脑', 'No brains on chain yet') + '</p>'; return; }
      cards.sort(function (a, b) { return a.line - b.line || a.gen - b.gen; });
      box.innerHTML = cards.map(flyBrainCardHtml).join('');
      bindInscribeButtons();
    }).catch(function (e) {
      box.innerHTML = '<p class="ins-empty">' + tr('读取失败：', 'Read failed: ') + esc(e.message || e) + '</p>';
    });
  }

  /* ---------------- wallet + my fly ---------------- */
  var acct = null;
  var myStatus = { cls: '', msg: '' };

  function setWalletHtml(html) { var w = $('insWallet'); if (w) w.innerHTML = html; }
  function defaultWalletText() {
    return tr('还没有连接钱包。连接后可以查看你血脉里的每一代大脑，并选任意一代刻成 AGENTFLY-20 铭文（付费 lane：' + feeLabel() + ' + gas）。',
      'Wallet not connected. Connect to see every generation in your bloodline and inscribe any of them as an AGENTFLY-20 inscription (paid lane: ' + feeLabel() + ' + gas).');
  }

  function switchToBsc() {
    return window.ethereum.request({ method: 'eth_chainId' }).then(function (cid) {
      if (parseInt(cid, 16) === CFG.chainId) return;
      return window.ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0x38' }] })
        .catch(function () {
          return window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: '0x38', chainName: 'BNB Smart Chain',
              nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
              rpcUrls: ['https://bsc-dataseed.binance.org'],
              blockExplorerUrls: ['https://bscscan.com']
            }]
          });
        });
    });
  }

  function connect() {
    if (!window.ethereum) {
      setWalletHtml(tr('没有检测到钱包。请安装 MetaMask / 币安钱包，或使用币安 App 的 Agentic Wallet 打开。',
        'No wallet detected. Install MetaMask / Binance Wallet, or open inside the Binance App Agentic Wallet.'));
      return;
    }
    setWalletHtml(tr('连接钱包中…', 'Connecting wallet…'));
    window.ethereum.request({ method: 'eth_requestAccounts' }).then(function (accs) {
      acct = accs && accs[0];
      return switchToBsc();
    }).then(function () {
      var b = $('insConnect');
      if (b) { b.textContent = tr('已连接 · 切换', 'Connected · switch'); }
      return refreshMine();
    }).catch(function (e) {
      setWalletHtml(esc(e && e.message ? e.message : String(e)));
    });
  }

  function decodeBrain(hex) {
    var d = (hex || '').replace(/^0x/, '').padEnd(8 * 64, '0');
    var w = function (i) { return d.slice(i * 64, (i + 1) * 64); };
    return {
      parentHash: '0x' + w(0),
      netlistHash: '0x' + w(1),
      table: Number(BigInt('0x' + w(2))),
      gen: Number(BigInt('0x' + w(3))),
      safety: Number(BigInt('0x' + w(4))),
      utility: Number(BigInt('0x' + w(5))),
      ts: Number(BigInt('0x' + w(6))),
      keeper: '0x' + w(7).slice(24)
    };
  }

  function refreshMine() {
    var box = $('insMyBrains');
    if (!box) return Promise.resolve();
    if (!acct) { setWalletHtml(defaultWalletText()); box.innerHTML = ''; return Promise.resolve(); }
    if (!contractReady()) {
      setWalletHtml(tr('已连接 <b>' + esc(short(acct, 6)) + '</b>，但铭文合约尚未部署。', 'Connected <b>' + esc(short(acct, 6)) + '</b>, but the inscription contract is not deployed yet.'));
      box.innerHTML = '';
      return Promise.resolve();
    }
    box.innerHTML = '<p class="ins-empty">' + tr('读取你的血脉…', 'Reading your bloodline…') + '</p>';
    return call(CFG.bloodline, CFG.selLineOf + hexAddr(acct)).then(function (r) {
      var line = Number(BigInt(r || '0x0'));
      if (!line) {
        setWalletHtml(tr('钱包 <b>' + esc(short(acct, 6)) + '</b> 还没有果蝇。先去 <a href="index.html" style="color:var(--gfp)">领养一只</a>，再回来把它的脑刻成铭文。',
          'Wallet <b>' + esc(short(acct, 6)) + '</b> has no fly yet. <a href="index.html" style="color:var(--gfp)">Claim one first</a>, then come back to inscribe its brain.'));
        box.innerHTML = '';
        return;
      }
      return Promise.all([
        call(CFG.bloodline, CFG.selGenCount + hexUint(line)),
        call(CFG.bloodline, CFG.selKeeperOf + hexUint(line))
      ]).then(function (rs) {
        var count = Number(BigInt(rs[0] || '0x0'));
        var keeper = '0x' + (rs[1] || '').replace(/^0x/, '').slice(24).padStart(40, '0');
        if (!count) {
          setWalletHtml(tr('钱包 <b>' + esc(short(acct, 6)) + '</b> 持有 Line #' + line + '，但这条血脉还没有上链的大脑（先孵化/提交一代）。',
            'Wallet <b>' + esc(short(acct, 6)) + '</b> holds Line #' + line + ', but it has no brain committed yet.'));
          box.innerHTML = '';
          return;
        }
        setWalletHtml(tr('已连接 <b>' + esc(short(acct, 6)) + '</b> · 血脉 <b>Line #' + line + '</b>（keeper ' + esc(short(keeper, 4)) + '）· 链上共 <b>' + count + '</b> 代大脑',
          'Connected <b>' + esc(short(acct, 6)) + '</b> · bloodline <b>Line #' + line + '</b> (keeper ' + esc(short(keeper, 4)) + ') · <b>' + count + '</b> generation brain(s) on chain') +
          '<div class="ins-status" id="insStatus"></div>');
        var gens = [];
        for (var g = count; g >= 1 && g >= count - 23; g--) gens.push(g);
        var chain = Promise.resolve();
        var cards = [];
        gens.forEach(function (gen) {
          chain = chain.then(function () {
            return call(CFG.bloodline, CFG.selLineBrain + hexUint(line) + hexUint(gen)).then(function (br) {
              cards.push({ line: line, gen: gen, b: decodeBrain(br) });
            }).catch(function () { /* skip broken read */ });
          });
        });
        return chain.then(function () {
          box.innerHTML = cards.map(function (c) {
            var done = eventsByBrain[c.line + ':' + c.gen];
            var action = done
              ? '<a href="#ins-card-' + done.number + '">' + tr('已刻为铭文 #', 'Inscribed as #') + String(done.number).padStart(3, '0') + ' ✓</a>'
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
          }).join('');
          bindInscribeButtons();
        });
      });
    }).catch(function (e) {
      setWalletHtml(tr('读取血脉失败：', 'Failed to read bloodline: ') + esc(e.message || e));
      box.innerHTML = '';
    });
  }

  function pollReceipt(hash) {
    var tries = 0;
    var step = function () {
      if (tries++ > 45) return Promise.reject(new Error('receipt timeout'));
      return rpc('eth_getTransactionReceipt', [hash]).then(function (rc) {
        if (rc) return rc;
        return new Promise(function (res) { setTimeout(res, 1200); }).then(step);
      });
    };
    return step();
  }

  function toast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  function setStatus(msg, cls) {
    var el = $('insStatus');
    if (el) { el.className = 'ins-status ' + (cls || ''); el.innerHTML = msg; }
    else if (msg) toast(msg.replace(/<[^>]+>/g, ''));
  }

  function inscribe(line, gen, btn) {
    if (!acct) { toast(tr('请先连接钱包', 'Connect a wallet first')); return; }
    if (!contractReady()) { toast(tr('合约尚未部署', 'Contract not deployed yet')); return; }
    if (btn) { btn.disabled = true; btn.textContent = tr('获取链上铭文…', 'Building payload…'); }
    var payload = '', tx = null;
    return Promise.all([fetchPreview(line, gen), loadFee()]).then(function (res) {
      payload = res[0];
      tx = { from: acct, to: CFG.brains, value: '0x' + FEE_WEI.toString(16), data: encodeInscribe(line, gen, payload) };
      if (btn) btn.textContent = tr('估算 gas…', 'Estimating gas…');
      if (window.ethereum) {
        return window.ethereum.request({ method: 'eth_estimateGas', params: [tx] }).then(function (est) {
          tx.gas = '0x' + ((BigInt(est) * 3n) / 2n).toString(16);
        }).catch(function () { tx.gas = '0x' + (420000).toString(16); });
      }
    }).then(function () {
      if (btn) btn.textContent = tr('在钱包中确认…', 'Confirm in wallet…');
      setStatus(tr('在钱包中确认铭文交易：' + feeLabel() + ' + gas…', 'Confirm the inscription transaction in your wallet: ' + feeLabel() + ' + gas…'));
      return window.ethereum.request({ method: 'eth_sendTransaction', params: [tx] });
    }).then(function (hash) {
      if (btn) btn.textContent = tr('等待链上确认…', 'Confirming on-chain…');
      setStatus(tr('交易已广播，等待确认… ', 'Broadcast, waiting for confirmation… ') + '<a class="mono" style="color:var(--gfp)" target="_blank" rel="noopener" href="' + bscTx(hash) + '">' + short(hash, 6) + ' ↗</a>');
      return pollReceipt(hash);
    }).then(function (rc) {
      if (rc.status !== '0x1') throw new Error('transaction reverted');
      toast(tr('铭文成功！正在刷新区块账本…', 'Inscription confirmed! Refreshing the ledger…'));
      return loadEvents(true).then(function () {
        renderGallery();
        renderStats();
        loadAllBrains();
        return refreshMine();
      }).then(function () {
        var ev = eventsByBrain[line + ':' + gen];
        if (ev) {
          setStatus(tr('铭文成功 · #', 'Inscribed successfully · #') + String(ev.number).padStart(3, '0') +
            ' · JSON 已写入 calldata 且 hash 已上链 · <a target="_blank" rel="noopener" style="color:var(--gfp)" href="' + bscTx(ev.tx) + '">BscScan ↗</a>', 'ok');
          var card = $('ins-card-' + ev.number);
          if (card) card.classList.add('fresh');
        }
      });
    }).catch(function (e) {
      var msg = (e && e.message) ? e.message : String(e);
      setStatus(tr('铭文失败：', 'Inscription failed: ') + esc(msg), 'bad');
      if (btn) { btn.disabled = false; btn.textContent = feeBtnText(); }
    });
  }

  function bindInscribeButtons() {
    var btns = document.querySelectorAll('[data-ins-line]');
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        b.onclick = function () { inscribe(Number(b.dataset.insLine), Number(b.dataset.insGen), b); };
      })(btns[i]);
    }
  }

  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast(tr('已复制铭文 JSON', 'Inscription JSON copied')); },
        function () { toast(tr('复制失败，请手动选择', 'Copy failed — select manually')); });
    } else {
      toast(tr('请手动复制', 'Please copy manually'));
    }
  }

  /* ---------------- language + boot ---------------- */
  function applyLang() {
    var els = document.querySelectorAll('[data-z]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.innerHTML = lang() === 'en' ? el.dataset.e : el.dataset.z;
    }
    if (!acct) setWalletHtml(defaultWalletText());
  }

  var prevRefresh = window.pageRefresh;
  window.pageRefresh = function () {
    if (prevRefresh) { try { prevRefresh(); } catch (e) {} }
    applyLang();
    renderGallery();
    bindInscribeButtons();
    if (acct) refreshMine();
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-copy-idx]') : null;
    if (b) {
      var n = Number(b.dataset.copyIdx);
      var ev = null;
      for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].number === n) ev = EVENTS[i];
      if (ev) copyText(ev.json);
    }
  });

  function boot() {
    applyLang();
    loadFee().then(function () { renderGallery(); loadAllBrains(); });
    var cb = $('insConnect');
    if (cb) cb.onclick = function () { if (acct) { /* reconnect / refresh */ } connect(); };
    var arb = $('insAllRefresh');
    if (arb) arb.onclick = function () { arb.disabled = true; loadAllBrains().then(function () { arb.disabled = false; }); };
    var rb = $('insRefresh');
    if (rb) rb.onclick = function () {
      rb.disabled = true;
      toast(tr('刷新链上账本…', 'Refreshing on-chain ledger…'));
      loadEvents(false).then(function () { renderGallery(); renderStats(); loadAllBrains(); if (acct) refreshMine(); })
        .catch(function (e) { toast(tr('刷新失败：', 'Refresh failed: ') + (e.message || e)); })
        .then(function () { rb.disabled = false; });
    };
    if (window.ethereum) {
      window.ethereum.on && window.ethereum.on('accountsChanged', function (accs) {
        acct = accs && accs[0] || null;
        if (acct) refreshMine(); else { setWalletHtml(defaultWalletText()); var box = $('insMyBrains'); if (box) box.innerHTML = ''; }
      });
      window.ethereum.request({ method: 'eth_accounts' }).then(function (accs) {
        if (accs && accs[0]) { acct = accs[0]; var cb2 = $('insConnect'); if (cb2) cb2.textContent = tr('已连接 · 切换', 'Connected · switch'); }
        return loadEvents(false);
      }).catch(function () { return loadEvents(false); }).then(function () {
        renderStats(); renderGallery(); bindInscribeButtons(); loadAllBrains(); if (acct) refreshMine();
      }).catch(function (e) {
        renderGallery();
        var grid = $('insGrid');
        if (grid) grid.innerHTML = '<p class="ins-empty">' + tr('读取链上日志失败：', 'Failed to read on-chain logs: ') + esc(e.message || e) + '</p>';
      });
    } else {
      loadEvents(false).then(function () {
        renderStats(); renderGallery(); loadAllBrains();
      }).catch(function (e) {
        var grid = $('insGrid');
        if (grid) grid.innerHTML = '<p class="ins-empty">' + tr('读取链上日志失败：', 'Failed to read on-chain logs: ') + esc(e.message || e) + '</p>';
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
