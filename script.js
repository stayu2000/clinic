/* =====================================================================
   무척바른한의원 — 공통 스크립트
   헤더 스크롤 상태 / 모바일 메뉴 / FAQ 아코디언 / 등장 애니메이션
   ===================================================================== */
(function () {
  'use strict';

  /* ---- 헤더 스크롤 상태 ---- */
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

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

  /* ---- 등장 애니메이션 ---- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
