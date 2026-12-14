import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CONTACT_CONFIG, NAV_ITEMS } from '../../config/siteConfig';
import { BrandMark } from '../ui/BrandMark';
import { Button } from '../ui/Button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const consultationHref = CONTACT_CONFIG.consultationBookingUrl || undefined;

  return (
    <header className="sticky top-0 z-50 border-b border-[#9DA8CF]/20 bg-[#202735] text-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          to="/"
          aria-label="Prime Pitch Consulting Home"
          onClick={() => setMobileMenuOpen(false)}
          className="shrink-0"
        >
          <BrandMark variant="light" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 xl:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-[#D9D9D9] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#FF5C07]"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden xl:block">
          {consultationHref ? (
            <Button href={consultationHref} variant="primary" size="sm">
              Schedule an Executive Consultation
            </Button>
          ) : (
            <Button to="/contact?intent=consultation" variant="primary" size="sm">
              Schedule an Executive Consultation
            </Button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#9DA8CF]/30 text-white transition-colors hover:border-[#FF5C07] xl:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#9DA8CF]/20 bg-[#202735] px-6 py-6 xl:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `border-l-2 px-4 py-3 text-sm font-medium tracking-[0.06em] uppercase transition-colors ${
                    isActive
                      ? 'border-[#FF5C07] bg-white/5 text-white'
                      : 'border-transparent text-[#D9D9D9] hover:border-[#7186B8] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-6 border-t border-[#9DA8CF]/20 pt-6">
            {consultationHref ? (
              <Button
                href={consultationHref}
                variant="primary"
                size="md"
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
              >
                Schedule an Executive Consultation
              </Button>
            ) : (
              <Button
                to="/contact?intent=consultation"
                variant="primary"
                size="md"
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
              >
                Schedule an Executive Consultation
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
