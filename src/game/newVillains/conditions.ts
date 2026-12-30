import { pluralize } from '../spanish';
import type {
  CardInstance,
  FateCardInstance,
  GameState,
  PendingInteraction,
  PlayerState,
} from '../types';
import {
  isNewVillainId,
  nvDrawVillainCards,
  nvLog,
  nvMakeChoice,
  nvReplacePlayer,
  nvShuffle,
  nvUpdateLocation,
} from './helpers';
import { getDjHeroTreasure, placeDjSupplyTreasureOnHero } from './davyJones';
import { advanceKcTrack } from './kingCandy';
import { addPhFrozenRings, hasPhRingOnSlot } from './princeHans';
import { onSsAllyMoved } from './sandersonSisters';
import { PH_FROZEN_LOCATION_ACTIONS } from './helpers';

export type NewVillainConditionKind =
  | 'dj_ill_take_that_as_a_no'
  | 'dj_theyre_here'
  | 'dj_wyvern_speaks'
  | 'ed_amazing_fans'
  | 'ed_most_beloved_musician'
  | 'kc_out_of_order'
  | 'kc_most_powerful_virus'
  | 'ph_dont_feel'
  | 'ph_finish_sandwiches'
  | 'ss_just_a_bunch_of_hocus_pocus'
  | 'ss_were_young_well_younger'
  | 'sk_how_interesting'
  | 'sk_trust_in_me'
  | 'tm_fish_are_dumb'
  | 'tm_not_so_tough';

export const NEW_VILLAIN_CONDITION_SET: ReadonlySet<string> = new Set<NewVillainConditionKind>([
  'dj_ill_take_that_as_a_no',
  'dj_theyre_here',
  'dj_wyvern_speaks',
  'ed_amazing_fans',
  'ed_most_beloved_musician',
  'kc_out_of_order',
  'kc_most_powerful_virus',
  'ph_dont_feel',
  'ph_finish_sandwiches',
  'ss_just_a_bunch_of_hocus_pocus',
  'ss_were_young_well_younger',
  'sk_how_interesting',
  'sk_trust_in_me',
  'tm_fish_are_dumb',
  'tm_not_so_tough',
]);

export function isNewVillainConditionKind(kind: string): kind is NewVillainConditionKind {
  return NEW_VILLAIN_CONDITION_SET.has(kind);
}

export const NEW_VILLAIN_CONDITION_PROMPT_DESC: Record<NewVillainConditionKind, string> = {
  dj_ill_take_that_as_a_no:
    'Tu oponente derrotó un Héroe con Fuerza 3 o más. Puedes jugar Me Lo Tomaré Como un «No» para recuperar 2 cartas de tu descarte a tu mano.',
  dj_theyre_here:
    'Tu oponente descartó 2 o más cartas. Puedes jugar Están Aquí para colocar una ficha de Tesoro boca abajo sobre un Héroe que no tenga ninguna.',
  dj_wyvern_speaks:
    'Tu oponente jugó un Aliado. Puedes jugar Wyvern Habla para robar 3 cartas y luego descartar 2 de tu mano.',
  ed_amazing_fans:
    'Tu oponente tiene un Aliado en su locación actual. Puedes jugar De Mis Increíbles Fans para robar 2 cartas de Villano.',
  ed_most_beloved_musician:
    'Tu oponente realizó una acción de Jugar una Carta. Puedes jugar El Músico Más Querido para ganar Poder igual al coste de esa carta.',
  kc_out_of_order:
    'Tu oponente ganó 2 o más de Poder en su turno. Puedes jugar Fuera de Servicio para recuperar cualquier carta de tu descarte a tu mano.',
  kc_most_powerful_virus:
    'Tu oponente movió un Aliado u Objeto en su turno. Puedes jugar El Virus Más Poderoso del Arcade para avanzar 2 casillas de acción.',
  ph_dont_feel:
    'Tu oponente tiene un Aliado en su locación actual. Puedes jugar No Sientas para colocar hasta 2 fichas de Anillo Helado en cualquier acción.',
  ph_finish_sandwiches:
    'Tu oponente ganó Poder. Puedes jugar Terminar los Sándwiches del Otro para descartar cartas igual al Poder ganado y robar hasta tener 4 cartas.',
  ss_just_a_bunch_of_hocus_pocus:
    'Tu oponente realizó una acción de Vencer. Puedes jugar Solo un Montón de Abracadabra para ganar Poder igual a las fichas en tu Caldero de las Brujas.',
  ss_were_young_well_younger:
    'Tu oponente realizó 3 o más acciones en su turno. Puedes jugar Somos Jóvenes... Bueno, Más Jóvenes para mover un Aliado o Bruja a una nueva locación.',
  sk_how_interesting:
    'Tu oponente realizó una acción de Jugar una Carta. Puedes jugar Qué Interesante... Qué Delicioso para ganar 1 Poder, robar 1 carta y/o mover una ficha de Fuego.',
  sk_trust_in_me:
    'Tu oponente realizó 3 o más acciones en su turno. Puedes jugar Confía en Mí para elegir hasta 3 cartas de tu descarte y barajarlas en tu mazo.',
  tm_fish_are_dumb:
    'Tu oponente realizó 2 o menos acciones en su turno. Puedes jugar Los Peces Son Tontos para ganar 3 de Poder.',
  tm_not_so_tough:
    'Tu oponente jugó un Aliado con Fuerza 3 o menos. Puedes jugar No Tan Rudo para que en tu próximo turno todas las cartas que juegues cuesten 1 menos de Poder.',
};

function consumeConditionCard(
  state: GameState,
  playerIndex: number,
  cardUid: string
): { state: GameState; card: CardInstance | null } {
  const opp = state.players[playerIndex];
  const card = opp.hand.find((c) => c.uid === cardUid) ?? null;
  if (!card) return { state, card: null };
  const updatedOpp: PlayerState = {
    ...opp,
    hand: opp.hand.filter((c) => c.uid !== cardUid),
    villainDiscard: [...opp.villainDiscard, card],
  };
  const cardsPlayed = [...state.stats.cardsPlayed];
  cardsPlayed[playerIndex] = (cardsPlayed[playerIndex] ?? 0) + 1;
  return {
    state: nvReplacePlayer(
      { ...state, pending: null, stats: { ...state.stats, cardsPlayed } },
      playerIndex,
      updatedOpp
    ),
    card,
  };
}

function getEligibleDjHeroesWithoutTreasure(player: PlayerState): Array<{ locIdx: number; hero: FateCardInstance }> {
  const out: Array<{ locIdx: number; hero: FateCardInstance }> = [];
  player.locations.forEach((l, li) => {
    l.heroes.forEach((h) => {
      if (!getDjHeroTreasure(player, h.uid)) out.push({ locIdx: li, hero: h });
    });
  });
  return out;
}

function getUnringedPhSlots(player: PlayerState): Array<{ locIdx: number; actionId: string; label: string; sublabel: string }> {
  const out: Array<{ locIdx: number; actionId: string; label: string; sublabel: string }> = [];
  player.locations.forEach((l, li) => {
    l.actions.forEach((a) => {
      if (!hasPhRingOnSlot(player, li, a.id)) {
        out.push({
          locIdx: li,
          actionId: a.id,
          label: `${l.name} — ${a.type}${a.amount ? ` +${a.amount}` : ''}`,
          sublabel: a.position === 'top' ? 'Acción superior' : 'Acción inferior',
        });
      }
    });
  });
  return out;
}

function placeSinglePhRing(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  actionId: string
): GameState {
  const player = state.players[playerIndex];
  const rings = [...(player.phFrozenRings ?? [])];
  if (rings.some((r) => r.locationIndex === locIdx && r.actionId === actionId)) {
    return state;
  }
  rings.push({ locationIndex: locIdx, actionId });
  let nextP: PlayerState = { ...player, phFrozenRings: rings };
  let nextState = nvLog(
    nvReplacePlayer(state, playerIndex, nextP),
    playerIndex,
    `Anillo Helado colocado en ${player.locations[locIdx]?.name ?? 'locación'} (${rings.length}/16).`,
    'action'
  );
  if (!nextP.phBoardFrozen && rings.length >= 16) {
    const flippedLocations = nextP.locations.map((loc, idx) => ({
      ...loc,
      actions: PH_FROZEN_LOCATION_ACTIONS[idx] ?? loc.actions,
    }));
    const resetRings: Array<{ locationIndex: number; actionId: string }> = [];
    flippedLocations.forEach((loc, li) => {
      loc.actions.slice(0, 2).forEach((act) => {
        resetRings.push({ locationIndex: li, actionId: act.id });
      });
    });
    nextState = nvLog(
      nvReplacePlayer(nextState, playerIndex, {
        ...nextP,
        phBoardFrozen: true,
        locations: flippedLocations,
        phFrozenRings: resetRings,
      }),
      playerIndex,
      '¡El Reino del Príncipe Hans se voltea al lado CONGELADO!',
      'system'
    );
  }
  return nextState;
}

export interface NewVillainConditionTriggerParams {
  defeatedHeroStrength?: number;
  powerGainedThisStep?: number;
  cardsDiscardedThisStep?: number;
  playedCardCost?: number;
  tookPlayCardAction?: boolean;
  playedAllyStrength?: number;
  tookVanquishAction?: boolean;
}

/**
 * Checks all turn-action Conditions for the 7 new villains during an opponent's turn.
 * Called from `checkSingleOpponentConditionTriggers` in `engine.ts`.
 */
export function checkNewVillainOpponentConditions(
  state: GameState,
  activeIdx: number,
  oppIdx: number,
  params: NewVillainConditionTriggerParams
): GameState {
  const active = state.players[activeIdx];
  const opp = state.players[oppIdx];
  if (!isNewVillainId(opp.villainId)) return state;
  const declined = state.declinedConditionUidsThisTurn ?? [];
  const findCond = (effectKey: NewVillainConditionKind) =>
    opp.hand.find((c) => (c.effectKey === effectKey || c.defId === effectKey) && !declined.includes(c.uid));

  const activeLocHasAlly =
    active.currentLocation >= 0 &&
    (active.locations[active.currentLocation]?.allies.filter((a) => !a.isWicket).length ?? 0) > 0;

  // 1. Davy Jones — dj_ill_take_that_as_a_no (rival defeats Hero with Strength 3+ -> recover 2 from discard)
  if (
    opp.villainId === 'davy_jones' &&
    params.defeatedHeroStrength !== undefined &&
    params.defeatedHeroStrength >= 3 &&
    opp.villainDiscard.length > 0
  ) {
    const cond = findCond('dj_ill_take_that_as_a_no');
    if (cond) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const curP = consumed.state.players[oppIdx];
        // Pick up to 2 cards excluding the just-discarded condition itself
        const pool = curP.villainDiscard.filter((c) => c.uid !== cond.uid);
        const picks = pool.slice(-2);
        const pickIds = new Set(picks.map((c) => c.uid));
        const nextP: PlayerState = {
          ...curP,
          hand: [...curP.hand, ...picks],
          villainDiscard: curP.villainDiscard.filter((c) => !pickIds.has(c.uid)),
        };
        return nvLog(
          nvReplacePlayer(consumed.state, oppIdx, nextP),
          oppIdx,
          `¡Condición Me Lo Tomaré Como un «No»! ${opp.name} recupera ${picks.map((c) => c.name).join(' y ')} a su mano.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'dj_ill_take_that_as_a_no',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 2. Davy Jones — dj_theyre_here (rival discards 2+ cards -> place face-down Treasure on Hero without one)
  if (
    opp.villainId === 'davy_jones' &&
    (params.cardsDiscardedThisStep ?? 0) >= 2 &&
    (opp.djTreasures ?? []).some((t) => t.state === 'supply')
  ) {
    const eligibleHeroes = getEligibleDjHeroesWithoutTreasure(opp);
    const cond = findCond('dj_theyre_here');
    if (cond && eligibleHeroes.length > 0) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const targetHero = eligibleHeroes.sort(
          (a, b) => (a.hero.strength ?? 1) - (b.hero.strength ?? 1)
        )[0].hero;
        return nvLog(
          placeDjSupplyTreasureOnHero(consumed.state, oppIdx, targetHero.uid),
          oppIdx,
          `¡Condición Están Aquí! ${opp.name} coloca una ficha de Tesoro boca abajo sobre ${targetHero.name}.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'dj_theyre_here',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 3. Davy Jones — dj_wyvern_speaks (rival plays an Ally -> draw 3, discard 2)
  if (opp.villainId === 'davy_jones' && params.playedAllyStrength !== undefined) {
    const cond = findCond('dj_wyvern_speaks');
    if (cond) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const dr = nvDrawVillainCards(consumed.state.players[oppIdx], 3, consumed.state.rngSeed);
        const toDrop = dr.player.hand.slice(0, Math.min(2, dr.player.hand.length));
        const dropIds = new Set(toDrop.map((c) => c.uid));
        const nextP: PlayerState = {
          ...dr.player,
          hand: dr.player.hand.filter((c) => !dropIds.has(c.uid)),
          villainDiscard: [...dr.player.villainDiscard, ...toDrop],
        };
        return nvLog(
          nvReplacePlayer({ ...consumed.state, rngSeed: dr.nextSeed }, oppIdx, nextP),
          oppIdx,
          `¡Condición Wyvern Habla! ${opp.name} roba ${dr.drawn.length} cartas y descarta ${toDrop.length}.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'dj_wyvern_speaks',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 4. Ernesto de la Cruz — ed_amazing_fans (rival has Ally at current location -> draw 2)
  if (opp.villainId === 'ernesto_de_la_cruz' && activeLocHasAlly) {
    const cond = findCond('ed_amazing_fans');
    if (cond) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const dr = nvDrawVillainCards(consumed.state.players[oppIdx], 2, consumed.state.rngSeed);
        return nvLog(
          nvReplacePlayer({ ...consumed.state, rngSeed: dr.nextSeed }, oppIdx, dr.player),
          oppIdx,
          `¡Condición De Mis Increíbles Fans! ${opp.name} roba ${dr.drawn.length} cartas.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'ed_amazing_fans',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 5. Ernesto de la Cruz — ed_most_beloved_musician (rival Play a Card -> gain Power equal to cost)
  if (
    opp.villainId === 'ernesto_de_la_cruz' &&
    (Boolean(params.tookPlayCardAction) || params.playedCardCost !== undefined) &&
    (params.playedCardCost ?? 0) > 0
  ) {
    const cond = findCond('ed_most_beloved_musician');
    if (cond) {
      const gain = params.playedCardCost ?? 0;
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const curP = consumed.state.players[oppIdx];
        const powerGained = [...consumed.state.stats.powerGained];
        powerGained[oppIdx] = (powerGained[oppIdx] ?? 0) + gain;
        return nvLog(
          nvReplacePlayer(
            { ...consumed.state, stats: { ...consumed.state.stats, powerGained } },
            oppIdx,
            { ...curP, power: curP.power + gain }
          ),
          oppIdx,
          `¡Condición El Músico Más Querido! ${opp.name} gana +${gain} de Poder.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'ed_most_beloved_musician',
          playedCardCost: gain,
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 6. King Candy — kc_out_of_order (rival gains 2+ Power -> recover any card from discard)
  if (
    opp.villainId === 'king_candy' &&
    (params.powerGainedThisStep ?? 0) >= 2 &&
    opp.villainDiscard.length > 0
  ) {
    const cond = findCond('kc_out_of_order');
    if (cond) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const curP = consumed.state.players[oppIdx];
        const pool = curP.villainDiscard.filter((c) => c.uid !== cond.uid);
        const pick =
          pool.find((c) => c.defId === 'kc_glitch' || c.defId === 'kc_pay_to_race') ??
          pool[pool.length - 1];
        if (pick) {
          const nextP: PlayerState = {
            ...curP,
            hand: [...curP.hand, pick],
            villainDiscard: curP.villainDiscard.filter((c) => c.uid !== pick.uid),
          };
          return nvLog(
            nvReplacePlayer(consumed.state, oppIdx, nextP),
            oppIdx,
            `¡Condición Fuera de Servicio! ${opp.name} recupera ${pick.name} de su descarte.`,
            'action'
          );
        }
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'kc_out_of_order',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 7. Prince Hans — ph_dont_feel (rival has Ally at current location -> place up to 2 Frozen Rings)
  if (opp.villainId === 'prince_hans' && activeLocHasAlly) {
    const cond = findCond('ph_dont_feel');
    const unringed = getUnringedPhSlots(opp);
    if (cond && unringed.length > 0) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        return nvLog(
          addPhFrozenRings(consumed.state, oppIdx, 2),
          oppIdx,
          `¡Condición No Sientas! ${opp.name} coloca hasta 2 fichas de Anillo Helado.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'ph_dont_feel',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 8. Prince Hans — ph_finish_sandwiches (rival gained Power -> discard equal to Power gained & draw up to 4)
  if (opp.villainId === 'prince_hans' && (params.powerGainedThisStep ?? 0) >= 1) {
    const cond = findCond('ph_finish_sandwiches');
    if (cond) {
      const gained = params.powerGainedThisStep ?? 1;
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const curP = consumed.state.players[oppIdx];
        const dropCount = Math.min(gained, curP.hand.length);
        const toDrop = curP.hand.slice(0, dropCount);
        const dropIds = new Set(toDrop.map((c) => c.uid));
        const afterDrop: PlayerState = {
          ...curP,
          hand: curP.hand.filter((c) => !dropIds.has(c.uid)),
          villainDiscard: [...curP.villainDiscard, ...toDrop],
        };
        const need = Math.max(0, 4 - afterDrop.hand.length);
        const dr = nvDrawVillainCards(afterDrop, need, consumed.state.rngSeed);
        return nvLog(
          nvReplacePlayer({ ...consumed.state, rngSeed: dr.nextSeed }, oppIdx, dr.player),
          oppIdx,
          `¡Condición Terminar los Sándwiches del Otro! ${opp.name} descarta ${pluralize(dropCount, 'carta', 'cartas')} y roba hasta 4.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'ph_finish_sandwiches',
          powerGainedAmount: gained,
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 9. Sanderson Sisters — ss_just_a_bunch_of_hocus_pocus (rival Vanquish -> gain Power = cauldron tokens)
  if (
    opp.villainId === 'sanderson_sisters' &&
    (Boolean(params.tookVanquishAction) || params.defeatedHeroStrength !== undefined) &&
    (opp.ssRecipeStep ?? 0) > 0
  ) {
    const cond = findCond('ss_just_a_bunch_of_hocus_pocus');
    if (cond) {
      const gain = opp.ssRecipeStep ?? 0;
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const curP = consumed.state.players[oppIdx];
        const powerGained = [...consumed.state.stats.powerGained];
        powerGained[oppIdx] = (powerGained[oppIdx] ?? 0) + gain;
        return nvLog(
          nvReplacePlayer(
            { ...consumed.state, stats: { ...consumed.state.stats, powerGained } },
            oppIdx,
            { ...curP, power: curP.power + gain }
          ),
          oppIdx,
          `¡Condición Solo un Montón de Abracadabra! ${opp.name} gana +${gain} de Poder por las fichas del Caldero.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'ss_just_a_bunch_of_hocus_pocus',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 10. Sanderson Sisters — ss_were_young_well_younger (rival took 3+ actions -> move Ally/Witch to new loc)
  if (
    opp.villainId === 'sanderson_sisters' &&
    (active.actionsTakenThisTurn ?? 0) >= 3 &&
    opp.locations.some((l) => l.allies.length > 0)
  ) {
    const cond = findCond('ss_were_young_well_younger');
    if (cond) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const curP = consumed.state.players[oppIdx];
        const fromIdx = curP.locations.findIndex((l) => l.allies.length > 0);
        const toIdx =
          curP.locations.findIndex((l, i) => i !== fromIdx && l.allies.length === 0) >= 0
            ? curP.locations.findIndex((l, i) => i !== fromIdx && l.allies.length === 0)
            : (fromIdx + 1) % curP.locations.length;
        const ally = curP.locations[fromIdx].allies[0];
        let nextP = nvUpdateLocation(curP, fromIdx, (l) => ({
          ...l,
          allies: l.allies.filter((a) => a.uid !== ally.uid),
        }));
        nextP = nvUpdateLocation(nextP, toIdx, (l) => ({
          ...l,
          allies: [...l.allies, ally],
        }));
        const logged = nvLog(
          nvReplacePlayer(consumed.state, oppIdx, nextP),
          oppIdx,
          `¡Condición Somos Jóvenes... Bueno, Más Jóvenes! ${opp.name} mueve a ${ally.name} a ${nextP.locations[toIdx].name}.`,
          'action'
        );
        return onSsAllyMoved(logged, oppIdx, ally, toIdx);
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'ss_were_young_well_younger',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 11. Shere Khan — sk_how_interesting (rival Play a Card -> gain 1 Power, draw 1 card, and/or move 1 Fire token)
  if (
    opp.villainId === 'shere_khan' &&
    (Boolean(params.tookPlayCardAction) || params.playedCardCost !== undefined)
  ) {
    const cond = findCond('sk_how_interesting');
    if (cond) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        let curP = consumed.state.players[oppIdx];
        curP = { ...curP, power: curP.power + 1 };
        const dr = nvDrawVillainCards(curP, 1, consumed.state.rngSeed);
        curP = dr.player;
        const powerGained = [...consumed.state.stats.powerGained];
        powerGained[oppIdx] = (powerGained[oppIdx] ?? 0) + 1;
        // Move a fire token to a less-important slot if any fire exists
        let fireMsg = '';
        const fires = [...(curP.skFireTokens ?? [])];
        if (fires.length > 0) {
          const targetFire = fires[0];
          const destLocIdx = (targetFire.locationIndex + 1) % curP.locations.length;
          const destSlot = curP.locations[destLocIdx].actions[0];
          if (destSlot) {
            fires[0] = { ...targetFire, locationIndex: destLocIdx, actionId: destSlot.id };
            curP = { ...curP, skFireTokens: fires };
            fireMsg = ` y mueve 1 Fuego a ${curP.locations[destLocIdx].name}`;
          }
        }
        return nvLog(
          nvReplacePlayer(
            { ...consumed.state, rngSeed: dr.nextSeed, stats: { ...consumed.state.stats, powerGained } },
            oppIdx,
            curP
          ),
          oppIdx,
          `¡Condición Qué Interesante... Qué Delicioso! ${opp.name} gana 1 Poder, roba 1 carta${fireMsg}.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'sk_how_interesting',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 12. Shere Khan — sk_trust_in_me (rival took 3+ actions -> shuffle up to 3 cards from discard into deck)
  if (
    opp.villainId === 'shere_khan' &&
    (active.actionsTakenThisTurn ?? 0) >= 3 &&
    opp.villainDiscard.length > 0
  ) {
    const cond = findCond('sk_trust_in_me');
    if (cond) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const curP = consumed.state.players[oppIdx];
        const pool = curP.villainDiscard.filter((c) => c.uid !== cond.uid);
        const picks = pool.slice(-3);
        const pickIds = new Set(picks.map((c) => c.uid));
        const sh = nvShuffle([...curP.villainDeck, ...picks], consumed.state.rngSeed);
        const nextP: PlayerState = {
          ...curP,
          villainDeck: sh.shuffled,
          villainDiscard: curP.villainDiscard.filter((c) => !pickIds.has(c.uid)),
        };
        return nvLog(
          nvReplacePlayer({ ...consumed.state, rngSeed: sh.nextSeed }, oppIdx, nextP),
          oppIdx,
          `¡Condición Confía en Mí! ${opp.name} baraja ${pluralize(picks.length, 'carta', 'cartas')} del descarte en su mazo.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'sk_trust_in_me',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  // 13. Tamatoa — tm_not_so_tough (rival plays Ally with Strength <= 3 -> -1 cost on next turn)
  if (
    opp.villainId === 'tamatoa' &&
    params.playedAllyStrength !== undefined &&
    params.playedAllyStrength <= 3
  ) {
    const cond = findCond('tm_not_so_tough');
    if (cond) {
      if (opp.isAi) {
        const consumed = consumeConditionCard(state, oppIdx, cond.uid);
        const curP = consumed.state.players[oppIdx];
        const nextP: PlayerState = {
          ...curP,
          tmNextTurnCostDiscount: (curP.tmNextTurnCostDiscount ?? 0) + 1,
        };
        return nvLog(
          nvReplacePlayer(consumed.state, oppIdx, nextP),
          oppIdx,
          `¡Condición No Tan Rudo! En el próximo turno de ${opp.name}, todas sus cartas costarán 1 menos de Poder.`,
          'action'
        );
      }
      return {
        ...state,
        pending: {
          type: 'condition_prompt',
          playerIndex: oppIdx,
          cardUid: cond.uid,
          conditionKind: 'tm_not_so_tough',
          resumePending: state.pending ?? null,
        },
      };
    }
  }

  return state;
}

/**
 * 14. King Candy — kc_most_powerful_virus (rival moves an Ally or Item -> advance 2 track spaces).
 * Called from `checkOpponentCruelCondition` in `engine.ts`.
 */
export function checkNewVillainMoveConditions(state: GameState, oppIdx: number): GameState {
  const opp = state.players[oppIdx];
  if (opp.villainId !== 'king_candy') return state;
  const declined = state.declinedConditionUidsThisTurn ?? [];
  const cond = opp.hand.find(
    (c) =>
      (c.effectKey === 'kc_most_powerful_virus' || c.defId === 'kc_most_powerful_virus') &&
      !declined.includes(c.uid)
  );
  if (!cond) return state;

  if (opp.isAi) {
    const consumed = consumeConditionCard(state, oppIdx, cond.uid);
    const logged = nvLog(
      consumed.state,
      oppIdx,
      `¡Condición El Virus Más Poderoso del Arcade! ${opp.name} avanza 2 casillas de acción.`,
      'action'
    );
    return advanceKcTrack(logged, oppIdx, 2);
  }

  return {
    ...state,
    pending: {
      type: 'condition_prompt',
      playerIndex: oppIdx,
      cardUid: cond.uid,
      conditionKind: 'kc_most_powerful_virus',
      resumePending: state.pending ?? null,
    },
  };
}

/**
 * 15. Tamatoa — tm_fish_are_dumb (rival took <= 2 actions on their turn -> gain 3 Power).
 * Called at the start of `endTurn` in `engine.ts`.
 */
export function checkNewVillainEndTurnConditions(state: GameState): GameState {
  if (state.status !== 'playing' || state.pending) return state;
  const activeIdx = state.activePlayerIndex;
  const active = state.players[activeIdx];
  if ((active.actionsTakenThisTurn ?? 0) > 2) return state;
  const declined = state.declinedConditionUidsThisTurn ?? [];

  for (let offset = 1; offset < state.players.length; offset++) {
    const oppIdx = (activeIdx + offset) % state.players.length;
    const opp = state.players[oppIdx];
    if (opp.villainId !== 'tamatoa') continue;
    const cond = opp.hand.find(
      (c) =>
        (c.effectKey === 'tm_fish_are_dumb' || c.defId === 'tm_fish_are_dumb') &&
        !declined.includes(c.uid)
    );
    if (!cond) continue;
    if (opp.isAi) {
      const consumed = consumeConditionCard(state, oppIdx, cond.uid);
      const curP = consumed.state.players[oppIdx];
      const powerGained = [...consumed.state.stats.powerGained];
      powerGained[oppIdx] = (powerGained[oppIdx] ?? 0) + 3;
      return nvLog(
        nvReplacePlayer(
          { ...consumed.state, stats: { ...consumed.state.stats, powerGained } },
          oppIdx,
          { ...curP, power: curP.power + 3 }
        ),
        oppIdx,
        `¡Condición Los Peces Son Tontos! Al realizar su rival ≤2 acciones, ${opp.name} gana +3 de Poder.`,
        'action'
      );
    }
    return {
      ...state,
      pending: {
        type: 'condition_prompt',
        playerIndex: oppIdx,
        cardUid: cond.uid,
        conditionKind: 'tm_fish_are_dumb',
        endTurnAfterCondition: true,
        resumePending: null,
      },
    };
  }
  return state;
}

/**
 * Resolves a human player accepting any of the 15 new-villain Condition prompts.
 */
export function resolveNewVillainConditionPrompt(state: GameState): GameState {
  if (!state.pending || state.pending.type !== 'condition_prompt') return state;
  const { playerIndex, cardUid, conditionKind, playedCardCost, powerGainedAmount, resumePending } =
    state.pending;
  if (!isNewVillainConditionKind(conditionKind)) return state;

  const consumed = consumeConditionCard(state, playerIndex, cardUid);
  if (!consumed.card) return { ...state, pending: resumePending ?? null };
  const base = consumed.state;
  const opp = base.players[playerIndex];

  switch (conditionKind) {
    case 'dj_ill_take_that_as_a_no': {
      const pool = opp.villainDiscard.filter((c) => c.uid !== cardUid);
      if (pool.length === 0) return { ...base, pending: resumePending ?? null };
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: playerIndex,
          title: 'Me Lo Tomaré Como un «No» (1/2)',
          subtitle: 'Elige la primera carta de tu descarte para recuperar a tu mano.',
          cardName: consumed.card.name,
          cardDefId: consumed.card.defId,
          options: pool.map((c) => ({
            id: c.uid,
            label: `${c.name} (Coste ${c.cost})`,
            sublabel: c.description,
          })),
          allowSkip: true,
          handlerKey: 'nvcond_dj_recover_pick',
          context: { playerIndex, remaining: 2, excludeUid: cardUid },
          resumePending: resumePending ?? null,
        }),
      };
    }

    case 'dj_theyre_here': {
      const eligible = getEligibleDjHeroesWithoutTreasure(opp);
      if (eligible.length === 0) return { ...base, pending: resumePending ?? null };
      if (eligible.length === 1) {
        const next = placeDjSupplyTreasureOnHero(base, playerIndex, eligible[0].hero.uid);
        return { ...next, pending: resumePending ?? null };
      }
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: playerIndex,
          title: 'Están Aquí — Colocar Tesoro',
          subtitle: 'Elige un Héroe sin ficha de Tesoro para colocarle una boca abajo.',
          cardName: consumed.card.name,
          cardDefId: consumed.card.defId,
          options: eligible.map(({ locIdx, hero }) => ({
            id: hero.uid,
            label: hero.name,
            sublabel: `En ${opp.locations[locIdx].name}`,
          })),
          handlerKey: 'nvcond_dj_theyre_here_pick',
          context: { playerIndex },
          resumePending: resumePending ?? null,
        }),
      };
    }

    case 'dj_wyvern_speaks': {
      const dr = nvDrawVillainCards(opp, 3, base.rngSeed);
      const afterDraw = nvLog(
        nvReplacePlayer({ ...base, rngSeed: dr.nextSeed }, playerIndex, dr.player),
        playerIndex,
        `¡Condición Wyvern Habla! ${opp.name} roba ${dr.drawn.length} cartas.`,
        'action'
      );
      if (dr.player.hand.length === 0) return { ...afterDraw, pending: resumePending ?? null };
      return {
        ...afterDraw,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: playerIndex,
          title: 'Wyvern Habla — Descartar (1/2)',
          subtitle: 'Elige la primera carta de tu mano para descartar.',
          cardName: consumed.card.name,
          cardDefId: consumed.card.defId,
          options: dr.player.hand.map((c) => ({
            id: c.uid,
            label: `${c.name} (Coste ${c.cost})`,
            sublabel: c.description,
          })),
          handlerKey: 'nvcond_dj_wyvern_discard',
          context: { playerIndex, remaining: Math.min(2, dr.player.hand.length) },
          resumePending: resumePending ?? null,
        }),
      };
    }

    case 'ed_amazing_fans': {
      const dr = nvDrawVillainCards(opp, 2, base.rngSeed);
      return {
        ...nvLog(
          nvReplacePlayer({ ...base, rngSeed: dr.nextSeed }, playerIndex, dr.player),
          playerIndex,
          `¡Condición De Mis Increíbles Fans! ${opp.name} roba ${dr.drawn.length} cartas.`,
          'action'
        ),
        pending: resumePending ?? null,
      };
    }

    case 'ed_most_beloved_musician': {
      const gain = Math.max(0, playedCardCost ?? 0);
      const powerGained = [...base.stats.powerGained];
      powerGained[playerIndex] = (powerGained[playerIndex] ?? 0) + gain;
      return {
        ...nvLog(
          nvReplacePlayer(
            { ...base, stats: { ...base.stats, powerGained } },
            playerIndex,
            { ...opp, power: opp.power + gain }
          ),
          playerIndex,
          `¡Condición El Músico Más Querido! ${opp.name} gana +${gain} de Poder.`,
          'action'
        ),
        pending: resumePending ?? null,
      };
    }

    case 'kc_out_of_order': {
      const pool = opp.villainDiscard.filter((c) => c.uid !== cardUid);
      if (pool.length === 0) return { ...base, pending: resumePending ?? null };
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'king_candy',
          actorPlayerIndex: playerIndex,
          title: 'Fuera de Servicio — Recuperar Carta',
          subtitle: 'Elige cualquier carta de tu descarte para llevar a tu mano.',
          cardName: consumed.card.name,
          cardDefId: consumed.card.defId,
          options: pool.map((c) => ({
            id: c.uid,
            label: `${c.name} (Coste ${c.cost})`,
            sublabel: c.description,
          })),
          handlerKey: 'nvcond_kc_recover_pick',
          context: { playerIndex },
          resumePending: resumePending ?? null,
        }),
      };
    }

    case 'kc_most_powerful_virus': {
      const logged = nvLog(
        base,
        playerIndex,
        `¡Condición El Virus Más Poderoso del Arcade! ${opp.name} avanza 2 casillas.`,
        'action'
      );
      const advanced = advanceKcTrack(logged, playerIndex, 2);
      if (advanced.status === 'gameover') return advanced;
      return { ...advanced, pending: resumePending ?? null };
    }

    case 'ph_dont_feel': {
      const slots = getUnringedPhSlots(opp);
      if (slots.length === 0) return { ...base, pending: resumePending ?? null };
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'prince_hans',
          actorPlayerIndex: playerIndex,
          title: 'No Sientas — Colocar Anillo Helado (1/2)',
          subtitle: 'Elige la primera acción donde colocar un Anillo Helado.',
          cardName: consumed.card.name,
          cardDefId: consumed.card.defId,
          options: slots.map((s) => ({
            id: `${s.locIdx}:${s.actionId}`,
            label: s.label,
            sublabel: s.sublabel,
          })),
          allowSkip: true,
          skipLabel: 'Terminar',
          handlerKey: 'nvcond_ph_ring_pick',
          context: { playerIndex, remaining: 2 },
          resumePending: resumePending ?? null,
        }),
      };
    }

    case 'ph_finish_sandwiches': {
      const dropCount = Math.min(Math.max(1, powerGainedAmount ?? 1), opp.hand.length);
      if (dropCount >= opp.hand.length) {
        const afterDrop: PlayerState = {
          ...opp,
          hand: [],
          villainDiscard: [...opp.villainDiscard, ...opp.hand],
        };
        const dr = nvDrawVillainCards(afterDrop, 4, base.rngSeed);
        return {
          ...nvLog(
            nvReplacePlayer({ ...base, rngSeed: dr.nextSeed }, playerIndex, dr.player),
            playerIndex,
            `¡Condición Terminar los Sándwiches del Otro! ${opp.name} descarta ${pluralize(dropCount, 'carta', 'cartas')} y roba hasta 4.`,
            'action'
          ),
          pending: resumePending ?? null,
        };
      }
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'prince_hans',
          actorPlayerIndex: playerIndex,
          title: `Terminar los Sándwiches del Otro — Descartar (${dropCount})`,
          subtitle: `Elige ${pluralize(dropCount, 'carta', 'cartas')} para descartar y luego robar hasta 4 cartas.`,
          cardName: consumed.card.name,
          cardDefId: consumed.card.defId,
          options: opp.hand.map((c) => ({
            id: c.uid,
            label: `${c.name} (Coste ${c.cost})`,
            sublabel: c.description,
          })),
          handlerKey: 'nvcond_ph_sandwich_discard',
          context: { playerIndex, remaining: dropCount },
          resumePending: resumePending ?? null,
        }),
      };
    }

    case 'ss_just_a_bunch_of_hocus_pocus': {
      const gain = opp.ssRecipeStep ?? 0;
      const powerGained = [...base.stats.powerGained];
      powerGained[playerIndex] = (powerGained[playerIndex] ?? 0) + gain;
      return {
        ...nvLog(
          nvReplacePlayer(
            { ...base, stats: { ...base.stats, powerGained } },
            playerIndex,
            { ...opp, power: opp.power + gain }
          ),
          playerIndex,
          `¡Condición Solo un Montón de Abracadabra! ${opp.name} gana +${gain} de Poder.`,
          'action'
        ),
        pending: resumePending ?? null,
      };
    }

    case 'ss_were_young_well_younger': {
      const opts: Array<{ id: string; label: string; sublabel: string }> = [];
      opp.locations.forEach((l, fromIdx) => {
        l.allies.forEach((a) => {
          opp.locations.forEach((dest, toIdx) => {
            if (toIdx !== fromIdx) {
              opts.push({
                id: `${fromIdx}:${a.uid}:${toIdx}`,
                label: `${a.name} → ${dest.name}`,
                sublabel: `Desde ${l.name}`,
              });
            }
          });
        });
      });
      if (opts.length === 0) return { ...base, pending: resumePending ?? null };
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'sanderson_sisters',
          actorPlayerIndex: playerIndex,
          title: 'Somos Jóvenes... Bueno, Más Jóvenes',
          subtitle: 'Elige un Aliado o Bruja y la locación a la que moverlo.',
          cardName: consumed.card.name,
          cardDefId: consumed.card.defId,
          options: opts,
          handlerKey: 'nvcond_ss_move_ally',
          context: { playerIndex },
          resumePending: resumePending ?? null,
        }),
      };
    }

    case 'sk_how_interesting': {
      const hasFire = (opp.skFireTokens ?? []).length > 0;
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: playerIndex,
          title: 'Qué Interesante... Qué Delicioso',
          subtitle: 'Elige qué efectos aplicar (puedes aplicar uno o varios).',
          cardName: consumed.card.name,
          cardDefId: consumed.card.defId,
          options: [
            { id: 'all_no_fire', label: 'Ganar 1 Poder y robar 1 carta' },
            {
              id: 'all_with_fire',
              label: 'Ganar 1 Poder, robar 1 carta y mover 1 Fuego',
              disabled: !hasFire,
            },
            { id: 'power_only', label: 'Solo ganar 1 Poder' },
            { id: 'draw_only', label: 'Solo robar 1 carta' },
            { id: 'fire_only', label: 'Solo mover 1 ficha de Fuego', disabled: !hasFire },
          ],
          allowSkip: true,
          handlerKey: 'nvcond_sk_interesting_mode',
          context: { playerIndex },
          resumePending: resumePending ?? null,
        }),
      };
    }

    case 'sk_trust_in_me': {
      const pool = opp.villainDiscard.filter((c) => c.uid !== cardUid);
      if (pool.length === 0) return { ...base, pending: resumePending ?? null };
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: playerIndex,
          title: 'Confía en Mí — Barajar del Descarte (1/3)',
          subtitle: 'Elige hasta 3 cartas de tu descarte para barajarlas en tu mazo.',
          cardName: consumed.card.name,
          cardDefId: consumed.card.defId,
          options: pool.map((c) => ({
            id: c.uid,
            label: `${c.name} (Coste ${c.cost})`,
            sublabel: c.description,
          })),
          allowSkip: true,
          skipLabel: 'Terminar',
          handlerKey: 'nvcond_sk_trust_pick',
          context: { playerIndex, remaining: 3, excludeUid: cardUid },
          resumePending: resumePending ?? null,
        }),
      };
    }

    case 'tm_fish_are_dumb': {
      const powerGained = [...base.stats.powerGained];
      powerGained[playerIndex] = (powerGained[playerIndex] ?? 0) + 3;
      return {
        ...nvLog(
          nvReplacePlayer(
            { ...base, stats: { ...base.stats, powerGained } },
            playerIndex,
            { ...opp, power: opp.power + 3 }
          ),
          playerIndex,
          `¡Condición Los Peces Son Tontos! ${opp.name} gana +3 de Poder.`,
          'action'
        ),
        pending: resumePending ?? null,
      };
    }

    case 'tm_not_so_tough': {
      return {
        ...nvLog(
          nvReplacePlayer(base, playerIndex, {
            ...opp,
            tmNextTurnCostDiscount: (opp.tmNextTurnCostDiscount ?? 0) + 1,
          }),
          playerIndex,
          `¡Condición No Tan Rudo! En el próximo turno de ${opp.name}, todas sus cartas costarán 1 menos de Poder.`,
          'action'
        ),
        pending: resumePending ?? null,
      };
    }
  }
}

/**
 * Resolves `villain_choice` handlers with prefix `nvcond_` triggered by human Condition prompts.
 */
export function resolveNewVillainConditionChoice(
  state: GameState,
  handlerKey: string,
  optionId: string,
  context: Record<string, unknown>
): GameState | null {
  if (!handlerKey.startsWith('nvcond_')) return null;
  const resumePending =
    state.pending?.type === 'villain_choice' ? state.pending.resumePending ?? null : null;
  const base = { ...state, pending: null };
  const playerIndex = (context.playerIndex as number) ?? state.activePlayerIndex;
  const player = base.players[playerIndex];

  if (optionId === '__skip__') return base;

  switch (handlerKey) {
    case 'nvcond_dj_recover_pick': {
      const chosen = player.villainDiscard.find((c) => c.uid === optionId);
      if (!chosen) return base;
      const nextP: PlayerState = {
        ...player,
        hand: [...player.hand, chosen],
        villainDiscard: player.villainDiscard.filter((c) => c.uid !== optionId),
      };
      const nextState = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Me Lo Tomaré Como un «No»: recuperas ${chosen.name} a tu mano.`,
        'action'
      );
      const remaining = ((context.remaining as number) ?? 1) - 1;
      const excludeUid = context.excludeUid as string | undefined;
      const pool = nextP.villainDiscard.filter((c) => c.uid !== excludeUid);
      if (remaining > 0 && pool.length > 0) {
        return {
          ...nextState,
          pending: nvMakeChoice({
            villainId: 'davy_jones',
            actorPlayerIndex: playerIndex,
            title: 'Me Lo Tomaré Como un «No» (2/2)',
            subtitle: 'Elige la segunda carta de tu descarte para recuperar a tu mano.',
            options: pool.map((c) => ({
              id: c.uid,
              label: `${c.name} (Coste ${c.cost})`,
              sublabel: c.description,
            })),
            allowSkip: true,
            handlerKey: 'nvcond_dj_recover_pick',
            context: { playerIndex, remaining, excludeUid },
            resumePending,
          }),
        };
      }
      return nextState;
    }

    case 'nvcond_dj_theyre_here_pick': {
      return placeDjSupplyTreasureOnHero(base, playerIndex, optionId);
    }

    case 'nvcond_dj_wyvern_discard': {
      const chosen = player.hand.find((c) => c.uid === optionId);
      if (!chosen) return base;
      const nextP: PlayerState = {
        ...player,
        hand: player.hand.filter((c) => c.uid !== optionId),
        villainDiscard: [...player.villainDiscard, chosen],
      };
      const nextState = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Wyvern Habla: descartas ${chosen.name}.`,
        'action'
      );
      const remaining = ((context.remaining as number) ?? 1) - 1;
      if (remaining > 0 && nextP.hand.length > 0) {
        return {
          ...nextState,
          pending: nvMakeChoice({
            villainId: 'davy_jones',
            actorPlayerIndex: playerIndex,
            title: 'Wyvern Habla — Descartar (2/2)',
            subtitle: 'Elige la segunda carta de tu mano para descartar.',
            options: nextP.hand.map((c) => ({
              id: c.uid,
              label: `${c.name} (Coste ${c.cost})`,
              sublabel: c.description,
            })),
            handlerKey: 'nvcond_dj_wyvern_discard',
            context: { playerIndex, remaining },
            resumePending,
          }),
        };
      }
      return nextState;
    }

    case 'nvcond_kc_recover_pick': {
      const chosen = player.villainDiscard.find((c) => c.uid === optionId);
      if (!chosen) return base;
      const nextP: PlayerState = {
        ...player,
        hand: [...player.hand, chosen],
        villainDiscard: player.villainDiscard.filter((c) => c.uid !== optionId),
      };
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Fuera de Servicio: recuperas ${chosen.name} a tu mano.`,
        'action'
      );
    }

    case 'nvcond_ph_ring_pick': {
      const [locStr, actionId] = optionId.split(':');
      const locIdx = Number(locStr);
      const nextState = placeSinglePhRing(base, playerIndex, locIdx, actionId);
      const remaining = ((context.remaining as number) ?? 1) - 1;
      const slots = getUnringedPhSlots(nextState.players[playerIndex]);
      if (remaining > 0 && slots.length > 0) {
        return {
          ...nextState,
          pending: nvMakeChoice({
            villainId: 'prince_hans',
            actorPlayerIndex: playerIndex,
            title: 'No Sientas — Colocar Anillo Helado (2/2)',
            subtitle: 'Elige la segunda acción donde colocar un Anillo Helado.',
            options: slots.map((s) => ({
              id: `${s.locIdx}:${s.actionId}`,
              label: s.label,
              sublabel: s.sublabel,
            })),
            allowSkip: true,
            skipLabel: 'Terminar',
            handlerKey: 'nvcond_ph_ring_pick',
            context: { playerIndex, remaining },
            resumePending,
          }),
        };
      }
      return nextState;
    }

    case 'nvcond_ph_sandwich_discard': {
      const chosen = player.hand.find((c) => c.uid === optionId);
      if (!chosen) return base;
      const afterDrop: PlayerState = {
        ...player,
        hand: player.hand.filter((c) => c.uid !== optionId),
        villainDiscard: [...player.villainDiscard, chosen],
      };
      const remaining = ((context.remaining as number) ?? 1) - 1;
      if (remaining > 0 && afterDrop.hand.length > 0) {
        return {
          ...nvReplacePlayer(base, playerIndex, afterDrop),
          pending: nvMakeChoice({
            villainId: 'prince_hans',
            actorPlayerIndex: playerIndex,
            title: `Terminar los Sándwiches del Otro (faltan ${remaining})`,
            subtitle: 'Elige la siguiente carta a descartar.',
            options: afterDrop.hand.map((c) => ({
              id: c.uid,
              label: `${c.name} (Coste ${c.cost})`,
              sublabel: c.description,
            })),
            handlerKey: 'nvcond_ph_sandwich_discard',
            context: { playerIndex, remaining },
            resumePending,
          }),
        };
      }
      const need = Math.max(0, 4 - afterDrop.hand.length);
      const dr = nvDrawVillainCards(afterDrop, need, base.rngSeed);
      return nvLog(
        nvReplacePlayer({ ...base, rngSeed: dr.nextSeed }, playerIndex, dr.player),
        playerIndex,
        `Terminar los Sándwiches del Otro: descartaste cartas y robaste ${dr.drawn.length} hasta tener ${dr.player.hand.length}.`,
        'action'
      );
    }

    case 'nvcond_ss_move_ally': {
      const [fromStr, allyUid, toStr] = optionId.split(':');
      const fromIdx = Number(fromStr);
      const toIdx = Number(toStr);
      const ally = player.locations[fromIdx]?.allies.find((a) => a.uid === allyUid);
      if (!ally) return base;
      let nextP = nvUpdateLocation(player, fromIdx, (l) => ({
        ...l,
        allies: l.allies.filter((a) => a.uid !== allyUid),
      }));
      nextP = nvUpdateLocation(nextP, toIdx, (l) => ({
        ...l,
        allies: [...l.allies, ally],
      }));
      const logged = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Somos Jóvenes... Bueno, Más Jóvenes movió a ${ally.name} a ${nextP.locations[toIdx].name}.`,
        'action'
      );
      return onSsAllyMoved(logged, playerIndex, ally, toIdx);
    }

    case 'nvcond_sk_interesting_mode': {
      let cur: GameState = base;
      const doPower = optionId === 'all_no_fire' || optionId === 'all_with_fire' || optionId === 'power_only';
      const doDraw = optionId === 'all_no_fire' || optionId === 'all_with_fire' || optionId === 'draw_only';
      const doFire = optionId === 'all_with_fire' || optionId === 'fire_only';

      if (doPower) {
        const p = cur.players[playerIndex];
        const powerGained = [...cur.stats.powerGained];
        powerGained[playerIndex] = (powerGained[playerIndex] ?? 0) + 1;
        cur = nvLog(
          nvReplacePlayer(
            { ...cur, stats: { ...cur.stats, powerGained } },
            playerIndex,
            { ...p, power: p.power + 1 }
          ),
          playerIndex,
          'Qué Interesante... Qué Delicioso: ganas 1 de Poder.',
          'action'
        );
      }
      if (doDraw) {
        const p = cur.players[playerIndex];
        const dr = nvDrawVillainCards(p, 1, cur.rngSeed);
        cur = nvLog(
          nvReplacePlayer({ ...cur, rngSeed: dr.nextSeed }, playerIndex, dr.player),
          playerIndex,
          'Qué Interesante... Qué Delicioso: robas 1 carta.',
          'action'
        );
      }
      if (doFire) {
        const p = cur.players[playerIndex];
        const fires = p.skFireTokens ?? [];
        const opts: Array<{ id: string; label: string; sublabel: string }> = [];
        fires.forEach((f) => {
          p.locations.forEach((l, li) => {
            l.actions.forEach((a) => {
              if (li !== f.locationIndex || a.id !== f.actionId) {
                opts.push({
                  id: `${f.id}:${li}:${a.id}`,
                  label: `Mover Fuego → ${l.name} (${a.type})`,
                  sublabel: `Desde ${p.locations[f.locationIndex]?.name ?? ''}`,
                });
              }
            });
          });
        });
        if (opts.length > 0) {
          return {
            ...cur,
            pending: nvMakeChoice({
              villainId: 'shere_khan',
              actorPlayerIndex: playerIndex,
              title: 'Qué Interesante... — Mover Fuego',
              subtitle: 'Elige una ficha de Fuego y su nueva acción destino.',
              options: opts.slice(0, 20),
              allowSkip: true,
              handlerKey: 'nvcond_sk_interesting_fire',
              context: { playerIndex },
              resumePending,
            }),
          };
        }
      }
      return cur;
    }

    case 'nvcond_sk_interesting_fire': {
      const [fireId, locStr, actionId] = optionId.split(':');
      const toLocIdx = Number(locStr);
      const nextFires = (player.skFireTokens ?? []).map((f) =>
        f.id === fireId ? { ...f, locationIndex: toLocIdx, actionId } : f
      );
      return nvLog(
        nvReplacePlayer(base, playerIndex, { ...player, skFireTokens: nextFires }),
        playerIndex,
        `Qué Interesante... Qué Delicioso movió una ficha de Fuego a ${player.locations[toLocIdx]?.name ?? ''}.`,
        'action'
      );
    }

    case 'nvcond_sk_trust_pick': {
      const chosen = player.villainDiscard.find((c) => c.uid === optionId);
      if (!chosen) return base;
      const sh = nvShuffle([...player.villainDeck, chosen], base.rngSeed);
      const nextP: PlayerState = {
        ...player,
        villainDeck: sh.shuffled,
        villainDiscard: player.villainDiscard.filter((c) => c.uid !== optionId),
      };
      const nextState = nvLog(
        nvReplacePlayer({ ...base, rngSeed: sh.nextSeed }, playerIndex, nextP),
        playerIndex,
        `Confía en Mí: barajaste ${chosen.name} en tu mazo.`,
        'action'
      );
      const remaining = ((context.remaining as number) ?? 1) - 1;
      const excludeUid = context.excludeUid as string | undefined;
      const pool = nextP.villainDiscard.filter((c) => c.uid !== excludeUid);
      if (remaining > 0 && pool.length > 0) {
        return {
          ...nextState,
          pending: nvMakeChoice({
            villainId: 'shere_khan',
            actorPlayerIndex: playerIndex,
            title: `Confía en Mí — Barajar del Descarte (quedan ${remaining})`,
            subtitle: 'Elige otra carta del descarte para barajarla en tu mazo, o termina.',
            options: pool.map((c) => ({
              id: c.uid,
              label: `${c.name} (Coste ${c.cost})`,
              sublabel: c.description,
            })),
            allowSkip: true,
            skipLabel: 'Terminar',
            handlerKey: 'nvcond_sk_trust_pick',
            context: { playerIndex, remaining, excludeUid },
            resumePending,
          }),
        };
      }
      return nextState;
    }

    default:
      return base;
  }
}
