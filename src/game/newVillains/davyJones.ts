import { pluralize } from '../spanish';
import type {
  ActionSlot,
  CardInstance,
  FateCardInstance,
  GameState,
  LocationState,
  ObjectiveProgress,
  PlayerState,
  TreasureTokenState,
} from '../types';
import {
  nvDrawFateCards,
  nvLog,
  nvMakeChoice,
  nvReplacePlayer,
  nvShuffle,
  nvUpdateLocation,
  nvWinGame,
} from './helpers';

export function getDjCollectedCount(player: PlayerState): number {
  return (player.djTreasures ?? []).filter((t) => t.state === 'collected').length;
}

export function getDjHeroTreasure(
  player: PlayerState,
  heroUid: string
): TreasureTokenState | undefined {
  return (player.djTreasures ?? []).find(
    (t) =>
      (t.state === 'on_hero_facedown' || t.state === 'on_hero_faceup') &&
      t.heroUid === heroUid
  );
}

export function getDjObjectiveProgress(player: PlayerState): ObjectiveProgress {
  const collected = getDjCollectedCount(player);
  const revealed = (player.djTreasures ?? []).filter((t) => t.state === 'on_hero_faceup').length;
  return {
    current: collected,
    target: 5,
    label: `Tesoros conseguidos: ${collected}/5${revealed > 0 ? ` (${revealed} revelado${revealed > 1 ? 's' : ''})` : ''}`,
    readyToWin: collected >= 5,
  };
}

export function placeDjSupplyTreasureOnHero(
  state: GameState,
  playerIndex: number,
  heroUid: string
): GameState {
  const player = state.players[playerIndex];
  const treasures = [...(player.djTreasures ?? [])];
  if (getDjHeroTreasure(player, heroUid)) return state;
  const supplyIdx = treasures.findIndex((t) => t.state === 'supply');
  if (supplyIdx < 0) return state;
  treasures[supplyIdx] = {
    ...treasures[supplyIdx],
    state: 'on_hero_facedown',
    heroUid,
  };
  return nvLog(
    nvReplacePlayer(state, playerIndex, { ...player, djTreasures: treasures }),
    playerIndex,
    'Se coloca una ficha de Tesoro boca abajo sobre un Héroe.',
    'action'
  );
}

export function revealDjTreasureOnHero(
  state: GameState,
  playerIndex: number,
  heroUid: string
): GameState {
  const player = state.players[playerIndex];
  const treasures = [...(player.djTreasures ?? [])];
  const idx = treasures.findIndex(
    (t) => t.state === 'on_hero_facedown' && t.heroUid === heroUid
  );
  if (idx < 0) return state;
  const token = { ...treasures[idx], state: 'on_hero_faceup' as const };
  treasures[idx] = token;
  let nextP: PlayerState = { ...player, djTreasures: treasures };
  let msg = `¡Tesoro revelado: ${token.name}! (${token.description})`;
  // The Key: immediately discard entire hand
  if (token.id === 'the_key' && nextP.hand.length > 0) {
    nextP = {
      ...nextP,
      villainDiscard: [...nextP.villainDiscard, ...nextP.hand],
      hand: [],
    };
    msg += ' Davy Jones descarta toda su mano.';
  }
  return nvLog(nvReplacePlayer(state, playerIndex, nextP), playerIndex, msg, 'action');
}

export function isDjLocationBlockedByTreasureChest(
  player: PlayerState,
  locIdx: number
): boolean {
  const loc = player.locations[locIdx];
  if (!loc) return false;
  return loc.heroes.some((h) => {
    const t = getDjHeroTreasure(player, h.uid);
    return t?.state === 'on_hero_faceup' && t.id === 'treasure_chest';
  });
}

export function isDjKrakenBlockedForHero(player: PlayerState, heroUid: string): boolean {
  const t = getDjHeroTreasure(player, heroUid);
  return Boolean(t?.state === 'on_hero_faceup' && t.id === 'music_box');
}

export function isDjVanquishBlockedByJack(
  player: PlayerState,
  locIdx: number,
  slot: ActionSlot
): boolean {
  if (player.villainId !== 'davy_jones' || slot.type !== 'vanquish') return false;
  const loc = player.locations[locIdx];
  return Boolean(loc?.heroes.some((h) => h.defId === 'dj_f_jack_sparrow'));
}

export function getDjHeroStrengthMod(
  location: LocationState,
  hero: FateCardInstance,
  player?: PlayerState
): number {
  let mod = 0;
  if (player?.villainId === 'davy_jones') {
    const t = getDjHeroTreasure(player, hero.uid);
    if (t?.state === 'on_hero_faceup' && t.id === 'jacks_compass') {
      mod += 2;
    }
    if (hero.defId === 'dj_f_crew_of_the_black_pearl') {
      const otherHeroes = player.locations.reduce(
        (sum, l) => sum + l.heroes.filter((h) => h.uid !== hero.uid).length,
        0
      );
      mod += otherHeroes;
    }
  }
  if (hero.attachedItems?.some((it) => it.defId === 'dj_f_the_black_pearl')) {
    mod += 3;
  }
  return mod;
}

export function getDjAllyStrengthMod(
  location: LocationState,
  ally: CardInstance,
  player?: PlayerState
): number {
  if (ally.defId === 'dj_crew_of_the_flying_dutchman' && player) {
    const otherLocsWithAlly = player.locations.filter(
      (l) => l.id !== location.id && l.allies.length > 0
    ).length;
    return otherLocsWithAlly;
  }
  return 0;
}

export function onDjHeroDefeated(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  hero: FateCardInstance
): GameState {
  let cur = state;
  let player = cur.players[playerIndex];
  if (player.villainId !== 'davy_jones') return cur;

  // 1. Re-attach The Black Pearl if another Hero is at this location
  const blackPearl = hero.attachedItems?.find((it) => it.defId === 'dj_f_the_black_pearl');
  if (blackPearl && player.locations[locIdx].heroes.length > 0) {
    const nextHero = player.locations[locIdx].heroes[0];
    player = nvUpdateLocation(player, locIdx, (l) => ({
      ...l,
      heroes: l.heroes.map((h) =>
        h.uid === nextHero.uid
          ? { ...h, attachedItems: [...(h.attachedItems ?? []), blackPearl] }
          : h
      ),
    }));
    // Remove Black Pearl from fateDiscard if it was pushed there
    player = {
      ...player,
      fateDiscard: player.fateDiscard.filter((c) => c.uid !== blackPearl.uid),
    };
    cur = nvLog(
      nvReplacePlayer(cur, playerIndex, player),
      playerIndex,
      `La Perla Negra pasa a vincularse a ${nextHero.name}.`,
      'fate'
    );
  }

  // 2. James Norrington defeated -> +2 Power
  if (hero.defId === 'dj_f_james_norrington') {
    player = cur.players[playerIndex];
    player = { ...player, power: player.power + 2 };
    cur = nvLog(
      nvReplacePlayer(cur, playerIndex, player),
      playerIndex,
      'James Norrington derrotado: Davy Jones gana 2 de Poder.',
      'action'
    );
  }

  // 3. Treasure token on defeated hero
  player = cur.players[playerIndex];
  const treasure = getDjHeroTreasure(player, hero.uid);
  if (treasure) {
    if (treasure.state === 'on_hero_faceup') {
      const treasures = (player.djTreasures ?? []).map((t) =>
        t.id === treasure.id ? { ...t, state: 'collected' as const, heroUid: undefined } : t
      );
      let nextP: PlayerState = { ...player, djTreasures: treasures };
      // The Heart -> lose all Power
      if (treasure.id === 'the_heart') {
        nextP = { ...nextP, power: 0 };
      }
      // James Norrington in play -> +1 permanent Strength
      nextP = {
        ...nextP,
        locations: nextP.locations.map((l) => ({
          ...l,
          heroes: l.heroes.map((h) =>
            h.defId === 'dj_f_james_norrington'
              ? { ...h, strengthMod: (h.strengthMod ?? 0) + 1 }
              : h
          ),
        })),
      };
      cur = nvLog(
        nvReplacePlayer(cur, playerIndex, nextP),
        playerIndex,
        `¡Davy Jones consigue el Tesoro "${treasure.name}" (${getDjCollectedCount(nextP)}/5)!${treasure.id === 'the_heart' ? ' Pierde todo su Poder.' : ''}`,
        'action'
      );
      if (getDjCollectedCount(nextP) >= 5) {
        return nvWinGame(cur, playerIndex, 'Davy Jones consiguió las 5 fichas de Tesoro.');
      }
    } else {
      // Facedown treasure returns to supply shuffled
      const treasures = (player.djTreasures ?? []).map((t) =>
        t.id === treasure.id ? { ...t, state: 'supply' as const, heroUid: undefined } : t
      );
      const sh = nvShuffle(treasures, cur.rngSeed);
      cur = nvLog(
        nvReplacePlayer({ ...cur, rngSeed: sh.nextSeed }, playerIndex, {
          ...player,
          djTreasures: sh.shuffled,
        }),
        playerIndex,
        `El Tesoro boca abajo sobre ${hero.name} regresa a la reserva.`,
        'action'
      );
    }
  }
  return cur;
}

export function onDjMaccusUsedInVanquish(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  maccus: CardInstance
): GameState {
  const player = state.players[playerIndex];
  const otherAllies: Array<{ locIdx: number; ally: CardInstance }> = [];
  player.locations.forEach((l, li) => {
    l.allies.forEach((a) => {
      if (a.uid !== maccus.uid) otherAllies.push({ locIdx: li, ally: a });
    });
  });
  if (otherAllies.length === 0) return state;
  return {
    ...state,
    pending: nvMakeChoice({
      villainId: 'davy_jones',
      actorPlayerIndex: playerIndex,
      title: 'Primer Oficial Maccus — Sustituir Descarte',
      subtitle: 'Puedes descartar otro Aliado de tu Reino en lugar de Primer Oficial Maccus.',
      cardName: maccus.name,
      cardDefId: maccus.defId,
      options: otherAllies.map(({ locIdx: li, ally }) => ({
        id: `${li}:${ally.uid}`,
        label: `Descartar a ${ally.name} (Fuerza ${ally.strength ?? 1})`,
        sublabel: `En ${player.locations[li].name} — conservar a Maccus en ${player.locations[locIdx].name}`,
      })),
      allowSkip: true,
      skipLabel: 'Descartar a Maccus normalmente',
      handlerKey: 'dj_maccus_keep_swap',
      context: { playerIndex, maccusUid: maccus.uid, maccusLocIdx: locIdx },
      resumePending: state.pending ?? null,
    }),
  };
}

export function onDjHadrasDiscarded(state: GameState, playerIndex: number): GameState {
  const player = state.players[playerIndex];
  const facedownHeroes: Array<{ hero: FateCardInstance; locName: string }> = [];
  player.locations.forEach((l) => {
    l.heroes.forEach((h) => {
      const t = getDjHeroTreasure(player, h.uid);
      if (t?.state === 'on_hero_facedown') {
        facedownHeroes.push({ hero: h, locName: l.name });
      }
    });
  });
  if (facedownHeroes.length === 0) return state;
  if (facedownHeroes.length === 1) {
    return revealDjTreasureOnHero(state, playerIndex, facedownHeroes[0].hero.uid);
  }
  return {
    ...state,
    pending: nvMakeChoice({
      villainId: 'davy_jones',
      actorPlayerIndex: playerIndex,
      title: 'Hadras — Revelar Tesoro',
      subtitle: 'Hadras fue descartado: elige qué ficha de Tesoro boca abajo revelar.',
      cardName: 'Hadras',
      cardDefId: 'dj_hadras',
      options: facedownHeroes.map(({ hero, locName }) => ({
        id: hero.uid,
        label: hero.name,
        sublabel: `En ${locName}`,
      })),
      handlerKey: 'dj_reveal_treasure_pick',
      context: { playerIndex },
      resumePending: state.pending,
    }),
  };
}

export function handleDjPlayCard(
  state: GameState,
  playerIndex: number,
  card: CardInstance,
  locIdx?: number
): GameState | null {
  const player = state.players[playerIndex];
  switch (card.effectKey) {
    case 'dj_bootstrap_bill': {
      if (locIdx === undefined) return state;
      const loc = player.locations[locIdx];
      const candidates = loc.heroes.filter(
        (h) => getDjHeroTreasure(player, h.uid)?.state === 'on_hero_facedown'
      );
      if (candidates.length === 0) return state;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: playerIndex,
          title: 'Bootstrap Bill — Revelar Tesoro',
          subtitle: `Puedes revelar una ficha de Tesoro en ${loc.name}.`,
          cardName: card.name,
          cardDefId: card.defId,
          options: candidates.map((h) => ({ id: h.uid, label: h.name })),
          allowSkip: true,
          handlerKey: 'dj_reveal_treasure_pick',
          context: { playerIndex },
        }),
      };
    }
    case 'dj_the_black_spot': {
      const candidates: Array<{ hero: FateCardInstance; locName: string }> = [];
      player.locations.forEach((l) => {
        l.heroes.forEach((h) => {
          if (getDjHeroTreasure(player, h.uid)?.state === 'on_hero_facedown') {
            candidates.push({ hero: h, locName: l.name });
          }
        });
      });
      if (candidates.length === 0) {
        return nvLog(state, playerIndex, 'La Mancha Negra: no hay Tesoros boca abajo para revelar.', 'action');
      }
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: playerIndex,
          title: 'La Mancha Negra',
          subtitle: 'Elige un Héroe para revelar su ficha de Tesoro boca abajo.',
          cardName: card.name,
          cardDefId: card.defId,
          options: candidates.map(({ hero, locName }) => ({
            id: hero.uid,
            label: hero.name,
            sublabel: `En ${locName}`,
          })),
          handlerKey: 'dj_reveal_treasure_pick',
          context: { playerIndex },
        }),
      };
    }
    case 'dj_do_you_fear_death': {
      let curPlayer = player;
      let seed = state.rngSeed;
      const discarded: FateCardInstance[] = [];
      let foundHero: FateCardInstance | null = null;
      for (let safety = 0; safety < 30; safety++) {
        const dr = nvDrawFateCards(curPlayer, 1, seed);
        curPlayer = dr.player;
        seed = dr.nextSeed;
        if (dr.drawn.length === 0) break;
        const c = dr.drawn[0];
        if (c.type === 'hero') {
          foundHero = c;
          break;
        }
        discarded.push(c);
      }
      curPlayer = { ...curPlayer, fateDiscard: [...curPlayer.fateDiscard, ...discarded] };
      const nextState = nvReplacePlayer({ ...state, rngSeed: seed }, playerIndex, curPlayer);
      if (!foundHero) {
        return nvLog(nextState, playerIndex, '¿Temes a la Muerte?: no se encontró ningún Héroe.', 'action');
      }
      return {
        ...nextState,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: playerIndex,
          title: `¿Temes a la Muerte? — ${foundHero.name}`,
          subtitle: 'Elige dónde jugar este Héroe y colocarle una ficha de Tesoro boca abajo.',
          cardName: foundHero.name,
          cardDefId: foundHero.defId,
          options: curPlayer.locations.map((l, idx) => ({
            id: String(idx),
            label: l.name,
            sublabel: `${pluralize(l.heroes.length, 'Héroe', 'Héroes')} aquí`,
          })),
          handlerKey: 'dj_fear_death_place',
          context: { playerIndex, heroCard: foundHero },
        }),
      };
    }
    case 'dj_the_chase': {
      const opts: Array<{ id: string; label: string; sublabel: string }> = [];
      player.locations.forEach((l, fromIdx) => {
        l.heroes.forEach((h) => {
          player.locations.forEach((dest, toIdx) => {
            if (toIdx !== fromIdx && dest.allies.length > 0) {
              opts.push({
                id: `${fromIdx}:${h.uid}:${toIdx}`,
                label: `${h.name} → ${dest.name}`,
                sublabel: `Desde ${l.name}`,
              });
            }
          });
        });
      });
      if (opts.length === 0) {
        return nvLog(state, playerIndex, 'La Persecución: no hay movimientos válidos.', 'action');
      }
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: playerIndex,
          title: 'La Persecución',
          subtitle: 'Mueve un Héroe a una locación que tenga un Aliado.',
          cardName: card.name,
          cardDefId: card.defId,
          options: opts,
          handlerKey: 'dj_the_chase_move',
          context: { playerIndex },
        }),
      };
    }
    case 'dj_friends_becoming_enemies': {
      const allHeroes: Array<{ hero: FateCardInstance; locName: string; token?: TreasureTokenState }> = [];
      player.locations.forEach((l) => {
        l.heroes.forEach((h) => {
          allHeroes.push({ hero: h, locName: l.name, token: getDjHeroTreasure(player, h.uid) });
        });
      });
      const opts: Array<{ id: string; label: string; sublabel: string }> = [];
      for (const src of allHeroes) {
        if (!src.token) continue;
        for (const dst of allHeroes) {
          if (src.hero.uid === dst.hero.uid) continue;
          opts.push({
            id: `${src.hero.uid}:${dst.hero.uid}`,
            label: dst.token
              ? `Intercambiar: ${src.hero.name} ↔ ${dst.hero.name}`
              : `Mover Tesoro: ${src.hero.name} → ${dst.hero.name}`,
            sublabel: `${src.locName} / ${dst.locName}`,
          });
        }
      }
      if (opts.length === 0) {
        return nvLog(state, playerIndex, 'Amigos que se Vuelven Enemigos: no hay Héroes válidos.', 'action');
      }
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: playerIndex,
          title: 'Amigos que se Vuelven Enemigos',
          subtitle: 'Mueve o intercambia fichas de Tesoro entre dos Héroes.',
          cardName: card.name,
          cardDefId: card.defId,
          options: opts,
          handlerKey: 'dj_friends_swap',
          context: { playerIndex },
        }),
      };
    }
    case 'dj_wake_the_kraken': {
      const allies: Array<{ locIdx: number; ally: CardInstance }> = [];
      player.locations.forEach((l, li) => {
        l.allies.forEach((a) => allies.push({ locIdx: li, ally: a }));
      });
      if (allies.length === 0) {
        return nvLog(state, playerIndex, '¡Despertad al Kraken!: necesitas un Aliado en juego para descartar.', 'action');
      }
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: playerIndex,
          title: '¡Despertad al Kraken!',
          subtitle: 'Elige un Aliado en juego para descartar y jugar gratis al Kraken en tu locación.',
          cardName: card.name,
          cardDefId: card.defId,
          options: allies.map(({ locIdx: li, ally }) => ({
            id: `${li}:${ally.uid}`,
            label: ally.name,
            sublabel: `En ${player.locations[li].name}`,
          })),
          handlerKey: 'dj_wake_kraken_exec',
          context: { playerIndex },
        }),
      };
    }
    default:
      return null;
  }
}

export function handleDjFateCard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  card: FateCardInstance,
  locIdx?: number
): GameState | null {
  const target = state.players[targetIndex];
  switch (card.effectKey) {
    case 'dj_f_calypsos_love': {
      const newPower = Math.min(target.power, 2);
      return nvLog(
        nvReplacePlayer(state, targetIndex, { ...target, power: newPower }),
        actorIndex,
        `Amor de Calipso reduce el Poder de Davy Jones a ${newPower}.`,
        'fate'
      );
    }
    case 'dj_f_curse_you_jack_sparrow': {
      const withTreasure: FateCardInstance[] = [];
      target.locations.forEach((l) => {
        l.heroes.forEach((h) => {
          if (getDjHeroTreasure(target, h.uid)) withTreasure.push(h);
        });
      });
      if (withTreasure.length === 0) return state;
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'davy_jones',
          actorPlayerIndex: actorIndex,
          title: '¡Maldito Seas, Jack Sparrow!',
          subtitle: 'Retira una ficha de Tesoro de un Héroe y barájala en la reserva.',
          cardName: card.name,
          cardDefId: card.defId,
          options: withTreasure.map((h) => ({ id: h.uid, label: h.name })),
          handlerKey: 'dj_curse_sparrow_step1',
          context: { targetIndex, actorIndex },
        }),
      };
    }
    case 'dj_f_will_turner': {
      if (locIdx === undefined) return state;
      const loc = target.locations[locIdx];
      const weak = loc.allies.find((a) => (a.strength ?? 0) + (a.strengthMod ?? 0) <= 2);
      if (!weak) return state;
      let nextP = nvUpdateLocation(target, locIdx, (l) => ({
        ...l,
        allies: l.allies.filter((a) => a.uid !== weak.uid),
      }));
      nextP = { ...nextP, villainDiscard: [...nextP.villainDiscard, weak] };
      let nextState = nvLog(
        nvReplacePlayer(state, targetIndex, nextP),
        actorIndex,
        `Will Turner descarta a ${weak.name} de ${loc.name}.`,
        'fate'
      );
      if (weak.defId === 'dj_hadras') {
        nextState = onDjHadrasDiscarded(nextState, targetIndex);
      }
      return nextState;
    }
    case 'dj_f_where_does_it_point': {
      const withTreasureOpts: Array<{ id: string; label: string; sublabel: string }> = [];
      const withoutTreasureOpts: Array<{ id: string; label: string; sublabel: string }> = [];
      target.locations.forEach((l, fromIdx) => {
        l.heroes.forEach((h) => {
          const hasT = Boolean(getDjHeroTreasure(target, h.uid));
          target.locations.forEach((dest, toIdx) => {
            if (toIdx !== fromIdx) {
              const opt = {
                id: `${fromIdx}:${h.uid}:${toIdx}`,
                label: `${h.name} → ${dest.name}`,
                sublabel: `Desde ${l.name}`,
              };
              if (hasT) withTreasureOpts.push(opt);
              else withoutTreasureOpts.push(opt);
            }
          });
        });
      });
      if (withTreasureOpts.length > 0) {
        return {
          ...state,
          pending: nvMakeChoice({
            villainId: 'davy_jones',
            actorPlayerIndex: actorIndex,
            title: '¿Hacia Dónde Apunta? (1/2)',
            subtitle: 'Puedes mover un Héroe CON ficha de Tesoro a cualquier locación.',
            cardName: card.name,
            cardDefId: card.defId,
            options: withTreasureOpts,
            allowSkip: true,
            skipLabel: 'Omitir (pasar a Héroe sin Tesoro)',
            handlerKey: 'dj_where_point_step1',
            context: { targetIndex, actorIndex },
          }),
        };
      }
      if (withoutTreasureOpts.length > 0) {
        return {
          ...state,
          pending: nvMakeChoice({
            villainId: 'davy_jones',
            actorPlayerIndex: actorIndex,
            title: '¿Hacia Dónde Apunta?',
            subtitle: 'Puedes mover un Héroe SIN ficha de Tesoro a cualquier locación.',
            cardName: card.name,
            cardDefId: card.defId,
            options: withoutTreasureOpts,
            allowSkip: true,
            handlerKey: 'dj_where_point_step2',
            context: { targetIndex, actorIndex },
          }),
        };
      }
      return nvLog(state, actorIndex, '¿Hacia Dónde Apunta?: no hay Héroes para mover.', 'fate');
    }
    default:
      return null;
  }
}

export function resolveDjChoice(
  state: GameState,
  handlerKey: string,
  optionId: string,
  context: Record<string, unknown>
): GameState | null {
  if (!handlerKey.startsWith('dj_')) return null;
  const base = { ...state, pending: null };
  const playerIndex =
    (context.playerIndex as number) ?? (context.targetIndex as number) ?? state.activePlayerIndex;
  const player = base.players[playerIndex];

  if (optionId === '__skip__') {
    if (handlerKey === 'dj_where_point_step1') {
      const targetIndex = (context.targetIndex as number) ?? playerIndex;
      const actorIndex = (context.actorIndex as number) ?? state.activePlayerIndex;
      const tPlayer = base.players[targetIndex];
      const withoutTreasureOpts: Array<{ id: string; label: string; sublabel: string }> = [];
      tPlayer.locations.forEach((l, fromIdx) => {
        l.heroes.forEach((h) => {
          if (!getDjHeroTreasure(tPlayer, h.uid)) {
            tPlayer.locations.forEach((dest, toIdx) => {
              if (toIdx !== fromIdx) {
                withoutTreasureOpts.push({
                  id: `${fromIdx}:${h.uid}:${toIdx}`,
                  label: `${h.name} → ${dest.name}`,
                  sublabel: `Desde ${l.name}`,
                });
              }
            });
          }
        });
      });
      if (withoutTreasureOpts.length > 0) {
        return {
          ...base,
          pending: nvMakeChoice({
            villainId: 'davy_jones',
            actorPlayerIndex: actorIndex,
            title: '¿Hacia Dónde Apunta? (2/2)',
            subtitle: 'Puedes mover un Héroe SIN ficha de Tesoro a cualquier locación.',
            options: withoutTreasureOpts,
            allowSkip: true,
            handlerKey: 'dj_where_point_step2',
            context: { targetIndex, actorIndex },
          }),
        };
      }
    }
    return base;
  }

  switch (handlerKey) {
    case 'dj_reveal_treasure_pick':
      return revealDjTreasureOnHero(base, playerIndex, optionId);
    case 'dj_fear_death_place': {
      const hero = context.heroCard as FateCardInstance;
      const destIdx = Number(optionId);
      // Elizabeth Swann passive: +1 Strength whenever another Hero is played
      let nextP = nvUpdateLocation(player, destIdx, (l) => ({
        ...l,
        heroes: [...l.heroes, hero],
      }));
      nextP = {
        ...nextP,
        locations: nextP.locations.map((l) => ({
          ...l,
          heroes: l.heroes.map((h) =>
            h.defId === 'dj_f_elizabeth_swann' && h.uid !== hero.uid
              ? { ...h, strengthMod: (h.strengthMod ?? 0) + 1 }
              : h
          ),
        })),
      };
      const nextState = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `¿Temes a la Muerte? jugó a ${hero.name} en ${nextP.locations[destIdx].name}.`,
        'action'
      );
      return placeDjSupplyTreasureOnHero(nextState, playerIndex, hero.uid);
    }
    case 'dj_the_chase_move': {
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
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `La Persecución movió a ${hero.name} a ${nextP.locations[toIdx].name}.`,
        'action'
      );
    }
    case 'dj_friends_swap': {
      const [srcUid, dstUid] = optionId.split(':');
      const treasures = (player.djTreasures ?? []).map((t) => {
        if (t.heroUid === srcUid) return { ...t, heroUid: dstUid };
        if (t.heroUid === dstUid) return { ...t, heroUid: srcUid };
        return t;
      });
      return nvLog(
        nvReplacePlayer(base, playerIndex, { ...player, djTreasures: treasures }),
        playerIndex,
        'Amigos que se Vuelven Enemigos reasignó fichas de Tesoro entre Héroes.',
        'action'
      );
    }
    case 'dj_wake_kraken_exec': {
      const [liStr, allyUid] = optionId.split(':');
      const li = Number(liStr);
      const sacrificed = player.locations[li]?.allies.find((a) => a.uid === allyUid);
      if (!sacrificed) return base;
      let nextP = nvUpdateLocation(player, li, (l) => ({
        ...l,
        allies: l.allies.filter((a) => a.uid !== allyUid),
      }));
      nextP = { ...nextP, villainDiscard: [...nextP.villainDiscard, sacrificed] };

      // Find The Kraken in deck, discard, or hand
      let kraken: CardInstance | undefined;
      const handIdx = nextP.hand.findIndex((c) => c.defId === 'dj_the_kraken');
      const deckIdx = nextP.villainDeck.findIndex((c) => c.defId === 'dj_the_kraken');
      const discIdx = nextP.villainDiscard.findIndex((c) => c.defId === 'dj_the_kraken');
      let seed = base.rngSeed;
      if (handIdx >= 0) {
        kraken = nextP.hand[handIdx];
        nextP = { ...nextP, hand: nextP.hand.filter((_, i) => i !== handIdx) };
      } else if (deckIdx >= 0) {
        kraken = nextP.villainDeck[deckIdx];
        const sh = nvShuffle(
          nextP.villainDeck.filter((_, i) => i !== deckIdx),
          seed
        );
        seed = sh.nextSeed;
        nextP = { ...nextP, villainDeck: sh.shuffled };
      } else if (discIdx >= 0) {
        kraken = nextP.villainDiscard[discIdx];
        nextP = { ...nextP, villainDiscard: nextP.villainDiscard.filter((_, i) => i !== discIdx) };
      }

      if (kraken && nextP.currentLocation >= 0) {
        nextP = nvUpdateLocation(nextP, nextP.currentLocation, (l) => ({
          ...l,
          allies: [...l.allies, kraken!],
        }));
      }
      let nextState = nvLog(
        nvReplacePlayer({ ...base, rngSeed: seed }, playerIndex, nextP),
        playerIndex,
        kraken
          ? `¡Despertad al Kraken! descartó a ${sacrificed.name} y jugó gratis al Kraken en ${nextP.locations[nextP.currentLocation].name}.`
          : `¡Despertad al Kraken! descartó a ${sacrificed.name} (El Kraken ya estaba en juego).`,
        'action'
      );
      if (sacrificed.defId === 'dj_hadras') {
        nextState = onDjHadrasDiscarded(nextState, playerIndex);
      }
      return nextState;
    }
    case 'dj_curse_sparrow_step1': {
      const targetIndex = context.targetIndex as number;
      const target = base.players[targetIndex];
      const treasures = (target.djTreasures ?? []).map((t) =>
        t.heroUid === optionId ? { ...t, state: 'supply' as const, heroUid: undefined } : t
      );
      const sh = nvShuffle(treasures, base.rngSeed);
      const updated = { ...target, djTreasures: sh.shuffled };
      let nextState = nvReplacePlayer({ ...base, rngSeed: sh.nextSeed }, targetIndex, updated);
      // Place facedown on a Hero without one (prefer another hero if available)
      const candidates: FateCardInstance[] = [];
      updated.locations.forEach((l) => {
        l.heroes.forEach((h) => {
          if (!getDjHeroTreasure(updated, h.uid)) candidates.push(h);
        });
      });
      const chosen = candidates.find((h) => h.uid !== optionId) ?? candidates[0];
      if (chosen) {
        nextState = placeDjSupplyTreasureOnHero(nextState, targetIndex, chosen.uid);
      }
      return nvLog(
        nextState,
        (context.actorIndex as number) ?? targetIndex,
        '¡Maldito Seas, Jack Sparrow! barajó una ficha de Tesoro y colocó una nueva boca abajo.',
        'fate'
      );
    }
    case 'dj_where_point_step1': {
      const targetIndex = (context.targetIndex as number) ?? playerIndex;
      const actorIndex = (context.actorIndex as number) ?? state.activePlayerIndex;
      const tPlayer = base.players[targetIndex];
      const [fromStr, heroUid, toStr] = optionId.split(':');
      const fromIdx = Number(fromStr);
      const toIdx = Number(toStr);
      const hero = tPlayer.locations[fromIdx]?.heroes.find((h) => h.uid === heroUid);
      let nextState: GameState = base;
      if (hero) {
        let nextP = nvUpdateLocation(tPlayer, fromIdx, (l) => ({
          ...l,
          heroes: l.heroes.filter((h) => h.uid !== heroUid),
        }));
        nextP = nvUpdateLocation(nextP, toIdx, (l) => ({
          ...l,
          heroes: [...l.heroes, hero],
        }));
        nextState = nvLog(
          nvReplacePlayer(base, targetIndex, nextP),
          actorIndex,
          `¿Hacia Dónde Apunta? movió a ${hero.name} (con Tesoro) a ${nextP.locations[toIdx].name}.`,
          'fate'
        );
      }
      const updatedTarget = nextState.players[targetIndex];
      const withoutTreasureOpts: Array<{ id: string; label: string; sublabel: string }> = [];
      updatedTarget.locations.forEach((l, fIdx) => {
        l.heroes.forEach((h) => {
          if (!getDjHeroTreasure(updatedTarget, h.uid)) {
            updatedTarget.locations.forEach((dest, tIdx) => {
              if (tIdx !== fIdx) {
                withoutTreasureOpts.push({
                  id: `${fIdx}:${h.uid}:${tIdx}`,
                  label: `${h.name} → ${dest.name}`,
                  sublabel: `Desde ${l.name}`,
                });
              }
            });
          }
        });
      });
      if (withoutTreasureOpts.length > 0) {
        return {
          ...nextState,
          pending: nvMakeChoice({
            villainId: 'davy_jones',
            actorPlayerIndex: actorIndex,
            title: '¿Hacia Dónde Apunta? (2/2)',
            subtitle: 'Puedes mover además un Héroe SIN ficha de Tesoro a cualquier locación.',
            options: withoutTreasureOpts,
            allowSkip: true,
            handlerKey: 'dj_where_point_step2',
            context: { targetIndex, actorIndex },
          }),
        };
      }
      return nextState;
    }
    case 'dj_where_point_step2': {
      const targetIndex = (context.targetIndex as number) ?? playerIndex;
      const actorIndex = (context.actorIndex as number) ?? state.activePlayerIndex;
      const tPlayer = base.players[targetIndex];
      const [fromStr, heroUid, toStr] = optionId.split(':');
      const fromIdx = Number(fromStr);
      const toIdx = Number(toStr);
      const hero = tPlayer.locations[fromIdx]?.heroes.find((h) => h.uid === heroUid);
      if (!hero) return base;
      let nextP = nvUpdateLocation(tPlayer, fromIdx, (l) => ({
        ...l,
        heroes: l.heroes.filter((h) => h.uid !== heroUid),
      }));
      nextP = nvUpdateLocation(nextP, toIdx, (l) => ({
        ...l,
        heroes: [...l.heroes, hero],
      }));
      return nvLog(
        nvReplacePlayer(base, targetIndex, nextP),
        actorIndex,
        `¿Hacia Dónde Apunta? movió a ${hero.name} (sin Tesoro) a ${nextP.locations[toIdx].name}.`,
        'fate'
      );
    }
    case 'dj_maccus_keep_swap': {
      const maccusUid = context.maccusUid as string;
      const maccusLocIdx = Number(context.maccusLocIdx ?? 0);
      const [otherLocStr, otherUid] = optionId.split(':');
      const otherLocIdx = Number(otherLocStr);
      const maccus = player.villainDiscard.find((c) => c.uid === maccusUid);
      const otherAlly = player.locations[otherLocIdx]?.allies.find((a) => a.uid === otherUid);
      if (!maccus || !otherAlly) return base;
      let nextP = nvUpdateLocation(player, otherLocIdx, (l) => ({
        ...l,
        allies: l.allies.filter((a) => a.uid !== otherUid),
      }));
      nextP = nvUpdateLocation(nextP, maccusLocIdx, (l) => ({
        ...l,
        allies: [...l.allies, maccus],
      }));
      nextP = {
        ...nextP,
        villainDiscard: [...nextP.villainDiscard.filter((c) => c.uid !== maccusUid), otherAlly],
      };
      let nextState = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Primer Oficial Maccus permanece en ${nextP.locations[maccusLocIdx].name}; se descarta a ${otherAlly.name} en su lugar.`,
        'action'
      );
      if (otherAlly.defId === 'dj_hadras') {
        nextState = onDjHadrasDiscarded(nextState, playerIndex);
      }
      return nextState;
    }
    default:
      return base;
  }
}
