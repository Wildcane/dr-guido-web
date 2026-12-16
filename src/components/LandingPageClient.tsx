"use client";

import { useState } from "react";
import { MEDICAL_SERVICES } from "@/data/services";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SymptomsSection } from "@/components/SymptomsSection";
import { GuidesSection } from "@/components/GuidesSection";
import { AppointmentLocationSection } from "@/components/AppointmentLocationSection";
import { Footer } from "@/components/Footer";

export function LandingPageClient() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    MEDICAL_SERVICES[0].id
  );

  const handleSelectServiceAndScroll = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    const target = document.getElementById("citas");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectServiceAndScroll} />
        <SymptomsSection onSelectService={handleSelectServiceAndScroll} />
        <GuidesSection onSelectService={handleSelectServiceAndScroll} />
        <AppointmentLocationSection
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
      </main>
      <Footer />
    </div>
  );
}
