import { Link } from 'react-router-dom';
import { CONTACT_CONFIG, NAV_ITEMS, SITE_CONFIG } from '../../config/siteConfig';
import { BrandMark } from '../ui/BrandMark';

export function Footer() {
  const hasVerifiedContact =
    Boolean(CONTACT_CONFIG.email) ||
    Boolean(CONTACT_CONFIG.phone) ||
    Boolean(CONTACT_CONFIG.officeAddress);

  return (
    <footer className="border-t border-white/10 bg-[#202735] text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <BrandMark variant="light" />
            <p className="mt-3 text-[11px] font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
              {SITE_CONFIG.brandDescriptor}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
              {SITE_CONFIG.footerDescription}
            </p>
            <p className="mt-5 border-l-2 border-[#FF5C07] pl-4 font-display text-base italic text-white">
              {SITE_CONFIG.mainTagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
              Practice
            </h3>
            <ul className="mt-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-white/75 transition-colors hover:text-[#FF5C07]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
              Firm
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/case-studies" className="text-sm text-white/75 transition-colors hover:text-[#FF5C07]">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/our-people" className="text-sm text-white/75 transition-colors hover:text-[#FF5C07]">
                  Our People
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-sm text-white/75 transition-colors hover:text-[#FF5C07]">
                  Events & Webinars
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-sm text-white/75 transition-colors hover:text-[#FF5C07]">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm text-white/75 transition-colors hover:text-[#FF5C07]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-sm text-white/75 transition-colors hover:text-[#FF5C07]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-use" className="text-sm text-white/75 transition-colors hover:text-[#FF5C07]">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Advisory Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
              Executive Enquiries
            </h3>
            {hasVerifiedContact ? (
              <dl className="mt-4 space-y-3 text-sm text-white/80">
                {CONTACT_CONFIG.email && (
                  <div>
                    <dt className="text-[11px] tracking-[0.14em] text-[#FF5C07] uppercase">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="hover:text-[#FF5C07]"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                )}
                {CONTACT_CONFIG.phone && (
                  <div>
                    <dt className="text-[11px] tracking-[0.14em] text-[#FF5C07] uppercase">
                      Phone
                    </dt>
                    <dd className="mt-0.5">{CONTACT_CONFIG.phone}</dd>
                  </div>
                )}
                {CONTACT_CONFIG.officeAddress && (
                  <div>
                    <dt className="text-[11px] tracking-[0.14em] text-[#FF5C07] uppercase">
                      Office
                    </dt>
                    <dd className="mt-0.5">{CONTACT_CONFIG.officeAddress}</dd>
                  </div>
                )}
              </dl>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-white/75">
                <p>
                  For confidential business enquiries and executive consultations, please use our
                  dedicated enquiry channel.
                </p>
                <p className="text-xs text-white/60">{SITE_CONFIG.confidentialityStatement}</p>
                <div className="pt-1">
                  <Link
                    to="/contact"
                    className="inline-block border-b border-[#FF5C07] pb-1 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:text-[#FF5C07]"
                  >
                    Initiate a Confidential Discussion
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-white/60">{SITE_CONFIG.copyright}</p>
          <p className="text-xs tracking-[0.06em] text-white/60">
            Developed by{' '}
            <a
              href="https://skeneticdigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white underline-offset-4 transition-colors hover:text-[#FF5C07] hover:underline"
            >
              SKenetic digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
