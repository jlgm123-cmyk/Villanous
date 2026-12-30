import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canEnlargeOrNormalizeHero,
  canPlayCard,
  canPlayHeroToLocation,
  canShrinkOrNormalizeHero,
  canTargetHeroForVanquish,
  canUseRavenPreMove,
  canUseSheriffPreMove,
  confirmLocalHandoff,
  createGame,
  endTurn,
  getActivatableCards,
  getAllyEffectiveStrength,
  getCrushingBlowEligibleAllies,
  getEffectiveActivateCost,
  getEffectiveCardCost,
  getEffectiveCardCostAtLocation,
  getEligibleAlliesForHero,
  getEndOfTurnHandSize,
  getHeroEffectiveStrength,
  getHookDiscardableItems,
  getHypnotizableHeroes,
  getLocationActionStates,
  getObjectiveProgress,
  getRavenAvailableActions,
  hasAliceBlockingMove,
  hasCarpetInRealm,
  hasFloraRevealingHand,
  hasNeverLandMap,
  hasScarabPendantInRealm,
  isActionBlocked,
  isHeroProtectedByDisguise,
  isHeroTaunted,
  isJafarVictoryReady,
  isLocationBlockedForCurse,
  moveVillain,
  openRavenPreMove,
  payToRemoveCleverDisguise,
  resolveActivateCard,
  resolveAttachItemToAlly,
  resolveAyeAyeSir,
  resolveConditionPrompt,
  resolveConvertGuards,
  resolveCowardiceAlly,
  resolveDiscardCards,
  resolveDragonForm,
  resolveFateChoice,
  resolveFateTargetSelection,
  resolveGazeemRecoverItem,
  resolveGiveThemAScare,
  resolveHookRevealHero,
  resolveHypnotizeHero,
  resolveIagoActivate,
  resolveMaliceDefeatHero,
  resolveManipulationRecover,
  resolveMoveAllyOrItem,
  resolveMoveHero,
  resolveMrStarkeyMoveHero,
  resolveNecessarySacrifice,
  resolveOffWithHead,
  resolvePlayCard,
  resolveRavenAction,
  resolveRavenMove,
  resolveScrying,
  resolveSheriffPreMove,
  resolveShrinkHeroes,
  resolveSnakeAmI,
  resolveSorcerousPowerStep,
  resolveTyrannyDiscardThree,
  resolveVanquish,
  countBindingContractsInRealm,
  getBindingContractCostForHero,
  getBindingContractEligibleHeroes,
  getUrsulaLockLocationIndex,
  getWhirlpoolCostForHero,
  hasArielBlockingMove,
  isUrsulaVictoryReady,
  resolveBindingContract,
  resolveChangeForm,
  resolveCrownActivateFate,
  resolveFlotsamJetsamMove,
  resolveGrowGiantAction,
  resolveOpportunistRecover,
  resolvePoorUnfortunateSoulsStep,
  resolveWhirlpool,
  canMoveAllyCard,
  canUseChariot,
  countUntrappedTitansAtOlympus,
  getGospelTruthTargets,
  isHadesVictoryReady,
  openChariotMove,
  resolveAchillesHeel,
  resolveChariotAction,
  resolveChariotMove,
  resolveGetReadyRumble,
  resolveMortalityPotion,
  resolvePainMoveHero,
  resolvePlanetsAlign,
  resolvePyrosUntrap,
  resolveRageMoveHero,
  resolveStratosMoveHero,
  selectCardToPlay,
  triggerActionSlot,
  canBrewPoison,
  countDistinctIngredientsPlayed,
  getBashfulBrewTax,
  getBlackMagicEligibleCards,
  getBlackOfNightAvailableActions,
  getTakeABiteEligibleHeroes,
  getThunderboltEligibleIngredients,
  hasBashfulInRealm,
  hasDocInRealm,
  hasSnowWhiteInRealm,
  resolveBlackMagic,
  resolveBlackOfNightAction,
  resolveBrewPoison,
  resolveHuntsmanMove,
  resolveMagicTomesPick,
  resolveScreamOfFright,
  resolveTakeABite,
  resolveThunderbolt,
  resolveVanityScry,
  skipSleepySecondFate,
  canUseCane,
  controlsTalisman,
  getFacilierHandCardsForLouis,
  getJujuStealableItems,
  hasMamaOdieInRealm,
  hasTianaInRealm,
  isRuleNewOrleansInFortunePile,
  openCaneAction,
  resolveCaneAction,
  resolveDesperationPick,
  resolveEudoraOpponentSelect,
  resolveFacilierScryFortune,
  resolveFrogFormAttach,
  resolveIllusionPowderClean,
  resolveLawrenceMove,
  resolveLouisFortunePick,
  resolveShadowManEscort,
  resolveSleightOfHandPick,
  resolveTerrorRecover,
  resolveTheCardsWillTellStep,
  resolveVoodooDollsMoveHero,
  getRatiganSabotageTargets,
  hasRatiganMouseQueenInRealm,
  hasRatiganFlavershamAtSecretLair,
  isRatiganSuperiorMindReady,
  isRatiganVictoryReady,
  resolveAirshipActivate,
  resolveExtravagantPickItem,
  resolveGearsDiscount,
  resolveOliviaOpponentSelect,
  getScarSuccessionStrength,
  isMufasaInSuccession,
  isScarVictoryReady,
  hasRafikiInRealm,
  hasSimbaInRealm,
  isHeroShieldedByRafikisStick,
  isScarHyena,
  getScarStickWithMeLocations,
  getScarStickWithMeAvailableActions,
  resolveInjusticeScry,
  resolveShenziFreeHyena,
  resolveStampedeMoveHero,
  resolveFeedingFrenzy,
  resolveBePreparedPick,
  resolveStickWithMeChoose,
  resolveWhisperPick,
  resolveLongLiveTheKingPick,
  addPowerToKronk,
  dismissYzmaAfterThemResult,
  dismissYzmaEavesdrop,
  dismissYzmaSmashResult,
  findKronkInPlayer,
  getYzmaFateDecks,
  getYzmaTotalFateDeckCards,
  hasTipoOrChacaInRealm,
  isBeautySleepAllowedNow,
  isKuzcoInRealm,
  resolveYzmaBeautySleepChoice,
  resolveYzmaCruelIronyPick,
  resolveYzmaFerocityDefeat,
  resolveYzmaFinishJobMove,
  resolveYzmaPickFateDeck,
  canUseCruellaWhateverItTakes,
  getCruellaCapturedTotal,
  hasAnitaRogerAtLocation,
  hasNannyAtLocation,
  hasPongoAtLocation,
  resolveCruellaAddPuppySupply,
  resolveCruellaRoadsterMovePuppies,
  resolveCruellaSpottedReveal,
  getGothelAgingTargets,
  getGothelDuplicityTargets,
  getGothelMaximusTargets,
  getMotherGothelTrust,
  getRapunzelLocationIndex,
  hasPascalAtLocation,
  hasUlfAtLocation,
  resolveGothelCrownChoice,
  resolveGothelDuplicityDefeat,
  resolveGothelLetDownHair,
  resolveGothelRecoverDiscard,
  resolveGothelRoyalGuardMove,
  resolveGothelStabbingtonRapunzel,
  evaluatePeteStartOfTurnGoals,
  checkPeteGoalWin,
  resolvePeteBanditExtra,
  resolvePeteHorseMove,
  resolvePeteParrotRecover,
  resolvePeteSneakyPeteScry,
  resolvePeteAirStrikeSelect,
  resolvePeteCricketMove,
  resolvePeteMischiefRecover,
  resolvePeteOutrageMove,
  resolveMimNotCheatingOrder,
  toggleMimBattleWitsDiscardCard,
  confirmMimBattleWitsDiscard,
  resolveMimMakeRulesDefeat,
  resolveMimSportingChance,
  getGastonRemainingObstacles,
  hasBelleInPlay,
  getGastonHuntersInstinctHeroes,
  resolveGastonRemoveObstacle,
  resolveGastonReplaceObstacle,
  resolveGastonSwoon,
  resolveGastonIntimidatingAck,
  resolveGastonHuntersInstinct,
  resolveGastonBeastPushAllies,
  hasHenWenInPlay,
  hasDyrnwynInPlay,
  heroHasDyrnwyn,
  getHornedKingStr1Heroes,
  resolveHkCauldronStartDiscard,
  resolveHkPowerOfCauldronPremove,
  resolveHkShowMeCauldron,
  resolveHkBargain,
  resolveHkPigKeeper,
  resolveHkOnlyMomentsItem,
  resolveHkWitchesChoice,
  resolveHkReunitedPick,
  resolveHkDoliMoveHero,
  hasLtCinderellaActive,
  hasLtGusActive,
  hasLtFairyGodmotherActive,
  isLtBallroomBlockedForAllies,
  canEnterLtLocation,
  isLtPrinceInBallroom,
  isLtBallGownSisterInBallroom,
  countLtGlassSlippersInPlay,
  isLtWeddingBellsReady,
  resolveLtTrapHeroSelect,
  resolveLtKeyActivate,
  resolveLtInvitationPeek,
  resolveLtCaneRemoveSlipper,
  resolveLtThiefPick,
  resolveLtNeverGoBackOrder,
  resolveLtStillAChanceChoice,
  resolveLtAndOneMoreDiscard,
  resolveLtJaqDiscardItem,
  resolveLtViciousJokesPick,
  getLotsoBuzzLocationIndex,
  hasLotsoBuzzGuardianAtLocation,
  isLotsoBuzzInCaterpillarRoom,
  isLotsoRexProtected,
  getLotsoZeroStrengthHeroesInCaterpillar,
  isLotsoVictoryReady,
  getLotsoReducibleHeroes,
  getLotsoReducibleOutsideCaterpillar,
  getLotsoWheresYourKidTargets,
  resolveLotsoBookworm,
  resolveLotsoPatrollingPick,
  resolveLotsoNotAgeAppropriate,
  resolveLotsoOriginalFactoryDest,
  resolveLotsoBigBabyPlace,
  resolveLotsoStretchMove,
  resolveLotsoWheresYourKidPick,
  canMoveHeroCard,
  canUpgradeSyndromeOmnidroid,
  upgradeSyndromeOmnidroid,
  getSyndromeMajorModificationCopies,
  getSyndromeOmnidroidStrength,
  hasFrozoneAtLocation,
  isHeroShieldedByForceField,
  isSyndromeOmnidroidActiveOnVillainSide,
  isSyndromeOmnidroidBlockingLocation,
  isSyndromeVictoryReady,
  resolveSyndromeZeroPointAttach,
  resolveSyndromeContainmentUnit,
  resolveSyndromeIdentificationPlease,
  resolveSyndromeMonologuingDiscard,
  resolveSyndromeBioProbeDefeat,
  resolveSyndrome15YearsPlace,
  resolveSyndromeTeamworkOrder,
  syncSyndromeOmnidroidState,
  hasOogieSallyInRealm,
  canVillainMoveToLocation,
  isOogieJackInPlay,
  getOogieBarrelBonus,
  getOogieHelloPenalty,
  getOogieEffectiveRollTotal,
  resolveOogieDiceReroll,
  resolveOogieDiceSetResult,
  resolveOogieDiceConfirm,
  resolveOogieMakingChristmastimeAction,
  resolveOogieBaggedHimPick,
  resolveOogieBatsRecover,
  resolveOogieBathtubActivate,
  resolveOogieTrickOrTreatSteal,
  resolveOogieSantaDiscard,
  resolveOogieMayorPlaceHero,
  resolveOogieSetThingsRight,
} from './engine';
import { computeNextAiStep, isAiPendingActor, isWaitingForHumanPending } from './ai';
import { aVillano, deLocacion, deVillano, pluralize } from './spanish';
import { ASSETS, VILLAINS, VILLAIN_LIST } from './villains';

test('initializes game cleanly with 4 cards, official starting power (0/1), and locked Hangman Tree for Hook', () => {
  const state = createGame('prince_john', 'captain_hook', 'ai', 'normal', 42);
  assert.equal(state.status, 'playing');
  assert.equal(state.phase, 'move');
  assert.equal(state.players[0].hand.length, 4);
  assert.equal(state.players[1].hand.length, 4);
  assert.equal(state.players[0].power, 0); // Official: 1st player starts with 0 Power
  assert.equal(state.players[1].power, 1); // Official: 2nd player starts with 1 Power
  assert.equal(state.players[1].locations[3].locked, true);
  assert.equal(state.players[0].locations[3].locked, false);
});

test('enforces movement to a different unlocked location', () => {
  const state = createGame('captain_hook', 'maleficent', 'ai', 'normal', 101);
  assert.equal(state.players[0].currentLocation, -1);
  const locked = moveVillain(state, 3);
  assert.equal(locked.phase, 'move');
  // On Turn 1 (off-board), any unlocked location including index 0 is valid
  const firstMove = moveVillain(state, 0);
  assert.equal(firstMove.phase, 'actions');
  assert.equal(firstMove.players[0].currentLocation, 0);
  // Once placed on location 0, a subsequent move phase must go to a different unlocked location
  const nextMovePhase = { ...firstMove, phase: 'move' as const };
  const stay = moveVillain(nextMovePhase, 0);
  assert.equal(stay.phase, 'move');
  const moved = moveVillain(nextMovePhase, 1);
  assert.equal(moved.phase, 'actions');
  assert.equal(moved.players[0].currentLocation, 1);
});

test('playing a Hero via Fate covers top actions and vanquishing uncovers them', () => {
  let state = createGame('prince_john', 'maleficent', 'local', 'normal', 77);
  state = moveVillain(state, 2); // Nottingham has fate at top
  const fateSlot = state.players[0].locations[2].actions.find((a) => a.type === 'fate')!;
  state = triggerActionSlot(state, fateSlot.id);
  assert.equal(state.pending?.type, 'fate_choose');
  if (state.pending?.type === 'fate_choose') {
    const heroCard =
      state.pending.revealedCards.find((c) => c.type === 'hero') ?? state.pending.revealedCards[0];
    state = resolveFateChoice(state, heroCard.uid, 0);
    if (heroCard.type === 'hero') {
      const malLoc0 = state.players[1].locations[0];
      assert.equal(malLoc0.heroes.length, 1);
      const topSlots = malLoc0.actions.filter((a) => a.position === 'top');
      const bottomSlots = malLoc0.actions.filter((a) => a.position === 'bottom');
      assert.equal(isActionBlocked(malLoc0, topSlots[0]), true);
      assert.equal(isActionBlocked(malLoc0, bottomSlots[0]), false);
    }
  }
});

test('Prince John wins at the start of his turn with >= 20 Power', () => {
  let state = createGame('prince_john', 'maleficent', 'ai', 'normal', 123);
  state.players[0].power = 20;
  state = moveVillain(state, 3); // La Cárcel
  state = endTurn(state);
  assert.equal(state.status, 'playing');
  state = moveVillain(state, 1);
  state = endTurn(state);
  assert.equal(state.status, 'gameover');
  assert.equal(state.winnerIndex, 0);
  assert.match(state.victoryReason ?? '', /Príncipe Juan/);
});

test('Maleficent wins at the start of her turn with a Curse on all 4 locations', () => {
  let state = createGame('maleficent', 'prince_john', 'local', 'normal', 200);
  state.players[0].locations.forEach((loc, idx) => {
    loc.curses.push({
      uid: `test_curse_${idx}`,
      defId: 'mal_forest_of_thorns',
      name: 'Bosque de Espinas',
      type: 'curse',
      cost: 2,
      description: 'Maldición de prueba',
      effectKey: 'curse_forest_of_thorns',
    });
  });
  const prog = getObjectiveProgress(state.players[0]);
  assert.equal(prog.current, 4);
  assert.equal(prog.readyToWin, true);

  state = moveVillain(state, 1);
  state = endTurn(state);
  state = { ...state, phase: 'move' };
  state = moveVillain(state, 1);
  state = endTurn(state);
  assert.equal(state.status, 'gameover');
  assert.equal(state.winnerIndex, 0);
});

test('Captain Hook wins immediately upon vanquishing Peter Pan (Strength 8) at the Jolly Roger', () => {
  let state = createGame('captain_hook', 'prince_john', 'ai', 'normal', 300);
  // Unlock Hangman's Tree (loc 3, which has Move a Hero at bottom) and place Peter Pan at Skull Rock (loc 1)
  state.players[0].locations[3].locked = false;
  state.players[0].locations[1].heroes.push({
    uid: 'pan_1',
    defId: 'hk_f_peter',
    name: 'Peter Pan',
    type: 'hero',
    strength: 8,
    description: 'Peter Pan',
    effectKey: 'peter_pan_target',
  });
  state.players[0].locations[0].allies.push(
    {
      uid: 'ally_1',
      defId: 'hk_pirate_brute',
      name: 'Pirata Bruto',
      type: 'ally',
      cost: 3,
      strength: 4,
      description: '',
    },
    {
      uid: 'ally_2',
      defId: 'hk_smee',
      name: 'Smee',
      type: 'ally',
      cost: 2,
      strength: 2, // +2 at Jolly Roger = 4 -> total 8!
      description: '',
      effectKey: 'smee_jolly_roger',
    }
  );

  // Move to Hangman's Tree (loc 3) and Move Peter Pan from Skull Rock (1) -> Jolly Roger (0)
  state = moveVillain(state, 3);
  const moveHeroSlot = state.players[0].locations[3].actions.find((a) => a.type === 'move_hero')!;
  state = triggerActionSlot(state, moveHeroSlot.id);
  state = resolveMoveHero(state, 1, 'pan_1', 0);
  assert.equal(state.players[0].locations[0].heroes.length, 1);

  state = endTurn(state);
  state = moveVillain(state, 1);
  state = endTurn(state);

  // Move to Jolly Roger (loc 0) and Vanquish Peter Pan (Strength 8) with Brute (4) + Smee at Jolly Roger (4)
  state = moveVillain(state, 0);
  const vanqSlot = state.players[0].locations[0].actions.find((a) => a.type === 'vanquish')!;
  state = triggerActionSlot(state, vanqSlot.id);
  state = resolveVanquish(state, 0, 'pan_1', ['ally_1', 'ally_2']);

  assert.equal(state.status, 'gameover');
  assert.equal(state.winnerIndex, 0);
  assert.equal(state.players[0].peterPanDefeatedAtJollyRoger, true);
});

test('Queen of Hearts converts Guards into Wickets (cost 1) and wins with Take the Shot (cost 4, reveals 5 cards)', () => {
  let state = createGame('queen_of_hearts', 'maleficent', 'ai', 'normal', 500);
  [0, 1, 2].forEach((i) => {
    state.players[0].locations[i].allies.push({
      uid: `w_${i}`,
      defId: 'qh_guard_spade',
      name: 'Guardia de Cartas (Picas)',
      type: 'ally',
      cost: 2,
      strength: 2,
      description: '',
      activatable: true,
      activateCost: 1,
      effectKey: 'toggle_wicket',
      isWicket: true,
    });
  });
  state.players[0].locations[3].allies.push({
    uid: 'g_3',
    defId: 'qh_guard_heart',
    name: 'Guardia de Cartas (Corazones)',
    type: 'ally',
    cost: 3,
    strength: 3,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'toggle_wicket',
    isWicket: false,
  });
  state.players[0].power = 6; // 1 for Activate + 4 for Take the Shot
  state.players[0].hand.push({
    uid: 'shot_card',
    defId: 'qh_shot',
    name: '¡Hacer el Tiro!',
    type: 'effect',
    cost: 4,
    description: '',
    effectKey: 'take_the_shot',
  });
  // Top 5 cards total cost = 0 + 1 + 1 + 2 + 2 = 6 < totalWicketStrength (2+2+2+3 = 9)
  state.players[0].villainDeck = [
    { uid: 'c1', defId: 'qh_judgment', name: 'Juicio', type: 'condition', cost: 0, description: '' },
    { uid: 'c2', defId: 'qh_spear', name: 'Lanza', type: 'item', cost: 1, description: '' },
    { uid: 'c3', defId: 'qh_stopwatch', name: 'Cronómetro', type: 'item', cost: 1, description: '' },
    { uid: 'c4', defId: 'qh_guard_club', name: 'Guardia (Tréboles)', type: 'ally', cost: 2, description: '' },
    { uid: 'c5', defId: 'qh_smaller', name: 'Te Hace Más Pequeño', type: 'effect', cost: 2, description: '' },
  ];

  // Move to White Rabbit's House (loc 3: top has Activate + Play Card, bottom has Gain 2 Power + Fate)
  state = moveVillain(state, 3);
  const actSlot = state.players[0].locations[3].actions.find((a) => a.type === 'activate')!;
  state = triggerActionSlot(state, actSlot.id);
  state = resolveActivateCard(state, 3, 'g_3');
  assert.equal(state.players[0].power, 5); // Paid 1 Power to activate Card Guard
  assert.equal(getObjectiveProgress(state.players[0]).readyToWin, true);

  const playSlot = state.players[0].locations[3].actions.find((a) => a.type === 'play_card')!;
  state = triggerActionSlot(state, playSlot.id);
  state = resolvePlayCard(state, 'shot_card', 3);

  assert.equal(state.status, 'gameover');
  assert.equal(state.winnerIndex, 0);
  assert.equal(state.players[0].shotSucceeded, true);
  assert.equal(state.players[0].villainDiscard.length >= 5, true);
});

test('discard refills hand back to 4 at end of turn and AI completes full turns without hanging', () => {
  let state = createGame('prince_john', 'maleficent', 'ai', 'cunning', 999);
  state = moveVillain(state, 3); // La Cárcel has discard
  const discardSlot = state.players[0].locations[3].actions.find((a) => a.type === 'discard')!;
  state = triggerActionSlot(state, discardSlot.id);
  const dropIds = state.players[0].hand.slice(0, 2).map((c) => c.uid);
  state = resolveDiscardCards(state, dropIds);
  assert.equal(state.players[0].hand.length, 2);
  state = endTurn(state);
  assert.equal(state.players[0].hand.length, 4);
  assert.equal(state.activePlayerIndex, 1);

  let steps = 0;
  while (state.status === 'playing' && state.activePlayerIndex === 1 && steps < 25) {
    // Auto-decline any human condition prompts triggered during AI test
    if (state.pending?.type === 'condition_prompt') {
      state = resolveConditionPrompt(state, false);
    } else {
      state = computeNextAiStep(state);
    }
    steps++;
  }
  assert.ok(steps > 1 && steps < 25, `AI should complete turn cleanly in ${steps} steps`);
  assert.equal(state.activePlayerIndex, 0);
  assert.equal(state.players[1].hand.length, 4);
  assert.equal(getLocationActionStates(state.players[0], 0).length, 4);
  // Official Prince John board: The Jail has 3 uncovered bottom actions!
  assert.equal(getLocationActionStates(state.players[0], 3).length, 3);
  assert.equal(
    state.players[0].locations[3].actions.every((a) => a.position === 'bottom'),
    true
  );
});

test('Official Prince John rules: Crown discount, Robin Hood -1 Power, Sir Hiss covered action, Sheriff pre-move', () => {
  let state = createGame('prince_john', 'maleficent', 'local', 'normal', 701);
  // Place King Richard's Crown & Sir Hiss & Sheriff of Nottingham
  state.players[0].locations[1].items.push({
    uid: 'crown_1',
    defId: 'pj_crown',
    name: 'Corona del Rey Ricardo',
    type: 'item',
    cost: 4,
    description: '',
    effectKey: 'crown_discount',
  });
  state.players[0].locations[1].allies.push({
    uid: 'hiss_1',
    defId: 'pj_hiss',
    name: 'Sir Hiss',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
    effectKey: 'sir_hiss_uncover',
  });
  state.players[0].locations[0].allies.push({
    uid: 'sheriff_1',
    defId: 'pj_sheriff',
    name: 'Sheriff de Nottingham',
    type: 'ally',
    cost: 3,
    strength: 3,
    description: '',
    effectKey: 'sheriff_premove',
  });
  // Place Robin Hood at location 1 (covers top actions & reduces Power gained by 1)
  state.players[0].locations[1].heroes.push({
    uid: 'robin_1',
    defId: 'pj_f_robin',
    name: 'Robin Hood',
    type: 'hero',
    strength: 5,
    description: '',
    effectKey: 'robin_tax_drain',
  });

  // 1. Sheriff pre-move to loc 1 (with Robin Hood): normally +1 Power, Robin Hood reduces it to 0!
  assert.equal(canUseSheriffPreMove(state), true);
  const powerBefore = state.players[0].power;
  state = resolveSheriffPreMove(state, 1);
  assert.equal(state.players[0].power, powerBefore); // 1 - 1 = 0 because Robin Hood is in Realm
  assert.equal(state.players[0].locations[1].allies.some((a) => a.uid === 'sheriff_1'), true);

  // 2. Move PJ to loc 1 (where Crown + Sir Hiss + Robin Hood are)
  state = moveVillain(state, 1);
  const sampleCard = {
    uid: 'test_c',
    defId: 'pj_rhino',
    name: 'Guardias Rinoceronte',
    type: 'ally' as const,
    cost: 3,
    strength: 4,
    description: '',
  };
  // King Richard's Crown reduces cost by 1 when PJ is at its location
  assert.equal(getEffectiveCardCost(state.players[0], sampleCard), 2);

  // 3. Sir Hiss allows performing ONE covered top action (+2 Power at Friar Tuck's Church -> +1 due to Robin Hood)
  const statesBefore = getLocationActionStates(state.players[0], 1);
  const topGain = statesBefore.find((s) => s.slot.type === 'gain_power')!;
  assert.equal(topGain.blocked, true);
  assert.equal(topGain.viaSirHiss, true);
  assert.equal(topGain.available, true);

  state = triggerActionSlot(state, topGain.slot.id);
  assert.equal(state.players[0].power, powerBefore + 1); // +2 reduced by Robin Hood to +1
  assert.equal(state.players[0].usedSirHissCoveredActionThisTurn, true);

  // Second covered top action at same location is no longer available via Sir Hiss
  const statesAfter = getLocationActionStates(state.players[0], 1);
  const topPlay = statesAfter.find(
    (s) => s.slot.position === 'top' && s.slot.type === 'play_card'
  )!;
  assert.equal(topPlay.available, false);
});

test('Official Prince John Fate & Combat rules: Little John, Friar Tuck, Lady Kluck, Skippy, Clever Disguise, Bow & Arrows, Golden Arrow, King Richard, Greed', () => {
  let state = createGame('maleficent', 'prince_john', 'local', 'normal', 808);
  const pj = state.players[1];
  pj.power = 6;

  // Put a Warrant at PJ's loc 0 (Sherwood Forest)
  pj.locations[0].items.push({
    uid: 'warrant_1',
    defId: 'pj_warrant',
    name: 'Orden de Arresto',
    type: 'item',
    cost: 1,
    description: '',
    effectKey: 'warrant_tax',
  });

  // Test Friar Tuck discards Warrants BEFORE granting Power!
  state = moveVillain(state, 1);
  state.pending = {
    type: 'fate_choose',
    slotId: 'test_fate',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'friar_1',
        defId: 'pj_f_friar',
        name: 'Fray Tuck',
        type: 'hero',
        strength: 3,
        description: '',
        effectKey: 'friar_discard_warrants',
      },
      {
        uid: 'kluck_1',
        defId: 'pj_f_kluck',
        name: 'Lady Kluck',
        type: 'hero',
        strength: 5,
        description: '',
        effectKey: 'no_jail',
      },
    ],
  };

  // Lady Kluck CANNOT be played to The Jail (loc 3)
  const blockedKluck = resolveFateChoice(state, 'kluck_1', 3);
  assert.equal(blockedKluck, state);

  // Friar Tuck discards Warrant at loc 0 with 0 Power gained
  state = resolveFateChoice(state, 'friar_1', 0);
  assert.equal(state.players[1].locations[0].items.length, 0);
  assert.equal(state.players[1].power, 6); // Did NOT gain +2 from Warrant!

  // Test Little John steals up to 4 Power onto himself, and returns all 4 on defeat even if Robin Hood is present
  state.pending = {
    type: 'fate_choose',
    slotId: 'test_fate_2',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'lj_1',
        defId: 'pj_f_littlejohn',
        name: 'Pequeño Juan',
        type: 'hero',
        strength: 5,
        description: '',
        effectKey: 'little_john_steal',
      },
    ],
  };
  state = resolveFateChoice(state, 'lj_1', 2);
  assert.equal(state.players[1].power, 2); // 6 - 4 stolen
  assert.equal(state.players[1].locations[2].heroes[0].storedPower, 4);

  // Test Alan-a-Dale (+1 to all other Heroes), Skippy (immune to Wolf Archers), Clever Disguise (+2 Power removal)
  const pjAfter = state.players[1];
  pjAfter.locations[1].heroes.push(
    {
      uid: 'alan_1',
      defId: 'pj_f_alan',
      name: 'Alan-a-Dale',
      type: 'hero',
      strength: 2,
      description: '',
      effectKey: 'realm_heroes_plus_one',
    },
    {
      uid: 'skippy_1',
      defId: 'pj_f_skippy',
      name: 'Skippy',
      type: 'hero',
      strength: 2,
      description: '',
      effectKey: 'immune_wolf_archers',
      attachedItems: [
        {
          uid: 'disguise_1',
          defId: 'pj_f_disguise',
          name: 'Disfraz Astuto',
          type: 'item',
          description: '',
          effectKey: 'clever_disguise',
        },
      ],
    }
  );
  // Skippy gets +1 from Alan-a-Dale (2 + 1 = 3)
  assert.equal(
    getHeroEffectiveStrength(pjAfter.locations[1], pjAfter.locations[1].heroes[1], pjAfter),
    3
  );
  // Disguised Skippy cannot be defeated until 2 Power is paid
  assert.equal(isHeroProtectedByDisguise(pjAfter.locations[1].heroes[1]), true);
  state = payToRemoveCleverDisguise(state, 1, 1, 'skippy_1');
  assert.equal(state.players[1].power, 0);
  assert.equal(isHeroProtectedByDisguise(state.players[1].locations[1].heroes[1]), false);

  // Skippy is immune to Wolf Archers
  state.players[1].locations[1].allies.push({
    uid: 'wolf_1',
    defId: 'pj_wolf',
    name: 'Lobos Arqueros',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
    effectKey: 'adjacent_support',
  });
  const eligibleForSkippy = getEligibleAlliesForHero(
    state.players[1],
    1,
    state.players[1].locations[1].heroes[1]
  );
  assert.equal(eligibleForSkippy.length, 0);

  // Nutsy (+1 other Allies), Trigger (-1 other Allies), Bow and Arrows (+1 & sacrifices itself instead of Ally), Golden Arrow (+2 Power on defeat)
  state.players[1].locations[2].allies.push(
    {
      uid: 'rhino_1',
      defId: 'pj_rhino',
      name: 'Guardias Rinoceronte',
      type: 'ally',
      cost: 3,
      strength: 4,
      description: '',
      attachedItems: [
        {
          uid: 'bow_1',
          defId: 'pj_bow',
          name: 'Arco y Flechas',
          type: 'item',
          cost: 1,
          description: '',
          effectKey: 'bow_and_arrows',
        },
        {
          uid: 'garrow_1',
          defId: 'pj_golden_arrow',
          name: 'Flecha de Oro',
          type: 'item',
          cost: 0,
          description: '',
          effectKey: 'golden_arrow',
        },
      ],
    },
    {
      uid: 'nutsy_1',
      defId: 'pj_nutsy',
      name: 'Nutsy',
      type: 'ally',
      cost: 2,
      strength: 2,
      description: '',
      effectKey: 'nutsy_buff',
    }
  );
  // Rhino (4) + Bow (+1) + Nutsy (+1) = 6 >= Little John (5 + 1 from Alan = 6)!
  const rhinoEff = getAllyEffectiveStrength(
    state.players[1].locations[2],
    state.players[1].locations[2].allies[0]
  );
  assert.equal(rhinoEff, 6);

  // Switch active player to PJ and vanquish Little John with Rhino (holding Bow + Golden Arrow)
  state.activePlayerIndex = 1;
  state.phase = 'actions';
  state.pending = { type: 'vanquish_select', slotId: 'test_v', selectedAllyUids: [] };
  state = resolveVanquish(state, 2, 'lj_1', ['rhino_1']);
  // Rhino SURVIVES because Bow and Arrows sacrificed itself instead!
  assert.equal(
    state.players[1].locations[2].allies.some((a) => a.uid === 'rhino_1'),
    true
  );
  // PJ receives 4 stored Power back from Little John + 2 Power from Golden Arrow = 6 Power!
  assert.equal(state.players[1].power, 6);

  // King Richard blocks Effect cards
  state.players[1].locations[0].heroes.push({
    uid: 'kr_1',
    defId: 'pj_f_king_richard',
    name: 'Rey Ricardo',
    type: 'hero',
    strength: 5,
    description: '',
    effectKey: 'block_effects',
  });
  const effectCheck = canPlayCard(state.players[1], {
    uid: 'tax_1',
    defId: 'pj_taxes',
    name: 'Hermosos y Adorables Impuestos',
    type: 'effect',
    cost: 0,
    description: '',
    effectKey: 'beautiful_lovely_taxes',
  });
  assert.equal(effectCheck.ok, false);

  // Attach item test helper coverage
  state.players[1].hand.push({
    uid: 'bow_hand',
    defId: 'pj_bow',
    name: 'Arco y Flechas',
    type: 'item',
    cost: 1,
    description: '',
    attachToAlly: true,
    effectKey: 'bow_and_arrows',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_attach' };
  state = selectCardToPlay(state, 'bow_hand');
  assert.equal(state.pending?.type, 'play_card_attach_ally');
  state = resolveAttachItemToAlly(state, 'bow_hand', 2, 'nutsy_1');
  assert.equal(
    state.players[1].locations[2].allies
      .find((a) => a.uid === 'nutsy_1')
      ?.attachedItems?.some((i) => i.uid === 'bow_hand'),
    true
  );
});

test('Official Queen of Hearts Villain rules: The King discount, Spear persists on Wicket, Stopwatch, Tweedles persist, Very Merry Unbirthday, By Order, Makes You Smaller, Off With Your Head!, Judgment & Fury', () => {
  let state = createGame('queen_of_hearts', 'prince_john', 'local', 'normal', 901);
  const qh = state.players[0];

  // Verify official 4 locations match board
  assert.equal(qh.locations.map((l) => l.id).join(','), 'qh_courtyard,qh_maze,qh_tulgey,qh_rabbit_house');
  assert.equal(qh.villainDeck.length + qh.hand.length, 30);
  assert.equal(qh.fateDeck.length, 15);

  // Place The King + 2 Card Guards + Stopwatch
  qh.locations[0].allies.push(
    {
      uid: 'king_1',
      defId: 'qh_king',
      name: 'El Rey',
      type: 'ally',
      cost: 3,
      strength: 2,
      description: '',
      effectKey: 'king_guard_discount',
    },
    {
      uid: 'guard_1',
      defId: 'qh_guard_heart',
      name: 'Guardia de Cartas (Corazones)',
      type: 'ally',
      cost: 3,
      strength: 3,
      description: '',
      activatable: true,
      activateCost: 1,
      effectKey: 'toggle_wicket',
      attachedItems: [
        {
          uid: 'spear_1',
          defId: 'qh_spear',
          name: 'Lanza',
          type: 'item',
          cost: 1,
          description: '',
          attachToAlly: true,
          effectKey: 'spear_attach',
        },
      ],
    },
    {
      uid: 'tweedles_1',
      defId: 'qh_tweedles',
      name: 'Tweedle Dee y Tweedle Dum',
      type: 'ally',
      cost: 4,
      strength: 3,
      description: '',
      effectKey: 'tweedles_persist',
    }
  );
  qh.locations[1].allies.push({
    uid: 'guard_2',
    defId: 'qh_guard_diamond',
    name: 'Guardia de Cartas (Diamantes)',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'toggle_wicket',
  });
  qh.locations[0].items.push({
    uid: 'sw_1',
    defId: 'qh_stopwatch',
    name: 'Cronómetro',
    type: 'item',
    cost: 1,
    description: '',
    activatable: true,
    activateCost: 0,
    effectKey: 'stopwatch_power',
  });

  // 1. The King reduces Card Guard cost by 1 (3 -> 2), does NOT reduce non-Card Guard
  const guardCard = {
    uid: 'g_h',
    defId: 'qh_guard_heart',
    name: 'Guardia (Corazones)',
    type: 'ally' as const,
    cost: 3,
    strength: 3,
    description: '',
    effectKey: 'toggle_wicket',
  };
  const nonGuard = {
    uid: 'ng',
    defId: 'qh_tweedles',
    name: 'Tweedles',
    type: 'ally' as const,
    cost: 4,
    strength: 3,
    description: '',
    effectKey: 'tweedles_persist',
  };
  assert.equal(getEffectiveCardCost(qh, guardCard), 2);
  assert.equal(getEffectiveCardCost(qh, nonGuard), 4);

  // 2. By Order of the Queen converts up to 2 Card Guards into Wickets for 1 Power; Spear +1 persists on Wicket!
  qh.power = 5;
  qh.hand.push(
    {
      uid: 'order_1',
      defId: 'qh_order',
      name: 'Por Orden de la Reina',
      type: 'effect',
      cost: 1,
      description: '',
      effectKey: 'by_order_of_queen',
    },
    {
      uid: 'unb_1',
      defId: 'qh_unbirthday',
      name: 'Feliz No Cumpleaños',
      type: 'effect',
      cost: 0,
      description: '',
      effectKey: 'very_merry_unbirthday',
    }
  );
  state = moveVillain(state, 1);
  state.pending = { type: 'play_card_select', slotId: 'test_order' };
  state = selectCardToPlay(state, 'order_1');
  assert.equal(state.pending?.type, 'convert_guards_select');
  state = resolveConvertGuards(state, ['guard_1', 'guard_2']);
  assert.equal(state.players[0].power, 4);
  const w1 = state.players[0].locations[0].allies.find((a) => a.uid === 'guard_1')!;
  assert.equal(w1.isWicket, true);
  // Spear (+1) persists after conversion: 3 + 1 = 4!
  assert.equal(getAllyEffectiveStrength(state.players[0].locations[0], w1), 4);

  // 3. Stopwatch grants +1 Power for each Wicket (2 Wickets -> +2 Power) at 0 activate cost
  state.pending = { type: 'activate_select', slotId: 'test_sw' };
  state = resolveActivateCard(state, 0, 'sw_1');
  assert.equal(state.players[0].power, 6); // 4 + 2

  // 4. Very Merry Unbirthday grants +1 Power per NON-WICKET Ally (The King + Tweedles = 2, NOT the 2 Wickets!)
  state.pending = { type: 'play_card_select', slotId: 'test_unb' };
  state = selectCardToPlay(state, 'unb_1');
  assert.equal(state.players[0].power, 8); // 6 + 2

  // 5. Tweedle Dee & Tweedle Dum survive Vanquish!
  state.players[0].locations[0].heroes.push({
    uid: 'h_cat',
    defId: 'qh_f_caterpillar',
    name: 'Oruga',
    type: 'hero',
    strength: 2,
    description: '',
    effectKey: 'caterpillar_ally_debuff',
  });
  // Caterpillar gives -1 Strength to Allies at his location (Tweedles 3 - 1 = 2), NOT to Wickets (w1 stays 4)!
  const tweedles = state.players[0].locations[0].allies.find((a) => a.uid === 'tweedles_1')!;
  assert.equal(getAllyEffectiveStrength(state.players[0].locations[0], tweedles), 2);
  assert.equal(getAllyEffectiveStrength(state.players[0].locations[0], w1), 4);

  state.pending = { type: 'vanquish_select', slotId: 'test_v_tw', selectedAllyUids: [] };
  state = resolveVanquish(state, 0, 'h_cat', ['tweedles_1']);
  assert.equal(state.players[0].locations[0].heroes.length, 0);
  // Tweedles are STILL at location 0!
  assert.equal(
    state.players[0].locations[0].allies.some((a) => a.uid === 'tweedles_1'),
    true
  );

  // 6. Makes You Smaller + Off With Your Head! + Dormouse shrink immunity
  state.players[0].locations[2].heroes.push(
    {
      uid: 'h_alice',
      defId: 'qh_f_alice',
      name: 'Alicia',
      type: 'hero',
      strength: 5,
      description: '',
      effectKey: 'block_move_ally_item',
    },
    {
      uid: 'h_dormouse',
      defId: 'qh_f_dormouse',
      name: 'El Lirón',
      type: 'hero',
      strength: 2,
      description: '',
      effectKey: 'immune_shrink',
    }
  );
  // Alice blocks moving Allies/Items!
  assert.equal(hasAliceBlockingMove(state.players[0]), true);
  // Dormouse cannot be shrunk while normal, Alice can
  assert.equal(canShrinkOrNormalizeHero(state.players[0].locations[2].heroes[1]), false);
  assert.equal(canShrinkOrNormalizeHero(state.players[0].locations[2].heroes[0]), true);

  state.players[0].hand.push(
    {
      uid: 'smaller_1',
      defId: 'qh_smaller',
      name: 'Te Hace Más Pequeño',
      type: 'effect',
      cost: 2,
      description: '',
      effectKey: 'makes_you_smaller',
    },
    {
      uid: 'off_1',
      defId: 'qh_off_head',
      name: '¡Que le Corten la Cabeza!',
      type: 'effect',
      cost: 2,
      description: '',
      effectKey: 'off_with_heads',
    }
  );
  state.pending = { type: 'play_card_select', slotId: 'test_sm' };
  state = selectCardToPlay(state, 'smaller_1');
  assert.equal(state.pending?.type, 'shrink_select_heroes');
  state = resolveShrinkHeroes(state, ['h_alice']);
  // Alice strength drops from 5 -> 3, now eligible for Off With Your Head! (<= 4)
  assert.equal(
    getHeroEffectiveStrength(
      state.players[0].locations[2],
      state.players[0].locations[2].heroes[0],
      state.players[0]
    ),
    3
  );
  state.pending = { type: 'play_card_select', slotId: 'test_off' };
  state = selectCardToPlay(state, 'off_1');
  assert.equal(state.pending?.type, 'off_with_head_select_hero');
  state = resolveOffWithHead(state, 2, 'h_alice');
  assert.equal(
    state.players[0].locations[2].heroes.some((h) => h.uid === 'h_alice'),
    false
  );
});

test('Official Queen of Hearts Fate rules: White Rabbit tax, Dodo blocks Wicket conversion, Mad Hatter + March Hare synergy, Cheshire Cat, Makes You Larger, Mome Raths, Down the Rabbit Hole, I\'m Late!, and AI full turn', () => {
  let state = createGame('prince_john', 'queen_of_hearts', 'ai', 'cunning', 955);
  const qh = state.players[1];
  qh.power = 4;

  // Put Dodo + Card Guard at loc 0, White Rabbit at loc 1, Mad Hatter + March Hare at loc 2, Wicket at loc 3
  qh.locations[0].heroes.push({
    uid: 'f_dodo',
    defId: 'qh_f_dodo',
    name: 'Dodo',
    type: 'hero',
    strength: 3,
    description: '',
    effectKey: 'dodo_block_wicket',
  });
  qh.locations[0].allies.push({
    uid: 'g_dodo',
    defId: 'qh_guard_club',
    name: 'Guardia (Tréboles)',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'toggle_wicket',
    isWicket: false,
  });
  qh.locations[1].heroes.push({
    uid: 'f_rabbit',
    defId: 'qh_f_white_rabbit',
    name: 'Conejo Blanco',
    type: 'hero',
    strength: 3,
    description: '',
    effectKey: 'rabbit_activate_tax',
  });
  qh.locations[1].allies.push({
    uid: 'g_free',
    defId: 'qh_guard_spade',
    name: 'Guardia (Picas)',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'toggle_wicket',
    isWicket: false,
  });
  qh.locations[1].items.push({
    uid: 'sw_2',
    defId: 'qh_stopwatch',
    name: 'Cronómetro',
    type: 'item',
    cost: 1,
    description: '',
    activatable: true,
    activateCost: 0,
    effectKey: 'stopwatch_power',
  });
  qh.locations[2].heroes.push(
    {
      uid: 'f_hatter',
      defId: 'qh_f_mad_hatter',
      name: 'Sombrerero Loco',
      type: 'hero',
      strength: 3,
      description: '',
      effectKey: 'hatter_hare_synergy',
    },
    {
      uid: 'f_hare',
      defId: 'qh_f_march_hare',
      name: 'Liebre de Marzo',
      type: 'hero',
      strength: 3,
      description: '',
      effectKey: 'hare_hatter_synergy',
    }
  );
  qh.locations[3].allies.push({
    uid: 'w_3',
    defId: 'qh_guard_heart',
    name: 'Guardia (Corazones)',
    type: 'ally',
    cost: 3,
    strength: 3,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'toggle_wicket',
    isWicket: true,
  });

  // 1. White Rabbit adds +1 activate cost to Card Guards/Wickets (1 -> 2), NOT to Stopwatch (remains 0)
  assert.equal(getEffectiveActivateCost(qh, qh.locations[1].allies[0]), 2);
  assert.equal(getEffectiveActivateCost(qh, qh.locations[1].items[0]), 0);

  // 2. Dodo blocks g_dodo from appearing in getActivatableCards (Guard -> Wicket blocked at Dodo's location!)
  const acts = getActivatableCards(qh);
  assert.equal(acts.some((a) => a.card.uid === 'g_dodo'), false);
  assert.equal(acts.some((a) => a.card.uid === 'g_free'), true);

  // 3. Mad Hatter & March Hare mutually boost each other by +2 Strength (3 -> 5 each!)
  assert.equal(getHeroEffectiveStrength(qh.locations[2], qh.locations[2].heroes[0], qh), 5);
  assert.equal(getHeroEffectiveStrength(qh.locations[2], qh.locations[2].heroes[1], qh), 5);

  // 4. Cheshire Cat reverts Wicket w_3 back into a Card Guard upon entering!
  state = moveVillain(state, 2);
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_cheshire',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'cheshire_1',
        defId: 'qh_f_cheshire_cat',
        name: 'Gato de Cheshire',
        type: 'hero',
        strength: 5,
        description: '',
        effectKey: 'cheshire_cat_wickets',
      },
    ],
  };
  state = resolveFateChoice(state, 'cheshire_1', 3, { targetWicketUids: ['w_3'] });
  assert.equal(
    state.players[1].locations[3].allies.find((a) => a.uid === 'w_3')?.isWicket,
    false
  );

  // 5. Makes You Larger enlarges Dodo (+2 Strength: 3 -> 5) and cannot enlarge twice
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_larger',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'larger_1',
        defId: 'qh_f_makes_you_larger',
        name: 'Te Hace Más Grande',
        type: 'effect',
        description: '',
        effectKey: 'makes_you_larger',
      },
    ],
  };
  state = resolveFateChoice(state, 'larger_1', 0, { targetHeroUid: 'f_dodo' });
  const enlargedDodo = state.players[1].locations[0].heroes.find((h) => h.uid === 'f_dodo')!;
  assert.equal(enlargedDodo.sizeState, 'enlarged');
  assert.equal(getHeroEffectiveStrength(state.players[1].locations[0], enlargedDodo, state.players[1]), 5);
  assert.equal(canEnlargeOrNormalizeHero(enlargedDodo), false);

  // 6. Mome Raths moves non-Wicket Ally g_free from loc 1 -> loc 2
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_mome',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'mome_1',
        defId: 'qh_f_mome_raths',
        name: 'Mome Raths',
        type: 'effect',
        description: '',
        effectKey: 'mome_raths_move_ally',
      },
    ],
  };
  state = resolveFateChoice(state, 'mome_1', 2, { targetAllyUid: 'g_free' });
  assert.equal(
    state.players[1].locations[2].allies.some((a) => a.uid === 'g_free'),
    true
  );

  // 7. Down the Rabbit Hole summons Alice when not in Realm, then discards an Ally at Alice's location on second play!
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_rh_1',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'rh_1',
        defId: 'qh_f_rabbit_hole',
        name: 'Por la Madriguera del Conejo',
        type: 'effect',
        description: '',
        effectKey: 'down_the_rabbit_hole',
      },
    ],
  };
  state = resolveFateChoice(state, 'rh_1', 2);
  assert.equal(
    state.players[1].locations[2].heroes.some((h) => h.defId === 'qh_f_alice'),
    true
  );

  state.pending = {
    type: 'fate_choose',
    slotId: 'f_rh_2',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'rh_2',
        defId: 'qh_f_rabbit_hole',
        name: 'Por la Madriguera del Conejo',
        type: 'effect',
        description: '',
        effectKey: 'down_the_rabbit_hole',
      },
    ],
  };
  state = resolveFateChoice(state, 'rh_2', 2, { targetAllyUid: 'g_free' });
  assert.equal(
    state.players[1].locations[2].allies.some((a) => a.uid === 'g_free'),
    false
  );

  // 8. I'm Late! I'm Late! revives Hero with Strength <= 3 from Fate discard
  state.players[1].fateDiscard.push({
    uid: 'rev_dormouse',
    defId: 'qh_f_dormouse',
    name: 'El Lirón',
    type: 'hero',
    strength: 2,
    description: '',
    effectKey: 'immune_shrink',
  });
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_late',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'late_1',
        defId: 'qh_f_im_late',
        name: '¡Llego Tarde! ¡Llego Tarde!',
        type: 'effect',
        description: '',
        effectKey: 'im_late_revive_hero',
      },
    ],
  };
  state = resolveFateChoice(state, 'late_1', 0, { reviveHeroUid: 'rev_dormouse' });
  assert.equal(
    state.players[1].locations[0].heroes.some((h) => h.uid === 'rev_dormouse'),
    true
  );

  // 9. Alice prevents Queen of Hearts from moving Allies/Items; AI Queen of Hearts completes a full turn cleanly
  const moveBlocked = resolveMoveAllyOrItem(
    {
      ...state,
      activePlayerIndex: 1,
      phase: 'actions',
      pending: { type: 'move_ally_item', slotId: 'test_mv' },
    },
    0,
    'g_dodo',
    1
  );
  assert.equal(moveBlocked.players[1].locations[0].allies.some((a) => a.uid === 'g_dodo'), true);

  state = endTurn(state);
  assert.equal(state.activePlayerIndex, 1);
  let aiSteps = 0;
  while (state.status === 'playing' && state.activePlayerIndex === 1 && aiSteps < 25) {
    if (state.pending?.type === 'condition_prompt') {
      state = resolveConditionPrompt(state, false);
    } else {
      state = computeNextAiStep(state);
    }
    aiSteps++;
  }
  assert.ok(aiSteps > 1 && aiSteps < 25, `AI Queen of Hearts finished turn cleanly in ${aiSteps} steps`);
  assert.equal(state.activePlayerIndex, 0);
});

test('Official Captain Hook Villain rules: 30/15 decks, Never Land Map unlock & free Item payment, Smee, Mr. Starkey, Boarding Party, Cutlass, item-granted actions, Aye Aye Sir!, Give Them a Scare, Worthy Opponent, Cunning & Obsession', () => {
  let state = createGame('captain_hook', 'prince_john', 'local', 'normal', 1101);
  const hook = state.players[0];

  // Verify official 4 locations, deck counts, and locked Hangman's Tree
  assert.equal(
    hook.locations.map((l) => l.id).join(','),
    'hk_jolly_roger,hk_skull_rock,hk_mermaid_lagoon,hk_hangmans_tree'
  );
  assert.equal(hook.villainDeck.length + hook.hand.length, 30);
  assert.equal(hook.fateDeck.length, 15);
  assert.equal(hook.locations[3].locked, true);

  // 1. Never Land Map (cost 4) permanently unlocks Hangman's Tree & pays 0 Power for Cannon by discarding itself
  hook.power = 4;
  hook.hand.push(
    {
      uid: 'map_1',
      defId: 'hk_never_land_map',
      name: 'Mapa de Nunca Jamás',
      type: 'item',
      cost: 4,
      description: '',
      requiresLocation: true,
      effectKey: 'never_land_map',
    },
    {
      uid: 'cannon_1',
      defId: 'hk_cannon',
      name: 'Cañón',
      type: 'item',
      cost: 2,
      description: '',
      requiresLocation: true,
      effectKey: 'grant_action_vanquish',
    }
  );
  state = moveVillain(state, 2); // Mermaid Lagoon has 2 Play Card actions
  state.pending = { type: 'play_card_select', slotId: 'hk_l_1' };
  state = resolvePlayCard(state, 'map_1', 2);
  assert.equal(state.players[0].power, 0);
  assert.equal(state.players[0].locations[3].locked, false);
  assert.equal(hasNeverLandMap(state.players[0]), true);

  // Even with 0 Power, Captain Hook can play Cannon (cost 2) by discarding Never Land Map!
  assert.equal(
    canPlayCard(
      state.players[0],
      state.players[0].hand.find((c) => c.uid === 'cannon_1')!
    ).ok,
    true
  );
  state.pending = { type: 'play_card_select', slotId: 'hk_l_4' };
  state = resolvePlayCard(state, 'cannon_1', 2, true);
  assert.equal(state.players[0].power, 0);
  assert.equal(hasNeverLandMap(state.players[0]), false);
  // Hangman's Tree stays permanently unlocked!
  assert.equal(state.players[0].locations[3].locked, false);
  assert.equal(
    state.players[0].locations[2].items.some((i) => i.uid === 'cannon_1'),
    true
  );

  // 2. Item-granted actions: Cannon (Vanquish), Hook's Case (+1 Power), Ingenious Device (Move Hero)
  state.players[0].locations[2].items.push(
    {
      uid: 'case_1',
      defId: 'hk_hooks_case',
      name: 'Estuche de Garfio',
      type: 'item',
      cost: 2,
      description: '',
      effectKey: 'grant_action_gain_power_1',
    },
    {
      uid: 'device_1',
      defId: 'hk_ingenious_device',
      name: 'Dispositivo Ingenioso',
      type: 'item',
      cost: 2,
      description: '',
      effectKey: 'grant_action_move_hero',
    }
  );
  const loc2Actions = getLocationActionStates(state.players[0], 2);
  assert.equal(loc2Actions.some((a) => a.slot.id === 'item_action_cannon_1' && a.slot.type === 'vanquish'), true);
  assert.equal(loc2Actions.some((a) => a.slot.id === 'item_action_case_1' && a.slot.type === 'gain_power'), true);
  assert.equal(loc2Actions.some((a) => a.slot.id === 'item_action_device_1' && a.slot.type === 'move_hero'), true);

  // Trigger Hook's Case (+1 Power)
  const powerBeforeCase = state.players[0].power;
  state = triggerActionSlot(state, 'item_action_case_1');
  assert.equal(state.players[0].power, powerBeforeCase + 1);

  // 3. Smee (+2 at Jolly Roger only), Cutlass (+2 attached), Boarding Party (adjacent unlocked Vanquish)
  state.players[0].locations[0].allies.push({
    uid: 'smee_j',
    defId: 'hk_smee',
    name: 'Smee',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
    effectKey: 'smee_jolly_roger',
  });
  state.players[0].locations[1].allies.push({
    uid: 'bp_1',
    defId: 'hk_boarding_party',
    name: 'Partida de Abordaje',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
    effectKey: 'boarding_party_adjacent',
    attachedItems: [
      {
        uid: 'cut_1',
        defId: 'hk_cutlass',
        name: 'Alfanje',
        type: 'item',
        cost: 1,
        description: '',
        attachToAlly: true,
        effectKey: 'cutlass_attach',
      },
    ],
  });
  assert.equal(
    getAllyEffectiveStrength(state.players[0].locations[0], state.players[0].locations[0].allies[0]),
    4 // Smee 2 + 2 at Jolly Roger
  );
  assert.equal(
    getAllyEffectiveStrength(state.players[0].locations[1], state.players[0].locations[1].allies[0]),
    4 // Boarding Party 2 + Cutlass 2
  );

  // Place a Hero at loc 2; Boarding Party at loc 1 is eligible for Vanquish at adjacent unlocked loc 2!
  state.players[0].locations[2].heroes.push({
    uid: 'h_test',
    defId: 'hk_f_wendy',
    name: 'Wendy',
    type: 'hero',
    strength: 3,
    description: '',
    effectKey: 'realm_heroes_plus_one',
  });
  const eligibleAtLoc2 = getEligibleAlliesForHero(
    state.players[0],
    2,
    state.players[0].locations[2].heroes[0]
  );
  assert.equal(eligibleAtLoc2.some((e) => e.ally.uid === 'bp_1' && e.locIdx === 1), true);

  // 4. Mr. Starkey triggers optional Hero move when played to a location with a Hero
  state.players[0].power = 10;
  state.players[0].hand.push({
    uid: 'starkey_1',
    defId: 'hk_mr_starkey',
    name: 'Sr. Starkey',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
    requiresLocation: true,
    effectKey: 'mr_starkey_move_hero',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_starkey' };
  state = resolvePlayCard(state, 'starkey_1', 2);
  assert.equal(state.pending?.type, 'mr_starkey_move_hero');
  state = resolveMrStarkeyMoveHero(state, 'h_test', 1);
  assert.equal(state.players[0].locations[1].heroes.some((h) => h.uid === 'h_test'), true);

  // 5. Aye, Aye, Sir! moves Ally to adjacent unlocked location & adds +2 tempStrengthMod cleared on endTurn
  state.players[0].hand.push({
    uid: 'aye_1',
    defId: 'hk_aye_aye_sir',
    name: '¡A la Orden, Señor!',
    type: 'effect',
    cost: 1,
    description: '',
    effectKey: 'aye_aye_sir',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_aye' };
  state = selectCardToPlay(state, 'aye_1');
  assert.equal(state.pending?.type, 'aye_aye_sir_select');
  state = resolveAyeAyeSir(state, 0, 'smee_j', 1);
  const movedSmee = state.players[0].locations[1].allies.find((a) => a.uid === 'smee_j')!;
  assert.equal(movedSmee.tempStrengthMod, 2);
  // At loc 1 (not Jolly Roger), Smee is base 2 + temp 2 = 4
  assert.equal(getAllyEffectiveStrength(state.players[0].locations[1], movedSmee), 4);

  // 6. Give Them a Scare ("Look at" top 2 Fate cards) does NOT trigger Peter Pan!
  const peterCard = {
    uid: 'pp_peek',
    defId: 'hk_f_peter',
    name: 'Peter Pan',
    type: 'hero' as const,
    strength: 8,
    description: '',
    effectKey: 'peter_pan_target',
  };
  const pixieCard = {
    uid: 'px_peek',
    defId: 'hk_f_pixie_dust',
    name: 'Polvo de Hadas',
    type: 'item' as const,
    description: '',
    effectKey: 'pixie_dust_attach',
  };
  state.players[0].fateDeck = [peterCard, pixieCard, ...state.players[0].fateDeck];
  state.players[0].hand.push({
    uid: 'scare_1',
    defId: 'hk_give_them_a_scare',
    name: 'Darles un Susto',
    type: 'effect',
    cost: 1,
    description: '',
    effectKey: 'give_them_a_scare',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_scare' };
  state = selectCardToPlay(state, 'scare_1');
  assert.equal(state.pending?.type, 'give_them_a_scare_resolve');
  // Peter Pan was NOT auto-placed on Hangman's Tree!
  assert.equal(state.players[0].locations[3].heroes.length, 0);
  // Return in reversed order (pixie on top, peter second)
  state = resolveGiveThemAScare(state, 'return_order', ['px_peek', 'pp_peek']);
  assert.equal(state.players[0].fateDeck[0].uid, 'px_peek');
  assert.equal(state.players[0].fateDeck[1].uid, 'pp_peek');

  // 7. Worthy Opponent gains +2 Power, reveals until Hero -> reveals pixie (discard) then Peter Pan -> auto-places Peter Pan at LOCKED Hangman's Tree!
  state.players[0].locations[3].locked = true;
  state.players[0].hand.push({
    uid: 'wo_1',
    defId: 'hk_worthy_opponent',
    name: 'Oponente Digno',
    type: 'effect',
    cost: 0,
    description: '',
    effectKey: 'worthy_opponent',
  });
  const powerBeforeWO = state.players[0].power;
  state.pending = { type: 'play_card_select', slotId: 'test_wo' };
  state = selectCardToPlay(state, 'wo_1');
  assert.equal(state.players[0].power, powerBeforeWO + 2);
  assert.equal(state.pending, null);
  assert.equal(state.players[0].locations[3].heroes.some((h) => h.uid === 'pp_peek'), true);
  assert.equal(state.players[0].fateDiscard.some((c) => c.uid === 'px_peek'), true);

  // 8. End turn clears Smee's +2 tempStrengthMod back to 0 (base 2 at loc 1)
  state = endTurn(state);
  const smeeAfterTurn = state.players[0].locations[1].allies.find((a) => a.uid === 'smee_j')!;
  assert.equal(smeeAfterTurn.tempStrengthMod, 0);
  assert.equal(getAllyEffectiveStrength(state.players[0].locations[1], smeeAfterTurn), 2);

  // 9. Conditions: Cunning (triggers when PJ plays Strength >= 4 Ally) & Obsession (triggers when PJ defeats Strength >= 4 Hero)
  state.players[0].hand = [
    {
      uid: 'cun_1',
      defId: 'hk_cunning',
      name: 'Astucia',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_cunning',
    },
    {
      uid: 'obs_1',
      defId: 'hk_obsession',
      name: 'Obsesión',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_obsession',
    },
    {
      uid: 'swash_free',
      defId: 'hk_swashbuckler',
      name: 'Espadachín',
      type: 'ally',
      cost: 1,
      strength: 2,
      description: '',
      requiresLocation: true,
    },
  ];
  state.players[1].power = 6;
  state.players[1].hand.push({
    uid: 'pj_rhino_trig',
    defId: 'pj_rhino',
    name: 'Guardias Rinoceronte',
    type: 'ally',
    cost: 3,
    strength: 4,
    description: '',
    requiresLocation: true,
  });
  state = moveVillain(state, 1); // PJ's turn
  state.pending = { type: 'play_card_select', slotId: 'test_pj_play' };
  state = resolvePlayCard(state, 'pj_rhino_trig', 1);
  // Cunning prompt triggers for Captain Hook!
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'cunning');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'cowardice_pick_ally');
  state = resolveCowardiceAlly(state, 'swash_free', 0);
  assert.equal(state.players[0].locations[0].allies.some((a) => a.uid === 'swash_free'), true);

  // Now PJ vanquishes a Strength 5 Hero -> Obsession triggers for Captain Hook!
  state.players[0].fateDeck = [
    {
      uid: 'obs_john',
      defId: 'hk_f_john',
      name: 'John',
      type: 'hero',
      strength: 2,
      description: '',
      effectKey: 'john_item_bonus',
    },
  ];
  state.players[1].locations[1].heroes.push({
    uid: 'pj_h5',
    defId: 'pj_f_robin',
    name: 'Robin Hood',
    type: 'hero',
    strength: 5,
    description: '',
  });
  state.players[1].locations[1].allies.push({
    uid: 'pj_h_ally',
    defId: 'pj_nutsy',
    name: 'Nutsy',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
  });
  state.pending = { type: 'vanquish_select', slotId: 'test_pj_v', selectedAllyUids: [] };
  state = resolveVanquish(state, 1, 'pj_h5', ['pj_rhino_trig', 'pj_h_ally']);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'obsession');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'hook_reveal_hero_place');
  // Obsession allows discarding the revealed non-Peter Hero (null)
  state = resolveHookRevealHero(state, null);
  assert.equal(state.players[0].fateDiscard.some((c) => c.uid === 'obs_john'), true);
});

test('Official Captain Hook Fate rules & AI turn: Fate auto-places Peter Pan at locked Hangman Tree, Tick Tock hand discard, Lost Boys (>= 2 Allies), Wendy/John/Michael strength, Tinker Bell, Pixie Dust, Taunt priority, Splitting Headache, and AI full turn', () => {
  let state = createGame('prince_john', 'captain_hook', 'ai', 'cunning', 1202);
  const hook = state.players[1];

  // 1. Opponent Fate action revealing Peter Pan immediately places Peter Pan at LOCKED Hangman's Tree & discards 2nd card!
  hook.fateDeck = [
    {
      uid: 'pp_fate',
      defId: 'hk_f_peter',
      name: 'Peter Pan',
      type: 'hero',
      strength: 8,
      description: '',
      effectKey: 'peter_pan_target',
    },
    {
      uid: 'other_fate',
      defId: 'hk_f_pixie_dust',
      name: 'Polvo de Hadas',
      type: 'item',
      description: '',
      effectKey: 'pixie_dust_attach',
    },
    ...hook.fateDeck,
  ];
  state = moveVillain(state, 2); // PJ at Nottingham (has Fate)
  const pjFateSlot = state.players[0].locations[2].actions.find((a) => a.type === 'fate')!;
  state = triggerActionSlot(state, pjFateSlot.id);
  // Pending is null because Peter Pan resolved immediately!
  assert.equal(state.pending, null);
  assert.equal(state.players[1].locations[3].locked, true);
  assert.equal(state.players[1].locations[3].heroes.some((h) => h.uid === 'pp_fate'), true);
  assert.equal(state.players[1].fateDiscard.some((c) => c.uid === 'other_fate'), true);

  // 2. Wendy (+1 other Heroes), John (+1 with attached Item), Michael (+1 per location with Hero), Pixie Dust (+2), Taunt (priority)
  state.players[1].locations[0].heroes.push(
    {
      uid: 'h_wendy',
      defId: 'hk_f_wendy',
      name: 'Wendy',
      type: 'hero',
      strength: 3,
      description: '',
      effectKey: 'realm_heroes_plus_one',
    },
    {
      uid: 'h_john',
      defId: 'hk_f_john',
      name: 'John',
      type: 'hero',
      strength: 2,
      description: '',
      effectKey: 'john_item_bonus',
    }
  );
  state.players[1].locations[1].heroes.push({
    uid: 'h_michael',
    defId: 'hk_f_michael',
    name: 'Michael',
    type: 'hero',
    strength: 1,
    description: '',
    effectKey: 'michael_hero_locations',
  });
  state.players[1].locations[2].heroes.push({
    uid: 'h_lost',
    defId: 'hk_f_lost_boys',
    name: 'Niños Perdidos',
    type: 'hero',
    strength: 4,
    description: '',
    effectKey: 'lost_boys_two_allies',
  });

  // Attach Pixie Dust (+2) to John via resolveFateChoice
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_pixie',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'pd_1',
        defId: 'hk_f_pixie_dust',
        name: 'Polvo de Hadas',
        type: 'item',
        description: '',
        effectKey: 'pixie_dust_attach',
      },
    ],
  };
  state = resolveFateChoice(state, 'pd_1', 0, { targetHeroUid: 'h_john' });
  const john = state.players[1].locations[0].heroes.find((h) => h.uid === 'h_john')!;
  // John: base 2 + Wendy (+1) + Pixie Dust (+2) + John attached item bonus (+1) = 6!
  assert.equal(getHeroEffectiveStrength(state.players[1].locations[0], john, state.players[1]), 6);
  // Michael: base 1 + Wendy (+1) + 4 locations with Heroes (loc 0,1,2,3) (+4) = 6!
  const michael = state.players[1].locations[1].heroes.find((h) => h.uid === 'h_michael')!;
  assert.equal(getHeroEffectiveStrength(state.players[1].locations[1], michael, state.players[1]), 6);

  // Attach Taunt to Wendy via resolveFateChoice -> only Wendy can be targeted for Vanquish!
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_taunt',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'taunt_1',
        defId: 'hk_f_taunt',
        name: 'Burla',
        type: 'item',
        description: '',
        effectKey: 'taunt_attach',
      },
    ],
  };
  state = resolveFateChoice(state, 'taunt_1', 0, { targetHeroUid: 'h_wendy' });
  const wendy = state.players[1].locations[0].heroes.find((h) => h.uid === 'h_wendy')!;
  assert.equal(isHeroTaunted(wendy), true);
  assert.equal(canTargetHeroForVanquish(state.players[1], wendy), true);
  assert.equal(canTargetHeroForVanquish(state.players[1], john), false);

  // 3. Tinker Bell optionally discards an Ally at her location
  state.players[1].locations[0].allies.push({
    uid: 'ally_tb_victim',
    defId: 'hk_swashbuckler',
    name: 'Espadachín',
    type: 'ally',
    cost: 1,
    strength: 2,
    description: '',
    attachedItems: [
      {
        uid: 'cut_sh',
        defId: 'hk_cutlass',
        name: 'Alfanje',
        type: 'item',
        cost: 1,
        description: '',
        attachToAlly: true,
        effectKey: 'cutlass_attach',
      },
    ],
  });
  state.players[1].locations[1].allies.push({
    uid: 'ally_with_cutlass',
    defId: 'hk_pirate_brute',
    name: 'Pirata Bruto',
    type: 'ally',
    cost: 3,
    strength: 4,
    description: '',
    attachedItems: [
      {
        uid: 'cut_attached',
        defId: 'hk_cutlass',
        name: 'Alfanje',
        type: 'item',
        cost: 1,
        description: '',
        attachToAlly: true,
        effectKey: 'cutlass_attach',
      },
    ],
  });
  state.players[1].locations[2].items.push({
    uid: 'loc_cannon',
    defId: 'hk_cannon',
    name: 'Cañón',
    type: 'item',
    cost: 2,
    description: '',
    effectKey: 'grant_action_vanquish',
  });

  state.pending = {
    type: 'fate_choose',
    slotId: 'f_tb',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'tb_1',
        defId: 'hk_f_tinker_bell',
        name: 'Campanilla',
        type: 'hero',
        strength: 2,
        description: '',
        effectKey: 'tinker_bell_discard_ally',
      },
    ],
  };
  state = resolveFateChoice(state, 'tb_1', 0, { targetAllyUid: 'ally_tb_victim' });
  assert.equal(state.players[1].locations[0].allies.some((a) => a.uid === 'ally_tb_victim'), false);

  // 4. Splitting Headache can discard both location Items and Ally-attached Items!
  const discardables = getHookDiscardableItems(state.players[1]);
  assert.equal(discardables.some((d) => d.item.uid === 'loc_cannon' && !d.attachedToAllyUid), true);
  assert.equal(
    discardables.some((d) => d.item.uid === 'cut_attached' && d.attachedToAllyUid === 'ally_with_cutlass'),
    true
  );

  state.pending = {
    type: 'fate_choose',
    slotId: 'f_sh_1',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'sh_1',
        defId: 'hk_f_splitting_headache',
        name: 'Dolor de Cabeza',
        type: 'effect',
        description: '',
        effectKey: 'splitting_headache_discard_item',
      },
    ],
  };
  state = resolveFateChoice(state, 'sh_1', 1, {
    targetItemRef: { locIdx: 1, itemUid: 'cut_attached', attachedToAllyUid: 'ally_with_cutlass' },
  });
  assert.equal(
    state.players[1].locations[1].allies
      .find((a) => a.uid === 'ally_with_cutlass')
      ?.attachedItems?.length ?? 0,
    0
  );

  // 5. Lost Boys requires >= 2 Allies to vanquish even if 1 Ally has enough Strength!
  // Remove Wendy's Taunt so Lost Boys can be targeted
  state.players[1].locations[0].heroes = state.players[1].locations[0].heroes.filter(
    (h) => h.uid !== 'h_wendy'
  );
  state.players[1].locations[2].allies.push(
    {
      uid: 'lb_a1',
      defId: 'hk_pirate_brute',
      name: 'Pirata Bruto',
      type: 'ally',
      cost: 3,
      strength: 4,
      description: '',
    },
    {
      uid: 'lb_a2',
      defId: 'hk_swashbuckler',
      name: 'Espadachín',
      type: 'ally',
      cost: 1,
      strength: 2,
      description: '',
    }
  );
  state.activePlayerIndex = 1;
  state.phase = 'actions';
  state.pending = { type: 'vanquish_select', slotId: 'test_lb', selectedAllyUids: [] };
  // 1 Ally (strength 4 >= Lost Boys strength 4) MUST BE REJECTED!
  const rejectedSingle = resolveVanquish(state, 2, 'h_lost', ['lb_a1']);
  assert.equal(rejectedSingle.players[1].locations[2].heroes.some((h) => h.uid === 'h_lost'), true);
  // 2 Allies succeeds!
  state = resolveVanquish(state, 2, 'h_lost', ['lb_a1', 'lb_a2']);
  assert.equal(state.players[1].locations[2].heroes.some((h) => h.uid === 'h_lost'), false);

  // 6. Tick Tock discards Captain Hook's entire hand when Hook moves to Tick Tock's location!
  state.players[1].locations[1].heroes.push({
    uid: 'tt_1',
    defId: 'hk_f_tick_tock',
    name: 'Tic-Tac',
    type: 'hero',
    strength: 5,
    description: '',
    effectKey: 'tick_tock_discard_hand',
  });
  state.players[1].currentLocation = 0;
  state.phase = 'move';
  assert.equal(state.players[1].hand.length, 4);
  const movedToTickTock = moveVillain(state, 1);
  assert.equal(movedToTickTock.players[1].hand.length, 0);

  // 7. AI Captain Hook completes a full turn cleanly without hanging!
  let aiState = createGame('prince_john', 'captain_hook', 'ai', 'cunning', 1299);
  aiState = moveVillain(aiState, 2);
  aiState = endTurn(aiState);
  assert.equal(aiState.activePlayerIndex, 1);
  let aiSteps = 0;
  while (aiState.status === 'playing' && aiState.activePlayerIndex === 1 && aiSteps < 25) {
    if (aiState.pending?.type === 'condition_prompt') {
      aiState = resolveConditionPrompt(aiState, false);
    } else {
      aiState = computeNextAiStep(aiState);
    }
    aiSteps++;
  }
  assert.ok(aiSteps > 1 && aiSteps < 25, `AI Captain Hook finished turn cleanly in ${aiSteps} steps`);
  assert.equal(aiState.activePlayerIndex, 0);
});

test('Official Maleficent Villain rules: 30/15 decks, 4 official locations, 3 Curses, Raven pre-move, Cackling/Sinister Goons, Staff discount, Spinning Wheel bounty, Dragon Form defeat & Fate bonus, Vanish stay, Malice & Tyranny Conditions', () => {
  let state = createGame('maleficent', 'prince_john', 'local', 'normal', 2101);
  const mal = state.players[0];

  // Verify official 4 locations & exact 30/15 deck counts
  assert.equal(
    mal.locations.map((l) => l.id).join(','),
    'mal_mountains,mal_cottage,mal_forest,mal_castle'
  );
  assert.equal(mal.villainDeck.length + mal.hand.length, 30);
  assert.equal(mal.fateDeck.length, 15);

  // 1. Raven pre-move: before moving Maleficent, Raven moves to another location and performs 1 uncovered non-Fate action (phase stays 'move')
  mal.locations[0].allies.push({
    uid: 'raven_1',
    defId: 'mal_raven',
    name: 'El Cuervo',
    type: 'ally',
    cost: 3,
    strength: 1,
    description: '',
    effectKey: 'raven_premove',
  });
  assert.equal(canUseRavenPreMove(state), true);
  state = openRavenPreMove(state);
  assert.equal(state.pending?.type, 'raven_premove');
  // Move Raven to The Forest (loc 2, has Gain 3 Power at bottom)
  state = resolveRavenMove(state, 2);
  assert.equal(state.pending?.type, 'raven_choose_action');
  assert.equal(state.players[0].locations[2].allies.some((a) => a.uid === 'raven_1'), true);
  // Raven cannot perform Fate actions at Forbidden Mountains / King Stefan's Castle
  const castleRavenSlots = getRavenAvailableActions(state.players[0], 3);
  assert.equal(castleRavenSlots.some((s) => s.type === 'fate'), false);
  const powerBeforeRaven = state.players[0].power;
  const gain3Slot = getRavenAvailableActions(state.players[0], 2).find(
    (s) => s.type === 'gain_power'
  )!;
  state = resolveRavenAction(state, gain3Slot.id);
  assert.equal(state.players[0].power, powerBeforeRaven + 3);
  assert.equal(state.phase, 'move'); // Still in move phase for Maleficent!
  assert.equal(canUseRavenPreMove(state), false); // Once per turn

  // 2. Staff (-1 Effect & Curse cost at Staff's location), Cackling Goon (+1 if Hero), Sinister Goon (+1 if Curse)
  state = moveVillain(state, 2); // The Forest
  state.players[0].locations[2].items.push({
    uid: 'staff_1',
    defId: 'mal_staff',
    name: 'Bastón',
    type: 'item',
    cost: 1,
    description: '',
    effectKey: 'staff_discount',
  });
  const greenFireCard = {
    uid: 'gf_1',
    defId: 'mal_green_fire',
    name: 'Fuego Verde',
    type: 'curse' as const,
    cost: 3,
    description: '',
    requiresLocation: true,
    effectKey: 'curse_green_fire',
  };
  const vanishCard = {
    uid: 'van_1',
    defId: 'mal_vanish',
    name: 'Desvanecerse',
    type: 'effect' as const,
    cost: 1,
    description: '',
    effectKey: 'vanish_stay',
  };
  const dreamlessCard = {
    uid: 'ds_1',
    defId: 'mal_dreamless_sleep',
    name: 'Sueño sin Ensueños',
    type: 'curse' as const,
    cost: 3,
    description: '',
    requiresLocation: true,
    effectKey: 'curse_dreamless_sleep',
  };
  state.players[0].hand.push(greenFireCard, vanishCard, dreamlessCard);
  assert.equal(getEffectiveCardCost(state.players[0], greenFireCard), 2); // 3 - 1 via Staff
  assert.equal(getEffectiveCardCost(state.players[0], vanishCard), 0); // 1 - 1 via Staff

  // Play Green Fire to loc 2 (costs 2) and Dreamless Sleep to loc 1 (costs 2)
  state.players[0].power = 10;
  state.pending = { type: 'play_card_select', slotId: 'mal_f_2' };
  state = resolvePlayCard(state, 'gf_1', 2);
  assert.equal(state.players[0].power, 8);
  state.pending = { type: 'play_card_select', slotId: 'mal_f_4' };
  state = resolvePlayCard(state, 'ds_1', 1);
  assert.equal(state.players[0].power, 6);

  // Test Cackling Goon (+1 when Hero present) & Sinister Goon (+1 when Curse present)
  state.players[0].locations[2].allies.push(
    {
      uid: 'cg_1',
      defId: 'mal_cackling_goon',
      name: 'Esbirro Risueño',
      type: 'ally',
      cost: 1,
      strength: 1,
      description: '',
      effectKey: 'cackling_goon_hero_bonus',
    },
    {
      uid: 'sg_1',
      defId: 'mal_sinister_goon',
      name: 'Esbirro Siniestro',
      type: 'ally',
      cost: 2,
      strength: 3,
      description: '',
      effectKey: 'sinister_goon_curse_bonus',
    }
  );
  // Loc 2 has Green Fire (Curse) and no Hero -> Cackling = 1, Sinister = 4
  assert.equal(
    getAllyEffectiveStrength(
      state.players[0].locations[2],
      state.players[0].locations[2].allies.find((a) => a.uid === 'cg_1')!
    ),
    1
  );
  assert.equal(
    getAllyEffectiveStrength(
      state.players[0].locations[2],
      state.players[0].locations[2].allies.find((a) => a.uid === 'sg_1')!
    ),
    4
  );

  // 3. Dreamless Sleep: -2 Hero strength, discarded when Ally is PLAYED there, NOT when Ally is MOVED there!
  state.players[0].locations[1].heroes.push({
    uid: 'h_ds',
    defId: 'mal_f_king_stefan',
    name: 'Rey Estéfano',
    type: 'hero',
    strength: 4,
    description: '',
  });
  assert.equal(
    getHeroEffectiveStrength(
      state.players[0].locations[1],
      state.players[0].locations[1].heroes[0],
      state.players[0]
    ),
    2 // 4 - 2 from Dreamless Sleep
  );
  // Move an Ally into loc 1 -> Dreamless Sleep MUST STAY!
  state.pending = { type: 'move_ally_item', slotId: 'test_mv_ds' };
  state = resolveMoveAllyOrItem(state, 2, 'cg_1', 1);
  assert.equal(state.players[0].locations[1].curses.length, 1);
  // Now PLAY an Ally to loc 1 -> Dreamless Sleep IS DISCARDED!
  state.players[0].hand.push({
    uid: 'sg_play',
    defId: 'mal_savage_goon',
    name: 'Esbirro Salvaje',
    type: 'ally',
    cost: 3,
    strength: 4,
    description: '',
    requiresLocation: true,
  });
  state.pending = { type: 'play_card_select', slotId: 'test_play_ds' };
  state = resolvePlayCard(state, 'sg_play', 1);
  assert.equal(state.players[0].locations[1].curses.length, 0);

  // 4. Spinning Wheel bounty (+Power equal to Hero strength) & Dragon Form (defeat Hero <= 3 + +3 Power when Fated)
  state.players[0].locations[1].items.push({
    uid: 'wheel_1',
    defId: 'mal_spinning_wheel',
    name: 'La Rueca',
    type: 'item',
    cost: 1,
    description: '',
    effectKey: 'spinning_wheel_bounty',
  });
  state.players[0].locations[1].heroes.push({
    uid: 'h_fauna',
    defId: 'mal_f_fauna',
    name: 'Fauna',
    type: 'hero',
    strength: 2,
    description: '',
  });
  state.players[0].hand.push({
    uid: 'df_1',
    defId: 'mal_dragon_form',
    name: 'Forma de Dragón',
    type: 'effect',
    cost: 3,
    description: '',
    effectKey: 'dragon_form',
  });
  const powerBeforeDF = state.players[0].power;
  state.pending = { type: 'play_card_select', slotId: 'test_df' };
  state = selectCardToPlay(state, 'df_1');
  assert.equal(state.pending?.type, 'dragon_form_select_hero');
  // Dragon Form costs 2 (3 - 1 Staff) and defeats Fauna (str 2) at Spinning Wheel loc -> +(2-1) = +1 bounty!
  state = resolveDragonForm(state, 1, 'h_fauna');
  assert.equal(state.players[0].locations[1].heroes.some((h) => h.uid === 'h_fauna'), false);
  assert.equal(state.players[0].power, powerBeforeDF - 2 + 1);
  assert.equal(state.players[0].dragonFormFateBonusCount, 1);

  // 5. Vanish allows staying at current location next turn WITHOUT discarding Green Fire!
  state.pending = { type: 'play_card_select', slotId: 'test_vanish' };
  state = selectCardToPlay(state, 'van_1');
  assert.equal(state.players[0].vanishActiveForNextTurn, true);

  // End Maleficent's turn -> PJ's turn -> PJ targets Maleficent with Fate -> Dragon Form grants +3 Power!
  state = endTurn(state);
  state = { ...state, phase: 'move' };
  state = moveVillain(state, 2); // Nottingham has Fate
  const malPowerBeforeFate = state.players[0].power;
  const pjFateSlot = state.players[1].locations[2].actions.find((a) => a.type === 'fate')!;
  state = triggerActionSlot(state, pjFateSlot.id);
  assert.equal(state.players[0].power, malPowerBeforeFate + 3);
  // Cancel or resolve fate quickly so we can test Conditions + Vanish
  state.pending = null;

  // 6. Conditions: Tyranny (when PJ has >= 3 Allies -> draw 3, discard 3) & Malice (when PJ defeats Hero str >= 4 -> defeat Hero <= 4)
  state.players[0].hand = [
    {
      uid: 'tyr_1',
      defId: 'mal_tyranny',
      name: 'Tiranía',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_tyranny',
    },
    {
      uid: 'malice_1',
      defId: 'mal_malice',
      name: 'Malicia',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_malice',
    },
  ];
  state.players[1].locations[0].allies.push(
    { uid: 'pj_a1', defId: 'pj_nutsy', name: 'Nutsy', type: 'ally', cost: 2, strength: 2, description: '' },
    { uid: 'pj_a2', defId: 'pj_trigger', name: 'Trigger', type: 'ally', cost: 2, strength: 2, description: '' }
  );
  state.players[1].power = 10;
  state.players[1].hand.push({
    uid: 'pj_a3',
    defId: 'pj_rhino',
    name: 'Guardias Rinoceronte',
    type: 'ally',
    cost: 3,
    strength: 4,
    description: '',
    requiresLocation: true,
  });
  state.pending = { type: 'play_card_select', slotId: 'test_pj_tyr' };
  state = resolvePlayCard(state, 'pj_a3', 1);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'tyranny');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'tyranny_discard_three');
  // Maleficent had 1 card left (Malice) + drew 3 = 4 cards -> discard 3 non-Malice cards!
  const toDiscard = state.players[0].hand
    .filter((c) => c.uid !== 'malice_1')
    .slice(0, 3)
    .map((c) => c.uid);
  state = resolveTyrannyDiscardThree(state, toDiscard);
  assert.equal(state.players[0].hand.length, 1);
  assert.equal(state.players[0].hand[0].uid, 'malice_1');

  // Now PJ defeats a Strength 4 Hero -> triggers Malice! Maleficent defeats Rey Estéfano (str 4) at loc 1!
  state.players[1].locations[1].heroes.push({
    uid: 'pj_h4',
    defId: 'pj_f_robin',
    name: 'Robin Hood',
    type: 'hero',
    strength: 4,
    description: '',
  });
  state.pending = { type: 'vanquish_select', slotId: 'test_pj_malice', selectedAllyUids: [] };
  state = resolveVanquish(state, 1, 'pj_h4', ['pj_a3']);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'malice');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'malice_select_hero');
  state = resolveMaliceDefeatHero(state, 1, 'h_ds');
  assert.equal(state.players[0].locations[1].heroes.some((h) => h.uid === 'h_ds'), false);

  // End PJ's turn -> Maleficent's turn -> Vanish lets her stay at loc 2 WITHOUT discarding Green Fire!
  state = endTurn(state);
  state = { ...state, phase: 'move' };
  assert.equal(state.players[0].canStayAtCurrentLocationThisTurn, true);
  assert.equal(state.players[0].locations[2].curses.length, 1); // Green Fire still at loc 2
  state = moveVillain(state, 2); // Stay at loc 2!
  assert.equal(state.phase, 'actions');
  assert.equal(state.players[0].locations[2].curses.length, 1); // Green Fire NOT discarded because Maleficent didn't move to a new location!

  // Next turn, moving TO a location with Green Fire DOES discard Green Fire!
  state.players[0].locations[0].curses.push({
    uid: 'gf_loc0',
    defId: 'mal_green_fire',
    name: 'Fuego Verde',
    type: 'curse',
    cost: 3,
    description: '',
    effectKey: 'curse_green_fire',
  });
  state = { ...state, phase: 'move' };
  state = moveVillain(state, 0);
  assert.equal(state.players[0].locations[0].curses.length, 0);
});

test('Official Maleficent Fate rules & AI turn: Forest of Thorns (>=4 & discard), Green Fire blocks Heroes, Merryweather blocks Curses, Sword of Truth (+2 str & +2 Curse cost, 0-item Hero only), Prince Phillip, King Stefan, Aurora, King Hubert, Flora, Guards (>=2 Allies), Fauna, Once Upon a Dream, and AI full turn', () => {
  let state = createGame('prince_john', 'maleficent', 'ai', 'cunning', 2202);
  const mal = state.players[1];

  // 1. Forest of Thorns: Heroes require Strength >= 4; playing a >=4 Hero discards Forest of Thorns!
  mal.locations[0].curses.push({
    uid: 'c_fot',
    defId: 'mal_forest_of_thorns',
    name: 'Bosque de Espinas',
    type: 'curse',
    cost: 2,
    description: '',
    effectKey: 'curse_forest_of_thorns',
  });
  // Green Fire at loc 1 blocks ALL Heroes!
  mal.locations[1].curses.push({
    uid: 'c_gf',
    defId: 'mal_green_fire',
    name: 'Fuego Verde',
    type: 'curse',
    cost: 3,
    description: '',
    effectKey: 'curse_green_fire',
  });
  const weakHero = {
    uid: 'h_weak',
    defId: 'mal_f_flora',
    name: 'Flora',
    type: 'hero' as const,
    strength: 3,
    description: '',
    effectKey: 'flora_reveal_hand',
  };
  const strongHero = {
    uid: 'h_phillip',
    defId: 'mal_f_prince_phillip',
    name: 'Príncipe Felipe',
    type: 'hero' as const,
    strength: 5,
    description: '',
    effectKey: 'prince_phillip_discard_allies',
  };
  assert.equal(canPlayHeroToLocation(mal, 0, weakHero).ok, false);
  assert.equal(canPlayHeroToLocation(mal, 0, strongHero).ok, true);
  assert.equal(canPlayHeroToLocation(mal, 1, strongHero).ok, false);

  // 2. Prince Phillip played at loc 0: discards Forest of Thorns AND discards all Allies at loc 0!
  mal.locations[0].allies.push({
    uid: 'mal_a0',
    defId: 'mal_savage_goon',
    name: 'Esbirro Salvaje',
    type: 'ally',
    cost: 3,
    strength: 4,
    description: '',
  });
  state = moveVillain(state, 2); // PJ moves to Nottingham
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_pp',
    targetPlayerIndex: 1,
    revealedCards: [strongHero],
  };
  state = resolveFateChoice(state, 'h_phillip', 0, { discardAllies: true });
  assert.equal(state.players[1].locations[0].curses.length, 0); // Forest of Thorns discarded!
  assert.equal(state.players[1].locations[0].allies.length, 0); // Prince Phillip discarded Allies!
  assert.equal(state.players[1].locations[0].heroes.some((h) => h.uid === 'h_phillip'), true);

  // 3. Sword of Truth attaches to 0-item Hero (+2 Strength, +2 Curse cost at that location)
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_sot',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'sot_1',
        defId: 'mal_f_sword_of_truth',
        name: 'Espada de la Verdad',
        type: 'item',
        description: '',
        effectKey: 'sword_of_truth_attach',
      },
    ],
  };
  state = resolveFateChoice(state, 'sot_1', 0, { targetHeroUid: 'h_phillip' });
  assert.equal(
    getHeroEffectiveStrength(
      state.players[1].locations[0],
      state.players[1].locations[0].heroes[0],
      state.players[1]
    ),
    7 // 5 + 2
  );
  const sampleCurse = {
    uid: 'tmp_c',
    defId: 'mal_forest_of_thorns',
    name: 'Bosque de Espinas',
    type: 'curse' as const,
    cost: 2,
    description: '',
  };
  assert.equal(getEffectiveCardCostAtLocation(state.players[1], sampleCurse, 0), 4); // 2 + 2 Sword surcharge!

  // 4. Merryweather blocks playing Curses at her location; Flora reveals Maleficent's hand
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_merry',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_merry',
        defId: 'mal_f_merryweather',
        name: 'Primavera',
        type: 'hero',
        strength: 4,
        description: '',
        effectKey: 'merryweather_block_curse',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_merry', 2);
  assert.equal(isLocationBlockedForCurse(state.players[1].locations[2]), true);
  assert.equal(hasFloraRevealingHand(state.players[1]), false);
  state.players[1].locations[3].heroes.push(weakHero);
  assert.equal(hasFloraRevealingHand(state.players[1]), true);

  // 5. King Stefan moves Maleficent to loc 1 (which has Green Fire) -> Green Fire is discarded!
  state.players[1].currentLocation = 0;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_stefan',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_stefan',
        defId: 'mal_f_king_stefan',
        name: 'Rey Estéfano',
        type: 'hero',
        strength: 4,
        description: '',
        effectKey: 'king_stefan_move_maleficent',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_stefan', 2, { moveVillainToLocIdx: 1 });
  assert.equal(state.players[1].currentLocation, 1);
  assert.equal(state.players[1].locations[1].curses.length, 0); // Green Fire discarded!

  // 6. Fauna discards Dreamless Sleep at her location; Once Upon a Dream discards a Curse at Hero location
  state.players[1].locations[1].curses.push({
    uid: 'c_ds_fauna',
    defId: 'mal_dreamless_sleep',
    name: 'Sueño sin Ensueños',
    type: 'curse',
    cost: 3,
    description: '',
    effectKey: 'curse_dreamless_sleep',
  });
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_fauna',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_fauna_f',
        defId: 'mal_f_fauna',
        name: 'Fauna',
        type: 'hero',
        strength: 2,
        description: '',
        effectKey: 'fauna_discard_dreamless',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_fauna_f', 1, { discardDreamlessSleep: true });
  assert.equal(state.players[1].locations[1].curses.length, 0);

  state.players[1].locations[0].curses.push({
    uid: 'c_ouad',
    defId: 'mal_forest_of_thorns',
    name: 'Bosque de Espinas',
    type: 'curse',
    cost: 2,
    description: '',
    effectKey: 'curse_forest_of_thorns',
  });
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_ouad',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'e_ouad',
        defId: 'mal_f_once_upon_a_dream',
        name: 'Eres Tú el Príncipe Azul',
        type: 'effect',
        description: '',
        effectKey: 'once_upon_a_dream_discard_curse',
      },
    ],
  };
  state = resolveFateChoice(state, 'e_ouad', 0, { targetCurseUid: 'c_ouad' });
  assert.equal(state.players[1].locations[0].curses.length, 0);

  // 7. King Hubert pulls 1 Ally from each adjacent location WITHOUT breaking Dreamless Sleep!
  state.players[1].locations[1].curses.push({
    uid: 'c_ds_hub',
    defId: 'mal_dreamless_sleep',
    name: 'Sueño sin Ensueños',
    type: 'curse',
    cost: 3,
    description: '',
    effectKey: 'curse_dreamless_sleep',
  });
  state.players[1].locations[0].allies.push({
    uid: 'hub_a0',
    defId: 'mal_cackling_goon',
    name: 'Esbirro Risueño',
    type: 'ally',
    cost: 1,
    strength: 1,
    description: '',
  });
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_hub',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_hub',
        defId: 'mal_f_king_hubert',
        name: 'Rey Huberto',
        type: 'hero',
        strength: 3,
        description: '',
        effectKey: 'king_hubert_pull_allies',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_hub', 1, {
    kingHubertMoves: [{ fromLocIdx: 0, allyUid: 'hub_a0' }],
  });
  assert.equal(state.players[1].locations[1].allies.some((a) => a.uid === 'hub_a0'), true);
  assert.equal(state.players[1].locations[1].curses.length, 1); // Dreamless Sleep stays intact!

  // 8. Aurora reveals top Fate card: if Hero -> opens Aurora bonus fate_choose for human!
  const auroraBonusHero = {
    uid: 'h_guards_aurora',
    defId: 'mal_f_guards',
    name: 'Guardias',
    type: 'hero' as const,
    strength: 3,
    description: '',
    effectKey: 'guards_two_allies',
  };
  state.players[1].fateDeck = [auroraBonusHero, ...state.players[1].fateDeck];
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_aurora',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_aurora',
        defId: 'mal_f_aurora',
        name: 'Aurora',
        type: 'hero',
        strength: 4,
        description: '',
        effectKey: 'aurora_reveal_hero',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_aurora', 3);
  assert.equal(state.pending?.type, 'fate_choose');
  if (state.pending?.type === 'fate_choose') {
    assert.equal(state.pending.isAuroraBonus, true);
    assert.equal(state.pending.revealedCards[0].uid, 'h_guards_aurora');
  }
  state = resolveFateChoice(state, 'h_guards_aurora', 3);
  assert.equal(state.players[1].locations[3].heroes.some((h) => h.uid === 'h_guards_aurora'), true);

  // 9. Guards require at least 2 Allies to vanquish!
  state.players[1].locations[3].allies.push(
    {
      uid: 'g_a1',
      defId: 'mal_savage_goon',
      name: 'Esbirro Salvaje',
      type: 'ally',
      cost: 3,
      strength: 4,
      description: '',
    },
    {
      uid: 'g_a2',
      defId: 'mal_cackling_goon',
      name: 'Esbirro Risueño',
      type: 'ally',
      cost: 1,
      strength: 1,
      description: '',
    }
  );
  state.activePlayerIndex = 1;
  state.phase = 'actions';
  state.pending = { type: 'vanquish_select', slotId: 'test_guards', selectedAllyUids: [] };
  const singleRejected = resolveVanquish(state, 3, 'h_guards_aurora', ['g_a1']);
  assert.equal(
    singleRejected.players[1].locations[3].heroes.some((h) => h.uid === 'h_guards_aurora'),
    true
  );
  state = resolveVanquish(state, 3, 'h_guards_aurora', ['g_a1', 'g_a2']);
  assert.equal(
    state.players[1].locations[3].heroes.some((h) => h.uid === 'h_guards_aurora'),
    false
  );

  // 10. AI Maleficent completes a full turn cleanly without hanging!
  let aiState = createGame('prince_john', 'maleficent', 'ai', 'cunning', 2299);
  aiState = moveVillain(aiState, 2);
  aiState = endTurn(aiState);
  assert.equal(aiState.activePlayerIndex, 1);
  let aiSteps = 0;
  while (aiState.status === 'playing' && aiState.activePlayerIndex === 1 && aiSteps < 25) {
    if (aiState.pending?.type === 'condition_prompt') {
      aiState = resolveConditionPrompt(aiState, false);
    } else {
      aiState = computeNextAiStep(aiState);
    }
    aiSteps++;
  }
  assert.ok(aiSteps > 1 && aiSteps < 25, `AI Maleficent finished turn cleanly in ${aiSteps} steps`);
  assert.equal(aiState.activePlayerIndex, 0);
});

test('Official Jafar Villain rules: 30/15 decks, Scarab Pendant unlock & 5-card hand, Magic Lamp Cave-only + Genie summon, Giant Hourglass, Hypnotize variable cost & Fate discard return, Snake Staff, Iago, Razoul, Gazeem, Scimitar, Scrying, Necessary Sacrifice, A Snake Am I?, Sorcerous Power, Manipulation & Deception, Start-of-Turn Victory', () => {
  let state = createGame('jafar', 'prince_john', 'local', 'normal', 3101);
  const jafar = state.players[0];

  // 1. Verify official 4 locations, deck counts, and locked Cave of Wonders
  assert.equal(
    jafar.locations.map((l) => l.id).join(','),
    'jf_palace,jf_streets,jf_oasis,jf_cave'
  );
  assert.equal(jafar.villainDeck.length + jafar.hand.length, 30);
  assert.equal(jafar.fateDeck.length, 15);
  assert.equal(jafar.locations[3].locked, true);
  assert.equal(getEndOfTurnHandSize(jafar), 4);

  // 2. Magic Lamp cannot be played while Cave of Wonders is locked; Scarab Pendant unlocks it & sets hand size to 5
  state.players[1].hand = [];
  jafar.power = 12;
  jafar.hand.push(
    {
      uid: 'jf_lamp_1',
      defId: 'jf_lamp',
      name: 'Lámpara Mágica',
      type: 'item',
      cost: 4,
      description: '',
      requiresLocation: true,
      effectKey: 'magic_lamp',
    },
    {
      uid: 'jf_scarab_1',
      defId: 'jf_scarab',
      name: 'Colgante Escarabajo',
      type: 'item',
      cost: 3,
      description: '',
      requiresLocation: true,
      effectKey: 'scarab_pendant',
    }
  );
  assert.equal(
    canPlayCard(jafar, jafar.hand.find((c) => c.uid === 'jf_lamp_1')!).ok,
    false
  );
  state = moveVillain(state, 1); // Streets of Agrabah
  state.pending = { type: 'play_card_select', slotId: 'test_scarab' };
  state = resolvePlayCard(state, 'jf_scarab_1', 1);
  assert.equal(state.players[0].locations[3].locked, false);
  assert.equal(hasScarabPendantInRealm(state.players[0]), true);
  assert.equal(getEndOfTurnHandSize(state.players[0]), 5);

  // 3. Play Magic Lamp -> rejected at loc 0, accepted at loc 3 (Cave of Wonders) -> summons Genie with +2 Strength (8 total)!
  state.pending = { type: 'play_card_select', slotId: 'test_lamp_bad' };
  const badLamp = resolvePlayCard(state, 'jf_lamp_1', 0);
  assert.equal(badLamp.players[0].locations[0].items.length, 0);

  state.pending = { type: 'play_card_select', slotId: 'test_lamp_ok' };
  state = resolvePlayCard(state, 'jf_lamp_1', 3);
  assert.equal(
    state.players[0].locations[3].items.some((i) => i.uid === 'jf_lamp_1'),
    true
  );
  const genieHero = state.players[0].locations[3].heroes.find(
    (h) => h.effectKey === 'genie_lamp_bonus'
  )!;
  assert.ok(genieHero, 'Magic Lamp summoned Genie to Cave of Wonders');
  assert.equal(
    getHeroEffectiveStrength(state.players[0].locations[3], genieHero, state.players[0]),
    8 // Base 6 + 2 because Magic Lamp is at Genie's location
  );

  // 4. Giant Hourglass Activate (-2 Hero strength at its loc this turn) -> drops Genie from 8 to 6, making Hypnotize cost 6!
  state.players[0].locations[3].items.push({
    uid: 'jf_hg_1',
    defId: 'jf_hourglass',
    name: 'Reloj de Arena Gigante',
    type: 'item',
    cost: 2,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'giant_hourglass_activate',
  });
  state.players[0].power = 10;
  state.pending = { type: 'activate_select', slotId: 'test_hg_act' };
  state = resolveActivateCard(state, 3, 'jf_hg_1');
  assert.equal(state.players[0].power, 9);
  assert.equal(state.players[0].locations[3].heroTempStrengthMod, -2);
  assert.equal(
    getHeroEffectiveStrength(state.players[0].locations[3], genieHero, state.players[0]),
    6
  );

  // 5. Hypnotize Genie (costs 6 Power = Genie's effective Strength 6) -> Genie becomes Hypnotized Ally!
  state.players[0].hand.push({
    uid: 'jf_hyp_1',
    defId: 'jf_hypnotize',
    name: 'Hipnotizar',
    type: 'effect',
    cost: 0,
    variableCost: true,
    description: '',
    effectKey: 'hypnotize_hero',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_hyp' };
  state = selectCardToPlay(state, 'jf_hyp_1');
  assert.equal(state.pending?.type, 'hypnotize_select_hero');
  const hypTargets = getHypnotizableHeroes(state.players[0]);
  assert.equal(hypTargets.find((t) => t.hero.uid === genieHero.uid)?.cost, 6);
  state = resolveHypnotizeHero(state, 3, genieHero.uid);
  assert.equal(state.players[0].power, 3); // 9 - 6
  assert.equal(state.players[0].locations[3].heroes.length, 0);
  const genieAlly = state.players[0].locations[3].allies.find((a) => a.isHypnotizedHero)!;
  assert.ok(genieAlly, 'Genie became a hypnotized Ally');
  assert.equal(genieAlly.strength, 6);
  assert.equal(getObjectiveProgress(state.players[0]).current, 1); // Genie controlled, Lamp not at Palace yet

  // 6. Snake Staff Activate (cost 1) returns Hypnotize from villainDiscard to Jafar's hand!
  state.players[0].locations[1].items.push({
    uid: 'jf_staff_1',
    defId: 'jf_staff',
    name: 'Bastón Serpiente',
    type: 'item',
    cost: 2,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'snake_staff_activate',
  });
  state.pending = { type: 'activate_select', slotId: 'test_staff_act' };
  state = resolveActivateCard(state, 1, 'jf_staff_1');
  assert.equal(state.players[0].power, 2);
  assert.equal(state.players[0].hand.some((c) => c.uid === 'jf_hyp_1'), true);

  // 7. Iago Activate (cost 1) ferries Magic Lamp from Cave of Wonders (3) -> Oasis (2)
  state.players[0].locations[3].allies.push({
    uid: 'jf_iago_1',
    defId: 'jf_iago',
    name: 'Iago',
    type: 'ally',
    cost: 2,
    strength: 1,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'iago_activate',
  });
  state.pending = { type: 'activate_select', slotId: 'test_iago_act' };
  state = resolveActivateCard(state, 3, 'jf_iago_1');
  assert.equal(state.pending?.type, 'iago_activate_move');
  state = resolveIagoActivate(state, 'jf_lamp_1', 2);
  assert.equal(state.players[0].power, 1);
  assert.equal(state.players[0].locations[2].allies.some((a) => a.uid === 'jf_iago_1'), true);
  assert.equal(state.players[0].locations[2].items.some((i) => i.uid === 'jf_lamp_1'), true);

  // 8. Razoul (-1 Ally cost at his location), Scimitar (+1 Strength), Gazeem item recovery on Vanquish
  state.players[0].locations[0].allies.push({
    uid: 'jf_razoul_1',
    defId: 'jf_razoul',
    name: 'Razoul',
    type: 'ally',
    cost: 3,
    strength: 3,
    description: '',
    effectKey: 'razoul_ally_discount',
  });
  const guardCard = {
    uid: 'jf_guard_1',
    defId: 'jf_guard',
    name: 'Guardia de Palacio',
    type: 'ally' as const,
    cost: 2,
    strength: 2,
    description: '',
    requiresLocation: true,
  };
  assert.equal(getEffectiveCardCostAtLocation(state.players[0], guardCard, 0), 1);
  assert.equal(getEffectiveCardCostAtLocation(state.players[0], guardCard, 1), 2);

  state.players[0].locations[1].allies.push({
    uid: 'jf_gazeem_1',
    defId: 'jf_gazeem',
    name: 'Gazeem',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
    effectKey: 'gazeem_recover_item',
    attachedItems: [
      {
        uid: 'jf_scim_1',
        defId: 'jf_scimitar',
        name: 'Cimitarra',
        type: 'item',
        cost: 1,
        description: '',
        attachToAlly: true,
        effectKey: 'scimitar_attach',
      },
    ],
  });
  assert.equal(
    getAllyEffectiveStrength(
      state.players[0].locations[1],
      state.players[0].locations[1].allies.find((a) => a.uid === 'jf_gazeem_1')!
    ),
    3 // Gazeem 2 + Scimitar 1
  );
  // Gazeem vanquishes a Strength 3 Hero -> Gazeem & Scimitar go to discard -> Gazeem triggers item recovery -> recovers Scimitar to hand!
  state.players[0].locations[1].heroes.push({
    uid: 'h_gazeem_target',
    defId: 'jf_f_abu',
    name: 'Abú',
    type: 'hero',
    strength: 2,
    description: '',
  });
  state.pending = { type: 'vanquish_select', slotId: 'test_gaz_v', selectedAllyUids: [] };
  state = resolveVanquish(state, 1, 'h_gazeem_target', ['jf_gazeem_1']);
  assert.equal(state.pending?.type, 'gazeem_recover_item');
  state = resolveGazeemRecoverItem(state, 'jf_scim_1');
  assert.equal(state.players[0].hand.some((c) => c.uid === 'jf_scim_1'), true);

  // 9. Necessary Sacrifice (+3 Power), Scrying (find Ally/Item), A Snake Am I? (defeat <= 4 at Jafar loc), Sorcerous Power (2-step move)
  state.players[0].power = 4;
  state.players[0].hand.push(
    {
      uid: 'jf_sac_1',
      defId: 'jf_sacrifice',
      name: 'Sacrificio Necesario',
      type: 'effect',
      cost: 0,
      description: '',
      effectKey: 'necessary_sacrifice',
    },
    {
      uid: 'jf_scry_1',
      defId: 'jf_scrying',
      name: 'Adivinación',
      type: 'effect',
      cost: 1,
      description: '',
      effectKey: 'scrying_reveal',
    },
    {
      uid: 'jf_snake_1',
      defId: 'jf_snake',
      name: '¿Que Soy una Serpiente?',
      type: 'effect',
      cost: 2,
      description: '',
      effectKey: 'a_snake_am_i',
    },
    {
      uid: 'jf_sorc_1',
      defId: 'jf_sorcerous',
      name: 'Poder de Hechicero',
      type: 'effect',
      cost: 1,
      description: '',
      effectKey: 'sorcerous_power',
    }
  );
  state.pending = { type: 'play_card_select', slotId: 'test_sac' };
  state = selectCardToPlay(state, 'jf_sac_1');
  assert.equal(state.pending?.type, 'necessary_sacrifice_select');
  state = resolveNecessarySacrifice(state, { kind: 'item', locIdx: 1, uid: 'jf_staff_1' });
  assert.equal(state.players[0].power, 7);

  // Scrying for an Ally finds first Ally in villainDeck
  state.players[0].villainDeck = [
    {
      uid: 'scry_eff',
      defId: 'jf_sorcerous',
      name: 'Poder de Hechicero',
      type: 'effect',
      cost: 1,
      description: '',
    },
    {
      uid: 'scry_ally',
      defId: 'jf_guard',
      name: 'Guardia de Palacio',
      type: 'ally',
      cost: 2,
      strength: 2,
      description: '',
    },
    ...state.players[0].villainDeck,
  ];
  state.pending = { type: 'play_card_select', slotId: 'test_scry' };
  state = selectCardToPlay(state, 'jf_scry_1');
  assert.equal(state.pending?.type, 'scrying_choose_type');
  state = resolveScrying(state, 'ally');
  assert.equal(state.players[0].hand.some((c) => c.uid === 'scry_ally'), true);
  assert.equal(state.players[0].villainDiscard.some((c) => c.uid === 'scry_eff'), true);

  // A Snake Am I? defeats Hero <= 4 at Jafar's current location (loc 1)
  state.players[0].locations[1].heroes.push({
    uid: 'h_snake_t',
    defId: 'jf_f_jasmine',
    name: 'Princesa Jasmín',
    type: 'hero',
    strength: 3,
    description: '',
    effectKey: 'jasmine_draw_minus_one',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_snake' };
  state = selectCardToPlay(state, 'jf_snake_1');
  assert.equal(state.pending?.type, 'snake_select_hero');
  state = resolveSnakeAmI(state, 1, 'h_snake_t');
  assert.equal(state.players[0].locations[1].heroes.length, 0);

  // Sorcerous Power moves Hero (if any) + Ally to any unlocked location
  state.players[0].locations[0].heroes.push({
    uid: 'h_sorc',
    defId: 'jf_f_sultan',
    name: 'Sultán',
    type: 'hero',
    strength: 2,
    description: '',
    effectKey: 'sultan_immune_guards',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_sorc' };
  state = selectCardToPlay(state, 'jf_sorc_1');
  assert.equal(state.pending?.type, 'sorcerous_power_move');
  state = resolveSorcerousPowerStep(state, { fromLocIdx: 0, uid: 'h_sorc', toLocIdx: 2 });
  assert.equal(state.pending?.type, 'sorcerous_power_move');
  state = resolveSorcerousPowerStep(state, { fromLocIdx: 0, uid: 'jf_razoul_1', toLocIdx: 2 });
  assert.equal(state.pending, null);
  assert.equal(state.players[0].locations[2].heroes.some((h) => h.uid === 'h_sorc'), true);
  assert.equal(state.players[0].locations[2].allies.some((a) => a.uid === 'jf_razoul_1'), true);

  // 10. Move Magic Lamp to Sultan's Palace (loc 0) -> Ready to win! End turn resets Hourglass mod & refills to 5 cards!
  const lampItem = state.players[0].locations[2].items.find((i) => i.uid === 'jf_lamp_1')!;
  state.players[0].locations[2].items = state.players[0].locations[2].items.filter(
    (i) => i.uid !== 'jf_lamp_1'
  );
  state.players[0].locations[0].items.push(lampItem);
  assert.equal(isJafarVictoryReady(state.players[0]), true);
  assert.equal(state.status, 'playing'); // Must wait for START of Jafar's turn!

  // Prepare Manipulation & Deception Conditions in Jafar's hand for Prince John's turn
  state.players[0].hand = [
    {
      uid: 'jf_manip_1',
      defId: 'jf_manipulation',
      name: 'Manipulación',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_manipulation',
    },
    {
      uid: 'jf_decep_1',
      defId: 'jf_deception',
      name: 'Engaño',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_deception',
    },
  ];
  state = endTurn(state);
  assert.equal(state.players[0].locations[3].heroTempStrengthMod, 0); // Hourglass reset
  assert.equal(state.players[0].hand.length, 5); // Refilled to 5 with Scarab Pendant!
  state = confirmLocalHandoff(state);

  // Prince John reaches 3 Allies in his Realm -> triggers Jafar's Manipulation Condition!
  state.players[1].power = 12;
  state.players[1].locations[0].allies.push(
    {
      uid: 'pj_a1',
      defId: 'pj_wolf',
      name: 'Lobos Arqueros',
      type: 'ally',
      cost: 2,
      strength: 2,
      description: '',
    },
    {
      uid: 'pj_a2',
      defId: 'pj_wolf',
      name: 'Lobos Arqueros',
      type: 'ally',
      cost: 2,
      strength: 2,
      description: '',
    }
  );
  state.players[1].hand.push({
    uid: 'pj_rhino_c3',
    defId: 'pj_rhino',
    name: 'Guardias Rinoceronte',
    type: 'ally',
    cost: 3,
    strength: 4,
    description: '',
    requiresLocation: true,
  });
  state = moveVillain(state, 1);
  state.pending = { type: 'play_card_select', slotId: 'test_pj_c3' };
  state = resolvePlayCard(state, 'pj_rhino_c3', 1);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'manipulation');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'manipulation_recover_card');
  state = resolveManipulationRecover(state, 'jf_staff_1');
  assert.equal(state.players[0].hand.some((c) => c.uid === 'jf_staff_1'), true);

  // Prince John reaches 2 Items in his Realm -> triggers Jafar's Deception Condition -> opens fate_choose for Jafar!
  state.players[1].locations[0].items.push({
    uid: 'pj_it_1',
    defId: 'pj_warrant',
    name: 'Orden de Arresto',
    type: 'item',
    cost: 1,
    description: '',
  });
  state.players[1].hand.push({
    uid: 'pj_it_2',
    defId: 'pj_warrant',
    name: 'Orden de Arresto',
    type: 'item',
    cost: 1,
    description: '',
    requiresLocation: true,
  });
  state.pending = { type: 'play_card_select', slotId: 'test_pj_it2' };
  state = resolvePlayCard(state, 'pj_it_2', 1);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'deception');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'fate_choose');
  if (state.pending?.type === 'fate_choose') {
    assert.equal(state.pending.isDeceptionCondition, true);
    assert.equal(state.pending.actorPlayerIndex, 0);
    assert.equal(state.pending.targetPlayerIndex, 1);
    const firstFate = state.pending.revealedCards[0];
    state = resolveFateChoice(state, firstFate.uid, 0);
  }
  assert.equal(state.pending, null);

  // Prince John ends turn -> START of Jafar's turn -> Jafar wins!
  state = endTurn(state);
  assert.equal(state.status, 'gameover');
  assert.equal(state.winnerIndex, 0);
});

test('Official Jafar Fate rules & AI turn: Aladdin/Abu steal & return Items, Jasmine -1 draw & Rajah +2, Sultan immune to Palace Guards, Carpet priority, Wish +2, Narrow Escape, Crushing Blow, Treachery, Hypnotized Hero returns to Fate Discard, and AI Jafar completes full turn', () => {
  let state = createGame('prince_john', 'jafar', 'ai', 'cunning', 3202);
  const jafar = state.players[1];

  // Place Magic Lamp at Sultan's Palace & Genie (hypnotized) at Oasis
  jafar.locations[0].items.push({
    uid: 'lamp_st',
    defId: 'jf_lamp',
    name: 'Lámpara Mágica',
    type: 'item',
    cost: 4,
    description: '',
    effectKey: 'magic_lamp',
  });
  jafar.locations[2].allies.push({
    uid: 'hyp_genie',
    defId: 'jf_f_genie',
    name: 'Genio',
    type: 'ally',
    cost: 0,
    strength: 6,
    description: '',
    isHypnotizedHero: true,
    originalFateCard: {
      uid: 'orig_genie',
      defId: 'jf_f_genie',
      name: 'Genio',
      type: 'hero',
      strength: 6,
      description: '',
      effectKey: 'genie_lamp_bonus',
    },
  });
  assert.equal(isJafarVictoryReady(jafar), true);

  // 1. Aladdin steals Magic Lamp on enter -> Jafar is NO LONGER ready to win!
  state = moveVillain(state, 2);
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_aladdin',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_aladdin',
        defId: 'jf_f_aladdin',
        name: 'Aladdín',
        type: 'hero',
        strength: 4,
        description: '',
        effectKey: 'steal_item_on_enter',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_aladdin', 0, {
    targetItemRef: { locIdx: 0, itemUid: 'lamp_st' },
  });
  const aladdin = state.players[1].locations[0].heroes.find((h) => h.uid === 'h_aladdin')!;
  assert.equal(aladdin.stolenItems?.some((i) => i.uid === 'lamp_st'), true);
  assert.equal(state.players[1].locations[0].items.length, 0);
  assert.equal(isJafarVictoryReady(state.players[1]), false);

  // 2. Princess Jasmine (-1 hand size) + Rajah (+2 with Jasmine in Realm) + Wish (+2 Strength)
  state.players[1].locations[1].heroes.push(
    {
      uid: 'h_jasmine',
      defId: 'jf_f_jasmine',
      name: 'Princesa Jasmín',
      type: 'hero',
      strength: 3,
      description: '',
      effectKey: 'jasmine_draw_minus_one',
    },
    {
      uid: 'h_rajah',
      defId: 'jf_f_rajah',
      name: 'Rajah',
      type: 'hero',
      strength: 4,
      description: '',
      effectKey: 'rajah_jasmine_bonus',
    }
  );
  assert.equal(getEndOfTurnHandSize(state.players[1]), 3); // 4 - 1 (Jasmine)
  const rajah = state.players[1].locations[1].heroes.find((h) => h.uid === 'h_rajah')!;
  assert.equal(getHeroEffectiveStrength(state.players[1].locations[1], rajah, state.players[1]), 6);

  state.pending = {
    type: 'fate_choose',
    slotId: 'f_wish',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'it_wish',
        defId: 'jf_f_wish',
        name: 'Deseo',
        type: 'item',
        description: '',
        effectKey: 'wish_attach',
      },
    ],
  };
  state = resolveFateChoice(state, 'it_wish', 1, { targetHeroUid: 'h_rajah' });
  const rajahWished = state.players[1].locations[1].heroes.find((h) => h.uid === 'h_rajah')!;
  assert.equal(getHeroEffectiveStrength(state.players[1].locations[1], rajahWished, state.players[1]), 8);

  // 3. Sultan immune to Palace Guards, Carpet enforces priority
  state.players[1].locations[2].heroes.push({
    uid: 'h_sultan',
    defId: 'jf_f_sultan',
    name: 'Sultán',
    type: 'hero',
    strength: 2,
    description: '',
    effectKey: 'sultan_immune_guards',
  });
  state.players[1].locations[2].allies.push({
    uid: 'jf_guard_2',
    defId: 'jf_guard',
    name: 'Guardia de Palacio',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
  });
  const sultan = state.players[1].locations[2].heroes.find((h) => h.uid === 'h_sultan')!;
  const eligibleForSultan = getEligibleAlliesForHero(state.players[1], 2, sultan);
  assert.equal(eligibleForSultan.some((e) => e.ally.uid === 'jf_guard_2'), false);
  assert.equal(eligibleForSultan.some((e) => e.ally.uid === 'hyp_genie'), true);

  state.players[1].locations[1].heroes.push({
    uid: 'h_carpet',
    defId: 'jf_f_carpet',
    name: 'Alfombra Mágica',
    type: 'hero',
    strength: 2,
    description: '',
    effectKey: 'carpet_must_defeat_first',
  });
  assert.equal(hasCarpetInRealm(state.players[1]), true);
  assert.equal(canTargetHeroForVanquish(state.players[1], aladdin), false);
  assert.equal(
    canTargetHeroForVanquish(
      state.players[1],
      state.players[1].locations[1].heroes.find((h) => h.uid === 'h_carpet')!
    ),
    true
  );

  // 4. Crushing Blow discards Ally <= 3 (blocks Hypnotized Genie strength 6), Treachery (-2 Power), Narrow Escape revives Hero
  const cbEligible = getCrushingBlowEligibleAllies(state.players[1]);
  assert.equal(cbEligible.some((e) => e.ally.uid === 'jf_guard_2'), true);
  assert.equal(cbEligible.some((e) => e.ally.uid === 'hyp_genie'), false);
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_cb',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'e_cb',
        defId: 'jf_f_crushing_blow',
        name: 'Golpe Aplastante',
        type: 'effect',
        description: '',
        effectKey: 'crushing_blow_discard_ally',
      },
    ],
  };
  state = resolveFateChoice(state, 'e_cb', 2, { targetAllyUid: 'jf_guard_2' });
  assert.equal(state.players[1].locations[2].allies.some((a) => a.uid === 'jf_guard_2'), false);

  state.players[1].power = 5;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_treach',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'e_treach',
        defId: 'jf_f_treachery',
        name: 'Traición',
        type: 'effect',
        description: '',
        effectKey: 'treachery_lose_power_2',
      },
    ],
  };
  state = resolveFateChoice(state, 'e_treach', 0);
  assert.equal(state.players[1].power, 3);

  // 5. Vanquishing Aladdin returns stolen Magic Lamp to Sultan's Palace, AND using Hypnotized Genie in Vanquish sends Genie to FATE discard (not Villain discard)!
  // First clear Carpet so Aladdin can be targeted
  state.players[1].locations[1].heroes = state.players[1].locations[1].heroes.filter(
    (h) => h.uid !== 'h_carpet'
  );
  // Move Hypnotized Genie to loc 0 to vanquish Aladdin
  const movedGenie = state.players[1].locations[2].allies.find((a) => a.uid === 'hyp_genie')!;
  state.players[1].locations[2].allies = [];
  state.players[1].locations[0].allies.push(movedGenie);
  state.activePlayerIndex = 1;
  state.phase = 'actions';
  state.pending = { type: 'vanquish_select', slotId: 'test_al_v', selectedAllyUids: [] };
  state = resolveVanquish(state, 0, 'h_aladdin', ['hyp_genie']);
  assert.equal(state.players[1].locations[0].items.some((i) => i.uid === 'lamp_st'), true);
  assert.equal(state.players[1].fateDiscard.some((c) => c.uid === 'orig_genie'), true);
  assert.equal(state.players[1].villainDiscard.some((c) => c.uid === 'hyp_genie'), false);

  // Narrow Escape revives Genie (Strength 6!) from fateDiscard back into Jafar's Realm
  state.activePlayerIndex = 0;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_ne',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'e_ne',
        defId: 'jf_f_narrow_escape',
        name: 'Escape por los Pelos',
        type: 'effect',
        description: '',
        effectKey: 'narrow_escape_revive_hero',
      },
    ],
  };
  state = resolveFateChoice(state, 'e_ne', 0, { reviveHeroUid: 'orig_genie' });
  assert.equal(state.players[1].locations[0].heroes.some((h) => h.uid === 'orig_genie'), true);

  // 6. AI Jafar completes a full turn cleanly without hanging!
  let aiState = createGame('prince_john', 'jafar', 'ai', 'cunning', 3399);
  aiState = moveVillain(aiState, 2);
  aiState = endTurn(aiState);
  assert.equal(aiState.activePlayerIndex, 1);
  let aiSteps = 0;
  while (aiState.status === 'playing' && aiState.activePlayerIndex === 1 && aiSteps < 25) {
    if (aiState.pending?.type === 'condition_prompt') {
      aiState = resolveConditionPrompt(aiState, false);
    } else {
      aiState = computeNextAiStep(aiState);
    }
    aiSteps++;
  }
  assert.ok(aiSteps > 1 && aiSteps < 25, `AI Jafar finished turn cleanly in ${aiSteps} steps`);
  assert.equal(aiState.activePlayerIndex, 0);
});

test('Official Úrsula Villain rules: 30/15 decks, starting Lock Token on The Palace, Change Form, Trident & King Triton tax, Binding Contracts defeat & Trident recovery, Cauldron, Crown, Divination, Opportunist, Grow Giant, Flotsam/Jetsam, Whirlpool, Poor Unfortunate Souls, Arrogance, Trickery & Start-of-Turn Victory', () => {
  let state = createGame('ursula', 'prince_john', 'local', 'normal', 2101);
  const ursula = state.players[0];

  // 1. Official 4 locations, 30 Villain cards, 15 Fate cards, Lock Token on The Palace (3)
  assert.equal(
    ursula.locations.map((l) => l.id).join(','),
    'ur_lair,ur_ship,ur_shore,ur_palace'
  );
  assert.equal(ursula.villainDeck.length + ursula.hand.length, 30);
  assert.equal(ursula.fateDeck.length, 15);
  assert.equal(ursula.locations[0].locked, false);
  assert.equal(ursula.locations[3].locked, true);
  assert.equal(getUrsulaLockLocationIndex(ursula), 3);

  // 2. Move to Eric's Ship (loc 1); Change Form moves Lock Token from The Palace (3) -> Ursula's Lair (0)
  state = moveVillain(state, 1);
  state.players[0].power = 15;
  state.players[0].hand.push({
    uid: 'cf_1',
    defId: 'ur_change_form',
    name: 'Cambiar de Forma',
    type: 'effect',
    cost: 2,
    description: '',
    effectKey: 'change_form',
  });
  state.pending = { type: 'play_card_select', slotId: 'ur_s_2' };
  state = selectCardToPlay(state, 'cf_1');
  assert.equal(state.pending?.type, 'change_form_select_lock');
  state = resolveChangeForm(state, 0);
  assert.equal(state.players[0].locations[0].locked, true);
  assert.equal(state.players[0].locations[3].locked, false);
  assert.equal(getUrsulaLockLocationIndex(state.players[0]), 0);

  // 3. Play Trident (cost 2) -> finds King Triton in Fate deck, plays him to The Palace (unlocked), attaches Trident to him
  state.players[0].hand.push({
    uid: 'trident_1',
    defId: 'ur_trident',
    name: 'Tridente',
    type: 'item',
    cost: 2,
    description: '',
    requiresLocation: true,
    effectKey: 'ursula_trident',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_trident' };
  state = resolvePlayCard(state, 'trident_1', 3);
  const tritonAtPalace = state.players[0].locations[3].heroes.find(
    (h) => h.defId === 'ur_f_triton'
  )!;
  assert.ok(tritonAtPalace, 'King Triton should be summoned to The Palace');
  assert.equal(
    tritonAtPalace.stolenItems?.some((i) => i.uid === 'trident_1'),
    true,
    'Trident should be attached to King Triton'
  );
  // King Triton adds +1 cost to Binding Contracts (2 -> 3) and Whirlpool (1 -> 2)
  assert.equal(getBindingContractCostForHero(tritonAtPalace), 3);
  assert.equal(getWhirlpoolCostForHero(tritonAtPalace), 2);
  // Ursula is NOT victory ready while Trident is held by King Triton
  assert.equal(isUrsulaVictoryReady(state.players[0]), false);

  // 4. Unlock Lair back via Change Form so we can lure King Triton to Ursula's Lair (loc 0)
  state.players[0].hand.push({
    uid: 'cf_2',
    defId: 'ur_change_form',
    name: 'Cambiar de Forma',
    type: 'effect',
    cost: 2,
    description: '',
    effectKey: 'change_form',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_cf2' };
  state = selectCardToPlay(state, 'cf_2');
  state = resolveChangeForm(state, 3);
  assert.equal(state.players[0].locations[0].locked, false);
  assert.equal(state.players[0].locations[3].locked, true);

  // Move King Triton onto The Shore (loc 2, unlocked) for testing Binding Contract + Whirlpool + Cauldron
  const movedTriton = state.players[0].locations[3].heroes.pop()!;
  state.players[0].locations[2].heroes.push(movedTriton);

  // Attach Binding Contract (Ursula's Lair, target 0) to King Triton (costs 3 Power due to King Triton's +1 tax!)
  const powerBeforeBC = state.players[0].power;
  state.players[0].hand.push({
    uid: 'bc_lair_1',
    defId: 'ur_bc_lair',
    name: 'Contrato Vinculante (Guarida de Úrsula)',
    type: 'item',
    cost: 2,
    description: '',
    effectKey: 'binding_contract_0',
  });
  const eligibleBC = getBindingContractEligibleHeroes(
    state.players[0],
    state.players[0].hand.find((c) => c.uid === 'bc_lair_1')!
  );
  assert.equal(eligibleBC.some((e) => e.hero.uid === movedTriton.uid && e.cost === 3), true);
  state.pending = { type: 'play_card_select', slotId: 'test_bc' };
  state = selectCardToPlay(state, 'bc_lair_1');
  assert.equal(state.pending?.type, 'binding_contract_select_hero');
  state = resolveBindingContract(state, 2, movedTriton.uid);
  assert.equal(state.players[0].power, powerBeforeBC - 3);
  assert.equal(countBindingContractsInRealm(state.players[0]), 1);

  // 5. Cauldron activation grants +2 Power per Binding Contract in Realm (1 contract -> +2 Power)
  state.players[0].locations[1].items.push({
    uid: 'cauldron_1',
    defId: 'ur_cauldron',
    name: 'Caldero',
    type: 'item',
    cost: 2,
    description: '',
    activatable: true,
    activateCost: 0,
    effectKey: 'ursula_cauldron_activate',
  });
  const powerBeforeCauldron = state.players[0].power;
  state.pending = { type: 'activate_select', slotId: 'test_cauldron' };
  state = resolveActivateCard(state, 1, 'cauldron_1');
  assert.equal(state.players[0].power, powerBeforeCauldron + 2);

  // 6. Whirlpool drags King Triton (cost 2 due to Triton tax) from The Shore (2) -> Ursula's Lair (0) -> defeats King Triton & drops Trident at Ursula's Lair!
  const powerBeforeWhirlpool = state.players[0].power;
  state.players[0].hand.push({
    uid: 'wp_1',
    defId: 'ur_whirlpool',
    name: 'Remolino',
    type: 'effect',
    cost: 1,
    description: '',
    effectKey: 'whirlpool',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_wp' };
  state = selectCardToPlay(state, 'wp_1');
  assert.equal(state.pending?.type, 'whirlpool_select_hero');
  state = resolveWhirlpool(state, 2, movedTriton.uid, 0);
  assert.equal(state.players[0].power, powerBeforeWhirlpool - 2);
  assert.equal(state.players[0].locations[0].heroes.length, 0, 'King Triton should be defeated by Binding Contract');
  assert.equal(
    state.players[0].locations[0].items.some((i) => i.uid === 'trident_1'),
    true,
    'Trident should land at Úrsula\'s Lair where King Triton was defeated'
  );
  assert.equal(state.players[0].fateDiscard.some((c) => c.uid === movedTriton.uid), true);

  // 7. Crown activation peeks top 2 Fate cards and supports swap_order
  state.players[0].locations[0].items.push({
    uid: 'crown_1',
    defId: 'ur_crown',
    name: 'Corona',
    type: 'item',
    cost: 2,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'ursula_crown_activate',
  });
  const top0 = state.players[0].fateDeck[0].uid;
  const top1 = state.players[0].fateDeck[1].uid;
  state.pending = { type: 'activate_select', slotId: 'test_crown' };
  state = resolveActivateCard(state, 0, 'crown_1');
  assert.equal(state.pending?.type, 'crown_activate_fate');
  state = resolveCrownActivateFate(state, 'swap_order');
  assert.equal(state.players[0].fateDeck[0].uid, top1);
  assert.equal(state.players[0].fateDeck[1].uid, top0);

  // 8. Divination reveals until finding a Binding Contract & puts it in hand; Opportunist recovers an Item/Effect from discard
  state.players[0].villainDeck = [
    {
      uid: 'div_eff',
      defId: 'ur_whirlpool',
      name: 'Remolino',
      type: 'effect',
      cost: 1,
      description: '',
      effectKey: 'whirlpool',
    },
    {
      uid: 'div_bc',
      defId: 'ur_bc_shore',
      name: 'Contrato Vinculante (La Costa)',
      type: 'item',
      cost: 2,
      description: '',
      effectKey: 'binding_contract_2',
    },
    ...state.players[0].villainDeck,
  ];
  state.players[0].hand.push({
    uid: 'div_1',
    defId: 'ur_divination',
    name: 'Adivinación',
    type: 'effect',
    cost: 1,
    description: '',
    effectKey: 'divination',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_div' };
  state = selectCardToPlay(state, 'div_1');
  assert.equal(state.players[0].hand.some((c) => c.uid === 'div_bc'), true);
  assert.equal(state.players[0].villainDiscard.some((c) => c.uid === 'div_eff'), true);

  state.players[0].hand.push({
    uid: 'opp_1',
    defId: 'ur_opportunist',
    name: 'Oportunista',
    type: 'effect',
    cost: 1,
    description: '',
    effectKey: 'opportunist',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_opp' };
  state = selectCardToPlay(state, 'opp_1');
  assert.equal(state.pending?.type, 'opportunist_recover_card');
  state = resolveOpportunistRecover(state, 'div_eff');
  assert.equal(state.players[0].hand.some((c) => c.uid === 'div_eff'), true);

  // 9. Grow Giant performs an uncovered action at an adjacent location (Ursula at loc 1 -> uses +2 Power at loc 0)
  const powerBeforeGG = state.players[0].power;
  state.players[0].hand.push({
    uid: 'gg_1',
    defId: 'ur_grow_giant',
    name: 'Crecer Gigante',
    type: 'effect',
    cost: 1,
    description: '',
    effectKey: 'grow_giant',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_gg' };
  state = selectCardToPlay(state, 'gg_1');
  assert.equal(state.pending?.type, 'grow_giant_select_action');
  const lairGainSlot = state.players[0].locations[0].actions.find((a) => a.type === 'gain_power')!;
  state = resolveGrowGiantAction(state, 0, lairGainSlot.id);
  assert.equal(state.players[0].power, powerBeforeGG - 1 + (lairGainSlot.amount ?? 2));

  // 10. Flotsam/Jetsam activation + Poor Unfortunate Souls move Heroes along unlocked locations
  state.players[0].locations[1].allies.push({
    uid: 'flotsam_1',
    defId: 'ur_flotsam',
    name: 'Flotsam',
    type: 'ally',
    cost: 2,
    strength: 0,
    description: '',
    activatable: true,
    activateCost: 0,
    effectKey: 'flotsam_jetsam_activate',
  });
  state.players[0].locations[1].heroes.push({
    uid: 'h_flounder_mv',
    defId: 'ur_f_flounder',
    name: 'Flounder',
    type: 'hero',
    strength: 2,
    description: '',
    effectKey: 'flounder_shuffle_discard',
  });
  state.pending = { type: 'activate_select', slotId: 'test_flotsam' };
  state = resolveActivateCard(state, 1, 'flotsam_1');
  assert.equal(state.pending?.type, 'flotsam_jetsam_move_hero');
  state = resolveFlotsamJetsamMove(state, 'h_flounder_mv', 2);
  assert.equal(state.players[0].locations[2].heroes.some((h) => h.uid === 'h_flounder_mv'), true);

  state.players[0].hand.push({
    uid: 'pus_1',
    defId: 'ur_poor_souls',
    name: 'Pobres Almas en Desgracia',
    type: 'effect',
    cost: 2,
    description: '',
    effectKey: 'poor_unfortunate_souls',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_pus' };
  state = selectCardToPlay(state, 'pus_1');
  assert.equal(state.pending?.type, 'poor_souls_move_heroes');
  state = resolvePoorUnfortunateSoulsStep(state, { heroUid: 'h_flounder_mv', toLocIdx: 1 });
  assert.equal(state.players[0].locations[1].heroes.some((h) => h.uid === 'h_flounder_mv'), true);

  // 11. Start-of-Turn Victory: Trident AND Crown are at Ursula's Lair (loc 0), does NOT win mid-turn, wins at start of Ursula's next turn!
  assert.equal(isUrsulaVictoryReady(state.players[0]), true);
  assert.equal(state.status, 'playing');
  state = endTurn(state); // passes to Prince John (player 1)
  state = confirmLocalHandoff(state);
  assert.equal(state.status, 'playing');

  // Also test Arrogance (opponent defeats Hero >= 4 -> draw 3, discard 3) & Trickery (opponent has >= 3 Allies -> Fate opponent)
  state.players[0].hand = [
    {
      uid: 'arr_1',
      defId: 'ur_arrogance',
      name: 'Arrogancia',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_arrogance',
    },
    {
      uid: 'trk_1',
      defId: 'ur_trickery',
      name: 'Engaño',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_trickery',
    },
  ];
  state = moveVillain(state, 1); // PJ's turn
  state.players[1].locations[1].allies.push(
    { uid: 'pj_a1', defId: 'pj_rhino', name: 'Guardias Rinoceronte', type: 'ally', cost: 3, strength: 4, description: '' },
    { uid: 'pj_a2', defId: 'pj_nutsy', name: 'Nutsy', type: 'ally', cost: 2, strength: 2, description: '' },
    { uid: 'pj_a3', defId: 'pj_trigger', name: 'Trigger', type: 'ally', cost: 2, strength: 2, description: '' }
  );
  state.players[1].locations[1].heroes.push({
    uid: 'pj_rh_5',
    defId: 'pj_f_robin',
    name: 'Robin Hood',
    type: 'hero',
    strength: 5,
    description: '',
  });
  state.pending = { type: 'vanquish_select', slotId: 'test_pj_arr', selectedAllyUids: [] };
  state = resolveVanquish(state, 1, 'pj_rh_5', ['pj_a1', 'pj_a2']);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'arrogance');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'tyranny_discard_three');
  const discardIds = state.players[0].hand.slice(0, 3).map((c) => c.uid);
  state = resolveTyrannyDiscardThree(state, discardIds);
  assert.equal(state.pending, null);

  // Now PJ ends turn -> Start of Ursula's turn -> Ursula WINS!
  state = endTurn(state);
  assert.equal(state.status, 'gameover');
  assert.equal(state.winnerIndex, 0);
});

test('Official Úrsula Fate rules & AI turn: Ariel steal+block, Eric, Max+Dinglehopper, Scuttle, Sebastian steal contract, Grimsby lock swap, Flounder shuffle discard, Snarfblat +3 cost, Return to Form & AI full turn', () => {
  let state = createGame('prince_john', 'ursula', 'ai', 'cunning', 2202);
  const ursula = state.players[1];

  // Setup Ursula with Crown at loc 0, power 6, an item in discard, and a Hero with Binding Contract at loc 1
  ursula.power = 6;
  ursula.currentLocation = 1;
  ursula.locations[0].items.push({
    uid: 'ur_cr_st',
    defId: 'ur_crown',
    name: 'Corona',
    type: 'item',
    cost: 2,
    description: '',
    activatable: true,
    activateCost: 1,
    effectKey: 'ursula_crown_activate',
  });
  ursula.locations[1].heroes.push({
    uid: 'h_victim',
    defId: 'ur_f_eric',
    name: 'Eric',
    type: 'hero',
    strength: 4,
    description: '',
    effectKey: 'eric_move_hero',
    bindingContracts: [
      {
        uid: 'bc_stolen',
        defId: 'ur_bc_lair',
        name: 'Contrato Vinculante (Guarida de Úrsula)',
        type: 'item',
        cost: 2,
        description: '',
        effectKey: 'binding_contract_0',
      },
    ],
  });
  ursula.villainDiscard.push({
    uid: 'vd_1',
    defId: 'ur_whirlpool',
    name: 'Remolino',
    type: 'effect',
    cost: 1,
    description: '',
    effectKey: 'whirlpool',
  });
  ursula.fateDiscard.push(
    {
      uid: 'fd_snarf',
      defId: 'ur_f_snarfblat',
      name: 'Chisme',
      type: 'item',
      description: '',
      effectKey: 'snarfblat_attach',
    },
    {
      uid: 'fd_flounder',
      defId: 'ur_f_flounder',
      name: 'Flounder',
      type: 'hero',
      strength: 2,
      description: '',
      effectKey: 'flounder_shuffle_discard',
    }
  );

  // Move Prince John so we can resolve Fate choices against Ursula (player 1)
  state = moveVillain(state, 2);

  // 1. Ariel pulls Crown from loc 0 to loc 2 AND blocks Move Item/Ally
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_ariel',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_ariel',
        defId: 'ur_f_ariel',
        name: 'Ariel',
        type: 'hero',
        strength: 4,
        description: '',
        effectKey: 'ariel_steal_and_block',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_ariel', 2, {
    arielMoveItem: { fromLocIdx: 0, itemUid: 'ur_cr_st' },
  });
  assert.equal(state.players[1].locations[2].items.some((i) => i.uid === 'ur_cr_st'), true);
  assert.equal(hasArielBlockingMove(state.players[1]), true);

  // 2. Dinglehopper attaches to Ariel at loc 2; Max played at Ursula's location (1) forces Ursula to move to loc 2 and lose 1 Power from Dinglehopper!
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_ding',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'it_ding',
        defId: 'ur_f_dinglehopper',
        name: 'Cachivache',
        type: 'item',
        description: '',
        effectKey: 'dinglehopper_attach',
      },
    ],
  };
  state = resolveFateChoice(state, 'it_ding', 2, { targetHeroUid: 'h_ariel' });
  const powerBeforeMax = state.players[1].power;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_max',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_max',
        defId: 'ur_f_max',
        name: 'Max',
        type: 'hero',
        strength: 2,
        description: '',
        effectKey: 'max_move_ursula',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_max', 1, { moveVillainToLocIdx: 2 });
  assert.equal(state.players[1].currentLocation, 2);
  assert.equal(state.players[1].power, powerBeforeMax - 1);

  // 3. Scuttle attaches Snarfblat from Fate discard -> raises Scuttle's Binding Contract cost from 2 to 5 (+3)
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_scuttle',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_scuttle',
        defId: 'ur_f_scuttle',
        name: 'Scuttle',
        type: 'hero',
        strength: 2,
        description: '',
        effectKey: 'scuttle_attach_discard_item',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_scuttle', 2, { scuttleFateItemUid: 'fd_snarf' });
  const scuttle = state.players[1].locations[2].heroes.find((h) => h.uid === 'h_scuttle')!;
  assert.equal(scuttle.attachedItems?.some((i) => i.uid === 'fd_snarf'), true);
  assert.equal(getBindingContractCostForHero(scuttle), 5);

  // 4. Sebastian steals Binding Contract from h_victim onto Sebastian
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_seb',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_seb',
        defId: 'ur_f_sebastian',
        name: 'Sebastián',
        type: 'hero',
        strength: 2,
        description: '',
        effectKey: 'sebastian_steal_contract',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_seb', 2, {
    sebastianContractRef: { fromLocIdx: 1, fromHeroUid: 'h_victim', contractUid: 'bc_stolen' },
  });
  const sebastian = state.players[1].locations[2].heroes.find((h) => h.uid === 'h_seb')!;
  assert.equal(sebastian.bindingContracts?.some((c) => c.uid === 'bc_stolen'), true);
  assert.equal(
    state.players[1].locations[1].heroes.find((h) => h.uid === 'h_victim')?.bindingContracts?.length ?? 0,
    0
  );

  // 5. Grimsby moves Lock Token from The Palace (3) -> Ursula's Lair (0)
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_grim',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_grim',
        defId: 'ur_f_grimsby',
        name: 'Grimsby',
        type: 'hero',
        strength: 3,
        description: '',
        effectKey: 'grimsby_move_lock',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_grim', 1, { lockTargetLocIdx: 0 });
  assert.equal(state.players[1].locations[0].locked, true);
  assert.equal(state.players[1].locations[3].locked, false);

  // 6. Flounder shuffles Ursula's Villain discard back into her Villain deck
  const deckBeforeFlounder = state.players[1].villainDeck.length;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_flounder',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'h_flounder_2',
        defId: 'ur_f_flounder',
        name: 'Flounder',
        type: 'hero',
        strength: 2,
        description: '',
        effectKey: 'flounder_shuffle_discard',
      },
    ],
  };
  state = resolveFateChoice(state, 'h_flounder_2', 1, { shuffleVillainDiscard: true });
  assert.equal(state.players[1].villainDiscard.length, 0);
  assert.equal(state.players[1].villainDeck.length, deckBeforeFlounder + 1);

  // 7. Return to Form revives Hero <= 4 (fd_flounder) to Ursula's current location (loc 2)
  state.players[1].locations[0].locked = false;
  state.players[1].locations[3].locked = true;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_rtf',
    targetPlayerIndex: 1,
    revealedCards: [
      {
        uid: 'e_rtf',
        defId: 'ur_f_return_to_form',
        name: 'Volver a la Forma',
        type: 'effect',
        description: '',
        effectKey: 'return_to_form_revive',
      },
    ],
  };
  state = resolveFateChoice(state, 'e_rtf', 2, { reviveHeroUid: 'fd_flounder' });
  assert.equal(state.players[1].locations[2].heroes.some((h) => h.uid === 'fd_flounder'), true);

  // 8. AI Ursula completes a full turn cleanly without hanging!
  let aiState = createGame('prince_john', 'ursula', 'ai', 'cunning', 4499);
  aiState = moveVillain(aiState, 2);
  aiState = endTurn(aiState);
  assert.equal(aiState.activePlayerIndex, 1);
  let aiSteps = 0;
  while (aiState.status === 'playing' && aiState.activePlayerIndex === 1 && aiSteps < 25) {
    if (aiState.pending?.type === 'condition_prompt') {
      aiState = resolveConditionPrompt(aiState, false);
    } else {
      aiState = computeNextAiStep(aiState);
    }
    aiSteps++;
  }
  assert.ok(aiSteps > 1 && aiSteps < 25, `AI Úrsula finished turn cleanly in ${aiSteps} steps`);
  assert.equal(aiState.activePlayerIndex, 0);
});

test('Official Hades Villain rules: 30/15 deck counts, Titans only in Underworld, Panic discount, Titan arrival abilities (Arges/Pyros/Stratos/Lythos/Hydros), Zeus trap-before-ability, Hercules block, Mortality Potion, Hydra return, Nessus +2 Power, Cerberus adjacent vanquish, Pain escort, Chariot ride + action, Achilles Heel, Rumble, Planets Align, I Rule, Eye of the Fates, Ruthless/Rage Conditions, and Start-of-Turn Victory', () => {
  let state = createGame('hades', 'prince_john', 'local', 'normal', 7701);
  const hades = state.players[0];

  // 1. Official deck counts: 30 Villain cards (4 in hand + 26 in deck) & 15 Fate cards
  assert.equal(hades.hand.length + hades.villainDeck.length, 30);
  assert.equal(hades.fateDeck.length, 15);
  assert.equal(hades.locations.length, 4);
  assert.equal(hades.locations[0].id, 'hd_underworld');
  assert.equal(hades.locations[3].id, 'hd_olympus');

  // 2. Panic gives -1 cost for Items/Allies/Titans while Hades is at Panic's location (loc 0)
  state.players[1].hand = [];
  hades.power = 15;
  hades.locations[0].allies.push({
    uid: 'hd_panic_1',
    defId: 'hd_panic',
    name: 'Pánico',
    type: 'ally',
    cost: 1,
    strength: 2,
    description: '',
    effectKey: 'panic_discount',
  });
  const argesCard = {
    uid: 't_arges',
    defId: 'hd_arges',
    name: 'Arges',
    type: 'titan' as const,
    cost: 2,
    strength: 3,
    description: '',
    requiresLocation: true,
    effectKey: 'titan_arges',
  };
  hades.hand.push(argesCard);
  hades.currentLocation = 1;
  state = moveVillain(state, 0); // Hades moves to Panic's location (The Underworld) and enters actions phase
  assert.equal(state.phase, 'actions');
  assert.equal(getEffectiveCardCost(state.players[0], argesCard), 1); // 2 - 1 from Panic!

  // Titans may ONLY be played to The Underworld (loc 0); attempting loc 1 does not place them there
  const powerBeforeArges = state.players[0].power;
  state.pending = { type: 'play_card_select', slotId: 'hd_play_test_1' };
  state = resolvePlayCard(state, 't_arges', 1); // rejected (not Underworld)
  assert.equal(state.players[0].locations[1].allies.some((a) => a.uid === 't_arges'), false);
  // Playing Arges to Underworld (loc 0) succeeds at Panic's discounted cost (1)
  state = resolvePlayCard(state, 't_arges', 0);
  assert.equal(state.players[0].locations[0].allies.some((a) => a.uid === 't_arges'), true);
  assert.equal(state.players[0].power, powerBeforeArges - 1);

  // 3. Moving Arges to loc 1 triggers Arges's ability: +1 Power!
  const powerBeforeArgesMove = state.players[0].power;
  state.pending = { type: 'move_ally_item', slotId: 'hd_mv_1' };
  state = resolveMoveAllyOrItem(state, 0, 't_arges', 1);
  assert.equal(state.players[0].locations[1].allies.some((a) => a.uid === 't_arges'), true);
  assert.equal(state.players[0].power, powerBeforeArgesMove + 1);

  // 4. Moving a Titan to Zeus's location traps it BEFORE its arrival ability triggers!
  state.players[0].locations[2].heroes.push({
    uid: 'f_zeus_1',
    defId: 'hd_f_zeus',
    name: 'Zeus',
    type: 'hero',
    strength: 6,
    description: '',
    effectKey: 'zeus_trap_titan',
  });
  const powerBeforeZeusMove = state.players[0].power;
  state.pending = { type: 'move_ally_item', slotId: 'hd_mv_2' };
  state = resolveMoveAllyOrItem(state, 1, 't_arges', 2);
  const trappedArges = state.players[0].locations[2].allies.find((a) => a.uid === 't_arges')!;
  assert.equal(trappedArges.trapped, true);
  assert.equal(state.players[0].power, powerBeforeZeusMove); // Arges did NOT gain +1 Power because Zeus trapped him first!
  assert.equal(canMoveAllyCard(state.players[0].locations[2], trappedArges), false);

  // 5. Pyros moving to loc 1 (no Zeus) -> untraps a trapped Titan at loc 1!
  state.players[0].locations[0].allies.push({
    uid: 't_pyros',
    defId: 'hd_pyros',
    name: 'Pyros',
    type: 'titan',
    cost: 3,
    strength: 3,
    description: '',
    effectKey: 'titan_pyros',
  });
  state.players[0].locations[1].allies.push({
    uid: 't_hydros',
    defId: 'hd_hydros',
    name: 'Hydros',
    type: 'titan',
    cost: 4,
    strength: 4,
    trapped: true,
    description: '',
    effectKey: 'titan_hydros',
  });
  state.pending = { type: 'move_ally_item', slotId: 'hd_mv_pyros' };
  state = resolveMoveAllyOrItem(state, 0, 't_pyros', 1);
  assert.equal(state.pending?.type, 'titan_pyros_untrap');
  state = resolvePyrosUntrap(state, 't_hydros');
  assert.equal(state.players[0].locations[1].allies.find((a) => a.uid === 't_hydros')?.trapped, false);

  // 6. Hydros reduces Heroes at his location by -1 Strength!
  state.players[0].locations[1].heroes.push({
    uid: 'f_meg_1',
    defId: 'hd_f_megara',
    name: 'Megara',
    type: 'hero',
    strength: 3,
    description: '',
    effectKey: 'megara_move_hero',
  });
  assert.equal(
    getHeroEffectiveStrength(
      state.players[0].locations[1],
      state.players[0].locations[1].heroes[0],
      state.players[0]
    ),
    2 // 3 - 1 from Hydros
  );

  // 7. Stratos moves to loc 1 -> optional Hero move to adjacent loc!
  state.players[0].locations[0].allies.push({
    uid: 't_stratos',
    defId: 'hd_stratos',
    name: 'Stratos',
    type: 'titan',
    cost: 4,
    strength: 4,
    description: '',
    effectKey: 'titan_stratos',
  });
  state.pending = { type: 'move_ally_item', slotId: 'hd_mv_stratos' };
  state = resolveMoveAllyOrItem(state, 0, 't_stratos', 1);
  assert.equal(state.pending?.type, 'titan_stratos_move_hero');
  state = resolveStratosMoveHero(state, 'f_meg_1', 0);
  assert.equal(state.players[0].locations[0].heroes.some((h) => h.uid === 'f_meg_1'), true);

  // 8. Hercules blocks Titans from leaving his location
  state.players[0].locations[1].heroes.push({
    uid: 'f_herc_1',
    defId: 'hd_f_hercules',
    name: 'Hércules',
    type: 'hero',
    strength: 6,
    description: '',
    effectKey: 'hercules_block_titans',
  });
  const pyrosAtLoc1 = state.players[0].locations[1].allies.find((a) => a.uid === 't_pyros')!;
  assert.equal(canMoveAllyCard(state.players[0].locations[1], pyrosAtLoc1), false);

  // 9. Mortality Potion + Achilles' Heel + Lythos optional Vanquish:
  // Attach Mortality Potion to Hercules (so Titans used to vanquish him are NOT discarded!),
  // play Achilles' Heel (-2 temp Strength: 6 - 1 Hydros - 2 Heel = 3!),
  // then move Lythos (Strength 5) from loc 0 -> loc 1 -> triggers Lythos optional Vanquish -> defeats Hercules & keeps Lythos!
  state.players[0].power = 15;
  state.players[0].hand.push(
    {
      uid: 'hd_mp_1',
      defId: 'hd_mortality_potion',
      name: 'Poción de Mortalidad',
      type: 'item',
      cost: 2,
      description: '',
      effectKey: 'mortality_potion',
    },
    {
      uid: 'hd_ah_1',
      defId: 'hd_achilles_heel',
      name: 'Talón de Aquiles',
      type: 'effect',
      cost: 1,
      description: '',
      effectKey: 'achilles_heel',
    }
  );
  state.pending = { type: 'play_card_select', slotId: 'hd_mp_slot' };
  state = selectCardToPlay(state, 'hd_mp_1');
  assert.equal(state.pending?.type, 'mortality_potion_select_hero');
  state = resolveMortalityPotion(state, 1, 'f_herc_1');
  assert.equal(state.players[0].locations[1].heroes[0].mortalityPotions?.length, 1);

  state.pending = { type: 'play_card_select', slotId: 'hd_ah_slot' };
  state = selectCardToPlay(state, 'hd_ah_1');
  assert.equal(state.pending?.type, 'achilles_heel_select_hero');
  state = resolveAchillesHeel(state, 1, 'f_herc_1');
  assert.equal(
    getHeroEffectiveStrength(
      state.players[0].locations[1],
      state.players[0].locations[1].heroes[0],
      state.players[0]
    ),
    3 // 6 - 1 Hydros - 2 Achilles' Heel
  );

  state.players[0].locations[0].allies.push({
    uid: 't_lythos',
    defId: 'hd_lythos',
    name: 'Lythos',
    type: 'titan',
    cost: 4,
    strength: 5,
    description: '',
    effectKey: 'titan_lythos',
  });
  state.pending = { type: 'move_ally_item', slotId: 'hd_mv_lythos' };
  state = resolveMoveAllyOrItem(state, 0, 't_lythos', 1);
  assert.equal(state.pending?.type, 'vanquish_select');
  if (state.pending?.type === 'vanquish_select') {
    assert.equal(state.pending.requiredAllyUid, 't_lythos');
    assert.equal(state.pending.isOptionalBonus, true);
  }
  state = resolveVanquish(state, 1, 'f_herc_1', ['t_lythos']);
  // Hercules defeated, Mortality Potion discarded, and Lythos SURVIVED at loc 1!
  assert.equal(state.players[0].locations[1].heroes.length, 0);
  assert.equal(state.players[0].locations[1].allies.some((a) => a.uid === 't_lythos'), true);
  assert.equal(state.players[0].villainDiscard.some((c) => c.uid === 'hd_mp_1'), true);

  // 10. Nessus (+2 Power when defeating Hero Strength <= 3) + Hydra (returns to hand) + Cerberus (adjacent vanquish)
  state.players[0].locations[0].allies.push(
    {
      uid: 'a_nessus',
      defId: 'hd_nessus',
      name: 'Neso',
      type: 'ally',
      cost: 2,
      strength: 2,
      description: '',
      effectKey: 'nessus_bounty',
    },
    {
      uid: 'a_hydra',
      defId: 'hd_hydra',
      name: 'Hidra',
      type: 'ally',
      cost: 2,
      strength: 3,
      description: '',
      effectKey: 'hydra_return_hand',
    }
  );
  state.players[0].locations[1].allies.push({
    uid: 'a_cerberus',
    defId: 'hd_cerberus',
    name: 'Cerbero',
    type: 'ally',
    cost: 3,
    strength: 4,
    description: '',
    effectKey: 'cerberus_adjacent',
  });
  const eligMeg = getEligibleAlliesForHero(
    state.players[0],
    0,
    state.players[0].locations[0].heroes[0]
  );
  assert.equal(eligMeg.some((e) => e.ally.uid === 'a_cerberus' && e.isAdjacent), true);
  const powerBeforeNessus = state.players[0].power;
  state.pending = { type: 'vanquish_select', slotId: 'hd_v_nessus', selectedAllyUids: [] };
  state = resolveVanquish(state, 0, 'f_meg_1', ['a_nessus', 'a_hydra'], true);
  assert.equal(state.players[0].power, powerBeforeNessus + 2); // Nessus bonus on Strength 3 Megara!
  assert.equal(state.players[0].hand.some((c) => c.uid === 'a_hydra'), true); // Hydra returned to hand!

  // 11. Pain escorts Hero from fromLoc -> toLoc
  state.players[0].locations[0].heroes.push({
    uid: 'f_phil_pain',
    defId: 'hd_f_phil',
    name: 'Fil',
    type: 'hero',
    strength: 2,
    description: '',
    effectKey: 'phil_hercules_buff',
  });
  state.players[0].locations[0].allies.push({
    uid: 'a_pain',
    defId: 'hd_pain',
    name: 'Pena',
    type: 'ally',
    cost: 1,
    strength: 1,
    description: '',
    effectKey: 'pain_escort_hero',
  });
  state.pending = { type: 'move_ally_item', slotId: 'hd_mv_pain' };
  state = resolveMoveAllyOrItem(state, 0, 'a_pain', 1);
  assert.equal(state.pending?.type, 'pain_move_hero');
  state = resolvePainMoveHero(state, 'f_phil_pain');
  assert.equal(state.players[0].locations[1].heroes.some((h) => h.uid === 'f_phil_pain'), true);

  // 12. Planets Align (pay 1 Power to untrap 1 trapped Titan: Arges at loc 2)
  state.players[0].hand.push({
    uid: 'e_planets',
    defId: 'hd_planets_align',
    name: 'Alineación Planetaria',
    type: 'effect',
    cost: 1,
    variableCost: true,
    description: '',
    effectKey: 'planets_align',
  });
  const powerBeforePlanets = state.players[0].power;
  state.pending = { type: 'play_card_select', slotId: 'hd_pl_slot' };
  state = selectCardToPlay(state, 'e_planets');
  assert.equal(state.pending?.type, 'planets_align_select');
  state = resolvePlanetsAlign(state, ['t_arges']);
  assert.equal(state.players[0].power, powerBeforePlanets - 1);
  assert.equal(state.players[0].locations[2].allies.find((a) => a.uid === 't_arges')?.trapped, false);

  // 13. Get Ready to Rumble (cost 5 to move Pyros 2 spaces: loc 1 -> loc 3 Mount Olympus!)
  state.players[0].power = 10;
  state.players[0].hand.push({
    uid: 'e_rumble',
    defId: 'hd_get_ready_rumble',
    name: '¡Prepárense para la Lucha!',
    type: 'effect',
    cost: 2,
    variableCost: true,
    description: '',
    effectKey: 'get_ready_rumble',
  });
  state.pending = { type: 'play_card_select', slotId: 'hd_rmb_slot' };
  state = selectCardToPlay(state, 'e_rumble');
  assert.equal(state.pending?.type, 'get_ready_rumble_select');
  state = resolveGetReadyRumble(state, 1, 't_pyros', 3);
  assert.equal(state.players[0].power, 5); // Paid 5 for 2 spaces
  assert.equal(state.players[0].locations[3].allies.some((a) => a.uid === 't_pyros'), true);

  // 14. I Rule! (+1 Power per Ally/Titan in discard) & Eye of the Fates (reveal until Ally/Titan -> hand)
  const discardAllyCount = state.players[0].villainDiscard.filter(
    (c) => c.type === 'ally' || c.type === 'titan'
  ).length;
  assert.ok(discardAllyCount >= 1);
  state.players[0].hand.push({
    uid: 'e_irule',
    defId: 'hd_i_rule',
    name: '¡Yo Mando!',
    type: 'effect',
    cost: 0,
    description: '',
    effectKey: 'i_rule',
  });
  const powerBeforeRule = state.players[0].power;
  state.pending = { type: 'play_card_select', slotId: 'hd_irule_slot' };
  state = selectCardToPlay(state, 'e_irule');
  assert.equal(state.players[0].power, powerBeforeRule + discardAllyCount);

  state.players[0].villainDeck = [
    {
      uid: 'deck_eff',
      defId: 'hd_achilles_heel',
      name: 'Talón de Aquiles',
      type: 'effect',
      cost: 1,
      description: '',
    },
    {
      uid: 'deck_titan',
      defId: 'hd_arges',
      name: 'Arges',
      type: 'titan',
      cost: 2,
      strength: 3,
      description: '',
    },
    ...state.players[0].villainDeck,
  ];
  state.players[0].hand.push({
    uid: 'e_eye',
    defId: 'hd_eye_of_fates',
    name: 'Ojo de las Moiras',
    type: 'effect',
    cost: 2,
    description: '',
    effectKey: 'eye_of_fates',
  });
  state.pending = { type: 'play_card_select', slotId: 'hd_eye_slot' };
  state = selectCardToPlay(state, 'e_eye');
  assert.equal(state.players[0].hand.some((c) => c.uid === 'deck_titan'), true);
  assert.equal(state.players[0].villainDiscard.some((c) => c.uid === 'deck_eff'), true);

  // 15. Chariot: once per turn move Hades + Chariot to another location & take 1 non-Fate action!
  state.players[0].locations[0].items.push({
    uid: 'i_chariot',
    defId: 'hd_chariot',
    name: 'Carruaje',
    type: 'item',
    cost: 3,
    description: '',
    effectKey: 'chariot_ride',
  });
  assert.equal(canUseChariot(state), true);
  state = openChariotMove(state);
  assert.equal(state.pending?.type, 'chariot_select_move');
  state = resolveChariotMove(state, 3); // Move to Mount Olympus (uncovered Gain Power!)
  assert.equal(state.players[0].currentLocation, 3);
  assert.equal(state.players[0].locations[3].items.some((i) => i.uid === 'i_chariot'), true);
  assert.equal(state.pending?.type, 'chariot_select_action');
  const gainSlot = state.players[0].locations[3].actions.find((a) => a.type === 'gain_power')!;
  const powerBeforeChariotAct = state.players[0].power;
  state = resolveChariotAction(state, gainSlot.id);
  assert.equal(state.players[0].power, powerBeforeChariotAct + (gainSlot.amount ?? 0));
  assert.equal(canUseChariot(state), false); // Once per turn!

  // 16. Ruthless (opponent has 3 Allies -> play Titan free to Underworld) & Rage (opponent defeats Hero >= 4 -> move Hero)
  state.players[0].hand = [
    {
      uid: 'cond_ruth',
      defId: 'hd_ruthless',
      name: 'Sin Piedad',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_ruthless',
    },
    {
      uid: 'cond_rage',
      defId: 'hd_rage',
      name: 'Furia',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_rage',
    },
    {
      uid: 'free_titan',
      defId: 'hd_arges',
      name: 'Arges',
      type: 'titan',
      cost: 2,
      strength: 3,
      description: '',
      requiresLocation: true,
      effectKey: 'titan_arges',
    },
  ];
  state = endTurn(state);
  state = confirmLocalHandoff(state); // PJ turn
  state.players[1].power = 10;
  state.players[1].locations[0].allies.push(
    { uid: 'pj_a1', defId: 'pj_nutsy', name: 'Nutsy', type: 'ally', cost: 2, strength: 2, description: '' },
    { uid: 'pj_a2', defId: 'pj_trigger', name: 'Trigger', type: 'ally', cost: 2, strength: 2, description: '' }
  );
  state.players[1].hand.push({
    uid: 'pj_a3',
    defId: 'pj_rhino',
    name: 'Guardias Rinoceronte',
    type: 'ally',
    cost: 3,
    strength: 4,
    description: '',
    requiresLocation: true,
  });
  state = moveVillain(state, 1);
  state.pending = { type: 'play_card_select', slotId: 'pj_p3' };
  state = resolvePlayCard(state, 'pj_a3', 1);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'ruthless');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'cowardice_pick_ally');
  state = resolveCowardiceAlly(state, 'free_titan', 0);
  assert.equal(state.players[0].locations[0].allies.some((a) => a.uid === 'free_titan'), true);

  // PJ defeats a Strength 5 Hero -> Rage triggers for Hades!
  state.players[1].locations[1].heroes.push({
    uid: 'pj_robin_5',
    defId: 'pj_f_robin',
    name: 'Robin Hood',
    type: 'hero',
    strength: 5,
    description: '',
  });
  state.players[1].locations[1].allies.push({
    uid: 'pj_extra_a',
    defId: 'pj_nutsy',
    name: 'Nutsy',
    type: 'ally',
    cost: 2,
    strength: 2,
    description: '',
  });
  state.pending = { type: 'vanquish_select', slotId: 'pj_v5', selectedAllyUids: [] };
  state = resolveVanquish(state, 1, 'pj_robin_5', ['pj_a3', 'pj_extra_a']);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'rage');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'rage_move_hero');
  state = resolveRageMoveHero(state, 1, 'f_phil_pain', 0);
  assert.equal(state.players[0].locations[0].heroes.some((h) => h.uid === 'f_phil_pain'), true);

  // 17. Start-of-Turn Victory: 3 Titans at Mount Olympus — fails if 1 is trapped, wins when all 3 are untrapped!
  state.players[0].locations[3].allies = [
    { uid: 'v_t1', defId: 'hd_arges', name: 'Arges', type: 'titan', cost: 2, strength: 3, description: '' },
    { uid: 'v_t2', defId: 'hd_pyros', name: 'Pyros', type: 'titan', cost: 3, strength: 3, description: '' },
    { uid: 'v_t3', defId: 'hd_lythos', name: 'Lythos', type: 'titan', cost: 4, strength: 5, trapped: true, description: '' },
  ];
  assert.equal(countUntrappedTitansAtOlympus(state.players[0]), 2);
  assert.equal(isHadesVictoryReady(state.players[0]), false);
  // Now untrap the 3rd Titan and end PJ's turn -> Hades starts turn and WINS!
  state.players[0].locations[3].allies[2].trapped = false;
  assert.equal(isHadesVictoryReady(state.players[0]), true);
  state = endTurn(state);
  assert.equal(state.status, 'gameover');
  assert.equal(state.winnerIndex, 0);
});

test('Official Hades Fate rules & AI turn: Phil +1 mutual buff, Hera trap, Pegasus push, Megara blocked by Hydros, Hermes summon/move Zeus, Medallion +2, Lightning Bolt trap all, The Gospel Truth excludes Titans, Go the Distance ignores Hero/Titan abilities, and AI Hades full turn', () => {
  let state = createGame('prince_john', 'hades', 'ai', 'cunning', 8802);
  const hades = state.players[1];

  // Seed Hades' Realm with Titans, an Ally, an Item, and a Hero
  hades.locations[1].allies.push(
    { uid: 'ht_arges', defId: 'hd_arges', name: 'Arges', type: 'titan', cost: 2, strength: 3, description: '', effectKey: 'titan_arges' },
    { uid: 'ht_hydros', defId: 'hd_hydros', name: 'Hydros', type: 'titan', cost: 4, strength: 4, description: '', effectKey: 'titan_hydros' },
    { uid: 'ha_pain', defId: 'hd_pain', name: 'Pena', type: 'ally', cost: 1, strength: 1, description: '', effectKey: 'pain_move_hero' }
  );
  hades.locations[1].items.push({
    uid: 'hi_chariot',
    defId: 'hd_chariot',
    name: 'Carruaje',
    type: 'item',
    cost: 1,
    description: '',
    effectKey: 'chariot_ride',
  });

  // 1. Hera traps Arges at loc 1
  state = moveVillain(state, 2);
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_hera',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_hera', defId: 'hd_f_hera', name: 'Hera', type: 'hero', strength: 4, description: '', effectKey: 'hera_trap_titan' },
    ],
  };
  state = resolveFateChoice(state, 'hf_hera', 1, { heraTrapTitanUid: 'ht_arges' });
  assert.equal(state.players[1].locations[1].allies.find((a) => a.uid === 'ht_arges')?.trapped, true);

  // 2. Phil + Hercules mutual +1 buff when both are in Hades' Realm (and Hydros -1 at loc 1)
  state.players[1].locations[2].heroes.push({
    uid: 'hf_herc_buff',
    defId: 'hd_f_hercules',
    name: 'Hércules',
    type: 'hero',
    strength: 5,
    description: '',
    effectKey: 'hercules_block_titans',
  });
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_phil',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_phil', defId: 'hd_f_phil', name: 'Fil', type: 'hero', strength: 2, description: '', effectKey: 'phil_hercules_buff' },
    ],
  };
  state = resolveFateChoice(state, 'hf_phil', 1);
  const philRef = state.players[1].locations[1].heroes.find((h) => h.uid === 'hf_phil')!;
  const hercRef = state.players[1].locations[2].heroes.find((h) => h.uid === 'hf_herc_buff')!;
  assert.equal(getHeroEffectiveStrength(state.players[1].locations[1], philRef, state.players[1]), 2); // 2 + 1 Phil/Herc - 1 Hydros = 2
  assert.equal(getHeroEffectiveStrength(state.players[1].locations[2], hercRef, state.players[1]), 6); // 5 + 1 Phil/Herc = 6

  // 3. Medallion attaches to Phil (+2 Strength)
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_med',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_med', defId: 'hd_f_medallion', name: 'Medallón', type: 'item', description: '', effectKey: 'medallion_attach' },
    ],
  };
  state = resolveFateChoice(state, 'hf_med', 1, { targetHeroUid: 'hf_phil' });
  assert.equal(
    getHeroEffectiveStrength(
      state.players[1].locations[1],
      state.players[1].locations[1].heroes.find((h) => h.uid === 'hf_phil')!,
      state.players[1]
    ),
    4 // 2 + 1 Phil/Herc + 2 Medallion - 1 Hydros = 4
  );

  // 4. Megara at loc 1 CANNOT move another Hero because Hydros is at loc 1!
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_meg',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_meg', defId: 'hd_f_megara', name: 'Megara', type: 'hero', strength: 3, description: '', effectKey: 'megara_move_hero' },
    ],
  };
  state = resolveFateChoice(state, 'hf_meg', 1, {
    megaraMoveHero: { heroUid: 'hf_hera', toLocIdx: 3 },
  });
  assert.equal(state.players[1].locations[1].heroes.some((h) => h.uid === 'hf_hera'), true);
  assert.equal(state.players[1].locations[3].heroes.length, 0);

  // 5. Pegasus at loc 1 pushes untrapped Hydros to loc 0
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_peg',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_peg', defId: 'hd_f_pegasus', name: 'Pegaso', type: 'hero', strength: 3, description: '', effectKey: 'pegasus_push_titan' },
    ],
  };
  state = resolveFateChoice(state, 'hf_peg', 1, {
    pegasusMoveTitan: { titanUid: 'ht_hydros', toLocIdx: 0 },
  });
  assert.equal(state.players[1].locations[0].allies.some((a) => a.uid === 'ht_hydros'), true);

  // 6. Hermes puts Zeus on top of Hades' Fate deck when Zeus is not in Realm; if Zeus IS in Realm, moves Zeus!
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_herm1',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_herm1', defId: 'hd_f_hermes', name: 'Hermes', type: 'hero', strength: 2, description: '', effectKey: 'hermes_summon_zeus' },
    ],
  };
  state = resolveFateChoice(state, 'hf_herm1', 2);
  assert.equal(state.players[1].fateDeck[0]?.effectKey, 'zeus_trap_titan');

  // Now put Zeus at loc 2 and play a 2nd Hermes to move Zeus to loc 3
  const zeusCard = state.players[1].fateDeck.shift()!;
  state.players[1].locations[2].heroes.push(zeusCard);
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_herm2',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_herm2', defId: 'hd_f_hermes', name: 'Hermes', type: 'hero', strength: 2, description: '', effectKey: 'hermes_summon_zeus' },
    ],
  };
  state = resolveFateChoice(state, 'hf_herm2', 0, { hermesMoveZeusTo: 3 });
  assert.equal(state.players[1].locations[3].heroes.some((h) => h.uid === zeusCard.uid), true);

  // 7. Lightning Bolt traps ALL Titans at loc 0 (traps Hydros)
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_bolt',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_bolt', defId: 'hd_f_lightning_bolt', name: 'Rayo de Zeus', type: 'effect', description: '', effectKey: 'lightning_bolt_trap' },
    ],
  };
  state = resolveFateChoice(state, 'hf_bolt', 0);
  assert.equal(state.players[1].locations[0].allies.find((a) => a.uid === 'ht_hydros')?.trapped, true);

  // 8. The Gospel Truth targets non-Titan Ally/Item (NEVER Titans!) and discards Chariot
  const gospelTargets = getGospelTruthTargets(state.players[1]);
  assert.equal(gospelTargets.some((t) => t.card.type === 'titan'), false);
  assert.equal(gospelTargets.some((t) => t.card.uid === 'hi_chariot'), true);
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_gospel',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_gospel', defId: 'hd_f_gospel_truth', name: 'La Pura Verdad', type: 'effect', description: '', effectKey: 'gospel_truth_discard' },
    ],
  };
  state = resolveFateChoice(state, 'hf_gospel', 1, {
    gospelTruthTarget: { locIdx: 1, cardUid: 'hi_chariot', cardKind: 'item' },
  });
  assert.equal(state.players[1].locations[1].items.length, 0);
  assert.equal(state.players[1].villainDiscard.some((c) => c.uid === 'hi_chariot'), true);

  // 9. Go the Distance moves an untrapped Titan 2 spaces IGNORING Hercules, Zeus, AND Titan arrival abilities!
  state.players[1].locations[3].allies.push({
    uid: 'ht_arges_gtd',
    defId: 'hd_arges',
    name: 'Arges',
    type: 'titan',
    cost: 2,
    strength: 3,
    description: '',
    effectKey: 'titan_arges',
  });
  state.players[1].locations[3].heroes.push({
    uid: 'hf_herc_gtd',
    defId: 'hd_f_hercules',
    name: 'Hércules',
    type: 'hero',
    strength: 6,
    description: '',
    effectKey: 'hercules_block_titans',
  });
  const hadesPowerBeforeGtd = state.players[1].power;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_gtd',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'hf_gtd', defId: 'hd_f_go_the_distance', name: 'Al Fin Llegaré', type: 'effect', description: '', effectKey: 'go_the_distance' },
    ],
  };
  state = resolveFateChoice(state, 'hf_gtd', 1, {
    goDistanceChoice: {
      mode: 'titan',
      fromLocIdx: 3,
      titanUid: 'ht_arges_gtd',
      toLocIdx: 1,
    },
  });
  assert.equal(state.players[1].locations[1].allies.some((a) => a.uid === 'ht_arges_gtd'), true);
  assert.equal(state.players[1].power, hadesPowerBeforeGtd); // Arges arrival +1 Power was IGNORED!

  // 10. AI Hades completes a full turn cleanly without hanging!
  let aiState = createGame('prince_john', 'hades', 'ai', 'cunning', 9903);
  aiState = moveVillain(aiState, 2);
  aiState = endTurn(aiState);
  assert.equal(aiState.activePlayerIndex, 1);
  let aiSteps = 0;
  while (aiState.status === 'playing' && aiState.activePlayerIndex === 1 && aiSteps < 25) {
    if (aiState.pending?.type === 'condition_prompt') {
      aiState = resolveConditionPrompt(aiState, false);
    } else {
      aiState = computeNextAiStep(aiState);
    }
    aiSteps++;
  }
  assert.ok(aiSteps > 1 && aiSteps < 25, `AI Hades finished turn cleanly in ${aiSteps} steps`);
  assert.equal(aiState.activePlayerIndex, 0);
});

test('Official Evil Queen Villain rules: 30/15 decks, locked Dwarfs Cottage, Brew Poison + Bashful tax, 4 distinct Ingredients unlock, Thunderbolt, Black Magic, Magic Mirror, Mummy Dust, The Box, Throne, Magic Tomes, Huntsman, I\'ll Fix Ya!, Vanity & Jealousy Conditions, Take a Bite + Doc-first & Snow White Immediate Victory', () => {
  let state = createGame('evil_queen', 'prince_john', 'local', 'normal', 9501);
  const eq = state.players[0];

  // 1. Official 4 locations, 30 Villain / 15 Fate cards, Dwarfs' Cottage locked, 0 Poison
  assert.equal(
    eq.locations.map((l) => l.id).join(','),
    'eq_laboratory,eq_woods,eq_mine,eq_cottage'
  );
  assert.equal(eq.hand.length + eq.villainDeck.length, 30);
  assert.equal(eq.fateDeck.length, 15);
  assert.equal(eq.locations[3].locked, true);
  assert.equal(eq.poison ?? 0, 0);
  assert.equal(countDistinctIngredientsPlayed(eq), 0);

  // 2. Brew Poison + Bashful tax (+1 Power per Brew Poison action!)
  state.players[0].currentLocation = 1;
  state = moveVillain(state, 0); // El Laboratorio has brew_poison
  state.players[0].power = 4;
  assert.equal(canBrewPoison(state.players[0]), true);
  assert.equal(getBashfulBrewTax(state.players[0]), 0);
  const brewSlot = state.players[0].locations[0].actions.find((a) => a.type === 'brew_poison')!;
  state = triggerActionSlot(state, brewSlot.id);
  assert.equal(state.pending?.type, 'brew_poison_select');
  state = resolveBrewPoison(state, 2); // 2 Power -> +2 Poison
  assert.equal(state.players[0].power, 2);
  assert.equal(state.players[0].poison, 2);

  // Put Bashful in Realm -> Brew Poison action costs +1 extra Power!
  state.players[0].locations[1].heroes.push({
    uid: 'eq_h_bashful',
    defId: 'eq_f_bashful',
    name: 'Tímido',
    type: 'hero',
    strength: 3,
    description: '',
    effectKey: 'bashful_brew_tax',
  });
  assert.equal(hasBashfulInRealm(state.players[0]), true);
  assert.equal(getBashfulBrewTax(state.players[0]), 1);
  state.players[0].power = 1;
  assert.equal(canBrewPoison(state.players[0]), false); // Needs 1 Power + 1 Bashful tax = 2 Power
  state.players[0].power = 4;
  state.pending = { type: 'brew_poison_select', slotId: 'test_brew_bashful', bashfulTax: 1 };
  state = resolveBrewPoison(state, 2); // 2 Poison + 1 Bashful tax = 3 Power!
  assert.equal(state.players[0].power, 1);
  assert.equal(state.players[0].poison, 4);

  // 3. Play 4 distinct Ingredients -> stay in playedIngredients (not discard) & unlock Dwarfs' Cottage!
  state.players[0].power = 20;
  const ing1 = {
    uid: 'ing_1',
    defId: 'eq_mummy_dust',
    name: 'Polvo de Momia',
    type: 'ingredient' as const,
    cost: 1,
    description: '',
    effectKey: 'ing_mummy_dust',
  };
  const ing2 = {
    uid: 'ing_2',
    defId: 'eq_old_hags_cackle',
    name: 'Carcajada de Vieja Bruja',
    type: 'ingredient' as const,
    cost: 0,
    description: '',
    effectKey: 'ing_old_hags_cackle',
  };
  const ing3 = {
    uid: 'ing_3',
    defId: 'eq_scream_of_fright',
    name: 'Grito de Pavor',
    type: 'ingredient' as const,
    cost: 2,
    description: '',
    effectKey: 'ing_scream_of_fright',
  };
  const ing4 = {
    uid: 'ing_4',
    defId: 'eq_black_of_night',
    name: 'Oscuridad de la Noche',
    type: 'ingredient' as const,
    cost: 1,
    description: '',
    effectKey: 'ing_black_of_night',
  };
  state.players[0].hand = [ing1, ing2, ing3, ing4];

  // Play Mummy Dust (1/4) -> mummyDustCount++
  state.pending = { type: 'play_card_select', slotId: 'test_i1' };
  state = selectCardToPlay(state, 'ing_1');
  assert.equal(countDistinctIngredientsPlayed(state.players[0]), 1);
  assert.equal(state.players[0].mummyDustCount, 1);
  assert.equal(state.players[0].villainDiscard.some((c) => c.uid === 'ing_1'), false);

  // Play Old Hag's Cackle (2/4) -> +1 Power because loc 1 has Bashful
  const pwrBeforeCackle = state.players[0].power;
  state.pending = { type: 'play_card_select', slotId: 'test_i2' };
  state = selectCardToPlay(state, 'ing_2');
  assert.equal(countDistinctIngredientsPlayed(state.players[0]), 2);
  assert.equal(state.players[0].power, pwrBeforeCackle + 1);

  // Play Scream of Fright (3/4) -> moves Bashful from loc 1 to loc 2
  state.pending = { type: 'play_card_select', slotId: 'test_i3' };
  state = selectCardToPlay(state, 'ing_3');
  assert.equal(state.pending?.type, 'scream_of_fright_select');
  state = resolveScreamOfFright(state, 1, [{ heroUid: 'eq_h_bashful', toLocIdx: 2 }]);
  assert.equal(countDistinctIngredientsPlayed(state.players[0]), 3);
  assert.equal(state.players[0].locations[2].heroes.some((h) => h.uid === 'eq_h_bashful'), true);
  assert.equal(state.players[0].locations[3].locked, true); // Still locked at 3/4!

  // Play Black of Night (4/4) -> unlocks Dwarfs' Cottage & allows performing 1 available action at loc 0!
  state.pending = { type: 'play_card_select', slotId: 'test_i4' };
  state = selectCardToPlay(state, 'ing_4');
  assert.equal(state.pending?.type, 'black_of_night_select_action');
  const bonActions = getBlackOfNightAvailableActions(state.players[0]);
  assert.ok(bonActions.length > 0);
  state = resolveBlackOfNightAction(state, null); // Pass extra action cleanly
  assert.equal(countDistinctIngredientsPlayed(state.players[0]), 4);
  assert.equal(state.players[0].locations[3].locked, false); // UNLOCKED!

  // 4. Thunderbolt duplicates Old Hag's Cackle (goes to discard, does NOT count as a 5th Ingredient)
  const tbCard = {
    uid: 'tb_1',
    defId: 'eq_thunderbolt',
    name: 'Relámpago',
    type: 'effect' as const,
    cost: 0,
    description: '',
    effectKey: 'thunderbolt',
  };
  state.players[0].hand.push(tbCard);
  const tbOptions = getThunderboltEligibleIngredients(state.players[0]);
  assert.equal(tbOptions.length, 4);
  const pwrBeforeTb = state.players[0].power;
  state.pending = { type: 'play_card_select', slotId: 'test_tb' };
  state = selectCardToPlay(state, 'tb_1');
  assert.equal(state.pending?.type, 'thunderbolt_pick_ingredient');
  state = resolveThunderbolt(state, 'eq_old_hags_cackle');
  assert.equal(state.players[0].power, pwrBeforeTb + 1); // 0 cost, +1 Power from 1 Hero loc
  assert.equal(state.players[0].villainDiscard.some((c) => c.uid === 'tb_1'), true);

  // 5. Black Magic retrieves an Item/Ingredient from discard or deck into hand
  state.players[0].villainDiscard.push({
    uid: 'eq_box_disc',
    defId: 'eq_the_box',
    name: 'El Cofre',
    type: 'item',
    cost: 2,
    description: '',
    effectKey: 'the_box_activate',
    activatable: true,
    activateCost: 0,
  });
  const bmCard = {
    uid: 'bm_1',
    defId: 'eq_black_magic',
    name: 'Magia Negra',
    type: 'effect' as const,
    cost: 1,
    description: '',
    effectKey: 'black_magic',
  };
  state.players[0].hand.push(bmCard);
  assert.ok(
    getBlackMagicEligibleCards(state.players[0]).some(
      (e) => e.source === 'discard' && e.card.uid === 'eq_box_disc'
    )
  );
  state.pending = { type: 'play_card_select', slotId: 'test_bm' };
  state = selectCardToPlay(state, 'bm_1');
  assert.equal(state.pending?.type, 'black_magic_pick');
  state = resolveBlackMagic(state, 'discard', 'eq_box_disc');
  assert.equal(state.players[0].hand.some((c) => c.uid === 'eq_box_disc'), true);

  // 6. The Box (activate: +1 Power per Hero in Fate discard, max 3), Throne (activate: +1 Poison), Magic Mirror (activate pay 3 Power: find Snow White & play to Cottage)
  state.players[0].fateDiscard.push(
    { uid: 'eq_fd_1', defId: 'eq_f_happy', name: 'Feliz', type: 'hero', strength: 3, description: '' },
    { uid: 'eq_fd_2', defId: 'eq_f_dopey', name: 'Mudito', type: 'hero', strength: 2, description: '' }
  );
  state.players[0].locations[0].items.push(
    {
      uid: 'box_live',
      defId: 'eq_the_box',
      name: 'El Cofre',
      type: 'item',
      cost: 2,
      description: '',
      effectKey: 'the_box_activate',
      activatable: true,
      activateCost: 0,
    },
    {
      uid: 'throne_live',
      defId: 'eq_throne',
      name: 'El Trono',
      type: 'item',
      cost: 1,
      description: '',
      effectKey: 'throne_activate',
      activatable: true,
      activateCost: 0,
    },
    {
      uid: 'mirror_live',
      defId: 'eq_magic_mirror',
      name: 'Espejo Mágico',
      type: 'item',
      cost: 1,
      description: '',
      effectKey: 'magic_mirror',
      activatable: true,
      activateCost: 3,
    },
    {
      uid: 'tomes_live',
      defId: 'eq_magic_tomes',
      name: 'Tomos Mágicos',
      type: 'item',
      cost: 2,
      description: '',
      effectKey: 'magic_tomes_activate',
      activatable: true,
      activateCost: 0,
    }
  );
  const pBeforeBox = state.players[0].power;
  const poiBeforeBox = state.players[0].poison ?? 0;
  state.pending = { type: 'activate_select', slotId: 'test_act_box' };
  state = resolveActivateCard(state, 0, 'box_live');
  assert.equal(state.players[0].power, pBeforeBox + 2); // 2 Heroes in Fate discard

  state.pending = { type: 'activate_select', slotId: 'test_act_throne' };
  state = resolveActivateCard(state, 0, 'throne_live');
  assert.equal(state.players[0].poison, poiBeforeBox + 1); // +1 Poison from supply

  const pBeforeMirror = state.players[0].power;
  state.pending = { type: 'activate_select', slotId: 'test_act_mirror' };
  state = resolveActivateCard(state, 0, 'mirror_live');
  assert.equal(state.players[0].power, pBeforeMirror - 3);
  assert.equal(hasSnowWhiteInRealm(state.players[0]), true);
  assert.equal(
    state.players[0].locations[3].heroes.some((h) => h.effectKey === 'snow_white_hero'),
    true
  );

  // 7. Magic Tomes (activate: look at top 4, put 1 in hand, discard rest) & Huntsman (Ally: -1 Hero strength + activate move)
  const handLenBeforeTomes = state.players[0].hand.length;
  state.pending = { type: 'activate_select', slotId: 'test_act_tomes' };
  state = resolveActivateCard(state, 0, 'tomes_live');
  assert.equal(state.pending?.type, 'magic_tomes_pick');
  if (state.pending?.type === 'magic_tomes_pick') {
    const pickUid = state.pending.revealed[0].uid;
    state = resolveMagicTomesPick(state, pickUid);
    assert.equal(state.players[0].hand.length, handLenBeforeTomes + 1);
    assert.equal(state.players[0].hand.some((c) => c.uid === pickUid), true);
  }

  state.players[0].locations[2].allies.push({
    uid: 'huntsman_1',
    defId: 'eq_huntsman',
    name: 'El Cazador',
    type: 'ally',
    cost: 1,
    strength: 4,
    description: '',
    effectKey: 'huntsman_debuff_move',
    activatable: true,
    activateCost: 0,
  });
  // Bashful at loc 2 has base strength 3 - 1 (Huntsman) = 2!
  const bashful = state.players[0].locations[2].heroes.find((h) => h.uid === 'eq_h_bashful')!;
  assert.equal(getHeroEffectiveStrength(state.players[0].locations[2], bashful, state.players[0]), 2);
  // Activate Huntsman to move from loc 2 to loc 3
  state.pending = { type: 'activate_select', slotId: 'test_act_huntsman' };
  state = resolveActivateCard(state, 2, 'huntsman_1');
  assert.equal(state.pending?.type, 'huntsman_move_select');
  state = resolveHuntsmanMove(state, 3);
  assert.equal(state.players[0].locations[3].allies.some((a) => a.uid === 'huntsman_1'), true);

  // 8. I'll Fix Ya! ignores Hero cover on top actions this turn
  state.players[0].locations[0].heroes.push({
    uid: 'eq_h_doc',
    defId: 'eq_f_doc',
    name: 'Sabio',
    type: 'hero',
    strength: 3,
    description: '',
    effectKey: 'doc_must_defeat_first',
  });
  assert.equal(hasDocInRealm(state.players[0]), true);
  const topSlotLoc0 = state.players[0].locations[0].actions.find((a) => a.position === 'top')!;
  assert.equal(
    getLocationActionStates(state.players[0], 0).find((a) => a.slot.id === topSlotLoc0.id)?.blocked,
    true
  );
  state.players[0].hand.push({
    uid: 'fixya_1',
    defId: 'eq_ill_fix_ya',
    name: '¡Yo te Arreglaré!',
    type: 'effect',
    cost: 2,
    description: '',
    effectKey: 'ill_fix_ya',
  });
  state.pending = { type: 'play_card_select', slotId: 'test_fixya' };
  state = selectCardToPlay(state, 'fixya_1');
  assert.equal(state.players[0].ignoreHeroCoverThisTurn, true);
  assert.equal(
    getLocationActionStates(state.players[0], 0).find((a) => a.slot.id === topSlotLoc0.id)?.blocked,
    false
  );

  // 9. Mummy Dust + Magic Mirror passive draw + Vanity & Jealousy Conditions on opponent's turn
  state.pending = null;
  state.players[0].hand = [
    {
      uid: 'cond_vanity',
      defId: 'eq_vanity',
      name: 'Vanidad',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_vanity',
    },
    {
      uid: 'cond_jealousy',
      defId: 'eq_jealousy',
      name: 'Celos',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_jealousy',
    },
  ];
  state = endTurn(state);
  state = confirmLocalHandoff(state);
  state = moveVillain(state, 3); // PJ moves to La Cárcel (Gain 3 Power!)

  // PJ triggers Gain 3 Power -> triggers Jealousy (+1 Poison from supply)!
  const eqPoiBeforeJeal = state.players[0].poison ?? 0;
  const pjGain3 = state.players[1].locations[3].actions.find((a) => a.type === 'gain_power')!;
  state = triggerActionSlot(state, pjGain3.id);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'jealousy');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.players[0].poison, eqPoiBeforeJeal + 1);

  // PJ plays a 2nd Item -> triggers Vanity (scry top 3)!
  state.players[1].locations[0].items.push({
    uid: 'pj_i1',
    defId: 'pj_golden_arrow',
    name: 'Arco y Flechas',
    type: 'item',
    cost: 1,
    description: '',
  });
  state.players[1].hand.push({
    uid: 'pj_i2',
    defId: 'pj_golden_arrow',
    name: 'Arco y Flechas',
    type: 'item',
    cost: 1,
    description: '',
    requiresLocation: true,
  });
  state.players[1].power = 10;
  state.pending = { type: 'play_card_select', slotId: 'test_pj_van' };
  state = resolvePlayCard(state, 'pj_i2', 0);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'vanity');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'vanity_scry_cards');
  if (state.pending?.type === 'vanity_scry_cards') {
    const [d0, k1, k2] = state.pending.topThree;
    state = resolveVanityScry(state, [d0.uid], [k2.uid, k1.uid]);
    assert.equal(state.players[0].villainDiscard.some((c) => c.uid === d0.uid), true);
    assert.equal(state.players[0].villainDeck[0].uid, k2.uid);
  }

  // PJ triggers Fate against Evil Queen -> Mummy Dust adds +1 Poison AND Magic Mirror draws 1 card!
  state.players[1].currentLocation = 2; // Nottingham has Fate
  const eqPoiBeforeFate = state.players[0].poison ?? 0;
  const eqHandBeforeFate = state.players[0].hand.length;
  const pjFateSlot = state.players[1].locations[2].actions.find((a) => a.type === 'fate')!;
  state = triggerActionSlot(state, pjFateSlot.id);
  assert.equal(state.players[0].poison, eqPoiBeforeFate + 1);
  assert.equal(state.players[0].hand.length, eqHandBeforeFate + 1);
  state.pending = null;

  // 10. Take a Bite: defeats a Hero at Evil Queen's CURRENT location; Doc MUST be defeated first; defeating Snow White wins IMMEDIATELY!
  state = endTurn(state);
  state = confirmLocalHandoff(state);
  state.players[0].poison = 15;
  state.players[0].power = 10;

  // First move to Dwarfs' Cottage (loc 3, where Snow White is) while Doc is STILL at loc 0 -> Snow White CANNOT be targeted!
  state = moveVillain(state, 3);
  assert.equal(getTakeABiteEligibleHeroes(state.players[0]).length, 0);

  // Move to El Laboratorio (loc 0, where Doc is) -> Doc IS eligible!
  state.players[0].currentLocation = 0;
  const eligibleWithDoc = getTakeABiteEligibleHeroes(state.players[0]);
  assert.equal(eligibleWithDoc.length, 1);
  assert.equal(eligibleWithDoc[0].hero.uid, 'eq_h_doc');

  state.players[0].hand.push(
    {
      uid: 'bite_1',
      defId: 'eq_take_a_bite',
      name: 'Da un Mordisco',
      type: 'effect',
      cost: 0,
      description: '',
      effectKey: 'take_a_bite',
    },
    {
      uid: 'bite_2',
      defId: 'eq_take_a_bite',
      name: 'Da un Mordisco',
      type: 'effect',
      cost: 0,
      description: '',
      effectKey: 'take_a_bite',
    }
  );
  // Defeat Doc (strength 3)
  state.pending = { type: 'play_card_select', slotId: 'test_bite_doc' };
  state = selectCardToPlay(state, 'bite_1');
  assert.equal(state.pending?.type, 'take_a_bite_select_hero');
  state = resolveTakeABite(state, 'eq_h_doc');
  assert.equal(hasDocInRealm(state.players[0]), false);
  assert.equal(state.players[0].poison, 12); // 15 - 3
  assert.equal(state.status, 'playing');

  // Now move to Dwarfs' Cottage (loc 3) and defeat Snow White (base 4 + 1 Bashful - 1 Huntsman = 4) -> IMMEDIATE VICTORY!
  state.players[0].currentLocation = 3;
  const swHero = state.players[0].locations[3].heroes.find((h) => h.effectKey === 'snow_white_hero')!;
  assert.equal(getHeroEffectiveStrength(state.players[0].locations[3], swHero, state.players[0]), 4);
  state.pending = { type: 'play_card_select', slotId: 'test_bite_sw' };
  state = selectCardToPlay(state, 'bite_2');
  assert.equal(state.pending?.type, 'take_a_bite_select_hero');
  state = resolveTakeABite(state, swHero.uid);
  assert.equal(state.players[0].snowWhiteDefeated, true);
  assert.equal(state.status, 'gameover');
  assert.equal(state.winnerIndex, 0);
});

test('Official Evil Queen Fate rules & AI simulation: Snow White locked Cottage placement, Happy, Grumpy, Dopey, Sneezy, Pickaxe, Wishing Well move penalty, Woodland Creatures, Love\'s First Kiss, Sleepy play-both & skip, and multi-turn AI match', () => {
  let state = createGame('prince_john', 'evil_queen', 'local', 'normal', 9502);
  state = moveVillain(state, 2); // PJ moves to Nottingham
  state.players[1].poison = 6;

  // 1. Snow White CAN be played to locked Dwarfs' Cottage (loc 3), and CANNOT be played to loc 0/1/2!
  const swCard = {
    uid: 'f_sw',
    defId: 'eq_f_snow_white',
    name: 'Blancanieves',
    type: 'hero' as const,
    strength: 4,
    description: '',
    effectKey: 'snow_white_hero',
  };
  assert.equal(canPlayHeroToLocation(state.players[1], 0, swCard).ok, false);
  assert.equal(canPlayHeroToLocation(state.players[1], 3, swCard).ok, true);
  state.pending = { type: 'fate_choose', slotId: 'f_1', targetPlayerIndex: 1, revealedCards: [swCard] };
  state = resolveFateChoice(state, 'f_sw', 3);
  assert.equal(state.players[1].locations[3].heroes.some((h) => h.uid === 'f_sw'), true);

  // 2. Happy removes Poison equal to number of Heroes in Realm (Snow White + Happy = 2 -> 6 - 2 = 4!)
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_2',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'f_happy', defId: 'eq_f_happy', name: 'Feliz', type: 'hero', strength: 3, description: '', effectKey: 'happy_lose_poison' },
    ],
  };
  state = resolveFateChoice(state, 'f_happy', 0);
  assert.equal(state.players[1].poison, 4);

  // 3. Grumpy (+1 Strength if alone at loc 1) & Dopey (+1 Strength to ALL other Heroes in Realm!)
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_3',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'f_grumpy', defId: 'eq_f_grumpy', name: 'Gruñón', type: 'hero', strength: 3, description: '', effectKey: 'grumpy_alone_bonus' },
    ],
  };
  state = resolveFateChoice(state, 'f_grumpy', 1);
  assert.equal(
    getHeroEffectiveStrength(
      state.players[1].locations[1],
      state.players[1].locations[1].heroes[0],
      state.players[1]
    ),
    4 // 3 + 1 alone
  );

  state.pending = {
    type: 'fate_choose',
    slotId: 'f_4',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'f_dopey', defId: 'eq_f_dopey', name: 'Mudito', type: 'hero', strength: 2, description: '', effectKey: 'dopey_buff_others' },
    ],
  };
  state = resolveFateChoice(state, 'f_dopey', 1); // Now Grumpy is NOT alone, but gets +1 from Dopey!
  assert.equal(
    getHeroEffectiveStrength(
      state.players[1].locations[1],
      state.players[1].locations[1].heroes.find((h) => h.uid === 'f_grumpy')!,
      state.players[1]
    ),
    4 // 3 base + 0 alone + 1 Dopey = 4
  );
  // Snow White at loc 3: 4 base + 3 other Heroes (Happy, Grumpy, Dopey) + 1 Dopey = 8!
  assert.equal(
    getHeroEffectiveStrength(
      state.players[1].locations[3],
      state.players[1].locations[3].heroes.find((h) => h.uid === 'f_sw')!,
      state.players[1]
    ),
    8
  );

  // 4. Pickaxe attaches to Happy (+2 Strength) & Sneezy discards an Evil Queen Item
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_5',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'f_pick', defId: 'eq_f_pickaxe', name: 'Pico', type: 'item', description: '', effectKey: 'pickaxe_attach' },
    ],
  };
  state = resolveFateChoice(state, 'f_pick', 0, { targetHeroUid: 'f_happy' });
  assert.equal(
    getHeroEffectiveStrength(
      state.players[1].locations[0],
      state.players[1].locations[0].heroes.find((h) => h.uid === 'f_happy')!,
      state.players[1]
    ),
    6 // 3 base + 2 Pickaxe + 1 Dopey
  );

  state.players[1].locations[2].items.push({
    uid: 'eq_sneeze_item',
    defId: 'eq_the_box',
    name: 'La Caja',
    type: 'item',
    cost: 1,
    description: '',
    effectKey: 'item_the_box',
  });
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_6',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'f_sneezy', defId: 'eq_f_sneezy', name: 'Estornudos', type: 'hero', strength: 2, description: '', effectKey: 'sneezy_discard_item' },
    ],
  };
  state = resolveFateChoice(state, 'f_sneezy', 2, { sneezyDiscardItemUid: 'eq_sneeze_item' });
  assert.equal(state.players[1].locations[2].items.length, 0);

  // 5. Wishing Well attaches to Hero at loc 2 -> when Evil Queen moves to loc 2, she loses 1 Poison!
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_7',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'f_well', defId: 'eq_f_wishing_well', name: 'Pozo de los Deseos', type: 'item', description: '', effectKey: 'wishing_well_attach' },
    ],
  };
  state = resolveFateChoice(state, 'f_well', 2, { targetHeroUid: 'f_sneezy' });

  // 6. Woodland Creatures discards 1 chosen card from Evil Queen's hand
  const eqVictimUid = state.players[1].hand[0].uid;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_8',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'f_wood', defId: 'eq_f_woodland_creatures', name: 'Criaturas del Bosque', type: 'effect', description: '', effectKey: 'woodland_creatures' },
    ],
  };
  state = resolveFateChoice(state, 'f_wood', 0, { woodlandDiscardCardUid: eqVictimUid });
  assert.equal(state.players[1].hand.some((c) => c.uid === eqVictimUid), false);
  assert.equal(state.players[1].villainDiscard.some((c) => c.uid === eqVictimUid), true);

  // 7. Love's First Kiss removes 1 Poison AND moves a Hero from Fate discard to top of Fate deck!
  state.players[1].fateDiscard.push({
    uid: 'f_disc_doc',
    defId: 'eq_f_doc',
    name: 'Sabio',
    type: 'hero',
    strength: 3,
    description: '',
    effectKey: 'doc_must_defeat_first',
  });
  const poiBeforeKiss = state.players[1].poison ?? 0;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_9',
    targetPlayerIndex: 1,
    revealedCards: [
      { uid: 'f_kiss', defId: 'eq_f_loves_first_kiss', name: 'El Primer Beso de Amor', type: 'effect', description: '', effectKey: 'loves_first_kiss' },
    ],
  };
  state = resolveFateChoice(state, 'f_kiss', 0, { lovesFirstKissHeroUid: 'f_disc_doc' });
  assert.equal(state.players[1].poison, poiBeforeKiss - 1);
  assert.equal(state.players[1].fateDeck[0].uid, 'f_disc_doc');

  // 8. Sleepy revealed during Fate allows playing BOTH revealed Fate cards (and skipping the 2nd via skipSleepySecondFate)!
  const eqSleepy = {
    uid: 'f_sl_a',
    defId: 'eq_f_sleepy',
    name: 'Dormilón',
    type: 'hero' as const,
    strength: 2,
    description: '',
    effectKey: 'sleepy_play_both',
  };
  const eqCardB = {
    uid: 'f_sl_b',
    defId: 'eq_f_bashful',
    name: 'Tímido',
    type: 'hero' as const,
    strength: 3,
    description: '',
    effectKey: 'bashful_brew_tax',
  };
  state.players[1].fateDeck = [eqSleepy, eqCardB, ...state.players[1].fateDeck];
  const pjFateSlot = state.players[0].locations[2].actions.find((a) => a.type === 'fate')!;
  state = triggerActionSlot(state, pjFateSlot.id);
  assert.equal(state.pending?.type, 'fate_choose');
  if (state.pending?.type === 'fate_choose') {
    assert.equal(state.pending.sleepyCanPlayBoth, true);
    assert.equal(state.pending.revealedCards.length, 2);
  }
  // Play 1st card (Sleepy) -> opens sleepySecondCardPending with the 2nd card!
  state = resolveFateChoice(state, 'f_sl_a', 0);
  assert.equal(state.pending?.type, 'fate_choose');
  if (state.pending?.type === 'fate_choose') {
    assert.equal(state.pending.sleepySecondCardPending, true);
    assert.equal(state.pending.revealedCards[0].uid, 'f_sl_b');
  }
  // Skip 2nd card via skipSleepySecondFate -> discards it cleanly!
  state = skipSleepySecondFate(state);
  assert.equal(state.pending, null);
  assert.equal(state.players[1].fateDiscard.some((c) => c.uid === 'f_sl_b'), true);

  // 9. Wishing Well triggers -1 Poison when Evil Queen moves to loc 2!
  state = endTurn(state);
  state = confirmLocalHandoff(state);
  const poiBeforeWellMove = state.players[1].poison ?? 0;
  state = moveVillain(state, 2);
  assert.equal(state.players[1].poison, poiBeforeWellMove - 1);

  // 10. Multi-turn Evil Queen AI simulation (Evil Queen AI vs Prince John AI -> 120 steps, zero crashes/hangs)
  let aiState = createGame('prince_john', 'evil_queen', 'ai', 'cunning', 9599);
  aiState.players[0].isAi = true;
  let totalSteps = 0;
  let eqTurnsCompleted = 0;
  let prevActive = aiState.activePlayerIndex;
  while (aiState.status === 'playing' && totalSteps < 120) {
    if (aiState.pending?.type === 'condition_prompt') {
      aiState = resolveConditionPrompt(aiState, true);
    } else if (aiState.pending?.type === 'vanity_scry_cards') {
      const top = aiState.pending.topThree;
      aiState = resolveVanityScry(aiState, [], top.map((c) => c.uid));
    } else {
      aiState = computeNextAiStep(aiState);
    }
    if (prevActive === 1 && aiState.activePlayerIndex === 0) {
      eqTurnsCompleted++;
    }
    prevActive = aiState.activePlayerIndex;
    totalSteps++;
  }
  assert.ok(
    eqTurnsCompleted >= 3 || aiState.status === 'gameover',
    `AI Evil Queen completed ${eqTurnsCompleted} turns cleanly in ${totalSteps} steps (status=${aiState.status})`
  );
});

test('Queen of Hearts AI softlock regressions (convert_guards, shrink, off_with_head, Spear vs Wicket) never freeze', () => {
  for (const difficulty of ['normal', 'cunning'] as const) {
    let state = createGame('prince_john', 'queen_of_hearts', 'ai', difficulty, 4242);
    state.players[0].isAi = true;

    const qh = state.players[1];
    qh.power = 6;
    qh.locations[0].allies.push({
      uid: 'qh_reg_guard',
      defId: 'qh_guard_heart',
      name: 'Guardia (Corazones)',
      type: 'ally',
      cost: 3,
      strength: 3,
      description: '',
      activatable: true,
      activateCost: 1,
      effectKey: 'toggle_wicket',
      isWicket: false,
    });
    qh.locations[1].allies.push({
      uid: 'qh_reg_wicket',
      defId: 'qh_guard_spade',
      name: 'Guardia (Picas)',
      type: 'ally',
      cost: 2,
      strength: 2,
      description: '',
      activatable: true,
      activateCost: 1,
      effectKey: 'toggle_wicket',
      isWicket: true,
    });
    qh.locations[2].heroes.push({
      uid: 'qh_reg_alice',
      defId: 'qh_f_alice',
      name: 'Alicia',
      type: 'hero',
      strength: 5,
      description: '',
    });
    qh.locations[2].heroes.push({
      uid: 'qh_reg_dodo',
      defId: 'qh_f_dodo',
      name: 'Dodo',
      type: 'hero',
      strength: 3,
      description: '',
    });

    // 1. convert_guards_select (By Order of the Queen)
    const orderCard = {
      uid: 'fake_order',
      defId: 'qh_by_order',
      name: 'Por Orden de la Reina',
      type: 'effect' as const,
      cost: 1,
      description: '',
      effectKey: 'by_order_of_queen',
    };
    const s1: typeof state = {
      ...state,
      players: state.players.map((p, i) => (i === 1 ? { ...p, hand: [...p.hand, orderCard] } : p)),
      activePlayerIndex: 1,
      phase: 'actions',
      pending: {
        type: 'convert_guards_select',
        slotId: 't_conv',
        cardUid: 'fake_order',
        playerIndex: 1,
        maxCount: 2,
        mode: 'by_order',
      },
    };
    const r1 = computeNextAiStep(s1);
    assert.notEqual(r1, s1);
    assert.equal(r1.pending, null);

    // 2. shrink_select_heroes (Makes You Smaller)
    const smallerCard = {
      uid: 'fake_smaller',
      defId: 'qh_smaller',
      name: 'Te Hace Más Pequeño',
      type: 'effect' as const,
      cost: 2,
      description: '',
      effectKey: 'makes_you_smaller',
    };
    const s2: typeof state = {
      ...state,
      players: state.players.map((p, i) => (i === 1 ? { ...p, hand: [...p.hand, smallerCard] } : p)),
      activePlayerIndex: 1,
      phase: 'actions',
      pending: {
        type: 'shrink_select_heroes',
        slotId: 't_shrink',
        cardUid: 'fake_smaller',
        playerIndex: 1,
        maxCount: 2,
        mode: 'makes_you_smaller',
      },
    };
    const r2 = computeNextAiStep(s2);
    assert.notEqual(r2, s2);
    assert.equal(r2.pending, null);

    // 3. off_with_head_select_hero (must pick Dodo str=3 <= 4, NOT Alice str=5!)
    const offCard = {
      uid: 'fake_off',
      defId: 'qh_off_head',
      name: '¡Que le Corten la Cabeza!',
      type: 'effect' as const,
      cost: 2,
      description: '',
      effectKey: 'off_with_heads',
    };
    const s3: typeof state = {
      ...state,
      players: state.players.map((p, i) => (i === 1 ? { ...p, hand: [...p.hand, offCard] } : p)),
      activePlayerIndex: 1,
      phase: 'actions',
      pending: {
        type: 'off_with_head_select_hero',
        slotId: 't_off',
        cardUid: 'fake_off',
      },
    };
    const r3 = computeNextAiStep(s3);
    assert.notEqual(r3, s3);
    assert.equal(r3.pending, null);
    assert.equal(
      r3.players[1].locations[2].heroes.some((h) => h.uid === 'qh_reg_dodo'),
      false
    );

    // 4. play_card_attach_ally (Spear) must NOT attach to Wicket (isWicket: true)
    const spearCard = {
      uid: 'qh_reg_spear',
      defId: 'qh_spear',
      name: 'Lanza',
      type: 'item' as const,
      cost: 1,
      description: '',
      effectKey: 'spear_attach',
    };
    const s4Players = state.players.map((p, i) =>
      i === 1 ? { ...p, hand: [...p.hand, spearCard] } : p
    );
    const s4: typeof state = {
      ...state,
      players: s4Players,
      activePlayerIndex: 1,
      phase: 'actions',
      pending: {
        type: 'play_card_attach_ally',
        slotId: 't_spear',
        cardUid: 'qh_reg_spear',
      },
    };
    const r4 = computeNextAiStep(s4);
    assert.notEqual(r4, s4);
    assert.equal(r4.pending, null);
    assert.equal(
      r4.players[1].locations[0].allies[0].attachedItems?.some((it) => it.uid === 'qh_reg_spear'),
      true
    );

    // 5. Full 150-step Queen of Hearts AI match never stalls
    let sim = createGame('prince_john', 'queen_of_hearts', 'ai', difficulty, 7001);
    sim.players[0].isAi = true;
    let steps = 0;
    let qhTurns = 0;
    let prev = sim.activePlayerIndex;
    while (sim.status === 'playing' && steps < 150) {
      const next = computeNextAiStep(sim);
      assert.notEqual(next, sim, `Queen of Hearts (${difficulty}) stalled at step ${steps}`);
      if (prev === 1 && next.activePlayerIndex === 0) qhTurns++;
      prev = next.activePlayerIndex;
      sim = next;
      steps++;
    }
    assert.ok(qhTurns >= 4 || sim.status === 'gameover');
  }
});

test('Spanish grammar helpers produce natural articles and pluralization', () => {
  assert.equal(pluralize(1, 'carta', 'cartas'), '1 carta');
  assert.equal(pluralize(0, 'carta', 'cartas'), '0 cartas');
  assert.equal(pluralize(3, 'carta', 'cartas'), '3 cartas');
  assert.equal(deVillano('El Príncipe Juan'), 'del Príncipe Juan');
  assert.equal(deVillano('Reina de Corazones'), 'de la Reina de Corazones');
  assert.equal(deVillano('Capitán Garfio'), 'del Capitán Garfio');
  assert.equal(deVillano('Maléfica'), 'de Maléfica');
  assert.equal(aVillano('El Príncipe Juan'), 'al Príncipe Juan');
  assert.equal(aVillano('Reina de Corazones'), 'a la Reina de Corazones');
  assert.equal(deLocacion('El Inframundo'), 'del Inframundo');
  assert.equal(deLocacion('La Cárcel'), 'de la Cárcel');
  assert.equal(deLocacion('Monte Olimpo'), 'de Monte Olimpo');
});

test('3 and 4 simultaneous players with AI: official starting Power (0/1/2/2), Fate target picker, turn rotation, and full AI simulation', () => {
  const fourGame = createGame(
    [
      { villainId: 'prince_john', isAi: false },
      { villainId: 'queen_of_hearts', isAi: true },
      { villainId: 'hades', isAi: true },
      { villainId: 'ursula', isAi: true },
    ],
    'ai',
    'cunning',
    8888
  );
  assert.equal(fourGame.players.length, 4);
  assert.deepEqual(
    fourGame.players.map((p) => p.power),
    [0, 1, 2, 2]
  );

  // Trigger Fate as Player 0 in 4-player match -> must open fate_select_target first!
  let state = moveVillain(fourGame, 2); // Nottingham has Fate
  const fateSlot = state.players[0].locations[2].actions.find((a) => a.type === 'fate')!;
  state = triggerActionSlot(state, fateSlot.id);
  assert.equal(state.pending?.type, 'fate_select_target');

  // Human picks Player 2 (Hades) as Fate target -> reveals Hades's Fate cards!
  state = resolveFateTargetSelection(state, 2);
  assert.equal(state.pending?.type, 'fate_choose');
  if (state.pending?.type === 'fate_choose') {
    assert.equal(state.pending.targetPlayerIndex, 2);
    assert.equal(state.pending.revealedCards.length, 2);
    const chosen = state.pending.revealedCards[0];
    state = resolveFateChoice(state, chosen.uid, 0);
  }
  assert.equal(state.pending, null);

  // End turn rotates 0 -> 1 -> 2 -> 3 -> 0 cleanly across all 4 AI seats!
  state = endTurn(state);
  assert.equal(state.activePlayerIndex, 1);

  state.players[0].isAi = true;
  const seenTurns = new Set<number>([state.activePlayerIndex]);
  let steps = 0;
  while (state.status === 'playing' && steps < 220) {
    assert.equal(isWaitingForHumanPending(state), false);
    const next = computeNextAiStep(state);
    assert.notEqual(next, state, `4-player AI stalled at step ${steps}`);
    seenTurns.add(next.activePlayerIndex);
    state = next;
    steps++;
  }
  assert.deepEqual([...seenTurns].sort(), [0, 1, 2, 3]);
});

test('Dr. Facilier official setup, Villain cards, Fortune Pile win condition, Frog Form, Cane, Shadow Man, Lawrence, Voodoo Dolls, Illusion Powder, and Conditions', () => {
  // Verify exact deck sizes (30 Villain, 15 Fate) and 4 locations
  const def = VILLAINS.dr_facilier;
  const villainTotal = def.villainDeck.reduce((sum, entry) => sum + entry.copies, 0);
  const fateTotal = def.fateDeck.reduce((sum, entry) => sum + entry.copies, 0);
  assert.equal(villainTotal, 30);
  assert.equal(fateTotal, 15);
  assert.equal(def.locations.length, 4);
  assert.equal(deVillano('Dr. Facilier'), 'del Dr. Facilier');
  assert.equal(aVillano('Dr. Facilier'), 'al Dr. Facilier');

  // Create Dr. Facilier (P0) vs Prince John (P1)
  let state = createGame('dr_facilier', 'prince_john', 'local', 'normal', 101);
  assert.equal(state.players[0].fortunePile?.length ?? 0, 0);
  assert.equal(controlsTalisman(state.players[0]), false);
  assert.equal(isRuleNewOrleansInFortunePile(state.players[0]), false);

  // Move to Voodoo Emporium (loc 0) -> Play Talisman, Friends on the Other Side, Rule New Orleans, The Cards Will Tell
  const makeVillainCard = (defId: string, uid: string) => {
    const entry = def.villainDeck.find((e) => e.defId === defId)!;
    return {
      uid,
      defId: entry.defId,
      name: entry.name,
      type: entry.type,
      cost: entry.cost,
      strength: entry.strength,
      description: entry.description,
      effectKey: entry.effectKey,
      isDualAllyItem: entry.isDualAllyItem,
      cannotEnterFortunePile: entry.cannotEnterFortunePile,
    };
  };
  const makeFateHero = (defId: string, uid: string) => {
    const entry = def.fateDeck.find((e) => e.defId === defId)!;
    return {
      uid,
      defId: entry.defId,
      name: entry.name,
      type: entry.type,
      strength: entry.strength,
      description: entry.description,
      effectKey: entry.effectKey,
    };
  };

  // 1. Talisman attach to Hero with Strength <= 3 & return to Facilier when Hero is defeated
  const talisman = makeVillainCard('df_talisman', 'df_talisman_1');
  const ruleNO = makeVillainCard('df_rule_new_orleans', 'df_rno_1');
  const friends = makeVillainCard('df_friends_other_side', 'df_fos_1');
  const cardsTell = makeVillainCard('df_the_cards_will_tell', 'df_tcwt_1');
  const masked = makeVillainCard('df_masked_spirits', 'df_ms_1');
  const shadowMan = makeVillainCard('df_shadow_man', 'df_sm_1');
  const frogForm = makeVillainCard('df_frog_form', 'df_ff_1');
  const cane = makeVillainCard('df_cane', 'df_cane_1');
  const illusion = makeVillainCard('df_illusion_powder', 'df_ip_1');
  const lawrence = makeVillainCard('df_lawrence', 'df_law_1');
  const voodooDolls = makeVillainCard('df_voodoo_dolls', 'df_vd_1');
  const sleight = makeVillainCard('df_sleight_of_hand', 'df_soh_1');

  const tiana = makeFateHero('df_f_tiana', 'hero_tiana'); // Str 5 (too strong for Talisman until Frog Form)
  const louis = makeFateHero('df_f_louis', 'hero_louis'); // Str 3 (steals Talisman on play)
  const mamaOdie = makeFateHero('df_f_mama_odie', 'hero_mama'); // Str 4

  state = {
    ...state,
    phase: 'actions',
    players: state.players.map((p, idx) =>
      idx === 0
        ? {
            ...p,
            currentLocation: 0,
            power: 20,
            hand: [talisman, ruleNO, friends, cardsTell, frogForm, cane, illusion, sleight],
            fortunePile: [],
            locations: p.locations.map((loc, li) =>
              li === 0
                ? { ...loc, heroes: [tiana], allies: [shadowMan], items: [voodooDolls] }
                : li === 1
                ? { ...loc, heroes: [mamaOdie], allies: [lawrence] }
                : loc
            ),
          }
        : p
    ),
  };

  // Tiana increases Facilier's card cost by +1 while in Realm
  assert.equal(hasTianaInRealm(state.players[0]), true);
  assert.equal(getEffectiveCardCost(state.players[0], talisman), 4); // base 3 + 1 from Tiana

  // Attach Frog Form to Tiana: reduces Tiana's Strength by 2 (4 -> 2)
  const playSlot0 = state.players[0].locations[0].actions.find((a) => a.type === 'play_card')!;
  state = selectCardToPlay({ ...state, pending: { type: 'play_card_select', slotId: playSlot0.id } }, frogForm.uid);
  assert.equal(state.pending?.type, 'frog_form_attach');
  state = resolveFrogFormAttach(state, 0, tiana.uid);
  assert.equal(state.pending, null);
  assert.equal(getHeroEffectiveStrength(state.players[0].locations[0], state.players[0].locations[0].heroes[0], state.players[0]), 2);
  // Tiana still increases Facilier's card cost by +1 while in Realm
  assert.equal(hasTianaInRealm(state.players[0]), true);
  assert.equal(getEffectiveCardCost(state.players[0], talisman), 4);

  // Play Talisman to Voodoo Emporium (loc 0): Facilier controls it
  state = resolvePlayCard(
    { ...state, pending: { type: 'play_card_select', slotId: 'free_slot_1' } },
    talisman.uid,
    0
  );
  assert.equal(controlsTalisman(state.players[0]), true);

  // Play Ray (Str 1 <= 3) via Fate -> Ray automatically attaches the Talisman into stolenItems!
  const rayHero = makeFateHero('df_f_ray', 'hero_ray_talisman');
  const fateRevealRay = {
    ...state,
    activePlayerIndex: 1,
    phase: 'actions' as const,
    pending: {
      type: 'fate_choose' as const,
      slotId: 'pj_fate',
      targetPlayerIndex: 0,
      revealedCards: [rayHero],
    },
  };
  let afterRay = resolveFateChoice(fateRevealRay, rayHero.uid, 2);
  // Lawrence reactive prompt appears because Lawrence is at loc 1 and Hero played at loc 2
  assert.equal(afterRay.pending?.type, 'lawrence_move_prompt');
  afterRay = resolveLawrenceMove(afterRay, true);
  assert.equal(afterRay.players[0].locations[2].allies.some((a) => a.uid === lawrence.uid), true);
  assert.equal(afterRay.pending, null);
  assert.equal(controlsTalisman(afterRay.players[0]), false);
  assert.equal(afterRay.players[0].locations[2].heroes[0].stolenItems?.[0].defId, 'df_talisman');

  // Defeat Ray with Lawrence (Str 3 >= 1): Talisman returns to Facilier's Realm!
  let defeatState: typeof afterRay = {
    ...afterRay,
    activePlayerIndex: 0,
    phase: 'actions',
    players: afterRay.players.map((p, i) => (i === 0 ? { ...p, currentLocation: 2 } : p)),
    pending: { type: 'vanquish_select', slotId: 'v_slot', selectedAllyUids: [] },
  };
  defeatState = resolveVanquish(defeatState, 2, rayHero.uid, [lawrence.uid]);
  assert.equal(controlsTalisman(defeatState.players[0]), true);

  // Moving Dr. Facilier to Louis's location (loc 3) triggers louis_fortune_pick (skipping cannotEnterFortunePile)!
  assert.equal(
    getFacilierHandCardsForLouis(defeatState.players[0]).some((c) => c.cannotEnterFortunePile),
    false
  );
  let moveToLouis: typeof defeatState = {
    ...defeatState,
    activePlayerIndex: 0,
    phase: 'move',
    players: defeatState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 2,
            locations: p.locations.map((loc, li) => (li === 3 ? { ...loc, heroes: [louis] } : loc)),
          }
        : p
    ),
  };
  moveToLouis = moveVillain(moveToLouis, 3);
  assert.equal(moveToLouis.pending?.type, 'louis_fortune_pick');
  moveToLouis = resolveLouisFortunePick(moveToLouis, friends.uid);
  assert.equal(moveToLouis.pending, null);
  assert.equal(moveToLouis.players[0].fortunePile?.some((c) => c.uid === friends.uid), true);

  // Test Cane: play Cane at loc 0, then use Cane on an adjacent non-Fate uncovered action (loc 1 bottom row)
  state = resolvePlayCard(
    { ...state, pending: { type: 'play_card_select', slotId: 'free_slot_cane' } },
    cane.uid,
    0
  );
  assert.equal(canUseCane(state), true);
  state = openCaneAction(state);
  assert.equal(state.pending?.type, 'cane_select_action');
  // Top-row gain_power at loc 1 is covered by Mama Odie, so Cane cannot execute it
  const loc1GainCovered = state.players[0].locations[1].actions.find((a) => a.type === 'gain_power')!;
  const blockedAttempt = resolveCaneAction(state, 1, loc1GainCovered.id);
  assert.equal(blockedAttempt.pending?.type, 'cane_select_action');
  // Uncovered bottom-row action at loc 1 works and consumes Cane for the turn
  const loc1Bottom = state.players[0].locations[1].actions.find((a) => a.position === 'bottom' && a.type !== 'fate')!;
  state = resolveCaneAction(state, 1, loc1Bottom.id);
  assert.notEqual(state.pending?.type, 'cane_select_action');
  assert.equal(canUseCane(state), false); // Once per turn

  // Test Shadow Man escort when moving from loc 0 -> loc 1
  let moveState: typeof state = {
    ...state,
    phase: 'move',
    pending: null,
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 0,
            usedActionSlotIds: [],
            locations: p.locations.map((loc, li) =>
              li === 0 ? { ...loc, allies: [shadowMan, voodooDolls], items: [] } : loc
            ),
          }
        : p
    ),
  };
  moveState = moveVillain(moveState, 1);
  assert.equal(moveState.pending?.type, 'shadow_man_escort');
  moveState = resolveShadowManEscort(moveState, true);
  assert.equal(moveState.players[0].locations[1].allies.some((a) => a.uid === shadowMan.uid), true);

  // Test Voodoo Dolls mirror hero movement when Voodoo Dolls moves loc 0 -> loc 1 (+1)
  let vdMoveState: typeof moveState = {
    ...moveState,
    phase: 'actions',
    pending: { type: 'move_ally_item', slotId: 'move_vd' },
  };
  vdMoveState = resolveMoveAllyOrItem(vdMoveState, 0, voodooDolls.uid, 1);
  assert.equal(vdMoveState.pending?.type, 'voodoo_dolls_move_hero');
  vdMoveState = resolveVoodooDollsMoveHero(vdMoveState, 0, tiana.uid);
  assert.equal(vdMoveState.pending, null);
  assert.equal(vdMoveState.players[0].locations[1].heroes.some((h) => h.uid === tiana.uid), true);

  // Test Masked Spirits dual Ally/Item type & Fortune override (cancels Rule New Orleans if revealed together!)
  let maskedTest: typeof state = {
    ...state,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 10,
            fortunePile: [ruleNO, masked, friends],
            hand: [cardsTell],
            locations: p.locations.map((loc) => ({ ...loc, heroes: [] })),
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'slot_tcwt_1' },
  };
  assert.equal(masked.isDualAllyItem, true);
  maskedTest = selectCardToPlay(maskedTest, cardsTell.uid);
  assert.equal(maskedTest.pending?.type, 'the_cards_will_tell_resolve');
  if (maskedTest.pending?.type === 'the_cards_will_tell_resolve') {
    assert.equal(maskedTest.pending.hasMaskedSpirits, true);
  }
  maskedTest = resolveTheCardsWillTellStep(maskedTest);
  assert.equal(maskedTest.pending, null);
  assert.equal(maskedTest.status, 'playing'); // Masked Spirits cancelled Rule New Orleans!
  assert.equal(maskedTest.players[0].villainDiscard.some((c) => c.uid === masked.uid), true);
  assert.equal(maskedTest.players[0].fortunePile?.some((c) => c.uid === ruleNO.uid), true);

  // Test Mama Odie caps The Cards Will Tell to 2 cards instead of 3
  let mamaTest: typeof state = {
    ...state,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 10,
            fortunePile: [friends, ruleNO, illusion],
            hand: [cardsTell],
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'slot_mama_tcwt' },
  };
  assert.equal(hasMamaOdieInRealm(mamaTest.players[0]), true);
  mamaTest = selectCardToPlay(mamaTest, cardsTell.uid);
  assert.equal(mamaTest.pending?.type, 'the_cards_will_tell_resolve');
  if (mamaTest.pending?.type === 'the_cards_will_tell_resolve') {
    assert.equal(mamaTest.pending.revealed.length, 2); // Mama Odie reduces 3 -> 2
  }

  // Test Illusion Powder (Item): triggers when a Hero is defeated at Illusion Powder's location
  const powderHero = makeFateHero('df_f_ray', 'hero_powder');
  let illusionTest: typeof state = {
    ...state,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 2,
            power: 10,
            fortunePile: [masked, friends, ruleNO],
            locations: p.locations.map((loc, li) =>
              li === 2 ? { ...loc, items: [illusion], heroes: [powderHero], allies: [lawrence] } : loc
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: 'slot_ip', selectedAllyUids: [] },
  };
  illusionTest = resolveVanquish(illusionTest, 2, powderHero.uid, [lawrence.uid]);
  assert.equal(illusionTest.pending?.type, 'illusion_powder_clean');
  illusionTest = resolveIllusionPowderClean(illusionTest, [masked.uid]);
  assert.equal(illusionTest.pending, null);
  assert.equal(illusionTest.players[0].fortunePile?.some((c) => c.uid === masked.uid), false);

  // Test Sleight of Hand: reveals top 3 cards from Villain deck, puts 1 into hand and discards the rest
  let sleightTest: typeof state = {
    ...state,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 10,
            hand: [sleight],
            fortunePile: [],
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'slot_soh' },
  };
  sleightTest = selectCardToPlay(sleightTest, sleight.uid);
  assert.equal(sleightTest.pending?.type, 'sleight_of_hand_pick');
  if (sleightTest.pending?.type === 'sleight_of_hand_pick') {
    const pickUid = sleightTest.pending.revealed[0].uid;
    sleightTest = resolveSleightOfHandPick(sleightTest, pickUid);
    assert.equal(sleightTest.pending, null);
    assert.equal(sleightTest.players[0].hand.some((c) => c.uid === pickUid), true);
  }

  // Test Rule New Orleans + Talisman controlled -> INSTANT VICTORY!
  let winTest: typeof state = {
    ...state,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 10,
            fortunePile: [ruleNO],
            hand: [cardsTell],
            locations: p.locations.map((loc, li) =>
              li === 0 ? { ...loc, heroes: [], items: [talisman] } : { ...loc, heroes: [] }
            ),
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'slot_win' },
  };
  assert.equal(controlsTalisman(winTest.players[0]), true);
  assert.equal(isRuleNewOrleansInFortunePile(winTest.players[0]), true);
  winTest = selectCardToPlay(winTest, cardsTell.uid);
  assert.equal(winTest.pending?.type, 'the_cards_will_tell_resolve');
  winTest = resolveTheCardsWillTellStep(winTest, ruleNO.uid);
  assert.equal(winTest.status, 'gameover');
  assert.equal(winTest.winnerIndex, 0);

  // Test Terror & Desperation Conditions
  const terror = makeVillainCard('df_terror', 'df_terror_1');
  const desperation = makeVillainCard('df_desperation', 'df_desp_1');
  const recoveredAlly = makeVillainCard('df_shadow_spirits', 'df_ss_1');
  let condState = createGame('prince_john', 'dr_facilier', 'local', 'normal', 202);
  condState = {
    ...condState,
    players: condState.players.map((p, i) =>
      i === 1
        ? {
            ...p,
            hand: [terror, desperation],
            villainDiscard: [recoveredAlly],
            fortunePile: [ruleNO],
          }
        : p
    ),
    pending: {
      type: 'terror_recover_card',
      playerIndex: 1,
      conditionCardUid: terror.uid,
    },
  };
  condState = resolveTerrorRecover(condState, recoveredAlly.uid);
  assert.equal(condState.players[1].hand.some((c) => c.uid === recoveredAlly.uid), true);

  condState = {
    ...condState,
    pending: {
      type: 'desperation_pick_fortune',
      playerIndex: 1,
      conditionCardUid: desperation.uid,
    },
  };
  condState = resolveDesperationPick(condState, ruleNO.uid);
  assert.equal(condState.players[1].hand.some((c) => c.uid === ruleNO.uid), true);
  assert.equal(condState.players[1].fortunePile?.length ?? 0, 0);
});

test('Dr. Facilier Fate cards (Eudora, Ray, Naveen, Big Daddy, Juju, Charlotte, Almost There, The Evening Star)', () => {
  const def = VILLAINS.dr_facilier;
  const makeVillainCard = (defId: string, uid: string) => {
    const entry = def.villainDeck.find((e) => e.defId === defId)!;
    return {
      uid,
      defId: entry.defId,
      name: entry.name,
      type: entry.type,
      cost: entry.cost,
      strength: entry.strength,
      description: entry.description,
      effectKey: entry.effectKey,
      isDualAllyItem: entry.isDualAllyItem,
      cannotEnterFortunePile: entry.cannotEnterFortunePile,
    };
  };
  const makeFateCard = (defId: string, uid: string) => {
    const entry = def.fateDeck.find((e) => e.defId === defId)!;
    return {
      uid,
      defId: entry.defId,
      name: entry.name,
      type: entry.type,
      strength: entry.strength,
      description: entry.description,
      effectKey: entry.effectKey,
    };
  };

  let state = createGame('dr_facilier', 'prince_john', 'local', 'normal', 303);
  const ray = makeFateCard('df_f_ray', 'f_ray');
  const charlotte = makeFateCard('df_f_charlotte', 'f_charlotte');
  const bigDaddy = makeFateCard('df_f_big_daddy', 'f_bigdaddy');
  const juju = makeFateCard('df_f_juju', 'f_juju');
  const naveen = makeFateCard('df_f_naveen', 'f_naveen');
  const eudora = makeFateCard('df_f_eudora', 'f_eudora');
  const eveningStar = makeFateCard('df_f_evening_star', 'f_estar');
  const ruleNO = makeVillainCard('df_rule_new_orleans', 'v_rno');
  const cane = makeVillainCard('df_cane', 'v_cane');
  const masked = makeVillainCard('df_masked_spirits', 'v_masked');
  const shadow = makeVillainCard('df_shadow_man', 'v_shadow');
  const frog = makeVillainCard('df_frog_form', 'v_frog');

  state = {
    ...state,
    activePlayerIndex: 1,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            fortunePile: [ruleNO],
            locations: p.locations.map((loc, li) =>
              li === 0
                ? { ...loc, items: [cane], allies: [shadow, masked], heroes: [] }
                : li === 1
                ? { ...loc, heroes: [{ ...eudora, frogForms: [frog] }] }
                : loc
            ),
          }
        : p
    ),
  };

  // 1. Juju stealable items include Cane, Masked Spirits (dual Ally/Item!), and Frog Form attached to Eudora
  const stealableLoc0 = getJujuStealableItems(state.players[0].locations[0]);
  const stealableLoc1 = getJujuStealableItems(state.players[0].locations[1]);
  assert.equal(stealableLoc0.some((e) => e.item.uid === cane.uid), true);
  assert.equal(stealableLoc0.some((e) => e.item.uid === masked.uid && e.sourceKind === 'dual_ally'), true);
  assert.equal(stealableLoc1.some((e) => e.item.uid === frog.uid && e.sourceKind === 'frog_form'), true);

  // Play Juju stealing Frog Form from Eudora into Fortune Pile
  let jujuState: typeof state = {
    ...state,
    pending: {
      type: 'fate_choose',
      slotId: 'pj_f1',
      targetPlayerIndex: 0,
      revealedCards: [juju],
    },
  };
  jujuState = resolveFateChoice(jujuState, juju.uid, 1, {
    jujuItemRef: { locIdx: 1, itemUid: frog.uid, sourceKind: 'frog_form', hostHeroUid: eudora.uid },
  });
  assert.equal(jujuState.players[0].fortunePile?.some((c) => c.uid === frog.uid), true);
  assert.equal(jujuState.players[0].locations[1].heroes[0].frogForms?.length ?? 0, 0);

  // 2. Big Daddy takes Rule New Orleans from Fortune Pile and puts it on top of Facilier's Villain deck
  let bdState: typeof state = {
    ...state,
    pending: {
      type: 'fate_choose',
      slotId: 'pj_f2',
      targetPlayerIndex: 0,
      revealedCards: [bigDaddy],
    },
  };
  bdState = resolveFateChoice(bdState, bigDaddy.uid, 0, { bigDaddyFortuneUid: ruleNO.uid });
  assert.equal(bdState.players[0].fortunePile?.some((c) => c.uid === ruleNO.uid), false);
  assert.equal(bdState.players[0].villainDeck[0]?.uid, ruleNO.uid);

  // 3. The Evening Star puts Shadow Man (Ally) into Fortune Pile
  let esState: typeof state = {
    ...state,
    pending: {
      type: 'fate_choose',
      slotId: 'pj_f3',
      targetPlayerIndex: 0,
      revealedCards: [eveningStar],
    },
  };
  esState = resolveFateChoice(esState, eveningStar.uid, 0, {
    eveningStarAllyRef: { locIdx: 0, allyUid: shadow.uid },
  });
  assert.equal(esState.players[0].fortunePile?.some((c) => c.uid === shadow.uid), true);

  // 4. Ray allows playing BOTH revealed Fate cards! (Ray + Charlotte -> Charlotte triggers facilier_scry_fortune)
  let rayState: typeof state = {
    ...state,
    pending: {
      type: 'fate_choose',
      slotId: 'pj_f4',
      targetPlayerIndex: 0,
      revealedCards: [ray, charlotte],
      sleepyCanPlayBoth: true,
    },
  };
  rayState = resolveFateChoice(rayState, ray.uid, 0);
  // Because Ray was revealed, the second card (Charlotte) remains queued in fate_choose!
  assert.equal(rayState.pending?.type, 'fate_choose');
  if (rayState.pending?.type === 'fate_choose') {
    assert.equal(rayState.pending.revealedCards.length, 1);
    assert.equal(rayState.pending.revealedCards[0].uid, charlotte.uid);
  }
  rayState = resolveFateChoice(rayState, charlotte.uid, 2);
  assert.equal(rayState.pending?.type, 'facilier_scry_fortune');
  if (rayState.pending?.type === 'facilier_scry_fortune') {
    const first = rayState.pending.revealed[0];
    const second = rayState.pending.revealed[1];
    rayState = resolveFacilierScryFortune(
      rayState,
      first && !first.cannotEnterFortunePile ? [first.uid] : [],
      second ? [second.uid] : []
    );
  }
  assert.equal(rayState.pending, null);

  // 5. Naveen moves Heroes at his played location to adjacent locations
  let naveenState: typeof state = {
    ...state,
    pending: {
      type: 'fate_choose',
      slotId: 'pj_f5',
      targetPlayerIndex: 0,
      revealedCards: [naveen],
    },
  };
  naveenState = resolveFateChoice(naveenState, naveen.uid, 1, {
    naveenMoves: [{ fromLocIdx: 1, heroUid: eudora.uid, toLocIdx: 2 }],
  });
  assert.equal(naveenState.players[0].locations[2].heroes.some((h) => h.uid === eudora.uid), true);
  assert.equal(naveenState.players[0].locations[1].heroes.some((h) => h.uid === naveen.uid), true);

  // 6. Defeating Eudora triggers opponent revealing top Fate card (in 3p, chooses opponent first!)
  let eudora3p = createGame(
    [
      { villainId: 'dr_facilier', isAi: false },
      { villainId: 'prince_john', isAi: true },
      { villainId: 'jafar', isAi: true },
    ],
    'ai',
    'normal',
    404
  );
  const killerAlly = makeVillainCard('df_lawrence', 'v_law_e');
  eudora3p = {
    ...eudora3p,
    phase: 'actions',
    players: eudora3p.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 1,
            locations: p.locations.map((loc, li) =>
              li === 1 ? { ...loc, heroes: [eudora], allies: [killerAlly] } : loc
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: 'v_eudora', selectedAllyUids: [] },
  };
  eudora3p = resolveVanquish(eudora3p, 1, eudora.uid, [killerAlly.uid]);
  assert.equal(eudora3p.pending?.type, 'eudora_choose_opponent');
  eudora3p = resolveEudoraOpponentSelect(eudora3p, 1);
  // Opponent 1 is AI -> isAiPendingActor must detect cross-turn AI resolution!
  assert.equal(eudora3p.pending?.type, 'fate_choose');
  assert.equal(isAiPendingActor(eudora3p), true);
  assert.equal(isWaitingForHumanPending(eudora3p), false);
  const afterAiEudora = computeNextAiStep(eudora3p);
  assert.notEqual(afterAiEudora, eudora3p);
});

test('Dr. Facilier AI (Normal & Cunning) completes 2-player and 4-player matches cleanly with zero softlocks', () => {
  for (const difficulty of ['normal', 'cunning'] as const) {
    let sim = createGame('dr_facilier', 'captain_hook', 'ai', difficulty, 9001);
    sim.players[0].isAi = true;
    let steps = 0;
    let dfTurns = 0;
    let prev = sim.activePlayerIndex;
    while (sim.status === 'playing' && steps < 180) {
      const next = computeNextAiStep(sim);
      assert.notEqual(next, sim, `Dr. Facilier (${difficulty}) stalled at step ${steps} pending=${sim.pending?.type}`);
      if (prev === 0 && next.activePlayerIndex === 1) dfTurns++;
      prev = next.activePlayerIndex;
      sim = next;
      steps++;
    }
    assert.ok(dfTurns >= 4 || sim.status === 'gameover', `Dr. Facilier (${difficulty}) completed ${dfTurns} turns`);
  }

  // 4-player match with Dr. Facilier + 3 other Villains
  let four = createGame(
    [
      { villainId: 'dr_facilier', isAi: true },
      { villainId: 'evil_queen', isAi: true },
      { villainId: 'maleficent', isAi: true },
      { villainId: 'jafar', isAi: true },
    ],
    'ai',
    'cunning',
    9002
  );
  const seen = new Set<number>([four.activePlayerIndex]);
  let steps = 0;
  while (four.status === 'playing' && steps < 220) {
    const next = computeNextAiStep(four);
    assert.notEqual(next, four, `4-player Dr. Facilier stalled at step ${steps} pending=${four.pending?.type}`);
    seen.add(next.activePlayerIndex);
    four = next;
    steps++;
  }
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3]);
});

test('Official Ratigan Villain rules: 30/15 decks, Robot Queen discounts (Tools, Flaversham, Gears), Airship ferry, Superior Mind win & Mouse Queen block, Sabotage cost<=3, Basil flip to The Rat & immediate win on Basil defeat, Devious, Extravagant, Marvelous Trap, Olivia, Fidget', () => {
  const mkV = (defId: string, uid: string) => {
    const def = VILLAINS.ratigan.villainDeck.find((c) => c.defId === defId);
    assert.ok(def, `Missing Ratigan villain card ${defId}`);
    return { ...def, uid };
  };
  const mkF = (defId: string, uid: string) => {
    const def = VILLAINS.ratigan.fateDeck.find((c) => c.defId === defId);
    assert.ok(def, `Missing Ratigan fate card ${defId}`);
    return { ...def, uid };
  };

  // 1. Verify official 4 locations & deck counts (30 Villain / 15 Fate)
  let state = createGame('ratigan', 'prince_john', 'local', 'normal', 10101);
  const rt = state.players[0];
  assert.equal(
    rt.locations.map((l) => l.id).join(','),
    'rt_secret_lair,rt_toy_shop,rt_big_ben,rt_buckingham'
  );
  assert.equal(rt.villainDeck.length + rt.hand.length, 30);
  assert.equal(rt.fateDeck.length, 15);
  assert.equal(rt.ratiganObjective, 'superior_mind');

  // 2. Robot Queen cost discounts: base 15, Tools (-1), Flaversham at Secret Lair (-3), 2 Gears (-6) => 5 Power
  const robotQueen = mkV('rt_robot_queen', 'rq_1');
  const tools = mkV('rt_tools', 'tl_1');
  const gears1 = mkV('rt_gears', 'gr_1');
  const gears2 = mkV('rt_gears', 'gr_2');
  const flaversham = mkF('rt_f_flaversham', 'fv_1');
  state = {
    ...state,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 5,
            currentLocation: 0,
            hand: [robotQueen],
            locations: p.locations.map((l, li) =>
              li === 0
                ? { ...l, items: [tools, gears1, gears2], heroes: [flaversham] }
                : l
            ),
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'test_rq' },
  };
  assert.equal(hasRatiganFlavershamAtSecretLair(state.players[0]), true);
  assert.equal(getEffectiveCardCost(state.players[0], robotQueen), 11); // 15 - 1 (Tools) - 3 (Flaversham)
  state = resolvePlayCard(state, robotQueen.uid, 0);
  assert.equal(state.pending?.type, 'gears_discount_select');
  state = resolveGearsDiscount(state, [gears1.uid, gears2.uid]);
  assert.equal(state.players[0].power, 0);
  assert.equal(
    state.players[0].locations[0].items.some((i) => i.uid === robotQueen.uid),
    true
  );
  assert.equal(
    state.players[0].villainDiscard.some((c) => c.uid === gears1.uid),
    true
  );

  // 3. Airship ferries Robot Queen from Secret Lair to Buckingham Palace; Mouse Queen blocks win
  const airship = mkV('rt_airship', 'air_1');
  state = {
    ...state,
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 1,
            locations: p.locations.map((l, li) =>
              li === 0 ? { ...l, items: [...l.items, airship] } : l
            ),
          }
        : p
    ),
    pending: {
      type: 'airship_activate_select',
      slotId: 'air_slot',
      fromLocIdx: 0,
      airshipUid: airship.uid,
    },
  };
  state = resolveAirshipActivate(state, 3, { kind: 'item', uid: robotQueen.uid });
  assert.equal(
    state.players[0].locations[3].items.some((i) => i.uid === robotQueen.uid),
    true
  );
  assert.equal(isRatiganSuperiorMindReady(state.players[0]), true);
  assert.equal(isRatiganVictoryReady(state.players[0]), true);

  // Mouse Queen blocks victory
  const mouseQueen = mkF('rt_f_mouse_queen', 'mq_1');
  state = {
    ...state,
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 2 ? { ...l, heroes: [mouseQueen] } : l
            ),
          }
        : p
    ),
  };
  assert.equal(hasRatiganMouseQueenInRealm(state.players[0]), true);
  assert.equal(isRatiganSuperiorMindReady(state.players[0]), false);

  // Remove Mouse Queen -> start-of-turn win triggers when Ratigan's next turn starts!
  state = {
    ...state,
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) => (li === 2 ? { ...l, heroes: [] } : l)),
          }
        : p
    ),
  };
  let winCheck = endTurn(state); // PJ's turn (handoff in local mode)
  winCheck = confirmLocalHandoff(winCheck);
  winCheck = moveVillain(winCheck, 1);
  winCheck = endTurn(winCheck); // Back to Ratigan start of turn!
  assert.equal(winCheck.status, 'gameover');
  assert.equal(winCheck.winnerIndex, 0);

  // 4. Sabotage cannot hit Robot Queen (Cost 15), only Cost <= 3 items at a location with a Hero
  const cheapGear = mkV('rt_gears', 'gr_sab');
  const sabState = {
    ...state,
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 3
                ? { ...l, items: [robotQueen, cheapGear], heroes: [mkF('rt_f_queens_guards', 'qg_1')] }
                : l
            ),
          }
        : p
    ),
  };
  const sabTargets = getRatiganSabotageTargets(sabState.players[0]);
  assert.equal(sabTargets.some((t) => t.item.uid === robotQueen.uid), false);
  assert.equal(sabTargets.some((t) => t.item.uid === cheapGear.uid), true);

  // 5. Basil discards Robot Queen -> permanently flips Objective to 'the_rat'; defeating Basil wins immediately!
  const basil = mkF('rt_f_basil', 'basil_1');
  let ratState: typeof state = {
    ...state,
    activePlayerIndex: 1,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 3 ? { ...l, items: [robotQueen], heroes: [] } : l
            ),
          }
        : p
    ),
    pending: {
      type: 'fate_choose',
      slotId: 'f_basil',
      targetPlayerIndex: 0,
      revealedCards: [basil],
    },
  };
  ratState = resolveFateChoice(ratState, basil.uid, 3, {
    basilDiscardItemRef: { locIdx: 3, itemUid: robotQueen.uid },
  });
  assert.equal(ratState.players[0].ratiganObjective, 'the_rat');
  assert.equal(
    ratState.players[0].locations[3].items.some((i) => i.uid === robotQueen.uid),
    false
  );

  // Defeat Basil with two Ruffians/Felicia-level strength (6+)
  const fel1 = mkV('rt_felicia', 'fel_k1');
  const fel2 = mkV('rt_ruffians', 'ruf_k1');
  ratState = {
    ...ratState,
    activePlayerIndex: 0,
    phase: 'actions',
    players: ratState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 3,
            locations: p.locations.map((l, li) =>
              li === 3 ? { ...l, allies: [fel1, fel2] } : l
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: 'vanq_basil', selectedAllyUids: [] },
  };
  ratState = resolveVanquish(ratState, 3, basil.uid, [fel1.uid, fel2.uid]);
  assert.equal(ratState.players[0].ratiganBasilDefeated, true);
  assert.equal(ratState.status, 'gameover');
  assert.equal(ratState.winnerIndex, 0);

  // 6. Devious condition limits Fate reveal to 1 card; Extravagant recovers Item on 3+ Power gain
  const devious = mkV('rt_devious', 'dev_1');
  const extravagant = mkV('rt_extravagant', 'ext_1');
  const bellDisc = mkV('rt_bell', 'bell_d1');
  let condState = createGame('ratigan', 'prince_john', 'local', 'normal', 10102);
  condState = {
    ...condState,
    activePlayerIndex: 1,
    phase: 'actions',
    players: condState.players.map((p, i) =>
      i === 0
        ? { ...p, hand: [devious, extravagant], villainDiscard: [bellDisc] }
        : { ...p, currentLocation: 2 }
    ),
  };
  // Opponent triggers Fate -> Devious prompt
  const fateSlot = getLocationActionStates(condState.players[1], 2).find(
    (s) => s.slot.type === 'fate' && s.available
  );
  if (fateSlot) {
    condState = triggerActionSlot(condState, fateSlot.slot.id);
    assert.equal(condState.pending?.type, 'condition_prompt');
    if (condState.pending?.type === 'condition_prompt') {
      assert.equal(condState.pending.conditionKind, 'devious');
    }
    condState = resolveConditionPrompt(condState, true);
    assert.equal(condState.pending?.type, 'fate_choose');
    if (condState.pending?.type === 'fate_choose') {
      assert.equal(condState.pending.revealedCards.length, 1);
    }
  }
  // Opponent gains 3+ Power -> Extravagant prompt -> recover Bell from discard
  let extState = createGame('ratigan', 'prince_john', 'local', 'normal', 10103);
  extState = {
    ...extState,
    activePlayerIndex: 1,
    phase: 'actions',
    players: extState.players.map((p, i) =>
      i === 0
        ? { ...p, hand: [extravagant], villainDiscard: [bellDisc] }
        : { ...p, currentLocation: 1 } // Ramparts: gain 3 Power
    ),
  };
  const powSlot = getLocationActionStates(extState.players[1], 1).find(
    (s) => s.slot.type === 'gain_power' && (s.slot.amount ?? 0) >= 3 && s.available
  );
  if (powSlot) {
    extState = triggerActionSlot(extState, powSlot.slot.id);
    assert.equal(extState.pending?.type, 'condition_prompt');
    if (extState.pending?.type === 'condition_prompt') {
      assert.equal(extState.pending.conditionKind, 'extravagant');
    }
    extState = resolveConditionPrompt(extState, true);
    assert.equal(extState.pending?.type, 'extravagant_pick_item');
    extState = resolveExtravagantPickItem(extState, bellDisc.uid);
    assert.equal(extState.players[0].hand.some((c) => c.uid === bellDisc.uid), true);
  }

  // 7. Marvelous Trap must be activated (1 Power) -> fires before Ratigan moves on next turn, defeating all Heroes there
  const trap = mkV('rt_marvelous_trap', 'trap_1');
  let trapState = createGame('ratigan', 'prince_john', 'local', 'normal', 10104);
  const weakHero = mkF('rt_f_dawson', 'daw_t');
  trapState = {
    ...trapState,
    phase: 'actions',
    players: trapState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 5,
            currentLocation: 1,
            hand: [trap],
            locations: p.locations.map((l, li) => (li === 1 ? { ...l, heroes: [weakHero] } : l)),
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'trap_slot' },
  };
  trapState = resolvePlayCard(trapState, trap.uid, 1);
  assert.equal(Boolean(trapState.players[0].locations[1].items[0]?.trapArmed), false);
  trapState = {
    ...trapState,
    pending: { type: 'activate_select', slotId: 'act_trap' },
  };
  trapState = resolveActivateCard(trapState, 1, trap.uid);
  assert.equal(trapState.players[0].locations[1].items[0]?.trapArmed, true);
  // Move Ratigan on turn -> armed trap fires BEFORE the move, defeating Dawson and discarding Trap!
  trapState = { ...trapState, phase: 'move' };
  trapState = moveVillain(trapState, 2);
  assert.equal(trapState.players[0].locations[1].heroes.some((h) => h.uid === weakHero.uid), false);
  assert.equal(trapState.players[0].locations[1].items.some((i) => i.uid === trap.uid), false);

  // 8. Olivia defeat in 3-player game asks Ratigan which opponent reveals top Fate card
  let olivia3p = createGame(
    [
      { villainId: 'ratigan', isAi: false },
      { villainId: 'prince_john', isAi: true },
      { villainId: 'jafar', isAi: true },
    ],
    'ai',
    'normal',
    10105
  );
  const olivia = mkF('rt_f_olivia', 'oli_1');
  const killer = mkV('rt_ruffians', 'ruf_o1');
  olivia3p = {
    ...olivia3p,
    phase: 'actions',
    players: olivia3p.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 2,
            locations: p.locations.map((l, li) =>
              li === 2 ? { ...l, heroes: [olivia], allies: [killer] } : l
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: 'vanq_oli', selectedAllyUids: [] },
  };
  olivia3p = resolveVanquish(olivia3p, 2, olivia.uid, [killer.uid]);
  assert.equal(olivia3p.pending?.type, 'olivia_defeated_choose_opponent');
  olivia3p = resolveOliviaOpponentSelect(olivia3p, 1);
  assert.equal(olivia3p.pending?.type, 'fate_choose');
  assert.equal(isAiPendingActor(olivia3p), true);
  assert.equal(isWaitingForHumanPending(olivia3p), false);
  const afterOliAi = computeNextAiStep(olivia3p);
  assert.notEqual(afterOliAi, olivia3p);

  // 9. Fidget summons Flaversham from Fate deck/discard to Flaversham's Toy Shop (index 1)
  let fidState = createGame('ratigan', 'prince_john', 'local', 'normal', 10106);
  const fidget = mkV('rt_fidget', 'fid_1');
  fidState = {
    ...fidState,
    phase: 'actions',
    players: fidState.players.map((p, i) =>
      i === 0 ? { ...p, power: 5, currentLocation: 1, hand: [fidget] } : p
    ),
    pending: { type: 'play_card_select', slotId: 'fid_slot' },
  };
  fidState = resolvePlayCard(fidState, fidget.uid, 0);
  assert.equal(
    fidState.players[0].locations[1].heroes.some((h) => h.effectKey === 'flaversham_discount'),
    true
  );
});

test('Ratigan AI (Normal & Cunning) completes 2-player and 4-player matches cleanly with zero softlocks', () => {
  for (const difficulty of ['normal', 'cunning'] as const) {
    let sim = createGame('ratigan', 'dr_facilier', 'ai', difficulty, 11001);
    sim.players[0].isAi = true;
    let steps = 0;
    let rtTurns = 0;
    let prev = sim.activePlayerIndex;
    while (sim.status === 'playing' && steps < 180) {
      const next = computeNextAiStep(sim);
      assert.notEqual(
        next,
        sim,
        `Ratigan (${difficulty}) stalled at step ${steps} pending=${sim.pending?.type}`
      );
      if (prev === 0 && next.activePlayerIndex === 1) rtTurns++;
      prev = next.activePlayerIndex;
      sim = next;
      steps++;
    }
    assert.ok(rtTurns >= 4 || sim.status === 'gameover', `Ratigan (${difficulty}) completed ${rtTurns} turns`);
  }

  let four = createGame(
    [
      { villainId: 'ratigan', isAi: true },
      { villainId: 'dr_facilier', isAi: true },
      { villainId: 'evil_queen', isAi: true },
      { villainId: 'queen_of_hearts', isAi: true },
    ],
    'ai',
    'cunning',
    11002
  );
  const seen = new Set<number>([four.activePlayerIndex]);
  let steps = 0;
  while (four.status === 'playing' && steps < 220) {
    const next = computeNextAiStep(four);
    assert.notEqual(
      next,
      four,
      `4-player Ratigan stalled at step ${steps} pending=${four.pending?.type}`
    );
    seen.add(next.activePlayerIndex);
    four = next;
    steps++;
  }
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3]);
});

test('Official Scar Villain rules: 30/15 decks, Succession Pile Mufasa-first unlock & printed-strength-only win, Rafiki & Simba & Timon/Pumbaa & Zazu, Rafiki\'s Stick shield, Prophecy, Hyenas (Ed/Shenzi/Banzai/Hungry), Stampede, Feeding Frenzy, Be Prepared, Stick With Me, Whisper, Long Live the King, Pride, Injustice, Sarabi, Nala, Hakuna Matata', () => {
  const mkV = (defId: string, uid: string) => {
    const def = VILLAINS.scar.villainDeck.find((c) => c.defId === defId);
    assert.ok(def, `Missing Scar villain card ${defId}`);
    return { ...def, uid };
  };
  const mkF = (defId: string, uid: string) => {
    const def = VILLAINS.scar.fateDeck.find((c) => c.defId === defId);
    assert.ok(def, `Missing Scar fate card ${defId}`);
    return { ...def, uid };
  };

  // 1. Verify official 4 locations & exact 30/15 deck counts
  let state = createGame('scar', 'prince_john', 'local', 'normal', 12001);
  const sc = state.players[0];
  assert.equal(
    sc.locations.map((l) => l.id).join(','),
    'sc_pride_rock,sc_savanna,sc_elephant_graveyard,sc_the_gorge'
  );
  assert.equal(sc.villainDeck.length + sc.hand.length, 30);
  assert.equal(sc.fateDeck.length, 15);
  assert.equal(sc.successionPile?.length, 0);
  assert.equal(getScarSuccessionStrength(sc), 0);
  assert.equal(isMufasaInSuccession(sc), false);
  assert.equal(isScarVictoryReady(sc), false);

  // 2. Defeating a Hero BEFORE Mufasa goes to Fate Discard (NOT Succession Pile)
  const zazu = mkF('sc_f_zazu', 'zazu_1');
  const hungry1 = mkV('sc_hungry_hyena', 'hh_1');
  const hungry2 = mkV('sc_hungry_hyena', 'hh_2');
  const ed = mkV('sc_ed', 'ed_1');
  const shenzi = mkV('sc_shenzi', 'sh_1');
  const banzai = mkV('sc_banzai', 'bz_1');
  assert.equal(isScarHyena(hungry1), true);
  assert.equal(isScarHyena(ed), true);
  assert.equal(isScarHyena(shenzi), true);
  assert.equal(isScarHyena(banzai), true);

  state = {
    ...state,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 5,
            currentLocation: 3, // The Gorge (Vanquish)
            locations: p.locations.map((l, li) =>
              li === 3 ? { ...l, heroes: [zazu], allies: [ed] } : l
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: 'sc_vanq_1', selectedAllyUids: [] },
  };
  state = resolveVanquish(state, 3, zazu.uid, [ed.uid]);
  assert.equal(state.players[0].successionPile?.length, 0);
  assert.equal(state.players[0].fateDiscard.some((c) => c.uid === zazu.uid), true);

  // 3. Ed (-1 Hyena cost at his location), Hungry Hyena (+1 per other Hyena), Simba (<=2 Hyena cap), Timon/Pumbaa mutual +2, Zazu -2/+1
  const simba = mkF('sc_f_simba', 'simba_1');
  const timon = mkF('sc_f_timon', 'timon_1');
  const pumbaa = mkF('sc_f_pumbaa', 'pumbaa_1');
  const edTestState = {
    ...state.players[0],
    locations: state.players[0].locations.map((l, li) => {
      if (li === 0) return { ...l, allies: [ed, hungry1, hungry2, banzai] };
      if (li === 1) return { ...l, heroes: [timon, pumbaa, zazu] };
      return l;
    }),
  };
  // Without Simba: Hungry Hyena base 1 + 3 other Hyenas = 4
  assert.equal(getEffectiveCardCostAtLocation(edTestState, mkV('sc_hungry_hyena', 'hh_c'), 0), 1); // base 2 - 1 (Ed)
  assert.equal(getAllyEffectiveStrength(edTestState.locations[0], hungry1, edTestState), 4);
  // With Simba in Realm: Hyenas cannot have more than 2 total Strength => 2
  const simbaTestState = {
    ...edTestState,
    locations: edTestState.locations.map((l, li) => (li === 2 ? { ...l, heroes: [simba] } : l)),
  };
  assert.equal(hasSimbaInRealm(simbaTestState), true);
  assert.equal(getAllyEffectiveStrength(simbaTestState.locations[0], hungry1, simbaTestState), 2);
  // Same location as Zazu: Timon (2 + 2 - 2 = 2), Pumbaa (3 + 2 - 2 = 3), Zazu (2)
  assert.equal(getHeroEffectiveStrength(edTestState.locations[1], timon, edTestState), 2);
  assert.equal(getHeroEffectiveStrength(edTestState.locations[1], pumbaa, edTestState), 3);
  assert.equal(getHeroEffectiveStrength(edTestState.locations[1], zazu, edTestState), 2);
  // Zazu at another location: Timon (2 + 2 + 1 = 5), Pumbaa (3 + 2 + 1 = 6)
  const zazuOtherState = {
    ...edTestState,
    locations: edTestState.locations.map((l, li) =>
      li === 1 ? { ...l, heroes: [timon, pumbaa] } : li === 3 ? { ...l, heroes: [zazu] } : l
    ),
  };
  assert.equal(getHeroEffectiveStrength(zazuOtherState.locations[1], timon, zazuOtherState), 5);
  assert.equal(getHeroEffectiveStrength(zazuOtherState.locations[1], pumbaa, zazuOtherState), 6);

  // 4. Rafiki must be defeated first
  const rafiki = mkF('sc_f_rafiki', 'raf_1');
  const mufasa = mkF('sc_f_mufasa', 'muf_1');
  const rafikiState = {
    ...state.players[0],
    locations: state.players[0].locations.map((l, li) =>
      li === 1 ? { ...l, heroes: [rafiki] } : li === 3 ? { ...l, heroes: [mufasa] } : l
    ),
  };
  assert.equal(hasRafikiInRealm(rafikiState), true);
  assert.equal(canTargetHeroForVanquish(rafikiState, mufasa), false);
  assert.equal(canTargetHeroForVanquish(rafikiState, rafiki), true);

  // 5. Prophecy (+3 Str) + Rafiki's Stick (1-hit defeat shield) on Mufasa; Banzai gains Power even when simultaneously discarded!
  const prophecy = mkF('sc_f_prophecy', 'prop_1');
  const stick = mkF('sc_f_rafikis_stick', 'stick_1');
  const mufasaArmed = { ...mufasa, attachedItems: [prophecy, stick] };
  assert.equal(isHeroShieldedByRafikisStick(mufasaArmed), true);
  const big1 = mkV('sc_hungry_hyena', 'bh_1');
  const big2 = mkV('sc_hungry_hyena', 'bh_2');
  const big3 = mkV('sc_hungry_hyena', 'bh_3');
  const banzaiK = mkV('sc_banzai', 'bz_k');
  let shieldState: typeof state = {
    ...state,
    phase: 'actions',
    players: state.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 0,
            currentLocation: 3,
            locations: p.locations.map((l, li) =>
              li === 3 ? { ...l, heroes: [mufasaArmed], allies: [banzaiK, big1, big2, big3] } : l
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: 'sc_vanq_shield', selectedAllyUids: [] },
  };
  assert.equal(
    getHeroEffectiveStrength(
      shieldState.players[0].locations[3],
      mufasaArmed,
      shieldState.players[0]
    ),
    (mufasa.strength ?? 0) + 3
  );
  // First strike hits Rafiki's Stick shield: Mufasa survives with Prophecy intact, Stick + Allies discarded, Banzai grants +1 per discarded Hyena (4 => +4 Power? wait Banzai grants +1 per OTHER or all?)
  const powerBeforeShieldHit = shieldState.players[0].power;
  shieldState = resolveVanquish(shieldState, 3, mufasaArmed.uid, [
    banzaiK.uid,
    big1.uid,
    big2.uid,
    big3.uid,
  ]);
  const mufAfterHit = shieldState.players[0].locations[3].heroes.find((h) => h.uid === mufasa.uid);
  assert.ok(mufAfterHit, 'Mufasa survives first hit due to Rafiki\'s Stick');
  assert.equal(isHeroShieldedByRafikisStick(mufAfterHit), false);
  assert.equal(mufAfterHit.attachedItems?.some((i) => i.uid === prophecy.uid), true);
  assert.equal(shieldState.players[0].fateDiscard.some((c) => c.uid === stick.uid), true);
  assert.ok(
    shieldState.players[0].power > powerBeforeShieldHit,
    'Banzai grants Power when Hyenas are discarded even if Banzai is discarded simultaneously'
  );

  // 6. Second strike defeats Mufasa -> unlocks Succession Pile; Prophecy goes to fateDiscard (NOT Succession Pile)!
  const k1 = mkV('sc_hungry_hyena', 'k1');
  const k2 = mkV('sc_hungry_hyena', 'k2');
  const k3 = mkV('sc_hungry_hyena', 'k3');
  shieldState = {
    ...shieldState,
    players: shieldState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 3 ? { ...l, allies: [k1, k2, k3] } : l
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: 'sc_vanq_muf2', selectedAllyUids: [] },
  };
  shieldState = resolveVanquish(shieldState, 3, mufasa.uid, [k1.uid, k2.uid, k3.uid]);
  assert.equal(isMufasaInSuccession(shieldState.players[0]), true);
  assert.equal(getScarSuccessionStrength(shieldState.players[0]), mufasa.strength ?? 0); // printed strength ONLY (6, not 9!)
  assert.equal(shieldState.players[0].fateDiscard.some((c) => c.uid === prophecy.uid), true);

  // 7. Hakuna Matata revives a Hero Str <= 3 from Succession Pile (or moves a Hero)
  const nala = mkF('sc_f_nala', 'nala_1');
  const sarabi = mkF('sc_f_sarabi', 'sarabi_1');
  const hakuna = mkF('sc_f_hakuna_matata', 'hm_1');
  const hmState: typeof state = {
    ...shieldState,
    activePlayerIndex: 1,
    phase: 'actions',
    players: shieldState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            successionPile: [...(p.successionPile ?? []), zazu], // Zazu has strength <= 3
          }
        : p
    ),
    pending: {
      type: 'fate_choose',
      slotId: 'f_hm',
      targetPlayerIndex: 0,
      revealedCards: [hakuna],
    },
  };
  const afterHm = resolveFateChoice(hmState, hakuna.uid, 1, {
    hakunaMatata: { mode: 'revive', heroUid: zazu.uid },
  });
  assert.equal(afterHm.players[0].locations[1].heroes.some((h) => h.uid === zazu.uid), true);
  assert.equal(afterHm.players[0].successionPile?.some((h) => h.uid === zazu.uid), false);

  // 8. Sarabi discards a Hyena at her location; Nala moves a Hero
  const sarabiState: typeof state = {
    ...shieldState,
    activePlayerIndex: 1,
    phase: 'actions',
    players: shieldState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 2 ? { ...l, allies: [mkV('sc_hungry_hyena', 'hh_sar')] } : l
            ),
          }
        : p
    ),
    pending: {
      type: 'fate_choose',
      slotId: 'f_sar',
      targetPlayerIndex: 0,
      revealedCards: [sarabi],
    },
  };
  const afterSar = resolveFateChoice(sarabiState, sarabi.uid, 2, { sarabiHyenaUid: 'hh_sar' });
  assert.equal(afterSar.players[0].locations[2].allies.some((a) => a.uid === 'hh_sar'), false);
  assert.equal(afterSar.players[0].villainDiscard.some((c) => c.uid === 'hh_sar'), true);

  const nalaState: typeof state = {
    ...afterSar,
    pending: {
      type: 'fate_choose',
      slotId: 'f_nala',
      targetPlayerIndex: 0,
      revealedCards: [nala],
    },
  };
  const afterNala = resolveFateChoice(nalaState, nala.uid, 0, {
    nalaMoveHero: { fromLocIdx: 2, heroUid: sarabi.uid, toLocIdx: 1 },
  });
  assert.equal(afterNala.players[0].locations[1].heroes.some((h) => h.uid === sarabi.uid), true);

  // 9. Shenzi free Hyena deploy; Stampede pushes Hero + opens optional Vanquish (Stampede is Effect, not Hyena!)
  const stampede = mkV('sc_stampede', 'st_1');
  assert.equal(isScarHyena(stampede), false);
  let shenziState: typeof state = {
    ...createGame('scar', 'prince_john', 'local', 'normal', 12002),
    phase: 'actions',
  };
  shenziState = {
    ...shenziState,
    players: shenziState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 10,
            currentLocation: 0,
            hand: [shenzi, mkV('sc_hungry_hyena', 'hh_free')],
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'sh_slot' },
  };
  shenziState = resolvePlayCard(shenziState, shenzi.uid, 0);
  assert.equal(shenziState.pending?.type, 'shenzi_free_hyena');
  shenziState = resolveShenziFreeHyena(shenziState, 'hh_free', 2);
  assert.equal(shenziState.players[0].locations[2].allies.some((a) => a.uid === 'hh_free'), true);

  let stampState: typeof state = {
    ...shenziState,
    players: shenziState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            hand: [stampede],
            locations: p.locations.map((l, li) =>
              li === 0
                ? { ...l, heroes: [mkF('sc_f_zazu', 'z_st')] }
                : li === 1
                  ? { ...l, allies: [mkV('sc_ed', 'ed_st')] }
                  : l
            ),
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'st_slot' },
  };
  stampState = resolvePlayCard(stampState, stampede.uid, 0);
  assert.equal(stampState.pending?.type, 'stampede_move_hero');
  stampState = resolveStampedeMoveHero(stampState, 'z_st', 1);
  assert.equal(stampState.players[0].locations[1].heroes.some((h) => h.uid === 'z_st'), true);
  assert.equal(stampState.pending?.type, 'vanquish_select');

  // 10. Feeding Frenzy gathers Hyenas; Be Prepared picks 1 Effect or up to 2 Allies
  const ff = mkV('sc_feeding_frenzy', 'ff_1');
  const bp = mkV('sc_be_prepared', 'bp_1');
  let cardState: typeof state = {
    ...createGame('scar', 'prince_john', 'local', 'normal', 12003),
    phase: 'actions',
  };
  cardState = {
    ...cardState,
    players: cardState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 10,
            currentLocation: 0,
            hand: [ff, bp],
            locations: p.locations.map((l, li) =>
              li === 1
                ? { ...l, allies: [mkV('sc_hungry_hyena', 'h_f1')] }
                : li === 2
                  ? { ...l, allies: [mkV('sc_ed', 'h_f2')] }
                  : l
            ),
            villainDiscard: [mkV('sc_hungry_hyena', 'bp_a1'), mkV('sc_banzai', 'bp_a2'), mkV('sc_whisper', 'bp_e1')],
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'ff_slot' },
  };
  cardState = selectCardToPlay(cardState, ff.uid);
  assert.equal(cardState.pending?.type, 'feeding_frenzy_select');
  cardState = resolveFeedingFrenzy(cardState, 3, ['h_f1', 'h_f2']);
  assert.equal(cardState.players[0].locations[3].allies.length, 2);

  cardState = { ...cardState, pending: { type: 'play_card_select', slotId: 'bp_slot' } };
  cardState = selectCardToPlay(cardState, bp.uid);
  assert.equal(cardState.pending?.type, 'be_prepared_pick');
  cardState = resolveBePreparedPick(cardState, ['bp_a1', 'bp_a2']);
  assert.equal(cardState.players[0].hand.some((c) => c.uid === 'bp_a1'), true);
  assert.equal(cardState.players[0].hand.some((c) => c.uid === 'bp_a2'), true);

  // 11. Stick With Me allows a non-Fate action where a Hyena is present
  const swm = mkV('sc_stick_with_me', 'swm_1');
  let swmState: typeof state = {
    ...cardState,
    players: cardState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 0,
            hand: [swm],
            locations: p.locations.map((l, li) =>
              li === 3 ? { ...l, heroes: [mkF('sc_f_zazu', 'z_swm')] } : l
            ),
          }
        : p
    ),
  };
  const swmLocs = getScarStickWithMeLocations(swmState.players[0]);
  assert.equal(swmLocs.includes(3), true);
  const swmActions = getScarStickWithMeAvailableActions(swmState.players[0], 3);
  assert.equal(swmActions.some((a) => a.type === 'fate'), false);
  const vanqAction = swmActions.find((a) => a.type === 'vanquish');
  assert.ok(vanqAction);
  swmState = { ...swmState, pending: { type: 'play_card_select', slotId: 'swm_slot' } };
  swmState = selectCardToPlay(swmState, swm.uid);
  assert.equal(swmState.pending?.type, 'stick_with_me_choose');
  swmState = resolveStickWithMeChoose(swmState, 3, vanqAction.id);
  assert.equal(swmState.pending?.type, 'vanquish_select');

  // 12. Whisper plays a Fate card from Fate discard; Long Live the King reveals top 2 & plays a Hero
  const whisper = mkV('sc_whisper', 'wh_1');
  const lltk = mkV('sc_long_live_the_king', 'll_1');
  let wState: typeof state = {
    ...createGame('scar', 'prince_john', 'local', 'normal', 12004),
    phase: 'actions',
  };
  const wHero = mkF('sc_f_zazu', 'wh_z');
  const llHero = mkF('sc_f_simba', 'll_s');
  const llEff = mkF('sc_f_hakuna_matata', 'll_h');
  wState = {
    ...wState,
    players: wState.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 10,
            currentLocation: 0,
            hand: [whisper, lltk],
            fateDiscard: [wHero],
            fateDeck: [llHero, llEff, ...p.fateDeck],
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'wh_slot' },
  };
  wState = selectCardToPlay(wState, whisper.uid);
  assert.equal(wState.pending?.type, 'whisper_pick');
  wState = resolveWhisperPick(wState, wHero.uid, 2);
  assert.equal(wState.players[0].locations[2].heroes.some((h) => h.uid === wHero.uid), true);

  wState = { ...wState, pending: { type: 'play_card_select', slotId: 'll_slot' } };
  wState = selectCardToPlay(wState, lltk.uid);
  assert.equal(wState.pending?.type, 'long_live_king_pick');
  wState = resolveLongLiveTheKingPick(wState, llHero.uid, 1);
  assert.equal(wState.players[0].locations[1].heroes.some((h) => h.uid === llHero.uid), true);
  assert.equal(wState.players[0].fateDiscard.some((c) => c.uid === llEff.uid), true);

  // 13. Pride condition triggers when opponent discards >= 2 cards (+3 Power); Injustice triggers on opponent Fate and scries top 2 Fate cards
  const pride = mkV('sc_pride', 'pr_1');
  const injustice = mkV('sc_injustice', 'in_1');
  let prState = createGame('scar', 'prince_john', 'local', 'normal', 12005);
  prState = {
    ...prState,
    activePlayerIndex: 1,
    phase: 'actions',
    players: prState.players.map((p, i) =>
      i === 0
        ? { ...p, hand: [pride, injustice] }
        : {
            ...p,
            currentLocation: 2,
          }
    ),
    pending: { type: 'discard_select', slotId: 'pj_disc', selectedCardUids: [] },
  };
  const pjDiscUids = prState.players[1].hand.slice(0, 2).map((c) => c.uid);
  prState = resolveDiscardCards(prState, pjDiscUids);
  assert.equal(prState.pending?.type, 'condition_prompt');
  if (prState.pending?.type === 'condition_prompt') {
    assert.equal(prState.pending.conditionKind, 'pride');
  }
  const scPowBeforePride = prState.players[0].power;
  prState = resolveConditionPrompt(prState, true);
  assert.equal(prState.players[0].power, scPowBeforePride + 3);

  const injFateSlot = getLocationActionStates(prState.players[1], 2).find(
    (s) => s.slot.type === 'fate' && s.available
  );
  if (injFateSlot) {
    prState = triggerActionSlot(prState, injFateSlot.slot.id);
    assert.equal(prState.pending?.type, 'condition_prompt');
    if (prState.pending?.type === 'condition_prompt') {
      assert.equal(prState.pending.conditionKind, 'injustice');
    }
    prState = resolveConditionPrompt(prState, true);
    assert.equal(prState.pending?.type, 'injustice_scry');
    if (prState.pending?.type === 'injustice_scry') {
      const top0 = prState.pending.topTwo[0].uid;
      prState = resolveInjusticeScry(prState, { [top0]: 'discard' });
      assert.equal(prState.players[0].fateDiscard.some((c) => c.uid === top0), true);
      assert.equal(prState.pending?.type, 'fate_choose');
    }
  }

  // 14. Start-of-turn Victory check with >= 15 printed Strength in Succession Pile
  let winState = createGame('scar', 'prince_john', 'local', 'normal', 12006);
  const fMuf = mkF('sc_f_mufasa', 'wm_muf');
  const fSim = mkF('sc_f_simba', 'wm_sim');
  const fPum = mkF('sc_f_pumbaa', 'wm_pum');
  const fRaf = mkF('sc_f_rafiki', 'wm_raf');
  const totalStr = (fMuf.strength ?? 0) + (fSim.strength ?? 0) + (fPum.strength ?? 0) + (fRaf.strength ?? 0);
  assert.ok(totalStr >= 15, `Expected >= 15 Succession strength, got ${totalStr}`);
  winState = {
    ...winState,
    players: winState.players.map((p, i) =>
      i === 0 ? { ...p, successionPile: [fMuf, fSim, fPum, fRaf] } : p
    ),
  };
  assert.equal(isScarVictoryReady(winState.players[0]), true);
  assert.equal(winState.status, 'playing'); // Must wait for START of Scar's turn!
  winState = moveVillain(winState, 1);
  winState = endTurn(winState);
  winState = confirmLocalHandoff(winState);
  winState = moveVillain(winState, 1);
  winState = endTurn(winState);
  assert.equal(winState.status, 'gameover');
  assert.equal(winState.winnerIndex, 0);
});

test('Scar AI (Normal & Cunning) completes 2-player and 4-player matches cleanly with zero softlocks', () => {
  for (const difficulty of ['normal', 'cunning'] as const) {
    let sim = createGame('scar', 'prince_john', 'ai', difficulty, 13001);
    sim.players[0].isAi = true;
    let steps = 0;
    let scTurns = 0;
    let prev = sim.activePlayerIndex;
    while (sim.status === 'playing' && steps < 180) {
      const next = computeNextAiStep(sim);
      assert.notEqual(
        next,
        sim,
        `Scar (${difficulty}) stalled at step ${steps} pending=${sim.pending?.type}`
      );
      if (prev === 0 && next.activePlayerIndex === 1) scTurns++;
      prev = next.activePlayerIndex;
      sim = next;
      steps++;
    }
    assert.ok(scTurns >= 4 || sim.status === 'gameover', `Scar (${difficulty}) completed ${scTurns} turns`);
  }

  let four = createGame(
    [
      { villainId: 'scar', isAi: true },
      { villainId: 'ratigan', isAi: true },
      { villainId: 'evil_queen', isAi: true },
      { villainId: 'dr_facilier', isAi: true },
    ],
    'ai',
    'cunning',
    13002
  );
  const seen = new Set<number>([four.activePlayerIndex]);
  let steps = 0;
  while (four.status === 'playing' && steps < 220) {
    const next = computeNextAiStep(four);
    assert.notEqual(
      next,
      four,
      `4-player Scar stalled at step ${steps} pending=${four.pending?.type}`
    );
    seen.add(next.activePlayerIndex);
    four = next;
    steps++;
  }
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3]);
});

test('Yzma (Evil Comes Prepared): exact 30/16 decks, 4x4 Fate decks, Kronk/Dagger/Hero flip, Fate mechanics, Beauty Sleep, Conditions, and immediate win', () => {
  // 1. Exact official card counts
  assert.equal(
    VILLAINS.yzma.villainDeck.reduce((s, c) => s + c.copies, 0),
    30
  );
  assert.equal(
    VILLAINS.yzma.fateDeck.reduce((s, c) => s + c.copies, 0),
    16
  );

  // 2. Game init splits Fate deck evenly 4/4/4/4 across 4 locations
  let s = createGame('yzma', 'prince_john', 'ai', 'normal', 14001);
  assert.equal(s.players[0].fateDeck.length, 0);
  const initDecks = getYzmaFateDecks(s.players[0]);
  assert.equal(initDecks.length, 4);
  assert.deepEqual(initDecks.map((d) => d.length), [4, 4, 4, 4]);
  assert.equal(getYzmaTotalFateDeckCards(s.players[0]), 16);

  // Gather canonical card instances for deterministic testing
  const allFate = initDecks.flat();
  const findFate = (ek: string) => {
    const f = allFate.find((c) => c.effectKey === ek);
    assert.ok(f, `Missing fate card ${ek}`);
    return f;
  };
  const allVillain = [...s.players[0].hand, ...s.players[0].villainDeck];
  const findVillain = (ek: string) => {
    const v = allVillain.find((c) => c.effectKey === ek);
    assert.ok(v, `Missing villain card ${ek}`);
    return v;
  };

  // 3. Chicha drains -2 Power when Yzma moves to her location
  const chicha = findFate('yzma_chicha');
  s.players[0].power = 5;
  s.players[0].currentLocation = 0;
  s.players[0].locations[1].heroes = [{ ...chicha }];
  const afterChicha = moveVillain(s, 1);
  assert.equal(afterChicha.players[0].power, 3);

  // 4. Tipo/Chaca shield blocks targeting other Heroes (like Kuzco)
  const tipo = findFate('yzma_kid_shield');
  const kuzco = findFate('yzma_kuzco');
  const bucky = findFate('yzma_bucky');
  const shieldState = structuredClone(s);
  shieldState.players[0].locations[0].heroes = [{ ...kuzco }];
  shieldState.players[0].locations[2].heroes = [{ ...tipo }];
  assert.equal(hasTipoOrChacaInRealm(shieldState.players[0]), true);
  assert.equal(canTargetHeroForVanquish(shieldState.players[0], kuzco), false);
  assert.equal(canTargetHeroForVanquish(shieldState.players[0], tipo), true);

  // 5. Kronk + Dagger mechanics, Bucky block, Kronk non-discard, immediate win vs Kuzco
  const kronkDef = findVillain('yzma_kronk');
  const daggerDef = findVillain('yzma_dagger');
  const kronkWithDagger = {
    ...kronkDef,
    kronkPower: 0,
    attachedItems: [{ ...daggerDef }],
  };
  assert.equal(getAllyEffectiveStrength(shieldState.players[0].locations[0], kronkWithDagger, shieldState.players[0]), 7);

  // Bucky blocks Kronk from participating in Vanquish
  const buckyState = structuredClone(s);
  buckyState.players[0].locations[0].heroes = [{ ...bucky }];
  buckyState.players[0].locations[0].allies = [{ ...kronkDef, kronkPower: 0, attachedItems: [] }];
  const eligibleBucky = getEligibleAlliesForHero(buckyState.players[0], 0, bucky);
  assert.equal(eligibleBucky.some((e) => e.ally.effectKey === 'yzma_kronk'), false);

  // Immediate win when Kronk defeats Kuzco (even before end of turn!)
  let winState = createGame('yzma', 'prince_john', 'ai', 'normal', 14002);
  winState = moveVillain(winState, 0);
  winState.players[0].locations[0].heroes = [{ ...kuzco }];
  winState.players[0].locations[0].allies = [{ ...kronkDef, kronkPower: 0, attachedItems: [{ ...daggerDef }] }];
  winState.pending = { type: 'vanquish_select', slotId: 'yz_pal_vanq', selectedAllyUids: [] };
  winState = resolveVanquish(winState, 0, kuzco.uid, [kronkDef.uid]);
  assert.equal(winState.status, 'gameover');
  assert.equal(winState.winnerIndex, 0);

  // 6. Kronk NOT discarded when defeating non-Kuzco hero; gains +1 Power on move; flips to Hero at 3 Power; Dagger stays attached without Hero bonus; defeat returns Kronk to discard & Dagger to hand
  let kronkState = createGame('yzma', 'prince_john', 'ai', 'normal', 14003);
  kronkState = moveVillain(kronkState, 0);
  const weakHero = { ...bucky, effectKey: 'yzma_peasant', name: 'PeasantTest', strength: 2, uid: 'pt_1' };
  kronkState.players[0].locations[0].heroes = [weakHero];
  kronkState.players[0].locations[0].allies = [{ ...kronkDef, kronkPower: 0, attachedItems: [{ ...daggerDef }] }];
  kronkState.players[0].hand = [];
  kronkState.pending = { type: 'vanquish_select', slotId: 'yz_pal_vanq', selectedAllyUids: [] };
  kronkState = resolveVanquish(kronkState, 0, weakHero.uid, [kronkDef.uid]);
  assert.equal(kronkState.players[0].locations[0].allies.some((a) => a.effectKey === 'yzma_kronk'), true);
  assert.equal(kronkState.players[0].locations[0].heroes.length, 0);

  // Add 3 Power to Kronk -> flips to Hero! Dagger stays inside originalVillainCard without boosting Hero strength (base 4/5)
  const kFlip = addPowerToKronk(kronkState.players[0].locations, 3);
  assert.equal(kFlip.flippedToHero, true);
  kronkState.players[0].locations = kFlip.locations;
  const kronkHeroEntry = findKronkInPlayer(kronkState.players[0]);
  assert.equal(kronkHeroEntry.zone, 'hero');
  assert.ok(kronkHeroEntry.hero);
  assert.equal(
    getHeroEffectiveStrength(kronkState.players[0].locations[0], kronkHeroEntry.hero, kronkState.players[0]),
    kronkHeroEntry.hero.strength
  );

  // Defeating Kronk-as-Hero returns Kronk to Villain discard & Dagger to hand
  const guardDef = allVillain.find((v) => v.defId === 'yz_imperial_guards');
  assert.ok(guardDef, 'Missing yz_imperial_guards');
  const g1 = { ...guardDef, uid: 'g_a', strength: 4 };
  const g2 = { ...guardDef, uid: 'g_b', strength: 3 };
  kronkState.players[0].locations[0].allies = [g1, g2];
  kronkState.pending = { type: 'vanquish_select', slotId: 'yz_pa_3', selectedAllyUids: [] };
  kronkState = resolveVanquish(kronkState, 0, kronkHeroEntry.hero.uid, [g1.uid, g2.uid]);
  assert.equal(kronkState.players[0].villainDiscard.some((c) => c.effectKey === 'yzma_kronk'), true);
  assert.equal(kronkState.players[0].hand.some((c) => c.effectKey === 'yzma_dagger'), true);

  // 7. Kuzco defeated WITHOUT Kronk reshuffles back into the 4 Fate decks (never stays in discard!)
  let kzState = createGame('yzma', 'prince_john', 'ai', 'normal', 14004);
  kzState = moveVillain(kzState, 0);
  kzState.players[0].locations[0].heroes = [{ ...kuzco }];
  kzState.players[0].locations[0].allies = [g1, g2];
  kzState.pending = { type: 'vanquish_select', slotId: 'yz_pa_3', selectedAllyUids: [] };
  kzState = resolveVanquish(kzState, 0, kuzco.uid, [g1.uid, g2.uid]);
  assert.equal(isKuzcoInRealm(kzState.players[0]), false);
  assert.equal(kzState.players[0].fateDiscard.some((c) => c.effectKey === 'yzma_kuzco'), false);
  assert.equal(
    getYzmaFateDecks(kzState.players[0]).flat().some((c) => c.effectKey === 'yzma_kuzco'),
    true
  );

  // 8. Beauty Sleep first-and-only action + next-turn bonus
  let bsState = createGame('yzma', 'prince_john', 'ai', 'normal', 14005);
  bsState = moveVillain(bsState, 2); // The Jungle has play_card
  const beautySleep = findVillain('yzma_beauty_sleep');
  bsState.players[0].hand = [{ ...beautySleep }];
  bsState.players[0].power = 4;
  assert.equal(isBeautySleepAllowedNow(bsState.players[0]), true);
  bsState.pending = { type: 'play_card_select', slotId: 'yz_ju_1' };
  bsState = selectCardToPlay(bsState, beautySleep.uid);
  assert.equal(bsState.players[0].yzmaBeautySleepActive, true);
  assert.equal(bsState.players[0].yzmaBeautySleepPlayedThisTurn, true);
  // End Yzma's turn and AI's turn -> start of Yzma's next turn triggers yzma_beauty_sleep_bonus
  bsState = endTurn(bsState);
  let safety = 0;
  while (bsState.activePlayerIndex === 1 && safety < 40) {
    bsState = computeNextAiStep(bsState);
    safety++;
  }
  assert.equal(bsState.activePlayerIndex, 0);
  assert.equal(bsState.pending?.type, 'yzma_beauty_sleep_bonus');
  const pBefore = bsState.players[0].power;
  bsState = resolveYzmaBeautySleepChoice(bsState, 'gain_power');
  assert.equal(bsState.players[0].power, pBefore + 2);
  bsState = resolveYzmaBeautySleepChoice(bsState, 'done');
  assert.equal(bsState.pending, null);

  // 9. Eavesdrop / After Them! / Smash It with a Hammer / Wrong Lever auto-trigger
  let evState = createGame('yzma', 'prince_john', 'ai', 'normal', 14006);
  evState = moveVillain(evState, 2);
  const eavesdrop = findVillain('yzma_eavesdrop');
  const afterThem = findVillain('yzma_after_them');
  const smash = findVillain('yzma_smash_hammer');
  const wrongLever = findFate('yzma_wrong_lever');
  evState.players[0].power = 6;
  evState.players[0].hand = [{ ...eavesdrop }, { ...afterThem }, { ...smash }];
  evState.players[0].yzmaFateDecks = [
    [{ ...wrongLever }],
    [...initDecks[1]],
    [...initDecks[2]],
    [...initDecks[3]],
  ];
  evState.pending = { type: 'play_card_select', slotId: 'yz_ju_1' };
  evState = selectCardToPlay(evState, eavesdrop.uid);
  assert.equal(evState.pending?.type, 'yzma_pick_fate_deck');
  evState = resolveYzmaPickFateDeck(evState, 0);
  assert.equal(evState.pending?.type, 'yzma_eavesdrop_view');
  evState = dismissYzmaEavesdrop(evState);

  evState.pending = { type: 'play_card_select', slotId: 'yz_ju_4' };
  evState = selectCardToPlay(evState, afterThem.uid);
  assert.equal(evState.pending?.type, 'yzma_pick_fate_deck');
  const powBeforeWL = evState.players[0].power;
  evState = resolveYzmaPickFateDeck(evState, 0);
  assert.equal(evState.pending?.type, 'yzma_after_them_result');
  // Wrong Lever took half Power rounded up!
  assert.ok(evState.players[0].power < powBeforeWL);
  evState = dismissYzmaAfterThemResult(evState);

  evState.players[0].power = 5;
  evState.pending = { type: 'play_card_select', slotId: 'yz_ju_1' };
  evState = selectCardToPlay(evState, smash.uid);
  assert.equal(evState.pending?.type, 'yzma_pick_fate_deck');
  evState = resolveYzmaPickFateDeck(evState, 1);
  assert.equal(evState.pending?.type, 'yzma_smash_result');
  evState = dismissYzmaSmashResult(evState);

  // 10. A Cruel Irony & Finish the Job & Ferocity resolver smoke check
  let ciState = createGame('yzma', 'prince_john', 'ai', 'normal', 14007);
  ciState = moveVillain(ciState, 2);
  const cruelIrony = findVillain('yzma_cruel_irony');
  const finishJob = findVillain('yzma_finish_the_job');
  ciState.players[0].power = 6;
  ciState.players[0].hand = [{ ...cruelIrony }];
  ciState.players[0].villainDiscard = [{ ...finishJob }];
  ciState.players[0].locations[2].allies = [{ ...guardDef, uid: 'fg_1' }];
  ciState.players[0].locations[3].heroes = [{ ...chicha }];
  ciState.pending = { type: 'play_card_select', slotId: 'yz_ju_1' };
  ciState = selectCardToPlay(ciState, cruelIrony.uid);
  assert.equal(ciState.pending?.type, 'yzma_cruel_irony_pick');
  ciState = resolveYzmaCruelIronyPick(ciState, finishJob.uid);
  assert.equal(ciState.pending?.type, 'yzma_finish_job_move');
  ciState = resolveYzmaFinishJobMove(ciState, 2, 'fg_1', 3);
  assert.equal(ciState.players[0].locations[3].allies.some((a) => a.uid === 'fg_1'), true);

  ciState.pending = { type: 'yzma_ferocity_defeat', playerIndex: 0, conditionCardUid: 'fer_test' };
  ciState = resolveYzmaFerocityDefeat(ciState, 3, chicha.uid);
  // Chicha has Strength 4 (> 3), so Ferocity cannot defeat her
  assert.equal(ciState.players[0].locations[3].heroes.length, 1);
  ciState.players[0].locations[3].heroes = [{ ...tipo }];
  ciState = resolveYzmaFerocityDefeat(ciState, 3, tipo.uid);
  assert.equal(ciState.players[0].locations[3].heroes.length, 0);
});

test('Yzma AI (Normal & Cunning) completes 2-player and 4-player matches cleanly with zero softlocks', () => {
  for (const difficulty of ['normal', 'cunning'] as const) {
    let sim = createGame('yzma', 'prince_john', 'ai', difficulty, 14011);
    sim.players[0].isAi = true;
    let steps = 0;
    let yzTurns = 0;
    let prev = sim.activePlayerIndex;
    while (sim.status === 'playing' && steps < 180) {
      const next = computeNextAiStep(sim);
      assert.notEqual(
        next,
        sim,
        `Yzma (${difficulty}) stalled at step ${steps} pending=${sim.pending?.type}`
      );
      if (prev === 0 && next.activePlayerIndex === 1) yzTurns++;
      prev = next.activePlayerIndex;
      sim = next;
      steps++;
    }
    assert.ok(yzTurns >= 4 || sim.status === 'gameover', `Yzma (${difficulty}) completed ${yzTurns} turns`);
  }

  let four = createGame(
    [
      { villainId: 'yzma', isAi: true },
      { villainId: 'scar', isAi: true },
      { villainId: 'ratigan', isAi: true },
      { villainId: 'evil_queen', isAi: true },
    ],
    'ai',
    'cunning',
    14012
  );
  const seen = new Set<number>([four.activePlayerIndex]);
  let steps = 0;
  while (four.status === 'playing' && steps < 220) {
    const next = computeNextAiStep(four);
    assert.notEqual(
      next,
      four,
      `4-player Yzma stalled at step ${steps} pending=${four.pending?.type}`
    );
    seen.add(next.activePlayerIndex);
    four = next;
    steps++;
  }
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3]);
});

test('Cruella De Vil setup, Puppy Supply/Capture, Heroes, Items, Conditions, and Win Condition', () => {
  const s = createGame('cruella', 'prince_john', 'ai', 'normal', 15001);
  const cruella = s.players[0];
  const def = VILLAINS.cruella;

  assert.equal(def.villainDeck.reduce((sum, c) => sum + c.copies, 0), 30);
  assert.equal(def.fateDeck.reduce((sum, c) => sum + c.copies, 0), 15);
  assert.equal(cruella.power, 0);
  assert.equal(cruella.hand.length + cruella.villainDeck.length, 30);
  assert.equal(cruella.fateDeck.length, 15);

  const supply = cruella.puppySupply ?? [];
  assert.equal(supply.length, 12);
  assert.equal(supply.every((t) => !t.revealed), true);
  assert.equal(supply.reduce((sum, t) => sum + t.value, 0), 176);
  assert.equal(getCruellaCapturedTotal(cruella), 0);

  const findVillain = (ek: string) => {
    const all = [...s.players[0].hand, ...s.players[0].villainDeck];
    const found = all.find((c) => c.effectKey === ek);
    assert.ok(found, `Missing villain card ${ek}`);
    return found;
  };
  const findFate = (ek: string) => {
    const found = s.players[0].fateDeck.find((c) => c.effectKey === ek);
    assert.ok(found, `Missing fate card ${ek}`);
    return found;
  };

  // 1. Spotted reveals up to 2 Supply tokens in place without moving them to Realm
  let spState = structuredClone(s);
  spState = moveVillain(spState, 1); // Countryside has play_card
  const spotted = findVillain('cruella_spotted');
  spState.players[0].power = 4;
  spState.players[0].hand = [{ ...spotted }];
  spState.pending = { type: 'play_card_select', slotId: 'cr_cs_play1' };
  spState = selectCardToPlay(spState, spotted.uid);
  assert.equal(spState.pending?.type, 'cruella_spotted_reveal');
  const firstId = spState.players[0].puppySupply![0].id;
  const secondId = spState.players[0].puppySupply![1].id;
  spState = resolveCruellaSpottedReveal(spState, firstId);
  assert.equal(spState.pending?.type, 'cruella_spotted_reveal');
  spState = resolveCruellaSpottedReveal(spState, secondId);
  assert.equal(spState.pending, null);
  assert.equal(spState.players[0].puppySupply!.filter((t) => t.revealed).length, 2);
  assert.equal(
    spState.players[0].locations.reduce((sum, l) => sum + (l.puppyTokens?.length ?? 0), 0),
    0
  );

  // 2. Anita & Roger block placing Puppy Tokens onto their location and return token face-up to Supply
  const anitaRoger = findFate('cruella_anita_roger');
  const tokForLoc0 = spState.players[0].puppySupply!.find((t) => t.locationIndex === 0)!;
  const herePuppies = findVillain('cruella_here_puppies');
  spState.players[0].locations[0].heroes = [{ ...anitaRoger }];
  assert.equal(hasAnitaRogerAtLocation(spState.players[0].locations[0]), true);
  spState.players[0].hand = [{ ...herePuppies }];
  spState.players[0].power = 4;
  spState.pending = { type: 'play_card_select', slotId: 'cr_cs_play2' };
  spState = selectCardToPlay(spState, herePuppies.uid);
  assert.equal(spState.pending?.type, 'cruella_add_puppy_supply');
  spState = resolveCruellaAddPuppySupply(spState, tokForLoc0.id);
  assert.equal(spState.players[0].locations[0].puppyTokens?.length ?? 0, 0);
  const returnedTok = spState.players[0].puppySupply!.find((t) => t.id === tokForLoc0.id);
  assert.ok(returnedTok);
  assert.equal(returnedTok.revealed, true);

  // Place unblocked token to loc 1
  const tokForLoc1 = spState.players[0].puppySupply!.find((t) => t.locationIndex === 1)!;
  spState.players[0].hand = [{ ...herePuppies, uid: 'hp_2' }];
  spState.players[0].power = 4;
  spState.pending = { type: 'play_card_select', slotId: 'cr_cs_play2' };
  spState = selectCardToPlay(spState, 'hp_2');
  spState = resolveCruellaAddPuppySupply(spState, tokForLoc1.id);
  assert.equal(spState.players[0].locations[1].puppyTokens?.some((t) => t.id === tokForLoc1.id), true);

  // 3. Pongo blocks capturing Puppy Tokens at his location
  const pongo = findFate('cruella_pongo');
  const jasper = findVillain('cruella_jasper');
  spState.players[0].locations[1].allies = [{ ...jasper, attachedItems: [] }];
  spState.players[0].locations[1].heroes = [{ ...pongo }];
  assert.equal(hasPongoAtLocation(spState.players[0].locations[1]), true);
  assert.equal(
    getActivatableCards(spState.players[0]).some((x) => x.card.uid === jasper.uid),
    false
  );

  // Remove Pongo -> Nanny increases Activate cost by +1 -> Jasper captures token
  const nanny = findFate('cruella_nanny');
  spState.players[0].locations[1].heroes = [{ ...nanny }];
  assert.equal(hasNannyAtLocation(spState.players[0].locations[1]), true);
  assert.equal(getEffectiveActivateCost(spState.players[0], jasper), (jasper.activateCost ?? 0) + 1);
  spState.players[0].power = 3;
  spState.pending = { type: 'activate_select', slotId: 'cr_rh_act' };
  spState = resolveActivateCard(spState, 1, jasper.uid);
  assert.equal(getCruellaCapturedTotal(spState.players[0]), tokForLoc1.value);

  // 4. Roadster non-adjacent move (0 -> 3) carrying up to 2 puppy tokens
  let roadState = createGame('cruella', 'prince_john', 'ai', 'normal', 15002);
  roadState = moveVillain(roadState, 1); // Countryside has move_item_ally (cr_cs_move)
  const roadster = findVillain('cruella_roadster');
  const tokA = roadState.players[0].puppySupply![0];
  const tokB = roadState.players[0].puppySupply![1];
  roadState.players[0].puppySupply = roadState.players[0].puppySupply!.slice(2);
  roadState.players[0].locations[0].items = [{ ...roadster }];
  roadState.players[0].locations[0].puppyTokens = [tokA, tokB];
  roadState.pending = { type: 'move_ally_item', slotId: 'cr_cs_move' };
  roadState = resolveMoveAllyOrItem(roadState, 0, roadster.uid, 3);
  assert.equal(roadState.pending?.type, 'cruella_roadster_move_puppies');
  roadState = resolveCruellaRoadsterMovePuppies(roadState, [tokA.id, tokB.id]);
  assert.equal(roadState.players[0].locations[3].items.some((i) => i.uid === roadster.uid), true);
  assert.equal(roadState.players[0].locations[3].puppyTokens?.length, 2);

  // 5. Fireplace Poker gives +1 Strength and sacrifices itself instead of the Ally on Vanquish
  const poker = findVillain('cruella_poker');
  const horace = findVillain('cruella_horace');
  const colonel = findFate('cruella_colonel'); // Strength 4
  roadState.players[0].locations[2].allies = [{ ...horace, attachedItems: [{ ...poker }] }]; // Horace str 3 + 1 Poker = 4
  roadState.players[0].locations[2].heroes = [{ ...colonel }];
  assert.equal(
    getAllyEffectiveStrength(roadState.players[0].locations[2], roadState.players[0].locations[2].allies[0], roadState.players[0]),
    4
  );
  roadState.pending = { type: 'vanquish_select', slotId: 'cr_rh_van', selectedAllyUids: [] };
  roadState = resolveVanquish(roadState, 2, colonel.uid, [horace.uid]);
  assert.equal(roadState.players[0].locations[2].heroes.length, 0);
  assert.equal(roadState.players[0].villainDiscard.some((c) => c.uid === poker.uid), true);
  assert.equal(roadState.players[0].locations[2].allies.some((a) => a.uid === horace.uid), true);

  // 6. Whatever It Takes lets Cruella use a Hero-covered action
  const wit = findVillain('cruella_whatever_it_takes');
  roadState.players[0].currentLocation = 2; // Milk Farm (top: cr_mf_disc, cr_mf_pow +1)
  roadState.players[0].locations[2].heroes = [{ ...pongo }];
  roadState.players[0].hand = [{ ...wit }];
  roadState.players[0].power = 4;
  roadState.pending = { type: 'play_card_select', slotId: 'cr_mf_play' };
  roadState = selectCardToPlay(roadState, wit.uid);
  assert.equal(roadState.players[0].cruellaWhateverItTakesActive, true);
  assert.equal(canUseCruellaWhateverItTakes(roadState.players[0], 2), true);
  const powerBeforeCovered = roadState.players[0].power;
  roadState = triggerActionSlot(roadState, 'cr_mf_pow');
  assert.equal(roadState.players[0].power, powerBeforeCovered + 1);
  assert.equal(roadState.players[0].cruellaWhateverItTakesActive, false);

  // 7. Victory check at start of Cruella's next turn when captured >= 99 puppies
  let winState = createGame('cruella', 'prince_john', 'ai', 'normal', 15003);
  winState = moveVillain(winState, 1);
  winState.players[0].capturedPuppies = winState.players[0].puppySupply!.slice(0, 9); // min 8*11+22 = 110 >= 99
  assert.ok(getCruellaCapturedTotal(winState.players[0]) >= 99);
  winState = endTurn(winState);
  let aiGuard = 0;
  while (winState.status === 'playing' && winState.activePlayerIndex === 1 && aiGuard < 40) {
    winState = computeNextAiStep(winState);
    aiGuard++;
  }
  assert.equal(winState.status, 'gameover');
  assert.equal(winState.winnerIndex, 0);
});

test('Cruella AI (Normal & Cunning) completes 2-player and 4-player matches cleanly with zero softlocks', () => {
  for (const difficulty of ['normal', 'cunning'] as const) {
    let sim = createGame('cruella', 'prince_john', 'ai', difficulty, 15011);
    sim.players[0].isAi = true;
    let steps = 0;
    let crTurns = 0;
    let prev = sim.activePlayerIndex;
    while (sim.status === 'playing' && steps < 200) {
      const next = computeNextAiStep(sim);
      assert.notEqual(
        next,
        sim,
        `Cruella (${difficulty}) stalled at step ${steps} pending=${sim.pending?.type}`
      );
      if (prev === 0 && next.activePlayerIndex === 1) crTurns++;
      prev = next.activePlayerIndex;
      sim = next;
      steps++;
    }
    assert.ok(crTurns >= 4 || sim.status === 'gameover', `Cruella (${difficulty}) completed ${crTurns} turns`);
  }

  let four = createGame(
    [
      { villainId: 'cruella', isAi: true },
      { villainId: 'yzma', isAi: true },
      { villainId: 'scar', isAi: true },
      { villainId: 'ratigan', isAi: true },
    ],
    'ai',
    'cunning',
    15012
  );
  const seen = new Set<number>([four.activePlayerIndex]);
  let steps = 0;
  while (four.status === 'playing' && steps < 240) {
    const next = computeNextAiStep(four);
    assert.notEqual(
      next,
      four,
      `4-player Cruella stalled at step ${steps} pending=${four.pending?.type}`
    );
    seen.add(next.activePlayerIndex);
    four = next;
    steps++;
  }
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3]);
});

test('Mother Gothel setup, Trust, Rapunzel movement/defeat, Villain cards, Fate cards, Conditions, and Start-of-Turn Victory', () => {
  const base = createGame('mother_gothel', 'prince_john', 'local', 'normal', 16001);
  let s = structuredClone(base);
  const mg = s.players[0];
  const def = VILLAINS.mother_gothel;

  // 1. Setup & deck counts
  assert.equal(def.villainDeck.reduce((sum, c) => sum + c.copies, 0), 30);
  assert.equal(def.fateDeck.reduce((sum, c) => sum + c.copies, 0), 15);
  assert.equal(mg.power, 0);
  assert.equal(mg.hand.length + mg.villainDeck.length, 30);
  assert.equal(mg.fateDeck.length, 15);
  assert.equal(getMotherGothelTrust(mg), 0);
  assert.equal(getRapunzelLocationIndex(mg), 0);
  assert.equal(mg.locations[0].heroes[0].effectKey, 'gothel_rapunzel');
  assert.equal(mg.locations[0].heroes[0].strength, 4);

  const findVillain = (ek: string) => {
    const all = [...base.players[0].hand, ...base.players[0].villainDeck];
    const found = all.find((c) => c.effectKey === ek);
    assert.ok(found, `Missing villain card ${ek}`);
    return { ...found };
  };
  const findFate = (ek: string) => {
    const all = [...base.players[0].locations[0].heroes, ...base.players[0].fateDeck];
    const found = all.find((c) => c.effectKey === ek);
    assert.ok(found, `Missing fate card ${ek}`);
    return { ...found };
  };

  // 2. End-of-turn Rapunzel advances +1 toward Corona; Mother Knows Best prevents it; at Corona loses 1 Trust (floor 0)
  s = moveVillain(s, 1); // Snuggly Duckling
  s = endTurn(s); // Rapunzel moves 0 -> 1
  assert.equal(getRapunzelLocationIndex(s.players[0]), 1);
  s = confirmLocalHandoff(s);
  s = moveVillain(s, 1);
  s = endTurn(s);
  s = confirmLocalHandoff(s); // Back to Gothel

  const mkb = findVillain('gothel_mother_knows');
  s.players[0].power = 5;
  s.players[0].hand = [mkb];
  s = moveVillain(s, 2); // The Forest has play_card
  s.pending = { type: 'play_card_select', slotId: 'mg_tf_play1' };
  s = selectCardToPlay(s, mkb.uid);
  assert.equal(s.players[0].gothelPreventRapunzelMoveThisTurn, true);
  s = endTurn(s); // Mother Knows Best prevents Rapunzel advance!
  assert.equal(getRapunzelLocationIndex(s.players[0]), 1);
  assert.equal(s.players[0].gothelPreventRapunzelMoveThisTurn, false);

  // 3. Misdirection (+1 toward Corona & +1 Trust), Te Quiero Más (+1 same loc / +2 at Tower), Let Down Your Hair, Bad Guy
  let vs = createGame('mother_gothel', 'prince_john', 'local', 'normal', 16002);
  vs.players[1].hand = [];
  vs = moveVillain(vs, 1);
  vs.players[0].power = 15;
  const misdir = findVillain('gothel_misdirection');
  const loveMost1 = findVillain('gothel_love_most');
  const letDown = findVillain('gothel_let_down_hair');
  const badGuy = findVillain('gothel_bad_guy');
  vs.players[0].hand = [misdir, loveMost1, letDown, badGuy];

  // Misdirection moves Rapunzel 0 -> 1 and grants +1 Trust
  vs.pending = { type: 'play_card_select', slotId: 'mg_sd_play1' };
  vs = selectCardToPlay(vs, misdir.uid);
  assert.equal(getRapunzelLocationIndex(vs.players[0]), 1);
  assert.equal(getMotherGothelTrust(vs.players[0]), 1);

  // Gothel is at loc 1 and Rapunzel is at loc 1 -> Te Quiero Más gives +1 Trust (total 2)
  vs.pending = { type: 'play_card_select', slotId: 'mg_sd_play2' };
  vs = selectCardToPlay(vs, loveMost1.uid);
  assert.equal(getMotherGothelTrust(vs.players[0]), 2);

  // Move Rapunzel 1 -> 2 with a 2nd Misdirection (+1 Trust, total 3) so Let Down Your Hair opens choice modal (1 vs 2 steps)
  const misdir2 = { ...findVillain('gothel_misdirection'), uid: 'mis_2' };
  vs.players[0].hand.push(misdir2);
  vs.pending = { type: 'play_card_select', slotId: 'test_mis2' };
  vs = selectCardToPlay(vs, 'mis_2');
  assert.equal(getRapunzelLocationIndex(vs.players[0]), 2);
  assert.equal(getMotherGothelTrust(vs.players[0]), 3);

  // Let Down Your Hair moves Rapunzel 2 -> 0 (Tower) via modal
  vs.pending = { type: 'play_card_select', slotId: 'test_ldh' };
  vs = selectCardToPlay(vs, letDown.uid);
  assert.equal(vs.pending?.type, 'gothel_let_down_hair');
  vs = resolveGothelLetDownHair(vs, 2);
  assert.equal(getRapunzelLocationIndex(vs.players[0]), 0);

  // Let Down Your Hair when already at Tower auto-resolves and gives +1 Trust (total 4)
  const letDown2 = { ...findVillain('gothel_let_down_hair'), uid: 'ldh_2' };
  vs.players[0].hand.push(letDown2);
  vs.pending = { type: 'play_card_select', slotId: 'test_ldh2' };
  vs = selectCardToPlay(vs, 'ldh_2');
  assert.equal(vs.pending, null);
  assert.equal(getMotherGothelTrust(vs.players[0]), 4);

  // Bad Guy moves Rapunzel to Tower (already at 0) & loses 1 Trust (total 3)
  vs.pending = { type: 'play_card_select', slotId: 'test_bg' };
  vs = selectCardToPlay(vs, badGuy.uid);
  assert.equal(getMotherGothelTrust(vs.players[0]), 3);

  // Hair Brush grants +1 Trust on play at Rapunzel's loc AND +1 Trust when moved onto Rapunzel
  const brush = findVillain('gothel_hair_brush');
  vs.players[0].hand.push(brush);
  vs.pending = { type: 'play_card_select', slotId: 'test_brush' };
  vs = resolvePlayCard(vs, brush.uid, 0); // Rapunzel is at 0 -> +1 Trust (total 4)
  assert.equal(getMotherGothelTrust(vs.players[0]), 4);

  // Now move Rapunzel to loc 1, then move Hair Brush from 0 -> 1 -> +1 Trust (total 5)
  vs.players[0].locations[1].heroes.push(vs.players[0].locations[0].heroes.pop()!);
  vs.pending = { type: 'move_ally_item', slotId: 'test_mv_brush' };
  vs = resolveMoveAllyOrItem(vs, 0, brush.uid, 1);
  assert.equal(getMotherGothelTrust(vs.players[0]), 5);

  // What Once Was Mine recovers card from discard
  const recoverCard = findVillain('gothel_what_once');
  vs.players[0].hand.push(recoverCard);
  vs.pending = { type: 'play_card_select', slotId: 'test_wom' };
  vs = selectCardToPlay(vs, recoverCard.uid);
  assert.equal(vs.pending?.type, 'gothel_recover_discard');
  vs = resolveGothelRecoverDiscard(vs, badGuy.uid);
  assert.equal(vs.players[0].hand.some((c) => c.uid === badGuy.uid), true);

  // 4. Royal Guard move escorts Hero, Stabbington sends Rapunzel to Tower, Royal Rider adjacent vanquish, Knife +1 Trust on defeating Rapunzel, Crown choice
  const guard = findVillain('gothel_royal_guard');
  const stabbington = findVillain('gothel_stabbington');
  const rider = findVillain('gothel_royal_rider');
  const crown = findVillain('gothel_crown');
  const knife = findVillain('gothel_knife');
  const flynn = findFate('gothel_flynn');
  const pan = findFate('frying_pan_attach');

  vs.players[0].locations[1].allies.push({ ...guard });
  vs.players[0].locations[1].heroes.push({ ...flynn });
  // Royal Guard moves 1 -> 2 and escorts Flynn
  vs.pending = { type: 'move_ally_item', slotId: 'test_rg_mv' };
  vs = resolveMoveAllyOrItem(vs, 1, guard.uid, 2);
  assert.equal(vs.pending?.type, 'gothel_royal_guard_move');
  vs = resolveGothelRoyalGuardMove(vs, flynn.uid);
  assert.equal(vs.players[0].locations[2].heroes.some((h) => h.uid === flynn.uid), true);

  // Crown at loc 2 + Royal Rider at loc 1 vanquishes Flynn (Str 4: Rider 3 + Guard 2 = 5) -> Flynn gives +2 Trust, Crown offers choice ('trust' -> +1 Trust)
  vs.players[0].locations[2].items.push({ ...crown });
  vs.players[0].locations[1].allies.push({ ...rider });
  const rapAt1 = vs.players[0].locations[1].heroes.find((h) => h.effectKey === 'gothel_rapunzel')!;
  assert.ok(rapAt1);
  const eligFlynn = getEligibleAlliesForHero(vs.players[0], 2, flynn);
  assert.equal(eligFlynn.some((e) => e.ally.uid === rider.uid && e.isAdjacent), true);
  const trustBeforeFlynn = getMotherGothelTrust(vs.players[0]);
  vs.pending = { type: 'vanquish_select', slotId: 'test_van_flynn', selectedAllyUids: [] };
  vs = resolveVanquish(vs, 2, flynn.uid, [rider.uid, guard.uid]);
  assert.equal(vs.pending?.type, 'gothel_crown_choice');
  vs = resolveGothelCrownChoice(vs, 'trust');
  assert.equal(getMotherGothelTrust(vs.players[0]), trustBeforeFlynn + 3); // +2 Flynn + 1 Crown

  // Stabbington played at Rapunzel's loc (1) sends Rapunzel to Tower (0)
  vs.players[0].hand.push(stabbington);
  vs.pending = { type: 'play_card_select', slotId: 'test_stab' };
  vs = resolvePlayCard(vs, stabbington.uid, 1);
  assert.equal(vs.pending?.type, 'gothel_stabbington_rapunzel');
  vs = resolveGothelStabbingtonRapunzel(vs, true);
  assert.equal(getRapunzelLocationIndex(vs.players[0]), 0);

  // Knife attached to an Ally (+2 Str) grants +1 Trust when defeating Rapunzel, Frying Pan gives +1 Str & is discarded on defeat, and Rapunzel returns to Tower!
  // Put Rapunzel at loc 2 with Frying Pan (total Str 5); Ally with Str 3 + Knife (+2 = 5) defeats her!
  const rapObj = vs.players[0].locations[0].heroes.shift()!;
  rapObj.attachedItems = [{ ...pan }];
  vs.players[0].locations[2].heroes.push(rapObj);
  assert.equal(getHeroEffectiveStrength(vs.players[0].locations[2], rapObj, vs.players[0]), 5);
  const allyForKnife = { ...findVillain('gothel_royal_rider'), uid: 'rider_k', attachedItems: [{ ...knife }] };
  vs.players[0].locations[2].allies.push(allyForKnife);
  assert.equal(getAllyEffectiveStrength(vs.players[0].locations[2], allyForKnife, vs.players[0]), 5);
  const trustBeforeRapDefeat = getMotherGothelTrust(vs.players[0]);
  vs.pending = { type: 'vanquish_select', slotId: 'test_van_rap', selectedAllyUids: [] };
  vs = resolveVanquish(vs, 2, rapObj.uid, ['rider_k']);
  assert.equal(getMotherGothelTrust(vs.players[0]), trustBeforeRapDefeat + 1); // Knife +1 Trust!
  assert.equal(getRapunzelLocationIndex(vs.players[0]), 0); // Returned to Tower!
  assert.equal(vs.players[0].fateDiscard.some((c) => c.uid === pan.uid), true); // Frying Pan discarded!
  assert.equal(vs.players[0].locations[0].heroes[0].attachedItems?.length ?? 0, 0);

  // Revenge vanquish on a non-Rapunzel Hero grants +1 Trust
  const hookHand = findFate('gothel_hook_hand'); // Str 2
  const guardRev = { ...findVillain('gothel_royal_guard'), uid: 'rg_rev' };
  const revengeCard = findVillain('gothel_revenge');
  vs.players[0].locations[2].heroes.push({ ...hookHand });
  vs.players[0].locations[2].allies.push(guardRev);
  vs.players[0].hand.push(revengeCard);
  const trustBeforeRev = getMotherGothelTrust(vs.players[0]);
  vs.pending = { type: 'play_card_select', slotId: 'test_rev' };
  vs = selectCardToPlay(vs, revengeCard.uid);
  assert.equal(vs.pending?.type, 'vanquish_select');
  vs = resolveVanquish(vs, 2, hookHand.uid, ['rg_rev']);
  assert.equal(getMotherGothelTrust(vs.players[0]), trustBeforeRev + 1);

  // 5. Pascal, Ulf, Maximus, Aging, Floating Lights, Queen & King, Shorty, Everyone Has a Dream
  let fs = createGame('prince_john', 'mother_gothel', 'local', 'normal', 16003);
  fs.players[0].hand = [];
  const pascal = findFate('gothel_pascal');
  const ulf = findFate('gothel_ulf');
  const maximus = findFate('gothel_maximus');
  const aging = findFate('gothel_aging');
  const lights = findFate('gothel_floating_lights');
  const queenKing = findFate('gothel_queen_king');
  const dream = findFate('gothel_everyone_dream');
  const shorty = findFate('gothel_shorty');

  fs = moveVillain(fs, 2); // PJ's turn to Fate Gothel (player 1)
  fs.players[1].trust = 6;
  fs.players[1].locations[1].heroes.push({ ...pascal });
  assert.equal(hasPascalAtLocation(fs.players[1].locations[1]), true);

  // Move Rapunzel to loc 2, put Pascal at loc 0; defeating Rapunzel from loc 2 returns her to 0 -> Pascal pushes 0 -> 1!
  fs.players[1].locations[1].heroes = [];
  const rHero = fs.players[1].locations[0].heroes.shift()!;
  fs.players[1].locations[0].heroes.push({ ...pascal });
  fs.players[1].locations[2].heroes.push(rHero);
  fs.players[1].locations[2].allies = [{ ...findVillain('gothel_stabbington'), uid: 'stab_p', strength: 5 }];
  fs.pending = { type: 'vanquish_select', slotId: 'mg_v_pascal', selectedAllyUids: [] };
  fs.activePlayerIndex = 1;
  fs = resolveVanquish(fs, 2, rHero.uid, ['stab_p']);
  assert.equal(getRapunzelLocationIndex(fs.players[1]), 1); // Returned to 0 -> Pascal pushed to 1!
  fs.activePlayerIndex = 0;
  fs.players[1].locations[0].heroes = []; // Clear Pascal for subsequent Fate checks

  // Test Floating Lights moves Rapunzel straight to Corona (3)
  fs.pending = { type: 'fate_choose', slotId: 'f_fl', targetPlayerIndex: 1, revealedCards: [lights] };
  fs = resolveFateChoice(fs, lights.uid, 0);
  assert.equal(getRapunzelLocationIndex(fs.players[1]), 3);

  // Queen & King played at Rapunzel's loc (3) causes -1 Trust
  const trustBeforeQK = getMotherGothelTrust(fs.players[1]);
  fs.pending = { type: 'fate_choose', slotId: 'f_qk', targetPlayerIndex: 1, revealedCards: [queenKing] };
  fs = resolveFateChoice(fs, queenKing.uid, 3);
  assert.equal(getMotherGothelTrust(fs.players[1]), trustBeforeQK - 1);

  // Everyone Has a Dream -> -1 Trust
  fs.pending = { type: 'fate_choose', slotId: 'f_ed', targetPlayerIndex: 1, revealedCards: [dream] };
  fs = resolveFateChoice(fs, dream.uid, 0);
  assert.equal(getMotherGothelTrust(fs.players[1]), trustBeforeQK - 2);

  // Ulf blocks Allies leaving his location; Maximus moves Royal Rider only if Ulf is NOT there
  const riderAt2 = { ...findVillain('gothel_royal_rider'), uid: 'rr_2', cost: 2 };
  const brushAt2 = { ...findVillain('gothel_hair_brush'), uid: 'hb_2', cost: 1 };
  fs.players[1].locations[2].allies = [riderAt2];
  fs.players[1].locations[2].items = [brushAt2];
  fs.players[1].locations[2].heroes = [{ ...ulf }];
  assert.equal(hasUlfAtLocation(fs.players[1].locations[2]), true);
  assert.equal(canMoveAllyCard(fs.players[1].locations[2], riderAt2), false);
  assert.equal(getGothelMaximusTargets(fs.players[1].locations, 2).length, 0); // Blocked by Ulf

  fs.players[1].locations[2].heroes = [];
  assert.equal(getGothelMaximusTargets(fs.players[1].locations, 2).length, 1);
  fs.pending = { type: 'fate_choose', slotId: 'f_max', targetPlayerIndex: 1, revealedCards: [maximus] };
  fs = resolveFateChoice(fs, maximus.uid, 2, { gothelMaximusMove: { allyUid: 'rr_2', toLocIdx: 3 } });
  assert.equal(fs.players[1].locations[3].allies.some((a) => a.uid === 'rr_2'), true);

  // Aging discards an Ally or Item of cost <= 2
  const agingTargets = getGothelAgingTargets(fs.players[1]);
  assert.equal(agingTargets.some((t) => t.card.uid === 'hb_2'), true);
  fs.pending = { type: 'fate_choose', slotId: 'f_age', targetPlayerIndex: 1, revealedCards: [aging] };
  fs = resolveFateChoice(fs, aging.uid, 0, {
    gothelAgingTarget: { locIdx: 2, cardUid: 'hb_2', cardKind: 'item' },
  });
  assert.equal(fs.players[1].locations[2].items.length, 0);
  assert.equal(fs.players[1].villainDiscard.some((c) => c.uid === 'hb_2'), true);

  // Shorty played at Gothel's currentLocation moves Gothel to chosen location
  fs.players[1].currentLocation = 0;
  fs.pending = { type: 'fate_choose', slotId: 'f_sh', targetPlayerIndex: 1, revealedCards: [shorty] };
  fs = resolveFateChoice(fs, shorty.uid, 0, { gothelShortyMoveLocIdx: 3 });
  assert.equal(fs.players[1].currentLocation, 3);

  // Hook Hand discards 1 random card from Gothel's hand
  const handBeforeHook = fs.players[1].hand.length;
  assert.ok(handBeforeHook > 0);
  fs.pending = { type: 'fate_choose', slotId: 'f_hh', targetPlayerIndex: 1, revealedCards: [hookHand] };
  fs = resolveFateChoice(fs, hookHand.uid, 1);
  assert.equal(fs.players[1].hand.length, handBeforeHook - 1);

  // 6. Egomania & Duplicity Conditions + Start-of-Turn Victory at >= 10 Trust
  let cs = createGame('mother_gothel', 'prince_john', 'local', 'normal', 16004);
  const egomania = findVillain('gothel_egomania');
  const duplicity = findVillain('gothel_duplicity');
  cs.players[0].hand = [egomania, duplicity];
  cs.players[0].trust = 10; // Reaching 10 mid-turn does NOT win yet
  assert.equal(cs.status, 'playing');
  cs = moveVillain(cs, 1);
  cs.players[0].locations[0].heroes = []; // Move Rapunzel to Corona (loc 3) so endTurn loses 1 Trust (10 -> 9)
  cs.players[0].locations[3].heroes = [{ ...findFate('gothel_rapunzel'), strength: 4 }];
  const dupTarget = { ...findFate('gothel_ulf'), uid: 'dup_target' }; // Str 2
  cs.players[0].locations[1].heroes.push(dupTarget);

  cs = endTurn(cs); // Rapunzel already at Corona -> Trust drops 10 -> 9!
  assert.equal(getMotherGothelTrust(cs.players[0]), 9);
  cs = confirmLocalHandoff(cs); // PJ's turn

  // PJ moves an Ally -> triggers Egomania -> moves Rapunzel back to Tower (0)!
  cs = moveVillain(cs, 1);
  cs.players[1].locations[0].allies.push({ uid: 'pj_a1', defId: 'pj_nutsy', name: 'Nutsy', type: 'ally', cost: 2, strength: 2, description: '' });
  cs.pending = { type: 'move_ally_item', slotId: 'pj_mv' };
  cs = resolveMoveAllyOrItem(cs, 0, 'pj_a1', 1);
  assert.equal(cs.pending?.type, 'condition_prompt');
  if (cs.pending?.type === 'condition_prompt') {
    assert.equal(cs.pending.conditionKind, 'egomania');
  }
  cs = resolveConditionPrompt(cs, true);
  assert.equal(getRapunzelLocationIndex(cs.players[0]), 0);

  // PJ defeats a Str 3 Hero -> triggers Duplicity -> Gothel defeats dup_target (Str 2)
  cs.players[1].locations[1].allies.push({ uid: 'pj_a2', defId: 'pj_trigger', name: 'Trigger', type: 'ally', cost: 2, strength: 2, description: '' });
  cs.players[1].locations[1].heroes.push({ uid: 'pj_h3', defId: 'pj_f_tuck', name: 'Fray Tuck', type: 'hero', strength: 3, description: '' });
  cs.pending = { type: 'vanquish_select', slotId: 'pj_van', selectedAllyUids: [] };
  cs = resolveVanquish(cs, 1, 'pj_h3', ['pj_a1', 'pj_a2']);
  assert.equal(cs.pending?.type, 'condition_prompt');
  if (cs.pending?.type === 'condition_prompt') {
    assert.equal(cs.pending.conditionKind, 'duplicity');
  }
  cs = resolveConditionPrompt(cs, true);
  assert.equal(cs.pending?.type, 'gothel_duplicity_defeat');
  assert.equal(getGothelDuplicityTargets(cs.players[0]).some((t) => t.hero.uid === 'dup_target'), true);
  cs = resolveGothelDuplicityDefeat(cs, 1, 'dup_target');
  assert.equal(cs.players[0].locations[1].heroes.length, 0);

  // Set Gothel Trust to 10 -> PJ ends turn -> Start of Gothel's turn -> Gothel WINS!
  cs.players[0].trust = 10;
  cs = endTurn(cs);
  assert.equal(cs.status, 'gameover');
  assert.equal(cs.winnerIndex, 0);
});

test('Mother Gothel AI (Normal & Cunning) completes 2-player and 4-player matches cleanly with zero softlocks', () => {
  for (const difficulty of ['normal', 'cunning'] as const) {
    let sim = createGame('mother_gothel', 'prince_john', 'ai', difficulty, 16011);
    sim.players[0].isAi = true;
    let steps = 0;
    let mgTurns = 0;
    let prev = sim.activePlayerIndex;
    while (sim.status === 'playing' && steps < 200) {
      const next = computeNextAiStep(sim);
      assert.notEqual(
        next,
        sim,
        `Mother Gothel (${difficulty}) stalled at step ${steps} pending=${sim.pending?.type}`
      );
      if (prev === 0 && next.activePlayerIndex === 1) mgTurns++;
      prev = next.activePlayerIndex;
      sim = next;
      steps++;
    }
    assert.ok(mgTurns >= 4 || sim.status === 'gameover', `Mother Gothel (${difficulty}) completed ${mgTurns} turns`);
  }

  let four = createGame(
    [
      { villainId: 'mother_gothel', isAi: true },
      { villainId: 'cruella', isAi: true },
      { villainId: 'yzma', isAi: true },
      { villainId: 'scar', isAi: true },
    ],
    'ai',
    'cunning',
    16012
  );
  const seen = new Set<number>([four.activePlayerIndex]);
  let steps = 0;
  while (four.status === 'playing' && steps < 240) {
    const next = computeNextAiStep(four);
    assert.notEqual(
      next,
      four,
      `4-player Mother Gothel stalled at step ${steps} pending=${four.pending?.type}`
    );
    seen.add(next.activePlayerIndex);
    four = next;
    steps++;
  }
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3]);
});

test('Pete deck integrity, 4-of-5 Goal Token setup, start-of-turn goals, Mickey block, and instant win', () => {
  const base = createGame('pete', 'prince_john', 'local', 'normal', 17001);
  const pete = base.players[0];
  const def = VILLAINS.pete;

  // Verify exact 30 Villain cards + 15 Fate cards + 4 locations
  const villainCount = def.villainDeck.reduce((s, c) => s + c.copies, 0);
  const fateCount = def.fateDeck.reduce((s, c) => s + c.copies, 0);
  assert.equal(villainCount, 30, 'Pete must have exactly 30 Villain cards');
  assert.equal(fateCount, 15, 'Pete must have exactly 15 Fate cards');
  assert.equal(pete.locations.length, 4);

  // Verify 4 of 5 random Goal tokens assigned (1 per location) and 1 unused
  assert.equal(pete.peteGoals?.length, 4);
  assert.ok(pete.peteUnusedGoal, 'Pete must have 1 unused 5th goal token');
  const assignedIds = pete.locations.map((l) => l.peteGoal?.id);
  assert.equal(new Set(assignedIds).size, 4, 'Each location gets a unique Goal token');
  assert.ok(!assignedIds.includes(pete.peteUnusedGoal.id), 'Unused goal is not placed on any location');
  assert.equal(pete.locations.every((l) => l.peteGoal && !l.peteGoal.completed && !l.peteGoal.revealed), true);

  // Configure specific start-of-turn goals on locations 0..2 and power_play on loc 3
  const clone = structuredClone(base);
  const p0 = clone.players[0];
  p0.locations[0].peteGoal = {
    id: 'rule_the_realm',
    name: 'Domina el Reino',
    description: 'Inicia tu turno con más Aliados que Héroes en cada locación.',
    locationIndex: 0,
    completed: false,
    revealed: false,
  };
  p0.locations[1].peteGoal = {
    id: 'round_up',
    name: 'Reúne a la Banda',
    description: 'Inicia tu turno con Aliados cuya Fuerza total sea 10 o más en esta locación.',
    locationIndex: 1,
    completed: false,
    revealed: false,
  };
  p0.locations[2].peteGoal = {
    id: 'strike_it_rich',
    name: 'Hazte de Oro',
    description: 'Inicia tu turno con al menos 3 Objetos en esta locación.',
    locationIndex: 2,
    completed: false,
    revealed: false,
  };
  p0.locations[3].peteGoal = {
    id: 'power_play',
    name: 'Jugada de Poder',
    description: 'Gasta al menos 6 de Poder en un turno mientras Pedro está en esta locación.',
    locationIndex: 3,
    completed: true,
    revealed: true,
  };

  // Place allies/items to satisfy rule_the_realm, round_up (10 str), and strike_it_rich (3 items)
  const banditDef = def.villainDeck.find((c) => c.defId === 'pt_bandit')!;
  const cargoDef = def.villainDeck.find((c) => c.defId === 'pt_stolen_cargo')!;
  for (let i = 0; i < 4; i++) {
    p0.locations[i].allies.push({
      ...banditDef,
      uid: `b_loc_${i}`,
      strength: 3,
      strengthMod: 0,
      tempStrengthMod: 0,
      attachedItems: [],
    });
  }
  // Add 3 more Bandits (3x3 = 9 + 3 = 12 >= 10) at loc 1 for round_up
  for (let k = 0; k < 3; k++) {
    p0.locations[1].allies.push({
      ...banditDef,
      uid: `b_extra_${k}`,
      strength: 3,
      strengthMod: 0,
      tempStrengthMod: 0,
      attachedItems: [],
    });
  }
  // Add 3 items at loc 2 for strike_it_rich
  for (let k = 0; k < 3; k++) {
    p0.locations[2].items.push({
      ...cargoDef,
      uid: `item_${k}`,
    });
  }

  // Put Mickey Mouse in Realm -> blocks all goal completions!
  const mickeyDef = def.fateDeck.find((c) => c.effectKey === 'pete_mickey')!;
  p0.locations[3].heroes.push({
    ...mickeyDef,
    uid: 'mickey_1',
    strengthMod: 0,
    attachedItems: [],
    stolenItems: [],
  });
  const blockedEval = evaluatePeteStartOfTurnGoals(p0);
  assert.equal(blockedEval.completedGoalNames.length, 0, 'Mickey Mouse must block all goal completions');

  // Remove Mickey Mouse -> all 3 start-of-turn goals complete -> 4/4 goals -> instant win!
  p0.locations[3].heroes = [];
  const evalRes = evaluatePeteStartOfTurnGoals(p0);
  assert.equal(evalRes.completedGoalNames.length, 3, 'All 3 start-of-turn goals should complete');
  clone.players[0] = evalRes.player;
  const wonState = checkPeteGoalWin(clone, 0);
  assert.equal(wonState.status, 'gameover');
  assert.equal(wonState.winnerIndex, 0);
});

test('Pete Allies, Effects, Donald vanquish gate, and resolution helpers work cleanly', () => {
  let state = createGame('pete', 'prince_john', 'local', 'normal', 17002);
  state = moveVillain(state, 1);
  const def = VILLAINS.pete;
  const banditDef = def.villainDeck.find((c) => c.defId === 'pt_bandit')!;
  const horseDef = def.villainDeck.find((c) => c.defId === 'pt_horse')!;
  const parrotDef = def.villainDeck.find((c) => c.defId === 'pt_parrot')!;
  const cricketDef = def.villainDeck.find((c) => c.defId === 'pt_cricket')!;
  const donaldDef = def.fateDeck.find((c) => c.effectKey === 'pete_donald')!;
  const goofyDef = def.fateDeck.find((c) => c.effectKey === 'pete_goofy')!;

  // 1. Bandit chaining via resolvePeteBanditExtra
  state.players[0].power = 6;
  state.players[0].hand = state.players[0].hand.filter((c) => c.defId !== 'pt_bandit');
  state.players[0].hand.push({ ...banditDef, uid: 'bandit_chain_1', strength: 3, strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
  state.pending = {
    type: 'pete_bandit_extra',
    slotId: 's0',
    locationIndex: 0,
    banditHandUid: 'bandit_chain_1',
    cost: 2,
  };
  state = resolvePeteBanditExtra(state, true, 'bandit_chain_1', 0);
  assert.equal(state.players[0].power, 4);
  assert.equal(state.players[0].powerSpentThisTurn, 2);
  assert.equal(state.players[0].locations[0].allies.some((a) => a.uid === 'bandit_chain_1'), true);
  assert.equal(state.pending, null);

  // 2. Horse moving an ally to adjacent location
  state.players[0].locations[0].allies.push({ ...horseDef, uid: 'horse_1', strength: 3, strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
  state.pending = {
    type: 'pete_horse_move',
    slotId: 's0',
    horseUid: 'horse_1',
    fromLocIdx: 0,
  };
  state = resolvePeteHorseMove(state, 'bandit_chain_1', 1);
  assert.equal(state.players[0].locations[0].allies.some((a) => a.uid === 'bandit_chain_1'), false);
  assert.equal(state.players[0].locations[1].allies.some((a) => a.uid === 'bandit_chain_1'), true);

  // 3. Parrot recovering an ally/item from discard
  state.players[0].villainDiscard.push({ ...parrotDef, uid: 'parrot_disc', strength: 2, strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
  state.pending = {
    type: 'pete_parrot_recover',
    slotId: 's0',
    parrotUid: 'parrot_play',
  };
  state = resolvePeteParrotRecover(state, 'parrot_disc');
  assert.equal(state.players[0].hand.some((c) => c.uid === 'parrot_disc'), true);

  // 4. Sneaky Pete scry top 3
  const top3 = state.players[0].villainDeck.slice(0, 3);
  state.players[0].villainDeck = state.players[0].villainDeck.slice(3);
  state.pending = {
    type: 'pete_sneaky_pete_scry',
    slotId: 's0',
    cardUid: 'sp_1',
    topThree: top3,
    discardUids: [],
  };
  state = resolvePeteSneakyPeteScry(state, [top3[0].uid], [top3[2].uid, top3[1].uid]);
  assert.equal(state.players[0].villainDiscard.some((c) => c.uid === top3[0].uid), true);
  assert.equal(state.players[0].villainDeck[0].uid, top3[2].uid);

  // 5. Cricket move with passenger
  state.players[0].locations[1].allies.push({ ...cricketDef, uid: 'cricket_1', strength: 2, strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
  state.pending = {
    type: 'pete_cricket_move',
    slotId: 's_act',
    cricketUid: 'cricket_1',
    locationIndex: 1,
  };
  state = resolvePeteCricketMove(state, 2, 'bandit_chain_1');
  assert.equal(state.players[0].locations[2].allies.some((a) => a.uid === 'cricket_1'), true);
  assert.equal(state.players[0].locations[2].allies.some((a) => a.uid === 'bandit_chain_1'), true);
  assert.equal(state.players[0].power, 3);

  // 6. Donald Duck requires being defeated before other Heroes
  state.players[0].locations[0].heroes.push({ ...donaldDef, uid: 'donald_1', strengthMod: 0, attachedItems: [], stolenItems: [] });
  state.players[0].locations[1].heroes.push({ ...goofyDef, uid: 'goofy_1', strengthMod: 0, attachedItems: [], stolenItems: [] });
  assert.equal(canTargetHeroForVanquish(state.players[0], state.players[0].locations[0].heroes[0]), true);
  assert.equal(canTargetHeroForVanquish(state.players[0], state.players[0].locations[1].heroes[0]), false);

  // 7. Air Strike defeats hero <= 4, relocates Pete, and ends turn
  state.players[1].hand = [];
  state.pending = {
    type: 'pete_air_strike_select',
    slotId: 's_play',
    cardUid: 'as_1',
  };
  state = resolvePeteAirStrikeSelect(state, 'donald_1', 3);
  assert.equal(state.players[0].locations[0].heroes.length, 0);
  assert.equal(state.players[0].currentLocation, 3);
  assert.equal(state.activePlayerIndex, 1, 'Air Strike ends Pete turn immediately');

  // 8. Mischief & Outrage conditions resolve cleanly
  state.players[0].villainDiscard.push({ ...banditDef, uid: 'misc_target', strength: 3, strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
  state.pending = {
    type: 'pete_mischief_recover',
    playerIndex: 0,
    conditionCardUid: 'cond_m',
  };
  state = resolvePeteMischiefRecover(state, 'misc_target');
  assert.equal(state.players[0].hand.some((c) => c.uid === 'misc_target'), true);

  state.pending = {
    type: 'pete_outrage_move',
    playerIndex: 0,
    conditionCardUid: 'cond_o',
  };
  state = resolvePeteOutrageMove(state, 1);
  assert.equal(state.players[0].currentLocation, 1);
});

test('Pete AI (Normal & Cunning) completes 2-player and 4-player matches cleanly with zero softlocks', () => {
  for (const difficulty of ['normal', 'cunning'] as const) {
    let sim = createGame('pete', 'prince_john', 'ai', difficulty, 17011);
    sim.players[0].isAi = true;
    let steps = 0;
    let peteTurns = 0;
    let prev = sim.activePlayerIndex;
    while (sim.status === 'playing' && steps < 220) {
      const next = computeNextAiStep(sim);
      assert.notEqual(
        next,
        sim,
        `Pete (${difficulty}) stalled at step ${steps} pending=${sim.pending?.type}`
      );
      if (prev === 0 && next.activePlayerIndex === 1) peteTurns++;
      prev = next.activePlayerIndex;
      sim = next;
      steps++;
    }
    assert.ok(peteTurns >= 4 || sim.status === 'gameover', `Pete (${difficulty}) completed ${peteTurns} turns`);
  }

  let four = createGame(
    [
      { villainId: 'pete', isAi: true },
      { villainId: 'mother_gothel', isAi: true },
      { villainId: 'cruella', isAi: true },
      { villainId: 'yzma', isAi: true },
    ],
    'ai',
    'cunning',
    17012
  );
  const seen = new Set<number>([four.activePlayerIndex]);
  let steps = 0;
  while (four.status === 'playing' && steps < 240) {
    const next = computeNextAiStep(four);
    assert.notEqual(
      next,
      four,
      `4-player Pete stalled at step ${steps} pending=${four.pending?.type}`
    );
    seen.add(next.activePlayerIndex);
    four = next;
    steps++;
  }
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3]);
});

test('Prince John Fate deck has exact 15 cards (11 unique designs) and every Villain/Fate card maps by defId to an image', () => {
  const pj = VILLAINS.prince_john;
  assert.equal(pj.fateDeck.length, 11);
  const byId = Object.fromEntries(pj.fateDeck.map((c) => [c.defId, c.copies]));
  assert.deepEqual(byId, {
    pj_f_disguise: 3,
    pj_f_steal: 3,
    pj_f_alan: 1,
    pj_f_friar: 1,
    pj_f_king_richard: 1,
    pj_f_kluck: 1,
    pj_f_littlejohn: 1,
    pj_f_marian: 1,
    pj_f_robin: 1,
    pj_f_skippy: 1,
    pj_f_toby: 1,
  });

  const game = createGame('prince_john', 'maleficent', 'ai', 'normal', 2018);
  assert.equal(game.players[0].fateDeck.length, 15);
  assert.equal(game.players[1].fateDeck.length, 15);

  assert.ok(VILLAIN_LIST.length >= 21, 'Expected at least 21 playable villains including Syndrome');

  for (const [vid, def] of Object.entries(VILLAINS)) {
    const allDefs = [...def.villainDeck, ...def.fateDeck, ...(def.merlinDeck ?? [])];
    for (const card of allDefs) {
      assert.ok(
        Boolean(ASSETS.fullCardImages[card.defId]),
        `Missing ASSETS.fullCardImages entry for ${vid}:${card.defId} (${card.name})`
      );
    }
  }
  assert.ok(ASSETS.portraits.horned_king);
  assert.ok(ASSETS.officialBoards.horned_king);
  assert.ok(ASSETS.movers.horned_king);
  assert.ok(ASSETS.villainCardBacks.horned_king);
  assert.ok(ASSETS.fateCardBacks.horned_king);
  assert.ok(ASSETS.blackCauldronTiles.cauldron);
  assert.ok(ASSETS.blackCauldronTiles.power);
  assert.ok(ASSETS.portraits.lady_tremaine);
  assert.ok(ASSETS.officialBoards.lady_tremaine);
  assert.ok(ASSETS.movers.lady_tremaine);
  assert.ok(ASSETS.villainCardBacks.lady_tremaine);
  assert.ok(ASSETS.fateCardBacks.lady_tremaine);
  assert.ok(ASSETS.ladyTremaineTrappedToken);
  assert.ok(ASSETS.portraits.lotso);
  assert.ok(ASSETS.officialBoards.lotso);
  assert.ok(ASSETS.movers.lotso);
  assert.ok(ASSETS.villainCardBacks.lotso);
  assert.ok(ASSETS.fateCardBacks.lotso);
  assert.ok(ASSETS.lotsoBuzzTiles.guardian);
  assert.ok(ASSETS.lotsoBuzzTiles.demo);
});

test('Madam Mim official setup, 30/8/7 decks, exact Transformation pairing, dynamic Vanquish, immediate Merlin respawn, and instant win', () => {
  let state = createGame('madam_mim', 'maleficent', 'local', 'normal', 18001);
  const mim = state.players[0];

  // 1. Official 4 locations & exact deck counts: 30 Villain (4 hand + 26 deck), 8 Fate (5 unique), 7 Merlin (1 at loc 2 + 6 in merlinDeck)
  assert.equal(
    mim.locations.map((l) => l.id).join(','),
    'mim_woods,mim_cottage,mim_dueling_ground,mim_swamp'
  );
  assert.equal(mim.villainDeck.length + mim.hand.length, 30);
  assert.equal(mim.hand.length, 4);
  assert.equal(mim.villainDeck.length, 26);
  assert.equal(VILLAINS.madam_mim.fateDeck.length, 5);
  assert.equal(mim.fateDeck.length, 8);
  assert.equal(mim.locations[2].heroes.length, 1, '1 random Merlin Transformation starts at Dueling Ground');
  assert.equal(mim.locations[2].heroes[0].isMerlinTransformation, true);
  assert.equal(mim.merlinDeck?.length, 6);
  assert.equal(mim.merlinDiscard?.length, 0);
  assert.equal(getObjectiveProgress(mim).current, 0);
  assert.equal(getObjectiveProgress(mim).target, 7);

  // 2. Exact pairing rule & dynamic Vanquish action granted by Mim Transformation
  const caterpillarDef = VILLAINS.madam_mim.merlinDeck!.find((c) => c.defId === 'mim_m_caterpillar')!;
  const crabDef = VILLAINS.madam_mim.merlinDeck!.find((c) => c.defId === 'mim_m_crab')!;
  const mouseDef = VILLAINS.madam_mim.merlinDeck!.find((c) => c.defId === 'mim_m_mouse')!;
  const chickenDef = VILLAINS.madam_mim.villainDeck.find((c) => c.defId === 'mim_chicken')!;
  const tigerDef = VILLAINS.madam_mim.villainDeck.find((c) => c.defId === 'mim_tiger')!;
  const snakeDef = VILLAINS.madam_mim.villainDeck.find((c) => c.defId === 'mim_rattlesnake')!;

  const catHero = { ...caterpillarDef, uid: 'm_cat_1' };
  const crabHero = { ...crabDef, uid: 'm_crab_1' };
  const mouseHero = { ...mouseDef, uid: 'm_mouse_1' };
  const chickenAlly = { ...chickenDef, uid: 'a_chick_1', attachedItems: [] };
  const tigerAlly = { ...tigerDef, uid: 'a_tiger_1', attachedItems: [] };
  const snakeAlly = { ...snakeDef, uid: 'a_snake_1', attachedItems: [] };

  // Place Caterpillar & Crab at Dueling Ground (loc 2), Chicken at loc 2
  state.players[0].locations[2].heroes = [catHero, crabHero];
  state.players[0].locations[2].allies = [chickenAlly];
  state.players[0].locations[0].heroes = [mouseHero];
  state.players[0].locations[0].allies = [tigerAlly, snakeAlly];

  // Chicken can ONLY defeat Caterpillar, NOT Crab!
  const eligCat = getEligibleAlliesForHero(state.players[0], 2, catHero);
  const eligCrab = getEligibleAlliesForHero(state.players[0], 2, crabHero);
  assert.equal(eligCat.some((e) => e.ally.uid === 'a_chick_1'), true);
  assert.equal(eligCrab.length, 0);

  // Both Tiger and Rattlesnake can defeat Mouse!
  const eligMouse = getEligibleAlliesForHero(state.players[0], 0, mouseHero);
  assert.equal(eligMouse.some((e) => e.ally.uid === 'a_tiger_1'), true);
  assert.equal(eligMouse.some((e) => e.ally.uid === 'a_snake_1'), true);

  // Move Madam Mim to loc 2 -> dynamic Vanquish action mim_vanq_a_chick_1 appears!
  state = moveVillain(state, 2);
  const actionStates = getLocationActionStates(state.players[0], 2);
  const dynVanq = actionStates.find((s) => s.slot.id === 'mim_vanq_a_chick_1');
  assert.ok(dynVanq, 'Mim Transformation grants a dynamic Vanquish action at its location');
  assert.equal(dynVanq.available, true);

  // Trigger dynamic Vanquish and defeat Caterpillar -> Chicken discarded, Caterpillar -> merlinDiscard, top of merlinDeck drawn to loc 2!
  const topBeforeDefeat = state.players[0].merlinDeck![0].uid;
  const deckCountBefore = state.players[0].merlinDeck!.length;
  state = triggerActionSlot(state, 'mim_vanq_a_chick_1');
  assert.equal(state.pending?.type, 'vanquish_select');
  state = resolveVanquish(state, 2, 'm_cat_1', ['a_chick_1']);
  assert.equal(state.players[0].merlinDiscard?.some((c) => c.uid === 'm_cat_1'), true);
  assert.equal(state.players[0].locations[2].allies.some((a) => a.uid === 'a_chick_1'), false);
  assert.equal(state.players[0].villainDiscard.some((c) => c.uid === 'a_chick_1'), true);
  assert.equal(state.players[0].merlinDeck?.length, deckCountBefore - 1);
  assert.equal(
    state.players[0].locations[2].heroes.some((h) => h.uid === topBeforeDefeat),
    true,
    'Next Merlin Transformation immediately enters Dueling Ground'
  );

  // 3. Instant win when final Merlin Transformation is defeated with empty merlinDeck!
  state.players[0].merlinDeck = [];
  state.players[0].locations[2].heroes = [];
  state.players[0].locations[0].heroes = [mouseHero];
  state.players[0].locations[0].allies = [tigerAlly];
  state.pending = { type: 'vanquish_select', slotId: 'mim_vanq_a_tiger_1', selectedAllyUids: [] };
  state = resolveVanquish(state, 0, 'm_mouse_1', ['a_tiger_1']);
  assert.equal(state.status, 'gameover');
  assert.equal(state.winnerIndex, 0);
});

test('Madam Mim Villain Effects, Conditions, and all 5 Fate Effects work faithfully', () => {
  let state = createGame('madam_mim', 'prince_john', 'local', 'normal', 18002);
  state.players[0].power = 15;
  state.players[1].hand = [];
  state = moveVillain(state, 1); // Cottage (cannot stay at starting loc 0)

  const getDef = (id: string) => VILLAINS.madam_mim.villainDeck.find((c) => c.defId === id)!;
  const getFateDef = (id: string) => VILLAINS.madam_mim.fateDeck.find((c) => c.defId === id)!;

  // 1. I'm Not Cheating: peek top 2 of Merlin deck & swap order
  const m0 = state.players[0].merlinDeck![0].uid;
  const m1 = state.players[0].merlinDeck![1].uid;
  state.players[0].hand.push({ ...getDef('mim_im_not_cheating'), uid: 'e_inc_1' });
  state.pending = { type: 'play_card_select', slotId: 'test_inc' };
  state = selectCardToPlay(state, 'e_inc_1');
  assert.equal(state.pending?.type, 'mim_not_cheating_order');
  state = resolveMimNotCheatingOrder(state, true);
  assert.equal(state.players[0].merlinDeck![0].uid, m1);
  assert.equal(state.players[0].merlinDeck![1].uid, m0);

  // 2. Battle of Wits: draw 4 cards, then select & discard 4
  const handBeforeWits = state.players[0].hand.length;
  state.players[0].hand.push({ ...getDef('mim_battle_of_wits'), uid: 'e_bow_1' });
  state.pending = { type: 'play_card_select', slotId: 'test_bow' };
  state = selectCardToPlay(state, 'e_bow_1');
  assert.equal(state.pending?.type, 'mim_battle_wits_discard');
  assert.equal(state.players[0].hand.length, handBeforeWits + 4);
  const toDiscard = state.players[0].hand.slice(0, 4).map((c) => c.uid);
  for (const uid of toDiscard) {
    state = toggleMimBattleWitsDiscardCard(state, uid);
  }
  state = confirmMimBattleWitsDiscard(state);
  assert.equal(state.pending, null);
  assert.equal(state.players[0].hand.length, handBeforeWits);

  // 3. Wizard's Duel: play top Merlin Transformation to Dueling Ground (loc 2)
  const topForDuel = state.players[0].merlinDeck![0].uid;
  state.players[0].hand.push({ ...getDef('mim_wizards_duel'), uid: 'e_wd_1' });
  state.pending = { type: 'play_card_select', slotId: 'test_wd' };
  state = selectCardToPlay(state, 'e_wd_1');
  assert.equal(state.players[0].locations[2].heroes.some((h) => h.uid === topForDuel), true);

  // 4. I'll Make the Rules (cost 4): defeat any Merlin Transformation in Realm
  const victimMerlin = state.players[0].locations[2].heroes[0];
  state.players[0].hand.push({ ...getDef('mim_ill_make_the_rules'), uid: 'e_imr_1' });
  state.pending = { type: 'play_card_select', slotId: 'test_imr' };
  state = selectCardToPlay(state, 'e_imr_1');
  assert.equal(state.pending?.type, 'mim_make_rules_pick');
  state = resolveMimMakeRulesDefeat(state, 2, victimMerlin.uid);
  assert.equal(state.players[0].merlinDiscard?.some((c) => c.uid === victimMerlin.uid), true);

  // 5. Magnificent, Marvelous, Mad: shuffle Villain discard pile back into Villain deck
  const discBeforeMag = state.players[0].villainDiscard.length;
  const deckBeforeMag = state.players[0].villainDeck.length;
  assert.ok(discBeforeMag > 0);
  state.players[0].hand.push({ ...getDef('mim_magnificent'), uid: 'e_mag_1' });
  state.pending = { type: 'play_card_select', slotId: 'test_mag' };
  state = selectCardToPlay(state, 'e_mag_1');
  // Magnificent itself is discarded after shuffling the prior discard pile into deck (or shuffled in)
  assert.ok(state.players[0].villainDeck.length >= deckBeforeMag + discBeforeMag - 1);

  // 6. All 5 Fate Effects played by Prince John against Madam Mim
  state = endTurn(state);
  state = confirmLocalHandoff(state);
  state = moveVillain(state, 2); // PJ at Nottingham

  // 6a. Knowledge and Wisdom: move a Merlin Transformation to another location
  const merlinToMove = state.players[0].locations[2].heroes[0];
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_kw',
    targetPlayerIndex: 0,
    revealedCards: [{ ...getFateDef('mim_f_knowledge_wisdom'), uid: 'f_kw_1' }],
  };
  state = resolveFateChoice(state, 'f_kw_1', 0, {
    mimKnowledgeMove: { fromLocIdx: 2, heroUid: merlinToMove.uid, toLocIdx: 3 },
  });
  assert.equal(state.players[0].locations[3].heroes.some((h) => h.uid === merlinToMove.uid), true);

  // 6b. Archimedes: swap a Merlin Transformation with top of Merlin deck
  const merlinBeforeArch = state.players[0].locations[3].heroes[0];
  const topBeforeArch = state.players[0].merlinDeck![0];
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_arch',
    targetPlayerIndex: 0,
    revealedCards: [{ ...getFateDef('mim_f_archimedes'), uid: 'f_arch_1' }],
  };
  state = resolveFateChoice(state, 'f_arch_1', 3, {
    mimArchimedesTarget: { locIdx: 3, heroUid: merlinBeforeArch.uid },
  });
  assert.equal(state.players[0].locations[3].heroes.some((h) => h.uid === topBeforeArch.uid), true);
  assert.equal(state.players[0].merlinDeck?.some((c) => c.uid === merlinBeforeArch.uid), true);

  // 6c. Germ Merlin: discard a Mim Transformation from Madam Mim's Realm
  state.players[0].locations[1].allies.push({ ...getDef('mim_fox'), uid: 'a_fox_germ', attachedItems: [] });
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_germ',
    targetPlayerIndex: 0,
    revealedCards: [{ ...getFateDef('mim_f_germ_merlin'), uid: 'f_germ_1' }],
  };
  state = resolveFateChoice(state, 'f_germ_1', 1, {
    mimGermTarget: { locIdx: 1, allyUid: 'a_fox_germ' },
  });
  assert.equal(state.players[0].locations[1].allies.some((a) => a.uid === 'a_fox_germ'), false);
  assert.equal(state.players[0].villainDiscard.some((c) => c.uid === 'a_fox_germ'), true);

  // 6d. Bird Arthur: Madam Mim discards entire hand and draws 2
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_ba',
    targetPlayerIndex: 0,
    revealedCards: [{ ...getFateDef('mim_f_bird_arthur'), uid: 'f_ba_1' }],
  };
  state = resolveFateChoice(state, 'f_ba_1', 0);
  assert.equal(state.players[0].hand.length, 2);

  // 6e. Merlin (Return): shuffle a defeated Merlin Transformation from merlinDiscard back into merlinDeck
  assert.ok((state.players[0].merlinDiscard?.length ?? 0) >= 1);
  const defeatedBefore = state.players[0].merlinDiscard!.length;
  const mDeckBeforeReturn = state.players[0].merlinDeck!.length;
  state.pending = {
    type: 'fate_choose',
    slotId: 'f_mr',
    targetPlayerIndex: 0,
    revealedCards: [{ ...getFateDef('mim_f_merlin'), uid: 'f_mr_1' }],
  };
  state = resolveFateChoice(state, 'f_mr_1', 0);
  assert.equal(state.players[0].merlinDiscard!.length, defeatedBefore - 1);
  assert.equal(state.players[0].merlinDeck!.length, mDeckBeforeReturn + 1);

  // 7. Conditions: As Big as a House (+2 Power when opponent gains >= 2 Power) & A Sporting Chance (recover card when opponent Vanquishes)
  state.players[0].hand = [
    { ...getDef('mim_as_big_as_house'), uid: 'cond_big_1' },
    { ...getDef('mim_sporting_chance'), uid: 'cond_sport_1' },
  ];
  state.players[1].currentLocation = 0; // Sherwood Forest has Gain 1 Power (should NOT trigger)
  const pjGain1 = state.players[1].locations[0].actions.find((a) => a.type === 'gain_power')!;
  state = triggerActionSlot(state, pjGain1.id);
  assert.equal(state.pending, null);

  state.players[1].currentLocation = 1; // Friar Tuck's Church has Gain 2 Power (triggers As Big as a House!)
  const mimPowerBefore = state.players[0].power;
  const pjGain2 = state.players[1].locations[1].actions.find((a) => a.type === 'gain_power')!;
  state = triggerActionSlot(state, pjGain2.id);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'mim_as_big_as_house');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.players[0].power, mimPowerBefore + 2);

  // Now PJ performs a Vanquish -> triggers A Sporting Chance for Madam Mim!
  const recoverTarget = state.players[0].villainDiscard[0];
  assert.ok(recoverTarget);
  state.players[1].locations[2].heroes.push({
    uid: 'pj_h_sc',
    defId: 'pj_f_skippy',
    name: 'Skippy',
    type: 'hero',
    strength: 2,
    description: '',
  });
  state.players[1].locations[2].allies.push({
    uid: 'pj_a_sc',
    defId: 'pj_rhino',
    name: 'Guardias Rinoceronte',
    type: 'ally',
    cost: 3,
    strength: 4,
    description: '',
  });
  state.pending = { type: 'vanquish_select', slotId: 'test_pj_vanq_sc', selectedAllyUids: [] };
  state = resolveVanquish(state, 2, 'pj_h_sc', ['pj_a_sc']);
  assert.equal(state.pending?.type, 'condition_prompt');
  if (state.pending?.type === 'condition_prompt') {
    assert.equal(state.pending.conditionKind, 'mim_sporting_chance');
  }
  state = resolveConditionPrompt(state, true);
  assert.equal(state.pending?.type, 'mim_sporting_chance_recover');
  state = resolveMimSportingChance(state, recoverTarget.uid);
  assert.equal(state.players[0].hand.some((c) => c.uid === recoverTarget.uid), true);
});

test('Madam Mim AI (Normal & Cunning) completes 2-player and 4-player matches cleanly with zero softlocks', () => {
  for (const difficulty of ['normal', 'cunning'] as const) {
    let sim = createGame('madam_mim', 'maleficent', 'ai', difficulty, 18011);
    sim.players[0].isAi = true;
    let steps = 0;
    let mimTurns = 0;
    let prev = sim.activePlayerIndex;
    while (sim.status === 'playing' && steps < 220) {
      const next = computeNextAiStep(sim);
      assert.notEqual(
        next,
        sim,
        `Madam Mim (${difficulty}) stalled at step ${steps} pending=${sim.pending?.type}`
      );
      if (prev === 0 && next.activePlayerIndex === 1) mimTurns++;
      prev = next.activePlayerIndex;
      sim = next;
      steps++;
    }
    assert.ok(mimTurns >= 4 || sim.status === 'gameover', `Madam Mim (${difficulty}) completed ${mimTurns} turns`);
  }

  let four = createGame(
    [
      { villainId: 'madam_mim', isAi: true },
      { villainId: 'pete', isAi: true },
      { villainId: 'mother_gothel', isAi: true },
      { villainId: 'prince_john', isAi: true },
    ],
    'ai',
    'cunning',
    18012
  );
  const seen = new Set<number>([four.activePlayerIndex]);
  let steps = 0;
  while (four.status === 'playing' && steps < 240) {
    const next = computeNextAiStep(four);
    assert.notEqual(
      next,
      four,
      `4-player Madam Mim stalled at step ${steps} pending=${four.pending?.type}`
    );
    seen.add(next.activePlayerIndex);
    four = next;
    steps++;
  }
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3]);
});

test('QA regression suite: Pete Play a Game, Yzma Fate Step 1 & Beware the Groove, Pete Mischief, Pete Outlawed, naming & Crónica', () => {
  // 1. Pete — Play a Game reveals top 2 Villain cards, grants sum of costs, and discards them (does NOT touch rival Fate deck)
  {
    let g = createGame('pete', 'prince_john', 'ai', 'normal', 21001);
    g = moveVillain(g, 1);
    const playGameDef = VILLAINS.pete.villainDeck.find((c) => c.effectKey === 'pete_play_a_game')!;
    const cardA = VILLAINS.pete.villainDeck.find((c) => c.cost === 3)!;
    const cardB = VILLAINS.pete.villainDeck.find((c) => c.cost === 2)!;
    g.players[0].power = 2;
    g.players[0].hand = [{ ...playGameDef, uid: 'pg_qa' }];
    g.players[0].villainDeck = [
      { ...cardA, uid: 'v_top_1', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] },
      { ...cardB, uid: 'v_top_2', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] },
      ...g.players[0].villainDeck,
    ];
    const rivalFateBefore = g.players[1].fateDeck.length;
    g.pending = { type: 'play_card_select', slotId: 'pt_f_1' };
    g = selectCardToPlay(g, 'pg_qa');
    // Cost of Play a Game is 2, revealed costs 3 + 2 = 5 => power goes 2 - 2 + 5 = 5
    assert.equal(g.players[0].power, 5);
    assert.equal(g.players[1].fateDeck.length, rivalFateBefore, 'Must NOT touch rival Fate deck');
    assert.equal(g.players[0].villainDiscard.some((c) => c.uid === 'v_top_1'), true);
    assert.equal(g.players[0].villainDiscard.some((c) => c.uid === 'v_top_2'), true);
    assert.ok(g.log[0].message.includes('+5 de Poder'), `Expected rich Crónica log, got: ${g.log[0].message}`);
  }

  // 2. Yzma — Fate Step 1 MUST stop and let player pick 1 card (even if Wrong Lever is revealed), and Beware the Groove uses unified name
  {
    let g = createGame('prince_john', 'yzma', 'ai', 'normal', 21002);
    g = moveVillain(g, 2); // Friar Tuck's Church has a Fate action
    const wrongLever = VILLAINS.yzma.fateDeck.find((c) => c.effectKey === 'yzma_wrong_lever')!;
    const bewareGroove = VILLAINS.yzma.fateDeck.find((c) => c.effectKey === 'yzma_beware_groove')!;
    assert.equal(bewareGroove.name, '¡Cuidado con el Ritmo!');
    g.players[1].hand = [];
    g.players[1].power = 6;
    g.players[1].yzmaFateDecks = [
      [
        { ...wrongLever, uid: 'wl_qa', strengthMod: 0, attachedItems: [], stolenItems: [] },
        { ...bewareGroove, uid: 'bg_qa', strengthMod: 0, attachedItems: [], stolenItems: [] },
      ],
      g.players[1].yzmaFateDecks![1],
      g.players[1].yzmaFateDecks![2],
      g.players[1].yzmaFateDecks![3],
    ];
    const fateSlot = g.players[0].locations[2].actions.find((s) => s.type === 'fate')!;
    g = triggerActionSlot(g, fateSlot.id);
    assert.equal(g.pending?.type, 'yzma_pick_fate_deck');
    g = resolveYzmaPickFateDeck(g, 0);
    assert.equal(g.pending?.type, 'fate_choose', 'Must stop at Fate Step 1 instead of auto-resolving');
    if (g.pending?.type === 'fate_choose') {
      assert.equal(g.pending.revealedCards.length, 2, 'Both Wrong Lever and Beware the Groove must be selectable');
      assert.equal(g.players[1].power, 6, 'Wrong Lever must NOT auto-resolve before player chooses');
    }
    // Choose Beware the Groove with empty fateDiscard -> unified name in log
    g = resolveFateChoice(g, 'bg_qa', 0, {});
    assert.equal(g.pending, null);
    assert.equal(g.players[1].power, 6, 'Discarded Wrong Lever does not deduct power');
    assert.ok(g.log[0].message.includes('¡Cuidado con el Ritmo!'));
    assert.equal(g.log[0].message.includes('Cuidado con la Marcha'), false);
  }

  // 3. Pete — Reactive Condition Mischief triggers ONLY when rival gains >= 3 Power during turn (NOT on having 4+ Power without gaining 3+)
  {
    let g = createGame('pete', 'prince_john', 'ai', 'normal', 21003);
    g.activePlayerIndex = 1;
    g.phase = 'actions';
    g.players[1].currentLocation = 0; // Sherwood Forest (+1 Power)
    g.players[1].power = 10; // High accumulated power, but hasn't gained 3+ this turn!
    const mischiefDef = VILLAINS.pete.villainDeck.find((c) => c.effectKey === 'pete_mischief')!;
    const discardItem = VILLAINS.pete.villainDeck.find((c) => c.type === 'ally')!;
    g.players[0].hand = [{ ...mischiefDef, uid: 'mischief_qa' }];
    g.players[0].villainDiscard = [
      { ...discardItem, uid: 'disc_qa', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] },
    ];
    // Rival gains +1 Power -> should NOT trigger Mischief even though rival has 11 Power
    const gain1 = g.players[1].locations[0].actions.find((s) => s.type === 'gain_power')!;
    g = triggerActionSlot(g, gain1.id);
    assert.equal(g.pending, null, 'Mischief must NOT trigger when rival only gains 1 Power');

    // Now move rival to The Jail (+3 Power) -> gaining 3 Power MUST trigger Mischief popup for human Pete
    g.players[1].currentLocation = 3;
    g.players[1].usedActionSlotIds = [];
    const gain3 = g.players[1].locations[3].actions.find((s) => s.type === 'gain_power' && s.amount === 3)!;
    g = triggerActionSlot(g, gain3.id);
    assert.equal(g.pending?.type, 'condition_prompt');
    if (g.pending?.type === 'condition_prompt') {
      assert.equal(g.pending.conditionKind, 'mischief');
      assert.equal(g.pending.playerIndex, 0);
    }
  }

  // 4. Pete — Fate card Outlawed deducts up to 2 Power AND reveals chosen Goal Token (without discarding Allies/Items)
  {
    let g = createGame('prince_john', 'pete', 'ai', 'normal', 21004);
    g = moveVillain(g, 2);
    g.players[1].power = 5;
    const ally = VILLAINS.pete.villainDeck.find((c) => c.type === 'ally')!;
    g.players[1].locations[2].allies.push({
      ...ally,
      uid: 'pete_safe_ally',
      strengthMod: 0,
      tempStrengthMod: 0,
      attachedItems: [],
    });
    const outlawedDef = VILLAINS.pete.fateDeck.find((c) => c.effectKey === 'pete_outlawed')!;
    g.pending = {
      type: 'fate_choose',
      slotId: 'pj_f_2',
      targetPlayerIndex: 1,
      revealedCards: [{ ...outlawedDef, uid: 'outlaw_qa', strengthMod: 0, attachedItems: [], stolenItems: [] }],
      selectedCardUid: 'outlaw_qa',
    };
    g = resolveFateChoice(g, 'outlaw_qa', 2, {});
    assert.equal(g.players[1].power, 3, 'Outlawed deducts 2 Power from Pete');
    assert.equal(g.players[1].locations[2].peteGoal?.revealed, true, 'Outlawed reveals chosen Goal Token');
    assert.equal(g.players[1].locations[2].allies.some((a) => a.uid === 'pete_safe_ally'), true, 'Outlawed must NOT discard allies');
    assert.ok(g.log[0].message.includes('pierde 2 de Poder'));
  }

  // 5. Copy & progress checks (Queen of Hearts LANZA, Dr. Facilier lobby text, Cruella compact progress, Maleficent Dreamless Sleep, Crónica Ally effect narration)
  {
    const spear = VILLAINS.queen_of_hearts.villainDeck.find((c) => c.defId === 'qh_spear')!;
    assert.equal(spear.name, 'LANZA');
    assert.equal(VILLAINS.dr_facilier.objectiveDetail.includes('de Fuerza 3 o menos'), false);
    const crGame = createGame('cruella', 'prince_john', 'ai', 'normal', 21005);
    assert.equal(getObjectiveProgress(crGame.players[0]).label, '0 / 99 cachorros');

    let malGame = createGame('maleficent', 'prince_john', 'ai', 'normal', 21006);
    malGame = moveVillain(malGame, 1);
    const raven = VILLAINS.maleficent.villainDeck.find((c) => c.type === 'ally')!;
    malGame.players[0].power = 5;
    malGame.players[0].hand = [{ ...raven, uid: 'raven_log_qa', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] }];
    malGame.pending = { type: 'play_card_select', slotId: 'mal_b_2' };
    malGame = resolvePlayCard(malGame, 'raven_log_qa', 1);
    assert.ok(malGame.log[0].message.includes('Fuerza'), `Crónica Ally log should narrate stats/effect: ${malGame.log[0].message}`);
    assert.ok(malGame.log[0].message.includes('—'), `Crónica Ally log should include effect summary: ${malGame.log[0].message}`);
  }
});

test('Gaston (17th villain): decks, 8 Obstacles, Belle block, Allies/Heroes/Effects, instant win, and 2p/4p AI simulation', () => {
  // 1. Roster count & deck sizes
  assert.ok(VILLAIN_LIST.length >= 20);
  assert.equal(VILLAINS.gaston.villainDeck.reduce((s, c) => s + c.copies, 0), 30);
  assert.equal(VILLAINS.gaston.fateDeck.reduce((s, c) => s + c.copies, 0), 15);
  assert.ok(VILLAINS.gaston.portraitUrl.length > 0);

  let g = createGame('gaston', 'prince_john', 'ai', 'normal', 31001);
  assert.equal(getGastonRemainingObstacles(g.players[0]), 8);
  for (const loc of g.players[0].locations) {
    assert.equal(loc.obstacles, 2);
    assert.equal(loc.locked, false);
  }

  // 2. Belle blocks removing Obstacles; Get Out! works once Belle is removed
  const belleDef = VILLAINS.gaston.fateDeck.find((c) => c.effectKey === 'gaston_belle')!;
  const getOutDef = VILLAINS.gaston.villainDeck.find((c) => c.effectKey === 'gaston_get_out')!;
  g = moveVillain(g, 1);
  g.players[0].power = 10;
  g.players[0].locations[1].heroes.push({
    ...belleDef,
    uid: 'g_belle_qa',
    strengthMod: 0,
    attachedItems: [],
    stolenItems: [],
  });
  assert.equal(hasBelleInPlay(g.players[0]), true);
  g.players[0].hand = [
    { ...getOutDef, uid: 'g_get_out_qa', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] },
  ];
  assert.equal(canPlayCard(g.players[0], g.players[0].hand[0]).ok, false);

  // Defeat Belle -> Get Out! removes 1 Obstacle
  g.players[0].locations[1].heroes = [];
  assert.equal(hasBelleInPlay(g.players[0]), false);
  assert.equal(canPlayCard(g.players[0], g.players[0].hand[0]).ok, true);
  g.pending = { type: 'play_card_select', slotId: g.players[0].locations[1].actions[0].id };
  g = resolvePlayCard(g, 'g_get_out_qa', 1);
  assert.equal(g.pending?.type, 'gaston_remove_obstacles');
  g = resolveGastonRemoveObstacle(g, 1);
  assert.equal(getGastonRemainingObstacles(g.players[0]), 7);

  // 3. Maurice's Invention gives -1 Strength to Allies at its location
  const invDef = VILLAINS.gaston.fateDeck.find((c) => c.effectKey === 'gaston_maurices_invention')!;
  const wolvesDef = VILLAINS.gaston.villainDeck.find((c) => c.effectKey === 'gaston_wolves')!;
  g.players[0].locations[2].allies.push({
    ...wolvesDef,
    uid: 'g_wolves_qa',
    strengthMod: 0,
    tempStrengthMod: 0,
    attachedItems: [],
  });
  const baseWolfStr = getAllyEffectiveStrength(g.players[0].locations[2], g.players[0].locations[2].allies[0], g.players[0]);
  g.players[0].locations[2].fateItems = [
    ...(g.players[0].locations[2].fateItems ?? []),
    {
      ...invDef,
      uid: 'g_inv_qa',
      strengthMod: 0,
      attachedItems: [],
      stolenItems: [],
    },
  ];
  assert.equal(
    getAllyEffectiveStrength(g.players[0].locations[2], g.players[0].locations[2].allies[0], g.players[0]),
    Math.max(0, baseWolfStr - 1)
  );

  // 4. Instant win when last Obstacle is removed
  g.players[0].locations.forEach((l, li) => {
    l.obstacles = li === 0 ? 1 : 0;
  });
  g.pending = {
    type: 'gaston_remove_obstacles',
    playerIndex: 0,
    remaining: 1,
    singleLocation: false,
    sourceLabel: 'QA',
  };
  g = resolveGastonRemoveObstacle(g, 0);
  assert.equal(getGastonRemainingObstacles(g.players[0]), 0);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);

  // 5. Gaston AI 2p & 4p simulation (zero softlocks)
  const sim = (pCount: 2 | 4, diff: 'normal' | 'cunning', seed: number) => {
    let s =
      pCount === 2
        ? createGame('gaston', 'maleficent', 'ai', diff, seed)
        : createGame(
            [
              { villainId: 'gaston', isAi: true },
              { villainId: 'prince_john', isAi: true },
              { villainId: 'jafar', isAi: true },
              { villainId: 'dr_facilier', isAi: true },
            ],
            'ai',
            diff,
            seed
          );
    s = { ...s, players: s.players.map((p) => ({ ...p, isAi: true })) };
    for (let step = 0; step < 260 && s.status === 'playing'; step++) {
      const next = computeNextAiStep(s);
      assert.notEqual(next, s, `Gaston AI stalled at step ${step} pending=${JSON.stringify(s.pending)}`);
      s = next;
    }
  };
  sim(2, 'normal', 31101);
  sim(4, 'cunning', 31102);
});

test('Horned King (18th villain): decks, Black Cauldron flow, Hen Wen, Fair Folk, Ancient Soldiers, Cauldron Born, Dyrnwyn, Creeper, Gwythaints, Gurgi, Witches, and 2p/4p AI simulation', () => {
  // 1. Exact official deck counts & 4 unlocked locations
  const hkDef = VILLAINS.horned_king;
  assert.equal(hkDef.villainDeck.reduce((s, c) => s + c.copies, 0), 30);
  assert.equal(hkDef.fateDeck.reduce((s, c) => s + c.copies, 0), 15);
  assert.equal(hkDef.startingPower, 0);
  assert.equal(hkDef.locations.every((l) => !l.initiallyLocked), true);

  let g = createGame('horned_king', 'prince_john', 'ai', 'normal', 41001);
  assert.equal(g.players[0].cauldronState, 'unclaimed');

  // 2. Hen Wen blocks Effects and claims The Black Cauldron on defeat
  const henWenDef = hkDef.fateDeck.find((c) => c.effectKey === 'hk_hen_wen')!;
  const showMeDef = hkDef.villainDeck.find((c) => c.effectKey === 'hk_show_me_cauldron')!;
  const henchDef = hkDef.villainDeck.find((c) => c.defId === 'hk_henchmen')!;
  g = moveVillain(g, 1);
  g.players[0].power = 10;
  g.players[0].locations[1].heroes.push({
    ...henWenDef,
    uid: 'hk_hw_qa',
    strengthMod: 0,
    attachedItems: [],
    stolenItems: [],
  });
  assert.equal(hasHenWenInPlay(g.players[0]), true);
  const showMeCard = { ...showMeDef, uid: 'hk_sm_qa', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] };
  assert.equal(canPlayCard(g.players[0], showMeCard).ok, false);

  g.players[0].locations[1].allies.push({
    ...henchDef,
    uid: 'hk_hench_qa',
    strengthMod: 0,
    tempStrengthMod: 0,
    attachedItems: [],
  });
  g.pending = { type: 'vanquish_select', slotId: 'hk_p_v', selectedAllyUids: [] };
  g = resolveVanquish(g, 1, 'hk_hw_qa', ['hk_hench_qa']);
  assert.equal(hasHenWenInPlay(g.players[0]), false);
  assert.equal(g.players[0].cauldronState, 'cauldron');

  // 3. Fair Folk blocks Ancient Soldiers; Ancient Soldiers adds Activate slot & flips Cauldron -> Power
  const fairFolkDef = hkDef.fateDeck.find((c) => c.effectKey === 'hk_fair_folk')!;
  const soldiersDef = hkDef.villainDeck.find((c) => c.effectKey === 'hk_ancient_soldiers')!;
  const soldiersCard = { ...soldiersDef, uid: 'hk_as_qa', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] };
  g.players[0].locations[2].heroes.push({
    ...fairFolkDef,
    uid: 'hk_ff_qa',
    strengthMod: 0,
    attachedItems: [],
    stolenItems: [],
  });
  assert.equal(canPlayCard(g.players[0], soldiersCard).ok, true);
  g.players[0].hand = [soldiersCard];
  g.pending = { type: 'play_card_select', slotId: 'hk_m_1' };
  const blockedSoldiers = resolvePlayCard(g, 'hk_as_qa', 2);
  assert.equal(blockedSoldiers.players[0].locations[2].items.length, 0);
  g = resolvePlayCard(g, 'hk_as_qa', 0);
  assert.equal(
    g.players[0].locations[0].actions.some((a) => a.type === 'activate' && a.id.startsWith('hk_as_act_')),
    true
  );
  const actList = getActivatableCards(g.players[0]);
  assert.ok(actList.some((a) => a.card.uid === '__hk_black_cauldron_relic__'));
  const actSlot = g.players[0].locations[0].actions.find((a) => a.id.startsWith('hk_as_act_'))!;
  g.pending = { type: 'activate_select', slotId: actSlot.id };
  g = resolveActivateCard(g, 0, '__hk_black_cauldron_relic__');
  assert.equal(g.players[0].cauldronState, 'power');

  // 4. Cauldron Born requires 'power', persists on Vanquish, and wins at start of turn across 4 locations
  const cbDef = hkDef.villainDeck.find((c) => c.effectKey === 'hk_cauldron_born')!;
  const cbCard = { ...cbDef, uid: 'hk_cb_0', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] };
  assert.equal(canPlayCard(g.players[0], cbCard).ok, true);
  g.players[0].cauldronState = 'cauldron';
  assert.equal(canPlayCard(g.players[0], cbCard).ok, false);
  g.players[0].cauldronState = 'power';

  // Dyrnwyn (+2 Strength, requires >= 2 Allies)
  const dyrnDef = hkDef.fateDeck.find((c) => c.effectKey === 'hk_dyrnwyn')!;
  const taranDef = hkDef.fateDeck.find((c) => c.effectKey === 'hk_taran')!;
  const gurgiDef = hkDef.fateDeck.find((c) => c.effectKey === 'hk_gurgi')!;
  const creeperDef = hkDef.villainDeck.find((c) => c.effectKey === 'hk_creeper')!;
  const heroWithDyrn = {
    ...taranDef,
    uid: 'hk_taran_qa',
    strengthMod: 0,
    attachedItems: [{ ...dyrnDef, uid: 'hk_dyrn_qa', strengthMod: 0, attachedItems: [], stolenItems: [] }],
    stolenItems: [],
  };
  g.players[0].locations[3].heroes.push(heroWithDyrn);
  assert.equal(hasDyrnwynInPlay(g.players[0]), true);
  assert.equal(heroHasDyrnwyn(heroWithDyrn), true);
  assert.equal(getHeroEffectiveStrength(g.players[0].locations[3], heroWithDyrn, g.players[0]), (taranDef.strength ?? 0) + 2);
  g.players[0].locations[3].allies.push({ ...cbDef, uid: 'hk_cb_3', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
  // Single Cauldron Born (Str 6) cannot vanquish Dyrnwyn hero alone
  g.pending = { type: 'vanquish_select', slotId: 'hk_t_v', selectedAllyUids: [] };
  const blockedVanq = resolveVanquish(g, 3, 'hk_taran_qa', ['hk_cb_3']);
  assert.equal(blockedVanq.players[0].locations[3].heroes.some((h) => h.uid === 'hk_taran_qa'), true);
  // Add Creeper -> 2 Allies succeed; Cauldron Born persists AND Creeper moves to Horned King's current location!
  g.players[0].currentLocation = 0;
  g.players[0].locations[3].allies.push({ ...creeperDef, uid: 'hk_creeper_qa', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
  g = resolveVanquish(g, 3, 'hk_taran_qa', ['hk_cb_3', 'hk_creeper_qa']);
  assert.equal(g.players[0].locations[3].heroes.some((h) => h.uid === 'hk_taran_qa'), false);
  assert.equal(g.players[0].locations[3].allies.some((a) => a.uid === 'hk_cb_3'), true);
  assert.equal(g.players[0].locations[0].allies.some((a) => a.uid === 'hk_creeper_qa'), true);

  // Gurgi shuffles back into Fate deck on defeat
  g.players[0].locations[0].heroes.push({
    ...gurgiDef,
    uid: 'hk_gurgi_qa',
    strengthMod: 0,
    attachedItems: [],
    stolenItems: [],
  });
  const fateDeckBefore = g.players[0].fateDeck.length;
  g.pending = { type: 'vanquish_select', slotId: 'hk_g_v', selectedAllyUids: [] };
  g = resolveVanquish(g, 0, 'hk_gurgi_qa', ['hk_creeper_qa']);
  assert.equal(g.players[0].fateDeck.length, fateDeckBefore + 1);

  // Start-of-turn win with Cauldron Born in all 4 locations
  for (let li = 0; li < 4; li++) {
    if (!g.players[0].locations[li].allies.some((a) => a.effectKey === 'hk_cauldron_born')) {
      g.players[0].locations[li].allies.push({
        ...cbDef,
        uid: `hk_cb_win_${li}`,
        strengthMod: 0,
        tempStrengthMod: 0,
        attachedItems: [],
      });
    }
  }
  g.activePlayerIndex = 1;
  g.pending = null;
  g = endTurn(g);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);

  // 5. Key Horned King resolvers (Show Me, Bargain, Pig Keeper, Witches, Doli, Reunited, Only Moments Away, Pre-move, Start Discard)
  {
    let r = createGame('horned_king', 'prince_john', 'local', 'normal', 41055);
    r.pending = { type: 'hk_show_me_cauldron_choice', slotId: 's', cardUid: 'c' };
    r = resolveHkShowMeCauldron(r, 'claim');
    assert.equal(r.players[0].cauldronState, 'cauldron');
    r.pending = { type: 'hk_show_me_cauldron_choice', slotId: 's', cardUid: 'c' };
    r = resolveHkShowMeCauldron(r, 'power');
    assert.equal(r.players[0].power, 3);

    // Cauldron face-up start-of-turn discard
    r.players[0].locations[0].allies.push({ ...cbDef, uid: 'cb_sd', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
    r.pending = { type: 'hk_cauldron_start_discard', playerIndex: 0 };
    r = resolveHkCauldronStartDiscard(r, 0, 'cb_sd');
    assert.equal(r.players[0].locations[0].allies.length, 0);

    // Power of the Cauldron pre-move replaces Ancient Soldiers for 2 Power
    r.players[0].cauldronState = 'power';
    r.players[0].power = 4;
    r.players[0].locations[1].items.push({ ...soldiersDef, uid: 'as_pm', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
    r.players[0].hand = [{ ...cbDef, uid: 'cb_pm', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] }];
    r.pending = { type: 'hk_power_of_cauldron_premove' };
    r = resolveHkPowerOfCauldronPremove(r, 1, 'cb_pm');
    assert.equal(r.players[0].power, 2);
    assert.equal(r.players[0].locations[1].allies.some((a) => a.uid === 'cb_pm'), true);

    // Bargain shuffle
    r.players[0].villainDiscard.push({ ...cbDef, uid: 'cb_bg', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] });
    r.pending = { type: 'hk_bargain_choice', slotId: 's', cardUid: 'c' };
    r = resolveHkBargain(r, 'shuffle');
    assert.equal(r.players[0].villainDiscard.length, 0);

    // Pig Keeper helper & defeat
    r.players[0].locations[0].heroes.push({ ...fairFolkDef, uid: 'ff_pk', strengthMod: 0, attachedItems: [], stolenItems: [] });
    assert.equal(getHornedKingStr1Heroes(r.players[0]).length, 1);
    r.pending = { type: 'hk_pig_keeper_choice', slotId: 's', cardUid: 'c' };
    r = resolveHkPigKeeper(r, { mode: 'defeat', locIdx: 0, heroUid: 'ff_pk' });
    assert.equal(r.players[0].locations[0].heroes.length, 0);

    // Witches lose 2 power
    r.players[0].power = 3;
    r.pending = { type: 'hk_witches_choice', playerIndex: 0 };
    r = resolveHkWitchesChoice(r, 'power');
    assert.equal(r.players[0].power, 1);

    // Reunited plays Hero from fateDiscard
    r.pending = { type: 'hk_reunited_pick', actorPlayerIndex: 1, targetPlayerIndex: 0, slotId: 'f' };
    r = resolveHkReunitedPick(r, 'ff_pk', 2);
    assert.equal(r.players[0].locations[2].heroes.some((h) => h.uid === 'ff_pk'), true);

    // Doli moves Hero
    r.pending = { type: 'hk_doli_move_heroes', actorPlayerIndex: 1, targetPlayerIndex: 0, remainingHeroUids: ['ff_pk'] };
    r = resolveHkDoliMoveHero(r, 'ff_pk', 3);
    assert.equal(r.players[0].locations[3].heroes.some((h) => h.uid === 'ff_pk'), true);

    // Only Moments Away plays Item for 0 cost
    const omaDef = hkDef.villainDeck.find((c) => c.effectKey === 'hk_only_moments')!;
    r.players[0].power = 0;
    r.players[0].hand = [
      { ...omaDef, uid: 'oma_qa', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] },
      { ...soldiersDef, uid: 'as_oma', strengthMod: 0, tempStrengthMod: 0, attachedItems: [] },
    ];
    r.pending = { type: 'hk_only_moments_away_item', playerIndex: 0, conditionCardUid: 'oma_qa' };
    r = resolveHkOnlyMomentsItem(r, 'as_oma', 0);
    assert.equal(r.players[0].locations[0].items.some((it) => it.uid === 'as_oma'), true);

    // Gurgi's Happy Day queues 2 Fate cards cleanly
    const ghdDef = hkDef.fateDeck.find((c) => c.effectKey === 'hk_gurgis_happy_day')!;
    r.activePlayerIndex = 1;
    r.pending = {
      type: 'fate_choose',
      slotId: 'pj_f_1',
      targetPlayerIndex: 0,
      revealedCards: [{ ...ghdDef, uid: 'ghd_qa', strengthMod: 0, attachedItems: [], stolenItems: [] }],
      selectedCardUid: 'ghd_qa',
    };
    r = resolveFateChoice(r, 'ghd_qa', 0, {});
    assert.equal(r.pending?.type, 'fate_choose');
    if (r.pending?.type === 'fate_choose') {
      assert.equal(r.pending.hkGurgisSecondPending, true);
    }
  }

  // 6. Horned King AI 2p & 4p simulation (zero softlocks)
  const sim = (pCount: 2 | 4, diff: 'normal' | 'cunning', seed: number) => {
    let s =
      pCount === 2
        ? createGame('horned_king', 'gaston', 'ai', diff, seed)
        : createGame(
            [
              { villainId: 'horned_king', isAi: true },
              { villainId: 'gaston', isAi: true },
              { villainId: 'madam_mim', isAi: true },
              { villainId: 'prince_john', isAi: true },
            ],
            'ai',
            diff,
            seed
          );
    s = { ...s, players: s.players.map((p) => ({ ...p, isAi: true })) };
    for (let step = 0; step < 280 && s.status === 'playing'; step++) {
      const next = computeNextAiStep(s);
      assert.notEqual(next, s, `Horned King AI stalled at step ${step} pending=${JSON.stringify(s.pending)}`);
      s = next;
    }
  };
  sim(2, 'normal', 41101);
  sim(4, 'cunning', 41102);
});

test('Lady Tremaine (19th villain): decks, Ballroom lock, The Prince, Trapped Tokens, Ball Gown upgrades, Glass Slippers, Cane, Conditions, Wedding Bells win, and 2p/4p AI simulation', () => {
  const ltDef = VILLAINS.lady_tremaine;
  assert.ok(ltDef);
  assert.ok(VILLAIN_LIST.length >= 20);
  assert.equal(ltDef.villainDeck.reduce((s, c) => s + c.copies, 0), 30);
  assert.equal(ltDef.fateDeck.reduce((s, c) => s + c.copies, 0), 15);
  assert.equal(ltDef.startingPower, 0);
  assert.equal(ltDef.locations[3].initiallyLocked, true);
  assert.equal(ltDef.locations[3].actions.filter((a) => a.position === 'bottom').length, 3);

  const mkV = (effectKey: string, uid: string) => {
    const def = ltDef.villainDeck.find((c) => c.effectKey === effectKey)!;
    assert.ok(def, `Missing LT villain card ${effectKey}`);
    return { ...def, uid, strengthMod: 0, attachedItems: [] };
  };
  const mkF = (effectKey: string, uid: string) => {
    const def = ltDef.fateDeck.find((c) => c.effectKey === effectKey)!;
    assert.ok(def, `Missing LT fate card ${effectKey}`);
    return { ...def, uid, strengthMod: 0, attachedItems: [], stolenItems: [] };
  };

  let g = createGame('lady_tremaine', 'prince_john', 'local', 'normal', 51001);
  assert.equal(g.players[0].locations[3].locked, true);
  assert.equal(isLtPrinceInBallroom(g.players[0]), false);
  assert.equal(isLtWeddingBellsReady(g.players[0]), false);

  // 1. Trapped Token disables Cinderella / Gus / Fairy Godmother abilities
  const cinderella = mkF('lt_cinderella', 'lt_cin_1');
  const gus = mkF('lt_gus', 'lt_gus_1');
  const fairy = mkF('lt_fairy_godmother', 'lt_fg_1');
  g = {
    ...g,
    players: g.players.map((p, idx) =>
      idx === 0
        ? {
            ...p,
            power: 10,
            locations: p.locations.map((l, li) =>
              li === 0
                ? { ...l, heroes: [cinderella, gus, fairy] }
                : li === 1
                  ? { ...l, allies: [mkV('lt_anastasia', 'lt_ana_1')] }
                  : l
            ),
          }
        : p
    ),
  };
  assert.equal(hasLtCinderellaActive(g.players[0]), true);
  assert.equal(hasLtGusActive(g.players[0]), true);
  assert.equal(hasLtFairyGodmotherActive(g.players[0]), true);
  assert.equal(canMoveAllyCard(g.players[0].locations[1], g.players[0].locations[1].allies[0], g.players[0]), false);

  // Trap Fairy Godmother & Cinderella via Trapped / Key
  const trappedCard = mkV('lt_trapped', 'lt_trp_1');
  g = {
    ...g,
    players: g.players.map((p, i) => (i === 0 ? { ...p, hand: [...p.hand, trappedCard] } : p)),
    pending: { type: 'play_card_select', slotId: 'lt_b_1' },
  };
  g = resolvePlayCard(g, 'lt_trp_1', 0);
  assert.equal(g.pending?.type, 'lt_trap_hero_select');
  g = resolveLtTrapHeroSelect(g, 0, 'lt_fg_1');
  assert.equal(hasLtFairyGodmotherActive(g.players[0]), false);
  assert.equal(canMoveAllyCard(g.players[0].locations[1], g.players[0].locations[1].allies[0], g.players[0]), true);

  // Check Cinderella +2 cost on Effect disappears when trapped
  const midnight = mkV('lt_midnight', 'lt_mid_1');
  assert.equal(getEffectiveCardCostAtLocation(g.players[0], midnight, 0), midnight.cost + 2);
  g.pending = {
    type: 'lt_trap_hero_select',
    playerIndex: 0,
    sourceLabel: 'Lucifer',
  };
  g = resolveLtTrapHeroSelect(g, 0, 'lt_cin_1');
  assert.equal(hasLtCinderellaActive(g.players[0]), false);
  assert.equal(getEffectiveCardCostAtLocation(g.players[0], midnight, 0), midnight.cost);

  // Gus +2 cost on Item disappears when trapped
  const bells = mkV('lt_wedding_bells', 'lt_bells_1');
  assert.equal(getEffectiveCardCostAtLocation(g.players[0], bells, 0), bells.cost + 2);
  g.pending = {
    type: 'lt_trap_hero_select',
    playerIndex: 0,
    sourceLabel: 'Atrapado',
  };
  g = resolveLtTrapHeroSelect(g, 0, 'lt_gus_1');
  assert.equal(hasLtGusActive(g.players[0]), false);
  assert.equal(getEffectiveCardCostAtLocation(g.players[0], bells, 0), bells.cost);

  // 2. Invitation unlocks Ballroom & places The Prince there
  const invitation = mkV('lt_invitation', 'lt_inv_1');
  g = {
    ...g,
    players: g.players.map((p, i) => (i === 0 ? { ...p, hand: [invitation], power: 10 } : p)),
    pending: { type: 'play_card_select', slotId: 'lt_room_play' },
  };
  g = resolvePlayCard(g, 'lt_inv_1', 1);
  assert.equal(g.players[0].locations[3].locked, false);
  assert.equal(isLtPrinceInBallroom(g.players[0]), true);

  // Invitation activate peeks top 2 Fate cards
  const invTopTwo = [mkF('lt_jaq', 'lt_inv_peek_1'), mkF('lt_bruno', 'lt_inv_peek_2')];
  g = {
    ...g,
    players: g.players.map((p, i) => (i === 0 ? { ...p, fateDeck: invTopTwo } : p)),
    pending: { type: 'lt_invitation_peek', slotId: 'lt_ball_act', topTwo: invTopTwo },
  };
  g = resolveLtInvitationPeek(g, 'lt_inv_peek_1');
  assert.equal(g.players[0].fateDiscard.some((c) => c.uid === 'lt_inv_peek_1'), true);
  assert.equal(g.players[0].fateDeck[0].uid, 'lt_inv_peek_2');

  // 3. Ball Gown Cinderella blocks Allies entering Ballroom & spawns Slippers when defeated
  const bgCin = mkF('lt_ball_gown_cinderella', 'lt_bgc_1');
  const slipCastle = mkF('lt_slipper_castle', 'lt_sc_1');
  const slipRoom = mkF('lt_slipper_room', 'lt_sr_1');
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            fateDeck: [slipCastle, slipRoom],
            locations: p.locations.map((l, li) =>
              li === 2 ? { ...l, heroes: [bgCin] } : l
            ),
          }
        : p
    ),
  };
  assert.equal(isLtBallroomBlockedForAllies(g.players[0]), true);
  assert.equal(canEnterLtLocation(g.players[0], 3, 'ally'), false);

  // Little Thief defeats Ball Gown Cinderella -> summons both Glass Slippers
  const thief = mkV('lt_thief', 'lt_th_1');
  g = {
    ...g,
    players: g.players.map((p, i) => (i === 0 ? { ...p, hand: [thief] } : p)),
    pending: { type: 'play_card_select', slotId: 'lt_room_play' },
  };
  g = resolvePlayCard(g, 'lt_th_1', 0);
  assert.equal(g.pending?.type, 'lt_thief_pick');
  g = resolveLtThiefPick(g, 2, 'lt_bgc_1');
  assert.equal(countLtGlassSlippersInPlay(g.players[0]), 2);
  assert.equal(isLtBallroomBlockedForAllies(g.players[0]), false);

  // Check Thief pick pending path when both Cinderellas exist
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 0
                ? { ...l, heroes: [mkF('lt_cinderella', 'lt_tp_1'), mkF('lt_ball_gown_cinderella', 'lt_tp_2')] }
                : l
            ),
          }
        : p
    ),
    pending: { type: 'lt_thief_pick', slotId: 'lt_b_1', cardUid: 'lt_th_2' },
  };
  g = resolveLtThiefPick(g, 0, 'lt_tp_1');
  assert.equal(g.players[0].locations[0].heroes.some((h) => h.uid === 'lt_tp_1'), false);

  // 4. Ball Gown Anastasia enters Ballroom, Cane removes both Slippers, Wedding Bells wins!
  const bgAna = mkV('lt_ball_gown_anastasia', 'lt_bga_1');
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            hand: [bgAna],
            power: 10,
            usedSlotsThisTurn: [],
            locations: p.locations.map((l, li) =>
              li === 0
                ? { ...l, heroes: [] }
                : li === 1
                  ? { ...l, allies: [mkV('lt_anastasia', 'lt_base_ana')] }
                  : li === 2
                    ? { ...l, items: [mkV('lt_wedding_bells', 'lt_wb_1'), mkV('lt_cane', 'lt_cn_1')] }
                    : l
            ),
          }
        : p
    ),
    pending: { type: 'play_card_select', slotId: 'lt_room_play' },
  };
  g = resolvePlayCard(g, 'lt_bga_1', 3);
  assert.equal(isLtBallGownSisterInBallroom(g.players[0]), true);
  assert.equal(isLtWeddingBellsReady(g.players[0]), false, 'Slippers must block Wedding Bells');

  g.pending = { type: 'lt_cane_remove_slipper', slotId: 'lt_ball_act' };
  g = resolveLtCaneRemoveSlipper(g, 2);
  g.pending = { type: 'lt_cane_remove_slipper', slotId: 'lt_ball_act' };
  g = resolveLtCaneRemoveSlipper(g, 0);
  assert.equal(countLtGlassSlippersInPlay(g.players[0]), 0);
  assert.equal(isLtWeddingBellsReady(g.players[0]), true);

  // Activating Wedding Bells wins the game!
  g = {
    ...g,
    activePlayerIndex: 0,
    players: g.players.map((p, i) => (i === 0 ? { ...p, usedSlotsThisTurn: [] } : p)),
    pending: { type: 'activate_select', slotId: 'lt_ball_act' },
  };
  const winState = resolveActivateCard(g, 2, 'lt_wb_1');
  assert.equal(winState.status, 'gameover');
  assert.equal(winState.winnerIndex, 0);

  // 5. Key activate, Never Go Back order, Still a Chance, And One More Thing, Jaq discard, Vicious Practical Jokes
  const keyHero = mkF('lt_jaq', 'lt_key_h');
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? { ...p, locations: p.locations.map((l, li) => (li === 2 ? { ...l, heroes: [keyHero] } : l)) }
        : p
    ),
    pending: { type: 'lt_key_activate_select', slotId: 'lt_b_1', keyUid: 'k1' },
  };
  g = resolveLtKeyActivate(g, 2, 'lt_key_h');
  assert.equal(g.players[0].locations[0].heroes.some((h) => h.uid === 'lt_key_h' && h.trapped), true);

  const ngbCards = [mkF('lt_jaq', 'ngb1'), mkF('lt_gus', 'ngb2')];
  g = {
    ...g,
    players: g.players.map((p, i) => (i === 0 ? { ...p, fateDeck: [...ngbCards] } : p)),
    pending: { type: 'lt_never_go_back_order', slotId: 'lt_b_1', cardUid: 'ngb', topCards: ngbCards },
  };
  g = resolveLtNeverGoBackOrder(g, ['ngb2', 'ngb1']);
  assert.equal(g.players[0].fateDeck[0].uid, 'ngb2');

  g.pending = { type: 'lt_still_a_chance', slotId: 'lt_b_1', cardUid: 'sac' };
  g = resolveLtStillAChanceChoice(g, 'move');
  assert.equal(g.pending?.type, 'move_ally_item');

  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0 ? { ...p, hand: [mkV('lt_lucifer', 'aom1'), mkV('lt_trapped', 'aom2')] } : p
    ),
    pending: { type: 'lt_and_one_more_discard', playerIndex: 0, conditionCardUid: 'c1', selectedCardUids: [] },
  };
  g = resolveLtAndOneMoreDiscard(g, ['aom1']);
  assert.equal(g.players[0].hand.length, 4);

  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? { ...p, locations: p.locations.map((l, li) => (li === 1 ? { ...l, items: [mkV('lt_the_key', 'jq_it')] } : l)) }
        : p
    ),
    pending: { type: 'lt_jaq_discard_item', actorPlayerIndex: 1, ltPlayerIndex: 0, locationIndex: 1 },
  };
  g = resolveLtJaqDiscardItem(g, 'jq_it');
  assert.equal(g.players[0].locations[1].items.some((it) => it.uid === 'jq_it'), false);

  const vjCards = [mkF('lt_gus', 'vj1'), mkF('lt_jaq', 'vj2')];
  g.pending = {
    type: 'lt_vicious_jokes_pick',
    actorPlayerIndex: 1,
    ltPlayerIndex: 0,
    slotId: 'pj_f_1',
    revealedCards: vjCards,
  };
  g = resolveLtViciousJokesPick(g, 'vj1', 1);
  assert.equal(g.players[0].locations[1].heroes.some((h) => h.uid === 'vj1'), true);

  // 6. Lady Tremaine AI 2p & 4p simulation (zero softlocks)
  const sim = (pCount: 2 | 4, diff: 'normal' | 'cunning', seed: number) => {
    let s =
      pCount === 2
        ? createGame('lady_tremaine', 'prince_john', 'ai', diff, seed)
        : createGame(
            [
              { villainId: 'lady_tremaine', isAi: true },
              { villainId: 'horned_king', isAi: true },
              { villainId: 'gaston', isAi: true },
              { villainId: 'maleficent', isAi: true },
            ],
            'ai',
            diff,
            seed
          );
    s = { ...s, players: s.players.map((p) => ({ ...p, isAi: true })) };
    for (let step = 0; step < 280 && s.status === 'playing'; step++) {
      const next = computeNextAiStep(s);
      assert.notEqual(next, s, `Lady Tremaine AI stalled at step ${step} pending=${JSON.stringify(s.pending)}`);
      s = next;
    }
  };
  sim(2, 'normal', 51101);
  sim(4, 'cunning', 51102);
});

test('Lotso (20th villain): decks, Buzz Guardian/Demo Mode, Rex, Hamm, Chunk/Sparks/Twitch, Bookworm, Woody Hat, Fate cards, Conditions, instant win, and 2p/4p AI simulation', () => {
  const lotsoDef = VILLAINS.lotso;
  assert.ok(lotsoDef);
  assert.ok(VILLAIN_LIST.length >= 20);
  assert.equal(lotsoDef.villainDeck.reduce((s, c) => s + c.copies, 0), 30);
  assert.equal(lotsoDef.fateDeck.reduce((s, c) => s + c.copies, 0), 15);
  assert.equal(lotsoDef.locations.length, 4);
  assert.equal(lotsoDef.locations[0].actions.filter((a) => a.position === 'top').length, 0);
  assert.equal(lotsoDef.locations[0].actions.filter((a) => a.position === 'bottom').length, 3);

  const mkV = (effectKey: string, uid: string) => {
    const def = lotsoDef.villainDeck.find((c) => c.effectKey === effectKey)!;
    assert.ok(def, `Missing Lotso villain card ${effectKey}`);
    return { ...def, uid, strengthMod: 0, attachedItems: [] };
  };
  const mkF = (effectKey: string, uid: string) => {
    const def = lotsoDef.fateDeck.find((c) => c.effectKey === effectKey)!;
    assert.ok(def, `Missing Lotso fate card ${effectKey}`);
    return { ...def, uid, strengthMod: 0, attachedItems: [], stolenItems: [] };
  };

  let g = createGame('lotso', 'prince_john', 'local', 'normal', 61001);
  assert.equal(g.players[0].buzzMode, 'guardian');
  assert.equal(getLotsoBuzzLocationIndex(g.players[0]), 0);
  assert.equal(hasLotsoBuzzGuardianAtLocation(g.players[0], 0), true);
  assert.equal(isLotsoBuzzInCaterpillarRoom(g.players[0]), true);
  assert.equal(isLotsoVictoryReady(g.players[0]), false);

  // 1. Buzz Guardian blocks Vanquish at his location
  const hamm = mkF('lotso_hamm', 'ls_hamm');
  const rex = mkF('lotso_rex', 'ls_rex');
  const jessie = mkF('lotso_jessie', 'ls_jessie');
  const woody = mkF('lotso_woody', 'ls_woody');
  const chunk = mkV('lotso_chunk', 'ls_chunk');
  const sparks = mkV('lotso_sparks', 'ls_sparks');
  const twitch = mkV('lotso_twitch', 'ls_twitch');
  const hat = mkV('lotso_woodys_hat', 'ls_hat');
  const bookworm = mkV('lotso_the_bookworm', 'ls_bw');
  const factory = mkV('lotso_original_factory', 'ls_fac');

  g = {
    ...g,
    players: g.players.map((p, idx) =>
      idx === 0
        ? {
            ...p,
            power: 10,
            buzzMode: 'guardian',
            buzzLocationIndex: 1,
            hand: [factory, bookworm],
            locations: p.locations.map((l, li) =>
              li === 0
                ? { ...l, heroes: [rex, jessie], items: [hat] }
                : li === 1
                  ? { ...l, heroes: [hamm], allies: [chunk, sparks, twitch] }
                  : l
            ),
          }
        : p
    ),
  };

  // Chunk/Sparks/Twitch triangle bonuses (+1 each)
  assert.equal(getAllyEffectiveStrength(g.players[0].locations[1], chunk, g.players[0]), chunk.strength! + 1);
  assert.equal(getAllyEffectiveStrength(g.players[0].locations[1], sparks, g.players[0]), sparks.strength! + 1);
  assert.equal(getAllyEffectiveStrength(g.players[0].locations[1], twitch, g.players[0]), twitch.strength! + 1);

  // Woody's Hat aura gives -1 Strength to all Heroes except Woody
  assert.equal(getHeroEffectiveStrength(g.players[0].locations[0], jessie, g.players[0]), jessie.strength! - 1);

  // Rex protection while sharing location with another Hero
  assert.equal(isLotsoRexProtected(g.players[0].locations[0], rex), true);
  assert.equal(getLotsoReducibleHeroes(g.players[0]).some((x) => x.hero.uid === 'ls_rex'), false);

  // Buzz Guardian blocks targeting Hamm at loc 1
  assert.equal(hasLotsoBuzzGuardianAtLocation(g.players[0], 1), true);
  assert.equal(canTargetHeroForVanquish(g.players[0], hamm), false);

  // 2. Original Factory Settings flips Buzz to Demo Mode & gives -1 token to all Heroes (except protected Rex)
  const playSlotLoc2 = lotsoDef.locations[2].actions.find((a) => a.type === 'play_card')!.id;
  const playSlotLoc3 = lotsoDef.locations[3].actions.find((a) => a.type === 'play_card')!.id;
  const vanqSlotLoc3 = lotsoDef.locations[3].actions.find((a) => a.type === 'vanquish')!.id;
  const actSlotLoc1 = lotsoDef.locations[1].actions.find((a) => a.type === 'activate')!.id;

  g = { ...g, pending: { type: 'play_card_select', slotId: playSlotLoc2 } };
  g = resolvePlayCard(g, 'ls_fac', 0);
  assert.equal(g.pending?.type, 'lotso_original_factory_dest');
  g = resolveLotsoOriginalFactoryDest(g, 1);
  assert.equal(g.players[0].buzzMode, 'demo');
  assert.equal(getLotsoBuzzLocationIndex(g.players[0]), 1);
  assert.equal(g.players[0].locations[1].allies.some((a) => a.effectKey === 'lotso_demo_buzz'), true);
  const hammAfterFac = g.players[0].locations[1].heroes.find((h) => h.uid === 'ls_hamm')!;
  const rexAfterFac = g.players[0].locations[0].heroes.find((h) => h.uid === 'ls_rex')!;
  assert.equal(hammAfterFac.lotsoStrengthTokens ?? 0, 1);
  assert.equal(rexAfterFac.lotsoStrengthTokens ?? 0, 0, 'Protected Rex cannot receive reduction tokens');

  // 3. Demo Mode Buzz cannot vanquish alone; Hamm requires >= 2 Allies; defeated Hero moves to Caterpillar Room
  const demoBuzz = g.players[0].locations[1].allies.find((a) => a.effectKey === 'lotso_demo_buzz')!;
  const lonelyHero = { ...mkF('lotso_jessie', 'ls_lonely'), lotsoStrengthTokens: 2 };
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 2 ? { ...l, heroes: [lonelyHero], allies: [demoBuzz] } : l
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: vanqSlotLoc3, selectedAllyUids: [] },
  };
  // Demo Buzz alone must NOT defeat lonelyHero
  const aloneAttempt = resolveVanquish(g, 2, 'ls_lonely', [demoBuzz.uid]);
  assert.equal(aloneAttempt.players[0].locations[2].heroes.some((h) => h.uid === 'ls_lonely'), true);

  // Restore Demo Buzz at loc 1 for Hamm test: only 1 Ally must fail, 2 Allies (incl. Demo Buzz) succeeds and preserves Demo Buzz!
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            usedSlotsThisTurn: [],
            locations: p.locations.map((l, li) =>
              li === 1
                ? {
                    ...l,
                    heroes: [{ ...hamm, lotsoStrengthTokens: 1 }],
                    allies: [demoBuzz, chunk],
                  }
                : li === 2
                  ? { ...l, heroes: [], allies: [] }
                  : l
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: vanqSlotLoc3, selectedAllyUids: [] },
  };
  const oneAllyHamm = resolveVanquish(g, 1, 'ls_hamm', [chunk.uid]);
  assert.equal(oneAllyHamm.players[0].locations[1].heroes.some((h) => h.uid === 'ls_hamm'), true);

  const vanqHamm = resolveVanquish(g, 1, 'ls_hamm', [demoBuzz.uid, chunk.uid]);
  assert.equal(vanqHamm.players[0].locations[1].heroes.some((h) => h.uid === 'ls_hamm'), false);
  assert.equal(vanqHamm.players[0].locations[0].heroes.some((h) => h.uid === 'ls_hamm'), true, 'Defeated Hero via Demo Buzz moves to Caterpillar Room');
  assert.equal(vanqHamm.players[0].locations[1].allies.some((a) => a.effectKey === 'lotso_demo_buzz'), true, 'Demo Buzz stays in play');

  // 4. Bookworm variable X Power & Patrolling & Not Age Appropriate & Big Baby & Stretch
  g = {
    ...vanqHamm,
    players: vanqHamm.players.map((p, i) =>
      i === 0 ? { ...p, power: 5, hand: [bookworm], usedSlotsThisTurn: [] } : p
    ),
    pending: { type: 'play_card_select', slotId: playSlotLoc2 },
  };
  g = resolvePlayCard(g, 'ls_bw', 0);
  assert.equal(g.pending?.type, 'lotso_bookworm_play');
  g = resolveLotsoBookworm(g, 3, 0, 'ls_jessie');
  assert.equal(g.players[0].power, 2);
  assert.equal(g.players[0].locations[0].heroes.find((h) => h.uid === 'ls_jessie')?.lotsoStrengthTokens, 4);

  const outsideTarget = mkF('lotso_jessie', 'ls_pat_h');
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? { ...p, locations: p.locations.map((l, li) => (li === 2 ? { ...l, heroes: [outsideTarget] } : l)) }
        : p
    ),
  };
  assert.equal(getLotsoReducibleOutsideCaterpillar(g.players[0]).some((x) => x.hero.uid === 'ls_pat_h'), true);
  g.pending = { type: 'lotso_patrolling_pick', slotId: playSlotLoc2, cardUid: 'p1' };
  g = resolveLotsoPatrollingPick(g, 2, 'ls_pat_h');
  assert.equal(g.players[0].locations[2].heroes.find((h) => h.uid === 'ls_pat_h')?.lotsoStrengthTokens, 1);

  g.pending = { type: 'lotso_not_age_appropriate_pick', slotId: playSlotLoc2, cardUid: 'naa1' };
  g = resolveLotsoNotAgeAppropriate(g, 'buzz');
  assert.equal(getLotsoBuzzLocationIndex(g.players[0]), 0);

  const bbHero = mkF('lotso_jessie', 'ls_bb_h');
  g.pending = { type: 'lotso_big_baby_place', slotId: actSlotLoc1, hero: bbHero, discardedFates: [] };
  g = resolveLotsoBigBabyPlace(g, 3);
  assert.equal(g.players[0].locations[3].heroes.some((h) => h.uid === 'ls_bb_h'), true);

  g = {
    ...g,
    players: g.players.map((p, i) => (i === 0 ? { ...p, usedSlotsThisTurn: [] } : p)),
    pending: { type: 'lotso_stretch_move', slotId: actSlotLoc1, sourceLocationIndex: 3 },
  };
  g = resolveLotsoStretchMove(g, 'hero', 'ls_bb_h', 1);
  assert.equal(g.players[0].locations[1].heroes.some((h) => h.uid === 'ls_bb_h'), true);

  // 5. Fate cards: Bonnie's Toys, Andy's Looking For Us, The Claw, Spanish Mode, Daisy's Locket, Woody
  const bbAlly = mkV('lotso_big_baby', 'ls_bb_ally');
  g = {
    ...g,
    activePlayerIndex: 1,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 0
                ? {
                    ...l,
                    items: [hat],
                    heroes: [
                      { ...jessie, lotsoStrengthTokens: 4 }, // eff 0 (with hat +1 vs 3? jessie=3+1-4=0)
                    ],
                  }
                : li === 1
                  ? { ...l, allies: [bbAlly, demoBuzz], heroes: [{ ...hamm, lotsoStrengthTokens: 0 }] }
                  : l
            ),
            fateDiscard: [mkF('lotso_jessie', 'ls_fd_1')],
          }
        : p
    ),
  };

  // Andy's Looking For Us gives +2 only to Heroes with >= 1 Strength (not 0-Strength Jessie)
  const andyCard = mkF('lotso_andys_looking', 'ls_andy');
  g.pending = { type: 'fate_choose', targetPlayerIndex: 0, slotId: 'pj_f_1', revealedCards: [andyCard, mkF('lotso_rex', 'ls_dummy')] };
  g = resolveFateChoice(g, 'ls_andy', 0);
  assert.equal(g.players[0].locations[0].heroes.find((h) => h.uid === 'ls_jessie')?.strengthMod ?? 0, 0);
  assert.equal(g.players[0].locations[1].heroes.find((h) => h.uid === 'ls_hamm')?.strengthMod ?? 0, 2);

  // Bonnie's Toys removes reduction tokens from a Hero (does not change strengthMod)
  const bonnieCard = mkF('lotso_bonnies_toys', 'ls_bonnie');
  g.pending = { type: 'fate_choose', targetPlayerIndex: 0, slotId: 'pj_f_1', revealedCards: [bonnieCard, mkF('lotso_rex', 'ls_dummy')] };
  g = resolveFateChoice(g, 'ls_bonnie', 0, { lotsoBonniesToys: { locIdx: 0, heroUid: 'ls_jessie' } });
  assert.equal(g.players[0].locations[0].heroes.find((h) => h.uid === 'ls_jessie')?.lotsoStrengthTokens ?? 0, 0);

  // Woody discards Woody's Hat
  g.pending = { type: 'fate_choose', targetPlayerIndex: 0, slotId: 'pj_f_1', revealedCards: [woody, mkF('lotso_rex', 'ls_dummy')] };
  g = resolveFateChoice(g, 'ls_woody', 2);
  assert.equal(g.players[0].locations.some((l) => l.items.some((it) => it.effectKey === 'lotso_woodys_hat')), false);

  // Spanish Mode Playground flips Buzz back to Guardian at loc 2 and gives Jessie +1
  const spanPlay = mkF('lotso_spanish_playground', 'ls_sp_pg');
  g.pending = { type: 'fate_choose', targetPlayerIndex: 0, slotId: 'pj_f_1', revealedCards: [spanPlay, mkF('lotso_rex', 'ls_dummy')] };
  g = resolveFateChoice(g, 'ls_sp_pg', 0);
  assert.equal(g.players[0].buzzMode, 'guardian');
  assert.equal(getLotsoBuzzLocationIndex(g.players[0]), 2);

  // Daisy's Locket discards Big Baby & reshuffles Fate discard
  const daisy = mkF('lotso_daisys_locket', 'ls_daisy');
  g.pending = { type: 'fate_choose', targetPlayerIndex: 0, slotId: 'pj_f_1', revealedCards: [daisy, mkF('lotso_rex', 'ls_dummy')] };
  g = resolveFateChoice(g, 'ls_daisy', 0);
  assert.equal(g.players[0].locations.some((l) => l.allies.some((a) => a.effectKey === 'lotso_big_baby')), false);

  // The Claw discards a 0-Strength Hero
  const zeroHero = { ...mkF('lotso_hamm', 'ls_zero_claw'), lotsoStrengthTokens: 10 };
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0 ? { ...p, locations: p.locations.map((l, li) => (li === 3 ? { ...l, heroes: [zeroHero] } : l)) } : p
    ),
  };
  const claw = mkF('lotso_the_claw', 'ls_claw');
  g.pending = { type: 'fate_choose', targetPlayerIndex: 0, slotId: 'pj_f_1', revealedCards: [claw, mkF('lotso_rex', 'ls_dummy')] };
  g = resolveFateChoice(g, 'ls_claw', 0, { lotsoTheClaw: { locIdx: 3, heroUid: 'ls_zero_claw' } });
  assert.equal(g.players[0].locations[3].heroes.some((h) => h.uid === 'ls_zero_claw'), false);

  // 6. Condition: Where's Your Kid Now? reduces a Hero at Lotso's location to 0 Strength
  const wykHero = mkF('lotso_jessie', 'ls_wyk_h');
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 1,
            locations: p.locations.map((l, li) => (li === 1 ? { ...l, heroes: [wykHero] } : l)),
          }
        : p
    ),
  };
  assert.equal(getLotsoWheresYourKidTargets(g.players[0]).length, 1);
  g.pending = { type: 'lotso_wheres_your_kid_pick', playerIndex: 0, conditionCardUid: 'c_wyk' };
  g = resolveLotsoWheresYourKidPick(g, 1, 'ls_wyk_h');
  assert.equal(
    getHeroEffectiveStrength(
      g.players[0].locations[1],
      g.players[0].locations[1].heroes.find((h) => h.uid === 'ls_wyk_h')!,
      g.players[0]
    ),
    0
  );

  // 7. Instant win: 4 zero-Strength Heroes + Buzz in Caterpillar Room
  const fourZero = [
    { ...mkF('lotso_hamm', 'z1'), lotsoStrengthTokens: 10 },
    { ...mkF('lotso_jessie', 'z2'), lotsoStrengthTokens: 10 },
    { ...mkF('lotso_woody', 'z3'), lotsoStrengthTokens: 10 },
    { ...mkF('lotso_hamm', 'z4'), lotsoStrengthTokens: 10 },
  ];
  let winTest = createGame('lotso', 'prince_john', 'local', 'normal', 61099);
  winTest = {
    ...winTest,
    activePlayerIndex: 0,
    players: winTest.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            buzzMode: 'guardian',
            buzzLocationIndex: 1,
            locations: p.locations.map((l, li) =>
              li === 0 ? { ...l, heroes: fourZero } : l
            ),
          }
        : p
    ),
    pending: { type: 'lotso_not_age_appropriate_pick', slotId: playSlotLoc3, cardUid: 'naa_win' },
  };
  assert.equal(getLotsoZeroStrengthHeroesInCaterpillar(winTest.players[0]).length, 4);
  assert.equal(isLotsoVictoryReady(winTest.players[0]), false, 'Buzz must also be in Caterpillar Room');
  winTest = resolveLotsoNotAgeAppropriate(winTest, 'buzz');
  assert.equal(winTest.status, 'gameover');
  assert.equal(winTest.winnerIndex, 0);

  // 8. Lotso AI 2p & 4p simulation (zero softlocks)
  const sim = (pCount: 2 | 4, diff: 'normal' | 'cunning', seed: number) => {
    let s =
      pCount === 2
        ? createGame('lotso', 'prince_john', 'ai', diff, seed)
        : createGame(
            [
              { villainId: 'lotso', isAi: true },
              { villainId: 'lady_tremaine', isAi: true },
              { villainId: 'horned_king', isAi: true },
              { villainId: 'gaston', isAi: true },
            ],
            'ai',
            diff,
            seed
          );
    s = { ...s, players: s.players.map((p) => ({ ...p, isAi: true })) };
    for (let step = 0; step < 280 && s.status === 'playing'; step++) {
      const next = computeNextAiStep(s);
      assert.notEqual(next, s, `Lotso AI stalled at step ${step} pending=${JSON.stringify(s.pending)}`);
      s = next;
    }
  };
  sim(2, 'normal', 61101);
  sim(4, 'cunning', 61102);
});

test('Syndrome (21st villain): Omnidroid v.X8 -> v.X9 -> v.10 progression, Remote steal/destroy, Hero/Fate/Condition rules, instant win, and 2p/4p AI simulation', () => {
  const synDef = VILLAINS.syndrome;
  assert.ok(synDef);
  assert.equal(VILLAIN_LIST.length, 30);
  assert.equal(synDef.villainDeck.reduce((s, c) => s + c.copies, 0), 30);
  assert.equal(synDef.fateDeck.reduce((s, c) => s + c.copies, 0), 15);
  assert.equal(synDef.locations.length, 4);
  assert.ok(synDef.portraitUrl.length > 0);
  assert.ok(ASSETS.movers.syndrome && ASSETS.movers.syndrome.length > 0);

  const mkV = (effectKey: string, uid: string) => {
    const def = synDef.villainDeck.find((c) => c.effectKey === effectKey)!;
    assert.ok(def, `Missing Syndrome villain card ${effectKey}`);
    return { ...def, uid, strengthMod: 0, attachedItems: [] };
  };
  const mkF = (effectKey: string, uid: string) => {
    const def = synDef.fateDeck.find((c) => c.effectKey === effectKey)!;
    assert.ok(def, `Missing Syndrome fate card ${effectKey}`);
    return { ...def, uid, strengthMod: 0, attachedItems: [], stolenItems: [], zeroPointEnergies: [] };
  };

  let g = createGame('syndrome', 'prince_john', 'local', 'normal', 71001);
  assert.equal(g.players[0].omnidroidStage, 'vx8');
  assert.equal(g.players[0].omnidroidSide, 'villain');
  assert.equal(g.players[0].omnidroidLocationIndex, 1);
  assert.equal(getSyndromeOmnidroidStrength(g.players[0].omnidroidStage), 5);
  assert.equal(isSyndromeOmnidroidActiveOnVillainSide(g.players[0], 1), true);
  assert.equal(isSyndromeVictoryReady(g.players[0]), false);

  // Move Syndrome to Guarida de Síndrome (loc 2, which has Vanquish & Play a Card)
  g = moveVillain(g, 2);

  const dash = mkF('syn_dash', 'sn_dash'); // Strength 2
  const mrInc = mkF('syn_mr_incredible', 'sn_mr_inc'); // Strength 6
  const frozone = mkF('syn_frozone', 'sn_frozone'); // Strength 4
  const violet = mkF('syn_violet', 'sn_violet'); // Strength 3
  const remote = mkV('syn_remote', 'sn_remote');
  const mod1 = mkV('syn_major_modifications', 'sn_mod1');
  const mod2 = mkV('syn_major_modifications', 'sn_mod2');
  const mod3 = mkV('syn_major_modifications', 'sn_mod3');
  const mod4 = mkV('syn_major_modifications', 'sn_mod4');
  const zp = mkV('syn_zero_point_energy', 'sn_zp');
  const contUnit = mkV('syn_containment_unit', 'sn_cu');
  const identPlease = mkV('syn_identification_please', 'sn_id');
  const guards = mkV('syn_guards', 'sn_guards');

  // 1. Defeating a Hero with v.X8 reshuffles Villain discard & enables v.X9
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 12,
            hand: [mod1, mod2, mod3, mod4, zp, contUnit, identPlease],
            villainDeck: [...p.villainDeck, remote],
            villainDiscard: [mkV('syn_security', 'sn_sec_disc')],
            locations: p.locations.map((l, li) => (li === 1 ? { ...l, heroes: [dash] } : l)),
          }
        : p
    ),
  };
  const vanqSlot2 = g.players[0].locations[2].actions.find((a) => a.type === 'vanquish')!;
  g = triggerActionSlot(g, vanqSlot2.id);
  assert.equal(g.pending?.type, 'vanquish_select');
  g = resolveVanquish(g, 1, 'sn_dash', ['__syn_omnidroid__']);
  assert.equal(g.players[0].omnidroidStage, 'vx9_ready');
  assert.equal(g.players[0].villainDiscard.length, 0, 'v.X8 vanquish reshuffles villain discard into deck');

  // Deploy v.X9 requires 1 Major Modifications copy
  assert.equal(canUpgradeSyndromeOmnidroid(g.players[0]), false);
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) => (li === 0 ? { ...l, items: [mod1] } : l)),
          }
        : p
    ),
  };
  assert.equal(getSyndromeMajorModificationCopies(g.players[0]).length, 1);
  assert.equal(canUpgradeSyndromeOmnidroid(g.players[0], 1), true);
  g = upgradeSyndromeOmnidroid(g, 1);
  assert.equal(g.players[0].omnidroidStage, 'vx9');
  assert.equal(getSyndromeOmnidroidStrength(g.players[0].omnidroidStage), 6);

  // 2. Defeating a Hero with v.X9 fetches Syndrome's Remote to hand & enables v.10
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) => (li === 1 ? { ...l, heroes: [mrInc] } : l)),
          }
        : p
    ),
  };
  g = {
    ...g,
    pending: { type: 'vanquish_select', slotId: vanqSlot2.id, selectedAllyUids: [] },
  };
  g = resolveVanquish(g, 1, 'sn_mr_inc', ['__syn_omnidroid__']);
  assert.equal(g.players[0].omnidroidStage, 'v10_ready');
  assert.ok(g.players[0].hand.some((c) => c.effectKey === 'syn_remote'), 'v.X9 fetches Syndrome Remote');

  // 3. Deploy v.10 requires 3 Major Modifications and spawns in Metroville (loc 3)
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 0 ? { ...l, items: [mod2, mod3, mod4] } : l
            ),
          }
        : p
    ),
  };
  assert.equal(canUpgradeSyndromeOmnidroid(g.players[0], 0), false, 'v.10 can only deploy in Metroville (loc 3)');
  assert.equal(canUpgradeSyndromeOmnidroid(g.players[0], 3), true);
  g = upgradeSyndromeOmnidroid(g, 3);
  assert.equal(g.players[0].omnidroidStage, 'v10');
  assert.equal(g.players[0].omnidroidLocationIndex, 3);
  assert.equal(g.players[0].omnidroidSide, 'villain');

  // 4. Playing unattached Remote in Realm flips v.10 to Hero side & blocks top actions!
  const playSlot1 = g.players[0].locations[2].actions.find((a) => a.type === 'play_card')!;
  g = {
    ...g,
    pending: { type: 'play_card_select', slotId: playSlot1.id },
  };
  const handRemote = g.players[0].hand.find((c) => c.effectKey === 'syn_remote')!;
  g = resolvePlayCard(g, handRemote.uid, 3);
  assert.equal(g.players[0].omnidroidSide, 'hero');
  assert.equal(isSyndromeOmnidroidBlockingLocation(g.players[0], 3), true);
  const metroTop = g.players[0].locations[3].actions.filter((a) => a.position === 'top');
  assert.equal(
    isActionBlocked(g.players[0].locations[3], metroTop[0], isSyndromeOmnidroidBlockingLocation(g.players[0], 3)),
    true
  );
  assert.equal(
    getLocationActionStates(g.players[0], 3).find((s) => s.slot.id === metroTop[0].id)?.blocked,
    true
  );

  // 5. Stealer Hero entry automatically steals Remote -> v.10 flips back to Villain side at that Hero's location
  const freshMrInc = mkF('syn_mr_incredible', 'sn_mr_inc_2');
  g = {
    ...g,
    pending: {
      type: 'fate_choose',
      targetPlayerIndex: 0,
      slotId: 'pj_f_1',
      revealedCards: [freshMrInc, mkF('syn_teamwork', 'sn_dummy_tw')],
    },
  };
  g = resolveFateChoice(g, 'sn_mr_inc_2', 2);
  const stolenLoc2 = g.players[0].locations[2].heroes.find((h) => h.uid === 'sn_mr_inc_2');
  assert.equal(stolenLoc2?.stolenItems?.some((i) => i.effectKey === 'syn_remote'), true);
  assert.equal(g.players[0].omnidroidSide, 'villain');
  assert.equal(g.players[0].omnidroidLocationIndex, 2);

  // 6. Zero-Point Energy attaches (-2 Strength & blocks movement) and Violet clears all Zero-Point Energies
  g = {
    ...g,
    pending: { type: 'syn_zero_point_attach', slotId: playSlot1.id, cardUid: 'sn_zp' },
  };
  g = resolveSyndromeZeroPointAttach(g, 2, 'sn_mr_inc_2');
  const zpHero = g.players[0].locations[2].heroes.find((h) => h.uid === 'sn_mr_inc_2')!;
  assert.equal(getHeroEffectiveStrength(g.players[0].locations[2], zpHero, g.players[0]), 4);
  assert.equal(canMoveHeroCard(zpHero), false);

  g = {
    ...g,
    pending: {
      type: 'fate_choose',
      targetPlayerIndex: 0,
      slotId: 'pj_f_1',
      revealedCards: [violet, mkF('syn_teamwork', 'sn_dummy_tw2')],
    },
  };
  g = resolveFateChoice(g, 'sn_violet', 0);
  assert.equal(
    g.players[0].locations[2].heroes.find((h) => h.uid === 'sn_mr_inc_2')?.zeroPointEnergies?.length ?? 0,
    0
  );

  // 7. Frozone locks Omnidroid from moving out of Frozone's location; Identification, Please respects it
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 2 ? { ...l, heroes: [...l.heroes, frozone] } : l
            ),
          }
        : p
    ),
  };
  assert.equal(hasFrozoneAtLocation(g.players[0].locations[2]), true);
  assert.equal(
    g.players[0].locations[2].heroes.some((h) => h.effectKey === 'syn_frozone'),
    true
  );

  // 8. Containment Unit reduces Hero Strength to 0; Force Field prevents 1 defeat & discards itself
  const ffCard = mkF('syn_force_field', 'sn_ff');
  g = {
    ...g,
    pending: {
      type: 'fate_choose',
      targetPlayerIndex: 0,
      slotId: 'pj_f_1',
      revealedCards: [ffCard, mkF('syn_teamwork', 'sn_dummy_tw3')],
    },
  };
  g = resolveFateChoice(g, 'sn_ff', 2, 'sn_mr_inc_2');
  assert.equal(
    isHeroShieldedByForceField(g.players[0].locations[2].heroes.find((h) => h.uid === 'sn_mr_inc_2')!),
    true
  );

  g = {
    ...g,
    pending: { type: 'syn_containment_pick', slotId: playSlot1.id, cardUid: 'sn_cu' },
  };
  g = resolveSyndromeContainmentUnit(g, 2, 'sn_mr_inc_2');
  assert.equal(
    getHeroEffectiveStrength(
      g.players[0].locations[2],
      g.players[0].locations[2].heroes.find((h) => h.uid === 'sn_mr_inc_2')!,
      g.players[0]
    ),
    0
  );

  // Vanquishing Mr. Incredible with Guards breaks Force Field first instead of defeating Mr. Incredible
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) => (li === 2 ? { ...l, allies: [guards] } : l)),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: vanqSlot2.id, selectedAllyUids: [] },
  };
  g = resolveVanquish(g, 2, 'sn_mr_inc_2', ['sn_guards']);
  assert.equal(
    isHeroShieldedByForceField(g.players[0].locations[2].heroes.find((h) => h.uid === 'sn_mr_inc_2')!),
    false,
    'Force Field breaks on first defeat attempt'
  );

  // Defeat Frozone & Violet, then Mr. Incredible drops Remote cleanly at loc 2 -> v.10 moves to Hero side
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 0
                ? { ...l, heroes: [] }
                : li === 2
                  ? { ...l, allies: [mkV('syn_guards', 'sn_g2')], heroes: [l.heroes.find((h) => h.uid === 'sn_mr_inc_2')!] }
                  : l
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: vanqSlot2.id, selectedAllyUids: [] },
  };
  g = resolveVanquish(g, 2, 'sn_mr_inc_2', ['sn_g2']);
  assert.equal(g.players[0].locations.every((l) => l.heroes.length === 0), true);
  assert.equal(g.players[0].omnidroidSide, 'hero');
  assert.equal(
    g.players[0].locations[2].items.some((i) => i.effectKey === 'syn_remote'),
    true,
    'Dropped Remote stays in Realm'
  );

  // 9. Activating Syndrome's Remote destroys Omnidroid v.10 -> instant victory when 0 Heroes remain!
  g = endTurn(g);
  g = confirmLocalHandoff(g);
  g = moveVillain(g, 1);
  g = endTurn(g);
  g = confirmLocalHandoff(g);
  g = {
    ...g,
    players: g.players.map((p, i) => (i === 0 ? { ...p, currentLocation: 0 } : p)),
  };
  g = moveVillain(g, 2);
  const droppedRemote = g.players[0].locations[2].items.find((i) => i.effectKey === 'syn_remote')!;
  const actSlot2 = getLocationActionStates(g.players[0], 2).find((s) => s.slot.type === 'activate')!.slot;
  g = {
    ...g,
    pending: { type: 'activate_select', slotId: actSlot2.id },
  };
  g = resolveActivateCard(g, 2, droppedRemote.uid);
  assert.equal(g.players[0].omnidroidStage, 'destroyed');
  assert.equal(isSyndromeVictoryReady(g.players[0]), true);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);

  // 10. Fate cards: Totally Wicked, No Capes!, Infiltrate, Teamwork, Monologuing & Conditions
  let fTest = createGame('syndrome', 'prince_john', 'local', 'normal', 71002);
  fTest = {
    ...fTest,
    players: fTest.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            omnidroidStage: 'v10',
            omnidroidSide: 'villain',
            omnidroidLocationIndex: 3,
            hand: [
              mkV('syn_security', 'f_h1'),
              mkV('syn_security', 'f_h2'),
              mkV('syn_major_modifications', 'f_h3'),
              mkV('syn_guards', 'f_h4'),
            ],
            locations: p.locations.map((l, li) =>
              li === 0
                ? { ...l, allies: [mkV('syn_guards', 'f_g1')], items: [mkV('syn_major_modifications', 'f_m1')] }
                : l
            ),
          }
        : p
    ),
  };

  // No Capes attaches to Syndrome (blocks moving next turn)
  fTest.pending = {
    type: 'fate_choose',
    targetPlayerIndex: 0,
    slotId: 'pj_f_1',
    revealedCards: [mkF('syn_no_capes', 'f_nc'), mkF('syn_dash', 'f_dum1')],
  };
  fTest = resolveFateChoice(fTest, 'f_nc', 0);
  assert.equal((fTest.players[0].noCapesCards ?? []).length, 1);

  // Infiltrate reveals Syndrome's hand until end of next turn
  fTest.pending = {
    type: 'fate_choose',
    targetPlayerIndex: 0,
    slotId: 'pj_f_1',
    revealedCards: [mkF('syn_infiltrate', 'f_inf'), mkF('syn_dash', 'f_dum2')],
  };
  fTest = resolveFateChoice(fTest, 'f_inf', 0);
  assert.equal(Boolean(fTest.players[0].handRevealedToAll), true);

  // Totally Wicked discards Allies & non-Remote Items while Omnidroid remains
  fTest.pending = {
    type: 'fate_choose',
    targetPlayerIndex: 0,
    slotId: 'pj_f_1',
    revealedCards: [mkF('syn_totally_wicked', 'f_tw'), mkF('syn_dash', 'f_dum3')],
  };
  fTest = resolveFateChoice(fTest, 'f_tw', 0);
  assert.equal(fTest.players[0].locations[0].allies.length, 0);
  assert.equal(getSyndromeMajorModificationCopies(fTest.players[0]).length, 0);
  assert.equal(fTest.players[0].omnidroidStage, 'v10');

  // Monologuing forces Human Syndrome to discard 3 cards when hand > 3
  fTest.pending = {
    type: 'fate_choose',
    targetPlayerIndex: 0,
    slotId: 'pj_f_1',
    revealedCards: [mkF('syn_monologuing', 'f_mono'), mkF('syn_dash', 'f_dum4')],
  };
  fTest = resolveFateChoice(fTest, 'f_mono', 0);
  assert.equal(fTest.pending?.type, 'syn_monologuing_discard');
  fTest = resolveSyndromeMonologuingDiscard(fTest, ['f_h1', 'f_h2', 'f_h3']);
  assert.equal(fTest.players[0].hand.length, 1);

  // Teamwork plays the other revealed Fate card first, then opens order modal for top Fate deck cards
  fTest.pending = {
    type: 'fate_choose',
    targetPlayerIndex: 0,
    actorPlayerIndex: 1,
    slotId: 'pj_f_1',
    revealedCards: [mkF('syn_teamwork', 'f_team'), mkF('syn_dash', 'f_dum5')],
  };
  fTest = resolveFateChoice(fTest, 'f_team', 0);
  assert.equal(fTest.pending?.type, 'fate_choose');
  fTest = resolveFateChoice(fTest, 'f_dum5', 0);
  assert.equal(fTest.pending?.type, 'syn_teamwork_order');
  if (fTest.pending?.type === 'syn_teamwork_order') {
    const revOrder = [...fTest.pending.cards].reverse().map((c) => c.uid);
    fTest = resolveSyndromeTeamworkOrder(fTest, revOrder);
    assert.deepEqual(
      fTest.players[0].fateDeck.slice(0, revOrder.length).map((c) => c.uid),
      revOrder
    );
  }

  // Condition: Identification, Please & Bio Probe & 15 Years Later & Not a Sidekick & Who's Super Now
  let cTest = createGame('prince_john', 'syndrome', 'local', 'normal', 71003);
  cTest = {
    ...cTest,
    players: cTest.players.map((p, i) =>
      i === 1
        ? {
            ...p,
            hand: [
              mkV('syn_bio_probe', 'c_bp'),
              mkV('syn_15_years_later', 'c_15y'),
              mkV('syn_not_a_sidekick', 'c_ns'),
              mkV('syn_whos_super_now', 'c_wsn'),
            ],
            locations: p.locations.map((l, li) =>
              li === 2 ? { ...l, heroes: [mkF('syn_dash', 'c_dash')] } : l
            ),
          }
        : p
    ),
  };
  cTest.pending = {
    type: 'condition_prompt',
    playerIndex: 1,
    cardUid: 'c_bp',
    conditionKind: 'syn_bio_probe',
    maxStrength: 3,
  };
  cTest = resolveConditionPrompt(cTest, true);
  assert.equal(cTest.pending?.type, 'syn_bio_probe_defeat');
  cTest = resolveSyndromeBioProbeDefeat(cTest, 2, 'c_dash');
  assert.equal(cTest.players[1].locations[2].heroes.length, 0);

  // syncSyndromeOmnidroidState safety check
  assert.equal(syncSyndromeOmnidroidState(cTest.players[1]).player.omnidroidStage, 'vx8');

  // 11. Syndrome AI 2p & 4p simulation (zero softlocks)
  const synSim = (pCount: 2 | 4, diff: 'normal' | 'cunning', seed: number) => {
    let s =
      pCount === 2
        ? createGame('syndrome', 'prince_john', 'ai', diff, seed)
        : createGame(
            [
              { villainId: 'syndrome', isAi: true },
              { villainId: 'lotso', isAi: true },
              { villainId: 'lady_tremaine', isAi: true },
              { villainId: 'horned_king', isAi: true },
            ],
            'ai',
            diff,
            seed
          );
    s = { ...s, players: s.players.map((p) => ({ ...p, isAi: true })) };
    for (let step = 0; step < 280 && s.status === 'playing'; step++) {
      const next = computeNextAiStep(s);
      assert.notEqual(next, s, `Syndrome AI stalled at step ${step} pending=${JSON.stringify(s.pending)}`);
      s = next;
    }
  };
  synSim(2, 'normal', 71101);
  synSim(4, 'cunning', 71102);
});

test('Oogie Boogie (22nd villain): deck/assets, Impostors -> Jack, dice/Loaded Dice/Barrel/Hello Oogie, Allies/Items/Effects/Conditions/Fates, instant win, and 2p/4p AI simulation', () => {
  const obDef = VILLAINS.oogie_boogie;
  assert.ok(obDef);
  assert.equal(VILLAIN_LIST.length, 30);
  assert.equal(obDef.villainDeck.reduce((s, c) => s + c.copies, 0), 30);
  assert.equal(obDef.fateDeck.reduce((s, c) => s + c.copies, 0), 14);
  assert.equal(obDef.locations.length, 4);
  assert.ok(obDef.portraitUrl.length > 0);
  assert.ok(ASSETS.movers.oogie_boogie && ASSETS.movers.oogie_boogie.length > 0);
  assert.ok(ASSETS.oogieSandyClawsTile && ASSETS.oogieSandyClawsTile.length > 0);

  const mkV = (effectKey: string, uid: string) => {
    const def = obDef.villainDeck.find((c) => c.effectKey === effectKey)!;
    assert.ok(def, `Missing Oogie villain card ${effectKey}`);
    return { ...def, uid, strengthMod: 0, attachedItems: [] };
  };
  const mkF = (effectKey: string, uid: string) => {
    const def = obDef.fateDeck.find((c) => c.effectKey === effectKey)!;
    assert.ok(def, `Missing Oogie fate card ${effectKey}`);
    return { ...def, uid, strengthMod: 0, attachedItems: [], stolenItems: [] };
  };

  // 1. Setup & initial state
  let g = createGame('oogie_boogie', 'prince_john', 'local', 'normal', 82001);
  assert.equal(g.players[0].oogieSandyClawsInPlay, true);
  assert.equal(g.players[0].oogieImpostorPile?.length ?? 0, 0);
  assert.equal(isOogieJackInPlay(g.players[0]), false);
  assert.equal(getOogieBarrelBonus(g.players[0]), 0);
  assert.equal(getOogieHelloPenalty(g.players[0]), 0);
  assert.equal(getOogieEffectiveRollTotal([3, 4], 1, 2), 6);

  // 2. Sally restricts movement to adjacent locations only
  const sally = mkF('oogie_sally', 'f_sally');
  g = {
    ...g,
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 0,
            locations: p.locations.map((l, li) =>
              li === 0 ? { ...l, heroes: [sally] } : l
            ),
          }
        : p
    ),
  };
  assert.equal(hasOogieSallyInRealm(g.players[0]), true);
  assert.equal(canVillainMoveToLocation(g.players[0], 1), true);
  assert.equal(canVillainMoveToLocation(g.players[0], 2), false);
  assert.equal(canVillainMoveToLocation(g.players[0], 3), false);

  // 3. Barrel +1 bonus & ¡Hola, Oogie! -2 penalty + Loaded Dice reroll
  const barrel = mkV('oogie_barrel', 'v_barrel');
  const hello = mkF('oogie_hello_oogie', 'f_hello');
  const loaded = mkV('oogie_loaded_dice', 'v_loaded');
  g = {
    ...g,
    phase: 'actions',
    players: g.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            currentLocation: 1,
            hand: [loaded],
            oogieHelloOogieCards: [hello],
            locations: p.locations.map((l, li) =>
              li === 1 ? { ...l, allies: [barrel] } : l
            ),
          }
        : p
    ),
    pending: {
      type: 'oogie_dice_roll',
      playerIndex: 0,
      source: 'impostor',
      dice: [2, 3],
      barrelBonus: 1,
      helloPenalty: 2,
      threshold: 7,
      chosenResultAllowed: true,
    },
  };
  assert.equal(getOogieBarrelBonus(g.players[0]), 1);
  assert.equal(getOogieHelloPenalty(g.players[0]), 2);
  g = resolveOogieDiceReroll(g, loaded.uid, 0);
  assert.equal(g.players[0].hand.length, 0);
  assert.equal(g.players[0].villainDiscard.some((c) => c.uid === loaded.uid), true);
  g = resolveOogieDiceSetResult(g, 6, 6);
  assert.equal(g.pending?.type === 'oogie_dice_roll' && g.pending.dice[0], 6);
  assert.equal(g.pending?.type === 'oogie_dice_roll' && g.pending.dice[1], 6);

  // 4. 4 Impostors remove Sandy Claws and place Jack Skellington at Lair (loc 3)
  const imp1 = mkV('oogie_impostor', 'imp_1');
  const imp2 = mkV('oogie_impostor', 'imp_2');
  const imp3 = mkV('oogie_impostor', 'imp_3');
  const imp4 = mkV('oogie_impostor', 'imp_4');
  const jack = mkF('oogie_jack_skellington', 'f_jack');
  let ig = createGame('oogie_boogie', 'prince_john', 'local', 'normal', 82002);
  ig = {
    ...ig,
    phase: 'actions',
    players: ig.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            oogieImpostorPile: [imp1, imp2, imp3],
            villainDiscard: [imp4],
            fateDeck: [jack, ...p.fateDeck.filter((c) => c.effectKey !== 'oogie_jack_skellington')],
            fateDiscard: p.fateDiscard.filter((c) => c.effectKey !== 'oogie_jack_skellington'),
          }
        : p
    ),
    pending: {
      type: 'oogie_dice_roll',
      playerIndex: 0,
      source: 'impostor',
      dice: [4, 4],
      barrelBonus: 0,
      helloPenalty: 0,
      threshold: 7,
      chosenResultAllowed: false,
      cardUid: imp4.uid,
    },
  };
  ig = resolveOogieDiceConfirm(ig);
  assert.equal(ig.players[0].oogieSandyClawsInPlay, false);
  assert.equal(ig.players[0].oogieImpostorPile?.length ?? 0, 0);
  assert.equal(isOogieJackInPlay(ig.players[0]), true);
  assert.equal(ig.players[0].locations[3].heroes.some((h) => h.effectKey === 'oogie_jack_skellington'), true);

  // 5. Instant win when defeating Jack Skellington (+ Zero bonus check)
  const zero = mkF('oogie_zero', 'f_zero');
  const spiders = mkV('oogie_spiders', 'v_spiders');
  const lock = mkV('oogie_lock', 'v_lock');
  const shock = mkV('oogie_shock', 'v_shock');
  let vg = {
    ...ig,
    players: ig.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 3
                ? {
                    ...l,
                    allies: [spiders, lock, shock, mkV('oogie_barrel', 'v_bar2')],
                    heroes: [{ ...jack, strength: 6 }, zero],
                  }
                : l
            ),
          }
        : p
    ),
  };
  const jackAtLair = vg.players[0].locations[3].heroes.find((h) => h.effectKey === 'oogie_jack_skellington')!;
  const jackStrWithZero = getHeroEffectiveStrength(vg.players[0].locations[3], jackAtLair, vg.players[0]);
  assert.equal(jackStrWithZero, 8); // Zero gives Jack +2 Strength
  // Remove Zero so our Allies can vanquish Jack (Spiders=2+2=4, Lock=2, Shock=2, Barrel=2)
  vg = {
    ...vg,
    players: vg.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            locations: p.locations.map((l, li) =>
              li === 3 ? { ...l, heroes: [jackAtLair] } : l
            ),
          }
        : p
    ),
    pending: { type: 'vanquish_select', slotId: 'ob_lair_vanquish', selectedAllyUids: [] },
  };
  vg = resolveVanquish(
    vg,
    3,
    jackAtLair.uid,
    vg.players[0].locations[3].allies.map((a) => a.uid)
  );
  assert.equal(vg.status, 'gameover');
  assert.equal(vg.winnerIndex, 0);

  // 6. Lock discount & Shock draw on move
  let lg = createGame('oogie_boogie', 'prince_john', 'local', 'normal', 82003);
  const lockCard = mkV('oogie_lock', 'v_lock_disc');
  const allyTest = mkV('oogie_barrel', 'v_bar_disc');
  const shockCard = mkV('oogie_shock', 'v_shock_move');
  lg = {
    ...lg,
    phase: 'move',
    players: lg.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 5,
            hand: [allyTest],
            locations: p.locations.map((l, li) =>
              li === 0 ? { ...l, allies: [lockCard] } : li === 1 ? { ...l, allies: [shockCard] } : l
            ),
          }
        : p
    ),
  };
  assert.equal(
    getEffectiveCardCostAtLocation(lg.players[0], allyTest, 0),
    Math.max(0, allyTest.cost - 1)
  );
  const handBeforeMove = lg.players[0].hand.length;
  lg = moveVillain(lg, 1);
  assert.equal(lg.players[0].hand.length, handBeforeMove + 1);

  // 7. Bats discard recovery
  let bg = createGame('oogie_boogie', 'prince_john', 'local', 'normal', 82004);
  const deadAlly = mkV('oogie_lock', 'v_dead_ally');
  bg = {
    ...bg,
    players: bg.players.map((p, i) =>
      i === 0 ? { ...p, hand: [], villainDiscard: [deadAlly] } : p
    ),
    pending: { type: 'oogie_bats_recover', playerIndex: 0 },
  };
  bg = resolveOogieBatsRecover(bg, deadAlly.uid);
  assert.equal(bg.players[0].hand.some((c) => c.uid === deadAlly.uid), true);

  // 8. Bathtub activate moves Bathtub & selected Allies
  let btg = createGame('oogie_boogie', 'prince_john', 'local', 'normal', 82005);
  const tub = mkV('oogie_bathtub', 'v_tub');
  const rider = mkV('oogie_barrel', 'v_rider');
  btg = {
    ...btg,
    players: btg.players.map((p, i) =>
      i === 0
        ? {
            ...p,
            power: 5,
            locations: p.locations.map((l, li) =>
              li === 0 ? { ...l, items: [tub], allies: [rider] } : l
            ),
          }
        : p
    ),
    pending: {
      type: 'oogie_bathtub_activate',
      slotId: 'ob_ht_act',
      fromLocIdx: 0,
      bathtubUid: tub.uid,
      selectedAllyUids: [],
    },
  };
  btg = resolveOogieBathtubActivate(btg, 2, [rider.uid]);
  assert.equal(btg.players[0].locations[2].items.some((i) => i.uid === tub.uid), true);
  assert.equal(btg.players[0].locations[2].allies.some((a) => a.uid === rider.uid), true);

  // 9. This Time, We Bagged Him -> chosen dice roll effect
  let bagg = createGame('oogie_boogie', 'prince_john', 'local', 'normal', 82006);
  const bagged = mkV('oogie_bagged_him', 'v_bagged');
  const discImp = mkV('oogie_impostor', 'v_disc_imp');
  bagg = {
    ...bagg,
    phase: 'actions',
    players: bagg.players.map((p, i) =>
      i === 0 ? { ...p, power: 5, hand: [bagged], villainDiscard: [discImp] } : p
    ),
    pending: { type: 'oogie_bagged_him_pick', slotId: 'ob_ht_play', cardUid: bagged.uid },
  };
  bagg = resolveOogieBaggedHimPick(bagg, discImp.uid);
  assert.equal(bagg.pending?.type, 'oogie_dice_roll');
  assert.equal(bagg.pending?.type === 'oogie_dice_roll' && bagg.pending.chosenResultAllowed, true);

  // 10. Trick or Treat steal, Santa discard, Mayor place hero, Set Things Right, Making Christmastime
  let mg = createGame('oogie_boogie', 'prince_john', 'local', 'normal', 82007);
  mg = {
    ...mg,
    players: mg.players.map((p, i) =>
      i === 1 ? { ...p, power: 4 } : { ...p, power: 0 }
    ),
    pending: { type: 'oogie_trick_or_treat_steal', playerIndex: 0 },
  };
  mg = resolveOogieTrickOrTreatSteal(mg, 1);
  assert.equal(mg.players[0].power, 1);
  assert.equal(mg.players[1].power, 3);

  const santa = mkV('oogie_santa_bring', 'v_santa');
  const drop1 = mkV('oogie_barrel', 'v_drop1');
  mg = {
    ...mg,
    players: mg.players.map((p, i) =>
      i === 0 ? { ...p, hand: [santa, drop1] } : p
    ),
    pending: {
      type: 'oogie_santa_discard',
      playerIndex: 0,
      cardUid: santa.uid,
      selectedCardUids: [],
    },
  };
  mg = resolveOogieSantaDiscard(mg, [drop1.uid]);
  assert.equal(mg.players[0].hand.length, 2);
  assert.equal(mg.players[0].villainDiscard.some((c) => c.uid === drop1.uid), true);

  const mayorHero = mkF('oogie_citizens', 'f_cit_mayor');
  mg = {
    ...mg,
    pending: {
      type: 'oogie_mayor_place_hero',
      playerIndex: 0,
      hero: mayorHero,
      discardedFates: [],
    },
  };
  mg = resolveOogieMayorPlaceHero(mg, 2);
  assert.equal(mg.players[0].locations[2].heroes.some((h) => h.uid === mayorHero.uid), true);

  const banishTarget = mg.players[0].hand[0];
  mg = {
    ...mg,
    pending: {
      type: 'oogie_set_things_right',
      actorPlayerIndex: 1,
      targetPlayerIndex: 0,
      slotId: 'pj_fate',
    },
  };
  mg = resolveOogieSetThingsRight(mg, banishTarget.uid);
  assert.equal(mg.players[0].hand.some((c) => c.uid === banishTarget.uid), false);
  assert.equal(mg.players[0].villainDiscard.some((c) => c.uid === banishTarget.uid), false);

  mg = {
    ...mg,
    players: mg.players.map((p, i) => (i === 0 ? { ...p, power: 0 } : p)),
    pending: { type: 'oogie_making_christmastime_action', slotId: 'ob_ht_play', cardUid: 'mc1' },
  };
  const gainSlot = mg.players[0].locations[0].actions.find((a) => a.type === 'gain_power')!;
  mg = resolveOogieMakingChristmastimeAction(mg, 0, gainSlot.id);
  assert.ok(mg.players[0].power > 0);

  // 11. Oogie Boogie AI 2p & 4p simulation (zero softlocks)
  const obSim = (pCount: 2 | 4, diff: 'normal' | 'cunning', seed: number) => {
    let s =
      pCount === 2
        ? createGame('oogie_boogie', 'prince_john', 'ai', diff, seed)
        : createGame(
            [
              { villainId: 'oogie_boogie', isAi: true },
              { villainId: 'syndrome', isAi: true },
              { villainId: 'lotso', isAi: true },
              { villainId: 'lady_tremaine', isAi: true },
            ],
            'ai',
            diff,
            seed
          );
    s = { ...s, players: s.players.map((p) => ({ ...p, isAi: true })) };
    for (let step = 0; step < 280 && s.status === 'playing'; step++) {
      const next = computeNextAiStep(s);
      assert.notEqual(
        next,
        s,
        `Oogie AI stalled at step ${step} pending=${JSON.stringify(s.pending)}`
      );
      s = next;
    }
  };
  obSim(2, 'normal', 82101);
  obSim(4, 'cunning', 82102);
});


