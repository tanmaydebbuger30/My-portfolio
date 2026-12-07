// Home.tsx: the homepage, every section in order.
import { useEffect } from "react";
import Hero from "../components/Hero";
import SystemDiagram from "../components/SystemDiagram";
import Systems from "../components/Systems";
import WhatIWorkOn from "../components/WhatIWorkOn";
import HowIWork from "../components/HowIWork";
// Add these back as each section is ready:
// import Skills from "../components/Skills";
// import Certifications from "../components/Certifications";
// import About from "../components/About";
// import Contact from "../components/Contact";

export default function Home() {
  // Arriving from a case study via "/#work"? Scroll to that section.
  useEffect(() => {
    if (window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView();
    }
  }, []);

  return (
    <main>
      <Hero />
      <SystemDiagram />
      <Systems />
      <WhatIWorkOn />
      <HowIWork />
      {/* <Skills /> */}
      {/* <Certifications /> */}
      {/* <About /> */}
      {/* <Contact /> */}
    </main>
  );
}