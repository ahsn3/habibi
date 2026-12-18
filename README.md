# Habibi 🇪🇬 — Speak Egyptian. Feel Egypt.

Interactive demo of **Habibi**, a language-learning platform that teaches **Egyptian Arabic (Masri)** to **Turkish speakers**.
The interface is in Turkish; every lesson is in real Cairene dialect, never Modern Standard Arabic.

> Frontend-only demo: no backend, no database, no accounts, no APIs.
> All content is local static data; progress is saved in the browser's `localStorage`.

## Pages

| Page | File |
| --- | --- |
| Landing page | `index.html` |
| Learning dashboard | `dashboard.html` |
| Learning journey / lesson map | `journey.html` |
| Interactive lesson player | `lesson.html?id=ahlan` |
| Interactive quiz | `quiz.html` |
| Egyptian–Turkish translator demo | `translator.html` |
| Vocabulary dictionary | `dictionary.html` |
| Progress & achievements | `progress.html` |

## Content

Five lessons, 50 words and phrases. Every item has Arabic script, Latin transliteration, Turkish meaning,
masculine/feminine forms where they differ, and an example sentence.

1. **Ahlan** أهلاً — greetings and introductions
2. **Yalla** يلا — everyday expressions
3. **Enta walla Enti** إنت ولا إنتي — masculine and feminine
4. **El Arqam** الأرقام — numbers
5. **El Kalam El Yawmi** الكلام اليومي — daily conversations

Exercises: multiple choice, image-to-word matching, pair matching, sentence ordering, gender drills,
with feedback, XP, stars, streaks, completion screens and achievement animations.

The translator works fully offline, in both directions (Turkish → Egyptian and Egyptian → Turkish, Arabic script or Latin).
It uses ~150 ready phrases in 10 categories (`js/phrasebook.js`), ~230 words, sentence patterns
("… istiyorum", "… nerede?", "… var mı?", "… kaç para?", "… seviyorum", "… lütfen", "…-e gitmek istiyorum")
and typo-tolerant matching with [Fuse.js](https://fusejs.io) (Apache-2.0, vendored in `js/vendor/`). It never outputs Modern Standard Arabic,
and gives masculine/feminine output for speaker and listener.

## Tech

Plain HTML, CSS and JavaScript (ES modules). No build step, no dependencies.
Fonts: Plus Jakarta Sans (Latin) and Cairo (Arabic) from Google Fonts. Icons: inline Lucide-style SVGs.
Audio uses the browser's built-in speech synthesis when an Arabic voice is installed.

```
index.html … progress.html   pages
css/styles.css                design tokens + all styles (light "Sand" and dark "Cairo Night" themes)
js/data.js                    lessons, vocabulary, translator phrases, achievements
js/store.js                   localStorage progress (XP, streak, lessons, achievements)
js/ui.js                      shell, icons, toasts, confetti, achievement popup
js/engine.js                  exercise engine shared by lessons and the quiz
js/pages/*.js                 one script per page
assets/img/                   logo, Mişmiş mascot, Cairo skyline, patterns
brand/                        brand book (BRAND.md), design tokens, source SVGs
```

## Run locally

Any static file server works (ES modules need `http://`, not `file://`), e.g.

```bash
npx serve .          # or: python -m http.server
```

## Deploy on Netlify

Connect this repository in Netlify. `netlify.toml` already sets: no build command, publish directory `.`.

**Presentation tip:** on the landing page press **"Demo profiliyle gez"** to load a ready-made profile
(XP, streak, finished lessons, badges). The Başarılar page has tools to unlock all lessons or reset progress.
