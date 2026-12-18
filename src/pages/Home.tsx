import useReveal from "../hooks/useReveal";
// Home.tsx: the homepage, every section in order.
import { useEffect } from "react";
import Hero from "../components/Hero";
import CurrentlyBuilding from "../components/CurrentlyBuilding";
import SystemDiagram from "../components/SystemDiagram";
import Systems from "../components/Systems";
import WhatIWorkOn from "../components/WhatIWorkOn";
import HowIWork from "../components/HowIWork";
import Skills from "../components/Skills";   // add back after Step 10
import Certifications from "../components/Certifications";
import About from "../components/About";
import Contact from "../components/Contact";
import Experience from "../components/Experience";


export default function Home() {
  useReveal();
  // Arriving from a case study via "/#work"? Scroll to that section.
  useEffect(() => {
    if (window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView();
    }
  }, []);

  return (
    <main>
      <Hero />
      <CurrentlyBuilding />
      <SystemDiagram />
      <Experience />
      <Systems />
      <WhatIWorkOn />
      <HowIWork />
      <Skills />
      <Certifications />
      <About />
      <Contact />
    </main>
  );
}