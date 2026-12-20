// 앱 소개 페이지 공통 움직임: 내리면서 하나씩 보이기, 숫자 세기, 가운데 칸 집중.
// 스크립트가 없거나 '동작 줄이기'를 켠 기기에서는 모든 내용이 그냥 보인다.
(function () {
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || still) return;
  document.documentElement.classList.add("js");

  var groups = [".kicker", "h2", ".sec-lead", ".grid > *", ".shots img", "details", ".rv-item"];
  var seen = new Set();
  groups.forEach(function (sel) {
    var i = 0, last = null;
    document.querySelectorAll(sel).forEach(function (el) {
      if (seen.has(el) || el.closest(".hero") || el.closest(".cta") || el.closest(".fi")) return;
      seen.add(el);
      if (el.parentNode !== last) i = 0;
      last = el.parentNode;
      el.classList.add("rv");
      el.style.setProperty("--d", Math.min(i++, 6));
    });
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

  function count(el) {
    var to = +el.dataset.count, from = +(el.dataset.from || 0), t0 = null;
    var dur = Math.max(to, from) > 1000 ? 1600 : 1100;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString("ko-KR");
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      setTimeout(function () { count(e.target); }, e.target.closest(".fi") ? 900 : 150);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(function (el) {
    // data-from 이 있는 칸(예: 앱 이용료 0원)은 처음부터 마지막 값을 그대로 보여 주고 세지 않는다.
    if (el.hasAttribute("data-from")) return;
    el.textContent = "0";
    cio.observe(el);
  });

  var fio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle("on", e.isIntersecting); });
  }, { rootMargin: "-30% 0px -30% 0px" });
  document.querySelectorAll(".fi").forEach(function (el) { fio.observe(el); });
})();
