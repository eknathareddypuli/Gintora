# Native app notes (iOS and Android)

Things the web build cannot do well, and what to use when Gintora becomes a native app.

## Animation
- **Ginny and the friends as vector rigs.** Use Rive (state machines for happy, thinking, sleepy, sneeze, hiccup, proud) or Lottie for one-shot moments. Keep one rig per character, with named inputs such as `mood`, `lookX`, `lookY`, `talking`.
- **Lip-sync from recorded voice.** Drive the mouth from the audio level of each clip. Three mouth shapes are enough for ages 3 to 8.
- **Haptics.** One soft tap for a right answer. Nothing for a wrong answer. Respect Calm mode and the system "reduce motion" setting.
- **Ambient sound per world.** Layer a quiet loop under the music and duck it when a voice line plays.
- **Frame budget.** Animate position, scale, rotation and opacity only. Target 60 fps on a low-end Android phone. Pause backgrounds while a question is on screen, as the web build does.

## Content that needs recording
`voice-script.csv` lists every line with an id. Story arc lines use ids like `arc_0_i`, `arc_0_b1` and `arc_0_f`. Help Ginny uses fixed phrases (`hg_*`) with number clips, so the numbers 0 to 20 need their own recordings. Fable morals use `bkm_NN`.

## Not done in the web build
- Telugu and Hindi voice and text.
- Recorded narrator and friend voices (the web build uses voices built into the device).
- Store listings, age ratings and parental-gate review.
