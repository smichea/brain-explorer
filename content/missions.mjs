// All exercise numbers are teaching examples, separate from the original studies.
export const missions = [
  {
    id:'ebbinghaus', domain:'memoire', year:1885,
    title:['Ebbinghaus et l’économie de réapprentissage','Ebbinghaus and savings in relearning'],
    source:['Hermann Ebbinghaus, Über das Gedächtnis, ch. VII','https://home.uni-leipzig.de/wundtbriefe/wwcd/opera/ebbing/memory/Gdaecht7.htm'],
    teaching:['En 1885, Hermann Ebbinghaus publie ses auto-expériences sur des séries de syllabes. Il mesure le travail nécessaire pour apprendre puis réapprendre jusqu’à un critère identique. Sa série temporelle concerne un individu et des conditions précises. Reconstituez le calcul et décidez ce qu’il faudrait contrôler pour comparer deux délais.',
      'In 1885 Hermann Ebbinghaus published his self-experiments with syllable series. He measured the work needed to learn and relearn to the same criterion. His time series concerns one individual under particular conditions. Reconstruct the calculation and decide what to control when comparing delays.'],
    task:['Deux listes exigent chacune 25 répétitions au départ. Après un délai court, il en faut 10 ; après un délai long, 20. De combien de points l’économie est-elle plus élevée au délai court ?',
      'Two lists each require 25 repetitions initially. After the short delay relearning takes 10, after the long delay 20. By how many percentage points is savings higher at the short delay?'],
    answer:40, solution:'100 × [(25 − 10)/25 − (25 − 20)/25] = 40',
    correct:['Contrebalancer listes et heures de test permet de mieux isoler le délai.','Counterbalancing lists and test times helps isolate delay.'],
    distractor:['Employer des listes faciles uniquement au délai court permet de mesurer l’effet propre du délai.','Using easy lists only at the short delay isolates the effect of delay.']
  },
  {
    id:'stroop', domain:'controle', year:1935,
    title:['Stroop et la couleur de l’encre','Stroop and ink colour'],
    source:['J. R. Stroop, Studies of Interference in Serial Verbal Reactions','https://psychclassics.yorku.ca/Stroop/'],
    teaching:['En 1935, J. Ridley Stroop compare notamment le temps nécessaire pour nommer les couleurs de plages colorées et celles de mots de couleur incompatibles. L’unité de mesure originale est une série de réponses verbales. Essayez ci-dessous une adaptation courte avec réponse manuelle, puis reconstruisez le contraste sur les données proposées.',
      'In 1935 J. Ridley Stroop compared, among other conditions, naming the colours of patches and naming the ink of incompatible colour words. The original measure timed a series of spoken responses. Try a short manual-response adaptation below, then reconstruct the contrast in the supplied data.'],
    task:['Dans deux séries simulées de 50 items chacune, les plages prennent 32 s et les mots incompatibles 44 s. Calculez le coût moyen par item en ms.',
      'In two simulated 50-item series, patches take 32 s and incompatible words 44 s. Calculate mean cost per item in ms.'],
    answer:240, solution:'1000 × (44 − 32) / 50 = 240 ms',
    correct:['Contrebalancer l’ordre des séries limite une confusion avec la pratique ou la fatigue.','Counterbalancing series order limits confounding by practice or fatigue.'],
    distractor:['Toujours placer les mots incompatibles en dernier neutralise la fatigue.','Always presenting incompatible words last neutralises fatigue.']
  },
  {
    id:'milner', domain:'memoire', year:1957,
    title:['Scoville et Milner · distinguer les formes de mémoire','Scoville and Milner · separating forms of memory'],
    source:['W. B. Scoville & B. Milner, Loss of Recent Memory after Bilateral Hippocampal Lesions','https://doi.org/10.1136/jnnp.20.1.11'],
    teaching:['En 1957, Scoville et Milner décrivent des troubles de mémoire après résection temporale médiale bilatérale, notamment chez H. M. La portée anatomique des résections impose de la prudence. Examinez une dissociation fictive entre maintien immédiat et rétention différée comme si vous deviez choisir le prochain test.',
      'In 1957 Scoville and Milner described memory impairments after bilateral medial temporal resection, including in H. M. The anatomical extent of the resections matters for interpretation. Examine a fictional dissociation between immediate maintenance and delayed retention, then choose a follow-up test.'],
    task:['Dans un exemple pédagogique, un profil rappelle 8/10 immédiatement et 2/10 après délai. Le profil témoin passe de 9/10 à 7/10. Combien d’items de perte supplémentaire observe-t-on dans le premier profil ?',
      'In a teaching example, one profile recalls 8/10 immediately and 2/10 after a delay. A control goes from 9/10 to 7/10. How many additional items are lost in the first profile?'],
    answer:4, solution:'(8 − 2) − (9 − 7) = 4',
    correct:['Apparier l’encodage initial et varier le délai aide à tester la spécificité temporelle.','Matching initial encoding and varying delay helps test temporal specificity.'],
    distractor:['Le seul contraste comportemental permet d’attribuer le déficit à un noyau unique.','The behavioural contrast alone localises the deficit to one nucleus.']
  },
  {
    id:'shepard', domain:'espace', year:1971,
    title:['Shepard et Metzler · mesurer une rotation mentale','Shepard and Metzler · measuring mental rotation'],
    source:['R. N. Shepard & J. Metzler, Mental Rotation of Three-Dimensional Objects','https://pubmed.ncbi.nlm.nih.gov/5540314/'],
    teaching:['En 1971, Shepard et Metzler chronomètrent le jugement d’identité de paires d’objets tridimensionnels représentés en perspective. Le temps augmente approximativement avec l’écart angulaire. Cette relation fournit une prédiction quantitative à comparer à un modèle où seule la difficulté visuelle des dessins varierait.',
      'In 1971 Shepard and Metzler timed identity judgements for pairs of perspective drawings of three-dimensional objects. Time increased approximately with angular separation. This yields a quantitative prediction to compare with an account based solely on visual difficulty of the drawings.'],
    task:['Un ajustement pédagogique donne 700 ms à 0° et 1 150 ms à 90°. Sous un modèle linéaire, quelle durée totale, en ms, prédit-on à 60° ?',
      'A teaching fit gives 700 ms at 0° and 1,150 ms at 90°. Under a linear model, what total time in ms is predicted at 60°?'],
    answer:1000, solution:'700 + 60 × (1150 − 700)/90 = 1000 ms',
    correct:['Comparer des objets appariés à plusieurs angles permet de séparer pente et temps de base.','Comparing matched objects at several angles helps separate slope from baseline time.'],
    distractor:['Une seule orientation suffit à identifier simultanément la pente et le temps de base.','One orientation alone identifies both slope and baseline time.']
  }
];

export const routes = [
  {id:'signaux', title:['Du signal à la décision','From signal to decision'], blurb:['Modéliser le bruit, combiner les indices et tester une décision.','Model noise, combine cues and test a decision.'], steps:['contrast','cue-fusion','orienting','accumulation','speed-accuracy','confidence']},
  {id:'gestes', title:['Du corps au geste','From body to action'], blurb:['Relier les référentiels, la rotation et les corrections motrices.','Connect reference frames, rotation and motor corrections.'], steps:['reference-frames','path-integration','mental-rotation','shepard','body-schema','motor-feedback','motor-adaptation']},
  {id:'souvenirs', title:['Comment un souvenir se conserve','How a memory endures'], blurb:['Distinguer liaison, maintien et rappel à travers deux enquêtes historiques.','Separate binding, maintenance and retrieval through two historical investigations.'], steps:['binding','episode-binding','source-memory','milner','interference','ebbinghaus','consolidation']},
  {id:'apprendre', title:['De la récompense au choix','From reward to choice'], blurb:['Mettre en balance valeur, effort et incertitude.','Weigh value, effort and uncertainty.'], steps:['conditioning','reward-update','habits','reward-anticipation','effort','exploration','discounting']},
  {id:'regles', title:['Parler, raisonner, contrôler','Language, reasoning and control'], blurb:['Étudier la sélection d’une règle et l’influence du contexte.','Study rule selection and the influence of context.'], steps:['goal-rule','stroop','switching','phoneme-boundary','pragmatics','mentalising','deduction']},
  {id:'temps', title:['État corporel et expérience','Bodily state and experience'], blurb:['Relier vigilance, phase circadienne et rapport subjectif.','Connect vigilance, circadian phase and subjective report.'], steps:['interoception','homeostasis','arousal','circadian','mind-wandering','subjective-report']},
  {id:'neurochimie', title:['De la synapse au récepteur','From synapse to receptor'], blurb:['Suivre la libération, comparer les récepteurs du GABA et de la dopamine, puis interpréter une modulation pharmacologique.','Follow release, compare GABA and dopamine receptors, then interpret pharmacological modulation.'], steps:['excitation-secretion','m2-synapse','gaba','canaux','allosterie','dopamine','proteines-g','dopa','clairance']},
  {id:'master-circuits', title:['M2 · Du neurone à la neuro-ingénierie','M2 · From neurons to neuroengineering'], blurb:['Estimer des paramètres cellulaires, caractériser un réseau et simuler un contrôle en boucle fermée.','Estimate cellular parameters, characterise network dynamics and simulate closed-loop control.'], steps:['m2-membrane','m2-conductance','m2-synapse','m2-plasticity','m2-network-growth','m2-stability','m2-bifurcation','m2-phase','m2-feedback','m2-loop']},
  {id:'master-mesures', title:['M2 · De la mesure au modèle','M2 · From measurements to models'], blurb:['Construire et tester une interprétation des signaux neuraux sur des observations réservées.','Build and test an interpretation of neural signals on held-out observations.'], steps:['m2-encoding','m2-field','m2-eeg','m2-sources','m2-perturb','m2-fmri','m2-rsa','m2-validation']},
  {id:'master-recherche', title:['M2 · De la question cognitive à la soutenance','M2 · From cognitive questions to an oral defence'], blurb:['Confronter des hypothèses cognitives puis réaliser une analyse reproductible.','Test cognitive hypotheses and complete a reproducible analysis.'], steps:['m2-awareness','m2-language','m2-interaction','m2-change','m2-application','m2-mechanism','m2-power','m2-projet-indices']}
];
