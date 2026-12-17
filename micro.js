/* micro.js: small interactions shared across the site.
   - homepage cards tilt toward the cursor once the hover field has flooded in */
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

})();
