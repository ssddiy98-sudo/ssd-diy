import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'default' | 'light';
}

export function BrandLogo({ variant = 'default' }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
      aria-label="SSD. DIY COLORS Home"
    >
      <img
        src="/assets/aistudio/image_88dcee0d.png"
        alt="SSD. DIY COLORS logo"
        referrerPolicy="no-referrer"
        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover bg-white shrink-0 transition-transform duration-200 group-hover:scale-105 ${
          isLight ? 'ring-2 ring-white/25 shadow-sm' : 'ring-1 ring-[#102C59]/10 shadow-xs'
        }`}
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg sm:text-xl font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-[#102C59]'
          }`}
        >
          SSD<span className="text-[#F58220]">.</span>
        </span>
        <span
          className={`font-sans text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase ${
            isLight ? 'text-white/85' : 'text-[#F58220]'
          }`}
        >
          DIY COLORS
        </span>
      </span>
    </Link>
  );
}
