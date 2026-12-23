import base64,json
s=open('/home/user/w/hb/src.html').read()
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
s=s.replace('__ANTON__',b('/home/user/w/anton.woff2')).replace('__GSAP__',open('/home/user/w/node_modules/gsap/dist/gsap.min.js').read()).replace('__SEG__',open('/home/user/w/hb/seg.json').read())
open('/home/user/w/hb/index.html','w').write(s)
