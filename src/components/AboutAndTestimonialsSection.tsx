import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROGRAMS, SPONSORS, TESTIMONIALS, type BookingInterest } from '../data/clubData';
import { CornerVector } from './CornerVector';

interface AboutAndTestimonialsSectionProps {
  onOpenBooking: (interest: BookingInterest) => void;
}

export const AboutAndTestimonialsSection: React.FC<AboutAndTestimonialsSectionProps> = ({
  onOpenBooking,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentTestimonial = TESTIMONIALS[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 sm:py-24 bg-[#0A0C0B] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Part A: .horizontal-block-wrapper — Staggered 2-Image Collage + Numbered Rows */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-14">
          {/* Left: .features-wrapper staggered two-photo collage with corner vectors */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-7 shrink-0"
          >
            {/* Tall frame 1 with top-right corner accent */}
            <div className="relative w-full max-w-[270px] h-[360px] sm:h-[440px]">
              <CornerVector
                variant="top-right"
                className="hidden sm:block w-[110px] h-[84px] absolute -top-7 -right-8 pointer-events-none z-10"
              />
              <div className="w-full h-full overflow-hidden bg-[#141816]">
                <img
                  src="/src/assets/images/programa_karate_kids_1796181288410.jpg"
                  alt="Formación infantil en Karate Kids WKF en Chiloé"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Tall frame 2 staggered downward (+72px) with bottom-left corner accent */}
            <div className="relative w-full max-w-[270px] h-[360px] sm:h-[440px] sm:mt-[72px]">
              <CornerVector
                variant="bottom-left"
                className="hidden sm:block w-[135px] h-[102px] absolute -bottom-6 -left-8 pointer-events-none z-10"
              />
              <div className="w-full h-full overflow-hidden bg-[#141816]">
                <img
                  src="/src/assets/images/programa_competencia_wkf_1796181289044.jpg"
                  alt="Competencia oficial de Karate WKF en tatami"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: .section-title-wrapper + .rows-wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:flex-1"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#39FF14]">
              Sobre el Club
            </p>
            <h2
              className="mt-2 font-display font-bold text-white tracking-tight leading-[1.08] max-w-md text-balance"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}
            >
              Academia Federada de Karate Olímpico en Chiloé
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#B0B8B4] leading-relaxed max-w-xl">
              En Team Chiloé Karate WKF Oficial formamos deportistas íntegros desde la infancia hasta
              el alto rendimiento, combinando técnica oficial de la World Karate Federation,
              acondicionamiento seguro y valores para toda la vida.
            </p>

            {/* 3 Numbered Rows matching .rows-wrapper / .row-description */}
            <div className="mt-7 space-y-4">
              {PROGRAMS.map((prog) => (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => onOpenBooking(prog.bookingValue)}
                  className="group w-full bg-[#141816] hover:bg-[#1A201D] border border-[#232A26] hover:border-[#39FF14]/45 px-5 py-3.5 flex items-center justify-between gap-6 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="text-xs sm:text-sm font-bold text-white tabular-nums shrink-0">
                      {prog.number}
                    </span>
                    <span className="font-display text-lg sm:text-xl font-bold text-[#39FF14] truncate">
                      {prog.title}
                    </span>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[#B0B8B4] group-hover:text-[#39FF14] group-hover:translate-x-1 transition-all duration-200 shrink-0"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Part B: .bottom-horizontal-block — Testimonials Slider */}
        <div className="mt-24 pt-6 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#39FF14]">
                Voces del Dojo
              </p>
              <h2
                className="mt-2 font-display font-bold text-white tracking-tight leading-tight max-w-md"
                style={{ fontSize: 'clamp(1.875rem, 3.4vw, 2.75rem)' }}
              >
                Lo que dicen nuestras familias y atletas
              </h2>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Testimonio anterior"
                className="w-10 h-10 rounded-[5px] border border-white/15 bg-[#141816] hover:border-[#39FF14] text-white hover:text-[#39FF14] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente testimonio"
                className="w-10 h-10 rounded-[5px] border border-white/15 bg-[#141816] hover:border-[#39FF14] text-white hover:text-[#39FF14] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-10 lg:gap-12">
            {/* Left Quote Content */}
            <div className="lg:w-7/12 pb-2">
              <blockquote className="text-lg sm:text-xl text-[#E5EAE7] leading-relaxed font-normal min-h-[112px]">
                {currentTestimonial.quote}
              </blockquote>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#39FF14]">
                    {currentTestimonial.author}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B0B8B4]">{currentTestimonial.role}</p>
                </div>

                {/* Slide indicators */}
                <div className="flex items-center gap-2" role="tablist" aria-label="Elegir testimonio">
                  {TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      aria-label={`Ver testimonio ${idx + 1}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeSlide
                          ? 'w-7 bg-[#39FF14]'
                          : 'w-2.5 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Image Frame with Webflow corner vector */}
            <div className="lg:w-5/12 relative">
              <CornerVector
                variant="bottom-left"
                className="hidden sm:block w-[120px] h-[90px] absolute -bottom-5 -left-6 pointer-events-none z-10"
              />
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#141816] border border-[#232A26]">
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-opacity duration-300"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Part C: .partners-block — Auspiciadores y Colaboradores */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B0B8B4]">
              Auspiciadores y Colaboradores
            </p>
            <span className="text-xs text-[#7E8782]">
              Espacios institucionales disponibles · Temporada 2026
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {SPONSORS.map((sponsor, idx) => (
              <div
                key={sponsor.id}
                className="flex items-center gap-3 p-4 bg-[#141816]/70 border border-[#232A26] rounded-[5px]"
              >
                <span className="font-display text-lg font-bold text-[#39FF14] tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-white truncate">
                    {sponsor.name}
                  </p>
                  <p className="text-[11px] text-[#B0B8B4] truncate">{sponsor.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
