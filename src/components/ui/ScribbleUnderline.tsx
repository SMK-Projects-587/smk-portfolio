// Hand-drawn stroke under the script-font slogans. className sets the width.
export default function ScribbleUnderline({
  className,
}: {
  className: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 8"
      className={`mt-1 fill-none stroke-current ${className}`}
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M2 6C20 2 44 1 62 3" />
    </svg>
  );
}
