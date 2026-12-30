import type {
  CardInstance,
  FateCardInstance,
  GameState,
  ObjectiveProgress,
  PlayerState,
} from '../types';
import {
  KC_TRACK,
  nvExtractFateCardFromZones,
  nvFindHero,
  nvLog,
  nvMakeChoice,
  nvReplacePlayer,
  nvShuffle,
  nvUpdateLocation,
  nvWinGame,
} from './helpers';

export const KC_TRACK_LEN = KC_TRACK.length; // 18

export function findKcVanellope(player: PlayerState) {
  return nvFindHero(player, (h) => h.defId === 'kc_f_vanellope');
}

export function getKcGlitchCount(player: PlayerState): number {
  const van = findKcVanellope(player);
  return van?.hero.kcGlitches?.length ?? 0;
}

export function hasKcFelixInPlay(player: PlayerState): boolean {
  return Boolean(nvFindHero(player, (h) => h.defId === 'kc_f_fix_it_felix'));
}

export function hasKcCalhounInPlay(player: PlayerState): boolean {
  return Boolean(nvFindHero(player, (h) => h.defId === 'kc_f_calhoun'));
}

export function hasKcRalphInPlay(player: PlayerState): boolean {
  return Boolean(nvFindHero(player, (h) => h.defId === 'kc_f_wreck_it_ralph'));
}

export function getKcObjectiveProgress(player: PlayerState): ObjectiveProgress {
  const van = findKcVanellope(player);
  const glitches = getKcGlitchCount(player);
  const pos = player.kcTrackPos ?? 0;
  const racer = player.kcRacerPos;
  if (!van) {
    return {
      current: 0,
      target: KC_TRACK_LEN,
      label: 'Lleva a Vanellope al Reino (o usa Medalla de Ralph)',
      readyToWin: false,
    };
  }
  if (glitches === 0) {
    return {
      current: 1,
      target: KC_TRACK_LEN,
      label: 'Vanellope en juego · Adjúntale un Fallo para iniciar carrera',
      readyToWin: false,
    };
  }
  return {
    current: pos,
    target: KC_TRACK_LEN,
    label: `Carrera: Rey ${pos}/${KC_TRACK_LEN} · Corredor ${racer ?? 0}/${KC_TRACK_LEN} (${glitches} Fallo${glitches > 1 ? 's' : ''})`,
    readyToWin: pos >= KC_TRACK_LEN - 4,
  };
}

/** Advance King Candy forward by `steps` on the 18-step track; check Start/Finish win! */
export function advanceKcTrack(
  state: GameState,
  playerIndex: number,
  steps: number
): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'king_candy' || steps <= 0) return state;
  const oldPos = player.kcTrackPos ?? 0;
  const rawNew = oldPos + steps;
  const crossedStartFinish = rawNew >= KC_TRACK_LEN;
  const newPos = rawNew % KC_TRACK_LEN;
  const newCol = KC_TRACK[newPos].col;

  const nextP: PlayerState = {
    ...player,
    kcTrackPos: newPos,
    currentLocation: newCol,
  };
  let nextState = nvLog(
    nvReplacePlayer(state, playerIndex, nextP),
    playerIndex,
    `Rey Caramelo avanza ${steps} casilla(s) hasta #${newPos} (${KC_TRACK[newPos].label}).`,
    'move'
  );
  if (crossedStartFinish && getKcGlitchCount(nextP) > 0) {
    return nvWinGame(
      nextState,
      playerIndex,
      'El Rey Caramelo cruzó Salida/Meta con un Fallo adjunto a Vanellope von Schweetz.'
    );
  }
  return nextState;
}

/** Move King Candy backward (does NOT trigger win when wrapping past 0) */
export function moveKcTrackBackward(
  state: GameState,
  playerIndex: number,
  steps: number
): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'king_candy' || steps <= 0) return state;
  const oldPos = player.kcTrackPos ?? 0;
  const newPos = (oldPos - steps + KC_TRACK_LEN * 10) % KC_TRACK_LEN;
  const newCol = KC_TRACK[newPos].col;
  return nvLog(
    nvReplacePlayer(state, playerIndex, {
      ...player,
      kcTrackPos: newPos,
      currentLocation: newCol,
    }),
    playerIndex,
    `Rey Caramelo retrocede ${steps} casilla(s) hasta #${newPos}.`,
    'fate'
  );
}

/** Advance Racer Token forward; if it reaches/crosses Start/Finish while Glitches attached, return Glitches to hand! */
export function advanceKcRacer(
  state: GameState,
  playerIndex: number,
  steps: number
): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'king_candy' || player.kcRacerPos === null || player.kcRacerPos === undefined) {
    return state;
  }
  const oldPos = player.kcRacerPos;
  const rawNew = oldPos + steps;
  const crossed = rawNew >= KC_TRACK_LEN;
  const newPos = rawNew % KC_TRACK_LEN;
  let nextP: PlayerState = { ...player, kcRacerPos: newPos };
  let msg = `La ficha Corredor avanza ${steps} casilla(s) hasta #${newPos}.`;

  if (crossed) {
    const van = findKcVanellope(nextP);
    if (van && (van.hero.kcGlitches?.length ?? 0) > 0) {
      const returned = van.hero.kcGlitches!;
      nextP = nvUpdateLocation(nextP, van.locIdx, (l) => ({
        ...l,
        heroes: l.heroes.map((h) => (h.uid === van.hero.uid ? { ...h, kcGlitches: [] } : h)),
      }));
      nextP = { ...nextP, hand: [...nextP.hand, ...returned] };
      msg += ` ¡La ficha Corredor cruzó Salida/Meta! ${returned.length} Fallo(s) vuelven a la mano del Rey Caramelo.`;
    }
  }
  return nvLog(nvReplacePlayer(state, playerIndex, nextP), playerIndex, msg, 'fate');
}

export function moveKcRacerBackward(
  state: GameState,
  playerIndex: number,
  steps: number
): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'king_candy' || player.kcRacerPos === null || player.kcRacerPos === undefined) {
    return state;
  }
  const newPos = (player.kcRacerPos - steps + KC_TRACK_LEN * 10) % KC_TRACK_LEN;
  return nvLog(
    nvReplacePlayer(state, playerIndex, { ...player, kcRacerPos: newPos }),
    playerIndex,
    `La ficha Corredor retrocede ${steps} casilla(s) hasta #${newPos}.`,
    'action'
  );
}

/** Vanellope start-of-turn Racer advance: reveal top villain card, move Racer cost + 2, put card on bottom */
export function onKcStartTurnRacerAdvance(state: GameState, playerIndex: number): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'king_candy') return state;
  if (getKcGlitchCount(player) === 0 || player.kcRacerPos === null || player.kcRacerPos === undefined) {
    return state;
  }
  let deck = [...player.villainDeck];
  let discard = [...player.villainDiscard];
  let seed = state.rngSeed;
  if (deck.length === 0 && discard.length > 0) {
    const sh = nvShuffle(discard, seed);
    deck = sh.shuffled;
    discard = [];
    seed = sh.nextSeed;
  }
  const top = deck.shift();
  if (!top) return state;
  deck.push(top); // bottom of deck
  const cardCost = top.variableCost ? 0 : top.cost ?? 0;
  const steps = cardCost + 2;
  const nextState = nvLog(
    nvReplacePlayer({ ...state, rngSeed: seed }, playerIndex, {
      ...player,
      villainDeck: deck,
      villainDiscard: discard,
    }),
    playerIndex,
    `Inicio de carrera (Vanellope): revela ${top.name} (coste ${cardCost}) → ficha Corredor avanza ${steps}.`,
    'fate'
  );
  return advanceKcRacer(nextState, playerIndex, steps);
}

/** When King Candy moves to a column in the standard board UI, advance 1..4 steps along the track */
export function onKcVillainMove(
  state: GameState,
  playerIndex: number,
  toLocIdx: number
): GameState {
  let cur = state;
  const p = cur.players[playerIndex];
  if (p.villainId !== 'king_candy') return cur;
  // First trigger Vanellope start-of-turn Racer advance if racing
  cur = onKcStartTurnRacerAdvance(cur, playerIndex);
  const afterRacer = cur.players[playerIndex];
  const minSteps = hasKcFelixInPlay(afterRacer) ? 2 : 1;
  const maxSteps = hasKcFelixInPlay(afterRacer) ? 3 : 4;
  // Advance towards the chosen column (within allowed 1..4 or 2..3 range)
  const curPos = afterRacer.kcTrackPos ?? 0;
  let chosenSteps = maxSteps;
  for (let s = minSteps; s <= maxSteps; s++) {
    if (KC_TRACK[(curPos + s) % KC_TRACK_LEN].col === toLocIdx) {
      chosenSteps = s;
      break;
    }
  }
  return advanceKcTrack(cur, playerIndex, chosenSteps);
}

export function onKcAllyPlayedOrMoved(
  state: GameState,
  playerIndex: number,
  ally: CardInstance
): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'king_candy') return state;
  switch (ally.defId) {
    case 'kc_racers': {
      return nvLog(
        nvReplacePlayer(state, playerIndex, { ...player, power: player.power + 1 }),
        playerIndex,
        'Corredores: Rey Caramelo gana 1 de Poder.',
        'action'
      );
    }
    case 'kc_duncan_and_wynnchel': {
      const hasHero = player.locations.some((l) => l.heroes.length > 0);
      if (!hasHero) return state;
      return {
        ...state,
        pending: { type: 'vanquish_select', slotId: 'kc_duncan', selectedAllyUids: [] },
      };
    }
    case 'kc_sour_bill': {
      const allyIdx = player.villainDeck.findIndex((c) => c.type === 'ally');
      if (allyIdx < 0) return state;
      const found = player.villainDeck[allyIdx];
      const nextDeck = player.villainDeck.filter((_, i) => i !== allyIdx);
      return nvLog(
        nvReplacePlayer(state, playerIndex, {
          ...player,
          villainDeck: nextDeck,
          hand: [...player.hand, found],
        }),
        playerIndex,
        `Agrio Bill reveló y puso en tu mano a ${found.name}.`,
        'action'
      );
    }
    case 'kc_taffyta_muttonfudge': {
      if (player.kcRacerPos !== null && player.kcRacerPos !== undefined) {
        return moveKcRacerBackward(state, playerIndex, 2);
      }
      return state;
    }
    default:
      return state;
  }
}

export function onKcHeroDefeated(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  hero: FateCardInstance
): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'king_candy') return state;
  // Wreck-It Ralph defeated with Ralph's Hero Medal -> summon Vanellope at same location!
  if (hero.defId === 'kc_f_wreck_it_ralph' && hero.kcRalphMedal) {
    const ext = nvExtractFateCardFromZones(player, 'kc_f_vanellope', state.rngSeed);
    let nextP = ext.player;
    nextP = { ...nextP, villainDiscard: [...nextP.villainDiscard, hero.kcRalphMedal] };
    if (ext.card) {
      nextP = nvUpdateLocation(nextP, locIdx, (l) => ({
        ...l,
        heroes: [...l.heroes, ext.card!],
      }));
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: ext.nextSeed }, playerIndex, nextP),
        playerIndex,
        `¡Medalla de Héroe de Ralph invoca a Vanellope von Schweetz en ${nextP.locations[locIdx].name}!`,
        'action'
      );
    }
    return nvReplacePlayer({ ...state, rngSeed: ext.nextSeed }, playerIndex, nextP);
  }
  return state;
}

export function handleKcPlayCard(
  state: GameState,
  playerIndex: number,
  card: CardInstance,
  locIdx?: number
): GameState | null {
  const player = state.players[playerIndex];
  switch (card.effectKey) {
    case 'kc_racers':
    case 'kc_duncan_and_wynnchel':
    case 'kc_sour_bill':
    case 'kc_taffyta_muttonfudge':
      return onKcAllyPlayedOrMoved(state, playerIndex, card);
    case 'kc_glitch': {
      const van = findKcVanellope(player);
      if (!van) {
        return nvLog(state, playerIndex, 'Fallo: Vanellope von Schweetz no está en el Reino.', 'action');
      }
      // Remove Glitch from location.items if engine placed it there
      let nextP: PlayerState = {
        ...player,
        locations: player.locations.map((l) => ({
          ...l,
          items: l.items.filter((i) => i.uid !== card.uid),
        })),
      };
      const alreadyHadGlitch = (van.hero.kcGlitches?.length ?? 0) > 0;
      nextP = nvUpdateLocation(nextP, van.locIdx, (l) => ({
        ...l,
        heroes: l.heroes.map((h) =>
          h.uid === van.hero.uid
            ? { ...h, kcGlitches: [...(h.kcGlitches ?? []), card] }
            : h
        ),
      }));
      if (alreadyHadGlitch) {
        let cur = nvLog(
          nvReplacePlayer(state, playerIndex, nextP),
          playerIndex,
          'Fallo adicional adjunto a Vanellope: Rey Caramelo y la ficha Corredor avanzan 2 casillas.',
          'action'
        );
        cur = advanceKcTrack(cur, playerIndex, 2);
        if (cur.status === 'gameover') return cur;
        return advanceKcRacer(cur, playerIndex, 2);
      }
      // First Glitch: place King Candy & Racer at Start/Finish (0)!
      nextP = {
        ...nextP,
        kcTrackPos: 0,
        kcRacerPos: 0,
        currentLocation: 0,
      };
      return nvLog(
        nvReplacePlayer(state, playerIndex, nextP),
        playerIndex,
        '¡Fallo adjunto a Vanellope! ¡Comienza la carrera desde Salida/Meta (casilla 0)!',
        'action'
      );
    }
    case 'kc_ralphs_hero_medal': {
      const destLoc = locIdx ?? Math.max(0, player.currentLocation);
      // Remove medal from location.items and attach to Wreck-It Ralph
      let cleanP: PlayerState = {
        ...player,
        locations: player.locations.map((l) => ({
          ...l,
          items: l.items.filter((i) => i.uid !== card.uid),
        })),
      };
      const ext = nvExtractFateCardFromZones(cleanP, 'kc_f_wreck_it_ralph', state.rngSeed);
      if (!ext.card) {
        return nvLog(state, playerIndex, 'Medalla de Héroe de Ralph: no se encontró a ¡Rompe Ralph!.', 'action');
      }
      const ralphWithMedal: FateCardInstance = { ...ext.card, kcRalphMedal: card };
      const nextP = nvUpdateLocation(ext.player, destLoc, (l) => ({
        ...l,
        heroes: [...l.heroes, ralphWithMedal],
      }));
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: ext.nextSeed }, playerIndex, nextP),
        playerIndex,
        `Medalla de Héroe de Ralph invoca a ¡Rompe Ralph! en ${nextP.locations[destLoc].name} y se adjunta a él.`,
        'action'
      );
    }
    case 'kc_locked_up_memories': {
      const hasRacer = player.kcRacerPos !== null && player.kcRacerPos !== undefined;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'king_candy',
          actorPlayerIndex: playerIndex,
          title: 'Recuerdos Encerrados',
          subtitle: 'Elige ganar 3 de Poder o retroceder la ficha Corredor 2 casillas.',
          cardName: card.name,
          cardDefId: card.defId,
          options: [
            { id: 'power3', label: 'Ganar 3 de Poder' },
            { id: 'back2', label: 'Retroceder ficha Corredor 2 casillas', disabled: !hasRacer },
          ],
          handlerKey: 'kc_locked_memories_exec',
          context: { playerIndex },
        }),
      };
    }
    case 'kc_turbo_tastic': {
      return nvLog(
        nvReplacePlayer(state, playerIndex, { ...player, ignoreHeroCoverThisTurn: true, kcTurboTasticThisTurn: true }),
        playerIndex,
        '¡Turbo-Tástico!: puedes usar acciones tapadas este turno.',
        'action'
      );
    }
    case 'kc_have_some_candy': {
      const top5 = player.villainDeck.slice(0, 5);
      const restDeck = player.villainDeck.slice(5);
      const keep = top5.slice(0, 2);
      const disc = top5.slice(2);
      const nextP: PlayerState = {
        ...player,
        villainDeck: restDeck,
        hand: [...player.hand, ...keep],
        villainDiscard: [...player.villainDiscard, ...disc],
      };
      return nvLog(
        nvReplacePlayer(state, playerIndex, nextP),
        playerIndex,
        `Toma un Caramelo reveló ${top5.length} cartas: añadiste ${keep.map((c) => c.name).join(', ')} a tu mano.`,
        'action'
      );
    }
    case 'kc_pay_to_race': {
      const maxPay = Math.min(6, player.power);
      if (maxPay <= 0) return state;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'king_candy',
          actorPlayerIndex: playerIndex,
          title: 'Paga para Correr',
          subtitle: 'Elige cuánto Poder pagar (hasta 6) para avanzar esa cantidad de casillas.',
          cardName: card.name,
          cardDefId: card.defId,
          options: Array.from({ length: maxPay }, (_, i) => ({
            id: String(i + 1),
            label: `Pagar ${i + 1} Poder → Avanzar ${i + 1} casilla(s)`,
          })),
          allowSkip: true,
          handlerKey: 'kc_pay_to_race_exec',
          context: { playerIndex },
        }),
      };
    }
    case 'kc_go': {
      return {
        ...state,
        pending: { type: 'move_ally_item', slotId: 'kc_go' },
      };
    }
    case 'kc_cant_be_allowed_to_race': {
      let cur = state;
      if (player.kcRacerPos !== null && player.kcRacerPos !== undefined) {
        cur = moveKcRacerBackward(cur, playerIndex, 3);
      }
      return {
        ...cur,
        pending: { type: 'vanquish_select', slotId: 'kc_cant_be_allowed_to_race', selectedAllyUids: [] },
      };
    }
    default:
      return null;
  }
}

export function handleKcFateCard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  card: FateCardInstance
): GameState | null {
  const target = state.players[targetIndex];
  switch (card.effectKey) {
    case 'kc_f_real_car': {
      const top = target.villainDeck[0];
      if (!top) return state;
      const steps = (top.variableCost ? 0 : top.cost ?? 0) + 1;
      const nextP: PlayerState = {
        ...target,
        villainDeck: [...target.villainDeck.slice(1), top],
      };
      const nextState = nvReplacePlayer(state, targetIndex, nextP);
      return advanceKcRacer(nextState, targetIndex, steps);
    }
    case 'kc_f_just_glazed_me': {
      const disc = target.hand.slice(0, 2);
      const nextP: PlayerState = {
        ...target,
        hand: target.hand.slice(2),
        villainDiscard: [...target.villainDiscard, ...disc],
      };
      return nvLog(
        nvReplacePlayer(state, targetIndex, nextP),
        actorIndex,
        `Me Has Glaseado descartó ${disc.length} carta(s) de la mano del Rey Caramelo.`,
        'fate'
      );
    }
    case 'kc_f_princess_vanellope': {
      return moveKcTrackBackward(state, targetIndex, 4);
    }
    case 'kc_f_magic_sparkles': {
      const van = findKcVanellope(target);
      if (!van || (van.hero.kcGlitches?.length ?? 0) === 0) return state;
      const [removed, ...remaining] = van.hero.kcGlitches!;
      let nextP = nvUpdateLocation(target, van.locIdx, (l) => ({
        ...l,
        heroes: l.heroes.map((h) =>
          h.uid === van.hero.uid ? { ...h, kcGlitches: remaining } : h
        ),
      }));
      nextP = { ...nextP, villainDiscard: [...nextP.villainDiscard, removed] };
      let nextState = nvLog(
        nvReplacePlayer(state, targetIndex, nextP),
        actorIndex,
        '¿Por Qué Tantas Chispas Mágicas? descartó un Fallo de Vanellope.',
        'fate'
      );
      if (remaining.length > 0) {
        nextState = advanceKcRacer(nextState, targetIndex, 3);
      }
      return nextState;
    }
    default:
      return null;
  }
}

export function resolveKcChoice(
  state: GameState,
  handlerKey: string,
  optionId: string,
  context: Record<string, unknown>
): GameState | null {
  if (!handlerKey.startsWith('kc_')) return null;
  const base = { ...state, pending: null };
  const playerIndex = (context.playerIndex as number) ?? state.activePlayerIndex;
  const player = base.players[playerIndex];

  if (optionId === '__skip__') return base;

  switch (handlerKey) {
    case 'kc_locked_memories_exec': {
      if (optionId === 'power3') {
        return nvLog(
          nvReplacePlayer(base, playerIndex, { ...player, power: player.power + 3 }),
          playerIndex,
          'Recuerdos Encerrados: Rey Caramelo gana 3 de Poder.',
          'action'
        );
      }
      return moveKcRacerBackward(base, playerIndex, 2);
    }
    case 'kc_pay_to_race_exec': {
      const amt = Number(optionId);
      if (amt <= 0 || amt > player.power) return base;
      const nextState = nvReplacePlayer(base, playerIndex, {
        ...player,
        power: player.power - amt,
      });
      return advanceKcTrack(nextState, playerIndex, amt);
    }
    default:
      return base;
  }
}
