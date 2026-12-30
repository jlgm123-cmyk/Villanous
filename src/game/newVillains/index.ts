import type {
  ActionSlot,
  CardInstance,
  FateCardInstance,
  GameState,
  LocationState,
  ObjectiveProgress,
  PendingInteraction,
  PlayerState,
} from '../types';
import {
  buildInitialDjTreasures,
  isNewVillainId,
  isSandersonWitch,
  nvLog,
  nvReplacePlayer,
  nvUpdateLocation,
} from './helpers';
import {
  checkSkBalooIntercept,
  getSkAllyStrengthMod,
  getSkObjectiveProgress,
  handleSkActivateCard,
  handleSkFateCard,
  handleSkPlayCard,
  hasSkKaasEyesAtCurrentLocation,
  isSkActionBlocked,
  onSkHeroDefeated,
  resolveSkChoice,
} from './shereKhan';
import {
  getDjAllyStrengthMod,
  getDjHeroStrengthMod,
  getDjHeroTreasure,
  getDjObjectiveProgress,
  handleDjFateCard,
  handleDjPlayCard,
  isDjKrakenBlockedForHero,
  isDjLocationBlockedByTreasureChest,
  isDjVanquishBlockedByJack,
  onDjHadrasDiscarded,
  onDjHeroDefeated,
  onDjMaccusUsedInVanquish,
  resolveDjChoice,
} from './davyJones';
import {
  buildTamatoaMauiDeck,
  checkTamatoaInstantWin,
  getTamatoaHeroStrengthMod,
  getTamatoaObjectiveProgress,
  handleTamatoaFateCard,
  handleTamatoaPlayCard,
  hasTamatoaSomethingShinyAtLocation,
  hasTamatoaUnattachedHook,
  onTamatoaEndTurn,
  onTamatoaHeroDefeated,
  onTamatoaStartTurn,
  resolveTamatoaChoice,
} from './tamatoa';
import {
  canPhTargetHero,
  getPhAllyStrengthMod,
  getPhHeroStrengthMod,
  getPhObjectiveProgress,
  handlePhFateCard,
  handlePhPlayCard,
  isPhSlotBlockedByElsa,
  onPhHeroDefeated,
  onPhVillainMove,
  resolvePhChoice,
} from './princeHans';
import {
  checkEdInstantWin,
  getEdHeroStrengthMod,
  getEdObjectiveProgress,
  handleEdFateCard,
  handleEdPlayCard,
  onEdHeroDefeated,
  onEdHeroMoved,
  resolveEdChoice,
} from './ernesto';
import {
  canSsTargetHero,
  evaluateSsRecipeProgress,
  getSsAllyStrengthMod,
  getSsObjectiveProgress,
  handleSsActivateCard,
  handleSsFateCard,
  handleSsPlayCard,
  hasSsHallowedGroundAtLocation,
  isSsSlotBlocked,
  onSsAllyMoved,
  onSsHeroDefeated,
  onSsVillainMove,
  resolveSsChoice,
} from './sandersonSisters';
import {
  getKcObjectiveProgress,
  handleKcFateCard,
  handleKcPlayCard,
  hasKcCalhounInPlay,
  onKcAllyPlayedOrMoved,
  onKcHeroDefeated,
  onKcVillainMove,
  resolveKcChoice,
} from './kingCandy';
import {
  resolveNewVillainConditionChoice,
} from './conditions';
import {
  canTetPlayCard,
  canTetPlayCardAtLocation,
  canTetTargetHero,
  checkTetInstantWin,
  getTetAllyStrengthMod,
  getTetHeroStrengthMod,
  getTetObjectiveProgress,
  getTetVanquishStrengthBonus,
  handleTetFateCard,
  handleTetPlayCard,
  hasTetForceFieldAtLocation,
  onTetEndTurn,
  onTetHeroDefeated,
  onTetStartTurn,
  resolveTetChoice,
} from './tortaEvilTwin';

export { isNewVillainId } from './helpers';
export {
  checkNewVillainEndTurnConditions,
  checkNewVillainMoveConditions,
  checkNewVillainOpponentConditions,
  isNewVillainConditionKind,
  NEW_VILLAIN_CONDITION_PROMPT_DESC,
  resolveNewVillainConditionPrompt,
} from './conditions';
export { getSkFireTokensAtLocation, getSkFireTokensCount, hasSkKaasEyesAtCurrentLocation } from './shereKhan';
export { getDjCollectedCount, getDjHeroTreasure } from './davyJones';
export { hasTamatoaSomethingShinyAtLocation, hasTamatoaUnattachedHook } from './tamatoa';
export { getPhRingsAtLocation, hasPhRingOnSlot, isPhLocationFullyFrozen } from './princeHans';
export { getEdFaceDownCount, getEdPhotoGrid, hasEdFamilyBlessingInPlay } from './ernesto';
export { hasSsHallowedGroundAtLocation, isHeroSalted } from './sandersonSisters';
export { findKcVanellope, getKcGlitchCount } from './kingCandy';
export {
  getTetRobotsInLaurasRoom,
  getTetSweetHeroesVanquished,
  getTetVanquishStrengthBonus,
  hasTetTortaInPlay,
  isTetRobotAlly,
} from './tortaEvilTwin';

/** 1. Initialize villain-specific state in createGame */
export function initNewVillainPlayer(
  player: PlayerState,
  startUid: number,
  seed: number
): { player: PlayerState; nextUid: number; nextSeed: number } {
  const p = { ...player };
  let uid = startUid;
  let rng = seed;

  if (p.villainId === 'shere_khan') {
    p.skFireTokens = [];
  } else if (p.villainId === 'davy_jones') {
    const built = buildInitialDjTreasures(rng);
    p.djTreasures = built.treasures;
    rng = built.nextSeed;
  } else if (p.villainId === 'tamatoa') {
    const built = buildTamatoaMauiDeck(uid, rng);
    p.mauiDeck = built.deck;
    p.mauiDiscard = [];
    uid = built.nextUid;
    rng = built.nextSeed;
  } else if (p.villainId === 'prince_hans') {
    // Setup: 1 Frozen Ring on each of the 4 locations
    p.phBoardFrozen = false;
    p.phFrozenRings = p.locations.map((loc, li) => ({
      locationIndex: li,
      actionId: loc.actions[0].id,
    }));
    p.phRemovedAnna = false;
    p.phRemovedElsa = false;
  } else if (p.villainId === 'ernesto_de_la_cruz') {
    // 5 face-up (Rivera), top-right corner index 2 face-down (Hector)
    p.edPhotoGrid = [true, true, false, true, true, true];
  } else if (p.villainId === 'sanderson_sisters') {
    p.ssCauldronActive = false;
    p.ssRecipeStep = 0;
    p.ssPowerSpentThisTurn = 0;
    p.ssActivatesThisTurn = 0;
    p.ssDaylightSavingsActive = false;
  } else if (p.villainId === 'king_candy') {
    p.kcTrackPos = 0;
    p.kcRacerPos = null;
  } else if (p.villainId === 'torta_evil_twin') {
    p.tetSweetHeroesVanquished = 0;
    p.tetCannotPlayAlliesNextTurn = false;
    p.tetCannotPlayAlliesThisTurn = false;
  }

  return { player: p, nextUid: uid, nextSeed: rng };
}

/** 2. Objective progress for all new villains */
export function getNewVillainObjectiveProgress(player: PlayerState): ObjectiveProgress | null {
  switch (player.villainId) {
    case 'shere_khan':
      return getSkObjectiveProgress(player);
    case 'davy_jones':
      return getDjObjectiveProgress(player);
    case 'tamatoa':
      return getTamatoaObjectiveProgress(player);
    case 'prince_hans':
      return getPhObjectiveProgress(player);
    case 'ernesto_de_la_cruz':
      return getEdObjectiveProgress(player);
    case 'sanderson_sisters':
      return getSsObjectiveProgress(player);
    case 'king_candy':
      return getKcObjectiveProgress(player);
    case 'torta_evil_twin':
      return getTetObjectiveProgress(player);
    default:
      return null;
  }
}

/** 3. Extra location actions granted by items/allies of the 7 new villains */
export function getNewVillainExtraActions(location: LocationState): ActionSlot[] {
  const extra: ActionSlot[] = [];
  for (const ally of location.allies) {
    if (ally.defId === 'dj_clanker') {
      extra.push({ id: `dj_clanker_vanq_${ally.uid}`, type: 'vanquish', position: 'bottom' });
    } else if (ally.defId === 'ss_ice') {
      extra.push({ id: `ss_ice_act_${ally.uid}`, type: 'activate', position: 'bottom' });
    } else if (ally.defId === 'ss_jay') {
      extra.push({ id: `ss_jay_move_${ally.uid}`, type: 'move_item_ally', position: 'bottom' });
    }
  }
  for (const item of location.items) {
    if (item.defId === 'ed_ernestos_guitar') {
      extra.push({
        id: `ed_guitar_pow_${item.uid}`,
        type: 'gain_power',
        amount: 2,
        position: 'bottom',
      });
    } else if (item.defId === 'tet_mass_production') {
      extra.push({
        id: `item_action_tet_mass_prod_${item.uid}`,
        type: 'play_card',
        position: 'bottom',
      });
    }
  }
  return extra;
}

/** 4. Does a location have a Fate Item that covers top actions like a Hero? */
export function hasNewVillainFateItemCoveringTop(loc: LocationState): boolean {
  return hasTamatoaSomethingShinyAtLocation(loc) || hasSsHallowedGroundAtLocation(loc);
}

/** 5. Additional slot-level blocking rules (Fire tokens, Elsa rings, Jack Sparrow, Hallowed Ground) */
export function isNewVillainSlotBlocked(
  player: PlayerState,
  locIdx: number,
  slot: ActionSlot
): boolean {
  if (isSkActionBlocked(player, locIdx, slot)) return true;
  if (isDjVanquishBlockedByJack(player, locIdx, slot)) return true;
  if (isPhSlotBlockedByElsa(player, locIdx, slot)) return true;
  if (isSsSlotBlocked(player, locIdx, slot)) return true;
  return false;
}

/** 6. Target eligibility for Vanquish */
export function canNewVillainTargetHero(player: PlayerState, hero: FateCardInstance): boolean {
  if (player.villainId === 'tamatoa') {
    const loc = player.locations.find((l) => l.heroes.some((h) => h.uid === hero.uid));
    if (loc && hasTamatoaSomethingShinyAtLocation(loc)) return false;
  }
  if (!canPhTargetHero(player, hero)) return false;
  if (!canSsTargetHero(player, hero)) return false;
  if (!canTetTargetHero(player, hero)) return false;
  return true;
}

/** 7. Ally eligibility filter for Vanquish (e.g. Music Box blocks The Kraken) */
export function canNewVillainUseAllyForHero(
  player: PlayerState,
  ally: CardInstance,
  hero: FateCardInstance
): boolean {
  if (player.villainId === 'davy_jones' && ally.defId === 'dj_the_kraken') {
    if (isDjKrakenBlockedForHero(player, hero.uid)) return false;
  }
  return true;
}

/** 8. Card cost modifiers */
export function getNewVillainCardCostMod(
  player: PlayerState,
  card: CardInstance
): number {
  let mod = 0;
  if (player.villainId === 'tamatoa' && player.tmActiveCostDiscount) {
    mod -= player.tmActiveCostDiscount;
  }
  if (player.villainId === 'sanderson_sisters' && card.type === 'effect' && player.ssWinifredDiscount) {
    mod -= player.ssWinifredDiscount;
  }
  if (player.villainId === 'king_candy' && hasKcCalhounInPlay(player)) {
    mod += 1;
  }
  return mod;
}

/** 9. Location play restriction (e.g., Davy Jones Treasure Chest / Panqueca block playing Allies) */
export function canNewVillainPlayCardAtLocation(
  player: PlayerState,
  card: CardInstance,
  locIdx: number
): boolean {
  if (player.villainId === 'davy_jones' && card.type === 'ally') {
    if (isDjLocationBlockedByTreasureChest(player, locIdx)) return false;
  }
  if (player.villainId === 'torta_evil_twin') {
    if (!canTetPlayCardAtLocation(player, card, locIdx)) return false;
  }
  return true;
}

/** 9b. Card playability restriction for new villains */
export function canNewVillainPlayCard(
  player: PlayerState,
  card: CardInstance
): { ok: boolean; reason?: string } {
  if (player.villainId === 'torta_evil_twin') {
    return canTetPlayCard(player, card);
  }
  return { ok: true };
}

/** 10. Dynamic Hero / Ally Strength modifiers */
export function getNewVillainHeroStrengthMod(
  location: LocationState,
  hero: FateCardInstance,
  player?: PlayerState
): number {
  let mod = 0;
  mod += getDjHeroStrengthMod(location, hero, player);
  mod += getTamatoaHeroStrengthMod(location);
  mod += getPhHeroStrengthMod(location, hero, player);
  mod += getEdHeroStrengthMod(hero, player);
  mod += getTetHeroStrengthMod(location, hero);
  return mod;
}

export function getNewVillainAllyStrengthMod(
  location: LocationState,
  ally: CardInstance,
  player?: PlayerState
): number {
  let mod = 0;
  mod += getSkAllyStrengthMod(ally);
  mod += getDjAllyStrengthMod(location, ally, player);
  mod += getPhAllyStrengthMod(location, ally, player);
  mod += getSsAllyStrengthMod(ally, player);
  mod += getTetAllyStrengthMod(location, ally);
  return mod;
}

/** 11. Villain start-of-turn hooks (before move phase) */
export function onNewVillainStartTurn(state: GameState, playerIndex: number): GameState {
  const p = state.players[playerIndex];
  if (!p || !isNewVillainId(p.villainId)) return state;
  if (p.villainId === 'tamatoa') {
    return onTamatoaStartTurn(state, playerIndex);
  }
  if (p.villainId === 'torta_evil_twin') {
    return onTetStartTurn(state, playerIndex);
  }
  return state;
}

/** 11b. Villain movement hooks (after arriving at destination) */
export function onNewVillainMove(
  state: GameState,
  playerIndex: number,
  toLocIdx: number
): GameState {
  let cur = state;
  const p = cur.players[playerIndex];
  if (p.villainId === 'prince_hans') {
    cur = onPhVillainMove(cur, playerIndex, toLocIdx);
  } else if (p.villainId === 'sanderson_sisters') {
    cur = onSsVillainMove(cur, playerIndex, toLocIdx);
  } else if (p.villainId === 'king_candy') {
    cur = onKcVillainMove(cur, playerIndex, toLocIdx);
  }
  return cur;
}

/** 12. End-of-turn cleanup & resets */
export function onNewVillainEndTurn(state: GameState, playerIndex: number): GameState {
  let cur = state;
  const p = cur.players[playerIndex];
  if (!isNewVillainId(p.villainId)) return cur;

  if (p.villainId === 'tamatoa') {
    cur = onTamatoaEndTurn(cur, playerIndex);
  } else if (p.villainId === 'shere_khan') {
    cur = nvReplacePlayer(cur, playerIndex, { ...p, usedKaasEyesThisTurn: false });
  } else if (p.villainId === 'davy_jones') {
    cur = nvReplacePlayer(cur, playerIndex, { ...p, usedDutchmanRemoteThisTurn: false });
  } else if (p.villainId === 'prince_hans') {
    cur = nvReplacePlayer(cur, playerIndex, {
      ...p,
      phAdjacentActionsThisTurn: false,
      phUsedAdjacentLocsThisTurn: [],
    });
  } else if (p.villainId === 'sanderson_sisters') {
    cur = nvReplacePlayer(cur, playerIndex, {
      ...p,
      ssPowerSpentThisTurn: 0,
      ssActivatesThisTurn: 0,
      ssWinifredDiscount: 0,
    });
  } else if (p.villainId === 'king_candy') {
    cur = nvReplacePlayer(cur, playerIndex, {
      ...p,
      kcTurboTasticThisTurn: false,
    });
  } else if (p.villainId === 'torta_evil_twin') {
    cur = onTetEndTurn(cur, playerIndex);
  }
  return cur;
}

/** 13. Pre-vanquish hook (Baloo shield) */
export function checkNewVillainBeforeVanquish(
  state: GameState,
  playerIndex: number,
  hero: FateCardInstance
): { intercepted: boolean; state: GameState } {
  return checkSkBalooIntercept(state, playerIndex, hero);
}

/** 14. Should an Ally be preserved instead of discarded during Vanquish? */
export function shouldPreserveAllyOnVanquish(
  player: PlayerState,
  ally: CardInstance,
  hero: FateCardInstance,
  locIdx: number,
  slotId?: string
): { preserve: boolean; buffStrength?: number; discardAttachedItem?: boolean } {
  // Shere Khan: Kaa discards an attached item instead of himself
  if (ally.defId === 'sk_kaa' && (ally.attachedItems?.length ?? 0) > 0) {
    return { preserve: true, discardAttachedItem: true };
  }
  // Davy Jones: The Kraken is not discarded when defeating a Hero with a revealed Treasure
  if (ally.defId === 'dj_the_kraken') {
    const t = getDjHeroTreasure(player, hero.uid);
    if (t?.state === 'on_hero_faceup') return { preserve: true };
  }
  // Sanderson Sisters: Share the Life Force preserves Witches if >1 Witch at location
  if (
    slotId === 'ss_share_the_life_force' &&
    isSandersonWitch(ally) &&
    player.locations[locIdx].allies.filter(isSandersonWitch).length > 1
  ) {
    return { preserve: true };
  }
  // King Candy: Candy Cy-Bug is not discarded, gains +1 Strength
  if (ally.defId === 'kc_candy_cy_bug') {
    return { preserve: true, buffStrength: 1 };
  }
  // King Candy: Can't Be Allowed to Race preserves all Allies used
  if (slotId === 'kc_cant_be_allowed_to_race') {
    return { preserve: true };
  }
  // Torta's Evil Twin: Force Field preserves Allies used in Vanquish at its location
  if (player.villainId === 'torta_evil_twin' && hasTetForceFieldAtLocation(player, locIdx)) {
    return { preserve: true };
  }
  return { preserve: false };
}

/** 15. Post-hero-defeated hook for all 7 new villains */
export function onNewVillainHeroDefeated(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  hero: FateCardInstance,
  discardedAllies: CardInstance[]
): GameState {
  let cur = state;
  const p = cur.players[playerIndex];
  if (!isNewVillainId(p.villainId)) return cur;

  if (p.villainId === 'shere_khan') {
    cur = onSkHeroDefeated(cur, playerIndex, hero);
  } else if (p.villainId === 'davy_jones') {
    cur = onDjHeroDefeated(cur, playerIndex, locIdx, hero);
    if (cur.status !== 'gameover' && discardedAllies.some((a) => a.defId === 'dj_hadras')) {
      cur = onDjHadrasDiscarded(cur, playerIndex);
    }
    const maccus = discardedAllies.find((a) => a.defId === 'dj_first_mate_maccus');
    if (cur.status !== 'gameover' && maccus) {
      cur = onDjMaccusUsedInVanquish(cur, playerIndex, locIdx, maccus);
    }
  } else if (p.villainId === 'tamatoa') {
    cur = onTamatoaHeroDefeated(cur, playerIndex, locIdx, hero, discardedAllies);
  } else if (p.villainId === 'prince_hans') {
    cur = onPhHeroDefeated(cur, playerIndex, locIdx, hero);
  } else if (p.villainId === 'ernesto_de_la_cruz') {
    cur = onEdHeroDefeated(cur, playerIndex);
  } else if (p.villainId === 'sanderson_sisters') {
    cur = onSsHeroDefeated(cur, playerIndex, hero);
  } else if (p.villainId === 'king_candy') {
    cur = onKcHeroDefeated(cur, playerIndex, locIdx, hero);
  } else if (p.villainId === 'torta_evil_twin') {
    cur = onTetHeroDefeated(cur, playerIndex, locIdx, hero, discardedAllies);
  }
  return cur;
}

/** 16. Card play hook for all new villains */
export function onNewVillainPlayCard(
  state: GameState,
  playerIndex: number,
  card: CardInstance,
  costPaid: number,
  locIdx?: number
): GameState | null {
  const p = state.players[playerIndex];
  if (!isNewVillainId(p.villainId)) return null;

  switch (p.villainId) {
    case 'shere_khan':
      return handleSkPlayCard(state, playerIndex, card);
    case 'davy_jones':
      return handleDjPlayCard(state, playerIndex, card, locIdx);
    case 'tamatoa':
      return handleTamatoaPlayCard(state, playerIndex, card, locIdx);
    case 'prince_hans':
      return handlePhPlayCard(state, playerIndex, card);
    case 'ernesto_de_la_cruz':
      return handleEdPlayCard(state, playerIndex, card, locIdx);
    case 'sanderson_sisters':
      return handleSsPlayCard(state, playerIndex, card, costPaid);
    case 'king_candy':
      return handleKcPlayCard(state, playerIndex, card, locIdx);
    case 'torta_evil_twin':
      return handleTetPlayCard(state, playerIndex, card, locIdx);
    default:
      return null;
  }
}

/** 17. Activate card hook */
export function onNewVillainActivateCard(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  card: CardInstance
): GameState | null {
  const p = state.players[playerIndex];
  if (p.villainId === 'shere_khan') return handleSkActivateCard(state, playerIndex, locIdx, card);
  if (p.villainId === 'sanderson_sisters') return handleSsActivateCard(state, playerIndex, locIdx, card);
  return null;
}

/** 18. Fate card hook (+ Tamatoa Maui's Hook passive +2 Power on Fate) */
export function onNewVillainFateTargeted(
  state: GameState,
  targetIndex: number
): GameState {
  const target = state.players[targetIndex];
  if (target.villainId === 'tamatoa' && hasTamatoaUnattachedHook(target)) {
    return nvLog(
      nvReplacePlayer(state, targetIndex, { ...target, power: target.power + 2 }),
      targetIndex,
      'Anzuelo de Maui (sin adjuntar): Tamatoa gana 2 de Poder al recibir Destino.',
      'action'
    );
  }
  return state;
}

export function onNewVillainFateCard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  card: FateCardInstance,
  locIdx?: number
): GameState | null {
  const target = state.players[targetIndex];
  if (!isNewVillainId(target.villainId)) return null;

  switch (target.villainId) {
    case 'shere_khan':
      return handleSkFateCard(state, actorIndex, targetIndex, card, locIdx);
    case 'davy_jones':
      return handleDjFateCard(state, actorIndex, targetIndex, card, locIdx);
    case 'tamatoa':
      return handleTamatoaFateCard(state, actorIndex, targetIndex, card, locIdx);
    case 'prince_hans':
      return handlePhFateCard(state, actorIndex, targetIndex, card);
    case 'ernesto_de_la_cruz':
      return handleEdFateCard(state, actorIndex, targetIndex, card, locIdx);
    case 'sanderson_sisters':
      return handleSsFateCard(state, actorIndex, targetIndex, card, locIdx);
    case 'king_candy':
      return handleKcFateCard(state, actorIndex, targetIndex, card);
    case 'torta_evil_twin':
      return handleTetFateCard(state, actorIndex, targetIndex, card, locIdx);
    default:
      return null;
  }
}

/** 19. Move Hero / Move Ally hooks */
export function onNewVillainHeroMoved(
  state: GameState,
  playerIndex: number,
  hero: FateCardInstance,
  toLocIdx: number
): GameState {
  const p = state.players[playerIndex];
  if (p.villainId === 'ernesto_de_la_cruz') {
    return onEdHeroMoved(state, playerIndex, hero, toLocIdx);
  }
  if (p.villainId === 'sanderson_sisters') {
    return evaluateSsRecipeProgress(state, playerIndex);
  }
  return state;
}

export function onNewVillainAllyOrItemMoved(
  state: GameState,
  playerIndex: number,
  card: CardInstance,
  toLocIdx: number
): GameState {
  const p = state.players[playerIndex];
  if (p.villainId === 'sanderson_sisters') {
    return onSsAllyMoved(state, playerIndex, card, toLocIdx);
  }
  if (p.villainId === 'king_candy' && card.type === 'ally') {
    return onKcAllyPlayedOrMoved(state, playerIndex, card);
  }
  if (p.villainId === 'davy_jones' && card.defId === 'dj_bootstrap_bill') {
    return handleDjPlayCard(state, playerIndex, card, toLocIdx) ?? state;
  }
  if (p.villainId === 'tamatoa') {
    return checkTamatoaInstantWin(state, playerIndex);
  }
  if (p.villainId === 'torta_evil_twin') {
    return checkTetInstantWin(state, playerIndex);
  }
  return state;
}

/** 20. Unified resolver for `pending.type === 'villain_choice'` */
export function resolveNewVillainChoice(state: GameState, optionId: string): GameState {
  if (!state.pending || state.pending.type !== 'villain_choice') return state;
  const { handlerKey, context, resumePending } = state.pending;

  const result =
    resolveNewVillainConditionChoice(state, handlerKey, optionId, context) ??
    resolveSkChoice(state, handlerKey, optionId, context) ??
    resolveDjChoice(state, handlerKey, optionId, context) ??
    resolveTamatoaChoice(state, handlerKey, optionId, context) ??
    resolvePhChoice(state, handlerKey, optionId, context) ??
    resolveEdChoice(state, handlerKey, optionId, context) ??
    resolveSsChoice(state, handlerKey, optionId, context) ??
    resolveKcChoice(state, handlerKey, optionId, context) ??
    resolveTetChoice(state, handlerKey, optionId, context) ??
    { ...state, pending: null };

  if (!result.pending && resumePending && result.status === 'playing') {
    return { ...result, pending: resumePending };
  }
  return result;
}

/** 21. Smart AI option selector for `pending.type === 'villain_choice'` */
export function pickAiNewVillainChoice(
  pending: Extract<PendingInteraction, { type: 'villain_choice' }>
): string {
  const enabled = pending.options.filter((o) => !o.disabled);
  if (enabled.length === 0) return '__skip__';

  // Smart preferences by handlerKey
  if (pending.handlerKey === 'ed_flip_single_photo') {
    const faceUp = enabled.find((o) => o.badge === 'ARRIBA');
    if (faceUp) return faceUp.id;
  }
  if (pending.handlerKey === 'tm_not_exactly_maui_choice') {
    // Discard negative Maui cards like Maui Cerdo / Maui Tiburón if possible
    return enabled[enabled.length - 1].id;
  }
  if (pending.handlerKey === 'ph_i_love_crazy_exec') {
    const rings = enabled.find((o) => o.id === 'rings2');
    if (rings) return rings.id;
  }
  if (pending.handlerKey === 'kc_pay_to_race_exec') {
    // Pay maximum available to advance fastest
    return enabled[enabled.length - 1].id;
  }
  if (pending.handlerKey === 'tet_its_a_trap_place_robot') {
    const laura = enabled.find((o) => o.id === '0');
    if (laura) return laura.id;
  }
  return enabled[0].id;
}

export function checkNewVillainAllInstantWins(state: GameState, playerIndex: number): GameState {
  const p = state.players[playerIndex];
  if (p.villainId === 'ernesto_de_la_cruz') return checkEdInstantWin(state, playerIndex);
  if (p.villainId === 'tamatoa') return checkTamatoaInstantWin(state, playerIndex);
  if (p.villainId === 'torta_evil_twin') return checkTetInstantWin(state, playerIndex);
  return state;
}

export function checkNewVillainKaasEyes(player: PlayerState): boolean {
  return hasSkKaasEyesAtCurrentLocation(player);
}

export function getNewVillainVanquishBonus(
  player: PlayerState,
  locationIndex: number,
  selectedAllies: Array<{ locIdx: number; ally: CardInstance }>
): number {
  if (player.villainId === 'torta_evil_twin') {
    return getTetVanquishStrengthBonus(locationIndex, selectedAllies);
  }
  return 0;
}
