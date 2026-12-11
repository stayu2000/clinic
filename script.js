/* =====================================================================
   무척바른한의원 — 공통 스크립트
   헤더 스크롤 상태 / 모바일 메뉴 / FAQ 아코디언 / 스크롤 진행 바 /
   등장 애니메이션 · 숫자 카운트업 · 오늘의 진료시간
   ===================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var docEl = document.documentElement;

  /* ---- 헤더 스크롤 상태 + 상단 1px 진행 바 ---- */
  var header = document.getElementById('siteHeader');

  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  bar.appendChild(document.createElement('span'));
  document.body.appendChild(bar);

  var frameQueued = false;

  function onScrollFrame() {
    frameQueued = false;
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    var max = docEl.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
    docEl.style.setProperty('--sp', p.toFixed(4));
  }

  function requestFrame() {
    if (frameQueued) return;
    frameQueued = true;
    window.requestAnimationFrame(onScrollFrame);
  }

  onScrollFrame();
  window.addEventListener('scroll', requestFrame, { passive: true });
  window.addEventListener('resize', requestFrame);

  /* ---- 모바일 메뉴 ---- */
  var menuBtn = document.getElementById('menuBtn');
  var mobileNav = document.getElementById('mobileNav');

  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    }
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('menu-open'));
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980) setMenu(false);
    });
  }

  /* ---- FAQ 아코디언 ---- */
  function openItem(item) {
    if (!item) return;
    document.querySelectorAll('.faq-item.is-open').forEach(function (openItem) {
      openItem.classList.remove('is-open');
      var q = openItem.querySelector('.faq-q');
      var a = openItem.querySelector('.faq-a');
      if (q) q.setAttribute('aria-expanded', 'false');
      if (a) a.setAttribute('aria-hidden', 'true');
    });
    item.classList.add('is-open');
    var btn = item.querySelector('.faq-q');
    var body = item.querySelector('.faq-a');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (body) body.setAttribute('aria-hidden', 'false');
  }

  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('is-open');
      if (isOpen) {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        var body = item.querySelector('.faq-a');
        if (body) body.setAttribute('aria-hidden', 'true');
      } else {
        openItem(item);
      }
    });
  });

  /* ---- 주소에 붙은 FAQ 링크(#faq-3 등)로 들어오면 해당 문항 열기 ---- */
  function openFromHash() {
    var hash = window.location.hash;
    if (!hash || hash.indexOf('#faq-') !== 0) return;
    var target = document.querySelector(hash);
    if (target && target.classList.contains('faq-item')) {
      openItem(target);
      target.scrollIntoView({ block: 'center' });
    }
  }
  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  /* ---- 오늘의 진료시간 (요일 기준, 공휴일은 패널 안내 문구로 보완) ---- */
  var todayEl = document.querySelector('[data-today]');
  if (todayEl) {
    var now = new Date();
    var day = now.getDay();
    var dayNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
    var hours = day >= 1 && day <= 5 ? '09:30 – 20:00' : (day === 6 ? '09:30 – 14:00' : '휴진');
    var labelEl = document.createElement('span');
    labelEl.textContent = '오늘';
    var dayEl = document.createElement('b');
    dayEl.textContent = dayNames[day];
    var timeEl = document.createElement('em');
    timeEl.textContent = hours;
    todayEl.appendChild(labelEl);
    todayEl.appendChild(dayEl);
    todayEl.appendChild(timeEl);
    todayEl.hidden = false;
  }

  /* ---- 등장 애니메이션 (텍스트 · 1px 헤어라인) ---- */
  var revealItems = document.querySelectorAll('.reveal, [data-reveal], [data-rule]');

  function showAll() {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  if (!('IntersectionObserver' in window) || reduce) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  }

  /* ---- 숫자 카운트업 (예: 네이버 지도 리뷰 234) ---- */
  var counters = document.querySelectorAll('[data-count]');

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (!isFinite(target)) return;
    if (reduce) { el.textContent = String(target); return; }
    var duration = 1600;
    var started = null;
    function tick(ts) {
      if (started === null) started = ts;
      var p = Math.min((ts - started) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  if (counters.length && !reduce) {
    counters.forEach(function (el) { el.textContent = '0'; });
    if ('IntersectionObserver' in window) {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            countUp(entry.target);
            co.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { co.observe(el); });
    } else {
      counters.forEach(countUp);
    }
  }
})();
