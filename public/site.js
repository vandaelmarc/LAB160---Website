// Tempo meten: tik bij elke stap op het getal. En Claire laten praten.
(function () {
  var knop = document.getElementById("tik"), getal = document.getElementById("getal"), uit = document.getElementById("uitkomst"), loper = document.getElementById("loper");
  var tikken = [], stil = 0, d = uit.dataset, zones = d.zones.split("|"), lijsten = [110, 130, 150, 160, 170, 180], grens = [120, 140, 155, 165, 175, 999];
  function tik() {
    var nu = performance.now();
    if (tikken.length && nu - tikken[tikken.length - 1] > 2000) tikken = [];
    if (tikken.length && nu - tikken[tikken.length - 1] < 150) return; // dubbele aanraking
    tikken.push(nu);
    if (tikken.length > 9) tikken.shift();
    knop.classList.remove("slag"); void knop.offsetWidth; knop.classList.add("slag");
    if (tikken.length < 5) { if (uit.dataset.nu !== "meer") { uit.dataset.nu = "meer"; uit.textContent = d.meer; } return; }
    var bpm = Math.round(60000 * (tikken.length - 1) / (nu - tikken[0]));
    getal.textContent = bpm;
    loper.style.setProperty("--slag", (60 / bpm).toFixed(3) + "s");
    clearTimeout(stil);
    stil = setTimeout(function () { toon(bpm); }, 700);
  }
  function toon(bpm) {
    var i = grens.findIndex(function (g) { return bpm <= g; }), n = lijsten[i], a = document.createElement("a");
    uit.dataset.nu = "klaar";
    uit.textContent = bpm + " " + d.eenheid + ". " + zones[i] + " ";
    a.href = d.bpm + n + "-bpm/"; a.textContent = d.link.replace("{n}", n);
    uit.appendChild(a);
    loper.classList.remove("loopt"); void loper.offsetWidth; loper.classList.add("loopt");
  }
  knop.addEventListener("pointerdown", function (e) { if (e.button === 0) tik(); });
  knop.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); tik(); } });
  knop.addEventListener("click", function (e) { if (!e.detail && !e.pointerType) tik(); }); // schermlezers

  var hoor = document.getElementById("hoor"), tekst = hoor.textContent, stem = null;
  function klaar() { hoor.textContent = tekst; }
  hoor.addEventListener("click", function () {
    if (!stem) { stem = new Audio(hoor.dataset.src); stem.addEventListener("ended", klaar); stem.addEventListener("pause", klaar); }
    if (stem.paused) { stem.currentTime = 0; stem.play().then(function () { hoor.textContent = hoor.dataset.stop; }).catch(klaar); } else stem.pause();
  });
})();
