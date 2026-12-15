s=open('run32.py').read().split('\n')
i=next(k for k,l in enumerate(s) if l.startswith('with sync_playwright'))
j=next(k for k,l in enumerate(s) if l.strip().startswith('b.close()'))
body=s[i+1:j]
k0=next(k for k,l in enumerate(body) if '# ---------- content' in l)
setup=body[:k0];rest=body[k0:]
groups=[];cur=[]
for l in rest:
    if l.startswith('    ') and not l.startswith('     ') and not l.strip().startswith('#') and cur:
        groups.append(cur);cur=[l]
    else:cur.append(l)
groups.append(cur)
out=s[:i+1]+['    global pg,cx,b']+setup+['    pg.set_default_timeout(3000)','    def G(code):',"        try: exec(code,globals(),globals())","        except Exception as e: errs.append('EXC '+str(e).split(chr(10))[0][:140]+' @ '+code.strip()[:70])"]
for g in groups:
    out.append('    G(%r)'%'\n'.join(x[4:] for x in g))
out+=s[j:]
open('run32g.py','w').write('\n'.join(out))
