// 안드로이드 테스터 신청: Gmail 주소와 고른 앱을 텐트아래 서버(/tent/v1/android-tester)에 보낸다. 서버는 이 홈페이지 두 곳(github.io, undertent.kr)만 받는다.
// text/plain 으로 보내서 브라우저가 미리 묻기(OPTIONS)를 하지 않는다. 받은 주소는 관리 화면의 '안드로이드 테스터' 칸에서 본다.
// 폼의 action 은 javascript:void(0) 이라 이 스크립트가 못 떠도 주소가 주소창(GET)에 실리지 않는다.
// 답은 새 신청이든 이미 있던 주소든 같다(서버가 같은 답을 준다). 점·+꼬리만 다른 Gmail 은 서버가 한 사람으로 합친다.
(function () {
  var API = window.TESTER_API || "https://undertent.kr/tent/v1/android-tester";   // TESTER_API: 로컬 시험 때만
  var GMAIL = /^[a-z0-9](?:[a-z0-9.]{0,62}[a-z0-9])?(?:\+[a-z0-9._-]{1,40})?@(?:gmail\.com|googlemail\.com)$/;
  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("form.tester-form"), function (f) {
      var msg = f.querySelector(".tester-msg"), btn = f.querySelector("button");
      function say(t, ok) { msg.textContent = t; msg.className = "tester-msg " + (ok ? "ok" : "err"); }
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = f.email.value.trim().toLowerCase();
        var app = (f.querySelector("input[name=app]:checked") || {}).value;
        if (!GMAIL.test(email) || email.split("@")[0].indexOf("..") >= 0) return say("Gmail 주소(…@gmail.com)를 넣어 주세요.");
        if (!f.agree.checked) return say("개인정보 수집에 동의해야 신청할 수 있어요.");
        btn.disabled = true; say("보내는 중…", true);
        fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body: JSON.stringify({ email: email, apps: app === "both" ? ["dokgo", "tent"] : [app], agree: true, ut_hp: f.ut_hp.value }) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
          .then(function (r) {
            if (r.ok) { say(app === "dokgo" ? "신청했어요. 하루 안에 테스터 명단에 넣어 드릴게요. 플레이 비공개 테스트가 열리면 아래에 ‘테스터 되기’ 링크가 생겨요." : "신청했어요. 하루 안에 테스터 명단에 넣어 드릴게요. 그다음 아래 텐트아래 링크에서 ‘테스터 되기’를 눌러 주세요." + (app === "both" ? " 독고드라이브는 플레이 비공개 테스트가 열리면 링크가 생겨요." : ""), true); f.email.value = ""; }
            else say(r.status === 429 ? "잠시 뒤 다시 해 주세요." : (r.j.error || "신청하지 못했어요. 잠시 뒤 다시 해 주세요."));
          })
          .catch(function () { say("인터넷 연결을 확인하고 다시 해 주세요."); })
          .then(function () { btn.disabled = false; });
      });
    });
  });
})();
