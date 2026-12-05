# Brief du site d'Alix Gruel (mis à jour le 2 décembre 2026)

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
| Bureau | Mug « Orange Business · 2024-2026 » (sans logo) | Rien : il situe d'un coup d'œil |
| Bureau | Double écran | Écran 1 : l'alternance, les événements, les chiffres 450+ et 50+, des étiquettes. Écran 2 : les 2 recommandations en carrousel |
| Bureau | Caméra sur trépied | L'écran de la caméra joue les vidéos publiques ; trois boutons changent de vidéo |
| Bureau | Manuscrit et lampe | La vision de l'IA en deux phrases, puis le mémoire : le sujet et les 3 réponses |
| Bureau | Casier connecté | Keeply'on : le casier ouvert fait défiler 5 diapos du pitch, avec le rôle d'Alix et ce qu'elle en retient |
| Bureau | Diplômes encadrés | Diplômes et langues |
| Bureau | Tableau de liège | Compétences et outils en post-it, inspirations en liens |
| Bureau | Imprimante | Le CV sort de l'imprimante, téléchargeable en PDF |
| Salon | Meuble à vinyles | Trois figurines (Michael Jackson, Paul McCartney, Stevie Nicks) et le vinyle « Let It Be » : au clic, le morceau préféré. La platine lance la playlist Spotify |
| Salon | Boule à facettes | L'humeur du moment : le salon passe en mode sombre, 3 titres s'affichent |
| Salon | Vidéoprojecteur | Les 14 films préférés, un à la fois sur l'écran |
| Salon | Valise | Les voyages : Vietnam, Amsterdam, montagne, randonnée, avec photos |
| Salon | Table du salon, un peu en bazar | Les hobbies : Rummikub, deux livres, un téléphone avec un message de mamie, mots mêlés, plante, tisane et bougie, plan de Lyon. Pas de bulles |
| Kitchenette | Casserole « Ça mijote » | Ce qu'Alix cherche : on coche, un plat de lasagnes se monte couche par couche, puis « On passe à table ? » |
| Kitchenette | Four allumé | Les projets en cours, comme des plats plus ou moins dorés |
| Kitchenette | Frigo et aimants | Le visiteur colle un aimant choisi parmi six (aucun texte libre, rien à modérer) |
| Barre de contact | Machine à écrire | Bouton e-mail (adresse non affichée), LinkedIn, CV |
| Partout | Inventaire | Fine bande en bas, au-dessus de la barre de contact, objets à faire défiler |

Les textes exacts de chaque objet sont dans **`docs/contenu-studio.md`**. La structure de chaque fenêtre est dans **`docs/popups/`** (une maquette HTML par objet, au format 390 × 844).

## Les fenêtres (pop-ups)

- La fenêtre **sort de l'objet cliqué et s'ouvre au centre**, avec une marge tout autour : **elle ne touche jamais les bords de l'écran**. Le studio reste visible, assombri derrière.
- En haut : l'illustration de l'objet, le titre, le bouton Fermer. Au milieu : **le visuel d'abord, peu de texte**. En bas : « ← Objet précédent » et « Objet suivant → ».
- **Interdit : tout ce qui fait « trop IA »,** en particulier les rangées de cartes identiques. On préfère des mises en scène d'objets (écrans, casier, étiquettes, post-it, aimants…).
- Le modèle visuel définitif des fenêtres (couleurs, décor) sera dessiné par Alix dans Canva, à partir de la fenêtre du double écran. En attendant, utiliser des fenêtres sobres.
- Les textes restent du vrai texte HTML (lisible, accessible), jamais des images.

## Les images du studio

- Le studio est fabriqué dans **Spline** (rendu doux, façon pâte à modeler : formes arrondies, matières mates, lumière chaude), mais **le site affiche des images PNG**, pas de 3D en direct.
- Une petite animation par espace (boule à facettes, vapeur…), coupée si `prefers-reduced-motion`.
- Le léger mouvement de caméra viendra en version 2.
- **En attendant les images :** des blocs gris de remplacement, avec les objets en zones cliquables étiquetées.

## Le rendu final du studio (précisions du 2 décembre)

- Le studio est **un seul long diorama continu**, vu en coupe comme une maison de poupée, avec un **léger angle de vue** (vue isométrique fixe, en 3/4, pas un plan à plat).
- Le bureau, le salon et la kitchenette sont **trois parties d'une même pièce en enfilade**, séparées seulement par des cloisons dessinées.
- L'image vient de Spline, en **3 PNG de même hauteur qui se raccordent parfaitement** : `bureau.png`, `salon.png`, `kitchenette.png`.
- **Sur ordinateur :** les trois espaces se touchent, sans espace entre eux, et forment une seule bande continue, avec un rapport largeur/hauteur fixe.
- **Sur téléphone :** les trois espaces ne s'empilent pas. Le studio reste une seule bande continue, **à la hauteur de l'écran disponible**, et on la fait **défiler horizontalement avec le doigt**, comme un travelling le long du diorama (référence : le portfolio de Sarah Fatmi). Le défilement est fluide, avec un **léger aimant** sur chaque espace. Un petit indice visuel invite à glisser au premier passage. L'inventaire et la barre de contact restent utilisables.
- **L'angle de vue est porté par l'image :** on ne déforme jamais ses proportions.
- Les noms des espaces sont de **petites étiquettes discrètes posées dans le décor**, pas des titres au-dessus des images.
- Chaque objet cliquable est une zone positionnée **en pourcentage de l'image de son espace** (gauche, haut, largeur, hauteur). Les coordonnées sont dans `content/studio.ts`, pour les ajuster sur les objets dessinés.
- Une fois les images en place, les zones cliquables deviennent **invisibles** par-dessus les objets, avec un léger contour et une étiquette **au survol et au focus clavier**. Un réglage permet de les afficher ou de les masquer.
- **Gardé pour plus tard :** un effet de parallaxe sur quelques objets de premier plan pendant le défilement, coupé si `prefers-reduced-motion`. La structure est prête (liste `foreground` dans `content/studio.ts`), mais l'effet n'est pas activé en version 1.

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
