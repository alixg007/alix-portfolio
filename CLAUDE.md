# Portfolio d'Alix Gruel : à lire avant toute modification

@AGENTS.md

## Les documents de référence

Avant de coder, lis ces fichiers. Ils font foi :
- `docs/brief-portfolio.md` : le concept du studio en enfilade, les objets, les fenêtres, les choix techniques ;
- `docs/contenu-studio.md` : tous les textes du site, objet par objet, et les liens ;
- `docs/popups/` : une maquette HTML par fenêtre (390 × 844), à suivre pour la structure et les interactions. Ces fichiers sont des maquettes, pas du code à copier tel quel ;
- `docs/assets/` : les images et fichiers fournis (diapos Keeply'on, CV).

`docs/wireframes.md` et `docs/wireframes/` décrivent l'ancien concept (ville à quatre quartiers) : **ils sont dépassés**.

En cas de conflit entre le code existant et ces documents, **ce sont les documents qui priment**.

## Décisions qui changent le code existant

- **Le monde est un studio en enfilade vu en coupe** (bureau, salon, kitchenette). Ce n'est plus une ville à quatre quartiers, ni un monde 3D.
- **On arrive directement dans le studio.** La page façon LinkedIn et le bouton « Creuser sous la surface » sont abandonnés.
- L'ancien code (`components/depths/`, `lib/soulTerrain.ts`, `components/surface/`, `components/world/`, `content/world.ts`) ne correspond plus au projet. **Débranche-le sans le supprimer** : Alix doit donner son accord avant toute suppression. Ne construis plus rien dessus.
- Pas de 3D en direct : le studio sera fait d'images PNG exportées de Spline. En attendant, utilise des blocs gris de remplacement.

## Règles de contenu

- **N'invente rien sur Alix.** Utilise uniquement ce qui figure dans `docs/` (d'abord `docs/contenu-studio.md`). Si une information manque, laisse un emplacement `[À ÉCRIRE]` et signale-le.
- **Rien de confidentiel sur Orange :** ni données, ni noms d'outils internes, ni captures internes, ni logo.
- Le site **vouvoie** le visiteur. Tous les textes sont en français.

## Règles d'expérience

- Mobile d'abord : 390 px, barre de contact toujours visible, cibles tactiles d'au moins 44 px.
- Les fenêtres s'ouvrent au centre sans toucher les bords de l'écran ; le texte reste sur un fond uni, lisible.
- Le visuel passe avant le texte. Pas de rangées de cartes identiques (« trop IA »).
- Respect de `prefers-reduced-motion`. Tout le contenu existe en HTML accessible.
- Aucune lecture automatique de son. Le lecteur Spotify se lance seulement au clic.

## Façon de travailler avec Alix

C'est son premier projet de code. Explique tes choix simplement, avance par petites étapes et vérifie que le site compile (`npm run build`) avant de conclure.
