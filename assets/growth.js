/* ================================================================
   AgentFly Growth Layer — v5.1 "make the player a promoter"
   7 modules: dossier / gene card / leaderboard / referral link /
   share prompts / 30s challenge / achievements.
   Zero dependency. Reads the real engine in core.js (state, t, keccak256).
   ================================================================ */

var AF_GROWTH_KEY = 'agentfly-growth-v1';
var afGrowth = { shields: 0, hatches: 0, breeds: 0, bestTier: '', ancestors: {}, challenges: 0 };
try {
  var _g = JSON.parse(localStorage.getItem(AF_GROWTH_KEY) || 'null');
  if (_g) afGrowth = Object.assign(afGrowth, _g);
} catch (e) {}
function afGrowthSave() {
  try { localStorage.setItem(AF_GROWTH_KEY, JSON.stringify(afGrowth)); } catch (e) {}
}

/* ---------- helpers ---------- */
function afEl(id) { return document.getElementById(id); }
function afHex(n, w) { return (n >>> 0).toString(16).toUpperCase().padStart(w || 8, '0'); }
function afShort(a, h, t) { if (!a) return ''; return a.slice(0, h || 6) + '…' + a.slice(-(t || 4)); }
function afTierOf(s, u) { return (s >= 90 && u >= 85) ? 'S-TIER' : ((s + u) / 2 >= 75 ? 'A-TIER' : 'B-TIER'); }
function afColorOf(tier) { return tier === 'S-TIER' ? '#f0b90b' : tier === 'A-TIER' ? '#4BFF9A' : '#7F8C91'; }

/* Render the 16-state truth table as an HTML mandala (4x4) */
function afMandala(table, size) {
  var cell = (size || 260) / 4;
  var s = '<svg viewBox="0 0 100 100" width="' + (size || 260) + '" height="' + (size || 260) + '" style="display:block">';
  for (var i = 0; i < 16; i++) {
    var a = (table >>> (i * 2)) & 3;
    var fill = a === 0 ? '#4BFF9A' : a === 1 ? '#FFD23F' : '#FF4D6D';
    var x = (i % 4) * 25, y = Math.floor(i / 4) * 25;
    s += '<rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="22" height="22" rx="3" fill="' + fill + '" fill-opacity="' + (a === 2 ? 0.85 : 0.7) + '" stroke="#020304"/>';
  }
  s += '</svg>';
  return s;
}

/* ---------- 1. Dossier ---------- */
function afRenderDossier() {
  var box = afEl('afDossier');
  if (!box) return;
  var c = (typeof currentChampion === 'function') ? currentChampion() : null;
  var best = afGrowth.bestTier || (c ? afTierOf(c.safety, c.utility) : '—');
  var shields = afGrowth.shields || 0;
  var hatches = afGrowth.hatches || 0;
  var breeds = afGrowth.breeds || 0;
  var html = '<div class="af-dossier-grid">';
  html += '<div class="af-dossier-art">' + (c ? afMandala(c.truthTable, 220) : '<div class="af-empty">' + t('af_no_fly') + '</div>') + '</div>';
  html += '<div class="af-dossier-stats">';
  html += '<div><span class="af-k">' + t('af_best') + '</span><b style="color:' + afColorOf(best) + '">' + best + '</b></div>';
  html += '<div><span class="af-k">' + t('af_shields') + '</span><b>' + shields + '</b></div>';
  html += '<div><span class="af-k">' + t('af_hatches') + '</span><b>' + hatches + '</b></div>';
  html += '<div><span class="af-k">' + t('af_desc') + '</span><b>' + breeds + '</b></div>';
  if (c) {
    html += '<div class="af-dossier-brain"><span class="af-k">' + t('af_brain') + '</span><code>0x' + afHex(c.truthTable) + '</code></div>';
  }
  html += '</div></div>';
  if (c) {
    html += '<div class="af-dossier-actions">'
      + '<button class="btn btn-primary" onclick="afDownloadCard()">' + t('af_card_btn') + '</button>'
      + '<button class="btn btn-ghost" onclick="afShareLink()">' + t('af_share_btn') + '</button>'
      + '</div>';
  }
  box.innerHTML = html;
}

/* ---------- 2. Gene card (canvas PNG) ---------- */
function afDownloadCard() {
  var c = (typeof currentChampion === 'function') ? currentChampion() : null;
  if (!c) { alert(t('af_no_fly')); return; }
  var W = 640, H = 900;
  var cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  var x = cv.getContext('2d');
  var tier = afTierOf(c.safety, c.utility);
  var col = afColorOf(tier);

  x.fillStyle = '#020304'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#0E1317'; x.fillRect(24, 24, W - 48, H - 48);
  x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(24, 24, W - 48, H - 48);

  x.fillStyle = col; x.font = '700 22px monospace'; x.fillText('AGENTFLY // IMMORTAL', 52, 76);
  x.fillStyle = '#7F8C91'; x.font = '16px monospace'; x.fillText('BINANCE WALLET × BNB CHAIN · AGENT ID HACKATHON', 52, 104);

  // 16-state mandala drawn large
  var cell = 120;
  for (var i = 0; i < 16; i++) {
    var a = (c.truthTable >>> (i * 2)) & 3;
    x.fillStyle = a === 0 ? '#4BFF9A' : a === 1 ? '#FFD23F' : '#FF4D6D';
    x.globalAlpha = a === 2 ? 0.9 : 0.72;
    x.fillRect(52 + (i % 4) * cell, 140 + Math.floor(i / 4) * cell, cell - 8, cell - 8);
  }
  x.globalAlpha = 1;

  var base = 140 + 4 * cell + 20;
  x.fillStyle = '#E4ECEE'; x.font = '800 40px sans-serif';
  x.fillText('GEN ' + c.generation + ' ' + (c.sex || ''), 52, base + 30);
  x.fillStyle = col; x.font = '800 34px monospace'; x.fillText(tier, 52, base + 72);
  x.fillStyle = '#E4ECEE'; x.font = '22px monospace';
  x.fillText('SAFETY ' + c.safety + '  ·  UTILITY ' + c.utility, 52, base + 112);
  x.fillStyle = '#7F8C91'; x.font = '18px monospace';
  x.fillText('BRAIN 0x' + afHex(c.truthTable), 52, base + 146);
  x.fillText('REPLAYABLE · DETERMINISTIC · SOULBOUND', 52, base + 178);
  x.fillStyle = col; x.font = '700 24px monospace';
  x.fillText('agentfly.xyz', 52, H - 52);

  try {
    var a = document.createElement('a');
    a.href = cv.toDataURL('image/png');
    a.download = 'agentfly-gene-card-gen' + c.generation + '.png';
    a.click();
    showToast('af_card_done');
  } catch (e) { alert(t('af_card_fail')); }
}

/* ---------- 3. Leaderboard (on-chain descendantsCount if web3 present, else local) ---------- */
function afRenderLeaders() {
  var box = afEl('afLeaders');
  if (!box) return;
  var list = [];
  // local growth as baseline
  Object.keys(afGrowth.ancestors || {}).forEach(function (k) {
    list.push({ key: k, n: afGrowth.ancestors[k] });
  });
  // add current user if they have descendants
  var myAddr = (typeof afAccount !== 'undefined' && afAccount) ? afAccount : '';
  if (myAddr) list.push({ key: myAddr, n: (afGrowth.ancestors[myAddr.toLowerCase()] || 0), me: true });

  // try on-chain leaderboard via already-known fork addresses
  if (typeof state !== 'undefined' && state.nodes) {
    state.nodes.forEach(function (n) {
      if (n.kind === 'fork' && n.addr) {
        list.push({ key: n.addr, n: (list.filter(function (l) { return l.key === n.addr.toLowerCase(); }).length) + 1 });
      }
    });
  }
  list.sort(function (a, b) { return b.n - a.n; });
  list = list.slice(0, 10);

  if (!list.length) {
    box.innerHTML = '<div class="af-empty">' + t('af_no_leaders') + '</div>';
    return;
  }
  var html = '<ol class="af-leaders">';
  list.forEach(function (l, i) {
    html += '<li><span class="af-rank">' + (i + 1) + '</span><code>' + afShort(l.key, 8, 6) + '</code><b>' + l.n + ' ' + t('af_desc_unit') + '</b>' + (l.me ? '<span class="af-me">YOU</span>' : '') + '</li>';
  });
  html += '</ol>';
  box.innerHTML = html;
}

/* ---------- 4. Referral link ---------- */
function afShareLink() {
  var a = (typeof afAccount !== 'undefined' && afAccount) ? afAccount : (state && state.addr ? state.addr : '');
  if (!a) { alert(t('af_connect_first')); return; }
  var url = location.origin + location.pathname + '?fork=' + a;
  copyText(url);
  showToast('af_link_copied');
}
function afApplyReferral() {
  if (typeof location === 'undefined' || !location.search) return;
  var p = new URLSearchParams(location.search);
  var f = p.get('fork');
  if (!f || !/^0x[0-9a-fA-F]{40}$/.test(f)) return;
  afEl('forkAddr').value = f;
  if (typeof showToast === 'function') showToast('af_fork_loaded');
}

/* ---------- 5. Share prompts ---------- */
function afShareMoment(kind) {
  var c = (typeof currentChampion === 'function') ? currentChampion() : null;
  var tier = c ? afTierOf(c.safety, c.utility) : 'S-TIER';
  var txt = t('af_tweet_' + kind, { tier: tier, gen: c ? c.generation : 1 });
  if (navigator.share) {
    navigator.share({ text: txt, url: location.href }).catch(function () {});
  } else {
    copyText(txt + ' ' + location.origin + location.pathname + t('af_hashtags'));
    showToast('af_tweet_copied');
  }
}
function afMaybeShareHigh() {
  var c = (typeof currentChampion === 'function') ? currentChampion() : null;
  if (!c) return;
  if (c.safety >= 90 && c.utility >= 85 && !afGrowth.sharedS) {
    afGrowth.sharedS = true; afGrowthSave();
    var b = afEl('afShareNudge');
    if (b) { b.style.display = 'block'; b.innerHTML = '<b>' + t('af_nudge_s') + '</b> <button class="btn btn-primary" onclick="afShareMoment(\'s\')">' + t('af_share_now') + '</button>'; }
  }
}

/* ---------- 6. 30-second challenge ---------- */
function afChallenge() {
  afGrowth.challenges = (afGrowth.challenges || 0) + 1; afGrowthSave();
  var addr = afEl('addrInput');
  if (addr) addr.value = '0x60d9fa3ce25dcd8483d049b3a879e4f3f0674570';
  if (typeof hatch === 'function') hatch();
  var msg = afEl('afChallengeMsg');
  if (msg) msg.textContent = t('af_challenge_go');
  setTimeout(function () {
    if (typeof chooseFly === 'function') chooseFly('B');
    var box = afEl('afShareNudge');
    if (box) { box.style.display = 'block'; box.innerHTML = '<b>' + t('af_challenge_done') + '</b> <button class="btn btn-primary" onclick="afDownloadCard()">' + t('af_card_btn') + '</button> <button class="btn btn-ghost" onclick="afShareMoment(\'s\')">' + t('af_share_now') + '</button>'; }
    afGrowthSave();
  }, 1100);
}

/* ---------- 7. Achievements ---------- */
function afRenderAchievements() {
  var box = afEl('afAchievements');
  if (!box) return;
  var a = [
    ['first', afGrowth.hatches >= 1, t('af_a1')],
    ['s', !!afGrowth.sharedS, t('af_a2')],
    [' breed', afGrowth.breeds >= 3, t('af_a3')],
    ['fork', (afGrowth.ancestors[((typeof afAccount !== 'undefined' && afAccount) ? afAccount : '').toLowerCase()] || 0) >= 3, t('af_a4')]
  ];
  var html = '<div class="af-achievements">';
  a.forEach(function (v) { html += '<span class="af-badge' + (v[1] ? ' on' : '') + '">' + v[2] + '</span>'; });
  html += '</div>';
  box.innerHTML = html;
}

/* ---------- boot hooks ---------- */
function afGrowthBoot() {
  afApplyReferral();
  afRenderDossier();
  afRenderLeaders();
  afRenderAchievements();
  window.addEventListener('agentfly:hatched', function () {
    afGrowth.hatches = (afGrowth.hatches || 0) + 1; afGrowthSave();
    afRenderDossier();
  });
  window.addEventListener('agentfly:shield', function () {
    afGrowth.shields = (afGrowth.shields || 0) + 1; afGrowthSave();
    afRenderDossier(); afRenderAchievements();
  });
  window.addEventListener('agentfly:breed', function () {
    afGrowth.breeds = (afGrowth.breeds || 0) + 1; afGrowthSave();
    afRenderDossier(); afRenderLeaders(); afRenderAchievements();
  });
  window.addEventListener('agentfly:chosen', function () {
    afMaybeShareHigh(); afRenderDossier();
  });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', afGrowthBoot);
} else {
  afGrowthBoot();
}
