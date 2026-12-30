import { pluralize } from '../spanish';
import type {
  CardInstance,
  FateCardInstance,
  GameState,
  ObjectiveProgress,
  PlayerState,
} from '../types';
import {
  ED_PHOTO_ADJACENCY,
  ED_PHOTO_CORNERS,
  ED_PHOTO_LABELS,
  nvDrawFateCards,
  nvExtractFateCardFromZones,
  nvFindHero,
  nvLog,
  nvMakeChoice,
  nvReplacePlayer,
  nvShuffle,
  nvUpdateLocation,
  nvWinGame,
} from './helpers';

export function getEdPhotoGrid(player: PlayerState): boolean[] {
  return player.edPhotoGrid ?? [true, true, false, true, true, true];
}

export function getEdFaceDownCount(player: PlayerState): number {
  return getEdPhotoGrid(player).filter((faceUp) => !faceUp).length;
}

export function getEdFaceUpCount(player: PlayerState): number {
  return getEdPhotoGrid(player).filter((faceUp) => faceUp).length;
}

export function hasEdHectorInPlay(player: PlayerState): boolean {
  return Boolean(nvFindHero(player, (h) => h.defId === 'ed_f_hector_rivera'));
}

export function hasEdFamilyBlessingInPlay(player: PlayerState): boolean {
  return player.locations.some((l) =>
    l.heroes.some((h) => h.attachedItems?.some((it) => it.defId === 'ed_f_family_blessing'))
  );
}

export function getEdObjectiveProgress(player: PlayerState): ObjectiveProgress {
  const down = getEdFaceDownCount(player);
  const hector = hasEdHectorInPlay(player);
  return {
    current: down,
    target: 6,
    label: `Fotos boca abajo: ${down}/6${hector ? ' (Héctor bloquea victoria)' : ''}`,
    readyToWin: down >= 6 && !hector,
  };
}

export function checkEdInstantWin(state: GameState, playerIndex: number): GameState {
  const p = state.players[playerIndex];
  if (p.villainId !== 'ernesto_de_la_cruz') return state;
  if (getEdFaceDownCount(p) >= 6 && !hasEdHectorInPlay(p)) {
    return nvWinGame(
      state,
      playerIndex,
      'Ernesto de la Cruz tiene las 6 cartas de foto boca abajo sin Héctor Rivera en juego.'
    );
  }
  return state;
}

export function flipEdPhotoAt(
  state: GameState,
  playerIndex: number,
  photoIdx: number,
  forceDirection?: 'up' | 'down'
): GameState {
  const p = state.players[playerIndex];
  const grid = [...getEdPhotoGrid(p)];
  if (photoIdx < 0 || photoIdx >= grid.length) return state;
  const currentlyUp = grid[photoIdx];
  const targetUp =
    forceDirection === 'up' ? true : forceDirection === 'down' ? false : !currentlyUp;
  // Family Blessing blocks flipping face down!
  if (currentlyUp && !targetUp && hasEdFamilyBlessingInPlay(p)) {
    return nvLog(
      state,
      playerIndex,
      'Bendición Familiar impide voltear cartas de foto boca abajo.',
      'fate'
    );
  }
  grid[photoIdx] = targetUp;
  const nextState = nvLog(
    nvReplacePlayer(state, playerIndex, { ...p, edPhotoGrid: grid }),
    playerIndex,
    `Foto ${photoIdx + 1} volteada ${targetUp ? 'boca arriba (Rivera)' : 'boca abajo (Ernesto)'} (${grid.filter((u) => !u).length}/6 boca abajo).`,
    'action'
  );
  return checkEdInstantWin(nextState, playerIndex);
}

export function getEdHeroStrengthMod(hero: FateCardInstance, player?: PlayerState): number {
  if (hero.defId === 'ed_f_hector_rivera' && player) {
    return getEdFaceUpCount(player);
  }
  return 0;
}

export function onEdHeroMoved(
  state: GameState,
  playerIndex: number,
  hero: FateCardInstance,
  toLocIdx: number
): GameState {
  const p = state.players[playerIndex];
  if (p.villainId !== 'ernesto_de_la_cruz' || hero.defId !== 'ed_f_miguel_rivera') {
    return state;
  }
  let cur = state;
  const dest = p.locations[toLocIdx];
  // If Ally at new location -> flip 1 photo face down
  if (dest.allies.length > 0) {
    const upIdx = getEdPhotoGrid(cur.players[playerIndex]).findIndex((u) => u);
    if (upIdx >= 0) {
      cur = flipEdPhotoAt(cur, playerIndex, upIdx, 'down');
    }
  }
  // If another Hero at new location -> flip 1 photo face up
  if (dest.heroes.some((h) => h.uid !== hero.uid)) {
    const downIdx = getEdPhotoGrid(cur.players[playerIndex]).findIndex((u) => !u);
    if (downIdx >= 0) {
      cur = flipEdPhotoAt(cur, playerIndex, downIdx, 'up');
    }
  }
  return cur;
}

export function onEdHeroDefeated(state: GameState, playerIndex: number): GameState {
  return checkEdInstantWin(state, playerIndex);
}

function promptEdFlipSinglePhoto(
  state: GameState,
  playerIndex: number,
  card: CardInstance,
  title: string,
  subtitle: string,
  extraContext: Record<string, unknown> = {}
): GameState {
  const p = state.players[playerIndex];
  const grid = getEdPhotoGrid(p);
  const blockedDown = hasEdFamilyBlessingInPlay(p);
  return {
    ...state,
    pending: nvMakeChoice({
      villainId: 'ernesto_de_la_cruz',
      actorPlayerIndex: playerIndex,
      title,
      subtitle,
      cardName: card.name,
      cardDefId: card.defId,
      options: grid.map((faceUp, i) => ({
        id: String(i),
        label: ED_PHOTO_LABELS[i],
        sublabel: faceUp ? 'Boca arriba (Rivera) → voltear boca abajo' : 'Boca abajo (Ernesto) → voltear boca arriba',
        badge: faceUp ? 'ARRIBA' : 'ABAJO',
        disabled: faceUp && blockedDown,
      })),
      allowSkip: blockedDown,
      handlerKey: 'ed_flip_single_photo',
      context: { playerIndex, ...extraContext },
    }),
  };
}

export function handleEdPlayCard(
  state: GameState,
  playerIndex: number,
  card: CardInstance,
  locIdx?: number
): GameState | null {
  const player = state.players[playerIndex];
  switch (card.effectKey) {
    case 'ed_security_guards': {
      if (locIdx === undefined) return state;
      const movable: Array<{ fromIdx: number; hero: FateCardInstance }> = [];
      player.locations.forEach((l, li) => {
        if (li !== locIdx) l.heroes.forEach((h) => movable.push({ fromIdx: li, hero: h }));
      });
      if (movable.length === 0) return state;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'ernesto_de_la_cruz',
          actorPlayerIndex: playerIndex,
          title: 'Guardias de Seguridad',
          subtitle: `Puedes mover un Héroe a ${player.locations[locIdx].name}.`,
          cardName: card.name,
          cardDefId: card.defId,
          options: movable.map(({ fromIdx, hero }) => ({
            id: `${fromIdx}:${hero.uid}:${locIdx}`,
            label: hero.name,
            sublabel: `Desde ${player.locations[fromIdx].name}`,
          })),
          allowSkip: true,
          skipLabel: 'No mover Héroe',
          handlerKey: 'ed_guards_move_hero',
          context: { playerIndex },
        }),
      };
    }
    case 'ed_great_great_grandson': {
      const ext = nvExtractFateCardFromZones(player, 'ed_f_miguel_rivera', state.rngSeed);
      if (!ext.card || player.currentLocation < 0) return state;
      const nextP = nvUpdateLocation(ext.player, player.currentLocation, (l) => ({
        ...l,
        heroes: [...l.heroes, ext.card!],
      }));
      let nextState = nvLog(
        nvReplacePlayer({ ...state, rngSeed: ext.nextSeed }, playerIndex, nextP),
        playerIndex,
        `Tengo un Tataranieto jugó a Miguel Rivera en ${nextP.locations[player.currentLocation].name}.`,
        'action'
      );
      if (ext.fromLocIdx !== null && ext.fromLocIdx !== player.currentLocation) {
        nextState = onEdHeroMoved(nextState, playerIndex, ext.card, player.currentLocation);
      } else {
        // Played: flip 1 photo (choose best face-up to flip down)
        const upIdx = getEdPhotoGrid(nextState.players[playerIndex]).findIndex((u) => u);
        if (upIdx >= 0) {
          nextState = flipEdPhotoAt(nextState, playerIndex, upIdx, 'down');
        }
      }
      return nextState;
    }
    case 'ed_forgetting_me': {
      const grid = getEdPhotoGrid(player);
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'ernesto_de_la_cruz',
          actorPlayerIndex: playerIndex,
          title: 'Olvidándome',
          subtitle: 'Elige una carta de foto: se voltearán todas las adyacentes a ella.',
          cardName: card.name,
          cardDefId: card.defId,
          options: grid.map((_, i) => ({
            id: String(i),
            label: ED_PHOTO_LABELS[i],
            sublabel: `Voltea fotos: ${ED_PHOTO_ADJACENCY[i].map((a) => `#${a + 1}`).join(', ')}`,
          })),
          handlerKey: 'ed_forgetting_me_exec',
          context: { playerIndex },
        }),
      };
    }
    case 'ed_whatever_it_takes': {
      return promptEdFlipSinglePhoto(
        state,
        playerIndex,
        card,
        'Cueste lo que Cueste',
        'Elige una carta de foto para voltear (luego descartarás 1 carta de tu mano).',
        { discardOneAfter: true }
      );
    }
    case 'ed_heaven_and_earth': {
      const upIdx = getEdPhotoGrid(player).findIndex((u) => u);
      let nextState = upIdx >= 0 ? flipEdPhotoAt(state, playerIndex, upIdx, 'down') : state;
      return {
        ...nextState,
        pending: { type: 'vanquish_select', slotId: 'ed_heaven_and_earth', selectedAllyUids: [] },
      };
    }
    case 'ed_poco_loco': {
      let curP = player;
      let seed = state.rngSeed;
      const discarded: FateCardInstance[] = [];
      let foundHero: FateCardInstance | null = null;
      for (let i = 0; i < 30; i++) {
        const dr = nvDrawFateCards(curP, 1, seed);
        curP = dr.player;
        seed = dr.nextSeed;
        if (dr.drawn.length === 0) break;
        if (dr.drawn[0].type === 'hero') {
          foundHero = dr.drawn[0];
          break;
        }
        discarded.push(dr.drawn[0]);
      }
      curP = { ...curP, fateDiscard: [...curP.fateDiscard, ...discarded] };
      if (foundHero) {
        curP = nvUpdateLocation(curP, 0, (l) => ({ ...l, heroes: [...l.heroes, foundHero!] }));
      }
      const nextState = nvLog(
        nvReplacePlayer({ ...state, rngSeed: seed }, playerIndex, curP),
        playerIndex,
        foundHero
          ? `Un Poco Loco reveló y jugó a ${foundHero.name}.`
          : 'Un Poco Loco no encontró ningún Héroe.',
        'action'
      );
      return promptEdFlipSinglePhoto(
        nextState,
        playerIndex,
        card,
        'Un Poco Loco — Voltear foto',
        'Elige una carta de foto para voltear.'
      );
    }
    case 'ed_extending_his_stay': {
      if (player.villainDiscard.length === 0) return state;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'ernesto_de_la_cruz',
          actorPlayerIndex: playerIndex,
          title: 'Extendiendo su Estancia',
          subtitle: 'Elige 1 carta de tu descarte para llevar a tu mano (el resto se baraja en tu mazo).',
          cardName: card.name,
          cardDefId: card.defId,
          options: player.villainDiscard.map((c) => ({
            id: c.uid,
            label: `${c.name} (Coste ${c.cost})`,
            sublabel: c.description,
          })),
          handlerKey: 'ed_extending_stay_pick',
          context: { playerIndex },
        }),
      };
    }
    case 'ed_seize_your_moment': {
      const curLoc = player.currentLocation;
      if (curLoc < 0) return state;
      const loc = player.locations[curLoc];
      if (loc.allies.length === 0) {
        return nvLog(state, playerIndex, 'Vive Tu Momento: necesitas un Aliado en tu locación.', 'action');
      }
      const sac = loc.allies[0];
      const heroesHere = loc.heroes;
      let nextP = nvUpdateLocation(player, curLoc, (l) => ({
        ...l,
        allies: l.allies.filter((a) => a.uid !== sac.uid),
        heroes: [],
      }));
      nextP = {
        ...nextP,
        villainDiscard: [...nextP.villainDiscard, sac],
        fateDiscard: [...nextP.fateDiscard, ...heroesHere],
      };
      let nextState = nvLog(
        nvReplacePlayer(state, playerIndex, nextP),
        playerIndex,
        `Vive Tu Momento descartó a ${sac.name} y ${pluralize(heroesHere.length, 'Héroe', 'Héroes')} en ${loc.name}.`,
        'action'
      );
      for (let i = 0; i < heroesHere.length; i++) {
        const upIdx = getEdPhotoGrid(nextState.players[playerIndex]).findIndex((u) => u);
        if (upIdx >= 0) {
          nextState = flipEdPhotoAt(nextState, playerIndex, upIdx, 'down');
        }
      }
      return checkEdInstantWin(nextState, playerIndex);
    }
    case 'ed_bouncer': {
      const dr = nvDrawFateCards(player, 3, state.rngSeed);
      const heroes = dr.drawn.filter((c) => c.type === 'hero');
      const rest = dr.drawn.filter((c) => c.type !== 'hero');
      const nextP: PlayerState = {
        ...dr.player,
        fateDeck: [...rest, ...dr.player.fateDeck],
        fateDiscard: [...dr.player.fateDiscard, ...heroes],
      };
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: dr.nextSeed }, playerIndex, nextP),
        playerIndex,
        `Portero revisó 3 cartas de Destino y descartó ${pluralize(heroes.length, 'Héroe', 'Héroes')}.`,
        'action'
      );
    }
    case 'ed_own_stunts': {
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'ernesto_de_la_cruz',
          actorPlayerIndex: playerIndex,
          title: 'Yo Hice Todas Mis Escenas de Riesgo',
          subtitle: 'Elige una acción de movimiento gratuita.',
          cardName: card.name,
          cardDefId: card.defId,
          options: [
            { id: 'move_ally', label: 'Mover un Aliado u Objeto' },
            { id: 'move_hero', label: 'Mover un Héroe' },
          ],
          allowSkip: true,
          handlerKey: 'ed_own_stunts_choice',
          context: { playerIndex },
        }),
      };
    }
    default:
      return null;
  }
}

export function handleEdFateCard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  card: FateCardInstance,
  locIdx?: number
): GameState | null {
  const target = state.players[targetIndex];
  switch (card.effectKey) {
    case 'ed_f_broadcasting': {
      const heroesCount = target.locations.reduce((s, l) => s + l.heroes.length, 0);
      return nvLog(
        nvReplacePlayer(state, targetIndex, {
          ...target,
          power: Math.max(0, target.power - heroesCount),
        }),
        actorIndex,
        `Transmisión en Vivo: Ernesto pierde ${heroesCount} de Poder.`,
        'fate'
      );
    }
    case 'ed_f_until_1942': {
      let cur = state;
      const grid = getEdPhotoGrid(target);
      const firstDown = grid.findIndex((u) => !u);
      if (firstDown >= 0) {
        cur = flipEdPhotoAt(cur, targetIndex, firstDown, 'up');
        const adjDown = ED_PHOTO_ADJACENCY[firstDown].find(
          (idx) => !getEdPhotoGrid(cur.players[targetIndex])[idx]
        );
        if (adjDown !== undefined) {
          cur = flipEdPhotoAt(cur, targetIndex, adjDown, 'up');
        }
      }
      return cur;
    }
    case 'ed_f_mama_imelda': {
      let cur = state;
      let flipped = 0;
      for (const corner of ED_PHOTO_CORNERS) {
        if (flipped >= 2) break;
        if (!getEdPhotoGrid(cur.players[targetIndex])[corner]) {
          cur = flipEdPhotoAt(cur, targetIndex, corner, 'up');
          flipped++;
        }
      }
      return cur;
    }
    case 'ed_f_miguel_rivera': {
      const downIdx = getEdPhotoGrid(target).findIndex((u) => !u);
      if (downIdx >= 0) {
        return flipEdPhotoAt(state, targetIndex, downIdx, 'up');
      }
      return state;
    }
    case 'ed_f_dante': {
      if (locIdx === undefined) return state;
      const ext = nvExtractFateCardFromZones(target, 'ed_f_miguel_rivera', state.rngSeed);
      if (!ext.card) return state;
      const nextP = nvUpdateLocation(ext.player, locIdx, (l) => ({
        ...l,
        heroes: [...l.heroes, ext.card!],
      }));
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: ext.nextSeed }, targetIndex, nextP),
        actorIndex,
        `Dante trajo a Miguel Rivera a ${nextP.locations[locIdx].name}.`,
        'fate'
      );
    }
    case 'ed_f_pepita': {
      if (locIdx === undefined) return state;
      const ext = nvExtractFateCardFromZones(target, 'ed_f_mama_imelda', state.rngSeed);
      if (!ext.card) return state;
      const nextP = nvUpdateLocation(ext.player, locIdx, (l) => ({
        ...l,
        heroes: [...l.heroes, ext.card!],
      }));
      const nextState = nvLog(
        nvReplacePlayer({ ...state, rngSeed: ext.nextSeed }, targetIndex, nextP),
        actorIndex,
        `Pepita trajo a Mamá Imelda a ${nextP.locations[locIdx].name}.`,
        'fate'
      );
      return handleEdFateCard(nextState, actorIndex, targetIndex, ext.card, locIdx) ?? nextState;
    }
    case 'ed_f_remember_me': {
      const ext = nvExtractFateCardFromZones(target, 'ed_f_hector_rivera', state.rngSeed);
      let cur = state;
      if (ext.card) {
        const dest = locIdx ?? 0;
        const nextP = nvUpdateLocation(ext.player, dest, (l) => ({
          ...l,
          heroes: [...l.heroes, ext.card!],
        }));
        cur = nvLog(
          nvReplacePlayer({ ...cur, rngSeed: ext.nextSeed }, targetIndex, nextP),
          actorIndex,
          `Recuérdame jugó a Héctor Rivera en ${nextP.locations[dest].name}.`,
          'fate'
        );
      }
      const totalHeroes = cur.players[targetIndex].locations.reduce(
        (s, l) => s + l.heroes.length,
        0
      );
      for (let i = 0; i < totalHeroes; i++) {
        const downIdx = getEdPhotoGrid(cur.players[targetIndex]).findIndex((u) => !u);
        if (downIdx < 0) break;
        cur = flipEdPhotoAt(cur, targetIndex, downIdx, 'up');
      }
      return cur;
    }
    case 'ed_f_escape_plan': {
      const opts: Array<{ id: string; label: string; sublabel: string }> = [];
      target.locations.forEach((l, fromIdx) => {
        l.heroes.forEach((h) => {
          target.locations.forEach((dest, toIdx) => {
            if (toIdx !== fromIdx) {
              opts.push({
                id: `hero:${fromIdx}:${h.uid}:${toIdx}`,
                label: `Mover Héroe ${h.name} → ${dest.name}`,
                sublabel: `Desde ${l.name}`,
              });
            }
          });
        });
        l.allies.forEach((a) => {
          target.locations.forEach((dest, toIdx) => {
            if (toIdx !== fromIdx) {
              opts.push({
                id: `ally:${fromIdx}:${a.uid}:${toIdx}`,
                label: `Mover Aliado ${a.name} → ${dest.name}`,
                sublabel: `Desde ${l.name}`,
              });
            }
          });
        });
      });
      if (opts.length === 0) {
        return nvLog(state, actorIndex, 'Plan de Escape: no hay Héroes ni Aliados para mover.', 'fate');
      }
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'ernesto_de_la_cruz',
          actorPlayerIndex: actorIndex,
          title: 'Plan de Escape',
          subtitle: 'Elige mover un Héroe o un Aliado a una nueva locación.',
          cardName: card.name,
          cardDefId: card.defId,
          options: opts,
          allowSkip: true,
          handlerKey: 'ed_escape_plan_exec',
          context: { targetIndex, actorIndex },
        }),
      };
    }
    default:
      return null;
  }
}

export function resolveEdChoice(
  state: GameState,
  handlerKey: string,
  optionId: string,
  context: Record<string, unknown>
): GameState | null {
  if (!handlerKey.startsWith('ed_')) return null;
  const base = { ...state, pending: null };
  const playerIndex = (context.playerIndex as number) ?? state.activePlayerIndex;
  const player = base.players[playerIndex];

  if (optionId === '__skip__') return base;

  switch (handlerKey) {
    case 'ed_flip_single_photo': {
      let nextState = flipEdPhotoAt(base, playerIndex, Number(optionId));
      if (context.discardOneAfter && nextState.players[playerIndex].hand.length > 0) {
        const p = nextState.players[playerIndex];
        const disc = p.hand[p.hand.length - 1];
        nextState = nvLog(
          nvReplacePlayer(nextState, playerIndex, {
            ...p,
            hand: p.hand.slice(0, -1),
            villainDiscard: [...p.villainDiscard, disc],
          }),
          playerIndex,
          `Cueste lo que Cueste descartó ${disc.name}.`,
          'action'
        );
      }
      return nextState;
    }
    case 'ed_forgetting_me_exec': {
      const idx = Number(optionId);
      let cur: GameState = base;
      for (const adj of ED_PHOTO_ADJACENCY[idx] ?? []) {
        cur = flipEdPhotoAt(cur, playerIndex, adj);
      }
      return cur;
    }
    case 'ed_guards_move_hero': {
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
      const nextState = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Guardias de Seguridad movieron a ${hero.name} a ${nextP.locations[toIdx].name}.`,
        'action'
      );
      return onEdHeroMoved(nextState, playerIndex, hero, toIdx);
    }
    case 'ed_extending_stay_pick': {
      const chosen = player.villainDiscard.find((c) => c.uid === optionId);
      if (!chosen) return base;
      const restDiscard = player.villainDiscard.filter((c) => c.uid !== optionId);
      const sh = nvShuffle([...player.villainDeck, ...restDiscard], base.rngSeed);
      const nextP: PlayerState = {
        ...player,
        hand: [...player.hand, chosen],
        villainDeck: sh.shuffled,
        villainDiscard: [],
      };
      return nvLog(
        nvReplacePlayer({ ...base, rngSeed: sh.nextSeed }, playerIndex, nextP),
        playerIndex,
        `Extendiendo su Estancia recuperó ${chosen.name} y barajó el descarte en el mazo.`,
        'action'
      );
    }
    case 'ed_own_stunts_choice': {
      if (optionId === 'move_ally') {
        return { ...base, pending: { type: 'move_ally_item', slotId: 'ed_own_stunts' } };
      }
      if (optionId === 'move_hero') {
        return { ...base, pending: { type: 'move_hero', slotId: 'ed_own_stunts' } };
      }
      return base;
    }
    case 'ed_escape_plan_exec': {
      const targetIndex = (context.targetIndex as number) ?? playerIndex;
      const actorIndex = (context.actorIndex as number) ?? state.activePlayerIndex;
      const tPlayer = base.players[targetIndex];
      const [kind, fromStr, uid, toStr] = optionId.split(':');
      const fromIdx = Number(fromStr);
      const toIdx = Number(toStr);
      if (kind === 'hero') {
        const hero = tPlayer.locations[fromIdx]?.heroes.find((h) => h.uid === uid);
        if (!hero) return base;
        let nextP = nvUpdateLocation(tPlayer, fromIdx, (l) => ({
          ...l,
          heroes: l.heroes.filter((h) => h.uid !== uid),
        }));
        nextP = nvUpdateLocation(nextP, toIdx, (l) => ({
          ...l,
          heroes: [...l.heroes, hero],
        }));
        const nextState = nvLog(
          nvReplacePlayer(base, targetIndex, nextP),
          actorIndex,
          `Plan de Escape movió a ${hero.name} a ${nextP.locations[toIdx].name}.`,
          'fate'
        );
        return onEdHeroMoved(nextState, targetIndex, hero, toIdx);
      }
      const ally = tPlayer.locations[fromIdx]?.allies.find((a) => a.uid === uid);
      if (!ally) return base;
      let nextP = nvUpdateLocation(tPlayer, fromIdx, (l) => ({
        ...l,
        allies: l.allies.filter((a) => a.uid !== uid),
      }));
      nextP = nvUpdateLocation(nextP, toIdx, (l) => ({
        ...l,
        allies: [...l.allies, ally],
      }));
      return nvLog(
        nvReplacePlayer(base, targetIndex, nextP),
        actorIndex,
        `Plan de Escape movió a ${ally.name} a ${nextP.locations[toIdx].name}.`,
        'fate'
      );
    }
    default:
      return base;
  }
}
