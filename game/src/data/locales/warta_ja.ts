// src/data/locales/warta_ja.ts — 開発者アップデートノート (日本語)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_JA: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "お知らせ",
    "mastheadBadge": "開発者公式アップデートノート",
    "mastheadLine": "Jadwal-In! 透明な開発日誌 · V2.6 · 新キャラ Karsa・七つの大罪の仮面＆フィナーレ公演",
    "title": "アップデート情報",
    "activeVersionPill": "VERSION 2.6 配信中",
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
      "label": "V2.6 更新",
      "sub": "Karsa＆七つの仮面",
      "footerTip": "Karsa の七つの大罪の仮面を操り、FP カウンター 20 到達でペナルティ無しのフィナーレ公演を開幕しよう！"
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "カード情報 V2.6",
      "sub": "新仮面7種 + 全23件",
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
    "badge": "最新リリース · V2.6",
    "subtitle": "新キャラクター Karsa（演劇芸術学科）・七つの大罪の仮面＆時間停止フィナーレ公演",
    "headline": "大型アップデート V2.6：新キャラ Karsa 参戦！7種の大罪フレーム＆フィナーレ公演開幕！",
    "summary": "V2.6 では人文学部演劇学科の新キャラ「Karsa」がついに実装！エス・超自我・自我のバランスを取りながら手札のルールを覆す七つの大罪の仮面を纏い、FP 達成でペナルティ無しの「フィナーレ公演」へ突入しよう！",
    "pillarHeader": "V2.6 アップデートの柱",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "新キャラ",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "新エキスパートキャラ Karsa（七つの大罪）",
        "desc": "演劇学科の6科目（23単位）・専用課題20種・ゲームルールを激変させる7つの大罪の仮面を搭載。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "フィナーレ",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "精神力動 FP ＆ フィナーレ公演",
        "desc": "FP 20到達（超自我+エス-自我）で時間外4行動のペナルティ無し公演が発動し、全必須課題へ成果を一斉解放！"
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "カード・UI",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "7仮面専用カード枠 ＆ モバイル最適化",
        "desc": "試合中は技術イラストを保ったまま仮面専用フレームに変化。右上の台本トレイと5枚手札もスマホ操作に対応。"
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "V2.5 基盤",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "V2.5 バランス調整 ＆ 8イベント継続",
        "desc": "カード17枚調整・倍率無制限・新キャンパスイベント8種・Pia 反応均等化・上部待機バッジも完全継承。"
      }
    ],
    "changesHeader": "V2.6 詳細変更リスト ＆ V2.5 アーカイブ：",
    "filterAllLabel": "すべて",
    "changes": [
      {
        "title": "新プレイアブルキャラ：Karsa（演劇芸術学科 · 七つの大罪）",
        "categoryKey": "FEATURE",
        "categoryLabel": "新キャラ",
        "desc": "手札の学習カードが21%（トリガー達成時35%）で七つの大罪の仮面を帯び、使用で仮面装着＆エス+1、無印カードで超自我+1、休憩・講義で自我+1を獲得します。"
      },
      {
        "title": "時間外の「フィナーレ公演」＆ 公演バー一斉解放",
        "categoryKey": "FEATURE",
        "categoryLabel": "主要システム",
        "desc": "FP カウンター 20 到達（または15日目まで）で通常時間を止めた4行動のフィナーレが開幕！デメリット完全無効の仮面を1つ選び、貯めた進捗と理解度を全必須課題へ一斉解放します。"
      },
      {
        "title": "7仮面カスタム枠・舞台台本トレイ ＆ モバイル最適化",
        "categoryKey": "UX",
        "categoryLabel": "UI・カード",
        "desc": "プレイ中は技術カードのイラストを活かした1:1大罪フレームを描画し、図鑑ではフルの動物仮面アートを表示。右側の台本トレイやGreed時の5枚手札間隔もスマホ画面に最適化しました。"
      },
      {
        "title": "新プレイアブルキャラ：Senja（映画学科 · Memoire）",
        "categoryKey": "FEATURE",
        "categoryLabel": "新キャラ",
        "desc": "5本フィルム＆3枠アルバムのアナログカメラで現在を撮影し、危機条件（ストレス10×2、やる気0×2、または同時発生）で輝く「ノスタルジア」から過去へ帰還（反芻4フェーズ発生）！高ストレス無効、レジリエンス（+1%進捗/+0.5%理解、上限+80%）、氷山（消耗毎+2固定）、ネガティブ思考カード5種を搭載。"
      },
      {
        "title": "新プレイアブルキャラ：Seruni（音楽専攻 · Magical Melody）",
        "categoryKey": "FEATURE",
        "categoryLabel": "新キャラ",
        "desc": "新固有パッシブ「サラスヴァティ」（音符+1層＆バースト+3層＝1周10層、ストレス連動で永続強化）、不発ゼロの7音階楽譜（約60%確率）、新規音種ごとの体力+1＆やる気+1、7音目で7→1即自動バースト（音符効果大幅UP）、完璧な音階、Si即興、二段階リサイタル（理解100＆250）を搭載！"
      },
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
        "name": "Mask of Wrath",
        "type": "NEW",
        "param": "Karsa 専用仮面（発動上昇：ストレス = 10）",
        "after": "恩恵：進捗2倍（+100%） · 負荷：ストレス上昇2倍 ＆ カード体力コスト +2（フィナーレ中無効）",
        "reason": "極限のストレス下で行き詰まりを一気に突破するハイリスク加速を提供します。"
      },
      {
        "name": "Mask of Pride",
        "type": "NEW",
        "param": "Karsa 専用仮面（発動上昇：課題提出直後）",
        "after": "恩恵：机1件のみ -> 進捗+20・理解+20・引き出し15%波及 · 負荷：引き直し不可・休憩悪化・2件以上でストレス+3",
        "reason": "単一課題への一点集中を高く評価し、机の上の散漫な並列作業に罰則を与えます。"
      },
      {
        "name": "Mask of Greed",
        "type": "NEW",
        "param": "Karsa 専用仮面（発動上昇：メンタル >= 8）",
        "after": "恩恵：手札5枚化 ＆ 理解度獲得2倍 · 負荷：休憩・引き直し禁止 ＆ 体力 4 固定",
        "reason": "回復手段を封じる代わりに豊富な手札選択肢と高速な理解度習得を解放します。"
      },
      {
        "name": "Mask of Sloth",
        "type": "NEW",
        "param": "Karsa 専用仮面（発動上昇：体力 <= 3）",
        "after": "恩恵：カードの体力消費 0 ＆ 休憩回復2倍 · 負荷：課題進捗の獲得量 -60%",
        "reason": "体力枯渇時にコスト無しで立て直せる安全弁として機能します。"
      },
      {
        "name": "Mask of Gluttony",
        "type": "NEW",
        "param": "Karsa 専用仮面（発動上昇：引き直し直後）",
        "after": "恩恵：1枚で最大3枚同時発動（残り2枚は山札へ保護） · 負荷：手札内の最大コスト・最大ストレス・最低メンタルが適用",
        "reason": "3枚分の成果を一瞬で叩き出す代わりに手札最重の代償を引き受けます。"
      },
      {
        "name": "Mask of Envy",
        "type": "NEW",
        "param": "Karsa 専用仮面（発動上昇：0%の課題がある）",
        "after": "恩恵：0-25%で進捗2倍、26-50%で+50% · 負荷：51-75%で0.5倍、75%超で0停止",
        "reason": "立ち上がりの追い上げを強力に後押ししつつ、終盤前の仮面切替を促します。"
      },
      {
        "name": "Mask of Lust",
        "type": "NEW",
        "param": "Karsa 専用仮面（発動上昇：全課題が机上）",
        "after": "恩恵：現在メンタル1につき進捗+15%＆理解+15% · 負荷：プレイ後に残存体力が即座に0になる",
        "reason": "高揚したメンタルを全エネルギー消費と引き換えの大出力へ変換します。"
      },
      {
        "name": "Memorabilia",
        "type": "REWORK",
        "param": "Senja専用ネガティブ思考カード（通常・反芻）",
        "after": "通常(20%)：やる気-3＆手札2回固定 · 反芻(100%)：永続記憶タグ（全カード3倍発動；ストレス>コストは呪い3倍＋使用後即消耗）",
        "reason": "ネガティブ記憶を呪いの祝福として刷新：高ストレス消耗時でも3倍の威力だけはしっかり発揮されます。"
      },
      {
        "name": "Claustrophobia",
        "type": "NEW",
        "param": "Senja専用ネガティブ思考カード（通常・反芻）",
        "after": "通常(20%)：次フェーズ安全な勉強カード1枚のみ · 反芻(100%)：閉鎖空間で手札の勉強札と誤謬カードがすべて消耗札へ",
        "reason": "重圧による注意の狭窄と息苦しい閉塞感を表現し、手札の誤謬カードにも公平に作用します。"
      },
      {
        "name": "Learned Helplessness",
        "type": "NEW",
        "param": "Senja専用ネガティブ思考カード（通常・反芻）",
        "after": "通常(20%)：体力3固定（2回） · 反芻(100%)：体力10＋強制1枚指定（逆らうと次フェーズ体力0）",
        "reason": "強制された流れに従うか、大きな代償を払ってでも抗うかの心理的葛藤を描きます。"
      },
      {
        "name": "Avoidant",
        "type": "ADJUST",
        "param": "Senja専用ネガティブ思考カード（通常・反芻）",
        "after": "通常(20%)：次フェーズ勉強カード0枚 · 反芻(100%)：机上の課題を引き出しへ戻し、ストレス+2＆通常課題最大2件の進捗-20減少（卒業制作は除外）",
        "reason": "回避行動による通常課題の進捗後退を-20へ強めつつ、卒業制作の進捗は保護して理不尽さをなくしました。"
      },
      {
        "name": "Titled",
        "type": "NEW",
        "param": "Senja専用ネガティブ思考カード（通常・反芻）",
        "after": "通常(20%)：カード特殊効果2回無効 · 反芻(100%)：5種の永続レッテル称号から1つを付与",
        "reason": "過去の心ないレッテルが反芻を通じて消えない傷跡（永続デバフ）として残る体験を再現しました。"
      },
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
