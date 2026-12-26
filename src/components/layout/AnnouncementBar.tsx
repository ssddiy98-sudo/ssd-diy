import { BRAND_INFO } from '../../data/siteContent';
import { BiIcon } from '../common/BiIcon';

export function AnnouncementBar() {
  return (
    <div className="bg-[#70258F] text-white text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 sm:gap-6 overflow-hidden mx-auto lg:mx-0">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium">
            <BiIcon name="gift-fill" className="text-[12px] text-[#F58220] shrink-0" />
            <span>Custom Orders Available</span>
          </span>
          <span className="hidden sm:inline text-white/35" aria-hidden="true">|</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap font-medium">
            <BiIcon name="palette-fill" className="text-[12px] text-[#F58220] shrink-0" />
            <span>Handmade &amp; DIY Craft Products</span>
          </span>
          <span className="hidden md:inline text-white/35" aria-hidden="true">|</span>
          <span className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap font-medium">
            <BiIcon name="stars" className="text-[12px] text-[#F58220] shrink-0" />
            <span>Bulk &amp; Return Gift Packs</span>
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SSD. DIY COLORS Instagram"
            className="text-white/85 hover:text-white transition-colors p-1"
          >
            <BiIcon name="instagram" className="text-sm" />
          </a>
          <a
            href={BRAND_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SSD. DIY COLORS YouTube"
            className="text-white/85 hover:text-white transition-colors p-1"
          >
            <BiIcon name="youtube" className="text-[15px]" />
          </a>
        </div>
      </div>
    </div>
  );
}
