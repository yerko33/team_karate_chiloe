import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { PROGRAMS, type BookingInterest, type ProgramItem } from '../data/clubData';

interface ProgramsSectionProps {
  onOpenBooking: (interest: BookingInterest) => void;
}

const ProgramRow: React.FC<{
  program: ProgramItem;
  index: number;
  onOpenBooking: (interest: BookingInterest) => void;
}> = ({ program, index, onOpenBooking }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group py-10 sm:py-12 border-b border-white/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12"
    >
      {/* Left content (.left-block-content) */}
      <div className="flex-1 min-w-0">
        <button
          type="button"
          onClick={() => onOpenBooking(program.bookingValue)}
          className="text-left font-display text-3xl sm:text-4xl font-bold text-white hover:text-[#39FF14] tracking-tight transition-colors duration-200 cursor-pointer"
        >
          {program.title}
        </button>

        <p className="mt-3 text-sm sm:text-base text-[#B0B8B4] leading-relaxed max-w-2xl">
          {program.description}
        </p>

        {/* Benefit lines */}
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-xs sm:text-sm text-[#D6DDD9]">
          {program.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="text-[#39FF14] font-bold" aria-hidden="true">
                —
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Metadata row matching .data-time-block */}
        <div className="mt-5 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#D6DDD9]">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#39FF14] shrink-0" aria-hidden="true" />
            <span>{program.audience}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#39FF14] shrink-0" aria-hidden="true" />
            <span className="tabular-nums">{program.scheduleSummary}</span>
          </div>
        </div>

        {/* Action link matching .link-with-icon-white */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => onOpenBooking(program.bookingValue)}
            className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#39FF14] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] rounded-sm"
          >
            <span>Agendar clase de prueba</span>
            <ArrowRight className="w-4 h-4 text-[#39FF14] group-hover:translate-x-1.5 transition-transform duration-200" />
          </button>
        </div>
      </div>

      {/* Right image (.image-link-block — min-w-[470px] h-[250px] on desktop) */}
      <div
        onClick={() => onOpenBooking(program.bookingValue)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenBooking(program.bookingValue);
          }
        }}
        aria-label={`Ver e inscribirse en ${program.title}`}
        className="w-full lg:w-[470px] h-[240px] sm:h-[265px] shrink-0 overflow-hidden bg-[#0A0C0B] border border-[#232A26] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
      >
        {!imgError ? (
          <img
            src={program.image}
            alt={program.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#0A0C0B] text-white font-display text-2xl">
            {program.title}
          </div>
        )}
      </div>
    </motion.article>
  );
};

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="programas" className="py-20 sm:py-24 bg-[#141816] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header matching .heading-content */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/20">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#39FF14]">
              Formación por etapas
            </p>
            <h2
              className="mt-2 font-display font-bold text-white tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}
            >
              Nuestros Programas
            </h2>
          </div>

          <a
            href="#horarios"
            className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 btn-secondary-wkf text-sm whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Ver Horarios
          </a>
        </div>

        {/* Horizontal Split List Rows */}
        <div>
          {PROGRAMS.map((program, idx) => (
            <ProgramRow
              key={program.id}
              program={program}
              index={idx}
              onOpenBooking={onOpenBooking}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
