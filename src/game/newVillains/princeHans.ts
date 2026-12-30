import type {
  ActionSlot,
  CardInstance,
  FateCardInstance,
  GameState,
  LocationState,
  ObjectiveProgress,
  PlayerState,
} from '../types';
import {
  PH_FROZEN_LOCATION_ACTIONS,
  nvDrawVillainCards,
  nvExtractFateCardFromZones,
  nvFindHero,
  nvLog,
  nvMakeChoice,
  nvReplacePlayer,
  nvShuffle,
  nvUpdateLocation,
  nvWinGame,
} from './helpers';

export function getPhRingsAtLocation(player: PlayerState, locIdx: number) {
  return (player.phFrozenRings ?? []).filter((r) => r.locationIndex === locIdx);
}

export function hasPhRingOnSlot(player: PlayerState, locIdx: number, actionId: string): boolean {
  return (player.phFrozenRings ?? []).some(
    (r) => r.locationIndex === locIdx && r.actionId === actionId
  );
}

export function isPhLocationFullyFrozen(player: PlayerState, locIdx: number): boolean {
  if (player.villainId !== 'prince_hans' || !player.phBoardFrozen) return false;
  return getPhRingsAtLocation(player, locIdx).length >= 4;
}

export function getPhObjectiveProgress(player: PlayerState): ObjectiveProgress {
  const rings = (player.phFrozenRings ?? []).length;
  const annaDone = Boolean(player.phRemovedAnna);
  const elsaDone = Boolean(player.phRemovedElsa);
  if (!player.phBoardFrozen) {
    return {
      current: rings,
      target: 16,
      label: `Anillos Helados: ${rings}/16 (voltea al tablero Congelado)`,
      readyToWin: false,
    };
  }
  const defeated = (annaDone ? 1 : 0) + (elsaDone ? 1 : 0);
  return {
    current: defeated,
    target: 2,
    label: `Tablero Congelado · Anna ${annaDone ? '✓' : '✗'} · Elsa ${elsaDone ? '✓' : '✗'}`,
    readyToWin: annaDone && elsaDone,
  };
}

export function isPhSlotBlockedByElsa(
  player: PlayerState,
  locIdx: number,
  slot: ActionSlot
): boolean {
  if (player.villainId !== 'prince_hans') return false;
  const loc = player.locations[locIdx];
  if (!loc?.heroes.some((h) => h.defId === 'ph_f_elsa')) return false;
  return hasPhRingOnSlot(player, locIdx, slot.id);
}

export function canPhTargetHero(player: PlayerState, hero: FateCardInstance): boolean {
  if (player.villainId !== 'prince_hans') return true;
  if (hero.defId === 'ph_f_anna') {
    const loc = player.locations.find((l) => l.heroes.some((h) => h.uid === hero.uid));
    if (loc && loc.heroes.length > 1) return false;
  }
  return true;
}

export function getPhHeroStrengthMod(
  location: LocationState,
  hero: FateCardInstance,
  player?: PlayerState
): number {
  let mod = 0;
  // Los Expertos en Amor: +1 to other Heroes at same location
  const experts = location.heroes.filter(
    (h) => h.defId === 'ph_f_love_experts' && h.uid !== hero.uid
  ).length;
  mod += experts;
  // Marshmallow: +1 per Frozen Ring at his location
  if (hero.defId === 'ph_f_marshmallow' && player) {
    const locIdx = player.locations.findIndex((l) => l.id === location.id);
    if (locIdx >= 0) {
      mod += getPhRingsAtLocation(player, locIdx).length;
    }
  }
  return mod;
}

export function getPhAllyStrengthMod(
  location: LocationState,
  ally: CardInstance,
  player?: PlayerState
): number {
  if (ally.defId === 'ph_wolves' && player) {
    const locIdx = player.locations.findIndex((l) => l.id === location.id);
    if (locIdx >= 0) {
      return getPhRingsAtLocation(player, locIdx).length;
    }
  }
  return 0;
}

/** Place N Frozen Rings automatically across available un-ringed slots and check board flip! */
export function addPhFrozenRings(
  state: GameState,
  playerIndex: number,
  count: number,
  preferredLocIdx?: number
): GameState {
  let player = state.players[playerIndex];
  const rings = [...(player.phFrozenRings ?? [])];
  let placed = 0;

  const locOrder =
    preferredLocIdx !== undefined
      ? [preferredLocIdx, ...[0, 1, 2, 3].filter((i) => i !== preferredLocIdx)]
      : [0, 1, 2, 3];

  for (const li of locOrder) {
    const loc = player.locations[li];
    for (const act of loc.actions) {
      if (placed >= count) break;
      if (!rings.some((r) => r.locationIndex === li && r.actionId === act.id)) {
        rings.push({ locationIndex: li, actionId: act.id });
        placed++;
      }
    }
    if (placed >= count) break;
  }

  player = { ...player, phFrozenRings: rings };
  let nextState = nvReplacePlayer(state, playerIndex, player);
  if (placed > 0) {
    nextState = nvLog(
      nextState,
      playerIndex,
      `Se colocaron ${placed} ficha(s) de Anillo Helado (${rings.length}/16).`,
      'action'
    );
  }

  // Check flip from Normal -> Frozen when 16 rings placed!
  if (!player.phBoardFrozen && rings.length >= 16) {
    const flippedLocations = player.locations.map((loc, idx) => ({
      ...loc,
      actions: PH_FROZEN_LOCATION_ACTIONS[idx] ?? loc.actions,
    }));
    const resetRings: Array<{ locationIndex: number; actionId: string }> = [];
    flippedLocations.forEach((loc, li) => {
      // 2 rings per location on Frozen side
      loc.actions.slice(0, 2).forEach((act) => {
        resetRings.push({ locationIndex: li, actionId: act.id });
      });
    });
    const flippedPlayer: PlayerState = {
      ...player,
      phBoardFrozen: true,
      locations: flippedLocations,
      phFrozenRings: resetRings,
    };
    nextState = nvLog(
      nvReplacePlayer(nextState, playerIndex, flippedPlayer),
      playerIndex,
      '¡El Reino del Príncipe Hans se voltea al lado CONGELADO! (2 Anillos Helados por locación; 1 acción arriba y 3 abajo).',
      'system'
    );
  }
  return nextState;
}

export function onPhHeroDefeated(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  hero: FateCardInstance
): GameState {
  let cur = state;
  let player = cur.players[playerIndex];
  if (player.villainId !== 'prince_hans') return cur;

  // Rule: whenever Hans vanquishes a Hero, place 1 Frozen Ring on any available action
  cur = addPhFrozenRings(cur, playerIndex, 1, locIdx);
  player = cur.players[playerIndex];

  // Check Anna / Elsa permanent removal at fully frozen location
  if (isPhLocationFullyFrozen(player, locIdx)) {
    if (hero.defId === 'ph_f_anna' && !player.phRemovedAnna) {
      player = {
        ...player,
        phRemovedAnna: true,
        fateDiscard: player.fateDiscard.filter((c) => c.uid !== hero.uid),
      };
      cur = nvLog(
        nvReplacePlayer(cur, playerIndex, player),
        playerIndex,
        '¡Anna fue derrotada en una locación completamente congelada y retirada del juego!',
        'action'
      );
    } else if (hero.defId === 'ph_f_elsa' && !player.phRemovedElsa) {
      player = {
        ...player,
        phRemovedElsa: true,
        fateDiscard: player.fateDiscard.filter((c) => c.uid !== hero.uid),
      };
      cur = nvLog(
        nvReplacePlayer(cur, playerIndex, player),
        playerIndex,
        '¡Elsa fue derrotada en una locación completamente congelada y retirada del juego!',
        'action'
      );
    }
    if (player.phRemovedAnna && player.phRemovedElsa) {
      return nvWinGame(
        cur,
        playerIndex,
        'El Príncipe Hans derrotó a Anna y Elsa en locaciones completamente congeladas.'
      );
    }
  }
  return cur;
}

export function onPhVillainMove(
  state: GameState,
  playerIndex: number,
  toLocIdx: number
): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'prince_hans') return state;
  const loc = player.locations[toLocIdx];
  const olaf = loc.heroes.find((h) => h.defId === 'ph_f_olaf');
  if (!olaf) return state;

  // Olaf: remove 1 Frozen Ring from this location, then move Olaf to another location
  const ringsHere = getPhRingsAtLocation(player, toLocIdx);
  let nextRings = [...(player.phFrozenRings ?? [])];
  if (ringsHere.length > 0) {
    const rem = ringsHere[0];
    nextRings = nextRings.filter(
      (r) => !(r.locationIndex === rem.locationIndex && r.actionId === rem.actionId)
    );
  }
  const destIdx = (toLocIdx + 1) % player.locations.length;
  let nextP = nvUpdateLocation({ ...player, phFrozenRings: nextRings }, toLocIdx, (l) => ({
    ...l,
    heroes: l.heroes.filter((h) => h.uid !== olaf.uid),
  }));
  nextP = nvUpdateLocation(nextP, destIdx, (l) => ({
    ...l,
    heroes: [...l.heroes, olaf],
  }));
  return nvLog(
    nvReplacePlayer(state, playerIndex, nextP),
    playerIndex,
    `Olaf retira 1 Anillo Helado de ${loc.name} y se mueve a ${nextP.locations[destIdx].name}.`,
    'fate'
  );
}

export function handlePhPlayCard(
  state: GameState,
  playerIndex: number,
  card: CardInstance
): GameState | null {
  let cur = state;
  const player = cur.players[playerIndex];

  const applyPostEffectPassives = (s: GameState): GameState => {
    if (card.type !== 'effect') return s;
    const p = s.players[playerIndex];
    // Francis: after playing an Effect, draw 1 card
    if (p.locations.some((l) => l.allies.some((a) => a.defId === 'ph_francis'))) {
      const dr = nvDrawVillainCards(p, 1, s.rngSeed);
      return nvLog(
        nvReplacePlayer({ ...s, rngSeed: dr.nextSeed }, playerIndex, dr.player),
        playerIndex,
        'Francis: robas 1 carta tras jugar un Efecto.',
        'action'
      );
    }
    return s;
  };

  switch (card.effectKey) {
    case 'ph_sorcery':
      return applyPostEffectPassives(addPhFrozenRings(cur, playerIndex, 4));
    case 'ph_howler_in_july': {
      const gain =
        player.currentLocation >= 0
          ? getPhRingsAtLocation(player, player.currentLocation).length
          : 0;
      const nextP = { ...player, power: player.power + gain };
      return applyPostEffectPassives(
        nvLog(
          nvReplacePlayer(cur, playerIndex, nextP),
          playerIndex,
          `Un Verdadero Vendaval en Julio: gana ${gain} de Poder.`,
          'action'
        )
      );
    }
    case 'ph_monster': {
      const elsaInPlay = Boolean(nvFindHero(player, (h) => h.defId === 'ph_f_elsa'));
      if (elsaInPlay) {
        // Fill best location (prefer Elsa's location or Anna's)
        const targetLoc =
          nvFindHero(player, (h) => h.defId === 'ph_f_elsa')?.locIdx ?? player.currentLocation;
        return applyPostEffectPassives(addPhFrozenRings(cur, playerIndex, 4, Math.max(0, targetLoc)));
      }
      return applyPostEffectPassives(addPhFrozenRings(cur, playerIndex, 3));
    }
    case 'ph_you_froze_her_heart': {
      const elsa = nvFindHero(player, (h) => h.defId === 'ph_f_elsa');
      if (elsa) {
        const nextP = nvUpdateLocation(player, elsa.locIdx, (l) => ({
          ...l,
          heroes: l.heroes.map((h) =>
            h.uid === elsa.hero.uid ? { ...h, strengthMod: (h.strengthMod ?? 0) - 1 } : h
          ),
        }));
        return applyPostEffectPassives(
          nvLog(
            nvReplacePlayer(cur, playerIndex, nextP),
            playerIndex,
            'Congelaste Su Corazón reduce la Fuerza de Elsa en 1.',
            'action'
          )
        );
      }
      const heroCount = player.locations.reduce((s, l) => s + l.heroes.length, 0);
      return applyPostEffectPassives(addPhFrozenRings(cur, playerIndex, heroCount));
    }
    case 'ph_i_love_crazy': {
      const annaInPlay = Boolean(nvFindHero(player, (h) => h.defId === 'ph_f_anna'));
      const options = annaInPlay
        ? [
            { id: 'draw2', label: 'Robar 2 cartas' },
            { id: 'vanquish', label: 'Ganar acción de Vencer' },
          ]
        : [
            { id: 'power3', label: 'Ganar 3 de Poder' },
            { id: 'rings2', label: 'Colocar 2 Anillos Helados' },
          ];
      return {
        ...applyPostEffectPassives(cur),
        pending: nvMakeChoice({
          villainId: 'prince_hans',
          actorPlayerIndex: playerIndex,
          title: 'Me Encanta la Locura',
          subtitle: annaInPlay ? 'Anna está en juego.' : 'Anna no está en juego.',
          cardName: card.name,
          cardDefId: card.defId,
          options,
          handlerKey: 'ph_i_love_crazy_exec',
          context: { playerIndex },
        }),
      };
    }
    case 'ph_prince_hans_in_charge': {
      const options: Array<{ id: string; label: string; disabled?: boolean }> = [
        { id: 'ph_f_anna', label: 'Buscar y traer a Anna', disabled: Boolean(player.phRemovedAnna) },
        { id: 'ph_f_elsa', label: 'Buscar y traer a Elsa', disabled: Boolean(player.phRemovedElsa) },
      ];
      return {
        ...applyPostEffectPassives(cur),
        pending: nvMakeChoice({
          villainId: 'prince_hans',
          actorPlayerIndex: playerIndex,
          title: 'Príncipe Hans al Mando',
          subtitle: 'Elige a Anna o a Elsa para traerla a tu locación actual.',
          cardName: card.name,
          cardDefId: card.defId,
          options,
          allowSkip: true,
          handlerKey: 'ph_hans_in_charge_exec',
          context: { playerIndex },
        }),
      };
    }
    case 'ph_so_desperate_for_love': {
      const annaInPlay = Boolean(nvFindHero(player, (h) => h.defId === 'ph_f_anna'));
      if (annaInPlay) {
        const others: Array<{ locIdx: number; hero: FateCardInstance }> = [];
        player.locations.forEach((l, li) =>
          l.heroes.forEach((h) => {
            if (h.defId !== 'ph_f_anna' && h.defId !== 'ph_f_elsa') {
              others.push({ locIdx: li, hero: h });
            }
          })
        );
        if (others.length === 0) return applyPostEffectPassives(cur);
        return {
          ...applyPostEffectPassives(cur),
          pending: nvMakeChoice({
            villainId: 'prince_hans',
            actorPlayerIndex: playerIndex,
            title: 'Tan Desesperada por Amor',
            subtitle: 'Anna está en juego: elige otro Héroe (excepto Elsa) para retirarlo.',
            cardName: card.name,
            cardDefId: card.defId,
            options: others.map(({ locIdx: li, hero }) => ({
              id: `${li}:${hero.uid}`,
              label: hero.name,
              sublabel: `En ${player.locations[li].name}`,
            })),
            handlerKey: 'ph_desperate_remove_hero',
            context: { playerIndex },
          }),
        };
      }
      const nextP = { ...player, phAdjacentActionsThisTurn: true };
      return applyPostEffectPassives(
        nvLog(
          nvReplacePlayer(cur, playerIndex, nextP),
          playerIndex,
          'Tan Desesperada por Amor: puedes usar acciones adyacentes este turno.',
          'action'
        )
      );
    }
    case 'ph_duke_of_weselton': {
      const effectCard = player.villainDeck.find((c) => c.type === 'effect');
      if (!effectCard) return cur;
      const sh = nvShuffle(
        player.villainDeck.filter((c) => c.uid !== effectCard.uid),
        cur.rngSeed
      );
      const nextP: PlayerState = {
        ...player,
        villainDeck: sh.shuffled,
        hand: [...player.hand, effectCard],
      };
      return nvLog(
        nvReplacePlayer({ ...cur, rngSeed: sh.nextSeed }, playerIndex, nextP),
        playerIndex,
        `Duque de Weselton busca ${effectCard.name} en tu mazo y lo pone en tu mano.`,
        'action'
      );
    }
    default:
      return card.type === 'effect' ? applyPostEffectPassives(cur) : null;
  }
}

export function handlePhFateCard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  card: FateCardInstance
): GameState | null {
  const target = state.players[targetIndex];
  switch (card.effectKey) {
    case 'ph_true_love': {
      const remaining = [...(target.phFrozenRings ?? [])];
      for (let li = 0; li < target.locations.length; li++) {
        const idx = remaining.findIndex((r) => r.locationIndex === li);
        if (idx >= 0) remaining.splice(idx, 1);
      }
      return nvLog(
        nvReplacePlayer(state, targetIndex, { ...target, phFrozenRings: remaining }),
        actorIndex,
        'Amor Verdadero retira 1 ficha de Anillo Helado de cada locación.',
        'fate'
      );
    }
    case 'ph_real_frozen_heart': {
      const curLoc = target.currentLocation;
      const remaining = [...(target.phFrozenRings ?? [])];
      if (curLoc >= 0) {
        const idx = remaining.findIndex((r) => r.locationIndex === curLoc);
        if (idx >= 0) remaining.splice(idx, 1);
      }
      return nvLog(
        nvReplacePlayer(state, targetIndex, { ...target, power: 0, phFrozenRings: remaining }),
        actorIndex,
        'El Verdadero Corazón Helado: el Príncipe Hans pierde todo su Poder y 1 Anillo Helado de su locación.',
        'fate'
      );
    }
    case 'ph_let_it_go': {
      const heroes: Array<{ locIdx: number; hero: FateCardInstance }> = [];
      target.locations.forEach((l, li) => l.heroes.forEach((h) => heroes.push({ locIdx: li, hero: h })));
      if (heroes.length === 0) return state;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'prince_hans',
          actorPlayerIndex: actorIndex,
          title: 'Libre Soy',
          subtitle: 'Elige un Héroe para otorgarle +2 de Fuerza.',
          cardName: card.name,
          cardDefId: card.defId,
          options: heroes.map(({ locIdx: li, hero }) => ({
            id: `${li}:${hero.uid}`,
            label: hero.name,
            sublabel: `En ${target.locations[li].name}`,
          })),
          handlerKey: 'ph_let_it_go_apply',
          context: { targetIndex },
        }),
      };
    }
    default:
      return null;
  }
}

export function resolvePhChoice(
  state: GameState,
  handlerKey: string,
  optionId: string,
  context: Record<string, unknown>
): GameState | null {
  if (!handlerKey.startsWith('ph_')) return null;
  const base = { ...state, pending: null };
  const playerIndex =
    (context.playerIndex as number) ?? (context.targetIndex as number) ?? state.activePlayerIndex;
  const player = base.players[playerIndex];

  if (optionId === '__skip__') return base;

  switch (handlerKey) {
    case 'ph_i_love_crazy_exec': {
      if (optionId === 'draw2') {
        const dr = nvDrawVillainCards(player, 2, base.rngSeed);
        return nvLog(
          nvReplacePlayer({ ...base, rngSeed: dr.nextSeed }, playerIndex, dr.player),
          playerIndex,
          'Me Encanta la Locura: robas 2 cartas.',
          'action'
        );
      }
      if (optionId === 'vanquish') {
        return {
          ...base,
          pending: { type: 'vanquish_select', slotId: 'ph_i_love_crazy', selectedAllyUids: [] },
        };
      }
      if (optionId === 'power3') {
        return nvLog(
          nvReplacePlayer(base, playerIndex, { ...player, power: player.power + 3 }),
          playerIndex,
          'Me Encanta la Locura: ganas 3 de Poder.',
          'action'
        );
      }
      if (optionId === 'rings2') {
        return addPhFrozenRings(base, playerIndex, 2);
      }
      return base;
    }
    case 'ph_hans_in_charge_exec': {
      const ext = nvExtractFateCardFromZones(player, optionId, base.rngSeed);
      if (!ext.card || player.currentLocation < 0) return base;
      const nextP = nvUpdateLocation(ext.player, player.currentLocation, (l) => ({
        ...l,
        heroes: [...l.heroes, ext.card!],
      }));
      return nvLog(
        nvReplacePlayer({ ...base, rngSeed: ext.nextSeed }, playerIndex, nextP),
        playerIndex,
        `Príncipe Hans al Mando trajo a ${ext.card.name} a ${nextP.locations[player.currentLocation].name}.`,
        'action'
      );
    }
    case 'ph_desperate_remove_hero': {
      const [liStr, heroUid] = optionId.split(':');
      const li = Number(liStr);
      const hero = player.locations[li]?.heroes.find((h) => h.uid === heroUid);
      if (!hero) return base;
      let nextP = nvUpdateLocation(player, li, (l) => ({
        ...l,
        heroes: l.heroes.filter((h) => h.uid !== heroUid),
      }));
      nextP = { ...nextP, fateDiscard: [...nextP.fateDiscard, hero] };
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Tan Desesperada por Amor retiró a ${hero.name} del Reino.`,
        'action'
      );
    }
    case 'ph_let_it_go_apply': {
      const [liStr, heroUid] = optionId.split(':');
      const li = Number(liStr);
      const nextP = nvUpdateLocation(player, li, (l) => ({
        ...l,
        heroes: l.heroes.map((h) =>
          h.uid === heroUid ? { ...h, strengthMod: (h.strengthMod ?? 0) + 2 } : h
        ),
      }));
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        'Libre Soy otorgó +2 de Fuerza al Héroe elegido.',
        'fate'
      );
    }
    default:
      return base;
  }
}
