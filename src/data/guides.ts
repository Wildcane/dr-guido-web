export interface MedicalGuide {
  id: string;
  number: string;
  categoryLabel: string;
  title: string;
  summary: string;
  readTime: string;
  image: string;
  relatedServiceId: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
  }[];
  keyTakeaways: string[];
}

export const MEDICAL_GUIDES: MedicalGuide[] = [
  {
    id: "control-glucosa-alimentacion-diabetes",
    number: "01",
    categoryLabel: "DIABETES Y METABOLISMO",
    title: "CONTROL DE GLUCOSA Y ALIMENTACIÓN EN DIABETES",
    summary:
      "Pautas prácticas para mantener niveles estables en el día a día.",
    readTime: "4 min de lectura",
    image: "/images/servicio-diabetes.jpg",
    relatedServiceId: "control-diabetes",
    intro:
      "Mantener la glucosa estable no significa vivir con dietas extremas ni prohibiciones imposibles. El éxito a largo plazo se construye con estructura, porciones equilibradas, monitoreo útil y un tratamiento médico ajustado a tu rutina.",
    sections: [
      {
        heading: "1. El orden y la composición de cada plato",
        body: "Priorizar vegetales con fibra y una porción adecuada de proteína magra junto con carbohidratos complejos en cantidad moderada ayuda a suavizar los picos de glucosa después de comer. Evitar bebidas azucaradas y jugos procesados suele ser el cambio de mayor impacto inmediato.",
      },
      {
        heading: "2. Más allá de la glucosa en ayunas",
        body: "Una sola medición matutina no muestra la película completa. Evaluar la hemoglobina glicosilada (HbA1c) cada 3 a 6 meses y revisar glucosas posprandiales (2 horas después de comer) permite detectar elevaciones silenciosas y ajustar el plan con precisión.",
      },
      {
        heading: "3. Proteger tus riñones desde el inicio",
        body: "Incluso cuando te sientes bien, la diabetes puede afectar gradualmente los vasos renales. Solicitar de forma periódica creatinina con cálculo de TFGe y relación albúmina/creatinina en orina es indispensable para actuar de forma preventiva.",
      },
    ],
    keyTakeaways: [
      "Combina fibra, proteína y carbohidratos medidos en cada comida principal.",
      "Lleva una bitácora sencilla de tus controles de glucosa para revisarla en consulta.",
      "No suspendas ni modifiques tus medicamentos sin indicación médica.",
    ],
  },
  {
    id: "prevencion-manejo-hipertension",
    number: "02",
    categoryLabel: "SALUD CARDIOVASCULAR",
    title: "PREVENCIÓN Y MANEJO DE LA HIPERTENSIÓN ARTERIAL",
    summary:
      "Cómo monitorear tu presión y proteger tu salud cardiovascular.",
    readTime: "4 min de lectura",
    image: "/images/servicio-renal.jpg",
    relatedServiceId: "riesgo-cardiovascular",
    intro:
      "La hipertensión arterial rara vez produce síntomas en sus etapas iniciales, pero su control constante es una de las decisiones más efectivas para prevenir infartos, enfermedad cerebrovascular y deterioro renal.",
    sections: [
      {
        heading: "1. Cómo medir correctamente la presión en casa",
        body: "Utiliza un tensiómetro digital de brazo validado. Descansa sentado 5 minutos antes de la toma, con la espalda apoyada, pies sin cruzar y el brazo a la altura del corazón. Evita café, tabaco o ejercicio en los 30 minutos previos.",
      },
      {
        heading: "2. Hábitos diarios que potencian el tratamiento",
        body: "Reducir el sodio oculto en embutidos, consomés y alimentos ultraprocesados, caminar al menos 150 minutos semanales y cuidar la calidad del sueño pueden disminuir de forma significativa las cifras tensionales.",
      },
      {
        heading: "3. Constancia terapéutica, incluso sin síntomas",
        body: "La presión normal bajo tratamiento indica que el medicamento está cumpliendo su función, no que la hipertensión haya desaparecido. La adherencia diaria protege silenciosamente tus arterias, corazón y riñones.",
      },
    ],
    keyTakeaways: [
      "Registra tus mediciones durante 7 días previos a tu consulta (mañana y noche).",
      "Prefiere alimentos frescos frente a productos procesados altos en sodio.",
      "Acude a valoración si tus cifras superan frecuentemente 135/85 mmHg en casa.",
    ],
  },
  {
    id: "cuando-realizar-chequeo-medicina-interna",
    number: "03",
    categoryLabel: "MEDICINA PREVENTIVA",
    title: "¿CUÁNDO REALIZAR UN CHEQUEO DE MEDICINA INTERNA?",
    summary:
      "Señales clave y estudios preventivos recomendados según tu edad.",
    readTime: "3 min de lectura",
    image: "/images/servicio-medicina-interna.jpg",
    relatedServiceId: "chequeo-medico-preventivo",
    intro:
      "Un chequeo de Medicina Interna bien estructurado no consiste en pedir decenas de exámenes al azar, sino en elegir los estudios correctos según tu edad, antecedentes familiares y estilo de vida.",
    sections: [
      {
        heading: "1. Frecuencia recomendada en adultos",
        body: "A partir de los 30 a 35 años se recomienda una evaluación preventiva anual o cada 18 meses si estás sano. Si existen antecedentes familiares de diabetes, hipertensión, colesterol alto o enfermedad renal, el seguimiento anual cobra aún mayor importancia.",
      },
      {
        heading: "2. Señales que ameritan adelantar la consulta",
        body: "Cansancio persistente sin causa clara, sed excesiva, micción frecuente, dolores de cabeza recurrentes, hinchazón en piernas o variaciones inexplicables de peso deben evaluarse oportunamente en consulta.",
      },
      {
        heading: "3. Qué suele incluir un control preventivo racional",
        body: "Evaluación clínica completa, medición de presión arterial y parámetros antropométricos, glucosa en ayunas o HbA1c, perfil lipídico completo, función renal (creatinina y TFGe) y estudios adicionales solo cuando tienen respaldo clínico.",
      },
    ],
    keyTakeaways: [
      "La prevención temprana evita complicaciones costosas y complejas.",
      "Cada persona requiere un panel de estudios adaptado a su perfil real de riesgo.",
      "Un médico internista integra todos tus resultados en un plan claro y accionable.",
    ],
  },
];
