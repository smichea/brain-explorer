# Brain Explorer

[**Atlas en français**](https://smichea.github.io/brain-explorer/?lang=fr) · [**English atlas**](https://smichea.github.io/brain-explorer/en.html) · Cartes sur GitHub / GitHub maps · [Français](CARTE.md) · [English](MAP.md)

Atlas bilingue du cerveau humain pour les personnes ayant un niveau master en mathématiques, en physique ou en chimie. Comme dans Science Explorer, on choisit un domaine puis on suit les liens selon la question que l’on cherche à résoudre.

La première version cartographie les domaines et sous-domaines. Chaque fiche présente une question expérimentale, des fonctions connexes et un rappel ciblé dans [Science Explorer](https://smichea.github.io/science-explorer/). Les leçons, activités et quiz de neurosciences viendront enrichir ces fiches.

## Anatomie 3D / 3D anatomy

[Explorer le modèle](https://smichea.github.io/brain-explorer/?lang=fr#cerveau-3d) · [Explore in English](https://smichea.github.io/brain-explorer/en.html#cerveau-3d)

Le modèle IRM de Brain for Blender comporte ici 25 structures sélectionnables. Chaque côté est masquable séparément. Faire glisser pour tourner, survoler pendant cinq secondes pour explorer la profondeur, puis cliquer pour lire la fiche et les leçons associées par ordre de proximité fonctionnelle. La liste donne également accès aux fiches au clavier et sur écran tactile.

Les maillages adaptés d’Anderson M. Winkler sont distribués sous CC BY-SA 3.0. [Modèle original](https://brainder.org/research/brain-for-blender/) · [Crédits et transformation](model/NOTICE.md) · [Modèle GLB](model/brain.glb)

## Mon parcours / My learning path

Chaque fiche consultée est ajoutée à l’historique du profil actif dans IndexedDB. Dans **Mon parcours**, on peut reprendre la dernière fiche, relire les précédentes ou répondre de mémoire à une question expérimentale et comparer son raisonnement à une piste de réponse. Un rappel autoévalué réussi espace le suivant de 1, 3, 7, 14, 30 puis 60 jours. Une difficulté ramène le prochain rappel au lendemain. Le calendrier utilise les jours UTC. On peut s’entraîner à nouveau avant l’échéance.

Switch between **English** and **Français** from the map or an open entry. Both versions share your local profile, reading history and review schedule. **My learning path** lets you resume reading, practise recall, and export or restore a JSON backup. On a shared device, create a separate profile for each reader. Importing a backup creates a new profile. Transfer between devices is manual.

## Explorer en local

Avec Node.js 20 ou ultérieur, depuis la racine du dépôt, exécuter `npm ci` puis `npm run build` puis ouvrir `dist/index.html` dans un navigateur. L’atlas fonctionne hors connexion, à l’exception des liens externes.

La case **Afficher les sous-domaines** déploie toute la hiérarchie. Sélectionner un domaine ouvre sa fiche. Chaque fiche possède une adresse avec une ancre, par exemple `dist/index.html#attention`.

## Faire évoluer la carte

Modifier les familles, les domaines et leurs passerelles dans [le catalogue français](content/atlas.mjs), [sa traduction anglaise](content/atlas.en.mjs) et [les pistes de réponse bilingues](content/recall.mjs), puis lancer `npm run build`. La commande génère à partir du même catalogue les deux cartes Markdown suivies dans Git et les pages interactives dans `dist/`. Conserver les identifiants des domaines pour préserver les liens vers les fiches.

Le découpage pédagogique s’inspire du [Cognitive Atlas](https://cognitiveatlas.org/about) et de la [matrice RDoC du NIMH](https://www.nimh.nih.gov/research/research-funded-by-nimh/rdoc/constructs/rdoc-matrix). L’illustration anatomique de Pearson Scott Foresman est dans le domaine public. [Notice de l’illustration](https://commons.wikimedia.org/wiki/File:Brain_(PSF).jpg)

## Licence

Le code et les contenus pédagogiques originaux de Brain Explorer sont distribués sous la [GNU Affero General Public License, version 3 uniquement](LICENSE) (`AGPL-3.0-only`). L’illustration anatomique de Pearson Scott Foresman est dans le domaine public.
