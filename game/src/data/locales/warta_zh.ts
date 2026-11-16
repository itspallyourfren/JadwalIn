// src/data/locales/warta_zh.ts — 开发者更新日志（简体中文）
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_ZH: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "更新日志",
    "mastheadBadge": "官方开发者更新公告",
    "mastheadLine": "Jadwal-In! 透明更新日志 · V2.4 版本 · 任务系统 V2、可选任务与收官阶段",
    "title": "开发者更新日志",
    "activeVersionPill": "V2.4 当前版本",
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
      "label": "V2.4 更新",
      "sub": "任务 V2 与收官",
      "footerTip": "完成全部必修作业后，可选择提前结业（每剩余回合+850分）或继续进入学期收官阶段。"
    },
    {
      "id": "cards",
      "pageLabel": "第 02 页",
      "label": "卡牌调整与新卡",
      "sub": "2 张新卡与 2 张重做",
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
    "badge": "最新版本 · V2.4",
    "subtitle": "任务与课程系统 V2、可选任务与收官阶段",
    "headline": "V2.4 任务系统大更新：主修/旁听同步、三大可选路线与收官阶段！",
    "summary": "V2.4 将任务刷新与各角色实际课表深度绑定：无课表课程自动按均分定级，必修任务遵循分阶段窗口与保底机制，新增组织、科研、竞赛三大通用可选任务，提前清完必修还可选择直接结算（+850分/回合）或携 2 张生活品质新卡进入收官阶段！",
    "pillarHeader": "V2.4 核心更新支柱",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "任务 V2",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "主修/旁听课程与保底刷新",
        "desc": "必修任务仅出现在有课课程中，关键节点支持突破软上限保底触发。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "可选任务",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "3 条通用可选校园支线",
        "desc": "参与学生组织（+2 愉悦/-2 压力）、学术科研（向活跃必修溢出 +20 理解与 +15 进度）或分级竞赛（+0.03~+0.15 绩点）。"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "收官阶段",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "提前结业 (+850/回合) 或继续游玩",
        "desc": "清完必修作业可立即结算（每剩余回合 +850 分与 +2 随机理解度），或以半价体力继续冲刺理解上限。"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "界面与日志",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "返乡休假、独处时光与可折叠课程抽屉",
        "desc": "继续游玩将获得 2 张专属生活品质卡，课程列表支持折叠收起，所有选项决策也会完整记录在行动日志与历史档案中。"
      }
    ],
    "changesHeader": "V2.4 详细更新与平衡列表：",
    "filterAllLabel": "全部",
    "changes": [
      {
        "title": "MBTI 学习心理剖析、打法镜像与微共鸣",
        "categoryKey": "FEATURE",
        "categoryLabel": "MBTI",
        "desc": "角色简报新增 MBTI 精力来源与拖延陷阱解析，期末报告新增你的实际打法 MBTI 契合度对比，并在休息与交作业时触发 E/I 与 J/P 微增益。"
      },
      {
        "title": "实课同步与旁听课程自动定级",
        "categoryKey": "FEATURE",
        "categoryLabel": "任务 V2",
        "desc": "无课表课程不再刷新必修作业，期末成绩自动取各实课平均等级。"
      },
      {
        "title": "分窗口必修任务触发与保底机制",
        "categoryKey": "FEATURE",
        "categoryLabel": "任务 V2",
        "desc": "初期、中期与毕设任务按指定回合窗口推进，软上限 4 项、第 14 天起停止随机新增并保留关键节点保底。"
      },
      {
        "title": "组织与科研通用可选任务",
        "categoryKey": "FEATURE",
        "categoryLabel": "可选任务",
        "desc": "学生组织直接恢复 +2 愉悦与 -2 压力；科研将 +20 理解与 +15 进度注入当前活跃必修任务（若无必修任务则向最低课程补充 +10 理解）。"
      },
      {
        "title": "5 级递进竞赛与绩点加成",
        "categoryKey": "FEATURE",
        "categoryLabel": "可选任务",
        "desc": "从校级 (+0.03) 晋级至国际级 (+0.15 GPA)；若逾期失败或放弃将附加持续 8 回合的 +1 压力负荷。"
      },
      {
        "title": "终局路线选择：提前结课 (+850 分/回合)",
        "categoryKey": "UX",
        "categoryLabel": "收官阶段",
        "desc": "完成全部必修任务即可提前结算，按剩余回合数发放 850 积分/回合与 +2 随机理解度/回合。"
      },
      {
        "title": "收官自由学习目标与减耗规则",
        "categoryKey": "UX",
        "categoryLabel": "收官阶段",
        "desc": "继续游玩将生成无期限“继续研习”目标（120 封顶），卡牌体力消耗减半、理解获取 x0.7 且免疫负面休息。"
      },
      {
        "title": "2 张收官专属生活品质新卡",
        "categoryKey": "FEATURE",
        "categoryLabel": "新卡牌",
        "desc": "加入 Homecoming Break（无缺勤惩罚跳过 2 天并大幅恢复）与 Me Time（+4 体力/+4 愉悦/-4 压力/+1 换牌），现已实装全新卡面插画。"
      },
      {
        "title": "可折叠课程抽屉、固定 3 槽位桌面与决策日志",
        "categoryKey": "FIX",
        "categoryLabel": "界面与日志",
        "desc": "课程面板改为可折叠抽屉并显示期中预估成绩，桌面固定 3 个任务槽位，且所有可选、竞赛及收官路线选择均写入历史日志。"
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
        "name": "Homecoming Break",
        "type": "NEW",
        "param": "健康与恢复 · 自由 · 大师（收官阶段）",
        "after": "+8⚡ · +5 愉悦 · -6 压力 · 跳过 2 整天",
        "reason": "在收官阶段选择继续游玩时解锁的专属生活品质卡：回家休整跳过 2 个完整昼夜周期且不计缺勤，大幅恢复状态并清除临时负面，使用后单次消耗。"
      },
      {
        "name": "Me Time",
        "type": "NEW",
        "param": "自我调节与心理 · 自由 · 大师（收官阶段）",
        "after": "+4⚡ · +4 愉悦 · -4 压力 · +1 换牌次数",
        "reason": "在收官阶段选择继续游玩时解锁的专属生活品质卡：不跳过时间直接舒缓减压、移除 1 项临时负面并增加 +1 次换牌，使用后单次消耗。"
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
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "目标、属性与获取方式",
        "before": "进度+39（快乐-6、压力+6）· 第16天保底",
        "after": "普通+100 / 论文(<85%)+40（快乐-8、压力+7）· 通用抓牌（一次性消耗）",
        "reason": "改为通用抓牌池中的一次性紧急消耗卡，可秒清普通任务或将毕业论文推进至85%压线提交线。"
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
