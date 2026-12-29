/* 텐트아래 사업자 정보(바닥글) 한 곳.
   같은 파일을 서버 서비스 안내(/tent/info/biz.js)와 홈페이지(/undertent/biz.js)에 둔다. 원본은 저장소 docs/biz.js,
   scripts/sync-legal.sh 가 server/site-web/ 과 홈페이지로 복사한다. 사장님 페이지(/tent/partner/)도 이 값을 읽는다.
   값은 사업자등록증·통신판매업 신고증과 똑같이 적는다(상호는 등록증의 상호 그대로, 서비스 이름과 다르게). 결제 회사 카드사 심사가 이 줄을 본다.
   앱(아이폰 BusinessInfo.swift, 안드로이드 BusinessInfo.kt)에도 같은 값이 있다. 바꾸면 세 곳을 같이 바꾼다.
   비운 칸은 보이지 않는다. */
window.UT_BIZ = {
  service: "텐트아래",
  name: "제이디마켓",                 // 상호 (사업자등록증 그대로)
  owner: "독고준",                    // 대표자
  bizNo: "587-08-02966",              // 사업자등록번호
  mailOrderNo: "2025-고양일산동-0914", // 통신판매업 신고번호 (2026-12-23 변경 신고, 도메인 추가)
  address: "경기도 고양시 일산동구 고봉로531번길 115-9, 5동 4층 401호(성석동, 헤리티지)", // 사업장 주소 (사업자등록증 그대로)
  phone: "010-9864-1380",             // 고객센터 전화 (대표 휴대폰). 비우면 안 보인다
  email: "taketime.jd@gmail.com",
  kakao: "https://pf.kakao.com/_cxlTkX/chat",
  // 공정위 사업자정보 공개 페이지 (사업자정보 확인)
  ftc: "https://www.ftc.go.kr/bizCommPop.do?wrkr_no=5870802966",
};
(function () {
  // 약관 링크는 biz.js 가 있는 폴더 기준 (홈페이지 첫 화면처럼 다른 폴더에서 불러도 맞게)
  var base = ((document.currentScript && document.currentScript.src) || "").replace(/[^/]*$/, "");
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function join(rows) { return rows.filter(function (x) { return x[1]; }).map(function (x) { return x[0] ? esc(x[0]) + " " + x[1] : x[1]; }).join(" · "); }
  // 두 줄: (1) 상호·대표·사업자등록번호(확인 링크)·통신판매업 신고번호 (2) 주소·전화·이메일. 칸 이름과 값은 html 로 만든다.
  window.UT_BIZ_LINES = function (b) {
    b = b || window.UT_BIZ;
    var no = b.bizNo ? esc(b.bizNo) + (b.ftc ? ' <a href="' + esc(b.ftc) + '" target="_blank" rel="noopener">사업자정보 확인</a>' : "") : "";
    return [join([["상호", b.name && esc(b.name)], ["대표", b.owner && esc(b.owner)], ["사업자등록번호", no], ["통신판매업 신고번호", b.mailOrderNo && esc(b.mailOrderNo)]]),
      join([["주소", b.address && esc(b.address)], ["전화", b.phone && '<a href="tel:' + esc(b.phone.replace(/[^0-9+]/g, "")) + '">' + esc(b.phone) + "</a>"],
        ["이메일", b.email && '<a href="mailto:' + esc(b.email) + '">' + esc(b.email) + "</a>"]])].filter(Boolean);
  };
  // 통신판매중개자 알림(전자상거래법 제20조 1항). 알리는 쪽은 사업자(상호)라 상호를 앞에, 서비스 이름은 괄호로.
  window.UT_BROKER = function (b) {
    b = b || window.UT_BIZ || {};
    // 상호(제이디마켓)가 없으면 서비스 이름만. 조사는 괄호 앞 낱말의 받침으로 (제이디마켓(텐트아래)은, 텐트아래는)
    var main = b.name || b.service || "텐트아래", who = main + (b.name && b.service ? "(" + b.service + ")" : "");
    var c = main.charCodeAt(main.length - 1), josa = c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? "은" : "는";
    return esc(who) + josa + " 통신판매중개자이며 예약(캠핑장 이용 계약)의 당사자가 아닙니다. 계약의 당사자는 각 캠핑장(판매자)이고, 캠핑장 이용과 그에 관한 책임은 캠핑장에 있습니다.";
  };
  function draw() {
    var el = document.getElementById("ut-biz");
    if (!el) return;
    var b = window.UT_BIZ;
    // 페이지가 더 붙일 링크(data-extra='[["주소","이름"],…]')와 링크 줄 앞 말(data-prefix)은 이 줄 하나에 합친다.
    // 이메일·카카오톡·처리방침은 여기서만 보이므로 페이지 바닥글에 따로 적지 않는다(같은 링크 두 번 금지).
    var extra = []; try { extra = JSON.parse(el.getAttribute("data-extra") || "[]"); } catch (e) {}
    var pre = el.getAttribute("data-prefix") || "";
    el.innerHTML = window.UT_BIZ_LINES(b).map(function (l) { return '<p class="ut-biz-l">' + l + "</p>"; }).join("") +
      "<p>" + window.UT_BROKER(b) + "</p>" +
      "<p>" + (pre ? esc(pre) + " " : "") + extra.concat([[base + "booking-terms.html", "이용약관"], [base + "refund.html", "환불 규정"],
        [base + "partner-terms.html", "입점 약관"], [base + "privacy.html", "개인정보처리방침"]])
        .map(function (x) { return '<a href="' + esc(x[0]) + '">' + esc(x[1]) + "</a>"; }).join(" · ") +
      (b.kakao ? ' · <a href="' + esc(b.kakao) + '" target="_blank" rel="noopener">카카오톡 문의</a>' : "") + "</p>";
    if (!document.getElementById("ut-biz-css")) {
      var st = document.createElement("style"); st.id = "ut-biz-css";
      st.textContent = "#ut-biz{font-size:12px;line-height:1.6}#ut-biz p{margin:4px 0}#ut-biz .ut-biz-l{word-break:keep-all}#ut-biz .ut-biz-l a{color:inherit}@media (prefers-color-scheme:dark){#ut-biz a{color:inherit;text-decoration:underline}}";
      document.head.appendChild(st);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw); else draw();
})();
