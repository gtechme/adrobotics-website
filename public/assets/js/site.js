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

  /* ---------- smooth scroll: one Lenis, paused while the loader is up ---------- */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = window.lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, syncTouch: false });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    // Act only when the loader lock itself changes. This observer fires for every class change on <html> (the menu
    // backing, the footer state), and lenis.resize() drops the scroll in flight, which made fast scrolling stall.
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
    var navLinks = Q('.nav-links a[href^="#"]');
    if ('IntersectionObserver' in window && navLinks.length) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          navLinks.forEach(function (a) { a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)); });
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
        if (i === solOn && solVisible && !reduce) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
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
  var PROD_KEYS = ['robots', 'command-control', 'intelligence-layer'];   // tab order: robots, command and control, intelligence layer
  var P_ROBOTS = 0, P_CC = 1, P_BRAIN = 2;
  if (cp) {
    var its = Q('.cp-it', cp), pbtn = Q('.cp-it > button', cp), panels = Q('.cp-panel', cp);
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
      pbtn.forEach(function (b, i) { b.setAttribute('aria-selected', String(i === k)); b.tabIndex = i === k ? 0 : -1; });
      panels.forEach(function (p) { p.classList.toggle('on', +p.getAttribute('data-panel') === k); });
      if (focus) pbtn[k].focus();
      var r = cp.getBoundingClientRect();
      showAnoms(k === P_CC && (cpVisible || (r.top < innerHeight && r.bottom > 0)));
      var ccx = cp.querySelector('.cp-ccx');
      if (ccx) { ccx.classList.remove('go'); if (k === P_CC) { void ccx.offsetWidth; ccx.classList.add('go'); } }
      if (k === P_BRAIN) ccStart(); else ccStop();
      if (window.__robotsOff && k !== P_ROBOTS) window.__robotsOff();
    };
    pbtn.forEach(function (b, i) {
      b.addEventListener('click', function () { setProd(i); history.replaceState(null, '', '#' + PROD_KEYS[i]); });
      b.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (n) { e.preventDefault(); setProd((prodOn + n + pbtn.length) % pbtn.length, true); }
      });
    });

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
      c.querySelector('time').textContent = pt.date;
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
    d._a = d.animate({ height: [from + 'px', to + 'px'] }, { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)' });
    d._a.onfinish = function () { d._a = null; d.open = open; d.style.overflow = ''; };
    var ans = d.querySelector('.faq-a'); if (ans) ans.animate({ opacity: open ? [0, 1] : [1, 0] }, { duration: open ? 480 : 200, easing: 'ease' });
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

  /* ---------- job listing (About): let the wheel through while the page is moving ----------
     The listing is another site in an iframe, so a wheel turn over it never reaches the smooth scroll and the page
     jumps instead. While the page is scrolling the listing ignores the pointer; 200ms after it stops it is clickable again. */
  var jbEmbed = document.querySelector('.jb-embed');
  if (jbEmbed && lenis) {
    var jbT = 0;
    addEventListener('scroll', function () {
      if (!jbT) jbEmbed.classList.add('is-scrolling');
      clearTimeout(jbT); jbT = setTimeout(function () { jbT = 0; jbEmbed.classList.remove('is-scrolling'); }, 200);
    }, { passive: true });
  }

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
    if ((k = PROD_KEYS.indexOf(id)) > -1) { setProd(k); return cp; }
    if (id === 'capabilities') return cp;
    if (id === 'top') return 'top';
    return document.getElementById(id);
  }
  function go(hash, instant) {
    var el = sectionFor(hash);
    if (!el) return false;
    var top;
    if (el === 'top') top = 0;
    else if (el.classList && el.classList.contains('sv-card')) {
      var stk = $('svStack'); top = stk.getBoundingClientRect().top + window.scrollY + (+el.getAttribute('data-i')) * innerHeight;
    }
    else {
      // full-screen sections already leave room for the nav; others clear it + 16px
      var roomy = el.matches('.hero2, .sols2');   // full-screen sections; the rest land with their label just below the nav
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
  function prefill(reason, industry) {
    if (!form) return;
    if (reason && form.reason) form.reason.value = reason;
    if (industry && form.industry) Q('option', form.industry).forEach(function (o) { if (o.textContent.trim() === industry) form.industry.value = o.textContent; });
  }
  if (form) {
    form.addEventListener('input', function (e) { var f = e.target.closest('.fld, .ct-consent'); if (f && e.target.checkValidity()) f.classList.remove('bad'); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('ctMsg'); if (msg) msg.setCustomValidity(msg.value.trim() === msg.defaultValue.trim() || !msg.value.trim() ? 'Please add a message' : '');
      var em = form.email; if (em) em.setCustomValidity(em.value && isFreeMail(em.value) ? 'Please use your company email address' : '');
      var bad = Q('input, select, textarea', form).filter(function (el) { return el.willValidate && !el.checkValidity(); });
      Q('.bad', form).forEach(function (f) { f.classList.remove('bad'); });
      if (bad.length) {
        bad.forEach(function (el) { var f = el.closest('.fld, .ct-consent'); if (f) f.classList.add('bad'); el.setAttribute('aria-invalid', 'true'); });
        bad[0].focus();
        status.className = 'ct-status err';
        status.textContent = bad.some(function (el) { return el.type === 'email' && el.value && isFreeMail(el.value); }) ? 'Please use your company email address.' : bad.some(function (el) { return el.type === 'email' && el.value; }) ? 'Please check the email address.' : 'Please complete the highlighted fields.';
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
          body: JSON.stringify({ name: form.elements['name'].value.trim(), email: form.elements['email'].value.trim(), company_website: trap ? trap.value : '', turnstile_token: token() })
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
    var svOn = -1, svTick = false, svTimer = 0, svCover = [];
    var svActivate = function (i) {
      if (i === svOn) return; svOn = i; clearTimeout(svTimer);
      svFilms.forEach(function (v, k) { if (k !== i && v) { v.pause(); } });
      svCards.forEach(function (c, k) { c.classList.toggle('is-on', k === i); if (k !== i) c.classList.remove('is-live'); });
      if (i < 0 || reduce) return;
      var v = svFilms[i]; if (!v) return;
      svTimer = setTimeout(function () {             // hold the still for a beat, then let the footage in
        v.preload = 'auto';                           // only now: a banner scrolled straight past never starts loading its film
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        var live = function () { if (svOn === i) svCards[i].classList.add('is-live'); };
        if (!v.paused && v.readyState > 2) live(); else v.addEventListener('playing', live, { once: true });
      }, 900);
    };
    var svFrame = function () {
      svTick = false;
      var vh = innerHeight, y = lenis ? lenis.scroll : scrollY, top0 = svStack.getBoundingClientRect().top + scrollY, n = svCards.length;
      var inView = y + vh > top0 + vh * 0.35 && y < top0 + n * vh - vh * 0.35;
      svActivate(inView ? Math.max(0, Math.min(n - 1, Math.round((y - top0) / vh))) : -1);
      if (reduce) return;
      svCards.forEach(function (c, i) {             // how far the next banner has covered this one
        var cover = i < n - 1 ? clamp(1 - (top0 + (i + 1) * vh - y) / vh) : 0;
        var cv = cover.toFixed(3);
        if (svCover[i] !== cv) { svCover[i] = cv; c.style.setProperty('--cover', cv); }   // untouched banners are not restyled every frame
      });
    };
    var svQueue = function () { if (!svTick) { svTick = true; requestAnimationFrame(svFrame); } };
    addEventListener('scroll', svQueue, { passive: true }); if (lenis) lenis.on('scroll', svQueue); addEventListener('resize', svQueue);
    svFrame();
  }

  /* ---------- Intelligent Robots: the card you point at (or tap) plays its film ---------- */
  var robotCards = Q('.cp-robots .prod');
  if (robotCards.length) {
    var stopFilm = function (c) { var v = c.querySelector('.prod-film'); if (v) v.pause(); c.classList.remove('is-playing'); };
    var startFilm = function (c) {
      var v = c.querySelector('.prod-film'); if (!v) return;
      robotCards.forEach(function (o) { if (o !== c) stopFilm(o); });
      v.preload = 'auto'; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      var on = function () { c.classList.add('is-playing'); };
      if (!v.paused && v.readyState > 2) on(); else v.addEventListener('playing', on, { once: true });
    };
    window.__robotsOff = function () { robotCards.forEach(stopFilm); };
    var hoverable = matchMedia('(hover: hover)').matches;
    robotCards.forEach(function (c) {
      if (hoverable) { c.addEventListener('pointerenter', function () { startFilm(c); }); c.addEventListener('pointerleave', function () { stopFilm(c); }); }
      else c.addEventListener('click', function () { if (c.classList.contains('is-playing')) stopFilm(c); else startFilm(c); });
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
    // safety net: if nothing has revealed shortly after load (observer not running), show everything
    setTimeout(function () { if (!document.querySelector('[data-rv].is-in')) { rvIO.disconnect(); root.classList.remove('js-rv'); } }, 1500);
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
})();
