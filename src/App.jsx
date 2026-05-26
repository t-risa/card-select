import { useState, useEffect } from "react";

const QUESTIONS = [
  {
    id: "money_mindset",
    emoji: "💭",
    question: "お金に対して、正直なところ…",
    options: [
      { value: "loss_averse", label: "損するのが一番嫌。1円でも無駄にしたくない", icon: "🛡️" },
      { value: "experience", label: "いい体験にはお金を使う。ケチって後悔したくない", icon: "✨" },
      { value: "future", label: "今より将来の自分のために使いたい", icon: "🌱" },
      { value: "impression", label: "ちょっとかっこよく見られたい気持ちもある", icon: "🌟" },
    ],
  },
  {
    id: "daily_life",
    emoji: "🛒",
    question: "ふだんの買い物、どれが一番リアル？",
    options: [
      { value: "convenience", label: "コンビニ・スーパー・チェーン飲食店が多い", icon: "🏪" },
      { value: "ec", label: "AmazonとかネットショッピングがメインのEC派", icon: "📦" },
      { value: "travel_eat", label: "外食・旅行に結構使ってる気がする", icon: "🍽️" },
      { value: "eco_system", label: "楽天やドコモなど特定のサービスに集中してる", icon: "🔗" },
    ],
  },
  {
    id: "travel_style",
    emoji: "✈️",
    question: "旅行といえば？",
    options: [
      { value: "domestic_casual", label: "国内をのんびり。旅先でいい宿に泊まりたい", icon: "🏯" },
      { value: "overseas_free", label: "海外にもいく。でもホテルよりフライトが好き", icon: "🌏" },
      { value: "hotel_lover", label: "ホテルにこだわる。いい部屋に泊まることが旅の目的", icon: "🛎️" },
      { value: "not_much", label: "そんなに旅行しない。日常の方が大事", icon: "🏠" },
    ],
  },
  {
    id: "card_feel",
    emoji: "💳",
    question: "カードに求めるもの、ぶっちゃけは？",
    options: [
      { value: "tool", label: "ただのツール。ポイントが貯まればそれでいい", icon: "⚙️" },
      { value: "self_expression", label: "少し自分らしさを出せるものがいい", icon: "🎨" },
      { value: "status", label: "出したときに一目置かれるものがほしい", icon: "💎" },
      { value: "simple", label: "難しいことを考えたくない。シンプルが一番", icon: "😌" },
    ],
  },
  {
    id: "time_horizon",
    emoji: "⏳",
    question: "カードを選ぶなら、どっちの視点で選びたい？",
    options: [
      { value: "now", label: "今すぐお得なものがいい。先のことは先で考える", icon: "⚡" },
      { value: "grow", label: "使い続けることで育てたい。10年後も使えるもの", icon: "🌳" },
    ],
  },
  {
    id: "partner",
    emoji: "👥",
    question: "カードの恩恵、誰のために使いたい？",
    options: [
      { value: "self", label: "自分だけが得できれば十分", icon: "🙋" },
      { value: "couple", label: "パートナーや彼女・彼氏と一緒に使いたい", icon: "💑" },
      { value: "family", label: "将来的に家族カードも使う想定", icon: "👨‍👩‍👧" },
    ],
  },
];

const CARDS = [
  {
    id: "smbc_nl",
    name: "三井住友カード NL",
    category: "年会費無料",
    fee: "永年無料",
    highlight: "コンビニ・マクドナルドで最大7%還元",
    color: "#1A5276",
    emoji: "🏪",
    tag: "コスパ王",
    desc: "損したくない人のための最強の一枚。コンビニをよく使うなら圧倒的にお得。",
    scores: {
      money_mindset: { loss_averse: 5, future: 3, experience: 2, impression: 1 },
      daily_life: { convenience: 5, ec: 2, travel_eat: 1, eco_system: 2 },
      travel_style: { not_much: 4, domestic_casual: 2, hotel_lover: 1, overseas_free: 1 },
      card_feel: { tool: 5, simple: 4, self_expression: 1, status: 0 },
      time_horizon: { now: 4, grow: 2 },
      partner: { self: 3, couple: 3, family: 2 },
    },
  },
  {
    id: "jcbw",
    name: "JCB CARD W",
    category: "年会費無料",
    fee: "永年無料（39歳以下）",
    highlight: "Amazon・スタバで超高還元",
    color: "#1B7A34",
    emoji: "📦",
    tag: "EC派の相棒",
    desc: "ネットショッピング中心の生活なら這これ一択。スターバックスなら10%超還元も。",
    scores: {
      money_mindset: { loss_averse: 4, future: 3, experience: 3, impression: 1 },
      daily_life: { ec: 5, convenience: 2, travel_eat: 2, eco_system: 1 },
      travel_style: { not_much: 3, domestic_casual: 2, overseas_free: 2, hotel_lover: 1 },
      card_feel: { tool: 4, simple: 4, self_expression: 2, status: 0 },
      time_horizon: { now: 4, grow: 3 },
      partner: { self: 3, couple: 2, family: 2 },
    },
  },
  {
    id: "rakuten",
    name: "楽天カード",
    category: "年会費無料",
    fee: "永年無料",
    highlight: "楽天市場で3〜最大17%還元",
    color: "#BF0000",
    emoji: "🔗",
    tag: "楽天経済圏の王",
    desc: "楽天をよく使うなら迷わずこれ。エコシステムに乗り切るとポイントがどんどん膨らむ。",
    scores: {
      money_mindset: { loss_averse: 4, future: 3, experience: 2, impression: 1 },
      daily_life: { eco_system: 5, ec: 3, convenience: 2, travel_eat: 2 },
      travel_style: { not_much: 3, domestic_casual: 2, overseas_free: 2, hotel_lover: 1 },
      card_feel: { tool: 5, simple: 4, self_expression: 1, status: 0 },
      time_horizon: { now: 5, grow: 2 },
      partner: { self: 2, couple: 3, family: 4 },
    },
  },
  {
    id: "smbc_gold",
    name: "三井住友ゴールド NL",
    category: "コスパゴールド",
    fee: "年100万利用で永年無料",
    highlight: "ゴールドカード＋空港ラウンジ＋ボーナス1万pt",
    color: "#7D6608",
    emoji: "🌳",
    tag: "育てるゴールド",
    desc: "今は5,500円だが年100万達成で一生無料のゴールドカード。20代のうちに育てておく最適解。",
    scores: {
      money_mindset: { future: 5, loss_averse: 3, experience: 3, impression: 3 },
      daily_life: { convenience: 4, ec: 3, travel_eat: 3, eco_system: 2 },
      travel_style: { domestic_casual: 4, overseas_free: 3, not_much: 2, hotel_lover: 2 },
      card_feel: { self_expression: 3, tool: 3, status: 3, simple: 2 },
      time_horizon: { grow: 5, now: 2 },
      partner: { family: 4, couple: 4, self: 2 },
    },
  },
  {
    id: "epos_gold",
    name: "エポスゴールド",
    category: "コスパゴールド",
    fee: "招待で永年無料",
    highlight: "選べる3ショップでポイント3倍",
    color: "#884EA0",
    emoji: "🎨",
    tag: "自分仕様にカスタム",
    desc: "自分がよく使う店を3つ選んでそこだけ高還元にできる。生活スタイルが固まってる人向き。",
    scores: {
      money_mindset: { future: 4, loss_averse: 3, experience: 3, impression: 2 },
      daily_life: { convenience: 3, eco_system: 4, ec: 3, travel_eat: 3 },
      travel_style: { domestic_casual: 3, not_much: 3, overseas_free: 2, hotel_lover: 2 },
      card_feel: { self_expression: 5, tool: 3, simple: 2, status: 2 },
      time_horizon: { grow: 4, now: 3 },
      partner: { family: 5, couple: 4, self: 2 },
    },
  },
  {
    id: "jcb_extage",
    name: "JCB GOLD EXTAGE",
    category: "20代限定ゴールド",
    fee: "3,300円（初年無料）",
    highlight: "20代限定・空港ラウンジ付きゴールド",
    color: "#1A5276",
    emoji: "💎",
    tag: "20代専用ゴールド",
    desc: "20代しか持てないゴールドカード。低コストでラウンジ体験・旅行保険・ステータスが手に入る。",
    scores: {
      money_mindset: { impression: 4, experience: 4, future: 3, loss_averse: 2 },
      daily_life: { travel_eat: 4, ec: 3, convenience: 2, eco_system: 2 },
      travel_style: { overseas_free: 4, domestic_casual: 4, hotel_lover: 3, not_much: 1 },
      card_feel: { status: 4, self_expression: 3, tool: 2, simple: 1 },
      time_horizon: { grow: 4, now: 3 },
      partner: { couple: 3, self: 3, family: 2 },
    },
  },
  {
    id: "amex_green",
    name: "アメックス グリーン",
    category: "ステータス系",
    fee: "16,500円",
    highlight: "グルメ特典・スマホ補償・ブランド感",
    color: "#1E8449",
    emoji: "🌟",
    tag: "大人の入口",
    desc: "「カードで自分を語りたい」人のための一枚。ブランド感とグルメ優待が同時に手に入る社会人の第一歩。",
    scores: {
      money_mindset: { impression: 5, experience: 4, future: 2, loss_averse: 1 },
      daily_life: { travel_eat: 5, ec: 2, convenience: 1, eco_system: 1 },
      travel_style: { domestic_casual: 3, overseas_free: 3, hotel_lover: 2, not_much: 1 },
      card_feel: { status: 5, self_expression: 4, tool: 1, simple: 0 },
      time_horizon: { now: 3, grow: 3 },
      partner: { couple: 4, self: 3, family: 2 },
    },
  },
  {
    id: "hilton_general",
    name: "ヒルトン・オナーズ アメックス",
    category: "ホテル特化",
    fee: "16,500円",
    highlight: "ゴールドステータス自動付帯・朝食2名無料",
    color: "#1A3A6B",
    emoji: "🛎️",
    tag: "ホテラー御用達",
    desc: "ヒルトンが好きなら年会費の元が異常なほど取れる。朝食2名無料だけで2泊で回収できる設計。",
    scores: {
      money_mindset: { experience: 5, impression: 4, loss_averse: 2, future: 2 },
      daily_life: { travel_eat: 5, convenience: 1, ec: 1, eco_system: 1 },
      travel_style: { hotel_lover: 6, domestic_casual: 3, overseas_free: 3, not_much: 0 },
      card_feel: { status: 4, self_expression: 3, tool: 2, simple: 1 },
      time_horizon: { now: 4, grow: 3 },
      partner: { couple: 5, family: 4, self: 2 },
    },
  },
  {
    id: "amex_gold_pref",
    name: "アメックス ゴールド・プリファード",
    category: "プレミアム総合",
    fee: "39,600円",
    highlight: "ラウンジ・マイル移行・グルメ・無料宿泊",
    color: "#7B6000",
    emoji: "✈️",
    tag: "全方位プレミアム",
    desc: "旅行・グルメ・ポイント全部本気でやりたい人向け。年会費は高いが特典で確実に回収できる。",
    scores: {
      money_mindset: { experience: 5, impression: 5, future: 3, loss_averse: 1 },
      daily_life: { travel_eat: 5, ec: 3, convenience: 2, eco_system: 1 },
      travel_style: { overseas_free: 5, domestic_casual: 4, hotel_lover: 4, not_much: 0 },
      card_feel: { status: 5, self_expression: 4, tool: 2, simple: 0 },
      time_horizon: { now: 3, grow: 4 },
      partner: { couple: 5, family: 4, self: 2 },
    },
  },
];

function calcScores(answers) {
  return CARDS.map((card) => {
    let total = 0;
    for (const [qId, val] of Object.entries(answers)) {
      const qScores = card.scores[qId];
      if (qScores && qScores[val] !== undefined) {
        total += qScores[val];
      }
    }
    return { ...card, totalScore: total };
  }).sort((a, b) => b.totalScore - a.totalScore);
}

export default function App() {
  const [step, setStep] = useState("intro"); // intro | quiz | result
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [results, setResults] = useState([]);
  const [animIn, setAnimIn] = useState(true);

  const q = QUESTIONS[current];
  const progress = ((current) / QUESTIONS.length) * 100;

  function handleOption(val) {
    setSelected(val);
    setTimeout(() => {
      const newAnswers = { ...answers, [q.id]: val };
      setAnswers(newAnswers);
      setSelected(null);
      setAnimIn(false);
      setTimeout(() => {
        if (current + 1 < QUESTIONS.length) {
          setCurrent(current + 1);
          setAnimIn(true);
        } else {
          const sorted = calcScores(newAnswers);
          setResults(sorted);
          setStep("result");
          setAnimIn(true);
        }
      }, 200);
    }, 300);
  }

  function restart() {
    setAnswers({});
    setCurrent(0);
    setSelected(null);
    setStep("intro");
    setAnimIn(true);
  }

  if (step === "intro") {
    return (
      <div style={styles.root}>
        <div style={styles.noise} />
        <div style={{ ...styles.centered, maxWidth: 520 }}>
          <div style={styles.introTag}>💳 CARD × VALUES</div>
          <h1 style={styles.introTitle}>あなたに合うカードは<br />スペックじゃなくて<br /><span style={styles.accent}>価値観</span>が決める。</h1>
          <p style={styles.introSub}>6つの質問に答えるだけ。条件や数字じゃなく、あなたのライフスタイルと考え方から最適なカードを提案します。</p>
          <button style={styles.startBtn} onClick={() => { setStep("quiz"); setAnimIn(true); }}>
            診断スタート →
          </button>
          <p style={styles.introNote}>所要時間：約1分 ・ 20代・年収300〜600万円帯向け</p>
        </div>
      </div>
    );
  }

  if (step === "quiz") {
    return (
      <div style={styles.root}>
        <div style={styles.noise} />
        {/* Progress */}
        <div style={styles.progressWrap}>
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }} />
          </div>
          <span style={styles.progressLabel}>{current + 1} / {QUESTIONS.length}</span>
        </div>

        <div style={{ ...styles.quizCard, opacity: animIn ? 1 : 0, transform: animIn ? "translateY(0)" : "translateY(12px)", transition: "all 0.25s ease" }}>
          <div style={styles.qEmoji}>{q.emoji}</div>
          <h2 style={styles.qText}>{q.question}</h2>
          <div style={styles.optionsGrid}>
            {q.options.map((opt) => (
              <button
                key={opt.value}
                style={{
                  ...styles.optBtn,
                  ...(selected === opt.value ? styles.optBtnSelected : {}),
                }}
                onClick={() => handleOption(opt.value)}
              >
                <span style={styles.optIcon}>{opt.icon}</span>
                <span style={styles.optLabel}>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === "result") {
    const top = results[0];
    const runners = results.slice(1, 3);
    return (
      <div style={styles.root}>
        <div style={styles.noise} />
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "2rem 1rem" }}>
          <div style={styles.resultHeader}>
            <div style={styles.resultTag}>診断結果</div>
            <h2 style={styles.resultTitle}>あなたにぴったりの<br />カードはこれです</h2>
          </div>

          {/* Top pick */}
          <div style={{ ...styles.topCard, background: top.color }}>
            <div style={styles.topBadge}>{top.tag}</div>
            <div style={styles.topEmoji}>{top.emoji}</div>
            <div style={styles.topCategory}>{top.category}</div>
            <div style={styles.topName}>{top.name}</div>
            <div style={styles.topFee}>年会費：{top.fee}</div>
            <div style={styles.topHighlight}>{top.highlight}</div>
            <div style={styles.topDivider} />
            <div style={styles.topDesc}>{top.desc}</div>
          </div>

          {/* Runners */}
          <div style={styles.runnersLabel}>次点のおすすめ</div>
          <div style={styles.runnersGrid}>
            {runners.map((card) => (
              <div key={card.id} style={styles.runnerCard}>
                <div style={{ ...styles.runnerBar, background: card.color }} />
                <div style={styles.runnerEmoji}>{card.emoji}</div>
                <div style={styles.runnerName}>{card.name}</div>
                <div style={styles.runnerTag}>{card.tag}</div>
                <div style={styles.runnerFee}>{card.fee}</div>
                <div style={styles.runnerDesc}>{card.desc}</div>
              </div>
            ))}
          </div>

          <button style={styles.retryBtn} onClick={restart}>もう一度やり直す</button>
        </div>
      </div>
    );
  }
}

const styles = {
  root: {
    minHeight: "100vh",
    background: "#0F0F12",
    color: "#F0EEE8",
    fontFamily: "'Hiragino Kaku Gothic ProN', 'Noto Sans JP', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  noise: {
    position: "fixed",
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
    opacity: 0.5,
    pointerEvents: "none",
    zIndex: 0,
  },
  centered: {
    position: "relative",
    zIndex: 1,
    margin: "0 auto",
    padding: "3rem 1.5rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    minHeight: "100vh",
    justifyContent: "center",
  },
  introTag: {
    fontSize: 11,
    letterSpacing: "0.2em",
    color: "#B8A97A",
    marginBottom: "1.5rem",
    fontWeight: 600,
  },
  introTitle: {
    fontSize: "clamp(28px, 6vw, 42px)",
    fontWeight: 700,
    lineHeight: 1.3,
    margin: "0 0 1.5rem",
    letterSpacing: "-0.01em",
  },
  accent: {
    color: "#D4AC4A",
    fontStyle: "italic",
  },
  introSub: {
    fontSize: 15,
    color: "#A09884",
    lineHeight: 1.8,
    maxWidth: 380,
    margin: "0 0 2.5rem",
  },
  startBtn: {
    background: "#D4AC4A",
    color: "#0F0F12",
    border: "none",
    borderRadius: 2,
    padding: "1rem 2.5rem",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.05em",
    fontFamily: "inherit",
    transition: "opacity 0.15s",
  },
  introNote: {
    fontSize: 12,
    color: "#5A574E",
    marginTop: "1.2rem",
  },
  progressWrap: {
    position: "relative",
    zIndex: 1,
    padding: "1.5rem 1.5rem 0",
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    maxWidth: 560,
    margin: "0 auto",
  },
  progressBar: {
    flex: 1,
    height: 2,
    background: "#2A2820",
    borderRadius: 99,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "#D4AC4A",
    transition: "width 0.4s ease",
  },
  progressLabel: {
    fontSize: 12,
    color: "#5A574E",
    flexShrink: 0,
    fontVariantNumeric: "tabular-nums",
  },
  quizCard: {
    position: "relative",
    zIndex: 1,
    maxWidth: 560,
    margin: "0 auto",
    padding: "2rem 1.5rem 3rem",
  },
  qEmoji: {
    fontSize: 32,
    marginBottom: "1rem",
  },
  qText: {
    fontSize: "clamp(18px, 4vw, 24px)",
    fontWeight: 700,
    lineHeight: 1.5,
    margin: "0 0 2rem",
    letterSpacing: "-0.01em",
  },
  optionsGrid: {
    display: "grid",
    gap: "0.75rem",
  },
  optBtn: {
    display: "flex",
    alignItems: "center",
    gap: "0.9rem",
    background: "#1A1A1E",
    border: "1px solid #2E2C26",
    borderRadius: 4,
    padding: "1rem 1.2rem",
    cursor: "pointer",
    textAlign: "left",
    fontFamily: "inherit",
    color: "#D8D4C8",
    fontSize: 14,
    lineHeight: 1.5,
    transition: "all 0.15s",
  },
  optBtnSelected: {
    background: "#2A2418",
    borderColor: "#D4AC4A",
    color: "#F0EEE8",
  },
  optIcon: {
    fontSize: 22,
    flexShrink: 0,
  },
  optLabel: {
    flex: 1,
  },
  resultHeader: {
    textAlign: "center",
    marginBottom: "2rem",
  },
  resultTag: {
    fontSize: 11,
    letterSpacing: "0.2em",
    color: "#B8A97A",
    marginBottom: "0.8rem",
    fontWeight: 600,
  },
  resultTitle: {
    fontSize: "clamp(22px, 5vw, 30px)",
    fontWeight: 700,
    lineHeight: 1.4,
    margin: 0,
  },
  topCard: {
    borderRadius: 6,
    padding: "2rem",
    marginBottom: "1.5rem",
    position: "relative",
    overflow: "hidden",
  },
  topBadge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.15)",
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.1em",
    padding: "3px 10px",
    borderRadius: 99,
    marginBottom: "1rem",
  },
  topEmoji: {
    fontSize: 36,
    marginBottom: "0.5rem",
  },
  topCategory: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    letterSpacing: "0.1em",
    marginBottom: "0.3rem",
  },
  topName: {
    fontSize: 24,
    fontWeight: 700,
    color: "#fff",
    marginBottom: "0.4rem",
  },
  topFee: {
    fontSize: 13,
    color: "rgba(255,255,255,0.75)",
    marginBottom: "0.5rem",
  },
  topHighlight: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    fontWeight: 600,
    background: "rgba(0,0,0,0.2)",
    borderRadius: 3,
    padding: "0.4rem 0.8rem",
    display: "inline-block",
  },
  topDivider: {
    height: 1,
    background: "rgba(255,255,255,0.15)",
    margin: "1.2rem 0",
  },
  topDesc: {
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
    lineHeight: 1.7,
  },
  runnersLabel: {
    fontSize: 11,
    letterSpacing: "0.15em",
    color: "#5A574E",
    marginBottom: "0.75rem",
    fontWeight: 600,
  },
  runnersGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "0.75rem",
    marginBottom: "2rem",
  },
  runnerCard: {
    background: "#1A1A1E",
    border: "1px solid #2E2C26",
    borderRadius: 6,
    padding: "1rem",
    position: "relative",
    overflow: "hidden",
  },
  runnerBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  runnerEmoji: {
    fontSize: 22,
    marginBottom: "0.4rem",
    marginTop: "0.3rem",
  },
  runnerName: {
    fontSize: 13,
    fontWeight: 700,
    color: "#F0EEE8",
    marginBottom: "0.2rem",
    lineHeight: 1.3,
  },
  runnerTag: {
    fontSize: 10,
    color: "#B8A97A",
    fontWeight: 600,
    letterSpacing: "0.05em",
    marginBottom: "0.4rem",
  },
  runnerFee: {
    fontSize: 11,
    color: "#5A574E",
    marginBottom: "0.5rem",
  },
  runnerDesc: {
    fontSize: 11,
    color: "#7A7668",
    lineHeight: 1.6,
  },
  retryBtn: {
    width: "100%",
    background: "transparent",
    border: "1px solid #2E2C26",
    borderRadius: 4,
    padding: "0.9rem",
    color: "#7A7668",
    fontSize: 14,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "border-color 0.15s",
  },
};
