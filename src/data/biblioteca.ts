export type ResourceAudience = "pacientes" | "profesionales";

export type ResourceCategory =
  | "Planes Nutricionales"
  | "Guías de Insulinoterapia"
  | "Ejercicios y Rehabilitación"
  | "Infografías Clínicas";

export interface LibraryResource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  audience: ResourceAudience;
  pages: string;
  format: "PDF";
  pdfUrl: string;
  imagen: string;
  imagenAlt: string;
  isPlaceholder: boolean;
  summaryPoints: string[];
}

export const BIBLIOTECA_CATEGORIES: ResourceCategory[] = [
  "Planes Nutricionales",
  "Guías de Insulinoterapia",
  "Ejercicios y Rehabilitación",
  "Infografías Clínicas",
];

/**
 * Portal de recursos descargables en PDF.
 * Cuando los archivos finales del Dr. Juan Pablo Guido estén listos en `public/docs/`
 * y las imágenes definitivas en `public/images/`, basta actualizar `pdfUrl`, `imagen`
 * y cambiar `isPlaceholder` a `false`.
 */
export const BIBLIOTECA_RECURSOS: LibraryResource[] = [
  {
    id: "plan-nutricional-diabetes",
    title: "Plan Nutricional Práctico para Diabetes Mellitus",
    description:
      "Guía estructurada de porciones, método del plato, intercambio de carbohidratos y opciones de menú adaptadas a la alimentación diaria en Nicaragua.",
    category: "Planes Nutricionales",
    audience: "pacientes",
    pages: "8 páginas",
    format: "PDF",
    pdfUrl: "/docs/plan-nutricional-diabetes.pdf",
    imagen: "/images/servicio-diabetes.jpg",
    imagenAlt: "Referencia visual para plan nutricional de diabetes mellitus",
    isPlaceholder: true,
    summaryPoints: [
      "Distribución visual del plato saludable para evitar picos posprandiales.",
      "Lista práctica de alimentos de bajo índice glucémico y bebidas recomendadas.",
      "Ejemplos de desayunos, almuerzos, cenas y meriendas balanceadas.",
    ],
  },
  {
    id: "plan-nutricional-erc",
    title: "Plan Nutricional para Enfermedad Renal Crónica",
    description:
      "Orientación alimentaria para proteger la función renal mediante control de sodio, fósforo, potasio y aporte proteico adecuado.",
    category: "Planes Nutricionales",
    audience: "pacientes",
    pages: "10 páginas",
    format: "PDF",
    pdfUrl: "/docs/plan-nutricional-erc.pdf",
    imagen: "/images/servicio-renal.jpg",
    imagenAlt: "Referencia visual para nutrición en enfermedad renal crónica",
    isPlaceholder: true,
    summaryPoints: [
      "Técnicas de cocción para reducir el contenido de potasio en vegetales.",
      "Cómo leer etiquetas para identificar sodio y fosfatos añadidos.",
      "Pautas generales sujetas a ajuste individual según TFGe y laboratorios.",
    ],
  },
  {
    id: "plan-nutricional-cirrosis",
    title: "Guía Nutricional en Cirrosis y Salud Hepática",
    description:
      "Recomendaciones de fraccionamiento de comidas, merienda nocturna y protección de masa muscular para pacientes con enfermedad hepática crónica.",
    category: "Planes Nutricionales",
    audience: "pacientes",
    pages: "6 páginas",
    format: "PDF",
    pdfUrl: "/docs/plan-nutricional-cirrosis.pdf",
    imagen: "/images/esp-hepatico.jpg",
    imagenAlt: "Referencia visual para guía nutricional en salud hepática",
    isPlaceholder: true,
    summaryPoints: [
      "Importancia de evitar ayunos prolongados y realizar colación nocturna.",
      "Selección de proteínas bien toleradas para prevenir sarcopenia.",
      "Restricción racional de sodio en pacientes con retención de líquidos.",
    ],
  },
  {
    id: "plan-nutricional-obesidad",
    title: "Guía Alimentaria para el Manejo Integral de la Obesidad",
    description:
      "Estrategias sostenibles de déficit calórico saludable, saciedad con fibra y proteína, y preservación de masa muscular sin dietas restrictivas extremas.",
    category: "Planes Nutricionales",
    audience: "pacientes",
    pages: "9 páginas",
    format: "PDF",
    pdfUrl: "/docs/plan-nutricional-obesidad.pdf",
    imagen: "/images/esp-sarcopenia.jpg",
    imagenAlt: "Referencia visual para guía alimentaria en manejo de obesidad",
    isPlaceholder: true,
    summaryPoints: [
      "Estructuración de horarios y control de porciones sin pasar hambre.",
      "Cómo priorizar densidad nutricional y proteína en cada tiempo de comida.",
      "Registro semanal de hábitos y metas realistas a mediano plazo.",
    ],
  },
  {
    id: "plan-nutricional-dieta-dash",
    title: "Dieta DASH para el Control de la Hipertensión Arterial",
    description:
      "Manual práctico del patrón alimentario DASH enfocado en reducir la presión arterial y fortalecer la salud cardiovascular.",
    category: "Planes Nutricionales",
    audience: "pacientes",
    pages: "7 páginas",
    format: "PDF",
    pdfUrl: "/docs/plan-nutricional-dieta-dash.pdf",
    imagen: "/images/esp-hipertension.jpg",
    imagenAlt: "Referencia visual para manual de dieta DASH e hipertensión",
    isPlaceholder: true,
    summaryPoints: [
      "Fuentes naturales de potasio, magnesio y calcio en la dieta cotidiana.",
      "Sustitución de condimentos altos en sodio por hierbas y especias naturales.",
      "Lista de compras semanal orientada a salud cardiovascular.",
    ],
  },
  {
    id: "guia-insulinoterapia-pacientes",
    title: "Guía Práctica de Insulinoterapia para Pacientes",
    description:
      "Instrucciones paso a paso sobre técnica correcta de aplicación, rotación de zonas, conservación de plumas y manejo inicial de hipoglucemias.",
    category: "Guías de Insulinoterapia",
    audience: "pacientes",
    pages: "12 páginas",
    format: "PDF",
    pdfUrl: "/docs/guia-insulinoterapia-pacientes.pdf",
    imagen: "/images/esp-insulina.jpg",
    imagenAlt: "Referencia visual para guía práctica de insulinoterapia",
    isPlaceholder: true,
    summaryPoints: [
      "Mapa ilustrado de rotación de sitios de aplicación para evitar lipohipertrofia.",
      "Regla del 15-15 ante episodios de glucosa menor a 70 mg/dL.",
      "Conservación segura de la insulina en climas cálidos.",
    ],
  },
  {
    id: "protocolo-insulinoterapia-profesionales",
    title: "Algoritmo Clínico de Insulinización Basal y Basal-Bolo",
    description:
      "Documento técnico de referencia para médicos sobre inicio de insulina basal, criterios de titulación semanal e intensificación segura.",
    category: "Guías de Insulinoterapia",
    audience: "profesionales",
    pages: "10 páginas",
    format: "PDF",
    pdfUrl: "/docs/protocolo-insulinoterapia-profesionales.pdf",
    imagen: "/images/biblioteca-hero.jpg",
    imagenAlt: "Referencia visual para protocolo médico de insulinización",
    isPlaceholder: true,
    summaryPoints: [
      "Cálculo de dosis inicial según peso, HbA1c y perfil de riesgo de hipoglucemia.",
      "Esquemas de titulación progresiva basados en guías ADA y ALAD.",
      "Ajustes prácticos en enfermedad renal crónica y paciente adulto mayor.",
    ],
  },
  {
    id: "ejercicios-pacientes-amputacion",
    title: "Guía de Ejercicios Terapéuticos para Pacientes con Amputación",
    description:
      "Rutina progresiva y segura de movilidad, fortalecimiento de tronco y extremidades, y prevención de desacondicionamiento físico.",
    category: "Ejercicios y Rehabilitación",
    audience: "pacientes",
    pages: "11 páginas",
    format: "PDF",
    pdfUrl: "/docs/ejercicios-pacientes-amputacion.pdf",
    imagen: "/images/servicio-medicina-interna.jpg",
    imagenAlt: "Referencia visual para guía de ejercicios y rehabilitación",
    isPlaceholder: true,
    summaryPoints: [
      "Ejercicios adaptados en silla y cama para fortalecer cintura escapular y core.",
      "Cuidados posturales y estiramientos suaves para prevenir contracturas.",
      "Señales para detener el ejercicio y consultar al médico tratante.",
    ],
  },
  {
    id: "infografia-senales-glucosa",
    title: "Infografía: Señales de Alarma en Hipoglucemia e Hiperglucemia",
    description:
      "Lámina visual de consulta rápida para pacientes y familiares sobre cómo reconocer y actuar ante descompensaciones agudas de glucosa.",
    category: "Infografías Clínicas",
    audience: "pacientes",
    pages: "2 páginas",
    format: "PDF",
    pdfUrl: "/docs/infografia-senales-glucosa.pdf",
    imagen: "/images/esp-tiroides.jpg",
    imagenAlt: "Referencia visual para infografía de hipoglucemia e hiperglucemia",
    isPlaceholder: true,
    summaryPoints: [
      "Diferencias prácticas entre síntomas de azúcar baja y azúcar alta.",
      "Pasos inmediatos en casa y criterios claros para acudir a urgencias.",
      "Formato diseñado para imprimir o guardar en el teléfono.",
    ],
  },
  {
    id: "infografia-nefroproteccion-profesionales",
    title:
      "Infografía Clínica: Pilares de Nefroprotección en Diabetes (KDIGO / ADA)",
    description:
      "Resumen visual actualizado sobre tamizaje con TFGe + albuminuria y uso escalonado de terapias nefroprotectoras y cardioprotectoras.",
    category: "Infografías Clínicas",
    audience: "profesionales",
    pages: "4 páginas",
    format: "PDF",
    pdfUrl: "/docs/infografia-nefroproteccion-profesionales.pdf",
    imagen: "/images/esp-cardiovascular.jpg",
    imagenAlt: "Referencia visual para infografía de nefroprotección en diabetes",
    isPlaceholder: true,
    summaryPoints: [
      "Mapa de riesgo KDIGO combinando categorías de TFGe y albuminuria.",
      "Criterios de inicio y vigilancia de IECA/ARA-II, iSGLT2 y finerenona.",
      "Puntos clave de monitoreo de potasio y creatinina tras inicio terapéutico.",
    ],
  },
  {
    id: "infografia-riesgo-hepatico-profesionales",
    title:
      "Infografía Clínica: Ruta Diagnóstica en Hígado Graso Metabólico (MASLD)",
    description:
      "Guía rápida para atención primaria y medicina interna sobre estratificación con FIB-4 y criterios de referencia o seguimiento.",
    category: "Infografías Clínicas",
    audience: "profesionales",
    pages: "3 páginas",
    format: "PDF",
    pdfUrl: "/docs/infografia-riesgo-hepatico-profesionales.pdf",
    imagen: "/images/clinica-mendell.jpg",
    imagenAlt: "Referencia visual para infografía de hígado graso metabólico",
    isPlaceholder: true,
    summaryPoints: [
      "Puntos de corte prácticos de FIB-4 según edad del paciente.",
      "Intervenciones metabólicas con mayor impacto en regresión de esteatosis.",
      "Seguimiento longitudinal y evaluación de comorbilidades cardiovasculares.",
    ],
  },
];
