/* jdrendy_ 날짜별 쿠팡 링크 허브
 * data/links.json 한 곳에서 링크를 다시 계산한다.
 *   사용 링크 = partners_url(쿠팡 파트너스 단축 링크) 있으면 그것, 없으면 coupang_url.
 *   blocked 가 적혀 있고 partners_url 이 없으면 구매 버튼을 숨긴다(가격 급등 보류 등).
 * links.json 의 partners_url 만 채워 커밋하면 이 스크립트가 자동으로 버튼을 켠다.
 * 쿠팡 링크가 없는 상품도 메인에서 숨기지 않는다(2027-01-01) — 우측 버튼 자리만
 * 작은 상태 배지(쿠팡 미확인 / 준비중 / 보류)로 바뀌고 사진·브랜드·상품명·29CM 가격은 그대로 보인다.
 */
(function () {
  'use strict';

  var body = document.body;
  var ROOT = body.getAttribute('data-root') || '';
  var PAGE = body.getAttribute('data-page') || 'index';
  var SLUG = body.getAttribute('data-slug') || '';

  var data = null;
  var byId = {};
  var catalog = [];

  var q = document.getElementById('q');
  var qcount = document.getElementById('qcount');
  var results = document.getElementById('results');
  var resultsHead = document.getElementById('results-head');
  var resultsList = document.getElementById('results-list');
  var daysBox = document.getElementById('days');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/\s+/g, ' ').trim();
  }
  function fmt(n) {
    return n == null ? '' : Number(n).toLocaleString('ko-KR') + '원';
  }

  // ---- 링크 결정 규칙 (유일한 규칙) -------------------------------------
  function resolveUrl(it) {
    if (!it) return null;
    if (it.partners_url) return it.partners_url;
    if (it.blocked) return null;
    return it.coupang_url || null;
  }

  function qOffLabel(it) {
    if (it.blocked) return '보류';
    if (it.match_type === '쿠팡없음') return '쿠팡 미확인';
    return '준비중';
  }

  function ctaHtml(it, url) {
    var h = '';
    if (url) {
      h += '<a class="btn" href="' + esc(url) + '" target="_blank" rel="sponsored nofollow noopener">쿠팡에서 보기 →</a>';
    } else if (it.blocked) {
      h += '<span class="btn btn-off btn-blocked" aria-disabled="true">' + esc(it.blocked) + '</span>';
    } else if (it.match_type && it.match_type !== '쿠팡없음') {
      h += '<span class="btn btn-off" aria-disabled="true">링크 준비중</span>';
    } else {
      h += '<p class="cta-note">쿠팡 판매 미확인 · 29CM에서 판매 중</p>';
    }
    if (it.ref_url) {
      h += '<a class="src" href="' + esc(it.ref_url) + '" target="_blank" rel="noopener">29CM 상품 페이지 ↗</a>';
    }
    return h;
  }

  // ---- links.json 적용 ----------------------------------------------------
  function applyLinks() {
    document.querySelectorAll('[data-item-id]').forEach(function (el) {
      var it = byId[el.getAttribute('data-item-id')];
      if (!it) return;
      var url = resolveUrl(it);
      el.setAttribute('data-has-url', url ? '1' : '0');
      var cta = el.querySelector('[data-cta]');
      if (cta) cta.innerHTML = ctaHtml(it, url);
      if (el.classList.contains('qrow')) {
        var a = el.querySelector('.qbtn');
        var off = el.querySelector('.qoff');
        if (url) {
          if (off) off.parentNode.removeChild(off);
          if (!a) {
            a = document.createElement('a');
            a.className = 'qbtn';
            a.target = '_blank';
            a.rel = 'sponsored nofollow noopener';
            a.textContent = '보기 →';
            el.appendChild(a);
          }
          a.href = url;
          a.hidden = false;
        } else {
          if (a) a.parentNode.removeChild(a);
          if (!off) {
            off = document.createElement('span');
            off.className = 'qoff';
            el.appendChild(off);
          }
          off.textContent = qOffLabel(it);
        }
      }
    });

    // 통계 갱신 (파트너스 링크 반영 후에도 정확하게)
    var usableAll = 0;
    data.days.forEach(function (d) {
      d.posts.forEach(function (p) {
        p.items.forEach(function (it) { if (resolveUrl(it)) usableAll++; });
      });
    });
    document.querySelectorAll('[data-stat-links="all"]').forEach(function (el) {
      el.textContent = String(usableAll);
    });
    data.days.forEach(function (d) {
      var n = 0;
      d.posts.forEach(function (p) {
        p.items.forEach(function (it) { if (resolveUrl(it)) n++; });
      });
      document.querySelectorAll('[data-stat-links="' + d.slug + '"]').forEach(function (el) {
        el.textContent = String(n);
      });
      document.querySelectorAll('[data-day-links="' + d.slug + '"]').forEach(function (el) {
        el.textContent = String(n);
      });
    });
    document.querySelectorAll('[data-post-count]').forEach(function (el) {
      var key = el.getAttribute('data-post-count');
      var hit = null;
      data.days.forEach(function (d) {
        d.posts.forEach(function (p) { if (p.key === key) hit = p; });
      });
      if (!hit) return;
      var u = 0;
      hit.items.forEach(function (it) { if (resolveUrl(it)) u++; });
      el.textContent = '쿠팡 링크 ' + u + ' / ' + hit.items.length + '종';
    });
  }

  // ---- 메인 검색 ----------------------------------------------------------
  function buildCatalog() {
    catalog = [];
    data.days.forEach(function (d) {
      d.posts.forEach(function (p) {
        p.items.forEach(function (it) {
          var hay = norm([
            it.brand, it.name, it.coupang_title, it.match_type, it.no,
            p.badge, p.title, p.sub, d.slug, d.date, d.label, d.weekday
          ].join(' '));
          catalog.push({
            item: it, key: p.key, badge: p.badge, title: p.title,
            slug: d.slug, dateLabel: d.label, hay: hay
          });
        });
      });
    });
  }

  function resultRow(rec) {
    var it = rec.item;
    var url = resolveUrl(it);
    var href = rec.slug + '/#post-' + rec.key;
    var price = '29CM ' + fmt(it.orig_price) + (it.coupang_price != null ? ' · 쿠팡 ' + fmt(it.coupang_price) : '');
    var right;
    if (url) {
      right = '<a class="qbtn" href="' + esc(url) + '" target="_blank" rel="sponsored nofollow noopener">보기 →</a>';
    } else {
      right = '<span class="qoff">' + esc(qOffLabel(it)) + '</span>';
    }
    var thumb = it.thumb
      ? '<img class="thumb" src="' + esc(ROOT + it.thumb) + '" alt="' + esc(it.brand + ' ' + it.name) + '"' +
        ' width="72" height="72" loading="lazy" decoding="async">'
      : '';
    return '<li class="res-row">' + thumb +
      '<a class="res-link" href="' + esc(href) + '">' +
        '<span class="res-meta">' + esc(rec.dateLabel) + ' · ' + esc(rec.badge) + ' · ' + esc(it.no) + '</span>' +
        '<span class="res-brand">' + esc(it.brand) + '</span>' +
        '<span class="res-name">' + esc(it.name) + '</span>' +
        '<span class="res-price">' + esc(price) + '</span>' +
      '</a>' + right + '</li>';
  }

  function applyIndex() {
    var term = norm(q ? q.value : '');
    // 쿠팡 링크가 없어도 모든 상품을 메인 카드에 그대로 노출한다.
    document.querySelectorAll('.qrow').forEach(function (row) { row.hidden = false; });
    if (!term) {
      if (results) results.hidden = true;
      if (daysBox) daysBox.hidden = false;
      if (qcount) qcount.textContent = '';
      return;
    }
    if (daysBox) daysBox.hidden = true;
    if (results) results.hidden = false;
    var hits = catalog.filter(function (rec) { return rec.hay.indexOf(term) !== -1; });
    if (resultsHead) resultsHead.textContent = '‘' + q.value.trim() + '’ 검색 결과 ' + hits.length + '개';
    if (resultsList) {
      resultsList.innerHTML = hits.length
        ? hits.slice(0, 50).map(resultRow).join('')
        : '<li class="empty">맞는 아이템이 없어요. 브랜드명이나 제품명 일부로 다시 검색해 보세요.</li>';
    }
    if (qcount) qcount.textContent = hits.length + '개';
  }

  // ---- 날짜 페이지 검색 ---------------------------------------------------
  function applyDateSearch() {
    var term = norm(q ? q.value : '');
    var total = 0, shown = 0;
    document.querySelectorAll('.post').forEach(function (post) {
      var vis = 0;
      post.querySelectorAll('.item').forEach(function (el) {
        total++;
        var hay = norm(el.getAttribute('data-search'));
        var hit = !term || hay.indexOf(term) !== -1;
        el.hidden = !hit;
        if (hit) vis++;
      });
      post.hidden = vis === 0;
      var none = post.querySelector('.post-empty');
      if (none) none.hidden = vis !== 0;
      shown += vis;
    });
    if (qcount) qcount.textContent = term ? (shown + ' / ' + total + '종') : '';
  }

  // ---- 메인 아코디언 (날짜 칩 → 해당 날짜 펼침 + 스크롤) -----------------
  function initAccordion() {
    if (PAGE !== 'index') return;
    var chips = document.querySelectorAll('.chip-date[data-jump]');
    var dayEls = document.querySelectorAll('details.day[data-date]');
    if (!chips.length || !dayEls.length) return;

    function dayOf(slug) {
      var hit = null;
      dayEls.forEach(function (d) {
        if (d.getAttribute('data-date') === slug) hit = d;
      });
      return hit;
    }
    function syncChips() {
      chips.forEach(function (c) {
        var d = dayOf(c.getAttribute('data-jump'));
        c.classList.toggle('is-active', !!(d && d.open));
      });
    }
    function openDay(d, scroll) {
      if (!d) return;
      d.open = true;
      if (!d.hasAttribute('open')) d.setAttribute('open', '');
      syncChips();
      if (!scroll) return;
      var y = d.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - 6;
      try { window.scrollTo({ top: y, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, y); }
    }

    chips.forEach(function (c) {
      c.addEventListener('click', function (ev) {
        var d = dayOf(c.getAttribute('data-jump'));
        if (!d) return; // 날짜 아코디언이 없으면 날짜 페이지로 그대로 이동
        ev.preventDefault();
        // 검색 중이면 검색을 비우고 날짜 목록으로 돌아간 뒤 펼친다
        if (q && q.value.trim()) {
          q.value = '';
          if (PAGE === 'date') applyDateSearch(); else applyIndex();
        }
        openDay(d, true);
      });
    });
    dayEls.forEach(function (d) {
      d.addEventListener('toggle', syncChips);
    });
    syncChips();
  }

  function onInput() {
    if (PAGE === 'date') applyDateSearch(); else applyIndex();
  }

  function init() {
    if (q) {
      q.addEventListener('input', onInput);
      q.addEventListener('search', onInput);
    }
    initAccordion();
    if (!window.fetch) return;
    fetch(ROOT + 'data/links.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('links.json ' + r.status);
        return r.json();
      })
      .then(function (json) {
        data = json;
        data.days.forEach(function (d) {
          d.posts.forEach(function (p) {
            p.items.forEach(function (it) { byId[String(it.id)] = it; });
          });
        });
        buildCatalog();
        applyLinks();
        onInput();
      })
      .catch(function (err) {
        // 정적 HTML(빌드 시점 링크)으로 그대로 동작한다.
        if (window.console) console.warn('links.json 로드 실패 — 정적 링크 사용:', err);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
