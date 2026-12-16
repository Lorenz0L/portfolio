import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="site">
      <main className="wrap">
        <Hero />
      </main>
      <Marquee />
      <main className="wrap">
        <About />
        <Projects />
        <Experience />
        <Contact />
        <footer className="footer">
          <span>Lorenzo Lemus · UC San Diego</span>
          <span>{new Date().getFullYear()}</span>
        </footer>
      </main>
    </div>
  );
}
