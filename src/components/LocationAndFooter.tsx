import React from 'react';
import { MapPin, Clock, Instagram, MessageCircle } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
  type BookingInterest,
} from '../data/clubData';
import { DragonLogo } from './DragonLogo';

interface LocationAndFooterProps {
  onOpenBooking: (interest?: BookingInterest) => void;
}

export const LocationAndFooter: React.FC<LocationAndFooterProps> = ({ onOpenBooking }) => {
  const directWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hola Team Chiloé Karate WKF, me gustaría recibir información sobre sus clases y horarios.'
  )}`;

  return (
    <>
      {/* Ubicación y Contacto */}
      <section id="contacto" className="py-20 sm:py-24 bg-[#0A0C0B] border-t border-white/10 mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#39FF14]">
                  Ubicación y contacto
                </p>
                <h2
                  className="mt-2 font-display font-bold text-white tracking-tight leading-tight text-balance"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}
                >
                  Entrena con nosotros en Chiloé
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#B0B8B4] leading-relaxed">
                  Nuestro dojo recibe alumnos de toda la Isla Grande de Chiloé. Acércate a conocer
                  el tatami o coordina tu primera clase directamente por WhatsApp.
                </p>

                <dl className="mt-8 space-y-5 border-t border-white/10 pt-6">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#39FF14] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-[#B0B8B4]">Dirección referencial</dt>
                      <dd className="text-sm sm:text-base font-medium text-white mt-0.5">
                        Dojo Central Team Chiloé · Sector Centro, Castro, Chiloé, Región de Los
                        Lagos, Chile
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#39FF14] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-[#B0B8B4]">Horarios de atención</dt>
                      <dd className="text-sm sm:text-base font-medium text-white mt-0.5 tabular-nums">
                        Lunes a Viernes 17:30 – 21:00 hrs · Sábados 10:00 – 13:00 hrs
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Instagram
                      className="w-5 h-5 text-[#39FF14] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#B0B8B4]">Instagram oficial</dt>
                      <dd className="mt-0.5">
                        <a
                          href={INSTAGRAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm sm:text-base font-semibold text-white hover:text-[#39FF14] transition-colors"
                        >
                          {INSTAGRAM_HANDLE}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3 btn-primary-wkf text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Escribir por WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onOpenBooking('Karate Kids')}
                  className="min-h-[48px] inline-flex items-center justify-center px-7 py-3 btn-secondary-wkf text-sm whitespace-nowrap cursor-pointer"
                >
                  Agendar Clase de Prueba
                </button>
              </div>
            </div>

            {/* Clean Architectural Map Card */}
            <div className="lg:col-span-6 bg-[#141816] border border-[#232A26] rounded-[5px] p-6 sm:p-8 flex flex-col justify-between min-h-[300px]">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#39FF14]">Región de Los Lagos</p>
                  <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                    Isla Grande de Chiloé · Sede Castro
                  </h3>
                </div>
                <MapPin className="w-6 h-6 text-[#39FF14] shrink-0" aria-hidden="true" />
              </div>

              <div className="my-6 flex-1 flex items-center justify-center bg-[#0A0C0B] border border-white/5 p-5">
                <svg
                  viewBox="0 0 400 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full max-w-[360px] h-auto"
                  role="img"
                  aria-label="Mapa referencial de ubicación del dojo en Castro, Chiloé"
                >
                  <line x1="0" y1="50" x2="400" y2="50" stroke="#18201B" strokeWidth="1" />
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#18201B" strokeWidth="1" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="#18201B" strokeWidth="1" />
                  <line x1="100" y1="0" x2="100" y2="200" stroke="#18201B" strokeWidth="1" />
                  <line x1="200" y1="0" x2="200" y2="200" stroke="#18201B" strokeWidth="1" />
                  <line x1="300" y1="0" x2="300" y2="200" stroke="#18201B" strokeWidth="1" />

                  <path
                    d="M150 28L182 32L196 58L185 88L202 108L188 138L176 170L148 166L134 134L142 96L136 58L150 28Z"
                    fill="#141816"
                    stroke="#2B3730"
                    strokeWidth="1.5"
                  />
                  <path d="M214 96L228 94L232 108L216 112Z" fill="#141816" stroke="#2B3730" />
                  <path d="M208 122L222 120L224 132L210 134Z" fill="#141816" stroke="#2B3730" />

                  <path
                    d="M166 36L172 72L174 102L166 156"
                    stroke="#39FF14"
                    strokeOpacity="0.4"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  <circle cx="174" cy="100" r="14" fill="#39FF14" fillOpacity="0.16" />
                  <circle cx="174" cy="100" r="5" fill="#39FF14" />

                  <text
                    x="194"
                    y="104"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Castro · Dojo Central
                  </text>
                  <text
                    x="194"
                    y="120"
                    fill="#B0B8B4"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Ancud · Dalcahue · Chonchi · Quellón
                  </text>
                </svg>
              </div>

              <p className="text-xs text-[#B0B8B4] leading-relaxed">
                ¿Vienes de Ancud, Dalcahue, Chonchi o Quellón? Escríbenos por WhatsApp para
                coordinar horarios y orientarte con la llegada al dojo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Webflow Centered Footer (.footer with ambient neon glow ellipse) */}
      <footer className="relative bg-[#070807] border-t border-white/10 pt-20 pb-12 overflow-hidden">
        {/* .orange-elipse adapted to Team Chiloé neon green */}
        <div
          className="pointer-events-none absolute -bottom-36 left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full bg-[#39FF14]/20 blur-[150px]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* .footer-wrapper centered brand CTA block */}
          <div className="flex flex-col items-center text-center pb-12 mb-10 border-b border-white/20">
            <DragonLogo className="w-12 h-12" />

            <h2
              className="mt-6 font-display font-bold text-white tracking-tight leading-none text-balance"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
            >
              Entrenemos Juntos
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#B0B8B4] max-w-lg leading-relaxed">
              Forma parte de Team Chiloé Karate WKF Oficial. Clases formativas y competitivas en
              Castro, Región de Los Lagos.
            </p>

            <button
              type="button"
              onClick={() => onOpenBooking('Karate Kids')}
              className="mt-7 min-h-[48px] px-8 py-3 btn-primary-wkf text-sm sm:text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Agendar Clase de Prueba
            </button>
          </div>

          {/* .footer-bottom-wrapper */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-xs sm:text-sm text-[#B0B8B4]">
              © {new Date().getFullYear()} Team Chiloé Karate WKF Oficial · Chiloé, Chile.
            </p>

            <nav
              aria-label="Enlaces del pie de página"
              className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-[#D6DDD9]"
            >
              <a href="#inicio" className="hover:text-[#39FF14] transition-colors">
                Inicio
              </a>
              <a href="#programas" className="hover:text-[#39FF14] transition-colors">
                Programas
              </a>
              <a href="#horarios" className="hover:text-[#39FF14] transition-colors">
                Horarios
              </a>
              <a href="#torneos" className="hover:text-[#39FF14] transition-colors">
                Torneos y Seminarios
              </a>
              <a href="#preguntas" className="hover:text-[#39FF14] transition-colors">
                Preguntas Frecuentes
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#39FF14] transition-colors"
              >
                Instagram
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
};
