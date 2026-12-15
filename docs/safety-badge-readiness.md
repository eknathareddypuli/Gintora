# Independent safety badge: readiness plan

Gintora does **not** hold a safety certification today. This page lists what the app already does, and the human steps that remain.
Never display a badge or the words "certified" or "approved" until a programme has issued one in writing.

## Programmes worth applying to
- **kidSAFE Seal Program** (children's privacy and safety certification, US).
- **Apple Kids Category** and **Google Play Families** reviews (store rules for apps made for children).
- **COPPA** (US), **GDPR-K / Article 8** (EU/UK, including the UK Children's Code) and **India's DPDP Act** (verifiable parental consent) for the law itself.
- Optional: an independent privacy audit from a firm that reviews apps for children.

## Already in place (verified by `audit.py` and the test suite)
| Area | Status |
|---|---|
| No ads, no analytics, no crash-report vendors, no third-party code | Verified by `audit.py` on every release |
| No network calls (no fetch, XHR, WebSocket, beacons) | Verified by `audit.py`; tests also assert zero network requests on every screen |
| No accounts, chat, photos, camera, microphone, location, contacts | Verified by `audit.py` |
| All data stays on the device (nickname, avatar, progress, pictures) | In-app Safety self-check shows what is stored |
| Grown-up gate for settings, reports and any future purchase | In place and tested |
| No pressure design (streaks, timers shown to the child, lives, loot boxes, leaderboards, guilt messages) | Word and behaviour checks in the tests |
| Calm start: nothing speaks, plays or chimes unprompted on the map and Studio | Tested |
| Offline voice only (device voices or bundled recordings) | In place |
| Delete everything in one place | In Settings |

## Still needed (human and legal steps)
1. **Privacy policy page** at a public address (a draft is in `site/privacy.html`). Have a lawyer review it for each target country.
2. **A named contact** for privacy questions (an email address on the policy and in the app's store listing).
3. **Verifiable parental consent plan** before any feature that collects data (accounts, sync, purchases through the stores are handled by the store).
4. **Subscription disclosures**: price, billing period, how to cancel, refund route, shown before payment and handled by the store.
5. **Application and fee** for the chosen programme, and a review by them of the shipped app (not this repo).
6. **Store reviews**: complete the Kids Category / Families questionnaires honestly (no ads, no tracking, no third-party SDKs).
7. **Accessibility statement** (the app has large targets, reduced motion, high contrast and text size; document them).
8. **Re-audit on every release**: run `python3 audit.py` and the safety tests; attach the output.

## Honest wording for the website
> Gintora has no ads, no tracking and no accounts. Everything stays on your device. We publish our own safety audit and test results. We are applying for independent certification.

Only change "are applying for" after you have actually applied.
