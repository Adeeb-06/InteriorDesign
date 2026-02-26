import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServicesHero from "./components/ServicesHero";
import ServicesList from "./components/ServicesList";
import WhatsIncluded from "./components/WhatsIncluded";
import ServiceProjects from "./components/ServiceProjects";
import ServiceFAQ from "./components/ServiceFAQ";
import CTASection from "../components/CTASection";

export const metadata: Metadata = {
  title: "Services — LUMA Interiors | Interior Design London",
  description:
    "Explore LUMA Interiors' full range of services: residential design, commercial interiors, office spaces, 3D visualisation, renovation planning, and custom furniture.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <ServicesHero />
        <ServicesList />
        <WhatsIncluded />
        <ServiceProjects />
        <ServiceFAQ />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
