// Original quantitative seminars. Each exercise uses simulated observations.
import { cognition } from './master-cognition.mjs';
import { methods } from './master-methods.mjs';
import { circuits } from './master-circuits.mjs';

export const master = [
  ...circuits,
  ...cognition,
  ...methods,
  {
    id:'m2-membrane', domain:'action', title:['Inférer la conductance membranaire','Inferring membrane conductance'],
    teaching:['Sous le seuil, C dV/dt = −g(V−E) + I. Un échelon de courant produit une relaxation exponentielle de constante τ = C/g et un plateau ΔV = I/g. Le plateau seul identifie g, tandis que le transitoire contraint C. Ajuster conjointement plusieurs amplitudes permet de chercher une violation de la linéarité dans les résidus.',
      'Below threshold, C dV/dt = −g(V−E) + I. A current step produces exponential relaxation with τ = C/g and plateau ΔV = I/g. The plateau identifies g, while the transient constrains C. Fit several amplitudes jointly and inspect residuals for departures from linearity.'],
    task:['Un courant de 80 pA produit un plateau de 8 mV et une constante de 12 ms. Estimez C en pF, puis prédisez le plateau pour 40 pA. Saisissez C.','An 80 pA step produces an 8 mV plateau with a 12 ms time constant. Estimate C in pF and predict the plateau for 40 pA. Enter C.'],
    answer:120, solution:'g = 80/8 = 10 nS ; C = 12 × 10 = 120 pF ; ΔV(40 pA) = 4 mV.',
    correct:['Une capacité apparente qui varie avec le courant invite à tester le modèle passif.','An apparent capacitance that varies with current calls the passive model into question.'],
    distractor:['La constante de temps seule identifie séparément g et C.','The time constant alone identifies g and C separately.']
  },
  {
    id:'m2-stability',domain:'rythmes',title:['Stabilité locale d’un circuit récurrent','Local stability of a recurrent circuit'],
    teaching:['Au voisinage d’un point fixe, une perturbation x évolue selon dx/dt = Jx. La partie réelle des valeurs propres règle la décroissance ou la croissance ; leur partie imaginaire règle la pulsation. Un spectre expérimental présente aussi des pics lorsque du bruit excite un foyer stable.',
      'Near a fixed point, a perturbation x evolves as dx/dt = Jx. Eigenvalue real parts determine decay or growth and imaginary parts set angular frequency. Experimental spectra can also exhibit peaks when noise drives a stable focus.'],
    task:['J = [[−2, −12],[3, −2]] en s⁻¹. Déterminez les valeurs propres et le temps de décroissance de l’enveloppe à 1/e. Saisissez ce temps en secondes.','J = [[−2, −12],[3, −2]] in s⁻¹. Find the eigenvalues and the time for the envelope to decay to 1/e. Enter that time in seconds.'],
    answer:0.5,solution:'(λ + 2)² + 36 = 0 ; λ = −2 ± 6i ; τ = 1/2 = 0.5 s.',
    correct:['Le modèle prédit une oscillation amortie après une impulsion.','The model predicts a damped oscillation after an impulse.'],distractor:['La paire complexe garantit un cycle limite autonome.','The complex pair guarantees an autonomous limit cycle.']
  },
  {
    id:'m2-encoding',domain:'perception',title:['Comparer deux modèles d’encodage neuronal','Comparing neural encoding models'],
    teaching:['Dans un modèle de comptage de Poisson, la log-vraisemblance d’une fenêtre est k log μ − μ − log(k!). Le rapport de vraisemblance compare des prédictions sur des fenêtres tenues à l’écart de l’ajustement. La surdispersion et la dépendance temporelle limitent la portée de l’hypothèse de Poisson.',
      'Under a Poisson count model, window log likelihood is k log μ − μ − log(k!). A likelihood ratio compares predictions on windows held out from fitting. Overdispersion and temporal dependence limit the Poisson assumption.'],
    task:['Sur deux fenêtres test, k = (0,4). A prédit μ = (1,3), B prédit (2,2). Calculez log L(A) − log L(B) en nats, arrondi à deux décimales.','On two test windows k = (0,4). A predicts μ = (1,3), B predicts (2,2). Compute log L(A) − log L(B) in nats, rounded to two decimals.'],
    answer:1.62,solution:'Σ[k log(μA/μB) − (μA−μB)] = 4 log(3/2) = 1.62.',
    correct:['Les deux modèles prédisent le même total ; le gain porte ici sur sa répartition.','Both models predict the same total. The gain comes from its allocation across windows.'],distractor:['Le gain démontre que le taux moyen total prédit par A est supérieur.','The gain demonstrates that A predicts a higher overall mean rate.']
  },
  {
    id:'m2-fmri',domain:'attention',title:['Estimer un contraste en IRMf','Estimating an fMRI contrast'],
    teaching:['Le modèle linéaire général relie le signal BOLD à des régresseurs de tâche convolués par une réponse hémodynamique et à des nuisances. La variance d’un contraste cᵀβ dépend des covariances entre coefficients. Pour inférer au niveau de la population, on transporte les contrastes individuels vers un second niveau.',
      'The general linear model links BOLD signal to task regressors convolved with a haemodynamic response and to nuisance terms. The variance of contrast cᵀβ depends on coefficient covariances. Population inference carries individual contrasts to a second level.'],
    task:['βA = 1,4 et βB = 0,8. Les variances estimées sont 0,04 et 0,09 et leur covariance 0,02. Calculez le rapport contraste A−B / erreur standard.','βA = 1.4 and βB = 0.8. Estimated variances are 0.04 and 0.09 and covariance is 0.02. Compute contrast A−B divided by its standard error.'],
    answer:2,solution:'SE = √(0.04 + 0.09 − 2 × 0.02) = 0.3 ; t = 0.6/0.3 = 2.',
    correct:['Ignorer une autocorrélation résiduelle peut fausser la covariance estimée.','Ignoring residual autocorrelation can distort the estimated covariance.'],distractor:['Ce rapport individuel fournit directement une probabilité d’activation pour toute la population.','This individual ratio directly gives an activation probability for the entire population.']
  },
  {
    id:'m2-eeg',domain:'conscience',title:['Séparer puissance évoquée et puissance totale','Separating evoked and total power'],
    teaching:['À une fréquence et un instant fixés, chaque essai EEG donne un coefficient complexe z. La puissance totale moyenne vaut E|z|² ; la puissance verrouillée en phase vaut |Ez|². L’ordre entre moyenne et module modifie donc la question expérimentale. Référence, fenêtre et ligne de base doivent être identiques entre conditions.',
      'At a fixed time and frequency each EEG trial yields a complex coefficient z. Mean total power is E|z|², while phase-locked power is |Ez|². The order of averaging and taking magnitude changes the experimental question. Match reference, window and baseline across conditions.'],
    task:['Quatre essais donnent z = 2, −2, 2i, −2i. Soustrayez la puissance de la moyenne complexe de la moyenne des puissances.','Four trials give z = 2, −2, 2i, −2i. Subtract power of the complex mean from mean trial power.'],
    answer:4,solution:'Ez = 0 ; E|z|² = (4+4+4+4)/4 = 4.',
    correct:['Une composante peut être forte dans chaque essai et absente de la moyenne évoquée.','A component can be strong in each trial and absent from the evoked average.'],distractor:['La moyenne complexe nulle impose une puissance individuelle nulle.','Zero complex mean requires zero individual power.']
  },
  {
    id:'m2-validation',domain:'decision',title:['Valider un décodeur sur un participant inédit','Validating a decoder on an unseen participant'],
    teaching:['Si la cible d’inférence est un nouvel individu, l’unité de séparation entraînement-test est le participant. Une validation imbriquée choisit les hyperparamètres dans les seuls plis internes. Le centrage, la sélection de variables et le réglage des seuils suivent la même frontière. Comparer ensuite les performances au niveau des personnes évite de surpondérer les longues sessions.',
      'When inference targets a new individual, split training and test data by participant. Nested validation selects hyperparameters only in inner folds. Scaling, feature selection and threshold tuning follow the same boundary. Aggregate results at participant level to avoid overweighting long sessions.'],
    task:['Trois participants externes ont respectivement 9/10, 6/10 et 50/100 essais corrects. Calculez l’exactitude moyenne par participant en pourcentage, arrondie à deux décimales.','Three held-out participants score 9/10, 6/10 and 50/100. Compute participant-average accuracy in percent, rounded to two decimals.'],
    answer:66.67,solution:'100 × (0.9 + 0.6 + 0.5)/3 = 66.67 %.',
    correct:['Un test par permutation doit respecter la structure d’échangeabilité du protocole.','A permutation test must respect the exchangeability structure of the design.'],distractor:['Mélanger librement tous les essais entre personnes préserve toujours le test nul.','Freely shuffling all trials across individuals always preserves the null test.']
  }
,
  {
    id:'m2-projet-indices',domain:'perception',title:['Projet de recherche · la fiabilité change-t-elle le poids visuel ?', 'Research project · does reliability change visual weight?'],
    teaching:['Deux hypothèses prédisent la position perçue lorsque le son est à 0° et le flash décalé. M0 attribue un poids visuel fixe. M1 permet un poids différent selon la netteté du flash. Le CSV contient 24 participants simulés, deux conditions et quatre décalages visuels signés en degrés. La dernière colonne est la position rapportée. Précisez avant analyse quelle population et quelle mesure d’erreur répondent à la question.',
    'Two hypotheses predict perceived position when the sound is at 0° and the flash is displaced. M0 assigns a fixed visual weight. M1 allows separate weights for clear and noisy flashes. The CSV contains 24 simulated participants, two conditions and four signed visual disparities in degrees. The last column is reported position. Specify the target population and loss function before analysis.'],
    task:['Pour chaque participant, ajustez par moindres carrés sur les 23 autres une droite commune (M0), puis une droite par condition (M1), chacune avec intercept. Calculez sur les essais exclus la racine de l’erreur quadratique moyenne par modèle. Saisissez la moyenne sur les personnes de RMSE(M0) − RMSE(M1), en degrés, arrondie au centième.',
    'For each participant, fit a common least-squares line (M0) and condition-specific lines (M1), each with intercept, on the other 23 people. Compute each model’s root mean squared error on the held-out trials. Enter the participant-average RMSE(M0) − RMSE(M1) in degrees, rounded to two decimals.'],
    answer:0.70,solution:'24 évaluations / 24 held-out evaluations · mean(RMSE₀ − RMSE₁) ≈ 0.70°.',
    correct:['La généralisation à un participant simulé soutient des poids dépendant de la condition. D’autres mécanismes peuvent produire les mêmes pentes.','Generalisation to a simulated participant supports condition-dependent weights. Other mechanisms can produce the same slopes.'],
    distractor:['Le gain prédictif identifie le mécanisme neural qui réalise le calcul.','The predictive gain identifies the neural mechanism that implements the computation.']
  }
];
