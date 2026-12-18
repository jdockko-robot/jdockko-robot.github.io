// 베타 설치 묶음: 어느 기기에서 열었는지 <html> 에 표시하고, 갤럭시용 받기 버튼을 채운다.
// bi-dev-ios: 아이폰·아이패드, bi-dev-android: 안드로이드, bi-dev-desktop: 컴퓨터(둘 다 + QR),
// bi-dev-inapp: 카카오톡·인스타그램 같은 앱 안 브라우저(밖에서 열기 안내).
(function () {
  var ua = navigator.userAgent || "", h = document.documentElement;
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var android = !ios && /Android/i.test(ua);
  var kakao = /KAKAOTALK/i.test(ua);
  var inapp = kakao || /Instagram|FBAN|FBAV|NAVER\(inapp|Line\/|DaumApps|; wv\)/i.test(ua);
  h.classList.add(ios ? "bi-dev-ios" : android ? "bi-dev-android" : (/Mobi/i.test(ua) ? "bi-dev-mobile" : "bi-dev-desktop"));
  if (inapp) h.classList.add("bi-dev-inapp");

  document.addEventListener("DOMContentLoaded", function () {
    var apps = window.ANDROID_APPS || {};
    document.querySelectorAll("[data-apk-info]").forEach(function (el) {
      var a = apps[el.getAttribute("data-apk-info")];
      if (a) el.textContent = "버전 " + a.version + " · " + a.size;
    });
    // 앱 안 브라우저는 파일 받기를 막을 수 있어서, 휴대폰의 기본 브라우저로 짧은 주소를 연다.
    if (android && inapp) document.querySelectorAll("a[data-open-out]").forEach(function (el) {
      var url = el.getAttribute("data-open-out");
      el.href = kakao
        ? "kakaotalk://web/openExternal?url=" + encodeURIComponent(url)
        : "intent://" + url.replace(/^https:\/\//, "") + "#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end";
    });
  });
})();
