import type { CSSProperties } from 'react';

// SMK's eight-point asterisk (the mark in the logo), drawn around (0, 0)
export const ASTERISK_PATH =
  'M0-15.9V15.9M-15.9 0H15.9M-10.32-10.32 10.32 10.32M10.32-10.32-10.32 10.32';

export default function Asterisk({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden
      viewBox="-17 -17 34 34"
      className={`stroke-olive fill-none ${className}`}
      style={style}
      strokeWidth="2"
    >
      <path d={ASTERISK_PATH} />
    </svg>
  );
}
