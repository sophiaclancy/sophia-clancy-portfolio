// play-v2.jsx: Play page, one masonry with filter tabs (All, Experiment, Designathon, Shipped).
// Filtering only hides tiles, it never unmounts them, so the painted fields and terrariums never reset.
(function () {
  // Three soft columns; every tile has its own blurred color field behind the work.
  const ITEMS = [
    { id: "antfarm", cat: "Experiment", title: "Ant farm", sub: "A little terrarium · click to look closer", href: "#ant-farm", art: "terrarium", terra: "ants", ratio: "1075 / 665", span: 4, field: "antfarm" },
    { id: "sand", cat: "Designathon", title: "Sand: helping people feel time", sub: "AR glasses, ring, and app · FigBuild 2026", href: "Sand.html", ratio: "4 / 5", span: 3, field: "sand", fg: { src: "assets/sand/home.webp", cls: "pl-phone" } },
    { id: "baro", cat: "Shipped", title: "Baro: behavior support for classrooms", sub: "Project Manager · 0-to-1 product with 6 engineers", href: "Baro.html", ratio: "1 / 1", span: 3, field: "baro", fg: { src: "assets/baro/t-home.webp", cls: "pl-win" } },
    { id: "brain", cat: "Experiment", title: "Pick at my brain", sub: "Still building this one, check back soon", soon: true, ratio: "1 / 1", span: 3, field: "brain", fg: { src: "assets/chip-brain.webp", cls: "pl-chip" } },
    { id: "circuit", cat: "Shipped", title: "Circuit: virtual speed dating", sub: "Front-end implementation · 1,000+ users · Live site ↗", href: "https://www.circuitspeeddating.com/", ext: true, ratio: "1 / 1", span: 3, field: "circuit", fg: { src: "assets/circuit/cover.webp", cls: "pl-site" } },
    { id: "casper", cat: "Experiment", title: "Casper's terrarium", sub: "Home of Casper the mantis", href: "#casper", art: "terrarium", terra: "casper", ratio: "1076 / 860", span: 2, field: "casper" },
  ];
  const CATS = ["All", "Experiment", "Designathon", "Shipped"];
  const EASE = "cubic-bezier(.5,0,0,1)";
  const vis = (it, c) => c === "All" || it.cat === c;
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  function Art({ it }) {
    return (
      <React.Fragment>
        <img className="da-field pl-bgimg" style={{ "--blob": "url(\"/assets/fields/mask.png?v=4\")" }} src={"assets/play/bg/" + it.id + ".webp?v=field5"} alt="" aria-hidden="true" loading="lazy" />
        {it.art === "terrarium"
          ? <div className="pl-terra pl-terra-in" data-terra={it.terra} aria-hidden="true"></div>
          : <img className={"pl-fg " + it.fg.cls} src={it.fg.src} alt="" loading="lazy" />}
      </React.Fragment>
    );
  }

  function tagAt(t, x, y) { t.classList.remove("is-flip"); const w = t.offsetWidth, flip = x + 18 + w > innerWidth - 12; t.classList.toggle("is-flip", flip); t.style.transform = "translate(" + (flip ? x + 18 + 14 - w : x + 18) + "px," + (y + 16) + "px)"; }
  function Item({ it, hidden, onTip }) {
    return React.createElement(it.soon ? "div" : "a", { className: "pl-item" + (it.soon ? " is-soon" : "") + (hidden ? " is-hidden" : ""), "data-id": it.id, href: it.soon ? undefined : it.href, target: it.ext ? "_blank" : undefined, rel: it.ext ? "noopener noreferrer" : undefined, "aria-hidden": hidden ? "true" : undefined, tabIndex: hidden ? -1 : undefined,
        "aria-label": it.title + ". " + it.sub, onPointerEnter: () => onTip(it), onPointerLeave: () => onTip(null) },
      <div className="pl-in">
        <div className="pl-art has-field" style={{ aspectRatio: it.ratio }}><Art it={it} />{it.soon ? <span className="pl-soon"><i></i>In progress</span> : null}</div>
      </div>
    );
  }

  function layout() {}

  function PlayMain() {
    const [cat, setCat] = React.useState("All");
    const [shown, setShown] = React.useState("All");
    const grid = React.useRef(null), first = React.useRef(null), busy = React.useRef(false);
    // subtitles live in a little tag that follows the cursor, like the photos on About
    const tag = React.useRef(null), [tip, setTip] = React.useState(null), raf = React.useRef(0), pos = React.useRef([0, 0]);
    function move(e) {
      pos.current = [e.clientX, e.clientY];
      if (raf.current) return;
      raf.current = requestAnimationFrame(() => {
        raf.current = 0; const t = tag.current; if (!t) return;
        tagAt(t, pos.current[0], pos.current[1]);
      });
    }

    React.useLayoutEffect(() => {
      const g = grid.current; layout(g);
      const ro = new ResizeObserver(() => layout(g));
      g.querySelectorAll(".pl-in").forEach((el) => ro.observe(el));
      return () => ro.disconnect();
    }, []);

    // Every tile gets the same motion: the current set sinks out in a quick wave, the new set rises in.
    function pick(c) {
      if (c === cat || busy.current) return;
      setCat(c);
      const g = grid.current;
      if (reduced()) { setShown(c); return; }
      busy.current = true;
      const out = [...g.querySelectorAll(".pl-item:not(.is-hidden)")];
      out.forEach((el, i) => el.animate(
        [{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: "translateY(10px) scale(.98)", filter: "blur(6px)" }],
        { duration: 240, delay: i * 35, easing: EASE, fill: "forwards" }));
      setTimeout(() => { first.current = true; setShown(c); }, 240 + out.length * 35);
    }

    React.useLayoutEffect(() => {
      if (!first.current) return; first.current = null;
      const g = grid.current;
      g.querySelectorAll(".pl-item").forEach((el) => el.getAnimations().forEach((an) => an.cancel()));
      const els = [...g.querySelectorAll(".pl-item:not(.is-hidden)")];
      if (window.SfConverge) window.SfConverge(els, 620); // fade in at different moments, land together
      setTimeout(() => { busy.current = false; }, 640);
    }, [shown]);

    return (
      <div className="pl">
        <div className="pl-filters pl-nav" role="tablist" aria-label="Filter projects">
          {CATS.map((c) => <button key={c} type="button" role="tab" aria-selected={c === cat} className={c === cat ? "is-on" : ""} onClick={() => pick(c)}>{c}</button>)}
        </div>
        <div className="pl-grid pl-flow" ref={grid} onPointerMove={move} data-ant-net="12">
          {ITEMS.map((it) => <Item key={it.id} it={it} hidden={!vis(it, shown)} onTip={setTip} />)}
        </div>
        <div className={"abn-tag pl-tag" + (tip ? " is-on" : "")} ref={tag} aria-hidden="true"><i></i><span>{tip ? <React.Fragment><b>{tip.title}</b>{tip.sub ? <em>{tip.sub}</em> : null}</React.Fragment> : null}</span></div>
      </div>
    );
  }
  Object.assign(window, { PlayMain });
})();
