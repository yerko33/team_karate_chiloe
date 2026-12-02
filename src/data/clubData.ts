export type ProgramCategory =
  | 'Karate Kids'
  | 'Juveniles y Adultos'
  | 'Competencia';

export type BookingInterest =
  | 'Karate Kids'
  | 'Juveniles y Adultos'
  | 'Equipo de Competencia WKF'
  | 'Delegación Open Team Chiloé'
  | 'Seminario Reglamento WKF 2026';

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  category: ProgramCategory;
  bookingValue: BookingInterest;
  audience: string;
  scheduleSummary: string;
  focus: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ScheduleSlot {
  id: string;
  category: ProgramCategory;
  bookingValue: BookingInterest;
  groupLabel: string;
  days: string;
  time: string;
  ageRange: string;
  modality: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  imageAlt: string;
}

export const WHATSAPP_NUMBER = '56978451290';
export const INSTAGRAM_HANDLE = '@teamchiloe_karatewkfoficial';
export const INSTAGRAM_URL = 'https://www.instagram.com/teamchiloe_karatewkfoficial/';

export const HERO_COUNTERS = [
  {
    value: '100%',
    label: 'Reglamento WKF',
  },
  {
    value: '5+ Años',
    label: 'Todas las Edades',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'karate-kids',
    number: '01',
    title: 'Karate Kids (Infantil)',
    category: 'Karate Kids',
    bookingValue: 'Karate Kids',
    audience: '5 a 11 años',
    scheduleSummary: 'Lun a Jue · 17:30 – 18:30 hrs',
    focus: 'Formación base y valores',
    description:
      'Ideal para niños y niñas. Desarrolla coordinación, respeto, autocontrol, concentración y confianza mientras se divierten en un entorno seguro y guiado.',
    highlights: [
      'Motricidad, equilibrio y postura',
      'Disciplina positiva y respeto al compañero',
      'Grupos segmentados por edad',
    ],
    image: '/src/assets/images/programa_karate_kids_1796181288410.jpg',
    imageAlt: 'Niños y niñas practicando Karate Kids WKF en tatami con uniforme blanco',
  },
  {
    id: 'juveniles-adultos',
    number: '02',
    title: 'Juveniles y Adultos',
    category: 'Juveniles y Adultos',
    bookingValue: 'Juveniles y Adultos',
    audience: 'Desde 12 años',
    scheduleSummary: 'Lun a Vie · 18:45 – 21:00 hrs',
    focus: 'Todos los niveles',
    description:
      'Acondicionamiento físico integral, técnica de Karate WKF, manejo del estrés y superación personal. No requiere experiencia previa para comenzar.',
    highlights: [
      'Técnica progresiva de Kata y Kumite',
      'Resistencia, fuerza funcional y movilidad',
      'Ambiente de camaradería y exigencia saludable',
    ],
    image: '/src/assets/images/programa_juveniles_adultos_1796181288827.jpg',
    imageAlt: 'Jóvenes y adultos entrenando técnica de Karate WKF en tatami',
  },
  {
    id: 'competencia-wkf',
    number: '03',
    title: 'Equipo de Competencia WKF',
    category: 'Competencia',
    bookingValue: 'Equipo de Competencia WKF',
    audience: 'Selección del club',
    scheduleSummary: 'Lun, Mié, Vie y Sáb · Horario Selección',
    focus: 'Kata y Kumite oficial',
    description:
      'Preparación técnica y táctica en Kata y Kumite bajo reglamento oficial WKF para representar a Chiloé en torneos regionales, nacionales e internacionales.',
    highlights: [
      'Planificación táctica y análisis de combate',
      'Simulacros con puntuación y arbitraje WKF',
      'Preparación para circuitos federados de Chile',
    ],
    image: '/src/assets/images/programa_competencia_wkf_1796181289044.jpg',
    imageAlt: 'Atletas de Team Chiloé compitiendo en Kumite bajo reglamento oficial WKF',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      '“Mi hijo comenzó con mucha timidez a los 6 años y hoy espera cada lunes para ir al dojo. Ha mejorado su concentración en el colegio, su postura y el respeto hacia sus compañeros.”',
    author: 'Carolina Paredes',
    role: 'Apoderada · Karate Kids Chiloé',
    image: '/src/assets/images/programa_karate_kids_1796181288410.jpg',
    imageAlt: 'Estudiantes de Karate Kids entrenando en Team Chiloé',
  },
  {
    id: 'test-2',
    quote:
      '“Empecé desde cero buscando una actividad física seria para liberar el estrés del trabajo. El ambiente es respetuoso, exigente y con técnica real de Karate WKF.”',
    author: 'Rodrigo Mansilla',
    role: 'Alumno · Programa Juveniles y Adultos',
    image: '/src/assets/images/programa_juveniles_adultos_1796181288827.jpg',
    imageAlt: 'Entrenamiento de Juveniles y Adultos en Team Chiloé',
  },
  {
    id: 'test-3',
    quote:
      '“Entrenar bajo reglamento oficial WKF en la isla nos ha permitido competir de igual a igual en campeonatos de la Región de Los Lagos y torneos nacionales federados.”',
    author: 'Matías Almonacid',
    role: 'Deportista · Equipo de Competencia WKF',
    image: '/src/assets/images/programa_competencia_wkf_1796181289044.jpg',
    imageAlt: 'Competidores de Team Chiloé en tatami WKF',
  },
];

export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  {
    id: 'kids-inicial',
    category: 'Karate Kids',
    bookingValue: 'Karate Kids',
    groupLabel: 'Karate Kids Inicial',
    days: 'Lunes y Miércoles',
    time: '17:30 – 18:30 hrs',
    ageRange: '5 a 7 años',
    modality: 'Motricidad y fundamentos',
  },
  {
    id: 'kids-avanzado',
    category: 'Karate Kids',
    bookingValue: 'Karate Kids',
    groupLabel: 'Karate Kids Formativo',
    days: 'Martes y Jueves',
    time: '17:30 – 18:30 hrs',
    ageRange: '8 a 11 años',
    modality: 'Técnica base y coordinación',
  },
  {
    id: 'juv-adultos-tarde',
    category: 'Juveniles y Adultos',
    bookingValue: 'Juveniles y Adultos',
    groupLabel: 'Juveniles y Adultos',
    days: 'Lunes, Miércoles y Viernes',
    time: '19:45 – 21:00 hrs',
    ageRange: 'Desde 12 años',
    modality: 'Acondicionamiento y técnica WKF',
  },
  {
    id: 'juv-adultos-martes',
    category: 'Juveniles y Adultos',
    bookingValue: 'Juveniles y Adultos',
    groupLabel: 'Fundamentos y Kata',
    days: 'Martes y Jueves',
    time: '18:45 – 19:45 hrs',
    ageRange: 'Desde 12 años',
    modality: 'Iniciación y perfeccionamiento',
  },
  {
    id: 'competencia-semana',
    category: 'Competencia',
    bookingValue: 'Equipo de Competencia WKF',
    groupLabel: 'Selección Kumite y Kata',
    days: 'Lunes, Miércoles y Viernes',
    time: '18:35 – 19:45 hrs',
    ageRange: 'Preselección y Selección',
    modality: 'Táctica y preparación federada',
  },
  {
    id: 'sabado-general',
    category: 'Karate Kids',
    bookingValue: 'Karate Kids',
    groupLabel: 'Práctica Sabatina Kids y Familias',
    days: 'Sábado',
    time: '10:00 – 11:15 hrs',
    ageRange: '5 a 11 años',
    modality: 'Repaso técnico y trabajo en equipo',
  },
  {
    id: 'sabado-competencia',
    category: 'Competencia',
    bookingValue: 'Equipo de Competencia WKF',
    groupLabel: 'Topes y Reglamento WKF',
    days: 'Sábado',
    time: '11:30 – 13:00 hrs',
    ageRange: 'Juveniles y Selección',
    modality: 'Simulacro oficial de competencia',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'edad-minima',
    question: '¿Desde qué edad pueden entrar a Karate Kids?',
    answer:
      'Recibimos niños y niñas desde los 5 años. Trabajamos en grupos adaptados por edad (5 a 7 años y 8 a 11 años) para que cada estudiante desarrolle su coordinación, concentración y confianza a su propio ritmo.',
  },
  {
    id: 'sin-experiencia',
    question: '¿Se necesita experiencia previa o saber artes marciales?',
    answer:
      'No se necesita ninguna experiencia previa. Todos nuestros programas de iniciación están pensados para partir desde cero, cuidando la progresión física y técnica de niños, jóvenes y adultos.',
  },
  {
    id: 'ropa-prueba',
    question: '¿Qué ropa deben llevar a la clase de prueba?',
    answer:
      'Para la clase de prueba solo necesitas buzo o calza cómoda, polera deportiva y una botella de agua. Entrenamos descalzos sobre tatami oficial, así que no necesitas comprar karategi ni protecciones para empezar.',
  },
  {
    id: 'que-es-wkf',
    question: '¿Qué significa que sea Karate WKF?',
    answer:
      'WKF (World Karate Federation) es el organismo rector del Karate Olímpico reconocido por el Comité Olímpico Internacional. Su enfoque prioriza la técnica precisa, el control estricto del contacto, la seguridad en el tatami y la proyección hacia campeonatos regionales, nacionales e internacionales.',
  },
  {
    id: 'inscripcion-despues',
    question: '¿Cómo continúa el proceso después de la clase de prueba?',
    answer:
      'Al terminar la clase de prueba, nuestro equipo técnico orienta al alumno o apoderado sobre el horario más adecuado según su edad y objetivos, entregando toda la información de matrícula y valores de forma clara y directa.',
  },
];

export const SPONSORS = [
  {
    id: 'sponsor-1',
    name: 'Colaborador Deportivo Chiloé',
    role: 'Equipamiento y Tatami',
  },
  {
    id: 'sponsor-2',
    name: 'Red Kinesiología Austral',
    role: 'Prevención y Salud Deportiva',
  },
  {
    id: 'sponsor-3',
    name: 'Comercio Local Archipiélago',
    role: 'Apoyo a Delegaciones',
  },
  {
    id: 'sponsor-4',
    name: 'Espacio Institucional',
    role: 'Auspiciador Disponible 2026',
  },
];
