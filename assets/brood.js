/* AgentFly · 开窝与突变 · 规则引擎（与 BroodLib.sol 逐位同构）
   一窝 3 只：seed|player|uint32(day)|uint8(k) 做 keccak，再按 BroodLib.child 的位段取。
   依赖 core.js：keccak256, v2mutate(仅兼容保留), evaluateCandidate, evaluateBrain,
   patchTruthTable, computeNetlistHash。 */
(function (root) {
  'use strict';
  const TRAITS = [
    { id: 'y',     sym: 'y',     tier: 0, part: 'body', zh: '黄体',   en: 'yellow',
      fzh: '身体变成浅黄色。果蝇遗传学里最早被研究的体色突变之一。', fen: 'A pale yellow body; one of the first body-colour mutants studied.' },
    { id: 'e',     sym: 'e',     tier: 0, part: 'body', zh: '黑檀体', en: 'ebony',
      fzh: '身体近乎黑色，色素合成的另一条路被打开了。', fen: 'A near-black body: the pigment pathway runs the other way.' },
    { id: 'se',    sym: 'se',    tier: 0, part: 'eye',  zh: '褐眼',   en: 'sepia',
      fzh: '红眼变成深褐色，随着年龄越来越暗。', fen: 'Red eyes turn dark brown and darken with age.' },
    { id: 'Cy',    sym: 'Cy',    tier: 1, part: 'wing', zh: '卷翅',   en: 'Curly',
      fzh: '翅膀向上卷起。它是显性突变，实验室用它来标记平衡染色体。', fen: 'Wings curl upward. A dominant mutation labs use to mark balancer chromosomes.' },
    { id: 'vg',    sym: 'vg',    tier: 1, part: 'wing', zh: '残翅',   en: 'vestigial',
      fzh: '翅膀只剩一小截，飞不起来。', fen: 'The wings are tiny stubs; the fly cannot fly.' },
    { id: 'B',     sym: 'B',     tier: 1, part: 'eye',  zh: '棒眼',   en: 'Bar',
      fzh: '复眼缩成一条窄窄的竖条，小眼数量大减。', fen: 'The compound eye shrinks to a narrow bar with far fewer facets.' },
    { id: 'w',     sym: 'w',     tier: 2, part: 'eye',  zh: '白眼',   en: 'white',
      fzh: '摩尔根 1910 年发现的第一个果蝇突变。基因在 X 染色体上，由此证明了基因位于染色体。', fen: 'The first fruit-fly mutant, found by Morgan in 1910. Its gene sits on the X chromosome, which showed genes live on chromosomes.' },
    { id: 'dnc',   sym: 'dnc',   tier: 2, part: 'brain', zh: '笨笨',  en: 'dunce',
      fzh: '第一个被发现的学习缺陷突变，蘑菇体记不住东西。它的果蝇会把熟人当成陌生人。', fen: 'The first learning mutant: the mushroom body cannot hold a memory. This fly treats friends like strangers.',
      brain: 'mb' },
    { id: 'shakB', sym: 'shakB', tier: 2, part: 'brain', zh: '震颤 B', en: 'shaking-B',
      fzh: '巨型纤维和飞行肌之间的电突触断了，逃逸反射变慢。它的果蝇遇到连发会犹豫，改成先问你。', fen: 'The electrical synapse between the Giant Fiber and the flight muscle is broken, so the escape is slow. This fly hesitates on bursts and asks you instead.',
      brain: 'gf' },
    { id: 'Antp',  sym: 'Antp',  tier: 3, part: 'head', zh: '触角足', en: 'Antennapedia',
      fzh: '同源异形突变：本该长触角的地方长出了一对腿。它让人们找到了决定身体结构的 Hox 基因。', fen: 'A homeotic mutation: legs grow where the antennae should be. It led to the Hox genes that lay out the body plan.' }
  ];
  const TIER = [{ zh: '普通', en: 'Common' }, { zh: '稀有', en: 'Rare' }, { zh: '史诗', en: 'Epic' }, { zh: '传说', en: 'Legendary' }];
  const BY_ID = Object.fromEntries(TRAITS.map(t => [t.id, t]));
  const INHERIT = 3500;
  const POOL8 = [4, 0, 2, 1, 3, 5, 6, 7];   // BroodLib POOL = 0x76531204, low nibble first
  const ACT_NAME = { 0: 'ALLOW', 1: 'ASK', 2: 'DENY' };

  const act = (t, i) => { const a = (t >>> (2 * i)) & 3; return a > 2 ? 2 : a; };
  function patch(t, i, a) {
    const m = ~(3 << (2 * i)) >>> 0;
    return ((t & m) | ((a & 3) << (2 * i))) >>> 0;
  }

  /* ---------- 与 Solidity 完全一致的种子 ---------- */
  function packedBytes(seedHex, addr, day, k) {
    const s = String(seedHex).toLowerCase().replace(/^0x/, '').padStart(64, '0').slice(-64);
    const a = String(addr).toLowerCase().replace(/^0x/, '').padStart(40, '0').slice(-40);
    const d = (Number(day) >>> 0).toString(16).padStart(8, '0');
    const kk = (Number(k) & 0xff).toString(16).padStart(2, '0');
    const hex = s + a + d + kk;
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }
  function rand(seedHex, addr, day, k) {
    const h = keccak256(packedBytes(seedHex, addr, day, k));
    return BigInt(h.slice(0, 2) === '0x' ? h : '0x' + h);
  }
  const sl = (r, from, bits) => Number((r >> BigInt(from)) & ((1n << BigInt(bits)) - 1n));

  /* ---------- BroodLib._rollTrait ---------- */
  function rollTrait(r, from) {
    const u = sl(r, from, 14) % 10000;
    let tier;
    if (u < 80) tier = 3; else if (u < 400) tier = 2; else if (u < 1800) tier = 1; else if (u < 5000) tier = 0;
    else return null;
    if (tier === 3) return 'Antp';
    const idx = sl(r, from + 14, 12) % 3;
    return TRAITS[tier * 3 + idx].id;
  }

  /* ---------- BroodLib.mutate ---------- */
  function mutate(parenTable, seed, strainA) {
    let s = seed >>> 0;
    const next = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0);
    let k;
    if (next() % 4 === 0) k = 0; else { next(); k = 1 + (s % 3); }
    const p = POOL8.slice();
    let len = 8, t = parenTable >>> 0, changed = 0;
    for (let n = 0; n < k; n++) {
      next();
      const idx = s % len;
      const st = p[idx];
      for (let q = idx; q + 1 < len; q++) p[q] = p[q + 1];
      len--;
      next();
      const rr = s % 1000;
      const a = strainA ? (rr < 500 ? 2 : rr < 800 ? 1 : 0) : (rr < 500 ? 0 : rr < 800 ? 1 : 2);
      if (a !== act(t, st)) { t = patch(t, st, a); changed++; }
    }
    if (k > 0 && changed === 0) {
      const st0 = POOL8[0];
      const old = act(t, st0);
      const a2 = strainA ? (old === 2 ? 1 : 2) : (old === 0 ? 1 : 0);
      t = patch(t, st0, a2);
    }
    return t >>> 0;
  }

  function applyBrainTraits(table, traits) {
    let t = table >>> 0;
    if (traits.includes('dnc')) t = patchTruthTable(t, 4, evaluateBrain(t, 0));
    if (traits.includes('shakB')) for (const i of [1, 3]) if (evaluateBrain(t, i) === 2) t = patchTruthTable(t, i, 1);
    return t >>> 0;
  }

  /* 一窝 3 只。parent = { table, traits } */
  function brood(seedHex, addr, day, parent, inherit, count) {
    const RATE = typeof inherit === 'number' && inherit > 0 ? inherit : INHERIT;
    const N = typeof count === 'number' && count > 0 ? count : 3;
    const ptraits = (parent && parent.traits) || [];
    const out = [];
    for (let k = 0; k < N; k++) {
      const r = rand(seedHex, addr, day, k);
      const sex = sl(r, 0, 1) ? '♀' : '♂';
      const strainA = k === 0 || (k === 2 && sl(r, 1, 1) === 1);
      const strain = strainA ? 'A' : 'B';
      const set = new Set();
      let j = 0;
      for (const id of TRAITS.map(x => x.id)) {
        if (!ptraits.includes(id)) continue;
        if (sl(r, 40 + j * 14, 14) % 10000 < RATE) set.add(id);
        j++;
      }
      const a = rollTrait(r, 120); if (a) set.add(a);
      if (sl(r, 150, 14) % 10000 < 1500) { const b = rollTrait(r, 170); if (b) set.add(b); }
      const traits = TRAITS.map(t => t.id).filter(id => set.has(id));
      const table0 = mutate(parent.table >>> 0, sl(r, 8, 32), strainA);
      const table = applyBrainTraits(table0, traits);
      const tags = ['BROOD:' + day + ':' + k].concat(traits.map(id => 'MUT:' + id),
        ['MUT:' + ACT_NAME[0]]);
      const ev = evaluateCandidate(table);
      const top = traits.reduce((x, id) => Math.max(x, BY_ID[id].tier), -1);
      out.push({ day, k, sex, strain, traits, rarity: top, table, tags, safety: ev.safety, utility: ev.utility, tier: ev.tier });
    }
    return out;
  }
  function netlistOf(fly, gen) { return computeNetlistHash(fly.table, gen, fly.tags); }
  function identify(netlistHash, table, gen, candidates) {
    for (const f of candidates) if ((f.table >>> 0) === (table >>> 0) && netlistOf(f, gen) === netlistHash) return f;
    return null;
  }
  const traitName = (id, lang) => { const t = BY_ID[id]; return t ? (lang === 'en' ? t.en : t.zh) : id; };
  function flyName(f, lang) {
    if (!f.traits.length) return f.sex + ' ' + (lang === 'en' ? 'wild type' : '野生型');
    return f.sex + ' ' + f.traits.map(id => traitName(id, lang)).join(' · ');
  }
  const TITLES = [[0, '新手饲养员', 'Novice keeper'], [3, '遗传学学徒', 'Genetics apprentice'], [6, '摩尔根的学生', "Morgan's student"], [9, '果蝇屋主人', 'Master of the Fly Room']];
  function titleFor(n, lang) { let t = TITLES[0]; for (const x of TITLES) if (n >= x[0]) t = x; return lang === 'en' ? t[2] : t[1]; }

  const API = { TRAITS, TIER, BY_ID, brood, netlistOf, identify, traitName, flyName, titleFor, TITLES, applyBrainTraits, rand, mutate, rollTrait };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.Brood = API;
})(typeof window !== 'undefined' ? window : globalThis);
