"""말풍선 글·사진 프레임·이모지·글자 스티커·수달 정리 테스트"""
from playwright.sync_api import sync_playwright
import os, http.server, threading, functools, sys, subprocess, re, json
D=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.join(D,'../android/assets')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
B=f'http://127.0.0.1:{srv.server_port}/index.html'; bad=[]; errs=[]
def ck(n,c):
    if not c: bad.append(n)
    print(('✅ ' if c else '❗ ')+n)
subprocess.run(['convert','-size','900x500','gradient:orange-blue','/tmp/ph.jpg'])
PUT="(items)=>new Promise(r=>{const q=indexedDB.open('tori',3);q.onsuccess=()=>{const t=q.result.transaction('pages','readwrite');t.objectStore('pages').put({id:'abcdef1',date:'2026-12-01',at:1,up:1,v:2,paper:'plain',bg:'#FFFFFF',items});t.oncomplete=()=>{q.result.close();r()}}})"
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (360,320):
        T=f'{w} '; g=br.new_context(viewport={'width':w,'height':760},accept_downloads=True).new_page(); g.route('https://api.github.com/**',lambda r:r.fulfill(json={'tag_name':'v0.9.0'}))
        g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:m.type=='error' and errs.append(m.text[:200]))
        def a(n,v=None):
            g.locator(f'[data-a="{n}"]'+(f'[data-v="{v}"]' if v is not None else '')).first.click(timeout=5000)
            if n=='stkAdd' and g.locator('#app.writing').count() and g.locator('#sheet [data-a=close]').count(): g.locator('#sheet [data-a=close]').click()
        def blank():
            for _ in range(3):
                if g.locator('#ty').count(): g.keyboard.press('Enter')
                if g.locator('[data-a=stk]').count(): return
                r=g.locator('#stage svg').bounding_box(); g.mouse.click(r['x']+r['width']*.97,r['y']+r['height']*.98); g.wait_for_timeout(80)
        def tab(c): blank(); a('stk'); a('stkCat',c); g.wait_for_timeout(100)
        items=lambda:g.locator('#stage [data-i]').count()
        g.goto(B); g.wait_for_timeout(400); a('write'); g.wait_for_timeout(100); blank()
        # 말풍선 20개: 글이 안쪽에 들어가는지
        for i in range(20):
            tab('말풍선'); a('stkAdd',f'@t{i:02}'); g.wait_for_timeout(30); a('bubTx'); g.fill('#tv','오늘 정말 행복했어'); a('txOk')
            if w==360: g.locator('#stage').screenshot(path=f'/tmp/b{i:02}.png')
            ok=items()==2
            z=g.evaluate("+document.querySelector('#stage [data-i=\"1\"] text').getAttribute('font-size')")
            if not ok or z<10: ck(T+f'말풍선 {i} 글자 {z}',False)
            a('undo'); a('undo')
        ck(T+'말풍선 20개에 글',items()==0)
        tab('글자'); ck(T+'글자 22개·안 잘림',g.locator('[data-a=glAdd]').count()==22); g.screenshot(path=f'/tmp/k{w}g.png'); a('glAdd','0'); ck(T+'글자 넣고 고치기',g.locator('[data-a=txEdit]').count()==1)
        tab('음식'); g.screenshot(path=f'/tmp/k{w}e.png'); ck(T+'이모지 칸 없음',g.locator('[data-v="이모지"],[data-v^="~"]').count()==0); a('stkAdd','@e00'); ck(T+'음식 스티커',items()==2)
        tab('사진 프레임'); g.screenshot(path=f'/tmp/k{w}f.png')
        with g.expect_file_chooser() as fc: a('frAdd','4')
        fc.value.set_files('/tmp/ph.jpg'); g.wait_for_timeout(300); ck(T+'프레임에 사진',items()==3 and g.locator('#stage image').count()==3)
        g.locator('[data-a=close]').click() if g.locator('#dim').is_visible() else None
        for i in range(4,10):
            a('shape'); 
            if i==4: g.screenshot(path=f'/tmp/k{w}s.png')
            a('shapeOk',str(i)); g.locator('#stage').screenshot(path=f'/tmp/f{i}.png')
        a('shape'); a('shapeOk','0'); ck(T+'네모로 되돌림',g.locator('#stage image').count()==2); a('shape'); a('shapeOk','8')
        blank(); a('photo') if False else None
        g.set_input_files('#file','/tmp/ph.jpg'); g.wait_for_timeout(300); ck(T+'다음 사진은 폴라로이드',g.locator('#stage [data-i="3"] rect').count()==1)
        a('undo'); tab('말풍선'); a('stkAdd','@t02'); a('bubTx'); g.fill('#tv','안녕'); a('txOk'); blank(); a('done'); n=items(); g.reload(); g.wait_for_timeout(400); a('page'); ck(T+'다시 열어도 그대로',items()==n==5)
        if w==360:
            a('pageMenu')
            with g.expect_download(timeout=20000) as d: a('saveImg')
            d.value.save_as('/tmp/exp.png'); g.wait_for_timeout(200); g.locator('#stage').screenshot(path='/tmp/scr.png')
        a('back')
        # 달력: 스티커는 붙고, 글자·프레임·이모지 탭은 없음
        a('calPick'); ck(T+'달력 탭',g.locator('[data-v="글자"],[data-v="사진 프레임"],[data-v="수달"],[data-v="이모지"]').count()==0); a('stkCat','음식'); n0=g.locator('.day image').count(); a('stkAdd','@e01'); g.locator('.day').nth(2).click(); ck(T+'달력 스티커',g.locator('.day image').count()>n0); a('calEnd')
        # 예전 일기의 수달은 그대로
        g.evaluate(PUT,[{'t':'st','k':'@o01','x':180,'y':250,'s':1.5,'r':0},{'t':'st','k':'~<b>','x':80,'y':250,'s':1.5,'r':0},{'t':'st','k':'~😊','x':80,'y':350,'s':1,'r':0}]); g.evaluate("localStorage.setItem(Object.keys(localStorage).find(k=>/recent$/.test(k)),JSON.stringify(['~😊','@e00']))"); g.reload(); g.wait_for_timeout(400); a('page','abcdef1'); ck(T+'예전 이모지 그대로',g.locator('#stage text',has_text='😊').count()==1); ck(T+'예전 수달 그대로·이상한 이모지 무시',g.locator('#stage image').count()==1 and g.locator('#stage b').count()==0); a('edit'); blank(); a('stk'); ck(T+'최근에 이모지 없음',g.locator('[data-a=stkAdd]').count()==1)
    br.close()
print('오류',errs[:5]); print('실패',bad); sys.exit(bool(errs or bad))
