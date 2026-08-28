import { IllustrationProps } from './types';

export function Phase1S2Q2LongTermGoals({ className }: IllustrationProps) {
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
      {/* Mountain peaks */}
      <path d="M4 56L20 28 28 40 36 24 44 44 52 32 60 56" />
      {/* Sun/horizon */}
      <circle cx="48" cy="16" r="8" />
      {/* Path going upward */}
      <path d="M16 56l4-8 4-4 4-8 4-4" />
    </svg>
  );
}