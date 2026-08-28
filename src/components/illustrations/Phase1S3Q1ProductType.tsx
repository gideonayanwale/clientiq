import { IllustrationProps } from './types';

export function Phase1S3Q1ProductType({ className }: IllustrationProps) {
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
      {/* Package/box base */}
      <path d="M12 20l20-8 20 8v32l-20 8-20-8V20z" />
      {/* Box seams */}
      <path d="M12 20l20 8 20-8" />
      <path d="M32 28v32" />
      {/* Label/tag */}
      <rect x="24" y="36" width="16" height="12" rx="1" />
      <path d="M28 40h8" />
      <path d="M28 44h8" />
      {/* Shipping arrow */}
      <path d="M52 12l-8 8 8 8" />
    </svg>
  );
}