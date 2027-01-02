# LAB160, de website

De site op [lab160.eu](https://lab160.eu): startpagina met de apps en Claire, en privacy, in vier talen (NL, EN, FR, DE).

- `src/tekst.mjs` alle teksten per taal, `src/privacy.mjs` de privacytekst
- `tools/build.mjs` maakt de pagina's in `public/` en controleert of elke taal volledig is en elke verwijzing bestaat
- `public/style.css`, `public/site.js`, `public/img/`, `public/font/`, `public/audio/` opmaak, de stem van Claire en beelden
- `tools/klok.mjs` tekent de klok achter Claire in `public/img/`
- `public/audio/claire-*.mp3` en `public/img/claire-*.webp`: stemclips en houdingen uit Viking Workout (jokes_1, tip_squat, cheer_22, sg_shout_5, zit_1)
- De downloadknoppen wijzen naar `releases/latest/download/` van de twee app-repo's: hernoem de APK daar niet
- `public/img/bosland.webp` (en `bosland-gsm.webp`): "Fietsen door de bomen 4-08-2021 17-40-26", foto van Paul Hermans op Wikimedia Commons, bijgesneden en verkleind, licentie CC BY-SA 4.0 (naam en licentie onder de foto laten staan)
- `public/img/natuur.webp` (en `natuur-gsm.webp`): de foto van de BPM-generator, al donker getint

Het ontwerp volgt de apps: witte kaarten op een donkere natuurfoto.

## Aanpassen

1. Wijzig de tekst in `src/`, of de opmaak in `public/`.
2. Draai `node tools/build.mjs`. De pagina's in `public/` nooit rechtstreeks wijzigen.
3. Push naar de tak `voorbeeld`: Cloudflare Pages maakt daar een voorbeeldversie van op https://voorbeeld.lab160-website.pages.dev.
4. Goedgekeurd? Zet `voorbeeld` over naar `main`. Dat is de live site.

Cloudflare Pages: geen bouwopdracht, uitvoermap `public`, productietak `main`.
