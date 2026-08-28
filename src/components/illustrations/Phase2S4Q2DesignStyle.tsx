import { IllustrationProps } from './types';

export function Phase2S4Q2DesignStyle({ className }: IllustrationProps) {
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
      {/* Pen / brush handle */}
      <path d="M12 52L28 28l8-8 8 8-16 24z" />
      {/* Pen tip */}
      <path d="M28 28L20 20" />
      <path d="M28 28L36 20" />
      {/* Style swirls */}
      <path d="M44 12c4 0 8 4 8 8s-4 8-8 8-8-4-8-8 4-8 8-8z" />
      <path d="M48 16c2 0 4 2 4 4s-2 4-4 4-4-2-4-4 2-4 4-4z" />
      {/* Decorative elements */}
      <path d="M8 16c2 4 6 6 10 4" />
      <path d="M8 24c2 2 4 2 6 0" />
    </svg>
  );
}