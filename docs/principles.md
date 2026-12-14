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
