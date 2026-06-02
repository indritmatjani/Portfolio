import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Progetti from "./components/Progetti";
import Skills from "./components/Skills";
import Interests from "./components/Interests";
import Awards from "./components/Awards";
import { vociNavigazione } from "./data/resumeData";

function App() {
  const [active, setActive] = useState("chi-sono");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    vociNavigazione.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    setMenuOpen(false);
  };

  return (
    <div className="resume-root">
      <Sidebar active={active} menuOpen={menuOpen} scrollTo={scrollTo} />

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <main className="main-content">
        <About />
        <hr className="section-hr" />
        <Experience />
        <hr className="section-hr" />
        <Education />
        <hr className="section-hr" />
        <Skills />
        <hr className="section-hr" />
        <Awards />
        <hr className="section-hr" />
        <Interests />
        <hr className="section-hr" />
        <Progetti />
      </main>
    </div>
  );
}

export default App;
