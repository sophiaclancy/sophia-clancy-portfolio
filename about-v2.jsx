// about-v2.jsx - About page, rendered inside the sidebar shell from app-v13.
// Written in Sophia's own voice (casual, short, plain). Facts are only what she's told us.
(function () {
  const COMMUNITIES = [
    { logo: "assets/logo-bi.png", fill: true, org: "Berkeley Innovation", role: "Project Lead", note: "I lead a design team on client projects. It's where Notability and Partake came from." },
    { logo: "assets/logo-mdb.png", bg: "#DCEBFA", org: "Mobile Developers of Berkeley", role: "VP of Marketing", note: "Where I first learned to code. Now I run our socials and recruiting." },
    { logo: "assets/logo-jacobs.png", org: "Jacobs Institute", role: "Figma Course Instructor", note: "I teach students Figma." },
    { logo: "assets/logo-partiful.png", fill: true, org: "Partiful", role: "Growth Ambassador", note: "I help clubs on campus get people together." },
  ];

  // CLANCYSTUFF: photos in their original shape. r = width / height, cap = her caption (optional).
  const CLANCYSTUFF = [
    { src: "assets/about/clancystuff/zouk-group.webp", r: 1.333, cap: "zouk dancing" },
    { src: "assets/about/clancystuff/zouk-floor.webp", r: 1.333, cap: "zouk dancing" },
    { src: "assets/about/clancystuff/paint-grass.webp", r: 1.333, cap: "painting at the park" },
    { src: "assets/about/clancystuff/pickleball.webp", r: 0.8, cap: "pickleball" },
    { src: "assets/about/clancystuff/puppy-yoga.webp", r: 0.8, cap: "puppy yoga" },
    { src: "assets/about/clancystuff/dragon.webp", r: 0.8, cap: "pet bearded dragon" },
    { src: "assets/about/clancystuff/waterfall.webp", r: 0.8, cap: "solo trip to costa rica" },
    { src: "assets/about/clancystuff/bike.webp", r: 1.333, cap: "tandem biking" },
    { src: "assets/about/clancystuff/dinner.webp", r: 0.8, cap: "cooked glazed short ribs and risotto" },
    { src: "assets/about/clancystuff/matcha.webp", r: 0.8, cap: "love trying new matcha" }
  ];
  // photos that sit under each community row, keyed by org
  const CLUBS = {
    "Berkeley Innovation": [
      { src: "assets/about/clancystuff/bi.webp", r: 1.75, cap: "berkeley innovation" },
      { src: "assets/about/clancystuff/bi-asus.webp", r: 1.333, cap: "bi asus productive team" }
    ],
    "Mobile Developers of Berkeley": [
      { src: "assets/about/clancystuff/mdb.webp", r: 1.5, cap: "mdb" },
      { src: "assets/about/clancystuff/mdb-leadership.webp", r: 1.5, cap: "mdb leadership" }
    ]
  };
  const TILT = [-2.2, 1.4, -0.8, 2, -1.6, 0.9, -2.4, 1.7, -1.1, 2.3, -0.6, 1.2, -1.9, 0.7];

  // "hi, i'm sophia!" in the same strokes as her handwritten wordmark (m, comma, apostrophe and ! added in that style)
  const HI_SVG = "<svg class=\"abn-hi-svg\" viewBox=\"-12 -4 700 156\" aria-hidden=\"true\"><g transform=\"translate(0 -1.6) rotate(-1.3 25 80)\"><path style=\"--i:0\" d=\"M9 10 L9 100 M9 70 C14 55 40 53 40 71 L40 100\" stroke-width=\"12\"></path></g><g transform=\"translate(59 -1.4) rotate(-0.5 25 80)\"><path style=\"--i:1\" d=\"M12 56 L12 100 M12 31 L12 32\" stroke-width=\"12\"></path></g><g transform=\"translate(93 -0.4) rotate(-2.2 25 80)\"><path style=\"--i:2\" d=\"M11 95 C13 104 10 112 5 118\" stroke-width=\"12\"></path></g><g transform=\"translate(149 1.2) rotate(2.1 25 80)\"><path style=\"--i:3\" d=\"M12 56 L12 100 M12 31 L12 32\" stroke-width=\"12\"></path></g><g transform=\"translate(183 -1.1) rotate(1.3 25 80)\"><path style=\"--i:4\" d=\"M11 12 C12 20 11 28 8 36\" stroke-width=\"12\"></path></g><g transform=\"translate(207 -0.9) rotate(0.2 25 80)\"><path style=\"--i:5\" d=\"M9 55 L9 100 M9 70 C13 56 33 54 34 71 L34 100 M34 71 C38 56 60 54 60 71 L60 100\" stroke-width=\"12\"></path></g><g transform=\"translate(315 -1.6) rotate(-1.6 25 80)\"><path style=\"--i:6\" d=\"M40 60 C33 50 12 50 11 63 C10 76 40 72 41 87 C42 101 17 105 7 94\" stroke-width=\"12\"></path></g><g transform=\"translate(373 1.7) rotate(-1.4 25 80)\"><path style=\"--i:7\" d=\"M26 52 C40 52 46 64 46 77 C46 91 38 101 26 101 C13 101 6 91 6 77 C6 63 13 52 26 52 Z\" stroke-width=\"12\"></path></g><g transform=\"translate(435 1.2) rotate(1.6 25 80)\"><path style=\"--i:8\" d=\"M9 54 L9 138 M9 68 C14 54 42 50 44 72 C46 93 26 101 10 92\" stroke-width=\"12\"></path></g><g transform=\"translate(497 -1.2) rotate(1.5 25 80)\"><path style=\"--i:9\" d=\"M9 10 L9 100 M9 70 C14 55 40 53 40 71 L40 100\" stroke-width=\"12\"></path></g><g transform=\"translate(556 0.5) rotate(-1.0 25 80)\"><path style=\"--i:10\" d=\"M12 56 L12 100 M12 31 L12 32\" stroke-width=\"12\"></path></g><g transform=\"translate(590 1.4) rotate(1.2 25 80)\"><path style=\"--i:11\" d=\"M40 64 C34 51 8 53 6 77 C4 97 31 104 40 87 M40 56 L41 100\" stroke-width=\"12\"></path></g><g transform=\"translate(646 -1.7) rotate(1.9 25 80)\"><g class=\"hi-bang\"><path style=\"--i:12\" d=\"M12 10 C12 40 12 60 13 78 M13 99 L13 100\" stroke-width=\"12\"></path></g></g></svg>";

  // Top: just her and the lemon; the other lemon photo fades in on hover.
  function Lemon() {
    return (
      <div className="abn-lemon">
        <span className="abn-field" aria-hidden="true"></span>
        <img src="assets/about/clancystuff/lemon-1.webp" alt="Sophia holding a lemon slice" />
        <img className="is-hover" src="assets/about/clancystuff/lemon-2.webp" alt="" aria-hidden="true" />
      </div>
    );
  }

  // Bottom: a row of snapshots, each slightly tilted; scroll sideways for more.
  function tagAt(t, x, y) { t.classList.remove("is-flip"); const w = t.offsetWidth, flip = x + 18 + w > innerWidth - 12; t.classList.toggle("is-flip", flip); t.style.transform = "translate(" + (flip ? x + 18 + 14 - w : x + 18) + "px," + (y + 16) + "px)"; }
  function Snaps({ items = CLANCYSTUFF, label = "Photos from outside of work", tilt = 0 }) {
    // same hover as the clancystuff row: the photo you're on stays bright, the rest dim, caption rides by the cursor
    const [cap, setCap] = React.useState(null), tag = React.useRef(null);
    function move(e) {
      const t = tag.current; if (!t) return;
      tagAt(t, e.clientX, e.clientY);
    }
    return (
      <div className={"abn-snaps" + (cap ? " is-hovering" : "")} tabIndex={0} aria-label={label} onPointerMove={move} onPointerLeave={() => setCap(null)}>
        <div className="abn-snaps-row">
          {items.map((p, i) => (
            <figure key={p.src} className="abn-snap" style={{ "--t": TILT[(i + tilt) % TILT.length] + "deg", "--r": p.r }} onPointerEnter={() => setCap(p.cap || null)}>
              <img src={p.src} alt={p.cap || ""} decoding="async" draggable="false" />
              {p.cap ? <figcaption>{p.cap}</figcaption> : null}
            </figure>
          ))}
        </div>
        {ReactDOM.createPortal(<div className={"abn-tag" + (cap ? " is-on" : "")} ref={tag} aria-hidden="true"><i></i><span>{cap}</span></div>, document.body)}
      </div>
    );
  }


  // Photo wall: a mosaic of photos at their own shapes. Hover dims the rest and a caption tag follows the cursor.
  function Wall({ items }) {
    const wall = React.useRef(null), tag = React.useRef(null);
    const [cap, setCap] = React.useState(null);
    const pos = React.useRef([0, 0]), raf = React.useRef(0);
    function move(e) {
      pos.current = [e.clientX, e.clientY];
      if (raf.current) return;
      raf.current = requestAnimationFrame(() => {
        raf.current = 0;
        if (tag.current) tag.current.style.transform = "translate(" + (pos.current[0] + 18) + "px," + (pos.current[1] + 16) + "px)";
      });
    }
    // photos drift up into place as the wall scrolls in
    React.useEffect(() => {
      const els = wall.current.querySelectorAll(".abn-wall-it");
      if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
      els.forEach((el, i) => { el.style.setProperty("--d", (i % 3) * 70 + "ms"); io.observe(el); });
      return () => io.disconnect();
    }, []);
    return (
      <div className={"abn-wall" + (cap ? " is-hovering" : "")} ref={wall} onPointerMove={move} onPointerLeave={() => setCap(null)} aria-label="Photos from outside of work">
        {items.map((p) => (
          <figure key={p.src} className="abn-wall-it" style={{ "--r": p.r }} onPointerEnter={(e) => { move(e); setCap(p.cap); }}>
            <img src={p.src} alt={p.cap || ""} loading="lazy" decoding="async" draggable="false" />
            {p.cap ? <figcaption>{p.cap}</figcaption> : null}
          </figure>
        ))}
        <div className={"abn-tag" + (cap ? " is-on" : "")} ref={tag} aria-hidden="true"><i></i><span>{cap}</span></div>
      </div>
    );
  }

  // Glimpse: a row of polaroids with one big photo in the middle that stays put.
  // Over the big one, the cursor tag shows its caption. Off to the left or right, the cursor turns into an arrow,
  // and a click steps one photo that way. Arrow keys work too.
  function Glimpse({ items }) {
    const n = items.length, H = 210, GAP = 26, PAD = 9, BOT = 30, BIG = 1.4, LIFT = 34, PEEK = 1.07;
    const [idx, setIdx] = React.useState(1);
    const [mode, setMode] = React.useState(null); // "cap" | "prev" | "next" | null
    const [W, setW] = React.useState(0);
    const box = React.useRef(null), tag = React.useRef(null), zone = React.useRef([0, 0]);
    React.useEffect(() => {
      const ro = new ResizeObserver(() => setW(box.current.clientWidth)); ro.observe(box.current);
      return () => ro.disconnect();
    }, []);
    const go = (k) => setIdx(Math.max(0, Math.min(n - 1, k)));
    // two-finger sideways swipe on a trackpad (or shift + wheel) flicks through photos quickly
    React.useEffect(() => {
      const el = box.current; let acc = 0, last = 0, locked = 0;
      function wheel(e) {
        const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
        if (!dx) return;
        e.preventDefault();
        // one photo per swipe: step, then wait for the trackpad's momentum to settle before the next one
        const now = performance.now(), quiet = now - last > 220; last = now;
        if (quiet) acc = 0;
        if (locked && now < locked) return;
        acc += dx;
        if (Math.abs(acc) > 50) { const d = acc > 0 ? 1 : -1; acc = 0; locked = now + 650; setIdx((k) => Math.max(0, Math.min(n - 1, k + d))); }
      }
      el.addEventListener("wheel", wheel, { passive: false });
      return () => el.removeEventListener("wheel", wheel);
    }, []);
    const base = items.map((p) => H * p.r + PAD * 2);
    const peek = mode === "prev" ? idx - 1 : mode === "next" ? idx + 1 : -1; // the neighbor you're pointing at grows a little
    const sc = items.map((_, i) => (i === idx ? BIG : 1));
    const lefts = []; let x = 0; items.forEach((_, i) => { lefts.push(x); x += base[i] * sc[i] + GAP; });
    const pan = W / 2 - (lefts[idx] + base[idx] * sc[idx] / 2);
    const vs = items.map((_, i) => (i === peek ? PEEK : sc[i])), ty = items.map((_, i) => (i === idx ? -LIFT : i === peek ? -8 : 0));
    zone.current = [pan + lefts[idx], pan + lefts[idx] + base[idx] * sc[idx]]; // the big photo's left and right edge
    function pick(cx) {
      if (cx < zone.current[0]) return idx > 0 ? "prev" : null;
      if (cx > zone.current[1]) return idx < n - 1 ? "next" : null;
      return "cap";
    }
    function move(e) {
      const r = box.current.getBoundingClientRect(), m = pick(e.clientX - r.left);
      if (m !== mode) setMode(m);
      const t = tag.current; if (!t) return;
      const w = t.offsetWidth, arrow = m === "prev" || m === "next";
      tagAt(t, e.clientX, e.clientY);
    }
    function click(e) {
      const r = box.current.getBoundingClientRect(), m = pick(e.clientX - r.left);
      if (m === "prev") go(idx - 1); else if (m === "next") go(idx + 1);
    }
    // after a step, the photo under the cursor changed: refresh what the cursor shows
    React.useEffect(() => { if (mode === "prev" && idx === 0) setMode(null); if (mode === "next" && idx === n - 1) setMode(null); }, [idx]);
    const key = (e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); } };
    const cap = items[idx].cap;
    const md = (mode === "next" && idx >= n - 1) || (mode === "prev" && idx <= 0) ? null : mode; // never point past either end
    return (
      <div className="abn-glw">
        <div className={"abn-gl" + (md === "cap" ? " is-hovering" : "") + (md === "prev" || md === "next" ? " is-arrow" : "")} ref={box}
          onPointerMove={move} onPointerLeave={() => setMode(null)} onClick={click} onKeyDown={key} tabIndex={0}
          style={{ "--h": H + "px", "--pad": PAD + "px", "--bot": BOT + "px" }} role="group" aria-roledescription="carousel" aria-label={"clancystuff, photo " + (idx + 1) + " of " + n + (cap ? ", " + cap : "") + ". Use the arrow keys to move."}>
          <div className="abn-gl-row">
            {items.map((p, i) => (
              <figure key={p.src} className={"abn-gl-it" + (i === idx ? " is-on" : "")} style={{ "--r": p.r, transform: "translate(" + (pan + lefts[i] + base[i] * (sc[i] - 1) / 2 + (i === peek ? (i < idx ? -1 : 1) * base[i] * (PEEK - 1) * .1 : 0)).toFixed(1) + "px," + ty[i] + "px) scale(" + vs[i] + ")" }} aria-current={i === idx ? "true" : undefined}>
                <img src={p.src} alt={p.cap || ""} decoding="async" draggable="false" />
              </figure>
            ))}
          </div>
          {ReactDOM.createPortal(<div className={"abn-tag abn-gl-tag" + (md ? " is-on" : "") + (md === "prev" || md === "next" ? " is-arrow" : "")} ref={tag} aria-hidden="true">
            {md === "prev" || md === "next"
              ? (md === "prev"
                ? <span className="abn-gl-step"><svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5" /></svg>{(items[idx - 1] || {}).cap}</span>
                : <span className="abn-gl-step">{(items[idx + 1] || {}).cap}<svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5" /></svg></span>)
              : <React.Fragment><i></i><span>{cap}</span></React.Fragment>}
          </div>, document.body)}
        </div>
      </div>
    );
  }

  function AboutMain() {
    return (
      <div className="abn">
        <div className="abn-top">
          <div className="abn-body">
            <h1 className="abn-h1 abn-hi" title="Click to write it again" onClick={(e) => { const ps = e.currentTarget.querySelectorAll(".abn-hi-svg path"); ps.forEach((p) => (p.style.animation = "none")); void e.currentTarget.offsetWidth; ps.forEach((p) => (p.style.animation = "")); }}><span className="abn-hi-art" dangerouslySetInnerHTML={{ __html: HI_SVG }} /><span className="abn-hi-txt">Hi, I&rsquo;m Sophia!</span></h1>
            <p>I study <b>cognitive science and data science at Berkeley</b>. I started out in frontend and full stack dev, got hooked on design somewhere along the way, and now I do a bit of everything, from research to design to building the actual thing.</p>
            <p>What I care about most is how people think. The summer after freshman year I worked as a <b>behavior technician</b> and loved it, and I&rsquo;ve been obsessed with AI, world building and imagination for about as long as I can remember, which explains most of this website.</p>
          </div>
          <Lemon />
        </div>

        <section className="abn-sec">
          <h2 className="abn-h">Why bugs?</h2>
          <div className="abn-body">
            <p>Casper was a ghost mantis I got during quarantine, which was great timing for a pet whose whole personality is standing still. I&rsquo;ve collected mantises ever since.</p>
            <p>Ants are how I think about people. One ant on its own doesn&rsquo;t do much. A colony, though, builds, farms and finds food with nobody in charge, which I find fascinating, because all the smarts live in how they work together.</p>
            <p>So when I look at a problem, I start with the group, meaning what everyone is doing, what&rsquo;s nudging them to do it, and what happens when all those little choices add up. Most of what goes wrong in products and schools (and most of what goes right) comes from small habits stacking up.</p>
            <p>Change one small thing in the environment and the whole colony can move differently. That&rsquo;s my favorite kind of design problem.</p>
            <p><a href="Why-Bugs.html">I wrote a longer version of this here &rarr;</a></p>
          </div>
        </section>

        <section className="abn-sec">
          <h2 className="abn-h">Communities</h2>
          <ul className="abn-rows">
            {COMMUNITIES.map((c) => (
              <li key={c.org}>
                <span className="abn-logo" style={c.bg ? { background: c.bg } : null}><img src={c.logo} alt="" className={c.fill ? "is-fill" : undefined} /></span>
                <span className="abn-org">{c.org} <span className="abn-role">| {c.role}</span></span>
                <span className="abn-note">{c.note}</span>
                {CLUBS[c.org] ? <div className="abn-clubs"><Snaps items={CLUBS[c.org]} label={"Photos from " + c.org} tilt={c.org.length} /></div> : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="abn-sec">
          <h2 className="abn-h">Outside of work</h2>
          <div className="abn-body">
            <p>Solo travel, tandem biking, soccer, pickleball, Brazilian zouk, painting, and a lot of concerts. Next on the list are music production and fine dining cooking, ambitiously. Big fan of Anthony Bourdain and Frank Ocean.</p>
            <p>I also keep a photo collection called clancystuff, which at this point is kind of my brand. I love collecting photos and memories, so here&rsquo;s a little glimpse.</p>
          </div>
          <Glimpse items={CLANCYSTUFF} />
        </section>

        <section className="abn-sec">
          <h2 className="abn-h">Say hi</h2>
          <div className="abn-body"><p>Always down to chat. <a href="mailto:sophiaclancy@berkeley.edu">sophiaclancy@berkeley.edu</a></p></div>
        </section>
      </div>
    );
  }
  Object.assign(window, { AboutMain });
})();
