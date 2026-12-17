"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  Stethoscope,
  X,
} from "lucide-react";
import { DOCTOR_DATA } from "@/config/doctorData";
import {
  SOBRE_MI_DATA,
  type CertificationIconKey,
  type CertificationItem,
  type CongressItem,
} from "@/data/sobreMi";
import { TextAssemble } from "@/components/TextAssemble";

const CERT_ICONS: Record<CertificationIconKey, typeof Award> = {
  graduationCap: GraduationCap,
  award: Award,
  badgeCheck: BadgeCheck,
  stethoscope: Stethoscope,
};

type ActiveModal =
  | { kind: "cert"; item: CertificationItem }
  | { kind: "congress"; item: CongressItem }
  | null;

export function SobreMiClient() {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveModal(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeModal]);

  return (
    <div className="bg-[#F6F4EF] text-[#0F172A]">
      {/* 1. Hero / Editorial Introduction */}
      <section className="mx-auto w-full max-w-5xl px-6 pb-16 pt-12 sm:px-10 sm:pb-20 sm:pt-16">
        <div className="text-center">
          <TextAssemble
            as="p"
            variant="slide"
            className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#059669]"
          >
            {SOBRE_MI_DATA.hero.kicker}
          </TextAssemble>
          <TextAssemble
            as="h1"
            variant="headline"
            text={SOBRE_MI_DATA.hero.title}
            className="mt-2.5 font-serif text-4xl font-semibold tracking-normal text-[#0F172A] sm:text-5xl"
          />
          <TextAssemble
            as="p"
            variant="subtext"
            delayMs={110}
            className="mt-2.5 text-sm font-medium text-[#475569] sm:text-base"
          >
            {SOBRE_MI_DATA.hero.subtitle}
          </TextAssemble>
        </div>

        {/* 2-Column Editorial Bio Block */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          {/* Portrait */}
          <div className="md:col-span-6">
            <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
              <Image
                src={SOBRE_MI_DATA.hero.portrait}
                alt={SOBRE_MI_DATA.hero.portraitAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>

          {/* Intro Copy & Philosophy Quote */}
          <div className="space-y-6 md:col-span-6">
            <TextAssemble
              as="p"
              variant="subtext"
              className="text-base leading-relaxed text-[#475569] sm:text-[17px]"
            >
              {SOBRE_MI_DATA.hero.bioIntro}
            </TextAssemble>

            <TextAssemble
              as="blockquote"
              variant="slide"
              delayMs={120}
              className="rounded-r-xl border-l-4 border-[#059669] bg-[#ECEAE3]/70 p-5"
            >
              <p className="font-serif text-xl font-medium italic leading-relaxed tracking-normal text-[#0F172A] sm:text-2xl">
                {SOBRE_MI_DATA.hero.quote}
              </p>
            </TextAssemble>
          </div>
        </div>
      </section>

      {/* 2. Trayectoria y Línea de Tiempo */}
      <section className="mx-auto w-full max-w-5xl border-t border-[#E5E0D5] px-6 py-16 sm:px-10 sm:py-20">
        <TextAssemble
          as="h2"
          variant="headline"
          text={SOBRE_MI_DATA.timelineHeading}
          className="text-center font-serif text-3xl font-semibold tracking-normal text-[#0F172A] sm:text-4xl"
        />

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Fine Vertical Clinical Blue Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-px bg-[#0F52BA]/30 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 sm:space-y-14">
            {SOBRE_MI_DATA.timeline.map((milestone) => (
              <div
                key={milestone.id}
                className="relative grid grid-cols-1 items-center gap-6 pl-10 md:grid-cols-2 md:gap-12 md:pl-0"
              >
                {/* Clinical Blue Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-[11px] top-6 h-2.5 w-2.5 rounded-full bg-[#0F52BA] ring-4 ring-[#F6F4EF] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                />

                {/* Left Side: Subtle Arrow Marker + Documentary Photo */}
                <div className="flex items-center gap-3 md:justify-end md:pr-4">
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-4 w-4 shrink-0 text-[#0F52BA]/55 md:block"
                    strokeWidth={1.5}
                  />
                  <div className="relative aspect-[16/10] w-full max-w-[300px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <Image
                      src={milestone.image}
                      alt={milestone.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 300px"
                      className={
                        milestone.imageClassName ?? "object-cover object-center"
                      }
                    />
                  </div>
                </div>

                {/* Right Side: Year, Stage, Title & Summary */}
                <div className="md:pl-4">
                  <TextAssemble
                    as="p"
                    variant="slide"
                    className="text-xs font-semibold tracking-[0.06em] text-[#0F52BA]"
                  >
                    {milestone.period} &nbsp;|&nbsp; {milestone.stage}
                  </TextAssemble>
                  <TextAssemble
                    as="h3"
                    variant="subtext"
                    delayMs={60}
                    className="mt-1.5 font-serif text-xl font-semibold leading-snug tracking-normal text-[#0F172A] sm:text-2xl"
                  >
                    {milestone.title}
                  </TextAssemble>
                  <TextAssemble
                    as="p"
                    variant="subtext"
                    delayMs={110}
                    className="mt-2 text-sm leading-relaxed text-[#475569]"
                  >
                    {milestone.description}
                  </TextAssemble>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Títulos y Certificaciones (4 Clean Bordered Cards) */}
      <section className="mx-auto w-full max-w-5xl border-t border-[#E5E0D5] px-6 py-16 sm:px-10 sm:py-20">
        <TextAssemble
          as="h2"
          variant="headline"
          text={SOBRE_MI_DATA.certificationsHeading}
          className="text-center font-serif text-3xl font-semibold tracking-normal text-[#0F172A] sm:text-4xl"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOBRE_MI_DATA.certifications.map((cert) => {
            const Icon = CERT_ICONS[cert.icon];
            return (
              <article
                key={cert.id}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0F52BA]/40 hover:shadow-md"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F6FC] text-[#0F52BA]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold leading-snug text-[#0F172A]">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal({ kind: "cert", item: cert })}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0F52BA] transition-colors hover:text-[#0B3F91]"
                  >
                    <span>Ver credencial</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Congresos, Docencia y Educación (3-Column Photo Grid) */}
      <section className="mx-auto w-full max-w-5xl border-t border-[#E5E0D5] px-6 pb-20 pt-16 sm:px-10 sm:pb-24 sm:pt-20">
        <div className="text-center">
          <TextAssemble
            as="p"
            variant="slide"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#059669]"
          >
            {SOBRE_MI_DATA.congressKicker}
          </TextAssemble>
          <TextAssemble
            as="h2"
            variant="headline"
            text={SOBRE_MI_DATA.congressHeading}
            className="mt-2 font-serif text-3xl font-semibold tracking-normal text-[#0F172A] sm:text-4xl"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SOBRE_MI_DATA.congresses.map((item) => (
            <article
              key={item.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <h3 className="text-sm font-semibold leading-snug text-[#0F172A] sm:text-[15px]">
                  {item.title}
                </h3>

                <div className="mt-5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveModal({ kind: "congress", item })
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F52BA] hover:bg-[#0F52BA] hover:text-white"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Clean Clinical Detail Modal for Credentials & Congress Items */}
      {activeModal && (
        <div
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#059669]">
                  {activeModal.kind === "cert"
                    ? "CREDENCIAL ACADÉMICA"
                    : `${activeModal.item.year} • ${activeModal.item.location}`}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#0F172A]">
                  {activeModal.item.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Cerrar ventana"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-[#475569]">
              {activeModal.kind === "cert" ? (
                <>
                  <p className="font-semibold text-[#0F172A]">
                    {activeModal.item.institution}
                  </p>
                  <p>{activeModal.item.summary}</p>
                  <p className="rounded-xl border border-[#E5E0D5] bg-[#F6F4EF] px-4 py-3 text-xs font-medium text-[#0F172A]">
                    {activeModal.item.reference}
                  </p>
                </>
              ) : (
                <>
                  <p>{activeModal.item.summary}</p>
                  <ul className="space-y-2 pt-1">
                    {activeModal.item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F52BA]"
                          strokeWidth={1.75}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-6 py-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="cursor-pointer rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#475569] transition-colors hover:bg-slate-50 hover:text-[#0F172A]"
              >
                Cerrar
              </button>
              <a
                href={DOCTOR_DATA.clinic.whatsappDefaultHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#047857]"
              >
                <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
                <span>Agendar Consulta</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
