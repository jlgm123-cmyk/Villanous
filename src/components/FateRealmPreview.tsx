import { Lock, Sparkles } from 'lucide-react';
import {
  getAllyEffectiveStrength,
  getHeroEffectiveStrength,
  getLotsoBuzzLocationIndex,
  getOogieHelloPenalty,
  getSyndromeOmnidroidName,
  getYzmaFateDecks,
  isOogieJackInPlay,
  isSyndromeOmnidroidActiveOnVillainSide,
  isSyndromeOmnidroidBlockingLocation,
} from '../game/engine';
import type { CardInstance, FateCardInstance, LocationState, PlayerState } from '../game/types';
import { ASSETS, VILLAINS } from '../game/villains';
import { SmoothImage } from './SmoothImage';
import { VillainPawn } from './VillainIcons';

interface FateRealmPreviewProps {
  targetPlayer: PlayerState;
  /** Compact inline mode for target-selection cards; full interactive mode for fate_choose. */
  variant?: 'compact' | 'full';
  /** Highlighted location index currently selected in the modal. */
  selectedLocIdx?: number;
  /** Locations allowed as destination (if omitted, all unlocked locations are allowed). */
  validLocIndices?: number[];
  /** Optional click handler when user picks a location right on the preview board. */
  onSelectLocation?: (locIdx: number) => void;
  /** Optional headline override. */
  label?: string;
}

function MiniCardVisual({
  defId,
  name,
  badge,
  badgeColor = 'bg-[#D99B2B] text-[#1A1004]',
  borderColor = 'border-[#F5CE6B]/70',
  trapped,
  compact,
}: {
  defId: string;
  name: string;
  badge?: string | number;
  badgeColor?: string;
  borderColor?: string;
  trapped?: boolean;
  compact?: boolean;
}) {
  const img = ASSETS.fullCardImages[defId];
  return (
    <div
      className={`relative rounded overflow-hidden border shadow-md bg-[#161121] shrink-0 ${borderColor} ${
        compact ? 'w-[34px] h-[48px]' : 'w-[44px] h-[62px] sm:w-[52px] sm:h-[72px]'
      }`}
      title={name}
    >
      {img ? (
        <SmoothImage
          src={img}
          alt={name}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center p-1 text-center text-[8px] font-semibold text-[#FAF1DF] leading-tight">
          {name}
        </div>
      )}
      {badge !== undefined && (
        <span
          className={`absolute top-0.5 right-0.5 min-w-[15px] h-[15px] px-0.5 rounded-full flex items-center justify-center font-bold text-[8.5px] leading-none shadow ${badgeColor}`}
        >
          {badge}
        </span>
      )}
      {trapped && (
        <span
          className="absolute bottom-0.5 left-0.5 p-0.5 rounded bg-[#232A3E]/90 border border-[#D8B46C]/80 text-[#FDE68A]"
          title="Atrapado"
        >
          <Lock className="w-2.5 h-2.5" />
        </span>
      )}
    </div>
  );
}

/**
 * Live visual preview of a rival's ACTUAL Villain Realm board shown during Fate actions:
 * renders the official realm board image, official mover token, and real full card artwork
 * for every Hero, Fate Item, Ally, Item, and Curse in each location.
 */
export function FateRealmPreview({
  targetPlayer,
  variant = 'full',
  selectedLocIdx,
  validLocIndices,
  onSelectLocation,
  label,
}: FateRealmPreviewProps) {
  const def = VILLAINS[targetPlayer.villainId];
  const isCompact = variant === 'compact';
  const boardUrl =
    targetPlayer.villainId === 'prince_hans' && targetPlayer.phBoardFrozen
      ? ASSETS.princeHansFrozenBoard
      : ASSETS.officialBoards[targetPlayer.villainId] ?? ASSETS.realmMurals[targetPlayer.villainId];
  const moverUrl = ASSETS.movers[targetPlayer.villainId];

  const renderHeroRow = (loc: LocationState, idx: number) => {
    const fateItems = loc.fateItems ?? [];
    const synOmnidroidHero = isSyndromeOmnidroidBlockingLocation(targetPlayer, idx);
    const hasGuardianBuzz =
      targetPlayer.villainId === 'lotso' &&
      (targetPlayer.buzzMode ?? 'guardian') === 'guardian' &&
      getLotsoBuzzLocationIndex(targetPlayer) === idx;

    if (
      loc.heroes.length === 0 &&
      fateItems.length === 0 &&
      !synOmnidroidHero &&
      !hasGuardianBuzz
    ) {
      return null;
    }

    return (
      <div className="flex flex-wrap items-end justify-center gap-1">
        {loc.heroes.map((h: FateCardInstance) => (
          <MiniCardVisual
            key={h.uid}
            defId={h.defId}
            name={`${h.name} (Fuerza ${getHeroEffectiveStrength(loc, h, targetPlayer)})`}
            badge={getHeroEffectiveStrength(loc, h, targetPlayer)}
            badgeColor="bg-[#D99B2B] text-[#1A1004]"
            borderColor="border-[#F5CE6B]/85"
            trapped={h.trapped}
            compact={isCompact}
          />
        ))}
        {fateItems.map((fi) => (
          <MiniCardVisual
            key={fi.uid}
            defId={fi.defId}
            name={fi.name}
            borderColor="border-[#C4B5FD]/85"
            compact={isCompact}
          />
        ))}
        {hasGuardianBuzz && (
          <div
            className={`rounded overflow-hidden border border-[#38BDF8]/80 shadow ${
              isCompact ? 'w-[34px] h-[48px]' : 'w-[52px] h-[74px]'
            }`}
            title="Buzz Lightyear (Guardián)"
          >
            <SmoothImage
              src={ASSETS.lotsoBuzzTiles.guardian}
              alt="Buzz Guardián"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        {synOmnidroidHero && (
          <span className="px-1.5 py-0.5 rounded bg-[#4A1C0A]/95 border border-[#F48C42] text-[#FDE8D7] text-[9px] font-bold shadow">
            {getSyndromeOmnidroidName(targetPlayer.omnidroidStage)}
          </span>
        )}
      </div>
    );
  };

  const renderBottomRow = (loc: LocationState, idx: number) => {
    const synOmnidroidVillain = isSyndromeOmnidroidActiveOnVillainSide(targetPlayer, idx);
    const oogieSandyHere =
      targetPlayer.villainId === 'oogie_boogie' &&
      idx === 3 &&
      targetPlayer.oogieSandyClawsInPlay !== false;

    if (
      loc.allies.length === 0 &&
      loc.items.length === 0 &&
      loc.curses.length === 0 &&
      !synOmnidroidVillain &&
      !oogieSandyHere
    ) {
      return null;
    }

    return (
      <div className="flex flex-wrap items-start justify-center gap-1">
        {loc.allies.map((a: CardInstance) => (
          <MiniCardVisual
            key={a.uid}
            defId={a.defId}
            name={`${a.name} (Fuerza ${getAllyEffectiveStrength(loc, a, targetPlayer)})`}
            badge={getAllyEffectiveStrength(loc, a, targetPlayer)}
            badgeColor="bg-[#16A34A] text-[#052E16]"
            borderColor="border-[#4ADE80]/80"
            compact={isCompact}
          />
        ))}
        {loc.items.map((it: CardInstance) => (
          <MiniCardVisual
            key={it.uid}
            defId={it.defId}
            name={it.name}
            borderColor="border-[#38BDF8]/80"
            compact={isCompact}
          />
        ))}
        {loc.curses.map((c: CardInstance) => (
          <MiniCardVisual
            key={c.uid}
            defId={c.defId}
            name={c.name}
            borderColor="border-[#E879F9]/85"
            compact={isCompact}
          />
        ))}
        {oogieSandyHere && (
          <div
            className={`rounded overflow-hidden border border-[#A3E635]/80 shadow ${
              isCompact ? 'w-[34px] h-[48px]' : 'w-[52px] h-[74px]'
            }`}
            title={`Santa Atroz Prisionero (Impostores: ${targetPlayer.oogieImpostorPile?.length ?? 0}/4)`}
          >
            <SmoothImage
              src={ASSETS.oogieSandyClawsTile}
              alt="Santa Atroz"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        {synOmnidroidVillain && (
          <span className="px-1.5 py-0.5 rounded bg-[#2E1308]/95 border border-[#F48C42] text-[#FDE8D7] text-[9px] font-bold shadow">
            {getSyndromeOmnidroidName(targetPlayer.omnidroidStage)}
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      data-testid={isCompact ? `fate-preview-compact-${targetPlayer.playerIndex}` : 'fate-target-realm-preview'}
      className={`rounded-xl border border-[#C8A253]/40 light:border-[#B89047]/45 bg-[#100C17]/95 light:bg-[#F3EBDC]/95 overflow-hidden ${
        isCompact ? 'p-1.5 space-y-1' : 'p-2 space-y-1.5'
      }`}
    >
      {!isCompact && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 min-w-0">
            {def.portraitUrl ? (
              <SmoothImage
                src={def.portraitUrl}
                alt={def.name}
                className="w-6 h-6 rounded object-cover bg-[#0B0810] border border-[#C8A253]/55 shrink-0"
              />
            ) : (
              <VillainPawn villainId={def.id} accent={def.theme.accent} className="w-4 h-5 shrink-0" />
            )}
            <span className="font-display text-xs font-bold uppercase tracking-wider text-[#F3CA68] light:text-[#7A4D08] truncate">
              {label ?? `Reino de ${def.name}`}
            </span>
          </div>
          {onSelectLocation && (
            <span className="text-[11px] font-semibold text-[#FDE68A] light:text-[#875307] inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Toca una locación del tablero o abajo
            </span>
          )}
        </div>
      )}

      {/* Top row: Hero & Fate Item cards hovering above their real board columns */}
      <div className="preserve-card-theme grid grid-cols-[15.2%_1fr] gap-0">
        <div aria-hidden="true" />
        <div className="grid grid-cols-4 gap-1 px-1">
          {targetPlayer.locations.map((loc, idx) => (
            <div key={`top-${loc.id}`} className="flex flex-col items-center justify-end min-h-[8px]">
              {renderHeroRow(loc, idx)}
            </div>
          ))}
        </div>
      </div>

      {/* Real Official Board Image with Interactive 4-Column Overlay + Real Mover */}
      <div className="preserve-card-theme relative w-full rounded-lg overflow-hidden border border-[#C8A253]/35 bg-[#120D1A] shadow-lg">
        {boardUrl ? (
          <SmoothImage
            src={boardUrl}
            alt={`Tablero oficial de ${def.name}`}
            className="w-full h-auto block select-none"
          />
        ) : (
          <div className="w-full aspect-[32/10] bg-[#1C1628]" />
        )}

        {/* Interactive 4-Location Columns aligned to official board (portrait occupies ~15.2% on left) */}
        <div className="absolute inset-0 grid grid-cols-[15.2%_1fr]">
          <div aria-hidden="true" />
          <div className="grid grid-cols-4 h-full">
            {targetPlayer.locations.map((loc, idx) => {
              const isValid = validLocIndices ? validLocIndices.includes(idx) : !loc.locked;
              const isSelected = selectedLocIdx === idx;
              const isMoverHere = targetPlayer.currentLocation === idx;
              const clickable = Boolean(onSelectLocation && isValid);
              const obstacles = targetPlayer.villainId === 'gaston' ? (loc.obstacles ?? 0) : 0;
              const puppies = loc.puppyTokens?.length ?? 0;
              const yzmaCount =
                targetPlayer.villainId === 'yzma'
                  ? (getYzmaFateDecks(targetPlayer)[idx]?.length ?? 0)
                  : null;
              const oogieHelloPenalty =
                targetPlayer.villainId === 'oogie_boogie' && isMoverHere
                  ? getOogieHelloPenalty(targetPlayer)
                  : 0;
              const oogieJackOut =
                targetPlayer.villainId === 'oogie_boogie' && idx === 3 && isOogieJackInPlay(targetPlayer);

              const content = (
                <div className="relative w-full h-full flex flex-col items-center justify-between p-1">
                  {/* Top status badges */}
                  <div className="flex flex-wrap items-center justify-center gap-0.5 z-10">
                    {loc.locked && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/80 border border-[#F5CE6B]/70 text-[#F5CE6B] text-[9px] font-bold">
                        <Lock className="w-2.5 h-2.5" />
                        Cerrada
                      </span>
                    )}
                    {isSelected && (
                      <span className="px-1.5 py-0.5 rounded bg-[#F5CE6B] text-[#1A1004] text-[9px] font-extrabold uppercase tracking-wider shadow">
                        Elegida
                      </span>
                    )}
                    {obstacles > 0 && (
                      <span className="px-1 py-px rounded bg-[#3B2610]/90 border border-[#D99B2B]/70 text-[#FDE68A] text-[8.5px] font-bold">
                        Obst. ×{obstacles}
                      </span>
                    )}
                    {puppies > 0 && (
                      <span className="px-1 py-px rounded bg-[#3D1528]/90 border border-[#F472B6]/70 text-[#FCE7F3] text-[8.5px] font-bold">
                        Cach. ×{puppies}
                      </span>
                    )}
                    {yzmaCount !== null && (
                      <span className="px-1 py-px rounded bg-[#241236]/90 border border-[#D8B4FE]/70 text-[#F3E8FF] text-[8.5px] font-bold">
                        Mazo {yzmaCount}
                      </span>
                    )}
                    {oogieHelloPenalty > 0 && (
                      <span className="px-1 py-px rounded bg-[#3B2610]/90 border border-[#F59E0B]/70 text-[#FDE68A] text-[8.5px] font-bold">
                        -{oogieHelloPenalty}
                      </span>
                    )}
                    {oogieJackOut && (
                      <span className="px-1 py-px rounded bg-[#3B2610]/90 border border-[#A3E635]/70 text-[#D9F99D] text-[8.5px] font-bold">
                        Jack
                      </span>
                    )}
                  </div>

                  {/* Real Mover Image positioned on the rival's current location */}
                  {isMoverHere && (
                    <div
                      className="z-10 pointer-events-none flex items-center justify-center"
                      title={`${def.name} está en ${loc.name}`}
                    >
                      {moverUrl ? (
                        <SmoothImage
                          src={moverUrl}
                          alt={`Ficha de ${def.name}`}
                          className={`${
                            isCompact ? 'h-8' : 'h-10 sm:h-11'
                          } ${
                            def.id === 'maleficent'
                              ? 'aspect-square rounded-full overflow-hidden object-cover border border-[#86EFAC]/70 bg-[#100C17]'
                              : 'w-auto object-contain'
                          } drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]`}
                        />
                      ) : (
                        <VillainPawn
                          villainId={def.id}
                          accent={def.theme.accent}
                          className={isCompact ? 'w-5 h-7' : 'w-8 h-10'}
                        />
                      )}
                    </div>
                  )}

                  {/* Clickable hover hint */}
                  {clickable && !isSelected && !isCompact && (
                    <span className="opacity-0 group-hover/col:opacity-100 transition-opacity px-2 py-0.5 rounded bg-[#140F1A]/90 border border-[#F5CE6B]/75 text-[#FEF3C7] text-[9.5px] font-bold">
                      Elegir {loc.name}
                    </span>
                  )}
                </div>
              );

              const colClasses = `group/col relative h-full transition-all border-2 ${
                isSelected
                  ? 'border-[#F5CE6B] bg-[#F5CE6B]/20 shadow-[inset_0_0_20px_rgba(245,206,107,0.35)]'
                  : clickable
                    ? 'border-transparent hover:border-[#F5CE6B]/80 hover:bg-[#F5CE6B]/12 cursor-pointer'
                    : !isValid
                      ? 'border-transparent bg-black/50 opacity-60'
                      : 'border-transparent'
              }`;

              return clickable ? (
                <button
                  key={loc.id}
                  type="button"
                  data-testid={`fate-preview-loc-${idx}`}
                  onClick={() => onSelectLocation?.(idx)}
                  aria-label={`Elegir ${loc.name}`}
                  className={colClasses}
                >
                  {content}
                </button>
              ) : (
                <div key={loc.id} data-testid={`fate-preview-loc-${idx}`} className={colClasses}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom row: Ally, Item & Curse cards positioned right below their real board columns */}
      <div className="grid grid-cols-[15.2%_1fr] gap-0">
        <div aria-hidden="true" />
        <div className="grid grid-cols-4 gap-1 px-1">
          {targetPlayer.locations.map((loc, idx) => (
            <div key={`bot-${loc.id}`} className="flex flex-col items-center justify-start min-h-[8px]">
              {renderBottomRow(loc, idx)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
