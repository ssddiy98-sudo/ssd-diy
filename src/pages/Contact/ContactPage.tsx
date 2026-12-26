import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PageTransition } from '../../components/common/PageTransition';
import { PageHeroBanner } from '../../components/common/PageHeroBanner';
import { SectionHeading } from '../../components/common/SectionHeading';
import { ResilientImage } from '../../components/common/ResilientImage';
import { BiIcon } from '../../components/common/BiIcon';
import { BRAND_INFO, CONTACT_TRUST_HIGHLIGHTS } from '../../data/siteContent';
import { buildMailtoLink, buildWhatsAppLink } from '../../utils/format';
import { useDocumentMeta } from '../../utils/seo';
import {
  fadeLeftVariants,
  fadeRightVariants,
  fadeUpVariants,
  defaultViewport,
} from '../../animations/variants';

const trustIconNames = [
  'headset',
  'truck',
  'shield-check',
  'box-seam-fill',
  'people-fill',
];

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us & Custom Order Enquiries – SSD. DIY COLORS',
    description:
      'Have a question, custom resin order, or bulk return gift enquiry? Reach SSD. DIY COLORS via WhatsApp, phone, or email.',
  });

  const prefersReduced = useReducedMotion();

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [readyEnquiry, setReadyEnquiry] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.phone.trim() && !/^[+\d\s-]{8,15}$/.test(values.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!values.subject) {
      next.subject = 'Please select an enquiry subject.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please include at least 10 characters describing your enquiry.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setReadyEnquiry({ ...values });
    }
  };

  const formattedMessage = readyEnquiry
    ? `Name: ${readyEnquiry.name}\nEmail: ${readyEnquiry.email}${
        readyEnquiry.phone ? `\nPhone: ${readyEnquiry.phone}` : ''
      }\nSubject: ${readyEnquiry.subject}\n\nMessage:\n${readyEnquiry.message}`
    : '';

  const handleCopy = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unsupported
    }
  };

  return (
    <PageTransition>
      <PageHeroBanner
        leadTitle="Contact"
        accentTitle="Us"
        subtitle="Have a question, custom order, or bulk return gift enquiry? We are here to help you craft something special."
        image="/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png"
        imageAlt="Hand-painted and unpainted Guardian Angel, Floral Kitty, and Santa keepsake tray"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels + Custom Orders Banner */}
          <motion.div
            variants={fadeLeftVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-4 space-y-5"
          >
            <div className="bg-white rounded-2xl border border-[#102C59]/10 p-4 shadow-sm divide-y divide-[#102C59]/8">
              <a
                href={buildWhatsAppLink('Hello SSD. DIY COLORS! I have a question about your craft products.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 py-3 first:pt-1 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-[#009C91]/12 text-[#009C91] flex items-center justify-center shrink-0">
                    <BiIcon name="whatsapp" className="text-xl" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#102C59] group-hover:text-[#70258F] transition-colors">
                      Chat on WhatsApp
                    </p>
                    <p className="text-xs text-[#737373] truncate">{BRAND_INFO.whatsappDisplay}</p>
                  </div>
                </div>
                <BiIcon
                  name="chevron-right"
                  className="text-xs text-[#737373] group-hover:translate-x-0.5 transition-transform shrink-0"
                />
              </a>

              <a
                href={`tel:${BRAND_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                className="flex items-center justify-between gap-3 py-3 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-[#70258F]/12 text-[#70258F] flex items-center justify-center shrink-0">
                    <BiIcon name="telephone-fill" className="text-lg" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#102C59] group-hover:text-[#70258F] transition-colors">
                      Call Us
                    </p>
                    <p className="text-xs text-[#737373] truncate">{BRAND_INFO.phoneDisplay}</p>
                  </div>
                </div>
                <BiIcon
                  name="chevron-right"
                  className="text-xs text-[#737373] group-hover:translate-x-0.5 transition-transform shrink-0"
                />
              </a>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center justify-between gap-3 py-3 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-[#F58220]/15 text-[#F58220] flex items-center justify-center shrink-0">
                    <BiIcon name="envelope-fill" className="text-lg" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#102C59] group-hover:text-[#70258F] transition-colors">
                      Email Us
                    </p>
                    <p className="text-xs text-[#737373] truncate">{BRAND_INFO.email}</p>
                  </div>
                </div>
                <BiIcon
                  name="chevron-right"
                  className="text-xs text-[#737373] group-hover:translate-x-0.5 transition-transform shrink-0"
                />
              </a>

              <div className="flex items-center justify-between gap-3 py-3 last:pb-1">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-[#102C59]/10 text-[#102C59] flex items-center justify-center shrink-0">
                    <BiIcon name="geo-alt-fill" className="text-lg" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#102C59]">Our Location</p>
                    <p className="text-xs text-[#737373] truncate">{BRAND_INFO.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Orders & Bulk Gifting Card */}
            <div className="rounded-2xl bg-[#F7F5F0] border border-[#102C59]/10 p-5 shadow-xs flex items-center gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2 text-[#70258F]">
                  <BiIcon name="gift-fill" className="text-lg" />
                  <h3 className="font-serif text-lg font-bold text-[#102C59] leading-tight">
                    Custom Orders &amp;{' '}
                    <span className="italic text-[#70258F]">Bulk Gifting</span>
                  </h3>
                </div>
                <p className="text-xs text-[#737373] leading-relaxed">
                  Looking for customized resin moulds, wedding return gifts, or workshop kits?
                </p>
                <a
                  href={buildWhatsAppLink(
                    'Hello SSD. DIY COLORS! I would like to enquire about custom or bulk gift orders.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#70258F] hover:underline"
                >
                  <BiIcon name="whatsapp" className="text-sm text-[#009C91]" />
                  <span>Chat for Bulk Quotes</span>
                  <BiIcon name="chevron-right" className="text-[11px]" />
                </a>
              </div>
              <div className="w-24 aspect-[3/2] rounded-xl overflow-hidden bg-[#EFE5D5] border border-[#102C59]/10 shrink-0">
                <ResilientImage
                  src="/assets/aistudio/01_christmas_figurine_set_8e02c071.png"
                  alt="Festive Christmas 4-Figurine Display Tray"
                  fit="cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Enquiry Form */}
          <motion.div
            variants={fadeRightVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-8 bg-white rounded-2xl border border-[#102C59]/10 p-6 sm:p-8 shadow-sm"
          >
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              <div className="xl:col-span-8 space-y-5">
                <SectionHeading
                  lead="Send Us a"
                  accent="Message"
                  subtitle="Fill in your details below to validate and send your enquiry directly via WhatsApp or your Email app."
                />

                {!readyEnquiry ? (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#102C59] mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={values.name}
                          onChange={(e) => {
                            setValues({ ...values, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="e.g., Ananya Sharma"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#102C59]/15 bg-[#FFFEFA] text-sm text-[#102C59] focus:border-[#70258F] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#102C59] mb-1.5"
                        >
                          Your Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={values.email}
                          onChange={(e) => {
                            setValues({ ...values, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="you@example.com"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#102C59]/15 bg-[#FFFEFA] text-sm text-[#102C59] focus:border-[#70258F] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-[#102C59] mb-1.5"
                        >
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={values.phone}
                          onChange={(e) => {
                            setValues({ ...values, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="+91 98765 43210"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#102C59]/15 bg-[#FFFEFA] text-sm text-[#102C59] focus:border-[#70258F] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold text-[#102C59] mb-1.5"
                        >
                          Subject *
                        </label>
                        <select
                          id="contact-subject"
                          value={values.subject}
                          onChange={(e) => {
                            setValues({ ...values, subject: e.target.value });
                            if (errors.subject) setErrors({ ...errors, subject: undefined });
                          }}
                          className="w-full h-11 px-3.5 rounded-xl border border-[#102C59]/15 bg-[#FFFEFA] text-sm text-[#102C59] focus:border-[#70258F] focus:outline-none cursor-pointer"
                        >
                          <option value="">Select enquiry type</option>
                          <option value="Custom Resin Gift">Custom Resin Gift</option>
                          <option value="Bulk / Return Gifts">Bulk / Return Gifts</option>
                          <option value="Resin Moulds & Pigments">Resin Moulds &amp; Pigments</option>
                          <option value="DIY Painting Kits">DIY Painting Kits</option>
                          <option value="General Support">General Support</option>
                        </select>
                        {errors.subject && (
                          <p className="text-xs text-red-600 mt-1">{errors.subject}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#102C59] mb-1.5"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={values.message}
                        onChange={(e) => {
                          setValues({ ...values, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Share product names, quantities, custom names/colors, or delivery city..."
                        className="w-full p-3.5 rounded-xl border border-[#102C59]/15 bg-[#FFFEFA] text-sm text-[#102C59] focus:border-[#70258F] focus:outline-none resize-y"
                      />
                      {errors.message && (
                        <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                    >
                      <BiIcon name="send-fill" className="text-sm" />
                      <span>Prepare Enquiry to Send</span>
                    </button>
                  </form>
                ) : (
                  <div className="rounded-2xl bg-[#F7F5F0] border border-[#009C91]/30 p-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-full bg-[#009C91]/15 text-[#009C91] flex items-center justify-center shrink-0">
                        <BiIcon name="check-circle-fill" className="text-lg" />
                      </span>
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#102C59]">
                          Your enquiry is ready to send
                        </h3>
                        <p className="text-xs text-[#737373] mt-0.5">
                          This static storefront has no backend mail server—choose WhatsApp or your
                          Email client below to deliver your message directly to our studio.
                        </p>
                      </div>
                    </div>

                    <pre className="p-3.5 rounded-xl bg-white border border-[#102C59]/10 text-xs text-[#17243A] whitespace-pre-wrap font-sans leading-relaxed">
                      {formattedMessage}
                    </pre>

                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={buildWhatsAppLink(formattedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-xl bg-[#009C91] hover:bg-[#008278] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                      >
                        <BiIcon name="whatsapp" className="text-sm" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <a
                        href={buildMailtoLink(
                          `[SSD. DIY COLORS Enquiry] ${readyEnquiry.subject}`,
                          formattedMessage
                        )}
                        className="px-5 py-2.5 rounded-xl bg-[#70258F] hover:bg-[#5B1D75] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                      >
                        <BiIcon name="envelope-fill" className="text-sm" />
                        <span>Open in Email App</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="px-4 py-2.5 rounded-xl border border-[#102C59]/15 bg-white hover:bg-[#FFFEFA] text-[#102C59] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <BiIcon name="clipboard" className="text-xs" />
                        <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setReadyEnquiry(null)}
                        className="px-3 py-2.5 text-xs font-medium text-[#737373] hover:text-[#102C59] cursor-pointer"
                      >
                        Edit Form
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="hidden xl:block xl:col-span-4 rounded-xl overflow-hidden bg-[#EFE5D5] border border-[#102C59]/10">
                <ResilientImage
                  src="/assets/aistudio/04_angel_figurine_369501ae.png"
                  alt="Praying Guardian Angel and oval vanity tray"
                  objectPosition="25% center"
                  fit="cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom 5-Item Trust Strip */}
        <motion.div
          variants={fadeUpVariants}
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={defaultViewport}
          className="rounded-2xl bg-[#F7F5F0] border border-[#102C59]/10 px-6 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5"
        >
          {CONTACT_TRUST_HIGHLIGHTS.map((item, idx) => (
            <div key={item.title} className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#70258F]/10 text-[#70258F] flex items-center justify-center shrink-0">
                <BiIcon name={trustIconNames[idx % trustIconNames.length]} className="text-lg" />
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-[#102C59] truncate">
                  {item.title}
                </p>
                <p className="text-xs text-[#737373] truncate">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </section>
    </PageTransition>
  );
}
