/* ================================================================
   AgentFly web3 layer — zero dependencies
   Raw JSON-RPC (eth_call) + EIP-1193 wallet (eth_sendTransaction).
   ABI selectors verified via `cast sig` against the Foundry sources.
   ================================================================ */

var AF_ZERO = '0x0000000000000000000000000000000000000000';

var AF_ABI = {
  agentIdBalanceOf:   '0x70a08231', // balanceOf(address)
  commitGeneration:   '0xe7043e02', // commitGeneration(bytes32,uint32,uint16,uint16,address,address)
  simulateDecision:   '0xa423d3d1', // simulateDecision(address,uint8)
  getGenerationCount: '0x565933e8', // getGenerationCount(address)
  tokenOf:            '0x42ec38e2', // tokenOf(address)
  tokenURI:           '0xc87b56dd', // tokenURI(uint256)
  totalBloodlines:    '0xfe049b0d', // totalBloodlines()
  descendantsCount:   '0xf866a557'  // descendantsCount(address)
};

var AF_CHAINS = {
  local: {
    label: 'Anvil local', chainId: 31337, rpc: 'http://localhost:8545',
    agentId:   '0x5FbDB2315678afecb367f032d93F642f64180aa3',
    bloodline: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512',
    vault:     '0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0'
  },
  testnet: {
    label: 'BSC Testnet', chainId: 97,
    rpc: 'https://data-seed-prebsc-1-s1.binance.org:8545',
    agentId: AF_ZERO, bloodline: '', vault: ''   // fill after testnet deploy
  },
  mainnet: {
    label: 'BSC Mainnet', chainId: 56,
    rpc: 'https://bsc-dataseed.binance.org',
    // The one true external binding: official SPACE ID Agent ID registry (.ai)
    agentId:   '0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F',
    bloodline: '', vault: ''                      // fill after mainnet deploy
  }
};

var afChain = AF_CHAINS.local;
var afAccount = null;
var afHasAI = false;

/* ---------------- raw RPC ---------------- */
function afRpc(method, params) {
  return fetch(afChain.rpc, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: Date.now() % 1e9, method: method, params: params })
  }).then(function (r) { return r.json(); }).then(function (j) {
    if (j.error) throw new Error(j.error.message || 'RPC error');
    return j.result;
  });
}
function afCall(to, data) { return afRpc('eth_call', [{ to: to, data: data }, 'latest']); }

/* ---------------- ABI encode/decode ---------------- */
function afHexAddr(a) { return a.toLowerCase().replace('0x', '').padStart(64, '0'); }
function afHexUint(v) { return BigInt(v).toString(16).padStart(64, '0'); }
function afUint(hex) { return BigInt(hex && hex !== '0x' ? hex : '0x0'); }
function afStr(hex) {
  var b = hex.slice(2);
  var off = parseInt(b.slice(0, 64), 16) * 2;
  var len = parseInt(b.slice(off, off + 64), 16);
  var data = b.slice(off + 64, off + 64 + len * 2);
  var out = '';
  for (var i = 0; i < data.length; i += 2) out += String.fromCharCode(parseInt(data.substr(i, 2), 16));
  return out;
}

/* ---------------- chain reads ---------------- */
async function afHasAgentID(addr) {
  var res = await afCall(afChain.agentId, AF_ABI.agentIdBalanceOf + afHexAddr(addr));
  return afUint(res) > 0n;
}
async function afChainGen() {
  var res = await afCall(afChain.bloodline, AF_ABI.getGenerationCount + afHexAddr(afAccount));
  return afUint(res);
}

/* ---------------- UI helpers ---------------- */
function afSetStatus(txt) {
  var el = document.getElementById('chainStatus');
  if (el) el.textContent = txt;
}
async function afRefreshChainStatus() {
  if (!afAccount) { afSetStatus(t('chain_off')); return; }
  afSetStatus(t('chain_connected', { addr: shortHex(afAccount, 6, 4) }) + ' · ' + t('chain_checking'));
  try {
    afHasAI = await afHasAgentID(afAccount);
    afSetStatus(t('chain_connected', { addr: shortHex(afAccount, 6, 4) }) + ' · ' +
      (afHasAI ? t('chain_has_ai') : t('chain_no_ai')));
  } catch (e) {
    afHasAI = false;
    afSetStatus(t('chain_fail', { err: e.message }));
  }
  var ob = document.getElementById('chainOnboard');
  if (ob) ob.style.display = 'block';
}
function afSwitchChain(v) {
  afChain = AF_CHAINS[v];
  if (afAccount) afRefreshChainStatus(); else afSetStatus(t('chain_off'));
}

/* ---------------- wallet ---------------- */
async function connectWallet() {
  if (!window.ethereum) { afSetStatus(t('chain_no_wallet')); return; }
  try {
    var acc = await window.ethereum.request({ method: 'eth_requestAccounts' });
    afAccount = acc[0];
    var cid = await window.ethereum.request({ method: 'eth_chainId' });
    var want = '0x' + afChain.chainId.toString(16);
    if (parseInt(cid, 16) !== afChain.chainId) {
      afSetStatus(t('chain_connected', { addr: shortHex(afAccount, 6, 4) }) + ' · ' +
        t('chain_chain_mismatch', { have: parseInt(cid, 16), want: afChain.chainId }));
    }
    await afRefreshChainStatus();
  } catch (e) {
    afSetStatus(t('chain_fail', { err: e.message }));
  }
}

/* ---------------- commit: sandbox champion -> real chain ---------------- */
async function commitOnChain() {
  if (!afAccount) { afSetStatus(t('chain_connect_first')); return; }
  if (!afChain.bloodline) { afSetStatus(t('chain_not_deployed')); return; }
  var c = currentChampion();
  if (!c) { showToast('chain_no_champ'); afSetStatus(t('chain_no_champ')); return; }
  if (!afHasAI) { afSetStatus(t('chain_no_ai')); return; } // never fire a doomed tx (QA rule 1)

  try {
    var gen = Number(await afChainGen()) + 1;
    // Recompute the netlist hash at the CHAIN generation (not the sandbox gen)
    // so the on-chain digest is internally consistent — same engine, same keccak.
    var chainNetlist = computeNetlistHash(c.truthTable, gen, c.tags);
    var parentA = (state.parent && state.parent.kind === 'fork') ? state.parent.addr : AF_ZERO;
    var parentB = AF_ZERO;

    var data = AF_ABI.commitGeneration
      + chainNetlist.slice(2)
      + afHexUint(c.truthTable)
      + afHexUint(c.safety)
      + afHexUint(c.utility)
      + afHexAddr(parentA)
      + afHexAddr(parentB);

    afSetStatus(t('chain_sent', { hash: '' }));
    var hash = await window.ethereum.request({
      method: 'eth_sendTransaction',
      params: [{ from: afAccount, to: afChain.bloodline, value: '0x0', data: data }]
    });
    afSetStatus(t('chain_sent', { hash: shortHex(hash, 10, 8) }));

    var rc = await afPollReceipt(hash);
    if (rc.status !== '0x1') throw new Error('tx reverted');
    await afRenderBadge();
    afSetStatus(t('chain_connected', { addr: shortHex(afAccount, 6, 4) }) + ' · ' +
      t('chain_success', { gen: gen }));
  } catch (e) {
    afSetStatus(t('chain_fail', { err: e.message }));
  }
}

async function afPollReceipt(hash) {
  for (var i = 0; i < 40; i++) {
    var rc = await afRpc('eth_getTransactionReceipt', [hash]);
    if (rc) return rc;
    await new Promise(function (r) { setTimeout(r, 1200); });
  }
  throw new Error('receipt timeout');
}

/* ---------------- on-chain badge ---------------- */
async function afRenderBadge() {
  var tok = afUint(await afCall(afChain.bloodline, AF_ABI.tokenOf + afHexAddr(afAccount)));
  if (tok === 0n) return null;
  var uri = afStr(await afCall(afChain.bloodline, AF_ABI.tokenURI + afHexUint(tok)));
  var b64 = uri.slice(uri.indexOf(',') + 1);
  var bin = atob(b64);
  var meta = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, function (ch) { return ch.charCodeAt(0); })));
  var box = document.getElementById('chainBadge');
  if (box && meta.image) {
    box.innerHTML = '<img alt="AgentFly on-chain soulbound badge" style="width:100%;max-width:260px;display:block;margin:0 auto;border-radius:16px;border:1px solid var(--border)" src="' + meta.image + '">';
  }
  return meta;
}
