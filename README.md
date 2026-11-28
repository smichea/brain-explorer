# Brain Explorer

[**Atlas en français**](https://smichea.github.io/brain-explorer/?lang=fr) · [**English atlas**](https://smichea.github.io/brain-explorer/en.html) · Cartes sur GitHub / GitHub maps · [Français](CARTE.md) · [English](MAP.md)

Atlas bilingue du cerveau humain pour les personnes ayant un niveau master en mathématiques, en physique ou en chimie. Comme dans Science Explorer, on choisit un domaine puis on suit les liens selon la question que l’on cherche à résoudre.

Le programme couvre les 84 sous-domaines de la carte. Chaque leçon comprend une explication, une activité numérique sur données simulées, sa correction, un quiz d’interprétation et un rappel ciblé dans [Science Explorer](https://smichea.github.io/science-explorer/).

## Programme / Curriculum

[Parcours et enquêtes](https://smichea.github.io/brain-explorer/?lang=fr#programme) · [Learning paths and investigations](https://smichea.github.io/brain-explorer/en.html#programme)

Six parcours proposent des séquences transversales. Quatre enquêtes replacent l’activité dans son contexte historique et donnent accès à la publication originale. On peut notamment mesurer une interférence de type Stroop, rappeler une série de syllabes ou comparer des assemblages en rotation. Les mesures prises dans ces démonstrations brèves sont propres à la séance. Le profil conserve les résultats des activités numériques et des quiz.

All 84 lessons have a worked practical activity and an interpretation quiz. Six suggested paths and four source-linked investigations connect the topics. A profile remembers the selected route, the last lesson and which activities and quizzes have been passed. Only passing both marks a lesson complete.

## Master 2

Les 26 séminaires et activités de niveau M2 sont répartis en trois parcours avec suivi individuel. Ils relient les circuits à la neuro-ingénierie, la mesure à la modélisation, et les questions cognitives à la conception d’une recherche. Le projet final inclut un jeu de données par essai, une analyse de référence et une soutenance à préparer. [Programme français](https://smichea.github.io/brain-explorer/?lang=fr#master) · [Correspondance avec les cursus universitaires](docs/programmes-m2.md)

The 26 advanced units form three paths covering neural circuits and engineering, measurement and modelling, and cognitive research design. The final project asks learners to compare two perceptual models on held-out participants, write a report and defend a follow-up experiment. [Master’s curriculum in English](https://smichea.github.io/brain-explorer/en.html#master)

## Neurotransmetteurs / Neurotransmitters

Les 19 fiches moléculaires présentent le rôle du messager, son cycle, ses récepteurs et ses interactions, avec un modèle 3D manipulable hors connexion. Quinze leçons associées abordent la physiologie synaptique, les récepteurs et les molécules qui modulent la transmission. Les liens vers la physiologie, les exercices et le parcours « De la synapse au récepteur » utilisent le même système de progression que le reste de l’atlas. [Explorer en français](https://smichea.github.io/brain-explorer/?lang=fr#neurotransmetteurs) · [English lessons](https://smichea.github.io/brain-explorer/en.html#neurotransmetteurs)

Les modèles montrent les atomes lourds d’une forme moléculaire de référence. Douze géométries proviennent de PubChem3D, six sont des conformères calculés à partir du SMILES stéréochimique PubChem avec RDKit (ETKDGv3 et optimisation MMFF), et le NO est représenté par sa géométrie diatomique. Les conformations en solution, l’état de protonation et la géométrie du ligand lié à un récepteur peuvent différer de la vue présentée. Chaque fiche donne le CID utilisé. Le script de préparation se trouve dans [scripts/prepare-molecules.py](scripts/prepare-molecules.py).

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

Pour exécuter les tests de navigation et de progression, installer Chromium avec `npx playwright install chromium`, puis lancer `npm test` (Python 3 sert les fichiers pendant les tests).

## Faire évoluer la carte

Modifier les familles, les domaines et leurs passerelles dans [le catalogue français](content/atlas.mjs), [sa traduction anglaise](content/atlas.en.mjs) et [les pistes de réponse bilingues](content/recall.mjs), puis lancer `npm run build`. La commande génère à partir du même catalogue les deux cartes Markdown suivies dans Git et les pages interactives dans `dist/`. Les études de cas bilingues se trouvent dans [content/lessons](content/lessons), les itinéraires et enquêtes dans [content/missions.mjs](content/missions.mjs). Dans chaque fichier de famille, les cas suivent l’ordre des sous-domaines du catalogue. Chaque bloc donne un identifiant stable et une solution numérique, puis l’explication, la consigne, le calcul, l’interprétation justifiée et le distracteur. Le séparateur ` // ` relie les textes français et anglais. Conserver les identifiants pour préserver les sauvegardes et liens existants.

Le découpage pédagogique s’inspire du [Cognitive Atlas](https://cognitiveatlas.org/about) et de la [matrice RDoC du NIMH](https://www.nimh.nih.gov/research/research-funded-by-nimh/rdoc/constructs/rdoc-matrix). L’illustration anatomique de Pearson Scott Foresman est dans le domaine public. [Notice de l’illustration](https://commons.wikimedia.org/wiki/File:Brain_(PSF).jpg)

## Licence

Le code et les contenus pédagogiques originaux de Brain Explorer sont distribués sous la [GNU Affero General Public License, version 3 uniquement](LICENSE) (`AGPL-3.0-only`). L’illustration anatomique de Pearson Scott Foresman est dans le domaine public.
