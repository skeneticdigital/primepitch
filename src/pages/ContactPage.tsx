import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Twitter } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { CONTACT_CONFIG, SITE_CONFIG, SOCIAL_CONFIG } from '../config/siteConfig';
import { AREA_OF_INTEREST_OPTIONS } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { ContactForm } from '../components/contact/ContactForm';
import { BrandMark } from '../components/ui/BrandMark';

export function ContactPage() {
  usePageMeta(
    'Contact Us',
    'Share a brief overview of your business objectives or challenges with Prime Pitch Consulting. All enquiries are handled with professional discretion.'
  );

  const [searchParams] = useSearchParams();
  const interestParam = searchParams.get('interest') ?? '';
  const defaultAreaOfInterest = AREA_OF_INTEREST_OPTIONS.includes(interestParam)
    ? interestParam
    : '';

  const emailDisplay = CONTACT_CONFIG.email || 'contact@primepitchconsulting.com';
  const phoneDisplay = CONTACT_CONFIG.phone || '+91 00000 00000';
  const addressDisplay = CONTACT_CONFIG.officeAddress || 'Prime Pitch Consulting Office';

  const socials = [
    { name: 'LinkedIn', href: SOCIAL_CONFIG.linkedin || 'https://linkedin.com', icon: Linkedin },
    { name: 'Facebook', href: SOCIAL_CONFIG.facebook || 'https://facebook.com', icon: Facebook },
    { name: 'Instagram', href: SOCIAL_CONFIG.instagram || 'https://instagram.com', icon: Instagram },
    { name: 'X', href: SOCIAL_CONFIG.twitter || 'https://x.com', icon: Twitter },
  ];

  return (
    <section className="bg-[#F4F5F8] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Split-Card Contact Layout matching the reference screenshot */}
        <div className="grid overflow-hidden rounded-lg bg-white shadow-xl shadow-[#202735]/10 lg:grid-cols-12">
          {/* Left Panel — Brand Contact Info */}
          <aside className="flex flex-col justify-between bg-[#202735] p-8 text-white sm:p-10 lg:col-span-4">
            <div>
              <BrandMark variant="light" />

              <h1 className="mt-8 font-heading text-2xl font-semibold text-white">
                Get in touch
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                We&apos;d love to hear from you. Our advisory team is here to understand your
                business objectives and priorities.
              </p>

              <div className="mt-10 space-y-7">
                {/* Chat with us / Email */}
                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5C07]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-heading text-sm font-semibold text-white">Chat with us</h2>
                    <p className="mt-0.5 text-xs text-white/65">
                      {SITE_CONFIG.confidentialityStatement}
                    </p>
                    <a
                      href={`mailto:${emailDisplay}`}
                      className="mt-1.5 block break-all text-xs font-medium text-white transition-colors hover:text-[#FF5C07]"
                    >
                      {emailDisplay}
                    </a>
                  </div>
                </div>

                {/* Head Office */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5C07]" aria-hidden="true" />
                  <div>
                    <h2 className="font-heading text-sm font-semibold text-white">Head office</h2>
                    <p className="mt-0.5 text-xs text-white/65">
                      Visit our consulting office by prior appointment.
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-white">{addressDisplay}</p>
                  </div>
                </div>

                {/* Hotline / Phone */}
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5C07]" aria-hidden="true" />
                  <div>
                    <h2 className="font-heading text-sm font-semibold text-white">Hotline</h2>
                    <p className="mt-0.5 text-xs text-white/65">Mon – Fri, Business Hours</p>
                    <a
                      href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                      className="mt-1.5 block text-xs font-medium text-white transition-colors hover:text-[#FF5C07]"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Circular Social Icons + WhatsApp */}
            <div className="mt-12 flex flex-wrap items-center gap-3 pt-6">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Prime Pitch Consulting on ${s.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#FF5C07] hover:bg-[#FF5C07]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
              <a
                href={SOCIAL_CONFIG.whatsapp || 'https://wa.me/'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Prime Pitch Consulting on WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#25D366] bg-[#25D366] text-white transition-colors hover:bg-[#1ebe5d]"
              >
                <svg
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.72c1.88 1.02 4 1.56 6.32 1.56 7.06 0 12.8-5.74 12.8-12.8s-5.74-12.64-12.8-12.64zm0 23.28c-1.98 0-3.92-.53-5.6-1.53l-.4-.24-3.9 1.02 1.04-3.8-.26-.41a10.63 10.63 0 0 1-1.63-5.68c0-5.88 4.78-10.66 10.67-10.66 2.85 0 5.53 1.11 7.54 3.13a10.6 10.6 0 0 1 3.12 7.53c0 5.88-4.78 10.64-10.58 10.64zm5.85-7.98c-.32-.16-1.9-.94-2.19-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.14-.29-.21-.61-.37z" />
                </svg>
              </a>
            </div>
          </aside>

          {/* Right Panel — Clean White Form */}
          <div className="p-8 sm:p-12 lg:col-span-8">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#FF5C07] uppercase">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Let&apos;s Start with the Right Conversation</span>
              </div>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#202735]">
                Tell Us About Your Business Requirement
              </h2>
              <p className="mt-2 text-sm text-[#202735]/70">
                Share a brief overview of your objectives or challenges. Our team will review your
                enquiry and determine the appropriate next steps.
              </p>
            </div>

            <ContactForm defaultAreaOfInterest={defaultAreaOfInterest} />
          </div>
        </div>
      </div>
    </section>
  );
}
