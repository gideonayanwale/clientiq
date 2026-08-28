import { IllustrationProps } from './types';

export function Phase1S2Q1ShortTermGoals({ className }: IllustrationProps) {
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
      {/* Target/goal circle */}
      <circle cx="32" cy="32" r="24" />
      <circle cx="32" cy="32" r="16" />
      <circle cx="32" cy="32" r="8" />
      {/* Arrow hitting center */}
      <path d="M8 56l16-20 8 8 12-16 8 8" />
    </svg>
  );
}