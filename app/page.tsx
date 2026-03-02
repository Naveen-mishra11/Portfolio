import Header from "@/src/components/Header";
import Hero from "@/src/components/Hero";
import About from "@/src/components/About";
import Skills from "@/src/components/Skills";
import Projects from "@/src/components/Projects";
import Education from "@/src/components/Education";
import Certificates from "@/src/components/Certificates";
import Contact from "@/src/components/Contact";

export default function Home() {
  return (
    <main className="scroll-smooth">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certificates />
      <Contact />
    </main>
  );
}