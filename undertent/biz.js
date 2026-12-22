/* 텐트아래 사업자 정보(바닥글) 한 곳.
   같은 파일을 서버 서비스 안내(/tent/info/biz.js)와 홈페이지(/undertent/biz.js)에 둔다. 원본은 저장소 docs/biz.js,
   scripts/sync-legal.sh 가 server/site-web/ 과 홈페이지로 복사한다.
   값은 사업자등록증과 똑같이 적는다(상호는 등록증의 상호 그대로, 서비스 이름과 다르게). 결제 회사 카드사 심사가 이 줄을 본다.
   비운 칸은 보이지 않는다. 통신판매업 신고번호만 비어 있으면 '신고 중'으로 보인다. */
window.UT_BIZ = {
  service: "텐트아래",
  name: "",          // 상호 (사업자등록증 그대로)
  owner: "",         // 대표자
  bizNo: "",         // 사업자등록번호 (000-00-00000)
  mailOrderNo: "",   // 통신판매업 신고번호. 12-22 취하, 1월 초 다시 신고. 번호가 나오기 전까지 비워 둔다('신고 중'으로 보인다)
  address: "",       // 사업장 주소 (사업자등록증 그대로)
  phone: "",         // 고객센터 전화
  email: "taketime.jd@gmail.com",
  kakao: "https://pf.kakao.com/_TqKDX/chat",
};
(function () {
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function draw() {
    var el = document.getElementById("ut-biz");
    if (!el) return;
    var b = window.UT_BIZ;
    var rows = [["상호", b.name], ["대표자", b.owner], ["사업자등록번호", b.bizNo], ["통신판매업 신고번호", b.mailOrderNo || "신고 중"],
      ["주소", b.address], ["고객센터", b.phone], ["이메일", b.email]].filter(function (x) { return x[1]; });
    el.innerHTML = '<p>' + rows.map(function (x) { return esc(x[0]) + " " + esc(x[1]); }).join(" · ") + "</p>" +
      "<p>" + esc(b.service) + "는 통신판매중개자이며 캠핑장 이용 계약의 당사자가 아닙니다. 예약한 캠핑장의 이용과 그에 관한 책임은 각 캠핑장(판매자)에 있습니다.</p>" +
      '<p><a href="booking-terms.html">이용약관</a> · <a href="refund.html">환불 규정</a> · <a href="partner-terms.html">입점 약관</a> · <a href="privacy.html">개인정보처리방침</a>' +
      (b.kakao ? ' · <a href="' + esc(b.kakao) + '" target="_blank" rel="noopener">카카오톡 문의</a>' : "") + "</p>";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw); else draw();
})();
