import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, FileDown, Users, CheckCircle2, BookOpen } from 'lucide-react';
import type { BookingInterest } from '../data/clubData';

interface EventsSectionProps {
  onOpenBooking: (interest: BookingInterest, scheduleLabel?: string) => void;
}

function createTournamentBasesPdf(): Blob {
  const lines = [
    'OPEN TEAM CHILOE 2026 - BASES OFICIALES DE COMPETENCIA',
    'Organiza: Team Chiloe Karate WKF Oficial (Castro, Region de Los Lagos)',
    '---------------------------------------------------------------------',
    'Fecha: Sabado 17 de octubre de 2026 | Acreditacion desde las 08:30 hrs',
    'Sede: Gimnasio Fiscal de Castro, Chiloe, Chile',
    'Reglamento: World Karate Federation (WKF) vigente',
    'Modalidades: Kata Individual y Kumite Individual por categorias',
    'Divisiones: Infantil (6-11), Cadete (14-15), Junior (16-17), U21 y Senior',
    'Protecciones Kumite: Guantillas, canilleras, empeineras y bucal homologado',
    'Inscripcion de delegaciones: Hasta el 10 de octubre de 2026',
    'Contacto oficial: Instagram @teamchiloe_karatewkfoficial',
  ];

  const streamContent = [
    'BT',
    '/F1 12 Tf',
    '50 760 Td',
    '18 TL',
    ...lines.map((line, i) => `${i === 0 ? '' : 'T* '}(${line}) Tj`),
    'ET',
  ].join('\n');

  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj',
    `4 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj`,
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + '\n';
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onOpenBooking }) => {
  const [imgError, setImgError] = useState(false);
  const [basesDownloaded, setBasesDownloaded] = useState(false);

  const handleDownloadBases = () => {
    const blob = createTournamentBasesPdf();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Bases_Open_Team_Chiloe_WKF_2026.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setBasesDownloaded(true);
    window.setTimeout(() => setBasesDownloaded(false), 4500);
  };

  return (
    <section id="torneos" className="py-20 sm:py-24 bg-[#0A0C0B] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Centered Header matching Webflow Events/Blog sections */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#39FF14]">
            Centro de eventos
          </p>
          <h2
            className="mt-2 font-display font-bold text-white tracking-tight leading-tight text-balance"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}
          >
            Torneos y Seminarios Oficiales
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B0B8B4] leading-relaxed">
            Información oficial y centralizada para nuestros alumnos, apoderados y delegaciones
            visitantes.
          </p>
        </div>

        {/* 2 Featured Event Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Card 1: Open Team Chiloé */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 group flex flex-col bg-[#141816] border border-[#232A26] rounded-[5px] overflow-hidden"
          >
            <div className="relative aspect-[16/9] w-full bg-[#0E1210] overflow-hidden">
              {!imgError ? (
                <img
                  src="/src/assets/images/torneo_open_chiloe_1796181289848.jpg"
                  alt="Tatami oficial del campeonato Open Team Chiloé Karate WKF"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#0A0C0B]">
                  <span className="font-display text-2xl font-bold text-white">
                    Open Team Chiloé WKF
                  </span>
                </div>
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#141816] via-[#141816]/30 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#B0B8B4]">
                  <span className="text-[#39FF14]">Torneo Oficial WKF</span>
                  <span aria-hidden="true">·</span>
                  <span>Clubes e Invitados Nacionales</span>
                </div>

                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Open Team Chiloé
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#B0B8B4] leading-relaxed">
                  Campeonato oficial de Karate Olímpico WKF en modalidades Kata y Kumite para
                  categorías infantiles, juveniles y adultos con arbitraje federado.
                </p>

                <dl className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#39FF14] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#B0B8B4]">Fecha estimada</dt>
                      <dd className="font-semibold text-white tabular-nums">
                        Sábado 17 de octubre, 2026
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#39FF14] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#B0B8B4]">Sede del evento</dt>
                      <dd className="font-semibold text-white">Gimnasio Fiscal de Castro, Chiloé</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleDownloadBases}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 btn-secondary-wkf text-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
                >
                  {basesDownloaded ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Bases PDF descargadas</span>
                    </>
                  ) : (
                    <>
                      <FileDown className="w-4 h-4 shrink-0" />
                      <span>Descargar Bases (PDF)</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking(
                      'Delegación Open Team Chiloé',
                      'Torneo Open Team Chiloé · 17 de octubre 2026'
                    )
                  }
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 btn-primary-wkf text-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Inscribir Delegación</span>
                </button>
              </div>
            </div>
          </motion.article>

          {/* Card 2: Seminario Reglamento WKF 2026 */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 flex flex-col bg-[#141816] border border-[#232A26] rounded-[5px] overflow-hidden"
          >
            <div className="relative h-48 sm:h-52 w-full bg-[#0E1210] border-b border-white/10 flex items-center justify-center p-6 overflow-hidden">
              <svg
                viewBox="0 0 360 160"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full max-w-[340px]"
                aria-hidden="true"
              >
                <rect
                  x="20"
                  y="14"
                  width="320"
                  height="132"
                  rx="4"
                  fill="#0A0C0B"
                  stroke="#27322B"
                  strokeWidth="1.5"
                />
                <rect
                  x="52"
                  y="32"
                  width="256"
                  height="96"
                  rx="2"
                  stroke="#39FF14"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <line x1="145" y1="68" x2="145" y2="92" stroke="#EF4444" strokeWidth="3" />
                <line x1="215" y1="68" x2="215" y2="92" stroke="#3B82F6" strokeWidth="3" />
                <circle cx="180" cy="80" r="5" fill="#39FF14" />
              </svg>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B0B8B4]">
                  <span className="text-[#39FF14]">Capacitación Oficial</span>
                  <span aria-hidden="true">·</span>
                  <span>Presencial en Chiloé</span>
                </div>

                <h3 className="mt-2 font-display text-3xl font-bold text-white tracking-tight">
                  Seminario Reglamento WKF 2026
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#B0B8B4] leading-relaxed">
                  Jornada técnica y de actualización arbitral sobre criterios de puntuación en Kata y
                  Kumite, faltas y táctica de competencia para entrenadores, atletas y apoderados.
                </p>

                <dl className="mt-6 pt-5 border-t border-white/10 space-y-3.5 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#39FF14] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#B0B8B4]">Fecha programada</dt>
                      <dd className="font-semibold text-white tabular-nums">
                        Sábado 22 de agosto, 2026
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <BookOpen className="w-4 h-4 text-[#39FF14] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#B0B8B4]">Modalidad</dt>
                      <dd className="font-semibold text-white">
                        Presencial (teórico y práctico) · Castro, Chiloé
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking(
                      'Seminario Reglamento WKF 2026',
                      'Seminario Presencial · 22 de agosto 2026'
                    )
                  }
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 btn-primary-wkf text-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Reservar Cupo</span>
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
