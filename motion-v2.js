// motion-v2.js: entrance choreography, nav pill, case-study reveals, shared field names for page transitions.
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function when(sel, fn, n) { var el = document.querySelector(sel); if (el) return fn(el); if ((n || 0) < 60) setTimeout(function () { when(sel, fn, (n || 0) + 1); }, 80); }
  function on(els, gap, start) { els.forEach(function (el, i) { el.style.setProperty("--m-d", (start + Math.min(i, 5) * gap) + "ms"); requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("m-on"); }); }); }); }

  // Page changes: the clicked card grows into the case-study hero (and shrinks back on the way home).
  // Names are set only for the one transition and always cleared, so a page restored from the back/forward
  // cache never carries a stale name (two elements with one name would cancel the whole transition).
  var MF = "m-field";
  function plates() { return document.querySelectorAll("a.wcard .card-plate, a.pl-item .pl-art"); }
  function clearNames() { plates().forEach(function (h) { h.style.viewTransitionName = ""; }); var hero = document.querySelector(".cb-hero.has-field"); if (hero) hero.style.viewTransitionName = ""; }
  function inView(el) { var r = el.getBoundingClientRect(); return r.bottom > 40 && r.top < innerHeight - 40; }
  function plateFor(url) {
    if (!url) return null; url = url.split("#")[0];
    var a = Array.prototype.find.call(document.querySelectorAll("a.wcard, a.pl-item"), function (x) { return x.href.split("#")[0] === url; });
    var host = a && (a.querySelector(".card-plate") || a.querySelector(".pl-art"));
    return host && inView(host) ? host : null;
  }
  addEventListener("pageswap", function (e) {
    clearNames(); if (!e.viewTransition) return;
    var to = e.activation && e.activation.entry && e.activation.entry.url, host = plateFor(to);
    if (host) host.style.viewTransitionName = MF;
    var hero = document.querySelector(".cb-hero.has-field"); if (hero && !inView(hero)) hero.style.viewTransitionName = "none";
  });
  addEventListener("pagereveal", function (e) {
    clearNames(); if (!e.viewTransition) return;
    var from = window.navigation && navigation.activation && navigation.activation.from, host = plateFor(from && from.url);
    if (host) { host.style.viewTransitionName = MF; var card = host.closest("a"); if (card && card.getAnimations) card.getAnimations().forEach(function (an) { an.finish(); }); }
    e.viewTransition.finished.finally(clearNames);
  });

  // Case-study hero: show the prototype once its first frame is ready (see motion-v2.css).
  (function () {
    var hero = document.querySelector(".cb-hero.has-field"), f = hero && hero.querySelector(".device iframe");
    if (!f) return;
    // The prototype is a whole second page running on the same thread. Starting it mid-morph is what dropped
    // frames, so it loads once the page transition has finished (or right away on a plain load / prerender).
    if (f.dataset.heroSrc) {
      var load = function () { if (!f.getAttribute("src")) f.src = f.dataset.heroSrc; };
      if (document.prerendering) load();
      else {
        addEventListener("pagereveal", function (e) { if (e.viewTransition) e.viewTransition.finished.finally(function () { setTimeout(load, 40); }); else load(); }, { once: true });
        setTimeout(load, 900); // in case the reveal already happened before this script ran
      }
    }
    function ready() { setTimeout(function () { hero.classList.add("is-ready"); }, 120); }
    try { if (f.contentDocument && f.contentDocument.readyState === "complete" && f.contentDocument.URL !== "about:blank") return ready(); } catch (e) {}
    f.addEventListener("load", ready, { once: true });
  })();

  // Collapsible sidebar (≤1100px): tab on the left edge opens it, the page dims behind it.
  when(".sb.fh", function (sb) {
    var root = document.documentElement, mq = matchMedia("(max-width:1100px)");
    var tab = document.createElement("button"); tab.className = "sb-tab"; tab.type = "button"; tab.setAttribute("aria-label", "Open menu"); tab.setAttribute("aria-expanded", "false");
    tab.innerHTML = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var scrim = document.createElement("div"); scrim.className = "sb-scrim";
    var close = document.createElement("button"); close.className = "sb-close"; close.type = "button"; close.setAttribute("aria-label", "Close menu");
    close.innerHTML = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    document.body.appendChild(tab); document.body.appendChild(scrim); sb.appendChild(close); sb.setAttribute("tabindex", "-1");
    if (!sb.id) sb.id = "sidebar"; tab.setAttribute("aria-controls", sb.id);
    // name + tagline at the top of the page while the sidebar is tucked away
    when(".sb-main", function (main) {
      var name = sb.querySelector(".hero-left"), h = document.createElement("div"); h.className = "sb-mhead";
      var wm = sb.querySelector(".sb-wm"); h.innerHTML = (wm ? '<a class="sb-mwm" href="./"><span class="sb-wm">' + wm.innerHTML + '</span><span class="sb-wm-txt">Sophia Clancy</span></a>' : "<b>Sophia Clancy</b>") + "<span>CogSci &amp; Data Science @ UC Berkeley. A product builder who decides what AI should do, and what stays human.</span>";
      main.insertBefore(h, main.firstChild);
    });
    function set(open) {
      root.classList.toggle("sb-open", open); tab.setAttribute("aria-expanded", open ? "true" : "false");
      if (mq.matches) { sb.setAttribute("role", "dialog"); sb.setAttribute("aria-modal", open ? "true" : "false"); }
      if (open) setTimeout(function () { sb.focus({ preventScroll: true }); }, 60);
      else if (document.activeElement && sb.contains(document.activeElement)) tab.focus({ preventScroll: true });
    }
    tab.addEventListener("click", function () { set(true); });
    close.addEventListener("click", function () { set(false); });
    scrim.addEventListener("click", function () { set(false); });
    addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("sb-open")) set(false); });
    sb.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    (mq.addEventListener ? mq.addEventListener("change", function () { if (!mq.matches) { set(false); sb.removeAttribute("role"); sb.removeAttribute("aria-modal"); } }) : 0);
  });

  if (reduce) return;
  var arrived = !!(document.referrer && new URL(document.referrer).origin === location.origin);

  // First load only (page changes already have their own transition): sidebar settles, then the main column.
  if (!arrived) {
    when(".sb .hero-left", function () {
      var side = [].concat([].slice.call(document.querySelectorAll(".sb .hero-left > *")), [].slice.call(document.querySelectorAll(".sb-nav a")), [document.querySelector(".sb-out")]).filter(Boolean);
      side.forEach(function (el) { el.classList.add("m-enter"); });
      on(side, 40, 60);
    });
    when(".cb main", function (main) {
      var head = [].slice.call(main.querySelectorAll("#overview > *")).slice(0, 5);
      head.forEach(function (el) { el.classList.add("m-enter"); });
      on(head, 70, 80);
    });
  }

  // Work cards and Play tiles: each fades in from its own moment, but they all land together.
  function converge(els, total) {
    total = total || 720;
    var order = els.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; });
    els.forEach(function (el, i) {
      var d = Math.round(order[i] / Math.max(1, els.length - 1) * total * .5);
      el.animate([{ opacity: 0, transform: "translateY(18px) scale(.97)" }, { opacity: 1, transform: "none" }],
        { duration: total - d, delay: d, easing: "cubic-bezier(.5,0,0,1)", fill: "backwards" });
    });
  }
  window.SfConverge = converge;
  // every visit, same as Play: each card fades in at its own moment and they all land together
  // ...except when arriving through a page transition: the transition already brings the page in, and a second
  // animation layered on top of it is what made coming back home look glitchy
  var viaVT = arrived && "CSSViewTransitionRule" in window;
  when("a.wcard", function () { if (!viaVT) converge([].slice.call(document.querySelectorAll("a.wcard"))); });
  // Play: wait (briefly) for the terrariums to be built so every tile lands the same way
  when(".pl-item", function () {
    var grid = document.querySelector(".pl-flow"), t0 = performance.now();
    if (grid) grid.classList.add("is-waiting");
    (function ready() {
      var terras = [].slice.call(document.querySelectorAll(".pl-terra[data-terra]"));
      var done = terras.every(function (h) { return h.dataset.ready; });
      if (!done && performance.now() - t0 < 1500) return setTimeout(ready, 60);
      if (grid) grid.classList.remove("is-waiting");
      if (!viaVT) converge([].slice.call(document.querySelectorAll(".pl-item:not(.is-hidden)")));
    })();
  });

  // Nav pill: sits on the current page, slides to whatever you hover.
  when(".sb-nav a", function () {
    var nav = document.querySelector(".sb-nav"), pill = document.createElement("span");
    pill.className = "m-pill m-first"; nav.insertBefore(pill, nav.firstChild);
    function go(t) {
      t = t || nav.querySelector("a.is-active");
      if (!t) { pill.style.opacity = 0; return; }
      pill.style.opacity = 1; pill.style.width = t.offsetWidth + "px"; pill.style.height = t.offsetHeight + "px";
      pill.style.transform = "translate(" + t.offsetLeft + "px," + t.offsetTop + "px)";
    }
    go(); requestAnimationFrame(function () { pill.classList.remove("m-first"); });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("pointerenter", function () { go(a); }); a.addEventListener("focus", function () { go(a); }); });
    nav.addEventListener("pointerleave", function () { go(); });
    addEventListener("resize", function () { pill.classList.add("m-first"); go(); requestAnimationFrame(function () { pill.classList.remove("m-first"); }); });
  });

  // About: sections and snapshots rise in as they scroll into view, same as the case studies.
  when(".abn .abn-sec", function () {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("m-on"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .05 });
    var els = [].slice.call(document.querySelectorAll(".abn-sec > *, .abn-rows > li, .abn-snap"));
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top < innerHeight * .9) return;
      var sib = el.parentNode ? [].indexOf.call(el.parentNode.children, el) : 0;
      el.classList.add("m-rev"); el.style.setProperty("--m-d", Math.min(sib, 5) * 60 + "ms"); io.observe(el);
    });
  });
  when(".abn-top", function (top) {
    var els = [].slice.call(top.querySelectorAll(".abn-body > p, .abn-lemon"));
    els.forEach(function (el) { el.classList.add("m-enter"); });
    on(els, 120, 400);
  });

  // Case studies: each section's blocks rise in as they scroll into view (max 4 staggered, 60ms apart).
  when(".cb main > section:not(#overview)", function () {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("m-on"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: .05 });
    document.querySelectorAll(".cb main > section:not(#overview)").forEach(function (sec) {
      [].slice.call(sec.children).forEach(function (el, i) {
        if (el.getBoundingClientRect().top < innerHeight * .9) return; // already on screen: leave it alone
        el.classList.add("m-rev"); el.style.setProperty("--m-d", Math.min(i, 3) * 60 + "ms"); io.observe(el);
      });
    });
  });
})();
