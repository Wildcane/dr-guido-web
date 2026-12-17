"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildWhatsAppUrl, DOCTOR_DATA } from "@/config/doctorData";
import { MEDICAL_SERVICES, type MedicalService } from "@/data/services";
import {
  AccentLineReveal,
  MotionReveal,
} from "@/components/MotionReveal";
import { TextAssemble } from "@/components/TextAssemble";
import { MobileCarouselControls } from "@/components/MobileCarouselControls";
import {
  ServiceDetailModal,
  type ServiceModalData,
} from "@/components/ServiceDetailModal";

interface ServicesSectionProps {
  onSelectService?: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  void onSelectService;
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

  const activeModalData: ServiceModalData | null = activeService
    ? {
        title: activeService.title,
        subtitle: activeService.subtitle,
        description: activeService.detailedDescription,
        image: activeService.image,
        imageClassName: activeService.imageClassName,
        metrics: [
          { label: "Duración", value: activeService.duration },
          { label: "Modalidad", value: activeService.modality },
          { label: "Enfoque", value: activeService.focus },
        ],
        includesTitle: "¿Qué incluye la consulta?",
        includes: activeService.includes,
        whenTitle: "¿Cuándo acudir?",
        whenToAttend: activeService.whenToAttend,
        clinicalNote: activeService.clinicalNote,
        footerEyebrow: DOCTOR_DATA.clinic.name,
        footerTitle: activeService.footerTitle,
        actionHref: buildWhatsAppUrl(activeService.whatsappMessage),
        actionLabel: "Agendar",
        actionIcon: "arrow-right",
      }
    : null;

  return (
    <section
      id="servicios"
      className="relative isolate border-y border-blue-200/80 bg-[#DCE9FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <TextAssemble
            as="p"
            variant="slide"
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D4ED8]"
          >
            SERVICIOS ESPECIALIZADOS
          </TextAssemble>
          <div className="mt-2.5 flex justify-center">
            <AccentLineReveal className="h-[3px] w-14 bg-[#1D4ED8]" />
          </div>
          <TextAssemble
            as="h2"
            variant="headline"
            text="SOLUCIONES CLÍNICAS PARA CADA ETAPA DE TU SALUD."
            className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-extrabold uppercase leading-tight tracking-tight text-slate-950 sm:text-4xl"
          />
          <TextAssemble
            as="p"
            variant="subtext"
            delayMs={120}
            className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Evaluación médica integral, control de enfermedades crónicas y
            medicina preventiva.
          </TextAssemble>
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

        <div className="mt-10 text-center">
          <Link
            href="/especialidades"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF]"
          >
            <span>Ver catálogo completo de especialidades clínicas</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>

      {/* Service Detail Card Modal */}
      <ServiceDetailModal
        data={activeModalData}
        onClose={() => setActiveService(null)}
      />
    </section>
  );
}
