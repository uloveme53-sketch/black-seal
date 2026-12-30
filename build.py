import base64,os
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
F='node_modules/@fontsource/'
def face(n,f,w,r):return f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/woff2;base64,{b(F+f)}) format('woff2');unicode-range:{r}}}"
AR='U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFC,U+200C-200F';LA='U+0000-00FF,U+2000-206F'
A='aref-ruqaa/files/aref-ruqaa-';X='ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-'
css=''.join([face('Ruqaa',A+'arabic-700-normal.woff2',700,AR),face('Ruqaa',A+'latin-700-normal.woff2',700,LA)]+[face('Plex',X+f'{s}-{w}-normal.woff2',w,r) for w in(500,700) for s,r in(('arabic',AR),('latin',LA))])
R=lambda p:open('src/'+p,encoding='utf8').read()
h=f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><title>الختم الأسود</title><style>{css}{R('style.css')}</style></head><body><div id="app"></div><script>{R('engine.js')}</script><script>{R('art.js')}</script><script>{R('audio.js')}</script><script>{R('fx.js')}</script><script>{R('ui.js')}
{R('story.js')}</script><script>{R('tut.js')}</script><script>FX.init();home();try{{AU.boot()}}catch(e){{}}checkUpd();</script></body></html>'''
os.makedirs('dist',exist_ok=True);open('dist/index.html','w',encoding='utf8').write(h);print(len(h))
