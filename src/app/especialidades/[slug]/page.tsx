import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SpecialtyEditorialActions } from "@/components/SpecialtyEditorialActions";
import { TextAssemble } from "@/components/TextAssemble";
import { buildWhatsAppUrl, DOCTOR_DATA } from "@/config/doctorData";
import { ESPECIALIDADES, getSpecialtyBySlug } from "@/data/especialidades";

interface SpecialtyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ESPECIALIDADES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: SpecialtyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);
  if (!specialty) {
    return { title: "Especialidad no encontrada | Dr. Juan Pablo Guido" };
  }
  return {
    title: `${specialty.name} | ${DOCTOR_DATA.fullName} — ${DOCTOR_DATA.clinic.name}`,
    description: specialty.shortDescription,
  };
}

export default async function SpecialtyDetailPage({
  params,
}: SpecialtyDetailPageProps) {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);

  if (!specialty) {
    notFound();
  }

  const whatsappHref = buildWhatsAppUrl(specialty.whatsappMessage);
  const relatedSpecialties = ESPECIALIDADES.filter(
    (item) => item.slug !== specialty.slug
  ).slice(0, 3);

  // Complementary documentary photo (never duplicates the top banner image)
  const documentaryPhoto =
    specialty.image === "/images/dr-guido-consulta.jpg"
      ? {
          src: "/images/clinica-mendell.jpg",
          className: "object-cover object-center",
          alt: `Instalaciones de ${DOCTOR_DATA.clinic.name} en Managua`,
        }
      : {
          src: "/images/dr-guido-consulta.jpg",
          className: "object-cover object-[50%_20%]",
          alt: `Consulta clínica especializada en ${specialty.name} con el ${DOCTOR_DATA.fullName}`,
        };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] text-[#1E2522]">
      <Navbar />

      <main className="flex-1 pt-[72px] sm:pt-[76px]">
        {/* 1. Banner Panorámico Superior (Full-Bleed) */}
        <div className="relative h-[340px] w-full overflow-hidden bg-[#F2EDE4] md:h-[460px]">
          <Image
            src={specialty.image}
            alt={specialty.name}
            fill
            priority
            sizes="100vw"
            className={specialty.imageClassName ?? "object-cover object-center"}
          />
        </div>

        {/* Contenedor Editorial Principal */}
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">
          {/* Bloque Rectangular Asimétrico Superpuesto en Esquina Inferior Izquierda */}
          <header className="relative z-10 bg-[#FAF6F0] pt-8 lg:-mt-28 lg:w-[66%] lg:pr-10 lg:pt-9">
            <TextAssemble
              as="h1"
              variant="headline"
              text={specialty.name}
              className="font-serif text-3xl font-medium uppercase leading-[1.12] tracking-[0.04em] text-[#1E2522] sm:text-4xl lg:text-[2.65rem]"
            />

            <TextAssemble
              as="p"
              variant="subtext"
              delayMs={100}
              className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base"
            >
              {specialty.shortDescription}
            </TextAssemble>

            {/* Fila Compacta: Ubicación + Botón Directo Agendar Cita */}
            <div className="mt-6 flex flex-col gap-4 border-b border-[#E5E0D5] pb-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#475569] sm:text-sm">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#2D3633]"
                  strokeWidth={1.75}
                />
                <span>{DOCTOR_DATA.clinic.name} · Managua</span>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm bg-[#2D3633] px-7 py-2.5 text-sm font-semibold text-[#FAF6F0] transition-colors duration-200 hover:bg-[#1E2522]"
              >
                Agendar Cita
              </a>
            </div>
          </header>

          {/* 2. Cuerpo Principal en 2 Columnas Asimétricas (~68% / ~32%) */}
          <div className="mt-10 grid grid-cols-1 gap-14 pb-20 lg:grid-cols-12 lg:gap-14">
            {/* Columna Izquierda: Contenido Editorial (~68%) */}
            <article className="lg:col-span-8">
              {/* Barra lateral mínima de acciones + En qué consiste */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-3 lg:pt-1">
                  <SpecialtyEditorialActions title={specialty.name} />
                </div>

                <div className="lg:col-span-9">
                  <TextAssemble
                    as="h2"
                    variant="headline"
                    text="En qué consiste"
                    className="font-serif text-2xl font-semibold tracking-normal text-[#1E2522]"
                  />
                  <TextAssemble
                    variant="subtext"
                    delayMs={90}
                    className="mt-4 space-y-4 text-[15px] leading-[1.8] text-[#475569] sm:text-base"
                  >
                    {specialty.enQueConsiste.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </TextAssemble>
                </div>
              </div>

              {/* Fotografía Documental Horizontal Intercalada */}
              <figure className="mt-12">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200">
                  <Image
                    src={documentaryPhoto.src}
                    alt={documentaryPhoto.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className={documentaryPhoto.className}
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#475569]">
                  Consulta y evaluación especializada en{" "}
                  {specialty.name.toLowerCase()} — {DOCTOR_DATA.clinic.name},
                  Managua.
                </figcaption>
              </figure>

              {/* A quién va dirigido y Síntomas de alerta (Alineados al eje editorial) */}
              <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
                <div className="space-y-11 lg:col-span-9 lg:col-start-4">
                  {/* A quién va dirigido */}
                  <section>
                    <TextAssemble
                      as="h2"
                      variant="headline"
                      text="A quién va dirigido"
                      className="font-serif text-2xl font-semibold tracking-normal text-[#1E2522]"
                    />
                    <TextAssemble variant="subtext" delayMs={80}>
                      <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#475569] sm:text-base">
                        {specialty.aQuienVaDirigido.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2D3633]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </TextAssemble>
                  </section>

                  {/* Síntomas de alerta */}
                  <section className="border-t border-[#E5E0D5] pt-9">
                    <TextAssemble
                      as="h2"
                      variant="headline"
                      text="Síntomas de alerta"
                      className="font-serif text-2xl font-semibold tracking-normal text-[#1E2522]"
                    />
                    <TextAssemble variant="subtext" delayMs={80}>
                      <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#475569] sm:text-base">
                        {specialty.sintomasAlerta.map((symptom) => (
                          <li key={symptom} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2D3633]"
                            />
                            <span>{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </TextAssemble>
                  </section>

                  {/* Nota clínica editorial */}
                  <div className="border-l-2 border-[#2D3633] py-1 pl-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2D3633]">
                      Recomendación para tu consulta
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {specialty.recomendacionConsulta}
                    </p>
                  </div>

                  {/* Enlace de retorno */}
                  <div className="border-t border-[#E5E0D5] pt-7">
                    <Link
                      href="/especialidades"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#2D3633]"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                      <span>Volver a Especialidades Clínicas</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* Columna Derecha: Sidebar Otras Especialidades (~32%) */}
            <aside className="border-t border-[#E5E0D5] pt-10 lg:col-span-4 lg:border-t-0 lg:pt-0">
              <TextAssemble
                as="p"
                variant="slide"
                className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1E2522]"
              >
                OTRAS ESPECIALIDADES
              </TextAssemble>

              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3 lg:grid-cols-1">
                {relatedSpecialties.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/especialidades/${rel.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
                      <Image
                        src={rel.image}
                        alt={rel.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 28vw"
                        className={`transition-transform duration-500 ease-out group-hover:scale-105 ${
                          rel.imageClassName ?? "object-cover object-center"
                        }`}
                      />
                    </div>
                    <h3 className="mt-3 font-serif text-base font-semibold uppercase tracking-[0.04em] text-[#1E2522] transition-colors group-hover:text-[#2D3633]">
                      {rel.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                      {rel.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
