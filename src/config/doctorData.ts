export const DOCTOR_DATA = {
  fullName: "Dr. Juan Pablo Guido",
  upperName: "DR. JUAN PABLO GUIDO",
  specialtyShort: "Medicina Interna y Diabetes",
  specialtyTitle: "Internista - Diabetólogo",
  specialtyFull:
    "Especialista en Medicina Interna y Especialista en Diabetes",
  clinic: {
    name: "Centro Médico Mendell",
    city: "Managua, Nicaragua",
    sector: "Reparto San Juan / sector Lomas de Guadalupe",
    fullAddress:
      "Centro Médico Mendell, Reparto San Juan / sector Lomas de Guadalupe, Managua, Nicaragua",
    phoneDisplay: "+505 2270-1275",
    phoneHref: "tel:+50522701275",
    whatsappNumber: "50589057467",
    whatsappDisplay: "+505 8905-7467",
    whatsappDefaultHref:
      "https://wa.me/50589057467?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20con%20el%20Dr.%20Juan%20Pablo%20Guido%20en%20Centro%20M%C3%A9dico%20Mendell.",
    facebookHref: "https://www.facebook.com/share/1A3osets8U/",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Centro+Medico+Mendell+Managua+Nicaragua",
    mapsEmbedSrc:
      "https://maps.google.com/maps?q=Centro%20Medico%20Mendell%20Managua%20Nicaragua&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  hours: [
    { days: "Lunes a Viernes", time: "8:00 AM – 5:00 PM" },
    { days: "Sábados", time: "8:00 AM – 12:00 M. (previa cita)" },
    { days: "Domingos", time: "Cerrado" },
  ],
  hoursSummary:
    "Lunes a Viernes (8:00 AM – 5:00 PM) y Sábados previa cita (8:00 AM – 12:00 M.)",
  education: [
    "Doctor en Medicina y Cirugía",
    "Especialista en Medicina Interna",
    "Especialista en Diabetes / Diabetólogo",
  ],
  affiliations: [
    "Centro Médico Mendell (Sede de consulta privada)",
    "Asociación Nicaragüense de Medicina Interna",
    "ALAD (Asociación Latinoamericana de Diabetes)",
  ],
  credentialsCards: [
    {
      title: "Medicina Interna",
      description: "Especialidad clínica integral",
      icon: "stethoscope" as const,
    },
    {
      title: "Control Metabólico",
      description: "Manejo especializado de Diabetes",
      icon: "activity" as const,
    },
    {
      title: "Certificado",
      description: "Actualización médica continua",
      icon: "award" as const,
    },
    {
      title: "Atención Directa",
      description: "Seguimiento personalizado en Managua",
      icon: "userCheck" as const,
    },
  ],
  navLinks: [
    { label: "Inicio", href: "/" },
    { label: "Sobre Mí", href: "/sobre-mi" },
    { label: "Especialidades", href: "/especialidades" },
    { label: "Biblioteca", href: "/biblioteca" },
    { label: "Calculadoras", href: "/calculadoras" },
    { label: "Ubicación", href: "/#ubicacion" },
  ],
  images: {
    hero: "/images/dr-guido-hero.jpg",
    biography: "/images/dr-guido-biografia.jpg",
    consultation: "/images/dr-guido-consulta.jpg",
    stethoscope: "/images/dr-guido-estetoscopio.jpg",
    clinic: "/images/clinica-mendell.jpg",
    serviceRenal: "/images/servicio-renal.jpg",
    serviceDiabetes: "/images/servicio-diabetes.jpg",
    serviceInternalMedicine: "/images/servicio-medicina-interna.jpg",
  },
  legalDisclaimer:
    "Aviso médico: La información y las guías educativas publicadas en este sitio web tienen fines estrictamente informativos y no sustituyen una valoración médica presencial, diagnóstico clínico ni prescripción individualizada.",
  copyright: "© 2026 Dr. Juan Pablo Guido. Todos los derechos reservados.",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  if (!customMessage) {
    return DOCTOR_DATA.clinic.whatsappDefaultHref;
  }
  return `https://wa.me/${DOCTOR_DATA.clinic.whatsappNumber}?text=${encodeURIComponent(
    customMessage
  )}`;
}
