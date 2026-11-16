// src/data/locales/warta_ja.ts — 開発者アップデートノート (日本語)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_JA: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "お知らせ",
    "mastheadBadge": "開発者公式アップデートノート",
    "mastheadLine": "Jadwal-In! 透明な開発日誌 · V2.5 · 全体バランス調整・新イベント8種・カード待機バッジ",
    "title": "アップデート情報",
    "activeVersionPill": "VERSION 2.5 配信中",
    "prevPageTitle": "前のページ",
    "nextPageTitle": "次のページ",
    "closeTitle": "閉じる",
    "footerBadge": "開発ノート",
    "closeButton": "ノートを閉じる"
  },
  "tabs": [
    {
      "id": "latest",
      "pageLabel": "P. 01",
      "label": "V2.5 更新",
      "sub": "調整と新イベント8種",
      "footerTip": "倍率上限なしの爽快感はそのまま！上部バーのカード待機バッジと8種類の新キャンパスイベントをチェックしよう。"
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "カード調整 V2.5",
      "sub": "全17枚の調整詳細",
      "footerTip": "フィルターや検索ボックスを使って、各カードの調整前後と開発意図を確認できます。"
    },
    {
      "id": "app",
      "pageLabel": "P. 03",
      "label": "Jadwal-In アプリ",
      "sub": "app.jadwalin.xyz",
      "footerTip": "実際の大学の時間割と課題管理ができる無料・広告なしの Web アプリ app.jadwalin.xyz もぜひお試しください。"
    }
  ],
  "latest": {
    "badge": "最新リリース · V2.5",
    "subtitle": "全体バランス再設計・新イベント8種・カード待機バッジ導入",
    "headline": "大型バランス調整 V2.5：カード17枚調整・実験反応10種均等化・新イベント8種！",
    "summary": "V2.5 では進捗倍率の上限なし仕様を維持しつつゲーム全体を緻密に調整：17枚のカード調整、上部バーのカード待機日数バッジ実装、10,000回シミュレーションによる Pia 化学反応10種の同等化、成績評価の滑らか化、そして8つの新イベントを追加しました！",
    "pillarHeader": "V2.5 アップデートの柱",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "カード",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "カード17枚調整 ＆ 倍率無制限維持",
        "desc": "Rule of 85・Ivy Lee・Prime Time・Seinfeld・Feynman 等を調整しつつ、倍率コンボは無制限のまま楽しめます。"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "上部バー",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "カード待機カウントダウン表示",
        "desc": "章制限・待機・遅延復帰・永久消滅中のカードを1枚1チップで独立表示し、復帰までの残日数が一目で分かります。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "キャラ",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "キャラ強化 ＆ Pia 実験反応10種均等化",
        "desc": "Celyn の強化、Sheva のゾーン3ターン化、Raden の交流休憩2倍化に加え、Pia の10反応すべてを同水準の A ランクに調整。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "イベント",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "新イベント8種・状態効果・休憩バランス",
        "desc": "締切+4延長・理解50%以上ボーナス小テスト・50/50 指導教員変更などを追加し、ゾーンや穏やかな午後も最適化。"
      }
    ],
    "changesHeader": "V2.5 詳細変更リスト：",
    "filterAllLabel": "すべて",
    "changes": [
      {
        "title": "上部バーにカード待機日数バッジを実装",
        "categoryKey": "UX",
        "categoryLabel": "UI改善",
        "desc": "ロック中のカードごとに復帰までの残り日数を独立チップで表示し、解除されると自動で消えます。"
      },
      {
        "title": "進捗倍率の無制限維持とカード17枚の調整",
        "categoryKey": "FEATURE",
        "categoryLabel": "カード",
        "desc": "Rule of 85、Ivy Lee、Prime Time、All-Nighter、Ulysses Pact、SQ3R、Feynman、Seinfeld、Leitner、Side Hustle 等を再設計。"
      },
      {
        "title": "Spaced Echo の遅延復帰不具合を修正",
        "categoryKey": "FIX",
        "categoryLabel": "修正",
        "desc": "朝フェーズがスキップされても丸2日後に確実に手札へ復帰するよう修正しました。"
      },
      {
        "title": "Celyn・Sheva・Raden 強化とレギュラー調整",
        "categoryKey": "FEATURE",
        "categoryLabel": "キャラ",
        "desc": "Celyn に高進捗時理解+10%＆卒論GPA+0.05追加、Sheva ゾーン3ターン、Raden カフェ休憩出現率2倍。Fabian/Nirmala/Divan も調整。"
      },
      {
        "title": "Pia 実験反応10種を1万回シミュレーションで均衡化",
        "categoryKey": "FEATURE",
        "categoryLabel": "実験室",
        "desc": "Le Chatelier の自動復帰、Hydroxide 朝限定2枚、Fractional の夜制限維持＆強化など全10種が平均±10%以内で均等化。"
      },
      {
        "title": "成績判定帯の細分化と100超えスコア加算",
        "categoryKey": "UX",
        "categoryLabel": "評価",
        "desc": "26〜90帯を6段階へ滑らかに分割し、理解度100超過分は10ptごとに+50スコアを加算します。"
      },
      {
        "title": "The Zone・Calm Noon・Task Freeze・頭脳負担の刷新",
        "categoryKey": "FEATURE",
        "categoryLabel": "状態",
        "desc": "Zone 条件をメンタル>=7＆ストレス<=4（+5進捗）へ。Calm Noon は1日クールダウン制。頭脳負担6超は1ptごと進捗-10%（最大-40%、Nindya 無効）。"
      },
      {
        "title": "休憩アクションの調整",
        "categoryKey": "UX",
        "categoryLabel": "休憩",
        "desc": "Power Nap 昼+3E、熟睡 夜+1メンタル、SNSスクロールに40%で+1メンタル、満腹眠気を-10%進捗（中レア）へ調整。"
      },
      {
        "title": "新キャンパスイベント8種を追加",
        "categoryKey": "FEATURE",
        "categoryLabel": "新イベント",
        "desc": "奨学金応募（毎日ストレス-1）、班会議（理解+1/回）、抜打ちテスト、締切+4延長、就活講座、50/50 教員交代などが登場。"
      },
      {
        "title": "既存イベント3件の選択肢Bを調整",
        "categoryKey": "FIX",
        "categoryLabel": "イベント",
        "desc": "図書館予約待ち・腹痛通学・インターン辞退の B 選択肢数値をバランス修正。"
      }
    ]
  },
  "cards": {
    "filterPrefix": "絞込:",
    "filterLabels": {
      "ALL": "すべて",
      "NEW": "新規",
      "BUFF": "強化",
      "ADJUST": "調整",
      "REWORK": "刷新"
    },
    "typeBadges": {
      "NEW": "新カード",
      "BUFF": "強化",
      "ADJUST": "調整",
      "REWORK": "刷新"
    },
    "searchPlaceholder": "カード名で検索（例: Rule of 85, Ivy Lee）...",
    "emptyTemplate": "「{query}」に一致するカード変更履歴はありません。",
    "paramPrefix": "対象:",
    "notes": [
      {
        "name": "Ivy Lee Method",
        "type": "REWORK",
        "param": "コスト・翌朝割引・対象",
        "before": "E0・メンタル+2・ストレス-2・翌朝消費半減・全課題+10",
        "after": "E-2・メンタル+1・ストレス-1・翌朝E-1・選択課題+6",
        "reason": "ゼロコストのループを防ぎ、翌朝バフを優先課題に集中。"
      },
      {
        "name": "Biological Prime Time",
        "type": "REWORK",
        "param": "使用上限と4時間帯調整",
        "before": "コスト0で無制限に使用可能",
        "after": "チャプター毎1回・極低レア・朝昼夕夜を均等調整",
        "reason": "ゼロコストの柔軟性を残しつつ連発を抑止。"
      },
      {
        "name": "All-Nighter Cramming",
        "type": "ADJUST",
        "param": "通常課題・卒論の推進量",
        "before": "通常 +100・卒論(<85%) +40",
        "after": "通常 +70・卒論(<85%) +30（学期1回継続）",
        "reason": "切り札としての存在感を残しつつ過剰な一撃を抑制。"
      },
      {
        "name": "Ulysses Pact",
        "type": "ADJUST",
        "param": "夜フェーズ倍率",
        "before": "夜の進捗獲得 x2.5",
        "after": "夜の進捗獲得 x2.0（無制限重複は維持）",
        "reason": "無制限コンボの楽しさを維持したまま基礎倍率を調整。"
      },
      {
        "name": "Rule of 85",
        "type": "ADJUST",
        "param": "カード名変更と基礎値",
        "before": "旧名 The 85% Rule・進捗+25・ストレス+3",
        "after": "新名 Rule of 85・進捗+22・ストレス+4・章1回",
        "reason": "85%卒論ルールとの混同を避け、爆発力を調整。"
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "出現率と進捗",
        "before": "中レア・進捗+18",
        "after": "低レア・進捗+15（理解+8維持）",
        "reason": "夜間の優秀な両立性能に合わせて出現頻度を調整。"
      },
      {
        "name": "Study Group",
        "type": "ADJUST",
        "param": "獲得量と雑談率",
        "before": "理解+7・進捗+12・雑談 20%/35%",
        "after": "理解+6・進捗+10・雑談 25%/40%",
        "reason": "複数科目同時進行の効率をソロ学習と均衡化。"
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "ADJUST",
        "param": "体力・ストレスコスト",
        "before": "体力-4・ストレス0・理解度2倍",
        "after": "体力-5・ストレス+1・理解度2倍",
        "reason": "強力な理解度2倍効果に見合うコストへ調整。"
      },
      {
        "name": "Seinfeld Strategy",
        "type": "BUFF",
        "param": "コスト・メンタル・連続ボーナス",
        "before": "体力-3・メンタル-2・ストレス+2",
        "after": "体力-2・メンタル0・ストレス+1・2連続以上で進捗+2",
        "reason": "毎日の継続チェーンが組みやすいよう消耗を大幅緩和。"
      },
      {
        "name": "Metode Feynman",
        "type": "BUFF",
        "param": "コスト軽減と冷静ボーナス",
        "before": "体力-6",
        "after": "体力-5・ストレス3以下なら即時理解度+2",
        "reason": "使いやすさを上げ、落ち着き状態へのご褒美を追加。"
      },
      {
        "name": "Zeigarnik Effect",
        "type": "BUFF",
        "param": "進捗増・ストレス減",
        "before": "進捗+10・ストレス+4",
        "after": "進捗+12・ストレス+3",
        "reason": "理解度が低い序盤の着手カードとして信頼性を向上。"
      },
      {
        "name": "Task Chunking",
        "type": "BUFF",
        "param": "メンタル消耗軽減",
        "before": "分割時メンタル-2",
        "after": "分割時メンタル-1",
        "reason": "大課題を細かく分けるハードルを緩和。"
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "ボックス1〜3理解度強化",
        "before": "基本+8（+8/+13/+18）",
        "after": "基本+9（+11/+16/+21）",
        "reason": "ボックス育成による見返りを全段階で強化。"
      },
      {
        "name": "Blurting",
        "type": "BUFF",
        "param": "ストレス軽減",
        "before": "ストレス+4",
        "after": "ストレス+3",
        "reason": "思い出し学習による負荷を少し緩和。"
      },
      {
        "name": "Premortem",
        "type": "BUFF",
        "param": "メンタル消耗軽減",
        "before": "メンタル-4",
        "after": "メンタル-3",
        "reason": "ハイリスク戦略を選びやすく調整。"
      },
      {
        "name": "Side Hustle",
        "type": "REWORK",
        "param": "抽選結果と章制限",
        "before": "全てプラス結果＋低確率でA-確定",
        "after": "軽い-1メンタル結果を追加・A-確定削除・章1回限定",
        "reason": "不自然な一発A-を廃し他の専用カードと歩調を統一。"
      },
      {
        "name": "Spaced Echo",
        "type": "ADJUST",
        "param": "遅延復帰タイミング修正",
        "before": "朝スキップ時に復帰がズレる場合あり",
        "after": "丸2日後に確実復帰＆待機バッジで残日数を正確表示",
        "reason": "スキップ時の復帰漏れを修正しバッジと完全連動。"
      },
      {
        "name": "The 10-Minute Rule・Eat That Frog!・Interleaving・Leitner・Prime Time・Adapt・Revival・The Devil Himself",
        "type": "ADJUST",
        "param": "カード表面テキスト（1文統一）",
        "before": "一部カードのベース解説が2文構成",
        "after": "数式なし・簡潔な1文ルールへ統一整理",
        "reason": "カード表面の視認性を高め、詳細仕様はインスペクターに集約するため。"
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
