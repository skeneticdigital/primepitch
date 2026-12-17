import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react';
import { CONTACT_CONFIG, SITE_CONFIG, SOCIAL_CONFIG } from '../../config/siteConfig';
import { SERVICE_CATEGORIES } from '../../data/services';

export function Footer() {
  const phoneDisplay = CONTACT_CONFIG.phone || '+91 00000 00000';
  const emailDisplay = CONTACT_CONFIG.email || 'contact@primepitchconsulting.com';
  const addressDisplay = CONTACT_CONFIG.officeAddress || 'Prime Pitch Consulting Office';

  const socialItems = [
    { name: 'Facebook', href: SOCIAL_CONFIG.facebook || 'https://facebook.com', icon: Facebook },
    { name: 'LinkedIn', href: SOCIAL_CONFIG.linkedin || 'https://linkedin.com', icon: Linkedin },
    { name: 'Instagram', href: SOCIAL_CONFIG.instagram || 'https://instagram.com', icon: Instagram },
    { name: 'X', href: SOCIAL_CONFIG.twitter || 'https://x.com', icon: Twitter },
    { name: 'YouTube', href: SOCIAL_CONFIG.youtube || 'https://youtube.com', icon: Youtube },
  ];

  return (
    <footer className="bg-[#202735] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-8 lg:px-8 lg:pt-16 lg:pb-10">
        {/* Exact 5-Column Footer Grid matching the reference screenshot */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* COLUMN 1 — Contact Details */}
          <div>
            <h2 className="font-heading text-base font-bold text-white">Contact Details</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              If you have any questions or need help, feel free to contact our team.
            </p>

            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C07]" aria-hidden="true" />
                <a
                  href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-[#FF5C07]"
                >
                  {phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C07]" aria-hidden="true" />
                <a
                  href={`mailto:${emailDisplay}`}
                  className="break-all transition-colors hover:text-[#FF5C07]"
                >
                  {emailDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C07]" aria-hidden="true" />
                <span>{addressDisplay}</span>
              </li>
            </ul>
          </div>

          {/* COLUMN 2 — Links */}
          <div>
            <h2 className="font-heading text-base font-bold text-white">Links</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/expertise" className="transition-colors hover:text-white">
                  Our Expertise
                </Link>
              </li>
              <li>
                <Link to="/industries" className="transition-colors hover:text-white">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/how-we-work" className="transition-colors hover:text-white">
                  How We Work
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3 — Services */}
          <div>
            <h2 className="font-heading text-base font-bold text-white">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/expertise#${category.id}`}
                    className="transition-colors hover:text-white"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/expertise#institutional-financial-advisory"
                  className="transition-colors hover:text-white"
                >
                  Financial Advisory
                </Link>
              </li>
              <li>
                <Link
                  to="/expertise#software-development"
                  className="transition-colors hover:text-white"
                >
                  Software Development
                </Link>
              </li>
              <li>
                <Link
                  to="/expertise#cybersecurity"
                  className="transition-colors hover:text-white"
                >
                  Cybersecurity
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4 — Resources */}
          <div>
            <h2 className="font-heading text-base font-bold text-white">Resources</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/blogs" className="transition-colors hover:text-white">
                  Blogs
                </Link>
              </li>
              <li>
                <Link to="/insights" className="transition-colors hover:text-white">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="transition-colors hover:text-white">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/our-people" className="transition-colors hover:text-white">
                  Our People
                </Link>
              </li>
              <li>
                <Link to="/events" className="transition-colors hover:text-white">
                  Events &amp; Webinars
                </Link>
              </li>
              <li>
                <Link to="/careers" className="transition-colors hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 5 — Follow Us */}
          <div>
            <h2 className="font-heading text-base font-bold text-white">Follow Us</h2>
            <div className="mt-4 flex items-center gap-4">
              {socialItems.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Prime Pitch Consulting on ${social.name}`}
                    className="text-[#FF5C07] transition-colors hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            {/* Original WhatsApp Button */}
            <div className="mt-5">
              <a
                href={SOCIAL_CONFIG.whatsapp || 'https://wa.me/'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Prime Pitch Consulting on WhatsApp"
                className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
              >
                <svg
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.72c1.88 1.02 4 1.56 6.32 1.56 7.06 0 12.8-5.74 12.8-12.8s-5.74-12.64-12.8-12.64zm0 23.28c-1.98 0-3.92-.53-5.6-1.53l-.4-.24-3.9 1.02 1.04-3.8-.26-.41a10.63 10.63 0 0 1-1.63-5.68c0-5.88 4.78-10.66 10.67-10.66 2.85 0 5.53 1.11 7.54 3.13a10.6 10.6 0 0 1 3.12 7.53c0 5.88-4.78 10.64-10.58 10.64zm5.85-7.98c-.32-.16-1.9-.94-2.19-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.14-.29-.21-.61-.37z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Thin Horizontal Divider & Compact Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{SITE_CONFIG.copyright}</span>
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-of-use" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
          <p>
            Developed by{' '}
            <a
              href="https://skeneticdigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white transition-colors hover:text-[#FF5C07]"
            >
              SKenetic digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
