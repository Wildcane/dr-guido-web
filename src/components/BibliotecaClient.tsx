"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, Eye, FileText, Info } from "lucide-react";
import { buildWhatsAppUrl, DOCTOR_DATA } from "@/config/doctorData";
import {
  BIBLIOTECA_CATEGORIES,
  BIBLIOTECA_RECURSOS,
  type LibraryResource,
  type ResourceAudience,
  type ResourceCategory,
} from "@/data/biblioteca";
import {
  ServiceDetailModal,
  type ServiceModalData,
} from "@/components/ServiceDetailModal";
import { TextAssemble } from "@/components/TextAssemble";

type AudienceFilter = "todos" | ResourceAudience;
type CategoryFilter = "todas" | ResourceCategory;

const AUDIENCE_TABS: { id: AudienceFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "pacientes", label: "Para Pacientes" },
  { id: "profesionales", label: "Para Profesionales" },
];

export function BibliotecaClient() {
  const [audience, setAudience] = useState<AudienceFilter>("todos");
  const [category, setCategory] = useState<CategoryFilter>("todas");
  const [previewResource, setPreviewResource] =
    useState<LibraryResource | null>(null);

  const filteredResources = BIBLIOTECA_RECURSOS.filter((item) => {
    const matchAudience = audience === "todos" || item.audience === audience;
    const matchCategory = category === "todas" || item.category === category;
    return matchAudience && matchCategory;
  });

  const previewModalData: ServiceModalData | null = previewResource
    ? {
        title: previewResource.title,
        subtitle: previewResource.category,
        subtitleType: "document",
        description: previewResource.description,
        image: previewResource.imagen,
        metrics: [
          { label: "Formato", value: previewResource.format },
          { label: "Extensión", value: previewResource.pages },
          {
            label: "Dirigido a",
            value:
              previewResource.audience === "pacientes"
                ? "Pacientes"
                : "Profesionales",
          },
        ],
        detailsToggleLabel: "Ver contenido incluido en esta guía",
        includesTitle: `Temas incluidos (${previewResource.pages})`,
        includes: previewResource.summaryPoints,
        clinicalNote: previewResource.isPlaceholder
          ? `Archivo PDF preparado en public${previewResource.pdfUrl}. Puedes solicitarlo directamente en consulta o por WhatsApp mientras se publica la edición final.`
          : DOCTOR_DATA.legalDisclaimer,
        footerEyebrow: previewResource.isPlaceholder
          ? "Recurso Clínico Gratuito"
          : "Descarga Directa",
        footerTitle: previewResource.isPlaceholder
          ? "Solicitar en Consulta"
          : "Guía en PDF",
        actionHref: previewResource.isPlaceholder
          ? buildWhatsAppUrl(
              `Hola, me gustaría solicitar la guía "${previewResource.title}" del Dr. Juan Pablo Guido.`
            )
          : previewResource.pdfUrl,
        actionLabel: previewResource.isPlaceholder ? "Solicitar" : "Descargar",
        actionIcon: previewResource.isPlaceholder
          ? "arrow-right"
          : "arrow-down",
        actionDownload: !previewResource.isPlaceholder,
      }
    : null;

  return (
    <div className="bg-[#FAF6F0] text-[#1E2522]">
      {/* 1. Hero Editorial con Imagen de Biblioteca Médica y Título Encima */}
      <header className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E5E0D5] bg-[#FAF6F0] md:min-h-[460px]">
        <Image
          src="/images/biblioteca-hero.jpg"
          alt="Biblioteca médica digital, libros clínicos y escritorio de estudio médico"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Velo cálido sutil acorde a la paleta oficial para máximo contraste */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0]/94 via-[#FAF6F0]/84 to-[#FAF6F0]/52 md:via-[#FAF6F0]/78 md:to-[#FAF6F0]/35"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-14 sm:px-10 md:py-20 lg:px-12">
          <div className="max-w-2xl">
            <TextAssemble
              as="p"
              variant="slide"
              className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#2D3633]/80"
            >
              BIBLIOTECA MÉDICA DIGITAL
            </TextAssemble>

            <TextAssemble
              as="h1"
              variant="headline"
              text="Recursos Descargables, Planes Nutricionales y Guías Clínicas"
              className="mt-3 font-serif text-3xl font-semibold leading-[1.14] tracking-normal text-[#1E2522] sm:text-4xl lg:text-[2.85rem]"
            />

            <TextAssemble
              as="p"
              variant="subtext"
              delayMs={140}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#2D3633]/85 sm:text-base"
            >
              Material educativo en formato PDF organizado para pacientes y
              profesionales de la salud, elaborado bajo criterio clínico por el{" "}
              {DOCTOR_DATA.fullName}.
            </TextAssemble>

            <TextAssemble
              as="p"
              variant="slide"
              delayMs={200}
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#2D3633]"
            >
              <FileText
                className="h-4 w-4 text-[#2D3633]"
                strokeWidth={1.75}
              />
              <span>
                {BIBLIOTECA_RECURSOS.length} Documentos Disponibles · Recursos
                Gratuitos
              </span>
            </TextAssemble>
          </div>
        </div>
      </header>

      {/* Contenedor Editorial Principal (Filtros y Zigzag Intactos) */}
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
        {/* 2. Barra de Filtros Limpia */}
        <section className="pb-20 pt-8 sm:pt-10">
          {/* Pestañas planas de audiencia */}
          <div
            role="tablist"
            aria-label="Filtrar recursos por audiencia"
            className="flex flex-wrap items-center gap-6 border-b border-[#E5E0D5]"
          >
            {AUDIENCE_TABS.map((tab) => {
              const isActive = audience === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setAudience(tab.id)}
                  className={`cursor-pointer border-b-2 pb-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-[#2D3633] text-[#2D3633]"
                      : "border-transparent text-[#475569] hover:text-[#1E2522]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Filtros de categoría limpios */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCategory("todas")}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                category === "todas"
                  ? "border-[#2D3633] bg-[#2D3633] text-[#FAF6F0]"
                  : "border-[#E5E0D5] bg-white text-[#475569] hover:border-[#2D3633]/40 hover:text-[#1E2522]"
              }`}
            >
              Todos
            </button>
            {BIBLIOTECA_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? "border-[#2D3633] bg-[#2D3633] text-[#FAF6F0]"
                    : "border-[#E5E0D5] bg-white text-[#475569] hover:border-[#2D3633]/40 hover:text-[#1E2522]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 3. Listado en Zigzag con Columna Central */}
          {filteredResources.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-[#E5E0D5] bg-white p-10 text-center">
              <p className="font-serif text-xl font-semibold text-[#1E2522]">
                No hay documentos en esta combinación de filtros.
              </p>
              <button
                type="button"
                onClick={() => {
                  setAudience("todos");
                  setCategory("todas");
                }}
                className="mt-4 cursor-pointer text-sm font-semibold text-[#2D3633] underline underline-offset-4 hover:text-[#1E2522]"
              >
                Ver todos los recursos
              </button>
            </div>
          ) : (
            <div className="relative mx-auto mt-12 max-w-5xl pb-6 pt-4">
              {/* Columna Vertebral Central (Desktop Only) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-24 -translate-x-1/2 bg-[#F2EDE4] md:block lg:w-28"
              />

              {/* Filas Alternadas */}
              <div className="relative z-10 space-y-12 md:space-y-16">
                {filteredResources.map((item, index) => {
                  const isImageLeft = index % 2 === 0;
                  const audienceLabel =
                    item.audience === "pacientes"
                      ? "PARA PACIENTES"
                      : "PARA PROFESIONALES";

                  return (
                    <article
                      key={item.id}
                      className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-0"
                    >
                      {/* Imagen Circular */}
                      <div
                        className={`flex justify-center ${
                          isImageLeft
                            ? "md:col-span-5 md:justify-end md:pr-8 lg:pr-10"
                            : "md:order-2 md:col-span-5 md:justify-start md:pl-8 lg:pl-10"
                        }`}
                      >
                        <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-[#FAF6F0] bg-[#F2EDE4] shadow-md sm:h-48 sm:w-48 lg:h-52 lg:w-52">
                          <Image
                            src={item.imagen}
                            alt={item.imagenAlt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 768px) 192px, 208px"
                            className="object-cover object-center"
                          />
                        </div>
                      </div>

                      {/* Bloque Horizontal con Extremo Redondeado */}
                      <div
                        className={
                          isImageLeft
                            ? "md:col-span-7 md:-ml-4"
                            : "md:order-1 md:col-span-7 md:-mr-4"
                        }
                      >
                        <div
                          className={`rounded-2xl bg-[#2D3633] px-7 py-7 text-[#FAF6F0] shadow-md transition-transform duration-300 hover:-translate-y-0.5 sm:px-9 sm:py-8 ${
                            isImageLeft
                              ? "md:rounded-l-full md:rounded-r-2xl md:pl-14 md:pr-9"
                              : "md:rounded-l-2xl md:rounded-r-full md:pl-9 md:pr-14"
                          }`}
                        >
                          <TextAssemble
                            as="p"
                            variant="slide"
                            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F2EDE4]/80 sm:text-[11px]"
                          >
                            {audienceLabel} · {item.category.toUpperCase()} ·{" "}
                            {item.format} ({item.pages.toUpperCase()})
                          </TextAssemble>

                          <TextAssemble
                            as="h2"
                            variant="subtext"
                            delayMs={50}
                            className="mt-2 font-serif text-xl font-semibold leading-snug tracking-normal text-white sm:text-2xl"
                          >
                            {item.title}
                          </TextAssemble>

                          <TextAssemble
                            as="p"
                            variant="subtext"
                            delayMs={90}
                            className="mt-2.5 text-sm leading-relaxed text-[#FAF6F0]/85"
                          >
                            {item.description}
                          </TextAssemble>

                          <div className="mt-5 flex flex-wrap items-center gap-4 pt-1">
                            {item.isPlaceholder ? (
                              <button
                                type="button"
                                onClick={() => setPreviewResource(item)}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#FAF6F0] px-5 py-2 text-xs font-semibold text-[#1E2522] transition-colors hover:bg-white"
                              >
                                <span>Descargar Guía (PDF)</span>
                                <ArrowDown
                                  className="h-3.5 w-3.5"
                                  strokeWidth={1.75}
                                />
                              </button>
                            ) : (
                              <a
                                href={item.pdfUrl}
                                download
                                className="inline-flex items-center gap-2 rounded-md bg-[#FAF6F0] px-5 py-2 text-xs font-semibold text-[#1E2522] transition-colors hover:bg-white"
                              >
                                <span>Descargar Guía (PDF)</span>
                                <ArrowDown
                                  className="h-3.5 w-3.5"
                                  strokeWidth={1.75}
                                />
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => setPreviewResource(item)}
                              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#F2EDE4]/85 transition-colors hover:text-white"
                            >
                              <Eye
                                className="h-3.5 w-3.5"
                                strokeWidth={1.75}
                              />
                              <span>Previsualizar</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* Nota Médica Discreta */}
          <div className="mt-16 flex items-start gap-3.5 border-t border-[#E5E0D5] pt-8 text-xs leading-relaxed text-[#475569] sm:text-sm">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#2D3633]"
              strokeWidth={1.75}
            />
            <p>{DOCTOR_DATA.legalDisclaimer}</p>
          </div>
        </section>
      </div>

      {/* Modal de Previsualización Unificado (Formato Tarjeta Visual via Portal) */}
      <ServiceDetailModal
        data={previewModalData}
        onClose={() => setPreviewResource(null)}
      />
    </div>
  );
}
