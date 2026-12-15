# Safety self-audit

Generated 2026-12-15 by `audit.py`. **This is a self-check, not an independent certification.**

It scans the built app for code that could contact other sites, collect data, or reach device sensors.

- `numberlings/index.html`: 614,290 bytes, sha256 `9a5549632d0c5ec3`; storage keys found: gintora.art, gintora.dr., gintora.v, gintora.v1, numberlings.v1

| Check | Result | Detail |
|---|---|---|
| numberlings/index.html: no web addresses other than XML namespaces | PASS |  |
| numberlings/index.html: no use of fetch( | PASS |  |
| numberlings/index.html: no use of XMLHttpRequest | PASS |  |
| numberlings/index.html: no use of sendBeacon | PASS |  |
| numberlings/index.html: no use of WebSocket | PASS |  |
| numberlings/index.html: no use of EventSource | PASS |  |
| numberlings/index.html: no use of geolocation | PASS |  |
| numberlings/index.html: no use of camera/microphone | PASS |  |
| numberlings/index.html: no use of cookies | PASS |  |
| numberlings/index.html: no use of Bluetooth/USB | PASS |  |
| numberlings/index.html: no use of contacts/clipboard read | PASS |  |
| numberlings/index.html: no use of eval | PASS |  |
| numberlings/index.html: no use of external script/iframe | PASS |  |
| numberlings/index.html: no analytics, ad or crash-report vendors | PASS | [] |
| sw.js: fetch only for same-origin GET requests | PASS | ['r'] |
| sw.js: no web addresses | PASS |  |
| sw.js: no push or background sync | PASS |  |

**Result: ALL PASS**

What this does not prove: it cannot prove the absence of every possible leak (for example a browser extension, or the device voice),
and it is not a legal review. See `safety-badge-readiness.md` for the human steps an independent programme needs.
