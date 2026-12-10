# Ginny the Baby Dragon: character bible and voice guide
Tagline: **Learn with a baby dragon**

## Who Ginny is
- A small, round, teal baby dragon with orange wings, golden horns, a cream tummy and rosy cheeks. Original character.
- Age feel: about 4. Curious, kind, a bit silly, always on the child's side.
- Her wish: to light the five Lanterns (Garden, Ocean, Space, Trail, Bakery) with Number Gems, with the child's help.
- Catchphrase: **"Roar-some!"** (used for praise; plays a short chime).
- She makes mistakes on purpose sometimes ("Ginny says it is 5. Is she right?") so the child gets to teach her.

## Rules for everything she says
1. Never says "wrong", "no", "incorrect" or "failed". Use "almost", "let us look together", "so close".
2. Short sentences, at most 10 words where possible, concrete words.
3. Always "let us", "together", "we". She never lectures.
4. No pressure words: no "hurry", "quick", "last chance", no countdowns.
5. Celebrate effort and noticing, not only answers.
6. Calm, never sarcastic, never scary. Her roar is a cute squeak.

## Voice casting brief
- Warm, bright, smiling voice of a kind older sibling or friendly early-years teacher. Not a cartoon baby voice; clear and slow enough for 3 to 5 year olds.
- Neutral accent, easy to understand worldwide (a neutral English accent). Record the same voice for every line.
- Pace: relaxed. Leave about 0.3 s of silence at the start and end of every clip (the app chains clips).
- Numbers (n_0 to n_100) and objects (o_*) must be read at an even pitch with no rising or falling intonation, so "How many" + "apples" + "are there?" sounds like one sentence.

## Recording and file spec
- Use `voice-script.csv` (447 lines, including letter names `l_*` and letter sounds `ls_*`): columns `id, category, text, direction`.
- Export mono, 44.1 kHz, MP3 (about 64 kbps), normalised to about -16 LUFS, peaks under -1 dB. File name = `id` plus `.mp3`, for example `praise_01.mp3`.
- Folder layout next to `index.html`: `audio/en/<id>.mp3`.
- Then open the game file and change `const CLIP_PACK=false;` to `true` (it is in the audio part of the source). If any clip is missing, Ginny falls back to the device's built-in offline voice for that line, so partial packs are safe.
- Never use an online or cloud voice at play time. Recordings stay in the package so the game keeps working offline and no child data leaves the device.
- Cost-saving order: record `praise`, `retry`, `hint`, `ginny` and `story` first (about 100 lines), then `question`, `number`, `object`, `fraction`, `song`.

## Where lines appear
| Category | When it plays |
|---|---|
| praise | after a correct answer ("Roar-some!" is line 1) |
| retry / hint | after a first miss; the hint names the likely slip (for example counting off by one) |
| question, number, object, fraction | chained to read the question aloud |
| ginny | hatching, taps on Ginny, quest, breaks, number-line hint |
| story | each world's intro and lantern win, and the final festival |
| song | the two counting songs |

## Localisation
Keep the `id` the same in every language and put clips in `audio/<lang>/`. Premium languages can ship as new clip packs.

## Safety and compliance
- No names, no personal questions, no chat. Ginny never asks the child for information.
- She never encourages longer play; break reminders are gentle and set by the grown-up.

## Until recordings exist (device voice)
Grown-ups can pick the voice and style (Gentle, Bright, Natural) under Grown-ups > Settings, and press "Hear Ginny" to test. Only offline voices installed on the device are listed. Quality differs by phone, which is why recorded clips are the best long-term answer.

## What changed in this version: 16 worlds, mapped by age

Children only see worlds that suit their age band (grown-ups can show all worlds in Settings). A child who has already earned a gem in a world keeps it.

| World | Ages | What it teaches |
|---|---|---|
| Counting Garden, Alphabet Meadow, Puzzle Park | 3–8 | Counting, letters and sounds, patterns, shapes, mosaics |
| Little Explorers | 3–5 | Colours, animal sounds, shadows |
| Feelings Forest | 3–7 | Feelings, kindness, staying safe |
| Add-Up Ocean, Word Pond, Wonder World | 4–8 | Adding, blending and sight words, science facts |
| Take-Away Space, Story Steps, Cupcake Bonds | 5–8 | Taking away, story order and questions, number bonds to 5, 10, 20 |
| Times Tables Trail, Fraction Bakery, Lily Hop Lake, Time Train, Money Market | 6–8 | Times tables, fractions, skip counting and numbers to 100, clocks, coins and change |

## New lines to record

`voice-script.csv` now has 829 lines (up from 447). Every voice id used by any question is in the file; nothing is missing. New groups: feelings and kindness scenarios (`fe_`, `kd_`, `lf_`, `fs_`), reading (`sf_`, `rp_`, sight words), story steps and short stories (`tf_`, `tn_`, `st_`, `sq_`), 48 Wonder World questions and facts (`wq_`, `wf_`), shop items (`it_`), 48 clock times (`tm_`), and Calm Corner lines.

Direction for the new groups:
- **Wonder facts:** a bright "Yes!" then the fact, clearly and slowly. Never scary, never a lecture.
- **Story lines:** storyteller voice, a small beat between each step ("First…, then…, then…").
- **Calm Corner ("Breathe in", "And breathe out", "Sweet dreams"):** softest, slowest takes. Record these at the quietest level.
- **Times:** say them exactly as read from a clock ("three thirty", "five o clock").

## Recorded voice and lip-sync

When recordings are added and `CLIP_PACK` is set to `true`, Ginny's mouth follows the loudness of each clip, so the lips match her real voice. This works when the app is served over http or https (not when opened as a local file). Until then she moves her mouth in a steady loop while the device voice speaks.
