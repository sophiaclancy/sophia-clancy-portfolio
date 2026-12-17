/* micro.js: small interactions shared across the site.
   - homepage cards tilt toward the cursor once the hover field has flooded in
   - case-study rail: a thin line fills down the TOC as you read
   - prototype frames: Try it yourself / Full screen / Open in a new tab */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- card tilt (after the field floods in) ---------- */
  if (fine && !reduce) {
    var FLOOD = 900, MAX = 2.5;
    document.addEventListener("pointerover", function (e) {
      var card = e.target.closest && e.target.closest(".sb-main .wcard");
      if (!card || card._tiltT !== undefined || card.contains(e.relatedTarget)) return;
      var plate = card.querySelector(".card-plate"); if (!plate) return;
      card._tiltT = setTimeout(function () { card.classList.add("is-tilt"); }, FLOOD);
      function move(ev) {
        if (!card.classList.contains("is-tilt")) return;
        var r = plate.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
        plate.style.setProperty("--ry", (x * MAX * 2).toFixed(2) + "deg");
        plate.style.setProperty("--rx", (-y * MAX * 2).toFixed(2) + "deg");
      }
      function leave(ev) {
        if (card.contains(ev.relatedTarget)) return;
        clearTimeout(card._tiltT); card._tiltT = undefined;
        card.classList.remove("is-tilt");
        plate.style.removeProperty("--rx"); plate.style.removeProperty("--ry");
        card.removeEventListener("pointermove", move); card.removeEventListener("pointerout", leave);
      }
      card.addEventListener("pointermove", move); card.addEventListener("pointerout", leave);
    });
  }

  /* ---------- TOC reading line ---------- */
  var toc = document.querySelector(".rail .toc");
  if (toc) {
    var links = [].slice.call(toc.querySelectorAll("a"));
    var secs = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var line = document.createElement("span"); line.className = "toc-line"; line.setAttribute("aria-hidden", "true");
    var fill = document.createElement("span"); fill.className = "toc-fill"; line.appendChild(fill);
    toc.appendChild(line); toc.classList.add("has-line");
    var ys = [], raf = 0;
    function measure() {
      var top = toc.getBoundingClientRect().top;
      ys = links.map(function (a) { var r = a.getBoundingClientRect(); return r.top - top + 15.5; });
      line.style.top = ys[0] + "px"; line.style.height = (ys[ys.length - 1] - ys[0]) + "px";
      update();
    }
    function update() {
      raf = 0; if (!ys.length) return;
      var mark = innerHeight * .35, i = 0, t = 0;
      for (var k = 0; k < secs.length; k++) if (secs[k] && secs[k].getBoundingClientRect().top < mark) i = k;
      var cur = secs[i], nxt = secs[i + 1];
      if (cur && nxt) {
        var a = cur.getBoundingClientRect().top, b = nxt.getBoundingClientRect().top;
        t = Math.max(0, Math.min(1, (mark - a) / Math.max(1, b - a)));
      } else if (cur && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) t = 0;
      var y = ys[i] + (i < ys.length - 1 ? (ys[i + 1] - ys[i]) * t : 0) - ys[0];
      var total = ys[ys.length - 1] - ys[0] || 1;
      fill.style.transform = "scaleY(" + (y / total).toFixed(4) + ")";
    }
    addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    measure();
  }

  /* ---------- prototype controls ---------- */
  var ICON = {
    play: '<svg viewBox="0 0 16 16"><path d="M5 3.5v9l7-4.5z"/></svg>',
    full: '<svg viewBox="0 0 16 16"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>',
    open: '<svg viewBox="0 0 16 16"><path d="M5 11l6-6M6 4.5h5v5"/></svg>',
    redo: '<svg viewBox="0 0 16 16"><path d="M3.5 8a4.5 4.5 0 1 0 1.4-3.3M3.5 2.5v2.6h2.6"/></svg>'
  };
  function srcOf(f) { return f.getAttribute("src") || f.dataset.src || ""; }
  function strip(src, keepEmbed) {
    var u = new URL(src, location.href);
    ["tour", "rest", "still"].forEach(function (k) { u.searchParams.delete(k); });
    if (!keepEmbed) u.searchParams.delete("embed");
    return u.pathname.replace(/^\//, "") + (u.search || "") + (keepEmbed ? "" : u.hash);
  }
  [].slice.call(document.querySelectorAll(".device iframe")).forEach(function (f) {
    if (!/prototypes\//.test(srcOf(f)) && !f.closest(".loop")) return;
    var host = f.closest("figure") || f.closest(".scene") || f.parentNode.parentNode;
    if (!host || host.querySelector(".pt-ctl")) return;
    var bar = document.createElement("div"); bar.className = "pt-ctl";
    bar.innerHTML =
      '<button type="button" class="pt-try">' + ICON.play + '<span>Try it yourself</span></button>' +
      '<button type="button" class="pt-full">' + ICON.full + '<span>Full screen</span></button>' +
      '<a class="pt-open" target="_blank" rel="noopener">' + ICON.open + '<span>Open</span></a>';
    host.appendChild(bar);
    var tryBtn = bar.querySelector(".pt-try"), open = bar.querySelector(".pt-open"), demo = null;
    function syncOpen() { var s = srcOf(f); if (s) open.href = strip(s, false); }
    syncOpen(); new MutationObserver(syncOpen).observe(f, { attributes: true, attributeFilter: ["src", "data-src"] });
    tryBtn.addEventListener("click", function () {
      if (demo === null) {
        demo = srcOf(f); f.src = strip(demo, true);
        tryBtn.innerHTML = ICON.redo + "<span>Watch the demo</span>";
        f.addEventListener("load", function once() { f.removeEventListener("load", once); try { f.focus(); } catch (e) {} });
      } else {
        f.src = demo; demo = null;
        tryBtn.innerHTML = ICON.play + "<span>Try it yourself</span>";
      }
    });
    bar.querySelector(".pt-full").addEventListener("click", function () {
      var req = f.requestFullscreen || f.webkitRequestFullscreen;
      if (req) req.call(f); else window.open(open.href, "_blank");
    });
  });
})();
