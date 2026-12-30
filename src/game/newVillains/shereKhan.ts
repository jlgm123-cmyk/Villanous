import { pluralize } from '../spanish';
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

export const SK_MAX_FIRE_TOKENS = 4;

export function getSkFireTokensCount(player: PlayerState): number {
  return (player.skFireTokens ?? []).length;
}

export function getSkFireTokensAtLocation(player: PlayerState, locIdx: number) {
  return (player.skFireTokens ?? []).filter((t) => t.locationIndex === locIdx);
}

export function isSkSlotCoveredByFire(
  player: PlayerState,
  locIdx: number,
  slotId: string
): boolean {
  return (player.skFireTokens ?? []).some(
    (t) => t.locationIndex === locIdx && t.actionId === slotId
  );
}

export function hasSkKaasEyesAtCurrentLocation(player: PlayerState): boolean {
  if (player.villainId !== 'shere_khan' || player.currentLocation < 0) return false;
  if (player.usedKaasEyesThisTurn) return false;
  const loc = player.locations[player.currentLocation];
  if (!loc || loc.heroes.length === 0) return false;
  return loc.allies.some(
    (a) =>
      a.defId === 'sk_kaa' &&
      (a.attachedItems ?? []).some((it) => it.defId === 'sk_kaas_eyes')
  );
}

export function getSkObjectiveProgress(player: PlayerState): ObjectiveProgress {
  const fireCount = getSkFireTokensCount(player);
  const mowgli = nvFindHero(player, (h) => h.defId === 'sk_f_mowgli');
  if (!mowgli) {
    return {
      current: Math.max(0, SK_MAX_FIRE_TOKENS - fireCount),
      target: SK_MAX_FIRE_TOKENS + 1,
      label: `Busca a Mowgli · Fuego: ${fireCount}/4`,
      readyToWin: false,
    };
  }
  return {
    current: fireCount === 0 ? SK_MAX_FIRE_TOKENS : SK_MAX_FIRE_TOKENS - fireCount,
    target: SK_MAX_FIRE_TOKENS + 1,
    label:
      fireCount === 0
        ? `¡Vence a Mowgli en ${player.locations[mowgli.locIdx].name}!`
        : `Mowgli en juego · Quita ${fireCount} Fuego(s)`,
    readyToWin: fireCount === 0,
  };
}

export function addSkFireTokenAtLocation(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  preferredActionId?: string
): GameState {
  const player = state.players[playerIndex];
  const tokens = [...(player.skFireTokens ?? [])];
  if (tokens.length >= SK_MAX_FIRE_TOKENS) {
    return nvLog(
      state,
      playerIndex,
      'Las 4 fichas de Fuego ya están en el Reino de Shere Khan.',
      'fate'
    );
  }
  const loc = player.locations[locIdx];
  if (!loc || loc.actions.length === 0) return state;
  const actionId =
    preferredActionId && loc.actions.some((a) => a.id === preferredActionId)
      ? preferredActionId
      : loc.actions.find((a) => !tokens.some((t) => t.locationIndex === locIdx && t.actionId === a.id))
          ?.id ?? loc.actions[0].id;
  tokens.push({ id: `fire_${state.nextUid}`, locationIndex: locIdx, actionId });
  const next = nvReplacePlayer(
    { ...state, nextUid: state.nextUid + 1 },
    playerIndex,
    { ...player, skFireTokens: tokens }
  );
  return nvLog(
    next,
    playerIndex,
    `Se coloca una ficha de Fuego en ${loc.name} (${tokens.length}/4 en juego).`,
    'fate'
  );
}

/** Baloo passive: intercepts defeat of ANY other Hero */
export function checkSkBalooIntercept(
  state: GameState,
  playerIndex: number,
  hero: FateCardInstance
): { intercepted: boolean; state: GameState } {
  const player = state.players[playerIndex];
  if (player.villainId !== 'shere_khan') return { intercepted: false, state };
  if (hero.defId === 'sk_f_baloo') return { intercepted: false, state };
  const balooEntry = nvFindHero(player, (h) => h.defId === 'sk_f_baloo');
  if (!balooEntry) return { intercepted: false, state };

  const newTokens = (balooEntry.hero.balooPowerTokens ?? 0) + 1;
  let nextPlayer: PlayerState;
  let msg: string;
  if (newTokens >= 3) {
    nextPlayer = nvUpdateLocation(player, balooEntry.locIdx, (l) => ({
      ...l,
      heroes: l.heroes.filter((h) => h.uid !== balooEntry.hero.uid),
    }));
    nextPlayer = {
      ...nextPlayer,
      fateDiscard: [
        ...nextPlayer.fateDiscard,
        { ...balooEntry.hero, balooPowerTokens: 0 },
      ],
    };
    msg = `Baloo absorbe la derrota de ${hero.name}, alcanza 3 fichas de Poder y se descarta.`;
  } else {
    nextPlayer = nvUpdateLocation(player, balooEntry.locIdx, (l) => ({
      ...l,
      heroes: l.heroes.map((h) =>
        h.uid === balooEntry.hero.uid ? { ...h, balooPowerTokens: newTokens } : h
      ),
    }));
    msg = `Baloo absorbe la derrota de ${hero.name} (${newTokens}/3 fichas de Poder sobre Baloo).`;
  }
  return {
    intercepted: true,
    state: nvLog(nvReplacePlayer(state, playerIndex, nextPlayer), playerIndex, msg, 'fate'),
  };
}

/** Check instant victory when Mowgli is defeated */
export function onSkHeroDefeated(
  state: GameState,
  playerIndex: number,
  hero: FateCardInstance
): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'shere_khan') return state;
  if (hero.defId === 'sk_f_mowgli') {
    if (getSkFireTokensCount(player) === 0) {
      return nvWinGame(
        state,
        playerIndex,
        'Shere Khan derrotó a Mowgli sin ninguna ficha de Fuego en su Reino.'
      );
    }
    return nvLog(
      state,
      playerIndex,
      `Mowgli fue derrotado, pero aún quedan ${pluralize(getSkFireTokensCount(player), 'ficha', 'fichas')} de Fuego en el Reino.`,
      'action'
    );
  }
  return state;
}

export function getSkAllyStrengthMod(ally: CardInstance): number {
  if (ally.defId === 'sk_kaa') {
    return (ally.attachedItems?.length ?? 0) * 2;
  }
  return 0;
}

export function handleSkPlayCard(
  state: GameState,
  playerIndex: number,
  card: CardInstance
): GameState | null {
  const player = state.players[playerIndex];
  switch (card.effectKey) {
    case 'sk_its_me_shere_khan': {
      const locIdx = player.currentLocation;
      const atLoc = getSkFireTokensAtLocation(player, locIdx);
      if (atLoc.length === 0) {
        return nvLog(state, playerIndex, 'No hay fichas de Fuego en la locación actual.', 'action');
      }
      const removeId = atLoc[0].id;
      const nextP = {
        ...player,
        skFireTokens: (player.skFireTokens ?? []).filter((t) => t.id !== removeId),
      };
      return nvLog(
        nvReplacePlayer(state, playerIndex, nextP),
        playerIndex,
        `Soy Yo, Shere Khan retira 1 ficha de Fuego de ${player.locations[locIdx].name}.`,
        'action'
      );
    }
    case 'sk_bravo_bravo': {
      const nextP = { ...player, ignoreHeroCoverThisTurn: true };
      return nvLog(
        nvReplacePlayer(state, playerIndex, nextP),
        playerIndex,
        '¡Bravo! ¡Bravo!: puedes usar acciones cubiertas en tu locación este turno.',
        'action'
      );
    }
    case 'sk_young_and_helpless': {
      const allyCount = player.locations.reduce((s, l) => s + l.allies.length, 0);
      const hasHeroAndAllyLoc =
        player.locations.some((l) => l.heroes.length > 0) &&
        player.locations.some((l) => l.allies.length > 0);
      const options = [
        {
          id: 'gain_power',
          label: `Ganar ${allyCount} de Poder`,
          sublabel: '1 Poder por cada Aliado en tu Reino',
        },
        {
          id: 'move_hero',
          label: 'Mover un Héroe a una locación con Aliado',
          disabled: !hasHeroAndAllyLoc,
        },
      ];
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: playerIndex,
          title: 'Joven e Indefenso',
          subtitle: 'Elige qué efecto aplicar',
          cardName: card.name,
          cardDefId: card.defId,
          options,
          handlerKey: 'sk_young_and_helpless',
          context: { playerIndex },
        }),
      };
    }
    case 'sk_hey_cuz': {
      let deck = [...player.villainDeck];
      let discard = [...player.villainDiscard];
      let seed = state.rngSeed;
      const revealed: CardInstance[] = [];
      let foundAlly: CardInstance | null = null;
      while (true) {
        if (deck.length === 0) {
          if (discard.length === 0) break;
          const sh = nvShuffle(discard, seed);
          deck = sh.shuffled;
          discard = [];
          seed = sh.nextSeed;
        }
        const top = deck.shift();
        if (!top) break;
        if (top.type === 'ally') {
          foundAlly = top;
          break;
        }
        revealed.push(top);
      }
      discard = [...discard, ...revealed];
      const nextP: PlayerState = { ...player, villainDeck: deck, villainDiscard: discard };
      let nextState = nvReplacePlayer({ ...state, rngSeed: seed }, playerIndex, nextP);
      if (!foundAlly) {
        return nvLog(nextState, playerIndex, '¡Hola, Primo!: no se encontró ningún Aliado.', 'action');
      }
      const options = nextP.locations.map((l, idx) => ({
        id: String(idx),
        label: l.name,
        sublabel: `Jugar gratis a ${foundAlly!.name} aquí`,
      }));
      return {
        ...nextState,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: playerIndex,
          title: `¡Hola, Primo! — ${foundAlly.name}`,
          subtitle: `Se descartaron ${pluralize(revealed.length, 'carta', 'cartas')}. Elige dónde jugar gratis a ${foundAlly.name}.`,
          cardName: foundAlly.name,
          cardDefId: foundAlly.defId,
          options,
          allowSkip: true,
          skipLabel: 'Descartar Aliado',
          handlerKey: 'sk_hey_cuz_place',
          context: { playerIndex, allyCard: foundAlly },
        }),
      };
    }
    case 'sk_inform_me_first': {
      const drawn = nvDrawFateCards(player, 3, state.rngSeed);
      const nextP: PlayerState = {
        ...drawn.player,
        fateDiscard: [...drawn.player.fateDiscard, ...drawn.drawn],
      };
      let nextState = nvReplacePlayer({ ...state, rngSeed: drawn.nextSeed }, playerIndex, nextP);
      nextState = nvLog(
        nextState,
        playerIndex,
        `Me Informarás a Mí Primero descartó ${pluralize(drawn.drawn.length, 'carta', 'cartas')} de Destino.`,
        'action'
      );
      if (nextP.fateDiscard.length === 0) return nextState;
      return {
        ...nextState,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: playerIndex,
          title: 'Me Informarás a Mí Primero',
          subtitle: 'Puedes barajar 1 carta del descarte de Destino de vuelta al mazo.',
          cardName: card.name,
          cardDefId: card.defId,
          options: nextP.fateDiscard.map((c) => ({
            id: c.uid,
            label: c.name,
            sublabel: c.type === 'hero' ? `Héroe (Fuerza ${c.strength ?? 1})` : 'Efecto',
          })),
          allowSkip: true,
          skipLabel: 'No barajar ninguna',
          handlerKey: 'sk_inform_me_first_shuffle',
          context: { playerIndex },
        }),
      };
    }
    case 'sk_pick_up_his_trail': {
      const mowgli = nvFindHero(player, (h) => h.defId === 'sk_f_mowgli');
      if (mowgli) {
        const heroOptions: Array<{ id: string; label: string; sublabel: string }> = [];
        player.locations.forEach((l, li) => {
          l.heroes.forEach((h) => {
            heroOptions.push({
              id: `${li}:${h.uid}`,
              label: h.name,
              sublabel: `En ${l.name} (Fuerza ${h.strength ?? 1})`,
            });
          });
        });
        return {
          ...state,
          pending: nvMakeChoice({
            villainId: 'shere_khan',
            actorPlayerIndex: playerIndex,
            title: 'Seguro que Encuentro su Rastro',
            subtitle: 'Mowgli está en tu Reino: elige qué Héroe derrotar.',
            cardName: card.name,
            cardDefId: card.defId,
            options: heroOptions,
            handlerKey: 'sk_pick_up_trail_defeat',
            context: { playerIndex },
          }),
        };
      }
      // Search and play Mowgli
      const ext = nvExtractFateCardFromZones(player, 'sk_f_mowgli', state.rngSeed);
      if (!ext.card) {
        return nvLog(state, playerIndex, 'Mowgli no está disponible.', 'action');
      }
      const nextState = nvReplacePlayer({ ...state, rngSeed: ext.nextSeed }, playerIndex, ext.player);
      return {
        ...nextState,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: playerIndex,
          title: 'Seguro que Encuentro su Rastro — Jugar a Mowgli',
          subtitle: 'Elige la locación donde jugar a Mowgli (colocará 1 ficha de Fuego allí).',
          cardName: ext.card.name,
          cardDefId: ext.card.defId,
          options: ext.player.locations.map((l, idx) => ({
            id: String(idx),
            label: l.name,
            sublabel: `Fuego actual: ${getSkFireTokensAtLocation(ext.player, idx).length}`,
          })),
          handlerKey: 'sk_pick_up_trail_place_mowgli',
          context: { playerIndex, mowgliCard: ext.card },
        }),
      };
    }
    case 'sk_everyone_runs': {
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: playerIndex,
          title: 'Todos Huyen de Shere Khan',
          subtitle: 'Elige si deseas realizar una acción extra de Activar o de Vencer.',
          cardName: card.name,
          cardDefId: card.defId,
          options: [
            { id: 'activate', label: 'Realizar Activar' },
            { id: 'vanquish', label: 'Realizar Vencer' },
          ],
          allowSkip: true,
          skipLabel: 'Omitir',
          handlerKey: 'sk_everyone_runs_choice',
          context: { playerIndex },
        }),
      };
    }
    default:
      return null;
  }
}

export function handleSkActivateCard(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  card: CardInstance
): GameState | null {
  const player = state.players[playerIndex];
  if (card.defId === 'sk_monkeys') {
    const firesHere = getSkFireTokensAtLocation(player, locIdx);
    const cost = firesHere.length;
    if (player.power < cost) {
      return nvLog(
        state,
        playerIndex,
        `Necesitas ${cost} de Poder para activar Monos y retirar el Fuego.`,
        'system'
      );
    }
    let nextP: PlayerState = {
      ...player,
      power: player.power - cost,
      skFireTokens: (player.skFireTokens ?? []).filter((t) => t.locationIndex !== locIdx),
      villainDiscard: [...player.villainDiscard, card],
    };
    nextP = nvUpdateLocation(nextP, locIdx, (l) => ({
      ...l,
      allies: l.allies.filter((a) => a.uid !== card.uid),
    }));
    return nvLog(
      nvReplacePlayer(state, playerIndex, nextP),
      playerIndex,
      `Monos se activa (coste ${cost}): retira ${pluralize(cost, 'ficha', 'fichas')} de Fuego de ${player.locations[locIdx].name} y se descarta.`,
      'action'
    );
  }
  if (card.defId === 'sk_king_louie') {
    const monkeys: Array<{ locIdx: number; ally: CardInstance }> = [];
    player.locations.forEach((l, li) => {
      l.allies.forEach((a) => {
        if (a.defId === 'sk_monkeys') monkeys.push({ locIdx: li, ally: a });
      });
    });
    if (monkeys.length === 0) {
      return nvLog(state, playerIndex, 'Rey Louie: no hay Monos en el Reino para mover.', 'action');
    }
    const options: Array<{ id: string; label: string; sublabel: string }> = [];
    for (const m of monkeys) {
      player.locations.forEach((dest, destIdx) => {
        if (destIdx !== m.locIdx) {
          options.push({
            id: `${m.locIdx}:${m.ally.uid}:${destIdx}`,
            label: `Mover Monos a ${dest.name}`,
            sublabel: `Desde ${player.locations[m.locIdx].name}`,
          });
        }
      });
    }
    return {
      ...state,
      pending: nvMakeChoice({
        villainId: 'shere_khan',
        actorPlayerIndex: playerIndex,
        title: 'Rey Louie — Mover Monos',
        subtitle: 'Elige qué Monos mover y a qué locación.',
        cardName: card.name,
        cardDefId: card.defId,
        options,
        allowSkip: true,
        handlerKey: 'sk_louie_move_monkeys',
        context: { playerIndex },
      }),
    };
  }
  if (card.defId === 'sk_kaa') {
    const items = player.villainDiscard.filter(
      (c) => c.type === 'item' && c.cost <= player.power
    );
    if (items.length === 0) {
      return nvLog(state, playerIndex, 'Kaa: no hay Objetos pagables en el descarte.', 'action');
    }
    return {
      ...state,
      pending: nvMakeChoice({
        villainId: 'shere_khan',
        actorPlayerIndex: playerIndex,
        title: 'Kaa — Recuperar y jugar Objeto',
        subtitle: 'Elige un Objeto de tu descarte para pagar su coste y adjuntarlo a Kaa.',
        cardName: card.name,
        cardDefId: card.defId,
        options: items.map((it) => ({
          id: it.uid,
          label: `${it.name} (Coste ${it.cost})`,
          sublabel: it.description,
        })),
        allowSkip: true,
        handlerKey: 'sk_kaa_recover_item',
        context: { playerIndex, kaaLocIdx: locIdx, kaaUid: card.uid },
      }),
    };
  }
  return null;
}

export function handleSkFateCard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  card: FateCardInstance,
  locIdx?: number
): GameState | null {
  const target = state.players[targetIndex];
  switch (card.effectKey) {
    case 'sk_mans_red_fire': {
      const tokens = target.skFireTokens ?? [];
      if (tokens.length < SK_MAX_FIRE_TOKENS) {
        const options: Array<{ id: string; label: string; sublabel: string }> = [];
        target.locations.forEach((l, li) => {
          l.actions.forEach((a) => {
            options.push({
              id: `place:${li}:${a.id}`,
              label: `Colocar Fuego en ${l.name}`,
              sublabel: `Acción: ${a.type}${a.amount ? ` +${a.amount}` : ''} (${a.position})`,
            });
          });
        });
        return {
          ...state,
          pending: nvMakeChoice({
            villainId: 'shere_khan',
            actorPlayerIndex: actorIndex,
            title: 'El Fuego Rojo del Hombre',
            subtitle: 'Elige dónde colocar una ficha de Fuego en el Reino de Shere Khan.',
            cardName: card.name,
            cardDefId: card.defId,
            options,
            handlerKey: 'sk_mans_red_fire_apply',
            context: { targetIndex },
          }),
        };
      }
      // Move an existing fire token
      const options: Array<{ id: string; label: string; sublabel: string }> = [];
      tokens.forEach((t) => {
        target.locations.forEach((l, li) => {
          l.actions.forEach((a) => {
            if (li !== t.locationIndex || a.id !== t.actionId) {
              options.push({
                id: `move:${t.id}:${li}:${a.id}`,
                label: `Mover Fuego a ${l.name}`,
                sublabel: `Desde ${target.locations[t.locationIndex].name} → ${a.type}`,
              });
            }
          });
        });
      });
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: actorIndex,
          title: 'El Fuego Rojo del Hombre — Mover Fuego',
          subtitle: 'Las 4 fichas están en juego. Elige una para moverla.',
          cardName: card.name,
          cardDefId: card.defId,
          options: options.slice(0, 16),
          allowSkip: true,
          handlerKey: 'sk_mans_red_fire_apply',
          context: { targetIndex },
        }),
      };
    }
    case 'sk_hes_my_friend': {
      const locsWithHeroes = target.locations
        .map((l, idx) => ({ l, idx }))
        .filter((x) => x.l.heroes.length > 0);
      if (locsWithHeroes.length === 0) return state;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: actorIndex,
          title: 'Es Mi Amigo',
          subtitle: 'Elige una locación: todos los Héroes allí ganan +1 de Fuerza.',
          cardName: card.name,
          cardDefId: card.defId,
          options: locsWithHeroes.map(({ l, idx }) => ({
            id: String(idx),
            label: l.name,
            sublabel: `${pluralize(l.heroes.length, 'Héroe', 'Héroes')}: ${l.heroes.map((h) => h.name).join(', ')}`,
          })),
          handlerKey: 'sk_hes_my_friend_apply',
          context: { targetIndex },
        }),
      };
    }
    case 'sk_mowgli': {
      if (locIdx !== undefined) {
        return addSkFireTokenAtLocation(state, targetIndex, locIdx);
      }
      return state;
    }
    case 'sk_wolf_pack': {
      if (locIdx === undefined) return state;
      const loc = target.locations[locIdx];
      const monkey = loc.allies.find((a) => a.defId === 'sk_monkeys');
      if (monkey) {
        const nextP = {
          ...nvUpdateLocation(target, locIdx, (l) => ({
            ...l,
            allies: l.allies.filter((a) => a.uid !== monkey.uid),
          })),
          villainDiscard: [...target.villainDiscard, monkey],
        };
        return nvLog(
          nvReplacePlayer(state, targetIndex, nextP),
          actorIndex,
          `Manada de Lobos descarta Monos de ${loc.name}.`,
          'fate'
        );
      }
      // Or discard an item attached to Kaa or at location
      const kaa = loc.allies.find((a) => a.defId === 'sk_kaa' && (a.attachedItems?.length ?? 0) > 0);
      if (kaa && kaa.attachedItems && kaa.attachedItems.length > 0) {
        const removed = kaa.attachedItems[0];
        const nextP = {
          ...nvUpdateLocation(target, locIdx, (l) => ({
            ...l,
            allies: l.allies.map((a) =>
              a.uid === kaa.uid
                ? { ...a, attachedItems: (a.attachedItems ?? []).slice(1) }
                : a
            ),
          })),
          villainDiscard: [...target.villainDiscard, removed],
        };
        return nvLog(
          nvReplacePlayer(state, targetIndex, nextP),
          actorIndex,
          `Manada de Lobos descarta ${removed.name} de Kaa.`,
          'fate'
        );
      }
      return state;
    }
    case 'sk_tiger_by_the_tail': {
      const locsWithHero = target.locations
        .map((l, idx) => ({ l, idx }))
        .filter((x) => x.l.heroes.length > 0 && x.idx !== target.currentLocation);
      if (locsWithHero.length === 0) return state;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: actorIndex,
          title: 'Tigre por la Cola',
          subtitle: 'Mueve a Shere Khan a una locación con un Héroe.',
          cardName: card.name,
          cardDefId: card.defId,
          options: locsWithHero.map(({ l, idx }) => ({
            id: String(idx),
            label: l.name,
            sublabel: `Héroes: ${l.heroes.map((h) => h.name).join(', ')}`,
          })),
          allowSkip: true,
          handlerKey: 'sk_tiger_tail_move_villain',
          context: { targetIndex },
        }),
      };
    }
    case 'sk_bagheera':
    case 'sk_f_bagheera': {
      if (locIdx === undefined) return state;
      const fromLoc = target.locations[locIdx];
      if (!fromLoc) return state;
      const destOpts = target.locations
        .map((l, idx) => ({ l, idx }))
        .filter((x) => x.idx !== locIdx)
        .map(({ l, idx }) => ({
          id: String(idx),
          label: `Mover todos a ${l.name}`,
          sublabel: `${pluralize(fromLoc.heroes.length, 'Héroe', 'Héroes')} y ${pluralize(fromLoc.allies.length, 'Aliado', 'Aliados')} desde ${fromLoc.name}`,
        }));
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: actorIndex,
          title: 'Bagheera — Mover Héroes y Aliados',
          subtitle: `Puedes mover a todos los Héroes y Aliados de ${fromLoc.name} a cualquier otra locación.`,
          cardName: card.name,
          cardDefId: card.defId,
          options: destOpts,
          allowSkip: true,
          skipLabel: 'No mover a nadie',
          handlerKey: 'sk_bagheera_move_all',
          context: { targetIndex, actorIndex, fromIdx: locIdx },
        }),
      };
    }
    case 'sk_jungle_patrol':
    case 'sk_f_jungle_patrol': {
      const dr = nvDrawFateCards(target, 1, state.rngSeed);
      if (dr.drawn.length === 0) return state;
      const top = dr.drawn[0];
      if (top.type === 'effect') {
        const nextP: PlayerState = {
          ...dr.player,
          fateDiscard: [...dr.player.fateDiscard, top],
        };
        const logged = nvLog(
          nvReplacePlayer({ ...state, rngSeed: dr.nextSeed }, targetIndex, nextP),
          actorIndex,
          `La Patrulla de la Selva reveló el Efecto ${top.name} y lo juega inmediatamente.`,
          'fate'
        );
        return handleSkFateCard(logged, actorIndex, targetIndex, top, locIdx) ?? logged;
      }
      const nextP: PlayerState = {
        ...dr.player,
        fateDeck: [top, ...dr.player.fateDeck],
      };
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: dr.nextSeed }, targetIndex, nextP),
        actorIndex,
        `La Patrulla de la Selva reveló ${top.name} (no es Efecto) y lo devolvió arriba del mazo de Destino.`,
        'fate'
      );
    }
    case 'sk_vultures':
    case 'sk_f_vultures': {
      if (locIdx === undefined) return state;
      const fromLoc = target.locations[locIdx];
      const otherHeroes = fromLoc?.heroes.filter((h) => h.uid !== card.uid) ?? [];
      if (otherHeroes.length === 0) return state;
      const opts: Array<{ id: string; label: string; sublabel: string }> = [];
      otherHeroes.forEach((h) => {
        target.locations.forEach((dest, toIdx) => {
          if (toIdx !== locIdx) {
            opts.push({
              id: `${h.uid}:${toIdx}`,
              label: `Los Buitres + ${h.name} → ${dest.name}`,
              sublabel: `Desde ${fromLoc.name}`,
            });
          }
        });
      });
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: actorIndex,
          title: 'Los Buitres — Mover Pareja de Héroes',
          subtitle: `Puedes mover a Los Buitres junto con otro Héroe de ${fromLoc.name} a otra locación.`,
          cardName: card.name,
          cardDefId: card.defId,
          options: opts,
          allowSkip: true,
          skipLabel: 'Mantenerlos aquí',
          handlerKey: 'sk_vultures_move_pair',
          context: { targetIndex, actorIndex, fromIdx: locIdx, vulturesUid: card.uid },
        }),
      };
    }
    default:
      return null;
  }
}

export function resolveSkChoice(
  state: GameState,
  handlerKey: string,
  optionId: string,
  context: Record<string, unknown>
): GameState | null {
  if (!handlerKey.startsWith('sk_')) return null;
  const base = { ...state, pending: null };
  const playerIndex = (context.playerIndex as number) ?? (context.targetIndex as number) ?? state.activePlayerIndex;
  const player = base.players[playerIndex];

  if (optionId === '__skip__') {
    if (handlerKey === 'sk_hey_cuz_place' && context.allyCard) {
      const ally = context.allyCard as CardInstance;
      const nextP = { ...player, villainDiscard: [...player.villainDiscard, ally] };
      return nvLog(nvReplacePlayer(base, playerIndex, nextP), playerIndex, `Se descartó a ${ally.name}.`, 'action');
    }
    return base;
  }

  switch (handlerKey) {
    case 'sk_young_and_helpless': {
      if (optionId === 'gain_power') {
        const allyCount = player.locations.reduce((s, l) => s + l.allies.length, 0);
        const nextP = { ...player, power: player.power + allyCount };
        return nvLog(
          nvReplacePlayer(base, playerIndex, nextP),
          playerIndex,
          `Joven e Indefenso: Shere Khan gana ${allyCount} de Poder.`,
          'action'
        );
      }
      // Pick hero + ally-loc destination
      const opts: Array<{ id: string; label: string; sublabel: string }> = [];
      player.locations.forEach((l, fromIdx) => {
        l.heroes.forEach((h) => {
          player.locations.forEach((dest, toIdx) => {
            if (toIdx !== fromIdx && dest.allies.length > 0) {
              opts.push({
                id: `${fromIdx}:${h.uid}:${toIdx}`,
                label: `Mover a ${h.name} → ${dest.name}`,
                sublabel: `Desde ${l.name}`,
              });
            }
          });
        });
      });
      if (opts.length === 0) return base;
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'shere_khan',
          actorPlayerIndex: playerIndex,
          title: 'Joven e Indefenso — Mover Héroe',
          subtitle: 'Elige un Héroe y la locación con Aliado a la que moverlo.',
          options: opts,
          handlerKey: 'sk_young_move_hero_exec',
          context: { playerIndex },
        }),
      };
    }
    case 'sk_young_move_hero_exec': {
      const [fromStr, heroUid, toStr] = optionId.split(':');
      const fromIdx = Number(fromStr);
      const toIdx = Number(toStr);
      const hero = player.locations[fromIdx]?.heroes.find((h) => h.uid === heroUid);
      if (!hero) return base;
      let nextP = nvUpdateLocation(player, fromIdx, (l) => ({
        ...l,
        heroes: l.heroes.filter((h) => h.uid !== heroUid),
      }));
      nextP = nvUpdateLocation(nextP, toIdx, (l) => ({
        ...l,
        heroes: [...l.heroes, hero],
      }));
      let nextState = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Joven e Indefenso movió a ${hero.name} a ${nextP.locations[toIdx].name}.`,
        'action'
      );
      if (hero.defId === 'sk_f_mowgli') {
        nextState = addSkFireTokenAtLocation(nextState, playerIndex, toIdx);
      }
      return nextState;
    }
    case 'sk_hey_cuz_place': {
      const ally = context.allyCard as CardInstance;
      const destIdx = Number(optionId);
      const nextP = nvUpdateLocation(player, destIdx, (l) => ({
        ...l,
        allies: [...l.allies, ally],
      }));
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `¡Hola, Primo! jugó gratis a ${ally.name} en ${nextP.locations[destIdx].name}.`,
        'action'
      );
    }
    case 'sk_inform_me_first_shuffle': {
      const picked = player.fateDiscard.find((c) => c.uid === optionId);
      if (!picked) return base;
      const sh = nvShuffle([...player.fateDeck, picked], base.rngSeed);
      const nextP: PlayerState = {
        ...player,
        fateDeck: sh.shuffled,
        fateDiscard: player.fateDiscard.filter((c) => c.uid !== optionId),
      };
      return nvLog(
        nvReplacePlayer({ ...base, rngSeed: sh.nextSeed }, playerIndex, nextP),
        playerIndex,
        `Me Informarás a Mí Primero barajó ${picked.name} en el mazo de Destino.`,
        'action'
      );
    }
    case 'sk_pick_up_trail_defeat': {
      const [locStr, heroUid] = optionId.split(':');
      const locIdx = Number(locStr);
      const hero = player.locations[locIdx]?.heroes.find((h) => h.uid === heroUid);
      if (!hero) return base;
      const balooCheck = checkSkBalooIntercept(base, playerIndex, hero);
      if (balooCheck.intercepted) return balooCheck.state;
      let nextP = nvUpdateLocation(player, locIdx, (l) => ({
        ...l,
        heroes: l.heroes.filter((h) => h.uid !== heroUid),
      }));
      nextP = { ...nextP, fateDiscard: [...nextP.fateDiscard, hero] };
      const nextState = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Seguro que Encuentro su Rastro derrotó a ${hero.name}.`,
        'action'
      );
      return onSkHeroDefeated(nextState, playerIndex, hero);
    }
    case 'sk_pick_up_trail_place_mowgli': {
      const mowgli = context.mowgliCard as FateCardInstance;
      const destIdx = Number(optionId);
      const nextP = nvUpdateLocation(player, destIdx, (l) => ({
        ...l,
        heroes: [...l.heroes, mowgli],
      }));
      const nextState = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Mowgli entra en juego en ${nextP.locations[destIdx].name}.`,
        'action'
      );
      return addSkFireTokenAtLocation(nextState, playerIndex, destIdx);
    }
    case 'sk_everyone_runs_choice': {
      if (optionId === 'activate') {
        return { ...base, pending: { type: 'activate_select', slotId: 'sk_everyone_runs' } };
      }
      if (optionId === 'vanquish') {
        return {
          ...base,
          pending: { type: 'vanquish_select', slotId: 'sk_everyone_runs', selectedAllyUids: [] },
        };
      }
      return base;
    }
    case 'sk_louie_move_monkeys': {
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
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Rey Louie movió Monos a ${nextP.locations[toIdx].name}.`,
        'action'
      );
    }
    case 'sk_kaa_recover_item': {
      const item = player.villainDiscard.find((c) => c.uid === optionId);
      const kaaLocIdx = context.kaaLocIdx as number;
      const kaaUid = context.kaaUid as string;
      if (!item || player.power < item.cost) return base;
      let nextP: PlayerState = {
        ...player,
        power: player.power - item.cost,
        villainDiscard: player.villainDiscard.filter((c) => c.uid !== item.uid),
      };
      nextP = nvUpdateLocation(nextP, kaaLocIdx, (l) => ({
        ...l,
        allies: l.allies.map((a) =>
          a.uid === kaaUid
            ? { ...a, attachedItems: [...(a.attachedItems ?? []), item] }
            : a
        ),
      }));
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Kaa recuperó y equipó ${item.name} por ${item.cost} de Poder.`,
        'action'
      );
    }
    case 'sk_mans_red_fire_apply': {
      const parts = optionId.split(':');
      if (parts[0] === 'place') {
        const li = Number(parts[1]);
        const actionId = parts[2];
        return addSkFireTokenAtLocation(base, playerIndex, li, actionId);
      }
      if (parts[0] === 'move') {
        const tokenId = parts[1];
        const li = Number(parts[2]);
        const actionId = parts[3];
        const tokens = (player.skFireTokens ?? []).map((t) =>
          t.id === tokenId ? { ...t, locationIndex: li, actionId } : t
        );
        return nvLog(
          nvReplacePlayer(base, playerIndex, { ...player, skFireTokens: tokens }),
          playerIndex,
          `El Fuego Rojo del Hombre movió una ficha de Fuego a ${player.locations[li].name}.`,
          'fate'
        );
      }
      return base;
    }
    case 'sk_hes_my_friend_apply': {
      const li = Number(optionId);
      const nextP = nvUpdateLocation(player, li, (l) => ({
        ...l,
        heroes: l.heroes.map((h) => ({ ...h, strengthMod: (h.strengthMod ?? 0) + 1 })),
      }));
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Es Mi Amigo otorga +1 Fuerza a todos los Héroes en ${player.locations[li].name}.`,
        'fate'
      );
    }
    case 'sk_tiger_tail_move_villain': {
      const destIdx = Number(optionId);
      const nextP = { ...player, currentLocation: destIdx };
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Tigre por la Cola movió a Shere Khan a ${player.locations[destIdx].name}.`,
        'fate'
      );
    }
    case 'sk_bagheera_move_all': {
      const targetIndex = (context.targetIndex as number) ?? playerIndex;
      const actorIndex = (context.actorIndex as number) ?? state.activePlayerIndex;
      const fromIdx = Number(context.fromIdx ?? 0);
      const destIdx = Number(optionId);
      const tPlayer = base.players[targetIndex];
      const fromLoc = tPlayer.locations[fromIdx];
      if (!fromLoc || destIdx === fromIdx) return base;
      const movedHeroes = [...fromLoc.heroes];
      const movedAllies = [...fromLoc.allies];
      let nextP = nvUpdateLocation(tPlayer, fromIdx, (l) => ({
        ...l,
        heroes: [],
        allies: [],
      }));
      nextP = nvUpdateLocation(nextP, destIdx, (l) => ({
        ...l,
        heroes: [...l.heroes, ...movedHeroes],
        allies: [...l.allies, ...movedAllies],
      }));
      let nextState = nvLog(
        nvReplacePlayer(base, targetIndex, nextP),
        actorIndex,
        `Bagheera movió ${pluralize(movedHeroes.length, 'Héroe', 'Héroes')} y ${pluralize(movedAllies.length, 'Aliado', 'Aliados')} a ${nextP.locations[destIdx].name}.`,
        'fate'
      );
      if (movedHeroes.some((h) => h.defId === 'sk_f_mowgli')) {
        nextState = addSkFireTokenAtLocation(nextState, targetIndex, destIdx);
      }
      return nextState;
    }
    case 'sk_vultures_move_pair': {
      const targetIndex = (context.targetIndex as number) ?? playerIndex;
      const actorIndex = (context.actorIndex as number) ?? state.activePlayerIndex;
      const fromIdx = Number(context.fromIdx ?? 0);
      const vulturesUid = context.vulturesUid as string;
      const [otherUid, toStr] = optionId.split(':');
      const destIdx = Number(toStr);
      const tPlayer = base.players[targetIndex];
      const fromLoc = tPlayer.locations[fromIdx];
      const pair = fromLoc?.heroes.filter((h) => h.uid === vulturesUid || h.uid === otherUid) ?? [];
      if (pair.length === 0 || destIdx === fromIdx) return base;
      const pairIds = new Set(pair.map((h) => h.uid));
      let nextP = nvUpdateLocation(tPlayer, fromIdx, (l) => ({
        ...l,
        heroes: l.heroes.filter((h) => !pairIds.has(h.uid)),
      }));
      nextP = nvUpdateLocation(nextP, destIdx, (l) => ({
        ...l,
        heroes: [...l.heroes, ...pair],
      }));
      let nextState = nvLog(
        nvReplacePlayer(base, targetIndex, nextP),
        actorIndex,
        `Los Buitres volaron junto a ${pair.find((h) => h.uid === otherUid)?.name ?? 'otro Héroe'} hacia ${nextP.locations[destIdx].name}.`,
        'fate'
      );
      if (pair.some((h) => h.defId === 'sk_f_mowgli')) {
        nextState = addSkFireTokenAtLocation(nextState, targetIndex, destIdx);
      }
      return nextState;
    }
    default:
      return base;
  }
}

export function isSkActionBlocked(
  player: PlayerState,
  locIdx: number,
  slot: ActionSlot
): boolean {
  if (player.villainId !== 'shere_khan') return false;
  if (player.ignoreHeroCoverThisTurn && player.currentLocation === locIdx) return false;
  return isSkSlotCoveredByFire(player, locIdx, slot.id);
}
