import { Link } from 'react-router-dom';
import { CONTACT_CONFIG, NAV_ITEMS, SITE_CONFIG } from '../../config/siteConfig';
import { BrandMark } from '../ui/BrandMark';

export function Footer() {
  const hasVerifiedContact =
    Boolean(CONTACT_CONFIG.email) ||
    Boolean(CONTACT_CONFIG.phone) ||
    Boolean(CONTACT_CONFIG.officeAddress);

  return (
    <footer className="border-t border-[#9DA8CF]/20 bg-[#202735] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <BrandMark variant="light" />
            <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-[#9DA8CF] uppercase">
              {SITE_CONFIG.brandDescriptor}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#D9D9D9]">
              {SITE_CONFIG.footerDescription}
            </p>
            <p className="mt-6 border-l-2 border-[#FF5C07] pl-4 font-[var(--font-heading)] text-sm font-medium text-white">
              {SITE_CONFIG.mainTagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#9DA8CF] uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-[#D9D9D9] transition-colors hover:text-[#FF5C07]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Advisory Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#9DA8CF] uppercase">
              Executive Enquiries
            </h3>
            {hasVerifiedContact ? (
              <dl className="mt-5 space-y-3 text-sm text-[#D9D9D9]">
                {CONTACT_CONFIG.email && (
                  <div>
                    <dt className="text-xs tracking-[0.12em] text-[#9DA8CF] uppercase">Email</dt>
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
                    <dt className="text-xs tracking-[0.12em] text-[#9DA8CF] uppercase">Phone</dt>
                    <dd className="mt-0.5">{CONTACT_CONFIG.phone}</dd>
                  </div>
                )}
                {CONTACT_CONFIG.officeAddress && (
                  <div>
                    <dt className="text-xs tracking-[0.12em] text-[#9DA8CF] uppercase">Office</dt>
                    <dd className="mt-0.5">{CONTACT_CONFIG.officeAddress}</dd>
                  </div>
                )}
              </dl>
            ) : (
              <div className="mt-5 space-y-3 text-sm text-[#D9D9D9]">
                <p>
                  For confidential business enquiries and executive consultations, please use our
                  dedicated enquiry channel.
                </p>
                <p className="text-xs text-[#9DA8CF]">
                  {SITE_CONFIG.confidentialityStatement}
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-block border-b border-[#FF5C07] pb-0.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:text-[#FF5C07]"
                  >
                    Initiate a Confidential Discussion
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#9DA8CF]/20 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9DA8CF]">{SITE_CONFIG.copyright}</p>
          <p className="text-xs tracking-[0.08em] text-[#9DA8CF]">
            {SITE_CONFIG.coreStatement}
          </p>
        </div>
      </div>
    </footer>
  );
}
