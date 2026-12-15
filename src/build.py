import os
d=os.path.dirname(os.path.abspath(__file__))+'/'
r=lambda f:open(d+f,encoding='utf-8').read()
tpl=r('template.html')
css='\n'.join(r(f) for f in ['style.base.css','style.add.css','style.add2.css','style.add3.css','style.add4.css','style.add5.css','style.add6.css','style.add7.css','style.add8.css','style.add9.css','style.add10.css','style.add11.css'] if os.path.exists(d+f))
parts=['00-data.js','00b-data-worlds.js','00c-data-v3.js','00d-data-v4.js','00e-data-v5.js','00f-data-v6.js','00g-data-v7.js','00h-data-v8.js','00i-data-v10.js','00j-data-v11.js','01-core.js','02-ginny.js','03-audio.js','04-questions.js','04b-more-questions.js','04c-worlds2.js','04d-worlds3.js','05-views.js','07-corner.js','08-extras.js','09-learn.js','10-library.js','11-studio.js','12-house.js','13-feel.js','14-polish.js','15-road.js','16-install.js','17-feel2.js','18-teach.js','19-help.js','20-return.js','21-quiet.js','22-stage.js','23-more.js','24-v9.js','25-v10.js','26-v10b.js','27-v11.js','28-v11b.js','06-flow.js']
js='\n'.join(r(p) for p in parts)
out=tpl.replace('/*CSS*/',css).replace('/*JS*/',js)
PWA='<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Gintora"><meta name="apple-mobile-web-app-status-bar-style" content="default">'
out=out.replace('<!--PWA-->',PWA if os.environ.get('PWA') else '')
dest=os.environ.get('OUT',d+'../numberlings/index.html')
os.makedirs(os.path.dirname(dest),exist_ok=True)
open(dest,'w',encoding='utf-8').write(out)
print('built',len(out),'bytes ->',dest)
