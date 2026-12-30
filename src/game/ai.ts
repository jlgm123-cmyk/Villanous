import {
  canBrewPoison,
  canMoveAllyCard,
  canMoveHeroCard,
  canNewVillainPlayCardAtLocation,
  canPlayCard,
  canFuryShrinkHero,
  canPlayHeroToLocation,
  canShrinkOrNormalizeHero,
  canTargetHeroForVanquish,
  isHeroEligibleForFateAttachment,
  getNewVillainVanquishBonus,
  canUseCane,
  canUseChariot,
  canUseRavenPreMove,
  canUseSheriffPreMove,
  controlsTalisman,
  endTurn,
  getActivatableCards,
  getArielMovableItems,
  getBashfulBrewTax,
  getBindingContractEligibleHeroes,
  getBindingContractTargetLocIdx,
  getBlackMagicEligibleCards,
  getBlackOfNightAvailableActions,
  getCaneAvailableActions,
  getChariotAvailableActions,
  getConvertibleCardGuards,
  getCrushingBlowEligibleAllies,
  getEffectiveCardCost,
  getEffectiveCardCostAtLocation,
  getEligibleAlliesForHero,
  getFacilierHandCardsForLouis,
  getGospelTruthTargets,
  getGrowGiantAvailableActions,
  getHeroEffectiveStrength,
  getHookDiscardableItems,
  getHypnotizableHeroes,
  getJujuStealableItems,
  getLocationActionStates,
  getNecessarySacrificeTargets,
  getObjectiveProgress,
  getOpportunistEligibleCards,
  getRavenAvailableActions,
  getSebastianStealableContracts,
  getSnakeEligibleHeroes,
  getStealableItemsAtLocation,
  getTakeABiteEligibleHeroes,
  getThunderboltEligibleIngredients,
  getTrappedTitans,
  getUntrappedMovableTitans,
  getUrsulaLockLocationIndex,
  getVoodooDollsEligibleHeroes,
  getWhirlpoolEligibleHeroes,
  getWicketSummary,
  hasCardFortuneAbility,
  hasHerculesAtLocation,
  hasHydrosAtLocation,
  hasSnowWhiteInRealm,
  hasValidVanquish,
  hasZeusAtLocation,
  isBindingContractCard,
  isHeroProtectedByDisguise,
  isLocationBlockedForCurse,
  isPlayerProtectedByFateToken,
  isRavenActionUsable,
  isRuleNewOrleansInFortunePile,
  moveVillain,
  openCaneAction,
  openChariotMove,
  payToRemoveCleverDisguise,
  resolveAchillesHeel,
  resolveActivateCard,
  resolveAttachItemToAlly,
  resolveAyeAyeSir,
  resolveBindingContract,
  resolveBlackMagic,
  resolveBlackOfNightAction,
  resolveBrewPoison,
  resolveCaneAction,
  resolveChangeForm,
  resolveChariotAction,
  resolveChariotMove,
  resolveConvertGuards,
  resolveCrownActivateFate,
  resolveDesperationPick,
  resolveDiscardCards,
  resolveDragonForm,
  resolveEudoraOpponentSelect,
  resolveFacilierScryFortune,
  resolveFateChoice,
  resolveFateTargetSelection,
  resolveFlotsamJetsamMove,
  resolveFrogFormAttach,
  resolveGazeemRecoverItem,
  resolveGetReadyRumble,
  resolveGiveThemAScare,
  resolveGrowGiantAction,
  resolveHookRevealHero,
  resolveHuntsmanMove,
  resolveHypnotizeHero,
  resolveIagoActivate,
  resolveIllusionPowderClean,
  resolveImprisonHero,
  resolveLawrenceMove,
  resolveLouisFortunePick,
  resolveLouisOpponentSelect,
  resolveMagicTomesPick,
  resolveManipulationRecover,
  resolveMortalityPotion,
  resolveMoveAllyOrItem,
  resolveMoveHero,
  resolveMrStarkeyMoveHero,
  resolveNecessarySacrifice,
  resolveOffWithHead,
  resolveOpportunistRecover,
  resolvePainMoveHero,
  resolvePlanetsAlign,
  resolvePlayCard,
  resolvePoorUnfortunateSoulsStep,
  resolvePyrosUntrap,
  resolveRageMoveHero,
  resolveRavenAction,
  resolveRavenMove,
  resolveScreamOfFright,
  resolveScrying,
  resolveSetTrapMove,
  resolveShadowManEscort,
  resolveSheriffPreMove,
  resolveShrinkHeroes,
  resolveSleightOfHandPick,
  resolveSnakeAmI,
  resolveSorcerousPowerStep,
  resolveStratosMoveHero,
  resolveTakeABite,
  resolveTerrorRecover,
  resolveTheCardsWillTellStep,
  resolveThunderbolt,
  resolveVanityScry,
  resolveVanquish,
  resolveVoodooDollsMoveHero,
  resolveWhirlpool,
  selectCardToPlay,
  skipChariotAction,
  skipRavenAction,
  dismissFidgetsListResult,
  getRatiganCaptureEligibleHeroes,
  getRatiganGearsInRealm,
  getRatiganItemsAtLocation,
  getRatiganRuffiansAvailableActions,
  getRatiganSabotageTargets,
  hasRatiganBasilInRealm,
  hasRatiganMouseQueenInRealm,
  resolveAirshipActivate,
  resolveBasilDiscardItem,
  resolveCaptureHero,
  resolveExtravagantPickItem,
  resolveFeliciaPenalty,
  resolveGearsDiscount,
  resolveGreatestCriminalMind,
  resolveOliviaOpponentSelect,
  resolveRuffiansBonusAction,
  skipRuffiansBonusAction,
  skipSleepySecondFate,
  triggerActionSlot,
  getScarStickWithMeAvailableActions,
  getScarStickWithMeLocations,
  isMufasaInSuccession,
  isScarHyena,
  resolveBePreparedPick,
  resolveFeedingFrenzy,
  resolveInjusticeScry,
  resolveLongLiveTheKingPick,
  resolveShenziFreeHyena,
  resolveStampedeMoveHero,
  resolveStickWithMeChoose,
  resolveWhisperPick,
  scoreScarBePreparedCard,
  scoreScarWhisperCard,
  dismissYzmaAfterThemResult,
  dismissYzmaEavesdrop,
  dismissYzmaSmashResult,
  findKronkInPlayer,
  getYzmaCruelIronyEffects,
  getYzmaFateDecks,
  getYzmaFinishJobLocations,
  hasTipoOrChacaInRealm,
  isBeautySleepAllowedNow,
  isKuzcoInRealm,
  resolveYzmaBeautySleepChoice,
  resolveYzmaCruelIronyPick,
  resolveYzmaFerocityDefeat,
  resolveYzmaFinishJobMove,
  resolveYzmaPickFateDeck,
  getCruellaCapturedTotal,
  hasPongoAtLocation,
  hasAnitaRogerAtLocation,
  hasNannyAtLocation,
  getCruellaItemsInRealm,
  getEffectiveActivateCost,
  resolveCruellaCapturePuppy,
  resolveCruellaSpottedReveal,
  resolveCruellaAddPuppySupply,
  resolveCruellaHoraceChoice,
  resolveCruellaRoadsterMovePuppies,
  resolveCruellaTelephonePick,
  resolveCruellaYouIdiots,
  resolveCruellaThatDevilWoman,
  resolveCruellaDevilTakeIt,
  resolveCruellaGetJobDoneActivate,
  resolveCruellaDevilishDefeat,
  getMotherGothelTrust,
  getRapunzelLocationIndex,
  hasUlfAtLocation,
  hasPascalAtLocation,
  getGothelAgingTargets,
  getGothelMaximusTargets,
  getGothelDuplicityTargets,
  resolveGothelRoyalGuardMove,
  resolveGothelStabbingtonRapunzel,
  resolveGothelCrownChoice,
  resolveGothelRecoverDiscard,
  resolveGothelLetDownHair,
  resolveGothelDuplicityDefeat,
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
  getHornedKingStr1Heroes,
  resolveHkCauldronStartDiscard,
  resolveHkPowerOfCauldronPremove,
  resolveHkShowMeCauldron,
  resolveHkBargain,
  resolveHkPigKeeper,
  resolveHkOnlyMomentsItem,
  resolveHkWitchesChoice,
  resolveHkGurgisHappyDayStep,
  resolveHkReunitedPick,
  resolveHkDoliMoveHero,
  hasLtCardInPlay,
  isLtWeddingBellsReady,
  isLtPrinceInBallroom,
  isLtBallGownSisterInBallroom,
  countLtGlassSlippersInPlay,
  getLtTrappableHeroes,
  getLtGlassSlippersInPlay,
  canEnterLtLocation,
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
  getLotsoZeroStrengthHeroesInCaterpillar,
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
  canUpgradeSyndromeOmnidroid,
  upgradeSyndromeOmnidroid,
  getSyndromeMajorModificationCopies,
  getSyndromeOmnidroidStrength,
  hasFrozoneAtLocation,
  isSyndromeOmnidroidActiveOnVillainSide,
  isHeroShieldedByForceField,
  resolveSyndromeZeroPointAttach,
  resolveSyndromeContainmentUnit,
  resolveSyndromeIdentificationPlease,
  resolveSyndromeMonologuingDiscard,
  resolveSyndromeBioProbeDefeat,
  resolveSyndrome15YearsPlace,
  resolveSyndromeTeamworkOrder,
  canVillainMoveToLocation,
  getOogieAvailableRealmActions,
  isOogieJackInPlay,
  resolveOogieBaggedHimPick,
  resolveOogieBathtubActivate,
  resolveOogieBatsRecover,
  resolveOogieDiceConfirm,
  resolveOogieDiceSetResult,
  resolveOogieMakingChristmastimeAction,
  resolveOogieMayorPlaceHero,
  resolveOogieSantaDiscard,
  resolveOogieSetThingsRight,
  resolveOogieTrickOrTreatSteal,
  resolveNewVillainChoice,
} from './engine';
import { pickAiNewVillainChoice } from './newVillains';
import {
  getDifficultyProfile,
  getWikiCardDiscardPriority,
  getWikiCardPlayBonus,
  getWikiLocationBonus,
  shouldAiChooseSuboptimal,
} from './aiStrategies';
import type { AiDifficulty, CardInstance, FateChoiceExtras, GameState, PlayerState, PuppyToken } from './types';

function pickBestCruellaSupplyToken(player: PlayerState): PuppyToken | undefined {
  const supply = player.puppySupply ?? [];
  if (supply.length === 0) return undefined;
  const unblockedRevealed = supply
    .filter((t) => t.revealed && !hasAnitaRogerAtLocation(player.locations[t.locationIndex]))
    .sort((a, b) => {
      const aHasAlly = player.locations[a.locationIndex]?.allies.some(
        (al) => al.effectKey === 'cruella_jasper' || al.effectKey === 'cruella_horace'
      )
        ? 1
        : 0;
      const bHasAlly = player.locations[b.locationIndex]?.allies.some(
        (al) => al.effectKey === 'cruella_jasper' || al.effectKey === 'cruella_horace'
      )
        ? 1
        : 0;
      const aPongo = hasPongoAtLocation(player.locations[a.locationIndex]) ? -1 : 0;
      const bPongo = hasPongoAtLocation(player.locations[b.locationIndex]) ? -1 : 0;
      return b.value - a.value || bHasAlly - aHasAlly || bPongo - aPongo;
    });
  if (unblockedRevealed.length > 0) return unblockedRevealed[0];
  const unrevealed = supply.filter((t) => !t.revealed);
  if (unrevealed.length > 0) return unrevealed[0];
  return supply[0];
}

function pickLeadingOpponent(state: GameState, player: PlayerState): PlayerState {
  const opponents = state.players.filter((_, i) => i !== player.playerIndex);
  let leader = opponents[0] ?? state.players[0];
  let bestScore = -1;
  for (const opp of opponents) {
    const prog = getObjectiveProgress(opp);
    const ratio = prog.target > 0 ? prog.current / prog.target : 0;
    const score = ratio * 100 + opp.power * 0.5;
    if (score > bestScore) {
      bestScore = score;
      leader = opp;
    }
  }
  return leader;
}

function chooseBestLocationForAi(state: GameState, player: PlayerState): number {
  const opp = pickLeadingOpponent(state, player);
  const oppProgress = getObjectiveProgress(opp);
  const diffProfile = getDifficultyProfile(state.difficulty);
  const cunning = state.difficulty === 'cunning' || state.difficulty === 'master';

  const scoredLocs: Array<{ idx: number; score: number }> = [];

  player.locations.forEach((loc, idx) => {
    const isStaying = idx === player.currentLocation;
    if (loc.locked) return;
    if (!canVillainMoveToLocation(player, idx)) return;
    const canStay = Boolean(player.canStayAtCurrentLocationThisTurn || player.tmCanStayThisTurn);
    if (isStaying && !(canStay && player.currentLocation >= 0)) {
      return;
    }

    const actionStates = getLocationActionStates(player, idx);
    const actions = actionStates.filter((a) => !a.blocked || a.viaSirHiss).map((a) => a.slot);
    let score = 0;

    // Prince John bonus if King Richard's Crown is here
    if (
      player.villainId === 'prince_john' &&
      loc.items.some((i) => i.effectKey === 'crown_discount')
    ) {
      score += 3;
    }

    // Maleficent: avoid moving onto Green Fire (which discards it!), and favor Staff's location when holding Effects/Curses
    if (player.villainId === 'maleficent') {
      if (!isStaying && loc.curses.some((c) => c.effectKey === 'curse_green_fire')) {
        score -= 22;
      }
      if (
        loc.items.some((i) => i.effectKey === 'staff_discount') &&
        player.hand.some((c) => c.type === 'curse' || c.type === 'effect')
      ) {
        score += 4;
      }
    }

    // Captain Hook: avoid moving to Tick Tock's location when holding cards!
    if (
      player.villainId === 'captain_hook' &&
      !isStaying &&
      loc.heroes.some((h) => h.effectKey === 'tick_tock_discard_hand') &&
      player.hand.length >= 2
    ) {
      score -= 18;
    }

    // Ursula: penalize moving into Dinglehopper locations
    if (player.villainId === 'ursula' && !isStaying) {
      const dingleCount = loc.heroes.reduce(
        (sum, h) =>
          sum + (h.attachedItems ?? []).filter((i) => i.effectKey === 'dinglehopper_attach').length,
        0
      );
      score -= dingleCount * 3;
    }

    // Hades: favor Panic's location when holding Allies/Items/Titans
    if (
      player.villainId === 'hades' &&
      loc.allies.some((a) => a.effectKey === 'panic_discount') &&
      player.hand.some((c) => c.type === 'ally' || c.type === 'item' || c.type === 'titan')
    ) {
      score += 5;
    }

    // Evil Queen: avoid Wishing Well if holding Poison; favor moving to defeat Snow White or Doc
    if (player.villainId === 'evil_queen' && !isStaying) {
      const wellCount = loc.heroes.reduce(
        (sum, h) =>
          sum + (h.attachedItems ?? []).filter((i) => i.effectKey === 'wishing_well_attach').length,
        0
      );
      if (wellCount > 0 && (player.poison ?? 0) > 0) {
        score -= wellCount * 6;
      }
    }

    // Dr. Facilier: avoid Louis when holding cards that can be sent to Fortune pile; favor Emporio Vudú when ready to win with The Cards Will Tell!
    if (player.villainId === 'dr_facilier' && !isStaying) {
      if (
        loc.heroes.some((h) => h.effectKey === 'louis_hand_to_fortune') &&
        getFacilierHandCardsForLouis(player).length > 0
      ) {
        score -= 14;
      }
      if (
        idx === 0 &&
        controlsTalisman(player) &&
        isRuleNewOrleansInFortunePile(player) &&
        player.hand.some((c) => c.effectKey === 'the_cards_will_tell' && canPlayCard(player, c).ok)
      ) {
        score += 48;
      }
    }

    // Ratigan: favor Secret Lair when ready to play Robot Queen or Tools, favor armed Trap cleanup
    if (player.villainId === 'ratigan') {
      if (
        (player.ratiganObjective ?? 'superior_mind') === 'superior_mind' &&
        loc.items.some((i) => i.defId === 'rt_robot_queen') &&
        idx < 3 &&
        player.locations.some((l) => l.items.some((i) => i.effectKey === 'airship_activate'))
      ) {
        score += 8;
      }
      if (
        player.hand.some((c) => c.effectKey === 'robot_queen') &&
        loc.allies.some((a) => a.effectKey === 'fidget_find_flaversham')
      ) {
        score += 4;
      }
    }

    // Yzma: avoid Chicha when holding Power; favor vanquish/move when Kuzco and Kronk are in play
    if (player.villainId === 'yzma' && !isStaying) {
      if (loc.heroes.some((h) => h.effectKey === 'yzma_chicha') && player.power >= 2) {
        score -= 12;
      }
      if (isKuzcoInRealm(player) && findKronkInPlayer(player).zone === 'ally') {
        const kuzcoLoc = player.locations.findIndex((l) =>
          l.heroes.some((h) => h.effectKey === 'yzma_kuzco')
        );
        const kronk = findKronkInPlayer(player);
        if (kronk.zone === 'ally' && kronk.locIdx !== undefined && kuzcoLoc === kronk.locIdx && actions.some((a) => a.type === 'vanquish')) {
          score += 50;
        } else if (kronk.zone === 'ally' && kronk.locIdx !== undefined && kuzcoLoc >= 0 && kuzcoLoc !== kronk.locIdx && actions.some((a) => a.type === 'move_item_ally')) {
          score += 24;
        }
      }
    }

    // Cruella: favor locations with puppy tokens when holding Bought and Paid For, and value activate/play_card
    if (player.villainId === 'cruella') {
      const toks = loc.puppyTokens ?? [];
      if (
        toks.length > 0 &&
        !hasPongoAtLocation(loc) &&
        player.hand.some((c) => c.effectKey === 'cruella_bought_and_paid_for') &&
        player.power >= 3
      ) {
        const maxVal = Math.max(...toks.map((t) => t.value));
        score += 24 + (maxVal === 22 ? 14 : 6);
      }
      if (hasNannyAtLocation(loc) && loc.allies.length + loc.items.length > 0) {
        score -= 3;
      }
    }

    // Oogie Boogie: value Impostors + allies + moving onto Jack/Heroes when vanquish ready
    if (player.villainId === 'oogie_boogie') {
      const jackInPlay = isOogieJackInPlay(player);
      if (jackInPlay && hasValidVanquish(player) && actions.some((a) => a.type === 'vanquish')) {
        score += 65;
      }
      if (
        !jackInPlay &&
        player.hand.some((c) => c.effectKey === 'oogie_impostor' && canPlayCard(player, c).ok) &&
        actions.some((a) => a.type === 'play_card')
      ) {
        score += 18;
      }
    }

    for (const a of actions) {
      switch (a.type) {
        case 'gain_power':
          score += (a.amount ?? 1) * (player.villainId === 'prince_john' ? 4.4 : 2.2);
          if (player.power <= 2) score += 2;
          break;
        case 'play_card': {
          const playable = player.hand.filter((c) => canPlayCard(player, c).ok);
          score += playable.length > 0 ? 5.5 : 1.0;
          if (
            player.villainId === 'queen_of_hearts' &&
            playable.some((c) => c.effectKey === 'take_the_shot')
          ) {
            score += 30;
          }
          if (
            player.villainId === 'maleficent' &&
            playable.some((c) => c.type === 'curse')
          ) {
            score += 6;
          }
          if (player.villainId === 'captain_hook') {
            if (playable.some((c) => c.effectKey === 'never_land_map') && player.locations[3]?.locked) {
              score += 14;
            }
            if (
              playable.some((c) => c.effectKey === 'worthy_opponent') &&
              !player.locations.some((l) => l.heroes.some((h) => h.effectKey === 'peter_pan_target'))
            ) {
              score += 11;
            }
            if (
              playable.some(
                (c) =>
                  c.effectKey === 'grant_action_move_hero' ||
                  c.effectKey === 'grant_action_vanquish'
              )
            ) {
              score += 7;
            }
          }
          if (
            player.villainId === 'prince_john' &&
            playable.some((c) => c.effectKey === 'beautiful_lovely_taxes')
          ) {
            const heroCount = player.locations.reduce((s, l) => s + l.heroes.length, 0);
            score += heroCount * 2.5;
          }
          if (player.villainId === 'jafar') {
            if (playable.some((c) => c.effectKey === 'scarab_pendant') && player.locations[3]?.locked) {
              score += 18;
            }
            if (playable.some((c) => c.effectKey === 'magic_lamp')) {
              score += 22;
            }
            if (
              playable.some((c) => c.effectKey === 'hypnotize_hero') &&
              getHypnotizableHeroes(player).some((t) => t.hero.defId === 'jf_f_genie')
            ) {
              score += 32;
            }
            if (
              playable.some((c) => c.effectKey === 'a_snake_am_i') &&
              loc.heroes.some((h) => canTargetHeroForVanquish(player, h) && getHeroEffectiveStrength(loc, h, player) <= 4)
            ) {
              score += 10;
            }
          }
          if (player.villainId === 'ursula') {
            if (playable.some((c) => c.defId === 'ur_crown' || c.defId === 'ur_trident')) {
              score += 20;
            }
            if (playable.some((c) => isBindingContractCard(c))) {
              score += 14;
            }
            if (playable.some((c) => c.effectKey === 'whirlpool' || c.effectKey === 'poor_unfortunate_souls')) {
              score += 12;
            }
          }
          if (player.villainId === 'hades') {
            if (playable.some((c) => c.type === 'titan')) score += 20;
            if (playable.some((c) => c.effectKey === 'planets_align') && getTrappedTitans(player).length > 0) {
              score += 22;
            }
            if (
              playable.some((c) => c.effectKey === 'get_ready_rumble') &&
              getUntrappedMovableTitans(player).some((t) => t.locIdx < 3)
            ) {
              score += 18;
            }
          }
          if (player.villainId === 'evil_queen') {
            const biteTargets = getTakeABiteEligibleHeroes(player);
            if (
              playable.some((c) => c.effectKey === 'take_a_bite') &&
              biteTargets.some((t) => t.hero.effectKey === 'snow_white_hero')
            ) {
              score += 65; // Winning move!
            } else if (playable.some((c) => c.effectKey === 'take_a_bite') && biteTargets.length > 0) {
              score += 24;
            }
            const playedSet = new Set((player.playedIngredients ?? []).map((c) => c.defId));
            if (playable.some((c) => c.type === 'ingredient' && !playedSet.has(c.defId))) {
              score += 22;
            }
            if (playable.some((c) => c.effectKey === 'magic_mirror')) {
              score += 20;
            }
          }
          if (player.villainId === 'dr_facilier') {
            if (
              playable.some((c) => c.effectKey === 'the_cards_will_tell') &&
              controlsTalisman(player) &&
              isRuleNewOrleansInFortunePile(player)
            ) {
              score += 55; // Potential winning turn!
            }
            if (playable.some((c) => c.effectKey === 'talisman_item')) {
              score += 30;
            }
            if (playable.some((c) => c.effectKey === 'rule_new_orleans')) {
              score += 32;
            }
            if (playable.some((c) => c.effectKey === 'illusion_powder')) {
              score += 18;
            }
          }
          if (player.villainId === 'ratigan') {
            if (
              (player.ratiganObjective ?? 'superior_mind') === 'superior_mind' &&
              playable.some((c) => c.effectKey === 'robot_queen')
            ) {
              score += 55;
            }
            if (playable.some((c) => c.effectKey === 'tools_discount')) score += 28;
            if (playable.some((c) => c.effectKey === 'airship_activate')) score += 30;
            if (playable.some((c) => c.effectKey === 'gears_discount')) score += 16;
            if (playable.some((c) => c.effectKey === 'fidget_find_flaversham')) score += 20;
            if (
              (player.ratiganObjective ?? 'superior_mind') === 'the_rat' &&
              hasRatiganBasilInRealm(player) &&
              playable.some((c) => c.effectKey === 'felicia_penalty' || c.effectKey === 'uniform_attach')
            ) {
              score += 30;
            }
          }
          if (player.villainId === 'cruella') {
            if (playable.some((c) => c.effectKey === 'cruella_bought_and_paid_for') && !hasPongoAtLocation(loc) && (loc.puppyTokens?.length ?? 0) > 0) {
              score += 34;
            }
            if (playable.some((c) => c.effectKey === 'cruella_jasper' || c.effectKey === 'cruella_horace')) {
              score += 24;
            }
            if (playable.some((c) => c.effectKey === 'cruella_here_puppies' || c.effectKey === 'cruella_flashlight')) {
              score += 20;
            }
          }
          if (player.villainId === 'mother_gothel') {
            const rIdx = getRapunzelLocationIndex(player);
            if (playable.some((c) => c.effectKey === 'gothel_love_most') && idx === rIdx) {
              score += 42;
            }
            if (playable.some((c) => c.effectKey === 'gothel_crown') && loc.heroes.length > 0) {
              score += 26;
            }
            if (playable.some((c) => c.effectKey === 'gothel_hair_brush')) {
              score += idx === rIdx ? 38 : 16;
            }
            if (playable.some((c) => c.effectKey === 'gothel_mother_knows') && rIdx >= 2) {
              score += 28;
            }
            if (playable.some((c) => c.effectKey === 'gothel_misdirection') && rIdx === 3) {
              score += 26;
            }
            if (playable.some((c) => c.effectKey === 'gothel_let_down_hair')) {
              score += 24;
            }
            if (playable.some((c) => c.effectKey === 'gothel_bad_guy') && rIdx >= 2 && getMotherGothelTrust(player) >= 1) {
              score += 30;
            }
            if (playable.some((c) => c.effectKey === 'gothel_revenge') && loc.heroes.some((h) => h.effectKey !== 'gothel_rapunzel')) {
              score += 26;
            }
          }
          if (player.villainId === 'pete') {
            const g = loc.peteGoal;
            if (g && !g.completed) {
              score += 15;
              if (g.id === 'power_play' && player.power >= 6) score += 40;
              if (g.id === 'win_big' && playable.some((c) => c.effectKey === 'pete_play_a_game')) score += 35;
              if (g.id === 'round_up') score += 20;
              if (g.id === 'strike_it_rich') score += 20;
              if (g.id === 'rule_the_realm' && loc.heroes.length > 0) score += 18;
            }
          }
          if (player.villainId === 'madam_mim') {
            const activeMerlins = new Set(
              player.locations.flatMap((l) =>
                l.heroes.filter((h) => h.isMerlinTransformation).map((h) => h.defId)
              )
            );
            if (playable.some((c) => c.effectKey === 'mim_ill_make_the_rules') && activeMerlins.size > 0) {
              score += 48;
            }
            if (
              playable.some(
                (c) =>
                  c.isMimTransformation &&
                  (c.mimTargetMerlinDefIds ?? []).some((id) => activeMerlins.has(id))
              )
            ) {
              score += 40;
            }
            if (playable.some((c) => c.effectKey === 'mim_battle_of_wits')) {
              score += 18;
            }
            if (playable.some((c) => c.effectKey === 'mim_magnificent') && player.villainDiscard.length >= 4) {
              score += 16;
            }
          }
          if (player.villainId === 'gaston') {
            const belleInPlay = hasBelleInPlay(player);
            const remObs = getGastonRemainingObstacles(player);
            if (!belleInPlay && remObs > 0) {
              if (playable.some((c) => c.effectKey === 'gaston_get_out')) score += 52;
              if (playable.some((c) => c.effectKey === 'gaston_come_into_light')) score += 42;
              if (playable.some((c) => c.effectKey === 'gaston_temper')) score += 30;
              if (playable.some((c) => c.effectKey === 'gaston_take_me_instead')) score += 26;
            }
            if (
              playable.some((c) => c.effectKey === 'gaston_hunters_instinct') &&
              getGastonHuntersInstinctHeroes(player).length > 0
            ) {
              score += belleInPlay ? 62 : 34;
            }
            if (playable.some((c) => c.effectKey === 'gaston_show_me_beast')) {
              const beastInPlay = player.locations.some((l) =>
                l.heroes.some((h) => h.effectKey === 'gaston_beast')
              );
              score += beastInPlay && !belleInPlay ? 36 : 18;
            }
            if (playable.some((c) => c.effectKey === 'gaston_swoon') && remObs < 8) {
              score += player.power < 4 || player.hand.length <= 2 ? 28 : 14;
            }
            if (playable.some((c) => c.effectKey === 'gaston_intimidating')) score += 20;
            if (playable.some((c) => c.effectKey === 'gaston_wolves' || c.effectKey === 'gaston_lefou')) {
              score += 16;
            }
          }
          if (player.villainId === 'horned_king') {
            const cState = player.cauldronState ?? 'unclaimed';
            const henWen = hasHenWenInPlay(player);
            if (!henWen) {
              if (cState === 'unclaimed' && playable.some((c) => c.effectKey === 'hk_show_me_cauldron')) score += 62;
              if (cState === 'cauldron' && playable.some((c) => c.effectKey === 'hk_our_hour')) score += 54;
              if (playable.some((c) => c.effectKey === 'hk_visions')) score += 26;
              if (playable.some((c) => c.effectKey === 'hk_captured')) score += 22;
              if (
                playable.some((c) => c.effectKey === 'hk_pig_keeper') &&
                (cState === 'unclaimed' || getHornedKingStr1Heroes(player).length > 0)
              ) {
                score += 36;
              }
            }
            if (playable.some((c) => c.effectKey === 'hk_ancient_soldiers')) score += 34;
            if (cState === 'power' && playable.some((c) => c.effectKey === 'hk_cauldron_born')) score += 48;
            if (playable.some((c) => c.effectKey === 'hk_henchmen' || c.effectKey === 'hk_gwythaints')) {
              score += 14;
            }
          }
          if (player.villainId === 'lady_tremaine') {
            if (playable.some((c) => c.effectKey === 'lt_invitation')) score += 66;
            if (playable.some((c) => c.effectKey === 'lt_wedding_bells')) score += 52;
            if (playable.some((c) => c.effectKey === 'lt_ball_gown_anastasia' || c.effectKey === 'lt_ball_gown_drizella')) score += 60;
            if (playable.some((c) => c.effectKey === 'lt_anastasia' || c.effectKey === 'lt_drizella')) score += 42;
            if (playable.some((c) => c.effectKey === 'lt_cane') && countLtGlassSlippersInPlay(player) > 0) score += 50;
            if (playable.some((c) => c.effectKey === 'lt_lucifer' || c.effectKey === 'lt_the_key' || c.effectKey === 'lt_trapped')) score += 28;
          }
          if (player.villainId === 'lotso') {
            if (playable.some((c) => c.effectKey === 'lotso_original_factory')) score += 62;
            if (playable.some((c) => c.effectKey === 'lotso_welcome_sunnyside')) score += 48;
            if (playable.some((c) => c.effectKey === 'lotso_locked_up')) score += 36;
            if (playable.some((c) => c.effectKey === 'lotso_big_baby' || c.effectKey === 'lotso_stretch')) score += 32;
            if (playable.some((c) => c.effectKey === 'lotso_not_age_appropriate' || c.effectKey === 'lotso_new_toys')) score += 28;
          }
          if (player.villainId === 'syndrome') {
            if (playable.some((c) => c.effectKey === 'syn_remote')) score += 64;
            if (playable.some((c) => c.effectKey === 'syn_major_modifications')) score += 44;
            if (playable.some((c) => c.effectKey === 'syn_zero_point_energy' || c.effectKey === 'syn_containment_unit') && player.locations.some((l) => l.heroes.length > 0)) {
              score += 36;
            }
            if (playable.some((c) => c.effectKey === 'syn_identification_please' || c.effectKey === 'syn_guards' || c.effectKey === 'syn_velocipod_patrol')) {
              score += 24;
            }
            if (playable.some((c) => c.effectKey === 'syn_security')) score += 22;
          }
          if (player.villainId === 'oogie_boogie') {
            if (playable.some((c) => c.effectKey === 'oogie_impostor')) {
              score += isOogieJackInPlay(player) ? 34 : 52;
            }
            if (playable.some((c) => c.effectKey === 'oogie_bagged_him')) score += 46;
            if (playable.some((c) => c.effectKey === 'oogie_what_have_we_here')) score += 44;
            if (playable.some((c) => c.effectKey === 'oogie_making_christmastime')) score += 32;
            if (playable.some((c) => c.effectKey === 'oogie_lock' || c.effectKey === 'oogie_shock' || c.effectKey === 'oogie_barrel')) {
              score += 28;
            }
          }
          break;
        }
        case 'brew_poison': {
          if (canBrewPoison(player)) {
            const curPoison = player.poison ?? 0;
            if (hasSnowWhiteInRealm(player) && curPoison < 7) score += 24;
            else if (curPoison < 4) score += 16;
            else if (curPoison < 6) score += 8;
          }
          break;
        }
        case 'fate':
          score += (cunning ? 4.5 : 3.0) * diffProfile.fateAggression;
          if (oppProgress.readyToWin || oppProgress.current / oppProgress.target >= 0.65) {
            score += (cunning ? 10 : 5) * diffProfile.fateAggression;
          }
          break;
        case 'vanquish':
          if (hasValidVanquish(player)) {
            score += 7.5;
            if (
              player.villainId === 'captain_hook' &&
              player.locations[0].heroes.some((h) => h.effectKey === 'peter_pan_target')
            ) {
              score += 50; // Winning move!
            }
            if (
              player.villainId === 'prince_john' &&
              player.locations.some((l) =>
                l.heroes.some(
                  (h) =>
                    h.effectKey === 'robin_tax_drain' ||
                    h.effectKey === 'block_effects' ||
                    (h.storedPower ?? 0) > 0
                )
              )
            ) {
              score += 12;
            }
            if (
              player.villainId === 'jafar' &&
              player.locations.some((l) =>
                l.heroes.some(
                  (h) =>
                    h.effectKey === 'carpet_must_defeat_first' ||
                    (h.stolenItems?.length ?? 0) > 0
                )
              )
            ) {
              score += 14;
            }
            if (
              player.villainId === 'hades' &&
              player.locations.some((l) =>
                l.heroes.some(
                  (h) =>
                    h.effectKey === 'hercules_block_titans' ||
                    h.effectKey === 'zeus_trap_titan'
                )
              )
            ) {
              score += 16;
            }
            if (
              player.villainId === 'dr_facilier' &&
              player.locations.some((l) =>
                l.heroes.some(
                  (h) =>
                    (h.stolenItems ?? []).some((it) => it.defId === 'df_talisman') ||
                    h.effectKey === 'tiana_cost_plus_one' ||
                    h.effectKey === 'mama_odie_limit_fortune'
                )
              )
            ) {
              score += 22;
            }
            if (
              player.villainId === 'ratigan' &&
              player.locations.some((l) =>
                l.heroes.some(
                  (h) =>
                    h.effectKey === 'mouse_queen_block' ||
                    ((player.ratiganObjective ?? 'superior_mind') === 'the_rat' &&
                      h.effectKey === 'basil_discard_item')
                )
              )
            ) {
              score += (player.ratiganObjective ?? 'superior_mind') === 'the_rat' ? 50 : 28;
            }
            if (player.villainId === 'scar') {
              const hasMufasa = player.locations.some((l) =>
                l.heroes.some((h) => h.effectKey === 'mufasa_succession')
              );
              const hasRafiki = player.locations.some((l) =>
                l.heroes.some((h) => h.effectKey === 'rafiki_must_defeat_first')
              );
              if (hasMufasa) score += 45;
              else if (hasRafiki) score += 32;
              else if (isMufasaInSuccession(player)) score += 35;
              else score += 14;
            }
            if (player.villainId === 'yzma') {
              const kuzcoLoc = player.locations.findIndex((l) =>
                l.heroes.some((h) => h.effectKey === 'yzma_kuzco')
              );
              const kronk = findKronkInPlayer(player);
              if (kuzcoLoc >= 0 && kronk.zone === 'ally' && kronk.locIdx === kuzcoLoc) score += 55;
              else if (kronk.zone === 'hero') score += 30;
              else if (hasTipoOrChacaInRealm(player)) score += 26;
              else score += 12;
            }
            if (player.villainId === 'mother_gothel') {
              const rIdx = getRapunzelLocationIndex(player);
              const hasFlynn = player.locations.some((l) =>
                l.heroes.some((h) => h.effectKey === 'gothel_flynn')
              );
              const hasPascal = player.locations.some((l) => hasPascalAtLocation(l));
              if (hasFlynn) score += 38;
              else if (hasPascal) score += 26;
              else if (rIdx > 0) score += 28;
              else score += 10;
            }
            if (player.villainId === 'madam_mim') {
              score += 65; // Defeating any Merlin Transformation advances Madam Mim directly toward victory!
            }
            if (player.villainId === 'syndrome') {
              if (player.omnidroidStage === 'vx8' || player.omnidroidStage === 'vx9') {
                score += 48;
              } else if (player.omnidroidStage === 'destroyed') {
                score += 55;
              } else {
                score += 22;
              }
            }
            if (player.villainId === 'oogie_boogie') {
              if (isOogieJackInPlay(player)) score += 60;
              else score += 22;
            }
          }
          break;
        case 'move_hero': {
          const panLoc = player.locations.findIndex((l) =>
            l.heroes.some((h) => h.effectKey === 'peter_pan_target')
          );
          const hasContractedHero =
            player.villainId === 'ursula' &&
            player.locations.some(
              (l) => !l.locked && l.heroes.some((h) => (h.bindingContracts?.length ?? 0) > 0)
            );
          if (player.villainId === 'captain_hook' && panLoc > 0) {
            score += 16;
          } else if (hasContractedHero) {
            score += 18;
          } else if (player.locations.some((l) => l.heroes.length > 0)) {
            score += 2;
          }
          break;
        }
        case 'activate': {
          const act = getActivatableCards(player);
          if (act.length > 0) {
            score +=
              player.villainId === 'queen_of_hearts'
                ? 8
                : player.villainId === 'jafar' ||
                    player.villainId === 'ursula' ||
                    player.villainId === 'evil_queen' ||
                    player.villainId === 'ratigan' ||
                    player.villainId === 'cruella' ||
                    player.villainId === 'horned_king' ||
                    player.villainId === 'syndrome'
                  ? player.villainId === 'horned_king' && player.cauldronState === 'cauldron'
                    ? 45
                    : player.villainId === 'syndrome' &&
                        player.omnidroidStage === 'v10' &&
                        player.omnidroidLocationIndex === idx &&
                        loc.items.some((it) => it.effectKey === 'syn_remote')
                      ? 70
                      : 12
                  : 5;
          }
          break;
        }
        case 'move_item_ally': {
          if (
            player.villainId === 'jafar' &&
            player.locations.some((l, i) => i > 0 && l.items.some((it) => it.defId === 'jf_lamp'))
          ) {
            score += 16;
          } else if (
            player.villainId === 'ursula' &&
            player.locations.some(
              (l, i) =>
                !l.locked &&
                i > 0 &&
                l.items.some((it) => it.defId === 'ur_trident' || it.defId === 'ur_crown')
            )
          ) {
            score += 18;
          } else if (
            player.villainId === 'hades' &&
            getUntrappedMovableTitans(player).some((t) => t.locIdx < 3)
          ) {
            score += 22;
          } else if (
            player.villainId === 'ratigan' &&
            (player.ratiganObjective ?? 'superior_mind') === 'superior_mind' &&
            player.locations.some((l, i) => i < 3 && l.items.some((it) => it.defId === 'rt_robot_queen'))
          ) {
            score += 24;
          } else if (player.villainId === 'yzma') {
            const kuzcoLoc = player.locations.findIndex((l) =>
              l.heroes.some((h) => h.effectKey === 'yzma_kuzco')
            );
            const kronk = findKronkInPlayer(player);
            if (kronk.zone === 'ally' && kronk.locIdx !== undefined && kuzcoLoc >= 0 && kronk.locIdx !== kuzcoLoc && Math.abs(kronk.locIdx - kuzcoLoc) === 1) {
              score += 26;
            } else if (player.locations.some((l) => l.allies.length > 0)) {
              score += 1.5;
            }
          } else if (player.villainId === 'cruella') {
            const hasRoadster = player.locations.some((l) => l.items.some((it) => it.effectKey === 'cruella_roadster'));
            const hasUsefulPuppyMove = hasRoadster && player.locations.some((l) => (l.puppyTokens?.length ?? 0) > 0 && hasPongoAtLocation(l));
            if (hasUsefulPuppyMove) score += 16;
            else if (player.locations.some((l) => l.allies.length > 0 || l.items.some((it) => it.effectKey === 'cruella_roadster'))) {
              score += 4;
            }
          } else if (player.villainId === 'mother_gothel') {
            const rIdx = getRapunzelLocationIndex(player);
            const misplacedBrush = player.locations.some(
              (l, li) => !l.locked && li !== rIdx && l.items.some((it) => it.effectKey === 'gothel_hair_brush')
            );
            if (misplacedBrush && rIdx >= 0) score += 24;
            else if (player.locations.some((l) => l.allies.length > 0)) score += 5;
          } else if (player.villainId === 'madam_mim') {
            const hasPairApart = player.locations.some((l, li) =>
              l.allies.some(
                (a) =>
                  a.isMimTransformation &&
                  player.locations.some(
                    (ol, oli) =>
                      oli !== li &&
                      ol.heroes.some(
                        (h) =>
                          h.isMerlinTransformation &&
                          (a.mimTargetMerlinDefIds ?? []).includes(h.defId)
                      )
                  )
              )
            );
            if (hasPairApart) score += 32;
            else if (player.locations.some((l) => l.allies.length > 0)) score += 4;
          } else if (
            player.villainId === 'syndrome' &&
            isSyndromeOmnidroidActiveOnVillainSide(player) &&
            player.omnidroidLocationIndex !== undefined &&
            !hasFrozoneAtLocation(player.locations[player.omnidroidLocationIndex])
          ) {
            score += 18;
          } else if (player.locations.some((l) => l.allies.length > 0)) {
            score += 1.5;
          }
          break;
        }
        case 'discard': {
          const hasUnplayable = player.hand.every((c) => !canPlayCard(player, c).ok);
          const hasDiscardable = player.hand.some(
            (c) => c.type !== 'cheat' && getWikiCardDiscardPriority(player, c, state.difficulty) > 3
          );
          if (hasUnplayable) score += 3.5 * diffProfile.discardAggression;
          else if (hasDiscardable) score += 2.8 * diffProfile.discardAggression;
          break;
        }
      }
    }

    score += getWikiLocationBonus(player, idx, state.difficulty);
    scoredLocs.push({ idx, score });
  });

  if (scoredLocs.length > 0) {
    scoredLocs.sort((a, b) => b.score - a.score);
    if (
      scoredLocs.length >= 2 &&
      shouldAiChooseSuboptimal(
        state.difficulty,
        state.rngSeed + state.turnNumber * 31 + player.playerIndex * 7
      )
    ) {
      return scoredLocs[1].idx;
    }
    return scoredLocs[0].idx;
  }

  return player.locations.findIndex(
    (l, idx) => !l.locked && idx !== player.currentLocation && canVillainMoveToLocation(player, idx)
  );
}

function chooseBestCardToPlay(
  player: PlayerState,
  difficulty: AiDifficulty = 'normal',
  seed = 0
): { card: CardInstance; targetLoc: number } | null {
  const playable = player.hand.filter((c) => canPlayCard(player, c).ok);
  if (playable.length === 0) return null;

  const unlockedIndices = player.locations
    .map((l, idx) => (!l.locked ? idx : -1))
    .filter((i) => i >= 0);

  const candidates: Array<{ card: CardInstance; targetLoc: number; score: number }> = [];

  for (const card of playable) {
    let score = 5;
    let targetLoc = unlockedIndices[0] ?? 0;

    if (card.effectKey === 'take_the_shot') {
      const { totalWicketStrength } = getWicketSummary(player);
      score = totalWicketStrength >= 5 ? 100 : 12;
    } else if (card.effectKey === 'never_land_map') {
      targetLoc = 0;
      score = player.locations[3]?.locked ? 42 : 8;
    } else if (card.effectKey === 'worthy_opponent') {
      const panExists = player.locations.some((l) =>
        l.heroes.some((h) => h.effectKey === 'peter_pan_target')
      );
      score = panExists ? 8 : 30;
    } else if (card.effectKey === 'grant_action_move_hero') {
      targetLoc = 1; // Skull Rock
      score = 24;
    } else if (card.effectKey === 'grant_action_vanquish') {
      targetLoc = 0; // Jolly Roger
      score = 22;
    } else if (card.effectKey === 'grant_action_gain_power_1') {
      targetLoc = 1;
      score = 16;
    } else if (card.effectKey === 'aye_aye_sir') {
      score = 15;
    } else if (card.effectKey === 'give_them_a_scare') {
      score = 14;
    } else if (card.type === 'curse') {
      const validCurseLocs = unlockedIndices.filter(
        (idx) =>
          !isLocationBlockedForCurse(player.locations[idx]) &&
          player.power >= getEffectiveCardCostAtLocation(player, card, idx)
      );
      if (validCurseLocs.length === 0) continue;
      const uncursedLocs = validCurseLocs.filter((idx) => player.locations[idx].curses.length === 0);
      const pool = uncursedLocs.length > 0 ? uncursedLocs : validCurseLocs;
      if (card.effectKey === 'curse_green_fire') {
        targetLoc =
          pool.find((idx) => idx !== player.currentLocation && idx !== 2) ??
          pool.find((idx) => idx !== player.currentLocation) ??
          pool[0];
      } else if (card.effectKey === 'curse_dreamless_sleep') {
        targetLoc =
          pool.find((idx) => player.locations[idx].heroes.length > 0) ?? pool[0];
      } else {
        targetLoc =
          pool.find((idx) => player.locations[idx].heroes.length === 0) ?? pool[0];
      }
      score = uncursedLocs.length > 0 ? 27 : 3;
    } else if (card.effectKey === 'raven_premove') {
      const noDreamless = unlockedIndices.find(
        (idx) => !player.locations[idx].curses.some((c) => c.effectKey === 'curse_dreamless_sleep')
      );
      targetLoc = noDreamless ?? unlockedIndices[0] ?? 0;
      score = 29;
    } else if (card.effectKey === 'staff_discount') {
      targetLoc = 2; // El Bosque (+3 Power + 2 Play Card)
      score = 22;
    } else if (card.effectKey === 'spinning_wheel_bounty') {
      const heroLoc = unlockedIndices.find((idx) => player.locations[idx].heroes.length > 0);
      targetLoc = heroLoc ?? 3;
      score = 17;
    } else if (card.effectKey === 'dragon_form') {
      const hasTarget = player.locations.some((l) =>
        l.heroes.some((h) => !isHeroProtectedByDisguise(h) && getHeroEffectiveStrength(l, h, player) <= 3)
      );
      score = hasTarget ? 25 : 12;
    } else if (card.effectKey === 'vanish_stay') {
      const hasGreenFire = player.locations.some((l) =>
        l.curses.some((c) => c.effectKey === 'curse_green_fire')
      );
      score = player.currentLocation === 2 || hasGreenFire ? 19 : 11;
    } else if (card.effectKey === 'toggle_wicket') {
      const neededIdx = player.locations.findIndex(
        (l) => !l.locked && !l.allies.some((a) => a.effectKey === 'toggle_wicket')
      );
      if (neededIdx >= 0) {
        targetLoc = neededIdx;
        score = 24;
      } else {
        score = 8;
      }
    } else if (card.effectKey === 'beautiful_lovely_taxes') {
      const heroCount = player.locations.reduce((s, l) => s + l.heroes.length, 0);
      score = heroCount > 0 ? 14 + heroCount * 5 : 2;
    } else if (card.effectKey === 'crown_discount') {
      targetLoc = 3; // The Jail is a favorite stop for Prince John
      score = 22;
    } else if (card.effectKey === 'warrant_tax') {
      const bestWarrantIdx = [1, 2, 0, 3].find(
        (i) => !player.locations[i].locked && player.locations[i].heroes.length === 0
      );
      targetLoc = bestWarrantIdx ?? 1;
      score = 19;
    } else if (card.effectKey === 'imprison_hero') {
      score = 20;
    } else if (card.effectKey === 'intimidation_vanquish') {
      score = 24;
    } else if (card.effectKey === 'set_a_trap') {
      score = 19;
    } else if (card.attachToAlly) {
      score = 17;
    } else if (card.type === 'ally') {
      if (player.villainId === 'captain_hook') {
        if (card.effectKey === 'smee_jolly_roger') {
          targetLoc = 0;
          score = 22;
        } else if (card.effectKey === 'mr_starkey_move_hero') {
          const panLoc = player.locations.findIndex(
            (l, i) => i > 0 && !l.locked && l.heroes.some((h) => h.effectKey === 'peter_pan_target')
          );
          targetLoc = panLoc >= 0 ? panLoc : 0;
          score = panLoc >= 0 ? 28 : 16;
        } else if (card.effectKey === 'boarding_party_adjacent') {
          targetLoc = 1;
          score = 19;
        } else {
          targetLoc = 0;
          score = 16 + (card.strength ?? 0);
        }
      } else if (player.villainId === 'maleficent') {
        // Avoid breaking Dreamless Sleep by playing an Ally on it!
        const safeLocs = unlockedIndices.filter(
          (idx) => !player.locations[idx].curses.some((c) => c.effectKey === 'curse_dreamless_sleep')
        );
        const allyPool = safeLocs.length > 0 ? safeLocs : unlockedIndices;
        const heroSafeLoc = allyPool.find((idx) => player.locations[idx].heroes.length > 0);
        targetLoc = heroSafeLoc ?? allyPool[allyPool.length - 1] ?? 0;
        score = safeLocs.length > 0 ? 13 + (card.strength ?? 0) : 3;
      } else if (card.effectKey === 'sir_hiss_uncover') {
        const coveredLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
        targetLoc = coveredLoc >= 0 ? coveredLoc : 1;
        score = 17;
      } else if (card.effectKey === 'sheriff_premove') {
        const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
        targetLoc = heroLoc >= 0 ? heroLoc : 2;
        score = 20;
      } else if (player.villainId === 'torta_evil_twin') {
        const validAllyLocs = unlockedIndices.filter((idx) =>
          canNewVillainPlayCardAtLocation(player, card, idx)
        );
        if (validAllyLocs.length === 0) continue;
        const heroLoc = validAllyLocs.find((idx) =>
          player.locations[idx].heroes.some((h) => h.defId !== 'tet_f_torta_bebe' && h.defId !== 'tet_f_torta')
        );
        const lauraRobots = player.locations[0]?.allies.length ?? 0;
        if (heroLoc !== undefined && (player.tetSweetHeroesVanquished ?? 0) < 3) {
          targetLoc = heroLoc;
          score = 22 + (card.strength ?? 0);
        } else if (validAllyLocs.includes(0) && lauraRobots < 3) {
          targetLoc = 0;
          score = 24 + (card.strength ?? 0);
        } else {
          targetLoc = validAllyLocs[0];
          score = 16 + (card.strength ?? 0);
        }
      } else {
        const validAllyLocs = unlockedIndices.filter((idx) =>
          canNewVillainPlayCardAtLocation(player, card, idx)
        );
        if (validAllyLocs.length === 0) continue;
        const heroLoc = validAllyLocs.find((idx) => player.locations[idx].heroes.length > 0);
        targetLoc = heroLoc !== undefined ? heroLoc : validAllyLocs[validAllyLocs.length - 1] ?? 0;
        score = 11 + (card.strength ?? 0);
      }
    } else if (card.defId === 'tet_its_a_trap') {
      const hasTorta = player.locations.some((l) => l.heroes.some((h) => h.defId === 'tet_f_torta'));
      score = hasTorta ? 45 : 22;
    } else if (card.defId === 'tet_force_field') {
      const heroLoc = unlockedIndices.find((idx) => player.locations[idx].heroes.length > 0);
      targetLoc = heroLoc ?? 0;
      score = 26;
    } else if (card.defId === 'tet_mass_production') {
      targetLoc = unlockedIndices.includes(2) ? 2 : unlockedIndices[0] ?? 0;
      score = 23;
    } else if (card.defId === 'tet_artificial_bridge') {
      score = (player.locations[0]?.allies.length ?? 0) < 3 ? 25 : 10;
    } else if (
      card.defId === 'tet_forced_teleportation' ||
      card.defId === 'tet_no_one_will_notice' ||
      card.defId === 'tet_torta_bebe_cries' ||
      card.defId === 'tet_guardians_reinforcements'
    ) {
      score = 18;
    } else if (
      card.effectKey === 'royal_taxes' ||
      card.effectKey === 'gain_power_3' ||
      card.effectKey === 'gain_power_2_draw_1' ||
      card.effectKey === 'flamingo_rally'
    ) {
      score = 18;
    } else if (card.effectKey === 'off_with_heads') {
      const hIdx = player.locations.findIndex((l) =>
        l.heroes.some((h) => getHeroEffectiveStrength(l, h, player) <= 4)
      );
      if (hIdx >= 0) {
        targetLoc = hIdx;
        score = 20;
      }
    } else if (card.effectKey === 'scarab_pendant') {
      targetLoc = 1;
      score = player.locations[3]?.locked ? 48 : 16;
    } else if (card.effectKey === 'magic_lamp') {
      targetLoc = 3; // Cave of Wonders ONLY
      score = 45;
    } else if (card.effectKey === 'hypnotize_hero') {
      const targets = getHypnotizableHeroes(player);
      const genie = targets.find((t) => t.hero.defId === 'jf_f_genie');
      score = genie ? 60 : targets.length > 0 ? 18 : 2;
    } else if (card.effectKey === 'a_snake_am_i') {
      score = 22;
    } else if (card.effectKey === 'scrying_reveal') {
      score = 24;
    } else if (card.effectKey === 'necessary_sacrifice') {
      const targets = getNecessarySacrificeTargets(player).filter(
        (t) => t.card.defId !== 'jf_lamp' && t.card.defId !== 'jf_scarab' && t.card.defId !== 'jf_f_genie'
      );
      score = targets.length > 0 && player.power < 6 ? 19 : 3;
    } else if (card.effectKey === 'sorcerous_power') {
      score = 13;
    } else if (card.effectKey === 'giant_hourglass_activate') {
      const genieLoc = player.locations.findIndex((l) =>
        l.heroes.some((h) => h.defId === 'jf_f_genie')
      );
      targetLoc = genieLoc >= 0 ? genieLoc : player.locations[3].locked ? 2 : 3;
      score = 23;
    } else if (card.effectKey === 'snake_staff_activate') {
      targetLoc = 0;
      score = 18;
    } else if (card.effectKey === 'iago_activate') {
      const lampLoc = player.locations.findIndex((l) => l.items.some((i) => i.defId === 'jf_lamp'));
      targetLoc = lampLoc >= 0 ? lampLoc : player.locations[3].locked ? 2 : 3;
      score = 25;
    } else if (card.effectKey === 'ursula_crown_activate') {
      targetLoc = !player.locations[0].locked ? 0 : unlockedIndices[0] ?? 1;
      score = !player.locations[0].locked ? 48 : 34;
    } else if (card.effectKey === 'ursula_trident') {
      // Play Trident at an unlocked location adjacent to Lair (loc 1) or Shore (loc 2) so Triton is easy to move
      targetLoc = unlockedIndices.includes(1) ? 1 : unlockedIndices[0] ?? 1;
      score = 44;
    } else if (card.effectKey === 'ursula_cauldron_activate') {
      targetLoc = unlockedIndices.includes(1) ? 1 : unlockedIndices[0] ?? 1;
      score = 24;
    } else if (isBindingContractCard(card)) {
      const eligible = getBindingContractEligibleHeroes(player, card);
      const canHitTriton = eligible.some((e) => e.hero.defId === 'ur_f_triton');
      const canHitAriel = eligible.some((e) => e.hero.defId === 'ur_f_ariel');
      score = canHitTriton ? 50 : canHitAriel ? 42 : 34;
    } else if (card.effectKey === 'whirlpool') {
      const targets = getWhirlpoolEligibleHeroes(player);
      const canDefeat = targets.some((t) =>
        (t.hero.bindingContracts ?? []).some((c) => {
          const dest = getBindingContractTargetLocIdx(c);
          return dest !== null && !player.locations[dest].locked && dest !== t.locIdx;
        })
      );
      score = canDefeat ? 46 : 11;
    } else if (card.effectKey === 'poor_unfortunate_souls') {
      const hasContracted = player.locations.some(
        (l) => !l.locked && l.heroes.some((h) => (h.bindingContracts?.length ?? 0) > 0)
      );
      score = hasContracted ? 36 : 9;
    } else if (card.effectKey === 'change_form') {
      const lairLocked = player.locations[0]?.locked;
      const hasWinItemOutside = player.locations.some(
        (l, idx) =>
          idx > 0 && l.items.some((i) => i.defId === 'ur_trident' || i.defId === 'ur_crown')
      );
      const hasCrownInHand = player.hand.some((c) => c.defId === 'ur_crown');
      score = lairLocked && (hasWinItemOutside || hasCrownInHand) ? 35 : 14;
    } else if (card.effectKey === 'grow_giant') {
      score = 25;
    } else if (card.effectKey === 'divination') {
      score = 23;
    } else if (card.effectKey === 'opportunist') {
      score = 21;
    } else if (card.type === 'titan') {
      targetLoc = 0; // Titans can ONLY be played to The Underworld
      score = 46;
    } else if (card.effectKey === 'planets_align') {
      const trapped = getTrappedTitans(player);
      const trappedAtOlympus = trapped.some((t) => t.locIdx === 3);
      score = trappedAtOlympus ? 52 : trapped.length > 0 ? 44 : 2;
    } else if (card.effectKey === 'get_ready_rumble') {
      const movable = getUntrappedMovableTitans(player).filter((t) => t.locIdx < 3);
      score = movable.length > 0 ? 42 : 4;
    } else if (card.effectKey === 'eye_of_fates') {
      score = 28;
    } else if (card.effectKey === 'i_rule') {
      const inDiscard = player.villainDiscard.filter(
        (c) => c.type === 'ally' || c.type === 'titan'
      ).length;
      score = inDiscard > 0 ? 12 + inDiscard * 5 : 3;
    } else if (card.effectKey === 'chariot_ride') {
      targetLoc = player.currentLocation >= 0 ? player.currentLocation : 1;
      score = 26;
    } else if (card.effectKey === 'mortality_potion') {
      const hasBigHero = player.locations.some((l) =>
        l.heroes.some(
          (h) =>
            h.effectKey === 'hercules_block_titans' ||
            h.effectKey === 'zeus_trap_titan' ||
            (h.strength ?? 0) >= 4
        )
      );
      score = hasBigHero ? 30 : 12;
    } else if (card.effectKey === 'achilles_heel') {
      const hasHero = player.locations.some((l) => l.heroes.length > 0);
      score = hasHero ? 22 : 2;
    } else if (card.effectKey === 'panic_discount') {
      targetLoc = 0;
      score = 24;
    } else if (card.effectKey === 'cerberus_adjacent') {
      targetLoc = 2; // Covers Thebes, The Gardens, and Mount Olympus!
      score = 22;
    } else if (card.effectKey === 'hydra_return_hand') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = heroLoc >= 0 ? heroLoc : 2;
      score = 21;
    } else if (card.effectKey === 'take_a_bite') {
      const biteTargets = getTakeABiteEligibleHeroes(player);
      if (biteTargets.some((t) => t.hero.effectKey === 'snow_white_hero')) {
        score = 100;
      } else if (biteTargets.some((t) => t.hero.effectKey === 'doc_must_defeat_first')) {
        score = 62;
      } else if (biteTargets.length > 0) {
        score = 38;
      } else {
        score = 1;
      }
    } else if (card.type === 'ingredient') {
      const playedSet = new Set((player.playedIngredients ?? []).map((c) => c.defId));
      const isNew = !playedSet.has(card.defId);
      score = isNew ? 44 : 18;
    } else if (card.effectKey === 'magic_mirror') {
      targetLoc = unlockedIndices.includes(1) ? 1 : unlockedIndices[0] ?? 0;
      score = 46;
    } else if (card.effectKey === 'throne_activate') {
      targetLoc = unlockedIndices.includes(0) ? 0 : unlockedIndices[0] ?? 0;
      score = 34;
    } else if (card.effectKey === 'black_magic') {
      const eligible = getBlackMagicEligibleCards(player);
      const playedSet = new Set((player.playedIngredients ?? []).map((c) => c.defId));
      const hasNewIng = eligible.some(
        (e) => e.card.type === 'ingredient' && !playedSet.has(e.card.defId)
      );
      score = hasNewIng ? 40 : eligible.length > 0 ? 24 : 2;
    } else if (card.effectKey === 'magic_tomes_activate') {
      targetLoc = unlockedIndices.includes(2) ? 2 : unlockedIndices[0] ?? 0;
      score = 28;
    } else if (card.effectKey === 'the_box_activate') {
      targetLoc = unlockedIndices.includes(1) ? 1 : unlockedIndices[0] ?? 0;
      score = 24;
    } else if (card.effectKey === 'huntsman_debuff_move') {
      const swLoc = player.locations.findIndex(
        (l) => !l.locked && l.heroes.some((h) => h.effectKey === 'snow_white_hero')
      );
      const docLoc = player.locations.findIndex(
        (l) => !l.locked && l.heroes.some((h) => h.effectKey === 'doc_must_defeat_first')
      );
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = swLoc >= 0 ? swLoc : docLoc >= 0 ? docLoc : heroLoc >= 0 ? heroLoc : 1;
      score = swLoc >= 0 || docLoc >= 0 ? 32 : 22;
    } else if (card.effectKey === 'thunderbolt') {
      const eligible = getThunderboltEligibleIngredients(player);
      score = eligible.length > 0 ? 22 : 1;
    } else if (card.effectKey === 'ill_fix_ya') {
      const curHasHero =
        player.currentLocation >= 0 &&
        (player.locations[player.currentLocation]?.heroes.length ?? 0) > 0;
      score = curHasHero ? 26 : 4;
    } else if (card.effectKey === 'talisman_item') {
      // Place Talisman at Emporio Vudú or Bayou away from Heroes
      const safeIdx = unlockedIndices.find((idx) => player.locations[idx].heroes.length === 0);
      targetLoc = safeIdx ?? 0;
      score = 54;
    } else if (card.effectKey === 'rule_new_orleans') {
      score = 52;
    } else if (card.effectKey === 'the_cards_will_tell') {
      const hasTalisman = controlsTalisman(player);
      const hasRule = isRuleNewOrleansInFortunePile(player);
      const fortuneSize = (player.fortunePile ?? []).length;
      const maskedCount = (player.fortunePile ?? []).filter(
        (c) => c.effectKey === 'masked_spirits'
      ).length;
      if (hasTalisman && hasRule) {
        score = maskedCount === 0 ? 105 : 74;
      } else if (fortuneSize > 0 && maskedCount > 0) {
        score = 20;
      } else {
        score = 9;
      }
    } else if (card.effectKey === 'friends_other_side') {
      score = (player.fortunePile ?? []).length >= 2 ? 26 : 18;
    } else if (card.effectKey === 'illusion_powder') {
      targetLoc = 0;
      score = 30;
    } else if (card.effectKey === 'cane_adjacent_action') {
      targetLoc = 1; // Central location (El Desfile) maximizes adjacent access
      score = 26;
    } else if (card.effectKey === 'frog_form_attach') {
      const hasBigHero = player.locations.some((l) =>
        l.heroes.some(
          (h) =>
            (h.stolenItems ?? []).some((it) => it.defId === 'df_talisman') ||
            getHeroEffectiveStrength(l, h, player) >= 3
        )
      );
      score = hasBigHero ? 32 : 20;
    } else if (card.effectKey === 'sleight_of_hand') {
      score = controlsTalisman(player) && isRuleNewOrleansInFortunePile(player) ? 34 : 24;
    } else if (card.effectKey === 'shadow_man_escort') {
      targetLoc = player.currentLocation >= 0 ? player.currentLocation : 0;
      score = 28;
    } else if (card.effectKey === 'lawrence_intercept') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = heroLoc >= 0 ? heroLoc : 1;
      score = 23;
    } else if (card.effectKey === 'voodoo_dolls_mirror') {
      targetLoc = 1;
      score = 19;
    } else if (card.effectKey === 'shadow_spirits_ally' || card.effectKey === 'masked_spirits') {
      const talismanHeroLoc = player.locations.findIndex((l) =>
        l.heroes.some((h) => (h.stolenItems ?? []).some((it) => it.defId === 'df_talisman'))
      );
      const priorityHeroLoc = player.locations.findIndex((l) =>
        l.heroes.some(
          (h) =>
            h.effectKey === 'tiana_cost_plus_one' || h.effectKey === 'mama_odie_limit_fortune'
        )
      );
      const anyHeroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc =
        talismanHeroLoc >= 0
          ? talismanHeroLoc
          : priorityHeroLoc >= 0
            ? priorityHeroLoc
            : anyHeroLoc >= 0
              ? anyHeroLoc
              : 0;
      score = 17 + (card.strength ?? 0);
    } else if (card.effectKey === 'robot_queen') {
      targetLoc = 0; // Secret Lair ONLY
      score = (player.ratiganObjective ?? 'superior_mind') === 'superior_mind' ? 68 : 10;
    } else if (card.effectKey === 'tools_discount') {
      targetLoc = 0;
      score = 46;
    } else if (card.effectKey === 'gears_discount') {
      targetLoc = 0;
      score = (player.ratiganObjective ?? 'superior_mind') === 'superior_mind' ? 32 : 12;
    } else if (card.effectKey === 'airship_activate') {
      const rqLoc = player.locations.findIndex((l) => l.items.some((i) => i.defId === 'rt_robot_queen'));
      targetLoc = rqLoc >= 0 ? rqLoc : 0;
      score = 48;
    } else if (card.effectKey === 'royal_robes') {
      const rqLoc = player.locations.findIndex((l) => l.items.some((i) => i.defId === 'rt_robot_queen'));
      targetLoc = rqLoc >= 0 ? rqLoc : 0;
      score = 34;
    } else if (card.effectKey === 'marvelous_trap') {
      const threatLoc = player.locations.findIndex((l) =>
        l.heroes.some(
          (h) =>
            h.effectKey === 'basil_discard_item' || h.effectKey === 'mouse_queen_block'
        )
      );
      targetLoc = threatLoc >= 0 ? threatLoc : 2;
      score = threatLoc >= 0 ? 36 : 24;
    } else if (card.effectKey === 'fidgets_list_activate') {
      targetLoc = 1;
      score = 22;
    } else if (card.effectKey === 'bell_activate') {
      targetLoc = 2;
      score = 20;
    } else if (card.effectKey === 'fidget_find_flaversham') {
      targetLoc = 0;
      score = 38;
    } else if (card.effectKey === 'felicia_penalty') {
      const basilLoc = player.locations.findIndex((l) =>
        l.heroes.some((h) => h.effectKey === 'basil_discard_item')
      );
      const mqLoc = player.locations.findIndex((l) =>
        l.heroes.some((h) => h.effectKey === 'mouse_queen_block')
      );
      const isRat = (player.ratiganObjective ?? 'superior_mind') === 'the_rat';
      targetLoc =
        isRat && basilLoc >= 0
          ? basilLoc
          : mqLoc >= 0
            ? mqLoc
            : basilLoc >= 0
              ? basilLoc
              : 0;
      score = isRat && basilLoc >= 0 ? 54 : 30;
    } else if (card.effectKey === 'bartholomew_discard_return') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = heroLoc >= 0 ? heroLoc : 1;
      score = 20;
    } else if (card.effectKey === 'uniform_attach') {
      const hasThreat = hasRatiganMouseQueenInRealm(player) || hasRatiganBasilInRealm(player);
      score = hasThreat ? 32 : 18;
    } else if (card.effectKey === 'ruffians_bonus') {
      const bestRuffLoc = [1, 3, 2, 0].find(
        (idx) =>
          !player.locations[idx].locked &&
          getRatiganRuffiansAvailableActions(player, idx).some(
            (s) => s.type === 'gain_power' || s.type === 'play_card' || s.type === 'activate'
          )
      );
      targetLoc = bestRuffLoc ?? 1;
      score = 28;
    } else if (card.effectKey === 'capture_hero') {
      score = getRatiganCaptureEligibleHeroes(player).length > 0 ? 24 : 2;
    } else if (card.effectKey === 'greatest_criminal_mind') {
      score = 26;
    } else if (card.effectKey === 'scar_long_live_the_king') {
      score = isMufasaInSuccession(player) ? 38 : 58;
    } else if (card.effectKey === 'scar_whisper') {
      const bestFate = [...player.fateDiscard].sort(
        (a, b) => scoreScarWhisperCard(player, b) - scoreScarWhisperCard(player, a)
      )[0];
      score = bestFate?.effectKey === 'mufasa_succession' ? 68 : bestFate?.type === 'hero' ? 36 : 12;
    } else if (card.effectKey === 'scar_be_prepared') {
      score = 34;
    } else if (card.effectKey === 'scar_stick_with_me') {
      const swmLocs = getScarStickWithMeLocations(player);
      score = swmLocs.length > 0 ? 30 : 2;
    } else if (card.effectKey === 'scar_feeding_frenzy') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      score = heroLoc >= 0 ? 32 : 14;
    } else if (card.effectKey === 'scar_shenzi') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = heroLoc >= 0 ? heroLoc : 3;
      score = player.hand.some((c) => c.uid !== card.uid && isScarHyena(c)) ? 54 : 34;
    } else if (card.effectKey === 'scar_ed') {
      const hyenaLoc = player.locations.findIndex((l) => !l.locked && l.allies.some(isScarHyena));
      targetLoc = hyenaLoc >= 0 ? hyenaLoc : 3;
      score = 40;
    } else if (card.effectKey === 'scar_banzai') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = heroLoc >= 0 ? heroLoc : 3;
      score = 38;
    } else if (card.effectKey === 'scar_stampede') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = heroLoc >= 0 ? heroLoc : 3;
      score = heroLoc >= 0 ? 44 : 26;
    } else if (card.effectKey === 'scar_hungry_hyena') {
      const mufasaLoc = player.locations.findIndex(
        (l) => !l.locked && l.heroes.some((h) => h.effectKey === 'mufasa_succession')
      );
      const hyenaLoc = player.locations.findIndex((l) => !l.locked && l.allies.some(isScarHyena));
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = mufasaLoc >= 0 ? mufasaLoc : heroLoc >= 0 ? heroLoc : hyenaLoc >= 0 ? hyenaLoc : 3;
      score = 30;
    } else if (card.effectKey === 'yzma_kronk') {
      const kuzcoLoc = player.locations.findIndex(
        (l) => !l.locked && l.heroes.some((h) => h.effectKey === 'yzma_kuzco')
      );
      targetLoc = kuzcoLoc >= 0 ? kuzcoLoc : unlockedIndices[0] ?? 0;
      score = kuzcoLoc >= 0 ? 75 : 58;
    } else if (card.effectKey === 'yzma_dagger') {
      const kronk = findKronkInPlayer(player);
      targetLoc = kronk.zone === 'ally' && kronk.locIdx !== undefined ? kronk.locIdx : unlockedIndices[0] ?? 0;
      score = kronk.zone === 'ally' ? 66 : 22;
    } else if (card.effectKey === 'yzma_right_hand_man') {
      const kronk = findKronkInPlayer(player);
      const kuzcoLoc = player.locations.findIndex(
        (l) => !l.locked && l.heroes.some((h) => h.effectKey === 'yzma_kuzco')
      );
      targetLoc = kuzcoLoc >= 0 ? kuzcoLoc : unlockedIndices[0] ?? 0;
      score = kronk.zone === 'hero' ? 62 : 48;
    } else if (card.effectKey === 'yzma_after_them') {
      score = isKuzcoInRealm(player) ? 18 : 54;
    } else if (card.effectKey === 'yzma_eavesdrop') {
      score = isKuzcoInRealm(player) ? 16 : 36;
    } else if (card.effectKey === 'yzma_smash_hammer') {
      score = isKuzcoInRealm(player) ? 20 : 28;
    } else if (card.effectKey === 'yzma_finish_the_job') {
      const locs = getYzmaFinishJobLocations(player);
      score = locs.length > 0 ? 34 : 2;
    } else if (card.effectKey === 'yzma_cruel_irony') {
      const effs = getYzmaCruelIronyEffects(player);
      score = effs.length > 0 ? 32 : 2;
    } else if (card.effectKey === 'yzma_fake_funeral') {
      score = player.locations.some((l) => l.heroes.length > 0) ? 26 : 10;
    } else if (card.effectKey === 'yzma_path_that_rocks') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = heroLoc >= 0 ? heroLoc : unlockedIndices[0] ?? 0;
      score = 22;
    } else if (card.defId === 'yz_imperial_guards') {
      const kuzcoLoc = player.locations.findIndex(
        (l) => !l.locked && l.heroes.some((h) => h.effectKey === 'yzma_kuzco')
      );
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = kuzcoLoc >= 0 ? kuzcoLoc : heroLoc >= 0 ? heroLoc : unlockedIndices[0] ?? 0;
      score = 28;
    } else if (card.effectKey === 'yzma_beauty_sleep') {
      score = isBeautySleepAllowedNow(player) && player.hand.length <= 3 ? 25 : -10;
    } else if (card.effectKey === 'cruella_jasper') {
      const pupLocs = unlockedIndices
        .map((i) => ({
          i,
          pts: hasPongoAtLocation(player.locations[i])
            ? 0
            : (player.locations[i].puppyTokens ?? []).reduce((s, t) => s + t.value, 0),
          nanny: hasNannyAtLocation(player.locations[i]) ? 1 : 0,
        }))
        .sort((a, b) => b.pts - a.pts || a.nanny - b.nanny);
      targetLoc = pupLocs[0]?.i ?? unlockedIndices[0] ?? 0;
      score = 48;
    } else if (card.effectKey === 'cruella_horace') {
      const pupLocs = unlockedIndices
        .map((i) => ({
          i,
          pts: hasPongoAtLocation(player.locations[i])
            ? 0
            : (player.locations[i].puppyTokens ?? []).reduce((s, t) => s + t.value, 0),
          nanny: hasNannyAtLocation(player.locations[i]) ? 1 : 0,
        }))
        .sort((a, b) => b.pts - a.pts || a.nanny - b.nanny);
      targetLoc = pupLocs[0]?.i ?? unlockedIndices[0] ?? 0;
      score = 44;
    } else if (card.effectKey === 'cruella_bought_and_paid_for') {
      const curLoc = player.locations[player.currentLocation];
      const toks = curLoc?.puppyTokens ?? [];
      if (curLoc && toks.length > 0 && !hasPongoAtLocation(curLoc)) {
        const has22 = toks.some((t) => t.value === 22);
        score = getCruellaCapturedTotal(player) + (has22 ? 22 : 11) >= 99 ? 110 : has22 ? 62 : 48;
      } else {
        score = -10;
      }
    } else if (card.effectKey === 'cruella_here_puppies') {
      score = (player.puppySupply?.length ?? 0) > 0 ? 46 : -5;
    } else if (card.effectKey === 'cruella_flashlight') {
      const noNanny = unlockedIndices.find((i) => !hasNannyAtLocation(player.locations[i]));
      targetLoc = noNanny ?? unlockedIndices[0] ?? 0;
      score = (player.puppySupply?.length ?? 0) > 0 ? 45 : 10;
    } else if (card.effectKey === 'cruella_get_the_job_done') {
      const acts = getActivatableCards(player);
      const cardCost = getEffectiveCardCost(player, card);
      const usableNow = acts.filter(
        (a) => player.power >= cardCost + getEffectiveActivateCost(player, a.card)
      );
      score = usableNow.length > 0 ? 50 : -5;
    } else if (card.effectKey === 'cruella_i_live_for_furs') {
      const locsWithPups = player.locations.filter((l) => (l.puppyTokens?.length ?? 0) > 0).length;
      score = locsWithPups >= 2 ? 24 + locsWithPups * 8 : locsWithPups === 1 ? 18 : 2;
    } else if (card.effectKey === 'cruella_roadster') {
      const pongoPupLoc = unlockedIndices.find(
        (i) => hasPongoAtLocation(player.locations[i]) && (player.locations[i].puppyTokens?.length ?? 0) > 0
      );
      const anyPupLoc = unlockedIndices.find((i) => (player.locations[i].puppyTokens?.length ?? 0) > 0);
      targetLoc = pongoPupLoc ?? anyPupLoc ?? unlockedIndices[0] ?? 0;
      score = 36;
    } else if (card.effectKey === 'cruella_spotted') {
      const unrev = (player.puppySupply ?? []).filter((t) => !t.revealed).length;
      score = unrev >= 2 ? 34 : unrev === 1 ? 22 : 2;
    } else if (card.effectKey === 'cruella_telephone') {
      const noNanny = unlockedIndices.find((i) => !hasNannyAtLocation(player.locations[i]));
      targetLoc = noNanny ?? unlockedIndices[0] ?? 0;
      score = player.villainDiscard.some((c) => c.type === 'ally') ? 32 : 18;
    } else if (card.effectKey === 'cruella_you_idiots') {
      const hasJasperOrHorace = player.locations.some((l) =>
        l.allies.some((a) => a.effectKey === 'cruella_jasper' || a.effectKey === 'cruella_horace')
      );
      score = !hasJasperOrHorace ? 38 : 24;
    } else if (card.effectKey === 'cruella_that_devil_woman') {
      const threat = player.locations.some((l) =>
        l.heroes.some(
          (h) =>
            h.effectKey === 'cruella_pongo' ||
            h.effectKey === 'cruella_anita_roger' ||
            h.effectKey === 'cruella_nanny'
        )
      );
      score = threat ? 40 : 10;
    } else if (card.effectKey === 'cruella_devil_take_it') {
      const goodDiscard = player.villainDiscard.some(
        (c) =>
          c.effectKey === 'cruella_bought_and_paid_for' ||
          c.effectKey === 'cruella_here_puppies' ||
          c.effectKey === 'cruella_get_the_job_done' ||
          c.effectKey === 'cruella_flashlight'
      );
      score = goodDiscard ? 32 : 12;
    } else if (card.effectKey === 'cruella_whatever_it_takes') {
      const curHasHero =
        player.currentLocation >= 0 &&
        (player.locations[player.currentLocation]?.heroes.length ?? 0) > 0;
      score = curHasHero ? 30 : 4;
    } else if (card.effectKey === 'cruella_poker') {
      const threatLoc = unlockedIndices.find((i) =>
        player.locations[i].heroes.some(
          (h) => h.effectKey === 'cruella_pongo' || h.effectKey === 'cruella_anita_roger'
        )
      );
      const heroLoc = unlockedIndices.find((i) => player.locations[i].heroes.length > 0);
      targetLoc = threatLoc ?? heroLoc ?? unlockedIndices[0] ?? 0;
      score = 26;
    } else if (card.effectKey === 'gothel_love_most') {
      const rIdx = getRapunzelLocationIndex(player);
      targetLoc = rIdx >= 0 ? rIdx : 0;
      score = player.currentLocation === rIdx ? 68 : 4;
    } else if (card.effectKey === 'gothel_hair_brush') {
      const rIdx = getRapunzelLocationIndex(player);
      const validR = rIdx >= 0 && !player.locations[rIdx]?.locked ? rIdx : unlockedIndices[0] ?? 0;
      targetLoc = validR;
      score = 62;
    } else if (card.effectKey === 'gothel_crown') {
      const heroLoc = unlockedIndices.find((i) => player.locations[i].heroes.length > 0);
      targetLoc = heroLoc ?? unlockedIndices[0] ?? 0;
      score = 50;
    } else if (card.effectKey === 'gothel_stabbington') {
      const rIdx = getRapunzelLocationIndex(player);
      const flynnLoc = unlockedIndices.find((i) =>
        player.locations[i].heroes.some((h) => h.effectKey === 'gothel_flynn')
      );
      targetLoc =
        flynnLoc ??
        (rIdx > 0 && !player.locations[rIdx]?.locked ? rIdx : undefined) ??
        unlockedIndices.find((i) => player.locations[i].heroes.length > 0) ??
        unlockedIndices[0] ??
        0;
      score = rIdx > 0 ? 52 : 34;
    } else if (card.effectKey === 'gothel_mother_knows') {
      const rIdx = getRapunzelLocationIndex(player);
      score = rIdx >= 2 || (rIdx >= 0 && rIdx < 3 && hasPascalAtLocation(player.locations[rIdx + 1])) ? 48 : 16;
    } else if (card.effectKey === 'gothel_let_down_hair') {
      const rIdx = getRapunzelLocationIndex(player);
      score = rIdx === 0 ? 54 : rIdx >= 2 ? 44 : 30;
    } else if (card.effectKey === 'gothel_misdirection') {
      const rIdx = getRapunzelLocationIndex(player);
      score = rIdx === 3 ? 52 : rIdx >= 2 ? 36 : 12;
    } else if (card.effectKey === 'gothel_bad_guy') {
      const rIdx = getRapunzelLocationIndex(player);
      score = getMotherGothelTrust(player) >= 1 && rIdx >= 2 ? 46 : rIdx === 1 && getMotherGothelTrust(player) >= 1 ? 28 : -5;
    } else if (card.effectKey === 'gothel_revenge') {
      const nonRapLoc = unlockedIndices.find((i) =>
        player.locations[i].heroes.some((h) => h.effectKey !== 'gothel_rapunzel') &&
        player.locations[i].allies.length > 0
      );
      targetLoc = nonRapLoc ?? unlockedIndices[0] ?? 0;
      score = nonRapLoc !== undefined ? 44 : 18;
    } else if (card.effectKey === 'gothel_what_once') {
      const goodDiscard = player.villainDiscard.some(
        (c) =>
          c.effectKey === 'gothel_love_most' ||
          c.effectKey === 'gothel_hair_brush' ||
          c.effectKey === 'gothel_crown' ||
          c.effectKey === 'gothel_let_down_hair' ||
          c.effectKey === 'gothel_stabbington'
      );
      score = goodDiscard ? 40 : 12;
    } else if (card.effectKey === 'gothel_royal_guard') {
      const rIdx = getRapunzelLocationIndex(player);
      targetLoc =
        rIdx > 0 && !player.locations[rIdx]?.locked
          ? rIdx
          : unlockedIndices.find((i) => player.locations[i].heroes.length > 0) ??
            unlockedIndices[0] ??
            0;
      score = 32;
    } else if (card.effectKey === 'gothel_royal_rider') {
      const flynnLoc = unlockedIndices.find((i) =>
        player.locations[i].heroes.some((h) => h.effectKey === 'gothel_flynn')
      );
      const heroLoc = unlockedIndices.find((i) => player.locations[i].heroes.length > 0);
      targetLoc = flynnLoc ?? heroLoc ?? unlockedIndices[0] ?? 0;
      score = 34;
    } else if (card.effectKey === 'gothel_knife') {
      const allyLoc = unlockedIndices.find((i) => player.locations[i].allies.length > 0);
      targetLoc = allyLoc ?? unlockedIndices[0] ?? 0;
      score = allyLoc !== undefined ? 36 : -5;
    } else if (card.effectKey === 'pete_play_a_game') {
      const winBigLoc = unlockedIndices.find((i) => player.locations[i].peteGoal?.id === 'win_big');
      targetLoc = winBigLoc ?? player.currentLocation;
      score = winBigLoc !== undefined && player.currentLocation === winBigLoc ? 70 : 25;
    } else if (card.effectKey === 'pete_air_strike') {
      const hasHighThreat = player.locations.some((l) =>
        l.heroes.some((h) => h.effectKey === 'pete_donald' || h.effectKey === 'pete_mickey')
      );
      score = hasHighThreat ? 65 : 28;
    } else if (card.defId === 'pt_bank_loot') {
      targetLoc = 0;
      score = 40;
    } else if (card.defId === 'pt_jalopy') {
      targetLoc = 1;
      score = 40;
    } else if (card.defId === 'pt_stolen_cargo') {
      targetLoc = 2;
      score = 40;
    } else if (card.defId === 'pt_steamboat_willie') {
      targetLoc = 3;
      score = 40;
    } else if (card.effectKey === 'pete_bandit') {
      const roundUpLoc = unlockedIndices.find((i) => player.locations[i].peteGoal?.id === 'round_up');
      targetLoc = roundUpLoc ?? unlockedIndices[0] ?? 0;
      score = 35;
    } else if (card.effectKey === 'pete_horse') {
      const roundUpLoc = unlockedIndices.find((i) => player.locations[i].peteGoal?.id === 'round_up');
      targetLoc = roundUpLoc ?? unlockedIndices[0] ?? 0;
      score = 35;
    } else if (card.effectKey === 'pete_parrot') {
      const roundUpLoc = unlockedIndices.find((i) => player.locations[i].peteGoal?.id === 'round_up');
      targetLoc = roundUpLoc ?? unlockedIndices[0] ?? 0;
      score = 32;
    } else if (card.effectKey === 'pete_cricket') {
      const roundUpLoc = unlockedIndices.find((i) => player.locations[i].peteGoal?.id === 'round_up');
      targetLoc = roundUpLoc ?? unlockedIndices[0] ?? 0;
      score = 30;
    } else if (card.effectKey === 'pete_sneaky_pete') {
      score = 25;
    } else if (card.effectKey === 'mim_ill_make_the_rules') {
      const hasMerlin = player.locations.some((l) =>
        l.heroes.some((h) => h.isMerlinTransformation)
      );
      score = hasMerlin ? 88 : 2;
    } else if (card.isMimTransformation) {
      const matchLoc = player.locations.findIndex(
        (l) =>
          !l.locked &&
          l.heroes.some(
            (h) =>
              h.isMerlinTransformation &&
              (card.mimTargetMerlinDefIds ?? []).includes(h.defId)
          )
      );
      if (matchLoc >= 0) {
        targetLoc = matchLoc;
        score = 76;
      } else {
        targetLoc = !player.locations[2]?.locked ? 2 : unlockedIndices[0] ?? 0;
        const stillInMerlinDeck = (player.merlinDeck ?? []).some((m) =>
          (card.mimTargetMerlinDefIds ?? []).includes(m.defId)
        );
        score = stillInMerlinDeck ? 28 : 8;
      }
    } else if (card.effectKey === 'mim_battle_of_wits') {
      score = 34;
    } else if (card.effectKey === 'mim_magnificent') {
      const usefulInDiscard = player.villainDiscard.some(
        (c) =>
          c.effectKey === 'mim_ill_make_the_rules' ||
          (c.isMimTransformation &&
            [
              ...(player.merlinDeck ?? []),
              ...player.locations.flatMap((l) => l.heroes.filter((h) => h.isMerlinTransformation)),
            ].some((m) => (c.mimTargetMerlinDefIds ?? []).includes(m.defId)))
      );
      score = usefulInDiscard ? 44 : player.villainDiscard.length >= 4 ? 18 : 4;
    } else if (card.effectKey === 'mim_im_not_cheating') {
      score = (player.merlinDeck?.length ?? 0) >= 2 ? 22 : 4;
    } else if (card.effectKey === 'mim_wizards_duel') {
      const merlinOnBoard = player.locations.reduce(
        (sum, l) => sum + l.heroes.filter((h) => h.isMerlinTransformation).length,
        0
      );
      score = merlinOnBoard === 0 && (player.merlinDeck?.length ?? 0) > 0 ? 46 : 12;
    } else if (card.effectKey === 'gaston_get_out') {
      score = !hasBelleInPlay(player) && getGastonRemainingObstacles(player) > 0 ? 94 : -10;
    } else if (card.effectKey === 'gaston_come_into_light') {
      score = !hasBelleInPlay(player) && getGastonRemainingObstacles(player) > 0 ? 84 : -10;
    } else if (card.effectKey === 'gaston_temper') {
      score = !hasBelleInPlay(player) && getGastonRemainingObstacles(player) > 0 ? 74 : -10;
    } else if (card.effectKey === 'gaston_hunters_instinct') {
      const targets = getGastonHuntersInstinctHeroes(player);
      if (targets.length === 0) score = -10;
      else if (targets.some((t) => t.hero.effectKey === 'gaston_belle')) score = 98;
      else if (targets.some((t) => t.hero.effectKey === 'gaston_maurice')) score = 88;
      else score = 62;
    } else if (card.effectKey === 'gaston_show_me_beast') {
      const beastInPlay = player.locations.some((l) =>
        l.heroes.some((h) => h.effectKey === 'gaston_beast')
      );
      const belleInPlay = hasBelleInPlay(player);
      if (beastInPlay && !belleInPlay) score = 78;
      else if (beastInPlay && belleInPlay) score = 46;
      else if (belleInPlay) score = 12;
      else score = -10;
    } else if (card.effectKey === 'gaston_take_me_instead') {
      score = !hasBelleInPlay(player) && getGastonRemainingObstacles(player) > 0 ? 58 : 20;
    } else if (card.effectKey === 'gaston_swoon') {
      if (getGastonRemainingObstacles(player) >= 8) score = -10;
      else score = player.power < 4 || player.hand.length <= 2 ? 54 : 26;
    } else if (card.effectKey === 'gaston_belle_is_mine') {
      score = hasValidVanquish(player) ? 60 : -10;
    } else if (card.effectKey === 'gaston_time_to_follow') {
      score = player.locations.some((l) => l.allies.length > 0 && l.heroes.length === 0) ? 28 : 8;
    } else if (card.effectKey === 'gaston_intimidating') {
      score = 40;
    } else if (card.effectKey === 'gaston_monsieur_darque') {
      targetLoc = !player.locations[1]?.locked ? 1 : unlockedIndices[0] ?? 0;
      score = 52;
    } else if (card.effectKey === 'gaston_lefou') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = heroLoc >= 0 ? heroLoc : !player.locations[0]?.locked ? 0 : unlockedIndices[0] ?? 0;
      score = 44;
    } else if (card.effectKey === 'gaston_wolves') {
      const belleLoc = player.locations.findIndex((l) =>
        l.heroes.some((h) => h.effectKey === 'gaston_belle')
      );
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = belleLoc >= 0 ? belleLoc : heroLoc >= 0 ? heroLoc : unlockedIndices[0] ?? 0;
      score = 38;
    } else if (card.effectKey === 'gaston_five_dozen_eggs') {
      score = 42;
    } else if (card.effectKey === 'hk_show_me_cauldron') {
      score = (player.cauldronState ?? 'unclaimed') === 'unclaimed' ? 96 : 26;
    } else if (card.effectKey === 'hk_our_hour') {
      score = player.cauldronState === 'cauldron' ? 92 : -10;
    } else if (card.effectKey === 'hk_ancient_soldiers') {
      const noFairFolk = unlockedIndices.filter(
        (li) => !player.locations[li].heroes.some((h) => h.effectKey === 'hk_fair_folk')
      );
      if (noFairFolk.length === 0) {
        score = -10;
      } else {
        const noSoldiersYet = noFairFolk.find(
          (li) => !player.locations[li].items.some((it) => it.effectKey === 'hk_ancient_soldiers')
        );
        targetLoc = noSoldiersYet ?? noFairFolk[0];
        score = player.cauldronState === 'power' ? 68 : player.cauldronState === 'cauldron' ? 76 : 56;
      }
    } else if (card.effectKey === 'hk_cauldron_born') {
      if (player.cauldronState !== 'power') {
        score = -10;
      } else {
        const uncovered = unlockedIndices.filter(
          (li) => !player.locations[li].allies.some((a) => a.effectKey === 'hk_cauldron_born')
        );
        targetLoc = uncovered[0] ?? unlockedIndices[0] ?? 0;
        score = uncovered.length > 0 ? 95 : 22;
      }
    } else if (card.effectKey === 'hk_pig_keeper') {
      const str1 = getHornedKingStr1Heroes(player);
      const unclaimed = (player.cauldronState ?? 'unclaimed') === 'unclaimed';
      score = unclaimed ? 82 : str1.length > 0 ? 64 : -10;
    } else if (card.effectKey === 'hk_bargain') {
      score = hasDyrnwynInPlay(player) ? 62 : player.villainDiscard.length >= 4 ? 46 : 10;
    } else if (card.effectKey === 'hk_visions') {
      score = 44;
    } else if (card.effectKey === 'hk_captured') {
      score = player.locations.some((l) => l.heroes.length > 0) ? 50 : 28;
    } else if (card.effectKey === 'hk_henchmen') {
      const heroLoc = unlockedIndices.find((li) => player.locations[li].heroes.length > 0);
      targetLoc = heroLoc ?? unlockedIndices[0] ?? 0;
      score = heroLoc !== undefined ? 48 : 30;
    } else if (card.effectKey === 'hk_gwythaints') {
      targetLoc = unlockedIndices[0] ?? 0;
      score = 38;
    } else if (card.effectKey === 'hk_creeper') {
      targetLoc = unlockedIndices[0] ?? 0;
      score = 32;
    } else if (card.effectKey === 'hk_guard_dog') {
      const withAlly = unlockedIndices.find((li) => player.locations[li].allies.length > 0);
      targetLoc = withAlly ?? unlockedIndices[0] ?? 0;
      score = 26;
    } else if (card.effectKey === 'lt_invitation') {
      score = 98;
    } else if (card.effectKey === 'lt_wedding_bells') {
      score = 88;
    } else if (card.effectKey === 'lt_ball_gown_anastasia' || card.effectKey === 'lt_ball_gown_drizella') {
      targetLoc = !player.locations[3]?.locked && canEnterLtLocation(player, 3, 'ally')
        ? 3
        : unlockedIndices[unlockedIndices.length - 1] ?? 0;
      score = 95;
    } else if (card.effectKey === 'lt_anastasia' || card.effectKey === 'lt_drizella') {
      targetLoc = !player.locations[3]?.locked && canEnterLtLocation(player, 3, 'ally')
        ? 3
        : unlockedIndices[unlockedIndices.length - 1] ?? 0;
      score = 72;
    } else if (card.effectKey === 'lt_cane') {
      score = countLtGlassSlippersInPlay(player) > 0 ? 78 : 30;
    } else if (card.effectKey === 'lt_the_key') {
      score = 54;
    } else if (card.effectKey === 'lt_lucifer') {
      const hLoc = unlockedIndices.find((li) =>
        player.locations[li].heroes.some((h) => !h.trapped && h.effectKey !== 'lt_ball_gown_cinderella')
      );
      targetLoc = hLoc ?? unlockedIndices[0] ?? 0;
      score = hLoc !== undefined ? 60 : 32;
    } else if (card.effectKey === 'lt_trapped') {
      score = getLtTrappableHeroes(player).length > 0 ? 52 : -10;
    } else if (card.effectKey === 'lt_thief') {
      score = hasLtCardInPlay(player, 'lt_cinderella') ? 45 : hasLtCardInPlay(player, 'lt_ball_gown_cinderella') ? 22 : -10;
    } else if (card.effectKey === 'lt_midnight') {
      score = player.locations.reduce((s, l) => s + l.heroes.length, 0) >= 3 ? 44 : -5;
    } else if (card.effectKey === 'lt_still_a_chance') {
      score = isLtWeddingBellsReady(player) ? 100 : isLtBallGownSisterInBallroom(player) ? 35 : 42;
    } else if (card.effectKey === 'lt_i_said_if') {
      score = player.villainDiscard.length >= 3 ? 40 : 12;
    } else if (card.effectKey === 'lt_never_go_back') {
      score = !isLtPrinceInBallroom(player) ? 58 : 26;
    } else if (card.effectKey === 'lotso_original_factory') {
      score = (player.buzzMode ?? 'guardian') === 'guardian' ? 96 : 68;
    } else if (card.effectKey === 'lotso_welcome_sunnyside') {
      score = getLotsoZeroStrengthHeroesInCaterpillar(player).length < 4 ? 72 : 25;
    } else if (card.effectKey === 'lotso_new_toys') {
      score = getLotsoReducibleHeroes(player).length > 0 ? 64 : -10;
    } else if (card.effectKey === 'lotso_locked_up') {
      score = 62;
    } else if (card.effectKey === 'lotso_not_age_appropriate') {
      score = getLotsoReducibleOutsideCaterpillar(player).length > 0 ? 58 : -10;
    } else if (card.effectKey === 'lotso_patrolling') {
      const hasZeroOutside = player.locations.some((l, li) => li !== 0 && l.heroes.some((h) => getHeroEffectiveStrength(l, h, player) === 0));
      score = hasZeroOutside ? 66 : 38;
    } else if (card.effectKey === 'lotso_big_baby') {
      targetLoc = unlockedIndices[1] ?? 0;
      score = 60;
    } else if (card.effectKey === 'lotso_stretch') {
      const hLoc = unlockedIndices.find((li) => player.locations[li].heroes.length > 0);
      targetLoc = hLoc ?? unlockedIndices[0] ?? 0;
      score = 54;
    } else if (card.effectKey === 'lotso_the_bookworm') {
      score = 46;
    } else if (card.effectKey === 'lotso_woodys_hat') {
      const hLoc = unlockedIndices.find((li) => player.locations[li].heroes.some((h) => h.effectKey !== 'lotso_woody'));
      targetLoc = hLoc ?? 0;
      score = hLoc !== undefined ? 52 : 24;
    } else if (card.effectKey === 'lotso_chunk' || card.effectKey === 'lotso_sparks' || card.effectKey === 'lotso_twitch') {
      const hLoc = unlockedIndices.find((li) => player.locations[li].heroes.length > 0);
      targetLoc = hLoc ?? unlockedIndices[0] ?? 0;
      score = 34;
    } else if (card.effectKey === 'syn_remote') {
      const v10Loc = player.omnidroidStage === 'v10' && player.omnidroidLocationIndex !== undefined && !player.locations[player.omnidroidLocationIndex]?.locked
        ? player.omnidroidLocationIndex
        : undefined;
      const noHeroLoc = unlockedIndices.find((li) => player.locations[li].heroes.length === 0);
      targetLoc = v10Loc ?? noHeroLoc ?? unlockedIndices[0] ?? 0;
      score = player.omnidroidStage === 'v10' ? 92 : 68;
    } else if (card.effectKey === 'syn_major_modifications') {
      const existingCopies = getSyndromeMajorModificationCopies(player).length;
      targetLoc = unlockedIndices.find((li) => player.locations[li].heroes.length === 0) ?? unlockedIndices[0] ?? 0;
      score = existingCopies < 3 ? 62 : 24;
    } else if (card.effectKey === 'syn_zero_point_energy') {
      targetLoc = unlockedIndices[0] ?? 0;
      score = player.locations.some((l) => l.heroes.length > 0) ? 58 : 0;
    } else if (card.effectKey === 'syn_containment_unit') {
      const hasStrongHero = player.locations.some((l) =>
        l.heroes.some((h) => getHeroEffectiveStrength(l, h, player) >= 3)
      );
      targetLoc = unlockedIndices[0] ?? 0;
      score = hasStrongHero ? 56 : player.locations.some((l) => l.heroes.length > 0) ? 38 : 0;
    } else if (card.effectKey === 'syn_identification_please') {
      targetLoc = unlockedIndices[0] ?? 0;
      const hasHero = player.locations.some((l) => l.heroes.length > 0);
      const hasMovable =
        isSyndromeOmnidroidActiveOnVillainSide(player) ||
        player.locations.some((l) => l.allies.length > 0);
      score = hasHero && hasMovable ? 50 : 0;
    } else if (card.effectKey === 'syn_mirage') {
      targetLoc = unlockedIndices[0] ?? 0;
      score = player.omnidroidStage === 'destroyed' ? 8 : 34;
    } else if (card.effectKey === 'syn_guards' || card.effectKey === 'syn_velocipod_patrol') {
      const hLoc = unlockedIndices.find((li) => player.locations[li].heroes.length > 0);
      targetLoc = hLoc ?? unlockedIndices[0] ?? 0;
      score = hLoc !== undefined ? 46 : 26;
    } else if (card.effectKey === 'syn_security') {
      targetLoc = unlockedIndices[0] ?? 0;
      score = 32;
    } else if (card.effectKey === 'oogie_impostor') {
      score = isOogieJackInPlay(player) ? 46 : 74;
    } else if (card.effectKey === 'oogie_bagged_him') {
      score = 68;
    } else if (card.effectKey === 'oogie_what_have_we_here') {
      score = isOogieJackInPlay(player) ? 80 : 52;
    } else if (card.effectKey === 'oogie_making_christmastime') {
      score = 48;
    } else if (card.effectKey === 'oogie_its_a_vacation') {
      score = 34;
    } else if (card.effectKey === 'oogie_lock' || card.effectKey === 'oogie_shock' || card.effectKey === 'oogie_barrel') {
      const jackLoc = unlockedIndices.find((li) =>
        player.locations[li].heroes.some((h) => h.effectKey === 'oogie_jack_skellington')
      );
      const heroLoc = unlockedIndices.find((li) => player.locations[li].heroes.length > 0);
      targetLoc = jackLoc ?? heroLoc ?? unlockedIndices[unlockedIndices.length - 1] ?? 0;
      score = jackLoc !== undefined ? 64 : 44;
    } else if (card.effectKey === 'oogie_bats' || card.effectKey === 'oogie_spiders') {
      const jackLoc = unlockedIndices.find((li) =>
        player.locations[li].heroes.some((h) => h.effectKey === 'oogie_jack_skellington')
      );
      const heroLoc = unlockedIndices.find((li) => player.locations[li].heroes.length > 0);
      targetLoc = jackLoc ?? heroLoc ?? unlockedIndices[0] ?? 0;
      score = heroLoc !== undefined ? 42 : 24;
    } else if (card.effectKey === 'oogie_bathtub') {
      targetLoc = unlockedIndices.find((li) => player.locations[li].allies.length > 0) ?? unlockedIndices[0] ?? 0;
      score = 36;
    } else if (card.type === 'item') {
      const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
      targetLoc = heroLoc >= 0 ? heroLoc : unlockedIndices[0] ?? 0;
      score = 13;
    }

    score += getWikiCardPlayBonus(player, card, difficulty);
    candidates.push({ card, targetLoc, score });
  }

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.score - a.score);
  const picked =
    candidates.length >= 2 &&
    shouldAiChooseSuboptimal(difficulty, seed + player.hand.length * 17 + player.power * 3)
      ? candidates[1]
      : candidates[0];
  return { card: picked.card, targetLoc: picked.targetLoc };
}

/**
 * Returns true if the current pending interaction requires input from a human player
 * (e.g. Condition reaction, Gazeem/Manipulation/Vanity/Terror/Desperation recovery, or human Deception/Eudora/Louis/Scry).
 */
export function isWaitingForHumanPending(state: GameState): boolean {
  const p = state.pending;
  if (!p) return false;
  if (p.type === 'condition_prompt' || p.type === 'cowardice_pick_ally') return true;
  if (
    (p.type === 'malice_select_hero' ||
      p.type === 'tyranny_discard_three' ||
      p.type === 'shrink_select_heroes' ||
      p.type === 'convert_guards_select' ||
      p.type === 'hook_reveal_hero_place' ||
      p.type === 'manipulation_recover_card' ||
      p.type === 'gazeem_recover_item' ||
      p.type === 'rage_move_hero' ||
      p.type === 'titan_pyros_untrap' ||
      p.type === 'titan_stratos_move_hero' ||
      p.type === 'pain_move_hero' ||
      p.type === 'vanity_scry_cards' ||
      p.type === 'terror_recover_card' ||
      p.type === 'desperation_pick_fortune' ||
      p.type === 'illusion_powder_clean' ||
      p.type === 'lawrence_move_prompt' ||
      p.type === 'voodoo_dolls_move_hero') &&
    !state.players[p.playerIndex]?.isAi
  ) {
    return true;
  }
  if (p.type === 'louis_fortune_pick') {
    const actorIdx = p.opponentIndex ?? p.facilierPlayerIndex;
    return !state.players[actorIdx]?.isAi;
  }
  if (p.type === 'eudora_choose_opponent') {
    return !state.players[p.facilierPlayerIndex]?.isAi;
  }
  if (p.type === 'facilier_scry_fortune') {
    return !state.players[p.actorPlayerIndex]?.isAi;
  }
  if (p.type === 'extravagant_pick_item') {
    return !state.players[p.playerIndex]?.isAi;
  }
  if (p.type === 'olivia_defeated_choose_opponent') {
    return !state.players[p.ratiganPlayerIndex]?.isAi;
  }
  if (p.type === 'basil_discard_item') {
    return !state.players[p.actorPlayerIndex]?.isAi;
  }
  if (p.type === 'injustice_scry') {
    return !state.players[p.playerIndex]?.isAi;
  }
  if (p.type === 'yzma_pick_fate_deck') {
    const actorIdx = p.actorPlayerIndex ?? state.activePlayerIndex;
    return !state.players[actorIdx]?.isAi;
  }
  if (
    p.type === 'yzma_ferocity_defeat' ||
    p.type === 'cruella_devilish_defeat' ||
    p.type === 'gothel_duplicity_defeat' ||
    p.type === 'gothel_crown_choice' ||
    p.type === 'gothel_royal_guard_move' ||
    p.type === 'gothel_stabbington_rapunzel' ||
    p.type === 'gothel_recover_discard' ||
    p.type === 'gothel_let_down_hair'
  ) {
    const actorIdx = 'playerIndex' in p ? p.playerIndex : state.activePlayerIndex;
    return !state.players[actorIdx]?.isAi;
  }
  if (p.type === 'cruella_add_puppy_supply') {
    const actorIdx = p.playerIndex ?? state.activePlayerIndex;
    return !state.players[actorIdx]?.isAi;
  }
  if (
    p.type === 'yzma_eavesdrop_view' ||
    p.type === 'yzma_after_them_result' ||
    p.type === 'yzma_smash_result' ||
    p.type === 'yzma_cruel_irony_pick' ||
    p.type === 'yzma_finish_job_move' ||
    p.type === 'yzma_beauty_sleep_bonus'
  ) {
    return !state.players[state.activePlayerIndex]?.isAi;
  }
  if (
    p.type === 'pete_mischief_recover' ||
    p.type === 'pete_outrage_move'
  ) {
    return !state.players[p.playerIndex]?.isAi;
  }
  if (
    p.type === 'pete_bandit_extra' ||
    p.type === 'pete_horse_move' ||
    p.type === 'pete_parrot_recover' ||
    p.type === 'pete_sneaky_pete_scry' ||
    p.type === 'pete_air_strike_select' ||
    p.type === 'pete_cricket_move' ||
    p.type === 'mim_not_cheating_order' ||
    p.type === 'mim_battle_wits_discard' ||
    p.type === 'mim_make_rules_pick'
  ) {
    return !state.players[state.activePlayerIndex]?.isAi;
  }
  if (p.type === 'mim_sporting_chance_recover') {
    return !state.players[p.playerIndex]?.isAi;
  }
  if (p.type === 'gaston_remove_obstacles' || p.type === 'gaston_replace_obstacles') {
    return !state.players[p.playerIndex]?.isAi;
  }
  if (p.type === 'gaston_beast_push_allies') {
    return !state.players[p.actorPlayerIndex]?.isAi;
  }
  if (
    p.type === 'gaston_swoon_choice' ||
    p.type === 'gaston_intimidating_result' ||
    p.type === 'gaston_hunters_instinct' ||
    p.type === 'hk_power_of_cauldron_premove' ||
    p.type === 'hk_show_me_cauldron_choice' ||
    p.type === 'hk_bargain_choice' ||
    p.type === 'hk_pig_keeper_choice'
  ) {
    return !state.players[state.activePlayerIndex]?.isAi;
  }
  if (
    p.type === 'hk_cauldron_start_discard' ||
    p.type === 'hk_only_moments_away_item' ||
    p.type === 'hk_witches_choice' ||
    p.type === 'hk_witches_discard'
  ) {
    return !state.players[p.playerIndex]?.isAi;
  }
  if (
    p.type === 'hk_gurgis_happy_day' ||
    p.type === 'hk_reunited_pick' ||
    p.type === 'hk_doli_move_heroes' ||
    p.type === 'lt_jaq_discard_item'
  ) {
    return !state.players[p.actorPlayerIndex]?.isAi;
  }
  if (
    p.type === 'lt_trap_hero_select' ||
    p.type === 'lt_and_one_more_discard'
  ) {
    return !state.players[p.playerIndex]?.isAi;
  }
  if (p.type === 'lt_vicious_jokes_pick') {
    return !state.players[p.ltPlayerIndex]?.isAi;
  }
  if (
    p.type === 'lt_key_activate_select' ||
    p.type === 'lt_invitation_peek' ||
    p.type === 'lt_cane_remove_slipper' ||
    p.type === 'lt_thief_pick' ||
    p.type === 'lt_never_go_back_order' ||
    p.type === 'lt_still_a_chance' ||
    p.type === 'lotso_bookworm_play' ||
    p.type === 'lotso_patrolling_pick' ||
    p.type === 'lotso_not_age_appropriate_pick' ||
    p.type === 'lotso_original_factory_dest' ||
    p.type === 'lotso_big_baby_place' ||
    p.type === 'lotso_stretch_move' ||
    p.type === 'syn_zero_point_attach' ||
    p.type === 'syn_containment_pick' ||
    p.type === 'syn_ident_please' ||
    p.type === 'syn_mirage_place'
  ) {
    return !state.players[state.activePlayerIndex]?.isAi;
  }
  if (
    p.type === 'lotso_wheres_your_kid_pick' ||
    p.type === 'syn_monologuing_discard' ||
    p.type === 'syn_bio_probe_defeat' ||
    p.type === 'syn_15_years_place' ||
    p.type === 'oogie_dice_roll' ||
    p.type === 'oogie_trick_or_treat_steal' ||
    p.type === 'oogie_santa_discard' ||
    p.type === 'oogie_mayor_place_hero'
  ) {
    return !state.players[p.playerIndex]?.isAi;
  }
  if (p.type === 'oogie_bats_recover') {
    return !state.players[p.playerIndex ?? state.activePlayerIndex]?.isAi;
  }
  if (
    p.type === 'oogie_making_christmastime_action' ||
    p.type === 'oogie_bagged_him_pick' ||
    p.type === 'oogie_bathtub_activate'
  ) {
    return !state.players[state.activePlayerIndex]?.isAi;
  }
  if (p.type === 'syn_teamwork_order' || p.type === 'oogie_set_things_right' || p.type === 'villain_choice') {
    return !state.players[p.actorPlayerIndex]?.isAi;
  }
  if (
    p.type === 'fate_choose' &&
    p.actorPlayerIndex !== undefined &&
    !state.players[p.actorPlayerIndex]?.isAi
  ) {
    return true;
  }
  return false;
}

/**
 * Returns true if the current pending interaction belongs to an AI player even during a Human player's turn
 * (for example, an AI opponent playing the top Fate card when Human Dr. Facilier defeats Eudora).
 */
export function isAiPendingActor(state: GameState): boolean {
  const p = state.pending;
  if (!p) return false;
  if (p.type === 'fate_choose' && p.actorPlayerIndex !== undefined) {
    return Boolean(state.players[p.actorPlayerIndex]?.isAi);
  }
  if (p.type === 'facilier_scry_fortune') {
    return Boolean(state.players[p.actorPlayerIndex]?.isAi);
  }
  if (p.type === 'louis_fortune_pick') {
    const actorIdx = p.opponentIndex ?? p.facilierPlayerIndex;
    return Boolean(state.players[actorIdx]?.isAi);
  }
  if (p.type === 'eudora_choose_opponent') {
    return Boolean(state.players[p.facilierPlayerIndex]?.isAi);
  }
  if (p.type === 'extravagant_pick_item') {
    return Boolean(state.players[p.playerIndex]?.isAi);
  }
  if (p.type === 'olivia_defeated_choose_opponent') {
    return Boolean(state.players[p.ratiganPlayerIndex]?.isAi);
  }
  if (p.type === 'basil_discard_item') {
    return Boolean(state.players[p.actorPlayerIndex]?.isAi);
  }
  if (p.type === 'yzma_pick_fate_deck') {
    const actorIdx = p.actorPlayerIndex ?? state.activePlayerIndex;
    return Boolean(state.players[actorIdx]?.isAi);
  }
  if (
    p.type === 'yzma_ferocity_defeat' ||
    p.type === 'cruella_devilish_defeat' ||
    p.type === 'gothel_duplicity_defeat' ||
    p.type === 'gothel_crown_choice' ||
    p.type === 'gothel_royal_guard_move' ||
    p.type === 'gothel_stabbington_rapunzel' ||
    p.type === 'gothel_recover_discard' ||
    p.type === 'gothel_let_down_hair'
  ) {
    const actorIdx = 'playerIndex' in p ? p.playerIndex : state.activePlayerIndex;
    return Boolean(state.players[actorIdx]?.isAi);
  }
  if (
    p.type === 'pete_mischief_recover' ||
    p.type === 'pete_outrage_move'
  ) {
    return Boolean(state.players[p.playerIndex]?.isAi);
  }
  if (
    p.type === 'pete_bandit_extra' ||
    p.type === 'pete_horse_move' ||
    p.type === 'pete_parrot_recover' ||
    p.type === 'pete_sneaky_pete_scry' ||
    p.type === 'pete_air_strike_select' ||
    p.type === 'pete_cricket_move' ||
    p.type === 'mim_not_cheating_order' ||
    p.type === 'mim_battle_wits_discard' ||
    p.type === 'mim_make_rules_pick'
  ) {
    return Boolean(state.players[state.activePlayerIndex]?.isAi);
  }
  if (p.type === 'mim_sporting_chance_recover') {
    return Boolean(state.players[p.playerIndex]?.isAi);
  }
  if (p.type === 'gaston_remove_obstacles' || p.type === 'gaston_replace_obstacles') {
    return Boolean(state.players[p.playerIndex]?.isAi);
  }
  if (p.type === 'gaston_beast_push_allies') {
    return Boolean(state.players[p.actorPlayerIndex]?.isAi);
  }
  if (
    p.type === 'gaston_swoon_choice' ||
    p.type === 'gaston_intimidating_result' ||
    p.type === 'gaston_hunters_instinct' ||
    p.type === 'hk_power_of_cauldron_premove' ||
    p.type === 'hk_show_me_cauldron_choice' ||
    p.type === 'hk_bargain_choice' ||
    p.type === 'hk_pig_keeper_choice'
  ) {
    return Boolean(state.players[state.activePlayerIndex]?.isAi);
  }
  if (
    p.type === 'hk_cauldron_start_discard' ||
    p.type === 'hk_only_moments_away_item' ||
    p.type === 'hk_witches_choice' ||
    p.type === 'hk_witches_discard'
  ) {
    return Boolean(state.players[p.playerIndex]?.isAi);
  }
  if (
    p.type === 'hk_gurgis_happy_day' ||
    p.type === 'hk_reunited_pick' ||
    p.type === 'hk_doli_move_heroes' ||
    p.type === 'lt_jaq_discard_item'
  ) {
    return Boolean(state.players[p.actorPlayerIndex]?.isAi);
  }
  if (
    p.type === 'lt_trap_hero_select' ||
    p.type === 'lt_and_one_more_discard'
  ) {
    return Boolean(state.players[p.playerIndex]?.isAi);
  }
  if (p.type === 'lt_vicious_jokes_pick') {
    return Boolean(state.players[p.ltPlayerIndex]?.isAi);
  }
  if (
    p.type === 'lt_key_activate_select' ||
    p.type === 'lt_invitation_peek' ||
    p.type === 'lt_cane_remove_slipper' ||
    p.type === 'lt_thief_pick' ||
    p.type === 'lt_never_go_back_order' ||
    p.type === 'lt_still_a_chance' ||
    p.type === 'lotso_bookworm_play' ||
    p.type === 'lotso_patrolling_pick' ||
    p.type === 'lotso_not_age_appropriate_pick' ||
    p.type === 'lotso_original_factory_dest' ||
    p.type === 'lotso_big_baby_place' ||
    p.type === 'lotso_stretch_move' ||
    p.type === 'syn_zero_point_attach' ||
    p.type === 'syn_containment_pick' ||
    p.type === 'syn_ident_please' ||
    p.type === 'syn_mirage_place'
  ) {
    return Boolean(state.players[state.activePlayerIndex]?.isAi);
  }
  if (
    p.type === 'lotso_wheres_your_kid_pick' ||
    p.type === 'syn_monologuing_discard' ||
    p.type === 'syn_bio_probe_defeat' ||
    p.type === 'syn_15_years_place' ||
    p.type === 'oogie_dice_roll' ||
    p.type === 'oogie_trick_or_treat_steal' ||
    p.type === 'oogie_santa_discard' ||
    p.type === 'oogie_mayor_place_hero'
  ) {
    return Boolean(state.players[p.playerIndex]?.isAi);
  }
  if (p.type === 'oogie_bats_recover') {
    return Boolean(state.players[p.playerIndex ?? state.activePlayerIndex]?.isAi);
  }
  if (
    p.type === 'oogie_making_christmastime_action' ||
    p.type === 'oogie_bagged_him_pick' ||
    p.type === 'oogie_bathtub_activate'
  ) {
    return Boolean(state.players[state.activePlayerIndex]?.isAi);
  }
  if (p.type === 'syn_teamwork_order' || p.type === 'oogie_set_things_right' || p.type === 'villain_choice') {
    return Boolean(state.players[p.actorPlayerIndex]?.isAi);
  }
  if (p.type === 'cruella_add_puppy_supply') {
    const actorIdx = p.playerIndex ?? state.activePlayerIndex;
    return Boolean(state.players[actorIdx]?.isAi);
  }
  if (
    p.type === 'lawrence_move_prompt' ||
    p.type === 'illusion_powder_clean' ||
    p.type === 'voodoo_dolls_move_hero' ||
    p.type === 'terror_recover_card' ||
    p.type === 'desperation_pick_fortune' ||
    p.type === 'injustice_scry'
  ) {
    return Boolean(state.players[p.playerIndex]?.isAi);
  }
  return false;
}

/**
 * Executes ONE discrete AI step so the UI can animate and narrate each beat clearly.
 * Wrapped in defensive error/softlock recovery so an AI turn can never freeze permanently.
 */
export function computeNextAiStep(state: GameState): GameState {
  if (state.status !== 'playing') return state;
  if (isWaitingForHumanPending(state)) return state;

  const activePlayer = state.players[state.activePlayerIndex];
  const aiPendingOverride = isAiPendingActor(state);
  if (!activePlayer?.isAi && !aiPendingOverride) return state;

  const player = activePlayer;

  try {
    const next = computeNextAiStepInner(state, player);
    if (next === state) {
      console.error('[AI] Step returned unchanged state — forcing safe recovery:', {
        villainId: player.villainId,
        playerIndex: state.activePlayerIndex,
        location: player.currentLocation,
        phase: state.phase,
        pending: state.pending,
        power: player.power,
      });
      if (state.pending) {
        return { ...state, pending: null };
      }
      if (state.phase === 'move') {
        const fallbackLoc = player.locations.findIndex(
          (l, i) => !l.locked && i !== player.currentLocation && canVillainMoveToLocation(player, i)
        );
        if (fallbackLoc >= 0) return moveVillain(state, fallbackLoc);
      }
      return endTurn({ ...state, pending: null });
    }
    return next;
  } catch (err) {
    console.error('[AI] Uncaught exception during AI step — recovering turn cleanly:', err, {
      villainId: player.villainId,
      playerIndex: state.activePlayerIndex,
      location: player.currentLocation,
      phase: state.phase,
      pending: state.pending,
      power: player.power,
    });
    if (state.pending) {
      return { ...state, pending: null };
    }
    return endTurn({ ...state, pending: null });
  }
}

function computeNextAiStepInner(state: GameState, player: PlayerState): GameState {

  // Close take_the_shot result modal if open
  if (state.pending?.type === 'take_the_shot_result') {
    return { ...state, pending: null };
  }

  // Step 1: Resolve any open pending interaction FIRST (including Raven / Sheriff pre-move actions during 'move' phase!)
  const pending = state.pending;
  if (pending) {
    if (pending.type === 'villain_choice') {
      const optionId = pickAiNewVillainChoice(pending);
      return resolveNewVillainChoice(state, optionId);
    }
    switch (pending.type) {
      case 'sheriff_premove': {
        const sheriffFrom = player.locations.findIndex((l) =>
          l.allies.some((a) => a.effectKey === 'sheriff_premove')
        );
        const heroLocIdx = player.locations.findIndex(
          (l, idx) => idx !== sheriffFrom && !l.locked && l.heroes.length > 0
        );
        const fallbackIdx = player.locations.findIndex(
          (l, idx) => idx !== sheriffFrom && !l.locked
        );
        const target = heroLocIdx >= 0 ? heroLocIdx : fallbackIdx;
        if (target >= 0) return resolveSheriffPreMove(state, target);
        return { ...state, pending: null };
      }

      case 'raven_premove': {
        const ravenFrom = player.locations.findIndex((l) =>
          l.allies.some((a) => a.effectKey === 'raven_premove')
        );
        let bestDest = -1;
        let bestScore = -1;
        player.locations.forEach((loc, idx) => {
          if (loc.locked || idx === ravenFrom) return;
          const usable = getRavenAvailableActions(player, idx).filter((s) =>
            isRavenActionUsable(player, s)
          );
          let sc = usable.length;
          if (usable.some((s) => s.type === 'play_card') && chooseBestCardToPlay(player)) sc += 8;
          if (usable.some((s) => s.type === 'gain_power')) sc += 6;
          if (usable.some((s) => s.type === 'vanquish')) sc += 7;
          if (sc > bestScore) {
            bestScore = sc;
            bestDest = idx;
          }
        });
        if (bestDest >= 0) return resolveRavenMove(state, bestDest);
        return { ...state, pending: null };
      }

      case 'raven_choose_action': {
        const usable = getRavenAvailableActions(player, pending.locationIndex).filter((s) =>
          isRavenActionUsable(player, s)
        );
        const order = ['vanquish', 'play_card', 'gain_power', 'move_hero', 'move_item_ally', 'discard'];
        for (const t of order) {
          const match = usable.find((s) => s.type === t);
          if (!match) continue;
          if (t === 'play_card' && !chooseBestCardToPlay(player)) continue;
          return resolveRavenAction(state, match.id);
        }
        return skipRavenAction(state);
      }

      case 'dragon_form_select_hero': {
        let bestTarget: { locIdx: number; heroUid: string; str: number } | null = null;
        player.locations.forEach((loc, locIdx) => {
          loc.heroes.forEach((h) => {
            if (isHeroProtectedByDisguise(h)) return;
            const str = getHeroEffectiveStrength(loc, h, player);
            if (str <= 3 && (!bestTarget || str > bestTarget.str)) {
              bestTarget = { locIdx, heroUid: h.uid, str };
            }
          });
        });
        if (bestTarget) {
          const picked = bestTarget as { locIdx: number; heroUid: string; str: number };
          return resolveDragonForm(state, picked.locIdx, picked.heroUid);
        }
        return resolveDragonForm(state, null, null);
      }

      case 'play_card_select': {
        const pick = chooseBestCardToPlay(
          player,
          state.difficulty,
          state.rngSeed + state.turnNumber * 19 + player.playerIndex * 5
        );
        if (!pick) return { ...state, pending: null };
        const selected = selectCardToPlay(state, pick.card.uid);
        if (selected.pending?.type === 'play_card_target') {
          return resolvePlayCard(selected, pick.card.uid, pick.targetLoc);
        }
        return selected;
      }

      case 'play_card_target': {
        const card = player.hand.find((c) => c.uid === pending.cardUid);
        if (!card) return { ...state, pending: null };
        const forcedLoc =
          card.defId === 'pt_bank_loot'
            ? 0
            : card.defId === 'pt_jalopy'
              ? 1
              : card.defId === 'pt_stolen_cargo'
                ? 2
                : card.defId === 'pt_steamboat_willie'
                  ? 3
                  : null;
        const pick = chooseBestCardToPlay(
          player,
          state.difficulty,
          state.rngSeed + state.turnNumber * 19 + player.playerIndex * 5
        );
        const targetLoc =
          forcedLoc !== null
            ? forcedLoc
            : pick && pick.card.uid === card.uid
              ? pick.targetLoc
              : Math.max(
                  0,
                  player.locations.findIndex(
                    (l, idx) => !l.locked && canNewVillainPlayCardAtLocation(player, card, idx)
                  )
                );
        return resolvePlayCard(state, card.uid, targetLoc);
      }

      case 'play_card_attach_ally': {
        const cardUid = pending.cardUid;
        let bestAlly: { locIdx: number; uid: string; score: number } | null = null;
        player.locations.forEach((loc, locIdx) => {
          loc.allies.forEach((ally) => {
            // Official rule: Spear / ally Items cannot be attached to a Wicket!
            if (ally.isWicket) return;
            const score = (ally.strength ?? 1) + (loc.heroes.length > 0 ? 4 : 0);
            if (!bestAlly || score > bestAlly.score) {
              bestAlly = { locIdx, uid: ally.uid, score };
            }
          });
        });
        if (bestAlly) {
          const picked = bestAlly as { locIdx: number; uid: string; score: number };
          return resolveAttachItemToAlly(state, cardUid, picked.locIdx, picked.uid);
        }
        return { ...state, pending: null };
      }

      case 'convert_guards_select': {
        const targetPlayer = state.players[pending.playerIndex];
        const convertible = getConvertibleCardGuards(targetPlayer);
        const sorted = [...convertible].sort((a, b) => {
          const aNeeds = targetPlayer.locations[a.locIdx].allies.some((x) => x.isWicket) ? 0 : 1;
          const bNeeds = targetPlayer.locations[b.locIdx].allies.some((x) => x.isWicket) ? 0 : 1;
          return bNeeds - aNeeds || (b.ally.strength ?? 0) - (a.ally.strength ?? 0);
        });
        const pickedUids = sorted.slice(0, pending.maxCount).map((x) => x.ally.uid);
        return resolveConvertGuards(state, pickedUids);
      }

      case 'shrink_select_heroes': {
        const targetPlayer = state.players[pending.playerIndex];
        const shrinkable: Array<{ uid: string; score: number }> = [];
        targetPlayer.locations.forEach((loc) => {
          loc.heroes.forEach((h) => {
            const ok =
              pending.mode === 'fury' ? canFuryShrinkHero(h) : canShrinkOrNormalizeHero(h);
            if (!ok) return;
            let score = getHeroEffectiveStrength(loc, h, targetPlayer);
            if (h.effectKey === 'dodo_block_wicket') score += 8;
            if (h.effectKey === 'rabbit_activate_tax') score += 6;
            if (h.sizeState === 'enlarged') score += 5;
            shrinkable.push({ uid: h.uid, score });
          });
        });
        shrinkable.sort((a, b) => b.score - a.score);
        const pickedUids = shrinkable.slice(0, pending.maxCount).map((x) => x.uid);
        if (pickedUids.length > 0) {
          return resolveShrinkHeroes(state, pickedUids);
        }
        return { ...state, pending: null };
      }

      case 'off_with_head_select_hero': {
        // Official rule: Off With Your Head defeats a Hero with Strength 4 or less (and not protected by Disguise).
        let bestHero: { locIdx: number; heroUid: string; score: number } | null = null;
        player.locations.forEach((loc, locIdx) => {
          loc.heroes.forEach((h) => {
            if (isHeroProtectedByDisguise(h)) return;
            const effStr = getHeroEffectiveStrength(loc, h, player);
            if (effStr > 4) return;
            let score = effStr * 2;
            if (h.effectKey === 'dodo_block_wicket') score += 12;
            if (h.effectKey === 'rabbit_activate_tax') score += 10;
            if (h.effectKey === 'cheshire_cat_wickets') score += 8;
            if (!bestHero || score > bestHero.score) {
              bestHero = { locIdx, heroUid: h.uid, score };
            }
          });
        });
        if (bestHero) {
          const picked = bestHero as { locIdx: number; heroUid: string; score: number };
          const resolved = resolveOffWithHead(state, picked.locIdx, picked.heroUid);
          if (resolved !== state) return resolved;
        }
        return { ...state, pending: null };
      }

      case 'imprison_select_hero': {
        const cardUid = pending.cardUid;
        let bestTarget: { locIdx: number; heroUid: string; str: number } | null = null;
        for (let locIdx = 0; locIdx < 3; locIdx++) {
          const loc = player.locations[locIdx];
          for (const hero of loc.heroes) {
            if (hero.effectKey === 'no_jail') continue;
            const str = getHeroEffectiveStrength(loc, hero, player);
            if (!bestTarget || str > bestTarget.str) {
              bestTarget = { locIdx, heroUid: hero.uid, str };
            }
          }
        }
        if (bestTarget) {
          return resolveImprisonHero(state, cardUid, bestTarget.locIdx, bestTarget.heroUid);
        }
        return { ...state, pending: null };
      }

      case 'set_trap_move_ally': {
        // Try moving an ally from a Hero-free location to a location with a Hero
        let movePlan: { fromLocationIndex: number; allyUid: string; toLocationIndex: number } | null =
          null;
        const heroLocIdx = player.locations.findIndex((l) => l.heroes.length > 0);
        if (heroLocIdx >= 0) {
          for (let idx = 0; idx < player.locations.length; idx++) {
            if (idx === heroLocIdx) continue;
            const ally = player.locations[idx].allies.find((a) => !a.isWicket);
            if (ally) {
              movePlan = {
                fromLocationIndex: idx,
                allyUid: ally.uid,
                toLocationIndex: heroLocIdx,
              };
              break;
            }
          }
        }
        return resolveSetTrapMove(state, movePlan);
      }

      case 'aye_aye_sir_select': {
        for (let i = 0; i < player.locations.length; i++) {
          const ally = player.locations[i].allies.find((a) => !a.isWicket);
          if (!ally) continue;
          const candidates = [i - 1, i + 1].filter(
            (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
          );
          if (candidates.length > 0) {
            const heroDest = candidates.find((d) => player.locations[d].heroes.length > 0);
            const dest = heroDest ?? candidates[0];
            return resolveAyeAyeSir(state, i, ally.uid, dest);
          }
        }
        return { ...state, pending: null };
      }

      case 'give_them_a_scare_resolve': {
        const pan = pending.topTwo.find((c) => c.effectKey === 'peter_pan_target');
        if (pan) {
          const ordered = [pan.uid, ...pending.topTwo.filter((c) => c.uid !== pan.uid).map((c) => c.uid)];
          return resolveGiveThemAScare(state, 'return_order', ordered);
        }
        return resolveGiveThemAScare(state, 'discard_both');
      }

      case 'hook_reveal_hero_place': {
        if (pending.mode === 'obsession') {
          return resolveHookRevealHero(state, null);
        }
        const preferred = [1, 2, 3, 0].find((idx) => !player.locations[idx].locked) ?? 0;
        return resolveHookRevealHero(state, preferred);
      }

      case 'mr_starkey_move_hero': {
        const fromIdx = pending.locationIndex;
        const fromLoc = player.locations[fromIdx];
        const pan = fromLoc.heroes.find((h) => h.effectKey === 'peter_pan_target');
        if (pan && fromIdx > 0 && !player.locations[fromIdx - 1].locked) {
          return resolveMrStarkeyMoveHero(state, pan.uid, fromIdx - 1);
        }
        return resolveMrStarkeyMoveHero(state, null);
      }

      case 'hypnotize_select_hero': {
        const targets = getHypnotizableHeroes(player);
        const preferred =
          targets.find((t) => t.hero.defId === 'jf_f_genie') ??
          [...targets].sort((a, b) => b.cost - a.cost)[0];
        if (preferred) {
          return resolveHypnotizeHero(state, preferred.locIdx, preferred.hero.uid);
        }
        return { ...state, pending: null };
      }

      case 'snake_select_hero': {
        const targets = getSnakeEligibleHeroes(player);
        const preferred =
          targets.find((t) => (t.hero.stolenItems?.length ?? 0) > 0) ??
          targets.find((t) => t.hero.effectKey === 'carpet_must_defeat_first') ??
          [...targets].sort((a, b) => b.str - a.str)[0];
        if (preferred) {
          return resolveSnakeAmI(state, preferred.locIdx, preferred.hero.uid);
        }
        return { ...state, pending: null };
      }

      case 'scrying_choose_type': {
        const hasScarabOrUnlocked = !player.locations[3]?.locked;
        const hasLamp =
          player.hand.some((c) => c.defId === 'jf_lamp') ||
          player.locations.some((l) => l.items.some((i) => i.defId === 'jf_lamp'));
        const choice: 'item' | 'ally' = !hasScarabOrUnlocked || !hasLamp ? 'item' : 'ally';
        return resolveScrying(state, choice);
      }

      case 'necessary_sacrifice_select': {
        const targets = getNecessarySacrificeTargets(player);
        const safe = targets.filter(
          (t) =>
            t.card.defId !== 'jf_lamp' &&
            t.card.defId !== 'jf_scarab' &&
            t.card.defId !== 'jf_f_genie'
        );
        const pick =
          safe.find((t) => t.card.effectKey === 'gazeem_recover_item') ??
          safe[0] ??
          targets[0];
        if (pick) {
          return resolveNecessarySacrifice(state, {
            kind: pick.kind,
            locIdx: pick.locIdx,
            uid: pick.card.uid,
            allyUid: pick.allyUid,
          });
        }
        return { ...state, pending: null };
      }

      case 'sorcerous_power_move': {
        if (pending.step === 'hero') {
          for (let i = 0; i < player.locations.length; i++) {
            const hero = player.locations[i].heroes[0];
            if (!hero) continue;
            const dest = player.locations.findIndex((l, idx) => !l.locked && idx !== i);
            if (dest >= 0) {
              return resolveSorcerousPowerStep(state, { fromLocIdx: i, uid: hero.uid, toLocIdx: dest });
            }
          }
          return resolveSorcerousPowerStep(state, null);
        }
        // ally step
        const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
        for (let i = 0; i < player.locations.length; i++) {
          const ally = player.locations[i].allies.find((a) => !a.isWicket);
          if (!ally) continue;
          const dest =
            heroLoc >= 0 && heroLoc !== i
              ? heroLoc
              : player.locations.findIndex((l, idx) => !l.locked && idx !== i);
          if (dest >= 0) {
            return resolveSorcerousPowerStep(state, { fromLocIdx: i, uid: ally.uid, toLocIdx: dest });
          }
        }
        return resolveSorcerousPowerStep(state, null);
      }

      case 'iago_activate_move': {
        const fromIdx = pending.locationIndex;
        const fromLoc = player.locations[fromIdx];
        const lamp = fromLoc.items.find((i) => i.defId === 'jf_lamp');
        const chosenItem = lamp ?? fromLoc.items[0];
        const candidates = [fromIdx - 1, fromIdx + 1].filter(
          (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
        );
        if (chosenItem && candidates.length > 0) {
          const dest = lamp && candidates.includes(fromIdx - 1) ? fromIdx - 1 : candidates[0];
          return resolveIagoActivate(state, chosenItem.uid, dest);
        }
        return { ...state, pending: null };
      }

      case 'gazeem_recover_item': {
        const item = player.villainDiscard.find((c) => c.type === 'item');
        return resolveGazeemRecoverItem(state, item ? item.uid : null);
      }

      case 'manipulation_recover_card': {
        const card = player.villainDiscard[player.villainDiscard.length - 1];
        if (card) return resolveManipulationRecover(state, card.uid);
        return { ...state, pending: null };
      }

      case 'binding_contract_select_hero': {
        const card = player.hand.find((c) => c.uid === pending.cardUid);
        if (!card) return { ...state, pending: null };
        const targets = getBindingContractEligibleHeroes(player, card);
        const pick =
          targets.find((t) => t.hero.defId === 'ur_f_triton') ??
          targets.find((t) => t.hero.defId === 'ur_f_ariel') ??
          targets[0];
        if (pick) return resolveBindingContract(state, pick.locIdx, pick.hero.uid);
        return { ...state, pending: null };
      }

      case 'change_form_select_lock': {
        const currentLock = getUrsulaLockLocationIndex(player);
        const nextLock: 0 | 3 = currentLock === 0 ? 3 : 0;
        return resolveChangeForm(state, nextLock);
      }

      case 'grow_giant_select_action': {
        const options = getGrowGiantAvailableActions(player);
        const order = [
          'move_hero',
          'play_card',
          'activate',
          'gain_power',
          'move_item_ally',
          'fate',
          'discard',
        ];
        for (const t of order) {
          const match = options.find((o) => o.slot.type === t);
          if (match) return resolveGrowGiantAction(state, match.locIdx, match.slot.id);
        }
        return { ...state, pending: null };
      }

      case 'opportunist_recover_card': {
        const eligible = getOpportunistEligibleCards(player, pending.cardUid);
        const priority = [
          'ur_trident',
          'ur_crown',
          'ur_whirlpool',
          'ur_poor_souls',
          'ur_change_form',
          'ur_grow_giant',
          'ur_contract_lair',
          'ur_contract_ship',
          'ur_contract_shore',
          'ur_contract_palace',
        ];
        let picked = eligible[eligible.length - 1];
        for (const id of priority) {
          const m = eligible.find((c) => c.defId === id);
          if (m) {
            picked = m;
            break;
          }
        }
        if (picked) return resolveOpportunistRecover(state, picked.uid);
        return { ...state, pending: null };
      }

      case 'whirlpool_select_hero': {
        const targets = getWhirlpoolEligibleHeroes(player);
        // 1. Try to defeat a contracted Hero (Triton first!)
        const sortedTargets = [...targets].sort((a, b) => {
          const scoreA = a.hero.defId === 'ur_f_triton' ? 10 : a.hero.defId === 'ur_f_ariel' ? 8 : 1;
          const scoreB = b.hero.defId === 'ur_f_triton' ? 10 : b.hero.defId === 'ur_f_ariel' ? 8 : 1;
          return scoreB - scoreA;
        });
        for (const t of sortedTargets) {
          for (const contract of t.hero.bindingContracts ?? []) {
            const dest = getBindingContractTargetLocIdx(contract);
            if (dest !== null && dest !== t.locIdx && !player.locations[dest].locked) {
              return resolveWhirlpool(state, t.locIdx, t.hero.uid, dest);
            }
          }
        }
        // 2. Otherwise move any eligible Hero to another unlocked location
        const first = sortedTargets[0];
        if (first) {
          const dest = player.locations.findIndex((l, idx) => !l.locked && idx !== first.locIdx);
          if (dest >= 0) return resolveWhirlpool(state, first.locIdx, first.hero.uid, dest);
        }
        return { ...state, pending: null };
      }

      case 'poor_souls_move_heroes': {
        const heroUid = pending.remainingHeroUids[0];
        if (!heroUid) return { ...state, pending: null };
        const fromIdx = player.locations.findIndex((l) => l.heroes.some((h) => h.uid === heroUid));
        if (fromIdx < 0) return resolvePoorUnfortunateSoulsStep(state, { heroUid, skip: true });
        const hero = player.locations[fromIdx].heroes.find((h) => h.uid === heroUid)!;
        const adj = [fromIdx - 1, fromIdx + 1].filter(
          (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
        );
        if (adj.length === 0) return resolvePoorUnfortunateSoulsStep(state, { heroUid, skip: true });
        // Prefer direct contract defeat, then moving closer to contract target
        const contractTargets = (hero.bindingContracts ?? [])
          .map((c) => getBindingContractTargetLocIdx(c))
          .filter((x): x is number => x !== null);
        const directKill = adj.find((d) => contractTargets.includes(d));
        if (directKill !== undefined) {
          return resolvePoorUnfortunateSoulsStep(state, { heroUid, toLocIdx: directKill });
        }
        if (contractTargets.length > 0) {
          const bestStep = [...adj].sort(
            (a, b) => Math.abs(a - contractTargets[0]) - Math.abs(b - contractTargets[0])
          )[0];
          return resolvePoorUnfortunateSoulsStep(state, { heroUid, toLocIdx: bestStep });
        }
        return resolvePoorUnfortunateSoulsStep(state, { heroUid, toLocIdx: adj[0] });
      }

      case 'flotsam_jetsam_move_hero': {
        const fromIdx = pending.locationIndex;
        const fromLoc = player.locations[fromIdx];
        const adj = [fromIdx - 1, fromIdx + 1].filter(
          (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
        );
        if (adj.length > 0 && fromLoc.heroes.length > 0) {
          for (const h of fromLoc.heroes) {
            const targets = (h.bindingContracts ?? [])
              .map((c) => getBindingContractTargetLocIdx(c))
              .filter((x): x is number => x !== null);
            const killDest = adj.find((d) => targets.includes(d));
            if (killDest !== undefined) {
              return resolveFlotsamJetsamMove(state, h.uid, killDest);
            }
          }
          const contracted = fromLoc.heroes.find((h) => (h.bindingContracts?.length ?? 0) > 0);
          if (contracted) {
            const target = getBindingContractTargetLocIdx(contracted.bindingContracts![0]) ?? adj[0];
            const bestStep = [...adj].sort(
              (a, b) => Math.abs(a - target) - Math.abs(b - target)
            )[0];
            return resolveFlotsamJetsamMove(state, contracted.uid, bestStep);
          }
          return resolveFlotsamJetsamMove(state, fromLoc.heroes[0].uid, adj[0]);
        }
        return { ...state, pending: null };
      }

      case 'crown_activate_fate': {
        const scary = new Set([
          'ur_f_ariel',
          'ur_f_sebastian',
          'ur_f_grimsby',
          'ur_f_triton',
          'ur_f_snarfblat',
        ]);
        const hasScary = pending.topTwo.some((c) => scary.has(c.defId));
        return resolveCrownActivateFate(state, hasScary ? 'discard_both' : 'keep_order');
      }

      case 'mortality_potion_select_hero': {
        let best: { locIdx: number; heroUid: string; score: number } | null = null;
        player.locations.forEach((loc, locIdx) => {
          loc.heroes.forEach((h) => {
            const sc =
              getHeroEffectiveStrength(loc, h, player) +
              (h.effectKey === 'hercules_block_titans' ? 12 : 0) +
              (h.effectKey === 'zeus_trap_titan' ? 10 : 0);
            if (!best || sc > best.score) best = { locIdx, heroUid: h.uid, score: sc };
          });
        });
        if (best) {
          const picked = best as { locIdx: number; heroUid: string; score: number };
          return resolveMortalityPotion(state, picked.locIdx, picked.heroUid);
        }
        return { ...state, pending: null };
      }

      case 'achilles_heel_select_hero': {
        let best: { locIdx: number; heroUid: string; score: number } | null = null;
        player.locations.forEach((loc, locIdx) => {
          loc.heroes.forEach((h) => {
            const sc =
              getHeroEffectiveStrength(loc, h, player) +
              (h.effectKey === 'hercules_block_titans' ? 12 : 0) +
              (h.effectKey === 'zeus_trap_titan' ? 10 : 0);
            if (!best || sc > best.score) best = { locIdx, heroUid: h.uid, score: sc };
          });
        });
        if (best) {
          const picked = best as { locIdx: number; heroUid: string; score: number };
          return resolveAchillesHeel(state, picked.locIdx, picked.heroUid);
        }
        return { ...state, pending: null };
      }

      case 'get_ready_rumble_select': {
        const movable = getUntrappedMovableTitans(player).sort((a, b) => b.locIdx - a.locIdx);
        // Try moving 2 spaces right toward Olympus if power >= 5 and destination doesn't have Zeus
        if (player.power >= 5) {
          for (const t of movable) {
            const dest2 = t.locIdx + 2;
            if (dest2 <= 3 && !player.locations[dest2].locked && !hasZeusAtLocation(player.locations[dest2])) {
              return resolveGetReadyRumble(state, t.locIdx, t.titan.uid, dest2);
            }
          }
        }
        // Try moving 1 space right avoiding Zeus
        for (const t of movable) {
          const dest1 = t.locIdx + 1;
          if (dest1 <= 3 && !player.locations[dest1].locked && !hasZeusAtLocation(player.locations[dest1])) {
            return resolveGetReadyRumble(state, t.locIdx, t.titan.uid, dest1);
          }
        }
        // Fallback: any legal 1-space move
        for (const t of movable) {
          const cand = [t.locIdx + 1, t.locIdx - 1].find(
            (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
          );
          if (cand !== undefined) {
            return resolveGetReadyRumble(state, t.locIdx, t.titan.uid, cand);
          }
        }
        return { ...state, pending: null };
      }

      case 'planets_align_select': {
        const trapped = getTrappedTitans(player).sort((a, b) => b.locIdx - a.locIdx);
        const maxCount = Math.min(trapped.length, player.power);
        if (maxCount > 0) {
          return resolvePlanetsAlign(
            state,
            trapped.slice(0, maxCount).map((t) => t.titan.uid)
          );
        }
        return { ...state, pending: null };
      }

      case 'chariot_select_move': {
        let bestDest = -1;
        let bestScore = -1;
        player.locations.forEach((loc, idx) => {
          if (loc.locked || idx === pending.chariotLocIdx) return;
          const avail = getChariotAvailableActions(player, idx);
          if (avail.length === 0) return;
          let sc = avail.length;
          if (avail.some((s) => s.type === 'move_item_ally') && getUntrappedMovableTitans(player).some((t) => t.locIdx < 3)) {
            sc += 18;
          }
          if (avail.some((s) => s.type === 'play_card') && chooseBestCardToPlay(player)) sc += 12;
          if (avail.some((s) => s.type === 'vanquish') && hasValidVanquish(player)) sc += 14;
          if (avail.some((s) => s.type === 'gain_power')) sc += 8;
          if (sc > bestScore) {
            bestScore = sc;
            bestDest = idx;
          }
        });
        if (bestDest >= 0) return resolveChariotMove(state, bestDest);
        return { ...state, pending: null };
      }

      case 'chariot_select_action': {
        const avail = getChariotAvailableActions(player, pending.locationIndex);
        const order = ['move_item_ally', 'vanquish', 'play_card', 'gain_power', 'discard'];
        for (const t of order) {
          const match = avail.find((s) => s.type === t);
          if (!match) continue;
          if (t === 'play_card' && !chooseBestCardToPlay(player)) continue;
          if (t === 'vanquish' && !hasValidVanquish(player)) continue;
          return resolveChariotAction(state, match.id);
        }
        return skipChariotAction(state);
      }

      case 'titan_pyros_untrap': {
        const trapped = player.locations[pending.locationIndex]?.allies.find(
          (a) => a.type === 'titan' && a.trapped && a.uid !== pending.pyrosUid
        );
        return resolvePyrosUntrap(state, trapped ? trapped.uid : null);
      }

      case 'titan_stratos_move_hero': {
        const loc = player.locations[pending.locationIndex];
        const hero =
          loc?.heroes.find((h) => h.effectKey === 'hercules_block_titans') ??
          loc?.heroes.find((h) => h.effectKey === 'zeus_trap_titan') ??
          loc?.heroes[0];
        const adj = [pending.locationIndex - 1, pending.locationIndex + 1].filter(
          (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
        );
        if (hero && adj.length > 0) {
          return resolveStratosMoveHero(state, hero.uid, adj[0]);
        }
        return resolveStratosMoveHero(state, null);
      }

      case 'pain_move_hero': {
        const fromLoc = player.locations[pending.fromLocIdx];
        const hero =
          pending.toLocIdx < pending.fromLocIdx
            ? fromLoc?.heroes.find(
                (h) =>
                  h.effectKey === 'hercules_block_titans' || h.effectKey === 'zeus_trap_titan'
              )
            : undefined;
        return resolvePainMoveHero(state, hero ? hero.uid : null);
      }

      case 'rage_move_hero': {
        for (let i = player.locations.length - 1; i >= 0; i--) {
          const loc = player.locations[i];
          const hero =
            loc.heroes.find((h) => h.effectKey === 'hercules_block_titans') ??
            loc.heroes.find((h) => h.effectKey === 'zeus_trap_titan') ??
            loc.heroes[0];
          if (!hero) continue;
          const adj = [i - 1, i + 1].filter(
            (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
          );
          if (adj.length > 0) {
            return resolveRageMoveHero(state, i, hero.uid, adj[0]);
          }
        }
        return { ...state, pending: null };
      }

      case 'brew_poison_select': {
        const tax = getBashfulBrewTax(player);
        const maxBrew = player.power - tax;
        if (maxBrew <= 0) return { ...state, pending: null };
        const desired = Math.max(1, Math.min(maxBrew, Math.max(2, 6 - (player.poison ?? 0))));
        return resolveBrewPoison(state, desired);
      }

      case 'take_a_bite_select_hero': {
        const targets = getTakeABiteEligibleHeroes(player);
        const pick =
          targets.find((t) => t.hero.effectKey === 'snow_white_hero') ??
          targets.find((t) => t.hero.effectKey === 'doc_must_defeat_first') ??
          [...targets].sort((a, b) => b.poisonCost - a.poisonCost)[0];
        if (pick) return resolveTakeABite(state, pick.hero.uid);
        return { ...state, pending: null };
      }

      case 'black_magic_pick': {
        const eligible = getBlackMagicEligibleCards(player);
        const playedSet = new Set((player.playedIngredients ?? []).map((c) => c.defId));
        const pick =
          eligible.find((e) => e.card.type === 'ingredient' && !playedSet.has(e.card.defId)) ??
          eligible.find((e) => e.card.effectKey === 'magic_mirror') ??
          eligible.find((e) => e.card.effectKey === 'throne_activate') ??
          eligible[eligible.length - 1];
        if (pick) return resolveBlackMagic(state, pick.source, pick.card.uid);
        return { ...state, pending: null };
      }

      case 'thunderbolt_pick_ingredient': {
        const eligible = getThunderboltEligibleIngredients(player);
        const heroLocCount = player.locations.filter((l) => l.heroes.length > 0).length;
        const pick =
          (heroLocCount >= 2
            ? eligible.find((e) => e.card.effectKey === 'ing_old_hags_cackle')
            : undefined) ??
          eligible.find((e) => e.card.effectKey === 'ing_black_of_night') ??
          eligible.find((e) => e.card.effectKey === 'ing_mummy_dust') ??
          eligible[0];
        if (pick) return resolveThunderbolt(state, pick.card.defId);
        return { ...state, pending: null };
      }

      case 'scream_of_fright_select': {
        // Official Scream of Fright: choose an unlocked location, move each Hero (strength <= 3) to an adjacent unlocked location (0 moves allowed!).
        let bestFrom = player.locations.findIndex((l) => !l.locked);
        let bestMoves: Array<{ heroUid: string; toLocIdx: number }> = [];
        for (let i = 0; i < player.locations.length; i++) {
          const loc = player.locations[i];
          if (loc.locked) continue;
          const adj = [i - 1, i + 1].filter(
            (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
          );
          if (adj.length === 0) continue;
          const eligibleHeroes = loc.heroes.filter(
            (h) => getHeroEffectiveStrength(loc, h, player) <= 3
          );
          if (eligibleHeroes.length > bestMoves.length) {
            bestFrom = i;
            bestMoves = eligibleHeroes.map((h) => ({ heroUid: h.uid, toLocIdx: adj[0] }));
          }
        }
        if (bestFrom >= 0) {
          return resolveScreamOfFright(state, bestFrom, bestMoves);
        }
        return { ...state, pending: null };
      }

      case 'black_of_night_select_action': {
        const card = player.hand.find((c) => c.uid === pending.cardUid);
        const cost = pending.isThunderbolt
          ? 1
          : card
            ? getEffectiveCardCost(player, card)
            : 0;
        const postCostPlayer: PlayerState = {
          ...player,
          power: Math.max(0, player.power - cost),
          hand: player.hand.filter((c) => c.uid !== pending.cardUid),
        };
        const options = getBlackOfNightAvailableActions(postCostPlayer);
        const order = ['brew_poison', 'activate', 'gain_power', 'play_card', 'move_hero', 'discard'];
        for (const t of order) {
          const match = options.find((o) => o.type === t);
          if (!match) continue;
          if (t === 'brew_poison' && !canBrewPoison(postCostPlayer)) continue;
          if (t === 'play_card' && !chooseBestCardToPlay(postCostPlayer)) continue;
          if (t === 'activate' && getActivatableCards(postCostPlayer).length === 0) continue;
          const res = resolveBlackOfNightAction(state, match.id);
          if (res !== state) return res;
        }
        if (options[0]) {
          const res = resolveBlackOfNightAction(state, options[0].id);
          if (res !== state) return res;
        }
        const skipRes = resolveBlackOfNightAction(state, null);
        return skipRes !== state ? skipRes : { ...state, pending: null };
      }

      case 'magic_tomes_pick': {
        const playedSet = new Set((player.playedIngredients ?? []).map((c) => c.defId));
        const pick =
          pending.revealed.find((c) => c.effectKey === 'take_a_bite') ??
          pending.revealed.find((c) => c.type === 'ingredient' && !playedSet.has(c.defId)) ??
          pending.revealed.find((c) => c.effectKey === 'magic_mirror') ??
          pending.revealed[0];
        if (pick) return resolveMagicTomesPick(state, pick.uid);
        return { ...state, pending: null };
      }

      case 'huntsman_move_select': {
        const fromIdx = pending.fromLocIdx;
        const swLoc = player.locations.findIndex(
          (l, i) => i !== fromIdx && !l.locked && l.heroes.some((h) => h.effectKey === 'snow_white_hero')
        );
        const docLoc = player.locations.findIndex(
          (l, i) => i !== fromIdx && !l.locked && l.heroes.some((h) => h.effectKey === 'doc_must_defeat_first')
        );
        const heroLoc = player.locations.findIndex(
          (l, i) => i !== fromIdx && !l.locked && l.heroes.length > 0
        );
        const dest =
          swLoc >= 0
            ? swLoc
            : docLoc >= 0
              ? docLoc
              : heroLoc >= 0
                ? heroLoc
                : player.locations.findIndex((l, i) => i !== fromIdx && !l.locked);
        if (dest >= 0) return resolveHuntsmanMove(state, dest);
        return { ...state, pending: null };
      }

      case 'vanity_scry_cards': {
        const playedSet = new Set((player.playedIngredients ?? []).map((c) => c.defId));
        const good = pending.topThree.filter(
          (c) =>
            c.effectKey === 'take_a_bite' ||
            (c.type === 'ingredient' && !playedSet.has(c.defId)) ||
            c.effectKey === 'magic_mirror' ||
            c.effectKey === 'throne_activate'
        );
        const keepUids = good.map((c) => c.uid);
        const discardUids = pending.topThree
          .filter((c) => !keepUids.includes(c.uid))
          .map((c) => c.uid);
        return resolveVanityScry(state, discardUids, keepUids);
      }

      case 'the_cards_will_tell_resolve': {
        if (pending.hasMaskedSpirits) {
          return resolveTheCardsWillTellStep(state);
        }
        // Prefer resolving Rule New Orleans first when controlling Talisman, then Friends (+2 Power), Shadow Man, Sleight of Hand, and Shadow Spirits last!
        const priority = [
          'rule_new_orleans',
          'friends_other_side',
          'shadow_man',
          'sleight_of_hand',
          'shadow_spirits',
        ];
        for (const key of priority) {
          const match = pending.revealed.find((c) => c.effectKey === key);
          if (match) return resolveTheCardsWillTellStep(state, match.uid);
        }
        const anyFortune = pending.revealed.find((c) => hasCardFortuneAbility(c));
        return resolveTheCardsWillTellStep(state, anyFortune?.uid);
      }

      case 'sleight_of_hand_pick': {
        const hasTalisman = controlsTalisman(player);
        const hasRule = isRuleNewOrleansInFortunePile(player);
        const pick =
          (!hasTalisman
            ? pending.revealed.find((c) => c.effectKey === 'talisman_item')
            : undefined) ??
          (!hasRule
            ? pending.revealed.find((c) => c.effectKey === 'rule_new_orleans')
            : undefined) ??
          (hasTalisman && hasRule
            ? pending.revealed.find((c) => c.effectKey === 'the_cards_will_tell')
            : undefined) ??
          pending.revealed.find((c) => c.effectKey === 'illusion_powder') ??
          pending.revealed.find((c) => c.effectKey === 'the_cards_will_tell') ??
          pending.revealed.find((c) => c.effectKey === 'friends_other_side') ??
          pending.revealed[0];
        if (pick) return resolveSleightOfHandPick(state, pick.uid);
        return { ...state, pending: null };
      }

      case 'frog_form_attach': {
        let bestHero: { locIdx: number; heroUid: string; score: number } | null = null;
        player.locations.forEach((loc, locIdx) => {
          loc.heroes.forEach((h) => {
            const eff = getHeroEffectiveStrength(loc, h, player);
            let sc = eff;
            if ((h.stolenItems ?? []).some((it) => it.defId === 'df_talisman')) sc += 25;
            if (h.effectKey === 'tiana_cost_plus_one' || h.effectKey === 'mama_odie_limit_fortune') {
              sc += 12;
            }
            if (!bestHero || sc > bestHero.score) {
              bestHero = { locIdx, heroUid: h.uid, score: sc };
            }
          });
        });
        if (bestHero) {
          const picked = bestHero as { locIdx: number; heroUid: string; score: number };
          return resolveFrogFormAttach(state, picked.locIdx, picked.heroUid);
        }
        return { ...state, pending: null };
      }

      case 'illusion_powder_clean': {
        const owner = state.players[pending.playerIndex];
        const fortunePool = owner.fortunePile ?? [];
        const junk = fortunePool.filter(
          (c) =>
            c.effectKey !== 'rule_new_orleans' &&
            c.effectKey !== 'friends_other_side' &&
            c.effectKey !== 'shadow_man'
        );
        const prioritized = [
          ...junk.filter((c) => c.effectKey === 'masked_spirits'),
          ...junk.filter((c) => c.effectKey === 'shadow_spirits'),
          ...junk.filter(
            (c) => c.effectKey !== 'masked_spirits' && c.effectKey !== 'shadow_spirits'
          ),
        ];
        const pickUids = prioritized.slice(0, pending.maxCount).map((c) => c.uid);
        return resolveIllusionPowderClean(state, pickUids);
      }

      case 'shadow_man_escort': {
        const destHasHero =
          player.locations[pending.targetLocationIndex]?.heroes.length > 0;
        const curHasHero =
          player.currentLocation >= 0 &&
          player.locations[player.currentLocation]?.heroes.length > 0;
        return resolveShadowManEscort(state, destHasHero || !curHasHero);
      }

      case 'lawrence_move_prompt': {
        const owner = state.players[pending.playerIndex];
        const destLoc = owner.locations[pending.targetLocationIndex];
        const destHasTalismanHero = Boolean(
          destLoc?.heroes.some((h) => (h.stolenItems ?? []).some((it) => it.defId === 'df_talisman'))
        );
        return resolveLawrenceMove(state, destHasTalismanHero || (destLoc?.heroes.length ?? 0) > 0);
      }

      case 'voodoo_dolls_move_hero': {
        const owner = state.players[pending.playerIndex];
        const eligible = getVoodooDollsEligibleHeroes(owner, pending.delta);
        const pick =
          eligible.find((e) => e.fromLocIdx === 0) ??
          eligible[0];
        if (pick) {
          return resolveVoodooDollsMoveHero(state, pick.fromLocIdx, pick.hero.uid);
        }
        return resolveVoodooDollsMoveHero(state, null, null);
      }

      case 'cane_select_action': {
        const options = getCaneAvailableActions(player);
        const order = ['vanquish', 'play_card', 'gain_power', 'move_item_ally', 'discard', 'activate'];
        for (const t of order) {
          const match = options.find((o) => o.slot.type === t);
          if (!match) continue;
          if (t === 'play_card' && !chooseBestCardToPlay(player)) continue;
          if (t === 'vanquish' && !hasValidVanquish(player)) continue;
          if (t === 'activate' && getActivatableCards(player).length === 0) continue;
          if (t === 'discard' && player.hand.every((c) => canPlayCard(player, c).ok)) continue;
          const res = resolveCaneAction(state, match.locationIndex, match.slot.id);
          if (res !== state) return res;
        }
        return { ...state, pending: null };
      }

      case 'terror_recover_card': {
        const owner = state.players[pending.playerIndex];
        const eligible = owner.villainDiscard.filter(
          (c) => c.type === 'ally' || c.type === 'effect'
        );
        const pick =
          eligible.find((c) => c.effectKey === 'the_cards_will_tell') ??
          eligible.find((c) => c.effectKey === 'rule_new_orleans') ??
          eligible.find((c) => c.effectKey === 'shadow_man_escort') ??
          eligible.find((c) => c.effectKey === 'friends_other_side') ??
          eligible[eligible.length - 1];
        if (pick) return resolveTerrorRecover(state, pick.uid);
        return { ...state, pending: null };
      }

      case 'desperation_pick_fortune': {
        const owner = state.players[pending.playerIndex];
        const pool = owner.fortunePile ?? [];
        const pick =
          pool.find((c) => c.effectKey === 'masked_spirits') ??
          pool.find((c) => c.effectKey === 'shadow_spirits') ??
          pool.find((c) => c.effectKey !== 'rule_new_orleans') ??
          pool[0];
        if (pick) return resolveDesperationPick(state, pick.uid);
        return { ...state, pending: null };
      }

      case 'louis_fortune_pick': {
        if (pending.opponentIndex === undefined) {
          const oppIdx =
            (pending.facilierPlayerIndex + 1) % state.players.length;
          return resolveLouisOpponentSelect(state, oppIdx);
        }
        const facilier = state.players[pending.facilierPlayerIndex];
        const eligible = getFacilierHandCardsForLouis(facilier);
        const pick =
          eligible.find((c) => c.effectKey === 'masked_spirits') ??
          eligible.find((c) => c.effectKey === 'shadow_spirits') ??
          eligible.find((c) => c.effectKey !== 'rule_new_orleans') ??
          eligible[0];
        if (pick) return resolveLouisFortunePick(state, pick.uid);
        return { ...state, pending: null };
      }

      case 'eudora_choose_opponent': {
        const oppIdx = (pending.facilierPlayerIndex + 1) % state.players.length;
        return resolveEudoraOpponentSelect(state, oppIdx);
      }

      case 'facilier_scry_fortune': {
        const toFortune: string[] = [];
        const backToDeck: string[] = [];
        for (const c of pending.revealed) {
          if (
            !c.cannotEnterFortunePile &&
            c.effectKey !== 'rule_new_orleans' &&
            c.effectKey !== 'friends_other_side' &&
            c.effectKey !== 'shadow_man'
          ) {
            toFortune.push(c.uid);
          } else {
            backToDeck.push(c.uid);
          }
        }
        return resolveFacilierScryFortune(state, toFortune, backToDeck);
      }

      case 'gears_discount_select': {
        const needed = Math.max(0, pending.baseEffectiveCost - player.power);
        const selected = pending.availableGearUids.slice(
          0,
          Math.max(needed, pending.availableGearUids.length)
        );
        return resolveGearsDiscount(state, selected);
      }

      case 'capture_select_hero': {
        const eligible = getRatiganCaptureEligibleHeroes(player);
        const pick =
          eligible.find((e) => e.hero.effectKey === 'basil_discard_item') ??
          eligible.find((e) => e.hero.effectKey === 'mouse_queen_block') ??
          eligible[0];
        if (pick) return resolveCaptureHero(state, pick.locIdx, pick.hero.uid);
        return { ...state, pending: null };
      }

      case 'greatest_criminal_mind_choice': {
        const choice: 'draw' | 'power' = player.power < 4 ? 'power' : 'draw';
        return resolveGreatestCriminalMind(state, choice);
      }

      case 'felicia_play_penalty': {
        if (player.power >= 2) {
          return resolveFeliciaPenalty(state, { mode: 'pay_power' });
        }
        for (let locIdx = 0; locIdx < player.locations.length; locIdx++) {
          const ally = player.locations[locIdx].allies.find((a) => a.defId !== 'rt_felicia');
          if (ally) {
            return resolveFeliciaPenalty(state, {
              mode: 'discard_ally',
              locIdx,
              allyUid: ally.uid,
            });
          }
        }
        for (let locIdx = 0; locIdx < player.locations.length; locIdx++) {
          const ally = player.locations[locIdx].allies[0];
          if (ally) {
            return resolveFeliciaPenalty(state, {
              mode: 'discard_ally',
              locIdx,
              allyUid: ally.uid,
            });
          }
        }
        return { ...state, pending: null };
      }

      case 'ruffians_bonus_action': {
        const avail = getRatiganRuffiansAvailableActions(player, pending.locationIndex);
        const order = ['vanquish', 'play_card', 'activate', 'gain_power', 'move_item_ally', 'discard'];
        for (const t of order) {
          const match = avail.find((s) => s.type === t);
          if (!match) continue;
          if (t === 'play_card' && !chooseBestCardToPlay(player)) continue;
          if (t === 'vanquish' && !hasValidVanquish(player)) continue;
          if (t === 'activate' && getActivatableCards(player).length === 0) continue;
          if (t === 'discard' && player.hand.every((c) => canPlayCard(player, c).ok)) continue;
          const res = resolveRuffiansBonusAction(state, match.id);
          if (res !== state) return res;
        }
        return skipRuffiansBonusAction(state);
      }

      case 'airship_activate_select': {
        const fromIdx = pending.fromLocIdx;
        const fromLoc = player.locations[fromIdx];
        const rq = fromLoc?.items.find((i) => i.defId === 'rt_robot_queen');
        if (rq && !player.locations[3].locked && fromIdx !== 3) {
          return resolveAirshipActivate(state, 3, { kind: 'item', uid: rq.uid });
        }
        const rqLoc = player.locations.findIndex((l) =>
          l.items.some((i) => i.defId === 'rt_robot_queen')
        );
        if (rqLoc >= 0 && rqLoc !== fromIdx && !player.locations[rqLoc].locked) {
          return resolveAirshipActivate(state, rqLoc, null);
        }
        const anyItem = fromLoc?.items.find((i) => i.uid !== pending.airshipUid);
        const dest = player.locations.findIndex((l, i) => !l.locked && i !== fromIdx);
        if (dest >= 0) {
          return resolveAirshipActivate(
            state,
            dest,
            anyItem ? { kind: 'item', uid: anyItem.uid } : null
          );
        }
        return { ...state, pending: null };
      }

      case 'fidgets_list_result': {
        return dismissFidgetsListResult(state);
      }

      case 'extravagant_pick_item': {
        const owner = state.players[pending.playerIndex];
        const items = owner.villainDiscard.filter((c) => c.type === 'item');
        const pick =
          items.find((c) => c.defId === 'rt_robot_queen') ??
          items.find((c) => c.defId === 'rt_airship') ??
          items.find((c) => c.defId === 'rt_tools') ??
          items.find((c) => c.defId === 'rt_gears') ??
          items.find((c) => c.defId === 'rt_uniform') ??
          items[items.length - 1];
        return resolveExtravagantPickItem(state, pick ? pick.uid : null);
      }

      case 'olivia_defeated_choose_opponent': {
        const oppIdx = (pending.ratiganPlayerIndex + 1) % state.players.length;
        return resolveOliviaOpponentSelect(state, oppIdx);
      }

      case 'basil_discard_item': {
        const ratigan = state.players[pending.ratiganPlayerIndex];
        const bLoc = ratigan.locations[pending.locationIndex];
        const items = bLoc ? getRatiganItemsAtLocation(bLoc) : [];
        const pick =
          items.find((it) => it.item.defId === 'rt_robot_queen') ??
          items.find((it) => it.item.defId === 'rt_airship') ??
          items.find((it) => it.item.defId === 'rt_tools') ??
          items.find((it) => it.item.defId === 'rt_uniform') ??
          items[0];
        return resolveBasilDiscardItem(
          state,
          pick
            ? { itemUid: pick.item.uid, attachedToAllyUid: pick.attachedToAllyUid }
            : null
        );
      }

      case 'injustice_scry': {
        const scar = state.players[pending.playerIndex];
        const mufasaOk = isMufasaInSuccession(scar);
        const decisions: Record<string, 'keep' | 'discard'> = {};
        for (const c of pending.topTwo) {
          const drop =
            c.effectKey === 'simba_cap_hyenas' ||
            c.effectKey === 'rafiki_must_defeat_first' ||
            c.effectKey === 'rafikis_stick' ||
            c.effectKey === 'hakuna_matata' ||
            (c.effectKey === 'prophecy_attach' && !mufasaOk);
          decisions[c.uid] = drop ? 'discard' : 'keep';
        }
        return resolveInjusticeScry(state, decisions);
      }

      case 'shenzi_free_hyena': {
        const freeHyenas = player.hand.filter(isScarHyena);
        if (freeHyenas.length === 0) return resolveShenziFreeHyena(state, null, null);
        const bestHyena = freeHyenas[0];
        const heroLoc = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
        return resolveShenziFreeHyena(state, bestHyena.uid, heroLoc >= 0 ? heroLoc : 3);
      }

      case 'stampede_move_hero': {
        const fromLoc = player.locations[pending.locationIndex];
        const hero = fromLoc?.heroes[0];
        const adj = [pending.locationIndex - 1, pending.locationIndex + 1].filter(
          (i) => i >= 0 && i < player.locations.length && !player.locations[i].locked
        );
        if (!hero || adj.length === 0) return resolveStampedeMoveHero(state, null, null);
        const bestAdj =
          adj.find((i) => player.locations[i].allies.length > 0) ?? adj[0];
        return resolveStampedeMoveHero(state, hero.uid, bestAdj);
      }

      case 'feeding_frenzy_select': {
        const targetLoc =
          player.locations.findIndex(
            (l) => !l.locked && l.heroes.some((h) => h.effectKey === 'mufasa_succession')
          ) >= 0
            ? player.locations.findIndex(
                (l) => !l.locked && l.heroes.some((h) => h.effectKey === 'mufasa_succession')
              )
            : Math.max(
                0,
                player.locations.findIndex((l) => !l.locked && l.heroes.length > 0)
              );
        const hyenaUids: string[] = [];
        player.locations.forEach((l, li) => {
          if (li === targetLoc) return;
          l.allies.forEach((a) => {
            if (isScarHyena(a)) hyenaUids.push(a.uid);
          });
        });
        return resolveFeedingFrenzy(state, targetLoc, hyenaUids);
      }

      case 'be_prepared_pick': {
        const effects = player.villainDiscard
          .filter((c) => c.uid !== pending.cardUid && c.type === 'effect')
          .sort((a, b) => scoreScarBePreparedCard(b) - scoreScarBePreparedCard(a));
        const allies = player.villainDiscard
          .filter((c) => c.uid !== pending.cardUid && c.type === 'ally')
          .sort((a, b) => scoreScarBePreparedCard(b) - scoreScarBePreparedCard(a));
        if (allies.length >= 2) {
          return resolveBePreparedPick(state, [allies[0].uid, allies[1].uid]);
        }
        if (effects.length >= 1) {
          return resolveBePreparedPick(state, [effects[0].uid]);
        }
        if (allies.length >= 1) {
          return resolveBePreparedPick(state, [allies[0].uid]);
        }
        return resolveBePreparedPick(state, []);
      }

      case 'stick_with_me_choose': {
        const locs = getScarStickWithMeLocations(player);
        for (const li of locs) {
          const acts = getScarStickWithMeAvailableActions(player, li);
          const pick =
            acts.find((s) => s.type === 'vanquish') ??
            acts.find((s) => s.type === 'play_card') ??
            acts.find((s) => s.type === 'gain_power') ??
            acts[0];
          if (pick) return resolveStickWithMeChoose(state, li, pick.id);
        }
        return resolveStickWithMeChoose(state, null, null);
      }

      case 'whisper_pick': {
        const best = [...player.fateDiscard].sort(
          (a, b) => scoreScarWhisperCard(player, b) - scoreScarWhisperCard(player, a)
        )[0];
        if (!best) return resolveWhisperPick(state, null, null);
        const destLoc =
          player.locations.findIndex((l) => !l.locked && l.allies.length > 0) >= 0
            ? player.locations.findIndex((l) => !l.locked && l.allies.length > 0)
            : 0;
        return resolveWhisperPick(state, best.uid, destLoc);
      }

      case 'long_live_king_pick': {
        const heroes = pending.revealed.filter((c) => c.type === 'hero');
        const best = [...heroes].sort(
          (a, b) => scoreScarWhisperCard(player, b) - scoreScarWhisperCard(player, a)
        )[0];
        if (!best) return resolveLongLiveTheKingPick(state, null, null);
        const destLoc =
          player.locations.findIndex((l) => !l.locked && l.allies.length > 0) >= 0
            ? player.locations.findIndex((l) => !l.locked && l.allies.length > 0)
            : 0;
        return resolveLongLiveTheKingPick(state, best.uid, destLoc);
      }

      case 'yzma_pick_fate_deck': {
        const targetIdx = pending.targetPlayerIndex ?? state.activePlayerIndex;
        const target = state.players[targetIdx];
        const decks = getYzmaFateDecks(target);
        const nonEmpty = decks
          .map((d, idx) => ({ idx, cards: d }))
          .filter((entry) => entry.cards.length > 0);
        if (nonEmpty.length === 0) return { ...state, pending: null };
        let chosen = nonEmpty[0];
        if (pending.mode === 'superiority') {
          // Yzma wants to dodge Kuzco & pick the smallest deck
          const withoutKuzco = nonEmpty.filter(
            (e) => !e.cards.some((c) => c.effectKey === 'yzma_kuzco')
          );
          const pool = withoutKuzco.length > 0 ? withoutKuzco : nonEmpty;
          chosen = [...pool].sort((a, b) => a.cards.length - b.cards.length)[0];
        } else if (pending.mode === 'fate') {
          // Opponent wants the largest non-empty deck
          chosen = [...nonEmpty].sort((a, b) => b.cards.length - a.cards.length)[0];
        } else {
          // after_them / eavesdrop / smash_hammer: pick largest deck (or Kuzco deck if not yet in realm)
          const kuzcoDeck = nonEmpty.find((e) =>
            e.cards.some((c) => c.effectKey === 'yzma_kuzco')
          );
          if (
            pending.mode !== 'smash_hammer' &&
            kuzcoDeck &&
            (state.difficulty === 'cunning' || state.difficulty === 'master')
          ) {
            chosen = kuzcoDeck;
          } else {
            chosen = [...nonEmpty].sort((a, b) => b.cards.length - a.cards.length)[0];
          }
        }
        return resolveYzmaPickFateDeck(state, chosen.idx);
      }

      case 'yzma_eavesdrop_view':
        return dismissYzmaEavesdrop(state);

      case 'yzma_after_them_result':
        return dismissYzmaAfterThemResult(state);

      case 'yzma_smash_result':
        return dismissYzmaSmashResult(state);

      case 'yzma_cruel_irony_pick': {
        const effs = getYzmaCruelIronyEffects(player).filter((e) => {
          const iron = player.hand.find((c) => c.uid === pending.cardUid);
          if (!iron) return false;
          return player.power >= getEffectiveCardCost(player, iron) + getEffectiveCardCost(player, e);
        });
        const best =
          effs.find((e) => e.effectKey === 'yzma_after_them' && !isKuzcoInRealm(player)) ??
          effs.find((e) => e.effectKey === 'yzma_right_hand_man') ??
          effs.find((e) => e.effectKey === 'yzma_finish_the_job') ??
          effs.find((e) => e.effectKey === 'yzma_eavesdrop') ??
          effs[0];
        if (!best) return { ...state, pending: null };
        return resolveYzmaCruelIronyPick(state, best.uid);
      }

      case 'yzma_finish_job_move': {
        const destLocs = getYzmaFinishJobLocations(player);
        const kuzcoLoc = player.locations.findIndex((l) =>
          l.heroes.some((h) => h.effectKey === 'yzma_kuzco')
        );
        const kronk = findKronkInPlayer(player);
        if (kronk.zone === 'ally' && kronk.ally && kronk.locIdx !== undefined && kuzcoLoc >= 0 && kronk.locIdx !== kuzcoLoc && destLocs.includes(kuzcoLoc)) {
          return resolveYzmaFinishJobMove(state, kronk.locIdx, kronk.ally.uid, kuzcoLoc);
        }
        for (let fi = 0; fi < player.locations.length; fi++) {
          const ally = player.locations[fi].allies.find((a) => a.effectKey !== 'yzma_kronk') ??
            player.locations[fi].allies[0];
          if (!ally) continue;
          const dest = destLocs.find((d) => d !== fi);
          if (dest !== undefined) {
            return resolveYzmaFinishJobMove(state, fi, ally.uid, dest);
          }
        }
        return { ...state, pending: null };
      }

      case 'yzma_beauty_sleep_bonus': {
        if (!pending.didGainPower) return resolveYzmaBeautySleepChoice(state, 'gain_power');
        if (!pending.didDrawCards) return resolveYzmaBeautySleepChoice(state, 'draw_cards');
        if (!pending.didMoveHero) {
          const kronk = findKronkInPlayer(player);
          const kLoc = kronk.zone === 'ally' && kronk.locIdx !== undefined ? kronk.locIdx : undefined;
          for (let fi = 0; fi < player.locations.length; fi++) {
            const hero = player.locations[fi].heroes[0];
            if (!hero) continue;
            const adj = [fi - 1, fi + 1].filter(
              (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
            );
            if (adj.length > 0) {
              const bestAdj = kLoc !== undefined
                ? [...adj].sort((a, b) => Math.abs(a - kLoc) - Math.abs(b - kLoc))[0]
                : adj[0];
              return resolveYzmaBeautySleepChoice(state, 'move_hero', {
                fromLocIdx: fi,
                heroUid: hero.uid,
                toLocIdx: bestAdj,
              });
            }
          }
        }
        return resolveYzmaBeautySleepChoice(state, 'done');
      }

      case 'yzma_ferocity_defeat': {
        const yzma = state.players[pending.playerIndex];
        const candidates: { locIdx: number; heroUid: string; prio: number }[] = [];
        yzma.locations.forEach((loc, li) => {
          loc.heroes.forEach((h) => {
            const str = getHeroEffectiveStrength(loc, h, yzma);
            if (str > 3 || !canTargetHeroForVanquish(yzma, h)) return;
            const prio =
              h.effectKey === 'yzma_kid_shield'
                ? 100
                : h.effectKey === 'yzma_bucky'
                  ? 85
                  : h.effectKey === 'yzma_chicha'
                    ? 75
                    : str * 10;
            candidates.push({ locIdx: li, heroUid: h.uid, prio });
          });
        });
        candidates.sort((a, b) => b.prio - a.prio);
        if (candidates.length === 0) return { ...state, pending: pending.resumePending ?? null };
        return resolveYzmaFerocityDefeat(state, candidates[0].locIdx, candidates[0].heroUid);
      }

      case 'cruella_capture_puppy': {
        const toks = [...(player.locations[pending.locationIndex]?.puppyTokens ?? [])].sort(
          (a, b) => b.value - a.value
        );
        if (toks[0]) return resolveCruellaCapturePuppy(state, toks[0].id);
        return resolveCruellaCapturePuppy(state, null);
      }

      case 'cruella_spotted_reveal': {
        const nextUnrev = (player.puppySupply ?? []).find((t) => !t.revealed);
        if (nextUnrev && pending.revealedIds.length < pending.maxCount) {
          return resolveCruellaSpottedReveal(state, nextUnrev.id);
        }
        return resolveCruellaSpottedReveal(state, null);
      }

      case 'cruella_add_puppy_supply': {
        const actorIdx = pending.playerIndex ?? state.activePlayerIndex;
        const actor = state.players[actorIdx];
        const tok = pickBestCruellaSupplyToken(actor);
        if (tok) return resolveCruellaAddPuppySupply(state, tok.id);
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'cruella_horace_choice': {
        const loc = player.locations[pending.locationIndex];
        if (loc && (loc.puppyTokens?.length ?? 0) > 0 && !hasPongoAtLocation(loc)) {
          return resolveCruellaHoraceChoice(state, 'capture');
        }
        if ((player.puppySupply?.length ?? 0) > 0) {
          return resolveCruellaHoraceChoice(state, 'add');
        }
        return { ...state, pending: null };
      }

      case 'cruella_roadster_move_puppies': {
        const fromLoc = player.locations[pending.fromLocIdx];
        const toks = [...(fromLoc?.puppyTokens ?? [])].sort((a, b) => b.value - a.value);
        const destHasJasperOrHorace = player.locations[pending.toLocIdx]?.allies.some(
          (a) => a.effectKey === 'cruella_jasper' || a.effectKey === 'cruella_horace'
        );
        const shouldCarry =
          hasPongoAtLocation(fromLoc) ||
          (destHasJasperOrHorace && !hasPongoAtLocation(player.locations[pending.toLocIdx]));
        const pickIds = shouldCarry ? toks.slice(0, pending.maxCount).map((t) => t.id) : [];
        return resolveCruellaRoadsterMovePuppies(state, pickIds);
      }

      case 'cruella_telephone_pick': {
        const allies = player.villainDiscard.filter((c) => c.type === 'ally');
        const pickAlly =
          allies.find((c) => c.effectKey === 'cruella_jasper') ??
          allies.find((c) => c.effectKey === 'cruella_horace') ??
          allies[0];
        if (!pickAlly) return { ...state, pending: null };
        const bestLoc =
          player.locations
            .map((l, li) => ({
              li,
              locked: l.locked,
              pts: hasPongoAtLocation(l)
                ? 0
                : (l.puppyTokens ?? []).reduce((s, t) => s + t.value, 0),
            }))
            .filter((x) => !x.locked)
            .sort((a, b) => b.pts - a.pts)[0]?.li ?? 0;
        return resolveCruellaTelephonePick(state, pickAlly.uid, bestLoc);
      }

      case 'cruella_you_idiots_choice': {
        const deckAlly =
          player.villainDeck.find((c) => c.effectKey === 'cruella_jasper') ??
          player.villainDeck.find((c) => c.effectKey === 'cruella_horace') ??
          player.villainDeck.find((c) => c.type === 'ally');
        if (deckAlly) {
          return resolveCruellaYouIdiots(state, {
            mode: 'take_ally',
            source: 'deck',
            allyUid: deckAlly.uid,
          });
        }
        const discAlly =
          player.villainDiscard.find((c) => c.effectKey === 'cruella_jasper') ??
          player.villainDiscard.find((c) => c.effectKey === 'cruella_horace') ??
          player.villainDiscard.find((c) => c.type === 'ally');
        if (discAlly) {
          return resolveCruellaYouIdiots(state, {
            mode: 'take_ally',
            source: 'discard',
            allyUid: discAlly.uid,
          });
        }
        for (let fi = 0; fi < player.locations.length; fi++) {
          if (fi === player.currentLocation) continue;
          const ally = player.locations[fi].allies[0];
          if (ally) {
            return resolveCruellaYouIdiots(state, {
              mode: 'move_ally',
              fromLocIdx: fi,
              allyUid: ally.uid,
            });
          }
        }
        return { ...state, pending: null };
      }

      case 'cruella_that_devil_woman': {
        let bestHero: { locIdx: number; heroUid: string; prio: number } | null = null;
        player.locations.forEach((loc, li) => {
          loc.heroes.forEach((h) => {
            const prio =
              h.effectKey === 'cruella_pongo'
                ? 100
                : h.effectKey === 'cruella_anita_roger'
                  ? 85
                  : h.effectKey === 'cruella_nanny'
                    ? 75
                    : 40;
            if (!bestHero || prio > bestHero.prio) {
              bestHero = { locIdx: li, heroUid: h.uid, prio };
            }
          });
        });
        if (!bestHero) return { ...state, pending: null };
        const pickedH = bestHero as { locIdx: number; heroUid: string; prio: number };
        const destIdx = player.locations.findIndex(
          (l, li) => !l.locked && li !== pickedH.locIdx && (l.puppyTokens?.length ?? 0) === 0
        );
        const fallbackDest = player.locations.findIndex(
          (l, li) => !l.locked && li !== pickedH.locIdx
        );
        const finalDest = destIdx >= 0 ? destIdx : fallbackDest;
        if (finalDest >= 0) {
          return resolveCruellaThatDevilWoman(state, pickedH.locIdx, pickedH.heroUid, finalDest);
        }
        return { ...state, pending: null };
      }

      case 'cruella_devil_take_it': {
        const eligible = player.villainDiscard.filter(
          (c) => c.uid !== pending.cardUid && (c.type === 'item' || c.type === 'effect')
        );
        const pick =
          eligible.find((c) => c.effectKey === 'cruella_bought_and_paid_for') ??
          eligible.find((c) => c.effectKey === 'cruella_here_puppies') ??
          eligible.find((c) => c.effectKey === 'cruella_get_the_job_done') ??
          eligible.find((c) => c.effectKey === 'cruella_flashlight') ??
          eligible.find((c) => c.effectKey === 'cruella_roadster') ??
          eligible.find((c) => c.effectKey === 'cruella_telephone') ??
          eligible[eligible.length - 1];
        if (pick) return resolveCruellaDevilTakeIt(state, pick.uid);
        return { ...state, pending: null };
      }

      case 'cruella_activate_select': {
        const card = player.hand.find((c) => c.uid === pending.cardUid);
        const cardCost = card ? getEffectiveCardCost(player, card) : 0;
        const acts = getActivatableCards(player).filter(
          (a) => player.power >= cardCost + getEffectiveActivateCost(player, a.card)
        );
        const preferred =
          acts.find(
            (a) =>
              a.card.effectKey === 'cruella_jasper' &&
              (player.locations[a.locationIndex].puppyTokens?.length ?? 0) > 0 &&
              !hasPongoAtLocation(player.locations[a.locationIndex])
          ) ??
          acts.find(
            (a) =>
              a.card.effectKey === 'cruella_horace' &&
              (((player.locations[a.locationIndex].puppyTokens?.length ?? 0) > 0 &&
                !hasPongoAtLocation(player.locations[a.locationIndex])) ||
                (player.puppySupply?.length ?? 0) > 0)
          ) ??
          acts.find(
            (a) => a.card.effectKey === 'cruella_flashlight' && (player.puppySupply?.length ?? 0) > 0
          ) ??
          acts.find(
            (a) =>
              a.card.effectKey === 'cruella_telephone' &&
              player.villainDiscard.some((d) => d.type === 'ally')
          ) ??
          acts[0];
        if (preferred) {
          return resolveCruellaGetJobDoneActivate(state, preferred.locationIndex, preferred.card.uid);
        }
        return { ...state, pending: null };
      }

      case 'cruella_devilish_defeat': {
        const cruella = state.players[pending.playerIndex];
        const candidates: Array<{ locIdx: number; heroUid: string; prio: number }> = [];
        cruella.locations.forEach((loc, li) => {
          loc.heroes.forEach((h) => {
            const str = getHeroEffectiveStrength(loc, h, cruella);
            if (str > 3 || !canTargetHeroForVanquish(cruella, h)) return;
            const prio =
              h.effectKey === 'cruella_pongo'
                ? 100
                : h.effectKey === 'cruella_anita_roger'
                  ? 90
                  : h.effectKey === 'cruella_nanny'
                    ? 80
                    : str * 10;
            candidates.push({ locIdx: li, heroUid: h.uid, prio });
          });
        });
        candidates.sort((a, b) => b.prio - a.prio);
        if (candidates[0]) {
          return resolveCruellaDevilishDefeat(
            state,
            candidates[0].locIdx,
            candidates[0].heroUid
          );
        }
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'gothel_royal_guard_move': {
        const g = state.players[state.activePlayerIndex];
        const fromHeroes = g.locations[pending.fromLocIdx]?.heroes ?? [];
        const rapunzel = fromHeroes.find((h) => h.effectKey === 'gothel_rapunzel');
        if (rapunzel && pending.toLocIdx < pending.fromLocIdx) {
          return resolveGothelRoyalGuardMove(state, rapunzel.uid);
        }
        const flynn = fromHeroes.find((h) => h.effectKey === 'gothel_flynn');
        if (flynn) {
          return resolveGothelRoyalGuardMove(state, flynn.uid);
        }
        return resolveGothelRoyalGuardMove(state, null);
      }

      case 'gothel_stabbington_rapunzel': {
        const rIdx = getRapunzelLocationIndex(state.players[state.activePlayerIndex]);
        return resolveGothelStabbingtonRapunzel(state, rIdx > 0);
      }

      case 'gothel_crown_choice': {
        const g = state.players[pending.playerIndex];
        const wantTrust = getMotherGothelTrust(g) >= 8 || g.power >= 4;
        return resolveGothelCrownChoice(state, wantTrust ? 'trust' : 'power');
      }

      case 'gothel_recover_discard': {
        const g = state.players[state.activePlayerIndex];
        const prio = (k?: string) =>
          k === 'gothel_love_most'
            ? 100
            : k === 'gothel_hair_brush'
              ? 90
              : k === 'gothel_crown'
                ? 85
                : k === 'gothel_let_down_hair'
                  ? 80
                  : k === 'gothel_stabbington'
                    ? 75
                    : k === 'gothel_mother_knows'
                      ? 70
                      : 30;
        const bestCard = [...g.villainDiscard].sort((a, b) => prio(b.effectKey) - prio(a.effectKey))[0];
        if (bestCard) {
          return resolveGothelRecoverDiscard(state, bestCard.uid);
        }
        return { ...state, pending: null };
      }

      case 'gothel_let_down_hair': {
        const g = state.players[state.activePlayerIndex];
        const rIdx = getRapunzelLocationIndex(g);
        if (rIdx === 2 && hasPascalAtLocation(g.locations[1]) && !hasPascalAtLocation(g.locations[0])) {
          return resolveGothelLetDownHair(state, 2);
        }
        if (rIdx >= 2 && hasPascalAtLocation(g.locations[rIdx - 2]) && !hasPascalAtLocation(g.locations[rIdx - 1])) {
          return resolveGothelLetDownHair(state, 1);
        }
        return resolveGothelLetDownHair(state, rIdx >= 2 ? 2 : 1);
      }

      case 'gothel_duplicity_defeat': {
        const g = state.players[pending.playerIndex];
        const targets = getGothelDuplicityTargets(g);
        const prio = (h: (typeof targets)[number]['hero'], li: number) =>
          h.effectKey === 'gothel_flynn'
            ? 100
            : h.effectKey === 'gothel_pascal'
              ? 85
              : h.effectKey === 'gothel_ulf'
                ? 80
                : h.effectKey === 'gothel_queen_king'
                  ? 70
                  : h.effectKey === 'gothel_rapunzel'
                    ? li > 0
                      ? 75
                      : 10
                    : 50;
        targets.sort((a, b) => prio(b.hero, b.locIdx) - prio(a.hero, a.locIdx));
        if (targets[0]) {
          return resolveGothelDuplicityDefeat(state, targets[0].locIdx, targets[0].hero.uid);
        }
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'pete_bandit_extra': {
        if (player.power >= pending.cost) {
          return resolvePeteBanditExtra(state, true, pending.banditHandUid, pending.locationIndex);
        }
        return resolvePeteBanditExtra(state, false);
      }

      case 'pete_horse_move': {
        const fromLoc = player.locations[pending.fromLocIdx];
        const candidates = [pending.fromLocIdx - 1, pending.fromLocIdx + 1].filter(
          (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
        );
        if (candidates.length > 0 && fromLoc) {
          const movable = fromLoc.allies.find((a) => a.uid !== pending.horseUid) ?? fromLoc.items[0];
          if (movable) {
            return resolvePeteHorseMove(state, movable.uid, candidates[0]);
          }
        }
        return resolvePeteHorseMove(state, undefined);
      }

      case 'pete_parrot_recover': {
        const eligible = player.villainDiscard.filter((c) => c.type === 'ally' || c.type === 'item');
        if (eligible.length > 0) {
          const best = [...eligible].sort((a, b) => (b.cost ?? 0) - (a.cost ?? 0))[0];
          return resolvePeteParrotRecover(state, best.uid);
        }
        return resolvePeteParrotRecover(state, undefined);
      }

      case 'pete_sneaky_pete_scry': {
        const toDisc = pending.topThree
          .filter((c) => c.type === 'condition' || c.cost > player.power + 2)
          .map((c) => c.uid);
        const toKeep = pending.topThree.filter((c) => !toDisc.includes(c.uid)).map((c) => c.uid);
        return resolvePeteSneakyPeteScry(state, toDisc, toKeep);
      }

      case 'pete_air_strike_select': {
        const eligibleHeroes = player.locations.flatMap((l) =>
          l.heroes.filter((h) => getHeroEffectiveStrength(l, h, player) <= 4)
        );
        const donald = eligibleHeroes.find((h) => h.effectKey === 'pete_donald');
        const mickey = eligibleHeroes.find((h) => h.effectKey === 'pete_mickey');
        const targetHero = donald ?? mickey ?? eligibleHeroes[0];
        const dest = (player.currentLocation + 1) % player.locations.length;
        if (targetHero) {
          return resolvePeteAirStrikeSelect(state, targetHero.uid, dest);
        }
        return { ...state, pending: null };
      }

      case 'pete_cricket_move': {
        const fromLoc = player.locations[pending.locationIndex];
        const candidates = [pending.locationIndex - 1, pending.locationIndex + 1].filter(
          (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
        );
        if (candidates.length > 0) {
          const other = fromLoc.allies.find((a) => a.uid !== pending.cricketUid) ?? fromLoc.items[0];
          return resolvePeteCricketMove(state, candidates[0], other?.uid);
        }
        return { ...state, pending: null };
      }

      case 'pete_mischief_recover': {
        const p = state.players[pending.playerIndex];
        const best = [...p.villainDiscard].sort((a, b) => (b.cost ?? 0) - (a.cost ?? 0))[0];
        if (best) {
          return resolvePeteMischiefRecover(state, best.uid);
        }
        return { ...state, pending: null };
      }

      case 'pete_outrage_move': {
        const p = state.players[pending.playerIndex];
        const dest = p.locations
          .map((_, i) => i)
          .filter((i) => i !== p.currentLocation && !p.locations[i].locked)[0] ?? p.currentLocation;
        return resolvePeteOutrageMove(state, dest);
      }

      case 'mim_not_cheating_order': {
        const ownedMimDefIds = new Set([
          ...player.hand.filter((c) => c.isMimTransformation).map((c) => c.defId),
          ...player.locations.flatMap((l) =>
            l.allies.filter((a) => a.isMimTransformation).map((a) => a.defId)
          ),
        ]);
        const s0 = (pending.topTwo[0]?.merlinDefeatedByDefIds ?? []).some((id) =>
          ownedMimDefIds.has(id)
        )
          ? 1
          : 0;
        const s1 = (pending.topTwo[1]?.merlinDefeatedByDefIds ?? []).some((id) =>
          ownedMimDefIds.has(id)
        )
          ? 1
          : 0;
        return resolveMimNotCheatingOrder(state, s1 > s0);
      }

      case 'mim_battle_wits_discard': {
        const activeMerlinIds = new Set(
          player.locations.flatMap((l) =>
            l.heroes.filter((h) => h.isMerlinTransformation).map((h) => h.defId)
          )
        );
        const remainingNeed = pending.requiredCount - pending.selectedCardUids.length;
        if (remainingNeed <= 0) {
          return confirmMimBattleWitsDiscard(state);
        }
        const scored = player.hand
          .filter((c) => !pending.selectedCardUids.includes(c.uid))
          .map((c) => {
            let keep = 0;
            if (c.effectKey === 'mim_ill_make_the_rules') keep = 100;
            else if (
              c.isMimTransformation &&
              (c.mimTargetMerlinDefIds ?? []).some((id) => activeMerlinIds.has(id))
            ) {
              keep = 90;
            } else if (c.isMimTransformation) keep = 45;
            else if (c.type === 'condition') keep = 20;
            else keep = 10;
            return { uid: c.uid, keep };
          })
          .sort((a, b) => a.keep - b.keep);
        let next = state;
        for (let i = 0; i < remainingNeed && i < scored.length; i++) {
          next = toggleMimBattleWitsDiscardCard(next, scored[i].uid);
        }
        return confirmMimBattleWitsDiscard(next);
      }

      case 'mim_make_rules_pick': {
        const merlins = player.locations.flatMap((l, li) =>
          l.heroes
            .filter((h) => h.isMerlinTransformation)
            .map((h) => ({ locIdx: li, hero: h }))
        );
        const bestTarget = merlins.sort(
          (a, b) => (b.hero.strength ?? 0) - (a.hero.strength ?? 0)
        )[0];
        if (bestTarget) {
          return resolveMimMakeRulesDefeat(state, bestTarget.locIdx, bestTarget.hero.uid);
        }
        return { ...state, pending: null };
      }

      case 'mim_sporting_chance_recover': {
        const p = state.players[pending.playerIndex];
        const activeMerlinIds = new Set(
          p.locations.flatMap((l) =>
            l.heroes.filter((h) => h.isMerlinTransformation).map((h) => h.defId)
          )
        );
        const bestCard =
          p.villainDiscard.find((c) => c.effectKey === 'mim_ill_make_the_rules') ??
          p.villainDiscard.find(
            (c) =>
              c.isMimTransformation &&
              (c.mimTargetMerlinDefIds ?? []).some((id) => activeMerlinIds.has(id))
          ) ??
          p.villainDiscard.find((c) => c.isMimTransformation) ??
          p.villainDiscard[0];
        return resolveMimSportingChance(state, bestCard?.uid ?? null);
      }

      case 'gaston_remove_obstacles': {
        const gp = state.players[pending.playerIndex];
        if (!gp || hasBelleInPlay(gp) || getGastonRemainingObstacles(gp) === 0) {
          return resolveGastonRemoveObstacle(state, null);
        }
        const candidates = [1, 2, 0, 3].filter((li) => {
          if (pending.singleLocation && pending.lockedLocationIndex !== undefined && li !== pending.lockedLocationIndex) {
            return false;
          }
          return (gp.locations[li]?.obstacles ?? 0) > 0;
        });
        if (candidates.length === 0) {
          return resolveGastonRemoveObstacle(state, null);
        }
        candidates.sort((a, b) => (gp.locations[b].obstacles ?? 0) - (gp.locations[a].obstacles ?? 0));
        return resolveGastonRemoveObstacle(state, candidates[0]);
      }

      case 'gaston_replace_obstacles': {
        const gp = state.players[pending.playerIndex];
        const candidates = [0, 3, 2, 1].filter((li) => (gp.locations[li]?.obstacles ?? 0) < 2);
        if (candidates.length === 0) {
          return { ...state, pending: pending.resumePending ?? null };
        }
        return resolveGastonReplaceObstacle(state, candidates[0]);
      }

      case 'gaston_swoon_choice': {
        const candidates = [0, 3, 2, 1].filter((li) => (player.locations[li]?.obstacles ?? 0) < 2);
        if (candidates.length === 0) return { ...state, pending: null };
        const reward = player.power < 4 ? 'power' : 'draw';
        return resolveGastonSwoon(state, candidates[0], reward);
      }

      case 'gaston_intimidating_result': {
        return resolveGastonIntimidatingAck(state);
      }

      case 'gaston_hunters_instinct': {
        const targets = getGastonHuntersInstinctHeroes(player);
        if (targets.length === 0) return { ...state, pending: null };
        targets.sort((a, b) => {
          const scoreH = (h: (typeof targets)[number]['hero']) => {
            if (h.effectKey === 'gaston_belle') return 100;
            if (h.effectKey === 'gaston_maurice') return 85;
            if (h.effectKey === 'gaston_cogsworth') return 60;
            return 30 + (h.strength ?? 0);
          };
          return scoreH(b.hero) - scoreH(a.hero);
        });
        return resolveGastonHuntersInstinct(state, targets[0].locIdx, targets[0].hero.uid);
      }

      case 'gaston_beast_push_allies': {
        const gp = state.players[pending.gastonPlayerIndex];
        const otherLocs = [0, 1, 2, 3].filter(
          (li) => li !== pending.beastLocIdx && !gp.locations[li].locked
        );
        const dest = otherLocs.find((li) => gp.locations[li].heroes.length === 0) ?? otherLocs[0] ?? 0;
        const moves = pending.allyUids.map((allyUid) => ({ allyUid, toLocIdx: dest }));
        return resolveGastonBeastPushAllies(state, moves);
      }

      case 'hk_cauldron_start_discard': {
        const hp = state.players[pending.playerIndex];
        const choices: Array<{ locIdx: number; allyUid: string; count: number }> = [];
        for (let li = 0; li < hp.locations.length; li++) {
          const cbs = hp.locations[li].allies.filter((a) => a.effectKey === 'hk_cauldron_born');
          for (const cb of cbs) {
            choices.push({ locIdx: li, allyUid: cb.uid, count: cbs.length });
          }
        }
        choices.sort((a, b) => b.count - a.count);
        if (choices.length > 0) {
          return resolveHkCauldronStartDiscard(state, choices[0].locIdx, choices[0].allyUid);
        }
        return { ...state, pending: null };
      }

      case 'hk_power_of_cauldron_premove': {
        const cbCard = player.hand.find((c) => c.effectKey === 'hk_cauldron_born');
        if (player.cauldronState === 'power' && player.power >= 2 && cbCard) {
          const uncoveredIdx = player.locations.findIndex(
            (l) =>
              !l.locked &&
              l.items.some((it) => it.effectKey === 'hk_ancient_soldiers') &&
              !l.allies.some((a) => a.effectKey === 'hk_cauldron_born')
          );
          const fallbackIdx = player.locations.findIndex(
            (l) => !l.locked && l.items.some((it) => it.effectKey === 'hk_ancient_soldiers')
          );
          const targetIdx = uncoveredIdx >= 0 ? uncoveredIdx : fallbackIdx;
          if (targetIdx >= 0) {
            return resolveHkPowerOfCauldronPremove(state, targetIdx, cbCard.uid);
          }
        }
        return resolveHkPowerOfCauldronPremove(state, null);
      }

      case 'hk_show_me_cauldron_choice': {
        const pick = (player.cauldronState ?? 'unclaimed') === 'unclaimed' ? 'claim' : 'power';
        return resolveHkShowMeCauldron(state, pick);
      }

      case 'hk_bargain_choice': {
        const pick = hasDyrnwynInPlay(player) ? 'claim_discard_dyrnwyn' : 'shuffle';
        return resolveHkBargain(state, pick);
      }

      case 'hk_pig_keeper_choice': {
        const str1 = getHornedKingStr1Heroes(player);
        const henWen = str1.find((h) => h.hero.effectKey === 'hk_hen_wen');
        if (henWen) {
          return resolveHkPigKeeper(state, { mode: 'defeat', locIdx: henWen.locIdx, heroUid: henWen.hero.uid });
        }
        if ((player.cauldronState ?? 'unclaimed') === 'unclaimed') {
          return resolveHkPigKeeper(state, { mode: 'hen_wen' });
        }
        if (str1.length > 0) {
          return resolveHkPigKeeper(state, { mode: 'defeat', locIdx: str1[0].locIdx, heroUid: str1[0].hero.uid });
        }
        return resolveHkPigKeeper(state, { mode: 'hen_wen' });
      }

      case 'hk_only_moments_away_item': {
        const opp = state.players[pending.playerIndex];
        const items = opp.hand.filter((c) => c.type === 'item');
        const dest = opp.locations.findIndex((l) => !l.locked);
        if (items.length > 0 && dest >= 0) {
          items.sort((a, b) => b.cost - a.cost);
          return resolveHkOnlyMomentsItem(state, items[0].uid, dest);
        }
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'hk_witches_choice': {
        const hp = state.players[pending.playerIndex];
        if (hp.power >= 2) {
          return resolveHkWitchesChoice(state, 'power');
        }
        const ids = hp.hand.slice(0, Math.min(2, hp.hand.length)).map((c) => c.uid);
        return resolveHkWitchesChoice(state, 'discard', ids);
      }

      case 'hk_witches_discard': {
        const hp = state.players[pending.playerIndex];
        const ids = hp.hand.slice(0, Math.min(2, hp.hand.length)).map((c) => c.uid);
        return resolveHkWitchesChoice(state, 'discard', ids);
      }

      case 'hk_gurgis_happy_day': {
        return resolveHkGurgisHappyDayStep(state);
      }

      case 'hk_reunited_pick': {
        const target = state.players[pending.targetPlayerIndex];
        const discHeroes = target.fateDiscard.filter((c) => c.type === 'hero');
        const pick =
          discHeroes.find((h) => h.effectKey === 'hk_hen_wen') ??
          discHeroes.find((h) => h.effectKey === 'hk_witches') ??
          discHeroes[0];
        const dest = target.locations.findIndex((l) => !l.locked);
        if (pick && dest >= 0) {
          return resolveHkReunitedPick(state, pick.uid, dest);
        }
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'hk_doli_move_heroes': {
        const heroUid = pending.remainingHeroUids[0];
        if (!heroUid) return { ...state, pending: pending.resumePending ?? null };
        const target = state.players[pending.targetPlayerIndex];
        const fromIdx = target.locations.findIndex((l) => l.heroes.some((h) => h.uid === heroUid));
        const openLoc = target.locations.findIndex((l, i) => i !== fromIdx && !l.locked && l.heroes.length === 0);
        return resolveHkDoliMoveHero(state, heroUid, openLoc >= 0 ? openLoc : null);
      }

      case 'lt_trap_hero_select': {
        const owner = state.players[pending.playerIndex];
        const cands = getLtTrappableHeroes(owner).filter(
          (c) => pending.lockedLocationIndex === undefined || c.locIdx === pending.lockedLocationIndex
        );
        if (cands.length > 0) {
          return resolveLtTrapHeroSelect(state, cands[0].locIdx, cands[0].hero.uid);
        }
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'lt_key_activate_select': {
        const cands = getLtTrappableHeroes(player);
        if (cands.length > 0) {
          return resolveLtKeyActivate(state, cands[0].locIdx, cands[0].hero.uid);
        }
        return { ...state, pending: null };
      }

      case 'lt_invitation_peek': {
        const disc = pending.topTwo[0];
        if (disc) return resolveLtInvitationPeek(state, disc.uid);
        return { ...state, pending: null };
      }

      case 'lt_cane_remove_slipper': {
        const slips = getLtGlassSlippersInPlay(player);
        if (slips.length > 0) return resolveLtCaneRemoveSlipper(state, slips[0].locIdx);
        return { ...state, pending: null };
      }

      case 'lt_thief_pick': {
        const locIdx = player.locations.findIndex((l) =>
          l.heroes.some(
            (h) => h.effectKey === 'lt_ball_gown_cinderella' || h.effectKey === 'lt_cinderella'
          )
        );
        const hero =
          locIdx >= 0
            ? player.locations[locIdx].heroes.find(
                (h) =>
                  h.effectKey === 'lt_ball_gown_cinderella' || h.effectKey === 'lt_cinderella'
              )
            : undefined;
        if (locIdx >= 0 && hero) return resolveLtThiefPick(state, locIdx, hero.uid);
        return { ...state, pending: null };
      }

      case 'lt_never_go_back_order': {
        return resolveLtNeverGoBackOrder(
          state,
          pending.topCards.map((c) => c.uid)
        );
      }

      case 'lt_still_a_chance': {
        return resolveLtStillAChanceChoice(
          state,
          isLtWeddingBellsReady(player) ? 'activate' : 'move'
        );
      }

      case 'lt_and_one_more_discard': {
        return resolveLtAndOneMoreDiscard(state, []);
      }

      case 'lt_jaq_discard_item': {
        const target = state.players[pending.ltPlayerIndex];
        const loc = target.locations[pending.locationIndex];
        const it = loc?.items[0];
        return resolveLtJaqDiscardItem(state, it?.uid ?? null);
      }

      case 'lt_vicious_jokes_pick': {
        const lt = state.players[pending.ltPlayerIndex];
        const card = pending.revealedCards[0];
        const dest = Math.max(0, lt.locations.findIndex((l) => !l.locked));
        if (card) return resolveLtViciousJokesPick(state, card.uid, dest);
        return { ...state, pending: null };
      }

      case 'lotso_bookworm_play': {
        const targets = getLotsoReducibleHeroes(player);
        const best = [...targets].sort((a, b) => {
          const aCat = a.locIdx === 0 ? -10 : 0;
          const bCat = b.locIdx === 0 ? -10 : 0;
          return (
            aCat - bCat ||
            getHeroEffectiveStrength(player.locations[a.locIdx], a.hero, player) -
              getHeroEffectiveStrength(player.locations[b.locIdx], b.hero, player)
          );
        })[0];
        if (!best) return { ...state, pending: null };
        const eff = getHeroEffectiveStrength(player.locations[best.locIdx], best.hero, player);
        const pay = Math.min(player.power, Math.max(0, eff));
        return resolveLotsoBookworm(state, pay, best.locIdx, best.hero.uid);
      }

      case 'lotso_patrolling_pick': {
        const targets = getLotsoReducibleOutsideCaterpillar(player);
        const preferred = targets[0];
        if (!preferred) return { ...state, pending: null };
        return resolveLotsoPatrollingPick(state, preferred.locIdx, preferred.hero.uid);
      }

      case 'lotso_not_age_appropriate_pick': {
        const outsideHeroes = player.locations.flatMap((l, li) =>
          li > 0 ? l.heroes.map((h) => ({ li, h })) : []
        );
        const best = outsideHeroes[0];
        if (best) {
          return resolveLotsoNotAgeAppropriate(state, 'hero', best.li, best.h.uid);
        }
        if (getLotsoBuzzLocationIndex(player) > 0) {
          return resolveLotsoNotAgeAppropriate(state, 'buzz');
        }
        return { ...state, pending: null };
      }

      case 'lotso_original_factory_dest': {
        const hLoc = player.locations.findIndex((l) => l.heroes.length > 0 && !l.locked);
        const dest = hLoc >= 0 ? hLoc : 0;
        return resolveLotsoOriginalFactoryDest(state, dest);
      }

      case 'lotso_big_baby_place': {
        const top = pending.hero;
        if (!top) return { ...state, pending: null };
        const bestLoc = top.effectKey === 'lotso_woody' ? 3 : 2;
        return resolveLotsoBigBabyPlace(state, bestLoc);
      }

      case 'lotso_stretch_move': {
        const locIdx = pending.sourceLocationIndex;
        const loc = player.locations[locIdx];
        const hero = loc?.heroes[0];
        if (hero) {
          const dest = locIdx !== 0 ? 0 : 1;
          return resolveLotsoStretchMove(state, 'hero', hero.uid, dest);
        }
        if ((player.buzzMode ?? 'guardian') === 'guardian' && getLotsoBuzzLocationIndex(player) === locIdx) {
          const dest = locIdx !== 0 ? 0 : 1;
          return resolveLotsoStretchMove(state, 'buzz', null, dest);
        }
        return { ...state, pending: null };
      }

      case 'lotso_wheres_your_kid_pick': {
        const owner = state.players[pending.playerIndex];
        const targets = getLotsoWheresYourKidTargets(owner);
        const best = targets.find((t) => t.locIdx !== 0) ?? targets[0];
        if (!best) return { ...state, pending: null };
        return resolveLotsoWheresYourKidPick(state, best.locIdx, best.hero.uid);
      }

      case 'syn_zero_point_attach': {
        const candidates = player.locations.flatMap((l, li) =>
          l.heroes.map((h) => ({
            li,
            h,
            prio:
              getHeroEffectiveStrength(l, h, player) +
              (h.effectKey === 'syn_frozone' ? 20 : 0) +
              (h.effectKey === 'syn_mr_incredible' ? 15 : 0) +
              ((h.zeroPointEnergies?.length ?? 0) === 0 ? 10 : 0),
          }))
        );
        candidates.sort((a, b) => b.prio - a.prio);
        if (candidates[0]) {
          return resolveSyndromeZeroPointAttach(state, candidates[0].li, candidates[0].h.uid);
        }
        return { ...state, pending: null };
      }

      case 'syn_containment_pick': {
        const candidates = player.locations.flatMap((l, li) =>
          l.heroes
            .map((h) => ({ li, h, str: getHeroEffectiveStrength(l, h, player) }))
            .filter((x) => x.str > 0)
            .map((x) => ({
              ...x,
              prio:
                x.str * 10 +
                (x.h.effectKey === 'syn_frozone' ? 18 : 0) +
                (x.h.effectKey === 'syn_mr_incredible' ? 15 : 0),
            }))
        );
        candidates.sort((a, b) => b.prio - a.prio);
        if (candidates[0]) {
          return resolveSyndromeContainmentUnit(state, candidates[0].li, candidates[0].h.uid);
        }
        return { ...state, pending: null };
      }

      case 'syn_ident_please': {
        const heroDest = player.locations.findIndex((l) => !l.locked && l.heroes.length > 0);
        if (heroDest >= 0) {
          if (
            isSyndromeOmnidroidActiveOnVillainSide(player) &&
            player.omnidroidLocationIndex !== undefined &&
            player.omnidroidLocationIndex !== heroDest &&
            !hasFrozoneAtLocation(player.locations[player.omnidroidLocationIndex])
          ) {
            return resolveSyndromeIdentificationPlease(
              state,
              'omnidroid',
              player.omnidroidLocationIndex,
              '__syn_omnidroid__',
              heroDest
            );
          }
          for (let fi = 0; fi < player.locations.length; fi++) {
            if (fi === heroDest) continue;
            const ally = player.locations[fi].allies.find((a) =>
              canMoveAllyCard(player.locations[fi], a, player)
            );
            if (ally) {
              return resolveSyndromeIdentificationPlease(state, 'ally', fi, ally.uid, heroDest);
            }
          }
        }
        return { ...state, pending: null };
      }

      case 'syn_monologuing_discard': {
        const target = state.players[pending.playerIndex];
        const need = Math.min(3, target.hand.length);
        const scored = [...target.hand]
          .map((c) => ({
            uid: c.uid,
            keep:
              c.effectKey === 'syn_remote'
                ? 100
                : c.effectKey === 'syn_major_modifications'
                  ? 80
                  : c.type === 'condition'
                    ? 60
                    : 20 + c.cost,
          }))
          .sort((a, b) => a.keep - b.keep);
        return resolveSyndromeMonologuingDiscard(
          state,
          scored.slice(0, need).map((x) => x.uid)
        );
      }

      case 'syn_bio_probe_defeat': {
        const opp = state.players[pending.playerIndex];
        const cands = opp.locations.flatMap((l, li) =>
          l.heroes
            .filter(
              (h) =>
                getHeroEffectiveStrength(l, h, opp) <= pending.maxStrength &&
                canTargetHeroForVanquish(opp, h)
            )
            .map((h) => ({ li, h, str: getHeroEffectiveStrength(l, h, opp) }))
        );
        cands.sort((a, b) => b.str - a.str);
        if (cands[0]) {
          return resolveSyndromeBioProbeDefeat(state, cands[0].li, cands[0].h.uid);
        }
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'syn_15_years_place': {
        const opp = state.players[pending.playerIndex];
        const dest =
          opp.omnidroidLocationIndex !== undefined &&
          !opp.locations[opp.omnidroidLocationIndex]?.locked &&
          canPlayHeroToLocation(opp, opp.omnidroidLocationIndex, pending.hero).ok
            ? opp.omnidroidLocationIndex
            : opp.locations.findIndex(
                (l, li) => !l.locked && canPlayHeroToLocation(opp, li, pending.hero).ok
              );
        if (dest >= 0) {
          return resolveSyndrome15YearsPlace(state, dest);
        }
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'syn_teamwork_order': {
        const prio = (c: (typeof pending.cards)[number]) =>
          c.effectKey === 'syn_totally_wicked'
            ? 100
            : c.effectKey === 'syn_no_capes'
              ? 90
              : c.effectKey === 'syn_frozone' || c.effectKey === 'syn_mr_incredible'
                ? 85
                : c.type === 'hero'
                  ? 50 + (c.strength ?? 0)
                  : 40;
        const ordered = [...pending.cards].sort((a, b) => prio(b) - prio(a)).map((c) => c.uid);
        return resolveSyndromeTeamworkOrder(state, ordered);
      }

      case 'oogie_dice_roll': {
        if (pending.chosenResultAllowed) {
          return resolveOogieDiceConfirm(resolveOogieDiceSetResult(state, 6, 6));
        }
        return resolveOogieDiceConfirm(state);
      }

      case 'oogie_making_christmastime_action': {
        const avail = getOogieAvailableRealmActions(player);
        if (avail.length === 0) return { ...state, pending: null };
        const scoreSlot = (s: (typeof avail)[number]['slot']) =>
          s.type === 'vanquish' && hasValidVanquish(player)
            ? 100
            : s.type === 'play_card' && chooseBestCardToPlay(player)
              ? 85
              : s.type === 'gain_power'
                ? 60 + (s.amount ?? 0) * 5
                : s.type === 'activate' && getActivatableCards(player).length > 0
                  ? 50
                  : 20;
        avail.sort((a, b) => scoreSlot(b.slot) - scoreSlot(a.slot));
        return resolveOogieMakingChristmastimeAction(state, avail[0].locIdx, avail[0].slot.id);
      }

      case 'oogie_bagged_him_pick': {
        const eligible = player.villainDiscard.filter(
          (c) =>
            c.type === 'effect' &&
            c.effectKey !== 'oogie_bagged_him' &&
            (c.effectKey !== 'oogie_what_have_we_here' || hasValidVanquish(player)) &&
            (c.effectKey !== 'oogie_its_a_vacation' ||
              player.fateDeck.length + player.fateDiscard.length > 0)
        );
        const preferred =
          (!isOogieJackInPlay(player)
            ? eligible.find((c) => c.effectKey === 'oogie_impostor')
            : undefined) ??
          (isOogieJackInPlay(player)
            ? eligible.find((c) => c.effectKey === 'oogie_what_have_we_here')
            : undefined) ??
          eligible.find((c) => c.effectKey === 'oogie_making_christmastime') ??
          eligible.find((c) => c.effectKey === 'oogie_impostor') ??
          eligible[0];
        if (preferred) {
          return resolveOogieBaggedHimPick(state, preferred.uid);
        }
        return { ...state, pending: null };
      }

      case 'oogie_bats_recover': {
        const allies = player.villainDiscard.filter((c) => c.type === 'ally');
        const prio = (c: (typeof allies)[number]) =>
          c.effectKey === 'oogie_lock' ||
          c.effectKey === 'oogie_shock' ||
          c.effectKey === 'oogie_barrel'
            ? 30
            : (c.strength ?? 1) * 5;
        allies.sort((a, b) => prio(b) - prio(a));
        return resolveOogieBatsRecover(state, allies[0]?.uid ?? null);
      }

      case 'oogie_bathtub_activate': {
        const jackLoc = player.locations.findIndex(
          (l, li) =>
            !l.locked &&
            li !== pending.fromLocIdx &&
            l.heroes.some((h) => h.effectKey === 'oogie_jack_skellington')
        );
        const heroLoc = player.locations.findIndex(
          (l, li) => !l.locked && li !== pending.fromLocIdx && l.heroes.length > 0
        );
        const dest =
          jackLoc >= 0
            ? jackLoc
            : heroLoc >= 0
              ? heroLoc
              : player.locations.findIndex((l, li) => !l.locked && li !== pending.fromLocIdx);
        if (dest < 0) return { ...state, pending: null };
        const carryUids = player.locations[pending.fromLocIdx]?.allies.map((a) => a.uid) ?? [];
        return resolveOogieBathtubActivate(state, dest, carryUids);
      }

      case 'oogie_trick_or_treat_steal': {
        const cands = state.players
          .map((p, idx) => ({ p, idx }))
          .filter(({ p, idx }) => idx !== pending.playerIndex && p.power > 0)
          .sort((a, b) => b.p.power - a.p.power);
        const pickIdx =
          cands[0]?.idx ??
          state.players.findIndex((p) => p.power > 0);
        if (pickIdx >= 0) return resolveOogieTrickOrTreatSteal(state, pickIdx);
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'oogie_santa_discard': {
        const opp = state.players[pending.playerIndex];
        const candidates = opp.hand.filter((c) => c.uid !== pending.cardUid);
        const keepScore = (c: (typeof candidates)[number]) =>
          c.effectKey === 'oogie_impostor'
            ? 80
            : c.effectKey === 'oogie_loaded_dice'
              ? 70
              : c.effectKey === 'oogie_bagged_him'
                ? 60
                : c.effectKey === 'oogie_what_have_we_here'
                  ? 50
                  : 10 + c.cost;
        const drop = [...candidates]
          .sort((a, b) => keepScore(a) - keepScore(b))
          .filter((c) => keepScore(c) < 50)
          .slice(0, 2)
          .map((c) => c.uid);
        return resolveOogieSantaDiscard(state, drop);
      }

      case 'oogie_mayor_place_hero': {
        const owner = state.players[pending.playerIndex];
        const dest =
          [3, 0, 1, 2].find(
            (li) =>
              !owner.locations[li]?.locked &&
              canPlayHeroToLocation(owner, li, pending.hero).ok
          ) ?? 0;
        return resolveOogieMayorPlaceHero(state, dest);
      }

      case 'oogie_set_things_right': {
        const targetP = state.players[pending.targetPlayerIndex];
        const score = (c: CardInstance) =>
          c.effectKey === 'oogie_impostor'
            ? 90
            : c.effectKey === 'oogie_bagged_him'
              ? 80
              : c.effectKey === 'oogie_what_have_we_here'
                ? 70
                : c.effectKey === 'oogie_loaded_dice'
                  ? 60
                  : 10 + c.cost;
        const pick = [...targetP.hand].sort((a, b) => score(b) - score(a))[0];
        if (pick) return resolveOogieSetThingsRight(state, pick.uid);
        return { ...state, pending: pending.resumePending ?? null };
      }

      case 'fate_select_target': {
        const eligibleOpps = state.players.filter(
          (p) =>
            p.playerIndex !== player.playerIndex &&
            !isPlayerProtectedByFateToken(state, p.playerIndex)
        );
        const pool =
          eligibleOpps.length > 0
            ? eligibleOpps
            : state.players.filter((p) => p.playerIndex !== player.playerIndex);
        const sorted = [...pool].sort((a, b) => {
          const pa = getObjectiveProgress(a);
          const pb = getObjectiveProgress(b);
          const ra = pa.target > 0 ? pa.current / pa.target : 0;
          const rb = pb.target > 0 ? pb.current / pb.target : 0;
          return rb - ra || b.power - a.power;
        });
        const targetOpp = sorted[0];
        if (targetOpp) {
          return resolveFateTargetSelection(state, targetOpp.playerIndex);
        }
        return { ...state, pending: null };
      }

      case 'fate_choose': {
        const target = state.players[pending.targetPlayerIndex];
        const cards = pending.revealedCards;
        const targetHasHeroes = target.locations.some((l) => l.heroes.length > 0);
        const targetHasZeroItemHero = target.locations.some((l) =>
          l.heroes.some((h) => (h.attachedItems ?? []).length === 0)
        );
        const targetHasHeroCursedLoc = target.locations.some(
          (l) => l.heroes.length > 0 && l.curses.length > 0
        );
        const targetItems = getHookDiscardableItems(target);

        const scoreFateCard = (c: (typeof cards)[number]) => {
          if (
            (c.effectKey === 'pixie_dust_attach' || c.effectKey === 'taunt_attach') &&
            !target.locations.some((l) =>
              l.heroes.some((h) => isHeroEligibleForFateAttachment(target, l, h, c.effectKey))
            )
          ) {
            return -5;
          }
          if (
            (c.effectKey === 'steal_to_hero' ||
              c.effectKey === 'clever_disguise' ||
              c.effectKey === 'pixie_dust_attach' ||
              c.effectKey === 'taunt_attach' ||
              c.effectKey === 'wish_attach' ||
              c.effectKey === 'dinglehopper_attach' ||
              c.effectKey === 'snarfblat_attach' ||
              c.effectKey === 'medallion_attach' ||
              c.effectKey === 'pickaxe_attach' ||
              c.effectKey === 'wishing_well_attach' ||
              c.effectKey === 'frying_pan_attach') &&
            !targetHasHeroes
          ) {
            return -5;
          }
          if (c.effectKey === 'snow_white_hero') return 4; // Avoid helping Evil Queen find Snow White unless forced!
          if (c.effectKey === 'doc_must_defeat_first') return 22;
          if (c.effectKey === 'happy_lose_poison') return (target.poison ?? 0) > 0 ? 20 : 12;
          if (c.effectKey === 'bashful_brew_tax') return 18;
          if (c.effectKey === 'dopey_buff_others') return targetHasHeroes ? 17 : 10;
          if (c.effectKey === 'grumpy_alone_bonus') return 14;
          if (c.effectKey === 'sneezy_discard_item') {
            const hasItems = target.locations.some((l) => l.items.length > 0);
            return hasItems ? 19 : 11;
          }
          if (c.effectKey === 'sleepy_play_both') return 16;
          if (c.effectKey === 'pickaxe_attach') return 15;
          if (c.effectKey === 'wishing_well_attach') return (target.poison ?? 0) > 0 ? 17 : 11;
          if (c.effectKey === 'woodland_creatures') return target.hand.length > 0 ? 18 : -4;
          if (c.effectKey === 'loves_first_kiss') {
            return (target.poison ?? 0) > 0 || target.fateDiscard.some((f) => f.type === 'hero')
              ? 19
              : -4;
          }
          // Dr. Facilier Fate card priorities
          if (c.effectKey === 'tiana_cost_tax') return controlsTalisman(target) ? 24 : 21;
          if (c.effectKey === 'mama_odie_limit') {
            return isRuleNewOrleansInFortunePile(target) ? 25 : 19;
          }
          if (c.effectKey === 'louis_reveal_fortune') return 18;
          if (c.effectKey === 'ray_play_both') return controlsTalisman(target) ? 23 : 19;
          if (c.effectKey === 'eudora_fate_on_defeat') return controlsTalisman(target) ? 22 : 16;
          if (c.effectKey === 'juju_item_to_fortune') {
            const hasStealable = target.locations.some(
              (l) => !l.locked && getJujuStealableItems(l).length > 0
            );
            return hasStealable ? 21 : 12;
          }
          if (c.effectKey === 'big_daddy_return_fortune') {
            return isRuleNewOrleansInFortunePile(target)
              ? 26
              : (target.fortunePile ?? []).length > 0
                ? 17
                : 10;
          }
          if (c.effectKey === 'charlotte_scry_fortune') return 18;
          if (c.effectKey === 'naveen_scatter_heroes') return targetHasHeroes ? 17 : 12;
          if (c.effectKey === 'almost_there_scry') return 17;
          if (c.effectKey === 'evening_star_ally_fortune') {
            const hasAlly = target.locations.some((l) =>
              l.allies.some((a) => !a.cannotEnterFortunePile)
            );
            return hasAlly ? 20 : -4;
          }
          // Ratigan Fate card priorities
          if (c.effectKey === 'mouse_queen_block') return 26;
          if (c.effectKey === 'basil_discard_item') {
            const hasItems = target.locations.some(
              (l) => !l.locked && getRatiganItemsAtLocation(l).length > 0
            );
            return hasItems ? 25 : 18;
          }
          if (c.effectKey === 'sabotage_item') {
            return getRatiganSabotageTargets(target).length > 0 ? 22 : -4;
          }
          if (c.effectKey === 'flaversham_discount') return 6;
          if (c.effectKey === 'olivia_defeated') return 18;
          if (c.effectKey === 'dawson_basil_bonus') return hasRatiganBasilInRealm(target) ? 20 : 14;
          if (c.effectKey === 'mrs_judson_lose_power') return target.power >= 2 ? 17 : 10;
          if (c.effectKey === 'toby_move_hero') return targetHasHeroes ? 17 : 12;
          if (c.effectKey === 'call_for_help') return 16;
          if (c.effectKey === 'makeshift_balloon') return targetHasHeroes ? 18 : 12;
          if (c.effectKey === 'queens_guards_only_bp') return 15;
          // Scar Fate card priorities
          if (c.effectKey === 'simba_cap_hyenas') return 26;
          if (c.effectKey === 'rafiki_must_defeat_first') return 24;
          if (c.effectKey === 'rafikis_stick') return targetHasHeroes ? 22 : -4;
          if (c.effectKey === 'prophecy_attach') return targetHasZeroItemHero ? 21 : -4;
          if (c.effectKey === 'sarabi_discard_hyena') {
            return target.locations.some((l) => l.allies.some(isScarHyena)) ? 22 : 12;
          }
          if (c.effectKey === 'hakuna_matata') {
            const hasWeak = (target.successionPile ?? []).some((h) => (h.strength ?? 0) <= 3);
            return hasWeak ? 25 : targetHasHeroes ? 14 : -4;
          }
          if (c.effectKey === 'nala_move_hero') return targetHasHeroes ? 16 : 11;
          if (c.effectKey === 'pumbaa_timon_buff' || c.effectKey === 'timon_pumbaa_buff') return 15;
          if (c.effectKey === 'zazu_strength_shift') return 13;
          if (c.effectKey === 'mufasa_succession') return 8;
          // Yzma Fate card priorities
          if (c.effectKey === 'yzma_kuzco') return 26;
          if (c.effectKey === 'yzma_kid_shield') return 24;
          if (c.effectKey === 'yzma_bucky') return 23;
          if (c.effectKey === 'yzma_chicha') return target.power >= 2 ? 20 : 14;
          if (c.effectKey === 'yzma_pacha') return 21;
          if (c.effectKey === 'yzma_wrong_lever') return target.power >= 3 ? 25 : 15;
          if (c.effectKey === 'yzma_on_the_run') return targetHasHeroes ? 22 : -5;
          if (c.effectKey === 'yzma_beware_groove') return targetHasHeroes ? 20 : -5;
          if (c.effectKey === 'yzma_peasant') return 16;
          if (c.effectKey === 'yzma_path_righteousness') return target.locations.some((l) => l.allies.length > 0) ? 18 : 10;
          // Cruella Fate card priorities
          if (c.effectKey === 'cruella_pongo') return 26;
          if (c.effectKey === 'cruella_anita_roger') return 24;
          if (c.effectKey === 'cruella_flew_the_coop') {
            return (target.capturedPuppies?.length ?? 0) > 0 ? 25 : -4;
          }
          if (c.effectKey === 'cruella_were_labradors') {
            const hasBoardPups = target.locations.some((l) => (l.puppyTokens?.length ?? 0) > 0);
            return hasBoardPups ? 23 : -4;
          }
          if (c.effectKey === 'cruella_nanny') return 21;
          if (c.effectKey === 'cruella_perdita') {
            return (target.capturedPuppies?.length ?? 0) > 0 ? 22 : 12;
          }
          if (c.effectKey === 'cruella_reckless_driving') {
            return getCruellaItemsInRealm(target).length > 0 ? 20 : -4;
          }
          if (c.effectKey === 'cruella_sergeant_tibbs') {
            const boardPups = target.locations.reduce(
              (s, l) => s + (l.puppyTokens?.length ?? 0),
              0
            );
            return boardPups >= 2 ? 19 : 11;
          }
          if (c.effectKey === 'cruella_twilight_bark') {
            return target.fateDiscard.some((f) => f.type === 'hero') ? 19 : -4;
          }
          if (c.effectKey === 'cruella_colonel') return targetHasHeroes ? 17 : 10;
          if (c.effectKey === 'cruella_captain') {
            return target.locations.some((l) => l.allies.length > 0) ? 16 : 9;
          }
          // Mother Gothel Fate card priorities
          if (c.effectKey === 'gothel_flynn') return 27;
          if (c.effectKey === 'gothel_floating_lights') {
            return getRapunzelLocationIndex(target) < 3 ? 25 : -4;
          }
          if (c.effectKey === 'gothel_aging') {
            return getGothelAgingTargets(target).length > 0 ? 24 : -4;
          }
          if (c.effectKey === 'gothel_everyone_dream') {
            return getMotherGothelTrust(target) > 0 ? 23 : 10;
          }
          if (c.effectKey === 'gothel_queen_king') {
            return getMotherGothelTrust(target) > 0 ? 22 : 16;
          }
          if (c.effectKey === 'gothel_pascal') return 21;
          if (c.effectKey === 'gothel_ulf') {
            return target.locations.some((l) => l.allies.length > 0) ? 20 : 13;
          }
          if (c.effectKey === 'gothel_hook_hand') {
            return target.hand.length > 0 ? 19 : 11;
          }
          if (c.effectKey === 'gothel_maximus') return 18;
          if (c.effectKey === 'gothel_shorty') return 16;
          if (c.effectKey === 'frying_pan_attach') {
            return targetHasHeroes ? 17 : -4;
          }
          // Pete Fate card priorities
          if (c.effectKey === 'pete_mickey') return 30;
          if (c.effectKey === 'pete_donald') return 26;
          if (c.effectKey === 'pete_horace') return 24;
          if (c.effectKey === 'pete_outlawed') return 23;
          if (c.effectKey === 'pete_knocked_silly') return 22;
          if (c.effectKey === 'pete_tired') return 21;
          if (c.effectKey === 'pete_pluto') return target.locations.some((l) => l.items.length > 0) ? 20 : 12;
          if (c.effectKey === 'pete_clarabelle') return 19;
          if (c.effectKey === 'pete_minnie') return 18;
          if (c.effectKey === 'pete_oswald') return 17;
          if (c.effectKey === 'pete_goofy') return target.locations.some((l) => l.allies.length > 0) ? 16 : 9;
          if (c.effectKey === 'pete_hide') return targetHasHeroes ? 15 : -4;
          // Madam Mim Fate card priorities
          if (c.effectKey === 'mim_merlin_return') {
            return (target.merlinDiscard?.length ?? 0) > 0 ? 32 : -4;
          }
          if (c.effectKey === 'mim_germ_merlin') {
            const hasMimTrans = target.locations.some((l) =>
              l.allies.some((a) => a.isMimTransformation)
            );
            return hasMimTrans ? 28 : -4;
          }
          if (c.effectKey === 'mim_bird_arthur') {
            return target.hand.length >= 3 ? 25 : 10;
          }
          if (c.effectKey === 'mim_archimedes') {
            const hasMerlin = target.locations.some((l) =>
              l.heroes.some((h) => h.isMerlinTransformation)
            );
            return hasMerlin && (target.merlinDeck?.length ?? 0) > 0 ? 22 : -4;
          }
          if (c.effectKey === 'mim_knowledge_wisdom') {
            const hasMerlin = target.locations.some((l) =>
              l.heroes.some((h) => h.isMerlinTransformation)
            );
            return hasMerlin ? 20 : -4;
          }
          // Gaston Fate card priorities
          if (c.effectKey === 'gaston_belle') return 42;
          if (c.effectKey === 'gaston_it_is_you') {
            return getGastonRemainingObstacles(target) < 8 ? 38 : -6;
          }
          if (c.effectKey === 'gaston_massaging_feet') {
            return getGastonRemainingObstacles(target) < 8 ? 34 : -6;
          }
          if (c.effectKey === 'gaston_saving_my_life') {
            return getGastonRemainingObstacles(target) < 8 ? 32 : -6;
          }
          if (c.effectKey === 'gaston_many_books') {
            return getGastonRemainingObstacles(target) < 8 ? 26 : -6;
          }
          if (c.effectKey === 'gaston_magic_mirror') {
            const beastOnBoard = target.locations.some((l) =>
              l.heroes.some((h) => h.effectKey === 'gaston_beast')
            );
            return !beastOnBoard ? 30 : 8;
          }
          if (c.effectKey === 'gaston_beast') return 28;
          if (c.effectKey === 'gaston_maurice') return 25;
          if (c.effectKey === 'gaston_cogsworth') return targetHasHeroes ? 22 : 12;
          if (c.effectKey === 'gaston_lumiere') return targetHasHeroes ? 18 : 10;
          if (c.effectKey === 'gaston_mrs_potts') return targetHasHeroes ? 17 : 8;
          if (c.effectKey === 'gaston_be_our_guest') {
            return target.fateDiscard.some((d) => d.type === 'hero') ? 29 : -6;
          }
          if (c.effectKey === 'gaston_maurices_invention') return 19;
          if (c.effectKey === 'gaston_the_rose') return 14;
          // Horned King Fate card priorities
          if (c.effectKey === 'hk_hen_wen') return 42;
          if (c.effectKey === 'hk_gurgis_sacrifice') {
            return target.cauldronState === 'power' ? 40 : 12;
          }
          if (c.effectKey === 'hk_witches') return 36;
          if (c.effectKey === 'hk_dyrnwyn') return targetHasHeroes ? 34 : -6;
          if (c.effectKey === 'hk_believe_in_you') return target.hand.length >= 3 ? 28 : 10;
          if (c.effectKey === 'hk_fflewddur') return 26;
          if (c.effectKey === 'hk_fair_folk') {
            const hasOpenNoSoldiers = target.locations.some(
              (l) => !l.locked && !l.items.some((it) => it.effectKey === 'hk_ancient_soldiers')
            );
            return hasOpenNoSoldiers ? 27 : 12;
          }
          if (c.effectKey === 'hk_gurgis_happy_day') return 22;
          if (c.effectKey === 'hk_reunited') {
            return target.fateDiscard.some((d) => d.type === 'hero') ? 30 : -6;
          }
          if (c.effectKey === 'hk_doli') return targetHasHeroes ? 20 : 10;
          if (c.effectKey === 'hk_taran') return 18;
          if (c.effectKey === 'hk_eilonwy') return 17;
          if (c.effectKey === 'hk_gurgi') return 15;
          // Lady Tremaine Fate card priorities
          if (c.effectKey === 'lt_slipper_castle' || c.effectKey === 'lt_slipper_room') return 46;
          if (c.effectKey === 'lt_fairy_godmother') return 44;
          if (c.effectKey === 'lt_ball_gown_cinderella') return 40;
          if (c.effectKey === 'lt_cinderella') return 32;
          if (c.effectKey === 'lt_gus') return 28;
          if (c.effectKey === 'lt_jaq') return 25;
          if (c.effectKey === 'lt_bibbidi') return target.locations.some((l) => l.heroes.some((h) => h.trapped)) ? 34 : 8;
          if (c.effectKey === 'lt_sweet_nightingale') return target.locations.some((l) => l.allies.length > 0) ? 22 : -4;
          if (c.effectKey === 'lt_bruno') return 18;
          if (c.effectKey === 'lightning_bolt_trap') {
            const hasUntrappedTitan = target.locations.some((l) =>
              l.allies.some((a) => a.type === 'titan' && !a.trapped)
            );
            return hasUntrappedTitan ? 22 : -4;
          }
          if (c.effectKey === 'zeus_trap_titan') return 20;
          if (c.effectKey === 'hercules_block_titans') return 20;
          if (c.effectKey === 'hera_trap_titan') {
            return target.locations.some((l) =>
              l.allies.some((a) => a.type === 'titan' && !a.trapped)
            )
              ? 19
              : 11;
          }
          if (c.effectKey === 'pegasus_push_titan') {
            return target.locations.some(
              (l, idx) =>
                idx > 0 &&
                !hasHerculesAtLocation(l) &&
                l.allies.some((a) => a.type === 'titan' && !a.trapped)
            )
              ? 18
              : 9;
          }
          if (c.effectKey === 'go_the_distance') {
            const canPushTitan = target.locations.some(
              (l, idx) => idx > 0 && l.allies.some((a) => a.type === 'titan' && !a.trapped)
            );
            return canPushTitan ? 19 : targetHasHeroes ? 11 : -4;
          }
          if (c.effectKey === 'gospel_truth_discard') {
            return getGospelTruthTargets(target).length > 0 ? 15 : -4;
          }
          if (c.effectKey === 'hermes_summon_zeus') return 15;
          if (c.effectKey === 'megara_move_hero') return targetHasHeroes ? 13 : 9;
          if (c.effectKey === 'phil_buff_hercules') return 12;
          if (c.effectKey === 'medallion_attach') return 13;
          if (c.effectKey === 'return_to_form_revive') {
            return target.fateDiscard.some((f) => f.type === 'hero' && (f.strength ?? 0) <= 4)
              ? 15
              : -5;
          }
          if (c.effectKey === 'ariel_steal_and_block') {
            return getArielMovableItems(target, -1).length > 0 ? 18 : 14;
          }
          if (c.effectKey === 'sebastian_steal_contract') {
            return getSebastianStealableContracts(target).length > 0 ? 17 : 9;
          }
          if (c.effectKey === 'grimsby_move_lock') return 15;
          if (c.effectKey === 'snarfblat_attach') return 15;
          if (c.effectKey === 'dinglehopper_attach') return 12;
          if (c.effectKey === 'eric_move_hero') return 13;
          if (c.effectKey === 'max_move_ursula') return 12;
          if (c.effectKey === 'scuttle_attach_discard_item') {
            return target.fateDiscard.some((f) => f.type === 'item') ? 13 : 8;
          }
          if (c.effectKey === 'flounder_shuffle_discard') {
            return target.villainDiscard.length >= 2 ? 12 : 7;
          }
          if (c.effectKey === 'sword_of_truth_attach') {
            return targetHasZeroItemHero ? 12 : -5;
          }
          if (c.effectKey === 'once_upon_a_dream_discard_curse') {
            return targetHasHeroCursedLoc ? 16 : -4;
          }
          if (c.effectKey === 'narrow_escape_revive_hero') {
            return target.fateDiscard.some((f) => f.type === 'hero') ? 13 : -5;
          }
          if (c.effectKey === 'crushing_blow_discard_ally') {
            return getCrushingBlowEligibleAllies(target).length > 0 ? 12 : -4;
          }
          if (c.effectKey === 'treachery_lose_power_2') {
            return target.power >= 2 ? 9 : 2;
          }
          if (c.effectKey === 'steal_item_on_enter') {
            const hasLampOrScarab = target.locations.some(
              (l, idx) =>
                !l.locked &&
                getStealableItemsAtLocation(target, idx).some(
                  (s) => s.item.defId === 'jf_lamp' || s.item.defId === 'jf_scarab'
                )
            );
            return hasLampOrScarab ? 19 : 11;
          }
          if (c.effectKey === 'carpet_must_defeat_first') return 14;
          if (c.effectKey === 'jasmine_draw_minus_one') return 13;
          if (c.effectKey === 'genie_lamp_bonus') return 15;
          if (c.effectKey === 'wish_attach') return 12;
          if (c.type === 'hero') {
            const canPlaceAnywhere = target.locations.some((_, idx) =>
              canPlayHeroToLocation(target, idx, c).ok
            );
            if (!canPlaceAnywhere) return -6;
          }
          if (c.effectKey === 'splitting_headache_discard_item') {
            return targetItems.length > 0 ? 11 : -4;
          }
          if (c.effectKey === 'aurora_reveal_hero') return 15;
          if (c.effectKey === 'merryweather_block_curse') return 14;
          if (c.effectKey === 'king_stefan_move_maleficent') {
            const hasGreenFire = target.locations.some((l) =>
              l.curses.some((cur) => cur.effectKey === 'curse_green_fire')
            );
            return hasGreenFire ? 17 : 10;
          }
          if (c.effectKey === 'prince_phillip_discard_allies') {
            return target.locations.some((l) => l.allies.length > 0) ? 14 : 9;
          }
          if (c.effectKey === 'fauna_discard_dreamless') {
            return target.locations.some((l) =>
              l.curses.some((cur) => cur.effectKey === 'curse_dreamless_sleep')
            )
              ? 15
              : 6;
          }
          if (c.effectKey === 'flora_reveal_hand') return 9;
          if (c.effectKey === 'guards_two_allies') return 10;
          if (c.effectKey === 'tick_tock_discard_hand') return 13;
          if (c.effectKey === 'taunt_attach') return 11;
          if (c.effectKey === 'pixie_dust_attach') return 10;
          if (c.effectKey === 'lost_boys_two_allies') return 11;
          if (c.effectKey === 'tinker_bell_discard_ally') {
            return target.locations.some((l) => l.allies.length > 0) ? 12 : 6;
          }
          if (c.effectKey === 'robin_tax_drain') return 14;
          if (c.effectKey === 'block_effects') return 12;
          if (c.effectKey === 'little_john_steal') return target.power >= 3 ? 13 : 8;
          if (c.effectKey === 'steal_to_hero') return target.power >= 3 ? 11 : 5;
          if (c.effectKey === 'clever_disguise') return 9;
          if (c.effectKey === 'friar_discard_warrants') {
            const hasWarrant = target.locations.some((l) =>
              l.items.some((i) => i.effectKey === 'warrant_tax')
            );
            return hasWarrant ? 13 : 7;
          }
          // Syndrome Fate card priorities
          if (c.effectKey === 'syn_totally_wicked') {
            return target.omnidroidStage === 'vx8' ? 25 : 22;
          }
          if (c.effectKey === 'syn_no_capes') {
            return target.locations.some((l) => l.allies.length > 0) ? 20 : 12;
          }
          if (c.effectKey === 'syn_frozone') return 21;
          if (c.effectKey === 'syn_mr_incredible') return 22;
          if (c.effectKey === 'syn_elastigirl') {
            return target.locations.some((l) => l.allies.length > 0) ? 19 : 13;
          }
          if (c.effectKey === 'syn_violet') {
            const hasZp = target.locations.some((l) =>
              l.heroes.some((h) => (h.zeroPointEnergies?.length ?? 0) > 0)
            );
            return hasZp ? 20 : 14;
          }
          if (c.effectKey === 'syn_dash') return 16;
          if (c.effectKey === 'syn_jack_jack') return targetHasHeroes ? 17 : 10;
          if (c.effectKey === 'syn_force_field') return targetHasHeroes ? 18 : -4;
          if (c.effectKey === 'syn_teamwork') return 14;
          if (c.effectKey === 'syn_monologuing') return target.hand.length >= 3 ? 18 : 10;
          if (c.effectKey === 'syn_infiltrate') {
            const hasMod = target.locations.some((l) =>
              l.items.some((i) => i.effectKey === 'syn_major_modifications')
            );
            return hasMod ? 19 : 6;
          }
          // Oogie Boogie Fate card priorities
          if (c.effectKey === 'oogie_sally') return 28;
          if (c.effectKey === 'oogie_hello_oogie') return 26;
          if (c.effectKey === 'oogie_set_things_right') return target.hand.length > 0 ? 25 : -4;
          if (c.effectKey === 'oogie_distraction') return targetHasHeroes ? 22 : -4;
          if (c.effectKey === 'oogie_doctor_finkelstein') return 23;
          if (c.effectKey === 'oogie_zero') return isOogieJackInPlay(target) ? 24 : 15;
          if (c.effectKey === 'oogie_mayor') return 20;
          if (c.effectKey === 'oogie_citizens') return 18;
          if (c.effectKey === 'oogie_jack_skellington') return 2; // Don't help summon Jack early unless forced!
          return c.type === 'hero' ? (c.strength ?? 2) + 3 : 5;
        };

        const chosen = [...cards].sort((a, b) => scoreFateCard(b) - scoreFateCard(a))[0];

        // If Sleepy allows a second Fate card and the remaining card is unplayable / harmful to us (like Snow White when avoidable), skip it!
        if (pending.sleepySecondCardPending && scoreFateCard(chosen) < 0) {
          return skipSleepySecondFate(state);
        }

        // Woodland Creatures (Evil Queen): discard Take a Bite or an unplayed Ingredient from her hand
        if (chosen.effectKey === 'woodland_creatures') {
          const playedSet = new Set((target.playedIngredients ?? []).map((c) => c.defId));
          const dropCard =
            target.hand.find((c) => c.effectKey === 'take_a_bite') ??
            target.hand.find((c) => c.type === 'ingredient' && !playedSet.has(c.defId)) ??
            target.hand.find((c) => c.effectKey === 'magic_mirror') ??
            target.hand[0];
          return resolveFateChoice(
            state,
            chosen.uid,
            0,
            dropCard ? { woodlandDiscardCardUid: dropCard.uid } : undefined
          );
        }

        // Love's First Kiss (Evil Queen): -1 Poison + put best Hero from Fate discard on top of Fate deck
        if (chosen.effectKey === 'loves_first_kiss') {
          const discardHeroes = target.fateDiscard.filter((f) => f.type === 'hero');
          const topHero =
            discardHeroes.find((h) => h.effectKey === 'doc_must_defeat_first') ??
            discardHeroes.find((h) => h.effectKey === 'happy_lose_poison') ??
            discardHeroes.find((h) => h.effectKey === 'bashful_brew_tax') ??
            discardHeroes[0];
          return resolveFateChoice(
            state,
            chosen.uid,
            0,
            topHero ? { lovesFirstKissHeroUid: topHero.uid } : undefined
          );
        }

        // Once Upon a Dream: discard a Curse from a Hero-occupied location
        if (chosen.effectKey === 'once_upon_a_dream_discard_curse') {
          const locIdx = target.locations.findIndex(
            (l) => l.heroes.length > 0 && l.curses.length > 0
          );
          const safeIdx = locIdx >= 0 ? locIdx : 0;
          const curseUid = locIdx >= 0 ? target.locations[locIdx].curses[0]?.uid : undefined;
          return resolveFateChoice(
            state,
            chosen.uid,
            safeIdx,
            curseUid ? { targetCurseUid: curseUid } : undefined
          );
        }

        // Splitting Headache: discard Hook's best Item
        if (chosen.effectKey === 'splitting_headache_discard_item') {
          const priorityItem =
            targetItems.find((i) => i.item.effectKey === 'grant_action_move_hero') ??
            targetItems.find((i) => i.item.effectKey === 'grant_action_vanquish') ??
            targetItems.find((i) => i.item.effectKey === 'cutlass_attach') ??
            targetItems[0];
          return resolveFateChoice(
            state,
            chosen.uid,
            0,
            priorityItem
              ? {
                  targetItemRef: {
                    locIdx: priorityItem.locIdx,
                    itemUid: priorityItem.item.uid,
                    attachedToAllyUid: priorityItem.attachedToAllyUid,
                  },
                }
              : undefined
          );
        }

        // Crushing Blow: discard Jafar's best Ally with Strength <= 3 (prefer Iago or Razoul!)
        if (chosen.effectKey === 'crushing_blow_discard_ally') {
          const eligible = getCrushingBlowEligibleAllies(target);
          const pickedAlly =
            eligible.find((e) => e.ally.defId === 'jf_iago') ??
            eligible.find((e) => e.ally.defId === 'jf_razoul') ??
            [...eligible].sort((a, b) => b.strength - a.strength)[0];
          return resolveFateChoice(
            state,
            chosen.uid,
            0,
            pickedAlly ? { targetAllyUid: pickedAlly.ally.uid } : undefined
          );
        }

        // Narrow Escape: revive best Hero from Jafar's Fate discard (prefer Aladdin / Genie / Jasmine / Carpet)
        if (chosen.effectKey === 'narrow_escape_revive_hero') {
          const discardHeroes = target.fateDiscard.filter((f) => f.type === 'hero');
          const revived =
            discardHeroes.find((h) => h.defId === 'jf_f_aladdin') ??
            discardHeroes.find((h) => h.defId === 'jf_f_genie') ??
            discardHeroes.find((h) => h.defId === 'jf_f_carpet') ??
            discardHeroes.find((h) => h.defId === 'jf_f_jasmine') ??
            discardHeroes[0];
          const lampLocIdx = target.locations.findIndex(
            (l) => !l.locked && l.items.some((i) => i.defId === 'jf_lamp')
          );
          const destIdx =
            revived?.effectKey === 'steal_item_on_enter' && lampLocIdx >= 0
              ? lampLocIdx
              : Math.max(
                  0,
                  target.locations.findIndex((l) => !l.locked)
                );
          return resolveFateChoice(
            state,
            chosen.uid,
            destIdx,
            revived ? { reviveHeroUid: revived.uid } : undefined
          );
        }

        // Return to Form (Ursula): revive Hero with Strength <= 4 to Ursula's location
        if (chosen.effectKey === 'return_to_form_revive') {
          const discardHeroes = target.fateDiscard.filter(
            (f) => f.type === 'hero' && (f.strength ?? 0) <= 4
          );
          const revived =
            discardHeroes.find((h) => h.defId === 'ur_f_ariel') ??
            discardHeroes.find((h) => h.defId === 'ur_f_sebastian') ??
            discardHeroes.find((h) => h.defId === 'ur_f_grimsby') ??
            discardHeroes.find((h) => h.defId === 'ur_f_eric') ??
            discardHeroes[0];
          const destIdx =
            target.currentLocation >= 0 && !target.locations[target.currentLocation].locked
              ? target.currentLocation
              : Math.max(0, target.locations.findIndex((l) => !l.locked));
          return resolveFateChoice(
            state,
            chosen.uid,
            destIdx,
            revived ? { reviveHeroUid: revived.uid } : undefined
          );
        }

        // Lightning Bolt (Hades): trap all Titans at the location with the most untrapped Titans (prefer Olympus!)
        if (chosen.effectKey === 'lightning_bolt_trap') {
          let bestIdx = 3;
          let bestCount = -1;
          target.locations.forEach((loc, idx) => {
            if (loc.locked) return;
            const cnt = loc.allies.filter((a) => a.type === 'titan' && !a.trapped).length;
            const weighted = cnt * 10 + (cnt > 0 ? idx : 0);
            if (weighted > bestCount) {
              bestCount = weighted;
              bestIdx = idx;
            }
          });
          return resolveFateChoice(state, chosen.uid, bestIdx);
        }

        // The Gospel Truth (Hades): discard best Ally or Item (never a Titan)
        if (chosen.effectKey === 'gospel_truth_discard') {
          const targets = getGospelTruthTargets(target);
          const pick =
            targets.find((t) => t.card.effectKey === 'chariot_ride') ??
            targets.find((t) => Boolean(t.hostHeroUid)) ??
            targets.find((t) => t.card.effectKey === 'cerberus_adjacent') ??
            targets.find((t) => t.card.effectKey === 'panic_discount') ??
            targets[0];
          return resolveFateChoice(
            state,
            chosen.uid,
            pick?.locIdx ?? 0,
            pick
              ? {
                  gospelTruthTarget: {
                    locIdx: pick.locIdx,
                    cardUid: pick.card.uid,
                    cardKind: pick.cardKind,
                    attachedToAllyUid: pick.attachedToAllyUid,
                    hostHeroUid: pick.hostHeroUid,
                  },
                }
              : undefined
          );
        }

        // Go the Distance (Hades): push furthest untrapped Titan back up to 2 spaces toward Underworld!
        if (chosen.effectKey === 'go_the_distance') {
          for (let i = target.locations.length - 1; i >= 1; i--) {
            const titan = target.locations[i].allies.find(
              (a) => a.type === 'titan' && !a.trapped
            );
            if (titan) {
              const dest = Math.max(0, i - 2);
              return resolveFateChoice(state, chosen.uid, dest, {
                goDistanceChoice: {
                  mode: 'titan',
                  fromLocIdx: i,
                  titanUid: titan.uid,
                  toLocIdx: dest,
                },
              });
            }
          }
          // Otherwise move Zeus or Hercules onto a location with Titans
          for (let i = 0; i < target.locations.length; i++) {
            if (hasHydrosAtLocation(target.locations[i])) continue;
            const h = target.locations[i].heroes[0];
            if (!h) continue;
            const dest = target.locations.findIndex((l, idx) => !l.locked && idx !== i);
            if (dest >= 0) {
              return resolveFateChoice(state, chosen.uid, dest, {
                goDistanceChoice: {
                  mode: 'hero',
                  fromLocIdx: i,
                  heroUid: h.uid,
                  toLocIdx: dest,
                },
              });
            }
          }
          return resolveFateChoice(state, chosen.uid, 0);
        }

        // The Evening Star (Dr. Facilier): put best Ally in Facilier's Realm into Fortune pile (prefer Masked Spirits or Shadow Man!)
        if (chosen.effectKey === 'evening_star_ally_fortune') {
          let bestAlly: { locIdx: number; allyUid: string; score: number } | null = null;
          target.locations.forEach((loc, idx) => {
            loc.allies.forEach((a) => {
              if (a.cannotEnterFortunePile) return;
              let sc = (a.strength ?? 1) * 3;
              if (a.effectKey === 'masked_spirits') sc += 25; // Poisons Fortune pile!
              if (a.effectKey === 'shadow_spirits_ally') sc += 16;
              if (a.effectKey === 'lawrence_intercept') sc += 12;
              if (!bestAlly || sc > bestAlly.score) {
                bestAlly = { locIdx: idx, allyUid: a.uid, score: sc };
              }
            });
          });
          const picked = bestAlly as { locIdx: number; allyUid: string; score: number } | null;
          return resolveFateChoice(
            state,
            chosen.uid,
            picked?.locIdx ?? 0,
            picked
              ? { eveningStarAllyRef: { locIdx: picked.locIdx, allyUid: picked.allyUid } }
              : undefined
          );
        }

        // If card targets an existing Hero (Steal from the Rich / Clever Disguise / Pixie Dust / Taunt / Sword of Truth / Wish / Dinglehopper / Snarfblat / Medallion / Pickaxe / Wishing Well)
        if (
          chosen.effectKey === 'steal_to_hero' ||
          chosen.effectKey === 'clever_disguise' ||
          chosen.effectKey === 'pixie_dust_attach' ||
          chosen.effectKey === 'taunt_attach' ||
          chosen.effectKey === 'sword_of_truth_attach' ||
          chosen.effectKey === 'wish_attach' ||
          chosen.effectKey === 'dinglehopper_attach' ||
          chosen.effectKey === 'snarfblat_attach' ||
          chosen.effectKey === 'medallion_attach' ||
          chosen.effectKey === 'pickaxe_attach' ||
          chosen.effectKey === 'wishing_well_attach' ||
          chosen.effectKey === 'syn_force_field'
        ) {
          let bestHero: { locIdx: number; heroUid: string; str: number } | null = null;
          target.locations.forEach((loc, idx) => {
            loc.heroes.forEach((h) => {
              if (!isHeroEligibleForFateAttachment(target, loc, h, chosen.effectKey)) {
                return;
              }
              let str = getHeroEffectiveStrength(loc, h, target);
              if (chosen.effectKey === 'pixie_dust_attach' && h.effectKey === 'peter_pan_target') {
                str += 20;
              }
              if (chosen.effectKey === 'wish_attach' && h.defId === 'jf_f_genie') {
                str += 20;
              }
              if (chosen.effectKey === 'snarfblat_attach' && h.defId === 'ur_f_triton') {
                str += 25;
              }
              if (chosen.effectKey === 'dinglehopper_attach' && (idx === 0 || idx === 2)) {
                str += 12;
              }
              if (chosen.effectKey === 'taunt_attach' && h.effectKey !== 'peter_pan_target') {
                str += 15;
              }
              if (chosen.effectKey === 'medallion_attach' && (h.effectKey === 'hercules_block_titans' || h.effectKey === 'zeus_trap_titan')) {
                str += 20;
              }
              if (
                (chosen.effectKey === 'pickaxe_attach' || chosen.effectKey === 'wishing_well_attach') &&
                (h.effectKey === 'snow_white_hero' || h.effectKey === 'doc_must_defeat_first')
              ) {
                str += 22;
              }
              if (chosen.effectKey === 'syn_force_field') {
                if ((h.stolenItems?.length ?? 0) > 0) str += 30;
                if (h.effectKey === 'syn_mr_incredible' || h.effectKey === 'syn_frozone') str += 18;
              }
              if (chosen.effectKey === 'sword_of_truth_attach' && loc.curses.length === 0) {
                str += 10; // Make an uncursed location more expensive to curse!
              }
              if (!bestHero || str > bestHero.str) {
                bestHero = { locIdx: idx, heroUid: h.uid, str };
              }
            });
          });
          if (bestHero) {
            const picked = bestHero as { locIdx: number; heroUid: string; str: number };
            return resolveFateChoice(state, chosen.uid, picked.locIdx, picked.heroUid);
          }
        }

        // Choose best target location on opponent's board
        let targetLoc = Math.max(
          0,
          target.locations.findIndex((l) => !l.locked)
        );
        let bestLocScore = -999;
        target.locations.forEach((loc, idx) => {
          const allowLockedSnowWhite = chosen.effectKey === 'snow_white_hero' && idx === 3;
          if (loc.locked && !allowLockedSnowWhite) return;
          if (chosen.type === 'hero' && !canPlayHeroToLocation(target, idx, chosen).ok) return;
          let s = 0;
          const topCount = loc.actions.filter((a) => a.position === 'top').length;
          if (loc.heroes.length === 0 && topCount > 0) s += 6;
          if (topCount === 0) s -= 4;
          if (chosen.effectKey === 'steal_item_on_enter') {
            const stealables = getStealableItemsAtLocation(target, idx);
            if (stealables.some((it) => it.item.defId === 'jf_lamp')) s += 35;
            else if (stealables.some((it) => it.item.defId === 'jf_scarab')) s += 24;
            else if (stealables.length > 0) s += 16;
          }
          if (chosen.effectKey === 'genie_lamp_bonus' && loc.items.some((i) => i.defId === 'jf_lamp')) {
            s += 22;
          }
          if (
            chosen.effectKey === 'tinker_bell_discard_ally' &&
            loc.allies.length > 0
          ) {
            s += 16;
          }
          if (
            chosen.effectKey === 'prince_phillip_discard_allies' &&
            loc.allies.length > 0
          ) {
            s += 18 + loc.allies.length * 4;
          }
          if (
            chosen.effectKey === 'fauna_discard_dreamless' &&
            loc.curses.some((c) => c.effectKey === 'curse_dreamless_sleep')
          ) {
            s += 24;
          }
          if (
            chosen.effectKey === 'merryweather_block_curse' &&
            loc.curses.length === 0
          ) {
            s += 16;
          }
          if (loc.curses.some((c) => c.effectKey === 'curse_forest_of_thorns')) {
            s += 20; // Breaks Forest of Thorns!
          }
          if (chosen.effectKey === 'tick_tock_discard_hand' && (idx === 0 || idx === 2)) {
            s += 10;
          }
          if (
            chosen.effectKey === 'friar_discard_warrants' &&
            loc.items.some((i) => i.effectKey === 'warrant_tax')
          ) {
            s += 18;
          }
          if (loc.allies.some((a) => a.isWicket) && chosen.effectKey === 'unwicket_here') {
            s += 12;
          }
          if (chosen.effectKey === 'zeus_trap_titan') {
            // Best at Mount Olympus or right ahead of advancing Titans!
            if (idx === 3) s += 20;
            if (idx > 0 && target.locations[idx - 1].allies.some((a) => a.type === 'titan' && !a.trapped)) {
              s += 18;
            }
          }
          if (chosen.effectKey === 'hercules_block_titans') {
            const untrappedTitans = loc.allies.filter((a) => a.type === 'titan' && !a.trapped).length;
            if (idx < 3 && untrappedTitans > 0) s += 22 + untrappedTitans * 8;
          }
          if (chosen.effectKey === 'hera_trap_titan') {
            const untrappedTitans = loc.allies.filter((a) => a.type === 'titan' && !a.trapped).length;
            if (untrappedTitans > 0) s += 20 + idx * 4;
          }
          if (chosen.effectKey === 'pegasus_push_titan') {
            const untrappedTitans = loc.allies.filter((a) => a.type === 'titan' && !a.trapped).length;
            if (idx > 0 && untrappedTitans > 0 && !hasHerculesAtLocation(loc)) {
              s += 22 + idx * 5;
            }
          }
          if (chosen.effectKey === 'sneezy_discard_item' && loc.items.length > 0) {
            s += 24 + (loc.items.some((i) => i.effectKey === 'magic_mirror') ? 12 : 0);
          }
          if (chosen.effectKey === 'snow_white_hero' && idx === 3) {
            s += 100;
          }
          if (chosen.effectKey === 'juju_item_to_fortune') {
            const stealable = getJujuStealableItems(loc);
            if (stealable.some((st) => st.item.effectKey === 'masked_spirits')) s += 30;
            else if (stealable.some((st) => st.item.effectKey === 'illusion_powder')) s += 22;
            else if (stealable.length > 0) s += 16;
          }
          if (
            target.villainId === 'dr_facilier' &&
            chosen.type === 'hero' &&
            idx === 0
          ) {
            s += 8; // Covering Emporio Vudú slows Dr. Facilier's top actions
          }
          if (loc.actions.some((a) => a.position === 'top' && (a.amount ?? 0) >= 2)) {
            s += 4;
          }
          if (target.villainId === 'cruella') {
            const pupSum = (loc.puppyTokens ?? []).reduce((sum, t) => sum + t.value, 0);
            if (chosen.effectKey === 'cruella_pongo') {
              s += pupSum;
              if (loc.allies.some((a) => a.effectKey === 'cruella_jasper' || a.effectKey === 'cruella_horace')) {
                s += 12;
              }
            }
            if (chosen.effectKey === 'cruella_nanny' && (loc.allies.length > 0 || loc.items.length > 0)) {
              s += 14;
            }
            if (chosen.effectKey === 'cruella_anita_roger') {
              const supplyLeftForLoc = (target.puppySupply ?? []).filter(
                (t) => t.locationIndex === idx
              ).length;
              s += supplyLeftForLoc * 7;
            }
            if (chosen.effectKey === 'cruella_sergeant_tibbs' && hasPongoAtLocation(loc)) {
              s += 18;
            }
            if (chosen.effectKey === 'cruella_were_labradors') {
              const topTwo = [...(loc.puppyTokens ?? [])]
                .sort((a, b) => b.value - a.value)
                .slice(0, 2)
                .reduce((acc, t) => acc + t.value, 0);
              s += topTwo;
            }
          }
          if (target.villainId === 'mother_gothel') {
            const rIdx = getRapunzelLocationIndex(target);
            if (chosen.effectKey === 'gothel_queen_king' && idx === rIdx) {
              s += 24;
            }
            if (chosen.effectKey === 'gothel_shorty' && idx === target.currentLocation) {
              s += 20;
            }
            if (chosen.effectKey === 'gothel_ulf' && loc.allies.length > 0) {
              s += 18;
            }
            if (chosen.effectKey === 'gothel_pascal' && idx === Math.min(2, Math.max(1, rIdx + 1))) {
              s += 16;
            }
            if (chosen.effectKey === 'gothel_maximus' && loc.allies.some((a) => a.effectKey === 'gothel_royal_rider')) {
              s += 16;
            }
            if (chosen.effectKey === 'gothel_flynn' && idx === 3) {
              s += 10;
            }
            if (chosen.effectKey === 'frying_pan_attach' && idx === rIdx) {
              s += 16;
            }
          }
          if (s > bestLocScore) {
            bestLocScore = s;
            targetLoc = idx;
          }
        });

        const extras: FateChoiceExtras = {};
        if (chosen.effectKey === 'king_stefan_move_maleficent') {
          const gfLoc = target.locations.findIndex(
            (l, i) =>
              !l.locked &&
              i !== target.currentLocation &&
              l.curses.some((c) => c.effectKey === 'curse_green_fire')
          );
          if (gfLoc >= 0) {
            extras.moveVillainToLocIdx = gfLoc;
          }
        } else if (chosen.effectKey === 'ariel_steal_and_block') {
          // Prefer placing Ariel away from Lair if Trident or Crown is in Lair, and pulling it to Ariel
          const movable = getArielMovableItems(target, targetLoc);
          const bestItem =
            movable.find((m) => m.locIdx === 0 && (m.item.defId === 'ur_trident' || m.item.defId === 'ur_crown')) ??
            movable.find((m) => m.item.defId === 'ur_trident' || m.item.defId === 'ur_crown') ??
            movable[0];
          if (bestItem) {
            extras.arielMoveItem = { fromLocIdx: bestItem.locIdx, itemUid: bestItem.item.uid };
          }
        } else if (chosen.effectKey === 'sebastian_steal_contract') {
          const stealable = getSebastianStealableContracts(target);
          const pick =
            stealable.find((s) => s.hero.defId === 'ur_f_triton') ?? stealable[0];
          if (pick) {
            extras.sebastianContractRef = {
              fromLocIdx: pick.locIdx,
              fromHeroUid: pick.hero.uid,
              contractUid: pick.contract.uid,
            };
          }
        } else if (chosen.effectKey === 'grimsby_move_lock') {
          extras.lockTargetLocIdx = target.locations[0]?.locked ? 3 : 0;
        } else if (chosen.effectKey === 'flounder_shuffle_discard') {
          if (target.villainDiscard.length > 0) extras.shuffleVillainDiscard = true;
        } else if (chosen.effectKey === 'scuttle_attach_discard_item') {
          const fateItem =
            target.fateDiscard.find((f) => f.defId === 'ur_f_snarfblat') ??
            target.fateDiscard.find((f) => f.type === 'item');
          if (fateItem) extras.scuttleFateItemUid = fateItem.uid;
        } else if (chosen.effectKey === 'max_move_ursula' && targetLoc === target.currentLocation) {
          const other = target.locations.findIndex(
            (l, i) => !l.locked && i !== target.currentLocation
          );
          if (other >= 0) extras.moveVillainToLocIdx = other;
        } else if (chosen.effectKey === 'eric_move_hero') {
          // Move a contracted Hero away from their target without defeating them
          for (let i = 0; i < target.locations.length; i++) {
            if (target.locations[i].locked) continue;
            const contracted = target.locations[i].heroes.find(
              (h) => (h.bindingContracts?.length ?? 0) > 0
            );
            if (!contracted) continue;
            const contractTargets = (contracted.bindingContracts ?? [])
              .map((c) => getBindingContractTargetLocIdx(c))
              .filter((x): x is number => x !== null);
            const safeDest = target.locations.findIndex(
              (l, idx) => !l.locked && idx !== i && !contractTargets.includes(idx)
            );
            if (safeDest >= 0) {
              extras.ericMoveHero = { fromLocIdx: i, heroUid: contracted.uid, toLocIdx: safeDest };
              break;
            }
          }
        } else if (chosen.effectKey === 'hera_trap_titan') {
          const titan = target.locations[targetLoc].allies.find(
            (a) => a.type === 'titan' && !a.trapped
          );
          if (titan) extras.heraTrapTitanUid = titan.uid;
        } else if (chosen.effectKey === 'pegasus_push_titan') {
          const titan = target.locations[targetLoc].allies.find(
            (a) => a.type === 'titan' && !a.trapped
          );
          const pushDest = targetLoc > 0 ? targetLoc - 1 : targetLoc + 1;
          if (titan && !hasHerculesAtLocation(target.locations[targetLoc]) && !target.locations[pushDest]?.locked) {
            extras.pegasusMoveTitan = { titanUid: titan.uid, toLocIdx: pushDest };
          }
        } else if (chosen.effectKey === 'hermes_summon_zeus') {
          const zeusIdx = target.locations.findIndex((l) =>
            l.heroes.some((h) => h.effectKey === 'zeus_trap_titan')
          );
          if (zeusIdx >= 0 && zeusIdx !== 3 && !hasHydrosAtLocation(target.locations[zeusIdx])) {
            extras.hermesMoveZeusTo = 3;
          }
        } else if (chosen.effectKey === 'megara_move_hero') {
          const otherHero = target.locations[targetLoc].heroes[0];
          const dest = target.locations.findIndex((l, idx) => !l.locked && idx !== targetLoc);
          if (otherHero && dest >= 0 && !hasHydrosAtLocation(target.locations[targetLoc])) {
            extras.megaraMoveHero = { heroUid: otherHero.uid, toLocIdx: dest };
          }
        } else if (chosen.effectKey === 'sneezy_discard_item') {
          const itemsHere = target.locations[targetLoc]?.items ?? [];
          const pickItem =
            itemsHere.find((i) => i.effectKey === 'magic_mirror') ??
            itemsHere.find((i) => i.effectKey === 'throne_activate') ??
            itemsHere[0];
          if (pickItem) extras.sneezyDiscardItemUid = pickItem.uid;
        } else if (chosen.effectKey === 'big_daddy_return_fortune') {
          const fortunePool = target.fortunePile ?? [];
          const rule = fortunePool.find((c) => c.effectKey === 'rule_new_orleans');
          const friends = fortunePool.find((c) => c.effectKey === 'friends_other_side');
          const pick = rule ?? friends;
          if (pick) extras.bigDaddyFortuneUid = pick.uid;
        } else if (chosen.effectKey === 'juju_item_to_fortune') {
          const stealable = getJujuStealableItems(target.locations[targetLoc]);
          const pick =
            stealable.find((st) => st.item.effectKey === 'masked_spirits') ??
            stealable.find((st) => st.item.effectKey === 'illusion_powder') ??
            stealable.find((st) => st.item.effectKey === 'facilier_cane') ??
            stealable[0];
          if (pick) {
            extras.jujuItemRef = {
              locIdx: targetLoc,
              itemUid: pick.item.uid,
              sourceKind: pick.sourceKind,
              hostHeroUid: pick.hostHeroUid,
            };
          }
        } else if (chosen.effectKey === 'naveen_scatter_heroes') {
          const moves: Array<{ fromLocIdx: number; heroUid: string; toLocIdx: number }> = [];
          target.locations.forEach((loc, idx) => {
            if (loc.heroes.length === 0) return;
            const adj = [idx - 1, idx + 1].filter(
              (d) => d >= 0 && d < target.locations.length && !target.locations[d].locked
            );
            const uncoveredDest = adj.find((d) => target.locations[d].heroes.length === 0);
            if (uncoveredDest !== undefined) {
              moves.push({
                fromLocIdx: idx,
                heroUid: loc.heroes[0].uid,
                toLocIdx: uncoveredDest,
              });
            }
          });
          if (moves.length > 0) extras.naveenMoves = moves;
        } else if (chosen.effectKey === 'basil_discard_item') {
          const bLoc = target.locations[targetLoc];
          const itemsHere = bLoc ? getRatiganItemsAtLocation(bLoc) : [];
          const pick =
            itemsHere.find((it) => it.item.defId === 'rt_robot_queen') ??
            itemsHere.find((it) => it.item.defId === 'rt_airship') ??
            itemsHere.find((it) => it.item.defId === 'rt_tools') ??
            itemsHere[0];
          if (pick) {
            extras.basilDiscardItemRef = {
              locIdx: targetLoc,
              itemUid: pick.item.uid,
              attachedToAllyUid: pick.attachedToAllyUid,
            };
          }
        } else if (chosen.effectKey === 'sabotage_item') {
          const sabTargets = getRatiganSabotageTargets(target);
          const pick =
            sabTargets.find((it) => it.item.defId === 'rt_airship') ??
            sabTargets.find((it) => it.item.defId === 'rt_tools') ??
            sabTargets.find((it) => it.item.defId === 'rt_uniform') ??
            sabTargets.find((it) => it.item.defId === 'rt_gears') ??
            sabTargets[0];
          if (pick) {
            extras.sabotageItemRef = {
              locIdx: pick.locIdx,
              itemUid: pick.item.uid,
              attachedToAllyUid: pick.attachedToAllyUid,
            };
          }
        } else if (chosen.effectKey === 'call_for_help') {
          extras.callForHelpToLocIdx = targetLoc;
        } else if (chosen.effectKey === 'sarabi_discard_hyena') {
          const h = target.locations[targetLoc]?.allies.find(isScarHyena);
          if (h) extras.sarabiHyenaUid = h.uid;
        } else if (chosen.effectKey === 'hakuna_matata') {
          const weak = (target.successionPile ?? []).filter((h) => (h.strength ?? 0) <= 3);
          if (weak.length > 0) {
            const pick = [...weak].sort((a, b) => (b.strength ?? 0) - (a.strength ?? 0))[0];
            extras.hakunaMatata = { mode: 'revive', heroUid: pick.uid };
          }
        } else if (chosen.effectKey === 'toby_move_hero') {
          for (let i = 0; i < target.locations.length; i++) {
            const h = target.locations[i].heroes.find((x) => x.uid !== chosen.uid);
            if (!h) continue;
            const dest = target.locations.findIndex((l, idx) => !l.locked && idx !== i);
            if (dest >= 0) {
              extras.tobyMoveHero = { fromLocIdx: i, heroUid: h.uid, toLocIdx: dest };
              break;
            }
          }
        } else if (chosen.effectKey === 'makeshift_balloon') {
          const rqIdx = target.locations.findIndex((l) =>
            l.items.some((i) => i.defId === 'rt_robot_queen')
          );
          const heroEntry = target.locations
            .flatMap((loc, idx) => loc.heroes.map((h) => ({ idx, h })))
            .sort((a, b) => (b.h.strength ?? 0) - (a.h.strength ?? 0))[0];
          if (heroEntry) {
            const dest =
              rqIdx >= 0 && rqIdx !== heroEntry.idx && !target.locations[rqIdx].locked
                ? rqIdx
                : target.locations.findIndex((l, d) => !l.locked && d !== heroEntry.idx);
            extras.makeshiftBalloon = {
              heroUid: heroEntry.h.uid,
              toLocIdx: dest >= 0 ? dest : undefined,
            };
          }
        } else if (chosen.effectKey === 'yzma_on_the_run') {
          const kuzcoEntry = target.locations
            .flatMap((l, li) => l.heroes.map((h) => ({ li, h })))
            .find((x) => x.h.effectKey === 'yzma_kuzco');
          const anyHero = target.locations
            .flatMap((l, li) => l.heroes.map((h) => ({ li, h })))[0];
          const pick = kuzcoEntry ?? anyHero;
          if (pick) extras.yzmaOnTheRunHeroRef = { locIdx: pick.li, heroUid: pick.h.uid };
        } else if (chosen.effectKey === 'yzma_beware_groove') {
          const kuzcoEntry = target.locations
            .flatMap((l, li) => l.heroes.map((h) => ({ li, h })))
            .find((x) => x.h.effectKey === 'yzma_kuzco');
          const anyHero = target.locations
            .flatMap((l, li) => l.heroes.map((h) => ({ li, h })))[0];
          const pick = kuzcoEntry ?? anyHero;
          const decks = getYzmaFateDecks(target);
          const pickDecks = [0, 1, 2, 3].filter((d) => decks[d]?.length > 0).slice(0, 2);
          if (pick && pickDecks.length > 0) {
            extras.yzmaBewareGroove = {
              heroUid: pick.h.uid,
              deckIndices: pickDecks,
            };
          }
        } else if (chosen.effectKey === 'yzma_pacha') {
          const decks = getYzmaFateDecks(target);
          const nonEmpty = [0, 1, 2, 3]
            .filter((d) => decks[d]?.length > 0)
            .sort((a, b) => (decks[b]?.length ?? 0) - (decks[a]?.length ?? 0));
          const pDecks = nonEmpty.length >= 2 ? nonEmpty.slice(0, 2) : [0, 1];
          extras.yzmaPachaDeckIndices = [pDecks[0], pDecks[1]];
        } else if (chosen.effectKey === 'yzma_peasant') {
          const decks = getYzmaFateDecks(target);
          const deckIdx =
            pending.yzmaFateDeckIndex !== undefined
              ? pending.yzmaFateDeckIndex
              : [0, 1, 2, 3].find((d) => decks[d]?.length > 0) ?? 0;
          const heroInRealm = target.locations
            .flatMap((l, li) => l.heroes.map((h) => ({ li, h })))
            .find((x) => x.h.effectKey !== 'yzma_kuzco');
          if (heroInRealm) {
            extras.yzmaPeasantShuffle = {
              heroUid: heroInRealm.h.uid,
              deckIndex: deckIdx,
            };
          }
        } else if (chosen.effectKey === 'cruella_flew_the_coop') {
          const cap = [...(target.capturedPuppies ?? [])].sort((a, b) => b.value - a.value);
          if (cap[0]) extras.cruellaFlewCoopTokenId = cap[0].id;
        } else if (chosen.effectKey === 'cruella_were_labradors') {
          const toks = [...(target.locations[targetLoc]?.puppyTokens ?? [])]
            .sort((a, b) => b.value - a.value)
            .slice(0, 2);
          extras.cruellaLabradors = {
            locIdx: targetLoc,
            tokenIds: toks.map((t) => t.id),
          };
        } else if (chosen.effectKey === 'cruella_reckless_driving') {
          const items = getCruellaItemsInRealm(target).sort((a, b) => {
            const p = (k?: string) =>
              k === 'cruella_roadster' ? 40 : k === 'cruella_telephone' ? 35 : k === 'cruella_flashlight' ? 25 : 15;
            return p(b.item.effectKey) - p(a.item.effectKey);
          });
          if (items[0]) {
            extras.cruellaRecklessItemRef = {
              locIdx: items[0].locIdx,
              itemUid: items[0].item.uid,
            };
          }
        } else if (chosen.effectKey === 'cruella_twilight_bark') {
          const discardHeroes = target.fateDiscard.filter((f) => f.type === 'hero');
          const bestH = [...discardHeroes].sort((a, b) => {
            const p = (k?: string) =>
              k === 'cruella_pongo' ? 40 : k === 'cruella_anita_roger' ? 35 : k === 'cruella_nanny' ? 25 : 10;
            return p(b.effectKey) - p(a.effectKey);
          })[0];
          if (bestH) extras.cruellaTwilightHeroUid = bestH.uid;
        } else if (chosen.effectKey === 'cruella_perdita') {
          const cap = [...(target.capturedPuppies ?? [])].sort((a, b) => b.value - a.value);
          if (cap[0]) extras.cruellaPerditaTokenId = cap[0].id;
        } else if (chosen.effectKey === 'gothel_aging') {
          const targets = getGothelAgingTargets(target);
          const pick = [...targets].sort((a, b) => {
            const p = (k?: string) =>
              k === 'gothel_crown'
                ? 50
                : k === 'gothel_hair_brush'
                  ? 45
                  : k === 'gothel_royal_rider'
                    ? 35
                    : k === 'gothel_knife'
                      ? 25
                      : 15;
            return p(b.card.effectKey) - p(a.card.effectKey);
          })[0];
          if (pick) {
            extras.gothelAgingTarget = {
              locIdx: pick.locIdx,
              cardUid: pick.card.uid,
              cardKind: pick.cardKind,
              attachedToAllyUid: pick.attachedToAllyUid,
            };
          }
        } else if (chosen.effectKey === 'gothel_maximus') {
          const riders = getGothelMaximusTargets(target.locations, targetLoc);
          const destOther = target.locations
            .map((l, li) => ({ li, heroes: l.heroes.length }))
            .filter((x) => x.li !== targetLoc && !target.locations[x.li].locked)
            .sort((a, b) => a.heroes - b.heroes)[0];
          if (riders[0] && destOther) {
            extras.gothelMaximusMove = { allyUid: riders[0].uid, toLocIdx: destOther.li };
          }
        } else if (chosen.effectKey === 'gothel_shorty' && targetLoc === target.currentLocation) {
          const rIdx = getRapunzelLocationIndex(target);
          const dest = target.locations
            .map((l, li) => ({
              li,
              score: (l.heroes.length > 0 ? 10 : 0) + (li === rIdx ? -15 : 0),
            }))
            .filter((x) => x.li !== targetLoc && !target.locations[x.li].locked)
            .sort((a, b) => b.score - a.score)[0];
          if (dest) extras.gothelShortyMoveLocIdx = dest.li;
        } else if (chosen.effectKey === 'frying_pan_attach') {
          const rap = target.locations
            .flatMap((l) => l.heroes)
            .find((h) => h.effectKey === 'gothel_rapunzel');
          const flynn = target.locations
            .flatMap((l) => l.heroes)
            .find((h) => h.effectKey === 'gothel_flynn');
          const pickH = rap ?? flynn ?? target.locations[targetLoc]?.heroes[0];
          if (pickH) extras.targetHeroUid = pickH.uid;
        } else if (chosen.effectKey === 'mim_knowledge_wisdom') {
          // Move a Merlin Transformation away from its matching Mim Transformation, preferring locations with uncovered top actions (0, 1, 3)
          const merlins = target.locations.flatMap((l, li) =>
            l.heroes
              .filter((h) => h.isMerlinTransformation)
              .map((h) => ({
                li,
                h,
                threatened: l.allies.some(
                  (a) => a.isMimTransformation && (a.mimTargetMerlinDefIds ?? []).includes(h.defId)
                ),
              }))
          );
          const pick = merlins.find((m) => m.threatened) ?? merlins[0];
          if (pick) {
            const dest = [0, 1, 3, 2]
              .filter((d) => d !== pick.li && !target.locations[d].locked)
              .sort((a, b) => {
                const aSafe = target.locations[a].allies.some((al) =>
                  (al.mimTargetMerlinDefIds ?? []).includes(pick.h.defId)
                )
                  ? 0
                  : 10;
                const bSafe = target.locations[b].allies.some((al) =>
                  (al.mimTargetMerlinDefIds ?? []).includes(pick.h.defId)
                )
                  ? 0
                  : 10;
                const aTop = target.locations[a].actions.some((ac) => ac.position === 'top') && target.locations[a].heroes.length === 0 ? 5 : 0;
                const bTop = target.locations[b].actions.some((ac) => ac.position === 'top') && target.locations[b].heroes.length === 0 ? 5 : 0;
                return bSafe + bTop - (aSafe + aTop);
              })[0];
            if (dest !== undefined) {
              extras.mimKnowledgeMove = { fromLocIdx: pick.li, heroUid: pick.h.uid, toLocIdx: dest };
            }
          }
        } else if (chosen.effectKey === 'mim_archimedes') {
          const merlins = target.locations.flatMap((l, li) =>
            l.heroes
              .filter((h) => h.isMerlinTransformation)
              .map((h) => ({
                li,
                h,
                threatened: l.allies.some(
                  (a) => a.isMimTransformation && (a.mimTargetMerlinDefIds ?? []).includes(h.defId)
                ),
              }))
          );
          const pick = merlins.find((m) => m.threatened) ?? merlins[0];
          if (pick) {
            extras.mimArchimedesTarget = { locIdx: pick.li, heroUid: pick.h.uid };
          }
        } else if (chosen.effectKey === 'mim_germ_merlin') {
          const mimAllies = target.locations.flatMap((l, li) =>
            l.allies
              .filter((a) => a.isMimTransformation)
              .map((a) => ({
                li,
                a,
                matchesOnBoard: target.locations.some((ol) =>
                  ol.heroes.some(
                    (h) => h.isMerlinTransformation && (a.mimTargetMerlinDefIds ?? []).includes(h.defId)
                  )
                ),
              }))
          );
          const pick = mimAllies.find((x) => x.matchesOnBoard) ?? mimAllies[0];
          if (pick) {
            extras.mimGermTarget = { locIdx: pick.li, allyUid: pick.a.uid };
          }
        } else if (chosen.effectKey === 'gaston_beast') {
          const destLoc = target.locations[targetLoc];
          if (destLoc && destLoc.allies.length > 0) {
            const others = [0, 1, 2, 3].filter((li) => li !== targetLoc && !target.locations[li].locked);
            const pushTo = others.find((li) => target.locations[li].heroes.length === 0) ?? others[0];
            if (pushTo !== undefined) {
              extras.gastonBeastMoves = destLoc.allies.map((a) => ({ allyUid: a.uid, toLocIdx: pushTo }));
            }
          }
        } else if (chosen.effectKey === 'gaston_be_our_guest') {
          const discHeroes = target.fateDiscard.filter((c) => c.type === 'hero');
          const belle = discHeroes.find((h) => h.effectKey === 'gaston_belle');
          const beast = discHeroes.find((h) => h.effectKey === 'gaston_beast');
          const picked = belle ?? beast ?? discHeroes[0];
          if (picked) {
            extras.reviveHeroUid = picked.uid;
          }
        } else if (
          chosen.effectKey === 'gaston_many_books' ||
          chosen.effectKey === 'gaston_saving_my_life'
        ) {
          const bestMissing = [0, 3, 2, 1]
            .filter((li) => (target.locations[li]?.obstacles ?? 0) < 2)
            .sort((a, b) => (target.locations[a].obstacles ?? 0) - (target.locations[b].obstacles ?? 0))[0];
          if (bestMissing !== undefined) {
            extras.gastonReplaceLocations = [bestMissing];
          }
        } else if (chosen.effectKey === 'gaston_massaging_feet') {
          const slots: number[] = [];
          for (const li of [0, 3, 2, 1]) {
            const avail = Math.max(0, 2 - (target.locations[li]?.obstacles ?? 0));
            for (let k = 0; k < avail && slots.length < 2; k++) {
              slots.push(li);
            }
          }
          if (slots.length > 0) extras.gastonReplaceLocations = slots;
        } else if (chosen.effectKey === 'gaston_lumiere') {
          const unlocked = target.locations.map((l, i) => (!l.locked ? i : -1)).filter((i) => i >= 0);
          const heroes = target.locations.flatMap((l, li) => l.heroes.map((h) => ({ li, h })));
          const best = heroes.sort((a, b) => {
            const ap = a.h.effectKey === 'gaston_beast' ? 50 : (a.h.strength ?? 0);
            const bp = b.h.effectKey === 'gaston_beast' ? 50 : (b.h.strength ?? 0);
            return bp - ap;
          })[0];
          if (best && unlocked.length > 1) {
            const dest = unlocked
              .filter((i) => i !== best.li)
              .sort((a, b) => {
                const as =
                  (best.h.effectKey === 'gaston_beast' ? target.locations[a].allies.length * 25 : 0) +
                  (target.locations[a].heroes.length === 0 ? 15 : 0) +
                  (target.locations[a].obstacles ?? 0) * 3;
                const bs =
                  (best.h.effectKey === 'gaston_beast' ? target.locations[b].allies.length * 25 : 0) +
                  (target.locations[b].heroes.length === 0 ? 15 : 0) +
                  (target.locations[b].obstacles ?? 0) * 3;
                return bs - as;
              })[0];
            if (dest !== undefined) {
              extras.gastonLumiereMove = {
                fromLocIdx: best.li,
                heroUid: best.h.uid,
                toLocIdx: dest,
              };
            }
          }
        } else if (chosen.effectKey === 'gaston_mrs_potts') {
          const unlocked = target.locations.map((l, i) => (!l.locked ? i : -1)).filter((i) => i >= 0);
          const moves: Array<{
            kind: 'hero' | 'fate_item';
            fromLocIdx: number;
            cardUid: string;
            toLocIdx: number;
          }> = [];
          const occupied = new Set(
            target.locations.map((l, i) => (l.heroes.length > 0 ? i : -1)).filter((i) => i >= 0)
          );
          occupied.add(targetLoc);
          const heroes = target.locations
            .flatMap((l, li) => l.heroes.map((h) => ({ li, h })))
            .sort((a, b) => {
              const ap = a.h.effectKey === 'gaston_beast' ? 50 : (a.h.strength ?? 0);
              const bp = b.h.effectKey === 'gaston_beast' ? 50 : (b.h.strength ?? 0);
              return bp - ap;
            });
          for (const item of heroes) {
            const dest = unlocked
              .filter((i) => i !== item.li)
              .sort((a, b) => {
                const as =
                  (item.h.effectKey === 'gaston_beast' ? target.locations[a].allies.length * 25 : 0) +
                  (!occupied.has(a) ? 20 : 0) +
                  (target.locations[a].obstacles ?? 0) * 3;
                const bs =
                  (item.h.effectKey === 'gaston_beast' ? target.locations[b].allies.length * 25 : 0) +
                  (!occupied.has(b) ? 20 : 0) +
                  (target.locations[b].obstacles ?? 0) * 3;
                return bs - as;
              })[0];
            if (dest !== undefined && (!occupied.has(dest) || (item.h.effectKey === 'gaston_beast' && target.locations[dest].allies.length > 0))) {
              moves.push({
                kind: 'hero',
                fromLocIdx: item.li,
                cardUid: item.h.uid,
                toLocIdx: dest,
              });
              occupied.add(dest);
            }
          }
          if (moves.length > 0) extras.gastonMrsPottsMoves = moves;
        } else if (chosen.effectKey === 'nala_move_hero') {
          const unlocked = target.locations.map((l, i) => (!l.locked ? i : -1)).filter((i) => i >= 0);
          const heroes = target.locations
            .flatMap((l, li) => l.heroes.map((h) => ({ li, h })))
            .sort((a, b) => (b.h.strength ?? 0) - (a.h.strength ?? 0));
          const best = heroes[0];
          if (best && unlocked.length > 1) {
            const dest = unlocked
              .filter((i) => i !== best.li)
              .sort((a, b) => {
                const as = (target.locations[a].heroes.length === 0 ? 15 : 0) + (a === target.currentLocation ? 8 : 0);
                const bs = (target.locations[b].heroes.length === 0 ? 15 : 0) + (b === target.currentLocation ? 8 : 0);
                return bs - as;
              })[0];
            if (dest !== undefined) {
              extras.nalaMoveHero = { fromLocIdx: best.li, heroUid: best.h.uid, toLocIdx: dest };
            }
          }
        } else if (chosen.effectKey === 'lt_sweet_nightingale') {
          const allies = target.locations
            .flatMap((l, li) => l.allies.map((a) => ({ li, a })))
            .sort((a, b) => {
              const as = (a.li === 3 ? 50 : 0) + (a.a.effectKey?.includes('ball_gown') ? 30 : 10);
              const bs = (b.li === 3 ? 50 : 0) + (b.a.effectKey?.includes('ball_gown') ? 30 : 10);
              return bs - as;
            });
          const best = allies[0];
          if (best) {
            const dest = target.locations
              .map((l, i) => (!l.locked && i !== best.li ? i : -1))
              .filter((i) => i >= 0)[0];
            if (dest !== undefined) {
              extras.ltSweetNightingale = { fromLocIdx: best.li, allyUid: best.a.uid, toLocIdx: dest };
            }
          }
        } else if (chosen.effectKey === 'lt_bibbidi') {
          const trapped = target.locations
            .flatMap((l, li) => l.heroes.filter((h) => h.trapped).map((h) => ({ li, h })))
            .sort((a, b) => (b.h.strength ?? 0) - (a.h.strength ?? 0));
          const best = trapped[0];
          if (best) {
            const dest =
              target.locations
                .map((l, i) => (!l.locked ? i : -1))
                .filter((i) => i >= 0)
                .sort((a, b) => {
                  const as = (target.locations[a].heroes.length === 0 ? 15 : 0) + (a === 3 ? 10 : 0);
                  const bs = (target.locations[b].heroes.length === 0 ? 15 : 0) + (b === 3 ? 10 : 0);
                  return bs - as;
                })[0] ?? best.li;
            extras.ltBibbidiTarget = { fromLocIdx: best.li, heroUid: best.h.uid, toLocIdx: dest };
          }
        } else if (chosen.effectKey === 'lotso_bonnies_toys') {
          const heroWithTok = target.locations.flatMap((l, li) =>
            l.heroes
              .filter((h) => (h.lotsoStrengthTokens ?? 0) > 0)
              .map((h) => ({ li, h }))
          )[0];
          if (heroWithTok) {
            extras.lotsoBonniesToys = { locIdx: heroWithTok.li, heroUid: heroWithTok.h.uid };
          }
        } else if (chosen.effectKey === 'lotso_one_way_out') {
          const hero = target.locations[0]?.heroes[0];
          if (hero) {
            const toLi = target.locations[2] && !target.locations[2].locked ? 2 : 1;
            extras.lotsoOneWayOut = { heroUid: hero.uid, toLocIdx: toLi };
          }
        } else if (chosen.effectKey === 'lotso_the_claw') {
          const zeroCat = target.locations[0]?.heroes.find(
            (h) => getHeroEffectiveStrength(target.locations[0], h, target) === 0
          );
          const zeroAny = zeroCat
            ? { li: 0, h: zeroCat }
            : target.locations.flatMap((l, li) =>
                l.heroes
                  .filter((h) => getHeroEffectiveStrength(l, h, target) === 0)
                  .map((h) => ({ li, h }))
              )[0];
          if (zeroAny) {
            extras.lotsoTheClaw = { locIdx: zeroAny.li, heroUid: zeroAny.h.uid };
          }
        } else if (chosen.effectKey === 'lotso_jessie') {
          const destLoc = target.locations[targetLoc];
          const ally = destLoc?.allies[0];
          if (ally) {
            extras.lotsoJessieDiscardAllyRef = { locIdx: targetLoc, allyUid: ally.uid };
          }
        } else if (chosen.effectKey === 'lotso_lotso_was_special') {
          const demoBuzz = target.locations.flatMap((l, li) =>
            l.allies
              .filter((a) => a.effectKey === 'lotso_demo_buzz')
              .map((a) => ({ li, a }))
          )[0];
          const anyAlly = demoBuzz
            ? demoBuzz
            : target.locations.flatMap((l, li) => l.allies.map((a) => ({ li, a })))[0];
          if (anyAlly) {
            extras.lotsoWasSpecialAllyRef = { locIdx: anyAlly.li, allyUid: anyAlly.a.uid };
          }
        } else if (chosen.effectKey === 'lotso_woody') {
          const inCat = target.locations[0]?.heroes[0];
          if (inCat) {
            const toLi = targetLoc > 0 ? targetLoc : 1;
            extras.lotsoWoodyMoves = [{ heroUid: inCat.uid, toLocIdx: toLi }];
          }
        } else if (chosen.effectKey === 'syn_elastigirl') {
          const nonWicket = target.locations[targetLoc]?.allies.filter((a) => !a.isWicket) ?? [];
          if (nonWicket.length > 0) {
            const bestAlly = [...nonWicket].sort((a, b) => (b.strength ?? 0) - (a.strength ?? 0))[0];
            extras.synElastigirlAllyUid = bestAlly.uid;
          }
        } else if (chosen.effectKey === 'syn_dash') {
          for (let li = 0; li < target.locations.length; li++) {
            if (li === targetLoc) continue;
            const movableH = target.locations[li].heroes.find((h) => canMoveHeroCard(h));
            if (movableH) {
              extras.synDashMoveHeroRef = { fromLocIdx: li, heroUid: movableH.uid };
              break;
            }
          }
        } else if (chosen.effectKey === 'oogie_distraction') {
          for (let li = 0; li < target.locations.length; li++) {
            const h = target.locations[li].heroes.find((x) => canMoveHeroCard(x));
            if (!h) continue;
            const adj = [li - 1, li + 1].filter(
              (d) => d >= 0 && d < target.locations.length && !target.locations[d].locked
            );
            const dest = adj.find((d) => target.locations[d].allies.length + target.locations[d].items.length > 0) ?? adj[0];
            if (dest !== undefined) {
              const destLoc = target.locations[dest];
              const ally = destLoc.allies[0];
              const item = destLoc.items[0];
              extras.oogieDistraction = {
                fromLocIdx: li,
                heroUid: h.uid,
                toLocIdx: dest,
                discardCardRef: ally
                  ? { cardKind: 'ally', cardUid: ally.uid }
                  : item
                    ? { cardKind: 'item', cardUid: item.uid }
                    : undefined,
              };
              break;
            }
          }
        }
        return resolveFateChoice(state, chosen.uid, targetLoc, extras);
      }

      case 'vanquish_select': {
        for (let locIdx = 0; locIdx < player.locations.length; locIdx++) {
          const loc = player.locations[locIdx];
          if (loc.heroes.length === 0) continue;

          const heroesSorted = [...loc.heroes]
            .filter((h) => canTargetHeroForVanquish(player, h))
            .sort((a, b) => {
              if (a.effectKey === 'peter_pan_target' && locIdx === 0) return -1;
              if (b.effectKey === 'peter_pan_target' && locIdx === 0) return 1;
              const scoreA =
                getHeroEffectiveStrength(loc, a, player) +
                (a.storedPower ?? 0) * 2 +
                ((a.stolenItems ?? []).some((it) => it.defId === 'df_talisman') ? 30 : 0) +
                (a.effectKey === 'tiana_cost_plus_one' ? 14 : 0) +
                (a.effectKey === 'mama_odie_limit_fortune' ? 12 : 0) +
                (a.effectKey === 'robin_tax_drain' ? 6 : 0) +
                (a.effectKey === 'merryweather_block_curse' ? 8 : 0) +
                (a.effectKey === 'hercules_block_titans' ? 14 : 0) +
                (a.effectKey === 'zeus_trap_titan' ? 12 : 0) +
                (a.effectKey === 'mouse_queen_block' ? 28 : 0) +
                ((player.ratiganObjective ?? 'superior_mind') === 'the_rat' &&
                a.effectKey === 'basil_discard_item'
                  ? 60
                  : 0) +
                (a.effectKey === 'mufasa_succession' ? 80 : 0) +
                (a.effectKey === 'rafiki_must_defeat_first' ? 50 : 0) +
                (a.effectKey === 'simba_cap_hyenas' ? 35 : 0) +
                (a.effectKey === 'yzma_kuzco' ? 120 : 0) +
                (a.effectKey === 'yzma_kid_shield' ? 60 : 0) +
                (a.effectKey === 'yzma_bucky' ? 45 : 0) +
                (a.effectKey === 'gothel_flynn' ? 85 : 0) +
                (a.effectKey === 'gothel_pascal' ? 70 : 0) +
                (a.effectKey === 'gothel_ulf' ? 60 : 0) +
                (a.effectKey === 'gothel_queen_king' ? 45 : 0) +
                (a.effectKey === 'gothel_rapunzel' ? (locIdx > 0 ? 55 : -15) : 0) +
                ((a.stolenItems ?? []).some((it) => it.effectKey === 'syn_remote') ? 90 : 0) +
                (a.effectKey === 'syn_frozone' ? 75 : 0) +
                (a.effectKey === 'syn_mr_incredible' ? 60 : 0) +
                (a.effectKey === 'oogie_jack_skellington' ? 200 : 0) +
                (a.effectKey === 'oogie_citizens' ? 70 : 0) +
                (a.effectKey === 'oogie_sally' ? 60 : 0) +
                (a.effectKey === 'oogie_doctor_finkelstein' ? 50 : 0) +
                (a.effectKey === 'oogie_zero' ? 45 : 0) -
                (isHeroShieldedByForceField(a) ? 10 : 0);
              const scoreB =
                getHeroEffectiveStrength(loc, b, player) +
                (b.storedPower ?? 0) * 2 +
                ((b.stolenItems ?? []).some((it) => it.defId === 'df_talisman') ? 30 : 0) +
                (b.effectKey === 'tiana_cost_plus_one' ? 14 : 0) +
                (b.effectKey === 'mama_odie_limit_fortune' ? 12 : 0) +
                (b.effectKey === 'robin_tax_drain' ? 6 : 0) +
                (b.effectKey === 'merryweather_block_curse' ? 8 : 0) +
                (b.effectKey === 'hercules_block_titans' ? 14 : 0) +
                (b.effectKey === 'zeus_trap_titan' ? 12 : 0) +
                (b.effectKey === 'mouse_queen_block' ? 28 : 0) +
                ((player.ratiganObjective ?? 'superior_mind') === 'the_rat' &&
                b.effectKey === 'basil_discard_item'
                  ? 60
                  : 0) +
                (b.effectKey === 'mufasa_succession' ? 80 : 0) +
                (b.effectKey === 'rafiki_must_defeat_first' ? 50 : 0) +
                (b.effectKey === 'simba_cap_hyenas' ? 35 : 0) +
                (b.effectKey === 'yzma_kuzco' ? 120 : 0) +
                (b.effectKey === 'yzma_kid_shield' ? 60 : 0) +
                (b.effectKey === 'yzma_bucky' ? 45 : 0) +
                (b.effectKey === 'gothel_flynn' ? 85 : 0) +
                (b.effectKey === 'gothel_pascal' ? 70 : 0) +
                (b.effectKey === 'gothel_ulf' ? 60 : 0) +
                (b.effectKey === 'gothel_queen_king' ? 45 : 0) +
                (b.effectKey === 'gothel_rapunzel' ? (locIdx > 0 ? 55 : -15) : 0) +
                ((b.stolenItems ?? []).some((it) => it.effectKey === 'syn_remote') ? 90 : 0) +
                (b.effectKey === 'syn_frozone' ? 75 : 0) +
                (b.effectKey === 'syn_mr_incredible' ? 60 : 0) +
                (b.effectKey === 'oogie_jack_skellington' ? 200 : 0) +
                (b.effectKey === 'oogie_citizens' ? 70 : 0) +
                (b.effectKey === 'oogie_sally' ? 60 : 0) +
                (b.effectKey === 'oogie_doctor_finkelstein' ? 50 : 0) +
                (b.effectKey === 'oogie_zero' ? 45 : 0) -
                (isHeroShieldedByForceField(b) ? 10 : 0);
              return scoreB - scoreA;
            });

          for (const hero of heroesSorted) {
            const eligible = getEligibleAlliesForHero(player, locIdx, hero).sort((a, b) => {
              if (
                player.villainId === 'syndrome' &&
                (player.omnidroidStage === 'vx8' || player.omnidroidStage === 'vx9')
              ) {
                if (a.ally.uid === '__syn_omnidroid__') return -1;
                if (b.ally.uid === '__syn_omnidroid__') return 1;
              }
              return a.strength - b.strength;
            });
            const req = getHeroEffectiveStrength(loc, hero, player);
            const minAllies =
              hero.effectKey === 'lost_boys_two_allies' ||
              hero.effectKey === 'guards_two_allies' ||
              hero.effectKey === 'lotso_hamm'
                ? 2
                : 1;
            let sum = 0;
            const picked: string[] = [];
            if (pending.requiredAllyUid) {
              const reqEntry = eligible.find((e) => e.ally.uid === pending.requiredAllyUid);
              if (!reqEntry) continue;
              picked.push(reqEntry.ally.uid);
              sum += reqEntry.strength;
            }
            const usedOnlyDemoBuzz = () =>
              picked.length === 1 &&
              eligible.some(
                (e) => e.ally.uid === picked[0] && e.ally.effectKey === 'lotso_demo_buzz'
              );
            const getPickedStrength = () => {
              const entries = eligible.filter((e) => picked.includes(e.ally.uid));
              return sum + getNewVillainVanquishBonus(player, locIdx, entries);
            };
            for (const a of eligible) {
              if (picked.includes(a.ally.uid)) continue;
              if (getPickedStrength() >= req && picked.length >= minAllies && !usedOnlyDemoBuzz()) break;
              picked.push(a.ally.uid);
              sum += a.strength;
            }
            if (getPickedStrength() >= req && picked.length >= minAllies && !usedOnlyDemoBuzz()) {
              return resolveVanquish(state, locIdx, hero.uid, picked);
            }
          }
        }
        return { ...state, pending: null };
      }

      case 'move_hero': {
        if (player.villainId === 'ursula') {
          // Prioritize defeating a contracted Hero directly, or moving them closer to their contract destination
          for (let i = 0; i < player.locations.length; i++) {
            if (player.locations[i].locked) continue;
            const adj = [i - 1, i + 1].filter(
              (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
            );
            if (adj.length === 0) continue;
            for (const h of player.locations[i].heroes) {
              const targets = (h.bindingContracts ?? [])
                .map((c) => getBindingContractTargetLocIdx(c))
                .filter((x): x is number => x !== null);
              const killDest = adj.find((d) => targets.includes(d));
              if (killDest !== undefined) {
                return resolveMoveHero(state, i, h.uid, killDest);
              }
            }
          }
          for (let i = 0; i < player.locations.length; i++) {
            if (player.locations[i].locked) continue;
            const adj = [i - 1, i + 1].filter(
              (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
            );
            if (adj.length === 0) continue;
            const contracted = player.locations[i].heroes.find(
              (h) => (h.bindingContracts?.length ?? 0) > 0
            );
            if (contracted) {
              const target = getBindingContractTargetLocIdx(contracted.bindingContracts![0]) ?? adj[0];
              const bestStep = [...adj].sort(
                (a, b) => Math.abs(a - target) - Math.abs(b - target)
              )[0];
              return resolveMoveHero(state, i, contracted.uid, bestStep);
            }
          }
        }
        const panLoc = player.locations.findIndex((l) =>
          l.heroes.some((h) => h.effectKey === 'peter_pan_target')
        );
        if (
          panLoc > 0 &&
          !player.locations[panLoc].locked &&
          !player.locations[panLoc - 1].locked
        ) {
          const pan = player.locations[panLoc].heroes.find(
            (h) => h.effectKey === 'peter_pan_target'
          )!;
          return resolveMoveHero(state, panLoc, pan.uid, panLoc - 1);
        }
        if (player.villainId === 'madam_mim') {
          // Move a Merlin Transformation toward its matching Mim Transformation!
          for (let i = 0; i < player.locations.length; i++) {
            if (player.locations[i].locked) continue;
            const adj = [i - 1, i + 1].filter(
              (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
            );
            for (const h of player.locations[i].heroes) {
              if (!h.isMerlinTransformation) continue;
              const matchLoc = player.locations.findIndex((l) =>
                l.allies.some(
                  (a) => a.isMimTransformation && (a.mimTargetMerlinDefIds ?? []).includes(h.defId)
                )
              );
              if (matchLoc >= 0 && matchLoc !== i && adj.length > 0) {
                const bestStep = [...adj].sort(
                  (a, b) => Math.abs(a - matchLoc) - Math.abs(b - matchLoc)
                )[0];
                return resolveMoveHero(state, i, h.uid, bestStep);
              }
            }
          }
        }
        for (let i = 0; i < player.locations.length; i++) {
          if (player.locations[i].locked) continue;
          const hero = player.locations[i].heroes[0];
          if (!hero) continue;
          const candidates = [i - 1, i + 1].filter(
            (d) =>
              d >= 0 &&
              d < player.locations.length &&
              !player.locations[d].locked &&
              !(hero.effectKey === 'no_jail' && player.locations[d].id === 'pj_jail')
          );
          if (candidates.length > 0) {
            return resolveMoveHero(state, i, hero.uid, candidates[0]);
          }
        }
        return { ...state, pending: null };
      }

      case 'move_ally_item': {
        // Maleficent priority: spread duplicate Curses onto adjacent uncursed locations!
        if (player.villainId === 'maleficent') {
          for (let i = 0; i < player.locations.length; i++) {
            const loc = player.locations[i];
            if (loc.locked || loc.curses.length < 2) continue;
            const uncursedAdj = [i - 1, i + 1].find(
              (d) =>
                d >= 0 &&
                d < player.locations.length &&
                !player.locations[d].locked &&
                player.locations[d].curses.length === 0
            );
            if (uncursedAdj !== undefined) {
              return resolveMoveAllyOrItem(state, i, loc.curses[0].uid, uncursedAdj);
            }
          }
        }
        // Madam Mim priority: move Mim Transformation toward its matching Merlin Transformation!
        if (player.villainId === 'madam_mim') {
          for (let i = 0; i < player.locations.length; i++) {
            if (player.locations[i].locked) continue;
            const adj = [i - 1, i + 1].filter(
              (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
            );
            if (adj.length === 0) continue;
            for (const a of player.locations[i].allies) {
              if (!a.isMimTransformation) continue;
              const matchLoc = player.locations.findIndex((l) =>
                l.heroes.some(
                  (h) =>
                    h.isMerlinTransformation && (a.mimTargetMerlinDefIds ?? []).includes(h.defId)
                )
              );
              if (matchLoc >= 0 && matchLoc !== i) {
                const bestStep = [...adj].sort(
                  (x, y) => Math.abs(x - matchLoc) - Math.abs(y - matchLoc)
                )[0];
                return resolveMoveAllyOrItem(state, i, a.uid, bestStep);
              }
            }
          }
        }
        // Jafar priority: ferry Magic Lamp toward Sultan's Palace (loc 0)!
        if (player.villainId === 'jafar') {
          const lampLoc = player.locations.findIndex((l) =>
            l.items.some((it) => it.defId === 'jf_lamp')
          );
          if (lampLoc > 0 && !player.locations[lampLoc].locked && !player.locations[lampLoc - 1].locked) {
            const lamp = player.locations[lampLoc].items.find((it) => it.defId === 'jf_lamp')!;
            return resolveMoveAllyOrItem(state, lampLoc, lamp.uid, lampLoc - 1);
          }
        }
        // Ursula priority: ferry Trident or Crown toward Ursula's Lair (loc 0)!
        if (player.villainId === 'ursula') {
          for (let i = 1; i < player.locations.length; i++) {
            if (player.locations[i].locked || player.locations[i - 1].locked) continue;
            const winItem = player.locations[i].items.find(
              (it) => it.defId === 'ur_trident' || it.defId === 'ur_crown'
            );
            if (winItem) {
              return resolveMoveAllyOrItem(state, i, winItem.uid, i - 1);
            }
          }
        }
        // Hades priority: advance untrapped movable Titans rightward toward Mount Olympus (loc 3)!
        if (player.villainId === 'hades') {
          const movableTitans = getUntrappedMovableTitans(player)
            .filter((t) => t.locIdx < 3 && !player.locations[t.locIdx + 1].locked)
            .sort((a, b) => b.locIdx - a.locIdx);
          const safeTitan = movableTitans.find(
            (t) => !hasZeusAtLocation(player.locations[t.locIdx + 1])
          );
          if (safeTitan) {
            return resolveMoveAllyOrItem(state, safeTitan.locIdx, safeTitan.titan.uid, safeTitan.locIdx + 1);
          }
          // If blocked by Zeus ahead, try moving Stratos/Pain/other ally if helpful
          const fallbackTitan = movableTitans[0];
          if (fallbackTitan && fallbackTitan.locIdx === 2 && !hasZeusAtLocation(player.locations[3])) {
            return resolveMoveAllyOrItem(state, fallbackTitan.locIdx, fallbackTitan.titan.uid, 3);
          }
        }
        // Ratigan priority: ferry Robot Queen rightward toward Buckingham Palace (loc 3)!
        if (player.villainId === 'ratigan' && (player.ratiganObjective ?? 'superior_mind') === 'superior_mind') {
          const rqLoc = player.locations.findIndex((l) =>
            l.items.some((it) => it.defId === 'rt_robot_queen')
          );
          if (rqLoc >= 0 && rqLoc < 3 && !player.locations[rqLoc].locked && !player.locations[rqLoc + 1].locked) {
            const rq = player.locations[rqLoc].items.find((it) => it.defId === 'rt_robot_queen')!;
            return resolveMoveAllyOrItem(state, rqLoc, rq.uid, rqLoc + 1);
          }
        }
        // Yzma priority: ferry Kronk toward Kuzco — but avoid flipping Kronk at 2 Power unless winning now!
        if (player.villainId === 'yzma') {
          const kuzcoLoc = player.locations.findIndex((l) =>
            l.heroes.some((h) => h.effectKey === 'yzma_kuzco')
          );
          const kronk = findKronkInPlayer(player);
          if (kronk.zone === 'ally' && kronk.ally && kronk.locIdx !== undefined && kuzcoLoc >= 0 && kronk.locIdx !== kuzcoLoc && Math.abs(kronk.locIdx - kuzcoLoc) === 1) {
            const kPower = kronk.ally.kronkPower ?? 0;
            if (kPower < 2 || state.difficulty === 'cunning' || state.difficulty === 'master') {
              return resolveMoveAllyOrItem(state, kronk.locIdx, kronk.ally.uid, kuzcoLoc);
            }
          }
        }
        // Cruella priority: Roadster can drive ANYWHERE unlocked and bring up to 2 Puppy Tokens away from Pongo / toward Jasper!
        if (player.villainId === 'cruella') {
          const roadsterLoc = player.locations.findIndex((l) =>
            l.items.some((it) => it.effectKey === 'cruella_roadster')
          );
          if (roadsterLoc >= 0 && !player.locations[roadsterLoc].locked) {
            const roadster = player.locations[roadsterLoc].items.find(
              (it) => it.effectKey === 'cruella_roadster'
            )!;
            const jasperDest = player.locations.findIndex(
              (l, li) =>
                !l.locked &&
                li !== roadsterLoc &&
                !hasPongoAtLocation(l) &&
                l.allies.some((a) => a.effectKey === 'cruella_jasper' || a.effectKey === 'cruella_horace')
            );
            const safePupDest = player.locations.findIndex(
              (l, li) => !l.locked && li !== roadsterLoc && !hasPongoAtLocation(l)
            );
            const fromHasPongoPups =
              hasPongoAtLocation(player.locations[roadsterLoc]) &&
              (player.locations[roadsterLoc].puppyTokens?.length ?? 0) > 0;
            if (fromHasPongoPups && (jasperDest >= 0 || safePupDest >= 0)) {
              return resolveMoveAllyOrItem(
                state,
                roadsterLoc,
                roadster.uid,
                jasperDest >= 0 ? jasperDest : safePupDest
              );
            }
          }
        }
        // Mother Gothel priority: move Cepillo para el Pelo toward Rapunzel for +1 Trust
        if (player.villainId === 'mother_gothel') {
          const rIdx = getRapunzelLocationIndex(player);
          if (rIdx >= 0 && !player.locations[rIdx].locked) {
            for (let i = 0; i < player.locations.length; i++) {
              if (i === rIdx || player.locations[i].locked) continue;
              const brush = player.locations[i].items.find((it) => it.effectKey === 'gothel_hair_brush');
              const step = i < rIdx ? i + 1 : i - 1;
              if (brush && !player.locations[step]?.locked) {
                return resolveMoveAllyOrItem(state, i, brush.uid, step);
              }
            }
          }
        }
        // Syndrome priority: move Omnidroid toward a location with Heroes if not locked by Frozone
        if (
          player.villainId === 'syndrome' &&
          isSyndromeOmnidroidActiveOnVillainSide(player) &&
          player.omnidroidLocationIndex !== undefined &&
          !player.locations[player.omnidroidLocationIndex]?.locked &&
          !hasFrozoneAtLocation(player.locations[player.omnidroidLocationIndex]) &&
          player.locations[player.omnidroidLocationIndex].heroes.length === 0
        ) {
          const fromIdx = player.omnidroidLocationIndex;
          const adj = [fromIdx - 1, fromIdx + 1].filter(
            (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
          );
          const heroAdj = adj.find((d) => player.locations[d].heroes.length > 0);
          if (heroAdj !== undefined) {
            return resolveMoveAllyOrItem(state, fromIdx, '__syn_omnidroid__', heroAdj);
          }
        }
        for (let i = 0; i < player.locations.length; i++) {
          const loc = player.locations[i];
          if (loc.locked) continue;
          const movableAlly = loc.allies.find(
            (a) =>
              canMoveAllyCard(loc, a, player) &&
              !(player.villainId === 'yzma' && a.effectKey === 'yzma_kronk' && (a.kronkPower ?? 0) >= 2)
          );
          if (!movableAlly) continue;
          const candidates = [i - 1, i + 1].filter(
            (d) =>
              d >= 0 &&
              d < player.locations.length &&
              !player.locations[d].locked &&
              canEnterLtLocation(player, d, 'ally')
          );
          if (candidates.length > 0) {
            const ballroomDest =
              player.villainId === 'lady_tremaine' &&
              (movableAlly.effectKey === 'lt_ball_gown_anastasia' ||
                movableAlly.effectKey === 'lt_ball_gown_drizella' ||
                movableAlly.effectKey === 'lt_anastasia' ||
                movableAlly.effectKey === 'lt_drizella')
                ? candidates.find((d) => d === 3) ?? candidates.find((d) => d > i)
                : undefined;
            const pupDest =
              player.villainId === 'cruella'
                ? candidates.find(
                    (d) =>
                      !hasPongoAtLocation(player.locations[d]) &&
                      (player.locations[d].puppyTokens?.length ?? 0) > 0
                  )
                : undefined;
            const heroDest = candidates.find((d) => player.locations[d].heroes.length > 0);
            const dest = ballroomDest ?? pupDest ?? heroDest ?? candidates[0];
            return resolveMoveAllyOrItem(state, i, movableAlly.uid, dest);
          }
        }
        return { ...state, pending: null };
      }

      case 'activate_select': {
        const activatables = getActivatableCards(player);
        const preferred =
          activatables.find((a) => a.card.effectKey === 'lt_wedding_bells') ||
          activatables.find((a) => a.card.effectKey === 'lt_cane') ||
          activatables.find((a) => a.card.effectKey === 'lt_the_key') ||
          activatables.find((a) => a.card.effectKey === 'lt_invitation') ||
          activatables.find((a) => a.card.effectKey === 'king_all_wickets') ||
          activatables.find((a) => a.card.effectKey === 'toggle_wicket' && !a.card.isWicket) ||
          activatables.find(
            (a) =>
              a.card.effectKey === 'iago_activate' &&
              a.locationIndex > 0 &&
              player.locations[a.locationIndex].items.some((it) => it.defId === 'jf_lamp')
          ) ||
          activatables.find((a) => a.card.effectKey === 'magic_mirror') ||
          activatables.find((a) => a.card.effectKey === 'throne_activate') ||
          activatables.find((a) => a.card.effectKey === 'the_box_activate') ||
          activatables.find((a) => a.card.effectKey === 'magic_tomes_activate') ||
          activatables.find((a) => a.card.effectKey === 'huntsman_debuff_move') ||
          activatables.find((a) => a.card.effectKey === 'ursula_cauldron_activate') ||
          activatables.find((a) => a.card.effectKey === 'flotsam_jetsam_activate') ||
          activatables.find((a) => a.card.effectKey === 'ursula_crown_activate') ||
          activatables.find((a) => a.card.effectKey === 'giant_hourglass_activate') ||
          activatables.find((a) => a.card.effectKey === 'snake_staff_activate') ||
          activatables.find(
            (a) =>
              a.card.effectKey === 'airship_activate' &&
              player.locations[a.locationIndex].items.some((it) => it.defId === 'rt_robot_queen') &&
              a.locationIndex < 3
          ) ||
          activatables.find((a) => a.card.effectKey === 'royal_robes') ||
          activatables.find((a) => a.card.effectKey === 'fidgets_list_activate') ||
          activatables.find((a) => a.card.effectKey === 'bell_activate') ||
          activatables.find((a) => a.card.effectKey === 'marvelous_trap' && !a.card.trapArmed) ||
          activatables.find((a) => a.card.effectKey === 'smee_lure_hero') ||
          activatables.find(
            (a) =>
              a.card.effectKey === 'cruella_jasper' &&
              (player.locations[a.locationIndex].puppyTokens?.length ?? 0) > 0 &&
              !hasPongoAtLocation(player.locations[a.locationIndex])
          ) ||
          activatables.find((a) => a.card.effectKey === 'cruella_horace') ||
          activatables.find((a) => a.card.effectKey === 'gaston_monsieur_darque') ||
          activatables.find((a) => a.card.uid === '__hk_black_cauldron_relic__') ||
          activatables.find((a) => a.card.effectKey === 'syn_remote') ||
          activatables.find((a) => a.card.effectKey === 'lotso_big_baby') ||
          activatables.find((a) => a.card.effectKey === 'lotso_stretch') ||
          activatables.find((a) => a.card.effectKey === 'cruella_flashlight') ||
          activatables.find((a) => a.card.effectKey === 'cruella_telephone') ||
          activatables.find((a) => a.card.effectKey === 'oogie_bathtub') ||
          activatables[0];
        if (preferred) {
          return resolveActivateCard(state, preferred.locationIndex, preferred.card.uid);
        }
        return { ...state, pending: null };
      }

      case 'discard_select': {
        const scored = player.hand
          .filter((c) => c.type !== 'cheat')
          .map((c) => {
            const unplayableBonus = !canPlayCard(player, c).ok ? 7 : 0;
            const wikiPriority = getWikiCardDiscardPriority(player, c, state.difficulty);
            return { card: c, score: unplayableBonus + wikiPriority };
          })
          .filter((entry) => entry.score > 1)
          .sort((a, b) => b.score - a.score);
        const maxDrop = state.difficulty === 'master' ? 3 : state.difficulty === 'cunning' ? 2 : 2;
        const toDrop = scored.slice(0, maxDrop).map((entry) => entry.card.uid);
        return resolveDiscardCards(state, toDrop);
      }

      default: {
        console.error('[AI] Unhandled pending interaction type — clearing safely:', {
          villainId: player.villainId,
          pending,
        });
        return { ...state, pending: null };
      }
    }
  }

  // Step 2: Move Villain (with optional Sheriff of Nottingham or Raven pre-move!)
  if (state.phase === 'move') {
    if (canUseSheriffPreMove(state)) {
      const sheriffFrom = player.locations.findIndex((l) =>
        l.allies.some((a) => a.effectKey === 'sheriff_premove')
      );
      const heroLocIdx = player.locations.findIndex(
        (l, idx) => idx !== sheriffFrom && !l.locked && l.heroes.length > 0
      );
      if (heroLocIdx >= 0) {
        return resolveSheriffPreMove(state, heroLocIdx);
      }
    }

    if (canUseRavenPreMove(state)) {
      const ravenFrom = player.locations.findIndex((l) =>
        l.allies.some((a) => a.effectKey === 'raven_premove')
      );
      let bestDest = -1;
      let bestScore = -1;
      player.locations.forEach((loc, idx) => {
        if (loc.locked || idx === ravenFrom) return;
        const usable = getRavenAvailableActions(player, idx).filter((s) =>
          isRavenActionUsable(player, s)
        );
        if (usable.length === 0) return;
        let sc = usable.length;
        if (usable.some((s) => s.type === 'play_card') && chooseBestCardToPlay(player)) sc += 8;
        if (usable.some((s) => s.type === 'gain_power')) sc += 6;
        if (usable.some((s) => s.type === 'vanquish')) sc += 7;
        if (sc > bestScore) {
          bestScore = sc;
          bestDest = idx;
        }
      });
      if (bestDest >= 0) {
        return resolveRavenMove(state, bestDest);
      }
    }

    const dest = chooseBestLocationForAi(state, player);
    if (dest >= 0) {
      return moveVillain(state, dest);
    }
    return state;
  }

  // Optional: If AI Prince John has >= 2 Power and a Disguised Hero with Allies present, pay 2 Power to strip Disguise
  if (player.villainId === 'prince_john' && player.power >= 4) {
    for (let locIdx = 0; locIdx < player.locations.length; locIdx++) {
      const loc = player.locations[locIdx];
      const disguised = loc.heroes.find((h) => isHeroProtectedByDisguise(h));
      if (disguised && loc.allies.length > 0) {
        return payToRemoveCleverDisguise(state, player.playerIndex, locIdx, disguised.uid);
      }
    }
  }

  // Yzma Beauty Sleep: if played this turn, no further actions are allowed — end turn immediately
  if (player.villainId === 'yzma' && player.yzmaBeautySleepPlayedThisTurn) {
    return endTurn(state);
  }

  // Syndrome Free Action: upgrade Omnidroid as soon as Major Modifications requirements are met
  if (state.phase === 'actions' && player.villainId === 'syndrome' && canUpgradeSyndromeOmnidroid(player)) {
    const upgradeDest =
      player.omnidroidStage === 'v10_ready'
        ? 3
        : player.locations.findIndex((l) => !l.locked && l.heroes.length > 0) >= 0
          ? player.locations.findIndex((l) => !l.locked && l.heroes.length > 0)
          : player.locations.findIndex((l) => !l.locked);
    if (upgradeDest >= 0) {
      return upgradeSyndromeOmnidroid(state, upgradeDest);
    }
  }

  // Step 3: Pick next useful available action at current location (plus Hans adjacent actions if active)
  const actions =
    player.currentLocation >= 0
      ? [
          ...getLocationActionStates(player, player.currentLocation).filter((a) => a.available),
          ...(player.villainId === 'prince_hans' && player.phAdjacentActionsThisTurn
            ? [player.currentLocation - 1, player.currentLocation + 1].flatMap((adjIdx) =>
                adjIdx >= 0 && adjIdx < player.locations.length
                  ? getLocationActionStates(player, adjIdx).filter(
                      (a) => a.available && a.viaHansAdjacent
                    )
                  : []
              )
            : []),
        ]
      : [];

  const priorityOrder = [
    'gain_power',
    'brew_poison',
    'vanquish',
    'move_hero',
    'activate',
    'play_card',
    'fate',
    'move_item_ally',
    'discard',
  ];

  for (const type of priorityOrder) {
    const match = actions.find((a) => a.slot.type === type);
    if (!match) continue;

    if (type === 'brew_poison') {
      if (!canBrewPoison(player) || (player.poison ?? 0) >= 8) continue;
    }
    if (type === 'play_card' && !chooseBestCardToPlay(player)) continue;
    if (type === 'vanquish' && !hasValidVanquish(player)) continue;
    if (type === 'activate') {
      const acts = getActivatableCards(player);
      const meaningful = acts.filter(
        (a) => !(a.card.effectKey === 'toggle_wicket' && a.card.isWicket)
      );
      if (meaningful.length === 0) continue;
    }
    if (type === 'move_hero') {
      const hasMovableHero = player.locations.some(
        (l, idx) =>
          !l.locked &&
          l.heroes.length > 0 &&
          [idx - 1, idx + 1].some(
            (d) => d >= 0 && d < player.locations.length && !player.locations[d].locked
          )
      );
      if (!hasMovableHero) continue;
      if (
        player.villainId === 'captain_hook' &&
        player.locations[0].heroes.some((h) => h.effectKey === 'peter_pan_target')
      ) {
        continue;
      }
    }
    if (type === 'move_item_ally') {
      if (player.villainId === 'maleficent' || player.villainId === 'queen_of_hearts') continue;
      const hasLampToMove =
        player.villainId === 'jafar' &&
        player.locations.some((l, i) => !l.locked && i > 0 && l.items.some((it) => it.defId === 'jf_lamp'));
      const hasUrsulaItemToMove =
        player.villainId === 'ursula' &&
        player.locations.some(
          (l, i) =>
            !l.locked &&
            i > 0 &&
            !player.locations[i - 1].locked &&
            l.items.some((it) => it.defId === 'ur_trident' || it.defId === 'ur_crown')
        );
      const hasRatiganQueenToMove =
        player.villainId === 'ratigan' &&
        (player.ratiganObjective ?? 'superior_mind') === 'superior_mind' &&
        player.locations.some(
          (l, i) => !l.locked && i < 3 && l.items.some((it) => it.defId === 'rt_robot_queen')
        );
      const hasYzmaKronkToMove =
        player.villainId === 'yzma' &&
        (() => {
          const kuzcoLoc = player.locations.findIndex((l) =>
            l.heroes.some((h) => h.effectKey === 'yzma_kuzco')
          );
          const kronk = findKronkInPlayer(player);
          return Boolean(
            kronk.zone === 'ally' &&
              kronk.ally &&
              kronk.locIdx !== undefined &&
              kuzcoLoc >= 0 &&
              kronk.locIdx !== kuzcoLoc &&
              Math.abs(kronk.locIdx - kuzcoLoc) === 1 &&
              ((kronk.ally.kronkPower ?? 0) < 2 ||
                state.difficulty === 'cunning' ||
                state.difficulty === 'master')
          );
        })();
      const hasMovableAlly = player.locations.some(
        (l) =>
          !l.locked &&
          l.allies.some(
            (a) =>
              canMoveAllyCard(l, a, player) &&
              !(player.villainId === 'yzma' && a.effectKey === 'yzma_kronk' && (a.kronkPower ?? 0) >= 2)
          )
      );
      const hasCruellaRoadsterToMove =
        player.villainId === 'cruella' &&
        player.locations.some(
          (l) =>
            !l.locked &&
            l.items.some((it) => it.effectKey === 'cruella_roadster') &&
            hasPongoAtLocation(l) &&
            (l.puppyTokens?.length ?? 0) > 0
        );
      const hasSyndromeOmnidroidToMove =
        player.villainId === 'syndrome' &&
        isSyndromeOmnidroidActiveOnVillainSide(player) &&
        player.omnidroidLocationIndex !== undefined &&
        !player.locations[player.omnidroidLocationIndex]?.locked &&
        !hasFrozoneAtLocation(player.locations[player.omnidroidLocationIndex]);
      if (
        !hasLampToMove &&
        !hasUrsulaItemToMove &&
        !hasRatiganQueenToMove &&
        !hasYzmaKronkToMove &&
        !hasCruellaRoadsterToMove &&
        !hasSyndromeOmnidroidToMove &&
        !hasMovableAlly
      ) {
        continue;
      }
    }
    if (type === 'discard') {
      const hasWorthwhileDiscard = player.hand.some((c) => {
        if (c.type === 'cheat') return false;
        const unplayableBonus = !canPlayCard(player, c).ok ? 7 : 0;
        const wikiPriority = getWikiCardDiscardPriority(player, c, state.difficulty);
        return unplayableBonus + wikiPriority > 1;
      });
      if (!hasWorthwhileDiscard) continue;
    }

    const next = triggerActionSlot(state, match.slot.id);
    if (next !== state) return next;
  }

  // Optional: If AI Hades has Chariot at current location and hasn't used it this turn, ride it for a bonus action!
  if (player.villainId === 'hades' && canUseChariot(state)) {
    const usefulDest = player.locations.some(
      (l, idx) =>
        !l.locked &&
        idx !== player.currentLocation &&
        getChariotAvailableActions(player, idx).some(
          (s) =>
            s.type === 'gain_power' ||
            (s.type === 'move_item_ally' &&
              getUntrappedMovableTitans(player).some((t) => t.locIdx < 3)) ||
            (s.type === 'play_card' && Boolean(chooseBestCardToPlay(player)))
        )
    );
    if (usefulDest) {
      return openChariotMove(state);
    }
  }

  // Optional: If AI Dr. Facilier has Cane at current location and hasn't used it this turn, use an adjacent non-Fate action!
  if (player.villainId === 'dr_facilier' && canUseCane(state)) {
    const caneOptions = getCaneAvailableActions(player);
    const hasUsefulCane = caneOptions.some(
      (o) =>
        o.slot.type === 'gain_power' ||
        (o.slot.type === 'play_card' && Boolean(chooseBestCardToPlay(player))) ||
        (o.slot.type === 'vanquish' && hasValidVanquish(player))
    );
    if (hasUsefulCane) {
      return openCaneAction(state);
    }
  }

  // Step 4: End Turn
  return endTurn(state);
}
