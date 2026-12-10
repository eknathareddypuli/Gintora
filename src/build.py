import os
d=os.path.dirname(os.path.abspath(__file__))+'/'
r=lambda f:open(d+f,encoding='utf-8').read()
tpl=r('template.html')
css='\n'.join(r(f) for f in ['style.base.css','style.add.css','style.add2.css','style.add3.css','style.add4.css'] if os.path.exists(d+f))
parts=['00-data.js','00b-data-worlds.js','00c-data-v3.js','00d-data-v4.js','01-core.js','02-ginny.js','03-audio.js','04-questions.js','04b-more-questions.js','04c-worlds2.js','04d-worlds3.js','05-views.js','07-corner.js','08-extras.js','09-learn.js','10-library.js','11-studio.js','12-house.js','13-feel.js','14-polish.js','06-flow.js']
js='\n'.join(r(p) for p in parts)
out=tpl.replace('/*CSS*/',css).replace('/*JS*/',js)
dest=os.environ.get('OUT',d+'../numberlings/index.html')
os.makedirs(os.path.dirname(dest),exist_ok=True)
open(dest,'w',encoding='utf-8').write(out)
print('built',len(out),'bytes ->',dest)
