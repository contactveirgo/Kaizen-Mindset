import base64
s=open('/home/user/w/src.html').read()
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
s=s.replace('__ANTON__',b('/home/user/w/anton.woff2')).replace('__JP__',b('/home/user/w/jp.woff2')).replace('__GSAP__',open('/home/user/w/node_modules/gsap/dist/gsap.min.js').read())
open('/home/user/w/index.html','w').write(s)
