// undertent.kr 이 텐트아래 소개를 프록시로 보여 줄 때, 홈페이지 쪽 메뉴(홈·독고 드라이브·후원·연락처, 로고)는
// 홈페이지 주소(github.io)로 보낸다. 텐트아래 링크(/undertent/, /tent/)는 undertent.kr 에 그대로 둔다. github.io 에서는 아무것도 바꾸지 않는다.
(function () {
  if (!/(^|\.)undertent\.kr$/.test(location.hostname)) return;
  document.querySelectorAll('.site-nav a[href^="/"]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (h.indexOf('//') === 0 || /^\/(undertent|tent)(\/|$)/.test(h)) return;
    a.setAttribute('href', 'https://jdockko-robot.github.io' + h);
  });
})();
// 상단 메뉴의 하위 메뉴(텐트아래 ▾). 누르면 열고 닫는다. 바깥을 누르거나 Esc 를 누르면 닫는다.
(function () {
  var groups = document.querySelectorAll('.site-nav .sn-group');
  if (!groups.length) return;
  function setOpen(g, open) {
    g.classList.toggle('is-open', open);
    var b = g.querySelector('.sn-toggle');
    if (b) {
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.setAttribute('aria-label', open ? '텐트아래 하위 메뉴 닫기' : '텐트아래 하위 메뉴 열기');
    }
  }
  function isShown(g) {
    var s = g.querySelector('.sn-sub');
    return !!s && getComputedStyle(s).display !== 'none';
  }
  groups.forEach(function (g) {
    var b = g.querySelector('.sn-toggle');
    if (!b) return;
    b.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      // 마우스를 올려 이미 보이는 상태에서 누르면 닫는다. is-shut 은 마우스가 떠날 때까지 올림 열기를 막는다.
      var close = isShown(g);
      groups.forEach(function (o) { if (o !== g) setOpen(o, false); });
      setOpen(g, !close);
      g.classList.toggle('is-shut', close);
    });
    g.addEventListener('mouseleave', function () { g.classList.remove('is-shut'); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && g.classList.contains('is-open')) { setOpen(g, false); b.focus(); }
    });
    g.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !g.contains(e.relatedTarget)) setOpen(g, false);
    });
  });
  document.addEventListener('click', function (e) {
    groups.forEach(function (g) { if (!g.contains(e.target)) setOpen(g, false); });
  });
})();
