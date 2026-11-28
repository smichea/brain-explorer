export const methods = [
  {
    id:'m2-sources', domain:'rythmes', title:['Localiser une source EEG','Localising an EEG source'],
    teaching:['Le modèle direct y = Ls projette les courants corticaux vers les électrodes. Si deux colonnes de L sont identiques, les capteurs mesurent seulement la somme des deux sources. La solution de norme minimale choisit la répartition dont la somme des carrés est minimale. Un mauvais modèle de tête ou un artefact oculaire peuvent déplacer le maximum reconstruit.','The forward model y = Ls projects cortical currents onto electrodes. With identical columns in L the sensors measure only the sum of the two sources. A minimum-norm estimate selects the split with the smallest sum of squares. Head-model error or an ocular artefact can displace the reconstructed maximum.'],
    task:['Après soustraction du signal oculaire estimé, une mesure impose s₁+s₂ = 8. Minimisez s₁²+s₂² sous cette contrainte. Saisissez s₂. Que changerait une pénalité quatre fois plus forte sur s₂² ?','After subtracting the estimated ocular signal a measurement constrains s₁+s₂ = 8. Minimise s₁²+s₂² subject to that constraint. Enter s₂. What would quadrupling the penalty on s₂² change?'],
    answer:4, solution:'s₁ = s₂ = 4.  min(s₁²+4s₂²) ⇒ s₁ = 4s₂ ⇒ s₂ = 1.6.',
    correct:['La localisation dépend ici de la pénalité même avec des capteurs sans bruit.','Localisation here depends on the penalty even with noiseless sensors.'],
    distractor:['Deux courants estimés égaux démontrent deux générateurs physiologiques distincts.','Equal estimated currents demonstrate two distinct physiological generators.']
  },
  {
    id:'m2-phase', domain:'rythmes', title:['Mesurer la synchronisation de populations','Measuring population synchrony'],
    teaching:['Le paramètre d’ordre R est le module de la moyenne des phaseurs exp(iθ). Il atteint 1 pour des phases identiques. Deux populations en opposition peuvent chacune être verrouillées tout en donnant ensemble un R faible. Le second harmonique, calculé avec exp(2iθ), révèle ce motif.','The order parameter R is the magnitude of the mean of the phasors exp(iθ). Identical phases give R = 1. Two populations in antiphase can each be phase locked while yielding low pooled R. The second harmonic, computed using exp(2iθ), reveals that pattern.'],
    task:['À un instant, six oscillateurs ont la phase 0 et deux la phase π. Calculez R puis le second harmonique. Saisissez R.','At one instant six oscillators have phase 0 and two have phase π. Compute R and its second harmonic. Enter R.'],
    answer:0.5, solution:'R₁ = |6−2|/8 = 0.5. R₂ = |6+2|/8 = 1.',
    correct:['Une mesure instantanée doit être répétée pour distinguer un verrouillage durable d’une coïncidence.','Repeated measurements distinguish persistent phase locking from a chance alignment.'],
    distractor:['Une seule valeur élevée de R₂ établit un couplage causal entre populations.','One high value of R₂ establishes causal coupling between populations.']
  },
  {
    id:'m2-field',domain:'perception', title:['Estimer un champ récepteur multisensoriel','Estimating a multisensory receptive field'],
    teaching:['Pour de petits contrastes, modélisez la réponse centrée par r = v·x + a·y + b·xy. Les contrastes visuels x et auditifs y sont centrés et croisés indépendamment. Pour x,y dans {−1,+1}, les trois colonnes sont orthogonales sur un plan équilibré. Chaque coefficient est la projection moyenne de r sur sa colonne. Une interaction à un emplacement invite à répéter la mesure dans l’espace.','At low contrasts, model the centred response as r = v·x + a·y + b·xy. Independently cross centred visual and auditory contrasts x and y. With x,y in {−1,+1}, the three columns are orthogonal in a balanced design. Each coefficient is the mean projection of r onto its column. An interaction at one location motivates repeating the measurement across space.'],
    task:['Dans l’ordre (++,+−,−+,−−), les réponses centrées sont (9,−1,−5,−3). Estimez b. Comment valider la carte spatiale sur des répétitions réservées ?','In order (++,+−,−+,−−), centred responses are (9,−1,−5,−3). Estimate b. How would you validate the spatial map on held-out repeats?'],
    answer:3,solution:'b = (9+1+5−3)/4 = 3.',
    correct:['Comparer l’erreur prédictive avec et sans interaction sur les répétitions réservées teste sa contribution.','Comparing prediction error with and without the interaction on held-out repeats tests its contribution.'],
    distractor:['Une interaction positive suffit à identifier une synapse entre les deux voies sensorielles.','A positive interaction identifies a synapse between the two sensory pathways.']
  },
  {
    id:'m2-awareness',domain:'conscience',title:['Dissocier attention et rapport conscient','Separating attention from conscious report'],
    teaching:['Croisez l’orientation attentionnelle et la visibilité d’une cible masquée. Mesurez séparément discrimination forcée, confiance et déclaration de visibilité. En détection du signal à variances égales, d′ = z(taux de détections) − z(taux de fausses alarmes). Un changement de critère déplace les deux taux.','Cross attentional cueing with visibility of a masked target. Measure forced-choice discrimination, confidence and visibility reports separately. In equal-variance signal detection theory, d′ = z(hit rate) − z(false-alarm rate). A criterion shift moves both rates.'],
    task:['Pour deux conditions de guidage, les couples de scores z (détections, fausses alarmes) sont (1,2 ; −0,3) et (0,7 ; −0,8). Calculez la différence de d′ entre conditions.','For two cue conditions the z-score pairs (hits, false alarms) are (1.2, −0.3) and (0.7, −0.8). Compute the between-condition difference in d′.'],
    answer:0,solution:'(1.2+0.3) − (0.7+0.8) = 0.',
    correct:['Ces valeurs sont compatibles avec un déplacement du critère. La visibilité subjective exige une mesure dédiée.','These values are consistent with a criterion shift. Subjective visibility requires a dedicated measure.'],
    distractor:['Une augmentation du taux de détection établit à elle seule un accès conscient accru.','Increased hit rate alone establishes greater conscious access.']
  },
  {
    id:'m2-change',domain:'apprentissage',title:['Identifier un effet dans une trajectoire de récupération','Identifying an effect in a recovery trajectory'],
    teaching:['Une amélioration longitudinale peut mêler maturation, récupération spontanée et entraînement. Une comparaison de changements avec un groupe témoin dépend, en l’absence de randomisation, de trajectoires contrefactuelles parallèles. Des mesures répétées avant intervention renseignent cette hypothèse. La perte sélective de participants peut modifier la pente observée.','Longitudinal improvement can combine maturation, spontaneous recovery and training. Without randomisation, comparing changes with a control group relies on parallel counterfactual trends. Repeated pre-intervention measurements inform this assumption. Selective dropout can alter the observed slope.'],
    task:['Avant puis après entraînement, le score moyen passe de 42 à 60. Chez les témoins il passe de 47 à 55. Calculez le gain différentiel. Proposez une mesure de transfert à une tâche non entraînée.','Mean score rises from 42 to 60 after training. Controls improve from 47 to 55. Calculate the differential gain. Propose a transfer measure on an untrained task.'],
    answer:10,solution:'(60−42) − (55−47) = 10.',
    correct:['Un changement de recrutement entre visites peut produire un gain différentiel apparent.','A change in sample composition across visits can produce an apparent differential gain.'],
    distractor:['La soustraction élimine nécessairement tout effet de maturation différentielle.','Subtraction necessarily removes all differential maturation.']
  },
  {
    id:'m2-power',domain:'raisonnement',title:['Dimensionner et critiquer une réplication','Planning and reviewing a replication'],
    teaching:['Prédéfinissez un contraste par personne, un effet minimal pertinent δ et un écart-type des différences σ. Pour un test bilatéral à 5 % et une puissance de 80 %, l’approximation normale donne n ≈ [(1,96+0,84)σ/δ]². Un petit pilote estime σ avec incertitude. Cherchez une estimation indépendante et explicitez les exclusions avant de fixer l’effectif.','Prespecify a within-person contrast, smallest meaningful effect δ and standard deviation of differences σ. For a two-sided 5% test with 80% power the normal approximation gives n ≈ [(1.96+0.84)σ/δ]². A small pilot estimates σ imprecisely. Seek an independent estimate and specify exclusions before fixing recruitment.'],
    task:['Avec σ = 20 ms et δ = 8 ms, calculez l’effectif analysable puis le recrutement pour 20 % de pertes prévues. Saisissez le recrutement arrondi au supérieur. Pour la revue, consignez votre requête bibliographique et demandez à un pair de contester le choix de δ.','With σ = 20 ms and δ = 8 ms, calculate the analysable sample and recruitment for 20% expected attrition. Enter recruitment rounded up. For review, record your literature search and ask a peer to challenge your choice of δ.'],
    answer:62,solution:'n = (2.8 × 20/8)² = 49. ⌈49/0.8⌉ = 62.',
    correct:['La variance des différences appariées inclut la covariance entre mesures.','The variance of paired differences incorporates covariance between measurements.'],
    distractor:['Doubler le nombre d’essais chez une seule personne double le nombre de personnes indépendantes.','Doubling the trials in one person doubles the number of independent people.']
  },
  {
    id:'m2-network-growth',domain:'apprentissage',title:['Suivre le développement d’un réseau','Tracking a developing network'],
    teaching:['Quand des nœuds deviennent détectables au cours du développement, compter les arêtes confond taille et connectivité. Pour un graphe simple non orienté, rapportez les arêtes observées aux N(N−1)/2 possibles. Comparez aussi les mêmes nœuds aux deux visites. Le mouvement et le seuil de détection peuvent modifier les deux estimations.','When nodes become detectable during development, edge counts confound network size and connectivity. For a simple undirected graph, divide observed edges by the N(N−1)/2 possible pairs. Also compare the same nodes across visits. Motion and detection threshold can affect both estimates.'],
    task:['Deux visites donnent 6 nœuds et 9 arêtes puis 8 nœuds et 14 arêtes. Quel est le changement de densité, en points de pourcentage (seconde visite moins première) ? Proposez un contrôle de sensibilité.','Two visits yield 6 nodes with 9 edges and then 8 nodes with 14 edges. What is the change in density in percentage points (second visit minus first)? Propose a sensitivity check.'],
    answer:-10,solution:'100 × (14/28 − 9/15) = −10.',
    correct:['Refaire le calcul sur les nœuds communs à plusieurs seuils teste la robustesse de la trajectoire.','Repeating the common-node analysis across thresholds checks the robustness of the trajectory.'],
    distractor:['Une baisse de densité prouve une perte synaptique individuelle.','A density decrease proves individual synaptic loss.']
  },
  {
    id:'m2-perturb',domain:'attention',title:['Interpréter une réponse à une perturbation','Interpreting a perturbation response'],
    teaching:['Un signal EEG aligné sur une perturbation peut inclure réponse corticale, réponse sensorielle au dispositif et artefact instrumental. Un contrôle simulé apparié sur les indices sensoriels aide à estimer une différence. Inspectez saturation et récupération de l’amplificateur sur les traces brutes avant de choisir la fenêtre d’analyse.','EEG time locked to a perturbation can contain a cortical response, sensory responses to the apparatus and instrumental artefact. A sham control matched for sensory cues helps estimate a difference. Inspect raw traces for amplifier clipping and recovery before choosing the analysis window.'],
    task:['En µV, les moyennes avant et après sont (2, 11) pour la condition active et (1, 7) pour le contrôle. Calculez le contraste corrigé des lignes de base. Si la fenêtre active est saturée, que devient l’interprétation ?','Pre and post means in µV are (2, 11) for the active condition and (1, 7) for sham. Calculate the baseline-corrected contrast. How would clipping in the active window change interpretation?'],
    answer:3,solution:'(11−2) − (7−1) = 3 µV.',
    correct:['La saturation détruit une partie de l’information. Une soustraction du contrôle ne la restaure pas.','Clipping destroys information that sham subtraction cannot restore.'],
    distractor:['Après soustraction, chaque microvolt restant provient nécessairement du cortex ciblé.','After subtraction every remaining microvolt necessarily originates in the targeted cortex.']
  },
  {
    id:'m2-loop',domain:'action',title:['Simuler une boucle décodeur–commande','Simulating a decoder in a control loop'],
    teaching:['À chaque pas, le signal neuronal y dépend de l’erreur de position e. Le décodeur estime cette erreur et le contrôleur corrige le mouvement. Une dérive du gain neuronal modifie donc la dynamique fermée même avec un contrôleur fixe. Comparez erreur finale, dépassement et sensibilité au bruit sur les mêmes perturbations simulées.','At each step the neural signal y depends on position error e. The decoder estimates that error and the controller corrects movement. Neural gain drift changes closed-loop dynamics even with a fixed controller. Compare final error, overshoot and noise sensitivity using identical simulated perturbations.'],
    task:['Simulez trois pas depuis e₀ = 8 avec y = 2e, décodeur ê = y/2 et mise à jour e ← e − 0,5ê. Saisissez e₃. Recommencez avec y = 6e sans recalibrer le décodeur, puis expliquez le changement de signe.','Simulate three steps from e₀ = 8 with y = 2e, decoder ê = y/2 and update e ← e − 0.5ê. Enter e₃. Repeat with y = 6e without recalibrating the decoder and explain the sign change.'],
    answer:1,solution:'8 → 4 → 2 → 1.  y = 6e ⇒ 8 → −4 → 2 → −1.',
    correct:['La dérive du gain provoque ici un dépassement amorti à chaque correction.','Gain drift here produces a damped overshoot on each correction.'],
    distractor:['Un décodeur fixé à la calibration impose la même trajectoire malgré la dérive du signal.','A decoder fixed at calibration forces an identical trajectory despite signal drift.']
  }
];
