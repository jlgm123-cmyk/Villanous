import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Eye, Lock, Shield, ShieldAlert, Sparkles, X } from 'lucide-react';
import {
  canBrewPoison,
  canMoveAllyCard,
  canPlayCard,
  canUseCane,
  canUseChariot,
  canUseCruellaWhateverItTakes,
  canUseRavenPreMove,
  canUseSheriffPreMove,
  canUseSirHissCoveredAction,
  controlsTalisman,
  countDistinctIngredientsPlayed,
  getActivatableCards,
  getAllyEffectiveStrength,
  getBashfulBrewTax,
  getCruellaCapturedTotal,
  getGastonRemainingObstacles,
  getHeroEffectiveStrength,
  getLocationActionStates,
  getMotherGothelTrust,
  getObjectiveProgress,
  getRapunzelLocationIndex,
  getScarSuccessionStrength,
  getTetRobotsInLaurasRoom,
  getTetSweetHeroesVanquished,
  getUrsulaLockLocationIndex,
  hasTetTortaInPlay,
  hasAliceBlockingMove,
  hasAnitaRogerAtLocation,
  hasArielBlockingMove,
  hasBelleInPlay,
  hasDocInRealm,
  hasFloraRevealingHand,
  hasHenWenInPlay,
  hasMamaOdieInRealm,
  hasNannyAtLocation,
  hasPascalAtLocation,
  hasPongoAtLocation,
  hasRafikiInRealm,
  hasRatiganBasilInRealm,
  hasRatiganMouseQueenInRealm,
  hasSimbaInRealm,
  hasTianaInRealm,
  hasUlfAtLocation,
  hasValidVanquish,
  findKronkInPlayer,
  getYzmaFateDecks,
  hasTipoOrChacaInRealm,
  isKuzcoInRealm,
  isMufasaInSuccession,
  isPlayerProtectedByFateToken,
  isRuleNewOrleansInFortunePile,
  getLotsoBuzzLocationIndex,
  getLotsoZeroStrengthHeroesInCaterpillar,
  canUpgradeSyndromeOmnidroid,
  getSyndromeMajorModificationCopies,
  getSyndromeOmnidroidName,
  getSyndromeOmnidroidStrength,
  hasFrozoneAtLocation,
  isSyndromeOmnidroidActiveOnVillainSide,
  isSyndromeOmnidroidBlockingLocation,
  makeSyndromeOmnidroidCard,
  canVillainMoveToLocation,
  getOogieHelloPenalty,
  hasOogieSallyInRealm,
  isOogieJackInPlay,
} from '../game/engine';
import { pluralize,  deVillano } from '../game/spanish';
import { ACTION_META, ASSETS, PETE_GOAL_DEFS, VILLAINS } from '../game/villains';
import type {
  ActionSlot,
  CardInstance,
  FateCardInstance,
  GameState,
  LocationState,
  PlayerState,
  VillainId,
} from '../game/types';
import { PuppyTokenTile } from './PuppyToken';
import { SmoothImage } from './SmoothImage';
import { ActionIcon, VillainPawn } from './VillainIcons';
import {
  FateCardView,
  VILLAIN_CARD_STYLE,
  VillainCardView,
  type InspectedCardPayload,
} from './GameCard';

const OFFICIAL_BOARD_LAYOUT: Record<
  string,
  { topY: string; bottomY: string; frameClass: string; moverTop: string; gridClass?: string }
> = {
  prince_john: {
    topY: '19.8%',
    bottomY: '67.8%',
    frameClass: 'top-[7.2%] bottom-[20.5%]',
    moverTop: '43.5%',
  },
  queen_of_hearts: {
    topY: '20.0%',
    bottomY: '68.0%',
    frameClass: 'top-[8.0%] bottom-[20.8%]',
    moverTop: '44.0%',
  },
  captain_hook: {
    topY: '20.5%',
    bottomY: '68.5%',
    frameClass: 'top-[8.5%] bottom-[19.8%]',
    moverTop: '44.5%',
  },
  maleficent: {
    topY: '20.0%',
    bottomY: '68.0%',
    frameClass: 'top-[8.2%] bottom-[20.8%]',
    moverTop: '44.0%',
  },
  jafar: {
    topY: '20.0%',
    bottomY: '68.0%',
    frameClass: 'top-[8.0%] bottom-[20.8%]',
    moverTop: '44.0%',
  },
  ursula: {
    topY: '20.0%',
    bottomY: '68.0%',
    frameClass: 'top-[8.0%] bottom-[20.8%]',
    moverTop: '44.0%',
  },
  hades: {
    topY: '20.0%',
    bottomY: '68.0%',
    frameClass: 'top-[8.0%] bottom-[20.8%]',
    moverTop: '44.0%',
  },
  evil_queen: {
    topY: '20.0%',
    bottomY: '68.0%',
    frameClass: 'top-[8.0%] bottom-[20.8%]',
    moverTop: '44.0%',
  },
  dr_facilier: {
    topY: '20.0%',
    bottomY: '68.0%',
    frameClass: 'top-[8.0%] bottom-[20.8%]',
    moverTop: '44.0%',
  },
  ratigan: {
    topY: '20.0%',
    bottomY: '68.0%',
    frameClass: 'top-[8.0%] bottom-[20.8%]',
    moverTop: '44.0%',
  },
  scar: {
    topY: '20.0%',
    bottomY: '68.0%',
    frameClass: 'top-[8.0%] bottom-[20.8%]',
    moverTop: '44.0%',
  },
  yzma: {
    topY: '19.5%',
    bottomY: '64.5%',
    frameClass: 'top-[7.8%] bottom-[22.5%]',
    moverTop: '42.0%',
  },
  cruella: {
    topY: '20.0%',
    bottomY: '66.0%',
    frameClass: 'top-[8.0%] bottom-[21.0%]',
    moverTop: '43.0%',
  },
  mother_gothel: {
    topY: '20.0%',
    bottomY: '66.0%',
    frameClass: 'top-[8.0%] bottom-[21.0%]',
    moverTop: '43.0%',
  },
  pete: {
    topY: '20.0%',
    bottomY: '66.5%',
    frameClass: 'top-[7.8%] bottom-[21.5%]',
    moverTop: '43.0%',
  },
  madam_mim: {
    topY: '19.8%',
    bottomY: '66.8%',
    frameClass: 'top-[7.8%] bottom-[21.5%]',
    moverTop: '43.0%',
  },
  gaston: {
    topY: '19.8%',
    bottomY: '67.5%',
    frameClass: 'top-[7.6%] bottom-[21.2%]',
    moverTop: '43.8%',
  },
  horned_king: {
    topY: '19.8%',
    bottomY: '67.0%',
    frameClass: 'top-[7.6%] bottom-[21.4%]',
    moverTop: '43.5%',
  },
  lady_tremaine: {
    topY: '19.8%',
    bottomY: '67.0%',
    frameClass: 'top-[7.6%] bottom-[21.4%]',
    moverTop: '43.4%',
  },
  lotso: {
    topY: '21.0%',
    bottomY: '66.0%',
    frameClass: 'top-[7.0%] bottom-[22.0%]',
    moverTop: '43.5%',
  },
  syndrome: {
    topY: '20.5%',
    bottomY: '66.5%',
    frameClass: 'top-[7.4%] bottom-[21.6%]',
    moverTop: '43.5%',
  },
  oogie_boogie: {
    topY: '20.5%',
    bottomY: '66.5%',
    frameClass: 'top-[7.4%] bottom-[21.6%]',
    moverTop: '43.5%',
  },
  davy_jones: {
    topY: '20.5%',
    bottomY: '66.5%',
    frameClass: 'top-[7.4%] bottom-[21.6%]',
    moverTop: '43.5%',
  },
  ernesto_de_la_cruz: {
    topY: '20.5%',
    bottomY: '66.5%',
    frameClass: 'top-[7.4%] bottom-[21.6%]',
    moverTop: '43.5%',
  },
  king_candy: {
    topY: '20.5%',
    bottomY: '66.5%',
    frameClass: 'top-[7.4%] bottom-[21.6%]',
    moverTop: '43.5%',
  },
  prince_hans: {
    topY: '20.5%',
    bottomY: '66.5%',
    frameClass: 'top-[7.4%] bottom-[21.6%]',
    moverTop: '43.5%',
  },
  sanderson_sisters: {
    topY: '20.5%',
    bottomY: '66.5%',
    frameClass: 'top-[7.4%] bottom-[21.6%]',
    moverTop: '43.5%',
  },
  shere_khan: {
    topY: '20.5%',
    bottomY: '66.5%',
    frameClass: 'top-[7.4%] bottom-[21.6%]',
    moverTop: '43.5%',
  },
  tamatoa: {
    topY: '20.5%',
    bottomY: '66.5%',
    frameClass: 'top-[7.4%] bottom-[21.6%]',
    moverTop: '43.5%',
  },
  torta_evil_twin: {
    topY: '18.2%',
    bottomY: '75.5%',
    frameClass: 'top-[7.2%] bottom-[16.2%]',
    moverTop: '46.5%',
    gridClass: 'left-[14.8%] right-[2.2%]',
  },
};

export interface BoardSelectionConfig {
  title: string;
  hint: string;
  validLocationIndices?: number[];
  validHeroUids?: Set<string>;
  selectedHeroUid?: string | null;
  validCardUids?: Set<string>;
  selectedCardUids?: Set<string>;
  onSelectLocation?: (locIdx: number) => void;
  onSelectHero?: (locIdx: number, hero: FateCardInstance) => void;
  onSelectBoardCard?: (locIdx: number, card: CardInstance) => void;
  confirmLabel?: string;
  confirmDisabled?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

interface RealmBoardProps {
  game: GameState;
  player: PlayerState;
  isInteractiveOwner: boolean;
  boardSelection?: BoardSelectionConfig | null;
  onMoveToLocation: (locationIndex: number) => void;
  onTriggerAction: (slotId: string) => void;
  onInspectCard: (payload: InspectedCardPayload) => void;
  onOpenSheriffPreMove?: () => void;
  onOpenRavenPreMove?: () => void;
  onOpenChariotMove?: () => void;
  onOpenCaneAction?: () => void;
  onInspectFortunePile?: () => void;
  onInspectSuccessionPile?: () => void;
  onInspectMerlinDeck?: () => void;
  onRemoveHeroDisguise?: (locationIndex: number, heroUid: string) => void;
  onUpgradeOmnidroid?: (destLocIdx?: number) => void;
}

function ReliableBoardImage({
  src,
  alt,
  villainName,
}: {
  src: string;
  alt: string;
  villainName: string;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  const checkLoaded = useCallback((el: HTMLImageElement | null) => {
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  useLayoutEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div
      className={`relative w-full rounded-lg overflow-hidden bg-[#140F1C] ${
        loaded ? '' : 'aspect-[32/10]'
      }`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-gradient-to-r from-[#191324] via-[#221A30] to-[#191324] animate-pulse text-[#E5D5B0]"
        >
          <span className="font-display text-sm font-bold tracking-wide">
            Cargando Reino {deVillano(villainName)}...
          </span>
        </div>
      )}
      <img
        ref={(el) => {
          imgRef.current = el;
          checkLoaded(el);
        }}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`w-full h-auto block rounded-lg select-none transition-opacity duration-200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

function getLocationPanoramaStyle(villainId: VillainId, locIndex: number) {
  const muralUrl = ASSETS.realmMurals[villainId];
  if (villainId === 'captain_hook') {
    const xPositions = ['7.5%', '35.8%', '64.2%', '92.5%'];
    return {
      backgroundImage: `url(${muralUrl})`,
      backgroundSize: '464% 126%',
      backgroundPosition: `${xPositions[locIndex] ?? '50%'} 50%`,
    };
  }
  const xPositions = ['0%', '33.333%', '66.666%', '100%'];
  return {
    backgroundImage: `url(${muralUrl})`,
    backgroundSize: '400% 100%',
    backgroundPosition: `${xPositions[locIndex] ?? '50%'} 50%`,
  };
}

function isActionUsableNow(
  player: PlayerState,
  slot: ActionSlot
): { usable: boolean; hint?: string } {
  switch (slot.type) {
    case 'gain_power':
      return { usable: true };
    case 'play_card': {
      if (player.hand.length === 0) {
        return { usable: false, hint: 'Sin cartas en mano' };
      }
      const hasPlayable = player.hand.some((c) => canPlayCard(player, c).ok);
      return hasPlayable
        ? { usable: true }
        : { usable: false, hint: 'No tienes cartas jugables ahora mismo' };
    }
    case 'fate':
      return { usable: true };
    case 'vanquish':
      return hasValidVanquish(player)
        ? { usable: true }
        : { usable: false, hint: 'Necesitas Aliados con suficiente Fuerza junto a un Héroe' };
    case 'move_item_ally':
      if (hasAliceBlockingMove(player)) {
        return { usable: false, hint: 'Alicia impide mover Aliados u Objetos' };
      }
      if (hasArielBlockingMove(player)) {
        return { usable: false, hint: 'Ariel impide mover Aliados u Objetos' };
      }
      return player.locations.some(
        (l, li) =>
          !l.locked &&
          !hasFrozoneAtLocation(l) &&
          (l.allies.some((a) => canMoveAllyCard(l, a, player)) ||
            l.items.length > 0 ||
            isSyndromeOmnidroidActiveOnVillainSide(player, li))
      )
        ? { usable: true }
        : { usable: false, hint: 'No tienes Aliados, Titanes u Objetos movibles en el Reino' };
    case 'move_hero':
      return player.locations.some((l) => l.heroes.length > 0)
        ? { usable: true }
        : { usable: false, hint: 'No hay Héroes en tu Reino' };
    case 'activate':
      return getActivatableCards(player).length > 0
        ? { usable: true }
        : { usable: false, hint: 'No hay cartas activables en tu Reino' };
    case 'discard':
      return player.hand.length > 0
        ? { usable: true }
        : { usable: false, hint: 'Sin cartas para descartar' };
    case 'brew_poison': {
      const tax = getBashfulBrewTax(player);
      return canBrewPoison(player)
        ? { usable: true }
        : {
            usable: false,
            hint:
              tax > 0
                ? `Necesitas ${1 + tax} de Poder (Tímido añade +${tax} al coste)`
                : 'Necesitas 1 de Poder para destilar Veneno',
          };
    }
  }
}

export function RealmBoard({
  game,
  player,
  isInteractiveOwner,
  boardSelection,
  onMoveToLocation,
  onTriggerAction,
  onInspectCard,
  onOpenSheriffPreMove,
  onOpenRavenPreMove,
  onOpenChariotMove,
  onOpenCaneAction,
  onInspectFortunePile,
  onInspectSuccessionPile,
  onInspectMerlinDeck,
  onRemoveHeroDisguise,
  onUpgradeOmnidroid,
}: RealmBoardProps) {
  const villainDef = VILLAINS[player.villainId];
  const cardStyle = VILLAIN_CARD_STYLE[player.villainId];
  const officialBoardUrl =
    player.villainId === 'prince_hans' && player.phBoardFrozen
      ? ASSETS.princeHansFrozenBoard
      : ASSETS.officialBoards[player.villainId];
  const officialMoverUrl = ASSETS.movers[player.villainId];
  const progress = getObjectiveProgress(player);
  const progressPct = Math.min(100, Math.round((progress.current / progress.target) * 100));

  const isMovePhase = isInteractiveOwner && game.phase === 'move' && !game.pending;
  const isActionsPhase = isInteractiveOwner && game.phase === 'actions' && !game.pending;
  const showSheriffPreMoveBtn = isInteractiveOwner && canUseSheriffPreMove(game) && Boolean(onOpenSheriffPreMove);
  const showRavenPreMoveBtn = isInteractiveOwner && canUseRavenPreMove(game) && Boolean(onOpenRavenPreMove);
  const showChariotBtn = isInteractiveOwner && canUseChariot(game) && Boolean(onOpenChariotMove);
  const showCaneBtn = isInteractiveOwner && canUseCane(game) && Boolean(onOpenCaneAction);
  const floraActive = hasFloraRevealingHand(player);
  const dragonShieldCount = player.dragonFormFateBonusCount ?? 0;
  const canStayHere =
    isMovePhase &&
    Boolean(player.canStayAtCurrentLocationThisTurn || player.tmCanStayThisTurn) &&
    player.currentLocation >= 0;
  const sirHissActiveHere =
    isActionsPhase &&
    player.currentLocation >= 0 &&
    canUseSirHissCoveredAction(player, player.currentLocation);
  const whateverItTakesHere =
    isActionsPhase &&
    player.currentLocation >= 0 &&
    canUseCruellaWhateverItTakes(player, player.currentLocation);

  const [inspectedPeteGoalIdx, setInspectedPeteGoalIdx] = useState<number | null>(null);

  useEffect(() => {
    setInspectedPeteGoalIdx(null);
  }, [player.villainId, player.name]);

  useEffect(() => {
    if (inspectedPeteGoalIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        setInspectedPeteGoalIdx(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [inspectedPeteGoalIdx]);

  const renderMoverToken = (compact = false, fillCorridor = false) => {
    if (officialMoverUrl) {
      return (
        <div
          className={`pointer-events-none relative rounded-full overflow-hidden border-2 lg:border-[3px] border-[#F7D67C] bg-[#161006] shadow-[0_10px_24px_rgba(0,0,0,0.92),0_0_20px_rgba(245,206,107,0.62)] animate-float-slow shrink-0 ${
            fillCorridor
              ? 'h-full max-h-[112px] aspect-square'
              : compact
                ? 'w-14 h-14 sm:w-16 sm:h-16 lg:w-[74px] lg:h-[74px]'
                : 'w-16 h-16 sm:w-[76px] sm:h-[76px] lg:w-[92px] lg:h-[92px]'
          }`}
          aria-label={
            isInteractiveOwner ? 'Tu ficha está aquí' : `Ficha ${deVillano(villainDef.name)}`
          }
        >
          <SmoothImage
            src={officialMoverUrl}
            alt={`Ficha ${deVillano(villainDef.name)}`}
            className="w-full h-full object-cover scale-[1.34]"
          />
        </div>
      );
    }

    return (
      <div
        className={`pointer-events-none relative flex items-center justify-center shrink-0 ${
          fillCorridor ? 'h-full max-h-[112px] aspect-square' : ''
        }`}
        aria-label={isInteractiveOwner ? 'Tu ficha está aquí' : `Ficha ${deVillano(villainDef.name)}`}
      >
        <div
          aria-hidden="true"
          className="absolute w-14 h-5 -bottom-1 rounded-full blur-sm"
          style={{ backgroundColor: cardStyle.glow }}
        />
        <VillainPawn
          villainId={player.villainId}
          accent={villainDef.theme.accent}
          className={`relative z-10 animate-float-slow drop-shadow-[0_8px_14px_rgba(0,0,0,0.9)] ${
            fillCorridor ? 'h-[92%] w-auto' : 'w-14 h-[72px]'
          }`}
        />
      </div>
    );
  };

  // Interactive transparent-until-active medallion overlay aligned directly on top of official printed board circles
  const renderOfficialBoardMedallionOverlay = (
    slot: ActionSlot,
    blocked: boolean,
    used: boolean,
    viaSirHiss: boolean,
    viaHansAdjacent: boolean,
    isCurrentLoc: boolean,
    posStyle: { left: string; top: string }
  ) => {
    const meta = ACTION_META[slot.type];
    const usability = isActionUsableNow(player, slot);
    const effectiveBlocked = blocked && !viaSirHiss;
    const activeLocScope = isCurrentLoc || viaHansAdjacent;
    const clickable = isActionsPhase && activeLocScope && !effectiveBlocked && !used && usability.usable;
    const dimmedUnavailable =
      isActionsPhase && activeLocScope && !effectiveBlocked && !used && !usability.usable;
    const caption =
      slot.type === 'gain_power' ? `+${slot.amount ?? 1} Poder` : meta.shortLabel;
    // Place labels ABOVE each medallion so top labels stay clear of the mover pawn and bottom labels never overlap printed location titles
    const labelPosClass = slot.position === 'top' ? '-top-4 lg:-top-4.5' : '-top-3.5 lg:-top-4';

    return (
      <button
        key={slot.id}
        type="button"
        disabled={!clickable}
        onClick={() => clickable && onTriggerAction(slot.id)}
        style={posStyle}
        title={
          effectiveBlocked
            ? `${meta.label} — Cubierta por Héroe`
            : viaSirHiss
              ? `${meta.label} — Disponible ${player.villainId === 'cruella' ? 'por Cueste lo que Cueste' : 'gracias a Sir Hiss'}`
              : viaHansAdjacent
                ? `${meta.label} — Disponible por Tan Desesperada por Amor (locación adyacente)`
                : used
                  ? `${meta.label} — Ya realizada este turno`
                  : !usability.usable && activeLocScope
                    ? `${meta.label} — ${usability.hint}`
                    : `${meta.label}: ${meta.description}`
        }
        aria-label={`${meta.label}${slot.amount ? ` +${slot.amount}` : ''}${
          effectiveBlocked
            ? ' (bloqueada por Héroe)'
            : used
              ? ' (usada)'
              : viaSirHiss
                ? player.villainId === 'cruella'
                  ? ' (vía Cueste lo que Cueste)'
                  : ' (vía Sir Hiss)'
                : viaHansAdjacent
                  ? ' (locación adyacente — Tan Desesperada por Amor)'
                  : dimmedUnavailable && usability.hint
                    ? ` (${usability.hint})`
                    : ''
        }`}
        className={`group absolute -translate-x-1/2 -translate-y-1/2 w-[25.5%] aspect-square rounded-full flex items-center justify-center transition-all duration-150 ${
          clickable
            ? viaSirHiss
              ? 'cursor-pointer bg-[#0F2E24]/35 border-[2.5px] border-[#6EE7B7] shadow-[0_0_16px_rgba(110,231,183,0.85)] hover:scale-105 animate-action-ring z-40'
              : viaHansAdjacent
                ? 'cursor-pointer bg-[#0B2A4A]/45 border-[2.5px] border-[#7DD3FC] shadow-[0_0_16px_rgba(125,211,252,0.85)] hover:scale-105 animate-action-ring z-40'
                : 'cursor-pointer bg-[#F5CE6B]/18 border-[2.5px] border-[#FCE293] shadow-[0_0_16px_rgba(245,206,107,0.8)] hover:scale-105 animate-action-ring z-25'
            : used
              ? 'cursor-default bg-[#0D281D]/82 border-2 border-[#4ADE80] text-[#86EFAC] z-20'
              : effectiveBlocked
                ? 'cursor-default bg-black/30 opacity-40 z-10'
                : dimmedUnavailable
                  ? 'cursor-not-allowed bg-[#0D0A14]/55 border border-white/25 opacity-60 z-15'
                  : 'cursor-default bg-transparent hover:bg-white/5 z-10'
        }`}
      >
        {used && <Check className="w-4 h-4 lg:w-6 lg:h-6 stroke-[2.8] drop-shadow" />}
        {clickable && (
          <span
            className={`pointer-events-none absolute ${labelPosClass} left-1/2 -translate-x-1/2 z-30 px-1.5 py-[1px] rounded text-[8.5px] lg:text-[9.5px] font-bold leading-tight shadow-md whitespace-nowrap ${
              viaSirHiss
                ? 'bg-[#34D399] text-[#072017]'
                : viaHansAdjacent
                  ? 'bg-[#7DD3FC] text-[#082036]'
                  : 'bg-[#E5B84B] text-[#140E18]'
            }`}
          >
            {viaSirHiss
              ? `${player.villainId === 'cruella' ? 'Cueste' : 'Sir Hiss'}: ${caption}`
              : viaHansAdjacent
                ? `Adyacente: ${caption}`
                : caption}
          </span>
        )}
      </button>
    );
  };

  // Authentic circular embossed Villainous action medallion (for procedural boards & mobile view)
  const renderCircularActionMedallion = (
    slot: ActionSlot,
    blocked: boolean,
    used: boolean,
    viaSirHiss: boolean,
    viaHansAdjacent: boolean,
    isCurrentLoc: boolean
  ) => {
    const meta = ACTION_META[slot.type];
    const usability = isActionUsableNow(player, slot);
    const effectiveBlocked = blocked && !viaSirHiss;
    const activeLocScope = isCurrentLoc || viaHansAdjacent;
    const clickable = isActionsPhase && activeLocScope && !effectiveBlocked && !used && usability.usable;
    const caption =
      slot.type === 'gain_power' ? `+${slot.amount ?? 1} Poder` : meta.shortLabel;

    return (
      <button
        key={slot.id}
        type="button"
        disabled={!clickable}
        onClick={() => clickable && onTriggerAction(slot.id)}
        title={
          effectiveBlocked
            ? `${meta.label} — Cubierta por Héroe`
            : viaSirHiss
              ? `${meta.label} — Disponible ${player.villainId === 'cruella' ? 'por Cueste lo que Cueste' : 'gracias a Sir Hiss'}`
              : viaHansAdjacent
                ? `${meta.label} — Disponible por Tan Desesperada por Amor (locación adyacente)`
                : used
                  ? `${meta.label} — Ya realizada este turno`
                  : !usability.usable && activeLocScope
                    ? `${meta.label} — ${usability.hint}`
                    : `${meta.label}: ${meta.description}`
        }
        aria-label={`${meta.label}${slot.amount ? ` +${slot.amount}` : ''}${
          effectiveBlocked
            ? ' (bloqueada por Héroe)'
            : used
              ? ' (usada)'
              : viaHansAdjacent
                ? ' (locación adyacente)'
                : ''
        }`}
        className={`group flex flex-col items-center gap-0.5 select-none transition-transform duration-150 ${
          clickable ? 'cursor-pointer hover:scale-105' : 'cursor-default'
        } ${effectiveBlocked ? 'opacity-40' : ''}`}
      >
        <div
          className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-150 ${
            effectiveBlocked
              ? 'bg-[#17121D]/90 border-2 border-[#7E424A] text-[#9A7880] shadow-md'
              : used
                ? 'bg-[#12261E]/92 border-2 border-[#43B882] text-[#6EE7B7] shadow-md'
                : clickable
                  ? viaSirHiss
                    ? 'bg-[#112A22]/95 border-2 border-[#6EE7B7] text-[#D1FAE5] shadow-[0_0_14px_rgba(110,231,183,0.65)] animate-action-ring'
                    : viaHansAdjacent
                      ? 'bg-[#0B2A4A]/95 border-2 border-[#7DD3FC] text-[#E0F2FE] shadow-[0_0_14px_rgba(125,211,252,0.7)] animate-action-ring'
                      : 'bg-[#21182C]/95 border-2 border-[#F5CE6B] text-[#FFF1C2] shadow-[0_0_14px_rgba(245,206,107,0.55)] animate-action-ring'
                  : activeLocScope && isActionsPhase
                    ? 'bg-[#191422]/88 border-2 border-[#7E738A]/70 text-[#9D92AA] shadow-md'
                    : 'bg-[#16111E]/90 border-2 border-[#D4AF5A]/80 text-[#F4E3BC] shadow-[0_3px_10px_rgba(0,0,0,0.75)]'
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] rounded-full border border-white/15"
          />
          {used ? (
            <Check className="w-5 h-5 stroke-[2.5]" />
          ) : (
            <ActionIcon type={slot.type} amount={slot.amount} className="w-5 h-5" />
          )}
        </div>

        <span
          className={`px-1.5 py-[1px] rounded text-[9.5px] font-semibold leading-tight tracking-tight shadow-sm whitespace-nowrap ${
            effectiveBlocked
              ? 'bg-[#221016]/90 text-[#E59BA4]'
              : used
                ? 'bg-[#0F261D]/90 text-[#86EFAC]'
                : clickable
                  ? viaSirHiss
                    ? 'bg-[#34D399] text-[#072017]'
                    : viaHansAdjacent
                      ? 'bg-[#7DD3FC] text-[#082036]'
                      : 'bg-[#D9A73D] text-[#140E18]'
                  : 'bg-[#120E19]/88 text-[#EFE3C8]'
          }`}
        >
          {effectiveBlocked ? 'Cubierta' : used ? 'Hecha' : viaHansAdjacent ? `Ady: ${caption}` : caption}
        </span>
      </button>
    );
  };

  const renderTuckedCardsTray = (loc: LocationState, idx: number, isOfficialDesktop = false) => {
    const fateItemsList = loc.fateItems ?? [];
    const synOmnidroidVillainHere = isSyndromeOmnidroidActiveOnVillainSide(player, idx);
    const domainCardsCount =
      loc.curses.length +
      loc.allies.length +
      loc.items.length +
      fateItemsList.length +
      (synOmnidroidVillainHere ? 1 : 0);
    const usesOfficialCards =
      isOfficialDesktop &&
      (loc.curses.some((c) => Boolean(ASSETS.fullCardImages[c.defId])) ||
        loc.allies.some((c) => Boolean(ASSETS.fullCardImages[c.defId])) ||
        loc.items.some((c) => Boolean(ASSETS.fullCardImages[c.defId])) ||
        synOmnidroidVillainHere);
    const isCurrent = player.currentLocation === idx;
    const itemActionStates = isOfficialDesktop
      ? getLocationActionStates(player, idx).filter(
          (a) => a.slot.id.startsWith('item_action_') || a.slot.id.startsWith('mim_vanq_')
        )
      : [];

    return (
      <div
        className={`relative flex-1 min-h-[70px] px-2 py-2 bg-[#14101B]/95 light:bg-[#F7F0E1]/94 border-t-2 flex flex-col gap-1.5 ${
          isOfficialDesktop
            ? 'rounded-b-md border-x border-b border-white/10 light:border-[#B89047]/40'
            : `rounded-b-lg xl:rounded-none ${idx === 3 ? 'xl:rounded-br-lg' : ''}`
        }`}
        style={{ borderTopColor: `${cardStyle.boardTrim}55` }}
      >
        {/* Dynamic Card-granted Actions (Captain Hook Items & Madam Mim Transformations' Vanquish) */}
        {itemActionStates.length > 0 && (
          <div className="flex flex-wrap gap-1 pb-1 border-b border-white/10">
            {itemActionStates.map(({ slot, used }) => {
              const meta = ACTION_META[slot.type];
              const usability = isActionUsableNow(player, slot);
              const isMimVanq = slot.id.startsWith('mim_vanq_');
              const clickable = isActionsPhase && isCurrent && !used && usability.usable;
              const caption =
                slot.type === 'gain_power'
                  ? `+${slot.amount ?? 1} Poder`
                  : isMimVanq
                    ? 'Vencer (Transformación)'
                    : meta.shortLabel;
              return (
                <button
                  key={slot.id}
                  type="button"
                  data-testid={isMimVanq ? `mim-vanquish-btn-${idx}` : undefined}
                  disabled={!clickable}
                  onClick={() => clickable && onTriggerAction(slot.id)}
                  title={
                    used
                      ? `${meta.label} — Ya realizada este turno`
                      : !usability.usable && isCurrent
                        ? `${meta.label} — ${usability.hint}`
                        : isMimVanq
                          ? 'Acción de Vencer otorgada por Transformación de Mim'
                          : `Acción de Objeto: ${meta.label}`
                  }
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold transition-all ${
                    clickable
                      ? isMimVanq
                        ? 'bg-[#A855F7] hover:bg-[#C084FC] text-[#14091F] shadow-[0_0_12px_rgba(168,85,247,0.65)] cursor-pointer'
                        : 'bg-[#E5B84B] hover:bg-[#F5CE6B] text-[#140E18] shadow-[0_0_12px_rgba(245,206,107,0.55)] cursor-pointer'
                      : used
                        ? 'bg-[#10281E] border border-[#4ADE80]/70 text-[#86EFAC] cursor-default'
                        : isMimVanq
                          ? 'bg-[#221433] border border-[#A855F7]/45 text-[#D8B4FE] opacity-80 cursor-default'
                          : 'bg-[#211A2C] border border-[#C8A253]/40 text-[#CFC3AE] opacity-75 cursor-default'
                  }`}
                >
                  {used ? (
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  ) : (
                    <ActionIcon type={slot.type} amount={slot.amount} className="w-3 h-3" />
                  )}
                  <span>{used ? 'Hecha' : caption}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Puppy Tokens on this Cruella location */}
        {player.villainId === 'cruella' && (loc.puppyTokens?.length ?? 0) > 0 && (
          <div
            data-testid={`loc-puppies-${idx}`}
            className="flex flex-wrap items-center gap-1.5 pb-1.5 border-b border-white/10"
          >
            {(loc.puppyTokens ?? []).map((tok) => (
              <PuppyTokenTile key={tok.id} token={tok} size="xs" />
            ))}
            {hasPongoAtLocation(loc) && (
              <span className="text-[9.5px] font-semibold text-[#FCA5A5]">Pongo (no capturar)</span>
            )}
          </div>
        )}

        {/* Pete Goal Token at this location */}
        {player.villainId === 'pete' && loc.peteGoal && (() => {
          const isGoalVisible = loc.peteGoal.completed || loc.peteGoal.revealed || !player.isAi;
          return (
            <button
              type="button"
              data-testid={`pete-goal-${idx}`}
              onClick={() => setInspectedPeteGoalIdx(idx)}
              aria-label={`Ampliar objetivo ${isGoalVisible ? loc.peteGoal.name : 'Oculto'} en ${loc.name}`}
              title={`Pulsa para ver en grande: ${isGoalVisible ? loc.peteGoal.name : 'Objetivo Oculto'}`}
              className={`group w-full text-left flex items-center justify-between gap-1.5 px-2 py-1 rounded border text-[10px] cursor-pointer transition-all hover:brightness-115 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                loc.peteGoal.completed
                  ? 'bg-emerald-950/80 border-emerald-500/60 hover:border-emerald-400 text-emerald-200'
                  : loc.peteGoal.revealed
                    ? 'bg-zinc-900/90 border-amber-500/50 hover:border-amber-400 text-amber-100'
                    : 'bg-zinc-900/90 border-zinc-600/50 hover:border-amber-400/70 text-zinc-300'
              }`}
            >
              <div className="flex items-start gap-1.5 min-w-0 flex-1">
                <img
                  src={
                    isGoalVisible
                      ? (PETE_GOAL_DEFS[loc.peteGoal.id]?.imageUrl ?? '/assets/villains/pete/tokens/goal_back.webp')
                      : '/assets/villains/pete/tokens/goal_back.webp'
                  }
                  alt={isGoalVisible ? loc.peteGoal.name : 'Objetivo Oculto'}
                  className="w-8 h-5 mt-0.5 object-contain rounded shrink-0 border border-white/20 transition-transform group-hover:scale-105"
                />
                <div className="min-w-0 flex-1">
                  <span className="font-bold block leading-tight">
                    {isGoalVisible ? loc.peteGoal.name : 'Objetivo Oculto'}
                  </span>
                  <p className="text-[9px] opacity-80 whitespace-normal leading-snug break-words mt-0.5">
                    {isGoalVisible
                      ? loc.peteGoal.description
                      : 'Solo Pedro puede consultar este objetivo'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {loc.peteGoal.completed && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white font-bold text-[9px]">
                    ¡Completado!
                  </span>
                )}
                <Eye className="w-3 h-3 opacity-55 group-hover:opacity-100 text-amber-300 transition-opacity" />
              </div>
            </button>
          );
        })()}

        {domainCardsCount === 0 ? (
          <div className="flex-1 flex items-center justify-center rounded border border-dashed border-white/10 light:border-[#B89047]/45 py-2 px-2 text-[10.5px] font-medium text-[#7D728A] light:text-[#6B5A42] text-center">
            {loc.locked ? 'Bloqueada por candado' : 'Aliados y Objetos'}
          </div>
        ) : (
          <div
            className={
              usesOfficialCards
                ? domainCardsCount === 1
                  ? 'flex justify-center'
                  : 'grid grid-cols-2 gap-1.5 items-start'
                : 'flex flex-col gap-1.5'
            }
          >
            {loc.curses.map((curse: CardInstance) => {
              const isPickable = Boolean(isInteractiveOwner && boardSelection?.validCardUids?.has(curse.uid));
              const isSelected = Boolean(isInteractiveOwner && boardSelection?.selectedCardUids?.has(curse.uid));
              return (
                <div
                  key={curse.uid}
                  className={`relative rounded-lg transition-all ${
                    usesOfficialCards && domainCardsCount === 1 ? 'w-full max-w-[76px]' : 'w-full'
                  } ${
                    isSelected
                      ? 'ring-2 ring-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.75)] -translate-y-1 z-30'
                      : isPickable
                        ? 'ring-2 ring-[#F5CE6B] shadow-[0_0_16px_rgba(245,206,107,0.7)] hover:-translate-y-1 z-20 animate-pulse'
                        : ''
                  }`}
                >
                  <VillainCardView
                    card={curse}
                    villainId={player.villainId}
                    size="board"
                    highlighted={isPickable || isSelected}
                    onClick={() => {
                      if (isPickable && boardSelection?.onSelectBoardCard) {
                        boardSelection.onSelectBoardCard(idx, curse);
                      } else {
                        onInspectCard({
                          kind: 'villain',
                          card: curse,
                          villainId: player.villainId,
                        });
                      }
                    }}
                  />
                  <Sparkles
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 right-1.5 w-3.5 h-3.5 text-[#6EE7B7]"
                  />
                </div>
              );
            })}

            {synOmnidroidVillainHere && (() => {
              const stage = player.omnidroidStage ?? 'vx8';
              const tileImg =
                stage === 'vx9'
                  ? ASSETS.syndromeOmnidroidTiles.vx9
                  : stage === 'v10'
                    ? ASSETS.syndromeOmnidroidTiles.v10
                    : ASSETS.syndromeOmnidroidTiles.vx8;
              const omniCard = makeSyndromeOmnidroidCard(player);
              const omniStr = getSyndromeOmnidroidStrength(stage);
              return (
                <div
                  key="__syn_omnidroid__"
                  className={usesOfficialCards && domainCardsCount === 1 ? 'w-full max-w-[82px]' : 'w-full'}
                >
                  <button
                    type="button"
                    data-testid={`syn-omnidroid-villain-${idx}`}
                    onClick={() =>
                      onInspectCard({
                        kind: 'villain',
                        card: omniCard,
                        villainId: 'syndrome',
                        effectiveStrength: omniStr,
                      })
                    }
                    className="group relative w-full aspect-[63/88] rounded-[7px] overflow-hidden border-2 border-[#F48C42] bg-[#1D0C05] shadow-[0_6px_14px_rgba(0,0,0,0.8)] hover:-translate-y-0.5 transition-transform cursor-pointer block"
                    title={`${omniCard.name} (Fuerza ${omniStr})`}
                  >
                    <img
                      src={tileImg}
                      alt={omniCard.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="pointer-events-none absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#1D0C05]/94 border border-[#F48C42] text-[#FDE8D7] text-[9px] font-bold tabular-nums shadow">
                      Fuerza {omniStr}
                    </span>
                  </button>
                </div>
              );
            })()}

            {loc.allies.map((ally: CardInstance) => {
              const effStr = getAllyEffectiveStrength(loc, ally, player);
              const isPickable = Boolean(isInteractiveOwner && boardSelection?.validCardUids?.has(ally.uid));
              const isSelected = Boolean(isInteractiveOwner && boardSelection?.selectedCardUids?.has(ally.uid));
              return (
                <div
                  key={ally.uid}
                  className={`relative rounded-lg transition-all ${
                    usesOfficialCards && domainCardsCount === 1 ? 'w-full max-w-[76px]' : 'w-full'
                  } ${
                    isSelected
                      ? 'ring-2 ring-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.75)] -translate-y-1 z-30'
                      : isPickable
                        ? 'ring-2 ring-[#F5CE6B] shadow-[0_0_16px_rgba(245,206,107,0.7)] hover:-translate-y-1 z-20 animate-pulse'
                        : ''
                  }`}
                >
                  <VillainCardView
                    card={ally}
                    villainId={player.villainId}
                    effectiveStrength={effStr}
                    size="board"
                    highlighted={isPickable || isSelected}
                    onClick={() => {
                      if (isPickable && boardSelection?.onSelectBoardCard) {
                        boardSelection.onSelectBoardCard(idx, ally);
                      } else {
                        onInspectCard({
                          kind: 'villain',
                          card: ally,
                          villainId: player.villainId,
                          effectiveStrength: effStr,
                        });
                      }
                    }}
                  />
                  {isSelected && (
                    <span className="pointer-events-none absolute -top-2 -right-1 z-40 px-1.5 py-0.5 rounded-full bg-emerald-500 text-[#052E16] font-extrabold text-[9px] shadow">
                      ✓
                    </span>
                  )}
                </div>
              );
            })}

            {loc.items.map((item: CardInstance) => {
              const isPickable = Boolean(isInteractiveOwner && boardSelection?.validCardUids?.has(item.uid));
              const isSelected = Boolean(isInteractiveOwner && boardSelection?.selectedCardUids?.has(item.uid));
              return (
                <div
                  key={item.uid}
                  className={`relative rounded-lg transition-all ${
                    usesOfficialCards && domainCardsCount === 1 ? 'w-full max-w-[76px]' : 'w-full'
                  } ${
                    isSelected
                      ? 'ring-2 ring-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.75)] -translate-y-1 z-30'
                      : isPickable
                        ? 'ring-2 ring-[#F5CE6B] shadow-[0_0_16px_rgba(245,206,107,0.7)] hover:-translate-y-1 z-20 animate-pulse'
                        : ''
                  }`}
                >
                  <VillainCardView
                    card={item}
                    villainId={player.villainId}
                    size="board"
                    highlighted={isPickable || isSelected}
                    onClick={() => {
                      if (isPickable && boardSelection?.onSelectBoardCard) {
                        boardSelection.onSelectBoardCard(idx, item);
                      } else {
                        onInspectCard({
                          kind: 'villain',
                          card: item,
                          villainId: player.villainId,
                        });
                      }
                    }}
                  />
                </div>
              );
            })}

            {(loc.fateItems ?? []).map((fi: FateCardInstance) => (
              <div
                key={fi.uid}
                className={`relative ${usesOfficialCards && domainCardsCount === 1 ? 'w-full max-w-[76px]' : 'w-full'}`}
              >
                <FateCardView
                  card={fi}
                  size="board"
                  onClick={() =>
                    onInspectCard({
                      kind: 'fate',
                      card: fi,
                    })
                  }
                />
                {fi.effectKey === 'gaston_maurices_invention' && (
                  <span className="pointer-events-none absolute bottom-0.5 inset-x-0.5 text-center rounded bg-[#3B170B]/95 border border-[#F59E0B]/75 text-[#FDE68A] text-[8px] font-bold leading-tight px-0.5 py-px">
                    Aliados -1
                  </span>
                )}
                {fi.effectKey === 'lt_the_prince' && (
                  <span className="pointer-events-none absolute bottom-0.5 inset-x-0.5 text-center rounded bg-[#23293A]/95 border border-[#D8B46C]/80 text-[#FDE68A] text-[8px] font-bold leading-tight px-0.5 py-px">
                    El Príncipe
                  </span>
                )}
                {(fi.effectKey === 'lt_slipper_castle' || fi.effectKey === 'lt_slipper_room') && (
                  <span className="pointer-events-none absolute bottom-0.5 inset-x-0.5 text-center rounded bg-[#1E2E48]/95 border border-[#7DD3FC]/80 text-[#E0F2FE] text-[8px] font-bold leading-tight px-0.5 py-px">
                    Bloq. victoria
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      aria-label={`Tablero del Reino ${deVillano(villainDef.name)}`}
      className="w-full max-w-[1100px] 2xl:max-w-[1360px] mx-auto px-3 md:px-4 py-1 flex-1 flex flex-col justify-center"
    >
      {/* Contextual Turn Guidance Bar */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-md bg-[#171220]/90 light:bg-[#FCF8F0]/92 light:backdrop-blur-sm border border-[#C8A253]/28 light:border-[#B89047]/48 light:shadow-[0_3px_12px_rgba(68,48,20,0.09)]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#E7DAC0] light:text-[#2B2036]">
          <span
            className="font-display font-bold whitespace-nowrap light:!text-[#7E4D06]"
            style={{ color: villainDef.theme.accentBright }}
          >
            {isInteractiveOwner
              ? game.phase === 'move'
                ? player.currentLocation < 0
                  ? 'Turno 1: Elige tu locación inicial'
                  : 'Paso 1: Mueve tu ficha'
                : 'Paso 2: Realiza acciones'
              : `Inspeccionando el Dominio ${deVillano(villainDef.name)}`}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#786D84] light:text-[#9E8968]">
            ·
          </span>
          <span className="text-[#C8BEA9] light:text-[#443554]">
            {isInteractiveOwner
              ? game.phase === 'move'
                ? player.currentLocation < 0
                  ? 'Tu ficha comienza fuera del tablero. Toca cualquier locación desbloqueada para empezar.'
                  : 'Selecciona una locación desbloqueada del tablero para mover tu ficha.'
                : 'Pulsa los medallones circulares descubiertos de tu locación y luego Finalizar Turno.'
              : `${villainDef.objectiveShort} (${progress.label})`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isInteractiveOwner && (
            <div
              data-testid="rival-deck-stats"
              className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold tabular-nums"
            >
              <span className="px-2 py-0.5 rounded bg-[#221A2E] light:bg-[#F3E9D2] border border-[#C8A253]/40 light:border-[#B89047]/50 text-[#F3DFAD] light:text-[#6E4406]">
                Mazo Villano: {player.villainDeck.length}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#1E1729] light:bg-[#EFE6D4] border border-white/15 light:border-[#C2A46D]/45 text-[#D8CEE4] light:text-[#3A2D49]">
                Descarte: {player.villainDiscard.length}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#1A1424] light:bg-[#EFE6D4] border border-white/10 light:border-[#C2A46D]/45 text-[#B8ACBF] light:text-[#524362]">
                Mano: {player.hand.length}
              </span>
            </div>
          )}
          {showSheriffPreMoveBtn && (
            <button
              type="button"
              onClick={onOpenSheriffPreMove}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#D4A64A] hover:bg-[#ECC46C] text-[#140F1A] font-display text-[11px] font-bold tracking-wide cursor-pointer shadow"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Mover al Sheriff (antes de mover)
            </button>
          )}
          {showRavenPreMoveBtn && (
            <button
              type="button"
              onClick={onOpenRavenPreMove}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#34D399] hover:bg-[#6EE7B7] text-[#091D15] font-display text-[11px] font-bold tracking-wide cursor-pointer shadow"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Acción del Cuervo (antes de mover)
            </button>
          )}
          {showChariotBtn && (
            <button
              type="button"
              onClick={onOpenChariotMove}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#071826] font-display text-[11px] font-bold tracking-wide cursor-pointer shadow"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Usar Carruaje (mover + 1 acción)
            </button>
          )}
          {showCaneBtn && (
            <button
              type="button"
              data-testid="use-cane-btn"
              onClick={onOpenCaneAction}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#D946EF] hover:bg-[#E879F9] text-[#1D061A] font-display text-[11px] font-bold tracking-wide cursor-pointer shadow"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Usar Bastón (acción adyacente)
            </button>
          )}
          {isPlayerProtectedByFateToken(game, player.playerIndex) && (
            <span
              data-testid="board-fate-token-badge"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E9D5FF] bg-[#2B1D42] border border-[#C084FC]/75 rounded px-2 py-0.5"
              title="Regla oficial 5-6 jugadores: este jugador no puede volver a ser objetivo de Destino hasta que otro jugador reciba Destino."
            >
              <Shield className="w-3 h-3" />
              Ficha de Destino (protegido)
            </span>
          )}
          {canStayHere && (
            <span className="text-[11px] font-semibold text-[#C4B5FD]">
              {player.tmCanStayThisTurn && player.villainId === 'tamatoa'
                ? 'Maui Estrella de Mar: puedes permanecer en tu locación este turno'
                : 'Desvanecerse: puedes permanecer en tu locación este turno'}
            </span>
          )}
          {dragonShieldCount > 0 && (
            <span className="text-[11px] font-semibold text-[#6EE7B7]">
              Forma de Dragón: +{dragonShieldCount * 3} Poder si recibes Destino
            </span>
          )}
          {floraActive && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FDE68A]">
              <Eye className="w-3.5 h-3.5" />
              Flora: mano revelada
            </span>
          )}
          {sirHissActiveHere && (
            <span className="text-[11px] font-semibold text-[#6EE7B7]">
              Sir Hiss: puedes usar 1 acción cubierta este turno
            </span>
          )}
          {whateverItTakesHere && (
            <span className="text-[11px] font-semibold text-[#6EE7B7]">
              Cueste lo que Cueste: puedes usar 1 acción cubierta este turno
            </span>
          )}
          {player.villainId === 'captain_hook' && player.locations[3]?.locked && (
            <span className="text-[11px] text-[#F1B67D] font-medium">
              Juega el Mapa de Nunca Jamás para desbloquear el Árbol del Ahorcado
            </span>
          )}
          {player.villainId === 'jafar' && player.locations[3]?.locked && (
            <span className="text-[11px] text-[#F1B67D] font-medium">
              Juega el Colgante Escarabajo para desbloquear la Cueva de las Maravillas
            </span>
          )}
          {player.villainId === 'jafar' &&
            player.locations.some((l) => (l.heroTempStrengthMod ?? 0) < 0) && (
              <span className="text-[11px] font-semibold text-[#F5CB76]">
                Reloj de Arena: Héroes con -2 Fuerza este turno
              </span>
            )}
          {player.villainId === 'ursula' && (() => {
            const lockIdx = getUrsulaLockLocationIndex(player);
            if (lockIdx === null) return null;
            const lockName = player.locations[lockIdx]?.name ?? 'Locación';
            return (
              <span className="text-[11px] text-[#E8B8FF] font-medium">
                Candado en {lockName} — juega Cambiar de Forma para moverlo
              </span>
            );
          })()}
          {player.villainId === 'evil_queen' && (
            <>
              <span className="text-[11px] font-semibold text-[#BEF264]">
                Veneno: {player.poison ?? 0} · Ingredientes: {countDistinctIngredientsPlayed(player)}/4
              </span>
              {player.locations[3]?.locked && (
                <span className="text-[11px] text-[#F1B67D] font-medium">
                  Juega 4 Ingredientes distintos para desbloquear la Cabaña de los Enanos
                </span>
              )}
              {player.ignoreHeroCoverThisTurn && (
                <span className="text-[11px] font-semibold text-[#E879F9]">
                  ¡Te las verás conmigo!: acciones superiores descubiertas este turno
                </span>
              )}
              {(player.mummyDustCount ?? 0) > 0 && (
                <span className="text-[11px] font-semibold text-[#A3E635]">
                  Polvo de Momia: +{player.mummyDustCount} Veneno si recibes Destino
                </span>
              )}
              {hasDocInRealm(player) && (
                <span className="text-[11px] font-semibold text-[#FDE68A]">
                  Sabio en juego: debes vencerlo antes que a otros Héroes
                </span>
              )}
            </>
          )}
          {player.villainId === 'dr_facilier' && (() => {
            const hasTalisman = controlsTalisman(player);
            const heroWithTalisman = player.locations
              .flatMap((l) => l.heroes)
              .find((h) => (h.stolenItems ?? []).some((st) => st.defId === 'df_talisman'));
            const ruleInFortune = isRuleNewOrleansInFortunePile(player);
            const fortuneCount = (player.fortunePile ?? []).length;
            return (
              <>
                <span
                  className={`text-[11px] font-semibold ${
                    hasTalisman
                      ? 'text-[#F0ABFC]'
                      : heroWithTalisman
                        ? 'text-[#FCD34D]'
                        : 'text-[#C8B8D6]'
                  }`}
                >
                  {hasTalisman
                    ? 'Talismán bajo tu control'
                    : heroWithTalisman
                      ? `¡${heroWithTalisman.name} tiene el Talismán!`
                      : 'Talismán aún sin jugar'}
                </span>
                <button
                  type="button"
                  onClick={onInspectFortunePile}
                  className="text-[11px] font-semibold text-[#F5D0FE] bg-[#2D0E2A] border border-[#E879F9]/50 hover:border-[#F0ABFC] rounded px-2 py-0.5 cursor-pointer transition-colors"
                >
                  Pila de Fortuna: {fortuneCount}
                  {ruleInFortune ? ' · ¡Gobernar N.O. dentro!' : ''}
                </button>
                {hasTianaInRealm(player) && (
                  <span className="text-[11px] font-semibold text-[#FDE68A]">
                    Tiana: +1 coste a tus cartas
                  </span>
                )}
                {hasMamaOdieInRealm(player) && (
                  <span className="text-[11px] font-semibold text-[#FDE68A]">
                    Mama Odie: Las Cartas lo Dirán revela máx. 2
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'ratigan' && (() => {
            const isTheRat = (player.ratiganObjective ?? 'superior_mind') === 'the_rat';
            const hasMouseQueen = hasRatiganMouseQueenInRealm(player);
            const hasBasil = hasRatiganBasilInRealm(player);
            const robotQueenLoc = player.locations.find((l) =>
              l.items.some((i) => i.effectKey === 'robot_queen')
            );
            return (
              <>
                <span
                  className={`text-[11px] font-semibold ${
                    isTheRat ? 'text-[#FCA5A5]' : 'text-[#F0CF7A]'
                  }`}
                >
                  Objetivo: {isTheRat ? 'La Rata (vence a Basil)' : 'La Mente Superior (Reina Robot en Palacio)'}
                </span>
                {!isTheRat && (
                  <span
                    className={`text-[11px] font-semibold ${
                      robotQueenLoc?.id === 'rt_buckingham'
                        ? 'text-[#BEF264]'
                        : robotQueenLoc
                          ? 'text-[#E5D5B0]'
                          : 'text-[#C8B8D6]'
                    }`}
                  >
                    {robotQueenLoc
                      ? `Reina Robot en ${robotQueenLoc.name}`
                      : 'Reina Robot aún sin jugar'}
                  </span>
                )}
                {!isTheRat && hasMouseQueen && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5]">
                    ¡La Reina Ratón impide ganar con la Reina Robot!
                  </span>
                )}
                {hasBasil && (
                  <span className="text-[11px] font-semibold text-[#FDE68A]">
                    {isTheRat
                      ? '¡Basil está en el Reino! Véncelo para ganar'
                      : 'Basil está en el Reino'}
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'scar' && (() => {
            const succStr = getScarSuccessionStrength(player);
            const succCount = (player.successionPile ?? []).length;
            const mufasaOk = isMufasaInSuccession(player);
            const simbaActive = hasSimbaInRealm(player);
            const rafikiActive = hasRafikiInRealm(player);
            return (
              <>
                <button
                  type="button"
                  data-testid="board-succession-btn"
                  onClick={onInspectSuccessionPile}
                  className="text-[11px] font-semibold text-[#FDE6B8] bg-[#3D150A] border border-[#F59E42]/60 hover:border-[#FDE6B8] rounded px-2 py-0.5 cursor-pointer transition-colors"
                >
                  Pila de Sucesión: {succStr}/15 ({succCount})
                </button>
                <span
                  className={`text-[11px] font-semibold ${
                    mufasaOk ? 'text-[#86EFAC]' : 'text-[#FBC07A]'
                  }`}
                >
                  {mufasaOk
                    ? 'Mufasa en Sucesión'
                    : 'Derrota primero a Mufasa'}
                </span>
                {rafikiActive && (
                  <span className="text-[11px] font-semibold text-[#FDE68A]">
                    Rafiki: debes vencerlo primero
                  </span>
                )}
                {simbaActive && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5]">
                    Simba: Hienas máx. Fuerza 2
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'yzma' && (() => {
            const decks = getYzmaFateDecks(player);
            const kuzcoOut = isKuzcoInRealm(player);
            const kronkState = findKronkInPlayer(player);
            const shielded = hasTipoOrChacaInRealm(player);
            return (
              <>
                <span className="text-[11px] font-semibold text-[#F0D6FF] bg-[#2B0E38] border border-[#C084FC]/60 rounded px-2 py-0.5">
                  4 Mazos: {decks.map((d) => d.length).join(' · ')}
                </span>
                <span
                  className={`text-[11px] font-semibold ${
                    kuzcoOut ? 'text-[#86EFAC]' : 'text-[#E5B9FF]'
                  }`}
                >
                  {kuzcoOut ? 'Kuzco en el Reino' : 'Busca a Kuzco'}
                </span>
                {kronkState.zone === 'ally' && kronkState.ally && (
                  <span className="text-[11px] font-semibold text-[#FCE293]">
                    Kronk Aliado ({kronkState.ally.kronkPower ?? 0}/3⚡)
                  </span>
                )}
                {kronkState.zone === 'hero' && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5]">
                    ¡Kronk es Héroe!
                  </span>
                )}
                {shielded && (
                  <span className="text-[11px] font-semibold text-[#93C5FD]">
                    Tipo/Chaca protegen a los demás Héroes
                  </span>
                )}
                {player.yzmaBeautySleepActive && (
                  <span className="text-[11px] font-semibold text-[#FDE68A]">
                    Sueño de Belleza activo
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'cruella' && (() => {
            const captured = getCruellaCapturedTotal(player);
            const realmTotal = player.locations.reduce(
              (acc, l) => acc + (l.puppyTokens ?? []).reduce((s, t) => s + t.value, 0),
              0
            );
            const supplyLen = (player.puppySupply ?? []).length;
            const currentLoc = player.locations[player.currentLocation];
            return (
              <>
                <span className="text-[11px] font-semibold text-[#F5E8E8] bg-[#451119] border border-[#D9D3C7]/45 rounded px-2 py-0.5 tabular-nums">
                  Capturados: {captured}/99
                </span>
                <span className="text-[11px] font-semibold text-[#F5D687] tabular-nums">
                  En Reino: {realmTotal} · Suministro: {supplyLen}
                </span>
                {currentLoc && hasPongoAtLocation(currentLoc) && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5]">
                    Pongo: no puedes capturar aquí
                  </span>
                )}
                {player.locations.some((l) => hasAnitaRogerAtLocation(l)) && (
                  <span className="text-[11px] font-semibold text-[#FDE68A]">
                    Anita y Roger bloquean su locación
                  </span>
                )}
                {currentLoc && hasNannyAtLocation(currentLoc) && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5]">
                    Nanny: +1 coste Activar aquí
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'mother_gothel' && (() => {
            const trust = getMotherGothelTrust(player);
            const rIdx = getRapunzelLocationIndex(player);
            const rLocName = player.locations[rIdx]?.name ?? 'La Torre';
            const pascalLoc = player.locations.find((l) => hasPascalAtLocation(l));
            const ulfLoc = player.locations.find((l) => hasUlfAtLocation(l));
            return (
              <>
                <span className="text-[11px] font-semibold text-[#FDE68A] bg-[#3D0B1B] border border-[#EAB308]/55 rounded px-2 py-0.5 tabular-nums">
                  Confianza: {trust}/10
                </span>
                <span
                  className={`text-[11px] font-semibold ${
                    rIdx === 3 ? 'text-[#FCA5A5]' : rIdx === 0 ? 'text-[#86EFAC]' : 'text-[#FDE68A]'
                  }`}
                >
                  Rapunzel en {rLocName}
                </span>
                {player.gothelPreventRapunzelMoveThisTurn && (
                  <span className="text-[11px] font-semibold text-[#86EFAC]">
                    Madre Sabe Más activo
                  </span>
                )}
                {pascalLoc && (
                  <span className="text-[11px] font-semibold text-[#FCD34D]">
                    Pascal en {pascalLoc.name}
                  </span>
                )}
                {ulfLoc && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5]">
                    Ulf bloquea mover Aliados desde {ulfLoc.name}
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'pete' && (() => {
            const completedCount = player.locations.filter((l) => l.peteGoal?.completed).length;
            const hasMickey = player.locations.some((l) => l.heroes.some((h) => h.effectKey === 'pete_mickey'));
            const hasDonald = player.locations.some((l) => l.heroes.some((h) => h.effectKey === 'pete_donald'));
            const hasHorace = player.locations.some((l) => l.heroes.some((h) => h.effectKey === 'pete_horace'));
            return (
              <>
                <span className="text-[11px] font-semibold text-[#F5E8E8] bg-[#1E1B18] border border-[#C5A059]/50 rounded px-2 py-0.5 tabular-nums">
                  Objetivos: {completedCount}/4
                </span>
                {hasMickey && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5] bg-[#450A0A]/80 border border-[#EF4444]/60 rounded px-2 py-0.5">
                    Mickey Mouse: Objetivos bloqueados
                  </span>
                )}
                {hasDonald && (
                  <span className="text-[11px] font-semibold text-[#FDE68A] bg-[#451A03]/80 border border-[#F59E0B]/60 rounded px-2 py-0.5">
                    Donald Duck: Derrota requerida
                  </span>
                )}
                {hasHorace && (
                  <span className="text-[11px] font-semibold text-[#FED7AA]">
                    Horace: Aliados -1 Fuerza
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'madam_mim' && (() => {
            const defeated = (player.merlinDiscard ?? []).length;
            const remaining = (player.merlinDeck ?? []).length;
            const inRealm = player.locations.reduce(
              (s, l) => s + l.heroes.filter((h) => h.isMerlinTransformation).length,
              0
            );
            return (
              <>
                <button
                  type="button"
                  data-testid="board-merlin-btn"
                  onClick={onInspectMerlinDeck}
                  className="text-[11px] font-semibold text-[#DBEAFE] bg-[#10203E] border border-[#60A5FA]/60 hover:border-[#93C5FD] rounded px-2 py-0.5 cursor-pointer transition-colors tabular-nums"
                >
                  Mazo Merlín: {remaining} · Derrotadas: {defeated}/7
                </button>
                <span className="text-[11px] font-semibold text-[#E9D5FF]">
                  {inRealm > 0
                    ? `${pluralize(inRealm, 'Transformación', 'Transformaciones')} de Merlín en juego`
                    : 'Sin Merlín en juego'}
                </span>
              </>
            );
          })()}
          {player.villainId === 'gaston' && (() => {
            const rem = getGastonRemainingObstacles(player);
            const removed = Math.max(0, 8 - rem);
            const belleBlocks = hasBelleInPlay(player);
            return (
              <>
                <span className="text-[11px] font-semibold text-[#F6D79A] bg-[#361F10] border border-[#C98E4B]/70 rounded px-2 py-0.5 tabular-nums">
                  Obstáculos: {removed}/8 eliminados ({rem} restantes)
                </span>
                {belleBlocks && (
                  <span className="text-[11px] font-semibold text-[#FDE68A] bg-[#451A03]/90 border border-[#F59E0B]/70 rounded px-2 py-0.5">
                    Bella en juego: retiradas bloqueadas
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'lady_tremaine' && (() => {
            const ballroomLocked = Boolean(player.locations[3]?.locked);
            const hasPrince = (player.locations[3]?.fateItems ?? []).some(
              (fi) => fi.effectKey === 'lt_the_prince'
            );
            const slippers = player.locations.reduce(
              (s, l) =>
                s +
                (l.fateItems ?? []).filter(
                  (fi) =>
                    fi.effectKey === 'lt_slipper_castle' || fi.effectKey === 'lt_slipper_room'
                ).length,
              0
            );
            return (
              <>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E2E8F0] bg-[#252B3B]/95 border border-[#D8B46C]/65 rounded px-2 py-0.5">
                  Salón: {ballroomLocked ? 'Bloqueado' : 'Abierto'}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FDE68A] bg-[#252B3B]/95 border border-[#D8B46C]/65 rounded px-2 py-0.5">
                  Príncipe: {hasPrince ? 'En el Salón' : 'Pendiente'}
                </span>
                {slippers > 0 && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#BAE6FD] bg-[#172554]/95 border border-[#38BDF8]/70 rounded px-2 py-0.5">
                    Zapatillas: {slippers} (bloquean boda)
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'lotso' && (() => {
            const zeros = getLotsoZeroStrengthHeroesInCaterpillar(player).length;
            const isDemo = (player.buzzMode ?? 'guardian') === 'demo';
            const buzzIdx = getLotsoBuzzLocationIndex(player);
            const buzzLocName = player.locations[buzzIdx]?.name ?? 'Sala de Orugas';
            return (
              <>
                <span
                  data-testid="lotso-status-pill"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FCE4EC] bg-[#4A102B]/95 border border-[#F48FB1]/70 rounded px-2 py-0.5 tabular-nums"
                >
                  0 Fuerza en Orugas: {zeros}/4
                </span>
                <span
                  data-testid="lotso-buzz-pill"
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold rounded px-2 py-0.5 border ${
                    isDemo
                      ? 'text-[#FCE4EC] bg-[#5C1232]/95 border-[#F48FB1]/80'
                      : 'text-[#BAE6FD] bg-[#0C2E4A]/95 border-[#38BDF8]/80'
                  }`}
                >
                  Buzz: {isDemo ? 'Modo Demo' : 'Guardián'} ({buzzLocName})
                </span>
              </>
            );
          })()}
          {player.villainId === 'horned_king' && (() => {
            const cState = player.cauldronState ?? 'unclaimed';
            const covered = player.locations.filter((l) =>
              l.allies.some((a) => a.effectKey === 'hk_cauldron_born')
            ).length;
            const henWen = hasHenWenInPlay(player);
            const stateLabel =
              cState === 'power'
                ? 'Poder del Caldero Negro activo'
                : cState === 'cauldron'
                  ? 'El Caldero Negro (activa Soldados Antiguos para voltearlo)'
                  : 'El Caldero Negro: sin reclamar';
            const relicImg =
              cState === 'power'
                ? ASSETS.blackCauldronTiles.power
                : ASSETS.blackCauldronTiles.cauldron;
            return (
              <>
                <span
                  data-testid="hk-cauldron-relic-badge"
                  className={`inline-flex items-center gap-1.5 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border ${
                    cState === 'power'
                      ? 'text-[#D9F99D] bg-[#1A2E05]/95 border-[#A3E635]/80 shadow-[0_0_12px_rgba(163,230,53,0.28)]'
                      : cState === 'cauldron'
                        ? 'text-[#FDE68A] bg-[#361D14] border-[#C98E4B]/75'
                        : 'text-[#E5D3CC] bg-[#261816] border-[#786158]/70'
                  }`}
                >
                  <img
                    src={relicImg}
                    alt={cState === 'power' ? 'El Poder del Caldero Negro' : 'El Caldero Negro'}
                    className={`w-4 h-5 object-cover rounded-[2px] border border-white/20 ${
                      cState === 'unclaimed' ? 'opacity-45 grayscale' : ''
                    }`}
                  />
                  <span>
                    {stateLabel} · {covered}/4 locaciones
                  </span>
                </span>
                {henWen && (
                  <span className="text-[11px] font-semibold text-[#FDE68A] bg-[#451A03]/90 border border-[#F59E0B]/70 rounded px-2 py-0.5">
                    Hen Wen en juego: Efectos bloqueados
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'syndrome' && (() => {
            const stage = player.omnidroidStage ?? 'vx8';
            const modsCount = getSyndromeMajorModificationCopies(player).length;
            const heroCount = player.locations.reduce((s, l) => s + l.heroes.length, 0);
            const canUpgrade = isActionsPhase && canUpgradeSyndromeOmnidroid(player) && Boolean(onUpgradeOmnidroid);
            const omniLocName =
              player.omnidroidLocationIndex !== undefined
                ? player.locations[player.omnidroidLocationIndex]?.name
                : undefined;
            const stageText =
              stage === 'vx8'
                ? `Omnidroide v.X8 (F5${omniLocName ? ` · ${omniLocName}` : ''})`
                : stage === 'vx9_ready'
                  ? `Listo para v.X9 (Modificaciones: ${modsCount}/1)`
                  : stage === 'vx9'
                    ? `Omnidroide v.X9 (F6${omniLocName ? ` · ${omniLocName}` : ''})`
                    : stage === 'v10_ready'
                      ? `Listo para v.10 en Centro de Metroville (Modificaciones: ${modsCount}/3)`
                      : stage === 'v10'
                        ? `Omnidroide v.10 (F7 · ${player.omnidroidSide === 'hero' ? 'Fila Héroes' : 'Tu lado'}${omniLocName ? ` · ${omniLocName}` : ''})`
                        : 'Omnidroide v.10 Destruido';
            return (
              <>
                <span
                  data-testid="syndrome-status-pill"
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border ${
                    stage === 'destroyed' && heroCount === 0
                      ? 'text-[#DCFCE7] bg-[#14532D]/95 border-[#4ADE80]/80'
                      : stage === 'destroyed'
                        ? 'text-[#FDE68A] bg-[#451A03]/95 border-[#F59E0B]/80'
                        : 'text-[#FDE8D7] bg-[#2E1308]/95 border-[#F48C42]/75'
                  }`}
                >
                  {stageText} · Mod:{modsCount} · Héroes:{heroCount}
                </span>
                {(player.noCapesCards?.length ?? 0) > 0 && (
                  <span className="text-[11px] font-semibold text-[#FECACA] bg-[#450A0A]/90 border border-[#F87171]/70 rounded px-2 py-0.5">
                    ¡Sin Capas!: no puedes mover en el próximo turno
                  </span>
                )}
                {player.handRevealedToAll && (
                  <span className="text-[11px] font-semibold text-[#FDE68A] bg-[#3B2610]/90 border border-[#F59E0B]/70 rounded px-2 py-0.5">
                    Infiltración: mano revelada
                  </span>
                )}
                {canUpgrade && stage === 'vx9_ready' && (
                  <div className="flex flex-wrap items-center gap-1">
                    {player.locations.map((l, li) =>
                      !l.locked ? (
                        <button
                          key={`up-vx9-${l.id}`}
                          type="button"
                          data-testid={`upgrade-vx9-${li}`}
                          onClick={() => onUpgradeOmnidroid?.(li)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F48C42] hover:bg-[#FCA563] text-[#1A0B04] font-display text-[10.5px] font-bold tracking-wide cursor-pointer shadow"
                        >
                          <Sparkles className="w-3 h-3" />
                          Desplegar v.X9 en {l.name}
                        </button>
                      ) : null
                    )}
                  </div>
                )}
                {canUpgrade && stage === 'v10_ready' && (
                  <button
                    type="button"
                    data-testid="upgrade-v10-btn"
                    onClick={() => onUpgradeOmnidroid?.(3)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F59E0B] hover:bg-[#FBBF24] text-[#140B04] font-display text-[11px] font-bold tracking-wide cursor-pointer shadow"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Desplegar Omnidroide v.10 en Centro de Metroville (-3 Mod.)
                  </button>
                )}
              </>
            );
          })()}
          {player.villainId === 'oogie_boogie' && (() => {
            const sandy = player.oogieSandyClawsInPlay !== false;
            const impostors = player.oogieImpostorPile?.length ?? 0;
            const jackOut = isOogieJackInPlay(player);
            const sally = hasOogieSallyInRealm(player);
            const helloPen = getOogieHelloPenalty(player);
            return (
              <>
                <span
                  data-testid="oogie-status-pill"
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border ${
                    jackOut
                      ? 'text-[#FEF3C7] bg-[#451A03]/95 border-[#F59E0B]/80'
                      : 'text-[#D9F99D] bg-[#1B2B12]/95 border-[#A3E635]/75'
                  }`}
                >
                  {sandy
                    ? `Santa Atroz Prisionero · Impostores: ${impostors}/4`
                    : jackOut
                      ? 'Jack Skellington en el Reino — ¡Derrótalo para ganar!'
                      : 'Impostores completos'}
                </span>
                {sally && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5] bg-[#450A0A]/90 border border-[#F87171]/70 rounded px-2 py-0.5">
                    Sally en juego: solo locaciones adyacentes
                  </span>
                )}
                {helloPen > 0 && (
                  <span className="text-[11px] font-semibold text-[#FDE68A] bg-[#3B2610]/90 border border-[#F59E0B]/70 rounded px-2 py-0.5">
                    ¡Hola, Oogie!: -{helloPen} en tu próxima tirada
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'shere_khan' && (() => {
            const fires = (player.skFireTokens ?? []).length;
            return (
              <span
                data-testid="shere-khan-status-pill"
                className="inline-flex items-center gap-1 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border text-[#FDE68A] bg-[#3B1E0B]/95 border-[#F59E0B]/75"
              >
                Fichas de Fuego: {fires}/4
              </span>
            );
          })()}
          {player.villainId === 'davy_jones' && (() => {
            const treasures = player.djTreasures ?? [];
            const collected = treasures.filter((t) => t.state === 'collected').length;
            const revealed = treasures.filter((t) => t.state === 'on_hero_faceup');
            return (
              <>
                <span
                  data-testid="davy-jones-status-pill"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border text-[#99F6E4] bg-[#0C2D2C]/95 border-[#2DD4BF]/75"
                >
                  Tesoros: {collected}/5
                </span>
                {revealed.map((t) => (
                  <span
                    key={t.id}
                    className="text-[11px] font-semibold text-[#FEF08A] bg-[#144947]/95 border border-[#2DD4BF]/60 rounded px-2 py-0.5"
                    title={t.description}
                  >
                    Revelado: {t.name}
                  </span>
                ))}
              </>
            );
          })()}
          {player.villainId === 'tamatoa' && (() => {
            const mauiLeft = (player.mauiDeck ?? []).length;
            const lair = player.locations[2];
            const hasHook = lair?.items.some((i) => i.defId === 'tm_mauis_hook') ?? false;
            const hasHeart = lair?.items.some((i) => i.defId === 'tm_f_heart_of_te_fiti') ?? false;
            const activeDisc = player.tmActiveCostDiscount ?? 0;
            const nextDisc = player.tmNextTurnCostDiscount ?? 0;
            return (
              <>
                <span
                  data-testid="tamatoa-status-pill"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border text-[#FEF08A] bg-[#291240]/95 border-[#C084FC]/75"
                >
                  Anzuelo: {hasHook ? '✓' : '✗'} · Corazón: {hasHeart ? '✓' : '✗'} · Mazo Maui: {mauiLeft}
                </span>
                {activeDisc > 0 && (
                  <span className="text-[11px] font-semibold text-[#FDE68A] bg-[#3B175E]/95 border border-[#FACC15]/75 rounded px-2 py-0.5">
                    No Tan Rudo: -{activeDisc} coste este turno
                  </span>
                )}
                {nextDisc > 0 && (
                  <span className="text-[11px] font-semibold text-[#E9D5FF] bg-[#291240]/95 border border-[#C084FC]/60 rounded px-2 py-0.5">
                    Próximo turno: -{nextDisc} coste
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'prince_hans' && (() => {
            const rings = (player.phFrozenRings ?? []).length;
            return (
              <>
                <span
                  data-testid="prince-hans-status-pill"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border text-[#BAE6FD] bg-[#102145]/95 border-[#7DD3FC]/75"
                >
                  {player.phBoardFrozen ? 'CONGELADO' : 'Normal'} · Anillos: {rings}/16 · Anna {player.phRemovedAnna ? '✓' : '✗'} · Elsa {player.phRemovedElsa ? '✓' : '✗'}
                </span>
                {player.phAdjacentActionsThisTurn && (
                  <span
                    data-testid="hans-adjacent-pill"
                    className="text-[11px] font-semibold text-[#E0F2FE] bg-[#0B2A4A]/95 border border-[#7DD3FC]/80 rounded px-2 py-0.5"
                  >
                    Tan Desesperada por Amor: 1 acción en cada locación adyacente
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'ernesto_de_la_cruz' && (() => {
            const grid = player.edPhotoGrid ?? [true, true, false, true, true, true];
            const down = grid.filter((u) => !u).length;
            return (
              <span
                data-testid="ernesto-status-pill"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border text-[#FDE68A] bg-[#2A1638]/95 border-[#F7C948]/75"
              >
                Fotos boca abajo: {down}/6
                <span className="inline-flex items-center gap-0.5 ml-1">
                  {grid.map((up, i) => (
                    <span
                      key={i}
                      title={`Foto ${i + 1}: ${up ? 'Boca arriba (Rivera)' : 'Boca abajo (Ernesto)'}`}
                      className={`inline-block w-2.5 h-2.5 rounded-[2px] border ${
                        up
                          ? 'bg-[#FDE68A]/25 border-[#FDE68A]/60'
                          : 'bg-[#F7C948] border-[#FFF3D1]'
                      }`}
                    />
                  ))}
                </span>
              </span>
            );
          })()}
          {player.villainId === 'sanderson_sisters' && (() => {
            const step = player.ssRecipeStep ?? 0;
            return (
              <>
                <span
                  data-testid="sanderson-status-pill"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border text-[#BBF7D0] bg-[#221236]/95 border-[#4ADE80]/75"
                >
                  {player.ssCauldronActive ? `Caldero · Receta: ${step}/5` : 'Sin Caldero (juega Bruja en Cabaña)'}
                </span>
                {player.ssDaylightSavingsActive && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5] bg-[#450A0A]/90 border border-[#F87171]/70 rounded px-2 py-0.5">
                    Horario de Verano bloquea Receta (mueve Bruja al Cementerio)
                  </span>
                )}
              </>
            );
          })()}
          {player.villainId === 'king_candy' && (() => {
            const pos = player.kcTrackPos ?? 0;
            const racer = player.kcRacerPos;
            return (
              <span
                data-testid="king-candy-status-pill"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border text-[#FBCFE8] bg-[#430E29]/95 border-[#F472B6]/75"
              >
                Pista: #{pos}/18{racer !== null && racer !== undefined ? ` · Corredor: #${racer}/18` : ' · Sin carrera'}
              </span>
            );
          })()}
          {player.villainId === 'torta_evil_twin' && (() => {
            const vanq = getTetSweetHeroesVanquished(player);
            const robots = getTetRobotsInLaurasRoom(player);
            const tortaBlocking = hasTetTortaInPlay(player);
            return (
              <>
                <span
                  data-testid="torta-evil-twin-status-pill"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold rounded px-2 py-0.5 tabular-nums border text-[#FDE68A] bg-[#4D1016]/95 border-[#F5C451]/75"
                >
                  Dulces: {vanq}/3 · Robots en Laura&apos;s Room: {robots}/3
                </span>
                {tortaBlocking && (
                  <span className="text-[11px] font-semibold text-[#FCA5A5] bg-[#450A0A]/90 border border-[#F87171]/70 rounded px-2 py-0.5">
                    Torta en juego: ningún Héroe puede ser vencido (usa It&apos;s a Trap)
                  </span>
                )}
                {player.tetCannotPlayAlliesThisTurn && (
                  <span className="text-[11px] font-semibold text-[#FDE68A] bg-[#451A03]/90 border border-[#F59E0B]/70 rounded px-2 py-0.5">
                    Production Sabotage: sin Aliados este turno
                  </span>
                )}
              </>
            );
          })()}
        </div>
      </div>

      {/* CONTEXTUAL DIRECT-ON-BOARD ACTION BANNER (Replaces blocking modal menus!) */}
      {isInteractiveOwner && boardSelection && (
        <div
          data-testid="direct-board-banner"
          className="mb-2 px-3.5 py-2 rounded-xl border border-[#F5CE6B]/75 bg-gradient-to-r from-[#271C36]/98 via-[#1E162B]/98 to-[#271C36]/98 shadow-[0_10px_28px_rgba(0,0,0,0.65)] flex flex-wrap items-center justify-between gap-2.5"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 text-[#F5CE6B] shrink-0 animate-pulse" />
            <div className="min-w-0">
              <div className="font-display text-xs sm:text-sm font-bold text-[#FFF3D1] leading-tight">
                {boardSelection.title}
              </div>
              <div className="text-[11px] text-[#D8CCE4] leading-snug">
                {boardSelection.hint}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {boardSelection.onConfirm && boardSelection.confirmLabel && (
              <button
                type="button"
                disabled={boardSelection.confirmDisabled}
                onClick={boardSelection.onConfirm}
                className={`px-3.5 py-1.5 rounded-lg font-display text-xs font-bold uppercase tracking-wider transition ${
                  boardSelection.confirmDisabled
                    ? 'bg-white/10 text-white/40 cursor-not-allowed'
                    : 'bg-[#E8BA4C] hover:bg-[#F7D37A] text-[#140F1A] cursor-pointer shadow'
                }`}
              >
                {boardSelection.confirmLabel}
              </button>
            )}
            {boardSelection.onCancel && (
              <button
                type="button"
                onClick={boardSelection.onCancel}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#EFE7F7] cursor-pointer"
              >
                Cancelar
              </button>
            )}
          </div>
        </div>
      )}

      {/* AUTHENTIC PHYSICAL FOLD-OUT VILLAINOUS DOMAIN BOARD */}
      <div
        data-testid="realm-board"
        className={`relative rounded-xl ${
          officialBoardUrl ? '' : 'p-[6px] shadow-[0_18px_40px_rgba(0,0,0,0.82)]'
        }`}
        style={
          officialBoardUrl
            ? undefined
            : {
                backgroundColor: cardStyle.boardFrame,
                boxShadow: `0 18px 42px rgba(0,0,0,0.82), inset 0 0 0 2px ${cardStyle.boardTrim}88`,
              }
        }
      >
        {/* OFFICIAL FULL-BOARD IMAGE MODE — Always displayed across ALL screen sizes */}
        {officialBoardUrl ? (() => {
          const anyHeroOnOfficialBoard = player.locations.some(
            (l, lIdx) => l.heroes.length > 0 || isSyndromeOmnidroidBlockingLocation(player, lIdx)
          );
          const layout = OFFICIAL_BOARD_LAYOUT[player.villainId] ?? OFFICIAL_BOARD_LAYOUT.prince_john;
          const panInJolly =
            player.villainId === 'captain_hook' &&
            player.locations[0].heroes.some((h) => h.effectKey === 'peter_pan_target');
          const panInRealm =
            player.villainId === 'captain_hook' &&
            player.locations.some((l) => l.heroes.some((h) => h.effectKey === 'peter_pan_target'));

          return (
          <div className="w-full overflow-x-auto villain-scroll">
            <div
              className={`min-w-[740px] sm:min-w-0 transition-[padding] duration-200 ${
                anyHeroOnOfficialBoard ? 'pt-10 md:pt-12 lg:pt-14' : ''
              }`}
            >
              <div
                className="realm-board-frame rounded-xl p-[6px]"
                style={{
                  backgroundColor: cardStyle.boardFrame,
                  boxShadow: `0 18px 42px rgba(0,0,0,0.82), inset 0 0 0 2px ${cardStyle.boardTrim}88`,
                }}
              >
              <div className="relative w-full rounded-t-lg overflow-visible">
                {/* Official High-Res Panoramic Realm Board (keyed by seat+villain to eliminate stale-board flicker) */}
                <ReliableBoardImage
                  key={`${player.playerIndex}-${player.villainId}`}
                  src={officialBoardUrl}
                  alt={`Tablero oficial ${deVillano(villainDef.name)}`}
                  villainName={villainDef.name}
                />

                {/* Ratigan's double-sided Objective Tile overlay filling the full left portrait panel */}
                {player.villainId === 'ratigan' && ASSETS.objectiveTiles.ratigan && (() => {
                  const isTheRat = (player.ratiganObjective ?? 'superior_mind') === 'the_rat';
                  return (
                    <div
                      data-testid="ratigan-objective-tile"
                      title={
                        isTheRat
                          ? 'La Rata: Vence a Basil.'
                          : 'La Mente Superior: Comienza tu turno con La Reina Robot en el Palacio de Buckingham.'
                      }
                      className="pointer-events-none absolute left-0 top-0 bottom-0 w-[15.45%] z-20 rounded-tl-lg overflow-hidden bg-[#140F17] flex items-center border-r border-[#C9A24B]/45 shadow-[4px_0_14px_rgba(0,0,0,0.55)]"
                    >
                      <img
                        src={ASSETS.objectiveTiles.ratigan}
                        alt={
                          isTheRat
                            ? 'Ficha de Objetivo: La Rata'
                            : 'Ficha de Objetivo: La Mente Superior'
                        }
                        referrerPolicy="no-referrer"
                        className={`w-[200%] h-full max-w-none shrink-0 object-fill transition-transform duration-300 ${
                          isTheRat ? '-translate-x-1/2' : 'translate-x-0'
                        }`}
                      />
                    </div>
                  );
                })()}

                {/* 4 Interactive Location Column Overlays aligned precisely with the 4 printed panels */}
                <div className={`absolute inset-y-0 ${layout.gridClass ?? 'left-[16.0%] right-[0.4%]'} grid grid-cols-4`}>
                  {player.locations.map((loc, idx) => {
                    const isCurrent = player.currentLocation === idx;
                    const canMoveHere =
                      isMovePhase && !isCurrent && !loc.locked && canVillainMoveToLocation(player, idx);
                    const printedActions = getLocationActionStates(player, idx).filter(
                      (a) => !a.slot.id.startsWith('item_action_') && !a.slot.id.startsWith('mim_vanq_')
                    );
                    const topActions = printedActions.filter((a) => a.slot.position === 'top');
                    const bottomActions = printedActions.filter((a) => a.slot.position === 'bottom');
                    const hasHeroes = loc.heroes.length > 0;

                    const topX = topActions.length === 2 ? ['31.5%', '68.5%'] : ['50%'];
                    const bottomX =
                      bottomActions.length === 3
                        ? ['21.2%', '50.4%', '79.6%']
                        : bottomActions.length === 2
                          ? ['31.5%', '68.5%']
                          : ['50%'];

                    return (
                      <div
                        key={loc.id}
                        data-testid={`location-${idx}`}
                        className="relative h-full"
                      >
                        {/* Locked Location Subtle Dark Veil */}
                        {loc.locked && (
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-x-[2.2%] ${layout.frameClass} rounded-[10px] lg:rounded-[12px] bg-[#0B0810]/50 ring-1 ring-[#D9A73D]/55`}
                          />
                        )}

                        {/* Active Location, Direct-on-Board Location Picker, or Full-Column Move Hotspot */}
                        {isInteractiveOwner && boardSelection?.validLocationIndices?.includes(idx) ? (
                          <button
                            type="button"
                            data-testid={`direct-pick-loc-${idx}`}
                            onClick={() => boardSelection.onSelectLocation?.(idx)}
                            aria-label={`Elegir ${loc.name}`}
                            className={`absolute inset-x-[2.2%] ${layout.frameClass} z-30 rounded-[10px] lg:rounded-[12px] ring-[3px] ring-[#F5CE6B] bg-[#F5CE6B]/20 hover:bg-[#F5CE6B]/32 shadow-[0_0_26px_rgba(245,206,107,0.65)] transition-all cursor-pointer flex items-center justify-center`}
                          >
                            <span className="px-3 py-1.5 rounded-lg bg-[#140F1A]/95 border border-[#F5CE6B] text-[#FFF3D1] font-display text-xs font-bold shadow-lg">
                              Elegir {loc.name}
                            </span>
                          </button>
                        ) : canMoveHere && !loc.locked ? (
                          <button
                            type="button"
                            data-testid={`direct-move-loc-${idx}`}
                            onClick={() => onMoveToLocation(idx)}
                            aria-label={`Mover ficha a ${loc.name}`}
                            className={`absolute inset-x-[2.2%] ${layout.frameClass} z-10 rounded-[10px] lg:rounded-[12px] ring-2 ring-[#F5CE6B]/70 hover:ring-[3px] hover:ring-[#F7D67C] hover:bg-[#F5CE6B]/14 transition-all cursor-pointer`}
                          />
                        ) : isCurrent && !loc.locked ? (
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-x-[2.2%] ${layout.frameClass} rounded-[10px] lg:rounded-[12px] transition-all ring-[2.5px] ring-[#F7D67C] shadow-[0_0_24px_rgba(245,206,107,0.45)]`}
                          />
                        ) : null}

                        {/* Top Printed Action Medallion Overlays */}
                        {topActions.map(({ slot, blocked, used, viaSirHiss, viaHansAdjacent }, slotIdx) =>
                          renderOfficialBoardMedallionOverlay(
                            slot,
                            blocked,
                            used,
                            viaSirHiss,
                            viaHansAdjacent,
                            isCurrent,
                            { left: topX[slotIdx] ?? '50%', top: layout.topY }
                          )
                        )}

                        {/* Bottom Printed Action Medallion Overlays */}
                        {bottomActions.map(({ slot, blocked, used, viaSirHiss, viaHansAdjacent }, slotIdx) =>
                          renderOfficialBoardMedallionOverlay(
                            slot,
                            blocked,
                            used,
                            viaSirHiss,
                            viaHansAdjacent,
                            isCurrent,
                            { left: bottomX[slotIdx] ?? '50%', top: layout.bottomY }
                          )
                        )}

                        {/* Official Full-Art Hero Fate Cards (and Hero-side Omnidroid v.10) protruding cleanly above the top edge & covering top actions */}
                        {(hasHeroes || isSyndromeOmnidroidBlockingLocation(player, idx)) && (() => {
                          const synBlockingHere = isSyndromeOmnidroidBlockingLocation(player, idx);
                          const stage = player.omnidroidStage ?? 'v10';
                          const omniImg =
                            stage === 'destroyed'
                              ? ASSETS.syndromeOmnidroidTiles.destroyed
                              : ASSETS.syndromeOmnidroidTiles.v10;
                          const omniCard = synBlockingHere ? makeSyndromeOmnidroidCard(player) : null;
                          const totalTopCards = loc.heroes.length + (synBlockingHere ? 1 : 0);
                          const widthClass =
                            totalTopCards === 1
                              ? 'w-[96px] md:w-[106px] lg:w-[126px]'
                              : totalTopCards === 2
                                ? 'w-[84px] md:w-[92px] lg:w-[108px]'
                                : 'w-[74px] md:w-[82px] lg:w-[96px]';

                          return (
                            <div className="pointer-events-none absolute bottom-[63%] inset-x-[2%] z-30 flex items-end justify-center">
                              <div
                                className={`pointer-events-auto flex items-end justify-center ${
                                  totalTopCards > 1 ? '-space-x-5 lg:-space-x-7' : ''
                                }`}
                              >
                                {synBlockingHere && omniCard && (
                                  <div
                                    key="__syn_omnidroid_hero__"
                                    className={`relative shrink-0 transition-transform duration-150 hover:z-40 ${widthClass}`}
                                    style={{ zIndex: 35 }}
                                  >
                                    <button
                                      type="button"
                                      data-testid={`syn-omnidroid-hero-${idx}`}
                                      onClick={() =>
                                        onInspectCard({
                                          kind: 'villain',
                                          card: omniCard,
                                          villainId: 'syndrome',
                                          effectiveStrength: getSyndromeOmnidroidStrength(stage),
                                        })
                                      }
                                      className="group relative w-full aspect-[63/88] rounded-[8px] overflow-hidden border-2 border-[#F48C42] bg-[#1D0C05] shadow-[0_10px_22px_rgba(0,0,0,0.88)] hover:-translate-y-1 transition-transform cursor-pointer block"
                                      title={omniCard.name}
                                    >
                                      <img
                                        src={omniImg}
                                        alt={omniCard.name}
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover"
                                      />
                                      <span className="pointer-events-none absolute inset-x-0 bottom-0 px-1 py-0.5 bg-[#1D0C05]/95 border-t border-[#F48C42] text-[#FDE8D7] text-[8px] font-display font-bold text-center truncate">
                                        {stage === 'destroyed' ? 'DESTRUIDO' : 'LADO HÉROE · F7'}
                                      </span>
                                    </button>
                                  </div>
                                )}
                                {loc.heroes.slice(0, synBlockingHere ? 2 : 3).map((hero: FateCardInstance, hIdx) => {
                                  const effStr = getHeroEffectiveStrength(loc, hero, player);
                                  const isHeroPickable = Boolean(
                                    isInteractiveOwner && boardSelection?.validHeroUids?.has(hero.uid)
                                  );
                                  const isHeroSelected = Boolean(
                                    isInteractiveOwner && boardSelection?.selectedHeroUid === hero.uid
                                  );
                                  return (
                                    <div
                                      key={hero.uid}
                                      className={`relative shrink-0 transition-all duration-150 hover:z-40 rounded-lg ${widthClass} ${
                                        isHeroSelected
                                          ? 'ring-2 ring-rose-400 shadow-[0_0_20px_rgba(251,113,133,0.85)] -translate-y-1.5 z-40'
                                          : isHeroPickable
                                            ? 'ring-2 ring-[#F5CE6B] shadow-[0_0_18px_rgba(245,206,107,0.8)] hover:-translate-y-1.5 animate-pulse'
                                            : ''
                                      }`}
                                      style={{ zIndex: isHeroSelected ? 45 : 30 + hIdx }}
                                    >
                                      <FateCardView
                                        card={hero}
                                        effectiveStrength={effStr}
                                        size="board"
                                        canRemoveDisguise={
                                          isInteractiveOwner && player.power >= 2 && !game.pending
                                        }
                                        onRemoveDisguise={
                                          isInteractiveOwner && onRemoveHeroDisguise
                                            ? () => onRemoveHeroDisguise(idx, hero.uid)
                                            : undefined
                                        }
                                        onClick={() => {
                                          if (isHeroPickable && boardSelection?.onSelectHero) {
                                            boardSelection.onSelectHero(idx, hero);
                                          } else {
                                            onInspectCard({
                                              kind: 'fate',
                                              card: hero,
                                              effectiveStrength: effStr,
                                            });
                                          }
                                        }}
                                      />
                                      {isHeroSelected && (
                                        <span className="pointer-events-none absolute -top-2 right-0 z-20 px-1.5 py-0.5 rounded bg-rose-500 text-white font-display text-[8.5px] font-bold uppercase shadow">
                                          Objetivo
                                        </span>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                              {loc.heroes.length > (synBlockingHere ? 2 : 3) && (
                                <div className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 text-center text-[9.5px] font-bold bg-[#F3EBDA] text-[#3B2B18] border border-[#C7A972] rounded px-1.5 py-0.5 shadow whitespace-nowrap z-20">
                                  +{loc.heroes.length - (synBlockingHere ? 2 : 3)} más
                                </div>
                              )}
                            </div>
                          );
                        })()}

                        {/* Center Official Sculpted Mover Pawn, Locked Badge, OR Move Hint */}
                        <div
                          className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center ${
                            isCurrent && !loc.locked
                              ? 'z-10 h-[30%] max-h-[112px] pointer-events-none'
                              : canMoveHere && !loc.locked
                                ? 'z-20 pointer-events-none'
                                : 'z-20'
                          }`}
                          style={{ top: layout.moverTop }}
                        >
                          {loc.locked ? (
                            <div
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#18111D]/92 border-2 border-[#E2B555] text-[#F9DE96] text-[10px] font-display font-bold shadow-[0_6px_18px_rgba(0,0,0,0.85)]"
                              title={
                                player.villainId === 'jafar'
                                  ? 'Bloqueada — juega el Colgante Escarabajo para desbloquear'
                                  : player.villainId === 'ursula'
                                    ? 'Bloqueada por Candado — juega Cambiar de Forma para mover el candado'
                                    : player.villainId === 'evil_queen'
                                      ? 'Bloqueada — juega los 4 Ingredientes distintos para desbloquear la Cabaña'
                                      : player.villainId === 'lady_tremaine'
                                        ? 'Bloqueada — juega Invitación del Rey para desbloquear el Salón de Baile'
                                        : 'Bloqueada — juega el Mapa de Nunca Jamás para desbloquear'
                              }
                              aria-label="Locación bloqueada"
                            >
                              <Lock className="w-3.5 h-3.5 shrink-0" />
                              <span className="hidden lg:inline">Bloqueada</span>
                            </div>
                          ) : isCurrent ? (
                            canStayHere ? (
                              <div className="flex flex-col items-center justify-center gap-0.5 h-full pointer-events-none">
                                <div className="h-[78%] aspect-square flex items-center justify-center">
                                  {renderMoverToken(true, true)}
                                </div>
                                <button
                                  type="button"
                                  data-testid="stay-here-btn"
                                  onClick={() => onMoveToLocation(idx)}
                                  aria-label={`Permanecer en ${loc.name} (${player.tmCanStayThisTurn && player.villainId === 'tamatoa' ? 'Maui Estrella de Mar' : 'Desvanecerse'})`}
                                  className="pointer-events-auto px-2 py-0.5 rounded-md font-display text-[9px] lg:text-[10px] font-bold tracking-wide text-[#0E091A] bg-[#C4B5FD] hover:bg-[#DDD6FE] transition-all whitespace-nowrap cursor-pointer shadow-[0_6px_16px_rgba(0,0,0,0.85)] border border-white/80"
                                >
                                  Permanecer aquí
                                </button>
                              </div>
                            ) : (
                              <div className="relative flex items-center justify-center h-full pointer-events-none">
                                {renderMoverToken(false, true)}
                                {player.villainId === 'syndrome' && (player.noCapesCards?.length ?? 0) > 0 && (
                                  <span
                                    data-testid="syndrome-no-capes-badge"
                                    title="¡Sin Capas!: no puedes mover en tu próximo turno"
                                    className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 px-1.5 py-px rounded bg-[#7F1D1D]/95 border border-[#FCA5A5] text-[#FEE2E2] text-[8.5px] font-display font-bold whitespace-nowrap shadow-md"
                                  >
                                    ¡Sin Capas!
                                  </span>
                                )}
                                {player.villainId === 'oogie_boogie' && getOogieHelloPenalty(player) > 0 && (
                                  <span
                                    data-testid="oogie-hello-badge"
                                    title={`¡Hola, Oogie!: -${getOogieHelloPenalty(player)} en la próxima tirada`}
                                    className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 px-1.5 py-px rounded bg-[#451A03]/95 border border-[#F59E0B] text-[#FDE68A] text-[8.5px] font-display font-bold whitespace-nowrap shadow-md"
                                  >
                                    ¡Hola, Oogie! -{getOogieHelloPenalty(player)}
                                  </span>
                                )}
                              </div>
                            )
                          ) : canMoveHere ? (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none px-2.5 lg:px-3 py-1 rounded-md font-display text-[10px] lg:text-[11px] font-bold tracking-wide text-[#FFF3D1] bg-[#140F1A]/85 border border-[#F5CE6B]/75 whitespace-nowrap shadow-[0_6px_16px_rgba(0,0,0,0.8)]"
                            >
                              Tocar para mover
                            </span>
                          ) : null}
                        </div>

                        {/* Oogie Boogie: Santa Atroz Prisionero + Impostores junto a la Guarida */}
                        {player.villainId === 'oogie_boogie' &&
                          idx === 3 &&
                          player.oogieSandyClawsInPlay !== false && (() => {
                            const impCount = player.oogieImpostorPile?.length ?? 0;
                            return (
                              <div
                                data-testid="oogie-sandy-claws-tile"
                                title={`Santa Atroz Prisionero (${impCount}/4 Impostores colocados)`}
                                className="pointer-events-none absolute bottom-[2%] right-[3%] z-30 flex items-center gap-1.5 px-1.5 py-1 rounded-md border border-[#A3E635]/80 bg-[#14200C]/95 shadow-[0_4px_14px_rgba(0,0,0,0.85)]"
                              >
                                <img
                                  src={ASSETS.oogieSandyClawsTile}
                                  alt="Santa Atroz"
                                  referrerPolicy="no-referrer"
                                  className="w-6 h-8 rounded-[3px] object-cover border border-[#A3E635]/50 shrink-0"
                                />
                                <div className="leading-tight">
                                  <div className="text-[8.5px] font-display font-bold text-[#ECFCCB] whitespace-nowrap">
                                    Santa Atroz
                                  </div>
                                  <div className="text-[9px] font-bold text-[#A3E635] tabular-nums whitespace-nowrap">
                                    Impostores {impCount}/4
                                  </div>
                                </div>
                              </div>
                            );
                          })()}

                        {/* Lotso: Buzz Lightyear Guardian tile when on his Guardian side */}
                        {player.villainId === 'lotso' &&
                          (player.buzzMode ?? 'guardian') === 'guardian' &&
                          getLotsoBuzzLocationIndex(player) === idx && (
                            <div
                              data-testid={`lotso-buzz-guardian-${idx}`}
                              title="Buzz Lightyear (Guardián): los Héroes aquí no pueden ser Derrotados."
                              className="pointer-events-none absolute top-[1.2%] left-[3%] z-40 w-[52px] md:w-[60px] lg:w-[68px] aspect-[63/88] rounded-[6px] overflow-hidden border-2 border-[#38BDF8] bg-[#0B1D2E] shadow-[0_6px_16px_rgba(0,0,0,0.9),0_0_12px_rgba(56,189,248,0.5)]"
                            >
                              <img
                                src={ASSETS.lotsoBuzzTiles.guardian}
                                alt="Buzz Lightyear (Guardián)"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute inset-x-0 bottom-0 bg-[#082F49]/95 text-[#BAE6FD] text-[7.5px] font-display font-bold text-center leading-tight py-px border-t border-[#38BDF8]/70">
                                GUARDIÁN
                              </span>
                            </div>
                          )}

                        {/* Yzma: 4 separate Fate Deck pills positioned inside the bottom gold arches */}
                        {player.villainId === 'yzma' && (() => {
                          const yDeck = getYzmaFateDecks(player)[idx] ?? [];
                          return (
                            <div
                              data-testid={`yzma-fate-deck-${idx}`}
                              title={`Mazo de Destino en ${loc.name}: ${pluralize(yDeck.length, 'carta', 'cartas')}`}
                              className="pointer-events-none absolute bottom-[0.6%] left-1/2 -translate-x-1/2 z-20 px-2 py-0.5 rounded-t-md bg-[#1D0B28]/92 border border-[#E5B9FF]/65 border-b-0 text-[#F5E8FF] font-display text-[9px] lg:text-[10.5px] font-bold tabular-nums whitespace-nowrap shadow"
                            >
                              Destino: {yDeck.length}
                            </div>
                          );
                        })()}

                        {/* Cruella: compact puppy token indicator badge on location */}
                        {player.villainId === 'cruella' && (loc.puppyTokens?.length ?? 0) > 0 && (
                          <div
                            title={`${(loc.puppyTokens ?? []).map((t) => `${t.value}`).join(' + ')} cachorros en ${loc.name}`}
                            className="pointer-events-none absolute bottom-[2%] right-[3%] z-20 px-1.5 py-0.5 rounded bg-[#451119]/92 border border-[#F5CE6B]/70 text-[#FAF0D4] text-[9px] lg:text-[10px] font-bold tabular-nums shadow"
                          >
                            🐾 {(loc.puppyTokens ?? []).reduce((s, t) => s + t.value, 0)}
                          </div>
                        )}

                        {/* Pete: interactive goal token indicator badge on location */}
                        {player.villainId === 'pete' && loc.peteGoal && (() => {
                          const goal = loc.peteGoal;
                          const isRevealed = goal.completed || goal.revealed || !player.isAi;
                          return (
                            <button
                              type="button"
                              data-testid={`pete-board-goal-${idx}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setInspectedPeteGoalIdx(idx);
                              }}
                              aria-label={`Ver ficha de objetivo ${isRevealed ? goal.name : 'Oculto'} en ${loc.name}`}
                              title={
                                isRevealed
                                  ? `Pulsa para ampliar · ${goal.name}: ${goal.description} (${goal.completed ? '¡Completado!' : 'Pendiente'})`
                                  : 'Pulsa para ampliar · Objetivo Oculto'
                              }
                              className={`cursor-pointer absolute bottom-[2%] left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded flex items-center gap-1 shadow-md border text-[9px] lg:text-[10px] font-bold tabular-nums whitespace-nowrap transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                                goal.completed
                                  ? 'bg-[#14532D]/95 border-[#4ADE80] hover:border-[#86EFAC] text-[#DCFCE7]'
                                  : isRevealed
                                    ? 'bg-[#18111D]/92 border-[#C5A059]/75 hover:border-[#F5CE6B] text-[#F5E6C8]'
                                    : 'bg-[#18111D]/90 border-white/25 hover:border-amber-300/70 text-[#D6D3D1]'
                              }`}
                            >
                              <span className={goal.completed ? 'text-[#4ADE80]' : 'text-[#E5C169]'}>
                                {goal.completed ? '✓' : '◆'}
                              </span>
                              <span className="truncate max-w-[90px] lg:max-w-[120px]">
                                {isRevealed ? goal.name : 'Oculto'}
                              </span>
                            </button>
                          );
                        })()}

                        {/* Gaston: Authentic Bronze Obstacle Tokens positioned on the 2 diamond spaces */}
                        {player.villainId === 'gaston' && (() => {
                          const obsCount = Math.max(0, Math.min(2, loc.obstacles ?? 0));
                          if (obsCount <= 0) return null;
                          const belleBlocks = hasBelleInPlay(player);
                          return (
                            <>
                              {[0, 1].map((slotIdx) => {
                                if (slotIdx >= obsCount) return null;
                                return (
                                  <div
                                    key={`gaston-obs-${idx}-${slotIdx}`}
                                    data-testid={`gaston-obstacle-${idx}-${slotIdx}`}
                                    title={
                                      belleBlocks
                                        ? `Obstáculo ${slotIdx + 1} en ${loc.name} (Bella impide retirarlo)`
                                        : `Obstáculo ${slotIdx + 1} en ${loc.name} (${obsCount}/2)`
                                    }
                                    aria-label={`Obstáculo en ${loc.name}`}
                                    className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
                                    style={{
                                      top: '43.6%',
                                      left: slotIdx === 0 ? '20.5%' : '79.5%',
                                    }}
                                  >
                                    <div
                                      className={`w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 rounded-[7px] flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.75)] transition-all ${
                                        belleBlocks
                                          ? 'ring-2 ring-[#F59E0B]/85 border border-[#FDE68A]'
                                          : 'border border-[#E7BC78]/85'
                                      }`}
                                      style={{
                                        background:
                                          'linear-gradient(145deg, #8B5733 0%, #5B341B 60%, #3E210F 100%)',
                                        boxShadow:
                                          'inset 0 1px 1px rgba(255,226,178,0.45), inset 0 -2px 3px rgba(0,0,0,0.45), 0 4px 10px rgba(0,0,0,0.72)',
                                      }}
                                    >
                                      <svg
                                        viewBox="0 0 24 24"
                                        className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-[#F5D293]"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                      >
                                        <path d="M5 7c0-2 2-3.5 3.5-3.5S10 5 10 6" />
                                        <path d="M19 7c0-2-2-3.5-3.5-3.5S14 5 14 6" />
                                        <path d="M6.5 9.5C5 11.5 5 15 7.5 17.5C9.5 19.5 14.5 19.5 16.5 17.5C19 15 19 11.5 17.5 9.5C16.5 8 14.5 6.8 12 6.8C9.5 6.8 7.5 8 6.5 9.5Z" />
                                        <path d="M9.5 12h.01M14.5 12h.01" strokeWidth="2.4" />
                                        <path d="M10.5 15.2l1.5-.8 1.5.8" />
                                      </svg>
                                    </div>
                                  </div>
                                );
                              })}
                            </>
                          );
                        })()}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Left Objective Counter + 4-Column Tucked Villain Cards Tray aligned cleanly beneath the printed board (zero overlap with printed objective box!) */}
              <div className="pt-1.5 flex items-stretch gap-2 pr-[0.4%]">
                <div className="w-[15.6%] shrink-0 rounded-b-md bg-[#14101B]/95 light:bg-[#F7F0E1]/95 border border-white/10 light:border-[#B89047]/45 px-2 py-2 flex flex-col justify-center gap-1">
                  <div className="flex items-center justify-between gap-1 text-[9.5px] lg:text-[10.5px]">
                    <span className="font-display font-bold text-[#F5D687] light:text-[#7A4D08] uppercase tracking-wider">
                      {player.villainId === 'queen_of_hearts'
                        ? 'Arcos'
                        : player.villainId === 'captain_hook'
                          ? 'Peter'
                          : player.villainId === 'maleficent'
                            ? 'Maldic.'
                            : player.villainId === 'hades'
                              ? 'Titanes'
                              : player.villainId === 'evil_queen'
                                ? 'Veneno'
                                : player.villainId === 'dr_facilier'
                                  ? 'Objetivo'
                                  : player.villainId === 'scar'
                                    ? 'Sucesión'
                                    : player.villainId === 'yzma'
                                      ? 'Objetivo'
                                      : player.villainId === 'cruella'
                                        ? 'Cachorros'
                                        : player.villainId === 'mother_gothel'
                                          ? 'Confianza'
                                          : player.villainId === 'pete'
                                            ? 'Objetivos'
                                            : player.villainId === 'madam_mim'
                                              ? 'Merlín'
                                              : player.villainId === 'gaston'
                                                ? 'Obstác.'
                                                : player.villainId === 'jafar' ||
                                                    player.villainId === 'ursula' ||
                                                    player.villainId === 'ratigan' ||
                                                    player.villainId === 'horned_king' ||
                                                    player.villainId === 'lady_tremaine' ||
                                                    player.villainId === 'lotso' ||
                                                    player.villainId === 'syndrome' ||
                                                    player.villainId === 'oogie_boogie' ||
                                                    player.villainId === 'davy_jones' ||
                                                    player.villainId === 'ernesto_de_la_cruz' ||
                                                    player.villainId === 'king_candy' ||
                                                    player.villainId === 'prince_hans' ||
                                                    player.villainId === 'sanderson_sisters' ||
                                                    player.villainId === 'shere_khan' ||
                                                    player.villainId === 'tamatoa' ||
                                                    player.villainId === 'torta_evil_twin'
                                                  ? 'Objetivo'
                                                  : 'Poder'}
                    </span>
                    <span className="font-mono font-bold text-[#FFF3D1] light:text-[#22182C] tabular-nums">
                      {player.villainId === 'queen_of_hearts' || player.villainId === 'maleficent'
                        ? `${progress.current}/${progress.target}`
                        : player.villainId === 'scar'
                          ? `${getScarSuccessionStrength(player)}/15`
                          : player.villainId === 'cruella'
                            ? `${getCruellaCapturedTotal(player)}/99`
                            : player.villainId === 'mother_gothel'
                              ? `${getMotherGothelTrust(player)}/10`
                              : player.villainId === 'pete'
                                ? `${player.locations.filter((l) => l.peteGoal?.completed).length}/4`
                                : player.villainId === 'madam_mim'
                                  ? `${(player.merlinDiscard ?? []).length}/7`
                                  : player.villainId === 'gaston'
                                    ? `${8 - getGastonRemainingObstacles(player)}/8`
                                    : player.villainId === 'yzma'
                                    ? progress.readyToWin
                                      ? '¡Listo!'
                                      : `${progress.current}/${progress.target}`
                                    : player.villainId === 'evil_queen'
                                      ? `${player.poison ?? 0} · ${countDistinctIngredientsPlayed(player)}/4`
                                      : player.villainId === 'ratigan'
                                        ? (player.ratiganObjective ?? 'superior_mind') === 'the_rat'
                                          ? progress.readyToWin
                                            ? '¡Listo!'
                                            : 'La Rata'
                                          : progress.readyToWin
                                            ? '¡Listo!'
                                            : `${progress.current}/${progress.target}`
                                        : player.villainId === 'jafar' ||
                                            player.villainId === 'ursula' ||
                                            player.villainId === 'hades' ||
                                            player.villainId === 'dr_facilier' ||
                                            player.villainId === 'horned_king' ||
                                            player.villainId === 'lady_tremaine' ||
                                            player.villainId === 'lotso' ||
                                            player.villainId === 'syndrome' ||
                                            player.villainId === 'oogie_boogie' ||
                                            player.villainId === 'davy_jones' ||
                                            player.villainId === 'ernesto_de_la_cruz' ||
                                            player.villainId === 'king_candy' ||
                                            player.villainId === 'prince_hans' ||
                                            player.villainId === 'sanderson_sisters' ||
                                            player.villainId === 'shere_khan' ||
                                            player.villainId === 'tamatoa' ||
                                            player.villainId === 'torta_evil_twin'
                                          ? progress.readyToWin
                                            ? '¡Listo!'
                                            : `${progress.current}/${progress.target}`
                                          : player.villainId === 'captain_hook'
                                            ? panInJolly
                                              ? '¡Jolly!'
                                              : panInRealm
                                                ? 'En Reino'
                                                : 'Mazo'
                                            : `${player.power}/20`}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#0C0912] light:bg-[#DFD2B8] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor: villainDef.theme.accentBright,
                      }}
                    />
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-4 gap-2">
                  {player.locations.map((loc, idx) => (
                    <div key={`tray_${loc.id}`} className="flex flex-col">
                      {renderTuckedCardsTray(loc, idx, true)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Cruella De Vil Puppy Supply (secret unless revealed!) & Captured Puppies Strip */}
              {player.villainId === 'cruella' && (
                <div
                  data-testid="cruella-puppy-tray"
                  className="mt-2 px-3 py-2 rounded-lg bg-[#230C11]/95 border border-[#D9D3C7]/35 grid grid-cols-1 lg:grid-cols-12 gap-3"
                >
                  <div className="lg:col-span-7 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#F5E8E8]">
                      <span>
                        Suministro de Fichas de Cachorro ({(player.puppySupply ?? []).length} restantes)
                      </span>
                      <span className="text-[10px] text-[#CFC4BE] font-normal">
                        {(player.puppySupply ?? []).filter((t) => t.revealed).length} reveladas ·{' '}
                        {(player.puppySupply ?? []).filter((t) => !t.revealed).length} boca abajo
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(player.puppySupply ?? []).length === 0 ? (
                        <span className="text-[11px] text-[#9E8E92]">Suministro vacío.</span>
                      ) : (
                        (player.puppySupply ?? []).map((tok) =>
                          tok.revealed ? (
                            <PuppyTokenTile key={tok.id} token={tok} size="sm" />
                          ) : (
                            <PuppyTokenTile
                              key={tok.id}
                              faceDown
                              size="sm"
                              title="Ficha de Cachorro boca abajo (Suministro)"
                            />
                          )
                        )
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#F8DC8E]">
                      <span>Cachorros Capturados</span>
                      <span className="font-mono tabular-nums">
                        {getCruellaCapturedTotal(player)} / 99
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(player.capturedPuppies ?? []).length === 0 ? (
                        <span className="text-[11px] text-[#9E8E92]">
                          {!isInteractiveOwner || player.isAi
                            ? 'Cruella aún no ha capturado fichas de Cachorro.'
                            : 'Aún no has capturado fichas de Cachorro.'}
                        </span>
                      ) : (
                        (player.capturedPuppies ?? []).map((tok) => (
                          <PuppyTokenTile key={tok.id} token={tok} size="sm" />
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Evil Queen Played Ingredients Strip (tracks the 4 unique Ingredients that unlock Dwarfs' Cottage & fuel Thunderbolt) */}
              {player.villainId === 'evil_queen' && (player.playedIngredients?.length ?? 0) > 0 && (
                <div className="mt-2 px-3 py-2 rounded-lg bg-[#1A0D24]/95 border border-[#A3E635]/45">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#BEF264] mb-1.5">
                    <span>
                      Ingredientes jugados ({countDistinctIngredientsPlayed(player)}/4 distintos)
                    </span>
                    <span className="text-[10px] text-[#D7CEB8] font-normal">
                      Permanecen en tu Reino y alimentan Relámpago
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(player.playedIngredients ?? []).map((ing) => (
                      <div key={ing.uid} className="w-[68px]">
                        <VillainCardView
                          card={ing}
                          villainId="evil_queen"
                          size="board"
                          onClick={() =>
                            onInspectCard({
                              kind: 'villain',
                              card: ing,
                              villainId: 'evil_queen',
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Flora or Infiltrate Revealed Hand Strip */}
              {!isInteractiveOwner && (floraActive || player.handRevealedToAll) && player.hand.length > 0 && (
                <div className="mt-2 px-3 py-2 rounded-lg bg-[#1A1324]/95 border border-[#F5CE6B]/45">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#FDE68A] mb-2">
                    <Eye className="w-3.5 h-3.5" />
                    <span>
                      Mano revelada {deVillano(villainDef.name)} (
                      {player.handRevealedToAll ? 'Infiltración activa' : 'Flora en juego'})
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {player.hand.map((c) => (
                      <div key={c.uid} className="w-[74px]">
                        <VillainCardView
                          card={c}
                          villainId={player.villainId}
                          size="board"
                          onClick={() =>
                            onInspectCard({
                              kind: 'villain',
                              card: c,
                              villainId: player.villainId,
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
              </div>
            </div>
          </div>
          );
        })() : (
        /* STANDARD / PROCEDURAL BOARD LAYOUT (For Villains without an official scanned board yet) */
        <div>
          {/* Mobile/Tablet Compact Villain Spine Header */}
          <div
            className="xl:hidden flex items-center justify-between gap-3 px-3 py-2 mb-2 rounded-lg border"
            style={{
              backgroundColor: cardStyle.ribbonBg,
              borderColor: `${cardStyle.boardTrim}55`,
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {villainDef.portraitUrl ? (
                <img
                  src={villainDef.portraitUrl}
                  alt={villainDef.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-12 rounded object-cover object-top border shrink-0"
                  style={{ borderColor: cardStyle.boardTrim }}
                />
              ) : (
                <div
                  className="w-10 h-12 rounded flex items-center justify-center bg-[#0B0810] border shrink-0"
                  style={{ borderColor: cardStyle.boardTrim }}
                >
                  <VillainPawn villainId={villainDef.id} accent={villainDef.theme.accent} className="w-7 h-9" />
                </div>
              )}
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-[#FAF2DE] truncate">
                  {villainDef.name}
                </div>
                <div className="text-[11px] text-[#D8CCB7] line-clamp-1">
                  {villainDef.objectiveShort}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div
                className="font-mono text-xs font-bold tabular-nums"
                style={{ color: villainDef.theme.accentBright }}
              >
                {progress.label}
              </div>
              <div className="w-20 h-1.5 mt-1 rounded-full bg-black/50 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%`, backgroundColor: villainDef.theme.accentBright }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-stretch gap-0 rounded-lg overflow-visible">
            {/* LEFT PORTRAIT & OBJECTIVE SPINE */}
            <aside
              aria-label={`Panel de objetivo de ${villainDef.name}`}
              className="hidden xl:flex w-[166px] shrink-0 flex-col justify-between rounded-l-lg overflow-hidden border-r-2 relative"
              style={{
                backgroundColor: cardStyle.ribbonBg,
                borderColor: `${cardStyle.boardTrim}80`,
                boxShadow: 'inset -6px 0 12px rgba(0,0,0,0.45)',
              }}
            >
              <div
                className="relative h-[158px] w-full overflow-hidden border-b-2"
                style={{ borderColor: `${cardStyle.boardTrim}75` }}
              >
                {villainDef.portraitUrl ? (
                  <img
                    src={villainDef.portraitUrl}
                    alt={villainDef.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{
                      background: `radial-gradient(circle at 50% 42%, ${cardStyle.glow} 0%, ${cardStyle.ribbonBg} 78%)`,
                    }}
                  >
                    <VillainPawn villainId={villainDef.id} accent={villainDef.theme.accent} className="w-16 h-24 drop-shadow-[0_6px_16px_rgba(0,0,0,0.85)]" />
                  </div>
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, rgba(12,8,18,0.12) 0%, rgba(12,8,18,0.18) 58%, ${cardStyle.ribbonBg} 100%)`,
                  }}
                />
                <div className="absolute inset-x-0 bottom-1.5 px-2 text-center">
                  <div className="font-display text-[13px] font-bold tracking-wide text-[#FAF2DE] drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] leading-tight">
                    {villainDef.name}
                  </div>
                  <div className="text-[9.5px] text-[#E3D4B4]/90 truncate">{villainDef.title}</div>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between p-2.5 bg-gradient-to-b from-[#17111C]/90 to-[#110D16]/95">
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span
                      className="font-display text-[10px] font-bold tracking-[0.16em] uppercase"
                      style={{ color: cardStyle.accentText }}
                    >
                      Objetivo
                    </span>
                    <span
                      className="font-mono text-[10.5px] font-bold tabular-nums whitespace-nowrap"
                      style={{ color: villainDef.theme.accentBright }}
                    >
                      {player.villainId === 'horned_king' ||
                      player.villainId === 'lady_tremaine' ||
                      player.villainId === 'lotso' ||
                      player.villainId === 'syndrome' ||
                      player.villainId === 'oogie_boogie' ||
                      player.villainId === 'davy_jones' ||
                      player.villainId === 'ernesto_de_la_cruz' ||
                      player.villainId === 'king_candy' ||
                      player.villainId === 'prince_hans' ||
                      player.villainId === 'sanderson_sisters' ||
                      player.villainId === 'shere_khan' ||
                      player.villainId === 'tamatoa' ||
                      player.villainId === 'torta_evil_twin'
                        ? `${progress.current}/${progress.target}`
                        : progress.label}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden mb-2">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor: villainDef.theme.accentBright,
                      }}
                    />
                  </div>
                  <p className="text-[11px] leading-snug text-[#DDD2BE]">
                    {villainDef.objectiveShort}
                  </p>
                </div>

                <div className="pt-2 mt-2 border-t border-white/10 text-[10px] text-[#B7ABBF] flex items-center justify-between">
                  <span>Poder actual</span>
                  <span className="font-display font-bold text-xs text-[#F5D073] tabular-nums">
                    {player.power}
                  </span>
                </div>
              </div>
            </aside>

            {/* 4 CONTINUOUS PANORAMIC ILLUSTRATED LOCATIONS */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2 xl:gap-0">
              {player.locations.map((loc, idx) => {
                const isCurrent = player.currentLocation === idx;
                const canMoveHere =
                  isMovePhase && !isCurrent && !loc.locked && canVillainMoveToLocation(player, idx);
                const actionStates = getLocationActionStates(player, idx);
                const topActions = actionStates.filter((a) => a.slot.position === 'top');
                const bottomActions = actionStates.filter((a) => a.slot.position === 'bottom');
                const hasHeroes = loc.heroes.length > 0;
                const panoramaStyle = getLocationPanoramaStyle(player.villainId, idx);

                return (
                  <div
                    key={loc.id}
                    data-testid={officialBoardUrl ? `location-mobile-${idx}` : `location-${idx}`}
                    className={`relative flex flex-col transition-all duration-200 ${
                      idx < 3 ? 'xl:border-r xl:border-black/75' : 'xl:rounded-r-lg'
                    } ${isCurrent && !loc.locked ? 'z-20' : 'z-10'}`}
                  >
                    <div
                      className={`relative min-h-[234px] flex flex-col justify-between p-2.5 overflow-visible transition-all duration-200 rounded-t-lg xl:rounded-none ${
                        idx === 3 ? 'xl:rounded-tr-lg' : ''
                      } ${loc.locked ? 'saturate-50' : ''}`}
                      style={{
                        boxShadow:
                          isCurrent && !loc.locked
                            ? `inset 0 0 0 2.5px ${villainDef.theme.accentBright}, 0 0 22px ${cardStyle.glow}`
                            : canMoveHere
                              ? 'inset 0 0 0 2px rgba(240,196,90,0.75)'
                              : `inset 0 0 0 1px ${cardStyle.boardTrim}40`,
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className={`absolute inset-0 bg-no-repeat overflow-hidden rounded-t-lg xl:rounded-none ${
                          idx === 3 ? 'xl:rounded-tr-lg' : ''
                        }`}
                        style={panoramaStyle}
                      >
                        <div
                          className="absolute inset-0"
                          style={{
                            background: loc.locked
                              ? 'linear-gradient(180deg, rgba(12,9,18,0.72) 0%, rgba(12,9,18,0.62) 50%, rgba(12,9,18,0.82) 100%)'
                              : 'linear-gradient(180deg, rgba(10,8,16,0.58) 0%, rgba(10,8,16,0.16) 44%, rgba(10,8,16,0.22) 60%, rgba(10,8,16,0.72) 100%)',
                          }}
                        />
                        {idx > 0 && (
                          <div className="hidden xl:block absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/55 to-transparent" />
                        )}
                      </div>

                      {/* TOP ROW: TOP ACTION MEDALLIONS + HERO OVERLAY */}
                      <div className="relative z-20 min-h-[68px]">
                        <div
                          className={`flex items-start justify-between gap-2 transition-opacity ${
                            hasHeroes && !topActions.some((a) => a.viaSirHiss)
                              ? 'opacity-30 pointer-events-none'
                              : 'opacity-100'
                          }`}
                        >
                          {topActions.map(({ slot, blocked, used, viaSirHiss, viaHansAdjacent }) =>
                            renderCircularActionMedallion(
                              slot,
                              blocked,
                              used,
                              viaSirHiss,
                              viaHansAdjacent,
                              isCurrent
                            )
                          )}
                        </div>

                        {hasHeroes && (
                          <div className="absolute -top-4 inset-x-0 z-30 flex flex-col gap-1">
                            {loc.heroes.slice(0, 2).map((hero: FateCardInstance) => {
                              const effStr = getHeroEffectiveStrength(loc, hero, player);
                              return (
                                <FateCardView
                                  key={hero.uid}
                                  card={hero}
                                  effectiveStrength={effStr}
                                  size="board"
                                  canRemoveDisguise={
                                    isInteractiveOwner && player.power >= 2 && !game.pending
                                  }
                                  onRemoveDisguise={
                                    isInteractiveOwner && onRemoveHeroDisguise
                                      ? () => onRemoveHeroDisguise(idx, hero.uid)
                                      : undefined
                                  }
                                  onClick={() =>
                                    onInspectCard({
                                      kind: 'fate',
                                      card: hero,
                                      effectiveStrength: effStr,
                                    })
                                  }
                                />
                              );
                            })}
                            {loc.heroes.length > 2 && (
                              <div className="text-center text-[10px] font-semibold bg-[#F3EBDA] text-[#3B2B18] rounded px-2 py-0.5 shadow">
                                +{loc.heroes.length - 2} Héroe más aquí
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* CENTER: LOCATION NAME RIBBON + PAWN / MOVE BUTTON / LOCK */}
                      <div className="relative z-10 my-2 flex items-center justify-between gap-2">
                        <div
                          className="min-w-0 flex-1 px-2.5 py-1.5 rounded-md border backdrop-blur-[2px] shadow-md"
                          style={{
                            backgroundColor: 'rgba(18, 13, 24, 0.82)',
                            borderColor:
                              isCurrent && !loc.locked
                                ? `${villainDef.theme.accentBright}CC`
                                : `${cardStyle.boardTrim}55`,
                          }}
                        >
                          <div className="font-display text-[13px] font-bold text-[#FAF2DE] leading-tight truncate">
                            {loc.name}
                          </div>
                          <div className="text-[10px] text-[#CFC3B0] truncate">{loc.subtitle}</div>
                        </div>

                        {loc.locked ? (
                          <div
                            className="w-11 h-11 rounded-full flex items-center justify-center bg-[#18121E]/95 border-2 border-[#C89C47] text-[#F2CA74] shadow-lg shrink-0"
                            title="Locación bloqueada — juega el Mapa de Nunca Jamás para desbloquear"
                            aria-label="Locación bloqueada"
                          >
                            <Lock className="w-5 h-5" />
                          </div>
                        ) : isCurrent ? (
                          renderMoverToken(true)
                        ) : canMoveHere ? (
                          <button
                            type="button"
                            onClick={() => onMoveToLocation(idx)}
                            aria-label={`Mover ficha a ${loc.name}`}
                            className="px-2.5 py-2 min-h-[40px] rounded-md font-display text-[11px] font-bold tracking-wide text-[#140F1A] bg-[#E5B852] hover:bg-[#F5CE75] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_4px_14px_rgba(0,0,0,0.7)] border border-[#FFF1C4]/70"
                          >
                            Mover aquí
                          </button>
                        ) : null}
                      </div>

                      {/* BOTTOM ROW: UNCOVERED ACTION MEDALLIONS (2 or 3 for The Jail) */}
                      <div
                        className={`relative z-20 flex items-end pt-1 gap-2 ${
                          bottomActions.length === 3 ? 'justify-around' : 'justify-between'
                        }`}
                      >
                        {bottomActions.map(({ slot, blocked, used, viaSirHiss, viaHansAdjacent }) =>
                          renderCircularActionMedallion(
                            slot,
                            blocked,
                            used,
                            viaSirHiss,
                            viaHansAdjacent,
                            isCurrent
                          )
                        )}
                      </div>
                    </div>

                    {renderTuckedCardsTray(loc, idx, false)}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Enlarged Pete Goal Token Inspection Modal */}
      {player.villainId === 'pete' &&
        inspectedPeteGoalIdx !== null &&
        player.locations[inspectedPeteGoalIdx]?.peteGoal &&
        (() => {
          const loc = player.locations[inspectedPeteGoalIdx];
          const goal = loc.peteGoal!;
          const isVisible = goal.completed || goal.revealed || !player.isAi;
          const tokenImgUrl = isVisible
            ? (PETE_GOAL_DEFS[goal.id]?.imageUrl ?? ASSETS.peteGoals.back)
            : ASSETS.peteGoals.back;

          let liveProgressText: string | null = null;
          if (isVisible && !goal.completed) {
            if (goal.id === 'rule_the_realm') {
              const count = player.locations.filter(
                (l) => l.allies.length > l.heroes.length
              ).length;
              liveProgressText = `Progreso actual: ${count} / 4 locaciones con más Aliados que Héroes`;
            } else if (goal.id === 'round_up') {
              const totalStr = loc.allies.reduce(
                (sum, a) => sum + getAllyEffectiveStrength(loc, a, player),
                0
              );
              liveProgressText = `Fuerza de Aliados en ${loc.name}: ${totalStr} / 10`;
            } else if (goal.id === 'strike_it_rich') {
              liveProgressText = `Objetos en ${loc.name}: ${loc.items.length} / 3`;
            } else if (goal.id === 'power_play') {
              liveProgressText = `Poder gastado este turno: ${player.powerSpentThisTurn ?? 0} / 6`;
            } else if (goal.id === 'win_big') {
              liveProgressText = `Juega «Echa una Partida» estando en ${loc.name} y obtén al menos 4 de Poder`;
            }
          }

          return createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Ficha de objetivo: ${isVisible ? goal.name : 'Objetivo Oculto'}`}
              data-testid="pete-goal-modal"
              onClick={() => setInspectedPeteGoalIdx(null)}
              className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#C5A059]/60 bg-[#14101B] shadow-[0_24px_70px_rgba(0,0,0,0.92)] p-5 sm:p-6 flex flex-col gap-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-[#231B2E] border border-[#C5A059]/45 text-[#F5D687] text-xs font-bold tracking-wide uppercase">
                      {loc.name}
                    </span>
                    {goal.completed ? (
                      <span className="px-2.5 py-0.5 rounded bg-emerald-900/90 border border-emerald-400/70 text-emerald-100 text-xs font-bold">
                        ✓ Completado
                      </span>
                    ) : !isVisible ? (
                      <span className="px-2.5 py-0.5 rounded bg-zinc-800 border border-zinc-500/60 text-zinc-200 text-xs font-semibold">
                        Objetivo Oculto
                      </span>
                    ) : goal.revealed ? (
                      <span className="px-2.5 py-0.5 rounded bg-amber-950/90 border border-amber-400/60 text-amber-200 text-xs font-semibold">
                        Revelado a los rivales
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded bg-zinc-800/90 border border-zinc-500/50 text-zinc-200 text-xs font-semibold">
                        Solo visible para Pedro
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setInspectedPeteGoalIdx(null)}
                    aria-label="Cerrar objetivo"
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-[#E8DEC8] cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Enlarged Official Goal Token Sprite */}
                <div className="flex items-center justify-center rounded-xl bg-gradient-to-b from-[#1D1826] to-[#0E0B14] border border-white/10 px-3 py-3">
                  <img
                    src={tokenImgUrl}
                    alt={isVisible ? goal.name : 'Reverso de ficha de objetivo de Pedro'}
                    className="w-full max-w-[500px] h-auto object-contain rounded-xl drop-shadow-[0_14px_28px_rgba(0,0,0,0.9)] select-none"
                    draggable={false}
                  />
                </div>

                {/* Spanish Title, Full Rule Description & Live Progress */}
                <div className="space-y-1.5 text-center px-1">
                  <h3 className="font-display text-xl font-bold text-[#FAF2DE] tracking-wide">
                    {isVisible ? goal.name : 'Objetivo Oculto'}
                  </h3>
                  <p className="text-sm text-[#D6CCB8] leading-relaxed">
                    {isVisible
                      ? goal.description
                      : 'Esta ficha permanece boca abajo para los rivales hasta que Pedro la revele o complete.'}
                  </p>
                  {liveProgressText && (
                    <p className="pt-1 text-xs font-semibold text-[#F5CE6B] tabular-nums">
                      {liveProgressText}
                    </p>
                  )}
                </div>

                {/* Quick switcher across Pete's 4 locations */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-2 border-t border-white/10">
                  {player.locations.map((l, lIdx) => {
                    if (!l.peteGoal) return null;
                    const active = lIdx === inspectedPeteGoalIdx;
                    const vis = l.peteGoal.completed || l.peteGoal.revealed || !player.isAi;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        aria-pressed={active}
                        data-active={active ? 'true' : 'false'}
                        onClick={() => setInspectedPeteGoalIdx(lIdx)}
                        className={`px-2 py-1.5 rounded-lg border text-left cursor-pointer focus:outline-none ${
                          active
                            ? 'bg-[#322544] border-[#F5CE6B] ring-2 ring-[#F5CE6B]/85 text-[#FFF3D1] shadow-[0_0_12px_rgba(245,206,107,0.3)]'
                            : 'bg-[#191422] border-white/10 hover:border-white/30 text-[#C4B9A5]'
                        }`}
                      >
                        <div className="text-[9.5px] uppercase tracking-wider opacity-70 truncate">
                          {l.name}
                        </div>
                        <div className="text-[11px] font-bold truncate flex items-center gap-1">
                          <span className={l.peteGoal.completed ? 'text-emerald-400' : 'text-amber-300'}>
                            {l.peteGoal.completed ? '✓' : '◆'}
                          </span>
                          <span className="truncate">{vis ? l.peteGoal.name : 'Oculto'}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>,
            document.body
          );
        })()}
    </section>
  );
}
