# Habibi

**Speak Egyptian. Feel Egypt.**

Habibi teaches Egyptian Arabic, the Arabic actually spoken in Cairo streets, films and songs, to Turkish speakers. The interface speaks Turkish; the lessons speak Masri (مصري). This book is the visual identity for the Habibi demo product: brand, voice, color, type, illustration and the core learning components.

## 1. Brand idea

> **A door into Cairo.** Every screen should feel like stepping through a warm Cairene doorway: sand underfoot, the Nile in front, gold light overhead and a friendly voice saying *ahlan!*

| Attribute | What it means | What it is not |
| --- | --- | --- |
| Warm | Sand grounds, gold light, generous rounded shapes | Cold white dashboards |
| Playful | Mişmiş the cat, chunky pressable buttons, small celebrations | Childish or noisy |
| Culturally rich | Arches, mashrabiya lattice, the Nile, real Egyptian phrases | Pharaoh clichés everywhere, fake hieroglyphs |
| Premium | Calm layouts, careful type, one idea per screen | Cluttered gamification |

**Name**: *habibi* (حبيبي, "my dear") is the word Turks already know from Arabic songs. It is affectionate, easy to say in Turkish, and instantly Egyptian.

## 2. Logo

The mark is a **Cairo doorway arch** in `nile-green` holding the letter **ح** (the first letter of حبيبي) in sand, with the **Nile** rising in turquoise at its foot. Door + letter + river = "your way into Egyptian."

- Wordmark: lowercase **habibi**, Plus Jakarta Sans 800, tracking -1px, in `brand`.
- Arabic echo حبيبي in Cairo 700, half size, `ink-muted` (optional).
- On light grounds use `habibi-mark.svg`; on `nile-green` or the dark theme use `habibi-mark-sand.svg`.
- Never add a dot above or below the ح (it becomes خ or ج), never stretch, outline or recolor the arch outside the palette.

## 3. Color

Six brand colors, each with a job. The UI is mostly sand and ink; color is spent on meaning.

| Token | Hex | Role |
| --- | --- | --- |
| `nile-green` | #174D3B | The brand. Logo, primary actions, headers |
| `egyptian-sand` | #F2E5CC | The ground. Paper, panels, text on green |
| `terracotta` | #C66C48 | Warmth. Illustration, streaks, big display accents |
| `nile-turquoise` | #5BAFA5 | Flow. Progress, the Nile, dark-theme primary |
| `papyrus-gold` | #E7BD70 | Reward. XP, stars, achievements, the sun |
| `cairo-night` | #26342F | Ink and the dark theme |

Rules:

- Roughly **60% sand surfaces, 25% ink, 10% nile-green, 5% everything else**.
- Text never sits on raw `terracotta` or `nile-turquoise` at body size: use `terracotta-deep` (#A9532F, 5.2:1 with white) and `turquoise-deep` (#2B7A72) for text and small fills.
- Gold is only for rewards. If it is not XP, a medal or the sun, it is not gold.
- Correct/wrong feedback uses `success` (teal) and `danger` (brick) **plus** a check or X icon; gender uses `masc` (teal) and `fem` (terracotta) **plus** the words Eril / Dişil. Color never carries meaning alone.
- Two themes: **Sand** (light, default) and **Cairo Night** (dark). In the dark theme the primary turns `nile-turquoise` with dark ink on it.

## 4. Typography

| Family | Use |
| --- | --- |
| **Plus Jakarta Sans** (400–800) | All Turkish and English UI. Friendly geometric shapes, excellent Turkish glyphs (ç, ğ, ı, İ, ş, ö, ü) |
| **Cairo** (500–800), fallback IBM Plex Sans Arabic | All Arabic. Designed in Egypt, round and modern, pairs with Jakarta's x-height |

- Arabic is set **one step larger** than the Turkish next to it and with taller line height (about 1.6) so the dots and descenders breathe.
- Every Arabic run gets `dir="rtl"` and `lang="ar"`; Turkish stays `dir="ltr"`. Mixed lines isolate each run (`unicode-bidi: isolate`, class `hb-ar`).
- Transliteration is always **italic 600 in `translit`**, directly under the Arabic.
- Headlines use tight negative tracking; captions are uppercase with +0.8px tracking.

## 5. Language rules (content fundamentals)

**Interface voice: Turkish, warm, short, a little Egyptian.** We speak like a Cairene friend who learned Turkish: encouraging, never formal, sprinkled with Egyptian words the learner already knows.

| Moment | Write | Don't write |
| --- | --- | --- |
| Start | Yalla, başlayalım! | Derse başlamak için tıklayınız. |
| Correct | Harika! +10 XP | Cevabınız doğrudur. |
| Wrong | Neredeyse! Doğru cevap: شكراً *shukran* | Yanlış cevap. |
| Lesson done | Mabrouk! Dersi bitirdin 🎉 | Ders tamamlandı. |
| Streak | 7 günlük seri, devam habibi! | Seri: 7 |

- Use *sen*, never *siz*. Sentence case. One emoji at most, only on celebrations.
- Numbers in Turkish format: 1.240 XP, %60.

**Learning language: Egyptian Arabic (Masri), never Modern Standard Arabic.**

| Turkish | Egyptian ✓ | MSA ✗ |
| --- | --- | --- |
| Nasılsın? (erkeğe) | إزيك؟ *izzayyak?* | كيف حالك؟ |
| Nasılsın? (kadına) | إزيك؟ *izzayyik?* | كيف حالكِ؟ |
| Ne yapıyorsun? | إنت عامل إيه؟ *enta 'amel eh?* / إنتي عاملة إيه؟ *enti 'amla eh?* | ماذا تفعل؟ |
| İstiyorum | عايز / عايزة *'ayez / 'ayza* | أريد |
| Ne? | إيه؟ *eh?* | ماذا؟ |
| Şimdi | دلوقتي *dilwa'ti* | الآن |

- **Gender is shown everywhere it matters.** Turkish has no grammatical gender, so this is the #1 surprise for our learners. Any word or sentence that changes with the listener's gender is shown in both forms, labelled *Eril (erkeğe)* / *Dişil (kadına)*.
- **Transliteration** is simple Latin a Turkish reader can pronounce: doubled letters for stress (*izzayyak*), an apostrophe for ع and the Cairene glottal stop (*'amel*, *dilwa'ti*), no academic diacritics. We mention "Franco" (3 = ع, 7 = ح) as a fun fact, but don't teach with it.
- Every vocabulary item carries: Arabic, transliteration, Turkish, gender (when relevant), and one short example sentence.

## 6. Shape, space and depth

- **Radius**: soft and friendly. `radius-md` 16px buttons and options, `radius-lg` 24px cards, `radius-xl` 32px hero frames, `radius-pill` for XP and progress.
- **Spacing**: 4px base: 4, 8, 12, 16, 24, 32, 48, 64. Cards pad `space-6` on desktop and `space-4` on mobile.
- **Depth**: interactive things have a **solid 3–6px bottom edge** in a darker shade (`brand-press`, `highlight-press`) and drop onto it when pressed: tactile, toy-like, never glossy. Resting cards get the soft `shadow-card`; only modals and hover get `shadow-lift`. No gradients except the subtle stripe in the progress fill.

## 7. Illustration and pattern

- **Mişmiş** (مشمش, "apricot"), an apricot-gold Egyptian cat with kohl-lined eyes and a beaded wesekh collar, is the learning buddy. Mişmiş appears on the landing hero, empty states, lesson completion and achievement unlocks, never mid-question where it would distract.
- **Cairo skyline**: pyramids, a mosque dome and minarets, a felucca on the Nile, a palm and a gold sun. Use it as a page footer band or completion-screen backdrop.
- **Patterns**: the *mashrabiya* 8-point star lattice (gold lines on `nile-green`, for hero panels and the dark header) and *Nile waves* (turquoise lines on sand, for section dividers). Patterns stay at low contrast behind content, never behind body text.
- Illustration style: flat shapes from the six brand colors, rounded joins, a 3.5px `cairo-night` outline only on characters. No gradients, no photoreal pharaoh art, no fake hieroglyphs.

## 8. Iconography

[Lucide](https://lucide.dev) icons, 2–2.5px stroke, round caps and joins, sized 18–24px, colored with `currentColor`. Filled variants only for the reward set (star, flame, lightning, heart). Core set: `play`, `volume-2`, `check`, `x`, `lock`, `star`, `flame`, `zap`, `heart`, `book-open`, `languages`, `copy`, `trophy`, `map`.

## 9. Motion

Motion rewards and guides; it never delays. Buttons drop 4px on press (120ms). Progress bars ease over 500ms. Correct answers bounce once; achievements pop in with a slight overshoot and a burst of gold confetti. The current lesson node pulses a turquoise ring. Everything respects `prefers-reduced-motion`: elements appear in their final state.

## 10. Components

Logo, Button, VocabCard, QuizOption, Feedback, ProgressXP, LessonNode, GenderToggle and AchievementBadge each have a live preview and usage notes in this system. Class names use the `hb-` prefix; all values come from the tokens here.
