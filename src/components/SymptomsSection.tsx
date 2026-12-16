"use client";

import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Gauge,
  HeartPulse,
} from "lucide-react";
import {
  AccentLineReveal,
  HeadlineReveal,
  MotionReveal,
} from "@/components/MotionReveal";

interface SymptomsSectionProps {
  onSelectService: (serviceId: string) => void;
}

const CONSULTATION_REASONS = [
  {
    id: "glucosa-diabetes",
    serviceId: "control-diabetes",
    title: "Control de Glucosa y Diabetes",
    description:
      "Glucosa elevada en ayunas, HbA1c fuera de meta o seguimiento para proteger función renal.",
    icon: Activity,
  },
  {
    id: "presion-arterial",
    serviceId: "riesgo-cardiovascular",
    title: "Presión Arterial Alta",
    description:
      "Cifras tensionales fluctuantes, ajuste de tratamiento antihipertensivo o colesterol alto.",
    icon: HeartPulse,
  },
  {
    id: "fatiga-metabolica",
    serviceId: "consulta-medicina-interna",
    title: "Fatiga o Cambios Metabólicos",
    description:
      "Cansancio persistente, variaciones de peso inexplicables o síntomas que requieren diagnóstico integral.",
    icon: Gauge,
  },
  {
    id: "chequeo-ejecutivo",
    serviceId: "chequeo-medico-preventivo",
    title: "Chequeo Ejecutivo Preventivo",
    description:
      "Evaluación anual racional según edad y antecedentes para detectar riesgos de forma oportuna.",
    icon: ClipboardCheck,
  },
] as const;

export function SymptomsSection({ onSelectService }: SymptomsSectionProps) {
  return (
    <section
      aria-labelledby="motivos-consulta-heading"
      className="relative isolate border-b border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D4ED8]">
              MOTIVOS DE CONSULTA
            </p>
            <div className="mt-2.5">
              <AccentLineReveal className="h-[3px] w-14 bg-[#1D4ED8]" />
            </div>
            <HeadlineReveal className="mt-2.5">
              <h2
                id="motivos-consulta-heading"
                className="font-[family-name:var(--font-heading)] text-2xl font-extrabold uppercase leading-tight tracking-tight text-slate-950 sm:text-3xl"
              >
                ¿CUÁNDO ACUDIR A VALORACIÓN POR MEDICINA INTERNA?
              </h2>
            </HeadlineReveal>
          </div>
          <MotionReveal delay={0.08}>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Selecciona el motivo que mejor describe tu situación para agendar
              tu evaluación clínica directamente.
            </p>
          </MotionReveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONSULTATION_REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <MotionReveal key={reason.id} delay={index * 0.1}>
                <button
                  type="button"
                  onClick={() => onSelectService(reason.serviceId)}
                  className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 text-left shadow-xs transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#1D4ED8]/50 hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8] transition-colors duration-200 group-hover:bg-[#1D4ED8] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-heading)] text-base font-bold leading-snug text-slate-950">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {reason.description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8]">
                    <span>Solicitar valoración</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                      strokeWidth={1.75}
                    />
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
