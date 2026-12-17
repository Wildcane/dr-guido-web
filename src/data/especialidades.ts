export type SpecialtyIconKey =
  | "droplet"
  | "heartPulse"
  | "shieldCheck"
  | "dumbbell"
  | "activity"
  | "stethoscope"
  | "syringe"
  | "heartHandshake"
  | "clipboardCheck";

export interface SpecialtyItem {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  image: string;
  imageClassName?: string;
  icon: SpecialtyIconKey;
  duration: string;
  modality: string;
  focus: string;
  footerTitle: string;
  enQueConsiste: string[];
  aQuienVaDirigido: string[];
  sintomasAlerta: string[];
  recomendacionConsulta: string;
  whatsappMessage: string;
}

export const ESPECIALIDADES: SpecialtyItem[] = [
  {
    slug: "diabetes-mellitus",
    name: "Diabetes Mellitus",
    category: "DIABETOLOGÍA Y METABOLISMO",
    shortDescription:
      "Diagnóstico preciso, control glucémico individualizado (HbA1c) y prevención de complicaciones micro y macrovasculares.",
    image: "/images/servicio-diabetes.jpg",
    imageClassName: "object-cover object-center",
    icon: "droplet",
    duration: "45 min",
    modality: "Presencial",
    focus: "Metabólico",
    footerTitle: "Control Especializado",
    enQueConsiste: [
      "Evaluación clínica integral del paciente con prediabetes, diabetes mellitus tipo 2 o diabetes tipo 1 en el adulto, estableciendo metas individualizadas de hemoglobina glicosilada (HbA1c) y glucosa capilar.",
      "Selección racional de terapias modernas con beneficio cardioprotector y nefroprotector según guías internacionales vigentes (ADA y ALAD), combinadas con educación práctica en alimentación y automonitoreo.",
    ],
    aQuienVaDirigido: [
      "Personas con diagnóstico reciente de prediabetes o diabetes mellitus",
      "Pacientes con HbA1c fuera de meta o fluctuaciones frecuentes de glucosa",
      "Adultos con antecedentes familiares de diabetes que buscan prevención temprana",
      "Pacientes que desean revisar y simplificar su esquema actual de medicamentos",
    ],
    sintomasAlerta: [
      "Sed intensa persistente y aumento en la frecuencia para orinar",
      "Cansancio marcado, visión borrosa o pérdida de peso inexplicable",
      "Hormigueo, ardor o disminución de sensibilidad en pies y piernas",
      "Episodios repetidos de hipoglucemia (temblor, sudoración fría o mareo)",
    ],
    recomendacionConsulta:
      "Trae tus resultados recientes de glucosa en ayunas, HbA1c, perfil lipídico, creatinina y la lista exacta de tus medicamentos.",
    whatsappMessage:
      "Hola, me gustaría agendar una consulta de Diabetes Mellitus con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
  },
  {
    slug: "hipertension-arterial",
    name: "Hipertensión Arterial",
    category: "SALUD CARDIOVASCULAR",
    shortDescription:
      "Estudio ordenado de la presión arterial, ajuste farmacológico basado en evidencia y protección de órganos blanco.",
    image: "/images/esp-hipertension.jpg",
    imageClassName: "object-cover object-center",
    icon: "heartPulse",
    duration: "45 min",
    modality: "Presencial",
    focus: "Cardioprotector",
    footerTitle: "Consulta Integral",
    enQueConsiste: [
      "Valoración completa del patrón de presión arterial en consulta y domicilio (AMPA/MAPA), descartando causas secundarias cuando está indicado y evaluando el impacto sobre corazón, riñones y vasos sanguíneos.",
      "Optimización de terapia antihipertensiva con esquemas tolerables y sostenibles, integrando pautas realistas de reducción de sodio y hábitos diarios.",
    ],
    aQuienVaDirigido: [
      "Adultos con mediciones repetidas de presión arterial igual o mayor a 135/85 mmHg en casa",
      "Pacientes hipertensos que continúan con cifras elevadas pese al tratamiento",
      "Personas que presentan efectos adversos con sus medicamentos actuales para la presión",
      "Pacientes con hipertensión acompañada de diabetes, colesterol alto o sobrepeso",
    ],
    sintomasAlerta: [
      "Dolor de cabeza occipital frecuente, especialmente por las mañanas",
      "Zumbido en oídos, mareos o sensación de pesadez en la nuca",
      "Palpitaciones, opresión en el pecho o falta de aire al caminar",
      "Cifras tensionales persistentemente elevadas sin síntomas aparentes",
    ],
    recomendacionConsulta:
      "Lleva un registro de tus tomas de presión en casa (mañana y noche) durante los 5 a 7 días previos a la consulta.",
    whatsappMessage:
      "Hola, me gustaría agendar una consulta de Hipertensión Arterial con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
  },
  {
    slug: "proteccion-renal",
    name: "Protección Renal",
    category: "NEFROPROTECCIÓN CLÍNICA",
    shortDescription:
      "Detección temprana de enfermedad renal diabética e hipertensiva mediante cálculo de TFGe, albuminuria y ajuste seguro de fármacos.",
    image: "/images/servicio-renal.jpg",
    imageClassName: "object-cover object-center",
    icon: "shieldCheck",
    duration: "45 min",
    modality: "Presencial",
    focus: "Nefroprotector",
    footerTitle: "Evaluación Renal",
    enQueConsiste: [
      "Estudio especializado de la función renal real a través de creatinina sérica, tasa de filtración glomerular estimada (TFGe) y relación albúmina/creatinina en orina para detectar daño renal silencioso antes de que avance.",
      "Implementación de estrategias nefroprotectoras modernas (iSGLT2, antagonistas selectivos como finerenona y control tensional estricto según guías KDIGO) junto con revisión de seguridad farmacológica.",
    ],
    aQuienVaDirigido: [
      "Pacientes con diabetes o hipertensión de cualquier tiempo de evolución",
      "Personas con elevación progresiva de creatinina o ácido úrico en exámenes",
      "Pacientes con detección de proteínas o albúmina en examen de orina",
      "Adultos que toman múltiples medicamentos y requieren ajuste de dosis según función renal",
    ],
    sintomasAlerta: [
      "Orina persistentemente espumosa o cambios en el volumen urinario",
      "Hinchazón en tobillos, piernas o alrededor de los ojos al despertar",
      "Presión arterial cada vez más difícil de controlar",
      "Fatiga progresiva acompañada de alteraciones en creatinina o urea",
    ],
    recomendacionConsulta:
      "Incluye tus exámenes de creatinina, examen general de orina y, si dispones de ellos, resultados de microalbuminuria previos.",
    whatsappMessage:
      "Hola, me gustaría agendar una evaluación de Protección Renal con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
  },
  {
    slug: "sarcopenia-salud-muscular",
    name: "Sarcopenia y Salud Muscular",
    category: "MEDICINA METABÓLICA Y FUNCIONAL",
    shortDescription:
      "Evaluación clínica de fuerza, masa muscular y nutrición proteica para preservar autonomía, metabolismo y calidad de vida.",
    image: "/images/esp-sarcopenia.jpg",
    imageClassName: "object-cover object-center",
    icon: "dumbbell",
    duration: "45 min",
    modality: "Presencial",
    focus: "Funcional",
    footerTitle: "Valoración Muscular",
    enQueConsiste: [
      "Detección y abordaje médico de la pérdida progresiva de masa y fuerza muscular asociada a la edad, diabetes mal controlada, hospitalizaciones previas o sedentarismo prolongado.",
      "Diseño de un plan clínico que coordina aporte proteico adecuado a la función renal, corrección de déficits nutricionales y prescripción segura de ejercicio de resistencia progresivo.",
    ],
    aQuienVaDirigido: [
      "Adultos mayores que notan pérdida de fuerza, lentitud al caminar o debilidad en piernas",
      "Pacientes con diabetes tipo 2 o enfermedades crónicas que han perdido masa muscular",
      "Personas en recuperación tras cirugías, infecciones severas o reposo prolongado",
      "Pacientes en programas de pérdida de peso que desean proteger su masa magra",
    ],
    sintomasAlerta: [
      "Dificultad creciente para levantarse de una silla o subir escaleras",
      "Pérdida involuntaria de peso acompañada de debilidad generalizada",
      "Caídas frecuentes o sensación de inestabilidad al caminar",
      "Disminución notoria de fuerza al cargar objetos cotidianos",
    ],
    recomendacionConsulta:
      "Acude con ropa cómoda y trae tus exámenes generales recientes para valorar metabolismo, función renal y estado nutricional.",
    whatsappMessage:
      "Hola, me gustaría agendar una valoración de Sarcopenia y Salud Muscular con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
  },
  {
    slug: "trastornos-tiroideos",
    name: "Trastornos Tiroideos",
    category: "ENDOCRINOLOGÍA CLÍNICA",
    shortDescription:
      "Diagnóstico y seguimiento ordenado de hipotiroidismo, hipertiroidismo y nódulos tiroideos con ajuste hormonal preciso.",
    image: "/images/esp-tiroides.jpg",
    imageClassName: "object-cover object-center",
    icon: "activity",
    duration: "45 min",
    modality: "Presencial",
    focus: "Endocrino",
    footerTitle: "Consulta Especializada",
    enQueConsiste: [
      "Evaluación clínica y bioquímica completa del eje tiroideo (TSH, T4 libre, anticuerpos tiroideos cuando corresponde) e interpretación de ultrasonido de tiroides para definir conducta médica segura.",
      "Ajuste individualizado de levotiroxina o tratamiento antitiroideo, evitando tanto el subtratamiento como el exceso hormonal que afecta huesos y corazón.",
    ],
    aQuienVaDirigido: [
      "Pacientes diagnosticados con hipotiroidismo o hipertiroidismo en seguimiento",
      "Personas con alteraciones en TSH detectadas en chequeos de rutina",
      "Adultos con nódulos tiroideos que requieren vigilancia clínica ordenada",
      "Pacientes con fatiga persistente, cambios de peso o intolerancia al frío o calor",
    ],
    sintomasAlerta: [
      "Cansancio crónico, piel seca, caída de cabello o estreñimiento persistente",
      "Palpitaciones, temblor fino en manos, nerviosismo o pérdida rápida de peso",
      "Aumento de volumen en la parte anterior del cuello o molestia al tragar",
      "Irregularidades menstruales o alteraciones del estado de ánimo sin causa clara",
    ],
    recomendacionConsulta:
      "Trae tus estudios previos de TSH, T4 libre, ultrasonidos tiroideos y la dosis exacta de tu medicamento actual.",
    whatsappMessage:
      "Hola, me gustaría agendar una consulta por Trastornos Tiroideos con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
  },
  {
    slug: "trastornos-hepaticos",
    name: "Trastornos Hepáticos",
    category: "MEDICINA INTERNA Y METABOLISMO",
    shortDescription:
      "Abordaje clínico de hígado graso metabólico (MASLD), elevación de transaminasas y estratificación de riesgo de fibrosis.",
    image: "/images/esp-hepatico.jpg",
    imageClassName: "object-cover object-center",
    icon: "stethoscope",
    duration: "45 min",
    modality: "Presencial",
    focus: "Metabólico",
    footerTitle: "Evaluación Hepática",
    enQueConsiste: [
      "Evaluación estructurada de alteraciones en pruebas hepáticas (AST, ALT, GGT, bilirrubinas) y hallazgos de esteatosis hepática en ultrasonido, integrando escalas no invasivas como FIB-4.",
      "Plan terapéutico dirigido a revertir la grasa hepática mediante control metabólico integral, nutrición clínica y revisión de fármacos o suplementos potencialmente hepatotóxicos.",
    ],
    aQuienVaDirigido: [
      "Pacientes con diagnóstico de hígado graso en ultrasonido abdominal",
      "Personas con elevación persistente de transaminasas (AST/ALT)",
      "Pacientes con diabetes, sobrepeso o triglicéridos elevados",
      "Adultos con enfermedad hepática crónica que requieren seguimiento médico periódico",
    ],
    sintomasAlerta: [
      "Elevación repetida de enzimas hepáticas aunque no existan molestias físicas",
      "Pesadez o molestia persistente en la parte superior derecha del abdomen",
      "Coloración amarillenta en ojos o piel, orina oscura o picazón generalizada",
      "Distensión abdominal progresiva o fatiga marcada inexplicable",
    ],
    recomendacionConsulta:
      "Trae tus resultados de perfil hepático completo, biometría hemática con plaquetas y reportes de ultrasonido abdominal.",
    whatsappMessage:
      "Hola, me gustaría agendar una consulta de Trastornos Hepáticos con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
  },
  {
    slug: "insulinoterapia-avanzada",
    name: "Insulinoterapia Avanzada",
    category: "DIABETOLOGÍA ESPECIALIZADA",
    shortDescription:
      "Inicio, ajuste y optimización segura de esquemas de insulina basal, basal-bolo y monitoreo continuo de glucosa.",
    image: "/images/esp-insulina.jpg",
    imageClassName: "object-cover object-center",
    icon: "syringe",
    duration: "50 min",
    modality: "Presencial",
    focus: "Titulación",
    footerTitle: "Plan de Insulina",
    enQueConsiste: [
      "Diseño y titulación personalizada de esquemas de insulina modernos para lograr estabilidad glucémica sin miedo a hipoglucemias, corrigiendo técnica de aplicación, sitios de rotación y horarios.",
      "Interpretación de perfiles de automonitoreo estructurado o sensores de monitoreo continuo de glucosa (MCG) para afinar dosis según alimentación y actividad física.",
    ],
    aQuienVaDirigido: [
      "Pacientes que requieren iniciar insulina de manera guiada y sin temor",
      "Personas que ya utilizan insulina pero presentan glucosas muy variables",
      "Pacientes con hipoglucemias nocturnas o picos elevados después de comer",
      "Usuarios de monitoreo continuo de glucosa que buscan optimizar su tiempo en rango",
    ],
    sintomasAlerta: [
      "Episodios frecuentes de azúcar baja (menor a 70 mg/dL)",
      "Glucosas en ayunas persistentemente por encima de 160–180 mg/dL",
      "Presencia de bultos o endurecimiento en los sitios de aplicación (lipohipertrofia)",
      "Dudas sobre cómo ajustar la insulina ante enfermedades agudas o viajes",
    ],
    recomendacionConsulta:
      "Trae tu glucómetro o bitácora de los últimos 14 días, tus plumas de insulina actuales y los resultados de tu última HbA1c.",
    whatsappMessage:
      "Hola, me gustaría agendar una consulta de Insulinoterapia Avanzada con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
  },
  {
    slug: "riesgo-cardiovascular",
    name: "Riesgo Cardiovascular",
    category: "PREVENCIÓN CARDIOMETABÓLICA",
    shortDescription:
      "Estratificación global del riesgo de infarto o evento cerebrovascular y manejo coordinado de colesterol LDL, triglicéridos y presión.",
    image: "/images/esp-cardiovascular.jpg",
    imageClassName: "object-cover object-center",
    icon: "heartHandshake",
    duration: "45 min",
    modality: "Presencial",
    focus: "Preventivo",
    footerTitle: "Evaluación Integral",
    enQueConsiste: [
      "Evaluación integral de todos los factores cardiometabólicos en un mismo plan: colesterol LDL, triglicéridos, presión arterial, glucosa, perímetro abdominal y antecedentes familiares.",
      "Definición de metas lipídicas y terapéuticas cardioprotectoras basadas en riesgo real, evitando tratamientos fragmentados.",
    ],
    aQuienVaDirigido: [
      "Adultos con colesterol LDL o triglicéridos elevados en exámenes de laboratorio",
      "Personas con antecedentes familiares de infarto o derrame cerebral temprano",
      "Pacientes con síndrome metabólico, diabetes o hipertensión arterial",
      "Adultos mayores de 40 años que desean conocer y reducir su riesgo cardiovascular",
    ],
    sintomasAlerta: [
      "Colesterol LDL elevado sostenidamente o triglicéridos superiores a 200 mg/dL",
      "Falta de aire desproporcionada al realizar esfuerzos moderados",
      "Dolor, presión o molestia torácica al caminar rápido o subir pendientes",
      "Combinación de presión alta, glucosa alterada y sobrepeso abdominal",
    ],
    recomendacionConsulta:
      "Acude con un perfil lipídico reciente en ayunas (colesterol total, LDL, HDL y triglicéridos) y exámenes metabólicos previos.",
    whatsappMessage:
      "Hola, me gustaría agendar una evaluación de Riesgo Cardiovascular con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
  },
  {
    slug: "valoracion-preoperatoria",
    name: "Valoración Preoperatoria",
    category: "MEDICINA INTERNA PERIOPERATORIA",
    shortDescription:
      "Evaluación clínica de riesgo quirúrgico, optimización de enfermedades crónicas y emisión de informe médico para cirugía.",
    image: "/images/servicio-medicina-interna.jpg",
    imageClassName: "object-cover object-center",
    icon: "clipboardCheck",
    duration: "45 min",
    modality: "Presencial",
    focus: "Prequirúrgico",
    footerTitle: "Informe Médico",
    enQueConsiste: [
      "Valoración integral del paciente adulto antes de una cirugía electiva para estimar el riesgo médico perioperatorio, estabilizar glucosa y presión arterial, y prevenir complicaciones.",
      "Indicaciones claras sobre qué medicamentos continuar o pausar antes del procedimiento, junto con informe formal dirigido al equipo quirúrgico y de anestesiología.",
    ],
    aQuienVaDirigido: [
      "Pacientes programados para cirugía electiva que requieren aval de Medicina Interna",
      "Personas con diabetes, hipertensión o enfermedad renal que serán intervenidas",
      "Adultos mayores de 40 años con solicitud de evaluación prequirúrgica",
      "Pacientes con anticoagulantes o múltiples medicamentos que necesitan ajuste previo",
    ],
    sintomasAlerta: [
      "Cirugía programada en las próximas 1 a 3 semanas sin evaluación clínica previa",
      "Glucosa o presión arterial descontroladas antes de la fecha quirúrgica",
      "Falta de aire, hinchazón en piernas o palpitaciones recientes",
      "Incertidumbre sobre la suspensión de aspirina, anticoagulantes o antidiabéticos",
    ],
    recomendacionConsulta:
      "Agenda idealmente con 7 a 14 días de anticipación y trae la orden del cirujano, laboratorios preoperatorios y electrocardiograma si ya los tienes.",
    whatsappMessage:
      "Hola, me gustaría agendar una Valoración Preoperatoria con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
  },
];

export function getSpecialtyBySlug(slug: string): SpecialtyItem | undefined {
  return ESPECIALIDADES.find((item) => item.slug === slug);
}
