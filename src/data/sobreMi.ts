export interface TimelineMilestone {
  id: string;
  period: string;
  stage: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
}

export type CertificationIconKey =
  | "graduationCap"
  | "award"
  | "badgeCheck"
  | "stethoscope";

export interface CertificationItem {
  id: string;
  title: string;
  institution: string;
  reference: string;
  summary: string;
  icon: CertificationIconKey;
}

export interface CongressItem {
  id: string;
  title: string;
  ctaLabel: string;
  year: string;
  location: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

/**
 * Datos centralizados de la página /sobre-mi.
 * Estructura lista para reemplazar fechas, números de registro, fotografías
 * documentales y memorias definitivas cuando el Dr. Juan Pablo Guido las envíe.
 */
export const SOBRE_MI_DATA = {
  hero: {
    kicker: "CONOCE MI TRAYECTORIA",
    title: "Sobre Mí",
    subtitle: "Dr. Juan Pablo Guido — Médico Internista y Diabetólogo",
    portrait: "/images/dr-guido-biografia.jpg",
    portraitAlt:
      "Dr. Juan Pablo Guido con bata médica y estetoscopio en consulta",
    bioIntro:
      "Comprometido con una medicina humana, científica y preventiva. Mi propósito es acompañar a cada paciente en el control de su salud con empatía, rigor clínico y cercanía en Centro Médico Mendell.",
    quote:
      "«La medicina no solo trata la enfermedad, sino que cuida de la persona.»",
  },

  timelineHeading: "Mi Trayectoria",
  timeline: [
    {
      id: "formacion-medica",
      period: "2008 – 2014",
      stage: "Formación Médica",
      title: "Médico y Cirujano — UNAN Managua",
      description:
        "Formación de grado con excelencia académica en la Universidad Nacional Autónoma de Nicaragua, sentando las bases de la medicina clínica integral.",
      image: "/images/clinica-mendell.jpg",
      imageAlt: "Campus y formación universitaria en Medicina y Cirugía",
      imageClassName: "object-cover object-center",
    },
    {
      id: "especializacion",
      period: "2015 – 2018",
      stage: "Especialización",
      title: "Especialidad en Medicina Interna",
      description:
        "Residencia y práctica clínica intensiva en Hospital Escuela, atendiendo pacientes adultos con patologías complejas y enfermedades crónicas.",
      image: "/images/dr-guido-estetoscopio.jpg",
      imageAlt: "Práctica clínica durante la especialidad en Medicina Interna",
      imageClassName: "object-cover object-[22%_20%] scale-105",
    },
    {
      id: "sub-especializacion",
      period: "2019 – 2021",
      stage: "Sub-especialización",
      title: "Diabetología y Metabolismo",
      description:
        "Formación avanzada en control glucémico integral, insulinoterapia moderna, nefroprotección y prevención de complicaciones cardiometabólicas.",
      image: "/images/servicio-diabetes.jpg",
      imageAlt: "Capacitación clínica en Diabetología y Metabolismo",
      imageClassName: "object-cover object-center",
    },
    {
      id: "practica-docencia",
      period: "2022 – Actualidad",
      stage: "Práctica y Docencia",
      title: "Centro Médico Mendell & Docencia",
      description:
        "Consulta privada especializada en Managua y labor docente, impulsando educación médica continua para pacientes y profesionales de la salud.",
      image: "/images/dr-guido-consulta.jpg",
      imageAlt: "Dr. Juan Pablo Guido en consulta privada en Centro Médico Mendell",
      imageClassName: "object-cover object-[50%_18%]",
    },
  ] as TimelineMilestone[],

  certificationsHeading: "Títulos y Certificaciones",
  certifications: [
    {
      id: "titulo-medico-cirujano",
      title: "Título de Médico Cirujano — UNAN (Reg. 12458)",
      institution: "Universidad Nacional Autónoma de Nicaragua (UNAN-Managua)",
      reference: "Registro profesional de referencia: 12458 (editable)",
      summary:
        "Grado universitario en Medicina y Cirugía con habilitación para el ejercicio clínico integral en Nicaragua.",
      icon: "graduationCap",
    },
    {
      id: "especialista-medicina-interna",
      title: "Especialista en Medicina Interna — MINSA / UNAN",
      institution: "Ministerio de Salud (MINSA) / UNAN-Managua",
      reference: "Especialidad clínica de posgrado",
      summary:
        "Acreditación oficial como médico especialista en diagnóstico, manejo integral y seguimiento de enfermedades del adulto.",
      icon: "award",
    },
    {
      id: "diplomado-diabetologia",
      title: "Diplomado en Diabetología — Certificación Internacional",
      institution: "Formación de posgrado en Diabetes y Metabolismo",
      reference: "Actualización continua bajo guías ADA / ALAD / KDIGO",
      summary:
        "Certificación especializada en el abordaje avanzado de diabetes mellitus, insulinoterapia y protección cardiorrenal.",
      icon: "badgeCheck",
    },
    {
      id: "miembro-asociacion-medica",
      title: "Miembro Activo — Asociación Médica de Nicaragua",
      institution:
        "Asociación Nicaragüense de Medicina Interna / Asociación Médica de Nicaragua",
      reference: "Membresía activa vigente",
      summary:
        "Participación gremial y académica permanente en actualización científica y estándares éticos de atención clínica.",
      icon: "stethoscope",
    },
  ] as CertificationItem[],

  congressKicker: "Galería de Participación y Congresos",
  congressHeading: "Congresos, Docencia y Educación",
  congresses: [
    {
      id: "congreso-nacional-diabetes",
      title: "Congreso Nacional de Diabetes — Ponente Invitado (2023)",
      ctaLabel: "Ver memoria",
      year: "2023",
      location: "Managua, Nicaragua",
      summary:
        "Participación como ponente invitado compartiendo actualización práctica sobre control glucémico temprano y protección renal en diabetes tipo 2.",
      highlights: [
        "Enfoque clínico basado en evidencia de las guías ADA y KDIGO.",
        "Discusión de casos reales de insulinización segura y nefroprotección.",
        "Espacio preparado para enlazar la memoria o presentación oficial.",
      ],
      image: "/images/servicio-medicina-interna.jpg",
      imageAlt: "Ponencia en el Congreso Nacional de Diabetes",
    },
    {
      id: "jornadas-educacion-paciente",
      title: "Jornadas de Educación al Paciente — Centro Médico Mendell",
      ctaLabel: "Ver galería",
      year: "Programa continuo",
      location: "Centro Médico Mendell, Managua",
      summary:
        "Sesiones educativas dirigidas a pacientes y familiares sobre automonitoreo de glucosa, alimentación práctica y prevención de hipertensión.",
      highlights: [
        "Talleres participativos en lenguaje claro y cercano.",
        "Resolución de dudas cotidianas sobre medicamentos y hábitos.",
        "Espacio listo para incorporar fotografías reales de las jornadas.",
      ],
      image: "/images/clinica-mendell.jpg",
      imageAlt: "Jornadas de Educación al Paciente en Centro Médico Mendell",
    },
    {
      id: "investigacion-actualizacion",
      title: "Investigación & Actualización Médica",
      ctaLabel: "Ver artículo",
      year: "Publicaciones y docencia",
      location: "Medicina Interna y Diabetología",
      summary:
        "Revisión crítica de literatura científica, docencia clínica y divulgación rigurosa sobre síndrome cardiometabólico y salud renal.",
      highlights: [
        "Síntesis clínica sobre iSGLT2, finerenona y prevención de daño renal silencioso.",
        "Acompañamiento formativo a médicos y pacientes en educación terapéutica.",
        "Espacio preparado para vincular artículos o documentos PDF definitivos.",
      ],
      image: "/images/servicio-renal.jpg",
      imageAlt: "Investigación y actualización médica en medicina interna",
    },
  ] as CongressItem[],
} as const;
