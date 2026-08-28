import { IllustrationProps } from './types';

export function Phase1S3Q7UserJourney({ className }: IllustrationProps) {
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
      {/* Road/path */}
      <path d="M8 48c0-8 8-16 16-16s16 8 16 16" />
      {/* Start point */}
      <circle cx="12" cy="48" r="4" />
      {/* Waypoints */}
      <circle cx="32" cy="32" r="4" />
      {/* End/destination */}
      <circle cx="52" cy="48" r="4" />
      {/* Destination flag */}
      <path d="M52 44v-8" />
      <path d="M48 40h8" />
      {/* Direction arrows on path */}
      <path d="M20 40l4-4 4 4" />
      <path d="M36 40l4-4 4 4" />
    </svg>
  );
}