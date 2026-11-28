// Links are ordered by how directly the lesson explains a contribution of this structure.
// The first item is the suggested starting point. Explanations make the ordering inspectable.
export const parts = [
  {
    id: 'frontal', name: ['Lobe frontal','Frontal lobe'], color: '#d7947a',
    description: ['À l’avant de l’hémisphère, le cortex préfrontal participe au maintien des buts. Plus en arrière, les régions prémotrices et motrices contribuent à préparer et exécuter des mouvements.',
      'At the front of the hemisphere, prefrontal cortex helps maintain goals. Further back, premotor and motor regions help prepare and execute movements.'],
    links: [['controle','Maintenir une règle et changer de tâche.','Maintaining a rule and switching tasks.'],['action','Transformer un but en commande motrice.','Turning a goal into a motor command.']]
  },
  {
    id: 'parietal', name: ['Lobe pariétal','Parietal lobe'], color: '#d8b866',
    description: ['Derrière le sillon central, les régions somatosensorielles représentent le corps. Le cortex pariétal postérieur combine des signaux sensoriels et spatiaux pour guider l’attention et le geste.',
      'Behind the central sulcus, somatosensory regions represent the body. Posterior parietal cortex combines sensory and spatial signals to guide attention and movement.'],
    links: [['espace','Passer des coordonnées visuelles à celles du corps.','Mapping visual coordinates onto the body.'],['attention','Orienter la sélection vers une position.','Directing selection towards a location.'],['action','Localiser une cible pour guider la main.','Locating a target to guide the hand.']]
  },
  {
    id: 'temporal', name: ['Lobe temporal','Temporal lobe'], color: '#83aebf',
    description: ['Sous la scissure latérale, des régions temporales supérieures analysent les sons et la parole. D’autres régions temporales contribuent à la reconnaissance des objets et à la mémoire.',
      'Below the lateral fissure, superior temporal regions analyse sound and speech. Other temporal regions contribute to object recognition and memory.'],
    links: [['langage','Analyser les indices acoustiques de la parole.','Analysing acoustic speech cues.'],['perception','Extraire les caractéristiques d’un son.','Extracting features from sound.']]
  },
  {
    id: 'occipital', name: ['Lobe occipital','Occipital lobe'], color: '#a497c1',
    description: ['Au pôle postérieur, le cortex visuel contient des cartes du champ visuel. L’organisation rétinotopique conserve les voisinages spatiaux à plusieurs étapes du traitement.',
      'At the posterior pole, visual cortex contains maps of the visual field. Retinotopic organisation preserves spatial neighbourhoods at several stages of processing.'],
    links: [['perception','Représenter le signal visuel avant son intégration.','Representing visual input before integration.'],['attention','Moduler le traitement d’un stimulus visuel sélectionné.','Modulating processing of a selected visual stimulus.']]
  },
  {
    id: 'insula', name: ['Insula','Insula'], color: '#e798ae',
    description: ['En profondeur dans la scissure latérale, l’insula participe au traitement des signaux internes du corps et à l’évaluation de leur importance.',
      'Deep within the lateral fissure, the insula participates in processing internal bodily signals and evaluating their significance.'],
    links: [['rythmes','Percevoir les variations de l’état corporel.','Sensing changes in bodily state.'],['affect','Relier état corporel et expérience affective.','Linking bodily state to affective experience.']]
  },
  {
    id: 'cingulate', name: ['Cortex cingulaire','Cingulate cortex'], color: '#abca95',
    description: ['Cette bande de cortex médial suit le corps calleux. Ses subdivisions antérieures contribuent notamment au suivi de la performance et à l’évaluation de l’effort.',
      'This band of medial cortex follows the corpus callosum. Its anterior subdivisions contribute to performance monitoring and the evaluation of effort.'],
    links: [['controle','Ajuster le contrôle après une erreur.','Adjusting control after an error.'],['affect','Mettre en balance effort et bénéfice attendu.','Weighing effort against expected benefit.']]
  },
  {
    id: 'hippocampus', name: ['Hippocampe','Hippocampus'], color: '#e8b458',
    description: ['Dans la région temporale médiale, l’hippocampe contribue à lier les éléments d’un épisode et à représenter les relations entre des lieux.',
      'In the medial temporal region, the hippocampus helps bind elements of an episode and represent relations between places.'],
    links: [['memoire','Associer un événement à son contexte.','Binding an event to its context.'],['espace','Représenter les relations entre lieux.','Representing relationships among places.']]
  },
  {
    id: 'amygdala', name: ['Amygdale','Amygdala'], color: '#d5788b',
    description: ['Cet ensemble de noyaux temporaux médiaux, en avant de l’hippocampe, participe à l’apprentissage de la signification affective de signaux.',
      'This group of medial temporal nuclei, anterior to the hippocampus, contributes to learning the affective significance of cues.'],
    links: [['affect','Évaluer un indice de menace ou de récompense.','Evaluating a threat or reward cue.'],['apprentissage','Apprendre la valeur affective d’un signal.','Learning the affective value of a cue.']]
  },
  {
    id: 'thalamus', name: ['Thalamus','Thalamus'], color: '#85b9b2',
    description: ['Les noyaux thalamiques forment plusieurs circuits avec le cortex. Certains relaient des signaux sensoriels ; d’autres contribuent à coordonner l’attention et l’éveil.',
      'Thalamic nuclei form several circuits with the cortex. Some relay sensory signals, while others help coordinate attention and arousal.'],
    links: [['perception','Relayer les signaux sensoriels vers le cortex.','Relaying sensory signals to cortex.'],['attention','Coordonner la sélection entre aires corticales.','Coordinating selection across cortical areas.'],['rythmes','Participer aux changements d’état veille-sommeil.','Participating in sleep–wake state changes.']]
  },
  {
    id: 'caudate', name: ['Noyau caudé','Caudate nucleus'], color: '#c392c9',
    description: ['Ce noyau du striatum reçoit des projections corticales. Ses circuits associatifs contribuent à apprendre quelles actions conduisent à quels résultats.',
      'This striatal nucleus receives cortical projections. Its associative circuits help learn which actions lead to which outcomes.'],
    links: [['apprentissage','Actualiser une valeur d’action par renforcement.','Updating action value through reinforcement.'],['decision','Utiliser les résultats attendus pour choisir.','Using expected outcomes to choose.']]
  },
  {
    id: 'putamen', name: ['Putamen','Putamen'], color: '#dab27e',
    description: ['Situé latéralement au pallidum, le putamen fait partie du striatum. Ses boucles sensorimotrices participent à la sélection et à l’apprentissage de mouvements pratiqués.',
      'Lateral to the pallidum, the putamen is part of the striatum. Its sensorimotor loops contribute to selecting and learning practised movements.'],
    links: [['action','Sélectionner un geste dans une séquence apprise.','Selecting a movement within a learned sequence.'],['apprentissage','Acquérir des habitudes par répétition.','Acquiring habits through repetition.']]
  },
  {
    id: 'cerebellum', name: ['Cortex cérébelleux','Cerebellar cortex'], color: '#84aa89',
    description: ['Sous les lobes occipitaux, le cervelet contribue à la précision temporelle et à l’adaptation des mouvements. La surface affichée représente la segmentation de son cortex.',
      'Below the occipital lobes, the cerebellum contributes to timing and movement adaptation. The displayed surface represents its segmented cortex.'],
    links: [['action','Corriger les erreurs de prédiction sensorimotrice.','Correcting sensorimotor prediction errors.'],['apprentissage','Adapter un geste à partir d’erreurs répétées.','Adapting a movement from repeated errors.']]
  },
  {
    id: 'brainstem', name: ['Tronc cérébral','Brainstem'], color: '#c9a99a',
    description: ['Le tronc cérébral relie le cerveau et la moelle. Il contient des noyaux participant notamment à l’éveil, à la posture et à l’orientation des yeux et de la tête.',
      'The brainstem connects the brain and spinal cord. It contains nuclei that contribute to arousal, posture and orienting the eyes and head.'],
    links: [['rythmes','Soutenir l’éveil par les systèmes ascendants.','Sustaining arousal through ascending systems.'],['attention','Orienter le regard vers un événement.','Orienting gaze towards an event.']]
  }
];

// Bilingual readings are embedded in their existing domain entries and use their stable learning-path IDs.
export const readings = {
  controle: [
    ['Garder une règle active','Keeping a rule active'],
    ['Dans une tâche où la couleur indique de trier par forme ou par taille, le même stimulus exige parfois une autre réponse. Des populations préfrontales contribuent à maintenir la règle pertinente, tandis que des régions cingulaires antérieures participent au suivi des erreurs et des demandes de contrôle. Comparez le temps de réponse après un changement et après une répétition, à stimulus et exactitude comparables. Ce contraste mesure un coût comportemental de changement ; localiser sa source demande d’autres observations.',
    'If colour instructs a participant to sort by shape or size, the same stimulus can require a different response. Prefrontal populations help maintain the current rule, while anterior cingulate regions contribute to monitoring errors and control demands. Compare response times on switch and repeat trials at comparable stimuli and accuracy. This contrast measures a behavioural switch cost. Locating its source requires additional evidence.']
  ],
  action: [
    ['De la cible à la correction du geste','From target to movement correction'],
    ['Pour atteindre une cible, les réseaux pariétaux estiment sa position par rapport au corps et les réseaux frontaux préparent la commande. Dans les séquences pratiquées, les circuits du putamen contribuent à sélectionner les gestes. Si un curseur est dévié de 15°, le résultat visuel contredit la prédiction. Le cervelet contribue à l’adaptation à cette erreur. Retirer la déviation et mesurer l’écart résiduel permet de distinguer une adaptation progressive d’une simple correction en ligne.',
    'To reach a target, parietal networks estimate its position relative to the body and frontal networks prepare the command. In practised sequences, putaminal circuits help select movements. If a cursor is rotated by 15°, visual feedback differs from prediction. The cerebellum contributes to adaptation to that error. Removing the rotation and measuring the aftereffect helps distinguish gradual adaptation from an online correction.']
  ],
  espace: [
    ['Changer de référentiel pour naviguer','Changing reference frame to navigate'],
    ['Une porte à votre gauche passe à droite lorsque vous faites demi-tour, alors que sa position dans la pièce reste fixe. Les réseaux pariétaux contribuent aux représentations centrées sur le corps. Les circuits hippocampiques représentent des relations entre lieux qui permettent de rejoindre une cible depuis une nouvelle position. Pour départager une stratégie fondée sur le trajet mémorisé et une stratégie relationnelle, changez le point de départ tout en conservant les repères.',
    'A door on your left shifts to your right after you turn around, although its position in the room stays fixed. Parietal networks contribute to body-centred representations. Hippocampal circuits represent relations between places that support reaching a goal from a new position. To distinguish a memorised route from a relational strategy, change the starting point while keeping landmarks fixed.']
  ],
  attention: [
    ['Orienter l’attention avant le regard','Orienting attention before the eyes move'],
    ['Maintenez les yeux au centre et présentez un indice annonçant la position probable d’une cible. Des réseaux pariétaux et des circuits thalamiques, dont le pulvinar, contribuent à la sélection ; les réponses du cortex visuel occipital peuvent varier pour une même cible physique. Le colliculus supérieur, dans le tronc cérébral, intervient aussi dans l’orientation du regard. Enregistrer les mouvements oculaires permet de distinguer les essais avec et sans saccade.',
    'Keep the eyes at fixation and present a cue predicting a target location. Parietal networks and thalamic circuits, including the pulvinar, contribute to selection. Occipital visual responses can change for the same physical target. The superior colliculus in the brainstem also contributes to orienting gaze. Recording eye movements distinguishes trials with and without a saccade.']
  ],
  perception: [
    ['Combiner deux indices sensoriels','Combining two sensory cues'],
    ['Les voies visuelle et auditive passent par des relais thalamiques distincts avant d’atteindre les cortex occipital et temporal. Pour deux estimations indépendantes d’une même position, de variances 1 et 4, une combinaison pondérée par la précision donne des poids de 0,8 et 0,2. Ce calcul prédit un déplacement du percept vers l’indice le plus fiable. Tester la prédiction exige de mesurer séparément la variabilité de chaque modalité.',
    'Visual and auditory pathways pass through distinct thalamic relays before reaching occipital and temporal cortices. For two independent estimates of the same position with variances 1 and 4, precision weighting gives weights of 0.8 and 0.2. This calculation predicts a shift towards the more reliable cue. Testing it requires separate measurements of variability for each modality.']
  ],
  langage: [
    ['Du signal acoustique au phonème','From acoustic signal to phoneme'],
    ['Un changement continu de délai entre relâchement d’une consonne et début du voisement peut faire basculer l’identification entre deux catégories. Les régions temporales supérieures contribuent à analyser ces indices acoustiques dans la parole. Présentez le même segment ambigu dans deux contextes lexicaux et comparez les proportions de réponses. Une différence indique une influence du contexte sur l’identification ; elle ne localise pas à elle seule le stade où s’exerce cette influence.',
    'Continuously varying the delay between consonant release and voicing onset can shift identification between two categories. Superior temporal regions help analyse such acoustic cues in speech. Present the same ambiguous segment in two lexical contexts and compare response proportions. A difference indicates a contextual influence on identification. It does not by itself localise the processing stage at which context acted.']
  ],
  memoire: [
    ['Lier un souvenir à son contexte','Binding a memory to its context'],
    ['Reconnaître un mot et se souvenir de la liste dans laquelle il figurait posent deux problèmes distincts. Les circuits hippocampiques contribuent à lier un élément à son contexte et à réactiver cette association lors du rappel. On peut présenter un mot dans une voix donnée, puis tester séparément la reconnaissance du mot et la mémoire de la voix. La proportion de sources correctes parmi les mots reconnus mesure une information que le seul taux de reconnaissance ne donne pas.',
    'Recognising a word and remembering which list it appeared in are separate problems. Hippocampal circuits help bind an item to its context and reactivate that association at recall. Present a word in a particular voice, then test word recognition and memory for the voice separately. Source accuracy among recognised words measures information that the recognition rate alone does not capture.']
  ],
  rythmes: [
    ['Distinguer éveil et perception du corps','Distinguishing arousal from sensing the body'],
    ['Les systèmes ascendants du tronc cérébral participent au maintien de l’éveil, en interaction avec le thalamus et le cortex. L’insula participe à l’intégration de signaux internes tels que les variations cardiorespiratoires. Après un effort, l’éveil, le rythme cardiaque et le ressenti peuvent tous changer. Mesurez séparément la vigilance dans une tâche, la fréquence cardiaque et le jugement subjectif pour pouvoir comparer leurs évolutions.',
    'Ascending brainstem systems contribute to arousal in interaction with thalamus and cortex. The insula helps integrate internal signals such as cardiorespiratory changes. After exertion, arousal, heart rate and subjective experience can all change. Measure task vigilance, heart rate and subjective reports separately to compare their time courses.']
  ],
  affect: [
    ['Apprendre la signification d’un signal','Learning what a cue means'],
    ['Un signal neutre qui précède régulièrement un événement important peut acquérir une valeur prédictive. Des circuits de l’amygdale contribuent à cet apprentissage. L’insula participe à la représentation des changements corporels qui l’accompagnent, et des régions cingulaires contribuent à l’évaluation du coût d’une action. Comparez un indice prédictif et un indice témoin en mesurant séparément attente déclarée, réaction corporelle et choix.',
    'A neutral cue that regularly precedes a significant event can acquire predictive value. Amygdala circuits contribute to this learning. The insula helps represent accompanying bodily changes, and cingulate regions contribute to evaluating action costs. Compare a predictive and a control cue while measuring reported expectancy, bodily response and choice separately.']
  ],
  apprentissage: [
    ['Apprendre d’une erreur de prédiction','Learning from prediction error'],
    ['Si une action de valeur attendue 0,4 rapporte 1, son erreur de prédiction vaut 0,6. Avec un taux de 0,2, la nouvelle estimation vaut 0,52. Des circuits du caudé contribuent aux associations action-résultat ; ceux du putamen participent à l’apprentissage sensorimoteur répété. L’amygdale intervient dans l’apprentissage de la valeur affective des signaux et le cervelet dans l’adaptation aux erreurs sensorielles. Identifier le signal d’erreur propre à la tâche est indispensable avant de choisir un modèle.',
    'If an action with expected value 0.4 yields 1, its prediction error is 0.6. With learning rate 0.2, the updated estimate is 0.52. Caudate circuits contribute to action–outcome associations, while putaminal circuits participate in repeated sensorimotor learning. The amygdala contributes to learning affective cue value and the cerebellum to adaptation from sensory errors. Identify the task-specific error signal before choosing a model.']
  ],
  decision: [
    ['Choisir selon le résultat attendu','Choosing by expected outcome'],
    ['Deux actions peuvent avoir la même fréquence de succès et conduire à des résultats de valeurs différentes. Des boucles associant cortex et noyau caudé contribuent aux choix guidés par ces conséquences attendues. Diminuez la valeur d’un résultat après apprentissage, puis proposez le choix sans donner de retour immédiat. Un ajustement dès le premier essai soutient l’usage d’une représentation du résultat.',
    'Two actions can have the same success frequency yet lead to outcomes of different value. Circuits linking cortex and the caudate contribute to choices guided by expected consequences. Lower the value of one outcome after learning, then offer the choice without immediate feedback. An adjustment on the first trial supports use of an outcome representation.']
  ]
};

// A lesson anchor for each functional relationship above, in the same pedagogical order.
export const regionLessons = {
  frontal: ['goal-rule','motor-planning'],
  parietal: ['reference-frames','orienting','motor-feedback'],
  temporal: ['phoneme-boundary','auditory-scene'],
  occipital: ['contrast','feature-search'],
  insula: ['interoception','valence-arousal'],
  cingulate: ['error-monitoring','effort'],
  hippocampus: ['episode-binding','navigation'],
  amygdala: ['safety','conditioning'],
  thalamus: ['contrast','orienting','arousal'],
  caudate: ['reward-update','exploration'],
  putamen: ['motor-sequence','habits'],
  cerebellum: ['motor-adaptation','transfer'],
  brainstem: ['arousal','orienting']
};
