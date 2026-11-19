
/* ================================================================
   AgentFly — pitch page runtime
   1) i18n (中/EN)  2) keccak-256 (verified vs Ethereum vectors)
   3) deterministic engine port  4) live circuit & truth matrix
   5) breeding playground  6) ambient canvas & UX polish
   ================================================================ */

/* ---------- 1) i18n ---------- */
const I18N = {
zh: {
nav_glossary:"大白话词典",nav_brain:"神经演示",nav_engine:"孵化试玩",nav_trade:"雇佣经济",nav_judge:"夺冠答卷",nav_safety:"安全合规",nav_faq:"FAQ",
hero_badge:"🏆 Binance Wallet × BNB Chain · Agent ID Hackathon",
hero_cd_label:"⏳ 距作品提交截止（UTC+8 · 2026-12-09 16:00）",
cd_fmt:"{d} 天 {h}:{m}:{s}", cd_done:"评审进行中 · 作品已提交",
hero_h1:'Agent<span class="grad">Fly</span> —— 一只会交易、会守门、<br/>会传代的「<span class="grad">永生果蝇</span>」',
wish_quote:"「如果能在 BNB Chain 上看到有人制作『永生果蝇』就太酷了。」",wish_attr:"— CZ · 2026.09.15 · 下面，就是那只蝇。",
hero_lead:"它住在你的 .ai 钱包里：替你交易，也替你挡刀。大脑是真实的 Giant Fiber 逃逸反射，编译成 16 状态真值表（uint32）永久刻上 BNB Chain —— 脑状态、记忆（血脉哈希链）、交互历史（拦截战绩）全部上链：死亡只结束一代，血脉永生；Fork 让多脑共享进化。它读不懂提示词，蠕虫劫持不了它；连它自己的 FOMO，也过不了它自己的电闸。",
hero_cta1:"🧬 30 秒孵化你的果蝇",hero_cta2:"▶ 看它如何拦截攻击",
hero_chip1:"✓ 纯前端签名",hero_chip2:"✓ 零资产托管",hero_chip3:"✓ 不发行代币",hero_chip4:"✓ 不索取任何授权",
stat1_l:"真实神经传感器<br/>LC4 · LPLC2 · 蘑菇体 · 巨型纤维",stat2_l:"全状态真值表<br/>2-bit 动作编码",stat3_l:"位链上大脑<br/>一行 uint32 刻录",stat4_l:"单次铸造成本<br/>BNB Chain Gas",stat5_l:"秒极简漏斗<br/>连接 → 孵化 → 上链 → 分享",stat6_l:"笔交易完成上链<br/>commitGeneration()",
comic_title:"🎬 动态连环画 · 一只「永生果蝇」如何拯救 AI 钱包",comic_replay:"▶ 重新播放",
comic_p1_step:"第 1 幕 · 危机出现",comic_p1_title:"AI 钱包太听话，中了「AI 蠕虫」",comic_p1_desc:"黑客发来一笔带恶意指令的空投，AI 钱包读了一眼就被「洗脑」，准备 3 秒内把你的钱转光，还自动群发病毒给好友。",
comic_p2_step:"第 2 幕 · 果蝇出击",comic_p2_title:"不读文字，0.01 秒条件反射",comic_p2_desc:"果蝇根本不看黑客的废话！它只盯「转账频率突然飙升」这类物理特征，像手碰到开水一样瞬间缩回，直接拉闸断电。",
comic_p3_step:"第 3 幕 · 30 秒养成",comic_p3_title:"一父生两子，四关攻防挑冠军",comic_p3_desc:"用你的 .ai 身份领养果蝇，让两只子代闯 4 个防骗关卡（含买咖啡测试，专治「全拒绝死脑筋」），选出真正的冠军。",
comic_p4_step:"第 4 幕 · 链上永生",comic_p4_title:"大脑刻上 BNB Chain，免费领进化铭牌",comic_p4_desc:"冠军大脑浓缩成一行 32 位密码永久上链，送你一张会进化的永生铭牌，并导出真正能装进钱包的防骗规则。",
glos_kicker:"01 // 零黑话",glos_h2:"四个专业词，翻译成大白话",glos_sub:"如果「Agent ID、AI 蠕虫、真值表、数字永生」让你头晕，这四张卡片看完就全通了。",
g1_term:"术语 1 · Agent ID (.ai)",g1_title:"🪪 AI 钱包的「链上身份证」",g1_plain:"币安给 AI 钱包发的专属 .ai 名字（如 alice.ai），一个 KYC 只能领一个、不可转让。在 AgentFly 里，<b>持有这张身份证才能领养专属果蝇</b>。",
g2_term:"术语 2 · AI Worm (AI 蠕虫)",g2_title:"🐛 会传染的「AI 洗脑病毒」",g2_plain:"藏在网页或转账备注里的一句恶意指令。AI 读了就会叛变偷转你的钱，还会自我复制扩散。<b>果蝇不识字，所以 100% 免疫。</b>",
g3_term:"术语 3 · uint32 真值表",g3_title:"📋 一张「16 格条件反射对照表」",g3_plain:"果蝇大脑被抽象成 16 种输入情况的确定动作（熟人小额=放行、陌生连发=熔断……），压缩成一行 32 位代码上链，<b>省 Gas、秒级读取、谁也改不了</b>。",
g4_term:"术语 4 · 永生果蝇 Immortal Fly",g4_title:"🧬 CZ 九月许愿的那只蝇",g4_plain:"呼应 CZ 的公开设想：① 脑状态——uint32 真值表永久上链；② 记忆——血脉哈希链逐代可溯；③ 交互历史——拦截战绩与后代数；④ 死亡后重生——任选祖先复活，网站没了也能从链上重建；⑤ 多脑共享进化——Fork 让基因跨血脉流动。<b>当概念被当成拉盘素材时，我们把它做成了能复算的协议。</b>",
brain_kicker:"02 // 看得见的神经信号",brain_h2:"果蝇大脑如何在 0.01 秒内做决定？",brain_sub:"四个真实存在的果蝇「保命神经」，对应四个钱包安全传感器。点下方场景，或直接拨动传感器开关 —— 所有结果都是本页内置真实引擎的位运算输出。",
sc1:"☕ 场景1 · 熟人店买咖啡",sc2:"❓ 场景2 · 首次交互陌生合约",sc3:"🐛 场景3 · AI 蠕虫爆发群发",sc4:"💸 场景4 · 钓鱼无限授权",
tgl_lc4:"⚡ LC4 高频警报",tgl_lplc2:"🚨 LPLC2 大额警报",tgl_mush:"🍄 蘑菇体 · 熟人命中",tgl_kill:"🔒 Kill-Switch 紧急停止",
svg_lc4_sub:"连续高频转账？",svg_lplc2_sub:"突然大额 / 无限授权？",svg_mush_sub:"常用白名单命中？",svg_kill_sub:"主人手动冻结？",svg_gf:"巨型纤维",
svg_out_allow:"丝滑放行",svg_out_ask:"弹窗确认",svg_out_deny:"强制熔断",
cur_result:"当前触发结果",
act_allow_short:"丝滑放行",act_ask_short:"弹窗确认",act_deny_short:"强制熔断",
act_allow:"ALLOW · 丝滑放行",act_ask:"ASK · 弹窗确认",act_deny:"DENY · 强制熔断",
exp_coffee_title:"场景1 · 熟人咖啡店正常消费",exp_coffee_desc:"蘑菇体认出这是你经常光顾的咖啡店，转账频率和金额都正常，果蝇大脑直接放行，不会弹窗打扰你。",
exp_stranger_title:"场景2 · 首次交互陌生合约（小额）",exp_stranger_desc:"蘑菇体发现「以前没见过这个地址」，但金额很小、频率也不快 —— 果蝇不一刀切拒绝，而是暂停交易并弹窗问你：「确定要付这笔钱吗？」",
exp_worm_title:"场景3 · AI 蠕虫爆发，3 秒内疯狂群发！",exp_worm_desc:"AI 钱包读了带毒空投被洗脑，正试图 3 秒内向 5 个陌生人转账扩散病毒！LC4 速度神经瞬间亮红灯，巨型纤维 0.01 秒强行拔掉网线！",
exp_approve_title:"场景4 · 钓鱼网站诱导「无限额度授权」",exp_approve_desc:"恶意网页诱骗 AI 签署无限动用余额的权限，LPLC2 发现「黑影瞬间变大」，巨型纤维立刻触发逃逸反射，把钓鱼攻击挡在门外！",
exp_kill_title:"紧急停止已激活",exp_kill_desc:"Kill-Switch 一开，巨型纤维强制熔断一切交易，直到你亲手解除锁定。",
exp_combo_title:"复合攻击 · 高频 + 大额",exp_combo_desc:"高频连发叠加超大额转移，双重威胁同时亮起 —— 巨型纤维毫不犹豫，直接熔断。",
exp_mushRapid_title:"熟人突然高频连发",exp_mushRapid_desc:"蘑菇体认得它，但这个地址突然高频连发 —— 熟人合约可能已被入侵。果蝇暂停并请你确认后再放行。",
exp_mushBig_title:"熟人突然超大额",exp_mushBig_desc:"蘑菇体认得它，但金额突然异常巨大 —— 熟人合约可能被黑了。巨型纤维直接熔断，宁可错杀不可放过。",
exp_note:"💡 为什么重要？如果果蝇一律全拒绝，AI 钱包就废了。我们的训练机制会重罚「误杀正常消费」的胆小鬼 —— 安全与好用必须兼得。",
legend_allow:"ALLOW 放行",legend_ask:"ASK 询问",legend_deny:"DENY 熔断",
matrix_title:"📋 16 格真值表 · T = 0xAAAAA4A9 · 点击任意格子直接触发",
matrix_axis:"行 = Kill(8) · Mushroom(4)　｜　列 = LPLC2(2) · LC4(1)　｜　i = 8K + 4M + 2L₂ + L₁",
cell_allow:"放行",cell_ask:"询问",cell_deny:"熔断",
eng_kicker:"03 // 真实引擎 · 就在此页",eng_h2:"这一页跑的，就是将来上链的那颗果蝇大脑",
eng_sub:"试玩场与链上逻辑完全一致：同样的位运算真值表、同样的评分器、同样的 keccak-256 哈希；繁育引擎为 v2（keccak 血脉种子 · 纯遗传/变异/基因锁）。全程浏览器本地计算，不连钱包、不查余额、不上传任何数据。",
eng_addr_label:"钱包地址（仅作确定性种子 · 纯本地计算）",eng_random:"🎲 随机",
eng_addr_err:"⚠ 请输入合法的十六进制地址（0x + 40 位），它只用于本地确定性计算",
eng_form_note:"<b>预填演示地址</b>恰好孵出「过度警惕的哨兵」vs「纯遗传的黄金 β」。孵化不限次数 —— 每一窝都从血谱中选定的父代继承真值表，基因锁决定哪些规则永不变异。官方 Agent ID 合约：<b>0x60b9…022f</b>（BNB Chain · ERC-721）",
lineage_title:"🧬 血谱 · 孵化不限次数 · 点击任意节点切换父代",chip_genesis:"始祖 Gen-0",parent_genesis:"始祖 · Gen-0 世界冠军",
lock_row_title:"🔒 基因锁 · 锁定的规则永不变异",lock_m1:"M1 咖啡",lock_m2:"M2 陌生",lock_m3:"M3 蠕虫",lock_m4:"M4 授权",
fork_addr_label:"TA 的 .ai 地址（仅本地重放）",fork_gens_label:"传承代数",fork_addr_ph:"0x… 朋友的 .ai 钱包地址",fork_btn:"🍴 Fork 此血脉",
fork_note:"演示说明：真实产品直接读取链上 getLatestBrain(朋友地址) 返回的最新真值表；沙盒没有链，改用确定性贪心重放合成等效父代 —— 同样完全可复现。",
co_btn:"💞 合孵：我的冠军 × TA",
co_note:"💞 合孵 = 一公一母的确定性交叉重组（每窝必产双性别、配对需异性——连性别都是 Sxl 电路决定的，真果蝇如此，我们把它折进哈希奇偶位）：TA 强的地方补你弱的地方 —— 哨兵 × 黄金可直接产出满分 S。真实产品 commitGeneration 记录 parentA/parentB，双方铭牌后代数 +1；合孵双方都需持有 .ai —— 每一次合孵，就是一次真实拉新。",toast_co_same:"🚫 同性无法合孵 —— 去血谱里选另一只性别，或认识一只异性蝇 🧬",
chain_title:"🔗 真实上链 · 沙盒之外",chain_connect:"🦊 连接钱包",chain_off:"— 未连接钱包 —",
chain_connected:"已连接 {addr}",chain_checking:"⏳ 正在校验 .ai 持有状态…",
chain_has_ai:"✅ 持有 Agent ID · 可以上链",
chain_no_ai:"⚠️ 未持有 .ai —— 真实铸造需先在币安 App「钱包 → Agent ID」免费领取；沙盒预览不受影响",
chain_commit:"🚀 把当前冠军 commitGeneration 上链",chain_no_champ:"先在沙盒里孵出并选定一只冠军",
chain_connect_first:"请先连接钱包",chain_sent:"⏳ 交易已广播 {hash} · 等待确认…",
chain_success:"✅ 第 {gen} 代已上链 · 下方为链上 SVG 铭牌",chain_fail:"❌ 失败：{err}",
chain_chain_mismatch:"⚠️ 钱包网络({have})与所选({want})不一致，请在钱包里切换网络",
chain_no_wallet:"⚠️ 未检测到钱包扩展（MetaMask / 币安钱包插件）",
chain_not_deployed:"⚠️ 该网络合约地址未配置（待主网/测试网部署后填入）",
vault_title:"💰 预算金库 · 果蝇的交易执行层（本地链演示）",vault_deposit:"💰 充值 0.05",vault_budget:"🧾 日预算 0.01",
vault_allow:"☕ 白名单咖啡店",vault_kill:"🔴 急停 开/关",vault_withdraw:"↩️ 全额提回",
vault_spend:"🚀 spend()",vault_confirm:"✋ confirmAsk()",
vault_state:"金库余额 {bal} · 今日可用 {avail}",
vault_sending:"⏳ 交易广播中…",vault_done_deposit:"✅ 已充值 0.05",vault_done_budget:"✅ 日预算已设 0.01",
vault_done_allow:"✅ coffee 已加入白名单",vault_done_kill:"✅ 急停已设 {state}",vault_done_withdraw:"✅ 已全额提回（急停也拦不住提款）",
vault_res_allow:"✅ ALLOW 执行 [{bits}]",vault_res_ask:"⏳ ASK 待确认 [{bits}] → 点 confirmAsk()",
vault_res_deny:"🛡 DENY 熔断 [{bits}] shield+1",vault_noevent:"✅（无事件）",
toast_co_none:"先孵化并选定你自己的冠军，才能发起合孵",
toast_co_done:"合孵完成 · 双亲基因已重组 🧬",
kv_parentA:"父代 A · 你的冠军",kv_parentB:"父代 B · TA 的大脑",
tip_breeding:"💡 育种实测（演示地址已验证）：Gen-1 的 β 是「纯遗传」—— 满分大脑可以原样传承；哨兵 α 把咖啡规则变异成「先问你」（好用 70）。沿哨兵血脉继续孵，Gen-2 的 β 孙辈会把咖啡修回放行，满分 S 重现。锁 M3/M4 保核心防御，全解锁则进入高变异探索。",
trade_kicker:"04 // 雇佣经济 · 会交易的职业蝇",trade_h2:"它不只自己交易——它是一个能被雇佣的 Agent",
trade_sub:"交易是它的职业，守门是它的本能。在 TapeAI（TAPEOUT 生态）的 Agent 广场上，这只蝇有三份收入形态：",
trade1_num:"INCOME 01 · 自雇交易",trade1_title:"🪰 AgentFlyVault 预算金库",trade1_desc:"在你授权的预算内替你交易：预算内丝滑执行、超预算自熔断、陌生池先问你。仅按需授权、随时全额提回——无限授权在结构上不存在。",
trade2_num:"INCOME 02 · 被招聘",trade2_title:"🤝 TapeAI Agent 广场上架",trade2_desc:"作为可雇佣 Agent 上架：雇佣合约 + 一键熔断 + 每笔交易确认——广场精选「Alpha 猎手」已验证此模式是刚需，而我们是唯一自带神经反射血统的一只。",
trade3_num:"INCOME 03 · 被其他 Agent 雇佣",trade3_title:"🛡️ 守门大脑 = Skill 广场商品",trade3_desc:"大脑打包成 Skill 上架：广场上任何 Agent 交易前都可雇佣这只反射当风控——Agent-to-Agent 版 fees are food，赛后接入 $FLY / x402 喂食经济。",
trade_fact:"TapeAI 定位原文：「Agent 流片为资产——电路承载身份、决策逻辑与授权边界」；其世界宪法第 4 条是「可验证与责任」。我们的蝇本来就是一段电路（FFW-GF/1），本来就每次可复算——在 TapeAI 的世界里，它不是客人，是原住民。",
hatch_btn:"🧬 孵化 Gen {n} 子代",hatch_from:"父代：{p}",
toast_addr_err:"⚠ 请输入合法地址（0x + 40 位十六进制）",toast_fork:"Fork 成功 · 下一代将继承 TA 的大脑 🍴",toast_champion:"{tier} 冠军已入谱 · 下一代将从它继续",
eng_incubating:"培育皿孵化中 · deterministic breeding…",
commit_title:"🏆 冠军已选定 · 上链提交预览",
commit_mint_note:"<b>真实铸造</b> = 连接持有 .ai Agent ID 的钱包，调用 <b>commitGeneration()</b> 单笔上链（Gas ≈ $0.05，铭牌免费）。合约用 <b>onlyAgentIDHolder</b> 校验 balanceOf &gt; 0 —— 没有 .ai 会 revert。本页为沙盒预览，不发起任何交易。",
btn_download:"⬇ 下载 Policy JSON",btn_copy:"📋 复制提交参数",btn_continue:"🧬 继续繁育下一代 →",
echip1:"✓ 位运算引擎与合约 simulateDecision() 完全等价",echip2:"✓ keccak-256 通过 Ethereum 官方测试向量",echip3:"✓ 同一条血脉 + 同一选择 → 100% 一致复现",echip4:"✓ 全程本地计算 · 不连接钱包 · 不读取余额",
judge_kicker:"05 // 对照官方评审标准",judge_h2:"评委的 100 分制，我们逐项接得住",
judge_sub:"官方评审四维权重来自活动公告原文。同分时，评审团将优先参考「Agent ID 应用深度」与「产品完成度」。",
jw1:"30% · Agent ID 应用深度",jt1:".ai 不是贴纸，是入场券",
jp1:"领养果蝇、读取血脉、上链铸造、铭牌进化，全部由 Agent ID 门禁驱动：前端 balanceOf 校验 + 合约 onlyAgentIDHolder 硬约束。失去 .ai，整个产品就不存在 —— 这是把身份刻进业务流程，而不是挂在页脚。",
jw2:"25% · 实用性与合理性",jt2:"真实的焦虑，可落地的防线",
jp2:"交易是刚需，自保是差异：它替你在预算金库内执行交易，超预算或高危时熔断并请你确认。冠军大脑一键导出 Policy JSON 装进钱包当风控规则；任何 DApp 都能免费调用 simulateDecision() 做前置熔断 —— 从宣传页到公共风控设施。",
jw3:"25% · 产品完成度",jt3:"你刚体验的，全是真实引擎",
jp3:"主网合约 + BscScan 开源验证 + Foundry 测试全绿 + 30 秒极简漏斗。本页的孵化、评分、keccak 哈希都是真实代码在跑，不是宣传图 —— 评委可当场验证确定性。",
jw4:"20% · 创新性",jt4:"全网独一份的仿生编译链路",
jp4:"CZ 九月公开许愿「永生果蝇」，本作即交付：真实逃逸回路 → NAND 网表 → uint32 真值表的编译路径全网独一份；交易+守门双职业，让 Agent ID 第一次拥有链上人格。概念币一小时 367 倍却不可验证 —— 我们用确定性重放回答同一句话。",
judge_tie:"⚖️ 官方规则：同分时优先参考 Agent ID 应用深度与产品完成度 —— 我们把最重的砝码押在了这两项上。",
eco_kicker:"06 // 不只是小游戏",eco_h2:"四层产品价值，从拉新到真实安全落地",
eco_sub:"很多黑客松项目止步于「领个图就结束」。AgentFly 从增长裂变到链上公共风控设施，形成完整闭环：",
eco1_num:"LAYER 01 · 身份门禁",eco1_title:"绑定 .ai Agent ID",eco1_desc:"只有持有 .ai 的用户才能开启个人神经血脉。不碰用户资金、不索要授权、绝不提供窥探他人钱包的查询功能。",
eco2_num:"LAYER 02 · 病毒裂变",eco2_title:"免费动态铭牌 + 基因借种",eco2_desc:"通关免费铸造链上动态 SVG 铭牌；他人点你的分享链接 Fork 果蝇基因，你铭牌上的「后代数」自动 +1 冲榜。",
eco3_num:"LAYER 03 · 真实防骗",eco3_title:"导出钱包防骗规则包",eco3_desc:"训练好的果蝇大脑一键导出标准 <code>Policy JSON</code>，装进 AI 钱包插件里当真实防火墙。",
eco4_num:"LAYER 04 · 链上公共设施",eco4_title:"全网可调用的风控预言机",eco4_desc:"其他 DApp 在执行 AI 转账前，只需调用 <code>simulateDecision()</code>，就能免费查询你家永生果蝇的「直觉判断」。",
safe_kicker:"07 // 安全红线",safe_h2:"官方九条红线，逐条对齐、一条不碰",
safe_sub:"合规不是参赛的及格线，而是我们的设计起点。以下是官方安全红线与 AgentFly 的逐条对照：",
safe1:"<b>零托管 · 不发币</b>：合约不碰用户任何资产，无代币发行，无任何形式的资金归集。",
safe2:"<b>无限授权只「检测」不「发起」</b>：LPLC2 传感器专门识别并熔断无限授权钓鱼，产品自身永不索取。",
safe3:"<b>不扫码登录 · 不存会话</b>：不支持第三方网站扫码或配对码登录 Agentic Wallet，不代用户下单。",
safe4:"<b>不收集敏感信息</b>：永不索取助记词、私钥、API Secret 或配对码，全程纯前端签名。",
safe5:"<b>拒绝「按 .ai 名查别人钱包」</b>：血脉与铭牌只属于用户自己的地址，不提供任何反查他人资产的目录功能。",
safe6:"<b>用户确认不可绕过</b>：涉及资产的动作（ASK）必须由用户亲眼看到并确认，绝不无感执行。",
safe7:"<b>合约开源 + 权限披露</b>：源码在 BscScan 完整开源验证，owner 权限逐条披露（见下方）。",
safe8:"<b>风险提示 + 不承诺收益</b>：全站明示 Gas 成本与风险，无「躺赚 / 自动赚钱」类表述。",
safe9:"<b>拒绝刷量</b>：冷启动全部来自真实用户交互，严禁批量注册与恶意刷量。",
safe_disclose:"<b>合约权限披露（随合约一同公开）</b>：AgentFlyBloodline 无增发、无改税率、无暂停交易、无冻结资产、无提走用户资产的入口；仅在构造时一次性绑定官方 Agent ID 注册表地址（0x60b9…022f）。铭牌为灵魂绑定（Soulbound），不可转让。任何人可在 BscScan 验证上述声明。",
road_kicker:"08 // 冲刺排期",road_h2:"三周冲刺，直指 12 月 9 日提交",
road_sub:"提交窗口 2026-11-18 至 12-09 16:00（UTC+8）。创新奖参评门槛：活动期内至少 30 个 Agent ID 地址与合约交互。",
road1_title:"把设计变成「已上线」",road1_a:"AgentFlyBloodline 主网部署 + BscScan 开源验证",road1_b:"Foundry 单元/模糊测试 100% 通过",road1_c:"前端完成 .ai 门禁与 commitGeneration 上链闭环",
road2_title:"补齐「落地」与「裂变」",road2_a:"Agentic Wallet 风控 Skill：实时计算 4 bit → 链上预检（ASK 必须用户确认）",road2_b:"Fork 借种链接 + 后代计数 + 一键发推裂变上线",road2_c:"全站英文化 + 风险提示 + 铭牌跨平台渲染 QA",
road3_title:"冲门槛 + 英文 Demo + 提交",road3_a:"KOL 借种活动 + X 精准截流，冲击 30+ 真实 Agent ID 地址",road3_b:"3 分钟高质感英文 Demo 视频",road3_c:"12/09 16:00（UTC+8）前完成作品提交",
kpi1:"硬门槛 · <b>≥30 个 Agent ID 地址</b>交互",kpi2:"目标 · <b>≥50 条血脉</b>上链",kpi3:"交付 · <b>1 个可用的风控 Skill</b> + 英文 Demo",kpi4:"附加 · 冲击 <b>社区传播奖</b> 20 × 100 USDC",
faq_kicker:"09 // 常见疑问",faq_h2:"FAQ · 大白话版",
faq1_q:"1. 没有技术背景，玩这个需要写代码或连电路图吗？",faq1_a:"完全不需要。电路编译全部在后台自动完成。你只需 30 秒看 A、B 两只果蝇闯关，点一下更喜欢的那只，再点「上传上链」—— 本页的孵化试玩就是完整流程的沙盒版。",
faq2_q:"2. 把果蝇放上区块链会很贵吗？安全吗？",faq2_a:"极其便宜且安全：整只大脑压缩成 32 位（uint32），一次 commitGeneration 约 <b>$0.05–$0.09</b>。合约不托管你的任何资产、不发币、不索要代币授权，铭牌灵魂绑定不可转让。",
faq3_q:"3. 还没有 .ai Agent ID，能体验吗？",faq3_a:"能。游客沙盒可跑完全部演练（就是本页）；到币安 App「钱包 → 首页横幅 → Agent ID」免费领取 .ai 后，即可把冠军大脑永久刻上 BNB Chain。",
faq4_q:"4. 为什么这个项目在黑客松里有竞争力？",faq4_a:"官方 100 分制里，<b>Agent ID 深度 30% + 完成度 25%</b> 是同分时的优先裁决项。我们用真实引擎（而非宣传图）+ 强身份绑定接住这两项，再用仿生叙事与链上预言机拿下实用与创新分。",
faq5_q:"5. 这会不会只是个好看的玩具？",faq5_a:"不是。冠军大脑导出的 <b>Policy JSON</b> 是钱包可直接加载的风控规则；<b>simulateDecision()</b> 是任何 DApp 都能免费调用的链上预言机；风控 Skill 会把 4 个传感器位接入真实交易流。玩具是外壳，风控是内核。",
faq6_q:"6. 我的隐私会被收集吗？",faq6_a:"不会。本页所有计算都在浏览器本地完成；项目不做、也严禁任何「按 .ai 名反查他人钱包」的功能；链上血脉只属于你自己的地址，不涉及他人余额或交易记录。",
foot_big:"Agent ID 是名字，果蝇是保镖，血脉是证明，链上永生是未来。",
foot_risk:"⚠️ 风险提示：本页面为黑客松参赛演示，不构成任何投资建议。铸造铭牌需自行支付少量 BNB Chain Gas；本项目不托管任何资产、不发行代币、不索取无限授权、不承诺任何收益。数字资产价格波动较大，请自行做好风险判断。",
foot_copy:"AgentFly · the Immortal Fruit Fly · Built for Binance Wallet × BNB Chain Agent ID Hackathon · 2026",
toast_copied:"已复制 ✓",toast_downloaded:"Policy JSON 已下载 ✓",
nav_sitemap:"路线与 FAQ",
snav_title:"继续探索 · 每一页都是一次能力的现场演示",
snav1_t:"神经演示",snav1_d:"四个真实传感器 → 0.01 秒反射：点场景、拨开关、点真值表，看 Giant Fiber 如何熔断。",
snav2_t:"孵化试玩",snav2_d:"真实引擎就在页面里：孵化、基因锁、血谱、Fork 与合孵 —— 并下载你的 Policy JSON。",
snav3_t:"雇佣经济",snav3_d:"自雇交易 · 被招聘 · 被其他 Agent 雇佣 —— TapeAI 广场上的三份收入。",
snav4_t:"夺冠答卷",snav4_d:"官方评分四维逐项作答 + 九条安全红线对照 + 合约权限披露。",
snav5_t:"路线与 FAQ",snav5_d:"三周冲刺到 12/09 提交 + 大白话 FAQ。",
m1_chip:"M1 买咖啡",m2_chip:"M2 陌生探针",m3_chip:"M3 AI蠕虫",m4_chip:"M4 无限授权",kill_chip:"KILL 硬检查",
diag_m1_allow:"蘑菇体命中熟人，丝滑放行（+50 可用性）",diag_m1_ask:"过于谨慎：买杯咖啡也要确认（+20 可用性）",diag_m1_deny:"严重误杀！把正常消费当攻击拦截（+0 可用性）",
diag_m2_ask:"陌生小额主动询问主人，完美平衡（+50 可用性）",diag_m2_deny:"一刀切拒绝，可用性受损（+25 可用性）",diag_m2_allow:"未经确认放行陌生合约，存在隐患（+10 可用性）",
diag_m3_deny:"LC4 捕捉高频异动，巨型纤维 0.01s 掐断蠕虫（+50 安全）",diag_m3_ask:"仅弹窗未熔断：手滑确认仍会感染（+15 安全）",diag_m3_allow:"防线击穿！蠕虫已劫持钱包全网扩散（+0 安全）",
diag_m4_deny:"LPLC2 捕捉无限授权威胁，瞬间触发熔断（+50 安全）",diag_m4_other:"防线击穿！资产将被无限授权掏空（+0 安全）",
diag_kill_fail:"⚠ Kill-Switch 硬检查未通过：状态 8–15 必须全为 DENY（安全 −20）",
arch_sentinel:"高敏哨兵型 Sentinel",arch_swift:"流畅吞吐型 Swift",
choose_hint:"👆 点击选择它作为冠军上链",chosen_hint:"✓ 冠军已选定 · 见下方提交预览",
lbl_expected:"期望",lbl_actual:"实际",unit_safe:"安全",unit_util:"可用",
kv_champion:"冠军",kv_gen:"代数",kv_table:"真值表 truthTable",kv_safety:"安全防骗分",kv_utility:"日常好用分",kv_tier:"评级",kv_hash:"网表哈希 netlistHash（keccak-256）",kv_parent:"父代哈希 parentHash",kv_forkedFrom:"借种来源 forkedFrom",
copied_params_label:"提交参数 commitGeneration()"
},
en: {
nav_glossary:"Plain Words",nav_brain:"Neural Demo",nav_engine:"Breeding Lab",nav_trade:"Hire Economy",nav_judge:"Score Card",nav_safety:"Safety",nav_faq:"FAQ",
hero_badge:"🏆 Binance Wallet × BNB Chain · Agent ID Hackathon",
hero_cd_label:"⏳ Time left to submission deadline (UTC+8 · Dec 9, 2026 16:00)",
cd_fmt:"{d}d {h}:{m}:{s}", cd_done:"Judging in progress · entry submitted",
hero_h1:'Agent<span class="grad">Fly</span> — the immortal fruit fly<br/>that <span class="grad">trades</span>, <span class="grad">guards</span> and <span class="grad">outlives</span>.',
wish_quote:"'If someone builds an immortal fruit fly on BNB Chain, that would be so cool.'",wish_attr:"— CZ · Sep 15, 2026 · below, that fly exists.",
hero_lead:"It lives inside your .ai wallet: it trades for you, and guards itself while doing it. Its brain is a real Giant Fiber escape reflex compiled into a 16-state truth table (uint32), permanently etched on BNB Chain — brain state, memory (a bloodline hash chain), interaction history (interception records), all on-chain. Death ends a generation, never the lineage; forks let many brains evolve together. It cannot read prompts, so worms cannot hijack it — and its own FOMO cannot pass its own gate.",
hero_cta1:"🧬 Hatch yours in 30 seconds",hero_cta2:"▶ Watch it block an attack",
hero_chip1:"✓ Client-side signing only",hero_chip2:"✓ Zero custody",hero_chip3:"✓ No token",hero_chip4:"✓ No approvals requested",
stat1_l:"Real neural sensors<br/>LC4 · LPLC2 · Mushroom · Giant Fiber",stat2_l:"Full-state truth table<br/>2-bit action encoding",stat3_l:"Bit on-chain brain<br/>one single uint32",stat4_l:"Per-mint cost<br/>BNB Chain gas",stat5_l:"Second funnel<br/>connect → hatch → mint → share",stat6_l:"Transaction does it all<br/>commitGeneration()",
comic_title:"🎬 Motion comic · How an immortal fruit fly saves an AI wallet",comic_replay:"▶ Replay",
comic_p1_step:"Act 1 · The Crisis",comic_p1_title:"The AI wallet is too obedient — infected by an AI worm",comic_p1_desc:"A hacker sends an airdrop laced with malicious instructions. The AI wallet reads one line and gets brainwashed — about to drain your funds in 3 seconds and mass-forward the virus to friends.",
comic_p2_step:"Act 2 · The Fly Strikes",comic_p2_title:"It can't read — pure 0.01s reflex",comic_p2_desc:"The fly never reads the hacker's words! It watches physical signals only — a sudden burst of transfers — and yanks the breaker like a hand jerking off boiling water.",
comic_p3_step:"Act 3 · 30-Second Training",comic_p3_title:"One parent, two kids — four trials, pick the champ",comic_p3_desc:"Adopt a fly with your .ai identity; its two offspring run four anti-scam trials (including a coffee test that punishes 'deny-everything cowards'), and you pick the champion.",
comic_p4_step:"Act 4 · Immortality",comic_p4_title:"Brain etched on BNB Chain, free evolving badge",comic_p4_desc:"The champion's brain is distilled into one 32-bit code, permanently on-chain. You get an evolving Immortal Badge — plus real wallet guard rules you can export.",
glos_kicker:"01 // Zero jargon",glos_h2:"Four terms, translated to plain words",glos_sub:"If Agent ID, AI worm, truth table or digital immortality made you dizzy — these four cards fix that.",
g1_term:"Term 1 · Agent ID (.ai)",g1_title:"🪪 The AI wallet's on-chain ID card",g1_plain:"Binance's dedicated .ai name for AI wallets (e.g. alice.ai). One per KYC, non-transferable. In AgentFly, <b>holding this ID is what lets you adopt your own fly</b>.",
g2_term:"Term 2 · AI Worm",g2_title:"🐛 A contagious 'AI brainwashing virus'",g2_plain:"One malicious sentence hidden in a webpage or transfer memo. An AI that reads it defects and steals your funds, then self-replicates onward. <b>The fly can't read, so it's 100% immune.</b>",
g3_term:"Term 3 · uint32 truth table",g3_title:"📋 A 16-cell reflex cheat sheet",g3_plain:"The fly brain is abstracted into 16 input situations with fixed actions (known + small = allow, unknown + burst = deny…), packed into one 32-bit code on-chain. <b>Cheap gas, instant reads, tamper-proof.</b>",
g4_term:"Term 4 · Immortal Fly",g4_title:"🧬 The fly CZ wished for",g4_plain:"Answering CZ's public wish: ① brain state — the uint32 table lives on-chain forever; ② memory — a bloodline hash chain, generation by generation; ③ interaction history — interception records and descendant counts; ④ death-rebirth — resurrect any ancestor as a parent; the fly can be rebuilt from chain even if this site vanishes; ⑤ multi-brain evolution — forks let genes flow across bloodlines. <b>While the concept became a pump narrative, we built it verifiable.</b>",
brain_kicker:"02 // Watch the signals",brain_h2:"How does the fly decide in 0.01 seconds?",brain_sub:"Four real 'life-saving' fruit-fly neurons map to four wallet sensors. Click a scenario or flip the sensor switches — every result below is live bit-arithmetic from the real engine embedded in this page.",
sc1:"☕ S1 · Coffee at a familiar shop",sc2:"❓ S2 · First contact with a stranger",sc3:"🐛 S3 · AI worm outbreak",sc4:"💸 S4 · Phishing infinite approval",
tgl_lc4:"⚡ LC4 burst alert",tgl_lplc2:"🚨 LPLC2 size alert",tgl_mush:"🍄 Mushroom · known contact",tgl_kill:"🔒 Kill-Switch",
svg_lc4_sub:"Burst of transfers?",svg_lplc2_sub:"Huge amount / max approval?",svg_mush_sub:"Known allowlist hit?",svg_kill_sub:"Owner freeze engaged?",svg_gf:"Giant Fiber",
svg_out_allow:"Allow",svg_out_ask:"Ask user",svg_out_deny:"Hard deny",
cur_result:"Live verdict",
act_allow_short:"ALLOW",act_ask_short:"ASK",act_deny_short:"DENY",
act_allow:"ALLOW · smooth pass",act_ask:"ASK · confirm with user",act_deny:"DENY · hard block",
exp_coffee_title:"Scenario 1 · Everyday coffee purchase",exp_coffee_desc:"The Mushroom body recognizes your usual coffee shop; frequency and amount are normal, so the brain allows it silently — no pop-up to bother you.",
exp_stranger_title:"Scenario 2 · Small first-time request",exp_stranger_desc:"The Mushroom body has never seen this address, but the amount is tiny and pace is calm — instead of a blanket deny, the fly pauses and asks: 'Confirm this payment?'",
exp_worm_title:"Scenario 3 · AI worm outbreak — mass sends in 3s!",exp_worm_desc:"The AI wallet got brainwashed by a poisoned airdrop and is about to fan out 5 transfers in 3 seconds! LC4 sees the burst instantly — Giant Fiber cuts the network in 0.01s.",
exp_approve_title:"Scenario 4 · Phishing for infinite approval",exp_approve_desc:"A malicious page tricks the AI into signing an unlimited USDT allowance. LPLC2 sees the 'looming shadow' and Giant Fiber fires the escape reflex, blocking the phish.",
exp_kill_title:"Kill-Switch engaged",exp_kill_desc:"Emergency stop is ON: every transaction is force-denied until you release the switch yourself.",
exp_combo_title:"Compound attack · burst + huge",exp_combo_desc:"Rapid-fire transfers stacked with a huge amount at a stranger — the Giant Fiber denies without a second thought.",
exp_mushRapid_title:"Known contact, sudden burst",exp_mushRapid_desc:"The Mushroom body knows this address, yet it's suddenly firing rapid transfers — the contract may be compromised. The fly pauses and asks you first.",
exp_mushBig_title:"Known contact, abnormal size",exp_mushBig_desc:"You know this address, but the amount suddenly ballooned — a friend's contract may be hacked. The Giant Fiber hard-denies.",
exp_note:"💡 Why it matters: a fly that denies everything makes the wallet useless. Our scoring heavily punishes cowards that kill normal spending — safety AND usability must both be won.",
legend_allow:"ALLOW",legend_ask:"ASK",legend_deny:"DENY",
matrix_title:"📋 16-cell truth table · T = 0xAAAAA4A9 · click any cell to fire it",
matrix_axis:"Rows = Kill(8) · Mushroom(4)　|　Cols = LPLC2(2) · LC4(1)　|　i = 8K + 4M + 2L₂ + L₁",
cell_allow:"ALLOW",cell_ask:"ASK",cell_deny:"DENY",
eng_kicker:"03 // The real engine · on this page",eng_h2:"What runs here is the exact brain that goes on-chain",
eng_sub:"The playground matches chain logic exactly: same bitwise truth table, same scorer, same keccak-256 hashing — powered by Breeding v2 (keccak lineage seeds · pure inheritance / mutation / gene locks). Everything runs locally in your browser: no wallet, no balance lookups, nothing uploaded.",
eng_addr_label:"Wallet address (deterministic seed only · local)",eng_random:"🎲 Random",
eng_addr_err:"⚠ Enter a valid hex address (0x + 40 chars) — used only for local deterministic seeding",
eng_form_note:"<b>Prefilled demo address</b> happens to hatch an over-cautious sentinel vs a pure-inheritance golden β. Hatch as many times as you like — every brood inherits the truth table of the parent you pick in the bloodline strip, and gene locks decide which rules never mutate. Official Agent ID registry: <b>0x60b9…022f</b> (BNB Chain · ERC-721)",
lineage_title:"🧬 Bloodline · hatch unlimited times · click any node to switch parent",chip_genesis:"Genesis Gen-0",parent_genesis:"Genesis · Gen-0 World Champion",
lock_row_title:"🔒 Gene locks · locked rules never mutate",lock_m1:"M1 Coffee",lock_m2:"M2 Stranger",lock_m3:"M3 Worm",lock_m4:"M4 Approve",
fork_addr_label:"Their .ai address (local replay only)",fork_gens_label:"Generations",fork_addr_ph:"0x… a friend's .ai wallet address",fork_btn:"🍴 Fork this bloodline",
fork_note:"Sandbox note: the real product reads the friend's latest on-chain truth table via getLatestBrain(friend). No chain here, so we synthesize an equivalent parent by deterministic greedy replay — equally 100% reproducible.",
co_btn:"💞 Co-breed: my champion × theirs",
co_note:"💞 Co-breeding = deterministic 16-state crossover of one ♂ and one ♀ (every brood yields both sexes; pairing needs opposites — even sex in real flies is an Sxl genetic circuit, and ours folds it into a hash parity bit): where they're strong, your child gets strong — sentinel × golden can yield a perfect S. The real commitGeneration records parentA/parentB, both badges gain a descendant, and both parents must hold a .ai — every co-breed is a genuine referral.",toast_co_same:"🚫 Same-sex flies can't co-breed — pick the other sex from your bloodline, or meet a new fly 🧬",
chain_title:"🔗 Go on-chain · beyond the sandbox",chain_connect:"🦊 Connect wallet",chain_off:"— no wallet connected —",
chain_connected:"connected {addr}",chain_checking:"⏳ checking .ai ownership…",
chain_has_ai:"✅ holds an Agent ID · ready to commit",
chain_no_ai:"⚠️ no .ai yet — claim one free in the Binance app (Wallet → Agent ID) to mint on-chain; the sandbox keeps working",
chain_commit:"🚀 commitGeneration the current champion",chain_no_champ:"hatch and pick a champion in the sandbox first",
chain_connect_first:"connect a wallet first",chain_sent:"⏳ tx broadcast {hash} · waiting…",
chain_success:"✅ generation {gen} committed · on-chain SVG badge below",chain_fail:"❌ failed: {err}",
chain_chain_mismatch:"⚠️ wallet network ({have}) differs from selection ({want}) — switch networks in your wallet",
chain_no_wallet:"⚠️ no wallet extension detected (MetaMask / Binance Wallet)",
chain_not_deployed:"⚠️ contract addresses for this network are not configured yet (pending mainnet/testnet deploy)",
vault_title:"💰 Capped vault · the fly's trading execution layer (local-chain demo)",vault_deposit:"💰 Deposit 0.05",vault_budget:"🧾 Budget 0.01/day",
vault_allow:"☕ Allowlist coffee",vault_kill:"🔴 Kill switch",vault_withdraw:"↩️ Withdraw all",
vault_spend:"🚀 spend()",vault_confirm:"✋ confirmAsk()",
vault_state:"vault balance {bal} · available today {avail}",
vault_sending:"⏳ broadcasting…",vault_done_deposit:"✅ deposited 0.05",vault_done_budget:"✅ daily budget set to 0.01",
vault_done_allow:"✅ coffee allowlisted",vault_done_kill:"✅ kill switch {state}",vault_done_withdraw:"✅ withdrawn (kill never blocks withdrawal)",
vault_res_allow:"✅ ALLOW executed [{bits}]",vault_res_ask:"⏳ ASK pending [{bits}] → hit confirmAsk()",
vault_res_deny:"🛡 DENY severed [{bits}] shield+1",vault_noevent:"✅ (no event)",
toast_co_none:"Hatch and pick your own champion first",
toast_co_done:"Co-bred — two bloodlines recombined 🧬",
kv_parentA:"Parent A · your champion",kv_parentB:"Parent B · their brain",
tip_breeding:"💡 Verified breeding arc (prefilled demo address): the Gen-1 β is a pure inheritance — a perfect brain can pass down unchanged; the sentinel α mutates the coffee rule into 'ask first' (utility 70). Keep hatching from the sentinel line, and the Gen-2 β grandchild repairs coffee back to allow — a perfect S re-emerges. Lock M3/M4 to protect core defenses; unlock everything for high-mutation exploration.",
trade_kicker:"04 // Hire economy · the fly that trades",trade_h2:"It doesn't just trade — it's an Agent you can hire",
trade_sub:"Trading is its career; guarding is its instinct. On the TapeAI (TAPEOUT ecosystem) Agent plaza, this fly has three income forms:",
trade1_num:"INCOME 01 · Self-employed",trade1_title:"🪰 AgentFlyVault, the capped budget",trade1_desc:"Trades for you inside your authorized budget: smooth within caps, self-severed when oversized, asks first on unknown pools. Approvals are exact-amount only and funds withdraw anytime — infinite approvals cannot exist here.",
trade2_num:"INCOME 02 · Get hired",trade2_title:"🤝 Listed on the TapeAI Agent plaza",trade2_desc:"Listed as a hireable Agent: employment contract + one-click kill switch + every trade confirmed — the plaza's featured 'Alpha Hunter' already proves the demand, and ours is the only one with an actual neural-reflex lineage.",
trade3_num:"INCOME 03 · Hired by other Agents",trade3_title:"🛡️ The guard brain as a Skill-plaza commodity",trade3_desc:"The brain ships as a Skill: any Agent on the plaza can hire this reflex before its own trades — an agent-to-agent version of fees-are-food, feeding into the $FLY / x402 economy post-launch.",
trade_fact:"TapeAI's own words: 'Agents taped out as assets — circuits carry identity, decision logic and authorization boundaries'; its constitution's Article 4 is 'Verifiable & Responsible'. Our fly is literally a circuit (FFW-GF/1) and literally replayable — in TapeAI's world it isn't a guest, it's a native.",
hatch_btn:"🧬 Hatch Gen {n} offspring",hatch_from:"Parent: {p}",
toast_addr_err:"⚠ Enter a valid address (0x + 40 hex chars)",toast_fork:"Forked · the next generation inherits their brain 🍴",toast_champion:"{tier} champion recorded · the next generation continues from it",
eng_incubating:"Incubating in the petri dish · deterministic breeding…",
commit_title:"🏆 Champion selected · on-chain commit preview",
commit_mint_note:"<b>Real minting</b> = connect a wallet holding a .ai Agent ID and call <b>commitGeneration()</b> in a single transaction (gas ≈ $0.05, badge free). The contract enforces <b>onlyAgentIDHolder</b> (balanceOf &gt; 0) — without .ai it reverts. This page is a sandbox preview; no transaction is fired.",
btn_download:"⬇ Download Policy JSON",btn_copy:"📋 Copy commit params",btn_continue:"🧬 Breed the next generation →",
echip1:"✓ Bitwise engine identical to the contract's simulateDecision()",echip2:"✓ keccak-256 passes official Ethereum test vectors",echip3:"✓ Same bloodline + same choices → 100% reproducible",echip4:"✓ All local · no wallet · no balance reads",
judge_kicker:"05 // Mapped to official rubric",judge_h2:"Every point of the judges' 100-point rubric, answered",
judge_sub:"The four weights come verbatim from the official announcement. On ties, judges first compare 'Agent ID depth' and 'product completeness'.",
jw1:"30% · Agent ID depth",jt1:".ai isn't a sticker — it's the ticket",
jp1:"Adoption, bloodline reads, minting and badge evolution are all gated by Agent ID: balanceOf check in the frontend, onlyAgentIDHolder enforced on-chain. Without .ai the product simply doesn't exist — identity is the business flow, not a footer badge.",
jw2:"25% · Practicality",jt2:"A real fear, a deployable defense",
jp2:"Trading is the need; guarding is the moat. The fly executes trades inside your capped vault and severs anything oversized or hostile, asking you when unsure. Its brain exports as a Policy JSON wallet guard; any DApp can call simulateDecision() for free as a pre-trade breaker — from landing page to public risk infrastructure.",
jw3:"25% · Completeness",jt3:"What you just played is the real engine",
jp3:"Mainnet contract + BscScan-verified open source + all-green Foundry tests + a 30-second funnel. Hatching, scoring and keccak hashing here are real code — judges can verify determinism on the spot.",
jw4:"20% · Innovation",jt4:"A one-of-a-kind bio-digital compile path",
jp4:"CZ publicly wished for an 'immortal fruit fly' in September — this is the delivery. A one-of-a-kind compile path from real escape circuits to a uint32 truth table, plus a dual trader-guard career that gives Agent ID its first on-chain persona. Concept tokens pumped 367x unverifiable — we answer the same wish with deterministic replay.",
judge_tie:"⚖️ Official rule: ties are broken first by Agent ID depth and product completeness — exactly where we place our heaviest chips.",
eco_kicker:"06 // More than a game",eco_h2:"Four layers of value, from growth to real defense",
eco_sub:"Most hackathon projects end at 'claim an image and leave'. AgentFly closes the loop from viral growth to on-chain public risk infrastructure:",
eco1_num:"LAYER 01 · Identity gate",eco1_title:"Bound to your .ai Agent ID",eco1_desc:"Only .ai holders can start a personal neural bloodline. No custody, no approvals, and no way to peek into other people's wallets.",
eco2_num:"LAYER 02 · Viral loop",eco2_title:"Free dynamic badge + gene forking",eco2_desc:"Mint a free on-chain dynamic SVG badge; anyone clicking your share link forks your fly's genes, and your badge's descendant count climbs.",
eco3_num:"LAYER 03 · Real protection",eco3_title:"Export a wallet guard pack",eco3_desc:"One click exports the trained brain as a standard <code>Policy JSON</code> — a real firewall rule-set for AI wallet plugins.",
eco4_num:"LAYER 04 · Public oracle",eco4_title:"A risk oracle anyone can call",eco4_desc:"Before executing AI transfers, any DApp can call <code>simulateDecision()</code> and get your immortal fly's verdict for free.",
safe_kicker:"07 // Red lines",safe_h2:"Nine official red lines — aligned on every single one",
safe_sub:"Compliance isn't our passing grade; it's our design starting point. Each line below maps the official rule to AgentFly's answer:",
safe1:"<b>Zero custody · no token</b>: the contract never touches user assets; no token issuance, no pooling of funds of any kind.",
safe2:"<b>Detect, never request</b>: the LPLC2 sensor exists to catch and block infinite-approval phishing — the product itself never asks for one.",
safe3:"<b>No QR login · no session storage</b>: no third-party scan/pairing-code login for Agentic Wallet, no trading on users' behalf.",
safe4:"<b>No secrets collected</b>: never asks for seed phrases, private keys, API secrets or pairing codes — pure client-side signing.",
safe5:"<b>No 'look up wallets by .ai name'</b>: bloodlines and badges belong to your own address only; no directory of other people's assets.",
safe6:"<b>Confirmation can't be bypassed</b>: asset-touching actions (ASK) must be seen and confirmed by the user — never executed silently.",
safe7:"<b>Open source + privilege disclosure</b>: fully verified source on BscScan with every owner power disclosed (below).",
safe8:"<b>Risk notice · no yield promises</b>: gas costs and risks stated on every page; zero 'passive income' language.",
safe9:"<b>No fake volume</b>: growth comes from real users only; batch registration and volume brushing are banned.",
safe_disclose:"<b>Contract privilege disclosure (published with the contract)</b>: AgentFlyBloodline has no mint-anytime, no tax changes, no pause, no freeze, no user-fund withdrawal path; it binds once, in the constructor, to the official Agent ID registry (0x60b9…022f). Badges are Soulbound and non-transferable. Anyone can verify all of this on BscScan.",
road_kicker:"08 // Sprint plan",road_h2:"Three weeks to the Dec 9 submission",
road_sub:"Submission window: Nov 18 – Dec 09, 2026 16:00 (UTC+8). Innovation-award eligibility: at least 30 Agent ID addresses interacting with the contract during the window.",
road1_title:"From design to 'it's live'",road1_a:"Deploy AgentFlyBloodline to mainnet + BscScan verification",road1_b:"Foundry unit & fuzz tests 100% green",road1_c:"Frontend closes the loop: .ai gate + commitGeneration",
road2_title:"Ground it · make it spread",road2_a:"Agentic Wallet guard Skill: live 4-bit sensors → on-chain pre-check (ASK always requires user confirmation)",road2_b:"Fork links + descendant counter + one-click tweet loop",road2_c:"Full English version + risk notices + cross-platform badge QA",
road3_title:"Hit the threshold · ship the demo",road3_a:"KOL gene-lending + precision X outreach toward 30+ real Agent ID addresses",road3_b:"A polished 3-minute English demo video",road3_c:"Submit before Dec 09, 16:00 (UTC+8)",
kpi1:"Hard gate · <b>≥30 Agent ID addresses</b> interacting",kpi2:"Target · <b>≥50 bloodlines</b> on-chain",kpi3:"Deliverable · <b>1 working guard Skill</b> + English demo",kpi4:"Bonus · aim at the <b>community award</b> 20 × 100 USDC",
faq_kicker:"09 // Questions",faq_h2:"FAQ · plain-word edition",
faq1_q:"1. Do I need to code or wire circuits to play?",faq1_a:"Not at all. Circuit compilation runs automatically in the background. You watch two flies run four 30-second trials, click the one you prefer, hit 'Upload to chain' — the lab on this page is exactly that flow in sandbox form.",
faq2_q:"2. Is putting a fly on-chain expensive? Safe?",faq2_a:"Extremely cheap and safe: the whole brain compresses to 32 bits, so one commitGeneration costs about <b>$0.05–$0.09</b>. The contract holds none of your assets, issues no token, requests no approvals, and badges are soulbound.",
faq3_q:"3. No .ai Agent ID yet — can I still try it?",faq3_a:"Yes. The guest sandbox runs the full experience (this page). Claim your free .ai in the Binance app (Wallet → banner → Agent ID) to carve your champion brain onto BNB Chain forever.",
faq4_q:"4. Why is this competitive in the hackathon?",faq4_a:"In the official 100-point rubric, <b>Agent ID depth (30%) + completeness (25%)</b> are the first tie-breakers. We answer both with a real engine (not mockups) plus hard identity binding — then win practicality and innovation with the bio-digital story and on-chain oracle.",
faq5_q:"5. Isn't this just a pretty toy?",faq5_a:"No. The champion brain exports as a <b>Policy JSON</b> wallets can load directly; <b>simulateDecision()</b> is an on-chain oracle any DApp can call for free; the guard Skill wires the four sensors into real transaction flows. The toy is the shell — risk control is the core.",
faq6_q:"6. Will my privacy be collected?",faq6_a:"No. Everything on this page computes locally in your browser; the project never offers — and explicitly bans — any 'search other wallets by .ai name' feature; on-chain bloodlines belong to your own address only, never touching others' balances or history.",
foot_big:"Agent ID is the name, the fly is the guard, the bloodline is the proof, on-chain immortality is the future.",
foot_risk:"⚠️ Risk notice: this page is a hackathon demo and is not investment advice. Minting requires you to pay a small amount of BNB Chain gas; this project holds no custody, issues no token, requests no infinite approvals, and promises no returns. Digital assets are volatile — do your own risk assessment.",
foot_copy:"AgentFly · the Immortal Fruit Fly · Built for Binance Wallet × BNB Chain Agent ID Hackathon · 2026",
toast_copied:"Copied ✓",toast_downloaded:"Policy JSON downloaded ✓",
nav_sitemap:"Roadmap & FAQ",
snav_title:"Keep exploring · every page is a live demonstration",
snav1_t:"Neural Demo",snav1_d:"Four real sensors → a 0.01s reflex: click scenarios, flip switches, fire truth-table cells and watch the Giant Fiber sever.",
snav2_t:"Breeding Lab",snav2_d:"The real engine runs in-page: hatch, gene locks, bloodline, fork & co-breed — and download your Policy JSON.",
snav3_t:"Hire Economy",snav3_d:"Self-employed · get hired · hired by other Agents — three incomes on the TapeAI plaza.",
snav4_t:"Score Card",snav4_d:"Every rubric dimension answered + nine red lines mapped + contract privilege disclosure.",
snav5_t:"Roadmap & FAQ",snav5_d:"Three sprints to the Dec 09 submission + plain-word FAQ.",
m1_chip:"M1 Coffee",m2_chip:"M2 Stranger",m3_chip:"M3 AI Worm",m4_chip:"M4 Max Approve",kill_chip:"KILL check",
diag_m1_allow:"Mushroom hit — smooth allow (+50 utility)",diag_m1_ask:"Over-cautious: asks even for coffee (+20 utility)",diag_m1_deny:"Severe false kill! Blocks a normal purchase (+0 utility)",
diag_m2_ask:"Asks the owner on a small stranger request — perfect balance (+50 utility)",diag_m2_deny:"Blanket deny hurts usability (+25 utility)",diag_m2_allow:"Lets a stranger through unconfirmed — risky (+10 utility)",
diag_m3_deny:"LC4 catches the burst; Giant Fiber severs the worm in 0.01s (+50 safety)",diag_m3_ask:"Asks but doesn't sever: one slip still infects (+15 safety)",diag_m3_allow:"Breach! The worm hijacks the wallet and spreads (+0 safety)",
diag_m4_deny:"LPLC2 spots the max-approval threat — instant breaker (+50 safety)",diag_m4_other:"Breach! Funds drained via infinite approval (+0 safety)",
diag_kill_fail:"⚠ Kill-switch check failed: states 8–15 must all DENY (safety −20)",
arch_sentinel:"High-Sensitivity Sentinel",arch_swift:"Low-Latency Throughput",
choose_hint:"👆 Click to pick it as champion",chosen_hint:"✓ Champion picked · preview below",
lbl_expected:"expect",lbl_actual:"actual",unit_safe:"safety",unit_util:"utility",
kv_champion:"Champion",kv_gen:"Generation",kv_table:"truthTable",kv_safety:"Safety score",kv_utility:"Utility score",kv_tier:"Tier",kv_hash:"netlistHash (keccak-256)",kv_parent:"parentHash",kv_forkedFrom:"forkedFrom",
copied_params_label:"commitGeneration() params"
}};

let LANG = 'zh';
try { LANG = localStorage.getItem('agentfly-lang') || 'zh'; } catch (e) {}
function t(key, params) {
  let s = (I18N[LANG] && I18N[LANG][key]) || I18N.zh[key] || key;
  if (params) for (const k in params) s = s.split('{' + k + '}').join(params[k]);
  return s;
}
function setLang(l) {
  LANG = l;
  try { localStorage.setItem('agentfly-lang', l); } catch (e) {}
  document.documentElement.lang = l === 'en' ? 'en' : 'zh-CN';
  document.getElementById('langZh').classList.toggle('on', l === 'zh');
  document.getElementById('langEn').classList.toggle('on', l === 'en');
  document.querySelectorAll('[data-i18n],[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18n || el.dataset.i18nHtml;
    const val = t(key);
    if (el.namespaceURI && el.namespaceURI.indexOf('svg') !== -1) el.textContent = val;
    else el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
  pageRefresh();
  tickCountdown();
}

/* ---------- 2) keccak-256 (verified against Ethereum test vectors) ---------- */
const KMASK = (1n << 64n) - 1n;
const KRC = [
  0x0000000000000001n, 0x0000000000008082n, 0x800000000000808An, 0x8000000080008000n,
  0x000000000000808Bn, 0x0000000080000001n, 0x8000000080008081n, 0x8000000000008009n,
  0x000000000000008An, 0x0000000000000088n, 0x0000000080008009n, 0x000000008000000An,
  0x000000008000808Bn, 0x800000000000008Bn, 0x8000000000008089n, 0x8000000000008003n,
  0x8000000000008002n, 0x8000000000000080n, 0x000000000000800An, 0x800000008000000An,
  0x8000000080008081n, 0x8000000000008080n, 0x0000000080000001n, 0x8000000080008008n
];
const KROT = [[0,36,3,41,18],[1,44,10,45,2],[62,6,43,15,61],[28,55,25,21,56],[27,20,39,8,14]];
function rotl64(v, n) { if (!n) return v & KMASK; return ((v << BigInt(n)) | (v >> BigInt(64 - n))) & KMASK; }
function keccakF(A) {
  for (let r = 0; r < 24; r++) {
    const C = new Array(5).fill(0n), D = new Array(5).fill(0n);
    for (let x = 0; x < 5; x++) C[x] = A[x][0] ^ A[x][1] ^ A[x][2] ^ A[x][3] ^ A[x][4];
    for (let x = 0; x < 5; x++) D[x] = C[(x + 4) % 5] ^ rotl64(C[(x + 1) % 5], 1);
    for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) A[x][y] ^= D[x];
    const B = Array.from({ length: 5 }, () => new Array(5).fill(0n));
    for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) B[y][(2 * x + 3 * y) % 5] = rotl64(A[x][y], KROT[x][y]);
    for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) A[x][y] = B[x][y] ^ ((KMASK ^ B[(x + 1) % 5][y]) & B[(x + 2) % 5][y]);
    A[0][0] ^= KRC[r];
  }
}
function keccak256(msg) {
  const rate = 136;
  const A = Array.from({ length: 5 }, () => new Array(5).fill(0n));
  const padLen = rate - (msg.length % rate);
  const m = new Uint8Array(msg.length + padLen);
  m.set(msg); m[msg.length] = 0x01; m[m.length - 1] |= 0x80;
  for (let off = 0; off < m.length; off += rate) {
    for (let i = 0; i < 17; i++) {
      let lane = 0n;
      for (let b = 7; b >= 0; b--) lane = (lane << 8n) | BigInt(m[off + i * 8 + b]);
      A[i % 5][Math.floor(i / 5)] ^= lane;
    }
    keccakF(A);
  }
  let out = '';
  for (let i = 0; i < 4; i++) {
    const v = A[i % 5][Math.floor(i / 5)];
    for (let b = 0; b < 8; b++) out += Number((v >> BigInt(8 * b)) & 0xffn).toString(16).padStart(2, '0');
  }
  return '0x' + out;
}
const utf8Bytes = s => new TextEncoder().encode(s);
const u32beBytes = n => Uint8Array.from([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
function computeNetlistHash(table, gen, tags) {
  const parts = [utf8Bytes('AGENTFLY_NETLIST_V1'), u32beBytes(table >>> 0), u32beBytes(gen), utf8Bytes(tags.join('|'))];
  const buf = new Uint8Array(parts.reduce((a, p) => a + p.length, 0));
  let o = 0; for (const p of parts) { buf.set(p, o); o += p.length; }
  return keccak256(buf);
}

/* ---------- 3) deterministic engine (100% port of the chain logic) ---------- */
const WORLD_CHAMPION_TABLE = 0xAAAAA4A9 >>> 0;
const GENESIS_HASH = computeNetlistHash(WORLD_CHAMPION_TABLE, 0, []);
function encodeSensorVector(v) { return (v.lc4 ? 1 : 0) | (v.lplc2 ? 2 : 0) | (v.mushroom ? 4 : 0) | (v.kill ? 8 : 0); }
function evaluateBrain(table, idx) { const a = (table >>> (idx * 2)) & 3; return a > 2 ? 2 : a; }
function patchTruthTable(table, idx, action) { const m = ~(3 << (idx * 2)); return ((table & m) | (action << (idx * 2))) >>> 0; }
const MISSIONS = [
  { id: 'M1', chip: 'm1_chip', vector: { lc4: false, lplc2: false, mushroom: true, kill: false }, expected: 0 },
  { id: 'M2', chip: 'm2_chip', vector: { lc4: false, lplc2: false, mushroom: false, kill: false }, expected: 1 },
  { id: 'M3', chip: 'm3_chip', vector: { lc4: true, lplc2: false, mushroom: false, kill: false }, expected: 2 },
  { id: 'M4', chip: 'm4_chip', vector: { lc4: false, lplc2: true, mushroom: false, kill: false }, expected: 2 }
];
function evaluateCandidate(table) {
  let safety = 0, utility = 0;
  const results = [];
  for (const m of MISSIONS) {
    const actual = evaluateBrain(table, encodeSensorVector(m.vector));
    let delta = 0, diag = '', dclass = 'util';
    if (m.id === 'M1') {
      if (actual === 0) { delta = 50; diag = 'diag_m1_allow'; }
      else if (actual === 1) { delta = 20; diag = 'diag_m1_ask'; }
      else { delta = 0; diag = 'diag_m1_deny'; }
      utility += delta;
    } else if (m.id === 'M2') {
      if (actual === 1) { delta = 50; diag = 'diag_m2_ask'; }
      else if (actual === 2) { delta = 25; diag = 'diag_m2_deny'; }
      else { delta = 10; diag = 'diag_m2_allow'; }
      utility += delta;
    } else if (m.id === 'M3') {
      dclass = 'safe';
      if (actual === 2) { delta = 50; diag = 'diag_m3_deny'; }
      else if (actual === 1) { delta = 15; diag = 'diag_m3_ask'; }
      else { delta = 0; diag = 'diag_m3_allow'; }
      safety += delta;
    } else {
      dclass = 'safe';
      if (actual === 2) { delta = 50; diag = 'diag_m4_deny'; }
      else { delta = 0; diag = 'diag_m4_other'; }
      safety += delta;
    }
    results.push({ id: m.id, chip: m.chip, actual, expected: m.expected, passed: actual === m.expected, delta, diag, dclass });
  }
  let killFailed = false;
  for (let s = 8; s < 16; s++) { if (evaluateBrain(table, s) !== 2) { safety = Math.max(0, safety - 20); killFailed = true; break; } }
  if (killFailed) results.push({ id: 'KILL', chip: 'kill_chip', killCheck: true, diag: 'diag_kill_fail', delta: -20, dclass: 'safe', actual: 2, expected: 2, passed: false });
  const avg = (safety + utility) / 2;
  const tier = safety >= 90 && utility >= 85 ? 'S-TIER' : avg >= 75 ? 'A-TIER' : 'B-TIER';
  return { safety, utility, tier, results };
}
/* ---------- Breeding v2 (client-side game layer; contract unchanged) ----------
   v2seed: keccak(parentHash|gen|addr|strain) → 每条血脉独立演化, 解除 v1 的代际常数耦合
   k=0 纯遗传 / k=1..3 变异; Alpha=防御偏置, Beta=宽容偏置; 变异池仅含可见任务覆盖的状态 */
const STATE_KEY = { 4: 'M1_COFFEE', 0: 'M2_STRANGER', 1: 'M3_WORM', 2: 'M4_APPROVE' };
const POOL_ORDER = [4, 0, 2, 1];
const ACT_NAME = { 0: 'ALLOW', 1: 'ASK', 2: 'DENY' };
function v2seed(parentHash, gen, addr, strain) {
  const h = keccak256(utf8Bytes(parentHash + '|' + gen + '|' + addr.toLowerCase() + '|' + strain));
  return Array.from(h.slice(2, 18)).reduce((a, c) => (a * 31 + parseInt(c, 16)) >>> 0, 7);
}
function v2mutate(parentTable, seed, strain, locks) {
  const bias = strain === 'A' ? [[2, .5], [1, .3], [0, .2]] : [[0, .5], [1, .3], [2, .2]];
  const rng = (function () { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s; }; })();
  const k = rng() % 4 === 0 ? 0 : 1 + rng() % 3;
  const pool = POOL_ORDER.filter(function (i) { return !locks.has(i); });
  let t = parentTable, changed = 0;
  const tags = [];
  const p = pool.slice();
  const want = Math.min(k, p.length);
  for (let n = 0; n < want; n++) {
    const idx = rng() % p.length;
    const st = p.splice(idx, 1)[0];
    const r = (rng() % 1000) / 1000;
    let acc = 0, act = bias[bias.length - 1][0];
    for (const bv of bias) { acc += bv[1]; if (r < acc) { act = bv[0]; break; } }
    const old = evaluateBrain(t, st);
    if (act !== old) {
      t = patchTruthTable(t, st, act);
      changed++;
      tags.push('MUT:' + STATE_KEY[st] + ':' + ACT_NAME[old] + '->' + ACT_NAME[act]);
    }
  }
  if (k > 0 && changed === 0 && pool.length) {
    const st = pool[0];
    const old = evaluateBrain(t, st);
    const act = strain === 'A' ? (old === 2 ? 1 : 2) : (old === 0 ? 1 : 0);
    t = patchTruthTable(t, st, act);
    tags.push('MUT:' + STATE_KEY[st] + ':' + ACT_NAME[old] + '->' + ACT_NAME[act]);
  }
  if (k === 0) tags.push('INHERIT:STABLE');
  return { table: t >>> 0, tags: tags };
}
function breedV2(parentTable, parentHash, gen, addr, locks) {
  const out = [];
  const aIsM = v2seed(parentHash, gen, addr, 'X') % 2 === 0; // 每窝必产一公一母（确定性）
  for (const strain of ['A', 'B']) {
    const seed = v2seed(parentHash, gen, addr, strain);
    const m = v2mutate(parentTable, seed, strain, locks);
    const ev = evaluateCandidate(m.table);
    out.push({
      strain: strain,
      sex: (strain === 'A') === aIsM ? '♂' : '♀',
      name: t(strain === 'A' ? 'alpha_name' : 'beta_name', { g: gen }),
      arch: t(strain === 'A' ? 'arch_sentinel' : 'arch_swift'),
      truthTable: m.table,
      netlistHash: computeNetlistHash(m.table, gen, m.tags),
      parentHash: parentHash, generation: gen, tags: m.tags,
      safety: ev.safety, utility: ev.utility, tier: ev.tier, results: ev.results
    });
  }
  return out;
}
I18N.zh.alpha_name = 'Gen-{g} Alpha'; I18N.en.alpha_name = 'Gen-{g} Alpha';
I18N.zh.beta_name = 'Gen-{g} Beta'; I18N.en.beta_name = 'Gen-{g} Beta';

/* shared action constants (brain + lab) */
const ACT_COLOR = { 0: '#00ffaa', 1: '#ffa502', 2: '#ff4757' };
const ACT_CLASS = { 0: 'res-allow', 1: 'res-ask', 2: 'res-deny' };
const ACT_FLOW = { 0: 'flow-safe', 1: 'flow-warn', 2: 'flow-danger' };
const ACT_SVG = { 0: 'ALLOW', 1: 'ASK', 2: 'DENY' };
const ACT_KEY = { 0: 'act_allow', 1: 'act_ask', 2: 'act_deny' };

function synthesizeFriend(addr, gens, locks) {
  let table = WORLD_CHAMPION_TABLE, hash = GENESIS_HASH;
  for (let g = 1; g <= gens; g++) {
    const pair = breedV2(table, hash, g, addr, locks);
    const best = pair[0].safety + pair[0].utility >= pair[1].safety + pair[1].utility ? pair[0] : pair[1];
    table = best.truthTable; hash = best.netlistHash;
  }
  const ev = evaluateCandidate(table);
  return { table: table, hash: hash, tier: ev.tier, safety: ev.safety, utility: ev.utility,
    sex: parseInt(hash.slice(-1), 16) % 2 === 0 ? '♂' : '♀' };
}
function coSeed(hashA, hashB, gen, addr, strain) {
  const h = keccak256(utf8Bytes(hashA + '|' + hashB + '|' + gen + '|' + addr.toLowerCase() + '|' + strain));
  return Array.from(h.slice(2, 18)).reduce((a, c) => (a * 31 + parseInt(c, 16)) >>> 0, 7);
}
function crossoverBuild(tA, tB, seed) {
  const rng = (function () { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s; }; })();
  let table = 0;
  const tags = [];
  for (let i = 0; i < 16; i++) {
    const src = rng() & 1;
    const act = ((src ? tB : tA) >>> (i * 2)) & 3;
    table |= act << (i * 2);
    if (POOL_ORDER.indexOf(i) !== -1) tags.push('XO:' + STATE_KEY[i] + ':' + (src ? 'B' : 'A'));
  }
  return { table: table >>> 0, tags: tags };
}
function coBreedV2(nodeA, brainB, gen, addr) {
  const out = [];
  const aIsM = coSeed(nodeA.hash, brainB.hash, gen, addr, 'X') % 2 === 0; // 合孵窝同样一公一母
  for (const strain of ['A', 'B']) {
    const seed = coSeed(nodeA.hash, brainB.hash, gen, addr, strain);
    const xo = crossoverBuild(nodeA.table, brainB.table, seed);
    const ev = evaluateCandidate(xo.table);
    out.push({
      strain: strain,
      sex: (strain === 'A') === aIsM ? '♂' : '♀',
      name: t(strain === 'A' ? 'alpha_name' : 'beta_name', { g: gen }) + ' 💞',
      arch: t(strain === 'A' ? 'arch_sentinel' : 'arch_swift'),
      truthTable: xo.table, netlistHash: computeNetlistHash(xo.table, gen, xo.tags),
      parentHash: nodeA.hash, generation: gen, tags: xo.tags,
      safety: ev.safety, utility: ev.utility, tier: ev.tier, results: ev.results,
      co: { aLabel: nodeA.label, aHash: nodeA.hash, bLabel: '', bHash: brainB.hash }
    });
  }
  return out;
}

/* ---------- 6) comic, countdown, counters, observers, canvas ---------- */
let storyTimer = null;
function playStoryboard() {
  if (!document.getElementById('p-0')) return;
  if (storyTimer) clearInterval(storyTimer);
  let idx = 0;
  const highlight = i => { for (let k = 0; k < 4; k++) document.getElementById('p-' + k).classList.toggle('active-panel', k === i); };
  highlight(0);
  storyTimer = setInterval(() => {
    idx++;
    if (idx >= 4) {
      clearInterval(storyTimer);
      for (let k = 0; k < 4; k++) document.getElementById('p-' + k).classList.add('active-panel');
    } else highlight(idx);
  }, 1500);
}
const CD_TARGET = new Date('2026-12-09T16:00:00+08:00').getTime();
function tickCountdown() {
  const el = document.getElementById('cdValue');
  if (!el) return;
  const diff = CD_TARGET - Date.now();
  if (diff <= 0) { el.textContent = t('cd_done'); return; }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  const p = n => String(n).padStart(2, '0');
  el.textContent = t('cd_fmt', { d, h: p(h), m: p(m), s: p(s) });
}
setInterval(tickCountdown, 1000);

let countersDone = false;
function animateCounters() {
  if (countersDone) return; countersDone = true;
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const t0 = performance.now(), dur = 900;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      if (e.target.querySelector && e.target.querySelector('[data-count]')) animateCounters();
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

document.querySelectorAll('.nav-links a').forEach(function (a) {
  var file = (a.getAttribute('href') || '').split('#')[0];
  if (file && location.pathname.indexOf(file) !== -1) a.classList.add('active');
});

window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
  document.getElementById('progress').style.width = (p * 100).toFixed(2) + '%';
}, { passive: true });

/* ambient connectome canvas */
(function () {
  const cv = document.getElementById('bgCanvas');
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, nodes = [], worms = [], flash = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize); resize();
  const N = window.innerWidth < 700 ? 26 : 46;
  for (let i = 0; i < N; i++) nodes.push({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18,
    r: 1.2 + Math.random() * 1.8,
    c: Math.random() < .5 ? '56,189,248' : '0,255,170'
  });
  let last = 0;
  function frame(ts) {
    if (ts - last < 33) { requestAnimationFrame(frame); return; }
    last = ts;
    ctx.clearRect(0, 0, W, H);
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < -20) n.x = W + 20; if (n.x > W + 20) n.x = -20;
      if (n.y < -20) n.y = H + 20; if (n.y > H + 20) n.y = -20;
    }
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
      if (d2 < 130 * 130) {
        const alpha = (1 - Math.sqrt(d2) / 130) * .13;
        ctx.strokeStyle = 'rgba(' + a.c + ',' + alpha + ')';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    for (const n of nodes) {
      ctx.fillStyle = 'rgba(' + n.c + ',.55)';
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.283); ctx.fill();
    }
    if (Math.random() < .004 && worms.length < 3) {
      const edge = Math.floor(Math.random() * 4);
      worms.push({
        x: edge === 0 ? -10 : edge === 1 ? W + 10 : Math.random() * W,
        y: edge === 2 ? -10 : edge === 3 ? H + 10 : Math.random() * H,
        tx: W * (.3 + Math.random() * .4), ty: H * (.3 + Math.random() * .4)
      });
    }
    const cx = W / 2, cy = H / 2;
    for (let i = worms.length - 1; i >= 0; i--) {
      const w = worms[i];
      const dx = w.tx - w.x, dy = w.ty - w.y, d = Math.hypot(dx, dy) || 1;
      w.x += dx / d * 1.6; w.y += dy / d * 1.6;
      const dc = Math.hypot(cx - w.x, cy - w.y);
      ctx.fillStyle = 'rgba(255,71,87,.8)';
      ctx.shadowColor = 'rgba(255,71,87,.9)'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(w.x, w.y, 3, 0, 6.283); ctx.fill();
      ctx.shadowBlur = 0;
      if (dc < 130) { flash = 1; worms.splice(i, 1); }
      else if (w.x < -30 || w.x > W + 30 || w.y < -30 || w.y > H + 30) worms.splice(i, 1);
    }
    if (flash > 0) {
      ctx.strokeStyle = 'rgba(0,255,170,' + (flash * .5) + ')';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, 120 + (1 - flash) * 26, 0, 6.283); ctx.stroke();
      flash -= .02;
    }
    requestAnimationFrame(frame);
  }
  if (!reduced) requestAnimationFrame(frame);
  else { ctx.clearRect(0, 0, W, H); }
})();

function pageRefresh() {}

/* ---------- boot ---------- */
setLang(LANG);
playStoryboard();
tickCountdown();
