// Demo progress, saved only in this browser (localStorage). No server, no account.
import { LESSONS, ALL_WORDS } from "./data.js";

const KEY = "habibi-progress-v1";
const listeners = new Set();

const pad = n => String(n).padStart(2, "0");
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dayKey();
const dayDiff = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

function fresh() {
  return {
    name: "", gender: "m", theme: "light",
    xp: 0, dailyGoal: 30,
    completed: {},          // lessonId -> { stars, score, at }
    learned: [],            // word ids
    favorites: [],          // word ids
    streak: { count: 0, last: null },
    history: {},            // YYYY-MM-DD -> xp
    achievements: {},       // id -> date
    translations: 0,
    quizBest: 0,
    unlockAll: false
  };
}

let state;
try { state = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
catch { state = fresh(); }

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  listeners.forEach(fn => fn(state));
}

export const store = {
  get: () => state,
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  set(patch) { state = { ...state, ...patch }; save(); },

  todayXp: () => state.history[today()] || 0,
  level: () => Math.floor(state.xp / 100) + 1,
  levelProgress: () => state.xp % 100,

  streakAlive() {
    if (!state.streak.last) return 0;
    return dayDiff(state.streak.last, today()) <= 1 ? state.streak.count : 0;
  },

  addXp(amount) {
    const d = today();
    state.xp += amount;
    state.history[d] = (state.history[d] || 0) + amount;
    const last = state.streak.last;
    if (last !== d) {
      state.streak = { count: last && dayDiff(last, d) === 1 ? state.streak.count + 1 : 1, last: d };
    }
    save();
    return checkAchievements();
  },

  learnWords(ids) {
    const set = new Set(state.learned);
    ids.forEach(i => set.add(i));
    state.learned = [...set];
    save();
  },

  completeLesson(id, { score, total, mistakes }) {
    const stars = mistakes === 0 ? 3 : score / total >= 0.7 ? 2 : 1;
    const prev = state.completed[id];
    state.completed[id] = { stars: Math.max(stars, prev?.stars || 0), score: Math.max(score, prev?.score || 0), total, at: today(), perfect: mistakes === 0 || prev?.perfect };
    save();
    return { stars, unlocked: checkAchievements() };
  },

  toggleFavorite(id) {
    const s = new Set(state.favorites);
    s.has(id) ? s.delete(id) : s.add(id);
    state.favorites = [...s];
    save();
  },

  countTranslation() { state.translations += 1; save(); return checkAchievements(); },
  recordQuiz(score) { state.quizBest = Math.max(state.quizBest, score); save(); return checkAchievements(score); },

  isUnlocked(lesson) {
    if (state.unlockAll || lesson.order === 1) return true;
    const prev = LESSONS.find(l => l.order === lesson.order - 1);
    return !!state.completed[prev.id];
  },
  currentLesson() {
    return LESSONS.find(l => !state.completed[l.id] && store.isUnlocked(l)) || LESSONS.find(l => !state.completed[l.id]) || LESSONS[LESSONS.length - 1];
  },

  // A believable demo profile for presentations.
  loadDemo() {
    const d = new Date();
    const back = n => dayKey(new Date(d - n * 86400000));
    state = {
      ...fresh(), name: state.name || "Elif", gender: state.gender, theme: state.theme,
      xp: 340,
      completed: { ahlan: { stars: 3, score: 9, total: 9, at: back(3), perfect: true }, yalla: { stars: 2, score: 8, total: 9, at: back(1) } },
      learned: LESSONS[0].words.concat(LESSONS[1].words).map(w => w.id),
      favorites: ["habibi", "malesh", "yalla"],
      streak: { count: 4, last: back(0) },
      history: { [back(6)]: 40, [back(5)]: 0, [back(4)]: 55, [back(3)]: 80, [back(2)]: 45, [back(1)]: 70, [back(0)]: 50 },
      achievements: { "first-lesson": back(3), "perfect": back(3), "xp-100": back(2), "streak-3": back(1) },
      translations: 3, quizBest: 7
    };
    save();
  },
  reset() { const { theme, name, gender } = state; state = { ...fresh(), theme, name, gender }; save(); }
};

function checkAchievements(quizScore) {
  const got = [];
  const give = id => { if (!state.achievements[id]) { state.achievements[id] = today(); got.push(id); } };
  const done = Object.keys(state.completed);
  if (done.length >= 1) give("first-lesson");
  if (state.xp >= 100) give("xp-100");
  if (Object.values(state.completed).some(c => c.perfect)) give("perfect");
  if (state.completed["enta-enti"]) give("gender");
  if (state.completed["arqam"]) give("numbers");
  if (store.streakAlive() >= 3) give("streak-3");
  if (state.translations >= 5) give("translator");
  if ((quizScore ?? state.quizBest) >= 8) give("quiz-master");
  if (state.learned.length >= 25) give("words-25");
  if (LESSONS.every(l => state.completed[l.id])) give("pharaoh");
  if (got.length) save();
  return got;
}

export { today, ALL_WORDS };
