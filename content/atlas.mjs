export const science = 'https://smichea.github.io/science-explorer/';

export const sources = {
  'Cognitive Atlas': 'https://cognitiveatlas.org/about',
  'Matrice RDoC du NIMH': 'https://www.nimh.nih.gov/research/research-funded-by-nimh/rdoc/constructs/rdoc-matrix'
};

export const families = [
  { id: 'percevoir', title: 'Percevoir et agir', color: '#11695e' },
  { id: 'apprendre', title: 'Apprendre et mémoriser', color: '#834b20' },
  { id: 'penser', title: 'Penser et communiquer', color: '#5b5096' },
  { id: 'reguler', title: 'Évaluer et se réguler', color: '#934758' }
];

// Chaque question indique une observation qui permet de départager des hypothèses.
// Les passerelles pointent vers les rappels scientifiques utilisés dans la question.
export const domains = [
  {
    id: 'perception', family: 'percevoir', title: 'Perception sensorielle',
    intro: 'Extraire une forme, une voix ou une odeur de signaux incomplets et bruités.',
    topics: ['Vision des formes, de la couleur et du mouvement', 'Audition et analyse des scènes sonores', 'Toucher, température et nociception', 'Olfaction et gustation', 'Intégration multisensorielle et psychophysique'],
    question: 'Quand un flash et un son semblent provenir de lieux différents, comment la précision de chaque indice modifie-t-elle la position perçue ?',
    bridge: ['Probabilités conditionnelles', 'concept.conditional_probability', 'Formaliser la position probable d’une source compte tenu de deux indices.'],
    related: ['attention', 'espace']
  },
  {
    id: 'attention', family: 'percevoir', title: 'Attention',
    intro: 'Sélectionner un signal pertinent et maintenir cette sélection dans le temps.',
    topics: ['Orientation spatiale et attention aux objets', 'Sélection d’une caractéristique', 'Attention soutenue et vigilance', 'Attention divisée et double tâche', 'Capture et désengagement attentionnels'],
    question: 'Un indice spatial améliore-t-il la détection ou incite-t-il seulement à répondre « présent » ? Comparer détections correctes et fausses alarmes.',
    bridge: ['Probabilités conditionnelles', 'concept.conditional_probability', 'Estimer séparément P(oui | cible) et P(oui | bruit).'],
    related: ['perception', 'controle']
  },
  {
    id: 'espace', family: 'percevoir', title: 'Espace, temps et navigation',
    intro: 'Situer les objets, le corps et les événements dans des référentiels qui peuvent changer.',
    topics: ['Référentiels égocentriques et allocentriques', 'Navigation et cartes cognitives', 'Intégration du trajet et signaux vestibulaires', 'Rotation mentale et construction visuospatiale', 'Estimation des durées, ordre et rythme'],
    question: 'Après un trajet dans le noir, l’erreur sur la position de départ augmente-t-elle avec la distance parcourue ou avec le nombre de changements de direction ?',
    bridge: ['Vecteurs', 'tool.vector', 'Reconstruire un déplacement par addition de segments orientés.'],
    related: ['action', 'memoire']
  },
  {
    id: 'action', family: 'percevoir', title: 'Action et contrôle moteur',
    intro: 'Préparer un geste, prédire ses conséquences sensorielles et le corriger en cours de route.',
    topics: ['Planification motrice et praxies', 'Proprioception et schéma corporel', 'Coordination et séquençage des gestes', 'Prédiction sensorimotrice et rétroaction', 'Adaptation motrice et acquisition d’habiletés'],
    question: 'Lorsqu’un curseur dévie brusquement de la main, à quel moment la courbure de la trajectoire révèle-t-elle la première correction ?',
    bridge: ['Cinématique du point', 'model.kinematics_point', 'Passer des positions échantillonnées à la vitesse et à la direction du mouvement.'],
    related: ['espace', 'apprentissage']
  },
  {
    id: 'apprentissage', family: 'apprendre', title: 'Apprentissage',
    intro: 'Modifier une prédiction ou une politique d’action à partir de l’expérience.',
    topics: ['Habituation et sensibilisation', 'Conditionnements pavlovien et instrumental', 'Apprentissage par renforcement', 'Extraction de régularités statistiques', 'Apprentissage procédural et habitudes', 'Généralisation et transfert'],
    question: 'Dans un modèle où la valeur est mise à jour par α fois l’erreur de prédiction, quelles observations permettent de distinguer un grand α de choix très variables ?',
    bridge: ['Suites numériques', 'concept.sequence', 'Suivre les valeurs prédites essai après essai pour plusieurs taux d’apprentissage.'],
    related: ['decision', 'action']
  },
  {
    id: 'memoire', family: 'apprendre', title: 'Mémoire à long terme',
    intro: 'Encoder une expérience, la retrouver à partir d’un indice et la reconstruire dans son contexte.',
    topics: ['Mémoire épisodique et autobiographique', 'Mémoire sémantique', 'Encodage et consolidation', 'Rappel, reconnaissance et mémoire de source', 'Oubli, interférence et reconsolidation', 'Mémoire prospective'],
    question: 'Deux listes apprises à délai égal se ressemblent plus ou moins. La similarité prédit-elle les intrusions au rappel au-delà du seul temps écoulé ?',
    bridge: ['Fonction exponentielle', 'tool.exponential', 'Prendre une décroissance exponentielle comme modèle de référence pour le rappel en fonction du délai.'],
    related: ['concepts', 'rythmes']
  },
  {
    id: 'travail', family: 'apprendre', title: 'Mémoire de travail',
    intro: 'Garder des représentations disponibles pendant un calcul, une phrase ou un changement de consigne.',
    topics: ['Maintien verbal et répétition', 'Maintien visuospatial', 'Mise à jour et manipulation', 'Liaison entre traits et contexte', 'Capacité, précision et interférence'],
    question: 'Quand le nombre de couleurs à retenir augmente, les erreurs sur une roue chromatique deviennent-elles plus dispersées ou plus souvent indépendantes de la cible ?',
    bridge: ['Variable aléatoire', 'concept.random_variable', 'Comparer les distributions d’erreurs prédites par une perte de précision et par des réponses au hasard.'],
    related: ['attention', 'controle']
  },
  {
    id: 'concepts', family: 'apprendre', title: 'Concepts et connaissances',
    intro: 'Regrouper des expériences, extraire leurs propriétés communes et réutiliser ce savoir.',
    topics: ['Catégorisation et prototypes', 'Représentations sémantiques', 'Schémas et connaissances relationnelles', 'Abstraction et composition de concepts', 'Nombre, magnitude et représentations symboliques'],
    question: 'Un objet atypique est-il classé selon sa proximité avec le prototype moyen ou avec l’exemplaire appris le plus proche ?',
    bridge: ['Vecteurs', 'tool.vector', 'Représenter des objets par leurs caractéristiques et comparer des distances dans cet espace.'],
    related: ['memoire', 'raisonnement']
  },
  {
    id: 'controle', family: 'penser', title: 'Fonctions exécutives',
    intro: 'Maintenir un but et réorganiser le comportement lorsqu’une réponse habituelle devient inadéquate.',
    topics: ['Maintien des buts et règles', 'Inhibition et sélection de la réponse', 'Flexibilité et changement de tâche', 'Planification hiérarchique', 'Suivi des erreurs et ajustement du contrôle'],
    question: 'Après un changement de règle, le coût en temps de réponse persiste-t-il lorsqu’on allonge le délai de préparation tout en maintenant la difficulté constante ?',
    bridge: ['Statistique descriptive', 'tool.descriptive_statistics', 'Comparer médianes et quantiles des temps de réponse entre essais répétés et alternés.'],
    related: ['travail', 'decision']
  },
  {
    id: 'raisonnement', family: 'penser', title: 'Raisonnement et imagination',
    intro: 'Faire une inférence, simuler une possibilité et chercher une solution à un problème nouveau.',
    topics: ['Déduction et raisonnement logique', 'Induction et inférence causale', 'Analogie et transfert de structure', 'Résolution de problèmes et calcul', 'Imagerie mentale et simulation contrefactuelle', 'Créativité et pensée divergente'],
    question: 'Après une règle « si P, alors Q », quelles observations cherche-t-on spontanément, et lesquelles pourraient effectivement réfuter la règle ?',
    bridge: ['Logique et ensembles', 'concept.logic_sets', 'Établir les conditions de vérité d’une implication et de sa réciproque.'],
    related: ['concepts', 'controle']
  },
  {
    id: 'langage', family: 'penser', title: 'Langage',
    intro: 'Passer d’un signal parlé, signé ou écrit à une signification, puis produire un énoncé adapté.',
    topics: ['Phonologie et segmentation', 'Lexique et morphologie', 'Syntaxe et composition du sens', 'Pragmatique et discours', 'Production et compréhension en langues parlées et signées', 'Lecture et écriture'],
    question: 'Un même segment acoustique ambigu est-il identifié différemment selon le contexte lexical qui le précède ?',
    bridge: ['Son et propagation', 'phenomenon.sound', 'Identifier les propriétés physiques du stimulus acoustique avant d’interpréter sa catégorisation.'],
    related: ['perception', 'social']
  },
  {
    id: 'social', family: 'penser', title: 'Cognition sociale',
    intro: 'Interpréter les signaux d’autrui et coordonner ses décisions avec celles d’un partenaire.',
    topics: ['Visages, regards et mouvements biologiques', 'Attention conjointe et imitation', 'Mentalisation et prise de perspective', 'Empathie et compréhension des émotions', 'Coopération, normes et jugement moral'],
    question: 'Un partenaire et un automate produisent exactement la même suite de choix. La croyance sur leur identité change-t-elle la manière dont on anticipe leur action suivante ?',
    bridge: ['Probabilités conditionnelles', 'concept.conditional_probability', 'Exprimer une prédiction sur le choix du partenaire à partir de l’historique partagé.'],
    related: ['langage', 'affect']
  },
  {
    id: 'affect', family: 'reguler', title: 'Émotions et motivation',
    intro: 'Attribuer une valeur affective aux événements et mobiliser l’effort nécessaire à un but.',
    topics: ['Valence et activation émotionnelle', 'Évaluation de la menace et sécurité', 'Plaisir, désir et anticipation de récompense', 'Effort, vigueur et persistance', 'Régulation émotionnelle'],
    question: 'À récompense identique, comment estimer le coût subjectif de l’effort à partir du point où un participant cesse de choisir l’option exigeante ?',
    bridge: ['Fonctions et variations', 'concept.function', 'Tracer la valeur subjective en fonction du coût et repérer un point d’indifférence.'],
    related: ['decision', 'rythmes']
  },
  {
    id: 'decision', family: 'reguler', title: 'Jugement et décision',
    intro: 'Combiner des indices, évaluer des options et choisir sous contrainte de temps ou d’incertitude.',
    topics: ['Décision perceptive et accumulation d’indices', 'Valeur, risque et ambiguïté', 'Choix intertemporel', 'Exploration et exploitation', 'Compromis vitesse-précision'],
    question: 'Dans une tâche à deux choix, abaisser le seuil d’accumulation et diminuer la qualité des indices produisent-ils les mêmes distributions de latences et d’erreurs ?',
    bridge: ['Somme de variables aléatoires', 'concept.random_variable_sum', 'Modéliser l’accumulation d’incréments bruités au cours d’un essai.'],
    related: ['apprentissage', 'conscience']
  },
  {
    id: 'conscience', family: 'reguler', title: 'Conscience, soi et métacognition',
    intro: 'Étudier quelles informations deviennent rapportables et comment on estime la fiabilité de ses propres jugements.',
    topics: ['Accès conscient et masquage', 'Expérience subjective et rapport perceptif', 'Métacognition et confiance', 'Sentiment d’agentivité et représentation de soi', 'Pensée spontanée et vagabondage mental'],
    question: 'Parmi les réponses assorties de 80 % de confiance, observe-t-on 80 % de réponses correctes ? Cette calibration varie-t-elle à performance perceptive égale ?',
    bridge: ['Statistique descriptive', 'tool.descriptive_statistics', 'Construire une courbe de calibration en regroupant les essais par niveau de confiance.'],
    related: ['decision', 'attention']
  },
  {
    id: 'rythmes', family: 'reguler', title: 'États cérébraux et régulation corporelle',
    intro: 'Étudier comment le milieu intérieur et l’alternance veille-sommeil modulent les autres fonctions.',
    topics: ['Interoception et perception du corps', 'Homéostasie, soif et faim', 'Éveil et niveaux de vigilance', 'Sommeil et rythmes circadiens', 'Modulation de la cognition par le stress'],
    question: 'Comment dissocier un effet de la phase circadienne d’un effet de la durée d’éveil sur la vigilance ? Que change le choix de la concentration de mélatonine comme marqueur de phase ?',
    bridge: ['Concentration en solution', 'concept.concentration', 'Relier quantité de matière, volume de prélèvement et unités d’une courbe de concentration hormonale.'],
    related: ['attention', 'memoire']
  }
];
