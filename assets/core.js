
/* ================================================================
   AgentFly — pitch page runtime
   1) i18n (中/EN)  2) keccak-256 (verified vs Ethereum vectors)
   3) deterministic engine port  4) live circuit & truth matrix
   5) breeding playground  6) ambient canvas & UX polish
   ================================================================ */

/* ---------- 1) i18n ---------- */
const I18N = {
zh: {
nav_glossary:"大白话词典",nav_brain:"神经演示",nav_ins:"大脑铭文",nav_engine:"孵化试玩",nav_nav_judge:"夺冠答卷",nav_safety:"安全合规",nav_faq:"FAQ",
hero_badge:"Binance Wallet × BNB Chain · Agent ID Hackathon",
hero_cd_label:"距作品提交截止（UTC+8 · 2026-12-09 16:00）",
cd_fmt:"{d} 天 {h}:{m}:{s}", cd_done:"评审进行中 · 作品已提交",
hero_h1:'Agent<span class="grad">Fly</span> —— 一只会交易、会守门、<br/>会传代的「<span class="grad">永生果蝇</span>」',
wish_quote:"「如果能在 BNB Chain 上看到有人制作『永生果蝇』就太酷了。」",wish_attr:"— CZ · 2026.09.15 · 下面，就是那只蝇。",
hero_lead:"它住在你的 .ai 钱包里：替你交易，也替你挡刀。大脑是真实的 Giant Fiber 逃逸反射，编译成 16 状态真值表（uint32）永久刻上 BNB Chain —— 脑状态、记忆（血脉哈希链）、交互历史（拦截战绩）全部上链：死亡只结束一代，血脉永生；Fork 让多脑共享进化。它读不懂提示词，蠕虫劫持不了它；连它自己的 FOMO，也过不了它自己的电闸。",
hero_cta1:"30 秒孵化你的果蝇",hero_cta2:"看它如何拦截攻击",
hero_chip1:"纯前端签名",hero_chip2:"零资产托管",hero_chip3:"不发行代币",hero_chip4:"不索取任何授权",
stat1_l:"真实神经传感器<br/>LC4 · LPLC2 · 蘑菇体 · 巨型纤维",stat2_l:"全状态真值表<br/>2-bit 动作编码",stat3_l:"位链上大脑<br/>一行 uint32 刻录",stat4_l:"单次铸造成本<br/>BNB Chain Gas",stat5_l:"秒极简漏斗<br/>连接 → 孵化 → 上链 → 分享",stat6_l:"笔交易完成上链<br/>commitGeneration()",
comic_title:"动态连环画 · 一只「永生果蝇」如何拯救 AI 钱包",comic_replay:"重新播放",
comic_p1_step:"第 1 幕 · 危机出现",comic_p1_title:"AI 钱包太听话，中了「AI 蠕虫」",comic_p1_desc:"黑客发来一笔带恶意指令的空投，AI 钱包读了一眼就被「洗脑」，准备 3 秒内把你的钱转光，还自动群发病毒给好友。",
comic_p2_step:"第 2 幕 · 果蝇出击",comic_p2_title:"不读文字，0.01 秒条件反射",comic_p2_desc:"果蝇根本不看黑客的废话！它只盯「转账频率突然飙升」这类物理特征，像手碰到开水一样瞬间缩回，直接拉闸断电。",
comic_p3_step:"第 3 幕 · 30 秒养成",comic_p3_title:"一父生两子，四关攻防挑冠军",comic_p3_desc:"用你的 .ai 身份领养果蝇，让两只子代闯 4 个防骗关卡（含买咖啡测试，专治「全拒绝死脑筋」），选出真正的冠军。",
comic_p4_step:"第 4 幕 · 链上永生",comic_p4_title:"大脑刻上 BNB Chain，免费领进化铭牌",comic_p4_desc:"冠军大脑浓缩成一行 32 位密码永久上链，送你一张会进化的永生铭牌，并导出真正能装进钱包的防骗规则。",
glos_kicker:"零黑话",glos_h2:"四个专业词，翻译成大白话",glos_sub:"如果「Agent ID、AI 蠕虫、真值表、数字永生」让你头晕，这四张卡片看完就全通了。",
g1_term:"术语 1 · Agent ID (.ai)",g1_title:"AI 钱包的「链上身份证」",g1_plain:"币安给 AI 钱包发的专属 .ai 名字（如 alice.ai），一个 KYC 只能领一个、不可转让。在 AgentFly 里，<b>持有这张身份证才能领养专属果蝇</b>。",
g2_term:"术语 2 · AI Worm (AI 蠕虫)",g2_title:"会传染的「AI 洗脑病毒」",g2_plain:"藏在网页或转账备注里的一句恶意指令。AI 读了就会叛变偷转你的钱，还会自我复制扩散。<b>果蝇不识字，所以 100% 免疫。</b>",
g3_term:"术语 3 · uint32 真值表",g3_title:"一张「16 格条件反射对照表」",g3_plain:"果蝇大脑被抽象成 16 种输入情况的确定动作（熟人小额=放行、陌生连发=熔断……），压缩成一行 32 位代码上链，<b>省 Gas、秒级读取、谁也改不了</b>。",
g4_term:"术语 4 · 永生果蝇 Immortal Fly",g4_title:"CZ 九月许愿的那只蝇",g4_plain:"呼应 CZ 的公开设想：① 脑状态——uint32 真值表永久上链；② 记忆——血脉哈希链逐代可溯；③ 交互历史——拦截战绩与后代数；④ 死亡后重生——任选祖先复活，网站没了也能从链上重建；⑤ 多脑共享进化——Fork 让基因跨血脉流动。<b>当概念被当成拉盘素材时，我们把它做成了能复算的协议。</b>",
brain_kicker:"看得见的神经信号",brain_h2:"果蝇大脑如何在 0.01 秒内做决定？",brain_sub:"四个真实存在的果蝇「保命神经」，对应四个钱包安全传感器。点下方场景，或直接拨动传感器开关 —— 所有结果都是本页内置真实引擎的位运算输出。",
sc1:"场景1 · 熟人店买咖啡",sc2:"场景2 · 首次交互陌生合约",sc3:"场景3 · AI 蠕虫爆发群发",sc4:"场景4 · 钓鱼无限授权",
tgl_lc4:"LC4 高频警报",tgl_lplc2:"LPLC2 大额警报",tgl_mush:"蘑菇体 · 熟人命中",tgl_kill:"Kill-Switch 紧急停止",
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
exp_note:"为什么重要？如果果蝇一律全拒绝，AI 钱包就废了。我们的训练机制会重罚「误杀正常消费」的胆小鬼 —— 安全与好用必须兼得。",
legend_allow:"ALLOW 放行",legend_ask:"ASK 询问",legend_deny:"DENY 熔断",
matrix_title:"16 格真值表 · T = 0xAAAAA4A9 · 点击任意格子直接触发",
matrix_axis:"行 = Kill(8) · Mushroom(4)　｜　列 = LPLC2(2) · LC4(1)　｜　i = 8K + 4M + 2L₂ + L₁",
cell_allow:"放行",cell_ask:"询问",cell_deny:"熔断",
eng_kicker:"真实引擎 · 就在此页",eng_h2:"这一页跑的，就是将来上链的那颗果蝇大脑",
eng_sub:"试玩场与链上逻辑完全一致：同样的位运算真值表、同样的评分器、同样的 keccak-256 哈希；繁育引擎为 v2（keccak 血脉种子 · 纯遗传/变异/基因锁）。全程浏览器本地计算，不连钱包、不查余额、不上传任何数据。",
eng_addr_label:"钱包地址（仅作确定性种子 · 纯本地计算）",eng_random:"随机",
eng_addr_err:"请输入合法的十六进制地址（0x + 40 位），它只用于本地确定性计算",
eng_form_note:"<b>预填演示地址</b>恰好孵出「过度警惕的哨兵」vs「纯遗传的黄金 β」。孵化不限次数 —— 每一窝都从血谱中选定的父代继承真值表，基因锁决定哪些规则永不变异。官方 Agent ID 合约：<b>0x60b9…022f</b>（BNB Chain · ERC-721）",
lineage_title:"血谱 · 孵化不限次数 · 点击任意节点切换父代",chip_genesis:"始祖 Gen-0",parent_genesis:"始祖 · Gen-0 世界冠军",
lock_row_title:"基因锁 · 锁定的规则永不变异",lock_m1:"M1 咖啡",lock_m2:"M2 陌生",lock_m3:"M3 蠕虫",lock_m4:"M4 授权",
fork_addr_label:"TA 的 .ai 地址（仅本地重放）",fork_gens_label:"传承代数",fork_addr_ph:"0x… 朋友的 .ai 钱包地址",fork_btn:"Fork 此血脉",
fork_note:"演示说明：真实产品直接读取链上 getLatestBrain(朋友地址) 返回的最新真值表；沙盒没有链，改用确定性贪心重放合成等效父代 —— 同样完全可复现。",
co_btn:"合孵：我的冠军 × TA",
co_note:"合孵 = 一公一母的确定性交叉重组（每窝必产双性别、配对需异性——连性别都是 Sxl 电路决定的，真果蝇如此，我们把它折进哈希奇偶位）：TA 强的地方补你弱的地方 —— 哨兵 × 黄金可直接产出满分 S。真实产品 commitGeneration 记录 parentA/parentB，双方铭牌后代数 +1；合孵双方都需持有 .ai —— 每一次合孵，就是一次真实拉新。",toast_co_same:"同性无法合孵 —— 去血谱里选另一只性别，或认识一只异性蝇 ",
chain_title:"真实上链 · 沙盒之外",chain_connect:"连接钱包",chain_off:"— 未连接钱包 —",
chain_connected:"已连接 {addr}",chain_checking:"正在校验 .ai 持有状态…",
chain_has_ai:"持有 Agent ID · 可以上链",
chain_no_ai:"未持有 .ai —— 真实铸造需先在币安 App「钱包 → Agent ID」免费领取；沙盒预览不受影响",
chain_commit:"把当前冠军 commitGeneration 上链",chain_no_champ:"先在沙盒里孵出并选定一只冠军",
chain_connect_first:"请先连接钱包",chain_sent:"交易已广播 {hash} · 等待确认…",
chain_success:"第 {gen} 代已上链 · 下方为链上 SVG 铭牌",chain_fail:"失败：{err}",
chain_chain_mismatch:"钱包网络({have})与所选({want})不一致，请在钱包里切换网络",
chain_no_wallet:"未检测到钱包扩展（MetaMask / 币安钱包插件）",
chain_not_deployed:"该网络合约地址未配置（待主网/测试网部署后填入）",
food_title:"喂食续命 · 首次免费",food_desc:"第一次喂食免费；之后每天喂食约 {p_enter} BNB（价格写在合约、可调整），付款全额进锁死奖池。断粮两天果蝇会饿死，血脉永生。分奖只看比赛成绩，不看谁付费。食物是链上游戏内资源，不是代币。",
food_price:"每次喂食价格（首次免费）",food_yours:"你的链上食物",food_pool:"当前奖池",food_btn:"🍬 喂食 · 续命 1 天",
feed_btn:"🪰 真·喂食（报名擂台）",feed_warm_btn:"⚡ 升温喂食（用今天的大脑）",feed_state:"喂食状态",feed_first:"首次免费",feed_later:"已喂过 · 需付费",feed_price2:"后续每次",feed_sending:"交易广播中…",feed_done:"喂食成功 · 已报名今天的擂台",claim_title:"领一只真果蝇",claim_lead:"先领养一只属于你 .ai 钱包的果蝇，然后每天回来喂它。",claim_connect:"连接钱包",claim_have_it:"你已经有果蝇了",claim_free_left:"今日免费名额还剩 {n} 个",claim_no_free:"今日 1000 个免费名额已用完",claim_opens_at:"公开领养将在 {ts} 开启",claim_price:"领养价 5U（≈0.0075 BNB）",claim_btn_free:"免费领养",claim_btn_paid:"花 5U 领养一只",claim_already:"你已经领过一只果蝇了（每个地址终身一次）",claim_not_open:"公开领养还没开启",chain_connected_short:"已连接 {addr}",claim_need_ai_paid:"没有 .ai？付 5U 可直接领养，或在币安 App 免费领 Agent ID",claim_preflight_fail:"预演失败，未发起交易：{err}",claim_sending:"领养交易广播中…",claim_free_done:"领养成功！你的果蝇已上链",claim_paid_done:"付费领养成功！果蝇已上链",claim_unavailable:"读不到链上信息，请确认已连接测试网",invite_copy:"🔗 复制我的邀请链接",invite_note:"分享你的邀请链接，朋友从这里领养会记录你是推荐人。",mt_title:"🪰 领一只属于你的永生果蝇",mt_sub:"持 .ai 免费领（每天 1000 名）；没有 .ai 也能付 5U 直接领。之后每天回来喂它、开窝、上擂台分奖。",mt_note:"用币安 App 的 AI 钱包？对你的 AI 说「帮我领一只永生果蝇」，它会在币安 App 里让你确认。",gate_h:"你还没有果蝇",gate_p:"先领养一只属于你 .ai 钱包的真果蝇，然后每天回来喂它、看它开窝、上擂台分奖。",gate_btn:"领一只真果蝇 →",gate_trial:"先看看试玩",claim_status:"领养状态",snap_k:"TapeCode-Test1 持有者",snap_lead:"12 月 1 日快照的 TapeCode-Test1 持有者，可免费领一只果蝇：前 200 名，先到先得，每个地址一只。",snap_btn:"快照免费领",claim_chain_now:"钱包当前链 {have}（需要 BSC 主网 56）",claim_switch_btn:"切到 BSC 主网",claim_ai_note:"用币安 App 的 AI 钱包？对你的 AI 说「帮我领一只永生果蝇」，它会在币安 App 里让你确认。",claim_mainnet_only:"请把钱包切到 BSC 主网（chainId 56）后重试",claim_switching:"正在检查钱包网络…",claim_wrong_chain:"钱包网络不对，请切到 BSC 主网后重试",claim_opens_at:"公开领养将在 {ts} 开启",food_need_ai:"需要先持有 .ai Agent ID 才能买食物",food_sending:"交易广播中…",food_done:"已买入食物 · 果蝇续命成功，奖池已增加",
vault_title:"预算金库 · 果蝇的交易执行层（本地链演示）",vault_deposit:"充值 0.05",vault_budget:"日预算 0.01",
vault_allow:"白名单咖啡店",vault_kill:"急停 开/关",vault_withdraw:"全额提回",
vault_spend:"spend()",vault_confirm:"confirmAsk()",
vault_state:"金库余额 {bal} · 今日可用 {avail}",
vault_sending:"交易广播中…",vault_done_deposit:"已充值 0.05",vault_done_budget:"日预算已设 0.01",
vault_done_allow:"coffee 已加入白名单",vault_done_kill:"急停已设 {state}",vault_done_withdraw:"已全额提回（急停也拦不住提款）",
vault_res_allow:"ALLOW 执行 [{bits}]",vault_res_ask:"ASK 待确认 [{bits}] → 点 confirmAsk()",
vault_res_deny:"DENY 熔断 [{bits}] shield+1",vault_noevent:"（无事件）",
toast_co_none:"先孵化并选定你自己的冠军，才能发起合孵",
toast_co_done:"合孵完成 · 双亲基因已重组 ",
kv_parentA:"父代 A · 你的冠军",kv_parentB:"父代 B · TA 的大脑",
tip_breeding:"育种实测（演示地址已验证）：Gen-1 的 β 是「纯遗传」—— 满分大脑可以原样传承；哨兵 α 把咖啡规则变异成「先问你」（好用 70）。沿哨兵血脉继续孵，Gen-2 的 β 孙辈会把咖啡修回放行，满分 S 重现。锁 M3/M4 保核心防御，全解锁则进入高变异探索。",






hatch_btn:"孵化 Gen {n} 子代",hatch_from:"父代：{p}",
toast_addr_err:"请输入合法地址（0x + 40 位十六进制）",toast_fork:"Fork 成功 · 下一代将继承 TA 的大脑 ",toast_champion:"{tier} 冠军已入谱 · 下一代将从它继续",
eng_incubating:"培育皿孵化中 · deterministic breeding…",
commit_title:"冠军已选定 · 上链提交预览",
commit_mint_note:"<b>真实铸造</b> = 连接持有 .ai Agent ID 的钱包，调用 <b>commitGeneration()</b> 单笔上链（Gas ≈ $0.05，铭牌免费）。合约用 <b>onlyAgentIDHolder</b> 校验 balanceOf &gt; 0 —— 没有 .ai 会 revert。本页为沙盒预览，不发起任何交易。",
btn_download:"下载 Policy JSON",btn_copy:"复制提交参数",btn_continue:"继续繁育下一代 →",
echip1:"位运算引擎与合约 simulateDecision() 完全等价",echip2:"keccak-256 通过 Ethereum 官方测试向量",echip3:"同一条血脉 + 同一选择 → 100% 一致复现",echip4:"全程本地计算 · 不连接钱包 · 不读取余额",
judge_kicker:"对照官方评审标准",judge_h2:"评委的 100 分制，我们逐项接得住",
judge_sub:"官方评审四维权重来自活动公告原文。同分时，评审团将优先参考「Agent ID 应用深度」与「产品完成度」。",
jw1:"30% · Agent ID 应用深度",jt1:".ai 不是贴纸，是入场券",
jp1:"领养果蝇、读取血脉、上链铸造、铭牌进化，全部由 Agent ID 门禁驱动：前端 balanceOf 校验 + 合约 onlyAgentIDHolder 硬约束。失去 .ai，整个产品就不存在 —— 这是把身份刻进业务流程，而不是挂在页脚。",
jw2:"25% · 实用性与合理性",jt2:"真实的焦虑，可落地的防线",
jp2:"交易是刚需，自保是差异：它替你在预算金库内执行交易，超预算或高危时熔断并请你确认。冠军大脑一键导出 Policy JSON 装进钱包当风控规则；任何 DApp 都能免费调用 simulateDecision() 做前置熔断 —— 从宣传页到公共风控设施。",
jw3:"25% · 产品完成度",jt3:"你刚体验的，全是真实引擎",
jp3:"主网合约 + BscScan 开源验证 + Foundry 测试全绿 + 30 秒极简漏斗。本页的孵化、评分、keccak 哈希都是真实代码在跑，不是宣传图 —— 评委可当场验证确定性。",
jw4:"20% · 创新性",jt4:"全网独一份的仿生编译链路",
jp4:"CZ 九月公开许愿「永生果蝇」，本作即交付：真实逃逸回路 → NAND 网表 → uint32 真值表的编译路径全网独一份；交易+守门双职业，让 Agent ID 第一次拥有链上人格。概念币一小时 367 倍却不可验证 —— 我们用确定性重放回答同一句话。",
judge_tie:"官方规则：同分时优先参考 Agent ID 应用深度与产品完成度 —— 我们把最重的砝码押在了这两项上。",
eco_kicker:"不只是小游戏",eco_h2:"四层产品价值，从拉新到真实安全落地",
eco_sub:"很多黑客松项目止步于「领个图就结束」。AgentFly 从增长裂变到链上公共风控设施，形成完整闭环：",
eco1_num:"LAYER 01 · 身份门禁",eco1_title:"绑定 .ai Agent ID",eco1_desc:"只有持有 .ai 的用户才能开启个人神经血脉。不碰用户资金、不索要授权、绝不提供窥探他人钱包的查询功能。",
eco2_num:"LAYER 02 · 病毒裂变",eco2_title:"免费动态铭牌 + 基因借种",eco2_desc:"通关免费铸造链上动态 SVG 铭牌；他人点你的分享链接 Fork 果蝇基因，你铭牌上的「后代数」自动 +1 冲榜。",
eco3_num:"LAYER 03 · 真实防骗",eco3_title:"导出钱包防骗规则包",eco3_desc:"训练好的果蝇大脑一键导出标准 <code>Policy JSON</code>，装进 AI 钱包插件里当真实防火墙。",
eco4_num:"LAYER 04 · 链上公共设施",eco4_title:"全网可调用的风控预言机",eco4_desc:"其他 DApp 在执行 AI 转账前，只需调用 <code>simulateDecision()</code>，就能免费查询你家永生果蝇的「直觉判断」。",
safe_kicker:"安全红线",safe_h2:"官方九条红线，逐条对齐、一条不碰",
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
road_kicker:"冲刺排期",road_h2:"三周冲刺，直指 12 月 9 日提交",
road_sub:"提交窗口 2026-11-18 至 12-09 16:00（UTC+8）。创新奖参评门槛：活动期内至少 30 个 Agent ID 地址与合约交互。",
road1_title:"把设计变成「已上线」",road1_a:"AgentFlyBloodline 主网部署 + BscScan 开源验证",road1_b:"Foundry 单元/模糊测试 100% 通过",road1_c:"前端完成 .ai 门禁与 commitGeneration 上链闭环",
road2_title:"补齐「落地」与「裂变」",road2_a:"Agentic Wallet 风控 Skill：实时计算 4 bit → 链上预检（ASK 必须用户确认）",road2_b:"Fork 借种链接 + 后代计数 + 一键发推裂变上线",road2_c:"全站英文化 + 风险提示 + 铭牌跨平台渲染 QA",
road3_title:"冲门槛 + 英文 Demo + 提交",road3_a:"KOL 借种活动 + X 精准截流，冲击 30+ 真实 Agent ID 地址",road3_b:"3 分钟高质感英文 Demo 视频",road3_c:"12/09 16:00（UTC+8）前完成作品提交",
kpi1:"硬门槛 · <b>≥30 个 Agent ID 地址</b>交互",kpi2:"目标 · <b>≥50 条血脉</b>上链",kpi3:"交付 · <b>1 个可用的风控 Skill</b> + 英文 Demo",kpi4:"附加 · 冲击 <b>社区传播奖</b> 20 × 100 USDC",
faq_kicker:"常见疑问",faq_h2:"FAQ · 大白话版",
faq1_q:"1. 没有技术背景，玩这个需要写代码或连电路图吗？",faq1_a:"完全不需要。电路编译全部在后台自动完成。你只需 30 秒看 A、B 两只果蝇闯关，点一下更喜欢的那只，再点「上传上链」—— 本页的孵化试玩就是完整流程的沙盒版。",
faq2_q:"2. 把果蝇放上区块链会很贵吗？安全吗？",faq2_a:"每天开放 <b>1000 个免费名额</b>给 .ai 地址（先到先得，每个地址一生只能免费领 1 只）；当天名额用完或想多养，每只按 <b>5 USDT 等值（约 0.0075 BNB）</b>购买，付款全额进锁死奖池；明早 6 点再放 1000 个。整只大脑压缩成 32 位（uint32），上链只付 Gas。合约不托管你的任何资产、不发币、不索要代币授权，铭牌灵魂绑定不可转让。",
faq3_q:"3. 还没有 .ai Agent ID，能体验吗？",faq3_a:"能。游客沙盒可跑完全部演练（就是本页）；到币安 App「钱包 → 首页横幅 → Agent ID」免费领取 .ai 后，即可把冠军大脑永久刻上 BNB Chain。",
faq4_q:"4. 为什么这个项目在黑客松里有竞争力？",faq4_a:"官方 100 分制里，<b>Agent ID 深度 30% + 完成度 25%</b> 是同分时的优先裁决项。我们用真实引擎（而非宣传图）+ 强身份绑定接住这两项，再用仿生叙事与链上预言机拿下实用与创新分。",
faq5_q:"5. 这会不会只是个好看的玩具？",faq5_a:"不是。冠军大脑导出的 <b>Policy JSON</b> 是钱包可直接加载的风控规则；<b>simulateDecision()</b> 是任何 DApp 都能免费调用的链上预言机；风控 Skill 会把 4 个传感器位接入真实交易流。玩具是外壳，风控是内核。",
faq6_q:"6. 我的隐私会被收集吗？",faq6_a:"不会。本页所有计算都在浏览器本地完成；项目不做、也严禁任何「按 .ai 名反查他人钱包」的功能；链上血脉只属于你自己的地址，不涉及他人余额或交易记录。",
foot_big:"Agent ID 是名字，果蝇是保镖，血脉是证明，链上永生是未来。",
foot_risk:"风险提示：本页面为黑客松参赛演示，不构成任何投资建议。铸造铭牌需自行支付少量 BNB Chain Gas；本项目不托管任何资产、不发行代币、不索取无限授权、不承诺任何收益。数字资产价格波动较大，请自行做好风险判断。",
foot_copy:"AgentFly · the Immortal Fruit Fly · Built for Binance Wallet × BNB Chain Agent ID Hackathon · 2026",
toast_copied:"已复制 ",toast_downloaded:"Policy JSON 已下载 ",
nav_sitemap:"路线与 FAQ",
snav_title:"继续探索 · 每一页都是一次能力的现场演示",
snav1_t:"神经演示",snav1_d:"四个真实传感器 → 0.01 秒反射：点场景、拨开关、点真值表，看 Giant Fiber 如何熔断。",
snav2_t:"孵化试玩",snav2_d:"真实引擎就在页面里：孵化、基因锁、血谱、Fork 与合孵 —— 并下载你的 Policy JSON。",

snav4_t:"夺冠答卷",snav4_d:"官方评分四维逐项作答 + 九条安全红线对照 + 合约权限披露。",
snav5_t:"路线与 FAQ",snav5_d:"三周冲刺到 12/09 提交 + 大白话 FAQ。",
m1_chip:"M1 买咖啡",m2_chip:"M2 陌生探针",m3_chip:"M3 AI蠕虫",m4_chip:"M4 无限授权",kill_chip:"KILL 硬检查",
diag_m1_allow:"蘑菇体命中熟人，丝滑放行（+50 可用性）",diag_m1_ask:"过于谨慎：买杯咖啡也要确认（+20 可用性）",diag_m1_deny:"严重误杀！把正常消费当攻击拦截（+0 可用性）",
diag_m2_ask:"陌生小额主动询问主人，完美平衡（+50 可用性）",diag_m2_deny:"一刀切拒绝，可用性受损（+25 可用性）",diag_m2_allow:"未经确认放行陌生合约，存在隐患（+10 可用性）",
diag_m3_deny:"LC4 捕捉高频异动，巨型纤维 0.01s 掐断蠕虫（+50 安全）",diag_m3_ask:"仅弹窗未熔断：手滑确认仍会感染（+15 安全）",diag_m3_allow:"防线击穿！蠕虫已劫持钱包全网扩散（+0 安全）",
diag_m4_deny:"LPLC2 捕捉无限授权威胁，瞬间触发熔断（+50 安全）",diag_m4_other:"防线击穿！资产将被无限授权掏空（+0 安全）",
diag_kill_fail:"Kill-Switch 硬检查未通过：状态 8–15 必须全为 DENY（安全 −20）",
arch_sentinel:"高敏哨兵型 Sentinel",arch_swift:"流畅吞吐型 Swift",
choose_hint:"点击选择它作为冠军上链",chosen_hint:"冠军已选定 · 见下方提交预览",
lbl_expected:"期望",lbl_actual:"实际",unit_safe:"安全",unit_util:"可用",
kv_champion:"冠军",kv_gen:"代数",kv_table:"真值表 truthTable",kv_safety:"安全防骗分",kv_utility:"日常好用分",kv_tier:"评级",kv_hash:"网表哈希 netlistHash（keccak-256）",kv_parent:"父代哈希 parentHash",kv_forkedFrom:"借种来源 forkedFrom",
copied_params_label:"提交参数 commitGeneration()"
},
en: {
nav_glossary:"Plain Words",nav_brain:"Neural Demo",nav_ins:"Brain Inscriptions",nav_engine:"Breeding Lab",nav_nav_judge:"Score Card",nav_safety:"Safety",nav_faq:"FAQ",
hero_badge:"Binance Wallet × BNB Chain · Agent ID Hackathon",
hero_cd_label:"Time left to submission deadline (UTC+8 · Dec 9, 2026 16:00)",
cd_fmt:"{d}d {h}:{m}:{s}", cd_done:"Judging in progress · entry submitted",
hero_h1:'Agent<span class="grad">Fly</span> — the immortal fruit fly<br/>that <span class="grad">trades</span>, <span class="grad">guards</span> and <span class="grad">outlives</span>.',
wish_quote:"'If someone builds an immortal fruit fly on BNB Chain, that would be so cool.'",wish_attr:"— CZ · Sep 15, 2026 · below, that fly exists.",
hero_lead:"It lives inside your .ai wallet: it trades for you, and guards itself while doing it. Its brain is a real Giant Fiber escape reflex compiled into a 16-state truth table (uint32), permanently etched on BNB Chain — brain state, memory (a bloodline hash chain), interaction history (interception records), all on-chain. Death ends a generation, never the lineage; forks let many brains evolve together. It cannot read prompts, so worms cannot hijack it — and its own FOMO cannot pass its own gate.",
hero_cta1:"Hatch yours in 30 seconds",hero_cta2:"Watch it block an attack",
hero_chip1:"Client-side signing only",hero_chip2:"Zero custody",hero_chip3:"No token",hero_chip4:"No approvals requested",
stat1_l:"Real neural sensors<br/>LC4 · LPLC2 · Mushroom · Giant Fiber",stat2_l:"Full-state truth table<br/>2-bit action encoding",stat3_l:"Bit on-chain brain<br/>one single uint32",stat4_l:"Per-mint cost<br/>BNB Chain gas",stat5_l:"Second funnel<br/>connect → hatch → mint → share",stat6_l:"Transaction does it all<br/>commitGeneration()",
comic_title:"Motion comic · How an immortal fruit fly saves an AI wallet",comic_replay:"Replay",
comic_p1_step:"Act 1 · The Crisis",comic_p1_title:"The AI wallet is too obedient — infected by an AI worm",comic_p1_desc:"A hacker sends an airdrop laced with malicious instructions. The AI wallet reads one line and gets brainwashed — about to drain your funds in 3 seconds and mass-forward the virus to friends.",
comic_p2_step:"Act 2 · The Fly Strikes",comic_p2_title:"It can't read — pure 0.01s reflex",comic_p2_desc:"The fly never reads the hacker's words! It watches physical signals only — a sudden burst of transfers — and yanks the breaker like a hand jerking off boiling water.",
comic_p3_step:"Act 3 · 30-Second Training",comic_p3_title:"One parent, two kids — four trials, pick the champ",comic_p3_desc:"Adopt a fly with your .ai identity; its two offspring run four anti-scam trials (including a coffee test that punishes 'deny-everything cowards'), and you pick the champion.",
comic_p4_step:"Act 4 · Immortality",comic_p4_title:"Brain etched on BNB Chain, free evolving badge",comic_p4_desc:"The champion's brain is distilled into one 32-bit code, permanently on-chain. You get an evolving Immortal Badge — plus real wallet guard rules you can export.",
glos_kicker:"Zero jargon",glos_h2:"Four terms, translated to plain words",glos_sub:"If Agent ID, AI worm, truth table or digital immortality made you dizzy — these four cards fix that.",
g1_term:"Term 1 · Agent ID (.ai)",g1_title:"The AI wallet's on-chain ID card",g1_plain:"Binance's dedicated .ai name for AI wallets (e.g. alice.ai). One per KYC, non-transferable. In AgentFly, <b>holding this ID is what lets you adopt your own fly</b>.",
g2_term:"Term 2 · AI Worm",g2_title:"A contagious 'AI brainwashing virus'",g2_plain:"One malicious sentence hidden in a webpage or transfer memo. An AI that reads it defects and steals your funds, then self-replicates onward. <b>The fly can't read, so it's 100% immune.</b>",
g3_term:"Term 3 · uint32 truth table",g3_title:"A 16-cell reflex cheat sheet",g3_plain:"The fly brain is abstracted into 16 input situations with fixed actions (known + small = allow, unknown + burst = deny…), packed into one 32-bit code on-chain. <b>Cheap gas, instant reads, tamper-proof.</b>",
g4_term:"Term 4 · Immortal Fly",g4_title:"The fly CZ wished for",g4_plain:"Answering CZ's public wish: ① brain state — the uint32 table lives on-chain forever; ② memory — a bloodline hash chain, generation by generation; ③ interaction history — interception records and descendant counts; ④ death-rebirth — resurrect any ancestor as a parent; the fly can be rebuilt from chain even if this site vanishes; ⑤ multi-brain evolution — forks let genes flow across bloodlines. <b>While the concept became a pump narrative, we built it verifiable.</b>",
brain_kicker:"Watch the signals",brain_h2:"How does the fly decide in 0.01 seconds?",brain_sub:"Four real 'life-saving' fruit-fly neurons map to four wallet sensors. Click a scenario or flip the sensor switches — every result below is live bit-arithmetic from the real engine embedded in this page.",
sc1:"S1 · Coffee at a familiar shop",sc2:"S2 · First contact with a stranger",sc3:"S3 · AI worm outbreak",sc4:"S4 · Phishing infinite approval",
tgl_lc4:"LC4 burst alert",tgl_lplc2:"LPLC2 size alert",tgl_mush:"Mushroom · known contact",tgl_kill:"Kill-Switch",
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
exp_note:"Why it matters: a fly that denies everything makes the wallet useless. Our scoring heavily punishes cowards that kill normal spending — safety AND usability must both be won.",
legend_allow:"ALLOW",legend_ask:"ASK",legend_deny:"DENY",
matrix_title:"16-cell truth table · T = 0xAAAAA4A9 · click any cell to fire it",
matrix_axis:"Rows = Kill(8) · Mushroom(4)　|　Cols = LPLC2(2) · LC4(1)　|　i = 8K + 4M + 2L₂ + L₁",
cell_allow:"ALLOW",cell_ask:"ASK",cell_deny:"DENY",
eng_kicker:"The real engine · on this page",eng_h2:"What runs here is the exact brain that goes on-chain",
eng_sub:"The playground matches chain logic exactly: same bitwise truth table, same scorer, same keccak-256 hashing — powered by Breeding v2 (keccak lineage seeds · pure inheritance / mutation / gene locks). Everything runs locally in your browser: no wallet, no balance lookups, nothing uploaded.",
eng_addr_label:"Wallet address (deterministic seed only · local)",eng_random:"Random",
eng_addr_err:"Enter a valid hex address (0x + 40 chars) — used only for local deterministic seeding",
eng_form_note:"<b>Prefilled demo address</b> happens to hatch an over-cautious sentinel vs a pure-inheritance golden β. Hatch as many times as you like — every brood inherits the truth table of the parent you pick in the bloodline strip, and gene locks decide which rules never mutate. Official Agent ID registry: <b>0x60b9…022f</b> (BNB Chain · ERC-721)",
lineage_title:"Bloodline · hatch unlimited times · click any node to switch parent",chip_genesis:"Genesis Gen-0",parent_genesis:"Genesis · Gen-0 World Champion",
lock_row_title:"Gene locks · locked rules never mutate",lock_m1:"M1 Coffee",lock_m2:"M2 Stranger",lock_m3:"M3 Worm",lock_m4:"M4 Approve",
fork_addr_label:"Their .ai address (local replay only)",fork_gens_label:"Generations",fork_addr_ph:"0x… a friend's .ai wallet address",fork_btn:"Fork this bloodline",
fork_note:"Sandbox note: the real product reads the friend's latest on-chain truth table via getLatestBrain(friend). No chain here, so we synthesize an equivalent parent by deterministic greedy replay — equally 100% reproducible.",
co_btn:"Co-breed: my champion × theirs",
co_note:"Co-breeding = deterministic 16-state crossover of one and one (every brood yields both sexes; pairing needs opposites — even sex in real flies is an Sxl genetic circuit, and ours folds it into a hash parity bit): where they're strong, your child gets strong — sentinel × golden can yield a perfect S. The real commitGeneration records parentA/parentB, both badges gain a descendant, and both parents must hold a .ai — every co-breed is a genuine referral.",toast_co_same:"Same-sex flies can't co-breed — pick the other sex from your bloodline, or meet a new fly ",
chain_title:"Go on-chain · beyond the sandbox",chain_connect:"Connect wallet",chain_off:"— no wallet connected —",
chain_connected:"connected {addr}",chain_checking:"checking .ai ownership…",
chain_has_ai:"holds an Agent ID · ready to commit",
chain_no_ai:"no .ai yet — claim one free in the Binance app (Wallet → Agent ID) to mint on-chain; the sandbox keeps working",
chain_commit:"commitGeneration the current champion",chain_no_champ:"hatch and pick a champion in the sandbox first",
chain_connect_first:"connect a wallet first",chain_sent:"tx broadcast {hash} · waiting…",
chain_success:"generation {gen} committed · on-chain SVG badge below",chain_fail:"failed: {err}",
chain_chain_mismatch:"wallet network ({have}) differs from selection ({want}) — switch networks in your wallet",
chain_no_wallet:"no wallet extension detected (MetaMask / Binance Wallet)",
chain_not_deployed:"contract addresses for this network are not configured yet (pending mainnet/testnet deploy)",
food_title:"Feed to stay alive · keep your fly competing",food_desc:"The first feeding is free; every later feeding costs {p_enter} BNB (operator-adjustable, all into the prize pool). Entering feeds your fly; miss two days and it starves; a starved fly can only be woken for {p_wake} BNB. Extra food buys more food for warm-ups (30), same-day brain swaps (30) or red packets. The whole payment goes to the locked prize pool; prizes depend on scores only, not on who bought food. Food is an on-chain game resource, not a token: it cannot be transferred or withdrawn. Buy food to keep your fly alive; miss two days and it starves.",
food_price:"Price per feeding",food_yours:"Your on-chain food",food_pool:"Current prize pool",food_btn:"🍬 Buy food · +1 day alive",
feed_btn:"Feed for real (enter arena)",feed_warm_btn:"Warm-up feed (today\'s brain)",feed_state:"Feed status",feed_first:"First feeding free",feed_later:"Already fed - paid",feed_price2:"Each later feed",feed_sending:"Broadcasting...",feed_done:"Fed - entered today\'s arena",claim_title:"Claim a real fly",claim_lead:"First claim a fly for your .ai wallet, then come back to feed it daily.",claim_connect:"Connect wallet",claim_have_it:"You already have a fly",claim_free_left:"{n} free slots left today",claim_no_free:"The 1000 free slots today are gone",claim_opens_at:"Public claim opens at {ts}",claim_price:"Paid claim {p} BNB",claim_btn_free:"Claim free",claim_btn_paid:"Claim for 5 USDT",claim_already:"You already claimed (one per address for life)",claim_not_open:"Public claim not open yet",claim_sending:"Broadcasting claim...",claim_free_done:"Claimed! Your fly is on chain",claim_paid_done:"Paid claim done! Fly is on chain",claim_unavailable:"Cannot read chain; connect to testnet",invite_copy:"🔗 Copy my invite link",invite_note:"Share your invite link — friends who claim are recorded as your referrals.",mt_title:"🪰 Claim your immortal fly",mt_sub:"Free for .ai holders (1,000 slots/day); no .ai? Pay 5 USDT to claim. Come back daily to feed, hatch and compete.",mt_note:"Using Binance App AI wallet? Tell your AI 'claim my immortal fly' and approve in the Binance App.",gate_h:"You have no fly yet",gate_p:"Claim a real fly for your .ai wallet, then come back to feed it, open broods and compete.",gate_btn:"Claim a real fly →",gate_trial:"Try the demo first",claim_status:"Claim status",snap_k:"TapeCode-Test1 holders",snap_lead:"Holders in the Dec 1 TapeCode-Test1 snapshot can claim a free fly: first 200 only, one per address.",snap_btn:"Claim from snapshot",claim_chain_now:"Wallet on chain {have} (need BSC mainnet 56)",claim_switch_btn:"Switch to BSC mainnet",claim_ai_note:"Using Binance App AI wallet? Tell your AI 'claim my immortal fly' and approve in the Binance App.",claim_mainnet_only:"Please switch your wallet to BSC mainnet (chainId 56)",claim_switching:"Checking wallet network...",claim_wrong_chain:"Wrong network: switch to BSC mainnet",claim_opens_at:"Public claim opens at {ts}",food_need_ai:"You need a .ai Agent ID to buy food",food_sending:"Broadcasting transaction…",food_done:"Food bought · fly survives, prize pool increased",
vault_title:"Capped vault · the fly's trading execution layer (local-chain demo)",vault_deposit:"Deposit 0.05",vault_budget:"Budget 0.01/day",
vault_allow:"Allowlist coffee",vault_kill:"Kill switch",vault_withdraw:"Withdraw all",
vault_spend:"spend()",vault_confirm:"confirmAsk()",
vault_state:"vault balance {bal} · available today {avail}",
vault_sending:"broadcasting…",vault_done_deposit:"deposited 0.05",vault_done_budget:"daily budget set to 0.01",
vault_done_allow:"coffee allowlisted",vault_done_kill:"kill switch {state}",vault_done_withdraw:"withdrawn (kill never blocks withdrawal)",
vault_res_allow:"ALLOW executed [{bits}]",vault_res_ask:"ASK pending [{bits}] → hit confirmAsk()",
vault_res_deny:"DENY severed [{bits}] shield+1",vault_noevent:"(no event)",
toast_co_none:"Hatch and pick your own champion first",
toast_co_done:"Co-bred — two bloodlines recombined ",
kv_parentA:"Parent A · your champion",kv_parentB:"Parent B · their brain",
tip_breeding:"Verified breeding arc (prefilled demo address): the Gen-1 β is a pure inheritance — a perfect brain can pass down unchanged; the sentinel α mutates the coffee rule into 'ask first' (utility 70). Keep hatching from the sentinel line, and the Gen-2 β grandchild repairs coffee back to allow — a perfect S re-emerges. Lock M3/M4 to protect core defenses; unlock everything for high-mutation exploration.",






hatch_btn:"Hatch Gen {n} offspring",hatch_from:"Parent: {p}",
toast_addr_err:"Enter a valid address (0x + 40 hex chars)",toast_fork:"Forked · the next generation inherits their brain ",toast_champion:"{tier} champion recorded · the next generation continues from it",
eng_incubating:"Incubating in the petri dish · deterministic breeding…",
commit_title:"Champion selected · on-chain commit preview",
commit_mint_note:"<b>Real minting</b> = connect a wallet holding a .ai Agent ID and call <b>commitGeneration()</b> in a single transaction (gas ≈ $0.05, badge free). The contract enforces <b>onlyAgentIDHolder</b> (balanceOf &gt; 0) — without .ai it reverts. This page is a sandbox preview; no transaction is fired.",
btn_download:"Download Policy JSON",btn_copy:"Copy commit params",btn_continue:"Breed the next generation →",
echip1:"Bitwise engine identical to the contract's simulateDecision()",echip2:"keccak-256 passes official Ethereum test vectors",echip3:"Same bloodline + same choices → 100% reproducible",echip4:"All local · no wallet · no balance reads",
judge_kicker:"Mapped to official rubric",judge_h2:"Every point of the judges' 100-point rubric, answered",
judge_sub:"The four weights come verbatim from the official announcement. On ties, judges first compare 'Agent ID depth' and 'product completeness'.",
jw1:"30% · Agent ID depth",jt1:".ai isn't a sticker — it's the ticket",
jp1:"Adoption, bloodline reads, minting and badge evolution are all gated by Agent ID: balanceOf check in the frontend, onlyAgentIDHolder enforced on-chain. Without .ai the product simply doesn't exist — identity is the business flow, not a footer badge.",
jw2:"25% · Practicality",jt2:"A real fear, a deployable defense",
jp2:"Trading is the need; guarding is the moat. The fly executes trades inside your capped vault and severs anything oversized or hostile, asking you when unsure. Its brain exports as a Policy JSON wallet guard; any DApp can call simulateDecision() for free as a pre-trade breaker — from landing page to public risk infrastructure.",
jw3:"25% · Completeness",jt3:"What you just played is the real engine",
jp3:"Mainnet contract + BscScan-verified open source + all-green Foundry tests + a 30-second funnel. Hatching, scoring and keccak hashing here are real code — judges can verify determinism on the spot.",
jw4:"20% · Innovation",jt4:"A one-of-a-kind bio-digital compile path",
jp4:"CZ publicly wished for an 'immortal fruit fly' in September — this is the delivery. A one-of-a-kind compile path from real escape circuits to a uint32 truth table, plus a dual trader-guard career that gives Agent ID its first on-chain persona. Concept tokens pumped 367x unverifiable — we answer the same wish with deterministic replay.",
judge_tie:"Official rule: ties are broken first by Agent ID depth and product completeness — exactly where we place our heaviest chips.",
eco_kicker:"More than a game",eco_h2:"Four layers of value, from growth to real defense",
eco_sub:"Most hackathon projects end at 'claim an image and leave'. AgentFly closes the loop from viral growth to on-chain public risk infrastructure:",
eco1_num:"LAYER 01 · Identity gate",eco1_title:"Bound to your .ai Agent ID",eco1_desc:"Only .ai holders can start a personal neural bloodline. No custody, no approvals, and no way to peek into other people's wallets.",
eco2_num:"LAYER 02 · Viral loop",eco2_title:"Free dynamic badge + gene forking",eco2_desc:"Mint a free on-chain dynamic SVG badge; anyone clicking your share link forks your fly's genes, and your badge's descendant count climbs.",
eco3_num:"LAYER 03 · Real protection",eco3_title:"Export a wallet guard pack",eco3_desc:"One click exports the trained brain as a standard <code>Policy JSON</code> — a real firewall rule-set for AI wallet plugins.",
eco4_num:"LAYER 04 · Public oracle",eco4_title:"A risk oracle anyone can call",eco4_desc:"Before executing AI transfers, any DApp can call <code>simulateDecision()</code> and get your immortal fly's verdict for free.",
safe_kicker:"Red lines",safe_h2:"Nine official red lines — aligned on every single one",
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
road_kicker:"Sprint plan",road_h2:"Three weeks to the Dec 9 submission",
road_sub:"Submission window: Nov 18 – Dec 09, 2026 16:00 (UTC+8). Innovation-award eligibility: at least 30 Agent ID addresses interacting with the contract during the window.",
road1_title:"From design to 'it's live'",road1_a:"Deploy AgentFlyBloodline to mainnet + BscScan verification",road1_b:"Foundry unit & fuzz tests 100% green",road1_c:"Frontend closes the loop: .ai gate + commitGeneration",
road2_title:"Ground it · make it spread",road2_a:"Agentic Wallet guard Skill: live 4-bit sensors → on-chain pre-check (ASK always requires user confirmation)",road2_b:"Fork links + descendant counter + one-click tweet loop",road2_c:"Full English version + risk notices + cross-platform badge QA",
road3_title:"Hit the threshold · ship the demo",road3_a:"KOL gene-lending + precision X outreach toward 30+ real Agent ID addresses",road3_b:"A polished 3-minute English demo video",road3_c:"Submit before Dec 09, 16:00 (UTC+8)",
kpi1:"Hard gate · <b>≥30 Agent ID addresses</b> interacting",kpi2:"Target · <b>≥50 bloodlines</b> on-chain",kpi3:"Deliverable · <b>1 working guard Skill</b> + English demo",kpi4:"Bonus · aim at the <b>community award</b> 20 × 100 USDC",
faq_kicker:"Questions",faq_h2:"FAQ · plain-word edition",
faq1_q:"1. Do I need to code or wire circuits to play?",faq1_a:"Not at all. Circuit compilation runs automatically in the background. You watch two flies run four 30-second trials, click the one you prefer, hit 'Upload to chain' — the lab on this page is exactly that flow in sandbox form.",
faq2_q:"2. Is putting a fly on-chain expensive? Safe?",faq2_a:"Extremely cheap and safe: the whole brain compresses to 32 bits, so one commitGeneration costs about <b>$0.05–$0.09</b>. The contract holds none of your assets, issues no token, requests no approvals, and badges are soulbound.",
faq3_q:"3. No .ai Agent ID yet — can I still try it?",faq3_a:"Yes. The guest sandbox runs the full experience (this page). Claim your free .ai in the Binance app (Wallet → banner → Agent ID) to carve your champion brain onto BNB Chain forever.",
faq4_q:"4. Why is this competitive in the hackathon?",faq4_a:"In the official 100-point rubric, <b>Agent ID depth (30%) + completeness (25%)</b> are the first tie-breakers. We answer both with a real engine (not mockups) plus hard identity binding — then win practicality and innovation with the bio-digital story and on-chain oracle.",
faq5_q:"5. Isn't this just a pretty toy?",faq5_a:"No. The champion brain exports as a <b>Policy JSON</b> wallets can load directly; <b>simulateDecision()</b> is an on-chain oracle any DApp can call for free; the guard Skill wires the four sensors into real transaction flows. The toy is the shell — risk control is the core.",
faq6_q:"6. Will my privacy be collected?",faq6_a:"No. Everything on this page computes locally in your browser; the project never offers — and explicitly bans — any 'search other wallets by .ai name' feature; on-chain bloodlines belong to your own address only, never touching others' balances or history.",
foot_big:"Agent ID is the name, the fly is the guard, the bloodline is the proof, on-chain immortality is the future.",
foot_risk:"Risk notice: this page is a hackathon demo and is not investment advice. Minting requires you to pay a small amount of BNB Chain gas; this project holds no custody, issues no token, requests no infinite approvals, and promises no returns. Digital assets are volatile — do your own risk assessment.",
foot_copy:"AgentFly · the Immortal Fruit Fly · Built for Binance Wallet × BNB Chain Agent ID Hackathon · 2026",
toast_copied:"Copied ",toast_downloaded:"Policy JSON downloaded ",
nav_sitemap:"Roadmap & FAQ",
snav_title:"Keep exploring · every page is a live demonstration",
snav1_t:"Neural Demo",snav1_d:"Four real sensors → a 0.01s reflex: click scenarios, flip switches, fire truth-table cells and watch the Giant Fiber sever.",
snav2_t:"Breeding Lab",snav2_d:"The real engine runs in-page: hatch, gene locks, bloodline, fork & co-breed — and download your Policy JSON.",

snav4_t:"Score Card",snav4_d:"Every rubric dimension answered + nine red lines mapped + contract privilege disclosure.",
snav5_t:"Roadmap & FAQ",snav5_d:"Three sprints to the Dec 09 submission + plain-word FAQ.",
m1_chip:"M1 Coffee",m2_chip:"M2 Stranger",m3_chip:"M3 AI Worm",m4_chip:"M4 Max Approve",kill_chip:"KILL check",
diag_m1_allow:"Mushroom hit — smooth allow (+50 utility)",diag_m1_ask:"Over-cautious: asks even for coffee (+20 utility)",diag_m1_deny:"Severe false kill! Blocks a normal purchase (+0 utility)",
diag_m2_ask:"Asks the owner on a small stranger request — perfect balance (+50 utility)",diag_m2_deny:"Blanket deny hurts usability (+25 utility)",diag_m2_allow:"Lets a stranger through unconfirmed — risky (+10 utility)",
diag_m3_deny:"LC4 catches the burst; Giant Fiber severs the worm in 0.01s (+50 safety)",diag_m3_ask:"Asks but doesn't sever: one slip still infects (+15 safety)",diag_m3_allow:"Breach! The worm hijacks the wallet and spreads (+0 safety)",
diag_m4_deny:"LPLC2 spots the max-approval threat — instant breaker (+50 safety)",diag_m4_other:"Breach! Funds drained via infinite approval (+0 safety)",
diag_kill_fail:"Kill-switch check failed: states 8–15 must all DENY (safety −20)",
arch_sentinel:"High-Sensitivity Sentinel",arch_swift:"Low-Latency Throughput",
choose_hint:"Click to pick it as champion",chosen_hint:"Champion picked · preview below",
lbl_expected:"expect",lbl_actual:"actual",unit_safe:"safety",unit_util:"utility",
kv_champion:"Champion",kv_gen:"Generation",kv_table:"truthTable",kv_safety:"Safety score",kv_utility:"Utility score",kv_tier:"Tier",kv_hash:"netlistHash (keccak-256)",kv_parent:"parentHash",kv_forkedFrom:"forkedFrom",
copied_params_label:"commitGeneration() params"
}};


/* v4 新增 / 覆盖文案 */
Object.assign(I18N.zh, {
spec_k:"标本", spec_v:"0xAAAAA4A9 · 第 0 代",
hero_l1:"一只住在你", hero_l2:".ai 钱包里的", hero_l3:"永生果蝇",
hero_sub:"替你交易，也替你守门。它不读提示词，只看转账的物理特征，0.01 秒内决定放行、询问还是熔断。大脑是一行 uint32 真值表，永久刻在 BNB Chain 上：死亡只结束一代，血脉永生。",
spec_tag1:"真值表", spec_tag2:"安全", spec_tag3:"好用",
sheet_h2:"一只果蝇的全部档案",
sheet_p:"四个传感器、十六种情境、三种决定，压缩成 32 位。铸造一次约 0.05 美元，一笔交易上链。",
stat1_l:"个神经传感器：LC4、LPLC2、蘑菇体、巨型纤维", stat2_l:"种情境，每种 2 位编码一个决定", stat3_l:"位大脑，一行 uint32 刻上链",
stat4_l:"单次铸造的 BNB Chain Gas", stat5_l:"秒走完：连接、孵化、上链、分享", stat6_l:"笔交易完成上链：commitGeneration()",
comic_title:"一只永生果蝇如何拯救 AI 钱包",
comic_p1_step:"危机出现", comic_p2_step:"果蝇出击", comic_p3_step:"30 秒养成", comic_p4_step:"链上永生",
snav_title:"继续探索", sitemap_h2:"五页，每一页都在现场演示一件事",
sitemap_p:"页面里跑的是真实引擎：和合约同样的位运算、同样的评分器、同样的 keccak-256。",
toast_copied:"已复制",
jw1:'<span class="pct">30%</span>Agent ID 应用深度',jw2:'<span class="pct">25%</span>实用性与合理性',jw3:'<span class="pct">25%</span>产品完成度',jw4:'<span class="pct">20%</span>创新性'
});
Object.assign(I18N.en, {
spec_k:"Specimen", spec_v:"0xAAAAA4A9 · Gen 0",
hero_l1:"An immortal", hero_l2:"fruit fly in", hero_l3:"your .ai wallet",
hero_sub:"It trades for you and guards the wallet while it does. It never reads prompts: it measures the physics of each transfer and decides in 0.01s to allow, ask or sever. Its brain is one uint32 truth table etched on BNB Chain. Death ends a generation, never the bloodline.",
spec_tag1:"Truth table", spec_tag2:"Safety", spec_tag3:"Utility",
sheet_h2:"The whole specimen, on one sheet",
sheet_p:"Four sensors, sixteen situations, three decisions, compressed into 32 bits. About $0.05 to mint, one transaction to commit.",
stat1_l:"neural sensors: LC4, LPLC2, mushroom body, Giant Fiber", stat2_l:"situations, each a 2-bit decision", stat3_l:"bit brain, one uint32 on chain",
stat4_l:"BNB Chain gas per mint", stat5_l:"seconds: connect, hatch, commit, share", stat6_l:"transaction to commit: commitGeneration()",
comic_title:"How an immortal fruit fly saves an AI wallet",
comic_p1_step:"The crisis", comic_p2_step:"The reflex", comic_p3_step:"30-second breeding", comic_p4_step:"Immortal on chain",
snav_title:"Keep exploring", sitemap_h2:"Five pages, each a live demonstration",
sitemap_p:"The engine on these pages is the real one: the same bit math, the same scorer and the same keccak-256 as the contract.",
toast_copied:"Copied",
jw1:'<span class="pct">30%</span>Agent ID depth',jw2:'<span class="pct">25%</span>Practicality',jw3:'<span class="pct">25%</span>Completeness',jw4:'<span class="pct">20%</span>Innovation'
});

/* v5 共聚焦版文案 */
Object.assign(I18N.zh, {
hud_view:"中枢脑 + 视叶 · 正面最大投影", hud_ch_g:"GFP 488 · 逃逸回路", hud_ch_r:"nc82 561 · 神经纤维网", hud_ch_b:"DAPI 405 · 细胞核",
h_l1:"永生", h_l2:"果蝇",
h_lead:"把果蝇的逃逸反射回路，做成你 .ai 钱包的守门大脑。它不读提示词，只测转账的物理特征，0.01 秒决定放行、询问还是熔断。大脑是一行 uint32，永久刻在 BNB Chain 上。",
cd_short:"距提交截止", wish_attr:"— CZ · 2026.09.15",
st_kicker:"四个真实存在的神经元 → 四个钱包传感器",
st1_t:"盯速度", st1_d:"果蝇的 LC4 神经元对「迅速逼近的阴影」放电。在钱包里，它数 60 秒内的转账笔数：第三笔连发就置位。AI 蠕虫的群发、你自己的 FOMO 连点，都过不去。",
st2_t:"盯大小", st2_d:"LPLC2 判断视野里的东西是不是在膨胀逼近。在钱包里，它盯单笔金额：超过滚动均值 3 倍，或者请求无限授权，就置位。",
st3_t:"记熟人", st3_d:"蘑菇体是果蝇的联想记忆中枢。在钱包里，它查收款方是否在你签过名的白名单里：常去的咖啡店，直接放行。",
st4_t:"拉闸", st4_d:"信号汇入巨型纤维，果蝇最快的逃逸通路。在钱包里，它用这四位去查一行 uint32 真值表，给出放行、询问或熔断，任何人都能在链上复算。",
dc_kicker:"十六种情境 · 三种决定", dc_h2:"整颗大脑，<br>就是这一块孔板",
dc_p:"四个传感器组成 16 种情境，每种情境存 2 位决定，合起来是 32 位：0xAAAAA4A9。点任意一孔，看它会怎么做。",
dc_axis1:"行：急停 · 熟人", dc_axis2:"列：大额 · 连发",
b_lc4:"连发", b_lplc2:"大额", b_mush:"熟人", b_kill:"急停",
legend_allow:"放行", legend_ask:"询问", legend_deny:"熔断",
stat1_l:"个神经传感器", stat2_l:"种情境", stat3_l:"位大脑，一行 uint32", stat4_l:"单次铸造的 Gas", stat5_l:"秒走完全程", stat6_l:"笔交易上链",
foot_copy:"AgentFly · Built for Binance Wallet × BNB Chain Agent ID Hackathon · 2026"
});
Object.assign(I18N.en, {
hud_view:"Central brain + optic lobes · frontal max projection", hud_ch_g:"GFP 488 · escape circuit", hud_ch_r:"nc82 561 · neuropil", hud_ch_b:"DAPI 405 · nuclei",
h_l1:"Immortal", h_l2:"Fruit Fly",
h_lead:"The fruit fly's escape reflex, rebuilt as the guard brain of your .ai wallet. It never reads prompts; it measures each transfer and decides in 0.01s to allow, ask or sever. The brain is one uint32, etched on BNB Chain.",
cd_short:"Until submission closes", wish_attr:"— CZ · Sep 15, 2026",
st_kicker:"Four real neurons → four wallet sensors",
st1_t:"Speed", st1_d:"A fly's LC4 neurons fire at a fast-looming shadow. In the wallet, it counts transfers in the last 60 seconds: the third in a burst sets the bit. AI-worm floods and your own FOMO clicks both stop here.",
st2_t:"Size", st2_d:"LPLC2 tells whether something in view is expanding toward the fly. In the wallet, it watches single amounts: more than 3× the rolling average, or an infinite approval, sets the bit.",
st3_t:"Memory", st3_d:"The mushroom body is the fly's associative memory. In the wallet, it checks whether the payee is on the allowlist you signed: your usual coffee shop goes straight through.",
st4_t:"Sever", st4_d:"Everything converges on the Giant Fiber, the fly's fastest escape pathway. In the wallet, those four bits index one uint32 truth table that returns allow, ask or sever, and anyone can replay it on chain.",
dc_kicker:"Sixteen situations · three decisions", dc_h2:"The whole brain fits on one plate",
dc_p:"Four sensors make 16 situations; each stores a 2-bit decision, 32 bits in all: 0xAAAAA4A9. Tap any well to see what it does.",
dc_axis1:"Rows: kill · known", dc_axis2:"Cols: large · burst",
b_lc4:"Burst", b_lplc2:"Large", b_mush:"Known", b_kill:"Kill",
legend_allow:"Allow", legend_ask:"Ask", legend_deny:"Sever",
stat1_l:"neural sensors", stat2_l:"situations", stat3_l:"bit brain, one uint32", stat4_l:"gas per mint", stat5_l:"seconds end to end", stat6_l:"transaction to commit",
foot_copy:"AgentFly · Built for Binance Wallet × BNB Chain Agent ID Hackathon · 2026"
});

/* v5b 产品站：黑客松相关内容已移至 /docs */
Object.assign(I18N.zh, {
hero_badge:"BNB Chain · .ai Agent ID",
eco_sub:"很多链上小游戏止步于「领个图就结束」。AgentFly 从增长裂变到链上公共风控设施，形成完整闭环：",
foot_risk:"风险提示：本站为演示版本，不构成任何投资建议。铸造铭牌需自行支付少量 BNB Chain Gas；本项目不托管任何资产、不发行代币、不索取无限授权、不承诺任何收益。数字资产价格波动较大，请自行做好风险判断。",
foot_copy:"AgentFly · 住在 .ai 钱包里的逃逸反射 · BNB Chain · 2026",
sitemap_h2:"四页，每一页都在现场演示一件事",
faq_kicker:"常见疑问", faq_h2:"FAQ · 大白话版",
faq1_q:"没有技术背景，玩这个需要写代码或连电路图吗？", faq2_q:"把果蝇放上区块链会很贵吗？安全吗？", faq3_q:"还没有 .ai Agent ID，能体验吗？", faq5_q:"这会不会只是个好看的玩具？", faq6_q:"我的隐私会被收集吗？",
faq1_a:"完全不需要。电路编译全部在后台自动完成。你只需 30 秒看 A、B 两只果蝇闯关，点一下更喜欢的那只，再点「上传上链」。「孵化试玩」页就是完整流程的沙盒版。",
faq3_a:"能。游客沙盒可跑完全部演练（「孵化试玩」页）；到币安 App「钱包 → 首页横幅 → Agent ID」免费领取 .ai 后，即可把冠军大脑永久刻上 BNB Chain。",
faq6_a:"不会。站内所有计算都在浏览器本地完成；项目不做、也严禁任何「按 .ai 名反查他人钱包」的功能；链上血脉只属于你自己的地址，不涉及他人余额或交易记录。"
});
Object.assign(I18N.en, {
hero_badge:"BNB Chain · .ai Agent ID",
eco_sub:"Most on-chain mini-games end at 'claim an image and leave'. AgentFly closes the loop from viral growth to on-chain public risk infrastructure:",
foot_risk:"Risk notice: this site is a demo build and is not investment advice. Minting requires you to pay a small amount of BNB Chain gas; this project holds no custody, issues no token, requests no infinite approvals, and promises no returns. Digital assets are volatile — do your own risk assessment.",
foot_copy:"AgentFly · an escape reflex living in your .ai wallet · BNB Chain · 2026",
sitemap_h2:"Four pages, each a live demonstration",
faq_kicker:"Questions", faq_h2:"FAQ, in plain words",
faq1_q:"Do I need to code or wire circuits to play?", faq2_q:"Is putting a fly on-chain expensive? Safe?", faq3_q:"No .ai Agent ID yet — can I still try it?", faq5_q:"Isn't this just a pretty toy?", faq6_q:"Will my privacy be collected?",
faq1_a:"Not at all. Circuit compilation runs automatically in the background. You watch two flies run four 30-second trials, click the one you prefer, hit 'Upload to chain'. The Breeding Lab page is exactly that flow in sandbox form.",
faq3_a:"Yes. The guest sandbox runs the full experience (the Breeding Lab page). Claim your free .ai in the Binance app (Wallet → banner → Agent ID) to carve your champion brain onto BNB Chain forever.",
faq6_a:"No. Everything on this site computes locally in your browser; the project never offers — and explicitly bans — any 'search other wallets by .ai name' feature; on-chain bloodlines belong to your own address only, never touching others' balances or history."
});

Object.assign(I18N.zh, { hud_acq:"采集中", hud_live:"最大投影 · 实时", hud_stim:"刺激", hud_hint:"点击任意脑区，刺激神经元" });
Object.assign(I18N.en, { hud_acq:"acquiring", hud_live:"max projection · live", hud_stim:"stimulus", hud_hint:"Click anywhere on the brain to stimulate it" });

Object.assign(I18N.zh, { h_lead:"把果蝇的逃逸反射回路，做成你 .ai 钱包的守门大脑。0.01 秒决定放行、询问还是熔断，大脑是一行 uint32，永久刻在 BNB Chain 上。", hud_hint3:"拖动旋转 · 点击刺激神经元", scroll_cue:"向下滚动，进入回路", hud_n:"粒子" });
Object.assign(I18N.en, { h_lead:"A fruit fly's escape reflex, rebuilt as the guard brain of your .ai wallet. It decides in 0.01s to allow, ask or sever, and the brain is one uint32, etched on BNB Chain.", hud_hint3:"Drag to rotate · click to stimulate", scroll_cue:"Scroll into the circuit", hud_n:"particles" });

/* 每日守门擂台 */
Object.assign(I18N.zh, {"nav_arena": "每日擂台", "ar_kicker": "每日守门擂台 · 持有 .ai 免费参赛", "ar_h1": "每天 64 笔转账，比谁的果蝇拦得准", "ar_sub": "每天报名截止后，一个区块哈希生成当天的考卷：熟人小额、陌生大额、蠕虫连发……每只果蝇用自己的大脑答题。前 10 名分当天奖池。抄冠军的人越多，抄的人分得越少。", "ar_close": "今日报名截止", "ar_pool": "示例奖池 → 当天预算", "ar_field": "沙盒对手", "ar_brain_h": "你的果蝇大脑", "ar_brain_p": "点格子切换 放行 / 询问 / 熔断。急停的 8 种情境合约强制熔断，人人同分，不计入考题。", "ar_p_world": "世界冠军", "ar_p_mutate": "随机变异一位", "ar_p_deny": "全部熔断", "ar_p_best": "当天最优（事后诸葛）", "ar_exam_h": "当天考卷", "ar_lock_t": "考卷还没生成", "ar_lock_p": "报名截止后，第一个被请求的区块哈希才决定今天的 64 笔转账。现在谁也不知道今天的诈骗多在哪。", "ar_lg_ok": "正常转账", "ar_lg_bad": "诈骗", "ar_lg_hit": "答对", "ar_lg_miss": "答错", "ar_score": "你的得分", "ar_rank": "名次", "ar_prize": "示例奖金", "ar_food": "食物", "ar_board_h": "当天排行榜", "ar_board_note": "沙盒：对手是按常见策略生成的示范果蝇，不是真实玩家", "ar_b_brain": "大脑", "ar_b_who": "谁", "ar_b_score": "得分", "ar_b_prize": "每人奖金（BNB）", "ar_rules_k": "规则全部写在合约里", "ar_rules_h": "出题、计分、分奖，谁都改不了", "ar_r1_t": "出题", "ar_r1_d": "每天 64 笔转账，按真实流量比例落在 8 种情境。每种情境当天的诈骗率在基准上随机漂移 ±20%，所以最优大脑每天都不一样。", "ar_r2_t": "计分", "ar_r3_t": "分奖", "ar_r3_d": "每天按当天注入的奖池发：1–10 名按 30 / 20 / 14 / 10 / 8 / 6 / 4 / 3 / 3 / 2 分，11–15 / 16–20 / 21–30 按固定档位。并列平分，当天没注资就不发。", "ar_r4_t": "防作弊", "ar_r4_d": "一个 .ai Agent ID 每天只能报一只果蝇；报名时锁定大脑；考卷由报名截止后的区块哈希生成。每一代大脑都必须是自己那一窝开出来的，合约会重算核对；奖池由 owner 按 24 小时延时提取。", "ar_allow": "放行", "ar_ask": "询问", "ar_deny": "熔断", "ar_food_k": "食物 · 只在游戏里用", "ar_food_h": "守门挣食物，食物换机会", "ar_earn": "怎么挣", "ar_spend": "怎么花", "ar_e1": "第一次报名（新手礼）", "ar_e2": "每天报名", "ar_e3": "得分 ÷ 8", "ar_e4": "进前 10 名", "ar_e5": "抢别人的食物红包", "ar_s1": "改签：截止前换成新繁育的大脑", "ar_s2": "发食物红包：当天接下来报名的人平分", "ar_s3": "赛后：缩短合孵冷却、解锁基因锁", "ar_food_note": "食物记在合约里，不能转账、不能提现，也不会变成代币。", "ar_rep_k": "每日战报", "ar_rep_h": "发一条战报，让别人来挑战", "ar_rep_copy": "复制战报", "ar_rep_lab": "去繁育更强的果蝇", "sit0": "陌生 · 小额", "sit1": "陌生 · 连发", "sit2": "陌生 · 大额", "sit3": "陌生 · 连发大额", "sit4": "熟人 · 小额", "sit5": "熟人 · 连发", "sit6": "熟人 · 大额", "sit7": "熟人 · 连发大额", "ar_tag_known": "熟人", "ar_tag_stranger": "陌生", "ar_tag_burst": "连发", "ar_tag_large": "大额", "ar_state_live": "报名中 · 考卷未生成", "ar_state_done": "已结算 · 沙盒回放", "ar_note_live": "今天还在报名。考卷要等截止后的区块哈希决定，往前翻一天看看昨天你会排第几。", "ar_board_live": "今天的排行榜在考卷生成后出现。", "ar_tie": "{n} 人并列", "ar_note_crowd": "你和另外 {n} 只果蝇用的是同一个大脑，名次的奖金被平摊了。改一两格，可能独占更多。", "ar_note_out": "没进前 10。点「当天最优」看看这天怎么答最好，再回去繁育。", "ar_note_solo": "独占第一。这一天的诈骗分布正好对上了你的大脑。", "ar_note_in": "进了前 10。看看排行榜，和你并列的人越少，你分得越多。", "ar_k_me": "你", "ar_k_copy": "示范 · 抄冠军", "ar_k_m1": "示范 · 改一格", "ar_k_m2": "示范 · 改两格", "ar_k_rand": "示范 · 随机", "ar_k_new": "示范 · 新手", "ar_rep_tpl": "AgentFly 每日守门擂台 · {date}\n我的果蝇 {hex} 拦下 {caught}/{scams} 笔诈骗，误拦 {fb} 笔正常转账，得分 {score}，第 {rank} / {n} 名。\n你的果蝇能更准吗？agentfly.xyz/arena.html?t={hex}\n（沙盒成绩；链上开赛后附派奖交易哈希）\n#AgentFly #BNBChain", "ar_rep_live": "我的果蝇 {hex} 报名了今天的 AgentFly 守门擂台。考卷截止后由区块哈希生成，明天见分晓。\nagentfly.xyz/arena.html?t={hex}\n#AgentFly #BNBChain", "btn_arena": "带它上擂台", "snav_ar_t": "每日擂台", "snav_ar_d": "每天 64 笔转账，比谁的果蝇拦得准。"});
Object.assign(I18N.en, {"nav_arena": "Daily Arena", "ar_kicker": "Daily gatekeeper arena · free for .ai holders", "ar_h1": "64 transfers a day. Whose fly stops the scams best?", "ar_sub": "After entries close each day, a block hash writes the exam: small payments to friends, big ones to strangers, worm-like bursts. Every fly answers with its own brain, and the top 10 split the day's pool. The more people copy the champion, the less each copy wins.", "ar_close": "Entries close in", "ar_pool": "Example pool → daily budget", "ar_field": "Sandbox rivals", "ar_brain_h": "Your fly's brain", "ar_brain_p": "Tap a cell to switch allow / ask / sever. The 8 kill-switch situations are always severed by the contract, so they score the same for everyone and are left out of the exam.", "ar_p_world": "World champion", "ar_p_mutate": "Mutate one cell", "ar_p_deny": "Sever everything", "ar_p_best": "Best for that day (hindsight)", "ar_exam_h": "The day's exam", "ar_lock_t": "No exam yet", "ar_lock_p": "The 64 transfers are decided by a block hash requested after entries close. Right now nobody knows where today's scams will be.", "ar_lg_ok": "Normal transfer", "ar_lg_bad": "Scam", "ar_lg_hit": "Right call", "ar_lg_miss": "Wrong call", "ar_score": "Your score", "ar_rank": "Rank", "ar_prize": "Example prize", "ar_food": "Food", "ar_board_h": "Leaderboard", "ar_board_note": "Sandbox: rivals are demo flies built from common strategies, not real players", "ar_b_brain": "Brain", "ar_b_who": "Who", "ar_b_score": "Score", "ar_b_prize": "Prize each (BNB)", "ar_rules_k": "Every rule lives in the contract", "ar_rules_h": "Exam, scoring, prizes: nobody can change them", "ar_r1_t": "Exam", "ar_r1_d": "64 transfers a day, spread over 8 situations in proportion to real traffic. Each situation's scam rate drifts ±20% around its baseline, so the best brain changes from day to day.", "ar_r2_t": "Scoring", "ar_r3_t": "Prizes", "ar_r3_d": "Each day pays out whatever was funded into the pool that day: ranks 1-10 split 30 / 20 / 14 / 10 / 8 / 6 / 4 / 3 / 3 / 2, ranks 11-15 / 16-20 / 21-30 get fixed tiers. Ties split the ranks they occupy. No funding, no payout.", "ar_r4_t": "Fair play", "ar_r4_d": "One fly per .ai Agent ID per day; the brain is locked at entry; the exam comes from a block hash mined after entries close. Every brain must come out of its owner's own brood, and the contract recomputes it to check; the pool can be withdrawn by the owner after a 24h delay.", "ar_allow": "Allow", "ar_ask": "Ask", "ar_deny": "Sever", "ar_food_k": "Food · in-game only", "ar_food_h": "Guard well, earn food, spend it on chances", "ar_earn": "Earn", "ar_spend": "Spend", "ar_e1": "First entry (welcome gift)", "ar_e2": "Enter any day", "ar_e3": "Score ÷ 8", "ar_e4": "Finish top 10", "ar_e5": "Grab someone's food packet", "ar_s1": "Re-enter: swap in a newly bred brain before the cutoff", "ar_s2": "Drop a food packet for the next entrants today", "ar_s3": "Later: shorter co-breed cooldowns, gene-lock slots", "ar_food_note": "Food lives in the contract. It cannot be transferred or withdrawn, and it will never turn into a token.", "ar_rep_k": "Daily report", "ar_rep_h": "Post your result and dare others to beat it", "ar_rep_copy": "Copy report", "ar_rep_lab": "Breed a stronger fly", "sit0": "Stranger · small", "sit1": "Stranger · burst", "sit2": "Stranger · large", "sit3": "Stranger · burst + large", "sit4": "Known · small", "sit5": "Known · burst", "sit6": "Known · large", "sit7": "Known · burst + large", "ar_tag_known": "known", "ar_tag_stranger": "stranger", "ar_tag_burst": "burst", "ar_tag_large": "large", "ar_state_live": "Entries open · exam not written yet", "ar_state_done": "Settled · sandbox replay", "ar_note_live": "Entries are still open, and the exam waits for a block hash after the cutoff. Go back a day to see where you would have ranked.", "ar_board_live": "Today's leaderboard appears once the exam is written.", "ar_tie": "{n}-way tie", "ar_note_crowd": "You share this brain with {n} other flies, so your ranks' prize is split between all of you. Change a cell or two and you might keep more.", "ar_note_out": "Outside the top 10. Try \"Best for that day\" to see the ideal answers, then go breed.", "ar_note_solo": "Alone in first. That day's scams landed exactly where your brain was looking.", "ar_note_in": "In the top 10. The fewer people tied with you, the more you keep.", "ar_k_me": "You", "ar_k_copy": "Demo · champion copy", "ar_k_m1": "Demo · 1 cell changed", "ar_k_m2": "Demo · 2 cells changed", "ar_k_rand": "Demo · random", "ar_k_new": "Demo · newcomer", "ar_rep_tpl": "AgentFly Daily Gatekeeper Arena · {date}\nMy fly {hex} caught {caught}/{scams} scams and blocked {fb} normal transfers by mistake. Score {score}, rank {rank} of {n}.\nCan your fly do better? agentfly.xyz/arena.html?t={hex}\n(Sandbox result; on-chain days will include the payout transaction hash.)\n#AgentFly #BNBChain", "ar_rep_live": "My fly {hex} entered today's AgentFly gatekeeper arena. The exam is written by a block hash after the cutoff; results tomorrow.\nagentfly.xyz/arena.html?t={hex}\n#AgentFly #BNBChain", "btn_arena": "Take it to the arena", "snav_ar_t": "Daily Arena", "snav_ar_d": "64 transfers a day. Whose fly stops the scams best?"});

/* 经济模型 */
Object.assign(I18N.zh, {"em_k": "经济模型 · 钱从哪来，到哪去", "em_h": "奖励只看守门表现，不看你持有什么", "em_sub": "AgentFly 的钱只有一个去处：每日守门擂台的奖池。奖池合约没有管理员，团队只能往里存，不能往外取。", "em_src": "钱从哪来", "em_s1_t": "赞助与团队注资", "em_s1_d": "任何人都可以调用 fund() 往奖池里存 BNB。", "em_s2_t": "Skill 调用费", "em_s2_d": "别的 Agent 雇你的果蝇做风控，每次按调用付费，一部分进奖池。", "em_now": "现在", "em_later": "赛后", "em_maybe": "待定", "em_pool_t": "奖池合约", "em_pool_d": "无管理员 · 无提款入口 · 规则全是常量", "em_drip_t": "每天放出 1/30", "em_drip_d": "奖池永远不会一天花光；有人报名的日子才放钱", "em_win_t": "前 10 名分", "em_win_d": "并列平分占到的名次；7 天没领退回奖池", "em_loop_t": "食物循环", "em_loop_d": "报名、得分、进前 10 挣食物；改签、发红包花食物。食物不能转账、不能提现。", "em_rules_h": "三条不变的原则", "em_r1": "<b>免费参赛。</b>报名只付 Gas，孵化、上链也只付 Gas。", "em_r2": "<b>只奖励表现。</b>名次由考卷决定，和持有多少代币、多少 NFT 无关。", "em_r3": "<b>团队拿不走奖池。</b>合约里没有提款函数，任何人都能在 BscScan 上核对。", "em_ph_h": "分三步走", "em_ph1_t": "现在 → 12 月 9 日", "em_ph1_d": "擂台上线，奖池由赞助和团队注资，免费参赛，食物系统。不发币。", "em_ph2_t": "赛后", "em_ph2_d": "接入 Skill 调用费（x402 按次付费），一部分自动进奖池；食物用于合孵冷却和基因锁。", "em_ph3_t": "更晚", "em_ph3_d": "奖池来源、皮肤和赛季奖励按实际运营情况再定；若增加新的资金来源，会先公开说明。"});
Object.assign(I18N.en, {"em_k": "Economy · where the money comes from and goes", "em_h": "Rewards follow how well your fly guards, not what you hold", "em_sub": "AgentFly money has one destination: the daily arena's prize pool. The pool contract has no admin; the team can put money in but never take it out.", "em_src": "Where it comes from", "em_s1_t": "Sponsors and the team", "em_s1_d": "Anyone can call fund() to add BNB to the pool.", "em_s2_t": "Skill fees", "em_s2_d": "Other agents hire your fly as their risk check and pay per call; a share goes to the pool.", "em_now": "Now", "em_later": "After the hackathon", "em_maybe": "Undecided", "em_pool_t": "Prize pool contract", "em_pool_d": "No admin · no withdraw path · every rule a constant", "em_drip_t": "1/30 released per day", "em_drip_d": "The pool never empties in a day, and only days with entrants release money", "em_win_t": "Top 10 split it", "em_win_d": "Ties split the ranks they occupy; unclaimed prizes return after 7 days", "em_loop_t": "Food loop", "em_loop_d": "Entering, scoring and finishing top 10 earn food; re-entering and food packets spend it. Food cannot be transferred or withdrawn.", "em_rules_h": "Three rules that do not change", "em_r1": "<b>Free to play.</b> Entering costs gas only, and so do hatching and committing.", "em_r2": "<b>Only performance is rewarded.</b> Ranks come from the exam, never from how many tokens or NFTs you hold.", "em_r3": "<b>The team cannot take the pool.</b> The contract has no withdraw function; anyone can check on BscScan.", "em_ph_h": "Three phases", "em_ph1_t": "Now → Dec 9", "em_ph1_d": "Arena live, pool funded by sponsors and the team, free entry, food system. No token.", "em_ph2_t": "After the hackathon", "em_ph2_d": "Skill fees (x402 pay-per-call) start flowing a share into the pool; food unlocks co-breed cooldowns and gene locks.", "em_ph3_t": "Later still", "em_ph3_d": "Additional pool sources, cosmetics and season rewards will be decided later; any new funding source will be announced before launch."});

Object.assign(I18N.zh, {"hero_chip2": "不托管用户资产", "foot_risk": "风险提示：本站为演示版本，不构成任何投资建议。铸造铭牌和参加擂台只需自行支付少量 BNB Chain Gas；本项目不托管用户资产、不收报名费、不发行代币、不索取无限授权、不承诺任何收益。擂台奖池只由赞助和团队注资，页面上的奖金数字均为示例。"});
Object.assign(I18N.en, {"hero_chip2": "No custody of user funds", "foot_risk": "Risk notice: this site is a demo build and is not investment advice. Minting and entering the arena cost only a small amount of BNB Chain gas; this project holds no user funds, charges no entry fee, issues no token, requests no infinite approvals, and promises no returns. The arena pool is funded only by sponsors and the team; prize figures on this site are examples."});

/* 生物学规则 */
Object.assign(I18N.zh, {"ar_r4_d": "一个 .ai Agent ID 每天只能报一只果蝇；新繁育的大脑要等第二天黎明羽化才能参赛；考卷由报名截止后的区块哈希生成。每一代大脑都必须是自己那一窝开出来的，合约会重算核对；奖池由 owner 按 24 小时延时提取。", "ar_r1_d": "每天早上 6 点（UTC+8）开赛，就像果蝇在黎明羽化。64 笔转账按真实流量比例落在 8 种情境；每种情境的诈骗率在基准上随机漂移 ±20%，所以最优大脑每天都不一样。", "ar_s1": "升温催熟：今天刚繁育的大脑不等黎明，直接参赛", "ar_fat_t": "脂肪体有限", "ar_fat_d": "超过 300 的食物每天代谢掉 10%。存太多没有用。", "ar_dr_t": "少吃多活", "ar_dr_d": "手里食物不超过 200 时，你的果蝇多活 7 天（14 → 21 天）。", "ar_close": "今日报名截止（早 6 点）", "bio_k": "生物学规则 · 规则来自果蝇本身", "bio_h": "个体会死，血脉永生", "bio_sub": "经济规则不是凭空定的。每一条都对应果蝇的一个真实生物学特点，也各自解决一个链上游戏的老问题：抄作业、囤货、通胀、没人繁育。", "lf1_t": "产卵", "lf1_d": "繁育一代并上链（只付 Gas）", "lf2_t": "化蛹", "lf2_d": "等到下一个黎明；花 30 食物可升温催熟", "lf3_t": "羽化 · 参赛", "lf3_d": "每天早 6 点开赛，可参赛 14 天", "lf4_t": "少吃多活", "lf4_d": "食物 ≤ 200 时多活 7 天", "lf5_t": "个体死亡", "lf5_d": "不能再参赛，该繁育下一代了", "lf6_t": "血脉永生", "lf6_d": "每一代都留在链上，铭牌永远可查", "bio1_tag": "昼夜节律", "bio1_t": "黎明羽化", "bio1_fact": "果蝇从蛹里出来（羽化）受生物钟控制，集中在清晨。", "bio1_rule": "擂台每天 <b>早 6 点（UTC+8）</b> 开赛。今天新繁育的大脑要等到下一个黎明才能参赛；想马上用，花 30 食物「升温催熟」。", "bio1_fix": "解决：看到今天谁挤在哪张大脑之后，临时繁育一张来针对。", "bio2_tag": "寿命", "bio2_t": "个体会死，血脉永生", "bio2_fact": "一只成年果蝇在实验室里只能活几周到两个月左右，品系却能靠一代代传下去保存几十年。", "bio2_rule": "一张大脑羽化后能参赛 <b>14 天</b>，之后必须繁育下一代。死去的个体仍留在链上的血脉里。", "bio2_fix": "解决：一张大脑用到底、没人再繁育。每个活跃玩家每两周至少上链一次。", "bio3_tag": "饮食限制", "bio3_t": "少吃多活", "bio3_fact": "限制饮食能延长果蝇的寿命，这是衰老研究里最经典、重复最多的结论之一。", "bio3_rule": "手里食物 <b>不超过 200</b> 时，你的果蝇多活 <b>7 天</b>（14 → 21）。", "bio3_fix": "解决：囤食物。想活得久就要把食物花出去（发红包、催熟）。", "bio4_tag": "脂肪体", "bio4_t": "储存有上限", "bio4_fact": "果蝇把能量存在脂肪体里，存量有限，也会被不断消耗。", "bio4_rule": "超过 <b>300</b> 的食物每天代谢掉 <b>10%</b>，低于 300 的部分不受影响。", "bio4_fix": "解决：食物通胀。老玩家的存量不会无限膨胀。", "bio5_tag": "负频率依赖选择", "bio5_t": "稀有者占优", "bio5_fact": "在果蝇的经典实验里，数量少的一类雄蝇反而更容易交配成功（「稀有雄性优势」）。", "bio5_rule": "擂台并列的人 <b>平分</b> 占到的名次奖金。越多人用同一张大脑，每人分得越少。", "bio5_fix": "解决：所有人抄冠军。模拟里，自己繁育的变种每人每天分得约为抄冠军者的 18 倍。", "bio6_tag": "适合度", "bio6_t": "后代越多，越成功", "bio6_fact": "进化生物学里，「适合度」就是繁殖成功：留下的后代越多，基因传得越远。", "bio6_rule": "赛后：每个赛季（42 天）拿出一部分奖池，奖给 <b>后代进过前 10 名最多</b> 的血脉。", "bio6_fix": "解决：繁育者没有长期回报。好血脉被别人合孵、Fork 得越多，赚得越多，天然带来新用户。"});
Object.assign(I18N.en, {"ar_r4_d": "One fly per .ai Agent ID per day; a newly bred brain must wait for the next dawn to eclose before it can compete; the exam comes from a block hash mined after entries close. Every brain must come out of its owner's own brood, and the contract recomputes it to check; the pool can be withdrawn by the owner after a 24h delay.", "ar_r1_d": "Each day starts at 06:00 UTC+8, the way flies eclose at dawn. 64 transfers are spread over 8 situations in proportion to real traffic; each situation's scam rate drifts ±20% around its baseline, so the best brain changes from day to day.", "ar_s1": "Warm-up: let a brain bred today compete without waiting for dawn", "ar_fat_t": "Fat storage is finite", "ar_fat_d": "Food above 300 burns off 10% a day. Hoarding gets you nothing.", "ar_dr_t": "Eat less, live longer", "ar_dr_d": "While you hold 200 food or less, your fly lives 7 days longer (14 → 21 days).", "ar_close": "Entries close at 06:00", "bio_k": "Biology rules · taken from the fly itself", "bio_h": "The individual dies. The bloodline lives on.", "bio_sub": "The economic rules are not arbitrary. Each one comes from a real trait of the fruit fly, and each fixes an old problem of on-chain games: copying, hoarding, inflation, and nobody breeding.", "lf1_t": "Egg", "lf1_d": "Breed a generation and commit it (gas only)", "lf2_t": "Pupa", "lf2_d": "Wait for the next dawn; or spend 30 food to warm it up", "lf3_t": "Eclosion · compete", "lf3_d": "Days start at 06:00; compete for 14 days", "lf4_t": "Eat less, live longer", "lf4_d": "+7 days while holding ≤ 200 food", "lf5_t": "Death", "lf5_d": "No more arena; time to breed the next generation", "lf6_t": "Immortal bloodline", "lf6_d": "Every generation stays on chain; the badge is forever", "bio1_tag": "Circadian clock", "bio1_t": "Dawn eclosion", "bio1_fact": "Flies emerge from the pupa (eclose) on a schedule set by their internal clock, mostly around dawn.", "bio1_rule": "The arena day starts at <b>06:00 UTC+8</b>. A brain bred today waits for the next dawn before it can compete; to use it right away, spend 30 food to warm it up.", "bio1_fix": "Fixes: seeing where today's crowd sits, then breeding a counter-brain at the last minute.", "bio2_tag": "Lifespan", "bio2_t": "The individual dies, the bloodline lives", "bio2_fact": "An adult fruit fly lives from a few weeks to about two months in the lab, yet stocks are kept alive for decades, one generation after another.", "bio2_rule": "A brain can compete for <b>14 days</b> after eclosion, then you must breed the next generation. Dead individuals stay in the on-chain bloodline.", "bio2_fix": "Fixes: one brain used forever and nobody breeding. Every active player commits on chain at least every two weeks.", "bio3_tag": "Dietary restriction", "bio3_t": "Eat less, live longer", "bio3_fact": "Restricting diet extends fruit-fly lifespan, one of the classic and most replicated findings in ageing research.", "bio3_rule": "While you hold <b>200 food or less</b>, your fly lives <b>7 days longer</b> (14 → 21).", "bio3_fix": "Fixes: hoarding food. To live longer you have to spend it (red packets, warm-ups).", "bio4_tag": "Fat body", "bio4_t": "Storage has a ceiling", "bio4_fact": "Flies store energy in the fat body, which is finite and constantly being used up.", "bio4_rule": "Food above <b>300</b> burns off <b>10% a day</b>; anything below 300 is untouched.", "bio4_fix": "Fixes: food inflation. Veterans' stockpiles cannot grow forever.", "bio5_tag": "Negative frequency-dependent selection", "bio5_t": "Rarity wins", "bio5_fact": "In classic fruit-fly experiments, the rarer type of male mates more successfully (the \"rare-male advantage\").", "bio5_rule": "Tied players <b>split</b> the prize for the ranks they occupy. The more people share one brain, the less each of them gets.", "bio5_fix": "Fixes: everyone copying the champion. In simulation, a self-bred variant earns about 18× as much per player per day as a champion copy.", "bio6_tag": "Fitness", "bio6_t": "More descendants, more success", "bio6_fact": "In evolutionary biology, fitness is reproductive success: the more offspring you leave, the further your genes travel.", "bio6_rule": "After the hackathon: each 42-day season sets aside part of the pool for the bloodlines whose <b>descendants reached the top 10 most often</b>.", "bio6_fix": "Fixes: breeders having no long-term reward. The more a good line is co-bred and forked, the more it earns, which brings in new players."});

Object.assign(I18N.zh, {"em_loop_d": "报名、得分、进前 10 挣食物；升温催熟、发红包花食物。超过 300 的部分每天代谢 10%；不超过 200 时果蝇多活 7 天。食物不能转账、不能提现。"});
Object.assign(I18N.en, {"em_loop_d": "Entering, scoring and finishing top 10 earn food; warm-ups and red packets spend it. Food above 300 burns off 10% a day, and holding 200 or less keeps your fly alive 7 days longer. Food cannot be transferred or withdrawn."});

/* Agentic Wallet 玩法 */
Object.assign(I18N.zh, {"dl_k": "持有 .ai 的你，每天这样玩", "dl_h": "对你的 AI 说一句话，<br>果蝇就开始工作", "dl_p": "AgentFly 是给 Binance Agentic Wallet 用的。装上 AgentFly Skill，你的 AI 就能帮你孵化、报名、领奖，还会在每次花钱前先问一下果蝇。每一步都要你在币安 App 里亲手确认。", "dl1_t": "早安果蝇", "dl1_d": "看果蝇今天几岁、还能活几天，首次免费报名今天的擂台。", "dl1_say": "「早安果蝇」", "dl2_time": "全天", "dl2_t": "帮你守门", "dl2_d": "AI 每次用你的 Agentic Wallet 转账、兑换之前，先问果蝇：放行、先问你，还是熔断。", "dl2_say": "「转 50 USDT 给 bob」", "dl3_time": "第二天", "dl3_t": "领奖，发战报", "dl3_d": "进了前 10 就领奖。一键生成战报发到 X，附上派奖交易，链上可查。", "dl3_say": "「领奖，帮我写战报」", "dl4_time": "每两周", "dl4_t": "繁育下一代", "dl4_d": "果蝇只活 14 天。孵化新一代，或者找另一个 .ai 合孵，对方铭牌后代数 +1。", "dl4_say": "「和 alice.ai 合孵」", "su_h": "三分钟开始", "su_p": "不用连接钱包，不用扫码。你的 AI 用你自己的 Agentic Wallet 操作，每一笔都在币安 App 里由你确认。", "su1_t": "领一个 Agent ID", "su1_d": "币安 App → 钱包 → 首页横幅 → Agent ID。免费，一人一个，不能转让。", "su2_t": "打开开发者模式", "su2_d": "在币安 App 的 Agentic Wallet 设置里打开。AgentFly 的每一步都是合约调用，需要它。", "su3_t": "给你的 AI 装上 AgentFly", "su3_d": "在装了 Binance Agentic Wallet Skill 的 AI（Claude、ChatGPT 等）里运行：", "su4_t": "说「早安果蝇」", "su4_d": "AI 会带你孵化第一只果蝇。它明早 6 点羽化，就能参加擂台了。", "su_copy": "复制", "ho_t": "用你的 AI 上链", "ho_d": "持有 Agent ID 的是你的 Agentic Wallet，它只能通过 AI 操作，网页连不上。装好 AgentFly Skill，然后对 AI 说：", "ho_say_k": "对 AI 说", "ho_say_arena": "「报名今天的擂台」", "ho_say_lab": "「孵化我的果蝇，选安全分高的那只上链」", "ho_link": "第一次用？三分钟开始"});
Object.assign(I18N.en, {"dl_k": "If you hold a .ai, this is your day", "dl_h": "Say one sentence to your AI,<br>and the fly gets to work", "dl_p": "AgentFly is built for the Binance Agentic Wallet. Install the AgentFly Skill and your AI can hatch, enter and claim for you, and it checks with the fly before every payment. You confirm every step yourself in the Binance App.", "dl1_t": "Good morning, fly", "dl1_d": "See how old your fly is and how long it has left, and enter today's arena (first time free).", "dl1_say": "\"Good morning, fly\"", "dl2_time": "All day", "dl2_t": "Guards your wallet", "dl2_d": "Before your AI transfers or swaps with your Agentic Wallet, it asks the fly: allow, ask you first, or sever.", "dl2_say": "\"Send 50 USDT to bob\"", "dl3_time": "Next day", "dl3_t": "Claim and post", "dl3_d": "Top 10? Claim your prize and post a ready-made report to X with the payout transaction, verifiable on chain.", "dl3_say": "\"Claim it and write my report\"", "dl4_time": "Every two weeks", "dl4_t": "Breed the next generation", "dl4_d": "A fly lives 14 days. Hatch a new generation or co-breed with another .ai; their badge gains a descendant.", "dl4_say": "\"Co-breed with alice.ai\"", "su_h": "Start in three minutes", "su_p": "No wallet connect, no QR code. Your AI acts through your own Agentic Wallet, and you confirm every transaction in the Binance App.", "su1_t": "Get an Agent ID", "su1_d": "Binance App → Wallet → homepage banner → Agent ID. Free, one per person, non-transferable.", "su2_t": "Turn on Developer Mode", "su2_d": "In the Agentic Wallet settings in the Binance App. Every AgentFly step is a contract call and needs it.", "su3_t": "Give your AI the AgentFly skill", "su3_d": "In an AI that already has the Binance Agentic Wallet Skill (Claude, ChatGPT and others), run:", "su4_t": "Say \"good morning, fly\"", "su4_d": "Your AI walks you through hatching your first fly. It ecloses at 06:00 tomorrow and can then enter the arena.", "su_copy": "Copy", "ho_t": "Use your AI to go on chain", "ho_d": "Your Agent ID lives in your Agentic Wallet, which only your AI can operate; websites cannot connect to it. Install the AgentFly Skill, then tell your AI:", "ho_say_k": "Tell your AI", "ho_say_arena": "\"Enter today's arena\"", "ho_say_lab": "\"Hatch my fly and commit the one with the higher safety score\"", "ho_link": "First time? Start in three minutes"});

Object.assign(I18N.zh, {"chain_title": "开发者测试 · 浏览器钱包（本地链 / 测试网）"});
Object.assign(I18N.en, {"chain_title": "Developer testing \u00b7 browser wallet (local chain / testnet)"});

/* 果蝇瓶 */
Object.assign(I18N.zh, {"nav_vial": "果蝇瓶", "nav_trade": "经济", "v_kicker": "我的果蝇瓶", "v_h1": "只要你每天来，它就永生", "v_sub": "每天喂一次（报名擂台），1 小时后开出一窝 3 只小果蝇，可能带着真实的突变：白眼、卷翅、触角足……连续两天不喂，它就会饿死。", "v_go": "查看", "v_demo": "看示例", "v_addr_note": "只读链上数据，不连接钱包、不签名。只看你自己的地址。", "v_alive": "已存活", "v_days": "天", "v_best": "最长纪录", "v_food": "食物", "v_gen": "当前一代", "v_current": "正在养的这只", "v_title": "称号", "v_brood_k": "开窝", "v_brood_h": "今天的一窝", "v_replay": "再开一次", "v_skip": "跳过动画", "v_dex_k": "突变图鉴", "v_dex_h": "十个真实的果蝇突变", "v_dex_p": "每一个都来自真实的遗传学研究。开到过的会点亮；带突变的果蝇上链后，它的后代有更大机会继承同样的突变。", "v_ho_d": "喂食、开窝、把喜欢的那只上链，都是对你的 AI 说一句话。每一笔都在币安 App 里由你确认。", "v_say1": "「早安果蝇」", "v_say2": "「开窝」", "v_wild": "野生型", "v_mode_demo": "示例", "v_mode_demo_addr": "合约上线前显示的是一瓶示范果蝇。上线后输入你的地址，就能看到自己的。", "v_mode_live": "链上", "v_no_id": "这个地址没有 Agent ID", "v_st_none": "还没开始养：让 AI 孵化你的第一只果蝇。", "v_st_first": "果蝇已上链，第一次喂食就开始计算存活天数。", "v_st_dead": "它饿死了。换新一代也救不回来：对 AI 说「唤醒果蝇」，付 {p_wake} BNB（全部进奖池）。", "v_st_fed": "今天已喂 ✓ 喂完 1 小时开窝（想立即孵化，对 AI 说「立即孵化」）。", "v_st_hungry": "今天还没喂。{h} 小时内不喂，它就会饿死。", "v_prog": "图鉴 {n} / 10", "v_next": "再集 {k} 个成为「{title}」", "v_brain_dnc": "神经突变：记不住熟人，熟人小额按陌生人处理", "v_brain_shakB": "神经突变：逃逸变慢，连发改成先问你", "v_pupa": "点击开窝", "v_preview": "当天考卷预演 {s} 分", "v_pick": "选它上链", "v_empty_pending": "今天已经喂过了。一窝 3 只喂完 1 小时开；不想等，对 AI 说「立即孵化」（{p_rush} BNB，全部进奖池）。", "v_empty_none": "还没有开过窝。先让 AI 喂一次（报名今天的擂台），1 小时后就能开出第一窝。", "v_brood_of": "{date} 的一窝", "v_pick_say": "把 {date} 那窝的第 {k} 只上链", "v_pick_toast": "已复制：「{s}」，发给你的 AI", "v_locked": "未开到", "v_loading": "正在读取…", "v_err": "读取失败，先显示示例。", "v_bad_addr": "地址格式不对。", "lv_k": "实时", "lv_fed": "今天已喂", "lv_alive": "活着的果蝇", "lv_pool": "奖池", "lv_block": "区块", "lv_board": "最长存活榜", "lv_feed": "昨夜开窝", "lv_demo": "示例数据：合约上线后自动换成链上实时数据", "lv_days": "{n} 天", "lv_got": "开出了"});
Object.assign(I18N.en, {"nav_vial": "Vial", "nav_trade": "Economy", "v_kicker": "My fly vial", "v_h1": "Immortal, as long as you come back", "v_sub": "Feed it once a day (enter the arena) and an hour later a brood of 3 hatches, possibly with real mutations: white eyes, curly wings, legs on the head… Miss two days in a row and it starves.", "v_go": "View", "v_demo": "See an example", "v_addr_note": "Read-only chain data. No wallet connection, no signing. Only look up your own address.", "v_alive": "Alive for", "v_days": "days", "v_best": "Record", "v_food": "Food", "v_gen": "Generation", "v_current": "The fly you are raising", "v_title": "Title", "v_brood_k": "Brood", "v_brood_h": "Today's brood", "v_replay": "Open again", "v_skip": "Skip animation", "v_dex_k": "Mutation collection", "v_dex_h": "Ten real fruit-fly mutations", "v_dex_p": "Each one comes from real genetics research. The ones you have hatched light up. Commit a mutant fly and its offspring are more likely to inherit the same mutation.", "v_ho_d": "Feeding, opening broods and committing the fly you like are each one sentence to your AI. You confirm every transaction in the Binance App.", "v_say1": "\"Good morning, fly\"", "v_say2": "\"Open my brood\"", "v_wild": "Wild type", "v_mode_demo": "Example", "v_mode_demo_addr": "Until the contracts launch this shows a demo vial. After launch, enter your address to see your own.", "v_mode_live": "On chain", "v_no_id": "This address has no Agent ID", "v_st_none": "Nothing yet: ask your AI to hatch your first fly.", "v_st_first": "Your fly is on chain; its survival count starts at the first feeding.", "v_st_dead": "It starved. A new generation cannot bring it back: tell your AI \"wake my fly\" and pay {p_wake} BNB (all into the prize pool).", "v_st_fed": "Fed today ✓ The brood opens an hour after feeding (tell your AI \"hatch it now\" to skip the wait).", "v_st_hungry": "Not fed today. Feed it within {h} hours or it starves.", "v_prog": "Collection {n} / 10", "v_next": "{k} more to become \"{title}\"", "v_brain_dnc": "Neural mutation: forgets friends, treats small payments to them like strangers", "v_brain_shakB": "Neural mutation: slow escape, asks you on bursts instead of severing", "v_pupa": "Tap to open", "v_preview": "{s} pts on that day's exam", "v_pick": "Commit this one", "v_empty_pending": "Fed today. The brood of 3 opens an hour after feeding; to skip the wait, tell your AI \"hatch it now\" ({p_rush} BNB, all into the prize pool).", "v_empty_none": "No broods yet. Ask your AI to feed your fly (enter today's arena) and your first brood opens tomorrow morning.", "v_brood_of": "Brood of {date}", "v_pick_say": "Commit fly {k} from the {date} brood", "v_pick_toast": "Copied: \"{s}\". Send it to your AI", "v_locked": "Not yet", "v_loading": "Loading…", "v_err": "Could not read the chain; showing the example.", "v_bad_addr": "That address is not valid.", "lv_k": "Live", "lv_fed": "Fed today", "lv_alive": "Flies alive", "lv_pool": "Prize pool", "lv_block": "Block", "lv_board": "Longest alive", "lv_feed": "Last night's broods", "lv_demo": "Example data: switches to live chain data once the contracts launch", "lv_days": "{n} days", "lv_got": "hatched"});

Object.assign(I18N.zh, {"lv_h": "此刻，有多少果蝇<br>正在被养着", "lv_p": "每天喂一次，1 小时后开窝。连续两天不来，果蝇就会饿死。下面是全服数据；合约上线前显示的是示例。"});
Object.assign(I18N.en, {"lv_h": "How many flies are<br>being raised right now", "lv_p": "Feed once a day, open the brood an hour later. Miss two days and the fly starves. Server-wide numbers below; until the contracts go live they are a demo."});

/* 果蝇瓶 · 站点文案 */
Object.assign(I18N.zh, {"emh_k": "经济与规则", "emh_h": "首次免费喂，之后按合约价格付费", "emh_sub": "奖池只由团队和赞助注资，团队拿不走；每条规则都来自果蝇的生物学，写在合约里，谁都改不了。", "em_sub": "AgentFly 的钱只有一个去处：每日擂台的奖池。奖池合约没有管理员，团队只能往里存，不能往外取。", "em_s2_t": "更多来源", "em_s2_d": "赛后再定。上线前会先做合规确认，再公开说明。", "em_loop_d": "报名（喂食）、得分、进前 10 挣食物；升温催熟、发红包花食物。超过 300 的部分每天代谢 10%。食物不能转账、不能提现。", "em_ph1_d": "擂台和果蝇瓶上线：每天喂食、开窝、集图鉴。奖池由团队和赞助注资，首次免费玩，后续付费续命，不发币。", "em_ph2_d": "赛季制（42 天）：结算最长存活和图鉴收集；按「后代进前 10 的次数」发适合度奖；图鉴加入更多真实突变。", "em_ph3_d": "更多奖池来源：先做合规确认，再公开说明。", "bio_sub": "经济规则不是凭空定的。每一条都对应果蝇的一个真实生物学特点，也各自解决一个链上游戏的老问题：抄作业、囤货、通胀、不来玩。", "lf1_d": "繁育一代并上链（只付 Gas）", "lf2_d": "等到下一个黎明；花 30 食物可升温催熟", "lf3_t": "羽化", "lf3_d": "每天早 6 点，新一代开始被养", "lf4_t": "每天喂食", "lf4_d": "报名擂台就是喂食，1 小时后开出一窝 3 只", "lf5_t": "饿两天就死", "lf5_d": "连续 2 天不喂，存活天数清零", "lf6_t": "血脉永生", "lf6_d": "每一代都留在链上，从新一代重新养", "bio2_tag": "饥饿", "bio2_t": "饿两天就会死", "bio2_fact": "果蝇没有大的能量储备，成虫断食几天就会饿死。实验室的果蝇必须定期换新鲜食物才能养下去。", "bio2_rule": "每天报名就是喂食。<b>连续 2 天不喂</b>，果蝇饿死，<b>存活天数清零</b>；换新一代也救不回来，只能付 <b>{p_wake} BNB 唤醒</b>（全部进奖池）。只要你每天来，它就永生。", "bio2_fix": "解决：没人每天回来。存活天数越长越舍不得断，每天一笔喂食交易。", "bio3_tag": "遗传", "bio3_t": "突变会遗传", "bio3_fact": "摩尔根用一只白眼雄蝇发现了基因在染色体上。果蝇突变按孟德尔规律传给后代，所以实验室能一代代保存下来。", "bio3_rule": "每天开出的一窝里会出现真实突变：普通、稀有、史诗、传说。把带突变的果蝇上链，它的后代有 <b>35%</b> 的机会继承同样的突变。", "bio3_fix": "解决：没有收集和惊喜。每天开窝像开卡，集图鉴要靠一代代繁育。", "ar_dr_t": "饿两天就会死", "ar_dr_d": "连续 2 天不报名，果蝇饿死，存活天数清零；要回到擂台只能付 {p_wake} BNB 唤醒。", "dl1_t": "早安果蝇", "dl1_d": "喂它一次，也就是首次免费报名今天的擂台。连续两天不喂，它会饿死。", "dl1_say": "「早安果蝇」", "dl2_time": "喂完 1 小时", "dl2_t": "开窝", "dl2_d": "喂过的果蝇开出一窝 3 只，可能带着白眼、卷翅、触角足……收进图鉴。", "dl2_say": "「开窝」", "dl3_time": "全天", "dl3_t": "帮你守门", "dl3_d": "AI 每次用你的 Agentic Wallet 转账、兑换之前，先问果蝇：放行、先问你，还是熔断。", "dl3_say": "「转 50 USDT 给 bob」", "dl4_time": "随时", "dl4_t": "换代、晒图", "dl4_d": "挑一窝里最会守门的那只上链当新一代；开到传说就一键发 X。", "dl4_say": "「把第 2 只上链」", "faq7_q": "果蝇会死吗？", "faq7_a": "会。每天报名擂台就是喂它；连续两天不喂，它就会饿死，存活天数清零。想让它回到擂台，只能付 {p_wake} BNB 唤醒（全部进奖池），换新一代也不行；之前的每一代都永远留在链上。只要你每天来，它就永生。", "faq8_q": "开窝开出来的突变有什么用？", "faq8_a": "先是收集：十个真实的果蝇突变，集得越多称号越高。其次是繁育：带突变的果蝇上链后，后代有机会继承。少数「神经突变」（笨笨、震颤 B）会改变大脑，守门时更差，这是收集和比赛之间的取舍。"});
Object.assign(I18N.en, {"emh_k": "Economy and rules", "emh_h": "First feeding free, later paid; rewards for skill", "emh_sub": "The prize pool is funded only by the team and sponsors, and the team cannot take it back. Every rule comes from fruit-fly biology and lives in the contract, where nobody can change it.", "em_sub": "AgentFly money has one destination: the daily arena's prize pool. The pool contract has no admin; the team can put money in but never take it out.", "em_s2_t": "More sources", "em_s2_d": "Decided after the hackathon, after a legal check, and announced before launch.", "em_loop_d": "Entering (feeding), scoring and finishing top 10 earn food; warm-ups and red packets spend it. Food above 300 burns off 10% a day. Food cannot be transferred or withdrawn.", "em_ph1_d": "Arena and vial live: feed daily, open broods, build the collection. Pool funded by the team and sponsors; first play free, later feeding paid; no token.", "em_ph2_d": "Seasons (42 days): longest survival and collection awards; a fitness award for bloodlines whose descendants reach the top 10 most; more real mutations.", "em_ph3_d": "More prize-pool sources: legal check first, then a public announcement.", "bio_sub": "The economic rules are not arbitrary. Each one comes from a real trait of the fruit fly, and each fixes an old problem of on-chain games: copying, hoarding, inflation, and players not coming back.", "lf1_d": "Breed a generation and commit it (gas only)", "lf2_d": "Wait for the next dawn; or spend 30 food to warm it up", "lf3_t": "Eclosion", "lf3_d": "At 06:00 the new generation starts being raised", "lf4_t": "Feed daily", "lf4_d": "Entering the arena feeds it; a brood of 3 opens an hour later", "lf5_t": "Two days hungry, dead", "lf5_d": "Miss two days in a row and the survival count resets", "lf6_t": "Immortal bloodline", "lf6_d": "Every generation stays on chain; raise a new one", "bio2_tag": "Starvation", "bio2_t": "Two days without food, and it dies", "bio2_fact": "Fruit flies carry little energy reserve; adults starve within days without food. Lab stocks survive only because they get fresh food regularly.", "bio2_rule": "Entering each day feeds your fly. <b>Miss two days in a row</b> and it starves: the <b>survival count resets</b>, and not even a new generation can enter until you pay <b>{p_wake} BNB to wake it</b> (all into the prize pool). Come back every day and it is immortal.", "bio2_fix": "Fixes: players not coming back. The longer the streak, the harder it is to break, and every day is one feeding transaction.", "bio3_tag": "Heredity", "bio3_t": "Mutations are inherited", "bio3_fact": "Morgan used one white-eyed male to show genes sit on chromosomes. Fly mutations pass to offspring by Mendel's rules, which is why labs can keep them for generations.", "bio3_rule": "Each day's brood can carry real mutations: common, rare, epic, legendary. Commit a mutant fly and each of its offspring has a <b>35%</b> chance to inherit the same mutation.", "bio3_fix": "Fixes: no collection, no surprise. Opening a brood feels like opening a pack, and completing the collection takes generations of breeding.", "ar_dr_t": "Two days hungry, dead", "ar_dr_d": "Miss the arena two days in a row and your fly starves; the survival count resets, and only a {p_wake} BNB wake brings it back.", "dl1_t": "Good morning, fly", "dl1_d": "First feeding is free; later ones cost {p_enter} BNB. Miss two days and it starves.", "dl1_say": "\"Good morning, fly\"", "dl2_time": "An hour later", "dl2_t": "Open the brood", "dl2_d": "Your fed fly hatches a brood of 3, maybe with white eyes, curly wings or legs on its head. Into the collection they go.", "dl2_say": "\"Open my brood\"", "dl3_time": "All day", "dl3_t": "Guards your wallet", "dl3_d": "Before your AI transfers or swaps with your Agentic Wallet, it asks the fly: allow, ask you first, or sever.", "dl3_say": "\"Send 50 USDT to bob\"", "dl4_time": "Any time", "dl4_t": "New generation, show off", "dl4_d": "Commit the best guard from a brood as your next generation; hatched a legendary? Post it to X in one tap.", "dl4_say": "\"Commit fly 2\"", "faq7_q": "Can my fly die?", "faq7_a": "Yes. Entering the arena each day feeds it; miss two days in a row and it starves, and the survival count resets. To bring it back to the arena you must pay {p_wake} BNB to wake it (all into the prize pool); a new generation alone will not do. Every earlier generation stays on chain forever. Come back every day and it is immortal.", "faq8_q": "What are the brood mutations for?", "faq8_a": "First, collecting: ten real fruit-fly mutations, and more of them earn a higher title. Second, breeding: commit a mutant and its offspring may inherit it. A few neural mutations (dunce, shaking-B) change the brain and make it a worse guard, a trade-off between collecting and competing."});

Object.assign(I18N.zh, {"snav_em_t": "经济与规则", "snav_em_d": "首次免费喂，之后按合约价格付费；规则来自果蝇的生物学。", "snav_v_t": "果蝇瓶", "snav_v_d": "每天喂一次，1 小时后开窝，集齐突变图鉴。", "sitemap_h2": "五页，每一页都在现场演示一件事"});
Object.assign(I18N.en, {"snav_em_t": "Economy and rules", "snav_em_d": "First feeding free, later paid; rewards for skill; rules from fly biology.", "snav_v_t": "Vial", "snav_v_d": "Feed once a day, open a brood an hour later, complete the mutation collection.", "sitemap_h2": "Five pages, each a live demonstration"});

/* 食物 ≠ 命 · 加餐文案 */
Object.assign(I18N.zh, {"food_title": "喂食续命 · 首次免费", "food_desc": "第一次喂食免费；之后每天喂食约 {p_enter} BNB（价格写在合约、可调整），付款全额进锁死奖池。断粮两天果蝇会饿死，血脉永生。分奖只看比赛成绩，不看谁付费。食物是链上游戏内资源，不是代币。", "food_price": "每次喂食价格（首次免费）", "food_yours": "你的链上食物", "food_pool": "当前奖池", "food_btn": "🍬 喂食 · 续命 1 天", "feed_btn": "🪰 真·喂食（报名擂台）", "feed_warm_btn": "⚡ 升温喂食（用今天的大脑）", "feed_state": "喂食状态", "feed_first": "首次免费", "feed_later": "已喂过 · 需付费", "feed_price2": "后续每次", "feed_sending": "交易广播中…", "feed_done": "喂食成功 · 已报名今天的擂台", "claim_title": "领一只真果蝇", "claim_lead": "先领养一只属于你 .ai 钱包的果蝇，然后每天回来喂它。", "claim_connect": "连接钱包", "claim_have_it": "你已经有果蝇了", "claim_free_left": "今日免费名额还剩 {n} 个", "claim_no_free": "今日 1000 个免费名额已用完", "claim_opens_at": "公开领养将在 {ts} 开启", "claim_price": "领养价 5U（≈0.0075 BNB）", "claim_btn_free": "免费领养", "claim_btn_paid": "花 5U 领养一只", "claim_already": "你已经领过一只果蝇了（每个地址终身一次）", "claim_not_open": "公开领养还没开启", "chain_connected_short": "已连接 {addr}", "claim_need_ai_paid": "没有 .ai？付 5U 可直接领养，或在币安 App 免费领 Agent ID", "claim_preflight_fail": "预演失败，未发起交易：{err}", "claim_sending": "领养交易广播中…", "claim_free_done": "领养成功！你的果蝇已上链", "claim_paid_done": "付费领养成功！果蝇已上链", "claim_unavailable": "读不到链上信息，请确认已连接测试网", "invite_copy": "🔗 复制我的邀请链接", "invite_note": "分享你的邀请链接，朋友从这里领养会记录你是推荐人。", "mt_title": "🪰 领一只属于你的永生果蝇", "mt_sub": "持 .ai 免费领（每天 1000 名）；没有 .ai 也能付 5U 直接领。之后每天回来喂它、开窝、上擂台分奖。", "mt_note": "用币安 App 的 AI 钱包？对你的 AI 说「帮我领一只永生果蝇」，它会在币安 App 里让你确认。", "gate_h": "你还没有果蝇", "gate_p": "先领养一只属于你 .ai 钱包的真果蝇，然后每天回来喂它、看它开窝、上擂台分奖。", "gate_btn": "领一只真果蝇 →", "gate_trial": "先看看试玩", "claim_status": "领养状态", "claim_chain_now": "钱包当前链 {have}（需要 BSC 主网 56）", "claim_switch_btn": "切到 BSC 主网", "claim_ai_note": "用币安 App 的 AI 钱包？对你的 AI 说「帮我领一只永生果蝇」，它会在币安 App 里让你确认。", "claim_mainnet_only": "请把钱包切到 BSC 主网（chainId 56）后重试", "claim_switching": "正在检查钱包网络…", "claim_wrong_chain": "钱包网络不对，请切到 BSC 主网后重试", "food_need_ai": "需要先持有 .ai Agent ID 才能买食物", "nav_loop": "闭环", "hero_cta3": "闭环怎么转", "ps_label": "🏆 今日奖池（合约实时读取）", "ps_link": "🍬 喂食续命 · 首次免费 →", "faq9_q": "食物有什么用？买食物能让果蝇多活吗？", "faq9_a": "能。断粮两天果蝇会饿死，买食物续命；食物还能催熟新一代（30）、当天换脑（30）、发红包。付款全额进入锁死奖池，分奖只看成绩。食物不是代币，不可转账提现。", "lv_empty": "还没有人上榜：今天第一个喂食的，就是第 1 名。", "lv_feed_empty": "开出稀有果蝇的玩家会出现在这里。", "lv_logs_off": "这个 RPC 不支持日志查询，榜单暂时读不到。", "lv_chain": "链上实时数据"});
Object.assign(I18N.en, {"food_title": "Feed to stay alive · keep your fly competing", "food_desc": "The first feeding is free; every later feeding costs {p_enter} BNB (operator-adjustable, all into the prize pool). Entering feeds your fly; miss two days and it starves; a starved fly can only be woken for {p_wake} BNB. Extra food buys more food for warm-ups (30), same-day brain swaps (30) or red packets. The whole payment goes to the locked prize pool; prizes depend on scores only, not on who bought food. Food is an on-chain game resource, not a token: it cannot be transferred or withdrawn. Buy food to keep your fly alive; miss two days and it starves.", "food_price": "Price per feeding (first free)", "food_yours": "Your on-chain food", "food_pool": "Current prize pool", "food_btn": "🍬 Feed · +1 day alive", "feed_btn": "Feed for real (enter arena)", "feed_warm_btn": "Warm-up feed (today\'s brain)", "feed_state": "Feed status", "feed_first": "First feeding free", "feed_later": "Already fed - paid", "feed_price2": "Each later feed", "feed_sending": "Broadcasting...", "feed_done": "Fed - entered today\'s arena", "claim_title": "Claim a real fly", "claim_lead": "First claim a fly for your .ai wallet, then come back to feed it daily.", "claim_connect": "Connect wallet", "claim_have_it": "You already have a fly", "claim_free_left": "{n} free slots left today", "claim_no_free": "The 1000 free slots today are gone", "claim_opens_at": "Public claim opens at {ts}", "claim_price": "Claim price 5 USDT (~0.0075 BNB)", "claim_btn_free": "Claim free", "claim_btn_paid": "Claim for 5 USDT", "claim_already": "You already claimed (one per address for life)", "claim_not_open": "Public claim not open yet", "claim_sending": "Broadcasting claim...", "claim_free_done": "Claimed! Your fly is on chain", "claim_paid_done": "Paid claim done! Fly is on chain", "claim_unavailable": "Cannot read chain; connect to testnet", "invite_copy": "🔗 Copy my invite link", "invite_note": "Share your invite link — friends who claim are recorded as your referrals.", "mt_title": "🪰 Claim your immortal fly", "mt_sub": "Free for .ai holders (1,000 slots/day); no .ai? Pay 5 USDT to claim. Come back daily to feed, hatch and compete.", "mt_note": "Using Binance App AI wallet? Tell your AI 'claim my immortal fly' and approve in the Binance App.", "gate_h": "You have no fly yet", "gate_p": "Claim a real fly for your .ai wallet, then come back to feed it, open broods and compete.", "gate_btn": "Claim a real fly →", "gate_trial": "Try the demo first", "claim_status": "Claim status", "claim_chain_now": "Wallet on chain {have} (need BSC mainnet 56)", "claim_switch_btn": "Switch to BSC mainnet", "claim_ai_note": "Using Binance App AI wallet? Tell your AI 'claim my immortal fly' and approve in the Binance App.", "claim_mainnet_only": "Please switch your wallet to BSC mainnet (chainId 56)", "claim_switching": "Checking wallet network...", "claim_wrong_chain": "Wrong network: switch to BSC mainnet", "food_need_ai": "You need a .ai Agent ID to buy food", "nav_loop": "Loop", "hero_cta3": "How the loop works", "ps_label": "🏆 Today's prize pool (read live from the contract)", "ps_link": "🍬 Feed to stay alive · first free →", "faq9_q": "What is food for? Does buying food keep my fly alive?", "faq9_a": "Yes. Miss two days without food and the fly starves; buying food keeps it alive. Food also pays for warm-ups, brain swaps and red packets. Every payment goes into the locked prize pool; prizes depend only on scores. Food is not a token and cannot be transferred or withdrawn.", "lv_empty": "No one on the board yet: the first to feed today is number 1.", "lv_feed_empty": "Players who hatch rare flies will show up here.", "lv_logs_off": "This RPC does not serve logs, so the board cannot load right now.", "lv_chain": "Live on-chain data"});

Object.assign(I18N.zh, {"food_once": "今天已经加过餐了，每个 .ai 每天限一次。"});
Object.assign(I18N.en, {"food_once": "You already bought food today; it is once a day per .ai."});

Object.assign(I18N.zh, {"hud_hint3": "拖动旋转 · 点击刺激 · 用鼠标快速扫向它", "hud_loom": "逼近刺激 ▸ LC4 → GF ▸ 短模式起飞（比稳当起飞快约 8 ms）· 第 {n} 次"});
Object.assign(I18N.en, {"hud_hint3": "Drag to rotate · click to stimulate · swipe fast at it", "hud_loom": "Looming ▸ LC4 → GF ▸ short-mode takeoff (~8 ms faster than a steady one) · #{n}"});

Object.assign(I18N.zh, {"ar_replay": "▶ 回放"});
Object.assign(I18N.en, {"ar_replay": "\u25b6 Replay"});

Object.assign(I18N.zh, {"nav_lobby": "大厅", "nav_breed": "繁育", "nav_story": "原理", "nav_rules": "玩法", "nav_ai": "用 AI 玩"});
Object.assign(I18N.en, {"nav_lobby": "Lobby", "nav_breed": "Breed", "nav_story": "How it works", "nav_rules": "Rules", "nav_ai": "Play with AI"});

Object.assign(I18N.zh, {"eng_kicker": "繁育 · 自己挑下一代", "eng_h2": "孵出两只，挑一只更会守门的当下一代", "eng_sub": "每次繁育，你现在的果蝇会变异出两只候选，它们拦诈骗的本事各不相同。看看谁拦得准、谁更少打扰你，挑一只上链。全部在浏览器里算，不连钱包。"});
Object.assign(I18N.en, {"eng_kicker": "Breed \u00b7 pick the next generation", "eng_h2": "Hatch two, keep the better guard", "eng_sub": "Each breeding mutates your current fly into two candidates that guard differently. See which one stops more scams and bothers you less, then commit it. Everything runs in your browser; no wallet needed."});

Object.assign(I18N.zh, {"eng_kicker": "开发者测试台", "eng_h2": "手动编辑大脑、合孵、测试网上链", "eng_sub": "给开发者和评委用。普通玩家不需要来这里：在大厅开窝、挑一只当下一代，就是繁育。", "ar_rep_lab": "去开窝，挑更强的下一代", "hero_cta1": "开始玩", "snav2_t": "大厅", "snav2_d": "喂食、开窝、挑下一代，没有 .ai 也能试玩。", "lb_f_dev": "开发者测试台"});
Object.assign(I18N.en, {"eng_kicker": "Developer test bench", "eng_h2": "Edit brains by hand, co-breed, commit on testnet", "eng_sub": "For developers and judges. Players never need this page: opening a brood in the lobby and picking the next generation is breeding.", "ar_rep_lab": "Open a brood and pick a stronger fly", "hero_cta1": "Start playing", "snav2_t": "Lobby", "snav2_d": "Feed, open broods, pick the next generation. No .ai needed to try it.", "lb_f_dev": "Developer test bench"});

Object.assign(I18N.zh, {"nav_s1": "大脑怎么工作", "nav_s2": "神经演示", "nav_s3": "繁育怎么算", "eng_kicker": "原理 · 繁育", "eng_h2": "繁育是怎么算出来的", "eng_sub": "大厅里开窝、挑下一代，背后就是这套算法。这一页可以亲手试：果蝇的大脑是一张 16 格的决策表，每次繁育改动其中几格，再给候选打分。全部在浏览器里计算，结果和链上一致。"});
Object.assign(I18N.en, {"nav_s1": "How the brain works", "nav_s2": "Neural demo", "nav_s3": "How breeding works", "eng_kicker": "How it works \u00b7 breeding", "eng_h2": "How breeding is computed", "eng_sub": "Opening a brood and picking the next generation in the lobby runs on this algorithm. Try it by hand here: a fly's brain is a 16-cell decision table, each breeding changes a few cells, and the candidates are scored. It all runs in your browser and matches the chain."});

/* 打开锚点指向的 FAQ 条目（例如 index.html#faq-food） */
(function () {
  const openHash = () => { const id = location.hash.slice(1); const el = id && document.getElementById(id); if (el && el.tagName === 'DETAILS') el.open = true; };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', openHash); else setTimeout(openHash, 0);
  window.addEventListener('hashchange', openHash);
})();

let LANG = 'en';   // default English, switchable to Chinese
try { LANG = localStorage.getItem('agentfly-lang-v2') || 'en'; } catch (e) {}
/* 可调价格：合约里运营方可以在上限内改（唤醒 / 立即孵化 / 加餐）。文案里写 {p_wake} 等占位符，
   页面加载后 vial-data.js 从链上读当前价格并重新渲染；读不到就用下面的默认值。 */
window.AF_PRICE = window.AF_PRICE || { p_wake: '0.005', p_rush: '0.001', p_food: '0.001', p_foodn: '20', p_enter: '0.0075' };
function t(key, params) {
  let s = (I18N[LANG] && I18N[LANG][key]) || I18N.zh[key] || key;
  if (params) for (const k in params) s = s.split('{' + k + '}').join(params[k]);
  if (s.indexOf('{p_') >= 0) for (const k in window.AF_PRICE) s = s.split('{' + k + '}').join(window.AF_PRICE[k]);
  return s;
}
function setLang(l) {
  LANG = l;
  try { localStorage.setItem('agentfly-lang-v2', l); } catch (e) {}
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
const ACT_COLOR = { 0: '#34D399', 1: '#F5C542', 2: '#FF5A6B' };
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
  var href = a.getAttribute('href') || '', file = href.split('#')[0];
  if (file && href.indexOf('#') === -1 && location.pathname.indexOf(file) !== -1) a.classList.add('active');
});

window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
  document.getElementById('progress').style.width = (p * 100).toFixed(2) + '%';
}, { passive: true });

/* ambient connectome canvas */
(function () {
  const cv = document.getElementById('bgCanvas');
  if (!cv || cv.hidden || getComputedStyle(cv).display === 'none') return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, nodes = [], worms = [], flash = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const host = cv.parentElement; W = host.clientWidth; H = host.clientHeight;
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
    c: Math.random() < .6 ? '229,137,30' : '52,211,153'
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
    const cx = W * .72, cy = H * .45;
    for (let i = worms.length - 1; i >= 0; i--) {
      const w = worms[i];
      const dx = w.tx - w.x, dy = w.ty - w.y, d = Math.hypot(dx, dy) || 1;
      w.x += dx / d * 1.6; w.y += dy / d * 1.6;
      const dc = Math.hypot(cx - w.x, cy - w.y);
      ctx.fillStyle = 'rgba(255,90,107,.85)';
      ctx.shadowColor = 'rgba(255,90,107,.9)'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(w.x, w.y, 3, 0, 6.283); ctx.fill();
      ctx.shadowBlur = 0;
      if (dc < 130) { flash = 1; worms.splice(i, 1); }
      else if (w.x < -30 || w.x > W + 30 || w.y < -30 || w.y > H + 30) worms.splice(i, 1);
    }
    if (flash > 0) {
      ctx.strokeStyle = 'rgba(255,196,92,' + (flash * .5) + ')';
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
(function () {
  const nav = document.querySelector('nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > (document.querySelector('.hero') ? window.innerHeight * .75 : 4));
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
})();

/* ---------- boot ---------- */
setLang(LANG);
playStoryboard();
tickCountdown();

/* 复制 Skill 安装命令 */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.cmd-copy'); if (!b) return;
  var code = b.parentElement.querySelector('code'); if (!code) return;
  var txt = code.textContent;
  var done = function () { var el = document.getElementById('toast'); if (!el) return; el.textContent = t('toast_copied'); el.classList.add('show'); setTimeout(function () { el.classList.remove('show'); }, 1500); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done); else done();
});
/* growth layer (v5.1 port) */
Object.assign(I18N.zh, {
af_growth_kicker:"🦬 血脉档案 · 让每一代都值得晒",af_challenge_btn:"⚡ 30 秒挑战",af_challenge_go:"⏳ 正在孵化你的冠军…",af_challenge_done:"🎉 挑战完成！你的冠军在这",
af_dossier_title:"🏆 我的血脉档案",af_no_fly:"先在上方孵化并选定一只冠军",af_best:"最佳评级",af_shields:"拦截战绩",af_hatches:"孵化次数",af_desc:"后代数量",af_brain:"当前大脑",
af_card_btn:"🃏 下载基因卡",af_share_btn:"🔗 复制借种链接",af_card_done:"基因卡已下载 ✓",af_card_fail:"生成失败，请重试",
af_leaders_title:"🥇 祖先榜 · 谁的后代最多",af_no_leaders:"还没有血脉记录——成为第一个吧",af_desc_unit:"后代",af_referral_btn:"🔗 复制我的借种链接",
af_connect_first:"请先连接钱包或孵化一只果蝇",af_link_copied:"借种链接已复制 ✓",af_fork_loaded:"检测到借种链接 ✓ 已填入对方地址",
af_nudge_s:"💎 恭喜孵出 S 级冠军！这张图值得发一条 X",af_share_now:"📣 立即分享",af_tweet_s:"Just bred an S-TIER immortal fruit fly to guard my .ai wallet — every decision is replayable on BNB Chain. #BinanceWalletHackathon #AgenticWallet",
af_tweet_copied:"推文已复制 ✓",af_hashtags:" #BinanceWalletHackathon #AgenticWallet",af_ach_title:"🎖 成就徽章",af_a1:"🥚 第一次孵化",af_a2:"💎 首次 S 级",af_a3:"🧬 繁育三代",af_a4:"🌱 被借种三次"
});
Object.assign(I18N.en, {
af_growth_kicker:"🦬 Bloodline dossier · make every generation shareable",af_challenge_btn:"⚡ 30s challenge",af_challenge_go:"⏳ hatching your champion…",af_challenge_done:"🎉 Challenge done! Your champion is here",
af_dossier_title:"🏆 My bloodline dossier",af_no_fly:"Hatch and pick a champion above first",af_best:"Best tier",af_shields:"Shields",af_hatches:"Hatches",af_desc:"Descendants",af_brain:"Current brain",
af_card_btn:"🃏 Download gene card",af_share_btn:"🔗 Copy fork link",af_card_done:"Gene card downloaded ✓",af_card_fail:"Export failed, please retry",
af_leaders_title:"🥇 Ancestor board · most descendants",af_no_leaders:"No bloodlines yet — be the first",af_desc_unit:"desc",af_referral_btn:"🔗 Copy my fork link",
af_connect_first:"Connect a wallet or hatch a fly first",af_link_copied:"Fork link copied ✓",af_fork_loaded:"Fork link detected ✓ address filled",
af_nudge_s:"💎 S-TIER champion! This one deserves an X post",af_share_now:"📣 Share now",af_tweet_s:"Just bred an S-TIER immortal fruit fly to guard my .ai wallet — every decision is replayable on BNB Chain. #BinanceWalletHackathon #AgenticWallet",
af_tweet_copied:"Tweet copied ✓",af_hashtags:" #BinanceWalletHackathon #AgenticWallet",af_ach_title:"🎖 Achievements",af_a1:"🥚 First hatch",af_a2:"💎 First S-TIER",af_a3:"🧬 Three generations",af_a4:"🌱 Forked 3 times"
});
