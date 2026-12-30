import { useState } from 'react';
import { Crown, RotateCcw, Trophy, X } from 'lucide-react';
import {
  getScarSuccessionStrength,
  getYzmaFateDecks,
  getYzmaTotalFateDeckCards,
  isMufasaInSuccession,
} from '../game/engine';
import { deVillano } from '../game/spanish';
import { ASSETS, VILLAIN_LIST, VILLAINS } from '../game/villains';
import type { FateCardInstance, GameState, PlayerState, VillainId } from '../game/types';
import { FateCardView, VillainCardView, type InspectedCardPayload } from './GameCard';
import { VillainPawn } from './VillainIcons';

export function RulesGuideModal({
  activeVillainId,
  onClose,
}: {
  activeVillainId: VillainId;
  onClose: () => void;
}) {
  const focusDef = VILLAINS[activeVillainId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Guía de Villainous"
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/80"
    >
      <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto villain-scroll rounded-xl bg-[#181320] border border-[#C8A253]/45 shadow-2xl p-6 space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
              Guía de Villainous
            </h2>
            <p className="text-xs text-[#BEB3C7] mt-0.5">
              Cómo jugar tu turno y cómo vencer con cada Villano
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía"
            className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Core Turn Loop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-lg bg-[#211A2B] border border-[#C8A253]/22">
            <div className="font-display text-xs font-bold text-[#F0C45A]">1. Mueve tu Ficha</div>
            <p className="text-xs text-[#CFC5B4] mt-1 leading-relaxed">
              Al empezar tu turno debes mover tu ficha a una locación diferente y desbloqueada de tu
              Reino.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-[#211A2B] border border-[#C8A253]/22">
            <div className="font-display text-xs font-bold text-[#F0C45A]">2. Realiza Acciones</div>
            <p className="text-xs text-[#CFC5B4] mt-1 leading-relaxed">
              Usa en cualquier orden las acciones descubiertas de tu locación. Los Héroes jugados
              arriba cubren las 2 acciones superiores hasta ser vencidos.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-[#211A2B] border border-[#C8A253]/22">
            <div className="font-display text-xs font-bold text-[#F0C45A]">
              3. Roba hasta 4 Cartas
            </div>
            <p className="text-xs text-[#CFC5B4] mt-1 leading-relaxed">
              Al pulsar Finalizar Turno, tu mano se recarga automáticamente hasta 4 cartas y comienza
              el turno del siguiente Villano.
            </p>
          </div>
        </div>

        {/* Official Starting Power Rule (2-6 Players) */}
        <div className="rounded-lg bg-[#1E1729] border border-[#C8A253]/28 px-4 py-3 text-xs text-[#D6CCB8] leading-relaxed">
          <span className="font-display font-bold text-[#F0C45A]">Poder inicial oficial (2 a 6 jugadores): </span>
          El 1.er jugador comienza con <strong className="text-[#FAF2E1]">0 de Poder</strong>, el 2.º
          jugador con <strong className="text-[#FAF2E1]">1 de Poder</strong>, el 3.er y 4.º jugador
          con <strong className="text-[#FAF2E1]">2 de Poder</strong>, y el 5.º y 6.º jugador con{' '}
          <strong className="text-[#FAF2E1]">3 de Poder</strong> para equilibrar el orden de turno.
        </div>

        {/* Focused Villain Tips */}
        <div className="rounded-lg bg-[#221B2E] border border-[#C8A253]/35 p-4 space-y-2">
          <div className="flex items-center gap-3">
            {focusDef.portraitUrl ? (
              <img
                src={focusDef.portraitUrl}
                alt={focusDef.name}
                referrerPolicy="no-referrer"
                className="w-14 h-14 aspect-square rounded object-contain bg-[#0B0810] border border-[#C8A253]/40 shrink-0"
              />
            ) : (
              <div className="w-14 h-14 aspect-square rounded flex items-center justify-center bg-[#0B0810] border border-[#C8A253]/40 shrink-0">
                <VillainPawn villainId={focusDef.id} accent={focusDef.theme.accent} className="w-8 h-11" />
              </div>
            )}
            <div>
              <div className="text-xs text-[#D4A64A] font-medium">Consejos para tu Villano</div>
              <div className="font-display text-base font-bold text-[#FAF2E1]">
                {focusDef.name} — {focusDef.title}
              </div>
              <div className="text-xs text-[#DED3BF]">{focusDef.objectiveShort}</div>
            </div>
          </div>
          <ul className="list-disc list-inside space-y-1 text-xs text-[#CFC5B4] pt-1">
            {focusDef.strategyTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>

        {/* All Villains Reference */}
        <div className="space-y-2">
          <h3 className="font-display text-sm font-semibold text-[#E8D5AE]">
            Objetivos de los {VILLAIN_LIST.length} Villanos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {VILLAIN_LIST.map((v) => (
              <div
                key={v.id}
                className="p-3 rounded-lg bg-[#1D1727] border border-white/10 space-y-1"
              >
                <div className="font-display text-xs font-bold" style={{ color: v.theme.accentBright }}>
                  {v.name}
                </div>
                <p className="text-xs text-[#CCC1D4] leading-snug">{v.objectiveShort}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}

export function CardInspectModal({
  payload,
  onClose,
  onQuickPlay,
}: {
  payload: InspectedCardPayload;
  onClose: () => void;
  onQuickPlay?: (cardUid: string) => void;
}) {
  const cardName = payload.card.name;
  const attachedFateItems = payload.kind === 'fate' ? payload.card.attachedItems ?? [] : [];
  const stolenVillainItems = payload.kind === 'fate' ? payload.card.stolenItems ?? [] : [];
  const bindingContracts = payload.kind === 'fate' ? payload.card.bindingContracts ?? [] : [];
  const mortalityPotions = payload.kind === 'fate' ? payload.card.mortalityPotions ?? [] : [];
  const frogForms = payload.kind === 'fate' ? payload.card.frogForms ?? [] : [];
  const zeroPointEnergies = payload.kind === 'fate' ? payload.card.zeroPointEnergies ?? [] : [];
  const attachedVillainItems = payload.kind === 'villain' ? payload.card.attachedItems ?? [] : [];
  const hasAttachments =
    attachedFateItems.length > 0 ||
    stolenVillainItems.length > 0 ||
    bindingContracts.length > 0 ||
    mortalityPotions.length > 0 ||
    frogForms.length > 0 ||
    zeroPointEnergies.length > 0 ||
    attachedVillainItems.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de ${cardName}`}
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/80"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full flex flex-col items-center gap-3.5 ${
          hasAttachments ? 'max-w-[600px]' : 'max-w-[540px]'
        }`}
      >
        {/* Full-size Physical Villainous Card + Spanish Effect Translation Panel */}
        <div className="w-full flex flex-col sm:flex-row items-center sm:items-stretch justify-center gap-3.5">
          <div className="w-full max-w-[250px] shrink-0">
            {payload.kind === 'fate' ? (
              <FateCardView
                card={payload.card}
                effectiveStrength={payload.effectiveStrength}
                size="inspect"
              />
            ) : (
              <VillainCardView
                card={payload.card}
                villainId={payload.villainId}
                effectiveStrength={payload.effectiveStrength}
                effectiveCost={payload.effectiveCost}
                size="inspect"
              />
            )}
          </div>

          <div className="flex-1 w-full rounded-xl bg-[#181322]/95 border border-[#C8A253]/40 p-4 flex flex-col justify-between gap-3 text-left shadow-xl">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-display font-bold uppercase tracking-[0.16em] text-[#D4A64A]">
                    {payload.kind === 'fate' ? 'Carta de Destino' : 'Carta de Villano'}
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#FAF2E1] leading-tight mt-0.5">
                    {cardName}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {payload.kind === 'villain' && (
                    <span className="px-2 py-0.5 rounded bg-[#261D33] border border-[#E6BD63]/50 text-[#F8DC8E] text-[11px] font-bold tabular-nums">
                      Coste:{' '}
                      {payload.card.variableCost
                        ? '?'
                        : (payload.effectiveCost ?? payload.card.cost)}
                    </span>
                  )}
                  {(payload.effectiveStrength ?? payload.card.strength) !== undefined && (
                    <span className="px-2 py-0.5 rounded bg-[#261D33] border border-white/20 text-[#FAF2E1] text-[11px] font-bold tabular-nums">
                      Fuerza: {payload.effectiveStrength ?? payload.card.strength}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-[#DED4C1] leading-relaxed">
                {payload.card.description}
              </p>

              {payload.kind === 'villain' && payload.card.type === 'condition' && (
                <p className="text-[11px] text-[#F5D687] bg-[#241A0B]/90 border border-[#E6BD63]/40 rounded-md px-2.5 py-1.5 leading-snug">
                  Carta de Condición reactiva: se juega automáticamente durante el turno rival
                  cuando se cumple su requisito.
                </p>
              )}

              {payload.kind === 'villain' && !payload.canQuickPlay && payload.cantPlayReason && (
                <div
                  role="status"
                  className="text-xs text-[#FCD38D] bg-[#2D1A12]/95 border border-[#E89B4C]/55 rounded-md px-3 py-2 leading-snug font-medium"
                >
                  No se puede jugar ahora: {payload.cantPlayReason}
                </div>
              )}
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-md text-xs font-semibold text-[#E5DAC5] bg-[#221B2E] border border-white/15 hover:border-[#C8A253]/60 cursor-pointer"
              >
                Cerrar
              </button>
              {payload.kind === 'villain' && payload.canQuickPlay && onQuickPlay && (
                <button
                  type="button"
                  onClick={() => onQuickPlay(payload.card.uid)}
                  className="px-5 py-2 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer shadow-lg"
                >
                  Jugar Carta
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Attached official cards displayed neatly below when present */}
        {hasAttachments && (
          <div className="w-full flex flex-wrap items-center justify-center gap-3">
            {attachedFateItems.map((att) => (
              <div key={att.uid} className="w-[180px] flex flex-col items-center gap-1">
                <span className="text-[10px] font-display uppercase tracking-widest text-[#D8B4FE]">
                  Vinculada
                </span>
                <FateCardView card={att} size="inspect" />
              </div>
            ))}

            {stolenVillainItems.map((st) => (
              <div key={st.uid} className="w-[180px] flex flex-col items-center gap-1">
                <span className="text-[10px] font-display uppercase tracking-widest text-[#F5CB76]">
                  {st.defId.startsWith('ur_') || st.defId.startsWith('df_')
                    ? 'En poder del Héroe'
                    : 'Robado'}
                </span>
                <VillainCardView
                  card={st}
                  villainId={
                    st.defId.startsWith('df_')
                      ? 'dr_facilier'
                      : st.defId.startsWith('ur_')
                        ? 'ursula'
                        : st.defId.startsWith('syn_')
                          ? 'syndrome'
                          : 'jafar'
                  }
                  size="inspect"
                />
              </div>
            ))}

            {bindingContracts.map((bc) => (
              <div key={bc.uid} className="w-[180px] flex flex-col items-center gap-1">
                <span className="text-[10px] font-display uppercase tracking-widest text-[#E8B8FF]">
                  Contrato Vinculante
                </span>
                <VillainCardView card={bc} villainId="ursula" size="inspect" />
              </div>
            ))}

            {mortalityPotions.map((mp) => (
              <div key={mp.uid} className="w-[180px] flex flex-col items-center gap-1">
                <span className="text-[10px] font-display uppercase tracking-widest text-[#7DD3FC]">
                  Poción de Mortalidad
                </span>
                <VillainCardView card={mp} villainId="hades" size="inspect" />
              </div>
            ))}

            {frogForms.map((ff) => (
              <div key={ff.uid} className="w-[180px] flex flex-col items-center gap-1">
                <span className="text-[10px] font-display uppercase tracking-widest text-[#86EFAC]">
                  Forma de Rana (-2)
                </span>
                <VillainCardView card={ff} villainId="dr_facilier" size="inspect" />
              </div>
            ))}

            {zeroPointEnergies.map((zp) => (
              <div key={zp.uid} className="w-[180px] flex flex-col items-center gap-1">
                <span className="text-[10px] font-display uppercase tracking-widest text-[#BAE6FD]">
                  Energía de Punto Cero (-2)
                </span>
                <VillainCardView card={zp} villainId="syndrome" size="inspect" />
              </div>
            ))}

            {payload.kind === 'villain' &&
              attachedVillainItems.map((att) => (
                <div key={att.uid} className="w-[180px] flex flex-col items-center gap-1">
                  <span className="text-[10px] font-display uppercase tracking-widest text-[#F5D687]">
                    Vinculada
                  </span>
                  <VillainCardView card={att} villainId={payload.villainId} size="inspect" />
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function DeckGalleryModal({
  player,
  initialTab,
  onInspectCard,
  onClose,
}: {
  player: PlayerState;
  initialTab: 'fate_catalog' | 'fate_discard' | 'villain_discard' | 'fortune_pile' | 'succession_pile' | 'merlin_deck';
  onInspectCard: (payload: InspectedCardPayload) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'fate_catalog' | 'fate_discard' | 'villain_discard' | 'fortune_pile' | 'succession_pile' | 'merlin_deck'>(
    initialTab === 'fortune_pile' && player.villainId !== 'dr_facilier'
      ? 'villain_discard'
      : initialTab === 'succession_pile' && player.villainId !== 'scar'
        ? 'villain_discard'
        : initialTab === 'merlin_deck' && player.villainId !== 'madam_mim'
          ? 'fate_catalog'
          : initialTab
  );
  const def = VILLAINS[player.villainId];
  const fortunePile = player.fortunePile ?? [];
  const successionPile = player.successionPile ?? [];
  const merlinDefs = def.merlinDeck ?? [];

  // Build non-spoiler Fate catalog (unique definitions sorted with Heroes first, then Items/Effects)
  const catalogFateCards = [...def.fateDeck].sort((a, b) => {
    const order: Record<'hero' | 'item' | 'effect' | 'prince', number> = {
      hero: 0,
      item: 1,
      effect: 2,
      prince: 3,
    };
    return order[a.type] - order[b.type];
  });
  const totalFateCopies = def.fateDeck.reduce((sum, c) => sum + c.copies, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Cartas y descartes ${deVillano(def.name)}`}
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/80"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-xl bg-[#181320] border border-[#C8A253]/45 shadow-2xl overflow-hidden"
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display text-lg font-bold text-[#FAF2E1]">
              Cartas {deVillano(def.name)}
            </h2>
            <p className="text-xs text-[#BEB3C7] mt-0.5">
              {player.villainId === 'yzma'
                ? `Mazos de Destino (${getYzmaTotalFateDeckCards(player)} restantes: ${getYzmaFateDecks(player)
                    .map((d, i) => `${player.locations[i]?.name ?? i + 1}: ${d.length}`)
                    .join(' · ')})`
                : `Mazo de Destino (${player.fateDeck.length} restantes)`}{' '}
              · Descarte Destino ({player.fateDiscard.length}) · Descarte Villano (
              {player.villainDiscard.length})
              {player.villainId === 'dr_facilier' && ` · Pila de Fortuna (${fortunePile.length})`}
              {player.villainId === 'scar' &&
                ` · Pila de Sucesión (${getScarSuccessionStrength(player)}/15)`}
              {player.villainId === 'madam_mim' &&
                ` · Mazo Merlín (${(player.merlinDeck ?? []).length} restantes · ${(player.merlinDiscard ?? []).length}/7 derrotadas)`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-1.5 rounded-md text-[#B8ACBF] hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Tab Bar */}
        <div className="flex flex-wrap gap-1.5 px-5 py-2.5 bg-[#130F1A] border-b border-white/10">
          <button
            type="button"
            onClick={() => setTab('fate_catalog')}
            className={`px-3 py-1.5 rounded-md font-display text-xs font-bold transition-colors cursor-pointer ${
              tab === 'fate_catalog'
                ? 'bg-[#D4A64A] text-[#140F1A]'
                : 'bg-[#221B2E] text-[#D7CCB8] hover:text-white'
            }`}
          >
            Cartas de Destino ({catalogFateCards.length} únicas · {totalFateCopies} en mazo)
          </button>
          <button
            type="button"
            onClick={() => setTab('fate_discard')}
            className={`px-3 py-1.5 rounded-md font-display text-xs font-bold transition-colors cursor-pointer ${
              tab === 'fate_discard'
                ? 'bg-[#D4A64A] text-[#140F1A]'
                : 'bg-[#221B2E] text-[#D7CCB8] hover:text-white'
            }`}
          >
            Descarte de Destino ({player.fateDiscard.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('villain_discard')}
            className={`px-3 py-1.5 rounded-md font-display text-xs font-bold transition-colors cursor-pointer ${
              tab === 'villain_discard'
                ? 'bg-[#D4A64A] text-[#140F1A]'
                : 'bg-[#221B2E] text-[#D7CCB8] hover:text-white'
            }`}
          >
            Descarte de Villano ({player.villainDiscard.length})
          </button>
          {player.villainId === 'dr_facilier' && (
            <button
              type="button"
              onClick={() => setTab('fortune_pile')}
              className={`px-3 py-1.5 rounded-md font-display text-xs font-bold transition-colors cursor-pointer ${
                tab === 'fortune_pile'
                  ? 'bg-[#D946EF] text-[#180716]'
                  : 'bg-[#2B122A] text-[#F0ABFC] border border-[#E879F9]/35 hover:text-white'
              }`}
            >
              Pila de Fortuna ({fortunePile.length})
            </button>
          )}
          {player.villainId === 'scar' && (
            <button
              type="button"
              onClick={() => setTab('succession_pile')}
              className={`px-3 py-1.5 rounded-md font-display text-xs font-bold transition-colors cursor-pointer ${
                tab === 'succession_pile'
                  ? 'bg-[#D97736] text-[#1D0B04]'
                  : 'bg-[#33140B] text-[#FBC07A] border border-[#F59E42]/40 hover:text-white'
              }`}
            >
              Pila de Sucesión ({getScarSuccessionStrength(player)}/15)
            </button>
          )}
          {player.villainId === 'madam_mim' && (
            <button
              type="button"
              data-testid="gallery-merlin-tab"
              onClick={() => setTab('merlin_deck')}
              className={`px-3 py-1.5 rounded-md font-display text-xs font-bold transition-colors cursor-pointer ${
                tab === 'merlin_deck'
                  ? 'bg-[#3B82F6] text-[#0A1324]'
                  : 'bg-[#10203E] text-[#93C5FD] border border-[#60A5FA]/45 hover:text-white'
              }`}
            >
              Transformaciones de Merlín ({(player.merlinDiscard ?? []).length}/7 vencidas)
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto villain-scroll p-5">
          {tab === 'fate_catalog' && (
            <div className="space-y-3">
              <p className="text-xs text-[#C6BBA8]">
                Referencia completa del mazo de Destino {deVillano(def.name)} (sin revelar el orden
                actual del mazo). Pulsa cualquier carta para ampliarla.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                {catalogFateCards.map((fcDef) => {
                  const previewInstance: FateCardInstance = {
                    uid: `preview_${fcDef.defId}`,
                    defId: fcDef.defId,
                    name: fcDef.name,
                    type: fcDef.type,
                    strength: fcDef.strength,
                    description: fcDef.description,
                    effectKey: fcDef.effectKey,
                  };
                  return (
                    <div key={fcDef.defId} className="relative flex flex-col">
                      <FateCardView
                        card={previewInstance}
                        size="modal"
                        onClick={() =>
                          onInspectCard({
                            kind: 'fate',
                            card: previewInstance,
                          })
                        }
                      />
                      {fcDef.copies > 1 && (
                        <span className="pointer-events-none absolute top-1.5 right-1.5 z-20 px-1.5 py-0.5 rounded bg-[#1E1408]/92 border border-[#E6BD63] text-[#FCE293] text-[10px] font-bold tabular-nums shadow">
                          ×{fcDef.copies}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'fate_discard' && (
            <>
              {player.fateDiscard.length === 0 ? (
                <div className="py-12 text-center text-xs text-[#9D92AA]">
                  Todavía no hay cartas en el descarte de Destino {deVillano(def.name)}.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {player.fateDiscard.map((fc) => (
                    <FateCardView
                      key={fc.uid}
                      card={fc}
                      size="modal"
                      onClick={() => onInspectCard({ kind: 'fate', card: fc })}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'villain_discard' && (
            <>
              {player.villainDiscard.length === 0 ? (
                <div className="py-12 text-center text-xs text-[#9D92AA]">
                  Todavía no hay cartas en el descarte {deVillano(def.name)}.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {player.villainDiscard.map((vc) => (
                    <VillainCardView
                      key={vc.uid}
                      card={vc}
                      villainId={player.villainId}
                      size="modal"
                      onClick={() =>
                        onInspectCard({
                          kind: 'villain',
                          card: vc,
                          villainId: player.villainId,
                        })
                      }
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'fortune_pile' && player.villainId === 'dr_facilier' && (
            <div className="space-y-3">
              <p className="text-xs text-[#E5C5F0]">
                La Pila de Fortuna se baraja antes de revelar cartas con{' '}
                <strong className="text-[#FAF2E1]">Las Cartas lo Dirán</strong>.{' '}
                {fortunePile.some((c) => c.defId === 'df_rule_new_orleans')
                  ? '¡Gobernar Nueva Orleans está dentro de la Pila de Fortuna!'
                  : 'Gobernar Nueva Orleans aún no ha entrado en la Pila de Fortuna.'}
              </p>
              {fortunePile.length === 0 ? (
                <div className="py-12 text-center text-xs text-[#9D92AA]">
                  La Pila de Fortuna está vacía actualmente.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {fortunePile.map((fc) => (
                    <VillainCardView
                      key={fc.uid}
                      card={fc}
                      villainId="dr_facilier"
                      size="modal"
                      onClick={() =>
                        onInspectCard({
                          kind: 'villain',
                          card: fc,
                          villainId: 'dr_facilier',
                        })
                      }
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'succession_pile' && player.villainId === 'scar' && (
            <div className="space-y-3">
              <p className="text-xs text-[#F5C59A]">
                Fuerza impresa total:{' '}
                <strong className="text-[#FDE6B8] tabular-nums">
                  {getScarSuccessionStrength(player)}/15
                </strong>{' '}
                ·{' '}
                {isMufasaInSuccession(player)
                  ? '¡Mufasa ya está en Sucesión! Todo Héroe derrotado se añade aquí.'
                  : 'Primero debes derrotar a Mufasa para desbloquear la Pila de Sucesión.'}
              </p>
              {successionPile.length === 0 ? (
                <div className="py-12 text-center text-xs text-[#9D92AA]">
                  La Pila de Sucesión está vacía actualmente.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {successionPile.map((fc) => (
                    <FateCardView
                      key={fc.uid}
                      card={fc}
                      size="modal"
                      onClick={() => onInspectCard({ kind: 'fate', card: fc })}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'merlin_deck' && player.villainId === 'madam_mim' && (
            <div className="space-y-3">
              <p className="text-xs text-[#BFDBFE]">
                Madam Mim tiene un mazo separado de{' '}
                <strong className="text-[#FAF2E1]">7 Transformaciones de Merlín</strong> (sin revelar el orden del mazo). Derrota las 7 para ganar al instante.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                {merlinDefs.map((mDef) => {
                  const isDefeated = (player.merlinDiscard ?? []).some((c) => c.defId === mDef.defId);
                  const onBoardLoc = player.locations.find((l) =>
                    l.heroes.some((h) => h.defId === mDef.defId)
                  );
                  const previewInstance: FateCardInstance = {
                    uid: `preview_${mDef.defId}`,
                    defId: mDef.defId,
                    name: mDef.name,
                    type: mDef.type,
                    strength: mDef.strength,
                    description: mDef.description,
                    effectKey: mDef.effectKey,
                    isMerlinTransformation: true,
                    merlinDefeatedByDefIds: mDef.merlinDefeatedByDefIds,
                  };
                  return (
                    <div key={mDef.defId} className="relative flex flex-col">
                      <div className={isDefeated ? 'opacity-65' : ''}>
                        <FateCardView
                          card={previewInstance}
                          size="modal"
                          onClick={() =>
                            onInspectCard({
                              kind: 'fate',
                              card: previewInstance,
                            })
                          }
                        />
                      </div>
                      <span
                        className={`pointer-events-none absolute top-1.5 right-1.5 z-20 px-1.5 py-0.5 rounded text-[10px] font-bold shadow border ${
                          isDefeated
                            ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
                            : onBoardLoc
                              ? 'bg-amber-950/95 border-amber-400 text-amber-200'
                              : 'bg-blue-950/95 border-blue-400/70 text-blue-200'
                        }`}
                      >
                        {isDefeated ? '✓ Derrotada' : onBoardLoc ? 'En juego' : 'En mazo'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function OpponentFateRevealModal({
  actorName,
  card,
  summary,
  onDismiss,
}: {
  actorName: string;
  card: FateCardInstance;
  summary: string;
  onDismiss: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Destino jugado: ${card.name}`}
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/80"
      onClick={onDismiss}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[340px] rounded-xl bg-[#1A1423] border border-[#E6BD63]/60 shadow-2xl p-5 flex flex-col items-center gap-3.5 text-center"
      >
        <div>
          <div className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0C45A]">
            ¡Destino en tu Reino!
          </div>
          <p className="text-xs text-[#DED3BE] mt-1 leading-snug">
            <strong className="text-[#FAF2E1]">{actorName}</strong> jugó{' '}
            <strong className="text-[#F8DC8E]">{card.name}</strong>
          </p>
        </div>

        <div className="w-full max-w-[235px]">
          <FateCardView card={card} size="inspect" />
        </div>

        <p className="text-xs text-[#C7BCCA] leading-relaxed">{summary}</p>

        <button
          type="button"
          onClick={onDismiss}
          className="w-full py-2.5 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer shadow-md"
        >
          Continuar
        </button>
      </div>
    </div>
  );
}

export function PauseModal({
  onResume,
  onRestart,
  onReturnTitle,
}: {
  onResume: () => void;
  onRestart: () => void;
  onReturnTitle: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Juego en Pausa"
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/80"
    >
      <div className="w-full max-w-sm rounded-xl bg-[#191422] border border-[#C8A253]/50 shadow-2xl p-6 text-center space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#FAF2E1]">Partida en Pausa</h2>
          <p className="text-xs text-[#B8ACBF] mt-1">
            Tu progreso actual se mantiene intacto mientras decides.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="w-full py-3 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
          >
            Reanudar
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="w-full py-2.5 rounded-md text-xs font-semibold text-[#EFE4CB] bg-[#251E32] border border-[#C8A253]/30 hover:border-[#C8A253]/70 cursor-pointer"
          >
            Reiniciar Partida
          </button>
          <button
            type="button"
            onClick={onReturnTitle}
            className="w-full py-2.5 rounded-md text-xs font-medium text-[#B8ACBF] hover:text-white cursor-pointer"
          >
            Volver al Menú Principal
          </button>
        </div>
      </div>
    </div>
  );
}

export function LocalHandoffModal({
  nextPlayerName,
  villainId,
  onReady,
}: {
  nextPlayerName: string;
  villainId: VillainId;
  onReady: () => void;
}) {
  const def = VILLAINS[villainId];
  const cardBack = ASSETS.villainCardBacks[villainId];
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cambio de turno"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#0D0A12]/95"
    >
      <div className="w-full max-w-md rounded-xl bg-[#1A1424] border border-[#C8A253]/50 p-6 text-center space-y-4 shadow-2xl">
        <div className="relative h-36 flex items-center justify-center">
          <img
            src={cardBack}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-20 aspect-[5/7] rounded-md object-cover border border-[#C8A253]/60 shadow-lg -rotate-12 -mr-7 opacity-90"
          />
          <img
            src={cardBack}
            alt={`Reverso de cartas ${deVillano(def.name)}`}
            referrerPolicy="no-referrer"
            className="relative z-10 w-24 aspect-[5/7] rounded-md object-cover border border-[#E6BD63]/80 shadow-2xl"
          />
          <img
            src={cardBack}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-20 aspect-[5/7] rounded-md object-cover border border-[#C8A253]/60 shadow-lg rotate-12 -ml-7 opacity-90"
          />
        </div>
        <div>
          <div className="text-xs text-[#D4A64A]">Siguiente turno</div>
          <h2 className="font-display text-xl font-bold text-[#FAF2E1] mt-1">{nextPlayerName}</h2>
          <p className="text-xs text-[#BEB3C7] mt-1">
            Pasa el control al siguiente jugador antes de revelar su mano.
          </p>
        </div>
        <button
          type="button"
          onClick={onReady}
          className="w-full py-3 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
        >
          Mostrar mi Reino y Mano
        </button>
      </div>
    </div>
  );
}

export function GameOverModal({
  game,
  onPlayAgain,
  onReturnTitle,
}: {
  game: GameState;
  onPlayAgain: () => void;
  onReturnTitle: () => void;
}) {
  const winnerIdx = game.winnerIndex ?? 0;
  const winner = game.players[winnerIdx];
  const winnerDef = VILLAINS[winner.villainId];
  const humanWon = !winner.isAi;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fin de la partida"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/82"
    >
      <div className="w-full max-w-lg rounded-xl bg-[#181321] border-2 border-[#D4A64A]/70 shadow-2xl p-6 text-center space-y-5">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#D4A64A]/20 border border-[#E8BE63] flex items-center justify-center text-[#F3CA68]">
            {humanWon ? <Trophy className="w-6 h-6" /> : <Crown className="w-6 h-6" />}
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-[#D4A64A]">
              {humanWon ? 'Victoria Siniestra' : 'Derrota en el Reino'}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#FAF2E1] mt-1">
              {winnerDef.name} gana la partida
            </h2>
          </div>
          <p className="text-sm text-[#D6CBB8] leading-relaxed max-w-md">{game.victoryReason}</p>
        </div>

        {/* 3 Tabular Mastery Metrics */}
        <div className="grid grid-cols-3 gap-2.5 pt-1">
          <div className="p-3 rounded-lg bg-[#221B2E] border border-white/10">
            <div className="text-[10.5px] text-[#A89BB4]">Turnos</div>
            <div className="font-display text-xl font-bold text-[#FAF2E1] tabular-nums mt-0.5">
              {game.turnNumber}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-[#221B2E] border border-white/10">
            <div className="text-[10.5px] text-[#A89BB4]">Cartas jugadas</div>
            <div className="font-display text-xl font-bold text-[#F3CA68] tabular-nums mt-0.5">
              {game.stats.cardsPlayed[winnerIdx]}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-[#221B2E] border border-white/10">
            <div className="text-[10.5px] text-[#A89BB4]">Héroes vencidos</div>
            <div className="font-display text-xl font-bold text-[#FAF2E1] tabular-nums mt-0.5">
              {game.stats.heroesVanquished[winnerIdx]}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <button
            type="button"
            data-start="true"
            onClick={onPlayAgain}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md font-display text-xs font-bold uppercase tracking-wider bg-[#D4A64A] text-[#140F1A] hover:bg-[#ECC46C] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Jugar de Nuevo
          </button>
          <button
            type="button"
            onClick={onReturnTitle}
            className="w-full sm:w-auto px-5 py-3 rounded-md text-xs font-semibold text-[#D6CBB8] bg-[#241C30] border border-white/15 hover:border-[#C8A253]/60 cursor-pointer"
          >
            Cambiar Villanos
          </button>
        </div>
      </div>
    </div>
  );
}
