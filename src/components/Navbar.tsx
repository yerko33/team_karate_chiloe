import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DragonLogo } from './DragonLogo';
import type { BookingInterest } from '../data/clubData';

interface NavbarProps {
  onOpenBooking: (interest?: BookingInterest) => void;
}

const NAV_LINKS = [
  { href: '#programas', label: 'Programas' },
  { href: '#horarios', label: 'Horarios' },
  { href: '#torneos', label: 'Torneos y Seminarios' },
  { href: '#preguntas', label: 'Preguntas Frecuentes' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0A0C0B]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle top glow matching .orange-elipse.header in Webflow template */}
      {!scrolled && (
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] h-[160px] rounded-full bg-[#39FF14]/15 blur-[110px]"
          aria-hidden="true"
        />
      )}

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand lockup */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] rounded-md"
          aria-label="Team Chiloé Karate WKF Oficial - Ir al inicio"
        >
          <DragonLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl font-bold tracking-wide text-white uppercase">
              TEAM CHILOÉ
            </span>
            <span className="text-[11px] font-semibold tracking-wider text-[#39FF14]">
              Karate WKF Oficial
            </span>
          </div>
        </a>

        {/* Zone 2: Navigation links (Desktop) */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#D6DDD9]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#39FF14] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking('Karate Kids')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] btn-primary-wkf text-xs sm:text-sm tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Clase de Prueba
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[5px] border border-white/15 bg-[#141816]/90 text-white hover:border-[#39FF14] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A0C0B] border-b border-white/10 px-4 pt-3 pb-5">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-base font-medium text-[#E2E7E4] hover:text-[#39FF14] hover:bg-[#141816] rounded-[5px] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking('Karate Kids');
              }}
              className="w-full min-h-[44px] px-5 py-3 btn-primary-wkf text-sm tracking-wide cursor-pointer"
            >
              Agendar Clase de Prueba
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
