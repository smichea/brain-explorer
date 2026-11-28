const topics = text => text.split(' | ');

export const families = {
  percevoir: 'Perception and action', apprendre: 'Learning and memory',
  penser: 'Thinking and communication', reguler: 'Evaluation and self-regulation'
};

export const domains = {
  perception: {
    title: 'Sensory perception', intro: 'Recover a shape, a voice or an odour from incomplete, noisy signals.',
    topics: topics('Form, colour and motion vision | Hearing and auditory scene analysis | Touch, temperature and nociception | Smell and taste | Multisensory integration and psychophysics'),
    question: 'When a flash and a sound appear to come from different places, how does the precision of each cue affect the perceived location?',
    bridge: ['Conditional probability', 'Estimate the probable location of a source given two cues.']
  },
  attention: {
    title: 'Attention', intro: 'Select a relevant signal and sustain that selection over time.',
    topics: topics('Spatial orienting and object-based attention | Feature selection | Sustained attention and vigilance | Divided attention and dual tasks | Attentional capture and disengagement'),
    question: 'Does a spatial cue improve detection or simply encourage a “present” response? Compare hits and false alarms.',
    bridge: ['Conditional probability', 'Estimate P(yes | target) and P(yes | noise) separately.']
  },
  espace: {
    title: 'Space, time and navigation', intro: 'Locate objects, the body and events in reference frames that can change.',
    topics: topics('Egocentric and allocentric reference frames | Navigation and cognitive maps | Path integration and vestibular cues | Mental rotation and visuospatial construction | Duration estimates, order and rhythm'),
    question: 'After walking in the dark, does error in locating the starting point grow with distance travelled or with the number of turns?',
    bridge: ['Vectors', 'Reconstruct a displacement by adding directed segments.']
  },
  action: {
    title: 'Action and motor control', intro: 'Prepare a movement, predict its sensory consequences and correct it in flight.',
    topics: topics('Motor planning and praxis | Proprioception and body schema | Coordination and movement sequencing | Sensorimotor prediction and feedback | Motor adaptation and skill acquisition'),
    question: 'When a cursor suddenly deviates from the hand, when does the curvature of the hand trajectory reveal the first correction?',
    bridge: ['Particle kinematics', 'Derive speed and direction from sampled positions.']
  },
  apprentissage: {
    title: 'Learning', intro: 'Use experience to update a prediction or a policy for choosing actions.',
    topics: topics('Habituation and sensitisation | Pavlovian and instrumental conditioning | Reinforcement learning | Statistical learning | Procedural learning and habits | Generalisation and transfer'),
    question: 'In a model that updates value by α times the prediction error, what observations distinguish a high α from highly variable choices?',
    bridge: ['Sequences', 'Track predicted values over trials for several learning rates.']
  },
  memoire: {
    title: 'Long-term memory', intro: 'Encode an experience, retrieve it from a cue and reconstruct its context.',
    topics: topics('Episodic and autobiographical memory | Semantic memory | Encoding and consolidation | Recall, recognition and source memory | Forgetting, interference and reconsolidation | Prospective memory'),
    question: 'Two lists learned with equal delays differ in similarity. Does similarity predict recall intrusions beyond the effect of elapsed time?',
    bridge: ['The exponential function', 'Use exponential decay as a baseline for recall as a function of delay.']
  },
  travail: {
    title: 'Working memory', intro: 'Keep representations available during a calculation, a sentence or a change of instructions.',
    topics: topics('Verbal maintenance and rehearsal | Visuospatial maintenance | Updating and manipulation | Feature and context binding | Capacity, precision and interference'),
    question: 'As the number of colours to remember increases, are colour-wheel errors more dispersed or are more responses independent of the target?',
    bridge: ['Random variables', 'Compare the error distributions predicted by reduced precision and by random guesses.']
  },
  concepts: {
    title: 'Concepts and knowledge', intro: 'Group experiences, extract common properties and apply that knowledge again.',
    topics: topics('Categorisation and prototypes | Semantic representations | Schemas and relational knowledge | Abstraction and conceptual combination | Number, magnitude and symbolic representations'),
    question: 'Is an atypical object classified by its proximity to the average prototype or to the nearest learned exemplar?',
    bridge: ['Vectors', 'Represent objects by their features and compare distances in feature space.']
  },
  controle: {
    title: 'Executive functions', intro: 'Maintain a goal and reorganise behaviour when a habitual response becomes inappropriate.',
    topics: topics('Goal and rule maintenance | Response inhibition and selection | Flexibility and task switching | Hierarchical planning | Error monitoring and control adjustment'),
    question: 'After a rule switch, does the response-time cost persist when the preparation interval increases while difficulty stays constant?',
    bridge: ['Descriptive statistics', 'Compare response-time medians and quantiles on repeat and switch trials.']
  },
  raisonnement: {
    title: 'Reasoning and imagination', intro: 'Draw an inference, simulate a possibility and search for a solution to a novel problem.',
    topics: topics('Deduction and logical reasoning | Induction and causal inference | Analogy and structural transfer | Problem solving and calculation | Mental imagery and counterfactual simulation | Creativity and divergent thinking'),
    question: 'Given a rule “if P then Q”, which observations do people spontaneously seek, and which observations could refute the rule?',
    bridge: ['Logic and sets', 'Establish the truth conditions of an implication and its converse.']
  },
  langage: {
    title: 'Language', intro: 'Derive meaning from speech, sign or writing and produce an utterance suited to its context.',
    topics: topics('Phonology and segmentation | Lexicon and morphology | Syntax and composition of meaning | Pragmatics and discourse | Production and comprehension of spoken and signed languages | Reading and writing'),
    question: 'Is the same ambiguous sound segment identified differently depending on its preceding lexical context?',
    bridge: ['Sound and propagation', 'Identify the physical properties of an acoustic stimulus before interpreting its categorisation.']
  },
  social: {
    title: 'Social cognition', intro: 'Interpret signals from other people and coordinate decisions with a partner.',
    topics: topics('Faces, gaze and biological motion | Joint attention and imitation | Mentalising and perspective taking | Empathy and emotion understanding | Cooperation, norms and moral judgement'),
    question: 'A human and a machine make exactly the same sequence of choices. Does a belief about the partner’s identity change predictions of the next choice?',
    bridge: ['Conditional probability', 'Express a prediction of the partner’s choice given their shared history.']
  },
  affect: {
    title: 'Emotion and motivation', intro: 'Assign affective value to events and mobilise effort in pursuit of a goal.',
    topics: topics('Valence and emotional arousal | Threat and safety appraisal | Pleasure, wanting and reward anticipation | Effort, vigour and persistence | Emotion regulation'),
    question: 'With reward held constant, how can the point at which someone stops choosing the demanding option help estimate the subjective cost of effort?',
    bridge: ['Functions and variation', 'Plot subjective value against cost and locate an indifference point.']
  },
  decision: {
    title: 'Judgement and decision-making', intro: 'Combine evidence, evaluate options and choose under time pressure or uncertainty.',
    topics: topics('Perceptual decisions and evidence accumulation | Value, risk and ambiguity | Intertemporal choice | Exploration and exploitation | Speed–accuracy trade-off'),
    question: 'In a two-choice task, do a lower decision threshold and poorer sensory evidence produce the same response-time and error distributions?',
    bridge: ['Sums of random variables', 'Model the accumulation of noisy increments over a trial.']
  },
  conscience: {
    title: 'Consciousness, self and metacognition', intro: 'Study which information becomes reportable and how people estimate the reliability of their judgements.',
    topics: topics('Conscious access and masking | Subjective experience and perceptual reports | Metacognition and confidence | Sense of agency and self-representation | Spontaneous thought and mind-wandering'),
    question: 'Among responses given with 80% confidence, are 80% correct? Does calibration vary at equal perceptual accuracy?',
    bridge: ['Descriptive statistics', 'Construct a calibration curve by grouping trials by reported confidence.']
  },
  rythmes: {
    title: 'Brain states and bodily regulation', intro: 'Study how the internal environment and the sleep–wake cycle modulate other functions.',
    topics: topics('Interoception and body perception | Homeostasis, thirst and hunger | Arousal and levels of vigilance | Sleep and circadian rhythms | Modulation of cognition by stress'),
    question: 'How could one separate circadian phase from time awake when studying vigilance? What does using melatonin concentration as a phase marker contribute?',
    bridge: ['Concentration in solution', 'Relate amount of substance, sample volume and units on a hormone concentration curve.']
  }
};
