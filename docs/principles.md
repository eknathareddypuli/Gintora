# Gintora design principles (enforced by tests/run30.py)

## Don't copy
- No licensed characters, music or brand names. All characters, fables, songs and episodes are original.
- No streaks, countdowns, "limited time", lives, hearts, battles, loot, leaderboards or scores shown to the child.
- No mid-lesson paywalls. Nothing purchasable in the prototype; no purchase buttons or external links on any child screen.
- No grind loops. Gems come from learning and never gate fun.
- Run30 scans every new voice line and every new screen for these words and fails the build if any appear.

## v8 additions
- Quiet Play: six no-text, no-score, no-timer toys.
- Ginny Theatre: 3 original episodes, about 1 minute each (not 2-3). Lines are read aloud with device voices until recorded.
- Movement breaks: 5 breaks of 6 steps with a safety line first.
- Show Ginny: 4-question check. Can raise a skill (max +3), never lowers it, gives no gems, touches no stats.
- Routines (parent-gated editing, 2-8 steps) and Kind/Brave actions: no streaks; "another idea" is free.
- Ginny grows with the child: ages 6-8 see Coach Ginny names and older-kid praise (toggle "I'm bigger now").

## Accessibility limits (honest)
- "Clear reading text" = plain system fonts (Verdana-style) with wider spacing. It is NOT OpenDyslexic.
- Large buttons, high contrast (>= 7:1 checked), slower voice, reduced motion respected.
- Full switch-scanning is not in the web prototype; planned for the native app.
- Big-mode greetings/praise use device voice; they need their own recordings if a clip pack is added.

## v9 notes

New in v9: parent welcome (voice speed, daily play goal, promises), a five-sparkle first minute, season and weather cards, story vocabulary (3 words in each of 20 stories), a three-way phonics circuit (listen, move, trace), and a rest card after the play goal.

Honest limits:
- Weather is whatever the child taps. Nothing is looked up, no location, no network.
- The region for seasons is a manual setting in Grown-ups > Settings.
- Trace has no stroke-order arrows.
- New lines use the device's text-to-speech until recordings replace them (see voice-script.csv, 1998 lines).
- The rest card never locks the app. "One more go" snoozes it for 10 minutes. The child never sees a clock.

## v10 notes and honest limits

- Drawing and tracing feedback is shape coverage only. It checks that ink covers most of the glyph and stays near it. It never says "wrong"; a retry turns the helper on.
- "Bring it to life" moves the whole picture (float, wiggle, sway, flutter, breathe, bounce). It does not animate limbs.
- Parallax follows the finger or scroll only. There is no device tilt. It is off in calm mode.
- Each child keeps their newest 12 pictures, saved as small JPEGs. Grown-ups can tidy the oldest or delete all.
- Drafts autosave at lower resolution to this device only.
- The garden shows flowers, never numeric scores. Spaced review returns a missed item in a different form, and no question is asked more than twice in a round.
- Evening colours are automatic from 19:00 to 06:00 (or on/off), always on at bedtime, and off under high contrast.
- New voice lines use device speech until recorded; see voice-script.csv.

## v11 notes and honest limits

- **Calm start (default on).** On the map, home, Studio, garden and Ginny's home, nothing speaks, plays music or makes a sound unless the child's own touch on that screen caused it. Arriving on a screen is quiet. Lessons still speak, because non-readers need the questions read aloud. Grown-ups can switch this off.
- **Weighted touch.** A small press and spring using the Web Animations API on buttons only (never the drawing canvas). Off in calm mode and with reduced motion.
- **Idle surprises.** Silent and visual only (hop, yawn, look, a butterfly). At most one per quiet spell, at least 45 seconds apart, 8 per visit, never during lessons, never asking for a tap, off in calm mode. Grown-ups can switch it off. No guilt messages when a child leaves.
- **Story Maker** uses templates, not generated text, so it is offline and always safe: 8 friends x 6 places x 6 things = 288 stories, all checked for length and wording. Names are spoken by the device voice until recorded.
- **Picture times** counts rows, one at a time. Age 6-7 up to 5 x 5; age 7-8 up to 10 x 10. No timers, no scores.
- **Maths by drawing.** Pizza cuts are preset equal slices (halves to eighths), not freehand, so fractions are always equal. The clock snaps to 5 minutes; the hour hand follows the minute hand like a real clock.
- **Safety self-check.** `audit.py` scans the build for network calls, third-party code, sensors and trackers and writes `docs/safety-audit.md`. The in-app card shows live facts. It is a self-check, not a certification. See `docs/safety-badge-readiness.md` for the steps to earn one.
