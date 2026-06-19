(() => {
  'use strict';

  const STORAGE_KEY = 'genesis_ascension_proto_public_alpha_1_0';
  const SAVE_VERSION = 97;
  const CONSTELLATION_REQUIRED = 7;
  const TAU = Math.PI * 2;

  const stages = [
    { id: 0, title: 'Étape 0 — Le Néant absolu', subtitle: 'Rien ne répond encore.', whisper: 'Clique dans le vide.', threshold: 0, req: { intensity: 0, stability: 0, resonance: 0, structure: 0 }, image: 'assets/backgrounds/00.jpg', bgOpacity: 1, coreOpacity: 0.0, lore: 'Rien ne répond encore.' },
    { id: 1, title: 'Étape 1 — Quelque chose commence', subtitle: 'Une impulsion naît.', whisper: 'Une minuscule lueur apparaît.', threshold: 2.5, req: { intensity: 0, stability: 0, resonance: 0, structure: 0 }, image: 'assets/backgrounds/01.jpg', bgOpacity: 1, coreOpacity: .26, lore: 'Une impulsion traverse le rien.' },
    { id: 2, title: 'Étape 2 — Première perception', subtitle: 'Présence: naissante', whisper: 'Le vide commence à répondre.', threshold: 14, req: { intensity: 0, stability: 0, resonance: 0, structure: 0 }, image: 'assets/backgrounds/02.jpg', bgOpacity: 1, coreOpacity: .38, lore: 'La présence devient perceptible.' },
    { id: 3, title: 'Étape 3 — La pulsation', subtitle: 'Le noyau respire.', whisper: 'Choisis un rythme.', threshold: 52.5, req: { intensity: 0, stability: 0, resonance: 0, structure: 0 }, image: 'assets/backgrounds/03.jpg', bgOpacity: 1, coreOpacity: .55, lore: 'Le noyau respire pour la première fois.' },
    { id: 4, title: 'Étape 4 — La première mesure', subtitle: 'Le vide accepte une première mesure.', whisper: 'L’Énergie de vie se révèle.', threshold: 160, req: { intensity: 0, stability: 0, resonance: 0, structure: 0 }, image: 'assets/backgrounds/04.jpg', bgOpacity: 1, coreOpacity: .68, lore: 'La vibration devient assez stable pour être mesurée.' },
    { id: 5, title: 'Étape 5 — Les premiers choix', subtitle: 'Le choix façonne la voie.', whisper: 'Intensité, Stabilité, Résonance.', threshold: 475, req: { intensity: 0, stability: 0, resonance: 0, structure: 0 }, image: 'assets/backgrounds/05.jpg', bgOpacity: 1, coreOpacity: .78, lore: 'Trois voies naissent: Intensité, Stabilité, Résonance.' },
    { id: 6, title: 'Étape 6 — Le souffle autonome', subtitle: 'Le noyau respire sans toi.', whisper: 'Le Néant apprend à respirer seul.', threshold: 950, req: { intensity: 0, stability: 0, resonance: 0, structure: 0 }, image: 'assets/backgrounds/06.jpg', bgOpacity: 1, coreOpacity: .85, lore: 'Le noyau respire sans toi.' },
    { id: 7, title: 'Étape 7 — Constellation du Néant', subtitle: 'Les fragments dessinent une première forme.', whisper: 'Forme sept fragments et équilibre les trois voies.', threshold: 2200, req: { intensity: 0, stability: 0, resonance: 0, structure: 0 }, image: 'assets/backgrounds/07.jpg', bgOpacity: 1, coreOpacity: .92, lore: 'Le Néant commence à dessiner une constellation.' },
    { id: 8, title: 'Étape 8 — Compression du Noyau', subtitle: 'La forme se condense en un point stable.', whisper: 'Concentre l’énergie dans le noyau.', threshold: 5800, req: { intensity: 4, stability: 4, resonance: 4, fragments: CONSTELLATION_REQUIRED }, image: 'assets/backgrounds/08.jpg', bgOpacity: 1, coreOpacity: 1, lore: 'La constellation se contracte autour du noyau.' },
    { id: 9, title: 'Étape 9 — Ouverture de l’Espace', subtitle: 'Le Néant contient une direction.', whisper: 'Achève les trois voies et ouvre l’Espace.', threshold: 13800, req: { intensity: 5, stability: 5, resonance: 5 }, image: 'assets/backgrounds/09.jpg', bgOpacity: 1, coreOpacity: 1, lore: 'Le Néant ne contient plus seulement un point. Il contient une direction.' }
  ];

  const FINAL_SPACE_ENERGY = 24600;

  const stageTranslations = {
    en: {
      0: { title: 'Stage 0 — Absolute Void', subtitle: 'Nothing responds yet.', whisper: 'Click into the void.', lore: 'Nothing responds yet.' },
      1: { title: 'Stage 1 — Something begins', subtitle: 'An impulse is born.', whisper: 'A tiny glow appears.', lore: 'An impulse crosses the nothingness.' },
      2: { title: 'Stage 2 — First perception', subtitle: 'Presence: nascent', whisper: 'The void begins to answer.', lore: 'Presence becomes perceptible.' },
      3: { title: 'Stage 3 — The pulse', subtitle: 'The core breathes.', whisper: 'Choose a rhythm.', lore: 'The core breathes for the first time.' },
      4: { title: 'Stage 4 — The first measure', subtitle: 'The void accepts a first measure.', whisper: 'Life Energy is revealed.', lore: 'The vibration becomes stable enough to be measured.' },
      5: { title: 'Stage 5 — The first choices', subtitle: 'Choice shapes the path.', whisper: 'Intensity, Stability, Resonance.', lore: 'Three paths are born: Intensity, Stability, Resonance.' },
      6: { title: 'Stage 6 — The autonomous breath', subtitle: 'The core breathes without you.', whisper: 'The Void learns to breathe alone.', lore: 'The core breathes without you.' },
      7: { title: 'Stage 7 — Constellation of the Void', subtitle: 'The fragments draw a first form.', whisper: 'Shape seven fragments and balance the three paths.', lore: 'The Void begins to draw a constellation.' },
      8: { title: 'Stage 8 — Compression of the Core', subtitle: 'The form condenses into a stable point.', whisper: 'Concentrate energy into the core.', lore: 'The constellation contracts around the core.' },
      9: { title: 'Stage 9 — Opening of Space', subtitle: 'The Void contains a direction.', whisper: 'Complete the three paths and open Space.', lore: 'The Void no longer contains only a point. It contains a direction.' }
    }
  };

  const I18N = {
    fr: {
      documentTitle: 'Genesis Ascension — Ver. Alpha 1.0', gameAria: 'Genesis Ascension prototype évolution contemplative', coreAria: 'Donner une impulsion au Néant',
      resourceKicker: 'Ressource', lifeEnergy: 'Énergie de vie', evolutionGauge: 'Jauge d’évolution', presenceMute: 'Présence: muette', presenceNascent: 'Présence: naissante', presenceStable: 'Présence: stable', clickLabel: 'clic', stageGaugeFull: 'Jauge d’étape pleine', towardNextThreshold: 'vers le prochain seuil',
      feedAction: 'Nourrir l’impulsion', stabilizeAction: 'Ancrer la vibration', resonateAction: 'Laisser résonner', generateEnergy: 'Génère l’énergie', strengthenPassive: 'Renforce le passif', chargeEchoes: 'Charge les échos', recharge: 'Recharge…',
      pathsAria: 'Voies fondamentales', intensity: 'Intensité', stability: 'Stabilité', resonance: 'Résonance', level: 'Niveau', cost: 'Coût', branchIntensityEffect: 'Amplifie l’impulsion', branchStabilityEffect: 'Renforce le passif', branchResonanceEffect: 'Amplifie les échos',
      manifestation: 'Manifestation', voidAwakening: 'Néant en éveil', voidCrystallization: 'Cristallisation du Néant', naturalCycle: 'Cycle naturel: Impulsion → Résonance → Ancrage.', constellationAria: 'Constellation du Néant', fixConstellationFragmentAria: 'Fixer un fragment de Constellation',
      fleetingManifestation: 'Manifestation fugitive', stage6: 'Étape 6', intactSilence: 'Silence intact', phenomenaWaiting: 'Les premiers phénomènes attendent que le Néant se soutienne de lui-même.', attractPhenomenon: 'Attirer un phénomène', locked: 'Verrouillé',
      thresholdPreview: 'Préfiguration du Seuil', stage7: 'Étape 7', power: 'Puissance', frequency: 'Fréquence', form: 'Forme', soonEachGesture: 'Bientôt, chaque geste préparera une part du passage.',
      objectiveKicker: 'Objectif', formConstellation: 'Former la Constellation', objectivesStage7: 'Les objectifs apparaîtront à l’étape 7.', objectivesIncomplete: 'Objectifs incomplets', finalVoidObjectivesAria: 'Objectifs de fin du Néant', evolutionGaugeLabel: 'Jauge d’évolution', constellation: 'Constellation', compression: 'Compression', core: 'Noyau central',
      era1: 'Ère 1', synthesis: 'Synthèse', condensePoint: 'Condenser le point', transformEnergyCompression: 'Transforme l’énergie en compression.', coreDensifies: 'Le noyau se densifie par paliers.', passToOpening: 'Passer à l’ouverture', incompleteCompression: 'Compression incomplète',
      stage9: 'Étape 9', openingSpace: 'Ouverture de l’Espace', threePathsJoin: 'Les trois voies se rejoignent dans une direction.', openSpace: 'Ouvrir l’Espace',
      navAria: 'Navigation principale', node: 'Nœud', paths: 'Voies', harmony: 'Harmonie', threshold: 'Seuil', archives: 'Archives',
      intro: 'Intro - Void before dawn', musicAria: 'Lecteur audio intro', musicPositionAria: 'Position de la musique', play: 'Lecture', stop: 'Stop', loopOn: 'Boucle: on', loopOff: 'Boucle: off', soundOn: 'Son: on', soundOff: 'Son: off', volume: 'Vol', language: 'Langue', reset: 'Réinitialiser',
      openingLine1: 'Le point n’était pas une fin.', openingLine2: 'C’était une porte.', openingLine3: 'L’Ère de l’Espace attend.', voidEraCompleteAria: 'Ère du Néant complète', voidEraComplete: 'Ère du Néant complète', voidBecameContainer: 'Le vide est devenu contenant.', nextEraSpace: 'Prochaine étape: l’Ère de l’Espace.', endThanks: "Merci d'avoir essayé le prototype expérimental immersif visuel et sonore de Genesis Ascension", returnToVoid: 'Revenir au Néant', restart: 'Recommencer',
      phenomenonSilentWaveName: 'Onde silencieuse', phenomenonSilentWaveDetail: 'Pendant un court temps, Laisser résonner produit plus d’énergie, plus de résidu et dure plus longtemps.', phenomenonVoidContractionName: 'Contraction du vide', phenomenonVoidContractionDetail: 'Le Néant se contracte: Nourrir l’impulsion et Ancrer la vibration deviennent plus puissants.', phenomenonPrimordialCalmName: 'Calme primordial', phenomenonPrimordialCalmDetail: 'Le noyau respire seul: le revenu passif augmente fortement et les fragments mûrissent doucement.',
      silenceWaveToast: 'Le silence renvoie une onde faible.', phenomenonDissipates: 'Le phénomène se dissipe.', phenomenaBornStage6: 'Les phénomènes naîtront à l’étape 6.', phenomenonAlreadyActive: 'Un phénomène est déjà actif.', resonancePossibleIn: 'Résonance possible dans {seconds} s.', phenomenonAppears: '{name} apparaît.',
      fragmentAvailableOne: 'Fragment disponible: clique le prochain point.', fragmentsAvailableMany: '{count} fragments disponibles.', constellationCompleteToast: 'La Constellation est complète.', clickNextLight: 'Clique le prochain point lumineux, de gauche à droite.', noFragmentAvailable: 'Aucun fragment disponible à dépenser.', sevenFragmentsRespond: 'Les sept fragments se répondent.', fragmentSpent: 'Fragment dépensé: {current}/{total} fixés.', spendFragmentsOnLights: 'Dépense tes fragments sur les points lumineux.',
      impulseNotCharged: 'L’impulsion n’est pas encore chargée.', impulseFed: 'Impulsion nourrie: +{amount} énergie.', anchorRecharge: 'L’ancrage se recharge.', needVibrationOrEchoes: 'Il faut d’abord créer de la vibration ou des échos.', passiveReinforced: 'Flux continu renforcé: +{amount} / s.', resonanceRecharge: 'La résonance se recharge.', feedImpulseFirst: 'Nourris d’abord l’impulsion pour créer une mémoire vibratoire.', vibrationResonates: 'La vibration résonne: +{amount} sur {duration} s.', missingLifeEnergy: 'Il manque {amount} Énergie de vie.',
      upgradeIntensityToast: 'L’impulsion s’intensifie.', upgradeStabilityToast: 'La structure tient plus longtemps.', upgradeResonanceToast: 'Le silence sait maintenant répondre.', coreAlreadyCondensed: 'Le noyau est déjà condensé.', coreCompressionToast: 'Compression du Noyau: +{amount}%.', compressionObjectivesIncomplete: 'Les objectifs de compression ne sont pas encore complets.', spaceOpeningPossible: 'L’ouverture de l’Espace devient possible.', finalObjectivesIncomplete: 'Les objectifs finaux ne sont pas encore complets.', voidOpens: 'Le Néant s’ouvre.', returnVoidThreshold: 'Retour au seuil du Néant.', resetConfirm: 'Réinitialiser cette genèse ?', restartConfirm: 'Recommencer depuis le Néant ?', languageChanged: 'Langue changée: français.',
      compressionComplete: 'Compression complète', newCompressionAction: 'Nouvelle action: transforme l’énergie disponible en Compression du Noyau.', stageOf: 'Étape {stage} sur 9', readyForStage9: 'Prêt pour l’étape 9', stage8RequirementLine: 'Jauge pleine · 5/5/5 · constellation 7/7 · compression 100%', thresholdHelp: 'Condenser le point jusqu’à 100 %, puis remplir les objectifs de l’étape 8.', openingReady: 'Ouverture prête.',
      constellationAppearsStage7: 'La Constellation apparaîtra à l’étape 7.', fixed: 'fixés', constellationCompleteHelp: 'Constellation complète · fragments restants: {available}.', fragmentsAvailableHelp: 'Fragments disponibles: {available} · clique le prochain point de gauche à droite.', fragmentsCrystallization: 'Fragments disponibles: 0 · cristallisation {percent}%.',
      objectiveFormConstellationHint: 'Pour poursuivre: remplir la jauge, élever les trois voies au niveau 4 et fixer 7 fragments.', objectiveCondenseHint: 'Pour ouvrir le passage: remplir la jauge, élever les trois voies au niveau 5 et condenser pleinement le noyau.', objectiveOpenSpaceHint: 'Pour ouvrir l’Espace: achever la jauge, compléter la Constellation, condenser le Noyau et porter les trois voies au niveau 6.', stageNextReady: 'Étape suivante prête',
      seal: 'sceau', waiting: 'attente', openingSpaceReady: 'Ouverture de l’Espace prête.', finalGate: 'Final: jauge pleine · Constellation 7/7 · Noyau 100% · voies 6/6/6.', compressionReadyPass: 'Compression complète: passe à l’ouverture.', stage8Gate: 'Étape 8: jauge pleine · Intensité 5 · Stabilité 5 · Résonance 5 · Compression 100%.', gauge: 'Jauge', structure: 'Structure', toComplete: 'À compléter: {items}', nextRevealReady: 'La prochaine révélation est prête.'
    },
    en: {
      documentTitle: 'Genesis Ascension — Ver. Alpha 1.0', gameAria: 'Genesis Ascension contemplative evolution prototype', coreAria: 'Give an impulse to the Void',
      resourceKicker: 'Resource', lifeEnergy: 'Life Energy', evolutionGauge: 'Evolution gauge', presenceMute: 'Presence: silent', presenceNascent: 'Presence: nascent', presenceStable: 'Presence: stable', clickLabel: 'click', stageGaugeFull: 'Stage gauge full', towardNextThreshold: 'toward the next threshold',
      feedAction: 'Feed the impulse', stabilizeAction: 'Anchor the vibration', resonateAction: 'Let it resonate', generateEnergy: 'Generates energy', strengthenPassive: 'Strengthens passive flow', chargeEchoes: 'Charges echoes', recharge: 'Recharging…',
      pathsAria: 'Fundamental paths', intensity: 'Intensity', stability: 'Stability', resonance: 'Resonance', level: 'Level', cost: 'Cost', branchIntensityEffect: 'Amplifies the impulse', branchStabilityEffect: 'Strengthens passive flow', branchResonanceEffect: 'Amplifies echoes',
      manifestation: 'Manifestation', voidAwakening: 'Void awakening', voidCrystallization: 'Crystallization of the Void', naturalCycle: 'Natural cycle: Impulse → Resonance → Anchor.', constellationAria: 'Constellation of the Void', fixConstellationFragmentAria: 'Fix a Constellation fragment',
      fleetingManifestation: 'Fleeting manifestation', stage6: 'Stage 6', intactSilence: 'Intact silence', phenomenaWaiting: 'The first phenomena wait for the Void to sustain itself.', attractPhenomenon: 'Attract a phenomenon', locked: 'Locked',
      thresholdPreview: 'Preview of the Threshold', stage7: 'Stage 7', power: 'Power', frequency: 'Frequency', form: 'Form', soonEachGesture: 'Soon, each gesture will prepare part of the passage.',
      objectiveKicker: 'Objective', formConstellation: 'Form the Constellation', objectivesStage7: 'Objectives will appear at Stage 7.', objectivesIncomplete: 'Objectives incomplete', finalVoidObjectivesAria: 'Final objectives of the Void', evolutionGaugeLabel: 'Evolution gauge', constellation: 'Constellation', compression: 'Compression', core: 'Central Core',
      era1: 'Era 1', synthesis: 'Summary', condensePoint: 'Condense the point', transformEnergyCompression: 'Transforms energy into compression.', coreDensifies: 'The core densifies in stages.', passToOpening: 'Proceed to the opening', incompleteCompression: 'Compression incomplete',
      stage9: 'Stage 9', openingSpace: 'Opening of Space', threePathsJoin: 'The three paths converge into one direction.', openSpace: 'Open Space',
      navAria: 'Main navigation', node: 'Node', paths: 'Paths', harmony: 'Harmony', threshold: 'Threshold', archives: 'Archives',
      intro: 'Intro - Void before dawn', musicAria: 'Intro audio player', musicPositionAria: 'Music position', play: 'Play', stop: 'Stop', loopOn: 'Loop: on', loopOff: 'Loop: off', soundOn: 'Sound: on', soundOff: 'Sound: off', volume: 'Vol', language: 'Language', reset: 'Reset',
      openingLine1: 'The point was not an end.', openingLine2: 'It was a door.', openingLine3: 'The Era of Space awaits.', voidEraCompleteAria: 'Era of the Void complete', voidEraComplete: 'Era of the Void complete', voidBecameContainer: 'The void has become a container.', nextEraSpace: 'Next step: the Era of Space.', endThanks: 'Thank you for trying the experimental immersive visual and sound prototype of Genesis Ascension', returnToVoid: 'Return to the Void', restart: 'Restart',
      phenomenonSilentWaveName: 'Silent wave', phenomenonSilentWaveDetail: 'For a short time, Let it resonate produces more energy, more residue, and lasts longer.', phenomenonVoidContractionName: 'Void contraction', phenomenonVoidContractionDetail: 'The Void contracts: Feed the impulse and Anchor the vibration become more powerful.', phenomenonPrimordialCalmName: 'Primordial calm', phenomenonPrimordialCalmDetail: 'The core breathes alone: passive flow rises strongly and fragments mature slowly.',
      silenceWaveToast: 'The silence sends back a faint wave.', phenomenonDissipates: 'The phenomenon dissipates.', phenomenaBornStage6: 'Phenomena will be born at Stage 6.', phenomenonAlreadyActive: 'A phenomenon is already active.', resonancePossibleIn: 'Resonance possible in {seconds} s.', phenomenonAppears: '{name} appears.',
      fragmentAvailableOne: 'Fragment available: click the next point.', fragmentsAvailableMany: '{count} fragments available.', constellationCompleteToast: 'The Constellation is complete.', clickNextLight: 'Click the next luminous point, from left to right.', noFragmentAvailable: 'No fragment available to spend.', sevenFragmentsRespond: 'The seven fragments answer one another.', fragmentSpent: 'Fragment spent: {current}/{total} fixed.', spendFragmentsOnLights: 'Spend your fragments on the luminous points.',
      impulseNotCharged: 'The impulse is not charged yet.', impulseFed: 'Impulse fed: +{amount} energy.', anchorRecharge: 'The anchor is recharging.', needVibrationOrEchoes: 'First create vibration or echoes.', passiveReinforced: 'Continuous flow reinforced: +{amount} / s.', resonanceRecharge: 'Resonance is recharging.', feedImpulseFirst: 'Feed the impulse first to create a vibrational memory.', vibrationResonates: 'The vibration resonates: +{amount} over {duration} s.', missingLifeEnergy: '{amount} Life Energy missing.',
      upgradeIntensityToast: 'The impulse intensifies.', upgradeStabilityToast: 'The structure holds longer.', upgradeResonanceToast: 'The silence learns to answer.', coreAlreadyCondensed: 'The core is already condensed.', coreCompressionToast: 'Core Compression: +{amount}%.', compressionObjectivesIncomplete: 'The compression objectives are not complete yet.', spaceOpeningPossible: 'Opening Space becomes possible.', finalObjectivesIncomplete: 'The final objectives are not complete yet.', voidOpens: 'The Void opens.', returnVoidThreshold: 'Return to the Threshold of the Void.', resetConfirm: 'Reset this genesis?', restartConfirm: 'Restart from the Void?', languageChanged: 'Language changed: English.',
      compressionComplete: 'Compression complete', newCompressionAction: 'New action: transform available energy into Core Compression.', stageOf: 'Stage {stage} of 9', readyForStage9: 'Ready for Stage 9', stage8RequirementLine: 'Full gauge · 5/5/5 · constellation 7/7 · compression 100%', thresholdHelp: 'Condense the point to 100%, then complete the Stage 8 objectives.', openingReady: 'Opening ready.',
      constellationAppearsStage7: 'The Constellation will appear at Stage 7.', fixed: 'fixed', constellationCompleteHelp: 'Constellation complete · remaining fragments: {available}.', fragmentsAvailableHelp: 'Fragments available: {available} · click the next point from left to right.', fragmentsCrystallization: 'Fragments available: 0 · crystallization {percent}%.',
      objectiveFormConstellationHint: 'To continue: fill the gauge, raise the three paths to level 4, and fix 7 fragments.', objectiveCondenseHint: 'To open the passage: fill the gauge, raise the three paths to level 5, and fully condense the core.', objectiveOpenSpaceHint: 'To open Space: complete the gauge, complete the Constellation, condense the Core, and raise the three paths to level 6.', stageNextReady: 'Next stage ready',
      seal: 'seal', waiting: 'waiting', openingSpaceReady: 'Opening of Space ready.', finalGate: 'Final: full gauge · Constellation 7/7 · Core 100% · paths 6/6/6.', compressionReadyPass: 'Compression complete: proceed to the opening.', stage8Gate: 'Stage 8: full gauge · Intensity 5 · Stability 5 · Resonance 5 · Compression 100%.', gauge: 'Gauge', structure: 'Structure', toComplete: 'To complete: {items}', nextRevealReady: 'The next revelation is ready.'
    }
  };

  const defaultState = () => ({
    saveVersion: SAVE_VERSION,
    language: 'en',
    energy: 0,
    totalEnergy: 0,
    stageIndex: 0,
    stageEntryEnergy: 0,
    upgrades: { intensity: 0, stability: 0, resonance: 0 },
    harmonicPulses: 0,
    deepPulses: 0,
    feedCharge: 1,
    resonateCharge: 1,
    anchorCharge: 1,
    unstableVibration: 0,
    recentImpulse: 0,
    echoResidue: 0,
    stableStructure: 0,
    totalAnchored: 0,
    voidFragments: 0,
    fragmentDust: 0,
    totalFragments: 0,
    constellationFragments: 0,
    fragmentUpgrades: { impulse: 0, silence: 0, anchor: 0, presence: 0, threshold: 0 },
    cycle: { fed: false, resonated: false },
    phenomenonType: null,
    phenomenonRemaining: 0,
    phenomenonCooldown: 35,
    thresholdPrep: { power: 0, frequency: 0, form: 0 },
    thresholdAssembled: false,
    coreCompression: 0,
    rings: { intensity: 0, stability: 0, resonance: 0 },
    spaceOpened: false,
    soundEnabled: true,
    audioVolume: 1,
    stage8MusicLoop: true,
    stage8MusicPaused: false,
    stage8MusicTime: 0,
    stage7MusicTime: 0,
    lastSave: Date.now()
  });

  const loadedState = loadState();
  const state = Object.assign(defaultState(), loadedState && loadedState.saveVersion === SAVE_VERSION ? loadedState: {});
  state.language = state.language === 'fr' ? 'fr': 'en';
  state.stageEntryEnergy = Number.isFinite(state.stageEntryEnergy) ? clamp(state.stageEntryEnergy, 0, Math.max(0, state.totalEnergy || 0)): Math.max(0, state.totalEnergy || 0);
  state.upgrades = Object.assign({ intensity: 0, stability: 0, resonance: 0 }, state.upgrades || {});
  state.rings = Object.assign({ intensity: 0, stability: 0, resonance: 0 }, state.rings || {});
  state.fragmentUpgrades = Object.assign({ impulse: 0, silence: 0, anchor: 0, presence: 0, threshold: 0 }, state.fragmentUpgrades || {});
  state.cycle = Object.assign({ fed: false, resonated: false }, state.cycle || {});
  state.thresholdPrep = Object.assign({ power: 0, frequency: 0, form: 0 }, state.thresholdPrep || {});
  state.coreCompression = Math.max(0, Math.min(100, Number(state.coreCompression || 0)));
  state.voidFragments = Number.isFinite(state.voidFragments) ? state.voidFragments: 0;
  state.fragmentDust = Number.isFinite(state.fragmentDust) ? state.fragmentDust: 0;
  state.totalFragments = Number.isFinite(state.totalFragments) ? state.totalFragments: 0;
  state.constellationFragments = Number.isFinite(state.constellationFragments) ? state.constellationFragments: 0;
  state.phenomenonType = state.phenomenonType || null;
  state.phenomenonRemaining = Number.isFinite(state.phenomenonRemaining) ? state.phenomenonRemaining: 0;
  state.phenomenonCooldown = Number.isFinite(state.phenomenonCooldown) ? state.phenomenonCooldown: 35;
  state.feedCharge = Number.isFinite(state.feedCharge) ? state.feedCharge: 1;
  state.resonateCharge = Number.isFinite(state.resonateCharge) ? state.resonateCharge: 1;
  state.anchorCharge = Number.isFinite(state.anchorCharge) ? state.anchorCharge: 1;
  state.unstableVibration = Number.isFinite(state.unstableVibration) ? state.unstableVibration: 0;
  state.recentImpulse = Number.isFinite(state.recentImpulse) ? state.recentImpulse: 0;
  state.echoResidue = Number.isFinite(state.echoResidue) ? state.echoResidue: 0;
  state.stableStructure = Number.isFinite(state.stableStructure) ? state.stableStructure: 0;
  state.totalAnchored = Number.isFinite(state.totalAnchored) ? state.totalAnchored: 0;

  const el = {
    game: document.getElementById('game'),
    bgA: document.getElementById('bgA'),
    bgB: document.getElementById('bgB'),
    canvas: document.getElementById('fxCanvas'),
    coreButton: document.getElementById('coreButton'),
    stageHeader: document.getElementById('stageHeader'),
    stageTitle: document.getElementById('stageTitle'),
    stageSubtitle: document.getElementById('stageSubtitle'),
    presencePanel: document.getElementById('presencePanel'),
    presenceLabel: document.getElementById('presenceLabel'),
    resourcePanel: document.getElementById('resourcePanel'),
    energyValue: document.getElementById('energyValue'),
    perSecond: document.getElementById('perSecond'),
    clickPower: document.getElementById('clickPower'),
    substrateText: document.getElementById('substrateText'),
    evolutionGaugeLabel: document.getElementById('evolutionGaugeLabel'),
    evolutionGaugeStatus: document.getElementById('evolutionGaugeStatus'),
    stageProgress: document.getElementById('stageProgress'),
    coherenceText: document.getElementById('coherenceText'),
    protoActions: document.getElementById('protoActions'),
    feedDetail: document.getElementById('feedDetail'),
    stabilizeDetail: document.getElementById('stabilizeDetail'),
    resonateDetail: document.getElementById('resonateDetail'),
    branchesPanel: document.getElementById('branchesPanel'),
    intensityLevel: document.getElementById('intensityLevel'),
    stabilityLevel: document.getElementById('stabilityLevel'),
    resonanceLevel: document.getElementById('resonanceLevel'),
    intensityCost: document.getElementById('intensityCost'),
    stabilityCost: document.getElementById('stabilityCost'),
    resonanceCost: document.getElementById('resonanceCost'),
    intensityEffect: document.getElementById('intensityEffect'),
    stabilityEffect: document.getElementById('stabilityEffect'),
    resonanceEffect: document.getElementById('resonanceEffect'),
    evolutionPanel: document.getElementById('evolutionPanel'),
    objectivePanel: document.getElementById('objectivePanel'),
    objectiveTitle: document.getElementById('objectiveTitle'),
    objectiveHint: document.getElementById('objectiveHint'),
    objEnergyLabel: document.getElementById('objEnergyLabel'),
    objEnergyValue: document.getElementById('objEnergyValue'),
    objIntensityValue: document.getElementById('objIntensityValue'),
    objStabilityValue: document.getElementById('objStabilityValue'),
    objResonanceValue: document.getElementById('objResonanceValue'),
    objSpecialLabel: document.getElementById('objSpecialLabel'),
    objSpecialValue: document.getElementById('objSpecialValue'),
    objectiveReady: document.getElementById('objectiveReady'),
    constellationGrid: document.getElementById('constellationGrid'),
    fragmentCount: document.getElementById('fragmentCount'),
    fragmentProgress: document.getElementById('fragmentProgress'),
    fragmentHelp: document.getElementById('fragmentHelp'),
    phenomenonSection: document.getElementById('phenomenonSection'),
    phenomenonTimer: document.getElementById('phenomenonTimer'),
    phenomenonName: document.getElementById('phenomenonName'),
    phenomenonDetail: document.getElementById('phenomenonDetail'),
    phenomenonButton: document.getElementById('phenomenonButton'),
    phenomenonButtonNote: document.getElementById('phenomenonButtonNote'),
    preThresholdSection: document.getElementById('preThresholdSection'),
    preThresholdTotal: document.getElementById('preThresholdTotal'),
    prePowerFill: document.getElementById('prePowerFill'),
    preFrequencyFill: document.getElementById('preFrequencyFill'),
    preFormFill: document.getElementById('preFormFill'),
    prePowerValue: document.getElementById('prePowerValue'),
    preFrequencyValue: document.getElementById('preFrequencyValue'),
    preFormValue: document.getElementById('preFormValue'),
    preThresholdHelp: document.getElementById('preThresholdHelp'),
    progressPanel: document.getElementById('progressPanel'),
    stageNodes: document.getElementById('stageNodes'),
    progressStatus: document.getElementById('progressStatus'),
    gateText: document.getElementById('gateText'),
    actionPanel: document.getElementById('actionPanel'),
    harmonicCost: document.getElementById('harmonicCost'),
    deepCost: document.getElementById('deepCost'),
    thresholdPanel: document.getElementById('thresholdPanel'),
    thresholdValue: document.getElementById('thresholdValue'),
    thresholdFill: document.getElementById('thresholdFill'),
    thresholdHelp: document.getElementById('thresholdHelp'),
    assembleThreshold: document.getElementById('assembleThreshold'),
    assembleCost: document.getElementById('assembleCost'),
    ringPanel: document.getElementById('ringPanel'),
    ringIntensityFill: document.getElementById('ringIntensityFill'),
    ringStabilityFill: document.getElementById('ringStabilityFill'),
    ringResonanceFill: document.getElementById('ringResonanceFill'),
    ringIntensityValue: document.getElementById('ringIntensityValue'),
    ringStabilityValue: document.getElementById('ringStabilityValue'),
    ringResonanceValue: document.getElementById('ringResonanceValue'),
    openSpace: document.getElementById('openSpace'),
    openSpaceNote: document.getElementById('openSpaceNote'),
    bottomNav: document.getElementById('bottomNav'),
    whisper: document.getElementById('whisper'),
    toast: document.getElementById('toast'),
    soundToggle: document.getElementById('soundToggle'),
    languageSelect: document.getElementById('languageSelect'),
    volumeSlider: document.getElementById('volumeSlider'),
    volumeValue: document.getElementById('volumeValue'),
    resetButton: document.getElementById('resetButton'),
    musicPlayer: document.getElementById('musicPlayer'),
    musicPlayPause: document.getElementById('musicPlayPause'),
    musicLoopToggle: document.getElementById('musicLoopToggle'),
    musicSeek: document.getElementById('musicSeek'),
    musicTime: document.getElementById('musicTime'),
    spaceTransition: document.getElementById('spaceTransition'),
    openingReturn: document.getElementById('openingReturn'),
    openingReset: document.getElementById('openingReset')
  };

  const ctx = el.canvas.getContext('2d', { alpha: true });
  let n0 = new Intl.NumberFormat(localeForLang(), { maximumFractionDigits: 0 });
  let n2 = new Intl.NumberFormat(localeForLang(), { maximumFractionDigits: 2 });
  let n3 = new Intl.NumberFormat(localeForLang(), { maximumFractionDigits: 3 });
  let n1 = new Intl.NumberFormat(localeForLang(), { maximumFractionDigits: 1 });

  let activeBg = 'A';
  let dimensions = { w: 0, h: 0, dpr: 1, cx: 0, cy: 0 };
  let particles = [];
  let pulseWaves = [];
  let echoBursts = [];
  let lastTime = performance.now();
  let holding = false;
  let holdAccumulator = 0;
  let lastManualActionAt = performance.now();
  let nextSilenceRewardAt = performance.now() + 12000;
  let saveTimer = 0;
  let lastStageIndex = -1;
  let toastTimer = null;
  let musicSeekDragging = false;
  let openingSequence = { active: false, startedAt: 0, timers: [] };

  const audio = {
    ctx: null,
    master: null,
    compressor: null,
    music: {
      stage7: new Audio('assets/audio/pre_musique_etape_7.mp3'),
      stage8: new Audio('assets/audio/void_before_dawn_2.mp3')
    },
    activeMusic: null,
    ambientTimer: 0,
    lastPulse: 0
  };
  audio.music.stage7.loop = true;
  audio.music.stage8.loop = state.stage8MusicLoop;
  audio.music.stage7.preload = 'auto';
  audio.music.stage8.preload = 'auto';
  audio.music.stage7.currentTime = state.stage7MusicTime || 0;
  audio.music.stage8.currentTime = state.stage8MusicTime || 0;
  audio.music.stage8.addEventListener('ended', () => {
    if (!state.stage8MusicLoop) {
      state.stage8MusicPaused = true;
      updateUI();
      saveState();
    }
  });

  function lang() { return state.language === 'en' ? 'en': 'fr'; }
  function localeForLang() { return lang() === 'en' ? 'en-US': 'fr-FR'; }
  function refreshNumberFormatters() {
    n0 = new Intl.NumberFormat(localeForLang(), { maximumFractionDigits: 0 });
    n2 = new Intl.NumberFormat(localeForLang(), { maximumFractionDigits: 2 });
    n3 = new Intl.NumberFormat(localeForLang(), { maximumFractionDigits: 3 });
    n1 = new Intl.NumberFormat(localeForLang(), { maximumFractionDigits: 1 });
  }
  function tr(key, vars = {}) {
    const pack = I18N[lang()] || I18N.fr;
    let text = pack[key] ?? I18N.fr[key] ?? key;
    return String(text).replace(/\{([^}]+)\}/g, (_, name) => vars[name] ?? '');
  }
  function stageText(stage, field) {
    if (lang() === 'en') return stageTranslations.en?.[stage.id]?.[field] || stage[field];
    return stage[field];
  }
  function setText(selector, value) {
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  }
  function setAttr(selector, attr, value) {
    const node = document.querySelector(selector);
    if (node) node.setAttribute(attr, value);
  }
  function applyStaticLocalization() {
    document.documentElement.lang = lang();
    document.title = tr('documentTitle');
    setAttr('#game', 'aria-label', tr('gameAria'));
    setAttr('#coreButton', 'aria-label', tr('coreAria'));
    setAttr('#protoActions', 'aria-label', lang() === 'en' ? 'Core actions': 'Fragments d\'action');
    setAttr('#branchesPanel', 'aria-label', tr('pathsAria'));
    setAttr('#evolutionPanel', 'aria-label', lang() === 'en' ? 'Void unfoldings': 'Nouveautés du Néant');
    setAttr('#constellationGrid', 'aria-label', tr('constellationAria'));
    document.querySelectorAll('.constellation-dot').forEach((dot) => dot.setAttribute('aria-label', tr('fixConstellationFragmentAria')));
    setAttr('#objectivePanel', 'aria-label', tr('finalVoidObjectivesAria'));
    setAttr('#bottomNav', 'aria-label', tr('navAria'));
    setAttr('#musicPlayer', 'aria-label', tr('musicAria'));
    setAttr('#musicSeek', 'aria-label', tr('musicPositionAria'));
    setAttr('.prototype-end-panel', 'aria-label', tr('voidEraCompleteAria'));
    setText('#resourcePanel .panel-kicker', tr('resourceKicker'));
    setText('#resourcePanel .panel-title', tr('lifeEnergy'));
    setText('#evolutionGaugeLabel', tr('evolutionGauge'));
    setText('#protoActions [data-action="feed"] .action-name', tr('feedAction'));
    setText('#protoActions [data-action="stabilize"] .action-name', tr('stabilizeAction'));
    setText('#protoActions [data-action="resonate"] .action-name', tr('resonateAction'));
    setText('[data-upgrade="intensity"] .branch-name', tr('intensity'));
    setText('[data-upgrade="stability"] .branch-name', tr('stability'));
    setText('[data-upgrade="resonance"] .branch-name', tr('resonance'));
    setText('#evolutionPanel > .panel-kicker', tr('manifestation'));
    setText('#evolutionPanel > .panel-title', tr('voidAwakening'));
    setText('#fragmentSection .section-head span', tr('voidCrystallization'));
    setText('#phenomenonSection .section-head span', tr('fleetingManifestation'));
    setText('#phenomenonTimer', tr('stage6'));
    setText('#phenomenonName', tr('intactSilence'));
    setText('#phenomenonDetail', tr('phenomenaWaiting'));
    setText('#phenomenonButton span', tr('attractPhenomenon'));
    setText('#phenomenonButtonNote', tr('locked'));
    setText('#preThresholdSection .section-head span', tr('thresholdPreview'));
    setText('#preThresholdTotal', tr('stage7'));
    const preRows = document.querySelectorAll('#preThresholdSection .pre-row > span:first-child');
    if (preRows[0]) preRows[0].textContent = tr('power');
    if (preRows[1]) preRows[1].textContent = tr('frequency');
    if (preRows[2]) preRows[2].textContent = tr('form');
    setText('#preThresholdHelp', tr('soonEachGesture'));
    setText('#objectivePanel .panel-kicker', tr('objectiveKicker'));
    setText('#objEnergyLabel', tr('evolutionGaugeLabel'));
    const objectiveRows = document.querySelectorAll('#objectivePanel .objective-row > span:not([id])');
    if (objectiveRows[0]) objectiveRows[0].textContent = tr('intensity');
    if (objectiveRows[1]) objectiveRows[1].textContent = tr('stability');
    if (objectiveRows[2]) objectiveRows[2].textContent = tr('resonance');
    setText('#progressPanel .panel-kicker', tr('era1'));
    setText('#progressPanel .panel-title', tr('synthesis'));
    setText('#thresholdPanel .panel-kicker', tr('compression'));
    setText('#thresholdPanel .panel-title', tr('core'));
    setText('.condense-core-button span', tr('condensePoint'));
    setText('#harmonicCost', tr('transformEnergyCompression'));
    setText('#deepCost', tr('coreDensifies'));
    setText('#assembleThreshold span', tr('passToOpening'));
    setText('#assembleCost', tr('incompleteCompression'));
    setText('#ringPanel .panel-kicker', tr('stage9'));
    setText('#ringPanel .panel-title', tr('openingSpace'));
    setText('#openSpaceCeremony', tr('threePathsJoin'));
    setText('#openSpace span', tr('openSpace'));
    const ringRows = document.querySelectorAll('#ringPanel .ring-row > span:first-child');
    if (ringRows[0]) ringRows[0].textContent = tr('intensity');
    if (ringRows[1]) ringRows[1].textContent = tr('stability');
    if (ringRows[2]) ringRows[2].textContent = tr('resonance');
    const navButtons = document.querySelectorAll('#bottomNav button');
    [tr('node'), tr('paths'), tr('harmony'), tr('threshold'), tr('archives')].forEach((value, index) => { if (navButtons[index]) navButtons[index].textContent = value; });
    setText('.music-label', tr('intro'));
    setText('#volumeLabel', tr('volume'));
    setText('#languageLabel', tr('language'));
    setText('#resetButton', tr('reset'));
    setText('.opening-line-1', tr('openingLine1'));
    setText('.opening-line-2', tr('openingLine2'));
    setText('.opening-line-3', tr('openingLine3'));
    setText('.prototype-end-panel .panel-title', tr('voidEraComplete'));
    const endParagraphs = document.querySelectorAll('.prototype-end-panel p');
    if (endParagraphs[0]) endParagraphs[0].textContent = tr('voidBecameContainer');
    if (endParagraphs[1]) endParagraphs[1].textContent = tr('nextEraSpace');
    if (endParagraphs[2]) endParagraphs[2].textContent = tr('endThanks');
    setText('#openingReturn', tr('returnToVoid'));
    setText('#openingReset', tr('restart'));
    if (el.languageSelect) el.languageSelect.value = lang();
  }
  function setLanguage(value) {
    state.language = value === 'en' ? 'en': 'fr';
    refreshNumberFormatters();
    applyStaticLocalization();
    setupStageNodes();
    applyStage(true);
    updateUI();
    saveState();
    showToast(tr('languageChanged'));
  }

  function resetGenesisPreservingLanguage() {
    const preservedLanguage = lang();
    const freshState = defaultState();
    freshState.language = preservedLanguage;
    freshState.saveVersion = SAVE_VERSION;
    freshState.lastSave = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(freshState));
    } catch (e) {
      localStorage.removeItem(STORAGE_KEY);
    }
    window.location.reload();
  }

  init();

  function init() {
    setupStageNodes();
    resizeCanvas();
    createParticles();
    bindEvents();
    applyStaticLocalization();
    setBackground(stages[state.stageIndex].image, true);
    applyStage(true);
    updateUI();
    updateAudioVolumes();
    if (state.spaceOpened) showSpaceOpeningFinal(false);
    requestAnimationFrame(loop);
  }

  function bindEvents() {
    window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });

    el.game.addEventListener('pointerdown', (event) => {
      primeAudio();
      if (isInteractiveTarget(event.target)) return;
      event.preventDefault();
      holding = true;
      impulse('void');
    });
    el.coreButton.addEventListener('pointerdown', (event) => {
      primeAudio();
      event.preventDefault();
      event.stopPropagation();
      holding = true;
      impulse('core');
    });
    window.addEventListener('pointerup', () => { holding = false; holdAccumulator = 0; });
    window.addEventListener('pointercancel', () => { holding = false; holdAccumulator = 0; });
    el.coreButton.addEventListener('dblclick', (event) => event.preventDefault());

    el.protoActions.addEventListener('click', (event) => {
      primeAudio();
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      handleProtoAction(button.dataset.action);
    });
    el.branchesPanel.addEventListener('click', (event) => {
      primeAudio();
      const button = event.target.closest('button[data-upgrade]');
      if (!button) return;
      buyUpgrade(button.dataset.upgrade);
    });
    el.evolutionPanel.addEventListener('click', (event) => {
      primeAudio();
      const dot = event.target.closest('.constellation-dot');
      if (dot && el.constellationGrid && el.constellationGrid.contains(dot)) {
        const index = [...el.constellationGrid.children].indexOf(dot);
        fixConstellationFragment(index);
        return;
      }
      const fragmentButton = event.target.closest('button[data-fragment]');
      if (fragmentButton) { buyFragment(fragmentButton.dataset.fragment); return; }
      if (event.target.closest('#phenomenonButton')) attractPhenomenon();
    });
    el.actionPanel.addEventListener('click', (event) => {
      primeAudio();
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      handlePanelAction(button.dataset.action);
    });
    el.thresholdPanel.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      primeAudio();
      handlePanelAction(button.dataset.action);
    });

    el.assembleThreshold.addEventListener('click', () => { primeAudio(); assembleThreshold(); });
    el.openSpace.addEventListener('click', () => { primeAudio(); openSpace(); });

    if (el.languageSelect) {
      el.languageSelect.addEventListener('change', () => setLanguage(el.languageSelect.value));
    }

    el.soundToggle.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      primeAudio();
      if (!state.soundEnabled) pauseAllMusic(true);
      else syncMusicToStage();
      updateUI();
      saveState();
    });
    el.volumeSlider.addEventListener('input', () => {
      state.audioVolume = Number(el.volumeSlider.value) / 100;
      updateAudioVolumes();
      updateUI();
      saveState();
    });
    el.resetButton.addEventListener('click', () => {
      if (confirm(tr('resetConfirm')) ) {
        resetGenesisPreservingLanguage();
      }
    });

    if (el.openingReturn) {
      el.openingReturn.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        returnToVoidAfterOpening();
      });
    }

    if (el.openingReset) {
      el.openingReset.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (confirm(tr('restartConfirm')) ) {
          resetGenesisPreservingLanguage();
        }
      });
    }
el.musicPlayPause.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      primeAudio();
      state.stage8MusicPaused = !state.stage8MusicPaused;
      if (state.stage8MusicPaused) audio.music.stage8.pause();
      syncMusicToStage();
      updateUI();
      saveState();
    });
    el.musicLoopToggle.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      state.stage8MusicLoop = !state.stage8MusicLoop;
      audio.music.stage8.loop = state.stage8MusicLoop;
      updateUI();
      saveState();
    });
    el.musicSeek.addEventListener('pointerdown', () => { musicSeekDragging = true; });
    el.musicSeek.addEventListener('pointerup', () => { seekStage8Music(); musicSeekDragging = false; });
    el.musicSeek.addEventListener('change', seekStage8Music);
    el.musicSeek.addEventListener('input', () => { if (musicSeekDragging) updateMusicTimeUIFromSlider(); });
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    tick(dt, now);
    draw(now / 1000, dt);
    requestAnimationFrame(loop);
  }

  function tick(dt, now) {
    if (openingSequence.active) return;

    const passive = passivePerSecond();
    if (passive > 0) {
      gain(passive * dt, 'passive');
      if (stageId() === 9) state.rings.stability = clamp(state.rings.stability + dt * (0.08 + state.upgrades.stability * 0.07 + Math.min(state.stableStructure, 240) * 0.0009), 0, 100);
    }
    state.feedCharge = clamp(state.feedCharge + dt / feedChargeDuration(), 0, 1);
    state.resonateCharge = clamp(state.resonateCharge + dt / resonateChargeDuration(), 0, 1);
    state.anchorCharge = clamp(state.anchorCharge + dt / anchorChargeDuration(), 0, 1);
updatePhenomenon(dt);

    state.recentImpulse *= Math.pow(0.5, dt / recentImpulseHalfLife());

    const leak = unstableLeakPerSecond() * dt;
    state.unstableVibration = clamp(state.unstableVibration - leak, 0, unstableCapacity());

    state.echoResidue = clamp(state.echoResidue - echoResidueLeakPerSecond() * dt, 0, echoResidueCapacity());

    if (holding && stageId() >= 2) {
      holdAccumulator += dt;
      if (holdAccumulator >= 0.86) {
        holdAccumulator = 0;
        impulse('hold');
      }
    }

    if (state.upgrades.resonance > 0 && now > nextSilenceRewardAt && now - lastManualActionAt > 7600) {
      const amount = clickGain() * (0.42 + state.upgrades.resonance * 0.105);
      gain(amount, 'silence');
      addEchoResidue(amount * 0.36);
      echoBursts.push({ x: dimensions.cx, y: dimensions.cy, t: 0, life: 2.3, intensity: 0.82, type: 'silence' });
      if (stageId() === 9) state.rings.resonance = clamp(state.rings.resonance + 2.2 + state.upgrades.resonance * 0.9, 0, 100);
      playTone('silence');
      showToast(tr('silenceWaveToast'));
      nextSilenceRewardAt = now + 16000 + Math.random() * 6500;
    }

    for (let i = resonanceEchoes.length - 1; i >= 0; i--) {
      const e = resonanceEchoes[i];
      e.delay -= dt;
      if (e.delay <= 0) {
        gain(e.amount, 'echo');
        addEchoResidue(e.amount * 0.22);
        pulseWaves.push({ x: dimensions.cx, y: dimensions.cy, r: 12, t: 0, life: 1.6, strength: .55, echo: true });
        echoBursts.push({ x: dimensions.cx, y: dimensions.cy, t: 0, life: 1.8, intensity: .62, type: 'echo' });
        if (stageId() === 9) state.rings.resonance = clamp(state.rings.resonance + 1.5 + state.upgrades.resonance * 0.7, 0, 100);
        playTone('echo');
        resonanceEchoes.splice(i, 1);
      }
    }

    for (let i = echoStreams.length - 1; i >= 0; i--) {
      const stream = echoStreams[i];
      const produced = stream.rate * dt;
      gain(produced, 'echoStream');
      addEchoResidue(produced * (0.16 + state.upgrades.resonance * 0.011) * (activePhenomenon('silentWave') ? 1.30: 1));
      stream.remaining -= dt;
      stream.visualTimer -= dt;
      if (stream.visualTimer <= 0) {
        stream.visualTimer = stream.visualInterval;
        pulseWaves.push({ x: dimensions.cx, y: dimensions.cy, r: 12, t: 0, life: 1.9, strength: .62, echo: true });
        echoBursts.push({ x: dimensions.cx, y: dimensions.cy, t: 0, life: 1.9, intensity: .72, type: 'echo' });
        if (stageId() === 9) state.rings.resonance = clamp(state.rings.resonance + 0.75 + state.upgrades.resonance * 0.28, 0, 100);
        playTone('echo');
      }
      if (stream.remaining <= 0) {
        addEchoResidue(stream.total * (0.06 + state.upgrades.resonance * 0.010) * (activePhenomenon('silentWave') ? 1.30: 1));
        if (state.upgrades.resonance >= 4 && Math.random() < 0.18 + state.upgrades.resonance * 0.018) {
          const after = stream.total * (0.09 + state.upgrades.resonance * 0.007);
          resonanceEchoes.push({ delay: 1.8 + Math.random() * 2.4, amount: after });
        }
        echoStreams.splice(i, 1);
      }
    }

    for (let i = pulseWaves.length - 1; i >= 0; i--) {
      pulseWaves[i].t += dt;
      pulseWaves[i].r += dt * (205 + stageId() * 16);
      if (pulseWaves[i].t > pulseWaves[i].life) pulseWaves.splice(i, 1);
    }
    for (let i = echoBursts.length - 1; i >= 0; i--) {
      echoBursts[i].t += dt;
      if (echoBursts[i].t > echoBursts[i].life) echoBursts.splice(i, 1);
    }

    if (now > audio.ambientTimer) {
      maybePlayAmbientMoment();
      audio.ambientTimer = now + 6500 + Math.random() * 9000 - stageId() * 230;
    }

    checkStageProgression();
    updateUI();
    syncMusicToStage();
    updateMusicClock();

    saveTimer += dt;
    if (saveTimer > 2) {
      saveTimer = 0;
      saveState();
    }
  }

  const resonanceEchoes = [];
  const echoStreams = [];

  function stageId() { return stages[state.stageIndex].id; }
  function currentStage() { return stages[state.stageIndex]; }

  const phenomenonData = {
    silentWave: { nameKey: 'phenomenonSilentWaveName', detailKey: 'phenomenonSilentWaveDetail', duration: 24 },
    voidContraction: { nameKey: 'phenomenonVoidContractionName', detailKey: 'phenomenonVoidContractionDetail', duration: 20 },
    primordialCalm: { nameKey: 'phenomenonPrimordialCalmName', detailKey: 'phenomenonPrimordialCalmDetail', duration: 28 }
  };

  function activePhenomenon(type) { return state.phenomenonType === type && state.phenomenonRemaining > 0; }

  function updatePhenomenon(dt) {
    if (stageId() < 6) return;
    if (state.phenomenonRemaining > 0) {
      state.phenomenonRemaining = Math.max(0, state.phenomenonRemaining - dt);
      if (activePhenomenon('primordialCalm') && stageId() >= 6) grantFragmentDust(dt * 0.010, false);
      if (state.phenomenonRemaining <= 0) {
        state.phenomenonType = null;
        state.phenomenonCooldown = Math.max(26, 46 - stageId() * 2 - state.upgrades.resonance * 1.6);
        showToast(tr('phenomenonDissipates'));
      }
      return;
    }
    state.phenomenonCooldown = Math.max(0, state.phenomenonCooldown - dt);
  }

  function attractPhenomenon() {
    if (stageId() < 6) { playTone('denied'); showToast(tr('phenomenaBornStage6')); return; }
    if (state.phenomenonRemaining > 0) { playTone('denied'); showToast(tr('phenomenonAlreadyActive')); return; }
    if (state.phenomenonCooldown > 0) { playTone('denied'); showToast(tr('resonancePossibleIn', { seconds: Math.ceil(state.phenomenonCooldown) })); return; }
    const keys = Object.keys(phenomenonData);
    const pick = keys[Math.floor(Math.random() * keys.length)];
    const info = phenomenonData[pick];
    state.phenomenonType = pick;
    state.phenomenonRemaining = info.duration + state.upgrades.resonance * 0.8 + fragmentLevel('silence') * 0.55;
    state.phenomenonCooldown = 0;
    pulseAt(dimensions.cx, dimensions.cy, 1.65, true);
    playTone('harmonic');
    showToast(tr('phenomenonAppears', { name: tr(info.nameKey) }));
  }

  function fragmentLevel(type) { return Math.max(0, state.fragmentUpgrades[type] || 0); }
  function fragmentCost(type) { return 1 + Math.floor(fragmentLevel(type) / 2); }
  function thresholdDiscount() { return Math.min(0.25, fragmentLevel('threshold') * 0.035); }
  function finalThresholdCost() { return Math.floor(6500 * (1 - thresholdDiscount())); }
  function effectiveStageThreshold(indexOrStage) {
    const st = typeof indexOrStage === 'number' ? stages[indexOrStage]: indexOrStage;
    if (!st || st.threshold === Infinity) return Infinity;
    if (st.id >= 6) return st.threshold * (1 - thresholdDiscount());
    return st.threshold;
  }

  function grantFragmentDust(amount, notify = true) {
    if (!isFinite(amount) || amount <= 0 || stageId() < 7 || constellationComplete()) return;

    const before = state.voidFragments || 0;
    state.fragmentDust = clamp((state.fragmentDust || 0) + amount, 0, 999);

    while (state.fragmentDust >= 1) {
      state.fragmentDust -= 1;
      state.voidFragments += 1;
      state.totalFragments += 1;
    }

    if (notify && state.voidFragments > before) {
      const gained = state.voidFragments - before;
      playTone('echo');
      showToast(gained === 1 ? tr('fragmentAvailableOne'): tr('fragmentsAvailableMany', { count: gained }));
    }
  }

  function fixConstellationFragment(index) {
    if (stageId() < 7) { playTone('denied'); return; }
    const fixed = constellationFixedCount();

    if (fixed >= CONSTELLATION_REQUIRED) {
      playTone('denied');
      showToast(tr('constellationCompleteToast'));
      return;
    }

    if (index !== fixed) {
      playTone('denied');
      showToast(tr('clickNextLight'));
      return;
    }

    if ((state.voidFragments || 0) < 1) {
      playTone('denied');
      showToast(tr('noFragmentAvailable'));
      return;
    }

    state.voidFragments -= 1;
    state.constellationFragments = clamp(fixed + 1, 0, CONSTELLATION_REQUIRED);
    state.fragmentDust = clamp(state.fragmentDust || 0, 0, 0.999);

    const completedNow = state.constellationFragments >= CONSTELLATION_REQUIRED;
    pulseAt(dimensions.cx, dimensions.cy, completedNow ? 2.8: 1.45, true);
    playTone(completedNow ? 'constellation': 'threshold');
    if (completedNow) {
      triggerConstellationCompletionCeremony();
      showToast(tr('sevenFragmentsRespond'));
    } else {
      showToast(tr('fragmentSpent', { current: state.constellationFragments, total: CONSTELLATION_REQUIRED }));
    }

    checkStageProgression();
    updateUI();
    saveState();
  }

  function buyFragment(type) {
    playTone('denied');
    showToast(tr('spendFragmentsOnLights'));
  }

function addThresholdPrep(kind, amount) {
    if (stageId() < 7 || !isFinite(amount) || amount <= 0) return;
    state.thresholdPrep[kind] = clamp((state.thresholdPrep[kind] || 0) + amount, 0, 100);
  }
  function preThresholdParts() {
    const p = state.thresholdPrep;
    const power = clamp((p.power || 0) + Math.min(20, state.upgrades.intensity * 2.5), 0, 100);
    const frequency = clamp((p.frequency || 0) + Math.min(18, state.upgrades.resonance * 2.4), 0, 100);
    const form = clamp((p.form || 0) + Math.min(18, state.upgrades.stability * 2.4), 0, 100);
    return { power, frequency, form, total: (power + frequency + form) / 3 };
  }
  function preThresholdReadiness() { return preThresholdParts().total; }

  function constellationFixedCount() {
    return clamp(Math.floor(state.constellationFragments || 0), 0, CONSTELLATION_REQUIRED);
  }
  function constellationComplete() {
    return constellationFixedCount() >= CONSTELLATION_REQUIRED;
  }

  function triggerConstellationCompletionCeremony() {
    if (!el.constellationGrid) return;
    el.constellationGrid.classList.remove('constellation-completion-pulse');
    void el.constellationGrid.offsetWidth;
    el.constellationGrid.classList.add('constellation-completion-pulse');
    window.setTimeout(() => {
      el.constellationGrid?.classList.remove('constellation-completion-pulse');
    }, 2400);
  }
  function stageEnergyGoal(id = stageId()) {
    const index = stages.findIndex((stage) => stage.id === id);
    if (index < 0) return 0;

    if (id === 9) {
      return Math.max(1, FINAL_SPACE_ENERGY - effectiveStageThreshold(stages[9]));
    }

    const current = stages[index];
    const next = stages[index + 1];
    if (!current || !next) return 0;

    return Math.max(1, effectiveStageThreshold(next) - effectiveStageThreshold(current));
  }

  function stageEnergyGained() {
    const entry = Number.isFinite(state.stageEntryEnergy) ? state.stageEntryEnergy: 0;
    const freshSinceEntry = Math.max(0, state.totalEnergy - entry);

    if (stageId() === 9 && state.spaceOpened) {
      const officialStage9Start = effectiveStageThreshold(stages[9]);
      const globalStage9Gain = Math.max(0, state.totalEnergy - officialStage9Start);
      return Math.max(freshSinceEntry, globalStage9Gain);
    }

    return freshSinceEntry;
  }

  function stageEnergyBounds() {
    return { from: 0, to: stageEnergyGoal(), gained: stageEnergyGained() };
  }

  function evolutionGaugeProgress() {
    const goal = stageEnergyGoal();
    if (!isFinite(goal) || goal <= 0) return 100;
    return clamp((stageEnergyGained() / goal) * 100, 0, 100);
  }

  function evolutionGaugeFull() {
    return stageEnergyGained() >= stageEnergyGoal() - 0.0001;
  }
  function condenseCost() {
    const base = 420 + state.coreCompression * 8.5 + Math.max(0, state.upgrades.intensity - 4) * 90;
    return Math.floor(base * 1.08);
  }
  function condenseGain() {
    const minBranch = Math.min(state.upgrades.intensity, state.upgrades.stability, state.upgrades.resonance);
    const constellationBonus = constellationComplete() ? 1.18: 1;
    const stabilityBreath = 1 + Math.min(0.35, Math.sqrt(Math.max(0, state.stableStructure)) * 0.018);
    return (7.5 + minBranch * 1.15 + state.upgrades.stability * 0.38) * constellationBonus * stabilityBreath * 0.90;
  }
  function stage8ReadyForOpening() {
    const u = state.upgrades;
    return evolutionGaugeFull()
      && u.intensity >= 5 && u.stability >= 5 && u.resonance >= 5
      && constellationComplete()
      && state.coreCompression >= 100;
  }
  function finalOpeningReady() {
    const u = state.upgrades;
    return evolutionGaugeFull()
      && constellationComplete()
      && state.coreCompression >= 100
      && u.intensity >= 6 && u.stability >= 6 && u.resonance >= 6;
  }

  function canOpenSpace() {
    return stageId() === 9 && finalOpeningReady();
  }

  function impulse(source) {
    const now = performance.now();
    lastManualActionAt = now;
    const amount = source === 'void' && stageId() === 0 ? 1: clickGain();
    gain(amount, 'click');
    registerImpulse(amount, source === 'hold' ? 0.55: 1.0);
    addUnstableVibration(amount * vibrationFromImpulseFactor() * (source === 'hold' ? 0.55: 1.0));
    pulseAt(dimensions.cx, dimensions.cy, source === 'core' ? 1: .72);
    playTone(source === 'void' && stageId() === 0 ? 'first': 'click');
    if (state.upgrades.resonance > 0 && Math.random() < Math.min(.07 + state.upgrades.resonance * .018, .30)) {
      resonanceEchoes.push({ delay: 1.8 + Math.random() * 2.7, amount: amount * (0.16 + state.upgrades.resonance * 0.025) });
    }
    if (stageId() === 9) state.rings.intensity = clamp(state.rings.intensity + 0.11 + state.upgrades.intensity * 0.025, 0, 100);
  }

  function handleProtoAction(action) {
    if (stageId() < 3) return;
    lastManualActionAt = performance.now();
    if (action === 'feed') {
      if (state.feedCharge < 1) { playTone('denied'); showToast(tr('impulseNotCharged')); return; }
      const amount = feedGain();
      state.feedCharge = 0;
      gain(amount, 'feed');
      registerImpulse(amount, 1.45);
      addUnstableVibration(feedVibrationGain());
      state.cycle.fed = true;
      state.cycle.resonated = false;
      addThresholdPrep('power', 2.8 + state.upgrades.intensity * 0.34 + Math.min(1.4, amount * 0.025));
      pulseAt(dimensions.cx, dimensions.cy, 1.45);
      if (stageId() === 9) state.rings.intensity = clamp(state.rings.intensity + 5.2 + state.upgrades.intensity * 1.05, 0, 100);
      playTone('feed');
      showToast(tr('impulseFed', { amount: n2.format(amount) }));
    }
    if (action === 'stabilize') {
      if (state.anchorCharge < 1) { playTone('denied'); showToast(tr('anchorRecharge')); return; }
      const plan = anchorPlan();
      if (plan.structureGain <= 0 || plan.raw < anchorMinimum()) {
        playTone('denied');
        showToast(tr('needVibrationOrEchoes'));
        return;
      }
      const passiveBeforeAnchor = passivePerSecond();
      state.unstableVibration = clamp(state.unstableVibration - plan.useUnstable, 0, unstableCapacity());
      state.echoResidue = clamp(state.echoResidue - plan.useEcho, 0, echoResidueCapacity());
      state.stableStructure += plan.structureGain;
      state.totalAnchored += plan.structureGain;
      state.anchorCharge = 0;
      const restitution = anchorEnergyGain(plan);
      gain(restitution, 'anchor');
      if (stageId() >= 5 && state.cycle.fed && state.cycle.resonated) {
        grantFragmentDust(0.38 + Math.min(0.46, plan.structureGain * 0.060) + Math.min(state.upgrades.stability, state.upgrades.resonance) * 0.025);
        state.cycle.fed = false;
        state.cycle.resonated = false;
      } else if (stageId() >= 5) {
        grantFragmentDust(0.08 + Math.min(0.16, plan.structureGain * 0.025), false);
      }
      addThresholdPrep('form', 4.0 + state.upgrades.stability * 0.55 + Math.min(3.2, plan.structureGain * 0.35));
      pulseAt(dimensions.cx, dimensions.cy, 1.10 + Math.min(1.3, plan.structureGain / 20), true);
      if (stageId() === 9) state.rings.stability = clamp(state.rings.stability + 4.6 + state.upgrades.stability * 1.10 + plan.structureGain * 0.10, 0, 100);
      playTone('stabilize');
      const passiveAddedByAnchor = Math.max(0, passivePerSecond() - passiveBeforeAnchor);
      showToast(tr('passiveReinforced', { amount: n3.format(passiveAddedByAnchor) }));
    }
    if (action === 'resonate') {
      if (state.resonateCharge < 1) { playTone('denied'); showToast(tr('resonanceRecharge')); return; }
      const plan = resonancePlan();
      if (plan.total <= 0 || plan.raw < resonanceMinimum()) {
        playTone('denied');
        showToast(tr('feedImpulseFirst'));
        return;
      }
      state.recentImpulse *= 0.54;
      if (state.cycle.fed) state.cycle.resonated = true;
      state.resonateCharge = 0;
      addThresholdPrep('frequency', 3.8 + state.upgrades.resonance * 0.62 + Math.min(3.0, plan.total * 0.075));
      if (stageId() >= 5) grantFragmentDust(0.08 + Math.min(0.16, plan.total * 0.008), false);
      addEchoResidue((plan.total * (0.20 + state.upgrades.resonance * 0.012) + plan.useUnstable * 0.08) * (activePhenomenon('silentWave') ? 1.30: 1));
      echoStreams.push({
        remaining: plan.duration,
        rate: plan.total / plan.duration,
        total: plan.total,
        visualTimer: 0,
        visualInterval: Math.max(0.75, 1.55 - state.upgrades.resonance * 0.08)
      });
      if (stageId() === 9) state.rings.resonance = clamp(state.rings.resonance + 5.0 + state.upgrades.resonance * 1.25, 0, 100);
      pulseAt(dimensions.cx, dimensions.cy, 1.05, true);
      playTone('resonate');
      showToast(tr('vibrationResonates', { amount: n2.format(plan.total), duration: n2.format(plan.duration) }));
    }
  }

  function buyUpgrade(type) {
    if (stageId() < 5) return;
    const cost = upgradeCost(type);
    if (state.energy < cost) { playTone('denied'); showToast(tr('missingLifeEnergy', { amount: n0.format(cost - state.energy) })); return; }
    state.energy -= cost;
    state.upgrades[type] += 1;
    lastManualActionAt = performance.now();
    const messages = {
      intensity: 'upgradeIntensityToast',
      stability: 'upgradeStabilityToast',
      resonance: 'upgradeResonanceToast'
    };
    playTone(type);
    pulseAt(dimensions.cx, dimensions.cy, 1.1);
    showToast(tr(messages[type]));
    checkStageProgression();
  }

  function handlePanelAction(action) {
    if (stageId() < 8) return;
    if (action === 'condenseCore') {
      if (stageId() !== 8) { playTone('denied'); return; }
      if (state.coreCompression >= 100) {
        playTone('denied');
        showToast(tr('coreAlreadyCondensed'));
        return;
      }
      const cost = condenseCost();
      if (state.energy < cost) {
        playTone('denied');
        showToast(tr('missingLifeEnergy', { amount: n0.format(cost - state.energy) }));
        return;
      }
      state.energy -= cost;
      const gainCompression = condenseGain();
      state.coreCompression = clamp(state.coreCompression + gainCompression, 0, 100);
      pulseAt(dimensions.cx, dimensions.cy, 1.75, true);
      playTone('deep');
      showToast(tr('coreCompressionToast', { amount: n1.format(gainCompression) }));
      checkStageProgression();
      updateUI();
      return;
    }
  }

  function assembleThreshold() {
    if (stageId() !== 8) {
      playTone('denied');
      return;
    }
    if (!stage8ReadyForOpening()) {
      playTone('denied');
      showToast(tr('compressionObjectivesIncomplete'));
      return;
    }
    state.thresholdAssembled = true;
    state.stageIndex = 9;
    state.stageEntryEnergy = state.totalEnergy;
    applyStage();
    pulseAt(dimensions.cx, dimensions.cy, 2.4, true);
    playTone('threshold');
    showToast(tr('spaceOpeningPossible'));
  }

  function openSpace() {
    if (stageId() !== 9) return;
    if (!canOpenSpace()) {
      playTone('denied');
      showToast(tr('finalObjectivesIncomplete'));
      return;
    }
    startSpaceOpeningSequence();
  }

  function startSpaceOpeningSequence() {
    if (openingSequence.active) return;

    clearOpeningTimers();
    openingSequence.active = true;
    openingSequence.startedAt = performance.now();
    state.spaceOpened = true;
    saveState();

    holding = false;
    holdAccumulator = 0;

    if (state.soundEnabled && !state.stage8MusicPaused) {
      updateAudioVolumes();
      const finalMusic = audio.music.stage8;
      finalMusic.loop = state.stage8MusicLoop;
      if (finalMusic.paused) finalMusic.play().catch(() => {});
    }

    const overlay = el.spaceTransition;
    if (overlay) {
      overlay.setAttribute('aria-hidden', 'false');
      overlay.classList.remove('opening-lock', 'opening-contract', 'opening-rift', 'opening-reveal', 'text-1', 'text-2', 'text-3', 'opening-final', 'final-panel-ready');
      overlay.classList.add('visible', 'opening-lock');
    }

    el.game.classList.add('space-opening-active', 'opening-lock');

    pulseAt(dimensions.cx, dimensions.cy, 3.2, true);
    playTone('open');
    playOpeningBreath();
    showToast(tr('voidOpens'));

    openingTimer(() => {
      el.game.classList.add('opening-contract');
      overlay?.classList.add('opening-contract');
      pulseAt(dimensions.cx, dimensions.cy, 2.4, true);
      playTone('deep');
    }, 900);

    openingTimer(() => {
      el.game.classList.add('opening-rift');
      overlay?.classList.add('opening-rift');
      pulseAt(dimensions.cx, dimensions.cy, 2.8, true);
      playTone('threshold');
    }, 2600);

    openingTimer(() => {
      el.game.classList.add('opening-reveal');
      overlay?.classList.add('opening-reveal');
      playTone('silence');
    }, 4300);

    openingTimer(() => {
      overlay?.classList.add('text-1');
      playTone('echo');
    }, 6500);

    openingTimer(() => {
      overlay?.classList.add('text-2');
    }, 8300);

    openingTimer(() => {
      overlay?.classList.add('text-3');
      playTone('harmonic');
    }, 10100);

    openingTimer(() => {
      openingSequence.active = false;
      el.game.classList.add('opening-final');
      overlay?.classList.add('opening-final');
      overlay?.classList.remove('final-panel-ready');
      playTone('stage');
      updateUI();

      openingTimer(() => {
        overlay?.classList.add('final-panel-ready');
      }, 360);
    }, 12300);
  }

  function openingTimer(fn, delay) {
    const id = window.setTimeout(fn, delay);
    openingSequence.timers.push(id);
    return id;
  }

  function clearOpeningTimers() {
    openingSequence.timers.forEach((id) => window.clearTimeout(id));
    openingSequence.timers = [];
  }

  function showSpaceOpeningFinal(save = true) {
    clearOpeningTimers();
    openingSequence.active = false;
    const overlay = el.spaceTransition;
    el.game.classList.add('space-opening-active', 'opening-reveal', 'opening-final');
    if (overlay) {
      overlay.setAttribute('aria-hidden', 'false');
      overlay.classList.add('visible', 'opening-lock', 'opening-contract', 'opening-rift', 'opening-reveal', 'text-1', 'text-2', 'text-3', 'opening-final', 'final-panel-ready');
    }
    if (save) saveState();
  }

  function returnToVoidAfterOpening() {
    clearOpeningTimers();
    openingSequence.active = false;
    const overlay = el.spaceTransition;
    el.game.classList.remove('space-opening-active', 'opening-lock', 'opening-contract', 'opening-rift', 'opening-reveal', 'opening-final');
    if (overlay) {
      overlay.setAttribute('aria-hidden', 'true');
      overlay.classList.remove('visible', 'opening-lock', 'opening-contract', 'opening-rift', 'opening-reveal', 'text-1', 'text-2', 'text-3', 'opening-final', 'final-panel-ready');
    }
    updateUI();
    saveState();
    showToast(tr('returnVoidThreshold'));
  }

  function gain(amount, source) {
    if (!isFinite(amount) || amount <= 0) return;
    state.energy += amount;
    state.totalEnergy += amount;
  }

  function registerImpulse(amount, weight = 1) {
    if (!isFinite(amount) || amount <= 0) return;
    state.recentImpulse = clamp(state.recentImpulse + amount * weight, 0, recentImpulseCapacity());
  }

  function addUnstableVibration(amount) {
    if (!isFinite(amount) || amount <= 0 || stageId() < 2) return;
    state.unstableVibration = clamp(state.unstableVibration + amount, 0, unstableCapacity());
  }

  function addEchoResidue(amount) {
    if (!isFinite(amount) || amount <= 0) return;
    state.echoResidue = clamp(state.echoResidue + amount, 0, echoResidueCapacity());
  }

  function previewWithUpgrade(type, compute) {
    const previous = state.upgrades[type];
    state.upgrades[type] = previous + 1;
    try {
      return compute();
    } finally {
      state.upgrades[type] = previous;
    }
  }

  function anchorEnergyGain(plan = anchorPlan()) {
    return plan.structureGain * clickGain() * (0.25 + state.upgrades.stability * 0.035);
  }

  function passivePerSecondAfterAnchor(plan = anchorPlan()) {
    const previous = state.stableStructure;
    state.stableStructure = previous + Math.max(0, plan.structureGain);
    try {
      return passivePerSecond();
    } finally {
      state.stableStructure = previous;
    }
  }

  function resonanceResidueGain(plan = resonancePlan()) {
    const r = state.upgrades.resonance;
    const waveResidue = activePhenomenon('silentWave') ? 1.30: 1;
    const immediate = (plan.total * (0.20 + r * 0.012) + plan.useUnstable * 0.08) * waveResidue;
    const during = plan.total * (0.16 + r * 0.011) * waveResidue;
    const ending = plan.total * (0.06 + r * 0.010) * waveResidue;
    return immediate + during + ending;
  }

  function clickGain() {
    const i = state.upgrades.intensity;
    const r = state.upgrades.resonance;
    const harmonic = 1 + state.harmonicPulses * 0.035;
    const base = 0.82 + i * 0.34 + Math.pow(i, 1.10) * 0.095;
    const resonanceFocus = 1 + r * 0.018;
    const fragmentImpulse = 1 + fragmentLevel('impulse') * 0.030;

    const lateStage = Math.max(0, stageId() - 5);
    const intensityMaturity = Math.max(0, i - 3);
    const lateImpulse = 1 + lateStage * 0.16 + intensityMaturity * 0.14;

    return base * harmonic * resonanceFocus * fragmentImpulse * lateImpulse;
  }

  function feedGain() {
    const i = state.upgrades.intensity;
    const r = state.upgrades.resonance;
    const chargedForce = 5.55 + i * 0.92 + Math.pow(i, 1.06) * 0.36 + r * 0.18 + state.harmonicPulses * 0.20;
    const fragmentImpulse = 1 + fragmentLevel('impulse') * 0.085;
    const contraction = activePhenomenon('voidContraction') ? 1.32: 1;

    const impulseCharge = 1 + Math.max(0, i - 4) * 0.08 + Math.max(0, stageId() - 7) * 0.08;

    return clickGain() * chargedForce * fragmentImpulse * contraction * impulseCharge;
  }

  function vibrationFromImpulseFactor() {
    return 0.34 + state.upgrades.intensity * 0.018 + state.upgrades.stability * 0.006;
  }

  function feedVibrationGain() {
    return feedGain() * (0.38 + state.upgrades.intensity * 0.022 + state.upgrades.resonance * 0.010);
  }

  function passivePerSecond() {
    const s = state.upgrades.stability;
    const r = state.upgrades.resonance;
    const structure = Math.max(0, state.stableStructure);
    if (structure < 0.18 && stageId() < 6) return 0;
    const structureBreath = Math.pow(structure, 0.74) * (0.075 + s * 0.026);
    const branchBreath = s > 0 ? clickGain() * s * 0.050: 0;
    const resonanceSynergy = 1 + r * 0.035 + state.deepPulses * 0.035;
    const fragmentPresence = 1 + fragmentLevel('presence') * 0.110;
    const calm = activePhenomenon('primordialCalm') ? 1.70: 1;
    const stageMaturity = stageId() < 6 ? 0.55: stageId() < 8 ? 0.95: 1.10;
    const stage6PassiveBreath = stageId() >= 6 ? 1.20: 1;
    return Math.max(0, (structureBreath + branchBreath) * resonanceSynergy * stageMaturity * fragmentPresence * calm * stage6PassiveBreath);
  }

  function upgradeCost(type) {
    const level = state.upgrades[type] || 0;
    const base = { intensity: 150, stability: 170, resonance: 185 }[type];
    const balanceTax = Math.max(0, level - Math.min(state.upgrades.intensity, state.upgrades.stability, state.upgrades.resonance)) * 0.08;
    return Math.floor(base * Math.pow(1.68, level) * (1 + level * 0.055 + balanceTax));
  }

  function harmonicCost() { return Math.floor(4800 * Math.pow(1.62, state.harmonicPulses)); }
  function deepCost() { return Math.floor(7200 * Math.pow(1.66, state.deepPulses)); }
  function feedChargeDuration() { return Math.max(3.0, 6.2 - state.upgrades.intensity * 0.34 - state.upgrades.resonance * 0.06 - fragmentLevel('impulse') * 0.08); }
  function resonateChargeDuration() { return Math.max(3.8, 8.0 - state.upgrades.resonance * 0.47 - state.upgrades.stability * 0.10 - fragmentLevel('silence') * 0.10); }
  function anchorChargeDuration() { return Math.max(4.0, 8.3 - state.upgrades.stability * 0.50 - state.upgrades.resonance * 0.08 - fragmentLevel('anchor') * 0.10); }
  function recentImpulseHalfLife() { return 8.8 + state.upgrades.resonance * 0.85; }
  function recentImpulseCapacity() { return 70 + stageId() * 20 + state.upgrades.resonance * 40 + state.upgrades.intensity * 20; }
  function unstableCapacity() { return 42 + stageId() * 12 + state.upgrades.stability * 20 + state.upgrades.intensity * 10; }
  function echoResidueCapacity() { return 58 + stageId() * 15 + state.upgrades.resonance * 30 + state.upgrades.stability * 13; }
  function unstableLeakPerSecond() {
    if (stageId() < 3) return 0;
    return Math.max(0.006, state.unstableVibration * (0.0065 - Math.min(state.upgrades.stability, 6) * 0.00045));
  }
  function echoResidueLeakPerSecond() { return Math.max(0.003, state.echoResidue * (0.0038 - Math.min(state.upgrades.resonance, 6) * 0.00025)); }

  function resonanceMinimum() { return Math.max(1.2, clickGain() * 1.10); }
  function resonancePlan() {
    const r = state.upgrades.resonance;
    const recent = Math.min(state.recentImpulse, recentImpulseCapacity());
    const useUnstable = Math.min(state.unstableVibration, 3.2 + stageId() * 0.90 + r * 1.40 + recent * 0.080);
    const recentContribution = recent * (0.38 + r * 0.040);
    const unstableContribution = useUnstable * (0.95 + r * 0.080);
    const raw = recentContribution + unstableContribution;
    const wave = activePhenomenon('silentWave') ? 1.35: 1;
    const total = raw * (0.90 + r * 0.075) * wave;
    const duration = 6.4 + r * 0.70 + Math.min(2.8, state.upgrades.stability * 0.22) + fragmentLevel('silence') * 0.35 + (activePhenomenon('silentWave') ? 2.2: 0);
    return { recent, useUnstable, raw, total, duration };
  }

  function anchorMinimum() { return Math.max(0.8, clickGain() * 0.80); }
  function anchorUseCapacity() { return 9.5 + stageId() * 2.4 + state.upgrades.stability * 5.2 + state.upgrades.resonance * 2.0; }
  function anchorPlan() {
    const s = state.upgrades.stability;
    const r = state.upgrades.resonance;
    const cap = anchorUseCapacity();
    const useEcho = Math.min(state.echoResidue, cap * (0.58 + r * 0.025));
    const useUnstable = Math.min(state.unstableVibration, Math.max(0, cap - useEcho));
    const raw = useUnstable * 0.80 + useEcho * 1.15;
    const efficiency = (0.215 + s * 0.043 + Math.min(s, r) * 0.011) * (1 + fragmentLevel('anchor') * 0.080) * (activePhenomenon('voidContraction') ? 1.20: 1);
    const structureGain = raw * efficiency;
    return { useUnstable, useEcho, raw, structureGain };
  }

  function thresholdReadiness() {
    if (stageId() < 8) return 0;
    if (stageId() === 8) return clamp(state.coreCompression || 0, 0, 100);
    return finalOpeningReady() ? 100: evolutionGaugeProgress();
  }
  function thresholdConditionsMet() {
    return stage8ReadyForOpening();
  }

  function checkStageProgression() {
    const nextIndex = state.stageIndex + 1;
    const next = stages[nextIndex];

    if (!next) return;
    if (next.id === 9) return; // passage cérémoniel seulement après Compression du Noyau

    if (evolutionGaugeFull() && requirementsMet(next.req)) {
      state.stageIndex = nextIndex;
      applyStage();
    }
  }

  function requirementsMet(req) {
    return state.upgrades.intensity >= req.intensity
      && state.upgrades.stability >= req.stability
      && state.upgrades.resonance >= req.resonance
      && state.stableStructure >= (req.structure || 0)
      && (!req.fragments || state.constellationFragments >= req.fragments);
  }

  function applyStage(first = false) {
    const st = currentStage();
    const enteringNewStage = lastStageIndex !== state.stageIndex;

    for (let i = 0; i <= 9; i++) el.game.classList.remove(`stage-${i}`);
    el.game.classList.add(`stage-${st.id}`);

    if (enteringNewStage) {
      if (!first) {
        state.stageEntryEnergy = state.totalEnergy;
      } else if (!Number.isFinite(state.stageEntryEnergy)) {
        state.stageEntryEnergy = state.totalEnergy;
      }

      if (!first) {
        showToast(stageText(st, 'lore'));
        playTone('stage');
        pulseAt(dimensions.cx, dimensions.cy, 2.0, true);
      }
      lastStageIndex = state.stageIndex;
    }

    setBackground(st.image, first);
    document.documentElement.style.setProperty('--bg-opacity', String(st.bgOpacity));
    document.documentElement.style.setProperty('--core-opacity', String(st.coreOpacity));
    document.documentElement.style.setProperty('--core-scale', String(0.82 + st.id * 0.035));
    document.documentElement.style.setProperty('--breath-speed', `${Math.max(2.4, 5.8 - st.id * 0.35)}s`);

    if (st.id === 6 && state.phenomenonRemaining <= 0) state.phenomenonCooldown = Math.min(state.phenomenonCooldown, 12);
    if (st.id === 8) {
      state.coreCompression = clamp(state.coreCompression || 0, 0, 100);
    }

    el.stageTitle.textContent = stageText(st, 'title');
    el.stageSubtitle.textContent = stageText(st, 'subtitle');
    el.whisper.textContent = stageText(st, 'whisper');

    syncMusicToStage();
  }

  function updateUI() {
    applyStaticLocalization();
    const sid = stageId();
    const st = currentStage();

    reveal(el.stageHeader, sid >= 1);
    reveal(el.presencePanel, sid >= 2 && sid < 4);
    reveal(el.resourcePanel, sid >= 4);
    reveal(el.protoActions, sid >= 3);
    reveal(el.branchesPanel, sid >= 5);
    reveal(el.evolutionPanel, sid === 7);
    reveal(el.objectivePanel, sid >= 7);
    reveal(el.progressPanel, false);
    reveal(el.actionPanel, false);
    reveal(el.thresholdPanel, sid === 8);
    reveal(el.ringPanel, sid >= 9);
    reveal(el.bottomNav, false);
    reveal(el.musicPlayer, sid >= 8);

    if (sid === 0) {
      el.stageHeader.classList.remove('reveal');
      el.presencePanel.classList.remove('reveal');
    }

    el.presenceLabel.textContent = sid < 2 ? tr('presenceMute'): sid === 2 ? tr('presenceNascent'): tr('presenceStable');
    el.energyValue.textContent = n2.format(state.energy);
    el.perSecond.textContent = `+${n2.format(passivePerSecond())} / s`;
    el.clickPower.textContent = `${tr('clickLabel')}: +${n2.format(clickGain())}`;
    el.substrateText.textContent = ''; // Ressources internes masquées: l'énergie reste lisible et non abstraite.

    const progress = evolutionGaugeProgress();
    el.stageProgress.style.width = `${progress}%`;

    const evolutionGaugeActive = sid >= 4;
    const evolutionGaugeReady = evolutionGaugeActive && progress >= 99.5;
    const evolutionGaugePulseSoft = evolutionGaugeActive && progress >= 50 && progress < 70;
    const evolutionGaugePulseMedium = evolutionGaugeActive && progress >= 70 && progress < 90;
    const evolutionGaugePulseHigh = evolutionGaugeActive && progress >= 90;
    el.resourcePanel.classList.toggle('evolution-gauge-active', evolutionGaugeActive);
    el.resourcePanel.classList.toggle('evolution-gauge-ready', evolutionGaugeReady);
    el.resourcePanel.classList.toggle('evolution-gauge-pulse-soft', evolutionGaugePulseSoft);
    el.resourcePanel.classList.toggle('evolution-gauge-pulse-medium', evolutionGaugePulseMedium);
    el.resourcePanel.classList.toggle('evolution-gauge-pulse-high', evolutionGaugePulseHigh);
    if (el.evolutionGaugeStatus) {
      const stageGoal = stageEnergyGoal();
      const stageGained = stageEnergyGained();
      el.evolutionGaugeStatus.textContent = evolutionGaugeReady
        ? tr('stageGaugeFull')
       : `${Math.floor(progress)} % — ${n0.format(stageGained)} / ${n0.format(stageGoal)} — ${tr('towardNextThreshold')}`;
    }
    el.coherenceText.textContent = ''; // Système de cohérence retiré de l'interface.

    const resPlan = resonancePlan();
    const ancPlan = anchorPlan();
    el.feedDetail.textContent = state.feedCharge >= 1 ? tr('generateEnergy'): tr('recharge');
    el.stabilizeDetail.textContent = state.anchorCharge >= 1 ? tr('strengthenPassive'): tr('recharge');
    el.resonateDetail.textContent = state.resonateCharge >= 1 ? tr('chargeEchoes'): tr('recharge');
    el.protoActions.querySelectorAll('button').forEach((button) => button.removeAttribute('title'));
    const feedReady = state.feedCharge >= 1;
    const stabilizeReady = state.anchorCharge >= 1 && ancPlan.raw >= anchorMinimum();
    const resonateReady = state.resonateCharge >= 1 && resPlan.raw >= resonanceMinimum();

    const feedButton = el.protoActions.querySelector('[data-action="feed"]');
    const stabilizeButton = el.protoActions.querySelector('[data-action="stabilize"]');
    const resonateButton = el.protoActions.querySelector('[data-action="resonate"]');

    setButtonState(feedButton, feedReady);
    setButtonState(stabilizeButton, stabilizeReady);
    setButtonState(resonateButton, resonateReady);

    feedButton.classList.toggle('action-ready', feedReady);
    stabilizeButton.classList.toggle('action-ready', stabilizeReady);
    resonateButton.classList.toggle('action-ready', resonateReady);

    if (sid >= 3 && typeof window.__scheduleProtoActionsLayout === 'function') {
      window.__scheduleProtoActionsLayout();
    }

    updateEvolutionUI();
    updateObjectiveUI(progress);

    setBranchUI('intensity', el.intensityLevel, el.intensityCost, el.intensityEffect);
    setBranchUI('stability', el.stabilityLevel, el.stabilityCost, el.stabilityEffect);
    setBranchUI('resonance', el.resonanceLevel, el.resonanceCost, el.resonanceEffect);

    el.harmonicCost.textContent = state.coreCompression >= 100
      ? tr('compressionComplete')
     : `${tr('cost')}: ${n0.format(condenseCost())} · +${n1.format(condenseGain())}%`;
    el.deepCost.textContent = tr('newCompressionAction');
    setButtonState(document.querySelector('[data-action="condenseCore"]'), sid === 8 && state.coreCompression < 100 && state.energy >= condenseCost());

    updateStageNodes();
    el.progressStatus.textContent = tr('stageOf', { stage: sid });
    el.gateText.textContent = gateMessage();

    const readiness = thresholdReadiness();
    el.thresholdValue.textContent = `${Math.floor(readiness)}%`;
    el.thresholdFill.style.width = `${readiness}%`;
    const assemblyReady = thresholdConditionsMet();
    setButtonState(el.assembleThreshold, assemblyReady);
    el.assembleCost.textContent = assemblyReady ? tr('readyForStage9'): tr('stage8RequirementLine');
    el.thresholdHelp.textContent = tr('thresholdHelp');

    updateRingUI();

    const openingReady = canOpenSpace();
    setButtonState(el.openSpace, openingReady);
    if (el.openSpaceNote) {
      el.openSpaceNote.textContent = openingReady ? tr('openingReady'): tr('objectivesIncomplete');
    }

    el.soundToggle.textContent = state.soundEnabled ? tr('soundOn'): tr('soundOff');
    el.volumeSlider.value = Math.round(state.audioVolume * 100);
    el.volumeValue.textContent = `${Math.round(state.audioVolume * 100)}%`;
    el.musicLoopToggle.textContent = state.stage8MusicLoop ? tr('loopOn'): tr('loopOff');
    el.musicLoopToggle.classList.toggle('active', state.stage8MusicLoop);
    el.musicPlayPause.textContent = state.stage8MusicPaused ? tr('play'): tr('stop');
    clearNativeTooltips();
  }

  function updateEvolutionUI() {
    if (!el.evolutionPanel) return;

    if (stageId() < 7) {
      if (el.constellationGrid) {
        [...el.constellationGrid.children].forEach((dot) => {
          dot.classList.remove('lit', 'ready', 'pending');
        });
      }
      if (el.fragmentProgress) el.fragmentProgress.style.width = '0%';
      if (el.fragmentCount) el.fragmentCount.textContent = `0 / ${CONSTELLATION_REQUIRED}`;
      if (el.fragmentHelp) el.fragmentHelp.textContent = tr('constellationAppearsStage7');
      return;
    }

    const fixed = constellationFixedCount();
    const available = Math.max(0, Math.floor(state.voidFragments || 0));
    const dust = clamp(state.fragmentDust || 0, 0, 0.999);

    el.fragmentCount.textContent = `${fixed} / ${CONSTELLATION_REQUIRED} ${tr('fixed')}`;
    el.fragmentProgress.style.width = `${dust * 100}%`;

    if (fixed >= CONSTELLATION_REQUIRED) {
      el.fragmentHelp.textContent = tr('constellationCompleteHelp', { available });
    } else if (available > 0) {
      el.fragmentHelp.textContent = tr('fragmentsAvailableHelp', { available });
    } else {
      el.fragmentHelp.textContent = tr('fragmentsCrystallization', { percent: Math.floor(dust * 100) });
    }

    if (el.constellationGrid) {
      const complete = constellationComplete();
      el.constellationGrid.classList.toggle('constellation-complete', complete);
      [...el.constellationGrid.children].forEach((dot, index) => {
        dot.classList.toggle('lit', index < fixed);
        dot.classList.toggle('ready', !complete && index === fixed && fixed < CONSTELLATION_REQUIRED && available > 0);
        dot.classList.toggle('pending', !complete && index === fixed && fixed < CONSTELLATION_REQUIRED && available <= 0);
        dot.classList.toggle('complete', complete && index < CONSTELLATION_REQUIRED);
      });
    }

    if (el.phenomenonSection) el.phenomenonSection.classList.add('phase1-hidden');
    if (el.preThresholdSection) el.preThresholdSection.classList.add('phase1-hidden');
  }

  function objectiveReadyForStage(sid) {
    if (sid === 7) {
      const u = state.upgrades;
      return evolutionGaugeFull() && u.intensity >= 4 && u.stability >= 4 && u.resonance >= 4 && constellationComplete();
    }
    if (sid === 8) return stage8ReadyForOpening();
    if (sid === 9) return canOpenSpace();
    return false;
  }

  function setObjectiveRow(valueEl, current, needed) {
    valueEl.textContent = `${Math.min(current, needed)} / ${needed}`;
    valueEl.classList.toggle('ok', current >= needed);
  }

  function updateObjectiveUI(progress) {
    if (!el.objectivePanel) return;
    const sid = stageId();
    if (sid < 7) return;

    const u = state.upgrades;
    const gaugeText = progress >= 99.5 ? (lang() === 'en' ? '100% ready': '100% prêt'): `${Math.floor(progress)}%`;
    el.objEnergyValue.textContent = gaugeText;
    el.objEnergyValue.classList.toggle('ok', progress >= 99.5);

    if (sid === 7) {
      el.objectiveTitle.textContent = tr('formConstellation');
      el.objectiveHint.textContent = tr('objectiveFormConstellationHint');
      setObjectiveRow(el.objIntensityValue, u.intensity, 4);
      setObjectiveRow(el.objStabilityValue, u.stability, 4);
      setObjectiveRow(el.objResonanceValue, u.resonance, 4);
      el.objSpecialLabel.textContent = tr('constellation');
      el.objSpecialValue.textContent = `${constellationFixedCount()} / ${CONSTELLATION_REQUIRED}`;
      el.objSpecialValue.classList.toggle('ok', constellationComplete());
    } else if (sid === 8) {
      el.objectiveTitle.textContent = tr('condensePoint');
      el.objectiveHint.textContent = tr('objectiveCondenseHint');
      setObjectiveRow(el.objIntensityValue, u.intensity, 5);
      setObjectiveRow(el.objStabilityValue, u.stability, 5);
      setObjectiveRow(el.objResonanceValue, u.resonance, 5);
      el.objSpecialLabel.textContent = tr('compression');
      el.objSpecialValue.textContent = `${Math.floor(state.coreCompression)} / 100%`;
      el.objSpecialValue.classList.toggle('ok', state.coreCompression >= 100);
    } else {
      el.objectiveTitle.textContent = tr('openSpace');
      el.objectiveHint.textContent = tr('objectiveOpenSpaceHint');
      setObjectiveRow(el.objIntensityValue, u.intensity, 6);
      setObjectiveRow(el.objStabilityValue, u.stability, 6);
      setObjectiveRow(el.objResonanceValue, u.resonance, 6);
      el.objSpecialLabel.textContent = `${tr('constellation')} + ${tr('core')}`;
      const finalOk = constellationComplete() && state.coreCompression >= 100;
      el.objSpecialValue.textContent = `${constellationFixedCount()} / ${CONSTELLATION_REQUIRED} · ${Math.floor(state.coreCompression)}%`;
      el.objSpecialValue.classList.toggle('ok', finalOk);
    }

    const ready = objectiveReadyForStage(sid);
    el.objectiveReady.textContent = ready
      ? (sid === 9 ? tr('openingReady'): tr('stageNextReady'))
     : tr('objectivesIncomplete');
    el.objectiveReady.classList.toggle('ok', ready);
  }

  function updateFragmentButton(type, detailEl, text) {
    const cost = fragmentCost(type);
    detailEl.textContent = `${text} · ${tr('cost').toLowerCase()} ${cost}`;
    const btn = el.evolutionPanel.querySelector(`[data-fragment="${type}"]`);
    setButtonState(btn, stageId() >= 5 && state.voidFragments >= cost);
  }

  function formatMultiplier(value) {
    if (!Number.isFinite(value) || value <= 0) return 'x1.00';
    return `x${Math.max(1, value).toFixed(2)}`;
  }

  function branchPurchaseMultiplier(type) {
    if (type === 'intensity') {
      const current = feedGain();
      const next = previewWithUpgrade('intensity', () => feedGain());
      return next / Math.max(0.0001, current);
    }

    if (type === 'stability') {
      const current = passivePerSecond();
      const next = previewWithUpgrade('stability', () => passivePerSecond());
      if (current > 0.0001 && next > 0) return next / current;

      const lvl = state.upgrades.stability || 0;
      const currentCoefficient = 0.075 + lvl * 0.026;
      const nextCoefficient = 0.075 + (lvl + 1) * 0.026;
      return nextCoefficient / Math.max(0.0001, currentCoefficient);
    }

    if (type === 'resonance') {
      const current = Math.max(0.0001, resonancePlan().total);
      const next = previewWithUpgrade('resonance', () => resonancePlan().total);
      return next / current;
    }

    return 1;
  }

  function setBranchUI(type, levelEl, costEl, effectEl) {
    const lvl = state.upgrades[type];
    const cost = upgradeCost(type);
    levelEl.textContent = `${tr('level')} ${lvl}`;
    costEl.textContent = `${tr('cost')}: ${n0.format(cost)}`;

    const effects = {
      intensity: tr('branchIntensityEffect'),
      stability: tr('branchStabilityEffect'),
      resonance: tr('branchResonanceEffect')
    };
    const purchaseMultiplier = branchPurchaseMultiplier(type);
    effectEl.textContent = `${effects[type]} · ${formatMultiplier(purchaseMultiplier)}`;
    const btn = el.branchesPanel.querySelector(`[data-upgrade="${type}"]`);
    if (btn) btn.removeAttribute('title');
    setButtonState(btn, state.energy >= cost);
  }

  function updateRingUI() {
    if (!el.ringPanel) return;
    const types = ['intensity', 'stability', 'resonance'];
    const fills = [el.ringIntensityFill, el.ringStabilityFill, el.ringResonanceFill];
    const values = [el.ringIntensityValue, el.ringStabilityValue, el.ringResonanceValue];

    const progresses = types.map((type) => (state.upgrades[type] || 0) >= 6 ? 100: 0);
    const complete = progresses.every((value) => value >= 100);

    progresses.forEach((progress, index) => {
      const fill = fills[index];
      const value = values[index];
      if (fill) {
        fill.style.width = `${progress}%`;
        fill.parentElement.classList.toggle('seal-complete', progress >= 100);
        fill.parentElement.classList.toggle('seal-ghost', progress < 100);
      }
      if (value) value.textContent = progress >= 100 ? tr('seal'): tr('waiting');
    });

    el.ringPanel.classList.toggle('rings-complete', complete);
    el.ringPanel.classList.toggle('rings-waiting', !complete);
  }
  function gateMessage() {
    const sid = stageId();
    if (sid === 9) {
      return finalOpeningReady() ? tr('openingSpaceReady'): tr('finalGate');
    }
    if (sid === 8) {
      return stage8ReadyForOpening() ? tr('compressionReadyPass'): tr('stage8Gate');
    }
    if (sid === 7) {
      const u = state.upgrades;
      const missing = [];
      if (!evolutionGaugeFull()) missing.push(tr('gauge'));
      if (u.intensity < 4) missing.push(`${tr('intensity')} ${u.intensity}/4`);
      if (u.stability < 4) missing.push(`${tr('stability')} ${u.stability}/4`);
      if (u.resonance < 4) missing.push(`${tr('resonance')} ${u.resonance}/4`);
      if (!constellationComplete()) missing.push(`${tr('constellation')} ${constellationFixedCount()}/${CONSTELLATION_REQUIRED}`);
      return missing.length ? `${tr('objectiveKicker')}: ${missing.join(' · ')}`: tr('formConstellation');
    }
    const next = stages[state.stageIndex + 1];
    if (!next) return '';
    const missing = [];
    const req = next.req;
    if (state.upgrades.intensity < req.intensity) missing.push(`${tr('intensity')} ${state.upgrades.intensity}/${req.intensity}`);
    if (state.upgrades.stability < req.stability) missing.push(`${tr('stability')} ${state.upgrades.stability}/${req.stability}`);
    if (state.upgrades.resonance < req.resonance) missing.push(`${tr('resonance')} ${state.upgrades.resonance}/${req.resonance}`);
    if (state.stableStructure < (req.structure || 0)) missing.push(`${tr('structure')} ${n2.format(state.stableStructure)}/${req.structure}`);
    if ((req.fragments || 0) && state.constellationFragments < req.fragments) missing.push(`${tr('constellation')} ${Math.floor(state.constellationFragments)}/${req.fragments}`);
    const goal = stageEnergyGoal();
    const gained = stageEnergyGained();
    if (!evolutionGaugeFull()) missing.push(`${tr('gauge')} ${n0.format(gained)}/${n0.format(goal)}`);
    const compact = missing.slice(0, 4).join(' · ') + (missing.length > 4 ? ` · +${missing.length - 4}`: '');
    el.gateText.removeAttribute('title');
    return missing.length ? tr('toComplete', { items: compact }): tr('nextRevealReady');
  }

  function setupStageNodes() {
    el.stageNodes.innerHTML = '';
    for (const st of stages) {
      const node = document.createElement('div');
      node.className = 'stage-node';
      node.textContent = st.id;
      node.removeAttribute('title');
      el.stageNodes.appendChild(node);
    }
  }
  function updateStageNodes() {
    [...el.stageNodes.children].forEach((node, i) => {
      node.classList.toggle('done', i < state.stageIndex);
      node.classList.toggle('current', i === state.stageIndex);
    });
  }

  function clearNativeTooltips() {
    document.querySelectorAll('[title]').forEach((node) => node.removeAttribute('title'));
  }

  function setButtonState(button, enabled) {
    if (!button) return;
    button.disabled = !enabled;
    button.classList.toggle('locked', !enabled);
  }
  function reveal(element, condition) { element.classList.toggle('reveal', Boolean(condition)); }

  function setBackground(image, first = false) {
    const show = activeBg === 'A' ? el.bgB: el.bgA;
    const hide = activeBg === 'A' ? el.bgA: el.bgB;
    if (first) {
      el.bgA.style.backgroundImage = `url("${image}")`;
      el.bgA.classList.add('visible');
      el.bgB.classList.remove('visible');
      activeBg = 'A';
      return;
    }
    show.style.backgroundImage = `url("${image}")`;
    show.classList.add('visible');
    hide.classList.remove('visible');
    activeBg = activeBg === 'A' ? 'B': 'A';
  }

  function resizeCanvas() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    dimensions.w = window.innerWidth;
    dimensions.h = window.innerHeight;
    dimensions.dpr = dpr;
    dimensions.cx = dimensions.w / 2;
    dimensions.cy = dimensions.h / 2;
    el.canvas.width = Math.floor(dimensions.w * dpr);
    el.canvas.height = Math.floor(dimensions.h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticles() {
    const count = Math.floor((dimensions.w * dimensions.h) / 16500);
    particles = Array.from({ length: clamp(count, 65, 190) }, () => ({
      angle: Math.random() * TAU,
      radius: Math.pow(Math.random(), .72) * Math.min(dimensions.w, dimensions.h) * .58,
      speed: (Math.random() * .18 + .025) * (Math.random() < .5 ? -1: 1),
      size: Math.random() * 1.2 + .35,
      alpha: Math.random() * .38 + .08,
      drift: Math.random() * TAU
    }));
  }

  function draw(time, dt) {
    ctx.clearRect(0, 0, dimensions.w, dimensions.h);
    const sid = stageId();
    drawParticles(time, dt, sid);
    if (sid >= 2) drawAmbientRings(time, sid);
    if (sid >= 5) drawTriadicPaths(time, sid);
    if (sid === 9) drawThresholdRings(time);
    drawPulseWaves();
    drawEchoBursts(time);
    if (openingSequence.active || el.game.classList.contains('space-opening-active')) drawSpaceOpeningFx(time);
  }

  function drawSpaceOpeningFx(time) {
    const elapsed = openingSequence.active
      ? (performance.now() - openingSequence.startedAt) / 1000
     : 9;
    const p = clamp(elapsed / 9, 0, 1);
    const contract = clamp((elapsed - .8) / 1.6, 0, 1);
    const rift = clamp((elapsed - 2.3) / 2.0, 0, 1);
    const reveal = clamp((elapsed - 4.0) / 2.5, 0, 1);

    const cx = dimensions.cx;
    const cy = dimensions.cy;
    const base = Math.min(dimensions.w, dimensions.h);

    ctx.save();
    ctx.translate(cx, cy);

    const rayCount = 18;
    for (let i = 0; i < rayCount; i++) {
      const a = i * TAU / rayCount + time * .06;
      const far = base * (.34 + .10 * Math.sin(i + time));
      const near = base * (.025 + .04 * (1 - contract));
      const alpha = (.04 + contract * .15 + reveal * .06) * (1 - Math.min(1, p * .8));
      ctx.strokeStyle = `rgba(255, 214, 143, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * far, Math.sin(a) * far * .62);
      ctx.lineTo(Math.cos(a) * near, Math.sin(a) * near * .62);
      ctx.stroke();
    }

    const coreRadius = base * (.055 - contract * .034 + reveal * .01);
    const glow = .35 + contract * .45 + rift * .30;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, base * (.10 + rift * .10));
    g.addColorStop(0, `rgba(255, 244, 215, ${.75 * glow})`);
    g.addColorStop(.22, `rgba(248, 196, 91, ${.35 * glow})`);
    g.addColorStop(1, 'rgba(248, 196, 91, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, base * (.10 + rift * .10), 0, TAU);
    ctx.fill();

    if (coreRadius > 0) {
      ctx.fillStyle = `rgba(255, 243, 211, ${.46 + contract * .34})`;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(3, coreRadius), 0, TAU);
      ctx.fill();
    }

    if (rift > 0) {
      const h = base * (.10 + rift * .55);
      const w = base * (.002 + rift * .020 + reveal * .030);
      const grad = ctx.createLinearGradient(0, -h, 0, h);
      grad.addColorStop(0, 'rgba(90, 110, 255, 0)');
      grad.addColorStop(.46, `rgba(185, 205, 255, ${.16 + rift * .36})`);
      grad.addColorStop(.50, `rgba(255, 250, 230, ${.55 + rift * .35})`);
      grad.addColorStop(.54, `rgba(185, 205, 255, ${.16 + rift * .36})`);
      grad.addColorStop(1, 'rgba(90, 110, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(-w / 2, -h, w, h * 2);

      ctx.strokeStyle = `rgba(255, 236, 190, ${.20 + rift * .44})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -h * .96);
      ctx.bezierCurveTo(-w * 6, -h * .35, w * 5, h * .16, 0, h * .96);
      ctx.stroke();
    }

    if (reveal > 0) {
      for (let i = 0; i < 70; i++) {
        const a = (i * 12.9898 % 6.283) + time * .018;
        const rr = base * (.08 + ((i * 37) % 100) / 100 * .54);
        const x = Math.cos(a) * rr;
        const y = Math.sin(a * 1.3) * rr * .52;
        const alpha = reveal * (.06 + ((i * 17) % 100) / 100 * .28);
        ctx.fillStyle = `rgba(194, 214, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, 0.7 + ((i * 11) % 7) * .12, 0, TAU);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawParticles(time, dt, sid) {
    const cx = dimensions.cx;
    const cy = dimensions.cy;
    const field = .55 + sid * .09;
    for (const p of particles) {
      p.angle += p.speed * dt * (.55 + sid * .055);
      const sway = Math.sin(time * .27 + p.drift) * 10 * field;
      const x = cx + Math.cos(p.angle) * (p.radius + sway);
      const y = cy + Math.sin(p.angle) * (p.radius * .58 + sway * .25);
      const a = Math.min(0.85, p.alpha * (.62 + sid * .105));
      ctx.beginPath();
      ctx.fillStyle = `rgba(232, 178, 82, ${a})`;
      ctx.arc(x, y, p.size, 0, TAU);
      ctx.fill();
    }
  }

  function drawAmbientRings(time, sid) {
    const cx = dimensions.cx;
    const cy = dimensions.cy;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = `rgba(255, 205, 115, ${0.14 + sid * .024})`;
    ctx.lineWidth = 1;
    const maxR = Math.min(dimensions.w, dimensions.h) * (.1 + sid * .035);
    for (let i = 0; i < Math.min(10, sid + 2); i++) {
      const r = maxR * (i + 1) / (sid + 2) + Math.sin(time * .4 + i) * 3;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.stroke();
    }
    ctx.strokeStyle = `rgba(255, 205, 115, ${0.075 + sid * .014})`;
    ctx.beginPath();
    ctx.moveTo(-dimensions.w * .42, 0);
    ctx.lineTo(dimensions.w * .42, 0);
    ctx.moveTo(0, -dimensions.h * .38);
    ctx.lineTo(0, dimensions.h * .38);
    ctx.stroke();
    ctx.restore();
  }

  function drawTriadicPaths(time, sid) {
    const cx = dimensions.cx;
    const cy = dimensions.cy;
    const r = Math.min(dimensions.w, dimensions.h) * .24;
    const alpha = .14 + sid * .022;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = `rgba(229, 183, 94, ${alpha})`;
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + i * TAU / 3;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r * .78;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(Math.cos(a + .4) * r * .38, Math.sin(a + .4) * r * .36, x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 10 + Math.sin(time * 1.4 + i) * 2, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawThresholdRings(time) {
    const cx = dimensions.cx;
    const cy = dimensions.cy;

    const vals = [state.upgrades.intensity, state.upgrades.stability, state.upgrades.resonance]
      .map(v => v >= 6 ? 100: 0);
    const radii = [105, 137, 171].map(v => v * Math.min(dimensions.w, dimensions.h) / 900);

    ctx.save();
    ctx.translate(cx, cy);

    for (let i = 0; i < 3; i++) {
      const complete = vals[i] >= 100;

      ctx.lineWidth = 1;
      ctx.strokeStyle = complete
        ? `rgba(255, 205, 115, ${.20})`
       : `rgba(255, 205, 115, ${.055})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, radii[i] * (1.05 + i * .08), radii[i] * (.62 + i * .04), time * .07 + i, 0, TAU);
      ctx.stroke();

      if (complete) {
        ctx.lineWidth = 3;
        ctx.strokeStyle = `rgba(255, 238, 184, ${.72 + Math.sin(time * 2 + i) * .10})`;
        ctx.beginPath();
        ctx.arc(0, 0, radii[i], 0, TAU);
        ctx.stroke();
      }
    }

    const all = vals.every(v => v >= 100);
    if (all) {
      ctx.strokeStyle = `rgba(255, 238, 184, ${.58 + Math.sin(time * 2) * .18})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, radii[2] + 22, 0, TAU);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawPulseWaves() {
    for (const w of pulseWaves) {
      const p = w.t / w.life;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(255, 225, 160, ${(1 - p) * .72 * w.strength})`;
      ctx.lineWidth = w.echo ? 1.8: 2.6;
      ctx.arc(w.x, w.y, w.r, 0, TAU);
      ctx.stroke();
    }
  }

  function drawEchoBursts(time) {
    for (const b of echoBursts) {
      const p = b.t / b.life;
      const a = (1 - p) * .48 * b.intensity;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(time * .4);
      ctx.strokeStyle = `rgba(255, 224, 162, ${a})`;
      ctx.lineWidth = 1.5;
      const arms = b.type === 'silence' ? 6: 4;
      for (let i = 0; i < arms; i++) {
        const ang = i * TAU / arms;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 26 * p, Math.sin(ang) * 26 * p);
        ctx.lineTo(Math.cos(ang) * (90 + p * 80), Math.sin(ang) * (90 + p * 80));
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function pulseAt(x, y, strength = 1, echo = false) {
    pulseWaves.push({ x, y, r: 10, t: 0, life: echo ? 2.0: 1.25, strength, echo });
  }

  function isInteractiveTarget(target) {
    return Boolean(target.closest('button, input, label, .panel, .music-player, .bottom-nav'));
  }
  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
  function revealTextShort(text) { return text.length > 100 ? text.slice(0, 100) + '…': text; }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2800);
  }

  function primeAudio() {
    if (!audio.ctx) setupAudio();
    if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume().catch(() => {});
    if (state.soundEnabled) syncMusicToStage();
  }
  function setupAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audio.ctx = new AudioCtx();
    audio.compressor = audio.ctx.createDynamicsCompressor();
    audio.compressor.threshold.value = -18;
    audio.compressor.knee.value = 20;
    audio.compressor.ratio.value = 2.5;
    audio.compressor.attack.value = .018;
    audio.compressor.release.value = .35;
    audio.master = audio.ctx.createGain();
    audio.master.gain.value = .55 * state.audioVolume;
    audio.compressor.connect(audio.master);
    audio.master.connect(audio.ctx.destination);
  }
  function updateAudioVolumes() {
    if (audio.master) audio.master.gain.value = .55 * state.audioVolume;
    const base = state.soundEnabled ? state.audioVolume: 0;
    audio.music.stage7.volume = clamp(base * .78, 0, 1);
    audio.music.stage8.volume = clamp(base * .70, 0, 1);
  }

  function playTone(kind) {
    if (!state.soundEnabled) return;
    if (!audio.ctx) return;
    const t = audio.ctx.currentTime;
    const out = audio.compressor;
    const gain = audio.ctx.createGain();
    gain.connect(out);
    gain.gain.setValueAtTime(0.0001, t);
    let oscType = 'sine', f1 = 440, f2 = 660, dur = .24, vol = .18;
    if (kind === 'first') { f1 = 196; f2 = 260; dur = .42; vol = .12; }
    if (kind === 'click') { f1 = 250; f2 = 420; dur = .18; vol = .14; }
    if (kind === 'feed') { f1 = 210; f2 = 660; dur = .42; vol = .22; oscType = 'triangle'; }
    if (kind === 'stabilize' || kind === 'stability') { f1 = 150; f2 = 118; dur = .55; vol = .22; oscType = 'sine'; }
    if (kind === 'resonate' || kind === 'resonance') { f1 = 330; f2 = 660; dur = .75; vol = .18; oscType = 'sine'; }
    if (kind === 'intensity') { f1 = 280; f2 = 740; dur = .34; vol = .19; oscType = 'triangle'; }
    if (kind === 'echo') { f1 = 420; f2 = 520; dur = .52; vol = .11; }
    if (kind === 'silence') { f1 = 512; f2 = 384; dur = .9; vol = .12; }
    if (kind === 'stage') { f1 = 180; f2 = 540; dur = 1.1; vol = .16; }
    if (kind === 'threshold') { f1 = 180; f2 = 720; dur = 1.4; vol = .22; }
    if (kind === 'constellation') { f1 = 196; f2 = 784; dur = 1.75; vol = .24; }
    if (kind === 'open') { f1 = 140; f2 = 880; dur = 2.2; vol = .26; }
    if (kind === 'denied') { f1 = 180; f2 = 145; dur = .2; vol = .09; oscType = 'sawtooth'; }
    if (kind === 'harmonic') { f1 = 256; f2 = 768; dur = .85; vol = .17; }
    if (kind === 'deep') { f1 = 112; f2 = 224; dur = 1.1; vol = .18; }

    gain.gain.linearRampToValueAtTime(vol, t + .025);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const osc = audio.ctx.createOscillator();
    osc.type = oscType;
    osc.frequency.setValueAtTime(f1, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + dur * .8);
    osc.connect(gain);
    osc.start(t);
    osc.stop(t + dur + .05);

    if (kind === 'resonate' || kind === 'echo' || kind === 'silence' || kind === 'open' || kind === 'constellation') {
      const osc2 = audio.ctx.createOscillator();
      const g2 = audio.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(f2 * 1.5, t + .04);
      g2.gain.setValueAtTime(vol * .18, t + .04);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 1.4);
      osc2.connect(g2).connect(out);
      osc2.start(t + .04);
      osc2.stop(t + dur * 1.45);
    }
  }

  function playOpeningBreath() {
    if (!state.soundEnabled || !audio.ctx || !audio.compressor) return;

    const t = audio.ctx.currentTime;
    const out = audio.compressor;

    const g = audio.ctx.createGain();
    const low = audio.ctx.createOscillator();
    const high = audio.ctx.createOscillator();
    const filter = audio.ctx.createBiquadFilter();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, t);
    filter.frequency.exponentialRampToValueAtTime(2400, t + 3.8);

    low.type = 'sine';
    high.type = 'triangle';
    low.frequency.setValueAtTime(58, t);
    low.frequency.exponentialRampToValueAtTime(116, t + 3.2);
    high.frequency.setValueAtTime(388, t + .65);
    high.frequency.exponentialRampToValueAtTime(776, t + 4.2);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.12 * state.audioVolume, t + .8);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4.8);

    low.connect(filter);
    high.connect(filter);
    filter.connect(g).connect(out);

    low.start(t);
    high.start(t + .65);
    low.stop(t + 4.9);
    high.stop(t + 4.9);
  }

  function maybePlayAmbientMoment() {
    if (!state.soundEnabled || !audio.ctx || stageId() < 1 || stageId() >= 7) return;
    const t = audio.ctx.currentTime;
    const g = audio.ctx.createGain();
    const osc = audio.ctx.createOscillator();
    const filter = audio.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 520 + Math.random() * 900;
    filter.Q.value = 1.2;
    osc.type = 'sine';
    osc.frequency.value = 280 + Math.random() * 320 + stageId() * 24;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.035 + stageId() * .006, t + .3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2 + Math.random() * 1.2);
    osc.connect(filter).connect(g).connect(audio.compressor);
    osc.start(t);
    osc.stop(t + 3.6);
  }

  function syncMusicToStage() {
    updateAudioVolumes();
    if (!state.soundEnabled) { pauseAllMusic(true); return; }
    const sid = stageId();
    let target = null;
    if (sid === 7) target = 'stage7';
    if (sid >= 8) target = 'stage8';

    for (const [key, music] of Object.entries(audio.music)) {
      if (key !== target && !music.paused) music.pause();
    }
    audio.activeMusic = target;
    if (!target) return;
    const m = audio.music[target];
    if (target === 'stage8') {
      m.loop = state.stage8MusicLoop;
      if (state.stage8MusicPaused) {
        m.pause();
        return;
      }
    }
    if (m.paused) {
      m.play().catch(() => {
        if (target === 'stage8' && !state.stage8MusicPaused) {
          state.stage8MusicPaused = true;
          updateUI();
          saveState();
        }
      });
    }
  }
  function pauseAllMusic(storeTime) {
    for (const [key, music] of Object.entries(audio.music)) {
      if (storeTime) {
        if (key === 'stage7') state.stage7MusicTime = music.currentTime || 0;
        if (key === 'stage8') state.stage8MusicTime = music.currentTime || 0;
      }
      music.pause();
    }
  }
  function updateMusicClock() {
    const m = audio.music.stage8;
    if (m.duration && isFinite(m.duration)) {
      if (!musicSeekDragging) el.musicSeek.value = String(Math.floor((m.currentTime / m.duration) * 1000));
      el.musicTime.textContent = `${formatTime(m.currentTime)} / ${formatTime(m.duration)}`;
      state.stage8MusicTime = m.currentTime || state.stage8MusicTime;
    } else {
      el.musicTime.textContent = '00:00 / 00:00';
    }
    const p = audio.music.stage7;
    state.stage7MusicTime = p.currentTime || state.stage7MusicTime;
  }
  function seekStage8Music() {
    const m = audio.music.stage8;
    if (m.duration && isFinite(m.duration)) {
      m.currentTime = (Number(el.musicSeek.value) / 1000) * m.duration;
      state.stage8MusicTime = m.currentTime;
      saveState();
    }
  }
  function updateMusicTimeUIFromSlider() {
    const m = audio.music.stage8;
    if (m.duration && isFinite(m.duration)) {
      const value = (Number(el.musicSeek.value) / 1000) * m.duration;
      el.musicTime.textContent = `${formatTime(value)} / ${formatTime(m.duration)}`;
    }
  }
  function formatTime(seconds) {
    seconds = Math.max(0, seconds || 0);
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function saveState() {
    try {
      state.saveVersion = SAVE_VERSION;
      state.stageEntryEnergy = Number.isFinite(state.stageEntryEnergy) ? clamp(state.stageEntryEnergy, 0, Math.max(0, state.totalEnergy || 0)): Math.max(0, state.totalEnergy || 0);
      state.lastSave = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw): null;
    } catch (e) { return null; }
  }
})();

(function orbitProtoActionsAroundCore() {
  const game = document.getElementById('game');
  const core = document.getElementById('coreButton');
  const actions = {
    feed: document.querySelector('.proto-action[data-action="feed"]'),
    resonate: document.querySelector('.proto-action[data-action="resonate"]'),
    stabilize: document.querySelector('.proto-action[data-action="stabilize"]')
  };
  if (!game || !core || !actions.feed || !actions.resonate || !actions.stabilize) return;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function layout() {
    const gameRect = game.getBoundingClientRect();

    const centerX = Math.round(gameRect.width / 2);
    const centerY = Math.round(gameRect.height / 2);

    const base = Math.min(window.innerWidth, window.innerHeight || document.documentElement.clientHeight);
    const radius = clamp(base * 0.195, 138, 172);
    const halfTriangleWidth = radius * 0.8660254038;

    const points = {
      feed:      { x: Math.round(centerX),                     y: Math.round(centerY - radius) },
      resonate:  { x: Math.round(centerX - halfTriangleWidth), y: Math.round(centerY + radius * 0.5) },
      stabilize: { x: Math.round(centerX + halfTriangleWidth), y: Math.round(centerY + radius * 0.5) }
    };

    for (const [key, point] of Object.entries(points)) {
      const button = actions[key];
      const left = `${point.x}px`;
      const top = `${point.y}px`;

      if (button.dataset.orbitLeft !== left || button.dataset.orbitTop !== top) {
        button.dataset.orbitLeft = left;
        button.dataset.orbitTop = top;
        button.style.setProperty('--orbit-left', left);
        button.style.setProperty('--orbit-top', top);
        button.style.setProperty('left', left, 'important');
        button.style.setProperty('top', top, 'important');
      }

      button.style.setProperty('right', 'auto', 'important');
      button.style.setProperty('translate', '-50% -50%', 'important');
      button.style.setProperty('display', 'flex', 'important');
      button.style.setProperty('visibility', 'visible', 'important');
      button.style.removeProperty('opacity');
    }
  }

  let raf = 0;
  function scheduleLayout() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(layout);
  }

  window.__layoutProtoActionsNow = layout;
  window.__scheduleProtoActionsLayout = scheduleLayout;

  window.addEventListener('resize', scheduleLayout, { passive: true });
  window.addEventListener('orientationchange', scheduleLayout, { passive: true });
  document.addEventListener('DOMContentLoaded', scheduleLayout);
  setTimeout(scheduleLayout, 0);
  setTimeout(scheduleLayout, 80);
  setTimeout(scheduleLayout, 250);
})();
