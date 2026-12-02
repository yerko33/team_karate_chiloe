import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HERO_COUNTERS, type BookingInterest } from '../data/clubData';

interface HeroProps {
  onOpenBooking: (interest?: BookingInterest) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative min-h-[660px] lg:min-h-[730px] flex items-end pt-28 pb-16 sm:pb-20 overflow-hidden bg-[#0A0C0B]"
    >
      {/* Full-bleed atmospheric background matching .home-banner-section */}
      <div className="absolute inset-0 z-0">
        {!imgError ? (
          <img
            src="/src/assets/images/hero_karate_tatami_1796181287953.jpg"
            alt="Atletas entrenando Karate Olímpico WKF sobre tatami en Team Chiloé"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center lg:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#101A13] via-[#0A0C0B] to-[#0A0C0B]" />
        )}
        {/* Webflow-matched heavy moody scrim + bottom fade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,12,11,0.72) 0%, rgba(10,12,11,0.68) 45%, rgba(10,12,11,0.96) 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Bottom-aligned .banner-block-home container */}
      <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-12">
          {/* Left Hero Copy + Dual Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#66FF00] mb-3.5">
              Club Federado · Karate Olímpico WKF en Chiloé
            </p>

            <h1
              className="font-display font-bold text-white tracking-tight leading-[1.05] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.35rem)' }}
            >
              Disciplina, carácter y Karate WKF para todas las edades.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#C7D0CB] max-w-xl leading-relaxed">
              Formación deportiva desde Karate Kids hasta nivel competitivo. Entrena en un ambiente
              seguro, federado y con proyección regional y nacional.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking('Karate Kids')}
                className="min-w-[190px] min-h-[48px] px-7 py-3 btn-primary-wkf text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Agendar Clase de Prueba
              </button>

              <a
                href="#horarios"
                className="min-w-[190px] min-h-[48px] inline-flex items-center justify-center px-7 py-3 btn-secondary-wkf text-sm sm:text-base whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
              >
                Ver Programas y Horarios
              </a>
            </div>
          </motion.div>

          {/* Right .counter-block matching martial-arts-wcopilot.webflow.io */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-end justify-start lg:justify-end gap-10 sm:gap-12 shrink-0 pt-4 lg:pt-0 border-t border-white/10 lg:border-t-0"
          >
            {HERO_COUNTERS.map((counter) => (
              <div key={counter.label} className="flex flex-col">
                <span className="font-display text-4xl sm:text-5xl font-bold text-[#39FF14] leading-none tabular-nums">
                  {counter.value}
                </span>
                <span className="mt-1.5 text-xs sm:text-sm font-medium text-[#D6DDD9]">
                  {counter.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
