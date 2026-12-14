# Return visits: how Gintora brings a child back kindly

Everything here is free, offline, and cannot be lost. There are no streaks, no countdowns, no "you missed" messages, no notifications to the child and no mystery boxes.

| Feature | What it does | Where |
|---|---|---|
| Greeting | Ginny greets by time away (same day, next day, a few days, a week, a month) and time of day. She may recall one thing from last time. She never counts days or mentions what was missed. | `20-return.js` `retVisit` |
| Nest gift | One free gift per calendar day, shown wrapped before opening. It is a sticker, a cosy thing, a friend's postcard or a song. Items already owned are skipped, so the collection completes. There are no rarities. After a week or more away, the first gift is a welcome-back item. | `giftPick` |
| Seed | The child plants a seed. It grows with real time (sprout in half an hour, bloom in under two days). It never wilts. Time is never shown to the child. | `seedStage` |
| Mission twist | Each weekday has its own ending after the mission: Sleepy Sunday, Helper Monday, Song Tuesday, Friend Wednesday, Story Thursday, Picnic Friday, Create Saturday. Each mission also adds one page to a 14-page storybook, "Ginny's Big Trip". | `TWISTS`, `BTRIP` |
| Doors | Three doors (Moon Garden, Rainbow Bridge, Dragon Sky) open at 50, 100 and 150 Number Gems. Each opens a new room in Ginny's home and a new fable. They open with learning only, never time or money. | `DOORS` |
| Journal | Milestones are recorded the first time they are true. Existing progress is recorded quietly so nothing floods in. | `MOM` |
| Story of the month | A calendar rotation of the stories already in the library. | `monthBook` |

## Not included on purpose
Streak counters, loss warnings ("Ginny is sad you left"), countdown rewards, escalating login bonuses, push nudges aimed at the child, loot-box gifts, and streak freezes. `tests/run29.py` checks the strings and the screens for these.

## For the native app later
- A local notification for parents, opt-in, at most weekly, never aimed at the child.
- Gift and seed state is already stored in `profile.ret`, so it can sync to an account.
