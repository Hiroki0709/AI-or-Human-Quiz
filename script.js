// === 名言データ ===
const quotes = [
  { text: "夢を持たない人間に未来はない。", author: "Human" },
  { text: "成功とは、失敗を恐れない勇気の別名である。", author: "Human" },
  { text: "風が語るとき、心は静かに答える。", author: "AI" },
  { text: "孤独は創造の母であり、絶望の父である。", author: "Human" },
  { text: "データの中にこそ、真実の呼吸がある。", author: "AI" },
  { text: "自分を信じることが、世界を変える最初の一歩だ。", author: "Human" },
  { text: "沈黙もまた、言葉の一部である。", author: "AI" },
  { text: "時間は過ぎ去るのではなく、私たちを通り抜けていく。", author: "AI" },
];

// === 一人プレイ ===
let singleIndex = 0;
let singleScore = 0;

function startSingle() {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("single-mode").classList.remove("hidden");

  // 状態リセット
  singleIndex = 0;
  singleScore = 0;

  // 回答ボタンを再表示（もし前回消されていたら）
  document.getElementById("single-choices").classList.remove("hidden");

  showSingleQuote();
}

function showSingleQuote() {
  if (singleIndex >= quotes.length) {
    document.getElementById("quote").textContent = `終了！正解数: ${singleScore}/${quotes.length}`;
    document.getElementById("single-score").textContent = "";
    // ボタンは消さず、再プレイできるようにする
    return;
  }
  const q = quotes[singleIndex];
  document.getElementById("quote").textContent = `「${q.text}」`;
  document.getElementById("single-score").textContent = `${singleIndex + 1} / ${quotes.length}`;
}

function answerSingle(ans) {
  if (quotes[singleIndex].author === ans) singleScore++;
  singleIndex++;
  showSingleQuote();
}

// === 対戦モード ===
let vsIndex = 0;
let p1Score = 0, p2Score = 0;
let turn = 1;

function startVS() {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("vs-mode").classList.remove("hidden");
  vsIndex = 0;
  p1Score = 0;
  p2Score = 0;
  turn = 1;

  // 再表示
  document.getElementById("vs-choices").classList.remove("hidden");

  showVSQuote();
}

function showVSQuote() {
  if (vsIndex >= quotes.length) {
    endVS();
    return;
  }
  const q = quotes[vsIndex];
  document.getElementById("vs-quote").textContent = `「${q.text}」`;
  document.getElementById("turn-indicator").textContent = `Player ${turn}の番！`;
}

function answerVS(ans) {
  if (quotes[vsIndex].author === ans) {
    if (turn === 1) p1Score++;
    else p2Score++;
  }
  document.getElementById("p1-score").textContent = p1Score;
  document.getElementById("p2-score").textContent = p2Score;

  turn = turn === 1 ? 2 : 1;
  vsIndex++;
  showVSQuote();
}

function endVS() {
  let result = "";
  if (p1Score > p2Score) result = "🎉 Player 1の勝ち！";
  else if (p2Score > p1Score) result = "🔥 Player 2の勝ち！";
  else result = "🤝 引き分け！";

  document.getElementById("vs-quote").textContent = result;
  document.getElementById("turn-indicator").textContent = "ゲーム終了！";
  // 次回のためにボタンは残す
}

function goHome() {
  document.querySelectorAll(".mode").forEach((m) => m.classList.add("hidden"));
  document.getElementById("home").classList.remove("hidden");
}
