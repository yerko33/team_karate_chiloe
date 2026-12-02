import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/clubData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="preguntas" className="pt-20 sm:pt-24 pb-10 bg-[#0A0C0B]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Exact .block-faq-wrapper: 40% left header + landscape photo, 60% right accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12"
        >
          {/* Left .header-faq (40% width) */}
          <div className="w-full lg:w-[40%] shrink-0">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#39FF14]">
              Orientación para familias
            </p>
            <h2
              className="mt-2 font-display font-bold text-white tracking-tight leading-tight text-balance"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)' }}
            >
              Preguntas Frecuentes
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#B0B8B4] leading-relaxed">
              Información clave para apoderados y nuevos alumnos que quieren iniciarse en el Karate
              Olímpico WKF en Chiloé.
            </p>

            {/* .image-faq landscape photo */}
            <div className="mt-6 h-[220px] w-full max-w-[470px] overflow-hidden bg-[#141816] border border-[#232A26]">
              <img
                src="/src/assets/images/programa_juveniles_adultos_1796181288827.jpg"
                alt="Entrenamiento formativo y técnico en el tatami de Team Chiloé"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right .accordion-wrapper-one-column (60% width) */}
          <div className="w-full lg:flex-1 space-y-4">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-[#141816] border border-[#232A26] px-6 sm:px-7 transition-colors duration-200"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#39FF14] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#39FF14] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-5 text-sm sm:text-[15px] text-[#D6DDD9] leading-relaxed border-t border-white/10 pt-4"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
