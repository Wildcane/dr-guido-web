import type { Metadata } from "next";
import { DM_Sans, Lora, Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://dr-guido-web.vercel.app"
  ),
  title:
    "Dr. Juan Pablo Guido | Medicina Interna y Diabetes — Centro Médico Mendell, Managua",
  description:
    "Consulta especializada en Medicina Interna, Diabetes, control metabólico, riesgo cardiovascular y prevención renal en Centro Médico Mendell, Managua, Nicaragua.",
  keywords: [
    "Dr. Juan Pablo Guido",
    "Medicina Interna Managua",
    "Diabetólogo Managua",
    "Centro Médico Mendell",
    "Control de Diabetes Nicaragua",
    "Hipertensión Arterial Managua",
  ],
  openGraph: {
    title: "Dr. Juan Pablo Guido | Medicina Interna y Diabetes",
    description:
      "Atención médica integral con precisión y calidez humana en Centro Médico Mendell, Managua, Nicaragua.",
    locale: "es_NI",
    type: "website",
    images: [
      {
        url: "/images/dr-guido-hero.jpg",
        width: 663,
        height: 1024,
        alt: "Dr. Juan Pablo Guido — Medicina Interna y Diabetes en Centro Médico Mendell, Managua",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${plusJakartaSans.variable} ${dmSans.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-[#0F172A] selection:bg-[#1D4ED8]/15 selection:text-[#1D4ED8]">
        {children}
      </body>
    </html>
  );
}
