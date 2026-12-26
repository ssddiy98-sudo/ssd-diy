interface BrushUnderlineProps {
  className?: string;
}

export function BrushUnderline({ className = '' }: BrushUnderlineProps) {
  return (
    <svg
      viewBox="0 0 180 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-3 pointer-events-none ${className}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M3 9.5C44 3.5 118 2.2 177 8.2"
        stroke="#F58220"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
