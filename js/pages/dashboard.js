import { LESSONS, ALL_WORDS, ACHIEVEMENTS, form } from "../data.js";
import { store } from "../store.js";
import { mountShell, icon, esc, speak, medal, fmt, countUp, genderChip } from "../ui.js";

mountShell("dashboard");
const s = store.get();
const view = document.getElementById("view");

const hour = new Date().getHours();
const greet = hour < 12 ? { ar: "صباح الخير", tr: "Günaydın" } : hour < 18 ? { ar: "أهلاً", tr: "Merhaba" } : { ar: "مساء الخير", tr: "İyi akşamlar" };
const name = s.name || "habibi";
const lesson = store.currentLesson();
const done = Object.keys(s.completed).length;
const lessonDone = !!s.completed[lesson.id];
const todayXp = store.todayXp();
const goalPct = Math.min(100, Math.round(todayXp / s.dailyGoal * 100));
const dayIdx = Math.floor(Date.now() / 86400000) % ALL_WORDS.length;
const wotd = ALL_WORDS[dayIdx];
const wf = form(wotd, s.gender);
const earned = ACHIEVEMENTS.filter(a => s.achievements[a.id]);
const showAchv = [...earned.slice(-2), ...ACHIEVEMENTS.filter(a => !s.achievements[a.id])].slice(0, 3);

view.innerHTML = `
<div class="dash">
  <div class="dash__main">
    <section class="welcome">
      <div>
        <p class="overline" style="color:var(--papyrus-gold)">${greet.tr}</p>
        <h1><span class="ar" lang="ar">${greet.ar}</span>, ${esc(name)}!</h1>
        <p>${done === 0 ? "Mısırca yolculuğun burada başlıyor. İlk derste 10 kelime seni bekliyor." : done === LESSONS.length ? "Bütün dersleri bitirdin, mabrouk! Quizle bilgini tazele." : `${done} dersi bitirdin. Bugün "${esc(lesson.name)}" ile devam edelim mi?`}</p>
        <a class="btn btn--gold btn--lg" href="lesson.html?id=${lesson.id}">${icon("play", { size: 18 })}${done === 0 ? "İlk derse başla" : lessonDone ? "Tekrar et" : "Derse devam et"}</a>
      </div>
      <img src="assets/img/mismis-mascot.svg" alt="Mişmiş">
    </section>

    <section class="grid stats">
      <div class="card stat"><span class="stat__icon" style="background:var(--fem-soft);color:var(--accent)">${icon("flame", { size: 22 })}</span><b id="st-streak">0</b><span>günlük seri</span></div>
      <div class="card stat"><span class="stat__icon" style="background:#F8EBCF;color:var(--gold-deep)">${icon("zap", { size: 22 })}</span><b id="st-xp">0</b><span>toplam XP</span></div>
      <div class="card stat"><span class="stat__icon" style="background:var(--success-soft);color:var(--success)">${icon("book", { size: 22, fill: false })}</span><b id="st-words">0</b><span>öğrenilen kelime</span></div>
      <div class="card stat"><span class="stat__icon" style="background:var(--surface-raised);color:var(--brand)">${icon("crown", { size: 22, fill: false })}</span><b>Seviye ${store.level()}</b><span>${store.levelProgress()}/100 XP</span></div>
    </section>

    <section class="card">
      <div class="card-head"><h3>Sıradaki ders</h3><a class="link" href="journey.html">Tüm yolculuk ${icon("arrowRight", { size: 16 })}</a></div>
      <div class="continue">
        <span class="lesson-icon lesson-icon--${lesson.color}">${icon(lesson.icon, { size: 30, fill: false })}</span>
        <div>
          <p class="overline">Ders ${lesson.order} · ${lesson.minutes} dk · +${lesson.xp} XP</p>
          <h3>${esc(lesson.name)}<span class="ar" lang="ar">${lesson.ar}</span></h3>
          <p class="muted">${esc(lesson.description)}</p>
          <div class="progress progress--sm"><div class="progress__fill" style="width:${lessonDone ? 100 : 0}%"></div></div>
        </div>
        <a class="btn" href="lesson.html?id=${lesson.id}">${lessonDone ? "Tekrar" : "Başla"}</a>
      </div>
    </section>

    <section class="grid quick">
      <a class="card card--hover" href="quiz.html">${icon("quiz", { size: 28, fill: false })}<b>Hızlı quiz</b><span>10 soru, tüm derslerden karışık</span></a>
      <a class="card card--hover" href="translator.html">${icon("languages", { size: 28, fill: false })}<b>Çevirmen</b><span>Türkçe yaz, Mısırcasını gör</span></a>
      <a class="card card--hover" href="dictionary.html">${icon("book", { size: 28, fill: false })}<b>Sözlük</b><span>${ALL_WORDS.length} kelime ve ifade</span></a>
    </section>
  </div>

  <aside class="dash__side">
    <section class="card goal">
      <h3>Günlük hedef</h3>
      <div class="ring" style="--p:${goalPct}"><div class="ring__in"><div><b>${todayXp}</b><br><span class="muted" style="font-size:13px">/ ${s.dailyGoal} XP</span></div></div></div>
      <p class="muted" style="font-size:14px">${goalPct >= 100 ? "Bugünkü hedefini tamamladın! 🎉" : `Hedefe ${s.dailyGoal - todayXp} XP kaldı. Bir ders yeter!`}</p>
    </section>

    <section class="card wotd">
      <div class="card-head" style="margin-bottom:0"><span class="overline">Günün kelimesi</span><button class="audio-btn" id="wotd-play" aria-label="Dinle">${icon("volume", { size: 20, fill: false })}</button></div>
      <p class="ar" lang="ar">${wf.ar}</p>
      <p class="tl">${esc(wf.tl)}</p>
      <p style="font:800 20px/28px var(--font-sans)">${esc(wotd.tr)}</p>
      <div style="margin-top:8px">${genderChip(wotd, s.gender)}</div>
      <div class="wotd__ex"><span class="ar" lang="ar">${wotd.ex.ar}</span><span class="tl" style="font-size:14px">${esc(wotd.ex.tl)}</span><small class="muted">${esc(wotd.ex.tr)}</small></div>
    </section>

    <section class="card">
      <div class="card-head"><h3>Rozetler</h3><a class="link" href="progress.html">${earned.length}/${ACHIEVEMENTS.length} ${icon("arrowRight", { size: 16 })}</a></div>
      <div class="mini-achv">${showAchv.map(a => `<div>${medal(a.icon, !s.achievements[a.id], 56)}<span>${esc(a.name)}</span></div>`).join("")}</div>
    </section>

    <section class="card tip">
      <img src="assets/img/mismis-mascot.svg" alt="">
      <div><b>Mişmiş'in kültür notu</b><p class="muted" style="font-size:14px;line-height:20px;margin-top:4px">${esc(lesson.culture)}</p></div>
    </section>
  </aside>
</div>`;

countUp(document.getElementById("st-streak"), store.streakAlive());
countUp(document.getElementById("st-xp"), s.xp);
countUp(document.getElementById("st-words"), s.learned.length);
document.getElementById("wotd-play").addEventListener("click", () => speak(wf.ar));
