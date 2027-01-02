# Versions de TunSurnames · ألقاب تونس

Numérotation : majeure.mineure.correctif. Le numéro et la date sont dans `version.json` ; ils s'affichent sous le nom du site, dans l'en-tête de chaque page.
Nouvelle version : `node tools/release.mjs <version>` (écrit `version.json` avec la date du jour et refait les pages), puis compléter ce fichier et faire le commit.

## 2.3.1 — 02/01/2027
- En-tête centré : sur grand écran, le menu au milieu entre le nom et le compte ; sous 1720 px (tablettes et téléphones), les deux lignes centrées (nom, compte et langues, puis le menu) ; le menu est centré par deux espaceurs (`.nav::before`, `::after`), donc juste aussi en arabe, et défile toujours depuis son premier lien quand il est plus large que l’écran.

## 2.3.0 — 02/01/2027
- Confidentialité (section « Demande d’espace famille ») : invitations à remplir le formulaire envoyées par l’administrateur (SmartDNA V0.9.101) : adresse, prénom, langue et date notés 12 mois, seulement pour ne pas inviter deux fois ; effacement sur simple réponse.

## 2.2.1 — 02/01/2027
- Page famille : « ⏱ lecture 2 min » sous le titre, en petit et discret.

## 2.2.0 — 02/01/2027
- Page famille : **partage du formulaire** sous « Créer mon compte » (Facebook, WhatsApp, X, LinkedIn, Telegram, copier le lien, menu de partage du téléphone ; simples liens, aucun script des réseaux) ; image de partage propre à la page aux couleurs de SmartLink Tunisia (`assets/share_famille_<langue>.png`, faite par `tools/share.mjs`).
- **« 👑 Je souhaite être l’administrateur du groupe de ma famille »** en haut du formulaire, à côté du choix « avec ou sans arbre », en gras dans un encadré : le rôle en une ligne et ses avantages (arbre préparé gratuitement, espace privé, accompagnement, transmission).
- Nouvelle section **« Qu’est-ce que l’administrateur de famille ? »** (`#admin-famille`) : ce qu’il fait (compléter l’arbre, inviter ses proches et leur donner un rôle, décider de ce qui est partagé, valider les propositions, passer la main) ; une famille = un administrateur, désigné après vérification.

## 2.1.0 — 02/01/2027
- Page famille (`<langue>/famille.html`) : « (lecture 2 min) » devant le titre et bouton **« ✍️ Créer mon compte »** en haut, qui descend au formulaire de la même page (`#famf`).

## 2.0.0 — 02/01/2027
- **Nouvelle identité : « SmartLink Tunisia · روابط تونس »** (anciennement TunSurnames · ألقاب تونس). **TunSurnames** (ألقاب تونس en arabe) reste le nom de la partie « noms de famille », affiché sous le logo. L’adresse du site ne change pas.
- Logo : « **Smart** » rouge drapeau, « **Link** » bleu Sidi Bou Saïd, « Tunisia » plus petit, même drapeau (`tools/brand.mjs` : `NAME`, `AR_NAME`, `nameHtml`, classe `.ts-tn`) ; images de partage refaites (`node tools/share.mjs`).
- Titres des pages, `og:site_name`, page de choix de langue, 404, titre des fiches, mention « Source » des cartes exportées, PDF du calendrier (`/Producer`) et ligne du site au pied du calendrier offert : SmartLink Tunisia.
- Confidentialité : « SmartLink Tunisia (anciennement TunSurnames) » ; comptes, formulaire famille et option « Ne pas mentionner SmartLink Tunisia » du calendrier.
- En-tête : menu sur une seconde ligne sous 1720 px (conteneur de l’en-tête 1680 px).
- Inchangés : adresse, noms de fichiers, classes CSS, clés de stockage du navigateur (brouillon, dernier résultat).

## 1.30.0 — 02/01/2027
- La plateforme s’appelle **« SmartLink Tunisia »** : la page `<langue>/famille.html` s’ouvre sur « Bienvenue dans « SmartLink Tunisia » » (TunSurnames reste le site des noms de famille).
- **Lien vers le formulaire dans la plateforme** : « 👪 Espace famille » dans le menu de toutes les pages et dans le pied de page ; la page est maintenant indexée et dans `sitemap.xml`.
- En-tête : le menu passe sur une seconde ligne sous 1640 px (conteneur de l’en-tête élargi à 1600 px) pour ne jamais chevaucher le nom du site.
- Confidentialité : la section « Demande d’espace famille » renvoie au menu « Espace famille » (et non plus à une page envoyée par lien).

## 1.29.0 — 02/01/2027
- Nouvelle page **« Bienvenue dans SmartFamily Tunisia » · créer votre compte TunSurnames** (`<langue>/famille.html`, 3 langues, envoyée par lien : hors menu, non indexée, hors sitemap ; `assets/family-form.js`, textes `FAMF` de `tools/texts.mjs`) : **deux types de compte**, sans arbre (prénom, nom, e-mail) ou **avec arbre généalogique** (vous, parents, frères et sœurs, grands-parents et arrière-grands-pères, oncles et tantes des deux côtés, conjoint, enfants, autres parents ; dates de naissance et de décès, lieu de naissance, en vie ou non ; tout facultatif sauf prénom et nom) ; ville d’origine, récit de la famille et de votre histoire, documents ; option « je souhaite être administrateur du groupe de ma famille » ; envoi à SmartDNA V0.9.98 (`/api/public/family-request`).
- « Comment ça marche » en 4 étapes, « Même nom de famille ≠ même famille », « Pourquoi une analyse ADN-Y ? » et liens vers le site Msaken DNA (projet, article scientifique, sociétés de tests, prédicteur d’haplogroupe, noms de Msaken) dans la langue de la page.
- **Bouton « Je suis humain »** : petite preuve de travail SHA-256 donnée par SmartDNA et résolue par le navigateur (moins d’une seconde, aucun service extérieur, aucun cookie) ; en plus limites par adresse côté SmartDNA et champ piège.
- Brouillon gardé dans le navigateur jusqu’à l’envoi (bouton « Effacer le brouillon »).
- `assets/social.js` : `<body data-social="none">` = ni barre de partage ni commentaires.
- Confidentialité : section « Demande d’espace famille » (`#family`).

## 1.28.0 — 02/01/2027
- Lien vers le site frère **Msaken DNA** (origines génétiques ADN-Y des familles de Msaken) : « 🧬 Msaken DNA ↗ » dans le menu et une ligne dans le pied de page de chaque page, vers la page d’accueil de la même langue (`index_fr.html`, `index_ar.html`, anglais = racine). Adresse réglable dans `site-config.json` (clé `dnaSite`), lue par `tools/build.mjs`.
- En-tête : le menu passe sur une deuxième ligne jusqu’à 1 560 px et l’en-tête est plus large sur les grands écrans (le nom du site n’est plus recouvert par le menu).

## 1.27.0 — 02/01/2027
- Page « Calendrier » : **calendrier à télécharger, offrir et partager** (`assets/calendar-gift.js`, textes `GIFT` de `tools/texts.mjs`), bouton « 🎁 Télécharger · Offrir · Partager » : l’année entière dans le même dessin (Ramadan sur fond vert, fêtes religieuses, jours fériés, périodes ajmi, légende, liste des fêtes) en **PDF** (A4 portrait, A4 paysage, A3 affiche), **PNG** et **SVG** ; formats carré 1080, story 1080×1920 et bannière 1200×630 pour les réseaux sociaux ; 3 thèmes (crème et or, nuit bleue, jasmin) ; titre personnel et dédicace facultatifs ; partage par le menu du téléphone (Web Share), sinon téléchargement et lien copié.
- **Photo** facultative choisie sur l’appareil (réduite à 1 600 px, jamais envoyée), dans un cadre : arche tunisienne, médaillon, rectangle ou polaroïd.
- **Réservé aux abonnés** (compte TunSurnames connecté) : « Offert par » au nom d’une page, d’une personne ou d’une association, et calendrier sans mention de TunSurnames (contrôle dans le navigateur, l’état de connexion vient du cadre SmartDNA par `assets/site.js`, évènement `ts-account`).
- **Récits** : un clic sur une fête nationale ou religieuse affiche son récit historique (événement, contexte, signification) avec des liens vers Wikipédia, en 3 langues (15 récits, `STORIES` de `tools/texts.mjs`).
- Confidentialité, section « Calendrier » : calendrier à offrir fait dans le navigateur, photo et textes gardés sur l’appareil, options des abonnés.

## 1.26.0 — 02/01/2027
- Page « Calendrier » refaite en **calendrier tunisien de l’année** (`assets/calendar-year.js`, textes `CALY` de `tools/texts.mjs`) : 12 mois, dates grégorienne, de l’hégire (Umm al-Qura) et **ajmi** (calendrier julien), **Ramadan sur fond vert**, fêtes religieuses (« ≈ estimées » jusqu’à la date officielle saisie dans SmartDNA V0.9.97), jours fériés (17 décembre depuis le décret 2021-223), périodes du **calendrier agricole** (Lyali blanches et noires, Azzaza, Guerret el-Anz, jamrat, Hsoum, Awussu…) avec leurs sources ; clic sur un jour = fiche du jour avec les **événements en Tunisie** publiés depuis SmartDNA (`/api/public/calendar`) ; année et jour dans l’adresse (`?an=2027&j=2027-03-10`) ; liste des fêtes et jours fériés de l’année ; tableau des périodes écrit dans la page.
- **Convertisseur hégire ↔ grégorien** dans sa propre page `convertisseur.html` et son entrée de menu « Convertir une date » (les calculs de `assets/calendar.js` servent aux deux pages).
- Adresse des feuilles de style et scripts avec une empreinte de leur contenu (`?v=<version>-<empreinte>`) : le navigateur ne garde plus une ancienne copie après un changement.
- Confidentialité : section « Calendrier » (calcul dans le navigateur, seule la liste publique de l’année est demandée à SmartDNA).

## 1.25.0 — 02/01/2027
- Confidentialité, section « Contributions aux fiches des noms » : votes sur les rubriques (jamais sur une personne), points de réputation, badges et notifications gardés et effacés avec le compte ; classement des contributeurs seulement par choix (SmartDNA V0.9.96).
- Recherche (cadre SmartDNA V0.9.96) : votes « utile », « pas utile », « source vérifiée » sous les rubriques des fiches ; « Mon compte » : réputation, droits par palier, badges, notifications, classement par wilaya.

## 1.24.0 — 02/01/2027
- Confidentialité : section « Contributions aux fiches des noms » (brouillon et contribution gardés avec le lien au compte, relecture avant publication, licence CC BY-SA 4.0, pseudonyme cité seulement avec accord, aucune personne vivante privée ni résultat ADN individuel ; compte supprimé : contributions non approuvées effacées, approuvées gardées sans nom), pour SmartDNA V0.9.95 ; section « Mes origines » : nom du père.
- Recherche (cadre SmartDNA V0.9.95) : « ✍️ Contribuer à cette fiche » / « ✍️ Créer la fiche de ce nom » pour un compte connecté (éditeur guidé, brouillon automatique, envoi pour relecture) ; « Mon compte » : « ✍️ Mes contributions » et « Fiches recherchées » ; contributeurs cités sur la fiche.

## 1.23.0 — 02/01/2027
- Confidentialité : section « Mes origines et mes favoris » (prénom, nom, lieu d’origine, nom du grand-père visible par l’utilisateur seul, 10 noms et 10 lieux favoris ; ni publiés ni croisés avec les données de population ; effacés avec le compte), pour SmartDNA V0.9.94.
- Recherche (cadre SmartDNA V0.9.94) : barre « Accès rapide » (Mon nom, Mon lieu d’origine, favoris ouverts sans crédit), ☆ à côté d’un nom ou d’un lieu, fiche du nom affichée en premier ; « Mon compte » : « D’où vient votre famille ? ».

## 1.22.0 — 02/01/2027
- Accueil, « Le saviez-vous ? » : treizième récit « Même nom, même famille ? Pas toujours » (3 langues) : des foyers éloignés d’un même nom annoncent souvent des familles sans lien, seul l’ADN-Y tranche ; l’exemple des Gazzah de Msaken, de Kalâa Kebira et de Hammam Sousse (source : projet Msaken DNA).
- Confidentialité : section « Propositions d’étymologie » (ce qui est enregistré, empreinte de l’adresse IP, effacement 12 mois après la décision), pour le formulaire de la fiche d’un nom (SmartDNA V0.9.93).
- Recherche (cadre SmartDNA V0.9.93) : rappel « même nom ≠ même famille » sous chaque nom cherché, récit du nom Gazzah sur sa fiche.

## 1.21.0 — 02/01/2027
- Nouvelle page **« Calendrier »** (`<langue>/calendrier.html`, 3 langues) : convertir une date grégorienne en date de l’hégire et l’inverse, avec le jour de la semaine et le nom du mois ; bouton « Aujourd’hui ». Deux résultats quand ils diffèrent : le calendrier Umm al-Qura (tables du navigateur, années 1300 à 1600 de l’hégire, soit 1882 à 2174) et le calcul arithmétique (tabulaire), seul en dehors de ces années. Mention : en Tunisie, le début du mois est annoncé par le Mufti après l’observation du croissant, écart possible d’un jour. Tout est calculé dans le navigateur (`assets/calendar.js`), rien n’est envoyé.
- Menu : lien « Calendrier » ; sur les pages intérieures, le lien « Accueil » est retiré (le logo y mène), pour garder les liens sur une seule ligne.
- Plan du site : la page Calendrier ajoutée.

## 1.20.0 — 01/01/2027
- Haut de l’accueil : la carte de la Tunisie remplace la porte de Sidi Bou Saïd. Les 24 wilayas sont séparées par un filet blanc, avec un dégradé du bleu du nord au sable et à l’ocre du sud ; Tunis est marquée d’une étoile rouge à huit branches. Les wilayas apparaissent du nord au sud à l’ouverture (sans animation si le visiteur l’a demandé) ; la carte est masquée sur les écrans étroits.
- La porte reste dessinée sur les images de partage.

## 1.19.0 — 01/01/2027
- Zellige plus discret : les bandeaux de motifs entre les sections sont remplacés par un filet fin avec une petite étoile au centre ; les scènes tirées au hasard en haut de l’accueil sont retirées (la porte bleue de Sidi Bou Saïd reste, plus petite) ; motif de fond du haut de page deux fois plus léger ; étoile en filigrane des cartes « Le saviez-vous ? » retirée. Restent en petites touches l’étoile devant les titres et l’étoile de la roue de chargement.
- `assets/scenes.js` et `assets/friezes.css` retirés (page d’accueil plus légère).
- Confidentialité : la phrase sur la dernière scène gardée dans le navigateur est retirée (3 langues).

## 1.18.0 — 01/01/2027
- Roue de chargement (comme SmartDNA V0.9.82) : l’étoile de zellige bleue à cœur rouge tourne, entourée d’un arc rouge, pendant le chargement des cadres (recherche, Wilayas, Diversité) ; le message « le serveur se réveille » l’affiche toujours.

## 1.17.0 — 01/01/2027
- Rapport d’un nom, niveau avancé (SmartDNA V0.9.81), réservé aux inscrits : cartes des délégations de chaque wilaya et des imadas de chaque délégation, avec leurs pourcentages (PDF complet, ou PNG et SVG d’une wilaya).
- Confidentialité, section « Rapport et fiche PDF d’un nom » : le niveau avancé vérifie seulement la session du compte, rien de plus n’est enregistré (3 langues).

## 1.16.0 — 01/01/2027
- Fiche PDF d’un nom (SmartDNA V0.9.80) : dans le rapport d’un nom, « PDF » fabrique un document A4 de plusieurs pages (fiche du nom, analyses, méthode de calcul), dans la langue du site, avec le destinataire, les droits de l’auteur, une référence, un QR code vers la page du nom et un filigrane sur chaque page.
- Confidentialité, nouvelle section « Rapport et fiche PDF d’un nom » : le rapport est fabriqué dans le navigateur ; le nom du destinataire, obligatoire, n’est écrit que dans le PDF et n’est jamais envoyé ni enregistré (3 langues).

## 1.15.0 — 01/01/2027
- Page « Wilayas » (SmartDNA V0.9.79) : un clic sur une délégation ouvre la carte de ses imadas (chacune de sa couleur, son nom ou un numéro), ses délégations voisines — même d’une autre wilaya — s’ajoutent sur la même carte (6 au plus), les couleurs se changent (5 palettes), et des tableaux donnent la population des wilayas, des délégations et des imadas (INS 2024). L’adresse de la page garde les délégations affichées et les couleurs (`?d=TN3164,TN3252&c=2`), transmises au cadre à l’ouverture : la carte se partage telle qu’elle est.
- Texte d’introduction de la page « Wilayas » mis à jour (3 langues).
- Confidentialité, section « Page Wilayas » : la carte des imadas et les tableaux n’enregistrent rien ; délégations et couleurs dans l’adresse, choix des couleurs gardé dans le navigateur.

## 1.14.0 — 01/01/2027
- Page « Wilayas » (SmartDNA V0.9.74 et V0.9.75) : onglets Statistiques (INS), Diversité des noms et Ancrage des familles, cartes au choix par wilaya, délégation ou imada ; champ « ou chercher un lieu » (ville, village, imada, délégation, wilaya, en arabe ou en latin) qui ouvre la fiche du lieu. Le lieu choisi est écrit dans l’adresse de la page (`?lieu=`), transmis au cadre à l’ouverture et gardé au changement de langue.
- Confidentialité, section « Page Wilayas » : la recherche d’un lieu (texte non enregistré, lieu dans l’adresse) et les 10 noms d’une imada (statistique de lieu décomptée).

## 1.13.0 — 31/12/2026
- Rapport d’un nom (SmartDNA V0.9.72) : sous le résultat d’une recherche, « 📄 Rapport du nom » télécharge le résultat tel qu’il est affiché en PNG, PDF ou SVG, avec l’identité du site et « By Kamel El Gazzah » en bas ; « Partager l’image » sur téléphone et « Facebook » (image téléchargée + partage du lien du nom). Le cadre de la recherche autorise le partage du téléphone (`allow="web-share; clipboard-write"`).
- Fiche d’un nom (SmartDNA V0.9.71) : autres pays où l’on trouve le nom, avec leurs drapeaux et leurs sources.

## 1.12.0 — 31/12/2026
- Accueil et page Diversité : barre « Explorer » en haut, toutes les requêtes en liens (Un nom, Un lieu, Noms répandus, Lieux les plus divers, Lieux les moins divers, Noms les plus ancrés, Noms les plus dispersés, Wilayas, Récit 1959), une couleur par famille (bleu : noms, rouge : lieux, vert : pages, un ton par lien), une icône et le texte ; devant chaque lien, un ⓘ ouvre son explication en fenêtre ou dans la page (choix gardé). Textes dans `tools/queries.mjs` (les mêmes que SmartDNA).
- Un clic lance la requête dans la recherche sans recharger la page (une statistique compte un crédit) ; le titre, la phrase d’introduction et le titre de l’onglet suivent la requête ouverte (« Où vivent les noms de famille de Tunisie ? » pour un nom, « Quels noms portent les habitants de … ? » pour un lieu, etc.) ; l’adresse garde la requête (`?r=`), pour la partager ou la rouvrir.
- « Le saviez-vous ? » en rubriques (SmartDNA V0.9.67) : une mise en avant au hasard, les autres à un clic, et des fiches qui expliquent chaque statistique (importance, exploitation, signaux, pistes pour l’action publique, limites) avec un bouton pour la lancer.

## 1.11.0 — 31/12/2026
- Accueil : deux nouvelles scènes isométriques, tirées au hasard au même emplacement que les murs de zellige, posées sur un socle bordé de zellige : une mosquée blanche à coupole (blanche ou verte, nervurée) avec son minaret, tantôt carré de tradition malékite (arcatures, bandeau de zellige, galerie crénelée, lanternon à petite coupole verte, jamour), tantôt octogonal de tradition hanéfite (balcon, toit pyramidal de tuiles vertes), avec un palmier ou un olivier ; l'amphithéâtre d'El Jem (trois étages d'arcades et attique, gradins, arène, brèche du côté ouest et pierres tombées, oliviers du Sahel).

## 1.10.1 — 31/12/2026
- Récit « 1959 » : nouvelle partie « Ce que montrent les registres : l'exemple de Menzel Bourguiba » (fr, en, ar) d'après les décisions de la commission locale du nom patronymique publiées au JORT (décret 66-295, JORT n° 34 d'août 1966 ; décret 65-454, JORT n° 49 de 1965) : une tribu partagée en plusieurs noms (Dridi → Hachani, Zhani, Arfaoui…), un même nom donné à des familles d'anciens noms différents, un prénom d'ancêtre devenu nom. Noms de famille seulement, aucune personne citée. Deux sources ajoutées.

## 1.10.0 — 31/12/2026
- Page « Diversité » (`<langue>/diversite.html`, menu « Diversité ») : cadre de SmartDNA `/p/noms` ouvert sur l'onglet « Diversité » (V0.9.66) — lieux les plus et les moins divers en noms de famille (podium, colonnes en miroir, fiche du lieu, comparaison de deux lieux) et noms les plus ancrés ou dispersés ; devise « Un pays est riche par sa population » ; récits courts. L'empreinte géographique d'un nom (ancrage, rayon, foyers, souches probables, diaspora) s'affiche sous chaque résultat de la recherche.
- Récit « 1959 : un nom de famille pour chaque Tunisien » (`<langue>/recit-noms.html`, menu « Récit 1959 ») : lois 57-3 et 59-53, décret-loi de 1962, le projet de Bourguiba, ce que cela change aujourd'hui, ce que l'ADN peut dire ; sources en lien.
- Changement de langue : la même requête est gardée (nom dans l'adresse, statistiques demandées, sans être recomptées) ; bouton « ↺ Réinitialiser » dans le cadre pour effacer la recherche. Chaque page garde sa propre requête.
- Menu du haut : Wilayas, Diversité, Récits, Récit 1959 (les sections « Lire la carte », « Tribus » et la page Confidentialité restent accessibles depuis l'accueil et le pied de page) ; menu en deuxième ligne jusqu'à 1080 px.

## 1.9.0 — 31/12/2026
- Compte permanent (SmartDNA V0.9.62) : inscription par un code reçu par e-mail puis un mot de passe choisi, connexion par e-mail et mot de passe, « Mot de passe oublié ? », mot de passe modifiable dans « Mon compte ».
- Crédits sur 24 heures en chiffres dans l'en-tête quand on est connecté : 🔎 recherches de noms restantes / total · 📊 statistiques des lieux restantes / total (les points ne sont plus affichés) ; demande de crédits supplémentaires dans « Mon compte ».
- Confidentialité : section « Compte » réécrite (mot de passe chiffré, blocage après 5 erreurs, mot de passe oublié, crédits, demandes de crédits).

## 1.8.1 — 31/12/2026
- En-tête : bouton « Se connecter » (contour) à côté de « S'inscrire » (plein) ; il ouvre directement le formulaire de connexion (SmartDNA V0.9.61) et se cache une fois connecté. Sur téléphone : « Connexion » et « S'inscrire » sur la même ligne que le nom du site (version masquée sous 400 px).

## 1.8.0 — 31/12/2026
- Comptes (SmartDNA V0.9.60) : bouton « S'inscrire » dans l'en-tête de toutes les pages, à côté des langues (aussi sur téléphone) ; il ouvre une fenêtre avec la page du compte de SmartDNA (`/p/compte`) : adresse e-mail, pseudonyme facultatif, code à 6 chiffres reçu par e-mail, sans mot de passe. Connecté, le bouton montre le pseudonyme, les 🔎 recherches restantes et les ⭐ points (sur téléphone : 🔎 et ⭐ seulement).
- Quand une limite du jour est atteinte (recherche des noms, statistiques des lieux, page Wilayas), le bouton est mis en avant (pulsation, focus) ; le bouton « M'inscrire » du message ouvre la même fenêtre. Un compte donne 5 recherches de noms par jour (puis 10, 15 ou 20 selon les points) et 3 statistiques des lieux.
- Téléphone : le nom du site et le bouton sur la première ligne, le menu et les langues sur la seconde.
- Confidentialité : section « Compte (inscription gratuite) » (données gardées, code, session, suppression par le visiteur).

## 1.7.1 — 31/12/2026
- Menu sur téléphone : les liens (Wilayas, Lire la carte, Récits, Méthode, Tribus, Confidentialité) étaient masqués sous 760 px ; ils forment maintenant une deuxième ligne sous le nom du site, en pastilles que l'on fait défiler au doigt, « Wilayas » mis en avant.

## 1.7.0 — 31/12/2026
- Page « Wilayas » (`<langue>/wilayas.html`, menu « Wilayas ») : cadre de SmartDNA `/p/wilaya` (V0.9.59) ; choisir une wilaya sur la carte ou dans la liste → la carte de ses délégations en couleurs (noms ou numéros), ses chiffres officiels INS 2024 avec les sources, ses 5 noms les plus portés (liens vers la recherche), l'export de la carte en image signée TunSurnames (PNG ou SVG, 1080 × 1080 ou 1200 × 630) et les boutons de partage. La wilaya affichée est écrite dans l'adresse (`?w=TN-21`) ; cadre autorisé à partager l'image (`allow="web-share; clipboard-write"`). Page ajoutée au plan du site.
- Scènes de zellige enrichies : deux nouvelles scènes (un patio avec son palmier dattier, un olivier), murets bas à l'avant (troisième et quatrième murs, parfois avec une entrée) tirés au hasard, jasmin grimpant sur un mur, bigaradier en pot ou plante verte, olivier possible sous la fenêtre.
- Noms par délégation (SmartDNA V0.9.59) : une délégation cliquée montre ses 20 noms les plus portés ; 5 · 10 · 20 noms pour la wilaya ; au-delà des 5 noms libres, quota des statistiques des lieux, avec un lien « M'inscrire » quand il est atteint.
- Confidentialité : section « Page Wilayas » (carte, chiffres et 5 noms : rien d'enregistré ; classements de 10 ou 20 noms et noms d'une délégation : statistiques des lieux, décomptées et enregistrées ; l'image est faite dans le navigateur).

## 1.6.0 — 31/12/2026
- Scènes de zellige à la place de la porte, dans le héros de l'accueil : un coin de patio en perspective isométrique (deux murs, un sol de bejmat, l'épaisseur des murs et du sol), avec une niche en arc outrepassé, une banquette (dukkana) et ses coussins, une fontaine, ou une fenêtre bleue à grille et une bougainvillée. Le zellige est projeté sur chaque face, avec son propre éclairage et l'ombre de l'angle.
- Tirage au hasard à chaque visite : la scène (la porte de Sidi Bou Saïd reste l'une d'elles, jamais deux fois de suite), le motif des carreaux (khatem, rosace Qallaline, losanges, croisillons) et la palette (bleu et terre cuite ; vert et jaune de Kairouan ; turquoise de Nabeul). Dessinées à la main dans `assets/scenes.js` ; sans JavaScript, la porte.
- Confidentialité : le navigateur garde seulement le dernier résultat de recherche (30 min) et le nom de la dernière scène, rien n'est envoyé.

## 1.5.0 — 31/12/2026
- Frises de zellige variées : six motifs dessinés à la main d'après le zellige et la céramique tunisienne (khatem, étoile à huit branches ; rosace des carreaux Qallaline ; entrelacs ; arcs outrepassés de Kairouan ; étoile et croix ; chevrons des bordures de Nabeul). Chaque frise reçoit un motif tiré au hasard, tous différents sur une page : une nouvelle disposition à chaque visite (sans JavaScript, l'étoile à huit branches).
- Motifs réunis dans `tools/brand.mjs` ; `assets/friezes.css` écrit par `tools/build.mjs`.
- Images de partage : khatem en haut, rosace Qallaline en bas ; adresse de l'image en `?v=1.5.0`.

## 1.4.0 — 31/12/2026
- Le nom dans l'adresse : `…/fr/?nom=Trabelsi` ouvre la recherche sur ce nom ; le résultat affiché est réécrit dans l'adresse (lettres latines sur les pages française et anglaise, arabe sur la page arabe) ; les boutons de partage prennent l'adresse au moment du clic (SmartDNA V0.9.58). Nom vérifié avant d'être transmis ; `robots.txt` interdit `?nom=` aux robots.
- Copie signée : le texte copié sur le site est suivi de la source, de « tous droits réservés » et de l'adresse de la page (3 langues).
- Confidentialité : le nom dans l'adresse et la copie signée expliqués.
- Sous le résultat de la recherche (servi par SmartDNA) : « Aussi écrit », fiche du nom sur le même écran ou invitation à contribuer.

## 1.3.0 — 30/12/2026
- Nom du site écrit **TunSurnames**, en deux couleurs : « Tun » en rouge du drapeau, « Surnames » en bleu de Sidi Bou Saïd (teintes plus claires dans le pied de page sombre) ; partout dans les pages, titres et textes.
- Images de partage (Facebook, X, WhatsApp) refaites dans la nouvelle identité : logo drapeau tunisien, nom en deux couleurs, fond de zellige, frises d'étoiles bleues et de losanges terracotta, porte de Sidi Bou Saïd, carte en bleu ; adresse de l'image suivie de la version (`?v=`) pour que les réseaux rechargent la nouvelle image.
- Logo, porte et nom réunis dans `tools/brand.mjs`, utilisé par `tools/build.mjs` et `tools/share.mjs`.
- Confidentialité : section Sécurité (adresses bloquées, page « Accès refusé » avec référence, requêtes refusées gardées 3 mois ; SmartDNA V0.9.57).

## 1.2.0 — 30/12/2026
- Identité visuelle tunisienne : porte bleue cloutée de Sidi Bou Saïd à côté du titre (grand écran seulement), fond de zellige léger, frise d'étoiles à huit branches limitée à la largeur du contenu, étoile devant les titres, palette bleu, chaux, terracotta et olive.
- « Le saviez-vous ? » (menu Récits) : 12 récits courts sur l'histoire et le patrimoine de la Tunisie en trois langues, chacun avec sa source (UNESCO ou Wikipédia) ; 6 affichés, bouton « D'autres récits ».
- Liens vers des sites sur l'histoire de la Tunisie (UNESCO, Institut national du patrimoine, musée du Bardo, Wikipédia).
- Statistiques des lieux dans la recherche (SmartDNA V0.9.55) : phrase ajoutée à la page Confidentialité.
- Confidentialité : hébergement décrit sans nom de prestataire ni de technologie (Union européenne, Allemagne).
- Tous droits réservés précisé en bas de page (copie et réutilisation interdites, y compris par des robots ou pour entraîner une IA) ; robots.txt refuse les robots d'IA et les aspirateurs de contenu ; balise noai, noimageai.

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
