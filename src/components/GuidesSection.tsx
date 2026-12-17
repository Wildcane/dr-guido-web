"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, Clock, X } from "lucide-react";
import { DOCTOR_DATA } from "@/config/doctorData";
import { MEDICAL_GUIDES, type MedicalGuide } from "@/data/guides";
import {
  AccentLineReveal,
  MaskedNumberReveal,
  MotionReveal,
} from "@/components/MotionReveal";
import { TextAssemble } from "@/components/TextAssemble";
import { MobileCarouselControls } from "@/components/MobileCarouselControls";

interface GuidesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export function GuidesSection({ onSelectService }: GuidesSectionProps) {
  const [activeGuide, setActiveGuide] = useState<MedicalGuide | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const idx = Math.round(ratio * (MEDICAL_GUIDES.length - 1));
    setCarouselIndex(Math.max(0, Math.min(MEDICAL_GUIDES.length - 1, idx)));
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

  useEffect(() => {
    if (!activeGuide) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveGuide(null);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeGuide]);

  const handleScheduleRelated = (serviceId: string) => {
    setActiveGuide(null);
    onSelectService(serviceId);
  };

  return (
    <section
      id="guias-medicas"
      className="relative isolate bg-[#1E2522] py-20 text-[#FAF6F0] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-14">
        {/* Centered Header (Warm Charcoal Editorial Block) */}
        <div className="mx-auto max-w-3xl text-center">
          <TextAssemble
            as="p"
            variant="slide"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2EDE4]/80"
          >
            EDUCACIÓN PARA EL PACIENTE
          </TextAssemble>
          <div className="mt-2.5 flex justify-center">
            <AccentLineReveal className="h-[3px] w-14 bg-[#F2EDE4]/70" />
          </div>
          <TextAssemble
            as="h2"
            variant="headline"
            text="GUÍAS MÉDICAS Y RECURSOS PARA TU BIENESTAR DIARIO"
            className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-extrabold uppercase leading-tight tracking-tight text-[#FAF6F0] sm:text-4xl"
          />
          <TextAssemble
            as="p"
            variant="subtext"
            delayMs={120}
            className="mt-4 text-base leading-relaxed text-[#F2EDE4]/80 sm:text-lg"
          >
            Información clara y basada en evidencia escrita por el{" "}
            {DOCTOR_DATA.fullName} para ayudarte a comprender y cuidar tu salud.
          </TextAssemble>
        </div>

        {/* 3 Editorial Guide Cards — Mobile Carousel / Desktop 3-Col Grid */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
        >
          {MEDICAL_GUIDES.map((guide, index) => (
            <MotionReveal
              key={guide.id}
              delay={index * 0.1}
              className="min-w-[85%] shrink-0 snap-center sm:min-w-[70%] md:min-w-0 md:shrink"
            >
              <article
                onClick={() => setActiveGuide(guide)}
                className="group relative flex min-h-[370px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#FAF6F0]/15 bg-[#2D3633] p-7 shadow-lg transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#FAF6F0]/35 hover:shadow-2xl sm:min-h-[400px]"
              >
                {/* Background Clinical Image */}
                <Image
                  src={guide.image}
                  alt={guide.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Warm Charcoal Gradient Overlay for Readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1E2522]/95 via-[#1E2522]/75 to-[#1E2522]/45 transition-opacity duration-300 group-hover:via-[#1E2522]/68"
                />

                {/* Top Numeric Indicator with Masked Vertical Slide */}
                <div className="relative z-10 flex items-center justify-between">
                  <MaskedNumberReveal delay={index * 0.09 + 0.08}>
                    <span className="block font-[family-name:var(--font-heading)] text-4xl font-extrabold leading-none tracking-tight text-[#FAF6F0] sm:text-5xl">
                      {guide.number}
                    </span>
                  </MaskedNumberReveal>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2EDE4]/80">
                    GUÍA CLÍNICA
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 mt-10">
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold uppercase leading-snug tracking-tight text-white sm:text-xl">
                    {guide.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F2EDE4]/85">
                    {guide.summary}
                  </p>
                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveGuide(guide);
                      }}
                      className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#FAF6F0] transition-colors hover:text-[#F2EDE4]"
                    >
                      <span>Leer guía</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                        strokeWidth={1.75}
                      />
                    </button>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>

        <MobileCarouselControls
          total={MEDICAL_GUIDES.length}
          activeIndex={carouselIndex}
          onPrev={() => scrollCarousel("prev")}
          onNext={() => scrollCarousel("next")}
          onDotClick={scrollToDot}
          theme="dark"
          label="guías médicas"
        />
      </div>

      {/* Guide Reader Modal via Portal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeGuide && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setActiveGuide(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="guide-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5E0D5] bg-[#FAF6F0] shadow-2xl"
                >
                  {/* Header */}
                  <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E5E0D5] bg-[#FAF6F0]/95 px-6 py-5 backdrop-blur-xs">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#2D3633]">
                        <span>
                          GUÍA {activeGuide.number} •{" "}
                          {activeGuide.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium normal-case tracking-normal text-[#475569]">
                          <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                          {activeGuide.readTime}
                        </span>
                      </div>
                      <h3
                        id="guide-modal-title"
                        className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[#1E2522] sm:text-2xl"
                      >
                        {activeGuide.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveGuide(null)}
                      aria-label="Cerrar guía médica"
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E5E0D5] bg-white text-[#475569] transition-colors hover:bg-[#F2EDE4] hover:text-[#1E2522]"
                    >
                      <X className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="space-y-6 px-6 py-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#475569]">
                      <BookOpen
                        className="h-4 w-4 text-[#2D3633]"
                        strokeWidth={1.75}
                      />
                      <span>
                        Escrito por {DOCTOR_DATA.fullName} —{" "}
                        {DOCTOR_DATA.specialtyTitle}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#1E2522] sm:text-base">
                      {activeGuide.intro}
                    </p>

                    <div className="space-y-5">
                      {activeGuide.sections.map((section) => (
                        <div key={section.heading}>
                          <h4 className="font-serif text-base font-semibold text-[#1E2522]">
                            {section.heading}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                            {section.body}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Key Takeaways */}
                    <div className="rounded-xl border border-[#E5E0D5] bg-white p-5">
                      <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E2522]">
                        Puntos clave para recordar
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {activeGuide.keyTakeaways.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-[#475569]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#2D3633]"
                              strokeWidth={1.75}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Medical Disclaimer */}
                    <p className="border-t border-[#E5E0D5] pt-4 text-xs leading-relaxed text-[#475569]">
                      {DOCTOR_DATA.legalDisclaimer}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t border-[#E5E0D5] bg-[#F2EDE4] px-6 py-4 sm:flex-row sm:items-center sm:justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveGuide(null)}
                      className="cursor-pointer rounded-xl border border-[#E5E0D5] bg-white px-5 py-2.5 text-sm font-semibold text-[#475569] transition-colors hover:text-[#1E2522]"
                    >
                      Cerrar lectura
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleScheduleRelated(activeGuide.relatedServiceId)
                      }
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2D3633] px-6 py-2.5 text-sm font-semibold text-[#FAF6F0] shadow-sm transition-colors hover:bg-[#1E2522]"
                    >
                      <span>Consultar con el Dr. Guido</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
