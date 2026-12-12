/* AD Robotics brand layer (Brand Guidelines, Nov 2026)
   1. Graphic highlight elements: hand-drawn underlines and loops in the Human colours,
      drawn on when their word comes into view, and drawn again when the pointer comes close (Motion Principles).
   The emblem geometry below is used only by the loader's logo construction. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  var COL = { amber: '#D68649', sky: '#86AAC3', sage: '#87995E', terracotta: '#B4734F', white: '#FFFEFA' };
  var EASE = 'cubic-bezier(.65,0,.35,1)';           // confident and deliberate: no bounce, no hesitation

  function svgEl(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function f(n) { return Math.round(n * 10) / 10; }

  /* ---------- emblem geometry, reused by the frame device and the loader ---------- */
  // the arch: flat base with small corners, upright sides, wide curved top (the emblem's outer shape)
  function arch(x, y, w, h) {
    var r = Math.min(w, h) * 0.07, R = Math.min(w * 0.5, h * 0.62), V = Math.min(h * 0.58, R * 1.15);
    var L = x + R, Rt = x + w - R;
    return 'M' + f(x) + ' ' + f(y + h - r) + 'V' + f(y + V) +
      'C' + f(x) + ' ' + f(y + V * 0.3) + ' ' + f(x + R * 0.42) + ' ' + f(y) + ' ' + f(L) + ' ' + f(y) +
      'H' + f(Rt) +
      'C' + f(x + w - R * 0.45) + ' ' + f(y) + ' ' + f(x + w) + ' ' + f(y + V * 0.28) + ' ' + f(x + w) + ' ' + f(y + V) +
      'V' + f(y + h - r) + 'Q' + f(x + w) + ' ' + f(y + h) + ' ' + f(x + w - r) + ' ' + f(y + h) +
      'H' + f(x + r) + 'Q' + f(x) + ' ' + f(y + h) + ' ' + f(x) + ' ' + f(y + h - r) + 'Z';
  }
  // the D: straight back with small corners, long top, a broad curve that sweeps round and back along the base
  function dee(x, y, w, h) {
    var r = Math.min(w, h) * 0.08, Rd = Math.min(w * 0.58, h * 0.6);
    var top = x + w - Rd, mid = y + h * 0.56, end = Math.max(x + r * 2, x + w - Rd * (1.05 + 0.35 * Math.min(1, h / w)));
    return 'M' + f(x + r) + ' ' + f(y) + 'H' + f(top) +
      'C' + f(top + Rd * 0.62) + ' ' + f(y) + ' ' + f(x + w) + ' ' + f(y + h * 0.22) + ' ' + f(x + w) + ' ' + f(mid) +
      'C' + f(x + w) + ' ' + f(y + h * 0.9) + ' ' + f(end + (x + w - end) * 0.45) + ' ' + f(y + h) + ' ' + f(end) + ' ' + f(y + h) +
      'H' + f(x + r) + 'Q' + f(x) + ' ' + f(y + h) + ' ' + f(x) + ' ' + f(y + h - r) +
      'V' + f(y + r) + 'Q' + f(x) + ' ' + f(y) + ' ' + f(x + r) + ' ' + f(y) + 'Z';
  }
  window.ADRShapes = { arch: arch, dee: dee };

  /* ---------- draw-on helper ---------- */
  function prime(p) { var L = p.getTotalLength(); p.style.strokeDasharray = L + ' ' + L; p.style.strokeDashoffset = reduce ? 0 : L; return L; }
  function draw(p, dur, delay) {
    if (reduce) { p.style.strokeDashoffset = 0; return; }
    p.style.transition = 'stroke-dashoffset ' + dur + 'ms ' + EASE + ' ' + (delay || 0) + 'ms';
    requestAnimationFrame(function () { requestAnimationFrame(function () { p.style.strokeDashoffset = 0; }); });
  }
  function whenSeen(el, fn, thr) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); fn(); } }); }, { threshold: thr || 0.5 });
    io.observe(el);
  }
  function afterLoader(fn) {                     // the hero waits for the loader to clear
    var root = document.documentElement;
    if (!root.classList.contains('ld-lock')) { fn(); return; }
    var mo = new MutationObserver(function () { if (!root.classList.contains('ld-lock')) { mo.disconnect(); fn(); } });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- graphic highlight elements (slide 119) ----------
     The drawings are the guideline's own artwork, traced 1:1 from slide 119 (three underlines, two loops, one spiral).
     They are only scaled to the word they annotate, never redrawn. Each is drawn on once, at the pace of a hand. */
  var HLS = {"u1": {"vb": "0 0 203 43", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M1.5,28.97C63.41,9.44,129.41.13,195.12,1.66c-6.81,1.95-13.62,3.9-20.42,5.85\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M34.46,41.5c54.04-15.72,110.29-25.46,167.04-28.91\"/>", "src": "Asset 15.svg"}, "u2": {"vb": "0 0 203 63", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.4,46.43c-1.97-.67-3.93-1.34-5.9-2.01C49.44,31.71,97.39,18.99,145.33,6.27\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M14.44,61.5C74.02,34.11,136.99,13.91,201.5,1.5\"/>", "src": "Asset 17.svg"}, "u3": {"vb": "0 0 203 33", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M1.5,31.5C53.68,11.11,109.68.89,165.58,1.53c-39.17,6.65-78.35,13.31-117.52,19.96,50.73-8.23,102.08-12.49,153.45-12.74\"/>", "src": "Asset 20.svg"}, "u4": {"vb": "0 0 203 53", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.82,46.11c-4.11-.66-8.21-1.32-12.32-1.98C68.17,29.92,134.83,15.71,201.5,1.5c-2.67.27-5.34.53-8.01.8\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M35.7,51.5c52.43-11.57,104.85-23.14,157.28-34.71\"/>", "src": "Asset 16.svg"}, "u5": {"vb": "0 0 203 53", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M1.5,51.5c62.63-18.24,127.17-30.83,192.41-37.53\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M11.81,39.03C75.04,26.52,138.27,14.01,201.5,1.5\"/>", "src": "Asset 18.svg"}, "u6": {"vb": "0 0 203 28", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M60.77,26.5c8.03-1.94,16.05-3.88,24.08-5.82-27.78.77-55.57,1.53-83.35,2.3C68.17,15.82,134.83,8.66,201.5,1.5\"/>", "src": "Asset 19.svg"}, "e1": {"vb": "0 0 403 153", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M80.47,13.09C166.87-7.78,393.01-5.42,401.26,61.93c8.25,67.35-202.62,119.1-346.83,70.45C-89.77,83.74,76.42-26.47,362.4,13.87\"/>", "src": "Asset 12.svg"}, "e2": {"vb": "0 0 403 183", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M167.09,14.42c61.88-2.92,223.31,16.52,234.07,93.31,10.76,76.79-236.76,101.09-356.48,36.94C-75.05,80.51,68.89-36.12,296.23,13.45\"/>", "src": "Asset 13.svg"}, "e3": {"vb": "0 0 403 203", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M112.46,23.22c26.74-6.47,56.89-10.07,88.79-9.99,46,.11,88.39,7.86,122.21,20.78,47.4,18.11,77.95,37.87,78.04,69.59.15,54.34-89.27,98.18-199.72,97.9C91.32,201.23,1.65,156.95,1.5,102.6,1.39,63.95,46.58,27.42,112.42,11.49c26.74-6.47,56.89-10.07,88.79-9.99,46,.11,88.39,7.86,122.21,20.78\"/>", "src": "Asset 11.svg"}, "s1": {"vb": "0 0 483 803", "t": "stroke", "g": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M415.51,692.82c-94.76,69.34-367.17,153.55-405.89,41.79-38.73-111.76,192.21-282.39,386.09-255.61,193.88,26.78,41.59,279.78-318.88,322.5\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M394.72,437.93c14.76-9.31,55.12-37.61,66.26-86.85,2.48-10.94,6.34-28-.32-46.44-13.31-36.83-57.84-51.76-78.99-56.63-54.24-12.48-119.68-8.28-194.16,21.6C59.89,320.81-20.92,417.95,7.02,486.6c27.94,68.65,154.05,82.8,281.67,31.61,78.13-31.34,162.42-81.44,186.49-155.17,12.11-37.1,3.46-60,1.51-64.82-17.54-43.42-71.14-55.04-78.99-56.62\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M96.03,106.9c27.74-21.21,60.95-40.55,98.13-56.22,53.61-22.59,107.02-33.97,153.17-34.72,64.68-1.05,110.61,8.27,127.34,47.4,28.68,67.06-52.43,165.4-181.16,219.64-128.73,54.24-256.33,43.85-285.01-23.21-20.39-47.69,13.05-115.15,81.35-167.37,27.74-21.21,60.95-40.55,98.13-56.22C241.58,13.63,294.99,2.25,341.14,1.5\"/>", "src": "Asset 14.svg"}};   // exact paths from ADR Brand Assets / AD_GRAPHIC HIGHLIGHT ELEMENTS (Asset 11–20)
  var ALIAS = { underline: 'u1', circle: 'e1' };
  function buildHL(el) {
    var key = el.getAttribute('data-hl'); key = ALIAS[key] || key; var S = HLS[key] || HLS.u1;
    var col = COL[el.getAttribute('data-hl-c')] || COL.amber, under = key.charAt(0) === 'u';
    var host = el.closest('.w') ? el.closest('.ln') : el;          // hero words sit in clipped masks: hang the mark on the line instead
    host.classList.add('hl-host');
    var vb = S.vb.split(' ').map(Number), ar = vb[3] / vb[2];
    var svg = svgEl('svg', { viewBox: S.vb, preserveAspectRatio: 'xMidYMid meet', 'class': 'hl-svg hl-' + S.t, 'aria-hidden': 'true' });
    svg.style.color = col; svg.innerHTML = S.g; host.appendChild(svg);
    var fs = parseFloat(getComputedStyle(el).fontSize) || 16, paths = [].slice.call(svg.querySelectorAll('path'));
    var strokePx = Math.max(1.4, Math.min(3, fs / 28));
    var bold = parseFloat(el.getAttribute('data-hl-bold')); if (bold && S.t === 'stroke') strokePx *= bold;       // optional heavier line for small text over imagery
    if (bold && S.t === 'fill') paths.forEach(function (p) { p.style.stroke = 'currentColor'; p.style.strokeWidth = bold + 'px'; p.setAttribute('vector-effect', 'non-scaling-stroke'); p.style.strokeLinejoin = 'round'; });
    function setStroke() {                              // stroke width in the drawing's own units, so dash lengths stay true
      if (S.t !== 'stroke') return;
      paths.forEach(function (p) { var m = p.getCTM(); var sc = m ? Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) : 1; p.style.strokeWidth = (strokePx / (sc || 1)).toFixed(3); });
    }
    function place() {
      var x = 0, w = el.offsetWidth, h = el.offsetHeight, top0 = 0;
      if (host !== el) { var hr = host.getBoundingClientRect(), er = el.getBoundingClientRect(); x = er.left - hr.left; w = er.width; h = er.height; top0 = er.top - hr.top;
        /* website: the word may still be rising in its mask when the mark is placed; measure where it will rest */
        try { var tf = getComputedStyle(el).transform; if (tf && tf !== 'none') { var mt = new DOMMatrix(tf); x -= mt.m41; top0 -= mt.m42; } } catch (err) {} }
      var k = parseFloat(el.getAttribute('data-hl-w')) || (under ? 1.12 : 1.2), sw = w * k, sh = sw * ar;
      // keep the drawing's proportions, but never let an underline hang into the text below: cap its height
      var cap = under ? fs * 1.2 : 1e9;      // underlines run the full width of the phrase; loops wrap the whole word
      if (sh > cap) { sh = cap; sw = sh / ar; }
      var hf = parseFloat(el.getAttribute('data-hl-h'));      // optional flatter mark that sits close under the word
      if (hf) { sw = w * k; sh = fs * hf; svg.setAttribute('preserveAspectRatio', 'none'); }
      svg.style.width = f(sw) + 'px'; svg.style.height = f(sh) + 'px';
      var ox = parseFloat(el.getAttribute('data-hl-x')), oy = parseFloat(el.getAttribute('data-hl-y'));   // optional fine placement
      svg.style.left = f(under ? x + w * (isNaN(ox) ? -0.02 : ox) : x - (sw - w) / 2) + 'px';
      svg.style.top = f(top0 + (under ? h * (!isNaN(oy) ? oy : hf ? 0.9 : 0.82) : h / 2 - sh / 2)) + 'px';
      setStroke();
    }
    place(); addEventListener('resize', place);
    // hand-drawn reveal: strokes draw along their length, the filled underlines wipe in the direction they were drawn
    var busy = false, shown = false, near = false;
    function hide() {
      if (S.t === 'stroke') paths.forEach(function (p) { p.style.transition = 'none'; prime(p); });
      else { svg.style.transition = 'none'; svg.style.clipPath = 'inset(-20% 100% -20% 0)'; }
    }
    function go() {
      if (busy || reduce) return; busy = true; shown = true; place();
      if (S.t === 'stroke') paths.forEach(function (p) { draw(p, 1500, 0); });
      else { requestAnimationFrame(function () { requestAnimationFrame(function () { svg.style.transition = 'clip-path 1100ms ' + EASE; svg.style.clipPath = 'inset(-20% -2% -20% 0)'; }); }); }
      setTimeout(function () { busy = false; }, 1600);
    }
    function replay() {                                 // lift the pen, then draw the mark again
      if (busy || reduce) return;
      hide(); requestAnimationFrame(function () { requestAnimationFrame(go); });
    }
    if (!reduce) hide();
    var start = el.closest('.hero2') ? function (fn) { afterLoader(function () { var w = el.closest('.hero2').querySelector('.wi'), a = w && w.getAnimations && w.getAnimations()[0]; setTimeout(fn, a ? Math.max(0, 200 - (Number(a.currentTime) || 0)) : 0); })   /* website: the stroke starts 0.2s into the headline's own animation (1.5s after this script ran, in the build), so it is drawn as the text lands instead of trailing it */; } : function (fn) { whenSeen(el, function () { setTimeout(fn, 300); }, 0.9); };
    start(function () {
      go();
      // replay when the word comes back into view
      if ('IntersectionObserver' in window) {
        var out = false;
        new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) out = true; else if (out && e.intersectionRatio > 0.8) { out = false; replay(); } }); }, { threshold: [0, 0.85] }).observe(el);
      }
    });
    // replay when the pointer comes close to the word, or on tap
    HLX.push(function (mx, my) {
      if (!shown) return;
      var r = el.getBoundingClientRect(), pad = 48;
      var inside = mx > r.left - pad && mx < r.right + pad && my > r.top - pad && my < r.bottom + pad;
      if (inside && !near) replay();
      near = inside;
    });
    el.addEventListener('click', function () { if (shown) replay(); });
  }
  var HLX = [], mq = 0, mx = -1e4, my = -1e4;
  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return; mx = e.clientX; my = e.clientY;
    if (!mq) mq = requestAnimationFrame(function () { mq = 0; for (var i = 0; i < HLX.length; i++) HLX[i](mx, my); });
  }, { passive: true });

  /* menu: a small dot marks the item you picked (1 Dec feedback: dots, not strokes): the one you click, or the page you arrived on.
     A link in a dropdown marks its parent item. */
  var navA = [].slice.call(document.querySelectorAll('.nav-item > a'));
  function pick(a) { navA.forEach(function (b) { b.classList.toggle('is-picked', b === a); }); }
  navA.forEach(function (a) { a.addEventListener('click', function () { pick(a); }); });
  [].forEach.call(document.querySelectorAll('.nav-dd a'), function (a) {
    a.addEventListener('click', function () { var top = a.closest('.nav-item').querySelector(':scope > a'); pick(top); a.closest('.nav-item').classList.add('dd-shut'); setTimeout(function () { a.closest('.nav-item').classList.remove('dd-shut'); }, 600); });
  });
  (function () {
    // website: the page being viewed is marked by the server (aria-current on its menu link, Chrome.tsx), not read from the file name
    var h = location.hash;
    var all = [].slice.call(document.querySelectorAll('.nav-links a'));
    var hit = all.filter(function (a) { var href = a.getAttribute('href') || ''; return (h && href.slice(-h.length) === h) || a.getAttribute('aria-current') === 'true'; })[0];
    if (hit && hit.closest('.nav-dd')) hit = hit.closest('.nav-item').querySelector(':scope > a');
    if (hit) setTimeout(function () { pick(hit); }, 600);
  })();

  /* menu box: keep the frosted box only over photos and films; on the plain black background drop it */
  (function () {
    var nav = document.getElementById('nav'), links = document.querySelector('.nav-links'); if (!nav || !links) return;
    var q = 0;
    function check() {
      q = 0; var r = links.getBoundingClientRect(), y = r.top + r.height / 2, xs = [r.left + 4, r.left + r.width / 2, r.right - 4], media = false;
      for (var i = 0; i < xs.length && !media; i++) {
        var els = document.elementsFromPoint(xs[i], y);
        for (var j = 0; j < els.length; j++) {
          var e = els[j]; if (nav.contains(e) || e.id === 'brand' || (e.closest && e.closest('#brand'))) continue;
          if (/^(IMG|VIDEO|CANVAS|PICTURE)$/.test(e.tagName) || (e.closest && e.closest('.hero2,.sv-card,.cp-stage,.nw-media,.prod-media,.ab-reel,.pc2-media'))) { media = true; break; }
          var bg = getComputedStyle(e).backgroundImage; if (bg && bg !== 'none' && /url\(/.test(bg)) { media = true; break; }
        }
      }
      if (document.documentElement.classList.contains('nav-plain') !== !media) document.documentElement.classList.toggle('nav-plain', !media);
    }
    // hit-testing forces layout, so not every frame: at most every 180ms while scrolling, plus once when scrolling stops
    var lastRun = 0, endT = 0;
    function ask() {
      clearTimeout(endT); endT = setTimeout(check, 140);
      var now = performance.now(); if (now - lastRun < 180 || q) return;
      lastRun = now; q = requestAnimationFrame(check);
    }
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); setTimeout(check, 300);
  })();

  function init() { [].forEach.call(document.querySelectorAll('[data-hl]'), buildHL); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init); else addEventListener('load', init);
})();
