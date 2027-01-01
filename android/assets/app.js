'use strict';
/* 이미지로 저장할 때도 우리 글꼴이 쓰이게 미리 불러와요 */
try{['400 16px NotoKR','700 16px NotoKR','16px AppSym','16px AppEmoji'].forEach(function(f){document.fonts.load(f).catch(function(){})})}catch(e){}
{
// 그림은 pics.js 한 파일에 모아 두고 한 번만 풀어서 쓴다
const U={};for(const k in window.PICS||{})U[k]=URL.createObjectURL(new Blob([Uint8Array.from(atob(PICS[k]),c=>c.charCodeAt(0))],{type:'image/webp'}));
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const p2=n=>String(n).padStart(2,'0'), ds=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const pd=s=>{const[a,b,c]=s.split('-');return new Date(+a,b-1,+c)}, today=()=>ds(new Date());
const fd=s=>{const d=pd(s);return (d.getFullYear()!==new Date().getFullYear()?d.getFullYear()+'년 ':'')+(d.getMonth()+1)+'월 '+d.getDate()+'일 '+'일월화수목금토'[d.getDay()]};

/* ---------- 아이콘 ---------- */
const IC={smile:'M12 3a9 9 0 100 18 9 9 0 000-18M8.5 14.5a4.5 4.5 0 007 0M9 9.5v.01M15 9.5v.01',find:'M11 4a7 7 0 100 14 7 7 0 000-14M16 16l4.5 4.5',shelf:'M4 4h4v16H4zM10 4h4v16h-4zM16.5 5l3.5-1 2 15-3.5 1z',cal:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',undo:'M8 5L4 9l4 4M4 9h10a5 5 0 010 10h-3',redo:'M16 5l4 4-4 4M20 9H10a5 5 0 000 10h3',more:'M12 5v.01M12 12v.01M12 19v.01',x:'M6 6l12 12M18 6L6 18',
stk:'M20 12a8 8 0 10-8 8zM20 12h-4a4 4 0 00-4 4v4M9 10v.01M14 9v.01',img:'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 4M15 9v.01',txt:'M5 6h14M12 6v13M9 19h6',pen:'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',tape:'M3 14l14-9 4 6-14 9zM8 11l3 6M13 8l3 5',paper:'M6 3h12v18H6zM9 8h6M9 12h6M9 16h4',
minus:'M6 12h12',plus:'M6 12h12M12 6v12',rot:'M19 12a7 7 0 11-2-5M18 3v4h-4',flip:'M12 4v16M9 8l-5 8h5zM15 8l5 8h-5z',front:'M9 9h11v11H9zM4 15V4h11',backw:'M4 4h11v11H4zM9 20h11V9',copy:'M8 8h12v12H8zM4 16V4h12',del:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',edit:'M4 20l1-4L16 5l3 3L8 19z',erase:'M8 20h12M5 15L14 5l6 6-8 9H9z',mark:'M6 20h12M9 16l-1-4 7-8 4 4-6 7z',ok:'M5 12l5 5L19 7',clock:'M12 3a9 9 0 100 18 9 9 0 000-18M12 7v5l3 3'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* ---------- 스티커 ---------- */
const K='#3B2E26';
const line=(d,c=K,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const F=(d,c)=>`<path d="${d}" fill="${c}"/>`,R=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const heart='M50 84C20 62 14 46 18 33 24 17 43 18 50 33 57 18 76 17 82 33 86 46 80 62 50 84Z',star='M50 12l11 24 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3z';
const S={};
S['메모']=[F('M50 14C80 14 96 30 96 48 96 68 78 80 50 80 44 80 38 79 33 78 26 86 18 90 10 90 16 84 19 78 18 71 9 65 4 57 4 48 4 30 20 14 50 14Z','#F6CDB9')];
const AR={"a00":0.85,"a01":0.95,"a02":0.64,"a03":0.74,"a04":1.11,"a05":0.78,"a06":0.75,"a07":0.67,"a08":0.7,"a09":1.09,"a10":1.28,"a11":1.38,"a12":0.88,"a13":0.76,"a14":1.2,"a15":0.62,"a16":0.84,"a17":0.8,"a18":0.93,"a19":0.94,"b00":0.64,"b01":0.8,"b02":0.6,"b03":0.6,"b04":0.61,"b05":0.66,"b06":0.84,"b07":0.75,"b08":0.61,"b09":0.63,"b10":0.8,"b11":0.84,"b12":0.62,"b13":0.69,"b14":0.7,"b15":0.67,"b16":0.78,"b17":0.72,"b18":0.64,"d00":0.94,"d01":0.99,"d02":1.04,"d03":1.01,"d04":1.22,"d05":1.14,"d06":1.31,"d07":0.96,"d08":1.58,"d09":0.67,"d10":2.83,"d11":2.81,"d12":2.81,"d13":2.81,"d14":2.83,"d15":1.25,"d16":1.07,"d17":1.02,"d18":1.99,"e00":1.02,"e01":0.76,"e02":1.13,"e03":1.07,"e04":1.41,"e05":1.1,"e06":1.15,"e07":1.14,"e08":1.49,"e09":1.14,"e10":0.95,"e11":1.15,"e12":1.36,"e13":0.61,"e14":1.04,"e15":0.84,"e16":0.63,"e17":0.78,"e18":0.8,"f00":0.76,"f01":0.74,"f02":0.69,"f03":0.9,"f04":0.71,"f05":0.83,"f06":0.78,"f07":0.73,"f08":0.9,"f09":0.93,"f10":0.66,"f11":0.99,"f12":0.89,"f13":1.12,"f14":0.82,"f15":0.95,"f16":0.87,"f17":0.68,"f18":1.28,"f19":0.93,"g00":0.64,"g01":0.99,"g02":0.75,"g03":0.81,"g04":0.74,"g05":0.99,"g06":1.55,"g07":0.87,"g08":1.0,"g09":1.34,"g10":0.87,"g11":0.79,"g12":1.01,"g13":0.97,"g14":1.28,"g15":0.93,"g16":0.73,"g17":1.26,"g18":1.51,"g19":0.99,"h00":1.45,"h01":0.97,"h02":1.04,"h03":1.12,"h04":0.8,"h05":0.99,"h06":0.98,"h07":1.18,"h08":1.23,"h09":1.21,"h10":0.99,"h11":1.04,"h12":0.85,"h13":0.92,"h14":1.05,"h15":1.5,"h16":1.98,"h17":1.4,"h18":0.71,"h19":1.01,"n00":1.11,"n01":1.21,"n02":0.83,"n03":1.17,"n04":0.75,"n05":0.84,"n06":1.01,"n07":1.03,"n08":0.83,"n09":0.99,"n10":0.72,"n11":1.34,"n12":1.05,"n13":0.78,"n14":0.76,"n15":2.32,"n16":1.31,"n17":0.47,"n18":1.26,"n19":1.01,"o00":0.98,"o01":0.92,"o02":0.92,"o03":0.9,"o04":0.96,"o05":0.85,"o06":0.84,"o07":0.88,"o08":0.97,"o09":0.94,"o10":0.83,"o11":1.29,"o12":0.94,"o13":0.97,"o14":0.9,"o15":0.94,"o16":1.06,"o17":1.22,"o18":0.8,"o19":0.96,"p00":0.59,"p01":0.75,"p02":1.65,"p03":0.9,"p04":0.92,"p05":1.49,"p06":0.84,"p07":0.96,"p08":1.04,"p09":0.93,"p10":0.61,"p11":0.71,"p12":1.0,"p13":1.08,"p14":0.65,"p15":0.74,"p16":1.13,"p17":1.2,"p18":1.39,"p19":1.33,"r00":0.77,"r01":0.7,"r02":0.62,"r03":0.74,"r04":0.6,"r05":0.98,"r06":0.69,"r07":0.93,"r08":0.62,"r09":0.87,"r10":0.59,"r11":0.61,"r12":1.18,"r13":1.3,"r14":0.61,"r15":0.61,"r16":0.83,"r17":0.77,"r18":0.68,"r19":0.9,"w00":5.71,"w01":5.71,"w02":5.71,"w03":5.71,"w04":5.71,"w05":5.71,"w06":5.71,"w07":5.71,"w08":5.71,"w09":5.71,"w10":5.71,"w11":5.71,"w12":5.71,"w13":5.71,"s00":0.96,"s01":1.11,"s02":0.71,"s03":0.85,"s04":1.48,"s05":0.86,"s06":0.82,"s07":1.04,"s08":0.62,"s09":1.01,"s10":0.71,"s11":0.67,"s12":0.72,"s13":1.25,"s14":0.65,"s15":0.61,"s16":0.76,"s17":1.06,"s18":1.01,"s19":1.09,"t00":1.13,"t01":1.21,"t02":1.17,"t03":0.90,"t04":1.17,"t05":1.03,"t06":0.85,"t07":1.32,"t08":1.03,"t09":0.88,"t10":1.60,"t11":1.50,"t12":1.20,"t13":1.46,"t14":1.15,"t15":0.96,"t16":0.96,"t17":1.04,"t18":1.12,"t19":1.00,"u00":0.81,"u01":1.00,"u02":1.02,"u03":1.01,"u04":1.12,"u05":1.00,"v00":17.59,"v01":18.69,"v02":25.47,"v03":20.41,"v04":18.6,"v05":10.75},pic=(p,a,b)=>Object.keys(AR).filter(k=>k[0]===p&&+k.slice(1)>=a&&+k.slice(1)<=b).map(k=>'@'+k);
// 이모지는 고르는 곳에서 뺐어요(폰 키보드로 쓰면 돼요). 이미 붙인 일기와 백업에는 그대로 보이게 목록만 남겨요
const EMO='😀 😆 😂 😊 😍 🥰 😘 😋 😜 😎 🥳 🤔 😴 😅 😢 😭 😡 🤯 😱 🥺 🤒 🤧 😇 🙄 😌 👍 👏 🙏 💪 👋 ✌️ 👌 🙌 ❤️ 🧡 💛 💚 💙 💜 🖤 💕 💖 💔 💯 ✨ ⭐ 🌟 🔥 🎉 🎊 🎁 🎂 🎈 🎄 🎃 🌸 🌹 🌻 🌷 🍀 🌿 🍁 🍂 🌳 🌵 ☀️ ⛅ ☁️ 🌧️ ⛈️ ❄️ ⛄ 🌈 🌙 ☔ 🌊 🐶 🐱 🐰 🐻 🐼 🐥 🦊 🐹 🐷 🦋 🐟 🍎 🍓 🍑 🍇 🍉 🍊 🥑 🍞 🥐 🍔 🍟 🍕 🍜 🍣 🍙 🍚 🍗 🥗 🍰 🍩 🍪 🍫 🍦 ☕ 🍵 🥤 🍺 🍷 🏠 🏢 🏫 🏥 🏖️ ⛺ 🚗 🚌 🚆 ✈️ 🚲 🗺️ 📚 📖 ✏️ 💻 📱 📷 🎬 🎮 🎧 🎵 🎤 🎨 ⚽ 🏀 🏃 🧘 🏊 🛍️ 💰 💊 🧹 🧺 🛁 💄 👗 👟 💍 💌 📌 ✅ ❌ ❗ ❓ 💤 💬 ⏰'.split(' '),EMOS=new Set(EMO);
const CAT={'장식':[...pic('d',0,9),...pic('g',0,17)],'메모지':[...pic('d',15,18),'메모.0',...pic('g',18,19)],'토끼랑 병아리':[...pic('a',0,99),...pic('b',0,99)],'계절·기념일':pic('s',0,99),'말풍선':pic('t',0,99),'글자':[],'사진 프레임':pic('u',0,99),'친구들':pic('f',0,99),'음식':pic('e',0,99),'일상':pic('h',0,99),'소품':pic('p',0,99),'낙서':pic('n',0,99)};
const stk=k=>{if(k[0]==='~')return EMOS.has(k.slice(1))?`<text x="50" y="78" font-size="78" text-anchor="middle" font-family='"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif'>${k.slice(1)}</text>`:'';if(k[0]==='@')return Object.hasOwn(AR,k.slice(1))?`<image href="${U[k.slice(1)]}" width="100" height="100"/>`:'';const[c,i]=k.split('.');if(!Object.hasOwn(S,c))return'';return S[c]?.[i]||''}, ST=k=>{const m=stk(k);if(k[0]==='@'||k[0]==='~')return m;return `<g class="o">${m}</g>${m}`};
const face=(k)=>`<svg viewBox="-4 -4 108 108" aria-hidden="true">${stk(k)}</svg>`;

// 베이지 토끼(r)와 수달(o)은 고르는 곳에서 뺐어요. 이미 붙인 일기에는 그대로 보여요
const isTape=k=>/^@(d1[0-4]|w|v)/.test(k); // v = 구분선
// 말풍선마다 글을 쓰는 자리 [가운데 x, y, 너비, 높이, 기울기] (그림 크기를 1로)
const TB=[[0.5,0.33,0.74,0.42,0],[0.5,0.4,0.7,0.42,0],[0.5,0.5,0.82,0.5,0],[0.5,0.56,0.62,0.3,0],[0.5,0.5,0.62,0.4,0],[0.72,0.24,0.5,0.32,8],[0.36,0.23,0.6,0.34,-6],[0.56,0.7,0.42,0.27,0],[0.7,0.63,0.4,0.44,8],[0.5,0.22,0.8,0.3,0],[0.5,0.64,0.6,0.26,-3],[0.45,0.62,0.68,0.4,0],[0.5,0.66,0.68,0.36,0],[0.52,0.73,0.52,0.26,0],[0.46,0.6,0.64,0.4,0],[0.5,0.72,0.86,0.44,0],[0.5,0.72,0.86,0.44,0],[0.5,0.62,0.74,0.5,0],[0.5,0.6,0.74,0.52,0],[0.48,0.66,0.84,0.5,0]],isBub=it=>it?.t==='st'&&/^@t\d\d$/.test(it.k);
// 사진 프레임 [너비, 높이, 사진이 보이는 안쪽 모양 x·y…] (가운데가 0)
const FR=[[161.8,200.0,[-61.5,-32.1,-62.1,68.5,-60.9,70.3,11.8,70.9,60.9,69.7,61.5,-31.5,57.3,-35.8,51.8,-38.8,-52.4,-38.8]],[196.4,195.8,[-66.7,-70.6,-70.3,-67.0,-72.1,-62.1,-72.1,62.1,-70.3,66.4,-66.1,70.0,-61.8,71.2,37.0,70.6,37.0,53.6,36.4,52.4,30.3,51.8,26.7,49.4,26.7,44.5,24.8,42.7,26.7,39.1,35.2,36.7,38.2,38.5,38.8,43.3,47.3,43.3,53.9,36.1,63.0,33.0,63.0,23.3,69.1,23.9,71.5,22.1,71.5,-60.9,69.1,-67.6,64.2,-71.2,58.8,-72.4,-60.6,-72.4]],[200.0,197.0,[-56.4,-68.8,-59.4,-65.2,-59.4,-59.1,-54.5,-55.5,-56.4,-54.2,-61.2,-54.2,-63.6,-55.5,-68.5,-55.5,-70.9,-54.2,-73.9,-50.0,-73.9,-47.0,-76.4,-45.8,-77.6,-43.3,-77.6,-37.3,-74.5,-33.6,-77.0,-31.2,-77.0,-27.6,-78.8,-25.8,-81.8,-25.2,-85.5,-17.9,-84.8,-10.6,-80.0,-10.0,-74.5,-7.0,-75.2,-1.5,-82.4,-2.1,-84.8,-0.3,-84.8,16.7,-75.8,17.3,-76.4,22.1,-80.6,27.6,-80.6,34.2,-78.2,36.1,-73.3,36.1,-66.7,32.4,-66.1,36.7,-64.8,38.5,-68.5,41.5,-67.9,48.8,-60.6,48.8,-57.6,51.8,-50.3,52.4,-45.5,56.7,-38.8,56.1,-37.6,52.4,-32.1,45.8,-33.9,27.6,-32.7,24.5,-29.7,22.7,-25.5,27.0,-23.6,41.5,-21.2,43.3,-13.3,42.7,-10.9,33.6,-7.9,28.8,-4.2,25.8,-2.4,25.8,-0.6,27.6,-0.6,34.2,-5.5,43.3,-5.5,50.6,-2.4,57.9,6.1,57.9,12.1,51.2,11.5,43.9,19.4,42.1,20.6,49.4,28.5,52.4,31.5,55.5,34.5,61.5,48.5,60.9,50.3,57.3,58.2,56.7,58.8,49.4,54.5,46.4,57.0,43.9,61.8,47.0,68.5,46.4,69.1,43.3,73.3,40.3,73.3,33.6,71.5,31.2,76.4,30.6,78.8,28.8,78.8,22.7,73.3,17.9,72.7,13.6,80.6,14.2,83.0,12.4,81.2,-4.5,78.8,-6.4,75.2,-6.4,73.9,-7.6,73.3,-12.4,70.9,-14.2,72.1,-16.1,75.2,-16.7,77.0,-21.5,79.4,-22.1,80.0,-30.6,75.2,-36.7,71.5,-38.5,64.2,-37.9,63.0,-35.5,61.8,-41.5,66.1,-42.7,67.3,-45.2,66.7,-52.4,61.8,-54.2,52.1,-54.2,50.3,-56.1,50.3,-62.7,47.3,-65.2,46.1,-71.2,39.4,-71.8,35.2,-69.4,30.9,-68.8,29.7,-70.0,31.5,-72.4,30.9,-79.7,27.9,-80.9,21.8,-80.9,19.4,-79.7,11.5,-80.3,9.7,-81.5,9.1,-86.4,7.3,-87.0,0.6,-86.4,-0.6,-82.7,-4.2,-85.2,-11.5,-84.5,-13.3,-73.6,-17.0,-74.2,-17.6,-79.7,-20.6,-82.1,-29.1,-83.3,-34.5,-81.5,-36.4,-79.7,-37.0,-66.4,-38.2,-65.2,-44.8,-64.5,-46.7,-69.4,-48.5,-70.0]],[200.0,198.8,[-69.1,-63.0,-72.7,-52.1,-72.7,-26.1,-66.7,-21.2,-66.7,-18.2,-72.7,-13.3,-72.7,13.3,-70.3,19.4,-60.6,19.4,-60.6,4.2,-59.4,0.6,-55.8,-1.8,-51.5,4.2,-51.5,20.6,-43.6,27.9,-41.2,33.3,-40.6,40.6,-35.2,42.4,-37.0,48.5,-41.2,53.3,-40.6,60.6,-32.1,63.0,-29.7,65.5,-27.9,70.9,-23.6,73.3,-20.0,78.2,-17.6,79.4,22.4,78.8,26.1,73.3,30.9,70.9,32.7,66.1,38.8,62.4,39.4,55.2,37.0,51.5,37.0,47.9,42.4,46.7,43.0,39.4,46.1,33.3,50.9,29.1,58.8,26.1,60.0,18.8,63.0,20.6,69.7,20.6,72.7,18.2,72.7,2.4,69.7,-1.2,69.7,-3.0,72.7,-6.7,72.7,-34.5,63.6,-39.4,56.4,-40.0,53.3,-43.0,53.3,-46.1,58.2,-49.1,59.4,-52.7,62.4,-55.8,68.5,-56.4,69.1,-64.8,67.9,-67.3,63.6,-70.9,58.8,-70.9,56.4,-69.7,44.8,-70.9,40.0,-69.7,32.1,-73.3,26.1,-73.3,20.0,-78.8,-10.9,-79.4,-30.3,-78.2,-30.9,-72.7,-35.2,-67.9,-43.6,-67.3,-50.3,-63.6,-61.8,-64.8]],[200.0,178.8,[75.2,-71.2,69.1,-75.5,60.6,-79.1,51.5,-80.9,43.0,-80.3,26.1,-73.6,25.5,-68.8,23.0,-64.5,23.6,-57.3,27.9,-55.5,26.1,-48.8,19.4,-51.8,10.3,-58.5,3.6,-57.9,0.0,-54.2,-3.6,-57.9,-10.9,-58.5,-20.0,-51.8,-26.1,-49.4,-26.7,-53.6,-28.5,-55.5,-23.0,-58.5,-23.0,-64.5,-25.5,-68.2,-26.1,-73.6,-43.6,-80.3,-55.8,-80.3,-64.2,-77.9,-72.7,-73.0,-80.0,-66.4,-87.9,-51.8,-90.3,-40.9,-90.3,-26.4,-86.1,-9.4,-81.2,0.9,-72.7,0.9,-71.5,-5.2,-70.3,-6.4,-67.3,-6.4,-64.2,-4.5,-59.4,1.5,-52.7,2.1,-50.3,0.3,-49.7,-11.2,-46.7,-13.6,-43.0,-10.0,-41.2,-4.5,-41.2,5.8,-32.7,13.0,-30.3,18.5,-30.3,23.3,-33.3,28.8,-33.3,36.7,-31.5,40.9,-31.5,48.2,-28.5,51.2,-17.0,52.4,-4.2,60.9,6.1,59.7,18.2,51.8,28.5,51.2,32.7,47.6,32.1,36.7,33.3,33.6,33.3,25.8,31.5,22.7,31.5,17.3,34.5,11.2,39.4,7.0,46.7,5.2,47.9,-2.7,50.9,-0.9,55.8,-0.3,55.2,7.0,60.0,11.8,61.8,16.1,70.3,16.1,77.0,7.6,86.1,-10.0,90.3,-27.6,89.7,-43.9,84.2,-59.7]],[199.4,200.0,[56.1,-75.8,51.8,-78.2,46.4,-78.8,42.7,-80.6,23.9,-83.0,-0.3,-83.6,-11.2,-83.0,-16.1,-81.2,-27.6,-82.4,-57.3,-76.4,-61.5,-73.3,-63.3,-66.1,-68.2,-65.5,-71.2,-63.0,-79.7,-50.9,-82.7,-38.2,-82.7,-30.9,-85.8,-22.4,-85.8,-13.9,-84.5,-12.1,-85.2,1.8,-82.1,6.7,-83.9,11.5,-82.7,35.8,-80.9,39.4,-73.0,46.1,-73.0,63.6,-68.2,70.9,-61.5,74.5,-50.6,75.8,-42.7,75.2,-39.7,72.7,-37.3,67.3,-37.3,49.1,-39.1,45.5,-39.1,41.2,-34.8,32.7,-34.2,27.3,-32.4,29.1,-28.2,30.3,-22.1,30.3,-15.5,27.9,-15.5,30.3,-11.2,35.8,-8.8,41.8,-9.4,46.1,-11.8,49.7,-11.8,67.3,-7.6,72.1,0.9,72.7,5.2,71.5,10.0,64.8,10.6,46.1,14.2,41.2,21.5,38.2,23.9,35.8,33.0,46.1,34.2,65.5,40.3,72.7,44.5,73.9,60.3,72.7,64.5,71.5,68.8,66.1,68.8,55.8,67.6,53.3,73.6,44.8,76.1,44.8,79.1,42.4,81.5,37.6,82.7,30.9,82.7,22.4,81.5,20.0,83.3,17.0,83.9,-9.7,82.1,-15.2,78.5,-18.8,80.3,-29.1,79.7,-45.5,74.8,-55.2,68.2,-61.2,67.6,-63.0,64.5,-65.5,59.7,-66.7,59.7,-70.9]]],frOf=it=>it.f>3?FR[it.f-4]:null,frU=it=>U['u0'+(it.f-4)];
function frIn(it){const p=frOf(it)[2],X=p.filter((_,i)=>!(i%2)),Y=p.filter((_,i)=>i%2),x=Math.min(...X),y=Math.min(...Y),w=Math.max(...X)-x,h=Math.max(...Y)-y,k=Math.max(w/it.w,h/it.h),W=it.w*k,H=it.h*k;return[x+(w-W)/2,y+(h-H)/2,W,H]}
/* ---------- 그리기 ---------- */
const FONT={melody:['손글씨','"Hi Melody"',400],gaegu:['또박또박','Gaegu',700],pen:['흘림','"Nanum Pen Script"',400],gamja:['동글','"Gamja Flower"',400],dodum:['단정','"Gowun Dodum"',400]};
const cx=document.createElement('canvas').getContext('2d');
const LC=new Map();
function lines(it){const z=it.z||24,wd=it.wd||300,key=[it.f,z,wd,it.v].join('|');let m=LC.get(key);if(m)return m;
 cx.font=`${FONT[it.f][2]} ${z}px ${FONT[it.f][1]},NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif`;const W=t=>cx.measureText(t).width,out=[];
 for(const raw of it.v.split('\n')){let l='';for(const w of raw.split(/(?<= )/)){if(W((l+w).trimEnd())<=wd){l+=w;continue}if(l){out.push(l);l=''}for(const ch of w){if(W(l+ch)>wd&&l){out.push(l);l=''}l+=ch}}out.push(l)}
 m={l:out,w:Math.max(24,...out.map(t=>W(t.trimEnd()))),z,h:z*1.5};if(LC.size>400)LC.clear();LC.set(key,m);return m}
const light=c=>{const n=parseInt(c.slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>170};
function box(it){if(it.t==='st'){const a=AR[it.k.slice(1)]||1;return a>1?[94,90/a+4]:[90*a+4,94]};if(it.t==='tp')return[150,26];if(it.t==='im')return it.f>3?frOf(it).slice(0,2):it.f==1?[it.w+16,it.h+38]:[it.w,it.h];const m=lines(it),p=it.st==='label'?20:8;return[m.w+p,m.l.length*m.h+(p>8?8:2)]}
const TP=[['#F7C53B',0],['#F7A8B4',1],['#9BD0EE',2],['#F0503C',1],['#5B8DEF',2],['#fff',3],['#A7D3A2',1],['#C9B08A',0],['#3B2E26',4],['#F08A24',5],['#3B2E26',6],['#5B8DEF',7]];
function tape(k){const[c,p]=TP[k];if(p>3){let q='<rect x="-75" y="-13" width="150" height="26" fill="transparent"/>';if(p===4)for(let x=-70;x<=70;x+=20)q+=`<path d="M${x-3} 0h6M${x-1.5} -2.6l3 5.2M${x+1.5} -2.6l-3 5.2" stroke="${c}" stroke-width=".8" stroke-linecap="round"/><circle cx="${x+7}" cy="-2" r="1" fill="${c}"/><circle cx="${x+12}" cy="2" r="1" fill="${c}"/>`;if(p===5){let d="M-73 0";for(let i=0;i<12;i++)d+="q3-7 6 0t6 0";q+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`}if(p===6)q+=`<path d="M-73 0H73" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-dasharray="7 6"/>`;if(p===7)for(let x=-68;x<=68;x+=17)q+=`<path transform="translate(${x-5} -5) scale(.1)" d="${(x+68)/17&1?heart:star}" fill="${c}"/>`;return q}let s=`<path d="M-75-13H75l-4 4 4 4-4 5 4 4-4 5 4 4H-75l4-4-4-5 4-4-4-5 4-4z" fill="${c}" opacity=".86"/>`;for(let x=-64;x<=64;x+=p===1?16:12)s+=p===1?`<path d="M${x}-13h7l-6 26h-7z" fill="#fff" opacity=".55"/>`:p===2?`<circle cx="${x}" cy="${(x/12&1)?-5:5}" r="2.8" fill="#fff" opacity=".85"/>`:p===3?`<path d="M${x}-13v26" stroke="#5B8DEF" stroke-width="1.5" opacity=".6"/>`:'';return s+(p===3?'<path d="M-72 0H72" stroke="#5B8DEF" stroke-width="1.5" opacity=".6"/>':'')}
function inner(it){
 if(it.t==='st')return `<g transform="scale(${it.fx?-.9:.9} .9) translate(-50 -50)">${ST(it.k)}</g>`;
 if(it.t==='tp')return tape(it.k);
 if(it.t==='im'&&it.f>3){const[w,h,p]=frOf(it),[x,y,W,H]=frIn(it),c=[];for(let i=0;i<p.length;i+=2)c.push((p[i]-x).toFixed(1)+'px '+(p[i+1]-y).toFixed(1)+'px');return `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="transparent"/><image href="${it.src}" x="${x}" y="${y}" width="${W}" height="${H}" preserveAspectRatio="none" style="clip-path:polygon(${c.join()})"/><image href="${frU(it)}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}"/>`}
 if(it.t==='im'){const x=-it.w/2,y=-it.h/2-(it.f==1?11:0);return (it.f==1?`<rect x="${x-8}" y="${y-8}" width="${it.w+16}" height="${it.h+38}" rx="3" fill="#fff" stroke="#D5DCE4"/>`:'')+`<image href="${it.src}" x="${x}" y="${y}" width="${it.w}" height="${it.h}" ${it.f>1?`style="clip-path:${it.f==2?'inset(0 round 16px)':'circle(closest-side)'}"`:''}/>`}
 const m=lines(it),h=m.l.length*m.h,x=-m.w/2,L=it.st==='label',[bw,bh]=box(it),X=bw/2,Y=bh/2,fill=L?(light(it.c)?'#3B2E26':'#fff'):it.c;let g=`<rect x="${-X}" y="${-Y}" width="${bw}" height="${bh}" fill="transparent"/>`;
 if(L)g+=`<path d="M${-X+2} ${-Y+3}L${X-1} ${-Y}L${X-3} ${Y-1}L${-X} ${Y}Z" fill="${it.c}" opacity=".92"/>`;
 if(it.st==='hl')g+=m.l.map((t,i)=>t.trim()?`<rect x="${x-3}" y="${-h/2+i*m.h+m.z*.72}" width="${cx.font=`${FONT[it.f][2]} ${m.z}px ${FONT[it.f][1]},NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif`,cx.measureText(t.trimEnd()).width+6}" height="${m.z*.55}" rx="3" fill="#FFE27A" opacity=".8"/>`:'').join('');
 if(it.st==='out')g+=`<g font-family='${FONT[it.f][1]},NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif' font-weight="${FONT[it.f][2]}" font-size="${m.z}" fill="none" stroke="#C9D3DF" stroke-width="${m.z*.32+2.4}" stroke-linejoin="round">${m.l.map((t,i)=>`<text x="${x}" y="${(-h/2+i*m.h+m.z*1.08+1).toFixed(1)}">${esc(t)}</text>`).join('')}</g>`;
 return g+`<text font-family='${FONT[it.f][1]},NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif' font-weight="${FONT[it.f][2]}" font-size="${m.z}" fill="${fill}" ${it.st==='out'?`stroke="#fff" stroke-width="${m.z*.32}" stroke-linejoin="round" paint-order="stroke"`:''}>${m.l.map((t,i)=>`<tspan x="${x}" y="${(-h/2+i*m.h+m.z*1.08).toFixed(1)}" xml:space="preserve">${esc(t)||' '}</tspan>`).join('')}</text>`}
const tf=it=>`translate(${it.x.toFixed(1)} ${it.y.toFixed(1)}) rotate(${it.r.toFixed(1)}) scale(${it.s.toFixed(3)})`;
const pathD=p=>{if(p.length<3)return`M${p[0]} ${p[1]}h.1`;let d=`M${p[0]} ${p[1]}`;for(let i=2;i<p.length-2;i+=2)d+=`Q${p[i]} ${p[i+1]} ${(p[i]+p[i+2])/2} ${(p[i+1]+p[i+3])/2}`;return d+`L${p[p.length-2]} ${p[p.length-1]}`};
const ink=it=>`<path d="${pathD(it.p)}" fill="none" stroke="${it.c}" stroke-width="${it.w}" stroke-linecap="round" stroke-linejoin="round" ${it.o?'opacity=".4"':''}/>`;
const items=a=>a.map((it,i)=>it.t==='dr'?`<g data-d="${i}">${ink(it)}</g>`:`<g data-i="${i}" transform="${tf(it)}">${inner(it)}</g>`).join('');
const PAPER={plain:'무지',line:'줄',grid:'모눈',dot:'도트',draw:'그림일기'},PBG=['#FFFFFF','#FFF8E3','#FDE9E7','#E3F1FA','#E9F3E2','#EFE9DD'];
const WD=['SUN','MON','TUE','WED','THU','FRI','SAT'];
// 화면 비율이 달라도 끝까지 이어지게 종이 밖(-400~760, ~1000)까지 그린다
function paper(d){let s=`<rect x="-400" width="1160" height="1000" fill="${d.bg}"/>`,g='';const L='#9DB6CC',t=pd(d.date),y0=t.getFullYear()===new Date().getFullYear()?'':t.getFullYear()+'.';
 if(d.paper==='line')for(let y=92;y<1000;y+=30)g+=`M-400 ${y}H760`;
 if(d.paper==='grid'){for(let x=-396;x<760;x+=24)g+=`M${x} 57V1000`;for(let y=81;y<1000;y+=24)g+=`M-400 ${y}H760`}
 if(d.paper==='draw'){g='M20 74H340V326H20Z';for(let y=326;y<=578;y+=36)g+=`M20 ${y}H340`;for(let x=20;x<=340;x+=40)g+=`M${x} 326V578`}
 if(d.paper==='dot')s+=`<path d="${Array.from({length:46},(_,r)=>`M-400 ${80+r*20}H761`).join('')}" stroke="${L}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0 20"/>`;
 if(g)s+=`<path d="${g}" fill="none" stroke="${L}" stroke-width="1" opacity="${d.paper==='grid'?.32:.7}"/>`;
 return s+`<path d="M-400 57H760" stroke="#1C2128" stroke-opacity=".12"/><text x="18" y="38" font-family='NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif' font-weight="800" fill="#111"><tspan font-size="26" letter-spacing="-.8">${y0}${t.getMonth()+1}.${t.getDate()}</tspan><tspan font-size="11.5" dx="7">${WD[t.getDay()]}</tspan></text>`}
const svg=(d,c='')=>`<svg class="${c}" viewBox="0 0 360 600" role="img" aria-label="${fd(d.date)} 일기">${paper(d)}${items(d.items)}</svg>`;

/* ---------- 저장: 이 브라우저의 IndexedDB ---------- */
let D={pages:[],mine:[],tpl:[],cal:[],mood:[],trash:[]},demo=false,dbP=new Promise(r=>{try{const q=indexedDB.open('tori',4);q.onupgradeneeded=()=>{for(const n of['pages','mine','tpl','cal','mood','trash'])if(!q.result.objectStoreNames.contains(n))q.result.createObjectStore(n,{keyPath:'id'})};q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();r(q.result)};q.onerror=()=>r(null)}catch(e){r(null)}});
// 저장이 막혀 있는 동안은 저장할 때마다 알려요
const fail=()=>toast('저장하지 못했어요. 이 폰의 저장 공간을 확인해 주세요');
const bc=typeof BroadcastChannel==='function'?new BroadcastChannel('tori-db'):null;
const tx=(s,f)=>demo?Promise.resolve(true):dbP.then(db=>new Promise(r=>{const no=()=>{fail();r(false)};if(!db)return no();try{const t=db.transaction(s,'readwrite');f(Array.isArray(s)?t:t.objectStore(s));t.commit?.();t.oncomplete=()=>{bc?.postMessage(1);r(true)};t.onabort=t.onerror=no}catch(e){no()}}));
const put=(s,o)=>tx(s,q=>q.put(JSON.parse(JSON.stringify(o)))),putAll=(s,l)=>tx(s,q=>{for(const o of l)q.put(JSON.parse(JSON.stringify(o)))}),rm=(s,id)=>tx(s,q=>q.delete(id));
let dbBad=false; // 저장소를 못 열면 빈 일기장과 구분해서 알려요
const all=async s=>{const no=()=>{dbBad=true;return[]},db=await dbP;if(!db)return no();return new Promise(r=>{try{const q=db.transaction(s).objectStore(s).getAll();q.onsuccess=()=>r(q.result);q.onerror=()=>r(no())}catch(e){r(no())}})};
const pref=(k,v)=>{try{if(v===undefined)return localStorage.getItem('tori_'+k);localStorage.setItem('tori_'+k,v)}catch(e){return null}};

/* 지운 일기는 30일 동안 따로 두고, 그 안에는 되살릴 수 있어요 */
const KEEP=30;
function drop(d){D.pages=D.pages.filter(p=>p!==d);const t={...d,gone:Date.now()};D.trash=[t,...D.trash.filter(x=>x.id!==d.id)];tx(['pages','trash'],x=>{x.objectStore('trash').put(JSON.parse(JSON.stringify(t)));x.objectStore('pages').delete(d.id)})}
function revive(id){const t=D.trash.find(x=>x.id===id);if(!t)return;const{gone,...d}=t;d.up=Date.now();D.trash=D.trash.filter(x=>x!==t);D.pages=[...D.pages.filter(p=>p.id!==id),d];tx(['pages','trash'],x=>{x.objectStore('pages').put(JSON.parse(JSON.stringify(d)));x.objectStore('trash').delete(id)})}

/* ---------- 화면 상태 ---------- */
let V={cur:null,edit:false},month=new Date(),sel=-1,mode='',un=[],re=[],pen={k:'pen',c:'#3B2E26',w:4};
const doc=()=>D.pages.find(p=>p.id===V.cur),sorted=()=>[...D.pages].sort((a,b)=>a.date.localeCompare(b.date)||a.at-b.at);
let tt,tu=false;function toast(m,undo){const t=$('#toast');tu=!!undo;const be=window.__bakEnd?.()||0;t.style.top=be?be+8+'px':'';t.innerHTML=`<span>${esc(m)}</span>`+(undo?'<button>되돌리기</button>':'<span></span>');t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,undo?6000:2600);if(undo)t.querySelector('button').onclick=()=>{t.hidden=true;undo()}}
let keepT=false,lastF;function sheet(h,cls='',clear){lastF=document.activeElement;const s=$('#sheet');s.className=cls;s.innerHTML=h;s.scrollTop=0;$('#dim').hidden=false;$('#dim').className=clear?'clear':''}
function close(){if($('#dim').hidden)return;$('#dim').hidden=true;$('#sheet').innerHTML='';lastF?.isConnected&&lastF.focus?.({preventScroll:true})}
const sh=t=>`<div class="sh"><h2>${t}</h2><button class="ib" data-a="close" aria-label="닫기">${ic('x')}</button></div>`;

/* ---------- 달마다 바뀌는 그림 ---------- */
// 달마다 바뀌는 스티커
const MON=[['a14'],['b02'],['a15'],['a19'],['a04'],['a16'],['a18'],['a12'],['a10'],['a00'],['a08'],['a09']];
const im=(k,x,y,w,t=0)=>U[k]?`<svg viewBox="0 0 100 100" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;transform:rotate(${t}deg)" aria-hidden="true"><image href="${U[k]}" width="100" height="100" preserveAspectRatio="xMidYMax meet"/></svg>`:'';
const faceIt=p=>{let b=null;for(const it of p.items){if(it.tp||it.t==='st'&&isTape(it.k))continue;if(it.t==='im')return it;if(it.t==='st'&&(!b||it.s>=b.s))b=it}return b};
const face1=p=>{const b=faceIt(p);if(b?.t==='im')return`<img src="${b.src}" alt="" ${b.cut?'style="border-radius:0;object-fit:contain"':''}>`;return b?`<svg viewBox="-3 -3 106 106" aria-hidden="true">${ST(b.k)}</svg>`:`<svg viewBox="0 0 100 100" aria-hidden="true">${R(20,10,60,80,8,p.bg==='#FFFFFF'?'#FFE9B8':p.bg)+line('M33 32h34M33 48h34M33 64h20','#8FA3C8',5)}</svg>`};
/* 달력 스티커: 고른 스티커를 날짜마다 붙여요. stamp={k}|{src}|{del:1} */
let stamp=null,pick=false;
const calS=v=>D.cal.find(x=>x.id===v),faceC=x=>x.src?`<img src="${x.src}" alt="" style="border-radius:0;object-fit:contain">`:`<svg viewBox="-3 -3 106 106" aria-hidden="true">${ST(x.k)}</svg>`;
/* 기분 기록: 하루에 하나, 다시 누르면 지워요 */
const MOOD=[['b01','신나요'],['b00','좋아요'],['b09','보통'],['b05','슬퍼요'],['b06','화나요']],moodOf=v=>D.mood.find(x=>x.id===v),faceM=(m,c='')=>`<svg class="${c}" viewBox="0 0 100 100" aria-hidden="true"><image href="${U[MOOD[m][0]]}" width="100" height="100"/></svg>`;
function setMood(v,m){const o=moodOf(v);D.mood=D.mood.filter(x=>x!==o);if(o&&(m===null||o.m===m)){rm('mood',v);return false}if(m===null)return false;const n={id:v,m,up:Date.now()};D.mood.push(n);put('mood',n);return true}
// 같은 기분을 또 눌러도 지우지 않고, 되돌리면 전에 남긴 기분으로 돌아가요
function moodKeep(i){const o=moodOf(today());if(o?.m===i)return toast('오늘 기분은 이미 남겼어요');setMood(today(),i);render();widgetSync();toast('오늘 기분을 남겼어요',()=>{setMood(today(),o?o.m:null);render();widgetSync()})}
const moodBtns=(a,on)=>MOOD.map(([,n],i)=>`<button data-a="${a}" data-v="${i}" aria-pressed="${on===i}">${faceM(i)}${n}</button>`).join('');
const moodAsk=()=>moodOf(today())||(demo?demoX:pref('moodx')===today())||dbBad?'':`<div class="mq"><div class="sh"><h2>오늘 기분은 어땠어요?</h2><button class="ib" data-a="moodNo" aria-label="오늘은 묻지 않기">${ic('x')}</button></div><div class="mg">${moodBtns('moodSet')}</div></div>`;
function moodCard(pre,m){const n=MOOD.map((_,i)=>D.mood.filter(x=>x.m===i&&x.id.startsWith(pre)).length),t=Math.max(...n);return `<div class="mc"><div class="sh"><h2>${m+1}월의 기분</h2><button class="txt" data-a="moodPick">날짜별로 남기기</button></div>${t?n.map((c,i)=>`<div class="mr" role="img" aria-label="${MOOD[i][1]} ${c}일">${faceM(i)}<i><i style="width:${Math.round(c/t*100)}%"></i></i><b>${c}일</b></div>`).join(''):'<p class="fh">아직 남긴 기분이 없어요.</p>'}<button class="txt" data-a="yearS" data-v="m">1년 기분 보기</button></div>`}
function doStamp(v){if('m'in stamp){if(v>today())return toast('아직 오지 않은 날이에요');setMood(v,stamp.m);render();return $(`.day[data-v="${v}"]`)?.focus({preventScroll:true})}
 const i=D.cal.findIndex(x=>x.id===v),o=i<0?null:D.cal[i];
 if(stamp.del?!o:false)return toast('이 날짜에는 붙인 스티커가 없어요');
 if(o&&(stamp.del||(stamp.src?o.src===stamp.src:o.k===stamp.k))){D.cal.splice(i,1);rm('cal',v)}
 else{const n={id:v,up:Date.now(),...(stamp.src?{src:stamp.src}:{k:stamp.k})};if(i<0)D.cal.push(n);else D.cal[i]=n;put('cal',n)}
 render();$(`.day[data-v="${v}"]`)?.focus({preventScroll:true})}
function stampBar(){const b=$('#stamp');$('#app').classList.toggle('stamping',!!stamp);b.hidden=!stamp;b.className=stamp&&'m'in stamp?'md':'';if(stamp&&'m'in stamp)b.innerHTML=`<p>기분을 고르고 날짜를 눌러 주세요</p><button class="mid" data-a="calEnd">완료</button><div class="mg">${moodBtns('moodSel',stamp.m)}</div>`;else if(stamp)b.innerHTML=`<button class="cur" data-a="calPick" aria-label="스티커 바꾸기">${stamp.del?ic('stk'):faceC(stamp)}</button><p>${stamp.del?'지울 날짜를 눌러 주세요':'붙일 날짜를 눌러 주세요'}</p><button class="ib" data-a="calDel" aria-label="달력 스티커 지우개" aria-pressed="${!!stamp.del}">${ic('erase')}</button><button class="mid" data-a="calEnd">완료</button>`}
function render(){if(!keepT&&!tu)$('#toast').hidden=true;keepT=false;
 $('#demo').hidden=!demo;const e=!!V.cur;window.__bakHide?.(e||demo||!!stamp);$('#app').classList.toggle('writing',e);
 const dk=document.documentElement.dataset.look==='dark',st=$('#app').style;
 // 머리 바탕, 머리 글씨, 강조, 강조 위 글씨
 const T=dk?['#1C1B1A','#F4F1EC','#F4F1EC','#1C1B1A']:['#F1F0ED','#1F1E1C','#1F1E1C','#FFFFFF'];
 ['--ac','--at','--pt','--pi'].forEach((k,i)=>st.setProperty(k,T[i]));document.body.style.background=T[0];$('meta[name=theme-color]').content=T[0];window.Bridge?.bar?.(T[0],!dk);
 if(e){stamp=null;stampBar();return editor()}
 const has=D.pages.some(p=>p.date===today());$('#fab').innerHTML=ic(has?'paper':'edit')+(has?'오늘 일기':'오늘 쓰기');$('#view').innerHTML=calendar();stampBar()}
function memo(){const t=today(),y=+t.slice(0,4),l=sorted().filter(p=>p.date.slice(5)===t.slice(5)&&+p.date.slice(0,4)<y).reverse();return l.map(p=>{const n=y-p.date.slice(0,4),w=p.items.find(i=>i.t==='tx');return `<button class="memo" data-a="page" data-v="${p.id}">${svg(p)}<span><b>${n===1?'작년':n+'년 전'} 오늘</b><small>${w?esc(w.v.replace(/\s+/g,' ').slice(0,40)):fd(p.date)}</small></span></button>`}).join('')}
function calendar(){const y=month.getFullYear(),m=month.getMonth(),st=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),t=today(),M=MON[m],by={},pre=y+'-'+p2(m+1);let c='';
 const mine=sorted().filter(p=>p.date.startsWith(pre));for(const p of mine)(by[p.date]??=[]).push(p);
 for(let i=0;i<st;i++)c+='<span></span>';
 for(let d=1;d<=n;d++){const k=pre+'-'+p2(d),a=by[k]||[],w=(st+d-1)%7,cs=calS(k),mo=moodOf(k),pic=cs?faceC(cs):a[0]?face1(a[0]):'';c+=`<button class="day ${k===t?'now':''} ${w?w===6?'sat':'':'sun'}" data-a="day" data-v="${k}" aria-label="${fd(k)}${cs?', 스티커 있음':''}${mo?`, 기분 ${MOOD[mo.m][1]}`:''}${a.length?`, 일기 ${a.length}장`:', 쓰기'}"><span>${d}</span>${a.length?'<u></u>':''}${pic||(mo?faceM(mo.m):'')}${pic&&mo?faceM(mo.m,'mm'):''}${a.length>1?`<em>+${a.length-1}</em>`:''}</button>`}
 const cnt=Object.keys(by).length,cur=pre===t.slice(0,7);
 const nv=`<div class="nv"><button class="ib" data-a="mon" data-v="-1" aria-label="지난달">${ic('back')}</button><button class="ib" data-a="mon" data-v="1" aria-label="다음 달">${ic('next')}</button>${D.pages.length?`<button class="ib" data-a="find" aria-label="일기 검색">${ic('find')}</button>`:''}${cur?'':'<button data-a="monNow">오늘로</button>'}</div>`,ti=`<h1 aria-label="${y}년 ${m+1}월"><button data-a="ymS" aria-label="${y}년 ${m+1}월, 다른 달 고르기"><b>${m+1}</b><span>${['January','February','March','April','May','June','July','August','September','October','November','December'][m]}<small>${y}${cnt?` · ${cnt}일 썼어요`:''}<u></u></small></span></button></h1>`;
 return `<div id="sc"><div class="mt"><div style="padding-bottom:8px">${ti}${nv}</div><div class="art">${im(M[0],0,0,112)}</div></div></div>
<div class="board">${dbBad?'<div class="hello" style="margin:0 0 16px"><h2>일기를 불러오지 못했어요</h2><p>일기가 지워진 것이 아닐 수 있어요. 앱 데이터를 지우지 말고 다시 열어 주세요. 지금 쓰는 글은 저장되지 않아요.</p><button class="txt" data-a="reopen">다시 열기</button></div>':''}${cur&&!stamp?moodAsk():''}<div class="cal">${['SUN','MON','TUE','WED','THU','FRI','SAT'].map((w,i)=>`<i class="${i?i===6?'sat':'':'sun'}">${w}</i>`).join('')}${c}</div>${D.pages.length||dbBad?'':`<div class="hello"><h2>날짜를 누르면 쓸 수 있어요</h2><p>일기에 붙인 스티커나 사진이 달력에 채워져요. 아래 스티커 버튼으로 달력에 바로 붙일 수도 있어요. 일기는 이 폰에만 저장돼요.</p><button class="txt" data-a="demoOn">예시로 둘러보기</button></div>`}${D.pages.length||D.mood.length||pref('moodx')===today()?moodCard(pre,m):''}${cur?memo():''}${mine.length?`<h2 class="sec">${m+1}월의 일기</h2><div class="strip">${mine.reverse().map(x=>`<button class="th" data-a="page" data-v="${x.id}">${svg(x)}<small>${fd(x.date).replace(/^.*월 /,'')}</small></button>`).join('')}</div>`:''}<div class="ft">${mine.length||[...D.cal,...D.mood].some(x=>x.id.startsWith(pre))?`<button class="txt" data-a="monImg">이 달을 이미지로 저장</button>`:''}${D.trash.length?`<button class="txt" data-a="trashS">지운 일기 ${D.trash.length}장</button>`:''}</div></div>`}

/* ---------- 읽기·꾸미기 ---------- */
const moodPg=v=>{const o=moodOf(v);return `<button class="ib pm" data-a="pgMood" aria-label="${o?'이날 기분 '+MOOD[o.m][1]+', 바꾸기':'이날 기분 남기기'}">${o?faceM(o.m):ic('smile')}</button>`};
function editor(){const d=doc(),l=sorted(),i=l.indexOf(d);
 if(ty){$('#view').innerHTML=`<div class="bar"><button class="ib" data-a="back" aria-label="뒤로">${ic('back')}</button><h1>${fd(d.date)}</h1><button class="txt" data-a="tyNl">줄 바꿈</button><button class="mid" data-a="tyOk">완료</button></div><div id="stage" class="ty"><div></div><textarea id="ty" maxlength="2000" enterkeyhint="done" aria-label="일기 글" placeholder="오늘은 어떤 하루였어요?"></textarea></div>`;$('#stage').style.background=d.bg;$('#stage>div').innerHTML=svg(d,'pg');return}
 $('#view').innerHTML=`<div class="bar"><button class="ib" data-a="${V.edit?'done':'back'}" aria-label="${V.edit?'꾸미기 끝내기':'뒤로'}">${ic('back')}</button><h1 style="font-size:${V.edit?1.1:1.35}rem">${V.edit?'꾸미기':'토리'}</h1>${V.edit?`<button class="ib" id="un" data-a="undo" aria-label="되돌리기">${ic('undo')}</button><button class="ib" id="re" data-a="redo" aria-label="다시 하기">${ic('redo')}</button><button class="mid" data-a="done">완료</button>`:`${moodPg(d.date)}<button class="ib" data-a="pageMenu" aria-label="일기 메뉴">${ic('more')}</button>`}</div><div id="stage" class="${V.edit?'ed':''}"><div></div></div><div id="tl"></div>`;
 if(!V.edit)$('#tl').outerHTML=`<div class="read"><button class="ib" data-a="go" data-v="${l[i-1]?.id||''}" ${i>0?'':'disabled'} aria-label="이전 일기">${ic('back')}</button><button class="big" data-a="edit">꾸미기</button><button class="ib" data-a="go" data-v="${l[i+1]?.id||''}" ${i<l.length-1?'':'disabled'} aria-label="다음 일기">${ic('next')}</button></div>`;
 paint();V.edit&&tools()}
function paint(){const d=doc();$('#stage').style.background=d.bg;$('#stage>div').innerHTML=svg(d,'pg').replace(/<\/svg>$/,'<g id="ov"></g></svg>');overlay();if(V.edit){$('#un').disabled=!un.length;$('#re').disabled=!re.length}}
function overlay(){const o=$('#ov'),it=doc().items[sel];if(!o)return;if(!it||!V.edit){o.innerHTML='';return}const[w,h]=box(it),W=w*it.s/2+4,H=h*it.s/2+4;o.setAttribute('transform',`translate(${it.x} ${it.y}) rotate(${it.r})`);
 o.innerHTML=`<rect x="${-W}" y="${-H}" width="${2*W}" height="${2*H}" fill="none" stroke="#D9412B" stroke-width="2" stroke-dasharray="6 4" pointer-events="none"/><g data-h="1"><circle cx="${W}" cy="${H}" r="24" fill="transparent"/><circle cx="${W}" cy="${H}" r="12" fill="#D9412B"/><path d="M${W-5} ${H-5}l10 10M${W+5} ${H}v5h-5M${W-5} ${H}v-5h5" stroke="#fff" stroke-width="2" fill="none"/></g>`+(it.t==='tx'&&H>20?`<g data-w="1"><rect x="${W-12}" y="-16" width="30" height="32" fill="transparent"/><rect x="${W-4}" y="-13" width="8" height="26" rx="4" fill="#D9412B"/></g>`:'')}
const btn=(a,i,n,x='')=>`<button class="tb" data-a="${a}" ${x}>${ic(i)}${n}</button>`;
const INK=['#3B2E26','#D9412B','#F08A24','#F2B632','#4E9E54','#5B8DEF','#F48C9C','#7A4A32','#FFFFFF'];
const sw=(a,l,c)=>`<div class="sw">${l.map((x,i)=>`<button data-a="${a}" data-v="${x}" aria-label="색 ${i+1}" aria-pressed="${x===c}"><i style="background:${x}"></i></button>`).join('')}</div>`;
function tools(){const it=doc().items[sel],t=$('#tl');t.className='tools';
 if(mode==='draw')t.innerHTML=sw('penC',INK,pen.c)+`<div class="g6">${btn('penK','pen','펜',`data-v="pen" aria-pressed="${pen.k==='pen'}"`)}${btn('penK','mark','형광펜',`data-v="mark" aria-pressed="${pen.k==='mark'}"`)}${btn('penK','erase','지우개',`data-v="erase" aria-pressed="${pen.k==='erase'}"`)}<button class="tb" data-a="penW" style="grid-column:span 2" aria-label="굵기 바꾸기"><span style="height:24px;display:grid;place-items:center"><i style="display:block;width:44px;height:${pen.w+1}px;border-radius:9px;background:currentColor"></i></span>굵기</button>${btn('drawEnd','ok','끝내기')}</div>`;
 else if(it)t.innerHTML=`<div class="g4">${btn('small','minus','작게')}${btn('large','plus','크게')}${btn('rot','rot','돌리기')}${it.t==='tx'?btn('txEdit','edit','고치기'):it.tp?btn('flat','minus','똑바로'):it.t==='im'?btn('shape','img','모양'):isBub(it)?btn('bubTx','txt','글 쓰기'):it.t==='st'?btn('flip','flip','뒤집기'):btn('tpNext','tape','무늬')}${btn('lower','backw','뒤로')}${btn('raise','front','앞으로')}${btn('dup','copy','복사')}${btn('delIt','del','지우기')}</div>`;
 else t.innerHTML=`<div class="g6">${btn('stk','stk','스티커')}${btn('photo','img','사진')}${btn('text','txt','글')}${btn('draw','pen','손글씨')}${btn('tape','tape','테이프')}${btn('paper','paper','속지')}</div>`}
const snap=()=>{const d=doc();return{items:d.items.map(o=>({...o})),bg:d.bg,paper:d.paper}};
const mark=()=>{un.push(snap());if(un.length>60)un.shift();re=[]};
const save=()=>{const d=doc();d.up=Date.now();return put('pages',d)};
const upd=()=>{paint();tools();save()};
function add(it,keep){mark();const n=doc().items.length%5;doc().items.push({x:180+n*9,y:230+n*9,s:1,r:0,...it});sel=doc().items.length-1;mode='';if(!keep)close();upd()}
// 말풍선에 쓴 글은 말풍선을 옮기고 키우고 돌릴 때 같이 가요 (g가 같은 짝)
const mates=it=>isBub(it)&&it.g?doc().items.filter(t=>t.t==='tx'&&t.g===it.g).map(t=>[t,{...t}]):[];
const follow=(l,o,it)=>{const k=it.s/o.s,w=(it.r-o.r)*Math.PI/180,c=Math.cos(w)*k,s=Math.sin(w)*k;for(const[t,u]of l){const x=u.x-o.x,y=u.y-o.y;t.x=Math.max(0,Math.min(360,it.x+x*c-y*s));t.y=Math.max(0,Math.min(600,it.y+x*s+y*c));t.s=lim(t,u.s*k);t.r=u.r+it.r-o.r}};
const xf=(f)=>{const it=doc().items[sel];if(!it)return;mark();const o={...it},l=mates(it);f(it);follow(l,o,it);upd()};
const lim=(it,s)=>Math.min(6,Math.max(.25,s));

let P=new Map(),G=null;
const pt=e=>{const r=$('#stage svg').getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*600/r.height]};
function eraseAt(x,y){const a=doc().items;for(let i=a.length-1;i>=0;i--){const it=a[i];if(it.t!=='dr')continue;for(let j=0;j<it.p.length;j+=2){const nx=it.p[j+2]??it.p[j],ny=it.p[j+3]??it.p[j+1],dx=nx-it.p[j],dy=ny-it.p[j+1],L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-it.p[j])*dx+(y-it.p[j+1])*dy)/L));if(Math.hypot(it.p[j]+dx*t-x,it.p[j+1]+dy*t-y)<9+it.w/2){if(!G.m){mark();G.m=1}a.splice(i,1);paint();return}}}}
$('#view').addEventListener('pointerdown',e=>{if(!V.edit||!e.target.closest('svg.pg'))return;const s=$('#stage');try{s.setPointerCapture(e.pointerId)}catch(_){}const q=pt(e);P.set(e.pointerId,q);const d=doc();
 if(mode==='draw'){if(P.size>1)return;if(pen.k==='erase'){G={k:'er'};eraseAt(...q);return}G={k:'dr',it:{t:'dr',p:q.map(n=>+n.toFixed(1)),c:pen.c,w:pen.k==='mark'?pen.w*4:pen.w,o:pen.k==='mark'?1:0}};const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=ink(G.it);$('#stage svg').append(g);G.el=g.firstChild;return}
 if(P.size===2&&d.items[sel]){const[a,b]=[...P.values()],it=d.items[sel];if(!G?.m)mark();G={k:'pi',m:1,d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,a:Math.atan2(b[1]-a[1],b[0]-a[0]),cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2,o:{...it}};return}
 if(P.size>1){blank=null;return}
 const it=d.items[sel];if(e.target.closest('[data-w]')&&it){G={k:'wd',q,o:{...it},w0:lines(it).w};return}
 if(e.target.closest('[data-h]')&&it){G={k:'h',o:{...it},d:Math.hypot(q[0]-it.x,q[1]-it.y)||1,a:Math.atan2(q[1]-it.y,q[0]-it.x)};return}
 const h=e.target.closest('[data-i]'),was=sel;sel=h?+h.dataset.i:-1;blank=!h&&was<0?q:null;if(was!==sel){overlay();tools()}if(h)G={k:'mv',q,o:{...d.items[sel]}}});
$('#view').addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const q=pt(e);P.set(e.pointerId,q);if(blank&&Math.hypot(q[0]-blank[0],q[1]-blank[1])>8)blank=null;if(!G)return;const it=doc().items[sel];
 if(G.k==='dr'){const p=G.it.p,x=+q[0].toFixed(1),y=+q[1].toFixed(1);if(Math.hypot(x-p[p.length-2],y-p[p.length-1])>1.5){p.push(x,y);G.el.setAttribute('d',pathD(p))}return}
 if(G.k==='er')return eraseAt(...q);if(!it)return;G.f??=mates(it);
 if(!G.m){if(G.k==='mv'&&Math.hypot(q[0]-G.q[0],q[1]-G.q[1])<4)return;mark();G.m=1}
 if(G.k==='mv'){it.x=Math.max(0,Math.min(360,G.o.x+q[0]-G.q[0]));it.y=Math.max(0,Math.min(600,G.o.y+q[1]-G.q[1]))}
 if(G.k==='wd'){const t=it.r*Math.PI/180,o=G.o,d=((q[0]-G.q[0])*Math.cos(t)+(q[1]-G.q[1])*Math.sin(t))/it.s;it.wd=Math.max(60,Math.min(340,G.w0+d));const k=(lines(it).w-G.w0)*it.s/2;it.x=o.x+k*Math.cos(t);it.y=o.y+k*Math.sin(t);$(`#stage [data-i="${sel}"]`).innerHTML=inner(it)}
 let a,k;if(G.k==='h'){k=Math.hypot(q[0]-it.x,q[1]-it.y)/G.d;a=Math.atan2(q[1]-it.y,q[0]-it.x)}
 if(G.k==='pi'){const[m,n]=[...P.values()];if(!n)return;k=Math.hypot(m[0]-n[0],m[1]-n[1])/G.d;a=Math.atan2(n[1]-m[1],n[0]-m[0]);it.x=Math.max(0,Math.min(360,G.o.x+(m[0]+n[0])/2-G.cx));it.y=Math.max(0,Math.min(600,G.o.y+(m[1]+n[1])/2-G.cy))}
 if(k){it.s=lim(it,G.o.s*k);let r=G.o.r+(a-G.a)*180/Math.PI;const n=Math.round(r/90)*90;it.r=Math.abs(r-n)<4?n:r}
 $(`#stage [data-i="${sel}"]`).setAttribute('transform',tf(it));if(G.f.length&&G.k!=='wd'){follow(G.f,G.o,it);for(const[t]of G.f)$(`#stage [data-i="${doc().items.indexOf(t)}"]`)?.setAttribute('transform',tf(t))}overlay()});
const end=e=>{if(!P.delete(e.pointerId)||!G)return;if(G.k==='dr'){mark();doc().items.push(G.it);paint();save()}else if(G.m){paint();save()}G=null};
for(const n of['pointerup','pointercancel'])$('#view').addEventListener(n,end);$('#view').addEventListener('pointercancel',()=>blank=null);

/* ---------- 바로 쓰기: 새 일기는 글부터. 엔터를 치면 옮기고 키울 수 있는 글이 돼요 ---------- */
let ty=null,blank=null; // ty={i: 글 순서(-1이면 아직 없음), x·y: 글 시작 자리, w: 너비, t: 저장 타이머}, blank=빈 곳을 누른 자리
function tyPlace(it){const m=lines(it),h=m.l.length*m.h;it.x=ty.x+m.w/2;it.y=Math.min(600,Math.max(62,Math.min(ty.y,596-h))+h/2)}
// 종이 한 장보다 긴 글은 같은 날짜의 다음 장으로 나눠요
function flow(i){const d=doc(),it=d.items[i];if(!it||it.t!=='tx'||it.r||it.s>1.5)return false;const m=lines(it),L=m.l,n=Math.floor(534/(m.h*it.s));if(L.length<=n)return false;
 const left=it.x-m.w*it.s/2,out=[];let a=0,b=0;L.forEach((l,k)=>{b+=l.length;if(it.v[b]==='\n')b++;if((k+1)%n===0||k===L.length-1){const v=it.v.slice(a,b).replace(/\s+$/,'');if(v)out.push(v);a=b}});
 const at=(o,v)=>{o.v=v;const q=lines(o);o.x=Math.max(0,Math.min(360,left+q.w*o.s/2));o.y=62+q.l.length*q.h*o.s/2;return o};
 const more=out.slice(1).map((v,k)=>({id:uid(),date:d.date,at:d.at+k+1,up:Date.now(),paper:d.paper,bg:d.bg,v:2,items:[at({...it},v)]}));at(it,out[0]);d.up=Date.now();D.pages.push(...more);putAll('pages',[d,...more]);toast(`글이 길어서 다음 장에 이어 적었어요 (모두 ${out.length}장)`);return true}
function tyFit(){const e=$('#ty'),g=$('#stage');if(!e||!ty)return;const k=g.clientWidth/360,q=e.style,vv=window.visualViewport,H=Math.max(90,Math.min(g.clientHeight,vv?vv.offsetTop+vv.height-g.getBoundingClientRect().top:1e9))-8;
 q.left=ty.x*k+'px';q.width=ty.w*k+'px';q.fontSize=18*k+'px';q.height='auto';const h=Math.min(Math.max(e.scrollHeight,27*k),H-8),off=Math.max(0,ty.y*k+h-H); // 키보드에 가리면 종이를 위로 올려요
 q.height=h+'px';q.top=ty.y*k-off+'px';$('#stage>div').style.transform=off?`translateY(${-off}px)`:''}
function tyStart(x=24,y=74){x=Math.max(12,Math.min(240,x));ty={i:-1,x,y:Math.max(62,Math.min(560,y)),w:336-x};sel=-1;editor();const e=$('#ty');tyFit();e.focus({preventScroll:true})}
function tyInput(){const e=$('#ty'),d=doc();if(!e||!d)return;const v=e.value;
 if(ty.i<0&&v.trim()){mark();d.items.push({t:'tx',v,f:'melody',c:'#3B2E26',z:18,wd:ty.w,st:'',x:0,y:0,s:1,r:0});ty.i=d.items.length-1}
 if(ty.i>=0){const it=d.items[ty.i];it.v=v;tyPlace(it);clearTimeout(ty.t);ty.t=setTimeout(()=>{if(ty)ty.t=0;save()},300)}tyFit()}
function tyEnd(){if(!ty)return;const d=doc(),i=ty.i;clearTimeout(ty.t);let cut=false;if(!d){ty=null;return}
 if(i>=0){const it=d.items[i];it.v=it.v.replace(/\s+$/,'');if(it.v.trim()){tyPlace(it);sel=i;cut=flow(i)}else{d.items.splice(i,1);un.pop()}if(!cut)save()}
 ty=null;editor();if(sel>=0&&!cut&&!pref('tip1')){pref('tip1','1');toast('끌어서 옮기고, 모서리 점으로 크기를 바꿔요')}}
$('#view').addEventListener('input',e=>{if(e.target.id!=='ty')return;
 // 엔터(폰 키보드 포함)면 줄을 바꾸지 않고 글을 끝내요. Shift+엔터는 줄 바꿈
 if((e.inputType==='insertLineBreak'||e.inputType==='insertParagraph')&&!ty.shift){const t=e.target,c=t.selectionStart;if(t.value[c-1]==='\n')t.value=t.value.slice(0,c-1)+t.value.slice(c);tyInput();return tyEnd()}
 tyInput()});
$('#view').addEventListener('keydown',e=>{if(e.target.id==='ty'&&ty)ty.shift=e.shiftKey});
// 위쪽 버튼을 눌러도 키보드가 닫히지 않게, 종이를 누르면 글을 끝내게
for(const n of['pointerdown','mousedown'])$('#view').addEventListener(n,e=>{if(ty&&e.target.closest('.bar'))e.preventDefault()});
$('#view').addEventListener('focusout',e=>{if(e.target.id==='ty')setTimeout(()=>{if(ty&&document.hasFocus()&&document.activeElement?.id!=='ty')tyEnd()},0)});
addEventListener('resize',tyFit);window.visualViewport?.addEventListener('resize',tyFit);
// 꾸미는 중에 빈 곳을 누르면 그 자리에 바로 쓰기 (고른 게 있으면 먼저 선택만 풀어요)
$('#view').addEventListener('click',()=>{const b=blank;blank=null;if(b&&V.edit&&!ty&&!mode&&sel<0&&doc())tyStart(b[0],b[1]-14)});

/* ---------- 창 ---------- */
let mineDel=false,tplDel=false,Q=null,sc='장식',tv0='',tx0={v:'',f:'melody',c:'#3B2E26',st:'',wd:300,z:18},txi=-1;
const recent=()=>{try{return JSON.parse(pref('recent')||'[]').filter(k=>k[0]==='@'&&!'ro'.includes(k[1])&&!isTape(k)&&stk(k))}catch(e){return[]}};
const TAB={'장식':'@d00','메모지':'@d17','토끼랑 병아리':'@a04','음식':'@e00','일상':'@h10','계절·기념일':'@s07','말풍선':'@t01','사진 프레임':'@u02','친구들':'@f00','소품':'@p05','낙서':'@n00'};
// 글자 스티커: 누르면 고칠 수 있는 글로 들어가요 [글, 글꼴, 꾸밈, 색]
const GL=[['오늘의 행복','gaegu','out','#F48C9C'],['수고했어','melody','label','#F2B632'],['좋은 하루','pen','hl','#3B2E26'],['고마워','gamja','out','#4E9E54'],['사랑해','melody','label','#F48C9C'],['축하해!','gamja','out','#F08A24'],['맛있다!','gaegu','label','#F08A24'],['잘했어','gaegu','out','#5B8DEF'],['최고!','gamja','label','#D9412B'],['파이팅','gamja','out','#D9412B'],['쉬는 날','melody','label','#4E9E54'],['피곤해','pen','hl','#7A4A32'],['여행 중','gaegu','label','#5B8DEF'],['데이트','pen','out','#D9412B'],['월급날','gaegu','out','#4E9E54'],['오늘의 메뉴','dodum','hl','#3B2E26'],['산 것','dodum','label','#7A4A32'],['본 것','dodum','label','#3B2E26'],['D-DAY','gaegu','label','#D9412B'],['TODAY','gaegu','out','#3B2E26'],['HAPPY','gamja','out','#F2B632'],['BEST','gamja','label','#5B8DEF']].map(([v,f,st,c])=>({t:'tx',v,f,st,c,z:28,wd:300}));
const glB=g=>{const[w,h]=box(g);return `<svg viewBox="${-w/2-6} ${-h/2-3} ${w+12} ${h+6}" aria-hidden="true">${inner(g)}</svg>`};
const mst=()=>D.mine.filter(m=>!m.tp),mtp=()=>D.mine.filter(m=>m.tp);
function stickers(){const r=recent();if(sc==='최근'&&!r.length)sc='장식';if(sc!=='내 스티커'||!mst().length)mineDel=false;const l=sc==='최근'?r:sc==='내 스티커'?[]:CAT[sc];
 const x0=$('.tabs')?.scrollLeft||0,old=!!$('.tabs');sheet(sh(sc)+`<div class="tabs">${[...(r.length?['최근']:[]),...Object.keys(CAT).filter(c=>!pick||c!=='글자'&&c!=='사진 프레임'),'내 스티커'].map(c=>`<button data-a="stkCat" data-v="${c}" aria-label="${c}" aria-pressed="${c===sc}">${c==='최근'?ic('clock'):c==='내 스티커'?ic('stk'):c==='글자'?ic('txt'):face(TAB[c])}</button>`).join('')}</div>`+(sc==='내 스티커'?(mst().length?`<div style="text-align:right"><button class="txt" data-a="mineEd">${mineDel?'완료':'지우기'}</button></div>`:'<p class="hint" style="padding:24px 0">일기에 사진을 넣고 모양에서 배경을 지우면<br>여기에 모여요.</p>'):sc==='사진 프레임'?'<p class="hint">프레임을 고르고 사진을 넣어요</p>':'')+`<div class="stk ${sc==='글자'?'gl':sc==='사진 프레임'?'fr':''}" ${sc==='내 스티커'&&!mst().length?'style="display:none"':''}>${sc==='내 스티커'?mst().map((m,i)=>`<button class="${mineDel?'dl':''}" style="position:relative" data-a="mineAdd" data-v="${m.id}" aria-label="내 스티커 ${i+1}${mineDel?' 지우기':''}"><img src="${m.src}" alt="" style="width:100%;height:100%;object-fit:contain"></button>`).join(''):sc==='글자'?GL.map((g,i)=>`<button data-a="glAdd" data-v="${i}" aria-label="${esc(g.v)}">${glB(g)}</button>`).join(''):l.map((k,i)=>sc==='사진 프레임'?`<button data-a="frAdd" data-v="${i}" aria-label="사진 프레임 ${i+1}">${face(k)}</button>`:`<button data-a="stkAdd" data-v="${k}" aria-label="${sc} 스티커">${face(k)}</button>`).join('')}</div>`,'',1);if(old)$('#sheet').style.animation='none';const T=$('.tabs'),on=T.querySelector('[aria-pressed=true]');T.scrollLeft=Math.max(Math.min(x0,on.offsetLeft-8),on.offsetLeft+60-T.clientWidth)}
/* 배경 지우기: 폰 안에서만 계산 */
async function cutS(){const it=doc().items[sel],im=new Image();im.src=it.src;try{await im.decode()}catch(e){return toast('이 사진은 열 수 없어요')}
 const k=Math.min(1,560/Math.max(im.width,im.height)),w=Math.round(im.width*k),h=Math.round(im.height*k),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);
 Q={w,h,src:c,px:c.getContext('2d').getImageData(0,0,w,h).data,k:'auto',lv:2,b:true,p:[],i:sel,cur:V.cur};cutDo()}
function maskAuto(){const{w,h,px}=Q,n=w*h,m=new Uint8Array(n).fill(1),q=new Int32Array(n);let a=0,b=0;const lim=[0,16,30,52][Q.lv]**2*3,step=[0,8,13,20][Q.lv]**2*3;
 // 가장자리 색 모음(많이 나온 색)과 비슷하고, 이웃과 이어진 곳만 지운다
 const bins=new Map();const edge=i=>{const j=i*4,key=(px[j]>>4)<<8|(px[j+1]>>4)<<4|px[j+2]>>4,e=bins.get(key)||[0,0,0,0];e[0]++;e[1]+=px[j];e[2]+=px[j+1];e[3]+=px[j+2];bins.set(key,e)};
 const E=[];for(let x=0;x<w;x++)E.push(x,(h-1)*w+x);for(let y=0;y<h;y++)E.push(y*w,y*w+w-1);E.forEach(edge);
 const pal=[...bins.values()].filter(e=>e[0]>E.length*.012).map(e=>[e[1]/e[0],e[2]/e[0],e[3]/e[0]]);
 const near=i=>{const j=i*4;for(const c of pal){const x=px[j]-c[0],y=px[j+1]-c[1],z=px[j+2]-c[2];if(x*x+y*y+z*z<lim)return true}return false},d2=(i,k)=>{i*=4;k*=4;const x=px[i]-px[k],y=px[i+1]-px[k+1],z=px[i+2]-px[k+2];return x*x+y*y+z*z};
 for(const i of E)if(m[i]&&near(i)){m[i]=0;q[b++]=i}
 while(a<b){const i=q[a++],x=i%w;for(const k of[x?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(k>=0&&k<n&&m[k]&&d2(i,k)<step&&near(k)){m[k]=0;q[b++]=k}}
 return m}
function cutCanvas(){const{w,h}=Q,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});
 if(Q.k==='auto'){const m=maskAuto(),im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let t=0,k=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const X=x+u,Y=y+v;if(X>=0&&Y>=0&&X<w&&Y<h){k++;t+=m[Y*w+X]}}im.data[i*4+3]=m[i]?Math.min(255,255*t/k*1.15):0}g.putImageData(im,0,0)}
 else{g.beginPath();Q.p.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill()}
 g.globalCompositeOperation='source-in';g.drawImage(Q.src,0,0);return c}
function outline(c){const B=Q.b?9:1,o=document.createElement('canvas');o.width=c.width+B*2;o.height=c.height+B*2;const g=o.getContext('2d');
 if(Q.b){for(let i=0;i<28;i++){const a=i*Math.PI/14;g.drawImage(c,B+Math.cos(a)*7,B+Math.sin(a)*7)}g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,o.width,o.height);g.globalCompositeOperation='source-over'}g.drawImage(c,B,B);return o}
const ready=()=>Q.k==='auto'||Q.p.length>8&&!Q.on;
function cutDo(){const had=$('#cv'),scr=$('#sheet').scrollTop;sheet(sh('배경 지우기')+`<div class="chips" style="justify-content:center">${[['auto','자동으로'],['hand','직접 오리기']].map(([k,n])=>`<button data-a="cutK" data-v="${k}" aria-pressed="${Q.k===k}" style="${Q.k===k?'':'background:var(--soft)'}">${n}</button>`).join('')}</div><canvas id="cv" width="${Q.w+18}" height="${Q.h+18}"></canvas><p class="hint">${Q.k==='auto'?'배경색이 단순한 사진이 잘 지워져요':Q.p.length?'다시 그리면 새로 오려요':'남길 부분을 손가락으로 빙 둘러 그려 주세요'}</p>${Q.k==='auto'?`<div class="chips" style="justify-content:center;padding-top:0">${[[1,'조금'],[2,'보통'],[3,'많이']].map(([k,n])=>`<button data-a="cutL" data-v="${k}" aria-pressed="${Q.lv===k}" style="${Q.lv===k?'':'background:var(--soft)'}">${n}</button>`).join('')}</div>`:''}<div class="row" style="display:flex;gap:8px"><button class="mid" style="background:var(--soft)" data-a="cutB" aria-pressed="${Q.b}">흰 테두리 ${Q.b?'빼기':'넣기'}</button><button class="big" style="flex:1" data-a="cutOk" ${ready()?'':'disabled'}>스티커 만들기</button></div>`);if(had)$('#sheet').style.animation='none';$('#sheet').scrollTop=scr;cutDraw();cutBind()}
function cutDraw(){const c=$('#cv'),g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);if(ready()){const o=outline(cutCanvas()),d=(c.width-o.width)/2;g.drawImage(o,d,d)}else{g.drawImage(Q.src,9,9);if(Q.p.length){g.beginPath();Q.p.forEach((p,i)=>i?g.lineTo(p[0]+9,p[1]+9):g.moveTo(p[0]+9,p[1]+9));for(const[c,w]of[['#fff',7],['#D9412B',3.5]]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.stroke()}}}}
function cutBind(){const c=$('#cv'),at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*c.width/b.width-9,(e.clientY-b.top)*c.height/b.height-9].map((v,i)=>Math.max(0,Math.min(i?Q.h:Q.w,v)))};
 c.onpointerdown=e=>{if(Q.k!=='hand')return;c.setPointerCapture(e.pointerId);Q.on=1;Q.p=[at(e)];cutDraw()};c.onpointermove=e=>{if(!Q.on)return;Q.p.push(at(e));cutDraw()};c.onpointerup=c.onpointercancel=()=>{if(!Q.on)return;Q.on=0;if(Q.p.length<9)Q.p=[];cutDo()}}
function cutOk(){if(!ready()||V.cur!==Q.cur)return;const o=outline(cutCanvas()),w=o.width,h=o.height,d=o.getContext('2d').getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1,n=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>20){n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(n<w*h*.01)return toast('남은 부분이 거의 없어요. 조금으로 바꾸거나 직접 오려 주세요');
 const c=document.createElement('canvas');c.width=x1-x0+1;c.height=y1-y0+1;c.getContext('2d').drawImage(o,-x0,-y0);const src=c.toDataURL('image/webp',.88),z=170/Math.max(c.width,c.height),m={id:uid(),at:Date.now(),src,w:Math.round(c.width*z),h:Math.round(c.height*z)};
 D.mine.unshift(m);put('mine',m);sel=Q.i;Q=null;close();xf(it=>Object.assign(it,{src,w:m.w,h:m.h,f:0,cut:1}));toast('내 스티커에도 담았어요')}
const chip=(a,o,c)=>`<div class="chips" style="padding-bottom:6px">${Object.entries(o).map(([k,n])=>`<button data-a="${a}" data-v="${k}" aria-pressed="${k==c}" style="${k==c?'':'background:var(--soft)'}">${n}</button>`).join('')}</div>`;
function textS(){sheet(sh(txi<0?'글 쓰기':'글 고치기')+`<textarea id="tv" class="in" maxlength="2000" placeholder="오늘은 어떤 하루였어요?" style="font-family:${esc(FONT[tx0.f][1])},NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif;font-size:1.4rem">${esc(tx0.v)}</textarea><div class="chips" style="padding:12px 0 4px">${Object.keys(FONT).map(f=>`<button data-a="txF" data-v="${f}" aria-pressed="${f===tx0.f}" style="font-family:${esc(FONT[f][1])},NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif;${f===tx0.f?'':'background:var(--soft)'}">${FONT[f][0]}</button>`).join('')}</div>${sw('txC',INK,tx0.c)}${chip('txS',{'':'기본',label:'라벨',out:'흰 테두리',hl:'형광펜'},tx0.st)}${bub?'':chip('txW',{150:'좁은 칸',225:'보통 칸',300:'넓은 칸'},tx0.wd)}<button class="big full" data-a="txOk">${txi<0?'넣기':'바꾸기'}</button>`)}
function paperS(){const d=doc();sheet(sh('속지')+`<div class="pp">${Object.entries(PAPER).map(([k,n])=>`<button data-a="pp" data-v="${k}" aria-pressed="${d.paper===k}">${svg({...d,items:[],paper:k})}${n}</button>`).join('')}</div><b class="lb">색</b>${sw('bg',PBG,d.bg)}<div class="sh" style="margin:8px 0 0"><b>내 틀</b>${D.tpl.length?`<button class="txt" data-a="tplEd">${tplDel?'완료':'지우기'}</button>`:''}</div><div class="strip" style="padding:4px 0 8px"><button class="th tplb" data-a="tplSave">${ic('plus')}지금 꾸민 걸<br>틀로 저장</button>${D.tpl.map((t,i)=>`<button class="th tp ${tplDel?'dl':''}" data-a="tplUse" data-v="${t.id}" aria-label="내 틀 ${i+1}${tplDel?' 지우기':''}">${svg({...t,date:d.date})}</button>`).join('')}</div>`,'',1)}
let tpDel=false,T=null;
function tapeS(){const m=mtp();if(!m.length)tpDel=false;const y=$('.tps')?$('#sheet').scrollTop:0,S=(k,n)=>`<button data-a="stkAdd" data-v="${k}" aria-label="${n}"><img src="${U[k.slice(1)]}" alt=""></button>`;
 sheet(sh('테이프·구분선')+`<div class="sh"><b>내 테이프</b>${m.length?`<button class="txt" data-a="tpEd">${tpDel?'완료':'지우기'}</button>`:''}</div><div class="tps"><button class="nw" data-a="tapeNew">${ic('plus')}사진으로 만들기</button>${m.map((x,i)=>`<button class="${tpDel?'dl':''}" data-a="tpMine" data-v="${x.id}" aria-label="내 테이프 ${i+1}${tpDel?' 지우기':''}"><img src="${x.src}" alt=""></button>`).join('')}</div><b class="lb">마스킹 테이프</b><div class="tps">${pic('w',0,99).map((k,i)=>S(k,'무늬 테이프 '+(i+1))).join('')}${pic('d',10,14).map((k,i)=>S(k,'테이프 '+(i+1))).join('')}</div><b class="lb">구분선</b><div class="tps ln">${pic('v',0,99).map((k,i)=>S(k,'구분선 '+(i+1))).join('')}</div>`,'',1);$('#sheet').scrollTop=y}
/* 내 테이프: 사진의 띠 하나를 잘라 만들어요. 폰 안에서만 계산 */
const TW=720,TH=126,putTape=m=>add({t:'im',src:m.src,w:m.w,h:m.h,f:0,cut:1,tp:1,y:100,r:-3});
async function tapeOpen(f){const now=V.cur,u=URL.createObjectURL(f),im=new Image();im.src=u;try{await im.decode();if(V.cur!==now||!V.edit)return;
  const k=Math.min(1,900/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k)),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(im,0,0,w,h);
  T={c,w,h,x:.5,y:.5,z:1,cur:now};sheet(sh('테이프 만들기')+`<p class="hint">사진에서 테이프로 쓸 곳을 눌러 주세요</p><canvas id="tcv" width="${w}" height="${h}" aria-label="고른 사진"></canvas><b class="lb">무늬 크기</b><div class="chips" id="tz"></div><canvas id="tpv" width="${TW}" height="${TH}" role="img" aria-label="만든 테이프 미리보기"></canvas><button class="big full" data-a="tapeOk">만들기</button>`,'',1);
  const v=$('#tcv'),at=e=>{const b=v.getBoundingClientRect();T.x=Math.max(0,Math.min(1,(e.clientX-b.left)/b.width));T.y=Math.max(0,Math.min(1,(e.clientY-b.top)/b.height));tapeDraw()};let on=0;v.onpointerdown=e=>{on=1;v.setPointerCapture(e.pointerId);at(e)};v.onpointermove=e=>on&&at(e);v.onpointerup=v.onpointercancel=()=>on=0;tapeDraw()
 }catch(e){toast('이 사진은 열 수 없어요. 다른 사진을 골라 주세요')}finally{URL.revokeObjectURL(u)}}
// 사진에서 자를 네모 [x,y,너비,높이]. '작게'는 사진보다 넓어서 사진을 거울처럼 이어 붙여요
function tapeBox(){const W=T.w*[.5,1,2][T.z],w=Math.min(W,T.h*(T.z===2?2:1)*TW/TH),h=w*TH/TW,at=(p,n,l)=>l>=n?0:Math.max(0,Math.min(n-l,p*n-l/2));return[at(T.x,T.w,w),at(T.y,T.h,h),w,h]}
function tapeDraw(){if(!$('#tcv'))return;$('#tz').innerHTML=[[0,'크게'],[1,'보통'],[2,'작게']].map(([k,n])=>`<button data-a="tpZ" data-v="${k}" aria-pressed="${k===T.z}" style="${k===T.z?'':'background:var(--soft)'}">${n}</button>`).join('');
 const[x,y,w,h]=tapeBox(),v=$('#tcv'),g=v.getContext('2d'),q=v.width/360;g.drawImage(T.c,0,0);g.fillStyle='rgba(30,25,20,.5)';g.beginPath();g.rect(0,0,T.w,T.h);g.rect(x,y,Math.min(w,T.w),Math.min(h,T.h));g.fill('evenodd');g.strokeStyle='#fff';g.lineWidth=3*q;g.strokeRect(x,y,Math.min(w,T.w),Math.min(h,T.h));
 const o=$('#tpv'),p=o.getContext('2d'),k=TW/w;p.globalCompositeOperation='source-over';p.clearRect(0,0,TW,TH);p.imageSmoothingQuality='high';
 for(let j=0;j*T.h-y<h;j++)for(let i=0;i*T.w-x<w;i++){p.save();p.translate((i*T.w-x+(i%2?T.w:0))*k,(j*T.h-y+(j%2?T.h:0))*k);p.scale(i%2?-k:k,j%2?-k:k);p.drawImage(T.c,0,0);p.restore()}
 p.globalCompositeOperation='destination-in';p.fillStyle='rgba(0,0,0,.95)';p.beginPath();for(let i=0;i<=18;i++)p.lineTo(i%2?9:0,i*7);for(let i=18;i>=0;i--)p.lineTo(TW-(i%2?9:0),i*7);p.fill()}
function tapeOk(){const o=$('#tpv');if(!o||!T||V.cur!==T.cur)return;const m={id:uid(),at:Date.now(),src:o.toDataURL('image/webp',.86),w:300,h:52.5,tp:1};T=null;D.mine.unshift(m);put('mine',m);putTape(m);toast('내 테이프에 담았어요')}
const menu=(t,l)=>sheet(sh(t)+`<div class="menu">${l.map(([a,i,n,v=''])=>`<button data-a="${a}" data-v="${v}">${ic(i)}${n}</button>`).join('')}</div>`);
const dateS=(t,a,v)=>sheet(sh(t)+`<label class="lb" for="dd">날짜</label><input id="dd" class="in" type="date" value="${v}"><button class="big full" data-a="${a}">${a==='dateOk'?'바꾸기':'쓰기'}</button>`);
const theme=()=>['light','dark','auto'].includes(pref('look'))?pref('look'):'light';
function look(){const l=theme(),d=l==='dark'||l==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches,s=pref('size');Object.assign(document.documentElement.dataset,{look:d?'dark':'light',theme:d?'dark':'light',size:['s','m','l'].includes(s)?s:'s'})}
window.APP_VIEW={sizes:[['s','보통'],['m','크게'],['l','아주 크게']],get:()=>({theme:theme(),size:pref('size')||'s'}),set(k,v){pref(k==='theme'?'look':'size',v);look();if(!V.edit)render()}};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',look);

/* ---------- 이미지로 저장 ---------- */
const NB=()=>window.Bridge&&Bridge.isApp?.()?Bridge:null;
/* 홈 화면 위젯에 오늘 기분·일기 여부를 알려 줘요 (위젯은 이 값만 보여 주고 일기 내용은 읽지 않아요) */
function widgetSync(){
  const b=NB(); if(!b||typeof b.widgetSync!=='function'||demo)return;
  try{
    const t=today(), o=moodOf(t);
    b.widgetSync(t, o?(MOOD[o.m]&&MOOD[o.m][1])||'':'', D.pages.some(p=>p.date===t));
  }catch(e){/* 위젯이 없어도 앱은 그대로 써요 */}
}
/* 앱을 열 때와 덮을 때 위젯을 맞춰요 (일기를 쓰거나 지운 것도 이때 반영돼요) */
setTimeout(widgetSync, 1200);
document.addEventListener('visibilitychange', () => { if (document.hidden) widgetSync(); });
/* 위젯에서 기분을 눌러 앱이 열렸을 때 */
window.onWidgetMood=()=>{
  const b=NB(); if(!b||typeof b.takeWidgetMood!=='function')return;
  if(!loaded)return; // 일기를 다 읽은 뒤 start()가 다시 불러요
  let m=''; try{m=b.takeWidgetMood()||''}catch(e){return}
  if(!m)return;
  const i=MOOD.findIndex(x=>x[1]===m); if(i<0)return;
  if(demo)return toast('예시를 닫은 뒤에 남겨 주세요');
  moodKeep(i);
};
const loadIm=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});
const svgIm=(m,h=600)=>loadIm('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="${h*3}" viewBox="0 0 360 ${h}">${m}</svg>`));
// 긴 폰에서 종이 아래쪽에 꾸민 것까지, 화면에 보이는 만큼 담아요
function pageH(d){const g=$('#stage'),k=g?.firstElementChild?.clientWidth/360,see=k?g.clientHeight/k:600;let b=0;for(const it of d.items){if(it.t==='dr'){for(let i=1;i<it.p.length;i+=2)b=Math.max(b,it.p[i]+it.w/2);continue}const[w,h]=box(it),t=it.r*Math.PI/180;b=Math.max(b,it.y+(Math.abs(w*Math.sin(t))+Math.abs(h*Math.cos(t)))*it.s/2)}return b<=600?600:Math.round(Math.max(600,Math.min(1000,see,b+14)))}
async function drawPage(d){const H=pageH(d),c=document.createElement('canvas');c.width=1080;c.height=H*3;const g=c.getContext('2d');g.scale(3,3);g.drawImage(await svgIm(paper(d),H),0,0,360,H);g.lineCap=g.lineJoin='round';
 const put1=async(src,x,y,w,h)=>{const i=await loadIm(src),k=Math.min(w/i.naturalWidth,h/i.naturalHeight),W=i.naturalWidth*k,H=i.naturalHeight*k;g.drawImage(i,x+(w-W)/2,y+(h-H)/2,W,H)};
 for(const it of d.items){g.save();
  if(it.t==='dr'){g.globalAlpha=it.o?.4:1;g.strokeStyle=it.c;g.lineWidth=it.w;g.stroke(new Path2D(pathD(it.p)));g.restore();continue}
  g.translate(it.x,it.y);g.rotate(it.r*Math.PI/180);g.scale(it.s,it.s);
  if(it.t==='st'){g.scale(it.fx?-.9:.9,.9);if(it.k[0]==='@'){const u=U[it.k.slice(1)];if(u)await put1(u,-50,-50,100,100)}else g.drawImage(await svgIm(`<svg x="0" y="0" width="360" height="600" viewBox="0 0 100 166.67" preserveAspectRatio="xMidYMin">${ST(it.k)}</svg>`),-50,-50,100,166.67)}
  else if(it.t==='tp')g.drawImage(await svgIm(`<g transform="translate(180 300) scale(2.2)">${tape(it.k)}</g>`),-180/2.2,-300/2.2,360/2.2,600/2.2);
  else if(it.t==='im'&&it.f>3){const[w,h,p]=frOf(it);g.save();g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.clip();g.drawImage(await loadIm(it.src),...frIn(it));g.restore();g.drawImage(await loadIm(frU(it)),-w/2,-h/2,w,h)}
  else if(it.t==='im'){const x=-it.w/2,y=-it.h/2-(it.f==1?11:0);if(it.f==1){g.fillStyle='#fff';g.strokeStyle='#D5DCE4';g.lineWidth=1;g.beginPath();g.rect(x-8,y-8,it.w+16,it.h+38);g.fill();g.stroke()}
   if(it.f>1){g.beginPath();if(it.f==2){const q=16;g.moveTo(x+q,y);g.arcTo(x+it.w,y,x+it.w,y+it.h,q);g.arcTo(x+it.w,y+it.h,x,y+it.h,q);g.arcTo(x,y+it.h,x,y,q);g.arcTo(x,y,x+it.w,y,q);g.closePath()}else g.arc(x+it.w/2,y+it.h/2,Math.min(it.w,it.h)/2,0,7);g.clip()}
   g.drawImage(await loadIm(it.src),x,y,it.w,it.h)}
  else{const m=lines(it),h=m.l.length*m.h,x=-m.w/2,L=it.st==='label',[bw,bh]=box(it),X=bw/2,Y=bh/2,F1=`${FONT[it.f][2]} ${m.z}px ${FONT[it.f][1]},NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif`,ty=i=>-h/2+i*m.h+m.z*1.08;await document.fonts.load(F1,it.v).catch(()=>{});g.font=F1;
   if(L){g.globalAlpha=.92;g.fillStyle=it.c;g.beginPath();g.moveTo(-X+2,-Y+3);g.lineTo(X-1,-Y);g.lineTo(X-3,Y-1);g.lineTo(-X,Y);g.fill();g.globalAlpha=1}
   if(it.st==='hl'){g.globalAlpha=.8;g.fillStyle='#FFE27A';m.l.forEach((t,i)=>{if(t.trim())g.fillRect(x-3,-h/2+i*m.h+m.z*.72,g.measureText(t.trimEnd()).width+6,m.z*.55)});g.globalAlpha=1}
   if(it.st==='out'){g.strokeStyle='#C9D3DF';g.lineWidth=m.z*.32+2.4;m.l.forEach((t,i)=>g.strokeText(t,x,ty(i)+1));g.strokeStyle='#fff';g.lineWidth=m.z*.32;m.l.forEach((t,i)=>g.strokeText(t,x,ty(i)))}
   g.fillStyle=L?(light(it.c)?'#3B2E26':'#fff'):it.c;m.l.forEach((t,i)=>g.fillText(t,x,ty(i)))}
  g.restore()}
 return new Promise((r,j)=>c.toBlob(b=>b?r(b):j(),'image/png'))}
// 폰 앱: 조각으로 나눠 네이티브에 보내고, 웹페이지: 공유 창이나 내려받기
let sending=false;
async function sendNative(blob){const n=NB();if(!n.fileStart())return false;const S=3*(1<<18);for(let p=0;p<blob.size;p+=S){const b=new Uint8Array(await blob.slice(p,p+S).arrayBuffer());let t='';for(let i=0;i<b.length;i+=8190)t+=btoa(String.fromCharCode.apply(null,b.subarray(i,i+8190)));if(!n.fileWrite(t)){n.fileAbort();return false}}return true}
const iosLike=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
async function sendWeb(blob,name){if(iosLike()&&navigator.canShare){const f=new File([blob],name,{type:blob.type});if(navigator.canShare({files:[f]}))try{await navigator.share({files:[f]});return 1}catch(e){if(e.name==='AbortError')return 0}}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);return 1}
function monthName(){return month.getFullYear()+'-'+p2(month.getMonth()+1)}
async function drawMonth(){const y=month.getFullYear(),m=month.getMonth(),st=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),pre=monthName(),X=50,Y=330,W=140,H=172,c=document.createElement('canvas');c.width=1080;c.height=Y+Math.ceil((st+n)/7)*H+50;
 const g=c.getContext('2d'),F='NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif',N='"Cormorant Garamond",NotoKR,NotoKRx,AppSym,AppEmoji,system-ui,sans-serif';await Promise.all([document.fonts.load('500 170px ToriNum','12'),document.fonts.load('600 52px "Cormorant Garamond"','D'),document.fonts.load('600 30px Tori','1')]).catch(()=>{});
 g.fillStyle='#fff';g.fillRect(0,0,1080,c.height);g.fillStyle='#1F1E1C';g.font='500 170px ToriNum,'+N;g.fillText(m+1,62,180);const w0=g.measureText(m+1).width;g.font='600 52px '+N;g.fillText(['January','February','March','April','May','June','July','August','September','October','November','December'][m],62+w0+28,130);g.fillStyle='#726D66';g.font='500 30px '+F;g.fillText(y,62+w0+30,176);
 g.textAlign='center';g.font='600 24px '+F;WD.forEach((w,i)=>{g.fillStyle=i?i===6?'#4A78B0':'#726D66':'#C94F43';g.fillText(w,X+W*i+W/2,Y-50)});
 const fit=async(src,x,y,s,cut)=>{const i=await loadIm(src),a=i.naturalWidth,b=i.naturalHeight,k=(cut?Math.max:Math.min)(s/a,s/b);g.save();if(cut){g.beginPath();g.roundRect?g.roundRect(x,y,s,s,24):g.rect(x,y,s,s);g.clip()}g.drawImage(i,x+(s-a*k)/2,y+(s-b*k)/2,a*k,b*k);g.restore()};
 const stick=async(k,x,y,s)=>k[0]==='@'?U[k.slice(1)]&&fit(U[k.slice(1)],x,y,s):g.drawImage(await svgIm(`<svg width="360" height="600" viewBox="0 0 100 166.67" preserveAspectRatio="xMidYMin">${ST(k)}</svg>`),x,y,s,s*5/3);
 const l=sorted();for(let d=1;d<=n;d++){const k=pre+'-'+p2(d),i=st+d-1,x=X+i%7*W,yy=Y+Math.floor(i/7)*H,cs=calS(k),p=l.find(q=>q.date===k),mo=moodOf(k),f=p&&faceIt(p),px=x+(W-104)/2,py=yy+42;
  g.fillStyle=i%7?i%7===6?'#4A78B0':'#2B2A28':'#C94F43';g.font='500 28px '+F;g.fillText(d,x+W/2,yy+28);
  if(cs)await(cs.src?fit(cs.src,px,py,104):stick(cs.k,px,py,104));else if(f)await(f.t==='im'?fit(f.src,px,py,104,!f.cut):stick(f.k,px,py,104));else if(p){g.fillStyle=p.bg==='#FFFFFF'?'#FFE9B8':p.bg;g.fillRect(px+20,py+10,64,84);g.strokeStyle='#8FA3C8';g.lineWidth=5;g.lineCap='round';for(const h of[32,50,68]){g.beginPath();g.moveTo(px+34,py+h);g.lineTo(px+(h===68?54:70),py+h);g.stroke()}}else if(mo)await stick('@'+MOOD[mo.m][0],px,py,104);
  if(mo&&(cs||p))await stick('@'+MOOD[mo.m][0],x+2,yy+104,50)}
 return new Promise((r,j)=>c.toBlob(b=>b?r(b):j(),'image/png'))}
async function exportPage(d){if(sending)return;sending=true;toast('이미지를 만드는 중이에요…');try{const b=await(d?drawPage(d):drawMonth()),name='tori-'+(d?d.date:monthName())+'.png';if(NB()){if(await sendNative(b))NB().imageSave(name);else toast('이미지를 저장하지 못했어요. 다시 해 주세요')}else if(await sendWeb(b,name))toast('이미지를 저장했어요')}catch(e){toast('이미지를 만들지 못했어요. 다시 해 주세요')}sending=false}
window.onFileSaved=(kind,r)=>{if(kind!=='image'&&r>0&&bakFull&&window.__bakMark)window.__bakMark();return toast(r>0?(kind==='image'?'갤러리에 이미지를 저장했어요':'백업 파일을 저장했어요'):r===0?'저장을 취소했어요':'저장하지 못했어요. 저장 공간을 확인해 주세요');}

/* ---------- 백업: 비밀번호로 잠근 파일 (AES-GCM, PBKDF2 60만 번) ---------- */
const MAGIC='TORIBAK1',BAK_MAX=200*1048576,te=new TextEncoder(),mb=n=>(n/1048576).toFixed(1)+'MB';let bakFile=null;
const keyOf=async(pw,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},await crypto.subtle.importKey('raw',te.encode(pw.normalize('NFC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
async function seal(pw,data){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),k=await keyOf(pw,salt);return new Blob([te.encode(MAGIC),salt,iv,await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(MAGIC)},k,te.encode(JSON.stringify(data)))],{type:'application/octet-stream'})}
async function unseal(pw,buf){const b=new Uint8Array(buf),k=await keyOf(pw,b.slice(8,24));return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(24,36),additionalData:te.encode(MAGIC)},k,b.subarray(36))))}
// 불러온 값은 정해진 모양만 받아요
const num=(v,a,b)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):null,okId=v=>typeof v==='string'&&/^[a-z0-9]{6,24}$/.test(v),okC=v=>typeof v==='string'&&/^#[0-9a-fA-F]{6}$/.test(v),okSrc=v=>typeof v==='string'&&v.length<8e6&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(v),okD=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&ds(pd(v))===v;
function cleanItem(o){if(!o||typeof o!=='object')return null;
 if(o.t==='dr'){if(!Array.isArray(o.p)||o.p.length<2||o.p.length>40000||!okC(o.c))return null;const p=o.p.map(v=>num(v,-400,1000));if(p.includes(null))return null;if(p.length%2)p.pop();return{t:'dr',p,c:o.c,w:num(o.w,1,60)??4,o:o.o?1:0}}
 const x=num(o.x,0,360),y=num(o.y,0,600),s=num(o.s,.25,6),r=num(o.r,-1e5,1e5);if([x,y,s,r].includes(null))return null;const b={x,y,s,r,...(okId(o.g)?{g:o.g}:{})};
 if(o.t==='st')return typeof o.k==='string'&&stk(o.k)?{t:'st',k:o.k,...b,...(o.fx?{fx:true}:{})}:null;
 if(o.t==='tp')return Number.isInteger(o.k)&&o.k>=0&&o.k<TP.length?{t:'tp',k:o.k,...b}:null;
 if(o.t==='im'){const w=num(o.w,8,400),h=num(o.h,8,400);return okSrc(o.src)&&w&&h?{t:'im',src:o.src,w,h,f:Number.isInteger(+o.f)&&+o.f>=0&&+o.f<4+FR.length?+o.f:0,...(o.cut?{cut:1}:{}),...(o.tp?{tp:1}:{}),...b}:null}
 if(o.t==='tx')return typeof o.v==='string'&&o.v.length<=2000&&Object.hasOwn(FONT,o.f)&&okC(o.c)?{t:'tx',v:o.v,f:o.f,c:o.c,z:num(o.z,8,80)??18,wd:num(o.wd,60,340)??300,st:['label','out','hl'].includes(o.st)?o.st:'',...b}:null;
 return null}
const cleanItems=a=>Array.isArray(a)?a.slice(0,2000).map(cleanItem).filter(Boolean):[];
const cleanDoc=p=>p&&okId(p.id)&&Object.hasOwn(PAPER,p.paper)&&okC(p.bg)?{id:p.id,at:num(p.at,0,9e15)??0,paper:p.paper,bg:p.bg,items:cleanItems(p.items)}:null;
const cleanPage=p=>{const d=cleanDoc(p);return d&&okD(p.date)?{...d,date:p.date,up:num(p.up,0,9e15)??0,v:2}:null};
const cleanMine=m=>m&&okId(m.id)&&okSrc(m.src)&&num(m.w,8,400)&&num(m.h,8,400)?{id:m.id,at:num(m.at,0,9e15)??0,src:m.src,w:num(m.w,8,400),h:num(m.h,8,400),...(m.tp?{tp:1}:{})}:null;
const cleanMood=c=>c&&okD(c.id)&&Number.isInteger(c.m)&&c.m>=0&&c.m<MOOD.length?{id:c.id,m:c.m,up:num(c.up,0,9e15)??0}:null;
const cleanCal=c=>{if(!c||!okD(c.id))return null;const up=num(c.up,0,9e15)??0;return okSrc(c.src)?{id:c.id,up,src:c.src}:typeof c.k==='string'&&stk(c.k)?{id:c.id,up,k:c.k}:null};
let bakY='',bakFull=true;
const yOf=o=>(o.date||o.id).slice(0,4),bakYears=()=>[...new Set([...D.pages,...D.cal,...D.mood].map(yOf))].sort().reverse();
const bakData=()=>{const f=l=>bakY?l.filter(o=>yOf(o)===bakY):l;return{v:1,pages:f(D.pages),mine:D.mine,tpl:D.tpl,cal:f(D.cal),mood:f(D.mood)}};
const srcLen=l=>l.reduce((n,o)=>n+(o.src?.length||0)+(o.items?srcLen(o.items):0),0);
const bakInfo=()=>{const b=bakData(),z=srcLen(b.pages)+srcLen(b.mine)+srcLen(b.tpl)+srcLen(b.cal);return `${bakY?bakY+'년 ':''}일기 ${b.pages.length}장과 기분, 달력 스티커, 내 스티커와 테이프, 틀을 파일 하나로 저장해요.${z>BAK_MAX*.7?` <b>사진이 많아 파일이 약 ${mb(z)}예요. ${mb(BAK_MAX)}까지 저장할 수 있으니 ${bakYears().length>1&&!bakY?'연도별로 나눠 저장해 주세요.':'오래된 사진을 정리해 주세요.'}</b>`:''}`};
const pwSee='<button class="txt" data-a="pwSee">비밀번호 보기</button>';
const pwBox=(id,n)=>`<label class="lb" for="${id}">${n}</label><input id="${id}" class="in" type="password" maxlength="100" autocomplete="off">`;
function bakS(){if(demo)return toast('예시를 닫은 뒤에 백업해 주세요');if(!D.pages.length&&!D.mine.length&&!D.tpl.length&&!D.cal.length&&!D.mood.length)return toast('아직 백업할 일기가 없어요');bakY='';const ys=bakYears();sheet(sh('백업 저장')+(ys.length>1?`<div class="chips">${[['','전체'],...ys.map(y=>[y,y+'년'])].map(([v,n])=>`<button data-a="bakYr" data-v="${v}" aria-pressed="${!v}">${n}</button>`).join('')}</div>`:'')+`<p style="color:var(--sub)"><span id="bi">${bakInfo()}</span> 비밀번호를 잊으면 열 수 없으니 꼭 기억해 주세요.</p>${pwBox('p1','비밀번호 (8자 이상)')}${pwBox('p2','비밀번호 한 번 더')}${pwSee}<p class="hint" id="pe" role="alert"></p><button class="big full" data-a="bakGo">저장</button>`)}
const pErr=m=>{const e=$('#pe');if(e)e.textContent=m};
async function bakGo(){const p=$('#p1').value;if(p.length<8)return pErr('비밀번호는 8자 이상으로 정해 주세요');if(p!==$('#p2').value)return pErr('두 비밀번호가 달라요');if(sending)return;sending=true;pErr('잠그는 중이에요…');try{bakFull=!bakY||bakY===today().slice(0,4);const y=bakY,b=await seal(p,bakData());if(b.size>BAK_MAX){pErr(`백업 파일이 너무 커요 (${mb(b.size)}). ${mb(BAK_MAX)}까지 저장할 수 있어요`)}else{close();const n='tori-'+(y||today())+'.tori';if(NB()){if(await sendNative(b))NB().backupSave(n);else toast('백업을 저장하지 못했어요. 저장 공간을 확인해 주세요')}else if(await sendWeb(b,n)){if(bakFull)window.__bakMark?.();toast('백업 파일을 저장했어요')}}}catch(e){pErr('백업을 만들지 못했어요. 다시 해 주세요')}sending=false}
$('#bak').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>BAK_MAX)return toast(`백업 파일이 너무 커요 (${mb(f.size)}). ${mb(BAK_MAX)}까지 불러올 수 있어요`);let b;try{b=await f.arrayBuffer()}catch(_){return toast('파일을 읽지 못했어요. 다시 골라 주세요')}if(b.byteLength<60||new TextDecoder().decode(b.slice(0,8))!==MAGIC)return toast('토리 백업 파일이 아니에요');bakFile=b;sheet(sh('백업 불러오기')+`<p style="color:var(--sub)">지금 일기는 그대로 두고 백업 속 일기를 더해요. 같은 일기는 나중에 고친 것을 남겨요.</p>${pwBox('p1','비밀번호')}${pwSee}<p class="hint" id="pe" role="alert"></p><button class="big full" data-a="resGo">불러오기</button>`)};
async function resGo(){if(sending||!bakFile)return;sending=true;pErr('여는 중이에요…');let j;try{j=await unseal($('#p1').value,bakFile)}catch(e){sending=false;return pErr('비밀번호가 다르거나 파일이 망가졌어요')}
 const took={pages:0,mine:0,tpl:0,cal:0,mood:0};const wait=[];let bad=0;for(const[k,fn]of[['pages',cleanPage],['mine',cleanMine],['tpl',cleanDoc],['cal',cleanCal],['mood',cleanMood]])for(const o of Array.isArray(j?.[k])?j[k].slice(0,20000):[]){const n=fn(o);if(!n){bad++;continue}const i=D[k].findIndex(x=>x.id===n.id);if(i>=0){if(!['pages','cal','mood'].includes(k)||(D[k][i].up||0)>=(n.up||0))continue;D[k][i]=n}else D[k].push(n);wait.push(put(k,n));took[k]++}
 const saved=(await Promise.all(wait)).every(Boolean);
 for(const k of['mine','tpl'])D[k].sort((a,b)=>b.at-a.at);bakFile=null;sending=false;close();render();if(!saved)return toast('불러온 일기를 저장하지 못했어요. 저장 공간을 비우고 앱을 다시 연 뒤 불러와 주세요');const t=took.pages+took.mine+took.tpl+took.cal+took.mood;toast(t?`일기 ${took.pages}장${took.cal?`, 달력 스티커 ${took.cal}개`:''}${took.mood?`, 기분 ${took.mood}일`:''}를 불러왔어요`.replace(/(장|일)를/,'$1을')+(bad?` (열 수 없는 항목 ${bad}개는 뺐어요)`:''):bad?'불러올 수 있는 일기가 없어요':'이미 모두 있는 일기예요')}
APP_INFO.backup={busy:()=>!!V.cur||!LK.hidden||!$('#toast').hidden||demo||!!stamp||!$('#dim').hidden,hasData:()=>!demo&&['pages','mood','cal','mine','tpl'].some(k=>D[k].length),save:bakS,open(){if(demo)return toast('예시를 닫은 뒤에 불러와 주세요');$('#bak').click()}};

/* ---------- 동작 ---------- */
let from=null; // 달력에서 보던 달과 자리
function openPage(id,edit){if(!V.cur)from=[month,$('#view').scrollTop];ty=null;V={cur:id,edit:!!edit};const d=pd(doc().date);month=new Date(d.getFullYear(),d.getMonth(),1);sel=-1;mode='';un=[];re=[];render()}
function newPage(date){const last=sorted().at(-1),p={id:uid(),date,at:Date.now(),paper:last?.v?last.paper:'plain',bg:last?.v?last.bg:'#FFFFFF',v:2,items:[]};D.pages.push(p);openPage(p.id,1);tyStart()}
function leave(){if(ty)tyEnd();const d=doc();if(d&&!d.items.length&&!un.length){D.pages=D.pages.filter(p=>p!==d);rm('pages',d.id)}V={cur:null,edit:false};if(from)month=from[0];render();if(from)$('#view').scrollTop=from[1];from=null;if(fromF){fromF=false;findS()}}
/* ---------- 검색: 일기에 쓴 글에서만, 폰 안에서 찾아요 ---------- */
let fq='',fm=-1,fn=30,fromF=false;
const norm=s=>s.normalize('NFC').toLowerCase(),txt=p=>p.items.filter(i=>i.t==='tx').map(i=>i.v).join(' ').normalize('NFC').replace(/\s+/g,' ').trim(),words=()=>norm(fq).replace(/(\d+[년월일])(?=\d)/g,'$1 ').split(/\s+/).filter(Boolean);
function hit(v,W){const l=norm(v);if(l.length!==v.length)return esc(v.slice(0,70));let a=Math.max(0,Math.min(...W.map(w=>l.indexOf(w)))-14);if(a<8)a=0;const e=Math.min(v.length,a+70),m=[];for(const w of W)for(let i=l.indexOf(w);i>=0&&i<e;i=l.indexOf(w,i+w.length))for(let j=i;j<i+w.length;j++)m[j]=1;
 let h=a?'…':'',on=0;for(let i=a;i<e;i++){if(!!m[i]!==!!on){on=!on;h+=on?'<mark>':'</mark>'}h+=esc(v[i])}return h+(on?'</mark>':'')+(e<v.length?'…':'')}
function findL(){const W=words(),o=$('#fr');if(!W.length&&fm<0){o.innerHTML='<p class="fh">쓴 글, 날짜(12월 20일), 기분으로 찾아요. 펜으로 그린 글씨는 찾을 수 없어요.</p>';return}
 const l=[];for(const p of sorted().reverse()){const v=txt(p),n=norm(v),o=moodOf(p.date),[a,b,c]=p.date.split('-').map(Number),day=[a+'년',a+'',b+'월',c+'일','일월화수목금토'[pd(p.date).getDay()]+'요일'],mn=o?MOOD[o.m][1]:'';if((fm<0||o?.m===fm)&&W.every(w=>n.includes(w)||day.includes(w)||w.length>1&&mn.startsWith(w)))l.push([p,v,mn])}
 o.innerHTML=l.length?`<p class="fh" role="status">일기 ${l.length}장을 찾았어요</p>`+l.slice(0,fn).map(([p,v,mn])=>`<button class="fi" data-a="findGo" data-v="${p.id}"><i>${face1(p)}</i><span><b>${fd(p.date)}${mn?' · '+mn:''}</b><small>${v?W.length?hit(v,W):esc(v.slice(0,70)):'글 없이 꾸민 일기예요'}</small></span></button>`).join('')+(l.length>fn?'<button class="txt full" data-a="findMore">더 보기</button>':''):`<p class="fh" role="status">찾는 일기가 없어요. 짧은 단어로 다시 찾아 주세요.</p>`}
function findS(){sheet(sh('일기 검색')+`<div class="fb"><input id="fq" class="in" type="search" enterkeyhint="search" autocomplete="off" maxlength="50" aria-label="찾을 글이나 날짜" placeholder="예: 산책, 12월 20일" value="${esc(fq)}"></div><div class="mg">${moodBtns('findM',fm)}</div><div id="fr"></div>`,'find');findL()}
$('#sheet').addEventListener('input',e=>{if(e.target.id==='fq'){fq=e.target.value;fn=30;findL()}});
$('#sheet').addEventListener('keydown',e=>{if(e.target.id==='fq'&&e.key==='Enter'&&!e.isComposing)e.target.blur()});
// 글 창을 닫아도 쓰던 글은 일기에 넣어 둬요
function quit(){const t=$('#tv'),c=V.cur;if(t&&t.value.trim()&&t.value.replace(/\s+$/,'')!==tv0){if(!A.txOk())toast('쓰던 글을 넣었어요',()=>{if(V.cur===c&&V.edit&&!ty)A.undo()});return}close()}
function trashS(){sheet(sh('지운 일기')+`<p style="color:var(--sub);margin-bottom:12px">누르면 되살아나요. ${KEEP}일이 지나면 완전히 지워져요.</p><div class="pages">${D.trash.map(t=>`<button class="th" data-a="trashBack" data-v="${t.id}" aria-label="${fd(t.date)} 일기 되살리기">${svg(t)}<small>${fd(t.date).replace(/ .$/,'')}<br>${Math.max(1,Math.ceil(KEEP-(Date.now()-t.gone)/864e5))}일 남음</small></button>`).join('')}</div><button class="txt full" style="color:var(--hot)" data-a="trashAsk">모두 비우기</button>`)}
/* 연·월 고르기와 1년 기분 */
let yy=0;
function ymS(){const n=Array(12).fill(0),seen=new Set();for(const p of D.pages)if(+p.date.slice(0,4)===yy&&!seen.has(p.date)){seen.add(p.date);n[+p.date.slice(5,7)-1]++}
 const on=yy===month.getFullYear()?month.getMonth():-1;sheet(yHead('ymY')+`<div class="ym">${n.map((c,i)=>`<button data-a="ymGo" data-v="${i}" aria-pressed="${i===on}">${i+1}월${c?`<small>${c}일</small>`:''}</button>`).join('')}</div><button class="txt full" data-a="yearS">${yy}년 기분 보기</button>`)}
const yHead=a=>`<div class="sh"><div class="yh"><button class="ib" data-a="${a}" data-v="-1" aria-label="지난해">${ic('back')}</button><h2 aria-live="polite">${yy}년</h2><button class="ib" data-a="${a}" data-v="1" aria-label="다음 해">${ic('next')}</button></div><button class="ib" data-a="close" aria-label="닫기">${ic('x')}</button></div>`;
const MC=['#F2B632','#7DBE7F','#B4A99A','#6C9FDB','#E0685A'];
function yearS(){const m=new Map(D.mood.filter(x=>x.id.startsWith(yy+'-')).map(x=>[x.id.slice(5),x.m])),c=MOOD.map((_,i)=>[...m.values()].filter(x=>x===i).length);
 sheet(yHead('yearY')+`<div class="yl">${MOOD.map(([,n],i)=>`<span><i style="background:${MC[i]}"></i>${faceM(i)}${n}<b>${c[i]}일</b></span>`).join('')}</div><div class="yg">${Array.from({length:12},(_,k)=>{const last=new Date(yy,k+1,0).getDate();let s='',a=0;for(let d=1;d<=31;d++){const v=m.get(p2(k+1)+'-'+p2(d));if(v!==undefined)a++;s+=`<i${d>last?' class="no"':v===undefined?'':` style="background:${MC[v]}"`}></i>`}return `<button data-a="ymGo" data-v="${k}" aria-label="${k+1}월, 기분 ${a}일">${k+1}월<span>${s}</span></button>`}).join('')}</div>${m.size?'':'<p class="hint">이 해에 남긴 기분이 없어요.</p>'}`)}
const A={
 trashS,trashBack(v){revive(v);render();if(D.trash.length)trashS();else close();toast('일기를 되살렸어요')},
 trashAsk(){sheet(sh(`지운 일기 ${D.trash.length}장을 비울까요?`)+`<p style="color:var(--sub)">비우면 되살릴 수 없어요.</p><div class="two2"><button class="big red" data-a="trashNo">비우기</button><button class="big yes" data-a="trashS">돌아가기</button></div>`)},
 trashNo(){const l=D.trash;D.trash=[];tx('trash',q=>{for(const t of l)q.delete(t.id)});close();render();toast('지운 일기를 비웠어요')},
 ymS(){yy=month.getFullYear();ymS()},ymY(v){yy=Math.min(2100,Math.max(1900,yy+ +v));ymS()},yearS(v){if(v==='m')yy=month.getFullYear();yearS()},yearY(v){yy=Math.min(2100,Math.max(1900,yy+ +v));yearS()},ymGo(v){month=new Date(yy,+v,1);close();render();$('#view').scrollTop=0},
 pgMood(){const v=doc().date;if(v>today())return toast('아직 오지 않은 날이에요');const o=moodOf(v);sheet(sh(fd(v)+' 기분')+`<div class="mg">${moodBtns('pgMoodSet',o?o.m:-1)}</div>${o?'<p class="hint">지금 기분을 한 번 더 누르면 지워져요</p>':''}`)},
 pgMoodSet(v){const d=doc().date,o=moodOf(d),on=setMood(d,+v);close();render();widgetSync();toast(on?'기분을 남겼어요':'기분을 지웠어요',()=>{setMood(d,o?o.m:null);render();widgetSync()})},
 findM(v){fm=fm===+v?-1:+v;fn=30;document.querySelectorAll('[data-a=findM]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===fm));findL()},
 monImg(){exportPage(null)},
 bakYr(v){bakY=v;document.querySelectorAll('[data-a=bakYr]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.v===v)});$('#bi').innerHTML=bakInfo()},
 pwSee(){const l=['#p1','#p2'].map($).filter(Boolean),on=l[0].type==='password';for(const e of l)e.type=on?'text':'password';$('[data-a=pwSee]').textContent=on?'비밀번호 가리기':'비밀번호 보기'},
 find(){fq='';fm=-1;fn=30;findS();$('#fq').focus({preventScroll:true})},findMore(){fn+=30;findL()},findGo(v){close();fromF=true;openPage(v)},
 bakGo,resGo,close:quit,reopen(){location.reload()},back:leave,write(){stamp=null;A.day(today())},page(v){openPage(v)},
 go(v){v&&openPage(v)},edit(){openPage(V.cur,1)},
 done(){const d=doc();if(!d.items.length&&!un.length)return leave();openPage(V.cur)},
 pageMenu(){menu(fd(doc().date),[['more1','plus','이 날짜에 한 장 더'],['chDate','cal','날짜 바꾸기'],['tplSave','paper','틀로 저장'],['saveImg','img','이미지로 저장'],['delPage','del','일기 지우기']])},
 saveImg(){const d=doc();close();exportPage(d)},
 more1(){const d=doc();close();newPage(d.date)},chDate(){dateS('날짜 바꾸기','dateOk',doc().date)},dateOk(){const v=$('#dd').value;if(!v)return;if(!okD(v)||v<'1900'||v>'2101')return toast('날짜를 다시 확인해 주세요');doc().date=v;from=null;month=new Date(pd(v).getFullYear(),pd(v).getMonth(),1);save();close();render()},
 delPage(){const d=doc();close();drop(d);leave();toast('일기를 지웠어요. 30일 안에 되살릴 수 있어요',()=>{revive(d.id);render()})},
 mon(v){month=new Date(month.getFullYear(),month.getMonth()+ +v,1);render()},monNow(){month=new Date();render()},
 tyOk:tyEnd,tyNl(){const e=$('#ty'),a=e.selectionStart;e.setRangeText('\n',a,e.selectionEnd,'end');e.focus();tyInput();e.scrollTop=e.scrollHeight},
 calPick(){pick=true;mineDel=false;sc=recent().length?'최근':'장식';stickers()},calDel(){stamp=stamp.del?null:{del:1};stamp?stampBar():A.calPick()},calEnd(){stamp=null;render()},
 day(v){if(stamp)return doStamp(v);const a=D.pages.filter(p=>p.date===v);if(!a.length)return newPage(v);if(a.length===1)return openPage(a[0].id);sheet(sh(fd(v))+`<div class="pages">${a.map(x=>`<button class="th" data-a="dayPage" data-v="${x.id}">${svg(x)}</button>`).join('')}</div>`)},
 dayPage(v){close();openPage(v)},
 undo(){if(!un.length)return;re.push(snap());Object.assign(doc(),un.pop());sel=-1;upd()},redo(){if(!re.length)return;un.push(snap());Object.assign(doc(),re.pop());sel=-1;upd()},
 stk(){pick=false;stkN=0;sc=recent().length?'최근':'장식';stickers()},stkCat(v){sc=v;stickers()},stkAdd(v){if(!isTape(v)&&!demo)pref('recent',JSON.stringify([v,...recent().filter(k=>k!==v)].slice(0,16)));if(pick){stamp={k:v};close();return stampBar()}if(v[1]==='t'&&!pref('tip2')){pref('tip2','1');setTimeout(()=>toast('아래 글 쓰기를 누르면 안에 글을 써요'),0)}const[sx,sy]=SPOT[stkN++%SPOT.length];add({t:'st',k:v,x:sx,y:sy,...(v[1]==='v'?{s:3.4,x:180,y:110,r:0}:isTape(v)?{s:v[1]==='w'?2.1:1.7,y:100,r:-3}:/^@d1[5-9]|^@g1[89]|^@t|^메모/.test(v)?{s:2.2}:{s:1.35})},!!$('#sheet .tabs'))},
 glAdd(v){add({...GL[+v]})},frAdd(v){newF=4+ +v;$('#file').click()},photo(){newF=1;$('#file').click()},
 bubTx(){const it=doc().items[sel];if(!isBub(it))return;const[a,b,c,d,e]=TB[+it.k.slice(2)],q=AR[it.k.slice(1)],W=90*it.s*Math.min(1,q),H=90*it.s*Math.min(1,1/q),x=(a-.5)*W,y=(b-.5)*H,t=it.r*Math.PI/180;bub={x:it.x+x*Math.cos(t)-y*Math.sin(t),y:it.y+x*Math.sin(t)+y*Math.cos(t),r:it.r+e,w:c*W,h:d*H,it};txi=-1;tx0={...tx0,v:'',z:18,wd:300,st:''};tv0='';textS()},
 text(){bub=null;txi=-1;tv0='';tx0={...tx0,v:'',z:18,wd:300};textS()},txEdit(){bub=null;const it=doc().items[sel];txi=sel;tx0={v:it.v,f:it.f,c:it.c,st:it.st||'',wd:it.wd||300,z:it.z||24};tv0=it.v;textS()},
 txF(v){tx0.v=$('#tv').value;tx0.f=v;textS()},txS(v){tx0.v=$('#tv').value;tx0.st=v;if(txi<0)tx0.z=v==='label'||v==='out'?28:18;textS()},txW(v){tx0.v=$('#tv').value;tx0.wd=+v;textS()},txC(v){tx0.v=$('#tv').value;tx0.c=v;textS()},
 txOk(){const v=$('#tv').value.replace(/\s+$/,'');if(!v.trim())return toast('글을 써 주세요');tx0.v=v;if(txi>=0){sel=txi;close();xf(it=>Object.assign(it,tx0));if(flow(sel)){upd();return true}}else if(bub){const k=Math.min(1,bub.w/70),n={...tx0,wd:Math.min(340,bub.w/k),z:26};while(n.z>9&&(lines(n).l.length*n.z*1.5>bub.h/k||n.v.split(/\s/).some(w=>lines({...n,v:w}).l.length>1)))n.z--;const s=k*Math.min(1,bub.h/k/(lines(n).l.length*n.z*1.5));add({t:'tx',...n,x:Math.max(0,Math.min(360,bub.x)),y:Math.max(0,Math.min(600,bub.y)),r:bub.r,s:lim(n,s),g:(bub.it.g??=uid())});bub=null}else{const m=lines(tx0);add({t:'tx',...tx0,x:180,y:Math.min(600,Math.max(230,62+m.l.length*m.h/2))});if(flow(sel)){upd();return true}}},
 draw(){sel=-1;mode='draw';overlay();tools()},drawEnd(){mode='';tools()},penC(v){pen.c=v;if(pen.k==='erase')pen.k='pen';tools()},penK(v){pen.k=v;tools()},penW(){pen.w={2:4,4:8,8:2}[pen.w];tools()},
 tape(){tpDel=false;tapeS()},tpAdd(v){add({t:'tp',k:+v,y:90,r:-4})},tpNext(){xf(it=>it.k=it.k<8||it.k===TP.length-1?8:it.k+1)},
 paper(){tplDel=false;paperS()},pp(v){mark();doc().paper=v;upd();paperS()},bg(v){mark();doc().bg=v;upd();paperS()},
 small(){xf(it=>it.s=lim(it,it.s/1.15))},large(){xf(it=>it.s=lim(it,it.s*1.15))},rot(){xf(it=>it.r=(it.r+15)%360)},flip(){xf(it=>it.fx=!it.fx)},shape(){const it=doc().items[sel];sheet(sh('사진 모양')+`<div class="menu">${it.cut?'':[[1,'폴라로이드'],[0,'네모'],[2,'둥근 네모'],[3,'동그라미']].map(([v,n])=>`<button data-a="shapeOk" data-v="${v}">${ic((+it.f||0)===v?'ok':'img')}${n}</button>`).join('')+`<b class="lb">프레임</b><div class="stk fr">${CAT['사진 프레임'].map((k,i)=>`<button data-a="shapeOk" data-v="${i+4}" aria-label="사진 프레임 ${i+1}" aria-pressed="${it.f===i+4}">${face(k)}</button>`).join('')}</div>`}<button data-a="cutS">${ic('stk')}배경 지우고 스티커로</button></div>`,'',1)},shapeOk(v){close();xf(it=>it.f=+v)},cutS,cutK(v){Q.k=v;cutDo()},cutL(v){Q.lv=+v;cutDo()},cutB(){Q.b=!Q.b;cutDo()},cutOk,
 tapeNew(){$('#tfile').click()},tpZ(v){T.z=+v;tapeDraw()},tapeOk,flat(){xf(it=>it.r=0)},tpMine(v){const m=D.mine.find(x=>x.id===v);if(!m)return;if(tpDel){D.mine=D.mine.filter(x=>x!==m);rm('mine',v);tapeS();return toast('테이프를 지웠어요',()=>{D.mine.unshift(m);put('mine',m);if($('.tps'))tapeS()})}putTape(m)},tpEd(){tpDel=!tpDel;tapeS()},
 moodSet(v){moodKeep(+v)},moodNo(){if(demo)demoX=true;else pref('moodx',today());render()},moodPick(){stamp={m:1};render();$('#view').scrollTop=0},moodSel(v){stamp={m:+v};stampBar()},
 mineAdd(v){const m=D.mine.find(x=>x.id===v);if(!m)return;if(mineDel){D.mine=D.mine.filter(x=>x!==m);rm('mine',v);stickers();return toast('스티커를 지웠어요',()=>{D.mine.unshift(m);put('mine',m);if($('#sheet .tabs'))stickers()})}if(pick){stamp={src:m.src};close();return stampBar()}add({t:'im',src:m.src,w:m.w,h:m.h,f:0,cut:1})},mineEd(){mineDel=!mineDel;stickers()},
 tplSave(){const d=doc();if(!d.items.length)return toast('먼저 꾸민 다음 틀로 저장해 주세요');const t={id:uid(),at:Date.now(),paper:d.paper,bg:d.bg,items:d.items.map(o=>({...o}))};D.tpl.unshift(t);put('tpl',t);if(V.edit)paperS();else close();toast('내 틀에 저장했어요')},
 tplUse(v){const t=D.tpl.find(x=>x.id===v);if(!t)return;if(tplDel){D.tpl=D.tpl.filter(x=>x!==t);rm('tpl',v);if(!D.tpl.length)tplDel=false;paperS();return toast('틀을 지웠어요',()=>{D.tpl.unshift(t);put('tpl',t);if(!$('#dim').hidden)paperS()})}mark();const d=doc();d.paper=t.paper;d.bg=t.bg;const gm={};d.items.push(...t.items.map(o=>o.g?{...o,g:gm[o.g]??=uid()}:{...o}));sel=-1;close();upd();toast('틀을 넣었어요. 글과 사진을 바꿔 보세요')},tplEd(){tplDel=!tplDel;paperS()},
 lower(){const a=doc().items;if(sel<1)return toast('맨 뒤에 있어요');mark();[a[sel-1],a[sel]]=[a[sel],a[sel-1]];sel--;upd()},raise(){const a=doc().items;if(sel>=a.length-1)return toast('맨 앞에 있어요');mark();[a[sel+1],a[sel]]=[a[sel],a[sel+1]];sel++;upd()},
 dup(){const it=doc().items[sel],l=mates(it),g=l.length?uid():0,x=Math.min(350,it.x+18),y=Math.min(510,it.y+18),{g:_,...o}=it;add({...o,...(g?{g}:{}),x,y});if(g){for(const[t]of l)doc().items.push({...t,g,x:Math.max(0,Math.min(360,t.x+x-it.x)),y:Math.max(0,Math.min(600,t.y+y-it.y))});upd()}},delIt(){mark();const d=doc(),it=d.items[sel],l=mates(it).map(x=>x[0]);d.items=d.items.filter(x=>x!==it&&!l.includes(x));sel=-1;upd()},
 demoOn(){tu=demoX=false;stamp=null;from=null;keep=D;demo=true;D=sample();V={cur:null,edit:false};month=new Date();render();$('#view').scrollTop=0},demoOff(){tu=false;stamp=null;from=null;fromF=false;D=keep;demo=false;V={cur:null,edit:false};close();render()}};
const SPOT=[[180,150],[62,150],[298,150],[120,225],[240,225]];let stkN=0; // 이어 붙일 때 서로 안 겹치고 창 위로 보이는 자리
let keep,demoX=false,newF=1,bub=null;
document.addEventListener('click',e=>{if(e.target.id==='dim')return quit();const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a]?.(b.dataset.v)});
window.onBackKey=()=>{if(!LK.hidden){if(lk?.cancel){lk.cancel();return true}return false}if(window.AppInfo&&AppInfo.isOpen()){AppInfo.close();return true}if(!$('#dim').hidden){quit();return true}if(ty){tyEnd();return true}if(V.cur){if(mode==='draw'){A.drawEnd();return true}A[V.edit?'done':'back']();return true}if(stamp){A.calEnd();return true}if(demo){A.demoOff();return true}return false};
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(window.AppInfo&&AppInfo.isOpen())AppInfo.close();else if(!$('#dim').hidden)quit();else if(ty)tyEnd();else if(V.cur)A[V.edit?'done':'back']();else if(stamp)A.calEnd()});
$('#tfile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)tapeOpen(f)};
$('#file').onchange=async e=>{const all10=e.target.files.length>10,l=[...e.target.files].slice(0,10);e.target.value='';let bad=0;const now=V.cur,nf=newF;newF=1;
 for(const f of l){const u=URL.createObjectURL(f),im=new Image();im.src=u;try{await im.decode();if(V.cur!==now||!V.edit)break;const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);const z=190/Math.max(c.width,c.height);add({t:'im',src:c.toDataURL('image/jpeg',.82),w:Math.round(c.width*z),h:Math.round(c.height*z),f:nf})}catch(_){bad++}URL.revokeObjectURL(u)}
 if(bad)toast('열 수 없는 사진이 있어요. 다른 사진을 골라 주세요');else if(all10)toast('사진은 한 번에 10장까지 넣어요. 나머지는 다시 골라 주세요')};

/* ---------- 앱 잠금: 화면만 가려요. 비밀번호는 바꿔 적은 값(해시)만 이 폰에 둬요 ---------- */
const LK=$('#lock'),lkGet=()=>{try{const l=JSON.parse(pref('lock')||'null');return l&&typeof l.s==='string'&&typeof l.h==='string'?l:null}catch(e){return null}},lkDel=(...k)=>{try{for(const n of k)localStorage.removeItem('tori_'+n)}catch(e){/* 저장소가 막혀 있으면 그대로 둬요 */}};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function lkHash(pin,s){const k=await crypto.subtle.importKey('raw',te.encode(pin),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode(s),iterations:200000},k,256))}
let lk=null; // {title, done(pin), cancel, pin, busy}
const lkOff=()=>{lk=null;LK.hidden=true;LK.innerHTML='';$('#app').inert=$('#dim').inert=false};
function lkPad(o){lk={pin:'',...o};$('#app').inert=$('#dim').inert=true;LK.hidden=false;
 LK.innerHTML=`<div class="lt">${o.cancel?`<button class="ib" data-l="x" aria-label="닫기">${ic('x')}</button>`:''}</div>${face('@b00')}<h2>${o.title}</h2><p id="lm" role="status">${o.msg||''}</p><div class="ld" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="lp">${[1,2,3,4,5,6,7,8,9,'',0,'d'].map(n=>n===''?'<span></span>':n==='d'?`<button data-l="d" aria-label="하나 지우기">${ic('undo')}</button>`:`<button data-l="${n}">${n}</button>`).join('')}</div>${o.cancel?'':'<button class="txt" data-l="f">비밀번호를 잊었어요</button>'}`}
const lkMsg=m=>{if($('#lm'))$('#lm').textContent=m},lkDots=()=>LK.querySelectorAll('.ld i').forEach((e,i)=>e.classList.toggle('on',i<(lk?.pin.length||0)));
async function lkKey(n){if(!lk||lk.busy)return;if(n==='x')return lk.cancel();if(n==='f')return lkForgot();if(n==='d')lk.pin=lk.pin.slice(0,-1);else if(lk.pin.length<4)lk.pin+=n;lkDots();if(lk.pin.length<4)return;
 const me=lk;me.busy=true;const e=await me.done(me.pin).catch(()=>'다시 눌러 주세요');if(lk!==me)return;me.busy=false;me.pin='';lkDots();if(e)lkMsg(e)}
function lkAsk(){window.AppInfo?.isOpen()&&AppInfo.close();lkPad({title:'토리가 잠겨 있어요',msg:'비밀번호 4자리를 눌러 주세요',async done(p){const w=(pref('lockw')||'0,0').split(',').map(Number),left=Math.ceil((w[1]-Date.now())/1000);if(left>0&&left<=30)return `${left}초 뒤에 다시 눌러 주세요`;
  const l=lkGet();if(!l||await lkHash(p,l.s)===l.h){const f=pref('lockf');lkDel('lockw','lockf');lkOff();render();if(f)toast('잠금을 풀려던 기록이 있어서 취소했어요');return''}
  const c=w[0]+1;pref('lockw',c+','+(c>=5?Date.now()+30000:0));return c>=5?'여러 번 달라서 30초 뒤에 다시 할 수 있어요':'비밀번호가 달라요'}})}
// 잊었을 때: 하루를 기다리면 끌 수 있어요 (일기를 지우지 않게)
function lkForgot(){let t=+pref('lockf')||0;const now=Date.now();if(!t||t>now){t=now;pref('lockf',String(t))}const e=new Date(t+864e5);if(now>=+e){lkDel('lock','lockw','lockf');lkOff();render();return toast('앱 잠금을 껐어요. 정보 창에서 다시 켤 수 있어요')}
 lkMsg(`${e.getMonth()+1}월 ${e.getDate()}일 ${p2(e.getHours())}:${p2(e.getMinutes())}부터 여기를 다시 누르면 잠금이 꺼져요. 일기는 그대로 있어요`)}
function lkSet(){const stop=()=>{lkOff()};lkPad({title:'새 비밀번호 4자리',msg:'잊으면 하루를 기다려야 열 수 있어요',cancel:stop,async done(a){lkPad({title:'한 번 더 눌러 주세요',cancel:stop,async done(b){if(a!==b){lkSet();lkMsg('두 번호가 달라요. 처음부터 다시 정해 주세요');return''}const s=hex(crypto.getRandomValues(new Uint8Array(16))),h=await lkHash(a,s);pref('lock',JSON.stringify({s,h}));lkOff();toast(lkGet()?'앱을 잠갔어요. 다음에 열 때 물어봐요':'잠그지 못했어요. 이 폰의 저장 공간을 확인해 주세요');return''}});return''}})}
function lkEnd(){lkPad({title:'지금 비밀번호',msg:'맞으면 잠금을 꺼요',cancel:lkOff,async done(p){const l=lkGet();if(l&&await lkHash(p,l.s)!==l.h)return'비밀번호가 달라요';lkDel('lock','lockw','lockf');lkOff();toast('앱 잠금을 껐어요');return''}})}
LK.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)lkKey(b.dataset.l)});
addEventListener('keydown',e=>{if(LK.hidden)return;e.stopImmediatePropagation();if(/^\d$/.test(e.key))lkKey(e.key);else if(e.key==='Backspace')lkKey('d');else if(e.key==='Escape'&&lk?.cancel)lk.cancel()},true);
let away=0;document.addEventListener('visibilitychange',()=>{if(!lkGet())return;if(document.hidden){away=Date.now();if(!lk){LK.hidden=false;LK.innerHTML=''}}else if(!lk){if(Date.now()-away>=60000)lkAsk();else lkOff()}});
if(lkGet())lkAsk();
APP_INFO.extra=done=>{const on=!!lkGet(),p=document.createElement('p'),b=document.createElement('button'),t=document.createElement('div'),r=document.createElement('div');t.className='sec ai-t';t.textContent='앱 잠금';p.textContent=on?'켜져 있어요. 앱을 열 때 비밀번호를 물어봐요.':'앱을 열 때 비밀번호 4자리를 물어봐요. 화면을 가리는 기능이라 위젯의 기분은 그대로 보여요.';p.style.margin='0 0 10px';b.type='button';b.className='btn';b.textContent=on?'끄기':'켜기';b.onclick=()=>{done();on?lkEnd():lkSet()};r.className='two';r.append(b);return[t,p,r]};

/* ---------- 예시 (따로 둘러보기, 저장 안 됨) ---------- */
function sample(){const st=(k,x,y,s=1,r=0)=>({t:'st',k,x,y,s,r}),tx=(v,x,y,s=1,c='#3B2E26',f='gaegu')=>({t:'tx',v,f,c,x,y,s,r:0}),tp=(k,x,y,r=0,s=1)=>({t:'tp',k,x,y,s,r});
 const n=new Date(),day=o=>o<0?ds(new Date(n.getFullYear()-1,n.getMonth(),n.getDate())):ds(new Date(n.getFullYear(),n.getMonth(),n.getDate()-o));
 const big=(v,x,y,c,st,z=30,f='gaegu')=>({t:'tx',v,f,c,x,y,s:1,r:0,z,wd:300,st}),bd=(v,x,y,wd,c='#26262B')=>({t:'tx',v,f:'melody',c,x,y,s:1,r:0,z:17,wd,st:''});
 const pg=(b,o,paper,bg,items)=>({id:uid(),date:day(o),at:o,v:2,paper,bg,items:items.map(i=>({...i,y:i.y+(b?28:14)}))});
 return{mine:[],tpl:[],trash:[],mood:[1,0,1,2,1,1,3,0,1,0,2,1,4,1,0,1,1,2].map((m,i)=>({id:day(i+1),m,up:1})),cal:[{id:day(-1).replace(/^\d+/,y=>+y+1).slice(0,8)+'25',k:'@a09',up:1},{id:day(-1).replace(/^\d+/,y=>+y+1).slice(0,8)+'28',k:'@a18',up:1}],
 pages:[pg('a',0,'plain','#FFFFFF',[st('@d05',44,60,.5,-12),big('비 오는 날',116,76,'#8DBE9B','label'),big('의 기록',236,78,'#26262B','out',28),st('@d00',318,56,.36),st('@d03',352,104,.42),st('@d01',22,116,.32),
 bd('“느리게 가도 괜찮아, 방향만 맞으면.”',180,128,300,'#E8662B'),
 bd('아침부터 비가 와서 하루 종일 집에 있었다. 미뤄 둔 책을 드디어 다 읽었는데, 마지막 장을 덮고 나니 괜히 마음이 몽글몽글했다.',176,186,300),st('@a08',66,284,1.15,-6),st('@d01',126,236,.3),
 bd('코코아를 두 잔이나 마셨다. 창밖으로 우산 쓴 사람들을 구경하는 것도 꽤 재미있었다. 이런 날도 가끔은 필요한 것 같다.',236,290,210),
 {t:'tp',k:8,x:180,y:362,s:1.9,r:0},big('내일은 꼭 산책하기!',130,400,'#26262B','hl',22,'gaegu'),bd('날이 개면 강가까지 걸어가 보기.',128,434,200),st('@n07',292,430,1.05,4),st('@d04',318,372,.4),st('@d05',36,488,.34)]),
 pg('a',2,'line','#FFF8E3',[st('@b07',250,350,1.7),tx('늦잠 잔 날.\n알람을 세 번이나 껐다',160,125),st('@d07',80,330,.9)]),pg('a',5,'grid','#E3F1FA',[st('@f04',180,240,2),tx('골목에서 만난 고양이',180,390),st('@d11',180,85,1.7,2)]),
 pg('b',1,'draw','#FFFFFF',[st('@p02',110,180,1.5,-8),st('@p01',240,170,1.4,6),tx('크루아상이 순식간에 사라짐',180,350,.95)]),pg('b',6,'dot','#FDE9E7',[st('@p03',180,220,2),st('@a09',90,390,1),tx('딸기 케이크는 옳다',210,340)]),
 pg('c',3,'plain','#E9F3E2',[st('@d02',280,110,1.2),st('@p11',70,400,.9),st('@p10',160,420,1.1),st('@d06',250,350,.9,14),st('@b01',150,250,1.7),tx('공원 소풍',110,110,1.4,'#4E9E54')]),
 ...[[4,'@f10','갓 구운 빵 냄새','#FFF8E3'],[-1,'@d06','겨울인데 나비를 본 꿈','#E9F3E2'],[7,'@a18','짧은 여행 출발','#E3F1FA'],[8,'@n07','우산을 또 잃어버렸다','#FDE9E7'],[10,'@p00','새로 생긴 카페','#EFE9DD'],[11,'@f05','산책길에 만난 강아지','#E9F3E2'],[12,'@a05','처음 해 본 요리','#FFFFFF'],[14,'@s11','깜짝 선물 받은 날','#FDE9E7'],[15,'@f19','오래된 편지','#FFF8E3'],[17,'@n09','왠지 다 잘 풀리는 날','#E3F1FA'],[19,'@d05','고마운 하루','#FFFFFF'],[20,'@p06','하루 종일 같은 노래','#EFE9DD']].map(a=>pg('',a[0]<0?-1:a[0],'line',a[3],[tx(a[2],180,110,1.1),st(a[1],180,280,2),st('@d00',300,170,.4),st('@d01',62,400,.4)]))]}}

/* ---------- 시작 ---------- */
look();
let loaded=false;
const unlast=()=>{try{localStorage.removeItem('tori_last')}catch(e){/* 저장소가 막혀 있으면 그대로 둬요 */}};
function relast(){let p=null;try{p=cleanPage(JSON.parse(pref('last')||'null'))}catch(e){/* 망가진 값은 버려요 */}if(!p)return unlast();
 const i=D.pages.findIndex(x=>x.id===p.id);if(i>=0&&D.pages[i].up>=p.up)return unlast();if(i<0)D.pages.push(p);else D.pages[i]=p;put('pages',p).then(y=>y&&unlast())}
const load=async()=>{const n={};for(const k of['pages','mine','tpl','cal','mood','trash'])n[k]=await all(k);for(const k of['mine','tpl'])n[k].sort((a,b)=>b.at-a.at);return n};
const start=async()=>{D=await load();loaded=true;if(!dbBad){relast();const old=D.trash.filter(t=>!(t.gone>Date.now()-KEEP*864e5));if(old.length){D.trash=D.trash.filter(t=>!old.includes(t));for(const t of old)rm('trash',t.id)}}D.trash.sort((a,b)=>b.gone-a.gone);render();window.onWidgetMood();Promise.allSettled(Object.values(FONT).map(f=>document.fonts?.load(`${f[2]} 24px ${f[1]}`,'가나다'))).then(()=>{LC.clear();if($('#dim').hidden&&!G&&!V.edit)render()})};
start();window.AppInfo&&AppInfo.init();
/* 다른 탭에서 고친 일기를 다시 읽어요 (보이지 않는 탭은 다시 볼 때) */
let stale=false,bcT;
async function resync(){stale=false;const n=await load();if(demo){keep=n;return}const c=doc();D=n;if(!V.cur){if($('#dim').hidden)render();return}
 const p=doc();if(!p&&c&&!c.up){D.pages.push(c);return}if(p&&c&&p.up===c.up)return;
 clearTimeout(ty?.t);ty=null;close();if(!p)V={cur:null,edit:false};sel=-1;mode='';un=[];re=[];render()}
if(bc)bc.onmessage=()=>{if(!loaded)return;clearTimeout(bcT);if(document.hidden)stale=true;else bcT=setTimeout(resync,200)};
/* 앱을 덮거나 닫을 때 쓰던 글을 바로 저장하고, 날짜가 바뀌면 달력도 오늘로 맞춰요 */
let dayNow=today();
const flush=()=>{if(ty?.t&&doc()){clearTimeout(ty.t);ty.t=0;const ok=save();if(demo)return;
 // 닫히는 순간에는 저장이 끊길 수 있어서, 다음에 열 때까지 한 벌 더 적어 둬요
 const j=JSON.stringify(doc());if(j.length<1e6){pref('last',j);ok.then(y=>y&&unlast())}}};
const newDay=()=>{const t=today();if(t===dayNow||V.cur||!$('#dim').hidden||stamp)return;if(ds(month).slice(0,7)===dayNow.slice(0,7))month=new Date();dayNow=t;render()};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)return flush();if(stale)resync();newDay()});setInterval(newDay,30000);
/* 웹: 브라우저 뒤로 가기도 앱처럼 열린 창과 화면부터 닫아요 */
if(!NB()){let hs=!!history.state?.tori;const push=()=>{hs=true;history.pushState({tori:1},'')};
 document.addEventListener('click',()=>{if(!hs)push()},true);
 addEventListener('popstate',e=>{if(e.state?.tori)return;hs=false;if(window.onBackKey())push();else history.back()})}

}
