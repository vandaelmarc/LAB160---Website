// Claire: kies wat ze doet, dan volgen haar houding, haar zin en haar stem.
(function () {
  var hoor = document.getElementById("hoor"), zin = document.getElementById("zin"), klok = document.getElementById("klok"), beeld = klok.querySelector("img");
  var knoppen = [].slice.call(document.querySelectorAll("#doe button")), nu = knoppen[0], tekst = hoor.textContent, stem = new Audio();
  function klaar() { hoor.textContent = tekst; }
  function speel() {
    if (!nu.dataset.stem) return;
    stem.src = nu.dataset.stem;
    stem.play().then(function () { hoor.textContent = hoor.dataset.stop; }).catch(klaar);
  }
  stem.addEventListener("ended", klaar); stem.addEventListener("pause", klaar);
  hoor.addEventListener("click", function () { if (stem.paused) speel(); else stem.pause(); });
  knoppen.forEach(function (k) {
    k.addEventListener("click", function () {
      var stil = !k.dataset.stem;
      nu = k; stem.pause();
      knoppen.forEach(function (a) { a.setAttribute("aria-pressed", a === k); });
      beeld.src = k.dataset.beeld; beeld.alt = k.dataset.alt;
      zin.textContent = k.dataset.zin; zin.className = (stil ? "stil" : "") + (k.dataset.zin.length > 120 ? "lang" : "");
      klok.className = "klok " + (k.dataset.klok || ""); hoor.disabled = stil;
      speel();
    });
  });
})();
