// Tekent het openingsbeeld public/img/landschap.svg: node tools/landschap.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const UIT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "img", "landschap.svg");
let zaad = 7; const r = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
const L = (k, b, ...p) => `<polyline points="${p.join(" ")}" stroke="${k}" stroke-width="${b}"/>`;
// bomen: spar en loofboom, licht van links
const spar = (x, y, s) => `<use href="#spar" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"/>`;
const loof = (x, y, s) => `<use href="#loof" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"/>`;
const rij = (n, x0, x1, y, s, f) => Array.from({ length: n }, (_, i) => { const x = x0 + ((x1 - x0) * (i + r() * .6)) / n; return f(x, y(x), s * (.75 + r() * .5)); }).join("");
const inkt = "#0a1d21";
const wandelaar = `<g transform="translate(560 742) scale(1.12)">${L("#7a4a2f", 12, "0,-154", "-20,-128", "-12,-102")}${L("#21404a", 17, "-2,-96", "-12,-50", "-34,-10")}${L("#21404a", 17, "-2,-96", "16,-50", "12,-8")}${L(inkt, 11, "-36,-6", "-20,-3")}${L(inkt, 11, "10,-3", "28,-3")}${L("#ffb627", 32, "0,-152", "-2,-104")}${L("#fff", 5, "37,-110", "48,0")}${L("#7a4a2f", 12, "3,-154", "22,-128", "37,-110")}<circle cx="5" cy="-188" r="16" fill="#7a4a2f"/><path d="M-12-190a17 17 0 0 1 32-7q-14 2-20 0-4 8-12 7z" fill="#e6f1f4"/></g>`;
const roller = `<g transform="translate(850 752) scale(1.22)"><circle cx="0" cy="-38" r="36" stroke="${inkt}" stroke-width="6"/><path d="M0-74V-2M-36-38H36M-25-63 25-13M25-63-25-13" stroke="${inkt}" stroke-width="1.6"/>${L(inkt, 6, "-31,-112", "-24,-70", "32,-68", "50,-20", "66,-16")}<circle cx="50" cy="-9" r="9" stroke="${inkt}" stroke-width="5"/>${L("#21404a", 18, "-8,-82", "34,-80", "50,-32")}${L("#fff", 11, "50,-25", "66,-23")}${L("#e8353f", 32, "4,-130", "-7,-90")}${L("#e3a982", 12, "4,-134", "-20,-106", "8,-80")}<circle cx="16" cy="-164" r="16" fill="#e3a982"/><path d="M-1-162q-3-22 18-20 14 1 15 13-14 0-19-4-1 11-14 11zM-1-168q-18 2-24 16 16 2 26-8z" fill="#4a2a1b"/><circle cx="0" cy="-38" r="5" fill="${inkt}"/></g>`;
const loper = `<g transform="translate(1135 738) scale(1.16)">${L("#c98f6b", 12, "5,-154", "-24,-138", "-32,-112")}${L("#21404a", 17, "-4,-98", "-20,-58")}${L("#c98f6b", 13, "-20,-56", "-58,-46")}${L("#fff", 11, "-62,-50", "-62,-36")}${L("#21404a", 17, "-2,-98", "32,-72")}${L("#e6f1f4", 11, "32,-70", "28,-46")}<path d="M28-44C48-32 42-8 18-3L40 0" stroke="${inkt}" stroke-width="6"/>${L("#fff", 31, "9,-152", "-2,-106")}${L("#c98f6b", 12, "9,-154", "34,-132", "50,-154")}<circle cx="21" cy="-188" r="16" fill="#c98f6b"/><path d="M4-188q0-18 18-18 13 0 16 11-16 1-22-1-2 11-12 8z" fill="${inkt}"/></g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 840" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs>
<linearGradient id="lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1bb8d4"/><stop offset="1" stop-color="#b9ecec"/></linearGradient>
<linearGradient id="wei" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fce5f"/><stop offset="1" stop-color="#57a94f"/></linearGradient>
<g id="spar"><path d="M-5 0h10v-16H-5z" fill="#5a3b25"/><path d="M0-130 34-70H20L44-36H28L50-10H-50L-28-36H-44L-20-70H-34z" fill="#0f6b50"/><path d="M0-130 34-70H20L44-36H28L50-10H6q10-60-6-120z" fill="#0a5040"/></g>
<g id="loof"><path d="M-6 0h12v-50H-6z" fill="#5a3b25"/><path d="M0-150c26 0 40 18 38 36 18 8 22 34 6 48-8 24-34 28-46 20-16 8-40 0-44-20-16-12-12-38 4-48 0-20 18-36 42-36z" fill="#2f9457"/><path d="M0-150c26 0 40 18 38 36 18 8 22 34 6 48-8 24-34 28-46 20 30-20 34-70 2-104z" fill="#1f7a4b"/></g>
</defs>
<path d="M0 0h1600v840H0z" fill="url(#lucht)"/>
<circle cx="1290" cy="318" r="66" fill="#ffd45e"/>
<path d="M0 470C180 380 300 420 470 350S800 420 960 360s330-80 640 50v430H0z" fill="#7fd0c4"/>
<path d="M0 540c200-90 380-60 560-90s360 60 560 10 320-40 480 10v370H0z" fill="#3fa387"/>
${rij(26, 20, 1600, (x) => 556 + 14 * Math.sin(x / 170), .62, spar)}
<path d="M0 590c260-60 520-30 800-20s520-50 800-10v280H0z" fill="#1f8560"/>
${rij(9, 10, 470, (x) => 640 - x / 30, 1.15, spar)}${rij(7, 1230, 1610, (x) => 600 + (x - 1230) / 14, 1.2, loof)}${rij(5, 640, 1130, () => 612, .6, loof)}
<path d="M0 650c300-50 620-30 900-34s460-20 700 4v220H0z" fill="url(#wei)"/>
<path d="M0 772c300-70 700-62 980-62s420-8 620-30v84c-220 30-420 26-640 30S300 800 0 840z" fill="#f6e3b4"/>
<path d="M0 840c300-40 740-42 960-46s420 0 640-30v76z" fill="#3c8f45"/>
<g fill="#2b6a3a" opacity=".28"><ellipse cx="575" cy="744" rx="62" ry="7"/><ellipse cx="862" cy="754" rx="86" ry="8"/><ellipse cx="1140" cy="740" rx="66" ry="7"/></g>
${wandelaar}${roller}${loper}
${loof(60, 838, 1.9)}${spar(1560, 842, 2)}${spar(1468, 846, 1.35)}
</svg>
`;
fs.writeFileSync(UIT, svg);
console.log("landschap getekend");

// Voorbeeldroute voor het blok "routes": pad met vier punten, gelijk verdeeld over de breedte
const punt = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="${inkt}" stroke-width="7"/>`;
const route = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 300" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><g id="loof"><path d="M-6 0h12v-50H-6z" fill="#5a3b25"/><path d="M0-150c26 0 40 18 38 36 18 8 22 34 6 48-8 24-34 28-46 20-16 8-40 0-44-20-16-12-12-38 4-48 0-20 18-36 42-36z" fill="#2f9457"/><path d="M0-150c26 0 40 18 38 36 18 8 22 34 6 48-8 24-34 28-46 20 30-20 34-70 2-104z" fill="#1f7a4b"/></g></defs>
${[[90, 236, .8], [215, 240, 1.15], [505, 226, 1], [770, 146, .9], [840, 148, .65], [1090, 148, .92]].map(([x, y, s]) => loof(x, y, s)).join("")}
<path d="M0 232C140 232 220 236 330 234S520 226 620 190 760 142 920 142s200 6 280 4v154H0z" fill="#57a94f"/>
<path d="M0 232C140 232 220 236 330 234S520 226 620 190 760 142 920 142s200 6 280 4" stroke="#f6e3b4" stroke-width="20"/>
<path d="M950 126h84M950 108h84M962 126v16M1022 126v16" stroke="#5a3b25" stroke-width="8"/>
${punt(24, 232)}${punt(324, 234)}${punt(620, 190)}${punt(920, 142)}
</svg>
`;
fs.writeFileSync(path.join(path.dirname(UIT), "route.svg"), route);

// De klok achter Claire, zoals op het startscherm van Viking Workout (20 minuten, en rood voor Waanzin, grijs voor wat nog komt)
const op = (m, q) => { const a = (m * Math.PI) / 30; return `${(310 + q * Math.sin(a)).toFixed(1)} ${(310 - q * Math.cos(a)).toFixed(1)}`; };
const klok = (m, k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 620" fill="none" stroke-linecap="round"><circle cx="310" cy="310" r="285" fill="#f4f9fa" stroke="#d3e2e6" stroke-width="10"/><path d="M310 310L${op(0, 263)}A263 263 0 ${m > 30 ? 1 : 0} 1 ${op(m, 263)}z" fill="${k}" fill-opacity=".32"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${op(i * 5, i % 3 ? 254 : 240)}L${op(i * 5, 266)}" stroke="${i * 5 <= m ? k : "#b9c9ce"}" stroke-width="${i % 3 ? 6 : 10}"/>`).join("")}<path d="M310 310L${op(m, 185)}" stroke="${k}" stroke-width="12"/></svg>
`;
fs.writeFileSync(path.join(path.dirname(UIT), "klok.svg"), klok(20, "#19b9d3"));
fs.writeFileSync(path.join(path.dirname(UIT), "klok-rood.svg"), klok(45, "#dc3224"));
fs.writeFileSync(path.join(path.dirname(UIT), "klok-straks.svg"), klok(20, "#8fa5ac"));
