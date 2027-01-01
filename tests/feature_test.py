"""이미지 저장·백업(비밀번호·망가진 파일·나쁜 값)·폰 앱 연결·뒤로 가기 테스트"""
from playwright.sync_api import sync_playwright, Browser
import datetime as _dt
# 시험 일기가 2026년 12월 것이라 시계를 그때로 맞춘다 (해가 바뀌면 실패했음)
_nc=Browser.new_context
def _ctx(self,**k):
    c=_nc(self,**k); c.clock.install(time=_dt.datetime(2026,12,28,12,0)); return c
Browser.new_context=_ctx
import os, json, http.server, threading, functools, subprocess, sys, base64
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../android/assets')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
B=f'http://127.0.0.1:{srv.server_port}/index.html'
bad=[]; errs=[]
def ck(n,c):
    print(('✅ ' if c else '❗ ')+n)
    if not c: bad.append(n)
SEAL="""async([pw,data])=>{const te=new TextEncoder(),salt=new Uint8Array(16).fill(3),iv=new Uint8Array(12).fill(5);const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},await crypto.subtle.importKey('raw',te.encode(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt']);
const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode('TORIBAK1')},k,te.encode(data)));const b=[...te.encode('TORIBAK1'),...salt,...iv,...c];let s='';for(const x of b)s+=String.fromCharCode(x);return btoa(s)}"""
with sync_playwright() as p:
    br=p.chromium.launch()
    def page(init=None,**k):
        c=br.new_context(viewport={'width':390,'height':800},accept_downloads=True,**k); g=c.new_page()
        g.route('https://api.github.com/**',lambda r:r.fulfill(json={'tag_name':'v0.9.0'}))
        g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:m.type=='error' and errs.append(m.text[:200]))
        if init: g.add_init_script(init)
        g.goto(B); g.wait_for_timeout(500); return g
    def a(g,n,v=None):
        if n not in('tyOk','tyNl','back') and g.locator('[data-a=tyOk]').count(): g.locator('[data-a=tyOk]').click()
        g.locator(f'[data-a="{n}"]'+(f'[data-v="{v}"]' if v else '')+':visible').first.click(timeout=4000)
        if n=='stkAdd' and g.locator('#app.writing').count() and g.locator('#sheet [data-a=close]').count(): g.locator('#sheet [data-a=close]').click()
    def wt(g,sel,t):
        for _ in range(200):
            if g.locator(sel).count() and t in (g.locator(sel).first.text_content() or ''): return True
            g.wait_for_timeout(100)
        raise SystemExit(f'❗ 안내 문구 없음: {t} / '+(g.locator(sel).first.text_content() if g.locator(sel).count() else ''))
    toast=lambda g,t:wt(g,'#toast',t)
    subprocess.run(['convert','-size','400x300','gradient:orange-blue','/tmp/ph.jpg'])
    g=page(); a(g,'write'); a(g,'stk'); a(g,'stkAdd','@d05'); a(g,'text') if g.locator('[data-a=text]').count() else (g.mouse.click(370,600),a(g,'text'))
    g.fill('#tv','오늘의 일기 <b>&'); a(g,'txS','label'); a(g,'txOk'); g.mouse.click(380,560); a(g,'tape'); a(g,'stkAdd','@v05'); g.mouse.click(380,560)
    a(g,'stk'); a(g,'stkCat','메모지'); a(g,'stkAdd','메모.0'); g.mouse.click(380,560); g.set_input_files('#file','/tmp/ph.jpg'); g.wait_for_timeout(500); a(g,'done')
    g.screenshot(path='/tmp/x_page.png'); a(g,'pageMenu')
    with g.expect_download(timeout=30000) as d: a(g,'saveImg')
    d.value.save_as('/tmp/x_img.png'); out=subprocess.run(['identify','-format','%w %h %k','/tmp/x_img.png'],capture_output=True,text=True).stdout.split(); print(out); ck('이미지 저장 1080x1800',out[:2]==['1080','1800'] and int(out[2])>500)
    # 백업
    g.click('[data-a=back]'); g.click('#ver'); g.get_by_text('백업 파일로 저장').click(); g.fill('#p1','짧아'); a(g,'bakGo'); ck('짧은 비밀번호 막기','8자' in g.inner_text('#pe'))
    g.fill('#p1','비밀번호 12345'); g.fill('#p2','다름'); a(g,'bakGo'); ck('다른 비밀번호 막기','달라요' in g.inner_text('#pe'))
    g.fill('#p2','비밀번호 12345')
    with g.expect_download(timeout=30000) as d: a(g,'bakGo')
    d.value.save_as('/tmp/b.tori'); raw=open('/tmp/b.tori','rb').read(); ck('백업이 잠겨 있음',raw[:8]==b'TORIBAK1' and '오늘의'.encode() not in raw and b'data:image' not in raw)
    h=page()
    def res(h,f,pw):
        h.set_input_files('#bak',f); h.wait_for_timeout(300)
        if h.locator('#p1').count(): h.fill('#p1',pw); a(h,'resGo')
    res(h,'/tmp/b.tori','틀린 비밀번호'); wt(h,'#pe','다르거나'); ck('틀린 비밀번호로 안 열림',h.locator('.strip .th').count()==0); a(h,'close')
    res(h,'/tmp/b.tori','비밀번호 12345'); toast(h,'1장을 불러왔어요'); ck('다른 폰에서 불러오기',h.locator('.strip .th').count()==1)
    n=g.locator('.strip .th [data-i]').count(); ck(f'내용 그대로 {n}',n>=5 and h.locator('.strip .th [data-i]').count()==n)
    res(h,'/tmp/b.tori','비밀번호 12345'); toast(h,'이미 모두'); ck('두 번 불러와도 안 겹침',h.locator('.strip .th').count()==1)
    h.reload(); h.wait_for_timeout(500); ck('불러온 뒤 다시 열어도 남음',h.locator('.strip .th').count()==1)
    open('/tmp/bad1.tori','wb').write(raw[:200]+bytes([raw[200]^1])+raw[201:]); res(h,'/tmp/bad1.tori','비밀번호 12345'); wt(h,'#pe','망가졌'); ck('망가진 파일 막기',True); a(h,'close')
    open('/tmp/bad2.tori','wb').write(b'hello'*40); res(h,'/tmp/bad2.tori','x'); toast(h,'토리 백업 파일이 아니에요'); ck('다른 파일 막기',True)
    # 나쁜 값이 든 백업: 스크립트가 끼어들 수 없어야 함
    X='"><img src=x onerror=window.__pwn=1><script>window.__pwn=1</script>'; ok=dict(id='abcdef123',at=1,date='2026-12-05',paper='grid',bg='#FFFFFF',items=[])
    it=dict(x=100,y=100,s=1,r=0)
    evil=[dict(ok,items=[dict(it,t='tx',v=X,f='melody',c='#112233'),dict(it,t='tx',v='a',f='melody',c=X),dict(it,t='tx',v='a',f='constructor',c='#112233'),dict(it,t='st',k=X),dict(it,t='st',k='@__proto__'),dict(it,t='st',k='constructor.0'),dict(it,t='im',src='https://evil.example/a.png',w=50,h=50),dict(it,t='im',src='data:image/svg+xml;base64,AAAA',w=50,h=50),dict(it,t='im',src='data:image/png;base64,AAAA"'+X,w=50,h=50),dict(it,t='tp',k=X),dict(it,t='tp',k=99),dict(t='dr',p=[1,2,X,4],c='#112233',w=3),dict(t='dr',p=[1,2,3,4],c='red" onload="1',w=3),dict(it,t='tx',v='b',f='gaegu',c='#112233',x='1"'),None,5]),
          dict(ok,id=X),dict(ok,id='abcdef124',date=X),dict(ok,id='abcdef125',date='2026-13-45'),dict(ok,id='abcdef126',bg=X),dict(ok,id='abcdef127',paper='__proto__'),None,[],'x']
    blob=h.evaluate(SEAL,['pw123456',json.dumps(dict(v=1,pages=evil,mine=[dict(id='abcdef130',src=X,w=10,h=10,at=1)],tpl=[dict(ok,id='a'+X)]))]); open('/tmp/evil.tori','wb').write(base64.b64decode(blob))
    e0=len(errs); e=page(); res(e,'/tmp/evil.tori','pw123456'); toast(e,'1장을 불러왔어요'); e.wait_for_timeout(400)
    ck('나쁜 값은 빼고 글은 글자로만',e.evaluate('window.__pwn')is None and e.locator('.strip .th [data-i],.strip .th [data-d]').count()==1 and e.locator('img[src=x]').count()==0 and '<script>' in e.locator('.strip svg text').last.text_content() + e.locator('.strip').inner_text())
    # 폰 앱 연결(흉내)
    MOCK="window.__n={w:0,s:[]};window.Bridge={isApp:()=>true,version:()=>'1.0.0',openUrl(){},updateInBrowser(){__n.s.push('upd')},fileStart(){__n.w=0;return true},fileWrite(b){__n.w+=atob(b).length;return true},fileAbort(){},imageSave(n){__n.s.push(n+':'+__n.w);setTimeout(()=>onFileSaved('image',1),50)},backupSave(n){__n.s.push(n+':'+__n.w);setTimeout(()=>onFileSaved('backup',0),50)},bar(c,l){__n.bar=c+l}}"
    m=page(MOCK); a(m,'write'); a(m,'stk'); a(m,'stkAdd'); a(m,'done'); a(m,'pageMenu'); a(m,'saveImg'); toast(m,'갤러리에 이미지를'); x=m.evaluate('__n.s[0]'); print(x); ck('폰 앱 이미지 저장',x.startswith('tori-20') and int(x.split(':')[1])>20000)
    ck('상태 표시줄 색',m.evaluate('__n.bar')=='#F1F0EDtrue')
    bk=lambda:m.evaluate('window.onBackKey()'); a(m,'edit'); a(m,'stk'); r=[bk(),m.locator('#dim').is_hidden(),bk(),m.locator('[data-a=edit]').count()==1,bk(),m.locator('.cal').count()==1]; m.click('#ver'); r+=[bk(),m.locator('.ai-sheet').count()==0,bk()==False]; ck(f'뒤로 가기 차례 {r}',all(r))
    m.click('#ver'); m.get_by_text('백업 파일로 저장').click(); m.fill('#p1','abcdefgh'); m.fill('#p2','abcdefgh'); a(m,'bakGo'); toast(m,'취소'); ck('폰 앱 백업 저장',m.evaluate('__n.s[1]').startswith('tori-'))
    # 바로 쓰기
    y=page(); a(y,'write'); ck('새 일기는 바로 글쓰기',y.evaluate("document.activeElement.id")=='ty'); y.keyboard.type('오늘은 눈이 왔다'); a(y,'tyNl'); ck('줄 바꿈 뒤에도 계속 쓰기',y.evaluate("document.activeElement.id")=='ty'); y.keyboard.type('따뜻한 코코아'); y.keyboard.press('Shift+Enter'); y.keyboard.type('셋째 줄'); y.screenshot(path='/tmp/x_ty.png'); y.keyboard.press('Enter'); y.wait_for_timeout(150)
    ck('엔터로 끝내고 바로 옮기기·크기',y.locator('#ty').count()==0 and y.locator('#ov [data-h]').count()==1 and y.locator('#stage [data-i] tspan').count()==3 and y.locator('[data-a=large]').is_visible()); y.screenshot(path='/tmp/x_ty2.png')
    t0=y.locator('[data-i="0"]').get_attribute('transform'); bb=y.locator('[data-i="0"]').bounding_box(); y.mouse.move(bb['x']+30,bb['y']+20); y.mouse.down(); y.mouse.move(bb['x']+80,bb['y']+90,steps=4); y.mouse.up(); t1=y.locator('[data-i="0"]').get_attribute('transform'); hb=y.locator('#ov circle').nth(1).bounding_box(); y.mouse.move(hb['x']+9,hb['y']+9); y.mouse.down(); y.mouse.move(hb['x']+50,hb['y']+40,steps=4); y.mouse.up(); t2=y.locator('[data-i="0"]').get_attribute('transform'); ck('옮기고 키우기',len({t0,t1,t2})==3)
    y.mouse.click(380,560); a(y,'stk'); a(y,'stkCat','장식'); a(y,'stkAdd','@d00'); ck('그다음 스티커 넣기',y.locator('#stage [data-i]').count()==2); a(y,'done'); a(y,'back')
    y.locator('.day').nth(3).click(); y.keyboard.type('쓰다가 꺼짐'); y.wait_for_timeout(600); y.reload(); y.wait_for_timeout(500); ck('쓰던 글이 저장됨',y.locator('.strip .th').count()==2)
    y.locator('.day').nth(8).click(); a(y,'back'); ck('아무것도 안 쓰면 남지 않음',y.locator('.strip .th').count()==2); y.locator('.day').nth(8).click(); y.keyboard.type('ab'); y.keyboard.press('Backspace'); y.keyboard.press('Backspace'); y.keyboard.press('Enter'); y.wait_for_timeout(100); a(y,'done'); ck('썼다 지워도 남지 않음',y.locator('.strip .th').count()==2)
    y.locator('.day').nth(9).click(); y.keyboard.type('종이 누르기'); y.mouse.click(200,600); y.wait_for_timeout(150); ck('종이를 누르면 끝내기',y.locator('#ty').count()==0 and y.locator('#stage [data-i] tspan').count()==1); ck('뒤로 가기',y.evaluate('window.onBackKey()') and y.locator('[data-a=edit]').count()==1)
    # 빈 곳을 누르면 그 자리에 쓰기
    a(y,'edit'); y.mouse.click(200,420); ck('빈 곳 누르면 바로 쓰기',y.evaluate("document.activeElement.id")=='ty'); b0=y.locator('#ty').bounding_box(); ck(f"누른 자리에서 시작 {b0['x']:.0f},{b0['y']:.0f}",abs(b0['x']-200)<25 and abs(b0['y']-405)<25)
    y.keyboard.type('둘째 글 여기부터 쓰기 시작'); y.keyboard.press('Enter'); y.wait_for_timeout(150); n0=y.locator('#stage [data-i]').count(); ck('두 번째 글',n0==2 and y.locator('#ov [data-h]').count()==1)
    y.mouse.click(60,560); ck('고른 게 있으면 선택만 풀기',y.locator('#ty').count()==0 and y.locator('#ov [data-h]').count()==0); y.mouse.move(60,300); y.mouse.down(); y.mouse.move(160,380,steps=4); y.mouse.up(); ck('끌면 글쓰기 안 열림',y.locator('#ty').count()==0)
    y.mouse.click(60,560); y.keyboard.press('Enter'); y.wait_for_timeout(120); ck('빈 글은 안 생김',y.locator('#stage [data-i]').count()==n0); a(y,'undo'); ck('되돌리기 유지',y.locator('#stage [data-i]').count()==n0-1)
    a(y,'draw'); y.mouse.click(60,560); ck('손글씨 중에는 안 열림',y.locator('#ty').count()==0); a(y,'drawEnd'); y.mouse.click(60,600); y.set_viewport_size({'width':390,'height':420}); y.wait_for_timeout(200); y.screenshot(path='/tmp/x_kb.png'); b0=y.locator('#ty').bounding_box(); ck(f"키보드가 올라와도 보임 {b0['y']+b0['height']:.0f}",56<=b0['y'] and b0['y']+b0['height']<=420)
    # 달력 스티커
    q=page(); D=lambda d:q.locator(f'.day[data-v$="-{d:02}"]'); a(q,'calPick'); a(q,'stkCat','토끼랑 병아리'); a(q,'stkAdd','@a04'); q.screenshot(path='/tmp/x_stamp.png'); ck('고르면 붙이기 막대',q.locator('#stamp').is_visible() and q.locator('#fab').is_hidden())
    [D(i).click() for i in (3,5,24)]; ck('여러 날짜에 붙이기',q.locator('.day svg').count()==3); D(5).click(); ck('같은 스티커 다시 누르면 떼기',q.locator('.day svg').count()==2)
    a(q,'calPick'); a(q,'stkCat','장식'); a(q,'stkAdd','@d05'); D(3).click(); ck('다른 스티커로 바꾸기',q.locator('.day svg').count()==2 and q.locator('.cal svg image').first.get_attribute('href')!=q.locator('.cal svg image').last.get_attribute('href'))
    a(q,'calDel'); D(3).click(); ck('지우개',q.locator('.day svg').count()==1); D(9).click(); toast(q,'붙인 스티커가 없어요'); ck('붙이는 중 뒤로 가기',q.evaluate('window.onBackKey()') and q.locator('#stamp').is_hidden() and q.locator('#fab').is_visible())
    q.reload(); q.wait_for_timeout(500); ck('달력 스티커 저장',q.locator('.day svg').count()==1); q.screenshot(path='/tmp/x_cal.png'); D(24).click(); ck('끝내면 날짜는 일기로',q.locator('#stage').count()==1); a(q,'stk'); a(q,'stkCat','장식'); a(q,'stkAdd','@d00'); ck('일기 스티커는 일기에',q.locator('#stage [data-i]').count()==1); a(q,'done'); a(q,'back')
    ck('일기 쓴 날 점과 달력 스티커 우선',D(24).locator('u').count()==1 and D(24).locator('image').get_attribute('href')==q.evaluate("document.querySelector('.day[data-v$=\"-24\"] image').getAttribute('href')"))
    q.click('#ver'); q.get_by_text('백업 파일로 저장').click(); q.fill('#p1','abcdefgh'); q.fill('#p2','abcdefgh')
    with q.expect_download(timeout=30000) as d: a(q,'bakGo')
    d.value.save_as('/tmp/c.tori'); w=page(); res(w,'/tmp/c.tori','abcdefgh'); toast(w,'달력 스티커 1개를'); ck('달력 스티커 백업',w.locator('.day svg').count()==1)
    blob=h.evaluate(SEAL,['pw123456',json.dumps(dict(v=1,cal=[dict(id=X,k='@a04'),dict(id='2026-12-07',k=X),dict(id='2026-12-08',src='https://evil.example/a.png'),dict(id='2026-12-09',k='@__proto__'),dict(id='2026-12-10',k='@a04',up=1)]))]); open('/tmp/evil2.tori','wb').write(base64.b64decode(blob)); w2=page(); res(w2,'/tmp/evil2.tori','pw123456'); toast(w2,'4개는 뺐어요'); ck('나쁜 달력 값 막기',w2.locator('.day svg').count()==1 and w2.evaluate('window.__pwn') is None)
    # 1.0.0에서 쓰던 저장소를 그대로 이어 쓰기
    o=br.new_context(viewport={'width':390,'height':800}); z=o.new_page(); z.route('https://api.github.com/**',lambda r:r.fulfill(json={'tag_name':'v0.9.0'})); z.route('**/app.js',lambda r:r.fulfill(body='',content_type='text/javascript')); z.goto(B)
    z.evaluate("""()=>new Promise(r=>{const q=indexedDB.open('tori',1);q.onupgradeneeded=()=>['pages','mine','tpl'].forEach(n=>q.result.createObjectStore(n,{keyPath:'id'}));q.onsuccess=()=>{const t=q.result.transaction('pages','readwrite');t.objectStore('pages').put({id:'abcdef999',at:1,date:'2026-12-02',paper:'plain',bg:'#FFFFFF',v:2,items:[{t:'st',k:'@a00',x:9,y:9,s:1,r:0}]});t.oncomplete=()=>{q.result.close();r()}}})"""); z.unroute('**/app.js'); z.reload(); z.wait_for_timeout(600); a(z,'calPick'); a(z,'stkAdd'); z.locator('.day').first.click(); z.wait_for_timeout(200); z.reload(); z.wait_for_timeout(500); ck('업데이트해도 예전 일기 유지',z.locator('.strip .th').count()==1 and z.locator('.day svg').count()==2)
    # 새 버전
    v=br.new_context(viewport={'width':390,'height':800}).new_page(); v.route('https://api.github.com/**',lambda r:r.fulfill(json={'tag_name':'v9.0.0'})); v.add_init_script(MOCK); v.goto(B); v.wait_for_timeout(700)
    ck('새 버전이면 노란 표시','new' in (v.get_attribute('#ver','class') or '')); v.click('#ver'); v.screenshot(path='/tmp/x_info.png'); ck('업데이트 안내','새 버전(v9.0.0)' in v.inner_text('.ai-sheet'))
    f=br.new_context(viewport={'width':390,'height':800}).new_page(); f.route('https://api.github.com/**',lambda r:r.abort()); f.goto(B); f.wait_for_timeout(500); f.click('#ver'); ck('확인 실패를 최신으로 안 보임','확인하지 못했어요' in f.inner_text('.ai-sheet'))
    s=page(color_scheme='dark'); ck('다크 폰도 밝게',s.evaluate('document.documentElement.dataset.look')=='light'); fs=s.evaluate('[...document.fonts].filter(f=>f.status=="loaded").length'); ck(f'글꼴 {fs}개 읽음',fs>=6); s.screenshot(path='/tmp/x_home.png')
    br.close()
print('오류',errs[:6]); print('실패',bad); sys.exit(bool(errs or bad))
