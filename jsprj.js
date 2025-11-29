/***************************************
 ✅ 0) FRONT PAGE COUNTER ANIMATION
***************************************/
window.addEventListener("DOMContentLoaded", () => {
  const stats = document.querySelectorAll(".animated");

  stats.forEach(stat => {
    const target = Number(stat.dataset.target) || 0;
    let count = 0;
    const speed = target / 80 || 1;

    function animate() {
      count += speed;
      if (count >= target) {
        stat.textContent = target;
      } else {
        stat.textContent = Math.floor(count);
        requestAnimationFrame(animate);
      }
    }

    animate();
  });
});

/***************************************
 ✅ 1) QUESTION BANK (AUTO 200)
***************************************/
const ALL_QUESTIONS = [];

/* --------- HTML (70) --------- */
const htmlBase = [
  ["What does HTML stand for?", ["HighText","HyperText Markup Language","Home Tool","Hyper Tool"], "HyperText Markup Language"],
  ["Which tag is used for hyperlinks?", ["<a>","<link>","<href>","<url>"], "<a>"],
  ["Which tag is used for images?", ["<img>","<image>","<pic>","<photo>"], "<img>"],
  ["Which attribute specifies image source?", ["href","src","alt","link"], "src"],
  ["Largest heading tag?", ["<h6>","<h1>","<h3>","<head>"], "<h1>"],
  ["Which tag creates a line break?", ["<lb>","<br>","<hr>","<line>"], "<br>"],
  ["Which tag creates a horizontal line?", ["<line>","<hr>","<br>","<hl>"], "<hr>"],
  ["Which tag is semantic?", ["<div>","<span>","<header>","<b>"], "<header>"],
  ["Which tag is for footer?", ["<bottom>","<end>","<footer>","<foot>"], "<footer>"],
  ["Which input type is for password?", ["text","pass","password","secure"], "password"]
];

for (let i = 0; i < 70; i++) {
  const q = htmlBase[i % htmlBase.length];
  ALL_QUESTIONS.push({ q: q[0], c: [...q[1]], a: q[2] });
}

/* --------- CSS (65) --------- */
const cssBase = [
  ["Which property changes text color?", ["font-color","text-color","color","style"], "color"],
  ["Which property controls spacing outside?", ["margin","padding","border","space"], "margin"],
  ["Which property controls spacing inside?", ["margin","padding","border","space"], "padding"],
  ["Which display makes flexbox?", ["block","flex","grid","inline"], "flex"],
  ["Which unit is relative to font?", ["px","em","cm","mm"], "em"],
  ["Which property rounds corners?", ["border-radius","radius","round","corner"], "border-radius"],
  ["Which property stacks layers?", ["index","z-index","stack","layer"], "z-index"],
  ["Which creates gradient?", ["linear-gradient","shadow","filter","blur"], "linear-gradient"],
  ["Which creates radial gradient?", ["radial-gradient","shadow","blur","spread"], "radial-gradient"],
  ["Which makes grid layout?", ["display:grid","display:flex","grid-view","grid-box"], "display:grid"]
];

for (let i = 0; i < 65; i++) {
  const q = cssBase[i % cssBase.length];
  ALL_QUESTIONS.push({ q: q[0], c: [...q[1]], a: q[2] });
}

/* --------- JAVASCRIPT (65) --------- */
const jsBase = [
  ["Which keyword defines variable?", ["var","let","const","all"], "var"],
  ["Which outputs to console?", ["print()","log()","console.log()","alert()"], "console.log()"],
  ["Which symbol is strict equality?", ["=","==","===","=>"], "==="],
  ["Which loop runs at least once?", ["for","while","do-while","foreach"], "do-while"],
  ["Which function delays execution?", ["setTimeout","delay","wait","pause"], "setTimeout"],
  ["Which selects element by id?", ["getElement","query","getElementById","selectId"], "getElementById"],
  ["Which adds event?", ["addEvent","onEvent","addEventListener","attach"], "addEventListener"],
  ["Which converts object to JSON?", ["JSON.parse","JSON.stringify","toString","convert"], "JSON.stringify"],
  ["Which keyword stops loop?", ["stop","break","exit","end"], "break"],
  ["Which spreads array?", ["...","=>","::","??"], "..."]
];

for (let i = 0; i < 65; i++) {
  const q = jsBase[i % jsBase.length];
  ALL_QUESTIONS.push({ q: q[0], c: [...q[1]], a: q[2] });
}

/***************************************
 ✅ 2) QUIZ STATE
***************************************/
let questions = [];
let userAnswers = [];
let index = 0;
let time = 300;
let timer = null;
let quizEnded = false;

/***************************************
 ✅ 3) START QUIZ
***************************************/
function startQuiz() {
  document.getElementById("startBox").style.display = "none";
  document.getElementById("quizBox").style.display = "block";
  document.getElementById("resultBox").style.display = "none";

  const shuffled = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5);
  questions = shuffled.slice(0, 15);
  userAnswers = new Array(15).fill(null);

  index = 0;
  time = 300;
  quizEnded = false;

  startTimer();
  buildNavigator();
  loadQuestion();
}

/***************************************
 ✅ 4) TIMER
***************************************/
function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    if (time <= 0) {
      endQuiz();
      return;
    }

    const m = Math.floor(time / 60);
    const s = time % 60;
    document.getElementById("timer").textContent =
      `Time Left: ${m}:${s < 10 ? "0" : ""}${s}`;

    time--;
  }, 1000);
}

/***************************************
 ✅ 5) LOAD QUESTION
***************************************/
function loadQuestion() {
  const q = questions[index];
  document.getElementById("questionText").textContent = `Q${index + 1}. ${q.q}`;

  const box = document.getElementById("optionsBox");
  box.innerHTML = "";

  document.getElementById("nextBtn").disabled = true;

  q.c.forEach(opt => {
    const div = document.createElement("div");
    div.className = "option";
    div.textContent = opt;

    if (userAnswers[index] === opt) {
      div.classList.add("selected");
      document.getElementById("nextBtn").disabled = false;
    }

    div.onclick = () => selectOption(div, opt);
    box.appendChild(div);
  });

  updateNavigator();
}

/***************************************
 ✅ 6) SELECT OPTION (CHANGE ALLOWED)
***************************************/
function selectOption(div, opt) {
  if (quizEnded) return;

  userAnswers[index] = opt;

  document.querySelectorAll(".option").forEach(o => {
    o.classList.remove("selected");
  });

  div.classList.add("selected");

  document.getElementById("nextBtn").disabled = false;
}

/***************************************
 ✅ 7) NEXT QUESTION
***************************************/
function nextQuestion() {
  if (index < questions.length - 1) {
    index++;
    loadQuestion();
  } else {
    endQuiz();
  }
}

/***************************************
 ✅ 8) QUESTION NAV PANEL
***************************************/
function buildNavigator() {
  const nav = document.getElementById("navPanel");
  if (!nav) return;

  nav.innerHTML = "";

  questions.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.className = "nav-btn";
    btn.textContent = i + 1;
    btn.onclick = () => {
      if (quizEnded) return;
      index = i;
      loadQuestion();
    };
    nav.appendChild(btn);
  });

  updateNavigator();
}

function updateNavigator() {
  const btns = document.querySelectorAll(".nav-btn");

  btns.forEach((btn, i) => {
    btn.className = "nav-btn";

    if (i === index) btn.classList.add("current");
    else if (userAnswers[i] !== null) btn.classList.add("answered");
    else btn.classList.add("skipped");
  });
}

/***************************************
 ✅ 9) END QUIZ + RESULT
***************************************/
function endQuiz() {
  if (quizEnded) return;
  quizEnded = true;

  clearInterval(timer);

  let score = 0;
  userAnswers.forEach((ans, i) => {
    if (ans === questions[i].a) score++;
  });

  document.getElementById("quizBox").style.display = "none";
  document.getElementById("resultBox").style.display = "block";

  const percent = Math.round((score / questions.length) * 100);

  document.getElementById("finalScore").textContent =
    `Score: ${score}/${questions.length} (${percent}%)`;

  document.getElementById("statusText").textContent =
    percent >= 60 ? "✅ Passed" : "❌ Failed";

  const review = document.getElementById("reviewBox");
  review.innerHTML = "";

  userAnswers.forEach((ans, i) => {
    const div = document.createElement("div");
    div.className = ans === questions[i].a ? "correct-answer" : "incorrect-answer";

    div.innerHTML = `
      <b>Q${i + 1}. ${questions[i].q}</b><br>
      Your Answer: ${ans || "Not Attempted"}<br>
      Correct Answer: ${questions[i].a}
    `;

    review.appendChild(div);
  });
}

/***************************************
 ✅ 🔁 RESTART QUIZ
***************************************/
function restartQuiz() {
  startQuiz();
}
