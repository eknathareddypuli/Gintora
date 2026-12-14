# Gintora: Kids World

Learn with a baby dragon. A calm learning world for ages 3 to 8: maths, phonics, read-aloud stories, science, life skills, a creative studio and Ginny's home.

**No ads. No tracking. No data sale. Offline by default.** No accounts, no chat, no links out, a parent gate, original characters only.

## What is inside
- 20 worlds mapped by age band (children only see worlds that suit their age): maths, phonics, words and stories, thinking, feelings, helpers' town, explorer camp, number tower.
- Learning design: adaptive difficulty, spaced review ("Ginny forgot something"), mistake-aware hints, placement quest, three mastery stars, grown-up report (print it), Maths Track with five stages and printable certificates.
- Phonics Path (7 units), 12 original read-aloud storybooks with word highlighting, Bedtime mode.
- Creative Studio (draw, colour pages, sticker scenes, design your dragon), Ginny's home, growth stages with an evolution cutscene.
- Landing page with a playable demo and a one-page privacy policy in `site/`.

## Layout
- `index.html` – the built single-file app (open it or host it anywhere)
- `src/` – source parts; run `python3 src/build.py` (set `OUT=path` to choose the output file)
- `site/` – landing page (`build_site.py` regenerates it) and `privacy.html`
- `docs/` – Ginny character and voice guide, voice recording script (`voice-script.csv`)
- `tests/` – Playwright checks (`run12` question validation, `run13` full flow per age, `run19`/`run20` new features, `run21` landing page)

Nothing is purchasable in this prototype. Never commit secrets.


## Install and offline
Build the web version with `PWA=1 python3 src/build.py` (set `OUT`). Serve the repo root over HTTPS. See `docs/install-and-offline.md`.

## Ginny's road
The map shows Ginny's road: one glowing next stop, a short strip on the map and a full winding road under My road. Stops finish at 3 gems.

## v7: return visits
A different greeting by time away, a free daily nest gift, a seed that grows with real time, weekday mission twists with a storybook, three doors that open with learning, and Ginny's journal. See `docs/return-visits.md`. No streaks, countdowns or loss messages; `tests/run29.py` checks this.
