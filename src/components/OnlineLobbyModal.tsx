import { useEffect, useState } from 'react';
import { Bot, Check, Copy, Globe, Link2, Loader2, Play, User, Users, Wifi, X } from 'lucide-react';
import {
  getInviteUrl,
  normalizeRoomCode,
  type OnlineLobbySnapshot,
} from '../game/multiplayer';
import { AI_DIFFICULTY_META, AI_DIFFICULTY_ORDER } from '../game/aiStrategies';
import type { AiDifficulty, VillainId } from '../game/types';
import { ASSETS, VILLAIN_LIST, VILLAINS } from '../game/villains';

interface OnlineLobbyModalProps {
  initialRoomCode?: string;
  lobby: OnlineLobbySnapshot | null;
  onCreateRoom: (
    hostName: string,
    seatCount: 2 | 3 | 4 | 5 | 6,
    difficulty: AiDifficulty,
    hostVillain: VillainId
  ) => void;
  onJoinRoom: (roomCode: string, playerName: string) => void;
  onPickVillain: (seatIndex: number, villainId: VillainId) => void;
  onChangeSeatCount: (count: 2 | 3 | 4 | 5 | 6) => void;
  onChangeDifficulty: (d: AiDifficulty) => void;
  onStartOnlineGame: () => void;
  onLeaveRoom: () => void;
  onClose: () => void;
}

export function OnlineLobbyModal({
  initialRoomCode = '',
  lobby,
  onCreateRoom,
  onJoinRoom,
  onPickVillain,
  onChangeSeatCount,
  onChangeDifficulty,
  onStartOnlineGame,
  onLeaveRoom,
  onClose,
}: OnlineLobbyModalProps) {
  const normalizedInitial = normalizeRoomCode(initialRoomCode);
  const [tab, setTab] = useState<'create' | 'join'>(normalizedInitial ? 'join' : 'create');
  const [playerName, setPlayerName] = useState('');
  const [roomInput, setRoomInput] = useState(normalizedInitial);
  const [seatCount, setSeatCount] = useState<2 | 3 | 4 | 5 | 6>(2);
  const [difficulty, setDifficulty] = useState<AiDifficulty>('normal');
  const [hostVillain, setHostVillain] = useState<VillainId>('prince_john');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (normalizedInitial) {
      setTab('join');
      setRoomInput(normalizedInitial);
    }
  }, [normalizedInitial]);

  const handleCopyCode = async () => {
    if (!lobby?.roomCode) return;
    try {
      await navigator.clipboard.writeText(lobby.roomCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyLink = async () => {
    if (!lobby?.roomCode) return;
    try {
      await navigator.clipboard.writeText(getInviteUrl(lobby.roomCode));
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const isInRoom = Boolean(lobby && (lobby.status === 'lobby' || lobby.status === 'connecting'));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Multijugador Online"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 light:bg-[#23192D]/50 backdrop-blur-sm p-4"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto villain-scroll rounded-2xl border border-[#C8A253]/50 light:border-[#B89047]/60 bg-[#181222] light:bg-[#FCF8F0] text-[#F5EFE2] light:text-[#22182C] shadow-2xl p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 light:border-[#B89047]/30 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#271E36] light:bg-[#F3E8CE] border border-[#C8A253]/50 light:border-[#B89047]/55 flex items-center justify-center text-[#F5CE6B] light:text-[#875307]">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#FAF2E1] light:text-[#22182C]">
                Multijugador Online (2–6 Jugadores)
              </h2>
              <p className="text-[11px] text-[#BFB3CB] light:text-[#5B4C6A]">
                Juega en tiempo real desde distintos dispositivos vía WebRTC P2P
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (isInRoom) onLeaveRoom();
              onClose();
            }}
            aria-label="Cerrar"
            className="p-1.5 rounded-lg bg-white/5 light:bg-[#EFE6D4] hover:bg-white/15 light:hover:bg-[#E5D6B8] text-[#D5C9DF] light:text-[#443554] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Error banner */}
        {lobby?.status === 'error' && lobby.errorMessage && (
          <div
            data-testid="online-error-banner"
            className="rounded-xl border border-rose-400/50 light:border-rose-600/45 bg-rose-950/50 light:bg-rose-50 px-3.5 py-2.5 text-xs text-rose-200 light:text-rose-900 flex items-center justify-between gap-3"
          >
            <span className="leading-relaxed">{lobby.errorMessage}</span>
            <button
              type="button"
              data-testid="online-retry-btn"
              onClick={() => {
                if (lobby.role === 'guest') {
                  const targetCode = normalizeRoomCode(lobby.roomCode || roomInput);
                  if (targetCode.length >= 4) {
                    setTab('join');
                    setRoomInput(targetCode);
                    onJoinRoom(targetCode, playerName || 'Invitado');
                    return;
                  }
                }
                onLeaveRoom();
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-500/35 light:bg-rose-600 hover:bg-rose-500/55 light:hover:bg-rose-700 text-white font-semibold cursor-pointer shrink-0"
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Active Room Lobby View */}
        {isInRoom && lobby ? (
          <div className="space-y-4">
            {/* Room Code & Share Bar */}
            <div className="rounded-xl border border-[#F5CE6B]/45 light:border-[#B89047]/55 bg-[#221933] light:bg-[#F3EBDC] p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-[#C8B9D6] light:text-[#5B4C6A] flex items-center gap-1.5">
                  <Wifi className="w-3 h-3 text-emerald-400 light:text-emerald-700" />
                  {lobby.status === 'connecting'
                    ? (lobby.statusMessage || 'Conectando a la red P2P...')
                    : lobby.role === 'host'
                      ? 'Sala abierta — Comparte este código'
                      : 'Conectado a la sala'}
                </div>
                <div
                  data-testid="online-room-code"
                  className="font-mono text-2xl font-extrabold tracking-[0.22em] text-[#F5CE6B] light:text-[#7A4D08] mt-0.5"
                >
                  {lobby.roomCode}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 light:bg-[#FCF8F0] hover:bg-white/20 light:hover:bg-[#EFE5D1] light:border light:border-[#B89047]/40 text-xs font-semibold text-[#FAF2E1] light:text-[#22182C] cursor-pointer"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400 light:text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedCode ? 'Copiado' : 'Copiar código'}
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C8A253]/25 light:bg-[#EBDAB2] hover:bg-[#C8A253]/40 light:hover:bg-[#E2CC97] border border-[#C8A253]/50 light:border-[#B89047]/60 text-xs font-semibold text-[#FCE4A6] light:text-[#6E4406] cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400 light:text-emerald-700" /> : <Link2 className="w-3.5 h-3.5" />}
                  {copiedLink ? 'Enlace copiado' : 'Copiar enlace'}
                </button>
              </div>
            </div>

            {/* Host Controls: Seat Count & AI Difficulty */}
            {lobby.role === 'host' && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center p-1 rounded-lg bg-[#140F1C] light:bg-[#EFE6D4] border border-white/10 light:border-[#B89047]/35">
                  {([2, 3, 4, 5, 6] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => onChangeSeatCount(cnt)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                        lobby.seats.length === cnt
                          ? 'bg-[#C8A253] text-[#140F1A]'
                          : 'text-[#C8BEA9] light:text-[#443554] hover:text-white light:hover:text-[#22182C]'
                      }`}
                    >
                      <Users className="w-3 h-3" />
                      {cnt}J
                    </button>
                  ))}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#D8C59B] light:text-[#5B4C6A]">
                    Dificultad de la IA
                  </span>
                  <div className="inline-flex items-center p-1 rounded-lg bg-[#140F1C] light:bg-[#EFE6D4] border border-white/10 light:border-[#B89047]/35">
                    {AI_DIFFICULTY_ORDER.map((diff) => {
                      const meta = AI_DIFFICULTY_META[diff];
                      return (
                        <button
                          key={diff}
                          type="button"
                          title={meta.description}
                          onClick={() => onChangeDifficulty(diff)}
                          className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                            lobby.difficulty === diff
                              ? 'bg-[#C8A253] text-[#140F1A]'
                              : 'text-[#A99EB2] light:text-[#443554] hover:text-white light:hover:text-[#22182C]'
                          }`}
                        >
                          {meta.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Live Seats List */}
            <div className="space-y-2">
              {lobby.seats.map((seat) => {
                const vDef = VILLAINS[seat.villainId];
                const isMine = seat.seatIndex === lobby.mySeatIndex;
                const canEditVillain =
                  isMine || (lobby.role === 'host' && seat.isAi);
                return (
                  <div
                    key={seat.seatIndex}
                    className={`flex items-center justify-between gap-3 px-3 py-2 rounded-xl border ${
                      isMine
                        ? 'bg-[#281E38] light:bg-[#F7EDD7] border-[#F5CE6B]/70 light:border-[#B89047]'
                        : 'bg-[#140F1C] light:bg-[#F3EBDC] border-white/10 light:border-[#B89047]/30'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={ASSETS.portraits[seat.villainId]}
                        alt={vDef.name}
                        className="w-9 h-9 rounded-lg object-cover border border-[#C8A253]/50 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#FAF2E1] light:text-[#22182C]">
                          <span>J{seat.seatIndex + 1}: {seat.playerName}</span>
                          {seat.isHost && (
                            <span className="px-1.5 py-px rounded bg-[#C8A253]/25 light:bg-[#EBDAB2] text-[#F5CE6B] light:text-[#7A4D08] text-[9.5px] uppercase">
                              Host
                            </span>
                          )}
                          {isMine && (
                            <span className="px-1.5 py-px rounded bg-emerald-500/20 light:bg-emerald-100 text-emerald-300 light:text-emerald-800 text-[9.5px] uppercase">
                              Tú
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#BFB3CB] light:text-[#5B4C6A] flex items-center gap-1">
                          {seat.isAi ? (
                            <>
                              <Bot className="w-3 h-3 text-[#A78BFA] light:text-[#6D28D9]" />
                              <span>Asiento IA (se ocupa si se une alguien)</span>
                            </>
                          ) : (
                            <>
                              <User className="w-3 h-3 text-emerald-400 light:text-emerald-700" />
                              <span>Conectado</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {canEditVillain ? (
                      <select
                        aria-label={`Villano de ${seat.playerName}`}
                        value={seat.villainId}
                        onChange={(e) =>
                          onPickVillain(seat.seatIndex, e.target.value as VillainId)
                        }
                        className="bg-[#1F172C] light:bg-[#FCF8F0] border border-[#C8A253]/45 light:border-[#B89047]/55 rounded-lg px-2.5 py-1.5 text-xs font-display font-bold text-[#FAF2E1] light:text-[#22182C] cursor-pointer"
                      >
                        {VILLAIN_LIST.map((v) => (
                          <option key={v.id} value={v.id} className="bg-[#181222] light:bg-[#FCF8F0] light:text-[#22182C]">
                            {v.name}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="font-display text-xs font-bold text-[#F5CE6B] light:text-[#7A4D08]">
                        {vDef.name}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer actions */}
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 light:border-[#B89047]/30">
              <button
                type="button"
                onClick={onLeaveRoom}
                className="px-4 py-2 rounded-lg bg-white/10 light:bg-[#EFE5D1] hover:bg-white/20 light:hover:bg-[#E7D8BA] light:border light:border-[#B89047]/40 text-xs font-semibold text-[#E5DAEE] light:text-[#2D203B] cursor-pointer"
              >
                Salir de la sala
              </button>
              {lobby.role === 'host' ? (
                <button
                  type="button"
                  disabled={lobby.status !== 'lobby'}
                  onClick={onStartOnlineGame}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E8BA4C] hover:bg-[#F7D37A] disabled:opacity-50 text-[#140F1A] font-display text-xs font-extrabold uppercase tracking-wider cursor-pointer shadow-lg"
                >
                  {lobby.status === 'connecting' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                  Iniciar Partida Online
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 text-xs text-[#D5C9DF] light:text-[#443554]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#F5CE6B] light:text-[#875307]" />
                  Esperando a que el anfitrión inicie la partida...
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Create / Join Tabs */
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#120D1A] light:bg-[#EFE6D4] border border-white/10 light:border-[#B89047]/35">
              <button
                type="button"
                onClick={() => setTab('create')}
                className={`py-2 rounded-lg font-display text-xs font-bold uppercase tracking-wider cursor-pointer transition ${
                  tab === 'create'
                    ? 'bg-[#C8A253] text-[#140F1A] shadow-xs'
                    : 'text-[#C8BEA9] light:text-[#4E3F5E] hover:text-white light:hover:text-[#22182C]'
                }`}
              >
                Crear Sala
              </button>
              <button
                type="button"
                onClick={() => setTab('join')}
                className={`py-2 rounded-lg font-display text-xs font-bold uppercase tracking-wider cursor-pointer transition ${
                  tab === 'join'
                    ? 'bg-[#C8A253] text-[#140F1A] shadow-xs'
                    : 'text-[#C8BEA9] light:text-[#4E3F5E] hover:text-white light:hover:text-[#22182C]'
                }`}
              >
                Unirse con Código
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#DED2E8] light:text-[#3A2B4C] mb-1">
                  Tu nombre en la mesa
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Ej. Jorge"
                  maxLength={24}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#120D1A] light:bg-[#FAF5EA] border border-white/15 light:border-[#C8AE7D] focus:border-[#F5CE6B] light:focus:border-[#9A6818] focus:outline-none text-sm text-white light:text-[#22182C] light:placeholder:text-[#847493]"
                />
              </div>

              {tab === 'create' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#DED2E8] light:text-[#3A2B4C] mb-1">
                        Tu Villano inicial
                      </label>
                      <select
                        value={hostVillain}
                        onChange={(e) => setHostVillain(e.target.value as VillainId)}
                        className="w-full px-3 py-2 rounded-lg bg-[#120D1A] light:bg-[#FAF5EA] border border-white/15 light:border-[#C8AE7D] text-sm text-white light:text-[#22182C] cursor-pointer"
                      >
                        {VILLAIN_LIST.map((v) => (
                          <option key={v.id} value={v.id} className="bg-[#181222] light:bg-[#FCF8F0] light:text-[#22182C]">
                            {v.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#DED2E8] light:text-[#3A2B4C] mb-1">
                        Número de jugadores (2–6)
                      </label>
                      <div className="grid grid-cols-5 gap-1">
                        {([2, 3, 4, 5, 6] as const).map((cnt) => (
                          <button
                            key={cnt}
                            type="button"
                            onClick={() => setSeatCount(cnt)}
                            className={`py-2 rounded-lg text-xs font-bold cursor-pointer border ${
                              seatCount === cnt
                                ? 'bg-[#C8A253] text-[#140F1A] border-[#F5CE6B] light:border-[#9A6818]'
                                : 'bg-[#120D1A] light:bg-[#F3EBDC] text-[#C8BEA9] light:text-[#443554] border-white/10 light:border-[#C8AE7D]/70 hover:border-white/30 light:hover:border-[#9A6818]'
                            }`}
                          >
                            {cnt}J
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-end justify-between gap-2 pt-2">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-[#DED2E8] light:text-[#3A2B4C]">
                        Dificultad de la IA
                      </span>
                      <div className="inline-flex items-center p-1 rounded-lg bg-[#120D1A] light:bg-[#EFE6D4] border border-white/10 light:border-[#B89047]/35">
                        {AI_DIFFICULTY_ORDER.map((diff) => {
                          const meta = AI_DIFFICULTY_META[diff];
                          return (
                            <button
                              key={diff}
                              type="button"
                              data-testid={`online-difficulty-${diff}`}
                              title={meta.description}
                              onClick={() => setDifficulty(diff)}
                              className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                                difficulty === diff
                                  ? 'bg-[#C8A253] text-[#140F1A]'
                                  : 'text-[#A99EB2] light:text-[#443554] hover:text-white light:hover:text-[#22182C]'
                              }`}
                            >
                              {meta.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <button
                      type="button"
                      data-testid="online-create-submit"
                      onClick={() =>
                        onCreateRoom(playerName || 'Anfitrión', seatCount, difficulty, hostVillain)
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E8BA4C] hover:bg-[#F7D37A] text-[#140F1A] font-display text-xs font-extrabold uppercase tracking-wider cursor-pointer shadow-lg"
                    >
                      <Globe className="w-4 h-4" />
                      Crear Sala Online
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#DED2E8] light:text-[#3A2B4C] mb-1">
                      Código de sala (6 caracteres)
                    </label>
                    <input
                      type="text"
                      data-testid="online-room-code-input"
                      value={roomInput}
                      onChange={(e) => setRoomInput(normalizeRoomCode(e.target.value))}
                      placeholder="Ej. K7M9P2"
                      maxLength={64}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#120D1A] light:bg-[#FAF5EA] border border-white/15 light:border-[#C8AE7D] focus:border-[#F5CE6B] light:focus:border-[#9A6818] focus:outline-none font-mono text-lg tracking-[0.25em] uppercase text-[#F5CE6B] light:text-[#7A4D08] light:placeholder:text-[#9A8AA8]"
                    />
                  </div>
                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      data-testid="online-join-submit"
                      disabled={roomInput.length < 4}
                      onClick={() => onJoinRoom(roomInput, playerName || 'Invitado')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E8BA4C] hover:bg-[#F7D37A] disabled:opacity-45 text-[#140F1A] font-display text-xs font-extrabold uppercase tracking-wider cursor-pointer shadow-lg"
                    >
                      <Wifi className="w-4 h-4" />
                      Unirse a la Sala
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
