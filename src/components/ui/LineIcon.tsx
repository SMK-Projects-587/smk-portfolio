import type { ReactNode } from 'react';

// A 24×24 outline icon drawn in the current text colour; children are its paths
export default function LineIcon({
  children,
  className = 'size-5',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`shrink-0 fill-none stroke-current ${className}`}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}
