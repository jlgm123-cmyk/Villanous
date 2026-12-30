import type {
  CardInstance,
  FateCardInstance,
  GameState,
  LocationState,
  ObjectiveProgress,
  PlayerState,
} from '../types';
import { VILLAINS } from '../villains';
import {
  nvDrawFateCards,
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

export function buildTamatoaMauiDeck(
  startUid: number,
  seed: number
): { deck: FateCardInstance[]; nextUid: number; nextSeed: number } {
  const def = VILLAINS.tamatoa;
  const raw: FateCardInstance[] = [];
  let uid = startUid;
  for (const c of def.mauiDeck ?? []) {
    for (let i = 0; i < c.copies; i++) {
      raw.push({
        uid: `tm_m_${uid++}`,
        defId: c.defId,
        name: c.name,
        type: c.type,
        strength: c.strength,
        description: c.description,
        effectKey: c.effectKey,
      });
    }
  }
  const sh = nvShuffle(raw, seed);
  return { deck: sh.shuffled, nextUid: uid, nextSeed: sh.nextSeed };
}

export function isTamatoaVictoryReady(player: PlayerState): boolean {
  if (player.villainId !== 'tamatoa') return false;
  const lair = player.locations[2]; // Guarida de Tamatoa
  if (!lair) return false;
  const hasHook = lair.items.some((i) => i.defId === 'tm_mauis_hook');
  const hasHeart = lair.items.some((i) => i.defId === 'tm_f_heart_of_te_fiti');
  return hasHook && hasHeart;
}

export function checkTamatoaInstantWin(state: GameState, playerIndex: number): GameState {
  const p = state.players[playerIndex];
  if (isTamatoaVictoryReady(p)) {
    return nvWinGame(
      state,
      playerIndex,
      'Tamatoa tiene el Corazón de Te Fiti y el Anzuelo de Maui en la Guarida de Tamatoa.'
    );
  }
  return state;
}

export function getTamatoaObjectiveProgress(player: PlayerState): ObjectiveProgress {
  const lair = player.locations[2];
  const hasHook = lair?.items.some((i) => i.defId === 'tm_mauis_hook') ?? false;
  const hasHeart = lair?.items.some((i) => i.defId === 'tm_f_heart_of_te_fiti') ?? false;
  const count = (hasHook ? 1 : 0) + (hasHeart ? 1 : 0);
  return {
    current: count,
    target: 2,
    label: `Tesoros en la Guarida: ${count}/2 (Anzuelo ${hasHook ? '✓' : '✗'} · Corazón ${hasHeart ? '✓' : '✗'})`,
    readyToWin: hasHook && hasHeart,
  };
}

export function hasTamatoaSomethingShinyAtLocation(loc: LocationState): boolean {
  return (loc.fateItems ?? []).some((i) => i.defId === 'tm_f_something_shiny');
}

export function hasTamatoaUnattachedHook(player: PlayerState): boolean {
  return player.locations.some((l) => l.items.some((i) => i.defId === 'tm_mauis_hook'));
}

export function getTamatoaHeroStrengthMod(location: LocationState): number {
  if (location.allies.some((a) => a.defId === 'tm_sloth_monster')) {
    return -1;
  }
  return 0;
}

function drawTopMauiCard(
  player: PlayerState,
  seed: number
): { player: PlayerState; card: FateCardInstance | null; nextSeed: number } {
  let deck = [...(player.mauiDeck ?? [])];
  let discard = [...(player.mauiDiscard ?? [])];
  let s = seed;
  if (deck.length === 0) {
    if (discard.length === 0) return { player, card: null, nextSeed: s };
    const sh = nvShuffle(discard, s);
    deck = sh.shuffled;
    discard = [];
    s = sh.nextSeed;
  }
  const card = deck.shift() ?? null;
  return {
    player: { ...player, mauiDeck: deck, mauiDiscard: discard },
    card,
    nextSeed: s,
  };
}

export function resolveMauiCardEffect(
  state: GameState,
  playerIndex: number,
  card: FateCardInstance
): GameState {
  let cur = state;
  let player = cur.players[playerIndex];
  // Put card in mauiDiscard
  player = { ...player, mauiDiscard: [...(player.mauiDiscard ?? []), card] };
  cur = nvReplacePlayer(cur, playerIndex, player);

  switch (card.effectKey) {
    case 'tm_m_beetle_maui': {
      const allAllies: CardInstance[] = [];
      player.locations.forEach((l) => allAllies.push(...l.allies));
      const sh = nvShuffle(allAllies, cur.rngSeed);
      const newLocs = player.locations.map((l) => ({ ...l, allies: [] as CardInstance[] }));
      sh.shuffled.forEach((a, i) => {
        newLocs[i % newLocs.length].allies.push(a);
      });
      return nvLog(
        nvReplacePlayer({ ...cur, rngSeed: sh.nextSeed }, playerIndex, {
          ...player,
          locations: newLocs,
        }),
        playerIndex,
        'Maui Escarabajo redistribuyó todos los Aliados al azar entre las locaciones.',
        'fate'
      );
    }
    case 'tm_m_fish_maui': {
      const conds = player.hand.filter((c) => c.type === 'condition');
      const nextP: PlayerState = {
        ...player,
        power: player.power + conds.length,
        hand: player.hand.filter((c) => c.type !== 'condition'),
        villainDiscard: [...player.villainDiscard, ...conds],
      };
      return nvLog(
        nvReplacePlayer(cur, playerIndex, nextP),
        playerIndex,
        `Maui Pez: Tamatoa gana ${conds.length} Poder y descarta ${conds.length} Condición(es).`,
        'fate'
      );
    }
    case 'tm_m_heihei_maui': {
      cur = nvLog(
        cur,
        playerIndex,
        'Maui Heihei: se revelan y juegan las siguientes 2 cartas del mazo de Maui.',
        'fate'
      );
      for (let i = 0; i < 2; i++) {
        const dr = drawTopMauiCard(cur.players[playerIndex], cur.rngSeed);
        cur = nvReplacePlayer({ ...cur, rngSeed: dr.nextSeed }, playerIndex, dr.player);
        if (dr.card) {
          cur = resolveMauiCardEffect(cur, playerIndex, dr.card);
        }
      }
      return cur;
    }
    case 'tm_m_lizard_maui': {
      const allies: Array<{ locIdx: number; ally: CardInstance }> = [];
      player.locations.forEach((l, li) => l.allies.forEach((a) => allies.push({ locIdx: li, ally: a })));
      if (allies.length === 0) {
        return nvLog(cur, playerIndex, 'Maui Lagarto: no hay Aliados para descartar.', 'fate');
      }
      // Discard weakest ally automatically or prompt
      const target = allies[0];
      const str = (target.ally.strength ?? 0) + (target.ally.strengthMod ?? 0);
      let nextP = nvUpdateLocation(player, target.locIdx, (l) => ({
        ...l,
        allies: l.allies.filter((a) => a.uid !== target.ally.uid),
      }));
      nextP = {
        ...nextP,
        power: nextP.power + Math.max(0, str),
        villainDiscard: [...nextP.villainDiscard, target.ally],
      };
      return nvLog(
        nvReplacePlayer(cur, playerIndex, nextP),
        playerIndex,
        `Maui Lagarto descartó a ${target.ally.name} y Tamatoa ganó ${str} de Poder.`,
        'fate'
      );
    }
    case 'tm_m_pig_maui': {
      const lost = Math.min(3, player.power);
      const dr = nvDrawVillainCards({ ...player, power: player.power - lost }, 4, cur.rngSeed);
      return nvLog(
        nvReplacePlayer({ ...cur, rngSeed: dr.nextSeed }, playerIndex, dr.player),
        playerIndex,
        `Maui Cerdo: Tamatoa pierde ${lost} de Poder y roba ${dr.drawn.length} cartas.`,
        'fate'
      );
    }
    case 'tm_m_reindeer_maui': {
      const drF = nvDrawFateCards(player, 2, cur.rngSeed);
      let nextP: PlayerState = {
        ...drF.player,
        fateDiscard: [...drF.player.fateDiscard, ...drF.drawn],
      };
      const millV = nextP.villainDeck.slice(0, 2);
      nextP = {
        ...nextP,
        villainDeck: nextP.villainDeck.slice(2),
        villainDiscard: [...nextP.villainDiscard, ...millV],
      };
      return nvLog(
        nvReplacePlayer({ ...cur, rngSeed: drF.nextSeed }, playerIndex, nextP),
        playerIndex,
        `Maui Reno descartó ${drF.drawn.length} de Destino y ${millV.length} de Villano.`,
        'fate'
      );
    }
    case 'tm_m_sea_star_maui': {
      const nextP = { ...player, tmCanStayNextTurn: true };
      return nvLog(
        nvReplacePlayer(cur, playerIndex, nextP),
        playerIndex,
        'Maui Estrella de Mar: en el próximo turno Tamatoa no está obligado a moverse.',
        'fate'
      );
    }
    case 'tm_m_shark_head_maui': {
      const nextP: PlayerState = {
        ...player,
        locations: player.locations.map((l) => ({
          ...l,
          allies: l.allies.map((a) => ({ ...a, tempStrengthMod: (a.tempStrengthMod ?? 0) + 2 })),
          heroes: l.heroes.map((h) => ({ ...h, tempStrengthMod: (h.tempStrengthMod ?? 0) + 1 })),
        })),
      };
      return nvLog(
        nvReplacePlayer(cur, playerIndex, nextP),
        playerIndex,
        'Maui Cabeza de Tiburón: todos los Aliados +2 Fuerza y todos los Héroes +1 Fuerza.',
        'fate'
      );
    }
    case 'tm_m_shark_tail_maui': {
      const nextP: PlayerState = {
        ...player,
        locations: player.locations.map((l) => ({
          ...l,
          allies: l.allies.map((a) => ({ ...a, tempStrengthMod: (a.tempStrengthMod ?? 0) + 1 })),
          heroes: l.heroes.map((h) => ({ ...h, tempStrengthMod: (h.tempStrengthMod ?? 0) + 2 })),
        })),
      };
      return nvLog(
        nvReplacePlayer(cur, playerIndex, nextP),
        playerIndex,
        'Maui Cola de Tiburón: todos los Aliados +1 Fuerza y todos los Héroes +2 Fuerza.',
        'fate'
      );
    }
    case 'tm_m_shark_maui': {
      const millV = player.villainDeck.slice(0, 2);
      const nextP: PlayerState = {
        ...player,
        villainDeck: player.villainDeck.slice(2),
        villainDiscard: [...player.villainDiscard, ...millV],
      };
      return nvLog(
        nvReplacePlayer(cur, playerIndex, nextP),
        playerIndex,
        `Maui Tiburón descartó ${millV.length} cartas superiores del mazo de Villano.`,
        'fate'
      );
    }
    default:
      return cur;
  }
}

export function onTamatoaStartTurnBeforeMove(state: GameState, playerIndex: number): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'tamatoa') return state;
  const hasMaui = Boolean(nvFindHero(player, (h) => h.defId === 'tm_f_maui'));
  if (!hasMaui) return state;
  const dr = drawTopMauiCard(player, state.rngSeed);
  const nextState = nvReplacePlayer({ ...state, rngSeed: dr.nextSeed }, playerIndex, dr.player);
  if (!dr.card) return nextState;
  return resolveMauiCardEffect(nextState, playerIndex, dr.card);
}

export function onTamatoaHeroDefeated(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  hero: FateCardInstance
): GameState {
  let cur = state;
  let player = cur.players[playerIndex];
  if (player.villainId !== 'tamatoa') return cur;

  // Moana defeated -> Heart of Te Fiti moves to Tamatoa's side as a Villain-side Item!
  const heart = hero.attachedItems?.find((i) => i.defId === 'tm_f_heart_of_te_fiti');
  if (heart) {
    const asVillainItem: CardInstance = {
      uid: heart.uid,
      defId: heart.defId,
      name: heart.name,
      type: 'item',
      cost: 0,
      requiresLocation: true,
      effectKey: heart.effectKey,
      description: heart.description,
    };
    player = nvUpdateLocation(player, locIdx, (l) => ({
      ...l,
      items: [...l.items, asVillainItem],
    }));
    player = {
      ...player,
      fateDiscard: player.fateDiscard.filter((c) => c.uid !== heart.uid),
    };
    cur = nvLog(
      nvReplacePlayer(cur, playerIndex, player),
      playerIndex,
      `El Corazón de Te Fiti pasa al lado de Tamatoa en ${player.locations[locIdx].name}.`,
      'action'
    );
  }

  // Maui defeated -> Maui's Hook returns to Tamatoa's side in same location!
  const hook = hero.stolenItems?.find((i) => i.defId === 'tm_mauis_hook');
  if (hook) {
    player = cur.players[playerIndex];
    player = nvUpdateLocation(player, locIdx, (l) => ({
      ...l,
      items: [...l.items, hook],
    }));
    player = {
      ...player,
      villainDiscard: player.villainDiscard.filter((c) => c.uid !== hook.uid),
    };
    cur = nvLog(
      nvReplacePlayer(cur, playerIndex, player),
      playerIndex,
      `El Anzuelo de Maui regresa al lado de Tamatoa en ${player.locations[locIdx].name}.`,
      'action'
    );
  }

  return checkTamatoaInstantWin(cur, playerIndex);
}

export function onTamatoaEndTurn(state: GameState, playerIndex: number): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'tamatoa') return state;
  let nextP = { ...player };
  // Discard Something Shiny if Tamatoa ends turn at that location
  if (nextP.currentLocation >= 0) {
    const loc = nextP.locations[nextP.currentLocation];
    const shiny = (loc.fateItems ?? []).filter((i) => i.defId === 'tm_f_something_shiny');
    if (shiny.length > 0) {
      nextP = nvUpdateLocation(nextP, nextP.currentLocation, (l) => ({
        ...l,
        fateItems: (l.fateItems ?? []).filter((i) => i.defId !== 'tm_f_something_shiny'),
      }));
      nextP = { ...nextP, fateDiscard: [...nextP.fateDiscard, ...shiny] };
    }
  }
  // Rotate next-turn flags
  nextP = {
    ...nextP,
    tmActiveCostDiscount: nextP.tmNextTurnCostDiscount ?? 0,
    tmNextTurnCostDiscount: 0,
    tmCanStayThisTurn: Boolean(nextP.tmCanStayNextTurn),
    tmCanStayNextTurn: false,
  };
  return nvReplacePlayer(state, playerIndex, nextP);
}

export function handleTamatoaPlayCard(
  state: GameState,
  playerIndex: number,
  card: CardInstance
): GameState | null {
  const player = state.players[playerIndex];
  switch (card.effectKey) {
    case 'tm_mauis_hook':
      return checkTamatoaInstantWin(state, playerIndex);
    case 'tm_bait': {
      const heroCount = player.locations.reduce((s, l) => s + l.heroes.length, 0);
      if (heroCount === 0) {
        return nvLog(state, playerIndex, 'Carnada: no hay Héroes en tu Reino.', 'action');
      }
      const dr = nvDrawVillainCards(player, heroCount, state.rngSeed);
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: dr.nextSeed }, playerIndex, dr.player),
        playerIndex,
        `Carnada: Tamatoa roba ${dr.drawn.length} carta(s).`,
        'action'
      );
    }
    case 'tm_nice_and_shiny': {
      const sh = nvShuffle([...(player.mauiDeck ?? []), ...(player.mauiDiscard ?? [])], state.rngSeed);
      const nextP: PlayerState = {
        ...player,
        power: player.power + 2,
        mauiDeck: sh.shuffled,
        mauiDiscard: [],
      };
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: sh.nextSeed }, playerIndex, nextP),
        playerIndex,
        'Lindo y Brillante: Tamatoa gana 2 Poder y baraja el descarte de Maui en su mazo.',
        'action'
      );
    }
    case 'tm_tell_you_in_song': {
      const toShuffle = player.villainDiscard.slice(-3);
      const remainingDiscard = player.villainDiscard.slice(0, Math.max(0, player.villainDiscard.length - 3));
      const sh = nvShuffle([...player.villainDeck, ...toShuffle], state.rngSeed);
      const dr = nvDrawVillainCards(
        { ...player, villainDeck: sh.shuffled, villainDiscard: remainingDiscard },
        2,
        sh.nextSeed
      );
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: dr.nextSeed }, playerIndex, dr.player),
        playerIndex,
        `Te Lo Diré Cantando barajó ${toShuffle.length} carta(s) y robó ${dr.drawn.length}.`,
        'action'
      );
    }
    case 'tm_not_exactly_maui_time': {
      const dr = drawTopMauiCard(player, state.rngSeed);
      const nextState = nvReplacePlayer({ ...state, rngSeed: dr.nextSeed }, playerIndex, dr.player);
      if (!dr.card) return nextState;
      return {
        ...nextState,
        pending: nvMakeChoice({
          villainId: 'tamatoa',
          actorPlayerIndex: playerIndex,
          title: `No Es Exactamente la Hora de Maui — ${dr.card.name}`,
          subtitle: dr.card.description,
          cardName: dr.card.name,
          cardDefId: dr.card.defId,
          options: [
            { id: 'play', label: `Jugar ${dr.card.name}` },
            { id: 'discard', label: `Descartar ${dr.card.name}` },
          ],
          handlerKey: 'tm_not_exactly_maui_choice',
          context: { playerIndex, mauiCard: dr.card },
        }),
      };
    }
    case 'tm_crustacean_power_creation': {
      // Shuffle fateDiscard if desired (automatically shuffle if Heart not in deck), reveal 4, play items
      const sh = nvShuffle([...player.fateDeck, ...player.fateDiscard], state.rngSeed);
      const pWithDeck: PlayerState = { ...player, fateDeck: sh.shuffled, fateDiscard: [] };
      const dr = nvDrawFateCards(pWithDeck, 4, sh.nextSeed);
      const items = dr.drawn.filter((c) => c.type === 'item');
      const rest = dr.drawn.filter((c) => c.type !== 'item');
      let nextP: PlayerState = {
        ...dr.player,
        fateDiscard: [...dr.player.fateDiscard, ...rest],
      };
      let nextState = nvReplacePlayer({ ...state, rngSeed: dr.nextSeed }, playerIndex, nextP);
      // Place each revealed item in a different location (preferring Guarida for Heart)
      let usedLocs: number[] = [];
      for (const it of items) {
        const destIdx = it.defId === 'tm_f_heart_of_te_fiti' && !usedLocs.includes(2)
          ? 2
          : [0, 1, 3, 2].find((i) => !usedLocs.includes(i)) ?? 0;
        usedLocs.push(destIdx);
        if (it.defId === 'tm_f_heart_of_te_fiti') {
          nextState = playHeartOfTeFitiAtLocation(nextState, playerIndex, it, destIdx);
        } else {
          const curP = nextState.players[playerIndex];
          nextState = nvReplacePlayer(
            nextState,
            playerIndex,
            nvUpdateLocation(curP, destIdx, (l) => ({
              ...l,
              fateItems: [...(l.fateItems ?? []), it],
            }))
          );
        }
      }
      return nvLog(
        nextState,
        playerIndex,
        `Crustáceo con el Poder de la Creación reveló 4 cartas de Destino y jugó ${items.length} Objeto(s).`,
        'action'
      );
    }
    case 'tm_powerless': {
      const heroes: Array<{ locIdx: number; hero: FateCardInstance }> = [];
      player.locations.forEach((l, li) => l.heroes.forEach((h) => heroes.push({ locIdx: li, hero: h })));
      if (heroes.length === 0) return state;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'tamatoa',
          actorPlayerIndex: playerIndex,
          title: 'Sin Poder',
          subtitle: 'Elige un Héroe para colocarle -3 de Fuerza.',
          cardName: card.name,
          cardDefId: card.defId,
          options: heroes.map(({ locIdx: li, hero }) => ({
            id: `${li}:${hero.uid}`,
            label: hero.name,
            sublabel: `En ${player.locations[li].name} (Fuerza ${hero.strength ?? 1})`,
          })),
          handlerKey: 'tm_powerless_apply',
          context: { playerIndex },
        }),
      };
    }
    case 'tm_look_like_seafood': {
      const heroes: Array<{ locIdx: number; hero: FateCardInstance; cost: number }> = [];
      player.locations.forEach((l, li) => {
        if (hasTamatoaSomethingShinyAtLocation(l)) return;
        l.heroes.forEach((h) => {
          const cost = Math.max(0, (h.strength ?? 1) + (h.strengthMod ?? 0) + getTamatoaHeroStrengthMod(l));
          if (cost <= player.power) {
            heroes.push({ locIdx: li, hero: h, cost });
          }
        });
      });
      if (heroes.length === 0) {
        return nvLog(state, playerIndex, 'Pareces Marisco: no hay ningún Héroe pagable/derrotable.', 'action');
      }
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'tamatoa',
          actorPlayerIndex: playerIndex,
          title: 'Pareces Marisco',
          subtitle: 'Paga Poder igual a la Fuerza del Héroe para derrotarlo.',
          cardName: card.name,
          cardDefId: card.defId,
          options: heroes.map(({ locIdx: li, hero, cost }) => ({
            id: `${li}:${hero.uid}:${cost}`,
            label: `${hero.name} (Coste ${cost} Poder)`,
            sublabel: `En ${player.locations[li].name}`,
          })),
          handlerKey: 'tm_seafood_defeat',
          context: { playerIndex },
        }),
      };
    }
    case 'tm_trapped': {
      const nextP = { ...player, ignoreHeroCoverThisTurn: true };
      return nvLog(
        nvReplacePlayer(state, playerIndex, nextP),
        playerIndex,
        'Atrapada: puedes realizar acciones cubiertas por Héroes este turno.',
        'action'
      );
    }
    default:
      return null;
  }
}

export function playHeartOfTeFitiAtLocation(
  state: GameState,
  targetIndex: number,
  heartCard: FateCardInstance,
  locIdx: number
): GameState {
  const target = state.players[targetIndex];
  // Search for Moana
  const ext = nvExtractFateCardFromZones(target, 'tm_f_moana', state.rngSeed);
  if (ext.card) {
    const moanaWithHeart: FateCardInstance = {
      ...ext.card,
      attachedItems: [...(ext.card.attachedItems ?? []), heartCard],
    };
    const nextP = nvUpdateLocation(ext.player, locIdx, (l) => ({
      ...l,
      heroes: [...l.heroes, moanaWithHeart],
    }));
    return nvLog(
      nvReplacePlayer({ ...state, rngSeed: ext.nextSeed }, targetIndex, nextP),
      targetIndex,
      `Corazón de Te Fiti se adjunta a Moana en ${nextP.locations[locIdx].name}.`,
      'fate'
    );
  }
  // If Moana somehow not found, place on Tamatoa's side
  const asItem: CardInstance = {
    uid: heartCard.uid,
    defId: heartCard.defId,
    name: heartCard.name,
    type: 'item',
    cost: 0,
    requiresLocation: true,
    effectKey: heartCard.effectKey,
    description: heartCard.description,
  };
  const nextP = nvUpdateLocation(target, locIdx, (l) => ({
    ...l,
    items: [...l.items, asItem],
  }));
  return checkTamatoaInstantWin(nvReplacePlayer(state, targetIndex, nextP), targetIndex);
}

export function handleTamatoaFateCard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  card: FateCardInstance,
  locIdx?: number
): GameState | null {
  const target = state.players[targetIndex];
  switch (card.effectKey) {
    case 'tm_still_upside_down': {
      const loss = Math.ceil(target.power / 2);
      return nvLog(
        nvReplacePlayer(state, targetIndex, { ...target, power: Math.max(0, target.power - loss) }),
        actorIndex,
        `Aún Boca Arriba: Tamatoa pierde ${loss} de Poder.`,
        'fate'
      );
    }
    case 'tm_something_shiny': {
      const dest = locIdx ?? 2;
      const nextP = nvUpdateLocation(target, dest, (l) => ({
        ...l,
        fateItems: [...(l.fateItems ?? []), card],
      }));
      return nvLog(
        nvReplacePlayer(state, targetIndex, nextP),
        actorIndex,
        `Algo Brillante se coloca en ${nextP.locations[dest].name} (cubre acciones y protege Héroes).`,
        'fate'
      );
    }
    case 'tm_heart_of_te_fiti': {
      return playHeartOfTeFitiAtLocation(state, targetIndex, card, locIdx ?? 0);
    }
    case 'tm_maui_time': {
      // Find Maui and Maui's Hook from any zone and attach Hook to Maui
      const extMaui = nvExtractFateCardFromZones(target, 'tm_f_maui', state.rngSeed);
      let nextP = extMaui.player;
      let seed = extMaui.nextSeed;
      let hook: CardInstance | undefined;
      // Search hook in realm, hand, deck, discard
      for (let i = 0; i < nextP.locations.length; i++) {
        const idx = nextP.locations[i].items.findIndex((it) => it.defId === 'tm_mauis_hook');
        if (idx >= 0) {
          hook = nextP.locations[i].items[idx];
          nextP = nvUpdateLocation(nextP, i, (l) => ({
            ...l,
            items: l.items.filter((_, ii) => ii !== idx),
          }));
          break;
        }
      }
      if (!hook) {
        const hi = nextP.hand.findIndex((c) => c.defId === 'tm_mauis_hook');
        if (hi >= 0) {
          hook = nextP.hand[hi];
          nextP = { ...nextP, hand: nextP.hand.filter((_, i) => i !== hi) };
        }
      }
      if (!hook) {
        const di = nextP.villainDeck.findIndex((c) => c.defId === 'tm_mauis_hook');
        if (di >= 0) {
          hook = nextP.villainDeck[di];
          const sh = nvShuffle(
            nextP.villainDeck.filter((_, i) => i !== di),
            seed
          );
          seed = sh.nextSeed;
          nextP = { ...nextP, villainDeck: sh.shuffled };
        }
      }
      if (!hook) {
        const disci = nextP.villainDiscard.findIndex((c) => c.defId === 'tm_mauis_hook');
        if (disci >= 0) {
          hook = nextP.villainDiscard[disci];
          nextP = { ...nextP, villainDiscard: nextP.villainDiscard.filter((_, i) => i !== disci) };
        }
      }
      if (extMaui.card) {
        const mauiWithHook: FateCardInstance = hook
          ? { ...extMaui.card, stolenItems: [...(extMaui.card.stolenItems ?? []), hook] }
          : extMaui.card;
        const dest = locIdx ?? 2;
        nextP = nvUpdateLocation(nextP, dest, (l) => ({
          ...l,
          heroes: [...l.heroes, mauiWithHook],
        }));
      }
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: seed }, targetIndex, nextP),
        actorIndex,
        '¡Hora de Maui! invoca a Maui y le adjunta el Anzuelo de Maui.',
        'fate'
      );
    }
    case 'tm_moana': {
      if (locIdx === undefined) return state;
      const loc = target.locations[locIdx];
      const heartItem = loc.items.find((i) => i.defId === 'tm_f_heart_of_te_fiti');
      if (!heartItem) return state;
      const asFate: FateCardInstance = {
        uid: heartItem.uid,
        defId: heartItem.defId,
        name: heartItem.name,
        type: 'item',
        description: heartItem.description,
        effectKey: heartItem.effectKey,
      };
      const nextP = nvUpdateLocation(target, locIdx, (l) => ({
        ...l,
        items: l.items.filter((i) => i.uid !== heartItem.uid),
        heroes: l.heroes.map((h) =>
          h.uid === card.uid ? { ...h, attachedItems: [...(h.attachedItems ?? []), asFate] } : h
        ),
      }));
      return nvLog(
        nvReplacePlayer(state, targetIndex, nextP),
        actorIndex,
        'Moana recupera y se adjunta el Corazón de Te Fiti.',
        'fate'
      );
    }
    default:
      return null;
  }
}

export function resolveTamatoaChoice(
  state: GameState,
  handlerKey: string,
  optionId: string,
  context: Record<string, unknown>
): GameState | null {
  if (!handlerKey.startsWith('tm_')) return null;
  const base = { ...state, pending: null };
  const playerIndex = (context.playerIndex as number) ?? state.activePlayerIndex;
  const player = base.players[playerIndex];

  if (optionId === '__skip__') return base;

  switch (handlerKey) {
    case 'tm_not_exactly_maui_choice': {
      const mauiCard = context.mauiCard as FateCardInstance;
      if (optionId === 'play') {
        return resolveMauiCardEffect(base, playerIndex, mauiCard);
      }
      const nextP = { ...player, mauiDiscard: [...(player.mauiDiscard ?? []), mauiCard] };
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Tamatoa descartó ${mauiCard.name} del mazo de Maui.`,
        'action'
      );
    }
    case 'tm_powerless_apply': {
      const [liStr, heroUid] = optionId.split(':');
      const li = Number(liStr);
      const nextP = nvUpdateLocation(player, li, (l) => ({
        ...l,
        heroes: l.heroes.map((h) =>
          h.uid === heroUid ? { ...h, strengthMod: (h.strengthMod ?? 0) - 3 } : h
        ),
      }));
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        'Sin Poder colocó -3 de Fuerza sobre el Héroe elegido.',
        'action'
      );
    }
    case 'tm_seafood_defeat': {
      const [liStr, heroUid, costStr] = optionId.split(':');
      const li = Number(liStr);
      const cost = Number(costStr);
      const hero = player.locations[li]?.heroes.find((h) => h.uid === heroUid);
      if (!hero || player.power < cost) return base;
      let nextP: PlayerState = {
        ...player,
        power: player.power - cost,
        fateDiscard: [...player.fateDiscard, hero],
      };
      nextP = nvUpdateLocation(nextP, li, (l) => ({
        ...l,
        heroes: l.heroes.filter((h) => h.uid !== heroUid),
      }));
      const nextState = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Pareces Marisco derrotó a ${hero.name} por ${cost} de Poder.`,
        'action'
      );
      return onTamatoaHeroDefeated(nextState, playerIndex, li, hero);
    }
    default:
      return base;
  }
}
