import { LESSONS, ALL_WORDS, form } from "../data.js";
import { store } from "../store.js";
import { build, createPlayer } from "../engine.js";
import { icon, esc, shuffle, confetti, celebrate, countUp, toast } from "../ui.js";

const id = new URLSearchParams(location.search).get("id") || "ahlan";
const lesson = LESSONS.find(l => l.id === id) || LESSONS[0];
const s = store.get();
document.title = `${lesson.name} · Habibi`;

if (!store.isUnlocked(lesson)) {
  location.replace("journey.html");
}

const W = lesson.words;
const pool = ALL_WORDS;
const first = W.slice(0, 5), second = W.slice(5);
const distractors = shuffle(ALL_WORDS.filter(w => w.lesson !== lesson.id && w.ar && !w.ar.includes(" "))).slice(0, 2).map(w => w.ar);

const steps = [
  ...first.map(build.learn),
  build.mcArTr(first[0], W),
  build.img(first[1].img ? first[1] : first[2], W.filter(w => w.img)),
  build.mcTrAr(first[3], W),
  build.pairs(shuffle(first).slice(0, 4)),
  ...second.map(build.learn),
  build.mcArTr(second[1], pool),
  build.img(second[2], W.filter(w => w.img)),
  build.mcTrAr(second[4], W),
  build.pairs(shuffle(second).slice(0, 4)),
  ...(lesson.genderDrills ? shuffle(lesson.genderDrills).slice(0, 2).map(build.gender) : []),
  build.order(lesson.sentences[0], distractors.slice(0, 1)),
  build.order(lesson.sentences[1], distractors.slice(1, 2))
];

const $ = id => document.getElementById(id);
const body = $("body"), foot = $("foot");

// intro screen
body.innerHTML = `
  <div class="complete">
    <span class="lesson-icon lesson-icon--${lesson.color}" style="width:96px;height:92px">${icon(lesson.icon, { size: 44, fill: false })}</span>
    <p class="overline">Ders ${lesson.order} · ${lesson.minutes} dk · ${W.length} kelime</p>
    <h1>${esc(lesson.name)}</h1>
    <p class="ar" lang="ar">${lesson.ar}</p>
    <p class="muted" style="max-width:460px">${esc(lesson.description)}</p>
    <div class="tip card" style="max-width:520px;text-align:left"><img src="assets/img/mismis-mascot.svg" alt=""><div><b>Kültür notu</b><p class="muted" style="font-size:14px;line-height:20px;margin-top:4px">${esc(lesson.culture)}</p></div></div>
  </div>`;
$("foot-in").innerHTML = `<a class="btn btn--ghost" href="journey.html">Geri dön</a><button class="btn btn--lg" id="start">${icon("play", { size: 18 })}Yalla, başla!</button>`;
$("start").focus();
$("start").addEventListener("click", start);

function start() {
  createPlayer({
    steps, body, foot, footIn: $("foot-in"), bar: $("bar"), xpEl: $("xp"), gender: s.gender,
    onStep: (i, step) => { if (step.type === "learn") store.learnWords([step.word.id]); },
    onDone: done
  });
}

function done(r) {
  const total = r.graded;
  const res = store.completeLesson(lesson.id, { score: r.correct, total, mistakes: r.mistakes });
  const bonus = r.mistakes === 0 ? 20 : 0;
  const earned = Math.round(lesson.xp * (r.correct / total)) + bonus;
  const unlocked = [...res.unlocked, ...store.addXp(earned)];
  const acc = Math.round(r.correct / total * 100);
  const m = Math.floor(r.seconds / 60), sec = String(r.seconds % 60).padStart(2, "0");
  const next = LESSONS.find(l => l.order === lesson.order + 1);
  const title = acc === 100 ? "Kusursuz!" : acc >= 70 ? "Mabrouk!" : "Ders tamam!";
  foot.style.display = "none";
  $("bar").style.width = "100%";
  body.innerHTML = `
    <div class="complete">
      <img class="complete__cat" src="assets/img/mismis-mascot.svg" alt="Mişmiş kutluyor">
      <div class="complete__stars">${[1, 2, 3].map(i => icon("star", { size: 48, cls: i <= res.stars ? "" : "off" })).join("")}</div>
      <h1>${title}</h1>
      <p class="ar" lang="ar">مبروك يا ${s.gender === "f" ? "حبيبتي" : "حبيبي"}!</p>
      <p class="muted">"${esc(lesson.name)}" dersini bitirdin. ${W.length} yeni kelime artık senin.</p>
      <div class="result-stats">
        <div class="result-stat rs-xp"><span>Kazanılan XP</span><b>${icon("zap", { size: 22 })}<em id="earned" style="font-style:normal">0</em></b></div>
        <div class="result-stat rs-acc"><span>Doğruluk</span><b>${icon("target", { size: 22, fill: false })}${acc}%</b></div>
        <div class="result-stat rs-time"><span>Süre</span><b>${icon("clock", { size: 22, fill: false })}${m}:${sec}</b></div>
      </div>
      ${bonus ? `<p class="chip chip--gold">${icon("sparkles", { size: 14, fill: false })} Hatasız bonusu +${bonus} XP</p>` : ""}
      <div class="review-list">${W.map(w => { const f = form(w, s.gender); return `<div class="review-item"><span><b>${esc(w.tr)}</b><br><i class="tl" style="font-size:13px">${esc(f.tl)}</i></span><span class="ar" lang="ar">${f.ar}</span></div>`; }).join("")}</div>
      <div class="complete__actions">
        <a class="btn btn--soft btn--lg" href="lesson.html?id=${lesson.id}">${icon("refresh", { size: 18, fill: false })}Tekrar</a>
        ${next ? `<a class="btn btn--lg" href="lesson.html?id=${next.id}">Sonraki: ${esc(next.name)} ${icon("arrowRight", { size: 18 })}</a>` : `<a class="btn btn--gold btn--lg" href="quiz.html">Final quizine git ${icon("arrowRight", { size: 18 })}</a>`}
        <a class="btn btn--ghost btn--lg" href="journey.html">Yolculuğa dön</a>
      </div>
    </div>`;
  scrollTo({ top: 0 });
  countUp($("earned"), earned);
  confetti(120);
  if (unlocked.length) setTimeout(() => celebrate(unlocked), 1200);
  else if (next) setTimeout(() => toast(`${icon("lock", { size: 16, fill: false })} "${esc(next.name)}" dersinin kilidi açıldı!`), 1400);
}
