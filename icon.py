from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def r(sz,out,bg,k):
        g=b.new_page(viewport={'width':sz,'height':sz});g.goto('file:///home/claude/game/dist/index.html')
        g.evaluate("([bg,k])=>{const h=`<svg viewBox='-50 -50 100 100' style='position:fixed;inset:0;width:100vw;height:100vh'>${bg?`<rect x='-50' y='-50' width='100' height='100' rx='20' fill='#a9b59a'/>`:''}${ART.g(0,0,0,k,ART.P.seal('#8e2424','#ece1c4'))}${ART.g(0,0,0,k*.62,ART.P.skull('#ece1c4','#8e2424'))}</svg>`;document.documentElement.style.background='transparent';document.body.style.background='transparent';document.body.innerHTML=h}",[bg,k])
        g.screenshot(path=out,omit_background=True);g.close()
    r(192,'android/res/mipmap-xxxhdpi/ic.png',True,1.9);r(96,'android/res/mipmap-xhdpi/ic.png',True,1.9);r(432,'android/res/drawable-nodpi/ic_fg.png',False,1.35);b.close()
