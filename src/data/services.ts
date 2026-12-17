export interface MedicalService {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  imageClassName?: string;
  featured?: boolean;
  subtitle: string;
  detailedDescription: string;
  duration: string;
  modality: string;
  focus: string;
  footerTitle: string;
  whatsappMessage: string;
  includes: string[];
  whenToAttend: string[];
  clinicalNote: string;
}

export const MEDICAL_SERVICES: MedicalService[] = [
  {
    id: "consulta-medicina-interna",
    title: "Consulta de Medicina Interna",
    shortDescription:
      "Evaluación clínica completa y diagnóstico integral.",
    image: "/images/servicio-medicina-interna.jpg",
    imageClassName: "object-cover object-center",
    subtitle: "Valoración clínica integral del paciente adulto",
    detailedDescription:
      "Atención médica especializada orientada al diagnóstico ordenado de síntomas persistentes, control de patologías complejas y coordinación de tratamientos en adultos. Cada consulta integra historia clínica detallada, examen físico completo y un plan terapéutico claro basado en evidencia.",
    duration: "45 min",
    modality: "Presencial",
    focus: "Diagnóstico",
    footerTitle: "Consulta Integral",
    whatsappMessage:
      "Hola, me gustaría agendar una Consulta de Medicina Interna con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
    includes: [
      "Historia clínica completa y revisión de antecedentes personales y familiares",
      "Examen físico integral y evaluación de signos vitales",
      "Interpretación de estudios de laboratorio e imágenes previas",
      "Conciliación y ajuste de medicamentos para evitar interacciones",
      "Plan de seguimiento y orientación práctica sobre estilo de vida",
    ],
    whenToAttend: [
      "Fatiga persistente, pérdida o ganancia de peso involuntaria",
      "Síntomas múltiples que requieren un diagnóstico integral",
      "Seguimiento de dos o más enfermedades crónicas en paralelo",
      "Necesidad de una segunda opinión clínica en medicina del adulto",
    ],
    clinicalNote:
      "Recomendamos traer exámenes de laboratorio recientes y la lista actualizada de sus medicamentos.",
  },
  {
    id: "control-diabetes",
    title: "Control de Diabetes",
    shortDescription:
      "Manejo personalizado de glucosa y prevención de complicaciones.",
    image: "/images/servicio-diabetes.jpg",
    imageClassName: "object-cover object-center",
    subtitle: "Diabetología clínica, control metabólico y nefroprotección",
    detailedDescription:
      "Plan integral para pacientes con diabetes mellitus tipo 2, prediabetes o resistencia a la insulina. Combinamos metas individualizadas de hemoglobina glicosilada (HbA1c), protección renal temprana y terapias modernas con beneficio cardiovascular y renal comprobado.",
    duration: "45 min",
    modality: "Presencial",
    focus: "Metabólico",
    footerTitle: "Control Especializado",
    whatsappMessage:
      "Hola, me gustaría agendar una consulta de Control de Diabetes con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
    includes: [
      "Evaluación de HbA1c, perfil glucémico y automonitoreo capilar",
      "Tamizaje de función renal (TFGe y albuminuria) para detección temprana de daño renal silencioso",
      "Optimización farmacológica según guías internacionales ADA y KDIGO (incluyendo iSGLT2 y finerenona cuando está indicado)",
      "Revisión de seguridad medicamentosa y ajuste de dosis según función renal real",
      "Educación nutricional práctica y plan sostenible de actividad física",
    ],
    whenToAttend: [
      "Diagnóstico reciente de prediabetes o diabetes mellitus",
      "Niveles elevados de glucosa en ayunas o HbA1c fuera de meta",
      "Creatinina en aumento, espuma en la orina o dudas sobre protección renal",
      "Episodios de hipoglucemia o necesidad de ajustar el esquema de tratamiento",
    ],
    clinicalNote:
      "El control temprano y sostenido reduce de forma significativa el riesgo de complicaciones renales, visuales y cardiovasculares.",
  },
  {
    id: "riesgo-cardiovascular",
    title: "Riesgo Cardiovascular",
    shortDescription:
      "Control de hipertensión, colesterol y salud metabólica.",
    image: "/images/esp-cardiovascular.jpg",
    imageClassName: "object-cover object-center",
    featured: true,
    subtitle: "Hipertensión arterial, dislipidemia y síndrome metabólico",
    detailedDescription:
      "Evaluación coordinada de los principales factores que impactan la salud del corazón y los vasos sanguíneos. Diseñamos estrategias médicas personalizadas para estabilizar la presión arterial, optimizar el perfil lipídico y proteger órganos blanco a largo plazo.",
    duration: "45 min",
    modality: "Presencial",
    focus: "Cardioprotector",
    footerTitle: "Evaluación Integral",
    whatsappMessage:
      "Hola, me gustaría agendar una evaluación de Riesgo Cardiovascular con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
    includes: [
      "Estratificación formal de riesgo cardiovascular global",
      "Control estructurado de hipertensión arterial y revisión de bitácora domiciliaria",
      "Manejo de colesterol LDL, triglicéridos elevados y síndrome metabólico",
      "Evaluación de daño en órgano blanco (corazón, riñón y circulación)",
      "Ajuste terapéutico cardioprotector y seguimiento periódico",
    ],
    whenToAttend: [
      "Presión arterial elevada o fluctuante en mediciones en casa",
      "Colesterol LDL o triglicéridos altos en exámenes de rutina",
      "Antecedentes familiares de infarto, evento cerebrovascular o hipertensión temprana",
      "Sobrepeso abdominal combinado con glucosa o presión alterada",
    ],
    clinicalNote:
      "Mantener en meta la presión arterial, los lípidos y la glucosa en un mismo plan médico multiplica la protección cardiovascular.",
  },
  {
    id: "chequeo-medico-preventivo",
    title: "Chequeo Médico Preventivo",
    shortDescription:
      "Exámenes generales y detección temprana.",
    image: "/images/servicio-renal.jpg",
    imageClassName: "object-cover object-center",
    subtitle: "Medicina preventiva racional según edad y perfil de riesgo",
    detailedDescription:
      "Evaluación preventiva diseñada sin estudios innecesarios, enfocada en identificar de manera oportuna alteraciones metabólicas, renales, hepáticas y cardiovasculares antes de que produzcan síntomas.",
    duration: "40 min",
    modality: "Presencial",
    focus: "Preventivo",
    footerTitle: "Chequeo Anual",
    whatsappMessage:
      "Hola, me gustaría agendar un Chequeo Médico Preventivo con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
    includes: [
      "Evaluación clínica completa y cálculo de indicadores metabólicos",
      "Solicitud racional de perfil bioquímico, lipídico, glucémico y función renal (TFGe)",
      "Interpretación detallada de resultados en lenguaje claro para el paciente",
      "Identificación de factores de riesgo modificables",
      "Plan anual de prevención, hábitos saludables y controles recomendados",
    ],
    whenToAttend: [
      "Adultos que desean realizar su control médico anual",
      "Personas mayores de 35 años con antecedentes familiares de diabetes o hipertensión",
      "Cambios recientes en estilo de vida, estrés prolongado o sedentarismo",
      "Deseo de conocer su estado metabólico y renal actual con criterio médico",
    ],
    clinicalNote:
      "Muchas enfermedades metabólicas y renales evolucionan sin síntomas iniciales; un chequeo bien dirigido permite actuar a tiempo.",
  },
  {
    id: "valoracion-preoperatoria",
    title: "Valoración Preoperatoria",
    shortDescription:
      "Evaluación integral de riesgo antes de cirugías.",
    image: "/images/esp-hipertension.jpg",
    imageClassName: "object-cover object-center",
    subtitle: "Evaluación de riesgo médico y optimización previa a cirugía",
    detailedDescription:
      "Valoración médica integral para pacientes programados para procedimientos quirúrgicos electivos. Determinamos el riesgo clínico perioperatorio, optimizamos enfermedades crónicas como diabetes o hipertensión y emitimos el informe médico correspondiente para el equipo quirúrgico.",
    duration: "45 min",
    modality: "Presencial",
    focus: "Prequirúrgico",
    footerTitle: "Informe Médico",
    whatsappMessage:
      "Hola, me gustaría agendar una Valoración Preoperatoria con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
    includes: [
      "Evaluación clínica integral y clasificación del riesgo perioperatorio",
      "Revisión de estudios preoperatorios (laboratorios y electrocardiograma según indicación)",
      "Protocolo de ajuste temporal de medicamentos antes y después de la cirugía",
      "Estabilización de presión arterial y control glucémico previo al procedimiento",
      "Emisión de informe médico formal para cirujano y anestesiólogo",
    ],
    whenToAttend: [
      "Cirugía electiva programada que requiere aval de Medicina Interna",
      "Pacientes con diabetes, hipertensión o enfermedad renal que serán operados",
      "Adultos mayores de 40 años que requieren valoración clínica prequirúrgica",
      "Dudas sobre qué medicamentos suspender o continuar antes de una intervención",
    ],
    clinicalNote:
      "Se recomienda agendar la valoración preoperatoria con al menos 7 a 14 días de anticipación a la fecha quirúrgica.",
  },
];
