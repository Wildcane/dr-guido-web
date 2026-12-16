"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { DOCTOR_DATA } from "@/config/doctorData";

type NavbarTheme = "hero" | "light" | "dark";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<NavbarTheme>("hero");

  useEffect(() => {
    const updateTheme = () => {
      const probeY = 56;
      const heroEl = document.getElementById("inicio");
      const guidesEl = document.getElementById("guias-medicas");
      const footerEl = document.getElementById("footer-cta");

      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        if (heroRect.bottom > probeY) {
          setTheme("hero");
          return;
        }
      }

      const isOverDark = [guidesEl, footerEl].some((el) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom > probeY;
      });

      setTheme(isOverDark ? "dark" : "light");
    };

    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, []);

  const isLight = theme === "light";

  const headerClasses =
    theme === "hero"
      ? "bg-transparent border-b border-transparent py-6 text-white shadow-none"
      : theme === "dark"
        ? "bg-slate-950/90 backdrop-blur-md border-b border-white/10 py-3.5 text-white shadow-sm"
        : "bg-white/90 backdrop-blur-md border-b border-slate-200/70 py-3.5 text-slate-900 shadow-sm";

  return (
    <header
      className={`animate-nav-fade-down fixed left-0 top-0 z-50 w-full font-[family-name:var(--font-jakarta)] transition-all duration-300 ${headerClasses}`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-14">
        {/* Desktop: 3-Column Grid */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:items-center">
          {/* Left: Clean Brand Identity */}
          <div className="justify-self-start">
            <a href="#inicio" className="inline-block focus:outline-none">
              <span
                className={`block text-base font-medium tracking-tight antialiased transition-colors duration-300 sm:text-lg ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                {DOCTOR_DATA.fullName}
              </span>
              <span
                className={`block text-xs font-normal antialiased transition-colors duration-300 ${
                  isLight ? "text-slate-600" : "text-white/75"
                }`}
              >
                {DOCTOR_DATA.specialtyShort}
              </span>
            </a>
          </div>

          {/* Center: Clean Navigation Links */}
          <nav
            aria-label="Navegación principal"
            className="flex items-center gap-7 justify-self-center"
          >
            {DOCTOR_DATA.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-sm font-normal transition-colors duration-200 ${
                  isLight
                    ? "text-slate-700 hover:text-slate-950"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Dynamic CTA Button */}
          <div className="justify-self-end">
            <a
              href="#citas"
              className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                isLight
                  ? "bg-blue-600 text-white shadow-xs hover:bg-blue-700"
                  : "bg-white text-slate-900 hover:bg-slate-100"
              }`}
            >
              Agendar Cita
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Header */}
        <div className="flex items-center justify-between lg:hidden">
          <a href="#inicio" className="text-left focus:outline-none">
            <span
              className={`block text-base font-medium tracking-tight antialiased transition-colors duration-300 ${
                isLight ? "text-slate-900" : "text-white"
              }`}
            >
              {DOCTOR_DATA.fullName}
            </span>
            <span
              className={`block text-xs font-normal antialiased transition-colors duration-300 ${
                isLight ? "text-slate-600" : "text-white/75"
              }`}
            >
              {DOCTOR_DATA.specialtyShort}
            </span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#citas"
              className={`hidden rounded-full px-5 py-2 text-sm font-medium transition-colors sm:inline-flex ${
                isLight
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-white text-slate-900 hover:bg-slate-100"
              }`}
            >
              Agendar Cita
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen
                  ? "Cerrar menú de navegación"
                  : "Abrir menú de navegación"
              }
              aria-expanded={mobileMenuOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                isLight
                  ? "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                  : "border-white/25 bg-black/25 text-white backdrop-blur-xs hover:bg-white/15"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="mt-3 border-t border-slate-200 bg-white px-6 pb-5 pt-3 text-slate-900 shadow-lg lg:hidden">
          <nav
            aria-label="Navegación móvil"
            className="flex flex-col space-y-1"
          >
            {DOCTOR_DATA.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#citas"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full rounded-full bg-blue-600 px-6 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                Agendar Cita
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
