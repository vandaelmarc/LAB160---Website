// Tekent de klok achter Claire, zoals op het startscherm van Viking Workout (20 minuten, en rood voor Waanzin): node tools/klok.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "img");
const op = (m, q) => { const a = (m * Math.PI) / 30; return `${(310 + q * Math.sin(a)).toFixed(1)} ${(310 - q * Math.cos(a)).toFixed(1)}`; };
const klok = (m, k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 620" fill="none" stroke-linecap="round"><circle cx="310" cy="310" r="285" fill="#f4f9fa" stroke="#d3e2e6" stroke-width="10"/><path d="M310 310L${op(0, 263)}A263 263 0 ${m > 30 ? 1 : 0} 1 ${op(m, 263)}z" fill="${k}" fill-opacity=".32"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${op(i * 5, i % 3 ? 254 : 240)}L${op(i * 5, 266)}" stroke="${i * 5 <= m ? k : "#b9c9ce"}" stroke-width="${i % 3 ? 6 : 10}"/>`).join("")}<path d="M310 310L${op(m, 185)}" stroke="${k}" stroke-width="12"/></svg>
`;
fs.writeFileSync(path.join(IMG, "klok.svg"), klok(20, "#19b9d3"));
fs.writeFileSync(path.join(IMG, "klok-rood.svg"), klok(45, "#dc3224"));
