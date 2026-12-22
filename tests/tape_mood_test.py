"""기분 기록·테이프 만들기·백업 테스트"""
from playwright.sync_api import sync_playwright
import os, http.server, threading, functools, sys, subprocess, datetime, re, json, base64
D=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.join(D,'../android/assets')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
B=f'http://127.0.0.1:{srv.server_port}/index.html'; bad=[]; errs=[]
SEAL=re.search(r'SEAL="""(.*?)"""',open(D+'/feature_test.py').read(),re.S)[1]
def ck(n,c):
    print(('✅ ' if c else '❗ ')+n)
    if not c: bad.append(n)
subprocess.run(['convert','-size','900x500','pattern:checkerboard','-scale','300%','+level-colors','#d9626c,#fbf6ec','/tmp/pt.jpg'])
subprocess.run(['convert','-size','90x1400','gradient:orange-blue','/tmp/pt2.jpg']); open('/tmp/pt3.jpg','w').write('no')
FIT="()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.mg button,.tps button,.mc *,.mq *,#stamp *,#sheet button')].every(e=>e.scrollWidth<=e.clientWidth+1||getComputedStyle(e).display=='inline')&&[...document.querySelectorAll('.mg button,.tps button')].every(e=>{const r=e.getBoundingClientRect();return r.height>=48&&r.width>=47})"
with sync_playwright() as p:
    br=p.chromium.launch()
    for w,size in((320,''),(360,''),(430,''),(360,'l')):
        T=f'{w}{size} '; g=br.new_context(viewport={'width':w,'height':760},accept_downloads=True).new_page(); g.route('https://api.github.com/**',lambda r:r.fulfill(json={'tag_name':'v0.9.0'}))
        g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:m.type=='error' and errs.append(m.text[:200]))
        g.clock.set_fixed_time(datetime.datetime(2026,12,22,20,0)); day=lambda d:g.locator(f'.day[data-v="2026-12-{d:02}"]')
        def tp():
            r=g.locator('#stage svg').bounding_box(); g.mouse.click(r['x']+r['width']*.9,r['y']+r['height']*.8); g.click('[data-a=tape]',timeout=5000)
        g.goto(B); g.wait_for_timeout(400)
        if size: g.evaluate("document.documentElement.dataset.size='l'")
        ck(T+'기분 묻기·맞음',g.locator('.mq').count()==1 and g.evaluate(FIT)); g.screenshot(path=f'/tmp/t{w}{size}1.png')
        g.click('[data-a=moodSet][data-v="0"]'); ck(T+'오늘 기분',g.locator('.mq').count()==0 and '기분 신나요' in day(22).get_attribute('aria-label') and '1일' in g.inner_text('.mc'))
        g.click('#toast button'); ck(T+'되돌리기',g.locator('.mq').count()==1); g.click('[data-a=moodSet][data-v="1"]')
        g.click('[data-a=moodPick]'); ck(T+'날짜별 막대 맞음',g.evaluate(FIT)); g.click('[data-a=moodSel][data-v="3"]'); day(20).click(); day(21).click(); day(21).click(); day(25).click()
        ck(T+'지난 날만·다시 누르면 지움','슬퍼요' in day(20).get_attribute('aria-label') and '기분' not in day(21).get_attribute('aria-label') and '기분' not in day(25).get_attribute('aria-label')); g.screenshot(path=f'/tmp/t{w}{size}2.png'); g.click('[data-a=calEnd]')
        g.reload(); g.wait_for_timeout(400); ck(T+'다시 열어도 남음',g.locator('.day[aria-label*="기분"]').count()==2)
        if size: g.evaluate("document.documentElement.dataset.size='l'")
        g.click('#fab'); g.fill('#ty','테이프 일기'); g.click('[data-a=tyOk]'); tp(); ck(T+'테이프 창',g.locator('.tps [data-a=stkAdd]').count()==19 and g.evaluate(FIT)); g.screenshot(path=f'/tmp/t{w}{size}3.png')
        for f in('/tmp/pt.jpg','/tmp/pt2.jpg'):
            g.set_input_files('#tfile',f); g.wait_for_selector('#tcv'); g.wait_for_timeout(200)
            if f=='/tmp/pt.jpg': g.screenshot(path=f'/tmp/t{w}{size}4.png')
            for z in'021':
                g.click(f'[data-a=tpZ][data-v="{z}"]'); b=g.locator('#tcv').bounding_box(); g.mouse.click(b['x']+b['width']*.95,b['y']+b['height']*.97)
                ck(T+f'{f[5:8]} 크기{z} 빈틈 없음',g.evaluate("(()=>{const d=document.querySelector('#tpv').getContext('2d').getImageData(12,0,696,126).data;for(let i=3;i<d.length;i+=4)if(d[i]<235)return false;return true})()"))
            g.click('[data-a=tapeOk]'); g.wait_for_timeout(100); ck(T+'붙음',g.locator('#stage image').count()>=1); g.click('[data-a=flat]'); tp()
        ck(T+'내 테이프 2개',g.locator('[data-a=tpMine]').count()==2)
        g.click('[data-a=tpEd]'); g.locator('[data-a=tpMine]').first.click(); ck(T+'지우기',g.locator('[data-a=tpMine]').count()==1); g.click('#toast button'); ck(T+'지우기 되돌리기',g.locator('[data-a=tpMine]').count()==2)
        g.click('[data-a=tpEd]'); g.click('[data-a=close]')
        g.set_input_files('#tfile','/tmp/pt3.jpg'); g.wait_for_timeout(300); ck(T+'못 여는 사진','열 수 없어요' in g.inner_text('#toast'))
        g.click('[data-a=stk]'); ck(T+'베이지 토끼 없음',g.locator('[data-a=stkCat][data-v="토끼"]').count()==0)
        g.click('[data-a=stkCat][data-v="내 스티커"]'); ck(T+'내 스티커엔 테이프 없음',g.locator('[data-a=mineAdd]').count()==0); g.click('[data-a=close]')
        g.click('[data-a=done]'); g.click('[data-a=back]'); ck(T+'달력 칸은 테이프 대신 일기 그림+작은 기분',day(22).locator('image').count()==1 and day(22).locator('svg.mm').count()==1); g.evaluate("document.querySelector('.mc').scrollIntoView()"); g.screenshot(path=f'/tmp/t{w}{size}5.png')
    # 백업: 망가진 값은 빼고, 기분·테이프·예전 토끼는 그대로
    src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
    pg=dict(id='abcdef123',at=1,date='2026-12-05',paper='grid',bg='#FFFFFF',items=[dict(t='im',src=src,w=300,h=52.5,tp=1,cut=1,f=0,x=100,y=100,s=1,r=0),dict(t='st',k='@r00',x=100,y=300,s=1,r=0)])
    blob=g.evaluate(SEAL,['pw123456',json.dumps(dict(v=1,pages=[pg],mine=[dict(id='abcdef130',src=src,w=300,h=52.5,at=1,tp=1)],mood=[dict(id='2026-12-03',m=2,up=1),dict(id='2026-12-04',m=9,up=1),dict(id='x"><b>',m=1),dict(id='2026-12-06',m='1'),None]))]); open('/tmp/mt.tori','wb').write(base64.b64decode(blob))
    g=br.new_context(viewport={'width':360,'height':760},accept_downloads=True).new_page(); g.clock.set_fixed_time(datetime.datetime(2026,12,22,20,0)); g.route('https://api.github.com/**',lambda r:r.fulfill(json={'tag_name':'v0.9.0'})); g.on('pageerror',lambda e:errs.append(str(e))); g.goto(B); g.wait_for_timeout(300)
    g.set_input_files('#bak','/tmp/mt.tori'); g.fill('#p1','pw123456'); g.click('[data-a=resGo]'); g.wait_for_selector('.strip',timeout=20000); t=g.inner_text('#toast'); ck('불러오기 '+t,'기분 1일을' in t and '4개' in t)
    ck('기분 하나만',g.locator('.day[aria-label*="기분"]').count()==1); g.click('.strip .th'); ck('예전 토끼 그대로',g.locator('#stage image').count()==2)
    g.click('[data-a=pageMenu]')
    with g.expect_download() as d: g.click('[data-a=saveImg]')
    d.value.save_as('/tmp/tm.png'); ck('이미지 저장',os.path.getsize('/tmp/tm.png')>20000)
    g.click('[data-a=back]'); g.evaluate("APP_INFO.backup.save()"); g.fill('#p1','pw123456'); g.fill('#p2','pw123456')
    with g.expect_download(timeout=20000) as d: g.click('[data-a=bakGo]')
    d.value.save_as('/tmp/mt2.tori'); q=br.new_context().new_page(); q.goto(B); q.set_input_files('#bak','/tmp/mt2.tori'); q.fill('#p1','pw123456'); q.click('[data-a=resGo]'); q.wait_for_selector('#toast:has-text("불러왔")',timeout=20000); ck('백업 왕복',"기분 1일" in q.inner_text('#toast'))
    br.close()
print('오류',errs[:6]); print('실패',bad); sys.exit(bool(errs or bad))
