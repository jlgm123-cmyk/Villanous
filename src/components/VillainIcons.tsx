import type { ActionType, VillainId } from '../game/types';

export function VillainousTitleEmblem({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 112"
      className={className}
      role="img"
      aria-label="Villainous"
      fill="none"
    >
      <defs>
        <linearGradient id="goldLeaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5DC9B" />
          <stop offset="50%" stopColor="#D4A64A" />
          <stop offset="100%" stopColor="#946B22" />
        </linearGradient>
        <filter id="embossShadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#070509" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* Ornate gothic crest crown above lettering */}
      <g opacity="0.95" transform="translate(200, 2)">
        <path
          d="M30 2 L38 14 L52 8 L46 22 L14 22 L8 8 L22 14 Z"
          fill="url(#goldLeaf)"
          stroke="#2A1D0A"
          strokeWidth="1.2"
        />
        <circle cx="30" cy="14" r="2.2" fill="#17121E" />
      </g>

      {/* Decorative hairline rules flanking crest */}
      <path d="M22 18 H184" stroke="url(#goldLeaf)" strokeWidth="1" strokeOpacity="0.55" />
      <path d="M276 18 H438" stroke="url(#goldLeaf)" strokeWidth="1" strokeOpacity="0.55" />
      <polygon points="18,18 22,14 26,18 22,22" fill="#D4A64A" opacity="0.8" />
      <polygon points="434,18 438,14 442,18 438,22" fill="#D4A64A" opacity="0.8" />

      {/* Main Display Wordmark */}
      <text
        x="230"
        y="76"
        textAnchor="middle"
        fill="url(#goldLeaf)"
        filter="url(#embossShadow)"
        style={{
          fontFamily: 'Cinzel, Georgia, serif',
          fontSize: '54px',
          fontWeight: 700,
          letterSpacing: '0.12em',
        }}
      >
        VILLAINOUS
      </text>

      {/* Subtle ornate bottom filigree */}
      <path d="M74 96 H204" stroke="#C8A253" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M256 96 H386" stroke="#C8A253" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M214 96 L230 89 L246 96 L230 103 Z" fill="#C8A253" fillOpacity="0.85" />
    </svg>
  );
}

export function ActionIcon({
  type,
  amount,
  className = 'w-5 h-5',
}: {
  type: ActionType;
  amount?: number;
  className?: string;
}) {
  switch (type) {
    case 'gain_power':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon
            points="12,2 21,7 21,17 12,22 3,17 3,7"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="currentColor"
            style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'Cinzel, serif' }}
          >
            +{amount ?? 1}
          </text>
        </svg>
      );
    case 'play_card':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="5"
            y="3"
            width="14"
            height="18"
            rx="2"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M12 8 L15 12 L12 16 L9 12 Z" fill="currentColor" />
        </svg>
      );
    case 'activate':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2 L15 9 L22 12 L15 15 L12 22 L9 15 L2 12 L9 9 Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'fate':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M12 3 A9 9 0 0 0 12 21 Z" fill="currentColor" fillOpacity="0.65" />
          <circle cx="12" cy="12" r="2.6" fill="#17121E" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'move_item_ally':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 12 H20 M15 7 L20 12 L15 17 M9 7 L4 12 L9 17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'move_hero':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3 L19 6 V11 C19 15.5 16 19.2 12 21 C8 19.2 5 15.5 5 11 V6 L12 3 Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8.5 12 H15.5 M13 9.5 L15.5 12 L13 14.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vanquish':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M5 19 L18 6 M14 5 L19 5 L19 10 M5 5 L19 19 M10 19 L5 19 L5 14"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'discard':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="12"
            height="16"
            rx="1.8"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path
            d="M15 9 L21 15 M21 9 L15 15"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'brew_poison':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M9 3 H15 M10 3 V8 L5.5 16.5 C4.8 17.8 5.7 19.5 7.2 19.5 H16.8 C18.3 19.5 19.2 17.8 18.5 16.5 L14 8 V3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path
            d="M7.5 15.5 H16.5 L17.3 17.2 C17.6 17.8 17.1 18.5 16.4 18.5 H7.6 C6.9 18.5 6.4 17.8 6.7 17.2 Z"
            fill="currentColor"
            fillOpacity="0.72"
          />
          <circle cx="11" cy="13" r="1.1" fill="currentColor" />
          <circle cx="13.5" cy="11.2" r="0.9" fill="currentColor" />
        </svg>
      );
  }
}

export function PowerCauldronIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <polygon
        points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7"
        fill="#D49B27"
        fillOpacity="0.22"
        stroke="#E8BE63"
        strokeWidth="1.7"
      />
      <polygon points="12,5.5 17.5,8.7 17.5,15.3 12,18.5 6.5,15.3 6.5,8.7" fill="#D49B27" />
      <polygon points="12,5.5 17.5,8.7 12,12 6.5,8.7" fill="#F6D88C" fillOpacity="0.65" />
    </svg>
  );
}

/**
 * Sculpted tabletop resin-style Villain Mover Pawn silhouette matching each villain
 */
export function VillainPawn({
  villainId,
  accent,
  className = 'w-9 h-12',
}: {
  villainId: VillainId;
  accent: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 54" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={`pawn_${villainId}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.9" />
          <stop offset="35%" stopColor={accent} />
          <stop offset="100%" stopColor="#140D1B" />
        </linearGradient>
      </defs>
      {/* Sculpted pedestal base */}
      <ellipse cx="20" cy="49" rx="14" ry="3.5" fill="#09070C" fillOpacity="0.65" />
      <path
        d="M9 47 C9 43 13 40 15 36 L14 23 H26 L25 36 C27 40 31 43 31 47 Z"
        fill={`url(#pawn_${villainId})`}
        stroke="#F2D79B"
        strokeWidth="1.2"
      />
      {villainId === 'prince_john' && (
        <path
          d="M11 23 L8 10 L15 15 L20 6 L25 15 L32 10 L29 23 Z"
          fill={`url(#pawn_${villainId})`}
          stroke="#F2D79B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
      {villainId === 'maleficent' && (
        <path
          d="M14 23 C11 16 7 11 12 4 C13 9 16 12 20 13 C24 12 27 9 28 4 C33 11 29 16 26 23 Z"
          fill={`url(#pawn_${villainId})`}
          stroke="#9AF0C7"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
      {villainId === 'captain_hook' && (
        <path
          d="M15 23 V14 C15 8 19 4 24 4 C29 4 31 8 28 12 C26 14 23 13 24 10 C25 8 21 8 20 11 V23 Z"
          fill={`url(#pawn_${villainId})`}
          stroke="#F7B1B5"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
      {villainId === 'queen_of_hearts' && (
        <path
          d="M20 24 C14 19 9 15 9 10 C9 6.5 12 4.5 15 4.5 C17.5 4.5 19.2 6 20 7.8 C20.8 6 22.5 4.5 25 4.5 C28 4.5 31 6.5 31 10 C31 15 26 19 20 24 Z"
          fill={`url(#pawn_${villainId})`}
          stroke="#F7B3C0"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
      {villainId === 'jafar' && (
        <path
          d="M12 23 C9 18 8 12 11 8 C13 11 15 12 17 12 C17 7 18.5 4 20 3 C21.5 4 23 7 23 12 C25 12 27 11 29 8 C32 12 31 18 28 23 Z"
          fill={`url(#pawn_${villainId})`}
          stroke="#F5CB76"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
      {villainId === 'ursula' && (
        <path
          d="M13 23 C10 19 8 15 10 11 C12 13 14 14 16 13 C15 9 17 5 20 3 C23 5 25 9 24 13 C26 14 28 13 30 11 C32 15 30 19 27 23 Z"
          fill={`url(#pawn_${villainId})`}
          stroke="#E8B8FF"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
      {villainId === 'hades' && (
        <path
          d="M13 23 C11 17 12 12 15 9 C15 12 16 13 17 12 C16 7 18 4 21 2 C21 6 22 8 24 7 C26 10 28 15 27 23 Z"
          fill={`url(#pawn_${villainId})`}
          stroke="#7DD3FC"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
      {villainId === 'evil_queen' && (
        <path
          d="M11 23 L9 10 L14 14 L17 6 L20 12 L23 6 L26 14 L31 10 L29 23 Z"
          fill={`url(#pawn_${villainId})`}
          stroke="#A3E635"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
      {villainId === 'dr_facilier' && (
        <g>
          <path
            d="M10 23 H30 L28 20 H12 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#F0ABFC"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M13 20 L11 6 H29 L27 20 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#F0ABFC"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M27 9 C31 5 34 4 36 6 C33 8 31 10 28 12"
            stroke="#F0ABFC"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="20" cy="13" r="2.2" fill="#F0ABFC" fillOpacity="0.85" />
        </g>
      )}
      {villainId === 'ratigan' && (
        <g>
          <path
            d="M9 23 H31 L29 20 H11 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#F0CF7A"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 20 L11 7 C11 5.5 14 4.5 20 4.5 C26 4.5 29 5.5 29 7 L27.5 20 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#F0CF7A"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <rect x="12" y="16" width="16" height="3.2" fill="#991B1B" stroke="#F0CF7A" strokeWidth="0.8" />
          <circle cx="20" cy="11" r="2.3" fill="none" stroke="#F0CF7A" strokeWidth="1.2" />
        </g>
      )}
      {villainId === 'scar' && (
        <g>
          {/* Dramatic sweeping lion mane silhouette */}
          <path
            d="M11 24 C8 19 8 12 13 7 C15 5 18 4 21 4 C26 4 30 8 31 14 C32 18 30 22 27 24 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#F59E42"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Angular ear & brow ridge */}
          <path
            d="M14 9 L12 4 L17 6 M23 6 L27 4 L26 9"
            fill={`url(#pawn_${villainId})`}
            stroke="#F59E42"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {/* Scar mark across eye */}
          <path
            d="M16 11 L18.5 17"
            stroke="#FCE293"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      )}
      {villainId === 'yzma' && (
        <g>
          {/* Yzma's iconic curved chalice / feathered headdress pawn */}
          <path
            d="M13 24 L27 24 L23 20 L21 12 L25 9 L29 11 L26 6 L21 7 C22 4 24 3 26 4 C23 1 18 2 16 6 L11 6 L9 10 L14 9 L19 12 L17 20 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#E5B9FF"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="14" r="1.8" fill="#FCE293" opacity="0.85" />
        </g>
      )}
      {villainId === 'cruella' && (
        <g>
          {/* Cruella's iconic split black-and-white fur collar & silhouette */}
          <path
            d="M20 4 C14 4 11 9 12 15 L14 23 H20 Z"
            fill="#1F1F24"
            stroke="#F2D79B"
            strokeWidth="1.1"
          />
          <path
            d="M20 4 C26 4 29 9 28 15 L26 23 H20 Z"
            fill="#F4EFE6"
            stroke="#F2D79B"
            strokeWidth="1.1"
          />
          <path
            d="M13 23 C9 19 8 15 11 13 L20 20 L29 13 C32 15 31 19 27 23 Z"
            fill="#991B1B"
            stroke="#FCA5A5"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>
      )}
      {villainId === 'mother_gothel' && (
        <g>
          {/* Mother Gothel's hooded velvet cloak & golden sundrop spire silhouette */}
          <path
            d="M12 24 C10 16 12 7 20 3 C28 7 30 16 28 24 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#F5CE6B"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M16 24 C15 18 16 11 20 9 C24 11 25 18 24 24"
            fill="#3B0B1B"
            stroke="#F5CE6B"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="15" r="2.1" fill="#EAB308" />
        </g>
      )}
      {villainId === 'pete' && (
        <g>
          {/* Pete's hefty steamboat bowler/cap & feline ears silhouette */}
          <ellipse cx="20" cy="18" rx="8" ry="7" fill={`url(#pawn_${villainId})`} stroke="#E5E7EB" strokeWidth="1.2" />
          <path d="M13 14 L11 7 L17 11 Z" fill={`url(#pawn_${villainId})`} stroke="#E5E7EB" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M27 14 L29 7 L23 11 Z" fill={`url(#pawn_${villainId})`} stroke="#E5E7EB" strokeWidth="1.1" strokeLinejoin="round" />
          <ellipse cx="20" cy="9" rx="6" ry="2.2" fill="#374151" stroke="#E5E7EB" strokeWidth="1" />
          <path d="M16 9 C16 6 18 4 20 4 C22 4 24 6 24 9" fill="#1F2937" stroke="#E5E7EB" strokeWidth="1" />
        </g>
      )}
      {villainId === 'madam_mim' && (
        <g>
          {/* Madam Mim's wild lavender shock of hair & bell-shaped witch gown */}
          <ellipse cx="20" cy="15" rx="9" ry="8" fill={`url(#pawn_${villainId})`} stroke="#F5D0FE" strokeWidth="1.2" />
          <path
            d="M12 12 L10 5 L16 9 L19 3 L22 9 L28 5 L27 12"
            fill={`url(#pawn_${villainId})`}
            stroke="#F5D0FE"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="16" r="1.4" fill="#A3E635" />
          <circle cx="22.5" cy="16" r="1.4" fill="#A3E635" />
        </g>
      )}
      {villainId === 'gaston' && (
        <g>
          {/* Gaston's broad hunter tunic collar & quiver silhouette */}
          <path
            d="M11 23 L9 10 L16 7 L20 12 L24 7 L31 10 L29 23 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#F5CE6B"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M25 8 L29 3 L32 6 L28 11"
            fill="#92400E"
            stroke="#F5CE6B"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <rect x="13" y="18" width="14" height="3" fill="#451A03" stroke="#F5CE6B" strokeWidth="0.9" />
        </g>
      )}
      {villainId === 'horned_king' && (
        <g>
          {/* Horned King's hooded skull & antler horns over the Black Cauldron */}
          <path
            d="M13 10 L9 3 L14 6 L16 9 M27 10 L31 3 L26 6 L24 9"
            fill="none"
            stroke="#D9F99D"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 21 C12 13 14 7 20 6 C26 7 28 13 27 21 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#D9F99D"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="14" r="1.4" fill="#EF4444" />
          <circle cx="22.5" cy="14" r="1.4" fill="#EF4444" />
          <ellipse cx="20" cy="22" rx="7" ry="2.2" fill="#1F2937" stroke="#A3E635" strokeWidth="1" />
        </g>
      )}
      {villainId === 'lady_tremaine' && (
        <g>
          {/* Lady Tremaine's heart-shaped glass finial & pedestal */}
          <path
            d="M20 22 C13 18 11 11 14 7 C16 4.5 19 6 20 8 C21 6 24 4.5 26 7 C29 11 27 18 20 22 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#E6C87F"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <rect x="15" y="21.5" width="10" height="2.4" rx="1" fill="#3B4256" stroke="#E6C87F" strokeWidth="0.9" />
        </g>
      )}
      {villainId === 'lotso' && (
        <g>
          {/* Lotso's bear ears & snout silhouette */}
          <circle cx="13" cy="9" r="4" fill={`url(#pawn_${villainId})`} stroke="#F8BBD0" strokeWidth="1.2" />
          <circle cx="27" cy="9" r="4" fill={`url(#pawn_${villainId})`} stroke="#F8BBD0" strokeWidth="1.2" />
          <ellipse cx="20" cy="15.5" rx="8.5" ry="7.2" fill={`url(#pawn_${villainId})`} stroke="#F8BBD0" strokeWidth="1.2" />
          <ellipse cx="20" cy="17.5" rx="3.4" ry="2.4" fill="#FCE4EC" stroke="#880E4F" strokeWidth="0.9" />
          <circle cx="20" cy="16.4" r="1.2" fill="#880E4F" />
        </g>
      )}
      {villainId === 'syndrome' && (
        <g>
          {/* Syndrome's spiked orange pompadour crest & tech gauntlet silhouette */}
          <path
            d="M12 22 L11 13 L15 4 L20 9 L25 3 L29 13 L28 22 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#FDE8D7"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <rect x="13" y="15" width="14" height="4" rx="1.5" fill="#18121E" stroke="#F48C42" strokeWidth="1" />
          <circle cx="20" cy="17" r="1.4" fill="#38BDF8" />
        </g>
      )}
      {villainId === 'oogie_boogie' && (
        <g>
          {/* Oogie Boogie's stitched burlap sack hood & glowing bog-green eyes */}
          <path
            d="M8 23 C9 16 12 10 15 6 C17 3.5 22 3 25 6 C23.5 7.5 24 10 26 12 C29 15 31 19 32 23 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#D9F99D"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M16 11.5 L18.5 13 L15.5 14 Z M23.5 11.5 L20.5 13 L24 14 Z"
            fill="#ECFCCB"
          />
          <path
            d="M15 16.5 Q20 19 25 16.5"
            stroke="#ECFCCB"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}
      {villainId === 'davy_jones' && (
        <g>
          {/* Davy Jones's bicorne captain hat & tentacle beard silhouette */}
          <path
            d="M7 14 C10 6 16 4 20 5 C24 4 30 6 33 14 L28 16 H12 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#99F6E4"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M13 16 C12 20 11 23 13 24 M17 16 C16 20 17 23 18 24 M23 16 C24 20 23 23 22 24 M27 16 C28 20 29 23 27 24"
            stroke="#99F6E4"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      )}
      {villainId === 'ernesto_de_la_cruz' && (
        <g>
          {/* Ernesto's ornate charro sombrero & golden guitar silhouette */}
          <path
            d="M14 14 C14 7 17 4 20 4 C23 4 26 7 26 14 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#FDE68A"
            strokeWidth="1.2"
          />
          <ellipse cx="20" cy="15.5" rx="13" ry="3.4" fill={`url(#pawn_${villainId})`} stroke="#FDE68A" strokeWidth="1.2" />
          <path d="M16 19 H24 L23 23 H17 Z" fill="#FDE68A" fillOpacity="0.85" />
        </g>
      )}
      {villainId === 'king_candy' && (
        <g>
          {/* King Candy's tiny golden crown & ruffled collar */}
          <path
            d="M12 13 L14 6 L18 10 L20 4 L22 10 L26 6 L28 13 Z"
            fill="#FACC15"
            stroke="#FBCFE8"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <ellipse cx="20" cy="18" rx="9" ry="5" fill={`url(#pawn_${villainId})`} stroke="#FBCFE8" strokeWidth="1.2" />
          <path d="M12 22 Q20 25 28 22" stroke="#FBCFE8" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )}
      {villainId === 'prince_hans' && (
        <g>
          {/* Prince Hans's royal high-collar epaulette & ice crest */}
          <path
            d="M11 23 L13 11 L20 5 L27 11 L29 23 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#BAE6FD"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M20 7 V19 M15 13 H25 M16.5 9.5 L23.5 16.5 M23.5 9.5 L16.5 16.5" stroke="#E0F2FE" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      )}
      {villainId === 'sanderson_sisters' && (
        <g>
          {/* Sanderson Sisters' three witch silhouettes & bubbling cauldron */}
          <path
            d="M10 22 C10 15 14 11 20 11 C26 11 30 15 30 22 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#BBF7D0"
            strokeWidth="1.2"
          />
          <path d="M13 11 L16 5 L19 11 M18 11 L20 3 L22 11 M21 11 L24 5 L27 11" stroke="#BBF7D0" strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      )}
      {villainId === 'shere_khan' && (
        <g>
          {/* Shere Khan's tiger ears & striped brow silhouette */}
          <path
            d="M10 14 L11 6 L16 10 H24 L29 6 L30 14 C30 19 26 23 20 23 C14 23 10 19 10 14 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#FDE68A"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M15 14 L18 15.5 M25 14 L22 15.5 M18 19 H22" stroke="#261306" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
      {villainId === 'tamatoa' && (
        <g>
          {/* Tamatoa's golden treasure shell & raised crab pincers */}
          <path
            d="M9 22 C9 14 14 9 20 9 C26 9 31 14 31 22 Z"
            fill={`url(#pawn_${villainId})`}
            stroke="#FEF08A"
            strokeWidth="1.2"
          />
          <circle cx="16" cy="7" r="2.2" fill="#FEF08A" />
          <circle cx="24" cy="7" r="2.2" fill="#FEF08A" />
          <path d="M14 16 L17 14 L20 17 L23 14 L26 16" stroke="#FEF08A" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      )}
      {villainId === 'torta_evil_twin' && (
        <g>
          {/* Torta's Evil Twin's mustachioed crimson birthday cake & candle */}
          <rect
            x="11"
            y="12"
            width="18"
            height="11"
            rx="2.5"
            fill={`url(#pawn_${villainId})`}
            stroke="#FDE68A"
            strokeWidth="1.2"
          />
          <rect x="18.6" y="6.5" width="2.8" height="5.5" rx="0.8" fill="#FDE68A" />
          <path d="M20 3 C21.6 4.8 21.6 6.2 20 7 C18.4 6.2 18.4 4.8 20 3 Z" fill="#FACC15" />
          <path
            d="M14.5 19.2 Q17.2 17.6 20 19.4 Q22.8 17.6 25.5 19.2"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
