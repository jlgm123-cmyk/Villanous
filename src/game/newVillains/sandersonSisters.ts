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
  SS_RECIPE_STEPS,
  isSandersonWitch,
  nvDrawFateCards,
  nvDrawVillainCards,
  nvFindHero,
  nvLog,
  nvMakeChoice,
  nvReplacePlayer,
  nvShuffle,
  nvUpdateLocation,
  nvWinGame,
} from './helpers';

export function hasSsHallowedGroundAtLocation(loc: LocationState): boolean {
  return (loc.fateItems ?? []).some((i) => i.defId === 'ss_f_hallowed_ground');
}

export function isHeroSalted(hero: FateCardInstance): boolean {
  return Boolean(hero.attachedItems?.some((i) => i.defId === 'ss_f_salt'));
}

export function hasSsDaniInPlay(player: PlayerState): boolean {
  return Boolean(nvFindHero(player, (h) => h.defId === 'ss_f_dani_dennison'));
}

export function getSsObjectiveProgress(player: PlayerState): ObjectiveProgress {
  const step = player.ssRecipeStep ?? 0;
  const cauldron = Boolean(player.ssCauldronActive);
  const potionHolder = nvFindHero(player, (h) => Boolean(h.hasLifePotion));
  if (potionHolder) {
    return {
      current: 5,
      target: 5,
      label: `¡Vence a ${potionHolder.hero.name} (Poción de Vida)!`,
      readyToWin: true,
    };
  }
  if (!cauldron) {
    return {
      current: 0,
      target: 5,
      label: 'Juega una Bruja en la Cabaña para activar el Caldero',
      readyToWin: false,
    };
  }
  const curStepInfo = SS_RECIPE_STEPS[step];
  return {
    current: step,
    target: 5,
    label: curStepInfo
      ? `Caldero ${step}/5 · ${curStepInfo.name}${player.ssDaylightSavingsActive ? ' (Bloqueado)' : ''}`
      : `Poción de Vida lista (${step}/5)`,
    readyToWin: step >= 5,
  };
}

export function canSsTargetHero(player: PlayerState, hero: FateCardInstance): boolean {
  if (player.villainId !== 'sanderson_sisters') return true;
  if (hero.defId === 'ss_f_binx') return false;
  if (isHeroSalted(hero)) return false;
  if (hasSsDaniInPlay(player) && hero.defId !== 'ss_f_dani_dennison') return false;
  const loc = player.locations.find((l) => l.heroes.some((h) => h.uid === hero.uid));
  if (loc && hasSsHallowedGroundAtLocation(loc)) return false;
  return true;
}

export function isSsSlotBlocked(
  player: PlayerState,
  locIdx: number,
  slot: ActionSlot
): boolean {
  if (player.villainId !== 'sanderson_sisters') return false;
  const loc = player.locations[locIdx];
  if (!loc) return false;
  if (hasSsHallowedGroundAtLocation(loc)) {
    if (slot.position === 'top') return true;
    if (slot.type === 'vanquish' || slot.type === 'activate') return true;
  }
  return false;
}

export function getSsAllyStrengthMod(
  ally: CardInstance,
  player?: PlayerState
): number {
  if (!player || player.villainId !== 'sanderson_sisters') return 0;
  if (isSandersonWitch(ally)) {
    const otherWitches = player.locations.reduce(
      (sum, l) => sum + l.allies.filter((a) => isSandersonWitch(a) && a.uid !== ally.uid).length,
      0
    );
    return otherWitches;
  }
  return 0;
}

/** Attach Life Potion to Max Dennison (if in play) or first eligible Hero (not Binx) */
export function attachSsLifePotion(state: GameState, playerIndex: number): GameState {
  const player = state.players[playerIndex];
  const alreadyAttached = nvFindHero(player, (h) => Boolean(h.hasLifePotion));
  if (alreadyAttached) return state;

  const max = nvFindHero(player, (h) => h.defId === 'ss_f_max_dennison');
  const target =
    max ?? nvFindHero(player, (h) => h.defId !== 'ss_f_binx');
  if (!target) {
    return nvLog(
      state,
      playerIndex,
      '¡Poción de Vida lista! Se adjuntará en cuanto haya un Héroe elegible en el Reino.',
      'action'
    );
  }
  const nextP = nvUpdateLocation(player, target.locIdx, (l) => ({
    ...l,
    heroes: l.heroes.map((h) =>
      h.uid === target.hero.uid ? { ...h, hasLifePotion: true } : h
    ),
  }));
  return nvLog(
    nvReplacePlayer(state, playerIndex, nextP),
    playerIndex,
    `¡Poción de Vida completada y adjunta a ${target.hero.name}! Derrótalo para ganar.`,
    'action'
  );
}

/** Evaluate and advance Spellbook Recipe steps whenever conditions are met */
export function evaluateSsRecipeProgress(
  state: GameState,
  playerIndex: number,
  justVanquished = false
): GameState {
  let cur = state;
  let p = cur.players[playerIndex];
  if (p.villainId !== 'sanderson_sisters') return cur;

  // Activate Cauldron if any Witch is at Sanderson Sisters' Cottage (loc 1)
  if (!p.ssCauldronActive) {
    const hasWitchAtCottage = p.locations[1]?.allies.some(isSandersonWitch);
    if (hasWitchAtCottage) {
      p = { ...p, ssCauldronActive: true };
      cur = nvLog(
        nvReplacePlayer(cur, playerIndex, p),
        playerIndex,
        '¡Una Bruja entra en la Cabaña: se coloca el Caldero de las Brujas!',
        'action'
      );
    }
  }
  if (!p.ssCauldronActive || p.ssDaylightSavingsActive) return cur;

  let step = p.ssRecipeStep ?? 0;
  let advanced = true;
  while (advanced && step < 5) {
    advanced = false;
    p = cur.players[playerIndex];
    if (step === 0 && (p.ssPowerSpentThisTurn ?? 0) >= 5) {
      advanced = true;
    } else if (step === 1 && justVanquished) {
      advanced = true;
    } else if (step === 2 && p.locations.filter((l) => l.allies.length > 0).length >= 3) {
      advanced = true;
    } else if (step === 3 && (p.locations[3]?.heroes.length ?? 0) >= 2) {
      advanced = true;
    } else if (step === 4 && (p.ssActivatesThisTurn ?? 0) >= 3) {
      advanced = true;
    }
    if (advanced) {
      const completed = SS_RECIPE_STEPS[step];
      step += 1;
      cur = nvLog(
        nvReplacePlayer(cur, playerIndex, { ...p, ssRecipeStep: step }),
        playerIndex,
        `¡Ingrediente añadido al Caldero (${step}/5): ${completed.name}!`,
        'action'
      );
      if (step >= 5) {
        cur = attachSsLifePotion(cur, playerIndex);
      }
    }
  }
  return cur;
}

export function onSsHeroDefeated(
  state: GameState,
  playerIndex: number,
  hero: FateCardInstance
): GameState {
  const player = state.players[playerIndex];
  if (player.villainId !== 'sanderson_sisters') return state;
  if (hero.hasLifePotion) {
    return nvWinGame(
      state,
      playerIndex,
      `Las Hermanas Sanderson derrotaron a ${hero.name} con la Poción de Vida.`
    );
  }
  return evaluateSsRecipeProgress(state, playerIndex, true);
}

export function onSsAllyMoved(
  state: GameState,
  playerIndex: number,
  ally: CardInstance,
  toLocIdx: number
): GameState {
  let cur = state;
  const p = cur.players[playerIndex];
  if (p.villainId !== 'sanderson_sisters') return cur;
  // Moving a Witch to Salem Cemetery (loc 0) discards Daylight Savings
  if (isSandersonWitch(ally) && toLocIdx === 0 && p.ssDaylightSavingsActive) {
    cur = nvLog(
      nvReplacePlayer(cur, playerIndex, { ...p, ssDaylightSavingsActive: false }),
      playerIndex,
      'Una Bruja entró en el Cementerio de Salem: Horario de Verano se descarta.',
      'action'
    );
  }
  return evaluateSsRecipeProgress(cur, playerIndex);
}

export function onSsVillainMove(
  state: GameState,
  playerIndex: number,
  toLocIdx: number
): GameState {
  const p = state.players[playerIndex];
  if (p.villainId !== 'sanderson_sisters') return state;
  // Binx: when moving to Binx's location, reveal Fate until Effect and play it
  const hasBinx = p.locations[toLocIdx]?.heroes.some((h) => h.defId === 'ss_f_binx');
  if (!hasBinx) return state;
  let curP = p;
  let seed = state.rngSeed;
  const discarded: FateCardInstance[] = [];
  let foundEffect: FateCardInstance | null = null;
  for (let i = 0; i < 20; i++) {
    const dr = nvDrawFateCards(curP, 1, seed);
    curP = dr.player;
    seed = dr.nextSeed;
    if (dr.drawn.length === 0) break;
    if (dr.drawn[0].type === 'effect') {
      foundEffect = dr.drawn[0];
      break;
    }
    discarded.push(dr.drawn[0]);
  }
  curP = { ...curP, fateDiscard: [...curP.fateDiscard, ...discarded, ...(foundEffect ? [foundEffect] : [])] };
  let nextState = nvReplacePlayer({ ...state, rngSeed: seed }, playerIndex, curP);
  if (foundEffect) {
    const oppIdx =
      state.players.length > 1
        ? (playerIndex + 1) % state.players.length
        : playerIndex;
    nextState = nvLog(
      nextState,
      playerIndex,
      `Binx reveló y activó ${foundEffect.name}.`,
      'fate'
    );
    return handleSsFateCard(nextState, oppIdx, playerIndex, foundEffect) ?? nextState;
  }
  return nextState;
}

export function handleSsPlayCard(
  state: GameState,
  playerIndex: number,
  card: CardInstance,
  costPaid: number
): GameState | null {
  const player = state.players[playerIndex];
  const updatedP: PlayerState = {
    ...player,
    ssPowerSpentThisTurn: (player.ssPowerSpentThisTurn ?? 0) + costPaid,
  };
  let cur = nvReplacePlayer(state, playerIndex, updatedP);
  cur = evaluateSsRecipeProgress(cur, playerIndex);
  const p = cur.players[playerIndex];

  switch (card.effectKey) {
    case 'ss_pay_the_toll': {
      const dr = nvDrawVillainCards(p, 2, cur.rngSeed);
      const nextState = nvLog(
        nvReplacePlayer({ ...cur, rngSeed: dr.nextSeed }, playerIndex, dr.player),
        playerIndex,
        `Paga el Peaje: robas ${dr.drawn.length} cartas y ganas una acción de Mover Héroe.`,
        'action'
      );
      return {
        ...nextState,
        pending: { type: 'move_hero', slotId: 'ss_pay_the_toll' },
      };
    }
    case 'ss_just_enough_left': {
      return {
        ...cur,
        pending: nvMakeChoice({
          villainId: 'sanderson_sisters',
          actorPlayerIndex: playerIndex,
          title: 'Queda Justo lo Suficiente',
          subtitle: 'Elige una acción gratuita de Vencer o Activar.',
          cardName: card.name,
          cardDefId: card.defId,
          options: [
            { id: 'vanquish', label: 'Realizar Vencer' },
            { id: 'activate', label: 'Realizar Activar' },
          ],
          allowSkip: true,
          handlerKey: 'ss_just_enough_choice',
          context: { playerIndex },
        }),
      };
    }
    case 'ss_share_the_life_force': {
      return {
        ...cur,
        pending: { type: 'vanquish_select', slotId: 'ss_share_the_life_force', selectedAllyUids: [] },
      };
    }
    case 'ss_were_home': {
      return {
        ...cur,
        pending: nvMakeChoice({
          villainId: 'sanderson_sisters',
          actorPlayerIndex: playerIndex,
          title: 'Estamos en Casa',
          subtitle: 'Busca una Bruja y juégala gratis en la Cabaña, o mueve todas las Brujas a la Cabaña.',
          cardName: card.name,
          cardDefId: card.defId,
          options: [
            { id: 'summon_witch', label: 'Buscar y jugar gratis una Bruja en la Cabaña' },
            { id: 'gather_witches', label: 'Mover todas las Brujas en juego a la Cabaña' },
          ],
          handlerKey: 'ss_were_home_exec',
          context: { playerIndex },
        }),
      };
    }
    case 'ss_make_thyself_known': {
      const pool = [...p.villainDeck, ...p.villainDiscard];
      if (pool.length === 0) return cur;
      return {
        ...cur,
        pending: nvMakeChoice({
          villainId: 'sanderson_sisters',
          actorPlayerIndex: playerIndex,
          title: 'Date a Conocer',
          subtitle: 'Elige cualquier carta de tu mazo o descarte para llevar a tu mano.',
          cardName: card.name,
          cardDefId: card.defId,
          options: pool.slice(0, 15).map((c) => ({
            id: c.uid,
            label: `${c.name} (Coste ${c.cost})`,
            sublabel: c.type === 'ally' ? `Fuerza ${c.strength ?? 1}` : c.type,
          })),
          handlerKey: 'ss_make_thyself_pick',
          context: { playerIndex },
        }),
      };
    }
    case 'ss_you_cant_save_your_friends': {
      // Check if Witches occupy 2 or 3 adjacent locations
      const witchLocs = [0, 1, 2, 3].map((i) => p.locations[i].allies.some(isSandersonWitch));
      const has3Adj = (witchLocs[0] && witchLocs[1] && witchLocs[2]) || (witchLocs[1] && witchLocs[2] && witchLocs[3]);
      const has2Adj =
        (witchLocs[0] && witchLocs[1]) ||
        (witchLocs[1] && witchLocs[2]) ||
        (witchLocs[2] && witchLocs[3]);
      const toRemove = has3Adj ? 2 : has2Adj ? 1 : 0;
      if (toRemove === 0) {
        return nvLog(cur, playerIndex, 'No Puedes Salvar a tus Amigos: no hay Brujas en locaciones adyacentes.', 'action');
      }
      let nextP = p;
      let removed = 0;
      // Remove Hallowed Ground or Salt items
      for (let li = 0; li < nextP.locations.length && removed < toRemove; li++) {
        const loc = nextP.locations[li];
        if ((loc.fateItems ?? []).length > 0) {
          const rem = loc.fateItems![0];
          nextP = nvUpdateLocation(nextP, li, (l) => ({
            ...l,
            fateItems: (l.fateItems ?? []).slice(1),
          }));
          nextP = { ...nextP, fateDiscard: [...nextP.fateDiscard, rem] };
          removed++;
        }
        for (const h of loc.heroes) {
          if (removed >= toRemove) break;
          if ((h.attachedItems ?? []).length > 0) {
            const rem = h.attachedItems![0];
            nextP = nvUpdateLocation(nextP, li, (l) => ({
              ...l,
              heroes: l.heroes.map((hh) =>
                hh.uid === h.uid ? { ...hh, attachedItems: (hh.attachedItems ?? []).slice(1) } : hh
              ),
            }));
            nextP = { ...nextP, fateDiscard: [...nextP.fateDiscard, rem] };
            removed++;
          }
        }
      }
      return nvLog(
        nvReplacePlayer(cur, playerIndex, nextP),
        playerIndex,
        `No Puedes Salvar a tus Amigos retiró ${pluralize(removed, 'Objeto', 'Objetos')} en juego.`,
        'action'
      );
    }
    case 'ss_dance_dance_dance': {
      // Buff one Witch +1 Strength for each Witch? Text: pick 1 ability per Witch (buff 1 witch +1, move witch, move hero)
      const firstWitch = p.locations.findIndex((l) => l.allies.some(isSandersonWitch));
      if (firstWitch >= 0) {
        const w = p.locations[firstWitch].allies.find(isSandersonWitch)!;
        const nextP = nvUpdateLocation(p, firstWitch, (l) => ({
          ...l,
          allies: l.allies.map((a) =>
            a.uid === w.uid ? { ...a, strengthMod: (a.strengthMod ?? 0) + 1 } : a
          ),
        }));
        return nvLog(
          nvReplacePlayer(cur, playerIndex, nextP),
          playerIndex,
          `Baila, Baila, Baila otorga +1 de Fuerza a ${w.name}.`,
          'action'
        );
      }
      return cur;
    }
    case 'ss_master': {
      // Move a Witch or Hero to Salem Town (loc 2)
      const opts: Array<{ id: string; label: string; sublabel: string }> = [];
      p.locations.forEach((l, li) => {
        if (li === 2) return;
        l.allies.filter(isSandersonWitch).forEach((w) =>
          opts.push({ id: `witch:${li}:${w.uid}`, label: `Mover Bruja ${w.name} → Pueblo de Salem`, sublabel: `Desde ${l.name}` })
        );
        l.heroes.filter((h) => !isHeroSalted(h)).forEach((h) =>
          opts.push({ id: `hero:${li}:${h.uid}`, label: `Mover Héroe ${h.name} → Pueblo de Salem`, sublabel: `Desde ${l.name}` })
        );
      });
      if (opts.length === 0) return cur;
      return {
        ...cur,
        pending: nvMakeChoice({
          villainId: 'sanderson_sisters',
          actorPlayerIndex: playerIndex,
          title: '¡Amo!',
          subtitle: 'Mueve una Bruja o un Héroe al Pueblo de Salem.',
          cardName: card.name,
          cardDefId: card.defId,
          options: opts,
          handlerKey: 'ss_master_move',
          context: { playerIndex },
        }),
      };
    }
    default:
      return cur;
  }
}

export function handleSsActivateCard(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  card: CardInstance
): GameState | null {
  const player = state.players[playerIndex];
  let nextP: PlayerState = {
    ...player,
    ssActivatesThisTurn: (player.ssActivatesThisTurn ?? 0) + 1,
  };
  let cur = nvReplacePlayer(state, playerIndex, nextP);

  if (card.defId === 'ss_winifred_sanderson') {
    nextP = { ...cur.players[playerIndex], ssWinifredDiscount: (player.ssWinifredDiscount ?? 0) + 1 };
    cur = nvLog(
      nvReplacePlayer(cur, playerIndex, nextP),
      playerIndex,
      'Winifred Sanderson activada: los Efectos cuestan 1 menos de Poder este turno.',
      'action'
    );
    return evaluateSsRecipeProgress(cur, playerIndex);
  }
  if (card.defId === 'ss_sarah_sanderson') {
    // Move all Heroes (not Salted) to Sarah's location
    const movedHeroes: FateCardInstance[] = [];
    const newLocs = cur.players[playerIndex].locations.map((l, li) => {
      if (li === locIdx) return l;
      const stay: FateCardInstance[] = [];
      for (const h of l.heroes) {
        if (isHeroSalted(h)) stay.push(h);
        else movedHeroes.push(h);
      }
      return { ...l, heroes: stay };
    });
    newLocs[locIdx] = {
      ...newLocs[locIdx],
      heroes: [...newLocs[locIdx].heroes, ...movedHeroes],
    };
    cur = nvLog(
      nvReplacePlayer(cur, playerIndex, { ...cur.players[playerIndex], locations: newLocs }),
      playerIndex,
      `Sarah Sanderson atrajo ${pluralize(movedHeroes.length, 'Héroe', 'Héroes')} a ${newLocs[locIdx].name}.`,
      'action'
    );
    return evaluateSsRecipeProgress(cur, playerIndex);
  }
  if (card.defId === 'ss_mary_sanderson') {
    // Search & play a Hero to Mary's location
    const p = cur.players[playerIndex];
    const heroInDeck = p.fateDeck.find((c) => c.type === 'hero');
    const heroInDiscard = p.fateDiscard.find((c) => c.type === 'hero');
    const picked = heroInDeck ?? heroInDiscard;
    if (picked) {
      let nextDeck = p.fateDeck;
      let nextDisc = p.fateDiscard;
      let seed = cur.rngSeed;
      if (heroInDeck) {
        const sh = nvShuffle(
          p.fateDeck.filter((c) => c.uid !== picked.uid),
          seed
        );
        nextDeck = sh.shuffled;
        seed = sh.nextSeed;
      } else {
        nextDisc = p.fateDiscard.filter((c) => c.uid !== picked.uid);
      }
      let updated = nvUpdateLocation(
        { ...p, fateDeck: nextDeck, fateDiscard: nextDisc },
        locIdx,
        (l) => ({ ...l, heroes: [...l.heroes, picked] })
      );
      cur = nvLog(
        nvReplacePlayer({ ...cur, rngSeed: seed }, playerIndex, updated),
        playerIndex,
        `Mary Sanderson encontró y jugó a ${picked.name} en ${updated.locations[locIdx].name}.`,
        'action'
      );
    }
    return evaluateSsRecipeProgress(cur, playerIndex);
  }
  return evaluateSsRecipeProgress(cur, playerIndex);
}

export function handleSsFateCard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  card: FateCardInstance,
  locIdx?: number
): GameState | null {
  const target = state.players[targetIndex];
  switch (card.effectKey) {
    case 'ss_daylight_savings': {
      return nvLog(
        nvReplacePlayer(state, targetIndex, { ...target, ssDaylightSavingsActive: true }),
        actorIndex,
        'Horario de Verano bloquea la página actual de la Receta hasta que una Bruja se mueva al Cementerio de Salem.',
        'fate'
      );
    }
    case 'ss_sunrise': {
      const nextP: PlayerState = {
        ...target,
        locations: target.locations.map((l) => ({
          ...l,
          allies: l.allies.map((a) =>
            isSandersonWitch(a) ? { ...a, strengthMod: (a.strengthMod ?? 0) - 1 } : a
          ),
        })),
      };
      return nvLog(
        nvReplacePlayer(state, targetIndex, nextP),
        actorIndex,
        'Amanecer: todas las Brujas reciben -1 de Fuerza.',
        'fate'
      );
    }
    case 'ss_hallowed_ground': {
      const dest = locIdx ?? 1;
      const nextP = nvUpdateLocation(target, dest, (l) => ({
        ...l,
        fateItems: [...(l.fateItems ?? []), card],
      }));
      return nvLog(
        nvReplacePlayer(state, targetIndex, nextP),
        actorIndex,
        `Tierra Sagrada colocada en ${nextP.locations[dest].name} (tapa acciones e impide Vencer/Activar).`,
        'fate'
      );
    }
    case 'ss_fire_its_hot': {
      const witchLoc = target.locations.findIndex((l) => l.allies.some(isSandersonWitch));
      if (witchLoc < 0) return state;
      const witch = target.locations[witchLoc].allies.find(isSandersonWitch)!;
      const sh = nvShuffle([...target.villainDeck, witch], state.rngSeed);
      const nextP = nvUpdateLocation(
        { ...target, villainDeck: sh.shuffled },
        witchLoc,
        (l) => ({ ...l, allies: l.allies.filter((a) => a.uid !== witch.uid) })
      );
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: sh.nextSeed }, targetIndex, nextP),
        actorIndex,
        `¡Fuego, Quema! devolvió a ${witch.name} al mazo de Villano.`,
        'fate'
      );
    }
    case 'ss_we_have_a_child': {
      let nextP = target;
      const allyLoc = nextP.locations.findIndex((l) => l.allies.some((a) => !isSandersonWitch(a)));
      if (allyLoc >= 0) {
        const ally = nextP.locations[allyLoc].allies.find((a) => !isSandersonWitch(a))!;
        nextP = nvUpdateLocation(nextP, allyLoc, (l) => ({
          ...l,
          allies: l.allies.filter((a) => a.uid !== ally.uid),
        }));
        const attached = ally.attachedItems ?? [];
        nextP = {
          ...nextP,
          villainDiscard: [...nextP.villainDiscard, ...attached, { ...ally, attachedItems: [] }],
        };
      }
      const sh = nvShuffle([...nextP.villainDeck, ...nextP.villainDiscard], state.rngSeed);
      nextP = { ...nextP, villainDeck: sh.shuffled, villainDiscard: [] };
      return nvLog(
        nvReplacePlayer({ ...state, rngSeed: sh.nextSeed }, targetIndex, nextP),
        actorIndex,
        'Tenemos un Niño barajó el descarte de las Hermanas Sanderson en su mazo.',
        'fate'
      );
    }
    case 'ss_max_dennison': {
      // Transfer Life Potion to Max Dennison if already on another Hero
      const holder = nvFindHero(target, (h) => Boolean(h.hasLifePotion));
      if (!holder || holder.hero.uid === card.uid) return state;
      const nextP: PlayerState = {
        ...target,
        locations: target.locations.map((l) => ({
          ...l,
          heroes: l.heroes.map((h) => {
            if (h.uid === holder.hero.uid) return { ...h, hasLifePotion: false };
            if (h.uid === card.uid) return { ...h, hasLifePotion: true };
            return h;
          }),
        })),
      };
      return nvLog(
        nvReplacePlayer(state, targetIndex, nextP),
        actorIndex,
        'Max Dennison toma la Poción de Vida.',
        'fate'
      );
    }
    case 'ss_burning_rain_of_death': {
      const lost = target.hand.slice(0, 2);
      const nextP: PlayerState = {
        ...target,
        hand: target.hand.slice(2),
        villainDiscard: [...target.villainDiscard, ...lost],
      };
      return nvLog(
        nvReplacePlayer(state, targetIndex, nextP),
        actorIndex,
        `Lluvia Ardiente de la Muerte descartó ${pluralize(lost.length, 'carta', 'cartas')} de la mano de las Hermanas Sanderson.`,
        'fate'
      );
    }
    case 'ss_allison_watts':
    case 'ss_f_allison_watts': {
      const saltInDeck = target.fateDeck.find((c) => c.defId === 'ss_f_salt');
      const saltInDisc = target.fateDiscard.find((c) => c.defId === 'ss_f_salt');
      const salt = saltInDeck ?? saltInDisc;
      if (!salt) {
        return nvLog(
          state,
          actorIndex,
          'Allison Watts: no se encontró Sal en el mazo ni en el descarte de Destino.',
          'fate'
        );
      }
      let nextDeck = target.fateDeck;
      let nextDisc = target.fateDiscard;
      let seed = state.rngSeed;
      if (saltInDeck) {
        const sh = nvShuffle(
          target.fateDeck.filter((c) => c.uid !== salt.uid),
          seed
        );
        nextDeck = sh.shuffled;
        seed = sh.nextSeed;
      } else {
        nextDisc = target.fateDiscard.filter((c) => c.uid !== salt.uid);
      }
      const heroesInPlay: Array<{ locIdx: number; hero: FateCardInstance }> = [];
      target.locations.forEach((l, li) =>
        l.heroes.forEach((h) => heroesInPlay.push({ locIdx: li, hero: h }))
      );
      if (heroesInPlay.length === 0) return state;
      const prepState = nvReplacePlayer({ ...state, rngSeed: seed }, targetIndex, {
        ...target,
        fateDeck: nextDeck,
        fateDiscard: nextDisc,
      });
      if (heroesInPlay.length === 1) {
        const only = heroesInPlay[0];
        const attachedP = nvUpdateLocation(prepState.players[targetIndex], only.locIdx, (l) => ({
          ...l,
          heroes: l.heroes.map((h) =>
            h.uid === only.hero.uid
              ? { ...h, attachedItems: [...(h.attachedItems ?? []), salt] }
              : h
          ),
        }));
        return nvLog(
          nvReplacePlayer(prepState, targetIndex, attachedP),
          actorIndex,
          `Allison Watts encontró Sal y la adjuntó a ${only.hero.name}.`,
          'fate'
        );
      }
      return {
        ...prepState,
        pending: nvMakeChoice({
          villainId: 'sanderson_sisters',
          actorPlayerIndex: actorIndex,
          title: 'Allison Watts — Adjuntar Sal',
          subtitle: 'Elige a qué Héroe adjuntar la carta Sal encontrada.',
          cardName: salt.name,
          cardDefId: salt.defId,
          options: heroesInPlay.map(({ locIdx: li, hero }) => ({
            id: `${li}:${hero.uid}`,
            label: hero.name,
            sublabel: `En ${target.locations[li].name}`,
          })),
          handlerKey: 'ss_allison_salt_pick',
          context: { targetIndex, actorIndex, saltCard: salt },
        }),
      };
    }
    default:
      return null;
  }
}

export function resolveSsChoice(
  state: GameState,
  handlerKey: string,
  optionId: string,
  context: Record<string, unknown>
): GameState | null {
  if (!handlerKey.startsWith('ss_')) return null;
  const base = { ...state, pending: null };
  const playerIndex = (context.playerIndex as number) ?? state.activePlayerIndex;
  const player = base.players[playerIndex];

  if (optionId === '__skip__') return base;

  switch (handlerKey) {
    case 'ss_just_enough_choice': {
      if (optionId === 'vanquish') {
        return {
          ...base,
          pending: { type: 'vanquish_select', slotId: 'ss_just_enough_left', selectedAllyUids: [] },
        };
      }
      if (optionId === 'activate') {
        return { ...base, pending: { type: 'activate_select', slotId: 'ss_just_enough_left' } };
      }
      return base;
    }
    case 'ss_were_home_exec': {
      if (optionId === 'summon_witch') {
        let witch: CardInstance | undefined;
        let nextP = player;
        let seed = base.rngSeed;
        const di = nextP.villainDeck.findIndex(isSandersonWitch);
        const disci = nextP.villainDiscard.findIndex(isSandersonWitch);
        const hi = nextP.hand.findIndex(isSandersonWitch);
        if (di >= 0) {
          witch = nextP.villainDeck[di];
          const sh = nvShuffle(
            nextP.villainDeck.filter((_, i) => i !== di),
            seed
          );
          seed = sh.nextSeed;
          nextP = { ...nextP, villainDeck: sh.shuffled };
        } else if (disci >= 0) {
          witch = nextP.villainDiscard[disci];
          nextP = { ...nextP, villainDiscard: nextP.villainDiscard.filter((_, i) => i !== disci) };
        } else if (hi >= 0) {
          witch = nextP.hand[hi];
          nextP = { ...nextP, hand: nextP.hand.filter((_, i) => i !== hi) };
        }
        if (witch) {
          nextP = nvUpdateLocation(nextP, 1, (l) => ({ ...l, allies: [...l.allies, witch!] }));
          const nextState = nvLog(
            nvReplacePlayer({ ...base, rngSeed: seed }, playerIndex, nextP),
            playerIndex,
            `Estamos en Casa jugó gratis a ${witch.name} en la Cabaña.`,
            'action'
          );
          return evaluateSsRecipeProgress(nextState, playerIndex);
        }
        return base;
      }
      // Gather all Witches to Cottage (loc 1)
      const moved: CardInstance[] = [];
      const newLocs = player.locations.map((l, li) => {
        if (li === 1) return l;
        const keep = l.allies.filter((a) => !isSandersonWitch(a));
        moved.push(...l.allies.filter(isSandersonWitch));
        return { ...l, allies: keep };
      });
      newLocs[1] = { ...newLocs[1], allies: [...newLocs[1].allies, ...moved] };
      const nextState = nvLog(
        nvReplacePlayer(base, playerIndex, { ...player, locations: newLocs }),
        playerIndex,
        `Estamos en Casa reunió ${moved.length} Bruja(s) en la Cabaña.`,
        'action'
      );
      return evaluateSsRecipeProgress(nextState, playerIndex);
    }
    case 'ss_make_thyself_pick': {
      const fromDeck = player.villainDeck.find((c) => c.uid === optionId);
      const fromDisc = player.villainDiscard.find((c) => c.uid === optionId);
      const picked = fromDeck ?? fromDisc;
      if (!picked) return base;
      let nextDeck = player.villainDeck;
      let nextDisc = player.villainDiscard;
      let seed = base.rngSeed;
      if (fromDeck) {
        const sh = nvShuffle(
          player.villainDeck.filter((c) => c.uid !== optionId),
          seed
        );
        nextDeck = sh.shuffled;
        seed = sh.nextSeed;
      } else {
        nextDisc = player.villainDiscard.filter((c) => c.uid !== optionId);
      }
      return nvLog(
        nvReplacePlayer({ ...base, rngSeed: seed }, playerIndex, {
          ...player,
          villainDeck: nextDeck,
          villainDiscard: nextDisc,
          hand: [...player.hand, picked],
        }),
        playerIndex,
        `Date a Conocer puso ${picked.name} en tu mano.`,
        'action'
      );
    }
    case 'ss_master_move': {
      const [kind, liStr, uid] = optionId.split(':');
      const fromIdx = Number(liStr);
      if (kind === 'witch') {
        const w = player.locations[fromIdx]?.allies.find((a) => a.uid === uid);
        if (!w) return base;
        let nextP = nvUpdateLocation(player, fromIdx, (l) => ({
          ...l,
          allies: l.allies.filter((a) => a.uid !== uid),
        }));
        nextP = nvUpdateLocation(nextP, 2, (l) => ({ ...l, allies: [...l.allies, w] }));
        return evaluateSsRecipeProgress(
          nvLog(nvReplacePlayer(base, playerIndex, nextP), playerIndex, `¡Amo! movió a ${w.name} al Pueblo de Salem.`, 'action'),
          playerIndex
        );
      }
      const h = player.locations[fromIdx]?.heroes.find((hh) => hh.uid === uid);
      if (!h) return base;
      let nextP = nvUpdateLocation(player, fromIdx, (l) => ({
        ...l,
        heroes: l.heroes.filter((hh) => hh.uid !== uid),
      }));
      nextP = nvUpdateLocation(nextP, 2, (l) => ({ ...l, heroes: [...l.heroes, h] }));
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `¡Amo! movió a ${h.name} al Pueblo de Salem.`,
        'action'
      );
    }
    case 'ss_allison_salt_pick': {
      const targetIndex = (context.targetIndex as number) ?? playerIndex;
      const actorIndex = (context.actorIndex as number) ?? state.activePlayerIndex;
      const salt = context.saltCard as FateCardInstance;
      const [liStr, heroUid] = optionId.split(':');
      const li = Number(liStr);
      const tPlayer = base.players[targetIndex];
      const hero = tPlayer.locations[li]?.heroes.find((h) => h.uid === heroUid);
      if (!hero || !salt) return base;
      const nextP = nvUpdateLocation(tPlayer, li, (l) => ({
        ...l,
        heroes: l.heroes.map((h) =>
          h.uid === heroUid ? { ...h, attachedItems: [...(h.attachedItems ?? []), salt] } : h
        ),
      }));
      return nvLog(
        nvReplacePlayer(base, targetIndex, nextP),
        actorIndex,
        `Allison Watts adjuntó Sal a ${hero.name}.`,
        'fate'
      );
    }
    default:
      return base;
  }
}
