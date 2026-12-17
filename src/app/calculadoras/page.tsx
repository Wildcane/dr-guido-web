import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CalculadorasClient } from "@/components/CalculadorasClient";

export const metadata: Metadata = {
  title:
    "Calculadoras y Escalas Clínicas | Dr. Juan Pablo Guido — Medicina Interna y Diabetes",
  description:
    "Calculadoras clínicas interactivas de IMC, HOMA-IR, índice FIB-4 hepático, riesgo cardiovascular y requerimientos nutricionales diarios.",
};

export default function CalculadorasPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] text-[#1E2522]">
      <Navbar />
      <main className="flex-1 pt-[76px] sm:pt-[84px]">
        <CalculadorasClient />
      </main>
      <Footer />
    </div>
  );
}
