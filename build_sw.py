# Rebuilds sw.js: run after changing any file. Bumps the version from file hashes.
import hashlib,os,json
root=os.path.dirname(os.path.abspath(__file__))
def h(p):return hashlib.sha1(open(os.path.join(root,p),'rb').read()).hexdigest()[:10]
shell=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png']
assets={}
for d in ['kokoro','hanami','speech']:
    for f in sorted(os.listdir(os.path.join(root,d))):
        p=d+'/'+f; assets[p]=h(p)
sv=hashlib.sha1(''.join(h(p) for p in shell[1:]).encode()).hexdigest()[:10]
tpl=open(os.path.join(root,'sw.template.js')).read()
open(os.path.join(root,'sw.js'),'w').write(tpl.replace('__VERSION__',sv).replace('__SHELL__',json.dumps(shell)).replace('__ASSETS__',json.dumps(assets,indent=0)))
print('shell version',sv,'assets',len(assets))
