"use client";

import {
  Activity,
  ArrowRight,
  Gauge,
  HeartPulse,
  ShieldAlert,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/doctorData";
import {
  AccentLineReveal,
  MotionReveal,
} from "@/components/MotionReveal";
import { TextAssemble } from "@/components/TextAssemble";

interface SymptomsSectionProps {
  onSelectService?: (serviceId: string) => void;
}

const CONSULTATION_REASONS = [
  {
    id: "glucosa-diabetes",
    title: "¿Tienes diabetes y tu glucosa sigue elevada?",
    description:
      "Ajuste de tratamiento, evaluación de HbA1c y protección renal temprana para alcanzar tus metas.",
    whatsappMessage:
      "Hola, tengo diabetes y mi glucosa sigue elevada. Me gustaría solicitar una valoración con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
    icon: Activity,
  },
  {
    id: "presion-arterial",
    title: "¿Tu presión arterial no se controla?",
    description:
      "Estudio ordenado de tus cifras en consulta y en casa, optimización de fármacos y protección cardiovascular.",
    whatsappMessage:
      "Hola, mi presión arterial no se controla y me gustaría solicitar una valoración con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
    icon: HeartPulse,
  },
  {
    id: "creatinina-renal",
    title: "¿Tu creatinina va en aumento?",
    description:
      "Valoración de función renal real (TFGe y albuminuria) y estrategias nefroprotectoras antes de que el daño avance.",
    whatsappMessage:
      "Hola, mi creatinina va en aumento y me gustaría solicitar una valoración renal con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
    icon: ShieldAlert,
  },
  {
    id: "colesterol-elevado",
    title: "¿Tienes colesterol elevado y no sabes qué tratamiento necesitas?",
    description:
      "Evaluación de tu perfil lipídico, riesgo cardiovascular global y plan terapéutico basado en evidencia.",
    whatsappMessage:
      "Hola, tengo colesterol elevado y me gustaría solicitar una valoración con el Dr. Juan Pablo Guido en Centro Médico Mendell.",
    icon: Gauge,
  },
] as const;

export function SymptomsSection({ onSelectService }: SymptomsSectionProps) {
  void onSelectService;

  return (
    <section
      aria-labelledby="motivos-consulta-heading"
      className="relative isolate border-b border-[#E5E0D5] bg-[#FAF6F0] py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <TextAssemble
              as="p"
              variant="slide"
              className="text-xs font-bold uppercase tracking-[0.2em] text-[#2D3633]"
            >
              MOTIVOS DE CONSULTA
            </TextAssemble>
            <div className="mt-2.5">
              <AccentLineReveal className="h-[3px] w-14 bg-[#2D3633]" />
            </div>
            <TextAssemble
              as="h2"
              id="motivos-consulta-heading"
              variant="headline"
              text="¿CUÁNDO ACUDIR A VALORACIÓN POR MEDICINA INTERNA?"
              className="mt-2.5 font-[family-name:var(--font-heading)] text-2xl font-extrabold uppercase leading-tight tracking-tight text-[#1E2522] sm:text-3xl"
            />
          </div>
          <TextAssemble
            as="p"
            variant="subtext"
            delayMs={100}
            className="max-w-md text-sm leading-relaxed text-[#475569]"
          >
            Selecciona el motivo que mejor describe tu situación para solicitar
            tu valoración clínica directamente por WhatsApp.
          </TextAssemble>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONSULTATION_REASONS.map((reason, index) => {
            const Icon = reason.icon;
            const whatsappHref = buildWhatsAppUrl(reason.whatsappMessage);

            return (
              <MotionReveal key={reason.id} delay={index * 0.1}>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full w-full flex-col justify-between rounded-2xl border border-[#E5E0D5] bg-white p-6 text-left shadow-xs transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#2D3633]/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2EDE4] text-[#2D3633] transition-colors duration-200 group-hover:bg-[#2D3633] group-hover:text-[#FAF6F0]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-5 font-serif text-lg font-semibold leading-snug tracking-normal text-[#1E2522]">
                      {reason.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {reason.description}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D3633] transition-colors group-hover:text-[#1E2522]">
                    <span>Solicitar valoración</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                      strokeWidth={1.75}
                    />
                  </div>
                </a>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
