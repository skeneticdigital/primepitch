import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Twitter,
  X,
} from 'lucide-react';
import { CONTACT_CONFIG, SOCIAL_CONFIG } from '../../config/siteConfig';
import { INDUSTRY_ENVIRONMENTS } from '../../data/industries';
import { ALL_SERVICES, SERVICE_CATEGORIES } from '../../data/services';
import { BrandMark } from '../ui/BrandMark';

type OpenMenu = 'expertise' | 'industries' | null;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<OpenMenu>(null);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    setMobileSubmenu(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const phoneDisplay = CONTACT_CONFIG.phone || '+91 00000 00000';
  const emailDisplay = CONTACT_CONFIG.email || 'contact@primepitchconsulting.com';

  const topSocials = [
    { name: 'Facebook', href: SOCIAL_CONFIG.facebook || 'https://facebook.com', icon: Facebook },
    { name: 'LinkedIn', href: SOCIAL_CONFIG.linkedin || 'https://linkedin.com', icon: Linkedin },
    { name: 'Instagram', href: SOCIAL_CONFIG.instagram || 'https://instagram.com', icon: Instagram },
    { name: 'X', href: SOCIAL_CONFIG.twitter || 'https://x.com', icon: Twitter },
  ];

  const navLinkClass = (isActive: boolean) =>
    `inline-flex items-center gap-1 whitespace-nowrap py-2 text-[14px] font-medium transition-colors duration-200 ${
      isActive ? 'text-[#FF5C07]' : 'text-[#202735] hover:text-[#FF5C07]'
    }`;

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white text-[#202735] transition-shadow duration-200 ${
        scrolled ? 'shadow-md shadow-[#202735]/10' : 'border-b border-[#202735]/10'
      }`}
    >
      {/* Top Utility Bar */}
      <div className="hidden border-b border-[#202735]/10 bg-[#F4F5F8] lg:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-end gap-6 px-6 text-xs text-[#202735] lg:px-8">
          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF5C07]"
          >
            <Phone className="h-3.5 w-3.5 text-[#FF5C07]" aria-hidden="true" />
            <span>{phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${emailDisplay}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF5C07]"
          >
            <Mail className="h-3.5 w-3.5 text-[#FF5C07]" aria-hidden="true" />
            <span>{emailDisplay}</span>
          </a>
          <div className="flex items-center gap-3.5 border-l border-[#202735]/15 pl-5">
            {topSocials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="text-[#5366A8] transition-colors hover:text-[#FF5C07]"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 lg:px-8">
        {/* Left: Prime Pitch Logo */}
        <Link
          to="/"
          aria-label="Prime Pitch Consulting Home"
          className="shrink-0"
          onClick={() => {
            setOpenMenu(null);
            setMobileMenuOpen(false);
          }}
        >
          <BrandMark variant="dark" />
        </Link>

        {/* Right: Navigation + Contact Us Button */}
        <div className="hidden items-center gap-7 lg:flex">
          <nav aria-label="Primary Navigation" className="flex items-center gap-6 xl:gap-7">
            <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)}>
              Home
            </NavLink>

            <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)}>
              About Us
            </NavLink>

            {/* Our Expertise Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('expertise')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'expertise'}
                aria-haspopup="true"
                onClick={() => setOpenMenu((prev) => (prev === 'expertise' ? null : 'expertise'))}
                className={navLinkClass(
                  pathname.startsWith('/expertise') || openMenu === 'expertise'
                )}
              >
                <span>Our Expertise</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openMenu === 'expertise' ? 'rotate-180 text-[#FF5C07]' : 'text-[#202735]/60'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openMenu === 'expertise' && (
                <div className="absolute top-full left-1/2 z-50 w-[720px] -translate-x-1/2 pt-3">
                  <div className="border border-[#202735]/10 bg-white p-7 shadow-xl shadow-[#202735]/10">
                    <div className="grid grid-cols-3 gap-7">
                      {SERVICE_CATEGORIES.map((category) => (
                        <div key={category.id}>
                          <Link
                            to={`/expertise#${category.id}`}
                            className="block border-b border-[#202735]/10 pb-2 text-[11px] font-semibold tracking-[0.14em] text-[#FF5C07] uppercase hover:text-[#202735]"
                          >
                            {category.title}
                          </Link>
                          <ul className="mt-3 space-y-2">
                            {category.services.map((service) => (
                              <li key={service.id}>
                                <Link
                                  to={`/expertise#${service.id}`}
                                  className="block text-[13px] text-[#202735]/80 transition-colors hover:text-[#FF5C07]"
                                >
                                  {service.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Industries Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('industries')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'industries'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'industries' ? null : 'industries'))
                }
                className={navLinkClass(
                  pathname.startsWith('/industries') || openMenu === 'industries'
                )}
              >
                <span>Industries</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openMenu === 'industries' ? 'rotate-180 text-[#FF5C07]' : 'text-[#202735]/60'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openMenu === 'industries' && (
                <div className="absolute top-full left-0 z-50 w-72 pt-3">
                  <div className="border border-[#202735]/10 bg-white p-5 shadow-xl shadow-[#202735]/10">
                    <ul className="space-y-2.5">
                      {INDUSTRY_ENVIRONMENTS.map((industry) => (
                        <li key={industry.id}>
                          <Link
                            to="/industries"
                            className="block text-[13px] text-[#202735]/80 transition-colors hover:text-[#FF5C07]"
                          >
                            {industry.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/how-we-work" className={({ isActive }) => navLinkClass(isActive)}>
              How We Work
            </NavLink>

            <NavLink to="/blogs" className={({ isActive }) => navLinkClass(isActive)}>
              Blogs
            </NavLink>

            <NavLink to="/insights" className={({ isActive }) => navLinkClass(isActive)}>
              Insights
            </NavLink>
          </nav>

          <Link
            to="/contact"
            className="rounded-md bg-[#FF5C07] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors duration-200 hover:bg-[#e55000]"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#202735]/20 text-[#202735] lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#202735]/10 bg-white px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#202735]/10">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-sm font-medium text-[#202735]"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-sm font-medium text-[#202735]"
            >
              About Us
            </NavLink>

            <div className="py-3">
              <button
                type="button"
                aria-expanded={mobileSubmenu === 'expertise'}
                onClick={() =>
                  setMobileSubmenu((prev) => (prev === 'expertise' ? null : 'expertise'))
                }
                className="flex w-full items-center justify-between text-sm font-medium text-[#202735]"
              >
                <span>Our Expertise</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSubmenu === 'expertise' ? 'rotate-180 text-[#FF5C07]' : ''
                  }`}
                />
              </button>
              {mobileSubmenu === 'expertise' && (
                <div className="mt-3 space-y-2.5 border-l-2 border-[#FF5C07] pl-4">
                  {ALL_SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={`/expertise#${service.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-sm text-[#202735]/75 hover:text-[#FF5C07]"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="py-3">
              <button
                type="button"
                aria-expanded={mobileSubmenu === 'industries'}
                onClick={() =>
                  setMobileSubmenu((prev) => (prev === 'industries' ? null : 'industries'))
                }
                className="flex w-full items-center justify-between text-sm font-medium text-[#202735]"
              >
                <span>Industries</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSubmenu === 'industries' ? 'rotate-180 text-[#FF5C07]' : ''
                  }`}
                />
              </button>
              {mobileSubmenu === 'industries' && (
                <div className="mt-3 space-y-2.5 border-l-2 border-[#FF5C07] pl-4">
                  {INDUSTRY_ENVIRONMENTS.map((ind) => (
                    <Link
                      key={ind.id}
                      to="/industries"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-sm text-[#202735]/75 hover:text-[#FF5C07]"
                    >
                      {ind.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/how-we-work"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-sm font-medium text-[#202735]"
            >
              How We Work
            </NavLink>
            <NavLink
              to="/blogs"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-sm font-medium text-[#202735]"
            >
              Blogs
            </NavLink>
            <NavLink
              to="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-sm font-medium text-[#202735]"
            >
              Insights
            </NavLink>
          </nav>

          <div className="mt-6">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full rounded-md bg-[#FF5C07] px-5 py-3 text-center text-xs font-semibold tracking-[0.1em] text-white uppercase hover:bg-[#e55000]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
