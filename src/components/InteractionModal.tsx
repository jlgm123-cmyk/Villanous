import { useState } from 'react';
import { Check, Dices, Shield, Sparkles, Swords, X } from 'lucide-react';
import { isAiPendingActor } from '../game/ai';
import {
  isNewVillainConditionKind,
  NEW_VILLAIN_CONDITION_PROMPT_DESC,
} from '../game/newVillains';
import {
  canEnlargeOrNormalizeHero,
  canFuryShrinkHero,
  canMoveAllyCard,
  canNewVillainPlayCardAtLocation,
  canPlayCard,
  canPlayHeroToLocation,
  canShrinkOrNormalizeHero,
  canTargetHeroForVanquish,
  controlsTalisman,
  isHeroEligibleForFateAttachment,
  getNewVillainVanquishBonus,
  getActivatableCards,
  getArielMovableItems,
  getBashfulBrewTax,
  getBindingContractCostForHero,
  getBindingContractEligibleHeroes,
  getBindingContractTargetLocIdx,
  getBlackMagicEligibleCards,
  getBlackOfNightAvailableActions,
  getCaneAvailableActions,
  getChariotAvailableActions,
  getConvertibleCardGuards,
  getCrushingBlowEligibleAllies,
  getEffectiveActivateCost,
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
  getNecessarySacrificeTargets,
  getObjectiveProgress,
  getOpportunistEligibleCards,
  getRatiganCaptureEligibleHeroes,
  getRatiganGearsInRealm,
  getRatiganItemsAtLocation,
  getRatiganRuffiansAvailableActions,
  getRatiganSabotageTargets,
  getRavenAvailableActions,
  getScarStickWithMeAvailableActions,
  getScarStickWithMeLocations,
  getSebastianStealableContracts,
  getSnakeEligibleHeroes,
  getStealableItemsAtLocation,
  hasRatiganBasilInRealm,
  getSwordOfTruthCurseSurcharge,
  getTakeABiteEligibleHeroes,
  getThunderboltEligibleIngredients,
  getTrappedTitans,
  getUntrappedMovableTitans,
  getUrsulaLockLocationIndex,
  getVoodooDollsEligibleHeroes,
  getWhirlpoolCostForHero,
  getWhirlpoolEligibleHeroes,
  hasCardFortuneAbility,
  hasCarpetInRealm,
  hasDocInRealm,
  hasHerculesAtLocation,
  hasHydrosAtLocation,
  hasNeverLandMap,
  hasTauntedHeroInRealm,
  isHeroProtectedByDisguise,
  isHeroTaunted,
  isLocationBlockedForCurse,
  isPlayerProtectedByFateToken,
  isRavenActionUsable,
  isScarHyena,
  getYzmaCruelIronyEffects,
  getYzmaFateDecks,
  getYzmaFinishJobLocations,
  getCruellaItemsInRealm,
  hasAnitaRogerAtLocation,
  hasPongoAtLocation,
  getGothelAgingTargets,
  getGothelMaximusTargets,
  getRapunzelLocationIndex,
  getGastonHuntersInstinctHeroes,
  getGastonRemainingObstacles,
  hasBelleInPlay,
  getHornedKingStr1Heroes,
  hasDyrnwynInPlay,
  getLtGlassSlippersInPlay,
  getLtTrappableHeroes,
  canEnterLtLocation,
  getLotsoBuzzLocationIndex,
  getLotsoReducibleHeroes,
  getLotsoReducibleOutsideCaterpillar,
  getLotsoWheresYourKidTargets,
  canMoveHeroCard,
  isSyndromeOmnidroidActiveOnVillainSide,
  hasFrozoneAtLocation,
  getSyndromeOmnidroidName,
  getSyndromeOmnidroidStrength,
  getOogieAvailableRealmActions,
  getOogieEffectiveRollTotal,
  hasValidVanquish,
} from '../game/engine';
import { deVillano, pluralize } from '../game/spanish';
import { ACTION_META, ASSETS, VILLAINS } from '../game/villains';
import type { FateChoiceExtras, GameState, PuppyToken } from '../game/types';
import { FateRealmPreview } from './FateRealmPreview';
import { FateCardView, VillainCardView } from './GameCard';
import { PuppyTokenTile } from './PuppyToken';
import { SmoothImage } from './SmoothImage';
import { VillainPawn } from './VillainIcons';

interface InteractionModalProps {
  game: GameState;
  onCancel: () => void;
  onSelectFateTarget: (targetPlayerIndex: number) => void;
  onSelectCardToPlay: (cardUid: string) => void;
  onConfirmPlayCardLocation: (cardUid: string, locIdx: number, useNeverLandMap?: boolean) => void;
  onConfirmAttachItemToAlly: (
    cardUid: string,
    locIdx: number,
    allyUid: string,
    useNeverLandMap?: boolean
  ) => void;
  onConfirmAyeAyeSir: (fromLocIdx: number, allyUid: string, toLocIdx: number) => void;
  onConfirmGiveThemAScare: (
    decision: 'discard_both' | 'return_order',
    orderedUids?: string[]
  ) => void;
  onConfirmHookRevealHero: (targetLocIdx: number | null) => void;
  onConfirmMrStarkeyMoveHero: (heroUid: string | null, toLocIdx?: number) => void;
  onConfirmImprisonHero: (cardUid: string, fromLocIdx: number, heroUid: string) => void;
  onConfirmSetTrapMove: (
    move: { fromLocationIndex: number; allyUid: string; toLocationIndex: number } | null
  ) => void;
  onConfirmSheriffPreMove: (toLocIdx: number) => void;
  onConfirmRavenMove: (toLocIdx: number) => void;
  onConfirmRavenAction: (slotId: string) => void;
  onSkipRavenAction: () => void;
  onConfirmDragonForm: (locIdx: number | null, heroUid: string | null) => void;
  onConfirmMaliceDefeatHero: (locIdx: number, heroUid: string) => void;
  onConfirmTyrannyDiscard: (cardUids: string[]) => void;
  onConfirmConditionPrompt: (accept: boolean) => void;
  onConfirmCowardiceAlly: (allyUid: string, targetLocIdx: number) => void;
  onConfirmConvertGuards: (guardUids: string[]) => void;
  onConfirmShrinkHeroes: (heroUids: string[]) => void;
  onConfirmOffWithHead: (locIdx: number, heroUid: string) => void;
  onConfirmFate: (cardUid: string, locIdx: number, extras?: string | FateChoiceExtras) => void;
  onConfirmVanquish: (
    locIdx: number,
    heroUid: string,
    allyUids: string[],
    returnHydraToHand?: boolean
  ) => void;
  onConfirmMoveAllyItem: (fromIdx: number, cardUid: string, toIdx: number) => void;
  onConfirmMoveHero: (fromIdx: number, heroUid: string, toIdx: number) => void;
  onConfirmActivate: (locIdx: number, cardUid: string) => void;
  onConfirmDiscard: (cardUids: string[]) => void;
  onConfirmHypnotizeHero: (locIdx: number, heroUid: string) => void;
  onConfirmSnakeAmI: (locIdx: number, heroUid: string) => void;
  onConfirmScrying: (chosenType: 'item' | 'ally') => void;
  onConfirmNecessarySacrifice: (target: {
    kind: 'ally' | 'item' | 'attached_item';
    locIdx: number;
    uid: string;
    allyUid?: string;
  }) => void;
  onConfirmSorcerousPowerStep: (
    move: { fromLocIdx: number; uid: string; toLocIdx: number } | null
  ) => void;
  onConfirmIagoActivate: (itemUid: string, toLocIdx: number) => void;
  onConfirmGazeemRecoverItem: (itemUid: string | null) => void;
  onConfirmManipulationRecover: (cardUid: string) => void;
  onConfirmBindingContract: (locIdx: number, heroUid: string) => void;
  onConfirmChangeForm: (lockLocIdx: 0 | 3) => void;
  onConfirmGrowGiantAction: (targetLocIdx: number, targetSlotId: string) => void;
  onConfirmOpportunistRecover: (cardUid: string) => void;
  onConfirmWhirlpool: (fromLocIdx: number, heroUid: string, toLocIdx: number) => void;
  onConfirmPoorSoulsStep: (
    choice: { heroUid: string; toLocIdx: number } | { heroUid: string; skip: true }
  ) => void;
  onConfirmFlotsamJetsamMove: (heroUid: string, toLocIdx: number) => void;
  onConfirmCrownActivateFate: (mode: 'discard_both' | 'keep_order' | 'swap_order') => void;
  onConfirmMortalityPotion: (locIdx: number, heroUid: string) => void;
  onConfirmAchillesHeel: (locIdx: number, heroUid: string) => void;
  onConfirmGetReadyRumble: (fromLocIdx: number, titanUid: string, toLocIdx: number) => void;
  onConfirmPlanetsAlign: (titanUids: string[]) => void;
  onConfirmChariotMove: (toLocIdx: number) => void;
  onConfirmChariotAction: (slotId: string) => void;
  onSkipChariotAction: () => void;
  onConfirmPyrosUntrap: (titanUid: string | null) => void;
  onConfirmStratosMoveHero: (heroUid: string | null, toLocIdx?: number) => void;
  onConfirmPainMoveHero: (heroUid: string | null) => void;
  onConfirmRageMoveHero: (fromLocIdx: number, heroUid: string, toLocIdx: number) => void;
  onConfirmBrewPoison: (amount: number) => void;
  onConfirmTakeABite: (heroUid: string) => void;
  onConfirmBlackMagic: (source: 'deck' | 'discard', cardUid: string) => void;
  onConfirmThunderbolt: (ingredientDefId: string) => void;
  onConfirmScreamOfFright: (fromLocIdx: number, heroUid: string, toLocIdx: number) => void;
  onConfirmBlackOfNightAction: (targetSlotId: string | null) => void;
  onConfirmMagicTomesPick: (chosenUid: string) => void;
  onConfirmHuntsmanMove: (toLocIdx: number) => void;
  onConfirmVanityScry: (discardUids: string[], keepUids: string[]) => void;
  onSkipSleepySecondFate: () => void;
  onConfirmShadowManEscort: (bringShadowMan: boolean) => void;
  onConfirmFrogFormAttach: (locIdx: number, heroUid: string) => void;
  onConfirmTheCardsWillTell: (chosenCardUid?: string) => void;
  onConfirmSleightOfHandPick: (chosenCardUid: string) => void;
  onConfirmEudoraOpponent: (opponentIndex: number) => void;
  onConfirmIllusionPowderClean: (chosenCardUids: string[]) => void;
  onConfirmLawrenceMove: (moveLawrence: boolean) => void;
  onConfirmVoodooDollsMoveHero: (fromLocIdx: number | null, heroUid: string | null) => void;
  onConfirmCaneAction: (locationIndex: number, slotId: string) => void;
  onConfirmTerrorRecover: (recoverCardUid: string) => void;
  onConfirmDesperationPick: (fortuneCardUid: string) => void;
  onConfirmLouisOpponent: (opponentIndex: number) => void;
  onConfirmLouisFortunePick: (cardUid: string) => void;
  onConfirmFacilierScryFortune: (toFortuneUids: string[], orderedDeckUids: string[]) => void;
  onConfirmOliviaOpponent: (opponentIndex: number) => void;
  onConfirmGearsDiscount: (selectedGearUids: string[]) => void;
  onConfirmCaptureHero: (fromLocIdx: number, heroUid: string) => void;
  onConfirmGreatestCriminalMind: (choice: 'draw' | 'power') => void;
  onConfirmFeliciaPenalty: (
    choice: { mode: 'pay_power' } | { mode: 'discard_ally'; locIdx: number; allyUid: string }
  ) => void;
  onConfirmRuffiansBonusAction: (slotId: string) => void;
  onSkipRuffiansBonusAction: () => void;
  onConfirmAirshipActivate: (
    toLocIdx: number,
    passenger?: { kind: 'ally' | 'item'; uid: string } | null
  ) => void;
  onDismissFidgetsListResult: () => void;
  onConfirmExtravagantPickItem: (itemUid: string | null) => void;
  onConfirmBasilDiscardItem: (
    itemRef: { itemUid: string; attachedToAllyUid?: string } | null
  ) => void;
  onConfirmInjusticeScry: (decisions: Record<string, 'keep' | 'discard'>) => void;
  onConfirmShenziFreeHyena: (hyenaCardUid: string | null, locIdx: number | null) => void;
  onConfirmStampedeMoveHero: (heroUid: string | null, toLocIdx: number | null) => void;
  onConfirmFeedingFrenzy: (targetLocIdx: number, hyenaUids: string[]) => void;
  onConfirmBePreparedPick: (selectedCardUids: string[]) => void;
  onConfirmStickWithMeChoose: (locIdx: number | null, slotId: string | null) => void;
  onConfirmWhisperPick: (
    fateCardUid: string | null,
    targetLocIdx: number | null,
    extras?: FateChoiceExtras
  ) => void;
  onConfirmLongLiveTheKingPick: (heroUid: string | null, targetLocIdx: number | null) => void;
  // Yzma callbacks
  onConfirmYzmaPickFateDeck: (deckIndex: number) => void;
  onDismissYzmaEavesdrop: () => void;
  onDismissYzmaAfterThem: () => void;
  onDismissYzmaSmash: () => void;
  onConfirmYzmaCruelIrony: (effectCardUid: string) => void;
  onConfirmYzmaFinishJob: (fromLocIdx: number, allyUid: string, toLocIdx: number) => void;
  onConfirmYzmaBeautySleep: (
    action: 'gain_power' | 'draw_cards' | 'move_hero' | 'done',
    moveArgs?: { fromLocIdx: number; heroUid: string; toLocIdx: number }
  ) => void;
  onConfirmYzmaFerocityDefeat: (locIdx: number, heroUid: string) => void;
  // Cruella callbacks
  onConfirmCruellaCapturePuppy: (tokenId: string | null) => void;
  onConfirmCruellaSpottedReveal: (tokenId: string | null) => void;
  onConfirmCruellaAddPuppySupply: (tokenId: string) => void;
  onConfirmCruellaHoraceChoice: (mode: 'capture' | 'add') => void;
  onConfirmCruellaRoadsterPuppies: (tokenIds: string[]) => void;
  onConfirmCruellaTelephone: (allyUid: string, targetLocIdx: number) => void;
  onConfirmCruellaYouIdiots: (
    choice:
      | { mode: 'move_ally'; fromLocIdx: number; allyUid: string }
      | { mode: 'take_ally'; source: 'deck' | 'discard'; allyUid: string }
  ) => void;
  onConfirmCruellaThatDevilWoman: (fromLocIdx: number, heroUid: string, toLocIdx: number) => void;
  onConfirmCruellaDevilTakeIt: (targetCardUid: string) => void;
  onConfirmCruellaGetJobDone: (locIdx: number, targetCardUid: string) => void;
  onConfirmCruellaDevilishDefeat: (locIdx: number, heroUid: string) => void;
  // Mother Gothel callbacks
  onConfirmGothelRoyalGuardMove: (heroUid: string | null) => void;
  onConfirmGothelStabbingtonRapunzel: (moveToTower: boolean) => void;
  onConfirmGothelCrownChoice: (choice: 'power' | 'trust') => void;
  onConfirmGothelRecoverDiscard: (targetCardUid: string) => void;
  onConfirmGothelLetDownHair: (stepsTowardTower: 1 | 2) => void;
  onConfirmGothelDuplicityDefeat: (locIdx: number, heroUid: string) => void;
  // Pete callbacks
  onConfirmPeteBanditExtra?: (playSecond: boolean, cardUid?: string, locIdx?: number) => void;
  onConfirmPeteHorseMove?: (targetUid?: string, toLocIdx?: number) => void;
  onConfirmPeteParrotRecover?: (cardUid?: string) => void;
  onConfirmPeteSneakyPeteScry?: (discardUids: string[], returnOrderUids: string[]) => void;
  onConfirmPeteAirStrikeSelect?: (heroUid: string, destLocIdx: number) => void;
  onConfirmPeteCricketMove?: (toLocIdx: number, passengerUid?: string) => void;
  onConfirmPeteMischiefRecover?: (cardUid: string) => void;
  onConfirmPeteOutrageMove?: (destLocIdx: number) => void;
  // Madam Mim callbacks
  onConfirmMimNotCheatingOrder?: (swapOrder: boolean) => void;
  onToggleMimBattleWitsCard?: (cardUid: string) => void;
  onConfirmMimBattleWitsDiscard?: () => void;
  onConfirmMimMakeRulesDefeat?: (locIdx: number, heroUid: string) => void;
  onConfirmMimSportingChance?: (cardUid: string | null) => void;
  // Gaston callbacks
  onConfirmGastonRemoveObstacle?: (locationIndex: number | null) => void;
  onConfirmGastonReplaceObstacle?: (locationIndex: number) => void;
  onConfirmGastonSwoon?: (locationIndex: number, reward: 'power' | 'draw') => void;
  onConfirmGastonIntimidatingAck?: () => void;
  onConfirmGastonHuntersInstinct?: (locationIndex: number, heroUid: string) => void;
  onConfirmGastonBeastPushAllies?: (moves: Array<{ allyUid: string; toLocIdx: number }>) => void;
  // Horned King callbacks
  onConfirmHkCauldronStartDiscard?: (locIdx: number, allyUid: string) => void;
  onConfirmHkPowerOfCauldronPremove?: (locIdx: number | null, cauldronBornHandUid?: string) => void;
  onConfirmHkShowMeCauldron?: (choice: 'claim' | 'power') => void;
  onConfirmHkBargain?: (choice: 'shuffle' | 'claim_discard_dyrnwyn') => void;
  onConfirmHkPigKeeper?: (choice: { mode: 'hen_wen' } | { mode: 'defeat'; locIdx: number; heroUid: string }) => void;
  onConfirmHkOnlyMomentsItem?: (itemUid: string, locIdx: number) => void;
  onConfirmHkWitchesChoice?: (choice: 'power' | 'discard', discardCardUids?: string[]) => void;
  onConfirmHkGurgisHappyDayStep?: () => void;
  onConfirmHkReunitedPick?: (heroUid: string, locIdx: number) => void;
  onConfirmHkDoliMoveHero?: (heroUid: string, toLocIdx: number | null) => void;
  // Lady Tremaine callbacks
  onConfirmLtTrapHero?: (locIdx: number, heroUid: string) => void;
  onConfirmLtKeyActivate?: (fromLocIdx: number, heroUid: string) => void;
  onConfirmLtInvitationPeek?: (discardUid: string) => void;
  onConfirmLtCaneRemoveSlipper?: (locIdx: number) => void;
  onConfirmLtThiefPick?: (locIdx: number, heroUid: string) => void;
  onConfirmLtNeverGoBackOrder?: (orderedUids: string[]) => void;
  onConfirmLtStillAChance?: (mode: 'move' | 'activate') => void;
  onConfirmLtAndOneMoreDiscard?: (cardUids: string[]) => void;
  onConfirmLtJaqDiscardItem?: (itemUid: string | null) => void;
  onConfirmLtViciousJokesPick?: (chosenCardUid: string, targetLocIdx: number) => void;
  // Lotso callbacks
  onConfirmLotsoBookworm?: (powerToPay: number, heroLocIdx: number, heroUid: string) => void;
  onConfirmLotsoPatrolling?: (heroLocIdx: number, heroUid: string) => void;
  onConfirmLotsoNotAgeAppropriate?: (kind: 'buzz' | 'hero', heroLocIdx?: number, heroUid?: string) => void;
  onConfirmLotsoOriginalFactoryDest?: (destLocIdx: number) => void;
  onConfirmLotsoBigBabyPlace?: (locIdx: number) => void;
  onConfirmLotsoStretchMove?: (kind: 'hero' | 'buzz', heroUid: string | null, toLocIdx: number) => void;
  onConfirmLotsoWheresYourKidPick?: (locIdx: number, heroUid: string) => void;
  // Syndrome callbacks
  onConfirmSynZeroPointAttach?: (heroLocIdx: number, heroUid: string) => void;
  onConfirmSynContainmentPick?: (heroLocIdx: number, heroUid: string) => void;
  onConfirmSynIdentPlease?: (
    targetKind: 'ally' | 'omnidroid',
    fromLocIdx: number,
    cardUid: string,
    toLocIdx: number
  ) => void;
  onConfirmSynMonologuingDiscard?: (cardUids: string[]) => void;
  onConfirmSynBioProbeDefeat?: (heroLocIdx: number, heroUid: string) => void;
  onConfirmSyn15YearsPlace?: (destLocIdx: number) => void;
  onConfirmSynTeamworkOrder?: (orderedCardUids: string[]) => void;
  onOogieDiceReroll?: (cheatCardUid: string, dieIndex: 0 | 1) => void;
  onOogieDiceSetResult?: (die0: number, die1: number) => void;
  onOogieDiceConfirm?: () => void;
  onOogieMakingChristmastimeAction?: (locationIndex: number, actionSlotId: string) => void;
  onOogieBaggedHimPick?: (chosenDiscardUid: string) => void;
  onOogieBatsRecover?: (chosenAllyUid: string | null) => void;
  onOogieBathtubActivate?: (destLocIdx: number, allyUids: string[]) => void;
  onOogieTrickOrTreatSteal?: (victimPlayerIndex: number) => void;
  onOogieSantaDiscard?: (discardUids: string[]) => void;
  onOogieMayorPlaceHero?: (destLocIdx: number) => void;
  onOogieSetThingsRight?: (cardUidToBanish: string) => void;
  onResolveVillainChoice?: (optionId: string) => void;
}

export function InteractionModal({
  game,
  onCancel,
  onSelectFateTarget,
  onSelectCardToPlay,
  onConfirmPlayCardLocation,
  onConfirmAttachItemToAlly,
  onConfirmAyeAyeSir,
  onConfirmGiveThemAScare,
  onConfirmHookRevealHero,
  onConfirmMrStarkeyMoveHero,
  onConfirmImprisonHero,
  onConfirmSetTrapMove,
  onConfirmSheriffPreMove,
  onConfirmRavenMove,
  onConfirmRavenAction,
  onSkipRavenAction,
  onConfirmDragonForm,
  onConfirmMaliceDefeatHero,
  onConfirmTyrannyDiscard,
  onConfirmConditionPrompt,
  onConfirmCowardiceAlly,
  onConfirmConvertGuards,
  onConfirmShrinkHeroes,
  onConfirmOffWithHead,
  onConfirmFate,
  onConfirmVanquish,
  onConfirmMoveAllyItem,
  onConfirmMoveHero,
  onConfirmActivate,
  onConfirmDiscard,
  onConfirmHypnotizeHero,
  onConfirmSnakeAmI,
  onConfirmScrying,
  onConfirmNecessarySacrifice,
  onConfirmSorcerousPowerStep,
  onConfirmIagoActivate,
  onConfirmGazeemRecoverItem,
  onConfirmManipulationRecover,
  onConfirmBindingContract,
  onConfirmChangeForm,
  onConfirmGrowGiantAction,
  onConfirmOpportunistRecover,
  onConfirmWhirlpool,
  onConfirmPoorSoulsStep,
  onConfirmFlotsamJetsamMove,
  onConfirmCrownActivateFate,
  onConfirmMortalityPotion,
  onConfirmAchillesHeel,
  onConfirmGetReadyRumble,
  onConfirmPlanetsAlign,
  onConfirmChariotMove,
  onConfirmChariotAction,
  onSkipChariotAction,
  onConfirmPyrosUntrap,
  onConfirmStratosMoveHero,
  onConfirmPainMoveHero,
  onConfirmRageMoveHero,
  onConfirmBrewPoison,
  onConfirmTakeABite,
  onConfirmBlackMagic,
  onConfirmThunderbolt,
  onConfirmScreamOfFright,
  onConfirmBlackOfNightAction,
  onConfirmMagicTomesPick,
  onConfirmHuntsmanMove,
  onConfirmVanityScry,
  onSkipSleepySecondFate,
  onConfirmShadowManEscort,
  onConfirmFrogFormAttach,
  onConfirmTheCardsWillTell,
  onConfirmSleightOfHandPick,
  onConfirmEudoraOpponent,
  onConfirmIllusionPowderClean,
  onConfirmLawrenceMove,
  onConfirmVoodooDollsMoveHero,
  onConfirmCaneAction,
  onConfirmTerrorRecover,
  onConfirmDesperationPick,
  onConfirmLouisOpponent,
  onConfirmLouisFortunePick,
  onConfirmFacilierScryFortune,
  onConfirmOliviaOpponent,
  onConfirmGearsDiscount,
  onConfirmCaptureHero,
  onConfirmGreatestCriminalMind,
  onConfirmFeliciaPenalty,
  onConfirmRuffiansBonusAction,
  onSkipRuffiansBonusAction,
  onConfirmAirshipActivate,
  onDismissFidgetsListResult,
  onConfirmExtravagantPickItem,
  onConfirmBasilDiscardItem,
  onConfirmInjusticeScry,
  onConfirmShenziFreeHyena,
  onConfirmStampedeMoveHero,
  onConfirmFeedingFrenzy,
  onConfirmBePreparedPick,
  onConfirmStickWithMeChoose,
  onConfirmWhisperPick,
  onConfirmLongLiveTheKingPick,
  onConfirmYzmaPickFateDeck,
  onDismissYzmaEavesdrop,
  onDismissYzmaAfterThem,
  onDismissYzmaSmash,
  onConfirmYzmaCruelIrony,
  onConfirmYzmaFinishJob,
  onConfirmYzmaBeautySleep,
  onConfirmYzmaFerocityDefeat,
  onConfirmCruellaCapturePuppy,
  onConfirmCruellaSpottedReveal,
  onConfirmCruellaAddPuppySupply,
  onConfirmCruellaHoraceChoice,
  onConfirmCruellaRoadsterPuppies,
  onConfirmCruellaTelephone,
  onConfirmCruellaYouIdiots,
  onConfirmCruellaThatDevilWoman,
  onConfirmCruellaDevilTakeIt,
  onConfirmCruellaGetJobDone,
  onConfirmCruellaDevilishDefeat,
  onConfirmGothelRoyalGuardMove,
  onConfirmGothelStabbingtonRapunzel,
  onConfirmGothelCrownChoice,
  onConfirmGothelRecoverDiscard,
  onConfirmGothelLetDownHair,
  onConfirmGothelDuplicityDefeat,
  onConfirmPeteBanditExtra,
  onConfirmPeteHorseMove,
  onConfirmPeteParrotRecover,
  onConfirmPeteSneakyPeteScry,
  onConfirmPeteAirStrikeSelect,
  onConfirmPeteCricketMove,
  onConfirmPeteMischiefRecover,
  onConfirmPeteOutrageMove,
  onConfirmMimNotCheatingOrder,
  onToggleMimBattleWitsCard,
  onConfirmMimBattleWitsDiscard,
  onConfirmMimMakeRulesDefeat,
  onConfirmMimSportingChance,
  onConfirmGastonRemoveObstacle,
  onConfirmGastonReplaceObstacle,
  onConfirmGastonSwoon,
  onConfirmGastonIntimidatingAck,
  onConfirmGastonHuntersInstinct,
  onConfirmGastonBeastPushAllies,
  onConfirmHkCauldronStartDiscard,
  onConfirmHkPowerOfCauldronPremove,
  onConfirmHkShowMeCauldron,
  onConfirmHkBargain,
  onConfirmHkPigKeeper,
  onConfirmHkOnlyMomentsItem,
  onConfirmHkWitchesChoice,
  onConfirmHkGurgisHappyDayStep,
  onConfirmHkReunitedPick,
  onConfirmHkDoliMoveHero,
  onConfirmLtTrapHero,
  onConfirmLtKeyActivate,
  onConfirmLtInvitationPeek,
  onConfirmLtCaneRemoveSlipper,
  onConfirmLtThiefPick,
  onConfirmLtNeverGoBackOrder,
  onConfirmLtStillAChance,
  onConfirmLtAndOneMoreDiscard,
  onConfirmLtJaqDiscardItem,
  onConfirmLtViciousJokesPick,
  onConfirmLotsoBookworm,
  onConfirmLotsoPatrolling,
  onConfirmLotsoNotAgeAppropriate,
  onConfirmLotsoOriginalFactoryDest,
  onConfirmLotsoBigBabyPlace,
  onConfirmLotsoStretchMove,
  onConfirmLotsoWheresYourKidPick,
  onConfirmSynZeroPointAttach,
  onConfirmSynContainmentPick,
  onConfirmSynIdentPlease,
  onConfirmSynMonologuingDiscard,
  onConfirmSynBioProbeDefeat,
  onConfirmSyn15YearsPlace,
  onConfirmSynTeamworkOrder,
  onOogieDiceReroll,
  onOogieDiceSetResult,
  onOogieDiceConfirm,
  onOogieMakingChristmastimeAction,
  onOogieBaggedHimPick,
  onOogieBatsRecover,
  onOogieBathtubActivate,
  onOogieTrickOrTreatSteal,
  onOogieSantaDiscard,
  onOogieMayorPlaceHero,
  onOogieSetThingsRight,
  onResolveVillainChoice,
}: InteractionModalProps) {
  const pending = game.pending;
  const activePlayer = game.players[game.activePlayerIndex];

  // Local picker state
  const [pickedFateUid, setPickedFateUid] = useState<string | null>(null);
  const [selectedWicketUids, setSelectedWicketUids] = useState<string[]>([]);
  const [selectedFateAllyUid, setSelectedFateAllyUid] = useState<string | null>(null);
  const [selectedReviveHeroUid, setSelectedReviveHeroUid] = useState<string | null>(null);
  const [tinkerBellLocIdx, setTinkerBellLocIdx] = useState<number | null>(null);
  const [stealItemLocIdx, setStealItemLocIdx] = useState<number | null>(null);
  const [princePhillipDiscardAllies, setPrincePhillipDiscardAllies] = useState(true);
  const [faunaDiscardDreamless, setFaunaDiscardDreamless] = useState(true);
  const [kingStefanLocIdx, setKingStefanLocIdx] = useState<number | null>(null);
  const [kingHubertLocIdx, setKingHubertLocIdx] = useState<number | null>(null);
  const [kingHubertMoves, setKingHubertMoves] = useState<Record<number, string>>({});
  const [arielLocIdx, setArielLocIdx] = useState<number | null>(null);
  const [ericLocIdx, setEricLocIdx] = useState<number | null>(null);
  const [ericHeroPick, setEricHeroPick] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  const [maxLocIdx, setMaxLocIdx] = useState<number | null>(null);
  const [scuttleLocIdx, setScuttleLocIdx] = useState<number | null>(null);
  const [sebastianLocIdx, setSebastianLocIdx] = useState<number | null>(null);
  const [grimsbyLockChoice, setGrimsbyLockChoice] = useState<0 | 3 | null>(null);
  const [flounderShuffle, setFlounderShuffle] = useState(true);
  const [tyrannyDiscardUids, setTyrannyDiscardUids] = useState<string[]>([]);
  const [selectedGuardUids, setSelectedGuardUids] = useState<string[]>([]);
  const [selectedShrinkUids, setSelectedShrinkUids] = useState<string[]>([]);
  const [vanquishLocIdx, setVanquishLocIdx] = useState<number | null>(null);
  const [vanquishHeroUid, setVanquishHeroUid] = useState<string | null>(null);
  const [vanquishAllies, setVanquishAllies] = useState<string[]>([]);
  const [moveSource, setMoveSource] = useState<{ locIdx: number; uid: string; name: string } | null>(
    null
  );
  const [sorcerousPick, setSorcerousPick] = useState<{
    locIdx: number;
    uid: string;
    name: string;
  } | null>(null);
  const [iagoItemUid, setIagoItemUid] = useState<string | null>(null);
  const [whirlpoolPick, setWhirlpoolPick] = useState<{
    locIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  const [flotsamHeroUid, setFlotsamHeroUid] = useState<string | null>(null);
  const [discardUids, setDiscardUids] = useState<string[]>([]);
  const [cowardiceAllyUid, setCowardiceAllyUid] = useState<string | null>(null);
  const [useMapPayment, setUseMapPayment] = useState(false);
  // Hades local pickers
  const [returnHydraToHand, setReturnHydraToHand] = useState(true);
  const [planetsAlignUids, setPlanetsAlignUids] = useState<string[]>([]);
  const [rumbleTitanUid, setRumbleTitanUid] = useState<string | null>(null);
  const [stratosHeroUid, setStratosHeroUid] = useState<string | null>(null);
  const [rageHeroPick, setRageHeroPick] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  const [heraLocIdx, setHeraLocIdx] = useState<number | null>(null);
  const [pegasusLocIdx, setPegasusLocIdx] = useState<number | null>(null);
  const [pegasusTitanUid, setPegasusTitanUid] = useState<string | null>(null);
  const [megaraLocIdx, setMegaraLocIdx] = useState<number | null>(null);
  const [megaraHeroUid, setMegaraHeroUid] = useState<string | null>(null);
  const [hermesLocIdx, setHermesLocIdx] = useState<number | null>(null);
  const [goDistanceMode, setGoDistanceMode] = useState<'hero' | 'titan'>('titan');
  const [goDistancePickUid, setGoDistancePickUid] = useState<string | null>(null);
  // Evil Queen local pickers
  const [brewAmount, setBrewAmount] = useState<number>(1);
  // Gaston local pickers
  const [gastonSwoonLocIdx, setGastonSwoonLocIdx] = useState<number | null>(null);
  const [gastonBeastMoves, setGastonBeastMoves] = useState<Record<string, number>>({});
  const [gastonMassagingPicks, setGastonMassagingPicks] = useState<number[]>([]);
  const [gastonBeOurGuestHeroUid, setGastonBeOurGuestHeroUid] = useState<string | null>(null);
  // Horned King local pickers
  const [hkWitchesDiscardUids, setHkWitchesDiscardUids] = useState<string[]>([]);
  const [hkReunitedHeroUid, setHkReunitedHeroUid] = useState<string | null>(null);
  const [hkOnlyMomentsItemUid, setHkOnlyMomentsItemUid] = useState<string | null>(null);
  const [hkCauldronBornUid, setHkCauldronBornUid] = useState<string | null>(null);
  const [screamHeroPick, setScreamHeroPick] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  const [vanityDiscardMap, setVanityDiscardMap] = useState<Record<string, boolean>>({});
  const [sneezyLocIdx, setSneezyLocIdx] = useState<number | null>(null);
  // Dr. Facilier local pickers
  const [bigDaddyLocIdx, setBigDaddyLocIdx] = useState<number | null>(null);
  const [jujuLocIdx, setJujuLocIdx] = useState<number | null>(null);
  const [naveenLocIdx, setNaveenLocIdx] = useState<number | null>(null);
  const [naveenMovesMap, setNaveenMovesMap] = useState<Record<string, number>>({});
  const [illusionCleanUids, setIllusionCleanUids] = useState<string[]>([]);
  const [facilierScryMap, setFacilierScryMap] = useState<Record<string, boolean>>({});
  // Ratigan local pickers
  const [gearsSelectedUids, setGearsSelectedUids] = useState<string[] | null>(null);
  const [airshipPassenger, setAirshipPassenger] = useState<{
    kind: 'ally' | 'item';
    uid: string;
  } | null>(null);
  const [basilLocIdx, setBasilLocIdx] = useState<number | null>(null);
  const [tobyLocIdx, setTobyLocIdx] = useState<number | null>(null);
  const [tobyHeroPick, setTobyHeroPick] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  const [balloonHeroUid, setBalloonHeroUid] = useState<string | null>(null);
  // Scar local pickers
  const [injusticeDiscardMap, setInjusticeDiscardMap] = useState<Record<string, boolean>>({});
  const [shenziHyenaUid, setShenziHyenaUid] = useState<string | null>(null);
  const [stampedeHeroUid, setStampedeHeroUid] = useState<string | null>(null);
  const [feedingFrenzyDestIdx, setFeedingFrenzyDestIdx] = useState<number>(0);
  const [feedingFrenzyHyenaUids, setFeedingFrenzyHyenaUids] = useState<string[]>([]);
  const [bePreparedUids, setBePreparedUids] = useState<string[]>([]);
  const [stickWithMeLocIdx, setStickWithMeLocIdx] = useState<number | null>(null);
  const [whisperFateUid, setWhisperFateUid] = useState<string | null>(null);
  const [longLiveHeroUid, setLongLiveHeroUid] = useState<string | null>(null);
  const [sarabiLocIdx, setSarabiLocIdx] = useState<number | null>(null);
  const [nalaLocIdx, setNalaLocIdx] = useState<number | null>(null);
  const [nalaHeroPick, setNalaHeroPick] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  const [hakunaMode, setHakunaMode] = useState<'revive' | 'move'>('revive');
  const [hakunaReviveUid, setHakunaReviveUid] = useState<string | null>(null);
  const [hakunaMovePick, setHakunaMovePick] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  // Yzma local pickers
  const [yzmaGrooveDecks, setYzmaGrooveDecks] = useState<number[]>([]);
  const [yzmaGrooveHero, setYzmaGrooveHero] = useState<{ locIdx: number; heroUid: string } | null>(null);
  const [yzmaPachaDecks, setYzmaPachaDecks] = useState<number[]>([]);
  const [yzmaPeasantHero, setYzmaPeasantHero] = useState<{ locIdx: number; heroUid: string } | null>(null);
  const [yzmaPeasantDeck, setYzmaPeasantDeck] = useState<number>(0);
  const [yzmaFinishAlly, setYzmaFinishAlly] = useState<{ fromLocIdx: number; allyUid: string } | null>(null);
  const [yzmaSleepHero, setYzmaSleepHero] = useState<{ fromLocIdx: number; heroUid: string } | null>(null);
  // Cruella local pickers
  const [cruellaLabradorLocIdx, setCruellaLabradorLocIdx] = useState<number | null>(null);
  const [cruellaLabradorTokenIds, setCruellaLabradorTokenIds] = useState<string[]>([]);
  const [cruellaCaptainLocIdx, setCruellaCaptainLocIdx] = useState<number | null>(null);
  const [cruellaColonelLocIdx, setCruellaColonelLocIdx] = useState<number | null>(null);
  const [cruellaColonelHeroPick, setCruellaColonelHeroPick] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  const [cruellaTibbsLocIdx, setCruellaTibbsLocIdx] = useState<number | null>(null);
  const [cruellaTibbsMoves, setCruellaTibbsMoves] = useState<Array<{ fromLocIdx: number; tokenId: string }>>([]);
  const [cruellaPerditaLocIdx, setCruellaPerditaLocIdx] = useState<number | null>(null);
  const [cruellaRoadsterIds, setCruellaRoadsterIds] = useState<string[]>([]);
  const [cruellaTelAllyUid, setCruellaTelAllyUid] = useState<string | null>(null);
  const [cruellaIdiotsTab, setCruellaIdiotsTab] = useState<'move' | 'deck' | 'discard'>('move');
  const [cruellaDevilHero, setCruellaDevilHero] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  // Mother Gothel local pickers
  const [gothelMaximusLocIdx, setGothelMaximusLocIdx] = useState<number | null>(null);
  const [gothelMaximusAllyUid, setGothelMaximusAllyUid] = useState<string | null>(null);
  const [gothelShortyLocIdx, setGothelShortyLocIdx] = useState<number | null>(null);

  // Pete local pickers
  const [peteScryDiscards, setPeteScryDiscards] = useState<string[]>([]);
  const [peteAirStrikeHeroUid, setPeteAirStrikeHeroUid] = useState<string | null>(null);
  const [peteAirStrikeDestLocIdx, setPeteAirStrikeDestLocIdx] = useState<number | null>(null);
  const [peteCricketDestLocIdx, setPeteCricketDestLocIdx] = useState<number | null>(null);
  const [peteCricketPassengerUid, setPeteCricketPassengerUid] = useState<string | null>(null);

  // Madam Mim Fate local pickers
  const [mimKnowledgeHero, setMimKnowledgeHero] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);

  // Gaston Lumière & Sra. Potts Fate local pickers
  const [gastonLumiereLocIdx, setGastonLumiereLocIdx] = useState<number | null>(null);
  const [gastonLumiereHeroPick, setGastonLumiereHeroPick] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  const [gastonPottsLocIdx, setGastonPottsLocIdx] = useState<number | null>(null);
  const [gastonPottsMoves, setGastonPottsMoves] = useState<
    Record<string, { kind: 'hero' | 'fate_item'; fromLocIdx: number; toLocIdx: number }>
  >({});

  // Lady Tremaine local pickers
  const [ltSweetAlly, setLtSweetAlly] = useState<{ fromLocIdx: number; allyUid: string; name: string } | null>(null);
  const [ltBibbidiHero, setLtBibbidiHero] = useState<{ fromLocIdx: number; heroUid: string; name: string } | null>(null);
  const [ltOrderUids, setLtOrderUids] = useState<string[]>([]);
  const [ltAndOneMoreUids, setLtAndOneMoreUids] = useState<string[]>([]);
  const [ltJokesCardUid, setLtJokesCardUid] = useState<string | null>(null);

  // Lotso local pickers
  const [lotsoBookwormPay, setLotsoBookwormPay] = useState<number>(1);
  const [lotsoStretchPick, setLotsoStretchPick] = useState<{ kind: 'hero' | 'buzz'; uid: string | null; label: string } | null>(null);
  const [lotsoOneWayHero, setLotsoOneWayHero] = useState<{ fromLocIdx: number; heroUid: string; name: string } | null>(null);
  const [lotsoJessieLocIdx, setLotsoJessieLocIdx] = useState<number | null>(null);
  const [lotsoWoodyLocIdx, setLotsoWoodyLocIdx] = useState<number | null>(null);

  // Syndrome local pickers
  const [synIdentPiece, setSynIdentPiece] = useState<{
    kind: 'ally' | 'omnidroid';
    fromLocIdx: number;
    uid: string;
    name: string;
  } | null>(null);
  const [synMonologuingUids, setSynMonologuingUids] = useState<string[]>([]);
  const [synTeamworkUids, setSynTeamworkUids] = useState<string[] | null>(null);
  const [synElastigirlLocIdx, setSynElastigirlLocIdx] = useState<number | null>(null);
  const [synDashLocIdx, setSynDashLocIdx] = useState<number | null>(null);
  const [oogieDistractionHero, setOogieDistractionHero] = useState<{
    fromLocIdx: number;
    heroUid: string;
    name: string;
  } | null>(null);
  const [oogieDistractionDest, setOogieDistractionDest] = useState<number | null>(null);
  const [oogieBathtubDest, setOogieBathtubDest] = useState<number | null>(null);
  const [oogieBathtubAllies, setOogieBathtubAllies] = useState<string[]>([]);
  const [oogieSantaUids, setOogieSantaUids] = useState<string[]>([]);

  if (!pending) return null;

  if (isAiPendingActor(game)) return null;

  // Core board & hand interactions are now performed directly on RealmBoard & HandDock (no blocking modal!)
  const directOnBoardTypes = new Set([
    'play_card_select',
    'play_card_target',
    'play_card_attach_ally',
    'move_ally_item',
    'move_hero',
    'activate_select',
    'vanquish_select',
    'discard_select',
    'sheriff_premove',
    'raven_premove',
    'chariot_select_move',
  ]);
  if (directOnBoardTypes.has(pending.type) && !activePlayer.isAi) {
    return null;
  }

  const hasExplicitOwnerPending =
    pending.type === 'condition_prompt' ||
    pending.type === 'cowardice_pick_ally' ||
    (pending.type === 'shrink_select_heroes' && pending.mode === 'fury') ||
    pending.type === 'hook_reveal_hero_place' ||
    pending.type === 'malice_select_hero' ||
    pending.type === 'tyranny_discard_three' ||
    pending.type === 'manipulation_recover_card' ||
    pending.type === 'gazeem_recover_item' ||
    pending.type === 'rage_move_hero' ||
    pending.type === 'titan_pyros_untrap' ||
    pending.type === 'titan_stratos_move_hero' ||
    pending.type === 'pain_move_hero' ||
    pending.type === 'vanity_scry_cards' ||
    pending.type === 'illusion_powder_clean' ||
    pending.type === 'lawrence_move_prompt' ||
    pending.type === 'voodoo_dolls_move_hero' ||
    pending.type === 'terror_recover_card' ||
    pending.type === 'desperation_pick_fortune' ||
    pending.type === 'louis_fortune_pick' ||
    pending.type === 'eudora_choose_opponent' ||
    pending.type === 'facilier_scry_fortune' ||
    pending.type === 'extravagant_pick_item' ||
    pending.type === 'olivia_defeated_choose_opponent' ||
    pending.type === 'basil_discard_item' ||
    pending.type === 'injustice_scry' ||
    pending.type === 'yzma_pick_fate_deck' ||
    pending.type === 'yzma_ferocity_defeat' ||
    pending.type === 'cruella_devilish_defeat' ||
    (pending.type === 'cruella_add_puppy_supply' && pending.source === 'cruel') ||
    pending.type === 'gothel_duplicity_defeat' ||
    pending.type === 'pete_mischief_recover' ||
    pending.type === 'pete_outrage_move' ||
    pending.type === 'mim_sporting_chance_recover' ||
    pending.type === 'gaston_remove_obstacles' ||
    pending.type === 'gaston_replace_obstacles' ||
    pending.type === 'gaston_beast_push_allies' ||
    pending.type === 'hk_cauldron_start_discard' ||
    pending.type === 'hk_only_moments_away_item' ||
    pending.type === 'hk_witches_choice' ||
    pending.type === 'hk_witches_discard' ||
    pending.type === 'hk_gurgis_happy_day' ||
    pending.type === 'hk_reunited_pick' ||
    pending.type === 'hk_doli_move_heroes' ||
    pending.type === 'lt_trap_hero_select' ||
    pending.type === 'lt_and_one_more_discard' ||
    pending.type === 'lt_jaq_discard_item' ||
    pending.type === 'lt_vicious_jokes_pick' ||
    pending.type === 'lotso_wheres_your_kid_pick' ||
    pending.type === 'syn_monologuing_discard' ||
    pending.type === 'syn_bio_probe_defeat' ||
    pending.type === 'syn_15_years_place' ||
    pending.type === 'syn_teamwork_order' ||
    pending.type === 'oogie_dice_roll' ||
    pending.type === 'oogie_making_christmastime_action' ||
    pending.type === 'oogie_bagged_him_pick' ||
    pending.type === 'oogie_bats_recover' ||
    pending.type === 'oogie_bathtub_activate' ||
    pending.type === 'oogie_trick_or_treat_steal' ||
    pending.type === 'oogie_santa_discard' ||
    pending.type === 'oogie_mayor_place_hero' ||
    pending.type === 'oogie_set_things_right' ||
    (pending.type === 'fate_choose' && pending.actorPlayerIndex !== undefined);
  if (!hasExplicitOwnerPending && activePlayer.isAi) {
    return null;
  }

  const canDismiss =
    pending.type !== 'fate_choose' &&
    pending.type !== 'condition_prompt' &&
    pending.type !== 'cowardice_pick_ally' &&
    pending.type !== 'give_them_a_scare_resolve' &&
    pending.type !== 'crown_activate_fate' &&
    pending.type !== 'poor_souls_move_heroes' &&
    pending.type !== 'hook_reveal_hero_place' &&
    pending.type !== 'malice_select_hero' &&
    pending.type !== 'tyranny_discard_three' &&
    pending.type !== 'manipulation_recover_card' &&
    pending.type !== 'gazeem_recover_item' &&
    pending.type !== 'rage_move_hero' &&
    pending.type !== 'magic_tomes_pick' &&
    pending.type !== 'vanity_scry_cards' &&
    pending.type !== 'the_cards_will_tell_resolve' &&
    pending.type !== 'sleight_of_hand_pick' &&
    pending.type !== 'louis_fortune_pick' &&
    pending.type !== 'eudora_choose_opponent' &&
    pending.type !== 'facilier_scry_fortune' &&
    pending.type !== 'terror_recover_card' &&
    pending.type !== 'desperation_pick_fortune' &&
    pending.type !== 'illusion_powder_clean' &&
    pending.type !== 'lawrence_move_prompt' &&
    pending.type !== 'voodoo_dolls_move_hero' &&
    pending.type !== 'shadow_man_escort' &&
    pending.type !== 'extravagant_pick_item' &&
    pending.type !== 'olivia_defeated_choose_opponent' &&
    pending.type !== 'basil_discard_item' &&
    pending.type !== 'felicia_play_penalty' &&
    pending.type !== 'fidgets_list_result' &&
    pending.type !== 'injustice_scry' &&
    pending.type !== 'long_live_king_pick' &&
    pending.type !== 'yzma_eavesdrop_view' &&
    pending.type !== 'yzma_after_them_result' &&
    pending.type !== 'yzma_smash_result' &&
    pending.type !== 'yzma_beauty_sleep_bonus' &&
    pending.type !== 'yzma_ferocity_defeat' &&
    !(pending.type === 'yzma_pick_fate_deck' && pending.mode === 'fate') &&
    !(pending.type === 'sorcerous_power_move' && pending.movedHeroName !== undefined) &&
    !(pending.type === 'shrink_select_heroes' && pending.mode === 'fury') &&
    !(pending.type === 'convert_guards_select' && pending.mode === 'cheshire_defeat') &&
    pending.type !== 'cruella_spotted_reveal' &&
    !(pending.type === 'cruella_capture_puppy' && pending.source === 'jasper') &&
    pending.type !== 'gothel_crown_choice' &&
    pending.type !== 'pete_air_strike_select' &&
    pending.type !== 'pete_sneaky_pete_scry' &&
    pending.type !== 'pete_bandit_extra' &&
    pending.type !== 'pete_cricket_move' &&
    pending.type !== 'mim_not_cheating_order' &&
    pending.type !== 'mim_battle_wits_discard' &&
    pending.type !== 'mim_make_rules_pick' &&
    pending.type !== 'mim_sporting_chance_recover' &&
    pending.type !== 'gaston_remove_obstacles' &&
    pending.type !== 'gaston_replace_obstacles' &&
    pending.type !== 'gaston_swoon_choice' &&
    pending.type !== 'gaston_intimidating_result' &&
    pending.type !== 'gaston_hunters_instinct' &&
    pending.type !== 'gaston_beast_push_allies' &&
    pending.type !== 'hk_cauldron_start_discard' &&
    pending.type !== 'hk_power_of_cauldron_premove' &&
    pending.type !== 'hk_show_me_cauldron_choice' &&
    pending.type !== 'hk_bargain_choice' &&
    pending.type !== 'hk_pig_keeper_choice' &&
    pending.type !== 'hk_only_moments_away_item' &&
    pending.type !== 'hk_witches_choice' &&
    pending.type !== 'hk_witches_discard' &&
    pending.type !== 'hk_gurgis_happy_day' &&
    pending.type !== 'hk_reunited_pick' &&
    pending.type !== 'hk_doli_move_heroes' &&
    pending.type !== 'lt_trap_hero_select' &&
    pending.type !== 'lt_key_activate_select' &&
    pending.type !== 'lt_invitation_peek' &&
    pending.type !== 'lt_cane_remove_slipper' &&
    pending.type !== 'lt_thief_pick' &&
    pending.type !== 'lt_never_go_back_order' &&
    pending.type !== 'lt_still_a_chance' &&
    pending.type !== 'lt_and_one_more_discard' &&
    pending.type !== 'lt_jaq_discard_item' &&
    pending.type !== 'lt_vicious_jokes_pick' &&
    pending.type !== 'lotso_bookworm_play' &&
    pending.type !== 'lotso_patrolling_pick' &&
    pending.type !== 'lotso_not_age_appropriate_pick' &&
    pending.type !== 'lotso_original_factory_dest' &&
    pending.type !== 'lotso_big_baby_place' &&
    pending.type !== 'lotso_stretch_move' &&
    pending.type !== 'lotso_wheres_your_kid_pick' &&
    pending.type !== 'syn_monologuing_discard' &&
    pending.type !== 'syn_bio_probe_defeat' &&
    pending.type !== 'syn_15_years_place' &&
    pending.type !== 'syn_teamwork_order' &&
    pending.type !== 'oogie_dice_roll' &&
    pending.type !== 'oogie_making_christmastime_action' &&
    pending.type !== 'oogie_bagged_him_pick' &&
    pending.type !== 'oogie_bats_recover' &&
    pending.type !== 'oogie_bathtub_activate' &&
    pending.type !== 'oogie_trick_or_treat_steal' &&
    pending.type !== 'oogie_santa_discard' &&
    pending.type !== 'oogie_mayor_place_hero' &&
    pending.type !== 'oogie_set_things_right';

  const wideFateModal =
    pending.type === 'fate_select_target' ||
    pending.type === 'fate_choose' ||
    pending.type === 'lt_vicious_jokes_pick';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[70] flex items-center justify-center p-2.5 sm:p-4 bg-black/75 light:bg-[#23192D]/50 light:backdrop-blur-xs"
    >
      <div
        className={`interaction-modal-shell w-full ${
          wideFateModal ? 'max-w-5xl' : 'max-w-3xl'
        } max-h-[92vh] overflow-y-auto villain-scroll rounded-xl bg-[#1A1423] border border-[#C8A253]/45 shadow-2xl shadow-black/80 p-3.5 sm:p-4 md:p-5 space-y-3`}
      >
        {/* 0. FATE — SELECT TARGET OPPONENT (3–6 PLAYER MATCHES) */}
        {pending.type === 'fate_select_target' && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Acción de Destino
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige a qué rival afectar con Destino
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Revelarás las 2 cartas superiores del mazo de Destino del villano seleccionado y jugarás 1 en su Reino.
                  {game.players.length >= 5 && (
                    <span className="text-[#D8B4FE] font-medium">
                      {' '}Regla de 5–6 jugadores: quien tenga la Ficha de Destino queda protegido hasta que otro jugador reciba Destino.
                    </span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Cancelar acción"
                className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className={`grid grid-cols-1 ${
                game.players.length >= 5 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-3'
              } gap-3`}
            >
              {game.players
                .filter((p) => p.playerIndex !== game.activePlayerIndex)
                .map((opp) => {
                  const vDef = VILLAINS[opp.villainId];
                  const prog = getObjectiveProgress(opp);
                  const heroCount = opp.locations.reduce((sum, l) => sum + l.heroes.length, 0);
                  const isProtected = isPlayerProtectedByFateToken(game, opp.playerIndex);
                  return (
                    <button
                      key={opp.playerIndex}
                      type="button"
                      disabled={isProtected}
                      data-testid={`fate-target-btn-${opp.playerIndex}`}
                      onClick={() => !isProtected && onSelectFateTarget(opp.playerIndex)}
                      className={`flex flex-col text-left rounded-lg overflow-hidden border transition-all ${
                        isProtected
                          ? 'bg-[#171222] border-[#C084FC]/45 opacity-60 cursor-not-allowed'
                          : 'bg-[#221B2E] border-[#C8A253]/35 hover:border-[#F0C45A] hover:-translate-y-0.5 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 p-2.5 bg-[#17121F] border-b border-white/10">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {vDef.portraitUrl ? (
                            <SmoothImage
                              src={vDef.portraitUrl}
                              alt={vDef.name}
                              className="w-10 h-10 rounded-md object-contain bg-[#0B0810] border border-[#C8A253]/40 shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-md flex items-center justify-center bg-[#0B0810] border border-[#C8A253]/40 shrink-0">
                              <VillainPawn villainId={vDef.id} accent={vDef.theme.accent} className="w-6 h-8" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="text-[10px] uppercase tracking-wider text-[#B6A78C]">
                              {opp.isAi ? 'Rival IA' : opp.name}
                            </div>
                            <div className="font-display text-sm font-bold text-[#FAF3E3] leading-tight">
                              {vDef.name}
                            </div>
                          </div>
                        </div>
                        {isProtected && (
                          <span
                            data-testid={`fate-target-protected-${opp.playerIndex}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#2B1D42] border border-[#C084FC]/80 text-[#E9D5FF] text-[10px] font-bold shrink-0"
                          >
                            <Shield className="w-3 h-3" />
                            Protegido
                          </span>
                        )}
                      </div>
                      <div className="p-2.5 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2 text-[#DDD3C0]">
                          <span className="shrink-0">Progreso</span>
                          <span className="font-semibold text-[#F3CA68] tabular-nums text-right leading-tight">
                            {prog.label}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[#BEB3C7]">
                          <span>Poder / Héroes</span>
                          <span className="tabular-nums">
                            {opp.power} Poder · {pluralize(heroCount, 'Héroe', 'Héroes')}
                          </span>
                        </div>
                        <FateRealmPreview targetPlayer={opp} variant="compact" />
                        <div
                          className={`pt-0.5 text-[11px] font-semibold ${
                            isProtected ? 'text-[#C084FC]' : 'text-[#F3CA68]'
                          }`}
                        >
                          {isProtected
                            ? 'Tiene la Ficha de Destino (elige a otro rival)'
                            : `Revelar Destino ${deVillano(vDef.name)} →`}
                        </div>
                      </div>
                    </button>
                  );
                })}
            </div>
          </>
        )}

        {/* 1. PLAY CARD — SELECT FROM HAND */}
        {pending.type === 'play_card_select' && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">Jugar una Carta</h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Tienes <strong className="text-[#F3CA68] tabular-nums">{activePlayer.power}</strong> de Poder disponible.
                </p>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Cancelar acción"
                className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {activePlayer.hand.map((card) => {
                const check = canPlayCard(activePlayer, card);
                const effCost = getEffectiveCardCost(activePlayer, card);
                return (
                  <div key={card.uid} className="flex flex-col gap-1">
                    <VillainCardView
                      card={card}
                      villainId={activePlayer.villainId}
                      effectiveCost={effCost}
                      affordable={activePlayer.power >= effCost}
                      dimmed={!check.ok}
                      disabled={!check.ok}
                      size="modal"
                      onClick={() => check.ok && onSelectCardToPlay(card.uid)}
                    />
                    {!check.ok && (
                      <div className="text-[10.5px] text-center text-red-300/90 leading-tight px-1">
                        {check.reason}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* 2. PLAY CARD — TARGET LOCATION */}
        {pending.type === 'play_card_target' && (() => {
          const card = activePlayer.hand.find((c) => c.uid === pending.cardUid);
          if (!card) return null;
          const effCost = getEffectiveCardCost(activePlayer, card);
          const canUseMap =
            card.type === 'item' &&
            card.effectKey !== 'never_land_map' &&
            effCost > 0 &&
            hasNeverLandMap(activePlayer);
          const mapForced = canUseMap && activePlayer.power < effCost;
          const effectiveUseMap = mapForced || (canUseMap && useMapPayment);

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige locación para {card.name}
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">{card.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setUseMapPayment(false);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {canUseMap && (
                <label className="flex items-center gap-2.5 p-3 rounded-lg bg-[#271C12] border border-[#DFB454]/60 text-xs text-[#F7E6BE] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={effectiveUseMap}
                    disabled={mapForced}
                    onChange={(e) => setUseMapPayment(e.target.checked)}
                    className="accent-[#E5B84B] w-4 h-4 shrink-0"
                  />
                  <span>
                    {mapForced
                      ? `Poder insuficiente (${activePlayer.power}/${effCost}): se descartará el Mapa de Nunca Jamás para jugar ${card.name} gratis (el Árbol del Ahorcado sigue desbloqueado).`
                      : `Descartar Mapa de Nunca Jamás en vez de pagar ${effCost} de Poder (el Árbol del Ahorcado sigue desbloqueado).`}
                  </span>
                </label>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activePlayer.locations.map((loc, idx) => {
                  const invalidHeads =
                    card.effectKey === 'off_with_heads' &&
                    !loc.heroes.some((h) => getHeroEffectiveStrength(loc, h, activePlayer) <= 4);
                  const invalidMagicLamp = card.effectKey === 'magic_lamp' && idx !== 3;
                  const invalidPeteItem =
                    (card.defId === 'pt_bank_loot' && idx !== 0) ||
                    (card.defId === 'pt_jalopy' && idx !== 1) ||
                    (card.defId === 'pt_stolen_cargo' && idx !== 2) ||
                    (card.defId === 'pt_steamboat_willie' && idx !== 3);
                  const isCurse = card.type === 'curse';
                  const blockedByMerryweather = isCurse && isLocationBlockedForCurse(loc);
                  const locCost = getEffectiveCardCostAtLocation(activePlayer, card, idx);
                  const surcharge = isCurse ? getSwordOfTruthCurseSurcharge(loc) : 0;
                  const hasRazoulDiscount =
                    card.type === 'ally' && locCost < effCost && !loc.locked;
                  const cantAffordLoc = !effectiveUseMap && activePlayer.power < locCost;
                  const hasDreamlessSleepHere =
                    card.type === 'ally' &&
                    loc.curses.some((c) => c.effectKey === 'curse_dreamless_sleep');
                  const blockedByNewVillainRule = !canNewVillainPlayCardAtLocation(
                    activePlayer,
                    card,
                    idx
                  );
                  const disabled =
                    loc.locked ||
                    invalidHeads ||
                    invalidMagicLamp ||
                    invalidPeteItem ||
                    blockedByMerryweather ||
                    blockedByNewVillainRule ||
                    cantAffordLoc;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        setUseMapPayment(false);
                        onConfirmPlayCardLocation(card.uid, idx, effectiveUseMap);
                      }}
                      className={`p-3.5 rounded-lg border text-left transition-all ${
                        disabled
                          ? 'bg-[#14101A] border-white/10 opacity-45 cursor-not-allowed'
                          : 'bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] hover:bg-[#2C223B] cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#FAF2E1]">
                          {loc.name}
                        </span>
                        {((isCurse && !blockedByMerryweather) || hasRazoulDiscount) && (
                          <span
                            className={`text-[10.5px] font-mono font-bold tabular-nums px-1.5 py-0.5 rounded ${
                              surcharge > 0
                                ? 'bg-[#0C2538] text-[#7DD3FC] border border-[#38BDF8]/50'
                                : hasRazoulDiscount
                                  ? 'bg-[#173626] text-[#86EFAC] border border-[#4ADE80]/50'
                                  : 'bg-black/35 text-[#F3CA68]'
                            }`}
                          >
                            {locCost} Poder
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#B4A7BF] mt-1">
                        Héroes: {loc.heroes.length} · Aliados:{' '}
                        {loc.allies.filter((a) => !a.isWicket).length}
                        {activePlayer.villainId === 'queen_of_hearts'
                          ? ` · Arcos: ${loc.allies.filter((a) => a.isWicket).length}`
                          : ''}{' '}
                        · Objetos: {loc.items.length}
                      </div>
                      {loc.locked && (
                        <div className="text-[11px] text-amber-300 mt-1">Locación bloqueada</div>
                      )}
                      {invalidMagicLamp && !loc.locked && (
                        <div className="text-[11px] text-red-300 mt-1">
                          Solo puede jugarse en la Cueva de las Maravillas
                        </div>
                      )}
                      {invalidPeteItem && !loc.locked && (
                        <div className="text-[11px] text-red-300 mt-1">
                          Solo puede jugarse en su locación designada
                        </div>
                      )}
                      {hasRazoulDiscount && (
                        <div className="text-[11px] text-[#86EFAC] mt-1">
                          Razoul: -1 coste de Aliado aquí
                        </div>
                      )}
                      {blockedByMerryweather && !loc.locked && (
                        <div className="text-[11px] text-red-300 mt-1">
                          Primavera impide jugar Maldiciones aquí
                        </div>
                      )}
                      {surcharge > 0 && !blockedByMerryweather && !loc.locked && (
                        <div
                          className={`text-[11px] mt-1 ${
                            cantAffordLoc ? 'text-red-300' : 'text-sky-300'
                          }`}
                        >
                          Espada de la Verdad (+{surcharge} coste)
                          {cantAffordLoc ? ` — necesitas ${locCost} Poder` : ''}
                        </div>
                      )}
                      {hasDreamlessSleepHere && !loc.locked && (
                        <div className="text-[11px] text-amber-300 mt-1">
                          Aviso: jugar un Aliado aquí descartará Sueño sin Ensueños
                        </div>
                      )}
                      {invalidHeads && !loc.locked && (
                        <div className="text-[11px] text-red-300 mt-1">
                          Sin Héroes con Fuerza 4 o menos
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 2B. ATTACH ITEM TO ALLY (Bow and Arrows / Golden Arrow / Spear / Cutlass) */}
        {pending.type === 'play_card_attach_ally' && (() => {
          const card = activePlayer.hand.find((c) => c.uid === pending.cardUid);
          if (!card) return null;
          const effCost = getEffectiveCardCost(activePlayer, card);
          const canUseMap =
            card.type === 'item' &&
            card.effectKey !== 'never_land_map' &&
            effCost > 0 &&
            hasNeverLandMap(activePlayer);
          const mapForced = canUseMap && activePlayer.power < effCost;
          const effectiveUseMap = mapForced || (canUseMap && useMapPayment);

          const allAllies: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            defId: string;
            name: string;
            str: number;
          }> = [];
          activePlayer.locations.forEach((loc, locIdx) => {
            loc.allies.forEach((a) => {
              if (a.isWicket) return;
              allAllies.push({
                locIdx,
                locName: loc.name,
                uid: a.uid,
                defId: a.defId,
                name: a.name,
                str: a.strength ?? 1,
              });
            });
          });

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Vincular {card.name} a un Aliado
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">{card.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setUseMapPayment(false);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {canUseMap && (
                <label className="flex items-center gap-2.5 p-3 rounded-lg bg-[#271C12] border border-[#DFB454]/60 text-xs text-[#F7E6BE] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={effectiveUseMap}
                    disabled={mapForced}
                    onChange={(e) => setUseMapPayment(e.target.checked)}
                    className="accent-[#E5B84B] w-4 h-4 shrink-0"
                  />
                  <span>
                    {mapForced
                      ? `Poder insuficiente (${activePlayer.power}/${effCost}): se descartará el Mapa de Nunca Jamás para jugar ${card.name} gratis.`
                      : `Descartar Mapa de Nunca Jamás en vez de pagar ${effCost} de Poder.`}
                  </span>
                </label>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {allAllies.map((a) => {
                  const thumb = ASSETS.fullCardImages[a.defId];
                  return (
                    <button
                      key={a.uid}
                      type="button"
                      onClick={() => {
                        setUseMapPayment(false);
                        onConfirmAttachItemToAlly(card.uid, a.locIdx, a.uid, effectiveUseMap);
                      }}
                      className="p-3 rounded-lg border text-left bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] hover:bg-[#2C223B] cursor-pointer transition-all flex items-center gap-2.5"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={a.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover border border-[#C8A253]/50 shrink-0 shadow"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#FAF2E1] truncate">
                            {a.name}
                          </span>
                          <span className="text-xs font-bold text-[#F3CA68] tabular-nums shrink-0">
                            Fuerza {a.str}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#B4A7BF] mt-0.5">En {a.locName}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 2C. IMPRISON — SELECT HERO TO MOVE TO THE JAIL */}
        {pending.type === 'imprison_select_hero' && (() => {
          const card = activePlayer.hand.find((c) => c.uid === pending.cardUid);
          if (!card) return null;
          const candidates: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            defId: string;
            name: string;
            str: number;
            noJail: boolean;
          }> = [];
          activePlayer.locations.forEach((loc, locIdx) => {
            if (locIdx === 3) return;
            loc.heroes.forEach((h) =>
              candidates.push({
                locIdx,
                locName: loc.name,
                uid: h.uid,
                defId: h.defId,
                name: h.name,
                str: getHeroEffectiveStrength(loc, h, activePlayer),
                noJail: h.effectKey === 'no_jail',
              })
            );
          });

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Encarcelar — Elige un Héroe
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Traslada un Héroe directamente a La Cárcel (donde no cubre ninguna acción).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {candidates.map((h) => {
                  const thumb = ASSETS.fullCardImages[h.defId];
                  return (
                    <button
                      key={h.uid}
                      type="button"
                      disabled={h.noJail}
                      onClick={() => onConfirmImprisonHero(card.uid, h.locIdx, h.uid)}
                      className={`p-3 rounded-lg border text-left transition-all flex items-center gap-3 ${
                        h.noJail
                          ? 'bg-[#14101A] border-white/10 opacity-45 cursor-not-allowed'
                          : 'bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D] hover:bg-[#FAF1DC] cursor-pointer'
                      }`}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={h.name}
                          referrerPolicy="no-referrer"
                          className="w-11 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0 shadow"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold truncate">{h.name}</span>
                          <span className="text-xs font-bold tabular-nums shrink-0">Fuerza {h.str}</span>
                        </div>
                        <div className={`text-[11px] mt-0.5 ${h.noJail ? 'text-red-300' : 'text-[#544330]'}`}>
                          {h.noJail ? 'Lady Kluck no puede ir a La Cárcel' : `Actualmente en ${h.locName}`}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 2D. SET A TRAP — OPTIONAL MOVE ALLY ANYWHERE THEN VANQUISH */}
        {pending.type === 'set_trap_move_ally' && (() => {
          const pieces: Array<{ locIdx: number; locName: string; uid: string; name: string }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            loc.allies.forEach((a) =>
              pieces.push({ locIdx: idx, locName: loc.name, uid: a.uid, name: a.name })
            );
          });
          const activePiece = moveSource ?? pieces[0];

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Poner una Trampa
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Paso 1 (opcional): Puedes mover un Aliado a cualquier locación. Luego realizarás
                    una acción de Vencer.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {pieces.length > 0 && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pieces.map((p) => {
                      const sel = activePiece?.uid === p.uid;
                      return (
                        <button
                          key={p.uid}
                          type="button"
                          onClick={() => setMoveSource({ locIdx: p.locIdx, uid: p.uid, name: p.name })}
                          className={`p-3 rounded-lg border text-left cursor-pointer ${
                            sel
                              ? 'bg-[#2C223B] border-[#F0C45A]'
                              : 'bg-[#20192A] border-white/12 hover:border-[#C8A253]/50'
                          }`}
                        >
                          <div className="text-xs font-bold text-[#FAF2E1]">{p.name}</div>
                          <div className="text-[11px] text-[#A89BB4]">En {p.locName}</div>
                        </button>
                      );
                    })}
                  </div>

                  {activePiece && (
                    <div className="pt-2 border-t border-white/10 space-y-2">
                      <div className="text-xs font-semibold text-[#E8D5AE]">
                        Mover a {activePiece.name} a cualquier locación:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activePlayer.locations.map((loc, destIdx) => {
                          if (destIdx === activePiece.locIdx || loc.locked) return null;
                          return (
                            <button
                              key={loc.id}
                              type="button"
                              onClick={() => {
                                setMoveSource(null);
                                onConfirmSetTrapMove({
                                  fromLocationIndex: activePiece.locIdx,
                                  allyUid: activePiece.uid,
                                  toLocationIndex: destIdx,
                                });
                              }}
                              className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                            >
                              {loc.name} {loc.heroes.length > 0 ? `(${loc.heroes.length} Héroe)` : ''}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMoveSource(null);
                    onConfirmSetTrapMove(null);
                  }}
                  className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#2B223A] border border-[#C8A253]/50 text-[#F5E4BE] hover:bg-[#372B4A] cursor-pointer"
                >
                  No mover Aliado (ir directo a Vencer)
                </button>
              </div>
            </>
          );
        })()}

        {/* 2E. SHERIFF OF NOTTINGHAM PRE-MOVE */}
        {pending.type === 'sheriff_premove' && (() => {
          const sheriffLocIdx = activePlayer.locations.findIndex((l) =>
            l.allies.some((a) => a.effectKey === 'sheriff_premove')
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Sheriff de Nottingham — Movimiento Previo
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Antes de mover al Príncipe Juan, puedes mover al Sheriff a cualquier otra
                    locación. Si hay Héroes allí, ganas +1 Poder.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activePlayer.locations.map((loc, idx) => {
                  const disabled = loc.locked || idx === sheriffLocIdx;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => onConfirmSheriffPreMove(idx)}
                      className={`p-3.5 rounded-lg border text-left transition-all ${
                        disabled
                          ? 'bg-[#14101A] border-white/10 opacity-45 cursor-not-allowed'
                          : 'bg-[#231B2E] border-[#C8A253]/50 hover:border-[#F0C45A] hover:bg-[#2F243F] cursor-pointer'
                      }`}
                    >
                      <div className="font-display text-sm font-bold text-[#FAF2E1]">{loc.name}</div>
                      <div className="text-[11px] mt-1 text-[#D7B978]">
                        {idx === sheriffLocIdx
                          ? 'El Sheriff ya está aquí'
                          : loc.heroes.length > 0
                            ? `${pluralize(loc.heroes.length, 'Héroe', 'Héroes')} aquí → ¡Ganas +1 Poder!`
                            : 'Sin Héroes aquí'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 2E-B. RAVEN PRE-MOVE (Maleficent — move Raven before moving Villain) */}
        {pending.type === 'raven_premove' && (() => {
          const ravenLocIdx = activePlayer.locations.findIndex((l) =>
            l.allies.some((a) => a.effectKey === 'raven_premove')
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    El Cuervo — Acción Previa
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Antes de mover a Maléfica, mueve al Cuervo a cualquier otra locación y realiza
                    1 acción disponible allí (excepto Destino).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activePlayer.locations.map((loc, idx) => {
                  const disabled = loc.locked || idx === ravenLocIdx;
                  const ravenActions = getRavenAvailableActions(activePlayer, idx);
                  const actionSummary =
                    ravenActions.length > 0
                      ? ravenActions
                          .map((s) =>
                            s.type === 'gain_power'
                              ? `+${s.amount ?? 1} Poder`
                              : ACTION_META[s.type].shortLabel
                          )
                          .join(' · ')
                      : 'Sin acciones descubiertas (sin Destino)';
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => onConfirmRavenMove(idx)}
                      className={`p-3.5 rounded-lg border text-left transition-all ${
                        disabled
                          ? 'bg-[#14101A] border-white/10 opacity-45 cursor-not-allowed'
                          : 'bg-[#231B2E] border-[#34D399]/50 hover:border-[#6EE7B7] hover:bg-[#1D2D27] cursor-pointer'
                      }`}
                    >
                      <div className="font-display text-sm font-bold text-[#FAF2E1]">{loc.name}</div>
                      <div className="text-[11px] mt-1 text-[#A7F3D0]">
                        {idx === ravenLocIdx ? 'El Cuervo ya está aquí' : actionSummary}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 2E-C. RAVEN CHOOSE ACTION (Maleficent — pick 1 uncovered non-Fate action at Raven's new location) */}
        {pending.type === 'raven_choose_action' && (() => {
          const ravenLoc = activePlayer.locations[pending.locationIndex];
          const availableSlots = getRavenAvailableActions(activePlayer, pending.locationIndex);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    El Cuervo en {ravenLoc?.name} — Elige 1 Acción
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Realiza una acción descubierta en la nueva locación del Cuervo (no puede ser
                    una acción de Destino).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {availableSlots.map((slot) => {
                  const meta = ACTION_META[slot.type];
                  const usable = isRavenActionUsable(activePlayer, slot);
                  const title =
                    slot.type === 'gain_power' ? `Ganar +${slot.amount ?? 1} Poder` : meta.label;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={!usable}
                      onClick={() => onConfirmRavenAction(slot.id)}
                      className={`p-3.5 rounded-lg border text-left transition-all ${
                        !usable
                          ? 'bg-[#14101A] border-white/10 opacity-45 cursor-not-allowed'
                          : 'bg-[#1A2B24] border-[#34D399]/60 hover:border-[#6EE7B7] hover:bg-[#223930] cursor-pointer'
                      }`}
                    >
                      <div className="font-display text-sm font-bold text-[#ECFDF5]">{title}</div>
                      <div className="text-[11px] text-[#A7F3D0] mt-0.5">{meta.description}</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={onSkipRavenAction}
                  className="px-4 py-2 rounded-md text-xs font-semibold text-[#D6CBB8] bg-[#241C30] border border-white/15 hover:border-white/40 cursor-pointer"
                >
                  Omitir acción del Cuervo
                </button>
              </div>
            </>
          );
        })()}

        {/* 2E-D. DRAGON FORM — DEFEAT HERO <= 3 (Maleficent) */}
        {pending.type === 'dragon_form_select_hero' && (() => {
          const validHeroes: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            defId: string;
            name: string;
            str: number;
          }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            loc.heroes.forEach((h) => {
              if (!canTargetHeroForVanquish(activePlayer, h)) return;
              const str = getHeroEffectiveStrength(loc, h, activePlayer);
              if (str <= 3) {
                validHeroes.push({
                  locIdx: idx,
                  locName: loc.name,
                  uid: h.uid,
                  defId: h.defId,
                  name: h.name,
                  str,
                });
              }
            });
          });

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Forma de Dragón — Derrotar Héroe (Fuerza 3 o menos)
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige un Héroe con Fuerza 3 o menos para derrotarlo. Además, si un oponente te
                    hace Destino antes de tu próximo turno, ganarás 3 de Poder.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {validHeroes.map((h) => {
                  const thumb = ASSETS.fullCardImages[h.defId];
                  return (
                    <button
                      key={h.uid}
                      type="button"
                      onClick={() => onConfirmDragonForm(h.locIdx, h.uid)}
                      className="p-2.5 rounded-lg border text-left bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D] hover:bg-[#FAF1DC] cursor-pointer flex items-center gap-2.5"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={h.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0 shadow"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold truncate">{h.name}</span>
                          <span className="text-xs font-bold tabular-nums shrink-0">
                            Fuerza {h.str}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#554430] mt-0.5">En {h.locName}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onConfirmDragonForm(null, null)}
                  className="px-4 py-2 rounded-md text-xs font-semibold text-[#D6CBB8] bg-[#241C30] border border-white/15 hover:border-[#34D399]/60 cursor-pointer"
                >
                  Jugar solo por la protección (+3 Poder si recibes Destino)
                </button>
              </div>
            </>
          );
        })()}

        {/* 2E-E. MALICE CONDITION — DEFEAT HERO <= 4 (Maleficent) */}
        {pending.type === 'malice_select_hero' && (() => {
          const condOwner = game.players[pending.playerIndex];
          const validHeroes: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            defId: string;
            name: string;
            str: number;
          }> = [];
          condOwner.locations.forEach((loc, idx) => {
            loc.heroes.forEach((h) => {
              if (!canTargetHeroForVanquish(condOwner, h)) return;
              const str = getHeroEffectiveStrength(loc, h, condOwner);
              if (str <= 4) {
                validHeroes.push({
                  locIdx: idx,
                  locName: loc.name,
                  uid: h.uid,
                  defId: h.defId,
                  name: h.name,
                  str,
                });
              }
            });
          });

          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#6EE7B7]">
                  Condición: Malicia
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige un Héroe con Fuerza 4 o menos para derrotar
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {validHeroes.map((h) => {
                  const thumb = ASSETS.fullCardImages[h.defId];
                  return (
                    <button
                      key={h.uid}
                      type="button"
                      onClick={() => onConfirmMaliceDefeatHero(h.locIdx, h.uid)}
                      className="p-2.5 rounded-lg border text-left bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D] hover:bg-[#FAF1DC] cursor-pointer flex items-center gap-2.5"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={h.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0 shadow"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold truncate">{h.name}</span>
                          <span className="text-xs font-bold tabular-nums shrink-0">
                            Fuerza {h.str}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#554430] mt-0.5">En {h.locName}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 2E-F. TYRANNY / ARROGANCE CONDITION — DISCARD 3 CARDS AFTER DRAWING 3 */}
        {pending.type === 'tyranny_discard_three' && (() => {
          const condOwner = game.players[pending.playerIndex];
          const sourceLabel = pending.sourceLabel ?? 'Tiranía';
          const validSelected = tyrannyDiscardUids.filter((uid) =>
            condOwner.hand.some((c) => c.uid === uid)
          );
          const needCount = Math.min(3, condOwner.hand.length);
          const ready = validSelected.length === needCount;

          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#6EE7B7]">
                  Condición: {sourceLabel}
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Descarta {pluralize(needCount, 'carta', 'cartas')} de tu mano ({validSelected.length}/{needCount})
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Robaste 3 cartas gracias a {sourceLabel}. Ahora elige exactamente{' '}
                  {pluralize(needCount, 'carta', 'cartas')} para descartar.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {condOwner.hand.map((card) => {
                  const selected = validSelected.includes(card.uid);
                  return (
                    <VillainCardView
                      key={card.uid}
                      card={card}
                      villainId={condOwner.villainId}
                      highlighted={selected}
                      size="modal"
                      onClick={() => {
                        setTyrannyDiscardUids((prev) => {
                          const cleaned = prev.filter((id) =>
                            condOwner.hand.some((c) => c.uid === id)
                          );
                          if (cleaned.includes(card.uid)) {
                            return cleaned.filter((id) => id !== card.uid);
                          }
                          if (cleaned.length >= needCount) return cleaned;
                          return [...cleaned, card.uid];
                        });
                      }}
                    />
                  );
                })}
              </div>

              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  disabled={!ready}
                  onClick={() => {
                    const chosen = [...validSelected];
                    setTyrannyDiscardUids([]);
                    onConfirmTyrannyDiscard(chosen);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#34D399] hover:bg-[#6EE7B7] disabled:opacity-45 text-[#091D15] cursor-pointer disabled:cursor-not-allowed"
                >
                  Confirmar descarte ({validSelected.length}/{needCount})
                </button>
              </div>
            </>
          );
        })()}

        {/* 2F. CONDITION PROMPT (Greed / Cowardice / Judgment / Fury / Cunning / Obsession / Malice / Tyranny) */}
        {pending.type === 'condition_prompt' && (() => {
          const condOwner = game.players[pending.playerIndex];
          const condCard = condOwner.hand.find((c) => c.uid === pending.cardUid);
          if (!condCard) return null;
          const promptDesc = isNewVillainConditionKind(pending.conditionKind)
            ? NEW_VILLAIN_CONDITION_PROMPT_DESC[pending.conditionKind]
            : pending.conditionKind === 'greed'
              ? 'Tu oponente tiene 6 o más de Poder. Puedes jugar Codicia ahora para ganar 3 de Poder.'
              : pending.conditionKind === 'cowardice'
                ? 'Tu oponente tiene al menos 3 Aliados en juego. Puedes jugar Cobardía para jugar un Aliado gratis.'
                : pending.conditionKind === 'cunning'
                  ? 'Tu oponente tiene al menos 3 Aliados en su Reino. Puedes jugar Astucia para jugar un Aliado gratis.'
                  : pending.conditionKind === 'obsession'
                    ? 'Tu oponente derrotó a un Héroe con Fuerza 4 o más. Puedes jugar Obsesión para revelar cartas de tu mazo de Destino hasta hallar un Héroe y jugarlo o descartarlo.'
                    : pending.conditionKind === 'judgment'
                      ? 'Tu oponente tiene 3 o más Aliados en su Reino. Puedes jugar Juicio ahora para ganar 3 de Poder.'
                      : pending.conditionKind === 'malice'
                        ? 'Tu oponente derrotó a un Héroe con Fuerza 4 o más. Puedes jugar Malicia para derrotar a un Héroe en tu Reino con Fuerza 4 o menos.'
                        : pending.conditionKind === 'tyranny'
                          ? 'Tu oponente tiene al menos 3 Aliados en su Reino. Puedes jugar Tiranía para robar 3 cartas y luego descartar 3.'
                          : pending.conditionKind === 'manipulation'
                            ? 'Tu oponente jugó una carta con coste 3 o más. Puedes jugar Manipulación para tomar cualquier carta de tu pila de descartes y ponerla en tu mano.'
                            : pending.conditionKind === 'deception'
                              ? 'Tu oponente tiene 6 o más de Poder. Puedes jugar Engaño para revelar las 2 cartas superiores de su mazo de Destino y jugar 1 en su Reino.'
                              : pending.conditionKind === 'arrogance'
                                ? 'Tu oponente derrotó a un Héroe con Fuerza 4 o más. Puedes jugar Arrogancia para robar 3 cartas y luego descartar 3.'
                                : pending.conditionKind === 'trickery'
                                  ? 'Tu oponente tiene 3 o más Aliados en su Reino. Puedes jugar Engaño para revelar las 2 cartas superiores de su mazo de Destino y jugar 1 en su Reino.'
                                  : pending.conditionKind === 'ruthless'
                                    ? 'Tu oponente tiene 6 o más de Poder. Puedes jugar Despiadado para jugar un Aliado o Titán gratis.'
                                    : pending.conditionKind === 'rage'
                                      ? 'Tu oponente derrotó a un Héroe con Fuerza 3 o más. Puedes jugar Furia para mover un Héroe de tu Reino a cualquier locación.'
                                      : pending.conditionKind === 'vanity'
                                        ? 'Tu oponente tiene 2 o más Objetos en su Reino. Puedes jugar Vanidad para mirar las 3 cartas superiores de tu mazo y descartar las que desees.'
                                          : pending.conditionKind === 'jealousy'
                                            ? 'Tu oponente ganó 3 o más de Poder. Puedes jugar Celos ahora para ganar 2 de Veneno.'
                                            : pending.conditionKind === 'terror'
                                              ? 'Tu oponente derrotó a un Héroe con Fuerza 3 o más. Puedes jugar Terror para recuperar un Aliado o Efecto de tu pila de descartes.'
                                              : pending.conditionKind === 'desperation'
                                                ? 'Tu oponente descartó 2 o más cartas. Puedes jugar Desesperación para mirar tu Pila de Fortuna y llevarte 1 carta a tu mano.'
                                                : pending.conditionKind === 'devious'
                                                  ? 'Tu oponente intenta jugarte una carta de Destino. Puedes jugar Retorcido para que solo revele y juegue 1 carta en lugar de 2.'
                                                  : pending.conditionKind === 'extravagant'
                                                    ? 'Tu oponente ganó 3 o más de Poder. Puedes jugar Extravagante para recuperar un Objeto de tu pila de descartes a tu mano.'
                                                    : pending.conditionKind === 'pride'
                                                      ? 'Tu oponente descartó 2 o más cartas en su turno. Puedes jugar Soberbia ahora para ganar 3 de Poder.'
                                                      : pending.conditionKind === 'injustice'
                                                        ? 'Tu oponente intenta jugarte una carta de Destino. Puedes jugar Injusticia para mirar las 2 cartas superiores de tu mazo de Destino y descartar o devolver cada una.'
                                                        : pending.conditionKind === 'ferocity'
                                                          ? 'Tu oponente derrotó a un Héroe con Fuerza 3 o más. Puedes jugar Ferocidad para derrotar a un Héroe en tu Reino con Fuerza 3 o menos.'
                                                          : pending.conditionKind === 'superiority'
                                                            ? 'Tu oponente intenta jugarte una carta de Destino. Puedes jugar Superioridad para elegir tú qué mazo de Destino debe usar.'
                                                            : pending.conditionKind === 'cruel'
                                                              ? 'Tu oponente movió un Aliado o un Objeto. Puedes jugar Cruel para añadir una ficha de Cachorro del Suministro a su locación.'
                                                              : pending.conditionKind === 'devilish'
                                                                ? 'Tu oponente derrotó a un Héroe con Fuerza 3 o más. Puedes jugar Diabólica para derrotar a un Héroe en tu Reino con Fuerza 3 o menos.'
                                                                : pending.conditionKind === 'egomania'
                                                                  ? 'Tu oponente movió un Aliado o un Objeto. Puedes jugar Egomanía para mover a Rapunzel a La Torre de Rapunzel.'
                                                                  : pending.conditionKind === 'duplicity'
                                                                    ? 'Tu oponente derrotó a un Héroe con Fuerza 3 o más. Puedes jugar Duplicidad para derrotar a un Héroe en tu Reino con Fuerza 3 o menos.'
                                                                    : pending.conditionKind === 'mischief'
                                                                      ? 'Tu oponente ganó 3 o más de Poder en su turno. Puedes jugar Travesura para recuperar una carta de tu pila de descartes a tu mano.'
                                                                      : pending.conditionKind === 'outrage'
                                                                        ? 'Tu oponente derrotó a un Héroe. Puedes jugar Indignación para mover a Pedro a cualquier locación.'
                                                                        : pending.conditionKind === 'mim_as_big_as_house'
                                                                          ? 'Tu oponente ganó 2 o más de Poder. Puedes jugar Grande Como una Casa ahora para ganar 2 de Poder.'
                                                                          : pending.conditionKind === 'mim_sporting_chance'
                                                                            ? 'Tu oponente realizó una acción de Vencer. Puedes jugar Una Oportunidad Justa para recuperar cualquier carta de tu pila de descartes a tu mano.'
                                                                            : pending.conditionKind === 'beautiful_as_me'
                                                                              ? 'Tu oponente realizó 4 o más acciones en su turno. Puedes jugar Tan Hermoso Como Yo para retirar 1 Obstáculo de tu Reino.'
                                                                              : pending.conditionKind === 'only_moments_away'
                                                                                ? 'Tu oponente jugó un Objeto. Puedes jugar A Unos Momentos de la Victoria para jugar un Objeto de tu mano gratis (coste 0).'
                                                                                : pending.conditionKind === 'lotso_something_snapped'
                                                                                  ? 'Tu oponente descartó cartas en su turno. Puedes jugar Algo se Rompió para ganar 2 de Poder.'
                                                                                  : pending.conditionKind === 'lotso_smells_strawberries'
                                                                                    ? 'Tu oponente realizó una acción de Destino. Puedes jugar Huele a Fresas para robar 2 cartas.'
                                                                                    : pending.conditionKind === 'lotso_wheres_your_kid'
                                                                                      ? 'Tu oponente derrotó a un Héroe con Fuerza 2 o más. Puedes jugar ¿Dónde Está Tu Niño Ahora? para colocar 2 fichas de -1 Fuerza en un Héroe.'
                                                                                      : pending.conditionKind === 'syn_bio_probe'
                                                                                        ? 'Tu oponente derrotó a un Héroe. Puedes jugar Biosonda para derrotar a un Héroe en tu Reino con igual o menor Fuerza.'
                                                                                        : pending.conditionKind === 'syn_15_years_later'
                                                                                          ? 'Tu oponente ganó Poder en su turno. Puedes jugar 15 Años Después para revelar un Héroe del mazo de Destino y jugarlo con -2 de Fuerza.'
                                                                                          : pending.conditionKind === 'syn_not_a_sidekick'
                                                                                            ? 'Tu oponente descartó cartas de su mano. Puedes jugar No Soy un Compinche para robar la misma cantidad de cartas.'
                                                                                            : pending.conditionKind === 'syn_whos_super_now'
                                                                                              ? 'Tu oponente tiene 2 o más Aliados en juego. Puedes jugar ¿Quién es Súper Ahora? para ganar Poder igual al total de cartas que hay en la fila de Aliados en su locación con más Aliados.'
                                                                                              : pending.conditionKind === 'oogie_trick_or_treat'
                                                                                                ? 'Tu oponente ganó Poder en su turno. Puedes jugar Truco o Trato y tirar 2 dados: con 8 o más ganas ese mismo Poder; con 7 o menos tomas 1 de Poder de cualquier jugador.'
                                                                                                : pending.conditionKind === 'oogie_santa_bring'
                                                                                                  ? 'Tu oponente robó 2 o más cartas en su turno. Puedes jugar ¿Qué Te Trajo Santa? para descartar tantas cartas como quieras de tu mano y robar 2.'
                                                                                                  : 'Tu oponente derrotó a un Héroe con Fuerza 4 o más. Puedes jugar Furia para Encoger hasta a 2 Héroes en tu Reino.';

          return (
            <>
              <div className="text-center space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  ¡Condición Cumplida en el Turno Rival!
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">{condCard.name}</h2>
                <p className="text-xs text-[#BEB3C7]">{promptDesc}</p>
              </div>

              <div className="max-w-[230px] mx-auto">
                <VillainCardView
                  card={condCard}
                  villainId={condOwner.villainId}
                  size="modal"
                />
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onConfirmConditionPrompt(false)}
                  className="px-4 py-2.5 rounded-md text-xs font-semibold text-[#D6CBB8] bg-[#241C30] border border-white/15 hover:border-white/40 cursor-pointer"
                >
                  Omitir
                </button>
                <button
                  type="button"
                  onClick={() => onConfirmConditionPrompt(true)}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                >
                  Jugar {condCard.name}
                </button>
              </div>
            </>
          );
        })()}

        {/* 2G. COWARDICE / CUNNING / RUTHLESS — PICK ALLY OR TITAN TO PLAY FOR FREE */}
        {pending.type === 'cowardice_pick_ally' && (() => {
          const condOwner = game.players[pending.playerIndex];
          const allowTitans = pending.conditionKind === 'ruthless';
          const alliesInHand = condOwner.hand.filter(
            (c) => c.type === 'ally' || (allowTitans && c.type === 'titan')
          );
          const pickedUid =
            cowardiceAllyUid && alliesInHand.some((a) => a.uid === cowardiceAllyUid)
              ? cowardiceAllyUid
              : alliesInHand[0]?.uid;
          const pickedCard = alliesInHand.find((a) => a.uid === pickedUid);
          const isPickedTitan = pickedCard?.type === 'titan';
          const condTitle =
            pending.conditionKind === 'cunning'
              ? 'Astucia — Juega un Aliado Gratis'
              : pending.conditionKind === 'ruthless'
                ? 'Sin Piedad — Juega un Aliado o Titán Gratis'
                : 'Cobardía — Juega un Aliado Gratis';

          return (
            <>
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">{condTitle}</h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  {allowTitans
                    ? 'Elige qué Aliado o Titán de tu mano jugar gratis (los Titanes siempre entran en El Inframundo).'
                    : 'Elige qué Aliado de tu mano quieres jugar sin coste y en qué locación colocarlo.'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {alliesInHand.map((ally) => (
                  <VillainCardView
                    key={ally.uid}
                    card={ally}
                    villainId={condOwner.villainId}
                    highlighted={ally.uid === pickedUid}
                    size="modal"
                    onClick={() => setCowardiceAllyUid(ally.uid)}
                  />
                ))}
              </div>

              {pickedUid && (
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Colocar {isPickedTitan ? 'Titán' : 'Aliado'} gratis en:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {condOwner.locations.map((loc, idx) => {
                      if (loc.locked) return null;
                      if (isPickedTitan && idx !== 0) return null;
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => {
                            setCowardiceAllyUid(null);
                            onConfirmCowardiceAlly(pickedUid, idx);
                          }}
                          className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                        >
                          {loc.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 2H. CONVERT CARD GUARDS TO WICKETS (By Order of the Queen / Cheshire Cat defeat) */}
        {pending.type === 'convert_guards_select' && (() => {
          const owner = game.players[pending.playerIndex];
          const convertible = getConvertibleCardGuards(owner);
          const validSelected = selectedGuardUids.filter((id) =>
            convertible.some((g) => g.ally.uid === id)
          );
          const canConfirm =
            pending.mode === 'cheshire_defeat'
              ? true
              : validSelected.length >= 1 && validSelected.length <= pending.maxCount;

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    {pending.mode === 'by_order'
                      ? 'Por Orden de la Reina — Convertir Guardias en Arcos'
                      : 'Gato de Cheshire derrotado — Convertir en Arcos'}
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige hasta <strong className="text-[#F3CA68]">{pending.maxCount}</strong>{' '}
                    Guardias de Cartas para convertirlos en Arcos de Croquet (los guardias junto a
                    Dodo no pueden convertirse).
                  </p>
                </div>
                {pending.mode === 'by_order' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGuardUids([]);
                      onCancel();
                    }}
                    aria-label="Cancelar"
                    className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {convertible.map(({ locName, ally }) => {
                  const checked = validSelected.includes(ally.uid);
                  const thumb = ASSETS.fullCardImages[ally.defId];
                  const atLimit = !checked && validSelected.length >= pending.maxCount;
                  return (
                    <button
                      key={ally.uid}
                      type="button"
                      disabled={atLimit}
                      onClick={() =>
                        setSelectedGuardUids((prev) =>
                          prev.includes(ally.uid)
                            ? prev.filter((id) => id !== ally.uid)
                            : [...prev.filter((id) => convertible.some((g) => g.ally.uid === id)), ally.uid].slice(
                                0,
                                pending.maxCount
                              )
                        )
                      }
                      className={`p-3 rounded-lg border text-left flex items-center gap-3 transition-all ${
                        checked
                          ? 'bg-[#3A1624] border-[#F0C45A] text-white cursor-pointer'
                          : atLimit
                            ? 'bg-[#17121E] border-white/10 opacity-45 cursor-not-allowed'
                            : 'bg-[#231B2E] border-white/15 hover:border-[#C8A253]/60 cursor-pointer'
                      }`}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={ally.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover border border-[#C8A253]/50 shrink-0 shadow"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="font-display text-xs font-bold text-[#FAF2E1] truncate">
                          {ally.name}
                        </div>
                        <div className="text-[11px] text-[#B4A7BF]">
                          En {locName} · Fuerza {ally.strength ?? 1}
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                          checked
                            ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                            : 'border-white/25'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
                {pending.mode === 'by_order' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGuardUids([]);
                      onCancel();
                    }}
                    className="px-4 py-2 rounded-md text-xs text-[#C8BEA9] hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
                <button
                  type="button"
                  disabled={!canConfirm}
                  onClick={() => {
                    const list = [...validSelected];
                    setSelectedGuardUids([]);
                    onConfirmConvertGuards(list);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] disabled:opacity-40 cursor-pointer"
                >
                  {validSelected.length === 0 && pending.mode === 'cheshire_defeat'
                    ? 'Omitir conversión'
                    : `Convertir en Arcos (${validSelected.length}/${pending.maxCount})`}
                </button>
              </div>
            </>
          );
        })()}

        {/* 2I. SHRINK HEROES (Makes You Smaller / Fury) */}
        {pending.type === 'shrink_select_heroes' && (() => {
          const owner = game.players[pending.playerIndex];
          const allHeroes: Array<{
            locName: string;
            uid: string;
            defId: string;
            name: string;
            effStr: number;
            sizeState: 'normal' | 'shrunk' | 'enlarged';
            eligible: boolean;
            isDormouse: boolean;
          }> = [];
          owner.locations.forEach((loc) => {
            loc.heroes.forEach((h) => {
              allHeroes.push({
                locName: loc.name,
                uid: h.uid,
                defId: h.defId,
                name: h.name,
                effStr: getHeroEffectiveStrength(loc, h, owner),
                sizeState: h.sizeState ?? 'normal',
                eligible:
                  pending.mode === 'fury' ? canFuryShrinkHero(h) : canShrinkOrNormalizeHero(h),
                isDormouse: h.effectKey === 'immune_shrink',
              });
            });
          });
          const validSelected = selectedShrinkUids.filter((id) =>
            allHeroes.some((h) => h.uid === id && h.eligible)
          );
          const canConfirm = validSelected.length >= 1 && validSelected.length <= pending.maxCount;

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    {pending.mode === 'fury'
                      ? 'Furia — Encoger hasta 2 Héroes'
                      : 'Te Hace Más Pequeño — Encoger un Héroe'}
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    {pending.mode === 'fury'
                      ? 'Solo puede encoger Héroes en estado Normal (-2 de Fuerza y cubren 1 acción).'
                      : 'Un Héroe encogido pierde -2 de Fuerza. Si estaba Agrandado, vuelve a su tamaño normal.'}
                  </p>
                </div>
                {pending.mode === 'makes_you_smaller' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedShrinkUids([]);
                      onCancel();
                    }}
                    aria-label="Cancelar"
                    className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {allHeroes.map((h) => {
                  const checked = validSelected.includes(h.uid);
                  const thumb = ASSETS.fullCardImages[h.defId];
                  const atLimit = !checked && validSelected.length >= pending.maxCount;
                  const disabled = !h.eligible || atLimit;
                  return (
                    <button
                      key={h.uid}
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        if (pending.maxCount === 1) {
                          setSelectedShrinkUids([h.uid]);
                          return;
                        }
                        setSelectedShrinkUids((prev) =>
                          prev.includes(h.uid)
                            ? prev.filter((id) => id !== h.uid)
                            : [...prev.filter((id) => allHeroes.some((x) => x.uid === id && x.eligible)), h.uid].slice(
                                0,
                                pending.maxCount
                              )
                        );
                      }}
                      className={`p-3 rounded-lg border text-left flex items-center gap-3 transition-all ${
                        !h.eligible
                          ? 'bg-[#14101A] border-white/10 opacity-45 cursor-not-allowed'
                          : checked
                            ? 'bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D] cursor-pointer'
                            : atLimit
                              ? 'bg-[#17121E] border-white/10 opacity-45 cursor-not-allowed'
                              : 'bg-[#231B2E] border-white/15 text-[#FAF2E1] hover:border-[#C8A253]/60 cursor-pointer'
                      }`}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={h.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0 shadow"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold truncate">{h.name}</span>
                          <span className="text-xs font-bold tabular-nums shrink-0">
                            Fuerza {h.effStr}
                          </span>
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 ${
                            !h.eligible
                              ? 'text-red-300'
                              : checked
                                ? 'text-[#554430]'
                                : 'text-[#A89BB4]'
                          }`}
                        >
                          {!h.eligible
                            ? h.isDormouse
                              ? 'El Lirón no puede ser Encogido'
                              : 'Ya está Encogido'
                            : h.sizeState === 'enlarged'
                              ? `En ${h.locName} · Volverá a tamaño normal`
                              : `En ${h.locName} · Quedará Encogido (-2)`}
                        </div>
                      </div>
                      {h.eligible && (
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                            checked
                              ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                              : 'border-white/25'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
                {pending.mode === 'makes_you_smaller' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedShrinkUids([]);
                      onCancel();
                    }}
                    className="px-4 py-2 rounded-md text-xs text-[#C8BEA9] hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
                <button
                  type="button"
                  disabled={!canConfirm}
                  onClick={() => {
                    const list = [...validSelected];
                    setSelectedShrinkUids([]);
                    onConfirmShrinkHeroes(list);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] disabled:opacity-40 cursor-pointer"
                >
                  Confirmar ({validSelected.length}/{pending.maxCount})
                </button>
              </div>
            </>
          );
        })()}

        {/* 2J. OFF WITH YOUR HEAD! — SELECT HERO WITH STRENGTH <= 4 */}
        {pending.type === 'off_with_head_select_hero' && (() => {
          const candidates: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            defId: string;
            name: string;
            effStr: number;
          }> = [];
          activePlayer.locations.forEach((loc, locIdx) => {
            loc.heroes.forEach((h) => {
              if (isHeroProtectedByDisguise(h)) return;
              const effStr = getHeroEffectiveStrength(loc, h, activePlayer);
              if (effStr <= 4) {
                candidates.push({
                  locIdx,
                  locName: loc.name,
                  uid: h.uid,
                  defId: h.defId,
                  name: h.name,
                  effStr,
                });
              }
            });
          });

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    ¡Que le Corten la Cabeza! — Elige un Héroe
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Derrota inmediatamente a un Héroe con Fuerza 4 o menos en tu Reino.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {candidates.map((h) => {
                  const thumb = ASSETS.fullCardImages[h.defId];
                  return (
                    <button
                      key={h.uid}
                      type="button"
                      onClick={() => onConfirmOffWithHead(h.locIdx, h.uid)}
                      className="p-3 rounded-lg border text-left bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D] hover:bg-[#FAF1DC] cursor-pointer flex items-center gap-3"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={h.name}
                          referrerPolicy="no-referrer"
                          className="w-11 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0 shadow"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold truncate">{h.name}</span>
                          <span className="text-xs font-bold tabular-nums shrink-0">
                            Fuerza {h.effStr}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#554430] mt-0.5">En {h.locName}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 2K. CAPTAIN HOOK — AYE, AYE, SIR! */}
        {pending.type === 'aye_aye_sir_select' && (() => {
          const pieces: Array<{ locIdx: number; locName: string; uid: string; defId: string; name: string }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            const hasAdjUnlocked = [idx - 1, idx + 1].some(
              (d) => d >= 0 && d < activePlayer.locations.length && !activePlayer.locations[d].locked
            );
            if (!hasAdjUnlocked) return;
            loc.allies.forEach((a) => {
              if (a.isWicket) return;
              pieces.push({ locIdx: idx, locName: loc.name, uid: a.uid, defId: a.defId, name: a.name });
            });
          });
          const activePiece =
            pieces.find((p) => p.uid === moveSource?.uid) ?? pieces[0];
          const adjacentIndices = activePiece
            ? [activePiece.locIdx - 1, activePiece.locIdx + 1].filter(
                (i) => i >= 0 && i < activePlayer.locations.length && !activePlayer.locations[i].locked
              )
            : [];

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    ¡A la Orden, Señor!
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Mueve un Aliado a una locación adyacente desbloqueada y otórgale +2 de Fuerza
                    hasta el final del turno.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMoveSource(null);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pieces.map((p) => {
                  const sel = activePiece?.uid === p.uid;
                  const thumb = ASSETS.fullCardImages[p.defId];
                  return (
                    <button
                      key={p.uid}
                      type="button"
                      onClick={() => setMoveSource({ locIdx: p.locIdx, uid: p.uid, name: p.name })}
                      className={`p-2.5 rounded-lg border text-left flex items-center gap-2.5 cursor-pointer ${
                        sel
                          ? 'bg-[#2C223B] border-[#F0C45A]'
                          : 'bg-[#20192A] border-white/12 hover:border-[#C8A253]/50'
                      }`}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                        />
                      )}
                      <div>
                        <div className="text-xs font-bold text-[#FAF2E1]">{p.name}</div>
                        <div className="text-[11px] text-[#A89BB4]">En {p.locName}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {activePiece && (
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Mover a {activePiece.name} (+2 Fuerza este turno) a:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {adjacentIndices.map((destIdx) => (
                      <button
                        key={destIdx}
                        type="button"
                        onClick={() => {
                          setMoveSource(null);
                          onConfirmAyeAyeSir(activePiece.locIdx, activePiece.uid, destIdx);
                        }}
                        className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                      >
                        {activePlayer.locations[destIdx].name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 2L. CAPTAIN HOOK — GIVE THEM A SCARE */}
        {pending.type === 'give_them_a_scare_resolve' && (
          <>
            <div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                ¡Dales un Susto! — Mazo de Destino
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                Observas las {pending.topTwo.length} cartas superiores de tu mazo de Destino (mirarlas
                no activa a Peter Pan). Descarta ambas o devuélvelas arriba en el orden que prefieras.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
              {pending.topTwo.map((fc, idx) => (
                <div key={fc.uid} className="space-y-1 text-center">
                  <div className="text-[11px] font-bold text-[#F3CA68]">Carta #{idx + 1}</div>
                  <FateCardView card={fc} size="modal" />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => onConfirmGiveThemAScare('discard_both')}
                className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#8E1A35] hover:bg-[#A82442] text-white cursor-pointer"
              >
                Descartar ambas
              </button>
              <button
                type="button"
                onClick={() =>
                  onConfirmGiveThemAScare(
                    'return_order',
                    pending.topTwo.map((c) => c.uid)
                  )
                }
                className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
              >
                Devolver (1ª arriba: {pending.topTwo[0]?.name})
              </button>
              {pending.topTwo.length === 2 && (
                <button
                  type="button"
                  onClick={() =>
                    onConfirmGiveThemAScare('return_order', [
                      pending.topTwo[1].uid,
                      pending.topTwo[0].uid,
                    ])
                  }
                  className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#2B223A] border border-[#C8A253]/60 hover:bg-[#3A2D4F] text-[#FAF2E1] cursor-pointer"
                >
                  Invertir (2ª arriba: {pending.topTwo[1]?.name})
                </button>
              )}
            </div>
          </>
        )}

        {/* 2M. CAPTAIN HOOK — REVEALED HERO PLACEMENT (Worthy Opponent / Obsession) */}
        {pending.type === 'hook_reveal_hero_place' && (() => {
          const owner = game.players[pending.playerIndex];
          return (
            <>
              <div className="text-center space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  {pending.mode === 'obsession'
                    ? 'Condición Obsesión — Héroe Revelado'
                    : 'Oponente Digno — Héroe Revelado'}
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  {pending.hero.name}
                </h2>
                <p className="text-xs text-[#BEB3C7]">
                  {pending.mode === 'obsession'
                    ? 'Elige una locación desbloqueada para jugar a este Héroe o descártalo.'
                    : 'Elige una locación desbloqueada de tu Reino para jugar a este Héroe.'}
                  {pending.discardedFates.length > 0 &&
                    ` (${pluralize(pending.discardedFates.length, 'carta no-Héroe descartada', 'cartas no-Héroe descartadas')}.)`}
                </p>
              </div>

              <div className="max-w-[210px] mx-auto">
                <FateCardView card={pending.hero} size="modal" />
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="text-xs font-semibold text-[#E8D5AE]">
                  Jugar a {pending.hero.name} en:
                </div>
                <div className="flex flex-wrap gap-2">
                  {owner.locations.map((loc, idx) =>
                    loc.locked ? null : (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => onConfirmHookRevealHero(idx)}
                        className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                      >
                        {loc.name}
                      </button>
                    )
                  )}
                  {pending.mode === 'obsession' && (
                    <button
                      type="button"
                      onClick={() => onConfirmHookRevealHero(null)}
                      className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#2B223A] border border-white/25 text-[#FAF2E1] hover:bg-[#3A2E4D] cursor-pointer"
                    >
                      Descartar a {pending.hero.name}
                    </button>
                  )}
                </div>
              </div>
            </>
          );
        })()}

        {/* 2N. CAPTAIN HOOK — MR. STARKEY OPTIONAL HERO MOVE */}
        {pending.type === 'mr_starkey_move_hero' && (() => {
          const fromLoc = activePlayer.locations[pending.locationIndex];
          const adjacentIndices = [pending.locationIndex - 1, pending.locationIndex + 1].filter(
            (i) => i >= 0 && i < activePlayer.locations.length && !activePlayer.locations[i].locked
          );
          const activeHero =
            fromLoc.heroes.find((h) => h.uid === moveSource?.uid) ?? fromLoc.heroes[0];

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    {pending.allyName} — Mover un Héroe (Opcional)
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Puedes mover un Héroe desde {fromLoc.name} hacia una locación adyacente
                    desbloqueada.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMoveSource(null);
                    onConfirmMrStarkeyMoveHero(null);
                  }}
                  aria-label="Omitir"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {fromLoc.heroes.map((h) => {
                  const sel = activeHero?.uid === h.uid;
                  const thumb = ASSETS.fullCardImages[h.defId];
                  return (
                    <button
                      key={h.uid}
                      type="button"
                      onClick={() =>
                        setMoveSource({ locIdx: pending.locationIndex, uid: h.uid, name: h.name })
                      }
                      className={`p-2.5 rounded-lg border text-left flex items-center gap-2.5 cursor-pointer ${
                        sel
                          ? 'bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D]'
                          : 'bg-[#20192A] border-white/12 text-[#EAE0CC]'
                      }`}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={h.name}
                          referrerPolicy="no-referrer"
                          className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                        />
                      )}
                      <div className="text-xs font-bold">{h.name}</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {activeHero &&
                    adjacentIndices.map((destIdx) => (
                      <button
                        key={destIdx}
                        type="button"
                        onClick={() => {
                          setMoveSource(null);
                          onConfirmMrStarkeyMoveHero(activeHero.uid, destIdx);
                        }}
                        className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                      >
                        Mover a {activePlayer.locations[destIdx].name}
                      </button>
                    ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMoveSource(null);
                    onConfirmMrStarkeyMoveHero(null);
                  }}
                  className="px-4 py-2 rounded-md text-xs text-[#C8BEA9] hover:text-white cursor-pointer"
                >
                  Omitir
                </button>
              </div>
            </>
          );
        })()}

        {/* 3. FATE CHOOSE (REVEAL 2 OPPONENT FATE CARDS + CHOOSE TARGET) */}
        {pending.type === 'fate_choose' && (() => {
          const targetPlayer = game.players[pending.targetPlayerIndex];
          const targetDef = VILLAINS[targetPlayer.villainId];
          const activeFateUid =
            pickedFateUid && pending.revealedCards.some((c) => c.uid === pickedFateUid)
              ? pickedFateUid
              : pending.revealedCards[0]?.uid;
          const chosenFate = pending.revealedCards.find((c) => c.uid === activeFateUid);

          const targetsExistingHero =
            chosenFate?.effectKey === 'steal_to_hero' ||
            chosenFate?.effectKey === 'clever_disguise' ||
            chosenFate?.effectKey === 'makes_you_larger' ||
            chosenFate?.effectKey === 'pixie_dust_attach' ||
            chosenFate?.effectKey === 'taunt_attach' ||
            chosenFate?.effectKey === 'sword_of_truth_attach' ||
            chosenFate?.effectKey === 'wish_attach' ||
            chosenFate?.effectKey === 'dinglehopper_attach' ||
            chosenFate?.effectKey === 'snarfblat_attach' ||
            chosenFate?.effectKey === 'medallion_attach' ||
            chosenFate?.effectKey === 'pickaxe_attach' ||
            chosenFate?.effectKey === 'wishing_well_attach' ||
            chosenFate?.effectKey === 'rafikis_stick' ||
            chosenFate?.effectKey === 'prophecy_attach' ||
            chosenFate?.effectKey === 'frying_pan_attach' ||
            chosenFate?.effectKey === 'syn_force_field';

          const targetHeroes: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            defId: string;
            name: string;
            str: number;
            sizeState?: 'normal' | 'shrunk' | 'enlarged';
          }> = [];
          if (targetsExistingHero) {
            targetPlayer.locations.forEach((loc, idx) => {
              loc.heroes.forEach((h) => {
                if (
                  chosenFate?.effectKey === 'makes_you_larger' &&
                  !canEnlargeOrNormalizeHero(h)
                ) {
                  return;
                }
                if (
                  !isHeroEligibleForFateAttachment(targetPlayer, loc, h, chosenFate?.effectKey)
                ) {
                  return;
                }
                targetHeroes.push({
                  locIdx: idx,
                  locName: loc.name,
                  uid: h.uid,
                  defId: h.defId,
                  name: h.name,
                  str: getHeroEffectiveStrength(loc, h, targetPlayer),
                  sizeState: h.sizeState,
                });
              });
            });
          }

          // Villain-specific Fate pickers
          const isMomeRaths = chosenFate?.effectKey === 'mome_raths_move_ally';
          const isRabbitHole = chosenFate?.effectKey === 'down_the_rabbit_hole';
          const isImLate = chosenFate?.effectKey === 'im_late_revive_hero';
          const isCheshire = chosenFate?.effectKey === 'cheshire_cat_wickets';
          const isSplittingHeadache =
            chosenFate?.effectKey === 'splitting_headache_discard_item';
          const isTinkerBell = chosenFate?.effectKey === 'tinker_bell_discard_ally';
          const isOnceUponADream =
            chosenFate?.effectKey === 'once_upon_a_dream_discard_curse';
          const isPrincePhillip =
            chosenFate?.effectKey === 'prince_phillip_discard_allies';
          const isFauna = chosenFate?.effectKey === 'fauna_discard_dreamless';
          const isKingStefan = chosenFate?.effectKey === 'king_stefan_move_maleficent';
          const isKingHubert = chosenFate?.effectKey === 'king_hubert_pull_allies';
          const isNarrowEscape = chosenFate?.effectKey === 'narrow_escape_revive_hero';
          const isCrushingBlow = chosenFate?.effectKey === 'crushing_blow_discard_ally';
          const isTreachery = chosenFate?.effectKey === 'treachery_lose_power_2';
          const isStealItemHero = chosenFate?.effectKey === 'steal_item_on_enter';
          // Ursula Fate cards
          const isReturnToForm = chosenFate?.effectKey === 'return_to_form_revive';
          const isAriel = chosenFate?.effectKey === 'ariel_steal_and_block';
          const isEric = chosenFate?.effectKey === 'eric_move_hero';
          const isMax = chosenFate?.effectKey === 'max_move_ursula';
          const isScuttle = chosenFate?.effectKey === 'scuttle_attach_discard_item';
          const isSebastian = chosenFate?.effectKey === 'sebastian_steal_contract';
          const isGrimsby = chosenFate?.effectKey === 'grimsby_move_lock';
          const isFlounder = chosenFate?.effectKey === 'flounder_shuffle_discard';
          // Hades Fate cards
          const isHera = chosenFate?.effectKey === 'hera_trap_titan';
          const isPegasus = chosenFate?.effectKey === 'pegasus_push_titan';
          const isMegara = chosenFate?.effectKey === 'megara_move_hero';
          const isHermes = chosenFate?.effectKey === 'hermes_summon_zeus';
          const isLightningBolt = chosenFate?.effectKey === 'lightning_bolt_trap';
          const isGospelTruth = chosenFate?.effectKey === 'gospel_truth_discard';
          const isGoTheDistance = chosenFate?.effectKey === 'go_the_distance';
          // Evil Queen Fate cards
          const isSneezy = chosenFate?.effectKey === 'sneezy_discard_item';
          const isWoodlandCreatures = chosenFate?.effectKey === 'woodland_creatures';
          const isLovesFirstKiss = chosenFate?.effectKey === 'loves_first_kiss';
          // Dr. Facilier Fate cards
          const isEveningStar = chosenFate?.effectKey === 'evening_star_ally_fortune';
          const isBigDaddy = chosenFate?.effectKey === 'big_daddy_return_fortune';
          const isJuju = chosenFate?.effectKey === 'juju_item_to_fortune';
          const isNaveen = chosenFate?.effectKey === 'naveen_scatter_heroes';
          // Ratigan Fate cards
          const isBasil = chosenFate?.effectKey === 'basil_discard_item';
          const isCallForHelp = chosenFate?.effectKey === 'call_for_help';
          const isSabotage = chosenFate?.effectKey === 'sabotage_item';
          const isToby = chosenFate?.effectKey === 'toby_move_hero';
          const isMakeshiftBalloon = chosenFate?.effectKey === 'makeshift_balloon';
          // Scar Fate cards
          const isSarabi = chosenFate?.effectKey === 'sarabi_discard_hyena';
          const isNala = chosenFate?.effectKey === 'nala_move_hero';
          const isHakunaMatata = chosenFate?.effectKey === 'hakuna_matata';
          // Yzma Fate cards
          const isYzmaWrongLever = chosenFate?.effectKey === 'yzma_wrong_lever';
          const isYzmaOnTheRun = chosenFate?.effectKey === 'yzma_on_the_run';
          const isYzmaBewareGroove = chosenFate?.effectKey === 'yzma_beware_groove';
          const isYzmaPacha = chosenFate?.effectKey === 'yzma_pacha';
          const isYzmaPeasant = chosenFate?.effectKey === 'yzma_peasant';
          // Pete Fate cards
          const isPeteOutlawed = chosenFate?.effectKey === 'pete_outlawed';
          // Cruella Fate cards
          const isCruellaFlewCoop = chosenFate?.effectKey === 'cruella_flew_the_coop';
          const isCruellaWereLabradors = chosenFate?.effectKey === 'cruella_were_labradors';
          const isCruellaRecklessDriving = chosenFate?.effectKey === 'cruella_reckless_driving';
          const isCruellaTwilightBark = chosenFate?.effectKey === 'cruella_twilight_bark';
          const cruellaReviveHero = isCruellaTwilightBark
            ? targetPlayer.fateDiscard.find((c) => c.uid === selectedReviveHeroUid && c.type === 'hero') ??
              targetPlayer.fateDiscard.find((c) => c.type === 'hero')
            : undefined;
          const activeCruellaFateHero = isCruellaTwilightBark ? cruellaReviveHero : chosenFate;
          const isCruellaCaptain = activeCruellaFateHero?.effectKey === 'cruella_captain';
          const isCruellaColonel = activeCruellaFateHero?.effectKey === 'cruella_colonel';
          const isCruellaTibbs = activeCruellaFateHero?.effectKey === 'cruella_sergeant_tibbs';
          const isCruellaPerdita = activeCruellaFateHero?.effectKey === 'cruella_perdita';
          // Mother Gothel Fate cards
          const isGothelAging = chosenFate?.effectKey === 'gothel_aging';
          const isGothelMaximus = chosenFate?.effectKey === 'gothel_maximus';
          const isGothelShorty = chosenFate?.effectKey === 'gothel_shorty';
          // Madam Mim Fate cards
          const isMimKnowledge = chosenFate?.effectKey === 'mim_knowledge_wisdom';
          const isMimArchimedes = chosenFate?.effectKey === 'mim_archimedes';
          const isMimBirdArthur = chosenFate?.effectKey === 'mim_bird_arthur';
          const isMimGermMerlin = chosenFate?.effectKey === 'mim_germ_merlin';
          const isMimMerlinReturn = chosenFate?.effectKey === 'mim_merlin_return';
          // Gaston Fate cards
          const isGastonBeOurGuest = chosenFate?.effectKey === 'gaston_be_our_guest';
          const isGastonItIsYou = chosenFate?.effectKey === 'gaston_it_is_you';
          const isGastonManyBooks = chosenFate?.effectKey === 'gaston_many_books';
          const isGastonMassaging = chosenFate?.effectKey === 'gaston_massaging_feet';
          const isGastonSavingLife = chosenFate?.effectKey === 'gaston_saving_my_life';
          const isGastonTheRose = chosenFate?.effectKey === 'gaston_the_rose';
          const isGastonMagicMirror = chosenFate?.effectKey === 'gaston_magic_mirror';
          const isGastonInvention = chosenFate?.effectKey === 'gaston_maurices_invention';
          const isGastonLumiere = chosenFate?.effectKey === 'gaston_lumiere';
          const isGastonMrsPotts = chosenFate?.effectKey === 'gaston_mrs_potts';
          // Lady Tremaine Fate cards
          const isLtSweetNightingale = chosenFate?.effectKey === 'lt_sweet_nightingale';
          const isLtBibbidi = chosenFate?.effectKey === 'lt_bibbidi';
          // Lotso Fate cards
          const isLotsoBonniesToys = chosenFate?.effectKey === 'lotso_bonnies_toys';
          const isLotsoOneWayOut = chosenFate?.effectKey === 'lotso_one_way_out';
          const isLotsoTheClaw = chosenFate?.effectKey === 'lotso_the_claw';
          const isLotsoJessie = chosenFate?.effectKey === 'lotso_jessie';
          const isLotsoWasSpecial = chosenFate?.effectKey === 'lotso_lotso_was_special';
          const isLotsoWoody = chosenFate?.effectKey === 'lotso_woody';
          // Syndrome Fate cards
          const isSynElastigirl = chosenFate?.effectKey === 'syn_elastigirl';
          const isSynDash = chosenFate?.effectKey === 'syn_dash';
          // Oogie Boogie Fate cards
          const isOogieDistraction = chosenFate?.effectKey === 'oogie_distraction';
          const sabotageTargets = isSabotage ? getRatiganSabotageTargets(targetPlayer) : [];
          const balloonHeroes = isMakeshiftBalloon
            ? targetPlayer.locations.flatMap((loc, locIdx) =>
                loc.heroes.map((h) => ({
                  locIdx,
                  locName: loc.name,
                  hero: h,
                  str: getHeroEffectiveStrength(loc, h, targetPlayer),
                }))
              )
            : [];
          const eveningStarAllies: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            defId: string;
            name: string;
          }> = [];
          if (isEveningStar) {
            targetPlayer.locations.forEach((loc, idx) => {
              loc.allies.forEach((a) => {
                eveningStarAllies.push({
                  locIdx: idx,
                  locName: loc.name,
                  uid: a.uid,
                  defId: a.defId,
                  name: a.name,
                });
              });
            });
          }
          const gospelTruthTargets = isGospelTruth
            ? getGospelTruthTargets(targetPlayer)
            : [];
          const zeusInRealmLocIdx = isHermes
            ? targetPlayer.locations.findIndex((l) =>
                l.heroes.some((h) => h.effectKey === 'zeus_trap_titan')
              )
            : -1;
          const scuttleFateItems = isScuttle
            ? targetPlayer.fateDiscard.filter((f) => f.type === 'item')
            : [];
          const sebastianContracts = isSebastian
            ? getSebastianStealableContracts(targetPlayer)
            : [];
          const crushingBlowAllies = isCrushingBlow
            ? getCrushingBlowEligibleAllies(targetPlayer)
            : [];
          const discardableItems = isSplittingHeadache
            ? getHookDiscardableItems(targetPlayer)
            : [];
          const discardableCurses: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            defId: string;
            name: string;
          }> = [];
          if (isOnceUponADream) {
            targetPlayer.locations.forEach((loc, idx) => {
              if (loc.heroes.length === 0) return;
              loc.curses.forEach((c) => {
                discardableCurses.push({
                  locIdx: idx,
                  locName: loc.name,
                  uid: c.uid,
                  defId: c.defId,
                  name: c.name,
                });
              });
            });
          }

          const targetAllies: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            defId: string;
            name: string;
          }> = [];
          if (isMomeRaths) {
            targetPlayer.locations.forEach((loc, idx) => {
              loc.allies.forEach((a) => {
                if (a.isWicket) return;
                targetAllies.push({
                  locIdx: idx,
                  locName: loc.name,
                  uid: a.uid,
                  defId: a.defId,
                  name: a.name,
                });
              });
            });
          }
          const activeMomeAlly =
            targetAllies.find((a) => a.uid === selectedFateAllyUid) ?? targetAllies[0];

          const aliceLocIdx = isRabbitHole
            ? targetPlayer.locations.findIndex((l) =>
                l.heroes.some((h) => h.defId === 'qh_f_alice')
              )
            : -1;
          const alliesAtAlice =
            aliceLocIdx >= 0
              ? targetPlayer.locations[aliceLocIdx].allies.filter((a) => !a.isWicket)
              : [];

          const revivableHeroes = isImLate
            ? targetPlayer.fateDiscard.filter((c) => c.type === 'hero' && (c.strength ?? 0) <= 3)
            : isReturnToForm
              ? targetPlayer.fateDiscard.filter((c) => c.type === 'hero' && (c.strength ?? 0) <= 4)
              : isNarrowEscape || isCruellaTwilightBark
                ? targetPlayer.fateDiscard.filter((c) => c.type === 'hero')
                : [];
          const activeReviveHero =
            revivableHeroes.find((h) => h.uid === selectedReviveHeroUid) ?? revivableHeroes[0];

          const targetWickets: Array<{
            locName: string;
            uid: string;
            defId: string;
            name: string;
            str: number;
          }> = [];
          if (isCheshire) {
            targetPlayer.locations.forEach((loc) => {
              loc.allies.forEach((a) => {
                if (!a.isWicket) return;
                targetWickets.push({
                  locName: loc.name,
                  uid: a.uid,
                  defId: a.defId,
                  name: a.name,
                  str: a.strength ?? 1,
                });
              });
            });
          }
          const validCheshireWickets = selectedWicketUids.filter((id) =>
            targetWickets.some((w) => w.uid === id)
          );

          const resetFateLocal = () => {
            setPickedFateUid(null);
            setSelectedWicketUids([]);
            setSelectedFateAllyUid(null);
            setSelectedReviveHeroUid(null);
            setTinkerBellLocIdx(null);
            setStealItemLocIdx(null);
            setPrincePhillipDiscardAllies(true);
            setFaunaDiscardDreamless(true);
            setKingStefanLocIdx(null);
            setKingHubertLocIdx(null);
            setKingHubertMoves({});
            setArielLocIdx(null);
            setEricLocIdx(null);
            setEricHeroPick(null);
            setMaxLocIdx(null);
            setScuttleLocIdx(null);
            setSebastianLocIdx(null);
            setGrimsbyLockChoice(null);
            setFlounderShuffle(true);
            setHeraLocIdx(null);
            setPegasusLocIdx(null);
            setPegasusTitanUid(null);
            setMegaraLocIdx(null);
            setMegaraHeroUid(null);
            setHermesLocIdx(null);
            setGoDistanceMode('titan');
            setGoDistancePickUid(null);
            setSneezyLocIdx(null);
            setBigDaddyLocIdx(null);
            setJujuLocIdx(null);
            setNaveenLocIdx(null);
            setNaveenMovesMap({});
            setBasilLocIdx(null);
            setTobyLocIdx(null);
            setTobyHeroPick(null);
            setBalloonHeroUid(null);
            setSarabiLocIdx(null);
            setNalaLocIdx(null);
            setNalaHeroPick(null);
            setHakunaMode('revive');
            setHakunaReviveUid(null);
            setHakunaMovePick(null);
            setCruellaLabradorLocIdx(null);
            setCruellaLabradorTokenIds([]);
            setCruellaCaptainLocIdx(null);
            setCruellaColonelLocIdx(null);
            setCruellaColonelHeroPick(null);
            setCruellaTibbsLocIdx(null);
            setCruellaTibbsMoves([]);
            setCruellaPerditaLocIdx(null);
            setGothelMaximusLocIdx(null);
            setGothelMaximusAllyUid(null);
            setGothelShortyLocIdx(null);
            setMimKnowledgeHero(null);
            setGastonLumiereLocIdx(null);
            setGastonLumiereHeroPick(null);
            setGastonPottsLocIdx(null);
            setGastonPottsMoves({});
            setLtSweetAlly(null);
            setLtBibbidiHero(null);
            setLotsoOneWayHero(null);
            setLotsoJessieLocIdx(null);
            setLotsoWoodyLocIdx(null);
            setSynElastigirlLocIdx(null);
            setSynDashLocIdx(null);
            setOogieDistractionHero(null);
            setOogieDistractionDest(null);
          };

          const dualFateSourceName =
            targetPlayer.villainId === 'dr_facilier' ? 'Ray' : 'Dormilón';

          const activeExpandedHeroLocIdx =
            (isTinkerBell ? tinkerBellLocIdx : null) ??
            (isStealItemHero ? stealItemLocIdx : null) ??
            (isKingStefan ? kingStefanLocIdx : null) ??
            (isKingHubert ? kingHubertLocIdx : null) ??
            (isAriel ? arielLocIdx : null) ??
            (isMax ? maxLocIdx : null) ??
            (isScuttle ? scuttleLocIdx : null) ??
            (isSebastian ? sebastianLocIdx : null) ??
            (isEric ? ericLocIdx : null) ??
            (isHera ? heraLocIdx : null) ??
            (isPegasus ? pegasusLocIdx : null) ??
            (isMegara ? megaraLocIdx : null) ??
            (isHermes ? hermesLocIdx : null) ??
            (isSneezy ? sneezyLocIdx : null) ??
            (isBigDaddy ? bigDaddyLocIdx : null) ??
            (isJuju ? jujuLocIdx : null) ??
            (isNaveen ? naveenLocIdx : null) ??
            (isBasil ? basilLocIdx : null) ??
            (isToby ? tobyLocIdx : null) ??
            (isSarabi ? sarabiLocIdx : null) ??
            (isNala ? nalaLocIdx : null) ??
            (isGastonLumiere ? gastonLumiereLocIdx : null) ??
            (isGastonMrsPotts ? gastonPottsLocIdx : null) ??
            (isCruellaCaptain ? cruellaCaptainLocIdx : null) ??
            (isCruellaColonel ? cruellaColonelLocIdx : null) ??
            (isCruellaTibbs ? cruellaTibbsLocIdx : null) ??
            (isCruellaPerdita ? cruellaPerditaLocIdx : null) ??
            (isGothelMaximus ? gothelMaximusLocIdx : null) ??
            (isGothelShorty ? gothelShortyLocIdx : null) ??
            (isSynElastigirl ? synElastigirlLocIdx : null) ??
            (isSynDash ? synDashLocIdx : null) ??
            undefined;

          const handleDefaultFateLocClick = (idx: number) => {
            if (!chosenFate) return;
            const loc = targetPlayer.locations[idx];
            if (!loc) return;
            if (
              isStealItemHero &&
              getStealableItemsAtLocation(targetPlayer, idx).length > 0 &&
              stealItemLocIdx !== idx
            ) {
              setStealItemLocIdx(idx);
              return;
            }
            if (
              isTinkerBell &&
              loc.allies.some((a) => !a.isWicket) &&
              tinkerBellLocIdx !== idx
            ) {
              setTinkerBellLocIdx(idx);
              return;
            }
            if (isKingStefan && kingStefanLocIdx !== idx) {
              setKingStefanLocIdx(idx);
              return;
            }
            if (isKingHubert && kingHubertLocIdx !== idx) {
              const hasAdjAllies = [idx - 1, idx + 1].some(
                (adj) =>
                  adj >= 0 &&
                  adj < targetPlayer.locations.length &&
                  targetPlayer.locations[adj].allies.length > 0
              );
              if (hasAdjAllies) {
                setKingHubertLocIdx(idx);
                setKingHubertMoves({});
                return;
              }
            }
            if (
              isAriel &&
              getArielMovableItems(targetPlayer, idx).length > 0 &&
              arielLocIdx !== idx
            ) {
              setArielLocIdx(idx);
              return;
            }
            if (isMax && idx === targetPlayer.currentLocation && maxLocIdx !== idx) {
              setMaxLocIdx(idx);
              return;
            }
            if (isScuttle && scuttleFateItems.length > 0 && scuttleLocIdx !== idx) {
              setScuttleLocIdx(idx);
              return;
            }
            if (isSebastian && sebastianContracts.length > 0 && sebastianLocIdx !== idx) {
              setSebastianLocIdx(idx);
              return;
            }
            if (
              isEric &&
              targetPlayer.locations.some((l) => !l.locked && l.heroes.length > 0) &&
              ericLocIdx !== idx
            ) {
              setEricLocIdx(idx);
              setEricHeroPick(null);
              return;
            }
            if (
              isHera &&
              loc.allies.some((a) => a.type === 'titan' && !a.trapped) &&
              heraLocIdx !== idx
            ) {
              setHeraLocIdx(idx);
              return;
            }
            if (
              isPegasus &&
              !hasHerculesAtLocation(loc) &&
              loc.allies.some((a) => a.type === 'titan' && !a.trapped) &&
              pegasusLocIdx !== idx
            ) {
              setPegasusLocIdx(idx);
              setPegasusTitanUid(null);
              return;
            }
            if (
              isMegara &&
              !hasHydrosAtLocation(loc) &&
              loc.heroes.length > 0 &&
              megaraLocIdx !== idx
            ) {
              setMegaraLocIdx(idx);
              setMegaraHeroUid(null);
              return;
            }
            if (
              isHermes &&
              zeusInRealmLocIdx >= 0 &&
              !hasHydrosAtLocation(targetPlayer.locations[zeusInRealmLocIdx]) &&
              hermesLocIdx !== idx
            ) {
              setHermesLocIdx(idx);
              return;
            }
            if (isSneezy && loc.items.length > 0 && sneezyLocIdx !== idx) {
              setSneezyLocIdx(idx);
              return;
            }
            if (
              isBigDaddy &&
              (targetPlayer.fortunePile ?? []).length > 0 &&
              bigDaddyLocIdx !== idx
            ) {
              setBigDaddyLocIdx(idx);
              return;
            }
            if (isJuju && getJujuStealableItems(loc).length > 0 && jujuLocIdx !== idx) {
              setJujuLocIdx(idx);
              return;
            }
            if (isNaveen && loc.heroes.length > 0 && naveenLocIdx !== idx) {
              setNaveenLocIdx(idx);
              setNaveenMovesMap({});
              return;
            }
            if (isBasil && getRatiganItemsAtLocation(loc).length > 0 && basilLocIdx !== idx) {
              setBasilLocIdx(idx);
              return;
            }
            if (
              isToby &&
              targetPlayer.locations.some((l) => l.heroes.length > 0) &&
              tobyLocIdx !== idx
            ) {
              setTobyLocIdx(idx);
              setTobyHeroPick(null);
              return;
            }
            if (isSarabi && loc.allies.some((a) => isScarHyena(a)) && sarabiLocIdx !== idx) {
              setSarabiLocIdx(idx);
              return;
            }
            if (
              isNala &&
              targetPlayer.locations.some((l) => l.heroes.length > 0) &&
              nalaLocIdx !== idx
            ) {
              setNalaLocIdx(idx);
              setNalaHeroPick(null);
              return;
            }
            if (
              isGastonLumiere &&
              targetPlayer.locations.some((l) => l.heroes.length > 0) &&
              targetPlayer.locations.filter((l) => !l.locked).length >= 2 &&
              gastonLumiereLocIdx !== idx
            ) {
              setGastonLumiereLocIdx(idx);
              setGastonLumiereHeroPick(null);
              return;
            }
            if (
              isGastonMrsPotts &&
              targetPlayer.locations.some(
                (l) => l.heroes.length > 0 || (l.fateItems ?? []).length > 0
              ) &&
              targetPlayer.locations.filter((l) => !l.locked).length >= 2 &&
              gastonPottsLocIdx !== idx
            ) {
              setGastonPottsLocIdx(idx);
              setGastonPottsMoves({});
              return;
            }
            if (
              isCruellaCaptain &&
              loc.allies.some((a) => !a.isWicket) &&
              [idx - 1, idx + 1].some(
                (d) =>
                  d >= 0 &&
                  d < targetPlayer.locations.length &&
                  !targetPlayer.locations[d].locked
              ) &&
              cruellaCaptainLocIdx !== idx
            ) {
              setCruellaCaptainLocIdx(idx);
              return;
            }
            if (
              isCruellaColonel &&
              targetPlayer.locations.some((l) => l.heroes.length > 0) &&
              targetPlayer.locations.filter((l) => !l.locked).length >= 2 &&
              cruellaColonelLocIdx !== idx
            ) {
              setCruellaColonelLocIdx(idx);
              setCruellaColonelHeroPick(null);
              return;
            }
            if (
              isCruellaTibbs &&
              targetPlayer.locations.some(
                (l, li) => li !== idx && (l.puppyTokens ?? []).length > 0
              ) &&
              cruellaTibbsLocIdx !== idx
            ) {
              setCruellaTibbsLocIdx(idx);
              setCruellaTibbsMoves([]);
              return;
            }
            if (
              isCruellaPerdita &&
              (targetPlayer.capturedPuppies ?? []).length > 0 &&
              cruellaPerditaLocIdx !== idx
            ) {
              setCruellaPerditaLocIdx(idx);
              return;
            }
            if (
              isGothelMaximus &&
              getGothelMaximusTargets(targetPlayer.locations, idx).length > 0 &&
              targetPlayer.locations.some((l, li) => li !== idx && !l.locked) &&
              gothelMaximusLocIdx !== idx
            ) {
              setGothelMaximusLocIdx(idx);
              setGothelMaximusAllyUid(null);
              return;
            }
            if (
              isGothelShorty &&
              idx === targetPlayer.currentLocation &&
              targetPlayer.locations.some((l, li) => li !== idx && !l.locked) &&
              gothelShortyLocIdx !== idx
            ) {
              setGothelShortyLocIdx(idx);
              return;
            }
            if (
              isSynElastigirl &&
              loc.allies.some((a) => !a.isWicket) &&
              synElastigirlLocIdx !== idx
            ) {
              setSynElastigirlLocIdx(idx);
              return;
            }
            if (
              isSynDash &&
              targetPlayer.locations.some(
                (l, li) => li !== idx && l.heroes.some((h) => canMoveHeroCard(h))
              ) &&
              synDashLocIdx !== idx
            ) {
              setSynDashLocIdx(idx);
              return;
            }
            const wickets = [...validCheshireWickets];
            const extras: FateChoiceExtras | undefined = isCheshire
              ? { targetWicketUids: wickets }
              : isPrincePhillip
                ? { discardAllies: princePhillipDiscardAllies }
                : isFauna
                  ? { discardDreamlessSleep: faunaDiscardDreamless }
                  : isGrimsby
                    ? {
                        lockTargetLocIdx:
                          grimsbyLockChoice === null ? undefined : grimsbyLockChoice,
                      }
                    : isFlounder
                      ? { shuffleVillainDiscard: flounderShuffle }
                      : undefined;
            resetFateLocal();
            onConfirmFate(chosenFate.uid, idx, extras);
          };

          const canDirectPreviewPlace = Boolean(
            chosenFate &&
              chosenFate.type === 'hero' &&
              !isLotsoBonniesToys &&
              !isGospelTruth &&
              !isLotsoJessie &&
              !isLotsoWoody
          );

          return (
            <>
              <div>
                {pending.isAuroraBonus && (
                  <div className="text-xs font-bold uppercase tracking-widest text-[#F5DC9B] mb-0.5">
                    ¡Héroe revelado por Aurora!
                  </div>
                )}
                {pending.isDeceptionCondition && (
                  <div className="text-xs font-bold uppercase tracking-widest text-[#F5CB76] mb-0.5">
                    ¡Condición {pending.conditionSourceName ?? 'Engaño'} activada!
                  </div>
                )}
                {pending.sleepyCanPlayBoth && !pending.sleepySecondCardPending && (
                  <div className="text-xs font-bold uppercase tracking-widest text-[#BEF264] mb-0.5">
                    {dualFateSourceName} activo — ¡Podrás jugar AMBAS cartas de Destino!
                  </div>
                )}
                {pending.sleepySecondCardPending && (
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#BEF264]">
                      {dualFateSourceName} — 2ª Carta de Destino (Opcional)
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onSkipSleepySecondFate();
                      }}
                      className="px-3 py-1 rounded text-[11px] font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] hover:border-[#F0C45A] cursor-pointer"
                    >
                      Descartar 2ª carta
                    </button>
                  </div>
                )}
                <h2 className="font-display text-base sm:text-lg font-bold text-[#F5E7C4] leading-tight">
                  Destino contra {targetDef.name}
                </h2>
                <p className="text-[11.5px] text-[#C7BCCA] mt-0.5 leading-snug">
                  {pending.sleepySecondCardPending
                    ? `Gracias a ${dualFateSourceName}, también puedes jugar esta segunda carta contra ${targetDef.name} o descartarla.`
                    : pending.isAuroraBonus
                      ? 'Aurora reveló un Héroe de la parte superior del mazo de Destino. Elige dónde jugarlo gratis en el Reino de Maléfica.'
                      : pending.isDeceptionCondition
                        ? `Revelaste 2 cartas del mazo de Destino de ${targetDef.name}. Elige 1 para jugarla en su Reino y descarta la otra.`
                        : pending.sleepyCanPlayBoth
                          ? `${dualFateSourceName} está activo: primero juega una carta y luego podrás jugar también la segunda.`
                          : 'Paso 1: Elige 1 de las 2 cartas reveladas (la otra se descarta). Paso 2: Elige cómo y dónde jugarla en su Reino.'}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[276px_1fr] gap-3 items-start">
                {/* Left Column: 1–2 Revealed Fate Cards + Selected Card Text */}
                <div className="space-y-2">
                  <div
                    className={`grid ${
                      pending.revealedCards.length > 1
                        ? 'grid-cols-2 gap-2.5'
                        : 'grid-cols-1 max-w-[165px] mx-auto'
                    }`}
                  >
                    {pending.revealedCards.map((fc) => {
                      const selected = fc.uid === activeFateUid;
                      return (
                        <FateCardView
                          key={fc.uid}
                          card={fc}
                          selected={selected}
                          size="modal"
                          onClick={() => {
                            setPickedFateUid(fc.uid);
                            setSelectedWicketUids([]);
                            setSelectedFateAllyUid(null);
                            setSelectedReviveHeroUid(null);
                            setTinkerBellLocIdx(null);
                            setStealItemLocIdx(null);
                            setKingStefanLocIdx(null);
                            setKingHubertLocIdx(null);
                            setKingHubertMoves({});
                            setArielLocIdx(null);
                            setEricLocIdx(null);
                            setEricHeroPick(null);
                            setMaxLocIdx(null);
                            setScuttleLocIdx(null);
                            setSebastianLocIdx(null);
                            setGrimsbyLockChoice(null);
                            setFlounderShuffle(true);
                            setHeraLocIdx(null);
                            setPegasusLocIdx(null);
                            setPegasusTitanUid(null);
                            setMegaraLocIdx(null);
                            setMegaraHeroUid(null);
                            setHermesLocIdx(null);
                            setGoDistanceMode('titan');
                            setGoDistancePickUid(null);
                            setSneezyLocIdx(null);
                            setBigDaddyLocIdx(null);
                            setJujuLocIdx(null);
                            setNaveenLocIdx(null);
                            setNaveenMovesMap({});
                            setGothelMaximusLocIdx(null);
                            setGothelMaximusAllyUid(null);
                            setGothelShortyLocIdx(null);
                            setGastonLumiereLocIdx(null);
                            setGastonLumiereHeroPick(null);
                            setGastonPottsLocIdx(null);
                            setGastonPottsMoves({});
                            setLtSweetAlly(null);
                            setLtBibbidiHero(null);
                            setSynElastigirlLocIdx(null);
                            setSynDashLocIdx(null);
                          }}
                        />
                      );
                    })}
                  </div>
                  {chosenFate && (
                    <div className="rounded-lg bg-[#130E1C] border border-[#C8A253]/35 px-2.5 py-2 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xs font-bold text-[#F5DC9B]">
                          {chosenFate.name}
                        </span>
                        {chosenFate.strength !== undefined && (
                          <span className="text-[10px] font-bold px-1.5 py-px rounded bg-[#2B1F14] border border-[#D99B2B]/70 text-[#FDE68A] tabular-nums">
                            Fuerza {chosenFate.strength}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#D7CCE0] leading-snug">
                        {chosenFate.description}
                      </p>
                    </div>
                  )}
                </div>

                {/* Right Column: Live Realm Preview + Destination / Effect Selector */}
                <div className="space-y-2.5 min-w-0">
                  <FateRealmPreview
                    targetPlayer={targetPlayer}
                    variant="full"
                    selectedLocIdx={activeExpandedHeroLocIdx}
                    onSelectLocation={
                      canDirectPreviewPlace ? handleDefaultFateLocClick : undefined
                    }
                    validLocIndices={
                      chosenFate
                        ? targetPlayer.locations
                            .map((loc, idx) => {
                              const allowSnowWhiteLocked =
                                chosenFate.effectKey === 'snow_white_hero' && idx === 3;
                              if (loc.locked && !allowSnowWhiteLocked) return -1;
                              if (chosenFate.effectKey === 'no_jail' && loc.id === 'pj_jail')
                                return -1;
                              if (
                                chosenFate.type === 'hero' &&
                                !canPlayHeroToLocation(targetPlayer, idx, chosenFate).ok
                              ) {
                                return -1;
                              }
                              return idx;
                            })
                            .filter((idx) => idx >= 0)
                        : undefined
                    }
                  />

              {chosenFate && isLotsoBonniesToys ? (() => {
                const tokenHeroes = targetPlayer.locations.flatMap((loc, locIdx) =>
                  loc.heroes
                    .filter((h) => (h.lotsoStrengthTokens ?? 0) > 0)
                    .map((h) => ({ locIdx, locName: loc.name, hero: h }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8BBD0]">
                      Juguetes de Bonnie: elige un Héroe para retirarle todas sus fichas de reducción de Fuerza.
                    </div>
                    {tokenHeroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        Ningún Héroe tiene fichas de reducción — descartar sin efecto
                      </button>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {tokenHeroes.map(({ locIdx, locName, hero }) => (
                          <button
                            key={hero.uid}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {
                                lotsoBonniesToys: { locIdx, heroUid: hero.uid },
                              });
                            }}
                            className="p-2.5 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-left cursor-pointer"
                          >
                            <div className="text-xs font-bold text-[#FAF2E1]">
                              {hero.name} (-{hero.lotsoStrengthTokens} fichas)
                            </div>
                            <div className="text-[10px] text-[#F8BBD0]">{locName}</div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isLotsoOneWayOut ? (() => {
                const heroes = targetPlayer.locations.flatMap((loc, locIdx) =>
                  loc.heroes.map((h) => ({ locIdx, locName: loc.name, hero: h }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8BBD0]">
                      Una Sola Salida: mueve 1 Héroe en el Reino de Lotso a otra locación.
                    </div>
                    {heroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Héroes en el Reino — descartar sin efecto
                      </button>
                    ) : !lotsoOneWayHero ? (
                      <div className="flex flex-wrap gap-2">
                        {heroes.map(({ locIdx, locName, hero }) => (
                          <button
                            key={hero.uid}
                            type="button"
                            onClick={() => setLotsoOneWayHero({ fromLocIdx: locIdx, heroUid: hero.uid, name: hero.name })}
                            className="px-3 py-2 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-xs font-bold text-[#FAF2E1] cursor-pointer"
                          >
                            {hero.name} ({locName})
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {targetPlayer.locations.map((loc, destIdx) => {
                          if (destIdx === lotsoOneWayHero.fromLocIdx || loc.locked) return null;
                          return (
                            <button
                              key={loc.id}
                              type="button"
                              onClick={() => {
                                const mv = lotsoOneWayHero;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, destIdx, {
                                  lotsoOneWayOut: { heroUid: mv.heroUid, toLocIdx: destIdx },
                                });
                              }}
                              className="px-3 py-2 rounded-lg bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] text-xs font-bold cursor-pointer"
                            >
                              Mover {lotsoOneWayHero.name} → {loc.name}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => setLotsoOneWayHero(null)}
                          className="px-3 py-2 rounded-lg border border-white/20 bg-[#231B2E] text-xs text-[#E8D5AE] cursor-pointer"
                        >
                          Atrás
                        </button>
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isLotsoTheClaw ? (() => {
                const zeroHeroes = targetPlayer.locations.flatMap((loc, locIdx) =>
                  loc.heroes
                    .filter((h) => getHeroEffectiveStrength(loc, h, targetPlayer) === 0)
                    .map((h) => ({ locIdx, locName: loc.name, hero: h }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8BBD0]">
                      ¡La Garra!: descarta un Héroe con Fuerza 0 y baraja el descarte de Destino al mazo.
                    </div>
                    {zeroHeroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        Sin Héroes con Fuerza 0 — solo barajar descarte de Destino
                      </button>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {zeroHeroes.map(({ locIdx, locName, hero }) => (
                          <button
                            key={hero.uid}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {
                                lotsoTheClaw: { locIdx, heroUid: hero.uid },
                              });
                            }}
                            className="p-2.5 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-left cursor-pointer"
                          >
                            <div className="text-xs font-bold text-[#FAF2E1]">Descartar {hero.name} (0 F.)</div>
                            <div className="text-[10px] text-[#F8BBD0]">{locName}</div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isLotsoWasSpecial ? (() => {
                const allies = targetPlayer.locations.flatMap((loc, locIdx) =>
                  loc.allies.map((a) => ({ locIdx, locName: loc.name, ally: a }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8BBD0]">
                      Lotso Era Especial: descarta 1 Aliado en el Reino (si eliges a Buzz Modo Demo, vuelve a ser Guardián en Sala de Orugas).
                    </div>
                    {allies.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Aliados en el Reino — descartar sin efecto
                      </button>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {allies.map(({ locIdx, locName, ally }) => (
                          <button
                            key={ally.uid}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {
                                lotsoWasSpecialAllyRef: { locIdx, allyUid: ally.uid },
                              });
                            }}
                            className="p-2.5 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-left cursor-pointer"
                          >
                            <div className="text-xs font-bold text-[#FAF2E1]">Descartar {ally.name}</div>
                            <div className="text-[10px] text-[#F8BBD0]">{locName}</div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isLotsoJessie ? (() => {
                const loc = lotsoJessieLocIdx !== null ? targetPlayer.locations[lotsoJessieLocIdx] : null;
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8BBD0]">
                      Jessie: elige dónde jugarla (y si hay Aliados allí, puedes descartar 1).
                    </div>
                    {lotsoJessieLocIdx === null ? (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {targetPlayer.locations.map((l, idx) => (
                          <button
                            key={l.id}
                            type="button"
                            disabled={l.locked}
                            onClick={() => {
                              if (l.allies.length === 0) {
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, idx, {});
                              } else {
                                setLotsoJessieLocIdx(idx);
                              }
                            }}
                            className="p-2.5 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-left cursor-pointer disabled:opacity-40"
                          >
                            <div className="font-display text-xs font-bold text-[#FAF2E1]">{l.name}</div>
                            <div className="text-[10px] text-[#F8BBD0]">Aliados: {l.allies.length}</div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-2">
                          {(loc?.allies ?? []).map((a) => (
                            <button
                              key={a.uid}
                              type="button"
                              onClick={() => {
                                const li = lotsoJessieLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, li, {
                                  lotsoJessieDiscardAllyRef: { locIdx: li, allyUid: a.uid },
                                });
                              }}
                              className="px-3 py-2 rounded-lg bg-[#7F1D1D] border border-[#FCA5A5] text-xs font-bold text-[#FEE2E2] cursor-pointer"
                            >
                              Descartar {a.name}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const li = lotsoJessieLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, li, {});
                            }}
                            className="px-3 py-2 rounded-lg border border-white/20 bg-[#231B2E] text-xs text-[#EAE0CC] cursor-pointer"
                          >
                            No descartar Aliados
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isLotsoWoody ? (() => {
                const otherHeroes = targetPlayer.locations.flatMap((loc, locIdx) =>
                  loc.heroes.map((h) => ({ locIdx, locName: loc.name, hero: h }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8BBD0]">
                      Woody: elige su locación (y opcionalmente trae otros Héroes con él).
                    </div>
                    {lotsoWoodyLocIdx === null ? (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {targetPlayer.locations.map((l, idx) => (
                          <button
                            key={l.id}
                            type="button"
                            disabled={l.locked}
                            onClick={() => {
                              if (otherHeroes.filter((oh) => oh.locIdx !== idx).length === 0) {
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, idx, {});
                              } else {
                                setLotsoWoodyLocIdx(idx);
                              }
                            }}
                            className="p-2.5 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-left cursor-pointer disabled:opacity-40"
                          >
                            <div className="font-display text-xs font-bold text-[#FAF2E1]">{l.name}</div>
                            <div className="text-[10px] text-[#F8BBD0]">Héroes: {l.heroes.length}</div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const li = lotsoWoodyLocIdx;
                            const moves = (targetPlayer.locations[0]?.heroes ?? []).map((h) => ({
                              heroUid: h.uid,
                              toLocIdx: li > 0 ? li : 1,
                            }));
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, li, { lotsoWoodyMoves: moves });
                          }}
                          className="px-3 py-2 rounded-lg bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] text-xs font-bold cursor-pointer"
                        >
                          Jugar en {targetPlayer.locations[lotsoWoodyLocIdx]?.name} y traer a todos los Héroes
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const li = lotsoWoodyLocIdx;
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, li, {});
                          }}
                          className="px-3 py-2 rounded-lg border border-white/20 bg-[#231B2E] text-xs text-[#EAE0CC] cursor-pointer"
                        >
                          Jugar solo a Woody
                        </button>
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isOogieDistraction ? (() => {
                const movableHeroes = targetPlayer.locations.flatMap((loc, locIdx) =>
                  loc.locked
                    ? []
                    : loc.heroes
                        .filter((h) => canMoveHeroCard(h))
                        .map((h) => ({ locIdx, locName: loc.name, hero: h }))
                );
                const adjacentDests = oogieDistractionHero
                  ? targetPlayer.locations
                      .map((loc, idx) => ({ loc, idx }))
                      .filter(
                        ({ loc, idx }) =>
                          !loc.locked && Math.abs(idx - oogieDistractionHero.fromLocIdx) === 1
                      )
                  : [];
                const destLoc =
                  oogieDistractionDest !== null
                    ? targetPlayer.locations[oogieDistractionDest]
                    : undefined;
                const discardOptions = destLoc
                  ? [
                      ...destLoc.allies.map((a) => ({
                        cardKind: 'ally' as const,
                        cardUid: a.uid,
                        name: a.name,
                        label: 'Aliado',
                      })),
                      ...destLoc.items.map((it) => ({
                        cardKind: 'item' as const,
                        cardUid: it.uid,
                        name: it.name,
                        label: 'Objeto',
                      })),
                    ]
                  : [];
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#E8D5AE]">
                      Distracción: mueve 1 Héroe en el Reino de {targetDef.name} a una locación adyacente y, si quieres, descarta 1 Aliado u Objeto allí.
                    </div>
                    {movableHeroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Héroes movibles — descartar Distracción
                      </button>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {movableHeroes.map((entry) => {
                            const selected = oogieDistractionHero?.heroUid === entry.hero.uid;
                            return (
                              <button
                                key={entry.hero.uid}
                                type="button"
                                onClick={() => {
                                  setOogieDistractionHero({
                                    fromLocIdx: entry.locIdx,
                                    heroUid: entry.hero.uid,
                                    name: entry.hero.name,
                                  });
                                  setOogieDistractionDest(null);
                                }}
                                className={`p-2.5 rounded-lg border text-left text-xs cursor-pointer ${
                                  selected
                                    ? 'bg-[#26381C] border-[#A3E635] text-[#ECFCCB]'
                                    : 'bg-[#221B2E] border-[#C8A253]/40 text-[#DED4C1] hover:border-[#F0C45A]'
                                }`}
                              >
                                <div className="font-display font-bold">{entry.hero.name}</div>
                                <div className="text-[10.5px] opacity-80">En {entry.locName}</div>
                              </button>
                            );
                          })}
                        </div>
                        {oogieDistractionHero && (
                          <div className="space-y-1.5">
                            <div className="text-[11px] font-semibold text-[#D6CBB8]">
                              2. Elige la locación adyacente de destino:
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {adjacentDests.map(({ loc, idx }) => (
                                <button
                                  key={loc.id}
                                  type="button"
                                  onClick={() => setOogieDistractionDest(idx)}
                                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                                    oogieDistractionDest === idx
                                      ? 'bg-[#26381C] border-[#A3E635] text-[#ECFCCB]'
                                      : 'bg-[#231B2E] border-white/20 text-[#EAE0CC] hover:border-[#A3E635]'
                                  }`}
                                >
                                  {loc.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {oogieDistractionHero && oogieDistractionDest !== null && destLoc && (
                          <div className="space-y-2 pt-2 border-t border-white/10">
                            <div className="text-[11px] font-semibold text-[#D6CBB8]">
                              3. Opcional: descarta 1 Aliado u Objeto en {destLoc.name}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {discardOptions.map((opt) => (
                                <button
                                  key={`${opt.cardKind}-${opt.cardUid}`}
                                  type="button"
                                  onClick={() => {
                                    const heroPick = oogieDistractionHero;
                                    const destIdx = oogieDistractionDest;
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, destIdx, {
                                      oogieDistraction: {
                                        fromLocIdx: heroPick.fromLocIdx,
                                        heroUid: heroPick.heroUid,
                                        toLocIdx: destIdx,
                                        discardCardRef: {
                                          cardKind: opt.cardKind,
                                          cardUid: opt.cardUid,
                                        },
                                      },
                                    });
                                  }}
                                  className="px-3 py-1.5 rounded-lg border border-rose-400/50 bg-[#3B1926] hover:border-rose-300 text-xs font-semibold text-rose-100 cursor-pointer"
                                >
                                  Descartar {opt.name} ({opt.label})
                                </button>
                              ))}
                              <button
                                type="button"
                                onClick={() => {
                                  const heroPick = oogieDistractionHero;
                                  const destIdx = oogieDistractionDest;
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, destIdx, {
                                    oogieDistraction: {
                                      fromLocIdx: heroPick.fromLocIdx,
                                      heroUid: heroPick.heroUid,
                                      toLocIdx: destIdx,
                                    },
                                  });
                                }}
                                className="px-3 py-1.5 rounded-lg bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] text-xs font-bold cursor-pointer"
                              >
                                Solo mover a {oogieDistractionHero.name}
                              </button>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })() : chosenFate && isLtSweetNightingale ? (() => {
                const allies = targetPlayer.locations.flatMap((loc, locIdx) =>
                  loc.allies.map((a) => ({ locIdx, locName: loc.name, ally: a }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#E8D5AE]">
                      Dulce Ruiseñor: mueve 1 Aliado en el Reino de {targetDef.name} a otra locación.
                    </div>
                    {allies.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Aliados en juego — descartar Dulce Ruiseñor
                      </button>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {allies.map((entry) => {
                            const selected = ltSweetAlly?.allyUid === entry.ally.uid;
                            return (
                              <button
                                key={entry.ally.uid}
                                type="button"
                                onClick={() =>
                                  setLtSweetAlly({
                                    fromLocIdx: entry.locIdx,
                                    allyUid: entry.ally.uid,
                                    name: entry.ally.name,
                                  })
                                }
                                className={`p-2.5 rounded-lg border text-left text-xs cursor-pointer ${
                                  selected
                                    ? 'bg-[#362646] border-[#F0C45A] text-[#FAF2E1]'
                                    : 'bg-[#221B2E] border-[#C8A253]/40 text-[#DED4C1] hover:border-[#F0C45A]'
                                }`}
                              >
                                <div className="font-display font-bold">{entry.ally.name}</div>
                                <div className="text-[10.5px] opacity-80">En {entry.locName}</div>
                              </button>
                            );
                          })}
                        </div>
                        {ltSweetAlly && (
                          <div className="space-y-1.5">
                            <div className="text-[11px] text-[#DED4C1]">
                              Elige destino para <strong>{ltSweetAlly.name}</strong>:
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {targetPlayer.locations.map((loc, dIdx) => {
                                if (dIdx === ltSweetAlly.fromLocIdx || loc.locked) return null;
                                if (!canEnterLtLocation(targetPlayer, dIdx, 'ally')) return null;
                                return (
                                  <button
                                    key={`lt_sn_dest_${loc.id}`}
                                    type="button"
                                    onClick={() => {
                                      resetFateLocal();
                                      onConfirmFate(chosenFate.uid, dIdx, {
                                        ltSweetNightingale: {
                                          fromLocIdx: ltSweetAlly.fromLocIdx,
                                          allyUid: ltSweetAlly.allyUid,
                                          toLocIdx: dIdx,
                                        },
                                      });
                                    }}
                                    className="p-2.5 rounded-lg border bg-[#26193A] border-[#C084FC]/50 hover:border-[#F0C45A] text-left cursor-pointer text-xs font-bold text-[#FAF2E1]"
                                  >
                                    → {loc.name}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })() : chosenFate && isLtBibbidi ? (() => {
                const trappedHeroes = targetPlayer.locations.flatMap((loc, locIdx) =>
                  loc.heroes
                    .filter((h) => h.trapped)
                    .map((h) => ({ locIdx, locName: loc.name, hero: h }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#E8D5AE]">
                      Bibbidi-Bobbidi-Boo: elige un Héroe atrapado para liberarlo y moverlo a otra locación.
                    </div>
                    {trappedHeroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Héroes atrapados — descartar Bibbidi-Bobbidi-Boo
                      </button>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {trappedHeroes.map((entry) => {
                            const selected = ltBibbidiHero?.heroUid === entry.hero.uid;
                            return (
                              <button
                                key={entry.hero.uid}
                                type="button"
                                onClick={() =>
                                  setLtBibbidiHero({
                                    fromLocIdx: entry.locIdx,
                                    heroUid: entry.hero.uid,
                                    name: entry.hero.name,
                                  })
                                }
                                className={`p-2.5 rounded-lg border text-left text-xs cursor-pointer ${
                                  selected
                                    ? 'bg-[#362646] border-[#F0C45A] text-[#FAF2E1]'
                                    : 'bg-[#221B2E] border-[#C8A253]/40 text-[#DED4C1] hover:border-[#F0C45A]'
                                }`}
                              >
                                <div className="font-display font-bold">{entry.hero.name}</div>
                                <div className="text-[10.5px] opacity-80">Atrapado en {entry.locName}</div>
                              </button>
                            );
                          })}
                        </div>
                        {ltBibbidiHero && (
                          <div className="space-y-1.5">
                            <div className="text-[11px] text-[#DED4C1]">
                              Elige destino para liberar a <strong>{ltBibbidiHero.name}</strong>:
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                              {targetPlayer.locations.map((loc, dIdx) => {
                                if (loc.locked) return null;
                                return (
                                  <button
                                    key={`lt_bb_dest_${loc.id}`}
                                    type="button"
                                    onClick={() => {
                                      resetFateLocal();
                                      onConfirmFate(chosenFate.uid, dIdx, {
                                        ltBibbidiTarget: {
                                          fromLocIdx: ltBibbidiHero.fromLocIdx,
                                          heroUid: ltBibbidiHero.heroUid,
                                          toLocIdx: dIdx,
                                        },
                                      });
                                    }}
                                    className="p-2.5 rounded-lg border bg-[#26193A] border-[#C084FC]/50 hover:border-[#F0C45A] text-left cursor-pointer text-xs font-bold text-[#FAF2E1]"
                                  >
                                    → {loc.name}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })() : chosenFate && targetsExistingHero ? (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Elige a qué Héroe en el Reino de {targetDef.name} aplicar{' '}
                    <span className="text-[#F5DC9B]">{chosenFate.name}</span>:
                  </div>
                  {targetHeroes.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0);
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Héroes elegibles en juego — descartar {chosenFate.name} sin efecto
                    </button>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {targetHeroes.map((h) => {
                        const thumb = ASSETS.fullCardImages[h.defId];
                        return (
                          <button
                            key={h.uid}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, h.locIdx, { targetHeroUid: h.uid });
                            }}
                            className="p-2.5 rounded-lg border text-left bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D] hover:bg-[#FAF1DC] cursor-pointer flex items-center gap-2.5"
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={h.name}
                                referrerPolicy="no-referrer"
                                className="w-10 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0 shadow"
                              />
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-display text-xs font-bold truncate">
                                  {h.name}
                                </span>
                                <span className="text-xs font-bold tabular-nums shrink-0">
                                  Fuerza {h.str}
                                </span>
                              </div>
                              <div className="text-[11px] text-[#554430] mt-0.5">
                                En {h.locName}
                                {chosenFate.effectKey === 'makes_you_larger'
                                  ? h.sizeState === 'shrunk'
                                    ? ' · Volverá a normal'
                                    : ' · +2 Fuerza'
                                  : chosenFate.effectKey === 'pixie_dust_attach'
                                    ? ' · +2 Fuerza'
                                    : chosenFate.effectKey === 'wish_attach'
                                      ? ' · +2 Fuerza'
                                      : chosenFate.effectKey === 'medallion_attach'
                                        ? ' · +2 Fuerza'
                                        : chosenFate.effectKey === 'pickaxe_attach'
                                          ? ' · +2 Fuerza'
                                          : chosenFate.effectKey === 'wishing_well_attach'
                                            ? ' · Reina Malvada pierde 1 Veneno al moverse aquí'
                                            : chosenFate.effectKey === 'taunt_attach'
                                              ? ' · Prioridad de combate'
                                              : chosenFate.effectKey === 'sword_of_truth_attach'
                                                ? ' · +2 Fuerza y +2 coste Maldiciones'
                                                : chosenFate.effectKey === 'dinglehopper_attach'
                                                  ? ' · Úrsula pierde 1 Poder al moverse aquí'
                                                  : chosenFate.effectKey === 'snarfblat_attach'
                                                    ? ' · +3 coste de Contratos Vinculantes'
                                                    : chosenFate.effectKey === 'frying_pan_attach'
                                                      ? ' · +1 Fuerza'
                                                      : chosenFate.effectKey === 'syn_force_field'
                                                        ? ' · Evita 1 derrota (se descarta en su lugar)'
                                                        : ''}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : chosenFate && isEveningStar ? (
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#F0ABFC]">
                    La Estrella de la Tarde — elige 1 Aliado {deVillano(targetDef.name)} para enviarlo
                    a su Pila de Fortuna:
                  </div>
                  {eveningStarAllies.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0, {});
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Aliados en el Reino — resolver sin efecto
                    </button>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {eveningStarAllies.map((al) => {
                        const thumb = ASSETS.fullCardImages[al.defId];
                        return (
                          <button
                            key={`estar_${al.uid}`}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, al.locIdx, {
                                eveningStarAllyRef: {
                                  locIdx: al.locIdx,
                                  allyUid: al.uid,
                                },
                              });
                            }}
                            className="p-2.5 rounded-lg border text-left bg-[#2A1432] border-[#E879F9]/55 hover:border-[#F0ABFC] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={al.name}
                                referrerPolicy="no-referrer"
                                className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">{al.name}</div>
                              <div className="text-[11px] text-[#E5C5F0]">
                                En {al.locName} → Pila de Fortuna
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : chosenFate && isSabotage ? (
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#F0CF7A]">
                    Sabotaje — elige un Objeto con coste de 3 o menos en una locación con un Héroe
                    para descartarlo:
                  </div>
                  {sabotageTargets.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0, {});
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Objetos elegibles (coste ≤ 3 junto a un Héroe) — descartar sin efecto
                    </button>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {sabotageTargets.map((entry) => {
                        const thumb = ASSETS.fullCardImages[entry.item.defId];
                        return (
                          <button
                            key={`sab_${entry.locIdx}_${entry.item.uid}_${entry.attachedToAllyUid ?? ''}`}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, entry.locIdx, {
                                sabotageItemRef: {
                                  locIdx: entry.locIdx,
                                  itemUid: entry.item.uid,
                                  attachedToAllyUid: entry.attachedToAllyUid,
                                },
                              });
                            }}
                            className="p-2.5 rounded-lg border text-left bg-[#281E18] border-[#C9A24B]/60 hover:border-[#F0CF7A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={entry.item.name}
                                referrerPolicy="no-referrer"
                                className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">
                                {entry.item.name} (Coste {entry.item.cost})
                              </div>
                              <div className="text-[11px] text-[#E5D5B0]">
                                En {entry.locName}
                                {entry.attachedToAllyUid ? ' (vinculado)' : ''} → Descartar
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : chosenFate && isCallForHelp ? (
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#F0CF7A]">
                    Llamada de Auxilio —{' '}
                    {hasRatiganBasilInRealm(targetPlayer)
                      ? 'Basil ya está en el Reino. Elige a qué locación moverlo (o quédatelo donde está):'
                      : 'Busca a Basil y elige en qué locación jugarlo:'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {targetPlayer.locations.map((loc, idx) => (
                      <button
                        key={`cfh_${loc.id}`}
                        type="button"
                        disabled={loc.locked}
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, idx, { callForHelpToLocIdx: idx });
                        }}
                        className={`p-3 rounded-lg border text-left transition-all ${
                          loc.locked
                            ? 'bg-[#14101A] border-white/10 opacity-40 cursor-not-allowed'
                            : 'bg-[#231B2E] border-[#C9A24B]/55 hover:border-[#F0CF7A] cursor-pointer'
                        }`}
                      >
                        <div className="font-display text-sm font-bold text-[#FAF2E1]">
                          {loc.name}
                        </div>
                        <div className="text-[11px] text-[#C7BCCA] mt-0.5">
                          {loc.items.length > 0
                            ? `${pluralize(loc.items.length, 'Objeto', 'Objetos')} aquí`
                            : 'Sin Objetos aquí'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : chosenFate && isYzmaOnTheRun ? (() => {
                const realmHeroes = targetPlayer.locations.flatMap((l, li) =>
                  l.heroes.map((h) => ({ locIdx: li, locName: l.name, hero: h }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#E5B9FF]">
                      A la Fuga — elige un Héroe del Reino para barajarlo en un mazo de Destino:
                    </div>
                    {realmHeroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C084FC]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        Sin Héroes en el Reino — descartar A la Fuga
                      </button>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {realmHeroes.map((entry) => (
                          <button
                            key={`yz_otr_${entry.hero.uid}`}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, entry.locIdx, {
                                yzmaOnTheRunHeroRef: {
                                  locIdx: entry.locIdx,
                                  heroUid: entry.hero.uid,
                                },
                              });
                            }}
                            className="px-3 py-2 rounded-md border border-[#C084FC]/60 bg-[#270D33] hover:bg-[#3A164B] text-xs font-bold text-[#F5E8FF] cursor-pointer"
                          >
                            {entry.hero.name} ({entry.locName})
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isYzmaWrongLever ? (() => {
                const powerLoss = Math.ceil(targetPlayer.power / 2);
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#E5B9FF]">
                      ¡Palanca Equivocada! — Yzma pierde la mitad de su Poder, redondeando hacia arriba ({powerLoss} de Poder).
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0, {});
                      }}
                      className="w-full p-3 rounded-lg bg-[#C084FC] hover:bg-[#D8B4FE] text-[#180724] font-display text-xs font-bold cursor-pointer"
                    >
                      Aplicar ¡Palanca Equivocada! (-{powerLoss} de Poder)
                    </button>
                  </div>
                );
              })() : chosenFate && isPeteOutlawed ? (() => {
                const powerLoss = Math.min(2, targetPlayer.power);
                const unrevealedLocs = targetPlayer.locations
                  .map((loc, idx) => ({ loc, idx }))
                  .filter(({ loc }) => Boolean(loc.peteGoal && !loc.peteGoal.revealed));
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F5DC9B]">
                      Fuera de la Ley — Pedro pierde {powerLoss} de Poder{unrevealedLocs.length > 0 ? '. Elige qué ficha de Objetivo boca abajo quieres revelar:' : ' (todas sus fichas de Objetivo ya están reveladas).'}
                    </div>
                    {unrevealedLocs.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer"
                      >
                        Aplicar Fuera de la Ley (-{powerLoss} de Poder)
                      </button>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {unrevealedLocs.map(({ loc, idx }) => (
                          <button
                            key={`pt_outlaw_${loc.id}`}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, idx, {});
                            }}
                            className="p-2.5 rounded-lg border bg-[#231B2E] border-[#C8A253]/55 hover:border-[#F0C45A] hover:bg-[#2F243F] text-left cursor-pointer"
                          >
                            <div className="font-display text-xs font-bold text-[#FAF2E1]">
                              Revelar Objetivo en {loc.name}
                            </div>
                            <div className="text-[11px] text-[#D7B978] mt-0.5">
                              Pedro pierde {powerLoss} de Poder y muestra esta ficha
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isYzmaBewareGroove ? (() => {
                const discardHeroes = targetPlayer.fateDiscard.filter((c) => c.type === 'hero');
                const yDecks = getYzmaFateDecks(targetPlayer);
                const activeHeroUid =
                  yzmaGrooveHero && discardHeroes.some((h) => h.uid === yzmaGrooveHero.heroUid)
                    ? yzmaGrooveHero.heroUid
                    : discardHeroes[0]?.uid ?? null;
                const canConfirm = !activeHeroUid || yzmaGrooveDecks.length > 0 || yDecks.every((d) => d.length === 0);
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#E5B9FF]">
                      ¡Cuidado con el Ritmo! — elige 1 Héroe de la pila de descartes de Destino y hasta 2 mazos para combinar y repartir:
                    </div>
                    {discardHeroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C084FC]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        Sin Héroes en la pila de descartes de Destino — descartar sin efecto
                      </button>
                    ) : (
                      <>
                        <div className="flex flex-wrap gap-1.5">
                          {discardHeroes.map((hero) => {
                            const sel = activeHeroUid === hero.uid;
                            return (
                              <button
                                key={`yz_bg_h_${hero.uid}`}
                                type="button"
                                onClick={() => setYzmaGrooveHero({ locIdx: 0, heroUid: hero.uid })}
                                className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                                  sel ? 'bg-[#C084FC] text-[#180724] border-[#F0D6FF]' : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                                }`}
                              >
                                {hero.name} (Fuerza {hero.strength ?? 0})
                              </button>
                            );
                          })}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {targetPlayer.locations.map((loc, dIdx) => {
                            const sel = yzmaGrooveDecks.includes(dIdx);
                            return (
                              <button
                                key={`yz_bg_d_${dIdx}`}
                                type="button"
                                onClick={() => {
                                  setYzmaGrooveDecks((prev) =>
                                    prev.includes(dIdx)
                                      ? prev.filter((x) => x !== dIdx)
                                      : prev.length < 2
                                        ? [...prev, dIdx]
                                        : [prev[1], dIdx]
                                  );
                                }}
                                className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                                  sel ? 'bg-[#D4A64A] text-[#140F1A] border-[#FCE293]' : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                                }`}
                              >
                                {loc.name} ({yDecks[dIdx]?.length ?? 0})
                              </button>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          disabled={!canConfirm || !activeHeroUid}
                          onClick={() => {
                            if (!activeHeroUid) return;
                            const chosenDecks = yzmaGrooveDecks.length > 0 ? yzmaGrooveDecks : [0];
                            setYzmaGrooveDecks([]);
                            setYzmaGrooveHero(null);
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, 0, {
                              yzmaBewareGroove: {
                                heroUid: activeHeroUid,
                                deckIndices: chosenDecks,
                              },
                            });
                          }}
                          className="px-4 py-2 rounded-md bg-[#C084FC] hover:bg-[#D8B4FE] text-[#180724] font-display text-xs font-bold cursor-pointer disabled:opacity-40"
                        >
                          Confirmar y barajar en los mazos elegidos
                        </button>
                      </>
                    )}
                  </div>
                );
              })() : chosenFate && isYzmaPacha ? (() => {
                const yDecks = getYzmaFateDecks(targetPlayer);
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#E5B9FF]">
                      Pacha — elige 2 mazos de Destino para combinar y volver a repartir, y luego juega a Pacha:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {targetPlayer.locations.map((loc, dIdx) => {
                        const sel = yzmaPachaDecks.includes(dIdx);
                        return (
                          <button
                            key={`yz_pa_d_${dIdx}`}
                            type="button"
                            onClick={() => {
                              setYzmaPachaDecks((prev) =>
                                prev.includes(dIdx)
                                  ? prev.filter((x) => x !== dIdx)
                                  : prev.length < 2
                                    ? [...prev, dIdx]
                                    : [prev[1], dIdx]
                              );
                            }}
                            className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                              sel ? 'bg-[#C084FC] text-[#180724] border-[#F0D6FF]' : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                            }`}
                          >
                            Mazo {loc.name} ({yDecks[dIdx]?.length ?? 0})
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {targetPlayer.locations.map((loc, lIdx) => (
                        <button
                          key={`yz_pa_l_${lIdx}`}
                          type="button"
                          disabled={yzmaPachaDecks.length !== 2}
                          onClick={() => {
                            const pair: [number, number] = [yzmaPachaDecks[0], yzmaPachaDecks[1]];
                            setYzmaPachaDecks([]);
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, lIdx, { yzmaPachaDeckIndices: pair });
                          }}
                          className="px-3 py-2 rounded-md bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer disabled:opacity-40"
                        >
                          Jugar Pacha en {loc.name}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })() : chosenFate && isYzmaPeasant ? (() => {
                const realmHeroes = targetPlayer.locations.flatMap((l, li) =>
                  l.heroes.map((h) => ({ locIdx: li, locName: l.name, hero: h }))
                );
                const yDecks = getYzmaFateDecks(targetPlayer);
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#E5B9FF]">
                      Campesino — opcionalmente elige un Héroe y mazo para barajarlo antes de jugar Campesino:
                    </div>
                    {realmHeroes.length > 0 && (
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1.5">
                          {realmHeroes.map((entry) => (
                            <button
                              key={`yz_pe_h_${entry.hero.uid}`}
                              type="button"
                              onClick={() =>
                                setYzmaPeasantHero(
                                  yzmaPeasantHero?.heroUid === entry.hero.uid
                                    ? null
                                    : { locIdx: entry.locIdx, heroUid: entry.hero.uid }
                                )
                              }
                              className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                                yzmaPeasantHero?.heroUid === entry.hero.uid
                                  ? 'bg-[#C084FC] text-[#180724] border-[#F0D6FF]'
                                  : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                              }`}
                            >
                              {entry.hero.name} ({entry.locName})
                            </button>
                          ))}
                        </div>
                        {yzmaPeasantHero && (
                          <div className="flex flex-wrap gap-1.5">
                            {targetPlayer.locations.map((loc, dIdx) => (
                              <button
                                key={`yz_pe_d_${dIdx}`}
                                type="button"
                                onClick={() => setYzmaPeasantDeck(dIdx)}
                                className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                                  yzmaPeasantDeck === dIdx
                                    ? 'bg-[#D4A64A] text-[#140F1A] border-[#FCE293]'
                                    : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                                }`}
                              >
                                Al mazo {loc.name} ({yDecks[dIdx]?.length ?? 0})
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {targetPlayer.locations.map((loc, lIdx) => (
                        <button
                          key={`yz_pe_l_${lIdx}`}
                          type="button"
                          onClick={() => {
                            const extra = yzmaPeasantHero
                              ? {
                                  yzmaPeasantShuffle: {
                                    locIdx: yzmaPeasantHero.locIdx,
                                    heroUid: yzmaPeasantHero.heroUid,
                                    deckIndex: yzmaPeasantDeck,
                                  },
                                }
                              : undefined;
                            setYzmaPeasantHero(null);
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, lIdx, extra);
                          }}
                          className="px-3 py-2 rounded-md bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer"
                        >
                          Jugar Campesino en {loc.name}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })() : chosenFate && isCruellaFlewCoop ? (() => {
                const captured = targetPlayer.capturedPuppies ?? [];
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8B4B4]">
                      Escaparon del Corral — elige 1 ficha de Cachorro capturada para devolverla boca arriba al Suministro:
                    </div>
                    {captured.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        Cruella no tiene cachorros capturados — descartar sin efecto
                      </button>
                    ) : (
                      <div className="flex flex-wrap gap-2.5">
                        {captured.map((tok) => (
                          <PuppyTokenTile
                            key={`ftc_${tok.id}`}
                            token={tok}
                            size="md"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, 0, { cruellaFlewCoopTokenId: tok.id });
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isCruellaWereLabradors ? (() => {
                const locsWithPuppies = targetPlayer.locations
                  .map((loc, idx) => ({ loc, idx }))
                  .filter(({ loc }) => (loc.puppyTokens ?? []).length > 0);
                const chosenLabLoc =
                  locsWithPuppies.find((e) => e.idx === cruellaLabradorLocIdx) ?? locsWithPuppies[0];
                const validIds = chosenLabLoc
                  ? cruellaLabradorTokenIds.filter((id) =>
                      (chosenLabLoc.loc.puppyTokens ?? []).some((t) => t.id === id)
                    )
                  : [];
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8B4B4]">
                      Somos Labradores — elige una locación y devuelve hasta 2 fichas de Cachorro boca arriba al Suministro:
                    </div>
                    {locsWithPuppies.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay fichas de Cachorro en el Reino — descartar sin efecto
                      </button>
                    ) : (
                      <>
                        <div className="flex flex-wrap gap-1.5">
                          {locsWithPuppies.map(({ loc, idx }) => (
                            <button
                              key={`wl_loc_${idx}`}
                              type="button"
                              onClick={() => {
                                setCruellaLabradorLocIdx(idx);
                                setCruellaLabradorTokenIds([]);
                              }}
                              className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                                chosenLabLoc?.idx === idx
                                  ? 'bg-[#D64545] text-white border-[#FCA5A5]'
                                  : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                              }`}
                            >
                              {loc.name} ({loc.puppyTokens?.length ?? 0})
                            </button>
                          ))}
                        </div>
                        {chosenLabLoc && (
                          <>
                            <div className="flex flex-wrap gap-2.5">
                              {(chosenLabLoc.loc.puppyTokens ?? []).map((tok) => {
                                const picked = validIds.includes(tok.id);
                                return (
                                  <PuppyTokenTile
                                    key={`wl_tok_${tok.id}`}
                                    token={tok}
                                    selected={picked}
                                    size="md"
                                    onClick={() => {
                                      setCruellaLabradorLocIdx(chosenLabLoc.idx);
                                      setCruellaLabradorTokenIds((prev) => {
                                        const cur = prev.filter((id) =>
                                          (chosenLabLoc.loc.puppyTokens ?? []).some((t) => t.id === id)
                                        );
                                        if (cur.includes(tok.id)) return cur.filter((id) => id !== tok.id);
                                        if (cur.length >= 2) return [cur[1], tok.id];
                                        return [...cur, tok.id];
                                      });
                                    }}
                                  />
                                );
                              })}
                            </div>
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                disabled={validIds.length === 0}
                                onClick={() => {
                                  const locIdx = chosenLabLoc.idx;
                                  const ids = [...validIds];
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, locIdx, {
                                    cruellaLabradors: { locIdx, tokenIds: ids },
                                  });
                                }}
                                className="px-4 py-2 rounded-md bg-[#D64545] hover:bg-[#E15555] text-white font-display text-xs font-bold cursor-pointer disabled:opacity-40"
                              >
                                Devolver {validIds.length}/2 ficha{validIds.length === 1 ? '' : 's'}
                              </button>
                            </div>
                          </>
                        )}
                      </>
                    )}
                  </div>
                );
              })() : chosenFate && isCruellaRecklessDriving ? (() => {
                const itemsInRealm = getCruellaItemsInRealm(targetPlayer);
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8B4B4]">
                      Conducción Temeraria — elige 1 Objeto en el Reino de Cruella para descartarlo:
                    </div>
                    {itemsInRealm.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Objetos en el Reino — descartar sin efecto
                      </button>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {itemsInRealm.map((entry) => {
                          const thumb = ASSETS.fullCardImages[entry.item.defId];
                          return (
                            <button
                              key={`rd_${entry.item.uid}_${entry.locIdx}`}
                              type="button"
                              onClick={() => {
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, entry.locIdx, {
                                  cruellaRecklessItemRef: {
                                    locIdx: entry.locIdx,
                                    itemUid: entry.item.uid,
                                    attachedToAllyUid: entry.attachedToAllyUid,
                                  },
                                });
                              }}
                              className="p-2.5 rounded-lg border text-left bg-[#2E1820] border-[#FCA5A5]/45 hover:border-[#FCA5A5] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                            >
                              {thumb && (
                                <img
                                  src={thumb}
                                  alt={entry.item.name}
                                  referrerPolicy="no-referrer"
                                  className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">
                                  Descartar {entry.item.name}
                                </div>
                                <div className="text-[11px] text-[#C8BBCF]">
                                  En {entry.locName}
                                  {entry.attachedToAllyUid
                                    ? ` (${targetPlayer.locations[entry.locIdx]?.allies.find((a) => a.uid === entry.attachedToAllyUid)?.name ?? 'Aliado'})`
                                    : ''}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isGothelAging ? (() => {
                const agingTargets = getGothelAgingTargets(targetPlayer);
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#FDE68A]">
                      Envejecimiento — elige 1 Aliado u Objeto de coste 2 o menos en el Reino de Madre Gothel para descartarlo:
                    </div>
                    {agingTargets.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Aliados ni Objetos de coste 2 o menos — descartar sin efecto
                      </button>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {agingTargets.map((entry) => {
                          const thumb = ASSETS.fullCardImages[entry.card.defId];
                          return (
                            <button
                              key={`mg_ag_${entry.card.uid}_${entry.locIdx}`}
                              type="button"
                              onClick={() => {
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, entry.locIdx, {
                                  gothelAgingTarget: {
                                    locIdx: entry.locIdx,
                                    cardUid: entry.card.uid,
                                    cardKind: entry.cardKind,
                                    attachedToAllyUid: entry.attachedToAllyUid,
                                  },
                                });
                              }}
                              className="p-2.5 rounded-lg border text-left bg-[#2E111C] border-[#EAB308]/45 hover:border-[#FDE68A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                            >
                              {thumb && (
                                <img
                                  src={thumb}
                                  alt={entry.card.name}
                                  referrerPolicy="no-referrer"
                                  className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">
                                  Descartar {entry.card.name} (Coste {entry.card.cost})
                                </div>
                                <div className="text-[11px] text-[#E5C9B0]">
                                  En {entry.locName}
                                  {entry.attachedToAllyUid
                                    ? ` (${targetPlayer.locations[entry.locIdx]?.allies.find((a) => a.uid === entry.attachedToAllyUid)?.name ?? 'Aliado'})`
                                    : ''}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isMimKnowledge ? (() => {
                const merlins = targetPlayer.locations.flatMap((l, li) =>
                  l.heroes
                    .filter((h) => h.isMerlinTransformation)
                    .map((h) => ({ fromLocIdx: li, locName: l.name, hero: h }))
                );
                const activePick =
                  mimKnowledgeHero &&
                  merlins.some(
                    (m) =>
                      m.fromLocIdx === mimKnowledgeHero.fromLocIdx &&
                      m.hero.uid === mimKnowledgeHero.heroUid
                  )
                    ? mimKnowledgeHero
                    : merlins.length === 1
                      ? {
                          fromLocIdx: merlins[0].fromLocIdx,
                          heroUid: merlins[0].hero.uid,
                          name: merlins[0].hero.name,
                        }
                      : null;
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#C4B5FD]">
                      Conocimiento y Sabiduría — mueve una Transformación de Merlín a cualquier otra locación del Reino de Madam Mim:
                    </div>
                    {merlins.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Transformaciones de Merlín en el Reino — descartar sin efecto
                      </button>
                    ) : (
                      <>
                        {merlins.length > 1 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {merlins.map((m) => {
                              const isSel =
                                activePick?.heroUid === m.hero.uid &&
                                activePick?.fromLocIdx === m.fromLocIdx;
                              return (
                                <button
                                  key={`mim_kw_${m.hero.uid}`}
                                  type="button"
                                  onClick={() =>
                                    setMimKnowledgeHero({
                                      fromLocIdx: m.fromLocIdx,
                                      heroUid: m.hero.uid,
                                      name: m.hero.name,
                                    })
                                  }
                                  className={`p-2.5 rounded-lg border text-left text-xs cursor-pointer ${
                                    isSel
                                      ? 'bg-[#35204D] border-[#C084FC] text-white font-bold'
                                      : 'bg-[#1D1529] border-white/15 text-[#DED4C1] hover:border-[#C084FC]/60'
                                  }`}
                                >
                                  <div>{m.hero.name}</div>
                                  <div className="text-[10.5px] opacity-80">En {m.locName}</div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                        {activePick && (
                          <div className="space-y-1.5">
                            <div className="text-[11px] text-[#DED4C1]">
                              Elige la nueva locación para <strong>{activePick.name}</strong>:
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {targetPlayer.locations.map((loc, dIdx) => {
                                if (dIdx === activePick.fromLocIdx || loc.locked) return null;
                                return (
                                  <button
                                    key={`mim_kw_dest_${loc.id}`}
                                    type="button"
                                    onClick={() => {
                                      resetFateLocal();
                                      onConfirmFate(chosenFate.uid, dIdx, {
                                        mimKnowledgeMove: {
                                          fromLocIdx: activePick.fromLocIdx,
                                          heroUid: activePick.heroUid,
                                          toLocIdx: dIdx,
                                        },
                                      });
                                    }}
                                    className="p-2.5 rounded-lg border bg-[#26193A] border-[#C084FC]/50 hover:border-[#F0C45A] text-left cursor-pointer"
                                  >
                                    <div className="font-display text-xs font-bold text-[#FAF2E1]">
                                      {loc.name}
                                    </div>
                                    <div className="text-[10.5px] text-[#C4B5FD] mt-0.5">
                                      Transformaciones de Mim: {loc.allies.length}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })() : chosenFate && isMimArchimedes ? (() => {
                const merlins = targetPlayer.locations.flatMap((l, li) =>
                  l.heroes
                    .filter((h) => h.isMerlinTransformation)
                    .map((h) => ({ locIdx: li, locName: l.name, hero: h }))
                );
                const deckEmpty = (targetPlayer.merlinDeck?.length ?? 0) === 0;
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#C4B5FD]">
                      Arquímedes — elige una Transformación de Merlín en el Reino para sustituirla por la carta superior del mazo de Merlín y barajar la anterior de vuelta:
                    </div>
                    {merlins.length === 0 || deckEmpty ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        {merlins.length === 0
                          ? 'No hay Transformaciones de Merlín en juego — descartar sin efecto'
                          : 'El mazo de Merlín está vacío — descartar sin efecto'}
                      </button>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {merlins.map((m) => (
                          <button
                            key={`mim_arch_${m.hero.uid}`}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, m.locIdx, {
                                mimArchimedesTarget: { locIdx: m.locIdx, heroUid: m.hero.uid },
                              });
                            }}
                            className="p-3 rounded-lg border bg-[#26193A] border-[#C084FC]/50 hover:border-[#F0C45A] text-left cursor-pointer"
                          >
                            <div className="font-display text-xs font-bold text-[#FAF2E1]">
                              Intercambiar a {m.hero.name}
                            </div>
                            <div className="text-[11px] text-[#C4B5FD] mt-0.5">
                              En {m.locName} (baraja {m.hero.name} en el mazo de Merlín)
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isMimGermMerlin ? (() => {
                const mimAllies = targetPlayer.locations.flatMap((l, li) =>
                  l.allies
                    .filter((a) => a.isMimTransformation)
                    .map((a) => ({ locIdx: li, locName: l.name, ally: a }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#C4B5FD]">
                      Merlín Germen — elige una Transformación de Madam Mim en su Reino para descartarla:
                    </div>
                    {mimAllies.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Transformaciones de Mim en el Reino — descartar sin efecto
                      </button>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {mimAllies.map((entry) => {
                          const thumb = ASSETS.fullCardImages[entry.ally.defId];
                          return (
                            <button
                              key={`mim_germ_${entry.ally.uid}`}
                              type="button"
                              onClick={() => {
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, entry.locIdx, {
                                  mimGermTarget: { locIdx: entry.locIdx, allyUid: entry.ally.uid },
                                });
                              }}
                              className="p-2.5 rounded-lg border text-left bg-[#26193A] border-[#C084FC]/50 hover:border-[#F0C45A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                            >
                              {thumb && (
                                <img
                                  src={thumb}
                                  alt={entry.ally.name}
                                  referrerPolicy="no-referrer"
                                  className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">
                                  Descartar {entry.ally.name}
                                </div>
                                <div className="text-[11px] text-[#C4B5FD]">En {entry.locName}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && (isMimBirdArthur || isMimMerlinReturn) ? (() => {
                const desc = isMimBirdArthur
                  ? `Madam Mim descarta toda su mano (${pluralize(targetPlayer.hand.length, 'carta', 'cartas')}) y roba solo 2 cartas.`
                  : (targetPlayer.merlinDiscard?.length ?? 0) > 0
                    ? `Devuelve aleatoriamente 1 Transformación de Merlín derrotada (${targetPlayer.merlinDiscard?.length ?? 0} disponible(s)) y barájala en el mazo de Merlín.`
                    : 'No hay Transformaciones de Merlín derrotadas todavía — se descartará sin efecto.';
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#C4B5FD]">{chosenFate.name}</div>
                    <p className="text-xs text-[#DED4C1]">{desc}</p>
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0, {});
                      }}
                      className="w-full py-2.5 px-4 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer shadow"
                    >
                      Aplicar {chosenFate.name}
                    </button>
                  </div>
                );
              })() : chosenFate && isGastonBeOurGuest ? (() => {
                const discHeroes = targetPlayer.fateDiscard.filter((c) => c.type === 'hero');
                const activeHero =
                  discHeroes.find((h) => h.uid === gastonBeOurGuestHeroUid) ?? discHeroes[0];
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F6D79A]">
                      ¡Qué Festín! — elige un Héroe de la pila de descartes de Destino y colócalo en cualquier locación:
                    </div>
                    {discHeroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full py-2.5 px-4 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                      >
                        Sin Héroes en descarte — descartar
                      </button>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {discHeroes.map((h) => (
                            <button
                              key={`gs_bog_${h.uid}`}
                              type="button"
                              onClick={() => setGastonBeOurGuestHeroUid(h.uid)}
                              className={`p-2 rounded-lg border text-left text-xs cursor-pointer ${
                                activeHero?.uid === h.uid
                                  ? 'bg-[#422814] border-[#F5C569] text-white font-bold'
                                  : 'bg-[#1D1529] border-white/15 text-[#DED4C1] hover:border-[#E6BE78]/60'
                              }`}
                            >
                              <div>{h.name}</div>
                              <div className="text-[10px] opacity-80">Fuerza {h.strength ?? 0}</div>
                            </button>
                          ))}
                        </div>
                        {activeHero && (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {targetPlayer.locations.map((loc, li) => (
                              <button
                                key={`gs_bog_loc_${loc.id}`}
                                type="button"
                                onClick={() => {
                                  const hUid = activeHero.uid;
                                  setGastonBeOurGuestHeroUid(null);
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, li, { reviveHeroUid: hUid });
                                }}
                                className="p-2.5 rounded-lg border bg-[#2E1C10] border-[#C98E4B]/60 hover:border-[#F5CE6B] text-left cursor-pointer"
                              >
                                <div className="font-display text-xs font-bold text-[#FAF2E1]">
                                  {loc.name}
                                </div>
                                <div className="text-[10px] text-[#E6BE78]">
                                  Obstáculos: {loc.obstacles ?? 0}/2
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })() : chosenFate && (isGastonManyBooks || isGastonSavingLife) ? (() => {
                const missingLocs = targetPlayer.locations
                  .map((l, li) => ({ l, li, missing: Math.max(0, 2 - (l.obstacles ?? 0)) }))
                  .filter((x) => x.missing > 0);
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F6D79A]">
                      {isGastonSavingLife
                        ? 'Salvándome la Vida — elige una locación para volver a colocar TODOS sus Obstáculos:'
                        : '¡Nunca Había Visto Tantos Libros! — elige dónde volver a colocar 1 Obstáculo:'}
                    </div>
                    {missingLocs.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full py-2.5 px-4 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                      >
                        Los 8 Obstáculos ya están en juego — descartar
                      </button>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {missingLocs.map(({ l, li, missing }) => (
                          <button
                            key={`gs_rep_${li}`}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, li, { gastonReplaceLocations: [li] });
                            }}
                            className="p-2.5 rounded-lg border bg-[#2E1C10] border-[#C98E4B]/60 hover:border-[#F5CE6B] text-left cursor-pointer"
                          >
                            <div className="font-display text-xs font-bold text-[#FAF2E1]">
                              {l.name}
                            </div>
                            <div className="text-[10.5px] text-[#E6BE78]">
                              {l.obstacles ?? 0}/2 → +{isGastonSavingLife ? missing : 1}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isGastonMassaging ? (() => {
                const maxCanPlace = Math.min(2, Math.max(0, 8 - getGastonRemainingObstacles(targetPlayer)));
                const countChosenFor = (li: number) => gastonMassagingPicks.filter((x) => x === li).length;
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F6D79A]">
                      Masajeándome los Pies — selecciona {maxCanPlace} espacio(s) para volver a colocar Obstáculos ({gastonMassagingPicks.length}/{maxCanPlace}):
                    </div>
                    {maxCanPlace === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full py-2.5 px-4 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                      >
                        Los 8 Obstáculos ya están en juego — descartar
                      </button>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {targetPlayer.locations.map((l, li) => {
                            const cur = l.obstacles ?? 0;
                            const added = countChosenFor(li);
                            const canAdd = cur + added < 2 && gastonMassagingPicks.length < maxCanPlace;
                            return (
                              <button
                                key={`gs_mass_${li}`}
                                type="button"
                                onClick={() => {
                                  if (canAdd) {
                                    setGastonMassagingPicks((prev) => [...prev, li]);
                                  } else if (added > 0) {
                                    setGastonMassagingPicks((prev) => {
                                      const i = prev.indexOf(li);
                                      return i >= 0 ? [...prev.slice(0, i), ...prev.slice(i + 1)] : prev;
                                    });
                                  }
                                }}
                                disabled={!canAdd && added === 0}
                                className={`p-2.5 rounded-lg border text-left cursor-pointer ${
                                  added > 0
                                    ? 'bg-[#422814] border-[#F5C569] text-white'
                                    : canAdd
                                      ? 'bg-[#2E1C10] border-[#C98E4B]/50 hover:border-[#F5CE6B] text-[#FAF2E1]'
                                      : 'bg-[#17121E] border-white/10 text-[#6F647B] cursor-not-allowed'
                                }`}
                              >
                                <div className="font-display text-xs font-bold">{l.name}</div>
                                <div className="text-[10.5px] text-[#E6BE78]">
                                  {cur}/2{added > 0 ? ` (+${added})` : ''}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          disabled={gastonMassagingPicks.length < maxCanPlace}
                          onClick={() => {
                            const picks = [...gastonMassagingPicks];
                            setGastonMassagingPicks([]);
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, picks[0] ?? 0, {
                              gastonReplaceLocations: picks,
                            });
                          }}
                          className="w-full py-2.5 px-4 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] disabled:opacity-40 text-[#140F1A] cursor-pointer"
                        >
                          Confirmar ({gastonMassagingPicks.length}/{maxCanPlace})
                        </button>
                      </>
                    )}
                  </div>
                );
              })() : chosenFate && (isGastonItIsYou || isGastonTheRose) ? (() => {
                const desc = isGastonItIsYou
                  ? 'Vuelve a colocar 1 Obstáculo en cada locación de Gastón que tenga espacio (máx. 2 por locación).'
                  : 'Se juega la otra carta de Destino revelada, luego se roban 2 cartas más (juegas 1 y descartas la otra) y al final Gastón retira 1 Obstáculo.';
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F6D79A]">{chosenFate.name}</div>
                    <p className="text-xs text-[#DED4C1]">{desc}</p>
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0, {});
                      }}
                      className="w-full py-2.5 px-4 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer shadow"
                    >
                      Aplicar {chosenFate.name}
                    </button>
                  </div>
                );
              })() : chosenFate && (isGastonMagicMirror || isGastonInvention) ? (() => {
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F6D79A]">
                      {isGastonMagicMirror
                        ? 'Espejo Mágico — elige dónde jugar a la Bestia (luego baraja todo el descarte en el mazo de Destino):'
                        : 'El Invento de Maurice — elige dónde colocar este Objeto (los Aliados allí pierden 1 de Fuerza):'}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {targetPlayer.locations.map((loc, li) => (
                        <button
                          key={`gs_mm_${loc.id}`}
                          type="button"
                          onClick={() => {
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, li, {});
                          }}
                          className="p-2.5 rounded-lg border bg-[#2E1C10] border-[#C98E4B]/60 hover:border-[#F5CE6B] text-left cursor-pointer"
                        >
                          <div className="font-display text-xs font-bold text-[#FAF2E1]">
                            {loc.name}
                          </div>
                          <div className="text-[10px] text-[#E6BE78]">
                            Aliados: {loc.allies.length} · Obst.: {loc.obstacles ?? 0}/2
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })() : chosenFate && isHakunaMatata ? (() => {
                const revivableFromSucc = (targetPlayer.successionPile ?? []).filter(
                  (h) => (h.strength ?? 0) <= 3
                );
                const realmHeroes = targetPlayer.locations.flatMap((l, lIdx) =>
                  l.heroes.map((h) => ({ fromLocIdx: lIdx, locName: l.name, hero: h }))
                );
                return (
                  <div className="space-y-3 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F59E42]">
                      Hakuna Matata — elige revivir un Héroe (Fuerza ≤ 3) de Sucesión o mover un Héroe:
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={revivableFromSucc.length === 0}
                        onClick={() => setHakunaMode('revive')}
                        className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer disabled:opacity-40 ${
                          hakunaMode === 'revive' && revivableFromSucc.length > 0
                            ? 'bg-[#D97736] text-[#1D0B04] border-[#F59E42]'
                            : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                        }`}
                      >
                        Revivir de Sucesión ({revivableFromSucc.length})
                      </button>
                      <button
                        type="button"
                        disabled={realmHeroes.length === 0}
                        onClick={() => setHakunaMode('move')}
                        className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer disabled:opacity-40 ${
                          hakunaMode === 'move' || revivableFromSucc.length === 0
                            ? 'bg-[#D97736] text-[#1D0B04] border-[#F59E42]'
                            : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                        }`}
                      >
                        Mover Héroe ({realmHeroes.length})
                      </button>
                    </div>
                    {revivableFromSucc.length === 0 && realmHeroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0, {});
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        Sin objetivos válidos — descartar Hakuna Matata sin efecto
                      </button>
                    ) : hakunaMode === 'revive' && revivableFromSucc.length > 0 ? (
                      <div className="space-y-2">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {revivableFromSucc.map((h) => (
                            <FateCardView
                              key={`hm_rev_${h.uid}`}
                              card={h}
                              selected={hakunaReviveUid === h.uid}
                              size="modal"
                              onClick={() => setHakunaReviveUid(h.uid)}
                            />
                          ))}
                        </div>
                        {hakunaReviveUid && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {targetPlayer.locations.map((destLoc, destIdx) => (
                              <button
                                key={`hm_dest_${destIdx}`}
                                type="button"
                                disabled={destLoc.locked}
                                onClick={() => {
                                  const uid = hakunaReviveUid;
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, destIdx, {
                                    hakunaMatata: { mode: 'revive', heroUid: uid },
                                  });
                                }}
                                className="px-3 py-1.5 rounded font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer disabled:opacity-40"
                              >
                                Jugar en {destLoc.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {!hakunaMovePick ? (
                          <div className="flex flex-wrap gap-2">
                            {realmHeroes.map((rh) => (
                              <button
                                key={`hm_mv_${rh.hero.uid}`}
                                type="button"
                                onClick={() =>
                                  setHakunaMovePick({
                                    fromLocIdx: rh.fromLocIdx,
                                    heroUid: rh.hero.uid,
                                    name: rh.hero.name,
                                  })
                                }
                                className="px-3 py-1.5 rounded-md text-xs font-bold bg-[#2B2018] border border-[#F59E42]/60 text-[#FAF2E1] hover:border-[#FDE6B8] cursor-pointer"
                              >
                                {rh.hero.name} ({rh.locName})
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {targetPlayer.locations.map((destLoc, destIdx) => {
                              if (destIdx === hakunaMovePick.fromLocIdx || destLoc.locked) return null;
                              return (
                                <button
                                  key={`hm_mvdest_${destIdx}`}
                                  type="button"
                                  onClick={() => {
                                    const mv = hakunaMovePick;
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, destIdx, {
                                      hakunaMatata: {
                                        mode: 'move',
                                        fromLocIdx: mv.fromLocIdx,
                                        heroUid: mv.heroUid,
                                        toLocIdx: destIdx,
                                      },
                                    });
                                  }}
                                  className="px-3 py-1.5 rounded font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                                >
                                  Mover {hakunaMovePick.name} → {destLoc.name}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              onClick={() => setHakunaMovePick(null)}
                              className="px-3 py-1.5 rounded text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              Atrás
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })() : chosenFate && isMakeshiftBalloon ? (
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#F0CF7A]">
                    Globo Improvisado — vincúlalo a un Héroe (+2 Fuerza) y muévelo opcionalmente a
                    cualquier locación:
                  </div>
                  {balloonHeroes.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0, {});
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Héroes en el Reino — descartar sin efecto
                    </button>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {balloonHeroes.map(({ locIdx, locName, hero, str }) => {
                          const selected = balloonHeroUid === hero.uid;
                          const thumb = ASSETS.fullCardImages[hero.defId];
                          return (
                            <button
                              key={`mb_${hero.uid}`}
                              type="button"
                              onClick={() => setBalloonHeroUid(hero.uid)}
                              className={`p-2.5 rounded-lg border text-left cursor-pointer flex items-center gap-2.5 transition-all ${
                                selected
                                  ? 'bg-[#3A2A1A] border-[#F0CF7A] text-[#FAF2E1]'
                                  : 'bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D] hover:bg-[#FAF1DC]'
                              }`}
                            >
                              {thumb && (
                                <img
                                  src={thumb}
                                  alt={hero.name}
                                  referrerPolicy="no-referrer"
                                  className="w-9 aspect-[63/88] rounded object-cover shrink-0 border border-[#B89D6D]"
                                />
                              )}
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">
                                  {hero.name} (Fuerza {str} → {str + 2})
                                </div>
                                <div
                                  className={`text-[11px] ${
                                    selected ? 'text-[#F0CF7A]' : 'text-[#5A4834]'
                                  }`}
                                >
                                  En {locName} · {locIdx >= 0 ? 'Elegir destino →' : ''}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {balloonHeroUid && (() => {
                        const chosenEntry = balloonHeroes.find((e) => e.hero.uid === balloonHeroUid);
                        if (!chosenEntry) return null;
                        return (
                          <div className="p-3 rounded-lg bg-[#231B2E] border border-[#C9A24B]/45 space-y-2">
                            <div className="text-xs font-semibold text-[#FAF2E1]">
                              ¿Mover a {chosenEntry.hero.name} a otra locación?
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, chosenEntry.locIdx, {
                                    makeshiftBalloon: {
                                      heroUid: chosenEntry.hero.uid,
                                    },
                                  });
                                }}
                                className="px-3 py-1.5 rounded text-xs font-semibold bg-[#18121F] border border-white/20 text-[#EAE0CC] hover:border-[#F0CF7A] cursor-pointer"
                              >
                                Dejar en {chosenEntry.locName}
                              </button>
                              {targetPlayer.locations.map((loc, destIdx) => {
                                if (destIdx === chosenEntry.locIdx || loc.locked) return null;
                                return (
                                  <button
                                    key={`mb_dest_${destIdx}`}
                                    type="button"
                                    onClick={() => {
                                      resetFateLocal();
                                      onConfirmFate(chosenFate.uid, destIdx, {
                                        makeshiftBalloon: {
                                          heroUid: chosenEntry.hero.uid,
                                          toLocIdx: destIdx,
                                        },
                                      });
                                    }}
                                    className="px-3 py-1.5 rounded font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                                  >
                                    → {loc.name}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })()}
                    </>
                  )}
                </div>
              ) : chosenFate && isWoodlandCreatures ? (
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Criaturas del Bosque — mano revelada de {targetDef.name}. Elige 1 carta para
                    descartar:
                  </div>
                  {targetPlayer.hand.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0);
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      {targetDef.name} no tiene cartas en mano — descartar sin efecto
                    </button>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {targetPlayer.hand.map((hc) => (
                        <VillainCardView
                          key={`woodland_${hc.uid}`}
                          card={hc}
                          villainId={targetPlayer.villainId}
                          size="modal"
                          onClick={() => {
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, 0, { woodlandDiscardCardUid: hc.uid });
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : chosenFate && isLovesFirstKiss ? (
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Primer Beso de Amor — {targetDef.name} pierde 1 Veneno (actual:{' '}
                    {targetPlayer.poison ?? 0}). Además, elige un Héroe del descarte de Destino para
                    devolverlo a la parte superior de su mazo de Destino:
                  </div>
                  {(() => {
                    const discardHeroes = targetPlayer.fateDiscard.filter((f) => f.type === 'hero');
                    if (discardHeroes.length === 0) {
                      return (
                        <button
                          type="button"
                          onClick={() => {
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, 0);
                          }}
                          className="w-full p-3 rounded-lg border bg-[#D4A64A] hover:bg-[#ECC46C] text-xs font-display font-bold text-[#140F1A] cursor-pointer"
                        >
                          Aplicar Primer Beso de Amor (-1 Veneno; sin Héroes en descarte)
                        </button>
                      );
                    }
                    return (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {discardHeroes.map((dh) => (
                          <FateCardView
                            key={`lfk_${dh.uid}`}
                            card={dh}
                            size="modal"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, 0, { lovesFirstKissHeroUid: dh.uid });
                            }}
                          />
                        ))}
                      </div>
                    );
                  })()}
                </div>
              ) : chosenFate && isLightningBolt ? (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Rayo de Zeus — elige una locación para atrapar a todos los Titanes allí:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {targetPlayer.locations.map((loc, idx) => {
                      const untrappedCount = loc.allies.filter(
                        (a) => a.type === 'titan' && !a.trapped
                      ).length;
                      return (
                        <button
                          key={`bolt_${loc.id}`}
                          type="button"
                          onClick={() => {
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, idx);
                          }}
                          className={`p-3 rounded-lg border text-left cursor-pointer ${
                            untrappedCount > 0
                              ? 'bg-[#172838] border-sky-400/60 hover:border-[#F0C45A]'
                              : 'bg-[#20192A] border-white/15 hover:border-white/35'
                          }`}
                        >
                          <div className="font-display text-xs font-bold text-[#FAF2E1]">
                            {loc.name}
                          </div>
                          <div className="text-[11px] text-sky-300 mt-0.5">
                            Titanes libres aquí: {untrappedCount}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : chosenFate && isGospelTruth ? (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    La Pura Verdad — descarta un Aliado u Objeto del Reino de {targetDef.name} (los
                    Titanes no pueden ser elegidos):
                  </div>
                  {gospelTruthTargets.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0);
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Aliados ni Objetos elegibles — descartar {chosenFate.name} sin efecto
                    </button>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {gospelTruthTargets.map((entry) => {
                        const thumb = ASSETS.fullCardImages[entry.card.defId];
                        return (
                          <button
                            key={`${entry.card.uid}_${entry.locIdx}`}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, entry.locIdx, {
                                gospelTruthTarget: {
                                  locIdx: entry.locIdx,
                                  cardUid: entry.card.uid,
                                  cardKind: entry.cardKind,
                                  attachedToAllyUid: entry.attachedToAllyUid,
                                  hostHeroUid: entry.hostHeroUid,
                                },
                              });
                            }}
                            className="p-2.5 rounded-lg border text-left bg-[#231B2E] border-sky-400/50 hover:border-[#F0C45A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={entry.card.name}
                                referrerPolicy="no-referrer"
                                className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">
                                Descartar {entry.card.name}
                              </div>
                              <div className="text-[11px] text-[#BEB3C7]">
                                {entry.cardKind === 'ally' ? 'Aliado' : 'Objeto'} · {entry.locName}
                                {entry.attachedToAllyName
                                  ? ` (en ${entry.attachedToAllyName})`
                                  : entry.hostHeroName
                                    ? ` (en ${entry.hostHeroName})`
                                    : ''}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : chosenFate && isGoTheDistance ? (() => {
                const movableTitans = getUntrappedMovableTitans(targetPlayer, 2, true);
                const movableHeroes: Array<{
                  locIdx: number;
                  locName: string;
                  heroUid: string;
                  name: string;
                }> = [];
                targetPlayer.locations.forEach((loc, idx) => {
                  if (loc.locked || hasHydrosAtLocation(loc)) return;
                  loc.heroes.forEach((h) =>
                    movableHeroes.push({
                      locIdx: idx,
                      locName: loc.name,
                      heroUid: h.uid,
                      name: h.name,
                    })
                  );
                });
                const effectiveMode: 'titan' | 'hero' =
                  goDistanceMode === 'titan' && movableTitans.length > 0
                    ? 'titan'
                    : movableHeroes.length > 0
                      ? 'hero'
                      : 'titan';
                const pickedTitan =
                  movableTitans.find((t) => t.titan.uid === goDistancePickUid) ?? movableTitans[0];
                const pickedHero =
                  movableHeroes.find((h) => h.heroUid === goDistancePickUid) ?? movableHeroes[0];

                return (
                  <div className="space-y-2.5 pt-2 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#E8D5AE]">
                      Al Fin Llegaré — mueve un Titán libre 1 o 2 locaciones (ignora habilidades de
                      Héroes y Titanes) o mueve un Héroe a cualquier locación:
                    </div>
                    {movableTitans.length === 0 && movableHeroes.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetFateLocal();
                          onConfirmFate(chosenFate.uid, 0);
                        }}
                        className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                      >
                        No hay Titanes libres ni Héroes movibles — descartar sin efecto
                      </button>
                    ) : (
                      <>
                        <div className="flex flex-wrap gap-2">
                          {movableTitans.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                setGoDistanceMode('titan');
                                setGoDistancePickUid(null);
                              }}
                              className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                                effectiveMode === 'titan'
                                  ? 'bg-[#38BDF8] border-[#38BDF8] text-[#0C141F]'
                                  : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                              }`}
                            >
                              Mover un Titán libre ({movableTitans.length})
                            </button>
                          )}
                          {movableHeroes.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                setGoDistanceMode('hero');
                                setGoDistancePickUid(null);
                              }}
                              className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                                effectiveMode === 'hero'
                                  ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                                  : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                              }`}
                            >
                              Mover un Héroe ({movableHeroes.length})
                            </button>
                          )}
                        </div>

                        {effectiveMode === 'titan' && pickedTitan && (
                          <div className="space-y-2">
                            <div className="flex flex-wrap gap-1.5">
                              {movableTitans.map((t) => (
                                <button
                                  key={t.titan.uid}
                                  type="button"
                                  onClick={() => setGoDistancePickUid(t.titan.uid)}
                                  className={`px-2.5 py-1.5 rounded text-[11px] font-semibold border cursor-pointer ${
                                    pickedTitan.titan.uid === t.titan.uid
                                      ? 'bg-[#38BDF8] border-[#38BDF8] text-[#0C141F]'
                                      : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                                  }`}
                                >
                                  {t.titan.name} ({t.locName})
                                </button>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {pickedTitan.destinations.map((destIdx) => (
                                <button
                                  key={`gtd_t_${destIdx}`}
                                  type="button"
                                  onClick={() => {
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, destIdx, {
                                      goDistanceChoice: {
                                        mode: 'titan',
                                        fromLocIdx: pickedTitan.locIdx,
                                        titanUid: pickedTitan.titan.uid,
                                        toLocIdx: destIdx,
                                      },
                                    });
                                  }}
                                  className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#0284C7] hover:bg-[#0EA5E9] text-white cursor-pointer"
                                >
                                  Mover {pickedTitan.titan.name} →{' '}
                                  {targetPlayer.locations[destIdx].name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {effectiveMode === 'hero' && pickedHero && (
                          <div className="space-y-2">
                            <div className="flex flex-wrap gap-1.5">
                              {movableHeroes.map((h) => (
                                <button
                                  key={h.heroUid}
                                  type="button"
                                  onClick={() => setGoDistancePickUid(h.heroUid)}
                                  className={`px-2.5 py-1.5 rounded text-[11px] font-semibold border cursor-pointer ${
                                    pickedHero.heroUid === h.heroUid
                                      ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                                      : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                                  }`}
                                >
                                  {h.name} ({h.locName})
                                </button>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {targetPlayer.locations.map((destLoc, destIdx) => {
                                if (destLoc.locked || destIdx === pickedHero.locIdx) return null;
                                return (
                                  <button
                                    key={`gtd_h_${destIdx}`}
                                    type="button"
                                    onClick={() => {
                                      resetFateLocal();
                                      onConfirmFate(chosenFate.uid, destIdx, {
                                        goDistanceChoice: {
                                          mode: 'hero',
                                          fromLocIdx: pickedHero.locIdx,
                                          heroUid: pickedHero.heroUid,
                                          toLocIdx: destIdx,
                                        },
                                      });
                                    }}
                                    className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                                  >
                                    Mover {pickedHero.name} → {destLoc.name}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })() : chosenFate && isOnceUponADream ? (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Elige una Maldición en una locación con un Héroe para descartarla:
                  </div>
                  {discardableCurses.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0);
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Maldiciones en locaciones con Héroes — descartar {chosenFate.name} sin efecto
                    </button>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {discardableCurses.map((entry) => {
                        const thumb = ASSETS.fullCardImages[entry.defId];
                        return (
                          <button
                            key={entry.uid}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, entry.locIdx, {
                                targetCurseUid: entry.uid,
                              });
                            }}
                            className="p-2.5 rounded-lg border text-left bg-[#1A2B24] border-[#34D399]/60 hover:border-[#F0C45A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={entry.name}
                                referrerPolicy="no-referrer"
                                className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">
                                Descartar {entry.name}
                              </div>
                              <div className="text-[11px] text-[#A7F3D0]">En {entry.locName}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : chosenFate && isSplittingHeadache ? (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Elige un Objeto en el Reino de {targetDef.name} para descartar:
                  </div>
                  {discardableItems.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0);
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Objetos en juego — descartar {chosenFate.name} sin efecto
                    </button>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {discardableItems.map((entry) => {
                        const thumb = ASSETS.fullCardImages[entry.item.defId];
                        return (
                          <button
                            key={`${entry.locIdx}_${entry.item.uid}_${entry.attachedToAllyUid ?? ''}`}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, entry.locIdx, {
                                targetItemRef: {
                                  locIdx: entry.locIdx,
                                  itemUid: entry.item.uid,
                                  attachedToAllyUid: entry.attachedToAllyUid,
                                },
                              });
                            }}
                            className="p-2.5 rounded-lg border text-left bg-[#2E2030] border-[#E57A82]/60 hover:border-[#F0C45A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={entry.item.name}
                                referrerPolicy="no-referrer"
                                className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">
                                Descartar {entry.item.name}
                              </div>
                              <div className="text-[11px] text-[#B8ACBF]">
                                {entry.attachedToAllyName
                                  ? `Vinculado a ${entry.attachedToAllyName} (${entry.locName})`
                                  : `En ${entry.locName}`}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : chosenFate && isMomeRaths ? (
                <div className="space-y-3 pt-2 border-t border-white/10">
                  {targetAllies.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0);
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Aliados (no-Arco) para mover — descartar {chosenFate.name}
                    </button>
                  ) : (
                    <>
                      <div className="text-xs font-semibold text-[#E8D5AE]">
                        1. Elige qué Aliado de {targetDef.name} mover:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {targetAllies.map((a) => {
                          const sel = activeMomeAlly?.uid === a.uid;
                          const thumb = ASSETS.fullCardImages[a.defId];
                          return (
                            <button
                              key={a.uid}
                              type="button"
                              onClick={() => setSelectedFateAllyUid(a.uid)}
                              className={`p-2.5 rounded-lg border text-left flex items-center gap-2.5 cursor-pointer ${
                                sel
                                  ? 'bg-[#2E233E] border-[#F0C45A] text-white'
                                  : 'bg-[#20192A] border-white/12 text-[#D5C9DE]'
                              }`}
                            >
                              {thumb && (
                                <img
                                  src={thumb}
                                  alt={a.name}
                                  referrerPolicy="no-referrer"
                                  className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">{a.name}</div>
                                <div className="text-[11px] text-[#A89BB4]">En {a.locName}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {activeMomeAlly && (
                        <div className="space-y-2">
                          <div className="text-xs font-semibold text-[#E8D5AE]">
                            2. Mover a {activeMomeAlly.name} a otra locación:
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {targetPlayer.locations.map((loc, idx) =>
                              loc.locked || idx === activeMomeAlly.locIdx ? null : (
                                <button
                                  key={loc.id}
                                  type="button"
                                  onClick={() => {
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, idx, {
                                      targetAllyUid: activeMomeAlly.uid,
                                    });
                                  }}
                                  className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                                >
                                  {loc.name}
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : chosenFate && isRabbitHole && aliceLocIdx >= 0 ? (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Alicia ya está en {targetPlayer.locations[aliceLocIdx].name}. Elige un Aliado en
                    su locación para descartar:
                  </div>
                  {alliesAtAlice.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, aliceLocIdx);
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Aliados en la locación de Alicia — resolver sin descarte
                    </button>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {alliesAtAlice.map((a) => {
                        const thumb = ASSETS.fullCardImages[a.defId];
                        return (
                          <button
                            key={a.uid}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, aliceLocIdx, { targetAllyUid: a.uid });
                            }}
                            className="p-2.5 rounded-lg border text-left bg-[#2E2030] border-[#F07590]/60 hover:border-[#F0C45A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={a.name}
                                referrerPolicy="no-referrer"
                                className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">Descartar {a.name}</div>
                              <div className="text-[11px] text-[#B8ACBF]">
                                Fuerza {a.strength ?? 1}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : chosenFate && isTreachery ? (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Traición hace que {targetDef.name} pierda 2 de Poder (tiene {targetPlayer.power}).
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      resetFateLocal();
                      onConfirmFate(chosenFate.uid, 0);
                    }}
                    className="w-full p-3 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                  >
                    Aplicar Traición (-2 Poder a {targetDef.name})
                  </button>
                </div>
              ) : chosenFate && isCrushingBlow ? (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Elige un Aliado de {targetDef.name} con Fuerza 3 o menos para descartar:
                  </div>
                  {crushingBlowAllies.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0);
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      No hay Aliados con Fuerza 3 o menos — descartar {chosenFate.name} sin efecto
                    </button>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {crushingBlowAllies.map((entry) => {
                        const thumb = ASSETS.fullCardImages[entry.ally.defId];
                        return (
                          <button
                            key={entry.ally.uid}
                            type="button"
                            onClick={() => {
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, entry.locIdx, {
                                targetAllyUid: entry.ally.uid,
                              });
                            }}
                            className="p-2.5 rounded-lg border text-left bg-[#2E2030] border-[#E5B454]/60 hover:border-[#F0C45A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={entry.ally.name}
                                referrerPolicy="no-referrer"
                                className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">
                                Descartar {entry.ally.name}
                              </div>
                              <div className="text-[11px] text-[#B8ACBF]">
                                En {entry.locName} · Fuerza {entry.strength}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : chosenFate && (isImLate || isNarrowEscape || isReturnToForm || isCruellaTwilightBark) ? (
                <div className="space-y-3 pt-2 border-t border-white/10">
                  {revivableHeroes.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetFateLocal();
                        onConfirmFate(chosenFate.uid, 0);
                      }}
                      className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                    >
                      {isImLate
                        ? `No hay Héroes de Fuerza 3 o menos en el descarte — descartar ${chosenFate.name}`
                        : isReturnToForm
                          ? `No hay Héroes de Fuerza 4 o menos en el descarte — descartar ${chosenFate.name}`
                          : `No hay Héroes en el descarte de Destino — descartar ${chosenFate.name}`}
                    </button>
                  ) : (
                    <>
                      <div className="text-xs font-semibold text-[#E8D5AE]">
                        {isImLate
                          ? '1. Elige un Héroe (Fuerza 3 o menos) del descarte de Destino para revivir:'
                          : isReturnToForm
                            ? '1. Elige un Héroe (Fuerza 4 o menos) del descarte de Destino para jugarlo en la locación de Úrsula:'
                            : '1. Elige un Héroe del descarte de Destino para jugarlo gratis:'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {revivableHeroes.map((h) => {
                          const sel = activeReviveHero?.uid === h.uid;
                          const thumb = ASSETS.fullCardImages[h.defId];
                          return (
                            <button
                              key={h.uid}
                              type="button"
                              onClick={() => {
                                setSelectedReviveHeroUid(h.uid);
                                setStealItemLocIdx(null);
                              }}
                              className={`p-2.5 rounded-lg border text-left flex items-center gap-2.5 cursor-pointer ${
                                sel
                                  ? 'bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D]'
                                  : 'bg-[#20192A] border-white/12 text-[#EAE0CC]'
                              }`}
                            >
                              {thumb && (
                                <img
                                  src={thumb}
                                  alt={h.name}
                                  referrerPolicy="no-referrer"
                                  className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">{h.name}</div>
                                <div className="text-[11px] opacity-75">
                                  Fuerza {h.strength ?? 1}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {activeReviveHero &&
                        activeReviveHero.effectKey === 'steal_item_on_enter' &&
                        stealItemLocIdx !== null && (() => {
                          const sItems = getStealableItemsAtLocation(targetPlayer, stealItemLocIdx);
                          const sLoc = targetPlayer.locations[stealItemLocIdx];
                          return (
                            <div className="space-y-2 pb-2 border-b border-white/10">
                              <div className="text-xs font-semibold text-[#F5DC9B]">
                                {activeReviveHero.name} en {sLoc.name} — Opcional: roba un Objeto aquí:
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {sItems.map((entry) => (
                                  <button
                                    key={`${entry.item.uid}_${entry.attachedToAllyUid ?? ''}`}
                                    type="button"
                                    onClick={() => {
                                      const locIdx = stealItemLocIdx;
                                      resetFateLocal();
                                      onConfirmFate(chosenFate.uid, locIdx, {
                                        reviveHeroUid: activeReviveHero.uid,
                                        targetItemRef: {
                                          locIdx: entry.locIdx,
                                          itemUid: entry.item.uid,
                                          attachedToAllyUid: entry.attachedToAllyUid,
                                        },
                                      });
                                    }}
                                    className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#8E1A35] hover:bg-[#A82442] text-white cursor-pointer"
                                  >
                                    Robar {entry.item.name}
                                    {entry.attachedToAllyName ? ` (${entry.attachedToAllyName})` : ''}
                                  </button>
                                ))}
                                <button
                                  type="button"
                                  onClick={() => {
                                    const locIdx = stealItemLocIdx;
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, locIdx, {
                                      reviveHeroUid: activeReviveHero.uid,
                                      skipStealItem: true,
                                    });
                                  }}
                                  className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#2B223A] border border-white/20 text-[#EAE0CC] hover:bg-[#3A2E4D] cursor-pointer"
                                >
                                  No robar Objeto
                                </button>
                              </div>
                            </div>
                          );
                        })()}
                      {activeReviveHero && isCruellaTwilightBark ? (
                        <div className="space-y-2.5">
                          <div className="text-xs font-semibold text-[#E8D5AE]">
                            2. Elige locación para jugar a {activeReviveHero.name}:
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {targetPlayer.locations.map((loc, idx) =>
                              loc.locked ? null : (
                                <button
                                  key={`tb_loc_${loc.id}`}
                                  type="button"
                                  onClick={() => {
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, idx, {
                                      cruellaTwilightHeroUid: activeReviveHero.uid,
                                    });
                                  }}
                                  className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                                >
                                  {loc.name}
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      ) : activeReviveHero && isReturnToForm ? (
                        <div className="flex justify-end pt-1">
                          {(() => {
                            const uLocIdx =
                              targetPlayer.currentLocation >= 0
                                ? targetPlayer.currentLocation
                                : 0;
                            const uLocName =
                              targetPlayer.locations[uLocIdx]?.name ?? 'locación de Úrsula';
                            return (
                              <button
                                type="button"
                                onClick={() => {
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, uLocIdx, {
                                    reviveHeroUid: activeReviveHero.uid,
                                  });
                                }}
                                className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                              >
                                Jugar a {activeReviveHero.name} en {uLocName}
                              </button>
                            );
                          })()}
                        </div>
                      ) : activeReviveHero ? (
                        <div className="space-y-2">
                          <div className="text-xs font-semibold text-[#E8D5AE]">
                            2. Jugar a {activeReviveHero.name} en:
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {targetPlayer.locations.map((loc, idx) =>
                              loc.locked ? null : (
                                <button
                                  key={loc.id}
                                  type="button"
                                  onClick={() => {
                                    if (
                                      activeReviveHero.effectKey === 'steal_item_on_enter' &&
                                      getStealableItemsAtLocation(targetPlayer, idx).length > 0 &&
                                      stealItemLocIdx !== idx
                                    ) {
                                      setStealItemLocIdx(idx);
                                      return;
                                    }
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, idx, {
                                      reviveHeroUid: activeReviveHero.uid,
                                    });
                                  }}
                                  className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                                >
                                  {loc.name}
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      ) : null}
                    </>
                  )}
                </div>
              ) : chosenFate ? (
                <div className="space-y-3 pt-2 border-t border-white/10">
                  {isCheshire && targetWickets.length > 0 && (
                    <div className="space-y-2 pb-2 border-b border-white/10">
                      <div className="text-xs font-semibold text-[#F8A9BA]">
                        Opcional — Gato de Cheshire: elige hasta 2 Arcos para volverlos Guardias de
                        Cartas ({validCheshireWickets.length}/2):
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {targetWickets.map((w) => {
                          const checked = validCheshireWickets.includes(w.uid);
                          const atLimit = !checked && validCheshireWickets.length >= 2;
                          return (
                            <button
                              key={w.uid}
                              type="button"
                              disabled={atLimit}
                              onClick={() =>
                                setSelectedWicketUids((prev) =>
                                  prev.includes(w.uid)
                                    ? prev.filter((id) => id !== w.uid)
                                    : [...prev.filter((id) => targetWickets.some((x) => x.uid === id)), w.uid].slice(
                                        0,
                                        2
                                      )
                                )
                              }
                              className={`p-2.5 rounded-lg border text-left flex items-center justify-between gap-2 ${
                                checked
                                  ? 'bg-[#3A1624] border-[#F0C45A] text-white cursor-pointer'
                                  : atLimit
                                    ? 'bg-[#17121E] border-white/10 opacity-45 cursor-not-allowed'
                                    : 'bg-[#231B2E] border-white/15 hover:border-[#C8A253]/60 cursor-pointer'
                              }`}
                            >
                              <div>
                                <div className="text-xs font-bold text-[#FAF2E1]">{w.name}</div>
                                <div className="text-[11px] text-[#B4A7BF]">
                                  Arco en {w.locName} · Fuerza {w.str}
                                </div>
                              </div>
                              <div
                                className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                                  checked
                                    ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                                    : 'border-white/25'
                                }`}
                              >
                                {checked && <Check className="w-3.5 h-3.5" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {isStealItemHero && stealItemLocIdx !== null && (() => {
                    const sLoc = targetPlayer.locations[stealItemLocIdx];
                    const sItems = getStealableItemsAtLocation(targetPlayer, stealItemLocIdx);
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          {chosenFate.name} en {sLoc.name} — Opcional: toma 1 Objeto de aquí (se
                          devuelve al derrotar a {chosenFate.name}):
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {sItems.map((entry) => (
                            <button
                              key={`${entry.item.uid}_${entry.attachedToAllyUid ?? ''}`}
                              type="button"
                              onClick={() => {
                                const locIdx = stealItemLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  targetItemRef: {
                                    locIdx: entry.locIdx,
                                    itemUid: entry.item.uid,
                                    attachedToAllyUid: entry.attachedToAllyUid,
                                  },
                                });
                              }}
                              className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#8E1A35] hover:bg-[#A82442] text-white cursor-pointer"
                            >
                              Robar {entry.item.name}
                              {entry.attachedToAllyName ? ` (${entry.attachedToAllyName})` : ''}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = stealItemLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, { skipStealItem: true });
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#2B223A] border border-white/20 text-[#EAE0CC] hover:bg-[#3A2E4D] cursor-pointer"
                          >
                            No robar Objeto
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isTinkerBell && tinkerBellLocIdx !== null && (() => {
                    const tbLoc = targetPlayer.locations[tinkerBellLocIdx];
                    const tbAllies = tbLoc?.allies.filter((a) => !a.isWicket) ?? [];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Campanilla en {tbLoc.name} — Opcional: elige un Aliado para descartar:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {tbAllies.map((a) => (
                            <button
                              key={a.uid}
                              type="button"
                              onClick={() => {
                                const locIdx = tinkerBellLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, { targetAllyUid: a.uid });
                              }}
                              className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#8E1A35] hover:bg-[#A82442] text-white cursor-pointer"
                            >
                              Descartar {a.name}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = tinkerBellLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, { targetAllyUid: '' });
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#2B223A] border border-white/20 text-[#EAE0CC] hover:bg-[#3A2E4D] cursor-pointer"
                          >
                            No descartar Aliado
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Prince Phillip & Fauna optional checkboxes */}
                  {isPrincePhillip && (
                    <label className="flex items-center gap-2 p-2.5 rounded-lg bg-[#241A2E] border border-[#C8A253]/40 text-xs text-[#F3E6C8] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={princePhillipDiscardAllies}
                        onChange={(e) => setPrincePhillipDiscardAllies(e.target.checked)}
                        className="accent-[#E5B84B] w-4 h-4 shrink-0"
                      />
                      <span>Descartar todos los Aliados de Maléfica en la locación elegida</span>
                    </label>
                  )}

                  {isFauna && (
                    <label className="flex items-center gap-2 p-2.5 rounded-lg bg-[#241A2E] border border-[#C8A253]/40 text-xs text-[#F3E6C8] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={faunaDiscardDreamless}
                        onChange={(e) => setFaunaDiscardDreamless(e.target.checked)}
                        className="accent-[#E5B84B] w-4 h-4 shrink-0"
                      />
                      <span>Descartar Sueño sin Ensueños si está en la locación elegida</span>
                    </label>
                  )}

                  {/* King Stefan 2-step optional Villain move picker */}
                  {isKingStefan && kingStefanLocIdx !== null && (() => {
                    const stefanLoc = targetPlayer.locations[kingStefanLocIdx];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Rey Estéfano en {stefanLoc.name} — Opcional: mueve la ficha de{' '}
                          {targetDef.name} a otra locación:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {targetPlayer.locations.map((mLoc, mIdx) => {
                            if (mLoc.locked || mIdx === targetPlayer.currentLocation) return null;
                            const hasGreenFire = mLoc.curses.some(
                              (c) => c.effectKey === 'curse_green_fire'
                            );
                            return (
                              <button
                                key={`stefan_mv_${mLoc.id}`}
                                type="button"
                                onClick={() => {
                                  const locIdx = kingStefanLocIdx;
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, locIdx, {
                                    moveVillainToLocIdx: mIdx,
                                  });
                                }}
                                className={`px-3 py-2 rounded-md font-display text-xs font-bold cursor-pointer ${
                                  hasGreenFire
                                    ? 'bg-[#1D4E38] hover:bg-[#256348] border border-[#6EE7B7] text-[#ECFDF5]'
                                    : 'bg-[#35264A] hover:bg-[#463362] border border-[#C8A253]/50 text-[#FAF2E1]'
                                }`}
                              >
                                Mover a {mLoc.name}
                                {hasGreenFire ? ' (¡Descarta Fuego Verde!)' : ''}
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = kingStefanLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] hover:bg-[#332744] cursor-pointer"
                          >
                            No mover a {targetDef.name}
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* King Hubert 2-step optional adjacent Ally pull picker */}
                  {isKingHubert && kingHubertLocIdx !== null && (() => {
                    const hubLoc = targetPlayer.locations[kingHubertLocIdx];
                    const adjIndices = [kingHubertLocIdx - 1, kingHubertLocIdx + 1].filter(
                      (i) => i >= 0 && i < targetPlayer.locations.length
                    );
                    const adjWithAllies = adjIndices.filter(
                      (i) => targetPlayer.locations[i].allies.length > 0
                    );
                    return (
                      <div className="space-y-2.5 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Rey Huberto en {hubLoc.name} — Opcional: mueve 1 Aliado desde cada
                          locación adyacente aquí:
                        </div>
                        <div className="space-y-2">
                          {adjWithAllies.map((adjIdx) => {
                            const adjLoc = targetPlayer.locations[adjIdx];
                            const selectedUid = kingHubertMoves[adjIdx] ?? '';
                            return (
                              <div
                                key={`hub_adj_${adjLoc.id}`}
                                className="p-2 rounded-lg bg-[#21182C] border border-white/10 space-y-1.5"
                              >
                                <div className="text-[11px] font-semibold text-[#D8CCB7]">
                                  Desde {adjLoc.name}:
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setKingHubertMoves((prev) => {
                                        const next = { ...prev };
                                        delete next[adjIdx];
                                        return next;
                                      })
                                    }
                                    className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer border ${
                                      !selectedUid
                                        ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                                        : 'bg-[#17121F] border-white/15 text-[#CFC3AE]'
                                    }`}
                                  >
                                    Ninguno
                                  </button>
                                  {adjLoc.allies.map((a) => (
                                    <button
                                      key={a.uid}
                                      type="button"
                                      onClick={() =>
                                        setKingHubertMoves((prev) => ({
                                          ...prev,
                                          [adjIdx]: a.uid,
                                        }))
                                      }
                                      className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer border ${
                                        selectedUid === a.uid
                                          ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                                          : 'bg-[#17121F] border-white/15 text-[#FAF2E1]'
                                      }`}
                                    >
                                      Mover {a.name}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = kingHubertLocIdx;
                              const moves = Object.entries(kingHubertMoves)
                                .filter(([, uid]) => Boolean(uid))
                                .map(([fromStr, allyUid]) => ({
                                  fromLocIdx: Number(fromStr),
                                  allyUid,
                                }));
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, { kingHubertMoves: moves });
                            }}
                            className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                          >
                            Confirmar Rey Huberto en {hubLoc.name}
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Úrsula Fate optional checkboxes & 2-step pickers */}
                  {isFlounder && targetPlayer.villainDiscard.length > 0 && (
                    <label className="flex items-center gap-2 p-2.5 rounded-lg bg-[#241A2E] border border-[#C8A253]/40 text-xs text-[#F3E6C8] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={flounderShuffle}
                        onChange={(e) => setFlounderShuffle(e.target.checked)}
                        className="accent-[#E5B84B] w-4 h-4 shrink-0"
                      />
                      <span>
                        Barajar las {targetPlayer.villainDiscard.length} cartas del descarte de{' '}
                        {targetDef.name} de vuelta en su mazo
                      </span>
                    </label>
                  )}

                  {isGrimsby && (
                    <div className="p-2.5 rounded-lg bg-[#241A2E] border border-[#C8A253]/40 space-y-2">
                      <div className="text-xs font-semibold text-[#E8B8FF]">
                        Opcional — Grimsby: mover el Candado al Palacio o la Guarida de Úrsula:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { val: null as 0 | 3 | null, label: 'No mover Candado' },
                          { val: 0 as const, label: 'Bloquear Guarida de Úrsula' },
                          { val: 3 as const, label: 'Bloquear El Palacio' },
                        ].map((opt) => (
                          <button
                            key={String(opt.val)}
                            type="button"
                            onClick={() => setGrimsbyLockChoice(opt.val)}
                            className={`px-2.5 py-1.5 rounded text-[11px] font-semibold border cursor-pointer ${
                              grimsbyLockChoice === opt.val
                                ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                                : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {isAriel && arielLocIdx !== null && (() => {
                    const aLoc = targetPlayer.locations[arielLocIdx];
                    const movableItems = getArielMovableItems(targetPlayer, arielLocIdx);
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Ariel en {aLoc.name} — Opcional: mueve 1 Objeto desde otra locación aquí:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {movableItems.map((entry) => (
                            <button
                              key={entry.item.uid}
                              type="button"
                              onClick={() => {
                                const locIdx = arielLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  arielMoveItem: {
                                    fromLocIdx: entry.locIdx,
                                    itemUid: entry.item.uid,
                                  },
                                });
                              }}
                              className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#6D28D9] hover:bg-[#7C3AED] text-white cursor-pointer"
                            >
                              Traer {entry.item.name} (de {entry.locName})
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = arielLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#2B223A] border border-white/20 text-[#EAE0CC] hover:bg-[#3A2E4D] cursor-pointer"
                          >
                            No mover Objeto
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isMax && maxLocIdx !== null && (() => {
                    const mLoc = targetPlayer.locations[maxLocIdx];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Max en {mLoc.name} — Opcional: mueve a {targetDef.name} a otra locación:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {targetPlayer.locations.map((destLoc, destIdx) => {
                            if (destLoc.locked || destIdx === targetPlayer.currentLocation) {
                              return null;
                            }
                            return (
                              <button
                                key={`max_mv_${destLoc.id}`}
                                type="button"
                                onClick={() => {
                                  const locIdx = maxLocIdx;
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, locIdx, {
                                    moveVillainToLocIdx: destIdx,
                                  });
                                }}
                                className="px-3 py-2 rounded-md font-display text-xs font-bold bg-[#35264A] hover:bg-[#463362] border border-[#C8A253]/50 text-[#FAF2E1] cursor-pointer"
                              >
                                Mover a {destLoc.name}
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = maxLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] hover:bg-[#332744] cursor-pointer"
                          >
                            No mover a {targetDef.name}
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isScuttle && scuttleLocIdx !== null && (() => {
                    const sLoc = targetPlayer.locations[scuttleLocIdx];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Scuttle en {sLoc.name} — Opcional: vincula 1 Objeto del descarte de Destino:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {scuttleFateItems.map((fi) => (
                            <button
                              key={fi.uid}
                              type="button"
                              onClick={() => {
                                const locIdx = scuttleLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  scuttleFateItemUid: fi.uid,
                                });
                              }}
                              className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#6D28D9] hover:bg-[#7C3AED] text-white cursor-pointer"
                            >
                              Vincular {fi.name}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = scuttleLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#2B223A] border border-white/20 text-[#EAE0CC] hover:bg-[#3A2E4D] cursor-pointer"
                          >
                            No vincular Objeto
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isSebastian && sebastianLocIdx !== null && (() => {
                    const sbLoc = targetPlayer.locations[sebastianLocIdx];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Sebastián en {sbLoc.name} — Opcional: traslada un Contrato Vinculante desde
                          otro Héroe a Sebastián:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {sebastianContracts.map((entry) => (
                            <button
                              key={entry.contract.uid}
                              type="button"
                              onClick={() => {
                                const locIdx = sebastianLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  sebastianContractRef: {
                                    fromLocIdx: entry.locIdx,
                                    fromHeroUid: entry.hero.uid,
                                    contractUid: entry.contract.uid,
                                  },
                                });
                              }}
                              className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#6D28D9] hover:bg-[#7C3AED] text-white cursor-pointer"
                            >
                              Tomar {entry.contract.name} de {entry.hero.name}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = sebastianLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#2B223A] border border-white/20 text-[#EAE0CC] hover:bg-[#3A2E4D] cursor-pointer"
                          >
                            No trasladar Contrato
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isEric && ericLocIdx !== null && (() => {
                    const eLoc = targetPlayer.locations[ericLocIdx];
                    const existingHeroes: Array<{
                      fromLocIdx: number;
                      fromLocName: string;
                      heroUid: string;
                      name: string;
                    }> = [];
                    targetPlayer.locations.forEach((loc, lIdx) => {
                      if (loc.locked) return;
                      loc.heroes.forEach((h) =>
                        existingHeroes.push({
                          fromLocIdx: lIdx,
                          fromLocName: loc.name,
                          heroUid: h.uid,
                          name: h.name,
                        })
                      );
                    });
                    const chosenMoveHero =
                      existingHeroes.find((h) => h.heroUid === ericHeroPick?.heroUid) ??
                      existingHeroes[0];
                    return (
                      <div className="space-y-2.5 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Eric en {eLoc.name} — Opcional: mueve cualquier Héroe a cualquier otra
                          locación desbloqueada:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {existingHeroes.map((h) => (
                            <button
                              key={h.heroUid}
                              type="button"
                              onClick={() =>
                                setEricHeroPick({
                                  fromLocIdx: h.fromLocIdx,
                                  heroUid: h.heroUid,
                                  name: h.name,
                                })
                              }
                              className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                                chosenMoveHero?.heroUid === h.heroUid
                                  ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                                  : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                              }`}
                            >
                              {h.name} ({h.fromLocName})
                            </button>
                          ))}
                        </div>
                        {chosenMoveHero && (
                          <div className="flex flex-wrap gap-2">
                            {targetPlayer.locations.map((destLoc, destIdx) => {
                              if (destLoc.locked || destIdx === chosenMoveHero.fromLocIdx) {
                                return null;
                              }
                              return (
                                <button
                                  key={`eric_mv_${destLoc.id}`}
                                  type="button"
                                  onClick={() => {
                                    const locIdx = ericLocIdx;
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, locIdx, {
                                      ericMoveHero: {
                                        fromLocIdx: chosenMoveHero.fromLocIdx,
                                        heroUid: chosenMoveHero.heroUid,
                                        toLocIdx: destIdx,
                                      },
                                    });
                                  }}
                                  className="px-3 py-1.5 rounded-md font-display text-xs font-bold bg-[#6D28D9] hover:bg-[#7C3AED] text-white cursor-pointer"
                                >
                                  Mover a {chosenMoveHero.name} → {destLoc.name}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              onClick={() => {
                                const locIdx = ericLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {});
                              }}
                              className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] hover:bg-[#332744] cursor-pointer"
                            >
                              No mover Héroe
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Hades Fate 2-step Hero placement panels */}
                  {isHera && heraLocIdx !== null && (() => {
                    const hLoc = targetPlayer.locations[heraLocIdx];
                    const untrappedTitans = hLoc.allies.filter(
                      (a) => a.type === 'titan' && !a.trapped
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Hera en {hLoc.name} — Opcional: atrapa a 1 Titán libre aquí:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {untrappedTitans.map((t) => (
                            <button
                              key={t.uid}
                              type="button"
                              onClick={() => {
                                const locIdx = heraLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  heraTrapTitanUid: t.uid,
                                });
                              }}
                              className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#0284C7] hover:bg-[#0EA5E9] text-white cursor-pointer"
                            >
                              Atrapar a {t.name}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = heraLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No atrapar Titán
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isPegasus && pegasusLocIdx !== null && (() => {
                    const pLoc = targetPlayer.locations[pegasusLocIdx];
                    const untrappedTitans = pLoc.allies.filter(
                      (a) => a.type === 'titan' && !a.trapped
                    );
                    const pickedTitan =
                      untrappedTitans.find((t) => t.uid === pegasusTitanUid) ?? untrappedTitans[0];
                    const adjIndices = [pegasusLocIdx - 1, pegasusLocIdx + 1].filter(
                      (i) => i >= 0 && i < targetPlayer.locations.length && !targetPlayer.locations[i].locked
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Pegaso en {pLoc.name} — Opcional: mueve 1 Titán libre a una locación
                          adyacente:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {untrappedTitans.map((t) => (
                            <button
                              key={t.uid}
                              type="button"
                              onClick={() => setPegasusTitanUid(t.uid)}
                              className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                                pickedTitan?.uid === t.uid
                                  ? 'bg-[#38BDF8] border-[#38BDF8] text-[#0C141F]'
                                  : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                              }`}
                            >
                              {t.name}
                            </button>
                          ))}
                        </div>
                        {pickedTitan && (
                          <div className="flex flex-wrap gap-2">
                            {adjIndices.map((destIdx) => (
                              <button
                                key={`peg_mv_${destIdx}`}
                                type="button"
                                onClick={() => {
                                  const locIdx = pegasusLocIdx;
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, locIdx, {
                                    pegasusMoveTitan: {
                                      titanUid: pickedTitan.uid,
                                      toLocIdx: destIdx,
                                    },
                                  });
                                }}
                                className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#0284C7] hover:bg-[#0EA5E9] text-white cursor-pointer"
                              >
                                Mover {pickedTitan.name} → {targetPlayer.locations[destIdx].name}
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => {
                                const locIdx = pegasusLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {});
                              }}
                              className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              No mover Titán
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {isMegara && megaraLocIdx !== null && (() => {
                    const mLoc = targetPlayer.locations[megaraLocIdx];
                    const otherHeroes = mLoc.heroes;
                    const pickedHero =
                      otherHeroes.find((h) => h.uid === megaraHeroUid) ?? otherHeroes[0];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Megara en {mLoc.name} — Opcional: mueve otro Héroe de aquí a cualquier
                          otra locación:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {otherHeroes.map((h) => (
                            <button
                              key={h.uid}
                              type="button"
                              onClick={() => setMegaraHeroUid(h.uid)}
                              className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                                pickedHero?.uid === h.uid
                                  ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                                  : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                              }`}
                            >
                              {h.name}
                            </button>
                          ))}
                        </div>
                        {pickedHero && (
                          <div className="flex flex-wrap gap-2">
                            {targetPlayer.locations.map((destLoc, destIdx) => {
                              if (destLoc.locked || destIdx === megaraLocIdx) return null;
                              return (
                                <button
                                  key={`meg_mv_${destIdx}`}
                                  type="button"
                                  onClick={() => {
                                    const locIdx = megaraLocIdx;
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, locIdx, {
                                      megaraMoveHero: {
                                        heroUid: pickedHero.uid,
                                        toLocIdx: destIdx,
                                      },
                                    });
                                  }}
                                  className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                                >
                                  Mover {pickedHero.name} → {destLoc.name}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              onClick={() => {
                                const locIdx = megaraLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {});
                              }}
                              className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              No mover Héroe
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {isHermes && hermesLocIdx !== null && zeusInRealmLocIdx >= 0 && (() => {
                    const hLoc = targetPlayer.locations[hermesLocIdx];
                    const zeusLoc = targetPlayer.locations[zeusInRealmLocIdx];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Hermes en {hLoc.name} — Zeus ya está en {zeusLoc.name}. Opcional: muévelo
                          a cualquier otra locación:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {targetPlayer.locations.map((destLoc, destIdx) => {
                            if (destLoc.locked || destIdx === zeusInRealmLocIdx) return null;
                            return (
                              <button
                                key={`hermes_z_${destIdx}`}
                                type="button"
                                onClick={() => {
                                  const locIdx = hermesLocIdx;
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, locIdx, {
                                    hermesMoveZeusTo: destIdx,
                                  });
                                }}
                                className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#0284C7] hover:bg-[#0EA5E9] text-white cursor-pointer"
                              >
                                Mover a Zeus → {destLoc.name}
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = hermesLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            Dejar a Zeus en {zeusLoc.name}
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Sneezy optional Item discard step */}
                  {isSneezy && sneezyLocIdx !== null && (() => {
                    const sLoc = targetPlayer.locations[sneezyLocIdx];
                    const itemsHere = sLoc?.items ?? [];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F5DC9B]">
                          Mocoso en {sLoc.name} — Opcional: descarta 1 Objeto de esta locación:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {itemsHere.map((it) => (
                            <button
                              key={`sneezy_it_${it.uid}`}
                              type="button"
                              onClick={() => {
                                const locIdx = sneezyLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  sneezyDiscardItemUid: it.uid,
                                });
                              }}
                              className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#8E1A35] hover:bg-[#A82442] text-white cursor-pointer"
                            >
                              Descartar {it.name}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = sneezyLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No descartar Objeto
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Big Daddy La Bouff: optionally return 1 card from Facilier's Fortune pile to his hand */}
                  {isBigDaddy && bigDaddyLocIdx !== null && (() => {
                    const bLoc = targetPlayer.locations[bigDaddyLocIdx];
                    const fPile = targetPlayer.fortunePile ?? [];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F0ABFC]">
                          Papá La Bouff en {bLoc.name} — Opcional: elige 1 carta de la Pila de Fortuna
                          para devolverla a la mano del Dr. Facilier:
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {fPile.map((fc) => (
                            <button
                              key={`bd_${fc.uid}`}
                              type="button"
                              onClick={() => {
                                const locIdx = bigDaddyLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  bigDaddyFortuneUid: fc.uid,
                                });
                              }}
                              className="p-2 rounded-lg border text-left bg-[#2B122A] border-[#E879F9]/55 hover:border-[#F5D0FE] text-xs text-[#FAF2E1] cursor-pointer"
                            >
                              <div className="font-bold truncate">{fc.name}</div>
                              <div className="text-[10.5px] text-[#E5C5F0]">
                                Devolver a mano
                              </div>
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const locIdx = bigDaddyLocIdx;
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, locIdx, {});
                          }}
                          className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                        >
                          No devolver ninguna carta
                        </button>
                      </div>
                    );
                  })()}

                  {/* Juju: send 1 Item (or Masked Spirits / Frog Form) at Juju's location to Fortune pile */}
                  {isJuju && jujuLocIdx !== null && (() => {
                    const jLoc = targetPlayer.locations[jujuLocIdx];
                    const jItems = getJujuStealableItems(jLoc);
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F0ABFC]">
                          Juju en {jLoc.name} — Opcional: envía 1 Objeto de esta locación a la Pila
                          de Fortuna:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {jItems.map((entry) => (
                            <button
                              key={`juju_${entry.item.uid}_${entry.hostHeroUid ?? ''}`}
                              type="button"
                              onClick={() => {
                                const locIdx = jujuLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  jujuItemRef: {
                                    locIdx,
                                    itemUid: entry.item.uid,
                                    sourceKind: entry.sourceKind,
                                    hostHeroUid: entry.hostHeroUid,
                                  },
                                });
                              }}
                              className="px-3.5 py-2 rounded-md font-display text-xs font-bold bg-[#9333EA] hover:bg-[#A855F7] text-white cursor-pointer"
                            >
                              Enviar {entry.item.name} → Fortuna
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = jujuLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No enviar Objeto
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Naveen: optionally move any/all other Heroes at Naveen's location to adjacent locations */}
                  {isNaveen && naveenLocIdx !== null && (() => {
                    const nLoc = targetPlayer.locations[naveenLocIdx];
                    const adjIndices = [naveenLocIdx - 1, naveenLocIdx + 1].filter(
                      (i) => i >= 0 && i < targetPlayer.locations.length && !targetPlayer.locations[i].locked
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F0ABFC]">
                          Naveen en {nLoc.name} — Opcional: mueve cualquier Héroe ya presente aquí a
                          una locación adyacente:
                        </div>
                        <div className="space-y-1.5">
                          {nLoc.heroes.map((h) => {
                            const chosenDest = naveenMovesMap[h.uid];
                            return (
                              <div
                                key={`nav_${h.uid}`}
                                className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-md bg-[#231B2E] border border-white/10"
                              >
                                <span className="text-xs font-bold text-[#FAF2E1]">
                                  {h.name} (Fuerza {getHeroEffectiveStrength(nLoc, h, targetPlayer)})
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setNaveenMovesMap((prev) => {
                                        const next = { ...prev };
                                        delete next[h.uid];
                                        return next;
                                      })
                                    }
                                    className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                                      chosenDest === undefined
                                        ? 'bg-[#D4A64A] text-[#140F1A]'
                                        : 'bg-[#191322] text-[#C8BEA9]'
                                    }`}
                                  >
                                    Quedarse
                                  </button>
                                  {adjIndices.map((destIdx) => (
                                    <button
                                      key={`nav_${h.uid}_${destIdx}`}
                                      type="button"
                                      onClick={() =>
                                        setNaveenMovesMap((prev) => ({ ...prev, [h.uid]: destIdx }))
                                      }
                                      className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                                        chosenDest === destIdx
                                          ? 'bg-[#D946EF] text-[#1A0618]'
                                          : 'bg-[#191322] text-[#E5C5F0]'
                                      }`}
                                    >
                                      → {targetPlayer.locations[destIdx].name}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = naveenLocIdx;
                              const naveenMoves = Object.entries(naveenMovesMap).map(
                                ([heroUid, toLocIdx]) => ({
                                  fromLocIdx: locIdx,
                                  heroUid,
                                  toLocIdx,
                                })
                              );
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, { naveenMoves });
                            }}
                            className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                          >
                            Confirmar a Naveen en {nLoc.name}
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Basil: optionally discard 1 Item from Basil's location */}
                  {isBasil && basilLocIdx !== null && (() => {
                    const bLoc = targetPlayer.locations[basilLocIdx];
                    const bItems = getRatiganItemsAtLocation(bLoc);
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F0CF7A]">
                          Basil en {bLoc.name} — Opcional: descarta 1 Objeto de esta locación:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {bItems.map((entry) => {
                            const isRobotQueen = entry.item.effectKey === 'robot_queen';
                            return (
                              <button
                                key={`basil_f_${entry.item.uid}_${entry.attachedToAllyUid ?? ''}`}
                                type="button"
                                onClick={() => {
                                  const locIdx = basilLocIdx;
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, locIdx, {
                                    basilDiscardItemRef: {
                                      locIdx,
                                      itemUid: entry.item.uid,
                                      attachedToAllyUid: entry.attachedToAllyUid,
                                    },
                                  });
                                }}
                                className={`px-3.5 py-2 rounded-md font-display text-xs font-bold cursor-pointer ${
                                  isRobotQueen
                                    ? 'bg-[#B91C1C] hover:bg-[#DC2626] text-white'
                                    : 'bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A]'
                                }`}
                              >
                                Descartar {entry.item.name}
                                {entry.attachedToAllyName ? ` (${entry.attachedToAllyName})` : ''}
                                {isRobotQueen ? ' ¡Voltea a La Rata!' : ''}
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = basilLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3.5 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No descartar Objeto
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Toby: optionally move 1 Hero in Ratigan's Realm to any other location */}
                  {isToby && tobyLocIdx !== null && (() => {
                    const tLoc = targetPlayer.locations[tobyLocIdx];
                    const existingHeroes = targetPlayer.locations.flatMap((l, lIdx) =>
                      l.heroes.map((h) => ({ fromLocIdx: lIdx, locName: l.name, hero: h }))
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F0CF7A]">
                          Toby en {tLoc.name} — Opcional: mueve un Héroe a cualquier otra locación:
                        </div>
                        {!tobyHeroPick ? (
                          <div className="flex flex-wrap gap-2">
                            {existingHeroes.map((eh) => (
                              <button
                                key={`toby_h_${eh.hero.uid}`}
                                type="button"
                                onClick={() =>
                                  setTobyHeroPick({
                                    fromLocIdx: eh.fromLocIdx,
                                    heroUid: eh.hero.uid,
                                    name: eh.hero.name,
                                  })
                                }
                                className="px-3 py-1.5 rounded-md text-xs font-bold bg-[#2B2018] border border-[#C9A24B]/60 text-[#FAF2E1] hover:border-[#F0CF7A] cursor-pointer"
                              >
                                Mover a {eh.hero.name} ({eh.locName})
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => {
                                const locIdx = tobyLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {});
                              }}
                              className="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              No mover Héroe
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="text-xs text-[#E5D5B0]">
                              Elige destino para <span className="font-bold text-[#FAF2E1]">{tobyHeroPick.name}</span>:
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {targetPlayer.locations.map((destLoc, destIdx) => {
                                if (destIdx === tobyHeroPick.fromLocIdx || destLoc.locked) return null;
                                return (
                                  <button
                                    key={`toby_dest_${destIdx}`}
                                    type="button"
                                    onClick={() => {
                                      const locIdx = tobyLocIdx;
                                      const move = {
                                        fromLocIdx: tobyHeroPick.fromLocIdx,
                                        heroUid: tobyHeroPick.heroUid,
                                        toLocIdx: destIdx,
                                      };
                                      resetFateLocal();
                                      onConfirmFate(chosenFate.uid, locIdx, { tobyMoveHero: move });
                                    }}
                                    className="px-3.5 py-1.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                                  >
                                    → {destLoc.name}
                                  </button>
                                );
                              })}
                              <button
                                type="button"
                                onClick={() => setTobyHeroPick(null)}
                                className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                              >
                                Elegir otro Héroe
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Sarabi: optionally discard a Hyena from her location */}
                  {isSarabi && sarabiLocIdx !== null && (() => {
                    const sLoc = targetPlayer.locations[sarabiLocIdx];
                    const hyenasHere = sLoc.allies.filter((a) => isScarHyena(a));
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F59E42]">
                          Sarabi en {sLoc.name} — Opcional: descarta 1 Hiena de {sLoc.name}:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {hyenasHere.map((hy) => (
                            <button
                              key={`sarabi_hy_${hy.uid}`}
                              type="button"
                              onClick={() => {
                                const locIdx = sarabiLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, { sarabiHyenaUid: hy.uid });
                              }}
                              className="px-3 py-1.5 rounded-md text-xs font-bold bg-[#3D150A] border border-[#F59E42]/70 text-[#FDE6B8] hover:border-[#FDE6B8] cursor-pointer"
                            >
                              Descartar {hy.name}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = sarabiLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No descartar Hiena
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Nala: optionally move a Hero to any other location */}
                  {isNala && nalaLocIdx !== null && (() => {
                    const nLoc = targetPlayer.locations[nalaLocIdx];
                    const existingHeroes = targetPlayer.locations.flatMap((l, lIdx) =>
                      l.heroes.map((h) => ({ fromLocIdx: lIdx, locName: l.name, hero: h }))
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F59E42]">
                          Nala en {nLoc.name} — Opcional: mueve 1 Héroe a cualquier locación:
                        </div>
                        {!nalaHeroPick ? (
                          <div className="flex flex-wrap gap-2">
                            {existingHeroes.map((eh) => (
                              <button
                                key={`nala_h_${eh.hero.uid}`}
                                type="button"
                                onClick={() =>
                                  setNalaHeroPick({
                                    fromLocIdx: eh.fromLocIdx,
                                    heroUid: eh.hero.uid,
                                    name: eh.hero.name,
                                  })
                                }
                                className="px-3 py-1.5 rounded-md text-xs font-bold bg-[#3D150A] border border-[#F59E42]/70 text-[#FDE6B8] cursor-pointer"
                              >
                                Mover a {eh.hero.name} ({eh.locName})
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => {
                                const locIdx = nalaLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {});
                              }}
                              className="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              No mover Héroe
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {targetPlayer.locations.map((destLoc, destIdx) => {
                              if (destIdx === nalaHeroPick.fromLocIdx || destLoc.locked) return null;
                              return (
                                <button
                                  key={`nala_dest_${destIdx}`}
                                  type="button"
                                  onClick={() => {
                                    const locIdx = nalaLocIdx;
                                    const mv = {
                                      fromLocIdx: nalaHeroPick.fromLocIdx,
                                      heroUid: nalaHeroPick.heroUid,
                                      toLocIdx: destIdx,
                                    };
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, locIdx, { nalaMoveHero: mv });
                                  }}
                                  className="px-3.5 py-1.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                                >
                                  {nalaHeroPick.name} → {destLoc.name}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              onClick={() => setNalaHeroPick(null)}
                              className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              Elegir otro Héroe
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Gaston — Lumière: optionally move 1 Hero to a new location */}
                  {isGastonLumiere && gastonLumiereLocIdx !== null && (() => {
                    const lLoc = targetPlayer.locations[gastonLumiereLocIdx];
                    const existingHeroes = targetPlayer.locations.flatMap((l, lIdx) =>
                      l.heroes.map((h) => ({ fromLocIdx: lIdx, locName: l.name, hero: h }))
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F6D79A]">
                          Lumière en {lLoc.name} — Opcional: mueve 1 Héroe a una nueva locación (si mueves a La Bestia, expulsará a los Aliados del destino):
                        </div>
                        {!gastonLumiereHeroPick ? (
                          <div className="flex flex-wrap gap-2">
                            {existingHeroes.map((eh) => (
                              <button
                                key={`lumiere_h_${eh.hero.uid}`}
                                type="button"
                                onClick={() =>
                                  setGastonLumiereHeroPick({
                                    fromLocIdx: eh.fromLocIdx,
                                    heroUid: eh.hero.uid,
                                    name: eh.hero.name,
                                  })
                                }
                                className="px-3 py-1.5 rounded-md text-xs font-bold bg-[#462810] border border-[#E8B86A]/75 text-[#FEF3C7] cursor-pointer"
                              >
                                Mover a {eh.hero.name} ({eh.locName})
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => {
                                const locIdx = gastonLumiereLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {});
                              }}
                              className="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              No mover Héroe
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {targetPlayer.locations.map((destLoc, destIdx) => {
                              if (destIdx === gastonLumiereHeroPick.fromLocIdx || destLoc.locked) {
                                return null;
                              }
                              return (
                                <button
                                  key={`lumiere_dest_${destIdx}`}
                                  type="button"
                                  onClick={() => {
                                    const locIdx = gastonLumiereLocIdx;
                                    const mv = {
                                      fromLocIdx: gastonLumiereHeroPick.fromLocIdx,
                                      heroUid: gastonLumiereHeroPick.heroUid,
                                      toLocIdx: destIdx,
                                    };
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, locIdx, {
                                      gastonLumiereMove: mv,
                                    });
                                  }}
                                  className="px-3.5 py-1.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                                >
                                  {gastonLumiereHeroPick.name} → {destLoc.name}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              onClick={() => setGastonLumiereHeroPick(null)}
                              className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              Elegir otro Héroe
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Gaston — Sra. Potts y Chip: optionally move any Heroes or Fate Items to new locations */}
                  {isGastonMrsPotts && gastonPottsLocIdx !== null && (() => {
                    const pLoc = targetPlayer.locations[gastonPottsLocIdx];
                    const movablePieces: Array<{
                      kind: 'hero' | 'fate_item';
                      fromLocIdx: number;
                      locName: string;
                      uid: string;
                      name: string;
                    }> = [];
                    targetPlayer.locations.forEach((l, li) => {
                      l.heroes.forEach((h) =>
                        movablePieces.push({
                          kind: 'hero',
                          fromLocIdx: li,
                          locName: l.name,
                          uid: h.uid,
                          name: h.name,
                        })
                      );
                      (l.fateItems ?? []).forEach((fi) =>
                        movablePieces.push({
                          kind: 'fate_item',
                          fromLocIdx: li,
                          locName: l.name,
                          uid: fi.uid,
                          name: fi.name,
                        })
                      );
                    });
                    const chosenList = Object.entries(gastonPottsMoves).map(([cardUid, mv]) => ({
                      kind: mv.kind,
                      fromLocIdx: mv.fromLocIdx,
                      cardUid,
                      toLocIdx: mv.toLocIdx,
                    }));
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#F6D79A]">
                          Sra. Potts y Chip en {pLoc.name} — Opcional: reubica los Héroes u Objetos de Destino que quieras:
                        </div>
                        <div className="space-y-1.5 max-h-40 overflow-y-auto villain-scroll pr-1">
                          {movablePieces.map((piece) => {
                            const picked = gastonPottsMoves[piece.uid];
                            return (
                              <div
                                key={`potts_${piece.uid}`}
                                className="flex flex-wrap items-center justify-between gap-2 rounded bg-[#1A1324] border border-white/10 px-2.5 py-1.5"
                              >
                                <span className="text-xs text-[#FAF2E1] font-medium">
                                  {piece.name}{' '}
                                  <span className="text-[10.5px] text-[#A89BB4]">
                                    ({piece.locName})
                                  </span>
                                </span>
                                <div className="flex flex-wrap gap-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setGastonPottsMoves((prev) => {
                                        const next = { ...prev };
                                        delete next[piece.uid];
                                        return next;
                                      })
                                    }
                                    className={`px-2 py-0.5 rounded text-[10.5px] font-semibold cursor-pointer ${
                                      !picked
                                        ? 'bg-[#C8A253] text-[#140F1A]'
                                        : 'bg-[#251D32] text-[#C8BEA9] hover:text-white'
                                    }`}
                                  >
                                    Mantener
                                  </button>
                                  {targetPlayer.locations.map((dl, di) => {
                                    if (di === piece.fromLocIdx || dl.locked) return null;
                                    const active = picked?.toLocIdx === di;
                                    return (
                                      <button
                                        key={`potts_${piece.uid}_${di}`}
                                        type="button"
                                        onClick={() =>
                                          setGastonPottsMoves((prev) => ({
                                            ...prev,
                                            [piece.uid]: {
                                              kind: piece.kind,
                                              fromLocIdx: piece.fromLocIdx,
                                              toLocIdx: di,
                                            },
                                          }))
                                        }
                                        className={`px-2 py-0.5 rounded text-[10.5px] font-semibold cursor-pointer ${
                                          active
                                            ? 'bg-[#E8B86A] text-[#140F1A]'
                                            : 'bg-[#251D32] text-[#E6D6B8] hover:bg-[#362848]'
                                        }`}
                                      >
                                        → {dl.name}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = gastonPottsLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {
                                gastonMrsPottsMoves: chosenList,
                              });
                            }}
                            className="px-3.5 py-1.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                          >
                            {chosenList.length > 0
                              ? `Confirmar y mover (${chosenList.length})`
                              : 'Jugar sin mover'}
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Cruella Fate 2-step Hero placement panels (Captain, Colonel, Sergeant Tibbs, Perdita) */}
                  {isCruellaCaptain && cruellaCaptainLocIdx !== null && (() => {
                    const cLoc = targetPlayer.locations[cruellaCaptainLocIdx];
                    const alliesHere = cLoc.allies.filter((a) => !a.isWicket);
                    const adjIndices = [cruellaCaptainLocIdx - 1, cruellaCaptainLocIdx + 1].filter(
                      (i) => i >= 0 && i < targetPlayer.locations.length && !targetPlayer.locations[i].locked
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#FCA5A5]">
                          Capitán en {cLoc.name} — Opcional: mueve 1 Aliado aquí a una locación adyacente:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {alliesHere.map((a) =>
                            adjIndices.map((destIdx) => (
                              <button
                                key={`cap_${a.uid}_${destIdx}`}
                                type="button"
                                onClick={() => {
                                  const locIdx = cruellaCaptainLocIdx;
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, locIdx, {
                                    cruellaCaptainMove: {
                                      fromLocIdx: locIdx,
                                      allyUid: a.uid,
                                      toLocIdx: destIdx,
                                    },
                                  });
                                }}
                                className="px-3 py-1.5 rounded-md font-display text-xs font-bold bg-[#D64545] hover:bg-[#E15555] text-white cursor-pointer"
                              >
                                {a.name} → {targetPlayer.locations[destIdx].name}
                              </button>
                            ))
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = cruellaCaptainLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No mover Aliado
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isCruellaColonel && cruellaColonelLocIdx !== null && (() => {
                    const cLoc = targetPlayer.locations[cruellaColonelLocIdx];
                    const existingHeroes = targetPlayer.locations.flatMap((l, li) =>
                      l.heroes.map((h) => ({ fromLocIdx: li, locName: l.name, hero: h }))
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#FCA5A5]">
                          Coronel en {cLoc.name} — Opcional: mueve 1 Héroe a cualquier locación:
                        </div>
                        {!cruellaColonelHeroPick ? (
                          <div className="flex flex-wrap gap-2">
                            {existingHeroes.map((eh) => (
                              <button
                                key={`col_h_${eh.hero.uid}`}
                                type="button"
                                onClick={() =>
                                  setCruellaColonelHeroPick({
                                    fromLocIdx: eh.fromLocIdx,
                                    heroUid: eh.hero.uid,
                                    name: eh.hero.name,
                                  })
                                }
                                className="px-3 py-1.5 rounded-md text-xs font-bold bg-[#38141A] border border-[#FCA5A5]/60 text-[#FEE2E2] cursor-pointer"
                              >
                                Mover a {eh.hero.name} ({eh.locName})
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => {
                                const locIdx = cruellaColonelLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {});
                              }}
                              className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              No mover Héroe
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {targetPlayer.locations.map((destLoc, destIdx) => {
                              if (destIdx === cruellaColonelHeroPick.fromLocIdx || destLoc.locked) {
                                return null;
                              }
                              return (
                                <button
                                  key={`col_dest_${destIdx}`}
                                  type="button"
                                  onClick={() => {
                                    const locIdx = cruellaColonelLocIdx;
                                    const mv = {
                                      fromLocIdx: cruellaColonelHeroPick.fromLocIdx,
                                      heroUid: cruellaColonelHeroPick.heroUid,
                                      toLocIdx: destIdx,
                                    };
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, locIdx, { cruellaColonelMove: mv });
                                  }}
                                  className="px-3.5 py-1.5 rounded-md font-display text-xs font-bold bg-[#D64545] hover:bg-[#E15555] text-white cursor-pointer"
                                >
                                  {cruellaColonelHeroPick.name} → {destLoc.name}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              onClick={() => setCruellaColonelHeroPick(null)}
                              className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                            >
                              Elegir otro Héroe
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {isCruellaTibbs && cruellaTibbsLocIdx !== null && (() => {
                    const tLoc = targetPlayer.locations[cruellaTibbsLocIdx];
                    const otherTokens = targetPlayer.locations.flatMap((l, li) =>
                      li === cruellaTibbsLocIdx
                        ? []
                        : (l.puppyTokens ?? []).map((t) => ({ fromLocIdx: li, locName: l.name, token: t }))
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#FCA5A5]">
                          Sargento Tibbs en {tLoc.name} — Opcional: traslada hasta 2 fichas de Cachorro aquí ({cruellaTibbsMoves.length}/2):
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {otherTokens.map((entry) => {
                            const selected = cruellaTibbsMoves.some(
                              (m) => m.tokenId === entry.token.id
                            );
                            return (
                              <PuppyTokenTile
                                key={`tibbs_${entry.token.id}`}
                                token={entry.token}
                                selected={selected}
                                size="sm"
                                title={`${entry.token.value} Cachorros en ${entry.locName}`}
                                onClick={() =>
                                  setCruellaTibbsMoves((prev) => {
                                    if (prev.some((m) => m.tokenId === entry.token.id)) {
                                      return prev.filter((m) => m.tokenId !== entry.token.id);
                                    }
                                    const item = {
                                      fromLocIdx: entry.fromLocIdx,
                                      tokenId: entry.token.id,
                                    };
                                    return prev.length >= 2 ? [prev[1], item] : [...prev, item];
                                  })
                                }
                              />
                            );
                          })}
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = cruellaTibbsLocIdx;
                              const moves = [...cruellaTibbsMoves];
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {
                                cruellaTibbsMoves: moves,
                              });
                            }}
                            className="px-3.5 py-1.5 rounded-md font-display text-xs font-bold bg-[#D64545] hover:bg-[#E15555] text-white cursor-pointer"
                          >
                            {cruellaTibbsMoves.length > 0
                              ? `Mover ${cruellaTibbsMoves.length} ficha${cruellaTibbsMoves.length === 1 ? '' : 's'} a ${tLoc.name}`
                              : `Jugar en ${tLoc.name} sin mover fichas`}
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isCruellaPerdita && cruellaPerditaLocIdx !== null && (() => {
                    const pLoc = targetPlayer.locations[cruellaPerditaLocIdx];
                    const captured = targetPlayer.capturedPuppies ?? [];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#FCA5A5]">
                          Perdita en {pLoc.name} — Opcional: elige 1 ficha de Cachorro capturada para colocarla aquí:
                        </div>
                        <div className="flex flex-wrap gap-2 items-center">
                          {captured.map((tok) => (
                            <PuppyTokenTile
                              key={`perdita_${tok.id}`}
                              token={tok}
                              size="sm"
                              onClick={() => {
                                const locIdx = cruellaPerditaLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  cruellaPerditaTokenId: tok.id,
                                });
                              }}
                            />
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = cruellaPerditaLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No liberar ficha
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isGothelMaximus && gothelMaximusLocIdx !== null && (() => {
                    const mLoc = targetPlayer.locations[gothelMaximusLocIdx];
                    const riders = getGothelMaximusTargets(targetPlayer.locations, gothelMaximusLocIdx);
                    const activeRider = riders.find((r) => r.uid === gothelMaximusAllyUid) ?? riders[0];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#FDE68A]">
                          Maximus en {mLoc.name} — Opcional: mueve un Jinete Real desde aquí a cualquier otra locación:
                        </div>
                        {riders.length > 1 && (
                          <div className="flex flex-wrap gap-1.5">
                            {riders.map((r) => (
                              <button
                                key={`mg_max_r_${r.uid}`}
                                type="button"
                                onClick={() => setGothelMaximusAllyUid(r.uid)}
                                className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                                  activeRider?.uid === r.uid
                                    ? 'bg-[#D4A64A] text-[#140F1A]'
                                    : 'bg-[#241C30] text-[#EAE0CC] border border-white/15'
                                }`}
                              >
                                {r.name}
                              </button>
                            ))}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2 items-center">
                          {activeRider &&
                            targetPlayer.locations.map((destLoc, dIdx) =>
                              destLoc.locked || dIdx === gothelMaximusLocIdx ? null : (
                                <button
                                  key={`mg_max_dest_${dIdx}`}
                                  type="button"
                                  onClick={() => {
                                    const locIdx = gothelMaximusLocIdx;
                                    const allyUid = activeRider.uid;
                                    resetFateLocal();
                                    onConfirmFate(chosenFate.uid, locIdx, {
                                      gothelMaximusMove: { allyUid, toLocIdx: dIdx },
                                    });
                                  }}
                                  className="px-3 py-1.5 rounded-md font-display text-xs font-bold bg-[#9E1B42] hover:bg-[#B82450] text-white cursor-pointer"
                                >
                                  Mover {activeRider.name} → {destLoc.name}
                                </button>
                              )
                            )}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = gothelMaximusLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No mover Jinete Real
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isGothelShorty && gothelShortyLocIdx !== null && (() => {
                    const sLoc = targetPlayer.locations[gothelShortyLocIdx];
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#FDE68A]">
                          Bajito en {sLoc.name} (locación de Madre Gothel) — Opcional: mueve a Madre Gothel a otra locación:
                        </div>
                        <div className="flex flex-wrap gap-2 items-center">
                          {targetPlayer.locations.map((destLoc, dIdx) =>
                            destLoc.locked || dIdx === gothelShortyLocIdx ? null : (
                              <button
                                key={`mg_sh_dest_${dIdx}`}
                                type="button"
                                onClick={() => {
                                  const locIdx = gothelShortyLocIdx;
                                  resetFateLocal();
                                  onConfirmFate(chosenFate.uid, locIdx, {
                                    gothelShortyMoveLocIdx: dIdx,
                                  });
                                }}
                                className="px-3 py-1.5 rounded-md font-display text-xs font-bold bg-[#9E1B42] hover:bg-[#B82450] text-white cursor-pointer"
                              >
                                Mover a Madre Gothel → {destLoc.name}
                              </button>
                            )
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = gothelShortyLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No mover a Madre Gothel
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isSynElastigirl && synElastigirlLocIdx !== null && (() => {
                    const eLoc = targetPlayer.locations[synElastigirlLocIdx];
                    const alliesHere = eLoc.allies.filter((a) => !a.isWicket);
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#FCA5A5]">
                          Elastigirl en {eLoc.name} — Elige 1 Aliado en esta locación para descartarlo:
                        </div>
                        <div className="flex flex-wrap gap-2 items-center">
                          {alliesHere.map((al) => (
                            <button
                              key={`syn_eg_${al.uid}`}
                              type="button"
                              onClick={() => {
                                const locIdx = synElastigirlLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, { synElastigirlAllyUid: al.uid });
                              }}
                              className="px-3 py-1.5 rounded-md font-display text-xs font-bold bg-[#B91C1C] hover:bg-[#DC2626] text-white cursor-pointer"
                            >
                              Descartar {al.name}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = synElastigirlLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            No descartar Aliado
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {isSynDash && synDashLocIdx !== null && (() => {
                    const dLoc = targetPlayer.locations[synDashLocIdx];
                    const movableHeroes = targetPlayer.locations.flatMap((l, li) =>
                      li !== synDashLocIdx
                        ? l.heroes
                            .filter((h) => canMoveHeroCard(h))
                            .map((h) => ({ fromLocIdx: li, fromLocName: l.name, hero: h }))
                        : []
                    );
                    return (
                      <div className="space-y-2 pb-2 border-b border-white/10">
                        <div className="text-xs font-semibold text-[#FCA5A5]">
                          Dash en {dLoc.name} — Opcional: traslada otro Héroe del Reino aquí:
                        </div>
                        <div className="flex flex-wrap gap-2 items-center">
                          {movableHeroes.map((mh) => (
                            <button
                              key={`syn_dash_${mh.hero.uid}`}
                              type="button"
                              onClick={() => {
                                const locIdx = synDashLocIdx;
                                resetFateLocal();
                                onConfirmFate(chosenFate.uid, locIdx, {
                                  synDashMoveHeroRef: {
                                    fromLocIdx: mh.fromLocIdx,
                                    heroUid: mh.hero.uid,
                                  },
                                });
                              }}
                              className="px-3 py-1.5 rounded-md font-display text-xs font-bold bg-[#B91C1C] hover:bg-[#DC2626] text-white cursor-pointer"
                            >
                              Traer a {mh.hero.name} (de {mh.fromLocName})
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const locIdx = synDashLocIdx;
                              resetFateLocal();
                              onConfirmFate(chosenFate.uid, locIdx, {});
                            }}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                          >
                            Jugar sin mover otro Héroe
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    {isRabbitHole
                      ? `Alicia no está en el Reino — elige locación para invocar a Alicia en el Reino de ${targetDef.name}:`
                      : `Elige locación en el Reino de ${targetDef.name} para jugar `}
                    {!isRabbitHole && <span className="text-[#F5DC9B]">{chosenFate.name}</span>}
                  </div>
                  {(() => {
                    const anyPlayableLoc = targetPlayer.locations.some((loc, idx) => {
                      const allowSnowWhiteLocked =
                        chosenFate.effectKey === 'snow_white_hero' && idx === 3;
                      if (loc.locked && !allowSnowWhiteLocked) return false;
                      if (chosenFate.effectKey === 'no_jail' && loc.id === 'pj_jail') return false;
                      if (
                        chosenFate.type === 'hero' &&
                        !canPlayHeroToLocation(targetPlayer, idx, chosenFate).ok
                      ) {
                        return false;
                      }
                      return true;
                    });
                    if (!anyPlayableLoc) {
                      return (
                        <button
                          type="button"
                          onClick={() => {
                            resetFateLocal();
                            onConfirmFate(chosenFate.uid, 0);
                          }}
                          className="w-full p-3 rounded-lg border bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-semibold text-[#FAF2E1] cursor-pointer"
                        >
                          Las Maldiciones impiden jugar a {chosenFate.name} en cualquier locación —
                          descartar sin efecto
                        </button>
                      );
                    }
                    return (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {targetPlayer.locations.map((loc, idx) => {
                          const topActions = loc.actions.filter((a) => a.position === 'top');
                          const topActionsText =
                            topActions.length > 0
                              ? topActions
                                  .map((a) =>
                                    a.type === 'gain_power'
                                      ? `+${a.amount} Poder`
                                      : ACTION_META[a.type].shortLabel
                                  )
                                  .join(' · ')
                              : 'Ninguna (todas abajo)';
                          const noJailBlocked =
                            chosenFate.effectKey === 'no_jail' && loc.id === 'pj_jail';
                          const heroPlayCheck =
                            chosenFate.type === 'hero'
                              ? canPlayHeroToLocation(targetPlayer, idx, chosenFate)
                              : { ok: true as const };
                          const allowSnowWhiteLocked =
                            chosenFate.effectKey === 'snow_white_hero' && idx === 3;
                          const disabled =
                            (loc.locked && !allowSnowWhiteLocked) ||
                            noJailBlocked ||
                            !heroPlayCheck.ok;
                          const isExpandedLoc =
                            (isTinkerBell && tinkerBellLocIdx === idx) ||
                            (isStealItemHero && stealItemLocIdx === idx) ||
                            (isKingStefan && kingStefanLocIdx === idx) ||
                            (isKingHubert && kingHubertLocIdx === idx) ||
                            (isAriel && arielLocIdx === idx) ||
                            (isMax && maxLocIdx === idx) ||
                            (isScuttle && scuttleLocIdx === idx) ||
                            (isSebastian && sebastianLocIdx === idx) ||
                            (isEric && ericLocIdx === idx) ||
                            (isHera && heraLocIdx === idx) ||
                            (isPegasus && pegasusLocIdx === idx) ||
                            (isMegara && megaraLocIdx === idx) ||
                            (isHermes && hermesLocIdx === idx) ||
                            (isSneezy && sneezyLocIdx === idx) ||
                            (isBigDaddy && bigDaddyLocIdx === idx) ||
                            (isJuju && jujuLocIdx === idx) ||
                            (isNaveen && naveenLocIdx === idx) ||
                            (isBasil && basilLocIdx === idx) ||
                            (isToby && tobyLocIdx === idx) ||
                            (isSarabi && sarabiLocIdx === idx) ||
                            (isNala && nalaLocIdx === idx) ||
                            (isGastonLumiere && gastonLumiereLocIdx === idx) ||
                            (isGastonMrsPotts && gastonPottsLocIdx === idx) ||
                            (isCruellaCaptain && cruellaCaptainLocIdx === idx) ||
                            (isCruellaColonel && cruellaColonelLocIdx === idx) ||
                            (isCruellaTibbs && cruellaTibbsLocIdx === idx) ||
                            (isCruellaPerdita && cruellaPerditaLocIdx === idx) ||
                            (isGothelMaximus && gothelMaximusLocIdx === idx) ||
                            (isGothelShorty && gothelShortyLocIdx === idx) ||
                            (isSynElastigirl && synElastigirlLocIdx === idx) ||
                            (isSynDash && synDashLocIdx === idx);
                          return (
                            <button
                              key={loc.id}
                              type="button"
                              data-testid={`fate-dest-loc-${idx}`}
                              disabled={disabled}
                              onClick={() => handleDefaultFateLocClick(idx)}
                              className={`p-2 rounded-lg border text-left transition-all ${
                                disabled
                                  ? 'bg-[#14101A] border-white/10 opacity-40 cursor-not-allowed'
                                  : isExpandedLoc
                                    ? 'bg-[#362646] border-[#F0C45A] cursor-pointer'
                                    : 'bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] hover:bg-[#2F243F] cursor-pointer'
                              }`}
                            >
                              <div className="font-display text-xs font-bold text-[#FAF2E1] leading-tight">
                                {loc.name}
                              </div>
                              <div
                                className={`text-[10.5px] mt-0.5 leading-snug ${
                                  !heroPlayCheck.ok || noJailBlocked
                                    ? 'text-red-300'
                                    : 'text-[#D7B978]'
                                }`}
                              >
                                {noJailBlocked
                                  ? 'Lady Kluck no puede jugarse aquí'
                                  : !heroPlayCheck.ok
                                    ? heroPlayCheck.reason
                                    : `Arriba: ${topActionsText}`}
                              </div>
                              <div className="text-[10px] text-[#A89BB4] mt-0.5">
                                Héroes: {loc.heroes.length} · Aliados:{' '}
                                {loc.allies.filter((a) => !a.isWicket).length}
                                {targetPlayer.villainId === 'maleficent'
                                  ? ` · Mald.: ${loc.curses.length}`
                                  : targetPlayer.villainId === 'queen_of_hearts'
                                    ? ` · Arcos: ${loc.allies.filter((a) => a.isWicket).length}`
                                    : ''}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              ) : null}
                </div>
              </div>
            </>
          );
        })()}

        {/* 4. VANQUISH SELECT */}
        {pending.type === 'vanquish_select' && (() => {
          const allHeroLocations = activePlayer.locations
            .map((loc, idx) => ({ loc, idx }))
            .filter(({ loc }) => loc.heroes.length > 0);
          const heroLocations =
            pending.locationIndex !== undefined && pending.requiredAllyUid
              ? allHeroLocations.filter(({ idx }) => idx === pending.locationIndex)
              : allHeroLocations;
          const tauntedActive = hasTauntedHeroInRealm(activePlayer);
          const defaultHeroEntry =
            heroLocations
              .flatMap(({ loc, idx }) => loc.heroes.map((h) => ({ loc, idx, h })))
              .find(({ h }) => canTargetHeroForVanquish(activePlayer, h)) ??
            heroLocations.flatMap(({ loc, idx }) => loc.heroes.map((h) => ({ loc, idx, h })))[0];

          const chosenLocIdx =
            pending.locationIndex !== undefined && pending.requiredAllyUid
              ? pending.locationIndex
              : vanquishLocIdx ?? defaultHeroEntry?.idx ?? 0;
          const chosenLoc = activePlayer.locations[chosenLocIdx];
          const chosenHero =
            chosenLoc?.heroes.find((h) => h.uid === vanquishHeroUid) ??
            defaultHeroEntry?.h ??
            chosenLoc?.heroes[0];
          const isDisguised = chosenHero ? isHeroProtectedByDisguise(chosenHero) : false;
          const blockedByTaunt =
            Boolean(chosenHero) && tauntedActive && !isHeroTaunted(chosenHero!);
          const requiredStr = chosenHero
            ? getHeroEffectiveStrength(chosenLoc, chosenHero, activePlayer)
            : 0;
          const minAllies =
            chosenHero?.effectKey === 'lost_boys_two_allies' ||
            chosenHero?.effectKey === 'guards_two_allies'
              ? 2
              : 1;

          const eligibleAllies =
            chosenHero && !isDisguised && !blockedByTaunt
              ? getEligibleAlliesForHero(activePlayer, chosenLocIdx, chosenHero)
              : [];

          const effectiveSelectedAllies = pending.requiredAllyUid
            ? Array.from(
                new Set([
                  ...(eligibleAllies.some((e) => e.ally.uid === pending.requiredAllyUid)
                    ? [pending.requiredAllyUid]
                    : []),
                  ...vanquishAllies.filter((id) => eligibleAllies.some((e) => e.ally.uid === id)),
                ])
              )
            : vanquishAllies.filter((id) => eligibleAllies.some((e) => e.ally.uid === id));

          const hasHydraSelected = eligibleAllies.some(
            (e) =>
              effectiveSelectedAllies.includes(e.ally.uid) &&
              e.ally.effectKey === 'hydra_return_hand'
          );

          const selectedEntries = eligibleAllies.filter((e) =>
            effectiveSelectedAllies.includes(e.ally.uid)
          );
          const selectedStr =
            selectedEntries.reduce((s, e) => s + e.strength, 0) +
            getNewVillainVanquishBonus(activePlayer, chosenLocIdx, selectedEntries);
          const canConfirm =
            Boolean(chosenHero) &&
            !isDisguised &&
            !blockedByTaunt &&
            selectedStr >= requiredStr &&
            effectiveSelectedAllies.length >= minAllies &&
            (!pending.requiredAllyUid || effectiveSelectedAllies.includes(pending.requiredAllyUid));

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    {pending.oogieWhatHaveWeHere
                      ? '¿Qué Tenemos Aquí? — Vencer Héroe'
                      : pending.isOptionalBonus
                        ? 'Lythos — Acción de Vencer Opcional'
                        : pending.gothelRevengeBonus
                          ? 'Venganza — Acción de Vencer'
                          : pending.keepAllies
                            ? 'Intimidación — Vencer Héroe'
                            : 'Vencer un Héroe'}
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    {pending.oogieWhatHaveWeHere
                      ? 'Tras derrotar al Héroe tirarás 2 dados: con 8 o más tus Aliados se quedan en juego; con 7 o menos regresan a tu mano (los Murciélagos siempre se descartan).'
                      : pending.isOptionalBonus
                        ? 'Lythos acaba de entrar en esta locación. Puedes vencer a un Héroe aquí usando a Lythos (y Aliados/Titanes adicionales si hace falta) u omitir.'
                        : pending.gothelRevengeBonus
                          ? 'Elige un Héroe y Aliados para derrotarlo. Si derrotas a un Héroe que no sea Rapunzel, ganas +1 de Confianza.'
                          : pending.keepAllies
                            ? 'Los Aliados usados en esta acción de Vencer NO se descartarán.'
                            : 'Elige un Héroe y selecciona Aliados o Titanes cuya Fuerza total sea igual o superior a la del Héroe.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Hero selector */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#E8D5AE]">1. Héroe objetivo</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {heroLocations.map(({ loc, idx }) =>
                    loc.heroes.map((h) => {
                      const isSel = chosenHero?.uid === h.uid && chosenLocIdx === idx;
                      const str = getHeroEffectiveStrength(loc, h, activePlayer);
                      const disguised = isHeroProtectedByDisguise(h);
                      const tauntBlocked = tauntedActive && !isHeroTaunted(h);
                      const thumb = ASSETS.fullCardImages[h.defId];
                      return (
                        <button
                          key={h.uid}
                          type="button"
                          onClick={() => {
                            setVanquishLocIdx(idx);
                            setVanquishHeroUid(h.uid);
                            setVanquishAllies([]);
                          }}
                          className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                            disguised
                              ? 'bg-[#22172E] border-purple-400/50 text-[#D9C6EE] opacity-75'
                              : tauntBlocked
                                ? 'bg-[#2A161E] border-rose-400/45 text-[#E8C5CE] opacity-65'
                                : isSel
                                  ? 'bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D]'
                                  : 'bg-[#251E30] border-white/15 text-[#EAE0CC] hover:border-[#C8A253]/60'
                          }`}
                        >
                          {thumb && (
                            <img
                              src={thumb}
                              alt={h.name}
                              referrerPolicy="no-referrer"
                              className="w-10 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0 shadow"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-xs font-bold truncate">{h.name}</span>
                              <span className="text-xs font-bold tabular-nums shrink-0">Fuerza {str}</span>
                            </div>
                            <div
                              className={`text-[11px] mt-0.5 ${
                                disguised
                                  ? 'text-purple-300'
                                  : tauntBlocked
                                    ? 'text-rose-300'
                                    : isSel
                                      ? 'text-[#554430]'
                                      : 'text-[#A89BB4]'
                              }`}
                            >
                              {disguised
                                ? 'Protegido por Disfraz Astuto (paga 2 Poder en el tablero para quitarlo)'
                                : tauntBlocked
                                  ? 'Bloqueado: debes vencer primero a un Héroe con Burla'
                                  : `En ${loc.name}${
                                      isHeroTaunted(h) ? ' · ¡Burla!' : ''
                                    }${h.storedPower ? ` · Retiene ${h.storedPower} Poder` : ''}${
                                      (h.mortalityPotions ?? []).length > 0
                                        ? ' · Poción Mortalidad (conserva Titanes)'
                                        : ''
                                    }`}
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Allies selector */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#E8D5AE]">2. Selecciona tus Aliados / Titanes</span>
                  <span className="font-mono tabular-nums text-[#F3CA68]">
                    Fuerza seleccionada: {selectedStr} / {requiredStr}
                  </span>
                </div>
                {chosenHero?.effectKey === 'immune_wolf_archers' && (
                  <p className="text-[11px] text-amber-300">
                    Skippy: los Lobos Arqueros no pueden usarse para vencer a este Héroe.
                  </p>
                )}
                {chosenHero?.effectKey === 'lost_boys_two_allies' && (
                  <p className="text-[11px] text-amber-300">
                    Niños Perdidos: debes usar al menos 2 Aliados para derrotarlos ({effectiveSelectedAllies.length}/2).
                  </p>
                )}
                {chosenHero?.effectKey === 'guards_two_allies' && (
                  <p className="text-[11px] text-amber-300">
                    Guardias: debes usar al menos 2 Aliados para derrotarlos ({effectiveSelectedAllies.length}/2).
                  </p>
                )}
                {isDisguised ? (
                  <p className="text-xs text-purple-300">
                    Este Héroe tiene Disfraz Astuto y no puede ser vencido hasta pagar 2 de Poder
                    para descartar el disfraz.
                  </p>
                ) : blockedByTaunt ? (
                  <p className="text-xs text-rose-300">
                    Debes derrotar primero a un Héroe con Burla antes de poder vencer a otros Héroes.
                  </p>
                ) : eligibleAllies.length === 0 ? (
                  <p className="text-xs text-red-300">No hay Aliados elegibles para este Héroe.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {eligibleAllies.map(({ ally, locName, isAdjacent, strength }) => {
                      const isRequired = ally.uid === pending.requiredAllyUid;
                      const checked = effectiveSelectedAllies.includes(ally.uid);
                      const displayLoc = isAdjacent ? `${locName} (apoyo adyacente)` : locName;
                      return (
                        <button
                          key={ally.uid}
                          type="button"
                          disabled={isRequired}
                          onClick={() => {
                            if (isRequired) return;
                            setVanquishAllies((prev) =>
                              prev.includes(ally.uid)
                                ? prev.filter((id) => id !== ally.uid)
                                : [...prev, ally.uid]
                            );
                          }}
                          className={`flex items-center justify-between p-3 rounded-lg border text-left transition-all ${
                            isRequired ? 'cursor-default' : 'cursor-pointer'
                          } ${
                            checked
                              ? 'bg-[#2E233E] border-[#F0C45A] text-white'
                              : 'bg-[#20192A] border-white/12 text-[#D5C9DE] hover:border-[#C8A253]/50'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-bold">
                              {ally.name}
                              {isRequired && (
                                <span className="ml-1.5 text-[10px] text-sky-300 font-semibold">
                                  (Obligatorio)
                                </span>
                              )}
                            </div>
                            <div className="text-[10.5px] text-[#A99BB5]">{displayLoc}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#F3CA68] tabular-nums">
                              +{strength}
                            </span>
                            <div
                              className={`w-5 h-5 rounded flex items-center justify-center border ${
                                checked
                                  ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                                  : 'border-white/25'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {hasHydraSelected && !pending.keepAllies && (
                  <label className="flex items-center gap-2 p-2.5 rounded-lg bg-[#162333] border border-sky-400/40 text-xs text-[#E2F1FF] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={returnHydraToHand}
                      onChange={(e) => setReturnHydraToHand(e.target.checked)}
                      className="accent-sky-400 w-4 h-4 shrink-0"
                    />
                    <span>Devolver a Hidra a tu mano en lugar de descartarla</span>
                  </label>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 rounded-md text-xs font-medium text-[#C8BEA9] hover:text-white cursor-pointer"
                >
                  {pending.isOptionalBonus ? 'Omitir' : 'Cancelar'}
                </button>
                <button
                  type="button"
                  disabled={!canConfirm}
                  onClick={() => {
                    if (chosenHero && canConfirm) {
                      const alliesCopy = [...effectiveSelectedAllies];
                      const hydraReturn = returnHydraToHand;
                      setVanquishAllies([]);
                      setReturnHydraToHand(true);
                      onConfirmVanquish(chosenLocIdx, chosenHero.uid, alliesCopy, hydraReturn);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Swords className="w-4 h-4" />
                  Vencer a {chosenHero?.name}
                </button>
              </div>
            </>
          );
        })()}

        {/* 5. MOVE ALLY OR ITEM */}
        {pending.type === 'move_ally_item' && (() => {
          const pieces: Array<{ locIdx: number; locName: string; uid: string; name: string; kind: string }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            if (loc.locked) return;
            if (isSyndromeOmnidroidActiveOnVillainSide(activePlayer, idx) && !hasFrozoneAtLocation(loc)) {
              pieces.push({
                locIdx: idx,
                locName: loc.name,
                uid: '__syn_omnidroid__',
                name: `${getSyndromeOmnidroidName(activePlayer.omnidroidStage)} (Fuerza ${getSyndromeOmnidroidStrength(activePlayer.omnidroidStage)})`,
                kind: 'Omnidroide',
              });
            }
            loc.allies.forEach((a) => {
              if (!canMoveAllyCard(loc, a, activePlayer)) return;
              pieces.push({
                locIdx: idx,
                locName: loc.name,
                uid: a.uid,
                name: a.name,
                kind: a.type === 'titan' ? 'Titán' : 'Aliado',
              });
            });
            loc.items.forEach((i) =>
              pieces.push({ locIdx: idx, locName: loc.name, uid: i.uid, name: i.name, kind: 'Objeto' })
            );
            loc.curses.forEach((c) =>
              pieces.push({ locIdx: idx, locName: loc.name, uid: c.uid, name: c.name, kind: 'Maldición' })
            );
          });
          const activePiece = pieces.find((p) => p.uid === moveSource?.uid) ?? pieces[0];
          const isRoadsterPiece = Boolean(
            activePiece &&
              activePlayer.locations[activePiece.locIdx]?.items.some(
                (i) => i.uid === activePiece.uid && i.effectKey === 'cruella_roadster'
              )
          );
          const adjacentIndices = activePiece
            ? isRoadsterPiece
              ? activePlayer.locations
                  .map((l, i) => ({ l, i }))
                  .filter(({ l, i }) => i !== activePiece.locIdx && !l.locked)
                  .map(({ i }) => i)
              : [activePiece.locIdx - 1, activePiece.locIdx + 1].filter(
                  (i) => i >= 0 && i < activePlayer.locations.length && !activePlayer.locations[i].locked
                )
            : [];

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Mover Aliado u Objeto
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    {isRoadsterPiece
                      ? 'El Descapotable puede moverse a cualquier locación desbloqueada y llevar hasta 2 fichas de Cachorro.'
                      : 'Selecciona una carta de tu Reino y muévela a una locación adyacente.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pieces.map((p) => {
                  const sel = activePiece?.uid === p.uid;
                  return (
                    <button
                      key={p.uid}
                      type="button"
                      onClick={() => setMoveSource({ locIdx: p.locIdx, uid: p.uid, name: p.name })}
                      className={`p-3 rounded-lg border text-left cursor-pointer ${
                        sel
                          ? 'bg-[#2C223B] border-[#F0C45A]'
                          : 'bg-[#20192A] border-white/12 hover:border-[#C8A253]/50'
                      }`}
                    >
                      <div className="text-xs font-bold text-[#FAF2E1]">{p.name}</div>
                      <div className="text-[11px] text-[#A89BB4]">
                        {p.kind} · En {p.locName}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activePiece && (
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Mover {activePiece.name} a:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {adjacentIndices.map((destIdx) => (
                      <button
                        key={destIdx}
                        type="button"
                        onClick={() => {
                          setMoveSource(null);
                          onConfirmMoveAllyItem(activePiece.locIdx, activePiece.uid, destIdx);
                        }}
                        className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                      >
                        {activePlayer.locations[destIdx].name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 6. MOVE HERO */}
        {pending.type === 'move_hero' && (() => {
          const heroes: Array<{
            locIdx: number;
            locName: string;
            uid: string;
            name: string;
            noJail: boolean;
            contractTargets: number[];
          }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            if (loc.locked) return;
            loc.heroes.forEach((h) => {
              const contractTargets = (h.bindingContracts ?? [])
                .map((bc) => getBindingContractTargetLocIdx(bc))
                .filter((x): x is number => x !== null);
              heroes.push({
                locIdx: idx,
                locName: loc.name,
                uid: h.uid,
                name: h.name,
                noJail: h.effectKey === 'no_jail',
                contractTargets,
              });
            });
          });
          const activeHero =
            heroes.find((h) => h.uid === moveSource?.uid) ?? heroes[0];
          const adjacentIndices = activeHero
            ? [activeHero.locIdx - 1, activeHero.locIdx + 1].filter(
                (i) =>
                  i >= 0 &&
                  i < activePlayer.locations.length &&
                  !activePlayer.locations[i].locked &&
                  !(activeHero.noJail && activePlayer.locations[i].id === 'pj_jail')
              )
            : [];

          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">Mover un Héroe</h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Desplaza a un Héroe de tu Reino hacia una locación adyacente.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {heroes.map((h) => {
                  const sel = activeHero?.uid === h.uid;
                  return (
                    <button
                      key={h.uid}
                      type="button"
                      onClick={() => setMoveSource({ locIdx: h.locIdx, uid: h.uid, name: h.name })}
                      className={`p-3 rounded-lg border text-left cursor-pointer ${
                        sel
                          ? 'bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D]'
                          : 'bg-[#20192A] border-white/12 text-[#EAE0CC]'
                      }`}
                    >
                      <div className="text-xs font-bold">{h.name}</div>
                      <div className={`text-[11px] ${sel ? 'text-[#544330]' : 'text-[#A89BB4]'}`}>
                        En {h.locName}
                        {h.contractTargets.length > 0
                          ? ` · Contrato → ${h.contractTargets
                              .map((ti) => activePlayer.locations[ti]?.name)
                              .join(', ')}`
                          : ''}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeHero && (
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Mover a {activeHero.name} hacia:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {adjacentIndices.map((destIdx) => {
                      const triggersContract = activeHero.contractTargets.includes(destIdx);
                      return (
                        <button
                          key={destIdx}
                          type="button"
                          onClick={() => {
                            setMoveSource(null);
                            onConfirmMoveHero(activeHero.locIdx, activeHero.uid, destIdx);
                          }}
                          className={`px-4 py-2.5 rounded-md font-display text-xs font-bold cursor-pointer ${
                            triggersContract
                              ? 'bg-[#A855F7] text-white hover:bg-[#C084FC] shadow-md'
                              : 'bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C]'
                          }`}
                        >
                          {activePlayer.locations[destIdx].name}
                          {triggersContract ? ' (¡Derrota por Contrato!)' : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 7. ACTIVATE CARD */}
        {pending.type === 'activate_select' && (() => {
          const list = getActivatableCards(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">Activar Habilidad</h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige una carta en tu Reino para disparar su habilidad especial.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {list.map(({ locationIndex, card }) => {
                  const effCost = getEffectiveActivateCost(activePlayer, card);
                  const thumb = ASSETS.fullCardImages[card.defId];
                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() => onConfirmActivate(locationIndex, card.uid)}
                      className="p-3 rounded-lg bg-[#241C31] border border-[#C8A253]/50 hover:border-[#F0C45A] hover:bg-[#2E233E] text-left transition-all cursor-pointer flex items-start gap-3"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={card.name}
                          referrerPolicy="no-referrer"
                          className="w-11 aspect-[63/88] rounded object-cover border border-[#C8A253]/50 shrink-0 shadow"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#FAF2E1] truncate">
                            {card.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F3CA68] shrink-0">
                            <Sparkles className="w-3.5 h-3.5" />
                            Coste {effCost}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#A89BB4] mt-0.5">
                          En {activePlayer.locations[locationIndex].name}
                          {card.effectKey === 'toggle_wicket'
                            ? card.isWicket
                              ? ' · Volver a Guardia'
                              : ' · Convertir en Arco'
                            : ''}
                        </div>
                        <p className="text-xs text-[#D1C6DA] mt-1.5 leading-snug">
                          {card.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 8. DISCARD CARDS */}
        {pending.type === 'discard_select' && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">Descartar Cartas</h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Marca las cartas que quieras descartar para robar cartas nuevas al final del turno.
                </p>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Cancelar"
                className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {activePlayer.hand.map((card) => {
                const checked = discardUids.includes(card.uid);
                return (
                  <div key={card.uid} className="relative">
                    <VillainCardView
                      card={card}
                      villainId={activePlayer.villainId}
                      highlighted={checked}
                      size="modal"
                      onClick={() =>
                        setDiscardUids((prev) =>
                          prev.includes(card.uid)
                            ? prev.filter((id) => id !== card.uid)
                            : [...prev, card.uid]
                        )
                      }
                    />
                    {checked && (
                      <div className="pointer-events-none absolute top-2 right-2 z-30 px-1.5 py-0.5 rounded bg-red-700 text-white text-[9.5px] font-bold shadow">
                        Descartar
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 rounded-md text-xs text-[#C8BEA9] hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={discardUids.length === 0}
                onClick={() => {
                  if (discardUids.length === 0) return;
                  const list = [...discardUids];
                  setDiscardUids([]);
                  onConfirmDiscard(list);
                }}
                className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#D4A64A]"
              >
                Confirmar descarte ({discardUids.length})
              </button>
            </div>
          </>
        )}

        {/* 9. TAKE THE SHOT FAILED REVEAL */}
        {pending.type === 'take_the_shot_result' && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Resultado de ¡Hacer el Tiro!
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Coste revelado: <strong className="text-red-300">{pending.totalCost}</strong> vs
                  Fuerza total de tus Arcos:{' '}
                  <strong className="text-[#F3CA68]">{pending.totalWicketStrength}</strong>. El tiro
                  no superó los Arcos esta vez.
                </p>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Cerrar"
                className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 max-w-2xl mx-auto">
              {pending.revealed.map((c) => (
                <VillainCardView
                  key={c.uid}
                  card={c}
                  villainId={activePlayer.villainId}
                  size="modal"
                />
              ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onCancel}
                className="px-5 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] text-[#140F1A] cursor-pointer"
              >
                Continuar
              </button>
            </div>
          </>
        )}

        {/* 10. JAFAR — HYPNOTIZE (Variable Cost = Hero's current Strength) */}
        {pending.type === 'hypnotize_select_hero' && (() => {
          const targets = getHypnotizableHeroes(activePlayer);
          const carpetPriority = hasCarpetInRealm(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Hipnotizar — Elige un Héroe
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Paga Poder igual a la Fuerza actual del Héroe para derrotarlo y convertirlo en
                    tu Aliado (pierde su habilidad de Héroe). Poder actual:{' '}
                    <strong className="text-[#F3CA68] tabular-nums">{activePlayer.power}</strong>.
                  </p>
                  {carpetPriority && (
                    <p className="text-[11px] text-amber-300 mt-1">
                      Alfombra Mágica está en juego: debes derrotarla antes de poder derrotar a
                      otros Héroes.
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {targets.map(({ locIdx, locName, hero, cost }) => {
                  const thumb = ASSETS.fullCardImages[hero.defId];
                  const affordable = activePlayer.power >= cost;
                  return (
                    <button
                      key={hero.uid}
                      type="button"
                      disabled={!affordable}
                      onClick={() => onConfirmHypnotizeHero(locIdx, hero.uid)}
                      className={`p-2.5 rounded-lg border text-left flex items-center gap-2.5 transition-all ${
                        affordable
                          ? 'bg-[#2C1924] border-[#E5B454]/60 hover:border-[#F5CE6B] text-[#FAF2E1] cursor-pointer'
                          : 'bg-[#16111B] border-white/10 text-[#8F849A] opacity-50 cursor-not-allowed'
                      }`}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={hero.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover shrink-0 border border-[#C8A253]/50"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold truncate">
                            {hero.name}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-[#1B1208] border border-[#E5B454]/70 text-[#FCE293] text-[10.5px] font-mono font-bold tabular-nums shrink-0">
                            Coste {cost}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#BEB3C7] mt-0.5">
                          En {locName} · Fuerza {cost}
                          {!affordable ? ' · Poder insuficiente' : ''}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 11. JAFAR — A SNAKE AM I? */}
        {pending.type === 'snake_select_hero' && (() => {
          const targets = getSnakeEligibleHeroes(activePlayer);
          const carpetPriority = hasCarpetInRealm(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    ¿Que Soy una Serpiente?
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige un Héroe en tu locación actual con Fuerza 4 o menos para derrotarlo.
                  </p>
                  {carpetPriority && (
                    <p className="text-[11px] text-amber-300 mt-1">
                      Alfombra Mágica está en juego: debes derrotarla antes que a otros Héroes.
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {targets.map(({ locIdx, hero, str }) => {
                  const thumb = ASSETS.fullCardImages[hero.defId];
                  return (
                    <button
                      key={hero.uid}
                      type="button"
                      onClick={() => onConfirmSnakeAmI(locIdx, hero.uid)}
                      className="p-2.5 rounded-lg border text-left bg-[#2E1922] border-[#E5B454]/60 hover:border-[#F5CE6B] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={hero.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover shrink-0 border border-[#C8A253]/50"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="font-display text-xs font-bold truncate">
                          Derrotar a {hero.name}
                        </div>
                        <div className="text-[11px] text-[#BEB3C7]">Fuerza {str}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 12. JAFAR — SCRYING */}
        {pending.type === 'scrying_choose_type' && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Adivinación — Elige tipo de carta
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Revela cartas de tu mazo hasta encontrar un Objeto o un Aliado y ponlo en tu mano.
                  El resto se descarta.
                </p>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Cancelar"
                className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => onConfirmScrying('item')}
                className="p-4 rounded-lg border bg-[#2C1B25] border-[#E5B454]/65 hover:border-[#F7D67C] hover:bg-[#3A2230] text-left cursor-pointer space-y-1"
              >
                <div className="font-display text-base font-bold text-[#FCE293]">Buscar Objeto</div>
                <p className="text-xs text-[#CFC5B4]">
                  Encuentra Colgante Escarabajo, Lámpara Mágica, Bastón Serpiente, Reloj de Arena o
                  Cimitarra.
                </p>
              </button>
              <button
                type="button"
                onClick={() => onConfirmScrying('ally')}
                className="p-4 rounded-lg border bg-[#2C1B25] border-[#E5B454]/65 hover:border-[#F7D67C] hover:bg-[#3A2230] text-left cursor-pointer space-y-1"
              >
                <div className="font-display text-base font-bold text-[#FCE293]">Buscar Aliado</div>
                <p className="text-xs text-[#CFC5B4]">
                  Encuentra a Iago, Razoul, Gazeem o un Guardia de Palacio.
                </p>
              </button>
            </div>
          </>
        )}

        {/* 13. JAFAR — NECESSARY SACRIFICE */}
        {pending.type === 'necessary_sacrifice_select' && (() => {
          const targets = getNecessarySacrificeTargets(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Sacrificio Necesario (+3 Poder)
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige un Aliado o un Objeto en tu Reino para descartarlo y ganar 3 de Poder.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {targets.map((t) => {
                  const thumb = ASSETS.fullCardImages[t.card.defId];
                  return (
                    <button
                      key={`${t.kind}_${t.locIdx}_${t.card.uid}`}
                      type="button"
                      onClick={() =>
                        onConfirmNecessarySacrifice({
                          kind: t.kind,
                          locIdx: t.locIdx,
                          uid: t.card.uid,
                          allyUid: t.allyUid,
                        })
                      }
                      className="p-2.5 rounded-lg border text-left bg-[#291922] border-[#E5B454]/55 hover:border-[#F7D67C] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={t.card.name}
                          referrerPolicy="no-referrer"
                          className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="font-display text-xs font-bold truncate">
                          Descartar {t.card.name}
                        </div>
                        <div className="text-[11px] text-[#BEB3C7]">
                          {t.kind === 'attached_item'
                            ? `Vinculado a ${t.allyName} (${t.locName})`
                            : `${t.kind === 'ally' ? 'Aliado' : 'Objeto'} en ${t.locName}`}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 14. JAFAR — SORCEROUS POWER (2-Step Move Hero then Move Ally) */}
        {pending.type === 'sorcerous_power_move' && (() => {
          const isHeroStep = pending.step === 'hero';
          const pieces: Array<{ locIdx: number; locName: string; uid: string; defId: string; name: string }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            if (isHeroStep) {
              loc.heroes.forEach((h) =>
                pieces.push({ locIdx: idx, locName: loc.name, uid: h.uid, defId: h.defId, name: h.name })
              );
            } else {
              loc.allies.forEach((a) =>
                pieces.push({ locIdx: idx, locName: loc.name, uid: a.uid, defId: a.defId, name: a.name })
              );
            }
          });
          const activePick =
            sorcerousPick && pieces.some((p) => p.uid === sorcerousPick.uid)
              ? sorcerousPick
              : pieces[0]
                ? { locIdx: pieces[0].locIdx, uid: pieces[0].uid, name: pieces[0].name }
                : null;
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Poder de Hechicero — {isHeroStep ? 'Paso 1: Mover Héroe' : 'Paso 2: Mover Aliado'}
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    {isHeroStep
                      ? 'Mueve un Héroe a cualquier locación desbloqueada (o pasa directamente al paso de Aliado).'
                      : pending.movedHeroName
                        ? `Ya moviste a ${pending.movedHeroName}. Ahora puedes mover un Aliado a cualquier locación desbloqueada o finalizar.`
                        : 'Elige un Aliado para moverlo a cualquier locación desbloqueada.'}
                  </p>
                </div>
                {canDismiss && (
                  <button
                    type="button"
                    onClick={() => {
                      setSorcerousPick(null);
                      onCancel();
                    }}
                    aria-label="Cancelar"
                    className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              {pieces.length > 0 && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pieces.map((p) => {
                      const sel = activePick?.uid === p.uid;
                      const thumb = ASSETS.fullCardImages[p.defId];
                      return (
                        <button
                          key={p.uid}
                          type="button"
                          onClick={() =>
                            setSorcerousPick({ locIdx: p.locIdx, uid: p.uid, name: p.name })
                          }
                          className={`p-2.5 rounded-lg border text-left flex items-center gap-2.5 cursor-pointer ${
                            sel
                              ? 'bg-[#31203B] border-[#F0C45A] text-white'
                              : 'bg-[#20192A] border-white/12 text-[#D8CCE0]'
                          }`}
                        >
                          {thumb && (
                            <img
                              src={thumb}
                              alt={p.name}
                              referrerPolicy="no-referrer"
                              className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">{p.name}</div>
                            <div className="text-[11px] text-[#B4A7BF]">En {p.locName}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {activePick && (
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <div className="text-xs font-semibold text-[#E8D5AE]">
                        Mover a {activePick.name} hacia:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activePlayer.locations.map((loc, destIdx) =>
                          loc.locked || destIdx === activePick.locIdx ? null : (
                            <button
                              key={loc.id}
                              type="button"
                              onClick={() => {
                                const pick = activePick;
                                setSorcerousPick(null);
                                onConfirmSorcerousPowerStep({
                                  fromLocIdx: pick.locIdx,
                                  uid: pick.uid,
                                  toLocIdx: destIdx,
                                });
                              }}
                              className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                            >
                              {loc.name}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setSorcerousPick(null);
                    onConfirmSorcerousPowerStep(null);
                  }}
                  className="px-4 py-2 rounded-md text-xs font-semibold bg-[#251D31] border border-white/20 text-[#EAE0CC] hover:bg-[#332744] cursor-pointer"
                >
                  {isHeroStep ? 'Omitir mover Héroe' : 'Terminar sin mover Aliado'}
                </button>
              </div>
            </>
          );
        })()}

        {/* 15. JAFAR — IAGO ACTIVATE (Move Iago + 1 Item to adjacent unlocked location) */}
        {pending.type === 'iago_activate_move' && (() => {
          const fromLoc = activePlayer.locations[pending.locationIndex];
          const itemsHere = fromLoc?.items ?? [];
          const pickedUid =
            iagoItemUid && itemsHere.some((it) => it.uid === iagoItemUid)
              ? iagoItemUid
              : itemsHere[0]?.uid ?? null;
          const adjIndices = [pending.locationIndex - 1, pending.locationIndex + 1].filter(
            (i) => i >= 0 && i < activePlayer.locations.length && !activePlayer.locations[i].locked
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Activar a Iago — Mover Objeto
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige un Objeto en {fromLoc?.name} para que Iago lo transporte a una locación
                    adyacente desbloqueada.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIagoItemUid(null);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {itemsHere.map((it) => {
                  const sel = pickedUid === it.uid;
                  const thumb = ASSETS.fullCardImages[it.defId];
                  return (
                    <button
                      key={it.uid}
                      type="button"
                      onClick={() => setIagoItemUid(it.uid)}
                      className={`p-2.5 rounded-lg border text-left flex items-center gap-2.5 cursor-pointer ${
                        sel
                          ? 'bg-[#342029] border-[#F0C45A] text-white'
                          : 'bg-[#20192A] border-white/12 text-[#D8CCE0]'
                      }`}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={it.name}
                          referrerPolicy="no-referrer"
                          className="w-9 aspect-[63/88] rounded object-cover shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{it.name}</div>
                        <div className="text-[11px] text-[#B4A7BF]">En {fromLoc.name}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {pickedUid && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Mover a Iago y al Objeto a:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {adjIndices.map((destIdx) => (
                      <button
                        key={activePlayer.locations[destIdx].id}
                        type="button"
                        onClick={() => {
                          const uid = pickedUid;
                          setIagoItemUid(null);
                          onConfirmIagoActivate(uid, destIdx);
                        }}
                        className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                      >
                        {activePlayer.locations[destIdx].name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 16. JAFAR — GAZEEM RECOVER ITEM ON DISCARD */}
        {pending.type === 'gazeem_recover_item' && (() => {
          const owner = game.players[pending.playerIndex];
          const discardItems = owner.villainDiscard.filter((c) => c.type === 'item');
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F5CB76]">
                  Habilidad de Gazeem
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                  Recupera un Objeto del Descarte
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Gazeem fue descartado. Puedes elegir un Objeto de tu pila de descartes y ponerlo
                  en tu mano.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {discardItems.map((it) => (
                  <VillainCardView
                    key={it.uid}
                    card={it}
                    villainId={owner.villainId}
                    size="modal"
                    onClick={() => onConfirmGazeemRecoverItem(it.uid)}
                  />
                ))}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => onConfirmGazeemRecoverItem(null)}
                  className="px-4 py-2 rounded-md text-xs font-semibold bg-[#251D31] border border-white/20 text-[#EAE0CC] hover:bg-[#332744] cursor-pointer"
                >
                  Omitir
                </button>
              </div>
            </>
          );
        })()}

        {/* 17. JAFAR — MANIPULATION CONDITION (Recover any card from Villain Discard) */}
        {pending.type === 'manipulation_recover_card' && (() => {
          const owner = game.players[pending.playerIndex];
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F5CB76]">
                  ¡Manipulación activada!
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                  Elige cualquier carta de tu pila de descartes
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  La carta seleccionada volverá directamente a tu mano.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {owner.villainDiscard.map((c) => (
                  <VillainCardView
                    key={c.uid}
                    card={c}
                    villainId={owner.villainId}
                    size="modal"
                    onClick={() => onConfirmManipulationRecover(c.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* 18. URSULA — BINDING CONTRACT (Attach to eligible Hero) */}
        {pending.type === 'binding_contract_select_hero' && (() => {
          const card = activePlayer.hand.find((c) => c.uid === pending.cardUid);
          if (!card) return null;
          const targetLocIdx = getBindingContractTargetLocIdx(card);
          const targetLocName =
            targetLocIdx !== null ? activePlayer.locations[targetLocIdx]?.name : 'su destino';
          const eligible = getBindingContractEligibleHeroes(activePlayer, card);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#E8B8FF]">
                    Contrato Vinculante
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                    {card.name} — Elige un Héroe
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Vincula este Contrato a un Héroe que NO esté en{' '}
                    <strong className="text-[#E8B8FF]">{targetLocName}</strong>. Si llega a{' '}
                    {targetLocName}, será derrotado de inmediato. (Tienes{' '}
                    <strong className="text-[#F3CA68] tabular-nums">{activePlayer.power}</strong>{' '}
                    Poder).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {eligible.map((entry) => {
                  const thumb = ASSETS.fullCardImages[entry.hero.defId];
                  const cost = getBindingContractCostForHero(entry.hero);
                  return (
                    <button
                      key={entry.hero.uid}
                      type="button"
                      onClick={() => onConfirmBindingContract(entry.locIdx, entry.hero.uid)}
                      className="p-2.5 rounded-lg border text-left bg-[#F5E9CE] border-[#C47AE8] text-[#1D150D] hover:bg-[#FAF1DC] cursor-pointer flex items-center gap-2.5"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={entry.hero.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0 shadow"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold truncate">
                            {entry.hero.name}
                          </span>
                          <span className="text-xs font-bold tabular-nums text-[#5B21B6] shrink-0">
                            Coste {cost}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#554430] mt-0.5">
                          En {entry.locName}
                          {entry.hero.effectKey === 'king_triton_tax' ? ' · Rey Tritón (+1)' : ''}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 19. URSULA — CHANGE FORM (Move Lock Token between Ursula's Lair and The Palace) */}
        {pending.type === 'change_form_select_lock' && (() => {
          const currentLockIdx = getUrsulaLockLocationIndex(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#E8B8FF]">
                    Cambiar de Forma
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                    Mueve el Candado al Palacio o la Guarida de Úrsula
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Actualmente el Candado bloquea{' '}
                    <strong className="text-[#F5DC9B]">
                      {currentLockIdx !== null
                        ? activePlayer.locations[currentLockIdx]?.name
                        : 'ninguna locación'}
                    </strong>
                    . Elige qué locación quieres bloquear ahora (la otra quedará desbloqueada).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {([0, 3] as const).map((lockIdx) => {
                  const loc = activePlayer.locations[lockIdx];
                  const isCurrentLock = currentLockIdx === lockIdx;
                  const otherName = activePlayer.locations[lockIdx === 0 ? 3 : 0]?.name;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => onConfirmChangeForm(lockIdx)}
                      className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${
                        isCurrentLock
                          ? 'bg-[#20192A] border-white/15 hover:border-[#C8A253]/60'
                          : 'bg-[#2E1944] border-[#D88CFF] hover:bg-[#3B2057] shadow-lg'
                      }`}
                    >
                      <div className="font-display text-sm font-bold text-[#FAF2E1]">
                        Bloquear {loc.name}
                      </div>
                      <div className="text-[11px] text-[#D8B8F5] mt-1">
                        {isCurrentLock
                          ? 'Ya tiene el Candado actualmente'
                          : `Desbloqueará ${otherName}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 20. URSULA — GROW GIANT (Perform 1 uncovered action at an adjacent location, even if locked) */}
        {pending.type === 'grow_giant_select_action' && (() => {
          const actions = getGrowGiantAvailableActions(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#E8B8FF]">
                    Volverse Gigante
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                    Elige 1 acción en una locación adyacente
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Puedes realizar cualquier acción disponible en una locación adyacente a Úrsula,
                    incluso si esa locación está bloqueada por el Candado.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {actions.map((entry) => {
                  const meta = ACTION_META[entry.slot.type];
                  const title =
                    entry.slot.type === 'gain_power'
                      ? `Ganar +${entry.slot.amount ?? 1} Poder`
                      : meta.label;
                  return (
                    <button
                      key={`${entry.locIdx}_${entry.slot.id}`}
                      type="button"
                      onClick={() => onConfirmGrowGiantAction(entry.locIdx, entry.slot.id)}
                      className="p-3.5 rounded-lg border text-left bg-[#28163A] border-[#C47AE8]/60 hover:border-[#E8B8FF] hover:bg-[#361E4F] cursor-pointer transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#FAF2E1]">
                          {title}
                        </span>
                        <span className="text-[10.5px] font-semibold text-[#E8B8FF]">
                          {entry.locName}
                          {entry.locked ? ' (Bloqueada)' : ''}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#CFC3DE] mt-0.5">{meta.description}</div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 21. URSULA — OPPORTUNIST (Recover an Item or Effect from Villain Discard) */}
        {pending.type === 'opportunist_recover_card' && (() => {
          const cards = getOpportunistEligibleCards(activePlayer, pending.cardUid);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#E8B8FF]">
                    Oportunista
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                    Elige un Objeto o Efecto de tu pila de descartes
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    La carta elegida volverá directamente a tu mano.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {cards.map((c) => (
                  <VillainCardView
                    key={c.uid}
                    card={c}
                    villainId={activePlayer.villainId}
                    size="modal"
                    onClick={() => onConfirmOpportunistRecover(c.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* 22. URSULA — WHIRLPOOL (Move any Hero to any unlocked location) */}
        {pending.type === 'whirlpool_select_hero' && (() => {
          const eligible = getWhirlpoolEligibleHeroes(activePlayer);
          const activeEntry =
            eligible.find((e) => e.hero.uid === whirlpoolPick?.heroUid) ?? eligible[0];
          const contractTargets = activeEntry
            ? (activeEntry.hero.bindingContracts ?? [])
                .map((bc) => getBindingContractTargetLocIdx(bc))
                .filter((x): x is number => x !== null)
            : [];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#E8B8FF]">
                    Remolino
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                    Mueve un Héroe a cualquier locación desbloqueada
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Coste 2 de Poder (3 para Rey Tritón). Tienes{' '}
                    <strong className="text-[#F3CA68] tabular-nums">{activePlayer.power}</strong>{' '}
                    Poder.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setWhirlpoolPick(null);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {eligible.map((e) => {
                  const sel = activeEntry?.hero.uid === e.hero.uid;
                  const cost = getWhirlpoolCostForHero(e.hero);
                  return (
                    <button
                      key={e.hero.uid}
                      type="button"
                      onClick={() =>
                        setWhirlpoolPick({
                          locIdx: e.locIdx,
                          heroUid: e.hero.uid,
                          name: e.hero.name,
                        })
                      }
                      className={`p-3 rounded-lg border text-left cursor-pointer ${
                        sel
                          ? 'bg-[#F5E9CE] border-[#C47AE8] text-[#1D150D]'
                          : 'bg-[#20192A] border-white/12 text-[#EAE0CC]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">{e.hero.name}</span>
                        <span className="text-[11px] font-bold">Coste {cost}</span>
                      </div>
                      <div className={`text-[11px] ${sel ? 'text-[#544330]' : 'text-[#A89BB4]'}`}>
                        En {e.locName}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeEntry && (
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Mover a {activeEntry.hero.name} hacia:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activePlayer.locations.map((destLoc, destIdx) => {
                      if (destLoc.locked || destIdx === activeEntry.locIdx) return null;
                      const triggersContract = contractTargets.includes(destIdx);
                      return (
                        <button
                          key={destLoc.id}
                          type="button"
                          onClick={() => {
                            setWhirlpoolPick(null);
                            onConfirmWhirlpool(activeEntry.locIdx, activeEntry.hero.uid, destIdx);
                          }}
                          className={`px-4 py-2.5 rounded-md font-display text-xs font-bold cursor-pointer ${
                            triggersContract
                              ? 'bg-[#A855F7] text-white hover:bg-[#C084FC] shadow-md'
                              : 'bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C]'
                          }`}
                        >
                          {destLoc.name}
                          {triggersContract ? ' (¡Derrota por Contrato!)' : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 23. URSULA — POOR UNFORTUNATE SOULS (Move each Hero to an adjacent location) */}
        {pending.type === 'poor_souls_move_heroes' && (() => {
          const nextUid = pending.remainingHeroUids[0];
          let found: { locIdx: number; locName: string; heroName: string; contractTargets: number[] } | null = null;
          activePlayer.locations.forEach((loc, idx) => {
            if (loc.locked) return;
            const h = loc.heroes.find((x) => x.uid === nextUid);
            if (h) {
              found = {
                locIdx: idx,
                locName: loc.name,
                heroName: h.name,
                contractTargets: (h.bindingContracts ?? [])
                  .map((bc) => getBindingContractTargetLocIdx(bc))
                  .filter((x): x is number => x !== null),
              };
            }
          });
          if (!found) return null;
          const info = found as {
            locIdx: number;
            locName: string;
            heroName: string;
            contractTargets: number[];
          };
          const adjIndices = [info.locIdx - 1, info.locIdx + 1].filter(
            (i) => i >= 0 && i < activePlayer.locations.length && !activePlayer.locations[i].locked
          );
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#E8B8FF]">
                  Pobres Almas en Desgracia ({pending.remainingHeroUids.length} restante(s))
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                  Mover a {info.heroName} (actualmente en {info.locName})
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige una locación adyacente desbloqueada para {info.heroName}, o déjalo en su
                  locación actual.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {adjIndices.map((destIdx) => {
                  const triggersContract = info.contractTargets.includes(destIdx);
                  return (
                    <button
                      key={destIdx}
                      type="button"
                      onClick={() =>
                        onConfirmPoorSoulsStep({ heroUid: nextUid, toLocIdx: destIdx })
                      }
                      className={`px-4 py-2.5 rounded-md font-display text-xs font-bold cursor-pointer ${
                        triggersContract
                          ? 'bg-[#A855F7] text-white hover:bg-[#C084FC] shadow-md'
                          : 'bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C]'
                      }`}
                    >
                      Mover a {activePlayer.locations[destIdx].name}
                      {triggersContract ? ' (¡Derrota por Contrato!)' : ''}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => onConfirmPoorSoulsStep({ heroUid: nextUid, skip: true })}
                  className="px-4 py-2.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] hover:bg-[#332744] cursor-pointer"
                >
                  Dejar en {info.locName}
                </button>
              </div>
            </>
          );
        })()}

        {/* 24. URSULA — FLOTSAM / JETSAM ACTIVATE (Move a Hero at their location to an adjacent location) */}
        {pending.type === 'flotsam_jetsam_move_hero' && (() => {
          const srcLoc = activePlayer.locations[pending.locationIndex];
          const heroesHere = srcLoc?.heroes ?? [];
          const selectedHero =
            heroesHere.find((h) => h.uid === flotsamHeroUid) ?? heroesHere[0];
          const contractTargets = selectedHero
            ? (selectedHero.bindingContracts ?? [])
                .map((bc) => getBindingContractTargetLocIdx(bc))
                .filter((x): x is number => x !== null)
            : [];
          const adjIndices = [pending.locationIndex - 1, pending.locationIndex + 1].filter(
            (i) => i >= 0 && i < activePlayer.locations.length && !activePlayer.locations[i].locked
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#E8B8FF]">
                    Activar: {pending.allyName}
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                    Mueve un Héroe desde {srcLoc?.name}
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige un Héroe en {srcLoc?.name} y muévelo a una locación adyacente.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFlotsamHeroUid(null);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {heroesHere.map((h) => (
                  <button
                    key={h.uid}
                    type="button"
                    onClick={() => setFlotsamHeroUid(h.uid)}
                    className={`p-3 rounded-lg border text-left cursor-pointer ${
                      selectedHero?.uid === h.uid
                        ? 'bg-[#F5E9CE] border-[#C47AE8] text-[#1D150D]'
                        : 'bg-[#20192A] border-white/12 text-[#EAE0CC]'
                    }`}
                  >
                    <div className="text-xs font-bold">{h.name}</div>
                    <div className="text-[11px] opacity-80">
                      Fuerza {getHeroEffectiveStrength(srcLoc, h, activePlayer)}
                    </div>
                  </button>
                ))}
              </div>

              {selectedHero && (
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Mover a {selectedHero.name} hacia:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {adjIndices.map((destIdx) => {
                      const triggersContract = contractTargets.includes(destIdx);
                      return (
                        <button
                          key={destIdx}
                          type="button"
                          onClick={() => {
                            setFlotsamHeroUid(null);
                            onConfirmFlotsamJetsamMove(selectedHero.uid, destIdx);
                          }}
                          className={`px-4 py-2.5 rounded-md font-display text-xs font-bold cursor-pointer ${
                            triggersContract
                              ? 'bg-[#A855F7] text-white hover:bg-[#C084FC] shadow-md'
                              : 'bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C]'
                          }`}
                        >
                          {activePlayer.locations[destIdx].name}
                          {triggersContract ? ' (¡Derrota por Contrato!)' : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 25. URSULA — CROWN ACTIVATE (Look at top 2 Fate cards, discard both or return in any order) */}
        {pending.type === 'crown_activate_fate' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#E8B8FF]">
                Activar: Corona
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1] mt-0.5">
                Cartas superiores de tu mazo de Destino
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                Puedes descartarlas ambas o devolverlas a la parte superior de tu mazo de Destino en
                el orden que elijas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 max-w-md gap-4 mx-auto">
              {pending.topTwo.map((fc, idx) => (
                <div key={fc.uid} className="space-y-1 text-center">
                  <div className="text-[11px] font-semibold text-[#E8B8FF]">
                    {idx === 0 ? '1ª carta (arriba)' : '2ª carta'}
                  </div>
                  <FateCardView card={fc} size="modal" />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => onConfirmCrownActivateFate('discard_both')}
                className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#8E1A35] hover:bg-[#A82442] text-white cursor-pointer"
              >
                Descartar ambas
              </button>
              <button
                type="button"
                onClick={() => onConfirmCrownActivateFate('keep_order')}
                className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
              >
                Devolver (1ª arriba)
              </button>
              {pending.topTwo.length > 1 && (
                <button
                  type="button"
                  onClick={() => onConfirmCrownActivateFate('swap_order')}
                  className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#6D28D9] hover:bg-[#7C3AED] text-white cursor-pointer"
                >
                  Invertir orden (2ª arriba)
                </button>
              )}
            </div>
          </>
        )}

        {/* 26. HADES — MORTALITY POTION (Attach to a Hero so Titans aren't discarded on Vanquish) */}
        {pending.type === 'mortality_potion_select_hero' && (() => {
          const heroes: Array<{ locIdx: number; locName: string; uid: string; defId: string; name: string; str: number }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            loc.heroes.forEach((h) =>
              heroes.push({
                locIdx: idx,
                locName: loc.name,
                uid: h.uid,
                defId: h.defId,
                name: h.name,
                str: getHeroEffectiveStrength(loc, h, activePlayer),
              })
            );
          });
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Poción de Mortalidad — Vincular a un Héroe
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Cuando venzas a este Héroe, los Titanes usados NO se descartarán (la poción se
                    descarta).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {heroes.map((h) => {
                  const thumb = ASSETS.fullCardImages[h.defId];
                  return (
                    <button
                      key={h.uid}
                      type="button"
                      onClick={() => onConfirmMortalityPotion(h.locIdx, h.uid)}
                      className="p-2.5 rounded-lg border text-left bg-[#162333] border-sky-400/55 hover:border-[#F0C45A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={h.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="font-display text-xs font-bold truncate">{h.name}</div>
                        <div className="text-[11px] text-sky-300">
                          En {h.locName} · Fuerza {h.str}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 27. HADES — ACHILLES' HEEL (-2 Strength to a Hero until end of turn) */}
        {pending.type === 'achilles_heel_select_hero' && (() => {
          const heroes: Array<{ locIdx: number; locName: string; uid: string; defId: string; name: string; str: number }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            loc.heroes.forEach((h) =>
              heroes.push({
                locIdx: idx,
                locName: loc.name,
                uid: h.uid,
                defId: h.defId,
                name: h.name,
                str: getHeroEffectiveStrength(loc, h, activePlayer),
              })
            );
          });
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Talón de Aquiles — Debilitar Héroe (-2 Fuerza)
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige un Héroe en tu Reino; pierde 2 de Fuerza hasta el final de este turno.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {heroes.map((h) => {
                  const thumb = ASSETS.fullCardImages[h.defId];
                  return (
                    <button
                      key={h.uid}
                      type="button"
                      onClick={() => onConfirmAchillesHeel(h.locIdx, h.uid)}
                      className="p-2.5 rounded-lg border text-left bg-[#162333] border-sky-400/55 hover:border-[#F0C45A] text-[#FAF2E1] cursor-pointer flex items-center gap-2.5"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={h.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="font-display text-xs font-bold truncate">{h.name}</div>
                        <div className="text-[11px] text-sky-300">
                          En {h.locName} · Fuerza {h.str} → {Math.max(0, h.str - 2)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 28. HADES — GET READY TO RUMBLE (Move an untrapped Titan 1 loc [cost 2] or 2 locs [cost 5]) */}
        {pending.type === 'get_ready_rumble_select' && (() => {
          const maxDist: 1 | 2 = activePlayer.power >= 5 ? 2 : 1;
          const movable = getUntrappedMovableTitans(activePlayer, maxDist, false);
          const picked = movable.find((t) => t.titan.uid === rumbleTitanUid) ?? movable[0];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Prepárense para la Acción — Mover un Titán
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Paga 2 Poder para mover un Titán libre 1 locación, o 5 Poder para moverlo 2
                    locaciones (Poder disponible: {activePlayer.power}).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setRumbleTitanUid(null);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {movable.map((entry) => (
                  <button
                    key={entry.titan.uid}
                    type="button"
                    onClick={() => setRumbleTitanUid(entry.titan.uid)}
                    className={`p-3 rounded-lg border text-left cursor-pointer ${
                      picked?.titan.uid === entry.titan.uid
                        ? 'bg-[#172838] border-sky-400'
                        : 'bg-[#20192A] border-white/12 hover:border-sky-400/50'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#FAF2E1]">{entry.titan.name}</div>
                    <div className="text-[11px] text-sky-300">En {entry.locName}</div>
                  </button>
                ))}
              </div>
              {picked && (
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Mover a {picked.titan.name} hacia:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {picked.destinations.map((destIdx) => {
                      const dist = Math.abs(destIdx - picked.locIdx);
                      const cost = dist === 2 ? 5 : 2;
                      const canAfford = activePlayer.power >= cost;
                      return (
                        <button
                          key={`rumble_dest_${destIdx}`}
                          type="button"
                          disabled={!canAfford}
                          onClick={() => {
                            setRumbleTitanUid(null);
                            onConfirmGetReadyRumble(picked.locIdx, picked.titan.uid, destIdx);
                          }}
                          className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#0284C7] hover:bg-[#0EA5E9] disabled:opacity-40 text-white cursor-pointer"
                        >
                          {activePlayer.locations[destIdx].name} ({cost} Poder)
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 29. HADES — PLANETS ALIGN (Pay X Power to untrap X Titans) */}
        {pending.type === 'planets_align_select' && (() => {
          const trapped = getTrappedTitans(activePlayer);
          const validSelected = planetsAlignUids.filter((id) =>
            trapped.some((t) => t.titan.uid === id)
          );
          const maxPick = Math.min(trapped.length, activePlayer.power);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Los Planetas se Alinean — Liberar Titanes
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige hasta <strong className="text-sky-300">{maxPick}</strong> Titanes
                    atrapados (coste: 1 Poder por cada Titán). Seleccionados:{' '}
                    <strong className="text-[#F3CA68]">{validSelected.length}</strong> (coste{' '}
                    {validSelected.length} Poder).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPlanetsAlignUids([]);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {trapped.map(({ locName, titan }) => {
                  const checked = validSelected.includes(titan.uid);
                  const atLimit = !checked && validSelected.length >= maxPick;
                  return (
                    <button
                      key={titan.uid}
                      type="button"
                      disabled={atLimit}
                      onClick={() =>
                        setPlanetsAlignUids((prev) =>
                          prev.includes(titan.uid)
                            ? prev.filter((id) => id !== titan.uid)
                            : [...prev.filter((id) => trapped.some((t) => t.titan.uid === id)), titan.uid].slice(
                                0,
                                maxPick
                              )
                        )
                      }
                      className={`flex items-center justify-between p-3 rounded-lg border text-left transition-all ${
                        checked
                          ? 'bg-[#172838] border-sky-400 text-white cursor-pointer'
                          : atLimit
                            ? 'bg-[#14101A] border-white/10 opacity-40 cursor-not-allowed'
                            : 'bg-[#20192A] border-white/15 text-[#D5C9DE] hover:border-sky-400/50 cursor-pointer'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold">{titan.name}</div>
                        <div className="text-[11px] text-sky-300">Atrapado en {locName}</div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center border ${
                          checked ? 'bg-sky-400 border-sky-400 text-[#0C141F]' : 'border-white/25'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setPlanetsAlignUids([]);
                    onCancel();
                  }}
                  className="px-4 py-2 rounded-md text-xs text-[#C8BEA9] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={validSelected.length === 0}
                  onClick={() => {
                    const copy = [...validSelected];
                    setPlanetsAlignUids([]);
                    onConfirmPlanetsAlign(copy);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#0284C7] hover:bg-[#0EA5E9] disabled:opacity-40 text-white cursor-pointer"
                >
                  Liberar {validSelected.length} Titán(es) por {validSelected.length} Poder
                </button>
              </div>
            </>
          );
        })()}

        {/* 30. HADES — CHARIOT SELECT MOVE */}
        {pending.type === 'chariot_select_move' && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
                  Carruaje de Hades
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Mover a Hades y el Carruaje
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Una vez por turno puedes mover el Carruaje y a Hades a cualquier otra locación y
                  realizar allí 1 acción disponible (excepto Destino).
                </p>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Cancelar"
                className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {activePlayer.locations.map((loc, idx) => {
                if (loc.locked || idx === pending.chariotLocIdx) return null;
                const availCount = getChariotAvailableActions(activePlayer, idx).length;
                return (
                  <button
                    key={`chariot_mv_${loc.id}`}
                    type="button"
                    onClick={() => onConfirmChariotMove(idx)}
                    className="p-3 rounded-lg border text-left bg-[#162333] border-sky-400/55 hover:border-[#F0C45A] cursor-pointer"
                  >
                    <div className="font-display text-xs font-bold text-[#FAF2E1]">{loc.name}</div>
                    <div className="text-[11px] text-sky-300 mt-0.5">
                      {availCount} acción(es) sin Destino disponibles
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* 31. HADES — CHARIOT SELECT ACTION */}
        {pending.type === 'chariot_select_action' && (() => {
          const loc = activePlayer.locations[pending.locationIndex];
          const actions = getChariotAvailableActions(activePlayer, pending.locationIndex);
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
                  Carruaje en {loc.name}
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige 1 Acción Disponible (no Destino)
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Puedes realizar una de las acciones descubiertas aquí o pasar.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {actions.map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => onConfirmChariotAction(slot.id)}
                    className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#0284C7] hover:bg-[#0EA5E9] text-white cursor-pointer"
                  >
                    {slot.type === 'gain_power'
                      ? `Ganar +${slot.amount} Poder`
                      : ACTION_META[slot.type].label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={onSkipChariotAction}
                  className="px-4 py-2.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                >
                  Omitir acción del Carruaje
                </button>
              </div>
            </>
          );
        })()}

        {/* 32. HADES — PYROS UNTRAP TITAN */}
        {pending.type === 'titan_pyros_untrap' && (() => {
          const owner = game.players[pending.playerIndex];
          const loc = owner.locations[pending.locationIndex];
          const trappedHere = loc.allies.filter(
            (a) => a.type === 'titan' && a.trapped && a.uid !== pending.pyrosUid
          );
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
                  Habilidad de Titán: Pyros
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Liberar un Titán en {loc.name}
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Al entrar Pyros en {loc.name}, puedes liberar (desatrapar) a otro Titán en esta
                  locación.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {trappedHere.map((t) => (
                  <button
                    key={t.uid}
                    type="button"
                    onClick={() => onConfirmPyrosUntrap(t.uid)}
                    className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#0284C7] hover:bg-[#0EA5E9] text-white cursor-pointer"
                  >
                    Liberar a {t.name}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onConfirmPyrosUntrap(null)}
                  className="px-4 py-2.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                >
                  Omitir
                </button>
              </div>
            </>
          );
        })()}

        {/* 33. HADES — STRATOS MOVE HERO */}
        {pending.type === 'titan_stratos_move_hero' && (() => {
          const owner = game.players[pending.playerIndex];
          const loc = owner.locations[pending.locationIndex];
          const pickedHero =
            loc.heroes.find((h) => h.uid === stratosHeroUid) ?? loc.heroes[0];
          const adjIndices = [pending.locationIndex - 1, pending.locationIndex + 1].filter(
            (i) => i >= 0 && i < owner.locations.length && !owner.locations[i].locked
          );
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
                  Habilidad de Titán: Stratos
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Mover un Héroe desde {loc.name}
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Al entrar Stratos en {loc.name}, puedes mover a un Héroe de aquí a una locación
                  adyacente.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {loc.heroes.map((h) => (
                  <button
                    key={h.uid}
                    type="button"
                    onClick={() => setStratosHeroUid(h.uid)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                      pickedHero?.uid === h.uid
                        ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                        : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                    }`}
                  >
                    {h.name}
                  </button>
                ))}
              </div>
              {pickedHero && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {adjIndices.map((destIdx) => (
                    <button
                      key={`stratos_dest_${destIdx}`}
                      type="button"
                      onClick={() => {
                        setStratosHeroUid(null);
                        onConfirmStratosMoveHero(pickedHero.uid, destIdx);
                      }}
                      className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#0284C7] hover:bg-[#0EA5E9] text-white cursor-pointer"
                    >
                      Mover {pickedHero.name} → {owner.locations[destIdx].name}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setStratosHeroUid(null);
                      onConfirmStratosMoveHero(null);
                    }}
                    className="px-4 py-2.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                  >
                    Omitir
                  </button>
                </div>
              )}
            </>
          );
        })()}

        {/* 34. HADES — PAIN ESCORT HERO */}
        {pending.type === 'pain_move_hero' && (() => {
          const owner = game.players[pending.playerIndex];
          const fromLoc = owner.locations[pending.fromLocIdx];
          const toLoc = owner.locations[pending.toLocIdx];
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
                  Habilidad de Pena
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Arrastrar un Héroe con Pena hacia {toLoc.name}
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Cuando mueves a Pena, puedes mover también a un Héroe desde {fromLoc.name} hacia{' '}
                  {toLoc.name}.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {fromLoc.heroes.map((h) => (
                  <button
                    key={h.uid}
                    type="button"
                    onClick={() => onConfirmPainMoveHero(h.uid)}
                    className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#0284C7] hover:bg-[#0EA5E9] text-white cursor-pointer"
                  >
                    Mover a {h.name} → {toLoc.name}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onConfirmPainMoveHero(null)}
                  className="px-4 py-2.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                >
                  No mover Héroe
                </button>
              </div>
            </>
          );
        })()}

        {/* 35. HADES — RAGE CONDITION (Move a Hero to any other location) */}
        {pending.type === 'rage_move_hero' && (() => {
          const owner = game.players[pending.playerIndex];
          const heroes: Array<{ fromLocIdx: number; locName: string; heroUid: string; name: string }> = [];
          owner.locations.forEach((loc, idx) => {
            if (loc.locked) return;
            loc.heroes.forEach((h) =>
              heroes.push({ fromLocIdx: idx, locName: loc.name, heroUid: h.uid, name: h.name })
            );
          });
          const picked =
            heroes.find((h) => h.heroUid === rageHeroPick?.heroUid) ?? heroes[0];
          const destIndices = picked
            ? owner.locations
                .map((l, i) => ({ l, i }))
                .filter(({ l, i }) => !l.locked && i !== picked.fromLocIdx)
                .map(({ i }) => i)
            : [];
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Condición: Furia
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Mover un Héroe a cualquier locación
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige qué Héroe de tu Reino desplazar y a qué otra locación moverlo.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {heroes.map((h) => (
                  <button
                    key={h.heroUid}
                    type="button"
                    onClick={() =>
                      setRageHeroPick({
                        fromLocIdx: h.fromLocIdx,
                        heroUid: h.heroUid,
                        name: h.name,
                      })
                    }
                    className={`px-3 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                      picked?.heroUid === h.heroUid
                        ? 'bg-[#D4A64A] border-[#D4A64A] text-[#140F1A]'
                        : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                    }`}
                  >
                    {h.name} ({h.locName})
                  </button>
                ))}
              </div>
              {picked && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  {destIndices.map((destIdx) => (
                    <button
                      key={`rage_dest_${destIdx}`}
                      type="button"
                      onClick={() => {
                        setRageHeroPick(null);
                        onConfirmRageMoveHero(picked.fromLocIdx, picked.heroUid, destIdx);
                      }}
                      className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                    >
                      Mover {picked.name} → {owner.locations[destIdx].name}
                    </button>
                  ))}
                </div>
              )}
            </>
          );
        })()}

        {/* 36. EVIL QUEEN — BREW POISON */}
        {pending.type === 'brew_poison_select' && (() => {
          const tax = getBashfulBrewTax(activePlayer);
          const maxBrew = Math.max(0, activePlayer.power - tax);
          const clamped = Math.min(Math.max(1, brewAmount), Math.max(1, maxBrew));
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#BEF264]">
                    Destilar Veneno
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Convierte cualquier cantidad de Poder en Veneno (1 Poder = 1 Veneno).
                    {tax > 0
                      ? ` Tímido añade +${tax} Poder adicional a esta acción.`
                      : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 rounded-lg bg-[#160D20] border border-[#A3E635]/40 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#E5DAC5]">
                  <span>Poder actual: <strong className="text-[#F3CA68]">{activePlayer.power}</strong></span>
                  <span>Veneno actual: <strong className="text-[#BEF264]">{activePlayer.poison ?? 0}</strong></span>
                  {tax > 0 && <span className="text-amber-300">Tasa Tímido: +{tax} Poder</span>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {Array.from({ length: maxBrew }, (_, i) => i + 1).map((amt) => (
                    <button
                      key={`brew_${amt}`}
                      type="button"
                      onClick={() => setBrewAmount(amt)}
                      className={`px-3.5 py-2 rounded-md font-display text-xs font-bold border cursor-pointer tabular-nums ${
                        clamped === amt
                          ? 'bg-[#84CC16] border-[#BEF264] text-[#0F1B05]'
                          : 'bg-[#241B30] border-white/15 text-[#E5DAC5] hover:border-[#A3E635]/60'
                      }`}
                    >
                      +{amt} Veneno ({amt + tax} Poder)
                    </button>
                  ))}
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 rounded-md text-xs font-semibold bg-[#241C30] text-[#D6CBB8] cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={maxBrew <= 0}
                    onClick={() => {
                      setBrewAmount(1);
                      onConfirmBrewPoison(clamped);
                    }}
                    className="px-5 py-2 rounded-md font-display text-xs font-bold bg-[#84CC16] hover:bg-[#A3E635] text-[#0F1B05] cursor-pointer disabled:opacity-40"
                  >
                    Destilar {clamped} de Veneno
                  </button>
                </div>
              </div>
            </>
          );
        })()}

        {/* 37. EVIL QUEEN — TAKE A BITE (Defeat Hero using Poison) */}
        {pending.type === 'take_a_bite_select_hero' && (() => {
          const targets = getTakeABiteEligibleHeroes(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#BEF264]">
                    Prueba un Bocado — Envenenar a un Héroe
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Descarta Veneno igual a la Fuerza del Héroe en tu misma locación para derrotarlo.
                    Veneno disponible: <strong className="text-[#BEF264]">{activePlayer.poison ?? 0}</strong>.
                    {hasDocInRealm(activePlayer)
                      ? ' (Sabio debe ser derrotado antes que otros Héroes.)'
                      : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {targets.map((t) => (
                  <button
                    key={`bite_${t.hero.uid}`}
                    type="button"
                    onClick={() => onConfirmTakeABite(t.hero.uid)}
                    className={`p-3 rounded-lg border text-left cursor-pointer flex items-center gap-3 ${
                      t.hero.effectKey === 'snow_white_hero'
                        ? 'bg-[#213611] border-[#BEF264] hover:bg-[#2C4717]'
                        : 'bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D] hover:bg-[#FAF1DC]'
                    }`}
                  >
                    {ASSETS.fullCardImages[t.hero.defId] && (
                      <img
                        src={ASSETS.fullCardImages[t.hero.defId]}
                        alt={t.hero.name}
                        referrerPolicy="no-referrer"
                        className="w-11 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div
                        className={`font-display text-sm font-bold truncate ${
                          t.hero.effectKey === 'snow_white_hero' ? 'text-[#ECFCCB]' : ''
                        }`}
                      >
                        {t.hero.name}
                        {t.hero.effectKey === 'snow_white_hero' ? ' · ¡VICTORIA!' : ''}
                      </div>
                      <div
                        className={`text-xs mt-0.5 ${
                          t.hero.effectKey === 'snow_white_hero' ? 'text-[#BEF264]' : 'text-[#554430]'
                        }`}
                      >
                        Coste: {t.poisonCost} Veneno · En {activePlayer.locations[t.locIdx].name}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {/* 38. EVIL QUEEN — BLACK MAGIC (Find Ingredient or Item from deck or discard) */}
        {pending.type === 'black_magic_pick' && (() => {
          const eligible = getBlackMagicEligibleCards(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Magia Negra — Buscar Ingrediente u Objeto
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige un Ingrediente u Objeto de tu mazo o descarte para llevarlo a tu mano y barajar tu mazo.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-[55vh] overflow-y-auto pr-1">
                {eligible.map((item) => (
                  <div key={`bm_${item.source}_${item.card.uid}`} className="flex flex-col gap-1">
                    <VillainCardView
                      card={item.card}
                      villainId="evil_queen"
                      size="modal"
                      onClick={() => onConfirmBlackMagic(item.source, item.card.uid)}
                    />
                    <span className="text-center text-[10px] font-bold uppercase tracking-wider text-[#BEF264]">
                      {item.source === 'deck' ? 'Del Mazo' : 'Del Descarte'}
                    </span>
                  </div>
                ))}
              </div>
            </>
          );
        })()}


        {/* 39. EVIL QUEEN — THUNDERBOLT (Duplicate a played Ingredient) */}
        {pending.type === 'thunderbolt_pick_ingredient' && (() => {
          const eligible = getThunderboltEligibleIngredients(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Relámpago — Duplicar Ingrediente
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige uno de tus Ingredientes ya jugados para volver a ejecutar su habilidad
                    pagando su coste (Poder: <strong className="text-[#F3CA68]">{activePlayer.power}</strong>).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {eligible.map((entry) => (
                  <div key={`tb_${entry.card.defId}`} className="flex flex-col gap-1">
                    <VillainCardView
                      card={entry.card}
                      villainId="evil_queen"
                      size="modal"
                      onClick={() => onConfirmThunderbolt(entry.card.defId)}
                    />
                    <span className="text-center text-[10px] font-bold text-[#F3CA68]">
                      Coste: {entry.effectiveCost} Poder
                    </span>
                  </div>
                ))}
              </div>
            </>
          );
        })()}


        {/* 40. EVIL QUEEN — SCREAM OF FRIGHT (Move Hero to any unlocked location) */}
        {pending.type === 'scream_of_fright_select' && (() => {
          const heroes: Array<{ fromLocIdx: number; locName: string; heroUid: string; name: string }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            loc.heroes.forEach((h) =>
              heroes.push({ fromLocIdx: idx, locName: loc.name, heroUid: h.uid, name: h.name })
            );
          });
          const picked =
            heroes.find((h) => h.heroUid === screamHeroPick?.heroUid) ?? heroes[0];
          const destIndices = picked
            ? activePlayer.locations
                .map((l, i) => ({ l, i }))
                .filter(({ l, i }) => !l.locked && i !== picked.fromLocIdx)
                .map(({ i }) => i)
            : [];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#BEF264]">
                    Grito de Espanto — Mover Héroe
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige cualquier Héroe de tu Reino y muévelo a otra locación desbloqueada.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {heroes.map((h) => (
                  <button
                    key={`sof_${h.heroUid}`}
                    type="button"
                    onClick={() =>
                      setScreamHeroPick({
                        fromLocIdx: h.fromLocIdx,
                        heroUid: h.heroUid,
                        name: h.name,
                      })
                    }
                    className={`px-3 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                      picked?.heroUid === h.heroUid
                        ? 'bg-[#84CC16] border-[#BEF264] text-[#0F1B05]'
                        : 'bg-[#17121F] border-white/15 text-[#EAE0CC]'
                    }`}
                  >
                    {h.name} ({h.locName})
                  </button>
                ))}
              </div>
              {picked && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  {destIndices.map((destIdx) => (
                    <button
                      key={`sof_dest_${destIdx}`}
                      type="button"
                      onClick={() => {
                        setScreamHeroPick(null);
                        onConfirmScreamOfFright(picked.fromLocIdx, picked.heroUid, destIdx);
                      }}
                      className="px-4 py-2.5 rounded-md font-display text-xs font-bold bg-[#84CC16] hover:bg-[#A3E635] text-[#0F1B05] cursor-pointer"
                    >
                      Mover {picked.name} → {activePlayer.locations[destIdx].name}
                    </button>
                  ))}
                </div>
              )}
            </>
          );
        })()}

        {/* 41. EVIL QUEEN — BLACK OF NIGHT (Perform an available action at current location again) */}
        {pending.type === 'black_of_night_select_action' && (() => {
          const options = getBlackOfNightAvailableActions(activePlayer);
          const curLocName = activePlayer.locations[activePlayer.currentLocation]?.name ?? 'tu locación';
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#BEF264]">
                    Oscuridad de la Noche — Repetir Acción
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige una acción descubierta disponible en <strong>{curLocName}</strong> para ejecutarla adicionalmente (o pasa sin usar acción extra).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {options.map((slot) => (
                  <button
                    key={`bon_${slot.id}`}
                    type="button"
                    onClick={() => onConfirmBlackOfNightAction(slot.id)}
                    className="p-3 rounded-lg border text-left bg-[#231B2E] border-[#A3E635]/45 hover:border-[#BEF264] hover:bg-[#2F243F] cursor-pointer"
                  >
                    <div className="font-display text-xs font-bold text-[#FAF2E1]">
                      {ACTION_META[slot.type].label}
                      {slot.amount ? ` (+${slot.amount})` : ''}
                    </div>
                    <div className="text-[11px] text-[#BEF264] mt-0.5">En {curLocName}</div>
                  </button>
                ))}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onConfirmBlackOfNightAction(null)}
                  className="px-4 py-2 rounded-md text-xs font-semibold border border-white/15 bg-white/5 hover:bg-white/10 text-[#EAE0CC] cursor-pointer"
                >
                  Jugar sin repetir acción
                </button>
              </div>
            </>
          );
        })()}

        {/* 42. EVIL QUEEN — MAGIC TOMES (Choose 1 of top 4 to hand, discard rest) */}
        {pending.type === 'magic_tomes_pick' && (
          <>
            <div>
              <h2 className="font-display text-lg font-bold text-[#BEF264]">
                Tomos Mágicos — Elige 1 Carta
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                Elige 1 de estas {pending.revealed.length} cartas para ponerla en tu mano; las demás irán al descarte.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {pending.revealed.map((c) => (
                <VillainCardView
                  key={`tomes_${c.uid}`}
                  card={c}
                  villainId="evil_queen"
                  size="modal"
                  onClick={() => onConfirmMagicTomesPick(c.uid)}
                />
              ))}
            </div>
          </>
        )}

        {/* 43. EVIL QUEEN — HUNTSMAN ACTIVATE MOVE */}
        {pending.type === 'huntsman_move_select' && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Cazador — Mover a Otra Locación
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige a qué locación mover al Cazador (-1 Fuerza a todos los Héroes en su locación).
                </p>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Cancelar"
                className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activePlayer.locations.map((loc, idx) => {
                if (loc.locked || idx === pending.fromLocIdx) return null;
                return (
                  <button
                    key={`huntsman_${loc.id}`}
                    type="button"
                    onClick={() => onConfirmHuntsmanMove(idx)}
                    className="p-3 rounded-lg border text-left bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] cursor-pointer"
                  >
                    <div className="font-display text-sm font-bold text-[#FAF2E1]">{loc.name}</div>
                    <div className="text-[11px] text-[#B4A7BF] mt-0.5">
                      Héroes aquí: {loc.heroes.length}
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* 44. EVIL QUEEN — VANITY CONDITION SCRY TOP 3 */}
        {pending.type === 'vanity_scry_cards' && (() => {
          const cards = pending.topThree;
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#BEF264]">
                  Condición: Vanidad
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Mira las 3 Cartas Superiores
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Marca las cartas que deseas descartar; el resto volverá arriba de tu mazo.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {cards.map((c) => {
                  const markedDiscard = Boolean(vanityDiscardMap[c.uid]);
                  return (
                    <div key={`vanity_${c.uid}`} className="flex flex-col gap-1.5">
                      <VillainCardView
                        card={c}
                        villainId="evil_queen"
                        dimmed={markedDiscard}
                        highlighted={!markedDiscard}
                        size="modal"
                        onClick={() =>
                          setVanityDiscardMap((prev) => ({
                            ...prev,
                            [c.uid]: !prev[c.uid],
                          }))
                        }
                      />
                      <span
                        className={`text-center text-[11px] font-bold ${
                          markedDiscard ? 'text-red-300' : 'text-[#BEF264]'
                        }`}
                      >
                        {markedDiscard ? 'Descartar' : 'Dejar arriba del mazo'}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const discardUids = cards.filter((c) => vanityDiscardMap[c.uid]).map((c) => c.uid);
                    const keepUids = cards.filter((c) => !vanityDiscardMap[c.uid]).map((c) => c.uid);
                    setVanityDiscardMap({});
                    onConfirmVanityScry(discardUids, keepUids);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                >
                  Confirmar Vanidad
                </button>
              </div>
            </>
          );
        })()}

        {/* 45. DR. FACILIER — THE CARDS WILL TELL (Fortune Pile Reveal & Resolution) */}
        {pending.type === 'the_cards_will_tell_resolve' && (() => {
          const facilier = game.players[game.activePlayerIndex];
          const hasTalisman = controlsTalisman(facilier);
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                  Las Cartas lo Dirán — Pila de Fortuna
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  {pending.hasMaskedSpirits
                    ? '¡Espíritus Enmascarados Revelados!'
                    : 'Resuelve las Cartas de Fortuna Reveladas'}
                </h2>
                <p className="text-xs text-[#C7BCCA] mt-0.5">
                  {pending.hasMaskedSpirits
                    ? 'Al revelar Espíritus Enmascarados, se cancelan las demás habilidades de Fortuna y debes descartar todas las cartas reveladas.'
                    : 'Elige en qué orden activar las habilidades de Fortuna reveladas (si tienes el Talismán y revelas Gobernar Nueva Orleans, ganas al instante).'}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {pending.revealed.map((c) => {
                  const canTrigger = !pending.hasMaskedSpirits && hasCardFortuneAbility(c);
                  const isWinCard = c.defId === 'df_rule_new_orleans' && hasTalisman;
                  return (
                    <div key={`tcwt_${c.uid}`} className="flex flex-col gap-1.5">
                      <VillainCardView
                        card={c}
                        villainId="dr_facilier"
                        highlighted={canTrigger}
                        dimmed={pending.hasMaskedSpirits && c.defId !== 'df_masked_spirits'}
                        size="modal"
                        onClick={
                          canTrigger ? () => onConfirmTheCardsWillTell(c.uid) : undefined
                        }
                      />
                      {!pending.hasMaskedSpirits && (
                        <button
                          type="button"
                          disabled={!canTrigger}
                          onClick={() => canTrigger && onConfirmTheCardsWillTell(c.uid)}
                          className={`py-1.5 px-2 rounded text-[11px] font-bold transition-colors ${
                            isWinCard
                              ? 'bg-[#D946EF] hover:bg-[#E879F9] text-[#1A0518] cursor-pointer shadow'
                              : canTrigger
                                ? 'bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer'
                                : 'bg-[#1D1627] text-[#9083A0] cursor-default'
                          }`}
                        >
                          {isWinCard
                            ? '¡Ganar la Partida!'
                            : canTrigger
                              ? `Activar ${c.name}`
                              : 'Sin habilidad de Fortuna'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                {pending.hasMaskedSpirits ? (
                  <button
                    type="button"
                    onClick={() => onConfirmTheCardsWillTell()}
                    className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#9333EA] hover:bg-[#A855F7] text-white cursor-pointer"
                  >
                    Descartar todas las reveladas
                  </button>
                ) : !pending.revealed.some((c) => hasCardFortuneAbility(c)) ? (
                  <button
                    type="button"
                    onClick={() => onConfirmTheCardsWillTell()}
                    className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                  >
                    Finalizar revelación
                  </button>
                ) : null}
              </div>
            </>
          );
        })()}

        {/* 46. DR. FACILIER — SLEIGHT OF HAND (Pick 1 of top 3 to hand, discard rest) */}
        {pending.type === 'sleight_of_hand_pick' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                Juego de Manos
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                Elige 1 Carta para tu Mano
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                Selecciona 1 de las {pending.revealed.length} cartas superiores de tu mazo; el resto
                irá al descarte.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {pending.revealed.map((c) => (
                <VillainCardView
                  key={`soh_${c.uid}`}
                  card={c}
                  villainId="dr_facilier"
                  size="modal"
                  onClick={() => onConfirmSleightOfHandPick(c.uid)}
                />
              ))}
            </div>
          </>
        )}

        {/* 47. DR. FACILIER — FROG FORM (Attach -2 Strength to any Hero in Realm) */}
        {pending.type === 'frog_form_attach' && (() => {
          const allHeroes = activePlayer.locations.flatMap((loc, locIdx) =>
            loc.heroes.map((h) => ({ locIdx, locName: loc.name, hero: h }))
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#86EFAC]">
                    Forma de Rana
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige un Héroe para transformar (-2 Fuerza)
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    El Héroe elegido pierde 2 de Fuerza y todas sus habilidades quedan anuladas.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {allHeroes.map(({ locIdx, locName, hero }) => {
                  const effStr = getHeroEffectiveStrength(
                    activePlayer.locations[locIdx],
                    hero,
                    activePlayer
                  );
                  return (
                    <button
                      key={`ff_${hero.uid}`}
                      type="button"
                      onClick={() => onConfirmFrogFormAttach(locIdx, hero.uid)}
                      className="p-3 rounded-lg border text-left bg-[#16281F] border-[#86EFAC]/50 hover:border-[#86EFAC] hover:bg-[#1E382B] cursor-pointer flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-display text-sm font-bold text-[#FAF2E1]">
                          {hero.name}
                        </div>
                        <div className="text-[11px] text-[#BBF7D0]">
                          En {locName} · Fuerza {effStr} → {Math.max(0, effStr - 2)}
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#86EFAC]">Transformar</span>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 48. DR. FACILIER — ILLUSION POWDER (Discard up to 2 cards from Fortune Pile) */}
        {pending.type === 'illusion_powder_clean' && (() => {
          const facilier = game.players[pending.playerIndex];
          const fPile = facilier.fortunePile ?? [];
          const validSelected = illusionCleanUids.filter((id) => fPile.some((c) => c.uid === id));
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                  Polvo de Ilusión
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Limpia tu Pila de Fortuna ({validSelected.length}/{pending.maxCount})
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige hasta {pending.maxCount} cartas de tu Pila de Fortuna para descartarlas (ideal
                  para quitar Espíritus Enmascarados o cartas sin habilidad).
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {fPile.map((c) => {
                  const selected = validSelected.includes(c.uid);
                  const atLimit = !selected && validSelected.length >= pending.maxCount;
                  return (
                    <div key={`ip_${c.uid}`} className="flex flex-col gap-1">
                      <VillainCardView
                        card={c}
                        villainId="dr_facilier"
                        highlighted={selected}
                        dimmed={atLimit}
                        disabled={atLimit}
                        size="modal"
                        onClick={() =>
                          setIllusionCleanUids((prev) =>
                            prev.includes(c.uid)
                              ? prev.filter((id) => id !== c.uid)
                              : [...prev.filter((id) => fPile.some((x) => x.uid === id)), c.uid].slice(
                                  0,
                                  pending.maxCount
                                )
                          )
                        }
                      />
                      <span
                        className={`text-center text-[10.5px] font-bold ${
                          selected ? 'text-red-300' : 'text-[#A89CB4]'
                        }`}
                      >
                        {selected ? 'Descartar' : 'Mantener en Fortuna'}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIllusionCleanUids([]);
                    onConfirmIllusionPowderClean([]);
                  }}
                  className="px-4 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                >
                  No descartar ninguna
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const out = [...validSelected];
                    setIllusionCleanUids([]);
                    onConfirmIllusionPowderClean(out);
                  }}
                  className="px-5 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                >
                  Confirmar ({validSelected.length})
                </button>
              </div>
            </>
          );
        })()}

        {/* 49. DR. FACILIER — SHADOW MAN ESCORT */}
        {pending.type === 'shadow_man_escort' && (() => {
          const destName = activePlayer.locations[pending.targetLocationIndex]?.name ?? 'tu destino';
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                  Hombre Sombra
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  ¿Llevar al Hombre Sombra a {destName}?
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Cuando te mueves desde la locación del Hombre Sombra, puedes moverlo contigo gratis.
                </p>
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onConfirmShadowManEscort(false)}
                  className="px-4 py-2.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                >
                  Dejarlo atrás
                </button>
                <button
                  type="button"
                  onClick={() => onConfirmShadowManEscort(true)}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#D946EF] hover:bg-[#E879F9] text-[#1A0518] cursor-pointer"
                >
                  Mover con Hombre Sombra
                </button>
              </div>
            </>
          );
        })()}

        {/* 50. DR. FACILIER — LAWRENCE REACTIVE MOVE */}
        {pending.type === 'lawrence_move_prompt' && (() => {
          const facilier = game.players[pending.playerIndex];
          const destName = facilier.locations[pending.targetLocationIndex]?.name ?? 'la locación';
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                  Habilidad de Lawrence
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  ¿Mover a Lawrence hacia {pending.heroName}?
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  {pending.heroName} entró en {destName}. Puedes mover a Lawrence gratis hasta allí
                  para enfrentarlo.
                </p>
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onConfirmLawrenceMove(false)}
                  className="px-4 py-2.5 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                >
                  Dejar a Lawrence
                </button>
                <button
                  type="button"
                  onClick={() => onConfirmLawrenceMove(true)}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                >
                  Mover a Lawrence a {destName}
                </button>
              </div>
            </>
          );
        })()}

        {/* 51. DR. FACILIER — VOODOO DOLLS MIRROR HERO MOVE */}
        {pending.type === 'voodoo_dolls_move_hero' && (() => {
          const facilier = game.players[pending.playerIndex];
          const eligible = getVoodooDollsEligibleHeroes(facilier, pending.delta);
          const dirLabel = pending.delta > 0 ? 'la derecha' : 'la izquierda';
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                  Muñecos Vudú
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Mueve un Héroe en la misma dirección ({dirLabel})
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Opcional: elige un Héroe de tu Reino para moverlo 1 locación hacia {dirLabel}.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {eligible.map(({ fromLocIdx, toLocIdx, hero }) => (
                  <button
                    key={`vd_${hero.uid}`}
                    type="button"
                    onClick={() => onConfirmVoodooDollsMoveHero(fromLocIdx, hero.uid)}
                    className="p-3 rounded-lg border text-left bg-[#28132B] border-[#E879F9]/50 hover:border-[#F0ABFC] cursor-pointer"
                  >
                    <div className="font-display text-sm font-bold text-[#FAF2E1]">{hero.name}</div>
                    <div className="text-[11px] text-[#E5C5F0] mt-0.5">
                      {facilier.locations[fromLocIdx].name} → {facilier.locations[toLocIdx].name}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onConfirmVoodooDollsMoveHero(null, null)}
                  className="px-4 py-2 rounded-md text-xs font-semibold bg-[#241C30] border border-white/20 text-[#EAE0CC] cursor-pointer"
                >
                  No mover ningún Héroe
                </button>
              </div>
            </>
          );
        })()}

        {/* 52. DR. FACILIER — CANE ADJACENT ACTION */}
        {pending.type === 'cane_select_action' && (() => {
          const options = getCaneAvailableActions(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                    Bastón del Dr. Facilier
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige 1 Acción Descubierta Adyacente
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Puedes realizar 1 acción descubierta (excepto Destino) de una locación adyacente
                    al Bastón una vez por turno.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {options.map(({ locationIndex, locationName, slot }) => (
                  <button
                    key={`cane_${locationIndex}_${slot.id}`}
                    type="button"
                    onClick={() => onConfirmCaneAction(locationIndex, slot.id)}
                    className="p-3 rounded-lg border text-left bg-[#28132B] border-[#E879F9]/50 hover:border-[#F0ABFC] hover:bg-[#361A3A] cursor-pointer"
                  >
                    <div className="font-display text-xs font-bold text-[#FAF2E1]">
                      {ACTION_META[slot.type].label}
                      {slot.amount ? ` (+${slot.amount})` : ''}
                    </div>
                    <div className="text-[11px] text-[#E5C5F0] mt-0.5">En {locationName}</div>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {/* 53. DR. FACILIER — TERROR CONDITION RECOVER ALLY/EFFECT */}
        {pending.type === 'terror_recover_card' && (() => {
          const facilier = game.players[pending.playerIndex];
          const eligible = facilier.villainDiscard.filter(
            (c) => c.type === 'ally' || c.type === 'effect'
          );
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                  Condición: Terror
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Recupera 1 Aliado o Efecto del Descarte
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige una carta de Aliado o Efecto de tu pila de descartes para ponerla en tu mano.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {eligible.map((c) => (
                  <VillainCardView
                    key={`terror_${c.uid}`}
                    card={c}
                    villainId="dr_facilier"
                    size="modal"
                    onClick={() => onConfirmTerrorRecover(c.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* 54. DR. FACILIER — DESPERATION CONDITION PICK FROM FORTUNE PILE */}
        {pending.type === 'desperation_pick_fortune' && (() => {
          const facilier = game.players[pending.playerIndex];
          const fPile = facilier.fortunePile ?? [];
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                  Condición: Desesperación
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Toma 1 Carta de tu Pila de Fortuna
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Mira tu Pila de Fortuna y elige 1 carta para llevarla a tu mano.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {fPile.map((c) => (
                  <VillainCardView
                    key={`desp_${c.uid}`}
                    card={c}
                    villainId="dr_facilier"
                    size="modal"
                    onClick={() => onConfirmDesperationPick(c.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* 55. DR. FACILIER — LOUIS HAND REVEAL TO FORTUNE PILE */}
        {pending.type === 'louis_fortune_pick' && (() => {
          const facilier = game.players[pending.facilierPlayerIndex];
          if (pending.opponentIndex === undefined) {
            return (
              <>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                    Habilidad de Louis
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige qué Rival elegirá una carta de tu mano
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Al moverte a la locación de Louis, un oponente elige 1 carta de tu mano para
                    enviarla a tu Pila de Fortuna.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {game.players
                    .filter((p) => p.playerIndex !== pending.facilierPlayerIndex)
                    .map((opp) => (
                      <button
                        key={`louis_opp_${opp.playerIndex}`}
                        type="button"
                        onClick={() => onConfirmLouisOpponent(opp.playerIndex)}
                        className="p-3 rounded-lg border text-left bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] cursor-pointer"
                      >
                        <div className="font-display text-sm font-bold text-[#FAF2E1]">
                          {VILLAINS[opp.villainId].name}
                        </div>
                        <div className="text-[11px] text-[#BEB3C7] mt-0.5">
                          {opp.isAi ? 'Controlado por IA' : opp.name}
                        </div>
                      </button>
                    ))}
                </div>
              </>
            );
          }

          const eligible = getFacilierHandCardsForLouis(facilier);
          const oppName = VILLAINS[game.players[pending.opponentIndex].villainId].name;
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                  Louis — Decisión de {oppName}
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Envía 1 Carta de la mano del Dr. Facilier a su Pila de Fortuna
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige una carta que pueda entrar en la Pila de Fortuna (preferiblemente una sin
                  habilidad de Fortuna o Espíritus Enmascarados).
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {eligible.map((c) => (
                  <VillainCardView
                    key={`louis_c_${c.uid}`}
                    card={c}
                    villainId="dr_facilier"
                    size="modal"
                    onClick={() => onConfirmLouisFortunePick(c.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* 56. DR. FACILIER — EUDORA DEFEATED (3-4P OPPONENT PICKER) */}
        {pending.type === 'eudora_choose_opponent' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                Habilidad de Eudora
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                Elige qué Rival jugará la carta superior de tu Destino
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                Al derrotar a Eudora, un oponente revela y juega la carta superior de tu mazo de
                Destino.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {game.players
                .filter((p) => p.playerIndex !== pending.facilierPlayerIndex)
                .map((opp) => (
                  <button
                    key={`eud_opp_${opp.playerIndex}`}
                    type="button"
                    onClick={() => onConfirmEudoraOpponent(opp.playerIndex)}
                    className="p-3 rounded-lg border text-left bg-[#231B2E] border-[#C8A253]/45 hover:border-[#F0C45A] cursor-pointer"
                  >
                    <div className="font-display text-sm font-bold text-[#FAF2E1]">
                      {VILLAINS[opp.villainId].name}
                    </div>
                    <div className="text-[11px] text-[#BEB3C7] mt-0.5">
                      {opp.isAi ? 'Controlado por IA' : opp.name}
                    </div>
                  </button>
                ))}
            </div>
          </>
        )}

        {/* 57. DR. FACILIER — CHARLOTTE / ALMOST THERE SCRY TOP 2 TO FORTUNE PILE */}
        {pending.type === 'facilier_scry_fortune' && (() => {
          const cards = pending.revealed;
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0ABFC]">
                  {pending.sourceName} — Cartas Superiores del Dr. Facilier
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige cuáles enviar a la Pila de Fortuna
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Marca las cartas que deseas añadir a la Pila de Fortuna del Dr. Facilier (las demás
                  volverán arriba de su mazo). Las cartas que no pueden entrar en la Pila de Fortuna
                  quedan bloqueadas.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                {cards.map((c) => {
                  const forbidden = Boolean(c.cannotEnterFortunePile);
                  const sendToFortune = !forbidden && Boolean(facilierScryMap[c.uid]);
                  return (
                    <div key={`fscry_${c.uid}`} className="flex flex-col gap-1.5">
                      <VillainCardView
                        card={c}
                        villainId="dr_facilier"
                        highlighted={sendToFortune}
                        dimmed={forbidden}
                        disabled={forbidden}
                        size="modal"
                        onClick={
                          forbidden
                            ? undefined
                            : () =>
                                setFacilierScryMap((prev) => ({
                                  ...prev,
                                  [c.uid]: !prev[c.uid],
                                }))
                        }
                      />
                      <span
                        className={`text-center text-[11px] font-bold ${
                          forbidden
                            ? 'text-[#9D92AA]'
                            : sendToFortune
                              ? 'text-[#F0ABFC]'
                              : 'text-[#DED3BE]'
                        }`}
                      >
                        {forbidden
                          ? 'No puede entrar en Fortuna'
                          : sendToFortune
                            ? 'Enviar a Pila de Fortuna'
                            : 'Devolver arriba del mazo'}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const toFortuneUids = cards
                      .filter((c) => !c.cannotEnterFortunePile && facilierScryMap[c.uid])
                      .map((c) => c.uid);
                    const orderedDeckUids = cards
                      .filter((c) => !toFortuneUids.includes(c.uid))
                      .map((c) => c.uid);
                    setFacilierScryMap({});
                    onConfirmFacilierScryFortune(toFortuneUids, orderedDeckUids);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                >
                  Confirmar
                </button>
              </div>
            </>
          );
        })()}

        {/* 58. RATIGAN — GEARS DISCOUNT SELECT (DISCARD GEARS TO REDUCE ITEM COST BY 3 EACH) */}
        {pending.type === 'gears_discount_select' && (() => {
          const allGears = getRatiganGearsInRealm(activePlayer).filter((g) =>
            pending.availableGearUids.includes(g.card.uid)
          );
          const targetItem = activePlayer.hand.find((c) => c.uid === pending.cardUid);
          const targetName = targetItem?.name ?? 'el Objeto';
          const selectedSet = new Set(gearsSelectedUids ?? pending.selectedGearUids);
          const discount = selectedSet.size * 3;
          const finalCost = Math.max(0, pending.baseEffectiveCost - discount);
          const canAfford = activePlayer.power >= finalCost;
          const destName =
            activePlayer.locations[pending.targetLocationIndex]?.name ?? 'la locación elegida';
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                  {targetName} — Engranajes
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Descarta Engranajes para reducir el coste
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Cada Engranaje descartado reduce el coste en 3 de Poder. Destino:{' '}
                  <span className="font-bold text-[#FAF2E1]">{destName}</span>.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#231B2E] border border-[#C9A24B]/35 text-xs">
                <span className="text-[#E5D5B0]">
                  Coste base: <strong className="text-[#FAF2E1]">{pending.baseEffectiveCost}</strong>{' '}
                  · Descuento: <strong className="text-[#BEF264]">-{discount}</strong>
                </span>
                <span className={canAfford ? 'text-[#BEF264] font-bold' : 'text-[#FCA5A5] font-bold'}>
                  Total: {finalCost} Poder (tienes {activePlayer.power})
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {allGears.map(({ locIdx, card }) => {
                  const checked = selectedSet.has(card.uid);
                  return (
                    <button
                      key={`gear_${card.uid}`}
                      type="button"
                      onClick={() => {
                        const next = new Set(selectedSet);
                        if (next.has(card.uid)) next.delete(card.uid);
                        else next.add(card.uid);
                        setGearsSelectedUids(Array.from(next));
                      }}
                      className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        checked
                          ? 'bg-[#36291A] border-[#F0CF7A] text-[#FAF2E1]'
                          : 'bg-[#21192A] border-white/15 text-[#D6CBB8] hover:border-[#C9A24B]/60'
                      }`}
                    >
                      <div>
                        <div className="font-display text-sm font-bold">{card.name}</div>
                        <div className="text-[11px] text-[#C8B8D6]">
                          En {activePlayer.locations[locIdx]?.name} · -3 Poder
                        </div>
                      </div>
                      {checked && <Check className="w-4 h-4 text-[#F0CF7A] shrink-0" />}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setGearsSelectedUids(null);
                    onCancel();
                  }}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => {
                    const chosen = Array.from(selectedSet);
                    setGearsSelectedUids(null);
                    onConfirmGearsDiscount(chosen);
                  }}
                  className={`px-5 py-2.5 rounded-md font-display text-xs font-bold ${
                    canAfford
                      ? 'bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer'
                      : 'bg-[#2A2233] text-[#7F758B] cursor-not-allowed'
                  }`}
                >
                  Jugar {targetName} ({finalCost} Poder)
                </button>
              </div>
            </>
          );
        })()}

        {/* 59. RATIGAN — CAPTURE SELECT HERO (STR ≤ 3 → SECRET LAIR) */}
        {pending.type === 'capture_select_hero' && (() => {
          const heroes = getRatiganCaptureEligibleHeroes(activePlayer);
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                  Captura
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige un Héroe (Fuerza ≤ 3) para llevarlo a La Guarida Secreta
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {heroes.map((entry) => {
                  const thumb = ASSETS.fullCardImages[entry.hero.defId];
                  return (
                    <button
                      key={`cap_${entry.hero.uid}`}
                      type="button"
                      onClick={() => onConfirmCaptureHero(entry.locIdx, entry.hero.uid)}
                      className="p-2.5 rounded-lg border text-left bg-[#F5E9CE] border-[#D4A64A] text-[#1D150D] hover:bg-[#FAF1DC] cursor-pointer flex items-center gap-2.5"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={entry.hero.name}
                          referrerPolicy="no-referrer"
                          className="w-10 aspect-[63/88] rounded object-cover border border-[#B89D6D] shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">
                          {entry.hero.name} (Fuerza {entry.strength})
                        </div>
                        <div className="text-[11px] text-[#5A4834]">
                          {entry.locName} → La Guarida Secreta
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </>
          );
        })()}

        {/* 60. RATIGAN — THE GREATEST CRIMINAL MIND */}
        {pending.type === 'greatest_criminal_mind_choice' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                La Mayor Mente Criminal
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                Elige tu recompensa
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onConfirmGreatestCriminalMind('draw')}
                className="p-4 rounded-lg border text-left bg-[#231B2E] border-[#C9A24B]/55 hover:border-[#F0CF7A] cursor-pointer"
              >
                <div className="font-display text-sm font-bold text-[#FAF2E1]">
                  Robar 2 cartas
                </div>
                <div className="text-xs text-[#C8B8D6] mt-1">
                  Roba 2 cartas adicionales de tu mazo de Villano.
                </div>
              </button>
              <button
                type="button"
                onClick={() => onConfirmGreatestCriminalMind('power')}
                className="p-4 rounded-lg border text-left bg-[#231B2E] border-[#C9A24B]/55 hover:border-[#F0CF7A] cursor-pointer"
              >
                <div className="font-display text-sm font-bold text-[#F0CF7A]">
                  Ganar +2 de Poder
                </div>
                <div className="text-xs text-[#C8B8D6] mt-1">
                  Añade 2 de Poder a tu reserva.
                </div>
              </button>
            </div>
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </>
        )}

        {/* 61. RATIGAN — FELICIA PLAY PENALTY */}
        {pending.type === 'felicia_play_penalty' && (() => {
          const otherAllies = activePlayer.locations.flatMap((loc, locIdx) =>
            loc.allies
              .filter((a) => a.uid !== pending.cardUid)
              .map((ally) => ({ locIdx, locName: loc.name, ally }))
          );
          const canPay = activePlayer.power >= 2;
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                  Felicia ha entrado en juego
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Paga 2 de Poder o descarta un Aliado
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Felicia exige un tributo inmediato al ser jugada.
                </p>
              </div>
              <button
                type="button"
                disabled={!canPay}
                onClick={() => onConfirmFeliciaPenalty({ mode: 'pay_power' })}
                className={`w-full p-3 rounded-lg border text-left font-display text-sm font-bold ${
                  canPay
                    ? 'bg-[#36291A] border-[#F0CF7A] text-[#FAF2E1] hover:bg-[#473620] cursor-pointer'
                    : 'bg-[#14101A] border-white/10 text-[#7F758B] cursor-not-allowed'
                }`}
              >
                Pagar 2 de Poder (tienes {activePlayer.power})
              </button>
              {otherAllies.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E5D5B0]">
                    O descarta uno de tus Aliados:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {otherAllies.map(({ locIdx, locName, ally }) => (
                      <button
                        key={`fel_${ally.uid}`}
                        type="button"
                        onClick={() =>
                          onConfirmFeliciaPenalty({
                            mode: 'discard_ally',
                            locIdx,
                            allyUid: ally.uid,
                          })
                        }
                        className="p-2.5 rounded-lg border text-left bg-[#28161C] border-[#DC2626]/55 hover:border-[#FCA5A5] text-[#FAF2E1] cursor-pointer"
                      >
                        <div className="text-xs font-bold">{ally.name}</div>
                        <div className="text-[11px] text-[#E5C5C5]">En {locName} → Descartar</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 62. RATIGAN — RUFFIANS BONUS ACTION */}
        {pending.type === 'ruffians_bonus_action' && (() => {
          const actions = getRatiganRuffiansAvailableActions(activePlayer, pending.locationIndex);
          const locName = activePlayer.locations[pending.locationIndex]?.name ?? 'esa locación';
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                  Rufianes — Acción Adicional
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Realiza una acción adicional disponible en {locName}
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  No se puede elegir la acción de Destino.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {actions.map((slot) => (
                  <button
                    key={`ruff_${slot.id}`}
                    type="button"
                    onClick={() => onConfirmRuffiansBonusAction(slot.id)}
                    className="p-3 rounded-lg border text-left bg-[#231B2E] border-[#C9A24B]/55 hover:border-[#F0CF7A] text-[#FAF2E1] cursor-pointer"
                  >
                    <div className="font-display text-sm font-bold">
                      {slot.type === 'gain_power'
                        ? `Ganar +${slot.amount ?? 1} de Poder`
                        : ACTION_META[slot.type].label}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={onSkipRuffiansBonusAction}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Omitir acción extra
                </button>
              </div>
            </>
          );
        })()}

        {/* 63. RATIGAN — AIRSHIP ACTIVATE SELECT */}
        {pending.type === 'airship_activate_select' && (() => {
          const fromLoc = activePlayer.locations[pending.fromLocIdx];
          const alliesHere = fromLoc?.allies ?? [];
          const itemsHere = (fromLoc?.items ?? []).filter((i) => i.uid !== pending.airshipUid);
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                  Activar Dirigible (1 Poder)
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige un pasajero opcional y la locación de destino
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Desde {fromLoc?.name}: puedes transportar 1 Aliado o 1 Objeto (como La Reina Robot)
                  junto con el Dirigible.
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#E5D5B0]">Paso 1: Pasajero (opcional)</div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setAirshipPassenger(null)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                      airshipPassenger === null
                        ? 'bg-[#D4A64A] text-[#140F1A]'
                        : 'bg-[#21192A] border border-white/15 text-[#D6CBB8]'
                    }`}
                  >
                    Solo el Dirigible
                  </button>
                  {alliesHere.map((a) => {
                    const selected =
                      airshipPassenger?.kind === 'ally' && airshipPassenger.uid === a.uid;
                    return (
                      <button
                        key={`air_a_${a.uid}`}
                        type="button"
                        onClick={() => setAirshipPassenger({ kind: 'ally', uid: a.uid })}
                        className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                          selected
                            ? 'bg-[#D4A64A] text-[#140F1A]'
                            : 'bg-[#21192A] border border-[#C9A24B]/45 text-[#FAF2E1]'
                        }`}
                      >
                        Aliado: {a.name}
                      </button>
                    );
                  })}
                  {itemsHere.map((item) => {
                    const selected =
                      airshipPassenger?.kind === 'item' && airshipPassenger.uid === item.uid;
                    return (
                      <button
                        key={`air_i_${item.uid}`}
                        type="button"
                        onClick={() => setAirshipPassenger({ kind: 'item', uid: item.uid })}
                        className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                          selected
                            ? 'bg-[#D4A64A] text-[#140F1A]'
                            : 'bg-[#21192A] border border-[#C9A24B]/45 text-[#FAF2E1]'
                        }`}
                      >
                        Objeto: {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="text-xs font-semibold text-[#E5D5B0]">Paso 2: Locación de destino</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activePlayer.locations.map((loc, idx) => {
                    if (idx === pending.fromLocIdx || loc.locked) return null;
                    return (
                      <button
                        key={`air_dest_${loc.id}`}
                        type="button"
                        onClick={() => {
                          const p = airshipPassenger;
                          setAirshipPassenger(null);
                          onConfirmAirshipActivate(idx, p);
                        }}
                        className="p-3 rounded-lg border text-left bg-[#231B2E] border-[#C9A24B]/55 hover:border-[#F0CF7A] cursor-pointer"
                      >
                        <div className="font-display text-sm font-bold text-[#FAF2E1]">
                          → {loc.name}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setAirshipPassenger(null);
                    onCancel();
                  }}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </>
          );
        })()}

        {/* 64. RATIGAN — FIDGET'S LIST RESULT */}
        {pending.type === 'fidgets_list_result' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                La Lista de Fidget
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                {pending.foundItem
                  ? `¡Encontraste ${pending.foundItem.name} y fue a tu mano!`
                  : 'No se encontró ningún Objeto'}
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                {pluralize(pending.revealed.length, 'carta', 'cartas')} revelada(s). Las demás fueron descartadas.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {pending.revealed.map((c) => (
                <div key={`fl_${c.uid}`} className="w-[140px]">
                  <VillainCardView
                    card={c}
                    villainId="ratigan"
                    highlighted={pending.foundItem?.uid === c.uid}
                    dimmed={pending.foundItem?.uid !== c.uid}
                    size="modal"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={onDismissFidgetsListResult}
                className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
              >
                Continuar
              </button>
            </div>
          </>
        )}

        {/* 65. RATIGAN — EXTRAVAGANT PICK ITEM FROM DISCARD */}
        {pending.type === 'extravagant_pick_item' && (() => {
          const owner = game.players[pending.playerIndex];
          const items = owner.villainDiscard.filter((c) => c.type === 'item');
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                  Condición Extravagante
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Recupera un Objeto de tu pila de descarte a tu mano
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {items.map((item) => (
                  <button
                    key={`ext_${item.uid}`}
                    type="button"
                    onClick={() => onConfirmExtravagantPickItem(item.uid)}
                    className="p-2 rounded-lg border bg-[#231B2E] border-[#C9A24B]/55 hover:border-[#F0CF7A] cursor-pointer text-left"
                  >
                    <VillainCardView card={item} villainId="ratigan" size="board" />
                    <div className="text-center text-[11px] font-bold text-[#F0CF7A] mt-1">
                      Añadir a mano
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => onConfirmExtravagantPickItem(null)}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Omitir
                </button>
              </div>
            </>
          );
        })()}

        {/* 66. RATIGAN — OLIVIA DEFEATED CHOOSE OPPONENT */}
        {pending.type === 'olivia_defeated_choose_opponent' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                Olivia ha sido derrotada
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                Elige un oponente para revelar y jugar la carta superior de tu mazo de Destino
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {game.players
                .filter((p) => p.playerIndex !== pending.ratiganPlayerIndex)
                .map((opp) => (
                  <button
                    key={`oli_${opp.playerIndex}`}
                    type="button"
                    onClick={() => onConfirmOliviaOpponent(opp.playerIndex)}
                    className="p-3.5 rounded-lg border text-left bg-[#231B2E] border-[#C9A24B]/55 hover:border-[#F0CF7A] cursor-pointer"
                  >
                    <div className="font-display text-sm font-bold text-[#FAF2E1]">
                      {VILLAINS[opp.villainId].name}
                    </div>
                    <div className="text-[11px] text-[#BEB3C7] mt-0.5">
                      {opp.isAi ? 'Controlado por IA' : opp.name}
                    </div>
                  </button>
                ))}
            </div>
          </>
        )}

        {/* 67. RATIGAN — BASIL MOVED DISCARD ITEM */}
        {pending.type === 'basil_discard_item' && (() => {
          const ratigan = game.players[pending.ratiganPlayerIndex];
          const loc = ratigan.locations[pending.locationIndex];
          const items = loc ? getRatiganItemsAtLocation(loc) : [];
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0CF7A]">
                  Basil se ha movido a {loc?.name}
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Opcional: descarta 1 Objeto de {loc?.name}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {items.map((entry) => {
                  const isRobotQueen = entry.item.effectKey === 'robot_queen';
                  return (
                    <button
                      key={`bm_${entry.item.uid}_${entry.attachedToAllyUid ?? ''}`}
                      type="button"
                      onClick={() =>
                        onConfirmBasilDiscardItem({
                          itemUid: entry.item.uid,
                          attachedToAllyUid: entry.attachedToAllyUid,
                        })
                      }
                      className={`p-3 rounded-lg border text-left cursor-pointer ${
                        isRobotQueen
                          ? 'bg-[#3B1218] border-[#EF4444]/70 hover:border-[#FCA5A5] text-[#FAF2E1]'
                          : 'bg-[#231B2E] border-[#C9A24B]/55 hover:border-[#F0CF7A] text-[#FAF2E1]'
                      }`}
                    >
                      <div className="font-display text-sm font-bold">{entry.item.name}</div>
                      <div className="text-[11px] text-[#E5D5B0] mt-0.5">
                        {entry.attachedToAllyName ? `Vinculado a ${entry.attachedToAllyName} · ` : ''}
                        {isRobotQueen
                          ? '¡Descartarla voltea el Objetivo de Ratigan a La Rata!'
                          : 'Descartar Objeto'}
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => onConfirmBasilDiscardItem(null)}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  No descartar Objeto
                </button>
              </div>
            </>
          );
        })()}

        {/* 68. SCAR — INJUSTICE (INSPECT TOP 2 FATE CARDS) */}
        {pending.type === 'injustice_scry' && (() => {
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E42]">
                  Condición: Injusticia
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Inspecciona las 2 cartas superiores de tu mazo de Destino
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Marca las cartas que quieras descartar. Las demás volverán a la parte superior de tu mazo antes de que el rival revele.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
                {pending.topTwo.map((fc) => {
                  const willDiscard = Boolean(injusticeDiscardMap[fc.uid]);
                  return (
                    <div key={`inj_${fc.uid}`} className="flex flex-col gap-1.5 items-center">
                      <FateCardView
                        card={fc}
                        selected={willDiscard}
                        size="modal"
                        onClick={() =>
                          setInjusticeDiscardMap((prev) => ({
                            ...prev,
                            [fc.uid]: !prev[fc.uid],
                          }))
                        }
                      />
                      <span
                        className={`text-[11px] font-bold ${
                          willDiscard ? 'text-[#FCA5A5]' : 'text-[#86EFAC]'
                        }`}
                      >
                        {willDiscard ? 'Se descartará' : 'Vuelve arriba'}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const decisions: Record<string, 'keep' | 'discard'> = {};
                    pending.topTwo.forEach((c) => {
                      decisions[c.uid] = injusticeDiscardMap[c.uid] ? 'discard' : 'keep';
                    });
                    setInjusticeDiscardMap({});
                    onConfirmInjusticeScry(decisions);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D97736] hover:bg-[#F59E42] text-[#1D0B04] cursor-pointer"
                >
                  Confirmar
                </button>
              </div>
            </>
          );
        })()}

        {/* 69. SCAR — SHENZI (PLAY A HYENA FOR FREE) */}
        {pending.type === 'shenzi_free_hyena' && (() => {
          const hyenasInHand = activePlayer.hand.filter((c) => isScarHyena(c));
          const activeHyenaUid =
            shenziHyenaUid && hyenasInHand.some((h) => h.uid === shenziHyenaUid)
              ? shenziHyenaUid
              : hyenasInHand[0]?.uid;
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E42]">
                  Shenzi — Hiena Adicional
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Opcional: juega 1 Hiena de tu mano gratis
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {hyenasInHand.map((h) => (
                  <VillainCardView
                    key={`sh_${h.uid}`}
                    card={h}
                    villainId="scar"
                    highlighted={h.uid === activeHyenaUid}
                    size="modal"
                    onClick={() => setShenziHyenaUid(h.uid)}
                  />
                ))}
              </div>
              {activeHyenaUid && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  {activePlayer.locations.map((loc, idx) => (
                    <button
                      key={`sh_loc_${idx}`}
                      type="button"
                      disabled={loc.locked}
                      onClick={() => {
                        setShenziHyenaUid(null);
                        onConfirmShenziFreeHyena(activeHyenaUid, idx);
                      }}
                      className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer disabled:opacity-40"
                    >
                      Colocar en {loc.name}
                    </button>
                  ))}
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShenziHyenaUid(null);
                    onConfirmShenziFreeHyena(null, null);
                  }}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Omitir
                </button>
              </div>
            </>
          );
        })()}

        {/* 70. SCAR — STAMPEDE (MOVE A HERO ADJACENT + OPTIONAL VANQUISH) */}
        {pending.type === 'stampede_move_hero' && (() => {
          const fromLoc = activePlayer.locations[pending.locationIndex];
          const heroesHere = fromLoc?.heroes ?? [];
          const pickedHeroUid =
            stampedeHeroUid && heroesHere.some((h) => h.uid === stampedeHeroUid)
              ? stampedeHeroUid
              : heroesHere[0]?.uid;
          const adjIndices = [pending.locationIndex - 1, pending.locationIndex + 1].filter(
            (i) => i >= 0 && i < activePlayer.locations.length && !activePlayer.locations[i].locked
          );
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E42]">
                  Estampida en {fromLoc?.name}
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Mueve un Héroe a una locación adyacente
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Después podrás realizar una acción de Vencer en la nueva locación del Héroe.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {heroesHere.map((h) => (
                  <FateCardView
                    key={`st_h_${h.uid}`}
                    card={h}
                    selected={h.uid === pickedHeroUid}
                    size="modal"
                    onClick={() => setStampedeHeroUid(h.uid)}
                  />
                ))}
              </div>
              {pickedHeroUid && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  {adjIndices.map((idx) => (
                    <button
                      key={`st_dest_${idx}`}
                      type="button"
                      onClick={() => {
                        setStampedeHeroUid(null);
                        onConfirmStampedeMoveHero(pickedHeroUid, idx);
                      }}
                      className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                    >
                      Empujar a {activePlayer.locations[idx].name}
                    </button>
                  ))}
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setStampedeHeroUid(null);
                    onConfirmStampedeMoveHero(null, null);
                  }}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Omitir
                </button>
              </div>
            </>
          );
        })()}

        {/* 71. SCAR — FEEDING FRENZY (GATHER ANY HYENAS TO 1 LOCATION) */}
        {pending.type === 'feeding_frenzy_select' && (() => {
          const allHyenas = activePlayer.locations.flatMap((l, lIdx) =>
            l.allies
              .filter((a) => isScarHyena(a))
              .map((a) => ({ locIdx: lIdx, locName: l.name, ally: a }))
          );
          const movable = allHyenas.filter((h) => h.locIdx !== feedingFrenzyDestIdx);
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E42]">
                  Frenesí Alimenticio
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige destino y reúne cualquier número de Hienas allí
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {activePlayer.locations.map((loc, idx) => (
                  <button
                    key={`ff_loc_${idx}`}
                    type="button"
                    disabled={loc.locked}
                    onClick={() => {
                      setFeedingFrenzyDestIdx(idx);
                      setFeedingFrenzyHyenaUids([]);
                    }}
                    className={`px-3 py-1.5 rounded-md font-display text-xs font-bold border cursor-pointer disabled:opacity-40 ${
                      feedingFrenzyDestIdx === idx
                        ? 'bg-[#D97736] text-[#1D0B04] border-[#F59E42]'
                        : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                    }`}
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {movable.map(({ ally, locName }) => {
                  const selected = feedingFrenzyHyenaUids.includes(ally.uid);
                  return (
                    <button
                      key={`ff_hy_${ally.uid}`}
                      type="button"
                      onClick={() =>
                        setFeedingFrenzyHyenaUids((prev) =>
                          prev.includes(ally.uid)
                            ? prev.filter((id) => id !== ally.uid)
                            : [...prev, ally.uid]
                        )
                      }
                      className={`p-2.5 rounded-lg border text-left cursor-pointer ${
                        selected
                          ? 'bg-[#4A1C0B] border-[#F59E42] text-[#FDE6B8]'
                          : 'bg-[#231B2E] border-white/20 text-[#FAF2E1]'
                      }`}
                    >
                      <div className="text-xs font-bold flex items-center justify-between gap-1">
                        <span>{ally.name}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#F59E42]" />}
                      </div>
                      <div className="text-[11px] text-[#BEB3C7]">En {locName}</div>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setFeedingFrenzyHyenaUids(movable.map((m) => m.ally.uid));
                  }}
                  className="text-xs text-[#F59E42] hover:text-[#FDE6B8] cursor-pointer"
                >
                  Seleccionar todas ({movable.length})
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFeedingFrenzyHyenaUids([]);
                      onCancel();
                    }}
                    className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const uids = [...feedingFrenzyHyenaUids];
                      const dest = feedingFrenzyDestIdx;
                      setFeedingFrenzyHyenaUids([]);
                      onConfirmFeedingFrenzy(dest, uids);
                    }}
                    className="px-5 py-2 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                  >
                    Reunir Hienas ({feedingFrenzyHyenaUids.length})
                  </button>
                </div>
              </div>
            </>
          );
        })()}

        {/* 72. SCAR — BE PREPARED (1 EFFECT OR UP TO 2 ALLIES FROM DISCARD) */}
        {pending.type === 'be_prepared_pick' && (() => {
          const eligible = activePlayer.villainDiscard.filter(
            (c) => c.uid !== pending.cardUid && (c.type === 'effect' || c.type === 'ally')
          );
          const picked = eligible.filter((c) => bePreparedUids.includes(c.uid));
          const hasEffect = picked.some((c) => c.type === 'effect');
          const toggleCard = (uid: string, type: 'effect' | 'ally') => {
            setBePreparedUids((prev) => {
              if (prev.includes(uid)) return prev.filter((id) => id !== uid);
              if (type === 'effect') return [uid];
              const prevAllies = prev.filter(
                (id) => eligible.find((c) => c.uid === id)?.type === 'ally'
              );
              if (prevAllies.length >= 2) return [prevAllies[1], uid];
              return [...prevAllies, uid];
            });
          };
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E42]">
                  Prepárate — Pila de descartes de Scar
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Recupera 1 Efecto o hasta 2 Aliados de tu descarte
                </h2>
              </div>
              {eligible.length === 0 ? (
                <div className="py-6 text-center text-xs text-[#BEB3C7]">
                  No hay Efectos ni Aliados en tu pila de descartes.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {eligible.map((c) => {
                    const selected = bePreparedUids.includes(c.uid);
                    return (
                      <VillainCardView
                        key={`bp_${c.uid}`}
                        card={c}
                        villainId="scar"
                        highlighted={selected}
                        size="modal"
                        onClick={() => toggleCard(c.uid, c.type === 'effect' ? 'effect' : 'ally')}
                      />
                    );
                  })}
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-xs text-[#BEB3C7]">
                  Seleccionadas: {picked.length} {hasEffect ? '(1 Efecto)' : '(máx. 2 Aliados)'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const uids = [...bePreparedUids];
                    setBePreparedUids([]);
                    onConfirmBePreparedPick(uids);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                >
                  Confirmar
                </button>
              </div>
            </>
          );
        })()}

        {/* 73. SCAR — STICK WITH ME (PERFORM 1 NON-FATE ACTION AT HYENA'S LOCATION) */}
        {pending.type === 'stick_with_me_choose' && (() => {
          const validLocs = getScarStickWithMeLocations(activePlayer);
          const chosenLocIdx =
            stickWithMeLocIdx !== null && validLocs.includes(stickWithMeLocIdx)
              ? stickWithMeLocIdx
              : validLocs[0] ?? null;
          const actions =
            chosenLocIdx !== null
              ? getScarStickWithMeAvailableActions(activePlayer, chosenLocIdx)
              : [];
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E42]">
                  Quédate Conmigo
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige una locación con Hiena (distinta a Scar) y una acción disponible
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  No se pueden ejecutar acciones de Destino con Quédate Conmigo.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {validLocs.map((idx) => (
                  <button
                    key={`swm_loc_${idx}`}
                    type="button"
                    onClick={() => setStickWithMeLocIdx(idx)}
                    className={`px-3 py-1.5 rounded-md font-display text-xs font-bold border cursor-pointer ${
                      chosenLocIdx === idx
                        ? 'bg-[#D97736] text-[#1D0B04] border-[#F59E42]'
                        : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                    }`}
                  >
                    {activePlayer.locations[idx].name}
                  </button>
                ))}
              </div>
              {chosenLocIdx !== null && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10">
                  {actions.length === 0 ? (
                    <div className="col-span-2 text-xs text-[#BEB3C7] py-4 text-center">
                      No hay acciones disponibles (no Destino) en esta locación.
                    </div>
                  ) : (
                    actions.map((slot) => (
                      <button
                        key={`swm_act_${slot.id}`}
                        type="button"
                        onClick={() => {
                          setStickWithMeLocIdx(null);
                          onConfirmStickWithMeChoose(chosenLocIdx, slot.id);
                        }}
                        className="p-3 rounded-lg border bg-[#231B2E] border-[#F59E42]/55 hover:border-[#FDE6B8] text-left cursor-pointer"
                      >
                        <div className="font-display text-xs font-bold text-[#FAF2E1]">
                          {slot.type === 'gain_power'
                            ? `+${slot.amount ?? 1} Poder`
                            : ACTION_META[slot.type].label}
                        </div>
                        <div className="text-[11px] text-[#BEB3C7] mt-0.5">
                          {ACTION_META[slot.type].description}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setStickWithMeLocIdx(null);
                    onCancel();
                  }}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </>
          );
        })()}

        {/* 74. SCAR — WHISPER (PLAY 1 CARD FROM FATE DISCARD) */}
        {pending.type === 'whisper_pick' && (() => {
          const disc = activePlayer.fateDiscard;
          const activeUid =
            whisperFateUid && disc.some((c) => c.uid === whisperFateUid)
              ? whisperFateUid
              : disc[0]?.uid;
          const pickedCard = disc.find((c) => c.uid === activeUid);
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E42]">
                  Susurro
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige una carta de tu descarte de Destino para jugarla
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {disc.map((c) => (
                  <FateCardView
                    key={`wh_${c.uid}`}
                    card={c}
                    selected={c.uid === activeUid}
                    size="modal"
                    onClick={() => setWhisperFateUid(c.uid)}
                  />
                ))}
              </div>
              {pickedCard && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  {activePlayer.locations.map((loc, idx) => (
                    <button
                      key={`wh_loc_${idx}`}
                      type="button"
                      disabled={loc.locked}
                      onClick={() => {
                        setWhisperFateUid(null);
                        onConfirmWhisperPick(pickedCard.uid, idx);
                      }}
                      className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer disabled:opacity-40"
                    >
                      Jugar {pickedCard.name} en {loc.name}
                    </button>
                  ))}
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setWhisperFateUid(null);
                    onCancel();
                  }}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </>
          );
        })()}

        {/* 75. SCAR — LONG LIVE THE KING (REVEAL 4 FATE, PLAY 1 HERO) */}
        {pending.type === 'long_live_king_pick' && (() => {
          const heroes = pending.revealed.filter((c) => c.type === 'hero');
          const activeUid =
            longLiveHeroUid && heroes.some((h) => h.uid === longLiveHeroUid)
              ? longLiveHeroUid
              : heroes[0]?.uid;
          const pickedHero = heroes.find((h) => h.uid === activeUid);
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E42]">
                  Larga Vida al Rey
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Cartas reveladas del mazo de Destino ({pending.revealed.length})
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Puedes jugar 1 Héroe en tu Reino y descartar el resto.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {pending.revealed.map((c) => (
                  <div key={`llk_${c.uid}`} className={c.type !== 'hero' ? 'opacity-50' : ''}>
                    <FateCardView
                      card={c}
                      selected={c.type === 'hero' && c.uid === activeUid}
                      size="modal"
                      onClick={c.type === 'hero' ? () => setLongLiveHeroUid(c.uid) : undefined}
                    />
                  </div>
                ))}
              </div>
              {pickedHero && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  {activePlayer.locations.map((loc, idx) => (
                    <button
                      key={`llk_loc_${idx}`}
                      type="button"
                      disabled={loc.locked}
                      onClick={() => {
                        setLongLiveHeroUid(null);
                        onConfirmLongLiveTheKingPick(pickedHero.uid, idx);
                      }}
                      className="px-4 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer disabled:opacity-40"
                    >
                      Jugar {pickedHero.name} en {loc.name}
                    </button>
                  ))}
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setLongLiveHeroUid(null);
                    onConfirmLongLiveTheKingPick(null, null);
                  }}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Descartar todas sin jugar Héroe
                </button>
              </div>
            </>
          );
        })()}

        {/* 76. YZMA — PICK ONE OF THE 4 FATE DECKS */}
        {pending.type === 'yzma_pick_fate_deck' && (() => {
          const targetIdx = pending.targetPlayerIndex ?? game.activePlayerIndex;
          const target = game.players[targetIdx];
          const decks = getYzmaFateDecks(target);
          const modeLabel: Record<string, string> = {
            fate: 'Destino contra Yzma',
            superiority: 'Condición: Superioridad',
            after_them: '¡A por ellos!',
            eavesdrop: 'Espiar',
            smash_hammer: 'Aplástalo con un Martillo',
          };
          const modeDesc: Record<string, string> = {
            fate: 'Elige uno de los 4 mazos de Destino de Yzma para revelar las 2 cartas superiores.',
            superiority: '¡Superioridad! Elige qué mazo de Destino debe usar tu oponente.',
            after_them: 'Elige un mazo de Destino: juega todos sus Héroes en esa locación y baraja el resto.',
            eavesdrop: 'Elige un mazo de Destino para mirar todas sus cartas y barajarlo.',
            smash_hammer: 'Elige un mazo de Destino para descartar 2 cartas al azar.',
          };
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                  {modeLabel[pending.mode] ?? 'Mazos de Yzma'}
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige uno de los 4 mazos de Destino
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">{modeDesc[pending.mode]}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {target.locations.map((loc, dIdx) => {
                  const cnt = decks[dIdx]?.length ?? 0;
                  return (
                    <button
                      key={`yz_deck_${dIdx}`}
                      type="button"
                      disabled={cnt === 0}
                      onClick={() => onConfirmYzmaPickFateDeck(dIdx)}
                      className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#270D33] border border-[#C084FC]/55 hover:border-[#F0D6FF] hover:bg-[#3A164B] transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                    >
                      <span className="font-display text-2xl font-bold text-[#F5E8FF] tabular-nums">
                        {cnt}
                      </span>
                      <span className="mt-1 font-display text-xs font-bold text-[#E5B9FF] text-center leading-tight">
                        {loc.name}
                      </span>
                      <span className="mt-0.5 text-[10px] text-[#BEB3C7]">
                        {cnt === 1 ? '1 carta' : `${cnt} cartas`}
                      </span>
                    </button>
                  );
                })}
              </div>
              {canDismiss && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </>
          );
        })()}

        {/* 77. YZMA — EAVESDROP VIEW */}
        {pending.type === 'yzma_eavesdrop_view' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">Espiar</div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                Cartas en el mazo de {activePlayer.locations[pending.deckIndex]?.name}
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                Todas estas cartas ya se han vuelto a barajar en ese mazo.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {pending.cards.map((c) => (
                <FateCardView key={`yz_ev_${c.uid}`} card={c} size="modal" />
              ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onDismissYzmaEavesdrop}
                className="px-4 py-2 rounded-md bg-[#C084FC] hover:bg-[#D8B4FE] text-[#180724] font-display text-xs font-bold cursor-pointer"
              >
                Continuar
              </button>
            </div>
          </>
        )}

        {/* 78. YZMA — AFTER THEM! RESULT */}
        {pending.type === 'yzma_after_them_result' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                ¡A por ellos!
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                Resultado en {activePlayer.locations[pending.deckIndex]?.name}
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                {pluralize(pending.playedHeroes.length, 'Héroe', 'Héroes')} entraron en juego · {pending.returnedCount} cartas barajadas
                {pending.wrongLeversTriggered > 0
                  ? ` · ¡${pending.wrongLeversTriggered} Palanca(s) Equivocada(s) activada(s)!`
                  : ''}
              </p>
            </div>
            {pending.playedHeroes.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {pending.playedHeroes.map((c) => (
                  <FateCardView key={`yz_at_${c.uid}`} card={c} size="modal" />
                ))}
              </div>
            )}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onDismissYzmaAfterThem}
                className="px-4 py-2 rounded-md bg-[#C084FC] hover:bg-[#D8B4FE] text-[#180724] font-display text-xs font-bold cursor-pointer"
              >
                Continuar
              </button>
            </div>
          </>
        )}

        {/* 79. YZMA — SMASH IT WITH A HAMMER RESULT */}
        {pending.type === 'yzma_smash_result' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                Aplástalo con un Martillo
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                Cartas descartadas de {activePlayer.locations[pending.deckIndex]?.name}
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                {pending.wrongLeversTriggered > 0
                  ? `¡Se activó ¡Palanca Equivocada! (${pending.wrongLeversTriggered})! `
                  : ''}
                {pending.kuzcoReshuffled
                  ? '¡Kuzco fue descartado y se volvió a barajar entre los 4 mazos!'
                  : ''}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
              {pending.discardedCards.map((c) => (
                <FateCardView key={`yz_sm_${c.uid}`} card={c} size="modal" />
              ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onDismissYzmaSmash}
                className="px-4 py-2 rounded-md bg-[#C084FC] hover:bg-[#D8B4FE] text-[#180724] font-display text-xs font-bold cursor-pointer"
              >
                Continuar
              </button>
            </div>
          </>
        )}

        {/* 80. YZMA — A CRUEL IRONY */}
        {pending.type === 'yzma_cruel_irony_pick' && (() => {
          const ironCard = activePlayer.hand.find((c) => c.uid === pending.cardUid);
          const ironCost = ironCard ? getEffectiveCardCost(activePlayer, ironCard) : 0;
          const effs = getYzmaCruelIronyEffects(activePlayer);
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                  Una Cruel Ironía
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige un Efecto de tu descarte para volver a jugarlo
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Pagas su coste adicional (tu Poder actual: {activePlayer.power}).
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {effs.map((c) => {
                  const totalCost = ironCost + getEffectiveCardCost(activePlayer, c);
                  const canAfford = activePlayer.power >= totalCost;
                  return (
                    <div key={`yz_ci_${c.uid}`} className={!canAfford ? 'opacity-45' : ''}>
                      <VillainCardView
                        card={c}
                        villainId="yzma"
                        size="modal"
                        onClick={canAfford ? () => onConfirmYzmaCruelIrony(c.uid) : undefined}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </>
          );
        })()}

        {/* 81. YZMA — FINISH THE JOB */}
        {pending.type === 'yzma_finish_job_move' && (() => {
          const destLocs = getYzmaFinishJobLocations(activePlayer);
          const allies = activePlayer.locations.flatMap((l, li) =>
            l.allies.map((a) => ({ fromLocIdx: li, locName: l.name, ally: a }))
          );
          const picked =
            yzmaFinishAlly &&
            allies.some((a) => a.fromLocIdx === yzmaFinishAlly.fromLocIdx && a.ally.uid === yzmaFinishAlly.allyUid)
              ? yzmaFinishAlly
              : allies[0]
                ? { fromLocIdx: allies[0].fromLocIdx, allyUid: allies[0].ally.uid }
                : null;
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                  Termina el Trabajo
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Mueve un Aliado a cualquier locación con un Héroe
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {allies.map((a) => (
                  <button
                    key={`yz_fj_a_${a.ally.uid}`}
                    type="button"
                    onClick={() => setYzmaFinishAlly({ fromLocIdx: a.fromLocIdx, allyUid: a.ally.uid })}
                    className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                      picked?.allyUid === a.ally.uid
                        ? 'bg-[#C084FC] text-[#180724] border-[#F0D6FF]'
                        : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                    }`}
                  >
                    {a.ally.name} ({a.locName})
                  </button>
                ))}
              </div>
              {picked && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  {destLocs
                    .filter((d) => d !== picked.fromLocIdx)
                    .map((dIdx) => (
                      <button
                        key={`yz_fj_d_${dIdx}`}
                        type="button"
                        onClick={() => {
                          setYzmaFinishAlly(null);
                          onConfirmYzmaFinishJob(picked.fromLocIdx, picked.allyUid, dIdx);
                        }}
                        className="px-4 py-2 rounded-md bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer"
                      >
                        Mover a {activePlayer.locations[dIdx]?.name}
                      </button>
                    ))}
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </>
          );
        })()}

        {/* 82. YZMA — BEAUTY SLEEP BONUS */}
        {pending.type === 'yzma_beauty_sleep_bonus' && (() => {
          const realmHeroes = activePlayer.locations.flatMap((l, li) =>
            l.heroes.map((h) => ({ fromLocIdx: li, locName: l.name, hero: h }))
          );
          const adjFor = (fi: number) =>
            [fi - 1, fi + 1].filter(
              (d) => d >= 0 && d < activePlayer.locations.length && !activePlayer.locations[d].locked
            );
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                  Sueño de Belleza
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Bonificaciones de inicio de turno
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Puedes realizar cada una de estas acciones en el orden que prefieras antes de mover.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={pending.didGainPower}
                  onClick={() => onConfirmYzmaBeautySleep('gain_power')}
                  className="px-4 py-2 rounded-md bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer disabled:opacity-35"
                >
                  {pending.didGainPower ? '✓ +2 Poder usado' : 'Gana +2 Poder'}
                </button>
                <button
                  type="button"
                  disabled={pending.didDrawCards}
                  onClick={() => onConfirmYzmaBeautySleep('draw_cards')}
                  className="px-4 py-2 rounded-md bg-[#C084FC] hover:bg-[#D8B4FE] text-[#180724] font-display text-xs font-bold cursor-pointer disabled:opacity-35"
                >
                  {pending.didDrawCards ? '✓ +2 Cartas usado' : 'Roba 2 cartas'}
                </button>
              </div>
              {!pending.didMoveHero && realmHeroes.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E5B9FF]">
                    Mover 1 Héroe a una locación adyacente:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {realmHeroes.map((h) => (
                      <button
                        key={`yz_bs_h_${h.hero.uid}`}
                        type="button"
                        onClick={() => setYzmaSleepHero({ fromLocIdx: h.fromLocIdx, heroUid: h.hero.uid })}
                        className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                          yzmaSleepHero?.heroUid === h.hero.uid
                            ? 'bg-[#C084FC] text-[#180724] border-[#F0D6FF]'
                            : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                        }`}
                      >
                        {h.hero.name} ({h.locName})
                      </button>
                    ))}
                  </div>
                  {yzmaSleepHero && (
                    <div className="flex flex-wrap gap-2">
                      {adjFor(yzmaSleepHero.fromLocIdx).map((dIdx) => (
                        <button
                          key={`yz_bs_d_${dIdx}`}
                          type="button"
                          onClick={() => {
                            const args = { ...yzmaSleepHero, toLocIdx: dIdx };
                            setYzmaSleepHero(null);
                            onConfirmYzmaBeautySleep('move_hero', args);
                          }}
                          className="px-3 py-1.5 rounded bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer"
                        >
                          Mover a {activePlayer.locations[dIdx]?.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setYzmaSleepHero(null);
                    onConfirmYzmaBeautySleep('done');
                  }}
                  className="px-4 py-2 rounded-md border border-white/25 text-xs font-bold text-[#FAF2E1] hover:bg-white/10 cursor-pointer"
                >
                  Terminar y comenzar turno
                </button>
              </div>
            </>
          );
        })()}

        {/* 83. YZMA — FEROCITY DEFEAT HERO */}
        {pending.type === 'yzma_ferocity_defeat' && (() => {
          const yzma = game.players[pending.playerIndex];
          const validHeroes = yzma.locations.flatMap((loc, li) =>
            loc.heroes
              .filter((h) => getHeroEffectiveStrength(loc, h, yzma) <= 3 && canTargetHeroForVanquish(yzma, h))
              .map((h) => ({ locIdx: li, locName: loc.name, hero: h, str: getHeroEffectiveStrength(loc, h, yzma) }))
          );
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                  Condición: Ferocidad
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Derrota a un Héroe con Fuerza 3 o menos
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {validHeroes.map((entry) => (
                  <FateCardView
                    key={`yz_fer_${entry.hero.uid}`}
                    card={entry.hero}
                    effectiveStrength={entry.str}
                    size="modal"
                    onClick={() => onConfirmYzmaFerocityDefeat(entry.locIdx, entry.hero.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* 84. CRUELLA — CAPTURE PUPPY TOKEN */}
        {pending.type === 'cruella_capture_puppy' && (() => {
          const loc = activePlayer.locations[pending.locationIndex];
          const tokens = loc?.puppyTokens ?? [];
          const pongoBlock = loc ? hasPongoAtLocation(loc) : false;
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                    Captura de Cachorros ({pending.capturedCount}/{pending.maxCount})
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige una ficha de Cachorro en {loc?.name}
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    {pongoBlock
                      ? 'Pongo impide capturar fichas de Cachorro en esta locación.'
                      : 'Selecciona una ficha para capturarla y sumarla a tu objetivo de 99 cachorros.'}
                  </p>
                </div>
                {pending.source !== 'jasper' && (
                  <button
                    type="button"
                    onClick={onCancel}
                    aria-label="Cancelar"
                    className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                {tokens.map((tok: PuppyToken) => (
                  <PuppyTokenTile
                    key={`cr_cap_${tok.id}`}
                    token={tok}
                    size="md"
                    onClick={pongoBlock ? undefined : () => onConfirmCruellaCapturePuppy(tok.id)}
                  />
                ))}
              </div>
              {pending.capturedCount >= 1 && (
                <div className="flex justify-end pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onConfirmCruellaCapturePuppy(null)}
                    className="px-4 py-2 rounded-md bg-[#D64545] hover:bg-[#E15555] text-white font-display text-xs font-bold cursor-pointer"
                  >
                    Terminar captura
                  </button>
                </div>
              )}
            </>
          );
        })()}

        {/* 85. CRUELLA — SPOTTED REVEAL UP TO 2 SUPPLY TOKENS */}
        {pending.type === 'cruella_spotted_reveal' && (() => {
          const supply = activePlayer.puppySupply ?? [];
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                  ¡Vistos! ({pending.revealedIds.length}/{pending.maxCount})
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige hasta {pending.maxCount} fichas del Suministro para ponerlas boca arriba
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Las fichas reveladas permanecen boca arriba en tu Suministro sin moverse al Reino.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {supply.map((tok) =>
                  tok.revealed ? (
                    <div key={`cr_sp_${tok.id}`} className="opacity-70">
                      <PuppyTokenTile token={tok} size="md" />
                    </div>
                  ) : (
                    <PuppyTokenTile
                      key={`cr_sp_${tok.id}`}
                      faceDown
                      size="md"
                      onClick={() => onConfirmCruellaSpottedReveal(tok.id)}
                    />
                  )
                )}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onConfirmCruellaSpottedReveal(null)}
                  className="px-4 py-2 rounded-md bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer"
                >
                  Terminar
                </button>
              </div>
            </>
          );
        })()}

        {/* 86. CRUELLA — ADD PUPPY TOKEN FROM SUPPLY */}
        {pending.type === 'cruella_add_puppy_supply' && (() => {
          const owner = game.players[pending.playerIndex ?? game.activePlayerIndex];
          const supply = owner.puppySupply ?? [];
          const sourceTitle =
            pending.source === 'here_puppies'
              ? 'Aquí, Cachorros'
              : pending.source === 'flashlight'
                ? 'Linterna'
                : pending.source === 'horace'
                  ? 'Horace'
                  : 'Condición: Cruel';
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                    {sourceTitle}
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige 1 ficha de Cachorro del Suministro para colocar en el Reino
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Si Anita y Roger están en su locación, la ficha volverá boca arriba al Suministro.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {supply.map((tok) => {
                  const blocked = tok.revealed && hasAnitaRogerAtLocation(owner.locations[tok.locationIndex]);
                  return (
                    <div key={`cr_add_${tok.id}`} className="relative">
                      {tok.revealed ? (
                        <PuppyTokenTile
                          token={tok}
                          size="md"
                          badgeText={blocked ? 'Bloq.' : undefined}
                          onClick={() => onConfirmCruellaAddPuppySupply(tok.id)}
                        />
                      ) : (
                        <PuppyTokenTile
                          faceDown
                          size="md"
                          onClick={() => onConfirmCruellaAddPuppySupply(tok.id)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 rounded-md border border-white/20 text-xs font-semibold text-[#EAE0CC] hover:bg-white/10 cursor-pointer"
                >
                  {pending.source === 'cruel' ? 'Omitir Cruel' : 'Cancelar'}
                </button>
              </div>
            </>
          );
        })()}

        {/* 87. CRUELLA — HORACE CHOICE */}
        {pending.type === 'cruella_horace_choice' && (() => {
          const loc = activePlayer.locations[pending.locationIndex];
          const canCapture =
            Boolean(loc) && (loc.puppyTokens ?? []).length > 0 && !hasPongoAtLocation(loc);
          const canAdd = (activePlayer.puppySupply ?? []).length > 0;
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                    Activar a Horace
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige el efecto de Horace en {loc?.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  disabled={!canCapture}
                  onClick={() => onConfirmCruellaHoraceChoice('capture')}
                  className="p-4 rounded-lg border bg-[#36161B] border-[#FCA5A5]/50 hover:border-[#FCA5A5] text-left cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <div className="font-display text-sm font-bold text-[#FAF2E1]">
                    Capturar 1 ficha de Cachorro aquí
                  </div>
                  <div className="text-xs text-[#D5C9DD] mt-1">
                    {hasPongoAtLocation(loc)
                      ? 'Bloqueado por Pongo en esta locación.'
                      : (loc?.puppyTokens ?? []).length === 0
                        ? 'No hay fichas de Cachorro aquí.'
                        : `Hay ${pluralize(loc.puppyTokens?.length ?? 0, 'ficha', 'fichas')} disponible(s) en ${loc.name}.`}
                  </div>
                </button>
                <button
                  type="button"
                  disabled={!canAdd}
                  onClick={() => onConfirmCruellaHoraceChoice('add')}
                  className="p-4 rounded-lg border bg-[#261B31] border-[#D4A64A]/50 hover:border-[#F0C45A] text-left cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <div className="font-display text-sm font-bold text-[#FAF2E1]">
                    Añadir 1 ficha del Suministro
                  </div>
                  <div className="text-xs text-[#D5C9DD] mt-1">
                    {pluralize((activePlayer.puppySupply ?? []).length, 'ficha', 'fichas')} restantes en el Suministro.
                  </div>
                </button>
              </div>
            </>
          );
        })()}

        {/* 88. CRUELLA — ROADSTER CARRY PUPPIES */}
        {pending.type === 'cruella_roadster_move_puppies' && (() => {
          const fromLoc = activePlayer.locations[pending.fromLocIdx];
          const toLoc = activePlayer.locations[pending.toLocIdx];
          const toks = fromLoc?.puppyTokens ?? [];
          const validSel = cruellaRoadsterIds.filter((id) => toks.some((t) => t.id === id));
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                  Descapotable ({fromLoc?.name} → {toLoc?.name})
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Puedes trasladar hasta {pending.maxCount}{' '}
                  {pending.maxCount === 1 ? 'ficha' : 'fichas'} de Cachorro ({validSel.length}/
                  {pending.maxCount})
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {toks.map((tok) => {
                  const sel = validSel.includes(tok.id);
                  return (
                    <PuppyTokenTile
                      key={`cr_road_${tok.id}`}
                      token={tok}
                      selected={sel}
                      size="md"
                      onClick={() =>
                        setCruellaRoadsterIds((prev) => {
                          const cur = prev.filter((id) => toks.some((t) => t.id === id));
                          if (cur.includes(tok.id)) return cur.filter((id) => id !== tok.id);
                          if (cur.length >= pending.maxCount) return [cur[1] ?? cur[0], tok.id].slice(-pending.maxCount);
                          return [...cur, tok.id];
                        })
                      }
                    />
                  );
                })}
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setCruellaRoadsterIds([]);
                    onConfirmCruellaRoadsterPuppies([]);
                  }}
                  className="px-4 py-2 rounded-md border border-white/20 text-xs font-semibold text-[#EAE0CC] hover:bg-white/10 cursor-pointer"
                >
                  No llevar fichas
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const ids = [...validSel];
                    setCruellaRoadsterIds([]);
                    onConfirmCruellaRoadsterPuppies(ids);
                  }}
                  className="px-4 py-2 rounded-md bg-[#D64545] hover:bg-[#E15555] text-white font-display text-xs font-bold cursor-pointer"
                >
                  Confirmar traslado ({validSel.length})
                </button>
              </div>
            </>
          );
        })()}

        {/* 89. CRUELLA — TELEPHONE PICK ALLY FROM DISCARD */}
        {pending.type === 'cruella_telephone_pick' && (() => {
          const discardAllies = activePlayer.villainDiscard.filter((c) => c.type === 'ally');
          const pickedAlly =
            discardAllies.find((c) => c.uid === cruellaTelAllyUid) ?? discardAllies[0];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                    Activar Teléfono
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige un Aliado de tu pila de descartes para jugarlo gratis
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCruellaTelAllyUid(null);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {discardAllies.map((ally) => (
                  <VillainCardView
                    key={`cr_tel_${ally.uid}`}
                    card={ally}
                    villainId={activePlayer.villainId}
                    highlighted={pickedAlly?.uid === ally.uid}
                    size="modal"
                    onClick={() => setCruellaTelAllyUid(ally.uid)}
                  />
                ))}
              </div>
              {pickedAlly && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Jugar a {pickedAlly.name} gratis en:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activePlayer.locations.map((loc, idx) =>
                      loc.locked ? null : (
                        <button
                          key={`cr_tel_loc_${idx}`}
                          type="button"
                          onClick={() => {
                            const uid = pickedAlly.uid;
                            setCruellaTelAllyUid(null);
                            onConfirmCruellaTelephone(uid, idx);
                          }}
                          className="px-3.5 py-2 rounded-md bg-[#D64545] hover:bg-[#E15555] text-white font-display text-xs font-bold cursor-pointer"
                        >
                          {loc.name}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 90. CRUELLA — YOU IDIOTS! */}
        {pending.type === 'cruella_you_idiots_choice' && (() => {
          const curLoc = activePlayer.locations[activePlayer.currentLocation];
          const movableAllies = activePlayer.locations.flatMap((l, li) =>
            li === activePlayer.currentLocation
              ? []
              : l.allies
                  .filter((a) => !a.isWicket)
                  .map((a) => ({ fromLocIdx: li, locName: l.name, card: a }))
          );
          const discardAllies = activePlayer.villainDiscard.filter((c) => c.type === 'ally');
          const deckAllies = activePlayer.villainDeck.filter((c) => c.type === 'ally');
          const activeTab: 'move' | 'deck' | 'discard' =
            cruellaIdiotsTab === 'move' && movableAllies.length > 0
              ? 'move'
              : cruellaIdiotsTab === 'discard' && discardAllies.length > 0
                ? 'discard'
                : deckAllies.length > 0
                  ? 'deck'
                  : discardAllies.length > 0
                    ? 'discard'
                    : 'move';
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                    ¡Idiotas!
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Mueve un Aliado a {curLoc?.name} o busca uno en tu mazo / descarte
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {movableAllies.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCruellaIdiotsTab('move')}
                    className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                      activeTab === 'move'
                        ? 'bg-[#D64545] text-white border-[#FCA5A5]'
                        : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                    }`}
                  >
                    Mover aquí ({movableAllies.length})
                  </button>
                )}
                {deckAllies.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCruellaIdiotsTab('deck')}
                    className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                      activeTab === 'deck'
                        ? 'bg-[#D64545] text-white border-[#FCA5A5]'
                        : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                    }`}
                  >
                    Buscar en mazo ({deckAllies.length})
                  </button>
                )}
                {discardAllies.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCruellaIdiotsTab('discard')}
                    className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                      activeTab === 'discard'
                        ? 'bg-[#D64545] text-white border-[#FCA5A5]'
                        : 'bg-[#231B2E] text-[#FAF2E1] border-white/20'
                    }`}
                  >
                    Recuperar del descarte ({discardAllies.length})
                  </button>
                )}
              </div>
              {activeTab === 'move' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {movableAllies.map((e) => (
                    <button
                      key={`cr_yi_mv_${e.card.uid}`}
                      type="button"
                      onClick={() =>
                        onConfirmCruellaYouIdiots({
                          mode: 'move_ally',
                          fromLocIdx: e.fromLocIdx,
                          allyUid: e.card.uid,
                        })
                      }
                      className="p-3 rounded-lg border border-[#FCA5A5]/45 bg-[#2A1920] hover:border-[#FCA5A5] text-left cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#FAF2E1]">
                        Mover a {e.card.name}
                      </div>
                      <div className="text-[11px] text-[#C8BBCF]">
                        {e.locName} → {curLoc?.name}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(activeTab === 'deck' ? deckAllies : discardAllies).map((c) => (
                    <VillainCardView
                      key={`cr_yi_tk_${c.uid}`}
                      card={c}
                      villainId={activePlayer.villainId}
                      size="modal"
                      onClick={() =>
                        onConfirmCruellaYouIdiots({
                          mode: 'take_ally',
                          source: activeTab === 'deck' ? 'deck' : 'discard',
                          allyUid: c.uid,
                        })
                      }
                    />
                  ))}
                </div>
              )}
            </>
          );
        })()}

        {/* 91. CRUELLA — THAT DEVIL WOMAN */}
        {pending.type === 'cruella_that_devil_woman' && (() => {
          const realmHeroes = activePlayer.locations.flatMap((l, li) =>
            l.heroes.map((h) => ({ fromLocIdx: li, locName: l.name, hero: h }))
          );
          const pickedHero =
            realmHeroes.find((h) => h.hero.uid === cruellaDevilHero?.heroUid) ?? realmHeroes[0];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                    Esa Mujer Demonio
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Mueve un Héroe de tu Reino a cualquier otra locación
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCruellaDevilHero(null);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {realmHeroes.map((entry) => (
                  <FateCardView
                    key={`cr_dw_${entry.hero.uid}`}
                    card={entry.hero}
                    effectiveStrength={getHeroEffectiveStrength(
                      activePlayer.locations[entry.fromLocIdx],
                      entry.hero,
                      activePlayer
                    )}
                    selected={pickedHero?.hero.uid === entry.hero.uid}
                    size="modal"
                    onClick={() =>
                      setCruellaDevilHero({
                        fromLocIdx: entry.fromLocIdx,
                        heroUid: entry.hero.uid,
                        name: entry.hero.name,
                      })
                    }
                  />
                ))}
              </div>
              {pickedHero && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    Mover a {pickedHero.hero.name} ({pickedHero.locName}) hacia:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activePlayer.locations.map((loc, idx) =>
                      loc.locked || idx === pickedHero.fromLocIdx ? null : (
                        <button
                          key={`cr_dw_dest_${idx}`}
                          type="button"
                          onClick={() => {
                            setCruellaDevilHero(null);
                            onConfirmCruellaThatDevilWoman(
                              pickedHero.fromLocIdx,
                              pickedHero.hero.uid,
                              idx
                            );
                          }}
                          className="px-3.5 py-2 rounded-md bg-[#D64545] hover:bg-[#E15555] text-white font-display text-xs font-bold cursor-pointer"
                        >
                          {loc.name}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* 92. CRUELLA — THE DEVIL TAKE IT! */}
        {pending.type === 'cruella_devil_take_it' && (() => {
          const recoverable = activePlayer.villainDiscard.filter(
            (c) => c.type === 'item' || c.type === 'effect'
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                    ¡Que se lo Lleve el Diablo!
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Recupera un Objeto o Efecto de tu pila de descartes
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {recoverable.map((c) => (
                  <VillainCardView
                    key={`cr_dti_${c.uid}`}
                    card={c}
                    villainId={activePlayer.villainId}
                    size="modal"
                    onClick={() => onConfirmCruellaDevilTakeIt(c.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* 93. CRUELLA — GET THE JOB DONE (ACTIVATE SELECT) */}
        {pending.type === 'cruella_activate_select' && (() => {
          const playCard = activePlayer.hand.find((c) => c.uid === pending.cardUid);
          const cardCost = playCard ? getEffectiveCardCost(activePlayer, playCard) : 0;
          const list = getActivatableCards(activePlayer);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                    Haz el Trabajo
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige una carta en tu Reino para activar ahora
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Debes pagar el coste de {playCard?.name ?? 'esta carta'} ({cardCost}) más el coste de activación.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {list.map(({ locationIndex, card }) => {
                  const actCost = getEffectiveActivateCost(activePlayer, card);
                  const totalCost = cardCost + actCost;
                  const cantAfford = activePlayer.power < totalCost;
                  const thumb = ASSETS.fullCardImages[card.defId];
                  return (
                    <button
                      key={`cr_gjd_${card.uid}`}
                      type="button"
                      disabled={cantAfford}
                      onClick={() => onConfirmCruellaGetJobDone(locationIndex, card.uid)}
                      className="p-3 rounded-lg bg-[#2A1920] border border-[#FCA5A5]/45 hover:border-[#FCA5A5] text-left transition-all cursor-pointer flex items-start gap-3 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={card.name}
                          referrerPolicy="no-referrer"
                          className="w-11 aspect-[63/88] rounded object-cover shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#FAF2E1] truncate">
                            {card.name}
                          </span>
                          <span className="text-[11px] font-semibold text-[#F3CA68] shrink-0">
                            Act. {actCost} (Total {totalCost})
                          </span>
                        </div>
                        <div className="text-[11px] text-[#A89BB4] mt-0.5">
                          En {activePlayer.locations[locationIndex].name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* 94. CRUELLA — DEVILISH CONDITION DEFEAT */}
        {pending.type === 'cruella_devilish_defeat' && (() => {
          const cruella = game.players[pending.playerIndex];
          const validHeroes = cruella.locations.flatMap((loc, li) =>
            loc.heroes
              .filter(
                (h) => getHeroEffectiveStrength(loc, h, cruella) <= 3 && canTargetHeroForVanquish(cruella, h)
              )
              .map((h) => ({
                locIdx: li,
                locName: loc.name,
                hero: h,
                str: getHeroEffectiveStrength(loc, h, cruella),
              }))
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FCA5A5]">
                    Condición: Diabólica
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Derrota a un Héroe con Fuerza 3 o menos
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Omitir"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {validHeroes.map((entry) => (
                  <FateCardView
                    key={`cr_dev_${entry.hero.uid}`}
                    card={entry.hero}
                    effectiveStrength={entry.str}
                    size="modal"
                    onClick={() => onConfirmCruellaDevilishDefeat(entry.locIdx, entry.hero.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* 95. MOTHER GOTHEL — ROYAL GUARD HERO ESCORT */}
        {pending.type === 'gothel_royal_guard_move' && (() => {
          const fromLoc = activePlayer.locations[pending.fromLocIdx];
          const toLoc = activePlayer.locations[pending.toLocIdx];
          const heroes = fromLoc?.heroes ?? [];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FDE68A]">
                    Guardia Real
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    ¿Mover un Héroe de {fromLoc?.name} a {toLoc?.name}?
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Puedes trasladar a un Héroe desde la locación anterior del Guardia Real hasta su nueva locación.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onConfirmGothelRoyalGuardMove(null)}
                  aria-label="Omitir"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {heroes.map((h) => (
                  <FateCardView
                    key={`mg_rg_${h.uid}`}
                    card={h}
                    effectiveStrength={fromLoc ? getHeroEffectiveStrength(fromLoc, h, activePlayer) : h.strength}
                    size="modal"
                    onClick={() => onConfirmGothelRoyalGuardMove(h.uid)}
                  />
                ))}
              </div>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => onConfirmGothelRoyalGuardMove(null)}
                  className="px-4 py-2 rounded-md text-xs font-semibold text-[#EAE0CC] bg-[#241C30] border border-white/15 hover:border-[#FDE68A] cursor-pointer"
                >
                  No mover Héroe
                </button>
              </div>
            </>
          );
        })()}

        {/* 96. MOTHER GOTHEL — STABBINGTON SEND RAPUNZEL TO TOWER */}
        {pending.type === 'gothel_stabbington_rapunzel' && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#FDE68A]">
                  {pending.allyName}
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  ¿Mover a Rapunzel a La Torre de Rapunzel?
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Jugaste a {pending.allyName} en la locación de Rapunzel. Puedes enviarla de vuelta a su Torre.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onConfirmGothelStabbingtonRapunzel(false)}
                aria-label="Omitir"
                className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onConfirmGothelStabbingtonRapunzel(false)}
                className="px-4 py-2.5 rounded-md text-xs font-semibold text-[#EAE0CC] bg-[#241C30] border border-white/15 hover:border-white/40 cursor-pointer"
              >
                Dejar donde está
              </button>
              <button
                type="button"
                onClick={() => onConfirmGothelStabbingtonRapunzel(true)}
                className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#9E1B42] hover:bg-[#B82450] text-white border border-[#EAB308]/60 cursor-pointer"
              >
                Enviar a La Torre de Rapunzel
              </button>
            </div>
          </>
        )}

        {/* 97. MOTHER GOTHEL — THE CROWN CHOICE */}
        {pending.type === 'gothel_crown_choice' && (
          <>
            <div className="text-center space-y-1">
              <div className="text-xs font-bold uppercase tracking-widest text-[#FDE68A]">
                La Corona
              </div>
              <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                Se derrotó a un Héroe en la locación de La Corona
              </h2>
              <p className="text-xs text-[#BEB3C7]">
                Elige si prefieres ganar 2 de Poder o descartar La Corona para ganar 1 de Confianza.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => onConfirmGothelCrownChoice('power')}
                className="p-4 rounded-lg bg-[#241C30] border border-[#D4A64A]/50 hover:border-[#F0C45A] text-left cursor-pointer space-y-1"
              >
                <div className="font-display text-sm font-bold text-[#F3CA68]">
                  Ganar +2 de Poder
                </div>
                <div className="text-xs text-[#BEB3C7]">
                  Conserva La Corona en {game.players[pending.playerIndex]?.locations[pending.locationIndex]?.name ?? 'esta locación'}.
                </div>
              </button>
              <button
                type="button"
                onClick={() => onConfirmGothelCrownChoice('trust')}
                className="p-4 rounded-lg bg-[#3D0B1B] border border-[#EAB308]/60 hover:border-[#FDE68A] text-left cursor-pointer space-y-1"
              >
                <div className="font-display text-sm font-bold text-[#FDE68A]">
                  Descartar La Corona (+1 Confianza)
                </div>
                <div className="text-xs text-[#E5C9B0]">
                  Envía La Corona a tu descarte y obtén 1 de Confianza.
                </div>
              </button>
            </div>
          </>
        )}

        {/* 98. MOTHER GOTHEL — WHAT ONCE WAS MINE (RECOVER FROM DISCARD) */}
        {pending.type === 'gothel_recover_discard' && (() => {
          const discardCards = activePlayer.villainDiscard;
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FDE68A]">
                    Lo Que Antes Fue Mío
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige una carta de tu pila de descartes para ponerla en tu mano
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {discardCards.map((c) => (
                  <VillainCardView
                    key={`mg_rec_${c.uid}`}
                    card={c}
                    villainId={activePlayer.villainId}
                    size="modal"
                    onClick={() => onConfirmGothelRecoverDiscard(c.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* 99. MOTHER GOTHEL — LET DOWN YOUR HAIR */}
        {pending.type === 'gothel_let_down_hair' && (() => {
          const rIdx = getRapunzelLocationIndex(activePlayer);
          const step1Idx = Math.max(0, rIdx - 1);
          const step2Idx = Math.max(0, rIdx - 2);
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FDE68A]">
                    Suelta Tu Cabello
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Mueve a Rapunzel hasta 2 locaciones hacia La Torre
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Rapunzel está actualmente en {activePlayer.locations[rIdx]?.name}. Elige cuántas locaciones retrocederla:
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onConfirmGothelLetDownHair(1)}
                  className="p-3.5 rounded-lg bg-[#241C30] border border-[#EAB308]/45 hover:border-[#FDE68A] text-left cursor-pointer"
                >
                  <div className="font-display text-sm font-bold text-[#FAF2E1]">
                    Mover 1 locación → {activePlayer.locations[step1Idx]?.name}
                  </div>
                </button>
                {step2Idx !== step1Idx && (
                  <button
                    type="button"
                    onClick={() => onConfirmGothelLetDownHair(2)}
                    className="p-3.5 rounded-lg bg-[#3D0B1B] border border-[#EAB308]/60 hover:border-[#FDE68A] text-left cursor-pointer"
                  >
                    <div className="font-display text-sm font-bold text-[#FDE68A]">
                      Mover 2 locaciones → {activePlayer.locations[step2Idx]?.name}
                    </div>
                  </button>
                )}
              </div>
            </>
          );
        })()}

        {/* 100. MOTHER GOTHEL — DUPLICITY CONDITION DEFEAT */}
        {pending.type === 'gothel_duplicity_defeat' && (() => {
          const gothel = game.players[pending.playerIndex];
          const validHeroes = gothel.locations.flatMap((loc, li) =>
            loc.heroes
              .filter(
                (h) => getHeroEffectiveStrength(loc, h, gothel) <= 3 && canTargetHeroForVanquish(gothel, h)
              )
              .map((h) => ({
                locIdx: li,
                locName: loc.name,
                hero: h,
                str: getHeroEffectiveStrength(loc, h, gothel),
              }))
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#FDE68A]">
                    Condición: Duplicidad
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Derrota a un Héroe con Fuerza 3 o menos
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Omitir"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {validHeroes.map((entry) => (
                  <FateCardView
                    key={`mg_dup_${entry.hero.uid}`}
                    card={entry.hero}
                    effectiveStrength={entry.str}
                    size="modal"
                    onClick={() => onConfirmGothelDuplicityDefeat(entry.locIdx, entry.hero.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* PETE — BANDIT EXTRA PLAY */}
        {pending.type === 'pete_bandit_extra' && (() => {
          const extraCard = activePlayer.hand.find((c) => c.uid === pending.banditHandUid);
          const targetLoc = activePlayer.locations[pending.locationIndex];
          const canAfford = activePlayer.power >= pending.cost;
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#D6C7A1]">
                  Habilidad de Bandido
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  ¿Jugar otro Bandido en {targetLoc?.name ?? 'esta locación'}?
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Puedes pagar {pending.cost} de Poder para jugar otro Bandido desde tu mano a la misma locación sin usar otra acción.
                </p>
              </div>
              {extraCard && (
                <div className="flex justify-center">
                  <div className="w-44">
                    <VillainCardView card={extraCard} villainId="pete" size="modal" />
                  </div>
                </div>
              )}
              <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onConfirmPeteBanditExtra?.(false)}
                  className="px-4 py-2 rounded-md text-xs font-semibold bg-[#2A2235] hover:bg-[#382D46] text-[#E5D8BC] cursor-pointer"
                >
                  Omitir
                </button>
                <button
                  type="button"
                  disabled={!canAfford || !extraCard}
                  onClick={() =>
                    onConfirmPeteBanditExtra?.(true, pending.banditHandUid, pending.locationIndex)
                  }
                  className="px-5 py-2 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] disabled:opacity-45 text-[#140F1A] cursor-pointer"
                >
                  Jugar Bandido ({pending.cost} Poder)
                </button>
              </div>
            </>
          );
        })()}

        {/* PETE — HORSE MOVE ADJACENT ALLY OR ITEM */}
        {pending.type === 'pete_horse_move' && (() => {
          const fromLoc = activePlayer.locations[pending.fromLocIdx];
          const adjIndices = [pending.fromLocIdx - 1, pending.fromLocIdx + 1].filter(
            (i) => i >= 0 && i < activePlayer.locations.length && !activePlayer.locations[i].locked
          );
          const candidates = [
            ...(fromLoc?.allies.filter((a) => a.uid !== pending.horseUid) ?? []),
            ...(fromLoc?.items ?? []),
          ];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D6C7A1]">
                    Habilidad de Caballo
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Mueve un Aliado u Objeto desde {fromLoc?.name ?? 'esta locación'}
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige qué carta trasladar a una locación adyacente o pulsa Omitir.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onConfirmPeteHorseMove?.(undefined)}
                  aria-label="Omitir"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {candidates.map((card) => (
                  <div
                    key={`pt_horse_${card.uid}`}
                    className="rounded-lg bg-[#14101B] border border-white/10 p-3 flex flex-col gap-2"
                  >
                    <VillainCardView card={card} villainId="pete" size="modal" />
                    <div className="flex flex-wrap gap-1.5">
                      {adjIndices.map((destIdx) => (
                        <button
                          key={`pt_horse_dest_${card.uid}_${destIdx}`}
                          type="button"
                          onClick={() => onConfirmPeteHorseMove?.(card.uid, destIdx)}
                          className="flex-1 px-2.5 py-1.5 rounded font-display text-[11px] font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                        >
                          → {activePlayer.locations[destIdx].name}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onConfirmPeteHorseMove?.(undefined)}
                  className="px-4 py-2 rounded-md text-xs font-semibold bg-[#2A2235] hover:bg-[#382D46] text-[#E5D8BC] cursor-pointer"
                >
                  Omitir
                </button>
              </div>
            </>
          );
        })()}

        {/* PETE — PARROT RECOVER ALLY OR ITEM FROM DISCARD */}
        {pending.type === 'pete_parrot_recover' && (() => {
          const eligible = activePlayer.villainDiscard.filter(
            (c) => c.type === 'ally' || c.type === 'item'
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D6C7A1]">
                    Habilidad de Loro
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Recupera un Aliado u Objeto del Descarte
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Selecciona una carta para devolverla a tu mano, o pulsa Omitir.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onConfirmPeteParrotRecover?.(undefined)}
                  aria-label="Omitir"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {eligible.map((card) => (
                  <VillainCardView
                    key={`pt_parrot_${card.uid}`}
                    card={card}
                    villainId="pete"
                    size="modal"
                    onClick={() => onConfirmPeteParrotRecover?.(card.uid)}
                  />
                ))}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onConfirmPeteParrotRecover?.(undefined)}
                  className="px-4 py-2 rounded-md text-xs font-semibold bg-[#2A2235] hover:bg-[#382D46] text-[#E5D8BC] cursor-pointer"
                >
                  Omitir
                </button>
              </div>
            </>
          );
        })()}

        {/* PETE — SNEAKY PETE SCRY TOP 3 */}
        {pending.type === 'pete_sneaky_pete_scry' && (() => {
          const cards = pending.topThree;
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#D6C7A1]">
                  Pedro el Furtivo
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Mira las 3 Cartas Superiores de tu Mazo
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Marca las cartas que quieres descartar; el resto volverá arriba de tu mazo de Villano.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {cards.map((c) => {
                  const markedDiscard = peteScryDiscards.includes(c.uid);
                  return (
                    <div key={`pt_scry_${c.uid}`} className="flex flex-col gap-1.5">
                      <VillainCardView
                        card={c}
                        villainId="pete"
                        dimmed={markedDiscard}
                        highlighted={!markedDiscard}
                        size="modal"
                        onClick={() =>
                          setPeteScryDiscards((prev) =>
                            prev.includes(c.uid)
                              ? prev.filter((id) => id !== c.uid)
                              : [...prev, c.uid]
                          )
                        }
                      />
                      <span
                        className={`text-center text-[11px] font-bold ${
                          markedDiscard ? 'text-red-300' : 'text-[#86EFAC]'
                        }`}
                      >
                        {markedDiscard ? 'Descartar' : 'Dejar arriba del mazo'}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const discUids = cards
                      .filter((c) => peteScryDiscards.includes(c.uid))
                      .map((c) => c.uid);
                    const keepUids = cards
                      .filter((c) => !peteScryDiscards.includes(c.uid))
                      .map((c) => c.uid);
                    setPeteScryDiscards([]);
                    onConfirmPeteSneakyPeteScry?.(discUids, keepUids);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                >
                  Confirmar Pedro el Furtivo
                </button>
              </div>
            </>
          );
        })()}

        {/* PETE — AIR STRIKE SELECT HERO (STR <= 4) AND DESTINATION */}
        {pending.type === 'pete_air_strike_select' && (() => {
          const validHeroes = activePlayer.locations.flatMap((loc, li) =>
            loc.heroes
              .filter((h) => getHeroEffectiveStrength(loc, h, activePlayer) <= 4)
              .map((h) => ({
                locIdx: li,
                locName: loc.name,
                hero: h,
                str: getHeroEffectiveStrength(loc, h, activePlayer),
              }))
          );
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#D6C7A1]">
                  Efecto: Ataque Aéreo
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Derrota a un Héroe (Fuerza 4 o menos) y traslada a Pedro
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige el Héroe objetivo y la locación a la que moverás la ficha de Pedro. Después tu turno terminará inmediatamente.
                </p>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5D687] mb-1.5">
                    1. Elige Héroe a derrotar
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {validHeroes.map((entry) => (
                      <FateCardView
                        key={`pt_as_${entry.hero.uid}`}
                        card={entry.hero}
                        effectiveStrength={entry.str}
                        selected={peteAirStrikeHeroUid === entry.hero.uid}
                        size="modal"
                        onClick={() => setPeteAirStrikeHeroUid(entry.hero.uid)}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5D687] mb-1.5">
                    2. Elige nueva locación para Pedro
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {activePlayer.locations.map((loc, idx) => {
                      const selected = peteAirStrikeDestLocIdx === idx;
                      return (
                        <button
                          key={`pt_as_loc_${loc.id}`}
                          type="button"
                          disabled={loc.locked}
                          onClick={() => setPeteAirStrikeDestLocIdx(idx)}
                          className={`px-3 py-2.5 rounded-lg border text-left transition-all cursor-pointer disabled:opacity-40 ${
                            selected
                              ? 'bg-[#D4A64A]/20 border-[#F0C45A] text-[#FFF3D1]'
                              : 'bg-[#14101B] border-white/15 text-[#E5D8BC] hover:border-[#C8A253]/60'
                          }`}
                        >
                          <div className="font-display text-xs font-bold">{loc.name}</div>
                          <div className="text-[10px] text-[#BEB3C7]">
                            {idx === activePlayer.currentLocation ? 'Ubicación actual' : 'Disponible'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  type="button"
                  disabled={!peteAirStrikeHeroUid || peteAirStrikeDestLocIdx === null}
                  onClick={() => {
                    if (!peteAirStrikeHeroUid || peteAirStrikeDestLocIdx === null) return;
                    const hUid = peteAirStrikeHeroUid;
                    const dIdx = peteAirStrikeDestLocIdx;
                    setPeteAirStrikeHeroUid(null);
                    setPeteAirStrikeDestLocIdx(null);
                    onConfirmPeteAirStrikeSelect?.(hUid, dIdx);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] disabled:opacity-45 text-[#140F1A] cursor-pointer"
                >
                  Confirmar Ataque Aéreo
                </button>
              </div>
            </>
          );
        })()}

        {/* PETE — CRICKET ACTIVATE MOVE */}
        {pending.type === 'pete_cricket_move' && (() => {
          const fromLoc = activePlayer.locations[pending.locationIndex];
          const adjIndices = [pending.locationIndex - 1, pending.locationIndex + 1].filter(
            (i) => i >= 0 && i < activePlayer.locations.length && !activePlayer.locations[i].locked
          );
          const passengers = [
            ...(fromLoc?.allies.filter((a) => a.uid !== pending.cricketUid) ?? []),
            ...(fromLoc?.items ?? []),
          ];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D6C7A1]">
                    Activar: Grillo (1 de Poder)
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Mueve a Grillo a una locación adyacente
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Elige el destino de Grillo y, si deseas, lleva consigo a otro Aliado u Objeto de {fromLoc?.name ?? 'su locación'}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPeteCricketDestLocIdx(null);
                    setPeteCricketPassengerUid(null);
                    onCancel();
                  }}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5D687] mb-1.5">
                    1. Locación adyacente de destino
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {adjIndices.map((destIdx) => {
                      const loc = activePlayer.locations[destIdx];
                      const selected = peteCricketDestLocIdx === destIdx;
                      return (
                        <button
                          key={`pt_crk_dest_${loc.id}`}
                          type="button"
                          onClick={() => setPeteCricketDestLocIdx(destIdx)}
                          className={`px-3 py-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#D4A64A]/20 border-[#F0C45A] text-[#FFF3D1]'
                              : 'bg-[#14101B] border-white/15 text-[#E5D8BC] hover:border-[#C8A253]/60'
                          }`}
                        >
                          <div className="font-display text-xs font-bold">{loc.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
                {passengers.length > 0 && (
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5D687] mb-1.5">
                      2. Pasajero opcional (Aliado u Objeto)
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {passengers.map((card) => (
                        <VillainCardView
                          key={`pt_crk_pass_${card.uid}`}
                          card={card}
                          villainId="pete"
                          highlighted={peteCricketPassengerUid === card.uid}
                          size="modal"
                          onClick={() =>
                            setPeteCricketPassengerUid((prev) =>
                              prev === card.uid ? null : card.uid
                            )
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setPeteCricketDestLocIdx(null);
                    setPeteCricketPassengerUid(null);
                    onCancel();
                  }}
                  className="px-4 py-2 rounded-md text-xs font-semibold bg-[#2A2235] hover:bg-[#382D46] text-[#E5D8BC] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={peteCricketDestLocIdx === null}
                  onClick={() => {
                    if (peteCricketDestLocIdx === null) return;
                    const dest = peteCricketDestLocIdx;
                    const pass = peteCricketPassengerUid ?? undefined;
                    setPeteCricketDestLocIdx(null);
                    setPeteCricketPassengerUid(null);
                    onConfirmPeteCricketMove?.(dest, pass);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold bg-[#D4A64A] hover:bg-[#ECC46C] disabled:opacity-45 text-[#140F1A] cursor-pointer"
                >
                  Mover a Grillo (1 Poder)
                </button>
              </div>
            </>
          );
        })()}

        {/* PETE — CONDITION: MISCHIEF RECOVER CARD */}
        {pending.type === 'pete_mischief_recover' && (() => {
          const pete = game.players[pending.playerIndex];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D6C7A1]">
                    Condición: Travesura
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Recupera una carta de tu Pila de Descarte
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Un rival acumuló 4 o más de Poder. Elige cualquier carta de tu descarte para llevarla a tu mano.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Omitir"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {pete.villainDiscard.map((card) => (
                  <VillainCardView
                    key={`pt_misc_${card.uid}`}
                    card={card}
                    villainId="pete"
                    size="modal"
                    onClick={() => onConfirmPeteMischiefRecover?.(card.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* PETE — CONDITION: OUTRAGE MOVE PETE */}
        {pending.type === 'pete_outrage_move' && (() => {
          const pete = game.players[pending.playerIndex];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D6C7A1]">
                    Condición: Indignación
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Traslada a Pedro a cualquier locación de su Reino
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Un rival derrotó a un Héroe. Elige la locación a la que quieres mover la ficha de Pedro.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Omitir"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {pete.locations.map((loc, idx) => (
                  <button
                    key={`pt_out_${loc.id}`}
                    type="button"
                    disabled={loc.locked}
                    onClick={() => onConfirmPeteOutrageMove?.(idx)}
                    className="px-3 py-3 rounded-lg bg-[#14101B] border border-white/15 hover:border-[#F0C45A] text-left transition-all cursor-pointer disabled:opacity-40"
                  >
                    <div className="font-display text-xs font-bold text-[#FAF2E1]">{loc.name}</div>
                    <div className="text-[10px] text-[#BEB3C7] mt-0.5">
                      {loc.peteGoal
                        ? loc.peteGoal.completed
                          ? `✓ ${loc.peteGoal.name}`
                          : loc.peteGoal.name
                        : ''}
                    </div>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {/* MADAM MIM — I'M NOT CHEATING (LOOK AT TOP 2 OF MERLIN DECK & REORDER) */}
        {pending.type === 'mim_not_cheating_order' && (
          <>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                Efecto: No Hago Trampa
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                Ordena las 2 cartas superiores del mazo de Merlín
              </h2>
              <p className="text-xs text-[#BEB3C7] mt-0.5">
                La primera carta aparecerá en el Campo de Duelo en cuanto derrotes a la Transformación actual.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              {pending.topTwo.map((mc, idx) => (
                <div key={mc.uid} className="flex flex-col items-center gap-1.5">
                  <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#93C5FD]">
                    {idx === 0 ? '1.ª (Próxima)' : '2.ª (Después)'}
                  </span>
                  <FateCardView card={mc} size="modal" />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onConfirmMimNotCheatingOrder?.(false)}
                className="px-4 py-2.5 rounded-md text-xs font-semibold text-[#FAF2E1] bg-[#241C30] border border-[#C084FC]/50 hover:border-[#F0C45A] cursor-pointer"
              >
                Mantener orden ({pending.topTwo[0]?.name} primero)
              </button>
              <button
                type="button"
                onClick={() => onConfirmMimNotCheatingOrder?.(true)}
                className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
              >
                Invertir orden ({pending.topTwo[1]?.name} primero)
              </button>
            </div>
          </>
        )}

        {/* MADAM MIM — BATTLE OF WITS (DISCARD 4 AFTER DRAWING 4) */}
        {pending.type === 'mim_battle_wits_discard' && (() => {
          const need = pending.requiredCount;
          const selCount = pending.selectedCardUids.length;
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                  Efecto: Batalla de Ingenio
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Descarta {pluralize(need, 'carta', 'cartas')} de tu mano ({selCount}/{need})
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Robaste 4 cartas. Selecciona exactamente {need} para descartarlas y quedarte con tu mejor mano.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {activePlayer.hand.map((card) => {
                  const isSel = pending.selectedCardUids.includes(card.uid);
                  return (
                    <div key={`mim_bw_${card.uid}`} className="relative">
                      <VillainCardView
                        card={card}
                        villainId="madam_mim"
                        highlighted={isSel}
                        size="modal"
                        onClick={() => onToggleMimBattleWitsCard?.(card.uid)}
                      />
                      {isSel && (
                        <span className="pointer-events-none absolute top-1.5 right-1.5 z-20 px-1.5 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold shadow">
                          Descartar
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={selCount !== need}
                  onClick={() => onConfirmMimBattleWitsDiscard?.()}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] disabled:opacity-45 text-[#140F1A] cursor-pointer"
                >
                  Confirmar descarte ({selCount}/{need})
                </button>
              </div>
            </>
          );
        })()}

        {/* MADAM MIM — I'LL MAKE THE RULES (DEFEAT ANY MERLIN TRANSFORMATION) */}
        {pending.type === 'mim_make_rules_pick' && (() => {
          const merlins = activePlayer.locations.flatMap((l, li) =>
            l.heroes
              .filter((h) => h.isMerlinTransformation)
              .map((h) => ({ locIdx: li, locName: l.name, hero: h }))
          );
          return (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                  Efecto: Yo Pongo las Reglas
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Elige qué Transformación de Merlín derrotar
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  La Transformación elegida se descarta inmediatamente y aparece la siguiente en el Campo de Duelo.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {merlins.map((m) => (
                  <div key={`mim_rules_${m.hero.uid}`} className="flex flex-col gap-1.5">
                    <FateCardView
                      card={m.hero}
                      size="modal"
                      onClick={() => onConfirmMimMakeRulesDefeat?.(m.locIdx, m.hero.uid)}
                    />
                    <div className="text-center text-[11px] font-semibold text-[#C4B5FD]">
                      En {m.locName}
                    </div>
                  </div>
                ))}
              </div>
            </>
          );
        })()}


        {/* MADAM MIM — CONDITION: A SPORTING CHANCE (RECOVER ANY CARD FROM DISCARD) */}
        {pending.type === 'mim_sporting_chance_recover' && (() => {
          const mim = game.players[pending.playerIndex];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#C084FC]">
                    Condición: Una Oportunidad Justa
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Recupera una carta de tu pila de descartes
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Un rival realizó una acción de Vencer. Elige cualquier carta de tu descarte para llevarla a tu mano.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onConfirmMimSportingChance?.(null)}
                  aria-label="Omitir"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {mim.villainDiscard.map((card) => (
                  <VillainCardView
                    key={`mim_sc_${card.uid}`}
                    card={card}
                    villainId="madam_mim"
                    size="modal"
                    onClick={() => onConfirmMimSportingChance?.(card.uid)}
                  />
                ))}
              </div>
            </>
          );
        })()}


        {/* GASTON — REMOVE OBSTACLE TOKENS */}
        {pending.type === 'gaston_remove_obstacles' && (() => {
          const gp = game.players[pending.playerIndex];
          const belleBlocks = hasBelleInPlay(gp);
          const remTotal = getGastonRemainingObstacles(gp);
          return (
            <>
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E6BE78]">
                  {pending.sourceLabel} · Obstáculos restantes: {remTotal}/8
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Retira {pending.remaining} Obstáculo{pending.remaining === 1 ? '' : 's'}
                </h2>
                <p className="text-xs text-[#BEB3C7]">
                  {pending.bannerNote ??
                    (pending.singleLocation && pending.lockedLocationIndex !== undefined
                      ? `Solo puedes seguir retirando Obstáculos de ${gp.locations[pending.lockedLocationIndex]?.name}.`
                      : 'Elige una locación con al menos 1 Obstáculo para retirarlo.')}
                </p>
              </div>
              {belleBlocks || remTotal === 0 ? (
                <button
                  type="button"
                  onClick={() => onConfirmGastonRemoveObstacle?.(null)}
                  className="w-full py-2.5 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
                >
                  Continuar
                </button>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {gp.locations.map((loc, li) => {
                    const obs = loc.obstacles ?? 0;
                    const lockedOut =
                      pending.singleLocation &&
                      pending.lockedLocationIndex !== undefined &&
                      li !== pending.lockedLocationIndex;
                    const disabled = obs <= 0 || lockedOut;
                    return (
                      <button
                        key={`gs_rem_obs_${loc.id}`}
                        type="button"
                        disabled={disabled}
                        onClick={() => onConfirmGastonRemoveObstacle?.(li)}
                        className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                          disabled
                            ? 'bg-[#17121E] border-white/10 text-[#6F647B] cursor-not-allowed'
                            : 'bg-[#361F10] border-[#C98E4B]/70 hover:border-[#F5CE6B] hover:bg-[#4A2B16] text-[#FAF2E1]'
                        }`}
                      >
                        <div className="font-display text-xs font-bold">{loc.name}</div>
                        <div className="text-[11px] text-[#F6D79A] mt-1 font-semibold tabular-nums">
                          Obstáculos: {obs}/2
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
              {!belleBlocks && remTotal > 0 && pending.singleLocation && pending.lockedLocationIndex !== undefined && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => onConfirmGastonRemoveObstacle?.(null)}
                    className="px-4 py-1.5 rounded-md border border-white/20 text-xs text-[#DED4C1] hover:text-white cursor-pointer"
                  >
                    Terminar ahora
                  </button>
                </div>
              )}
            </>
          );
        })()}

        {/* GASTON — REPLACE OBSTACLE TOKENS */}
        {pending.type === 'gaston_replace_obstacles' && (() => {
          const gp = game.players[pending.playerIndex];
          return (
            <>
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E6BE78]">
                  {pending.sourceLabel}
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Vuelve a colocar {pending.remaining} Obstáculo{pending.remaining === 1 ? '' : 's'}
                </h2>
                <p className="text-xs text-[#BEB3C7]">
                  Elige una locación que tenga menos de 2 Obstáculos.
                  {pending.gainPowerAfter ? ` Luego ganarás +${pending.gainPowerAfter} de Poder.` : ''}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {gp.locations.map((loc, li) => {
                  const obs = loc.obstacles ?? 0;
                  const full = obs >= 2;
                  return (
                    <button
                      key={`gs_rep_obs_${loc.id}`}
                      type="button"
                      disabled={full}
                      onClick={() => onConfirmGastonReplaceObstacle?.(li)}
                      className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                        full
                          ? 'bg-[#17121E] border-white/10 text-[#6F647B] cursor-not-allowed'
                          : 'bg-[#361F10] border-[#C98E4B]/70 hover:border-[#F5CE6B] hover:bg-[#4A2B16] text-[#FAF2E1]'
                      }`}
                    >
                      <div className="font-display text-xs font-bold">{loc.name}</div>
                      <div className="text-[11px] text-[#F6D79A] mt-1 font-semibold tabular-nums">
                        Obstáculos: {obs}/2
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* GASTON — SWOON (REPLACE 1 OBSTACLE + GAIN 3 POWER OR DRAW 3 CARDS) */}
        {pending.type === 'gaston_swoon_choice' && (() => {
          const gp = game.players[game.activePlayerIndex];
          const validLocs = gp.locations
            .map((loc, li) => ({ loc, li }))
            .filter(({ loc }) => (loc.obstacles ?? 0) < 2);
          const selectedLoc =
            gastonSwoonLocIdx !== null && (gp.locations[gastonSwoonLocIdx]?.obstacles ?? 0) < 2
              ? gastonSwoonLocIdx
              : validLocs[0]?.li ?? null;
          return (
            <>
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E6BE78]">
                  Desmayo
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Coloca 1 Obstáculo y elige tu recompensa
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {validLocs.map(({ loc, li }) => (
                  <button
                    key={`gs_swoon_loc_${loc.id}`}
                    type="button"
                    onClick={() => setGastonSwoonLocIdx(li)}
                    className={`p-2.5 rounded-lg border text-left cursor-pointer ${
                      selectedLoc === li
                        ? 'bg-[#4A2B16] border-[#F5CE6B] text-white font-bold'
                        : 'bg-[#2A190E] border-[#C98E4B]/45 text-[#DED4C1] hover:border-[#F5CE6B]/70'
                    }`}
                  >
                    <div className="font-display text-xs">{loc.name}</div>
                    <div className="text-[10.5px] text-[#E6BE78]">
                      Obstáculos: {loc.obstacles ?? 0}/2
                    </div>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  disabled={selectedLoc === null}
                  onClick={() => {
                    if (selectedLoc === null) return;
                    setGastonSwoonLocIdx(null);
                    onConfirmGastonSwoon?.(selectedLoc, 'power');
                  }}
                  className="py-3 px-4 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] disabled:opacity-40 text-[#140F1A] cursor-pointer"
                >
                  +3 Poder
                </button>
                <button
                  type="button"
                  disabled={selectedLoc === null}
                  onClick={() => {
                    if (selectedLoc === null) return;
                    setGastonSwoonLocIdx(null);
                    onConfirmGastonSwoon?.(selectedLoc, 'draw');
                  }}
                  className="py-3 px-4 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#3A264A] hover:bg-[#4F3466] border border-[#C8A253]/55 disabled:opacity-40 text-[#FAF2E1] cursor-pointer"
                >
                  Robar 3 cartas
                </button>
              </div>
            </>
          );
        })()}

        {/* GASTON — INTIMIDATING REVEAL RESULT */}
        {pending.type === 'gaston_intimidating_result' && (
          <>
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-widest text-[#E6BE78]">
                Intimidante
              </div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                {pending.foundAlly
                  ? `¡Encontraste a ${pending.foundAlly.name}!`
                  : 'No se encontró ningún Aliado'}
              </h2>
              <p className="text-xs text-[#BEB3C7]">
                {pending.foundAlly
                  ? `${pending.foundAlly.name} se añadió a tu mano y las demás cartas reveladas se descartaron.`
                  : 'Se descartaron las cartas reveladas.'}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {pending.revealed.map((card, i) => {
                const isWinner = pending.foundAlly?.uid === card.uid;
                return (
                  <div
                    key={`gs_intim_${card.uid}_${i}`}
                    className={`rounded-lg p-1 border ${
                      isWinner
                        ? 'border-[#4ADE80] bg-[#14532D]/40'
                        : 'border-white/10 opacity-75'
                    }`}
                  >
                    <VillainCardView card={card} villainId="gaston" size="modal" />
                    <div className="text-[10px] text-center mt-1 font-semibold text-[#FAF2E1]">
                      {isWinner ? 'A tu mano' : 'Descartada'}
                    </div>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => onConfirmGastonIntimidatingAck?.()}
              className="w-full py-2.5 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
            >
              Continuar
            </button>
          </>
        )}

        {/* GASTON — HUNTER'S INSTINCT (DEFEAT HERO WITH STRENGTH <= 3) */}
        {pending.type === 'gaston_hunters_instinct' && (() => {
          const gp = game.players[game.activePlayerIndex];
          const targets = getGastonHuntersInstinctHeroes(gp);
          return (
            <>
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E6BE78]">
                  Instinto de Cazador
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Derrota a un Héroe con Fuerza 3 o menos
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {targets.map(({ locIdx, locName, hero, strength }) => (
                  <button
                    key={`gs_hi_${hero.uid}`}
                    type="button"
                    onClick={() => onConfirmGastonHuntersInstinct?.(locIdx, hero.uid)}
                    className="p-2 rounded-lg border border-[#C98E4B]/65 bg-[#2A190E] hover:border-[#F5CE6B] text-left cursor-pointer space-y-1.5"
                  >
                    <FateCardView card={hero} size="board" />
                    <div className="text-xs font-bold text-[#FAF2E1] truncate">{hero.name}</div>
                    <div className="text-[10.5px] text-[#E6BE78]">
                      En {locName} · Fuerza {strength}
                    </div>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {/* GASTON — BEAST PUSHES ALLIES OUT OF HIS LOCATION */}
        {pending.type === 'gaston_beast_push_allies' && (() => {
          const gp = game.players[pending.gastonPlayerIndex];
          const beastLoc = gp.locations[pending.beastLocIdx];
          const otherLocs = gp.locations
            .map((l, li) => ({ l, li }))
            .filter(({ l, li }) => li !== pending.beastLocIdx && !l.locked);
          const defaultDest = otherLocs[0]?.li ?? 0;
          const alliesHere = beastLoc.allies.filter((a) => pending.allyUids.includes(a.uid));
          return (
            <>
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E6BE78]">
                  La Bestia
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Expulsa a los Aliados de {beastLoc.name}
                </h2>
                <p className="text-xs text-[#BEB3C7]">
                  Elige a qué otra locación se mueve cada Aliado presente en la locación de la Bestia.
                </p>
              </div>
              <div className="space-y-2.5">
                {alliesHere.map((ally) => {
                  const chosenDest = gastonBeastMoves[ally.uid] ?? defaultDest;
                  return (
                    <div
                      key={`gs_bp_${ally.uid}`}
                      className="p-2.5 rounded-lg border border-white/15 bg-[#201627] flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="font-display text-xs font-bold text-[#FAF2E1]">
                        {ally.name}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {otherLocs.map(({ l, li }) => (
                          <button
                            key={`gs_bp_${ally.uid}_${li}`}
                            type="button"
                            onClick={() =>
                              setGastonBeastMoves((prev) => ({ ...prev, [ally.uid]: li }))
                            }
                            className={`px-2.5 py-1 rounded text-[11px] border cursor-pointer ${
                              chosenDest === li
                                ? 'bg-[#4A2B16] border-[#F5CE6B] text-white font-bold'
                                : 'bg-[#17121E] border-white/15 text-[#CFC4D8] hover:border-[#E6BE78]/60'
                            }`}
                          >
                            {l.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  const moves = alliesHere.map((a) => ({
                    allyUid: a.uid,
                    toLocIdx: gastonBeastMoves[a.uid] ?? defaultDest,
                  }));
                  setGastonBeastMoves({});
                  onConfirmGastonBeastPushAllies?.(moves);
                }}
                className="w-full py-2.5 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
              >
                Mover Aliados
              </button>
            </>
          );
        })()}

        {/* HORNED KING MODALS */}
        {pending.type === 'hk_cauldron_start_discard' && (() => {
          const hp = game.players[pending.playerIndex];
          const cbs: Array<{ locIdx: number; locName: string; allyUid: string; allyName: string }> = [];
          hp.locations.forEach((l, li) => {
            l.allies
              .filter((a) => a.effectKey === 'hk_cauldron_born')
              .forEach((a) => cbs.push({ locIdx: li, locName: l.name, allyUid: a.uid, allyName: a.name }));
          });
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#FDE68A]">
                  El Caldero Negro — Inicio de Turno
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Descarta un Nacido del Caldero
                </h2>
                <p className="text-xs text-[#BEB3C7]">
                  Mientras El Caldero Negro esté boca arriba, debes descartar 1 Nacido del Caldero al inicio de tu turno.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {cbs.map((cb) => (
                  <button
                    key={cb.allyUid}
                    type="button"
                    onClick={() => onConfirmHkCauldronStartDiscard?.(cb.locIdx, cb.allyUid)}
                    className="p-3 rounded-lg border border-[#C98E4B]/50 bg-[#251A18] hover:border-[#F0C45A] text-left cursor-pointer"
                  >
                    <div className="font-display text-sm font-bold text-[#FAF2E1]">{cb.allyName}</div>
                    <div className="text-xs text-[#CFC3B0]">{cb.locName}</div>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {pending.type === 'hk_power_of_cauldron_premove' && (() => {
          const cbCards = activePlayer.hand.filter((c) => c.effectKey === 'hk_cauldron_born');
          const pickedCb = cbCards.find((c) => c.uid === hkCauldronBornUid) ?? cbCards[0];
          const soldierLocs = activePlayer.locations
            .map((l, li) => ({ l, li }))
            .filter(({ l }) => !l.locked && l.items.some((it) => it.effectKey === 'hk_ancient_soldiers'));
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#A3E635]">
                  Poder del Caldero Negro — Antes de Moverte
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  ¿Reemplazar Soldados Antiguos por un Nacido del Caldero?
                </h2>
                <p className="text-xs text-[#BEB3C7]">
                  Una vez por turno, paga 2 de Poder para descartar Soldados Antiguos y jugar un Nacido del Caldero de tu mano en su lugar.
                </p>
              </div>
              {cbCards.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2">
                  {cbCards.map((c) => (
                    <button
                      key={c.uid}
                      type="button"
                      onClick={() => setHkCauldronBornUid(c.uid)}
                      className={`px-3 py-1 rounded text-xs font-semibold border cursor-pointer ${
                        pickedCb?.uid === c.uid
                          ? 'bg-[#1A2E05] border-[#A3E635] text-[#D9F99D]'
                          : 'bg-[#221B2E] border-white/15 text-[#D8CCB7]'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {soldierLocs.map(({ l, li }) => (
                  <button
                    key={l.id}
                    type="button"
                    disabled={!pickedCb || activePlayer.power < 2}
                    onClick={() => {
                      setHkCauldronBornUid(null);
                      onConfirmHkPowerOfCauldronPremove?.(li, pickedCb?.uid);
                    }}
                    className="p-3 rounded-lg border border-[#A3E635]/60 bg-[#1A2E05]/70 hover:bg-[#1A2E05] text-left cursor-pointer disabled:opacity-45"
                  >
                    <div className="font-display text-sm font-bold text-[#D9F99D]">{l.name}</div>
                    <div className="text-xs text-[#C7D9B4]">Reemplazar Soldados Antiguos (2 Poder)</div>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setHkCauldronBornUid(null);
                  onConfirmHkPowerOfCauldronPremove?.(null);
                }}
                className="w-full py-2.5 rounded-lg border border-white/20 bg-[#221B2E] hover:bg-[#2E253D] text-xs font-semibold text-[#EAE0CC] cursor-pointer"
              >
                Omitir y continuar con mi movimiento
              </button>
            </>
          );
        })()}

        {pending.type === 'hk_show_me_cauldron_choice' && (
          <>
            <div className="space-y-1 text-center">
              <div className="text-xs font-bold uppercase tracking-widest text-[#A3E635]">
                Muéstrame el Caldero Negro
              </div>
              <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                Elige el efecto de la carta
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={(activePlayer.cauldronState ?? 'unclaimed') !== 'unclaimed'}
                onClick={() => onConfirmHkShowMeCauldron?.('claim')}
                className="p-4 rounded-lg border border-[#A3E635]/65 bg-[#1A2E05]/70 hover:bg-[#1A2E05] text-left cursor-pointer disabled:opacity-40"
              >
                <div className="font-display text-sm font-bold text-[#D9F99D]">
                  Reclamar El Caldero Negro
                </div>
                <div className="text-xs text-[#C7D9B4] mt-1">
                  Coloca El Caldero Negro boca arriba en tu Reino.
                </div>
              </button>
              <button
                type="button"
                onClick={() => onConfirmHkShowMeCauldron?.('power')}
                className="p-4 rounded-lg border border-[#C8A253]/65 bg-[#2A1F14] hover:bg-[#3A2B1B] text-left cursor-pointer"
              >
                <div className="font-display text-sm font-bold text-[#FDE68A]">
                  Ganar 3 de Poder
                </div>
                <div className="text-xs text-[#E3D4B4] mt-1">
                  Alternativa cuando ya posees El Caldero Negro.
                </div>
              </button>
            </div>
          </>
        )}

        {pending.type === 'hk_bargain_choice' && (
          <>
            <div className="space-y-1 text-center">
              <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                Hemos Hecho un Trato
              </div>
              <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                Elige una opción
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onConfirmHkBargain?.('shuffle')}
                className="p-4 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] text-left cursor-pointer"
              >
                <div className="font-display text-sm font-bold text-[#FAF2E1]">
                  Barajar descarte en tu mazo
                </div>
                <div className="text-xs text-[#CFC3B0] mt-1">
                  Devuelve todas las cartas de tu pila de descarte a tu mazo de Villano.
                </div>
              </button>
              <button
                type="button"
                disabled={!hasDyrnwynInPlay(activePlayer)}
                onClick={() => onConfirmHkBargain?.('claim_discard_dyrnwyn')}
                className="p-4 rounded-lg border border-[#A3E635]/60 bg-[#1A2E05]/65 hover:bg-[#1A2E05] text-left cursor-pointer disabled:opacity-40"
              >
                <div className="font-display text-sm font-bold text-[#D9F99D]">
                  Descartar a Dyrnwyn (+3 Poder)
                </div>
                <div className="text-xs text-[#C7D9B4] mt-1">
                  {hasDyrnwynInPlay(activePlayer)
                    ? 'Paga 3 de Poder adicionales para descartar a Dyrnwyn y reclamar El Caldero Negro.'
                    : 'Dyrnwyn no está en juego.'}
                </div>
              </button>
            </div>
          </>
        )}

        {pending.type === 'hk_pig_keeper_choice' && (() => {
          const str1 = getHornedKingStr1Heroes(activePlayer);
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  ¡Te Tengo, Cuidador de Cerdos!
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige un Héroe de Fuerza 1 o reclama El Caldero
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onConfirmHkPigKeeper?.({ mode: 'hen_wen' })}
                className="w-full p-3.5 rounded-lg border border-[#C98E4B]/65 bg-[#361D14] hover:bg-[#49271B] text-left cursor-pointer"
              >
                <div className="font-display text-sm font-bold text-[#FDE68A]">
                  Buscar a Hen Wen / Reclamar El Caldero Negro
                </div>
                <div className="text-xs text-[#E3D4B4]">
                  Si Hen Wen está en el mazo o descarte, colócala y reclama El Caldero Negro.
                </div>
              </button>
              {str1.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs text-[#CFC3B0]">O derrota a un Héroe de Fuerza 1:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {str1.map(({ locIdx, hero }) => (
                      <button
                        key={hero.uid}
                        type="button"
                        onClick={() =>
                          onConfirmHkPigKeeper?.({ mode: 'defeat', locIdx, heroUid: hero.uid })
                        }
                        className="p-2.5 rounded-lg border border-white/15 bg-[#221B2E] hover:border-[#F0C45A] flex flex-col gap-1.5 text-left cursor-pointer"
                      >
                        <FateCardView card={hero} size="board" />
                        <span className="text-[11px] text-[#E5D3A8]">
                          En {activePlayer.locations[locIdx].name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {pending.type === 'hk_only_moments_away_item' && (() => {
          const opp = game.players[pending.playerIndex];
          const items = opp.hand.filter((c) => c.type === 'item');
          const pickedItem = items.find((c) => c.uid === hkOnlyMomentsItemUid) ?? items[0];
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#A3E635]">
                  A Unos Momentos de la Victoria
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Juega un Objeto gratis (coste 0)
                </h2>
              </div>
              <div className="flex flex-wrap justify-center gap-2.5">
                {items.map((it) => (
                  <button
                    key={it.uid}
                    type="button"
                    onClick={() => setHkOnlyMomentsItemUid(it.uid)}
                    className={`rounded-lg border-2 p-1 cursor-pointer ${
                      pickedItem?.uid === it.uid
                        ? 'border-[#A3E635] bg-[#1A2E05]/60'
                        : 'border-white/15 bg-[#221B2E]'
                    }`}
                  >
                    <VillainCardView card={it} villainId={opp.villainId} size="board" />
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {opp.locations.map((l, li) => (
                  <button
                    key={l.id}
                    type="button"
                    disabled={l.locked || !pickedItem}
                    onClick={() => {
                      if (!pickedItem) return;
                      setHkOnlyMomentsItemUid(null);
                      onConfirmHkOnlyMomentsItem?.(pickedItem.uid, li);
                    }}
                    className="p-2.5 rounded-lg border border-[#A3E635]/60 bg-[#1A2E05]/70 hover:bg-[#1A2E05] text-xs font-bold text-[#D9F99D] cursor-pointer disabled:opacity-40"
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {pending.type === 'hk_witches_choice' && (() => {
          const hp = game.players[pending.playerIndex];
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                  Las Brujas de Morva
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  {hp.name}: elige tu penalización
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={hp.power < 2}
                  onClick={() => onConfirmHkWitchesChoice?.('power')}
                  className="p-4 rounded-lg border border-[#F0C45A]/60 bg-[#2C2014] hover:bg-[#3A2B1B] text-left cursor-pointer disabled:opacity-40"
                >
                  <div className="font-display text-sm font-bold text-[#FDE68A]">
                    Perder 2 de Poder
                  </div>
                  <div className="text-xs text-[#E3D4B4] mt-1">Poder actual: {hp.power}</div>
                </button>
                <button
                  type="button"
                  onClick={() => onConfirmHkWitchesChoice?.('discard')}
                  className="p-4 rounded-lg border border-[#EF4444]/60 bg-[#2E1818] hover:bg-[#3D2020] text-left cursor-pointer"
                >
                  <div className="font-display text-sm font-bold text-[#FECACA]">
                    Descartar 2 cartas de la mano
                  </div>
                  <div className="text-xs text-[#E5C9C9] mt-1">
                    Cartas en mano: {hp.hand.length}
                  </div>
                </button>
              </div>
            </>
          );
        })()}

        {pending.type === 'hk_witches_discard' && (() => {
          const hp = game.players[pending.playerIndex];
          const needed = Math.min(2, hp.hand.length);
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                  Las Brujas de Morva
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige {pluralize(needed, 'carta', 'cartas')} para descartar ({hkWitchesDiscardUids.length}/{needed})
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {hp.hand.map((c) => {
                  const sel = hkWitchesDiscardUids.includes(c.uid);
                  return (
                    <button
                      key={c.uid}
                      type="button"
                      onClick={() =>
                        setHkWitchesDiscardUids((prev) =>
                          prev.includes(c.uid)
                            ? prev.filter((id) => id !== c.uid)
                            : prev.length < needed
                              ? [...prev, c.uid]
                              : prev
                        )
                      }
                      className={`rounded-lg border-2 p-1 cursor-pointer ${
                        sel ? 'border-[#EF4444] bg-[#3A1C1C]' : 'border-white/15 bg-[#221B2E]'
                      }`}
                    >
                      <VillainCardView card={c} villainId={hp.villainId} size="board" />
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                disabled={hkWitchesDiscardUids.length < needed}
                onClick={() => {
                  const ids = [...hkWitchesDiscardUids];
                  setHkWitchesDiscardUids([]);
                  onConfirmHkWitchesChoice?.('discard', ids);
                }}
                className="w-full py-2.5 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#EF4444] hover:bg-[#F87171] text-white cursor-pointer disabled:opacity-40"
              >
                Descartar ({hkWitchesDiscardUids.length}/{needed})
              </button>
            </>
          );
        })()}

        {pending.type === 'hk_gurgis_happy_day' && (
          <div className="text-center space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
              El Día Feliz de Gurgi
            </div>
            <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
              Revelar siguiente carta de Destino ({pending.remaining} restante(s))
            </h2>
            <button
              type="button"
              onClick={() => onConfirmHkGurgisHappyDayStep?.()}
              className="px-6 py-2.5 rounded-lg font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] cursor-pointer"
            >
              Continuar
            </button>
          </div>
        )}

        {pending.type === 'hk_reunited_pick' && (() => {
          const target = game.players[pending.targetPlayerIndex];
          const discHeroes = target.fateDiscard.filter((c) => c.type === 'hero');
          const pickedHero = discHeroes.find((h) => h.uid === hkReunitedHeroUid) ?? discHeroes[0];
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Reunidos
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Juega un Héroe del descarte de Destino
                </h2>
              </div>
              <div className="flex flex-wrap justify-center gap-2.5">
                {discHeroes.map((h) => (
                  <button
                    key={h.uid}
                    type="button"
                    onClick={() => setHkReunitedHeroUid(h.uid)}
                    className={`rounded-lg border-2 p-1 cursor-pointer ${
                      pickedHero?.uid === h.uid
                        ? 'border-[#F0C45A] bg-[#2D2216]'
                        : 'border-white/15 bg-[#221B2E]'
                    }`}
                  >
                    <FateCardView card={h} size="board" />
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {target.locations.map((l, li) => (
                  <button
                    key={l.id}
                    type="button"
                    disabled={l.locked || !pickedHero}
                    onClick={() => {
                      if (!pickedHero) return;
                      setHkReunitedHeroUid(null);
                      onConfirmHkReunitedPick?.(pickedHero.uid, li);
                    }}
                    className="p-2.5 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] text-xs font-bold text-[#FAF2E1] cursor-pointer disabled:opacity-40"
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {pending.type === 'hk_doli_move_heroes' && (() => {
          const target = game.players[pending.targetPlayerIndex];
          const heroUid = pending.remainingHeroUids[0];
          const fromIdx = target.locations.findIndex((l) => l.heroes.some((h) => h.uid === heroUid));
          const hero = fromIdx >= 0 ? target.locations[fromIdx].heroes.find((h) => h.uid === heroUid) : undefined;
          if (!hero) {
            return (
              <button
                type="button"
                onClick={() => onConfirmHkDoliMoveHero?.(heroUid ?? '', null)}
                className="w-full py-2.5 rounded-lg bg-[#D4A64A] text-[#140F1A] font-bold text-xs cursor-pointer"
              >
                Continuar
              </button>
            );
          }
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Doli — Mover Héroes
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  ¿Mover a {hero.name} desde {target.locations[fromIdx].name}?
                </h2>
              </div>
              <div className="max-w-[200px] mx-auto">
                <FateCardView card={hero} size="board" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {target.locations.map((l, li) => (
                  <button
                    key={l.id}
                    type="button"
                    disabled={li === fromIdx || l.locked}
                    onClick={() => onConfirmHkDoliMoveHero?.(hero.uid, li)}
                    className="p-2.5 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] text-xs font-bold text-[#FAF2E1] cursor-pointer disabled:opacity-40"
                  >
                    {l.name}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onConfirmHkDoliMoveHero?.(hero.uid, null)}
                className="w-full py-2 rounded-lg border border-white/20 bg-[#221B2E] text-xs text-[#CFC3B0] cursor-pointer"
              >
                Dejar en {target.locations[fromIdx].name}
              </button>
            </>
          );
        })()}

        {/* ---- LADY TREMAINE MODALS ---- */}
        {pending.type === 'lt_trap_hero_select' && (() => {
          const ltPlayer = game.players[pending.playerIndex];
          const allTargets = getLtTrappableHeroes(ltPlayer).filter((t) =>
            pending.lockedLocationIndex !== undefined ? t.locIdx === pending.lockedLocationIndex : true
          );
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  {pending.sourceLabel} — Ficha de Atrapado
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige un Héroe para atrapar
                </h2>
                <p className="text-xs text-[#C7BCCA]">
                  Mientras tenga la ficha de Atrapado, su habilidad especial queda anulada.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {allTargets.map((t) => (
                  <button
                    key={t.hero.uid}
                    type="button"
                    onClick={() => onConfirmLtTrapHero?.(t.locIdx, t.hero.uid)}
                    className="flex items-center gap-3 p-2.5 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] text-left cursor-pointer"
                  >
                    <div className="w-12 shrink-0">
                      <FateCardView card={t.hero} size="board" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-[#FAF2E1] truncate">
                        {t.hero.name}
                      </div>
                      <div className="text-[11px] text-[#D7B978]">En {t.locName}</div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {pending.type === 'lt_key_activate_select' && (() => {
          const heroes = activePlayer.locations.flatMap((l, locIdx) =>
            l.heroes
              .filter((h) => h.effectKey !== 'lt_ball_gown_cinderella')
              .map((h) => ({ locIdx, locName: l.name, hero: h }))
          );
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  La Llave — Activar
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige un Héroe para mover al Cuarto de Cenicienta y atraparlo
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {heroes.map((h) => (
                  <button
                    key={h.hero.uid}
                    type="button"
                    onClick={() => onConfirmLtKeyActivate?.(h.locIdx, h.hero.uid)}
                    className="flex items-center gap-3 p-2.5 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] text-left cursor-pointer"
                  >
                    <div className="w-12 shrink-0">
                      <FateCardView card={h.hero} size="board" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-[#FAF2E1] truncate">
                        {h.hero.name}
                      </div>
                      <div className="text-[11px] text-[#D7B978]">En {h.locName}</div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {pending.type === 'lt_invitation_peek' && (
          <>
            <div className="space-y-1 text-center">
              <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                Invitación del Rey — Activar
              </div>
              <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                Elige 1 carta de Destino para descartar
              </h2>
              <p className="text-xs text-[#C7BCCA]">
                La otra carta volverá boca abajo a la parte superior de tu mazo de Destino.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
              {pending.topTwo.map((c) => (
                <div key={c.uid} className="space-y-2">
                  <FateCardView card={c} size="modal" />
                  <button
                    type="button"
                    onClick={() => onConfirmLtInvitationPeek?.(c.uid)}
                    className="w-full py-2 rounded-lg bg-[#9E1B42] hover:bg-[#B82450] text-white font-display text-xs font-bold cursor-pointer"
                  >
                    Descartar {c.name}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {pending.type === 'lt_cane_remove_slipper' && (() => {
          const slippers = getLtGlassSlippersInPlay(activePlayer);
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Bastón de Lady Tremaine
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige qué Zapatilla de Cristal retirar de tu Reino
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
                {slippers.map((s) => (
                  <button
                    key={s.item.uid}
                    type="button"
                    onClick={() => onConfirmLtCaneRemoveSlipper?.(s.locIdx)}
                    className="p-3 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] text-left cursor-pointer space-y-2"
                  >
                    <FateCardView card={s.item} size="modal" />
                    <div className="text-center text-xs font-bold text-[#F3CA68]">
                      Retirar de {s.locName}
                    </div>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {pending.type === 'lt_thief_pick' && (() => {
          const cinderellas = activePlayer.locations.flatMap((l, locIdx) =>
            l.heroes
              .filter((h) => h.effectKey === 'lt_cinderella' || h.effectKey === 'lt_ball_gown_cinderella')
              .map((h) => ({ locIdx, locName: l.name, hero: h }))
          );
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  ¡Pequeña Ladrona!
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige qué versión de Cenicienta derrotar
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                {cinderellas.map((c) => (
                  <button
                    key={c.hero.uid}
                    type="button"
                    onClick={() => onConfirmLtThiefPick?.(c.locIdx, c.hero.uid)}
                    className="p-2.5 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] text-center cursor-pointer space-y-2"
                  >
                    <FateCardView card={c.hero} size="modal" />
                    <div className="text-xs font-bold text-[#FAF2E1]">
                      Derrotar en {c.locName}
                    </div>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {pending.type === 'lt_never_go_back_order' && (() => {
          const validOrder =
            ltOrderUids.length === pending.topCards.length &&
            ltOrderUids.every((id) => pending.topCards.some((c) => c.uid === id))
              ? ltOrderUids
              : pending.topCards.map((c) => c.uid);
          const moveCard = (uid: string, delta: -1 | 1) => {
            const next = [...validOrder];
            const idx = next.indexOf(uid);
            const target = idx + delta;
            if (idx < 0 || target < 0 || target >= next.length) return;
            [next[idx], next[target]] = [next[target], next[idx]];
            setLtOrderUids(next);
          };
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Nunca Falto a Mi Palabra
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Ordena las {pending.topCards.length} cartas superiores de tu mazo de Destino
                </h2>
                <p className="text-xs text-[#C7BCCA]">
                  La #1 será la primera en salir cuando te jueguen Destino.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {validOrder.map((uid, pos) => {
                  const card = pending.topCards.find((c) => c.uid === uid)!;
                  return (
                    <div key={uid} className="rounded-lg border border-[#C8A253]/45 bg-[#221B2E] p-2 space-y-2">
                      <div className="text-center text-[11px] font-bold text-[#F3CA68]">
                        Posición #{pos + 1}
                      </div>
                      <FateCardView card={card} size="board" />
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          disabled={pos === 0}
                          onClick={() => moveCard(uid, -1)}
                          className="flex-1 py-1 rounded bg-[#181321] border border-white/15 text-xs font-bold text-[#EAE0CC] disabled:opacity-35 cursor-pointer"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          disabled={pos === validOrder.length - 1}
                          onClick={() => moveCard(uid, 1)}
                          className="flex-1 py-1 rounded bg-[#181321] border border-white/15 text-xs font-bold text-[#EAE0CC] disabled:opacity-35 cursor-pointer"
                        >
                          →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  setLtOrderUids([]);
                  onConfirmLtNeverGoBackOrder?.(validOrder);
                }}
                className="w-full py-2.5 rounded-lg bg-[#D4A64A] hover:bg-[#E6B859] text-[#140F1A] font-display text-sm font-bold cursor-pointer"
              >
                Confirmar orden del mazo de Destino
              </button>
            </>
          );
        })()}

        {pending.type === 'lt_still_a_chance' && (
          <>
            <div className="space-y-1 text-center">
              <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                Aún Hay Oportunidad
              </div>
              <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                Elige qué acción ejecutar ahora
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
              <button
                type="button"
                onClick={() => onConfirmLtStillAChance?.('move')}
                className="p-4 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] font-display text-sm font-bold text-[#FAF2E1] cursor-pointer"
              >
                Mover un Aliado u Objeto
              </button>
              <button
                type="button"
                onClick={() => onConfirmLtStillAChance?.('activate')}
                className="p-4 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] font-display text-sm font-bold text-[#FAF2E1] cursor-pointer"
              >
                Activar un Objeto
              </button>
            </div>
          </>
        )}

        {pending.type === 'lt_and_one_more_discard' && (() => {
          const ltPlayer = game.players[pending.playerIndex];
          const validSelected = ltAndOneMoreUids.filter((u) =>
            ltPlayer.hand.some((c) => c.uid === u)
          );
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Y Una Cosa Más — Condición
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige las cartas que quieres descartar de tu mano
                </h2>
                <p className="text-xs text-[#C7BCCA]">
                  Luego robarás hasta volver a tener 4 cartas en la mano.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ltPlayer.hand.map((card) => {
                  const selected = validSelected.includes(card.uid);
                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() =>
                        setLtAndOneMoreUids((prev) =>
                          prev.includes(card.uid)
                            ? prev.filter((id) => id !== card.uid)
                            : [...prev, card.uid]
                        )
                      }
                      className={`rounded-lg p-1 border-2 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#F0C45A] ring-2 ring-[#F0C45A]/50 bg-[#362646]'
                          : 'border-transparent hover:border-[#C8A253]/60'
                      }`}
                    >
                      <VillainCardView
                        card={card}
                        villainId={ltPlayer.villainId}
                        size="modal"
                      />
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  setLtAndOneMoreUids([]);
                  onConfirmLtAndOneMoreDiscard?.(validSelected);
                }}
                className="w-full py-2.5 rounded-lg bg-[#D4A64A] hover:bg-[#E6B859] text-[#140F1A] font-display text-sm font-bold cursor-pointer"
              >
                Descartar {pluralize(validSelected.length, 'carta', 'cartas')} y robar hasta 4
              </button>
            </>
          );
        })()}

        {pending.type === 'lt_jaq_discard_item' && (() => {
          const ltPlayer = game.players[pending.ltPlayerIndex];
          const loc = ltPlayer.locations[pending.locationIndex];
          const items = loc?.items ?? [];
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Jaq — Descartar Objeto
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige un Objeto en {loc?.name} para descartar
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
                {items.map((it) => (
                  <button
                    key={it.uid}
                    type="button"
                    onClick={() => onConfirmLtJaqDiscardItem?.(it.uid)}
                    className="p-2.5 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] text-center cursor-pointer space-y-2"
                  >
                    <VillainCardView card={it} villainId={ltPlayer.villainId} size="board" />
                    <div className="text-xs font-bold text-[#FAF2E1]">Descartar {it.name}</div>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onConfirmLtJaqDiscardItem?.(null)}
                className="w-full py-2 rounded-lg border border-white/20 bg-[#221B2E] text-xs text-[#CFC3B0] cursor-pointer"
              >
                No descartar nada
              </button>
            </>
          );
        })()}

        {pending.type === 'lt_vicious_jokes_pick' && (() => {
          const ltPlayer = game.players[pending.ltPlayerIndex];
          const activeUid =
            ltJokesCardUid && pending.revealedCards.some((c) => c.uid === ltJokesCardUid)
              ? ltJokesCardUid
              : pending.revealedCards[0]?.uid;
          const chosen = pending.revealedCards.find((c) => c.uid === activeUid);
          const validLocs = chosen
            ? ltPlayer.locations
                .map((l, idx) => {
                  if (l.locked) return -1;
                  if (chosen.type === 'hero' && !canPlayHeroToLocation(ltPlayer, idx, chosen).ok) {
                    return -1;
                  }
                  return idx;
                })
                .filter((i) => i >= 0)
            : [];
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Bromas Crueles — Condición de Lady Tremaine
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige cuál de las 2 cartas de Destino se jugará
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                {pending.revealedCards.map((fc) => (
                  <FateCardView
                    key={fc.uid}
                    card={fc}
                    selected={fc.uid === activeUid}
                    size="modal"
                    onClick={() => setLtJokesCardUid(fc.uid)}
                  />
                ))}
              </div>
              <FateRealmPreview
                targetPlayer={ltPlayer}
                variant="full"
                validLocIndices={validLocs}
                onSelectLocation={
                  chosen
                    ? (locIdx) => {
                        setLtJokesCardUid(null);
                        onConfirmLtViciousJokesPick?.(chosen.uid, locIdx);
                      }
                    : undefined
                }
              />
              {chosen && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ltPlayer.locations.map((l, idx) => (
                    <button
                      key={l.id}
                      type="button"
                      disabled={!validLocs.includes(idx)}
                      onClick={() => {
                        setLtJokesCardUid(null);
                        onConfirmLtViciousJokesPick?.(chosen.uid, idx);
                      }}
                      className="p-2.5 rounded-lg border border-[#C8A253]/60 bg-[#251E2E] hover:border-[#F0C45A] text-xs font-bold text-[#FAF2E1] cursor-pointer disabled:opacity-40"
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              )}
            </>
          );
        })()}

        {/* LOTSO PENDING INTERACTIONS */}
        {pending.type === 'lotso_bookworm_play' && (() => {
          const lp = game.players[game.activePlayerIndex];
          const targets = getLotsoReducibleHeroes(lp);
          const maxPay = lp.power;
          const pay = Math.max(0, Math.min(maxPay, lotsoBookwormPay));
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F48FB1]">El Gusano de Libro</div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">Paga X de Poder para reducir la Fuerza de un Héroe en X</h2>
              </div>
              <div className="flex items-center justify-center gap-3 py-1">
                <button
                  type="button"
                  disabled={pay <= 0}
                  onClick={() => setLotsoBookwormPay(Math.max(0, pay - 1))}
                  className="px-3 py-1.5 rounded-lg bg-[#231B2E] border border-white/20 text-sm font-bold text-[#FAF2E1] cursor-pointer disabled:opacity-40"
                >
                  -
                </button>
                <div className="px-4 py-1.5 rounded-lg bg-[#3B1226] border border-[#F48FB1]/60 font-display text-sm font-bold text-[#FAF2E1]">
                  Pagar {pay} / {maxPay} Poder (-{pay} Fuerza)
                </div>
                <button
                  type="button"
                  disabled={pay >= maxPay}
                  onClick={() => setLotsoBookwormPay(Math.min(maxPay, pay + 1))}
                  className="px-3 py-1.5 rounded-lg bg-[#231B2E] border border-white/20 text-sm font-bold text-[#FAF2E1] cursor-pointer disabled:opacity-40"
                >
                  +
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {targets.map(({ locIdx, hero }) => {
                  const loc = lp.locations[locIdx];
                  const effStr = getHeroEffectiveStrength(loc, hero, lp);
                  return (
                    <button
                      key={hero.uid}
                      type="button"
                      onClick={() => {
                        setLotsoBookwormPay(1);
                        onConfirmLotsoBookworm?.(pay, locIdx, hero.uid);
                      }}
                      className="p-2.5 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-left cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#FAF2E1]">
                        {hero.name} (Fuerza {effStr} → {Math.max(0, effStr - pay)})
                      </div>
                      <div className="text-[10px] text-[#F8BBD0]">{loc?.name}</div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {pending.type === 'lotso_patrolling_pick' && (() => {
          const lp = game.players[game.activePlayerIndex];
          const targets = getLotsoReducibleOutsideCaterpillar(lp);
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F48FB1]">Patrullando Toda la Noche</div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">Elige un Héroe fuera del Cuarto de las Orugas (-1 Fuerza)</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {targets.map(({ locIdx, hero }) => {
                  const loc = lp.locations[locIdx];
                  const effStr = getHeroEffectiveStrength(loc, hero, lp);
                  return (
                    <button
                      key={hero.uid}
                      type="button"
                      onClick={() => onConfirmLotsoPatrolling?.(locIdx, hero.uid)}
                      className="p-2.5 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-left cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#FAF2E1]">
                        {hero.name} (Fuerza {effStr} → {Math.max(0, effStr - 1)})
                      </div>
                      <div className="text-[10px] text-[#F8BBD0]">{loc?.name}</div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {pending.type === 'lotso_not_age_appropriate_pick' && (() => {
          const lp = game.players[game.activePlayerIndex];
          const outsideHeroes = lp.locations.flatMap((l, locIdx) =>
            locIdx > 0 ? l.heroes.map((hero) => ({ locIdx, locName: l.name, hero })) : []
          );
          const buzzLoc = getLotsoBuzzLocationIndex(lp);
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F48FB1]">No Apropiado para Su Edad</div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">Mueve un Héroe o a Buzz Lightyear al Cuarto de las Orugas</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {buzzLoc > 0 && (
                  <button
                    type="button"
                    onClick={() => onConfirmLotsoNotAgeAppropriate?.('buzz')}
                    className="p-2.5 rounded-lg border border-[#38BDF8]/80 bg-[#0C2E4A] hover:border-[#BAE6FD] text-left cursor-pointer"
                  >
                    <div className="text-xs font-bold text-[#BAE6FD]">
                      Buzz Lightyear ({lp.buzzMode === 'demo' ? 'Modo Demo' : 'Guardián'})
                    </div>
                    <div className="text-[10px] text-[#7DD3FC]">Desde {lp.locations[buzzLoc]?.name} → Cuarto de las Orugas</div>
                  </button>
                )}
                {outsideHeroes.map(({ locIdx, locName, hero }) => {
                  const effStr = getHeroEffectiveStrength(lp.locations[locIdx], hero, lp);
                  return (
                    <button
                      key={hero.uid}
                      type="button"
                      onClick={() => onConfirmLotsoNotAgeAppropriate?.('hero', locIdx, hero.uid)}
                      className="p-2.5 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-left cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#FAF2E1]">{hero.name} (Fuerza {effStr})</div>
                      <div className="text-[10px] text-[#F8BBD0]">Desde {locName} → Cuarto de las Orugas</div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {pending.type === 'lotso_original_factory_dest' && (() => {
          const lp = game.players[game.activePlayerIndex];
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F48FB1]">Ajustes de Fábrica Originales</div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">Elige dónde colocar a Buzz Lightyear (Modo Demo)</h2>
                <p className="text-xs text-[#E8D5AE]">Todos los Héroes en el Reino reciben -1 Fuerza (excepto si Rex los protege).</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {lp.locations.map((loc, idx) => (
                  <button
                    key={loc.id}
                    type="button"
                    disabled={loc.locked}
                    onClick={() => onConfirmLotsoOriginalFactoryDest?.(idx)}
                    className="p-2.5 rounded-lg bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer disabled:opacity-40"
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {pending.type === 'lotso_big_baby_place' && (() => {
          const lp = game.players[game.activePlayerIndex];
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F48FB1]">Bebé Grande — Activar</div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">Coloca el Héroe revelado fuera del Cuarto de las Orugas</h2>
              </div>
              <div className="max-w-[210px] mx-auto">
                <FateCardView card={pending.hero} size="modal" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {lp.locations.map((loc, idx) => {
                  if (idx === 0) return null;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      disabled={loc.locked}
                      onClick={() => onConfirmLotsoBigBabyPlace?.(idx)}
                      className="p-2.5 rounded-lg bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer disabled:opacity-40"
                    >
                      {loc.name}
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {pending.type === 'lotso_stretch_move' && (() => {
          const lp = game.players[game.activePlayerIndex];
          const sIdx = pending.sourceLocationIndex;
          const sLoc = lp.locations[sIdx];
          const hasGuardBuzz =
            (lp.buzzMode ?? 'guardian') === 'guardian' && getLotsoBuzzLocationIndex(lp) === sIdx;
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F48FB1]">Stretch — Activar</div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Mueve un Héroe o a Buzz (Guardián) desde {sLoc?.name}
                </h2>
              </div>
              {!lotsoStretchPick ? (
                <div className="flex flex-wrap gap-2 justify-center">
                  {(sLoc?.heroes ?? []).map((h) => (
                    <button
                      key={h.uid}
                      type="button"
                      onClick={() => setLotsoStretchPick({ kind: 'hero', uid: h.uid, label: h.name })}
                      className="px-3.5 py-2 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-xs font-bold text-[#FAF2E1] cursor-pointer"
                    >
                      Héroe: {h.name}
                    </button>
                  ))}
                  {hasGuardBuzz && (
                    <button
                      type="button"
                      onClick={() => setLotsoStretchPick({ kind: 'buzz', uid: null, label: 'Buzz Lightyear (Guardián)' })}
                      className="px-3.5 py-2 rounded-lg border border-[#38BDF8]/80 bg-[#0C2E4A] hover:border-[#BAE6FD] text-xs font-bold text-[#BAE6FD] cursor-pointer"
                    >
                      Buzz Lightyear (Guardián)
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2 justify-center">
                  {lp.locations.map((loc, idx) => {
                    if (idx === sIdx || loc.locked) return null;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => {
                          const p = lotsoStretchPick;
                          setLotsoStretchPick(null);
                          onConfirmLotsoStretchMove?.(p.kind, p.uid, idx);
                        }}
                        className="px-3.5 py-2 rounded-lg bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-xs font-bold cursor-pointer"
                      >
                        Mover {lotsoStretchPick.label} → {loc.name}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setLotsoStretchPick(null)}
                    className="px-3 py-2 rounded-lg border border-white/20 bg-[#231B2E] text-xs text-[#EAE0CC] cursor-pointer"
                  >
                    Atrás
                  </button>
                </div>
              )}
            </>
          );
        })()}

        {pending.type === 'lotso_wheres_your_kid_pick' && (() => {
          const lp = game.players[pending.playerIndex];
          const targets = getLotsoWheresYourKidTargets(lp);
          return (
            <>
              <div className="space-y-1 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F48FB1]">¿Dónde Está Tu Niño Ahora?</div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">Elige un Héroe en tu locación para reducir su Fuerza a 0</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {targets.map(({ locIdx, hero }) => {
                  const effStr = getHeroEffectiveStrength(lp.locations[locIdx], hero, lp);
                  return (
                    <button
                      key={hero.uid}
                      type="button"
                      onClick={() => onConfirmLotsoWheresYourKidPick?.(locIdx, hero.uid)}
                      className="p-2.5 rounded-lg border border-[#F48FB1]/60 bg-[#3B1226] hover:border-[#FCE4EC] text-left cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#FAF2E1]">{hero.name} (Fuerza {effStr} → 0)</div>
                      <div className="text-[10px] text-[#F8BBD0]">{lp.locations[locIdx]?.name}</div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* SYNDROME: ZERO-POINT ENERGY ATTACH */}
        {pending.type === 'syn_zero_point_attach' && (() => {
          const allHeroes = activePlayer.locations.flatMap((l, li) =>
            l.heroes.map((h) => ({ locIdx: li, locName: l.name, hero: h }))
          );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                    Energía de Punto Cero
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige a qué Héroe adjuntar Energía de Punto Cero
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    El Héroe sufre -2 de Fuerza y no podrá moverse ni ser trasladado mientras tenga esta carta.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {allHeroes.map(({ locIdx, locName, hero }) => {
                  const effStr = getHeroEffectiveStrength(activePlayer.locations[locIdx], hero, activePlayer);
                  return (
                    <button
                      key={`syn_zp_${hero.uid}`}
                      type="button"
                      onClick={() => onConfirmSynZeroPointAttach?.(locIdx, hero.uid)}
                      className="p-3 rounded-lg border border-[#F87171]/50 bg-[#2A1419] hover:border-[#FCA5A5] text-left cursor-pointer flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-display text-xs font-bold text-[#FAF2E1]">{hero.name}</div>
                        <div className="text-[11px] text-[#FCA5A5]">{locName}</div>
                      </div>
                      <span className="text-xs font-bold text-[#FAF2E1] tabular-nums">Fuerza {effStr}</span>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* SYNDROME: CONTAINMENT UNIT */}
        {pending.type === 'syn_containment_pick' && (() => {
          const allHeroes = activePlayer.locations
            .flatMap((l, li) =>
              l.heroes
                .map((h) => ({ locIdx: li, locName: l.name, hero: h, str: getHeroEffectiveStrength(l, h, activePlayer) }))
                .filter((x) => x.str > 0)
            );
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                    Unidad de Contención
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Elige un Héroe para reducir su Fuerza a 0
                  </h2>
                  <p className="text-xs text-[#BEB3C7] mt-0.5">
                    Coloca suficientes fichas de -1 Fuerza sobre el Héroe elegido para llevar su Fuerza a 0.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {allHeroes.map(({ locIdx, locName, hero, str }) => (
                  <button
                    key={`syn_cu_${hero.uid}`}
                    type="button"
                    onClick={() => onConfirmSynContainmentPick?.(locIdx, hero.uid)}
                    className="p-3 rounded-lg border border-[#F87171]/50 bg-[#2A1419] hover:border-[#FCA5A5] text-left cursor-pointer flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-display text-xs font-bold text-[#FAF2E1]">{hero.name}</div>
                      <div className="text-[11px] text-[#FCA5A5]">{locName}</div>
                    </div>
                    <span className="text-xs font-bold text-[#FAF2E1] tabular-nums">Fuerza {str} → 0</span>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {/* SYNDROME: IDENTIFICATION, PLEASE */}
        {pending.type === 'syn_ident_please' && (() => {
          const pieces: Array<{ kind: 'ally' | 'omnidroid'; fromLocIdx: number; locName: string; uid: string; name: string }> = [];
          activePlayer.locations.forEach((loc, idx) => {
            if (isSyndromeOmnidroidActiveOnVillainSide(activePlayer, idx) && !hasFrozoneAtLocation(loc)) {
              pieces.push({
                kind: 'omnidroid',
                fromLocIdx: idx,
                locName: loc.name,
                uid: '__syn_omnidroid__',
                name: `${getSyndromeOmnidroidName(activePlayer.omnidroidStage)} (Fuerza ${getSyndromeOmnidroidStrength(activePlayer.omnidroidStage)})`,
              });
            }
            loc.allies.forEach((a) => {
              if (!canMoveAllyCard(loc, a, activePlayer)) return;
              pieces.push({ kind: 'ally', fromLocIdx: idx, locName: loc.name, uid: a.uid, name: a.name });
            });
          });
          const activePiece = pieces.find((p) => p.uid === synIdentPiece?.uid) ?? pieces[0];
          const validDests = activePiece
            ? activePlayer.locations
                .map((l, i) => ({ l, i }))
                .filter(({ l, i }) => !l.locked && i !== activePiece.fromLocIdx && l.heroes.length > 0)
            : [];
          return (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                    Identificación, Por Favor
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                    Mueve 1 Aliado u Omnidroide a cualquier locación con Héroes
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Cancelar"
                  className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pieces.map((p) => {
                  const selected = activePiece?.uid === p.uid && activePiece?.fromLocIdx === p.fromLocIdx;
                  return (
                    <button
                      key={`syn_id_${p.uid}_${p.fromLocIdx}`}
                      type="button"
                      onClick={() => setSynIdentPiece(p)}
                      className={`p-2.5 rounded-lg border text-left cursor-pointer ${
                        selected
                          ? 'bg-[#3D161E] border-[#FCA5A5]'
                          : 'bg-[#231B2E] border-white/15 hover:border-[#F87171]'
                      }`}
                    >
                      <div className="font-display text-xs font-bold text-[#FAF2E1]">{p.name}</div>
                      <div className="text-[11px] text-[#BEB3C7]">En {p.locName}</div>
                    </button>
                  );
                })}
              </div>
              {activePiece && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-semibold text-[#FCA5A5]">
                    Elige locación con Héroes para {activePiece.name}:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {validDests.map(({ l, i }) => (
                      <button
                        key={`syn_id_dest_${l.id}`}
                        type="button"
                        onClick={() => {
                          setSynIdentPiece(null);
                          onConfirmSynIdentPlease?.(activePiece.kind, activePiece.fromLocIdx, activePiece.uid, i);
                        }}
                        className="p-2.5 rounded-lg border border-[#F87171]/60 bg-[#2A1419] hover:border-[#FCA5A5] text-left cursor-pointer"
                      >
                        <div className="font-display text-xs font-bold text-[#FAF2E1]">→ {l.name}</div>
                        <div className="text-[10.5px] text-[#FCA5A5]">
                          {l.heroes.map((h) => h.name).join(', ')}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* SYNDROME: MONOLOGUING DISCARD */}
        {pending.type === 'syn_monologuing_discard' && (() => {
          const target = game.players[pending.playerIndex];
          const required = Math.min(3, target.hand.length);
          const validSelected = synMonologuingUids.filter((u) => target.hand.some((c) => c.uid === u));
          return (
            <>
              <div className="text-center space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                  Monologando
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  {target.name}: elige {required} carta{required === 1 ? '' : 's'} de tu mano para descartar
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {target.hand.map((c) => {
                  const picked = validSelected.includes(c.uid);
                  return (
                    <VillainCardView
                      key={c.uid}
                      card={c}
                      villainId={target.villainId}
                      highlighted={picked}
                      onClick={() =>
                        setSynMonologuingUids((prev) =>
                          prev.includes(c.uid)
                            ? prev.filter((x) => x !== c.uid)
                            : prev.length < required
                              ? [...prev, c.uid]
                              : prev
                        )
                      }
                    />
                  );
                })}
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={validSelected.length !== required}
                  onClick={() => {
                    const out = [...validSelected];
                    setSynMonologuingUids([]);
                    onConfirmSynMonologuingDiscard?.(out);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Confirmar Descarte ({validSelected.length}/{required})
                </button>
              </div>
            </>
          );
        })()}

        {/* SYNDROME CONDITION: BIO PROBE DEFEAT */}
        {pending.type === 'syn_bio_probe_defeat' && (() => {
          const opp = game.players[pending.playerIndex];
          const targets = opp.locations.flatMap((l, li) =>
            l.heroes
              .filter(
                (h) =>
                  getHeroEffectiveStrength(l, h, opp) <= pending.maxStrength &&
                  canTargetHeroForVanquish(opp, h)
              )
              .map((h) => ({ locIdx: li, locName: l.name, hero: h, str: getHeroEffectiveStrength(l, h, opp) }))
          );
          return (
            <>
              <div className="text-center space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                  Condición: Biosonda
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige un Héroe con Fuerza {pending.maxStrength} o menos para derrotarlo
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {targets.map(({ locIdx, locName, hero, str }) => (
                  <button
                    key={`syn_bp_${hero.uid}`}
                    type="button"
                    onClick={() => onConfirmSynBioProbeDefeat?.(locIdx, hero.uid)}
                    className="p-3 rounded-lg border border-[#F87171]/60 bg-[#2A1419] hover:border-[#FCA5A5] text-left cursor-pointer flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-display text-xs font-bold text-[#FAF2E1]">{hero.name}</div>
                      <div className="text-[11px] text-[#FCA5A5]">{locName}</div>
                    </div>
                    <span className="text-xs font-bold text-[#FAF2E1] tabular-nums">Fuerza {str}</span>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {/* SYNDROME CONDITION: 15 YEARS LATER PLACEMENT */}
        {pending.type === 'syn_15_years_place' && (() => {
          const opp = game.players[pending.playerIndex];
          return (
            <>
              <div className="text-center space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F87171]">
                  Condición: 15 Años Después
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Elige dónde jugar a {pending.hero.name} (-2 de Fuerza)
                </h2>
              </div>
              <div className="max-w-[200px] mx-auto">
                <FateCardView card={pending.hero} size="modal" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {opp.locations.map((loc, idx) => {
                  const check = canPlayHeroToLocation(opp, idx, pending.hero);
                  const disabled = loc.locked || !check.ok;
                  return (
                    <button
                      key={`syn_15y_${loc.id}`}
                      type="button"
                      disabled={disabled}
                      onClick={() => onConfirmSyn15YearsPlace?.(idx)}
                      className={`p-3 rounded-lg border text-left ${
                        disabled
                          ? 'bg-[#14101A] border-white/10 opacity-40 cursor-not-allowed'
                          : 'bg-[#2A1419] border-[#F87171]/60 hover:border-[#FCA5A5] cursor-pointer'
                      }`}
                    >
                      <div className="font-display text-xs font-bold text-[#FAF2E1]">{loc.name}</div>
                      {!check.ok && <div className="text-[11px] text-red-300">{check.reason}</div>}
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* SYNDROME FATE: TEAMWORK ORDER TOP FATE DECK */}
        {pending.type === 'syn_teamwork_order' && (() => {
          const target = game.players[pending.targetPlayerIndex];
          const baseUids = pending.cards.map((c) => c.uid);
          const orderedUids =
            synTeamworkUids &&
            synTeamworkUids.length === baseUids.length &&
            synTeamworkUids.every((u) => baseUids.includes(u))
              ? synTeamworkUids
              : baseUids;
          const orderedCards = orderedUids
            .map((uid) => pending.cards.find((c) => c.uid === uid))
            .filter((c): c is NonNullable<typeof c> => Boolean(c));

          const moveCard = (index: number, delta: -1 | 1) => {
            const nextIdx = index + delta;
            if (nextIdx < 0 || nextIdx >= orderedUids.length) return;
            const next = [...orderedUids];
            [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
            setSynTeamworkUids(next);
          };

          return (
            <>
              <div className="text-center space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F0C45A]">
                  Trabajo en Equipo
                </div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Reordena las {orderedCards.length} cartas superiores del mazo de Destino de {target.name}
                </h2>
                <p className="text-xs text-[#BEB3C7]">
                  La carta #1 quedará arriba del todo (será la primera en revelarse).
                </p>
              </div>
              <div className="space-y-2">
                {orderedCards.map((fc, idx) => (
                  <div
                    key={`syn_tw_${fc.uid}`}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#231B2E] border border-[#C8A253]/40"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-[#D4A64A] text-[#140F1A] font-display text-xs font-bold flex items-center justify-center shrink-0">
                        #{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-xs font-bold text-[#FAF2E1] truncate">{fc.name}</div>
                        <div className="text-[11px] text-[#BEB3C7] truncate">{fc.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveCard(idx, -1)}
                        className="px-2.5 py-1 rounded bg-[#181222] border border-white/15 text-xs text-[#FAF2E1] disabled:opacity-35 cursor-pointer"
                      >
                        ↑ Subir
                      </button>
                      <button
                        type="button"
                        disabled={idx === orderedCards.length - 1}
                        onClick={() => moveCard(idx, 1)}
                        className="px-2.5 py-1 rounded bg-[#181222] border border-white/15 text-xs text-[#FAF2E1] disabled:opacity-35 cursor-pointer"
                      >
                        ↓ Bajar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const finalOrder = [...orderedUids];
                    setSynTeamworkUids(null);
                    onConfirmSynTeamworkOrder?.(finalOrder);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
                >
                  Confirmar Orden
                </button>
              </div>
            </>
          );
        })()}

        {/* Oogie Boogie: Tirada de 2 dados + Dados Cargados + Resultado elegido */}
        {pending.type === 'oogie_dice_roll' && (() => {
          const owner = game.players[pending.playerIndex];
          const total = getOogieEffectiveRollTotal(
            pending.dice,
            pending.barrelBonus,
            pending.helloPenalty
          );
          const success = total >= pending.threshold;
          const loadedDiceCards = owner.hand.filter((c) => c.effectKey === 'oogie_loaded_dice');
          const sourceLabel =
            pending.source === 'impostor'
              ? 'Impostor de Santa Atroz'
              : pending.source === 'making_christmastime'
                ? 'Haciendo la Navidad'
                : pending.source === 'what_have_we_here'
                  ? '¿Qué Tenemos Aquí?'
                  : 'Condición: Truco o Trato';
          const sourceDesc =
            pending.source === 'impostor'
              ? success
                ? '¡Éxito! Si Jack no está en juego, se coloca junto a Santa Atroz (al llegar a 4 aparece Jack). Si Jack ya está, pierde -1 de Fuerza.'
                : 'Sin efecto: el Impostor se descarta.'
              : pending.source === 'making_christmastime'
                ? success
                  ? '¡Éxito! Podrás realizar cualquier acción disponible (no Destino) en tu Reino.'
                  : 'Sin efecto: robas 1 carta.'
                : pending.source === 'what_have_we_here'
                  ? success
                    ? '¡Éxito! Tus Aliados usados permanecen en juego.'
                    : 'Sin efecto: los Aliados usados regresan a tu mano.'
                  : success
                    ? `¡Éxito! Ganas +${Math.max(1, pending.trickOrTreatGainAmount ?? 1)} de Poder.`
                    : 'Sin efecto: tomas 1 de Poder de cualquier jugador.';

          return (
            <>
              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#A3E635]">
                  <Dices className="w-4 h-4" />
                  Tirada de Dados de Oogie Boogie
                </div>
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">{sourceLabel}</h2>
                <p className="text-xs text-[#BEB3C7]">{sourceDesc}</p>
              </div>

              <div className="flex flex-col items-center gap-3 p-4 rounded-xl bg-[#121D0E] border border-[#A3E635]/40">
                <div className="flex items-center gap-5">
                  {[0, 1].map((dieIdx) => (
                    <div key={dieIdx} className="flex flex-col items-center gap-1">
                      <div className="w-16 h-16 rounded-xl bg-[#1E3317] border-2 border-[#A3E635] shadow-[0_0_20px_rgba(163,230,53,0.3)] flex items-center justify-center font-display text-3xl font-extrabold text-[#ECFCCB] tabular-nums">
                        {pending.dice[dieIdx]}
                      </div>
                      <span className="text-[10px] font-semibold text-[#A3E635]/90">
                        Dado {dieIdx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#D9F99D]">
                  <span>
                    Suma: <strong className="tabular-nums">{pending.dice[0] + pending.dice[1]}</strong>
                  </span>
                  {pending.barrelBonus > 0 && (
                    <span className="px-2 py-0.5 rounded bg-[#233B1A] border border-[#84CC16]/50 text-[#BEF264] font-semibold">
                      +{pending.barrelBonus} Barrel
                    </span>
                  )}
                  {pending.helloPenalty > 0 && (
                    <span className="px-2 py-0.5 rounded bg-[#3B1926] border border-rose-400/50 text-rose-200 font-semibold">
                      -{pending.helloPenalty} ¡Hola, Oogie!
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <div className="text-sm font-display font-bold text-[#FAF2E1]">
                    Total: <span className="text-2xl text-[#ECFCCB] tabular-nums">{total}</span>
                    <span className="text-xs text-[#9CA3AF] ml-1.5">(meta ≥ {pending.threshold})</span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wide border ${
                      success
                        ? 'bg-[#234118] border-[#A3E635] text-[#ECFCCB]'
                        : 'bg-[#3B1926] border-rose-400/70 text-rose-100'
                    }`}
                  >
                    {success ? '¡Éxito!' : 'Fallo'}
                  </span>
                </div>
              </div>

              {pending.chosenResultAllowed && (
                <div className="p-3 rounded-lg bg-[#20182C] border border-[#F0C45A]/45 space-y-2">
                  <div className="text-xs font-semibold text-[#F5DC9B]">
                    Esta Vez, Lo Metimos en el Saco — Elige el valor de cada dado:
                  </div>
                  {[0, 1].map((dieIdx) => (
                    <div key={dieIdx} className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-semibold text-[#D6CBB8] w-14">
                        Dado {dieIdx + 1}:
                      </span>
                      {[1, 2, 3, 4, 5, 6].map((val) => {
                        const active = pending.dice[dieIdx] === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() =>
                              onOogieDiceSetResult?.(
                                dieIdx === 0 ? val : pending.dice[0],
                                dieIdx === 1 ? val : pending.dice[1]
                              )
                            }
                            className={`w-8 h-8 rounded-md font-display text-xs font-bold border cursor-pointer ${
                              active
                                ? 'bg-[#A3E635] border-[#ECFCCB] text-[#14200C]'
                                : 'bg-[#241C30] border-white/20 text-[#EAE0CC] hover:border-[#A3E635]'
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}

              {loadedDiceCards.length > 0 && (
                <div className="p-3 rounded-lg bg-[#1A2418] border border-[#A3E635]/35 space-y-2">
                  <div className="text-xs font-semibold text-[#D9F99D]">
                    Trampa disponible — Dados Cargados ({loadedDiceCards.length} en mano):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onOogieDiceReroll?.(loadedDiceCards[0].uid, 0)}
                      className="px-3 py-1.5 rounded-md border border-[#A3E635]/60 bg-[#26381C] hover:bg-[#314A23] text-xs font-semibold text-[#ECFCCB] cursor-pointer"
                    >
                      Volver a tirar Dado 1
                    </button>
                    <button
                      type="button"
                      onClick={() => onOogieDiceReroll?.(loadedDiceCards[0].uid, 1)}
                      className="px-3 py-1.5 rounded-md border border-[#A3E635]/60 bg-[#26381C] hover:bg-[#314A23] text-xs font-semibold text-[#ECFCCB] cursor-pointer"
                    >
                      Volver a tirar Dado 2
                    </button>
                  </div>
                </div>
              )}

              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => onOogieDiceConfirm?.()}
                  className="px-6 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#A3E635] text-[#14200C] hover:bg-[#BEF264] cursor-pointer shadow-lg"
                >
                  Confirmar tirada ({total})
                </button>
              </div>
            </>
          );
        })()}

        {/* Oogie Boogie: Haciendo la Navidad — elegir acción disponible */}
        {pending.type === 'oogie_making_christmastime_action' && (() => {
          const actions = getOogieAvailableRealmActions(activePlayer);
          return (
            <>
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Haciendo la Navidad — Acción Extra
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige cualquier acción disponible (que no sea Destino) en tu Reino para realizarla ahora.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {actions.map(({ locIdx, locName, slot }) => {
                  const meta = ACTION_META[slot.type];
                  return (
                    <button
                      key={`${locIdx}-${slot.id}`}
                      type="button"
                      onClick={() => onOogieMakingChristmastimeAction?.(locIdx, slot.id)}
                      className="p-3 rounded-lg border bg-[#221B2E] border-[#A3E635]/45 hover:border-[#A3E635] text-left cursor-pointer"
                    >
                      <div className="font-display text-xs font-bold text-[#ECFCCB]">
                        {meta.label}
                        {slot.type === 'gain_power' && slot.amount ? ` (+${slot.amount})` : ''}
                      </div>
                      <div className="text-[11px] text-[#BEB3C7]">{locName}</div>
                    </button>
                  );
                })}
              </div>
            </>
          );
        })()}

        {/* Oogie Boogie: Esta Vez, Lo Metimos en el Saco */}
        {pending.type === 'oogie_bagged_him_pick' && (() => {
          const eligible = activePlayer.villainDiscard.filter(
            (c) =>
              c.type === 'effect' &&
              c.effectKey !== 'oogie_bagged_him' &&
              (c.effectKey !== 'oogie_what_have_we_here' || hasValidVanquish(activePlayer)) &&
              (c.effectKey !== 'oogie_its_a_vacation' ||
                activePlayer.fateDeck.length + activePlayer.fateDiscard.length > 0)
          );
          return (
            <>
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Esta Vez, Lo Metimos en el Saco
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige una carta de Efecto de tu descarte para jugarla gratis eligiendo el resultado de los dados.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {eligible.map((c) => (
                  <button
                    key={c.uid}
                    type="button"
                    onClick={() => onOogieBaggedHimPick?.(c.uid)}
                    className="p-2 rounded-lg border bg-[#221B2E] border-[#C8A253]/40 hover:border-[#A3E635] cursor-pointer text-left"
                  >
                    <VillainCardView card={c} villainId={activePlayer.villainId} size="board" />
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {/* Oogie Boogie: Murciélagos — recuperar Aliado del descarte */}
        {pending.type === 'oogie_bats_recover' && (() => {
          const allies = activePlayer.villainDiscard.filter((c) => c.type === 'ally');
          return (
            <>
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Murciélagos — Recuperar Aliado
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Puedes recuperar un Aliado de tu pila de descartes a tu mano u omitir.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {allies.map((c) => (
                  <button
                    key={c.uid}
                    type="button"
                    onClick={() => onOogieBatsRecover?.(c.uid)}
                    className="p-2 rounded-lg border bg-[#221B2E] border-[#C8A253]/40 hover:border-[#A3E635] cursor-pointer"
                  >
                    <VillainCardView card={c} villainId={activePlayer.villainId} size="board" />
                  </button>
                ))}
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => onOogieBatsRecover?.(null)}
                  className="px-4 py-2 rounded-md border border-white/20 bg-[#241C30] text-xs font-semibold text-[#EAE0CC] hover:border-white/40 cursor-pointer"
                >
                  Omitir
                </button>
              </div>
            </>
          );
        })()}

        {/* Oogie Boogie: Bañera — mover Bañera y Aliados */}
        {pending.type === 'oogie_bathtub_activate' && (() => {
          const destOptions = activePlayer.locations
            .map((loc, idx) => ({ loc, idx }))
            .filter(({ loc, idx }) => !loc.locked && idx !== pending.fromLocIdx);
          const allAllies = activePlayer.locations.flatMap((loc, locIdx) =>
            loc.allies.map((a) => ({ locIdx, locName: loc.name, ally: a }))
          );
          const effectiveDest = oogieBathtubDest ?? destOptions[0]?.idx ?? null;
          return (
            <>
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Activar Bañera
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige una locación de destino para la Bañera y selecciona los Aliados que quieras trasladar allí.
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#E8D5AE]">1. Locación de destino</div>
                <div className="flex flex-wrap gap-2">
                  {destOptions.map(({ loc, idx }) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setOogieBathtubDest(idx)}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        effectiveDest === idx
                          ? 'bg-[#26381C] border-[#A3E635] text-[#ECFCCB]'
                          : 'bg-[#231B2E] border-white/20 text-[#EAE0CC] hover:border-[#A3E635]'
                      }`}
                    >
                      {loc.name}
                    </button>
                  ))}
                </div>
              </div>
              {allAllies.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#E8D5AE]">
                    2. Aliados que viajan en la Bañera (opcional)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {allAllies.map(({ locIdx, locName, ally }) => {
                      const alreadyThere = locIdx === effectiveDest;
                      const checked = oogieBathtubAllies.includes(ally.uid);
                      return (
                        <label
                          key={ally.uid}
                          className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs cursor-pointer ${
                            alreadyThere
                              ? 'opacity-45 bg-[#1B1525] border-white/10'
                              : checked
                                ? 'bg-[#26381C] border-[#A3E635] text-[#ECFCCB]'
                                : 'bg-[#221B2E] border-white/15 text-[#EAE0CC]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            disabled={alreadyThere}
                            checked={!alreadyThere && checked}
                            onChange={() =>
                              setOogieBathtubAllies((prev) =>
                                prev.includes(ally.uid)
                                  ? prev.filter((id) => id !== ally.uid)
                                  : [...prev, ally.uid]
                              )
                            }
                            className="accent-[#A3E635]"
                          />
                          <div>
                            <div className="font-display font-bold">{ally.name}</div>
                            <div className="text-[10.5px] opacity-80">En {locName}</div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  disabled={effectiveDest === null}
                  onClick={() => {
                    if (effectiveDest === null) return;
                    const moved = oogieBathtubAllies.filter((uid) =>
                      allAllies.some((e) => e.ally.uid === uid && e.locIdx !== effectiveDest)
                    );
                    setOogieBathtubDest(null);
                    setOogieBathtubAllies([]);
                    onOogieBathtubActivate?.(effectiveDest, moved);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#A3E635] text-[#14200C] hover:bg-[#BEF264] disabled:opacity-40 cursor-pointer"
                >
                  Mover Bañera
                </button>
              </div>
            </>
          );
        })()}

        {/* Oogie Boogie: Truco o Trato — tomar 1 de Poder */}
        {pending.type === 'oogie_trick_or_treat_steal' && (() => {
          const victims = game.players
            .map((p, idx) => ({ p, idx }))
            .filter(({ p }) => p.power > 0);
          return (
            <>
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Truco o Trato — Toma 1 de Poder
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige de qué jugador deseas tomar 1 ficha de Poder.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {victims.map(({ p, idx }) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onOogieTrickOrTreatSteal?.(idx)}
                    className="flex items-center justify-between p-3 rounded-lg border bg-[#221B2E] border-[#C8A253]/45 hover:border-[#A3E635] cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <VillainPawn villainId={p.villainId} accent={VILLAINS[p.villainId].theme.accent} className="w-8 h-8" />
                      <div>
                        <div className="font-display text-sm font-bold text-[#FAF2E1]">
                          {p.name}
                        </div>
                        <div className="text-[11px] text-[#BEB3C7]">{VILLAINS[p.villainId].name}</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#F5DC9B] tabular-nums">
                      {p.power} Poder
                    </span>
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {/* Oogie Boogie: ¿Qué Te Trajo Santa? — descartar 0..N y robar 2 */}
        {pending.type === 'oogie_santa_discard' && (() => {
          const owner = game.players[pending.playerIndex];
          const candidates = owner.hand.filter((c) => c.uid !== pending.cardUid);
          return (
            <>
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  ¿Qué Te Trajo Santa?
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Selecciona las cartas que quieras descartar de tu mano ({oogieSantaUids.length}) y luego roba 2 cartas.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {candidates.map((c) => {
                  const selected = oogieSantaUids.includes(c.uid);
                  return (
                    <button
                      key={c.uid}
                      type="button"
                      onClick={() =>
                        setOogieSantaUids((prev) =>
                          prev.includes(c.uid) ? prev.filter((id) => id !== c.uid) : [...prev, c.uid]
                        )
                      }
                      className={`p-2 rounded-lg border cursor-pointer relative ${
                        selected
                          ? 'bg-[#3B1926] border-rose-400'
                          : 'bg-[#221B2E] border-[#C8A253]/35 hover:border-[#F0C45A]'
                      }`}
                    >
                      <VillainCardView card={c} villainId={owner.villainId} size="board" />
                      {selected && (
                        <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const copy = [...oogieSantaUids];
                    setOogieSantaUids([]);
                    onOogieSantaDiscard?.(copy);
                  }}
                  className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#A3E635] text-[#14200C] hover:bg-[#BEF264] cursor-pointer"
                >
                  Descartar {oogieSantaUids.length} y robar 2
                </button>
              </div>
            </>
          );
        })()}

        {/* Oogie Boogie: El Alcalde — colocar Héroe revelado */}
        {pending.type === 'oogie_mayor_place_hero' && (() => {
          const owner = game.players[pending.playerIndex];
          const unlocked = owner.locations
            .map((loc, idx) => ({ loc, idx }))
            .filter(({ loc }) => !loc.locked);
          return (
            <>
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  El Alcalde de Ciudad de Halloween
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Se reveló a {pending.hero.name}
                  {pending.discardedFates.length > 0
                    ? ` (se descartaron ${pluralize(pending.discardedFates.length, 'carta', 'cartas')} de Destino)`
                    : ''}
                  . Elige en qué locación colocarlo.
                </p>
              </div>
              <div className="max-w-[220px] mx-auto">
                <FateCardView card={pending.hero} size="modal" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {unlocked.map(({ loc, idx }) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => onOogieMayorPlaceHero?.(idx)}
                    className="p-3 rounded-lg border bg-[#221B2E] border-[#C8A253]/45 hover:border-[#F0C45A] text-xs font-display font-bold text-[#FAF2E1] cursor-pointer"
                  >
                    Colocar en {loc.name}
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {/* Oogie Boogie: Arreglar las Cosas — retirar 1 carta de la mano rival */}
        {pending.type === 'oogie_set_things_right' && (() => {
          const target = game.players[pending.targetPlayerIndex];
          return (
            <>
              <div>
                <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
                  Arreglar las Cosas
                </h2>
                <p className="text-xs text-[#BEB3C7] mt-0.5">
                  Elige una carta de la mano de {target.name} para retirarla permanentemente del juego.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {target.hand.map((c) => (
                  <button
                    key={c.uid}
                    type="button"
                    onClick={() => onOogieSetThingsRight?.(c.uid)}
                    className="p-2 rounded-lg border bg-[#221B2E] border-rose-400/45 hover:border-rose-300 cursor-pointer"
                  >
                    <VillainCardView card={c} villainId={target.villainId} size="board" />
                  </button>
                ))}
              </div>
            </>
          );
        })()}


        {pending.type === 'villain_choice' && (() => {
          const cardImg = pending.cardDefId ? ASSETS.fullCardImages[pending.cardDefId] : undefined;
          return (
            <>
              <div className="flex items-start gap-3">
                {cardImg && (
                  <img
                    src={cardImg}
                    alt={pending.cardName ?? pending.title}
                    className="w-16 h-24 object-cover rounded-lg border border-amber-300/40 shrink-0 shadow-md"
                  />
                )}
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-[#FFF3D1]">
                    {pending.title}
                  </h3>
                  <p className="text-xs text-[#D5C9DF] mt-1 leading-relaxed">
                    {pending.subtitle}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[52vh] overflow-y-auto pr-1">
                {pending.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={opt.disabled}
                    onClick={() => onResolveVillainChoice?.(opt.id)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border transition ${
                      opt.disabled
                        ? 'bg-[#16121F]/60 border-white/10 text-[#6F667A] cursor-not-allowed opacity-55'
                        : 'bg-[#221B2E] border-amber-300/35 hover:border-amber-300 hover:bg-[#2C233B] text-[#FFF3D1] cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-xs">{opt.label}</span>
                      {opt.badge && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-400/20 text-amber-200 border border-amber-300/30">
                          {opt.badge}
                        </span>
                      )}
                    </div>
                    {opt.sublabel && (
                      <p className="text-[11px] text-[#BFB3CA] mt-0.5 leading-snug">
                        {opt.sublabel}
                      </p>
                    )}
                  </button>
                ))}
              </div>
              {pending.allowSkip && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => onResolveVillainChoice?.('__skip__')}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#E5DAEE] cursor-pointer"
                  >
                    {pending.skipLabel ?? 'Omitir'}
                  </button>
                </div>
              )}
            </>
          );
        })()}

        {canDismiss && pending.type === 'play_card_select' && (
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-xs text-[#BEB3C7] hover:text-white cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
