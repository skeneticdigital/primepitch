import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTACT_CONFIG, NAV_ITEMS } from '../../config/siteConfig';
import { BrandMark } from '../ui/BrandMark';
import { Button } from '../ui/Button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const consultationHref = CONTACT_CONFIG.consultationBookingUrl || undefined;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101D35]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          to="/"
          aria-label="Prime Pitch Consulting Home"
          onClick={() => setMobileMenuOpen(false)}
          className="shrink-0"
        >
          <BrandMark variant="light" />
        </Link>

        {/* Horizontal Desktop & Laptop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-2 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors duration-200 xl:text-[12px] ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#C5A36A] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden shrink-0 lg:block">
          {consultationHref ? (
            <Button href={consultationHref} variant="primary" size="sm">
              <span>Executive Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          ) : (
            <Button to="/contact?intent=consultation" variant="primary" size="sm">
              <span>Executive Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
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
          className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#C5A36A] lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#101D35] px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `border-l-2 px-4 py-3 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
                    isActive
                      ? 'border-[#C5A36A] bg-white/5 text-white'
                      : 'border-transparent text-white/75 hover:border-[#C5A36A]/50 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-6 border-t border-white/10 pt-6">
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
