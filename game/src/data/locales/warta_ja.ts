// src/data/locales/warta_ja.ts — 開発者アップデートノート（日本語）
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_JA: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "更新情報",
    "mastheadBadge": "公式開発者パッチノート",
    "mastheadLine": "Jadwal-In! 透明な更新履歴 · V2.3版 · 6言語フルローカライズ＆各種修正",
    "title": "開発者アップデートノート",
    "activeVersionPill": "バージョン 2.3 有効",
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
      "label": "更新 V2.3",
      "sub": "6言語＆最適化",
      "footerTip": "メインメニューやポーズメニューの「設定」からいつでも6言語を切り替えられます。"
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "調整＆新カード",
      "sub": "新25枚 & 32調整",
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
    "badge": "最新リリース · V2.3",
    "subtitle": "6言語ローカライズ＆品質向上",
    "headline": "V2.3 多言語アップデート：全6言語、カード、ログ＆チュートリアル修正！",
    "summary": "V2.3では6言語（インドネシア語・英語・ストリート英語・簡体字中国語・日本語・メキシコスペイン語）への完全対応を実施。カードや科学解説、158種の実績、行動ログ、休憩効果、フロート通知に加え、チュートリアル提出進行の不具合も修正しました。",
    "pillarHeader": "V2.3 アップデート柱",
    "highlights": [
      {
        "categoryKey": "L10N",
        "badgeLabel": "6言語",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "全6言語フルローカライズ",
        "desc": "UI、ノベル会話、158種の実績、開発ノートまで各言語のキャンパス調で統一。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "カード＆科学",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "カード＆科学的解説の多言語化",
        "desc": "統一英語カード名と1文説明を維持しつつ、図鑑の科学解説も選択言語に対応。"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "ログ＆通知",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "行動ログ・休憩効果・フロート通知",
        "desc": "休憩時の特殊効果や誤謬ペナルティ、行動ログがすべて設定言語で表示されます。"
      },
      {
        "categoryKey": "FIX",
        "badgeLabel": "修正",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "チュートリアル＆ホーム画面整理",
        "desc": "ポモドーロ後の提出進行バグを修正し、言語切替を設定画面へ一本化しました。"
      }
    ],
    "changesHeader": "V2.3 詳細変更＆修正リスト：",
    "filterAllLabel": "すべて",
    "changes": [
      {
        "title": "全6言語サポート完了",
        "categoryKey": "L10N",
        "categoryLabel": "6言語",
        "desc": "インドネシア語・英語・ストリート英語・簡体字中国語・日本語・メキシコスペイン語をいつでも切替可能。"
      },
      {
        "title": "図鑑の科学解説ローカライズ",
        "categoryKey": "FEATURE",
        "categoryLabel": "カード＆科学",
        "desc": "ギャラリー内の認知科学的メカニズムと実践解説が選択言語に合わせて表示されます。"
      },
      {
        "title": "カード名の統一とコード表記排除",
        "categoryKey": "FEATURE",
        "categoryLabel": "カード＆科学",
        "desc": "学習テクニックや誤謬カードの不要なカッコ訳・内部コード表示を削除しました。"
      },
      {
        "title": "休憩効果＆行動ログ翻訳",
        "categoryKey": "UX",
        "categoryLabel": "ログ＆通知",
        "desc": "休憩結果モーダルの19種以上の特殊効果と行動ログが全言語で正しく翻訳されます。"
      },
      {
        "title": "誤謬ペナルティ通知の多言語化",
        "categoryKey": "UX",
        "categoryLabel": "ログ＆通知",
        "desc": "ストローマンや生存者バイアスなど5種のフロート警告通知を多言語対応しました。"
      },
      {
        "title": "ホーム画面の言語ボタン整理",
        "categoryKey": "UX",
        "categoryLabel": "ログ＆通知",
        "desc": "設定メニューに言語選択が集約されているため、ホーム画面左上の重複ボタンを削除しました。"
      },
      {
        "title": "チュートリアル提出進行の修正",
        "categoryKey": "FIX",
        "categoryLabel": "修正",
        "desc": "ポモドーロ実行後の課題提出ボタンIDを復元し、重複していた上部バナーを撤去しました。"
      },
      {
        "title": "開発ノート3ページ構成へ刷新",
        "categoryKey": "FIX",
        "categoryLabel": "修正",
        "desc": "最新アップデート・カード調整＆新カード・Jadwal-Inアプリの3ページ構成に整理しました。"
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
        "name": "Sleep Consolidation",
        "type": "NEW",
        "param": "健康・回復 · 夜 · マスター",
        "after": "+3⚡ · +1 気分 · -3 ストレス",
        "reason": "翌日の精神的負担を1に固定し、睡眠負債を解消して、今日の学習回数に応じた翌朝の理解度ボーナスを獲得（章につき1回）。"
      },
      {
        "name": "Power Nap (NSDR)",
        "type": "NEW",
        "param": "健康・回復 · 昼 · レア",
        "after": "+4⚡ · -2 ストレス · +2 理解度",
        "reason": "短い昼寝で頭をリフレッシュし、次の学習行動での理解度吸収を高めます。"
      },
      {
        "name": "Exercise Snack",
        "type": "NEW",
        "param": "健康・回復 · いつでも · コモン",
        "after": "-1⚡ · +2 気分 · -3 ストレス · +1 理解度",
        "reason": "学習の合間の軽いストレッチで次のフェーズの手札を+1枚増やし、次の行動の課題進捗を高めます。"
      },
      {
        "name": "Nature Break",
        "type": "NEW",
        "param": "健康・回復 · いつでも · コモン",
        "after": "+1⚡ · +3 気分 · -3 ストレス",
        "reason": "キャンパスの緑の中で深呼吸し、次のフェーズで無料リロールを1回獲得します（学習直後なら追加ボーナス）。"
      },
      {
        "name": "Incubation Walk",
        "type": "NEW",
        "param": "健康・回復 · 夕方 · エピック",
        "after": "-2⚡ · +2 気分 · -2 ストレス · +6 理解 / +25 進捗",
        "reason": "夕方の散歩で無意識に中〜大型課題の糸口を整理し、休憩後ならひらめきの確率が大幅に上昇します。"
      },
      {
        "name": "Peer Teaching",
        "type": "NEW",
        "param": "共同学習・支援 · いつでも · エピック",
        "after": "-5⚡ · +2 気分 · +2 ストレス · +12 理解 · +5 進捗",
        "reason": "クラスメイトに教えることで学習。直前に同じ科目を勉強していれば理解度獲得が1.5倍になります。"
      },
      {
        "name": "Study Group",
        "type": "NEW",
        "param": "共同学習・支援 · いつでも · エピック",
        "after": "-4⚡ · +3 気分 · -1 ストレス · +7 理解 · +12 進捗",
        "reason": "選択中の課題を進めつつ、机上の別科目の課題も1つ少し進めます（雑談での脱線に注意！）。"
      },
      {
        "name": "Office Hours",
        "type": "NEW",
        "param": "共同学習・支援 · 昼 · レア",
        "after": "-3⚡ · +1 気分 · -2 ストレス · +5 理解 · +6 進捗",
        "reason": "昼に教員の研究室で質問。次のフェーズで認知/メタ認知カード1枚を確定し、Deliberate Practiceとのコンボを開放します。"
      },
      {
        "name": "If-Then Plan",
        "type": "NEW",
        "param": "実行・集中戦略 · 朝 · エピック",
        "after": "-2⚡ · -1 ストレス · +4 進捗（達成時 +12）",
        "reason": "朝に1つの行動約束を設定。2日以内に約束を守ると課題が大きく自動進行します。"
      },
      {
        "name": "Environment Design",
        "type": "NEW",
        "param": "実行・集中戦略 · いつでも · エピック",
        "after": "-2⚡ · +1 気分 · -1 ストレス（3フェーズ）",
        "reason": "机を片付けスマホを遠ざけ、以降3フェーズすべての学習カードに進捗ボーナスとストレス軽減を付与します。"
      },
      {
        "name": "Freewriting Sprint",
        "type": "NEW",
        "param": "実行・集中戦略 · いつでも · コモン",
        "after": "-4⚡ · +1 気分 · -2 ストレス · +14 進捗",
        "reason": "白紙の恐怖を破るため無修正で下書きを書き出す。課題進捗が0%なら進捗が1.5倍になります。"
      },
      {
        "name": "Self-Compassion Break",
        "type": "NEW",
        "param": "自己調整・心理ケア · いつでも · エピック",
        "after": "+1⚡ · +2 気分 · -5 ストレス",
        "reason": "圧倒された時に自分へ優しく接し、ストレスを大幅に下げて精神的デバフを1つ解除します。"
      },
      {
        "name": "Error Log",
        "type": "NEW",
        "param": "メタ認知・内省 · いつでも · レア",
        "after": "-3⚡ · -1 気分 · +4 理解度 · +3 進捗",
        "reason": "ミスの原因を徹底分析。次のフェーズの手札を一点集中に絞り、理解度獲得を1.5倍にします。"
      },
      {
        "name": "Practice Test",
        "type": "NEW",
        "param": "メタ認知・内省 · いつでも · エピック",
        "after": "-5⚡ · -2 気分 · +2 ストレス · 難易度選択",
        "reason": "初級・中級・上級から選んで模擬テストを実施。科目の理解度が高いほど合格率が上がります。"
      },
      {
        "name": "Judgment of Learning",
        "type": "NEW",
        "param": "メタ認知・内省 · いつでも · エピック",
        "after": "-3⚡ · +1 ストレス · 習熟度を予測",
        "reason": "自分の理解度合いを予測してメタ認知の精度を試し、的中で理解度ボーナスと無料リロールを獲得します。"
      },
      {
        "name": "Elaborative Interrogation",
        "type": "NEW",
        "param": "認知学習メソッド · いつでも · レア",
        "after": "-4⚡ · -2 気分 · +2 ストレス · +7〜+14 理解度",
        "reason": "「なぜそうなるのか？」を3つの批判的問いかけで掘り下げ、深い理解を定着させます。"
      },
      {
        "name": "Cornell Notes",
        "type": "NEW",
        "param": "認知学習メソッド · いつでも · レア",
        "after": "-4⚡ · -1 気分 · +1 ストレス · +7 理解 · +8 進捗",
        "reason": "キーワード欄と要約欄を備えた構造化ノート術。次のフェーズで捨て札から学習カード1枚を手札に戻します。"
      },
      {
        "name": "Spaced Echo",
        "type": "NEW",
        "param": "認知学習メソッド · いつでも · エピック",
        "after": "-3⚡ · -1 気分 · +1 ストレス · +9 理解（戻るたび +3）",
        "reason": "間隔反復のエコーカード。毎朝手札に戻り、最大3回まで理解度ボーナスが成長し続けます。"
      },
      {
        "name": "Desirable Difficulty",
        "type": "NEW",
        "param": "認知学習メソッド · いつでも · エピック",
        "after": "-6⚡ · -3 気分 · +3 ストレス · 適正帯 +18 理解",
        "reason": "理解度20%〜70%の程よい難関科目に挑むことで、理解度が大きく跳ね上がります。"
      },
      {
        "name": "Deliberate Practice",
        "type": "NEW",
        "param": "認知学習メソッド · いつでも · マスター",
        "after": "-8⚡ · -4 気分 · +4 ストレス · +22 理解 · +10 進捗",
        "reason": "高強度の意図的練習（理解度60%以上が必要）。Office Hoursとの連携で永続バフ「熟練の集中」が発動します。"
      },
      {
        "name": "Ad Hominem",
        "type": "NEW",
        "param": "論理的誤謬（手札パッシブ） · パッシブ · 思考の罠",
        "after": "手札効果：学習カードのストレス +2",
        "reason": "教員の性格を先延ばしの言い訳にしてしまい、このフェーズ中のあらゆる学習でストレスが増加します。"
      },
      {
        "name": "Straw Man",
        "type": "NEW",
        "param": "論理的誤謬（手札パッシブ） · パッシブ · 思考の罠",
        "after": "手札効果：理解度獲得が 0 になる",
        "reason": "課題を無意味な雑用と思い込み、やっつけ仕事で何も知識が身につかなくなります。"
      },
      {
        "name": "Survivorship Bias",
        "type": "NEW",
        "param": "論理的誤謬（手札パッシブ） · パッシブ · 思考の罠",
        "after": "手札効果：課題進捗が半減 (-50%)",
        "reason": "サボっても運良く受かったごく少数の例を真似してしまい、課題の進み具合が半分に落ち込みます。"
      },
      {
        "name": "Appeal to Authority",
        "type": "NEW",
        "param": "論理的誤謬（手札パッシブ） · パッシブ · 思考の罠",
        "after": "手札効果：カードの体力消費 +2⚡",
        "reason": "シラバスを確認せず先輩の噂を鵜呑みにし、作業で2倍の体力を消耗してしまいます。"
      },
      {
        "name": "False Dilemma",
        "type": "NEW",
        "param": "論理的誤謬（手札パッシブ） · パッシブ · 思考の罠",
        "after": "手札効果：学習時に気分が -2 低下",
        "reason": "「今日完璧にするか、一生失敗するか」の極端な思考に陥り、勉強するたびに気分が沈みます。"
      },
      {
        "name": "Pomodoro Technique",
        "type": "BUFF",
        "param": "講義理解度ボーナス",
        "before": "+14%",
        "after": "+15%",
        "reason": "高単位科目でも最低+1点が安定して入るよう切り上げ調整しました。"
      },
      {
        "name": "Temptation Bundling",
        "type": "ADJUST",
        "param": "カード希少度",
        "before": "中（レア）",
        "after": "高（コモン）",
        "reason": "学期序盤から入手しやすくし、気分（Joy）の安定を助けます。"
      },
      {
        "name": "The Zeigarnik Effect",
        "type": "BUFF",
        "param": "理解度ブースト＆希少度",
        "before": "+16点（レア）",
        "after": "+20点（コモン）",
        "reason": "理解度30点未満の序盤での停滞を防ぎ、出現頻度も高めました。"
      },
      {
        "name": "Seinfeld Strategy",
        "type": "ADJUST",
        "param": "連続ボーナス＆確定ドロー",
        "before": "1回目+8, 2回目+18, 3回目+24（エピック）",
        "after": "8 + (n × 2) 連続ポイント（レア）",
        "reason": "計算式を簡潔にし、チェーン継続中は100%手札に引けるようにしました。"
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
        "name": "Ulysses Pact",
        "type": "BUFF",
        "param": "夜間進捗倍率",
        "before": "2.0x (+100%)（レア）",
        "after": "2.5x (+150%)（エピック）",
        "reason": "重いコスト（6⚡・ストレス+4）と夜限定条件に見合うリターンに強化しました。"
      },
      {
        "name": "The 10-Minute Rule",
        "type": "BUFF",
        "param": "発動条件＆報酬",
        "before": "気分 > 5 (+15% / +10%)（エピック）",
        "after": "気分 > 3 (+30 進捗 / +25 理解)（レア）",
        "reason": "発動条件を緩和し、固定値加算にすることで即時効果を実感しやすくしました。"
      },
      {
        "name": "Eat That Frog!",
        "type": "ADJUST",
        "param": "カード希少度",
        "before": "中（レア）",
        "after": "低（エピック）",
        "reason": "朝一番の大型課題フィニッシャーとしてエピック枠に調整しました。"
      },
      {
        "name": "Pareto Principle (80/20)",
        "type": "BUFF",
        "param": "主要科目上限",
        "before": "最大 +12点",
        "after": "最大 +25点",
        "reason": "コア科目の深い理解に集中した際のリターンを大幅に引き上げました。"
      },
      {
        "name": "The 1-3-5 Rule",
        "type": "BUFF",
        "param": "他課題波及＆休憩シナジー",
        "before": "1課題に+3、休憩2倍",
        "after": "2課題に+7、休憩体力2倍",
        "reason": "朝の優先順位付けが机上の複数課題へより広く効くようにしました。"
      },
      {
        "name": "Time Blocking",
        "type": "ADJUST",
        "param": "進捗＆休憩ペナルティ",
        "before": "進捗+35%、休憩-50%（マスター）",
        "after": "進捗+25%、休憩-25%（レア）",
        "reason": "休憩回復ペナルティを緩和し、疲労ループに陥りにくくしました。"
      },
      {
        "name": "WOOP Framework",
        "type": "ADJUST",
        "param": "ストレス上限ロック期間",
        "before": "3フェーズ",
        "after": "2フェーズ",
        "reason": "ストレス防御の長さを調整し、難所の緊張感を保ちました。"
      },
      {
        "name": "Premortem Analysis",
        "type": "BUFF",
        "param": "ストレス9時の学習倍率",
        "before": "1.5x (+50%)",
        "after": "1.75x (+75%)",
        "reason": "燃え尽き寸前のハイリスク戦略により大きな見返りを与えました。"
      },
      {
        "name": "Feynman Technique",
        "type": "BUFF",
        "param": "理解度ボーナス",
        "before": "+20%（3フェーズ）",
        "after": "+25%（3フェーズ）",
        "reason": "後続の学習アクション全体の理解度伸びを底上げしました。"
      },
      {
        "name": "Active Recall & Flashcard",
        "type": "BUFF",
        "param": "セルフテスト理解度",
        "before": "+12%（コモン）",
        "after": "+17%（レア）",
        "reason": "能動的想起テストの理解度上昇幅をより頼もしい数値へ強化しました。"
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "カード希少度",
        "before": "低（エピック）",
        "after": "中（レア）",
        "reason": "読解重視のデッキで安定して拾えるようレア枠へ移しました。"
      },
      {
        "name": "The Blurting Method",
        "type": "BUFF",
        "param": "理解度1あたりの進捗還元",
        "before": "理解1につき進捗+2",
        "after": "理解1につき進捗+4",
        "reason": "知識の吸収が机上の全課題へ2倍の速さで波及するようになりました。"
      },
      {
        "name": "Interleaving Method",
        "type": "BUFF",
        "param": "科目切り替えボーナス",
        "before": "理解+50% & 進捗+4",
        "after": "理解+15 & 進捗+10（切替ごとに+5）",
        "reason": "科目を横断して学ぶほど段階的にボーナスが伸びるよう強化しました。"
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "階層ボックス成長値",
        "before": "箱1: +8, 箱2: +12, 箱3: +16",
        "after": "箱1: +10, 箱2: +15, 箱3: +20",
        "reason": "長期暗記ボックスの各段階における獲得ポイントを引き上げました。"
      },
      {
        "name": "Mind Mapping",
        "type": "ADJUST",
        "param": "カード希少度",
        "before": "中（レア）",
        "after": "高（コモン）",
        "reason": "第1章の序盤から初心者でも知識整理カードを組みやすくしました。"
      },
      {
        "name": "Dual Coding",
        "type": "BUFF",
        "param": "他科目への理解度コピー",
        "before": "+6 理解度をコピー",
        "after": "+10 理解度をコピー",
        "reason": "視覚と言語の併用で他科目へ波及する理解度を増やしました。"
      },
      {
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "対象・ステータス・出現枠",
        "before": "進捗+39（楽しさ-6・ストレス+6）· 16日目確定",
        "after": "通常+100 / 卒論(<85%)+40（楽しさ-8・ストレス+7）· 通常ドラフト（1回限り消費）",
        "reason": "通常ドラフトに出現する1回限りの緊急切り札となり、通常課題の即完了や卒論85%ラインへの追い込みに使えます。"
      },
      {
        "name": "Eisenhower Matrix",
        "type": "BUFF",
        "param": "パッシブ課題進捗ボーナス",
        "before": "固定 +4（3フェーズ）",
        "after": "固定 +8（3フェーズ）",
        "reason": "3フェーズ間のパッシブ進捗加算を2倍に強化しました。"
      },
      {
        "name": "Structured Procrastination",
        "type": "BUFF",
        "param": "サブ課題への進捗波及",
        "before": "机上の2課題に+12%（レア）",
        "after": "ランダム2課題に固定+15（引き出し含む・エピック）",
        "reason": "机にピン留めしていない引き出し内の課題にも進捗が届くようになりました。"
      },
      {
        "name": "Action Method Sprint",
        "type": "BUFF",
        "param": "体力条件＆瞬間加速",
        "before": "体力 > 7（ボーナス+8）",
        "after": "体力 ≥ 8（ボーナス+10、合計+21）",
        "reason": "高体力を保ったターンでの爆発的な課題推進力を高めました。"
      },
      {
        "name": "Ivy Lee Method",
        "type": "BUFF",
        "param": "夜間課題ブースト",
        "before": "+6 進捗（レア）",
        "after": "+10 進捗（エピック）",
        "reason": "夜の優先順位リスト作成が翌朝へのより強い推進力になります。"
      },
      {
        "name": "Flow State Sprint",
        "type": "BUFF",
        "param": "ストレス条件・進捗・ロック",
        "before": "ストレス < 6, 進捗+6, 1フェーズロック",
        "after": "ストレス < 4, 進捗+10, 2フェーズロック",
        "reason": "深い集中状態により2フェーズ連続でストレス増加を防げるようになりました。"
      },
      {
        "name": "Kanban Focus",
        "type": "BUFF",
        "param": "机上の進行中課題倍率",
        "before": "進行中課題ごとに4倍",
        "after": "進行中課題ごとに6倍（1件+6、2件+12、3件+18）",
        "reason": "複数の課題を同時に机上で管理するプレイスタイルをより高く評価しました。"
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "BUFF",
        "param": "体力コスト＆講義後コンボ",
        "before": "消費4⚡、理解度2倍（レア）",
        "after": "消費0⚡（無料）、理解度2倍、+2⚡、ストレス-3、気分+2（エピック）",
        "reason": "講義後や集中学習の直後に気持ちよく撃てる0コスト連携カードにしました。"
      },
      {
        "name": "Biological Prime Time",
        "type": "BUFF",
        "param": "体内リズム時間帯別数値",
        "before": "小幅数値（気分+2、進捗+6）（レア）",
        "after": "朝 +5気/+15理、昼 +15進/+20理、夕 +6⚡/-4ス、夜 -10ス/-5気/+6⚡（エピック）",
        "reason": "1日の生体リズムに合わせたメリハリのある大型効果へ強化しました。"
      },
      {
        "name": "Parkinson's Law",
        "type": "BUFF",
        "param": "締切猶予＆追い込み倍率",
        "before": "残り1日以内（ボーナス+10）（レア）",
        "after": "残り2日以内（ボーナス+12、合計+26）（エピック）",
        "reason": "発動猶予を8フェーズまで広げ、締切間際の追い込みに使いやすくしました。"
      },
      {
        "name": "Habit Stacking",
        "type": "BUFF",
        "param": "使用ごとの累積進捗",
        "before": "+4 / スタック（レア）",
        "after": "+6 / スタック（2回目+6、3回目+12、4回目+18）（エピック）",
        "reason": "習慣の連鎖を維持し続けるほど複利で大きく伸びるようにしました。"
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
