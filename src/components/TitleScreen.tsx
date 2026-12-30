import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Bot,
  Globe,
  Moon,
  Play,
  Search,
  Sparkles,
  Sun,
  User,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ASSETS, VILLAIN_LIST, VILLAINS } from '../game/villains';
import {
  AI_DIFFICULTY_META,
  AI_DIFFICULTY_ORDER,
  VILLAIN_WIKI_STRATEGIES,
} from '../game/aiStrategies';
import type { AiDifficulty, PlayerSeatConfig, VillainId } from '../game/types';
import { VillainPawn } from './VillainIcons';

const STARTING_POWER_BY_SEAT = [0, 1, 2, 2, 3, 3] as const;

function SeatMoverAvatar({
  villainId,
  name,
  accent,
  moverUrl,
}: {
  villainId: VillainId;
  name: string;
  accent: string;
  moverUrl?: string;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    moverUrl ? 'loading' : 'error'
  );

  useLayoutEffect(() => {
    if (!moverUrl) {
      setStatus('error');
      return;
    }
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setStatus('loaded');
    } else {
      setStatus('loading');
    }
  }, [moverUrl]);

  if (!moverUrl || status === 'error') {
    return <VillainPawn villainId={villainId} accent={accent} className="w-5 h-7 shrink-0" />;
  }

  return (
    <div
      className="relative w-8 h-8 rounded-full overflow-hidden border border-[#F5CE6B]/80 shrink-0"
      style={{ backgroundColor: '#1B1525' }}
    >
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full animate-pulse"
          style={{ backgroundColor: `${accent}33` }}
        />
      )}
      <img
        ref={imgRef}
        src={moverUrl}
        alt={`Ficha de ${name}`}
        referrerPolicy="no-referrer"
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`w-full h-full object-contain p-0.5 transition-opacity duration-150 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

interface TitleScreenProps {
  seats: PlayerSeatConfig[];
  difficulty: AiDifficulty;
  muted: boolean;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onChangePlayerCount: (count: 2 | 3 | 4 | 5 | 6) => void;
  onUpdateSeat: (index: number, patch: Partial<PlayerSeatConfig>) => void;
  onChangeDifficulty: (d: AiDifficulty) => void;
  onToggleMute: () => void;
  onOpenRules: () => void;
  onOpenOnlineLobby: () => void;
  onStart: () => void;
}

export function TitleScreen({
  seats,
  difficulty,
  muted,
  theme,
  onToggleTheme,
  onChangePlayerCount,
  onUpdateSeat,
  onChangeDifficulty,
  onToggleMute,
  onOpenRules,
  onOpenOnlineLobby,
  onStart,
}: TitleScreenProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [focusedSeatIdx, setFocusedSeatIdx] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (focusedSeatIdx >= seats.length) {
      setFocusedSeatIdx(0);
    }
  }, [seats.length, focusedSeatIdx]);

  // Preload seat portraits & movers in background to avoid placeholder flash
  useEffect(() => {
    const urls = new Set<string>();
    seats.forEach((s) => {
      const def = VILLAINS[s.villainId];
      if (def?.portraitUrl) urls.add(def.portraitUrl);
      const m = ASSETS.movers[s.villainId];
      if (m) urls.add(m);
      const b = ASSETS.officialBoards[s.villainId];
      if (b) urls.add(b);
    });
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, [seats]);

  const safeFocusedIdx = focusedSeatIdx < seats.length ? focusedSeatIdx : 0;
  const focusedSeat = seats[safeFocusedIdx] ?? seats[0];
  const focusedDef = VILLAINS[focusedSeat.villainId];
  const hasAnyAi = seats.some((s) => s.isAi);
  const humanCount = seats.filter((s) => !s.isAi).length;

  const filteredVillains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return VILLAIN_LIST;
    return VILLAIN_LIST.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.title.toLowerCase().includes(q) ||
        v.objectiveShort.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const isLight = theme === 'light';

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between transition-colors duration-200 ${
        isLight ? 'bg-[#EAE0CC] text-[#22182C]' : 'bg-[#0F0C14] text-[#F4EFE4]'
      }`}
    >
      {/* Atmospheric background (Dark Hall vs Sunlit Royal Library) */}
      <div className="fixed inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src={isLight ? '/src/assets/images/title_bg_light_1798653999082.jpg' : ASSETS.titleBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover object-center transition-opacity duration-300 ${
            isLight ? 'opacity-65' : 'opacity-28'
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? 'radial-gradient(ellipse at 50% 30%, rgba(252,247,236,0.48) 0%, rgba(244,234,214,0.74) 68%, rgba(226,210,180,0.88) 100%)'
              : 'linear-gradient(105deg, rgba(15,12,20,0.95) 0%, rgba(15,12,20,0.82) 55%, rgba(15,12,20,0.92) 100%)',
          }}
        />
      </div>

      {/* Clean Top Header Bar with Official Disney Villainous Logo + Utilities */}
      <header className="relative z-20 w-full max-w-[1440px] mx-auto px-5 pt-4 pb-2 md:px-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={ASSETS.logo}
            alt="Disney Villainous"
            data-testid="title-logo"
            className={`h-14 sm:h-16 md:h-20 w-auto object-contain select-none ${
              isLight
                ? 'drop-shadow-[0_3px_10px_rgba(62,40,12,0.32)]'
                : 'drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)]'
            }`}
          />
          <div
            className={`hidden sm:block pl-3 border-l ${
              isLight ? 'border-[#9E7328]/45' : 'border-[#C8A253]/35'
            }`}
          >
            <div
              className={`font-display text-xs font-bold uppercase tracking-widest ${
                isLight ? 'text-[#7C4D06]' : 'text-[#C8962E]'
              }`}
            >
              Edición Digital · {VILLAIN_LIST.length} Villanos
            </div>
            <p className={`text-xs font-medium ${isLight ? 'text-[#3F314E]' : 'text-[#BFB4CA]'}`}>
              De 2 a 6 jugadores · Local, vs IA u Online
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-testid="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={isLight ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'}
            title={isLight ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              isLight
                ? 'bg-[#FCF8F0]/92 backdrop-blur-sm border-[#B89047]/55 text-[#22182C] hover:bg-[#FFF6E0] hover:border-[#8F6014] shadow-sm'
                : 'bg-[#1D1826]/90 border-[#C8A253]/35 text-[#EFE3C8] hover:border-[#F5CE6B]'
            }`}
          >
            {isLight ? <Moon className="w-4 h-4 text-[#5B3D8A]" /> : <Sun className="w-4 h-4 text-[#F5CE6B]" />}
            <span>{isLight ? 'Oscuro' : 'Claro'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenRules}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              isLight
                ? 'bg-[#FCF8F0]/92 backdrop-blur-sm border-[#B89047]/55 text-[#22182C] hover:bg-[#FFF6E0] hover:border-[#8F6014] shadow-sm'
                : 'bg-[#1D1826]/90 border-[#C8A253]/35 text-[#EFE3C8] hover:border-[#F5CE6B]'
            }`}
          >
            <BookOpen className={`w-4 h-4 ${isLight ? 'text-[#8A5608]' : 'text-[#D4A64A]'}`} />
            <span>Reglas</span>
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Activar audio' : 'Silenciar audio'}
            title={muted ? 'Activar audio (M)' : 'Silenciar audio (M)'}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${
              isLight
                ? 'bg-[#FCF8F0]/92 backdrop-blur-sm border-[#B89047]/55 text-[#22182C] hover:bg-[#FFF6E0] hover:border-[#8F6014] shadow-sm'
                : 'bg-[#1D1826]/90 border-[#C8A253]/35 text-[#EFE3C8] hover:border-[#F5CE6B]'
            }`}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Content — Intuitive 2-Column Layout */}
      <main className="relative z-10 w-full max-w-[1440px] mx-auto px-5 py-3 md:px-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Step-by-Step Match Setup */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-3.5">
          {/* Quick Action Cards: Local/IA vs Online */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              data-start="true"
              onClick={onStart}
              className="flex flex-col items-start justify-between gap-2 p-3.5 rounded-xl bg-gradient-to-br from-[#E2B54B] to-[#C28D28] hover:from-[#F0C866] hover:to-[#D49E35] text-[#150F1B] shadow-lg shadow-black/25 transition-all cursor-pointer text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-[#150F1B]/15 flex items-center justify-center">
                <Play className="w-4 h-4 fill-current" />
              </div>
              <div>
                <div className="font-display text-sm font-extrabold uppercase tracking-wide leading-tight">
                  Jugar Ahora
                </div>
                <div className="text-[11px] font-medium opacity-85 mt-0.5">
                  {seats.length}J · {seats.filter((s) => s.isAi).length} IA
                </div>
              </div>
            </button>

            <button
              type="button"
              data-testid="open-online-lobby-btn"
              onClick={onOpenOnlineLobby}
              className={`flex flex-col items-start justify-between gap-2 p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                isLight
                  ? 'bg-[#FCF8F0]/94 backdrop-blur-sm border-[#B89047]/60 hover:border-[#247A57] hover:bg-[#FFFDF7] text-[#22182C] shadow-[0_6px_18px_rgba(68,48,20,0.10)]'
                  : 'bg-[#1D162B]/95 border-2 border-[#6EE7B7]/45 hover:border-[#6EE7B7] text-[#F5EFE2] shadow-md'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isLight
                    ? 'bg-[#E3F3EC] border border-[#247A57]/25 text-[#1B6A49]'
                    : 'bg-emerald-500/20 text-[#6EE7B7]'
                }`}
              >
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display text-sm font-extrabold uppercase tracking-wide leading-tight">
                  Jugar Online
                </div>
                <div className={`text-[11px] mt-0.5 ${isLight ? 'text-[#554663]' : 'text-[#C2B6CF]'}`}>
                  Crear o unirse con código
                </div>
              </div>
            </button>
          </div>

          {/* Step 1: Players & Difficulty */}
          <div
            className={`rounded-xl border p-3.5 space-y-3 ${
              isLight
                ? 'bg-[#FCF8F0]/92 backdrop-blur-md border-[#C8AE7D]/70 shadow-[0_8px_24px_rgba(64,44,16,0.09)]'
                : 'bg-[#181322]/92 border-[#C8A253]/28'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`font-display text-xs font-bold uppercase tracking-wider ${
                  isLight ? 'text-[#7A4D00]' : 'text-[#C8962E]'
                }`}
              >
                1. Configura la mesa
              </span>
              {hasAnyAi && (
                <div className="space-y-1.5 w-full">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={isLight ? 'text-[#443854] font-semibold' : 'text-[#BFB3CB] font-semibold'}>
                      Dificultad de la IA (Estrategias Wiki)
                    </span>
                    <span className={`font-bold ${isLight ? 'text-[#7A4D00]' : 'text-[#F5CE6B]'}`}>
                      {AI_DIFFICULTY_META[difficulty].label}
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label="Nivel de dificultad de la IA"
                    className={`grid grid-cols-4 gap-1 p-0.5 rounded-lg border ${
                      isLight ? 'bg-[#F3EDE0] border-[#D8C7A4]' : 'bg-[#110D19] border-white/10'
                    }`}
                  >
                    {AI_DIFFICULTY_ORDER.map((diff) => {
                      const meta = AI_DIFFICULTY_META[diff];
                      const active = difficulty === diff;
                      return (
                        <button
                          key={diff}
                          type="button"
                          data-testid={`difficulty-${diff}`}
                          title={meta.description}
                          aria-pressed={active}
                          onClick={() => onChangeDifficulty(diff)}
                          className={`px-1.5 py-1 text-[10.5px] font-semibold rounded-md transition-colors cursor-pointer truncate ${
                            active
                              ? 'bg-[#C8A253] text-[#140F1A] shadow-sm'
                              : isLight
                                ? 'text-[#5E526E] hover:text-[#1B1328]'
                                : 'text-[#A99EB2] hover:text-white'
                          }`}
                        >
                          {meta.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className={`text-[10.5px] leading-snug ${isLight ? 'text-[#5F5370]' : 'text-[#A89CB2]'}`}>
                    {AI_DIFFICULTY_META[difficulty].description}
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Número de jugadores">
              {([2, 3, 4, 5, 6] as const).map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => onChangePlayerCount(cnt)}
                  aria-pressed={seats.length === cnt}
                  className={`inline-flex items-center justify-center gap-1 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                    seats.length === cnt
                      ? 'bg-[#C8A253] text-[#141019] border-[#E8BE63]'
                      : isLight
                        ? 'bg-[#FAF6EC] text-[#3B304A] border-[#DFD2B8] hover:border-[#C8A253]'
                        : 'bg-[#120E1A] text-[#C8BEA9] border-white/10 hover:border-[#C8A253]/50'
                  }`}
                >
                  <Users className="w-3 h-3" />
                  {cnt}J
                </button>
              ))}
            </div>

            {/* Step 2: Seat list */}
            <div className="space-y-1.5 pt-1">
              <div className={`text-[11px] flex items-center justify-between ${isLight ? 'text-[#4A3E59]' : 'text-[#A89CB2]'}`}>
                <span>Toca un asiento para elegir su Villano a la derecha</span>
                <span className={`font-semibold ${isLight ? 'text-[#7A4D00]' : 'text-[#C8962E]'}`}>Poder inicial</span>
              </div>

              {seats.map((seat, idx) => {
                const vDef = VILLAINS[seat.villainId];
                const isFocused = idx === safeFocusedIdx;
                const startPower = STARTING_POWER_BY_SEAT[idx] ?? 3;

                return (
                  <div
                    key={idx}
                    onClick={() => setFocusedSeatIdx(idx)}
                    className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                      isFocused
                        ? isLight
                          ? 'bg-[#FFF6E0] border-[#C8962E] shadow-sm'
                          : 'bg-[#261D35] border-[#E8BE63]/80'
                        : isLight
                          ? 'bg-[#FAF7F0] border-[#E5DAC4] hover:border-[#C8A253]'
                          : 'bg-[#120E1A]/85 border-white/10 hover:border-[#C8A253]/40'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <SeatMoverAvatar
                        key={`${idx}-${seat.villainId}`}
                        villainId={vDef.id}
                        name={vDef.name}
                        accent={vDef.theme.accent}
                        moverUrl={ASSETS.movers[vDef.id]}
                      />
                      <div className="min-w-0">
                        <div className={`flex items-center gap-1.5 text-[10px] ${isLight ? 'text-[#635675]' : 'text-[#A89CB2]'}`}>
                          <span className={`font-bold ${isLight ? 'text-[#241833]' : 'text-[#E6D4AC]'}`}>
                            J{idx + 1}
                          </span>
                          <span>·</span>
                          <span className="tabular-nums">{startPower} Poder</span>
                        </div>
                        <div className={`text-xs font-display font-bold truncate ${isLight ? 'text-[#1D1528]' : 'text-[#FAF3E3]'}`}>
                          {vDef.name}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!seat.isAi && humanCount <= 1) return;
                        onUpdateSeat(idx, { isAi: !seat.isAi });
                      }}
                      disabled={!seat.isAi && humanCount <= 1}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-semibold border transition-colors shrink-0 ${
                        seat.isAi
                          ? isLight
                            ? 'bg-violet-50 border-violet-300 text-violet-800 cursor-pointer'
                            : 'bg-[#251E34] border-[#A78BFA]/40 text-[#DDD6FE] cursor-pointer'
                          : isLight
                            ? 'bg-amber-50 border-amber-400 text-amber-900 cursor-pointer'
                            : 'bg-[#2B2214] border-[#E8BE63]/55 text-[#FCE4A6] cursor-pointer'
                      } disabled:opacity-60 disabled:cursor-default`}
                    >
                      {seat.isAi ? <Bot className="w-3 h-3" /> : <User className="w-3 h-3" />}
                      {seat.isAi ? 'IA' : 'Humano'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Villain Objective Spotlight */}
          <div
            className={`rounded-xl border p-3.5 space-y-1.5 ${
              isLight
                ? 'bg-[#FCF8F0]/92 backdrop-blur-md border-[#C8AE7D]/70 shadow-[0_8px_24px_rgba(64,44,16,0.09)]'
                : 'bg-[#181322]/92 border-[#C8A253]/28'
            }`}
          >
            <div className="flex items-center gap-2">
              <Sparkles className={`w-4 h-4 shrink-0 ${isLight ? 'text-[#875307]' : 'text-[#C8962E]'}`} />
              <span className={`font-display text-xs font-bold ${isLight ? 'text-[#875307]' : 'text-[#C8962E]'}`}>
                Objetivo de {focusedDef.name} (J{safeFocusedIdx + 1})
              </span>
            </div>
            <p className={`text-xs leading-relaxed ${isLight ? 'text-[#2D233B]' : 'text-[#DDD3C0]'}`}>
              {focusedDef.objectiveDetail}
            </p>
            {VILLAIN_WIKI_STRATEGIES[focusedDef.id]?.summaryEs && (
              <div
                className={`mt-1.5 pt-1.5 border-t text-[11px] leading-snug ${
                  isLight ? 'border-[#DFCFAF] text-[#3F324F]' : 'border-white/10 text-[#BFB3CB]'
                }`}
              >
                <span className={`font-semibold ${isLight ? 'text-[#875307]' : 'text-[#C8962E]'}`}>
                  Estrategia Wiki:{' '}
                </span>
                {VILLAIN_WIKI_STRATEGIES[focusedDef.id].summaryEs}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Searchable 29-Villain Gallery */}
        <div
          className={`lg:col-span-7 xl:col-span-8 rounded-xl border p-3.5 flex flex-col gap-3 ${
            isLight
              ? 'bg-[#FCF8F0]/90 backdrop-blur-md border-[#C8AE7D]/70 shadow-[0_10px_28px_rgba(64,44,16,0.10)]'
              : 'bg-[#181322]/85 border-[#C8A253]/25'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className={`font-display text-sm font-bold uppercase tracking-wider ${isLight ? 'text-[#7A4D00]' : 'text-[#C8962E]'}`}>
                2. Elige tu Villano para J{safeFocusedIdx + 1}
              </h2>
              <p className={`text-[11px] ${isLight ? 'text-[#4E425E]' : 'text-[#A99EB2]'}`}>
                {VILLAIN_LIST.length} Reinos asimétricos con sus cartas oficiales
              </p>
            </div>
            <div className="relative w-full sm:w-56">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9E92A8]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar villano..."
                className={`w-full pl-8 pr-3 py-1.5 rounded-lg text-xs border focus:outline-none ${
                  isLight
                    ? 'bg-[#FAF6EC] border-[#D8C7A4] focus:border-[#C8962E] text-[#1D1528]'
                    : 'bg-[#110D19] border-white/15 focus:border-[#F5CE6B] text-[#FAF3E3]'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6 gap-2 max-h-[64vh] overflow-y-auto villain-scroll pr-1">
            {filteredVillains.map((v) => {
              const assignedSeatIdx = seats.findIndex((s) => s.villainId === v.id);
              const isFocusedPick = assignedSeatIdx === safeFocusedIdx;
              const isTakenByOther = assignedSeatIdx >= 0 && !isFocusedPick;

              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onUpdateSeat(safeFocusedIdx, { villainId: v.id })}
                  className={`group relative rounded-lg overflow-hidden border-2 transition-colors cursor-pointer text-left flex flex-col ${
                    isFocusedPick
                      ? 'border-[#F5CE6B] ring-2 ring-inset ring-[#F5CE6B]/65 shadow-lg'
                      : isTakenByOther
                        ? 'border-[#6EE7B7]/65 opacity-90'
                        : isLight
                          ? 'border-[#E0D4BC] hover:border-[#8A5A00]'
                          : 'border-white/12 hover:border-[#C8A253]/75'
                  }`}
                >
                  <div className="relative w-full aspect-square bg-[#120D1A] overflow-hidden">
                    {!imgErrors[v.id] && v.portraitUrl ? (
                      <img
                        src={v.portraitUrl}
                        alt={v.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setImgErrors((prev) => ({ ...prev, [v.id]: true }))}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-200"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <VillainPawn villainId={v.id} accent={v.theme.accent} className="w-8 h-10" />
                      </div>
                    )}
                    {assignedSeatIdx >= 0 && (
                      <span
                        className={`absolute bottom-1 right-1 px-1 py-px rounded font-display text-[8.5px] font-extrabold shadow ${
                          isFocusedPick
                            ? 'bg-[#F5CE6B] text-[#150F1B]'
                            : 'bg-[#150F1B]/92 text-[#6EE7B7] border border-[#6EE7B7]/60'
                        }`}
                      >
                        J{assignedSeatIdx + 1}
                      </span>
                    )}
                  </div>
                  <div
                    className={`px-1 py-1 text-center min-h-[28px] flex items-center justify-center ${
                      isLight ? 'bg-[#FAF6EC]' : 'bg-[#161120]'
                    }`}
                  >
                    <div
                      className={`font-display text-[10px] font-bold leading-tight line-clamp-2 ${
                        isLight ? 'text-[#1D1528]' : 'text-[#FAF2E1]'
                      }`}
                    >
                      {v.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
