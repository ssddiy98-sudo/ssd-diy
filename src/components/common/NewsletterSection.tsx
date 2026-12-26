import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { fadeUpVariants, defaultViewport } from '../../animations/variants';
import { buildMailtoLink, buildWhatsAppLink } from '../../utils/format';
import { BiIcon } from './BiIcon';

export function NewsletterSection() {
  const prefersReduced = useReducedMotion();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedEmail, setPreparedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setPreparedEmail(trimmed);
  };

  return (
    <motion.section
      variants={fadeUpVariants}
      initial={prefersReduced ? false : 'hidden'}
      whileInView="visible"
      viewport={defaultViewport}
      className="bg-[#F7F5F0] border-t border-[#102C59]/10 py-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#102C59]/10 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#009C91]">
              Studio Craft Notes
            </p>
            <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#102C59]">
              New Mould Drops &amp;{' '}
              <span className="italic text-[#70258F]">DIY Ideas</span>
            </h3>
            <p className="mt-2.5 text-sm text-[#737373] leading-relaxed">
              Get seasonal resin art guides, festive gifting previews, and custom workshop
              announcements directly from SSD. DIY COLORS.
            </p>
          </div>

          <div className="lg:col-span-6">
            {!preparedEmail ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="relative flex-1">
                    <BiIcon
                      name="envelope"
                      className="text-sm text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Enter your email address"
                      className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#102C59]/15 bg-[#FFFEFA] text-sm text-[#17243A] placeholder:text-[#737373] focus:border-[#70258F] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Join Updates</span>
                    <BiIcon name="arrow-right" className="text-sm" />
                  </button>
                </div>
                {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
                <p className="text-xs text-[#737373]">
                  Static enquiry storefront: sends a direct opt-in request via Email or WhatsApp.
                </p>
              </form>
            ) : (
              <div className="rounded-xl bg-[#F7F5F0] border border-[#009C91]/30 p-4 space-y-3">
                <div className="flex items-start gap-2.5">
                  <BiIcon name="check-circle-fill" className="text-lg text-[#009C91] shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#102C59]">
                      Confirm your update request for {preparedEmail}
                    </p>
                    <p className="text-xs text-[#737373] mt-0.5">
                      Choose how you would like to register with our studio list:
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={buildMailtoLink(
                      'Subscribe to SSD. DIY COLORS Craft Updates',
                      `Hello SSD. DIY COLORS team,\n\nPlease add ${preparedEmail} to your new mould drops and seasonal DIY craft updates list.`
                    )}
                    className="px-4 py-2 rounded-lg bg-[#102C59] text-white text-xs font-semibold hover:bg-[#70258F] transition-colors inline-flex items-center gap-1.5"
                  >
                    <BiIcon name="envelope-fill" className="text-xs" />
                    <span>Send Email Request</span>
                  </a>
                  <a
                    href={buildWhatsAppLink(
                      `Hello SSD. DIY COLORS! Please add my email (${preparedEmail}) for new product updates and craft drops.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#009C91] text-white text-xs font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
                  >
                    <BiIcon name="whatsapp" className="text-xs" />
                    <span>Join via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setPreparedEmail(null);
                      setEmail('');
                    }}
                    className="px-3 py-2 text-xs font-medium text-[#737373] hover:text-[#102C59] cursor-pointer"
                  >
                    Change Email
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
