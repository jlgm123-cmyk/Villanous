import React from 'react';
import type { PuppyToken as PuppyTokenData } from '../game/types';

/**
 * Exact saved PNG paths for the 4 official Puppy Token fronts uploaded by the user.
 * Note: the remaining 4 front variants (22 COUNTRYSIDE, 22 HELL HALL, 11/22 RADCLIFFE HOUSE)
 * and the crimson face-down back render as pixel-matched cream/crimson tiles.
 */
const REAL_TOKEN_PNGS: Record<string, string> = {
  '11_1': '/assets/villains/cruella/tokens/puppy_11_countryside.webp', // 11 COUNTRYSIDE
  '11_2': '/assets/villains/cruella/tokens/puppy_11_milk_farm.webp', // 11 MILK FARM
  '11_3': '/assets/villains/cruella/tokens/puppy_11_hell_hall.webp', // 11 HELL HALL
  '22_2': '/assets/villains/cruella/tokens/puppy_22_milk_farm.webp', // 22 MILK FARM
};

const LOCATION_LABELS_ES: Record<number, string[]> = {
  0: ['RADCLIFFE', 'HOUSE'],
  1: ['COUNTRYSIDE'],
  2: ['MILK', 'FARM'],
  3: ['HELL', 'HALL'],
};

interface PuppyTokenProps {
  token?: PuppyTokenData;
  faceDown?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  selected?: boolean;
  className?: string;
  onClick?: () => void;
  title?: string;
  badgeText?: string;
}

const SIZE_CLASSES: Record<NonNullable<PuppyTokenProps['size']>, string> = {
  xs: 'h-9 w-9 rounded-[6px]',
  sm: 'h-12 w-12 rounded-[7px]',
  md: 'h-16 w-16 rounded-[9px]',
  lg: 'h-24 w-24 rounded-[12px]',
};

/** Small leaping dalmatian silhouette matching the official token line-art */
function DalmatianLineArt({ stroke = '#c9ae80', className = '' }: { stroke?: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
      {/* Tail */}
      <path d="M47 18 C52 12, 56 8, 59 5" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      {/* Body & back */}
      <path
        d="M21 20 C25 17, 36 16, 45 19 C49 21, 51 27, 48 31 C45 34, 41 34, 39 30 C36 30, 31 32, 26 30"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Head */}
      <path
        d="M15 26 C11 26, 8 24, 9 20 C10 17, 13 15, 17 15 C21 15, 24 18, 24 22 C24 26, 20 29, 16 28"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ears */}
      <path d="M13 16 C11 11, 13 7, 18 7 C17 11, 17 14, 17 15" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="M21 16 C23 12, 26 10, 30 12 C28 15, 25 17, 23 18" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      {/* Legs */}
      <path d="M24 30 L17 37 C16 39, 19 41, 21 39 L26 33" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29 31 L24 39 C23 41, 26 42, 28 40 L32 33" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M45 31 L47 38 C48 40, 52 39, 51 36 L48 29" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      {/* Nose, eye & spots */}
      <circle cx="11.5" cy="21" r="1.4" fill={stroke} />
      <circle cx="17" cy="20" r="1.5" fill={stroke} />
      <circle cx="34" cy="23" r="2.2" stroke={stroke} strokeWidth="1.6" />
      <circle cx="42" cy="25" r="1.8" stroke={stroke} strokeWidth="1.5" />
      <circle cx="31" cy="27" r="1.2" stroke={stroke} strokeWidth="1.3" />
    </svg>
  );
}

export const PuppyTokenTile: React.FC<PuppyTokenProps> = ({
  token,
  faceDown = false,
  size = 'md',
  selected = false,
  className = '',
  onClick,
  title,
  badgeText,
}) => {
  const interactive = Boolean(onClick);
  const Wrapper: 'button' | 'div' = interactive ? 'button' : 'div';
  const showBack = faceDown || !token;
  const realPng = token ? REAL_TOKEN_PNGS[`${token.value}_${token.locationIndex}`] : undefined;
  const lines = token ? LOCATION_LABELS_ES[token.locationIndex] ?? [token.locationLabel] : [];

  const tooltip =
    title ??
    (showBack
      ? 'Ficha de Cachorro boca abajo (Suministro)'
      : `${token?.value} Cachorros · ${token?.locationLabel}`);

  return (
    <Wrapper
      type={interactive ? 'button' : undefined}
      onClick={onClick}
      title={tooltip}
      className={`relative shrink-0 overflow-hidden transition-transform ${SIZE_CLASSES[size]} ${
        selected
          ? 'ring-2 ring-amber-300 ring-offset-1 ring-offset-stone-950 scale-105 shadow-[0_0_16px_rgba(251,191,36,0.55)]'
          : 'ring-1 ring-black/30 shadow-[0_4px_10px_rgba(0,0,0,0.45)]'
      } ${interactive ? 'cursor-pointer hover:scale-105 active:scale-95' : ''} ${className}`}
    >
      {showBack ? (
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #d64545 0%, #b92d34 62%, #8e1c22 100%)',
          }}
        >
          {/* Sunburst rays */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full opacity-45"
            aria-hidden="true"
          >
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i * 360) / 16;
              const rad = (angle * Math.PI) / 180;
              const x1 = 50 + Math.cos(rad) * 28;
              const y1 = 50 + Math.sin(rad) * 28;
              const x2 = 50 + Math.cos(rad) * 44;
              const y2 = 50 + Math.sin(rad) * 44;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#f4d5b0"
                  strokeWidth={i % 2 === 0 ? 1.8 : 1.1}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
          <DalmatianLineArt stroke="#f5d9b5" className="relative z-10 h-[62%] w-[62%]" />
        </div>
      ) : realPng ? (
        <div className="relative flex h-full w-full items-center justify-center bg-[#f6f2e9]">
          <img
            src={realPng}
            alt={`${token.value} ${token.locationLabel}`}
            className="h-full w-full scale-[1.42] object-cover select-none"
            draggable={false}
          />
        </div>
      ) : (
        <div
          className="relative flex h-full w-full flex-col items-center justify-between bg-[#f6f2e9] text-[#1c1917]"
          style={{
            background:
              'linear-gradient(155deg, #fbf9f3 0%, #f5efe3 65%, #ebe2d2 100%)',
          }}
        >
          {/* Top row: number + dalmatian */}
          <div className="flex w-full items-center justify-between px-[9%] pt-[10%]">
            <span
              className={`font-serif font-extrabold leading-none tracking-tight text-[#1c1917] ${
                size === 'xs'
                  ? 'text-[13px]'
                  : size === 'sm'
                    ? 'text-[17px]'
                    : size === 'md'
                      ? 'text-[23px]'
                      : 'text-[34px]'
              }`}
            >
              {token.value}
            </span>
            <DalmatianLineArt
              stroke="#c9ae80"
              className={
                size === 'xs'
                  ? 'h-4 w-5'
                  : size === 'sm'
                    ? 'h-6 w-7'
                    : size === 'md'
                      ? 'h-8 w-9'
                      : 'h-12 w-14'
              }
            />
          </div>

          {/* Horizontal gold divider with circle endpoints */}
          <div className="flex w-[84%] items-center gap-0">
            <span
              className={`rounded-full border border-[#c9ae80] ${
                size === 'xs' ? 'h-1 w-1' : size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2'
              }`}
            />
            <span className="h-px flex-1 bg-[#c9ae80]" />
            <span
              className={`rounded-full border border-[#c9ae80] ${
                size === 'xs' ? 'h-1 w-1' : size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2'
              }`}
            />
          </div>

          {/* Location label */}
          <div
            className={`flex flex-col items-center justify-center pb-[9%] text-center font-serif font-semibold uppercase leading-[1.02] tracking-[0.04em] text-[#1c1917] ${
              size === 'xs'
                ? 'text-[4.8px]'
                : size === 'sm'
                  ? 'text-[6.2px]'
                  : size === 'md'
                    ? 'text-[8px]'
                    : 'text-[11px]'
            }`}
          >
            {lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>
      )}

      {badgeText && (
        <span className="absolute right-0.5 top-0.5 rounded bg-black/80 px-1 text-[9px] font-bold leading-tight text-amber-200">
          {badgeText}
        </span>
      )}
    </Wrapper>
  );
};
