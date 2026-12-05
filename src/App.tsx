// App.tsx: assembles the homepage, one section after another.
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import SelectedWork from "./components/SelectedWork";
import HowIWork from "./components/HowIWork";
import Certifications from "./components/Certifications";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      {/* <> </> is a "fragment": it groups elements without adding an extra div */}
      <Nav />
      <main>
        <Hero />
        {/* Next steps add: Diagram, SelectedWork, HowIWork, Capabilities,
            Certifications, About, Contact */}
        <SelectedWork />
        <HowIWork />
        <Certifications />
        <About />
        <Contact />
      </main>
    </>
  );
}

export default App;