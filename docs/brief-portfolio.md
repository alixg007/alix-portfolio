# Brief du site d'Alix Gruel (mis à jour le 5 décembre 2026)

> Ce brief remplace la version du 16 novembre (ville illustrée à quatre quartiers). En cas de conflit avec le code existant ou avec `docs/wireframes.md`, **c'est ce brief qui fait foi**, avec `docs/contenu-studio.md` pour les textes et `docs/popups/` pour la structure des fenêtres.

## Le but

En deux minutes, on comprend qui est Alix, ce qui l'intéresse et pourquoi on aurait envie de travailler avec elle. C'est un **site personnel, pas un portfolio** : la personnalité passe avant la liste des réalisations, et quelques preuves bien choisies montrent une manière de penser et de travailler.

- Les visiteurs (surtout des recruteurs) arrivent par le **QR code du CV** ou par un lien : le site est pensé **d'abord pour le téléphone**.
- Le site **vouvoie** le visiteur, avec l'humour et les jeux de mots d'Alix. Mot d'ordre : ne pas se prendre au sérieux tout en restant sérieuse.
- Une version anglaise viendra plus tard (pas en version 1).

## Le concept : un studio en enfilade

- **On arrive directement chez Alix.** Il n'y a plus de fausse page LinkedIn ni de bouton « Creuser sous la surface ».
- Le monde est **un petit studio vu en coupe, comme une maison de poupée**, avec trois espaces côte à côte :
  - **le bureau** : le travail ;
  - **le salon** : la personnalité ;
  - **la kitchenette « Ce qui mijote »** : ce qu'Alix cherche, ses projets en cours, un mot des visiteurs.
- À l'arrivée, les trois espaces **apparaissent l'un après l'autre, rapidement**. La **présentation en 3 lignes** est visible tout de suite.
- Sur téléphone, le studio reste **une seule bande continue** qu'on fait **défiler horizontalement avec le doigt**, comme un travelling le long du diorama (voir « Le rendu final du studio »).
- **Un clic sur un objet** ouvre une fenêtre (texte, vidéo, lien) ou déclenche une petite interaction.
- **Une barre de contact reste toujours visible** (objet : une machine à écrire).
- **Un inventaire** : une **fine bande horizontale en bas de l'écran**, juste au-dessus de la barre « Discutons ! », sur téléphone comme sur ordinateur (elle remplace l'ancienne colonne à droite, qui prenait trop de place). De petites icônes ou étiquettes compactes y défilent horizontalement, avec des cibles tactiles d'au moins 44 px. Sur ordinateur, le nom apparaît au survol ; sur téléphone, il apparaît en titre de la fenêtre au clic. Le studio garde toute la largeur de l'écran.

## Les objets (liste figée le 1er décembre, détails mis à jour le 2 décembre)

| Espace | Objet | Au clic |
|---|---|---|
| Bureau | Mug vert « Orange Business · 2024-2026 » (sans logo) | Rien : il situe d'un coup d'œil |
| Bureau | Ordinateur portable | Deux onglets sur l'écran du portable : « Mes missions » (l'alternance, les événements, les chiffres 450+ et 50+, des étiquettes) et « Recommandations » (les 2 recommandations en carrousel) |
| Bureau | Appareil photo pro sur trépied | L'écran de l'appareil joue les vidéos publiques ; trois boutons changent de vidéo |
| Bureau | Manuscrit et lampe | La vision de l'IA en deux phrases, puis le mémoire : le sujet et les 3 réponses |
| Bureau | Casier connecté | Keeply'on : le casier ouvert fait défiler 5 diapos du pitch, avec le rôle d'Alix et ce qu'elle en retient |
| Bureau | Diplômes encadrés | Diplômes et langues |
| Bureau | Tableau de liège | Compétences et outils en post-it, inspirations en liens |
| Bureau | Imprimante | Le CV sort de l'imprimante, téléchargeable en PDF |
| Salon | Meuble à vinyles | Trois figurines (Michael Jackson, Paul McCartney, Stevie Nicks) et le vinyle « Let It Be » : au clic, le morceau préféré. La platine lance la playlist Spotify |
| Salon | Boule à facettes | L'humeur du moment : le salon passe en mode sombre, 3 titres s'affichent |
| Salon | Vidéoprojecteur | Les 14 films préférés, un à la fois sur l'écran |
| Salon | Valise | Les voyages : Vietnam, Amsterdam, montagne, randonnée, avec photos |
| Salon | Poupée sur le canapé (Alix) | « C'est moi, Alix » : présentation courte, quatre qualités, infos pratiques, Discutons et CV |
| Salon | Table du salon, un peu en bazar | Les hobbies : Rummikub, deux livres, un téléphone avec un message de mamie, mots mêlés, plante, tisane et bougie, plan de Lyon. Pas de bulles |
| Kitchenette | Casserole « Ça mijote » | Les projets en cours : un feu par projet, feu vif = presque prêt, feu doux = ça démarre |
| Kitchenette | Four « La recette » | Ce qu'Alix cherche : on coche, un plat de lasagnes se monte couche par couche dans le four, puis « On passe à table ? » |
| Kitchenette | Frigo et aimants | Le visiteur colle un aimant choisi parmi six (aucun texte libre, rien à modérer) |
| Barre de contact | Machine à écrire | Bouton e-mail (adresse non affichée), LinkedIn, CV |
| Partout | Inventaire | Fine bande en bas, au-dessus de la barre de contact, objets à faire défiler |

Les textes exacts de chaque objet sont dans **`docs/contenu-studio.md`**. La structure de chaque fenêtre est dans **`docs/popups/`** (une maquette HTML par objet, au format 390 × 844).

## Les fenêtres (pop-ups)

- La fenêtre **sort de l'objet cliqué et s'ouvre au centre**, avec une marge tout autour : **elle ne touche jamais les bords de l'écran**. Le studio reste visible, assombri derrière.
- En haut : l'illustration de l'objet, le titre, le bouton Fermer. Au milieu : **le visuel d'abord, peu de texte**. En bas : « ← Objet précédent » et « Objet suivant → ».
- **Interdit : tout ce qui fait « trop IA »,** en particulier les rangées de cartes identiques. On préfère des mises en scène d'objets (écrans, casier, étiquettes, post-it, aimants…).
- Le modèle visuel définitif des fenêtres (couleurs, décor) sera dessiné par Alix dans Canva, à partir de la fenêtre de l'ordinateur portable. En attendant, utiliser des fenêtres sobres.
- Les textes restent du vrai texte HTML (lisible, accessible), jamais des images.

## Les images du studio (direction artistique validée le 5 décembre)

- **Direction artistique : une maison de poupée miniature en bois peint et feutrine fine.** Structure et meubles en bois peint à la main ; tissus, plantes et personnages en feutrine fine et détaillée ; lumière chaude. Alix est représentée en petite poupée qui lit sur le canapé.
- **Deux images finales, de même taille (1448 × 890) et parfaitement superposables :**
  - `public/studio/studio-jour.png` : la version de jour, affichée par défaut ;
  - `public/studio/studio-soiree.png` : la version « boule cliquée » (pénombre violette, reflets de la boule à facettes, film projeté sur la toile, lampes allumées).
- **Au clic sur la boule à facettes,** l'image de soirée apparaît en fondu (environ 0,5 s) par-dessus celle de jour ; un second clic (ou « Rallumer la lumière ») revient au jour. Sans fondu si `prefers-reduced-motion`.
- Les images viennent d'un générateur d'images (pas de Spline ni de 3D). Les anciens plans « 3 PNG qui se raccordent » sont remplacés par **une seule image** pour tout le studio.
- Le studio reste **un seul long diorama**, vu en coupe et en 3/4. **Sur ordinateur**, l'image est affichée en entier, avec ses proportions. **Sur téléphone**, elle occupe la hauteur disponible et on la fait **défiler horizontalement** (léger aimant sur le bureau, le salon et la kitchenette, petit indice « glissez » au premier passage).
- L'angle de vue est porté par l'image : on ne déforme jamais ses proportions.
- Les noms des espaces sont de **petites étiquettes discrètes** posées dans le décor.
- **Zones cliquables :** positionnées en pourcentage de l'image (gauche, haut, largeur, hauteur), dans `content/studio.ts`. Point de départ (à ajuster à l'œil) :

| Objet | gauche | haut | largeur | hauteur |
|---|---|---|---|---|
| Casier (armoire bleu nuit) | 7,5 % | 33,5 % | 7,7 % | 37 % |
| Tableau de liège | 15,7 % | 33,5 % | 6,9 % | 11,7 % |
| Diplômes encadrés | 23,5 % | 29,4 % | 9 % | 13,8 % |
| Manuscrit et lampe | 15,7 % | 45,8 % | 5,8 % | 11,2 % |
| Ordinateur portable | 20,6 % | 47,2 % | 5,5 % | 8,4 % |
| Imprimante | 25,7 % | 46,6 % | 3,7 % | 5,3 % |
| Appareil photo sur trépied | 29,4 % | 45,5 % | 5,2 % | 20,8 % |
| Boule à facettes | 31,8 % | 23 % | 3,8 % | 6,4 % |
| Toile de projection (+ vidéoprojecteur) | 35,6 % | 18,5 % | 16,9 % | 20,2 % |
| Meuble à vinyles | 34,2 % | 38,8 % | 18,6 % | 23,6 % |
| Table basse | 41,4 % | 59 % | 15,5 % | 12,4 % |
| Frigo | 58,8 % | 23,6 % | 8,5 % | 30,1 % |
| Casserole « Ça mijote » | 69,6 % | 29,4 % | 3,7 % | 6,7 % |
| Four | 70,4 % | 39,1 % | 5,4 % | 9 % |
| Valise ouverte | 78 % | 48,1 % | 11,2 % | 16,5 % |
| Poupée sur le canapé | [à mesurer] | | | |

  Le mug vert (environ 27,5 % / 51 %) n'est pas cliquable. La contact reste dans la barre de contact (machine à écrire), hors de l'image.
- Les zones sont **invisibles** par-dessus les objets, avec un léger contour et une étiquette **au survol et au focus clavier**. Un réglage permet de les afficher pour les ajuster.
- **Gardé pour plus tard :** l'effet de parallaxe et le léger mouvement de caméra.

## Identité

- **Personnalité :** drôle, jeux de mots, très expressive, « boring puis révélée ». Goûts datés et assumés (ses goûts musicaux « ont 70 ans »).
- **Elle aime :** les objets du quotidien mis en scène, les petites histoires à découvrir, les couleurs franches et chaudes, ce qui a une âme. La lumière douce (jamais de plafonnier blanc).
- **Elle rejette :** le vide, le froid, l'aseptisé, le luxueux ou futuriste, le formalisme, le style LinkedIn. Le studio ne doit pas ressembler à un appartement témoin.

## Choix techniques

- Next.js, React, TypeScript, Tailwind ; déploiement automatique sur Vercel.
- **Pas de 3D** (ni React Three Fiber ni modèles 3D en direct). L'ancien « monde des âmes » (`components/depths/`, `lib/soulTerrain.ts`), la page façon LinkedIn (`components/surface/`) et la ville illustrée (`components/world/`, `content/world.ts`) **ne correspondent plus au projet : les débrancher sans les supprimer** (Alix doit donner son accord avant toute suppression).
- Tous les textes dans un seul fichier du dossier `content/`.
- Chaque objet est un vrai bouton, utilisable au clavier ; cibles tactiles d'au moins 44 px ; fenêtres accessibles (focus piégé, Échap pour fermer).
- Respect de `prefers-reduced-motion`. Tout le contenu existe en HTML accessible.
- **Musique :** lecteur Spotify officiel en **format compact**, qui apparaît seulement quand on lance la platine. Jamais de lecture automatique. Playlist : https://open.spotify.com/playlist/1Y4iiDPp0FVOo4oxAu2mVS
- **Frigo :** pour que les aimants restent d'une visite à l'autre, une petite base de données (à choisir ; en attendant, un état local suffit).

## Ce qu'on peut montrer

- Tout ce qui ne nuit ni à la recherche d'emploi ni à l'image d'Alix et ajoute une touche humaine.
- **Rien de confidentiel sur Orange :** ni données, ni noms d'outils internes, ni captures internes, ni logo, ni entreprises du benchmark du mémoire.
- Les recommandations de Sophie H. et Frédérique M. sont citables.
- **Keeply'on :** les 5 diapos choisies du pitch (dans `docs/assets/keeply/`) ; pas de lien vers l'executive summary ni vers le pitch complet. Accord de l'équipe à confirmer avant la mise en ligne.
- **CV :** `docs/assets/cv/CV_Alix_Gruel_site.pdf` (sans numéro de téléphone).
- L'adresse e-mail n'est jamais affichée en clair : seulement un bouton « Écrire un e-mail ».
