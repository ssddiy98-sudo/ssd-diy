interface BiIconProps {
  name: string;
  className?: string;
}

export function BiIcon({ name, className = '' }: BiIconProps) {
  return (
    <i
      className={`bi bi-${name} inline-flex items-center justify-center leading-none ${className}`}
      aria-hidden="true"
    />
  );
}
