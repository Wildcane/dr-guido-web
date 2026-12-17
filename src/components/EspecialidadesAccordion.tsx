"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  MessageSquare,
} from "lucide-react";
import { DOCTOR_DATA } from "@/config/doctorData";
import { ESPECIALIDADES, type SpecialtyItem } from "@/data/especialidades";
import { TextAssemble } from "@/components/TextAssemble";

const PAGE_SIZE = 5;

interface EspecialidadesAccordionProps {
  items?: SpecialtyItem[];
}

export function EspecialidadesAccordion({
  items = ESPECIALIDADES,
}: EspecialidadesAccordionProps) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const [pageIndex, setPageIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"next" | "prev" | null>(
    null
  );

  const rawStart = pageIndex * PAGE_SIZE;
  const startIndex =
    total > PAGE_SIZE ? Math.min(rawStart, total - PAGE_SIZE) : 0;
  const visibleItems = items.slice(startIndex, startIndex + PAGE_SIZE);

  const rangeStart = total === 0 ? 0 : startIndex + 1;
  const rangeEnd = startIndex + visibleItems.length;

  const handlePrev = () => {
    setSlideDirection("prev");
    setPageIndex((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
    setActiveIndex(0);
  };

  const handleNext = () => {
    setSlideDirection("next");
    setPageIndex((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
    setActiveIndex(0);
  };

  const slideAnimationClass =
    slideDirection === "next"
      ? "animate-accordion-next"
      : slideDirection === "prev"
        ? "animate-accordion-prev"
        : "";

  return (
    <section className="bg-[#FAF6F0] py-14 text-[#1E2522] sm:py-20">
      <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14">
        {/* 1. Editorial Header + Subtle Pagination Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <TextAssemble
              as="p"
              variant="slide"
              className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#2D3633]/80"
            >
              ÁREAS DE ATENCIÓN • {DOCTOR_DATA.clinic.name.toUpperCase()}
            </TextAssemble>
            <TextAssemble
              as="h1"
              variant="headline"
              text="Especialidades Clínicas"
              className="mt-3 font-serif text-3xl font-semibold leading-[1.15] tracking-normal text-[#1E2522] sm:text-5xl"
            />
            <TextAssemble
              as="p"
              variant="subtext"
              delayMs={120}
              className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg"
            >
              Atención integral, científica y personalizada para el cuidado de
              tu salud metabólica y medicina interna.
            </TextAssemble>
          </div>

          {/* Discreet Numeric Indicator + Prev/Next Arrows */}
          {total > PAGE_SIZE && (
            <div className="flex items-center gap-4 self-start md:self-end">
              <span className="text-xs font-semibold tracking-[0.12em] text-[#475569]">
                {rangeStart}–{rangeEnd} de {total}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Ver especialidades anteriores"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5E0D5] bg-white text-[#2D3633] transition-colors duration-200 hover:border-[#2D3633] hover:bg-[#2D3633] hover:text-[#FAF6F0]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Ver siguientes especialidades"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5E0D5] bg-white text-[#2D3633] transition-colors duration-200 hover:border-[#2D3633] hover:bg-[#2D3633] hover:text-[#FAF6F0]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 2A. Desktop Horizontal Expandable Accordion (5 Visible Cards) */}
        <div
          key={`desktop-${pageIndex}`}
          className={`mt-12 hidden h-[430px] gap-3.5 lg:flex ${slideAnimationClass}`}
        >
          {visibleItems.map((item, idx) => {
            const isExpanded = activeIndex === idx;
            const globalNumber = String(startIndex + idx + 1).padStart(2, "0");

            return (
              <article
                key={item.slug}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex h-full cursor-pointer overflow-hidden rounded-2xl border bg-white transition-all duration-500 ease-out ${
                  isExpanded
                    ? "flex-[2.5] border-[#0F52BA]/40 shadow-lg"
                    : "flex-1 border-slate-200/90 shadow-xs hover:border-[#0F52BA]/35"
                }`}
              >
                {/* Photo Pane */}
                <div
                  className={`relative h-full shrink-0 overflow-hidden bg-slate-100 transition-all duration-500 ease-out ${
                    isExpanded ? "w-[44%]" : "w-full"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes={isExpanded ? "28vw" : "18vw"}
                    className={`transition-transform duration-700 ease-out ${
                      isExpanded ? "scale-105" : "group-hover:scale-105"
                    } ${item.imageClassName ?? "object-cover object-center"}`}
                  />

                  {/* Light Bone-White Bottom Label for Contracted State */}
                  <div
                    className={`absolute inset-x-0 bottom-0 border-t border-slate-200/80 bg-[#F6F4EF]/95 px-4 py-4 backdrop-blur-xs transition-opacity duration-300 ${
                      isExpanded
                        ? "pointer-events-none opacity-0"
                        : "opacity-100"
                    }`}
                  >
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#0F52BA]">
                      {globalNumber}
                    </p>
                    <h2 className="mt-1 font-serif text-lg font-semibold leading-snug tracking-normal text-[#0F172A]">
                      {item.name}
                    </h2>
                  </div>
                </div>

                {/* Expanded Right Detail Panel */}
                <div
                  className={`flex h-full flex-col justify-between overflow-hidden bg-white transition-[width,padding] duration-300 ease-out ${
                    isExpanded ? "w-[56%] p-7" : "pointer-events-none w-0 p-0"
                  }`}
                >
                  <div
                    className={`min-w-[200px] transition-opacity duration-[250ms] ${
                      isExpanded ? "opacity-100 delay-75" : "opacity-0"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2D3633]/80">
                        {item.category}
                      </p>
                      <span className="text-xs font-semibold text-slate-400">
                        {globalNumber}
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug tracking-normal text-[#1E2522]">
                      {item.name}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {item.shortDescription}
                    </p>

                    {item.aQuienVaDirigido[0] && (
                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2D3633]">
                          Enfoque principal
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                          {item.aQuienVaDirigido[0]}.
                        </p>
                      </div>
                    )}
                  </div>

                  <div
                    className={`min-w-[200px] border-t border-slate-100 pt-4 transition-opacity duration-[250ms] ${
                      isExpanded ? "opacity-100 delay-75" : "opacity-0"
                    }`}
                  >
                    <Link
                      href={`/especialidades/${item.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D3633] transition-colors hover:text-[#1E2522]"
                    >
                      <span>Ver detalle</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 2B. Mobile & Tablet Tap-to-Expand Accordion */}
        <div
          key={`mobile-${pageIndex}`}
          className={`mt-10 space-y-3.5 lg:hidden ${slideAnimationClass}`}
        >
          {visibleItems.map((item, idx) => {
            const isExpanded = activeIndex === idx;
            const globalNumber = String(startIndex + idx + 1).padStart(2, "0");

            return (
              <article
                key={item.slug}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isExpanded
                    ? "border-[#0F52BA]/40 shadow-md"
                    : "border-slate-200/90 shadow-xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isExpanded}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-xs font-semibold tracking-[0.12em] text-[#0F52BA]">
                      {globalNumber}
                    </span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#059669]">
                        {item.category}
                      </p>
                      <h2 className="mt-0.5 font-serif text-lg font-semibold leading-snug text-[#0F172A]">
                        {item.name}
                      </h2>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#475569] transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.75}
                  />
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-100 bg-[#F8FAFC] px-5 pb-5 pt-4">
                    <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        loading="lazy"
                        sizes="100vw"
                        className={
                          item.imageClassName ?? "object-cover object-center"
                        }
                      />
                    </div>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      {item.shortDescription}
                    </p>
                    <div className="mt-4">
                      <Link
                        href={`/especialidades/${item.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]"
                      >
                        <span>Ver detalle</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* 3. Centered Sober Bottom CTA */}
        <div className="mt-14 border-t border-[#E5E0D5] pt-12 text-center">
          <p className="text-sm text-[#475569]">
            ¿Deseas orientación personalizada sobre tu consulta en{" "}
            {DOCTOR_DATA.clinic.name}?
          </p>
          <div className="mt-5">
            <a
              href={DOCTOR_DATA.clinic.whatsappDefaultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2D3633] px-8 py-3.5 text-sm font-semibold text-[#FAF6F0] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E2522] hover:shadow-md"
            >
              <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
              <span>Agendar cita por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
