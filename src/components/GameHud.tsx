import { BookOpen, Bot, Eye, Moon, Pause, Shield, Sun, Volume2, VolumeX, Wifi } from 'lucide-react';
import {
  findKronkInPlayer,
  getCruellaCapturedTotal,
  getGastonRemainingObstacles,
  getMotherGothelTrust,
  getObjectiveProgress,
  getRapunzelLocationIndex,
  getScarSuccessionStrength,
  getYzmaFateDecks,
  hasBelleInPlay,
  hasHenWenInPlay,
  isKuzcoInRealm,
  isMufasaInSuccession,
  isPlayerProtectedByFateToken,
  getLotsoZeroStrengthHeroesInCaterpillar,
  getOogieHelloPenalty,
  getSyndromeMajorModificationCopies,
  getSyndromeOmnidroidName,
  isOogieJackInPlay,
} from '../game/engine';
import { deVillano } from '../game/spanish';
import { VILLAINS } from '../game/villains';
import type { GameState } from '../game/types';
import { SmoothImage } from './SmoothImage';
import { PowerCauldronIcon, VillainPawn } from './VillainIcons';

interface GameHudProps {
  game: GameState;
  viewingPlayerIndex: number;
  handOwnerIndex: number;
  onlineRoomCode?: string | null;
  muted: boolean;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onChangeView: (idx: number) => void;
  onOpenGuide: () => void;
  onToggleMute: () => void;
  onPause: () => void;
}

export function GameHud({
  game,
  viewingPlayerIndex,
  handOwnerIndex,
  onlineRoomCode,
  muted,
  theme,
  onToggleTheme,
  onChangeView,
  onOpenGuide,
  onToggleMute,
  onPause,
}: GameHudProps) {
  const activePlayer = game.players[game.activePlayerIndex];
  const activeDef = VILLAINS[activePlayer.villainId];
  const viewedPlayer = game.players[viewingPlayerIndex] ?? game.players[0];
  const viewedDef = VILLAINS[viewedPlayer.villainId];

  const isViewingOwn = viewingPlayerIndex === handOwnerIndex;
  const isLargeTable = game.players.length >= 5;
  const viewedHasFateToken = isPlayerProtectedByFateToken(game, viewedPlayer.playerIndex);

  return (
    <div className="tabletop-hud relative z-20 w-full bg-[#14101A]/95 light:bg-[#FBF7EE]/92 light:backdrop-blur-md border-b border-[#C8A253]/25 light:border-[#B89047]/40 light:shadow-[0_2px_12px_rgba(68,48,20,0.08)] px-3 py-1.5 md:px-5 transition-colors">
      <div
        className={`max-w-[1440px] mx-auto flex flex-col gap-1.5 md:gap-2 ${
          isLargeTable ? '' : 'lg:flex-row lg:items-center lg:justify-between lg:gap-3'
        }`}
      >
        {/* Top/Left Row: Active Villain, Power & Utilities */}
        <div
          className={`flex items-center justify-between gap-2 md:gap-4 min-w-0 ${
            isLargeTable ? 'w-full' : ''
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {viewedDef.portraitUrl ? (
              <SmoothImage
                key={viewedDef.id}
                src={viewedDef.portraitUrl}
                alt={viewedDef.name}
                className="w-8 h-8 md:w-9 md:h-9 rounded-md object-contain bg-[#0B0810] border border-[#C8A253]/45 light:border-[#B89047]/60 shrink-0"
              />
            ) : (
              <div
                key={viewedDef.id}
                className="w-8 h-8 md:w-9 md:h-9 rounded-md flex items-center justify-center bg-[#0B0810] border border-[#C8A253]/45 light:border-[#B89047]/60 shrink-0"
                aria-label={viewedDef.name}
              >
                <VillainPawn villainId={viewedDef.id} accent={viewedDef.theme.accent} className="w-5 h-7" />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] text-[#B8ACBF] light:text-[#584968]">
                <span className="tabular-nums font-semibold text-[#E5D2A5] light:text-[#875307] whitespace-nowrap">
                  Turno {game.turnNumber}
                </span>
                {onlineRoomCode && (
                  <span
                    data-testid="hud-online-badge"
                    className="inline-flex items-center gap-1 px-1.5 py-px rounded bg-emerald-950/90 light:bg-emerald-100 border border-emerald-400/50 light:border-emerald-600/40 text-emerald-300 light:text-emerald-800 font-mono text-[10px] font-bold whitespace-nowrap"
                    title={`Partida Online activa — Sala ${onlineRoomCode}`}
                  >
                    <Wifi className="w-2.5 h-2.5" />
                    {onlineRoomCode}
                  </span>
                )}
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap font-medium">
                  {activePlayer.isAi ? `IA: ${activeDef.name}` : activePlayer.name}
                </span>
                {viewedHasFateToken && (
                  <span
                    data-testid="hud-fate-token-badge"
                    title="Ficha de Destino: este jugador no puede volver a recibir Destino hasta que otro jugador lo reciba."
                    className="inline-flex items-center gap-1 px-1.5 py-px rounded bg-[#2B1D42] light:bg-violet-100 border border-[#C084FC]/70 light:border-violet-400 text-[#E9D5FF] light:text-violet-900 text-[10px] font-bold whitespace-nowrap"
                  >
                    <Shield className="w-2.5 h-2.5" />
                    Ficha de Destino
                  </span>
                )}
              </div>
              <div className="font-display text-xs md:text-sm font-bold text-[#FAF3E3] light:text-[#22182C] leading-tight whitespace-nowrap">
                Reino {deVillano(viewedDef.name)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div
              className="flex items-center gap-1.5 pl-2.5 border-l border-white/10 light:border-[#B89047]/35"
              aria-label={`${isViewingOwn ? 'Tu Poder' : 'Poder rival'}: ${viewedPlayer.power}`}
            >
              <PowerCauldronIcon className="w-5 h-5 md:w-6 md:h-6 shrink-0" />
              <div className="leading-none">
                <div className="text-[9.5px] uppercase tracking-wider text-[#B6A78C] light:text-[#655570] font-semibold whitespace-nowrap">
                  {isViewingOwn ? 'Poder' : 'Poder rival'}
                </div>
                <div
                  data-testid="hud-power"
                  className="font-display text-base md:text-lg font-bold text-[#F3CA68] light:text-[#875307] tabular-nums"
                >
                  {viewedPlayer.power}
                </div>
              </div>
            </div>

            {viewedPlayer.villainId === 'evil_queen' && (
              <div
                className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                aria-label={`Veneno: ${viewedPlayer.poison ?? 0}`}
              >
                <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#1C2D12] border border-[#A3E635]/80 flex items-center justify-center text-[#BEF264] shrink-0">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
                    <path
                      d="M9 3 H15 M10 3 V8 L5.5 16.5 C4.8 17.8 5.7 19.5 7.2 19.5 H16.8 C18.3 19.5 19.2 17.8 18.5 16.5 L14 8 V3"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M7.5 15.5 H16.5 L17.3 17.2 C17.6 17.8 17.1 18.5 16.4 18.5 H7.6 C6.9 18.5 6.4 17.8 6.7 17.2 Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="leading-none">
                  <div className="text-[9.5px] uppercase tracking-wider text-[#BEF264]/85 whitespace-nowrap">
                    Veneno
                  </div>
                  <div
                    data-testid="hud-poison"
                    className="font-display text-base md:text-lg font-bold text-[#BEF264] tabular-nums"
                  >
                    {viewedPlayer.poison ?? 0}
                  </div>
                </div>
              </div>
            )}

            {viewedPlayer.villainId === 'dr_facilier' && (
              <div
                className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                aria-label={`Pila de Fortuna: ${(viewedPlayer.fortunePile ?? []).length}`}
              >
                <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#2E0B26] border border-[#E879F9]/80 flex items-center justify-center text-[#F0ABFC] shrink-0">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
                    <rect
                      x="5"
                      y="3"
                      width="14"
                      height="18"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path d="M12 7.5 L15 12 L12 16.5 L9 12 Z" fill="currentColor" />
                  </svg>
                </div>
                <div className="leading-none">
                  <div className="text-[9.5px] uppercase tracking-wider text-[#F0ABFC]/85 whitespace-nowrap">
                    Fortuna
                  </div>
                  <div
                    data-testid="hud-fortune"
                    className="font-display text-base md:text-lg font-bold text-[#F0ABFC] tabular-nums"
                  >
                    {(viewedPlayer.fortunePile ?? []).length}
                  </div>
                </div>
              </div>
            )}

            {viewedPlayer.villainId === 'ratigan' && (
              <div
                className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                aria-label={`Objetivo de Ratigan: ${
                  (viewedPlayer.ratiganObjective ?? 'superior_mind') === 'the_rat'
                    ? 'La Rata (vence a Basil)'
                    : 'La Mente Superior (Reina Robot en Palacio)'
                }`}
              >
                <div
                  className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 border ${
                    (viewedPlayer.ratiganObjective ?? 'superior_mind') === 'the_rat'
                      ? 'bg-[#3B0F14] border-[#F87171]/80 text-[#FCA5A5]'
                      : 'bg-[#2C210C] border-[#F0CF7A]/80 text-[#F0CF7A]'
                  }`}
                >
                  <span className="font-display text-[11px] font-bold leading-none">
                    {(viewedPlayer.ratiganObjective ?? 'superior_mind') === 'the_rat' ? 'R' : 'M'}
                  </span>
                </div>
                <div className="leading-none">
                  <div className="text-[9.5px] uppercase tracking-wider text-[#F0CF7A]/85 whitespace-nowrap">
                    {(viewedPlayer.ratiganObjective ?? 'superior_mind') === 'the_rat'
                      ? 'La Rata'
                      : 'Mente Sup.'}
                  </div>
                  <div
                    data-testid="hud-ratigan-obj"
                    className={`font-display text-[11px] font-bold whitespace-nowrap ${
                      (viewedPlayer.ratiganObjective ?? 'superior_mind') === 'the_rat'
                        ? 'text-[#FCA5A5]'
                        : 'text-[#F6DC92]'
                    }`}
                  >
                    {(viewedPlayer.ratiganObjective ?? 'superior_mind') === 'the_rat'
                      ? viewedPlayer.ratiganBasilDefeated
                        ? 'Basil vencido'
                        : 'Vence a Basil'
                      : viewedPlayer.locations[3]?.items.some((i) => i.defId === 'rt_robot_queen')
                        ? 'En Palacio'
                        : 'Reina Robot'}
                  </div>
                </div>
              </div>
            )}

            {viewedPlayer.villainId === 'scar' && (() => {
              const succStr = getScarSuccessionStrength(viewedPlayer);
              const mufasaOk = isMufasaInSuccession(viewedPlayer);
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Pila de Sucesión: ${succStr} de 15 Fuerza${mufasaOk ? ' (Mufasa derrotado)' : ' (falta Mufasa)'}`}
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      mufasaOk
                        ? 'bg-[#4A1C0B] border-[#F59E42] text-[#FDE6B8]'
                        : 'bg-[#29140E] border-[#C4532E]/75 text-[#E8A58A]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {mufasaOk ? '★' : 'S'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider text-[#F59E42]/90 whitespace-nowrap">
                      Sucesión
                    </div>
                    <div
                      data-testid="hud-scar-succession"
                      className="font-display text-sm md:text-base font-bold text-[#FDE6B8] tabular-nums whitespace-nowrap"
                    >
                      {succStr}/15
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'yzma' && (() => {
              const decks = getYzmaFateDecks(viewedPlayer);
              const kuzcoOut = isKuzcoInRealm(viewedPlayer);
              const kronkState = findKronkInPlayer(viewedPlayer);
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`4 mazos de Destino: ${decks.map((d) => d.length).join('/')}`}
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      kuzcoOut && kronkState.zone === 'ally'
                        ? 'bg-[#3A104B] border-[#F0D6FF] text-[#FCE293]'
                        : 'bg-[#210D2B] border-[#C084FC]/70 text-[#E5B9FF]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">Y</span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider text-[#E5B9FF]/90 whitespace-nowrap">
                      {kuzcoOut ? 'Kuzco fuera' : '4 Mazos'}
                    </div>
                    <div
                      data-testid="hud-yzma-decks"
                      className="font-display text-xs md:text-sm font-bold text-[#F5E8FF] tabular-nums whitespace-nowrap"
                    >
                      {decks.map((d) => d.length).join('·')}
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'cruella' && (() => {
              const captured = getCruellaCapturedTotal(viewedPlayer);
              const supplyCount = (viewedPlayer.puppySupply ?? []).length;
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Cachorros capturados: ${captured} de 99 (Suministro: ${supplyCount} fichas)`}
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      captured >= 99
                        ? 'bg-[#6B121C] border-[#F5CE6B] text-[#FCE39A]'
                        : 'bg-[#2B0C11] border-[#D9D3C7]/75 text-[#F5E8E8]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {captured >= 99 ? '★' : 'C'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider text-[#F2B8BE]/90 whitespace-nowrap">
                      Cachorros
                    </div>
                    <div
                      data-testid="hud-cruella-puppies"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {captured}/99
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'mother_gothel' && (() => {
              const trust = getMotherGothelTrust(viewedPlayer);
              const rIdx = getRapunzelLocationIndex(viewedPlayer);
              const rLocName = viewedPlayer.locations[rIdx]?.name ?? 'La Torre';
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Confianza: ${trust} de 10 (Rapunzel en ${rLocName})`}
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      trust >= 10
                        ? 'bg-[#7A1634] border-[#EAB308] text-[#FDE68A]'
                        : 'bg-[#290612] border-[#EAB308]/75 text-[#FDE68A]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {trust >= 10 ? '★' : 'G'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider text-[#FDE68A]/90 whitespace-nowrap">
                      Confianza
                    </div>
                    <div
                      data-testid="hud-gothel-trust"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {trust}/10
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'pete' && (() => {
              const completedCount = viewedPlayer.locations.filter((l) => l.peteGoal?.completed).length;
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Objetivos completados: ${completedCount} de 4`}
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      completedCount >= 4
                        ? 'bg-[#14532D] border-[#4ADE80] text-[#DCFCE7]'
                        : 'bg-[#1E1B18] border-[#C5A059]/75 text-[#F5E6C8]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {completedCount >= 4 ? '★' : 'P'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider text-[#D6C7A1]/90 whitespace-nowrap">
                      Objetivos
                    </div>
                    <div
                      data-testid="hud-pete-goals"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {completedCount}/4
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'madam_mim' && (() => {
              const defeatedCount = (viewedPlayer.merlinDiscard ?? []).length;
              const remainingDeck = (viewedPlayer.merlinDeck ?? []).length;
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Transformaciones de Merlín derrotadas: ${defeatedCount} de 7 (${remainingDeck} en mazo)`}
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      defeatedCount >= 7
                        ? 'bg-[#4C1D95] border-[#F5CE6B] text-[#FCE39A]'
                        : 'bg-[#251342] border-[#C084FC]/80 text-[#E9D5FF]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {defeatedCount >= 7 ? '★' : 'M'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider text-[#D8B4FE]/90 whitespace-nowrap">
                      Merlín
                    </div>
                    <div
                      data-testid="hud-mim-merlin"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {defeatedCount}/7
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'gaston' && (() => {
              const remaining = getGastonRemainingObstacles(viewedPlayer);
              const removed = Math.max(0, 8 - remaining);
              const belleBlocks = hasBelleInPlay(viewedPlayer);
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Obstáculos eliminados: ${removed} de 8${belleBlocks ? ' (Bella bloquea retiradas)' : ''}`}
                  title={
                    belleBlocks
                      ? 'Bella está en juego: no se pueden retirar Obstáculos hasta derrotarla.'
                      : `${remaining} Obstáculo(s) restantes en el Reino.`
                  }
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-md flex items-center justify-center shrink-0 border ${
                      remaining === 0
                        ? 'bg-[#14532D] border-[#4ADE80] text-[#DCFCE7]'
                        : belleBlocks
                          ? 'bg-[#451A03] border-[#F59E0B] text-[#FDE68A]'
                          : 'bg-[#4A2B16] border-[#C98E4B]/85 text-[#F6D79A]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {remaining === 0 ? '★' : belleBlocks ? '!' : 'G'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider text-[#E6BE78]/90 whitespace-nowrap">
                      {belleBlocks ? 'Bella!' : 'Obstáculos'}
                    </div>
                    <div
                      data-testid="hud-gaston-obstacles"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {removed}/8
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'horned_king' && (() => {
              const cState = viewedPlayer.cauldronState ?? 'unclaimed';
              const covered = viewedPlayer.locations.filter((l) =>
                l.allies.some((a) => a.effectKey === 'hk_cauldron_born')
              ).length;
              const henWen = hasHenWenInPlay(viewedPlayer);
              const label = henWen
                ? 'Hen Wen!'
                : cState === 'power'
                  ? 'Poder'
                  : cState === 'cauldron'
                    ? 'Caldero'
                    : 'Sin reclamar';
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Caldero Negro (${label}): ${covered} de 4 locaciones con Nacidos del Caldero`}
                  title={
                    henWen
                      ? 'Hen Wen está en juego: bloquea cartas de Efecto. Derrótala para reclamar El Caldero Negro.'
                      : cState === 'power'
                        ? 'Poder del Caldero Negro activo: puedes jugar Nacidos del Caldero.'
                        : cState === 'cauldron'
                          ? 'El Caldero Negro está boca arriba: activa Soldados Antiguos para voltearlo a Poder.'
                          : 'Reclama El Caldero Negro derrotando a Hen Wen o jugando Muéstrame el Caldero Negro.'
                  }
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-md flex items-center justify-center shrink-0 border ${
                      cState === 'power'
                        ? 'bg-[#1A2E05] border-[#A3E635] text-[#D9F99D]'
                        : cState === 'cauldron'
                          ? 'bg-[#361D14] border-[#C98E4B] text-[#FDE68A]'
                          : henWen
                            ? 'bg-[#451A03] border-[#F59E0B] text-[#FDE68A]'
                            : 'bg-[#261816] border-[#786158] text-[#D6C8C2]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {covered === 4 ? '★' : henWen ? '!' : cState === 'power' ? '⚡' : 'C'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div
                      className={`text-[9.5px] uppercase tracking-wider whitespace-nowrap ${
                        cState === 'power'
                          ? 'text-[#BEF264]'
                          : henWen
                            ? 'text-[#FCD34D]'
                            : 'text-[#D6C1B8]/90'
                      }`}
                    >
                      {label}
                    </div>
                    <div
                      data-testid="hud-hk-cauldron"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {covered}/4
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'lady_tremaine' && (() => {
              const prog = getObjectiveProgress(viewedPlayer);
              const slippers = viewedPlayer.locations.reduce(
                (s, l) =>
                  s +
                  (l.fateItems ?? []).filter(
                    (fi) =>
                      fi.effectKey === 'lt_slipper_castle' || fi.effectKey === 'lt_slipper_room'
                  ).length,
                0
              );
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Boda real: ${prog.current} de 4`}
                  title={prog.label}
                >
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-md flex items-center justify-center shrink-0 border bg-[#252B3B] border-[#D8B46C] text-[#FDE68A]">
                    <span className="font-display text-[11px] font-bold leading-none">
                      {prog.readyToWin ? '★' : '♛'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider whitespace-nowrap text-[#D8B46C]">
                      {slippers > 0 ? `${slippers} Zap.` : 'Boda'}
                    </div>
                    <div
                      data-testid="hud-lt-progress"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {prog.current}/4
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'lotso' && (() => {
              const zeroCount = getLotsoZeroStrengthHeroesInCaterpillar(viewedPlayer).length;
              const isDemo = (viewedPlayer.buzzMode ?? 'guardian') === 'demo';
              const prog = getObjectiveProgress(viewedPlayer);
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Lotso: ${zeroCount} de 4 Héroes con 0 Fuerza en Sala de Orugas · Buzz ${isDemo ? 'Modo Demo' : 'Guardián'}`}
                  title={prog.label}
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-md flex items-center justify-center shrink-0 border ${
                      prog.readyToWin
                        ? 'bg-[#14532D] border-[#4ADE80] text-[#DCFCE7]'
                        : isDemo
                          ? 'bg-[#4A102B] border-[#F48FB1] text-[#FCE4EC]'
                          : 'bg-[#1E293B] border-[#38BDF8] text-[#BAE6FD]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {prog.readyToWin ? '★' : 'L'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider whitespace-nowrap text-[#F48FB1]">
                      {isDemo ? 'Demo' : 'Guardián'}
                    </div>
                    <div
                      data-testid="hud-lotso-progress"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {zeroCount}/4
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'syndrome' && (() => {
              const stage = viewedPlayer.omnidroidStage ?? 'vx8';
              const mods = getSyndromeMajorModificationCopies(viewedPlayer).length;
              const heroCount = viewedPlayer.locations.reduce((s, l) => s + l.heroes.length, 0);
              const prog = getObjectiveProgress(viewedPlayer);
              const stageShort =
                stage === 'vx8'
                  ? 'v.X8'
                  : stage === 'vx9_ready'
                    ? 'v.X9+'
                    : stage === 'vx9'
                      ? 'v.X9'
                      : stage === 'v10_ready'
                        ? 'v.10+'
                        : stage === 'v10'
                          ? 'v.10'
                          : 'Dest.';
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Síndrome: ${getSyndromeOmnidroidName(stage)} · Modificaciones Mayores: ${mods} · Héroes: ${heroCount}`}
                  title={prog.label}
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-md flex items-center justify-center shrink-0 border ${
                      prog.readyToWin
                        ? 'bg-[#14532D] border-[#4ADE80] text-[#DCFCE7]'
                        : stage === 'destroyed'
                          ? 'bg-[#451A03] border-[#F59E0B] text-[#FDE68A]'
                          : 'bg-[#2E1308] border-[#F48C42] text-[#FDE8D7]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {prog.readyToWin ? '★' : 'S'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider whitespace-nowrap text-[#F48C42]">
                      {stageShort} · Mod:{mods}
                    </div>
                    <div
                      data-testid="hud-syndrome-progress"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {prog.current}/{prog.target}
                    </div>
                  </div>
                </div>
              );
            })()}

            {viewedPlayer.villainId === 'oogie_boogie' && (() => {
              const impostors = viewedPlayer.oogieImpostorPile?.length ?? 0;
              const jackInPlay = isOogieJackInPlay(viewedPlayer);
              const helloPen = getOogieHelloPenalty(viewedPlayer);
              const prog = getObjectiveProgress(viewedPlayer);
              return (
                <div
                  className="flex items-center gap-1.5 pl-2.5 border-l border-white/10"
                  aria-label={`Oogie Boogie: ${jackInPlay ? 'Jack Skellington en juego' : `${impostors} de 4 Impostores`}${helloPen > 0 ? ` · -${helloPen} próxima tirada` : ''}`}
                  title={prog.label}
                >
                  <div
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-md flex items-center justify-center shrink-0 border ${
                      jackInPlay
                        ? 'bg-[#14532D] border-[#A3E635] text-[#ECFCCB]'
                        : 'bg-[#1B2B12] border-[#7EC850] text-[#D9F99D]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-bold leading-none">
                      {jackInPlay ? '★' : 'O'}
                    </span>
                  </div>
                  <div className="leading-none">
                    <div className="text-[9.5px] uppercase tracking-wider whitespace-nowrap text-[#A3E635]">
                      {jackInPlay ? 'Jack en juego' : 'Impostores'}
                      {helloPen > 0 ? ` (-${helloPen})` : ''}
                    </div>
                    <div
                      data-testid="hud-oogie-progress"
                      className="font-display text-sm md:text-base font-bold text-[#FAF3E3] tabular-nums whitespace-nowrap"
                    >
                      {jackInPlay ? `${prog.current}/${prog.target}` : `${impostors}/4`}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Mobile/tablet compact utility cluster */}
            <div className="flex lg:hidden items-center gap-1 shrink-0">
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onOpenGuide();
                }}
                aria-label="Abrir guía de villano y reglas"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 light:hover:bg-[#FFF6E0] cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#D4A64A] light:text-[#8A5608]" />
              </button>
              <button
                type="button"
                tabIndex={-1}
                data-testid="hud-theme-toggle-mobile"
                onClick={(e) => {
                  e.currentTarget.blur();
                  onToggleTheme();
                }}
                aria-label={theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'}
                title={theme === 'light' ? 'Tema oscuro' : 'Tema claro'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 light:hover:bg-[#FFF6E0] cursor-pointer"
              >
                {theme === 'light' ? <Moon className="w-3.5 h-3.5 text-[#5B3D8A]" /> : <Sun className="w-3.5 h-3.5 text-[#F5CE6B]" />}
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onToggleMute();
                }}
                aria-label={muted ? 'Activar audio' : 'Silenciar audio'}
                title={muted ? 'Activar audio (M)' : 'Silenciar audio (M)'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 light:hover:bg-[#FFF6E0] cursor-pointer"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onPause();
                }}
                aria-label="Pausar partida"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 light:hover:bg-[#FFF6E0] cursor-pointer"
              >
                <Pause className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Desktop utilities stay on top row in 5-6 player mode so switcher gets its own clean full-width bar */}
            {isLargeTable && (
              <div className="hidden lg:flex items-center gap-1.5 shrink-0 pl-2 border-l border-white/10 light:border-[#B89047]/35">
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onOpenGuide();
                  }}
                  aria-label="Abrir guía de villano y reglas"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 h-8 rounded-md text-xs font-medium text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 hover:border-[#C8A253]/70 light:hover:border-[#8F6014] hover:text-white light:hover:text-[#160F1E] light:hover:bg-[#FFF6E0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#D4A64A] light:text-[#8A5608]" />
                  <span>Guía</span>
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  data-testid="hud-theme-toggle"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onToggleTheme();
                  }}
                  aria-label={theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'}
                  title={theme === 'light' ? 'Tema oscuro' : 'Tema claro'}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 hover:border-[#C8A253]/70 light:hover:border-[#8F6014] hover:text-white light:hover:text-[#160F1E] light:hover:bg-[#FFF6E0] transition-colors cursor-pointer"
                >
                  {theme === 'light' ? <Moon className="w-4 h-4 text-[#5B3D8A]" /> : <Sun className="w-4 h-4 text-[#F5CE6B]" />}
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onToggleMute();
                  }}
                  aria-label={muted ? 'Activar audio' : 'Silenciar audio'}
                  title={muted ? 'Activar audio (M)' : 'Silenciar audio (M)'}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 hover:border-[#C8A253]/70 light:hover:border-[#8F6014] hover:text-white light:hover:text-[#160F1E] light:hover:bg-[#FFF6E0] transition-colors cursor-pointer"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onPause();
                  }}
                  aria-label="Pausar partida"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 hover:border-[#C8A253]/70 light:hover:border-[#8F6014] hover:text-white light:hover:text-[#160F1E] light:hover:bg-[#FFF6E0] transition-colors cursor-pointer"
                >
                  <Pause className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Center / Full-Width Row (5-6P): Dynamic 2–6 Player Realm Switcher */}
        <div
          className={`flex flex-wrap items-center justify-center p-0.5 gap-1 rounded-lg bg-[#1E1827] light:bg-[#EFE6D4] border border-[#C8A253]/25 light:border-[#B89047]/40 ${
            isLargeTable ? 'w-full' : ''
          }`}
          role="tablist"
          aria-label="Cambiar vista de Reino"
        >
          {game.players.map((p) => {
            const pDef = VILLAINS[p.villainId];
            const prog = getObjectiveProgress(p);
            const isSelected = viewingPlayerIndex === p.playerIndex;
            const isActiveTurn = game.activePlayerIndex === p.playerIndex;
            const hasFateToken = isPlayerProtectedByFateToken(game, p.playerIndex);
            const tabLabel =
              p.playerIndex === handOwnerIndex ? `${pDef.name} (Tú)` : pDef.name;

            return (
              <button
                key={p.playerIndex}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onChangeView(p.playerIndex)}
                title={
                  hasFateToken
                    ? `${tabLabel} — Protegido por Ficha de Destino`
                    : tabLabel
                }
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#C8A253] text-[#15111B] font-semibold shadow-sm'
                    : 'text-[#C8BEA9] light:text-[#3A2D49] hover:text-white light:hover:text-[#191024] light:hover:bg-white/60'
                }`}
              >
                {isActiveTurn && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      isSelected ? 'bg-[#15111B]' : 'bg-[#6EE7B7] light:bg-emerald-600'
                    }`}
                    title="Turno activo"
                  />
                )}
                {!isSelected && p.playerIndex !== handOwnerIndex && (
                  <Eye className="w-3 h-3 opacity-80 shrink-0" />
                )}
                <span>{tabLabel}</span>
                {hasFateToken && (
                  <Shield
                    className={`w-3 h-3 shrink-0 ${
                      isSelected ? 'text-[#2B1D42]' : 'text-[#D8B4FE] light:text-violet-700'
                    }`}
                    aria-label="Ficha de Destino"
                  />
                )}
                {p.isAi && (
                  <Bot
                    className={`w-3 h-3 shrink-0 ${
                      isSelected ? 'text-[#15111B]/80' : 'text-[#A78BFA] light:text-violet-700'
                    }`}
                    aria-label="IA"
                  />
                )}
                {p.playerIndex !== handOwnerIndex && (
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'text-[#15111B]/85' : 'text-[#9F93AB] light:text-[#665573]'
                    }`}
                  >
                    {prog.current}/{prog.target}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Desktop-only Right Utility Buttons (2-4 players) */}
        {!isLargeTable && (
          <div className="hidden lg:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onOpenGuide();
              }}
              aria-label="Abrir guía de villano y reglas"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 h-9 rounded-md text-xs font-medium text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 hover:border-[#C8A253]/70 light:hover:border-[#8F6014] hover:text-white light:hover:text-[#160F1E] light:hover:bg-[#FFF6E0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#D4A64A] light:text-[#8A5608]" />
              <span>Guía</span>
            </button>
            <button
              type="button"
              tabIndex={-1}
              data-testid="hud-theme-toggle"
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleTheme();
              }}
              aria-label={theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'}
              title={theme === 'light' ? 'Tema oscuro' : 'Tema claro'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 hover:border-[#C8A253]/70 light:hover:border-[#8F6014] hover:text-white light:hover:text-[#160F1E] light:hover:bg-[#FFF6E0] transition-colors cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-[#5B3D8A]" /> : <Sun className="w-4 h-4 text-[#F5CE6B]" />}
            </button>
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleMute();
              }}
              aria-label={muted ? 'Activar audio' : 'Silenciar audio'}
              title={muted ? 'Activar audio (M)' : 'Silenciar audio (M)'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 hover:border-[#C8A253]/70 light:hover:border-[#8F6014] hover:text-white light:hover:text-[#160F1E] light:hover:bg-[#FFF6E0] transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onPause();
              }}
              aria-label="Pausar partida"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#E5D8BC] light:text-[#2B1F38] bg-[#211B2B] light:bg-[#FCF8F0] border border-[#C8A253]/25 light:border-[#B89047]/45 hover:border-[#C8A253]/70 light:hover:border-[#8F6014] hover:text-white light:hover:text-[#160F1E] light:hover:bg-[#FFF6E0] transition-colors cursor-pointer"
            >
              <Pause className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
