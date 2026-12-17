import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BibliotecaClient } from "@/components/BibliotecaClient";

export const metadata: Metadata = {
  title:
    "Biblioteca Médica Digital | Dr. Juan Pablo Guido — Medicina Interna y Diabetes",
  description:
    "Planes nutricionales en PDF, guías de insulinoterapia, ejercicios terapéuticos e infografías clínicas para pacientes y profesionales de la salud.",
};

export default function BibliotecaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] text-[#1E2522]">
      <Navbar />
      <main className="flex-1 pt-[72px] sm:pt-[76px]">
        <BibliotecaClient />
      </main>
      <Footer />
    </div>
  );
}
