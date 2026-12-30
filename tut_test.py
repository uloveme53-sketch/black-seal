from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);x=b.new_context(viewport={'width':384,'height':800},device_scale_factor=1.5,has_touch=True,is_mobile=True);g=x.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/game/dist/index.html');S=lambda n:g.screenshot(path='/home/claude/vid/'+n+'.png')
    g.tap('[data-a=new]');g.tap('[data-a=start]');g.wait_for_timeout(300);g.locator('.nd.can').first.tap();g.wait_for_timeout(1300)
    T=lambda:g.evaluate("()=>document.querySelector('.bub p')?.textContent.slice(0,28)")
    print(1,T());S('u1');g.tap('.bub [data-a=tnext]');g.wait_for_timeout(400);print(2,T());g.touchscreen.tap(190,300);g.wait_for_timeout(500);print(3,T());S('u2')
    # العب البطاقة المضاءة بلمستين حقيقيتين
    def play(sel):
        for _ in range(2):
            r=g.evaluate("s=>{const e=document.querySelector(s);const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.55]}",sel);g.touchscreen.tap(*r);g.wait_for_timeout(420)
    u=g.evaluate("()=>{const s=document.querySelector('.spot').getBoundingClientRect();const el=[...document.querySelectorAll('.hand .card')].find(e=>{const r=e.getBoundingClientRect();return Math.abs(r.left-6-s.left)<3});return el&&el.dataset.u}")
    play(f'.hand .card[data-u="{u}"]');g.wait_for_timeout(1200);print(4,T(),g.evaluate("()=>[c.hand.length,c.last]"));g.tap('.bub [data-a=tnext]');g.wait_for_timeout(500);print(5,T());S('u3')
    play('.hand .card.ec');g.wait_for_timeout(250);S('u4');g.wait_for_timeout(1300);print(6,T(),g.evaluate("()=>[c.hand.length,c.en[0].hp,c.block]"));g.tap('.bub [data-a=tnext]');g.wait_for_timeout(400);print(7,T())
    g.tap('[data-a=end]');g.wait_for_timeout(200);print('during',T());g.wait_for_timeout(3800);print(8,T(),g.evaluate("()=>[c.turn,busy]"));g.tap('.bub [data-a=tnext]');g.wait_for_timeout(300)
    print('done',T(),g.evaluate("()=>[meta.tut2,TUT.on]"));
    # بطاقة مكبرة مع شرح الكلمات
    g.evaluate("()=>{c.hand.push(G.mk('crack'),G.mk('sip'));c.energy=3;draw()}");g.wait_for_timeout(300);r=g.evaluate("()=>{const e=document.querySelector('.hand .card:last-child').getBoundingClientRect();return[e.right-20,e.top+60]}");g.touchscreen.tap(*r);g.wait_for_timeout(400);S('u5')
    print(er);b.close()
