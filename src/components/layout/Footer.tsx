import { Link } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import { BiIcon } from '../common/BiIcon';
import { BRAND_INFO } from '../../data/siteContent';
import { buildWhatsAppLink } from '../../utils/format';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#102C59] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {BRAND_INFO.tagline} High-quality silicone resin moulds, DIY paintable
              figurines, fruit craft miniatures, home décor, and personalized gifts.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={buildWhatsAppLink('Hello SSD. DIY COLORS! I would like to enquire about your craft products.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#009C91] hover:bg-[#00857B] text-white text-xs font-semibold transition-colors"
              >
                <BiIcon name="whatsapp" className="text-sm" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <BiIcon name="instagram" className="text-base" />
              </a>
              <a
                href={BRAND_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <BiIcon name="youtube" className="text-base" />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-base font-bold text-white mb-4">Collections</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/shop" className="hover:text-[#F58220] transition-colors">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link to="/resin-moulds" className="hover:text-[#F58220] transition-colors">
                  Resin Moulds
                </Link>
              </li>
              <li>
                <Link to="/diy-painting" className="hover:text-[#F58220] transition-colors">
                  DIY Painting Kits
                </Link>
              </li>
              <li>
                <Link to="/home-decor" className="hover:text-[#F58220] transition-colors">
                  Home Décor
                </Link>
              </li>
              <li>
                <Link to="/gifts" className="hover:text-[#F58220] transition-colors">
                  Creative &amp; Custom Gifts
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-base font-bold text-white mb-4">Studio</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-[#F58220] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F58220] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F58220] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shop?category=diy-painting" className="hover:text-[#F58220] transition-colors">
                  Dino &amp; Safari Trays
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-base font-bold text-white mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <BiIcon name="whatsapp" className="text-base text-[#009C91] shrink-0 mt-0.5" />
                <a
                  href={buildWhatsAppLink('Hello SSD. DIY COLORS!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {BRAND_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <BiIcon name="telephone-fill" className="text-sm text-[#F58220] shrink-0 mt-1" />
                <a href={`tel:${BRAND_INFO.phoneDisplay.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <BiIcon name="envelope-fill" className="text-sm text-[#F58220] shrink-0 mt-1" />
                <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-white transition-colors">
                  {BRAND_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <BiIcon name="geo-alt-fill" className="text-base text-[#009C91] shrink-0 mt-0.5" />
                <span>{BRAND_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>© {year} SSD. DIY COLORS. All rights reserved.</p>
          <p>
            Static product showcase &amp; enquiry storefront — orders are confirmed directly via WhatsApp or Email.
          </p>
        </div>
      </div>
    </footer>
  );
}
