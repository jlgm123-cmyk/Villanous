import { useEffect, useRef } from 'react';
import { ArrowRight, Shield } from 'lucide-react';
import {
  canPlayCard,
  getCruellaCapturedTotal,
  getEffectiveCardCost,
  getGastonRemainingObstacles,
  getObjectiveProgress,
  getRapunzelLocationIndex,
  getScarSuccessionStrength,
  getYzmaFateDecks,
  getYzmaTotalFateDeckCards,
  hasBelleInPlay,
  hasHenWenInPlay,
  isPlayerProtectedByFateToken,
  getLotsoZeroStrengthHeroesInCaterpillar,
  getOogieHelloPenalty,
  getSyndromeMajorModificationCopies,
  getSyndromeOmnidroidName,
  isOogieJackInPlay,
} from '../game/engine';
import { deVillano, pluralize } from '../game/spanish';
import { ASSETS, VILLAINS } from '../game/villains';
import type { CardInstance, GameState, PlayerState } from '../game/types';
import { VILLAIN_CARD_STYLE, VillainCardView } from './GameCard';
import { SmoothImage } from './SmoothImage';

interface HandDockProps {
  game: GameState;
  humanPlayer: PlayerState;
  isMyTurn: boolean;
  onEndTurn: () => void;
  onCardClick: (card: CardInstance) => void;
  discardSelectedUids?: string[];
  onInspectFateDeck?: () => void;
  onInspectVillainDiscard?: () => void;
  onInspectFortunePile?: () => void;
  onInspectSuccessionPile?: () => void;
  onInspectMerlinDeck?: () => void;
}

export function HandDock({
  game,
  humanPlayer,
  isMyTurn,
  onEndTurn,
  onCardClick,
  discardSelectedUids,
  onInspectFateDeck,
  onInspectVillainDiscard,
  onInspectFortunePile,
  onInspectSuccessionPile,
  onInspectMerlinDeck,
}: HandDockProps) {
  const villainDef = VILLAINS[humanPlayer.villainId];
  const cardStyle = VILLAIN_CARD_STYLE[humanPlayer.villainId];
  const villainBackUrl = ASSETS.villainCardBacks[humanPlayer.villainId];
  const fateBackUrl = ASSETS.fateCardBacks[humanPlayer.villainId];
  const progress = getObjectiveProgress(humanPlayer);
  const progressPct = Math.min(100, Math.round((progress.current / progress.target) * 100));
  const isSelectingCardToPlay = isMyTurn && game.pending?.type === 'play_card_select';
  const canEndTurn = isMyTurn && game.phase === 'actions' && !game.pending;
  const chronicleEntries = [...game.log].reverse();
  const latestLogId = game.log[0]?.id ?? '';
  const chronicleListRef = useRef<HTMLUListElement | null>(null);
  const hasMountedChronicleRef = useRef(false);

  useEffect(() => {
    const el = chronicleListRef.current;
    if (!el) return;
    if (!hasMountedChronicleRef.current) {
      hasMountedChronicleRef.current = true;
      el.scrollTop = el.scrollHeight;
      return;
    }
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [latestLogId]);

  const fateDeckTotal =
    humanPlayer.villainId === 'yzma'
      ? getYzmaTotalFateDeckCards(humanPlayer)
      : humanPlayer.fateDeck.length;

  return (
    <section
      aria-label="Mano de cartas y acciones de turno"
      className="relative z-20 w-full bg-[#14101B]/96 light:bg-[#FBF7EE]/92 light:backdrop-blur-md border-t border-[#C8A253]/30 light:border-[#B89047]/40 light:shadow-[0_-4px_18px_rgba(68,48,20,0.08)] px-3 py-1.5 md:px-4 transition-colors"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-2.5 items-stretch">
        {/* Left: Physical Stacked Villain & Fate Card Decks + Objective Progress */}
        <div className="md:col-span-3 lg:col-span-2 flex flex-col justify-between gap-2 rounded-lg bg-[#1A1524] light:bg-[#F3EBDC]/92 border border-[#C8A253]/25 light:border-[#C2A46D]/60 p-2.5">
          {/* Two Physical Tabletop Deck Card-Backs */}
          <div className="flex items-start justify-center gap-2.5">
            {/* Authentic Villain Deck Card-Back Stack */}
            <button
              type="button"
              onClick={onInspectVillainDiscard}
              className="group relative flex-1 max-w-[84px] flex flex-col items-center cursor-pointer focus:outline-none"
              title={`Mazo de Villano: ${pluralize(humanPlayer.villainDeck.length, 'carta')} · Descarte: ${pluralize(humanPlayer.villainDiscard.length, 'carta')} (pulsa para ver descarte)`}
            >
              <div
                className="relative w-full aspect-[5/7] rounded-[6px] overflow-hidden border transition-transform duration-150 group-hover:-translate-y-0.5"
                style={{
                  borderColor: `${cardStyle.frameBorder}AA`,
                  boxShadow:
                    humanPlayer.villainDeck.length > 0
                      ? `0 3px 0 ${cardStyle.ribbonBg}, 0 6px 0 #120D18, 0 8px 14px rgba(0,0,0,0.75)`
                      : 'none',
                }}
              >
                {villainBackUrl ? (
                  <SmoothImage
                    src={villainBackUrl}
                    alt={`Reverso del mazo ${deVillano(villainDef.name)}`}
                    className={`w-full h-full object-cover ${
                      humanPlayer.villainDeck.length === 0 ? 'opacity-30 grayscale' : ''
                    }`}
                  />
                ) : (
                  <div
                    className={`w-full h-full flex flex-col items-center justify-center p-1.5 text-center border border-white/10 ${
                      humanPlayer.villainDeck.length === 0 ? 'opacity-35 grayscale' : ''
                    }`}
                    style={{
                      background: `radial-gradient(circle at 50% 40%, ${cardStyle.boardTrim}33 0%, ${cardStyle.ribbonBg} 75%)`,
                    }}
                  >
                    <span className="font-display text-[9px] uppercase tracking-[0.14em] text-[#FAF0D4]/85 leading-tight">
                      Mazo
                    </span>
                    <span className="font-display text-[8px] text-[#E6BD63]/75 mt-1 leading-tight line-clamp-2">
                      {villainDef.name}
                    </span>
                  </div>
                )}
                {/* Compact tabletop counter badge tucked cleanly in top-right corner */}
                <span className="absolute top-1 right-1 min-w-[22px] px-1.5 py-0.5 rounded-full bg-[#120D18]/90 border border-[#E6BD63]/80 font-display text-[11px] font-bold text-[#FAF0D4] text-center tabular-nums leading-none shadow-md">
                  {humanPlayer.villainDeck.length}
                </span>
              </div>
              <span className="mt-1.5 font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-[#E3D1AE] light:text-[#4D3B20] group-hover:text-[#F8DC8E] light:group-hover:text-[#875307]">
                Mazo
              </span>
            </button>

            {/* Fate Deck Ivory Card-Back Stack (clickable to inspect Villain's Fate cards & Fate discard) */}
            <button
              type="button"
              onClick={onInspectFateDeck}
              data-testid="fate-deck-btn"
              className="group relative flex-1 max-w-[84px] flex flex-col items-center cursor-pointer focus:outline-none"
              title={
                humanPlayer.villainId === 'yzma'
                  ? `4 Mazos de Destino de Yzma: ${getYzmaFateDecks(humanPlayer).map((d) => d.length).join(' / ')} (${fateDeckTotal} en total) · Pulsa para ver cartas y descarte`
                  : `Mazo de Destino ${deVillano(villainDef.name)}: ${pluralize(fateDeckTotal, 'carta')} · Pulsa para ver cartas y descarte de Destino`
              }
            >
              <div
                className="relative w-full aspect-[5/7] rounded-[6px] overflow-hidden border border-[#C8A253] bg-[#EFE4CC] text-[#281E12] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:border-[#FCE293]"
                style={{
                  boxShadow:
                    fateDeckTotal > 0
                      ? '0 3px 0 #8F7546, 0 6px 0 #120D18, 0 8px 14px rgba(0,0,0,0.75)'
                      : 'none',
                }}
              >
                {fateBackUrl ? (
                  <SmoothImage
                    src={fateBackUrl}
                    alt={`Reverso de Destino ${deVillano(villainDef.name)}`}
                    className={`w-full h-full object-cover ${
                      fateDeckTotal === 0 ? 'opacity-30 grayscale' : ''
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-1.5 bg-gradient-to-b from-[#F5ECDA] to-[#E2D3B3]">
                    <div
                      aria-hidden="true"
                      className="w-full h-full rounded-[4px] border border-[#A6864C]/75 flex flex-col items-center justify-center"
                    >
                      <span className="font-display text-lg font-bold text-[#2B1F10] tabular-nums leading-none">
                        {fateDeckTotal}
                      </span>
                      <span className="mt-1 font-display text-[8px] font-bold uppercase tracking-widest text-[#634B26]">
                        Destino
                      </span>
                    </div>
                  </div>
                )}
                {fateBackUrl && (
                  <span className="absolute top-1 right-1 min-w-[22px] px-1.5 py-0.5 rounded-full bg-[#1C140A]/90 border border-[#E6BD63]/80 font-display text-[11px] font-bold text-[#FAF0D4] text-center tabular-nums leading-none shadow-md">
                    {fateDeckTotal}
                  </span>
                )}
              </div>
              <span className="mt-1.5 font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-[#E3D1AE] light:text-[#4D3B20] group-hover:text-[#F8DC8E] light:group-hover:text-[#875307]">
                {humanPlayer.villainId === 'yzma' ? '4 Mazos' : 'Destino'}
              </span>
            </button>

            {/* Madam Mim 3rd Deck: Merlin Transformations Deck Stack */}
            {humanPlayer.villainId === 'madam_mim' && (() => {
              const merlinCount = (humanPlayer.merlinDeck ?? []).length;
              return (
                <button
                  type="button"
                  onClick={onInspectMerlinDeck}
                  data-testid="merlin-deck-btn"
                  className="group relative flex-1 max-w-[84px] flex flex-col items-center cursor-pointer focus:outline-none"
                  title={`Mazo de Transformaciones de Merlín: ${pluralize(merlinCount, 'carta')} · Derrotadas: ${(humanPlayer.merlinDiscard ?? []).length}/7 (pulsa para ver)`}
                >
                  <div
                    className="relative w-full aspect-[5/7] rounded-[6px] overflow-hidden border border-[#60A5FA]/80 bg-[#0D1A2E] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:border-[#93C5FD]"
                    style={{
                      boxShadow:
                        merlinCount > 0
                          ? '0 3px 0 #1E3A8A, 0 6px 0 #0B1222, 0 8px 14px rgba(0,0,0,0.75)'
                          : 'none',
                    }}
                  >
                    <SmoothImage
                      src={ASSETS.merlinCardBack}
                      alt="Reverso del mazo de Transformaciones de Merlín"
                      className={`w-full h-full object-cover ${
                        merlinCount === 0 ? 'opacity-30 grayscale' : ''
                      }`}
                    />
                    <span className="absolute top-1 right-1 min-w-[22px] px-1.5 py-0.5 rounded-full bg-[#0B162C]/92 border border-[#93C5FD]/85 font-display text-[11px] font-bold text-[#E0F2FE] text-center tabular-nums leading-none shadow-md">
                      {merlinCount}
                    </span>
                  </div>
                  <span className="mt-1.5 font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD] light:text-[#1D4ED8] group-hover:text-[#DBEAFE] light:group-hover:text-[#1E3A8A]">
                    Merlín
                  </span>
                </button>
              );
            })()}
          </div>

          {/* Objective Progress & Discard Summary */}
          <div className="space-y-1.5 pt-1 border-t border-white/10 light:border-[#B89047]/30">
            <div className="flex flex-col gap-0.5 text-[11px]">
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-display font-semibold text-[#E8D5AE] light:text-[#3A2B4C] shrink-0">Progreso</span>
                {isPlayerProtectedByFateToken(game, humanPlayer.playerIndex) && (
                  <span
                    title="Tienes la Ficha de Destino: estás protegido contra Destino hasta que otro jugador la reciba."
                    className="inline-flex items-center gap-0.5 px-1.5 py-px rounded bg-[#2B1D42] light:bg-[#EDE4F8] border border-[#C084FC]/70 light:border-[#8B5CF6]/55 text-[#E9D5FF] light:text-[#5B21B6] text-[9px] font-bold"
                  >
                    <Shield className="w-2.5 h-2.5" />
                    Ficha Destino
                  </span>
                )}
              </div>
              <span
                data-testid="objective-progress"
                title={progress.label}
                className="font-mono text-[10.5px] font-semibold tabular-nums leading-snug break-words light:!text-[#7E4D06]"
                style={{ color: villainDef.theme.accentBright }}
              >
                {progress.label}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#100C16] light:bg-[#DFD2B8] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: villainDef.theme.accentBright,
                }}
              />
            </div>
            <button
              type="button"
              onClick={onInspectVillainDiscard}
              className="w-full flex items-center justify-between text-[10.5px] text-[#A89CB4] light:text-[#5B4C6A] hover:text-[#FAF0D4] light:hover:text-[#22182C] tabular-nums cursor-pointer transition-colors"
            >
              <span>Descarte</span>
              <strong className="text-[#EAE0CC] light:text-[#22182C]">
                {pluralize(humanPlayer.villainDiscard.length, 'carta')}
              </strong>
            </button>
            {humanPlayer.villainId === 'dr_facilier' && (
              <button
                type="button"
                data-testid="hand-fortune-btn"
                onClick={onInspectFortunePile}
                className="w-full flex items-center justify-between text-[10.5px] text-[#E879F9] light:text-[#86198F] hover:text-[#F5D0FE] light:hover:text-[#581C87] tabular-nums cursor-pointer transition-colors"
              >
                <span>Pila de Fortuna</span>
                <strong className="text-[#F5D0FE] light:text-[#701A75]">
                  {pluralize((humanPlayer.fortunePile ?? []).length, 'carta')}
                </strong>
              </button>
            )}
            {humanPlayer.villainId === 'ratigan' && (
              <div className="w-full flex items-center justify-between text-[10.5px] text-[#E5C97B] light:text-[#6B4208]">
                <span>Objetivo</span>
                <strong
                  className={
                    (humanPlayer.ratiganObjective ?? 'superior_mind') === 'the_rat'
                      ? 'text-[#FCA5A5] light:text-[#991B1B]'
                      : 'text-[#F6DC92] light:text-[#7A4D08]'
                  }
                >
                  {(humanPlayer.ratiganObjective ?? 'superior_mind') === 'the_rat'
                    ? 'La Rata'
                    : 'La Mente Superior'}
                </strong>
              </div>
            )}
            {humanPlayer.villainId === 'scar' && (
              <button
                type="button"
                data-testid="hand-succession-btn"
                onClick={onInspectSuccessionPile}
                className="w-full flex items-center justify-between text-[10.5px] text-[#F59E42] light:text-[#9A3412] hover:text-[#FDE6B8] light:hover:text-[#7C2D12] tabular-nums cursor-pointer transition-colors"
              >
                <span>Sucesión</span>
                <strong className="text-[#FDE6B8] light:text-[#7C2D12]">
                  {getScarSuccessionStrength(humanPlayer)}/15 ({(humanPlayer.successionPile ?? []).length})
                </strong>
              </button>
            )}
            {humanPlayer.villainId === 'cruella' && (
              <div className="w-full flex items-center justify-between text-[10.5px] text-[#F2B8BE] light:text-[#9F1239] tabular-nums">
                <span>Suministro</span>
                <strong className="text-[#FAF0D4] light:text-[#22182C]">
                  {(humanPlayer.puppySupply ?? []).length} fichas · {getCruellaCapturedTotal(humanPlayer)}/99
                </strong>
              </div>
            )}
            {humanPlayer.villainId === 'mother_gothel' && (() => {
              const rIdx = getRapunzelLocationIndex(humanPlayer);
              const rName = humanPlayer.locations[rIdx]?.name ?? 'La Torre';
              return (
                <div className="w-full flex items-center justify-between gap-1 text-[10.5px] text-[#FDE68A] light:text-[#7A4D08] tabular-nums">
                  <span>Rapunzel</span>
                  <strong className="text-[#FAF0D4] light:text-[#22182C] truncate max-w-[115px]">{rName}</strong>
                </div>
              );
            })()}
            {humanPlayer.villainId === 'pete' && (() => {
              const completed = humanPlayer.locations.filter((l) => l.peteGoal?.completed).length;
              const spent = humanPlayer.powerSpentThisTurn ?? 0;
              return (
                <div className="w-full flex items-center justify-between gap-1 text-[10.5px] text-[#D6C7A1] light:text-[#5B4C6A] tabular-nums">
                  <span>Objetivos</span>
                  <strong className="text-[#FAF0D4] light:text-[#22182C]">
                    {completed}/4 · Gastado: {spent}
                  </strong>
                </div>
              );
            })()}
            {humanPlayer.villainId === 'madam_mim' && (
              <button
                type="button"
                data-testid="hand-merlin-btn"
                onClick={onInspectMerlinDeck}
                className="w-full flex items-center justify-between gap-1 text-[10.5px] text-[#93C5FD] light:text-[#1D4ED8] hover:text-[#DBEAFE] light:hover:text-[#1E3A8A] tabular-nums cursor-pointer transition-colors"
              >
                <span>Merlín</span>
                <strong className="text-[#E0F2FE] light:text-[#1E3A8A]">
                  {(humanPlayer.merlinDiscard ?? []).length}/7 vencidas · {(humanPlayer.merlinDeck ?? []).length} mazo
                </strong>
              </button>
            )}
            {humanPlayer.villainId === 'gaston' && (() => {
              const rem = getGastonRemainingObstacles(humanPlayer);
              const removed = Math.max(0, 8 - rem);
              const belleBlocks = hasBelleInPlay(humanPlayer);
              return (
                <div className="w-full flex items-center justify-between gap-1 text-[10.5px] text-[#E6BE78] light:text-[#7A4D08] tabular-nums">
                  <span>{belleBlocks ? 'Bella bloquea' : 'Obstáculos'}</span>
                  <strong className={belleBlocks ? 'text-[#FCD34D] light:text-[#9A3412]' : 'text-[#FAF0D4] light:text-[#22182C]'}>
                    {removed}/8 ({rem} rest.)
                  </strong>
                </div>
              );
            })()}
            {humanPlayer.villainId === 'horned_king' && (() => {
              const cState = humanPlayer.cauldronState ?? 'unclaimed';
              const covered = humanPlayer.locations.filter((l) =>
                l.allies.some((a) => a.effectKey === 'hk_cauldron_born')
              ).length;
              const henWen = hasHenWenInPlay(humanPlayer);
              const stateText =
                cState === 'power' ? 'Poder activo' : cState === 'cauldron' ? 'Caldero' : 'Sin reclamar';
              return (
                <div className="w-full flex items-center justify-between gap-1 text-[10.5px] text-[#D6C1B8] light:text-[#5B4C6A] tabular-nums">
                  <span>{henWen ? 'Hen Wen bloquea' : stateText}</span>
                  <strong className={cState === 'power' ? 'text-[#BEF264] light:text-[#3F6212]' : henWen ? 'text-[#FCD34D] light:text-[#9A3412]' : 'text-[#FAF0D4] light:text-[#22182C]'}>
                    {covered}/4 loc.
                  </strong>
                </div>
              );
            })()}
            {humanPlayer.villainId === 'lady_tremaine' && (() => {
              const prog = getObjectiveProgress(humanPlayer);
              return (
                <div className="w-full flex items-center justify-between gap-1 text-[10.5px] text-[#E2E8F0] light:text-[#4E3F5E] tabular-nums">
                  <span>{prog.readyToWin ? '¡Boda lista!' : 'Boda real'}</span>
                  <strong className={prog.readyToWin ? 'text-[#FDE68A] light:text-[#7A4D08]' : 'text-[#FAF0D4] light:text-[#22182C]'}>
                    {prog.current}/4
                  </strong>
                </div>
              );
            })()}
            {humanPlayer.villainId === 'lotso' && (() => {
              const zeros = getLotsoZeroStrengthHeroesInCaterpillar(humanPlayer).length;
              const isDemo = (humanPlayer.buzzMode ?? 'guardian') === 'demo';
              return (
                <div className="w-full flex items-center justify-between gap-1 text-[10.5px] text-[#F8BBD0] light:text-[#9D174D] tabular-nums">
                  <span>{isDemo ? 'Buzz Demo' : 'Buzz Guardián'}</span>
                  <strong className={zeros >= 4 ? 'text-[#86EFAC] light:text-[#166534]' : 'text-[#FAF0D4] light:text-[#22182C]'}>
                    {zeros}/4 (0 F.)
                  </strong>
                </div>
              );
            })()}
            {humanPlayer.villainId === 'syndrome' && (() => {
              const stage = humanPlayer.omnidroidStage ?? 'vx8';
              const mods = getSyndromeMajorModificationCopies(humanPlayer).length;
              const heroCount = humanPlayer.locations.reduce((s, l) => s + l.heroes.length, 0);
              return (
                <div className="w-full flex items-center justify-between gap-1 text-[10.5px] text-[#F48C42] light:text-[#9A3412] tabular-nums">
                  <span className="truncate">{getSyndromeOmnidroidName(stage)}</span>
                  <strong className={stage === 'destroyed' && heroCount === 0 ? 'text-[#86EFAC] light:text-[#166534]' : 'text-[#FAF0D4] light:text-[#22182C]'}>
                    Mod:{mods} · H:{heroCount}
                  </strong>
                </div>
              );
            })()}
            {humanPlayer.villainId === 'oogie_boogie' && (() => {
              const impostors = humanPlayer.oogieImpostorPile?.length ?? 0;
              const jackOut = isOogieJackInPlay(humanPlayer);
              const helloPen = getOogieHelloPenalty(humanPlayer);
              return (
                <div className="w-full flex items-center justify-between gap-1 text-[10.5px] text-[#A3E635] light:text-[#3F6212] tabular-nums">
                  <span className="truncate">
                    {jackOut ? 'Jack Skellington' : 'Santa Atroz'}
                    {helloPen > 0 ? ` (-${helloPen})` : ''}
                  </span>
                  <strong className={jackOut ? 'text-[#FDE68A] light:text-[#7A4D08]' : 'text-[#FAF0D4] light:text-[#22182C]'}>
                    {jackOut ? 'En juego' : `Imp: ${impostors}/4`}
                  </strong>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Center: 4 Authentic Physical Villain Hand Cards */}
        <div
          className={`md:col-span-6 lg:col-span-7 flex flex-col gap-1 rounded-lg transition-all ${
            isSelectingCardToPlay
              ? 'ring-2 ring-[#F5CE6B] light:ring-[#B87C14] bg-[#241B30]/75 light:bg-[#FFF5DC]/90 p-1.5 shadow-[0_0_20px_rgba(245,206,107,0.28)]'
              : ''
          }`}
        >
          <div className="flex items-center justify-between px-0.5 text-[11px] font-medium text-[#B8ACBF] light:text-[#4E3F5E]">
            <span className="flex items-center gap-2">
              <span className="light:font-semibold light:text-[#2A1E38]">Tu Mano ({humanPlayer.hand.length}/4)</span>
              {isSelectingCardToPlay && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5CE6B] text-[#140F1A] font-display text-[10px] font-extrabold uppercase tracking-wider animate-pulse">
                  Elige una carta resaltada para jugar
                </span>
              )}
            </span>
            <span className="hidden sm:inline">Pulsa una carta para inspeccionar o jugar</span>
          </div>

          <div
            data-testid="player-hand"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1 items-center justify-items-center"
          >
            {humanPlayer.hand.length === 0 ? (
              <div className="col-span-2 sm:col-span-4 w-full flex items-center justify-center rounded-lg border border-dashed border-white/12 light:border-[#B89047]/45 light:bg-[#F4ECDC]/55 py-8 text-xs text-[#8D819A] light:text-[#5B4C6A]">
                Sin cartas en mano — robarás hasta 4 al finalizar tu turno.
              </div>
            ) : (
              humanPlayer.hand.map((card) => {
                const playCheck = canPlayCard(humanPlayer, card);
                const effectiveCost = getEffectiveCardCost(humanPlayer, card);
                const highlightPlayable = isSelectingCardToPlay && playCheck.ok;
                const dimUnplayable = isSelectingCardToPlay && !playCheck.ok;
                const affordable = humanPlayer.power >= effectiveCost;

                const isDiscardMode = isMyTurn && game.pending?.type === 'discard_select';
                const isSelectedForDiscard = Boolean(
                  isDiscardMode && discardSelectedUids?.includes(card.uid)
                );

                return (
                  <div
                    key={card.uid}
                    className={`relative w-full max-w-[162px] flex animate-card-enter rounded-lg transition-all ${
                      isSelectedForDiscard
                        ? 'ring-2 ring-rose-400 shadow-[0_0_18px_rgba(251,113,133,0.65)] -translate-y-1.5'
                        : isDiscardMode
                          ? 'hover:-translate-y-1'
                          : ''
                    }`}
                  >
                    <VillainCardView
                      card={card}
                      villainId={humanPlayer.villainId}
                      effectiveCost={effectiveCost}
                      affordable={isDiscardMode ? true : affordable}
                      highlighted={isDiscardMode ? isSelectedForDiscard : highlightPlayable}
                      dimmed={isDiscardMode ? false : dimUnplayable}
                      disabled={isDiscardMode ? false : dimUnplayable}
                      size="hand"
                      onClick={() => onCardClick(card)}
                    />
                    {isSelectedForDiscard && (
                      <span className="pointer-events-none absolute -top-2 right-1 z-20 px-1.5 py-0.5 rounded bg-rose-500 text-white font-display text-[9px] font-bold uppercase tracking-wider shadow">
                        Descartar
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Primary Turn CTA & Scrollable Chronicle with Villain Avatars */}
        <div className="md:col-span-3 flex flex-col justify-between gap-2 rounded-lg bg-[#1A1524] light:bg-[#F3EBDC]/92 border border-[#C8A253]/25 light:border-[#C2A46D]/60 p-2.5">
          <div className="flex flex-col gap-1.5 min-h-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.12em] text-[#E6C87E] light:text-[#7A4D08]">
                Crónica
              </span>
              <span
                data-testid="chronicle-count"
                className="text-[10px] font-mono text-[#9E92A8] light:text-[#665573] tabular-nums"
              >
                {chronicleEntries.length}
              </span>
            </div>
            <ul
              ref={chronicleListRef}
              data-testid="chronicle-list"
              className="space-y-1.5 h-[118px] max-h-[118px] overflow-y-auto villain-scroll pr-1"
              aria-live="polite"
            >
              {chronicleEntries.map((entry) => {
                const actorDef = VILLAINS[entry.villainId];
                const avatarUrl = actorDef?.portraitUrl;
                const accent = actorDef?.theme.accentBright ?? '#E6C57B';
                const kindTone =
                  entry.kind === 'victory'
                    ? 'bg-[#2B2012]/90 border-[#F5CE6B]/60 light:bg-[#FFF6DE] light:border-[#C8962E]/70'
                    : entry.kind === 'fate'
                      ? 'bg-[#21182E]/90 border-[#C084FC]/35 light:bg-[#F5EFFC] light:border-violet-300'
                      : entry.kind === 'power'
                        ? 'bg-[#1D1824]/90 border-[#E6BD63]/30 light:bg-[#FDF7E8] light:border-[#C8962E]/45'
                        : 'bg-[#15111E]/90 border-white/10 light:bg-[#FCF9F2] light:border-[#D6C5A3]';
                return (
                  <li
                    key={entry.id}
                    data-testid="chronicle-entry"
                    className={`flex items-start gap-2 rounded-md border px-2 py-1.5 ${kindTone}`}
                  >
                    {avatarUrl ? (
                      <SmoothImage
                        src={avatarUrl}
                        alt={entry.actorName}
                        className="w-[26px] h-[26px] rounded-full object-cover shrink-0 mt-0.5 shadow-sm bg-[#161121]"
                        style={{ border: `1.5px solid ${accent}` }}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-[26px] h-[26px] rounded-full shrink-0 mt-0.5 flex items-center justify-center bg-[#2A2238] text-[10px] font-display font-bold text-[#FAF2E1]"
                        style={{ border: `1.5px solid ${accent}` }}
                      >
                        {entry.actorName.slice(0, 1)}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5 leading-none mb-0.5">
                        <span
                          className="text-[10.5px] font-bold truncate light:!text-[#7A4D08]"
                          style={{ color: accent }}
                        >
                          {entry.actorName}
                        </span>
                        <span className="text-[9.5px] font-mono text-[#8E829C] light:text-[#6E5F7D] shrink-0 tabular-nums">
                          T{entry.turn}
                        </span>
                      </div>
                      <p className="text-[11px] leading-[1.35] text-[#DDD4E4] light:text-[#2B2036] break-words">
                        {entry.message}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-2 border-t border-white/10 light:border-[#C2A46D]/45">
            {canEndTurn ? (
              <button
                type="button"
                onClick={onEndTurn}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-md font-display text-xs font-bold tracking-wider uppercase text-[#140F1A] bg-[#D4A64A] hover:bg-[#ECC46C] transition-colors cursor-pointer shadow-md shadow-black/25"
              >
                Finalizar Turno
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="w-full px-3 py-2.5 rounded-md bg-[#14101B] light:bg-[#FCF8F0] border border-white/10 light:border-[#C8B288] text-center text-xs font-medium text-[#B6A9C2] light:text-[#443554]">
                {!isMyTurn
                  ? `Esperando a ${VILLAINS[game.players[game.activePlayerIndex].villainId].name}...`
                  : game.pending
                    ? 'Completa la acción activa'
                    : humanPlayer.currentLocation < 0
                      ? 'Elige tu locación inicial en tu Reino'
                      : 'Mueve tu ficha a otra locación'}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
