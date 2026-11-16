// src/data/locales/warta_ja.ts — 開発者アップデートノート（日本語）
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_JA: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "更新情報",
    "mastheadBadge": "公式開発者パッチノート",
    "mastheadLine": "Jadwal-In! 透明な更新履歴 · V2.4版 · 課題システムV2・任意課題・学期終盤フェーズ",
    "title": "開発者アップデートノート",
    "activeVersionPill": "バージョン 2.4 有効",
    "prevPageTitle": "前のページ",
    "nextPageTitle": "次のページ",
    "closeTitle": "更新ノートを閉じる",
    "footerBadge": "開発メモ",
    "closeButton": "ノートを閉じる"
  },
  "tabs": [
    {
      "id": "latest",
      "pageLabel": "P. 01",
      "label": "更新 V2.4",
      "sub": "課題V2＆終盤",
      "footerTip": "必須課題をすべて完了すると、早期修了(+850点/フェーズ)か学期終盤への継続を選択できます。"
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "調整＆新カード",
      "sub": "新2枚 & 2リワーク",
      "footerTip": "「新規」「強化」「調整」「リワーク」フィルターや検索で各カードの調整理由を確認できます。"
    },
    {
      "id": "app",
      "pageLabel": "P. 03",
      "label": "連携アプリ",
      "sub": "app.jadwalin.xyz",
      "footerTip": "リアルな課題・時間割管理には app.jadwalin.xyz をご利用ください（完全無料・広告なし）。"
    }
  ],
  "latest": {
    "badge": "最新リリース · V2.4",
    "subtitle": "課題・科目システムV2、任意課題＆学期終盤フェーズ",
    "headline": "大型アップデートV2.4：受講科目連動・3つの任意課題＆学期終盤フェーズ！",
    "summary": "V2.4では各キャラの実時間割と課題を同期：授業のないパッシブ科目は平均評価になり、必須課題は進行ウィンドウ＆救済保証で出現。さらにサークル・研究・コンテストの任意課題3ルートと、早期修了（+850点/フェーズ）または生活の質新カード2枚付きの終盤継続モードを実装！",
    "pillarHeader": "V2.4 アップデート柱",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "課題V2",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "実時間割同期＆救済保証ビート",
        "desc": "必須課題はアクティブ科目のみに出現し、重要課題は上限3件時でも保証枠で必ず出現します。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "任意課題",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "3つのユニバーサル任意課題ルート",
        "desc": "サークル（気分+2/ストレス-2）、研究（必須課題へ理解+20＆進捗+15分配）、段階制コンテスト（GPA +0.03〜+0.15）に挑戦可能。"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "学期終盤",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "早期修了 (+850点/フェーズ) or 継続",
        "desc": "必須課題全完了後、即修了ボーナス（残りフェーズ×850点＋理解度+2）か体力半減の終盤モードを選べます。"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "UI＆履歴",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "Homecoming Break、Me Time＆折りたたみ科目",
        "desc": "継続選択時に生活カード2枚が追加され、科目一覧は折りたたみ可能に。すべての選択も行動ログと履歴に記録されます。"
      }
    ],
    "changesHeader": "V2.4 詳細変更＆調整リスト：",
    "filterAllLabel": "すべて",
    "changes": [
      {
        "title": "MBTI学習心理ガイド、傾向ミラー＆マイクロ効果",
        "categoryKey": "FEATURE",
        "categoryLabel": "MBTI",
        "desc": "オリエンテーションでMBTI別の集中法と先延ばし傾向を解説し、期末レポートであなたの実プレイMBTIを比較表示、さらに休憩(E/I)と課題提出(J/P)で軽微なボーナスが発動します。"
      },
      {
        "title": "アクティブ科目同期＆パッシブ平均評価",
        "categoryKey": "FEATURE",
        "categoryLabel": "課題V2",
        "desc": "授業のないパッシブ科目は必須課題ゼロとなり、最終評価はアクティブ科目の平均評価から自動算出されます。"
      },
      {
        "title": "ウィンドウ方式の必須課題出現",
        "categoryKey": "FEATURE",
        "categoryLabel": "課題V2",
        "desc": "序盤・中盤・卒制課題が決まったウィンドウ範囲で出現し、ソフト上限4件・14日目以降のランダム出現停止・保証ビートで進行が安定します。"
      },
      {
        "title": "サークル＆研究の任意課題",
        "categoryKey": "FEATURE",
        "categoryLabel": "任意課題",
        "desc": "サークルは即座に気分+2＆ストレス-2を付与。研究は進行中の必須課題へ理解度+20＆進捗+15を配分します（必須課題が0件の時は最低科目へ理解度+10）。"
      },
      {
        "title": "GPA上昇5段階コンテスト",
        "categoryKey": "FEATURE",
        "categoryLabel": "任意課題",
        "desc": "学内(+0.03)から世界大会(+0.15 GPA)まで挑戦でき、失敗・放棄時は8フェーズ間ストレス+1負荷が発生します。"
      },
      {
        "title": "終盤ルート選択：早期修了（+850点/フェーズ）",
        "categoryKey": "UX",
        "categoryLabel": "学期終盤",
        "desc": "必須課題をすべて提出すると、残りフェーズ数×850点とランダム理解度+2を獲得して学期を即完了できます。"
      },
      {
        "title": "終盤フェーズ専用「継続学習」＆特別ルール",
        "categoryKey": "UX",
        "categoryLabel": "学期終盤",
        "desc": "継続すると締切なしの科目学習目標(上限120)が生成され、体力消費半減・理解度x0.7・マイナス休憩無効となります。"
      },
      {
        "title": "終盤専用 Life Quality カード2枚追加",
        "categoryKey": "FEATURE",
        "categoryLabel": "新カード",
        "desc": "Homecoming Break（欠席ペナルティなしで2日スキップ＆大幅回復）と Me Time（体力+4/気分+4/ストレス-4/引き直し+1）を新規イラスト付きで実装。"
      },
      {
        "title": "折りたたみ科目ドロワー、固定3枠の机＆選択ログ",
        "categoryKey": "FIX",
        "categoryLabel": "UI＆履歴",
        "desc": "科目欄は中間予想成績付きの折りたたみ式になり、机ドックは固定3枠を維持、任意課題・大会・終盤ルートの選択もすべて履歴へ記録されます。"
      }
    ]
  },
  "cards": {
    "filterPrefix": "絞り込み：",
    "filterLabels": {
      "ALL": "すべて",
      "NEW": "新規",
      "BUFF": "強化",
      "ADJUST": "調整",
      "REWORK": "リワーク"
    },
    "typeBadges": {
      "NEW": "新カード",
      "BUFF": "強化",
      "ADJUST": "調整",
      "REWORK": "リワーク"
    },
    "searchPlaceholder": "カード名で検索 (例: Pomodoro)...",
    "emptyTemplate": "「{query}」に一致する調整記録はありません。",
    "paramPrefix": "変更点：",
    "notes": [
      {
        "name": "Homecoming Break",
        "type": "NEW",
        "param": "健康・回復 · 自由 · マスター（終盤フェーズ）",
        "after": "+8⚡ · +5 メンタル · -6 ストレス · 2日スキップ",
        "reason": "学期終盤フェーズ継続時にデッキへ追加される専用生活カード：欠席ペナルティなしで2日分スキップし、全ステータス大幅回復＆一時デバフ全解除（使い切り）。"
      },
      {
        "name": "Me Time",
        "type": "NEW",
        "param": "自己調整・心理 · 自由 · マスター（終盤フェーズ）",
        "after": "+4⚡ · +4 メンタル · -4 ストレス · +1 リロール",
        "reason": "学期終盤フェーズ継続時にデッキへ追加される専用生活カード：日数を進めず即座に回復し、一時デバフ1つ解除とリロール+1を付与（使い切り）。"
      },
      {
        "name": "The 85% Rule",
        "type": "REWORK",
        "param": "ステータス＆完了効果",
        "before": "進捗+14（エネルギー-4）· 85%以上の通常課題を即完了",
        "after": "進捗+25（エネルギー-5）· 85%以上または卒論では+1に低下 · 各チャプター1回（除外なし）",
        "reason": "仕上げ用から85%未満の主力推進カードへ変更し、完璧主義で引き延ばさず提出する判断を後押しします。"
      },
      {
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "対象・ステータス・出現枠",
        "before": "進捗+39（楽しさ-6・ストレス+6）· 16日目確定",
        "after": "通常+100 / 卒論(<85%)+40（楽しさ-8・ストレス+7）· 通常ドラフト（1回限り消費）",
        "reason": "通常ドラフトに出現する1回限りの緊急切り札となり、通常課題の即完了や卒論85%ラインへの追い込みに使えます。"
      }
    ]
  },
  "app": {
    "leftBadge": "現実の学習サポート",
    "leftTag": "無料 · 広告なし · ローカル保存",
    "leftHeadline": "ゲームで学んだ先延ばし対策を、現実のアプリ Jadwal-In でも実践！",
    "leftSummary": "シミュレーションゲームに加えて、広告なし・端末内ローカル保存で現実の時間割や課題締切を管理できるWeb連携アプリも提供しています。",
    "features": [
      {
        "title": "01 · 講義時間割＆締切カレンダー",
        "badge": "すっきり整理",
        "desc": "講義時間、教室、課題の締切を1日のシンプルな画面でまとめて管理できます。"
      },
      {
        "title": "02 · 焦り防止の課題分割（チャンク化）",
        "badge": "行き詰まり解消",
        "desc": "卒論や大きなプロジェクトも、ゲーム内のTask Chunkingのように小さな手順へ分解できます。"
      },
      {
        "title": "03 · 軽量＆プレイヤーの声で進化",
        "badge": "ローカル重視",
        "desc": "スマホやPCのブラウザで軽快に動作し、追跡や広告は一切なし。皆様のフィードバックで改善を続けます。"
      }
    ],
    "rightBadge": "公式連携Webアプリ",
    "rightHeadline": "Jadwal-In Web App",
    "rightSubheadline": "大学生向けリアル時間管理ツール",
    "rightQuote": "「同じ科学的習慣で、現実の講義や重い課題も余裕を持って進めよう。」",
    "rightTipLabel": "透明性とアクセス方法",
    "rightTipText": "完全無料・広告なし・面倒なインストール不要でブラウザからすぐ使えます。",
    "rightCta": "JADWAL-IN アプリを開く",
    "rightUrlLabel": "app.jadwalin.xyz"
  }
};
