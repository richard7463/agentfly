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
  descendantsCount:   '0xf866a557', // descendantsCount(address)
  buyFood:            '0xf3fd47a0', // buyFood() payable
  food:               '0xde13725a', // food(address)
  freePool:           '0xa1862f49', // freePool()
  foodPrice:          '0xa849114a', // FOOD_PRICE()
  arenaDay:           '0x5c9302c9', // currentDay()
  arenaGetDay:        '0x65c72840', // getDay(uint256)
  arenaEnter:         '0xf3979591', // enter(bool)
  arenaEntries:       '0x9b339394', // entries(uint256,address)
  arenaEnterPrice:    '0x390ed6a6'  // ENTER_PRICE()
};

var AF_CHAINS = {
  local: {
    label: 'Anvil local', chainId: 31337, rpc: 'http://localhost:8545',
    agentId:   '0x5FbDB2315678afecb367f032d93F642f64180aa3',
    bloodline: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512',
    vault:     '0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0',
    arena:     ''                                  // not deployed locally
  },
  testnet: {
    label: 'BSC Testnet', chainId: 97, isTest: true,
    rpc: 'https://bsc-testnet-rpc.publicnode.com',
    agentId:   '0x425e8cc4d0e8110e1fe097b0aa2a24f884465508',
    bloodline: '0x9112046e35d17807a8a2921adc80f5ac6aa053ea',
    vault:     '',
    arena:     '0x34c2bffbdaf0ee6bc13533c38e642bd9dcbb2cdb'
  },
  mainnet: {
    label: 'BSC Mainnet', chainId: 56,
    rpc: 'https://bsc.blockrazor.xyz',
    // The one true external binding: official SPACE ID Agent ID registry (.ai)
    agentId:   '0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F',
    bloodline: '0x3ffbB26b18fBbabFDDf6028604855B397687C573',
    vault:     '',                                       // not deployed on mainnet
    arena:     '0x4c43dCafE9811D110111BE281961C0bfA8A8b91F' // daily arena v4, deployed 2026-12-01
  }
};

var afChain = AF_CHAINS.mainnet;
var afAccount = null;
var afHasAI = false;

/* ---------------- raw RPC ---------------- */
function afRpc(method, params) {
  // XHR instead of fetch: some lobby scripts install their own fetch shim.
  return new Promise(function (resolve, reject) {
    try {
      var x = new XMLHttpRequest();
      x.open('POST', afChain.rpc, true);
      x.setRequestHeader('Content-Type', 'application/json');
      x.timeout = 15000;
      x.onload = function () {
        try { resolve(JSON.parse(x.responseText)); } catch (e) { reject(new Error('bad json')); }
      };
      x.onerror = function () { reject(new Error('rpc network error')); };
      x.ontimeout = function () { reject(new Error('rpc timeout')); };
      x.send(JSON.stringify({ jsonrpc: '2.0', id: Date.now() % 1e9, method: method, params: params }));
    } catch (e) { reject(e); }
  }).then(function (j) {
    if (j && j.error) throw new Error(j.error.message || 'RPC error');
    return j ? j.result : undefined;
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
  var vb = document.getElementById('vaultBlock');
  if (vb) vb.style.display = (afChain.vault && afAccount) ? 'block' : 'none';
  if (afChain.vault && afAccount) vaultRefresh();
  var fb = document.getElementById('foodBlock');
  if (fb) fb.style.display = (afChain.arena && afAccount) ? 'block' : 'none';
  if (afChain.arena && afAccount) afFoodRefresh();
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
    var have = Number(await afChainGen());
    var gen = have + 1;
    // Arena-linked chains: gen-1 must be the naive START_TABLE, later brains only come from a brood.
    var table = c.truthTable, safety = c.safety, utility = c.utility, tags = c.tags;
    if (afChain.arena) {
      if (have > 0) { afSetStatus('已有果蝇：改大脑请到「血脉」页开窝三选一'); return; }
      table = 0xAAAA0000; safety = 0; utility = 0; tags = [];
    }
    // Recompute the netlist hash at the CHAIN generation (not the sandbox gen)
    // so the on-chain digest is internally consistent — same engine, same keccak.
    var chainNetlist = computeNetlistHash(table, gen, tags);
    var parentA = (state.parent && state.parent.kind === 'fork') ? state.parent.addr : AF_ZERO;
    var parentB = AF_ZERO;

    var data = AF_ABI.commitGeneration
      + chainNetlist.slice(2)
      + afHexUint(table)
      + afHexUint(safety)
      + afHexUint(utility)
      + afHexAddr(parentA)
      + afHexAddr(parentB);

    afSetStatus(t('chain_sent', { hash: '' }));
    var tx = { from: afAccount, to: afChain.bloodline, value: '0x0', data: data };
    tx.gas = await afEstimateGas(tx);
    var hash = await window.ethereum.request({
      method: 'eth_sendTransaction',
      params: [tx]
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

/* Wallets auto-estimate gas, but not all of them do it well (and anvil's
   unlocked eth_sendTransaction does not). Always estimate + 1.5x buffer. */
async function afEstimateGas(tx) {
  try {
    var est = await window.ethereum.request({ method: 'eth_estimateGas', params: [tx] });
    if (est) return '0x' + ((BigInt(est) * 3n) / 2n).toString(16);
  } catch (e) { /* fall back below */ }
  return '0x' + (400000).toString(16);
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

/* ================================================================
   Vault: the trading execution layer (spend / ask / shield)
   Result of every spend is decoded from the tx RECEIPT LOGS:
   Spent / AskPending / ShieldRecorded are the on-chain truth.
   ================================================================ */
AF_ABI.vaultDeposit = '0xd0e30db0';        // deposit()
AF_ABI.vaultWithdraw = '0x2e1a7d4d';       // withdraw(uint256)
AF_ABI.vaultSpend = '0xaf7d6ca3';          // spend(address,uint256)
AF_ABI.vaultConfirmAsk = '0xab732e77';     // confirmAsk()
AF_ABI.vaultSetDailyBudget = '0x09dd7c24'; // setDailyBudget(uint256)
AF_ABI.vaultSetAllowlist = '0xb12527f8';   // setAllowlist(address,bool)
AF_ABI.vaultSetKillSwitch = '0x9213bda7'; // setKillSwitch(bool)
AF_ABI.vaultAvailableBudget = '0x5212157c'; // availableBudget(address)
AF_ABI.vaultBalanceOf = '0x70a08231';      // balanceOf(address)

var AF_EVENTS = {
  deposited: '0x2da466a7b24304f47e87fa2e1e5a81b9831ce54fec19055ce277ca2f39ba42c4',
  withdrawn: '0x7084f5476618d8e60b11ef0d7d3f06914655adb8793e28ff7f018d4c76d505d5',
  spent: '0xb6fcbccd5478e3a77240af2cb16b883d02655853f667c2750f7c9c60073c9637',
  ask: '0x999905cfb27a4f0284d3fbbaf2e08c68849bc4cf2c67abe35f011348a34b34c5',
  shield: '0x09d19ae7557b3c385fbc4b277ad3d46fcf399a570b853e5dc41e7df46b9c781a'
};

/* Demo recipients: funded anvil accounts (local-chain demo only) */
var AF_COFFEE = '0x70997970C51812dc3A010C7d01b50e0d17dc79C8';
var AF_STRANGER = '0x3C44CdDdB6a900fa2b585dd8c842F07254a53735';
var afKill = false;

function afEthToWei(v) { return BigInt(Math.round(parseFloat(v) * 1e18)); }
function afHexWei(v) { return '0x' + BigInt(v).toString(16); }
function afBitsStr(bits) {
  return 'lc4:' + (bits & 1) + ' lplc2:' + ((bits >> 1) & 1) + ' mush:' + ((bits >> 2) & 1) + ' kill:' + ((bits >> 3) & 1);
}
function afVaultSet(txt) { var el = document.getElementById('vaultStatus'); if (el) el.textContent = txt; }

async function afVaultTx(data, valueHex) {
  var tx = { from: afAccount, to: afChain.vault, value: valueHex || '0x0', data: data };
  tx.gas = await afEstimateGas(tx);
  var hash = await window.ethereum.request({ method: 'eth_sendTransaction', params: [tx] });
  var rc = await afPollReceipt(hash);
  if (rc.status !== '0x1') throw new Error('tx reverted');
  return rc;
}

function afDecodeVaultLogs(rc) {
  var info = '';
  for (var i = 0; i < rc.logs.length; i++) {
    var lg = rc.logs[i];
    var d = (lg.data || '0x').slice(2);
    if (lg.topics[0] === AF_EVENTS.spent) {
      var bits = parseInt(d.slice(64, 128), 16);
      info = t('vault_res_allow', { bits: afBitsStr(bits) });
    } else if (lg.topics[0] === AF_EVENTS.ask) {
      var bits2 = parseInt(d.slice(64, 128), 16);
      info = t('vault_res_ask', { bits: afBitsStr(bits2) });
    } else if (lg.topics[0] === AF_EVENTS.shield) {
      var bits3 = parseInt(d.slice(0, 64), 16);
      info = t('vault_res_deny', { bits: afBitsStr(bits3) });
      window.dispatchEvent(new Event('agentfly:shield'));
    }
  }
  return info;
}

async function vaultRefresh() {
  if (!afAccount || !afChain.vault) return;
  try {
    var bal = afUint(await afCall(afChain.vault, AF_ABI.vaultBalanceOf + afHexAddr(afAccount)));
    var avail = afUint(await afCall(afChain.vault, AF_ABI.vaultAvailableBudget + afHexAddr(afAccount)));
    var el = document.getElementById('vaultBal');
    if (el) el.textContent = t('vault_state', {
      bal: (Number(bal) / 1e18).toFixed(4),
      avail: (Number(avail) / 1e18).toFixed(4)
    });
  } catch (e) { /* vault not configured on this chain */ }
}

async function vaultDeposit() {
  try { await afVaultTx(AF_ABI.vaultDeposit, afHexWei(afEthToWei('0.05'))); afVaultSet(t('vault_done_deposit')); await vaultRefresh(); }
  catch (e) { afVaultSet(t('chain_fail', { err: e.message })); }
}
async function vaultSetBudget() {
  try { await afVaultTx(AF_ABI.vaultSetDailyBudget + afHexUint(afEthToWei('0.01'))); afVaultSet(t('vault_done_budget')); await vaultRefresh(); }
  catch (e) { afVaultSet(t('chain_fail', { err: e.message })); }
}
async function vaultAllowCoffee() {
  try { await afVaultTx(AF_ABI.vaultSetAllowlist + afHexAddr(AF_COFFEE) + afHexUint(1)); afVaultSet(t('vault_done_allow')); await vaultRefresh(); }
  catch (e) { afVaultSet(t('chain_fail', { err: e.message })); }
}
async function vaultSetKill() {
  afKill = !afKill;
  try { await afVaultTx(AF_ABI.vaultSetKillSwitch + afHexUint(afKill ? 1 : 0)); afVaultSet(t('vault_done_kill', { state: afKill ? 'ON' : 'OFF' })); await vaultRefresh(); }
  catch (e) { afVaultSet(t('chain_fail', { err: e.message })); }
}
async function vaultWithdrawAll() {
  try {
    var bal = afUint(await afCall(afChain.vault, AF_ABI.vaultBalanceOf + afHexAddr(afAccount)));
    if (bal > 0n) await afVaultTx(AF_ABI.vaultWithdraw + afHexUint(bal));
    afVaultSet(t('vault_done_withdraw'));
    await vaultRefresh();
  } catch (e) { afVaultSet(t('chain_fail', { err: e.message })); }
}
async function vaultSpend() {
  if (!afAccount) { afVaultSet(t('chain_connect_first')); return; }
  if (!afChain.vault) { afVaultSet(t('chain_not_deployed')); return; }
  var sel = document.getElementById('vaultTarget');
  var to = (sel && sel.value === 'coffee') ? AF_COFFEE : AF_STRANGER;
  var amt = afEthToWei(document.getElementById('vaultAmount') ? document.getElementById('vaultAmount').value : '0.001');
  try {
    afVaultSet(t('vault_sending'));
    var rc = await afVaultTx(AF_ABI.vaultSpend + afHexAddr(to) + afHexUint(amt));
    afVaultSet(afDecodeVaultLogs(rc) || t('vault_noevent'));
    await vaultRefresh();
  } catch (e) { afVaultSet(t('chain_fail', { err: e.message })); }
}
async function vaultConfirm() {
  try {
    var rc = await afVaultTx(AF_ABI.vaultConfirmAsk);
    afVaultSet(afDecodeVaultLogs(rc) || t('vault_noevent'));
    await vaultRefresh();
  } catch (e) { afVaultSet(t('chain_fail', { err: e.message })); }
}

/* ---------------- food / paid loop ---------------- */
function afFoodSet(txt) { var el = document.getElementById('foodStatus'); if (el) el.textContent = txt; }

async function afFoodRefresh() {
  if (!afAccount || !afChain.arena) return;
  try {
    var food = afUint(await afCall(afChain.arena, AF_ABI.food + afHexAddr(afAccount)));
    var pool = afUint(await afCall(afChain.arena, AF_ABI.freePool));
    var price = afUint(await afCall(afChain.arena, AF_ABI.foodPrice));
    var fEl = document.getElementById('afFoodOnChain');
    if (fEl) fEl.textContent = food.toString();
    var pEl = document.getElementById('afPoolOnChain');
    if (pEl) pEl.textContent = (Number(pool) / 1e18).toFixed(6);
    var prEl = document.getElementById('afFoodPrice');
    if (prEl) prEl.textContent = (Number(price) / 1e18).toFixed(6);
  } catch (e) { /* arena not configured on this chain */ }
}

async function afPoolOnly() {
  if (!afChain.arena) return;
  try {
    var pool = afUint(await afCall(afChain.arena, AF_ABI.freePool));
    var el = document.getElementById('afPoolGlobal');
    if (el) el.textContent = (Number(pool) / 1e18).toFixed(6);
  } catch (e) { /* arena not configured */ }
}

async function afBuyFood() {
  if (!afAccount) { afFoodSet(t('chain_connect_first')); return; }
  if (!afChain.arena) { afFoodSet(t('chain_not_deployed')); return; }
  if (!afHasAI) { afFoodSet(t('food_need_ai')); return; }
  try {
    var price = afUint(await afCall(afChain.arena, AF_ABI.foodPrice));
    var tx = { from: afAccount, to: afChain.arena, value: afHexWei(price), data: AF_ABI.buyFood };
    tx.gas = await afEstimateGas(tx);
    afFoodSet(t('food_sending'));
    var hash = await window.ethereum.request({ method: 'eth_sendTransaction', params: [tx] });
    afFoodSet(t('chain_sent', { hash: hash }));
    var rc = await afPollReceipt(hash);
    if (rc.status !== '0x1') throw new Error('tx reverted');
    afFoodSet(t('food_done'));
    await afFoodRefresh();
  } catch (e) { afFoodSet(t('chain_fail', { err: e.message })); }
}

/* ---- 刷新后自动恢复钱包连接状态 ---- */
setTimeout(function () {
  if (!window.ethereum || !window.ethereum.request) return;
  window.ethereum.request({ method: 'eth_accounts' }).then(function (accs) {
    if (accs && accs[0]) {
      afAccount = accs[0];
      if (typeof afClaimRefresh === 'function') afClaimRefresh();
      if (typeof afNavWalletSync === 'function') afNavWalletSync();
      if (typeof window.__afLoadChain === 'function') window.__afLoadChain(afAccount);
      if (typeof afRefreshChainStatus === 'function') afRefreshChainStatus();
    }
  }).catch(function () {});
}, 0);
window.ethereum && window.ethereum.on && window.ethereum.on('accountsChanged', function (accs) {
  afAccount = (accs && accs[0]) || null;
  if (typeof afClaimRefresh === 'function') afClaimRefresh();
  if (typeof afNavWalletSync === 'function') afNavWalletSync();
  if (afAccount && typeof window.__afLoadChain === 'function') window.__afLoadChain(afAccount);
});
