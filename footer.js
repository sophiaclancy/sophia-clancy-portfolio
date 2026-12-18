// footer.js: the ant farm footer. Soil (her strata photo, blurred + grained) with stippled tunnels,
// black ants commuting through them, grass on the ground line. Quote of the day sits in one chamber,
// the links in another. Quote changes once per day (same for everyone that day).
(function () {
  
  // Rappers and tough figures everyone knows; short, clean, well-documented lines (lyrics, speeches, famous quotes).
  var QUOTES = [
      [
          "Everything I'm not made me everything I am.",
          "Kanye West"
      ],
      [
          "Started from the bottom, now we're here.",
          "Drake"
      ],
      [
          "The marathon continues.",
          "Nipsey Hussle"
      ],
      [
          "The most important thing is to try and inspire people so that they can be great in whatever they want to do.",
          "Kobe Bryant"
      ],
      [
          "We gon' be alright.",
          "Kendrick Lamar"
      ],
      [
          "It was all a dream.",
          "The Notorious B.I.G."
      ],
      [
          "Keep ya head up.",
          "Tupac Shakur"
      ],
      [
          "The world is yours.",
          "Nas"
      ],
      [
          "I'm not a businessman, I'm a business, man.",
          "Jay-Z"
      ],
      [
          "I want to thank me for believing in me.",
          "Snoop Dogg"
      ],
      [
          "Float like a butterfly, sting like a bee.",
          "Muhammad Ali"
      ],
      [
          "I've failed over and over and over again in my life. And that is why I succeed.",
          "Michael Jordan"
      ],
      [
          "The first step is you have to say that you can.",
          "Will Smith"
      ],
      [
          "I really think a champion is defined not by their wins but by how they can recover when they fall.",
          "Serena Williams"
      ]
  ];
  var day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  var m = /[?&]sf=(\d+)/.exec(location.search), pick = m ? +m[1] : day; // ?sf=N previews day N
  var q = QUOTES[pick % QUOTES.length];
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Layouts in 0..1 of the footer box. tunnels: points (smoothed); chambers: [cx, cy, rx, ry]; slots: where content sits.
  var LAYOUT = {
    wide: { h: 480, ground: 0,
      tunnels: [[[.04,0],[.1,.24],[.07,.5],[.18,.68]], [[.18,.68],[.32,.6],[.44,.7],[.58,.62]], [[.58,.62],[.66,.36],[.78,.22],[.86,0]], [[.44,.7],[.5,.88],[.66,.9],[.8,.82]]],
      chambers: [[.24,.42,.13,.16], [.79,.6,.1,.19], [.6,.9,.035,.035], [.93,.86,.025,.03], [.1,.86,.03,.03]],
      quote: [12.2, 26, 19], links: [68.9, 41] },
    narrow: { h: 740, ground: 0,
      tunnels: [[[.08,0],[.06,.14],[.14,.26]], [[.86,.32],[.93,.46],[.8,.55],[.5,.56],[.25,.6],[.09,.7]], [[.09,.7],[.08,.87],[.5,.95],[.86,.9]]],
      chambers: [[.5,.3,.44,.14], [.56,.74,.4,.12], [.12,.93,.06,.03]],
      quote: [17, 19, 66], links: [27, 65] }
  };
  var SOIL = "assets/fields/small/soil.webp", soilImg = null;

  function rng(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function smooth(pts, W, H) {
    var p = pts.map(function (v) { return [v[0] * W, v[1] * H]; }), d = "M" + p[0][0] + " " + p[0][1];
    for (var i = 0; i < p.length - 1; i++) { var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      d += " C" + (p1[0] + (p2[0] - p0[0]) / 6) + " " + (p1[1] + (p2[1] - p0[1]) / 6) + " " + (p2[0] - (p3[0] - p1[0]) / 6) + " " + (p2[1] - (p3[1] - p1[1]) / 6) + " " + p2[0] + " " + p2[1]; }
    return d;
  }

  // Paint soil + stippled tunnels once per size (about 40ms at desktop width; skipped until the footer is near view).

  // Soil painting. Drawing (the photo, the tunnel shapes) happens here; the heavy per-pixel work (blurs, colour,
  // grain) runs in a worker so it never freezes the page (it was a ~300ms stall right as pages arrived).
  // crunch() is self-contained on purpose: its source is what the worker runs.
  function crunch(d) {
    function rng(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
    function blur(data, w, h, r, ch) {
      r = Math.max(1, Math.round(r)); var tmp = new Float32Array(w * h), n = ch.length;
      for (var pass = 0; pass < 3; pass++) for (var q = 0; q < n; q++) {
        var o = ch[q], x, y, acc;
        for (y = 0; y < h; y++) { acc = 0; var row = y * w;
          for (x = -r; x <= r; x++) acc += data[(row + Math.min(w - 1, Math.max(0, x))) * 4 + o];
          for (x = 0; x < w; x++) { tmp[row + x] = acc / (2 * r + 1);
            acc += data[(row + Math.min(w - 1, x + r + 1)) * 4 + o] - data[(row + Math.max(0, x - r)) * 4 + o]; } }
        for (x = 0; x < w; x++) { acc = 0;
          for (y = -r; y <= r; y++) acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
          for (y = 0; y < h; y++) { data[(y * w + x) * 4 + o] = acc / (2 * r + 1);
            acc += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x]; } }
      }
    }
    var w = d.w, h = d.h, gy = d.gy, S = d.S, sd = d.soil, tight = d.tight, wide = d.wide;
    blur(sd, w, h, w * .006 / 1.7, [0, 1, 2]);
    for (var si = 0; si < sd.length; si += 4) { // saturate(1.15) contrast(1.05), by hand
      var r0 = sd[si], g0 = sd[si + 1], b0 = sd[si + 2], L = .2126 * r0 + .7152 * g0 + .0722 * b0;
      sd[si] = ((L + (r0 - L) * 1.15) - 128) * 1.05 + 128; sd[si + 1] = ((L + (g0 - L) * 1.15) - 128) * 1.05 + 128; sd[si + 2] = ((L + (b0 - L) * 1.15) - 128) * 1.05 + 128; }
    [[tight, 9 * S + 2], [wide, 16 * S + 4]].forEach(function (m) {
      blur(m[0], w, h, m[1] / 1.7, [3]);
      for (var yy = 0, top = Math.max(0, Math.round(gy - 2)); yy < top; yy++) for (var xx = 0; xx < w; xx++) m[0][(yy * w + xx) * 4 + 3] = 255;
    });
    var o = new Uint8ClampedArray(w * h * 4), R = rng(7);
    for (var i = 0; i < o.length; i += 4) {
      var t = tight[i + 3] / 255, rim = wide[i + 3] / 255, y = (i / 4 / w) | 0;
      var open = Math.min(1, Math.max(0, (t - .08) * 1.6)); if (y < gy + 10) open = Math.max(open, 1 - Math.max(0, Math.min(1, (y - gy) / 10)));
      if (R() < open) { o[i + 3] = 0; continue; } // open air: the page shows through
      var dark = 1 - .3 * rim * (1 - t), n = (R() - .5) * 34;
      o[i] = sd[i] * dark + n; o[i + 1] = sd[i + 1] * dark + n; o[i + 2] = sd[i + 2] * dark + n; o[i + 3] = 255;
    }
    return o;
  }
  var worker = null;
  try { worker = new Worker(URL.createObjectURL(new Blob(["var crunch=" + crunch.toString() + ";onmessage=function(e){var o=crunch(e.data);postMessage({id:e.data.id,o:o},[o.buffer])}"], { type: "text/javascript" }))); } catch (e) { worker = null; }
  var jobs = {}, jobId = 0;
  if (worker) { worker.onmessage = function (e) { var j = jobs[e.data.id]; delete jobs[e.data.id]; if (j) j(e.data.o); }; worker.onerror = function () { worker = null; }; }
  function paint(f, lay) {
    var W = f.clientWidth, H = f.clientHeight, S = Math.min(1, 1400 / W), w = Math.round(W * S), h = Math.round(H * S), gy = lay.ground * h;
    var soil = document.createElement("canvas"); soil.width = w; soil.height = h; var sc = soil.getContext("2d", { willReadFrequently: true });
    sc.drawImage(soilImg, 0, 0, soilImg.width, soilImg.height * .82, -w * .02, gy - h * .02, w * 1.04, (h - gy) * 1.05);
    function mask(grow) {
      var mk = document.createElement("canvas"); mk.width = w; mk.height = h; var mc = mk.getContext("2d", { willReadFrequently: true });
      mc.strokeStyle = mc.fillStyle = "#fff"; mc.lineCap = mc.lineJoin = "round"; mc.lineWidth = 32 * S + grow;
      lay.tunnels.forEach(function (t) { mc.stroke(new Path2D(smooth(t, w, h))); });
      lay.chambers.forEach(function (k, ci) { var Rn = rng(31 + ci * 7), ph = [Rn() * 6, Rn() * 6, Rn() * 6]; mc.beginPath();
        for (var a = 0; a <= 64; a++) { var th = a / 64 * Math.PI * 2, j = 1 + .07 * Math.sin(th * 2 + ph[0]) + .05 * Math.sin(th * 3 + ph[1]) + .03 * Math.sin(th * 5 + ph[2]);
          var px = k[0] * w + Math.cos(th) * (k[2] * w * j + grow / 2), py = k[1] * h + Math.sin(th) * (k[3] * h * j + grow / 2); a ? mc.lineTo(px, py) : mc.moveTo(px, py); }
        mc.closePath(); mc.fill(); });
      return mc.getImageData(0, 0, w, h).data;
    }
    var d = { id: ++jobId, w: w, h: h, gy: gy, S: S, soil: sc.getImageData(0, 0, w, h).data, tight: mask(0), wide: mask(22 * S) };
    var mine = f.dataset.paint = String(d.id);
    function show(o) {
      if (f.dataset.paint !== mine) return; // a newer paint (resize) replaced this one
      var cv = f.querySelector(".sf-soil"); cv.width = w; cv.height = h; cv.getContext("2d").putImageData(new ImageData(o, w, h), 0, 0);
    }
    if (worker) { jobs[d.id] = show; worker.postMessage(d, [d.soil.buffer, d.tight.buffer, d.wide.buffer]); }
    else show(crunch(d));
  }

  // Grass, flowers and ants live in an SVG on top. Ants pause when the footer is off screen.
  var NS = "http://www.w3.org/2000/svg";
  var ANT = '<ellipse cx="-5" cy="0" rx="3.4" ry="2.3"/><ellipse cx="0" cy="0" rx="1.9" ry="1.5"/><ellipse cx="4.2" cy="0" rx="2.3" ry="2"/>' +
    '<g class="lg l1"><path d="M-1 0 l-3 -4 M1 0 l3 4 M-1 0 l-3 4"/></g><g class="lg l2"><path d="M1 0 l3 -4 M0 0 l0 5 M0 0 l0 -5"/></g><path class="lg" d="M6 -1 l3 -3 M6 1 l3 3"/>';
  function life(f, lay, st) {
    var W = f.clientWidth, H = f.clientHeight, svg = f.querySelector(".sf-life"), G = lay.ground * H - 3, R2 = rng(3), html = '<g class="sf-grass">';
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    for (var x = 0; x < W; x += 5 + R2() * 9) { var hh = 6 + R2() * (R2() < .1 ? 26 : 12), lean = (R2() - .5) * 8; html += '<path d="M' + x.toFixed(1) + " " + (G + 3) + " q" + (lean / 2).toFixed(1) + " " + (-hh / 2).toFixed(1) + " " + lean.toFixed(1) + " " + (-hh).toFixed(1) + '"/>'; }
    for (var k = 0, nf = Math.round(W / 160); k < nf; k++) { var fx = 40 + R2() * (W - 80), fh = 22 + R2() * 18; html += '<path d="M' + fx.toFixed(1) + " " + (G + 3) + " l0 " + (-fh).toFixed(1) + '"/><circle class="fl' + (k % 3 ? "" : " b") + '" cx="' + fx.toFixed(1) + '" cy="' + (G - fh).toFixed(1) + '" r="3.2"/>'; }
    svg.innerHTML = html + "</g>";
    st.G = G; st.W = W; st.svg = svg; (st.foragers || []).forEach(function (fo) { if (fo.food) fo.food.remove(); fo.el.remove(); }); st.foragers = [];
    var R3 = rng(11); st.ants = [];
    lay.tunnels.forEach(function (t) {
      var p = document.createElementNS(NS, "path"); p.setAttribute("d", smooth(t, W, H)); p.setAttribute("fill", "none"); svg.appendChild(p);
      var len = p.getTotalLength();
      // sample the tunnel once (every 2px), so moving the ants never asks the browser to measure the path again
      var N = Math.max(2, Math.ceil(len / 4)), lx = new Float32Array(N + 1), ly = new Float32Array(N + 1);
      for (var q = 0; q <= N; q++) { var pt = p.getPointAtLength(q / N * len); lx[q] = pt.x; ly[q] = pt.y; }
      p.lut = { x: lx, y: ly, n: N, len: len };
      for (var j = 0, n = Math.max(1, Math.round(len / 140)); j < n; j++) {
        var a = document.createElementNS(NS, "g"); a.setAttribute("class", "sf-ant"); a.innerHTML = ANT; svg.appendChild(a);
        st.ants.push({ el: a, p: p, len: len, s: R3() * len, d: R3() < .5 ? 1 : -1, v: 14 + R3() * 10, off: (R3() - .5) * 5 });
      }
    });
    step(st, 0);
  }
  // Foragers: when food lands on the grass (Writing page easter egg), ants come in from the nearest edge,
  // grab it, and haul it back out.
  function forage(st, x, ch) {
    if (!st.svg) return;
    var food = document.createElementNS(NS, "text"); food.setAttribute("class", "sf-food"); food.setAttribute("x", x.toFixed(1)); food.setAttribute("y", (st.G + 1).toFixed(1));
    food.setAttribute("text-anchor", "middle"); food.textContent = ch; st.svg.appendChild(food);
    var fromLeft = x < st.W / 2, n = 1 + (Math.random() < .5 ? 1 : 0);
    for (var i = 0; i < n; i++) {
      var a = document.createElementNS(NS, "g"); a.setAttribute("class", "sf-ant"); a.innerHTML = ANT; st.svg.appendChild(a);
      st.foragers.push({ el: a, x: fromLeft ? -14 - i * 16 : st.W + 14 + i * 16, tx: x + (fromLeft ? -6 : 6) - (fromLeft ? i * 9 : -i * 9), d: fromLeft ? 1 : -1, v: 150 + Math.random() * 40, phase: "go", wait: 0, food: i === 0 ? food : null, lead: i === 0 });
    }
  }
  function stepForagers(st, dt) {
    if (!st.foragers || !st.foragers.length) return;
    st.foragers = st.foragers.filter(function (fo) {
      if (fo.phase === "go") { fo.x += fo.d * fo.v * dt; if ((fo.d > 0 && fo.x >= fo.tx) || (fo.d < 0 && fo.x <= fo.tx)) { fo.x = fo.tx; fo.phase = "wait"; } }
      else if (fo.phase === "wait") { fo.wait += dt; if (fo.wait > .55) { fo.phase = "back"; fo.d = -fo.d; } }
      else { fo.x += fo.d * fo.v * .75 * dt; }
      var bob = fo.phase === "wait" ? Math.sin(fo.wait * 30) * .6 : 0, y = st.G + bob;
      fo.el.setAttribute("transform", "translate(" + fo.x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (fo.d > 0 ? 1.25 : -1.25) + " 1.25)");
      if (fo.food && fo.phase === "back") { fo.food.setAttribute("x", (fo.x + fo.d * 9).toFixed(1)); fo.food.setAttribute("y", (y - 3).toFixed(1)); fo.food.classList.add("is-carried"); }
      var gone = fo.phase === "back" && (fo.x < -30 || fo.x > st.W + 30);
      if (gone) { if (fo.food) fo.food.remove(); fo.el.remove(); }
      return !gone;
    });
  }
  function at(L, s) { var t = s / L.len * L.n, i = Math.min(L.n - 1, Math.max(0, Math.floor(t))), f = t - i; return { x: L.x[i] + (L.x[i + 1] - L.x[i]) * f, y: L.y[i] + (L.y[i + 1] - L.y[i]) * f }; }
  function step(st, dt) {
    stepForagers(st, dt);
    st.ants.forEach(function (a) {
      a.s += a.d * a.v * dt; if (a.s > a.len) { a.s = a.len; a.d = -1; } if (a.s < 0) { a.s = 0; a.d = 1; }
      var q1 = at(a.p.lut, a.s), q2 = at(a.p.lut, Math.min(a.len, Math.max(0, a.s + a.d * 2)));
      var ang = Math.atan2(q2.y - q1.y, q2.x - q1.x) * 57.3, nx = -(q2.y - q1.y), ny = q2.x - q1.x, l = Math.hypot(nx, ny) || 1;
      a.el.setAttribute("transform", "translate(" + (q1.x + nx / l * a.off).toFixed(1) + " " + (q1.y + ny / l * a.off).toFixed(1) + ") rotate(" + ang.toFixed(1) + ") scale(1.25)");
    });
  }


  // Size the two content chambers around the text that's actually there, so nothing sits on the dirt at any width.
  function fitChambers(f, lay) {
    var fr = f.getBoundingClientRect(), W = fr.width, H = fr.height, out = JSON.parse(JSON.stringify(lay));
    [f.querySelector(".sf-q"), f.querySelector(".sf-links")].forEach(function (el, k) {
      if (!el) return; var r = el.getBoundingClientRect(), a = r.width / 2, b = r.height / 2;
      out.chambers[k] = [(r.left - fr.left + a) / W, (r.top - fr.top + b) / H, (a * 1.35 + 44) / W, (b * 1.3 + 40) / H];
    });
    return out;
  }

  function fill(f) {
    if (f.dataset.on) return; f.dataset.on = "1";
    f.classList.add("sf-farm");
    f.querySelector(".sf-quote").textContent = q[0];
    f.querySelector(".sf-by").textContent = "- " + q[1];
    var old = f.querySelector(".sf-dots"); if (old) old.remove();
    f.insertAdjacentHTML("afterbegin", '<canvas class="sf-soil" aria-hidden="true"></canvas><svg class="sf-life" aria-hidden="true"></svg>');
    var links = document.createElement("div"); links.className = "sf-links"; f.querySelectorAll(".sf-col").forEach(function (n) { links.appendChild(n); }); f.appendChild(links); var top = f.querySelector(".sf-top"); if (top) { var tr = document.createElement("div"); tr.className = "sf-toprow"; tr.appendChild(top); links.appendChild(tr); }
    var st = { ants: [], vis: false, lay: null, w: 0 };
    function layout() {
      var lay = f.clientWidth < 760 ? LAYOUT.narrow : LAYOUT.wide; st.lay = lay;
      f.style.height = lay.h + "px";
      f.style.setProperty("--q-x", lay.quote[0] + "%"); f.style.setProperty("--q-y", lay.quote[1] + "%"); f.style.setProperty("--q-w", lay.quote[2] + "%");
      f.style.setProperty("--l-x", lay.links[0] + "%"); f.style.setProperty("--l-y", lay.links[1] + "%");
      // soil and the tunnel ants are built in separate idle moments, so neither lands as one long block
      if (soilImg) { var fit = fitChambers(f, lay); idle(function () { paint(f, fit); idle(function () { life(f, fit, st); }); }); } st.w = f.clientWidth;
    }
    layout();
    // Load the soil after the page is done (idle), or sooner if the footer comes close. Ants only run while it's visible.
    var asked = false;
    function load() { if (asked) return; asked = true; var im = new Image(); im.src = SOIL; (im.decode ? im.decode() : new Promise(function (ok) { im.onload = ok; })).then(function () { soilImg = im; layout(); }, function () { im.onload = function () { soilImg = im; layout(); }; }); /* decode off the main thread */ }
    // Painting the soil is ~300ms of solid work. Never do it while a page transition is playing (it froze the
    // card morph): wait for the transition to finish, then for an idle moment.
    function idle(fn) { (window.requestIdleCallback || setTimeout)(fn, { timeout: 800 }); }
    function calm(fn) { var vt = document.activeViewTransition; if (vt && vt.finished) vt.finished.finally(function () { setTimeout(fn, 60); }); else fn(); }
    function later() { setTimeout(function () { calm(function () { (window.requestIdleCallback || setTimeout)(load, { timeout: 2500 }); }); }, 1200); }
    if (document.readyState === "complete") later(); else addEventListener("load", later);
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) calm(function () { idle(load); }); }, { rootMargin: "400px 0px" }).observe(f);
    new IntersectionObserver(function (es) { st.vis = es[0].isIntersecting; }).observe(f); // only animate while it is actually on screen
    // hook for the food easter egg: page-space ground line + a way to drop food on it
    window.SfFarm = {
      ready: function () { return !!st.svg; },
      groundY: function () { var r = f.getBoundingClientRect(); return r.top + scrollY + (st.G || 0); },
      land: function (pageX, ch) { var r = f.getBoundingClientRect(); forage(st, pageX - r.left - scrollX, ch); }
    };
    var last = performance.now();
    (function tick(now) { var dt = Math.min(64, now - last) / 1000; last = now; if (st.vis && st.ants.length && !document.hidden && (!reduce || (st.foragers && st.foragers.length))) step(st, dt); requestAnimationFrame(tick); })(last);
    var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (Math.abs(f.clientWidth - st.w) > 2) layout(); }, 200); });
  }
  var tries = 0;
  (function go() { var fs = document.querySelectorAll("footer.sf"); fs.forEach(fill); if (!fs.length && ++tries < 40) setTimeout(go, 150); })();
})();
