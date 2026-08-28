import { IllustrationProps } from './types';

export function Phase2S4Q1BrandGuide({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Color palette base */}
      <rect x="8" y="20" width="48" height="36" rx="2" />
      {/* Palette handle */}
      <path d="M28 20V12a8 8 0 0 1 8-8" />
      {/* Color swatches */}
      <circle cx="20" cy="32" r="6" />
      <circle cx="32" cy="32" r="6" />
      <circle cx="44" cy="32" r="6" />
      <circle cx="26" cy="44" r="6" />
      <circle cx="38" cy="44" r="6" />
      {/* Brand mark / logo element */}
      <path d="M50 8l2 2 2-2-2-2-2 2z" />
      <path d="M54 12v4" />
    </svg>
  );
}