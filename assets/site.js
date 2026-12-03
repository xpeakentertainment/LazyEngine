(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // mobile menu
  var menu = $('.menu'), links = $('.links');
  if (menu && links) menu.addEventListener('click', function () { var o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o ? 'true' : 'false'); });

  // stars + clouds + coins decorations
  $$('.stars').forEach(function (box) {
    var n = +box.getAttribute('data-n') || 70, html = '';
    for (var i = 0; i < n; i++) {
      var s = Math.random() < 0.15 ? 4 : (Math.random() < 0.5 ? 2 : 3);
      html += '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;top:' + (Math.random() * 85).toFixed(2) + '%;width:' + s + 'px;height:' + s + 'px;animation-delay:' + (Math.random() * 3).toFixed(2) + 's;animation-duration:' + (2 + Math.random() * 3).toFixed(2) + 's"></i>';
    }
    box.innerHTML = html;
  });

  // language suggestion
  try {
    var bar = $('.langbar'), cur = document.documentElement.lang;
    var want = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (bar && want !== cur && (want === 'es' || cur === 'es') && !localStorage.getItem('le-lang-dismiss')) {
      if ((want === 'es') !== (cur === 'es')) bar.style.display = 'block';
      var x = $('button', bar); if (x) x.addEventListener('click', function () { bar.style.display = 'none'; try { localStorage.setItem('le-lang-dismiss', '1'); } catch (e) {} });
    }
  } catch (e) {}

  // tabs (screenshots, code)
  $$('[data-tabs]').forEach(function (group) {
    var btns = $$('[role=tab]', group), panels = $$('[role=tabpanel]', group);
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () {
        btns.forEach(function (x, j) { x.setAttribute('aria-selected', j === i ? 'true' : 'false'); x.tabIndex = j === i ? 0 : -1; });
        panels.forEach(function (p, j) { p.hidden = j !== i; });
      });
      b.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!k) return;
        var n = btns[(i + k + btns.length) % btns.length]; n.focus(); n.click();
      });
    });
  });

  // play modal
  var modal = $('#play');
  if (modal) {
    var frame = $('iframe', modal), title = $('#playTitle', modal);
    var open = function (src, name) { frame.src = src; title.textContent = name; modal.classList.add('on'); document.body.style.overflow = 'hidden'; setTimeout(function () { try { frame.focus(); } catch (e) {} }, 300); };
    var close = function () { modal.classList.remove('on'); frame.src = 'about:blank'; document.body.style.overflow = ''; };
    $$('[data-play]').forEach(function (a) { a.addEventListener('click', function (e) { if (window.innerWidth < 720) return; e.preventDefault(); open(a.getAttribute('href'), a.getAttribute('data-play')); }); });
    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', close); });
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('on') && !document.pointerLockElement) close(); });
    var fs = $('[data-fs]', modal); if (fs) fs.addEventListener('click', function () { if (frame.requestFullscreen) frame.requestFullscreen(); });
  }

  // reveal on scroll
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -60px 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else $$('.reveal').forEach(function (el) { el.classList.add('in'); });

  // copy hash
  $$('[data-copy]').forEach(function (b) { b.addEventListener('click', function () { try { navigator.clipboard.writeText(b.getAttribute('data-copy')); var t = b.textContent; b.textContent = b.getAttribute('data-done') || '✓'; setTimeout(function () { b.textContent = t; }, 1400); } catch (e) {} }); });
})();
