import { IllustrationProps } from './types';

export function Phase1S1Q5ValueProposition({ className }: IllustrationProps) {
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
      {/* Gift box */}
      <rect x="16" y="24" width="32" height="28" rx="2" />
      {/* Box lid */}
      <path d="M14 24h36" />
      <path d="M32 24V12" />
      <circle cx="32" cy="8" r="3" />
      {/* Star burst */}
      <path d="M48 8l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1 2-4z" />
    </svg>
  );
}