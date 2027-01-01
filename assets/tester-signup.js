// 안드로이드(갤럭시) 테스터 신청 → 성공 뒤 같은 상자 안에 안드로이드 설치 단계만 표시.
// 아이폰 TestFlight 버튼은 카드 안 아이폰 상자에 늘 따로 보이므로 여기서는 중복 표시하지 않는다.
// Gmail 주소와 고른 앱을 텐트아래 서버(/tent/v1/android-tester)에 보낸다. 서버는 이 홈페이지 두 곳(github.io, undertent.kr)만 받는다.
// text/plain 으로 보내서 브라우저가 미리 묻기(OPTIONS)를 하지 않는다.
// 폼의 action 은 javascript:void(0) 이라 이 스크립트가 못 떠도 주소가 주소창(GET)에 실리지 않는다.
// 답은 새 신청이든 이미 있던 주소든 같다(남의 주소가 신청돼 있는지 알아낼 수 없게). 점·+꼬리만 다른 Gmail 은 서버가 한 사람으로 합친다.
// 그래서 '이미 신청돼 있어요'는 이 브라우저에서 같은 편지함·같은 앱으로 신청한 적이 있을 때만 보여 준다(localStorage 에 주소 대신 해시만 둔다).
(function () {
  var API = window.TESTER_API || "https://undertent.kr/tent/v1/android-tester";   // TESTER_API: 로컬 시험 때만
  var GMAIL = /^[a-z0-9](?:[a-z0-9.]{0,62}[a-z0-9])?(?:\+[a-z0-9._-]{1,40})?@(?:gmail\.com|googlemail\.com)$/;
  var SEEN = "tester-signup-seen";   // { 해시: "dokgo,tent" }
  var NAMES = { dokgo: "독고드라이브", tent: "텐트아래" };
  var GROUP = "https://groups.google.com/g/dockko-undertent-testers";
  var PLAY = { dokgo: "https://play.google.com/apps/testing/com.jdockko.krnavi", tent: "https://play.google.com/apps/testing/com.jdockko.undertent" };
  // 아직 플레이 비공개 테스트가 안 열린 앱: 신청 성공 상자에 안내와(FILE_APPS 면) 설치 파일 받기 버튼을 바로 표시
  var PENDING = { dokgo: "구글 검토가 끝나면 열려요" };
  // 홈페이지에서 설치 파일로도 받을 수 있는 앱. 텐트아래는 12-28 뺐다(항목 231). 되살리지 않는다.
  var FILE_APPS = { dokgo: true };
  var APK_URL = { dokgo: "https://github.com/jdockko-robot/jdockko-robot.github.io/releases/download/android/krnavi-android.apk" };
  var APK_PAGE = { dokgo: "https://jdockko-robot.github.io/dockko/android/" };
  var APK_KEY = { dokgo: "krnavi" };
  var WAIT_MS = 15000;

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
  function masked(email) { var id = email.split("@")[0]; return id.slice(0, Math.min(2, id.length)) + "•••@gmail.com"; }
  function apkMeta(app) {
    var key = APK_KEY[app];
    var v = window.ANDROID_VERSION && window.ANDROID_VERSION[key];
    if (v && v.versionCode) return "버전 " + (v.versionName ? v.versionName + " (" + v.versionCode + ")" : v.versionCode) + (v.size ? " · " + v.size : "");
    var a = window.ANDROID_APPS && window.ANDROID_APPS[key];
    if (a && a.version) return "버전 " + a.version + (a.size ? " · " + a.size : "");
    return "Android(갤럭시) 설치 파일";
  }

  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("form.tester-form"), function (f) {
      var msg = f.querySelector(".tester-msg"), btn = f.querySelector("button[type=submit]") || f.querySelector("button");
      var label = btn.textContent;
      var timer = null;

      function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
      function go(text, href, cls) {
        var a = el("a", "t-go" + (cls ? " " + cls : ""), text);
        a.href = href; a.target = "_blank"; a.rel = "noopener";
        return a;
      }

      function pageChoice() {
        return (f.querySelector("input[name=app]:checked") || {}).value || "";
      }
      // 체크를 끄면 이 페이지 앱만. 켜면 두 앱. value=both 인 옛 페이지는 지금처럼 둘 다.
      function selectedApps() {
        var app = pageChoice();
        var also = f.querySelector("input[name=also]");
        if (app === "both") return ["dokgo", "tent"];
        if (app !== "dokgo" && app !== "tent") return [];
        if (also && also.checked) return ["dokgo", "tent"];
        return [app];
      }
      function apkBox(a) {
        var apk = el("div", "t-apk-box");
        var bApk = go(NAMES[a] + " 설치 파일 받기", APK_URL[a], "t-go-apk bi-go-apk");
        bApk.removeAttribute("target");
        apk.appendChild(bApk);
        var outHref = (window.BI_OPEN_OUT_URL && window.BI_OPEN_OUT_URL(APK_PAGE[a])) || APK_PAGE[a];
        var bOut = go("인터넷 앱으로 열기 (설치 파일 받기)", outHref, "t-go-out bi-go-out");
        bOut.setAttribute("data-open-out", APK_PAGE[a]);
        bOut.removeAttribute("target");
        apk.appendChild(bOut);
        var meta = el("small", "t-apk-meta", apkMeta(a) + " · Wi-Fi 권장");
        meta.setAttribute("data-apk-info", APK_KEY[a]);
        apk.appendChild(meta);
        apk.appendChild(el("small", null, "받은 파일 ‘열기’ → ‘이 출처 허용’ 켜기 → ‘설치’."));
        return apk;
      }
      // 독고드라이브 단추에는 ‘바로 열려요’를 쓰지 않는다. 텐트아래 보조 단추만 오너 문장.
      function playLabel(a, role) {
        if (role === "other" && a === "tent") return "같은 계정으로 바로 열려요 → 텐트아래도 설치하기";
        if (role === "other" && a === "dokgo") return "독고드라이브도 설치하기";
        return NAMES[a] + " 테스터 되기";
      }
      function appendAppBlock(parent, a, role) {
        parent.appendChild(go(playLabel(a, role), PLAY[a], "t-go-" + (role === "other" ? "secondary" : "primary") + " t-go-play-" + a));
        if (PENDING[a]) {
          parent.appendChild(el("small", "t-review-note", "검토 중인 앱은 구글 검토가 끝나면 열려요."));
          parent.appendChild(el("p", "t-msg-body t-msg-wait", NAMES[a] + "는 구글 검토 중이라 플레이 테스트는 아직 안 열려요. " + (FILE_APPS[a] ? "아래 설치 파일로 먼저 받고, 테스터 등록도 미리 해 두세요." : "테스터 등록만 미리 해 두고 검토가 끝나면 다시 와 주세요.")));
        }
        if (FILE_APPS[a] && APK_URL[a]) parent.appendChild(apkBox(a));
      }

      // 신청 성공·이미 신청 상자 안: 안드로이드 설치 단계만 표시한다. (아이폰 버튼은 카드의 아이폰 상자에 늘 따로 있음)
      // 이 페이지 앱의 플레이 링크를 가장 크게 맨 위에 두고, 다른 앱은 체크와 상관없이 작은 단추로 항상 보여 준다.
      // 글에서 '그룹'은 구글 화면의 단추 이름 ‘그룹 가입’을 가리킬 때만 한 번 쓴다.
      function nextSteps(apps) {
        var and = el("div", "t-os t-os-android");
        var mine = pageChoice();
        var primary = (mine === "dokgo" || mine === "tent") ? mine : (apps.indexOf("dokgo") >= 0 ? "dokgo" : apps[0]);
        var other = primary === "dokgo" ? "tent" : primary === "tent" ? "dokgo" : null;
        if (primary) appendAppBlock(and, primary, "page");
        if (other) appendAppBlock(and, other, "other");

        var ol = el("ol", "t-os-steps");
        var one = el("li");
        one.appendChild(go("테스터 등록하기", GROUP));
        one.appendChild(el("span", null, "열린 화면에서 ‘그룹 가입’ 단추를 눌러 주세요(확인 창이 한 번 더 뜨면 다시 눌러요). 플레이 스토어와 같은 구글 계정이어야 해요."));
        one.appendChild(el("small", null, "‘권한이 없습니다’가 보이면 크롬에서 구글에 먼저 로그인하세요."));
        ol.appendChild(one);

        var two = el("li");
        two.appendChild(el("span", null, "위 버튼으로 연 화면에서 ‘테스터 되기’를 누르세요."));
        ol.appendChild(two);

        var three = el("li");
        three.appendChild(el("span", null, "플레이 스토어에서 " + apps.map(function (a) { return NAMES[a]; }).join(" · ") + " ‘설치’를 누르면 끝. 새 버전도 저절로 와요."));
        if (apps.indexOf("tent") >= 0) {
          three.appendChild(el("small", null, "전에 파일로 받은 텐트아래가 있으면 ‘테스터 되기’ 후 지우고 플레이에서 깔아 주세요."));
        }
        ol.appendChild(three);

        and.appendChild(ol);
        return and;
      }

      // kind: ok(초록) · info(이미 신청, 파랑) · err(빨강) · wait(보내는 중, 회색)
      function say(kind, title, body, extra, still) {
        clearTimeout(timer);
        msg.className = "tester-msg " + kind;
        msg.setAttribute("role", kind === "err" ? "alert" : "status");
        msg.setAttribute("aria-live", kind === "err" ? "assertive" : "polite");
        msg.innerHTML = "";
        msg.appendChild(el("strong", "t-msg-title", title));
        if (body) msg.appendChild(el("span", "t-msg-body", body));
        if (extra) msg.appendChild(extra);
        if (still) return;
        timer = setTimeout(function () {
          var r = msg.getBoundingClientRect(), h = window.innerHeight || document.documentElement.clientHeight;
          if (r.top < 0 || r.bottom > h) msg.scrollIntoView({ block: kind === "wait" ? "nearest" : "start", behavior: "smooth" });
        }, 60);
      }
      function busy(on) { btn.disabled = on; btn.textContent = on ? "보내는 중…" : label; f.classList.toggle("sending", on); }

      // 이 브라우저에서 이미 신청한 적이 있으면(localStorage 해시 값의 앱 이름만 확인, 주소 없음)
      // 처음부터 안드로이드 설치 단계 상자를 이메일 아래에 다시 보여 준다.
      (function () {
        var want = selectedApps();
        var had = {}, seen = seenRead();
        Object.keys(seen).forEach(function (k) { if (typeof seen[k] === "string") seen[k].split(",").forEach(function (a) { had[a] = true; }); });
        if (want.length && want.every(function (a) { return had[a]; }))
          say("info", "여기서 이미 신청했어요", "다시 신청하지 않아도 돼요. 아래 Android(갤럭시) 단계를 이어서 눌러 주세요.", nextSteps(want), true);
      })();

      f.addEventListener("submit", function (e) {
        e.preventDefault();
        if (btn.disabled) return;
        var email = f.email.value.trim().toLowerCase();
        if (!email && /\b(ok|info)\b/.test(msg.className)) return;
        var apps = selectedApps();
        if (!GMAIL.test(email) || email.split("@")[0].indexOf("..") >= 0) { f.email.focus(); return say("err", "Gmail 주소를 확인해 주세요", "…@gmail.com 으로 끝나는 주소를 넣고 다시 ‘신청하기’를 눌러 주세요."); }
        if (!apps.length) return say("err", "앱을 골라 주세요", "앱을 고르고 다시 ‘신청하기’를 눌러 주세요.");
        if (!f.agree.checked) return say("err", "동의 칸에 체크해 주세요", "Android(갤럭시) 테스터 신청용 개인정보 수집에 동의해야 신청할 수 있어요. 체크하고 다시 ‘신청하기’를 눌러 주세요.");
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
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
                  : typeof r.j.error === "string" && r.j.error ? r.j.error
                  : kept + " 다시 ‘신청하기’를 눌러 주세요.";
                return say("err", "신청하지 못했어요", why);
              }
              if (h) { seen[h] = before.concat(apps.filter(function (a) { return before.indexOf(a) < 0; })).sort().join(","); seenWrite(seen); }
              var names = apps.map(function (a) { return NAMES[a]; }).join(" · ");
              f.email.value = "";
              if (already) say("info", "이미 신청돼 있어요 (" + masked(email) + ")", names + " Android(갤럭시) 신청을 이미 받았어요. 아래 단계로 설치하세요.", nextSteps(apps));
              else say("ok", "✓ 신청됐어요 (" + masked(email) + ")", names + " Android(갤럭시) 신청 완료! 아래 단계로 설치하세요.", nextSteps(apps));
            });
        }).catch(function (err) {
          say("err", "신청하지 못했어요", (err && err.name === "AbortError" ? "답이 오지 않아요. " : "") + "인터넷 연결을 확인하고 다시 ‘신청하기’를 눌러 주세요. 적은 주소는 그대로 두었어요.");
        }).then(function () { clearTimeout(cut); busy(false); });
      });
    });
  });
})();
