// ----------------------
// Partごとの単語データ
// ----------------------
const partWords = {
  1: {
    1: [
    { en: "네", jp: "はい" },
    { en: "예의", jp: "礼儀" },
    { en: "오이", jp: "きゅうり" },
    { en: "왜", jp: "なぜ" },
    { en: "우유", jp: "牛乳" },
    { en: "위", jp: "上" },
    { en: "유아", jp: "幼児" }
    ],

     2: [
  { en: "과자", jp: "菓子" },
  { en: "교과서", jp: "教科書" },
  { en: "뉴스", jp: "ニュース" },
  { en: "도로", jp: "道路" },
  { en: "모자", jp: "帽子" },
  { en: "무료", jp: "無料" },
  { en: "바지", jp: "ズボン" },
  { en: "수도", jp: "首都" },
  { en: "사과", jp: "リンゴ" },
  { en: "시계", jp: "時計" },
  { en: "아버지", jp: "父、お父さん" },
  { en: "어머니", jp: "母、お母さん" },
  { en: "아시아", jp: "アジア" },
  { en: "여자", jp: "女" },
  { en: "고기", jp: "肉" },
  { en: "신발", jp: "靴" },
  { en: "노래", jp: "歌" }
],
// 第１２章
    8: [
    { en: "걸다", jp: "(電話を)かける" },
    { en: "계획", jp: "計画" },
    { en: "넣다", jp: "入れる" },
    { en: "닦다", jp: "磨く" },
    { en: "여행하다", jp: "旅行する" },
    { en: "우선", jp: "まず" },
    { en: "잠시", jp: "しばらく" },
    { en: "제주도", jp: "済州道" },
    { en: "준비하다", jp: "準備する" },
    { en: "책상", jp: "机" },
    { en: "컴퓨터", jp: "パソコン" },
    { en: "후", jp: "後" },
  ],
// 第９章の単語
  5: [
    { en: "공부하다", jp: "勉強する" },
    { en: "꼭", jp: "必ず" },
    { en: "내일", jp: "明日" },
    { en: "놓다", jp: "置く" },
    { en: "다니다", jp: "通う" },
    { en: "다음", jp: "次" },
    { en: "들다", jp: "手に持つ" },
    { en: "멀다", jp: "遠い" },
    { en: "비행기", jp: "飛行機" },
    { en: "살", jp: "歳" },
    { en: "수업", jp: "授業" },
    { en: "수요일", jp: "水曜日" },
    { en: "숙제", jp: "宿題" },
    { en: "쉬다", jp: "休む" },
    { en: "시작하다", jp: "始める" },
    { en: "시험", jp: "試験" },
    { en: "알다", jp: "知る" },
    { en: "어제", jp: "昨日" },
    { en: "언제", jp: "いつ" },
    { en: "오늘", jp: "今日" },
    { en: "요일", jp: "曜日" },
    { en: "의미", jp: "意味" },
    { en: "이번", jp: "今度" },
    { en: "주말", jp: "週末" },
    { en: "타다", jp: "乗る" },
  ],
// 第１０章の単語
  6: [
    { en: "가족", jp: "家族" },
    { en: "겨울", jp: "冬" },
    { en: "계시다", jp: "いらっしゃる" },
    { en: "공부", jp: "勉強" },
    { en: "길다", jp: "長い" },
    { en: "누나", jp: "姉(男性から)" },
    { en: "님", jp: "様" },
    { en: "동생", jp: "弟、妹" },
    { en: "드시다", jp: "召し上がる" },
    { en: "맵다", jp: "辛い" },
    { en: "방", jp: "部屋" },
    { en: "방학", jp: "(学校などの)休み" },
    { en: "복숭아", jp: "桃" },
    { en: "부모", jp: "両親" },
    { en: "살다", jp: "住む" },
    { en: "생각", jp: "考え、思い" },
    { en: "수박", jp: "スイカ" },
    { en: "싸다", jp: "安い" },
    { en: "어렵다", jp: "難しい" },
    { en: "언니", jp: "姉(女性からの)" },
    { en: "여름", jp: "夏" },
    { en: "연락", jp: "連絡" },
    { en: "오빠", jp: "兄(女性からの)" },
    { en: "자다", jp: "寝る" },
    { en: "자주", jp: "頻繁に" },
    { en: "작다", jp: "小さい" },
    { en: "재미있다", jp: "面白い" },
    { en: "전화하다", jp: "電話する" },
    { en: "조용하다", jp: "静かだ" },
    { en: "주무시다", jp: "お休みになる(尊敬)" },
    { en: "크다", jp: "大きい" },
    { en: "할아버지", jp: "おじいさん" },
    { en: "형", jp: "兄(男性からの)" },
    { en: "힘들다", jp: "つらい、大変だ" },
  ],
// 第１１章の単語
      7: [
    { en: "가구", jp: "家具" },
    { en: "가볍다", jp: "軽い" },
    { en: "괜찮다", jp: "大丈夫だ" },
    { en: "국밥", jp: "クッパ" },
    { en: "내리다", jp: "降る(雨)" },
    { en: "담그다", jp: "漬けた" },
    { en: "또", jp: "また" },
    { en: "만나다", jp: "会う" },
    { en: "많다", jp: "多い" },
    { en: "바꾸다", jp: "変える" },
    { en: "바람", jp: "風" },
    { en: "바쁘다", jp: "忙しい" },
    { en: "부산", jp: "釜山(地名)" },
    { en: "비", jp: "雨" },
    { en: "서울", jp: "ソウル(地名)" },
    { en: "쇼핑", jp: "ショッピング" },
    { en: "유명하다", jp: "有名だ" },
    { en: "일하다", jp: "働く" },
    { en: "재미없다", jp: "面白くない" },
    { en: "차다", jp: "冷たい" },
    { en: "튼튼하다", jp: "丈夫だ" },
    { en: "휴대폰", jp: "携帯電話" },
  ],
// 第７章
      3: [
    { en: "가다", jp: "行く" },
    { en: "공원", jp: "公園" },
    { en: "교실", jp: "教室" },
    { en: "대학교", jp: "大学" },
    { en: "도서관", jp: "図書館" },
    { en: "만들다", jp: "作る" },
    { en: "매점", jp: "売店" },
    { en: "먹다", jp: "食べる" },
    { en: "몇", jp: "何、いくつの( 名詞の前に置いて修飾する語（数詞)：何時ですか)" },
    { en: "아래", jp: "下" },
    { en: "병원", jp: "病院" },
    { en: "서점", jp: "本屋" },
    { en: "쓰다", jp: "書く" },
    { en: "앉다", jp: "座る" },
    { en: "앞", jp: "前" },
    { en: "없다", jp: "ない、いない" },
    { en: "옆", jp: "隣、横" },
    { en: "오다", jp: "来る" },
    { en: "오른쪽", jp: "右側" },
    { en: "왼쪽", jp: "左側" },
    { en: "원", jp: "ウォン" },
    { en: "의자", jp: "椅子" },
    { en: "읽다", jp: "読む" },
    { en: "있다", jp: "ある、いる" },
    { en: "자전거", jp: "自転車" },
    { en: "전화", jp: "電話" },
    { en: "주다", jp: "あげる、くれる" },
    { en: "학생회관", jp: "学生会館" },
    { en: "호텔", jp: "ホテル" },
    { en: "회사", jp: "会社" },
  ],
// 第八章
    4: [
    { en: "강아지", jp: "子犬" },
    { en: "같이", jp: "一緒に" },
    { en: "고프다", jp: "空腹だ" },
    { en: "김치", jp: "キムチ" },
    { en: "냉면", jp: "冷麺" },
    { en: "놀다", jp: "遊ぶ" },
    { en: "닫다", jp: "閉める" },
    { en: "맛", jp: "味" },
    { en: "무슨", jp: "何の、どんな(名詞を直接置き換える語：何色ですか)" },
    { en: "반찬", jp: "おかず" },
    { en: "배우다", jp: "習う、学ぶ" },
    { en: "불고기", jp: "プルコギ" },
    { en: "사다", jp: "買う" },
    { en: "산책", jp: "散策" },
    { en: "식당", jp: "食堂" },
    { en: "싫어하다", jp: "嫌いだ" },
    { en: "아주", jp: "とても" },
    { en: "아침", jp: "朝、朝ごはん" },
    { en: "예쁘다", jp: "綺麗だ" },
    { en: "운동장", jp: "運動場" },
    { en: "음식", jp: "食べ物" },
    { en: "입다", jp: "着る" },
    { en: "저녁", jp: "夕方、夕食" },
    { en: "점심", jp: "昼、昼食" },
    { en: "좋아하다", jp: "好きだ" },
    { en: "하다", jp: "する" },
    { en: "한국요리", jp: "韓国料理" }
  ],
},

2: {
  1: [
  { en: "안녕하세요", jp: "こんにちは" },
  { en: "안녕하십니까", jp: "こんにちは" },
  { en: "안녕히 가세요", jp: "さようなら(見送る人)" },
  { en: "안녕히 계세요", jp: "さようなら(去る人)" },
  { en: "또 만나요", jp: "また会いましょう" },
  { en: "감사합니다", jp: "ありがとうございます" },
  { en: "고맙습니다", jp: "ありがとうございます" },
  { en: "미안해요", jp: "ごめんなさい" },
  { en: "죄송합니다", jp: "申し訳ありません" },
  { en: "괜찮아요", jp: "だいじょうぶです" },
  { en: "실례합니다", jp: "失礼します" },
  { en: "처음 뵙겠습니다", jp: "初めまして" },
  { en: "만나서 반갑습니다", jp: "お会いできてうれしいです" },
  { en: "수고하셨습니다", jp: "お疲れさまでした" },
  { en: "많이 드세요", jp: "たくさん召し上がってください" },
  { en: "잘 먹겠습니다", jp: "いただきます" },
  { en: "잘 먹었습니다", jp: "ごちそうさまでした" },
  { en: "잘 부탁드립니다", jp: "よろしくお願いします" },
  { en: "축하합니다", jp: "おめでとうございます" },
  { en: "안녕히 주무세요", jp: "おやすみなさい" },
  { en: "오랜만이에요", jp: "お久しぶりです" },
  { en: "다녀오겠습니다", jp: "行ってきます" },
  { en: "다녀왔습니다", jp: "ただいま" }
],

},

  3: {
  1: [
    { 
      en: "번호", 
      jp: "番号",
      choices: ["番号", "病院", "北側", "学校"]  // ★固定選択肢
    },
    { 
      en: "병원", 
      jp: "病院",
      choices: ["病院", "番号", "友達", "時間"] 
    },
  ],
},

  
  4: { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] }
};

let quizList = [];
let currentIndex = 0;
let correctCount = 0;
let timer;
let timeLeft = 0;
let words = [];

let selectedPart;
let selectedWeek;

// ----------------------
// スタート
// ----------------------

function startQuiz() {
  const mode = document.getElementById("mode").value;
  const count = Number(document.getElementById("questionCount").value);
  const limit = Number(document.getElementById("timeLimit").value);

  timeLeft = limit;

  quizList = shuffle(words).slice(0, count);
  currentIndex = 0;
  correctCount = 0;

  document.getElementById("settingsArea").style.display = "none";
  document.getElementById("quizArea").style.display = "block";
  document.getElementById("progressArea").style.display = "block";

  document.getElementById("totalNum").textContent = count;

  showQuestion(mode);
  startTimer();
}

// ----------------------
// タイマー
// ----------------------
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = `残り時間: ${timeLeft}秒`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion(false);
    }
  }, 1000);
}

// ----------------------
// 問題表示（付箋対応）
// ----------------------
function showQuestion(mode) {
  const q = quizList[currentIndex];

  document.getElementById("nowNum").textContent = currentIndex + 1;

  const questionText = mode === "en_to_jp" ? q.en : q.jp;
  const correctAnswer = mode === "en_to_jp" ? q.jp : q.en;

  const wrongList = JSON.parse(localStorage.getItem("wrongWords") || "[]");
  const isWrongBefore = wrongList.includes(q.en);

  const questionBox = document.getElementById("question");

  // ★ 質問＋手動付箋ボタン＋付箋アイコン
  questionBox.innerHTML = `
    <span class="question-main">${questionText}</span>
    ${isWrongBefore ? '<span class="fusen">📌</span>' : ''}
    <button id="toggleFusenBtn" class="toggle-fusen-btn">
      ${isWrongBefore ? '付箋を外す' : '付箋をつける'}
    </button>
  `;

  // ★ 手動付箋 ON/OFF
// ★ 手動付箋 ON/OFF
const toggleBtn = document.getElementById("toggleFusenBtn");
toggleBtn.onclick = () => {
  const list = JSON.parse(localStorage.getItem("wrongWords") || "[]");
  const idx = list.indexOf(q.en);

  if (idx === -1) {
    list.push(q.en);
  } else {
    list.splice(idx, 1);
  }

  localStorage.setItem("wrongWords", JSON.stringify(list));

  // ★ 質問部分だけ更新（選択肢は再生成しない）
  const isWrongNow = list.includes(q.en);
  questionBox.innerHTML = `
    <span class="question-main">${questionText}</span>
    ${isWrongNow ? '<span class="fusen">📌</span>' : ''}
    <button id="toggleFusenBtn" class="toggle-fusen-btn">
      ${isWrongNow ? '付箋を外す' : '付箋をつける'}
    </button>
  `;

  // ★ ボタンのイベントを再付与
  document.getElementById("toggleFusenBtn").onclick = toggleBtn.onclick;
};

  // ★ 選択肢生成（あなたの元コードをそのまま利用）
  let choices;

  if (selectedPart === 3 && q.choices) {
    choices = q.choices.slice();
  } else {
    choices = [correctAnswer];

    while (choices.length < 4) {
      const rand = words[Math.floor(Math.random() * words.length)];
      const option = mode === "en_to_jp" ? rand.jp : rand.en;

      if (!choices.includes(option)) {
        choices.push(option);
      }
    }

    choices = shuffle(choices);
  }

  const choicesArea = document.getElementById("choices");
  choicesArea.innerHTML = "";

  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.onclick = () => nextQuestion(choice === correctAnswer);
    choicesArea.appendChild(btn);
  });
}

// ----------------------
// 次の問題（正誤保存）
// ----------------------
function nextQuestion(isCorrect) {
  clearInterval(timer);

  const judge = document.getElementById("judge");

  if (isCorrect) {
    correctCount++;
    judge.textContent = "〇";
    judge.className = "correct show";
  } else {
    judge.textContent = "×";
    judge.className = "wrong show";
  }

  const wordStatus = JSON.parse(localStorage.getItem("wordStatus") || "{}");
  const q = quizList[currentIndex];
  wordStatus[q.en] = isCorrect;
  localStorage.setItem("wordStatus", JSON.stringify(wordStatus));

  document.getElementById("nextBtn").style.display = "block";
}

function goNext() {
  document.getElementById("nextBtn").style.display = "none";

  const judge = document.getElementById("judge");
  judge.textContent = "";
  judge.className = "";

  currentIndex++;

  if (currentIndex >= quizList.length) {
    showResult();
  } else {
    timeLeft = Number(document.getElementById("timeLimit").value);
    showQuestion(document.getElementById("mode").value);
    startTimer();
  }
}

// ----------------------
// 結果表示
// ----------------------
function showResult() {
  document.getElementById("quizArea").style.display = "none";
  document.getElementById("progressArea").style.display = "none";

  const resultArea = document.getElementById("resultArea");
  resultArea.style.display = "block";

  const rate = Math.round((correctCount / quizList.length) * 100);

  const week = new URLSearchParams(window.location.search).get("week");
  localStorage.setItem(`week${week}_rate`, rate);

  resultArea.innerHTML = `
    <h2>結果</h2>
    <p>正解数：${correctCount} / ${quizList.length}</p>
    <p>正答率：${rate}%</p>
    <button class="result-btn" onclick="returnToStart()">スタート画面に戻る</button>
  `;
}

// ----------------------
// スタート画面へ戻る
// ----------------------
function returnToStart() {
  document.getElementById("resultArea").style.display = "none";
  document.getElementById("settingsArea").style.display = "block";

  quizList = [];
  currentIndex = 0;
  correctCount = 0;
  timeLeft = 0;

  document.getElementById("judge").textContent = "";
  document.getElementById("judge").className = "";
  document.getElementById("nextBtn").style.display = "none";
}

// ----------------------
// シャッフル
// ----------------------
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

// ----------------------
// Part → Week（復習モード対応）
// ----------------------
document.querySelectorAll('.partBtn').forEach(btn => {
  btn.addEventListener('click', () => {
    const part = Number(btn.dataset.part);
if (part === 2) {
      window.location.href = `week2.html?part=2`;
      return;
    }
    if (part === 3) {
      window.location.href = `week3.html?part=3`;
      return;
    }
     
    if (part === 5) {
      window.location.href = "week.html?part=5&review=1";
      return;
    }

    window.location.href = `week.html?part=${part}`;
  });
});

// ----------------------
// Week → index.html（復習モード対応）
// ----------------------
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const part = Number(params.get("part"));
  const isReview = params.get("review") === "1";

  const weekButtons = document.querySelectorAll('.weekBtn');

  if (weekButtons.length > 0) {
    weekButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const week = Number(btn.dataset.week);

        if (part === 5 && isReview) {
          const wrongList = JSON.parse(localStorage.getItem("wrongWords") || "[]");
          const filtered = partWords[1][week].filter(w => wrongList.includes(w.en));

          localStorage.setItem("reviewWords", JSON.stringify(filtered));

          window.location.href = `index.html?part=5&week=${week}&review=1`;
          return;
        }

        window.location.href = `index.html?part=${part}&week=${week}`;
      });
    });
  }
});

// ----------------------
// index.html に戻ったとき Week の単語をセット（Part対応）
// ----------------------
// ----------------------
// index.html に戻ったとき Week の単語をセット（Part対応）
// ----------------------
const params2 = new URLSearchParams(window.location.search);
selectedWeek = Number(params2.get("week"));
selectedPart = Number(params2.get("part"));
const isReview2 = params2.get("review") === "1";

if (selectedWeek) {
  words.length = 0;

  if (isReview2) {
    const reviewWords = JSON.parse(localStorage.getItem("reviewWords") || "[]");
    reviewWords.forEach(w => words.push(w));
  } else {
    partWords[selectedPart][selectedWeek].forEach(w => words.push(w));
  }

  // ★ Part3 のときだけタイトルを文法用に変更
  const title = document.querySelector("#settingsArea h2");
  if (selectedPart === 3) {
    title.textContent = "韓国語文法4択クイズ";
  } else if (selectedPart === 2) {
    title.textContent = "韓国語会話表現4択クイズ";
  }else {
    title.textContent = "韓国単語4択クイズ";
  }

  // ★ 最大値を総単語数に設定
  const questionInput = document.getElementById("questionCount");
  questionInput.max = words.length;

  // ★ 入力が最大値を超えたら自動で最大値に戻す
  questionInput.addEventListener("input", () => {
    if (Number(questionInput.value) > words.length) {
      questionInput.value = words.length;
    }
  });

  document.getElementById("partArea").style.display = "none";
  document.getElementById("settingsArea").style.display = "block";
}

function goBack() {
  window.history.back();
}

// index.html（パート選択画面）だけ戻るボタンを消す
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;
  const params = new URLSearchParams(window.location.search);

  const isPartSelectPage = path.endsWith("/html/index.html") && !params.has("week");

  if (isPartSelectPage) {
    const backBtn = document.getElementById("backBtn");
    if (backBtn) backBtn.style.display = "none";
  }
});
