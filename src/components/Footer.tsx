import Link from "next/link";
import { ExternalLink, MapPin, MessageSquare, Phone } from "lucide-react";
import { DOCTOR_DATA } from "@/config/doctorData";
import { MotionReveal } from "@/components/MotionReveal";

export function Footer() {
  return (
    <footer
      id="footer-cta"
      className="relative isolate bg-[#070D19] text-white"
    >
      {/* Upper CTA Band — Hidden on Mobile to Avoid Redundancy with Appointment Form */}
      <div className="relative hidden overflow-hidden md:block">
        {/* Subtle Deep Royal Blue Clinical Wave Pattern */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M0,160 C320,250 620,60 960,150 C1180,208 1340,140 1440,100 L1440,360 L0,360 Z"
            fill="#1D4ED8"
            fillOpacity="0.16"
          />
          <path
            d="M0,230 C380,140 760,290 1120,200 C1280,160 1380,190 1440,210 L1440,360 L0,360 Z"
            fill="#1D4ED8"
            fillOpacity="0.12"
          />
        </svg>

        <MotionReveal className="relative z-10 mx-auto w-full max-w-[1560px] px-6 py-16 text-center sm:px-10 sm:py-20 lg:px-14">
          <h2 className="mx-auto max-w-2xl font-[family-name:var(--font-heading)] text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-4xl">
            ¿LISTO PARA CUIDAR TU SALUD CON UN ESPECIALISTA?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Agenda tu consulta de Medicina Interna o Control de Diabetes en{" "}
            {DOCTOR_DATA.clinic.name} y recibe un plan médico claro y
            personalizado.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#citas"
              className="inline-flex items-center justify-center rounded-xl bg-[#1D4ED8] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E40AF]"
            >
              Agendar Consulta Ahora
            </Link>
            <a
              href={DOCTOR_DATA.clinic.whatsappDefaultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-slate-600/80 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-white/10"
            >
              WhatsApp Directo
            </a>
          </div>
        </MotionReveal>
      </div>

      {/* Main Footer Columns */}
      <div className="border-t border-slate-800/90">
        <div className="mx-auto w-full max-w-[1560px] px-6 py-12 sm:px-10 lg:px-14">
          {/* Large Brand Signature */}
          <div className="border-b border-slate-800/90 pb-8">
            <p className="font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {DOCTOR_DATA.upperName}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-400">
              {DOCTOR_DATA.specialtyShort} • {DOCTOR_DATA.clinic.name}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 py-10 md:grid-cols-12">
            {/* Left: Contact Info */}
            <div className="space-y-3.5 text-sm text-slate-300 md:col-span-7">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  strokeWidth={1.75}
                />
                <span>{DOCTOR_DATA.clinic.fullAddress}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-slate-400"
                  strokeWidth={1.75}
                />
                <a
                  href={DOCTOR_DATA.clinic.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  Teléfono Clínica: {DOCTOR_DATA.clinic.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageSquare
                  className="h-4 w-4 shrink-0 text-slate-400"
                  strokeWidth={1.75}
                />
                <a
                  href={DOCTOR_DATA.clinic.whatsappDefaultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp Citas: {DOCTOR_DATA.clinic.whatsappDisplay}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={DOCTOR_DATA.clinic.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 transition-colors hover:text-white"
                >
                  <span>Página Oficial en Facebook</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            {/* Right: Quick Navigation */}
            <div className="md:col-span-5 md:text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                NAVEGACIÓN
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {DOCTOR_DATA.navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Legal Medical Disclaimer & Copyright */}
          <div className="space-y-3 border-t border-slate-800/90 pt-8 text-xs leading-relaxed text-slate-400">
            <p>{DOCTOR_DATA.legalDisclaimer}</p>
            <p className="text-slate-500">{DOCTOR_DATA.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
