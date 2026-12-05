// App.tsx: assembles the homepage, one section after another.
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import SelectedWork from "./components/SelectedWork";
import HowIWork from "./components/HowIWork";
import Certifications from "./components/certification";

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
      </main>
    </>
  );
}

export default App;