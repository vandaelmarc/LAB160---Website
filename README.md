# LAB160, de website

De site op [lab160.eu](https://lab160.eu): startpagina en privacy, in vier talen (NL, EN, FR, DE).

- `src/tekst.mjs` alle teksten per taal, `src/privacy.mjs` de privacytekst
- `tools/build.mjs` maakt de pagina's in `public/` en controleert of elke taal volledig is en elke verwijzing bestaat
- `public/style.css`, `public/site.js`, `public/img/`, `public/font/`, `public/audio/` opmaak, de stem van Claire en beelden
- `tools/landschap.mjs` tekent het landschap en de voorbeeldroute in `public/img/`

## Aanpassen

1. Wijzig de tekst in `src/`, of de opmaak in `public/`.
2. Draai `node tools/build.mjs`. De pagina's in `public/` nooit rechtstreeks wijzigen.
3. Push naar de tak `voorbeeld`: Cloudflare Pages maakt daar een voorbeeldversie van op https://voorbeeld.lab160-website.pages.dev.
4. Goedgekeurd? Zet `voorbeeld` over naar `main`. Dat is de live site.

Cloudflare Pages: geen bouwopdracht, uitvoermap `public`, productietak `main`.
