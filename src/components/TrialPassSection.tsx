import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, type BookingInterest } from '../data/clubData';

const INLINE_OPTIONS: BookingInterest[] = [
  'Karate Kids',
  'Juveniles y Adultos',
  'Equipo de Competencia WKF',
];

/**
 * Replicates the Webflow .section.bgr -> .home-graphic-wrapper ("Get Your Free Pass")
 * inline dark banner section directly above the FAQ split section.
 */
export const TrialPassSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<BookingInterest>('Karate Kids');
  const [error, setError] = useState('');
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (trimmedName.length < 2) {
      setError('Por favor ingresa el nombre del alumno o apoderado.');
      return;
    }

    if (cleanedPhone.length < 8 || !/^[+0-9()-]+$/.test(cleanedPhone)) {
      setError('Ingresa un WhatsApp válido (ej. +56 9 1234 5678).');
      return;
    }

    setError('');
    const msg = `Hola Team Chiloé Karate WKF Oficial. Soy ${trimmedName} (WhatsApp: ${phone.trim()}). Me gustaría agendar una clase de prueba en el programa: ${interest}.`;
    setPreparedMessage(msg);
  };

  const waUrl = preparedMessage
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(preparedMessage)}`
    : '#';

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-[#141816] border-t border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-14"
        >
          {/* Left .home-graphic-text */}
          <div className="lg:w-5/12">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#39FF14]">
              Primera clase sin costo
            </p>
            <h2
              className="mt-2 font-display font-bold text-white tracking-tight leading-tight text-balance"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}
            >
              Agenda tu Clase de Prueba
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#D6DDD9] leading-relaxed max-w-md">
              Ven a conocer el dojo sin compromiso. Solo necesitas buzo cómodo, polera y botella de
              agua para participar sobre el tatami.
            </p>
          </div>

          {/* Right .form-block-contact-block */}
          <div className="w-full lg:w-7/12">
            {!preparedMessage ? (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nombre del alumno o apoderado"
                    aria-label="Nombre del alumno o apoderado"
                    className="w-full min-h-[48px] px-4 py-3 bg-[#0A0C0B] border border-[#2B342E] focus:border-[#39FF14] rounded-[5px] text-sm text-white placeholder:text-[#7E8782] focus:outline-none"
                    required
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="WhatsApp (+56 9 ...)"
                    aria-label="WhatsApp de contacto"
                    className="w-full min-h-[48px] px-4 py-3 bg-[#0A0C0B] border border-[#2B342E] focus:border-[#39FF14] rounded-[5px] text-sm text-white placeholder:text-[#7E8782] tabular-nums focus:outline-none"
                    required
                  />
                </div>

                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value as BookingInterest)}
                  aria-label="Programa de interés"
                  className="w-full min-h-[48px] px-4 py-3 bg-[#0A0C0B] border border-[#2B342E] focus:border-[#39FF14] rounded-[5px] text-sm text-white focus:outline-none"
                >
                  {INLINE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      Programa: {option}
                    </option>
                  ))}
                </select>

                {error && (
                  <p className="text-xs sm:text-sm text-red-400 font-medium" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-[48px] px-8 py-3 btn-primary-wkf text-sm sm:text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Solicitar Clase de Prueba
                </button>
              </form>
            ) : (
              <div className="p-5 bg-[#0A0C0B] border border-[#39FF14]/45 rounded-[5px] space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#39FF14]">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Mensaje preparado para WhatsApp:</span>
                </div>
                <p className="text-sm text-[#D6DDD9] leading-relaxed">{preparedMessage}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 btn-primary-wkf text-sm"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Enviar por WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 btn-secondary-wkf text-sm cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copiar texto</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreparedMessage(null)}
                    className="text-xs text-[#B0B8B4] hover:text-white ml-auto cursor-pointer"
                  >
                    Editar
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
