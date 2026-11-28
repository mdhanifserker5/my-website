/* Md. Shomon Mia — interactions */

(function () {
  'use strict';

  var dob = new Date(2009, 2, 20); // 20 March 2009

  /* ---- age ---- */
  function ageOn(birth, now) {
    var age = now.getFullYear() - birth.getFullYear();
    var m = now.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
    return age;
  }
  var chip = document.getElementById('ageChip');
  if (chip) {
    chip.innerHTML = 'Age <b>' + ageOn(dob, new Date()) + '</b>';
  }

  /* ---- footer year ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---- mobile nav ---- */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- active nav link ---- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var targets = links
    .map(function (a) {
      var id = a.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      return el ? { link: a, el: el } : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && targets.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (l) { l.classList.remove('active'); });
          var hit = targets.filter(function (t) { return t.el === entry.target; })[0];
          if (hit) hit.link.classList.add('active');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach(function (t) { spy.observe(t.el); });
  }

  /* ---- document lightbox ---- */
  var lb = document.getElementById('lightbox');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = document.getElementById('lbImg');
    var lbCap = document.getElementById('lbCap');
    var shots = Array.prototype.slice.call(document.querySelectorAll('.doc-shot'));
    shots.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var full = btn.getAttribute('data-full');
        var label = btn.getAttribute('data-label') || '';
        if (!full) return;
        lbImg.src = full;
        lbImg.alt = label;
        if (lbCap) lbCap.textContent = label;
        lb.showModal();
      });
    });
    lb.addEventListener('click', function (e) {
      if (e.target === lb) lb.close();
    });
    var lbClose = lb.querySelector('.lb-close');
    if (lbClose) lbClose.addEventListener('click', function () { lb.close(); });
    lb.addEventListener('close', function () { lbImg.removeAttribute('src'); });
  }

  /* ---- scroll reveal ---- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          setTimeout(function () {
            el.classList.add('in');
          }, Math.min(i * 70, 280));
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
