import { useState } from 'react';
import { Bot, ChevronDown, ChevronUp, Eye, Lock } from 'lucide-react';
import {
  getAllyEffectiveStrength,
  getHeroEffectiveStrength,
  getLotsoBuzzLocationIndex,
  getObjectiveProgress,
  isSyndromeOmnidroidActiveOnVillainSide,
  isSyndromeOmnidroidBlockingLocation,
} from '../game/engine';
import type { CardInstance, FateCardInstance, GameState, LocationState, PlayerState } from '../game/types';
import { ASSETS, VILLAINS } from '../game/villains';
import { PowerCauldronIcon, VillainPawn } from './VillainIcons';

interface OpponentRealmsStripProps {
  game: GameState;
  viewingPlayerIndex: number;
  handOwnerIndex: number;
  onSelectPlayer: (playerIndex: number) => void;
}

function InvertedMiniCard({
  defId,
  name,
  badge,
  badgeColor = 'bg-[#D99B2B] text-[#1A1004]',
  borderColor = 'border-[#F5CE6B]/80',
  tiny,
}: {
  defId: string;
  name: string;
  badge?: string | number;
  badgeColor?: string;
  borderColor?: string;
  tiny?: boolean;
}) {
  const img = ASSETS.fullCardImages[defId];
  return (
    <div
      className={`relative rounded-[3px] overflow-hidden border shadow bg-[#140F1C] shrink-0 ${borderColor} ${
        tiny ? 'w-[22px] h-[31px]' : 'w-[30px] h-[42px] xl:w-[34px] xl:h-[48px]'
      }`}
      title={name}
    >
      {img ? (
        <img
          src={img}
          alt={name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rotate-180"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-[6px] text-[#FAF1DF] p-0.5 text-center leading-none">
          {name.slice(0, 6)}
        </div>
      )}
      {badge !== undefined && (
        <span
          className={`absolute bottom-0 left-0 min-w-[12px] h-[12px] px-0.5 rounded-tr flex items-center justify-center font-bold text-[7.5px] leading-none shadow ${badgeColor}`}
        >
          {badge}
        </span>
      )}
    </div>
  );
}

/**
 * Renders every opponent's ACTUAL Villain Realm board inverted 180° across the top of the table,
 * updating in real time with their real board image, mover token, and real card artwork
 * (Allies/Items on the far top edge, Heroes on the near bottom edge — just like sitting across a physical table).
 */
export function OpponentRealmsStrip({
  game,
  viewingPlayerIndex,
  handOwnerIndex,
  onSelectPlayer,
}: OpponentRealmsStripProps) {
  const [collapsed, setCollapsed] = useState(false);

  const opponents = game.players.filter((p) => p.playerIndex !== handOwnerIndex);
  if (opponents.length === 0) return null;

  const isCrowded = opponents.length >= 4; // 5-6 players
  const gridColsClass =
    opponents.length === 1
      ? 'grid-cols-1 max-w-[390px] mx-auto'
      : opponents.length === 2
        ? 'grid-cols-1 md:grid-cols-2 max-w-[780px] mx-auto'
        : opponents.length === 3
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          : opponents.length === 4
            ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5';

  return (
    <section
      data-testid="opponent-realms-strip"
      aria-label="Tableros rivales en tiempo real"
      className="relative z-10 w-full bg-[#100C17]/88 border-b border-[#C8A253]/25 px-2.5 py-1 md:px-4"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-center justify-between gap-2 mb-1 px-1">
          <div className="flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-wider text-[#D8C59B]">
            <span>Mesa Rival ({opponents.length}) · Vista invertida en tiempo real</span>
          </div>
          <div className="flex items-center gap-2">
            {viewingPlayerIndex !== handOwnerIndex && (
              <button
                type="button"
                onClick={() => onSelectPlayer(handOwnerIndex)}
                className="px-2.5 py-0.5 rounded bg-[#C8A253] hover:bg-[#E5BE67] text-[#140F1A] font-display text-[10px] font-bold uppercase tracking-wider cursor-pointer"
              >
                Volver a mi Reino
              </button>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[10px] text-[#DED3E8] cursor-pointer"
            >
              {collapsed ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
              {collapsed ? 'Mostrar tableros' : 'Ocultar'}
            </button>
          </div>
        </div>

        {!collapsed && (
          <div className={`grid gap-2 ${gridColsClass}`}>
            {opponents.map((opp: PlayerState) => {
              const def = VILLAINS[opp.villainId];
              const prog = getObjectiveProgress(opp);
              const isActiveTurn = game.activePlayerIndex === opp.playerIndex;
              const isViewingThis = viewingPlayerIndex === opp.playerIndex;
              const boardUrl =
                opp.villainId === 'prince_hans' && opp.phBoardFrozen
                  ? ASSETS.princeHansFrozenBoard
                  : ASSETS.officialBoards[opp.villainId] ?? ASSETS.realmMurals[opp.villainId];
              const moverUrl = ASSETS.movers[opp.villainId];

              // Because the board image is rotated 180°, the 4 location columns visually appear in reverse order [3, 2, 1, 0],
              // and the portrait spine moves to the RIGHT side (15.2%)!
              const invertedLocIndices = [3, 2, 1, 0];

              return (
                <div
                  key={opp.playerIndex}
                  data-testid={`opponent-inverted-board-${opp.playerIndex}`}
                  onClick={() => onSelectPlayer(opp.playerIndex)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectPlayer(opp.playerIndex);
                    }
                  }}
                  className={`group rounded-lg border p-1.5 transition-all cursor-pointer flex flex-col gap-1 ${
                    isActiveTurn
                      ? 'bg-[#221933]/95 border-[#6EE7B7]/80 shadow-[0_0_16px_rgba(110,231,183,0.28)]'
                      : isViewingThis
                        ? 'bg-[#241C32]/95 border-[#F5CE6B]/85 shadow-[0_0_16px_rgba(245,206,107,0.28)]'
                        : 'bg-[#171222]/90 border-[#C8A253]/28 hover:border-[#F5CE6B]/70'
                  }`}
                  title={`Haz clic para inspeccionar el Reino de ${def.name} en pantalla completa`}
                >
                  {/* Compact Opponent Header */}
                  <div className="flex items-center justify-between gap-1.5 px-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {def.portraitUrl && (
                        <img
                          src={def.portraitUrl}
                          alt={def.name}
                          referrerPolicy="no-referrer"
                          className="w-5 h-5 rounded object-cover border border-[#C8A253]/50 shrink-0"
                        />
                      )}
                      <span className="font-display text-[11px] font-bold text-[#FAF2E1] truncate">
                        {def.name}
                      </span>
                      {opp.isAi && <Bot className="w-3 h-3 text-[#A78BFA] shrink-0" />}
                      {isActiveTurn && (
                        <span className="w-2 h-2 rounded-full bg-[#6EE7B7] animate-pulse shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0 text-[10px] tabular-nums">
                      <span className="inline-flex items-center gap-0.5 font-bold text-[#F3CA68]">
                        <PowerCauldronIcon className="w-3 h-3" />
                        {opp.power}
                      </span>
                      <span className="text-[#BEB3C7]">{opp.hand.length}🃏</span>
                      <span className="px-1 py-px rounded bg-black/45 border border-white/10 text-[#FDE68A] font-semibold">
                        {prog.current}/{prog.target}
                      </span>
                      <Eye className="w-3 h-3 text-[#C8A253] opacity-70 group-hover:opacity-100" />
                    </div>
                  </div>

                  {/* FAR TOP ROW (Opponent's Allies, Items & Curses — inverted across the table) */}
                  <div className="grid grid-cols-[1fr_15.2%] gap-0">
                    <div className="grid grid-cols-4 gap-0.5 px-0.5">
                      {invertedLocIndices.map((origIdx) => {
                        const loc: LocationState = opp.locations[origIdx];
                        const synVillain = isSyndromeOmnidroidActiveOnVillainSide(opp, origIdx);
                        return (
                          <div
                            key={`inv-ally-${loc.id}`}
                            className="flex flex-wrap items-end justify-center gap-0.5 min-h-[4px]"
                          >
                            {loc.allies.slice(0, 3).map((a: CardInstance) => (
                              <InvertedMiniCard
                                key={a.uid}
                                defId={a.defId}
                                name={`${a.name} (Fuerza ${getAllyEffectiveStrength(loc, a, opp)})`}
                                badge={getAllyEffectiveStrength(loc, a, opp)}
                                badgeColor="bg-[#16A34A] text-[#052E16]"
                                borderColor="border-[#4ADE80]/80"
                                tiny={isCrowded}
                              />
                            ))}
                            {loc.items.slice(0, 2).map((it: CardInstance) => (
                              <InvertedMiniCard
                                key={it.uid}
                                defId={it.defId}
                                name={it.name}
                                borderColor="border-[#38BDF8]/80"
                                tiny={isCrowded}
                              />
                            ))}
                            {loc.curses.slice(0, 2).map((c: CardInstance) => (
                              <InvertedMiniCard
                                key={c.uid}
                                defId={c.defId}
                                name={c.name}
                                borderColor="border-[#E879F9]/85"
                                tiny={isCrowded}
                              />
                            ))}
                            {synVillain && (
                              <span className="px-1 rounded bg-[#2E1308] border border-[#F48C42] text-[7px] font-bold text-[#FDE8D7]">
                                Omni
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div aria-hidden="true" />
                  </div>

                  {/* INVERTED (180°) OFFICIAL BOARD IMAGE + REAL MOVER */}
                  <div className="relative w-full rounded overflow-hidden border border-[#C8A253]/30 bg-[#120D1A]">
                    {boardUrl ? (
                      <img
                        src={boardUrl}
                        alt={`Tablero invertido de ${def.name}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block select-none rotate-180"
                      />
                    ) : (
                      <div className="w-full aspect-[32/10] bg-[#1C1628]" />
                    )}

                    {/* 4 inverted location overlays (portrait spine is on the right after 180° rotation) */}
                    <div className="absolute inset-0 grid grid-cols-[1fr_15.2%] pointer-events-none">
                      <div className="grid grid-cols-4 h-full">
                        {invertedLocIndices.map((origIdx) => {
                          const loc = opp.locations[origIdx];
                          const isMoverHere = opp.currentLocation === origIdx;
                          return (
                            <div
                              key={`inv-col-${loc.id}`}
                              className={`relative h-full flex items-center justify-center ${
                                isMoverHere ? 'bg-[#F5CE6B]/14 ring-1 ring-inset ring-[#F5CE6B]/70' : ''
                              }`}
                            >
                              {loc.locked && (
                                <Lock className="w-3 h-3 text-[#F5CE6B] drop-shadow" />
                              )}
                              {isMoverHere && !loc.locked && (
                                moverUrl ? (
                                  <img
                                    src={moverUrl}
                                    alt={`Ficha de ${def.name}`}
                                    referrerPolicy="no-referrer"
                                    className={`${
                                      isCrowded ? 'h-6 w-6' : 'h-7 xl:h-8'
                                    } ${
                                      def.id === 'maleficent'
                                        ? 'aspect-square rounded-full overflow-hidden object-cover border border-[#86EFAC]/70 bg-[#100C17]'
                                        : 'w-auto object-contain'
                                    } rotate-180 drop-shadow-[0_3px_8px_rgba(0,0,0,0.95)]`}
                                  />
                                ) : (
                                  <VillainPawn
                                    villainId={def.id}
                                    accent={def.theme.accent}
                                    className="w-5 h-7 rotate-180"
                                  />
                                )
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div aria-hidden="true" />
                    </div>
                  </div>

                  {/* NEAR BOTTOM ROW (Opponent's Heroes & Fate Items — closest to you across the table!) */}
                  <div className="grid grid-cols-[1fr_15.2%] gap-0">
                    <div className="grid grid-cols-4 gap-0.5 px-0.5">
                      {invertedLocIndices.map((origIdx) => {
                        const loc: LocationState = opp.locations[origIdx];
                        const fateItems = loc.fateItems ?? [];
                        const synHero = isSyndromeOmnidroidBlockingLocation(opp, origIdx);
                        const buzzHere =
                          opp.villainId === 'lotso' &&
                          (opp.buzzMode ?? 'guardian') === 'guardian' &&
                          getLotsoBuzzLocationIndex(opp) === origIdx;

                        return (
                          <div
                            key={`inv-hero-${loc.id}`}
                            className="flex flex-wrap items-start justify-center gap-0.5 min-h-[4px]"
                          >
                            {loc.heroes.slice(0, 3).map((h: FateCardInstance) => (
                              <InvertedMiniCard
                                key={h.uid}
                                defId={h.defId}
                                name={`${h.name} (Fuerza ${getHeroEffectiveStrength(loc, h, opp)})`}
                                badge={getHeroEffectiveStrength(loc, h, opp)}
                                badgeColor="bg-[#D99B2B] text-[#1A1004]"
                                borderColor="border-[#F5CE6B]/85"
                                tiny={isCrowded}
                              />
                            ))}
                            {fateItems.slice(0, 2).map((fi) => (
                              <InvertedMiniCard
                                key={fi.uid}
                                defId={fi.defId}
                                name={fi.name}
                                borderColor="border-[#C4B5FD]/85"
                                tiny={isCrowded}
                              />
                            ))}
                            {buzzHere && (
                              <span className="px-1 rounded bg-[#0C2E4A] border border-[#38BDF8] text-[7px] font-bold text-[#BAE6FD]">
                                Buzz
                              </span>
                            )}
                            {synHero && (
                              <span className="px-1 rounded bg-[#4A1C0A] border border-[#F48C42] text-[7px] font-bold text-[#FDE8D7]">
                                Omni
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div aria-hidden="true" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
