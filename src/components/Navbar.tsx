import { useEffect, useId, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAVBAR_LINKS } from '../data/agencyData';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const tooltipId = useId();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const isLight = theme === 'light';
  const currentThemeLabel = isLight ? 'Light Mode' : 'Dark Mode';
  const toggleActionLabel = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileOpen
          ? 'bg-[var(--nv-bg-nav)] backdrop-blur-xl border-b border-[#E2E8F0] dark:border-white/[0.08]'
          : 'bg-[var(--nv-bg-nav-idle)] backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 sm:gap-6 px-5 sm:px-8">
        <div className="flex items-center md:flex-1">
          <a
            href="#home"
            onClick={handleLinkClick}
            className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6]"
            aria-label="NAVAYORA Home"
          >
            <BrandLogo />
          </a>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center justify-center gap-5 lg:gap-7"
        >
          {NAVBAR_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#475569] hover:text-[#111827] dark:text-[#A1A1AA] dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-[#7C3AED] after:to-[#2563EB] dark:after:from-[#8B5CF6] dark:after:to-[#3B82F6] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#111827] dark:focus-visible:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2.5 sm:gap-3 shrink-0 md:flex-1">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#111827] dark:border-white/10 dark:bg-[#11111C] dark:text-white transition-colors hover:border-[#7C3AED]/50 dark:hover:border-[#8B5CF6]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Accessible Theme Toggle with Tooltip — extreme right corner */}
          <div className="group/theme relative">
            <button
              type="button"
              onClick={toggleTheme}
              data-testid="theme-toggle"
              aria-label={toggleActionLabel}
              aria-pressed={isLight}
              aria-describedby={tooltipId}
              title={currentThemeLabel}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#111827] shadow-xs transition-all duration-200 hover:border-[#7C3AED]/60 hover:bg-[#F1F5F9] dark:border-white/15 dark:bg-[#11111C] dark:text-white dark:shadow-none dark:hover:border-[#8B5CF6]/60 dark:hover:bg-[#161625] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6]"
            >
              <span className="relative flex h-5 w-5 items-center justify-center">
                <Sun
                  aria-hidden="true"
                  className={`h-4 w-4 text-[#7C3AED] transition-all duration-300 ${
                    isLight
                      ? 'rotate-0 scale-100 opacity-100'
                      : 'absolute rotate-90 scale-0 opacity-0'
                  }`}
                />
                <Moon
                  aria-hidden="true"
                  className={`h-4 w-4 text-[#A78BFA] transition-all duration-300 ${
                    isLight
                      ? 'absolute -rotate-90 scale-0 opacity-0'
                      : 'rotate-0 scale-100 opacity-100'
                  }`}
                />
              </span>
            </button>

            <span
              id={tooltipId}
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full mt-2 hidden w-max rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#111827] shadow-md group-hover/theme:block group-focus-within/theme:block dark:border-white/15 dark:bg-[#11111C] dark:text-white"
            >
              {currentThemeLabel}
            </span>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2E8F0] bg-[#F8FAFC]/95 dark:border-white/[0.08] dark:bg-[#080810]/95 backdrop-blur-xl px-5 pb-4 pt-3 transition-colors duration-200"
        >
          <div className="flex flex-col gap-1">
            {NAVBAR_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#475569] hover:bg-[#E2E8F0]/60 hover:text-[#111827] dark:text-[#A1A1AA] dark:hover:bg-[#11111C] dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
