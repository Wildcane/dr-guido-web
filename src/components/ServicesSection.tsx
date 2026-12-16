"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Info, X } from "lucide-react";
import { MEDICAL_SERVICES, type MedicalService } from "@/data/services";
import {
  AccentLineReveal,
  CLINICAL_EASE,
  HeadlineReveal,
  MotionReveal,
} from "@/components/MotionReveal";
import { MobileCarouselControls } from "@/components/MobileCarouselControls";

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<MedicalService | null>(
    null
  );
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const [mobileCarouselIndex, setMobileCarouselIndex] = useState<number>(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const idx = Math.round(ratio * (MEDICAL_SERVICES.length - 1));
    setMobileCarouselIndex(
      Math.max(0, Math.min(MEDICAL_SERVICES.length - 1, idx))
    );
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
    if (!activeService) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveService(null);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeService]);

  const handleScheduleFromModal = (serviceId: string) => {
    setActiveService(null);
    onSelectService(serviceId);
  };

  return (
    <section
      id="servicios"
      className="relative isolate border-y border-blue-200/80 bg-[#DCE9FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D4ED8]">
            SERVICIOS ESPECIALIZADOS
          </p>
          <div className="mt-2.5 flex justify-center">
            <AccentLineReveal className="h-[3px] w-14 bg-[#1D4ED8]" />
          </div>
          <HeadlineReveal className="mt-3">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-extrabold uppercase leading-tight tracking-tight text-slate-950 sm:text-4xl">
              SOLUCIONES CLÍNICAS PARA CADA ETAPA DE TU SALUD.
            </h2>
          </HeadlineReveal>
          <MotionReveal delay={0.08}>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Evaluación médica integral, control de enfermedades crónicas y
              medicina preventiva.
            </p>
          </MotionReveal>
        </div>

        {/* 5 Interactive Service Cards — Mobile Carousel / Desktop 5-Col Grid */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          onMouseLeave={() => setActiveIndex(2)}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 md:mt-14 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-5 lg:items-stretch lg:gap-4"
        >
          {MEDICAL_SERVICES.map((service, index) => {
            const isActive = activeIndex === index;

            return (
              <MotionReveal
                key={service.id}
                delay={index * 0.1}
                className="flex min-w-[85%] shrink-0 snap-center sm:min-w-[70%] md:min-w-0 md:shrink"
              >
                <article
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveService(service)}
                  className={`group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-white p-3 transition-all duration-300 ease-out ${
                    isActive
                      ? "z-10 border-2 border-[#1D4ED8] shadow-2xl md:-translate-y-5"
                      : "border border-slate-200/90 opacity-95 shadow-sm hover:opacity-100 md:translate-y-0"
                  }`}
                >
                  {/* Internal Image with Smooth Zoom */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      className={`transition-transform duration-500 ease-out ${
                        isActive ? "scale-105" : "group-hover:scale-105"
                      } ${
                        service.imageClassName ?? "object-cover object-center"
                      }`}
                    />
                  </div>

                  {/* Card Copy */}
                  <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4">
                    <h3 className="font-[family-name:var(--font-heading)] text-base font-bold leading-snug text-slate-950">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {service.shortDescription}
                    </p>

                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveService(service);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] transition-colors group-hover:text-[#1E40AF]"
                      >
                        <span>Más información</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        <MobileCarouselControls
          total={MEDICAL_SERVICES.length}
          activeIndex={mobileCarouselIndex}
          onPrev={() => scrollCarousel("prev")}
          onNext={() => scrollCarousel("next")}
          onDotClick={scrollToDot}
          theme="light"
          label="servicios médicos"
        />
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: CLINICAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-6 py-5 backdrop-blur-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F52BA]">
                    SERVICIO CLÍNICO
                  </p>
                  <h3
                    id="service-modal-title"
                    className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold text-[#0F172A] sm:text-2xl"
                  >
                    {activeService.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    {activeService.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Cerrar ventana de servicio"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-[#475569] transition-colors hover:bg-slate-50 hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="space-y-6 px-6 py-6">
                <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                  {activeService.detailedDescription}
                </p>

                {/* What it includes */}
                <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-5">
                  <h4 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-[0.08em] text-[#0F172A]">
                    ¿Qué incluye la consulta?
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {activeService.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#475569]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F52BA]"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* When to attend */}
                <div>
                  <h4 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-[0.08em] text-[#0F172A]">
                    ¿Cuándo acudir?
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {activeService.whenToAttend.map((reason) => (
                      <li
                        key={reason}
                        className="flex items-start gap-2.5 text-sm text-[#475569]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F52BA]"
                        />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Clinical Note */}
                <div className="flex items-start gap-3 rounded-xl border border-[#0F52BA]/15 bg-[#F0F6FC] p-4 text-xs leading-relaxed text-[#0F172A] sm:text-sm">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0F52BA]"
                    strokeWidth={1.75}
                  />
                  <p>{activeService.clinicalNote}</p>
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t border-slate-200/80 bg-white/95 px-6 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#475569] transition-colors hover:bg-slate-50 hover:text-[#0F172A]"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => handleScheduleFromModal(activeService.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F52BA] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0B3F91]"
                >
                  <span>Agendar este servicio</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
