# Brain Explorer

[**Explorer l’atlas interactif**](https://smichea.github.io/brain-explorer/) · [Lire la carte sur GitHub](CARTE.md)

Atlas francophone du cerveau humain pour les personnes ayant un niveau master en mathématiques, en physique ou en chimie. Comme dans Science Explorer, on choisit un domaine puis on suit les liens selon la question que l’on cherche à résoudre.

La première version cartographie les domaines et sous-domaines. Chaque fiche présente une question expérimentale, des fonctions connexes et un rappel ciblé dans [Science Explorer](https://smichea.github.io/science-explorer/). Les leçons, activités et quiz de neurosciences viendront enrichir ces fiches.

## Explorer en local

Avec Node.js 20 ou ultérieur, depuis la racine du dépôt, exécuter `npm run build` puis ouvrir `dist/index.html` dans un navigateur. L’atlas fonctionne hors connexion, à l’exception des liens externes. Il ne nécessite aucune installation de dépendances.

La case **Afficher les sous-domaines** déploie toute la hiérarchie. Sélectionner un domaine ouvre sa fiche. Chaque fiche possède une adresse avec une ancre, par exemple `dist/index.html#attention`.

## Faire évoluer la carte

Modifier les familles, les domaines et leurs passerelles dans [le catalogue](content/atlas.mjs), puis lancer `npm run build`. La commande génère à partir du même catalogue la carte Markdown suivie dans Git et la version interactive dans `dist/`. Conserver les identifiants des domaines pour préserver les liens vers les fiches.

Le découpage pédagogique s’inspire du [Cognitive Atlas](https://cognitiveatlas.org/about) et de la [matrice RDoC du NIMH](https://www.nimh.nih.gov/research/research-funded-by-nimh/rdoc/constructs/rdoc-matrix). L’illustration anatomique de Pearson Scott Foresman est dans le domaine public. [Notice de l’illustration](https://commons.wikimedia.org/wiki/File:Brain_(PSF).jpg)

## Licence

Le code et les contenus pédagogiques originaux de Brain Explorer sont distribués sous la [GNU Affero General Public License, version 3 uniquement](LICENSE) (`AGPL-3.0-only`). L’illustration anatomique de Pearson Scott Foresman est dans le domaine public.
