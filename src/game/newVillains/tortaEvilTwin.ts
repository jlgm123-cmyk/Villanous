import type {
  CardInstance,
  FateCardInstance,
  GameState,
  LocationState,
  ObjectiveProgress,
  PlayerState,
} from '../types';
import {
  nvExtractFateCardFromZones,
  nvLog,
  nvMakeChoice,
  nvReplacePlayer,
  nvShuffle,
  nvUpdateLocation,
  nvWinGame,
} from './helpers';

// ============================================================================
// TORTA'S EVIL TWIN — CONSTANTS & HELPERS
// ============================================================================

export const TET_ROBOT_ALLY_DEF_IDS = new Set<string>([
  'tet_baby_robot_waffle',
  'tet_robot_cake',
  'tet_robot_pancake',
  'tet_strawberry_robot_cake',
]);

/** Sweet Heroes that count toward the Objective and can be targeted by Forced Teleportation */
export const TET_SWEET_HERO_DEF_IDS = new Set<string>([
  'tet_f_torta',
  'tet_f_panqueca',
  'tet_f_waffle',
  'tet_f_torta_de_fresa',
  'tet_f_torta_bebe',
]);

/** Sweet Heroes that have a direct Robot counterpart (eligible for It's a Trap) */
export const TET_SWEET_HERO_COUNTERPARTS: Record<string, string> = {
  tet_f_torta: 'tet_robot_cake',
  tet_f_panqueca: 'tet_robot_pancake',
  tet_f_waffle: 'tet_baby_robot_waffle',
  tet_f_torta_de_fresa: 'tet_strawberry_robot_cake',
};

/** Heroes that trigger "When played, you may discard an Ally from their location" */
const TET_ON_PLAY_DISCARD_HERO_IDS = new Set<string>([
  'tet_f_torta',
  'tet_f_panqueca',
  'tet_f_waffle',
  'tet_f_torta_de_fresa',
  'tet_f_torta_bebe',
]);

export function isTetRobotAlly(card: Pick<CardInstance, 'defId'>): boolean {
  return TET_ROBOT_ALLY_DEF_IDS.has(card.defId);
}

export function isTetSweetHero(card: Pick<FateCardInstance, 'defId'>): boolean {
  return TET_SWEET_HERO_DEF_IDS.has(card.defId);
}

export function getTetRobotsInLaurasRoom(player: PlayerState): number {
  return (player.locations[0]?.allies ?? []).filter(isTetRobotAlly).length;
}

export function getTetSweetHeroesVanquished(player: PlayerState): number {
  return Math.max(0, player.tetSweetHeroesVanquished ?? 0);
}

export function hasTetTortaInPlay(player: PlayerState): boolean {
  return player.locations.some((l) => l.heroes.some((h) => h.defId === 'tet_f_torta'));
}

export function hasTetForceFieldAtLocation(player: PlayerState, locIdx: number): boolean {
  return (player.locations[locIdx]?.items ?? []).some((i) => i.defId === 'tet_force_field');
}

export function isTetVictoryReady(player: PlayerState): boolean {
  if (player.villainId !== 'torta_evil_twin') return false;
  return getTetSweetHeroesVanquished(player) >= 3 && getTetRobotsInLaurasRoom(player) >= 3;
}

export function checkTetInstantWin(state: GameState, playerIndex: number): GameState {
  if (state.status === 'gameover') return state;
  const p = state.players[playerIndex];
  if (isTetVictoryReady(p)) {
    return nvWinGame(
      state,
      playerIndex,
      "Torta's Evil Twin venció a 3 Héroes Dulces con Aliados Robot y reunió 3 Robots en Laura's Room."
    );
  }
  return state;
}

export function getTetObjectiveProgress(player: PlayerState): ObjectiveProgress {
  const vanq = getTetSweetHeroesVanquished(player);
  const robots = getTetRobotsInLaurasRoom(player);
  const current = Math.min(3, vanq) + Math.min(3, robots);
  return {
    current,
    target: 6,
    label: `Dulces vencidos: ${vanq}/3 · Robots en Laura's Room: ${robots}/3`,
    readyToWin: isTetVictoryReady(player),
  };
}

// ============================================================================
// TURN LIFECYCLE (PRODUCTION SABOTAGE)
// ============================================================================

export function onTetStartTurn(state: GameState, playerIndex: number): GameState {
  const p = state.players[playerIndex];
  if (p.villainId !== 'torta_evil_twin') return state;
  const blockAllies = Boolean(p.tetCannotPlayAlliesNextTurn);
  const nextP: PlayerState = {
    ...p,
    tetCannotPlayAlliesThisTurn: blockAllies,
    tetCannotPlayAlliesNextTurn: false,
  };
  let cur = nvReplacePlayer(state, playerIndex, nextP);
  if (blockAllies) {
    cur = nvLog(
      cur,
      playerIndex,
      "Production Sabotage activo: Torta's Evil Twin no puede jugar Aliados durante este turno.",
      'fate'
    );
  }
  return cur;
}

export function onTetEndTurn(state: GameState, playerIndex: number): GameState {
  const p = state.players[playerIndex];
  if (p.villainId !== 'torta_evil_twin') return state;
  return nvReplacePlayer(state, playerIndex, {
    ...p,
    tetCannotPlayAlliesThisTurn: false,
  });
}

// ============================================================================
// STRENGTH & ELIGIBILITY MODIFIERS
// ============================================================================

export function getTetAllyStrengthMod(
  location: LocationState,
  ally: CardInstance
): number {
  let mod = 0;
  // Baby Robot Waffle: +1 Strength for each OTHER Robot Ally at its location
  if (ally.defId === 'tet_baby_robot_waffle') {
    const otherRobots = location.allies.filter(
      (o) => o.uid !== ally.uid && isTetRobotAlly(o)
    ).length;
    mod += otherRobots;
  }
  // Robot Cake: +1 Strength when at a location with another Robot Ally
  if (ally.defId === 'tet_robot_cake') {
    const hasOtherRobot = location.allies.some(
      (o) => o.uid !== ally.uid && isTetRobotAlly(o)
    );
    if (hasOtherRobot) mod += 1;
  }
  // Torta de Fresa (Fate Hero): Allies at her location have -1 Strength
  if (location.heroes.some((h) => h.defId === 'tet_f_torta_de_fresa')) {
    mod -= 1;
  }
  return mod;
}

/**
 * Strawberry Robot Cake: "When Strawberry Robot Cake is used in a Vanquish action,
 * Robot Allies at its location get +1 Strength."
 */
export function getTetVanquishStrengthBonus(
  locationIndex: number,
  selectedAllies: Array<{ locIdx: number; ally: CardInstance }>
): number {
  const strawberriesAtLoc = selectedAllies.filter(
    (u) => u.locIdx === locationIndex && u.ally.defId === 'tet_strawberry_robot_cake'
  ).length;
  if (strawberriesAtLoc === 0) return 0;
  const robotsAtLoc = selectedAllies.filter(
    (u) => u.locIdx === locationIndex && isTetRobotAlly(u.ally)
  ).length;
  return strawberriesAtLoc * robotsAtLoc;
}

export function getTetHeroStrengthMod(
  location: LocationState,
  hero: FateCardInstance
): number {
  let mod = 0;
  // Waffle: While Waffle is in play, Heroes at his location get +1 Strength
  if (location.heroes.some((h) => h.defId === 'tet_f_waffle')) {
    mod += 1;
  }
  // Shield (Fate Item): Attached Hero gets +1 Strength per Shield
  const shields = (hero.attachedItems ?? []).filter((it) => it.defId === 'tet_f_shield').length;
  mod += shields;
  return mod;
}

export function canTetTargetHero(player: PlayerState, hero: FateCardInstance): boolean {
  if (player.villainId !== 'torta_evil_twin') return true;
  // Torta Bebé cannot be defeated, as Conejito is invincible
  if (hero.defId === 'tet_f_torta_bebe') return false;
  // While Torta is in play, no Hero can be defeated
  if (hasTetTortaInPlay(player)) return false;
  return true;
}

export function canTetPlayCardAtLocation(
  player: PlayerState,
  card: CardInstance,
  locIdx: number
): boolean {
  if (player.villainId !== 'torta_evil_twin') return true;
  if (card.type === 'ally') {
    if (player.tetCannotPlayAlliesThisTurn) return false;
    const loc = player.locations[locIdx];
    if (!loc || loc.locked) return false;
    // Panqueca: Allies cannot be played to Panqueca's location
    if (loc.heroes.some((h) => h.defId === 'tet_f_panqueca')) return false;
  }
  return true;
}

export function canTetPlayCard(
  player: PlayerState,
  card: CardInstance
): { ok: boolean; reason?: string } {
  if (player.villainId !== 'torta_evil_twin') return { ok: true };
  if (card.type === 'ally') {
    if (player.tetCannotPlayAlliesThisTurn) {
      return {
        ok: false,
        reason: 'Production Sabotage impide jugar Aliados durante este turno',
      };
    }
    const anyValidLoc = player.locations.some(
      (l, idx) => !l.locked && canTetPlayCardAtLocation(player, card, idx)
    );
    if (!anyValidLoc) {
      return {
        ok: false,
        reason: 'No hay locaciones válidas para jugar Aliados (Panqueca bloquea su locación)',
      };
    }
  }
  if (card.defId === 'tet_its_a_trap') {
    const hasRemovableSweetHero = player.locations.some((l) =>
      l.heroes.some((h) => Boolean(TET_SWEET_HERO_COUNTERPARTS[h.defId]))
    );
    if (!hasRemovableSweetHero) {
      return {
        ok: false,
        reason: 'No hay ningún Héroe Dulce elegible en tu Reino para retirar',
      };
    }
  }
  if (card.defId === 'tet_forced_teleportation') {
    const hasSweetHeroInFate = [...player.fateDeck, ...player.fateDiscard].some(
      (c) => c.type === 'hero' && isTetSweetHero(c)
    );
    if (!hasSweetHeroInFate) {
      return {
        ok: false,
        reason: 'No hay Héroes Dulces disponibles en el mazo o descarte de Destino',
      };
    }
  }
  if (card.defId === 'tet_no_one_will_notice') {
    const hasAnyHero = player.locations.some((l) => l.heroes.length > 0);
    if (!hasAnyHero) {
      return { ok: false, reason: 'No hay ningún Héroe en tu Reino' };
    }
  }
  if (card.defId === 'tet_artificial_bridge') {
    const hasMovableAlly = player.locations.some((l, idx) => idx !== 0 && l.allies.length > 0);
    if (!hasMovableAlly) {
      return {
        ok: false,
        reason: "No hay Aliados fuera de Laura's Room para mover",
      };
    }
  }
  if (card.defId === 'tet_torta_bebe_cries') {
    const hasHeroInFate = [...player.fateDeck, ...player.fateDiscard].some(
      (c) => c.type === 'hero'
    );
    if (!hasHeroInFate) {
      return {
        ok: false,
        reason: 'No hay Héroes disponibles en el mazo o descarte de Destino',
      };
    }
  }
  if (card.defId === 'tet_guardians_reinforcements') {
    const hasValidPairLoc = player.locations.some(
      (l) => l.heroes.length > 0 && l.allies.length > 0
    );
    const hasHeroInFate = [...player.fateDeck, ...player.fateDiscard].some(
      (c) => c.type === 'hero'
    );
    if (!hasValidPairLoc) {
      return {
        ok: false,
        reason: 'Requiere una locación con al menos un Héroe y un Aliado',
      };
    }
    if (!hasHeroInFate) {
      return {
        ok: false,
        reason: 'No hay Héroes disponibles en el mazo o descarte de Destino para invocar',
      };
    }
  }
  return { ok: true };
}

// ============================================================================
// SAFE CLEANUP HELPERS (NO LEAKED ATTACHED/STOLEN ITEMS)
// ============================================================================

function discardTetAllyFromLocation(
  player: PlayerState,
  locIdx: number,
  allyUid: string
): { player: PlayerState; discarded: CardInstance | null } {
  const loc = player.locations[locIdx];
  const ally = loc?.allies.find((a) => a.uid === allyUid);
  if (!ally) return { player, discarded: null };
  const attached = ally.attachedItems ?? [];
  const nextP = nvUpdateLocation(player, locIdx, (l) => ({
    ...l,
    allies: l.allies.filter((a) => a.uid !== allyUid),
  }));
  return {
    player: {
      ...nextP,
      villainDiscard: [
        ...nextP.villainDiscard,
        ...attached,
        { ...ally, attachedItems: [], tempStrengthMod: 0 },
      ],
    },
    discarded: ally,
  };
}

function discardTetHeroFromLocation(
  player: PlayerState,
  locIdx: number,
  heroUid: string
): { player: PlayerState; removed: FateCardInstance | null } {
  const loc = player.locations[locIdx];
  const hero = loc?.heroes.find((h) => h.uid === heroUid);
  if (!hero) return { player, removed: null };
  const attachedFate = hero.attachedItems ?? [];
  const stolenVillain = hero.stolenItems ?? [];
  const nextP = nvUpdateLocation(player, locIdx, (l) => ({
    ...l,
    heroes: l.heroes.filter((h) => h.uid !== heroUid),
  }));
  return {
    player: {
      ...nextP,
      fateDiscard: [
        ...nextP.fateDiscard,
        ...attachedFate,
        {
          ...hero,
          attachedItems: [],
          stolenItems: [],
          strengthMod: 0,
          tempStrengthMod: 0,
          storedPower: 0,
        },
      ],
      villainDiscard: [...nextP.villainDiscard, ...stolenVillain],
    },
    removed: hero,
  };
}

/** Summon a specific Hero (by uid) from Fate deck or Fate discard to destLocIdx */
function summonHeroFromFateZones(
  state: GameState,
  playerIndex: number,
  heroUid: string,
  destLocIdx: number,
  sourceLabel: string
): GameState {
  const p = state.players[playerIndex];
  let found: FateCardInstance | null = null;
  let fateDeck = [...p.fateDeck];
  let fateDiscard = [...p.fateDiscard];
  let rngSeed = state.rngSeed;

  const dIdx = fateDeck.findIndex((c) => c.uid === heroUid);
  if (dIdx >= 0) {
    found = fateDeck[dIdx];
    const sh = nvShuffle(
      fateDeck.filter((_, i) => i !== dIdx),
      rngSeed
    );
    fateDeck = sh.shuffled;
    rngSeed = sh.nextSeed;
  } else {
    const discIdx = fateDiscard.findIndex((c) => c.uid === heroUid);
    if (discIdx >= 0) {
      found = fateDiscard[discIdx];
      fateDiscard = fateDiscard.filter((_, i) => i !== discIdx);
    }
  }
  if (!found) return state;

  const updatedP = nvUpdateLocation({ ...p, fateDeck, fateDiscard }, destLocIdx, (l) => ({
    ...l,
    heroes: [...l.heroes, found!],
  }));
  return nvLog(
    nvReplacePlayer({ ...state, rngSeed }, playerIndex, updatedP),
    playerIndex,
    `${sourceLabel}: invoca a ${found.name} en ${updatedP.locations[destLocIdx].name}.`,
    'action'
  );
}

/** Helper to place a Robot Ally from discard for free (used by It's a Trap) */
function placeFreeRobotFromDiscard(
  state: GameState,
  playerIndex: number,
  robotUid: string,
  destLocIdx: number
): GameState {
  const p = state.players[playerIndex];
  const robot = p.villainDiscard.find((c) => c.uid === robotUid);
  if (!robot) return state;
  let nextP = nvUpdateLocation(
    {
      ...p,
      villainDiscard: p.villainDiscard.filter((c) => c.uid !== robotUid),
    },
    destLocIdx,
    (l) => ({ ...l, allies: [...l.allies, robot] })
  );
  let bonusMsg = '';
  if (robot.defId === 'tet_robot_cake') {
    nextP = { ...nextP, power: nextP.power + 1 };
    bonusMsg = ' (+1 Poder por Robot Cake)';
  }
  const logged = nvLog(
    nvReplacePlayer(state, playerIndex, nextP),
    playerIndex,
    `It's a Trap: juega gratis a ${robot.name} desde el descarte en ${nextP.locations[destLocIdx].name}${bonusMsg}.`,
    'action'
  );
  return checkTetInstantWin(logged, playerIndex);
}

function resolveItsATrapForHero(
  state: GameState,
  playerIndex: number,
  locIdx: number,
  heroUid: string
): GameState {
  const p = state.players[playerIndex];
  const discRes = discardTetHeroFromLocation(p, locIdx, heroUid);
  if (!discRes.removed) return state;
  const hero = discRes.removed;
  let cur = nvLog(
    nvReplacePlayer(state, playerIndex, discRes.player),
    playerIndex,
    `It's a Trap: retira a ${hero.name} del Reino.`,
    'action'
  );

  const counterpartDefId = TET_SWEET_HERO_COUNTERPARTS[hero.defId];
  const updatedP = cur.players[playerIndex];
  const counterpart = counterpartDefId
    ? updatedP.villainDiscard.find((c) => c.defId === counterpartDefId)
    : undefined;

  if (!counterpart) {
    return nvLog(
      cur,
      playerIndex,
      `It's a Trap: la contraparte Robot de ${hero.name} no está en la pila de descarte.`,
      'action'
    );
  }

  const validLocs = updatedP.locations
    .map((l, idx) => ({ l, idx }))
    .filter(({ l, idx }) => !l.locked && canTetPlayCardAtLocation(updatedP, counterpart, idx));

  if (validLocs.length === 0) {
    return nvLog(
      cur,
      playerIndex,
      `It's a Trap: no hay locación válida para jugar a ${counterpart.name}.`,
      'action'
    );
  }

  if (updatedP.isAi || validLocs.length === 1) {
    // AI prefers Laura's Room (0) for objective progress!
    const destIdx = validLocs.some((v) => v.idx === 0) ? 0 : validLocs[0].idx;
    return placeFreeRobotFromDiscard(cur, playerIndex, counterpart.uid, destIdx);
  }

  return {
    ...cur,
    pending: nvMakeChoice({
      villainId: 'torta_evil_twin',
      actorPlayerIndex: playerIndex,
      title: `It's a Trap — Jugar ${counterpart.name} gratis`,
      subtitle: `Elige en qué locación colocar a ${counterpart.name} desde tu descarte.`,
      cardName: counterpart.name,
      cardDefId: counterpart.defId,
      options: validLocs.map(({ l, idx }) => ({
        id: String(idx),
        label: l.name,
        sublabel: `${l.allies.length} Aliados · ${l.heroes.length} Héroes`,
        badge: idx === 0 ? 'OBJETIVO' : undefined,
      })),
      handlerKey: 'tet_its_a_trap_place_robot',
      context: { playerIndex, robotUid: counterpart.uid },
    }),
  };
}

// ============================================================================
// PLAY CARD HANDLER (VILLAIN CARDS)
// ============================================================================

export function handleTetPlayCard(
  state: GameState,
  playerIndex: number,
  card: CardInstance,
  _locIdx?: number
): GameState {
  const p = state.players[playerIndex];
  if (p.villainId !== 'torta_evil_twin') return state;

  switch (card.defId) {
    case 'tet_robot_cake': {
      // "When Robot Cake is played, you may gain 1 Power."
      const nextP: PlayerState = { ...p, power: p.power + 1 };
      const logged = nvLog(
        nvReplacePlayer(state, playerIndex, nextP),
        playerIndex,
        'Robot Cake: gana 1 de Poder al entrar en juego.',
        'action'
      );
      return checkTetInstantWin(logged, playerIndex);
    }

    case 'tet_baby_robot_waffle':
    case 'tet_robot_pancake':
    case 'tet_strawberry_robot_cake': {
      return checkTetInstantWin(state, playerIndex);
    }

    case 'tet_its_a_trap': {
      const targets: Array<{ locIdx: number; hero: FateCardInstance; hasCounterpart: boolean }> = [];
      p.locations.forEach((loc, li) => {
        for (const h of loc.heroes) {
          const cpDefId = TET_SWEET_HERO_COUNTERPARTS[h.defId];
          if (cpDefId) {
            targets.push({
              locIdx: li,
              hero: h,
              hasCounterpart: p.villainDiscard.some((c) => c.defId === cpDefId),
            });
          }
        }
      });
      if (targets.length === 0) return state;

      if (p.isAi || targets.length === 1) {
        // AI prioritizes Torta (unlocks vanquishing!) then heroes whose counterpart is in discard
        const sorted = [...targets].sort((a, b) => {
          const aTorta = a.hero.defId === 'tet_f_torta' ? 100 : 0;
          const bTorta = b.hero.defId === 'tet_f_torta' ? 100 : 0;
          const aCp = a.hasCounterpart ? 20 : 0;
          const bCp = b.hasCounterpart ? 20 : 0;
          return bTorta + bCp - (aTorta + aCp);
        });
        return resolveItsATrapForHero(state, playerIndex, sorted[0].locIdx, sorted[0].hero.uid);
      }

      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: playerIndex,
          title: "It's a Trap — Retirar Héroe Dulce",
          subtitle: 'Elige qué Héroe Dulce retirar de tu Reino para jugar su contraparte Robot gratis.',
          cardName: card.name,
          cardDefId: card.defId,
          options: targets.map(({ locIdx: li, hero, hasCounterpart }) => ({
            id: `${li}:${hero.uid}`,
            label: hero.name,
            sublabel: `En ${p.locations[li].name}${hasCounterpart ? ' · Contraparte lista en descarte' : ' · Contraparte no está en descarte'}`,
            badge: hasCounterpart ? 'ROBOT LISTO' : undefined,
          })),
          handlerKey: 'tet_its_a_trap_pick_hero',
          context: { playerIndex },
        }),
      };
    }

    case 'tet_forced_teleportation': {
      // Summon a Sweet Hero to Torta's Evil Twin's Lair (locIdx 3)
      const candidates = [
        ...p.fateDeck.filter((c) => c.type === 'hero' && isTetSweetHero(c)),
        ...p.fateDiscard.filter((c) => c.type === 'hero' && isTetSweetHero(c)),
      ];
      if (candidates.length === 0) return state;

      if (p.isAi || candidates.length === 1) {
        // AI prefers weakest vanquishable Sweet Hero (Waffle -> Panqueca / Torta de Fresa), avoiding Torta & Torta Bebé!
        const rank = (h: FateCardInstance) =>
          h.defId === 'tet_f_waffle'
            ? 1
            : h.defId === 'tet_f_torta_de_fresa'
              ? 2
              : h.defId === 'tet_f_panqueca'
                ? 3
                : h.defId === 'tet_f_torta'
                  ? 90
                  : 99;
        const best = [...candidates].sort((a, b) => rank(a) - rank(b))[0];
        return summonHeroFromFateZones(state, playerIndex, best.uid, 3, 'Forced Teleportation');
      }

      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: playerIndex,
          title: 'Forced Teleportation',
          subtitle: "Elige un Héroe Dulce para invocar en Torta's Evil Twin's Lair.",
          cardName: card.name,
          cardDefId: card.defId,
          options: candidates.map((h) => ({
            id: h.uid,
            label: h.name,
            sublabel:
              h.defId === 'tet_f_torta_bebe'
                ? 'Fuerza ∞ (invencible)'
                : `Fuerza ${h.strength ?? 0}`,
            badge: p.fateDeck.some((d) => d.uid === h.uid) ? 'MAZO' : 'DESCARTE',
          })),
          handlerKey: 'tet_forced_teleportation_pick',
          context: { playerIndex },
        }),
      };
    }

    case 'tet_no_one_will_notice': {
      // Choose any Hero. Reduce that Hero's Strength by 1.
      const heroes: Array<{ locIdx: number; hero: FateCardInstance }> = [];
      p.locations.forEach((loc, li) =>
        loc.heroes.forEach((h) => heroes.push({ locIdx: li, hero: h }))
      );
      if (heroes.length === 0) return state;

      if (p.isAi || heroes.length === 1) {
        const pick =
          heroes.find((x) => x.hero.defId !== 'tet_f_torta_bebe') ?? heroes[0];
        const nextP = nvUpdateLocation(p, pick.locIdx, (l) => ({
          ...l,
          heroes: l.heroes.map((h) =>
            h.uid === pick.hero.uid ? { ...h, strengthMod: (h.strengthMod ?? 0) - 1 } : h
          ),
        }));
        return nvLog(
          nvReplacePlayer(state, playerIndex, nextP),
          playerIndex,
          `No One Will Notice the Difference: reduce en 1 la Fuerza de ${pick.hero.name}.`,
          'action'
        );
      }

      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: playerIndex,
          title: 'No One Will Notice the Difference',
          subtitle: 'Elige un Héroe de tu Reino para reducir su Fuerza en 1.',
          cardName: card.name,
          cardDefId: card.defId,
          options: heroes.map(({ locIdx: li, hero }) => ({
            id: `${li}:${hero.uid}`,
            label: hero.name,
            sublabel: `En ${p.locations[li].name}`,
            badge: hero.defId === 'tet_f_torta_bebe' ? '∞' : `Fza ${hero.strength ?? 0}`,
          })),
          handlerKey: 'tet_no_one_will_notice_pick',
          context: { playerIndex },
        }),
      };
    }

    case 'tet_artificial_bridge': {
      // Move an Ally from any location to Laura's Room (locIdx 0)
      const movable: Array<{ locIdx: number; ally: CardInstance }> = [];
      p.locations.forEach((loc, li) => {
        if (li === 0) return;
        loc.allies.forEach((a) => movable.push({ locIdx: li, ally: a }));
      });
      if (movable.length === 0) return state;

      if (p.isAi || movable.length === 1) {
        const pick = movable.find((m) => isTetRobotAlly(m.ally)) ?? movable[0];
        let nextP = nvUpdateLocation(p, pick.locIdx, (l) => ({
          ...l,
          allies: l.allies.filter((a) => a.uid !== pick.ally.uid),
        }));
        nextP = nvUpdateLocation(nextP, 0, (l) => ({
          ...l,
          allies: [...l.allies, pick.ally],
        }));
        const logged = nvLog(
          nvReplacePlayer(state, playerIndex, nextP),
          playerIndex,
          `Artificial Bridge of Dreams: mueve a ${pick.ally.name} a Laura's Room.`,
          'action'
        );
        return checkTetInstantWin(logged, playerIndex);
      }

      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: playerIndex,
          title: 'Artificial Bridge of Dreams',
          subtitle: "Elige un Aliado para moverlo directamente hasta Laura's Room.",
          cardName: card.name,
          cardDefId: card.defId,
          options: movable.map(({ locIdx: li, ally }) => ({
            id: `${li}:${ally.uid}`,
            label: ally.name,
            sublabel: `Desde ${p.locations[li].name}`,
            badge: `Fza ${ally.strength ?? 0}`,
          })),
          handlerKey: 'tet_artificial_bridge_pick',
          context: { playerIndex },
        }),
      };
    }

    case 'tet_torta_bebe_cries': {
      // Summon a Hero to Laura's Room (locIdx 0) to comfort her
      const candidates = [
        ...p.fateDeck.filter((c) => c.type === 'hero'),
        ...p.fateDiscard.filter((c) => c.type === 'hero'),
      ];
      if (candidates.length === 0) return state;

      if (p.isAi || candidates.length === 1) {
        const rank = (h: FateCardInstance) =>
          h.defId === 'tet_f_waffle'
            ? 1
            : h.defId === 'tet_f_torta_de_fresa'
              ? 2
              : h.defId === 'tet_f_panqueca'
                ? 3
                : h.defId === 'tet_f_pan_canilla'
                  ? 5
                  : h.defId === 'tet_f_torta'
                    ? 90
                    : 99;
        const best = [...candidates].sort((a, b) => rank(a) - rank(b))[0];
        return summonHeroFromFateZones(state, playerIndex, best.uid, 0, 'Torta Bebé Cries');
      }

      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: playerIndex,
          title: 'Torta Bebé Cries',
          subtitle: "Elige un Héroe para invocar en Laura's Room.",
          cardName: card.name,
          cardDefId: card.defId,
          options: candidates.map((h) => ({
            id: h.uid,
            label: h.name,
            sublabel:
              h.defId === 'tet_f_torta_bebe'
                ? 'Fuerza ∞ (invencible)'
                : `Fuerza ${h.strength ?? 0}${isTetSweetHero(h) ? ' · Héroe Dulce' : ''}`,
            badge: p.fateDeck.some((d) => d.uid === h.uid) ? 'MAZO' : 'DESCARTE',
          })),
          handlerKey: 'tet_torta_bebe_cries_pick',
          context: { playerIndex },
        }),
      };
    }

    case 'tet_guardians_reinforcements': {
      // If a location has a Hero and at least one Ally, discard an Ally at that location to summon a Hero to that location.
      const eligibleAllies: Array<{ locIdx: number; ally: CardInstance }> = [];
      p.locations.forEach((loc, li) => {
        if (loc.heroes.length > 0 && loc.allies.length > 0) {
          loc.allies.forEach((a) => eligibleAllies.push({ locIdx: li, ally: a }));
        }
      });
      const heroesAvail = [
        ...p.fateDeck.filter((c) => c.type === 'hero'),
        ...p.fateDiscard.filter((c) => c.type === 'hero'),
      ];
      if (eligibleAllies.length === 0 || heroesAvail.length === 0) return state;

      if (p.isAi) {
        // AI sacrifices weakest Ally (preferring non-Laura's Room) and summons weakest Sweet Hero
        const chosenAlly = [...eligibleAllies].sort(
          (a, b) => (a.locIdx === 0 ? 10 : 0) - (b.locIdx === 0 ? 10 : 0) || (a.ally.strength ?? 0) - (b.ally.strength ?? 0)
        )[0];
        const discRes = discardTetAllyFromLocation(p, chosenAlly.locIdx, chosenAlly.ally.uid);
        let cur = nvLog(
          nvReplacePlayer(state, playerIndex, discRes.player),
          playerIndex,
          `Guardians' Reinforcements: descarta a ${chosenAlly.ally.name} en ${p.locations[chosenAlly.locIdx].name}.`,
          'action'
        );
        const rank = (h: FateCardInstance) =>
          h.defId === 'tet_f_waffle' ? 1 : isTetSweetHero(h) && h.defId !== 'tet_f_torta' && h.defId !== 'tet_f_torta_bebe' ? 2 : 50;
        const bestHero = [...heroesAvail].sort((a, b) => rank(a) - rank(b))[0];
        return summonHeroFromFateZones(
          cur,
          playerIndex,
          bestHero.uid,
          chosenAlly.locIdx,
          "Guardians' Reinforcements"
        );
      }

      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: playerIndex,
          title: "Guardians' Reinforcements — Descartar Aliado",
          subtitle: 'Elige un Aliado en una locación con Héroe para descartarlo e invocar un Héroe allí.',
          cardName: card.name,
          cardDefId: card.defId,
          options: eligibleAllies.map(({ locIdx: li, ally }) => ({
            id: `${li}:${ally.uid}`,
            label: ally.name,
            sublabel: `En ${p.locations[li].name}`,
            badge: `Fza ${ally.strength ?? 0}`,
          })),
          handlerKey: 'tet_guardians_discard_ally',
          context: { playerIndex },
        }),
      };
    }

    default:
      return state;
  }
}

// ============================================================================
// HERO DEFEATED HOOK (VANQUISH)
// ============================================================================

export function onTetHeroDefeated(
  state: GameState,
  playerIndex: number,
  _locIdx: number,
  hero: FateCardInstance,
  usedAllies: CardInstance[]
): GameState {
  const p = state.players[playerIndex];
  if (p.villainId !== 'torta_evil_twin') return state;

  let cur = state;
  let powerGain = 0;
  const pancakesUsed = usedAllies.filter((a) => a.defId === 'tet_robot_pancake').length;
  if (pancakesUsed > 0) {
    powerGain += pancakesUsed;
  }

  const usedRobot = usedAllies.some(isTetRobotAlly);
  const countsForObjective = isTetSweetHero(hero) && usedRobot;
  const nextCount = countsForObjective
    ? getTetSweetHeroesVanquished(p) + 1
    : getTetSweetHeroesVanquished(p);

  const nextP: PlayerState = {
    ...p,
    power: p.power + powerGain,
    tetSweetHeroesVanquished: nextCount,
  };
  cur = nvReplacePlayer(cur, playerIndex, nextP);

  if (powerGain > 0) {
    cur = nvLog(
      cur,
      playerIndex,
      `Robot Pancake: gana +${powerGain} de Poder al participar en una acción de Vencer.`,
      'action'
    );
  }
  if (countsForObjective) {
    cur = nvLog(
      cur,
      playerIndex,
      `Objetivo: ${hero.name} (Héroe Dulce) vencido con Robots (${nextCount}/3).`,
      'action'
    );
  } else if (hero.defId === 'tet_f_pan_canilla') {
    cur = nvLog(
      cur,
      playerIndex,
      'Pan Canilla fue derrotado, pero no cuenta para el Objetivo.',
      'action'
    );
  }

  return checkTetInstantWin(cur, playerIndex);
}

// ============================================================================
// FATE CARD HANDLER
// ============================================================================

function triggerTetHeroOnPlayDiscard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  hero: FateCardInstance,
  locIdx: number
): GameState {
  if (!TET_ON_PLAY_DISCARD_HERO_IDS.has(hero.defId)) return state;
  const target = state.players[targetIndex];
  const actor = state.players[actorIndex];
  const loc = target.locations[locIdx];
  if (!loc || loc.allies.length === 0) return state;

  if (actor.isAi) {
    const strongest = [...loc.allies].sort((a, b) => (b.strength ?? 0) - (a.strength ?? 0))[0];
    const discRes = discardTetAllyFromLocation(target, locIdx, strongest.uid);
    return nvLog(
      nvReplacePlayer(state, targetIndex, discRes.player),
      actorIndex,
      `${hero.name} al entrar en juego descarta a ${strongest.name} de ${loc.name}.`,
      'fate'
    );
  }

  return {
    ...state,
    pending: nvMakeChoice({
      villainId: 'torta_evil_twin',
      actorPlayerIndex: actorIndex,
      title: `${hero.name} — Descartar Aliado`,
      subtitle: `Puedes descartar un Aliado de ${loc.name}.`,
      cardName: hero.name,
      cardDefId: hero.defId,
      options: loc.allies.map((a) => ({
        id: a.uid,
        label: a.name,
        sublabel: `En ${loc.name}`,
        badge: `Fza ${a.strength ?? 0}`,
      })),
      allowSkip: true,
      skipLabel: 'No descartar Aliado',
      handlerKey: 'tet_fate_hero_discard_ally',
      context: { actorIndex, targetIndex, locIdx, heroName: hero.name },
    }),
  };
}

export function handleTetFateCard(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  card: FateCardInstance,
  locIdx?: number
): GameState {
  const target = state.players[targetIndex];
  const actor = state.players[actorIndex];
  if (target.villainId !== 'torta_evil_twin') return state;

  // 1. Hero on-play Ally discard trigger
  if (card.type === 'hero' && locIdx !== undefined) {
    return triggerTetHeroOnPlayDiscard(state, actorIndex, targetIndex, card, locIdx);
  }

  switch (card.defId) {
    case 'tet_f_thats_not_my_baby': {
      // Discard an Ally from a location
      const allies: Array<{ locIdx: number; ally: CardInstance }> = [];
      target.locations.forEach((l, li) =>
        l.allies.forEach((a) => allies.push({ locIdx: li, ally: a }))
      );
      if (allies.length === 0) {
        return nvLog(
          state,
          actorIndex,
          "That's Not My Baby: no hay Aliados en el Reino para descartar.",
          'fate'
        );
      }
      if (actor.isAi || allies.length === 1) {
        // AI prefers discarding Robot Allies in Laura's Room first, then strongest Ally
        const best = [...allies].sort(
          (a, b) =>
            (b.locIdx === 0 ? 10 : 0) +
            (b.ally.strength ?? 0) -
            ((a.locIdx === 0 ? 10 : 0) + (a.ally.strength ?? 0))
        )[0];
        const discRes = discardTetAllyFromLocation(target, best.locIdx, best.ally.uid);
        return nvLog(
          nvReplacePlayer(state, targetIndex, discRes.player),
          actorIndex,
          `That's Not My Baby: descarta a ${best.ally.name} de ${target.locations[best.locIdx].name}.`,
          'fate'
        );
      }
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: actorIndex,
          title: "That's Not My Baby",
          subtitle: 'Elige un Aliado de cualquier locación para descartarlo.',
          cardName: card.name,
          cardDefId: card.defId,
          options: allies.map(({ locIdx: li, ally }) => ({
            id: `${li}:${ally.uid}`,
            label: ally.name,
            sublabel: `En ${target.locations[li].name}`,
            badge: li === 0 ? 'CUARTO DE LAURA' : `Fza ${ally.strength ?? 0}`,
          })),
          handlerKey: 'tet_fate_thats_not_my_baby',
          context: { actorIndex, targetIndex },
        }),
      };
    }

    case 'tet_f_torta_is_here': {
      // Discard all Allies from a location. Move Torta to that location from wherever he is.
      if (actor.isAi) {
        const bestLocIdx = target.locations
          .map((l, li) => ({ li, score: l.allies.length * 10 + (li === 0 ? 3 : 0) }))
          .sort((a, b) => b.score - a.score)[0].li;
        return executeTortaIsHere(state, actorIndex, targetIndex, bestLocIdx);
      }
      return {
        ...state,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: actorIndex,
          title: 'Torta Is Here',
          subtitle: 'Elige una locación: descarta TODOS los Aliados allí y mueve a Torta a esa locación.',
          cardName: card.name,
          cardDefId: card.defId,
          options: target.locations.map((l, li) => ({
            id: String(li),
            label: l.name,
            sublabel: `${l.allies.length} Aliados · ${l.heroes.length} Héroes`,
            badge: l.allies.length > 0 ? `${l.allies.length} ALIADOS` : undefined,
          })),
          handlerKey: 'tet_fate_torta_is_here',
          context: { actorIndex, targetIndex },
        }),
      };
    }

    case 'tet_f_bridge_of_dreams': {
      // Retrieve a Hero from the Fate discard pile and play them. Reduce Torta's Evil Twin's Objective by 1.
      const prevCount = getTetSweetHeroesVanquished(target);
      const reducedCount = Math.max(0, prevCount - 1);
      let cur = nvReplacePlayer(state, targetIndex, {
        ...target,
        tetSweetHeroesVanquished: reducedCount,
      });
      if (prevCount > reducedCount) {
        cur = nvLog(
          cur,
          actorIndex,
          `Bridge of Dreams: reduce el Objetivo de Torta's Evil Twin a ${reducedCount}/3 Héroes Dulces.`,
          'fate'
        );
      }

      const liveTarget = cur.players[targetIndex];
      const discardHeroes = liveTarget.fateDiscard.filter((c) => c.type === 'hero');
      if (discardHeroes.length === 0) {
        return nvLog(
          cur,
          actorIndex,
          'Bridge of Dreams: no hay Héroes en la pila de descarte de Destino para recuperar.',
          'fate'
        );
      }

      if (actor.isAi) {
        const heroPriority = (h: FateCardInstance) =>
          h.defId === 'tet_f_torta'
            ? 100
            : h.defId === 'tet_f_panqueca'
              ? 80
              : h.defId === 'tet_f_torta_de_fresa'
                ? 70
                : h.defId === 'tet_f_torta_bebe'
                  ? 65
                  : h.defId === 'tet_f_waffle'
                    ? 50
                    : 40;
        const chosenHero = [...discardHeroes].sort((a, b) => heroPriority(b) - heroPriority(a))[0];
        const destLocIdx = liveTarget.locations
          .map((l, li) => ({ li, score: l.allies.length * 5 + (li === 0 ? 4 : 0) + (l.heroes.length === 0 ? 2 : 0) }))
          .sort((a, b) => b.score - a.score)[0].li;
        return executeBridgeOfDreamsPlay(cur, actorIndex, targetIndex, chosenHero.uid, destLocIdx);
      }

      return {
        ...cur,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: actorIndex,
          title: 'Bridge of Dreams — Recuperar Héroe',
          subtitle: 'Elige un Héroe de la pila de descarte de Destino para jugarlo.',
          cardName: card.name,
          cardDefId: card.defId,
          options: discardHeroes.map((h) => ({
            id: h.uid,
            label: h.name,
            sublabel: h.defId === 'tet_f_torta_bebe' ? 'Fuerza ∞' : `Fuerza ${h.strength ?? 0}`,
          })),
          handlerKey: 'tet_fate_bridge_pick_hero',
          context: { actorIndex, targetIndex },
        }),
      };
    }

    case 'tet_f_production_sabotage': {
      // Torta's Evil Twin cannot play Allies during their next turn.
      return nvLog(
        nvReplacePlayer(state, targetIndex, {
          ...target,
          tetCannotPlayAlliesNextTurn: true,
        }),
        actorIndex,
        "Production Sabotage: Torta's Evil Twin no podrá jugar Aliados durante su próximo turno.",
        'fate'
      );
    }

    default:
      return state;
  }
}

function executeTortaIsHere(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  destLocIdx: number
): GameState {
  let target = state.players[targetIndex];
  const loc = target.locations[destLocIdx];
  if (!loc) return state;

  const discardedNames: string[] = [];
  const allyUids = loc.allies.map((a) => a.uid);
  for (const uid of allyUids) {
    const res = discardTetAllyFromLocation(target, destLocIdx, uid);
    target = res.player;
    if (res.discarded) discardedNames.push(res.discarded.name);
  }

  const extracted = nvExtractFateCardFromZones(target, 'tet_f_torta', state.rngSeed);
  target = extracted.player;
  const rngSeed = extracted.nextSeed;
  if (extracted.card) {
    target = nvUpdateLocation(target, destLocIdx, (l) => ({
      ...l,
      heroes: [...l.heroes, extracted.card!],
    }));
  }

  const allyNote =
    discardedNames.length > 0
      ? `Descarta a ${discardedNames.join(', ')} de ${loc.name}`
      : `Sin Aliados que descartar en ${loc.name}`;
  const tortaNote = extracted.card ? ` y mueve a Torta a ${loc.name}` : '';
  return nvLog(
    nvReplacePlayer({ ...state, rngSeed }, targetIndex, target),
    actorIndex,
    `Torta Is Here: ${allyNote}${tortaNote}.`,
    'fate'
  );
}

function executeBridgeOfDreamsPlay(
  state: GameState,
  actorIndex: number,
  targetIndex: number,
  heroUid: string,
  destLocIdx: number
): GameState {
  const target = state.players[targetIndex];
  const hero = target.fateDiscard.find((c) => c.uid === heroUid);
  if (!hero) return state;
  const nextTarget = nvUpdateLocation(
    {
      ...target,
      fateDiscard: target.fateDiscard.filter((c) => c.uid !== heroUid),
    },
    destLocIdx,
    (l) => ({ ...l, heroes: [...l.heroes, hero] })
  );
  const cur = nvLog(
    nvReplacePlayer(state, targetIndex, nextTarget),
    actorIndex,
    `Bridge of Dreams: recupera a ${hero.name} del descarte y lo juega en ${nextTarget.locations[destLocIdx].name}.`,
    'fate'
  );
  return triggerTetHeroOnPlayDiscard(cur, actorIndex, targetIndex, hero, destLocIdx);
}

// ============================================================================
// INTERACTIVE CHOICE RESOLVER
// ============================================================================

export function resolveTetChoice(
  state: GameState,
  handlerKey: string,
  optionId: string,
  context: Record<string, unknown>
): GameState | null {
  if (!handlerKey.startsWith('tet_')) return null;
  const base: GameState = { ...state, pending: null };
  if (optionId === '__skip__') return base;

  switch (handlerKey) {
    case 'tet_its_a_trap_pick_hero': {
      const playerIndex = context.playerIndex as number;
      const [liStr, heroUid] = optionId.split(':');
      return resolveItsATrapForHero(base, playerIndex, Number(liStr), heroUid);
    }

    case 'tet_its_a_trap_place_robot': {
      const playerIndex = context.playerIndex as number;
      const robotUid = context.robotUid as string;
      return placeFreeRobotFromDiscard(base, playerIndex, robotUid, Number(optionId));
    }

    case 'tet_forced_teleportation_pick': {
      const playerIndex = context.playerIndex as number;
      return summonHeroFromFateZones(base, playerIndex, optionId, 3, 'Forced Teleportation');
    }

    case 'tet_no_one_will_notice_pick': {
      const playerIndex = context.playerIndex as number;
      const [liStr, heroUid] = optionId.split(':');
      const li = Number(liStr);
      const p = base.players[playerIndex];
      const hero = p.locations[li]?.heroes.find((h) => h.uid === heroUid);
      if (!hero) return base;
      const nextP = nvUpdateLocation(p, li, (l) => ({
        ...l,
        heroes: l.heroes.map((h) =>
          h.uid === heroUid ? { ...h, strengthMod: (h.strengthMod ?? 0) - 1 } : h
        ),
      }));
      return nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `No One Will Notice the Difference: reduce en 1 la Fuerza de ${hero.name}.`,
        'action'
      );
    }

    case 'tet_artificial_bridge_pick': {
      const playerIndex = context.playerIndex as number;
      const [liStr, allyUid] = optionId.split(':');
      const li = Number(liStr);
      const p = base.players[playerIndex];
      const ally = p.locations[li]?.allies.find((a) => a.uid === allyUid);
      if (!ally) return base;
      let nextP = nvUpdateLocation(p, li, (l) => ({
        ...l,
        allies: l.allies.filter((a) => a.uid !== allyUid),
      }));
      nextP = nvUpdateLocation(nextP, 0, (l) => ({
        ...l,
        allies: [...l.allies, ally],
      }));
      const logged = nvLog(
        nvReplacePlayer(base, playerIndex, nextP),
        playerIndex,
        `Artificial Bridge of Dreams: mueve a ${ally.name} a Laura's Room.`,
        'action'
      );
      return checkTetInstantWin(logged, playerIndex);
    }

    case 'tet_torta_bebe_cries_pick': {
      const playerIndex = context.playerIndex as number;
      return summonHeroFromFateZones(base, playerIndex, optionId, 0, 'Torta Bebé Cries');
    }

    case 'tet_guardians_discard_ally': {
      const playerIndex = context.playerIndex as number;
      const [liStr, allyUid] = optionId.split(':');
      const li = Number(liStr);
      const p = base.players[playerIndex];
      const discRes = discardTetAllyFromLocation(p, li, allyUid);
      if (!discRes.discarded) return base;
      const cur = nvLog(
        nvReplacePlayer(base, playerIndex, discRes.player),
        playerIndex,
        `Guardians' Reinforcements: descarta a ${discRes.discarded.name} en ${p.locations[li].name}.`,
        'action'
      );
      const updatedP = cur.players[playerIndex];
      const heroesAvail = [
        ...updatedP.fateDeck.filter((c) => c.type === 'hero'),
        ...updatedP.fateDiscard.filter((c) => c.type === 'hero'),
      ];
      if (heroesAvail.length === 0) return cur;
      if (heroesAvail.length === 1) {
        return summonHeroFromFateZones(
          cur,
          playerIndex,
          heroesAvail[0].uid,
          li,
          "Guardians' Reinforcements"
        );
      }
      return {
        ...cur,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: playerIndex,
          title: "Guardians' Reinforcements — Invocar Héroe",
          subtitle: `Elige qué Héroe invocar en ${updatedP.locations[li].name}.`,
          cardName: "Guardians' Reinforcements",
          cardDefId: 'tet_guardians_reinforcements',
          options: heroesAvail.map((h) => ({
            id: h.uid,
            label: h.name,
            sublabel: h.defId === 'tet_f_torta_bebe' ? 'Fuerza ∞' : `Fuerza ${h.strength ?? 0}`,
            badge: updatedP.fateDeck.some((d) => d.uid === h.uid) ? 'MAZO' : 'DESCARTE',
          })),
          handlerKey: 'tet_guardians_summon_hero',
          context: { playerIndex, locIdx: li },
        }),
      };
    }

    case 'tet_guardians_summon_hero': {
      const playerIndex = context.playerIndex as number;
      const locIdx = context.locIdx as number;
      return summonHeroFromFateZones(base, playerIndex, optionId, locIdx, "Guardians' Reinforcements");
    }

    case 'tet_fate_hero_discard_ally': {
      const actorIndex = context.actorIndex as number;
      const targetIndex = context.targetIndex as number;
      const locIdx = context.locIdx as number;
      const heroName = (context.heroName as string) ?? 'Héroe';
      const target = base.players[targetIndex];
      const discRes = discardTetAllyFromLocation(target, locIdx, optionId);
      if (!discRes.discarded) return base;
      return nvLog(
        nvReplacePlayer(base, targetIndex, discRes.player),
        actorIndex,
        `${heroName} descarta a ${discRes.discarded.name} de ${target.locations[locIdx].name}.`,
        'fate'
      );
    }

    case 'tet_fate_thats_not_my_baby': {
      const actorIndex = context.actorIndex as number;
      const targetIndex = context.targetIndex as number;
      const [liStr, allyUid] = optionId.split(':');
      const li = Number(liStr);
      const target = base.players[targetIndex];
      const discRes = discardTetAllyFromLocation(target, li, allyUid);
      if (!discRes.discarded) return base;
      return nvLog(
        nvReplacePlayer(base, targetIndex, discRes.player),
        actorIndex,
        `That's Not My Baby: descarta a ${discRes.discarded.name} de ${target.locations[li].name}.`,
        'fate'
      );
    }

    case 'tet_fate_torta_is_here': {
      const actorIndex = context.actorIndex as number;
      const targetIndex = context.targetIndex as number;
      return executeTortaIsHere(base, actorIndex, targetIndex, Number(optionId));
    }

    case 'tet_fate_bridge_pick_hero': {
      const actorIndex = context.actorIndex as number;
      const targetIndex = context.targetIndex as number;
      const target = base.players[targetIndex];
      const hero = target.fateDiscard.find((c) => c.uid === optionId);
      if (!hero) return base;
      return {
        ...base,
        pending: nvMakeChoice({
          villainId: 'torta_evil_twin',
          actorPlayerIndex: actorIndex,
          title: `Bridge of Dreams — Colocar a ${hero.name}`,
          subtitle: `Elige en qué locación del Reino de Torta's Evil Twin jugar a ${hero.name}.`,
          cardName: hero.name,
          cardDefId: hero.defId,
          options: target.locations.map((l, li) => ({
            id: String(li),
            label: l.name,
            sublabel: `${l.allies.length} Aliados · ${l.heroes.length} Héroes`,
            badge: li === 0 ? 'CUARTO DE LAURA' : undefined,
          })),
          handlerKey: 'tet_fate_bridge_pick_loc',
          context: { actorIndex, targetIndex, heroUid: hero.uid },
        }),
      };
    }

    case 'tet_fate_bridge_pick_loc': {
      const actorIndex = context.actorIndex as number;
      const targetIndex = context.targetIndex as number;
      const heroUid = context.heroUid as string;
      return executeBridgeOfDreamsPlay(base, actorIndex, targetIndex, heroUid, Number(optionId));
    }

    default:
      return null;
  }
}
