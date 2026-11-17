// src/data/locales/warta_zh.ts — 开发者更新公告 (简体中文)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ZH: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "公告",
    "mastheadBadge": "开发者官方更新日志",
    "mastheadLine": "Jadwal-In! 透明更新 · 第 2.6 版 · 新角色 Karsa、七宗罪面具与终幕演出",
    "title": "版本更新公告",
    "activeVersionPill": "V2.6 已上线",
    "prevPageTitle": "上一页",
    "nextPageTitle": "下一页",
    "closeTitle": "关闭公告",
    "footerBadge": "开发日志",
    "closeButton": "关闭公告"
  },
  "tabs": [
    {
      "id": "latest",
      "pageLabel": "第 01 页",
      "label": "V2.6 更新",
      "sub": "Karsa 与七宗罪面具",
      "footerTip": "体验 Karsa 的七宗罪面具机制，将 FP 计数推至 20 即可开启零惩罚「终幕演出」！"
    },
    {
      "id": "cards",
      "pageLabel": "第 02 页",
      "label": "卡牌图鉴 V2.6",
      "sub": "7 张新面具 + 23 调优",
      "footerTip": "使用筛选器或搜索框查看每张卡牌的改前对比、改后数值及调整原因。"
    },
    {
      "id": "app",
      "pageLabel": "第 03 页",
      "label": "Jadwal-In 应用",
      "sub": "app.jadwalin.xyz",
      "footerTip": "欢迎访问 app.jadwalin.xyz 使用免费无广告的真实校园日程与任务助手。"
    }
  ],
  "latest": {
    "badge": "最新版本 · V2.6",
    "subtitle": "全新可游玩角色 Karsa（戏剧艺术）、七宗罪面具与脱离计时的终幕演出",
    "headline": "V2.6 重磅上线：戏剧系 Karsa 登场，7 副定制面具牌框与终幕演出开幕！",
    "summary": "第 2.6 版迎来人文学院戏剧艺术系新角色 Karsa！在每回合与本我、超我、自我博弈的同时佩戴七宗罪面具彻底改写战局规则，并在 FP 达标时步入零惩罚的「终幕演出」引爆舞台！",
    "pillarHeader": "V2.6 核心更新支柱",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "新角色",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "全新专家角色 Karsa（七宗罪）",
        "desc": "戏剧艺术专业 6 门课程（23 学分）、20 项专属任务，以及 7 副改写游戏规则的七宗罪面具。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "终幕演出",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "精神动力机制与终幕演出",
        "desc": "FP 计数（超我 + 本我 - 自我）达到 20 即开启 7 次脱离计时的零惩罚行动，并将终幕能量注入所有必做任务。"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "卡框与适配",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "七面具专属牌框与移动端舞台 HUD",
        "desc": "局内保留学习牌原画并叠加专属面具牌框，搭配右侧剧本面板与 6 手牌自适应手机交互布局。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "V2.5 延续",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "完整保留 V2.5 平衡与 8 个新事件",
        "desc": "17 张牌调优、无上限倍率、8 个新校园事件、10 种均衡实验室反应与顶栏冷却徽章悉数保留。"
      }
    ],
    "changesHeader": "V2.6 详细更新与 V2.5 归档记录：",
    "filterAllLabel": "全部",
    "changes": [
      {
        "title": "全新可游玩角色：Karsa（戏剧艺术学士 · 七宗罪）",
        "categoryKey": "FEATURE",
        "categoryLabel": "新角色",
        "desc": "手牌有 21% 基础几率（满足触发条件时升至 35%）附带七宗罪面具印记（打出佩戴面具并 +1 本我），无面具牌 +1 超我，休息或上课 +1 自我。面具持续生效直至被新面具替换。"
      },
      {
        "title": "脱离常规计时的「终幕演出」与舞台能量爆发",
        "categoryKey": "FEATURE",
        "categoryLabel": "核心机制",
        "desc": "FP 计数达到 49（或最迟第 15 天结束前）开启不消耗天数的 4 幕终幕演出！任选 1 副零负面面具出牌，将所有进度与理解度蓄入终幕能量条，谢幕后随机引爆至全部必做任务！"
      },
      {
        "title": "七宗罪定制牌框、剧本 HUD 与移动端全面优化",
        "categoryKey": "UX",
        "categoryLabel": "界面与卡牌",
        "desc": "局内面具牌在保留技巧原画的同时更换为 1:1 定制面具牌框，图鉴内展示完整动物面具插画；右侧剧本面板、7 面具指南弹窗与 5 张贪婪手牌均已适配移动端触控体验。"
      },
      {
        "title": "全新可游玩角色：Senja（影视制作 · Memoire）",
        "categoryKey": "FEATURE",
        "categoryLabel": "新角色",
        "desc": "使用胶片相机拍摄定格当前状态（5 卷胶卷、3 相册槽），在危机状态（连满 10 压力 2 回合、愉悦 0 连续 2 回合，或压力 10 且愉悦 0）时点亮「怀旧」按钮回溯至过去（开启 4 回合反刍期），免疫一切高压惩罚，配备韧性（每回合 +1% 进度/+0.5% 理解，上限 +80%）、冰山（每消耗+2固定）与 5 张专属消极思绪牌。"
      },
      {
        "title": "全新可游玩角色：Seruni（音乐系 · Magical Melody）",
        "categoryKey": "FEATURE",
        "categoryLabel": "新角色",
        "desc": "体验 Seruni 专属萨拉斯瓦蒂永久天赋（每音符+1层/爆发+3层=每轮10层，效果随压力变化）、零空音 7 音阶乐谱（约60%出牌带音符）、首次新音符+1体力+1愉悦、第7音当场按7→1连续爆发（大幅强化音符效果）、完美音阶、Si即兴表及两阶段独奏任务（100与250理解度）。"
      },
      {
        "title": "顶栏卡牌冷却倒计时徽章",
        "categoryKey": "UX",
        "categoryLabel": "界面",
        "desc": "单卡单徽章展示剩余天数（永久耗尽显示 X），与状态栏清晰分离，解禁后立刻消失。"
      },
      {
        "title": "17 张技巧卡平衡与无上限叠加",
        "categoryKey": "FEATURE",
        "categoryLabel": "卡牌",
        "desc": "保留进度倍率自由叠加，全面优化 Rule of 85、Ivy Lee、Prime Time、All-Nighter、Ulysses、SQ3R 等数值。"
      },
      {
        "title": "Spaced Echo 延迟返手修复",
        "categoryKey": "FIX",
        "categoryLabel": "修复",
        "desc": "即使跳过清晨阶段，延迟返手卡牌仍会在满 2 天后准确回到手牌。"
      },
      {
        "title": "角色平衡与 Celyn/Sheva/Raden 加强",
        "categoryKey": "FEATURE",
        "categoryLabel": "角色",
        "desc": "Celyn 高进度卡额外 +10% 理解且完稿论文 +0.05 绩点；Sheva 心流 3 回合；Raden 聚会休息出现率 x2；Fabian、Nirmala、Divan 微调。"
      },
      {
        "title": "Pia 10 种化学反应万局模拟均等化",
        "categoryKey": "FEATURE",
        "categoryLabel": "实验室",
        "desc": "十种反应均控制在均值 ±10% 内：Le Chatelier 支持回落恢复，Hydroxide 仅限早晨 2 张，Fractional 保留夜晚锁定并强化收益。"
      },
      {
        "title": "成绩分段细化与超百理解度加分",
        "categoryKey": "UX",
        "categoryLabel": "成绩",
        "desc": "将 26-90 区间细分为 6 个平滑档位，理解度超出 100 的部分每 10 点额外奖励 +50 结算分。"
      },
      {
        "title": "状态条件与心理负荷规则更新",
        "categoryKey": "FEATURE",
        "categoryLabel": "状态",
        "desc": "心流改为愉悦>=7且压力<=4（+5 进度）；宁静午后改 -3 压力/+4 夜进度且冷却 1 天；心理负荷 > 6 每点降 10% 进度（上限 -40%，Nindya 免疫）。"
      },
      {
        "title": "休息池事件概率与数值优化",
        "categoryKey": "UX",
        "categoryLabel": "休息",
        "desc": "小睡午间 +3 体力，深眠夜间 +1 愉悦，刷手机获 40% 概率 +1 愉悦（中），食困降至 -10% 进度（中）。"
      },
      {
        "title": "新增 8 个互动校园事件",
        "categoryKey": "FEATURE",
        "categoryLabel": "新事件",
        "desc": "新增奖学金（每日-1压力）、整顿小组（+1理解/次）、随堂小测（>=50%额外奖励）、延长截稿（+4阶段）及 50/50 更换导师等事件。"
      },
      {
        "title": "3 个旧校园事件 B 选项修复",
        "categoryKey": "FIX",
        "categoryLabel": "事件",
        "desc": "修正图书馆排队、胃痛急诊与实习抉择中 B 选项的失衡数值。"
      }
    ]
  },
  "cards": {
    "filterPrefix": "筛选:",
    "filterLabels": {
      "ALL": "全部",
      "NEW": "新增",
      "BUFF": "加强",
      "ADJUST": "调整",
      "REWORK": "重做"
    },
    "typeBadges": {
      "NEW": "新卡牌",
      "BUFF": "加强",
      "ADJUST": "调整",
      "REWORK": "重做"
    },
    "searchPlaceholder": "搜索卡牌名称（如 Rule of 85、Ivy Lee）...",
    "emptyTemplate": "未找到包含“{query}”的卡牌调整记录。",
    "paramPrefix": "改动项:",
    "notes": [
      {
        "name": "Mask of Wrath",
        "type": "NEW",
        "param": "Karsa 专属面具（触发：压力 = 10）",
        "after": "增益：任务进度 2x（+100%） · 代价：压力增加 2x 且出牌体力 +2（终幕中失效）",
        "reason": "在高压极限状态下带来双倍进度的破局冲刺能力。"
      },
      {
        "name": "Mask of Pride",
        "type": "NEW",
        "param": "Karsa 专属面具（触发：提交任务后）",
        "after": "增益：桌面恰 1 项任务 -> +20 进度、+20 理解、15% 抽屉溅射 · 代价：禁换牌、休息负面、多任务 +3 压力",
        "reason": "奖赏高度自律的单目标聚焦，并惩罚分散精力的多任务操作。"
      },
      {
        "name": "Mask of Greed",
        "type": "NEW",
        "param": "Karsa 专属面具（触发：愉悦 >= 8）",
        "after": "增益：5 张手牌且理解度收益 2x · 代价：禁止休息与换牌，体力锁定在 4",
        "reason": "以放弃休息灵活性为代价，换取庞大的牌库选择面与概念深化速度。"
      },
      {
        "name": "Mask of Sloth",
        "type": "NEW",
        "param": "Karsa 专属面具（触发：体力 <= 3）",
        "after": "增益：出牌体力 0 消耗且休息体力/愉悦恢复 2x · 代价：任务进度收益削减 -60%",
        "reason": "在体力枯竭时充当零消耗喘息阀，帮助状态回稳。"
      },
      {
        "name": "Mask of Gluttony",
        "type": "NEW",
        "param": "Karsa 专属面具（触发：换牌重抽后）",
        "after": "增益：出 1 张牌最多同步触发 3 张牌（另 2 张安全归牌库） · 代价：套用手牌最高消耗/压力与最低愉悦",
        "reason": "一回合打出三倍牌效连击，同时承担手牌中最苛刻的组合成本。"
      },
      {
        "name": "Mask of Envy",
        "type": "NEW",
        "param": "Karsa 专属面具（触发：存在 0% 任务）",
        "after": "增益：0-25% 进度 2x，26-50% +50% · 代价：51-75% 降至 0.5x，>75% 归 0 停滞",
        "reason": "在新任务起步期强势追赶，考验玩家在临近收尾前及时切换面具。"
      },
      {
        "name": "Mask of Lust",
        "type": "NEW",
        "param": "Karsa 专属面具（触发：全部任务在桌面）",
        "after": "增益：每 1 点愉悦提供 +25% 进度与理解度（+1愉悦/次） · 代价：出牌后剩余体力直接归零",
        "reason": "将高涨的情绪势能化为震撼全场的单发爆发，并耗尽当下全部体力。"
      },
      {
        "name": "Memorabilia",
        "type": "REWORK",
        "param": "Senja 专属消极思绪卡（普通与反刍）",
        "after": "普通(20%)：愉悦-3且锁手牌2回合 · 反刍(100%)：永久记忆标签（全卡均享 3×；若压力>消耗则转为诅咒 3× 并打出消耗）",
        "reason": "让负面记忆呈现诅咒般的爆发力：即便高压触发消耗，依然会先释放完整的 3 倍效果。"
      },
      {
        "name": "Claustrophobia",
        "type": "NEW",
        "param": "Senja 专属消极思绪卡（普通与反刍）",
        "after": "普通(20%)：下回合仅抽1张安全技巧卡 · 反刍(100%)：幽闭空间令手中所有学习卡与逻辑谬误卡直接消耗",
        "reason": "还原压力与环境挤压下的隧道视野与呼吸收窄感，同时公平消耗手中的逻辑谬误卡。"
      },
      {
        "name": "Learned Helplessness",
        "type": "NEW",
        "param": "Senja 专属消极思绪卡（普通与反刍）",
        "after": "普通(20%)：精力锁定3点（2回合） · 反刍(100%)：精力升至10并强制指定1牌（反抗则下回合归0）",
        "reason": "考验玩家在无力感压迫下选择顺从或是咬牙承受反噬反抗。"
      },
      {
        "name": "Avoidant",
        "type": "ADJUST",
        "param": "Senja 专属消极思绪卡（普通与反刍）",
        "after": "普通(20%)：下回合抽0张技巧卡 · 反刍(100%)：桌面任务退回抽屉、压力+2，且至多2项常规任务倒退-20进度（不波及毕业设计）",
        "reason": "加大日常任务回避退步惩罚（-20 进度），同时彻底保护毕业设计进度免受波及。"
      },
      {
        "name": "Titled",
        "type": "NEW",
        "param": "Senja 专属消极思绪卡（普通与反刍）",
        "after": "普通(20%)：禁用卡面特效2回合 · 反刍(100%)：永久刻下 5 种负面称号之一",
        "reason": "将内化的过往贬低标签具象化为随反刍沉淀的永久印记。"
      },
      {
        "name": "Ivy Lee Method",
        "type": "REWORK",
        "param": "费用、清晨减耗与目标",
        "before": "0体力 · +2愉悦 · -2压力 · 次日减半耗能 · 全体+10进度",
        "after": "-2体力 · +1愉悦 · -1压力 · 次日-1体力 · 指定任务+6进度",
        "reason": "防止零费用无限循环，同时将清晨增益集中到优先任务。"
      },
      {
        "name": "Biological Prime Time",
        "type": "REWORK",
        "param": "次数限制与四时段校准",
        "before": "0体力无限次使用",
        "after": "每章限1次 · 极低概率 · 四时段按比例校准",
        "reason": "保留零耗能全能特色，同时避免每轮免费白嫖。"
      },
      {
        "name": "All-Nighter Cramming",
        "type": "ADJUST",
        "param": "常规作业与论文收益",
        "before": "普通 +100 进度 · 论文(<85%) +40",
        "after": "普通 +70 进度 · 论文(<85%) +30（每学期限1次）",
        "reason": "保留救急翻盘定位，避免单卡直接秒杀大作业。"
      },
      {
        "name": "Ulysses Pact",
        "type": "ADJUST",
        "param": "夜间进度倍率",
        "before": "夜间全进度 x2.5",
        "after": "夜间全进度 x2.0（维持无上限叠加）",
        "reason": "保留无上限叠乘乐趣，同时微调夜间基础倍率。"
      },
      {
        "name": "Rule of 85",
        "type": "ADJUST",
        "param": "卡牌更名与数值",
        "before": "原名 The 85% Rule · +25 进度 · +3 压力",
        "after": "更名 Rule of 85 · +22 进度 · +4 压力 · 每章1次",
        "reason": "与 85% 提前交稿规则区分命名并平衡爆发效率。"
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "稀有度与进度",
        "before": "中等稀有 · +18 基础进度",
        "after": "低稀有 · +15 基础进度（+8 理解度不变）",
        "reason": "平衡夜间双修效率与出现频率。"
      },
      {
        "name": "Study Group",
        "type": "ADJUST",
        "param": "收益与摸鱼概率",
        "before": "+7 理解 · +12 进度 · 20%/35% 闲聊",
        "after": "+6 理解 · +10 进度 · 25%/40% 闲聊",
        "reason": "平衡双线加成的收益，使单人学习卡更有竞争力。"
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "ADJUST",
        "param": "体力与压力代价",
        "before": "-4 体力 · 0 压力 · 理解度 x2",
        "after": "-5 体力 · +1 压力 · 理解度 x2",
        "reason": "为理解度翻倍效果匹配更合理的资源消耗。"
      },
      {
        "name": "Seinfeld Strategy",
        "type": "BUFF",
        "param": "耗能、愉悦与连击奖励",
        "before": "-3 体力 · -2 愉悦 · +2 压力",
        "after": "-2 体力 · 0 愉悦 · +1 压力 · 连续2次+2进度",
        "reason": "取消愉悦惩罚，让每日坚持连击体验更流畅。"
      },
      {
        "name": "Metode Feynman",
        "type": "BUFF",
        "param": "降低耗能与冷静奖励",
        "before": "-6 体力",
        "after": "-5 体力 · 压力<=3 时立即 +2 理解度",
        "reason": "降低打出难度并奖励低压专注状态。"
      },
      {
        "name": "Zeigarnik Effect",
        "type": "BUFF",
        "param": "破冰进度与减压",
        "before": "+10 进度 · +4 压力",
        "after": "+12 进度 · +3 压力",
        "reason": "提升课程理解度较低时的开局推进效率。"
      },
      {
        "name": "Task Chunking",
        "type": "BUFF",
        "param": "心情消耗减半",
        "before": "拆分任务扣 -2 愉悦",
        "after": "拆分任务扣 -1 愉悦",
        "reason": "减轻拆解大任务时的心情负担。"
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "1-3 格理解度提升",
        "before": "+8/+13/+18 理解度",
        "after": "+11/+16/+21 理解度",
        "reason": "提高间隔记忆卡箱各阶段的长期回报。"
      },
      {
        "name": "Blurting",
        "type": "BUFF",
        "param": "降低压力代价",
        "before": "+4 压力",
        "after": "+3 压力",
        "reason": "减轻快速回忆对整体压力条的负担。"
      },
      {
        "name": "Premortem",
        "type": "BUFF",
        "param": "减少愉悦消耗",
        "before": "-4 愉悦",
        "after": "-3 愉悦",
        "reason": "让高风险控压策略更容易融入卡组。"
      },
      {
        "name": "Side Hustle",
        "type": "REWORK",
        "param": "随机池与章节限制",
        "before": "纯正面收益 + 极低概率直接保底 A-",
        "after": "新增轻微 -1 愉悦结果 · 移除直接保底 A- · 每章限1次",
        "reason": "消除极端保底方差，与其他专属卡保持每章1次节奏。"
      },
      {
        "name": "Spaced Echo",
        "type": "ADJUST",
        "param": "延迟返手稳定性修复",
        "before": "跳过清晨时偶发无法按期返手",
        "after": "满 2 天必稳步返手并在顶栏冷却徽章准确倒数",
        "reason": "修复延迟返手错漏并同步显示于卡牌冷却徽章。"
      },
      {
        "name": "The 10-Minute Rule、Eat That Frog!、Interleaving、Leitner、Prime Time、Adapt、Revival 与 The Devil Himself",
        "type": "ADJUST",
        "param": "牌面描述精简（单句规范）",
        "before": "基础文本中部分牌面保留了双句描述",
        "after": "统一精简为不含公式的单一简明短句",
        "reason": "提升牌面瞬间可读性，机制细节统一保留在右侧详情面板。"
      }
    ]
  },
  "app": {
    "leftBadge": "现实效率工具",
    "leftTag": "免费 · 无广告 · 本地存储",
    "leftHeadline": "用 Jadwal-In 配套应用，把抗拖延策略带入现实校园生活！",
    "leftSummary": "除了这款模拟游戏，我们还提供零广告、数据纯本地保存的网页端配套工具，帮你管理真实的课程表与作业截止日期。",
    "features": [
      {
        "title": "01 · 课程表与死线日历",
        "badge": "清晰有序",
        "desc": "在一个简洁的每日视图中集中记录上课时间、教室与作业截止日期。"
      },
      {
        "title": "02 · 防焦虑大任务拆解",
        "badge": "告别卡壳",
        "desc": "像游戏里的 Task Chunking 一样，把论文或大项目拆分成可执行的小步骤。"
      },
      {
        "title": "03 · 轻量隐私与玩家共创",
        "badge": "本地优先",
        "desc": "在手机或电脑浏览器中流畅运行，无追踪无广告，并根据玩家反馈持续改进。"
      }
    ],
    "rightBadge": "官方配套应用",
    "rightHeadline": "Jadwal-In 网页应用",
    "rightSubheadline": "大学生时间管理配套助手",
    "rightQuote": "“用同样的科学学习法，提前规划真实课程并稳步推进繁重作业。”",
    "rightTipLabel": "透明承诺与访问方式",
    "rightTipText": "100% 免费 · 无广告 · 打开浏览器即可直接使用，无需繁琐安装。",
    "rightCta": "打开 JADWAL-IN 应用",
    "rightUrlLabel": "app.jadwalin.xyz"
  }
};
