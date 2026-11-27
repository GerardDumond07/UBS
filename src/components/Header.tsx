import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Lock } from 'lucide-react';
import { UbsLogo } from './UbsLogo';

const NAV_LINKS = [
  { label: 'Clientèle Privée', href: '/#divisions' },
  { label: 'Gestion de Fortune', href: '/#fortune' },
  { label: "Banque d'Affaires", href: '/#apropos' },
  { label: 'Contact', href: '/#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleAnchorClick = (href: string) => {
    setMobileOpen(false);
    if (location.pathname === '/' && href.startsWith('/#')) {
      const id = href.replace('/#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-neutral-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-18">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link to="/" className="group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60000]">
            <UbsLogo />
          </Link>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-700">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    handleAnchorClick(item.href);
                  }
                }}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#111317] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#E60000] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA + Mobile drawer toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-[#E60000] text-white px-4 py-2 rounded-lg hover:bg-[#C20000] transition-colors duration-150 font-medium text-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E60000]"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Accès E-Banking</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-neutral-800 hover:bg-neutral-100 rounded-lg transition-colors"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault();
                }
                handleAnchorClick(item.href);
              }}
              className="block py-2.5 px-3 rounded-lg text-sm font-medium text-neutral-800 hover:bg-neutral-50 hover:text-[#E60000] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
