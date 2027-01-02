# SmartLink Tunisia · روابط تونس

Anciennement TunSurnames · ألقاب تونس (qui reste le nom de la partie « noms de famille »).

Site public : https://kamelgazzah.github.io/tunsurnames/ — où vivent les noms de famille de Tunisie (arabe, français, anglais).

- La recherche est un cadre de SmartDNA (`<api>/p/noms?lang=ar|fr|en`, adresse dans `site-config.json`) : les données et le calcul restent sur le serveur ; nombre de recherches par adresse IP et par jour réglé dans SmartDNA (page « Noms par wilaya » → Widget public).
- Commentaires, réactions et partage : `assets/social.js` (copie de celle du site dna), pages « ts-index », « ts-privacy » dans SmartDNA → Administration → Site public → Commentaires et réactions.
- Pages générées : `node tools/build.mjs` (textes dans `tools/texts.mjs`) ; images de partage : `node tools/share.mjs <puppeteer-core.js>`.
- En local (localhost / 127.0.0.1), le site utilise le SmartDNA local (`localApi` de `site-config.json`).

© 2026 Kamel El Gazzah — tous droits réservés (voir `LICENSE`).
