export type VillainId =
  | 'prince_john'
  | 'maleficent'
  | 'captain_hook'
  | 'queen_of_hearts'
  | 'jafar'
  | 'ursula'
  | 'hades'
  | 'evil_queen'
  | 'dr_facilier'
  | 'ratigan'
  | 'scar'
  | 'yzma'
  | 'cruella'
  | 'mother_gothel'
  | 'pete'
  | 'madam_mim'
  | 'gaston'
  | 'horned_king'
  | 'lady_tremaine'
  | 'lotso'
  | 'syndrome'
  | 'oogie_boogie'
  | 'davy_jones'
  | 'ernesto_de_la_cruz'
  | 'king_candy'
  | 'prince_hans'
  | 'sanderson_sisters'
  | 'shere_khan'
  | 'tamatoa'
  | 'torta_evil_twin';

export type GameMode = 'ai' | 'local';
export type AiDifficulty = 'novice' | 'normal' | 'cunning' | 'master';

export interface PlayerSeatConfig {
  villainId: VillainId;
  isAi: boolean;
  name?: string;
}

export type ActionType =
  | 'gain_power'
  | 'play_card'
  | 'activate'
  | 'fate'
  | 'move_item_ally'
  | 'move_hero'
  | 'vanquish'
  | 'discard'
  | 'brew_poison';

export interface ActionSlot {
  id: string;
  type: ActionType;
  amount?: number; // For gain_power (+1, +2, +3)
  position: 'top' | 'bottom'; // Top slots get covered when a Hero is present!
}

export interface LocationDef {
  id: string;
  name: string;
  subtitle: string;
  initiallyLocked?: boolean;
  actions: ActionSlot[]; // 2 top + 2 bottom
}

export type VillainCardType =
  | 'ally'
  | 'titan'
  | 'item'
  | 'effect'
  | 'curse'
  | 'condition'
  | 'ingredient'
  | 'remote'
  | 'cheat';
export type FateCardType = 'hero' | 'effect' | 'item' | 'prince';

export interface VillainCardDef {
  defId: string;
  name: string;
  type: VillainCardType;
  cost: number;
  strength?: number; // For allies
  description: string;
  copies: number;
  activatable?: boolean;
  activateCost?: number;
  requiresLocation?: boolean; // Ally, Curse, location-bound Item
  attachToAlly?: boolean; // Weapon/equipment item
  variableCost?: boolean; // Cost = '?' (e.g. Jafar's Hypnotize = Hero's effective Strength)
  isDualAllyItem?: boolean; // Dr. Facilier Masked Spirits counts as both Ally and Item
  cannotEnterFortunePile?: boolean; // Dr. Facilier Talisman & The Cards Will Tell
  isMimTransformation?: boolean; // Madam Mim Transformation (adds Vanquish to location, targets specific Merlin)
  mimTargetMerlinDefIds?: string[]; // Merlin Transformation defIds this Mim Transformation can defeat
  effectKey?: string;
}

export interface FateCardDef {
  defId: string;
  name: string;
  type: FateCardType;
  strength?: number; // For heroes
  description: string;
  copies: number;
  isMerlinTransformation?: boolean; // Madam Mim: Merlin Transformation deck card
  merlinDefeatedByDefIds?: string[]; // Mim Transformation defIds that can defeat this Merlin in Vanquish
  effectKey?: string;
}

export interface CardInstance {
  uid: string;
  defId: string;
  name: string;
  type: VillainCardType;
  cost: number;
  strength?: number;
  strengthMod?: number;
  tempStrengthMod?: number; // Temporary end-of-turn Strength bonus (e.g. Aye, Aye, Sir!)
  description: string;
  activatable?: boolean;
  activateCost?: number;
  requiresLocation?: boolean;
  attachToAlly?: boolean;
  variableCost?: boolean;
  isDualAllyItem?: boolean;
  cannotEnterFortunePile?: boolean;
  isMimTransformation?: boolean;
  mimTargetMerlinDefIds?: string[];
  effectKey?: string;
  isWicket?: boolean; // Queen of Hearts Card Guard converted to Wicket!
  isHypnotizedHero?: boolean; // Jafar Hypnotize: Hero converted into an Ally under Jafar's control
  originalFateCard?: FateCardInstance; // Original Fate card returned to Fate discard if discarded
  trapped?: boolean; // Hades Titan trapped state (cannot move, vanquish, trigger abilities, or count for victory)
  trapArmed?: boolean; // Ratigan Marvelous Trap armed until start of next turn
  kronkPower?: number; // Yzma Kronk accumulated Power tokens (flips to Hero at >= 3)
  attachedItems?: CardInstance[];
}

export interface FateCardInstance {
  uid: string;
  defId: string;
  name: string;
  type: FateCardType;
  strength?: number;
  strengthMod?: number;
  tempStrengthMod?: number; // Temporary end-of-turn modifier (e.g. Hades Achilles' Heel -2)
  sizeState?: 'normal' | 'shrunk' | 'enlarged'; // Queen of Hearts Shrink (-2) / Enlarge (+2)
  storedPower?: number; // Power stolen and placed on Hero (Little John / Steal from the Rich)
  description: string;
  isMerlinTransformation?: boolean;
  merlinDefeatedByDefIds?: string[];
  effectKey?: string;
  attachedItems?: FateCardInstance[];
  stolenItems?: CardInstance[]; // Villain Items attached to Hero (Aladdin/Abu stolen items, King Triton's Trident)
  bindingContracts?: CardInstance[]; // Úrsula Binding Contracts attached to this Hero
  mortalityPotions?: CardInstance[]; // Hades Mortality Potion attached to this Hero
  frogForms?: CardInstance[]; // Dr. Facilier Frog Form (-2 Strength) attached to this Hero
  isKronkAsHero?: boolean; // Yzma Kronk flipped to Hero side when >= 3 Power on him
  originalVillainCard?: CardInstance; // Original Kronk Ally card returned to hand/discard
  kronkPower?: number; // Power tokens retained on Kronk while treated as a Hero
  trapped?: boolean; // Lady Tremaine: Trapped Token placed on this Hero (ignores ongoing ability)
  lotsoStrengthTokens?: number; // Lotso: permanent Strength reduction tokens (>= 0, removed by Bonnie's Toys / The Claw)
  zeroPointEnergies?: CardInstance[]; // Syndrome: Zero-Point Energy items attached to Hero (-2 Strength, cannot move)
  balooPowerTokens?: number; // Shere Khan: Baloo absorbs up to 3 Hero defeats as Power tokens
  hasLifePotion?: boolean; // Sanderson Sisters: Life Potion token attached to this Hero
  kcGlitches?: CardInstance[]; // King Candy: Glitch items attached to Vanellope
  kcRalphMedal?: CardInstance; // King Candy: Ralph's Hero Medal attached to Wreck-It Ralph
}

export type TreasureTokenId =
  | 'jacks_compass'
  | 'music_box'
  | 'the_heart'
  | 'the_key'
  | 'treasure_chest';

export interface TreasureTokenState {
  id: TreasureTokenId;
  name: string;
  description: string;
  state: 'supply' | 'on_hero_facedown' | 'on_hero_faceup' | 'collected';
  heroUid?: string;
}

export interface FireTokenState {
  id: string;
  locationIndex: number;
  actionId: string;
}

export interface FrozenRingState {
  locationIndex: number;
  actionId: string;
}

export interface VillainChoiceOption {
  id: string;
  label: string;
  sublabel?: string;
  badge?: string;
  disabled?: boolean;
}

export interface PuppyToken {
  id: string;
  value: 11 | 22;
  locationIndex: 0 | 1 | 2 | 3; // 0=Radcliffe House, 1=Countryside, 2=Milk Farm, 3=Hell Hall
  locationLabel: string; // 'RADCLIFFE HOUSE' | 'COUNTRYSIDE' | 'MILK FARM' | 'HELL HALL'
  revealed: boolean; // True once revealed by Spotted or returned face up to Supply
}

export type PeteGoalId =
  | 'rule_the_realm'
  | 'round_up'
  | 'win_big'
  | 'strike_it_rich'
  | 'power_play';

export interface PeteGoalToken {
  id: PeteGoalId;
  name: string;
  description: string;
  locationIndex: number; // 0..3 (or -1 if unused)
  completed: boolean;
  revealed: boolean; // Completed goals flip face up; Clarabelle/Outlawed can also reveal face down goals
}

export interface LocationState {
  id: string;
  name: string;
  subtitle: string;
  locked: boolean;
  actions: ActionSlot[];
  heroes: FateCardInstance[];
  allies: CardInstance[];
  items: CardInstance[];
  curses: CardInstance[];
  heroTempStrengthMod?: number; // Temporary end-of-turn modifier to Heroes here (e.g. Giant Hourglass -2)
  puppyTokens?: PuppyToken[]; // Cruella De Vil Puppy Tokens at this location
  peteGoal?: PeteGoalToken; // Pete Goal Token at this location
  obstacles?: number; // Gaston Obstacle Tokens on this location (0..2, starts at 2 per location = 8 total)
  fateItems?: FateCardInstance[]; // Location-bound Fate Items (e.g. Gaston's Maurice's Invention)
}

export interface VillainTheme {
  accent: string;
  accentBright: string;
  accentMuted: string;
  surfaceTint: string;
  borderGlow: string;
}

export interface VillainDef {
  id: VillainId;
  name: string;
  title: string;
  objectiveShort: string;
  objectiveDetail: string;
  strategyTips: string[];
  portraitUrl: string;
  startingPower: number;
  theme: VillainTheme;
  locations: LocationDef[];
  villainDeck: VillainCardDef[];
  fateDeck: FateCardDef[];
  merlinDeck?: FateCardDef[]; // Madam Mim's separate 7-card Merlin Transformation deck
  mauiDeck?: FateCardDef[]; // Tamatoa's separate 10-card Maui deck
}

export interface PlayerState {
  playerIndex: number;
  name: string;
  isAi: boolean;
  villainId: VillainId;
  power: number;
  currentLocation: number; // -1 before first move or 0..3
  locations: LocationState[];
  hand: CardInstance[];
  villainDeck: CardInstance[];
  villainDiscard: CardInstance[];
  fateDeck: FateCardInstance[];
  fateDiscard: FateCardInstance[];
  usedActionSlotIds: string[];
  // Villain-specific state flags
  peterPanDefeatedAtJollyRoger?: boolean;
  shotSucceeded?: boolean;
  extraActionsAvailable?: number;
  usedSirHissCoveredActionThisTurn?: boolean;
  usedSheriffPreMoveThisTurn?: boolean;
  usedRavenThisTurn?: boolean;
  vanishActiveForNextTurn?: boolean;
  canStayAtCurrentLocationThisTurn?: boolean;
  dragonFormFateBonusCount?: number;
  usedChariotThisTurn?: boolean;
  poison?: number;
  playedIngredients?: CardInstance[];
  mummyDustCount?: number;
  ignoreHeroCoverThisTurn?: boolean;
  snowWhiteDefeated?: boolean;
  fortunePile?: CardInstance[]; // Dr. Facilier's Fortune Pile
  usedCaneThisTurn?: boolean; // Dr. Facilier's Cane once-per-turn adjacent non-Fate action
  ratiganObjective?: 'superior_mind' | 'the_rat'; // Ratigan double-sided Objective Tile
  ratiganBasilDefeated?: boolean; // True once Basil is defeated while Objective is The Rat
  successionPile?: FateCardInstance[]; // Scar's Succession pile (need >= 15 Strength to win)
  yzmaFateDecks?: FateCardInstance[][]; // Yzma's 4 separate Fate decks (one per Realm location)
  yzmaBeautySleepActive?: boolean; // True when Beauty Sleep triggers before Yzma moves on next turn
  yzmaBeautySleepPlayedThisTurn?: boolean; // Locks turn after playing Beauty Sleep (first and only action)
  yzmaActionsTakenThisTurn?: number; // Tracks actions performed this turn (for Beauty Sleep rule)
  puppySupply?: PuppyToken[]; // Cruella De Vil Supply of unplaced Puppy Tokens (starts with 12 face-down)
  capturedPuppies?: PuppyToken[]; // Cruella De Vil captured Puppy Tokens (need >= 99 at start of turn)
  cruellaWhateverItTakesActive?: boolean; // Allows performing 1 Hero-covered action at current location this turn
  trust?: number; // Mother Gothel Trust counter (starts at 0, floored at 0, need >= 10 at start of turn)
  gothelPreventRapunzelMoveThisTurn?: boolean; // Mother Knows Best: do not move Rapunzel at end of turn
  powerSpentThisTurn?: number; // Pete: tracks power spent this turn (for Power Play goal)
  powerGainedThisTurn?: number; // Tracks total Power gained during the active player's turn (for Mischief etc.)
  peteGoals?: PeteGoalToken[]; // Pete: 4 active Goal Tokens placed at locations 0..3
  peteUnusedGoal?: PeteGoalToken; // Pete: 5th unused Goal Token
  peteTiredBlockedLocation?: number; // Pete: location blocked for next movement by Tired
  merlinDeck?: FateCardInstance[]; // Madam Mim: separate Merlin Transformation deck (starts with 6 after 1 placed at Dueling Ground)
  merlinDiscard?: FateCardInstance[]; // Madam Mim: defeated Merlin Transformations (7 total to win)
  actionsTakenThisTurn?: number; // Tracks total actions taken during the active player's turn (for Gaston's Beautiful As Me)
  cauldronState?: 'unclaimed' | 'cauldron' | 'power'; // Horned King: The Black Cauldron double-sided Relic tile
  usedPowerOfCauldronThisTurn?: boolean; // Horned King: once-per-turn replace Ancient Soldiers with Cauldron Born before moving
  buzzMode?: 'guardian' | 'demo'; // Lotso: double-sided Buzz Lightyear tile (Guardian vs Demo Mode Ally)
  buzzLocationIndex?: number; // Lotso: current location index (0..3) of Buzz Lightyear
  omnidroidStage?: 'vx8' | 'vx9_ready' | 'vx9' | 'v10_ready' | 'v10' | 'destroyed'; // Syndrome: Omnidroid progression stage
  omnidroidLocationIndex?: number; // Syndrome: current Omnidroid tile location (0..3)
  omnidroidSide?: 'villain' | 'hero'; // Syndrome: Villain (bottom Ally) vs Hero (top obstacle) side
  noCapesCards?: FateCardInstance[]; // Syndrome: ¡Sin Capas! cards attached to mover (discarded & skip next move)
  noCapesSkipMoveThisTurn?: boolean; // Syndrome: skip move phase this turn due to No Capes!
  handRevealedToAll?: boolean; // Syndrome: Infiltración keeps hand revealed until end of next turn
  oogieSandyClawsInPlay?: boolean; // Oogie Boogie: Sandy Claws Prisoner starts at Lair until 4 Impostors summon Jack
  oogieImpostorPile?: CardInstance[]; // Oogie Boogie: stack of successful Impostor Sandy Claws next to Sandy Claws
  oogieJackStrengthMod?: number; // Oogie Boogie: permanent Strength reductions on Jack Skellington from extra Impostors
  oogieHelloOogieCards?: FateCardInstance[]; // Oogie Boogie: Hello, Oogie! cards tucked under Oogie Boogie's mover (-2 next roll)
  // Shere Khan
  skFireTokens?: FireTokenState[]; // Up to 4 Fire tokens covering individual action slots
  usedKaasEyesThisTurn?: boolean; // Kaa's Eyes: once per turn use 1 hero-covered (not fire-covered) action at Kaa's location
  // Davy Jones
  djTreasures?: TreasureTokenState[]; // 5 unique Treasure tokens
  usedDutchmanRemoteThisTurn?: boolean; // The Flying Dutchman remote action used this turn
  // Tamatoa
  mauiDeck?: FateCardInstance[]; // Tamatoa: 10-card Maui deck
  mauiDiscard?: FateCardInstance[]; // Tamatoa: Maui discard pile
  tmNextTurnCostDiscount?: number; // Not So Tough: -1 cost on all cards next turn
  tmActiveCostDiscount?: number; // Applied discount active during current turn
  tmCanStayNextTurn?: boolean; // Sea Star Maui: don't have to move next turn
  tmCanStayThisTurn?: boolean; // Active flag during current turn
  // Prince Hans
  phBoardFrozen?: boolean; // Flipped to Frozen side once 16 rings placed on Normal side
  phFrozenRings?: FrozenRingState[]; // Active Frozen Rings on action slots
  phRemovedAnna?: boolean; // Anna defeated at fully frozen location
  phRemovedElsa?: boolean; // Elsa defeated at fully frozen location
  phAdjacentActionsThisTurn?: boolean; // So Desperate for Love: 1 uncovered action from each adjacent location
  phUsedAdjacentLocsThisTurn?: number[]; // Adjacent location indices used this turn
  // Ernesto de la Cruz
  edPhotoGrid?: boolean[]; // 6 photo cards (2x3): true = face up (Rivera), false = face down (Ernesto)
  // Sanderson Sisters
  ssCauldronActive?: boolean; // Witches' Cauldron placed once a Witch is played at Cottage
  ssRecipeStep?: number; // 0..5 completed recipe ingredients (5 = Life Potion ready)
  ssPowerSpentThisTurn?: number; // Tracks >= 5 Power spent in turn for Oil of Boil
  ssActivatesThisTurn?: number; // Tracks >= 3 Activate actions in turn for Thine Own Tongue
  ssDaylightSavingsActive?: boolean; // Daylight Savings blocking current recipe page
  ssWinifredDiscount?: number; // Winifred activation: -1 Effect cost this turn
  // King Candy
  kcTrackPos?: number; // 0..17 position on Sugar Rush Speedway figure-8 track
  kcRacerPos?: number | null; // null until first Glitch attached to Vanellope, then 0..17
  kcTurboTasticThisTurn?: boolean; // Turbo-Tastic: ignore covered actions this turn
  // Torta's Evil Twin
  tetSweetHeroesVanquished?: number; // Number of Sweet Heroes vanquished with Robot Allies (need 3 + 3 Robots in Laura's Room)
  tetCannotPlayAlliesNextTurn?: boolean; // Production Sabotage: blocks playing Allies on next turn
  tetCannotPlayAlliesThisTurn?: boolean; // Production Sabotage active during current turn
}

export type TurnPhase = 'move' | 'actions' | 'handoff';

export type PendingInteraction =
  | {
      type: 'play_card_select';
      slotId: string;
    }
  | {
      type: 'play_card_target';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'play_card_attach_ally';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'imprison_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'set_trap_move_ally';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'sheriff_premove';
    }
  | {
      type: 'raven_premove';
    }
  | {
      type: 'raven_choose_action';
      locationIndex: number;
    }
  | {
      type: 'dragon_form_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'malice_select_hero';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'tyranny_discard_three';
      playerIndex: number;
      selectedCardUids: string[];
      sourceLabel?: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'condition_prompt';
      playerIndex: number;
      cardUid: string;
      conditionKind:
        | 'greed'
        | 'cowardice'
        | 'judgment'
        | 'fury'
        | 'cunning'
        | 'obsession'
        | 'malice'
        | 'tyranny'
        | 'manipulation'
        | 'deception'
        | 'arrogance'
        | 'trickery'
        | 'ruthless'
        | 'rage'
        | 'vanity'
        | 'jealousy'
        | 'terror'
        | 'desperation'
        | 'devious'
        | 'extravagant'
        | 'pride'
        | 'injustice'
        | 'ferocity'
        | 'superiority'
        | 'cruel'
        | 'devilish'
        | 'egomania'
        | 'duplicity'
        | 'mischief'
        | 'outrage'
        | 'mim_as_big_as_house'
        | 'mim_sporting_chance'
        | 'beautiful_as_me'
        | 'only_moments_away'
        | 'lt_locked_up'
        | 'lt_and_one_more_thing'
        | 'lt_vicious_practical_jokes'
        | 'lotso_something_snapped'
        | 'lotso_smells_strawberries'
        | 'lotso_wheres_your_kid'
        | 'syn_bio_probe'
        | 'syn_15_years_later'
        | 'syn_not_a_sidekick'
        | 'syn_whos_super_now'
        | 'oogie_trick_or_treat'
        | 'oogie_santa_bring'
        | 'dj_ill_take_that_as_a_no'
        | 'dj_theyre_here'
        | 'dj_wyvern_speaks'
        | 'ed_amazing_fans'
        | 'ed_most_beloved_musician'
        | 'kc_out_of_order'
        | 'kc_most_powerful_virus'
        | 'ph_dont_feel'
        | 'ph_finish_sandwiches'
        | 'ss_just_a_bunch_of_hocus_pocus'
        | 'ss_were_young_well_younger'
        | 'sk_how_interesting'
        | 'sk_trust_in_me'
        | 'tm_fish_are_dumb'
        | 'tm_not_so_tough';
      fateActorPlayerIndex?: number;
      fateSlotId?: string;
      maxStrength?: number;
      cardsDiscardedCount?: number;
      playedCardCost?: number;
      powerGainedAmount?: number;
      endTurnAfterCondition?: boolean;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'cowardice_pick_ally';
      playerIndex: number;
      conditionCardUid: string;
      conditionKind?: 'cowardice' | 'cunning' | 'ruthless';
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'aye_aye_sir_select';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'give_them_a_scare_resolve';
      slotId: string;
      cardUid: string;
      topTwo: FateCardInstance[];
    }
  | {
      type: 'hook_reveal_hero_place';
      playerIndex: number;
      mode: 'worthy_opponent' | 'obsession';
      slotId?: string;
      cardUid: string;
      hero: FateCardInstance;
      discardedFates: FateCardInstance[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'mr_starkey_move_hero';
      locationIndex: number;
      allyName: string;
    }
  | {
      type: 'convert_guards_select';
      playerIndex: number;
      mode: 'by_order' | 'cheshire_defeat';
      slotId?: string;
      cardUid?: string;
      maxCount: number;
    }
  | {
      type: 'shrink_select_heroes';
      playerIndex: number;
      mode: 'makes_you_smaller' | 'fury';
      slotId?: string;
      cardUid: string;
      maxCount: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'off_with_head_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'hypnotize_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'snake_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'scrying_choose_type';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'necessary_sacrifice_select';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'sorcerous_power_move';
      slotId: string;
      cardUid: string;
      step: 'hero' | 'ally';
      movedHeroName?: string;
    }
  | {
      type: 'iago_activate_move';
      slotId: string;
      locationIndex: number;
      iagoUid: string;
    }
  | {
      type: 'gazeem_recover_item';
      playerIndex: number;
    }
  | {
      type: 'manipulation_recover_card';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'binding_contract_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'change_form_select_lock';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'grow_giant_select_action';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'opportunist_recover_card';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'whirlpool_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'poor_souls_move_heroes';
      slotId: string;
      cardUid: string;
      remainingHeroUids: string[];
    }
  | {
      type: 'flotsam_jetsam_move_hero';
      slotId: string;
      locationIndex: number;
      allyName: string;
    }
  | {
      type: 'crown_activate_fate';
      slotId: string;
      topTwo: FateCardInstance[];
    }
  | {
      type: 'mortality_potion_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'achilles_heel_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'get_ready_rumble_select';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'planets_align_select';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'chariot_select_move';
      chariotLocIdx: number;
      chariotUid: string;
    }
  | {
      type: 'chariot_select_action';
      locationIndex: number;
    }
  | {
      type: 'titan_pyros_untrap';
      playerIndex: number;
      locationIndex: number;
      pyrosUid: string;
    }
  | {
      type: 'titan_stratos_move_hero';
      playerIndex: number;
      locationIndex: number;
      stratosUid: string;
    }
  | {
      type: 'pain_move_hero';
      playerIndex: number;
      fromLocIdx: number;
      toLocIdx: number;
    }
  | {
      type: 'rage_move_hero';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'brew_poison_select';
      slotId: string;
      bashfulTax: number;
    }
  | {
      type: 'take_a_bite_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'black_magic_pick';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'thunderbolt_pick_ingredient';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'scream_of_fright_select';
      slotId: string;
      cardUid: string;
      isThunderbolt?: boolean;
    }
  | {
      type: 'black_of_night_select_action';
      slotId: string;
      cardUid: string;
      isThunderbolt?: boolean;
    }
  | {
      type: 'magic_tomes_pick';
      slotId: string;
      revealed: CardInstance[];
    }
  | {
      type: 'huntsman_move_select';
      slotId: string;
      fromLocIdx: number;
      huntsmanUid: string;
    }
  | {
      type: 'vanity_scry_cards';
      playerIndex: number;
      conditionCardUid: string;
      topThree: CardInstance[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'the_cards_will_tell_resolve';
      slotId: string;
      cardUid: string;
      revealed: CardInstance[];
      hasMaskedSpirits: boolean;
    }
  | {
      type: 'sleight_of_hand_pick';
      slotId?: string;
      cardUid?: string;
      revealed: CardInstance[];
      resumeFortune?: {
        slotId: string;
        sourceCardUid: string;
        remainingRevealed: CardInstance[];
      };
    }
  | {
      type: 'frog_form_attach';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'illusion_powder_clean';
      playerIndex: number;
      maxCount: number;
      selectedCardUids: string[];
      resumeEudora?: boolean;
    }
  | {
      type: 'shadow_man_escort';
      targetLocationIndex: number;
    }
  | {
      type: 'lawrence_move_prompt';
      playerIndex: number;
      targetLocationIndex: number;
      heroName: string;
      followUp?: PendingInteraction | null;
    }
  | {
      type: 'voodoo_dolls_move_hero';
      playerIndex: number;
      delta: -1 | 1;
    }
  | {
      type: 'cane_select_action';
      locationIndex: number;
    }
  | {
      type: 'terror_recover_card';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'desperation_pick_fortune';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'louis_fortune_pick';
      facilierPlayerIndex: number;
      opponentIndex?: number;
    }
  | {
      type: 'eudora_choose_opponent';
      facilierPlayerIndex: number;
    }
  | {
      type: 'facilier_scry_fortune';
      actorPlayerIndex: number;
      targetPlayerIndex: number;
      sourceName: string;
      revealed: CardInstance[];
      resumeSleepy?: {
        slotId: string;
        targetPlayerIndex: number;
        actorPlayerIndex: number;
        remainingCard: FateCardInstance;
      };
    }
  | {
      type: 'gears_discount_select';
      slotId: string;
      cardUid: string;
      targetLocationIndex: number;
      baseEffectiveCost: number;
      availableGearUids: string[];
      selectedGearUids: string[];
    }
  | {
      type: 'capture_select_hero';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'greatest_criminal_mind_choice';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'felicia_play_penalty';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'ruffians_bonus_action';
      locationIndex: number;
    }
  | {
      type: 'airship_activate_select';
      slotId: string;
      fromLocIdx: number;
      airshipUid: string;
    }
  | {
      type: 'fidgets_list_result';
      slotId: string;
      revealed: CardInstance[];
      foundItem?: CardInstance;
    }
  | {
      type: 'extravagant_pick_item';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'olivia_defeated_choose_opponent';
      ratiganPlayerIndex: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'basil_discard_item';
      actorPlayerIndex: number;
      ratiganPlayerIndex: number;
      locationIndex: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'shenzi_free_hyena';
      slotId: string;
      cardUid: string;
      selectedCardUid?: string;
    }
  | {
      type: 'stampede_move_hero';
      slotId: string;
      locationIndex: number;
      heroUid?: string;
    }
  | {
      type: 'feeding_frenzy_select';
      slotId: string;
      cardUid: string;
      targetLocationIndex?: number;
      selectedHyenaUids: string[];
    }
  | {
      type: 'be_prepared_pick';
      slotId: string;
      cardUid: string;
      selectedCardUids: string[];
    }
  | {
      type: 'stick_with_me_choose';
      slotId: string;
      cardUid: string;
      locationIndex?: number;
    }
  | {
      type: 'whisper_pick';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'long_live_king_pick';
      slotId: string;
      cardUid: string;
      revealed: FateCardInstance[];
    }
  | {
      type: 'injustice_scry';
      playerIndex: number;
      fateActorPlayerIndex: number;
      fateSlotId: string;
      topTwo: FateCardInstance[];
      decisions: Record<string, 'keep' | 'discard'>;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'fate_select_target';
      slotId: string;
    }
  | {
      type: 'fate_choose';
      slotId: string;
      targetPlayerIndex: number;
      actorPlayerIndex?: number;
      revealedCards: FateCardInstance[];
      selectedCardUid?: string;
      isAuroraBonus?: boolean;
      isDeceptionCondition?: boolean;
      conditionSourceName?: string;
      sleepyCanPlayBoth?: boolean;
      sleepySecondCardPending?: boolean;
      yzmaFateDeckIndex?: number; // Which of Yzma's 4 Fate decks (0..3) was revealed
      gastonRosePhase?: 'play_other' | 'pick_two'; // Gaston: The Rose chained Fate resolution
      hkGurgisSecondPending?: boolean; // Horned King: Gurgi's Happy Day queues 2nd Fate card after 1st resolves
      hkGurgisIsFollowUp?: boolean; // Horned King: marks chained Fate cards drawn by Gurgi's Happy Day
      ltViciousJokesActive?: boolean; // Lady Tremaine: Vicious Practical Jokes lets LT pick which card is played & where
      syndromeTeamworkPending?: FateCardInstance; // Syndrome: 2nd revealed Fate card chained after Teamwork resolves
      syndromeTeamworkIsSecond?: boolean; // Syndrome: marks chained 2nd card drawn with Teamwork
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'yzma_pick_fate_deck';
      mode: 'fate' | 'after_them' | 'eavesdrop' | 'smash_hammer' | 'superiority';
      slotId?: string;
      cardUid?: string;
      targetPlayerIndex?: number;
      actorPlayerIndex?: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'yzma_eavesdrop_view';
      slotId: string;
      cardUid: string;
      deckIndex: number;
      cards: FateCardInstance[];
    }
  | {
      type: 'yzma_after_them_result';
      deckIndex: number;
      playedHeroes: FateCardInstance[];
      wrongLeversTriggered: number;
      returnedCount: number;
    }
  | {
      type: 'yzma_smash_result';
      deckIndex: number;
      discardedCards: FateCardInstance[];
      wrongLeversTriggered: number;
      kuzcoReshuffled: boolean;
    }
  | {
      type: 'yzma_cruel_irony_pick';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'yzma_finish_job_move';
      slotId: string;
      cardUid: string;
      sourceLocationIndex?: number;
      allyUid?: string;
    }
  | {
      type: 'yzma_beauty_sleep_bonus';
      didGainPower: boolean;
      didDrawCards: boolean;
      didMoveHero: boolean;
    }
  | {
      type: 'yzma_ferocity_defeat';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'cruella_capture_puppy';
      slotId: string;
      source: 'bought' | 'jasper' | 'horace';
      locationIndex: number;
      maxCount: number;
      capturedCount: number;
      cardUid?: string;
    }
  | {
      type: 'cruella_spotted_reveal';
      slotId: string;
      cardUid: string;
      revealedIds: string[];
      maxCount: number;
    }
  | {
      type: 'cruella_add_puppy_supply';
      slotId?: string;
      source: 'here_puppies' | 'flashlight' | 'horace' | 'cruel';
      cardUid?: string;
      playerIndex?: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'cruella_horace_choice';
      slotId: string;
      locationIndex: number;
      horaceUid: string;
    }
  | {
      type: 'cruella_roadster_move_puppies';
      slotId: string;
      fromLocIdx: number;
      toLocIdx: number;
      selectedIds: string[];
      maxCount: number;
    }
  | {
      type: 'cruella_telephone_pick';
      slotId: string;
      locationIndex: number;
      telephoneUid: string;
      selectedAllyUid?: string;
    }
  | {
      type: 'cruella_you_idiots_choice';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'cruella_that_devil_woman';
      slotId: string;
      cardUid: string;
      heroUid?: string;
      fromLocIdx?: number;
    }
  | {
      type: 'cruella_devil_take_it';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'cruella_whatever_it_takes';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'cruella_devilish_defeat';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'cruella_activate_select';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'gothel_royal_guard_move';
      slotId: string;
      fromLocIdx: number;
      toLocIdx: number;
      guardUid: string;
    }
  | {
      type: 'gothel_stabbington_rapunzel';
      slotId: string;
      allyName: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'gothel_crown_choice';
      playerIndex: number;
      locationIndex: number;
      crownUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'gothel_recover_discard';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'gothel_let_down_hair';
      slotId: string;
      cardUid: string;
      currentRapunzelLocIdx: number;
    }
  | {
      type: 'gothel_duplicity_defeat';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'vanquish_select';
      slotId: string;
      locationIndex?: number;
      heroUid?: string;
      selectedAllyUids: string[];
      keepAllies?: boolean;
      fromCardUid?: string;
      gothelRevengeBonus?: boolean;
      requiredAllyUid?: string;
      isOptionalBonus?: boolean;
      oogieWhatHaveWeHere?: boolean;
      oogieChosenRoll?: boolean;
    }
  | {
      type: 'move_ally_item';
      slotId: string;
      sourceLocationIndex?: number;
      cardUid?: string;
    }
  | {
      type: 'move_hero';
      slotId: string;
      sourceLocationIndex?: number;
      heroUid?: string;
    }
  | {
      type: 'activate_select';
      slotId: string;
    }
  | {
      type: 'discard_select';
      slotId: string;
      selectedCardUids: string[];
    }
  | {
      type: 'take_the_shot_result';
      revealed: CardInstance[];
      totalCost: number;
      totalWicketStrength: number;
      succeeded: boolean;
    }
  | {
      type: 'pete_bandit_extra';
      slotId: string;
      locationIndex: number;
      banditHandUid: string;
      cost: number;
    }
  | {
      type: 'pete_horse_move';
      slotId: string;
      horseUid: string;
      fromLocIdx: number;
    }
  | {
      type: 'pete_parrot_recover';
      slotId: string;
      parrotUid: string;
    }
  | {
      type: 'pete_sneaky_pete_scry';
      slotId: string;
      cardUid: string;
      topThree: CardInstance[];
      discardUids: string[];
    }
  | {
      type: 'pete_air_strike_select';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'pete_cricket_move';
      slotId: string;
      cricketUid: string;
      locationIndex: number;
    }
  | {
      type: 'pete_mischief_recover';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'pete_outrage_move';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'mim_not_cheating_order';
      slotId: string;
      cardUid: string;
      topTwo: FateCardInstance[];
    }
  | {
      type: 'mim_battle_wits_discard';
      slotId: string;
      cardUid: string;
      selectedCardUids: string[];
      requiredCount: number;
    }
  | {
      type: 'mim_make_rules_pick';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'mim_sporting_chance_recover';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'gaston_remove_obstacles';
      playerIndex: number;
      slotId?: string;
      remaining: number;
      singleLocation: boolean;
      lockedLocationIndex?: number;
      sourceLabel: string;
      bannerNote?: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'gaston_replace_obstacles';
      playerIndex: number;
      slotId?: string;
      remaining: number;
      sourceLabel: string;
      gainPowerAfter?: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'gaston_swoon_choice';
      slotId: string;
      cardUid: string;
      selectedLocIdx?: number;
    }
  | {
      type: 'gaston_intimidating_result';
      slotId: string;
      revealed: CardInstance[];
      foundAlly?: CardInstance;
    }
  | {
      type: 'gaston_hunters_instinct';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'gaston_beast_push_allies';
      actorPlayerIndex: number;
      gastonPlayerIndex: number;
      beastLocIdx: number;
      allyUids: string[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'hk_cauldron_start_discard';
      playerIndex: number;
    }
  | {
      type: 'hk_power_of_cauldron_premove';
    }
  | {
      type: 'hk_show_me_cauldron_choice';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'hk_bargain_choice';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'hk_pig_keeper_choice';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'hk_only_moments_away_item';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'hk_witches_choice';
      playerIndex: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'hk_witches_discard';
      playerIndex: number;
      selectedCardUids: string[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'hk_gurgis_happy_day';
      actorPlayerIndex: number;
      targetPlayerIndex: number;
      slotId: string;
      remaining: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'hk_reunited_pick';
      actorPlayerIndex: number;
      targetPlayerIndex: number;
      slotId: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'hk_doli_move_heroes';
      actorPlayerIndex: number;
      targetPlayerIndex: number;
      remainingHeroUids: string[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'lt_trap_hero_select';
      playerIndex: number;
      slotId?: string;
      cardUid?: string;
      lockedLocationIndex?: number;
      sourceLabel: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'lt_key_activate_select';
      slotId: string;
      keyUid: string;
    }
  | {
      type: 'lt_invitation_peek';
      slotId: string;
      topTwo: FateCardInstance[];
    }
  | {
      type: 'lt_cane_remove_slipper';
      slotId: string;
    }
  | {
      type: 'lt_thief_pick';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'lt_never_go_back_order';
      slotId: string;
      cardUid: string;
      topCards: FateCardInstance[];
    }
  | {
      type: 'lt_still_a_chance';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'lt_and_one_more_discard';
      playerIndex: number;
      conditionCardUid: string;
      selectedCardUids: string[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'lt_jaq_discard_item';
      actorPlayerIndex: number;
      ltPlayerIndex: number;
      locationIndex: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'lt_vicious_jokes_pick';
      actorPlayerIndex: number;
      ltPlayerIndex: number;
      slotId: string;
      revealedCards: FateCardInstance[];
      selectedCardUid?: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'lotso_bookworm_play';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'lotso_patrolling_pick';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'lotso_not_age_appropriate_pick';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'lotso_original_factory_dest';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'lotso_big_baby_place';
      slotId: string;
      hero: FateCardInstance;
      discardedFates: FateCardInstance[];
    }
  | {
      type: 'lotso_stretch_move';
      slotId: string;
      sourceLocationIndex: number;
      selectedKind?: 'hero' | 'buzz';
      selectedHeroUid?: string;
    }
  | {
      type: 'lotso_wheres_your_kid_pick';
      playerIndex: number;
      conditionCardUid: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'syn_zero_point_attach';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'syn_containment_pick';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'syn_ident_please';
      slotId: string;
      cardUid: string;
      selectedKind?: 'ally' | 'omnidroid';
      selectedCardUid?: string;
      selectedFromLocIdx?: number;
    }
  | {
      type: 'syn_mirage_place';
      slotId: string;
      cardUid: string;
      hero: FateCardInstance;
      discardedFates: FateCardInstance[];
    }
  | {
      type: 'syn_monologuing_discard';
      playerIndex: number;
      selectedCardUids: string[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'syn_bio_probe_defeat';
      playerIndex: number;
      conditionCardUid: string;
      maxStrength: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'syn_15_years_place';
      playerIndex: number;
      conditionCardUid: string;
      hero: FateCardInstance;
      discardedFates: FateCardInstance[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'syn_teamwork_order';
      actorPlayerIndex: number;
      targetPlayerIndex: number;
      slotId: string;
      cards: FateCardInstance[];
    }
  | {
      type: 'oogie_dice_roll';
      playerIndex: number;
      source: 'impostor' | 'making_christmastime' | 'what_have_we_here' | 'trick_or_treat';
      dice: [number, number];
      barrelBonus: number;
      helloPenalty: number;
      threshold: number;
      chosenResultAllowed: boolean;
      cardUid?: string;
      slotId?: string;
      whatHaveWeHereData?: {
        locationIndex: number;
        allyUids: string[];
      };
      trickOrTreatGainAmount?: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'oogie_making_christmastime_action';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'oogie_bagged_him_pick';
      slotId: string;
      cardUid: string;
    }
  | {
      type: 'oogie_bats_recover';
      playerIndex?: number;
      slotId?: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'oogie_bathtub_activate';
      slotId: string;
      fromLocIdx: number;
      bathtubUid: string;
      selectedDestIdx?: number;
      selectedAllyUids: string[];
    }
  | {
      type: 'oogie_trick_or_treat_steal';
      playerIndex: number;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'oogie_santa_discard';
      playerIndex: number;
      cardUid: string;
      selectedCardUids: string[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'oogie_mayor_place_hero';
      playerIndex: number;
      hero: FateCardInstance;
      discardedFates: FateCardInstance[];
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'oogie_set_things_right';
      actorPlayerIndex: number;
      targetPlayerIndex: number;
      slotId: string;
      resumePending?: PendingInteraction | null;
    }
  | {
      type: 'villain_choice';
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
    };

export interface FateChoiceExtras {
  targetHeroUid?: string;
  targetAllyUid?: string;
  targetWicketUids?: string[];
  reviveHeroUid?: string;
  targetItemRef?: {
    locIdx: number;
    itemUid: string;
    attachedToAllyUid?: string;
  };
  moveVillainToLocIdx?: number;
  discardAllies?: boolean;
  discardDreamlessSleep?: boolean;
  kingHubertMoves?: Array<{ fromLocIdx: number; allyUid: string }>;
  targetCurseUid?: string;
  skipStealItem?: boolean;
  lockTargetLocIdx?: 0 | 3;
  shuffleVillainDiscard?: boolean;
  scuttleFateItemUid?: string;
  sebastianContractRef?: {
    fromLocIdx: number;
    fromHeroUid: string;
    contractUid: string;
  };
  ericMoveHero?: {
    fromLocIdx: number;
    heroUid: string;
    toLocIdx: number;
  };
  arielMoveItem?: {
    fromLocIdx: number;
    itemUid: string;
  };
  heraTrapTitanUid?: string;
  pegasusMoveTitan?: {
    titanUid: string;
    toLocIdx: number;
  };
  megaraMoveHero?: {
    heroUid: string;
    toLocIdx: number;
  };
  hermesMoveZeusTo?: number;
  gospelTruthTarget?: {
    locIdx: number;
    cardUid: string;
    cardKind: 'ally' | 'item';
    attachedToAllyUid?: string;
    hostHeroUid?: string;
  };
  goDistanceChoice?:
    | {
        mode: 'titan';
        fromLocIdx: number;
        titanUid: string;
        toLocIdx: number;
      }
    | {
        mode: 'hero';
        fromLocIdx: number;
        heroUid: string;
        toLocIdx: number;
      };
  sneezyDiscardItemUid?: string;
  woodlandDiscardCardUid?: string;
  lovesFirstKissHeroUid?: string;
  naveenMoves?: Array<{ fromLocIdx: number; heroUid: string; toLocIdx: number }>;
  bigDaddyFortuneUid?: string;
  jujuItemRef?: {
    locIdx: number;
    itemUid: string;
    sourceKind: 'item' | 'dual_ally' | 'frog_form';
    hostHeroUid?: string;
  };
  eveningStarAllyRef?: {
    locIdx: number;
    allyUid: string;
  };
  basilDiscardItemRef?: {
    locIdx: number;
    itemUid: string;
    attachedToAllyUid?: string;
  };
  callForHelpToLocIdx?: number;
  sabotageItemRef?: {
    locIdx: number;
    itemUid: string;
    attachedToAllyUid?: string;
  };
  tobyMoveHero?: {
    fromLocIdx: number;
    heroUid: string;
    toLocIdx: number;
  };
  makeshiftBalloon?: {
    heroUid: string;
    toLocIdx?: number;
  };
  sarabiHyenaUid?: string;
  nalaMoveHero?: {
    fromLocIdx: number;
    heroUid: string;
    toLocIdx: number;
  };
  rafikisStickHeroUid?: string;
  prophecyHeroUid?: string;
  hakunaMatata?:
    | {
        mode: 'revive';
        heroUid: string;
      }
    | {
        mode: 'move';
        fromLocIdx: number;
        heroUid: string;
        toLocIdx: number;
      };
  yzmaOnTheRunHeroRef?: {
    locIdx: number;
    heroUid: string;
  };
  yzmaBewareGroove?: {
    heroUid: string;
    deckIndices: number[];
  };
  yzmaPachaDeckIndices?: number[];
  yzmaPeasantShuffle?: {
    heroUid: string;
    deckIndex: number;
  };
  cruellaFlewCoopTokenId?: string;
  cruellaLabradors?: {
    locIdx: number;
    tokenIds: string[];
  };
  cruellaCaptainMove?: {
    fromLocIdx: number;
    allyUid: string;
    toLocIdx: number;
  };
  cruellaColonelMove?: {
    fromLocIdx: number;
    heroUid: string;
    toLocIdx: number;
  };
  cruellaRecklessItemRef?: {
    locIdx: number;
    itemUid: string;
    attachedToAllyUid?: string;
  };
  cruellaTwilightHeroUid?: string;
  cruellaTibbsMoves?: Array<{
    fromLocIdx: number;
    tokenId: string;
  }>;
  cruellaPerditaTokenId?: string;
  gothelAgingTarget?: {
    locIdx: number;
    cardUid: string;
    cardKind: 'ally' | 'item';
    attachedToAllyUid?: string;
  };
  gothelMaximusMove?: {
    allyUid: string;
    toLocIdx: number;
  };
  gothelShortyMoveLocIdx?: number;
  fryingPanHeroUid?: string;
  peteGoofyMoves?: Array<{ allyUid: string; toLocIdx: number }>;
  petePlutoDiscardItemUid?: string;
  peteHideMoveHero?: {
    heroUid: string;
    toLocIdx: number;
  };
  peteKnockedSillyAllyRef?: {
    locIdx: number;
    allyUid: string;
  };
  peteOutlawed?: {
    locIdx: number;
    discardCardUid?: string;
  };
  peteTiredLocIdx?: number;
  mimKnowledgeMove?: {
    fromLocIdx: number;
    heroUid: string;
    toLocIdx: number;
  };
  mimArchimedesTarget?: {
    locIdx: number;
    heroUid: string;
  };
  mimGermTarget?: {
    locIdx: number;
    allyUid: string;
  };
  gastonBeastMoves?: Array<{ allyUid: string; toLocIdx: number }>;
  gastonLumiereMove?: { fromLocIdx: number; heroUid: string; toLocIdx: number };
  gastonMrsPottsMoves?: Array<{
    kind: 'hero' | 'fate_item';
    fromLocIdx: number;
    cardUid: string;
    toLocIdx: number;
  }>;
  gastonReplaceLocations?: number[];
  ltSweetNightingale?: {
    fromLocIdx: number;
    allyUid: string;
    toLocIdx: number;
  };
  ltBibbidiTarget?: {
    fromLocIdx: number;
    heroUid: string;
    toLocIdx: number;
  };
  ltJaqDiscardItemRef?: {
    locIdx: number;
    itemUid: string;
    attachedToAllyUid?: string;
  };
  lotsoBonniesToys?: {
    locIdx: number;
    heroUid: string;
  };
  lotsoOneWayOut?: {
    heroUid: string;
    toLocIdx: number;
  };
  lotsoTheClaw?: {
    locIdx: number;
    heroUid: string;
  };
  lotsoJessieDiscardAllyRef?: {
    locIdx: number;
    allyUid: string;
  };
  lotsoWasSpecialAllyRef?: {
    locIdx: number;
    allyUid: string;
  };
  lotsoWoodyMoves?: Array<{
    heroUid: string;
    toLocIdx: number;
  }>;
  synElastigirlAllyUid?: string;
  synDashMoveHeroRef?: {
    fromLocIdx: number;
    heroUid: string;
  };
  oogieDistraction?: {
    fromLocIdx: number;
    heroUid: string;
    toLocIdx: number;
    discardCardRef?: {
      cardKind: 'ally' | 'item';
      cardUid: string;
    };
  };
  oogieSetThingsRightCardUid?: string;
}

export interface LogEntry {
  id: string;
  turn: number;
  actorName: string;
  villainId: VillainId;
  message: string;
  kind: 'move' | 'power' | 'card' | 'fate' | 'vanquish' | 'victory' | 'system';
}

export interface GameState {
  status: 'playing' | 'gameover';
  mode: GameMode;
  difficulty: AiDifficulty;
  turnNumber: number;
  activePlayerIndex: number;
  phase: TurnPhase;
  players: PlayerState[];
  pending: PendingInteraction | null;
  winnerIndex: number | null;
  victoryReason: string | null;
  log: LogEntry[];
  rngSeed: number;
  nextUid: number;
  declinedConditionUidsThisTurn?: string[];
  /** Official 5-6 player Fate Token: player currently protected from Fate until another player is Fated */
  fateTokenHolderIndex?: number | null;
  // Stats tracked for end-of-game summary
  stats: {
    cardsPlayed: number[];
    heroesVanquished: number[];
    fatesDealt: number[];
    powerGained: number[];
  };
}

export interface ObjectiveProgress {
  current: number;
  target: number;
  label: string;
  readyToWin: boolean;
}
