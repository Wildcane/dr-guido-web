"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  BookOpenCheck,
  CalendarCheck2,
  FileCheck2,
  Film,
  HeartHandshake,
  Play,
  RotateCcw,
} from "lucide-react";
import { DOCTOR_DATA } from "@/config/doctorData";
import {
  AccentLineReveal,
  MotionReveal,
} from "@/components/MotionReveal";
import { TextAssemble } from "@/components/TextAssemble";
import { MobileCarouselControls } from "@/components/MobileCarouselControls";

const CARE_VALUES = [
  {
    title: "Escucha Activa",
    description:
      "Tiempo dedicado para comprender cada síntoma y contexto del paciente.",
    icon: HeartHandshake,
    iconAccent:
      "bg-sky-50 text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white",
  },
  {
    title: "Rigor Científico",
    description:
      "Decisiones diagnósticas y terapéuticas respaldadas por evidencia médica.",
    icon: BookOpenCheck,
    iconAccent:
      "bg-slate-100 text-slate-700 group-hover:bg-slate-800 group-hover:text-white",
  },
  {
    title: "Claridad Clínica",
    description:
      "Explicaciones sencillas para que entiendas tu diagnóstico y tratamiento.",
    icon: FileCheck2,
    iconAccent:
      "bg-emerald-50 text-[#059669] group-hover:bg-[#059669] group-hover:text-white",
  },
  {
    title: "Seguimiento Continuo",
    description:
      "Acompañamiento cercano para lograr metas reales a largo plazo.",
    icon: CalendarCheck2,
    iconAccent:
      "bg-sky-50 text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white",
  },
] as const;

export function AboutSection() {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const handlePlayClick = () => {
    setVideoError(false);
    setIsPlayingVideo(true);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const idx = Math.round(ratio * (CARE_VALUES.length - 1));
    setCarouselIndex(Math.max(0, Math.min(CARE_VALUES.length - 1, idx)));
  };

  const scrollCarousel = (direction: "prev" | "next") => {
    carouselRef.current?.scrollBy({
      left: direction === "next" ? 300 : -300,
      behavior: "smooth",
    });
  };

  const scrollToDot = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const target = el.children[index] as HTMLElement | undefined;
    target?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section
      id="sobre-el-doctor"
      className="relative isolate border-y border-[#E5E0D5] bg-[#F6F4EF] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-14">
        {/* Top 2-Column Editorial Biography & Integrated Institutional Video */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Serif Heading & Human Biography */}
          <div className="lg:col-span-7">
            <TextAssemble
              as="p"
              variant="slide"
              className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]"
            >
              TRAYECTORIA MÉDICA
            </TextAssemble>
            <div className="mt-2.5">
              <AccentLineReveal className="h-[3px] w-14 bg-[#059669]" />
            </div>

            <TextAssemble
              as="h2"
              variant="headline"
              text="Compromiso clínico enfocado en la prevención, el diagnóstico certero y el bienestar a largo plazo."
              className="mt-3 font-serif text-3xl font-semibold leading-[1.15] tracking-normal text-slate-900 sm:text-4xl lg:text-[2.75rem]"
            />

            <TextAssemble
              variant="subtext"
              delayMs={120}
              className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 lg:text-lg"
            >
              <p>
                El{" "}
                <strong className="font-semibold text-slate-900">
                  {DOCTOR_DATA.fullName}
                </strong>{" "}
                es médico especialista en{" "}
                <strong className="font-semibold text-slate-900">
                  Medicina Interna y Diabetología
                </strong>{" "}
                en{" "}
                <strong className="font-semibold text-slate-900">
                  {DOCTOR_DATA.clinic.name}
                </strong>
                . Su consulta está dedicada a adultos que buscan un manejo
                ordenado, actualizado y comprensible de la diabetes, la
                hipertensión arterial, la salud renal y los trastornos
                metabólicos.
              </p>
              <p>
                Más allá de interpretar exámenes o prescribir medicamentos, su
                práctica parte de escuchar con atención la historia de cada
                persona para construir planes terapéuticos realistas, basados en
                guías internacionales vigentes y orientados a preservar la
                calidad de vida a largo plazo.
              </p>
            </TextAssemble>

            {/* Subtle Editorial Clinical Quote in Lora Serif */}
            <TextAssemble
              as="blockquote"
              variant="slide"
              delayMs={180}
              className="mt-7 rounded-r-xl border-l-4 border-[#059669] bg-[#ECEAE3]/70 p-5"
            >
              <p className="font-serif text-lg font-medium italic leading-relaxed tracking-normal text-slate-800 lg:text-xl">
                “Una buena consulta de Medicina Interna no solo busca controlar
                una cifra de laboratorio, sino acompañar al paciente con
                criterio claro y humanidad en cada etapa de su salud.”
              </p>
              <footer className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {DOCTOR_DATA.fullName} • {DOCTOR_DATA.specialtyTitle}
              </footer>
            </TextAssemble>
          </div>

          {/* Right Column: Integrated Institutional Video Player */}
          <MotionReveal delay={0.12} className="lg:col-span-5">
            <div className="group relative h-[440px] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950 shadow-xl lg:h-[510px]">
              {isPlayingVideo && !videoError ? (
                <video
                  controls
                  autoPlay
                  playsInline
                  poster={DOCTOR_DATA.images.biography}
                  onError={() => setVideoError(true)}
                  className="h-full w-full bg-slate-950 object-cover"
                  src="/videos/presentacion-dr-guido.mp4"
                />
              ) : isPlayingVideo && videoError ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B192C] px-6 text-center text-white">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-emerald-300">
                    <Film className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                    VIDEO INSTITUCIONAL EN PREPARACIÓN
                  </p>
                  <h3 className="mt-2 max-w-sm font-[family-name:var(--font-heading)] text-lg font-bold text-white sm:text-xl">
                    Próximamente disponible la presentación oficial del{" "}
                    {DOCTOR_DATA.fullName}
                  </h3>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-300 sm:text-sm">
                    Cuando el archivo final esté en{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-sky-200">
                      public/videos/presentacion-dr-guido.mp4
                    </code>
                    , se reproducirá automáticamente aquí.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlayingVideo(false);
                        setVideoError(false);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
                    >
                      <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
                      <span>Volver a la portada</span>
                    </button>
                    <a
                      href="#citas"
                      className="inline-flex items-center justify-center rounded-xl bg-[#059669] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#047857] sm:text-sm"
                    >
                      Agendar Consulta
                    </a>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handlePlayClick}
                  aria-label="Reproducir video de presentación del Dr. Juan Pablo Guido"
                  className="relative flex h-full w-full cursor-pointer flex-col justify-between p-6 text-left focus:outline-none sm:p-7"
                >
                  {/* Poster Image */}
                  <Image
                    src={DOCTOR_DATA.images.biography}
                    alt="Video de presentación del Dr. Juan Pablo Guido"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle Top Scrim + Bottom Gradient Overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-transparent to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/25 to-transparent transition-opacity duration-300 group-hover:from-slate-950/85"
                  />

                  {/* Top Clean Label */}
                  <div className="relative z-10">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/95 drop-shadow-xs">
                      VIDEO DE PRESENTACIÓN • 01:45
                    </p>
                  </div>

                  {/* Center Play Button */}
                  <div className="relative z-10 flex justify-center">
                    <span className="relative flex h-18 w-18 items-center justify-center sm:h-20 sm:w-20">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 animate-ping rounded-full bg-white/45 [animation-duration:2.4s]"
                      />
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#059669] shadow-xl transition-transform duration-300 ease-out group-hover:scale-110 sm:h-18 sm:w-18">
                        <Play
                          className="ml-1 h-7 w-7 fill-[#059669] text-[#059669]"
                          strokeWidth={1.75}
                        />
                      </span>
                    </span>
                  </div>

                  {/* Bottom Title */}
                  <div className="relative z-10">
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold leading-snug text-white drop-shadow-xs sm:text-xl">
                      Conoce mi enfoque médico y cómo trabajamos tu salud en
                      consulta
                    </h3>
                  </div>
                </button>
              )}
            </div>
          </MotionReveal>
        </div>

        {/* 4 White Clinical Care Value Cards — Mobile Carousel / Desktop 4-Col Grid */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-4"
        >
          {CARE_VALUES.map((value, index) => {
            const Icon = value.icon;
            return (
              <MotionReveal
                key={value.title}
                delay={index * 0.1}
                className="min-w-[85%] shrink-0 snap-center sm:min-w-[70%] md:min-w-0 md:shrink"
              >
                <div className="group h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-md">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${value.iconAccent}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-heading)] text-base font-extrabold tracking-tight text-slate-950">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {value.description}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        <MobileCarouselControls
          total={CARE_VALUES.length}
          activeIndex={carouselIndex}
          onPrev={() => scrollCarousel("prev")}
          onNext={() => scrollCarousel("next")}
          onDotClick={scrollToDot}
          theme="light"
          label="valores de atención"
        />
      </div>
    </section>
  );
}
