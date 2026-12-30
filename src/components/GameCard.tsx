import { pluralize } from '../game/spanish';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  getBindingContractTargetLocIdx,
  isHeroProtectedByDisguise,
  isHeroTaunted,
} from '../game/engine';
import { ASSETS } from '../game/villains';
import type { CardInstance, FateCardInstance, VillainId } from '../game/types';

export type InspectedCardPayload =
  | {
      kind: 'villain';
      card: CardInstance;
      villainId: VillainId;
      effectiveStrength?: number;
      effectiveCost?: number;
      canQuickPlay?: boolean;
      cantPlayReason?: string;
    }
  | {
      kind: 'fate';
      card: FateCardInstance;
      effectiveStrength?: number;
    };

/**
 * Reliable card image loader:
 * - Synchronously checks img.complete on mount/src change so already-cached .webp images
 *   render immediately at full opacity without any flash.
 * - While loading, shows a clean uniform card shimmer skeleton (no Spanish fallback text).
 * - Renders the text fallback ONLY if the image genuinely fails to load (onError).
 */
function ReliableCardImage({
  src,
  alt,
  cardName,
  subtitle,
  tone = 'dark',
  className = '',
}: {
  src: string;
  alt: string;
  cardName: string;
  subtitle?: string;
  tone?: 'dark' | 'fate';
  className?: string;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  const checkLoaded = useCallback((el: HTMLImageElement | null) => {
    if (el && el.complete && el.naturalWidth > 0) {
      setStatus('loaded');
    }
  }, []);

  useLayoutEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setStatus('loaded');
    } else {
      setStatus('loading');
    }
  }, [src]);

  return (
    <div
      className={`absolute inset-0 w-full h-full overflow-hidden ${
        tone === 'fate' ? 'bg-[#EFE5CE]' : 'bg-[#181220]'
      }`}
    >
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex flex-col justify-between p-2.5 select-none animate-pulse ${
            tone === 'fate'
              ? 'bg-gradient-to-b from-[#EDE1C8] via-[#E5D6B7] to-[#D9C7A1]'
              : 'bg-gradient-to-b from-[#241C30] via-[#1B1525] to-[#130E1A]'
          }`}
        >
          <div
            className={`w-full h-[54%] rounded-md ${
              tone === 'fate' ? 'bg-[#D6C39E]/70' : 'bg-white/[0.06]'
            }`}
          />
          <div className="space-y-1.5 px-1">
            <div
              className={`h-2.5 w-3/4 mx-auto rounded ${
                tone === 'fate' ? 'bg-[#CBB58A]/75' : 'bg-[#C8A253]/20'
              }`}
            />
            <div
              className={`h-2 w-1/2 mx-auto rounded ${
                tone === 'fate' ? 'bg-[#CBB58A]/55' : 'bg-white/[0.06]'
              }`}
            />
          </div>
          <div
            className={`h-2 w-1/3 mx-auto rounded ${
              tone === 'fate' ? 'bg-[#CBB58A]/60' : 'bg-white/[0.05]'
            }`}
          />
        </div>
      )}
      {status === 'error' && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex flex-col items-center justify-center p-2 text-center select-none ${
            tone === 'fate'
              ? 'bg-gradient-to-b from-[#F5ECDA] to-[#DFD0B2] text-[#2B1F10]'
              : 'bg-gradient-to-b from-[#251C2F] to-[#140F1C] text-[#F4E6C4]'
          }`}
        >
          <span className="font-display text-[11px] font-bold leading-tight line-clamp-3">
            {cardName}
          </span>
          {subtitle && (
            <span className="mt-1 text-[8.5px] uppercase tracking-widest opacity-70">
              {subtitle}
            </span>
          )}
        </div>
      )}
      {status !== 'error' && (
        <img
          key={src}
          ref={(el) => {
            imgRef.current = el;
            checkLoaded(el);
          }}
          src={src}
          alt={alt}
          loading="eager"
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`block w-full h-full object-cover transition-opacity duration-150 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}

// Authentic physical tabletop cardstock palettes per Villain (matching real Villainous frames)
export const VILLAIN_CARD_STYLE: Record<
  VillainId,
  {
    frameBg: string;
    frameBorder: string;
    ribbonBg: string;
    typeBg: string;
    glow: string;
    accentText: string;
    boardFrame: string;
    boardTrim: string;
  }
> = {
  prince_john: {
    frameBg: '#8A6216',
    frameBorder: '#E6BD63',
    ribbonBg: '#4A3107',
    typeBg: '#3D2806',
    glow: 'rgba(232, 190, 99, 0.55)',
    accentText: '#F5D687',
    boardFrame: '#5C3E0D',
    boardTrim: '#DFB454',
  },
  maleficent: {
    frameBg: '#1D573E',
    frameBorder: '#64D9A2',
    ribbonBg: '#102C21',
    typeBg: '#0C2119',
    glow: 'rgba(82, 212, 151, 0.52)',
    accentText: '#8EF0C0',
    boardFrame: '#162E25',
    boardTrim: '#4CC98F',
  },
  captain_hook: {
    frameBg: '#7E1E26',
    frameBorder: '#E57A82',
    ribbonBg: '#3C0E13',
    typeBg: '#2F0A0E',
    glow: 'rgba(232, 102, 114, 0.52)',
    accentText: '#F7A9AF',
    boardFrame: '#4B141A',
    boardTrim: '#D66B73',
  },
  queen_of_hearts: {
    frameBg: '#8E1A35',
    frameBorder: '#F07590',
    ribbonBg: '#3D0B18',
    typeBg: '#2B0711',
    glow: 'rgba(240, 105, 134, 0.52)',
    accentText: '#F8A9BA',
    boardFrame: '#4E0E1F',
    boardTrim: '#E25E7C',
  },
  jafar: {
    frameBg: '#6B1D26',
    frameBorder: '#E5B454',
    ribbonBg: '#2F0D14',
    typeBg: '#22090F',
    glow: 'rgba(229, 138, 60, 0.52)',
    accentText: '#F5CB76',
    boardFrame: '#3E1117',
    boardTrim: '#D8A24A',
  },
  ursula: {
    frameBg: '#4A1D6B',
    frameBorder: '#D88CFF',
    ribbonBg: '#220C36',
    typeBg: '#180827',
    glow: 'rgba(182, 92, 232, 0.55)',
    accentText: '#E8B8FF',
    boardFrame: '#2D1142',
    boardTrim: '#C47AE8',
  },
  hades: {
    frameBg: '#133C5E',
    frameBorder: '#60C5F8',
    ribbonBg: '#091E32',
    typeBg: '#061524',
    glow: 'rgba(56, 189, 248, 0.55)',
    accentText: '#9CE0FF',
    boardFrame: '#0D263E',
    boardTrim: '#38BDF8',
  },
  evil_queen: {
    frameBg: '#3D154E',
    frameBorder: '#A3E635',
    ribbonBg: '#1E0929',
    typeBg: '#15061D',
    glow: 'rgba(163, 230, 53, 0.5)',
    accentText: '#BEF264',
    boardFrame: '#270D33',
    boardTrim: '#84CC16',
  },
  dr_facilier: {
    frameBg: '#6E1652',
    frameBorder: '#E879F9',
    ribbonBg: '#2D0A24',
    typeBg: '#1E0618',
    glow: 'rgba(217, 70, 239, 0.55)',
    accentText: '#F5D0FE',
    boardFrame: '#450E35',
    boardTrim: '#D946EF',
  },
  ratigan: {
    frameBg: '#47371B',
    frameBorder: '#E6C267',
    ribbonBg: '#2A1D0D',
    typeBg: '#1D1409',
    glow: 'rgba(201, 162, 75, 0.55)',
    accentText: '#F0CF7A',
    boardFrame: '#261C0E',
    boardTrim: '#C9A24B',
  },
  scar: {
    frameBg: '#7A3019',
    frameBorder: '#F59E42',
    ribbonBg: '#3D150A',
    typeBg: '#2B0E06',
    glow: 'rgba(245, 158, 66, 0.55)',
    accentText: '#FBC07A',
    boardFrame: '#4D1C0E',
    boardTrim: '#D97736',
  },
  yzma: {
    frameBg: '#461C58',
    frameBorder: '#E5B9FF',
    ribbonBg: '#270D33',
    typeBg: '#1B0924',
    glow: 'rgba(192, 132, 252, 0.55)',
    accentText: '#F0D6FF',
    boardFrame: '#2A1038',
    boardTrim: '#C084FC',
  },
  cruella: {
    frameBg: '#6B121C',
    frameBorder: '#D9D3C7',
    ribbonBg: '#231015',
    typeBg: '#16090D',
    glow: 'rgba(212, 54, 72, 0.52)',
    accentText: '#F5E8E8',
    boardFrame: '#330C12',
    boardTrim: '#C93A4B',
  },
  mother_gothel: {
    frameBg: '#7A1634',
    frameBorder: '#EAB308',
    ribbonBg: '#3D0B1B',
    typeBg: '#290612',
    glow: 'rgba(234, 179, 8, 0.52)',
    accentText: '#FDE68A',
    boardFrame: '#450E20',
    boardTrim: '#D4A024',
  },
  pete: {
    frameBg: '#2D3136',
    frameBorder: '#D1D5DB',
    ribbonBg: '#181A1D',
    typeBg: '#111214',
    glow: 'rgba(209, 213, 219, 0.52)',
    accentText: '#F3F4F6',
    boardFrame: '#1F2226',
    boardTrim: '#9CA3AF',
  },
  madam_mim: {
    frameBg: '#6B4C8A',
    frameBorder: '#E2C37D',
    ribbonBg: '#3D2559',
    typeBg: '#28153D',
    glow: 'rgba(216, 118, 245, 0.54)',
    accentText: '#F5E4FF',
    boardFrame: '#3E2A54',
    boardTrim: '#C99AE8',
  },
  gaston: {
    frameBg: '#8B5A2B',
    frameBorder: '#E8B86A',
    ribbonBg: '#462810',
    typeBg: '#301A09',
    glow: 'rgba(229, 161, 75, 0.55)',
    accentText: '#F8D89B',
    boardFrame: '#533015',
    boardTrim: '#D89644',
  },
  horned_king: {
    frameBg: '#5C2C21',
    frameBorder: '#A3E635',
    ribbonBg: '#2A1410',
    typeBg: '#1C0D0B',
    glow: 'rgba(132, 204, 22, 0.52)',
    accentText: '#D9F99D',
    boardFrame: '#3D1E16',
    boardTrim: '#B87A4B',
  },
  lady_tremaine: {
    frameBg: '#3D4456',
    frameBorder: '#D8B46C',
    ribbonBg: '#202532',
    typeBg: '#151923',
    glow: 'rgba(216, 180, 108, 0.5)',
    accentText: '#F3DFAC',
    boardFrame: '#2A303E',
    boardTrim: '#C9A258',
  },
  lotso: {
    frameBg: '#7A1C46',
    frameBorder: '#F48FB1',
    ribbonBg: '#3F0C24',
    typeBg: '#2B0718',
    glow: 'rgba(233, 30, 99, 0.55)',
    accentText: '#FCE4EC',
    boardFrame: '#4A102B',
    boardTrim: '#EC407A',
  },
  syndrome: {
    frameBg: '#6B2F12',
    frameBorder: '#F48C42',
    ribbonBg: '#2E1308',
    typeBg: '#1D0C05',
    glow: 'rgba(244, 140, 66, 0.52)',
    accentText: '#FDE8D7',
    boardFrame: '#3D190A',
    boardTrim: '#D9722E',
  },
  oogie_boogie: {
    frameBg: '#3D5C25',
    frameBorder: '#A3E635',
    ribbonBg: '#1B2B12',
    typeBg: '#121E0C',
    glow: 'rgba(163, 230, 53, 0.52)',
    accentText: '#D9F99D',
    boardFrame: '#293D1A',
    boardTrim: '#7EC850',
  },
  davy_jones: {
    frameBg: '#144947',
    frameBorder: '#2DD4BF',
    ribbonBg: '#0C2D2C',
    typeBg: '#071E1D',
    glow: 'rgba(45, 212, 191, 0.52)',
    accentText: '#99F6E4',
    boardFrame: '#0F3635',
    boardTrim: '#1E8A7A',
  },
  ernesto_de_la_cruz: {
    frameBg: '#4A2B5E',
    frameBorder: '#F7C948',
    ribbonBg: '#2A1638',
    typeBg: '#1B0E24',
    glow: 'rgba(247, 201, 72, 0.54)',
    accentText: '#FDE68A',
    boardFrame: '#361F46',
    boardTrim: '#D4A017',
  },
  king_candy: {
    frameBg: '#7A1B4A',
    frameBorder: '#F472B6',
    ribbonBg: '#430E29',
    typeBg: '#2B081A',
    glow: 'rgba(244, 114, 182, 0.55)',
    accentText: '#FBCFE8',
    boardFrame: '#571235',
    boardTrim: '#E11D74',
  },
  prince_hans: {
    frameBg: '#1E3A6E',
    frameBorder: '#7DD3FC',
    ribbonBg: '#102145',
    typeBg: '#0A162E',
    glow: 'rgba(125, 211, 252, 0.52)',
    accentText: '#BAE6FD',
    boardFrame: '#172C54',
    boardTrim: '#3B82F6',
  },
  sanderson_sisters: {
    frameBg: '#3D2259',
    frameBorder: '#86EFAC',
    ribbonBg: '#221236',
    typeBg: '#160B24',
    glow: 'rgba(134, 239, 172, 0.52)',
    accentText: '#BBF7D0',
    boardFrame: '#2C1842',
    boardTrim: '#4ADE80',
  },
  shere_khan: {
    frameBg: '#6B3814',
    frameBorder: '#F59E0B',
    ribbonBg: '#3B1E0B',
    typeBg: '#261306',
    glow: 'rgba(245, 158, 11, 0.54)',
    accentText: '#FDE68A',
    boardFrame: '#4C270E',
    boardTrim: '#E07A2F',
  },
  tamatoa: {
    frameBg: '#4C2370',
    frameBorder: '#FACC15',
    ribbonBg: '#291240',
    typeBg: '#1B0B2B',
    glow: 'rgba(250, 204, 21, 0.52)',
    accentText: '#FEF08A',
    boardFrame: '#361952',
    boardTrim: '#C084FC',
  },
  torta_evil_twin: {
    frameBg: '#7C1922',
    frameBorder: '#F5C451',
    ribbonBg: '#3D0C12',
    typeBg: '#29070B',
    glow: 'rgba(245, 196, 81, 0.54)',
    accentText: '#FDE68A',
    boardFrame: '#4D1016',
    boardTrim: '#E5B24C',
  },
};

const VILLAIN_TYPE_LABELS: Record<CardInstance['type'], string> = {
  ally: 'ALIADO',
  titan: 'TITÁN',
  item: 'OBJETO',
  remote: 'REMOTO',
  effect: 'EFECTO',
  curse: 'MALDICIÓN',
  condition: 'CONDICIÓN',
  cheat: 'TRAMPA',
  ingredient: 'INGREDIENTE',
};

interface ArtSpec {
  img: string;
  pos: string;
  zoom?: string;
  tint: string;
  emblem?: string;
}

function getVillainCardArtSpec(defId: string, villainId: VillainId): ArtSpec {
  const relics = ASSETS.cardArt.villainRelics;
  const mural = ASSETS.realmMurals[villainId];
  const portrait = ASSETS.portraits[villainId];

  const map: Record<string, ArtSpec> = {
    // Prince John
    pj_rhino: { img: mural, pos: '95% 45%', zoom: '280%', tint: 'rgba(65,35,8,0.22)', emblem: 'halberd' },
    pj_wolf: { img: mural, pos: '8% 58%', zoom: '280%', tint: 'rgba(22,42,18,0.2)', emblem: 'bow' },
    pj_sheriff: { img: mural, pos: '62% 55%', zoom: '260%', tint: 'rgba(60,35,10,0.22)', emblem: 'badge' },
    pj_hiss: { img: portrait, pos: '50% 25%', zoom: '130%', tint: 'rgba(40,22,5,0.25)', emblem: 'serpent' },
    pj_warrant: { img: relics, pos: '60% 48%', zoom: '185%', tint: 'rgba(42,26,8,0.18)', emblem: 'scroll' },
    pj_crown: { img: relics, pos: '22% 65%', zoom: '210%', tint: 'rgba(48,28,4,0.12)', emblem: 'crown' },
    pj_bow: { img: ASSETS.cardArt.fateHeroes, pos: '68% 72%', zoom: '220%', tint: 'rgba(55,30,8,0.22)', emblem: 'bow' },
    pj_extort: { img: portrait, pos: '52% 84%', zoom: '170%', tint: 'rgba(40,24,4,0.16)', emblem: 'coins' },
    pj_greed: { img: mural, pos: '88% 75%', zoom: '260%', tint: 'rgba(52,32,6,0.18)', emblem: 'coins' },

    // Maleficent
    mal_thorns: { img: mural, pos: '36% 52%', zoom: '280%', tint: 'rgba(10,45,28,0.15)', emblem: 'thorns' },
    mal_greenfire: { img: mural, pos: '12% 30%', zoom: '260%', tint: 'rgba(12,52,32,0.18)', emblem: 'flame' },
    mal_dreamless: { img: mural, pos: '62% 42%', zoom: '270%', tint: 'rgba(18,16,45,0.22)', emblem: 'spindle' },
    mal_raven: { img: portrait, pos: '28% 36%', zoom: '175%', tint: 'rgba(12,35,24,0.22)', emblem: 'raven' },
    mal_goons: { img: mural, pos: '14% 72%', zoom: '280%', tint: 'rgba(18,38,26,0.22)', emblem: 'spear' },
    mal_dragon: { img: portrait, pos: '50% 18%', zoom: '150%', tint: 'rgba(10,45,26,0.22)', emblem: 'dragon' },
    mal_staff: { img: relics, pos: '39% 35%', zoom: '220%', tint: 'rgba(8,36,22,0.12)', emblem: 'staff' },
    mal_vanish: { img: mural, pos: '88% 45%', zoom: '260%', tint: 'rgba(26,12,42,0.22)', emblem: 'mist' },

    // Captain Hook
    hk_map: { img: relics, pos: '60% 54%', zoom: '200%', tint: 'rgba(42,20,10,0.12)', emblem: 'compass' },
    hk_smee: { img: mural, pos: '16% 62%', zoom: '290%', tint: 'rgba(28,16,28,0.2)', emblem: 'anchor' },
    hk_brute: { img: mural, pos: '25% 68%', zoom: '290%', tint: 'rgba(45,14,18,0.2)', emblem: 'cutlass' },
    hk_boarding: { img: mural, pos: '15% 42%', zoom: '270%', tint: 'rgba(50,12,18,0.2)', emblem: 'sails' },
    hk_cannon: { img: mural, pos: '28% 72%', zoom: '310%', tint: 'rgba(32,16,20,0.22)', emblem: 'cannon' },
    hk_cutlass: { img: portrait, pos: '32% 66%', zoom: '190%', tint: 'rgba(35,12,18,0.18)', emblem: 'cutlass' },
    hk_hunt: { img: mural, pos: '44% 46%', zoom: '290%', tint: 'rgba(16,22,42,0.2)', emblem: 'spyglass' },
    hk_obsession: { img: portrait, pos: '50% 24%', zoom: '145%', tint: 'rgba(45,12,18,0.2)', emblem: 'hook' },

    // Queen of Hearts
    qh_guard_hearts: { img: mural, pos: '12% 45%', zoom: '280%', tint: 'rgba(65,12,24,0.2)', emblem: 'heart' },
    qh_guard_spades: { img: mural, pos: '62% 50%', zoom: '280%', tint: 'rgba(18,22,28,0.24)', emblem: 'spade' },
    qh_guard_clubs: { img: mural, pos: '38% 58%', zoom: '280%', tint: 'rgba(24,18,30,0.22)', emblem: 'club' },
    qh_king: { img: portrait, pos: '50% 18%', zoom: '160%', tint: 'rgba(55,14,24,0.2)', emblem: 'crown' },
    qh_shot: { img: mural, pos: '88% 68%', zoom: '270%', tint: 'rgba(45,12,20,0.16)', emblem: 'wicket' },
    qh_off_heads: { img: portrait, pos: '50% 28%', zoom: '145%', tint: 'rgba(68,10,20,0.24)', emblem: 'axe' },
    qh_enlarge: { img: mural, pos: '36% 74%', zoom: '280%', tint: 'rgba(52,16,28,0.18)', emblem: 'rose' },
    qh_flamingo: { img: relics, pos: '86% 56%', zoom: '215%', tint: 'rgba(48,12,20,0.12)', emblem: 'mallet' },
  };

  return map[defId] ?? { img: portrait, pos: '50% 25%', zoom: '130%', tint: 'rgba(25,18,32,0.25)' };
}

function getFateCardArtSpec(defId: string): ArtSpec {
  const heroes = ASSETS.cardArt.fateHeroes;
  const pjMural = ASSETS.realmMurals.prince_john;
  const malMural = ASSETS.realmMurals.maleficent;
  const hkMural = ASSETS.realmMurals.captain_hook;
  const qhMural = ASSETS.realmMurals.queen_of_hearts;

  const map: Record<string, ArtSpec> = {
    pj_f_robin: { img: heroes, pos: '46% 74%', zoom: '205%', tint: 'rgba(25,52,22,0.1)', emblem: 'feather' },
    pj_f_littlejohn: { img: pjMural, pos: '12% 52%', zoom: '260%', tint: 'rgba(42,32,12,0.12)', emblem: 'staff' },
    pj_f_marian: { img: heroes, pos: '74% 34%', zoom: '190%', tint: 'rgba(65,38,18,0.1)', emblem: 'crown' },
    pj_f_friar: { img: pjMural, pos: '36% 48%', zoom: '270%', tint: 'rgba(48,34,12,0.1)', emblem: 'bell' },
    pj_f_skippy: { img: pjMural, pos: '22% 72%', zoom: '280%', tint: 'rgba(28,45,18,0.12)', emblem: 'bow' },
    pj_f_steal: { img: heroes, pos: '62% 72%', zoom: '180%', tint: 'rgba(55,35,10,0.12)', emblem: 'coins' },

    mal_f_philip: { img: heroes, pos: '25% 44%', zoom: '210%', tint: 'rgba(55,35,8,0.08)', emblem: 'sword' },
    mal_f_flora: { img: heroes, pos: '86% 68%', zoom: '215%', tint: 'rgba(65,24,42,0.1)', emblem: 'wand' },
    mal_f_fauna: { img: heroes, pos: '84% 64%', zoom: '205%', tint: 'rgba(18,52,32,0.1)', emblem: 'wand' },
    mal_f_merryweather: { img: heroes, pos: '82% 58%', zoom: '195%', tint: 'rgba(18,36,68,0.12)', emblem: 'wand' },
    mal_f_guards: { img: malMural, pos: '90% 56%', zoom: '260%', tint: 'rgba(35,24,45,0.14)', emblem: 'shield' },
    mal_f_once: { img: heroes, pos: '72% 30%', zoom: '175%', tint: 'rgba(65,42,15,0.1)', emblem: 'heart' },

    hk_f_peter: { img: heroes, pos: '44% 72%', zoom: '210%', tint: 'rgba(12,52,28,0.12)', emblem: 'feather' },
    hk_f_tink: { img: heroes, pos: '86% 68%', zoom: '225%', tint: 'rgba(58,48,12,0.08)', emblem: 'wand' },
    hk_f_wendy: { img: hkMural, pos: '64% 48%', zoom: '270%', tint: 'rgba(14,32,58,0.14)', emblem: 'star' },
    hk_f_lostboys: { img: hkMural, pos: '88% 58%', zoom: '260%', tint: 'rgba(18,45,28,0.14)', emblem: 'tree' },
    hk_f_croc: { img: hkMural, pos: '60% 72%', zoom: '280%', tint: 'rgba(10,48,44,0.16)', emblem: 'clock' },
    hk_f_pixie: { img: heroes, pos: '80% 55%', zoom: '185%', tint: 'rgba(58,44,10,0.08)', emblem: 'star' },

    qh_f_alice: { img: qhMural, pos: '36% 42%', zoom: '250%', tint: 'rgba(20,44,72,0.12)', emblem: 'key' },
    qh_f_hatter: { img: qhMural, pos: '12% 38%', zoom: '250%', tint: 'rgba(52,32,12,0.12)', emblem: 'hat' },
    qh_f_cheshire: { img: qhMural, pos: '62% 38%', zoom: '260%', tint: 'rgba(58,18,52,0.16)', emblem: 'smile' },
    qh_f_rabbit: { img: qhMural, pos: '12% 72%', zoom: '260%', tint: 'rgba(52,22,22,0.12)', emblem: 'clock' },
    qh_f_caterpillar: { img: qhMural, pos: '64% 66%', zoom: '260%', tint: 'rgba(14,42,58,0.16)', emblem: 'mist' },
    qh_f_shrink: { img: qhMural, pos: '88% 58%', zoom: '240%', tint: 'rgba(45,22,42,0.14)', emblem: 'key' },
  };

  return map[defId] ?? { img: heroes, pos: '50% 50%', zoom: '140%', tint: 'rgba(40,30,15,0.12)' };
}

function CardEmblemWatermark({ emblem, light }: { emblem?: string; light?: boolean }) {
  if (!emblem) return null;
  const stroke = light ? '#FFF4D4' : '#3A2814';
  return (
    <svg
      viewBox="0 0 36 36"
      className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="15"
        fill={light ? 'rgba(18,12,24,0.58)' : 'rgba(248,238,214,0.72)'}
        stroke={light ? 'rgba(240,198,108,0.75)' : 'rgba(142,108,52,0.75)'}
        strokeWidth="1.2"
      />
      {emblem === 'heart' && (
        <path
          d="M18 26 C13 21.8 10 18.8 10 15.2 C10 12.6 12 10.8 14.3 10.8 C15.9 10.8 17.2 11.7 18 13 C18.8 11.7 20.1 10.8 21.7 10.8 C24 10.8 26 12.6 26 15.2 C26 18.8 23 21.8 18 26 Z"
          fill="#D93855"
          stroke={stroke}
          strokeWidth="1.1"
        />
      )}
      {emblem === 'spade' && (
        <path
          d="M18 9 C14 14 10 17 10 20.2 C10 22.4 11.8 24 14 24 C15.5 24 16.8 23.2 17.4 22.1 L16 26.5 H20 L18.6 22.1 C19.2 23.2 20.5 24 22 24 C24.2 24 26 22.4 26 20.2 C26 17 22 14 18 9 Z"
          fill={stroke}
        />
      )}
      {emblem === 'club' && (
        <path
          d="M18 10 A3.3 3.3 0 1 1 18 16.6 A3.3 3.3 0 1 1 18 10 M13 15.5 A3.2 3.2 0 1 0 16 21.2 L15.5 26 H20.5 L20 21.2 A3.2 3.2 0 1 0 23 15.5"
          fill={stroke}
        />
      )}
      {emblem === 'crown' && (
        <path
          d="M10 24 L9 14 L14 18 L18 11 L22 18 L27 14 L26 24 Z"
          fill="#E8BE63"
          stroke={stroke}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      )}
      {(emblem === 'sword' || emblem === 'cutlass' || emblem === 'halberd' || emblem === 'spear' || emblem === 'axe') && (
        <path
          d="M11 25 L24 12 M20 11 L25 11 L25 16 M12 20 L16 24"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {(emblem === 'thorns' || emblem === 'flame' || emblem === 'dragon' || emblem === 'staff') && (
        <path
          d="M18 9 C21 13 24 16 22 21 C21 24 19 26 18 26 C15 25 13 22 14 18 C14.5 16 16 14 18 9 Z"
          fill="#4FD495"
          stroke={stroke}
          strokeWidth="1.1"
        />
      )}
      {(emblem === 'wand' || emblem === 'star') && (
        <path
          d="M18 9 L20 15.5 L26.5 18 L20 20.5 L18 27 L16 20.5 L9.5 18 L16 15.5 Z"
          fill="#F5D376"
          stroke={stroke}
          strokeWidth="1"
        />
      )}
      {(emblem === 'bow' || emblem === 'feather') && (
        <path
          d="M12 24 C12 16 16 12 24 12 M12 24 L24 12 M20 12 L24 12 L24 16"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      )}
      {emblem === 'wicket' && (
        <path
          d="M12 25 V17 A6 6 0 0 1 24 17 V25"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {(emblem === 'coins' || emblem === 'scroll' || emblem === 'compass' || emblem === 'clock' || emblem === 'badge') && (
        <>
          <circle cx="18" cy="18" r="6.5" stroke={stroke} strokeWidth="1.6" />
          <path d="M18 14 V18 L21 20" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {!(
        ['heart', 'spade', 'club', 'crown', 'sword', 'cutlass', 'halberd', 'spear', 'axe', 'thorns', 'flame', 'dragon', 'staff', 'wand', 'star', 'bow', 'feather', 'wicket', 'coins', 'scroll', 'compass', 'clock', 'badge'].includes(
          emblem
        )
      ) && (
        <path
          d="M18 11 L24 18 L18 25 L12 18 Z"
          fill={light ? '#E8BE63' : '#9B6B24'}
          stroke={stroke}
          strokeWidth="1.1"
        />
      )}
    </svg>
  );
}

/**
 * Hexagonal Power Cost Medallion — iconic top-left badge on real Villainous cards
 */
function PowerHexBadge({
  cost,
  affordable = true,
  size = 'md',
}: {
  cost: number;
  affordable?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dim = size === 'lg' ? 'w-10 h-11' : size === 'sm' ? 'w-6 h-7' : 'w-8 h-9';
  const fontSize = size === 'lg' ? 'text-base' : size === 'sm' ? 'text-[11px]' : 'text-sm';
  return (
    <div
      className={`relative ${dim} flex items-center justify-center shrink-0 select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)]`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 40" className="absolute inset-0 w-full h-full" fill="none">
        <polygon
          points="18,1.5 34,10.5 34,29.5 18,38.5 2,29.5 2,10.5"
          fill={affordable ? '#D7A53C' : '#4C4352'}
          stroke={affordable ? '#FFF1C4' : '#877C91'}
          strokeWidth="2"
        />
        <polygon
          points="18,5 30.5,12 30.5,28 18,35 5.5,28 5.5,12"
          fill={affordable ? '#1E1508' : '#1E1924'}
          fillOpacity="0.88"
        />
      </svg>
      <span
        className={`relative z-10 font-display font-bold tabular-nums leading-none ${fontSize} ${
          affordable ? 'text-[#F8DC8E]' : 'text-[#A297AE]'
        }`}
      >
        {cost}
      </span>
    </div>
  );
}

/**
 * Faceted Strength Shield Medallion — iconic bottom-left badge on Allies & Heroes
 */
function StrengthShieldBadge({
  strength,
  isFate = false,
  size = 'md',
}: {
  strength: number;
  isFate?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dim = size === 'lg' ? 'w-10 h-11' : size === 'sm' ? 'w-6 h-7' : 'w-8 h-9';
  const fontSize = size === 'lg' ? 'text-base' : size === 'sm' ? 'text-[11px]' : 'text-xs';
  return (
    <div
      className={`relative ${dim} flex items-center justify-center shrink-0 select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 40" className="absolute inset-0 w-full h-full" fill="none">
        <path
          d="M18 2 L33 7 V18 C33 27.5 26.5 34.5 18 38 C9.5 34.5 3 27.5 3 18 V7 L18 2 Z"
          fill={isFate ? '#2D2114' : '#251B2E'}
          stroke={isFate ? '#D7A53C' : '#E8BE63'}
          strokeWidth="2.2"
        />
        <path
          d="M18 5.5 L29.5 9.5 V18 C29.5 25.5 24.4 31.2 18 34.2 C11.6 31.2 6.5 25.5 6.5 18 V9.5 L18 5.5 Z"
          fill={isFate ? '#47331D' : '#392847'}
          fillOpacity="0.6"
        />
      </svg>
      <span
        className={`relative z-10 font-display font-bold tabular-nums leading-none ${fontSize} text-[#FAF0D4]`}
      >
        {strength}
      </span>
    </div>
  );
}

export interface VillainCardViewProps {
  card: CardInstance;
  villainId: VillainId;
  effectiveStrength?: number;
  effectiveCost?: number;
  affordable?: boolean;
  highlighted?: boolean;
  dimmed?: boolean;
  disabled?: boolean;
  size?: 'hand' | 'board' | 'modal' | 'inspect';
  onClick?: () => void;
}

/**
 * Authentic physical Villainous Villain Card component:
 * - Renders official scanned card artwork when available in ASSETS.fullCardImages
 * - Falls back to authentic Villain cardstock frames for Villains without full card scans yet
 */
export function VillainCardView({
  card,
  villainId,
  effectiveStrength,
  effectiveCost,
  affordable = true,
  highlighted = false,
  dimmed = false,
  disabled = false,
  size = 'hand',
  onClick,
}: VillainCardViewProps) {
  const style = VILLAIN_CARD_STYLE[villainId];
  const fullImg = ASSETS.fullCardImages[card.defId];
  const art = getVillainCardArtSpec(card.defId, villainId);
  const strength = effectiveStrength ?? card.strength;
  const shownCost = effectiveCost ?? card.cost;
  const isDiscounted = !card.variableCost && effectiveCost !== undefined && effectiveCost < card.cost;
  const typeLabel = card.isWicket
    ? 'ARCO'
    : card.isHypnotizedHero
      ? 'HIPNOTIZADO'
      : card.isDualAllyItem
        ? 'ALIADO / OBJETO'
        : VILLAIN_TYPE_LABELS[card.type];
  const attachedItems = card.attachedItems ?? [];

  // Compact tucked card view for cards played in the Realm below a location
  if (size === 'board') {
    // AUTHENTIC MINIATURE OFFICIAL VILLAIN CARD ON THE BOARD
    if (fullImg) {
      const strengthChanged =
        strength !== undefined && card.strength !== undefined && strength !== card.strength;
      return (
        <div className="flex flex-col gap-1 w-full">
          <button
            type="button"
            onClick={onClick}
            aria-label={`${card.name}, ${typeLabel}${strength !== undefined ? `, Fuerza ${strength}` : ''}`}
            className="group relative block w-full aspect-[63/88] rounded-[8px] overflow-hidden select-none transition-transform duration-150 hover:-translate-y-1 hover:z-20 bg-[#1B140C] cursor-pointer"
            style={{
              boxShadow: card.trapped
                ? '0 6px 14px rgba(0,0,0,0.8), 0 0 0 2px #F87171, 0 0 12px rgba(248,113,113,0.55)'
                : card.isWicket
                  ? '0 6px 14px rgba(0,0,0,0.75), 0 0 0 2px #F5CE6B, 0 0 14px rgba(240,117,144,0.65)'
                  : card.isHypnotizedHero
                    ? '0 6px 14px rgba(0,0,0,0.75), 0 0 0 2px #E5B454, 0 0 12px rgba(229,138,60,0.6)'
                    : `0 6px 14px rgba(0,0,0,0.72), inset 0 0 0 1px ${style.frameBorder}80`,
            }}
          >
            <ReliableCardImage
              src={fullImg}
              alt={card.name}
              cardName={card.name}
              subtitle={typeLabel}
              className={`transition-all ${
                card.trapped ? 'rotate-180 brightness-75 saturate-50' : ''
              }`}
            />
            {card.trapped && (
              <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 py-1 bg-[#450A0A]/94 border-y border-[#FCA5A5] text-[#FEE2E2] text-[8.5px] font-display font-bold tracking-[0.14em] text-center shadow">
                ATRAPADO
              </div>
            )}
            {card.trapArmed && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-1 py-0.5 bg-[#5F131A]/95 border-t border-[#F0CF7A]/90 text-[#F6DC92] text-[8px] font-display font-bold tracking-wider text-center shadow">
                TRAMPA ARMADA
              </div>
            )}
            {strengthChanged && strength !== undefined && !card.isWicket && (
              <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#1A1207]/92 border border-[#F5CE6B] text-[#FCE293] text-[9.5px] font-bold tabular-nums shadow">
                Fuerza {strength}
              </div>
            )}
            {(card.tempStrengthMod ?? 0) > 0 && !card.isWicket && (
              <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#4A121A]/92 border border-[#F5CE6B]/85 text-[#FFF2D4] text-[8px] font-bold text-center shadow">
                +{card.tempStrengthMod} este turno
              </div>
            )}
            {card.isHypnotizedHero && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-1 py-0.5 bg-[#3A1019]/95 border-t border-[#F5CE6B]/85 text-[#FCE293] text-[8.5px] font-display font-bold tracking-wider text-center shadow">
                HIPNOTIZADO · {strength ?? card.strength ?? 1}
              </div>
            )}
            {card.isWicket && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-1 py-0.5 bg-[#6E1028]/95 border-t border-[#F5CE6B]/85 text-[#FFF2D4] text-[8.5px] font-display font-bold tracking-wider text-center shadow">
                ARCO · {strength ?? card.strength ?? 1}
              </div>
            )}
            {card.effectKey === 'yzma_kronk' && (
              <div className="pointer-events-none absolute top-1 left-1 z-20 px-1.5 py-0.5 rounded bg-[#270D33]/95 border border-[#E5B9FF] text-[#F5E8FF] text-[9px] font-bold tabular-nums shadow">
                ⚡ {card.kronkPower ?? 0}/3
              </div>
            )}
          </button>

          {/* Attached official equipment cards (e.g., Bow and Arrows, Golden Arrow) */}
          {attachedItems.length > 0 && (
            <div className="flex flex-wrap gap-1 justify-center">
              {attachedItems.map((it) => {
                const itImg = ASSETS.fullCardImages[it.defId];
                return (
                  <button
                    key={it.uid}
                    type="button"
                    onClick={onClick}
                    title={`Vinculado: ${it.name}`}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#2A1D0A] border border-[#DFB454]/75 text-[#FAF0D4] text-[9px] font-semibold leading-none shadow cursor-pointer hover:bg-[#3A280E]"
                  >
                    {itImg && (
                      <img
                        src={itImg}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="w-3.5 h-4 rounded-[2px] object-cover shrink-0"
                      />
                    )}
                    <span className="truncate max-w-[82px]">{it.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`${card.name}, ${typeLabel}${strength !== undefined ? `, Fuerza ${strength}` : ''}`}
        className="group relative w-full text-left rounded-[8px] p-[3px] shadow-md shadow-black/60 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
        style={{
          backgroundColor: card.type === 'curse' ? '#1E6B4B' : style.frameBg,
          boxShadow: `0 4px 10px rgba(0,0,0,0.55), inset 0 0 0 1px ${
            card.type === 'curse' ? '#6EE7B7' : style.frameBorder
          }66`,
        }}
      >
        <div className="rounded-[5px] overflow-hidden bg-[#F3EAD4] text-[#211811] flex flex-col">
          <div className="flex items-stretch">
            <div
              className="relative w-12 shrink-0 bg-cover bg-no-repeat"
              style={{
                backgroundImage: `url(${art.img})`,
                backgroundPosition: art.pos,
                backgroundSize: art.zoom ?? '160%',
              }}
            >
              <div className="absolute inset-0" style={{ backgroundColor: art.tint }} />
              {card.isWicket && (
                <div className="absolute inset-x-0 bottom-0 bg-[#8E1A35]/95 text-[#FFF0F4] text-[8px] font-bold text-center py-0.5 tracking-wider">
                  ARCO
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0 px-2 py-1 flex flex-col justify-center">
              <div className="font-display text-[11px] font-bold leading-tight text-[#1E150E] truncate">
                {card.name}
              </div>
              <div className="text-[9.5px] font-medium text-[#5A4733] truncate">
                {card.isWicket
                  ? 'Arco de Croquet'
                  : card.type === 'curse'
                    ? 'Maldición activa'
                    : card.activatable
                      ? `${VILLAIN_TYPE_LABELS[card.type]} · Activable`
                      : VILLAIN_TYPE_LABELS[card.type]}
              </div>
            </div>

            {strength !== undefined && (
              <div className="flex items-center pr-1.5">
                <StrengthShieldBadge strength={strength} size="sm" />
              </div>
            )}
          </div>

          {attachedItems.length > 0 && (
            <div className="px-2 py-0.5 bg-[#E6D6B0] border-t border-[#C4A566]/70 flex flex-wrap gap-1">
              {attachedItems.map((it) => (
                <span
                  key={it.uid}
                  className="text-[9px] font-semibold text-[#3C290B] bg-[#FAF0D4] border border-[#B8903E]/60 rounded px-1 py-[1px] leading-none"
                >
                  + {it.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </button>
    );
  }

  // AUTHENTIC FULL-ART OFFICIAL CARD RENDERING (hand, modal, inspect)
  if (fullImg) {
    const Wrapper = onClick ? 'button' : 'div';
    return (
      <Wrapper
        {...(onClick
          ? {
              type: 'button' as const,
              disabled,
              onClick,
              'aria-label': `${card.name}, ${
                card.variableCost ? 'coste variable' : `coste ${shownCost} de Poder`
              }, ${typeLabel}${strength !== undefined ? `, Fuerza ${strength}` : ''}`,
            }
          : {})}
        className={`group relative block w-full aspect-[63/88] rounded-[11px] overflow-hidden select-none transition-all duration-200 bg-[#1B140C] ${
          onClick && !disabled ? 'cursor-pointer hover:-translate-y-2' : ''
        } ${dimmed ? 'opacity-45 grayscale-[35%]' : ''} ${highlighted ? '-translate-y-1.5' : ''}`}
        style={{
          boxShadow: highlighted
            ? '0 0 0 2.5px #F7D47A, 0 12px 26px rgba(0,0,0,0.8)'
            : `0 8px 18px rgba(0,0,0,0.72), inset 0 0 0 1px ${style.frameBorder}66`,
        }}
      >
        <ReliableCardImage
          src={fullImg}
          alt={card.name}
          cardName={card.name}
          subtitle={typeLabel}
        />

        {/* Minimal floating badge ONLY when discounted, unaffordable, or condition — top-right so cost hex & bottom strength shield stay 100% uncovered */}
        {isDiscounted && size !== 'inspect' && (
          <div className="pointer-events-none absolute top-1.5 right-1.5 z-20 px-1.5 py-0.5 rounded bg-[#1F1507]/92 border border-[#F5CE6B] text-[#FCE293] text-[9.5px] font-bold shadow">
            Coste {shownCost}
          </div>
        )}
        {!affordable && size === 'hand' && card.type !== 'condition' && card.type !== 'cheat' && (
          <div className="pointer-events-none absolute top-1.5 right-1.5 z-20 px-1.5 py-0.5 rounded bg-[#181016]/92 border border-red-400/60 text-[#F6B8B8] text-[9px] font-semibold shadow">
            Falta Poder
          </div>
        )}
        {size === 'hand' && card.type === 'condition' && (
          <div
            title="Carta de Condición reactiva: no se juega en tu turno, se activa automáticamente cuando un rival cumple su requisito."
            className="pointer-events-none absolute top-1.5 right-1.5 z-20 px-1.5 py-0.5 rounded bg-[#23180A]/94 border border-[#E6BD63]/80 text-[#F6D98B] text-[8.5px] font-semibold shadow"
          >
            Reactiva (turno rival)
          </div>
        )}
        {size === 'hand' && card.type === 'cheat' && (
          <div
            title="Carta de Trampa: se juega gratis inmediatamente después de tirar los dados para volver a lanzar uno."
            className="pointer-events-none absolute top-1.5 right-1.5 z-20 px-1.5 py-0.5 rounded bg-[#1B2B12]/94 border border-[#A3E635]/80 text-[#D9F99D] text-[8.5px] font-semibold shadow"
          >
            Trampa (tras tirar)
          </div>
        )}
        {card.isHypnotizedHero && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 rounded bg-[#3A1019]/95 border border-[#F5CE6B]/85 text-[#FCE293] text-[10px] font-display font-bold tracking-wider text-center shadow">
            ALIADO HIPNOTIZADO · Fuerza {strength ?? card.strength ?? 1}
          </div>
        )}
        {card.trapped && (
          <div className="pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 z-20 py-1 rounded bg-[#450A0A]/94 border border-[#FCA5A5] text-[#FEE2E2] text-[10px] font-display font-bold tracking-[0.16em] text-center shadow">
            TITÁN ATRAPADO
          </div>
        )}
        {card.trapArmed && (
          <div className="pointer-events-none absolute inset-x-2 bottom-2 z-20 py-1 rounded bg-[#5F131A]/95 border border-[#F0CF7A]/90 text-[#F6DC92] text-[9.5px] font-display font-bold tracking-wider text-center shadow">
            TRAMPA ARMADA
          </div>
        )}
        {card.isWicket && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 rounded bg-[#6E1028]/95 border border-[#F5CE6B]/85 text-[#FFF2D4] text-[10px] font-display font-bold tracking-wider text-center shadow">
            ARCO DE CROQUET · Fuerza {strength ?? card.strength ?? 1}
          </div>
        )}
      </Wrapper>
    );
  }

  const isInspect = size === 'inspect';
  const isModal = size === 'modal';
  const artHeight = isInspect ? 'h-44' : isModal ? 'h-24' : 'h-[78px]';
  const cardMinH = isInspect ? 'min-h-[390px]' : isModal ? 'min-h-[205px]' : 'min-h-[188px]';

  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      {...(onClick
        ? {
            type: 'button' as const,
            disabled,
            onClick,
            'aria-label': `${card.name}, coste ${shownCost} de Poder, ${typeLabel}${
              strength !== undefined ? `, Fuerza ${strength}` : ''
            }`,
          }
        : {})}
      className={`group relative w-full flex flex-col text-left rounded-[11px] p-[5px] select-none transition-all duration-200 ${cardMinH} ${
        onClick && !disabled ? 'cursor-pointer hover:-translate-y-2' : ''
      } ${dimmed ? 'opacity-45' : ''} ${highlighted ? '-translate-y-1.5' : ''}`}
      style={{
        backgroundColor: card.type === 'curse' ? '#19543C' : style.frameBg,
        boxShadow: highlighted
          ? `0 0 0 2px #F7D47A, 0 12px 24px rgba(0,0,0,0.75)`
          : `0 6px 16px rgba(0,0,0,0.65), inset 0 0 0 1.5px ${
              card.type === 'curse' ? '#6EE7B7' : style.frameBorder
            }88`,
      }}
    >
      {/* Inner Card Face */}
      <div className="relative flex-1 flex flex-col rounded-[7px] overflow-hidden bg-[#F3EAD4] border border-[#2B1F14]/50">
        {/* TOP-LEFT ICONIC HEXAGONAL POWER COST MEDALLION */}
        <div className="absolute top-1 left-1 z-20">
          <PowerHexBadge
            cost={shownCost}
            affordable={affordable}
            size={isInspect ? 'lg' : 'md'}
          />
        </div>

        {/* TOP ARTWORK WINDOW */}
        <div
          className={`relative w-full ${artHeight} shrink-0 bg-cover bg-no-repeat overflow-hidden border-b-2`}
          style={{
            backgroundImage: `url(${art.img})`,
            backgroundPosition: art.pos,
            backgroundSize: art.zoom ?? '160%',
            borderColor: style.frameBorder,
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, rgba(12,9,16,0.22) 0%, ${art.tint} 55%, rgba(16,11,20,0.55) 100%)`,
            }}
          />
          {/* Subtle storybook corner vignette & thematic emblem */}
          <div className="absolute right-1.5 bottom-1.5 z-10 opacity-95">
            <CardEmblemWatermark emblem={art.emblem} light />
          </div>
          {!affordable && size === 'hand' && (
            <div className="absolute top-1.5 right-1.5 z-10 px-1.5 py-0.5 rounded bg-[#1A1218]/85 text-[#F2B5B5] text-[9px] font-semibold tracking-wide">
              Falta Poder
            </div>
          )}
        </div>

        {/* ORNATE NAMEPLATE RIBBON */}
        <div
          className="relative z-10 px-2 py-1 text-center border-b border-[#C8A253]/50 shadow-sm"
          style={{ backgroundColor: card.type === 'curse' ? '#0F3325' : style.ribbonBg }}
        >
          <div
            className={`font-display font-bold tracking-wide text-[#FAF2DE] leading-tight truncate ${
              isInspect ? 'text-base py-0.5' : 'text-[11px]'
            }`}
          >
            {card.name}
          </div>
        </div>

        {/* WARM ANTIQUE PARCHMENT RULES BOX */}
        <div className="relative flex-1 flex flex-col justify-between px-2.5 py-2 bg-gradient-to-b from-[#F6EEDB] to-[#EAE0C7] text-[#231A12]">
          <p
            className={`leading-snug text-[#2D2218] ${
              isInspect
                ? 'text-sm leading-relaxed'
                : isModal
                  ? 'text-[11.5px] line-clamp-4'
                  : 'text-[10.5px] line-clamp-3'
            } ${strength !== undefined ? (isInspect ? 'pl-11' : 'pl-9') : ''}`}
          >
            {card.description}
          </p>

          {/* BOTTOM-LEFT SCULPTED STRENGTH SHIELD (ALLIES) */}
          {strength !== undefined && (
            <div className="absolute bottom-1.5 left-1.5 z-20">
              <StrengthShieldBadge strength={strength} size={isInspect ? 'lg' : 'md'} />
            </div>
          )}
        </div>

        {/* BOTTOM INLAID CARD TYPE FOOTER STRIP */}
        <div
          className="px-2 py-0.5 text-center border-t border-[#C8A253]/40"
          style={{ backgroundColor: card.type === 'curse' ? '#0A251A' : style.typeBg }}
        >
          <span
            className={`font-display font-semibold tracking-[0.16em] uppercase ${
              isInspect ? 'text-[11px]' : 'text-[9px]'
            }`}
            style={{ color: card.type === 'curse' ? '#8CF2C4' : style.accentText }}
          >
            {typeLabel}
          </span>
        </div>
      </div>
    </Wrapper>
  );
}

export interface FateCardViewProps {
  card: FateCardInstance;
  effectiveStrength?: number;
  selected?: boolean;
  size?: 'board' | 'modal' | 'inspect';
  onClick?: () => void;
  canRemoveDisguise?: boolean;
  onRemoveDisguise?: () => void;
}

/**
 * Authentic physical Villainous Fate Card component:
 * - Renders official scanned Fate card artwork when available in ASSETS.fullCardImages
 * - Shows stored Power (Little John / Steal from the Rich) and Clever Disguise badges clearly
 */
export function FateCardView({
  card,
  effectiveStrength,
  selected = false,
  size = 'modal',
  onClick,
  canRemoveDisguise = false,
  onRemoveDisguise,
}: FateCardViewProps) {
  const fullImg = ASSETS.fullCardImages[card.defId];
  const art = getFateCardArtSpec(card.defId);
  const strength = effectiveStrength ?? card.strength;
  const typeLabel =
    card.type === 'hero'
      ? 'HÉROE'
      : card.type === 'prince'
        ? 'PRÍNCIPE'
        : card.type === 'item'
          ? 'OBJETO'
          : 'EFECTO';
  const isDisguised = isHeroProtectedByDisguise(card);
  const isTaunted = isHeroTaunted(card);
  const pixieCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'pixie_dust_attach'
  ).length;
  const swordCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'sword_of_truth_attach'
  ).length;
  const wishCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'wish_attach'
  ).length;
  const dingleCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'dinglehopper_attach'
  ).length;
  const snarfCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'snarfblat_attach'
  ).length;
  const medallionCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'medallion_attach'
  ).length;
  const pickaxeCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'pickaxe_attach'
  ).length;
  const wishingWellCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'wishing_well_attach'
  ).length;
  const prophecyCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'prophecy_attach'
  ).length;
  const fryingPanCount = (card.attachedItems ?? []).filter(
    (i) => i.effectKey === 'frying_pan_attach'
  ).length;
  const hasRafikisStick = (card.attachedItems ?? []).some(
    (i) => i.effectKey === 'rafikis_stick'
  );
  const hasForceField = (card.attachedItems ?? []).some(
    (i) => i.effectKey === 'syn_force_field'
  );
  const zeroPointEnergies = card.zeroPointEnergies ?? [];
  const mortalityPotions = card.mortalityPotions ?? [];
  const frogForms = card.frogForms ?? [];
  const bindingContracts = card.bindingContracts ?? [];
  const contractShortNames = ['Guarida', 'Barco', 'Costa', 'Palacio'];
  const contractLabels = bindingContracts.map((bc) => {
    const tIdx = getBindingContractTargetLocIdx(bc);
    return tIdx !== null ? contractShortNames[tIdx] ?? 'Locación' : bc.name;
  });
  const stolenItems = card.stolenItems ?? [];
  const storedPower = card.storedPower ?? 0;

  // Compact physical Fate Hero card protruding above & overlapping the top of a Realm location!
  if (size === 'board') {
    // AUTHENTIC OFFICIAL FULL-ART FATE CARD ON THE BOARD
    if (fullImg) {
      const strengthChanged =
        strength !== undefined && card.strength !== undefined && strength !== card.strength;
      const firstAttachedDefId =
        card.attachedItems?.[0]?.defId ??
        zeroPointEnergies[0]?.defId ??
        stolenItems[0]?.defId ??
        bindingContracts[0]?.defId ??
        mortalityPotions[0]?.defId ??
        frogForms[0]?.defId;
      const peekItemImg = firstAttachedDefId ? ASSETS.fullCardImages[firstAttachedDefId] : undefined;
      const peekAlt =
        card.attachedItems?.[0]?.name ??
        zeroPointEnergies[0]?.name ??
        stolenItems[0]?.name ??
        bindingContracts[0]?.name ??
        mortalityPotions[0]?.name ??
        frogForms[0]?.name ??
        'Objeto vinculado';

      return (
        <div className="relative flex flex-col items-center w-full">
          <div className="relative w-full">
            {/* Attached Fate Item, Stolen Villain Item, or Binding Contract peeking out behind Hero */}
            {peekItemImg && (
              <img
                src={peekItemImg}
                alt={peekAlt}
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute -top-2 -right-2.5 w-[74%] aspect-[63/88] rounded-[7px] object-cover rotate-[9deg] border border-[#F5CE6B] shadow-[0_6px_16px_rgba(0,0,0,0.8)] opacity-95 z-0"
              />
            )}

            <button
              type="button"
              onClick={onClick}
              aria-label={`Héroe ${card.name}, Fuerza ${strength ?? 1}${
                storedPower > 0 ? `, retiene ${storedPower} Poder` : ''
              }${isDisguised ? ', protegido por Disfraz Astuto' : ''}${
                isTaunted ? ', tiene Burla (prioridad)' : ''
              }${pixieCount > 0 ? `, con Polvo de Hadas (+${pixieCount * 2})` : ''}${
                swordCount > 0
                  ? `, con Espada de la Verdad (+${swordCount * 2} Fuerza, +${swordCount * 2} coste Maldiciones)`
                  : ''
              }${wishCount > 0 ? `, con Deseo (+${wishCount * 2})` : ''}${
                dingleCount > 0 ? `, con Cachivache (-${dingleCount} Poder al mover)` : ''
              }${snarfCount > 0 ? `, con Pipatrompeta (+${snarfCount * 3} coste Contrato)` : ''}${
                bindingContracts.length > 0
                  ? `, Contrato Vinculante hacia ${contractLabels.join(', ')}`
                  : ''
              }${
                stolenItems.length > 0
                  ? `, tiene robado: ${stolenItems.map((i) => i.name).join(', ')}`
                  : ''
              }`}
              className="group relative z-10 w-full aspect-[63/88] rounded-[8px] overflow-hidden select-none transition-transform duration-150 hover:-translate-y-1 hover:scale-[1.03] bg-[#F3EBDA] cursor-pointer block"
              style={{
                boxShadow: isTaunted
                  ? '0 10px 22px rgba(0,0,0,0.85), 0 0 0 2px #F43F5E'
                  : swordCount > 0
                    ? '0 10px 22px rgba(0,0,0,0.85), 0 0 0 2px #38BDF8'
                    : bindingContracts.length > 0
                      ? '0 10px 22px rgba(0,0,0,0.85), 0 0 0 2px #D88CFF'
                      : stolenItems.length > 0
                        ? '0 10px 22px rgba(0,0,0,0.85), 0 0 0 2px #F59E0B'
                        : isDisguised
                          ? '0 10px 22px rgba(0,0,0,0.85), 0 0 0 2px #C084FC'
                          : '0 10px 22px rgba(0,0,0,0.85), 0 0 0 1.5px #D6BA82',
              }}
            >
              <ReliableCardImage
                src={fullImg}
                alt={card.name}
                cardName={card.name}
                subtitle={typeLabel}
                tone="fate"
              />
              {storedPower > 0 && (
                <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#211505]/94 border border-[#F5CE6B] text-[#FCE39A] text-[9.5px] font-bold tabular-nums shadow">
                  +{storedPower} Poder
                </div>
              )}
              {strengthChanged && strength !== undefined && card.defId !== 'tet_f_torta_bebe' && (
                <div className="pointer-events-none absolute top-1 left-1 z-20 px-1.5 py-0.5 rounded bg-[#1F160A]/94 border border-[#F5CE6B] text-[#FCE39A] text-[9.5px] font-bold tabular-nums shadow">
                  Fuerza {strength}
                </div>
              )}
              {(card.lotsoStrengthTokens ?? 0) > 0 && (
                <div
                  className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#7F1D1D]/95 border border-[#FCA5A5] text-[#FEE2E2] text-[9px] font-bold tabular-nums shadow"
                  title={`${pluralize(card.lotsoStrengthTokens ?? 0, 'ficha', 'fichas')} de reducción de Fuerza`}
                >
                  -{card.lotsoStrengthTokens}
                </div>
              )}
              {card.isKronkAsHero && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-1 py-0.5 bg-[#3A104B]/95 border-t border-[#E5B9FF] text-[#F5E8FF] text-[8px] font-display font-bold tracking-wider text-center shadow">
                  KRONK HÉROE · {card.kronkPower ?? 3}⚡
                </div>
              )}
              {card.trapped && (
                <div
                  className="pointer-events-none absolute bottom-1 right-1 z-30 flex items-center gap-0.5 rounded-t-full rounded-b-sm overflow-hidden border border-[#E6C87F] bg-[#2C3346]/95 shadow-[0_3px_10px_rgba(0,0,0,0.9)]"
                  title="Atrapado — habilidad de Héroe anulada"
                  aria-label="Héroe Atrapado"
                >
                  <div className="w-6 h-7 overflow-hidden shrink-0">
                    <img
                      src={ASSETS.ladyTremaineTrappedToken}
                      alt="Atrapado"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[45%_72%] scale-[2.45]"
                    />
                  </div>
                </div>
              )}
              {card.effectKey === 'yzma_kid_shield' && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-1 py-0.5 bg-[#1F2D4A]/95 border-t border-[#93C5FD] text-[#E0F2FE] text-[8px] font-display font-bold tracking-wider text-center shadow">
                  ESCUDO
                </div>
              )}
              {card.effectKey === 'yzma_bucky' && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-1 py-0.5 bg-[#3F2A12]/95 border-t border-[#FCD34D] text-[#FEF3C7] text-[8px] font-display font-bold tracking-wider text-center shadow">
                  SIN KRONK
                </div>
              )}
              {pixieCount > 0 && (
                <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#2A1F06]/94 border border-[#F5CE6B] text-[#FCE39A] text-[8.5px] font-bold shadow">
                  Polvo +{pixieCount * 2}
                </div>
              )}
              {wishCount > 0 && (
                <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#14253B]/94 border border-[#7DD3FC] text-[#E0F2FE] text-[8.5px] font-bold shadow">
                  Deseo +{wishCount * 2}
                </div>
              )}
              {dingleCount > 0 && (
                <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#2B153E]/94 border border-[#D88CFF] text-[#F5E8FF] text-[8px] font-bold shadow">
                  Cachivache (-{dingleCount})
                </div>
              )}
              {snarfCount > 0 && (
                <div className="pointer-events-none absolute top-1 left-1 z-20 px-1.5 py-0.5 rounded bg-[#1F160A]/94 border border-[#F5CE6B] text-[#FCE39A] text-[8px] font-bold shadow">
                  Pipatrompeta (+{snarfCount * 3})
                </div>
              )}
              {card.sizeState === 'shrunk' && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#13293D]/92 border border-[#7DD3FC]/80 text-[#E0F2FE] text-[8.5px] font-bold text-center shadow">
                  Encogido (-2)
                </div>
              )}
              {card.sizeState === 'enlarged' && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#4A121F]/92 border border-[#FDA4AF]/80 text-[#FFE4E6] text-[8.5px] font-bold text-center shadow">
                  Agrandado (+2)
                </div>
              )}
              {isTaunted && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#6E1022]/94 border border-[#FDA4AF]/90 text-[#FFE4E6] text-[8.5px] font-bold text-center shadow">
                  ¡Burla! (Prioridad)
                </div>
              )}
              {swordCount > 0 && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#0C2538]/94 border border-[#7DD3FC]/90 text-[#E0F2FE] text-[8.5px] font-bold text-center shadow">
                  Espada +{swordCount * 2} (+{swordCount * 2} Mald.)
                </div>
              )}
              {bindingContracts.length > 0 && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 px-1 py-0.5 rounded bg-[#361052]/95 border border-[#E8B8FF]/90 text-[#F7E8FF] text-[8px] font-bold text-center truncate shadow">
                  Contrato → {contractLabels.join(', ')}
                </div>
              )}
              {stolenItems.length > 0 && bindingContracts.length === 0 && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 px-1 py-0.5 rounded bg-[#3A1607]/94 border border-[#F5CE6B]/90 text-[#FCE293] text-[8px] font-bold text-center truncate shadow">
                  Robado: {stolenItems.map((i) => i.name).join(', ')}
                </div>
              )}
              {stolenItems.length > 0 && bindingContracts.length > 0 && (
                <div className="pointer-events-none absolute bottom-5 inset-x-1 z-20 px-1 py-0.5 rounded bg-[#3A1607]/94 border border-[#F5CE6B]/90 text-[#FCE293] text-[7.5px] font-bold text-center truncate shadow">
                  {stolenItems.map((i) => i.name).join(', ')}
                </div>
              )}
              {medallionCount > 0 && (
                <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#2A1D06]/94 border border-[#F5CE6B] text-[#FCE39A] text-[8.5px] font-bold shadow">
                  Medallón +{medallionCount * 2}
                </div>
              )}
              {pickaxeCount > 0 && (
                <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#2A1D06]/94 border border-[#F5CE6B] text-[#FCE39A] text-[8.5px] font-bold shadow">
                  Pico +{pickaxeCount * 2}
                </div>
              )}
              {wishingWellCount > 0 && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#210A2E]/95 border border-[#BEF264]/90 text-[#ECFCCB] text-[8px] font-bold text-center shadow">
                  Pozo (-{wishingWellCount} Veneno al mover)
                </div>
              )}
              {prophecyCount > 0 && (
                <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#3D150A]/94 border border-[#F59E42] text-[#FDE6B8] text-[8.5px] font-bold shadow">
                  Profecía +{prophecyCount * 3}
                </div>
              )}
              {fryingPanCount > 0 && (
                <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#3D0B1B]/94 border border-[#EAB308] text-[#FDE68A] text-[8.5px] font-bold shadow">
                  Sartén +{fryingPanCount}
                </div>
              )}
              {hasRafikisStick && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#3E240B]/95 border border-[#F59E42]/90 text-[#FFF0D4] text-[8px] font-bold text-center shadow">
                  Bastón (Escudo 1 golpe)
                </div>
              )}
              {hasForceField && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#0C2942]/95 border border-[#60A5FA]/90 text-[#DBEAFE] text-[8px] font-bold text-center shadow">
                  Campo de Fuerza (Escudo)
                </div>
              )}
              {zeroPointEnergies.length > 0 && (
                <div className="pointer-events-none absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-[#0E2438]/95 border border-[#38BDF8]/90 text-[#BAE6FD] text-[8px] font-bold shadow">
                  Punto Cero (-{zeroPointEnergies.length * 2})
                </div>
              )}
              {mortalityPotions.length > 0 && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#0A2B3D]/95 border border-[#7DD3FC]/90 text-[#E0F2FE] text-[8px] font-bold text-center shadow">
                  Poción Mortalidad (Titanes a salvo)
                </div>
              )}
              {frogForms.length > 0 && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#0B2E1A]/95 border border-[#86EFAC]/90 text-[#DCFCE7] text-[8px] font-bold text-center shadow">
                  Forma de Rana (-{frogForms.length * 2})
                </div>
              )}
              {isDisguised && (
                <div className="pointer-events-none absolute bottom-1 inset-x-1 z-20 py-0.5 rounded bg-[#2B153E]/92 border border-[#D8B4FE]/80 text-[#F5E8FF] text-[8.5px] font-bold text-center shadow">
                  Disfraz Astuto
                </div>
              )}
            </button>
          </div>

          {/* Clever Disguise removal button ("At any time, Prince John may pay 2 Power to discard Clever Disguise.") */}
          {isDisguised && onRemoveDisguise && (
            <button
              type="button"
              disabled={!canRemoveDisguise}
              onClick={(e) => {
                e.stopPropagation();
                onRemoveDisguise();
              }}
              className="relative z-20 mt-1 w-full py-1 px-1.5 rounded bg-[#3B1E54] hover:bg-[#532B75] disabled:opacity-45 text-[#F6E9FF] text-[9px] font-bold tracking-wide transition-colors cursor-pointer disabled:cursor-not-allowed shadow-md border border-[#C084FC]/60"
            >
              Quitar Disfraz (-2)
            </button>
          )}
        </div>
      );
    }

    const isPan = card.effectKey === 'peter_pan_target';
    return (
      <div
        className="group relative w-full text-left rounded-[9px] p-[3px] transition-transform duration-150 hover:-translate-y-0.5"
        style={{
          backgroundColor: isPan ? '#F7E7BD' : '#F3EBDA',
          boxShadow: isPan
            ? '0 8px 18px rgba(0,0,0,0.75), 0 0 0 1.5px #E5AE3C'
            : isDisguised
              ? '0 8px 18px rgba(0,0,0,0.75), 0 0 0 1.5px #9F7AEA'
              : '0 8px 18px rgba(0,0,0,0.75), inset 0 0 0 1px #B89D6D',
        }}
      >
        <button
          type="button"
          onClick={onClick}
          aria-label={`Héroe ${card.name}, Fuerza ${strength ?? 1}`}
          className="w-full text-left rounded-[6px] overflow-hidden border border-[#B89D6D]/70 bg-[#FAF4E5] text-[#221911] cursor-pointer block"
        >
          <div
            className="relative h-10 w-full bg-cover bg-no-repeat border-b border-[#C7A972]"
            style={{
              backgroundImage: `url(${art.img})`,
              backgroundPosition: art.pos,
              backgroundSize: art.zoom ?? '180%',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#241A10]/70 via-transparent to-transparent" />
            <div className="absolute bottom-0.5 left-1.5 right-8 font-display text-[10.5px] font-bold text-[#FFF9EB] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] truncate">
              {card.name}
            </div>
            {storedPower > 0 && (
              <div className="absolute top-0.5 right-1 px-1.5 py-[1px] rounded bg-[#211505]/92 border border-[#F5CE6B] text-[#FCE39A] text-[9px] font-bold tabular-nums shadow">
                +{storedPower} Poder
              </div>
            )}
            {strength !== undefined && (
              <div className="absolute -bottom-3 right-1 z-20">
                <StrengthShieldBadge strength={strength} isFate size="sm" />
              </div>
            )}
          </div>

          <div className="px-2 py-1 bg-[#F6EEDB] flex items-center justify-between gap-1">
            <span className="text-[9.5px] text-[#4C3B28] truncate pr-6">
              {isDisguised ? 'Disfraz Astuto: no puede ser vencido' : card.description}
            </span>
          </div>
          <div className="bg-[#DFD2B5] px-2 py-0.5 text-center border-t border-[#C4AE84]">
            <span className="font-display text-[8px] font-bold tracking-[0.15em] text-[#4E3B22]">
              {isDisguised ? 'HÉROE · DISFRAZADO' : 'HÉROE · CUBRE ACCIONES'}
            </span>
          </div>
        </button>

        {isDisguised && onRemoveDisguise && (
          <button
            type="button"
            disabled={!canRemoveDisguise}
            onClick={(e) => {
              e.stopPropagation();
              onRemoveDisguise();
            }}
            className="mt-1 w-full py-1 px-2 rounded bg-[#3B1E54] hover:bg-[#4F2A70] disabled:opacity-45 text-[#F6E9FF] text-[9.5px] font-bold tracking-wide transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            Quitar Disfraz (-2 Poder)
          </button>
        )}
      </div>
    );
  }

  // AUTHENTIC FULL-ART OFFICIAL FATE CARD RENDERING (modal, inspect)
  if (fullImg) {
    const Wrapper = onClick ? 'button' : 'div';
    return (
      <Wrapper
        {...(onClick
          ? {
              type: 'button' as const,
              onClick,
              'aria-pressed': selected,
              'aria-label': `${card.name}, ${typeLabel}${
                strength !== undefined ? `, Fuerza ${strength}` : ''
              }`,
            }
          : {})}
        className={`group relative block w-full aspect-[63/88] rounded-[11px] overflow-hidden select-none transition-all duration-150 bg-[#F3EBDA] ${
          onClick ? 'cursor-pointer hover:-translate-y-1' : ''
        }`}
        style={{
          boxShadow: selected
            ? '0 0 0 3px #E8B84B, 0 12px 24px rgba(0,0,0,0.75)'
            : '0 8px 18px rgba(0,0,0,0.65), inset 0 0 0 1px #B89D6D',
        }}
      >
        <ReliableCardImage
          src={fullImg}
          alt={card.name}
          cardName={card.name}
          subtitle={typeLabel}
          tone="fate"
        />
        {storedPower > 0 && (
          <div className="pointer-events-none absolute top-2 right-2 z-20 px-2 py-0.5 rounded bg-[#221606]/92 border border-[#F5CE6B] text-[#FCE39A] text-xs font-bold tabular-nums shadow">
            Poder retenido: {storedPower}
          </div>
        )}
        {(card.lotsoStrengthTokens ?? 0) > 0 && (
          <div className="pointer-events-none absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-[#7F1D1D]/95 border border-[#FCA5A5] text-[#FEE2E2] text-xs font-bold tabular-nums shadow">
            -{card.lotsoStrengthTokens} Fuerza
          </div>
        )}
        {card.sizeState === 'shrunk' && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 rounded bg-[#13293D]/92 border border-[#7DD3FC]/80 text-[#E0F2FE] text-[10.5px] font-bold text-center shadow">
            Encogido (-2 Fuerza)
          </div>
        )}
        {card.sizeState === 'enlarged' && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 rounded bg-[#4A121F]/92 border border-[#FDA4AF]/80 text-[#FFE4E6] text-[10.5px] font-bold text-center shadow">
            Agrandado (+2 Fuerza)
          </div>
        )}
        {pixieCount > 0 && (
          <div className="pointer-events-none absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-[#221606]/92 border border-[#F5CE6B] text-[#FCE39A] text-xs font-bold shadow">
            Polvo de Hadas (+{pixieCount * 2})
          </div>
        )}
        {wishCount > 0 && (
          <div className="pointer-events-none absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-[#14253B]/92 border border-[#7DD3FC] text-[#E0F2FE] text-xs font-bold shadow">
            Deseo (+{wishCount * 2})
          </div>
        )}
        {dingleCount > 0 && (
          <div className="pointer-events-none absolute top-2 right-2 z-20 px-2 py-0.5 rounded bg-[#2B153E]/94 border border-[#D88CFF] text-[#F5E8FF] text-xs font-bold shadow">
            Cachivache (-{dingleCount} Poder al mover)
          </div>
        )}
        {snarfCount > 0 && (
          <div className="pointer-events-none absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-[#221606]/94 border border-[#F5CE6B] text-[#FCE39A] text-xs font-bold shadow">
            Pipatrompeta (+{snarfCount * 3} Contrato)
          </div>
        )}
        {bindingContracts.length > 0 && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 px-2 rounded bg-[#361052]/95 border border-[#E8B8FF] text-[#F7E8FF] text-[10.5px] font-bold text-center shadow">
            Contrato Vinculante → {contractLabels.join(', ')}
          </div>
        )}
        {stolenItems.length > 0 && bindingContracts.length === 0 && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 px-2 rounded bg-[#3A1607]/94 border border-[#F5CE6B] text-[#FCE293] text-[10.5px] font-bold text-center shadow">
            {stolenItems[0]?.defId.startsWith('df_') ? 'En poder: ' : 'Robado: '}
            {stolenItems.map((i) => i.name).join(', ')}
          </div>
        )}
        {frogForms.length > 0 && (
          <div className="pointer-events-none absolute top-2 right-2 z-20 px-2 py-0.5 rounded bg-[#0B2E1A]/95 border border-[#86EFAC] text-[#DCFCE7] text-xs font-bold shadow">
            Forma de Rana (-{frogForms.length * 2})
          </div>
        )}
        {prophecyCount > 0 && (
          <div className="pointer-events-none absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-[#3D150A]/94 border border-[#F59E42] text-[#FDE6B8] text-xs font-bold shadow">
            Profecía (+{prophecyCount * 3})
          </div>
        )}
        {fryingPanCount > 0 && (
          <div className="pointer-events-none absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-[#3D0B1B]/94 border border-[#EAB308] text-[#FDE68A] text-xs font-bold shadow">
            Sartén (+{fryingPanCount} Fuerza)
          </div>
        )}
        {hasRafikisStick && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 rounded bg-[#3E240B]/95 border border-[#F59E42] text-[#FFF0D4] text-[10.5px] font-bold text-center shadow">
            Bastón de Rafiki (absorbe 1 derrota)
          </div>
        )}
        {hasForceField && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 rounded bg-[#0C2942]/95 border border-[#60A5FA] text-[#DBEAFE] text-[10.5px] font-bold text-center shadow">
            Campo de Fuerza (absorbe 1 derrota)
          </div>
        )}
        {zeroPointEnergies.length > 0 && (
          <div className="pointer-events-none absolute top-2 right-2 z-20 px-2 py-0.5 rounded bg-[#0E2438]/95 border border-[#38BDF8] text-[#BAE6FD] text-xs font-bold shadow">
            Punto Cero (-{zeroPointEnergies.length * 2} · inmovilizado)
          </div>
        )}
        {isTaunted && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 rounded bg-[#6E1022]/94 border border-[#FDA4AF] text-[#FFE4E6] text-[10.5px] font-bold text-center shadow">
            ¡Burla! Debe vencerse primero
          </div>
        )}
        {isDisguised && (
          <div className="pointer-events-none absolute bottom-2 inset-x-2 z-20 py-1 rounded bg-[#2B153E]/92 border border-[#C59BFF] text-[#F5E8FF] text-[10.5px] font-bold text-center shadow">
            Protegido por Disfraz Astuto
          </div>
        )}
      </Wrapper>
    );
  }

  const isInspect = size === 'inspect';
  const artHeight = isInspect ? 'h-44' : 'h-24';
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      {...(onClick
        ? {
            type: 'button' as const,
            onClick,
            'aria-pressed': selected,
            'aria-label': `${card.name}, ${typeLabel}${
              strength !== undefined ? `, Fuerza ${strength}` : ''
            }`,
          }
        : {})}
      className={`group relative w-full flex flex-col text-left rounded-[11px] p-[5px] select-none transition-all duration-150 ${
        onClick ? 'cursor-pointer hover:-translate-y-1' : ''
      }`}
      style={{
        backgroundColor: '#F3EBDA',
        boxShadow: selected
          ? '0 0 0 2.5px #E8B84B, 0 12px 24px rgba(0,0,0,0.7)'
          : '0 6px 16px rgba(0,0,0,0.6), inset 0 0 0 1px #B89D6D',
      }}
    >
      <div className="relative flex-1 flex flex-col rounded-[7px] overflow-hidden border border-[#B59865] bg-[#FAF4E6]">
        {/* Top sunlit storybook artwork */}
        <div
          className={`relative w-full ${artHeight} shrink-0 bg-cover bg-no-repeat border-b-2 border-[#C8A253]`}
          style={{
            backgroundImage: `url(${art.img})`,
            backgroundPosition: art.pos,
            backgroundSize: art.zoom ?? '170%',
          }}
        >
          <div className="absolute inset-0" style={{ backgroundColor: art.tint }} />
          <div className="absolute right-1.5 bottom-1.5">
            <CardEmblemWatermark emblem={art.emblem} />
          </div>
        </div>

        {/* Warm ivory-gold Nameplate */}
        <div className="px-2.5 py-1 text-center bg-[#E7DAC0] border-b border-[#C4A874]">
          <div
            className={`font-display font-bold tracking-wide text-[#241A10] truncate ${
              isInspect ? 'text-base py-0.5' : 'text-xs'
            }`}
          >
            {card.name}
          </div>
        </div>

        {/* Parchment rules box */}
        <div className="relative flex-1 px-3 py-2.5 bg-gradient-to-b from-[#FAF4E5] to-[#EFE5CE] text-[#281E14] min-h-[72px]">
          <p
            className={`leading-snug ${
              isInspect ? 'text-sm leading-relaxed' : 'text-xs'
            } ${strength !== undefined ? (isInspect ? 'pl-11' : 'pl-9') : ''}`}
          >
            {card.description}
          </p>

          {strength !== undefined && (
            <div className="absolute bottom-1.5 left-1.5 z-20">
              <StrengthShieldBadge strength={strength} isFate size={isInspect ? 'lg' : 'md'} />
            </div>
          )}
        </div>

        {/* Bottom Footer */}
        <div className="px-2 py-0.5 text-center bg-[#DED0B2] border-t border-[#C4A874]">
          <span
            className={`font-display font-bold tracking-[0.18em] text-[#4D3B23] ${
              isInspect ? 'text-[11px]' : 'text-[9px]'
            }`}
          >
            {typeLabel}
          </span>
        </div>
      </div>
    </Wrapper>
  );
}
