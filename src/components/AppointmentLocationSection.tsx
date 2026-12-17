"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { buildWhatsAppUrl, DOCTOR_DATA } from "@/config/doctorData";
import { MEDICAL_SERVICES } from "@/data/services";
import {
  AccentLineReveal,
  MaskedNumberReveal,
  MotionReveal,
} from "@/components/MotionReveal";
import { TextAssemble } from "@/components/TextAssemble";

interface AppointmentLocationSectionProps {
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
}

export function AppointmentLocationSection({
  selectedServiceId,
  onServiceChange,
}: AppointmentLocationSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [reason, setReason] = useState("");
  const [submittedServiceId, setSubmittedServiceId] = useState<string | null>(
    null
  );
  const [whatsappConfirmUrl, setWhatsappConfirmUrl] = useState("");

  const submitted = submittedServiceId === selectedServiceId;

  const selectedServiceObj =
    MEDICAL_SERVICES.find((s) => s.id === selectedServiceId) ??
    MEDICAL_SERVICES[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formattedDate = preferredDate || "Por coordinar";
    const formattedReason = reason.trim() || "Consulta general / evaluación";

    const message = [
      `Hola, me gustaría solicitar una cita con el ${DOCTOR_DATA.fullName} en ${DOCTOR_DATA.clinic.name}.`,
      `Nombre: ${fullName.trim()}`,
      `Teléfono / WhatsApp: ${phone.trim()}`,
      `Servicio de interés: ${selectedServiceObj.title}`,
      `Fecha preferida: ${formattedDate}`,
      `Motivo breve: ${formattedReason}`,
    ].join("\n");

    setWhatsappConfirmUrl(buildWhatsAppUrl(message));
    setSubmittedServiceId(selectedServiceId);
  };

  return (
    <section
      id="citas"
      className="relative isolate border-t border-slate-200/80 bg-[#F1F5F9] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <TextAssemble
            as="p"
            variant="slide"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F52BA]"
          >
            CITAS Y UBICACIÓN
          </TextAssemble>
          <div className="mt-2.5">
            <AccentLineReveal className="h-[3px] w-14 bg-[#0F52BA]" />
          </div>
          <TextAssemble
            as="h2"
            variant="headline"
            text="Agenda tu consulta médica"
            className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#0B192C] sm:text-4xl"
          />
          <TextAssemble
            as="p"
            variant="subtext"
            delayMs={100}
            className="mt-3 text-base leading-relaxed text-[#475569]"
          >
            Completa tu solicitud en línea o comunícate directamente por
            WhatsApp para coordinar tu horario en {DOCTOR_DATA.clinic.name}.
          </TextAssemble>
        </div>

        {/* 2-Column Layout: Elevated Appointment Form + Clinic Info & Map */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Elevated Direct Appointment Form */}
          <MotionReveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 lg:col-span-6">
            <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#0F172A]">
              Solicitud de Cita Directa
            </h3>
            <p className="mt-1 text-sm text-[#475569]">
              Te confirmaremos disponibilidad de horario a la brevedad posible.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#059669]"
                    strokeWidth={1.75}
                  />
                  <div>
                    <h4 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#0F172A]">
                      Solicitud preparada correctamente
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      Gracias,{" "}
                      <span className="font-semibold text-[#0F172A]">
                        {fullName}
                      </span>
                      . Hemos preparado los datos de tu cita para{" "}
                      <span className="font-semibold text-[#0F172A]">
                        {selectedServiceObj.title}
                      </span>
                      . Envía ahora tu solicitud por WhatsApp para recibir
                      confirmación inmediata de horario.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappConfirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#047857]"
                  >
                    <Send className="h-4 w-4" strokeWidth={1.75} />
                    <span>Enviar solicitud por WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedServiceId(null)}
                    className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#475569] transition-colors hover:bg-slate-50 hover:text-[#0F172A]"
                  >
                    Editar datos
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="patient-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. María Elena López"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0F52BA] focus:outline-none focus:ring-2 focus:ring-[#0F52BA]/15"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Teléfono / WhatsApp
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej. +505 8888-0000"
                      className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0F52BA] focus:outline-none focus:ring-2 focus:ring-[#0F52BA]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Fecha preferida
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        id="preferred-date"
                        name="preferredDate"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] transition-colors focus:border-[#0F52BA] focus:outline-none focus:ring-2 focus:ring-[#0F52BA]/15"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service-select"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Servicio de interés
                  </label>
                  <select
                    id="service-select"
                    name="service"
                    value={selectedServiceId}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] transition-colors focus:border-[#0F52BA] focus:outline-none focus:ring-2 focus:ring-[#0F52BA]/15"
                  >
                    {MEDICAL_SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="visit-reason"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Motivo breve de consulta
                  </label>
                  <textarea
                    id="visit-reason"
                    name="reason"
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Indica brevemente tu motivo de consulta, control o exámenes que deseas revisar."
                    className="mt-1.5 block w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0F52BA] focus:outline-none focus:ring-2 focus:ring-[#0F52BA]/15"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F52BA] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B3F91] hover:shadow-md"
                  >
                    <Calendar className="h-4 w-4" strokeWidth={1.75} />
                    <span>Confirmar Solicitud de Cita</span>
                  </button>

                  <a
                    href={DOCTOR_DATA.clinic.whatsappDefaultHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] hover:shadow-md"
                  >
                    <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
                    <span>
                      Escribir directo por WhatsApp (
                      {DOCTOR_DATA.clinic.whatsappDisplay})
                    </span>
                  </a>
                </div>
              </form>
            )}
          </MotionReveal>

          {/* Right Column: Clinic Details & Google Map */}
          <MotionReveal delay={0.1} className="space-y-6 lg:col-span-6">
            {/* Clinic Info Card with Deep Navy Header */}
            <div
              id="ubicacion"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md"
            >
              <div className="bg-[#0F172A] px-6 py-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                  SEDE DE CONSULTA PRIVADA
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-heading)] text-lg font-bold">
                  {DOCTOR_DATA.clinic.name} — {DOCTOR_DATA.clinic.city}
                </p>
              </div>
              <div className="relative h-44 w-full bg-slate-100 sm:h-48">
                <Image
                  src={DOCTOR_DATA.images.clinic}
                  alt="Fachada de referencia de Centro Médico Mendell en Managua, Nicaragua"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="divide-y divide-slate-100 p-6">
                <div className="flex items-start gap-3.5 pb-4">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0F52BA]"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                      Clínica
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
                      {DOCTOR_DATA.clinic.name}, {DOCTOR_DATA.clinic.city}
                    </p>
                    <p className="text-xs text-[#475569]">
                      {DOCTOR_DATA.clinic.sector}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0F52BA]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                        Teléfono Clínica
                      </p>
                      <a
                        href={DOCTOR_DATA.clinic.phoneHref}
                        className="mt-0.5 block text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#0F52BA]"
                      >
                        {DOCTOR_DATA.clinic.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MessageSquare
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                        WhatsApp Citas
                      </p>
                      <a
                        href={DOCTOR_DATA.clinic.whatsappDefaultHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-sm font-semibold text-[#059669] hover:underline"
                      >
                        {DOCTOR_DATA.clinic.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0F52BA]"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                      Horarios de Atención
                    </p>
                    <div className="mt-1 space-y-1 text-sm text-[#0F172A]">
                      {DOCTOR_DATA.hours.map((row, idx) => (
                        <div key={row.days}>
                          <MaskedNumberReveal delay={idx * 0.08}>
                            <p>
                              <span className="font-medium">{row.days}:</span>{" "}
                              <span className="text-[#475569]">{row.time}</span>
                            </p>
                          </MaskedNumberReveal>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Map + Google Maps Button */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-md">
              <div className="relative h-60 w-full overflow-hidden rounded-xl bg-slate-100">
                <iframe
                  title="Ubicación de Centro Médico Mendell en Managua, Nicaragua"
                  src={DOCTOR_DATA.clinic.mapsEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 px-1 pb-1">
                <p className="text-xs font-medium text-[#475569]">
                  {DOCTOR_DATA.clinic.name} • {DOCTOR_DATA.clinic.city}
                </p>
                <a
                  href={DOCTOR_DATA.clinic.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F52BA] hover:text-[#0F52BA]"
                >
                  <span>Cómo llegar en Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
