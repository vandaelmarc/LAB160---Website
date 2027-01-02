// Bouwt de site in public/: node tools/build.mjs
// Met VOORBEELD=map maakt hij een kopie met volledige bestandsnamen in de links, voor een voorbeeld zonder webserver-regels.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TEKST, TALEN } from "../src/tekst.mjs";
import { PRIVACY } from "../src/privacy.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const VB = process.env.VOORBEELD, OUT = VB ? path.resolve(VB) : path.join(ROOT, "public");
if (VB) fs.cpSync(path.join(ROOT, "public"), OUT, { recursive: true });
const SITE = "https://lab160.eu", MAIL = "info@lab160.eu", WO = "https://lab160-workout.pages.dev/", BPM = "https://bpm-playlist-maker.pages.dev/";
// Altijd de nieuwste versie: de bestandsnaam blijft bij elke release gelijk.
const APK = { wo: "https://github.com/vandaelmarc/LAB160---Viking-workout/releases/latest/download/LAB160-Workout.apk", bpm: "https://github.com/vandaelmarc/LAB160---BPM-playlist-generator/releases/latest/download/LAB160-BPM.apk" };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const ALLE = ["intro", "grap", "uitleg", "moed", "zit", "brul", "stil"];
// de voorstelling verschijnt zodra haar vier stemclips er zijn
const INTRO = TALEN.every((l) => fs.existsSync(path.join(ROOT, `public/audio/claire-intro-${l}.mp3`))), SCENE = ALLE.slice(INTRO ? 0 : 1);
const ix = VB ? "index.html" : "";
for (const l of TALEN) for (const k of Object.keys(TEKST.nl)) if (!TEKST[l][k] || TEKST[l][k].length === undefined || (Array.isArray(TEKST.nl[k]) && TEKST[l][k].length !== TEKST.nl[k].length)) throw new Error(`tekst ontbreekt: ${l}.${k}`);
const map = (l) => (l === "nl" ? "" : l + "/");
const write = (p, s) => { const f = path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, p.startsWith("fr/") ? s.replace(/ ([:;?!])/g, "\u00a0$1") : s); }; // Frans: vaste spatie voor : ; ? !

function head(l, up, title, desc, pad, extra = "") {
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0a1d21">
<link rel="canonical" href="${SITE}/${map(l)}${pad}">
${TALEN.map((x) => `<link rel="alternate" hreflang="${x}" href="${SITE}/${map(x)}${pad}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE}/${pad}">
<meta property="og:type" content="website"><meta property="og:site_name" content="LAB160">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}/${map(l)}${pad}"><meta property="og:image" content="${SITE}/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<link rel="preload" href="${up}font/inter-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}style.css">${extra}
</head>`;
}
function top(l, up, pad) {
  const x = TEKST[l];
  return `<a class="skip" href="#inhoud">${x.skip}</a>
<header class="top"><a class="merk" href="${up}${map(l)}${ix}">LAB160</a>
<nav aria-label="${x.lang}">${TALEN.map((t) => `<a href="${up}${map(t)}${pad}${ix}" lang="${t}" hreflang="${t}"${t === l ? ' aria-current="page"' : ""}>${t.toUpperCase()}</a>`).join("")}</nav></header>`;
}
function foot(l, up) {
  const x = TEKST[l];
  return `<footer class="voet"><div class="vrij"><a class="merk" href="${up}${map(l)}${ix}">LAB160</a><span>Keep moving on</span>
<nav aria-label="LAB160"><a href="${WO}">Viking Workout</a><a href="${BPM}${map(l)}">BPM Playlist Generator</a><a href="${up}${map(l)}privacy/${ix}">${x.privacy}</a><a href="mailto:${MAIL}">${x.contact}</a></nav></div>
<p>© 2026 LAB160. ${x.note}.</p></footer>`;
}
for (const l of TALEN) {
  const x = TEKST[l], up = l === "nl" ? "" : "../";
  write(map(l) + "index.html", `${head(l, up, x.title, x.desc, "", `\n<script src="${up}site.js" defer></script>`)}
<body>
${top(l, up, "")}
<main id="inhoud">
<div class="kop"><h1>${x.h1}</h1><p class="intro">${x.intro}</p>
<div class="tegels"><a href="${WO}"><img src="${up}img/workout.png" alt="" width="60" height="60"><span><b>Viking Workout</b>${x.teWo}</span></a><a href="${BPM}${map(l)}"><img src="${up}img/bpm.svg" alt="" width="60" height="60"><span><b>BPM Playlist Generator</b>${x.teBp}</span></a></div></div>
<section class="kaart app wo" id="workout"><div class="tekst"><h2>${x.woH}</h2><p>${x.woP}</p><p>${x.woZ}</p><div class="knoppen"><a class="knop" href="${WO}">${x.woB}</a><a class="knop licht" href="${APK.wo}">${x.apk}</a></div><p class="klein">${x.woS} ${x.apkS}</p></div>
<img class="scherm" src="${up}img/app-workout-${l}.webp" alt="${esc(x.woAlt)}" width="1500" height="900"></section>
<section class="kaart claire" id="claire"><div class="tekst"><h2>${x.clH}</h2><p>${x.clP}</p>
<div class="keuze" id="doe" role="group" aria-labelledby="wat"><p id="wat">${x.clK}</p>${SCENE.map((c, i) => [c, i, x.cl[ALLE.indexOf(c)]]).map(([c, i, t]) => `<button type="button" aria-pressed="${!i}" data-beeld="${up}img/claire-${c}.webp" data-alt="${esc(t[2])}" data-zin="${esc(t[1])}"${c === "stil" ? "" : ` data-stem="${up}audio/claire-${c}-${l}.mp3"`}${c === "brul" ? ' data-klok="rood"' : ""}>${t[0]}</button>`).join("")}</div>
<blockquote id="zin"${INTRO ? ' class="lang"' : ""}>${x.cl[ALLE.indexOf(SCENE[0])][1]}</blockquote><button class="knop" id="hoor" type="button" data-stop="${esc(x.clStop)}">${x.clB}</button></div>
<div class="klok" id="klok"><img src="${up}img/claire-${SCENE[0]}.webp" alt="${esc(x.cl[ALLE.indexOf(SCENE[0])][2])}" width="480" height="832" loading="lazy"></div>
<dl>${x.clF.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></section>
<section class="kaart app bp" id="bpm"><div class="tekst"><h2>${x.bpH}</h2><p>${x.bpP}</p><div class="knoppen"><a class="knop" href="${BPM}${map(l)}">${x.bpB}</a><a class="knop licht" href="${APK.bpm}">${x.apk}</a></div><p class="klein">${x.bpS} ${x.apkS}</p></div>
<div class="vak"><img class="scherm" src="${up}img/app-bpm-${l}.webp" alt="${esc(x.bpAlt)}" width="1080" height="1100" loading="lazy"></div></section>
<section class="kaart bosland"><picture><source media="(max-width:820px)" srcset="${up}img/bosland-gsm.webp" width="800" height="640"><img class="land" src="${up}img/bosland.webp" alt="${esc(x.heroAlt)}" width="1600" height="900" loading="lazy"></picture><div class="tekst"><h2>${x.blH}</h2><p>${x.blP}</p><p>${x.blP2}</p><p class="klein">${x.foto} <a href="https://commons.wikimedia.org/wiki/File:Fietsen_door_de_bomen_4-08-2021_17-40-26.jpg">Paul Hermans</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p></div></section>
</main>
${foot(l, up)}
</body>
</html>
`);
  const p = PRIVACY[l], u2 = up + "../";
  write(map(l) + "privacy/index.html", `${head(l, u2, `${p.t} | LAB160`, p.lead, "privacy/")}
<body class="blad">
${top(l, u2, "privacy/")}
<main id="inhoud"><article class="kaart"><h1>${p.t}</h1><p class="lead">${p.lead}</p>
${p.s.map(([h, ...t]) => `<h2>${h}</h2>${t.map((q) => `<p>${q}</p>`).join("")}`).join("\n")}
<p class="klein">${p.upd}</p></article></main>
${foot(l, u2)}
</body>
</html>
`);
}
// 404: meertalig, met absolute adressen omdat de pagina op elk adres kan verschijnen
write("404.html", head("nl", "/", "LAB160", TEKST.nl.nfH, "").replace(/<link rel="(canonical|alternate)"[^>]*>\n/g, "").replace("</title>", '</title>\n<meta name="robots" content="noindex">') + `
<body class="blad"><header class="top"><a class="merk" href="/">LAB160</a></header><main id="inhoud"><div class="kaart">${TALEN.map((l) => `<p class="lead" lang="${l}">${TEKST[l].nfH} <a href="/${map(l)}">${TEKST[l].nfB}</a></p>`).join("")}</div></main></body></html>
`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", "privacy/"].flatMap((p) => TALEN.map((l) => `<url><loc>${SITE}/${map(l)}${p}</loc></url>`)).join("\n")}\n</urlset>\n`);
write("_headers", `/*
  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), camera=(), microphone=(), payment=()

/font/*
  Cache-Control: public, max-age=31536000, immutable
`);
// controle: elke lokale verwijzing moet bestaan
let mis = 0;
for (const f of fs.readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith(".html"))) {
  const s = fs.readFileSync(path.join(OUT, f), "utf8");
  for (const [, u] of s.matchAll(/(?:href|src|data-beeld|data-stem)="([^"#]+)"/g)) {
    if (/^(https?:|mailto:)/.test(u)) continue;
    let t = u.startsWith("/") ? path.join(OUT, u) : path.join(OUT, path.dirname(f), u);
    if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, "index.html");
    if (!fs.existsSync(t)) { console.error(`ontbreekt: ${u} in ${f}`); mis++; }
  }
}
if (mis) process.exit(1);
console.log("site gebouwd in " + OUT);
