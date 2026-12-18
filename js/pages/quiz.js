import { LESSONS, ALL_WORDS, form } from "../data.js";
import { store } from "../store.js";
import { build, createPlayer } from "../engine.js";
import { icon, esc, shuffle, confetti, celebrate, countUp } from "../ui.js";

const $ = id => document.getElementById(id);
const body = $("body"), foot = $("foot");
const s = store.get();
const SECONDS = 20;

function intro() {
  foot.style.display = "";
  $("bar").style.width = "0%";
  body.innerHTML = `
    <div class="quiz-intro">
      <img src="assets/img/mismis-mascot.svg" alt="Mişmiş">
      <p class="overline">Habibi Quiz</p>
      <h1>Kaç tane bileceksin?</h1>
      <p class="muted" style="max-width:440px">5 dersten karışık 10 soru. Her soru için ${SECONDS} saniyen var. 8 ve üstü yaparsan <b>Yalla Ustası</b> rozeti senin!</p>
      <div class="quiz-intro__rules">
        <span class="chip">${icon("quiz", { size: 14, fill: false })} 10 soru</span>
        <span class="chip">${icon("clock", { size: 14, fill: false })} ${SECONDS} sn / soru</span>
        <span class="chip chip--gold">${icon("zap", { size: 14 })} soru başı 15 XP</span>
        ${s.quizBest ? `<span class="chip chip--masc">${icon("trophy", { size: 14, fill: false })} En iyi skorun: ${s.quizBest}/10</span>` : ""}
      </div>
    </div>`;
  $("foot-in").innerHTML = `<a class="btn btn--ghost" href="dashboard.html">Panele dön</a><button class="btn btn--lg" id="start">${icon("play", { size: 18 })}Quize başla</button>`;
  $("start").focus();
  $("start").addEventListener("click", start);
}

function start() {
  const words = shuffle(ALL_WORDS.filter(w => w.img));
  const kinds = shuffle(["mcArTr", "mcArTr", "mcArTr", "mcTrAr", "mcTrAr", "mcTrAr", "img", "img", "gender", "gender"]);
  const drills = shuffle(LESSONS.find(l => l.genderDrills).genderDrills);
  let d = 0;
  const steps = kinds.map((k, i) => k === "gender" ? build.gender(drills[d++]) : build[k](words[i], ALL_WORDS));
  createPlayer({ steps, body, foot, footIn: $("foot-in"), bar: $("bar"), xpEl: $("xp"), xpPerCorrect: 15, timer: SECONDS, onDone: done });
}

function done(r) {
  $("timer").innerHTML = "";
  foot.style.display = "none";
  const xpGot = r.correct * 15;
  const unlocked = [...store.addXp(xpGot), ...store.recordQuiz(r.correct)];
  const msg = r.correct >= 9 ? "Sen artık Kahireli sayılırsın!" : r.correct >= 7 ? "Çok iyi! Mişmiş gurur duyuyor." : r.correct >= 4 ? "Fena değil, biraz daha pratik!" : "Ma'lesh! Dersleri tekrar edip yeniden dene.";
  body.innerHTML = `
    <div class="complete">
      <img class="complete__cat" src="assets/img/mismis-mascot.svg" alt="">
      <p class="overline">Quiz sonucu</p>
      <h1><span id="score">0</span>/10</h1>
      <p class="muted">${msg}</p>
      <div class="result-stats">
        <div class="result-stat rs-xp"><span>XP</span><b>${icon("zap", { size: 22 })}+${xpGot}</b></div>
        <div class="result-stat rs-acc"><span>Doğru</span><b>${icon("check", { size: 22, fill: false })}${r.correct}</b></div>
        <div class="result-stat rs-time"><span>Yanlış</span><b>${icon("x", { size: 22, fill: false })}${r.mistakes}</b></div>
      </div>
      <div class="review-list">${r.review.map((x, i) => `<div class="review-item ${x.ok ? "ok" : "bad"}"><span>${i + 1}. ${x.step.word ? esc(x.step.word.tr) : esc(x.step.title)}</span><span>${x.step.word ? `<span class="ar" lang="ar">${form(x.step.word, "m").ar}</span>` : (x.step.answer || "")}</span></div>`).join("")}</div>
      <div class="complete__actions">
        <button class="btn btn--lg" id="again">${icon("refresh", { size: 18, fill: false })}Yeniden dene</button>
        <a class="btn btn--soft btn--lg" href="dashboard.html">Panele dön</a>
      </div>
    </div>`;
  countUp($("score"), r.correct, 700);
  if (r.correct >= 7) confetti(120);
  $("again").addEventListener("click", () => { $("xp").textContent = "0"; intro(); start(); });
  if (unlocked.length) setTimeout(() => celebrate(unlocked), 1000);
}

intro();
