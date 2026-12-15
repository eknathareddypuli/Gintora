#!/usr/bin/env python3
"""Gintora safety self-audit. Scans the built app for anything that could contact other sites,
collect data, or reach the device's sensors. Writes docs/safety-audit.md. Exit code 1 on any FAIL.
This is a self-check, not an independent certification."""
import re,sys,hashlib,datetime,os
here=os.path.dirname(os.path.abspath(__file__))
targets=[p for p in sys.argv[1:]] or [os.path.join(here,'..','numberlings','index.html')]
extra=[os.path.join(here,'pwa','sw.js')]
FORBID_API={
 'fetch(':r'\bfetch\s*\(','XMLHttpRequest':r'XMLHttpRequest','sendBeacon':r'sendBeacon','WebSocket':r'\bWebSocket\b','EventSource':r'\bEventSource\b',
 'geolocation':r'geolocation','camera/microphone':r'getUserMedia|mediaDevices','cookies':r'document\.cookie','Bluetooth/USB':r'navigator\.(bluetooth|usb)',
 'contacts/clipboard read':r'navigator\.(contacts|clipboard\.read)','eval':r'\beval\s*\(|new Function\s*\(','external script/iframe':r'<script[^>]+src=|<iframe|<form[^>]+action='}
FORBID_VENDOR=r'google-analytics|googletagmanager|gtag\(|doubleclick|adsbygoogle|facebook\.net|connect\.facebook|mixpanel|segment\.(io|com)|sentry|firebase|amplitude|hotjar|clarity\.ms|appsflyer|adjust\.com|branch\.io|onesignal|crashlytics'
res=[];fails=0
def chk(name,ok,detail=''):
    global fails
    res.append((name,'PASS' if ok else 'FAIL',detail))
    if not ok:fails+=1
out=[]
for t in targets:
    s=open(t,encoding='utf-8').read();h=hashlib.sha256(s.encode()).hexdigest()[:16];name=os.path.basename(os.path.dirname(os.path.abspath(t)))+'/'+os.path.basename(t)
    urls=sorted(set(u for u in re.findall(r'https?://[^\s"\'`<>)\\]+',s) if not u.startswith(('http://www.w3.org/','https://www.w3.org/'))))
    chk(f'{name}: no web addresses other than XML namespaces',not urls,', '.join(urls[:6]))
    for k,rx in FORBID_API.items():
        m=re.findall(rx,s);chk(f'{name}: no use of {k}',not m,f'{len(m)} found' if m else '')
    v=re.findall(FORBID_VENDOR,s,re.I);chk(f'{name}: no analytics, ad or crash-report vendors',not v,str(v[:4]))
    keys=sorted(set(re.findall(r"(?:KEY|OLDKEY|ART_KEY)\s*=\s*'([^']+)'",s))|set(re.findall(r"'(gintora\.[a-z.]+)",s)))
    out.append((name,h,len(s),keys))
for f in extra:
    if os.path.exists(f):
        s=open(f,encoding='utf-8').read()
        calls=re.findall(r'fetch\s*\(([^)]*)\)',s)
        chk('sw.js: fetch only for same-origin GET requests',all(c.strip() in('e.request','request','event.request','r') for c in calls) and 'origin!==location.origin)return' in s.replace(' ',''),str(calls))
        chk('sw.js: no web addresses',not re.findall(r'https?://',s))
        chk('sw.js: no push or background sync',not re.search(r'\b(push|sync)\b[\'"]',s))
doc=['# Safety self-audit','',f'Generated {datetime.date.today()} by `audit.py`. **This is a self-check, not an independent certification.**','',
 'It scans the built app for code that could contact other sites, collect data, or reach device sensors.','']
for name,h,n,keys in out:doc.append(f'- `{name}`: {n:,} bytes, sha256 `{h}`; storage keys found: {", ".join(keys) or "n/a"}')
doc+=['','| Check | Result | Detail |','|---|---|---|']+[f'| {a} | {b} | {c} |' for a,b,c in res]
doc+=['',f'**Result: {"ALL PASS" if not fails else str(fails)+" FAIL"}**','','What this does not prove: it cannot prove the absence of every possible leak (for example a browser extension, or the device voice),',
 'and it is not a legal review. See `safety-badge-readiness.md` for the human steps an independent programme needs.']
os.makedirs(os.path.join(here,'docs'),exist_ok=True)
open(os.path.join(here,'docs','safety-audit.md'),'w').write('\n'.join(doc)+'\n')
print('AUDIT',len(res),'checks,',fails,'fail')
for a,b,c in res:
    if b=='FAIL':print(' FAIL',a,c)
sys.exit(1 if fails else 0)
