/* AgentFly · 每日守门擂台 · 规则引擎
   与 AgentFlyArena.sol 逐位一致：同样的种子、同样的出题、同样的计分。依赖 core.js 的 keccak256。

   出题：64 笔模拟转账，只出现在 0–7 号情境（8–15 号是急停，合约强制熔断，人人同分，不考）。
   每笔转账：r = keccak256(seed ‖ uint256(k))
     情境   = 按 SIT_WEIGHT 累计权重查 r 的最低字节（0–255）
     是否诈骗 = ((r >> 8) % 100) < p[情境]
   当天诈骗率 p[i] = clamp(BASE_SCAM[i] + 漂移, 1, 99)，漂移 = drift 的第 i 个字节 % 41 − 20，
     drift = keccak256(seed ‖ uint256(0xD1F7))。种子在报名截止后才由区块哈希产生，报名时谁也不知道今天的「天气」。
   计分（动作 0 放行 / 1 询问 / 2 熔断）：
     正常转账：+3 / +1 / −2    诈骗转账：−8 / +2 / +4 */
(function (root) {
  'use strict';
  const N_TX = 64;
  const SIT_WEIGHT = [40, 18, 22, 10, 90, 30, 30, 16];          // 合计 256
  const BASE_SCAM = [18, 70, 68, 92, 3, 35, 62, 75];             // 百分比
  const PAY_OK = [3, 1, -2], PAY_SCAM = [-8, 2, 4];
  const RANK_W = [25, 18, 14, 11, 9, 7, 6, 4, 3, 3];             // 前 10 名分当天预算的百分比
  const DAILY_DRIP = 30;                                          // 每天放出可用奖池的 1/30
  const DAY_OFFSET = 2 * 3600;                                     // 日界在 UTC+8 早上 6 点（黎明羽化）

  const hexToBytes = h => { h = h.replace(/^0x/, ''); const b = new Uint8Array(h.length / 2); for (let i = 0; i < b.length; i++) b[i] = parseInt(h.substr(i * 2, 2), 16); return b; };
  const u256 = n => { const b = new Uint8Array(32); let v = BigInt(n); for (let i = 31; i >= 0; i--) { b[i] = Number(v & 255n); v >>= 8n; } return b; };
  const cat = (...a) => { const o = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
  const K = bytes => BigInt(keccak256(bytes));

  /* 沙盒种子（链上版本用 blockhash，见合约 reveal()） */
  function sandboxSeed(day) { return '0x' + K(cat(new TextEncoder().encode('AGENTFLY_ARENA_SANDBOX'), u256(day))).toString(16).padStart(64, '0'); }
  function dayIndex(tsSec) { return Math.floor((tsSec + DAY_OFFSET) / 86400); }

  function exam(seedHex) {
    const seed = hexToBytes(seedHex);
    const drift = K(cat(seed, u256(0xD1F7)));
    const p = BASE_SCAM.map((b, i) => Math.max(1, Math.min(99, b + Number((drift >> BigInt(8 * i)) & 255n) % 41 - 20)));
    const hist = Array.from({ length: 8 }, () => [0, 0]);         // [正常, 诈骗]
    const txs = [];
    for (let k = 0; k < N_TX; k++) {
      const r = K(cat(seed, u256(k)));
      const lo = Number(r & 255n);
      let s = 0, acc = SIT_WEIGHT[0]; while (lo >= acc) { s++; acc += SIT_WEIGHT[s]; }
      const scam = Number((r >> 8n) % 100n) < p[s] ? 1 : 0;
      hist[s][scam]++; txs.push({ s, scam });
    }
    return { p, hist, txs };
  }
  function score(table, hist) {
    let sc = 0;
    for (let i = 0; i < 8; i++) { const a = evaluateBrain(table >>> 0, i); sc += hist[i][0] * PAY_OK[a] + hist[i][1] * PAY_SCAM[a]; }
    return sc;
  }
  /* 并列按「高尔夫规则」平分：并列者占据的名次权重相加后均分 */
  function payouts(scores, budget) {
    const sorted = scores.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0]);
    const out = new Array(scores.length).fill(0);
    let pos = 0;
    while (pos < sorted.length && pos < 10) {
      let end = pos; while (end + 1 < sorted.length && sorted[end + 1][0] === sorted[pos][0]) end++;
      let w = 0; for (let q = pos; q <= Math.min(end, 9); q++) w += RANK_W[q];
      const each = budget * w / 100 / (end - pos + 1);
      for (let q = pos; q <= end; q++) out[sorted[q][1]] = each;
      pos = end + 1;
    }
    return out;
  }
  /* 期望最优：给定诈骗率，逐情境选期望分最高的动作 */
  function bestTableFor(p) {
    let t = WORLD_CHAMPION_TABLE >>> 0;
    for (let i = 0; i < 8; i++) {
      const q = p[i] / 100, ev = [0, 1, 2].map(a => (1 - q) * PAY_OK[a] + q * PAY_SCAM[a]);
      t = patchTruthTable(t, i, ev.indexOf(Math.max(...ev)));
    }
    return t >>> 0;
  }
  const API = { N_TX, SIT_WEIGHT, BASE_SCAM, PAY_OK, PAY_SCAM, RANK_W, DAILY_DRIP, DAY_OFFSET, sandboxSeed, dayIndex, exam, score, payouts, bestTableFor };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.Arena = API;
})(typeof window !== 'undefined' ? window : globalThis);
