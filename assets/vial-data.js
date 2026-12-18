/* AgentFly · 果蝇瓶数据层
   链上模式：只读 eth_call / eth_getLogs，不连钱包、不签名。合约未部署时用「示例」模式（明确标注）。
   部署后只需要填 AF_LIVE 里的两个地址（与 skills/agentfly/contracts.json 保持一致）。 */
var AF_LIVE = {
  rpc: ['https://bsc.publicnode.com', 'https://bsc.blockrazor.xyz'],
  agentId: '0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F',
  bloodline: '0x3ffbB26b18fBbabFDDf6028604855B397687C573',
  arena: '0x4c43dCafE9811D110111BE281961C0bfA8A8b91F'
};
(function (root) {
  'use strict';
  const DAY_OFFSET = 2 * 3600;
  const nowS = () => Math.floor(Date.now() / 1000);
  const localDay = () => Math.floor((nowS() + DAY_OFFSET) / 86400);
  const dayStart = d => d * 86400 - DAY_OFFSET;
  const eclosionDay = ts => Math.floor((ts + DAY_OFFSET) / 86400) + 1;
  const dateOf = d => new Date(d * 86400000).toISOString().slice(5, 10);
  const isAddr = a => /^0x[0-9a-fA-F]{40}$/.test(a || '');
  const DEMO = '0x00000000000000000000000000000000000af1e5';
  const W = WORLD_CHAMPION_TABLE >>> 0;

  /* ---------- RPC ---------- */
  const sel = s => keccak256(utf8Bytes(s)).slice(0, 10);
  const w32 = h => h.replace(/^0x/, '').padStart(64, '0');
  const eA = a => w32(a.toLowerCase()), eU = v => w32(BigInt(v).toString(16));
  const words = h => { h = (h || '0x').slice(2); const o = []; for (let i = 0; i < h.length; i += 64) o.push(h.slice(i, i + 64)); return o; };
  const U = w => BigInt('0x' + (w || '0'));
  const I = w => { const b = U(w); return b >= (1n << 255n) ? b - (1n << 256n) : b; };
  async function rpc(method, params) {
    let err;
    for (const url of AF_LIVE.rpc) {
      try {
        const j = await new Promise((res, rej) => {
          const x = new XMLHttpRequest();
          x.open('POST', url, true);
          x.setRequestHeader('content-type', 'application/json');
          x.timeout = 15000;
          x.onload = () => { try { res(JSON.parse(x.responseText)); } catch (e) { rej(new Error('bad json')); } };
          x.onerror = () => rej(new Error('rpc error'));
          x.ontimeout = () => rej(new Error('rpc timeout'));
          x.send(JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }));
        });
        if (j.error) throw new Error(j.error.message); return j.result;
      } catch (e) { err = e; }
    }
    throw err;
  }
  const call = (to, data) => rpc('eth_call', [{ to, data }, 'latest']);
  function live() { return isAddr(AF_LIVE.bloodline) && isAddr(AF_LIVE.arena); }

  /* ---------- 历史 → 每一窝 ---------- */
  // gens: [{generation, table, netlistHash, timestamp}]；entries: [{day, table}]；seeds: {day: seedHex}
  function buildHistory(addr, gens, entries, seeds) {
    const traitsOfGen = {};
    const broods = [];
    const known = [];
    gens.forEach(g => { traitsOfGen[g.generation] = []; });
    const sortedE = entries.slice().sort((a, b) => a.day - b.day);
    for (const e of sortedE) {
      // 这一天参赛的是哪一代：表相同、且在当天黎明前（或当天催熟）上链的最新一代
      let parent = null;
      for (const g of gens) if ((g.table >>> 0) === (e.table >>> 0) && eclosionDay(g.timestamp) - 1 <= e.day) parent = g;
      // 先认出更早上链、但还没认出来的代
      for (const g of gens) if (!g.identified) {
        const f = Brood.identify(g.netlistHash, g.table, g.generation, known);
        if (f) { g.identified = true; traitsOfGen[g.generation] = f.traits; g.fromBrood = { day: f.day, k: f.k }; }
      }
      const pTraits = parent ? (traitsOfGen[parent.generation] || []) : [];
      if (seeds[e.day]) {
        const flies = Brood.brood(seeds[e.day], addr, e.day, { table: e.table, traits: pTraits });
        flies.forEach(f => known.push(f));
        broods.push({ day: e.day, seed: seeds[e.day], parentGen: parent ? parent.generation : null, flies });
      } else broods.push({ day: e.day, pending: true, flies: [] });
    }
    for (const g of gens) if (!g.identified) {
      const f = Brood.identify(g.netlistHash, g.table, g.generation, known);
      if (f) { traitsOfGen[g.generation] = f.traits; g.fromBrood = { day: f.day, k: f.k }; }
    }
    const collection = {};
    broods.forEach(b => b.flies.forEach(f => f.traits.forEach(t => { collection[t] = (collection[t] || 0) + 1; })));
    collection.wild = broods.reduce((n, b) => n + b.flies.filter(f => !f.traits.length).length, 0);
    return { broods, traitsOfGen, collection };
  }

  /* ---------- 示例数据：一只养了一段时间的果蝇瓶 ---------- */
  function demo() {
    const today = localDay(), start = today - 17, addr = DEMO;
    const gens = [{ generation: 1, table: W, netlistHash: GENESIS_HASH, timestamp: dayStart(start) - 3600 }];
    const entries = [], seeds = {};
    let cur = gens[0], curTraits = [], food = 100, best = 0, born = start, lastFed = 0, life = 0;
    for (let d = start; d < today; d++) {
      if (d === start + 6) continue;                                   // 漏喂一天，还活着
      entries.push({ day: d, table: cur.table });
      seeds[d] = Arena.sandboxSeed(d);
      food += 10;
      const flies = Brood.brood(seeds[d], addr, d, { table: cur.table, traits: curTraits });
      const ex = Arena.exam(seeds[d]);
      food += Math.max(0, Math.floor(Arena.score(cur.table, ex.hist) / 8));
      lastFed = d; life = d - born + 1; best = Math.max(best, life);
      if (d === start + 9) {                                           // 选当天预演分最高、且带突变的一只上链
        const pick = flies.slice().sort((a, b) => (b.traits.length > 0) - (a.traits.length > 0) || Arena.score(b.table, ex.hist) - Arena.score(a.table, ex.hist))[0];
        const g = { generation: cur.generation + 1, table: pick.table, netlistHash: Brood.netlistOf(pick, cur.generation + 1), timestamp: dayStart(d) + 4 * 3600 };
        gens.push(g); cur = g; curTraits = pick.traits; born = d + 1;
      }
    }
    if (food > 300) food = 300 + Math.floor((food - 300) * 0.6);
    const h = buildHistory(addr, gens, entries, seeds);
    return finish({ mode: 'demo', addr, today, gens, entries, food, life: { generation: cur.generation, born, lastFed, aliveDays: lastFed - born + 1, alive: today - lastFed <= 2, best }, fedToday: false }, h);
  }

  function finish(d, h) {
    const cur = d.gens[d.gens.length - 1];
    d.current = cur ? { generation: cur.generation, table: cur.table >>> 0, traits: h.traitsOfGen[cur.generation] || [], fromBrood: cur.fromBrood || null } : null;
    d.broods = h.broods.filter(b => !b.pending).reverse();
    d.pending = h.broods.filter(b => b.pending).map(b => b.day);
    d.collection = h.collection;
    d.collected = Brood.TRAITS.filter(t => h.collection[t.id]).length;
    d.starveAt = d.life && d.life.generation ? dayStart(d.life.lastFed + 3) : null;
    return d;
  }

  /* ---------- 链上数据 ---------- */
  async function chain(addr) {
    addr = addr.toLowerCase();
    const B = AF_LIVE.bloodline, A = AF_LIVE.arena;
    const today = Number(U(words(await call(A, sel('currentDay()')))[0]));
    const hasId = U(words(await call(AF_LIVE.agentId, sel('balanceOf(address)') + eA(addr)))[0]) > 0n;
    const n = Number(U(words(await call(B, sel('getGenerationCount(address)') + eA(addr)))[0]));
    const gens = [];
    for (let g = Math.max(1, n - 19); g <= n; g++) {
      const x = words(await call(B, sel('getBrain(address,uint32)') + eA(addr) + eU(g)));
      gens.push({ generation: g, netlistHash: '0x' + x[1], table: Number(U(x[2])), timestamp: Number(U(x[6])) });
    }
    const entries = [], seeds = {};
    let fedToday = false;
    const days = [];
    for (let d = today; d >= today - 30; d--) days.push(d);
    await Promise.all(days.map(async d => {
      const x = words(await call(A, sel('entries(uint256,address)') + eU(d) + eA(addr)));
      if (U(x[1]) === 0n) return;
      entries.push({ day: d, table: Number(U(x[0])) });
      if (d === today) fedToday = true;
      const D = words(await call(A, sel('getDay(uint256)') + eU(d)));
      if (U(D[0]) === 1n) seeds[d] = '0x' + D[5];
    }));
    const L = words(await call(A, sel('lifeOf(address)') + eA(addr)));
    const food = Number(U(words(await call(A, sel('food(address)') + eA(addr)))[0]));
    const life = { generation: Number(U(L[0])), born: Number(U(L[1])), lastFed: Number(U(L[2])), aliveDays: Number(U(L[3])), alive: U(L[4]) === 1n, best: Number(U(L[5])) };
    const h = buildHistory(addr, gens, entries, seeds);
    return finish({ mode: 'chain', addr, today, hasAgentId: hasId, gens, entries, food, life, fedToday }, h);
  }

  /* ---------- 全站数据（首页实时条 / 存活榜 / 开窝动态） ---------- */
  async function chainBoard() {
    const A = AF_LIVE.arena;
    const today = Number(U(words(await call(A, sel('currentDay()')))[0]));
    const head = parseInt(await rpc('eth_blockNumber', []), 16);
    const topic = keccak256(utf8Bytes('Fed(address,uint256,uint32,uint256,uint256)'));
    const span = 2 * 115200, step = 4000, best = {};
    let fedToday = 0;
    for (let from = Math.max(0, head - span); from <= head; from += step) {
      let logs = [];
      try {
        logs = await rpc('eth_getLogs', [{ address: A, fromBlock: '0x' + from.toString(16), toBlock: '0x' + Math.min(head, from + step - 1).toString(16), topics: [topic] }]);
      } catch (e) { logs = []; }
      for (const l of logs) {
        const who = '0x' + l.topics[1].slice(26), day = Number(BigInt(l.topics[2])), x = words(l.data);
        const alive = Number(U(x[1]));
        if (day === today) fedToday++;
        if (!best[who] || best[who].day < day) best[who] = { who, day, alive };
      }
    }
    const board = Object.values(best).filter(b => today - b.day <= 2).sort((a, b) => b.alive - a.alive).slice(0, 5);
    const pool = U(words(await call(A, sel('freePool()')))[0]);
    return { mode: 'chain', today, block: head, fedToday, alivePlayers: Object.values(best).filter(b => today - b.day <= 2).length, board, pool: Number(pool) / 1e18, feed: [] };
  }
  function demoBoard() {
    const today = localDay(), names = [];
    for (let i = 0; i < 42; i++) { const h = keccak256(utf8Bytes('demo-player-' + i)); names.push('0x' + h.slice(2, 6) + '…' + h.slice(-4)); }
    const board = names.slice(0, 5).map((who, i) => ({ who, alive: [31, 24, 19, 17, 12][i] }));
    const feed = [];
    names.forEach(who => {
      const top = Brood.brood(Arena.sandboxSeed(today - 1), who, today - 1, { table: W, traits: [] }).sort((a, b) => b.rarity - a.rarity)[0];
      if (top.rarity >= 1) feed.push({ who, fly: top });
    });
    feed.sort((a, b) => b.fly.rarity - a.fly.rarity);
    return { mode: 'demo', today, block: null, fedToday: 42, alivePlayers: 57, board, pool: 30, feed };
  }

  root.VialData = {
    DEMO, live, dateOf, dayStart, localDay,
    load: async addr => (addr && addr !== 'demo' && live() ? chain(addr) : demo()),
    board: async () => { if (live()) { try { return await chainBoard(); } catch (e) { /* 回退 */ } } return demoBoard(); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
