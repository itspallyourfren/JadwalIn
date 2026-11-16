// src/data/locales/warta_zh.ts — 开发者更新日志（简体中文）
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ZH: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "更新日志",
    "mastheadBadge": "官方开发者更新公告",
    "mastheadLine": "Jadwal-In! 透明更新日志 · V2.3 版本 · 6种语言全面本地化与优化",
    "title": "开发者更新日志",
    "activeVersionPill": "V2.3 当前版本",
    "prevPageTitle": "上一页",
    "nextPageTitle": "下一页",
    "closeTitle": "关闭更新日志",
    "footerBadge": "开发说明",
    "closeButton": "关闭日志"
  },
  "tabs": [
    {
      "id": "latest",
      "pageLabel": "第 01 页",
      "label": "V2.3 更新",
      "sub": "6 语言与本地化",
      "footerTip": "可随时在主菜单或暂停菜单的“设置”中切换全部 6 种游戏语言。"
    },
    {
      "id": "cards",
      "pageLabel": "第 02 页",
      "label": "卡牌调整与新卡",
      "sub": "25 新卡与 32 调整",
      "footerTip": "可使用“新卡”“加强”“调整”“重做”筛选或搜索，查看每张卡牌的改动原因。"
    },
    {
      "id": "app",
      "pageLabel": "第 03 页",
      "label": "配套应用",
      "sub": "app.jadwalin.xyz",
      "footerTip": "访问 app.jadwalin.xyz 使用真实课业日程管理应用 — 免费且无广告。"
    }
  ],
  "latest": {
    "badge": "最新版本 · V2.3",
    "subtitle": "6 种语言本地化与系统优化",
    "headline": "V2.3 多语言更新：6 种语言全覆盖、卡牌、日志与教学修复！",
    "summary": "V2.3 版本现已实现 6 种语言（印尼语、英语、街头英语、简体中文、日语、墨西哥西班牙语）的全面本地化，涵盖实体卡牌与科学原理、158 项成就、行动日志、休息效果、浮动提示，并修复了交互式教学的提交卡顿问题。",
    "pillarHeader": "V2.3 核心更新支柱",
    "highlights": [
      {
        "categoryKey": "L10N",
        "badgeLabel": "6 种语言",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "6 种语言全面本地化",
        "desc": "界面、剧情对话、158 项成就与更新日志均按各国校园语境地道呈现。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "卡牌与科学",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "实体卡牌与认知科学解析",
        "desc": "保留规范英文卡名与单句卡面描述，并完整翻译图鉴中的科学研究背景。"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "日志与提示",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "行动日志、休息效果与浮标",
        "desc": "休息特殊效果、谬误惩罚提示与行动记录均已完整适配当前语言。"
      },
      {
        "categoryKey": "FIX",
        "badgeLabel": "问题修复",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "交互教学与主界面精简",
        "desc": "修复番茄钟后无法推进提交步骤的 BUG，并将语言切换统一收归“设置”菜单。"
      }
    ],
    "changesHeader": "V2.3 详细更新与修复清单：",
    "filterAllLabel": "全部",
    "changes": [
      {
        "title": "6 种游戏语言正式上线",
        "categoryKey": "L10N",
        "categoryLabel": "6 种语言",
        "desc": "支持印尼语、正式英语、街头英语、简体中文、日语与墨西哥西班牙语，随时切换不损坏存档。"
      },
      {
        "title": "科学原理全语言图鉴",
        "categoryKey": "FEATURE",
        "categoryLabel": "卡牌与科学",
        "desc": "图鉴内所有学习方法的认知科学定义与现实应用已全面完成多语言翻译。"
      },
      {
        "title": "规范卡名与去冗余标签",
        "categoryKey": "FEATURE",
        "categoryLabel": "卡牌与科学",
        "desc": "清理了学习技巧与逻辑谬误卡牌上多余的内部代号和括号翻译。"
      },
      {
        "title": "休息效果与日志完整翻译",
        "categoryKey": "UX",
        "categoryLabel": "日志与提示",
        "desc": "休息结算弹窗中的 19+ 项特殊效果与行动日志现已全部按当前语言显示。"
      },
      {
        "title": "谬误惩罚浮动提示多语言化",
        "categoryKey": "UX",
        "categoryLabel": "日志与提示",
        "desc": "稻草人谬误、幸存者偏差等 5 类负面浮动提示均已适配所有语言。"
      },
      {
        "title": "主界面布局精简",
        "categoryKey": "UX",
        "categoryLabel": "日志与提示",
        "desc": "移除主界面左上角多余的语言按钮，统一通过“设置”切换语言。"
      },
      {
        "title": "修复教学提交步骤卡顿",
        "categoryKey": "FIX",
        "categoryLabel": "问题修复",
        "desc": "恢复番茄钟出牌后的任务提交按钮目标 ID，并移除重复的任务提示横幅。"
      },
      {
        "title": "全新 3 页精简更新日志",
        "categoryKey": "FIX",
        "categoryLabel": "问题修复",
        "desc": "更新日志精简为 3 页：最新更新、卡牌调整与新卡、以及 Jadwal-In 配套应用。"
      }
    ]
  },
  "cards": {
    "filterPrefix": "筛选：",
    "filterLabels": {
      "ALL": "全部",
      "NEW": "新卡",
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
    "searchPlaceholder": "搜索卡牌名称（如 Pomodoro）...",
    "emptyTemplate": "未找到包含“{query}”的卡牌调整记录。",
    "paramPrefix": "改动项：",
    "notes": [
      {
        "name": "Sleep Consolidation",
        "type": "NEW",
        "param": "健康与恢复 · 夜晚 · 大师",
        "after": "+3⚡ · +1 愉悦 · -3 压力",
        "reason": "将明日全天的心理负担锁定为 1，清除睡眠债，并在次日清晨根据今日学习次数返还理解度（每章限 1 次）。"
      },
      {
        "name": "Power Nap (NSDR)",
        "type": "NEW",
        "param": "健康与恢复 · 中午 · 稀有",
        "after": "+4⚡ · -2 压力 · +2 理解度",
        "reason": "短暂的午间小睡，恢复清醒头脑并提升下一次学习行动的理解度获取。"
      },
      {
        "name": "Exercise Snack",
        "type": "NEW",
        "param": "健康与恢复 · 任意 · 普通",
        "after": "-1⚡ · +2 愉悦 · -3 压力 · +1 理解度",
        "reason": "学习间隙的短时拉伸，下一阶段手牌 +1 并提高下一次行动的任务进度。"
      },
      {
        "name": "Nature Break",
        "type": "NEW",
        "param": "健康与恢复 · 任意 · 普通",
        "after": "+1⚡ · +3 愉悦 · -3 压力",
        "reason": "去校园绿地呼吸新鲜空气，下一阶段获得 1 次免费换牌（刚学习完使用还有额外加成）。"
      },
      {
        "name": "Incubation Walk",
        "type": "NEW",
        "param": "健康与恢复 · 傍晚 · 史诗",
        "after": "-2⚡ · +2 愉悦 · -2 压力 · +6 理解 / +25 进度",
        "reason": "傍晚散步让潜意识梳理中大型任务，休息后触发灵感突破的概率大幅提升。"
      },
      {
        "name": "Peer Teaching",
        "type": "NEW",
        "param": "同伴互助 · 任意 · 史诗",
        "after": "-5⚡ · +2 愉悦 · +2 压力 · +12 理解 · +5 进度",
        "reason": "给同学讲解知识；若刚学习过同一门课，理解度收益提升至 1.5 倍。"
      },
      {
        "name": "Study Group",
        "type": "NEW",
        "param": "同伴互助 · 任意 · 史诗",
        "after": "-4⚡ · +3 愉悦 · -1 压力 · +7 理解 · +12 进度",
        "reason": "小组自习在推进当前任务的同时，还会顺带推进桌面上另 1 个任务（小心闲聊分心！）。"
      },
      {
        "name": "Office Hours",
        "type": "NEW",
        "param": "同伴互助 · 中午 · 稀有",
        "after": "-3⚡ · +1 愉悦 · -2 压力 · +5 理解 · +6 进度",
        "reason": "中午前往教师办公室答疑；下一阶段必得 1 张认知/元认知卡，并可与 Deliberate Practice 联动。"
      },
      {
        "name": "If-Then Plan",
        "type": "NEW",
        "param": "执行与专注 · 早晨 · 史诗",
        "after": "-2⚡ · -1 压力 · +4 进度（兑现 +12）",
        "reason": "在早晨立下 1 项执行约定；在 2 天内兑现即可触发大幅自动任务推进。"
      },
      {
        "name": "Environment Design",
        "type": "NEW",
        "param": "执行与专注 · 任意 · 史诗",
        "after": "-2⚡ · +1 愉悦 · -1 压力（3 阶段）",
        "reason": "整理书桌并收起手机；接下来 3 个阶段内所有学习卡获得额外进度且减少压力。"
      },
      {
        "name": "Freewriting Sprint",
        "type": "NEW",
        "param": "执行与专注 · 任意 · 普通",
        "after": "-4⚡ · +1 愉悦 · -2 压力 · +14 进度",
        "reason": "不加修饰地快速写出初稿以打破空白页僵局；若任务进度仍为 0%，进度提升至 1.5 倍。"
      },
      {
        "name": "Self-Compassion Break",
        "type": "NEW",
        "param": "自我调节 · 任意 · 史诗",
        "after": "+1⚡ · +2 愉悦 · -5 压力",
        "reason": "在快被压垮时接纳自己；大幅降低压力并清除 1 项负面精神状态。"
      },
      {
        "name": "Error Log",
        "type": "NEW",
        "param": "元认知与反思 · 任意 · 稀有",
        "after": "-3⚡ · -1 愉悦 · +4 理解度 · +3 进度",
        "reason": "深入复盘错因；下一阶段收窄为单卡高专注模式，并获得 1.5 倍理解度加成。"
      },
      {
        "name": "Practice Test",
        "type": "NEW",
        "param": "元认知与反思 · 任意 · 史诗",
        "after": "-5⚡ · -2 愉悦 · +2 压力 · 自选难度",
        "reason": "进行简单、中等或困难模拟测验；课程理解度越高，通过率越高。"
      },
      {
        "name": "Judgment of Learning",
        "type": "NEW",
        "param": "元认知与反思 · 任意 · 史诗",
        "after": "-3⚡ · +1 压力 · 预估掌握度",
        "reason": "通过预判自己对课程的掌握程度来检验元认知校准，猜中可收获理解度与免费换牌。"
      },
      {
        "name": "Elaborative Interrogation",
        "type": "NEW",
        "param": "认知学习法 · 任意 · 稀有",
        "after": "-4⚡ · -2 愉悦 · +2 压力 · +7 至 +14 理解度",
        "reason": "通过 3 个批判性追问挖掘概念背后的“为什么”，实现深度理解。"
      },
      {
        "name": "Cornell Notes",
        "type": "NEW",
        "param": "认知学习法 · 任意 · 稀有",
        "after": "-4⚡ · -1 愉悦 · +1 压力 · +7 理解 · +8 进度",
        "reason": "结构化线索与总结笔记；下一阶段将弃牌堆中的 1 张学习卡拉回手牌。"
      },
      {
        "name": "Spaced Echo",
        "type": "NEW",
        "param": "认知学习法 · 任意 · 史诗",
        "after": "-3⚡ · -1 愉悦 · +1 压力 · +9 理解（每次回归 +3）",
        "reason": "间隔重复回响卡，每天清晨自动回到手牌且理解度递增，最多成长 3 次。"
      },
      {
        "name": "Desirable Difficulty",
        "type": "NEW",
        "param": "认知学习法 · 任意 · 史诗",
        "after": "-6⚡ · -3 愉悦 · +3 压力 · 适度区间 +18 理解",
        "reason": "在理解度处于 20%–70% 的挑战甜点区迎难而上，换取大幅理解度跃升。"
      },
      {
        "name": "Deliberate Practice",
        "type": "NEW",
        "param": "认知学习法 · 任意 · 大师",
        "after": "-8⚡ · -4 愉悦 · +4 压力 · +22 理解 · +10 进度",
        "reason": "高强度刻意练习（需理解度 ≥ 60%）；与 Office Hours 配合可激活永久“精进心流”。"
      },
      {
        "name": "Ad Hominem",
        "type": "NEW",
        "param": "思维谬误（手牌被动） · 被动 · 精神负担",
        "after": "手牌被动：学习卡压力 +2",
        "reason": "把老师的性格当成拖延的借口，使本阶段每次学习都更加焦虑。"
      },
      {
        "name": "Straw Man",
        "type": "NEW",
        "param": "思维谬误（手牌被动） · 被动 · 精神负担",
        "after": "手牌被动：理解度获取归 0",
        "reason": "把作业贬低为毫无意义的应付差事，导致敷衍赶工、学不到任何知识。"
      },
      {
        "name": "Survivorship Bias",
        "type": "NEW",
        "param": "思维谬误（手牌被动） · 被动 · 精神负担",
        "after": "手牌被动：任务进度减半 (-50%)",
        "reason": "盲目模仿极少数靠运气过关的拖延者，使你的任务推进速度暴跌一半。"
      },
      {
        "name": "Appeal to Authority",
        "type": "NEW",
        "param": "思维谬误（手牌被动） · 被动 · 精神负担",
        "after": "手牌被动：卡牌精力消耗 +2⚡",
        "reason": "不核对教学大纲就轻信学长传言，白白浪费双倍精力。"
      },
      {
        "name": "False Dilemma",
        "type": "NEW",
        "param": "思维谬误（手牌被动） · 被动 · 精神负担",
        "after": "手牌被动：学习时愉悦值骤降 -2",
        "reason": "陷入“要么今天完美做完，要么彻底失败”的极端思维，每次想学都心情低落。"
      },
      {
        "name": "Pomodoro Technique",
        "type": "BUFF",
        "param": "课程理解度加成",
        "before": "+14%",
        "after": "+15%",
        "reason": "向上取整，确保高学分课程也能稳定获得至少 +1 点有效收益。"
      },
      {
        "name": "Temptation Bundling",
        "type": "ADJUST",
        "param": "卡牌稀有度",
        "before": "中等（稀有）",
        "after": "高（普通）",
        "reason": "让玩家在学期初更容易拿到，帮助稳定心情与愉悦值。"
      },
      {
        "name": "The Zeigarnik Effect",
        "type": "BUFF",
        "param": "理解度爆发与稀有度",
        "before": "+16 点（稀有）",
        "after": "+20 点（普通）",
        "reason": "防止理解度低于 30 点时在学期初卡壳，同时提高出现频率。"
      },
      {
        "name": "Seinfeld Strategy",
        "type": "ADJUST",
        "param": "连击公式与必抽机制",
        "before": "第1次+8、第2次+18、第3次+24（史诗）",
        "after": "8 + (n × 2) 连击点数（稀有）",
        "reason": "简化计算公式，且连击激活期间 100% 保证上手。"
      },
      {
        "name": "The 85% Rule",
        "type": "REWORK",
        "param": "属性与完成机制",
        "before": "进度+14（精力-4）· 普通任务≥85%时立即完成",
        "after": "进度+25（精力-5）· 任务≥85%或毕业论文时降至+1 · 每章1次（不消耗移除）",
        "reason": "从收尾卡调整为85%前的核心推进卡，鼓励及时提交而非过度打磨细节。"
      },
      {
        "name": "Ulysses Pact",
        "type": "BUFF",
        "param": "夜间进度倍率",
        "before": "2.0x (+100%)（稀有）",
        "after": "2.5x (+150%)（史诗）",
        "reason": "更好地补偿 6⚡、4 压力的高额代价以及仅限夜间使用的限制。"
      },
      {
        "name": "The 10-Minute Rule",
        "type": "BUFF",
        "param": "触发条件与数值收益",
        "before": "愉悦 > 5 (+15% / +10%)（史诗）",
        "after": "愉悦 > 3 (+30 进度 / +25 理解)（稀有）",
        "reason": "放宽触发门槛并改为固定数值，让爆发感更直观。"
      },
      {
        "name": "Eat That Frog!",
        "type": "ADJUST",
        "param": "卡牌稀有度",
        "before": "中等（稀有）",
        "after": "低（史诗）",
        "reason": "定位为晨间清理大型任务的核心终结技，调至史诗级。"
      },
      {
        "name": "Pareto Principle (80/20)",
        "type": "BUFF",
        "param": "核心内容上限",
        "before": "最高 +12 点",
        "after": "最高 +25 点",
        "reason": "深耕核心课程材料时给予更丰厚的回报。"
      },
      {
        "name": "The 1-3-5 Rule",
        "type": "BUFF",
        "param": "波及任务与休息联动",
        "before": "1 个任务 +3，休息 2x",
        "after": "2 个任务 +7，休息精力 2x",
        "reason": "强化早晨规划对桌面上多个活跃任务的同步推进能力。"
      },
      {
        "name": "Time Blocking",
        "type": "ADJUST",
        "param": "进度与休息惩罚",
        "before": "进度 +35%，休息 -50%（大师）",
        "after": "进度 +25%，休息 -25%（稀有）",
        "reason": "减轻休息恢复惩罚，避免玩家陷入无法恢复的疲劳死循环。"
      },
      {
        "name": "WOOP Framework",
        "type": "ADJUST",
        "param": "压力封顶持续时间",
        "before": "3 个阶段",
        "after": "2 个阶段",
        "reason": "平衡压力护盾时长，保留挑战阶段的紧张感。"
      },
      {
        "name": "Premortem Analysis",
        "type": "BUFF",
        "param": "压力 9 时的学习倍率",
        "before": "1.5x (+50%)",
        "after": "1.75x (+75%)",
        "reason": "让玩家在崩溃边缘的高风险博弈获得更可观的回报。"
      },
      {
        "name": "Feynman Technique",
        "type": "BUFF",
        "param": "理解度加成",
        "before": "+20%（3 阶段）",
        "after": "+25%（3 阶段）",
        "reason": "稳定提升后续所有学习行动的理解度收益。"
      },
      {
        "name": "Active Recall & Flashcard",
        "type": "BUFF",
        "param": "自主测验理解度",
        "before": "+12%（普通）",
        "after": "+17%（稀有）",
        "reason": "主动回忆自测现在能带来更扎实的理解度飞跃。"
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "卡牌稀有度",
        "before": "低（史诗）",
        "after": "中等（稀有）",
        "reason": "下调至稀有，让偏重阅读的构筑更容易稳定抓到。"
      },
      {
        "name": "The Blurting Method",
        "type": "BUFF",
        "param": "每点理解度转化的进度",
        "before": "每 1 理解度 +2 进度",
        "after": "每 1 理解度 +4 进度",
        "reason": "吸收课程知识时，对桌面所有活跃任务的推进效率翻倍。"
      },
      {
        "name": "Interleaving Method",
        "type": "BUFF",
        "param": "切换课程加成",
        "before": "+50% 理解度 & +4 进度",
        "after": "+15 理解度 & +10 进度（每次切换 +5）",
        "reason": "跨学科穿插学习现在会随着切换次数稳步叠加收益。"
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "分层记忆盒成长",
        "before": "盒1: +8, 盒2: +12, 盒3: +16",
        "after": "盒1: +10, 盒2: +15, 盒3: +20",
        "reason": "长期记忆盒的每一层级都获得更高的点数回报。"
      },
      {
        "name": "Mind Mapping",
        "type": "ADJUST",
        "param": "卡牌稀有度",
        "before": "中等（稀有）",
        "after": "高（普通）",
        "reason": "方便新手玩家在第 1 章就能轻松构筑知识导图。"
      },
      {
        "name": "Dual Coding",
        "type": "BUFF",
        "param": "跨课程复制理解度",
        "before": "复制 +6 理解度",
        "after": "复制 +10 理解度",
        "reason": "图文结合可向另 1 门随机课程传递更多理解度。"
      },
      {
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "目标、属性与获取方式",
        "before": "进度+39（快乐-6、压力+6）· 第16天保底",
        "after": "普通+100 / 论文(<85%)+40（快乐-8、压力+7）· 通用抓牌（一次性消耗）",
        "reason": "改为通用抓牌池中的一次性紧急消耗卡，可秒清普通任务或将毕业论文推进至85%压线提交线。"
      },
      {
        "name": "Eisenhower Matrix",
        "type": "BUFF",
        "param": "被动任务进度加成",
        "before": "固定 +4（3 阶段）",
        "after": "固定 +8（3 阶段）",
        "reason": "未来 3 个阶段的任务被动加成直接翻倍。"
      },
      {
        "name": "Structured Procrastination",
        "type": "BUFF",
        "param": "副任务进度波及",
        "before": "桌面 2 个任务 +12%（稀有）",
        "after": "随机 2 个任务固定 +15（含抽屉，史诗）",
        "reason": "现在无需先钉到桌面，也能直接推进抽屉里的待办任务。"
      },
      {
        "name": "Action Method Sprint",
        "type": "BUFF",
        "param": "精力门槛与冲刺爆发",
        "before": "精力 > 7（加成 +8）",
        "after": "精力 ≥ 8（加成 +10，总计 +21）",
        "reason": "奖励保持高精力的回合，打出更强的即时任务冲刺。"
      },
      {
        "name": "Ivy Lee Method",
        "type": "BUFF",
        "param": "夜间任务推进",
        "before": "+6 进度（稀有）",
        "after": "+10 进度（史诗）",
        "reason": "晚间 6 项优先级规划能为次日清晨打下更扎实的进度基础。"
      },
      {
        "name": "Flow State Sprint",
        "type": "BUFF",
        "param": "压力条件、进度与锁定",
        "before": "压力 < 6, +6 进度, 锁压力 1 阶段",
        "after": "压力 < 4, +10 进度, 锁压力 2 阶段",
        "reason": "深度心流状态现可连续 2 个阶段免疫压力增长。"
      },
      {
        "name": "Kanban Focus",
        "type": "BUFF",
        "param": "桌面活跃任务倍率",
        "before": "每项活跃任务 4x",
        "after": "每项活跃任务 6x（1项+6、2项+12、3项+18）",
        "reason": "鼓励玩家同时在桌面上统筹推进多项任务。"
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "BUFF",
        "param": "精力消耗与课后连携",
        "before": "消耗 4⚡，2x 理解度（稀有）",
        "after": "消耗 0⚡（免费），2x 理解度，+2⚡，-3 压力，+2 愉悦（史诗）",
        "reason": "打造为下课或高强度学习后极其爽快的零消耗连携卡。"
      },
      {
        "name": "Biological Prime Time",
        "type": "BUFF",
        "param": "昼夜节律数值",
        "before": "基础小幅数值（+2 愉悦，+6 进度）（稀有）",
        "after": "早 +5愉/+15理、午 +15进/+20理、傍 +6⚡/-4压、夜 -10压/-5愉/+6⚡（史诗）",
        "reason": "更贴合大学生全天真实生理节律的强力时段反馈。"
      },
      {
        "name": "Parkinson's Law",
        "type": "BUFF",
        "param": "死线窗口与冲刺加成",
        "before": "剩余 ≤ 1 天（加成 +10）（稀有）",
        "after": "剩余 ≤ 2 天（加成 +12，总计 +26）（史诗）",
        "reason": "将冲刺触发窗口放宽至 8 个阶段，方便临近截止日收尾。"
      },
      {
        "name": "Habit Stacking",
        "type": "BUFF",
        "param": "每次使用叠加进度",
        "before": "每次叠加 +4（稀有）",
        "after": "每次叠加 +6（第2次+6、第3次+12、第4次+18）（史诗）",
        "reason": "持续保持习惯链时可获得更可观的复利进度。"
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
