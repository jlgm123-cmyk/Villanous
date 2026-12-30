import type {
  ActionSlot,
  CardInstance,
  FateCardInstance,
  GameState,
  LocationState,
  LogEntry,
  PendingInteraction,
  PlayerState,
  TreasureTokenId,
  TreasureTokenState,
  VillainChoiceOption,
  VillainId,
} from '../types';
import { VILLAINS } from '../villains';
import { formatSpanishText } from '../spanish';

export const NEW_VILLAIN_IDS: ReadonlySet<VillainId> = new Set<VillainId>([
  'davy_jones',
  'ernesto_de_la_cruz',
  'king_candy',
  'prince_hans',
  'sanderson_sisters',
  'shere_khan',
  'tamatoa',
  'torta_evil_twin',
]);

export function isNewVillainId(id: VillainId): boolean {
  return NEW_VILLAIN_IDS.has(id);
}

export function nvNextRand(seed: number): { value: number; nextSeed: number } {
  const nextSeed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return { value: nextSeed / 4294967296, nextSeed };
}

export function nvShuffle<T>(items: T[], seed: number): { shuffled: T[]; nextSeed: number } {
  const arr = [...items];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    const r = nvNextRand(s);
    s = r.nextSeed;
    const j = Math.floor(r.value * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return { shuffled: arr, nextSeed: s };
}

export function nvReplacePlayer(
  state: GameState,
  playerIndex: number,
  player: PlayerState
): GameState {
  const players = state.players.map((p, idx) => (idx === playerIndex ? player : p));
  return { ...state, players };
}

export function nvLog(
  state: GameState,
  playerIndex: number,
  text: string,
  kind: 'move' | 'action' | 'fate' | 'system' | 'victory' = 'action'
): GameState {
  const actor = state.players[playerIndex];
  const mappedKind: LogEntry['kind'] = kind === 'action' ? 'card' : kind;
  const entry: LogEntry = {
    id: `log_${state.nextUid}`,
    turn: state.turnNumber,
    actorName: actor?.name ?? 'Villano',
    villainId: actor?.villainId ?? 'prince_john',
    message: formatSpanishText(text),
    kind: mappedKind,
  };
  return {
    ...state,
    nextUid: state.nextUid + 1,
    log: [entry, ...state.log].slice(0, 60),
  };
}

export function nvDrawVillainCards(
  player: PlayerState,
  count: number,
  seed: number
): { player: PlayerState; drawn: CardInstance[]; nextSeed: number } {
  let deck = [...player.villainDeck];
  let discard = [...player.villainDiscard];
  const hand = [...player.hand];
  const drawn: CardInstance[] = [];
  let s = seed;

  for (let i = 0; i < count; i++) {
    if (deck.length === 0) {
      if (discard.length === 0) break;
      const sh = nvShuffle(discard, s);
      deck = sh.shuffled;
      discard = [];
      s = sh.nextSeed;
    }
    const card = deck.shift();
    if (card) {
      hand.push(card);
      drawn.push(card);
    }
  }
  return {
    player: { ...player, villainDeck: deck, villainDiscard: discard, hand },
    drawn,
    nextSeed: s,
  };
}

export function nvDrawFateCards(
  player: PlayerState,
  count: number,
  seed: number
): { player: PlayerState; drawn: FateCardInstance[]; nextSeed: number } {
  let deck = [...player.fateDeck];
  let discard = [...player.fateDiscard];
  const drawn: FateCardInstance[] = [];
  let s = seed;

  for (let i = 0; i < count; i++) {
    if (deck.length === 0) {
      if (discard.length === 0) break;
      const sh = nvShuffle(discard, s);
      deck = sh.shuffled;
      discard = [];
      s = sh.nextSeed;
    }
    const card = deck.shift();
    if (card) drawn.push(card);
  }
  return {
    player: { ...player, fateDeck: deck, fateDiscard: discard },
    drawn,
    nextSeed: s,
  };
}

export function nvFindHero(
  player: PlayerState,
  predicate: (h: FateCardInstance) => boolean
): { locIdx: number; hero: FateCardInstance } | null {
  for (let i = 0; i < player.locations.length; i++) {
    const hero = player.locations[i].heroes.find(predicate);
    if (hero) return { locIdx: i, hero };
  }
  return null;
}

export function nvFindAlly(
  player: PlayerState,
  predicate: (a: CardInstance) => boolean
): { locIdx: number; ally: CardInstance } | null {
  for (let i = 0; i < player.locations.length; i++) {
    const ally = player.locations[i].allies.find(predicate);
    if (ally) return { locIdx: i, ally };
  }
  return null;
}

export function nvExtractFateCardFromZones(
  player: PlayerState,
  defId: string,
  seed: number
): { player: PlayerState; card: FateCardInstance | null; fromLocIdx: number | null; nextSeed: number } {
  // 1. Check realm first
  for (let i = 0; i < player.locations.length; i++) {
    const idx = player.locations[i].heroes.findIndex((h) => h.defId === defId);
    if (idx >= 0) {
      const card = player.locations[i].heroes[idx];
      const locations = player.locations.map((l, li) =>
        li === i ? { ...l, heroes: l.heroes.filter((_, hi) => hi !== idx) } : l
      );
      return { player: { ...player, locations }, card, fromLocIdx: i, nextSeed: seed };
    }
  }
  // 2. Check fate deck
  const deckIdx = player.fateDeck.findIndex((c) => c.defId === defId);
  if (deckIdx >= 0) {
    const card = player.fateDeck[deckIdx];
    const remaining = player.fateDeck.filter((_, i) => i !== deckIdx);
    const sh = nvShuffle(remaining, seed);
    return {
      player: { ...player, fateDeck: sh.shuffled },
      card,
      fromLocIdx: null,
      nextSeed: sh.nextSeed,
    };
  }
  // 3. Check fate discard
  const discIdx = player.fateDiscard.findIndex((c) => c.defId === defId);
  if (discIdx >= 0) {
    const card = player.fateDiscard[discIdx];
    return {
      player: { ...player, fateDiscard: player.fateDiscard.filter((_, i) => i !== discIdx) },
      card,
      fromLocIdx: null,
      nextSeed: seed,
    };
  }
  return { player, card: null, fromLocIdx: null, nextSeed: seed };
}

export function nvMakeChoice(params: {
  villainId: VillainId;
  actorPlayerIndex: number;
  title: string;
  subtitle: string;
  cardName?: string;
  cardDefId?: string;
  options: VillainChoiceOption[];
  allowSkip?: boolean;
  skipLabel?: string;
  handlerKey: string;
  context: Record<string, unknown>;
  resumePending?: PendingInteraction | null;
}): PendingInteraction {
  return {
    type: 'villain_choice',
    ...params,
  };
}

export function nvWinGame(
  state: GameState,
  playerIndex: number,
  reason: string
): GameState {
  const name = VILLAINS[state.players[playerIndex].villainId].name;
  const logged = nvLog(state, playerIndex, `¡${name} gana la partida! ${reason}`, 'victory');
  return {
    ...logged,
    status: 'gameover',
    winnerIndex: playerIndex,
    victoryReason: reason,
    pending: null,
  };
}

export function nvUpdateLocation(
  player: PlayerState,
  locIdx: number,
  updater: (loc: LocationState) => LocationState
): PlayerState {
  return {
    ...player,
    locations: player.locations.map((l, i) => (i === locIdx ? updater(l) : l)),
  };
}

// ============================================================================
// STATIC DEFINITIONS FOR NEW VILLAINS
// ============================================================================

export const DJ_TREASURE_TEMPLATES: Array<{
  id: TreasureTokenId;
  name: string;
  description: string;
}> = [
  {
    id: 'jacks_compass',
    name: 'Brújula de Jack',
    description: 'Mientras esté revelada sobre un Héroe, ese Héroe gana +2 de Fuerza.',
  },
  {
    id: 'music_box',
    name: 'Caja de Música',
    description: 'Mientras esté revelada sobre un Héroe, El Kraken no puede usarse para derrotarlo.',
  },
  {
    id: 'the_heart',
    name: 'El Corazón',
    description: 'Cuando Davy Jones consigue esta ficha, pierde todo su Poder.',
  },
  {
    id: 'the_key',
    name: 'La Llave',
    description: 'Al revelarse, Davy Jones descarta toda su mano.',
  },
  {
    id: 'treasure_chest',
    name: 'Cofre del Tesoro',
    description: 'Mientras esté revelada sobre un Héroe, no se pueden jugar Aliados en su locación.',
  },
];

export function buildInitialDjTreasures(seed: number): {
  treasures: TreasureTokenState[];
  nextSeed: number;
} {
  const sh = nvShuffle(DJ_TREASURE_TEMPLATES, seed);
  return {
    treasures: sh.shuffled.map((t) => ({ ...t, state: 'supply' as const })),
    nextSeed: sh.nextSeed,
  };
}

/** Prince Hans — Frozen side action layout (1 top / 3 bottom per location) */
export const PH_FROZEN_LOCATION_ACTIONS: ActionSlot[][] = [
  [
    { id: 'ph_ac_pow', type: 'gain_power', amount: 1, position: 'top' },
    { id: 'ph_ac_play', type: 'play_card', position: 'bottom' },
    { id: 'ph_ac_fate', type: 'fate', position: 'bottom' },
    { id: 'ph_ac_vanq', type: 'vanquish', position: 'bottom' },
  ],
  [
    { id: 'ph_ca_fate', type: 'fate', position: 'top' },
    { id: 'ph_ca_disc', type: 'discard', position: 'bottom' },
    { id: 'ph_ca_pow', type: 'gain_power', amount: 1, position: 'bottom' },
    { id: 'ph_ca_play', type: 'play_card', position: 'bottom' },
  ],
  [
    { id: 'ph_fj_play', type: 'play_card', position: 'top' },
    { id: 'ph_fj_pow', type: 'gain_power', amount: 3, position: 'bottom' },
    { id: 'ph_fj_play2', type: 'play_card', position: 'bottom' },
    { id: 'ph_fj_disc', type: 'discard', position: 'bottom' },
  ],
  [
    { id: 'ph_nm_move_hero', type: 'move_hero', position: 'top' },
    { id: 'ph_nm_play', type: 'play_card', position: 'bottom' },
    { id: 'ph_nm_vanq', type: 'vanquish', position: 'bottom' },
    { id: 'ph_nm_pow', type: 'gain_power', amount: 2, position: 'bottom' },
  ],
];

/** Ernesto de la Cruz — 2×3 Photo Grid orthogonal adjacency */
export const ED_PHOTO_LABELS = [
  'Esquina Sup-Izq (1)',
  'Centro Superior (2)',
  'Esquina Sup-Der (3)',
  'Esquina Inf-Izq (4)',
  'Centro Inferior (5)',
  'Esquina Inf-Der (6)',
];
export const ED_PHOTO_CORNERS = [0, 2, 3, 5];
export const ED_PHOTO_ADJACENCY: Record<number, number[]> = {
  0: [1, 3],
  1: [0, 2, 4],
  2: [1, 5],
  3: [0, 4],
  4: [1, 3, 5],
  5: [2, 4],
};

/** Sanderson Sisters — 5 Spellbook Recipe steps */
export const SS_RECIPE_STEPS = [
  { id: 'oil_of_boil', name: 'Aceite de Furúnculo', req: 'Gasta 5+ Poder en un turno' },
  { id: 'dead_mans_toe', name: 'Dedo de Muerto', req: 'Vence a un Héroe' },
  { id: 'newt_saliva', name: 'Saliva de Tritón', req: 'Ten una Bruja/Aliado en 3 locaciones' },
  { id: 'dash_of_pox', name: 'Pizca de Viruela', req: 'Ten 2+ Héroes en la Casa de los Dennison' },
  { id: 'thine_own_tongue', name: 'Tu Propia Lengua', req: 'Realiza 3 acciones de Activar en un turno' },
];

export const SS_WITCH_DEF_IDS = new Set([
  'ss_winifred_sanderson',
  'ss_mary_sanderson',
  'ss_sarah_sanderson',
]);

export function isSandersonWitch(card: Pick<CardInstance, 'defId'>): boolean {
  return SS_WITCH_DEF_IDS.has(card.defId);
}

/** King Candy — 18-step Figure-8 Sugar Rush Speedway Track */
export interface KcTrackStep {
  step: number;
  label: string;
  col: number; // 0..3
  actionType: ActionSlot['type'];
  amount?: number;
  coverable: boolean;
}

export const KC_TRACK: KcTrackStep[] = [
  { step: 0, label: 'Salida/Meta (Jugar Carta)', col: 0, actionType: 'play_card', coverable: false },
  { step: 1, label: 'Destino (Salida/Meta)', col: 0, actionType: 'fate', coverable: true },
  { step: 2, label: 'Descartar (Curva Dulces)', col: 1, actionType: 'discard', coverable: true },
  { step: 3, label: 'Jugar Carta (Curva Dulces)', col: 1, actionType: 'play_card', coverable: true },
  { step: 4, label: 'Cruce Central (+3 Poder)', col: 1, actionType: 'gain_power', amount: 3, coverable: false },
  { step: 5, label: 'Jugar Carta (Castillo)', col: 2, actionType: 'play_card', coverable: false },
  { step: 6, label: 'Descartar (Castillo)', col: 2, actionType: 'discard', coverable: false },
  { step: 7, label: 'Mover Aliado/Obj (Corona)', col: 3, actionType: 'move_item_ally', coverable: false },
  { step: 8, label: 'Jugar Carta (Corona)', col: 3, actionType: 'play_card', coverable: false },
  { step: 9, label: '+2 Poder (Curva Corona)', col: 3, actionType: 'gain_power', amount: 2, coverable: false },
  { step: 10, label: 'Destino (Curva Corona)', col: 3, actionType: 'fate', coverable: true },
  { step: 11, label: 'Descartar (Castillo sup.)', col: 2, actionType: 'discard', coverable: true },
  { step: 12, label: 'Jugar Carta (Castillo sup.)', col: 2, actionType: 'play_card', coverable: true },
  { step: 13, label: 'Cruce Central (+3 Poder)', col: 2, actionType: 'gain_power', amount: 3, coverable: false },
  { step: 14, label: 'Jugar Carta (Curva Dulces inf.)', col: 1, actionType: 'play_card', coverable: false },
  { step: 15, label: 'Destino (Curva Dulces inf.)', col: 1, actionType: 'fate', coverable: false },
  { step: 16, label: 'Vencer (Salida/Meta inf.)', col: 0, actionType: 'vanquish', coverable: false },
  { step: 17, label: 'Descartar (Salida/Meta inf.)', col: 0, actionType: 'discard', coverable: false },
];
