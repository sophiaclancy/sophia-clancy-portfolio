// food.js: Writing page easter egg. Click "Food" in "Food for thought" and snacks tumble down the page,
// land on the footer grass, and the ants come haul them away (footer.js SfFarm).
(function () {
  var SNACKS = ["🍕", "🍗", "🍩", "🍓", "🥐", "🧀", "🍪", "🍉"];
  var live = 0, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function drop(btn) {
    var r = btn.getBoundingClientRect(), n = 6 + Math.floor(Math.random() * 3);
    for (var i = 0; i < n && live < 40; i++) (function (i) { setTimeout(function () { one(r, i); }, i * 70); })(i);
  }
  function one(r, i) {
    var ch = SNACKS[Math.floor(Math.random() * SNACKS.length)], el = document.createElement("span");
    el.className = "food-bit"; el.textContent = ch; el.setAttribute("aria-hidden", "true"); document.body.appendChild(el); live++;
    var x = r.left + scrollX + r.width * (.2 + Math.random() * .6), y = r.top + scrollY + r.height * .3;
    var vx = (Math.random() - .5) * 260, vy = -260 - Math.random() * 220, rot = 0, vr = (Math.random() - .5) * 720, bounced = false;
    var ground = function () { return (window.SfFarm && SfFarm.ready()) ? SfFarm.groundY() - 6 : document.documentElement.scrollHeight - 24; };
    function done() {
      el.remove(); live--;
      if (window.SfFarm && SfFarm.ready()) SfFarm.land(x, ch);
    }
    if (reduce) { x = x; done(); return; }
    var last = performance.now();
    (function tick(now) {
      var dt = Math.min(.04, (now - last) / 1000); last = now;
      vy += 2200 * dt; x += vx * dt; y += vy * dt; rot += vr * dt;
      var g = ground();
      if (y >= g) {
        y = g;
        if (!bounced && vy > 300) { bounced = true; vy = -vy * .28; vx *= .5; vr *= .4; }
        else { el.style.transform = "translate(" + x + "px," + y + "px) rotate(0deg)"; setTimeout(done, 120); return; }
      }
      el.style.transform = "translate(" + x + "px," + y + "px) rotate(" + rot + "deg)";
      requestAnimationFrame(tick);
    })(last);
  }
  (function go(t) {
    var btn = document.querySelector(".wr-food");
    if (!btn) { if ((t || 0) < 60) setTimeout(function () { go((t || 0) + 1); }, 150); return; }
    btn.addEventListener("click", function () { btn.classList.remove("is-pop"); void btn.offsetWidth; btn.classList.add("is-pop"); drop(btn); });
  })();
})();
