// App.tsx: the nav on every page, then whichever page matches the URL.
import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import ChatWidget from "./components/ChatWidget";
function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:id" element={<CaseStudy />} />
      </Routes>
      <ChatWidget />
    </>
  );
}

export default App;