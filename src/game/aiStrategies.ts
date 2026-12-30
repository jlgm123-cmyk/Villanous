import type { AiDifficulty, CardInstance, PlayerState, VillainId } from './types';

export interface AiDifficultyProfile {
  id: AiDifficulty;
  label: string;
  shortLabel: string;
  description: string;
  /** Weight applied to Disney Villainous Wiki strategy heuristics */
  strategyWeight: number;
  /** Multiplier for Fate aggression against the leading rival */
  fateAggression: number;
  /** Multiplier for deck-cycling (Discard action) priority */
  discardAggression: number;
  /** Probability [0..1] of picking the 2nd-best move/card for natural lower-tier play */
  suboptimalChance: number;
}

export const AI_DIFFICULTY_ORDER: AiDifficulty[] = ['novice', 'normal', 'cunning', 'master'];

export const AI_DIFFICULTY_META: Record<AiDifficulty, AiDifficultyProfile> = {
  novice: {
    id: 'novice',
    label: 'Principiante',
    shortLabel: 'Princ.',
    description: 'IA relajada: juega cartas básicas sin ciclar el mazo ni buscar combos óptimos.',
    strategyWeight: 0.2,
    fateAggression: 0.45,
    discardAggression: 0.25,
    suboptimalChance: 0.34,
  },
  normal: {
    id: 'normal',
    label: 'Normal',
    shortLabel: 'Normal',
    description: 'IA equilibrada: aplica prioridades estándar de cada villano y usa Destino con moderación.',
    strategyWeight: 0.65,
    fateAggression: 0.85,
    discardAggression: 0.7,
    suboptimalChance: 0.12,
  },
  cunning: {
    id: 'cunning',
    label: 'Astuta',
    shortLabel: 'Astuta',
    description: 'IA estratégica: sigue las guías de la Wiki de Disney Villainous y frena al rival líder.',
    strategyWeight: 1.05,
    fateAggression: 1.25,
    discardAggression: 1.1,
    suboptimalChance: 0,
  },
  master: {
    id: 'master',
    label: 'Maestro',
    shortLabel: 'Maestro',
    description: 'IA implacable: maximiza bucles de locaciones, cicla el mazo para sus cartas clave y castiga al líder.',
    strategyWeight: 1.5,
    fateAggression: 1.65,
    discardAggression: 1.45,
    suboptimalChance: 0,
  },
};

export interface VillainWikiStrategy {
  /** Preferred 2-location loop indices recommended on disney-villainous.fandom.com */
  preferredLocs: number[];
  /** Key engine / win-condition card defIds to play immediately when available */
  mustPlayDefIds: string[];
  /** Timing/combo cards to retain in hand instead of discarding */
  holdDefIds: string[];
  /** Low-impact cards to cycle out first when discarding */
  discardableDefIds: string[];
  /** True if the Wiki recommends heavy deck-cycling until key cards are drawn */
  aggressiveDeckCycle: boolean;
  /** Extra weight on Fate actions vs pure racing */
  fateBias: number;
  /** Short Spanish summary of the Wiki strategy */
  summaryEs: string;
}

/**
 * Curated Disney Villainous Fandom Wiki strategy profiles for all 29 Villains.
 */
export const VILLAIN_WIKI_STRATEGIES: Record<VillainId, VillainWikiStrategy> = {
  prince_john: {
    preferredLocs: [2, 3], // Nottingham <-> The Jail (+3 Power / Play / Discard)
    mustPlayDefIds: ['pj_warrant', 'pj_crown', 'pj_taxes', 'pj_hiss'],
    holdDefIds: ['pj_greed', 'pj_cowardice'],
    discardableDefIds: ['pj_bow', 'pj_nutsy', 'pj_trigger'],
    aggressiveDeckCycle: false,
    fateBias: 0.9,
    summaryEs: 'Despliega Órdenes de Arresto en distintas locaciones y alterna entre Nottingham y La Cárcel para acumular 20 Poder rápido.',
  },
  maleficent: {
    preferredLocs: [0, 3], // Forbidden Mountains <-> Briar Rose's Cottage
    mustPlayDefIds: ['mal_raven', 'mal_staff', 'mal_dreamless_sleep', 'mal_green_fire', 'mal_forest_of_thorns'],
    holdDefIds: ['mal_vanish', 'mal_dragon_form', 'mal_malice'],
    discardableDefIds: ['mal_cackling_goon', 'mal_spinning_wheel'],
    aggressiveDeckCycle: true,
    fateBias: 1.0,
    summaryEs: 'Juega El Cuervo y El Bastón pronto, protege Maldiciones con Secuaces y evita pisar Fuego Verde.',
  },
  captain_hook: {
    preferredLocs: [1, 2], // Skull Rock <-> Mermaid Lagoon (Discard + Play to hunt Map & Peter Pan)
    mustPlayDefIds: ['hk_never_land_map', 'hk_worthy_opponent', 'hk_smee', 'hk_cannon', 'hk_hooks_case'],
    holdDefIds: ['hk_obsession', 'hk_cunning', 'hk_aye_aye_sir'],
    discardableDefIds: ['hk_cutlass', 'hk_pirate_brute'],
    aggressiveDeckCycle: true,
    fateBias: 0.85,
    summaryEs: 'Cicla agresivamente hasta encontrar el Mapa de Nunca Jamás y busca a Peter Pan con Oponente Digno.',
  },
  queen_of_hearts: {
    preferredLocs: [0, 1], // Courtyard <-> Hedge Maze
    mustPlayDefIds: ['qh_guard_heart', 'qh_guard_spade', 'qh_guard_diamond', 'qh_guard_club', 'qh_king', 'qh_shot'],
    holdDefIds: ['qh_smaller', 'qh_judgment', 'qh_fury'],
    discardableDefIds: ['qh_stopwatch', 'qh_unbirthday'],
    aggressiveDeckCycle: true,
    fateBias: 0.9,
    summaryEs: 'Despliega y convierte Guardias Carta en Arcos en las 4 locaciones cuanto antes para rematar con Haz el Tiro.',
  },
  jafar: {
    preferredLocs: [0, 3], // Sultan's Palace <-> Cave of Wonders
    mustPlayDefIds: ['jf_scarab', 'jf_lamp', 'jf_scrying', 'jf_hypnotize', 'jf_iago'],
    holdDefIds: ['jf_sorcerous', 'jf_snake', 'jf_manipulation'],
    discardableDefIds: ['jf_scimitar', 'jf_gazeem'],
    aggressiveDeckCycle: true,
    fateBias: 0.8,
    summaryEs: 'Busca Colgante Escarabajo y Lámpara Mágica con Adivinación, guarda Hipnotizar para el Genio y mueve con Iago.',
  },
  ursula: {
    preferredLocs: [0, 1], // Ursula's Lair <-> Eric's Ship
    mustPlayDefIds: ['ur_crown', 'ur_trident', 'ur_cauldron', 'ur_contract_lair', 'ur_grow_giant'],
    holdDefIds: ['ur_whirlpool', 'ur_poor_souls', 'ur_change_form'],
    discardableDefIds: ['ur_opportunist'],
    aggressiveDeckCycle: true,
    fateBias: 1.15,
    summaryEs: 'Usa Crecer Gigante para frenar rivales, guarda el Contrato de la Guarida para el Rey Tritón y asegura Corona y Tridente.',
  },
  hades: {
    preferredLocs: [0, 2], // Underworld <-> The Gardens
    mustPlayDefIds: ['hd_lythos', 'hd_hydros', 'hd_pyros', 'hd_stratos', 'hd_arges', 'hd_chariot', 'hd_planets_align'],
    holdDefIds: ['hd_get_ready_rumble', 'hd_mortality_potion', 'hd_achilles_heel'],
    discardableDefIds: ['hd_cerberus'],
    aggressiveDeckCycle: true,
    fateBias: 0.85,
    summaryEs: 'Juega Titanes temprano y avanza en grupo con El Carro y Los Planetas se Alinean hacia el Monte Olimpo.',
  },
  evil_queen: {
    preferredLocs: [0, 1], // The Palace <-> Magic Mirror
    mustPlayDefIds: ['eq_magic_mirror', 'eq_take_a_bite', 'eq_black_magic', 'eq_scream_of_fright', 'eq_huntsman'],
    holdDefIds: ['eq_thunderbolt', 'eq_black_of_night'],
    discardableDefIds: ['eq_vanity'],
    aggressiveDeckCycle: true,
    fateBias: 0.9,
    summaryEs: 'Juega los 4 Ingredientes distintos, destila Veneno en bloques grandes y derrota a Blancanieves con Dar un Mordisco.',
  },
  dr_facilier: {
    preferredLocs: [0, 2], // Voodoo Emporium <-> The Bayou
    mustPlayDefIds: ['df_talisman', 'df_rule_new_orleans', 'df_the_cards_will_tell', 'df_cane', 'df_shadow_man'],
    holdDefIds: ['df_illusion_powder', 'df_sleight_of_hand', 'df_friends_other_side'],
    discardableDefIds: ['df_voodoo_dolls'],
    aggressiveDeckCycle: true,
    fateBias: 0.95,
    summaryEs: 'Controla el Talismán, limpia la Pila de Fortuna dejando Gobernar Nueva Orleans y dispara Las Cartas Lo Dirán.',
  },
  ratigan: {
    preferredLocs: [0, 1], // Secret Lair <-> Buckingham Palace
    mustPlayDefIds: ['rt_robot_queen', 'rt_uniform', 'rt_gears', 'rt_airship', 'rt_greatest_criminal_mind'],
    holdDefIds: ['rt_marvelous_trap', 'rt_ruffians'],
    discardableDefIds: ['rt_fidgets_list'],
    aggressiveDeckCycle: true,
    fateBias: 0.9,
    summaryEs: 'Abarata la Reina Ratón Mecánica con Engranajes y muévela al Palacio de Buckingham; si se descarta, caza a Basil.',
  },
  scar: {
    preferredLocs: [0, 3], // Pride Rock <-> Elephant Graveyard
    mustPlayDefIds: ['sc_stampede', 'sc_be_prepared', 'sc_shenzi', 'sc_banzai', 'sc_ed', 'sc_long_live_the_king'],
    holdDefIds: ['sc_feeding_frenzy', 'sc_stick_with_me'],
    discardableDefIds: ['sc_whisper'],
    aggressiveDeckCycle: true,
    fateBias: 0.75,
    summaryEs: 'Trae y derrota a Mufasa primero con Estampida y Hienas, luego acumula 15 de Fuerza en la Pila de Sucesión.',
  },
  yzma: {
    preferredLocs: [0, 3], // The Palace <-> Secret Lab
    mustPlayDefIds: ['yz_after_them', 'yz_kronk', 'yz_ferocity', 'yz_finish_the_job', 'yz_dagger'],
    holdDefIds: ['yz_cruel_irony', 'yz_beauty_sleep'],
    discardableDefIds: ['yz_eavesdrop'],
    aggressiveDeckCycle: true,
    fateBias: 0.85,
    summaryEs: 'Explora los 4 mazos de Destino para hallar a Kuzco, protege a Kronk de voltearse y remata con Ferocidad.',
  },
  cruella: {
    preferredLocs: [0, 3], // Radcliffe House <-> Hell Hall
    mustPlayDefIds: ['cr_spotted', 'cr_roadster', 'cr_jasper', 'cr_horace', 'cr_telephone'],
    holdDefIds: ['cr_devilish', 'cr_whatever_it_takes'],
    discardableDefIds: ['cr_you_idiots'],
    aggressiveDeckCycle: true,
    fateBias: 0.8,
    summaryEs: 'Usa ¡Vistos! y El Teléfono para llenar el Reino de Cachorros y captúralos rápido con Jasper, Horace y El Descapotable.',
  },
  mother_gothel: {
    preferredLocs: [0, 1], // Rapunzel's Tower <-> Snuggly Duckling
    mustPlayDefIds: ['mg_hair_brush', 'mg_mother_knows_best', 'mg_i_love_you_most', 'mg_knife', 'mg_crown'],
    holdDefIds: ['mg_let_down_your_hair', 'mg_duplicity'],
    discardableDefIds: ['mg_royal_guard'],
    aggressiveDeckCycle: false,
    fateBias: 1.0,
    summaryEs: 'Frena a Rapunzel antes de llegar a Corona y farmea Confianza constante con Cepillo, Te Quiero Más y Madre Sabe Más.',
  },
  pete: {
    preferredLocs: [0, 3], // Frontierland <-> Airport
    mustPlayDefIds: ['pt_bandit', 'pt_parrot', 'pt_horse', 'pt_sneaky_pete', 'pt_air_strike'],
    holdDefIds: ['pt_mischief', 'pt_outrage'],
    discardableDefIds: ['pt_cricket'],
    aggressiveDeckCycle: true,
    fateBias: 0.9,
    summaryEs: 'Cumple los 4 Objetivos ocultos en paralelo planificando Poder, Aliados y Objetos sin gastar turnos muertos.',
  },
  madam_mim: {
    preferredLocs: [0, 2], // Mim's Cottage <-> The Forest
    mustPlayDefIds: ['mim_purple_dragon', 'mim_rhinoceros', 'mim_crocodile', 'mim_rattlesnake', 'mim_fox', 'mim_chicken', 'mim_elephant'],
    holdDefIds: ['mim_im_not_cheating', 'mim_ill_make_the_rules'],
    discardableDefIds: ['mim_battle_of_wits'],
    aggressiveDeckCycle: true,
    fateBias: 0.8,
    summaryEs: 'Cicla rápido hasta las Transformaciones de Mim que contrarrestan al Merlín activo y gana el Duelo de Magos en 7 victorias.',
  },
  gaston: {
    preferredLocs: [0, 1], // Belle's House <-> Gaston's Tavern
    mustPlayDefIds: ['gs_swoon', 'gs_get_out', 'gs_hunters_instinct', 'gs_lefou', 'gs_come_into_light'],
    holdDefIds: ['gs_intimidating', 'gs_beautiful_as_me'],
    discardableDefIds: ['gs_five_dozen_eggs'],
    aggressiveDeckCycle: true,
    fateBias: 0.85,
    summaryEs: 'Retira Obstáculos de dos en dos con Desmayo y ¡Fuera de Aquí!, y evita que Bella bloquee la Casa de Bella.',
  },
  horned_king: {
    preferredLocs: [0, 3], // Horned King's Castle <-> Ancient Keep
    mustPlayDefIds: ['hk_ancient_soldiers', 'hk_cauldron_born', 'hk_show_me_cauldron', 'hk_creeper', 'hk_gwythaints'],
    holdDefIds: ['hk_bargain', 'hk_pig_keeper'],
    discardableDefIds: ['hk_only_moments'],
    aggressiveDeckCycle: true,
    fateBias: 0.9,
    summaryEs: 'Llena las 4 locaciones con Soldados Antiguos, reclama el Caldero Negro y transfórmalos en Nacidos del Caldero.',
  },
  lady_tremaine: {
    preferredLocs: [0, 3], // Cinderella's Room <-> The Ballroom
    mustPlayDefIds: ['lt_invitation', 'lt_ball_gown_anastasia', 'lt_ball_gown_drizella', 'lt_wedding_bells', 'lt_the_key'],
    holdDefIds: ['lt_cane', 'lt_locked_up'],
    discardableDefIds: ['lt_lucifer'],
    aggressiveDeckCycle: true,
    fateBias: 0.95,
    summaryEs: 'Atrapa a Cenicienta y al Hada Madrina, desbloquea el Salón de Baile con Invitación del Rey y casa a una hermanastra.',
  },
  lotso: {
    preferredLocs: [0, 1], // Caterpillar Room <-> Playground
    mustPlayDefIds: ['lotso_the_bookworm', 'lotso_stretch', 'lotso_big_baby', 'lotso_original_factory', 'lotso_not_age_appropriate'],
    holdDefIds: ['lotso_patrolling', 'lotso_wheres_your_kid'],
    discardableDefIds: ['lotso_chunk'],
    aggressiveDeckCycle: true,
    fateBias: 0.85,
    summaryEs: 'Voltea a Buzz a Modo Demo pronto, reduce Héroes a 0 de Fuerza y muévelos al Cuarto de las Orugas con Stretch.',
  },
  syndrome: {
    preferredLocs: [0, 3], // Syndrome's Lair <-> Metroville
    mustPlayDefIds: ['syn_major_modifications', 'syn_remote', 'syn_zero_point_energy', 'syn_bio_probe', 'syn_identification_please'],
    holdDefIds: ['syn_containment_unit'],
    discardableDefIds: ['syn_guards'],
    aggressiveDeckCycle: true,
    fateBias: 0.9,
    summaryEs: 'Acumula 3 Modificaciones Mayores para evolucionar al Omnidroide v.10, destrúyelo con el Control Remoto y limpia Héroes.',
  },
  oogie_boogie: {
    preferredLocs: [0, 1], // Halloween Town <-> Trio's Treehouse
    mustPlayDefIds: ['oogie_impostor_sandy_claws', 'oogie_lock', 'oogie_shock', 'oogie_barrel', 'oogie_bagged_him'],
    holdDefIds: ['oogie_loaded_dice', 'oogie_what_have_we_here'],
    discardableDefIds: ['oogie_spiders'],
    aggressiveDeckCycle: true,
    fateBias: 0.85,
    summaryEs: 'Reúne a Lock, Shock y Barrel, guarda Dados Cargados para asegurar 7+ en Impostor de Santa Atroz y vence a Jack.',
  },
  davy_jones: {
    preferredLocs: [1, 2], // Below Deck <-> Davy Jones's Quarters
    mustPlayDefIds: ['dj_do_you_fear_death', 'dj_the_black_spot', 'dj_bootstrap_bill', 'dj_wake_the_kraken', 'dj_clanker'],
    holdDefIds: ['dj_the_kraken', 'dj_friends_becoming_enemies', 'dj_hadras'],
    discardableDefIds: ['dj_the_chase'],
    aggressiveDeckCycle: true,
    fateBias: 0.9,
    summaryEs: 'Coloca Tesoros boca abajo con ¿Temes a la Muerte?, revélalos antes de Vencer y usa al Kraken para no perder Aliados.',
  },
  ernesto_de_la_cruz: {
    preferredLocs: [0, 1], // Ofrenda <-> Marigold Bridge
    mustPlayDefIds: ['ed_ernestos_guitar', 'ed_forgetting_me', 'ed_great_great_grandson', 'ed_seize_your_moment', 'ed_security_guards'],
    holdDefIds: ['ed_heaven_and_earth', 'ed_extending_his_stay'],
    discardableDefIds: ['ed_whatever_it_takes'],
    aggressiveDeckCycle: true,
    fateBias: 0.85,
    summaryEs: 'Juega Guitarra de Ernesto, encadena Olvidándome y Miguel Rivera con Aliados, y elimina a Héctor Rivera rápido.',
  },
  king_candy: {
    preferredLocs: [1, 2], // Candy Forest <-> Candy Castle (+3 Power crossover)
    mustPlayDefIds: ['kc_ralphs_hero_medal', 'kc_glitch', 'kc_have_some_candy', 'kc_pay_to_race', 'kc_candy_cy_bug'],
    holdDefIds: ['kc_turbo_tastic', 'kc_locked_up_memories', 'kc_cant_be_allowed_to_race'],
    discardableDefIds: ['kc_go'],
    aggressiveDeckCycle: true,
    fateBias: 0.9,
    summaryEs: 'Cicla rápido hasta Medalla de Héroe de Ralph y Fallos, frena la ficha Corredor y acelera hacia Salida/Meta con Paga para Correr.',
  },
  prince_hans: {
    preferredLocs: [2, 3], // The Fjord <-> North Mountain
    mustPlayDefIds: ['ph_sorcery', 'ph_monster', 'ph_prince_hans_in_charge', 'ph_wolves', 'ph_duke_of_weselton'],
    holdDefIds: ['ph_you_froze_her_heart', 'ph_i_love_crazy', 'ph_so_desperate_for_love'],
    discardableDefIds: ['ph_a_real_howler_in_july'],
    aggressiveDeckCycle: true,
    fateBias: 0.85,
    summaryEs: 'Coloca 16 Anillos Helados cuanto antes con ¡Hechicería! y ¡Monstruo! para voltear el tablero y vencer a Anna y Elsa congeladas.',
  },
  sanderson_sisters: {
    preferredLocs: [1, 0], // Cottage <-> Salem Cemetery
    mustPlayDefIds: ['ss_winifred_sanderson', 'ss_mary_sanderson', 'ss_sarah_sanderson', 'ss_were_home', 'ss_ice'],
    holdDefIds: ['ss_share_the_life_force', 'ss_just_enough_left', 'ss_you_cant_save_your_friends'],
    discardableDefIds: ['ss_master'],
    aggressiveDeckCycle: true,
    fateBias: 0.8,
    summaryEs: 'Despliega a las 3 Brujas en la Cabaña para activar el Caldero, avanza la Receta en orden y guarda Compartir la Fuerza Vital.',
  },
  shere_khan: {
    preferredLocs: [2, 3], // Ancient Ruins <-> Wastelands
    mustPlayDefIds: ['sk_kaa', 'sk_kaas_eyes', 'sk_kaas_coils', 'sk_monkeys', 'sk_pick_up_his_trail', 'sk_its_me_shere_khan'],
    holdDefIds: ['sk_bravo_bravo', 'sk_everyone_runs'],
    discardableDefIds: ['sk_inform_me_first'],
    aggressiveDeckCycle: true,
    fateBias: 0.9,
    summaryEs: 'Limpia fichas de Fuego con Monos y Soy Yo, Shere Khan, equipa a Kaa y remata a Mowgli en cuanto no quede Fuego.',
  },
  tamatoa: {
    preferredLocs: [0, 1], // Impossible Cliffs <-> Lalotai
    mustPlayDefIds: ['tm_mauis_hook', 'tm_crustacean_power_creation', 'tm_look_like_seafood', 'tm_powerless', 'tm_nice_and_shiny'],
    holdDefIds: ['tm_not_exactly_maui_time', 'tm_trapped', 'tm_tell_you_in_song'],
    discardableDefIds: ['tm_bait'],
    aggressiveDeckCycle: true,
    fateBias: 0.85,
    summaryEs: 'Excava el mazo de Destino con Crustáceo con el Poder de la Creación para sacar el Corazón de Te Fiti y reúne ambos tesoros en la Guarida.',
  },
  torta_evil_twin: {
    preferredLocs: [0, 3], // Laura's Room <-> Lair
    mustPlayDefIds: [
      'tet_robot_cake',
      'tet_strawberry_robot_cake',
      'tet_baby_robot_waffle',
      'tet_mass_production',
      'tet_force_field',
      'tet_its_a_trap',
    ],
    holdDefIds: ['tet_its_a_trap', 'tet_artificial_bridge', 'tet_no_one_will_notice'],
    discardableDefIds: ['tet_torta_bebe_cries'],
    aggressiveDeckCycle: true,
    fateBias: 0.75,
    summaryEs: 'Despliega Robots potenciados, usa Mass Production y Force Field para vencer 3 Héroes Dulces y reúne 3 Aliados Robot en Laura\'s Room.',
  },
};

export function getDifficultyProfile(diff: AiDifficulty): AiDifficultyProfile {
  return AI_DIFFICULTY_META[diff] ?? AI_DIFFICULTY_META.normal;
}

export function getWikiLocationBonus(
  player: PlayerState,
  locIdx: number,
  diff: AiDifficulty
): number {
  const strat = VILLAIN_WIKI_STRATEGIES[player.villainId];
  const prof = getDifficultyProfile(diff);
  if (!strat) return 0;

  let bonus = 0;
  if (strat.preferredLocs.includes(locIdx)) {
    bonus += 3.5;
  }
  const loc = player.locations[locIdx];
  if (loc) {
    const hasDiscard = loc.actions.some((a) => a.type === 'discard');
    const hasFate = loc.actions.some((a) => a.type === 'fate');
    const hasKeyInHand = player.hand.some((c) => strat.mustPlayDefIds.includes(c.defId));
    if (strat.aggressiveDeckCycle && !hasKeyInHand && hasDiscard) {
      bonus += 3.0 * prof.discardAggression;
    }
    if (hasFate) {
      bonus += 2.0 * strat.fateBias * prof.fateAggression;
    }
  }
  return bonus * prof.strategyWeight;
}

export function getWikiCardPlayBonus(
  player: PlayerState,
  card: CardInstance,
  diff: AiDifficulty
): number {
  const strat = VILLAIN_WIKI_STRATEGIES[player.villainId];
  const prof = getDifficultyProfile(diff);
  if (!strat) return 0;
  let bonus = 0;
  if (strat.mustPlayDefIds.includes(card.defId)) {
    bonus += 9;
  } else if (strat.discardableDefIds.includes(card.defId)) {
    bonus -= 2.5;
  }
  return bonus * prof.strategyWeight;
}

export function getWikiCardDiscardPriority(
  player: PlayerState,
  card: CardInstance,
  diff: AiDifficulty
): number {
  const strat = VILLAIN_WIKI_STRATEGIES[player.villainId];
  const prof = getDifficultyProfile(diff);
  if (!strat) return 0;
  let score = 0;
  if (strat.discardableDefIds.includes(card.defId)) score += 10;
  if (strat.mustPlayDefIds.includes(card.defId)) score -= 14;
  if (strat.holdDefIds.includes(card.defId)) score -= 8;
  return score * prof.strategyWeight;
}

export function shouldAiChooseSuboptimal(diff: AiDifficulty, seed: number): boolean {
  const chance = getDifficultyProfile(diff).suboptimalChance;
  if (chance <= 0) return false;
  const pseudo = ((Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  return pseudo < chance;
}
