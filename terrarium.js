// terrarium.js: the "Ant farm" tile on Play. Sophia's painted glass terrarium (assets/terrarium/tunnels.webp)
// with soft side-view ants, painted to match, walking the tunnel floors. Click the tile and the terrarium glides up big.
// The stage always renders at its big size and is only scaled down in the tile, so it stays crisp.
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // each bug terrarium on Play: its painting, the crop that shows the glass, and who lives there
  var TERRA = {
    // her dreamy forest terrarium: ants on the surface trail and the tunnel, glowing light, floating dust, dig to find things
    ants: { img: "assets/terrarium/dreamy.webp", iw: 1672, crop: [300, 125, 1075, 665], ants: true, dig: true, antScale: 1.05, antAlpha: .7, fx: true,
      paths: [
        [[640,594],[700,588],[760,585],[830,578],[900,572],[965,568]],
        [[808,716],[860,718],[930,722],[985,722],[1030,698],[1060,676],[1100,652],[1150,620],[1190,602]]
      ],
      count: [3, 3],
      air: [345, 190, 1325, 600],
      finds: [
        { k: "notebook", x: 430, y: 700, w: 62, cave: "cave1", title: "a sketchbook", line: "(sophia writes this line)" },
        { k: "painting", x: 610, y: 728, w: 84, cave: "cave3", title: "a painting", line: "(sophia writes this line)" },
        { k: "leaf", x: 735, y: 660, w: 44, cave: "cave1", title: "a pressed leaf", line: "(sophia writes this line)" },
        { k: "crystal", x: 1230, y: 690, w: 38, cave: "cave2", title: "a little crystal", line: "(sophia writes this line)" },
        { k: "books", x: 1080, y: 738, w: 72, cave: "cave3", title: "old books", line: "(sophia writes this line)" },
        { k: "jar", x: 905, y: 662, w: 30, cave: "cave1", title: "a jar of dried flowers", line: "(sophia writes this line)" },
        { k: "polaroid", x: 1285, y: 735, w: 48, cave: "cave1", title: "a polaroid", line: "(sophia writes this line)" },
        { k: "casper", x: 375, y: 640, w: 44, cave: "cave1", title: "wait, Casper?", line: "the ants unionized. I'm management now.", secret: true }
      ] },
    casper: { img: "assets/terrarium/casper-bg.webp", iw: 1536, crop: [230, 70, 1076, 860], casper: { src: "assets/terrarium/casper-cut.webp", x: 585, y: 338, w: 320, h: 298, foot: [.48, .99], head: [870, 410],
      // where his feet can go (image px): moss mound, along the moss, up the log to its tip
      path: [[470, 606], [560, 619], [660, 629], [740, 632], [800, 630], [855, 624], [920, 604], [980, 578], [1030, 552], [1060, 538]], start: 740,
      frames: ["f1", "f2", "f3", "f4", "f5"].map(function (f) { return "assets/terrarium/walk/" + f + ".webp"; }), fw: [165, 165, 170, 165, 180], fh: 148, fs: 2.05 } }
  };
  // tunnel floors traced on the painting (image px). Ants walk these back and forth.
  var PATHS = [
    [[330,506],[520,507],[700,503],[900,507],[1090,505],[1380,507]],
    [[360,690],[400,700],[460,697],[505,682]],
    [[520,602],[580,598],[660,606],[740,612],[820,600],[880,575],[925,545]],
    [[760,700],[830,712],[910,714],[985,705]],
    [[1030,690],[1070,718],[1140,724],[1215,712]],
    [[1130,566],[1200,576],[1270,584],[1340,588]],
    [[1100,515],[1085,560],[1060,610],[1035,660],[1015,692]]
  ];
  var COUNT = [3, 1, 2, 1, 1, 1, 1];
  // things buried in the solid soil of the ant farm (image px center + width). Art cut from her asset sheet.
  // title/line are placeholders: Sophia writes these.
  var FINDS_ALL = [
    { k: "notebook", x: 400, y: 752, w: 62, cave: "cave1", title: "a sketchbook", line: "(sophia writes this line)" },
    { k: "painting", x: 640, y: 750, w: 84, cave: "cave3", title: "a painting", line: "(sophia writes this line)" },
    { k: "leaf", x: 890, y: 664, w: 46, cave: "cave1", title: "a pressed leaf", line: "(sophia writes this line)" },
    { k: "crystal", x: 760, y: 548, w: 40, cave: "cave2", title: "a little crystal", line: "(sophia writes this line)" },
    { k: "books", x: 1000, y: 770, w: 72, cave: "cave3", title: "old books", line: "(sophia writes this line)" },
    { k: "jar", x: 1205, y: 640, w: 32, cave: "cave1", title: "a jar of dried flowers", line: "(sophia writes this line)" },
    { k: "polaroid", x: 1320, y: 742, w: 52, cave: "cave1", title: "a polaroid", line: "(sophia writes this line)" },
    // easter egg: Casper snuck into the ant farm. His line is one of hers from casper.js.
    { k: "casper", x: 345, y: 578, w: 46, cave: "cave1", title: "wait, Casper?", line: "the ants unionized. I'm management now.", secret: true }
  ];
  var ASPECT = { notebook: 146 / 152, painting: 146 / 220, leaf: 134 / 120, crystal: 80 / 98, books: 90 / 188, jar: 136 / 82, polaroid: 128 / 130, casper: 148 / 165, cave1: 76 / 118, cave2: 88 / 141, cave3: 118 / 226 };
  function loadImg(src) { return new Promise(function (r) { var i = new Image(); i.onload = function () { r(i); }; i.onerror = function () { r(null); }; i.src = src; }); }

  function smooth(pts) {
    var out = [];
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      for (var t = 0; t < 1; t += .05) { var t2 = t * t, t3 = t2 * t;
        out.push([.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
                  .5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]); }
    }
    out.push(pts[pts.length - 1]);
    var L = [0]; for (var k = 1; k < out.length; k++) L.push(L[k - 1] + Math.hypot(out[k][0] - out[k - 1][0], out[k][1] - out[k - 1][1]));
    return { p: out, L: L, len: L[L.length - 1] };
  }
  function at(path, s) {
    s = Math.max(0, Math.min(path.len, s)); var lo = 0, hi = path.L.length - 1;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (path.L[m] < s) lo = m; else hi = m; }
    var f = (s - path.L[lo]) / ((path.L[hi] - path.L[lo]) || 1), a = path.p[lo], b = path.p[hi];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  }

  var tries = 0;
  (function go() {
    var hosts = document.querySelectorAll(".pl-terra[data-terra]");
    if (hosts.length) hosts.forEach(function (h) { if (h.dataset.on) return; h.dataset.on = 1; var cfg = TERRA[h.dataset.terra]; if (cfg) probe(h, cfg); });
    else if (++tries < 80) setTimeout(go, 150);
  })();
  // only build a terrarium once its painting exists; until then show the resident in an empty slot
  function probe(host, cfg) {
    var t = new Image();
    t.onload = function () { build(host, cfg); };
    t.onerror = function () { empty(host, cfg); };
    t.src = cfg.img;
  }
  function empty(host, cfg) {
    if (!host.classList.contains("is-empty")) { host.classList.add("is-empty");
      var tile = host.closest(".pl-item"); if (tile) tile.addEventListener("click", function (e) { e.preventDefault(); }); }
    if (cfg.casper && !(window.Casper && window.Casper.svg)) { setTimeout(function () { empty(host, cfg); }, 150); return; }
    if (cfg.casper) host.innerHTML = '<span class="pl-terra-who">' + window.Casper.svg + '</span><span class="pl-terra-soon">painting coming</span>';
    host.dataset.ready = 1;
  }

  function build(host, cfg) {
    var IMG = cfg.img, IW = cfg.iw, CX = cfg.crop[0], CY = cfg.crop[1], CW = cfg.crop[2], CH = cfg.crop[3];
    var tile = host.closest(".pl-item");
    var stage = document.createElement("div"); stage.className = "terra-stage";
    stage.innerHTML = '<img src="' + IMG + '" alt="" draggable="false"><canvas class="terra-under"></canvas><div class="terra-finds"></div><canvas class="terra-cover"></canvas><canvas class="terra-ants"></canvas><span class="terra-brush" aria-hidden="true"></span>';
    if (cfg.fx && cfg.air) { // a soft beam of light from the top right that slowly breathes and drifts across the glass
      var rays = document.createElement("div"); rays.className = "terra-rays"; rays.setAttribute("aria-hidden", "true");
      var A = cfg.air; rays.style.left = (A[0] - CX) / CW * 100 + "%"; rays.style.top = (A[1] - 50 - CY) / CH * 100 + "%";
      rays.style.width = (A[2] - A[0]) / CW * 100 + "%"; rays.style.height = (A[3] + 160 - A[1]) / CH * 100 + "%";
      stage.insertBefore(rays, stage.querySelector(".terra-under"));
    }
    stage.style.transition = "none"; // land at tile size; the zoom transition is only for opening
    host.appendChild(stage);
    var scrim = document.querySelector(".terra-scrim"), back = document.querySelector(".terra-back"), fresh = !scrim;
    if (fresh) { scrim = document.createElement("div"); scrim.className = "terra-scrim"; document.body.appendChild(scrim);
      back = document.createElement("button"); back.type = "button"; back.className = "terra-back"; back.textContent = "↩ back"; document.body.appendChild(back); }
    var img = stage.querySelector("img"), cv = stage.querySelector(".terra-ants"), c = cv.getContext("2d");
    var open = false, Z = 0, K = 1, vis = true;

    function sizeStage() {
      Z = Math.min(innerWidth * .9, innerHeight * .86 * CW / CH); K = Z / CW; var h = CH * K;
      stage.style.width = Z + "px"; stage.style.height = h + "px";
      img.style.width = IW * K + "px"; img.style.left = -CX * K + "px"; img.style.top = -CY * K + "px";
      var dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(Z * dpr); cv.height = Math.round(h * dpr);
      c.setTransform(dpr * K, 0, 0, dpr * K, -CX * K * dpr, -CY * K * dpr);
      if (!open) fit();
    }
    function fit() { stage.style.transform = "scale(" + (host.clientWidth / Z) + ")"; }
    sizeStage(); addEventListener("resize", sizeStage);
    requestAnimationFrame(function () { requestAnimationFrame(function () { stage.style.transition = ""; }); });
    host.dataset.ready = 1;
    if (window.ResizeObserver) new ResizeObserver(function () { if (!open) fit(); }).observe(host);

    // ---- soft side-view ants, like the painted ones: muted, a little see-through, no outlines ----
    var paths = cfg.ants ? (cfg.paths || PATHS).map(smooth) : [], ants = [], CNT = cfg.count || COUNT, AS = cfg.antScale || 1;
    paths.forEach(function (p, i) { for (var k = 0; k < CNT[i]; k++) ants.push({ p: p, s: Math.random() * p.len, d: Math.random() < .5 ? 1 : -1, v: 0, top: 12 + Math.random() * 7, rest: 0, tilt: 0, ph: Math.random() * 6, sc: .9 + Math.random() * .2 }); });
    function drawAnt(t, x, y) {
      c.save(); c.translate(x, y); c.rotate(t.tilt); c.scale(t.d * t.sc * 1.25 * AS, t.sc * 1.25 * AS);
      var w = t.ph, step = Math.min(1, t.v / 8);
      c.globalAlpha = cfg.antAlpha || .82; c.lineCap = "round"; c.lineJoin = "round";
      // far legs (lighter), then body, then near legs
      for (var pass = 0; pass < 2; pass++) {
        var ink = t.gold ? "176,128,40" : "58,44,36"; c.strokeStyle = pass ? "rgb(" + ink + ")" : "rgba(" + ink + ",.45)"; c.lineWidth = .9;
        for (var k = 0; k < 3; k++) {
          var hip = -1.6 + k * 1.7, ph = w + k * 2.1 + (pass ? Math.PI : 0), sw = Math.sin(ph) * 2.2 * step, lift = Math.max(0, Math.cos(ph)) * 1.1 * step;
          var foot = hip + (k - 1) * 2.4 + sw, knee = (hip + foot) / 2 + (k === 2 ? -1.2 : 1.2);
          c.beginPath(); c.moveTo(hip, -5.2); c.quadraticCurveTo(knee, -6.6, foot, -lift); c.stroke();
        }
        if (!pass) {
          c.fillStyle = "rgb(" + ink + ")";
          c.beginPath(); c.ellipse(-6.6, -6.4, 3.7, 3.1, -.25, 0, 7); c.fill();          // gaster
          c.beginPath(); c.ellipse(-2.6, -5.6, .9, .9, 0, 0, 7); c.fill();               // waist
          c.beginPath(); c.ellipse(.2, -5.8, 2.6, 1.5, -.12, 0, 7); c.fill();            // thorax
          c.beginPath(); c.ellipse(4, -6.6, 2, 1.8, .2, 0, 7); c.fill();                 // head
          c.strokeStyle = "rgba(" + ink + ",.8)"; c.lineWidth = .7; var a = Math.sin(w * .7) * .6;
          c.beginPath(); c.moveTo(4.8, -8); c.lineTo(5.6, -11 + a * .3); c.lineTo(8, -10.2 + a); c.stroke();
          c.fillStyle = t.gold ? "rgba(255,236,170,.55)" : "rgba(255,236,210,.16)"; c.beginPath(); c.ellipse(-7.4, -7.6, 1.8, .9, -.3, 0, 7); c.fill();
          c.fillStyle = "rgba(60,40,20,.12)"; c.beginPath(); c.ellipse(-1, .2, 9, 1, 0, 0, 7); c.fill();  // soft contact shadow
        }
      }
      c.restore();
    }
    // ---- dust floating in the light, drifting slowly up and sideways ----
    var motes = null;
    if (cfg.fx && cfg.air) {
      var A = cfg.air; motes = [];
      for (var mi = 0; mi < 46; mi++) motes.push({ x: A[0] + Math.random() * (A[2] - A[0]), y: A[1] + Math.random() * (A[3] - A[1]), r: .7 + Math.random() * 1.9, vx: (Math.random() - .5) * 5, vy: -2 - Math.random() * 5, ph: Math.random() * 7, a: .25 + Math.random() * .45 });
    }
    function drawMotes(dt, now) {
      var A = cfg.air, t = now / 1000;
      motes.forEach(function (m) {
        if (!reduce) { m.x += (m.vx + Math.sin(t * .6 + m.ph) * 3) * dt; m.y += m.vy * dt; }
        if (m.y < A[1]) { m.y = A[3]; m.x = A[0] + Math.random() * (A[2] - A[0]); }
        if (m.x < A[0]) m.x = A[2]; if (m.x > A[2]) m.x = A[0];
        var tw = .55 + .45 * Math.sin(t * 1.3 + m.ph), edge = Math.min(1, (m.y - A[1]) / 60, (A[3] - m.y) / 60);
        c.fillStyle = "rgba(255,246,214," + (m.a * tw * Math.max(0, edge)) + ")";
        c.beginPath(); c.arc(m.x, m.y, m.r, 0, 7); c.fill();
      });
    }
    var last = performance.now();
    function frame(now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      if (vis || open) {
        c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.restore();
        ants.forEach(function (t) {
          if (!reduce) {
            if (t.rest > 0) { t.rest -= dt; t.v += (0 - t.v) * Math.min(1, dt * 6); }
            else { t.v += (t.top - t.v) * Math.min(1, dt * 2.5); if (Math.random() < dt * .15) t.rest = .6 + Math.random() * 1.6; }
            t.s += t.d * t.v * dt; t.ph += t.v * dt * .75;
            if (t.s <= 0 || t.s >= t.p.len) { t.d *= -1; t.rest = .5 + Math.random() * .8; t.s = Math.max(0, Math.min(t.p.len, t.s)); }
          }
          var q = at(t.p, t.s), q2 = at(t.p, t.s + 5), q1 = at(t.p, t.s - 5);
          var slope = Math.atan2(q2[1] - q1[1], q2[0] - q1[0]); slope = Math.max(-.7, Math.min(.7, slope));
          t.tilt += (slope - t.tilt) * Math.min(1, dt * 6);
          drawAnt(t, q[0], q[1]);
        });
        if (motes) drawMotes(dt, now);
        if (dig) dig.draw(dt);
        if (mantis) mantis.draw(dt);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(host);

    // ---- glide up / glide back ----
    var dig = cfg.dig ? digSetup() : null;
    var mantis = cfg.casper && cfg.casper.src ? casperSetup(cfg.casper) : null;
    if (mantis) { var _b = stage.querySelector('.terra-say'); _b.style.left = ((cfg.casper.head[0] - CX) / CW * 100 + 2) + '%'; _b.style.top = ((cfg.casper.head[1] - CY) / CH * 100 - 6) + '%'; }

    // ---- Casper: his own cut-out layer over the empty terrarium. Rocks like a leaf (what ghost mantises really do),
    // leans toward your cursor when the terrarium is open, and says one of his lines when you click him.
    function casperSetup(m) {
      // the painted Casper stays until you move him; then he swaps to the walk-cycle frames from her field guide
      var el = document.createElement("img"); el.className = "terra-mantis"; el.src = m.src; el.alt = ""; el.draggable = false;
      el.style.left = (m.x - CX) / CW * 100 + "%"; el.style.top = (m.y - CY) / CH * 100 + "%"; el.style.width = m.w / CW * 100 + "%";
      el.style.transformOrigin = m.foot[0] * 100 + "% " + m.foot[1] * 100 + "%";
      stage.insertBefore(el, cv);
      var walker = document.createElement("img"); walker.className = "terra-mantis terra-walker"; walker.alt = ""; walker.draggable = false; walker.src = m.frames[0];
      stage.insertBefore(walker, cv);
      m.frames.forEach(function (src) { var i = new Image(); i.src = src; });
      var bub = document.createElement("div"); bub.className = "terra-card terra-say"; bub.innerHTML = '<span class="terra-card-l"></span>'; stage.appendChild(bub);
      var hint = document.createElement("div"); hint.className = "terra-hint"; hint.textContent = "WASD or arrow keys to walk Casper · W to hop"; document.body.appendChild(hint);
      var path = smooth(m.path), s0 = 0;
      for (var q = 0; q < path.p.length; q++) if (path.p[q][0] >= m.start) { s0 = path.L[q]; break; }
      var st = { s: s0, v: 0, face: 1, walked: false, step: 0, hop: 0, hopV: 0, crouch: 0, tilt: 0 };
      var keys = {}, lean = 0, want = 0, t0 = performance.now(), li = 0, bubT;
      function say() {
        var L = (window.Casper && window.Casper.lines) || []; if (!L.length) return;
        bub.querySelector(".terra-card-l").textContent = L[li++ % L.length];
        bub.classList.remove("is-on"); void bub.offsetWidth; bub.classList.add("is-on");
        clearTimeout(bubT); bubT = setTimeout(function () { bub.classList.remove("is-on"); }, 3600);
      }
      function hop() { if (st.hop <= 0) { st.hopV = 120; st.hop = .001; } }
      addEventListener("keydown", function (e) {
        if (!open) return; var k = e.key.toLowerCase();
        if (["a", "d", "w", "s", "arrowleft", "arrowright", "arrowup", "arrowdown", " "].indexOf(k) < 0) return;
        e.preventDefault(); if (!keys[k]) { if (k === "w" || k === "arrowup") hop(); if (k === " ") say(); }
        keys[k] = true; hint.classList.remove("is-on");
      });
      addEventListener("keyup", function (e) { keys[e.key.toLowerCase()] = false; });
      stage.addEventListener("pointermove", function (e) {
        if (!open) return; var b = stage.getBoundingClientRect(), fx = b.left + ((m.x + m.w * m.foot[0]) - CX) / CW * b.width;
        want = Math.max(-1, Math.min(1, (e.clientX - fx) / (b.width * .35)));
      });
      stage.addEventListener("pointerleave", function () { want = 0; });
      [el, walker].forEach(function (n) { n.addEventListener("click", function (e) { if (!open) return; e.stopPropagation(); say(); if (!st.walked) st.hop = 0; hop(); }); });
      return {
        draw: function (dt) {
          var t = (performance.now() - t0) / 1000;
          var dir = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
          st.v += ((dir * 95) - st.v) * Math.min(1, dt * 7);
          if (dir) { st.face = dir; if (!st.walked) { st.walked = true; el.classList.add("is-away"); walker.classList.add("is-on"); } }
          st.s = Math.max(0, Math.min(path.len, st.s + st.v * dt)); if (st.s <= 0 || st.s >= path.len) st.v = 0;
          st.step += Math.abs(st.v) * dt;
          if (st.hop > 0) { st.hopV -= 420 * dt; st.hop += st.hopV * dt; if (st.hop <= 0) { st.hop = 0; st.hopV = 0; } }
          st.crouch += (((keys.s || keys.arrowdown) ? 1 : 0) - st.crouch) * Math.min(1, dt * 8);
          lean += (want - lean) * Math.min(1, dt * 3);
          var rock = reduce ? 0 : Math.sin(t * 1.6) * 1.6 + Math.sin(t * .63) * .9;
          if (!st.walked) { // the painted pose, just rocking, leaning and hopping
            el.style.transform = "translateY(" + (-st.hop / m.h * 100) + "%) skewX(" + (-(rock + lean * 5)) + "deg) scaleY(" + (1 - st.crouch * .07) + ")";
            return;
          }
          var p = at(path, st.s), p2 = at(path, st.s + 6), p1 = at(path, st.s - 6);
          var slope = Math.max(-.35, Math.min(.35, Math.atan2(p2[1] - p1[1], p2[0] - p1[0])));
          st.tilt += (slope - st.tilt) * Math.min(1, dt * 6);
          var moving = Math.abs(st.v) > 8, fi = moving ? 1 + (Math.floor(st.step / 16) % 4) : 0, fw = m.fw[fi] * m.fs, fh = m.fh * m.fs;
          var src = m.frames[fi]; if (walker.getAttribute("src") !== src) walker.setAttribute("src", src);
          walker.style.width = fw / CW * 100 + "%"; walker.style.left = (p[0] - fw * .55 - CX) / CW * 100 + "%"; walker.style.top = (p[1] - fh * .99 - CY) / CH * 100 + "%";
          walker.style.transformOrigin = "55% 99%";
          var sway = moving ? 0 : rock * .6 + lean * 3 * st.face;
          walker.style.transform = "translateY(" + (-st.hop / fh * 100) + "%) rotate(" + (st.tilt * 57.3) + "deg) scaleX(" + st.face + ") skewX(" + (-sway) + "deg) scaleY(" + (1 - st.crouch * .08) + ")";
          bub.style.left = ((p[0] + (st.face > 0 ? 90 : -260) - CX) / CW * 100) + "%"; bub.style.top = ((p[1] - fh - 20 - CY) / CH * 100) + "%";
        },
        open: function () { setTimeout(function () { if (open) hint.classList.add("is-on"); }, reduce ? 0 : 800); },
        close: function () { want = 0; keys = {}; bub.classList.remove("is-on"); hint.classList.remove("is-on"); }
      };
    }

    // ---- digging: brush the painting's own soil away to find what's buried ----
    function digSetup() {
      var FINDS = cfg.finds || FINDS_ALL;
      var under = stage.querySelector(".terra-under"), cover = stage.querySelector(".terra-cover"), wrap = stage.querySelector(".terra-finds"), brush = stage.querySelector(".terra-brush");
      stage.classList.add("has-dig"); under.width = cover.width = CW; under.height = cover.height = CH;
      var u = under.getContext("2d"), k = cover.getContext("2d", { willReadFrequently: true });
      var bits = [], down = false, lastP = null, checkT = 0, hint = document.createElement("div");
      hint.className = "terra-hint"; hint.textContent = "drag across the soil to dig"; document.body.appendChild(hint);
      var card = document.createElement("div"); card.className = "terra-card"; card.innerHTML = '<span class="terra-card-t"></span><span class="terra-card-l"></span>'; stage.appendChild(card);
      var art = {};
      Promise.all(FINDS.map(function (f) { return Promise.all([loadImg("assets/terrarium/finds/" + f.k + ".webp"), loadImg("assets/terrarium/finds/" + f.cave + ".webp")]).then(function (r) { art[f.k] = r[0]; art[f.k + ":cave"] = r[1]; }); })).then(lay);
      function lay() {
        FINDS.forEach(function (f) {
          var fh = f.w * ASPECT[f.k], cw = f.w * 1.7, ch = Math.max(cw * ASPECT[f.cave], fh * 1.35);
          f.h = fh; f.cw = cw; f.ch = ch; f.r = Math.hypot(cw, ch) * .62;
          var cx = f.x - CX, cy = f.y - CY;
          if (art[f.k + ":cave"]) { // paint the soil there first, then multiply the cave in, so no live blend mode is needed
            u.drawImage(img, f.x - cw / 2 - 2, f.y - ch / 2 - 2, cw + 4, ch + 4, cx - cw / 2 - 2, cy - ch / 2 - 2, cw + 4, ch + 4);
            u.globalCompositeOperation = "multiply"; u.drawImage(art[f.k + ":cave"], cx - cw / 2, cy - ch / 2, cw, ch); u.globalCompositeOperation = "source-over";
          }
          var el = document.createElement("img"); el.className = "terra-find"; el.src = "assets/terrarium/finds/" + f.k + ".webp"; el.alt = ""; el.draggable = false;
          el.style.left = (cx - f.w / 2) / CW * 100 + "%"; el.style.top = (cy - fh / 2 + ch * .06) / CH * 100 + "%"; el.style.width = f.w / CW * 100 + "%";
          wrap.appendChild(el); f.el = el;
          // the cover is the painting itself, feathered, so the ground looks untouched until you brush it
          var r = f.r, t = document.createElement("canvas"); t.width = t.height = Math.ceil(r * 2); var tc = t.getContext("2d");
          tc.drawImage(img, f.x - r, f.y - r, r * 2, r * 2, 0, 0, r * 2, r * 2);
          var g = tc.createRadialGradient(r, r, r * .55, r, r, r); g.addColorStop(0, "#000"); g.addColorStop(1, "rgba(0,0,0,0)");
          tc.globalCompositeOperation = "destination-in"; tc.fillStyle = g; tc.fillRect(0, 0, r * 2, r * 2);
          k.drawImage(t, cx - r, cy - r); f.patch = t;
        });
      }
      function toImg(e) { var b = stage.getBoundingClientRect(), sc = b.width / CW; return [(e.clientX - b.left) / sc, (e.clientY - b.top) / sc, sc]; }
      function erase(x, y) {
        var R = 20, g = k.createRadialGradient(x, y, 0, x, y, R);
        g.addColorStop(0, "rgba(0,0,0,.5)"); g.addColorStop(1, "rgba(0,0,0,0)");
        k.globalCompositeOperation = "destination-out"; k.fillStyle = g; k.beginPath(); k.arc(x, y, R, 0, 7); k.fill(); k.globalCompositeOperation = "source-over";
      }
      function brushAt(x, y) {
        var a = k.getImageData(Math.max(0, Math.min(CW - 1, x | 0)), Math.max(0, Math.min(CH - 1, y | 0)), 1, 1).data;
        if (a[3] < 20) return;
        erase(x, y);
        if (!reduce && bits.length < 90) for (var i = 0; i < 2; i++) bits.push({ x: x + CX, y: y + CY, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 50, life: 0, col: "rgba(" + a[0] + "," + a[1] + "," + a[2] + ",", r: .8 + Math.random() * 1.6 });
      }
      function startle(p) { // poke near an ant and it bolts away from you
        ants.forEach(function (t) {
          var q = at(t.p, t.s); if (Math.hypot(q[0] - CX - p[0], q[1] - CY - p[1]) > 28) return;
          var ahead = at(t.p, t.s + t.d * 6), away = Math.hypot(ahead[0] - CX - p[0], ahead[1] - CY - p[1]) > Math.hypot(q[0] - CX - p[0], q[1] - CY - p[1]);
          if (!away) t.d = -t.d; t.rest = 0; t.v = 60; t.top = 60;
          setTimeout(function () { t.top = 12 + Math.random() * 7; }, 1400);
        });
      }
      var foundN = 0, goldOut = false;
      function reward() { // everything dug up: a golden ant walks out along the surface
        if (goldOut) return; goldOut = true;
        ants.push({ p: paths[0], s: 0, d: 1, v: 0, top: 22, rest: .6, tilt: 0, ph: 0, sc: 1.15, gold: true });
        setTimeout(function () { show({ title: "you found everything", line: "", x: CX + CW / 2, y: CY + CH * .2, w: 0, h: 0 }); }, 900);
      }
      stage.addEventListener("pointerdown", function (e) { if (!open) return; var p = toImg(e); startle(p); down = true; stage.setPointerCapture(e.pointerId); lastP = p; brushAt(p[0], p[1]); hint.classList.remove("is-on"); });
      stage.addEventListener("pointermove", function (e) {
        if (!open) return; var p = toImg(e), b = stage.getBoundingClientRect();
        brush.style.transform = "translate(" + (e.clientX - b.left) + "px," + (e.clientY - b.top) + "px)";
        if (!down) return;
        var dx = p[0] - lastP[0], dy = p[1] - lastP[1], n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 6));
        for (var i = 1; i <= n; i++) brushAt(lastP[0] + dx * i / n, lastP[1] + dy * i / n);
        lastP = p;
      });
      ["pointerup", "pointercancel"].forEach(function (t) { stage.addEventListener(t, function () { down = false; }); });
      stage.addEventListener("pointerenter", function () { brush.classList.add("is-on"); });
      stage.addEventListener("pointerleave", function () { brush.classList.remove("is-on"); down = false; });
      function check() {
        FINDS.forEach(function (f) {
          if (f.found || !f.el) return;
          var x = Math.max(0, (f.x - CX - f.w / 2) | 0), y = Math.max(0, (f.y - CY - f.h / 2) | 0), w = Math.max(1, f.w | 0), h = Math.max(1, f.h | 0);
          var d = k.getImageData(x, y, w, h).data, sum = 0; for (var i = 3; i < d.length; i += 16) sum += d[i];
          if (sum / (d.length / 16) / 255 < .45) settle(f);
        });
      }
      function settle(f) {
        f.found = true; var t0 = performance.now(), cx = f.x - CX, cy = f.y - CY, r = f.r;
        (function fade(now) { // let the rest of the soil slide away
          var p = Math.min(1, (now - t0) / 700);
          k.save(); k.globalCompositeOperation = "destination-out"; k.globalAlpha = .18; k.drawImage(f.patch, cx - r, cy - r); k.restore();
          if (p < 1) requestAnimationFrame(fade);
        })(t0);
        f.el.classList.add("is-found"); foundN++; if (foundN === FINDS.length) setTimeout(reward, 1200);
        f.el.addEventListener("click", function () { show(f); });
        setTimeout(function () { show(f); }, reduce ? 0 : 450);
      }
      var cardT;
      function show(f) {
        card.querySelector(".terra-card-t").textContent = f.title; card.querySelector(".terra-card-l").textContent = f.line; card.classList.toggle("is-secret", !!f.secret);
        var right = f.x - CX > CW * .6, mid = !f.w;
        card.style.left = ((mid ? f.x - CX : right ? f.x - CX - f.w / 2 - 14 : f.x - CX + f.w / 2 + 14) / CW * 100) + "%";
        card.style.top = ((f.y - CY - f.h / 2) / CH * 100) + "%";
        card.classList.toggle("is-left", right); card.classList.toggle("is-mid", mid);
        card.classList.remove("is-on"); void card.offsetWidth; card.classList.add("is-on");
        clearTimeout(cardT); cardT = setTimeout(function () { card.classList.remove("is-on"); }, 4200);
      }
      return {
        draw: function (dt) {
          checkT += dt; if (checkT > .15) { checkT = 0; if (open) check(); }
          for (var i = bits.length - 1; i >= 0; i--) {
            var b = bits[i]; b.life += dt; b.vy += 160 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
            var al = Math.max(0, 1 - b.life / .7); if (al <= 0) { bits.splice(i, 1); continue; }
            c.fillStyle = b.col + al + ")"; c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill();
          }
        },
        open: function () { setTimeout(function () { if (open) hint.classList.add("is-on"); }, reduce ? 0 : 800); },
        close: function () { hint.classList.remove("is-on"); card.classList.remove("is-on"); brush.classList.remove("is-on"); down = false; }
      };
    }

    function zoom(e) {
      if (e) e.preventDefault(); if (open) return;
      var r = host.getBoundingClientRect(), s = r.width / Z; open = true;
      document.body.appendChild(stage); stage.classList.add("is-fixed");
      stage.style.transition = "none"; stage.style.left = stage.style.top = "0px";
      stage.style.transform = "translate(" + r.left + "px," + r.top + "px) scale(" + s + ")";
      void stage.offsetWidth; stage.style.transition = "";
      var h = CH * K; stage.style.transform = "translate(" + (innerWidth - Z) / 2 + "px," + (innerHeight - h) / 2 + "px) scale(1)";
      if (dig) dig.open();
      if (mantis) mantis.open();
      stage.classList.add("is-open"); scrim.classList.add("is-on"); back.classList.add("is-on"); document.documentElement.classList.add("is-terra");
      setTimeout(function () { back.focus({ preventScroll: true }); }, reduce ? 50 : 650);
    }
    function close() {
      if (!open) return; open = false;
      var r = host.getBoundingClientRect(), s = r.width / Z;
      stage.style.transform = "translate(" + r.left + "px," + r.top + "px) scale(" + s + ")";
      if (dig) dig.close();
      if (mantis) mantis.close();
      stage.classList.remove("is-open"); scrim.classList.remove("is-on"); back.classList.remove("is-on"); document.documentElement.classList.remove("is-terra");
      setTimeout(function () { if (open) return; stage.classList.remove("is-fixed"); stage.style.transition = "none"; stage.style.left = stage.style.top = ""; host.appendChild(stage); fit(); void stage.offsetWidth; stage.style.transition = ""; }, reduce ? 200 : 760);
      tile.focus({ preventScroll: true });
    }
    tile.addEventListener("click", zoom); back.addEventListener("click", close); scrim.addEventListener("click", close);
    addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    if (location.hash && tile && tile.getAttribute("href") === location.hash) setTimeout(zoom, 600);
  }
})();
