// 앱 정보 (버전은 index.html의 app-version을 빌드가 맞춰요)
(function(){
var VERSION=(document.querySelector('meta[name=app-version]')||{}).content||'1.0.0';
window.APP_INFO={name:'토리',repo:'mini-2026/tori',apkName:'tori.apk',version:VERSION,online:location.protocol!=='file:',mount:'#ver',
  notes:[["1.0.0", "2026.12.22", ["📔 달력에서 바로 쓰고 모아 보는 일기장이에요", "🐰 스티커 218개와 마스킹 테이프, 메모지로 꾸며요", "📷 사진을 넣고, 배경을 지워 내 스티커로 만들어요", "✏️ 손글씨와 글꼴 5가지로 써요", "🗂️ 꾸민 모양을 틀로 저장하고, 작년 오늘 쓴 일기를 다시 봐요", "🖼️ 일기를 이미지로 저장해요", "🔒 비밀번호로 잠근 백업 파일로 다른 폰에 옮겨요"]]],
  privacy:'일기·사진·스티커는 이 폰에만 저장돼요. 어디에도 올리지 않아요. 백업 파일과 이미지는 직접 저장할 때만 만들어져요. 인터넷은 새 버전을 확인하고 받을 때만 써요.'};
})();
