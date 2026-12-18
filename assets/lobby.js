/* AgentFly · 大厅
   两种模式：
   - 试玩：没有 .ai 也能玩。喂食、1 小时开窝（可立即孵化）、快进到明早、换代、看擂台成绩，全部在浏览器里按真实规则算，存在本机。
   - 我的果蝇：输入地址，只读链上数据（不连钱包、不签名）。真的操作通过你的 AI。 */
(function () {
  const $ = id => document.getElementById(id);
  const W = WORLD_CHAMPION_TABLE >>> 0;
  const START = Brood.START_TABLE >>> 0;   // 初代起点：天真果蝇（和合约 START_TABLE 一致）
  const TRIAL = '0x000000000000000000000000000000000af1f17a';
  const KEY = 'af-trial-v1', ADDR = 'af-addr';
  const DEADLINE = Date.parse('2026-12-09T16:00:00+08:00');
  const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const L = () => (typeof LANG !== 'undefined' && LANG === 'en' ? 'en' : 'zh');
  const hex = v => '0x' + (v >>> 0).toString(16).toUpperCase().padStart(8, '0');
  const now = () => Date.now() / 1000;
  const VD = window.VialData;

  /* ---------------- 文案 ---------------- */
  Object.assign(I18N.zh, {
    rar: ['揭晓中', '普通', '稀有', '史诗', '传说'], g_tiers: ' · 传说 {l}/100 · 史诗 {e}/700', f_s_freewake: '你的{r}初代这 30 天还有 <b>{n} 次免费唤醒</b>：对 AI 说「唤醒果蝇」，不用付钱。', lb_genesis: '初代果蝇', g_left: '剩 {n} / 3333', g_cap: '限量 3333 · 免费领', plate_gen: '初代 #{id} · 第 {g} 代 · 家族 {s} 人', plate_borrow: '第 {f} 号家族 · 借种 · 第 {g} 代', plate_trial: '试玩 · 第 {g} 代',
    ph8: '领我的初代果蝇', ph8d: '免费，全网限量 3333', ph9: '用 0x… 的果蝇借种', ph9d: '初代领完后，从朋友那里进来',
    nav_lobby: '大厅', nav_breed: '繁育', nav_story: '原理', nav_rules: '玩法', nav_ai: '用 AI 玩',
    lb_fed: '今天被喂', lb_pool: '奖池', lb_dawn: '擂台截止', lb_demo: '示例数据',
    lb_hint: '点它，或者用鼠标快速扫向它', lb_who: '查看我的果蝇 →', lb_who_k: '我的果蝇',
    lb_k: '链上养成 · 首次喂食免费 · 之后付费续命', lb_h: '每天喂它一次，<br>它就永生', lb_days: '天', lb_alive: '已经活了',
    lb_food: '食物', lb_dex: '图鉴', lb_rank: '上次擂台',
    vb_feed: '喂食', vb_brood: '开窝', vb_arena: '擂台', vb_dex: '图鉴',
    lb_l_breed: '自己繁育一只 →', lb_l_vial: '果蝇瓶全部记录 →', lb_l_rules: '完整玩法 →',
    lb_foot: 'AgentFly · 链上果蝇养成 · BNB Chain · 首次喂食免费 · 之后付费续命 · 本站为演示版本，不构成投资建议，不承诺任何收益。', lb_f_brain: '神经演示',
    f_h: '喂它一次，续命 + 1 小时后开窝', f_lead: '首次免费，之后每天约 {p_enter} BNB（价格写在合约、可调整）；喂食还会送你 10 食物。每天早上 6 点换日。',
    f_c1: '漏一天没关系', f_c2: '连续两天不喂会饿死', f_c3: '饿死后只能付 {p_wake} BNB 唤醒',
    say_real: '真的喂：对你的 AI 说', say_real2: '真的开：对你的 AI 说',
    b_h: '每喂一次，1 小时后开出一窝 3 只', b_lead: '繁育是为了换一只更会守门的。每只都标了守门力：比现在这只高（绿色）就换它上场，进前 10 的机会更大；低（红色）就留着现在的。外表突变只管图鉴：白眼、卷翅、黑檀体，甚至触角长成腿。挑中的那只，突变有 35% 传给后代',
    b_o0: '普通 32%', b_o1: '稀有 14%', b_o2: '史诗 3.2%', b_o3: '传说 0.8%',
    a_h: '每天 64 笔转账，比谁拦得准', a_lead: '你的果蝇对每笔转账做决定：放行、先问你、还是拦下。拦住诈骗加分，误拦正常转账扣分。前 10 名分当天的奖池。',
    a_allow: '放行', a_ask: '先问你', a_deny: '拦下', a_ok: '正常转账', a_scam: '诈骗',
    d_h: '十个真实的果蝇突变', d_more: '去果蝇瓶看大图 →', r_h: 'AgentFly 怎么玩',
    ai_h: '你的 AI 就是手柄', ai_lead: '.ai 在你的 Agentic Wallet 里，网页连不上它。所以真的玩要通过你的 AI：你说一句话，它准备好交易，你在币安 App 里确认。',
    ai4_t: '每天说一句', ai4_d: '下面这些话都可以直接说，点一下就复制。',
    ad_h: '看看你链上的那只', ad_lead: '输入你 Agentic Wallet 的地址。只读链上数据，不连钱包，不签名。', ad_go: '查看', ad_trial: '回到试玩',
    m_trial: '试玩（不联网）', m_chain: '链上 · 只读', gen_n: '第 {n} 代',
    season: '赛季进行中 · 还剩 {n} 天', season_end: '赛季已结束',
    h_never: '还没喂过 · <b>{t}</b> 内喂它', h_fed: '今天喂过了 ✓ · 一窝 3 只正在长', h_left: '再不喂：<b>{t}</b>', h_dead: '饿死了 · 付 {p_wake} BNB 唤醒',
    t_hm: '{h} 小时 {m} 分', vbs_feed: '首次免费 · 之后付费报名', vbs_fed: '今天已喂 ✓', vbs_dead: '它饿死了',
    vbs_brood: '繁育 · 挑一只当下一代', vbs_brood_n: '{n} 窝待开', vbs_brood_wait: '{t} 后开',
    vbs_arena: '拦诈骗 · 前 10 分奖池', vbs_dex: '已收集 {n} / 10',
    f_s_never: '它还没吃过东西。现在喂，存活天数从今天算起。', f_s_left: '今天还没喂。再不喂还剩 <b>{t}</b>。', f_s_fed: '<span class="ok">今天已经喂过了 ✓</span> 一窝 3 只 1 小时后开。', f_s_dead: '<span class="bad">它连续两天没吃东西，饿死了。</span> 换新一代也救不回来，只能唤醒：付 {p_wake} BNB（全部进奖池），再照常喂它。存活天数从那天重新算，最长纪录保留。', act_wake: '唤醒（试玩免费）', wake_note: '真实玩法：对你的 AI 说「唤醒果蝇」，付 {p_wake} BNB，全部进奖池。', t_wake: '醒了。今天记得喂它',
    f_s_chain: '这是链上数据。真的喂请对你的 AI 说「早安果蝇」。',
    act_feed: '试玩：喂它（真喂食在 lab.html）', act_ff: '试玩：快进到明早 6 点', act_new: '试玩：重新领一只', act_open: '开窝', act_tofeed: '去喂食', act_tobrood: '去挑一只',
    b_s_ready: '{d} 那天喂过，这一窝 3 只已经长好了。', b_s_wait: '蛹正在长，还有 <b id="bWait">{t}</b> 开窝。不想等可以立即孵化。', b_s_none: '先喂它。每喂一次，1 小时后开出一窝 3 只。', act_rush: '立即孵化', b_s_chainwait: '链上今天这一窝约 <b>{m} 分钟</b>后开。不想等，对你的 AI 说「立即孵化」（{p_rush} BNB，全部进奖池）。', rush_note: '试玩免费。真实玩法付 {p_rush} BNB，全部进奖池；只提前开窝时间，不改只数，也不改开出什么的概率。', t_rush: '蛹提前破了', gp: '守门力 {g}', gp_vs: '比现在 {d}', gp_same: '和现在一样', b_s_done: '{d} 的一窝。挑一只当下一代，它的突变有 35% 会传给后代。', b_s_chain: '这是你链上最近的一窝。真的换代请对你的 AI 说「把第 N 只上链」。', b_s_chain0: '链上还没有开出来的窝。',
    pick: '让它当下一代', picked: '现在养的就是它', pupa: '蛹',
    a_s_res: '{d} 的成绩（沙盒：对手是 40 只示范果蝇）', a_score: '得分', a_rankk: '名次', a_prize: '示例奖金', a_foodk: '食物', a_s_wait: '今天的考卷要等报名截止（明早 6 点）才生成。窝不用等：喂完 1 小时就能开。', a_s_none: '先喂它续命，再点「擂台」报名参赛。', a_replay: '看这一天的 64 笔回放 →', a_s_chain: '链上的每日排名在擂台页。领奖请对你的 AI 说「领奖」。', a_go: '去擂台 →',
    rank_n: '第 {n} 名', d_lead: '已收集 <b>{n} / 10</b> · 称号：<b>{t}</b>', d_wild: '野生型', d_no: '未收集',
    t_fed: '喂好了。一窝 3 只 1 小时后开，也可以立即孵化', t_ff: '快进到 {d} 早上 6 点', t_pick: '第 {n} 代：{name}（试玩）', t_new: '新领了一只（试玩）', t_copied: '已复制，发给你的 AI 就行',
    q_k: '新手任务 {i}/4', q1: '试玩：喂它一次', q2: '开第一窝（等 1 小时或立即孵化）', q3: '看它在擂台拿了第几名', q4: '用你的 AI 真的养一只', q_done_k: '新手任务完成', q_done: '你已经会玩了：每天对 AI 说「早安果蝇」',
    q1_go: '去喂', q2_go: '去开窝', q3_go: '看成绩', q4_go: '开始', q_done_go: '用 AI 玩',
    qc_k: '今天', qc_fed: '今天已喂 ✓ 喂完 1 小时开窝', qc_feed: '今天还没喂：对 AI 说「早安果蝇」', qc_dead: '它饿死了：对 AI 说「唤醒果蝇」（{p_wake} BNB）', qc_go: '复制',
    ad_bad: '地址格式不对，应该是 0x 开头的 42 位。', ad_load: '正在读取链上数据…', ad_fail: '读不到链上数据，稍后再试。', ad_none: '这个地址还没有果蝇。对你的 AI 说「早安果蝇」领一只。',
    tk_brood: '开出了 {name} · {r}', tk_alive: '的果蝇已经活了 {n} 天', tk_empty: '还没有人上榜：今天第一个喂食的就是第 1 名',
    ph1: '早安果蝇', ph1d: '喂食 + 看状态', ph2: '开窝', ph2d: '开今天的一窝', ph3: '把第 2 只上链', ph3d: '换下一代', ph4: '领奖', ph4d: '前 10 名领奖', ph5: '给果蝇加餐', ph5d: '可选，买 20 食物', ph6: '发战报', ph6d: '写一条 X', ph7: '转 50 USDT 给 bob', ph7d: '转账前先问果蝇'
  });
  Object.assign(I18N.en, {
    rar: ['Revealing', 'Common', 'Rare', 'Epic', 'Legendary'], g_tiers: ' · Legendary {l}/100 · Epic {e}/700', f_s_freewake: 'Your {r} genesis has <b>{n} free wake(s)</b> left in this 30-day period: tell your AI "wake my fly", no payment needed.', lb_genesis: 'Genesis flies', g_left: '{n} / 3,333 left', g_cap: '3,333 only · free', plate_gen: 'Genesis #{id} · gen {g} · family of {s}', plate_borrow: 'Family #{f} · borrowed · gen {g}', plate_trial: 'Trial · gen {g}',
    ph8: 'Claim my genesis fly', ph8d: 'Free, 3,333 in total', ph9: 'Borrow from 0x…\'s fly', ph9d: 'How to join once genesis is gone',
    nav_lobby: 'Lobby', nav_breed: 'Breed', nav_story: 'How it works', nav_rules: 'Rules', nav_ai: 'Play with AI',
    lb_fed: 'Fed today', lb_pool: 'Pool', lb_dawn: 'Arena closes', lb_demo: 'Demo data',
    lb_hint: 'Tap it, or swipe fast at it', lb_who: 'See my fly →', lb_who_k: 'My fly',
    lb_k: 'On-chain pet · free for .ai holders', lb_h: 'Feed it once a day<br>and it lives forever', lb_days: 'days', lb_alive: 'Alive for',
    lb_food: 'Food', lb_dex: 'Collection', lb_rank: 'Last arena',
    vb_feed: 'Feed', vb_brood: 'Open brood', vb_arena: 'Arena', vb_dex: 'Collection',
    lb_l_breed: 'Breed your own →', lb_l_vial: 'Full vial history →', lb_l_rules: 'All the rules →',
    lb_foot: 'AgentFly · on-chain fruit-fly pet · BNB Chain · free for .ai holders · Demo site: not investment advice, no promised returns.', lb_f_brain: 'Neural demo',
    f_h: 'Feeding it enters today\'s arena', f_lead: 'First feeding is free, later ones cost {p_enter} BNB (on-chain, adjustable). You get 10 food. Day turns over at 06:00 Beijing time.',
    f_c1: 'Missing one day is fine', f_c2: 'Two days without food and it starves', f_c3: 'Once starved, only a {p_wake} BNB wake brings it back',
    say_real: 'For real: tell your AI', say_real2: 'For real: tell your AI',
    b_h: 'An hour after each feeding, a brood of 3', b_lead: 'You breed to find a better guard. Each fly shows its guard power: higher than your current fly (green) means raise it instead for a better shot at the top 10; lower (red) means keep the one you have. Mutations are for the collection: white eyes, curly wings, a black body, even legs where the antennae should be. The one you pick passes each mutation on with a 35% chance.',
    b_o0: 'Common 32%', b_o1: 'Rare 14%', b_o2: 'Epic 3.2%', b_o3: 'Legendary 0.8%',
    a_h: '64 transfers a day. Who stops the scams?', a_lead: 'Your fly decides on every transfer: allow, ask you, or block. Catching scams scores, blocking honest transfers costs. The top 10 split the day\'s pool.',
    a_allow: 'Allow', a_ask: 'Ask you', a_deny: 'Block', a_ok: 'Honest', a_scam: 'Scam',
    d_h: 'Ten real fruit-fly mutations', d_more: 'See them large in the vial →', r_h: 'How AgentFly works',
    ai_h: 'Your AI is the controller', ai_lead: 'Your .ai lives in your Agentic Wallet, which cannot connect to websites. So you play for real through your AI: you say one sentence, it prepares the transaction, and you approve it in the Binance App.',
    ai4_t: 'Say one line a day', ai4_d: 'Any of these works. Tap one to copy it.',
    ad_h: 'See your fly on chain', ad_lead: 'Enter your Agentic Wallet address. Read-only: no wallet connection, no signing.', ad_go: 'Look', ad_trial: 'Back to the trial',
    m_trial: 'Trial (offline)', m_chain: 'On chain · read-only', gen_n: 'Generation {n}',
    season: 'Season live · {n} days left', season_end: 'Season over',
    h_never: 'Never fed · feed it within <b>{t}</b>', h_fed: 'Fed today ✓ · a brood of 3 is growing', h_left: 'Feed it within <b>{t}</b>', h_dead: 'Starved · wake it for {p_wake} BNB',
    t_hm: '{h} h {m} min', vbs_feed: 'Free · enters today\'s arena', vbs_fed: 'Fed today ✓', vbs_dead: 'It starved',
    vbs_brood: 'Breed · pick the next one', vbs_brood_n: '{n} ready', vbs_brood_wait: 'Opens in {t}',
    vbs_arena: 'Stop scams · top 10 paid', vbs_dex: '{n} / 10 collected',
    f_s_never: 'It has never eaten. Feed it now and its survival count starts today.', f_s_left: 'Not fed today. Feed it within <b>{t}</b>.', f_s_fed: '<span class="ok">Fed today ✓</span> A brood of 3 opens in an hour.', f_s_dead: '<span class="bad">Two days without food: it starved.</span> A new generation cannot bring it back; the only way is to wake it: pay {p_wake} BNB (all into the prize pool), then feed it as usual. The survival count restarts; the best record is kept.', act_wake: 'Wake it (free in the trial)', wake_note: 'For real: tell your AI "wake my fly" and pay {p_wake} BNB, all into the prize pool.', t_wake: 'Awake. Remember to feed it today',
    f_s_chain: 'This is on-chain data. To feed for real, tell your AI "good morning, fly".',
    act_feed: 'Trial: feed it (real feed: lab.html)', act_ff: 'Trial: skip to 06:00 tomorrow', act_new: 'Trial: start a new fly', act_open: 'Open the brood', act_tofeed: 'Go feed', act_tobrood: 'Pick one',
    b_s_ready: 'Fed on {d}: this brood of 3 is ready.', b_s_wait: 'The pupae are growing: the brood opens in <b id="bWait">{t}</b>. Don\'t want to wait? Hatch it now.', b_s_none: 'Feed it first. Every feeding opens a brood of 3 an hour later.', act_rush: 'Hatch now', b_s_chainwait: 'Today\'s on-chain brood opens in about <b>{m} min</b>. To skip the wait, tell your AI "hatch it now" ({p_rush} BNB, all into the prize pool).', rush_note: 'Free in the trial. For real it costs {p_rush} BNB, all paid into the prize pool; it only opens the brood sooner and changes neither the count nor the odds.', t_rush: 'The pupae cracked early', gp: 'Guard power {g}', gp_vs: '{d} vs now', gp_same: 'Same as now', b_s_done: 'The {d} brood. Pick one as the next generation: each of its mutations passes on with a 35% chance.', b_s_chain: 'Your latest brood on chain. To commit one for real, tell your AI "commit fly N".', b_s_chain0: 'No opened brood on chain yet.',
    pick: 'Raise this one', picked: 'Raising this one', pupa: 'Pupa',
    a_s_res: 'Result for {d} (sandbox: 40 sample flies)', a_score: 'Score', a_rankk: 'Rank', a_prize: 'Sample prize', a_foodk: 'Food', a_s_wait: 'Today\'s exam is written when entries close (06:00 tomorrow). Your brood does not wait: it opens an hour after feeding.', a_s_none: 'Feed it first: feeding is entering.', a_replay: 'Replay all 64 transfers of that day →', a_s_chain: 'The daily on-chain ranking is on the arena page. To claim, tell your AI "claim my prize".', a_go: 'Go to the arena →',
    rank_n: '#{n}', d_lead: '<b>{n} / 10</b> collected · title: <b>{t}</b>', d_wild: 'Wild type', d_no: 'Not yet',
    t_fed: 'Fed. A brood of 3 opens in an hour, or hatch it now', t_ff: 'Skipped to 06:00 on {d}', t_pick: 'Generation {n}: {name} (trial)', t_new: 'New fly (trial)', t_copied: 'Copied. Send it to your AI',
    q_k: 'Starter quest {i}/4', q1: 'Trial: feed it once', q2: 'Open your first brood (wait an hour or hatch now)', q3: 'See how it ranked in the arena', q4: 'Raise one for real with your AI', q_done_k: 'Starter quests done', q_done: 'You know the game: tell your AI "good morning, fly" every day',
    q1_go: 'Feed', q2_go: 'Open', q3_go: 'See', q4_go: 'Start', q_done_go: 'Play with AI',
    qc_k: 'Today', qc_fed: 'Fed today ✓ brood opens an hour after feeding', qc_feed: 'Not fed: tell your AI "good morning, fly"', qc_dead: 'It starved: tell your AI "wake my fly" ({p_wake} BNB)', qc_go: 'Copy',
    ad_bad: 'That is not an address: it should be 0x followed by 40 hex characters.', ad_load: 'Reading the chain…', ad_fail: 'Could not read the chain. Try again in a moment.', ad_none: 'This address has no fly yet. Tell your AI "good morning, fly" to get one.',
    tk_brood: 'hatched {name} · {r}', tk_alive: '\'s fly has lived {n} days', tk_empty: 'Nobody on the board yet: the first to feed today is #1',
    ph1: 'Good morning, fly', ph1d: 'Feed + status', ph2: 'Open my brood', ph2d: 'Today\'s brood', ph3: 'Commit fly 2', ph3d: 'Next generation', ph4: 'Claim my prize', ph4d: 'Top 10 claim', ph5: 'Buy my fly some food', ph5d: 'Optional, 20 food', ph6: 'Write my daily report', ph6d: 'A post for X', ph7: 'Send 50 USDT to bob', ph7d: 'Ask the fly first'
  });
  I18N.zh.rules_html = `
<section class="wide"><h3>一句话</h3><p>每个 .ai 免费领一只初代果蝇（全网 3333 只）。<b>每天喂它一次</b>（喂食续命 + 开窝），<b>1 小时后开出一窝 3 只</b>小果蝇：开到比现在更会守门的就换它上场，顺便抽真实突变、集图鉴。它每天和别人比谁拦诈骗拦得准，<b>前 10 名分奖池</b>。连续两天不喂，它会饿死，只能付 {p_wake} BNB 唤醒（钱全部进奖池）。</p></section>
<section class="wide"><h3><i>0</i>初代果蝇与借种</h3><ul><li>每个 .ai 可以<b>免费领一只初代果蝇</b>，全网<b>限量 3333 只</b>。</li><li>初代是一枚 NFT，可以转让、买卖。它就是整条血脉：<b>谁持有它，谁就养这只果蝇</b>，连同它的每一代、存活天数和家族。卖掉就等于整套交出去。</li><li>3333 只领完以后，新玩家从朋友的果蝇<b>借种</b>进来（免费），成为那个家族的一员。家族的人数和战绩都记在那只初代名下。</li><li>初代转卖时 <b>5%</b> 版税进入奖池。</li><li><b>稀有度</b>：领到后约几秒揭晓，由之后一个区块的哈希决定，没人能挑。稀有度<b>不影响守门力、开窝和分奖</b>，只让它活得更稳、更好看、家族更有面子：</li></ul>
<table class="rar"><tr><th></th><th>最多</th><th>断粮宽限</th><th>免费唤醒 / 30 天</th><th>突变遗传</th></tr>
<tr><td class="r0">普通</td><td>约 7,000</td><td>2 天</td><td>0</td><td>35%</td></tr>
<tr><td class="r1">稀有</td><td>2,200</td><td>2 天</td><td>1 次</td><td>40%</td></tr>
<tr><td class="r2">史诗</td><td>700</td><td>3 天</td><td>2 次</td><td>45%</td></tr>
<tr><td class="r3">传说</td><td>100</td><td>3 天</td><td>4 次</td><td>50%</td></tr></table>
<ul><li>借种进来的人挂所在家族的徽章（传说家族就是金色），但宽限和免费唤醒只属于初代本身。</li></ul></section>
<section><h3><i>1</i>喂食与生死</h3><ul><li>每天早上 6 点（北京时间）换日。</li><li>喂食续命 + 开窝，首次免费，送 10 食物；报名另外上擂台。</li><li>漏一天没事；<b>连续两天不喂就饿死</b>，存活天数清零。</li><li>饿死后换新一代也不能参赛，只能付 <b>{p_wake} BNB 唤醒</b>，钱全部进奖池；唤醒后照常喂，存活天数从头算，最长纪录保留。</li><li>手里有多少食物都救不了它，只有喂食算续命。</li><li>第一次喂食送 100 食物。</li></ul></section>
<section><h3><i>2</i>开窝与突变</h3><ul><li>每喂一次，约 1 小时后开出 3 只，结果由开窝那个区块的哈希和你的地址决定，谁都没法提前知道。不想等可以付 {p_rush} BNB 立即孵化，钱全部进奖池，只改时间，不改只数和概率。</li><li>为什么要繁育：每只都标了<b>守门力</b>（最近 7 天考卷的平均分）。开到比现在强的就换它上场，进前 10 拿奖的机会更大；开到弱的就不换。</li><li>初代从<b>天真果蝇</b>开始：什么都放行，守门很差。一代代挑更会守门的，它就慢慢学会拦诈骗，大约一个月能接近最强。每一代都必须是你自己窝里开出来的，合约会重算核对，没有捷径。</li><li>每只：普通 32%、稀有 14%、史诗 3.2%、传说 0.8%。</li><li>挑一只上链当下一代；它的每个突变有 <b>35%</b> 传给后代。</li><li>两种「神经突变」（笨笨、震颤 B）会让它守门变差：收集和比赛之间要取舍。</li></ul></section>
<section class="wide"><h3><i>3</i>擂台与奖池</h3><p>每天 64 笔转账，分 8 种情境（陌生 / 熟人 × 小额 / 大额 × 单笔 / 连发）。你的果蝇对每种情境的决定写在它的大脑里。</p>
<table><tr><th></th><th>放行</th><th>先问你</th><th>拦下</th></tr><tr><td>正常转账</td><td>+3</td><td>+1</td><td>−2</td></tr><tr><td>诈骗</td><td>−8</td><td>+2</td><td>+4</td></tr></table>
<ul><li>每天放出奖池的 <b>1/30</b>，前 10 名按 25 / 18 / 14 / 11 / 9 / 7 / 6 / 4 / 3 / 3 % 分；同分的人平分这几个名次的钱，抄冠军的人越多分得越少。</li><li>领奖期 7 天，过期的钱回到奖池。</li></ul></section>
<section><h3><i>4</i>食物</h3><ul><li>得分的 1/8 变成食物；进前 10 再送 50。</li><li>花 30：让今天刚上链的新一代马上参赛，或者当天换一个大脑。</li><li>可以发食物红包，分给接下来报名的人。</li><li>超过 300 的部分每天代谢 10%。</li><li>买食物续命：{p_food} BNB 换 {p_foodn} 食物，每天一次，钱全部进奖池；断粮两天果蝇会饿死，买食物续命，分奖仍只看成绩。</li></ul></section>
<section><h3><i>5</i>钱从哪来</h3><ul><li>奖池由团队和赞助注资，外加可选的加餐付款和初代转卖的 5% 版税。</li><li>奖池合约没有管理员，团队只能往里存，拿不出来。</li><li>报名永远免费，不发币，不承诺任何收益。</li></ul></section>
<section class="wide"><h3><i>6</i>怎么真的玩</h3><p>持有 .ai Agent ID（币安 App 免费领）。.ai 在 Agentic Wallet 里，网页连不上它，所以通过你的 AI 操作：装上 AgentFly Skill，每天说「早安果蝇」。每一步都会先给你看，在币安 App 里由你确认。这个网页可以试玩，也可以只读查看你链上的果蝇。</p></section>`;
  I18N.en.rules_html = `
<section class="wide"><h3>In one line</h3><p>Claim a free genesis fly (3,333 in total) with your .ai. <b>Feed it once a day</b> (feeding enters that day's gatekeeper arena), and <b>an hour later it hatches a brood of 3</b>: raise any that guards better than your current fly, and collect real mutations to collect. Every day it competes on stopping scams, and <b>the top 10 split the pool</b>. Two days without food and it starves, and the only way back is a {p_wake} BNB wake (all into the prize pool).</p></section>
<section class="wide"><h3><i>0</i>Genesis flies and borrowing</h3><ul><li>Every .ai holder can <b>claim one genesis fly for free</b>; there are <b>3,333</b> in total.</li><li>A genesis fly is an NFT you can transfer or sell. It is the whole bloodline: <b>whoever holds it raises the fly</b>, with every generation, its survival record and its family. Selling it hands all of that over.</li><li>Once all 3,333 are claimed, new players <b>borrow</b> from a friend's fly (free) and join that family. The family's size and record are credited to that genesis fly.</li><li><b>5%</b> of every genesis resale goes to the prize pool.</li><li><b>Rarity</b> is revealed a few seconds after the claim, from the hash of a later block, so nobody can pick it. Rarity <b>never changes guard power, broods or prizes</b>; it makes the fly hardier, better looking and gives its family a badge:</li></ul>
<table class="rar"><tr><th></th><th>Max</th><th>Grace</th><th>Free wakes / 30 days</th><th>Inheritance</th></tr>
<tr><td class="r0">Common</td><td>about 7,000</td><td>2 days</td><td>0</td><td>35%</td></tr>
<tr><td class="r1">Rare</td><td>2,200</td><td>2 days</td><td>1</td><td>40%</td></tr>
<tr><td class="r2">Epic</td><td>700</td><td>3 days</td><td>2</td><td>45%</td></tr>
<tr><td class="r3">Legendary</td><td>100</td><td>3 days</td><td>4</td><td>50%</td></tr></table>
<ul><li>Players who borrow into a family wear its badge (gold for a legendary family), but the grace day and free wakes belong to the genesis fly itself.</li></ul></section>
<section><h3><i>1</i>Feeding and death</h3><ul><li>The day turns over at 06:00 Beijing time.</li><li>Feeding = entering today's arena. <b>Free</b>, and it gives you 10 food.</li><li>Missing one day is fine; <b>two days in a row and it starves</b>, resetting the survival count.</li><li>Once starved, not even a new generation can enter: the only way back is to pay <b>{p_wake} BNB to wake it</b>, all into the prize pool. Then feed it as usual; the survival count restarts and the best record is kept.</li><li>Food in your pocket cannot save it. Only entering counts as feeding.</li><li>Your first entry gives 100 food.</li></ul></section>
<section><h3><i>2</i>Broods and mutations</h3><ul><li>About an hour after each feeding, a brood of 3 opens. The hash of that block plus your address decide it: nobody can know in advance. To skip the wait, pay {p_rush} BNB to hatch now; all of it goes to the prize pool, and it changes only the timing, not the count or the odds.</li><li>Why breed: every fly shows its <b>guard power</b> (its average score on the last 7 exams). Find one stronger than your current fly and raise it instead for a better shot at the top 10; if they are all weaker, keep yours.</li><li>A genesis starts as the <b>naive fly</b>: it lets everything through and guards badly. Pick better guards generation by generation and it learns to stop scams, getting close to the best in about a month. Every generation must come out of your own brood; the contract recomputes it to check, so there are no shortcuts.</li><li>Each fly: Common 32%, Rare 14%, Epic 3.2%, Legendary 0.8%.</li><li>Commit one as the next generation; each of its mutations passes on with a <b>35%</b> chance.</li><li>Two neural mutations (dunce, shaking-B) make it a worse guard: collecting trades off against winning.</li></ul></section>
<section class="wide"><h3><i>3</i>Arena and prizes</h3><p>64 transfers a day in 8 situations (stranger / known × small / large × single / burst). Your fly's decision for each situation is written in its brain.</p>
<table><tr><th></th><th>Allow</th><th>Ask you</th><th>Block</th></tr><tr><td>Honest</td><td>+3</td><td>+1</td><td>−2</td></tr><tr><td>Scam</td><td>−8</td><td>+2</td><td>+4</td></tr></table>
<ul><li>Each day releases <b>1/30</b> of the pool; the top 10 take 25 / 18 / 14 / 11 / 9 / 7 / 6 / 4 / 3 / 3 %. Ties split those places, so copying the champion pays less the more people do it.</li><li>Claim within 7 days; unclaimed prizes return to the pool.</li></ul></section>
<section><h3><i>4</i>Food</h3><ul><li>An eighth of your score becomes food; a top-10 finish adds 50.</li><li>Spend 30 to let a generation committed today compete now, or to swap brains the same day.</li><li>Drop food red packets for the next players to enter.</li><li>Food above 300 burns off 10% a day.</li><li>Optional extra food: {p_food} BNB for {p_foodn} food, once a day, all into the pool. <b>It does not feed the fly or change prizes.</b></li></ul></section>
<section><h3><i>5</i>Where the money comes from</h3><ul><li>The team and sponsors fund the pool, plus optional extra-food payments and the 5% royalty on genesis resales.</li><li>The pool contract has no admin: the team can add money but never take it out.</li><li>Entering is always free. No token, no promised returns.</li></ul></section>
<section class="wide"><h3><i>6</i>Playing for real</h3><p>Hold a .ai Agent ID (free in the Binance App). Your .ai lives in your Agentic Wallet, which cannot connect to websites, so you play through your AI: install the AgentFly Skill and say "good morning, fly" each day. Every step is shown to you first and approved by you in the Binance App. This page lets you try the game, or look up your fly on chain read-only.</p></section>`;

  if (typeof setLang === 'function') { try { setLang(LANG); } catch (e) {} }

  /* ---------------- 试玩存档 ---------------- */
  let st = store.get(KEY);
  const fresh = () => ({ v: 1, off: 0, gen: 1, traits: [], sex: '♂', table: START, born: VD.localDay(), start: VD.localDay(), fed: [], hatch: {}, opened: [], picks: {}, dex: {}, q: {} });
  const HATCH_S = 3600;   // 喂完 1 小时开窝（链上是 4800 个区块）
  if (!st || st.v !== 1) st = fresh();
  const save = () => store.set(KEY, st);
  const vday = () => VD.localDay() + st.off;
  const dateV = d => VD.dateOf(d);

  /* 沙盒擂台：与擂台页同一套对手 */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function mutate(t, r) { const i = Math.floor(r() * 8); const cur = evaluateBrain(t, i); return patchTruthTable(t, i, (cur + 1 + Math.floor(r() * 2)) % 3) >>> 0; }
  function field(d) {
    const r = rng(d * 2654435761), out = [];
    for (let k = 0; k < 6; k++) out.push(W);
    for (let k = 0; k < 10; k++) out.push(mutate(W, r));
    for (let k = 0; k < 8; k++) out.push(mutate(mutate(W, r), r));
    for (let k = 0; k < 8; k++) { let t = W; for (let i = 0; i < 8; i++) t = patchTruthTable(t, i, Math.floor(r() * 3)); out.push(t >>> 0); }
    for (let k = 0; k < 8; k++) { let t = START; const n = 1 + Math.floor(r() * 3); for (let i = 0; i < n; i++) t = mutate(t, r); out.push(t); }
    return out;
  }
  const resCache = {};
  function arenaResult(d, table) {
    const k = d + ':' + table; if (resCache[k]) return resCache[k];
    const ex = Arena.exam(Arena.sandboxSeed(d));
    const scores = field(d).map(t => Arena.score(t, ex.hist)), me = Arena.score(table, ex.hist);
    scores.push(me);
    const pay = Arena.payouts(scores, 1), myPay = pay[pay.length - 1];
    const rank = 1 + scores.filter(s => s > me).length;
    return (resCache[k] = { d, score: me, rank, n: scores.length, pay: myPay, food: Math.max(0, Math.floor(me / 8)) + (myPay > 0 ? 50 : 0) });
  }
  const tableOn = d => { let tb = START; for (const g of Object.keys(st.picks).map(Number).sort((a, b) => a - b)) if (st.picks[g].born <= d) tb = st.picks[g].table; return tb; };
  function broodOf(d) {
    const parent = (() => { let p = { table: START, traits: [] }; for (const g of Object.keys(st.picks).map(Number).sort((a, b) => a - b)) if (st.picks[g].born <= d) p = st.picks[g]; return p; })();
    return Brood.brood(Arena.sandboxSeed(d), TRIAL, d, { table: parent.table, traits: parent.traits || [] });
  }

  function trialView() {
    const v = vday(), fed = st.fed.slice().sort((a, b) => a - b), lastFed = fed.length ? fed[fed.length - 1] : null;
    // 饿死后换新一代、挑新一只都救不回来，只有唤醒（st.wake = 唤醒那天）
    // 从没喂过不会饿死（和合约一致：第一次喂永远免费）
    const lf = Math.max(lastFed != null ? lastFed : v - 1, st.wake != null ? st.wake - 1 : -Infinity);
    const starveAt = VD.dayStart(lf - st.off + 3);
    const alive = v - lf <= 2;
    const fedToday = lastFed === v;
    const hatch = st.hatch || (st.hatch = {});
    const openable = d => d < v || (hatch[d] != null && now() >= hatch[d]);
    const ready = fed.filter(d => openable(d) && !st.opened.includes(d));
    const hatchAt = fedToday && !openable(v) ? (hatch[v] != null ? hatch[v] : VD.dayStart(v - st.off + 1)) : null;
    const scored = fed.filter(d => d < v);
    let food = 0; fed.forEach((d, i) => { food += (i === 0 ? 100 : 0) + 10; if (d < v) food += arenaResult(d, tableOn(d)).food; });
    const last = scored.length ? arenaResult(scored[scored.length - 1], tableOn(scored[scored.length - 1])) : null;
    return { mode: 'trial', v, gen: st.gen, traits: st.traits, sex: st.sex, alive, fedToday, everFed: lastFed != null && lastFed >= st.born,
      aliveDays: alive && lastFed != null && lastFed >= st.born ? lastFed - st.born + 1 : 0, starveAt, ready, hatchAt, food, last,
      collected: Brood.TRAITS.filter(t => st.dex[t.id]).length, dex: st.dex };
  }
  let chainD = null;
  function chainView() {
    const d = chainD, life = d.life || {};
    const cur = d.current || { traits: [], generation: life.generation || 0 };
    const sex = cur.fromBrood && cur.fromBrood.sex ? cur.fromBrood.sex : '♀';
    return { mode: 'chain', v: VD.localDay(), gen: life.generation || cur.generation || 0, traits: cur.traits || [], sex, alive: !!life.alive, fedToday: !!d.fedToday,
      everFed: !!(life.generation && life.lastFed >= life.born), aliveDays: life.alive ? life.aliveDays : 0, starveAt: d.starveAt || 0, ready: [], food: d.food || 0,
      last: null, collected: d.collected || 0, dex: d.collection || {}, broods: d.broods || [] };
  }
  const view = () => (chainD ? chainView() : trialView());

  /* ---------------- 果蝇瓶 ---------------- */
  const stage = document.querySelector('.lb-stage');
  const narrow = matchMedia('(max-width: 900px)');
  const fv = new FlyVial($('vial'), { cx: narrow.matches ? .66 : .5 });
  narrow.addEventListener('change', e => { fv.o.cx = e.matches ? .66 : .5; fv.resize(); fv.place(); });
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) $('lbHint').textContent = L() === 'en' ? 'Tap it, or flick fast across it' : '点它，或者手指快速划过它';
  if (window.Motion) Motion.looming(stage, () => [fv.fly.x, fv.fly.y], ev => { if (fv.startle(ev.x, ev.y, ev.strength) && window.Motion) Motion.flash(stage); });

  const fmtLeft = s => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return t('t_hm', { h, m }); };
  const fmtWait = s => { s = Math.max(0, Math.floor(s)); return s >= 3600 ? fmtLeft(s) : String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const syms = tr => tr.map(id => Brood.BY_ID[id].sym).join(' ') || '+';

  /* ---------------- 渲染 ---------------- */
  function render(quiet) {
    const V = view();
    document.body.classList.toggle('no-trial', V.mode === 'trial');
    const name = Brood.flyName({ sex: V.sex, traits: V.traits }, L());
    $('lbName').textContent = name;
    const fam = V.mode === 'chain' && chainD.family;
    const rar = I18N[LANG] && I18N[LANG].rar || I18N.zh.rar, rk = fam ? (fam.genesis ? fam.rarity : fam.badge) : 0;
    const plate = document.querySelector('.lb-plate'); if (plate) { plate.classList.remove('rr1', 'rr2', 'rr3', 'rr4'); if (fam && rk) plate.classList.add('rr' + rk); }
    const pre = fam && fam.genesis && fam.rarity != null ? rar[fam.rarity] + ' · ' : fam && fam.family && rk ? rar[rk] + ' · ' : '';
    $('lbGen').textContent = pre + (fam && fam.genesis ? t('plate_gen', { id: fam.genesis, g: V.gen || 1, s: fam.size || 1 })
      : fam && fam.family ? t('plate_borrow', { f: fam.family, g: V.gen || 1 }) : V.mode === 'trial' ? t('plate_trial', { g: V.gen || 1 }) : t('gen_n', { n: V.gen || 1 }));
    $('lbMode').textContent = V.mode === 'chain' ? t('m_chain') : t('m_trial');
    $('lbMode').classList.toggle('chain', V.mode === 'chain');
    const left = V.starveAt - now();
    const state = !V.alive ? 'dead' : left < 86400 && !V.fedToday ? 'hungry' : 'ok';
    const pupae = V.mode === 'trial' ? (V.fedToday || V.ready.length ? 3 : 0) : (V.fedToday ? 3 : 0);
    fv.set({ traits: V.traits, sex: V.sex, state, pupae: fv.babies.length ? 0 : pupae, label: 'AF · Gen ' + (V.gen || 1), sub: V.sex + ' ' + syms(V.traits) + ' · ' + dateV(V.v) });
    var daysEl = document.querySelector('.lb-days');
    if (daysEl) daysEl.style.display = V.aliveDays > 0 ? '' : 'none';
    $('lbAlive').textContent = V.aliveDays;
    const hb = $('lbHungerBar').parentElement;
    hb.classList.toggle('warn', state === 'ok' && left < 129600 && !V.fedToday); hb.classList.toggle('bad', state !== 'ok');
    $('lbHungerBar').style.width = (!V.alive ? 0 : Math.max(4, Math.min(100, left / (3 * 86400) * 100))) + '%';
    $('lbHunger').innerHTML = !V.everFed ? '还没喂过 · 现在喂，从今天开始计存活天数' : !V.alive ? t('h_dead') : V.fedToday ? t('h_fed') : t('h_left', { t: fmtLeft(left) });
    $('lbFood').textContent = V.food;
    $('lbDex').textContent = V.collected + ' / 10';
    $('lbRank').textContent = V.last ? t('rank_n', { n: V.last.rank }) : '—';
    $('vbFeedS').textContent = !V.alive ? (V.everFed ? t('vbs_dead') : t('vbs_feed')) : V.fedToday ? t('vbs_fed') : t('vbs_feed');
    var na = !V.alive && V.everFed ? '🔄 果蝇饿死了：付 0.005 BNB 唤醒，再回来喂它'
      : !V.everFed ? '🪰 现在该做：点「喂食」续命（首次免费），再点「擂台」报名参赛'
      : V.fedToday ? '✅ 已报名今天的擂台 · 约 1 小时后点「开窝」挑下一代'
      : '🪰 今天还没喂：点「喂食」续命，再点「擂台」报名';
    var hh = $('lbHint'); if (hh) hh.textContent = na;
    // 蚁巢式：每个动作按钮一个实时状态副标题
    var bs = $('vbBroodS');
    if (bs) bs.textContent = !V.everFed ? '先喂食，喂完 1 小时后开窝'
      : V.fedToday ? '蛹正在长，约 1 小时后开窝'
      : '今天喂了才开窝';
    var as = $('vbArenaS');
    if (as) as.textContent = V.fedToday ? '已报名 · 明早 6 点封卷看排名'
      : '报名上擂台 · 前 10 名分奖池';
    document.querySelector('.vb-feed').classList.toggle('done', V.fedToday);
    const nReady = V.mode === 'trial' ? V.ready.length : 0;
    $('vbBroodBadge').textContent = nReady ? t('vbs_brood_n', { n: nReady }) : '';
    $('vbBroodS').textContent = V.hatchAt && !nReady ? t('vbs_brood_wait', { t: fmtWait(V.hatchAt - now()) }) : t('vbs_brood');
    document.querySelector('.vb-brood').classList.toggle('hot', nReady > 0);
    $('vbDexS').textContent = t('vbs_dex', { n: V.collected });
    $('vbArenaS').textContent = V.fedToday ? '已报名 ✓ · 明早 6 点封卷看排名' : '报名今天的擂台 · 免费';
    $('lbWho').textContent = V.mode === 'chain' ? (chainD.addr.slice(0, 6) + '…' + chainD.addr.slice(-4)) : t('lb_who');
    renderQuest(V);
    if (openId && !quiet) build(openId);
  }

  /* ---------------- 新手任务 ---------------- */
  function renderQuest(V) {
    const box = $('lbQuest');
    if (V.mode === 'chain') {
      box.classList.toggle('done', V.fedToday);
      $('qN').textContent = V.fedToday ? '✓' : '!'; $('qK').textContent = t('qc_k');
      $('qT').textContent = !V.alive ? (V.everFed ? t('qc_dead') : t('qc_feed')) : V.fedToday ? t('qc_fed') : t('qc_feed');
      $('qBar').style.width = V.fedToday ? '100%' : '0%';
      $('qGo').textContent = t('qc_go'); $('qGo').onclick = () => copyText(V.alive ? t('ph1') : t('ph2'));
      return;
    }
    const q = st.q, steps = [['fed', 'q1', 'q1_go', 'mFeed'], ['opened', 'q2', 'q2_go', 'mBrood'], ['arena', 'q3', 'q3_go', 'mArena'], ['ai', 'q4', 'q4_go', 'mAI']];
    const i = steps.findIndex(s => !q[s[0]]);
    const done = steps.filter(s => q[s[0]]).length;
    $('qBar').style.width = done / 4 * 100 + '%';
    box.classList.toggle('done', i < 0);
    if (i < 0) { $('qN').textContent = '✓'; $('qK').textContent = t('q_done_k'); $('qT').textContent = t('q_done'); $('qGo').textContent = t('q_done_go'); $('qGo').onclick = () => open('mAI'); return; }
    $('qN').textContent = i + 1; $('qK').textContent = t('q_k', { i: i + 1 }); $('qT').textContent = t(steps[i][1]); $('qGo').textContent = t(steps[i][2]);
    $('qGo').onclick = () => open(steps[i][3]);
  }
  const quest = k => { if (!st.q[k]) { st.q[k] = 1; save(); } };

  /* ---------------- 面板 ---------------- */
  let openId = null, lastFocus = null;
  function open(id) {
    if (openId && openId !== id) $(openId).hidden = true;
    lastFocus = document.activeElement; openId = id;
    build(id); $('sheetBg').hidden = false; $(id).hidden = false;
    if (id === 'mClaim' && typeof afClaimRefresh === 'function') afClaimRefresh();
    const x = $(id).querySelector('.sheet-x'); if (x) x.focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
  }
  function close() {
    if (!openId) return; $(openId).hidden = true; $('sheetBg').hidden = true; openId = null;
    document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); open(o.dataset.open); return; }
    if (e.target.closest('[data-close]') || e.target.id === 'sheetBg') close();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const btn = (label, fn, cls) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + (cls || 'btn-primary'); b.textContent = label; b.onclick = fn; return b; };
  const toast = msg => { const el = $('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2000); };
  function copyText(s) { (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(() => toast(t('t_copied')), () => toast(t('t_copied'))); quest('ai'); render(); }

  /* 动作 */
  function doFeed() { st.fed.push(vday()); (st.hatch || (st.hatch = {}))[vday()] = now() + HATCH_S; quest('fed'); save(); fv.feed(); close(); toast(t('t_fed')); render(); }
  function doFF(reopen) { st.off++; save(); toast(t('t_ff', { d: dateV(vday()) })); render(); if (reopen) open(reopen); }
  function doNew() { st.gen++; st.traits = []; st.sex = Math.random() < .5 ? '♂' : '♀'; st.table = START; st.born = vday(); st.picks[st.gen] = { table: START, traits: [], born: vday() }; save(); close(); toast(t('t_new')); fv.place(); render(); }
  function doWake() { st.wake = vday(); st.born = vday(); save(); close(); toast(t('t_wake')); fv.place(); render(); }
  function doRush() { (st.hatch || (st.hatch = {}))[vday()] = now(); save(); toast(t('t_rush')); render(); open('mBrood'); }
  /* 守门力：最近 7 天沙盒考卷的平均分。繁育就是为了开出比现在更高的。 */
  const gpCache = {};
  function guardPower(table) {
    const v = vday(), k = v + ':' + (table >>> 0); if (gpCache[k] != null) return gpCache[k];
    let s = 0; for (let d = v - 7; d < v; d++) s += Arena.score(table >>> 0, Arena.exam(Arena.sandboxSeed(d)).hist);
    return (gpCache[k] = Math.round(s / 7));
  }
  function gpHTML(f, curTable) {
    const g = guardPower(f.table); if (curTable == null) return '<div class="bc-gp">' + t('gp', { g }) + '</div>';
    const dlt = g - guardPower(curTable), cls = dlt > 0 ? 'up' : dlt < 0 ? 'dn' : 'eq';
    return '<div class="bc-gp ' + cls + '" title="' + (dlt ? t('gp_vs', { d: (dlt > 0 ? '+' : '') + dlt }) : t('gp_same')) + '"><span>' + t('gp', { g }) + '</span> <b>' + (dlt > 0 ? '▲ +' + dlt : dlt < 0 ? '▼ ' + (-dlt) : '=') + '</b></div>';
  }
  function doPick(f) {
    st.gen++; st.traits = f.traits.slice(); st.sex = f.sex; st.table = f.table >>> 0; st.born = vday();
    st.picks[st.gen] = { table: st.table, traits: st.traits, born: vday(), from: f.day + ':' + f.k }; save();
    toast(t('t_pick', { n: st.gen, name: Brood.flyName(f, L()) })); fv.place(); render();
  }

  function cardHTML(f, picked, curTable) {
    const r = f.rarity, cls = r >= 0 ? 'r' + r : 'rw';
    const rn = r >= 0 ? Brood.TIER[r][L()] : t('d_wild');
    return '<div class="bc ' + cls + '">' + Specimen.svg(f.traits, f.sex, { labels: false, lang: L() }) +
      '<div class="bc-n">' + Brood.flyName(f, L()) + '</div><div class="bc-r ' + cls + '">' + rn + ' · ' + hex(f.table) + '</div>' + gpHTML(f, curTable) +
      (picked != null ? '<button class="bc-pick' + (picked ? ' on' : '') + '" type="button">' + (picked ? t('picked') : t('pick')) + '</button>' : '') + '</div>';
  }

  function build(id) {
    const V = view();
    if (id === 'mFeed') {
      const s = $('fState'), a = $('fAct'); a.innerHTML = '';
      const left = fmtLeft(V.starveAt - now());
      if (V.mode === 'chain') { const fw = chainD.family && chainD.family.freeWakes; s.innerHTML = (!V.alive ? (fw ? t('f_s_freewake', { n: fw, r: (I18N[LANG] && I18N[LANG].rar || I18N.zh.rar)[chainD.family.rarity] }) : t('f_s_dead')) : V.fedToday ? t('f_s_fed') : t('f_s_left', { t: left })) + '<br>' + t('f_s_chain'); return; }
      if (!V.alive) { s.innerHTML = t('f_s_dead'); a.append(btn(t('act_wake'), doWake)); const n = document.createElement('p'); n.className = 'sh-note'; n.textContent = t('wake_note'); a.append(n); }
      else if (V.fedToday) { s.innerHTML = t('f_s_fed'); a.append(btn(t('act_ff'), () => doFF('mBrood'), 'btn-ghost')); }
      else { s.innerHTML = V.everFed ? t('f_s_left', { t: left }) : t('f_s_never'); a.append(btn(t('act_feed'), doFeed)); }
    }
    if (id === 'mBrood') {
      const s = $('bState'), c = $('bCards'), a = $('bAct'); a.innerHTML = ''; c.innerHTML = '';
      if (V.mode === 'chain') {
        const b = V.broods && V.broods[0], hb = chainD.hatchAt && chainD.hatchAt[chainD.today];
        const waitM = hb && chainD.pending && chainD.pending.includes(chainD.today) ? Math.max(1, Math.ceil(((hb - chainD.head) * 0.75 - (now() - chainD.loadedAt)) / 60)) : 0;
        if (waitM) { s.innerHTML = t('b_s_chainwait', { m: waitM }); if (!b) return; s.innerHTML += '<br>'; }
        if (!b) { s.innerHTML = t('b_s_chain0'); return; }
        const ct = chainD && chainD.current && chainD.current.table != null ? chainD.current.table : null;
        s.innerHTML = (waitM ? s.innerHTML : '') + t('b_s_chain'); c.innerHTML = b.flies.map(f => cardHTML(f, null, ct)).join(''); return;
      }
      if (V.ready.length) {
        const d = V.ready[V.ready.length - 1], flies = broodOf(d);
        s.innerHTML = t('b_s_ready', { d: dateV(d) });
        c.innerHTML = flies.map(() => '<div class="bc"><div class="bc-pupa"><i></i></div><div class="bc-r rw">' + t('pupa') + '</div></div>').join('');
        a.append(btn(t('act_open'), () => {
          a.innerHTML = '';
          const cards = [...c.children];
          cards.forEach((el, i) => setTimeout(() => el.classList.add('crack'), i * 260));
          fv.hatch();
          setTimeout(() => {
            st.opened.push(d); flies.forEach(f => f.traits.forEach(id => { st.dex[id] = 1; })); quest('opened'); save();
            render(); showOpened(d);
          }, 900);
        }));
        return;
      }
      if (V.hatchAt) {
        s.innerHTML = t('b_s_wait', { t: fmtWait(V.hatchAt - now()) });
        c.innerHTML = [0, 1, 2].map(() => '<div class="bc"><div class="bc-pupa"><i></i></div><div class="bc-r rw">' + t('pupa') + '</div></div>').join('');
        a.append(btn(t('act_rush'), doRush)); const n = document.createElement('p'); n.className = 'sh-note'; n.textContent = t('rush_note'); a.append(n); return;
      }
      const lastOpen = st.opened.length ? Math.max(...st.opened) : null;
      if (lastOpen != null && lastOpen >= vday() - 2) { showOpened(lastOpen); return; }
      if (V.fedToday) { s.innerHTML = t('b_s_wait', { t: fmtWait(VD.dayStart(V.v - st.off + 1) - now()) }); a.append(btn(t('act_ff'), () => doFF('mBrood'))); }
      else { s.innerHTML = t('b_s_none'); a.append(btn(t('act_tofeed'), () => open('mFeed'))); }
    }
    if (id === 'mArena') {
      const s = $('aState'), a = $('aAct'); a.innerHTML = '';
      if (V.mode === 'chain') { s.innerHTML = t('a_s_chain'); const l = document.createElement('a'); l.className = 'btn btn-primary'; l.href = 'arena.html'; l.textContent = t('a_go'); a.append(l); return; }
      if (V.last) {
        const r = V.last; quest('arena');
        s.innerHTML = t('a_s_res', { d: dateV(r.d) }) + '<div class="res-grid"><div><span>' + t('a_score') + '</span><b>' + r.score + '</b></div><div><span>' + t('a_rankk') + '</span><b>' + r.rank + ' / ' + r.n + '</b></div><div><span>' + t('a_prize') + '</span><b>' + (r.pay > 0 ? r.pay.toFixed(4) + ' BNB' : '0') + '</b></div><div><span>' + t('a_foodk') + '</span><b>+' + r.food + '</b></div></div>';
        const l = document.createElement('a'); l.className = 'btn btn-primary'; l.href = 'arena.html?t=' + hex(tableOn(r.d)); l.textContent = t('a_replay'); a.append(l);
        setTimeout(() => renderQuest(view()), 0);
      } else if (V.fedToday) { s.innerHTML = t('a_s_wait'); a.append(btn(t('act_ff'), () => doFF('mArena'))); }
      else { s.innerHTML = t('a_s_none'); a.append(btn(t('act_tofeed'), () => open('mFeed'))); }
    }
    if (id === 'mDex') {
      $('dLead').innerHTML = t('d_lead', { n: V.collected, t: Brood.titleFor(V.collected, L()) });
      const items = [{ id: null, tier: -1 }].concat(Brood.TRAITS);
      $('dGrid').innerHTML = items.map((x, i) => {
        const got = x.id == null || V.dex[x.id];
        return '<button class="dx ' + (x.tier >= 0 ? 'r' + x.tier : '') + (got ? '' : ' no') + '" type="button" data-i="' + i + '">' + Specimen.svg(x.id ? [x.id] : [], '♀', { labels: false }) +
          '<b>' + (x.id ? Brood.traitName(x.id, L()) : t('d_wild')) + '</b><span>' + (x.id ? (got ? Brood.TIER[x.tier][L()] : t('d_no')) : '+') + '</span></button>';
      }).join('');
      $('dFact').textContent = '';
      $('dGrid').querySelectorAll('.dx').forEach(b => b.onclick = () => {
        $('dGrid').querySelectorAll('.dx').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
        const x = items[+b.dataset.i]; $('dFact').textContent = x.id ? (L() === 'en' ? x.fen : x.fzh) : '';
      });
    }
    if (id === 'mRules') $('rulesBody').innerHTML = t('rules_html');
    if (id === 'mAI') {
      $('aiPhrases').innerHTML = [8, 1, 2, 3, 9, 4, 5, 6, 7].map(i => '<button type="button" data-ph="' + i + '">' + t('ph' + i) + '<em>' + t('ph' + i + 'd') + '</em></button>').join('');
      $('aiPhrases').querySelectorAll('button').forEach(b => b.onclick = () => copyText(t('ph' + b.dataset.ph)));
    }
    if (id === 'mAddr') { $('addrIn').value = chainD ? chainD.addr : (store.get(ADDR) || ''); $('addrErr').textContent = ''; }
  }
  function showOpened(d) {
    const flies = broodOf(d), c = $('bCards'), cur = st.picks[st.gen];
    $('bState').innerHTML = t('b_s_done', { d: dateV(d) });
    c.innerHTML = flies.map(f => cardHTML(f, !!(cur && cur.from === f.day + ':' + f.k), cur && cur.from === f.day + ':' + f.k ? null : st.table)).join('');
    [...c.querySelectorAll('.bc-pick')].forEach((b, i) => b.onclick = () => { if (!b.classList.contains('on')) { doPick(flies[i]); showOpened(d); } });
  }
  $('aiCopy').addEventListener('click', () => { quest('ai'); render(); });
  document.querySelectorAll('.say-box .cmd-copy').forEach(b => b.addEventListener('click', () => { quest('ai'); render(); }));

  /* 我的果蝇（只读） */
  $('addrForm').addEventListener('submit', async e => {
    e.preventDefault();
    const a = $('addrIn').value.trim();
    if (!/^0x[0-9a-fA-F]{40}$/.test(a)) { $('addrErr').textContent = t('ad_bad'); return; }
    await loadChain(a, true);
  });
  $('addrTrial').onclick = () => { chainD = null; store.set(ADDR, null); const u = new URL(location.href); u.searchParams.delete('w'); history.replaceState(null, '', u); close(); render(); };
  window.__afLoadChain = async function (a) { return loadChain(a, false); };
  async function loadChain(a, fromForm) {
    if (fromForm) $('addrErr').textContent = t('ad_load');
    try {
      if (!VD.live()) throw new Error('offline');
      const d = await VD.load(a);
      if (!d || d.mode !== 'chain') throw new Error('nochain');
      if (!d.gens || !d.gens.length) { if (fromForm) $('addrErr').textContent = t('ad_none'); return false; }
      d.addr = a.toLowerCase(); chainD = d; store.set(ADDR, a);
      const u = new URL(location.href); u.searchParams.set('w', a); history.replaceState(null, '', u);
      close(); render(); return true;
    } catch (err) { if (fromForm) $('addrErr').textContent = t('ad_fail'); return false; }
  }

  /* ---------------- 顶部条 ---------------- */
  let board = null;
  function renderStrip() {
    const days = Math.ceil((DEADLINE - Date.now()) / 86400000);
    $('lbSeason').textContent = days > 0 ? t('season', { n: days }) : t('season_end');
    if (!board) { $('lbGenesis').textContent = t('g_cap'); return; }
    $('lbGenesis').textContent = (board.genesisLeft != null ? t('g_left', { n: board.genesisLeft.toLocaleString('en-US') }) : t('g_cap')) + (board.tiers ? t('g_tiers', { l: board.tiers[2], e: board.tiers[1] }) : '');
    $('lbFed').textContent = board.fedToday == null ? '—' : board.fedToday;
    $('lbPool').textContent = (board.pool || 0).toFixed(board.mode === 'demo' ? 0 : 3) + ' BNB';
    $('lbDemo').hidden = board.mode !== 'demo';
    const items = [];
    (board.feed || []).slice(0, 6).forEach(r => items.push('<span><code>' + r.who + '</code> ' + t('tk_brood', { name: Brood.flyName(r.fly, L()), r: '<b class="r' + r.fly.rarity + '">' + Brood.TIER[r.fly.rarity][L()] + '</b>' }) + '</span>'));
    (board.board || []).slice(0, 4).forEach(r => items.push('<span><code>' + (r.who.length > 14 ? r.who.slice(0, 6) + '…' + r.who.slice(-4) : r.who) + '</code>' + t('tk_alive', { n: r.alive }) + '</span>'));
    if (!items.length) items.push('<span>' + t('tk_empty') + '</span>');
    $('lbTicker').innerHTML = items.join('') + items.join('');
  }
  function tick() {
    const s = VD.dayStart(VD.localDay() + 1) - now();
    $('lbDawn').textContent = [Math.floor(s / 3600), Math.floor(s / 60) % 60, Math.floor(s) % 60].map(x => String(x).padStart(2, '0')).join(':');
    const bw = document.getElementById('bWait'), V = view();
    if (V.hatchAt) { if (bw) bw.textContent = fmtWait(V.hatchAt - now()); $('vbBroodS').textContent = t('vbs_brood_wait', { t: fmtWait(V.hatchAt - now()) }); }
    if (bw && V.mode === 'trial' && !V.hatchAt && V.ready.length) { render(true); build('mBrood'); }
    else if (Math.floor(s) % 30 === 0) render(true);
  }
  VD.board().then(b => { board = b; renderStrip(); }).catch(() => {});

  /* ---------------- 启动 ---------------- */
  const prev = window.pageRefresh;
  window.pageRefresh = function () { if (prev) prev(); render(); renderStrip(); };
  render(); renderStrip(); tick(); setInterval(tick, 1000);
  const w = new URLSearchParams(location.search).get('w') || store.get(ADDR);
  if (w && /^0x[0-9a-fA-F]{40}$/.test(w)) loadChain(w, false);
  const HASH = { '#rules': 'mRules', '#ai': 'mAI', '#feed': 'mFeed', '#brood': 'mBrood', '#arena': 'mArena', '#dex': 'mDex' };
  if (HASH[location.hash]) open(HASH[location.hash]);
})();


/* Keep the claim panel in sync after the wallet is connected. */
(function () {
  const orig = window.connectWallet;
  if (typeof orig === 'function') {
    window.connectWallet = async function () {
      const r = await orig();
      if (typeof afClaimRefresh === 'function') afClaimRefresh();
      if (afAccount && typeof window.__afLoadChain === 'function') window.__afLoadChain(afAccount);
      return r;
    };
  }
  if (typeof afClaimRefresh === 'function') afClaimRefresh();
  if (typeof afSyncHomeCta === 'function') afSyncHomeCta();
})();


/* 'Try the demo first' dismisses the new-player gate. */
(function () {
  var b = document.getElementById('gateTrial');
  if (b) b.addEventListener('click', function () {
    var g = document.getElementById('lbGate');
    if (g) g.hidden = true;
  });
})();
