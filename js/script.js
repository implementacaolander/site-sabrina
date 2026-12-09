/* =========================================================
   Interações do site
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Revelar elementos ao rolar a página ---------- */
  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    Array.prototype.forEach.call(revealItems, function (el) { observer.observe(el); });

    // apos o carregamento das imagens as posicoes mudam: reavalia o que sobrou
    window.addEventListener('load', function () {
      Array.prototype.forEach.call(document.querySelectorAll('.reveal:not(.in)'), function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) { el.classList.add('in'); }
      });
    });
  } else {
    Array.prototype.forEach.call(revealItems, function (el) { el.classList.add('in'); });
  }

  /* ---------- Ano do rodapé ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = new Date().getFullYear();
  });

})();
