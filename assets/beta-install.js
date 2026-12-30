// 베타 설치 묶음: 어느 기기에서 열었는지 <html> 에 표시하고, 안드로이드용 버전·밖에서 열기 주소를 채운다.
// bi-dev-ios: 아이폰·아이패드, bi-dev-android: 안드로이드, bi-dev-desktop: 컴퓨터,
// bi-dev-inapp: 카카오톡·인스타그램 같은 앱 안 브라우저(밖에서 열기 안내).
(function () {
  var ua = navigator.userAgent || "", h = document.documentElement;
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var android = !ios && /Android/i.test(ua);
  var kakao = /KAKAOTALK/i.test(ua);
  var inapp = kakao || /Instagram|FBAN|FBAV|NAVER\(inapp|Line\/|DaumApps|; wv\)/i.test(ua);
  h.classList.add(ios ? "bi-dev-ios" : android ? "bi-dev-android" : (/Mobi/i.test(ua) ? "bi-dev-mobile" : "bi-dev-desktop"));
  if (inapp) h.classList.add("bi-dev-inapp");

  // 앱 안 브라우저는 파일 받기를 막을 수 있어서, 휴대폰의 기본 브라우저로 여는 주소를 만든다.
  window.BI_OPEN_OUT_URL = function (url) {
    if (!android || !inapp) return url;
    return kakao
      ? "kakaotalk://web/openExternal?url=" + encodeURIComponent(url)
      : "intent://" + url.replace(/^https:\/\//, "") + "#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end";
  };

  function fillApkInfo(el, a) {
    if (!a) return;
    if (a.versionCode) el.textContent = "버전 " + (a.versionName ? a.versionName + " (" + a.versionCode + ")" : a.versionCode) + (a.size ? " · " + a.size : "");
    else if (a.version) el.textContent = "버전 " + a.version + (a.size ? " · " + a.size : "");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var apps = window.ANDROID_APPS || {};
    document.querySelectorAll("[data-apk-info]").forEach(function (el) {
      fillApkInfo(el, apps[el.getAttribute("data-apk-info")]);
    });
    // 지금 받을 수 있는 버전은 /android/version.json 이 기준(설치 파일을 올릴 때 같이 고친다). 못 읽으면 위 값 그대로
    if (window.fetch) fetch("/android/version.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
      if (!v) return;
      window.ANDROID_VERSION = v;
      document.querySelectorAll("[data-apk-info]").forEach(function (el) {
        fillApkInfo(el, v[el.getAttribute("data-apk-info")]);
      });
    }).catch(function () {});
    if (ios) document.querySelectorAll("a[data-ios-href]").forEach(function (el) { el.href = el.getAttribute("data-ios-href"); });
    document.querySelectorAll("button[data-copy]").forEach(function (el) {
      var label = el.textContent, url = el.getAttribute("data-copy");
      function show(ok) {
        el.textContent = ok ? "복사했어요" : "위 주소를 길게 눌러 복사해 주세요";
        setTimeout(function () { el.textContent = label; }, 2500);
      }
      function old() {
        var t = document.createElement("textarea"), ok = false;
        t.value = url; t.readOnly = true; t.style.cssText = "position:fixed;opacity:0;font-size:16px";
        document.body.appendChild(t); t.select(); t.setSelectionRange(0, url.length);
        try { ok = document.execCommand("copy"); } catch (e) {}
        t.remove(); show(ok);
      }
      el.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { show(true); }, old);
        else old();
      });
    });
    if (android && inapp) document.querySelectorAll("a[data-open-out]").forEach(function (el) {
      el.href = window.BI_OPEN_OUT_URL(el.getAttribute("data-open-out"));
    });
    // 첫 화면 'Android(갤럭시) 설치' 버튼: 해당 Gmail 신청 칸으로 이동하고 바로 입력 칸에 커서를 둔다.
    document.querySelectorAll("a[data-focus-email]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        var id = (el.getAttribute("href") || "").replace(/^#/, "");
        var target = id ? document.getElementById(id) : null;
        if (!target) return;
        var input = target.querySelector('input[type="email"]');
        e.preventDefault();
        if (history.replaceState) history.replaceState(null, "", "#" + id);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (input && input.focus) {
          try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); }
        }
      });
    });
  });
})();
