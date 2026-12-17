import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EspecialidadesAccordion } from "@/components/EspecialidadesAccordion";
import { ESPECIALIDADES } from "@/data/especialidades";

export const metadata: Metadata = {
  title:
    "Especialidades Clínicas | Dr. Juan Pablo Guido — Medicina Interna y Diabetes",
  description:
    "Catálogo completo de áreas clínicas del Dr. Juan Pablo Guido en Centro Médico Mendell, Managua: Diabetes Mellitus, Hipertensión Arterial, Protección Renal, Sarcopenia, Tiroides, Hígado y más.",
};

export default function EspecialidadesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] text-[#1E2522]">
      <Navbar />
      <main className="flex-1 pt-20">
        <EspecialidadesAccordion items={ESPECIALIDADES} />
      </main>
      <Footer />
    </div>
  );
}
