import Nav from "@/components/Nav";
import Thread from "@/components/Thread";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Philosophy from "@/components/Philosophy";
import Gallery from "@/components/Gallery";
import ResumeSection from "@/components/ResumeSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-ivory">
      <Thread />
      <Nav />
      <Hero />
      <About />
      <Journey />
      <Experience />
      <Achievements />
      <Skills />
      <Philosophy />
      <Gallery />
      <ResumeSection />
      <Contact />
      <Footer />
    </main>
  );
}
