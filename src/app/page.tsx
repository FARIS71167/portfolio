import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";

/**
 * The page is just a list of sections in order. To reorder the
 * whole site, reorder these lines. To edit what each section
 * SHOWS, go to the matching file in `src/data/`.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-grid bg-[length:64px_64px]">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
