"use client";

import { ArrowUpRight, MessageSquare } from "lucide-react";
import { DOCTOR_DATA } from "@/config/doctorData";
import { SeamlessLoopVideo } from "@/components/SeamlessLoopVideo";

const HERO_PILLARS = [
  {
    index: "01",
    label: "Control de Diabetes",
    href: "#servicios",
    delay: "1.0s",
  },
  {
    index: "02",
    label: "Riesgo Cardiovascular",
    href: "#servicios",
    delay: "1.08s",
  },
  {
    index: "03",
    label: "Medicina Interna",
    href: "#servicios",
    delay: "1.16s",
  },
] as const;

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate h-screen min-h-[700px] w-full overflow-hidden bg-slate-950 font-[family-name:var(--font-jakarta)] text-white"
    >
      {/* Seamless Infinite Crossfade Background Video with Instant Poster Frame */}
      <SeamlessLoopVideo
        src="/hero-glucose.mp4"
        poster="/images/hero-glucose-poster.jpg"
      />

      {/* Subtle Lateral Gradient Only for Crisp Text Contrast Without Dulling the Center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-slate-950/65 via-slate-950/15 to-slate-950/55"
      />

      {/* Four-Corner Editorial Composition */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between px-6 pb-10 pt-28 sm:px-10 sm:pb-12 lg:px-14 lg:pb-14 lg:pt-32">
        {/* Top-Left Corner (0.8s): Clean Geometric Medium Headline */}
        <div className="max-w-2xl">
          <h1
            style={{ animationDelay: "0.8s" }}
            className="animate-hero-title-rise font-[family-name:var(--font-jakarta)] text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem] xl:text-[4.1rem]"
          >
            Atención Médica Integral con Precisión y Calidez Humana.
          </h1>
        </div>

        {/* Bottom Row: 3 Pillars Bottom-Left (1.0s–1.16s) + Subtitle & White Buttons Bottom-Right (1.18s) */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          {/* Bottom-Left: 3 Clinical Pillars */}
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-8 lg:flex-col lg:gap-3.5">
            {HERO_PILLARS.map((pillar) => (
              <a
                key={pillar.label}
                href={pillar.href}
                style={{ animationDelay: pillar.delay }}
                className="animate-hero-title-rise group inline-flex items-center gap-3 text-sm font-normal text-white/85 transition-colors duration-200 hover:text-white sm:text-base"
              >
                <span className="text-xs font-medium tracking-[0.14em] text-white/55">
                  {pillar.index}
                </span>
                <span className="font-medium text-white">{pillar.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-white/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  strokeWidth={1.75}
                />
              </a>
            ))}
          </div>

          {/* Bottom-Right: Brief Subtitle + White Action Buttons */}
          <div
            style={{ animationDelay: "1.18s" }}
            className="animate-hero-title-rise max-w-md lg:text-right"
          >
            <p className="text-base font-normal leading-relaxed text-white/85 sm:text-lg">
              Diagnóstico especializado y manejo integral de la diabetes y
              enfermedades crónicas en {DOCTOR_DATA.clinic.name}, Managua.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5 lg:justify-end">
              <a
                href={DOCTOR_DATA.clinic.whatsappDefaultHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
              >
                <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
                <span>Escribir por WhatsApp</span>
              </a>

              <a
                href="#sobre-el-doctor"
                className="inline-flex items-center justify-center rounded-full border border-white/50 bg-transparent px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-slate-900"
              >
                Conocer al Doctor
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
