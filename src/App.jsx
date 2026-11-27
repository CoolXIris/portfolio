import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import CursorGlow from "./components/CursorGlow";
import Preloader from "./components/Preloader";
import Marquee from "./components/Marquee";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Recognition from "./sections/Recognition";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="theme-background theme-primary min-h-screen">
      <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>

      <ScrollProgress />
      <CursorGlow />
      <Navbar />

      <main>
        <Hero />

        <Marquee />

        <About />

        <Skills />

        <Projects />

        <Experience />

        <Education />

        <Recognition />

        <Contact />

        <Footer />
      </main>
    </div>
  );
}

export default App;