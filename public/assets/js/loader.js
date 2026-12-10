// Loader, from the Motion Style Guide.
// 1. Logo construction and reveal (slide 143): a blinking dot grows into a line, the emblem's outer edge and its inner
//    edge draw in and move towards one another, the emblem fills, AD appears, "robotics" is typed and the cursor dot settles.
// 2. Transition: layered bands in the brand colours (Sky Blue, Steel, Navy) come down from the top with soft wavy edges,
//    and the site follows the last band.
// The emblem edges are traced from the official logo artwork, so the drawing and the logo are the same shape.
(function () {
  var el = document.getElementById('ldr'), root = document.documentElement;
  if (!el) return;
  var unlocked = false;
  function unlock() { if (unlocked) return; unlocked = true; root.classList.remove('ld-lock'); window.dispatchEvent(new Event('resize')); }
  function done() { if (el.parentNode) el.remove(); unlock(); }
  // arriving from another page of the site (or back/forward): no loader, the page shows straight away
  if (root.classList.contains('ld-skip')) { done(); return; }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
  var $ = function (id) { return document.getElementById(id); };
  var svg = $('ldSvg'), G = $('ldG'), MG = $('ldMG'), bg = $('ldBg');
  var pO = $('lbO'), pH = $('lbH'), pF = $('lbF'), mH = $('ldMH'), img = $('ldImg'), dot = $('lbDot'), line = $('lbLine'), cur = $('lbCur');
  var num = $('ldNum'), bar = $('ldBar'), foot = el.querySelector('.ld-foot'), lin = el.querySelector('.ld-line');
  img.setAttribute('href', '/assets/media/image-02-04c23deb85.png');   // the traced emblem and this wordmark come from the same artwork (the header now uses the official SVG logo)
  el.style.background = 'transparent';            // the black now lives in the SVG, so it can be lifted away
  var W = innerWidth, H = innerHeight;
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); bg.setAttribute('width', W); bg.setAttribute('height', H);
  var mr = $('ldMR'); mr.setAttribute('width', W); mr.setAttribute('height', H);
  var rr = $('ldRR'); rr.setAttribute('width', W); rr.setAttribute('height', H);
  var panel = $('ldPanel'), rev = $('ldRevP'), A = window.ADRShapes.arch, BAND = Math.max(140, H * 0.22), V = Math.min(W * 0.5, H * 3 * 0.62) * 1.15 * 0.58 / 0.58;
  var lw = Math.max(200, Math.min(320, W * 0.2)), s = lw / 1000, ox = (W - lw) / 2, oy = (H - lw / 2) / 2;
  var HC = [273, 252];                                         // centre of the emblem's opening, in logo units
  var cx = ox + HC[0] * s, cy = oy + HC[1] * s;
  var Z = Math.hypot(W, H) / (380 * s) * 1.35;                  // how far to scale so the opening covers the screen
  var LO = pO.getTotalLength(), LH = pH.getTotalLength();
  pO.style.strokeDasharray = LO + ' ' + LO; pH.style.strokeDasharray = LH + ' ' + LH;
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function seg(t, a, b) { return clamp((t - a) / (b - a)); }
  function eio(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function eo(t) { return 1 - Math.pow(1 - t, 3); }
  function eiz(t) { return t * t * t * t; }                    // the move into the opening gathers pace, like a camera push
  function place(z, k) {                                       // z: scale factor, k: 0..1 how far the opening has moved to the centre
    var tx = cx + (W / 2 - cx) * k, ty = cy + (H / 2 - cy) * k;
    var tr = 'translate(' + tx.toFixed(2) + ' ' + ty.toFixed(2) + ') scale(' + (s * z).toFixed(5) + ') translate(' + (-HC[0]) + ' ' + (-HC[1]) + ')';
    G.setAttribute('transform', tr); MG.setAttribute('transform', tr);
  }
  place(1, 0); el.classList.add('ld-go');   // the drawing shows only once it is sized and centred
  var T_BUILD = 2500, T_OPEN = 2600, T_WIPE = 2560, D_WIPE = 1250, t0 = 0, opened = false, wiping = false;
  // the transition: the loader lifts away upwards; a Sky Blue band rides on its lower edge and breaks into thin stripes,
  // with the site plain below. It runs as one GPU transform (Web Animations), so it stays smooth while the page loads
  var k9 = Math.max(0.7, H / 900), SW = [9, 7, 5, 3.5, 2.2, 1.3], GP = [5, 5.5, 6, 7, 8, 9];
  var BAND = Math.round(H * 0.2), tail = document.createElement('div'), th = BAND;
  tail.className = 'ld-tail'; tail.style.cssText = 'position:absolute;left:0;right:0;top:100%;pointer-events:none';
  var bd = document.createElement('i'); bd.style.cssText = 'display:block;height:' + BAND + 'px;background:#86AAC3'; tail.appendChild(bd);
  for (var si = 0; si < SW.length; si++) {
    var st = document.createElement('i'); st.style.cssText = 'display:block;height:' + (SW[si] * k9).toFixed(2) + 'px;margin-bottom:' + (GP[si] * k9).toFixed(2) + 'px;background:#86AAC3';
    tail.appendChild(st); th += (SW[si] + GP[si]) * k9;
  }
  el.appendChild(tail);
  function wipe() {
    wiping = true; el.style.overflow = 'visible';
    var lift = el.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,' + (-(H + th + 4)).toFixed(0) + 'px,0)' }],
      { duration: D_WIPE, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
    setTimeout(unlock, D_WIPE * 0.45);
    lift.onfinish = done; setTimeout(done, D_WIPE + 400);
  }
  var CH = 9, WM0 = 49.5;
  function frame(now) {
    if (!el.parentNode) { unlock(); return; }   // the page's safety net (PageView.tsx) has already lifted the loader
    if (!t0) t0 = now; var t = now - t0;
    var c = eio(clamp(t / T_BUILD));
    num.textContent = ('00' + Math.round(c * 100)).slice(-3); bar.style.transform = 'scaleX(' + c.toFixed(3) + ')';
    // 1. dot, then a line
    dot.style.opacity = (t < 420 ? (Math.floor(t / 140) % 2 ? 0.15 : 1) : 1 - seg(t, 420, 520)).toFixed(3);
    var lg = eio(seg(t, 380, 700));
    line.setAttribute('y1', (252 - 120 * lg).toFixed(1)); line.setAttribute('y2', (252 + 120 * lg).toFixed(1)); line.style.opacity = (t > 380 ? 1 - seg(t, 760, 980) : 0).toFixed(3);
    // 2. the outer and inner edges draw in from either side and meet
    var mv = eio(seg(t, 900, 1650));
    pO.style.strokeDashoffset = ((1 - eio(seg(t, 650, 1450))) * LO).toFixed(1);
    pH.style.strokeDashoffset = ((1 - eio(seg(t, 760, 1560))) * LH).toFixed(1);
    pO.setAttribute('transform', 'translate(' + (-60 * (1 - mv)).toFixed(1) + ' 0)'); pH.setAttribute('transform', 'translate(' + (60 * (1 - mv)).toFixed(1) + ' 0)');
    // 3. fill, 4. AD, 5. the wordmark is typed and the cursor dot settles as the full stop
    var fl = eio(seg(t, 1550, 1850)), gone = 0;   // the logo stays until the band passes over it
    pF.style.opacity = (fl * (1 - gone)).toFixed(3); pO.style.opacity = ((1 - fl) * (t < T_OPEN ? 1 : 0)).toFixed(3);
    pH.style.opacity = (t < T_OPEN ? 1 - fl : 0).toFixed(3);
    var ty = seg(t, 2000, 2500), n = Math.floor(ty * CH + 0.0001), right = WM0 * (1 - n / CH);
    $('ldClipR').setAttribute('width', ((100 - right) * 10 + 10).toFixed(1));
    img.style.opacity = (eo(seg(t, 1800, 2000)) * (1 - gone)).toFixed(3);
    cur.setAttribute('cx', ((100 - right) * 10 + 8).toFixed(1));
    cur.style.opacity = (t > 2000 && t < 2520 ? (Math.floor(t / 90) % 2 ? 0.4 : 1) : 0).toFixed(3);
    // 6. the transition: the loader lifts away upwards with the striped Sky Blue band on its lower edge
    if (t >= T_WIPE && !wiping) { wipe(); }
    foot.style.opacity = lin.style.opacity = (1 - seg(t, T_OPEN, T_OPEN + 300)).toFixed(3);
    if (t >= T_OPEN + 320) return;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
