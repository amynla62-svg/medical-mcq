const $ = id => document.getElementById(id);
let currentLecture = null, questions = [], answers = [], index = 0;
let remaining = 0, initialSeconds = 0, timerId = null, finished = false;

$("siteTitle").textContent = BANK.title || "بنك أسئلة MCQ";
$("siteSubtitle").textContent = BANK.subtitle || BANK.subject || "";
document.title = BANK.title || "بنك أسئلة MCQ";

function show(id) {
  ["home","setup","quiz","results"].forEach(s => $(s).classList.toggle("hidden", s !== id));
}
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function renderHome() {
  $("lectureGrid").innerHTML = "";
  BANK.lectures.forEach((lecture, i) => {
    const btn = document.createElement("button");
    btn.className = "tile";
    btn.innerHTML = `<span class="ico">📘</span><strong></strong><small></small>`;
    btn.querySelector("strong").textContent = lecture.title;
    btn.querySelector("small").textContent = lecture.subtitle || `${lecture.questions.length} سؤال`;
    btn.addEventListener("click", () => openSetup(i));
    $("lectureGrid").appendChild(btn);
  });
  show("home");
}
function openSetup(i) {
  currentLecture = BANK.lectures[i];
  $("setupLecture").textContent = currentLecture.title;
  $("countInput").max = currentLecture.questions.length;
  $("countInput").value = Math.min(10, currentLecture.questions.length);
  show("setup");
}
function startQuiz() {
  const amount = Math.max(1, Math.min(currentLecture.questions.length, Number($("countInput").value) || 1));
  const mins = Math.max(1, Number($("minutesInput").value) || 15);
  questions = shuffle(currentLecture.questions).slice(0, amount);
  answers = Array(questions.length).fill(null);
  index = 0; finished = false;
  initialSeconds = mins * 60; remaining = initialSeconds;
  show("quiz"); renderQuestion(); updateTimer();
  clearInterval(timerId);
  timerId = setInterval(() => {
    remaining--; updateTimer();
    if (remaining <= 0) finishQuiz();
  }, 1000);
}
function updateTimer() {
  const m = Math.floor(remaining / 60), s = remaining % 60;
  $("timer").textContent = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  $("timer").style.color = remaining <= 60 ? "#ff9999" : "";
}
function renderQuestion() {
  const q = questions[index], chosen = answers[index];
  $("counter").textContent = `${index + 1} / ${questions.length}`;
  $("progressBar").style.width = `${((index + 1) / questions.length) * 100}%`;
  $("qnum").textContent = `السؤال ${index + 1}`;
  $("questionText").textContent = q.question;
  $("options").innerHTML = "";
  q.options.forEach((option, i) => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = `${["أ","ب","ج","د"][i]}. ${option}`;
    if (chosen !== null) {
      b.disabled = true;
      if (i === q.correct) b.classList.add("correct");
      else if (i === chosen) b.classList.add("wrong");
    } else {
      b.addEventListener("click", () => {
        answers[index] = i;
        renderQuestion();
      });
    }
    $("options").appendChild(b);
  });
  const exp = $("explanation");
  if (chosen !== null) {
    exp.innerHTML = "";
    const strong = document.createElement("strong");
    strong.textContent = chosen === q.correct ? "إجابة صحيحة ✓" : "إجابة غير صحيحة ✗";
    const p = document.createElement("div");
    p.textContent = q.explanation || "لا يوجد تفسير مضاف لهذا السؤال.";
    exp.append(strong, p); exp.classList.remove("hidden");
  } else exp.classList.add("hidden");
  $("prevBtn").disabled = index === 0;
  $("nextBtn").disabled = chosen === null;
  $("nextBtn").textContent = index === questions.length - 1 ? "عرض النتيجة" : "التالي";
}
function finishQuiz() {
  if (finished) return;
  finished = true; clearInterval(timerId);
  const correct = questions.reduce((n,q,i) => n + (answers[i] === q.correct ? 1 : 0), 0);
  const wrong = questions.length - correct;
  const percent = Math.round(correct / questions.length * 100);
  $("scoreText").textContent = `${percent}%`;
  $("correctText").textContent = `الصحيحة: ${correct}`;
  $("wrongText").textContent = `الخاطئة / غير المجابة: ${wrong}`;
  const used = initialSeconds - remaining;
  $("timeText").textContent = `الوقت: ${Math.floor(used/60)}:${String(used%60).padStart(2,"0")}`;
  $("review").innerHTML = "";
  questions.forEach((q,i) => {
    const item = document.createElement("div"); item.className = "review-item";
    const h = document.createElement("strong"); h.textContent = `${i+1}. ${q.question}`;
    const your = document.createElement("p"); your.textContent = `إجابتك: ${answers[i] === null ? "لم تتم الإجابة" : q.options[answers[i]]}`;
    const right = document.createElement("p"); right.textContent = `الإجابة الصحيحة: ${q.options[q.correct]}`;
    const explanation = document.createElement("p"); explanation.textContent = `التفسير: ${q.explanation || "غير متوفر"}`;
    item.append(h,your,right,explanation); $("review").appendChild(item);
  });
  show("results");
}
$("backHome").onclick = renderHome;
$("startBtn").onclick = startQuiz;
$("quitBtn").onclick = () => { if (confirm("هل تريد إنهاء الاختبار وعرض النتيجة؟")) finishQuiz(); };
$("prevBtn").onclick = () => { if(index>0){index--;renderQuestion();} };
$("nextBtn").onclick = () => { if(index===questions.length-1) finishQuiz(); else {index++;renderQuestion();} };
$("retryBtn").onclick = () => openSetup(BANK.lectures.indexOf(currentLecture));
$("homeBtn").onclick = renderHome;
renderHome();
