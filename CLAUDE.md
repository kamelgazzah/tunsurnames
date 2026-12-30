# CLAUDE.md — tunsurnames (site statique Tunsurnames · ألقاب تونس)

Site HTML/CSS/JS pur publié sur GitHub Pages : https://kamelgazzah.github.io/tunsurnames/ (branche `main`, racine).
Contexte complet du projet : dépôt privé de l'application SmartDNA (ydna) → `CLAUDE.md` et `docs/claude/`.

Repères :
- 3 langues, un dossier chacune : `ar/` (RTL), `fr/`, `en/` ; `index.html` à la racine choisit la langue du navigateur.
- Ne pas modifier les pages à la main : textes dans `tools/texts.mjs`, gabarits dans `tools/build.mjs`, puis `node tools/build.mjs`.
- Recherche « Noms par wilaya » = cadre vers SmartDNA `/p/noms` (`assets/site.js`) ; quota et journal réglés dans SmartDNA.
- Commentaires/réactions : `assets/social.js` + `assets/social.css` (repris du site dna) ; clés de page `ts-<page>`.
- `site-config.json` : adresse de l'API (`api`) et SmartDNA local (`localApi`).
- Répondre en français ; commits avec `-c user.name="Kamel El Gazzah" -c user.email="kamelgazzah@gmail.com"` ; push uniquement sur demande.
- Aucune donnée de population dans ce dépôt (public) : seulement des pages et la carte des wilayas (CC BY-IGO).
