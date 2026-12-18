/* AD Robotics · dark demo · v2 behaviour.
   Replaces the pinned scroll engine: content is reached by clicking, not by
   scrubbing through long scroll stories. Shared by index.html and about.html;
   every block checks its elements exist before running. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var Q = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function seg(v, a, b) { return clamp((v - a) / (b - a)); }
  function eio(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function eo(t) { return 1 - Math.pow(1 - t, 3); }

  /* ---------- films: play / stop. On phones and tablets a film that stays stopped gives back its decoded
     frames (the source is detached and restored on the next play), so seven HD loops never sit in memory
     at once. iOS Safari reloads the tab, showing a black screen, when the page holds too much video. ---------- */
  var LITE = matchMedia('(hover: none), (max-width: 900px)').matches;
  function filmPlay(v) {
    if (!v) return;
    clearTimeout(v.__free);
    if (v.__src && !v.getAttribute('src')) { v.src = v.__src; }
    v.muted = true; v.preload = 'auto'; v.__played = true;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  function filmWarm(v) {                            // start downloading a film before it is needed, without playing it
    if (!v) return;
    if (v.__src && !v.getAttribute('src')) { v.src = v.__src; }
    if (v.preload !== 'auto') { v.preload = 'auto'; if (v.readyState === 0) { try { v.load(); } catch (e) {} } }
  }
  /* A Solutions video comes in over its photo (website change, 12 Dec, client request). With "Video starts at" set
     (#t=seconds on its address) the video is held still on that moment, which is the photo's own frame, while it fades
     in, and only then starts to move: the hand-over cannot be seen. It is played for an instant first, because phones
     show no frame of a video that has never played. Every return to the banner starts from that moment again.
     Without a start time it plays as it fades, as in the design build. */
  var filmFade = matchMedia('(hover: none), (max-width: 900px)').matches ? 350 : 500;   // the fade in brand.css, plus a little
  function filmEnter(v, wanted, live) {
    var m = /#t=([\d.]+)/.exec(v.getAttribute('src') || v.__src || '');
    clearTimeout(v.__hold);
    if (!m) { filmPlay(v); if (!v.paused && v.readyState > 2) live(); else v.addEventListener('playing', live, { once: true }); return; }
    var t = +m[1];
    var go = function () { live(); v.__hold = setTimeout(function () { if (wanted()) filmPlay(v); }, filmFade); };
    var hold = function () {
      if (!wanted()) return;
      v.pause();
      if (Math.abs(v.currentTime - t) > 0.001) { v.addEventListener('seeked', go, { once: true }); v.currentTime = t; } else go();
    };
    filmPlay(v);
    if (!v.paused && v.readyState > 2) hold(); else v.addEventListener('playing', hold, { once: true });
  }
  function filmStop(v) {
    if (!v) return;
    clearTimeout(v.__hold);
    v.pause();
    if (!LITE) return;
    clearTimeout(v.__free);
    v.__free = setTimeout(function () {             // after any fade-out has finished, and only if it is still stopped
      if (!v.paused || !v.getAttribute('src') || !v.__played) return;   // a film that never played keeps its buffered start
      v.__src = v.getAttribute('src'); v.removeAttribute('src'); v.preload = 'none';
      try { v.load(); } catch (e) {}
    }, 2500);
  }

  /* ---------- smooth scroll: one Lenis, paused while the loader is up ---------- */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = window.lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, syncTouch: false });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    // react only when the loader lock itself changes: other <html> classes (nav-solid, nav-plain, at-foot) flip while scrolling,
    // and resizing Lenis on each of those made the page jump mid-scroll
    var locked = null;
    var syncLock = function () { var l = root.classList.contains('ld-lock'); if (l === locked) return; locked = l; if (l) lenis.stop(); else { lenis.start(); lenis.resize(); } };
    new MutationObserver(syncLock).observe(root, { attributes: true, attributeFilter: ['class'] });
    syncLock();
    addEventListener('load', function () { lenis.resize(); });
    if (document.fonts) document.fonts.ready.then(function () { lenis.resize(); });
  }
  window.scrollLock = {
    on: function () { if (lenis) lenis.stop(); else root.style.overflow = 'hidden'; },
    off: function () { if (lenis) lenis.start(); else root.style.overflow = ''; }
  };

  /* ---------- nav: always visible; solid once scrolled; current section marked ---------- */
  var nav = $('nav');
  function navBottom() {
    if (!nav) return 0;
    var b = nav.getBoundingClientRect().bottom, links = nav.querySelector('.nav-links');
    if (links) b = Math.max(b, links.getBoundingClientRect().bottom);
    return b;
  }
  if (nav) {
    var scrolled = null;
    var onScroll = function () { var s = window.scrollY > 40; if (s !== scrolled) { scrolled = s; nav.classList.toggle('is-scrolled', s); root.classList.toggle('nav-solid', s); } };
    addEventListener('scroll', onScroll, { passive: true });
    if (lenis) lenis.on('scroll', onScroll);
    onScroll();
    var navLinks = Q('.nav-item > a[href^="#"]');   // top-level items only; the dropdown links don't carry the dot
    if ('IntersectionObserver' in window && navLinks.length) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          navLinks.forEach(function (a) { a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)); a.classList.remove('is-picked'); });   // one dot: the section in view
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['solutions', 'products', 'news', 'contact'].forEach(function (id) { var s = $(id); if (s) io.observe(s); });
    }
  }

  /* ---------- solutions: four clickable industries, footage plays for the active one ---------- */
  var sols = document.querySelector('.sols2');
  var setSol = function () {};
  var SOL_KEYS = [];
  if (sols) {
    var slides = Q('.sx-s', sols), tabs = Q('.sx-tab', sols), rolls = Q('#sxRoll > span'), descs = Q('#sxDesc p'), cta = $('sxCta');
    var solOn = 0, solVisible = false;
    SOL_KEYS = tabs.map(function (t) { return t.getAttribute('data-key'); });
    var playActive = function () {
      slides.forEach(function (s, i) {
        var v = s.querySelector('video'); if (!v) return;
        if (i === solOn && solVisible && !reduce) filmPlay(v);
        else filmStop(v);
      });
    };
    setSol = function (k, focus) {
      if (k < 0 || k >= slides.length) return;
      solOn = k;
      slides.forEach(function (s, i) { s.classList.toggle('on', i === k); });
      tabs.forEach(function (t, i) { t.setAttribute('aria-selected', String(i === k)); t.tabIndex = i === k ? 0 : -1; });
      rolls.forEach(function (r) { r.style.transform = 'translateY(' + (-100 * k) + '%)'; });
      descs.forEach(function (p, i) { p.classList.toggle('on', i === k); });
      if (cta) cta.setAttribute('data-industry', tabs[k].textContent.trim());
      if (focus) tabs[k].focus();
      // phones: the tab row scrolls sideways; keep the active industry in view
      var list = tabs[k].closest('.sx-tabs');
      if (list && list.scrollWidth > list.clientWidth + 1) list.scrollTo({ left: Math.max(0, tabs[k].parentNode.offsetLeft - 8), behavior: reduce ? 'auto' : 'smooth' });
      playActive();
      restartAuto();
    };
    /* auto-advance: the active tab's top line fills over 4.5s; when it completes, the next
       industry comes up. Hovering the tabs or copy, keyboard focus inside, or the section being
       off screen pauses it; a click jumps straight there and restarts the line. */
    var AUTO = !reduce, title = sols.querySelector('.sx-title');
    function restartAuto() {
      if (!AUTO) return;
      sols.classList.remove('sx-auto'); void sols.offsetWidth; sols.classList.add('sx-auto');
    }
    if (AUTO) {
      if (title) title.setAttribute('aria-live', 'off');   // no announcement every 4.5s
      tabs.forEach(function (t) {
        t.addEventListener('animationend', function (e) {
          if (e.animationName === 'sx-fill' && t.getAttribute('aria-selected') === 'true') setSol((solOn + 1) % tabs.length);
        });
      });
      var hold = function (on) { return function () { sols.classList.toggle('sx-hold', on); }; };
      Q('.sx-tabs, .sx-side', sols).forEach(function (el) { el.addEventListener('pointerenter', hold(true)); el.addEventListener('pointerleave', hold(false)); });
      sols.addEventListener('focusin', hold(true)); sols.addEventListener('focusout', hold(false));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { setSol(i); history.replaceState(null, '', '#' + SOL_KEYS[i]); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (e.key === 'Home') { e.preventDefault(); setSol(0, true); }
        else if (e.key === 'End') { e.preventDefault(); setSol(tabs.length - 1, true); }
        else if (n) { e.preventDefault(); setSol((solOn + n + tabs.length) % tabs.length, true); }
      });
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { solVisible = es[0].isIntersecting; sols.classList.toggle('sx-off', !solVisible); playActive(); }, { threshold: 0.25 }).observe(sols);
    setSol(0);
  }

  /* ---------- hero hands: hold the photo's pose; each slides in from its side once the loader clears (v2.css) ---------- */

  /* ---------- products: One Brain · Intelligent Robots · Command & Control ---------- */
  var cp = document.querySelector('.cp2');
  var setProd = function () {};
  // 17 Dec, client request: five tabs. Our robots (Products opens here), One brain, Fleet orchestration, Robots as a service, Command and control.
  // The two video tabs (P_FILM) share one behaviour; "intelligence-layer" is the second tab's old address and still opens it.
  var PROD_KEYS = ['robots', 'one-brain', 'fleet-orchestration', 'robots-as-a-service', 'command-control'];
  var PROD_OLD = { 'intelligence-layer': 1 };
  var P_ROBOTS = 0, P_BRAIN = 1, P_FLEET = 2, P_RAAS = 3, P_CC = 4;
  var P_FILM = function (k) { return k === P_FLEET || k === P_RAAS || k === P_CC; };
  if (cp) {
    var its = Q('.cp-it', cp), panels = Q('.cp-panel', cp);
    var prodOn = 0, cpVisible = false, anomT = [];
    var anoms = Q('#cpAnoms li');
    var showAnoms = function (on) {
      anomT.forEach(clearTimeout); anomT = [];
      anoms.forEach(function (li, i) {
        if (!on) { li.classList.remove('in'); return; }
        anomT.push(setTimeout(function () { li.classList.add('in'); }, reduce ? 0 : 180 + i * 220));
      });
    };
    setProd = function (k, focus) {
      if (k < 0 || k >= panels.length) return;
      prodOn = k;
      its.forEach(function (it, i) { it.classList.toggle('on', i === k); });
      panels.forEach(function (p) { p.classList.toggle('on', +p.getAttribute('data-panel') === k); });
      if (focus && cpTabs[k]) cpTabs[k].focus();
      var r = cp.getBoundingClientRect();
      showAnoms(k === P_CC && (cpVisible || (r.top < innerHeight && r.bottom > 0)));
      Q('.cp-ccx', cp).forEach(function (ccx) { ccx.classList.remove('go'); if (+ccx.getAttribute('data-panel') === k) { void ccx.offsetWidth; ccx.classList.add('go'); } });
      if (k === P_BRAIN) ccStart(); else ccStop();
      if (window.__robotsOff && k !== P_ROBOTS) window.__robotsOff();
      if (window.__ccxStop) window.__ccxStop(k);                                    // the other video tab stops
      if (window.__ccxSync) window.__ccxSync();                                     // the open tab's video plays if it is on screen
      if (P_FILM(k) && LITE && window.__ccxPlay && !reduce) window.__ccxPlay(k);   // phones: the feed plays the moment its tab opens
    };
    /* Products is one screen (design team, 17 Dec 2026; the client's texts now run to four paragraphs and a list).
       Blocks.tsx renders the whole structure: the row of product names (.cp-idx, the tabs) under the heading, and
       each product (.cp-it) holding its media (.cp-media, with its panel) and its full text. Choosing a name slides
       its product in from the right (from the left when going back). The text and media columns are the same for every
       product and the section is as tall as its longest text needs (brand.css), so nothing is fitted or resized here.
       On phones the row of names scrolls sideways and a sideways swipe on the product also changes it. */
    var cpNarrow = matchMedia('(max-width: 900px)');
    var cpList = cp.querySelector('.cp-list'), cpIdx = cp.querySelector('.cp-idx'), cpTabs = Q('.cp-idx [role="tab"]', cp);
    var cpInline = function () { cp.classList.toggle('cp-inline', cpNarrow.matches); };
    // phones and tablets: the row of names sticks right under the menu, whose height differs with the width
    // (brand.css reads --cp-nav; 72px until this has run)
    var cpNavH = function () { var n = document.querySelector('.nav'); if (n && n.offsetHeight) cp.style.setProperty('--cp-nav', n.offsetHeight + 'px'); };
    cpNavH(); addEventListener('resize', cpNavH); addEventListener('load', cpNavH);
    cpInline();
    if (cpNarrow.addEventListener) cpNarrow.addEventListener('change', cpInline); else if (cpNarrow.addListener) cpNarrow.addListener(cpInline);
    if (LITE && 'IntersectionObserver' in window) {   // phones: download the Products films while the visitor is still a screen away
      new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        Q('.prod-film', cp).forEach(filmWarm); if (window.__ccxWarm) window.__ccxWarm();
      }, { rootMargin: '100% 0px 100% 0px' }).observe(cp);
    }
    cpTabs.forEach(function (a, i) {
      a.addEventListener('click', function () { setProd(i); history.replaceState(null, '', '#' + PROD_KEYS[i]); });
      a.addEventListener('pointerdown', function () { if (P_FILM(i) && window.__ccxWarm) window.__ccxWarm(i); }, { passive: true });
      a.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (n) { e.preventDefault(); setProd((prodOn + n + its.length) % its.length, true); }
      });
    });
    // the white line above the chosen name: one line for the whole row, as wide as that name's column, which slides
    // to the next name (brand.css reads --ix and --iw on .cp-idx)
    var cpLine = function (k) {
      var t = cpTabs[k < 0 ? 0 : k]; if (!t || !cpIdx) return;
      cpIdx.style.setProperty('--ix', t.offsetLeft + 'px'); cpIdx.style.setProperty('--iw', t.offsetWidth + 'px');
    };
    var cpLineNow = function () { cpIdx.classList.add('cp-idx-still'); cpLine(prodOn); void cpIdx.offsetWidth; cpIdx.classList.remove('cp-idx-still'); };
    addEventListener('resize', cpLineNow); addEventListener('load', cpLineNow);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(cpLineNow);
    // phones and tablets: an arrow and a fade at each edge the row of names continues past (.cp-more, shown by
    // .cp-more-on-l / -r on the row); the arrow moves to the product before or after the one on screen
    var cpMore = function () {
      if (!cpIdx) return;
      var max = cpIdx.scrollWidth - cpIdx.clientWidth, x = cpIdx.scrollLeft;
      cpIdx.classList.toggle('cp-more-on-l', max > 4 && x > 4);
      cpIdx.classList.toggle('cp-more-on-r', max > 4 && x < max - 4);
    };
    if (cpIdx) {
      cpIdx.addEventListener('scroll', cpMore, { passive: true });
      addEventListener('resize', cpMore); addEventListener('load', cpMore);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(cpMore);
      Q('.cp-more', cpIdx).forEach(function (m) {
        m.addEventListener('click', function () {
          var k = (prodOn < 0 ? 0 : prodOn) + (m.classList.contains('cp-more-l') ? -1 : 1);
          if (k < 0 || k >= cpTabs.length) return;
          setProd(k); history.replaceState(null, '', '#' + PROD_KEYS[k]);
        });
      });
      cpMore();
    }
    // desktop, where the section can be taller than the window (small laptops): the row of names fades out over the
    // last 48px before it would slide under the menu (brand.css reads --cp-idx-o). It never gets there on screens
    // the section fits.
    var cpFadeT = 0;
    var cpFade = function () {
      cpFadeT = 0; if (!cpIdx) return;
      var n = document.querySelector('.nav'), o = 1;
      if (!cpNarrow.matches && n) o = Math.max(0, Math.min(1, (cpIdx.getBoundingClientRect().top - n.offsetHeight + 8) / 48));
      if (o >= 1) cpIdx.style.removeProperty('--cp-idx-o'); else cpIdx.style.setProperty('--cp-idx-o', o.toFixed(3));
      cpIdx.classList.toggle('cp-idx-gone', o < 0.3);
    };
    var cpFadeSoon = function () { if (!cpFadeT) cpFadeT = requestAnimationFrame(cpFade); };
    addEventListener('scroll', cpFadeSoon, { passive: true }); addEventListener('resize', cpFadeSoon); cpFade();
    var cpPrev = -1;
    var cpSync = function (k) {
      its.forEach(function (it, i) { it.classList.toggle('cp-before', i < k); it.setAttribute('aria-hidden', String(i !== k)); });
      cpTabs.forEach(function (t, i) { t.classList.toggle('on', i === k); t.setAttribute('aria-selected', String(i === k)); t.tabIndex = i === k ? 0 : -1; });
      cpLine(k);
      // phones: keep the chosen title in view in the row, and bring the product back to its top
      if (cpNarrow.matches) {
        var t = cpTabs[k]; cpIdx.scrollTo({ left: t.offsetLeft - (k > 0 ? 40 : 20),   /* past the first name, room for the left arrow */ behavior: reduce ? 'auto' : 'smooth' });
        if (cpPrev > -1 && cpPrev !== k) {
          var top = cpList.getBoundingClientRect().top, want = navBottom() + cpIdx.offsetHeight + 8;
          if (top < want - 2) { var y = window.scrollY + top - want; if (lenis) lenis.scrollTo(y, { duration: 0.6 }); else scrollTo({ top: y, behavior: 'smooth' }); }
        }
      }
      cpPrev = k;
    };
    var setProdBase = setProd;
    // Only the product that leaves and the one that arrives slide, as if they were neighbours: the others change
    // side at once (cp-skip switches their transition off). This is settled before the slide starts, so the
    // arriving product has its transition back when it is told to move.
    setProd = function (k, focus) {
      if (k >= 0 && k < its.length && k !== prodOn) {
        var from = prodOn;
        its.forEach(function (it, i) { it.classList.toggle('cp-skip', i !== k && i !== from); });
        void cpList.offsetWidth;
      }
      var moved = k >= 0 && k < its.length && k !== prodOn;
      setProdBase(k, focus); cpSync(k);
      // (not while the section is still waiting to be scrolled to: its first arrival plays the text, below)
      if (moved && !reduce && !cpWait) { its.forEach(function (it) { it.classList.remove('cp-in'); it.style.removeProperty('--cp-d'); }); void cpList.offsetWidth; its[k].classList.add('cp-in'); }
    };
    // The arriving product's text comes in line by line, like the rest of the site's text. Each paragraph and list
    // row is cut into the lines it wraps to (.pl > .pli, numbered --i through the product; brand.css raises them when
    // the product gets .cp-in). The words keep their white <b> markup. Cut again when the width changes.
    var cpWords = function (bl) {
      if (bl.__w) return bl.__w;
      var w = [];
      [].forEach.call(bl.childNodes, function (n) {
        var cls = n.nodeType === 1 ? (n.className || '') : null;
        // a word with hyphens can wrap after each hyphen ("ready-to-" / "use"), so it is cut there too; s: a space follows
        (n.textContent || '').split(/\s+/).forEach(function (t) {
          if (!t) return;
          var parts = t.match(/[^\-\u2010-\u2014\/]+[\-\u2010-\u2014\/]*|[\-\u2010-\u2014\/]+/g) || [t];
          parts.forEach(function (pt, i) { w.push({ t: pt, b: n.nodeType === 1, c: cls, s: i === parts.length - 1 }); });
        });
      });
      return (bl.__w = w);
    };
    var cpSplit = function () {
      if (reduce || !document.createRange) return;
      its.forEach(function (it) {
        var n = 0;
        Q('.cp-p, .cp-li', it).forEach(function (bl) {
          var words = cpWords(bl); if (!words.length) return;
          bl.textContent = '';
          var probes = words.map(function (w) { var sp = document.createElement('span'); sp.style.whiteSpace = 'nowrap'; sp.textContent = w.t; bl.appendChild(sp); if (w.s) bl.appendChild(document.createTextNode(' ')); return sp; });
          var lines = [], top = null;
          probes.forEach(function (sp, i) { var y = sp.offsetTop; if (top === null || y > top + 2) { lines.push([]); top = y; } lines[lines.length - 1].push(words[i]); });
          bl.textContent = ''; bl.classList.add('cp-cut');   // a list row's square now belongs to its first line (brand.css)
          lines.forEach(function (ln) {
            var l = document.createElement('span'), li = document.createElement('span'); l.className = 'pl'; li.className = 'pli'; li.style.setProperty('--i', n++);
            var run = null;
            ln.forEach(function (w, i) {
              if (!run || run.b !== w.b || run.c !== w.c) {
                run = { b: w.b, c: w.c, el: w.b ? document.createElement('b') : document.createTextNode('') };
                if (w.b && w.c) run.el.className = w.c;
                li.appendChild(run.el);
              }
              run.el.textContent += w.t + (w.s && i < ln.length - 1 ? ' ' : '');
            });
            if (ln[ln.length - 1].s) li.appendChild(document.createTextNode(' '));   // so the words of two lines stay apart when the text is read out or copied
            l.appendChild(li); bl.appendChild(l);
          });
        });
      });
    };
    // The same rise plays once for the product that is open when the section is first scrolled to. Until then the
    // section has .cp-wait, which keeps that product's lines down behind their edges (brand.css); a section that is
    // already on screen when the page opens does not wait.
    var cpWait = false;
    if (!reduce && document.createRange && 'IntersectionObserver' in window && !root.classList.contains('in-preview') && cpList.getBoundingClientRect().top > innerHeight) {
      cpWait = true; cp.classList.add('cp-wait');
      var cpWaitIO = new IntersectionObserver(function (es) {
        if (!es.some(function (e) { return e.isIntersecting; })) return;
        cpWaitIO.disconnect(); cpWait = false;
        var it = its[prodOn < 0 ? 0 : prodOn];
        if (it) { it.style.setProperty('--cp-d', '0s'); it.classList.add('cp-in'); }   // no slide to wait for
        cp.classList.remove('cp-wait');
      }, { rootMargin: '0px 0px -12% 0px' });
      cpWaitIO.observe(cpList);
    }
    var cpSplitW = 0;
    var cpSplitNow = function () { var w = cpList.clientWidth; if (w === cpSplitW) return; cpSplitW = w; cpSplit(); };
    cpSplitNow();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { cpSplitW = 0; cpSplitNow(); });
    addEventListener('load', function () { cpSplitW = 0; cpSplitNow(); });
    addEventListener('resize', function () { clearTimeout(cpSplitNow.t); cpSplitNow.t = setTimeout(cpSplitNow, 150); });
    cpSync(prodOn < 0 ? 0 : prodOn);
    // phones: swipe sideways between products
    var sx = 0, sy = 0, sOn = false;
    cpList.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; sOn = true; }, { passive: true });
    cpList.addEventListener('touchend', function (e) {
      if (!sOn) return; sOn = false;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        var k = prodOn + (dx < 0 ? 1 : -1);
        if (k >= 0 && k < its.length) { setProd(k); history.replaceState(null, '', '#' + PROD_KEYS[k]); }
      }
    }, { passive: true });

    /* One Brain map: the original command & control sequence, played on a clock
       (9s) when the panel is on screen, instead of being scrubbed by scroll */
    var cpCC = $('cpCC'), ccMap = $('ccMap');
    var ccBg = cpCC && cpCC.querySelector('.cc-bg'), ccOrb = Q('.cc-orb'), ccLinks = Q('.cc-link'), ccRoute = $('ccRoute'), ccRed = $('ccRed'),
      ccNodes = Q('.cc-node'), ccDot1 = $('ccDot1'), ccDot2 = $('ccDot2'), ccAlert = $('ccAlert'), ccBrain = $('ccBrain'), ccBots = Q('.cc-bot'),
      ccCards = Q('.cc-card'), ccFleet = $('ccFleet'), ccHead = $('ccHead'), ccK = Q('#ccFleet strong'),
      ccHumCard = null, ccHumSt = document.querySelector('.cc-card.hum .cc-st');
    var ccRL = 0, ccRedL = 0, ccT0 = 0, ccRaf = 0;
    if (cpCC) {
      [ccRoute, ccRed].concat(ccLinks).forEach(function (p) { if (p) p.setAttribute('pathLength', '1'); });
      ccLinks.forEach(function (p) { p.style.strokeDasharray = '0.012 0.012'; });
    }
    var ccLayout = function () {
      if (!cpCC) return;
      var W = cpCC.clientWidth, H = cpCC.clientHeight; if (!W || !H) return;
      // fit (not fill): the whole map, every robot and the fleet card stay in frame
      var ar = 1000 / 800, w = Math.min(W, H * ar), h = w / ar;
      ccMap.style.width = w + 'px'; ccMap.style.height = h + 'px'; ccMap.style.left = ((W - w) / 2) + 'px'; ccMap.style.top = ((H - h) / 2) + 'px';
      try { ccRL = ccRoute.getTotalLength(); ccRedL = ccRed.getTotalLength(); } catch (e) {}
    };
    var dash = function (p, v) { p.style.strokeDasharray = '1'; p.style.strokeDashoffset = (1 - v).toFixed(4); };
    var ccRender = function (u, now) {
      var mo = eio(seg(u, 0, 0.12)); ccBg.style.opacity = (0.95 * Math.max(mo, 0.4)).toFixed(3); ccMap.style.transform = 'scale(' + (1.06 - 0.06 * mo).toFixed(4) + ')';
      if (ccHead) ccHead.style.opacity = eo(seg(u, 0.02, 0.12)).toFixed(3);
      var bb = eo(seg(u, 0.06, 0.16)); ccBrain.style.opacity = bb.toFixed(3); ccBrain.style.transform = 'translate(-50%,-50%) scale(' + (0.6 + 0.4 * bb).toFixed(3) + ')';
      ccOrb.forEach(function (o, i) { o.style.opacity = eo(seg(u, 0.1 + i * 0.03, 0.2 + i * 0.03)).toFixed(3); });
      ccBots.forEach(function (b, i) { var v = eo(seg(u, 0.12 + i * 0.05, 0.24 + i * 0.05)); b.style.opacity = v.toFixed(3); b.style.transform = 'translate(-50%,' + (-100 + (1 - v) * 8).toFixed(2) + '%)'; });
      ccLinks.forEach(function (p, i) { var v = i < 3 ? eio(seg(u, 0.2 + i * 0.04, 0.34 + i * 0.04)) : eio(seg(u, 0.52, 0.6)); p.style.opacity = v.toFixed(3); });
      ccCards.forEach(function (c, i) { var v = eo(seg(u, 0.28 + i * 0.05, 0.38 + i * 0.05)); c.style.opacity = v.toFixed(3); c.style.transform = 'translateY(' + ((1 - v) * 14).toFixed(1) + 'px)'; });
      var rv = eio(seg(u, 0.34, 0.54)); dash(ccRoute, rv);
      ccNodes.forEach(function (n, i) { var v = i < 5 ? eo(seg(u, 0.36 + i * 0.04, 0.4 + i * 0.04)) : eo(seg(u, 0.6, 0.64)); n.style.opacity = v.toFixed(3); });
      var av = eo(seg(u, 0.54, 0.62)); ccAlert.style.opacity = av.toFixed(3); ccAlert.style.transform = 'scale(' + (0.5 + 0.5 * av).toFixed(3) + ')';
      var redv = eio(seg(u, 0.6, 0.74)); dash(ccRed, redv);
      var resp = u > 0.66; if (ccHumCard && ccHumCard.classList.contains('alert') !== resp) { ccHumCard.classList.toggle('alert', resp); ccHumSt.textContent = resp ? 'Responding' : 'Patrol'; }
      if (rv > 0.99 && ccRL) { var p1 = ccRoute.getPointAtLength(((now * 0.00012) % 1) * ccRL); ccDot1.setAttribute('cx', p1.x); ccDot1.setAttribute('cy', p1.y); ccDot1.style.opacity = 1; } else ccDot1.style.opacity = 0;
      if (redv > 0.99 && ccRedL) { var p2 = ccRed.getPointAtLength(((now * 0.0002) % 1) * ccRedL); ccDot2.setAttribute('cx', p2.x); ccDot2.setAttribute('cy', p2.y); ccDot2.style.opacity = 1; } else ccDot2.style.opacity = 0;
    };
    var ccTick = function (now) {
      if (!ccT0) ccT0 = now;
      ccRender(reduce ? 1 : clamp((now - ccT0) / 9000), now);
      ccRaf = requestAnimationFrame(ccTick);
    };
    var ccStart = function () {
      if (!cpCC || ccRaf || prodOn !== P_BRAIN || !cpVisible || root.classList.contains('ld-lock')) return;
      ccLayout(); ccRaf = requestAnimationFrame(ccTick);
    };
    var ccStop = function () { if (ccRaf) cancelAnimationFrame(ccRaf); ccRaf = 0; };
    addEventListener('resize', ccLayout);
    if (cpCC) ccRender(0, 0);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      cpVisible = es[0].isIntersecting;
      if (cpVisible) { ccStart(); showAnoms(prodOn === P_CC); } else ccStop();
    }, { threshold: 0.2 }).observe(cp);
    setProd(0);
  }

  /* ---------- Follow us: one sideways feed, posts render from #pulseData through <template id="pulseCard"> ----------
     Arrows step one card at a time, a thin line shows how far along you are, and a mouse can
     drag the row. Touch and trackpads scroll it natively. */
  var pulse = document.querySelector('.pulse');
  if (pulse) {
    var track = $('pulseFeed'), tpl = $('pulseCard'), prog = $('pulseProg'), prev = $('pulsePrev'), next = $('pulseNext'), posts = [], icons = {};
    try { posts = JSON.parse($('pulseData').textContent); icons = JSON.parse($('pulseIcons').textContent); } catch (e) {}
    posts.forEach(function (pt, i) {
      var c = tpl.content.firstElementChild.cloneNode(true), n = icons[pt.net] || { name: pt.net, svg: '' };
      c.href = pt.url || '#'; c.setAttribute('data-net', pt.net); c.setAttribute('aria-label', n.name + ' post: ' + pt.text);
      c.querySelector('img').src = pt.img;
      c.querySelector('.pc2-ic').innerHTML = n.svg;
      c.querySelector('.pc2-nn').textContent = n.name;
      if (!pt.video) c.querySelector('.pc2-play').remove();
      c.querySelector('time').textContent = pt.date; if (pt.handle) { var hb = c.querySelector('.pc2-meta b'); if (hb) hb.textContent = pt.handle; } c.target = '_blank'; c.rel = 'noopener';
      c.querySelector('.pc2-text').textContent = pt.text;
      c.querySelector('.pc2-go').textContent = 'View on ' + n.name;
      c.style.setProperty('--i', i);
      track.appendChild(c);
    });
    var step = function () { var c = track.querySelector('.pc2'); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 16) : 300; };
    var sync = function () {
      var max = track.scrollWidth - track.clientWidth, f = max > 0 ? track.scrollLeft / max : 0;
      prog.style.transform = 'scaleX(' + Math.max(0.08, f).toFixed(3) + ')';
      prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max - 2;
    };
    prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); });
    next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); });
    track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
    // mouse drag (touch already scrolls); a drag never counts as a click on a card
    var down = false, moved = 0, sx = 0, sl = 0;
    track.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button) return; down = true; moved = 0; sx = e.clientX; sl = track.scrollLeft; track.classList.add('is-drag'); });
    addEventListener('pointermove', function (e) { if (!down) return; var d = e.clientX - sx; moved = Math.max(moved, Math.abs(d)); track.scrollLeft = sl - d; });
    addEventListener('pointerup', function () { if (!down) return; down = false; track.classList.remove('is-drag'); });
    track.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); moved = 0; } }, true);
    track.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); } });
  }

  /* ---------- footer: Abu Dhabi time; the wordmark rises in and the whole header (logo and navigation) steps aside ---------- */
  Q('[data-gst]').forEach(function (el) {
    var tick = function () { try { el.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit' }); } catch (e) {} };
    tick(); setInterval(tick, 15000);
  });
  /* footer cards: a soft light follows the pointer */
  Q('.ft3-card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });
  var ftMark = $('ftMark');
  if (ftMark && 'IntersectionObserver' in window) new IntersectionObserver(function (es) {
    var on = es[0].isIntersecting; root.classList.toggle('at-foot', on); if (on) ftMark.classList.add('in');
  }, { threshold: 0.15 }).observe(ftMark);
  else if (ftMark) ftMark.classList.add('in');

  /* ---------- FAQ: one answer open at a time, opening and closing smoothly ----------
     The height is animated with the browser's own Web Animations API, so no library is loaded. Without this script the
     items still work (name="faq" keeps them exclusive); with reduced motion they open and close at once. */
  var faqs = Q('.faq-it');
  function faqIsOpen(d) { return d._want != null ? d._want : d.open; }
  function faqSet(d, open) {
    d._want = open; d.classList.toggle('is-closing', !open);
    if (reduce || !d.animate) { d.open = open; return; }
    var from = d.offsetHeight;                      // read before cancelling, so a reversed move starts where it is
    if (d._a) d._a.cancel();
    d.open = true;
    var to = open ? d.offsetHeight : d.querySelector('summary').offsetHeight + (d.offsetHeight - d.clientHeight);
    d.style.overflow = 'hidden';
    // same time and curve as the Products tabs on the home page (brand.css, .cp2 .cp-d), so the two accordions move alike
    d._a = d.animate({ height: [from + 'px', to + 'px'] }, { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)' });   // --t-move, --e-move in brand.css
    d._a.onfinish = function () { d._a = null; d.open = open; d.style.overflow = ''; };
    var ans = d.querySelector('.faq-a'); if (ans) ans.animate({ opacity: open ? [0, 1] : [1, 0] }, { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
  }
  faqs.forEach(function (d) {
    d.removeAttribute('name');                      // handled here instead, so the item being closed animates too
    d.querySelector('summary').addEventListener('click', function (e) {
      e.preventDefault();
      var open = !faqIsOpen(d);
      if (open) faqs.forEach(function (o) { if (o !== d && faqIsOpen(o)) faqSet(o, false); });
      faqSet(d, open);
    });
  });

  /* ---------- live clock on the command & control feed ---------- */
  Q('[data-clock]').forEach(function (el) {
    var tick = function () { var d = new Date(); el.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) { return ('0' + n).slice(-2); }).join(':'); };
    tick(); setInterval(tick, 1000);
  });

  /* ---------- in-page links: glide below the nav; industries / products open their tab ---------- */
  function sectionFor(hash) {
    var id = hash.slice(1), k;
    if ((k = SOL_KEYS.indexOf(id)) > -1) { setSol(k); return document.querySelector('.sols2'); }
    if (id === 'one-brain') id = 'intelligence-layer';
    if ((k = PROD_KEYS.indexOf(id)) > -1 || (k = PROD_OLD[id] === undefined ? -1 : PROD_OLD[id]) > -1) { setProd(k); return cp; }
    if (id === 'capabilities') return cp;
    if (id === 'top') return 'top';
    return document.getElementById(id);
  }
  function go(hash, instant) {
    var el = sectionFor(hash);
    if (!el) return false;
    var top;
    if (el === 'top') top = 0;
    // Solutions: land on the first full-screen banner so the section shows in full, not its top half
    else if (el.id === 'solutions' && $('svStack')) top = $('svStack').getBoundingClientRect().top + window.scrollY - (getComputedStyle($('svStack').firstElementChild).position === 'sticky' ? 0 : navBottom());
    else if (el.classList && el.classList.contains('sv-card')) {
      if (getComputedStyle(el).position !== 'sticky') top = el.getBoundingClientRect().top + window.scrollY - navBottom();   // phones: plain list
      else { var stk = $('svStack'); top = stk.getBoundingClientRect().top + window.scrollY + (+el.getAttribute('data-i')) * el.offsetHeight - (parseFloat(getComputedStyle(el).top) || 0); }
    }
    else {
      // full-screen sections already leave room for the nav; others clear it + 16px
      var roomy = el.matches('.hero2, .sols2, .cp2, .nw');   // Products is one screen tall with room for the nav: land on its top so none of it is cut off   // full-screen sections; the rest land with their label just below the nav
      var anchor = roomy ? el : (el.querySelector('.sec-head') || el);
      top = anchor.getBoundingClientRect().top + window.scrollY - (roomy ? 0 : navBottom() + 16);
    }
    if (lenis && !instant) lenis.scrollTo(top, { duration: 1.2 });
    else window.scrollTo(0, top);
    return true;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var hash = a.getAttribute('href');
    if (hash === '#') { e.preventDefault(); return; }
    // buttons that open the form pre-fill it (e.g. "Discuss your site" → reason + industry)
    if (hash === '#contact') prefill(a.getAttribute('data-reason'), a.getAttribute('data-industry'));
    if (a.classList.contains('skip')) { e.preventDefault(); var m = document.querySelector('main'); go('#top'); if (m) m.focus({ preventScroll: true }); return; }
    if (go(hash)) { e.preventDefault(); history.pushState(null, '', hash === '#top' ? location.pathname : hash); }
  });
  // deep links (e.g. index.html#warehousing) land on the right tab once the loader clears
  if (location.hash.length > 1) {
    var land = function () { if (!root.classList.contains('ld-lock')) { go(location.hash, true); return true; } return false; };
    if (!land()) new MutationObserver(function (m, o) { if (land()) o.disconnect(); }).observe(root, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- contact form: checked here, then sent to Payload (/api/contact-submissions/submit) ---------- */
  var form = $('ctForm'), status = $('ctStatus');
  // company emails only: personal and free mail providers are refused, unless the server switched the rule off (data-any-email)
  var FREE = ['gmail.com','googlemail.com','yahoo.com','yahoo.co.uk','ymail.com','hotmail.com','hotmail.co.uk','outlook.com','live.com','msn.com','icloud.com','me.com','mac.com','aol.com','proton.me','protonmail.com','gmx.com','gmx.net','mail.com','zoho.com','yandex.com','yandex.ru','qq.com','163.com','126.com','rediffmail.com','tutanota.com','fastmail.com','hey.com'];
  function isFreeMail(v) { if (form && form.hasAttribute('data-any-email')) return false; var d = String(v).split('@')[1]; d = d ? d.trim().toLowerCase() : ''; return FREE.indexOf(d) > -1 || /^(yahoo|hotmail|outlook|live)\./.test(d); }
  // a complete address, something@domain.tld: the browser alone accepts "name@company". Same pattern as src/lib/freeMail.ts
  function isEmail(v) { return /^[^\s@]+@([a-z0-9-]+\.)+[a-z0-9-]{2,}$/i.test(String(v).trim()); }
  function mailProblem(v) { return !v ? '' : !isEmail(v) ? 'Enter a valid email address' : isFreeMail(v) ? 'Use your company email address' : ''; }
  function prefill(reason, industry) {
    if (!form) return;
    if (reason && form.reason) form.reason.value = reason;
    if (industry && form.industry) Q('option', form.industry).forEach(function (o) { if (o.textContent.trim() === industry) form.industry.value = o.textContent; });
  }
  if (form) {
    // what is wrong is said under the field itself (.fld-err); the line beside the button is for the whole form only
    var say = function (el, text) { var f = el.closest('.fld, .ct-consent'), slot = f && f.querySelector('.fld-err'); if (slot) slot.textContent = text || ''; return !!slot; };
    var why = function (el) {
      var mail = el.type === 'email';
      if (el.validity.valueMissing) return mail ? 'Enter your company email' : el.name === 'name' ? 'Enter your name' : 'This field is required';
      if (mail && (el.validity.typeMismatch || mailProblem(el.value))) return el.validity.typeMismatch ? 'Enter a valid email address' : mailProblem(el.value);
      return el.validationMessage || 'Check this field';
    };
    form.addEventListener('input', function (e) {
      var el = e.target, f = el.closest('.fld, .ct-consent'); if (!f || !f.classList.contains('bad')) return;
      if (el.type === 'email') el.setCustomValidity(mailProblem(el.value));
      if (el.checkValidity()) { f.classList.remove('bad'); el.removeAttribute('aria-invalid'); say(el, ''); } else say(el, why(el));
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('ctMsg'); if (msg && msg.required) msg.setCustomValidity(msg.value.trim() === msg.defaultValue.trim() || !msg.value.trim() ? 'Please add a message' : '');
      var em = form.email; if (em) em.setCustomValidity(mailProblem(em.value));
      var bad = Q('input, select, textarea', form).filter(function (el) { return el.willValidate && !el.checkValidity(); });
      Q('.bad', form).forEach(function (f) { f.classList.remove('bad'); });
      Q('.fld-err', form).forEach(function (x) { x.textContent = ''; });
      if (bad.length) {
        var told = true;
        bad.forEach(function (el) { var f = el.closest('.fld, .ct-consent'); if (f) f.classList.add('bad'); el.setAttribute('aria-invalid', 'true'); if (!say(el, why(el))) told = false; });
        bad[0].focus();
        // every problem is named under its own field; the general line is only a fallback for a field without a slot
        status.className = told ? 'ct-status' : 'ct-status err';
        status.textContent = told ? '' : 'Please complete the highlighted fields.';
        return;
      }
      Q('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
      // the enquiry goes to Payload, which saves it (Enquiries) and emails the team; the server repeats the checks
      var btn = form.querySelector('[type="submit"]');
      var okMsg = form.getAttribute('data-success') || 'Thank you. Our team will be in touch shortly.';
      var errMsg = form.getAttribute('data-error') || 'Sorry, your enquiry could not be sent. Please try again.';
      var trap = form.elements['company_website'];
      // CAPTCHA (Cloudflare Turnstile), present only when the site has it switched on; it puts its token in a hidden field.
      // window.ctCaptcha is kept up to date by the widget's callbacks (set in the page, next to the widget).
      var hasCaptcha = !!form.querySelector('.cf-turnstile');
      var token = function () { var f = form.querySelector('[name="cf-turnstile-response"]'); return f ? f.value : ''; };
      var captcha = window.ctCaptcha || {};
      // while it works, the button shows a loader in place of its label; the status line only speaks to screen readers
      var busy = function (on) {
        if (!btn) return;
        btn.disabled = on; btn.classList.toggle('is-busy', on);
        if (on) btn.setAttribute('aria-busy', 'true'); else btn.removeAttribute('aria-busy');
      };
      var working = function () { status.className = 'ct-status busy'; status.textContent = 'Sending'; };
      var fail = function (text) { status.className = 'ct-status err'; status.textContent = text; busy(false); };
      var send = function () {
        working();
        fetch('/api/contact-submissions/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: form.elements['name'].value.trim(), email: form.elements['email'].value.trim(), message: form.elements['message'] ? form.elements['message'].value.trim() : '', company_website: trap ? trap.value : '', turnstile_token: token() })
        }).then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok && d.ok !== false, status: r.status, message: d && d.message }; });
        }).then(function (res) {
          if (!res.ok) {
            // the server's own wording for a refused address or too many attempts; otherwise the general message
            status.className = 'ct-status err';
            status.textContent = (res.status === 400 || res.status === 422 || res.status === 429) && res.message ? res.message : errMsg;
            return;
          }
          status.className = 'ct-status ok';
          status.textContent = okMsg;
          var dialKeep = form.dial ? form.dial.value : '';
          form.reset();
          if (form.dial) form.dial.value = dialKeep;
        }).catch(function () {
          status.className = 'ct-status err';
          status.textContent = errMsg;
        }).then(function () {
          busy(false);
          // a Turnstile token can be used once: ask for a fresh one for the next attempt
          if (hasCaptcha && window.turnstile) { try { window.turnstile.reset(); } catch (e) {} }
        });
      };
      working(); busy(true);
      if (!hasCaptcha || token()) { send(); return; }
      // the security check has not finished: keep the loader and send as soon as it has, so nobody presses Send twice
      var began = Date.now();
      (function wait() {
        if (token()) { send(); return; }
        if (captcha.failed) { fail('The security check could not load. Please refresh the page and try again.'); return; }
        if (captcha.ask) { status.className = 'ct-status'; status.textContent = 'Please confirm you are a person in the box above.'; }
        if (Date.now() - began > (captcha.ask ? 120000 : 12000)) {
          fail(captcha.ask ? 'Please confirm you are a person in the box above, then send again.' : 'The security check is taking too long. Please refresh the page and try again.');
          return;
        }
        setTimeout(wait, 200);
      })();
    });
  }

  /* ---------- Solutions: four full-screen banners that stack as you scroll ----------
     Each banner is sticky; the next one slides up over it while the one underneath eases back
     (slightly smaller and darker). The banner on screen opens on its still, then its filmed loop
     fades in; the others pause. Reduced motion: stills only, no easing back. */
  var svStack = $('svStack');
  if (svStack) {
    var svCards = Q('.sv-card', svStack), svFilms = svCards.map(function (c) { return c.querySelector('.sv-film'); });
    var svOn = -1, svTick = false, svTimer = 0;
    var svActivate = function (i) {
      if (i === svOn) return; svOn = i; clearTimeout(svTimer);
      if (!LITE) svFilms.forEach(function (v, k) { if (k !== i && v) filmStop(v); });   // phones: svFrame alone starts/stops films
      svCards.forEach(function (c, k) { c.classList.toggle('is-on', k === i); if (k !== i && !LITE) c.classList.remove('is-live'); });
      if (i < 0 || reduce || LITE) return;           // phones: films are started ahead of time in svFrame, no still-image hold
      var v = svFilms[i]; if (!v) return;
      svTimer = setTimeout(function () {             // hold the still for a beat, then let the footage in
        filmEnter(v, function () { return svOn === i; }, function () { if (svOn === i) svCards[i].classList.add('is-live'); });
      }, svCards[i].classList.contains('sv-held') ? 250 : 900);   // a video that starts on the photo's frame needs no long look at the photo first
    };
    var svFrame = function () {
      svTick = false;
      var vh = svCards[0].offsetHeight || innerHeight, T = parseFloat(getComputedStyle(svCards[0]).top) || 0,   // T: where banners stick (0 on desktop, below the menu on phones)
        y = (lenis ? lenis.scroll : scrollY) + T, top0 = svStack.getBoundingClientRect().top + scrollY, n = svCards.length;
      var inView = y + vh > top0 + vh * 0.35 && y < top0 + n * vh - vh * 0.35;
      svActivate(inView ? Math.max(0, Math.min(n - 1, Math.round((y - top0) / vh))) : -1);
      // phones: the text sits on the banner's dark top half, so it comes in as soon as the banner starts sliding up
      // (not only once it is the active one); otherwise the incoming banner reads as a blank black slab
      svCards.forEach(function (c, i) { var near = top0 + i * vh - y + T < innerHeight * 0.92; if (c.__near !== near) { c.__near = near; c.classList.toggle('is-near', near); } });
      if (reduce) return;
      if (LITE) svCards.forEach(function (c, i) {    // phones have no hover: a banner's film starts while the banner is still
        var top = top0 + i * vh - y + T,              // up to ~1.5 screens below, so it is already playing when it slides in;
          covered = i < n - 1 && top0 + (i + 1) * vh - y <= 0,   // it stops once the next banner fully covers it
          want = top < innerHeight * 1.5 && !covered && top0 + n * vh - y + T > 0;
        if (top < innerHeight * 3 && !covered) filmWarm(svFilms[i]);   // download it a screen earlier still
        if (c.__want === want) return; c.__want = want;
        var v = svFilms[i]; if (!v) return;
        if (want) filmEnter(v, function () { return c.__want; }, function () { if (c.__want) c.classList.add('is-live'); });
        else { filmStop(v); c.classList.remove('is-live'); }
      });
      svCards.forEach(function (c, i) {             // how far the next banner has covered this one (drives the dimming); written only when it changes
        var cover = i < n - 1 ? clamp(1 - (top0 + (i + 1) * vh - y) / vh) : 0, cv = cover.toFixed(2);
        if (c.__cv !== cv) { c.__cv = cv; c.style.setProperty('--cover', cv); }
      });
    };
    var svQueue = function () { if (!svTick) { svTick = true; requestAnimationFrame(svFrame); } };
    var svList = matchMedia('(max-width: 900px)');   // phones: banners are a plain list (no stacking), see brand.css
    if (svList.matches) {
      // each banner's video plays while any of it is on screen (starting a little before it scrolls in) and stops once it has left
      if (!reduce && 'IntersectionObserver' in window) {
        var svWarm = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) filmWarm(e.target.querySelector('.sv-film')); }); }, { rootMargin: '0px 0px 150% 0px' });
        var svIO = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            var c = e.target, v = c.querySelector('.sv-film'); if (!v) return;
            c.__want = e.isIntersecting;
            if (e.isIntersecting) filmEnter(v, function () { return c.__want; }, function () { if (c.__want) c.classList.add('is-live'); });
            else { filmStop(v); c.classList.remove('is-live'); }
          });
        }, { rootMargin: '0px 0px 25% 0px' });
        svCards.forEach(function (c) { svWarm.observe(c); svIO.observe(c); });
      }
      svCards.forEach(function (c) { c.classList.add('is-on', 'is-near'); });
    } else {
    addEventListener('scroll', svQueue, { passive: true }); if (lenis) lenis.on('scroll', svQueue); addEventListener('resize', svQueue);
    svFrame();
    }
  }

  /* ---------- Intelligent Robots: the card you point at (or tap) plays its film ---------- */
  var robotCards = Q('.cp-robots .prod');
  if (robotCards.length) {
    var stopFilm = function (c) { var v = c.querySelector('.prod-film'); if (v) filmStop(v); c.classList.remove('is-playing'); };
    var startFilm = function (c) {
      var v = c.querySelector('.prod-film'); if (!v) return;
      robotCards.forEach(function (o) { if (o !== c) stopFilm(o); });
      filmPlay(v);
      var on = function () { c.classList.add('is-playing'); };
      if (!v.paused && v.readyState > 2) on(); else v.addEventListener('playing', on, { once: true });
    };
    window.__robotsOff = function () { robotCards.forEach(stopFilm); };
    /* The text of an open card rises line by line (client request, 14 Dec), like the site's other body text. Only where
       cards open on hover. The text has the width of a fully open card at all times (brand.css), so its lines are
       known before the card opens: each is wrapped as .pl > .pli (class .lr on the paragraph) and brand.css does the
       rest on :hover. Cut again after a resize or when the fonts arrive, at the next pointer over the row. */
    if (matchMedia('(min-width: 901px) and (hover: hover)').matches && !reduce && document.createRange) {
      var descs = Q('.cp-robots .prod-desc'), descCut = false;
      descs.forEach(function (p) { p.__txt = p.textContent; });
      var cutDescs = function () {
        if (descCut) return;
        descs.forEach(function (p) {
          p.classList.remove('lr'); p.textContent = p.__txt;
          var node = p.firstChild; if (!node || !p.getClientRects().length) return;
          var range = document.createRange(), lines = [], top = null, re = /\S+/g, m;
          while ((m = re.exec(p.__txt))) {
            range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
            var r = range.getClientRects()[0]; if (!r) continue;
            if (top === null || r.top - top > r.height * .5) { lines.push([]); top = r.top; }
            lines[lines.length - 1].push(m[0]);
          }
          if (!lines.length) return;
          p.textContent = '';
          lines.forEach(function (ws, i) {
            var l = document.createElement('span'), li = document.createElement('span');
            l.className = 'pl'; li.className = 'pli'; li.textContent = ws.join(' ') + (i < lines.length - 1 ? ' ' : ''); li.style.setProperty('--i', i);
            l.appendChild(li); p.appendChild(l);
          });
          p.style.setProperty('--st', lines.length > 6 ? '50ms' : '80ms');   // the site's steps: quicker for a long text
          p.classList.add('lr'); descCut = true;
        });
      };
      var descRow = document.querySelector('.cp-robots .prod-row');
      if (descRow) { descRow.addEventListener('pointerenter', cutDescs); descRow.addEventListener('focusin', cutDescs); }
      addEventListener('resize', function () { descCut = false; }, { passive: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { descCut = false; cutDescs(); }); else cutDescs();
    }
    var hoverable = matchMedia('(hover: hover)').matches;
    robotCards.forEach(function (c) {
      if (hoverable) { c.addEventListener('pointerenter', function () { startFilm(c); }); c.addEventListener('pointerleave', function () { stopFilm(c); }); }
      else if ('IntersectionObserver' in window && c.querySelector('.prod-film')) {
        // touch screens have no hover: each robot film plays on its own while its card is on screen
        var fv = c.querySelector('.prod-film'); fv.muted = true; fv.setAttribute('muted', ''); fv.setAttribute('playsinline', '');
        new IntersectionObserver(function (es) {
          if (es[0].isIntersecting) { filmPlay(fv); var on = function () { c.classList.add('is-playing'); }; if (!fv.paused && fv.readyState > 2) on(); else fv.addEventListener('playing', on, { once: true }); }
          else stopFilm(c);
        }, { rootMargin: '0px 0px 60% 0px', threshold: 0 }).observe(c);   // starts while the card is still just below the screen
      }
      c.addEventListener('focusin', function () { startFilm(c); }); c.addEventListener('focusout', function () { stopFilm(c); });
    });
  }

  /* ---------- About: the soundbite reel rolls every 5s (bars show progress); pause anytime ---------- */
  var reel = $('abReel');
  if (reel) {
    var slidesR = Q('.ab-slide', reel), barsR = Q('.ab-reel-bars i', reel), reelBtn = $('abReelPause'), reelOn = 0;
    var showSlide = function (k) {
      reelOn = (k + slidesR.length) % slidesR.length;
      slidesR.forEach(function (s, i) { s.classList.toggle('on', i === reelOn); s.setAttribute('aria-hidden', String(i !== reelOn)); });
      barsR.forEach(function (b, i) { b.classList.toggle('done', i < reelOn); b.classList.toggle('on', i === reelOn); });
      reel.classList.remove('run'); void reel.offsetWidth; reel.classList.add('run');
    };
    barsR.forEach(function (b, i) { b.querySelector('b').addEventListener('animationend', function () { if (i === reelOn) showSlide(reelOn + 1); }); });
    var setHeld = function (h) { reel.classList.toggle('is-paused', h); reelBtn.classList.toggle('is-paused', h); reelBtn.setAttribute('aria-pressed', String(h)); reelBtn.setAttribute('aria-label', h ? 'Play the soundbites' : 'Pause the soundbites'); };
    reelBtn.addEventListener('click', function () { setHeld(!reel.classList.contains('is-paused')); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { reel.classList.toggle('is-off', !es[0].isIntersecting); }, { threshold: 0.2 }).observe(reel);
    setHeld(reduce); showSlide(0);
  }

  /* ---------- contact: dialling code from the visitor's region; starter line in the message ---------- */
  var dial = $('ctDial');
  if (dial) {
    var DIAL = [['AE','+971'],['SA','+966'],['QA','+974'],['KW','+965'],['BH','+973'],['OM','+968'],['EG','+20'],['JO','+962'],['LB','+961'],['MA','+212'],['TR','+90'],['IN','+91'],['PK','+92'],['GB','+44'],['US','+1'],['CA','+1'],['DE','+49'],['FR','+33'],['IT','+39'],['ES','+34'],['NL','+31'],['CH','+41'],['SG','+65'],['MY','+60'],['ID','+62'],['PH','+63'],['CN','+86'],['JP','+81'],['KR','+82'],['AU','+61'],['ZA','+27'],['NG','+234'],['KE','+254']];
    var TZ = { 'Asia/Dubai':'AE','Asia/Riyadh':'SA','Asia/Qatar':'QA','Asia/Kuwait':'KW','Asia/Bahrain':'BH','Asia/Muscat':'OM','Africa/Cairo':'EG','Asia/Amman':'JO','Asia/Beirut':'LB','Africa/Casablanca':'MA','Europe/Istanbul':'TR','Asia/Kolkata':'IN','Asia/Calcutta':'IN','Asia/Karachi':'PK','Europe/London':'GB','America/Toronto':'CA','America/Vancouver':'CA','Europe/Berlin':'DE','Europe/Paris':'FR','Europe/Rome':'IT','Europe/Madrid':'ES','Europe/Amsterdam':'NL','Europe/Zurich':'CH','Asia/Singapore':'SG','Asia/Kuala_Lumpur':'MY','Asia/Jakarta':'ID','Asia/Manila':'PH','Asia/Shanghai':'CN','Asia/Tokyo':'JP','Asia/Seoul':'KR','Australia/Sydney':'AU','Australia/Melbourne':'AU','Africa/Johannesburg':'ZA','Africa/Lagos':'NG','Africa/Nairobi':'KE' };
    var flag = function (cc) { return String.fromCodePoint.apply(null, cc.split('').map(function (ch) { return 127397 + ch.charCodeAt(0); })); };
    dial.innerHTML = DIAL.map(function (d) { return '<option value="' + d[1] + '" data-cc="' + d[0] + '">' + flag(d[0]) + ' ' + d[0] + ' ' + d[1] + '</option>'; }).join('');
    var cc = '';
    try { var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; cc = TZ[tz] || (tz.indexOf('America/') === 0 ? 'US' : ''); } catch (e) {}
    if (!cc) { var lang = (navigator.languages && navigator.languages[0]) || navigator.language || ''; var m = lang.match(/-([A-Z]{2})$/i); if (m) cc = m[1].toUpperCase(); }
    var opt = dial.querySelector('option[data-cc="' + (cc || 'AE') + '"]') || dial.querySelector('option[data-cc="AE"]');
    dial.value = opt.value; opt.selected = true;
  }
  var ctMsg = $('ctMsg');
  if (ctMsg) ctMsg.addEventListener('focus', function () { var v = ctMsg.value; requestAnimationFrame(function () { try { ctMsg.setSelectionRange(v.length, v.length); } catch (e) {} }); });

  /* ---------- scroll reveals ([data-rv]): each element plays once as it enters the viewport ----------
     rise = fade up · fade = fade in · open = media frame opens from a slight inset · unveil = photo wipes up.
     Groups with data-rv-stagger="ms" cascade their children; About cards offset by column.
     Content is hidden only once this script runs, and never with reduced motion. */
  var rvEls = Q('[data-rv]');
  if (rvEls.length && !reduce && 'IntersectionObserver' in window) {
    Q('[data-rv-stagger]').forEach(function (g) {
      var step = +g.getAttribute('data-rv-stagger') || 100;
      Q('[data-rv]', g).forEach(function (el, i) { el.style.setProperty('--d', (i * step) + 'ms'); });
    });
    Q('.ab-person').forEach(function (card, i) {
      var off = (i % 2) * 120;
      Q('[data-rv]', card).forEach(function (el) { var d = parseFloat(el.style.getPropertyValue('--d')) || 0; el.style.setProperty('--d', (d + off) + 'ms'); });
    });
    root.classList.add('js-rv');
    // media that start fully clipped ("open" / "unveil") have no visible area, so the observer would never
    // see them enter (and their lazy images would never load): watch their always-visible parent instead
    var rvMap = new Map();
    rvEls.forEach(function (el) {
      var kind = el.getAttribute('data-rv'), t = (kind === 'open' || kind === 'unveil') ? el.parentElement : el;
      if (!rvMap.has(t)) rvMap.set(t, []);
      rvMap.get(t).push(el);
    });
    var rvIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        (rvMap.get(e.target) || []).forEach(function (el) { el.classList.add('is-in'); });
        rvIO.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    rvMap.forEach(function (els, t) { rvIO.observe(t); });
    // safety net: if nothing has revealed shortly after load (observer not running), show everything.
    // Website: only when something that should have revealed is actually on screen. The build switched every reveal off
    // whenever nothing had revealed after 1.5s, which is always the case on a page that opens on the hero (nothing with
    // [data-rv] is in view yet), so the home page never played them while About Us did.
    setTimeout(function () {
      if (document.querySelector('[data-rv].is-in')) return;
      var vh = window.innerHeight, stuck = false;
      rvMap.forEach(function (els, t) { var r = t.getBoundingClientRect(); if (r.height && r.top < vh * 0.7 && r.bottom > vh * 0.2) stuck = true; });
      if (stuck) { rvIO.disconnect(); root.classList.remove('js-rv'); }
    }, 1500);
  }

  /* ---------- About: the intro film plays while on screen (not with reduced motion) and can be paused ---------- */
  var abVid = $('abVid'), abPause = $('abPause');
  if (abVid && abPause) {
    var userPaused = reduce;
    var setBtn = function () { var p = abVid.paused; abPause.setAttribute('aria-pressed', String(p)); abPause.setAttribute('aria-label', p ? 'Play the film' : 'Pause the film'); abPause.classList.toggle('is-paused', p); };
    abPause.addEventListener('click', function () { if (abVid.paused) { userPaused = false; var pr = abVid.play(); if (pr && pr.catch) pr.catch(function () {}); } else { userPaused = true; abVid.pause(); } });
    abVid.addEventListener('play', setBtn); abVid.addEventListener('pause', setBtn); setBtn();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && !userPaused) { var pr = abVid.play(); if (pr && pr.catch) pr.catch(function () {}); } else if (!es[0].isIntersecting) abVid.pause();
    }, { threshold: 0.3 }).observe(abVid);
  }

  /* ---------- full-video lightbox (hero "Full video") ---------- */
  /* ---------- Command and control: the main feed plays its footage on hover (tap on touch) ---------- */
  // one feed per video tab (Fleet orchestration, Command and control); each is driven on its own.
  // __ccxPlay(k) / __ccxWarm(k) act on the feed of tab k (all of them without k); __ccxStop(k) stops every feed except tab k's;
  // __ccxSync() lets each feed decide again (playing: its tab is open and it is on screen).
  var ccxFeeds = Q('.cp-ccx .ccx-feed--main').map(function (ccxMain) {
    var ccxV = ccxMain.querySelector('.ccx-film'), panel = ccxMain.closest('.cp-panel');
    var f = { k: panel ? +panel.getAttribute('data-panel') : -1 };
    // as on Solutions: the photo is the video's frame at its start time (#t= on its address); the video is held on
    // that frame while it fades in, then moves, and every play starts from there again (filmEnter)
    f.play = function () { f.on = true; filmEnter(ccxV, function () { return f.on; }, function () { if (f.on) ccxMain.classList.add('is-playing'); }); };
    f.stop = function () { f.on = false; filmStop(ccxV); ccxMain.classList.remove('is-playing'); };
    f.warm = function () { filmWarm(ccxV); };
    ccxV.muted = true; ccxV.defaultMuted = true; ccxV.setAttribute('muted', ''); ccxV.setAttribute('playsinline', '');
    // The video plays by itself while its tab is open and the feed is on screen (client request, 14 Dec; before, a
    // mouse had to be over it). Not under reduced motion: the photo stays.
    f.sync = function () { if (!reduce && f.vis && panel && panel.classList.contains('on')) { if (!f.on) f.play(); } else if (f.on) f.stop(); };
    if (reduce) { /* the photo only */ }
    else if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { f.vis = es[0].isIntersecting; f.sync(); },
        LITE ? { rootMargin: '0px 0px 60% 0px', threshold: 0 } : { threshold: .25 }).observe(ccxMain);   // phones: starts just before it is on screen
    } else { f.vis = true; f.sync(); }
    return f;
  });
  if (ccxFeeds.length) {
    var ccxEach = function (fn, pick) { ccxFeeds.forEach(function (f) { if (pick(f)) f[fn](); }); };
    window.__ccxPlay = function (k) { ccxEach('play', function (f) { return k === undefined || f.k === k; }); };
    window.__ccxWarm = function (k) { ccxEach('warm', function (f) { return k === undefined || f.k === k; }); };
    window.__ccxStop = function (k) { ccxEach('stop', function (f) { return f.k !== k; }); };
    window.__ccxSync = function () { ccxFeeds.forEach(function (f) { f.sync(); }); };   // after a tab change
  }
  var filmBox = $('filmBox'), filmVid = $('filmVid');
  if (filmBox) {
    var openFilm = function () { filmBox.hidden = false; window.scrollLock.on(); var p = filmVid.play(); if (p && p.catch) p.catch(function () {}); $('filmClose').focus(); };
    var closeFilm = function () { filmVid.pause(); filmBox.hidden = true; window.scrollLock.off(); };
    Q('[data-film]').forEach(function (b) { b.addEventListener('click', openFilm); });
    $('filmClose').addEventListener('click', closeFilm);
    filmBox.addEventListener('click', function (e) { if (e.target === filmBox) closeFilm(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !filmBox.hidden) closeFilm(); });
  }

  /* ---------- light shards (hero + footer): the site's existing drifting field ---------- */
  function shards(cv, host, density) {
    if (!cv || !host) return;
    var cx = cv.getContext('2d'), list = [], W = 0, Hh = 0, last = 0, lastY = scrollY, vel = 0, mx = 0, my = 0;
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function mk(fresh) {
      var r = Math.random();
      return { x: rnd(-1.6, 1.6), y: rnd(-1.1, 1.1), z: fresh ? rnd(0.15, 1) : 1, len: rnd(0.08, 0.4),
        wid: Math.random() < 0.55 ? 0 : rnd(0.006, 0.026), ang: rnd(-1.15, -0.85) + (Math.random() < 0.2 ? Math.PI / 2 : 0),
        col: r < 0.82 ? [214, 222, 232] : r < 0.93 ? [138, 171, 200] : [183, 119, 84], tw: rnd(0, 6.28) };
    }
    for (var i = 0; i < (innerWidth < 760 ? density * 0.55 : density); i++) list.push(mk(true));
    function size() { var d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; Hh = cv.clientHeight; cv.width = W * d; cv.height = Hh * d; cx.setTransform(d, 0, 0, d, 0, 0); }
    addEventListener('resize', size); size();
    addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
    var on = true, rid = 0;
    function frame(t) {
      rid = on ? requestAnimationFrame(frame) : 0;
      var dt = Math.min(64, t - (last || t)); last = t;
      var y = scrollY; vel += ((y - lastY) - vel) * 0.2; lastY = y;
      var speed = reduce ? 0 : 1 + Math.min(14, Math.abs(vel) * 0.6);
      cx.clearRect(0, 0, W, Hh);
      var f = Math.min(W, Hh) * 0.9, ox = W / 2 + mx * -40, oy = Hh / 2 + my * -30;
      for (var i = 0; i < list.length; i++) {
        var s = list[i];
        s.z -= dt * speed * 0.00011;
        if (s.z < 0.06) list[i] = s = mk(false);
        var k = 1 / s.z, px = ox + s.x * f * k * 0.5, py = oy + s.y * f * k * 0.5;
        var L = s.len * f * k * 0.35, dx = Math.cos(s.ang) * L, dy = Math.sin(s.ang) * L;
        var a = clamp((1 - s.z) * 1.4) * clamp(s.z * 6) * (0.55 + 0.45 * Math.sin(t * 0.0012 + s.tw)) * 0.8;
        if (a < 0.01) continue;
        var c = s.col, g = cx.createLinearGradient(px - dx / 2, py - dy / 2, px + dx / 2, py + dy / 2);
        g.addColorStop(0, 'rgba(' + c + ',0)'); g.addColorStop(0.55, 'rgba(' + c + ',' + (a * 0.9).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + c + ',' + (a * 0.15).toFixed(3) + ')');
        if (s.wid === 0) { cx.strokeStyle = g; cx.lineWidth = Math.max(0.6, k * 0.5); cx.beginPath(); cx.moveTo(px - dx / 2, py - dy / 2); cx.lineTo(px + dx / 2, py + dy / 2); cx.stroke(); }
        else {
          var w = s.wid * f * k * 0.35, nx = -Math.sin(s.ang) * w, ny = Math.cos(s.ang) * w;
          cx.fillStyle = g; cx.beginPath();
          cx.moveTo(px - dx / 2, py - dy / 2); cx.lineTo(px + dx / 2 + nx * 0.3, py + dy / 2 + ny * 0.3);
          cx.lineTo(px + dx / 2 + nx, py + dy / 2 + ny); cx.lineTo(px - dx / 2 + nx * 0.7, py - dy / 2 + ny * 0.7);
          cx.closePath(); cx.fill();
        }
      }
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      on = es[0].isIntersecting; if (on && !rid) { last = 0; rid = requestAnimationFrame(frame); }
    }).observe(host);
    rid = requestAnimationFrame(frame);
  }
  shards($('fx'), document.querySelector('.hero2'), 48);
  shards($('tfFx'), $('footer'), 64);

  /* ---------- phones: hamburger menu ---------- */
  var burger = document.querySelector('.nav-burger'), mnav = $('mnav');
  if (burger && mnav) {
    var setMenu = function (on) {
      if (root.classList.contains('menu-on') === on) return;
      root.classList.toggle('menu-on', on);
      burger.setAttribute('aria-expanded', String(on)); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
      mnav.setAttribute('aria-hidden', String(!on)); if ('inert' in mnav) mnav.inert = !on;
      if (on) window.scrollLock.on(); else window.scrollLock.off();
    };
    if ('inert' in mnav) mnav.inert = true;
    burger.addEventListener('click', function () { setMenu(!root.classList.contains('menu-on')); });
    // a menu link (or the logo / Contact Us in the header) closes the menu first, then the page scrolls there as usual
    mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    if (nav) nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    var brandLink = $('brand'); if (brandLink) brandLink.addEventListener('click', function () { setMenu(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('menu-on')) { setMenu(false); burger.focus(); } });
    var wide = matchMedia('(min-width: 761px)'), onWide = function () { if (wide.matches) setMenu(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);
  }
})();

/* ---------- videos beside text (About): a .ab-video box holds a <video> and its pause button ----------
   Website addition: in the design build this was an inline script in about.html tied to two ids. Here it works on
   every .ab-video box, so the sections can be used on any page.
   - The page's opening video (data-autoplay) plays muted on a loop as soon as the page is open; the button pauses it.
   - A video beside text plays only while it is on screen, until the visitor uses the button. With several videos
     (data-films, separated by "|") they play one after the other and start again; a single video loops. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.ab-video'), function (box) {
    var v = box.querySelector('video'), b = box.querySelector('.ab-pause'); if (!v || !b) return;
    var play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    var show = function (on) { b.classList.toggle('is-paused', !on); b.setAttribute('aria-pressed', String(!on)); b.setAttribute('aria-label', on ? 'Pause the video' : 'Play the video'); };
    if (v.hasAttribute('data-autoplay')) {
      // The markup's "autoplay" starts it the moment the browser reads the page, before any script: no wait.
      // Behind the loader it is stopped, and started again from its first frame when the loader lifts.
      var used = false, html = document.documentElement;
      if (reduce) { v.removeAttribute('autoplay'); v.pause(); show(false); }
      else if (html.classList.contains('ld-lock')) {
        v.removeAttribute('autoplay'); v.pause();
        var mo = new MutationObserver(function () {
          if (html.classList.contains('ld-lock')) return;
          mo.disconnect(); if (used) return;
          var m = /#t=([\d.]+)/.exec(v.getAttribute('src') || ''); try { v.currentTime = m ? +m[1] : 0; } catch (e) {}
          play();
        });
        mo.observe(html, { attributes: true, attributeFilter: ['class'] });
      }
      b.addEventListener('click', function () { used = true; var on = v.paused; if (on) play(); else v.pause(); show(on); });
      return;
    }
    var user = false, list = (v.getAttribute('data-films') || v.getAttribute('src') || '').split('|').filter(Boolean), at = 0;
    var set = function (on) { if (on) play(); else v.pause(); show(on); };
    b.addEventListener('click', function () { user = true; clearTimeout(wait); set(v.paused); });
    if (list.length > 1) v.addEventListener('ended', function () { at = (at + 1) % list.length; v.src = list[at]; play(); });
    else v.loop = true;
    // the first time it comes on screen the cover image is held for a beat (0.3s), then it plays;
    // after that it simply stops and carries on as it leaves and returns
    var first = true, wait = 0;
    if (!reduce && 'IntersectionObserver' in window) new IntersectionObserver(function (es) {
      if (user) return;
      var on = es[0].isIntersecting; clearTimeout(wait);
      if (on && first) wait = setTimeout(function () { first = false; if (!user) set(true); }, 300);
      else set(on);
    }, { threshold: .15 }).observe(v);
  });
})();

/* ---------- contact form: the page keeps scrolling when the pointer is over the Message box ----------
   Website addition. The box carries data-lenis-prevent so the wheel scrolls its own text, but that also froze the
   page whenever the pointer rested on the box, even an empty one. The attribute is now kept only while the box can
   actually scroll in the direction of the wheel; otherwise the wheel goes to the page as everywhere else. */
(function () {
  var msg = document.getElementById('ctMsg'); if (!msg) return;
  var sync = function (e) {
    var can = msg.scrollHeight > msg.clientHeight + 1;
    if (can && e && e.deltaY) can = e.deltaY < 0 ? msg.scrollTop > 0 : msg.scrollTop + msg.clientHeight < msg.scrollHeight - 1;
    if (can) msg.setAttribute('data-lenis-prevent', ''); else msg.removeAttribute('data-lenis-prevent');
  };
  msg.addEventListener('wheel', sync, { passive: true });
  sync();
  /* the box grows with the text once it is full, up to the max-height in brand.css */
  var grow = function () { msg.style.height = 'auto'; msg.style.height = (msg.scrollHeight + 2) + 'px'; sync(); };
  msg.addEventListener('input', grow);
  if (msg.form) msg.form.addEventListener('reset', function () { setTimeout(grow, 0); });
  if (msg.value) grow();
})();

/* ---------- solutions: a banner's text comes in once, as the banner arrives, and stays ----------
   Website addition (11 Dec, client request). In the design build the text is tied to "this is the active banner"
   (.is-on), which only becomes true when the banner is half way up the screen: until then its dark panel slides in
   empty, the text then pops in while the banner is still moving, and it fades out again as soon as the next banner
   becomes the active one. Here the text is tied to the banner being on screen instead (.sv-in): it comes in when the
   banner's top edge passes three quarters of the way down the screen, and only resets once the banner has left the
   screen again at the bottom. The timing is in brand.css. */
(function () {
  var cards = [].slice.call(document.querySelectorAll('.sv-card')); if (!cards.length) return;
  var tick = false;
  var frame = function () {
    tick = false;
    var vh = innerHeight;
    cards.forEach(function (c) {
      var on = c.getBoundingClientRect().top < vh;
      if (on !== c.__in) { c.__in = on; c.classList.toggle('sv-in', on); }
      // each group of text comes in when it is itself on screen (its top edge 10% above the bottom of the screen):
      // the name and tagline as the banner arrives, the description and button later, when the banner has risen far
      // enough to show them. Timed from the banner alone, the lower group played below the screen, unseen.
      (c.__groups || []).forEach(function (g) {
        var show = on && g.length > 0 && (g.shown || g[0].getBoundingClientRect().top < vh * 0.9);
        if (show !== !!g.shown) { g.shown = show; g.forEach(function (el) { el.classList.toggle('in', show); }); }
      });
    });
  };
  var queue = function () { if (!tick) { tick = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  /* The text uses the hero's entrance: the name, the tagline and the description are split into the lines the
     browser laid them out in (.pl > .pli, as in the hero's paragraph) and each line rises from behind its own edge;
     the button fades up after the last line. --i is the place of each line in the banner's sequence (brand.css turns
     it into a delay). Desktop only, not with reduced motion; the lines are measured again when the window or the
     fonts change. */
  var mq = matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)');
  var build = function () {
    cards.forEach(function (c) {
      var body = c.querySelector('.sv-body'); if (!body) return;
      var i = 0, upper = [], lower = [], was = c.__groups || [];
      upper.shown = was[0] && was[0].shown; lower.shown = was[1] && was[1].shown;
      c.__groups = [upper];
      [].forEach.call(body.children, function (el) {
        if (/(^|\s)sv-desc(\s|$)/.test(el.className)) i = 0;            // the lower group (description, button) has its own sequence
        var isText = /(^|\s)sv-(name|line)(\s|$)/.test(el.className);
        if (isText) { if (el.__text == null) el.__text = el.textContent; el.textContent = el.__text; el.classList.remove('is-lines'); }
        if (getComputedStyle(el).display === 'none') return;
        // the description and the button under it do not animate (client decision, 11 Dec): they are simply there
        // when the banner slides in. Only the name and tagline play the entrance.
        if (lower.length || /(^|\s)sv-desc(\s|$)/.test(el.className)) { lower.push(el); el.classList.add('still'); return; }
        upper.push(el);
        if (!isText || !mq.matches) { el.style.setProperty('--i', i++); return; }
        var words = el.__text.split(/\s+/).filter(Boolean), lines = [], top = null;
        el.textContent = '';
        words.forEach(function (w, k) { var s = document.createElement('span'); s.textContent = w; el.appendChild(s); if (k < words.length - 1) el.appendChild(document.createTextNode(' ')); });
        [].forEach.call(el.children, function (s) { var y = s.offsetTop; if (top === null || Math.abs(y - top) > 2) { lines.push([]); top = y; } lines[lines.length - 1].push(s.textContent); });
        el.textContent = '';
        lines.forEach(function (ws, k) {
          var l = document.createElement('span'), li = document.createElement('span');
          l.className = 'pl'; li.className = 'pli'; li.textContent = ws.join(' '); li.style.setProperty('--i', i++);
          l.appendChild(li); el.appendChild(l); if (k < lines.length - 1) el.appendChild(document.createTextNode(' '));
        });
        el.classList.add('is-lines');
      });
    });
  };
  var again = 0;
  addEventListener('resize', function () { clearTimeout(again); again = setTimeout(build, 150); });
  if (mq.addEventListener) mq.addEventListener('change', build);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  build();
  frame();
})();

/* ---------- menu: one dot that slides ----------
   Website addition (11 Dec, client request). In the design build every menu link has its own dot, which pops in and
   out. Here a single dot (.nav-dot) sits under the link being pointed at or focused, otherwise under the current
   one (the section in view, the page, or the link just picked), and slides between them. When there is nothing to
   mark it fades out, and it fades back in at its new place without sliding in from the old one. */
(function () {
  var links = document.querySelector('.nav-links'); if (!links) return;
  var items = [].slice.call(links.querySelectorAll('.nav-item > a')); if (!items.length) return;
  var dot = document.createElement('span'); dot.className = 'nav-dot'; dot.setAttribute('aria-hidden', 'true');
  links.appendChild(dot); links.classList.add('has-dot');
  var hover = null, shown = false;
  var place = function () {
    var a = hover || links.querySelector('.nav-item > a.is-picked') || links.querySelector('.nav-item > a[aria-current="true"]');
    if (!a) { shown = false; dot.style.opacity = '0'; return; }
    var lr = links.getBoundingClientRect(), ar = a.getBoundingClientRect();
    var x = ar.left + ar.width / 2 - lr.left - links.clientLeft, y = ar.bottom - lr.top - links.clientTop - 7;
    if (!shown) { dot.style.transition = 'opacity .25s'; dot.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; void dot.offsetWidth; dot.style.transition = ''; }
    else dot.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    shown = true; dot.style.opacity = '1';
  };
  items.forEach(function (a) {
    a.addEventListener('mouseenter', function () { hover = a; place(); });
    a.addEventListener('focus', function () { hover = a; place(); });
    a.addEventListener('blur', function () { if (hover === a) { hover = null; place(); } });
  });
  links.addEventListener('mouseleave', function () { hover = null; place(); });
  if ('MutationObserver' in window) new MutationObserver(place).observe(links, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'class'] });
  addEventListener('resize', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  place();
})();

/* ---------- hero: the paragraph comes in line by line, on the headline's clock ----------
   Website addition (11 Dec, client request). In the design build the paragraph and the button fade in together as
   one block, half a second after the headline's words rise. Here the hero reads top to bottom as one sequence:
   headline words, then each line of the paragraph rising from behind its own edge like the headline does, then the
   button (delays in brand.css). The lines are measured from the paragraph as the browser laid it out, and their
   delays are counted from where the headline's own animation is right now, so they stay in step whether this script
   runs early, late or while the loader holds the hero. Once the last line is in, the paragraph is put back as plain
   text, so it re-wraps normally on resize. */
(function () {
  var root = document.documentElement, hero = document.querySelector('.hero2'), para = document.getElementById('para');
  if (!hero || !para || !root.classList.contains('h-js')) return;
  var plain = function () { para.classList.add('is-in'); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('in-preview') || !para.getAnimations) { plain(); return; }
  var text = para.textContent, START = 300, STEP = 80, over = false;
  var finish = function () { if (over) return; over = true; para.textContent = text; plain(); };
  var split = function () {
    if (over) return;
    var lead = hero.querySelector('.wi'), anim = lead && lead.getAnimations()[0];
    if (!anim) { finish(); return; }                       // the headline has already finished: nothing to keep step with
    var at = Number(anim.currentTime) || 0, words = text.split(/\s+/).filter(Boolean), lines = [], top = null;
    para.textContent = '';
    words.forEach(function (w, i) { var s = document.createElement('span'); s.textContent = w; para.appendChild(s); if (i < words.length - 1) para.appendChild(document.createTextNode(' ')); });
    [].forEach.call(para.children, function (s) { var t = s.offsetTop; if (top === null || Math.abs(t - top) > 2) { lines.push([]); top = t; } lines[lines.length - 1].push(s.textContent); });
    para.textContent = '';
    lines.forEach(function (ws, i) {
      var l = document.createElement('span'), li = document.createElement('span');
      l.className = 'pl'; li.className = 'pli'; li.textContent = ws.join(' '); li.style.animationDelay = (START + i * STEP - at) + 'ms';
      l.appendChild(li); para.appendChild(l); if (i < lines.length - 1) para.appendChild(document.createTextNode(' '));
    });
    para.parentNode.style.setProperty('--pl', lines.length);   // the button follows the last line
    plain();
  };
  para.addEventListener('animationend', function (e) { var last = para.lastElementChild; if (last && e.target === last.firstChild) finish(); });
  split();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(split);   // the wrap can change once the fonts are in
})();

/* "Back to top" (website change, 11 Dec, client request): the round button is fixed to the bottom right corner and
   only shows once the visitor is a screen down the page. At the footer the copyright line pushes it up as it scrolls
   in (--lift, in px), so the button always sits 14px above that line instead of over it. brand.css has the look. */
(function () {
  var b = document.getElementById('toTop');
  if (!b) return;
  var on = null, busy = false, lift = 0, copy = document.querySelector('.ft3-meta');
  var check = function () {
    busy = false;
    var y = window.scrollY || 0;
    var now = y > window.innerHeight * 0.9;
    if (now !== on) { on = now; b.classList.toggle('on', now); }
    // where the button's bottom edge rests (its own CSS bottom), against the top of the copyright line
    var rest = window.innerHeight - (parseFloat(getComputedStyle(b).bottom) || 24);
    var up = copy ? Math.max(0, Math.round(rest - (copy.getBoundingClientRect().top - 14))) : 0;
    if (up !== lift) { lift = up; b.style.setProperty('--lift', up); }
  };
  var ask = function () { if (!busy) { busy = true; requestAnimationFrame(check); } };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  check();
})();

/* Body text comes in line by line, like the hero's paragraph (website change, 11 Dec, client request).
   Each paragraph is cut into the lines it wraps to (.pl > .pli, numbered --i) and brand.css raises them from behind
   their own edge on .is-in. Once they are in, the paragraph's own markup is put back, so it wraps normally again.
   Two kinds:
   - short text that fades up with a section in the build ([data-rv="rise"]: the Solutions intro, the line under a
     page title, the paragraphs beside a video or the photo reel) moves as one block, when the reveal observer adds .is-in;
   - an article's text (paragraphs, the quote, the list under "About the companies" with its small headings) and the contact section's intro
     go paragraph by paragraph, each when it comes into view itself (.lxc on the container, .is-in added here), so a
     page of text never queues up.
   The questions of the Questions list come in the same way, one after the other; their answers and a policy page
   are left alone. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('js-rv') || root.classList.contains('in-preview') || !document.createRange) return;
  var blocks = [].filter.call(document.querySelectorAll('p[data-rv="rise"], .ab-txt-body[data-rv="rise"]'), function (b) { return !b.closest('.pr-text, .lg-body, .faq-list'); });
  var items = blocks.map(function (b) {
    var ps = b.tagName === 'P' ? [b] : [].slice.call(b.querySelectorAll('p'));
    return { el: b, ps: ps, html: ps.map(function (p) { return p.innerHTML; }), done: false };
  });
  // an article's text and the contact intro: every paragraph and quote is its own item, watched by its own observer
  var own = [];
  [].forEach.call(document.querySelectorAll('.pr-text, .pr-list, .ct-intro, .faq-list, .cp2 .cp-list'), function (c) {
    c.classList.add('lxc');
    // in the Questions list it is the questions that come in, one after the other (80ms apart when several are in view)
    // and so do the names of the Products tabs on the home page, so the two accordions arrive alike
    var faq = (c.classList.contains('faq-list') && !c.classList.contains('pr-list')) || c.classList.contains('cp-list');
    [].forEach.call(c.querySelectorAll(c.classList.contains('cp-list') ? '.cp-tx' : faq ? 'summary > span' : 'h3, p, blockquote, figcaption'), function (p, i) {
      if (faq) p.style.setProperty('--d', (i * 80) + 'ms');
      var it = { el: p, ps: [p], html: [p.innerHTML], done: false }; items.push(it); own.push(it);
    });
  });
  if (!items.length) return;
  var restore = function (it) { it.ps.forEach(function (p, i) { p.innerHTML = it.html[i]; }); };
  // the lines a paragraph wraps to, read from where each word sits (line breaks in the markup count too)
  var linesOf = function (p) {
    var walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null), range = document.createRange(), lines = [], top = null, n;
    while ((n = walker.nextNode())) {
      var re = /\S+/g, m;
      while ((m = re.exec(n.nodeValue))) {
        range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
        var r = range.getClientRects()[0]; if (!r) continue;
        if (top === null || Math.abs(r.top - top) > 4) { lines.push([]); top = r.top; }
        lines[lines.length - 1].push(m[0]);
      }
    }
    return lines.map(function (ws) { return ws.join(' '); });
  };
  var split = function (it) {
    if (it.done) return;
    // already in, or the reveals were switched off by their safety net: plain text
    if (it.el.classList.contains('is-in') || !root.classList.contains('js-rv')) { finish(it); return; }
    restore(it);
    var all = it.ps.map(linesOf), i = 0, total = all.reduce(function (s, l) { return s + l.length; }, 0);
    if (!total) return;
    it.ps.forEach(function (p, k) {
      p.textContent = '';
      all[k].forEach(function (t) {
        var l = document.createElement('span'), li = document.createElement('span');
        l.className = 'pl'; li.className = 'pli'; li.textContent = t; li.style.setProperty('--i', i++);
        l.appendChild(li); p.appendChild(l);
      });
    });
    it.el.style.setProperty('--st', total > 6 ? '50ms' : '80ms');   // a longer text runs a little quicker, line to line
    // a button row right under the text follows its last line, as the hero's button does (brand.css shows it with the text)
    var cta = it.el.nextElementSibling;
    if (cta && cta.matches('.ab-ctas[data-rv]')) cta.style.setProperty('--d', ((parseFloat(it.el.style.getPropertyValue('--d')) || 0) + total * (total > 6 ? 50 : 80) + 80) + 'ms');   // one step after the last line starts
    it.el.classList.add('lx');
  };
  var finish = function (it) { if (it.done) return; it.done = true; restore(it); it.el.classList.remove('lx'); };
  items.forEach(function (it) {
    split(it);
    it.el.addEventListener('transitionend', function (e) {
      var last = it.el.querySelectorAll('.pli'); last = last[last.length - 1];
      if (last && e.target === last && it.el.classList.contains('is-in')) finish(it);
    });
  });
  // Every split text is started here, when its first line is a little way into the screen. The site's reveal observer
  // waits for 12% of the element, which for a tall block ("What we do") meant a screen with a title and a hole under it.
  {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in'); io.unobserve(e.target);
        // the plain text goes back when the last line has landed; this is the fallback if that event never comes
        var it = items.filter(function (o) { return o.el === e.target; })[0];
        if (it) setTimeout(function () { finish(it); }, 3000);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });
    items.forEach(function (it) { io.observe(it.el); });
  }
  var again = function () { items.forEach(split); }, timer;
  window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(again, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
  // just after the reveals' safety net (1.5s): if it tripped, the text goes back to plain
  setTimeout(function () { if (!root.classList.contains('js-rv')) again(); }, 1700);
})();
