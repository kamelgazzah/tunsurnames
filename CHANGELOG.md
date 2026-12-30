# Versions de Tunsurnames · ألقاب تونس

Numérotation : majeure.mineure.correctif. Le numéro et la date sont dans `version.json` ; ils s'affichent sous le nom du site, dans l'en-tête de chaque page.
Nouvelle version : `node tools/release.mjs <version>` (écrit `version.json` avec la date du jour et refait les pages), puis compléter ce fichier et faire le commit.

## 1.1.0 — 30/12/2026
- Détail par délégation : un clic sur une wilaya (carte ou tableau) montre la carte de ses délégations (SmartDNA V0.9.42).
- Recherche en lettres latines en plus de l'arabe (« Ben Ali », « Trabelsi ») ; chaque nom est affiché avec son écriture latine.
- Mobile : un seul nom dans l'en-tête (l'arabe sur les pages arabes), pour que les trois boutons de langue (ع, FR, EN) restent visibles.
- Version et date affichées sous le nom du site.
- Changement de langue : le résultat affiché (et la wilaya ouverte) reste à l'écran dans la nouvelle langue, sans nouvelle recherche ni décompte (gardé dans l'onglet 30 minutes) ; le même nom cherché de nouveau le même jour n'est plus décompté.

## 1.0.1 — 30/12/2026
- Logo et icône d'onglet : le drapeau tunisien.

## 1.0.0 — 30/12/2026
- Première version en arabe, français et anglais : recherche « Noms par wilaya » de SmartDNA dans un cadre, méthode, confidentialité, commentaires et réactions.
