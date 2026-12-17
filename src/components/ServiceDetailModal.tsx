"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileText,
  Info,
  MapPin,
  X,
} from "lucide-react";
import { DOCTOR_DATA } from "@/config/doctorData";

export interface ServiceModalMetric {
  label: string;
  value: string;
}

export interface ServiceModalData {
  title: string;
  subtitle: string;
  subtitleType?: "location" | "document";
  description: string;
  image: string;
  imageClassName?: string;
  metrics: [ServiceModalMetric, ServiceModalMetric, ServiceModalMetric];
  detailsToggleLabel?: string;
  includesTitle?: string;
  includes?: string[];
  whenTitle?: string;
  whenToAttend?: string[];
  clinicalNote?: string;
  footerEyebrow?: string;
  footerTitle: string;
  actionHref: string;
  actionLabel?: string;
  actionIcon?: "arrow-right" | "arrow-down";
  actionDownload?: boolean;
  detailPageHref?: string;
}

interface ServiceDetailModalProps {
  data: ServiceModalData | null;
  onClose: () => void;
}

function ModalCardContent({
  data,
  onClose,
}: {
  data: ServiceModalData;
  onClose: () => void;
}) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const hasExtraDetails = Boolean(
    (data.includes && data.includes.length > 0) ||
      (data.whenToAttend && data.whenToAttend.length > 0) ||
      data.clinicalNote
  );

  const isDownload = Boolean(data.actionDownload);
  const actionLabel = data.actionLabel ?? "Agendar";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      onClick={(e) => e.stopPropagation()}
      className="relative flex max-h-[90vh] w-full max-w-[440px] flex-col overflow-hidden rounded-3xl bg-[#FAF6F0] shadow-2xl sm:max-w-[470px]"
    >
      {/* 1. Cabecera Visual (Imagen full-bleed sin márgenes + cerrar discreto) */}
      <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#F2EDE4] sm:h-60">
        <Image
          src={data.image}
          alt={data.title}
          fill
          sizes="(max-width: 640px) 100vw, 470px"
          className={data.imageClassName ?? "object-cover object-center"}
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF6F0]/90 text-[#2D3633] shadow-md backdrop-blur-xs transition-colors duration-200 hover:bg-white"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>

      {/* 2. Cuerpo Informativo */}
      <div className="flex-1 overflow-y-auto px-6 pb-5 pt-6 sm:px-7">
        <h3
          id="service-modal-title"
          className="font-serif text-2xl font-semibold leading-snug tracking-normal text-[#1E2522]"
        >
          {data.title}
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#475569]">
          {data.subtitleType === "document" ? (
            <FileText
              className="h-3.5 w-3.5 shrink-0 text-[#2D3633]"
              strokeWidth={1.75}
            />
          ) : (
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[#2D3633]"
              strokeWidth={1.75}
            />
          )}
          <span>{data.subtitle}</span>
        </p>

        {/* Descripción concisa */}
        <div className="mt-4">
          <p className="text-xs font-semibold text-[#1E2522]">Descripción</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
            {data.description}
          </p>
        </div>

        {/* Fila de 3 datos clave */}
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#E5E0D5] pt-4">
          {data.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-[11px] font-medium text-[#475569]">
                {metric.label}
              </p>
              <p className="mt-1 text-sm font-bold text-[#2D3633]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Acordeón discreto para detalles completos */}
        {hasExtraDetails && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setIsDetailsOpen((prev) => !prev)}
              aria-expanded={isDetailsOpen}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#E5E0D5] bg-[#F2EDE4]/70 px-4 py-2.5 text-left text-xs font-semibold text-[#1E2522] transition-colors duration-200 hover:bg-[#F2EDE4]"
            >
              <span>
                {data.detailsToggleLabel ??
                  "¿Qué incluye la consulta y cuándo acudir?"}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#475569] transition-transform duration-200 ${
                  isDetailsOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>

            {isDetailsOpen && (
              <div className="mt-3 space-y-4 rounded-xl border border-[#E5E0D5] bg-white p-4">
                {data.includes && data.includes.length > 0 && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1E2522]">
                      {data.includesTitle ?? "¿Qué incluye la consulta?"}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {data.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#475569]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2D3633]"
                            strokeWidth={1.75}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {data.whenToAttend && data.whenToAttend.length > 0 && (
                  <div className="border-t border-[#E5E0D5] pt-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1E2522]">
                      {data.whenTitle ?? "¿Cuándo acudir?"}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {data.whenToAttend.map((reason) => (
                        <li
                          key={reason}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#475569]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2D3633]"
                          />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {data.clinicalNote && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-[#E5E0D5] bg-[#FAF6F0] p-3 text-xs leading-relaxed text-[#1E2522]">
                    <Info
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2D3633]"
                      strokeWidth={1.75}
                    />
                    <p>{data.clinicalNote}</p>
                  </div>
                )}

                {data.detailPageHref && (
                  <div className="border-t border-[#E5E0D5] pt-3">
                    <Link
                      href={data.detailPageHref}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D3633] transition-colors hover:text-[#1E2522]"
                    >
                      <span>Ver ficha clínica completa</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Pie de la Tarjeta (Footer de acción) */}
      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#E5E0D5] bg-[#F2EDE4] px-6 py-4 sm:px-7">
        <div>
          <p className="text-[11px] font-medium text-[#475569]">
            {data.footerEyebrow ?? DOCTOR_DATA.clinic.name}
          </p>
          <p className="mt-0.5 font-serif text-base font-semibold text-[#1E2522]">
            {data.footerTitle}
          </p>
        </div>

        <a
          href={data.actionHref}
          download={isDownload || undefined}
          target={isDownload ? undefined : "_blank"}
          rel={isDownload ? undefined : "noopener noreferrer"}
          aria-label={`${actionLabel}: ${data.title}`}
          className="group inline-flex items-center gap-2.5"
        >
          <span className="text-xs font-semibold text-[#2D3633] transition-colors group-hover:text-[#1E2522]">
            {actionLabel}
          </span>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2D3633] text-[#FAF6F0] shadow-md transition-all duration-200 group-hover:scale-105 group-hover:bg-[#1E2522]">
            {data.actionIcon === "arrow-down" ? (
              <ArrowDown className="h-5 w-5" strokeWidth={1.85} />
            ) : (
              <ArrowRight className="h-5 w-5" strokeWidth={1.85} />
            )}
          </span>
        </a>
      </div>
    </motion.div>
  );
}

export function ServiceDetailModal({ data, onClose }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!data) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [data, onClose]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <ModalCardContent key={data.title} data={data} onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
