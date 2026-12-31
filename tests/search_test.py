"""글 검색 테스트"""
from playwright.sync_api import sync_playwright
import os, http.server, threading, functools, sys
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../android/assets')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
B=f'http://127.0.0.1:{srv.server_port}/index.html'; bad=[]; errs=[]
def ck(n,c):
    print(('✅ ' if c else '❗ ')+n)
    if not c: bad.append(n)
SEED="""n=>new Promise(r=>{const q=indexedDB.open('tori');q.onsuccess=()=>{const t=q.result.transaction('pages','readwrite'),s=t.objectStore('pages');
const T=v=>({t:'tx',v,f:'melody',c:'#3B2E26',z:18,wd:300,st:'',x:180,y:120,s:1,r:0});
for(let i=0;i<n;i++)s.put({id:'p'+i,date:'2025-'+String(i%12+1).padStart(2,'0')+'-'+String(i%28+1).padStart(2,'0'),at:i,v:2,paper:'plain',bg:'#FFFFFF',items:[T('기록 '+i+' 번째 하루')]});
s.put({id:'x1',date:'2026-03-02',at:1,v:2,paper:'plain',bg:'#FFFFFF',items:[T('Coffee <img src=x onerror=alert(1)> 산책\\n저녁'),{t:'st',k:'@a04',x:180,y:300,s:1,r:0}]});
s.put({id:'x2',date:'2026-03-03',at:2,v:2,paper:'plain',bg:'#FFFFFF',items:[T('아주 '.repeat(200)+'긴 글 끝에 고양이')]});t.oncomplete=r}})"""
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in(320,360,430):
        g=br.new_context(viewport={'width':w,'height':740}).new_page(); g.route('https://api.github.com/**',lambda r:r.fulfill(json={'tag_name':'v0.9.0'}))
        g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:m.type=='error' and errs.append(m.text[:200]))
        g.goto(B); g.wait_for_timeout(400); ck(f'{w} 일기가 없으면 검색 버튼 없음',g.locator('[data-a=find]').count()==0)
        g.evaluate(SEED,65); g.reload(); g.wait_for_timeout(400); g.click('[data-a=mon][data-v="-1"]')
        ck(f'{w} 머리 안 겹침',g.evaluate("(()=>{const a=document.querySelector('.nv').getBoundingClientRect(),b=document.querySelector('.art').getBoundingClientRect(),l=[...document.querySelectorAll('.nv button')].map(x=>x.getBoundingClientRect());return document.documentElement.scrollWidth<=innerWidth&&l.at(-1).right<=b.left+1&&new Set(l.map(r=>Math.round(r.top))).size==1&&l.every(r=>r.width>=48&&r.height>=48)})()"))
        g.screenshot(path=f'/tmp/f{w}a.png')
        g.click('[data-a=find]'); ck(f'{w} 바로 입력',g.evaluate("document.activeElement.id")=='fq'); ck(f'{w} 안내','펜으로 그린 글씨' in g.inner_text('#fr'))
        for q in('산책','coffee','저녁 COFFEE','산책 저녁'): g.fill('#fq',q); ck(f'{w} {q}',g.locator('.fi').count()==1 and g.locator('.fi mark').count()>0)
        ck(f'{w} 태그가 글자로만',g.locator('#fr img[src=x]').count()==0 and 'alert(1)>' in g.text_content('.fi'))
        g.fill('#fq','고양이'); ck(f'{w} 긴 글 뒤쪽',g.text_content('.fi mark')=='고양이' and g.evaluate("document.querySelector('#sheet').scrollWidth<=document.querySelector('#sheet').clientWidth"))
        g.fill('#fq','없는말😀"><b>'); ck(f'{w} 결과 없음','찾는 일기가 없어요' in g.inner_text('#fr'))
        g.fill('#fq','   '); ck(f'{w} 빈칸','펜으로 그린 글씨' in g.inner_text('#fr'))
        g.fill('#fq','기록'); ck(f'{w} 30개씩',g.locator('.fi').count()==30 and '65장' in g.inner_text('#fr')); g.click('[data-a=findMore]'); g.click('[data-a=findMore]'); ck(f'{w} 더 보기',g.locator('.fi').count()==65 and g.locator('[data-a=findMore]').count()==0)
        g.fill('#fq','산책'); g.screenshot(path=f'/tmp/f{w}b.png'); g.press('#fq','Enter'); g.click('.fi'); ck(f'{w} 일기 열림','3월 2일' in g.locator('#stage svg').get_attribute('aria-label'))
        g.click('[data-a=back]'); ck(f'{w} 뒤로 가면 검색 결과',g.input_value('#fq')=='산책' and g.locator('.fi').count()==1 and g.evaluate("document.activeElement.id")!='fq')
        g.keyboard.press('Escape'); ck(f'{w} 닫기',g.locator('#fq').count()==0); g.click('[data-a=monNow]'); g.click('#fab'); g.wait_for_timeout(100); g.fill('#ty','오늘 글'); g.click('[data-a=tyOk]'); g.click('[data-a=done]'); g.click('[data-a=back]'); ck(f'{w} 평소엔 달력으로',g.locator('#fq').count()==0)
        g.click('[data-a=find]'); ck(f'{w} 새 검색은 빈칸',g.input_value('#fq')==''); g.fill('#fq','오늘 글'); ck(f'{w} 방금 쓴 글',g.locator('.fi').count()==1)
    br.close()
print('오류',errs[:6]); print('실패',bad); sys.exit(bool(errs or bad))
