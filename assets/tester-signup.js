// 안드로이드 테스터 신청: Gmail 주소와 고른 앱을 텐트아래 서버(/tent/v1/android-tester)에 보낸다. 서버는 이 홈페이지 두 곳(github.io, undertent.kr)만 받는다.
// text/plain 으로 보내서 브라우저가 미리 묻기(OPTIONS)를 하지 않는다. 받은 주소는 관리 화면의 '안드로이드 테스터' 칸에서 본다.
// 폼의 action 은 javascript:void(0) 이라 이 스크립트가 못 떠도 주소가 주소창(GET)에 실리지 않는다.
// 답은 새 신청이든 이미 있던 주소든 같다(서버가 같은 답을 준다: 남의 주소가 신청돼 있는지 알아낼 수 없게). 점·+꼬리만 다른 Gmail 은 서버가 한 사람으로 합친다.
// 그래서 '이미 신청돼 있어요'는 이 브라우저에서 같은 편지함·같은 앱으로 신청한 적이 있을 때만 보여 준다(localStorage 에 주소 대신 해시만 둔다).
// 결과는 단추 바로 아래 색 상자(.tester-msg)로 크게 보이고, 화면 밖이면 그 상자까지 내려 준다(12-28 오너: 안내 없이 칸만 비어 된 건지 몰랐다).
// 성공 상자에는 ① 테스터 등록하기(구글 그룹 가입) ② 고른 앱의 '테스트 참여'(플레이 테스터 되기) ③ 설치 차례를 단추로 보여 주고, 설치 파일이 아직 있는 앱(FILE_APPS)이면 받기 단추 이름을 같이 보여 준다. 홈페이지는 메일을 보내지 않는다(자동화가 모임에 넣을 때 Google 이 가입 안내 메일을 보냄. 개인정보처리방침에 적음).
(function () {
  var API = window.TESTER_API || "https://undertent.kr/tent/v1/android-tester";   // TESTER_API: 로컬 시험 때만
  var GMAIL = /^[a-z0-9](?:[a-z0-9.]{0,62}[a-z0-9])?(?:\+[a-z0-9._-]{1,40})?@(?:gmail\.com|googlemail\.com)$/;
  var SEEN = "tester-signup-seen";   // { 해시: "dokgo,tent" }
  var NAMES = { dokgo: "독고드라이브", tent: "텐트아래" };
  // 테스터 구글 그룹: '누구나 가입'으로 열어 둔 개인 계정 그룹. 플레이 비공개 테스트 두 앱의 테스터 목록이 이 그룹이다.
  // 개인 계정 그룹은 회원 넣기 API 가 없어 신청자가 스스로 가입한다. 서버 신청 기록은 그대로 두어 맥 자동화가 예비로 확인한다.
  var GROUP = "https://groups.google.com/g/dockko-undertent-testers";
  var PLAY = { dokgo: "https://play.google.com/apps/testing/com.jdockko.krnavi", tent: "https://play.google.com/apps/testing/com.jdockko.undertent" };
  // 아직 플레이 비공개 테스트가 안 열린 앱: 신청 상자 맨 위에 지금 할 일 안내(값은 있으면 됨). 구글 검토가 끝나 열리면 이 줄에서 빼고 페이지의 '#tester' 자리 링크도 고친다
  var PENDING = { dokgo: "구글 검토가 끝나면 열려요" };
  // 홈페이지에서 설치 파일로도 받을 수 있는 앱. 텐트아래는 12-28 뺐다(항목 231). 독고드라이브도 플레이 검토가 끝나면 뺀다
  var FILE_APPS = { dokgo: true };
  var WAIT_MS = 15000;   // 답이 이만큼 없으면 끊고 연결 끊김으로 본다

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
  function seenRead() { try { var m = JSON.parse(localStorage.getItem(SEEN) || "{}"); return m && typeof m === "object" ? m : {}; } catch (e) { return {}; } }
  function seenWrite(m) { try { localStorage.setItem(SEEN, JSON.stringify(m)); } catch (e) {} }
  // 화면에만 보이는 가린 주소: ab•••@gmail.com
  function masked(email) { var id = email.split("@")[0]; return id.slice(0, Math.min(2, id.length)) + "•••@gmail.com"; }

  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("form.tester-form"), function (f) {
      var msg = f.querySelector(".tester-msg"), btn = f.querySelector("button[type=submit]") || f.querySelector("button");
      var label = btn.textContent;
      var timer = null;

      function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
      // 성공·이미 신청 상자 안: 신청자가 스스로 테스터가 되는 차례 (12-29 오너, 항목 199)
      // 테스터 등록하기(구글 테스터 모임 가입, 누구나 가입) → 고른 앱의 '테스트 참여'(플레이 '테스터 되기') → 플레이 스토어 설치.
      // 번호는 CSS 에서 2부터 센다: 페이지 차례 글(.t-steps)의 1 신청하기 · 2 등록 · 3 참여 · 4 설치와 맞춘다.
      // 단추는 이 상자에만 둔다. 페이지 차례 글·FAQ 는 단추 이름만 적는다(같은 단추 두 번 금지).
      // 글에서 '그룹'은 구글 화면의 단추 이름 ‘그룹 가입’을 가리킬 때만 쓴다(12-29 교차 검토).
      function nextSteps(apps) {
        var box = document.createDocumentFragment(), ol = el("ol", "t-msg-steps");
        function go(text, href) { var a = el("a", "t-go", text); a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; }
        // 아직 플레이 테스트가 안 열린 앱: 지금 할 일과 나중 할 일을 상자 맨 위에 본문 글로 (단추 뒤 작은 글이면 눌러 보고 막힌다)
        apps.forEach(function (a) {
          if (PENDING[a]) box.appendChild(el("span", "t-msg-body t-msg-wait", NAMES[a] + "는 아직 구글 검토 중이라 ‘" + NAMES[a] + " 테스트 참여’는 지금 안 열려요. ‘테스터 등록하기’만 해 두고, 검토가 끝나면 다시 와서 눌러 주세요."));
        });
        box.appendChild(el("span", "t-msg-body", "이제 아래 차례대로 눌러 주세요."));
        var one = el("li");
        one.appendChild(go("테스터 등록하기", GROUP));
        one.appendChild(el("span", null, "열린 화면에서 ‘그룹 가입’을 누르고, 뜨는 창에서 한 번 더 ‘그룹 가입’을 누르세요. 플레이 스토어에 쓰는 같은 구글 계정이어야 해요."));
        one.appendChild(el("small", null, "‘권한이 없습니다’만 나오고 ‘그룹 가입’이 안 보이면 크롬에서 열고 오른쪽 위 ‘로그인’으로 구글에 먼저 로그인하세요."));
        ol.appendChild(one);
        var two = el("li"), row = el("div", "t-go-row");
        apps.forEach(function (a) { row.appendChild(go(NAMES[a] + " 테스트 참여", PLAY[a])); });
        two.appendChild(row);
        two.appendChild(el("span", null, "열린 화면에서 ‘테스터 되기’를 누르세요."));
        ol.appendChild(two);
        var three = el("li");
        three.appendChild(el("span", null, "플레이 스토어에서 " + apps.map(function (a) { return NAMES[a]; }).join(" · ") + " ‘설치’를 누르면 끝. 새 버전도 저절로 와요."));
        ol.appendChild(three);
        box.appendChild(ol);
        // 홈페이지 설치 파일이 아직 있는 앱만 '받기' 안내 (12-28 오너, 항목 231: 텐트아래는 파일 받기를 빼고 테스터로만)
        var files = apps.filter(function (a) { return FILE_APPS[a]; });
        if (files.length) box.appendChild(el("span", "t-msg-body t-msg-sub", "테스트가 열리기 전에 바로 쓰려면 아래 ‘플레이 스토어 테스트가 열리기 전까지: 설치 파일로 받기’ 칸의 " + files.map(function (a) { return "‘" + NAMES[a] + " 받기’"; }).join(", ") + "를 눌러도 돼요."));
        return box;
      }

      // kind: ok(초록) · info(이미 신청, 파랑) · err(빨강) · wait(보내는 중, 회색)
      // 읽기 프로그램: 상자는 aria-live 영역이라 내용이 바뀌면 읽힌다. 오류는 role=alert 와 aria-live=assertive 를 같이 바꾼다
      // (aria-live=polite 가 남으면 alert 의 즉시 읽기를 덮는다). 초점은 옮기지 않는다: 이메일 칸 커서·휴대폰 자판을 빼앗지 않게.
      function say(kind, title, body, extra, still) {
        clearTimeout(timer);
        msg.className = "tester-msg " + kind;
        msg.setAttribute("role", kind === "err" ? "alert" : "status");
        msg.setAttribute("aria-live", kind === "err" ? "assertive" : "polite");
        msg.innerHTML = "";
        msg.appendChild(el("strong", "t-msg-title", title));
        if (body) msg.appendChild(el("span", "t-msg-body", body));
        if (extra) msg.appendChild(extra);
        // 휴대폰 자판이 닫히며 화면이 움직인 뒤에 보이도록 한 번 늦춰서 상자까지 내린다
        if (still) return;   // 화면을 열 때 다시 보여 주는 상자: 그 자리까지 내리지 않는다
        timer = setTimeout(function () {
          var r = msg.getBoundingClientRect(), h = window.innerHeight || document.documentElement.clientHeight;
          if (r.top < 0 || r.bottom > h) msg.scrollIntoView({ block: kind === "wait" ? "nearest" : "center", behavior: "smooth" });
        }, 60);
      }
      function busy(on) { btn.disabled = on; btn.textContent = on ? "보내는 중…" : label; f.classList.toggle("sending", on); }

      // 화면을 다시 열어도 단추가 사라지지 않게: 이 브라우저에서 그 앱을 신청한 적이 있으면(localStorage 해시 값의 앱 이름만 봄, 주소는 없음)
      // 처음부터 차례 상자를 보여 준다. 독고처럼 테스트가 늦게 열리는 앱은 며칠 뒤 다시 와서 이어 누른다 (12-29 교차 검토)
      (function () {
        var mine = (f.querySelector("input[name=app]:checked") || {}).value;
        var want = mine === "both" ? ["dokgo", "tent"] : mine ? [mine] : [];
        var had = {}, seen = seenRead();
        Object.keys(seen).forEach(function (k) { if (typeof seen[k] === "string") seen[k].split(",").forEach(function (a) { had[a] = true; }); });
        if (want.length && want.every(function (a) { return had[a]; }))
          say("info", "여기서 이미 신청했어요", "다시 신청하지 않아도 돼요.", nextSteps(want), true);
      })();

      f.addEventListener("submit", function (e) {
        e.preventDefault();
        if (btn.disabled) return;
        var email = f.email.value.trim().toLowerCase();
        // 성공한 바로 뒤 한 번 더 누름(칸은 비었고 결과 상자가 떠 있음): 초록 상자를 빨강 오류로 바꾸지 않는다
        if (!email && /\b(ok|info)\b/.test(msg.className)) return;
        var app = (f.querySelector("input[name=app]:checked") || {}).value;
        var apps = app === "both" ? ["dokgo", "tent"] : app ? [app] : [];
        if (!GMAIL.test(email) || email.split("@")[0].indexOf("..") >= 0) { f.email.focus(); return say("err", "Gmail 주소를 확인해 주세요", "…@gmail.com 으로 끝나는 주소를 넣고 다시 ‘신청하기’를 눌러 주세요."); }
        if (!apps.length) return say("err", "앱을 골라 주세요", "앱을 고르고 다시 ‘신청하기’를 눌러 주세요.");
        if (!f.agree.checked) return say("err", "동의 칸에 체크해 주세요", "개인정보 수집에 동의해야 신청할 수 있어요. 체크하고 다시 ‘신청하기’를 눌러 주세요.");
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();   // 휴대폰 자판 닫기
        busy(true); say("wait", "보내는 중…", "잠깐만 기다려 주세요.");
        var hp = f.ut_hp ? f.ut_hp.value : "";
        var ctl = window.AbortController ? new AbortController() : null, cut = ctl && setTimeout(function () { ctl.abort(); }, WAIT_MS);
        hash(mailKey(email)).then(function (h) {
          var seen = seenRead(), before = h && typeof seen[h] === "string" ? seen[h].split(",") : [];
          var already = before.length > 0 && apps.every(function (a) { return before.indexOf(a) >= 0; });
          return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, signal: ctl ? ctl.signal : undefined,
            body: JSON.stringify({ email: email, apps: apps, agree: true, ut_hp: hp }) })
            .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j && j.ok === true, status: r.status, j: j || {} }; }); })
            .then(function (r) {
              if (!r.ok) {
                var kept = "적은 주소는 그대로 두었어요.";
                var why = r.status === 429 ? "신청이 잠깐 막혔어요. " + kept + " 잠시 뒤(길면 1시간 뒤) 다시 ‘신청하기’를 눌러 주세요."
                  : r.status >= 500 ? "서버가 잠깐 바빠요. " + kept + " 잠시 뒤 다시 ‘신청하기’를 눌러 주세요."
                  : typeof r.j.error === "string" && r.j.error ? r.j.error   // 서버 글(예: 오늘은 신청이 많아요, 출시된 앱이에요)은 그대로만
                  : kept + " 다시 ‘신청하기’를 눌러 주세요.";
                return say("err", "신청하지 못했어요", why);
              }
              if (h) { seen[h] = before.concat(apps.filter(function (a) { return before.indexOf(a) < 0; })).sort().join(","); seenWrite(seen); }
              var names = apps.map(function (a) { return NAMES[a]; }).join(" · ");
              f.email.value = "";
              if (already) say("info", "이미 신청돼 있어요 (" + masked(email) + ")", names + " 테스터 신청을 이미 받았어요. 다시 하지 않아도 돼요.", nextSteps(apps));
              else say("ok", "✓ 신청됐어요 (" + masked(email) + ")", names + " 테스터 신청을 받았어요.", nextSteps(apps));
            });
        }).catch(function (err) {
          say("err", "신청하지 못했어요", (err && err.name === "AbortError" ? "답이 오지 않아요. " : "") + "인터넷 연결을 확인하고 다시 ‘신청하기’를 눌러 주세요. 적은 주소는 그대로 두었어요.");
        }).then(function () { clearTimeout(cut); busy(false); });
      });
    });
  });
})();
