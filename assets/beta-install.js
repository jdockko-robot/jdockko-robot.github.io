// 아이폰 베타 설치 묶음: 어느 기기에서 열었는지 <html> 에 표시한다.
// bi-dev-ios: 아이폰·아이패드(버튼만), bi-dev-android: 안드로이드(준비 중 안내 강조), bi-dev-desktop: 컴퓨터(QR 보여 주기),
// bi-dev-inapp: 카카오톡·인스타그램 같은 앱 안 브라우저(Safari로 열기 안내).
(function () {
  var ua = navigator.userAgent || "", h = document.documentElement;
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  h.classList.add(ios ? "bi-dev-ios" : android ? "bi-dev-android" : (/Mobi/i.test(ua) ? "bi-dev-mobile" : "bi-dev-desktop"));
  if (/KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\//i.test(ua)) h.classList.add("bi-dev-inapp");
})();
