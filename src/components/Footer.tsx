import { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { SERVICES } from '../data/agencyData';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_PLACEHOLDERS = [
  { name: 'LinkedIn', placeholder: '[LinkedIn URL Placeholder]' },
  { name: 'X / Twitter', placeholder: '[X Profile Placeholder]' },
  { name: 'Dribbble', placeholder: '[Dribbble URL Placeholder]' },
  { name: 'Instagram', placeholder: '[Instagram URL Placeholder]' },
];

export function Footer({ onSelectService }: FooterProps) {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  return (
    <footer className="bg-[#F8FAFC] dark:bg-[#080810] py-16 sm:py-20 transition-colors duration-200">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-2 text-xs font-medium tracking-[0.14em] text-[#7C3AED] dark:text-[#8B5CF6]">
              WEB DESIGN &amp; DEVELOPMENT
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
              A creative web design and development agency building modern, user-friendly, and performance-driven digital experiences for brands across India and the USA.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#111827] dark:text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#64748B] transition-colors hover:text-[#111827] dark:text-[#A1A1AA] dark:hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#111827] dark:text-white">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left text-sm text-[#64748B] transition-colors hover:text-[#111827] dark:text-[#A1A1AA] dark:hover:text-white cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#111827] dark:text-white">Connect</h3>
            <ul className="mt-4 space-y-2.5">
              {SOCIAL_PLACEHOLDERS.map((item) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => setSocialNotice(`${item.name}: ${item.placeholder}`)}
                    className="text-left text-sm text-[#64748B] transition-colors hover:text-[#111827] dark:text-[#A1A1AA] dark:hover:text-white cursor-pointer"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
            {socialNotice && (
              <p className="mt-3 text-xs text-[#7C3AED] dark:text-[#A78BFA]" role="status">
                Social placeholder ready: {socialNotice}
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] dark:border-white/[0.08] pt-8 text-xs text-[#64748B] dark:text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>&copy; 2026 NAVAYORA. All rights reserved.</p>
          <p>India | Working Worldwide</p>
        </div>
      </div>
    </footer>
  );
}
