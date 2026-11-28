export const cognition = [
  {
    id:'m2-rsa',domain:'concepts',title:['Comparer deux géométries représentationnelles','Comparing representational geometries'],
    source:['Kriegeskorte, Mur & Bandettini (2008)','https://pubmed.ncbi.nlm.nih.gov/19104670/'],
    teaching:['Une matrice de dissimilarité décrit les distances entre patrons d’activité suscités par les mêmes stimuli. Pour comparer un modèle aux données, on aligne les paires de stimuli et on extrait un seul triangle hors diagonale. Une corrélation de rang évalue l’ordre des distances. Plusieurs paires partageant un stimulus, elles ne constituent pas des observations indépendantes pour un test de significativité.',
    'A dissimilarity matrix stores distances between activity patterns elicited by stimuli. To compare a model with observations, align the stimulus pairs and use one off-diagonal triangle. Rank correlation measures agreement in distance ordering. Pairs sharing a stimulus are dependent and cannot serve as independent observations for a significance test.'],
    task:['Quatre stimuli donnent six paires. Dans le même ordre de paires, les rangs du modèle sont (1,2,3,4,5,6), ceux des observations (2,1,3,4,6,5). Calculez ρ de Spearman, arrondi à trois décimales. Décrivez une permutation qui conserve les dépendances entre paires.',
    'Four stimuli yield six pairs. In the same pair order the model ranks are (1,2,3,4,5,6) and the observed ranks are (2,1,3,4,6,5). Compute Spearman ρ to three decimals. Describe a permutation preserving pair dependencies.'],
    answer:0.886,solution:'ρ = 1 − 6 × 4/[6 × (36−1)] ≈ 0.886.',
    correct:['Permuter ensemble lignes et colonnes d’une matrice réattribue les stimuli en conservant sa géométrie interne, si les stimuli sont échangeables sous le nul.','Jointly permuting rows and columns of one matrix relabels stimuli while retaining internal geometry, if stimuli are exchangeable under the null.'],
    distractor:['Permuter indépendamment les six distances équivaut toujours à permuter quatre stimuli.','Permuting the six distances independently always amounts to relabelling four stimuli.']
  },
  {
    id:'m2-interaction',domain:'memoire',title:['Tester une dissociation entre processus','Testing a dissociation between processes'],
    teaching:['Une hypothèse de sélectivité prédit une interaction entre groupe et tâche. Deux tests simples avec des seuils franchis différemment ne mesurent pas cette interaction. Construisez d’abord le contraste entre tâches au sein de chaque personne, puis comparez ce contraste entre groupes. Les difficultés de tâche, les plafonds et la non-linéarité de la mesure limitent l’interprétation mécaniste.',
    'Process selectivity predicts a group-by-task interaction. Two simple tests crossing different significance thresholds do not measure the interaction. First construct a task contrast within each individual, then compare that contrast between groups. Task difficulty, ceiling effects and nonlinear measurement limit mechanistic interpretation.'],
    task:['Pour les tâches A et B, les scores moyens standardisés sont (0,2 ; 0,1) chez les témoins et (−0,8 ; −0,1) dans un second groupe. Les erreurs standards des contrastes A−B déjà appariés valent 0,16 et 0,12. Groupes indépendants : calculez le contraste entre groupes (témoins moins second groupe) en unités d’erreur standard.',
    'For tasks A and B, standardised mean scores are (0.2, 0.1) in controls and (−0.8, −0.1) in a second group. Standard errors of the already paired A−B contrasts are 0.16 and 0.12. For independent groups compute the interaction (controls minus second group) in standard-error units.'],
    answer:4,solution:'[(0.2−0.1)−(−0.8+0.1)] / √(0.16²+0.12²) = 0.8/0.2 = 4.',
    correct:['Ce test quantifie la différence des contrastes ; isoler deux mécanismes exige des prédictions supplémentaires.','This tests a difference of contrasts. Isolating two mechanisms requires additional predictions.'],
    distractor:['Une différence significative sur A et non significative sur B prouve toujours la même interaction.','A significant group difference on A and nonsignificant difference on B always prove the same interaction.']
  },
  {
    id:'m2-language',domain:'langage',title:['Séparer attente lexicale et coût de réanalyse','Separating lexical expectation from reanalysis cost'],
    teaching:['Une théorie prédictive associe un coût de lecture à −log₂ P(mot | contexte). Une autre ajoute un coût de réanalyse syntaxique. Les deux prédicteurs sont souvent corrélés. Pour les dissocier, croisez ambiguïté et surprise lexicale, contrôlez longueur et fréquence, et testez la généralisation à des phrases et à des lecteurs exclus de l’ajustement.',
    'A predictive account assigns reading cost to −log₂ P(word | context). Another account adds a syntactic reanalysis cost. The predictors often correlate. Cross ambiguity with lexical surprisal, control length and frequency, and test generalisation to both unseen sentences and unseen readers.'],
    task:['Une région critique passe de P = 1/4 à P = 1/32. Le modèle lexical prévoit 12 ms par bit supplémentaire. Le ralentissement mesuré est de 58 ms. Quel résidu en ms le modèle lexical laisse-t-il à expliquer ?',
    'Critical-region probability falls from 1/4 to 1/32. A lexical model predicts 12 ms per extra bit. Observed slowing is 58 ms. How many milliseconds of residual slowing remain?'],
    answer:22,solution:'58 − 12 × (5−2) = 22 ms.',
    correct:['Comparer les prédictions hors échantillon à un modèle enrichi permet de tester le gain de la réanalyse.','Compare held-out predictions with an expanded model to test the benefit of including reanalysis.'],
    distractor:['Tout résidu lexical mesure directement, sans confusion possible, la réanalyse syntaxique.','Every lexical residual directly and unambiguously measures syntactic reanalysis.']
  }
];
