# CLAUDE.md — tunsurnames (site statique SmartLink Tunisia · روابط تونس, anciennement TunSurnames)

Site HTML/CSS/JS pur publié sur GitHub Pages : https://kamelgazzah.github.io/tunsurnames/ (branche `main`, racine).
Contexte complet du projet : dépôt privé de l'application SmartDNA (ydna) → `CLAUDE.md` et `docs/claude/`.

Repères :
- 3 langues, un dossier chacune : `ar/` (RTL), `fr/`, `en/` ; `index.html` à la racine choisit la langue du navigateur.
- Ne pas modifier les pages à la main : textes dans `tools/texts.mjs`, gabarits dans `tools/build.mjs`, puis `node tools/build.mjs`.
- Recherche « Noms par wilaya » = cadre vers SmartDNA `/p/noms` (`assets/site.js`) ; quota et journal réglés dans SmartDNA.
- Commentaires/réactions : `assets/social.js` + `assets/social.css` (repris du site dna) ; clés de page `ts-<page>`.
- `site-config.json` : adresse de l'API (`api`), SmartDNA local (`localApi`) et site frère Msaken DNA (`dnaSite`, lien du menu et du pied de page, 1.28.0).
- Répondre en français ; commits avec `-c user.name="Kamel El Gazzah" -c user.email="kamelgazzah@gmail.com"` ; push uniquement sur demande.
- Aucune donnée de population dans ce dépôt (public) : seulement des pages et la carte des wilayas (CC BY-IGO).
- Versions : `version.json` (numéro + date, affichés sous le nom du site dans l'en-tête) ; nouvelle version = `node tools/release.mjs <x.y.z>` puis compléter `CHANGELOG.md` ; le numéro sert aussi à forcer le rechargement des fichiers `assets/` (`?v=`).
- Changement de langue : `assets/site.js` garde le dernier résultat du cadre dans `sessionStorage` (clé `tunsurnames-noms`, 30 min, pourcentages seulement) et le rend au cadre de la nouvelle page (messages `smartdna-noms-state` / `-ready` / `-restore`) : pas de nouvelle recherche.
- Commits : ni ligne `Co-Authored-By` ni mention de Claude.
- 1.21.0 : page « Calendrier » `<langue>/calendrier.html` (convertisseur hégire ↔ grégorien, `assets/calendar.js`, textes clé `cal` en fin de `tools/texts.mjs`) ; Umm al-Qura par `Intl` limité à 1300–1600 H, calcul tabulaire sinon ; rien n’est envoyé.
- 1.29.0 : page « Bienvenue dans SmartLink Tunisia » `<langue>/famille.html` (compte sans arbre ou avec arbre généalogique, indexée depuis 1.30.0, lien « 👪 Espace famille » dans le menu et le pied de page ; `assets/family-form.js`, textes `FAMF` de `tools/texts.mjs`) → SmartDNA `/api/public/family-request` (V0.9.98), bouton « Je suis humain » (preuve de travail `/challenge`) ; `<body data-social="none">` coupe partage et commentaires.
- 2.0.0 : identité « SmartLink Tunisia · روابط تونس » (`tools/brand.mjs` : `NAME`, `AR_NAME`, `nameHtml` Smart rouge / Link bleu / Tunisia) ; « TunSurnames » (ألقاب تونس) = nom de la partie noms de famille (`brandSub`) ; adresse, dépôt, fichiers, classes `ts-*` et clés de stockage inchangés ; en-tête : menu sur 2 lignes sous 1720 px.
