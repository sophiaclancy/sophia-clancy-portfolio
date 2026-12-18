/* case-notability.js - TOC scroll-spy, lazy live demos, core-loop strip, tabs, AI↔list demo, reveal. */
(function () {
  "use strict";
  // home link works from file:// too
  document.querySelectorAll("[data-home]").forEach((a) => (a.href = location.protocol === "file:" ? "index.html" : "./"));

  // TOC scroll-spy
  const links = [...document.querySelectorAll(".toc a")];
  const secs = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const spy = () => {
    let cur = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = s;
    links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur.id));
  };
  addEventListener("scroll", spy, { passive: true }); spy();

  // Demos: each self-playing tour is a recording of the real prototype (assets/reels). A video decodes off the
  // main thread, so scrolling past one never stalls the page the way loading a live prototype did.
  // They play only while on screen. A demo without a recording falls back to the live prototype.
  const REELS = { asus: ["kickoff", "build", "decide", "review"], nb: ["survey", "profile", "session"], nbloop: ["survey", "content", "goals", "session", "timer"], cx: ["mail", "views", "search", "form"] };
  const reelFor = (src, inLoop) => {
    if (!src) return null; const q = new URLSearchParams(src.split("?")[1] || ""), t = q.get("tour");
    if (src.includes("prototypes/asus/") && REELS.asus.includes(t)) return "asus-" + t;
    if (src.includes("prototypes/notability/")) { const k = inLoop ? "nbloop" : "nb"; if (REELS[k].includes(t)) return k + "-" + t; }
    if (src.includes("prototypes/contexto/") && t === "scene" && REELS.cx.includes(q.get("scene"))) return "cx-" + q.get("scene");
    return null;
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { if (v.preload !== "auto") { v.preload = "auto"; v.load(); } if (!reduced) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } }
    else v.pause();
  }), { rootMargin: "200px" });
  window.CbReel = { reelFor, vio };
  const toVideo = (f, name) => {
    const v = document.createElement("video");
    v.className = "reel"; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-label", f.title || "Prototype demo");
    v.src = "assets/reels/" + name + ".mp4";
    f.replaceWith(v); vio.observe(v); return v;
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && !e.target.src) { e.target.src = e.target.dataset.src; io.unobserve(e.target); }
  }), { rootMargin: "300px" });
  document.querySelectorAll("iframe[data-src]").forEach((f) => {
    if (f.closest(".loop")) return; // the step strip handles its own frame below
    const name = reelFor(f.dataset.src, false);
    if (name) toVideo(f, name); else io.observe(f);
  });

  // core loop strip
  const loop = document.querySelector(".loop");
  if (loop) {
    const btns = [...loop.querySelectorAll(".steps button")], panes = [...loop.querySelectorAll("[data-pane]")];
    let frame = loop.querySelector("iframe"), vid = null;
    const show = (i) => {
      btns.forEach((b, k) => b.classList.toggle("on", k === i));
      panes.forEach((p, k) => (p.hidden = k !== i));
      const src = (loop.dataset.proto || "prototypes/notability/index.html") + "?embed&tour=" + btns[i].dataset.tour;
      const name = reelFor(src, true);
      // recorded step: swap the video's source (instant, no page load). Otherwise the live prototype.
      if (name) {
        if (!vid) { vid = document.createElement("video"); vid.className = "reel"; vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = "none"; vid.setAttribute("muted", ""); vid.setAttribute("playsinline", ""); frame.replaceWith(vid); vio.observe(vid); }
        const was = vid.getAttribute("src"); vid.src = "assets/reels/" + name + ".mp4"; vid.setAttribute("aria-label", btns[i].textContent + " demo");
        if (was) { vid.preload = "auto"; const p = vid.play(); if (p && p.catch) p.catch(() => {}); }
        return;
      }
      if (vid) { vid.replaceWith(frame); vid = null; }
      if (frame.src || frame.dataset.loaded) frame.src = src; else { frame.dataset.src = src; io.observe(frame); }
      frame.dataset.loaded = 1;
    };
    btns.forEach((b, i) => b.addEventListener("click", () => show(i)));
    show(0);
  }

  // tabs
  document.querySelectorAll(".tabs").forEach((t) => {
    const bs = [...t.querySelectorAll(".tb button")], ps = [...t.querySelectorAll(".pn")];
    bs.forEach((b, i) => b.addEventListener("click", () => { bs.forEach((x, k) => x.classList.toggle("on", k === i)); ps.forEach((p, k) => (p.hidden = k !== i)); }));
  });

  // AI goals ↔ to-do list demo (same intent, two levels of help)
  const sd = document.querySelector(".segdemo");
  if (sd) {
    const DATA = {
      ai: [["Use flashcards to review key characteristics of dwarf planets", "From your highlights · 64% flashcard accuracy"], ["Complete a quiz on Chapter 6: Is Pluto a Planet with at least 80% accuracy", "Quiz is Thursday"], ["Explain in your own words why Pluto was reclassified in 2006", "You highlighted this twice"]],
      list: [["understand what a dwarf planet is", ""], ["review notes about pluto", ""]],
    };
    const FT = { ai: "Specific, measurable tasks pulled from your notes and quiz results. Tap ☰ My list to keep your own words.", list: "Your words, untouched. Same session, timer, and progress, with no AI-written steps." };
    const rows = sd.querySelector(".rows"), ft = sd.querySelector(".ft"), bs = [...sd.querySelectorAll(".seg button")];
    const draw = (m) => {
      bs.forEach((b) => b.classList.toggle("on", b.dataset.m === m));
      rows.innerHTML = DATA[m].map(([t, w]) => '<div class="row"><i></i><span>' + t + (w ? "<small>✦ " + w + "</small>" : "") + "</span></div>").join("");
      ft.textContent = FT[m];
      const o = document.getElementById("sdOut"); if (o) o.textContent = m === "ai" ? "Learn turns it into" : "Learn keeps it as";
    };
    bs.forEach((b) => b.addEventListener("click", () => draw(b.dataset.m)));
    draw("ai");
  }

  // count-up on hover demo
  document.querySelectorAll(".d-num").forEach((n) => {
    const card = n.closest(".ixc"); const to = +n.dataset.to;
    card.addEventListener("mouseenter", () => {
      const t0 = performance.now();
      const f = (t) => { const k = Math.min(1, (t - t0) / 700); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
  });

  // reveal on scroll
  const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { rootMargin: "-8% 0px" });
  document.querySelectorAll(".rv").forEach((el) => rv.observe(el));
})();
