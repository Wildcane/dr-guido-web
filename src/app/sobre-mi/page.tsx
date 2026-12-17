import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SobreMiClient } from "@/components/SobreMiClient";

export const metadata: Metadata = {
  title:
    "Sobre Mí | Dr. Juan Pablo Guido — Médico Internista y Diabetólogo",
  description:
    "Conoce la trayectoria médica, formación académica, certificaciones y labor docente del Dr. Juan Pablo Guido en Centro Médico Mendell, Managua.",
};

export default function SobreMiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#0F172A]">
      <Navbar />
      <main className="flex-1 pt-20">
        <SobreMiClient />
      </main>
      <Footer />
    </div>
  );
}
