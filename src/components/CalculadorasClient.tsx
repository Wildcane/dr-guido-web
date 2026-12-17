"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  FlaskConical,
  HeartPulse,
  Info,
  Scale,
  Utensils,
} from "lucide-react";
import { buildWhatsAppUrl, DOCTOR_DATA } from "@/config/doctorData";
import { TextAssemble } from "@/components/TextAssemble";

type CalculatorTab =
  | "imc"
  | "homa"
  | "fib4"
  | "cardiovascular"
  | "nutricion";

type ResultTone = "optimal" | "caution" | "elevated";

const CALCULATOR_TABS: {
  id: CalculatorTab;
  label: string;
  shortLabel: string;
  icon: typeof Scale;
}[] = [
  {
    id: "imc",
    label: "IMC (Antropometría)",
    shortLabel: "IMC",
    icon: Scale,
  },
  {
    id: "homa",
    label: "HOMA-IR",
    shortLabel: "HOMA-IR",
    icon: FlaskConical,
  },
  {
    id: "fib4",
    label: "FIB-4 Hepático",
    shortLabel: "FIB-4",
    icon: BarChart3,
  },
  {
    id: "cardiovascular",
    label: "Riesgo Cardiovascular (SCORE2)",
    shortLabel: "SCORE2",
    icon: HeartPulse,
  },
  {
    id: "nutricion",
    label: "Requerimientos Nutricionales",
    shortLabel: "Nutrición",
    icon: Utensils,
  },
];

const INPUT_CLASS =
  "mt-1.5 block w-full rounded-xl border border-[#E5E0D5] bg-white px-4 py-3 text-sm text-[#1E2522] transition-colors focus:border-[#2D3633] focus:outline-none focus:ring-2 focus:ring-[#2D3633]/15";

function getToneBadgeClasses(tone: ResultTone): string {
  if (tone === "optimal") return "bg-[#DCEFE6] text-[#1E4D3E]";
  if (tone === "caution") return "bg-amber-100/80 text-amber-900";
  return "bg-rose-100/80 text-rose-900";
}

function getToneBoxClasses(tone: ResultTone): string {
  if (tone === "optimal") {
    return "border-[#1E4D3E]/15 bg-[#DCEFE6] text-[#1E4D3E]";
  }
  if (tone === "caution") {
    return "border-amber-300/60 bg-amber-50 text-amber-950";
  }
  return "border-rose-300/60 bg-rose-50 text-rose-950";
}

export function CalculadorasClient() {
  const [activeTab, setActiveTab] = useState<CalculatorTab>("imc");

  // 1. IMC State
  const [pesoImc, setPesoImc] = useState("72");
  const [estaturaImc, setEstaturaImc] = useState("170");
  const [generoImc, setGeneroImc] = useState<"M" | "F">("M");
  const [actividadImc, setActividadImc] = useState("moderada");

  // 2. HOMA-IR State
  const [glucosaHoma, setGlucosaHoma] = useState("92");
  const [insulinaHoma, setInsulinaHoma] = useState("8");

  // 3. FIB-4 State
  const [edadFib, setEdadFib] = useState("52");
  const [astFib, setAstFib] = useState("28");
  const [altFib, setAltFib] = useState("34");
  const [plaquetasFib, setPlaquetasFib] = useState("220");

  // 4. Riesgo Cardiovascular (SCORE2-Diabetes / SCORE2-OP) State
  const [edadCv, setEdadCv] = useState("54");
  const [sistolicaCv, setSistolicaCv] = useState("132");
  const [noHdlCv, setNoHdlCv] = useState("145");
  const [fumadorCv, setFumadorCv] = useState(false);
  const [diabetesCv, setDiabetesCv] = useState(true);

  // 5. Requerimientos Nutricionales State
  const [pesoNutri, setPesoNutri] = useState("68");
  const [estaturaNutri, setEstaturaNutri] = useState("165");
  const [edadNutri, setEdadNutri] = useState("45");
  const [generoNutri, setGeneroNutri] = useState<"M" | "F">("F");
  const [actividadNutri, setActividadNutri] = useState("1.55");
  const [objetivoNutri, setObjetivoNutri] = useState<
    "mantenimiento" | "deficit" | "superavit"
  >("mantenimiento");

  // --- Computations ---
  const imcResult = (() => {
    const kg = parseFloat(pesoImc);
    const cm = parseFloat(estaturaImc);
    if (!kg || !cm || kg <= 0 || cm <= 0) return null;
    const m = cm / 100;
    const bmi = kg / (m * m);
    const minHealthy = 18.5 * m * m;
    const maxHealthy = 24.9 * m * m;

    let classification = "Normopeso (Peso Saludable)";
    let tone: ResultTone = "optimal";
    let statusTitle = "Peso Saludable / Rango Óptimo";
    let statusNote =
      actividadImc === "sedentaria"
        ? "Tu IMC está en rango óptimo. Incorporar actividad física regular fortalecerá tu salud metabólica."
        : "Continúa con tus hábitos equilibrados y actividad física regular.";

    if (bmi < 18.5) {
      classification = "Bajo peso";
      tone = "caution";
      statusTitle = "Por debajo del rango saludable";
      statusNote =
        "Conviene evaluar tu aporte proteico, masa muscular y descartar causas metabólicas en consulta.";
    } else if (bmi >= 30) {
      classification =
        bmi < 35
          ? "Obesidad grado I"
          : bmi < 40
            ? "Obesidad grado II"
            : "Obesidad grado III";
      tone = "elevated";
      statusTitle = "Riesgo Metabólico Elevado";
      statusNote =
        "Se recomienda valoración clínica integral para diseñar un plan seguro que proteja tu masa muscular y salud cardiovascular.";
    } else if (bmi >= 25) {
      classification = "Sobrepeso";
      tone = "caution";
      statusTitle = "Zona de Atención Preventiva";
      statusNote =
        "Es recomendable evaluar perímetro abdominal, masa muscular y perfil metabólico para prevenir progresión.";
    }

    return {
      value: `${bmi.toFixed(1)} kg/m²`,
      classification,
      reference: `${minHealthy.toFixed(1)} kg – ${maxHealthy.toFixed(1)} kg (Ideal: 18.5 – 24.9)`,
      tone,
      statusTitle,
      statusNote,
    };
  })();

  const homaResult = (() => {
    const glu = parseFloat(glucosaHoma);
    const ins = parseFloat(insulinaHoma);
    if (!glu || !ins || glu <= 0 || ins <= 0) return null;
    const score = (glu * ins) / 405;

    let classification = "Sensibilidad Normal a la Insulina";
    let tone: ResultTone = "optimal";
    let statusTitle = "Metabolismo Insulínico Óptimo";
    let statusNote =
      "Tu índice se encuentra dentro del rango esperado. Mantén alimentación balanceada y ejercicio de fuerza.";

    if (score >= 3.8) {
      classification = "Resistencia a la Insulina Significativa";
      tone = "elevated";
      statusTitle = "Prioridad de Evaluación Metabólica";
      statusNote =
        "Sugiere resistencia insulínica marcada. Recomendamos valoración con HbA1c, perfil lipídico y plan terapéutico individualizado.";
    } else if (score >= 2.0) {
      classification = "Resistencia a la Insulina Temprana / Limítrofe";
      tone = "caution";
      statusTitle = "Zona de Alerta Metabólica";
      statusNote =
        "Momento oportuno para ajustar hábitos alimentarios, actividad física y revisar marcadores glucémicos en consulta.";
    }

    return {
      value: `${score.toFixed(2)} HOMA-IR`,
      classification,
      reference: "Normal < 2.0 · Limítrofe 2.0 – 3.7 · Alto ≥ 3.8",
      tone,
      statusTitle,
      statusNote,
    };
  })();

  const fib4Result = (() => {
    const age = parseFloat(edadFib);
    const ast = parseFloat(astFib);
    const alt = parseFloat(altFib);
    const plt = parseFloat(plaquetasFib);
    if (
      !age ||
      !ast ||
      !alt ||
      !plt ||
      age <= 0 ||
      ast <= 0 ||
      alt <= 0 ||
      plt <= 0
    ) {
      return null;
    }

    const score = (age * ast) / (plt * Math.sqrt(alt));
    const lowCutoff = age >= 65 ? 2.0 : 1.3;

    let classification = "Bajo Riesgo de Fibrosis Avanzada";
    let tone: ResultTone = "optimal";
    let statusTitle = "Perfil Hepático de Bajo Riesgo";
    let statusNote =
      age >= 65
        ? "Por debajo del punto de corte de 2.0 para mayores de 65 años. Continúa control metabólico periódico."
        : "Alto valor predictivo negativo para fibrosis hepática avanzada. Mantén seguimiento clínico anual.";

    if (score > 2.67) {
      classification = "Alto Riesgo de Fibrosis Hepática Avanzada";
      tone = "elevated";
      statusTitle = "Requiere Valoración Hepática Prioritaria";
      statusNote =
        "Valor superior a 2.67. Se sugiere consulta presencial para estudios complementarios dirigidos (elastografía / perfil hepático completo).";
    } else if (score >= lowCutoff) {
      classification = "Zona Indeterminada (Riesgo Intermedio)";
      tone = "caution";
      statusTitle = "Correlación Clínica Recomendada";
      statusNote =
        "Conviene evaluar grado de hígado graso metabólico (MASLD) y control glucémico/lipídico en consulta.";
    }

    return {
      value: `${score.toFixed(2)} FIB-4`,
      classification,
      reference:
        age >= 65
          ? "Bajo riesgo < 2.00 · Alto riesgo > 2.67"
          : "Bajo riesgo < 1.30 · Alto riesgo > 2.67",
      tone,
      statusTitle,
      statusNote,
    };
  })();

  const score2Result = (() => {
    const age = parseFloat(edadCv);
    const sbp = parseFloat(sistolicaCv);
    const nonHdl = parseFloat(noHdlCv);
    if (!age || !sbp || !nonHdl || age <= 0 || sbp <= 0 || nonHdl <= 0) {
      return null;
    }

    // Orientative SCORE2 / SCORE2-Diabetes / SCORE2-OP 10-year cardiovascular risk estimator
    let riskPct = 2.0;
    if (age >= 70) riskPct += 8.5;
    else if (age >= 60) riskPct += 5.0;
    else if (age >= 50) riskPct += 2.8;
    else if (age >= 40) riskPct += 1.2;

    if (sbp >= 160) riskPct += 4.5;
    else if (sbp >= 140) riskPct += 2.6;
    else if (sbp >= 130) riskPct += 1.1;

    if (nonHdl >= 190) riskPct += 3.5;
    else if (nonHdl >= 160) riskPct += 2.0;
    else if (nonHdl >= 130) riskPct += 0.9;

    if (fumadorCv) riskPct += 4.2;
    if (diabetesCv) riskPct += 4.0;

    const cappedPct = Math.min(35, riskPct);
    const modelLabel =
      age >= 70
        ? "Referencia SCORE2-OP (≥ 70 años)"
        : diabetesCv
          ? "Referencia SCORE2-Diabetes"
          : "Referencia SCORE2 Adulto";

    let classification = "Riesgo Cardiovascular Bajo a Moderado";
    let tone: ResultTone = "optimal";
    let statusTitle = "Perfil Cardiovascular Controlado";
    let statusNote =
      "Continúa con estilo de vida cardioprotector y monitoreo anual de presión arterial, glucosa y colesterol No-HDL.";

    if (cappedPct >= 15) {
      classification = "Riesgo Cardiovascular Muy Alto";
      tone = "elevated";
      statusTitle = "Prioridad de Intervención Cardioprotectora";
      statusNote =
        "Concurren múltiples factores de riesgo. Recomendamos consulta presencial para metas estrictas de LDL/No-HDL y protección vascular.";
    } else if (cappedPct >= 10) {
      classification = "Riesgo Cardiovascular Alto";
      tone = "elevated";
      statusTitle = "Requiere Optimización Terapéutica";
      statusNote =
        "Se sugiere valoración integral en Medicina Interna para estratificación completa y ajuste preventivo.";
    } else if (cappedPct >= 5) {
      classification = "Riesgo Cardiovascular Moderado";
      tone = "caution";
      statusTitle = "Ventana Ideal de Prevención";
      statusNote =
        "Es el momento adecuado para corregir cifras de presión y lípidos antes de que generen daño vascular.";
    }

    return {
      value: `${cappedPct.toFixed(1)}% a 10 años`,
      classification,
      reference: `${modelLabel} · Bajo < 5% · Alto ≥ 10%`,
      tone,
      statusTitle,
      statusNote,
    };
  })();

  const nutriResult = (() => {
    const kg = parseFloat(pesoNutri);
    const cm = parseFloat(estaturaNutri);
    const age = parseFloat(edadNutri);
    const factor = parseFloat(actividadNutri);
    if (!kg || !cm || !age || !factor || kg <= 0 || cm <= 0 || age <= 0) {
      return null;
    }

    const bmr =
      generoNutri === "M"
        ? 10 * kg + 6.25 * cm - 5 * age + 5
        : 10 * kg + 6.25 * cm - 5 * age - 161;
    const tdee = bmr * factor;

    let targetKcal = tdee;
    let proteinPerKg = 1.1;
    let classification = "Mantenimiento Metabólico";
    let statusTitle = "Plan Energético Equilibrado";
    let statusNote =
      "Distribución balanceada para sostener peso estable, energía diaria y preservación de masa magra.";

    if (objetivoNutri === "deficit") {
      targetKcal = Math.max(1200, tdee - 350);
      proteinPerKg = 1.3;
      classification = "Déficit Calórico Moderado (−350 kcal)";
      statusTitle = "Reducción Grasa Sostenible";
      statusNote =
        "Prioriza el aporte proteico adecuado (ajustado a función renal) para proteger tu masa muscular durante la pérdida de peso.";
    } else if (objetivoNutri === "superavit") {
      targetKcal = tdee + 220;
      proteinPerKg = 1.4;
      classification = "Superávit Controlado (+220 kcal)";
      statusTitle = "Soporte de Masa Muscular";
      statusNote =
        "Orientado a recuperación nutricional o ganancia de fuerza junto con entrenamiento de resistencia progresivo.";
    }

    const proteinGrams = Math.round(kg * proteinPerKg);
    const fatGrams = Math.round((targetKcal * 0.28) / 9);
    const remainingKcal = Math.max(
      200,
      targetKcal - proteinGrams * 4 - fatGrams * 9
    );
    const carbGrams = Math.round(remainingKcal / 4);

    return {
      value: `${Math.round(targetKcal)} kcal / día`,
      classification,
      reference: `TMB: ${Math.round(bmr)} kcal · Proteína: ${proteinGrams}g · Carbos: ${carbGrams}g · Grasas: ${fatGrams}g`,
      tone: "optimal" as ResultTone,
      statusTitle,
      statusNote,
    };
  })();

  const activeResult =
    activeTab === "imc"
      ? {
          metricLabel: "Tu Índice de Masa Corporal (IMC)",
          classLabel: "Clasificación OMS",
          refLabel: "Rango de Peso Recomendado",
          data: imcResult,
        }
      : activeTab === "homa"
        ? {
            metricLabel: "Tu Índice HOMA-IR",
            classLabel: "Interpretación Metabólica",
            refLabel: "Rango de Referencia",
            data: homaResult,
          }
        : activeTab === "fib4"
          ? {
              metricLabel: "Tu Puntaje FIB-4",
              classLabel: "Estratificación de Fibrosis",
              refLabel: "Puntos de Corte Clínicos",
              data: fib4Result,
            }
          : activeTab === "cardiovascular"
            ? {
                metricLabel: "Riesgo Estimado a 10 Años",
                classLabel: "Categoría Cardiovascular",
                refLabel: "Contexto Clínico",
                data: score2Result,
              }
            : {
                metricLabel: "Meta Calórica Diaria Estimada",
                classLabel: "Objetivo Nutricional",
                refLabel: "Distribución Orientativa",
                data: nutriResult,
              };

  const whatsappHref = buildWhatsAppUrl(
    `Hola, utilicé las calculadoras clínicas en la web y me gustaría agendar una valoración presencial con el ${DOCTOR_DATA.fullName} en ${DOCTOR_DATA.clinic.name}.`
  );

  return (
    <div className="bg-[#FAF6F0] py-12 text-[#1E2522] sm:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-12">
        {/* 1. Encabezado Editorial */}
        <header className="max-w-3xl">
          <TextAssemble
            as="p"
            variant="slide"
            className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#2D3633]/80"
          >
            HERRAMIENTAS CLÍNICAS
          </TextAssemble>
          <TextAssemble
            as="h1"
            variant="headline"
            text="Calculadoras y Escalas Clínicas"
            className="mt-2.5 font-serif text-3xl font-semibold leading-[1.15] tracking-normal text-[#1E2522] sm:text-5xl"
          />
          <TextAssemble
            as="p"
            variant="subtext"
            delayMs={110}
            className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base"
          >
            Herramientas orientativas basadas en fórmulas médicas estándar para
            facilitar la comprensión de parámetros metabólicos, hepáticos,
            cardiovasculares y nutricionales.
          </TextAssemble>
        </header>

        {/* 2. Barra de Navegación de Calculadoras (Pills Horizontales) */}
        <div className="mt-8 rounded-2xl bg-[#F2EDE4] p-2.5">
          <div
            role="tablist"
            aria-label="Seleccionar calculadora clínica"
            className="flex flex-wrap items-center gap-2"
          >
            {CALCULATOR_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                    isActive
                      ? "bg-[#2D3633] text-white shadow-xs"
                      : "border border-[#E5E0D5] bg-white text-[#2D3633] hover:border-[#2D3633]/40 hover:bg-[#FAF6F0]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Layout de Dos Columnas Interactivas */}
        <section
          key={activeTab}
          className="animate-page-enter mt-8 grid grid-cols-1 gap-6 rounded-3xl bg-[#F2EDE4] p-6 md:p-8 lg:grid-cols-12"
        >
          {/* Columna Izquierda: Formulario de Entrada (~58% / lg:col-span-7) */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pr-4">
            {activeTab === "imc" && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2D3633]/75">
                  ANTROPOMETRÍA · CÁLCULO DE IMC
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1E2522] sm:text-3xl">
                  Calcula tu Índice de Masa Corporal (IMC)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Ingresa tu peso en kilogramos y estatura en centímetros para
                  evaluar tu clasificación según los estándares de la OMS.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="imc-peso"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Peso (kg)
                    </label>
                    <input
                      id="imc-peso"
                      type="number"
                      min="20"
                      max="300"
                      step="0.1"
                      value={pesoImc}
                      onChange={(e) => setPesoImc(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="imc-estatura"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Estatura (cm)
                    </label>
                    <input
                      id="imc-estatura"
                      type="number"
                      min="100"
                      max="230"
                      step="1"
                      value={estaturaImc}
                      onChange={(e) => setEstaturaImc(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <span className="block text-xs font-semibold text-[#1E2522]">
                    Género
                  </span>
                  <div className="mt-2 flex flex-wrap gap-6">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1E2522]">
                      <input
                        type="radio"
                        name="imc-genero"
                        checked={generoImc === "M"}
                        onChange={() => setGeneroImc("M")}
                        className="h-4 w-4 accent-[#2D3633]"
                      />
                      <span>Masculino</span>
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1E2522]">
                      <input
                        type="radio"
                        name="imc-genero"
                        checked={generoImc === "F"}
                        onChange={() => setGeneroImc("F")}
                        className="h-4 w-4 accent-[#2D3633]"
                      />
                      <span>Femenino</span>
                    </label>
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="imc-actividad"
                    className="block text-xs font-semibold text-[#1E2522]"
                  >
                    Nivel de actividad física habitual
                  </label>
                  <select
                    id="imc-actividad"
                    value={actividadImc}
                    onChange={(e) => setActividadImc(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option value="sedentaria">
                      Sedentaria (poca o nula actividad física)
                    </option>
                    <option value="ligera">
                      Ligera (1–2 días por semana)
                    </option>
                    <option value="moderada">
                      Moderada (3–5 días por semana)
                    </option>
                    <option value="intensa">
                      Activa / Intensa (6–7 días por semana)
                    </option>
                  </select>
                </div>

                <p className="mt-6 text-xs text-[#475569]">
                  Fórmula estándar: IMC = Peso (kg) / Estatura² (m²)
                </p>
              </div>
            )}

            {activeTab === "homa" && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2D3633]/75">
                  METABOLISMO · RESISTENCIA A LA INSULINA
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1E2522] sm:text-3xl">
                  Calcula tu Índice HOMA-IR
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Estima el grado de sensibilidad o resistencia a la insulina a
                  partir de tus exámenes de laboratorio en ayunas.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="homa-glucosa"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Glucosa en ayunas (mg/dL)
                    </label>
                    <input
                      id="homa-glucosa"
                      type="number"
                      min="40"
                      max="500"
                      step="1"
                      value={glucosaHoma}
                      onChange={(e) => setGlucosaHoma(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="homa-insulina"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Insulina basal (µUI/mL)
                    </label>
                    <input
                      id="homa-insulina"
                      type="number"
                      min="1"
                      max="200"
                      step="0.1"
                      value={insulinaHoma}
                      onChange={(e) => setInsulinaHoma(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <p className="mt-6 text-xs text-[#475569]">
                  Fórmula estándar: HOMA-IR = (Glucosa en ayunas × Insulina
                  basal) / 405
                </p>
              </div>
            )}

            {activeTab === "fib4" && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2D3633]/75">
                  HEPATOLOGÍA · TAMIZAJE NO INVASIVO
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1E2522] sm:text-3xl">
                  Índice FIB-4 Hepático
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Herramienta no invasiva para estimar el riesgo de fibrosis
                  hepática en adultos con hígado graso metabólico o alteración
                  de transaminasas.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fib-edad"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Edad (años)
                    </label>
                    <input
                      id="fib-edad"
                      type="number"
                      min="18"
                      max="100"
                      value={edadFib}
                      onChange={(e) => setEdadFib(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fib-plaquetas"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Plaquetas (10³/µL)
                    </label>
                    <input
                      id="fib-plaquetas"
                      type="number"
                      min="20"
                      max="800"
                      value={plaquetasFib}
                      onChange={(e) => setPlaquetasFib(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fib-ast"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      AST / TGO (U/L)
                    </label>
                    <input
                      id="fib-ast"
                      type="number"
                      min="5"
                      max="1000"
                      value={astFib}
                      onChange={(e) => setAstFib(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fib-alt"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      ALT / TGP (U/L)
                    </label>
                    <input
                      id="fib-alt"
                      type="number"
                      min="5"
                      max="1000"
                      value={altFib}
                      onChange={(e) => setAltFib(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <p className="mt-6 text-xs text-[#475569]">
                  Fórmula estándar: FIB-4 = (Edad × AST) / (Plaquetas × √ALT)
                </p>
              </div>
            )}

            {activeTab === "cardiovascular" && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2D3633]/75">
                  CARDIOMETABOLISMO · SCORE2-DIABETES / SCORE2-OP
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1E2522] sm:text-3xl">
                  Estimador de Riesgo Cardiovascular
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Evaluación orientativa del riesgo cardiovascular a 10 años
                  integrando presión arterial sistólica, colesterol No-HDL,
                  tabaquismo y diabetes.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="cv-edad"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Edad (años)
                    </label>
                    <input
                      id="cv-edad"
                      type="number"
                      min="30"
                      max="95"
                      value={edadCv}
                      onChange={(e) => setEdadCv(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cv-sistolica"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Presión Sistólica (mmHg)
                    </label>
                    <input
                      id="cv-sistolica"
                      type="number"
                      min="80"
                      max="240"
                      value={sistolicaCv}
                      onChange={(e) => setSistolicaCv(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cv-nohdl"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Colesterol No-HDL (mg/dL)
                    </label>
                    <input
                      id="cv-nohdl"
                      type="number"
                      min="60"
                      max="380"
                      value={noHdlCv}
                      onChange={(e) => setNoHdlCv(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs font-semibold text-[#1E2522]">
                      Tabaquismo activo
                    </span>
                    <div className="mt-2 flex gap-5">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1E2522]">
                        <input
                          type="radio"
                          name="cv-fumador"
                          checked={!fumadorCv}
                          onChange={() => setFumadorCv(false)}
                          className="h-4 w-4 accent-[#2D3633]"
                        />
                        <span>No</span>
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1E2522]">
                        <input
                          type="radio"
                          name="cv-fumador"
                          checked={fumadorCv}
                          onChange={() => setFumadorCv(true)}
                          className="h-4 w-4 accent-[#2D3633]"
                        />
                        <span>Sí</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#1E2522]">
                      Diagnóstico de Diabetes
                    </span>
                    <div className="mt-2 flex gap-5">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1E2522]">
                        <input
                          type="radio"
                          name="cv-diabetes"
                          checked={diabetesCv}
                          onChange={() => setDiabetesCv(true)}
                          className="h-4 w-4 accent-[#2D3633]"
                        />
                        <span>Sí</span>
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1E2522]">
                        <input
                          type="radio"
                          name="cv-diabetes"
                          checked={!diabetesCv}
                          onChange={() => setDiabetesCv(false)}
                          className="h-4 w-4 accent-[#2D3633]"
                        />
                        <span>No</span>
                      </label>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-xs text-[#475569]">
                  Referencia orientativa inspirada en modelos europeos
                  SCORE2-Diabetes / SCORE2-OP (Colesterol No-HDL = Total − HDL).
                </p>
              </div>
            )}

            {activeTab === "nutricion" && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2D3633]/75">
                  NUTRICIÓN CLÍNICA · ECUACIÓN MIFFLIN-ST JEOR
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1E2522] sm:text-3xl">
                  Requerimientos Nutricionales Diarios
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Estima tu gasto energético diario y distribución práctica de
                  macronutrientes según actividad física y objetivo clínico.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="nutri-peso"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Peso (kg)
                    </label>
                    <input
                      id="nutri-peso"
                      type="number"
                      min="30"
                      max="250"
                      step="0.5"
                      value={pesoNutri}
                      onChange={(e) => setPesoNutri(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="nutri-estatura"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Estatura (cm)
                    </label>
                    <input
                      id="nutri-estatura"
                      type="number"
                      min="120"
                      max="220"
                      value={estaturaNutri}
                      onChange={(e) => setEstaturaNutri(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="nutri-edad"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Edad (años)
                    </label>
                    <input
                      id="nutri-edad"
                      type="number"
                      min="18"
                      max="95"
                      value={edadNutri}
                      onChange={(e) => setEdadNutri(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs font-semibold text-[#1E2522]">
                      Género
                    </span>
                    <div className="mt-2.5 flex gap-5">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1E2522]">
                        <input
                          type="radio"
                          name="nutri-genero"
                          checked={generoNutri === "F"}
                          onChange={() => setGeneroNutri("F")}
                          className="h-4 w-4 accent-[#2D3633]"
                        />
                        <span>Femenino</span>
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1E2522]">
                        <input
                          type="radio"
                          name="nutri-genero"
                          checked={generoNutri === "M"}
                          onChange={() => setGeneroNutri("M")}
                          className="h-4 w-4 accent-[#2D3633]"
                        />
                        <span>Masculino</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="nutri-objetivo"
                      className="block text-xs font-semibold text-[#1E2522]"
                    >
                      Objetivo
                    </label>
                    <select
                      id="nutri-objetivo"
                      value={objetivoNutri}
                      onChange={(e) =>
                        setObjetivoNutri(
                          e.target.value as
                            | "mantenimiento"
                            | "deficit"
                            | "superavit"
                        )
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="mantenimiento">Mantenimiento</option>
                      <option value="deficit">Déficit calórico</option>
                      <option value="superavit">
                        Superávit / Soporte muscular
                      </option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="nutri-actividad"
                    className="block text-xs font-semibold text-[#1E2522]"
                  >
                    Factor de actividad física
                  </label>
                  <select
                    id="nutri-actividad"
                    value={actividadNutri}
                    onChange={(e) => setActividadNutri(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option value="1.2">Sedentario (1.2)</option>
                    <option value="1.375">Ligera 1–3 días/sem (1.375)</option>
                    <option value="1.55">Moderada 3–5 días/sem (1.55)</option>
                    <option value="1.725">Activa 6–7 días/sem (1.725)</option>
                  </select>
                </div>

                <p className="mt-6 text-xs text-[#475569]">
                  Fórmula estándar: TMB Mifflin-St Jeor × Factor de Actividad
                  Física.
                </p>
              </div>
            )}
          </div>

          {/* Columna Derecha: Panel de Resultados Clínicos (~42% / lg:col-span-5) */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col gap-4 rounded-2xl border border-[#E5E0D5]/80 bg-white p-6 shadow-sm">
              <h3 className="font-serif text-xl font-semibold text-[#1E2522]">
                Resultado Clínico
              </h3>

              {activeResult.data ? (
                <>
                  {/* Fila 1: Valor numérico destacado */}
                  <div className="rounded-xl bg-[#FAF6F0] px-4 py-3.5">
                    <p className="text-xs font-medium text-[#475569]">
                      {activeResult.metricLabel}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[#1E2522] sm:text-3xl">
                      {activeResult.data.value}
                    </p>
                  </div>

                  {/* Fila 2: Clasificación médica */}
                  <div className="rounded-xl bg-[#FAF6F0] px-4 py-3.5">
                    <p className="text-xs font-medium text-[#475569]">
                      {activeResult.classLabel}
                    </p>
                    <div className="mt-2">
                      <span
                        className={`inline-block rounded-lg px-3 py-1 text-sm font-semibold ${getToneBadgeClasses(
                          activeResult.data.tone
                        )}`}
                      >
                        {activeResult.data.classification}
                      </span>
                    </div>
                  </div>

                  {/* Fila 3: Rango de referencia / Contexto */}
                  <div className="rounded-xl bg-[#FAF6F0] px-4 py-3.5">
                    <p className="text-xs font-medium text-[#475569]">
                      {activeResult.refLabel}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#1E2522]">
                      {activeResult.data.reference}
                    </p>
                  </div>

                  {/* Fila 4: Estado general destacado */}
                  <div
                    className={`mt-auto rounded-xl border px-4 py-4 ${getToneBoxClasses(
                      activeResult.data.tone
                    )}`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-80">
                      Estado General
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold leading-snug">
                      {activeResult.data.statusTitle}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed opacity-90">
                      {activeResult.data.statusNote}
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex flex-1 items-center justify-center rounded-xl bg-[#FAF6F0] p-6 text-center text-sm text-[#475569]">
                  Ingresa valores numéricos válidos para visualizar tu resultado
                  clínico orientativo.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4. Nota Médica y CTA Inferior (Full-Width) */}
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#E5E0D5] bg-[#F2EDE4]/80 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3 text-xs leading-relaxed text-[#475569] sm:items-center">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#2D3633] sm:mt-0"
              strokeWidth={1.75}
            />
            <p>
              <strong className="font-semibold text-[#1E2522]">
                Nota médica:
              </strong>{" "}
              Los resultados obtenidos son estrictamente orientativos y
              educativos; no sustituyen una valoración médica presencial en{" "}
              {DOCTOR_DATA.clinic.name}.
            </p>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2D3633] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] transition-colors duration-200 hover:bg-[#1E2522] sm:text-sm"
          >
            <span>Agendar valoración presencial</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </div>
  );
}
