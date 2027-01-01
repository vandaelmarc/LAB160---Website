// Claire laten praten.
(function () {
  var hoor = document.getElementById("hoor"), tekst = hoor.textContent, stem = null;
  function klaar() { hoor.textContent = tekst; }
  hoor.addEventListener("click", function () {
    if (!stem) { stem = new Audio(hoor.dataset.src); stem.addEventListener("ended", klaar); stem.addEventListener("pause", klaar); }
    if (stem.paused) { stem.currentTime = 0; stem.play().then(function () { hoor.textContent = hoor.dataset.stop; }).catch(klaar); } else stem.pause();
  });
})();
