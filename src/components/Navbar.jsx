import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/company';
import { BrandMark } from './BrandLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b ${
        scrolled ? 'shadow-md border-slate-200' : 'border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-[#F8B900]"
          aria-label="GBO Prime Construction Home"
        >
          <BrandMark className="w-10 h-8 shrink-0" />
          <span className="font-display font-extrabold text-[19px] tracking-[0.06em] text-[#071B42]">
            GBO <span className="text-[#F8B900]">PRIME</span>
          </span>
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-[14px] font-semibold"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#071B42]'
                    : 'text-slate-600 hover:text-[#071B42]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#F8B900] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact?intent=quote"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-[13px] tracking-wide uppercase rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm"
          >
            Get a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-slate-200 text-[#071B42] hover:bg-[#F5F6F8] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle gold hairline trim */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#071B42] via-[#F8B900] to-[#071B42]" />

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-3 text-[15px] font-semibold rounded-sm transition-colors ${
                    isActive
                      ? 'bg-[#071B42] text-white'
                      : 'text-[#071B42] hover:bg-[#F5F6F8]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-200">
              <Link
                to="/contact?intent=quote"
                className="flex items-center justify-center w-full px-5 py-3 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-sm tracking-wide uppercase rounded-sm transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
