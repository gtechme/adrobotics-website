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
  var HLS = {"u1":{"vb":"642.7 387.5 304.6 75.3","t":"fill","g":"<path fill=\"currentColor\" d=\"M 647.04 438.68 C 664.95 432.30 683.09 426.57 701.42 421.5 C 719.67 416.44 738.10 412.05 756.67 408.31 C 775.36 404.55 794.19 401.45 813.12 399.05 C 831.90 396.66 850.77 394.95 869.68 393.91 C 888.67 392.87 907.69 392.50 926.70 392.83 C 929.06 392.87 931.42 392.93 933.77 392.99 C 933.67 392.25 933.57 391.51 933.48 390.78 C 923.38 394.05 913.29 397.31 903.20 400.58 C 901.82 401.02 902.41 403.19 903.80 402.75 C 913.89 399.48 923.98 396.21 934.07 392.95 C 935.27 392.56 935.07 390.77 933.77 390.74 C 914.76 390.25 895.74 390.43 876.74 391.30 C 857.67 392.18 838.63 393.75 819.67 396 C 800.84 398.23 782.09 401.12 763.47 404.69 C 744.72 408.28 726.09 412.54 707.64 417.47 C 689.27 422.38 671.08 427.95 653.11 434.17 C 650.88 434.94 648.66 435.72 646.44 436.51 C 645.08 437 645.67 439.17 647.04 438.68 \"/><path fill=\"currentColor\" d=\"M 695.91 459.66 C 711.51 454.54 727.23 449.79 743.06 445.43 C 758.88 441.07 774.82 437.08 790.84 433.5 C 806.86 429.90 822.97 426.70 839.14 423.88 C 855.37 421.06 871.67 418.63 888.03 416.60 C 904.32 414.58 920.66 412.96 937.04 411.73 C 939.10 411.57 941.17 411.42 943.24 411.28 C 944.67 411.18 944.69 408.93 943.24 409.03 C 926.78 410.17 910.35 411.70 893.96 413.63 C 877.64 415.56 861.36 417.88 845.14 420.59 C 828.87 423.31 812.66 426.42 796.54 429.93 C 780.50 433.42 764.54 437.30 748.69 441.56 C 732.75 445.84 716.92 450.51 701.22 455.57 C 699.25 456.21 697.28 456.85 695.31 457.49 C 693.94 457.94 694.53 460.12 695.91 459.66 \"/>"},"u2":{"vb":"653.9 531.7 282.1 95.2","t":"fill","g":"<path fill=\"currentColor\" d=\"M 658.33 585.97 C 690.53 579.58 722.74 573.20 754.94 566.81 C 787.14 560.42 819.34 554.04 851.55 547.65 C 869.69 544.05 887.84 540.45 905.98 536.85 C 907.40 536.57 906.80 534.41 905.38 534.69 C 873.18 541.07 840.98 547.46 808.78 553.85 C 776.57 560.23 744.37 566.62 712.17 573.01 C 694.02 576.60 675.88 580.21 657.73 583.80 C 656.31 584.08 656.91 586.25 658.33 585.97 \"/><path fill=\"currentColor\" d=\"M 660.30 623.75 C 677.32 616.57 694.51 609.76 711.83 603.35 C 729.17 596.93 746.64 590.90 764.23 585.26 C 781.83 579.62 799.55 574.37 817.39 569.51 C 835.21 564.66 853.15 560.21 871.18 556.15 C 889.21 552.09 907.33 548.44 925.52 545.19 C 927.76 544.79 930.01 544.39 932.26 544.00 C 933.68 543.76 933.08 541.59 931.66 541.83 C 913.45 544.99 895.31 548.54 877.26 552.5 C 859.21 556.45 841.25 560.81 823.39 565.57 C 805.53 570.32 787.78 575.48 770.16 581.02 C 752.53 586.56 735.03 592.5 717.66 598.82 C 700.30 605.14 683.07 611.85 666.01 618.94 C 663.90 619.81 661.80 620.69 659.70 621.58 C 658.38 622.13 658.96 624.31 660.30 623.75 \"/>"},"u3":{"vb":"632.3 673.8 298.6 51.1","t":"fill","g":"<path fill=\"currentColor\" d=\"M 636.67 721.88 C 651.42 716.22 666.38 711.10 681.50 706.54 C 696.63 701.98 711.92 697.98 727.34 694.55 C 742.76 691.11 758.31 688.24 773.94 685.93 C 789.70 683.61 805.55 681.89 821.44 680.75 C 837.19 679.61 852.99 679.06 868.79 679.09 C 870.75 679.09 872.70 679.11 874.66 679.13 C 874.55 678.39 874.46 677.66 874.35 676.92 C 852.14 680.63 829.92 684.34 807.71 688.05 C 785.5 691.76 763.28 695.47 741.06 699.18 C 728.60 701.26 716.14 703.34 703.68 705.42 C 702.25 705.66 702.87 707.82 704.28 707.59 C 733.07 703.01 761.99 699.28 791 696.43 C 819.94 693.58 848.97 691.60 878.03 690.49 C 894.29 689.87 910.55 689.52 926.82 689.44 C 928.27 689.43 928.27 687.18 926.82 687.19 C 897.57 687.33 868.33 688.35 839.14 690.25 C 810.12 692.14 781.16 694.89 752.30 698.51 C 736.05 700.54 719.85 702.85 703.68 705.42 C 703.88 706.14 704.08 706.87 704.28 707.59 C 726.5 703.88 748.71 700.17 770.92 696.46 C 793.14 692.75 815.36 689.04 837.57 685.33 C 850.03 683.25 862.49 681.17 874.95 679.09 C 876.23 678.87 875.89 676.89 874.66 676.88 C 858.78 676.71 842.90 677.11 827.05 678.11 C 811.26 679.11 795.51 680.69 779.84 682.84 C 764.11 685 748.46 687.73 732.93 691.03 C 717.41 694.33 702.00 698.21 686.75 702.64 C 671.51 707.08 656.43 712.08 641.56 717.63 C 639.73 718.32 637.90 719.01 636.08 719.71 C 634.74 720.22 635.32 722.40 636.67 721.88 \"/>"},"e1":{"vb":"1139.5 364.8 383.1 149.3","t":"stroke","g":"<path fill=\"none\" stroke=\"currentColor\" d=\"M -0.00 -0.00 C 81.44 19.94 294.60 17.68 302.38 -46.66 C 310.17 -111.02 111.38 -160.47 -24.54 -113.98 C -160.47 -67.50 -3.81 37.80 265.74 -0.73 \" transform=\"matrix(1, 0, 0, -1, 1216.91, 378.92)\"/>"},"e2":{"vb":"1132.7 558.7 398.5 212.2","t":"stroke","g":"<path fill=\"none\" stroke=\"currentColor\" d=\"M -0.00 -0.00 C 58.68 2.84 211.78 -16.13 221.99 -91.11 C 232.19 -166.09 -2.55 -189.82 -116.09 -127.18 C -229.64 -64.53 -93.13 49.35 122.47 0.94 \" transform=\"matrix(0.99, -0.08, -0.08, -0.99, 1293.27, 592.38)\"/>"},"s1":{"vb":"1733.6 311.1 284.4 191.6","t":"stroke","g":"<path fill=\"none\" stroke=\"currentColor\" d=\"M 0.00 0.00 C 26.83 20.66 58.95 39.51 94.91 54.78 C 146.77 76.79 198.43 87.88 243.08 88.60 C 305.64 89.63 350.07 80.55 366.26 42.41 C 393.99 -22.92 315.53 -118.75 191.01 -171.61 C 66.49 -224.46 -56.93 -214.33 -84.67 -148.99 C -104.40 -102.52 -72.05 -36.78 -5.98 14.09 C 20.84 34.76 52.97 53.61 88.93 68.87 C 140.79 90.89 192.45 101.97 237.09 102.70 \" transform=\"matrix(0.60, 0, 0, -0.60, 1791.03, 375.95)\"/>"}};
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
    var strokePx = Math.max(1.1, Math.min(2.2, fs / 40));
    var bold = parseFloat(el.getAttribute('data-hl-bold'));       // optional heavier line for small text over imagery
    if (bold && S.t === 'fill') paths.forEach(function (p) { p.style.stroke = 'currentColor'; p.style.strokeWidth = bold + 'px'; p.setAttribute('vector-effect', 'non-scaling-stroke'); p.style.strokeLinejoin = 'round'; });
    function setStroke() {                              // stroke width in the drawing's own units, so dash lengths stay true
      if (S.t !== 'stroke') return;
      paths.forEach(function (p) { var m = p.getCTM(); var sc = m ? Math.sqrt(m.a * m.a + m.b * m.b) : 1; p.style.strokeWidth = (strokePx / (sc || 1)).toFixed(3); });
    }
    function place() {
      var x = 0, w = el.offsetWidth, h = el.offsetHeight, top0 = 0;
      if (host !== el) { var hr = host.getBoundingClientRect(), er = el.getBoundingClientRect(); x = er.left - hr.left; w = er.width; h = er.height; top0 = er.top - hr.top; }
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
    var start = el.closest('.hero2') ? function (fn) { afterLoader(function () { setTimeout(fn, 1500); }); } : function (fn) { whenSeen(el, function () { setTimeout(fn, 300); }, 0.9); };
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

  /* menu: the guideline underline marks the item you picked: the one you click, or the page you arrived on */
  var navA = [].slice.call(document.querySelectorAll('.nav-links a'));
  function pick(a) { navA.forEach(function (b) { b.classList.toggle('is-picked', b === a); }); }
  navA.forEach(function (a) { a.addEventListener('click', function () { pick(a); }); });
  (function () {
    var h = location.hash, onAbout = /about(\.html)?\/?$/.test(location.pathname) || document.body.classList.contains('about');
    var hit = navA.filter(function (a) { var href = a.getAttribute('href') || ''; return (h && href.slice(-h.length) === h) || (onAbout && /about(\.html)?\/?$/.test(href)); })[0];
    if (hit) setTimeout(function () { pick(hit); }, 600);
  })();

  /* menu box: keep the frosted box only over photos, films and the embedded job listing; on the plain black background drop it */
  (function () {
    var nav = document.getElementById('nav'), links = document.querySelector('.nav-links'); if (!nav || !links) return;
    var q = 0;
    function check() {
      q = 0; var r = links.getBoundingClientRect(), y = r.top + r.height / 2, xs = [r.left + 4, r.left + r.width / 2, r.right - 4], media = false;
      for (var i = 0; i < xs.length && !media; i++) {
        var els = document.elementsFromPoint(xs[i], y);
        for (var j = 0; j < els.length; j++) {
          var e = els[j]; if (nav.contains(e) || e.id === 'brand' || (e.closest && e.closest('#brand'))) continue;
          if (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME)$/.test(e.tagName) || (e.closest && e.closest('.hero2,.sv-card,.cp-stage,.nw-media,.prod-media,.ab-reel,.pc2-media,.ab-fig,.jb-embed'))) { media = true; break; }
          var bg = getComputedStyle(e).backgroundImage; if (bg && bg !== 'none' && /url\(/.test(bg)) { media = true; break; }
        }
      }
      document.documentElement.classList.toggle('nav-plain', !media);
    }
    // hit-testing the page under the menu is costly, so while scrolling it runs every 150ms rather than on every frame
    var last = 0, tm = 0;
    function ask() { if (tm) return; tm = setTimeout(function () { tm = 0; last = performance.now(); check(); }, Math.max(0, 150 - (performance.now() - last))); }
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); setTimeout(check, 300); setInterval(ask, 1200);
  })();

  function init() { [].forEach.call(document.querySelectorAll('[data-hl]'), buildHL); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init); else addEventListener('load', init);
})();
