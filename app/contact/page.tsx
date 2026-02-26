import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactHero from "./components/ContactHero";
import ContactForm from "./components/ContactForm";
import ContactInfo from "./components/ContactInfo";
import MapSection from "./components/MapSection";

export const metadata: Metadata = {
  title: "Contact LUMA Interiors — Start Your Design Project",
  description:
    "Get in touch with LUMA Interiors for a free 30-minute consultation. Residential, commercial, and office interior design across the UK and internationally.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <ContactHero />

        {/* Main grid: form + info */}
        <section className="py-20 bg-warm-white">
          <div className="max-w-7xl mx-auto px-12">
            <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-8 items-start">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </section>

        <MapSection />
      </main>
      <Footer />
    </>
  );
}
