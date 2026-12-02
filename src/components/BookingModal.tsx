import React, { useEffect, useState } from 'react';
import { X, MessageCircle, Check, Copy } from 'lucide-react';
import { WHATSAPP_NUMBER, type BookingInterest } from '../data/clubData';

interface BookingModalProps {
  isOpen: boolean;
  initialInterest: BookingInterest;
  scheduleLabel?: string;
  onClose: () => void;
}

const INTEREST_OPTIONS: BookingInterest[] = [
  'Karate Kids',
  'Juveniles y Adultos',
  'Equipo de Competencia WKF',
  'Delegación Open Team Chiloé',
  'Seminario Reglamento WKF 2026',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialInterest,
  scheduleLabel,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<BookingInterest>(initialInterest);
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setInterest(initialInterest);
    setSubmittedMessage(null);
    setError('');
    setCopied(false);
  }, [initialInterest, scheduleLabel, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEventBooking =
    interest === 'Delegación Open Team Chiloé' || interest === 'Seminario Reglamento WKF 2026';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (trimmedName.length < 2) {
      setError('Por favor ingresa el nombre del alumno, apoderado o club.');
      return;
    }

    if (cleanedPhone.length < 8 || !/^[+0-9()-]+$/.test(cleanedPhone)) {
      setError('Ingresa un número de WhatsApp válido (ej. +56 9 1234 5678).');
      return;
    }

    setError('');

    const schedulePart = scheduleLabel ? `\nHorario / Referencia: ${scheduleLabel}` : '';
    const message = isEventBooking
      ? `Hola Team Chiloé Karate WKF Oficial. Soy ${trimmedName} (WhatsApp: ${phone.trim()}). Quisiera coordinar inscripción para: ${interest}.${schedulePart}`
      : `Hola Team Chiloé Karate WKF Oficial. Soy ${trimmedName} (WhatsApp: ${phone.trim()}). Me gustaría agendar una clase de prueba en el programa: ${interest}.${schedulePart}`;

    setSubmittedMessage(message);
  };

  const whatsappUrl = submittedMessage
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(submittedMessage)}`
    : '#';

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#141816] border border-[#2A332D] rounded-2xl p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold text-[#39FF14]">Team Chiloé Karate WKF</p>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5"
            >
              {isEventBooking ? 'Reserva e Inscripción' : 'Agenda tu Clase de Prueba'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="w-10 h-10 rounded-lg border border-white/10 bg-[#0A0C0B] text-[#B0B8B4] hover:text-white hover:border-[#39FF14]/60 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submittedMessage ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            {scheduleLabel && (
              <div className="text-xs sm:text-sm text-[#D0D7D3] bg-[#0A0C0B] border border-white/10 rounded-lg px-3.5 py-2.5">
                <span className="text-[#39FF14] font-semibold">Selección: </span>
                <span className="tabular-nums">{scheduleLabel}</span>
              </div>
            )}

            <div>
              <label htmlFor="booking-name" className="block text-sm font-medium text-white mb-1.5">
                {isEventBooking
                  ? 'Nombre del entrenador, club o participante'
                  : 'Nombre del alumno o apoderado'}
              </label>
              <input
                id="booking-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Camila Vargas / Apoderado de Martín"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#0A0C0B] border border-[#2B342E] focus:border-[#39FF14] text-sm text-white placeholder:text-[#6E7772] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="booking-phone" className="block text-sm font-medium text-white mb-1.5">
                WhatsApp de contacto
              </label>
              <input
                id="booking-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej: +56 9 8765 4321"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#0A0C0B] border border-[#2B342E] focus:border-[#39FF14] text-sm text-white placeholder:text-[#6E7772] tabular-nums focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="booking-interest"
                className="block text-sm font-medium text-white mb-1.5"
              >
                Programa o actividad de interés
              </label>
              <select
                id="booking-interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value as BookingInterest)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#0A0C0B] border border-[#2B342E] focus:border-[#39FF14] text-sm text-white focus:outline-none"
              >
                {INTEREST_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p className="text-xs sm:text-sm text-red-400 font-medium" role="alert">
                {error}
              </p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onClose}
                className="sm:w-1/3 min-h-[46px] px-4 py-2.5 rounded-lg border border-white/15 bg-transparent hover:bg-white/5 text-sm font-semibold text-[#D0D7D3] transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="sm:w-2/3 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#39FF14] hover:bg-[#66FF00] text-[#0A0C0B] text-sm font-bold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Preparar mensaje de WhatsApp</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#39FF14]">
              <Check className="w-5 h-5 shrink-0" />
              <span>¡Listo! Tu solicitud quedó preparada para WhatsApp</span>
            </div>

            <div className="p-4 rounded-xl bg-[#0A0C0B] border border-[#2B342E] text-xs sm:text-sm text-[#D6DDD9] whitespace-pre-line leading-relaxed">
              {submittedMessage}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#39FF14] hover:bg-[#66FF00] text-[#0A0C0B] text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Enviar por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 bg-[#0A0C0B] hover:border-[#39FF14] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#39FF14]" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#B0B8B4]" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSubmittedMessage(null)}
              className="w-full text-center text-xs text-[#B0B8B4] hover:text-white pt-1 cursor-pointer"
            >
              Editar datos del formulario
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
