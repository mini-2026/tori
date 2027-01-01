from playwright.sync_api import sync_playwright
import subprocess, sys, os, math, http.server, threading, functools
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../android/assets')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{srv.server_port}/index.html'
errs=[]; bad=[]; shots=[]
def ck(n,c):
    if not c: bad.append(n)
AUD="""()=>{const o=[];if(document.documentElement.scrollWidth>innerWidth)o.push('가로넘침');
const v=document.querySelector('#view');if(v.scrollWidth>v.clientWidth+1)o.push('view넘침');
for(const b of document.querySelectorAll('button:not(#ver):not(.ai-chk):not(.bar .mid)')){const r=b.getBoundingClientRect();if(!r.width)continue;if(r.height<43.5||r.width<40)o.push('작음 '+(b.ariaLabel||b.textContent).slice(0,12)+' '+r.width.toFixed()+'x'+r.height.toFixed());if(b.closest('.tools')&&b.scrollWidth>b.clientWidth+1)o.push('잘림 '+b.textContent)}return [...new Set(o)].slice(0,6)}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in((360,640),(320,640),(430,900)):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=True,color_scheme='dark'); g=c.new_page()
        g.route('https://api.github.com/**',lambda r:r.fulfill(json={'tag_name':'v0.9.0'}))
        g.on('request',lambda q:(q.url.startswith(('http://127.0.0.1','data:','blob:','https://api.github.com')) or errs.append('바깥 주소 '+q.url)))
        g.on('requestfailed',lambda q:errs.append('못 읽음 '+q.url)); g.on('pageerror',lambda e:errs.append(str(e)))
        g.on('console',lambda m:m.type=='error' and errs.append(m.text[:200]))
        def go(): g.goto(BASE); g.wait_for_timeout(450)
        def a(n,v=None):
            if n!='tyOk' and g.locator('[data-a=tyOk]').count(): g.locator('[data-a=tyOk]').click()
            g.locator(f'[data-a="{n}"]'+(f'[data-v="{v}"]' if v is not None else '')).first.click(timeout=5000)
            if n=='stkAdd' and g.locator('#app.writing').count() and g.locator('#sheet [data-a=close]').count(): g.locator('#sheet [data-a=close]').click()
        def au(n):
            r=g.evaluate(AUD);
            if r: bad.append(f'{w} {n}: {r}')
            if w==360:
                g.wait_for_timeout(230); g.screenshot(path=f'/tmp/s{len(shots):02}.png'); shots.append(n)
        go(); ck('빈 시작',g.locator('.hello').count()==1); ck('밝게',g.evaluate("document.documentElement.dataset.look")=='light'); au('empty')
        a('write'); g.wait_for_timeout(150); au('typing'); a('stk'); g.wait_for_timeout(200); au('stk'); a('stkCat','메모지'); au('memo stk'); [(a('stkCat',c),g.wait_for_timeout(120),au(c)) for c in ('토끼랑 병아리','음식','일상')]; ck('수달 없음',g.locator('[data-v="수달"]').count()==0); [(a('stkCat',c),g.wait_for_timeout(120),au(c)) for c in ('계절·기념일','말풍선','글자','사진 프레임')]; a('stkCat','토끼랑 병아리'); a('stkAdd','@a01'); ck('추가',g.locator('[data-i]').count()==1); au('sel')
        r=g.locator('#stage svg').bounding_box(); k=r['width']/360
        def P(x,y): return r['x']+x*k,r['y']+y*k
        t0=g.locator('[data-i="0"]').get_attribute('transform')
        g.mouse.move(*P(180,150)); g.mouse.down(); g.mouse.move(*P(100,250),steps=4); g.mouse.up(); t1=g.locator('[data-i="0"]').get_attribute('transform'); ck('이동 '+t1,'translate(100.0 250.0)' in t1)
        hb=g.locator('#ov circle').nth(1).bounding_box(); g.mouse.move(hb['x']+8,hb['y']+8); g.mouse.down(); g.mouse.move(hb['x']+60,hb['y']+40,steps=4); g.mouse.up()
        ck('크기',g.locator('[data-i="0"]').get_attribute('transform')!=t1)
        a('undo'); ck('되돌리기',g.locator('[data-i="0"]').get_attribute('transform')==t1); a('redo')
        g.mouse.click(*P(340,460)); a('text'); g.fill('#tv','오늘은 정말 즐거운 하루였어요 그래서 길게 길게 써 보는 일기 <script>\n둘째 줄 😀'); au('text'); a('txOk'); a('small'); wb=g.locator('#ov [data-w]').bounding_box(); x0=g.locator('[data-i="1"] tspan').count(); g.mouse.move(wb['x']+wb['width']*.6,wb['y']+wb['height']/2); g.mouse.down(); g.mouse.move(wb['x']-90*k,wb['y']+10,steps=4); g.mouse.up(); ck('글 칸 너비',g.locator('[data-i="1"] tspan').count()>x0); a('txEdit'); a('txS','label'); a('txOk')
        g.mouse.click(*P(340,20)); a('tape'); g.wait_for_timeout(250); au('tape'); a('stkAdd','@v00'); g.mouse.click(*P(340,20))
        a('paper'); au('paper'); a('pp','draw'); a('close')
        a('draw'); g.mouse.move(*P(60,400)); g.mouse.down(); g.mouse.move(*P(200,440),steps=6); g.mouse.up(); ck('손글씨',g.locator('[data-d]').count()==1); au('draw')
        a('penK','erase'); g.mouse.click(*P(130,420)); ck('지우개',g.locator('[data-d]').count()==0); a('undo'); a('drawEnd')
        subprocess.run(['convert','-size','400x300','gradient:orange-blue','/tmp/ph.jpg'])
        g.set_input_files('#file',['/tmp/ph.jpg','/tmp/ph.jpg']); g.wait_for_timeout(500); ck('사진2장',g.locator('#stage image[href^="data:"]').count()==2); a('shape'); au('shape'); a('shapeOk','3'); a('undo'); g.mouse.click(*P(340,560)); 
        subprocess.run("convert -size 500x500 xc:'#dfe8e0' -fill '#c33' -draw 'circle 250,250 250,110' -fill '#fff' -draw 'circle 200,220 200,200' /tmp/ap.jpg",shell=True)
        g.set_input_files('#file','/tmp/ap.jpg'); g.wait_for_timeout(300); a('shape'); a('cutS'); g.wait_for_selector('#cv'); g.wait_for_timeout(250); au('cut auto')
        al=g.evaluate("(()=>{const c=document.querySelector('#cv'),d=c.getContext('2d'),q=(x,y)=>d.getImageData(x,y,1,1).data[3];return [q(30,30),q(c.width/2|0,c.height/2|0)]})()"); ck(f'배경 지움 {al}',al[0]==0 and al[1]>240)
        a('cutK','hand'); cb=g.locator('#cv').bounding_box(); import math
        def cp(i): return cb['x']+cb['width']*(.5+.35*math.cos(i*math.pi/10)),cb['y']+cb['height']*(.5+.35*math.sin(i*math.pi/10))
        g.mouse.move(*cp(0)); g.mouse.down(); [g.mouse.move(*cp(i),steps=2) for i in range(1,20)]; g.mouse.up(); au('cut hand'); a('cutK','auto'); a('cutOk'); ck('오린 스티커',g.locator('#stage image[href^="data:"]').count()==3); a('small')
        g.mouse.click(*P(340,560)); a('stk'); a('stkCat','내 스티커'); ck('내 스티커',g.locator('[data-a=mineAdd]').count()==1); au('mine'); a('close')
        a('paper'); a('tplSave'); ck('틀 저장',g.locator('[data-a=tplUse]').count()==1); au('tpl'); a('close'); g.mouse.click(*P(340,560)); au('photo')
        n=g.locator('[data-i],[data-d]').count(); a('done'); au('read'); go(); ck('저장유지',g.locator('.strip .th').count()==1 and g.locator('.day>img').count()==1); au('cal')
        a('page'); ck(f'내용유지 {n}',g.locator('#stage [data-i],#stage [data-d]').count()==n)
        a('pageMenu'); au('menu'); a('more1'); a('done'); ck('빈장정리',g.locator('.strip .th').count()==1)
        a('page'); a('pageMenu'); a('more1'); n1=g.locator('[data-i],[data-d]').count(); a('paper'); a('tplUse'); ck('틀 넣기',g.locator('[data-i],[data-d]').count()==n); a('done'); a('back'); ck('하루 두 장',g.locator('.day em').count()==1); a('write'); au('two'); a('close')
        a('mon','-1'); ck('지난달',g.locator('.strip').count()==0); a('day'); a('stk'); a('stkAdd'); a('done'); a('back'); ck('쓴 달로 돌아옴','11월' in g.locator('h1').get_attribute('aria-label')); a('monNow')
        g.click('#ver'); g.click('[data-vk=size][data-vv=l]'); au('info'); g.click('[data-vk=theme][data-vv=dark]'); g.click('.ai-sheet .shx'); au('dark'); a('page'); a('edit'); au('ed dark'); a('done')
        a('pageMenu'); a('delPage'); k0=g.locator('.strip .th').count(); g.click('#toast button'); ck('되살리기',g.locator('.strip .th').count()==k0+1)
        g.click('#ver'); g.click('[data-vk=theme][data-vv=light]'); g.click('[data-vk=size][data-vv=s]'); g.click('.ai-sheet .shx')
        for i in range(2): a('page'); a('pageMenu'); a('delPage')
        a('mon','-1'); a('page'); a('pageMenu'); a('delPage'); ck('모두 지움',g.locator('.hello').count()==1); a('monNow')
        a('demoOn'); ck('알림 사라짐',not g.locator('#toast').is_visible()); ck('작년 오늘',g.locator('.memo').count()==1); au('demo'); g.locator('.memo').scroll_into_view_if_needed(); au('memo'); g.locator('.strip [data-a=page]').first.click(); au('demo page'); a('demoOff'); ck('예시 안섞임',g.locator('.hello').count()==1)
        go(); ck('예시 저장안됨',g.locator('.hello').count()==1)
        if w==360:
            a('demoOn')
            for m in range(12):
                g.wait_for_timeout(60); g.locator('#sc').screenshot(path=f'/tmp/m{(12-m):02}.png'); r=g.evaluate(AUD); ck(f'달 {m} {r}',not r); a('mon','-1')
            subprocess.run('montage /tmp/m[0-9][0-9].png -tile 4x -geometry +4+4 /tmp/mon.png',shell=True)
        c.close()
    b.close()
print('오류',errs[:5]); print('실패',*bad,sep='\n'); print(list(enumerate(shots)))
sys.exit(bool(errs or bad))
