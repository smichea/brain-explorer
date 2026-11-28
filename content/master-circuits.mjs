export const circuits = [
  {
    id:'m2-conductance',domain:'action',title:['Séparer conductance et force électromotrice','Separating conductance and driving force'],
    teaching:['Dans une simulation sous tension imposée, I(V,t) = g(V,t)(V−E). Deux courants de pointe obtenus à des tensions différentes combinent activation et variation de force électromotrice. À tension de retour commune, le courant initial de queue reflète les canaux encore ouverts juste après le saut. La séparation suppose une tension effectivement contrôlée et une cinétique plus lente que la mesure.',
    'In a simulated voltage clamp, I(V,t) = g(V,t)(V−E). Peak currents at different voltages combine activation with altered driving force. At a common return potential, initial tail current reflects channels still open just after the step. This separation assumes adequate voltage control and kinetics slower than the measurement.'],
    task:['Le potentiel d’inversion vaut −80 mV, le retour −50 mV. Deux préactivations donnent des courants de queue sortants de 60 et 150 pA. Estimez la différence de conductance en nS. Prédisez ce qui arriverait au signe du courant si le retour passait à −90 mV.',
    'Reversal is −80 mV and the return step is −50 mV. Two conditioning steps yield outward tail currents of 60 and 150 pA. Estimate the conductance difference in nS. Predict what happens to current sign at a return potential of −90 mV.'],
    answer:3,solution:'Δg = (150−60)/(−50+80) = 3 nS ; V−E < 0 à −90 mV / at −90 mV.',
    correct:['Un courant nul à l’inversion est compatible avec une conductance élevée.','Zero current at reversal is compatible with high conductance.'],distractor:['Un courant nul à l’inversion implique que tous les canaux sont fermés.','Zero current at reversal implies all channels are closed.']
  },
  {
    id:'m2-synapse',domain:'apprentissage',title:['Identifier un modèle de libération synaptique','Identifying a synaptic release model'],
    teaching:['Un modèle binomial comporte N sites indépendants, une probabilité de libération p et une amplitude quantale fixe q. Pour une réponse X, E[X]=Npq et Var[X]=Np(1−p)q². Cette relation permet de combiner moyenne et variance avec une mesure indépendante de q. Une variation de taille quantale ou de probabilité entre sites remet en cause cette identification.',
    'A binomial model has N independent sites, release probability p and fixed quantal amplitude q. Response mean is Npq and variance is Np(1−p)q². Combine these moments with an independent q estimate to identify parameters. Variation in quantal size or release probability across sites challenges identification.'],
    task:['Après correction du bruit, la moyenne est 20 pA et la variance 60 pA². Avec q = 5 pA, estimez p puis N. Saisissez N.','After noise correction the mean is 20 pA and variance 60 pA². With q = 5 pA estimate p, then N. Enter N.'],
    answer:10,solution:'p = 1 − 60/(5 × 20) = 0.4 ; N = 20/(0.4 × 5) = 10.',
    correct:['Le taux de réponses nulles fournit une prédiction supplémentaire, (1−p)ᴺ.','The failure rate supplies an additional prediction, (1−p)ᴺ.'],distractor:['Moyenne et variance identifient trois paramètres libres sans aucune hypothèse sur q.','Mean and variance identify three free parameters without any assumption about q.']
  },
  {
    id:'m2-plasticity',domain:'apprentissage',title:['Relier corrélation temporelle et plasticité','Linking temporal correlation to plasticity'],
    teaching:['Dans une règle de plasticité par paires, Δt = tpost − tpre détermine le signe de la modification. Pour un décalage positif, Δw = A₊ exp(−Δt/τ₊) ; pour un décalage négatif, Δw = −A₋ exp(Δt/τ₋). Le changement moyen dépend de toute la distribution des décalages et de la convention d’appariement. L’ordre temporel ne suffit donc pas à prédire la modification moyenne.',
    'Under a pair-based plasticity rule, Δt = tpost − tpre determines the sign of change. Positive lags give Δw = A₊ exp(−Δt/τ₊); negative lags give Δw = −A₋ exp(Δt/τ₋). Mean change depends on the full lag distribution and pairing convention. Temporal order alone is insufficient to predict mean change.'],
    task:['Dans une simulation additive sans saturation, 12 paires positives et 8 négatives sont isolées. Pour chaque paire exp(−|Δt|/τ) = 0,5. A₊ = 0,04 et A₋ = 0,05. Calculez la variation totale du poids.',
    'An additive simulation without saturation has 12 isolated positive and 8 isolated negative pairs. For each pair exp(−|Δt|/τ) = 0.5. A₊ = 0.04 and A₋ = 0.05. Compute total weight change.'],
    answer:0.04,solution:'12 × 0.04/2 − 8 × 0.05/2 = 0.04.',
    correct:['À taux de décharge identiques, permuter les temps peut modifier le poids final.','At equal firing rates, shuffling spike times can alter final weight.'],distractor:['Dans ce modèle, les seuls nombres de décharges pré et postsynaptiques imposent le poids final.','In this model presynaptic and postsynaptic spike counts alone determine final weight.']
  },
  {
    id:'m2-bifurcation',domain:'rythmes',title:['Diagnostiquer une bifurcation à partir de sa forme normale','Diagnosing a bifurcation from its normal form'],
    teaching:['Dans dx/dt = μx − x³, les points fixes sont les racines de la dérive. Pour μ négatif, seule l’origine existe et attire localement. Pour μ positif, deux branches supplémentaires apparaissent. Le signe de la dérivée au point fixe détermine sa stabilité. Le ralentissement du retour après une perturbation faible est une signature testable au voisinage du seuil.',
    'In dx/dt = μx − x³, equilibria are zeros of the drift. For negative μ only the locally attracting origin exists. For positive μ two additional branches appear. Drift derivative at an equilibrium determines its stability. Slower recovery after a weak perturbation is a testable signature near threshold.'],
    task:['À μ = 0,25, trouvez le point fixe positif, linéarisez la dérive autour de lui et calculez le temps de relaxation à 1/e en unités du modèle.','At μ = 0.25 find the positive equilibrium, linearise the drift there and compute the 1/e relaxation time in model units.'],
    answer:2,solution:'x* = 0.5 ; f′(x*) = 0.25 − 3 × 0.25 = −0.5 ; τ = 2.',
    correct:['Deux amas dans un histogramme guident le test mais ne suffisent pas à identifier la dynamique.','Two clusters in a histogram motivate a test but do not uniquely identify the dynamics.'],distractor:['Deux amas observés suffisent pour établir cette forme normale exacte.','Two observed clusters establish this exact normal form.']
  },
  {
    id:'m2-feedback',domain:'action',title:['Stabilité d’une interface en boucle fermée','Closed-loop interface stability'],
    teaching:['Dans une interface simulée, l’erreur du curseur suit eₖ₊₁ = eₖ − g eₖ₋₁ lorsque la correction arrive avec un pas de retard. Tester uniquement le décodeur hors ligne ignore cette dynamique. Pour cette récurrence, les racines du polynôme λ² − λ + g déterminent le comportement de l’erreur et la stabilité exige que chaque module soit inférieur à un.',
    'In a simulated interface, cursor error follows eₖ₊₁ = eₖ − g eₖ₋₁ when correction arrives one sample late. Testing the decoder offline alone ignores this dynamics. The roots of λ² − λ + g determine error behaviour and stability requires both moduli below one.'],
    task:['Pour g = 0,81, calculez le module commun des racines complexes et comparez à la boucle sans retard eₖ₊₁ = (1−g)eₖ. Saisissez le module avec retard.',
    'For g = 0.81 calculate the common modulus of the complex roots and compare it with the delay-free loop eₖ₊₁ = (1−g)eₖ. Enter the delayed modulus.'],
    answer:0.9,solution:'λ₁λ₂ = g = |λ|² ; |λ| = 0.9 ; |1−g| = 0.19.',
    correct:['Un gain supérieur à un peut déstabiliser la boucle retardée même si la boucle instantanée reste stable.','A gain above one can destabilise the delayed loop even while the instantaneous loop remains stable.'],distractor:['Un délai fixe laisse toujours les pôles du système inchangés.','A fixed delay always leaves system poles unchanged.']
  }
];
