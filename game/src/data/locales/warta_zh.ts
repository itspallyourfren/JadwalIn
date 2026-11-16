// src/data/locales/warta_zh.ts — 开发者更新公告 (简体中文)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ZH: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "公告",
    "mastheadBadge": "开发者官方更新日志",
    "mastheadLine": "Jadwal-In! 透明更新 · 第 2.5 版 · 全面平衡调整、8 个新校园事件与卡牌冷却徽章",
    "title": "版本更新公告",
    "activeVersionPill": "V2.5 已上线",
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
      "label": "V2.5 更新",
      "sub": "平衡与 8 新事件",
      "footerTip": "进度倍率仍完全不设上限！留意顶栏新增的卡牌冷却倒计时徽章，并体验 8 个全新校园事件。"
    },
    {
      "id": "cards",
      "pageLabel": "第 02 页",
      "label": "17 张卡牌调整",
      "sub": "数值与机制说明",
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
    "badge": "最新版本 · V2.5",
    "subtitle": "全面平衡重构、8 个新校园事件与卡牌冷却徽章",
    "headline": "V2.5 重大平衡更新：17 张卡牌调优、10 种实验室反应均等化及 8 个新事件！",
    "summary": "V2.5 在保留连击倍率无上限爽感的前提下完成全盘平衡：调整 17 张技巧卡、顶栏上线卡牌冷却倒计时徽章、通过 10,000 局模拟把 Pia 的 10 种化学反应调至同等 A 级强度、细化成绩区间并新增超百理解度加分，还加入 8 个机制丰富的全新校园事件！",
    "pillarHeader": "V2.5 核心更新支柱",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "卡牌",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "17 张卡牌平衡与无上限倍率",
        "desc": "Rule of 85、Ivy Lee、生物黄金时间、塞因菲尔德、费曼等全面调优，倍率叠加继续保持零上限。"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "顶栏",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "卡牌冷却倒计时徽章",
        "desc": "每张进入章节冷却、跨日锁定、延迟返手或永久耗尽的卡牌都会独立显示剩余天数，解锁即自动消失。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "角色",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "角色加强与 10 种化学反应均衡",
        "desc": "Celyn 获双项加强、Sheva 心流延至 3 回合、Raden 社交休息权重翻倍，Pia 10 种反应经万局模拟均等达标。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "事件",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "8 个新校园事件与状态调优",
        "desc": "包含截止期延长 4 阶段、理解度达标加分小测、50/50 导师适应，以及心流、宁静午后、任务僵局与休息池优化。"
      }
    ],
    "changesHeader": "V2.5 详细更新与平衡明细：",
    "filterAllLabel": "全部",
    "changes": [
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
