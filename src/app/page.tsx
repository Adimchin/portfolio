import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

/*
  The whole site is this one page, ordered like a datasheet:
  masthead, selected work first (proof before biography),
  then about, the spec table, and contact.
  All words and links live in src/data/site.ts.
*/
export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:bg-accent focus:px-5 focus:py-2.5 focus:font-semibold focus:text-paper"
      >
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
