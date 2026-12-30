import { useCallback, useEffect, useRef, useState } from 'react';
import { computeNextAiStep, isAiPendingActor, isWaitingForHumanPending } from './game/ai';
import {
  cancelPendingInteraction,
  canMoveAllyCard,
  canMoveHeroCard,
  canPlayCard,
  canTargetHeroForVanquish,
  confirmLocalHandoff,
  createGame,
  endTurn,
  getActivatableCards,
  getEffectiveCardCost,
  getEligibleAlliesForHero,
  canNewVillainPlayCardAtLocation,
  getHeroEffectiveStrength,
  getLocationActionStates,
  getNewVillainVanquishBonus,
  hasAliceBlockingMove,
  hasArielBlockingMove,
  hasDodoAtLocation,
  isLocationBlockedForCurse,
  moveVillain,
  openCaneAction,
  openChariotMove,
  openRavenPreMove,
  openSheriffPreMove,
  payToRemoveCleverDisguise,
  resolveAchillesHeel,
  resolveActivateCard,
  resolveAttachItemToAlly,
  resolveAyeAyeSir,
  resolveBindingContract,
  resolveBlackMagic,
  resolveBlackOfNightAction,
  resolveBrewPoison,
  resolveCaneAction,
  resolveChangeForm,
  resolveChariotAction,
  resolveChariotMove,
  resolveConditionPrompt,
  resolveConvertGuards,
  resolveCowardiceAlly,
  resolveCrownActivateFate,
  resolveDesperationPick,
  resolveDiscardCards,
  resolveDragonForm,
  resolveEudoraOpponentSelect,
  resolveFacilierScryFortune,
  resolveFateChoice,
  resolveFateTargetSelection,
  resolveFlotsamJetsamMove,
  resolveFrogFormAttach,
  resolveGazeemRecoverItem,
  resolveGetReadyRumble,
  resolveGiveThemAScare,
  resolveGrowGiantAction,
  resolveHookRevealHero,
  resolveHuntsmanMove,
  resolveHypnotizeHero,
  resolveIagoActivate,
  resolveIllusionPowderClean,
  resolveImprisonHero,
  resolveLawrenceMove,
  resolveLouisFortunePick,
  resolveLouisOpponentSelect,
  resolveMagicTomesPick,
  resolveMaliceDefeatHero,
  resolveManipulationRecover,
  resolveMortalityPotion,
  resolveMoveAllyOrItem,
  resolveMoveHero,
  resolveMrStarkeyMoveHero,
  resolveNecessarySacrifice,
  resolveOffWithHead,
  resolveOpportunistRecover,
  resolvePainMoveHero,
  resolvePlanetsAlign,
  resolvePlayCard,
  resolvePoorUnfortunateSoulsStep,
  resolvePyrosUntrap,
  resolveRageMoveHero,
  resolveRavenAction,
  resolveRavenMove,
  resolveScreamOfFright,
  resolveScrying,
  resolveSetTrapMove,
  resolveShadowManEscort,
  resolveSheriffPreMove,
  resolveShrinkHeroes,
  resolveSleightOfHandPick,
  resolveSnakeAmI,
  resolveSorcerousPowerStep,
  resolveStratosMoveHero,
  resolveTakeABite,
  resolveTerrorRecover,
  resolveTheCardsWillTellStep,
  resolveThunderbolt,
  resolveTyrannyDiscardThree,
  resolveVanityScry,
  resolveVanquish,
  resolveVoodooDollsMoveHero,
  dismissFidgetsListResult,
  resolveAirshipActivate,
  resolveBasilDiscardItem,
  resolveCaptureHero,
  resolveExtravagantPickItem,
  resolveFeliciaPenalty,
  resolveGearsDiscount,
  resolveGreatestCriminalMind,
  resolveOliviaOpponentSelect,
  resolveRuffiansBonusAction,
  resolveBePreparedPick,
  resolveFeedingFrenzy,
  resolveInjusticeScry,
  resolveLongLiveTheKingPick,
  resolveShenziFreeHyena,
  resolveStampedeMoveHero,
  resolveStickWithMeChoose,
  resolveWhisperPick,
  resolveWhirlpool,
  selectCardToPlay,
  skipChariotAction,
  skipRavenAction,
  skipRuffiansBonusAction,
  skipSleepySecondFate,
  triggerActionSlot,
  dismissYzmaAfterThemResult,
  dismissYzmaEavesdrop,
  dismissYzmaSmashResult,
  resolveYzmaBeautySleepChoice,
  resolveYzmaCruelIronyPick,
  resolveYzmaFerocityDefeat,
  resolveYzmaFinishJobMove,
  resolveYzmaPickFateDeck,
  resolveCruellaAddPuppySupply,
  resolveCruellaCapturePuppy,
  resolveCruellaDevilishDefeat,
  resolveCruellaDevilTakeIt,
  resolveCruellaGetJobDoneActivate,
  resolveCruellaHoraceChoice,
  resolveCruellaRoadsterMovePuppies,
  resolveCruellaSpottedReveal,
  resolveCruellaTelephonePick,
  resolveCruellaThatDevilWoman,
  resolveCruellaYouIdiots,
  resolveGothelCrownChoice,
  resolveGothelDuplicityDefeat,
  resolveGothelLetDownHair,
  resolveGothelRecoverDiscard,
  resolveGothelRoyalGuardMove,
  resolveGothelStabbingtonRapunzel,
  resolvePeteBanditExtra,
  resolvePeteHorseMove,
  resolvePeteParrotRecover,
  resolvePeteSneakyPeteScry,
  resolvePeteAirStrikeSelect,
  resolvePeteCricketMove,
  resolvePeteMischiefRecover,
  resolvePeteOutrageMove,
  resolveMimNotCheatingOrder,
  toggleMimBattleWitsDiscardCard,
  confirmMimBattleWitsDiscard,
  resolveMimMakeRulesDefeat,
  resolveMimSportingChance,
  resolveGastonRemoveObstacle,
  resolveGastonReplaceObstacle,
  resolveGastonSwoon,
  resolveGastonIntimidatingAck,
  resolveGastonHuntersInstinct,
  resolveGastonBeastPushAllies,
  resolveHkCauldronStartDiscard,
  resolveHkPowerOfCauldronPremove,
  resolveHkShowMeCauldron,
  resolveHkBargain,
  resolveHkPigKeeper,
  resolveHkOnlyMomentsItem,
  resolveHkWitchesChoice,
  resolveHkGurgisHappyDayStep,
  resolveHkReunitedPick,
  resolveHkDoliMoveHero,
  resolveLtTrapHeroSelect,
  resolveLtKeyActivate,
  resolveLtInvitationPeek,
  resolveLtCaneRemoveSlipper,
  resolveLtThiefPick,
  resolveLtNeverGoBackOrder,
  resolveLtStillAChanceChoice,
  resolveLtAndOneMoreDiscard,
  resolveLtJaqDiscardItem,
  resolveLtViciousJokesPick,
  resolveLotsoBookworm,
  resolveLotsoPatrollingPick,
  resolveLotsoNotAgeAppropriate,
  resolveLotsoOriginalFactoryDest,
  resolveLotsoBigBabyPlace,
  resolveLotsoStretchMove,
  resolveLotsoWheresYourKidPick,
  upgradeSyndromeOmnidroid,
  resolveSyndromeZeroPointAttach,
  resolveSyndromeContainmentUnit,
  resolveSyndromeIdentificationPlease,
  resolveSyndromeMonologuingDiscard,
  resolveSyndromeBioProbeDefeat,
  resolveSyndrome15YearsPlace,
  resolveSyndromeTeamworkOrder,
  resolveOogieDiceReroll,
  resolveOogieDiceSetResult,
  resolveOogieDiceConfirm,
  resolveOogieMakingChristmastimeAction,
  resolveOogieBaggedHimPick,
  resolveOogieBatsRecover,
  resolveOogieBathtubActivate,
  resolveOogieTrickOrTreatSteal,
  resolveOogieSantaDiscard,
  resolveOogieMayorPlaceHero,
  resolveOogieSetThingsRight,
  resolveNewVillainChoice,
} from './game/engine';
import type {
  AiDifficulty,
  CardInstance,
  FateCardInstance,
  GameMode,
  GameState,
  PlayerSeatConfig,
  VillainId,
} from './game/types';
import { ASSETS, VILLAIN_LIST } from './game/villains';
import {
  normalizeRoomCode,
  OnlineRoomController,
  type OnlineLobbySnapshot,
} from './game/multiplayer';
import { sound } from './utils/sound';
import { TitleScreen } from './components/TitleScreen';
import { OnlineLobbyModal } from './components/OnlineLobbyModal';
import { GameHud } from './components/GameHud';
import { OpponentRealmsStrip } from './components/OpponentRealmsStrip';
import { RealmBoard, type BoardSelectionConfig } from './components/RealmBoard';
import { HandDock } from './components/HandDock';
import { InteractionModal } from './components/InteractionModal';
import {
  CardInspectModal,
  DeckGalleryModal,
  GameOverModal,
  LocalHandoffModal,
  OpponentFateRevealModal,
  PauseModal,
  RulesGuideModal,
} from './components/SystemModals';
import type { InspectedCardPayload } from './components/GameCard';

type ShellState = 'title' | 'playing' | 'paused' | 'gameover';

const DEFAULT_SEATS: PlayerSeatConfig[] = [
  { villainId: 'prince_john', isAi: false },
  { villainId: 'maleficent', isAi: true },
];

const MAX_AI_STEPS_PER_TURN = 25;

function checkAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

function getInitialInviteRoomCode(): string {
  if (typeof window === 'undefined') return '';
  return normalizeRoomCode(new URLSearchParams(window.location.search).get('room') ?? '');
}

export default function App() {
  const [seats, setSeats] = useState<PlayerSeatConfig[]>(DEFAULT_SEATS);
  const [difficulty, setDifficulty] = useState<AiDifficulty>('normal');
  const [muted, setMuted] = useState<boolean>(() => sound.isMuted());
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('vrr-theme') === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('vrr-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const [shellState, setShellState] = useState<ShellState>(() =>
    checkAutostart() ? 'playing' : 'title'
  );
  const [game, setGame] = useState<GameState | null>(() =>
    checkAutostart() ? createGame(DEFAULT_SEATS, 'ai', 'normal') : null
  );
  const [viewingPlayerIndex, setViewingPlayerIndex] = useState<number>(0);
  // Direct-on-board multi-step selection state (resets whenever game.pending changes)
  const [directMoveCard, setDirectMoveCard] = useState<{
    locIdx: number;
    uid: string;
    name: string;
  } | null>(null);
  const [directMoveHero, setDirectMoveHero] = useState<{
    locIdx: number;
    uid: string;
    name: string;
  } | null>(null);
  const [directVanquishTarget, setDirectVanquishTarget] = useState<{
    locIdx: number;
    heroUid: string;
    heroName: string;
    requiredStrength: number;
  } | null>(null);
  const [directVanquishAllies, setDirectVanquishAllies] = useState<string[]>([]);
  const [directDiscardUids, setDirectDiscardUids] = useState<string[]>([]);

  useEffect(() => {
    setDirectMoveCard(null);
    setDirectMoveHero(null);
    setDirectVanquishTarget(null);
    setDirectVanquishAllies([]);
    setDirectDiscardUids([]);
  }, [game?.pending]);
  const [showGuide, setShowGuide] = useState(false);
  const initialInviteCode = useRef<string>(getInitialInviteRoomCode()).current;
  const [showOnlineLobby, setShowOnlineLobby] = useState<boolean>(() => Boolean(initialInviteCode));
  const [onlineLobby, setOnlineLobby] = useState<OnlineLobbySnapshot | null>(null);
  const [onlineMySeatIndex, setOnlineMySeatIndex] = useState<number | null>(null);
  const onlineControllerRef = useRef<OnlineRoomController | null>(null);
  const lastRemoteStateRef = useRef<GameState | null>(null);

  const ensureOnlineController = useCallback(() => {
    if (!onlineControllerRef.current) {
      onlineControllerRef.current = new OnlineRoomController({
        onLobbyChange: (snap) => {
          setOnlineLobby(snap);
        },
        onGameStart: (initialState, mySeatIdx) => {
          lastRemoteStateRef.current = initialState;
          setOnlineMySeatIndex(mySeatIdx);
          setViewingPlayerIndex(mySeatIdx);
          setGame(initialState);
          setShowOnlineLobby(false);
          setShellState('playing');
          sound.playPower();
        },
        onStateUpdate: (remoteState) => {
          lastRemoteStateRef.current = remoteState;
          setGame(remoteState);
        },
        onGuestDisconnectedInGame: (seatIndex, playerName) => {
          setGame((prev) => {
            if (!prev || prev.status !== 'playing') return prev;
            const seatPlayer = prev.players[seatIndex];
            if (!seatPlayer || seatPlayer.isAi) return prev;
            const updatedPlayers = prev.players.map((p, idx) =>
              idx === seatIndex
                ? {
                    ...p,
                    isAi: true,
                    name: p.name.includes('(IA)') ? p.name : `${p.name} (IA)`,
                  }
                : p
            );
            const nextLogEntry = {
              id: `log-disconnect-${Date.now()}-${seatIndex}`,
              turn: prev.turnNumber,
              actorName: seatPlayer.name,
              villainId: seatPlayer.villainId,
              message: `${playerName} se ha desconectado. La IA toma el control de ${seatPlayer.name}.`,
              kind: 'system' as const,
            };
            return {
              ...prev,
              players: updatedPlayers,
              log: [...prev.log, nextLogEntry].slice(-48),
            };
          });
        },
      });
    }
    return onlineControllerRef.current;
  }, []);

  useEffect(() => {
    return () => {
      onlineControllerRef.current?.destroy();
    };
  }, []);

  // Automatically broadcast local GameState changes to all connected peers in an online game
  useEffect(() => {
    if (onlineMySeatIndex === null || !game) return;
    if (game === lastRemoteStateRef.current) return;
    onlineControllerRef.current?.pushState(game);
  }, [game, onlineMySeatIndex]);

  const handleLeaveOnlineRoom = useCallback(() => {
    onlineControllerRef.current?.destroy();
    onlineControllerRef.current = null;
    setOnlineLobby(null);
    setOnlineMySeatIndex(null);
    lastRemoteStateRef.current = null;
  }, []);
  const [inspectedCard, setInspectedCard] = useState<InspectedCardPayload | null>(null);
  const [deckGalleryTab, setDeckGalleryTab] = useState<
    | 'fate_catalog'
    | 'fate_discard'
    | 'villain_discard'
    | 'fortune_pile'
    | 'succession_pile'
    | 'merlin_deck'
    | null
  >(null);
  const [fateSpotlight, setFateSpotlight] = useState<{
    actorName: string;
    card: FateCardInstance;
    summary: string;
  } | null>(null);

  const aiStepGuardRef = useRef<{ turnKey: string; steps: number }>({ turnKey: '', steps: 0 });

  const handleChangePlayerCount = useCallback((count: 2 | 3 | 4 | 5 | 6) => {
    setSeats((prev) => {
      if (prev.length === count) return prev;
      if (prev.length > count) return prev.slice(0, count);
      const next = [...prev];
      const used = new Set(next.map((s) => s.villainId));
      while (next.length < count) {
        const pick = VILLAIN_LIST.find((v) => !used.has(v.id))?.id ?? 'queen_of_hearts';
        used.add(pick);
        next.push({ villainId: pick, isAi: true });
      }
      return next;
    });
  }, []);

  const handleUpdateSeat = useCallback((index: number, patch: Partial<PlayerSeatConfig>) => {
    setSeats((prev) => {
      if (index < 0 || index >= prev.length) return prev;
      const next = prev.map((s) => ({ ...s }));
      if (patch.villainId && patch.villainId !== next[index].villainId) {
        const conflictIdx = next.findIndex(
          (s, i) => i !== index && s.villainId === patch.villainId
        );
        if (conflictIdx >= 0) {
          next[conflictIdx].villainId = next[index].villainId;
        }
        next[index].villainId = patch.villainId;
      }
      if (patch.isAi !== undefined) {
        next[index].isAi = patch.isAi;
      }
      if (patch.name !== undefined) {
        next[index].name = patch.name;
      }
      return next;
    });
  }, []);

  // Sync document.body.dataset.state cleanly
  useEffect(() => {
    document.body.dataset.state = shellState;
  }, [shellState]);

  // Preload all active match boards & movers on match start to prevent flicker when switching Realms
  const matchVillainKey = game ? game.players.map((p) => p.villainId).join(',') : '';
  useEffect(() => {
    if (!matchVillainKey) return;
    const villainIds = matchVillainKey.split(',') as VillainId[];
    villainIds.forEach((vId) => {
      const boardUrl = ASSETS.officialBoards[vId];
      if (boardUrl) {
        const img = new Image();
        img.src = boardUrl;
      }
      const moverUrl = ASSETS.movers[vId];
      if (moverUrl) {
        const moverImg = new Image();
        moverImg.src = moverUrl;
      }
    });
  }, [matchVillainKey]);

  // Detect gameover from engine state
  useEffect(() => {
    if (game?.status === 'gameover' && shellState === 'playing') {
      sound.playVictory();
      setShellState('gameover');
    }
  }, [game?.status, shellState]);

  // Keep active human player's realm focused when their turn begins (local/AI mode only).
  // In online mode, each device stays focused on its own seat (`onlineMySeatIndex`)!
  useEffect(() => {
    if (!game) return;
    if (onlineMySeatIndex !== null) {
      if (game.activePlayerIndex === onlineMySeatIndex) {
        setViewingPlayerIndex(onlineMySeatIndex);
      }
      return;
    }
    const active = game.players[game.activePlayerIndex];
    if (active && !active.isAi) {
      setViewingPlayerIndex(game.activePlayerIndex);
    }
  }, [game?.activePlayerIndex, game?.players.length, onlineMySeatIndex]);

  const startNewGame = useCallback(() => {
    const derivedMode: GameMode = seats.some((s) => s.isAi) ? 'ai' : 'local';
    const newGame = createGame(seats, derivedMode, difficulty);
    // Preload active boards, movers, card backs, and initial hand artwork in background
    const preloadUrls = new Set<string>();
    newGame.players.forEach((p) => {
      const b = ASSETS.officialBoards[p.villainId];
      if (b) preloadUrls.add(b);
      const m = ASSETS.movers[p.villainId];
      if (m) preloadUrls.add(m);
      const vb = ASSETS.villainCardBacks[p.villainId];
      if (vb) preloadUrls.add(vb);
      const fb = ASSETS.fateCardBacks[p.villainId];
      if (fb) preloadUrls.add(fb);
      p.hand.forEach((c) => {
        const ci = ASSETS.fullCardImages[c.defId];
        if (ci) preloadUrls.add(ci);
      });
    });
    preloadUrls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
    aiStepGuardRef.current = { turnKey: '', steps: 0 };
    setGame(newGame);
    setViewingPlayerIndex(0);
    setInspectedCard(null);
    setDeckGalleryTab(null);
    setFateSpotlight(null);
    setShowGuide(false);
    setShellState('playing');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    window.scrollTo(0, 0);
    sound.playMove();
  }, [seats, difficulty]);

  const handleRestartMatch = useCallback(() => {
    if (onlineMySeatIndex !== null) {
      if (onlineMySeatIndex !== 0 || !onlineControllerRef.current) return;
      const roomSeats = onlineControllerRef.current.buildSeatConfigs();
      // Use 'ai' mode so online games never trigger local pass-and-play handoff screens
      const freshOnlineGame = createGame(
        roomSeats,
        'ai',
        onlineLobby?.difficulty ?? difficulty
      );
      aiStepGuardRef.current = { turnKey: '', steps: 0 };
      setInspectedCard(null);
      setDeckGalleryTab(null);
      setFateSpotlight(null);
      setShowGuide(false);
      onlineControllerRef.current.startOnlineGame(freshOnlineGame);
      return;
    }
    startNewGame();
  }, [onlineMySeatIndex, onlineLobby?.difficulty, difficulty, startNewGame]);

  const handleReturnToTitle = useCallback(() => {
    handleLeaveOnlineRoom();
    setShellState('title');
    setGame(null);
    setInspectedCard(null);
    setDeckGalleryTab(null);
    setFateSpotlight(null);
    setShowGuide(false);
  }, [handleLeaveOnlineRoom]);

  // Global keyboard shortcuts (Escape / P for Pause, M for Mute)
  useEffect(() => {
    const isEditableTarget = (el: Element | null): boolean => {
      if (!el) return false;
      const tag = el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
      return el instanceof HTMLElement && el.isContentEditable;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const inEditable = isEditableTarget(document.activeElement);
      if (e.key === 'm' || e.key === 'M') {
        if (inEditable) return;
        const nextMuted = sound.toggleMute();
        setMuted(nextMuted);
        return;
      }

      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if ((e.key === 'p' || e.key === 'P') && inEditable) return;
        if (inspectedCard) {
          setInspectedCard(null);
          return;
        }
        if (fateSpotlight) {
          setFateSpotlight(null);
          return;
        }
        if (deckGalleryTab) {
          setDeckGalleryTab(null);
          return;
        }
        if (showGuide) {
          setShowGuide(false);
          return;
        }
        if (shellState === 'playing') {
          if (
            e.key === 'Escape' &&
            game?.pending &&
            game.pending.type !== 'fate_choose' &&
            game.pending.type !== 'condition_prompt' &&
            game.pending.type !== 'cowardice_pick_ally' &&
            game.pending.type !== 'give_them_a_scare_resolve' &&
            game.pending.type !== 'crown_activate_fate' &&
            game.pending.type !== 'poor_souls_move_heroes' &&
            game.pending.type !== 'hook_reveal_hero_place' &&
            game.pending.type !== 'malice_select_hero' &&
            game.pending.type !== 'tyranny_discard_three' &&
            game.pending.type !== 'manipulation_recover_card' &&
            game.pending.type !== 'gazeem_recover_item' &&
            game.pending.type !== 'rage_move_hero' &&
            game.pending.type !== 'magic_tomes_pick' &&
            game.pending.type !== 'vanity_scry_cards' &&
            game.pending.type !== 'the_cards_will_tell_resolve' &&
            game.pending.type !== 'sleight_of_hand_pick' &&
            game.pending.type !== 'louis_fortune_pick' &&
            game.pending.type !== 'eudora_choose_opponent' &&
            game.pending.type !== 'facilier_scry_fortune' &&
            game.pending.type !== 'terror_recover_card' &&
            game.pending.type !== 'desperation_pick_fortune' &&
            game.pending.type !== 'illusion_powder_clean' &&
            game.pending.type !== 'lawrence_move_prompt' &&
            game.pending.type !== 'voodoo_dolls_move_hero' &&
            game.pending.type !== 'shadow_man_escort' &&
            game.pending.type !== 'extravagant_pick_item' &&
            game.pending.type !== 'olivia_defeated_choose_opponent' &&
            game.pending.type !== 'basil_discard_item' &&
            game.pending.type !== 'felicia_play_penalty' &&
            game.pending.type !== 'fidgets_list_result' &&
            game.pending.type !== 'injustice_scry' &&
            game.pending.type !== 'long_live_king_pick' &&
            game.pending.type !== 'yzma_eavesdrop_view' &&
            game.pending.type !== 'yzma_after_them_result' &&
            game.pending.type !== 'yzma_smash_result' &&
            game.pending.type !== 'yzma_beauty_sleep_bonus' &&
            game.pending.type !== 'yzma_ferocity_defeat' &&
            !(game.pending.type === 'yzma_pick_fate_deck' && game.pending.mode === 'fate') &&
            !(game.pending.type === 'sorcerous_power_move' && game.pending.movedHeroName !== undefined) &&
            !(game.pending.type === 'shrink_select_heroes' && game.pending.mode === 'fury') &&
            !(game.pending.type === 'convert_guards_select' && game.pending.mode === 'cheshire_defeat') &&
            game.pending.type !== 'cruella_spotted_reveal' &&
            !(game.pending.type === 'cruella_capture_puppy' && game.pending.source === 'jasper') &&
            game.pending.type !== 'gothel_crown_choice' &&
            game.pending.type !== 'mim_not_cheating_order' &&
            game.pending.type !== 'mim_battle_wits_discard' &&
            game.pending.type !== 'mim_make_rules_pick' &&
            game.pending.type !== 'mim_sporting_chance_recover' &&
            game.pending.type !== 'gaston_remove_obstacles' &&
            game.pending.type !== 'gaston_replace_obstacles' &&
            game.pending.type !== 'gaston_swoon_choice' &&
            game.pending.type !== 'gaston_intimidating_result' &&
            game.pending.type !== 'gaston_hunters_instinct' &&
            game.pending.type !== 'gaston_beast_push_allies' &&
            game.pending.type !== 'hk_cauldron_start_discard' &&
            game.pending.type !== 'hk_power_of_cauldron_premove' &&
            game.pending.type !== 'hk_show_me_cauldron_choice' &&
            game.pending.type !== 'hk_bargain_choice' &&
            game.pending.type !== 'hk_pig_keeper_choice' &&
            game.pending.type !== 'hk_only_moments_away_item' &&
            game.pending.type !== 'hk_witches_choice' &&
            game.pending.type !== 'hk_witches_discard' &&
            game.pending.type !== 'hk_gurgis_happy_day' &&
            game.pending.type !== 'hk_reunited_pick' &&
            game.pending.type !== 'hk_doli_move_heroes' &&
            game.pending.type !== 'lt_trap_hero_select' &&
            game.pending.type !== 'lt_key_activate_select' &&
            game.pending.type !== 'lt_invitation_peek' &&
            game.pending.type !== 'lt_cane_remove_slipper' &&
            game.pending.type !== 'lt_thief_pick' &&
            game.pending.type !== 'lt_never_go_back_order' &&
            game.pending.type !== 'lt_still_a_chance' &&
            game.pending.type !== 'lt_and_one_more_discard' &&
            game.pending.type !== 'lt_jaq_discard_item' &&
            game.pending.type !== 'lt_vicious_jokes_pick' &&
            game.pending.type !== 'lotso_bookworm_play' &&
            game.pending.type !== 'lotso_patrolling_pick' &&
            game.pending.type !== 'lotso_not_age_appropriate_pick' &&
            game.pending.type !== 'lotso_original_factory_dest' &&
            game.pending.type !== 'lotso_big_baby_place' &&
            game.pending.type !== 'lotso_stretch_move' &&
            game.pending.type !== 'lotso_wheres_your_kid_pick' &&
            game.pending.type !== 'syn_monologuing_discard' &&
            game.pending.type !== 'syn_bio_probe_defeat' &&
            game.pending.type !== 'syn_15_years_place' &&
            game.pending.type !== 'syn_teamwork_order' &&
            game.pending.type !== 'oogie_dice_roll' &&
            game.pending.type !== 'oogie_making_christmastime_action' &&
            game.pending.type !== 'oogie_bagged_him_pick' &&
            game.pending.type !== 'oogie_bats_recover' &&
            game.pending.type !== 'oogie_bathtub_activate' &&
            game.pending.type !== 'oogie_trick_or_treat_steal' &&
            game.pending.type !== 'oogie_santa_discard' &&
            game.pending.type !== 'oogie_mayor_place_hero' &&
            game.pending.type !== 'oogie_set_things_right' &&
            game.pending.type !== 'pete_mischief_recover' &&
            game.pending.type !== 'pete_outrage_move' &&
            game.pending.type !== 'be_prepared_pick' &&
            game.pending.type !== 'yzma_cruel_irony_pick' &&
            game.pending.type !== 'villain_choice'
          ) {
            setGame((prev) => (prev ? cancelPendingInteraction(prev) : prev));
            return;
          }
          setShellState('paused');
        } else if (shellState === 'paused') {
          setShellState('playing');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shellState, showGuide, inspectedCard, deckGalleryTab, fateSpotlight, game?.pending]);

  // Paced, hardened AI turn runner with try/catch/finally & step-cap safety guard
  useEffect(() => {
    if (shellState !== 'playing' || !game || game.status !== 'playing') return;
    // In online games, ONLY the Host (seat 0) runs AI seats so guests never duplicate AI turns
    if (onlineMySeatIndex !== null && onlineMySeatIndex !== 0) return;
    if (fateSpotlight) return;
    if (isWaitingForHumanPending(game)) return;

    const activePlayer = game.players[game.activePlayerIndex];
    const aiPendingActor = isAiPendingActor(game);
    if (!activePlayer?.isAi && !aiPendingActor) return;

    const turnKey =
      aiPendingActor && !activePlayer?.isAi
        ? `${game.turnNumber}-${game.activePlayerIndex}-pending`
        : `${game.turnNumber}-${game.activePlayerIndex}`;
    if (aiStepGuardRef.current.turnKey !== turnKey) {
      aiStepGuardRef.current = { turnKey, steps: 0 };
    }

    const timer = window.setTimeout(() => {
      if (!game || game.status !== 'playing') return;

      const prevPending = game.pending;
      const prevHumanPans = game.players.map(
        (p) => !p.isAi && Boolean(p.locations[3]?.heroes.some((h) => h.effectKey === 'peter_pan_target'))
      );

      let next: GameState = game;
      try {
        aiStepGuardRef.current.steps += 1;
        if (aiStepGuardRef.current.steps > MAX_AI_STEPS_PER_TURN) {
          console.error('[AI Runner] Exceeded max AI steps for turn — forcing safe recovery:', {
            turnKey,
            villainId: activePlayer.villainId,
            phase: game.phase,
            pending: game.pending,
          });
          next = activePlayer.isAi
            ? endTurn({ ...game, pending: null })
            : { ...game, pending: null };
        } else {
          next = computeNextAiStep(game);
        }
      } catch (err) {
        console.error('[AI Runner] Exception during AI turn step — recovering cleanly:', err, {
          turnKey,
          villainId: activePlayer.villainId,
          phase: game.phase,
          pending: game.pending,
        });
        next =
          game.pending || !activePlayer.isAi
            ? { ...game, pending: null }
            : endTurn({ ...game, pending: null });
      } finally {
        if (next === game && !isWaitingForHumanPending(game)) {
          console.error('[AI Runner] AI step returned identical state — forcing safe recovery:', {
            turnKey,
            villainId: activePlayer.villainId,
            phase: game.phase,
            pending: game.pending,
          });
          next =
            game.pending || !activePlayer.isAi
              ? { ...game, pending: null }
              : endTurn({ ...game, pending: null });
        }
      }

      if (next === game) return;

      const newest = next.log[0];
      if (newest?.kind === 'move') sound.playMove();
      else if (newest?.kind === 'power') sound.playPower();
      else if (newest?.kind === 'fate') sound.playFate();
      else if (newest?.kind === 'vanquish') sound.playVanquish();
      else if (newest?.kind === 'card') sound.playCard();

      // Detect AI triggering Peter Pan's mandatory immediate reveal against any human Captain Hook!
      for (let idx = 0; idx < next.players.length; idx++) {
        const p = next.players[idx];
        if (p.isAi || prevHumanPans[idx]) continue;
        const nextPan = p.locations[3]?.heroes.find((h) => h.effectKey === 'peter_pan_target');
        if (nextPan && game.activePlayerIndex !== idx) {
          setViewingPlayerIndex(idx);
          setFateSpotlight({
            actorName: newest?.actorName ?? activePlayer.name,
            card: nextPan,
            summary: newest?.message ?? nextPan.description,
          });
          break;
        }
      }

      // Detect AI resolving a Fate card against a human player and spotlight the official card!
      if (
        prevPending?.type === 'fate_choose' &&
        next.pending?.type !== 'fate_choose'
      ) {
        const targetIdx = prevPending.targetPlayerIndex;
        const targetAfter = next.players[targetIdx];
        if (targetAfter && !targetAfter.isAi) {
          const revealed = prevPending.revealedCards;
          const matchedOnBoard = revealed.find((c) =>
            targetAfter.locations.some((loc) =>
              loc.heroes.some(
                (h) =>
                  h.uid === c.uid || (h.attachedItems ?? []).some((att) => att.uid === c.uid)
              )
            )
          );
          const matchedInLog =
            newest && revealed.find((c) => newest.message.includes(c.name));
          const chosen = matchedOnBoard ?? matchedInLog ?? revealed[0];
          if (chosen) {
            setViewingPlayerIndex(targetIdx);
            setFateSpotlight({
              actorName: newest?.actorName ?? activePlayer.name,
              card: chosen,
              summary: newest?.message ?? chosen.description,
            });
          }
        }
      }

      setGame(next);
    }, 680);

    return () => window.clearTimeout(timer);
  }, [shellState, game, fateSpotlight]);

  const handleToggleMute = () => {
    setMuted(sound.toggleMute());
  };

  // ---------- GAME ACTION HANDLERS ----------

  const handleMoveToLocation = (locIdx: number) => {
    setGame((prev) => {
      if (!prev) return prev;
      const next = moveVillain(prev, locIdx);
      if (next !== prev) sound.playMove();
      return next;
    });
  };

  const handleTriggerAction = (slotId: string) => {
    setGame((prev) => {
      if (!prev) return prev;
      const next = triggerActionSlot(prev, slotId);
      if (next !== prev) {
        if (next.log[0]?.kind === 'power') sound.playPower();
        else if (next.pending?.type === 'fate_choose' || next.pending?.type === 'fate_select_target')
          sound.playFate();
        else sound.playCard();
      }
      return next;
    });
  };

  const handleEndTurn = () => {
    sound.playEndTurn();
    setGame((prev) => (prev ? endTurn(prev) : prev));
  };

  const handleOpenSheriffPreMove = () => {
    setGame((prev) => (prev ? openSheriffPreMove(prev) : prev));
  };

  const handleOpenRavenPreMove = () => {
    setGame((prev) => (prev ? openRavenPreMove(prev) : prev));
  };

  const handleRemoveHeroDisguise = (locIdx: number, heroUid: string) => {
    setGame((prev) => {
      if (!prev) return prev;
      const next = payToRemoveCleverDisguise(prev, prev.activePlayerIndex, locIdx, heroUid);
      if (next !== prev) sound.playCard();
      return next;
    });
  };

  const resolveHandOwnerIndex = (g: GameState): number => {
    if (onlineMySeatIndex !== null && onlineMySeatIndex >= 0 && onlineMySeatIndex < g.players.length) {
      return onlineMySeatIndex;
    }
    const active = g.players[g.activePlayerIndex];
    if (active && !active.isAi) return g.activePlayerIndex;
    const firstHumanIdx = g.players.findIndex((p) => !p.isAi);
    return firstHumanIdx >= 0 ? firstHumanIdx : 0;
  };

  const handleHandCardClick = (card: CardInstance) => {
    if (!game) return;
    const activePlayer = game.players[game.activePlayerIndex];
    if (!activePlayer.isAi && game.pending?.type === 'play_card_select') {
      sound.playCard();
      setGame((prev) => (prev ? selectCardToPlay(prev, card.uid) : prev));
      return;
    }
    if (!activePlayer.isAi && game.pending?.type === 'discard_select') {
      setDirectDiscardUids((prev) =>
        prev.includes(card.uid) ? prev.filter((id) => id !== card.uid) : [...prev, card.uid]
      );
      return;
    }
    const handOwnerIdx = resolveHandOwnerIndex(game);
    const handOwnerPlayer = game.players[handOwnerIdx];
    const availablePlaySlot =
      !activePlayer.isAi &&
      game.activePlayerIndex === handOwnerIdx &&
      game.phase === 'actions' &&
      !game.pending
        ? getLocationActionStates(activePlayer, activePlayer.currentLocation).find(
            (a) => a.available && a.slot.type === 'play_card'
          )
        : undefined;

    const playCheck = canPlayCard(handOwnerPlayer, card);
    setInspectedCard({
      kind: 'villain',
      card,
      villainId: handOwnerPlayer.villainId,
      effectiveCost: getEffectiveCardCost(handOwnerPlayer, card),
      canQuickPlay: Boolean(availablePlaySlot && playCheck.ok),
      cantPlayReason: !playCheck.ok ? playCheck.reason : undefined,
    });
  };

  const handleQuickPlayFromInspect = (cardUid: string) => {
    setInspectedCard(null);
    setGame((prev) => {
      if (!prev || prev.phase !== 'actions' || prev.pending) return prev;
      const p = prev.players[prev.activePlayerIndex];
      if (p.isAi) return prev;
      const slotState = getLocationActionStates(p, p.currentLocation).find(
        (a) => a.available && a.slot.type === 'play_card'
      );
      if (!slotState) return prev;
      const opened = triggerActionSlot(prev, slotState.slot.id);
      const played = selectCardToPlay(opened, cardUid);
      if (played !== prev) sound.playCard();
      return played;
    });
  };

  if (shellState === 'title' || !game) {
    return (
      <>
        <TitleScreen
          seats={seats}
          difficulty={difficulty}
          muted={muted}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onChangePlayerCount={handleChangePlayerCount}
          onUpdateSeat={handleUpdateSeat}
          onChangeDifficulty={setDifficulty}
          onToggleMute={handleToggleMute}
          onOpenRules={() => setShowGuide(true)}
          onOpenOnlineLobby={() => setShowOnlineLobby(true)}
          onStart={startNewGame}
        />
        {showOnlineLobby && (
          <OnlineLobbyModal
            initialRoomCode={initialInviteCode}
            lobby={onlineLobby}
            onCreateRoom={(hostName, cnt, diff, hostVillain) => {
              ensureOnlineController().createRoom(hostName, cnt, diff, hostVillain);
            }}
            onJoinRoom={(code, name) => {
              ensureOnlineController().joinRoom(code, name);
            }}
            onPickVillain={(seatIdx, villainId) => {
              onlineControllerRef.current?.assignVillainToSeat(seatIdx, villainId);
            }}
            onChangeSeatCount={(cnt) => {
              onlineControllerRef.current?.setSeatCount(cnt);
            }}
            onChangeDifficulty={(d) => {
              onlineControllerRef.current?.setDifficulty(d);
            }}
            onStartOnlineGame={() => {
              const ctrl = onlineControllerRef.current;
              if (!ctrl || !onlineLobby) return;
              const configs = ctrl.buildSeatConfigs();
              // Use 'ai' mode so online games never trigger local pass-and-play handoff screens
              const initial = createGame(configs, 'ai', onlineLobby.difficulty);
              ctrl.startOnlineGame(initial);
            }}
            onLeaveRoom={handleLeaveOnlineRoom}
            onClose={() => setShowOnlineLobby(false)}
          />
        )}
        {showGuide && (
          <RulesGuideModal
            activeVillainId={seats[0]?.villainId ?? 'prince_john'}
            onClose={() => setShowGuide(false)}
          />
        )}
      </>
    );
  }

  const safeViewingIdx =
    viewingPlayerIndex >= 0 && viewingPlayerIndex < game.players.length ? viewingPlayerIndex : 0;
  const viewedPlayer = game.players[safeViewingIdx];
  const isInteractiveOwner =
    safeViewingIdx === game.activePlayerIndex &&
    !game.players[game.activePlayerIndex].isAi &&
    game.phase !== 'handoff' &&
    (onlineMySeatIndex === null || game.activePlayerIndex === onlineMySeatIndex);

  const handOwnerIndex = resolveHandOwnerIndex(game);
  const handOwner = game.players[handOwnerIndex];
  const isMyTurn = game.activePlayerIndex === handOwnerIndex && !handOwner.isAi;

  // Build direct-on-board selection config (replaces unnecessary modal menus!)
  const boardSelection: BoardSelectionConfig | null = (() => {
    if (!isInteractiveOwner || !game.pending) return null;
    const p = viewedPlayer;
    const pend = game.pending;
    const cancel = () => setGame((prev) => (prev ? cancelPendingInteraction(prev) : prev));

    if (pend.type === 'play_card_select') {
      return {
        title: 'Jugar una Carta',
        hint: 'Toca directamente en tu mano la carta iluminada que quieres jugar.',
        onCancel: cancel,
      };
    }

    if (pend.type === 'play_card_target') {
      const card = p.hand.find((c) => c.uid === pend.cardUid);
      if (!card) return null;
      const validLocs = p.locations
        .map((loc, idx) => {
          if (loc.locked) return -1;
          if (card.type === 'curse' && isLocationBlockedForCurse(loc)) return -1;
          if (card.effectKey === 'never_land_map' && loc.id !== 'hk_skull_rock') return -1;
          if (!canNewVillainPlayCardAtLocation(p, card, idx)) return -1;
          return idx;
        })
        .filter((i) => i >= 0);
      return {
        title: `Colocar ${card.name}`,
        hint: 'Toca directamente en tu tablero la locación donde quieres jugarla.',
        validLocationIndices: validLocs,
        onSelectLocation: (locIdx) => {
          sound.playCard();
          setGame((prev) => (prev ? resolvePlayCard(prev, card.uid, locIdx) : prev));
        },
        onCancel: cancel,
      };
    }

    if (pend.type === 'play_card_attach_ally') {
      const card = p.hand.find((c) => c.uid === pend.cardUid);
      if (!card) return null;
      const validUids = new Set<string>();
      p.locations.forEach((loc) => {
        loc.allies.forEach((a) => {
          if (a.isWicket) return;
          if (
            (card.defId === 'sk_kaas_coils' || card.defId === 'sk_kaas_eyes') &&
            a.defId !== 'sk_kaa'
          ) {
            return;
          }
          validUids.add(a.uid);
        });
      });
      return {
        title: `Adjuntar ${card.name}`,
        hint: 'Toca directamente el Aliado en tu tablero al que quieres adjuntar este Objeto.',
        validCardUids: validUids,
        onSelectBoardCard: (locIdx, ally) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveAttachItemToAlly(prev, card.uid, locIdx, ally.uid) : prev
          );
        },
        onCancel: cancel,
      };
    }

    if (pend.type === 'move_ally_item') {
      if (!directMoveCard) {
        const validUids = new Set<string>();
        p.locations.forEach((loc) => {
          const dodoBlocked = hasDodoAtLocation(loc);
          loc.allies.forEach((a) => {
            if (!dodoBlocked && canMoveAllyCard(loc, a, p)) validUids.add(a.uid);
          });
          loc.items.forEach((it) => {
            if (!hasArielBlockingMove(p) && !hasAliceBlockingMove(p)) validUids.add(it.uid);
          });
          loc.curses.forEach((c) => {
            validUids.add(c.uid);
          });
        });
        return {
          title: 'Mover Aliado u Objeto',
          hint: 'Toca directamente en tu tablero el Aliado, Objeto o Maldición que quieres mover.',
          validCardUids: validUids,
          onSelectBoardCard: (locIdx, card) => {
            setDirectMoveCard({ locIdx, uid: card.uid, name: card.name });
          },
          onCancel: cancel,
        };
      }
      const validLocs = p.locations
        .map((loc, idx) =>
          !loc.locked && Math.abs(idx - directMoveCard.locIdx) === 1 ? idx : -1
        )
        .filter((i) => i >= 0);
      return {
        title: `Mover ${directMoveCard.name}`,
        hint: 'Toca directamente la locación adyacente de destino en tu tablero.',
        validLocationIndices: validLocs,
        selectedCardUids: new Set([directMoveCard.uid]),
        onSelectLocation: (toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev
              ? resolveMoveAllyOrItem(prev, directMoveCard.locIdx, directMoveCard.uid, toLocIdx)
              : prev
          );
        },
        onCancel: cancel,
      };
    }

    if (pend.type === 'move_hero') {
      if (!directMoveHero) {
        const validHeroes = new Set<string>();
        p.locations.forEach((loc) => {
          loc.heroes.forEach((h) => {
            if (canMoveHeroCard(h)) validHeroes.add(h.uid);
          });
        });
        return {
          title: 'Mover un Héroe',
          hint: 'Toca directamente el Héroe en tu tablero que quieres mover.',
          validHeroUids: validHeroes,
          onSelectHero: (locIdx, hero) => {
            setDirectMoveHero({ locIdx, uid: hero.uid, name: hero.name });
          },
          onCancel: cancel,
        };
      }
      const validLocs = p.locations
        .map((loc, idx) =>
          !loc.locked && Math.abs(idx - directMoveHero.locIdx) === 1 ? idx : -1
        )
        .filter((i) => i >= 0);
      return {
        title: `Mover a ${directMoveHero.name}`,
        hint: 'Toca directamente la locación adyacente de destino en tu tablero.',
        validLocationIndices: validLocs,
        selectedHeroUid: directMoveHero.uid,
        onSelectLocation: (toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveMoveHero(prev, directMoveHero.locIdx, directMoveHero.uid, toLocIdx) : prev
          );
        },
        onCancel: cancel,
      };
    }

    if (pend.type === 'activate_select') {
      const activatable = getActivatableCards(p);
      const validUids = new Set(activatable.map((a) => a.card.uid));
      return {
        title: 'Activar carta',
        hint: 'Toca directamente en tu tablero el Aliado u Objeto iluminado que quieres activar.',
        validCardUids: validUids,
        onSelectBoardCard: (locIdx, card) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveActivateCard(prev, locIdx, card.uid) : prev));
        },
        onCancel: cancel,
      };
    }

    if (pend.type === 'vanquish_select') {
      if (!directVanquishTarget) {
        const validHeroes = new Set<string>();
        p.locations.forEach((loc, li) => {
          loc.heroes.forEach((h) => {
            if (!canTargetHeroForVanquish(p, h)) return;
            const allies = getEligibleAlliesForHero(p, li, h);
            const maxStr =
              allies.reduce((sum, a) => sum + a.strength, 0) +
              getNewVillainVanquishBonus(p, li, allies);
            if (maxStr >= getHeroEffectiveStrength(loc, h, p)) {
              validHeroes.add(h.uid);
            }
          });
        });
        return {
          title: 'Vencer un Héroe',
          hint: 'Toca directamente el Héroe en tu tablero que quieres derrotar.',
          validHeroUids: validHeroes,
          onSelectHero: (locIdx, hero) => {
            const req = getHeroEffectiveStrength(p.locations[locIdx], hero, p);
            setDirectVanquishTarget({
              locIdx,
              heroUid: hero.uid,
              heroName: hero.name,
              requiredStrength: req,
            });
            setDirectVanquishAllies([]);
          },
          onCancel: cancel,
        };
      }
      const targetHero = p.locations[directVanquishTarget.locIdx]?.heroes.find(
        (h) => h.uid === directVanquishTarget.heroUid
      );
      const eligible = targetHero
        ? getEligibleAlliesForHero(p, directVanquishTarget.locIdx, targetHero)
        : [];
      const validUids = new Set(eligible.map((e) => e.ally.uid));
      const selectedEntries = eligible.filter((e) => directVanquishAllies.includes(e.ally.uid));
      const selectedStr =
        selectedEntries.reduce((sum, e) => sum + e.strength, 0) +
        getNewVillainVanquishBonus(p, directVanquishTarget.locIdx, selectedEntries);
      const ready = selectedStr >= directVanquishTarget.requiredStrength;
      return {
        title: `Vencer a ${directVanquishTarget.heroName} (Fuerza ${selectedStr}/${directVanquishTarget.requiredStrength})`,
        hint: 'Toca directamente en tu tablero los Aliados que usarás para derrotarlo.',
        selectedHeroUid: directVanquishTarget.heroUid,
        validCardUids: validUids,
        selectedCardUids: new Set(directVanquishAllies),
        onSelectBoardCard: (_locIdx, card) => {
          setDirectVanquishAllies((prev) =>
            prev.includes(card.uid) ? prev.filter((id) => id !== card.uid) : [...prev, card.uid]
          );
        },
        confirmLabel: `Vencer (${selectedStr}/${directVanquishTarget.requiredStrength})`,
        confirmDisabled: !ready,
        onConfirm: () => {
          sound.playVanquish();
          setGame((prev) =>
            prev
              ? resolveVanquish(
                  prev,
                  directVanquishTarget.locIdx,
                  directVanquishTarget.heroUid,
                  directVanquishAllies
                )
              : prev
          );
        },
        onCancel: cancel,
      };
    }

    if (pend.type === 'discard_select') {
      return {
        title: `Descartar Cartas (${directDiscardUids.length} seleccionada${directDiscardUids.length === 1 ? '' : 's'})`,
        hint: 'Toca directamente en tu mano las cartas que quieres descartar y pulsa Confirmar.',
        confirmLabel:
          directDiscardUids.length > 0
            ? `Descartar (${directDiscardUids.length})`
            : 'Terminar sin descartar',
        onConfirm: () => {
          sound.playCard();
          setGame((prev) => (prev ? resolveDiscardCards(prev, directDiscardUids) : prev));
        },
        onCancel: cancel,
      };
    }

    if (pend.type === 'sheriff_premove' || pend.type === 'raven_premove' || pend.type === 'chariot_select_move') {
      const validLocs = p.locations.map((l, idx) => (!l.locked ? idx : -1)).filter((i) => i >= 0);
      const label =
        pend.type === 'sheriff_premove'
          ? 'Mover al Sheriff de Nottingham'
          : pend.type === 'raven_premove'
            ? 'Mover al Cuervo'
            : 'Mover el Carro';
      return {
        title: label,
        hint: 'Toca directamente la locación de destino en tu tablero.',
        validLocationIndices: validLocs,
        onSelectLocation: (toLocIdx) => {
          sound.playMove();
          setGame((prev) => {
            if (!prev) return prev;
            if (pend.type === 'sheriff_premove') return resolveSheriffPreMove(prev, toLocIdx);
            if (pend.type === 'raven_premove') return resolveRavenMove(prev, toLocIdx);
            return resolveChariotMove(prev, toLocIdx);
          });
        },
        onCancel: cancel,
      };
    }

    return null;
  })();

  return (
    <div className="tabletop-shell relative min-h-screen w-full flex flex-col bg-[#110D16] light:bg-[#EAE0CC] text-[#F3EDE0] light:text-[#22182C] overflow-x-hidden transition-colors duration-200">
      {/* Atmospheric Tabletop Background (Dark Velvet vs Sunlit Linen & Oak Table) */}
      <div className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0">
        {theme === 'light' ? (
          <>
            <img
              src="/src/assets/images/table_light_bg_1798653997685.jpg"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-92"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 45%, rgba(252,248,238,0.16) 0%, rgba(235,222,196,0.42) 85%, rgba(214,195,160,0.58) 100%)',
              }}
            />
          </>
        ) : (
          <>
            <img
              src={ASSETS.tableVelvet}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-125 opacity-25 mix-blend-luminosity"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 35%, rgba(35,27,48,0.45) 0%, rgba(14,11,20,0.92) 85%)',
              }}
            />
          </>
        )}
      </div>

      {/* Top Unified Perimeter HUD */}
      <GameHud
        game={game}
        viewingPlayerIndex={safeViewingIdx}
        handOwnerIndex={handOwnerIndex}
        onlineRoomCode={onlineMySeatIndex !== null ? onlineLobby?.roomCode : null}
        muted={muted}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onChangeView={setViewingPlayerIndex}
        onOpenGuide={() => setShowGuide(true)}
        onToggleMute={handleToggleMute}
        onPause={() => setShellState('paused')}
      />

      {/* Real-time Inverted Opponent Realm Boards across the top of the table */}
      <OpponentRealmsStrip
        game={game}
        viewingPlayerIndex={safeViewingIdx}
        handOwnerIndex={handOwnerIndex}
        onSelectPlayer={setViewingPlayerIndex}
      />

      {/* Main Interactive 4-Location Realm Board */}
      <main className="relative z-10 flex-1 flex flex-col justify-center">
        <RealmBoard
          game={game}
          player={viewedPlayer}
          isInteractiveOwner={isInteractiveOwner}
          boardSelection={boardSelection}
          onMoveToLocation={handleMoveToLocation}
          onTriggerAction={handleTriggerAction}
          onInspectCard={setInspectedCard}
          onOpenSheriffPreMove={handleOpenSheriffPreMove}
          onOpenRavenPreMove={handleOpenRavenPreMove}
          onOpenChariotMove={() => setGame((prev) => (prev ? openChariotMove(prev) : prev))}
          onOpenCaneAction={() => setGame((prev) => (prev ? openCaneAction(prev) : prev))}
          onInspectFortunePile={() => setDeckGalleryTab('fortune_pile')}
          onInspectSuccessionPile={() => setDeckGalleryTab('succession_pile')}
          onInspectMerlinDeck={() => setDeckGalleryTab('merlin_deck')}
          onRemoveHeroDisguise={handleRemoveHeroDisguise}
          onUpgradeOmnidroid={(destLocIdx) => {
            sound.playCard();
            setGame((prev) => (prev ? upgradeSyndromeOmnidroid(prev, destLocIdx) : prev));
          }}
        />
      </main>

      {/* Bottom Hand & Turn Dock */}
      <HandDock
        game={game}
        humanPlayer={handOwner}
        isMyTurn={isMyTurn}
        onEndTurn={handleEndTurn}
        onCardClick={handleHandCardClick}
        discardSelectedUids={directDiscardUids}
        onInspectFateDeck={() => setDeckGalleryTab('fate_catalog')}
        onInspectVillainDiscard={() => setDeckGalleryTab('villain_discard')}
        onInspectFortunePile={() => setDeckGalleryTab('fortune_pile')}
        onInspectSuccessionPile={() => setDeckGalleryTab('succession_pile')}
        onInspectMerlinDeck={() => setDeckGalleryTab('merlin_deck')}
      />

      {/* Interactive Tactical Modals */}
      <InteractionModal
        game={game}
        onCancel={() => setGame((prev) => (prev ? cancelPendingInteraction(prev) : prev))}
        onSelectFateTarget={(targetIdx) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveFateTargetSelection(prev, targetIdx) : prev));
        }}
        onSelectCardToPlay={(cardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? selectCardToPlay(prev, cardUid) : prev));
        }}
        onConfirmPlayCardLocation={(cardUid, locIdx, useNeverLandMap) => {
          sound.playCard();
          setGame((prev) => (prev ? resolvePlayCard(prev, cardUid, locIdx, useNeverLandMap) : prev));
        }}
        onConfirmAttachItemToAlly={(cardUid, locIdx, allyUid, useNeverLandMap) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveAttachItemToAlly(prev, cardUid, locIdx, allyUid, useNeverLandMap) : prev
          );
        }}
        onConfirmAyeAyeSir={(fromLocIdx, allyUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveAyeAyeSir(prev, fromLocIdx, allyUid, toLocIdx) : prev
          );
        }}
        onConfirmGiveThemAScare={(decision, orderedUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveGiveThemAScare(prev, decision, orderedUids) : prev));
        }}
        onConfirmHookRevealHero={(targetLocIdx) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveHookRevealHero(prev, targetLocIdx) : prev));
        }}
        onConfirmMrStarkeyMoveHero={(heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveMrStarkeyMoveHero(prev, heroUid, toLocIdx) : prev));
        }}
        onConfirmImprisonHero={(cardUid, fromLocIdx, heroUid) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveImprisonHero(prev, cardUid, fromLocIdx, heroUid) : prev));
        }}
        onConfirmSetTrapMove={(move) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveSetTrapMove(prev, move) : prev));
        }}
        onConfirmSheriffPreMove={(toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveSheriffPreMove(prev, toLocIdx) : prev));
        }}
        onConfirmRavenMove={(toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveRavenMove(prev, toLocIdx) : prev));
        }}
        onConfirmRavenAction={(slotId) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveRavenAction(prev, slotId) : prev));
        }}
        onSkipRavenAction={() => {
          setGame((prev) => (prev ? skipRavenAction(prev) : prev));
        }}
        onConfirmDragonForm={(locIdx, heroUid) => {
          if (heroUid) sound.playVanquish();
          else sound.playCard();
          setGame((prev) => (prev ? resolveDragonForm(prev, locIdx, heroUid) : prev));
        }}
        onConfirmMaliceDefeatHero={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveMaliceDefeatHero(prev, locIdx, heroUid) : prev));
        }}
        onConfirmTyrannyDiscard={(cardUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveTyrannyDiscardThree(prev, cardUids) : prev));
        }}
        onConfirmConditionPrompt={(accept) => {
          if (accept) sound.playPower();
          setGame((prev) => (prev ? resolveConditionPrompt(prev, accept) : prev));
        }}
        onConfirmCowardiceAlly={(allyUid, targetLocIdx) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveCowardiceAlly(prev, allyUid, targetLocIdx) : prev));
        }}
        onConfirmConvertGuards={(guardUids) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveConvertGuards(prev, guardUids) : prev));
        }}
        onConfirmShrinkHeroes={(heroUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveShrinkHeroes(prev, heroUids) : prev));
        }}
        onConfirmOffWithHead={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveOffWithHead(prev, locIdx, heroUid) : prev));
        }}
        onConfirmFate={(cardUid, locIdx, extras) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveFateChoice(prev, cardUid, locIdx, extras) : prev));
        }}
        onConfirmVanquish={(locIdx, heroUid, allyUids, returnHydraToHand) => {
          sound.playVanquish();
          setGame((prev) =>
            prev ? resolveVanquish(prev, locIdx, heroUid, allyUids, returnHydraToHand) : prev
          );
        }}
        onConfirmMoveAllyItem={(fromIdx, cardUid, toIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveMoveAllyOrItem(prev, fromIdx, cardUid, toIdx) : prev));
        }}
        onConfirmMoveHero={(fromIdx, heroUid, toIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveMoveHero(prev, fromIdx, heroUid, toIdx) : prev));
        }}
        onConfirmActivate={(locIdx, cardUid) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveActivateCard(prev, locIdx, cardUid) : prev));
        }}
        onConfirmDiscard={(cardUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveDiscardCards(prev, cardUids) : prev));
        }}
        onConfirmHypnotizeHero={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveHypnotizeHero(prev, locIdx, heroUid) : prev));
        }}
        onConfirmSnakeAmI={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveSnakeAmI(prev, locIdx, heroUid) : prev));
        }}
        onConfirmScrying={(chosenType) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveScrying(prev, chosenType) : prev));
        }}
        onConfirmNecessarySacrifice={(target) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveNecessarySacrifice(prev, target) : prev));
        }}
        onConfirmSorcerousPowerStep={(move) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveSorcerousPowerStep(prev, move) : prev));
        }}
        onConfirmIagoActivate={(itemUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveIagoActivate(prev, itemUid, toLocIdx) : prev));
        }}
        onConfirmGazeemRecoverItem={(itemUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveGazeemRecoverItem(prev, itemUid) : prev));
        }}
        onConfirmManipulationRecover={(cardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveManipulationRecover(prev, cardUid) : prev));
        }}
        onConfirmBindingContract={(locIdx, heroUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveBindingContract(prev, locIdx, heroUid) : prev));
        }}
        onConfirmChangeForm={(lockLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveChangeForm(prev, lockLocIdx) : prev));
        }}
        onConfirmGrowGiantAction={(targetLocIdx, targetSlotId) => {
          sound.playPower();
          setGame((prev) =>
            prev ? resolveGrowGiantAction(prev, targetLocIdx, targetSlotId) : prev
          );
        }}
        onConfirmOpportunistRecover={(cardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveOpportunistRecover(prev, cardUid) : prev));
        }}
        onConfirmWhirlpool={(fromLocIdx, heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveWhirlpool(prev, fromLocIdx, heroUid, toLocIdx) : prev));
        }}
        onConfirmPoorSoulsStep={(choice) => {
          sound.playMove();
          setGame((prev) => (prev ? resolvePoorUnfortunateSoulsStep(prev, choice) : prev));
        }}
        onConfirmFlotsamJetsamMove={(heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveFlotsamJetsamMove(prev, heroUid, toLocIdx) : prev));
        }}
        onConfirmCrownActivateFate={(mode) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveCrownActivateFate(prev, mode) : prev));
        }}
        onConfirmMortalityPotion={(locIdx, heroUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveMortalityPotion(prev, locIdx, heroUid) : prev));
        }}
        onConfirmAchillesHeel={(locIdx, heroUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveAchillesHeel(prev, locIdx, heroUid) : prev));
        }}
        onConfirmGetReadyRumble={(fromLocIdx, titanUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveGetReadyRumble(prev, fromLocIdx, titanUid, toLocIdx) : prev
          );
        }}
        onConfirmPlanetsAlign={(titanUids) => {
          sound.playPower();
          setGame((prev) => (prev ? resolvePlanetsAlign(prev, titanUids) : prev));
        }}
        onConfirmChariotMove={(toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveChariotMove(prev, toLocIdx) : prev));
        }}
        onConfirmChariotAction={(slotId) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveChariotAction(prev, slotId) : prev));
        }}
        onSkipChariotAction={() => {
          setGame((prev) => (prev ? skipChariotAction(prev) : prev));
        }}
        onConfirmPyrosUntrap={(titanUid) => {
          sound.playPower();
          setGame((prev) => (prev ? resolvePyrosUntrap(prev, titanUid) : prev));
        }}
        onConfirmStratosMoveHero={(heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveStratosMoveHero(prev, heroUid, toLocIdx) : prev));
        }}
        onConfirmPainMoveHero={(heroUid) => {
          sound.playMove();
          setGame((prev) => (prev ? resolvePainMoveHero(prev, heroUid) : prev));
        }}
        onConfirmRageMoveHero={(fromLocIdx, heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveRageMoveHero(prev, fromLocIdx, heroUid, toLocIdx) : prev
          );
        }}
        onConfirmBrewPoison={(amount) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveBrewPoison(prev, amount) : prev));
        }}
        onConfirmTakeABite={(heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveTakeABite(prev, heroUid) : prev));
        }}
        onConfirmBlackMagic={(source, cardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveBlackMagic(prev, source, cardUid) : prev));
        }}
        onConfirmThunderbolt={(ingredientDefId) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveThunderbolt(prev, ingredientDefId) : prev));
        }}
        onConfirmScreamOfFright={(fromLocIdx, heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev
              ? resolveScreamOfFright(prev, fromLocIdx, [{ heroUid, toLocIdx }])
              : prev
          );
        }}
        onConfirmBlackOfNightAction={(targetSlotId) => {
          sound.playPower();
          setGame((prev) =>
            prev ? resolveBlackOfNightAction(prev, targetSlotId) : prev
          );
        }}
        onConfirmMagicTomesPick={(chosenUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveMagicTomesPick(prev, chosenUid) : prev));
        }}
        onConfirmHuntsmanMove={(toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveHuntsmanMove(prev, toLocIdx) : prev));
        }}
        onConfirmVanityScry={(discardUids, keepUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveVanityScry(prev, discardUids, keepUids) : prev));
        }}
        onSkipSleepySecondFate={() => {
          setGame((prev) => (prev ? skipSleepySecondFate(prev) : prev));
        }}
        onConfirmShadowManEscort={(bringShadowMan) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveShadowManEscort(prev, bringShadowMan) : prev));
        }}
        onConfirmFrogFormAttach={(locIdx, heroUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveFrogFormAttach(prev, locIdx, heroUid) : prev));
        }}
        onConfirmTheCardsWillTell={(chosenCardUid) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveTheCardsWillTellStep(prev, chosenCardUid) : prev));
        }}
        onConfirmSleightOfHandPick={(chosenCardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveSleightOfHandPick(prev, chosenCardUid) : prev));
        }}
        onConfirmEudoraOpponent={(opponentIndex) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveEudoraOpponentSelect(prev, opponentIndex) : prev));
        }}
        onConfirmIllusionPowderClean={(chosenCardUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveIllusionPowderClean(prev, chosenCardUids) : prev));
        }}
        onConfirmLawrenceMove={(moveLawrence) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveLawrenceMove(prev, moveLawrence) : prev));
        }}
        onConfirmVoodooDollsMoveHero={(fromLocIdx, heroUid) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveVoodooDollsMoveHero(prev, fromLocIdx, heroUid) : prev));
        }}
        onConfirmCaneAction={(locationIndex, slotId) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveCaneAction(prev, locationIndex, slotId) : prev));
        }}
        onConfirmTerrorRecover={(recoverCardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveTerrorRecover(prev, recoverCardUid) : prev));
        }}
        onConfirmDesperationPick={(fortuneCardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveDesperationPick(prev, fortuneCardUid) : prev));
        }}
        onConfirmLouisOpponent={(opponentIndex) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveLouisOpponentSelect(prev, opponentIndex) : prev));
        }}
        onConfirmLouisFortunePick={(cardUid) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveLouisFortunePick(prev, cardUid) : prev));
        }}
        onConfirmFacilierScryFortune={(toFortuneUids, orderedDeckUids) => {
          sound.playFate();
          setGame((prev) =>
            prev ? resolveFacilierScryFortune(prev, toFortuneUids, orderedDeckUids) : prev
          );
        }}
        onConfirmOliviaOpponent={(opponentIndex) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveOliviaOpponentSelect(prev, opponentIndex) : prev));
        }}
        onConfirmGearsDiscount={(selectedGearUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveGearsDiscount(prev, selectedGearUids) : prev));
        }}
        onConfirmCaptureHero={(fromLocIdx, heroUid) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveCaptureHero(prev, fromLocIdx, heroUid) : prev));
        }}
        onConfirmGreatestCriminalMind={(choice) => {
          if (choice === 'power') sound.playPower();
          else sound.playCard();
          setGame((prev) => (prev ? resolveGreatestCriminalMind(prev, choice) : prev));
        }}
        onConfirmFeliciaPenalty={(choice) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveFeliciaPenalty(prev, choice) : prev));
        }}
        onConfirmRuffiansBonusAction={(slotId) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveRuffiansBonusAction(prev, slotId) : prev));
        }}
        onSkipRuffiansBonusAction={() => {
          setGame((prev) => (prev ? skipRuffiansBonusAction(prev) : prev));
        }}
        onConfirmAirshipActivate={(toLocIdx, passenger) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveAirshipActivate(prev, toLocIdx, passenger) : prev
          );
        }}
        onDismissFidgetsListResult={() => {
          setGame((prev) => (prev ? dismissFidgetsListResult(prev) : prev));
        }}
        onConfirmExtravagantPickItem={(itemUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveExtravagantPickItem(prev, itemUid) : prev));
        }}
        onConfirmBasilDiscardItem={(itemRef) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveBasilDiscardItem(prev, itemRef) : prev));
        }}
        onConfirmInjusticeScry={(decisions) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveInjusticeScry(prev, decisions) : prev));
        }}
        onConfirmShenziFreeHyena={(hyenaCardUid, locIdx) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveShenziFreeHyena(prev, hyenaCardUid, locIdx) : prev));
        }}
        onConfirmStampedeMoveHero={(heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveStampedeMoveHero(prev, heroUid, toLocIdx) : prev));
        }}
        onConfirmFeedingFrenzy={(targetLocIdx, hyenaUids) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveFeedingFrenzy(prev, targetLocIdx, hyenaUids) : prev));
        }}
        onConfirmBePreparedPick={(selectedCardUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveBePreparedPick(prev, selectedCardUids) : prev));
        }}
        onConfirmStickWithMeChoose={(locIdx, slotId) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveStickWithMeChoose(prev, locIdx, slotId) : prev));
        }}
        onConfirmWhisperPick={(fateCardUid, targetLocIdx, extras) => {
          sound.playFate();
          setGame((prev) =>
            prev ? resolveWhisperPick(prev, fateCardUid, targetLocIdx, extras) : prev
          );
        }}
        onConfirmLongLiveTheKingPick={(heroUid, targetLocIdx) => {
          sound.playFate();
          setGame((prev) =>
            prev ? resolveLongLiveTheKingPick(prev, heroUid, targetLocIdx) : prev
          );
        }}
        onConfirmYzmaPickFateDeck={(deckIndex) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveYzmaPickFateDeck(prev, deckIndex) : prev));
        }}
        onDismissYzmaEavesdrop={() => {
          setGame((prev) => (prev ? dismissYzmaEavesdrop(prev) : prev));
        }}
        onDismissYzmaAfterThem={() => {
          setGame((prev) => (prev ? dismissYzmaAfterThemResult(prev) : prev));
        }}
        onDismissYzmaSmash={() => {
          setGame((prev) => (prev ? dismissYzmaSmashResult(prev) : prev));
        }}
        onConfirmYzmaCruelIrony={(effectCardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveYzmaCruelIronyPick(prev, effectCardUid) : prev));
        }}
        onConfirmYzmaFinishJob={(fromLocIdx, allyUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveYzmaFinishJobMove(prev, fromLocIdx, allyUid, toLocIdx) : prev
          );
        }}
        onConfirmYzmaBeautySleep={(action, moveArgs) => {
          if (action === 'gain_power') sound.playPower();
          else if (action === 'move_hero') sound.playMove();
          else if (action === 'draw_cards') sound.playCard();
          setGame((prev) =>
            prev ? resolveYzmaBeautySleepChoice(prev, action, moveArgs) : prev
          );
        }}
        onConfirmYzmaFerocityDefeat={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveYzmaFerocityDefeat(prev, locIdx, heroUid) : prev));
        }}
        onConfirmCruellaCapturePuppy={(tokenId) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveCruellaCapturePuppy(prev, tokenId) : prev));
        }}
        onConfirmCruellaSpottedReveal={(tokenId) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveCruellaSpottedReveal(prev, tokenId) : prev));
        }}
        onConfirmCruellaAddPuppySupply={(tokenId) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveCruellaAddPuppySupply(prev, tokenId) : prev));
        }}
        onConfirmCruellaHoraceChoice={(mode) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveCruellaHoraceChoice(prev, mode) : prev));
        }}
        onConfirmCruellaRoadsterPuppies={(tokenIds) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveCruellaRoadsterMovePuppies(prev, tokenIds) : prev));
        }}
        onConfirmCruellaTelephone={(allyUid, targetLocIdx) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveCruellaTelephonePick(prev, allyUid, targetLocIdx) : prev));
        }}
        onConfirmCruellaYouIdiots={(choice) => {
          if (choice.mode === 'move_ally') sound.playMove();
          else sound.playCard();
          setGame((prev) => (prev ? resolveCruellaYouIdiots(prev, choice) : prev));
        }}
        onConfirmCruellaThatDevilWoman={(fromLocIdx, heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveCruellaThatDevilWoman(prev, fromLocIdx, heroUid, toLocIdx) : prev
          );
        }}
        onConfirmCruellaDevilTakeIt={(targetCardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveCruellaDevilTakeIt(prev, targetCardUid) : prev));
        }}
        onConfirmCruellaGetJobDone={(locIdx, targetCardUid) => {
          sound.playPower();
          setGame((prev) =>
            prev ? resolveCruellaGetJobDoneActivate(prev, locIdx, targetCardUid) : prev
          );
        }}
        onConfirmCruellaDevilishDefeat={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveCruellaDevilishDefeat(prev, locIdx, heroUid) : prev));
        }}
        onConfirmGothelRoyalGuardMove={(heroUid) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveGothelRoyalGuardMove(prev, heroUid) : prev));
        }}
        onConfirmGothelStabbingtonRapunzel={(moveToTower) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveGothelStabbingtonRapunzel(prev, moveToTower) : prev));
        }}
        onConfirmGothelCrownChoice={(choice) => {
          sound.playPower();
          setGame((prev) => (prev ? resolveGothelCrownChoice(prev, choice) : prev));
        }}
        onConfirmGothelRecoverDiscard={(targetCardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveGothelRecoverDiscard(prev, targetCardUid) : prev));
        }}
        onConfirmGothelLetDownHair={(stepsTowardTower) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveGothelLetDownHair(prev, stepsTowardTower) : prev));
        }}
        onConfirmGothelDuplicityDefeat={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveGothelDuplicityDefeat(prev, locIdx, heroUid) : prev));
        }}
        onConfirmPeteBanditExtra={(playSecond, cardUid, locIdx) => {
          if (playSecond) sound.playCard();
          setGame((prev) =>
            prev ? resolvePeteBanditExtra(prev, playSecond, cardUid, locIdx) : prev
          );
        }}
        onConfirmPeteHorseMove={(targetUid, toLocIdx) => {
          if (targetUid) sound.playMove();
          setGame((prev) => (prev ? resolvePeteHorseMove(prev, targetUid, toLocIdx) : prev));
        }}
        onConfirmPeteParrotRecover={(cardUid) => {
          if (cardUid) sound.playCard();
          setGame((prev) => (prev ? resolvePeteParrotRecover(prev, cardUid) : prev));
        }}
        onConfirmPeteSneakyPeteScry={(discardUids, returnOrderUids) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolvePeteSneakyPeteScry(prev, discardUids, returnOrderUids) : prev
          );
        }}
        onConfirmPeteAirStrikeSelect={(heroUid, destLocIdx) => {
          sound.playVanquish();
          setGame((prev) =>
            prev ? resolvePeteAirStrikeSelect(prev, heroUid, destLocIdx) : prev
          );
        }}
        onConfirmPeteCricketMove={(toLocIdx, passengerUid) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolvePeteCricketMove(prev, toLocIdx, passengerUid) : prev
          );
        }}
        onConfirmPeteMischiefRecover={(cardUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolvePeteMischiefRecover(prev, cardUid) : prev));
        }}
        onConfirmPeteOutrageMove={(destLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolvePeteOutrageMove(prev, destLocIdx) : prev));
        }}
        onConfirmMimNotCheatingOrder={(swapOrder) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveMimNotCheatingOrder(prev, swapOrder) : prev));
        }}
        onToggleMimBattleWitsCard={(cardUid) => {
          setGame((prev) => (prev ? toggleMimBattleWitsDiscardCard(prev, cardUid) : prev));
        }}
        onConfirmMimBattleWitsDiscard={() => {
          sound.playCard();
          setGame((prev) => (prev ? confirmMimBattleWitsDiscard(prev) : prev));
        }}
        onConfirmMimMakeRulesDefeat={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveMimMakeRulesDefeat(prev, locIdx, heroUid) : prev));
        }}
        onConfirmMimSportingChance={(cardUid) => {
          if (cardUid) sound.playCard();
          setGame((prev) => (prev ? resolveMimSportingChance(prev, cardUid) : prev));
        }}
        onConfirmGastonRemoveObstacle={(locationIndex) => {
          if (locationIndex !== null) sound.playPower();
          setGame((prev) => (prev ? resolveGastonRemoveObstacle(prev, locationIndex) : prev));
        }}
        onConfirmGastonReplaceObstacle={(locationIndex) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveGastonReplaceObstacle(prev, locationIndex) : prev));
        }}
        onConfirmGastonSwoon={(locationIndex, reward) => {
          if (reward === 'power') sound.playPower();
          else sound.playCard();
          setGame((prev) => (prev ? resolveGastonSwoon(prev, locationIndex, reward) : prev));
        }}
        onConfirmGastonIntimidatingAck={() => {
          setGame((prev) => (prev ? resolveGastonIntimidatingAck(prev) : prev));
        }}
        onConfirmGastonHuntersInstinct={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveGastonHuntersInstinct(prev, locIdx, heroUid) : prev));
        }}
        onConfirmGastonBeastPushAllies={(moves) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveGastonBeastPushAllies(prev, moves) : prev));
        }}
        onConfirmHkCauldronStartDiscard={(locIdx, allyUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveHkCauldronStartDiscard(prev, locIdx, allyUid) : prev));
        }}
        onConfirmHkPowerOfCauldronPremove={(locIdx, cauldronBornHandUid) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveHkPowerOfCauldronPremove(prev, locIdx, cauldronBornHandUid) : prev
          );
        }}
        onConfirmHkShowMeCauldron={(choice) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveHkShowMeCauldron(prev, choice) : prev));
        }}
        onConfirmHkBargain={(choice) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveHkBargain(prev, choice) : prev));
        }}
        onConfirmHkPigKeeper={(choice) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveHkPigKeeper(prev, choice) : prev));
        }}
        onConfirmHkOnlyMomentsItem={(itemUid, locIdx) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveHkOnlyMomentsItem(prev, itemUid, locIdx) : prev));
        }}
        onConfirmHkWitchesChoice={(choice, discardCardUids) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveHkWitchesChoice(prev, choice, discardCardUids) : prev));
        }}
        onConfirmHkGurgisHappyDayStep={() => {
          sound.playFate();
          setGame((prev) => (prev ? resolveHkGurgisHappyDayStep(prev) : prev));
        }}
        onConfirmHkReunitedPick={(heroUid, locIdx) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveHkReunitedPick(prev, heroUid, locIdx) : prev));
        }}
        onConfirmHkDoliMoveHero={(heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveHkDoliMoveHero(prev, heroUid, toLocIdx) : prev));
        }}
        onConfirmLtTrapHero={(locIdx, heroUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveLtTrapHeroSelect(prev, locIdx, heroUid) : prev));
        }}
        onConfirmLtKeyActivate={(fromLocIdx, heroUid) => {
          sound.playMove();
          setGame((prev) => (prev ? resolveLtKeyActivate(prev, fromLocIdx, heroUid) : prev));
        }}
        onConfirmLtInvitationPeek={(discardUid) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveLtInvitationPeek(prev, discardUid) : prev));
        }}
        onConfirmLtCaneRemoveSlipper={(locIdx) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveLtCaneRemoveSlipper(prev, locIdx) : prev));
        }}
        onConfirmLtThiefPick={(locIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) => (prev ? resolveLtThiefPick(prev, locIdx, heroUid) : prev));
        }}
        onConfirmLtNeverGoBackOrder={(orderedUids) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveLtNeverGoBackOrder(prev, orderedUids) : prev));
        }}
        onConfirmLtStillAChance={(mode) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveLtStillAChanceChoice(prev, mode) : prev));
        }}
        onConfirmLtAndOneMoreDiscard={(cardUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveLtAndOneMoreDiscard(prev, cardUids) : prev));
        }}
        onConfirmLtJaqDiscardItem={(itemUid) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveLtJaqDiscardItem(prev, itemUid) : prev));
        }}
        onConfirmLtViciousJokesPick={(chosenCardUid, targetLocIdx) => {
          sound.playFate();
          setGame((prev) =>
            prev ? resolveLtViciousJokesPick(prev, chosenCardUid, targetLocIdx) : prev
          );
        }}
        onConfirmLotsoBookworm={(powerToPay, heroLocIdx, heroUid) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveLotsoBookworm(prev, powerToPay, heroLocIdx, heroUid) : prev
          );
        }}
        onConfirmLotsoPatrolling={(heroLocIdx, heroUid) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveLotsoPatrollingPick(prev, heroLocIdx, heroUid) : prev
          );
        }}
        onConfirmLotsoNotAgeAppropriate={(kind, heroLocIdx, heroUid) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveLotsoNotAgeAppropriate(prev, kind, heroLocIdx, heroUid) : prev
          );
        }}
        onConfirmLotsoOriginalFactoryDest={(destLocIdx) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveLotsoOriginalFactoryDest(prev, destLocIdx) : prev
          );
        }}
        onConfirmLotsoBigBabyPlace={(locIdx) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveLotsoBigBabyPlace(prev, locIdx) : prev));
        }}
        onConfirmLotsoStretchMove={(kind, heroUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveLotsoStretchMove(prev, kind, heroUid, toLocIdx) : prev
          );
        }}
        onConfirmLotsoWheresYourKidPick={(locIdx, heroUid) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveLotsoWheresYourKidPick(prev, locIdx, heroUid) : prev
          );
        }}
        onConfirmSynZeroPointAttach={(heroLocIdx, heroUid) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveSyndromeZeroPointAttach(prev, heroLocIdx, heroUid) : prev
          );
        }}
        onConfirmSynContainmentPick={(heroLocIdx, heroUid) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveSyndromeContainmentUnit(prev, heroLocIdx, heroUid) : prev
          );
        }}
        onConfirmSynIdentPlease={(targetKind, fromLocIdx, cardUid, toLocIdx) => {
          sound.playMove();
          setGame((prev) =>
            prev
              ? resolveSyndromeIdentificationPlease(prev, targetKind, fromLocIdx, cardUid, toLocIdx)
              : prev
          );
        }}
        onConfirmSynMonologuingDiscard={(cardUids) => {
          sound.playFate();
          setGame((prev) =>
            prev ? resolveSyndromeMonologuingDiscard(prev, cardUids) : prev
          );
        }}
        onConfirmSynBioProbeDefeat={(heroLocIdx, heroUid) => {
          sound.playVanquish();
          setGame((prev) =>
            prev ? resolveSyndromeBioProbeDefeat(prev, heroLocIdx, heroUid) : prev
          );
        }}
        onConfirmSyn15YearsPlace={(destLocIdx) => {
          sound.playFate();
          setGame((prev) =>
            prev ? resolveSyndrome15YearsPlace(prev, destLocIdx) : prev
          );
        }}
        onConfirmSynTeamworkOrder={(orderedCardUids) => {
          sound.playFate();
          setGame((prev) =>
            prev ? resolveSyndromeTeamworkOrder(prev, orderedCardUids) : prev
          );
        }}
        onOogieDiceReroll={(cheatCardUid, dieIndex) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveOogieDiceReroll(prev, cheatCardUid, dieIndex) : prev
          );
        }}
        onOogieDiceSetResult={(die0, die1) => {
          setGame((prev) =>
            prev ? resolveOogieDiceSetResult(prev, die0, die1) : prev
          );
        }}
        onOogieDiceConfirm={() => {
          sound.playCard();
          setGame((prev) => (prev ? resolveOogieDiceConfirm(prev) : prev));
        }}
        onOogieMakingChristmastimeAction={(locationIndex, actionSlotId) => {
          sound.playCard();
          setGame((prev) =>
            prev
              ? resolveOogieMakingChristmastimeAction(prev, locationIndex, actionSlotId)
              : prev
          );
        }}
        onOogieBaggedHimPick={(chosenDiscardUid) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveOogieBaggedHimPick(prev, chosenDiscardUid) : prev
          );
        }}
        onOogieBatsRecover={(chosenAllyUid) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveOogieBatsRecover(prev, chosenAllyUid) : prev));
        }}
        onOogieBathtubActivate={(destLocIdx, allyUids) => {
          sound.playMove();
          setGame((prev) =>
            prev ? resolveOogieBathtubActivate(prev, destLocIdx, allyUids) : prev
          );
        }}
        onOogieTrickOrTreatSteal={(victimPlayerIndex) => {
          sound.playPower();
          setGame((prev) =>
            prev ? resolveOogieTrickOrTreatSteal(prev, victimPlayerIndex) : prev
          );
        }}
        onOogieSantaDiscard={(discardUids) => {
          sound.playCard();
          setGame((prev) => (prev ? resolveOogieSantaDiscard(prev, discardUids) : prev));
        }}
        onOogieMayorPlaceHero={(destLocIdx) => {
          sound.playFate();
          setGame((prev) => (prev ? resolveOogieMayorPlaceHero(prev, destLocIdx) : prev));
        }}
        onOogieSetThingsRight={(cardUidToBanish) => {
          sound.playFate();
          setGame((prev) =>
            prev ? resolveOogieSetThingsRight(prev, cardUidToBanish) : prev
          );
        }}
        onResolveVillainChoice={(optionId) => {
          sound.playCard();
          setGame((prev) =>
            prev ? resolveNewVillainChoice(prev, optionId) : prev
          );
        }}
      />

      {/* Local Pass-and-Play Turn Handoff */}
      {game.phase === 'handoff' && shellState === 'playing' && (
        <LocalHandoffModal
          nextPlayerName={game.players[game.activePlayerIndex].name}
          villainId={game.players[game.activePlayerIndex].villainId}
          onReady={() => setGame((prev) => (prev ? confirmLocalHandoff(prev) : prev))}
        />
      )}

      {/* Fate & Discard Deck Gallery */}
      {deckGalleryTab && (
        <DeckGalleryModal
          player={viewedPlayer}
          initialTab={deckGalleryTab}
          onInspectCard={setInspectedCard}
          onClose={() => setDeckGalleryTab(null)}
        />
      )}

      {/* Opponent Fate Card Spotlight */}
      {fateSpotlight && (
        <OpponentFateRevealModal
          actorName={fateSpotlight.actorName}
          card={fateSpotlight.card}
          summary={fateSpotlight.summary}
          onDismiss={() => setFateSpotlight(null)}
        />
      )}

      {/* Card Detail Inspector */}
      {inspectedCard && (
        <CardInspectModal
          payload={inspectedCard}
          onClose={() => setInspectedCard(null)}
          onQuickPlay={handleQuickPlayFromInspect}
        />
      )}

      {/* Rules & Villain Guide */}
      {showGuide && (
        <RulesGuideModal
          activeVillainId={handOwner.villainId}
          onClose={() => setShowGuide(false)}
        />
      )}

      {/* Pause Modal */}
      {shellState === 'paused' && (
        <PauseModal
          onResume={() => setShellState('playing')}
          onRestart={handleRestartMatch}
          onReturnTitle={handleReturnToTitle}
          canRestart={onlineMySeatIndex === null || onlineMySeatIndex === 0}
        />
      )}

      {/* Game Over / Victory Modal */}
      {shellState === 'gameover' && (
        <GameOverModal
          game={game}
          onPlayAgain={handleRestartMatch}
          onReturnTitle={handleReturnToTitle}
          onlineMySeatIndex={onlineMySeatIndex}
          canPlayAgain={onlineMySeatIndex === null || onlineMySeatIndex === 0}
        />
      )}

      {/* Online Mid-Game Disconnection Overlay (Host Lost) */}
      {(shellState === 'playing' || shellState === 'paused') &&
        onlineMySeatIndex !== null &&
        onlineLobby?.status === 'error' && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Conexión perdida con la sala"
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/85"
          >
            <div className="w-full max-w-md rounded-xl bg-[#1A1324] border-2 border-red-400/60 shadow-2xl p-6 text-center space-y-4">
              <div className="text-xs font-display font-bold uppercase tracking-widest text-red-300">
                Conexión Interrumpida
              </div>
              <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                Se perdió la conexión con el anfitrión
              </h2>
              <p className="text-xs text-[#D5C9DD] leading-relaxed">
                {onlineLobby.errorMessage ??
                  'La sala en línea se ha cerrado o el anfitrión se ha desconectado.'}
              </p>
              <button
                type="button"
                onClick={handleReturnToTitle}
                className="w-full py-3 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
              >
                Volver al Menú Principal
              </button>
            </div>
          </div>
        )}
    </div>
  );
}
