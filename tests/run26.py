import re
html=open('/home/claude/numberlings/index.html',encoding='utf-8').read()
js=html[html.index('<script'):]
errs=[]
# 1. forbidden APIs: network, tracking, notifications, ads
for pat,why in [(r'\bfetch\(','fetch'),(r'XMLHttpRequest','xhr'),(r'WebSocket','websocket'),(r'sendBeacon','beacon'),(r'Notification\.|new Notification|requestPermission','notifications'),(r'\bgtag\(|analytics|googletag|adsbygoogle|facebook\.net|doubleclick','tracking/ads'),(r'(?<![.\w])(alert|confirm|prompt)\(','browser dialogs'),(r'document\.cookie','cookies'),(r'geolocation|getUserMedia|navigator\.mediaDevices','sensors')]:
    for m in re.finditer(pat,js,re.I):
        c=js[max(0,m.start()-40):m.end()+40].replace('\n',' ')
        if re.search(r'\bno\s+(\w+\s+)?(\w+,\s+no\s+)?'+re.escape(m.group(0)),c,re.I):continue
        errs.append((why,c))
# 2. dark-pattern wording in anything the child or parent reads
BAD=r"\b(streak|lives|game over|time'?s up|hurry|limited time|only today|don'?t miss|buy now|subscribe|upgrade now|you lose|you lost|loot|spin the wheel|unlock with|watch an ad|rate us|share to unlock|your friends are)\b"
txt=re.sub(r'<style.*?</style>','',html,flags=re.S)
ALLOW=re.compile(r"(\bno\s+(\w+\s+)?(lives|streak|hurry|loot)|lives (in|only)|live in|\.streak|streak[:=,'\)]|SPECIAL\.streak|There is no hurry|nobody lives)",re.I)
for m in re.finditer(BAD,txt,re.I):
    ctx=txt[max(0,m.start()-14):m.end()+16]
    if ALLOW.search(ctx):continue
    errs.append(('dark-pattern word',txt[max(0,m.start()-50):m.end()+40].replace('\n',' ')))
# 3. no countdown shown to the child
for m in re.finditer(r'class="[^"]*\b(timer|countdown|clock-ticking)\b',js):errs.append(('timer in view',js[m.start()-30:m.end()+30]))
# 4. wrong-answer sound is soft: low-urgency, short
m=re.search(r"oops:\[\[(\d+),([\d.]+)\],\[(\d+),([\d.]+)\]\]",js)
if not m: errs.append(('oops sound not found',''))
else:
    f1,d1,f2,d2=map(float,m.groups())
    if not(f1<=400 and f2<=400 and d1+d2<=.6): errs.append(('oops sound too harsh',m.group(0)))
# 5. no red cross/shake on wrong answers in CSS
css=re.search(r'<style[^>]*>(.*?)</style>',html,re.S).group(1)
for m in re.finditer(r'\.(wrong|bad|oops|err)[^{]*\{[^}]*(shake|#f00|red)[^}]*\}',css):errs.append(('harsh wrong style',m.group(0)[:100]))
# 6. parent-only areas: settings are behind the gate
if "data-act=\"grownups\"" not in js: errs.append(('grownups gate missing',''))
# 7. nothing purchasable
for m in re.finditer(r'(₹|\$|€)\s?\d+(\.\d\d)?\s*(/|per)\s*(month|year)|in-app purchase',txt,re.I):errs.append(('price text',txt[m.start()-40:m.end()+40]))
print('avoid-list findings:',len(errs));[print(e) for e in errs[:25]]
