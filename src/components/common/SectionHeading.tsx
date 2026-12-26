import { BrushUnderline } from './BrushUnderline';

interface SectionHeadingProps {
  lead: string;
  accent?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  showLinePrefix?: boolean;
  className?: string;
}

export function SectionHeading({
  lead,
  accent,
  subtitle,
  align = 'left',
  showLinePrefix = false,
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'text-center mx-auto max-w-2xl' : ''} ${className}`}>
      <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102C59] leading-tight">
        {showLinePrefix && (
          <span
            className="inline-block w-6 h-0.5 bg-[#F58220] align-middle mr-3 rounded-full"
            aria-hidden="true"
          />
        )}
        <span>{lead}</span>
        {accent && (
          <>
            {' '}
            <span className="relative inline-block italic text-[#70258F] font-semibold">
              {accent}
              <BrushUnderline className="mt-0.5" />
            </span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-[#737373] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
