// 안드로이드 테스터 신청: Gmail 주소와 고른 앱을 텐트아래 서버(/tent/v1/android-tester)에 보낸다. 서버는 이 홈페이지 두 곳(github.io, undertent.kr)만 받는다.
// text/plain 으로 보내서 브라우저가 미리 묻기(OPTIONS)를 하지 않는다. 받은 주소는 관리 화면의 '안드로이드 테스터' 칸에서 본다.
// 폼의 action 은 javascript:void(0) 이라 이 스크립트가 못 떠도 주소가 주소창(GET)에 실리지 않는다.
// 답은 새 신청이든 이미 있던 주소든 같다(서버가 같은 답을 준다: 남의 주소가 신청돼 있는지 알아낼 수 없게). 점·+꼬리만 다른 Gmail 은 서버가 한 사람으로 합친다.
// 그래서 '이미 신청돼 있어요'는 이 브라우저에서 같은 편지함·같은 앱으로 신청한 적이 있을 때만 보여 준다(localStorage 에 주소 대신 해시만 둔다).
// 결과는 단추 바로 아래 색 상자(.tester-msg)로 크게 보이고, 화면 밖이면 그 상자까지 내려 준다(12-28 오너: 안내 없이 칸만 비어 된 건지 몰랐다).
(function () {
  var API = window.TESTER_API || "https://undertent.kr/tent/v1/android-tester";   // TESTER_API: 로컬 시험 때만
  var GMAIL = /^[a-z0-9](?:[a-z0-9.]{0,62}[a-z0-9])?(?:\+[a-z0-9._-]{1,40})?@(?:gmail\.com|googlemail\.com)$/;
  var SEEN = "tester-signup-seen";   // { 해시: "dokgo,tent" }
  var NAMES = { dokgo: "독고드라이브", tent: "텐트아래" };

  // 서버 key 와 같은 규칙: 점·+꼬리 빼고 gmail.com
  function mailKey(email) { return email.split("@")[0].split("+")[0].replace(/\./g, "") + "@gmail.com"; }
  function hash(s) {
    try {
      if (window.crypto && crypto.subtle && window.TextEncoder)
        return crypto.subtle.digest("SHA-256", new TextEncoder().encode("ut-tester:" + s)).then(function (b) {
          return Array.prototype.map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
        }).catch(function () { return null; });
    } catch (e) {}
    return Promise.resolve(null);
  }
  function seenRead() { try { return JSON.parse(localStorage.getItem(SEEN) || "{}") || {}; } catch (e) { return {}; } }
  function seenWrite(m) { try { localStorage.setItem(SEEN, JSON.stringify(m)); } catch (e) {} }
  // 화면에만 보이는 가린 주소: ab•••@gmail.com
  function masked(email) { var id = email.split("@")[0]; return id.slice(0, Math.min(2, id.length)) + "•••@gmail.com"; }

  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("form.tester-form"), function (f) {
      var msg = f.querySelector(".tester-msg"), btn = f.querySelector("button[type=submit]") || f.querySelector("button");
      var label = btn.textContent;
      var timer = null;

      // kind: ok(초록) · info(이미 신청, 파랑) · err(빨강) · wait(보내는 중, 회색)
      // 읽기 프로그램: 상자는 aria-live 영역이라 내용이 바뀌면 읽힌다. 오류는 role=alert 와 aria-live=assertive 를 같이 바꾼다
      // (aria-live=polite 가 남으면 alert 의 즉시 읽기를 덮는다). 초점은 옮기지 않는다: 이메일 칸 커서·휴대폰 자판을 빼앗지 않게.
      function say(kind, title, body) {
        clearTimeout(timer);
        msg.className = "tester-msg " + kind;
        msg.setAttribute("role", kind === "err" ? "alert" : "status");
        msg.setAttribute("aria-live", kind === "err" ? "assertive" : "polite");
        msg.innerHTML = "";
        var t = document.createElement("strong"); t.className = "t-msg-title"; t.textContent = title; msg.appendChild(t);
        if (body) { var b = document.createElement("span"); b.className = "t-msg-body"; b.textContent = body; msg.appendChild(b); }
        // 휴대폰 자판이 닫히며 화면이 움직인 뒤에 보이도록 한 번 늦춰서 상자까지 내린다
        timer = setTimeout(function () {
          var r = msg.getBoundingClientRect(), h = window.innerHeight || document.documentElement.clientHeight;
          if (r.top < 0 || r.bottom > h) msg.scrollIntoView({ block: kind === "wait" ? "nearest" : "center", behavior: "smooth" });
        }, 60);
      }
      function busy(on) { btn.disabled = on; btn.textContent = on ? "보내는 중…" : label; f.classList.toggle("sending", on); }

      f.addEventListener("submit", function (e) {
        e.preventDefault();
        if (btn.disabled) return;
        var email = f.email.value.trim().toLowerCase();
        var app = (f.querySelector("input[name=app]:checked") || {}).value;
        var apps = app === "both" ? ["dokgo", "tent"] : app ? [app] : [];
        if (!GMAIL.test(email) || email.split("@")[0].indexOf("..") >= 0) { f.email.focus(); return say("err", "Gmail 주소를 확인해 주세요", "…@gmail.com 으로 끝나는 주소를 넣고 다시 ‘신청하기’를 눌러 주세요."); }
        if (!apps.length) return say("err", "앱을 골라 주세요", "독고드라이브, 텐트아래, 둘 다 가운데 하나를 고르고 다시 ‘신청하기’를 눌러 주세요.");
        if (!f.agree.checked) return say("err", "동의 칸에 체크해 주세요", "개인정보 수집에 동의해야 신청할 수 있어요. 체크하고 다시 ‘신청하기’를 눌러 주세요.");
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();   // 휴대폰 자판 닫기
        busy(true); say("wait", "보내는 중…", "잠깐만 기다려 주세요.");
        var hp = f.ut_hp ? f.ut_hp.value : "";
        hash(mailKey(email)).then(function (h) {
          var seen = seenRead(), before = h && seen[h] ? seen[h].split(",") : [];
          var already = apps.every(function (a) { return before.indexOf(a) >= 0; });
          return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" },
            body: JSON.stringify({ email: email, apps: apps, agree: true, ut_hp: hp }) })
            .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok !== false, status: r.status, j: j }; }); })
            .then(function (r) {
              if (!r.ok) {
                var why = r.status === 429 ? "짧은 시간에 여러 번 눌렀어요. 적은 주소는 그대로 두었어요. 몇 분 뒤 다시 ‘신청하기’를 눌러 주세요."
                  : r.status >= 500 ? "서버가 잠깐 바빠요. 적은 주소는 그대로 두었어요. 잠시 뒤 다시 ‘신청하기’를 눌러 주세요."
                  : (r.j.error ? r.j.error + " " : "") + "적은 주소는 그대로 두었어요. 다시 ‘신청하기’를 눌러 주세요.";
                return say("err", "신청하지 못했어요", why);
              }
              if (h) { seen[h] = before.concat(apps.filter(function (a) { return before.indexOf(a) < 0; })).sort().join(","); seenWrite(seen); }
              var names = apps.map(function (a) { return NAMES[a]; }).join(" · ");
              var link = app === "dokgo" ? " 독고드라이브는 플레이 비공개 테스트가 열리면 아래에 ‘테스터 되기’ 링크가 생겨요."
                : " 그다음 아래 텐트아래 링크에서 ‘테스터 되기’를 눌러 주세요." + (app === "both" ? " 독고드라이브는 플레이 비공개 테스트가 열리면 링크가 생겨요." : "");
              f.email.value = "";
              if (already && before.length) say("info", "이미 신청돼 있어요 (" + masked(email) + ")", names + " 테스터 신청을 이미 받았어요. 다시 하지 않아도 돼요. 하루 안에 테스터로 넣어 드리고 메일로 알려 드려요." + link);
              else say("ok", "✓ 신청됐어요 (" + masked(email) + ")", names + " 테스터 신청을 받았어요. 하루 안에 테스터로 넣어 드리고 메일로 알려 드려요." + link);
            });
        }).catch(function () { say("err", "신청하지 못했어요", "인터넷 연결을 확인하고 다시 ‘신청하기’를 눌러 주세요. 적은 주소는 그대로 두었어요."); })
          .then(function () { busy(false); });
      });
    });
  });
})();
