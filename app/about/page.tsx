import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AboutHero from "./components/AboutHero";
import CompanyStory from "./components/CompanyStory";
import MissionVision from "./components/MissionVision";
import MeetTheTeam from "./components/MeetTheTeam";
import FounderMessage from "./components/FounderMessage";
import Certifications from "./components/Certifications";
import OfficePhotos from "./components/OfficePhotos";

export const metadata: Metadata = {
  title: "About LUMA Interiors — Our Story, Team & Vision",
  description:
    "Meet the team behind LUMA Interiors. Learn about our founding story, design philosophy, awards, and the people who make extraordinary spaces happen.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <AboutHero />
        <CompanyStory />
        <MissionVision />
        <MeetTheTeam />
        <FounderMessage />
        <Certifications />
        <OfficePhotos />
      </main>
      <Footer />
    </>
  );
}
