import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import {
  SCHEDULE_SLOTS,
  type BookingInterest,
  type ProgramCategory,
} from '../data/clubData';
import { CornerVector } from './CornerVector';

interface ScheduleSectionProps {
  onOpenBooking: (interest: BookingInterest, scheduleLabel?: string) => void;
}

type FilterOption = 'Todos' | ProgramCategory;

const FILTER_TABS: FilterOption[] = [
  'Todos',
  'Karate Kids',
  'Juveniles y Adultos',
  'Competencia',
];

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ onOpenBooking }) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('Todos');

  const filteredSlots =
    activeFilter === 'Todos'
      ? SCHEDULE_SLOTS
      : SCHEDULE_SLOTS.filter((slot) => slot.category === activeFilter);

  return (
    <section id="horarios" className="py-20 sm:py-24 bg-[#0A0C0B] border-t border-white/10 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Centered Title matching .section-title-wrapper.centered in Webflow */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#39FF14]">
            Planificación semanal
          </p>
          <h2
            className="mt-2 font-display font-bold text-white tracking-tight leading-tight text-balance"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}
          >
            Horarios de Entrenamiento
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B0B8B4] leading-relaxed">
            Filtra por categoría y reserva tu clase de prueba en el horario que mejor se ajuste a
            tu semana.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Filtrar horarios por categoría"
            className="inline-flex items-center gap-1.5 p-1.5 bg-[#141816] border border-[#232A26] rounded-[6px] overflow-x-auto max-w-full"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 min-h-[40px] rounded-[4px] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] ${
                    isActive
                      ? 'bg-[#39FF14] text-[#0A0C0B]'
                      : 'text-[#B0B8B4] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid with Webflow corner geometry (.top-block / .bottom-block) */}
        <div className="relative">
          <CornerVector
            variant="top-right"
            className="hidden xl:block w-[110px] h-[84px] absolute -top-8 -right-8 pointer-events-none"
          />
          <CornerVector
            variant="bottom-left"
            className="hidden xl:block w-[125px] h-[94px] absolute -bottom-8 -left-8 pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSlots.map((slot, idx) => (
              <motion.article
                key={slot.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="flex flex-col justify-between p-6 bg-[#141816] border border-[#232A26] hover:border-[#39FF14]/50 rounded-[5px] transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#B0B8B4]">
                    <span className="text-[#39FF14]">{slot.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{slot.ageRange}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white tracking-tight">
                    {slot.groupLabel}
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm text-[#B0B8B4]">{slot.modality}</p>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
                    <div className="flex items-center gap-2.5 text-sm text-[#E5EAE7]">
                      <Calendar className="w-4 h-4 text-[#39FF14] shrink-0" aria-hidden="true" />
                      <span className="font-medium">{slot.days}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm text-white">
                      <Clock className="w-4 h-4 text-[#39FF14] shrink-0" aria-hidden="true" />
                      <span className="font-semibold tabular-nums">{slot.time}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(slot.bookingValue, `${slot.days} (${slot.time})`)
                    }
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 btn-secondary-wkf text-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
                  >
                    <span>Probar esta clase</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
