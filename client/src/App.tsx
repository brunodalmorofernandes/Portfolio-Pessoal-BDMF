import { useState, useEffect } from "react";
import "./styles/Background.css";

// Components
import Background from "./components/Background";
import Taskbar from "./components/Taskbar";
import ScrollController from "./components/ScrollController";

// Pages
import Hero from "./pages/Hero";
import Services from "./pages/Services";
import Technologies from "./pages/Technologies";
import Projects from "./pages/Projects";
import Certificates from "./pages/Certificates";
import Footer from "./pages/Footer";

// Themes
import "./styles/themes/DarkTheme.css";
import "./styles/themes/LightTheme.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  const [_section, setSection] = useState<
    "hero" | "services" | "tech" | "projects" | "certs" | "footer"
  >("hero");

  const [currentService, setCurrentService] = useState(0);
  const [bypass, setBypass] = useState(false);
  const servicesTotal = 3;

  const sections = ["hero", "services", "tech", "projects", "certs", "footer"] as const;
  const [visibleSections, setVisibleSections] = useState<string[]>(["hero"]);

  // 🌓 Aplica classe no body e atualiza meta theme-color
  useEffect(() => {
    // Remove e aplica classe do tema
    document.body.classList.remove("dark-theme", "light-theme");
    document.body.classList.add(darkMode ? "dark-theme" : "light-theme");

    // Atualiza a cor da barra de navegação (mobile / navegador compatível)
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const themeColor = getComputedStyle(document.body)
        .getPropertyValue("--theme-color")
        .trim();
      meta.setAttribute("content", themeColor);
    }
  }, [darkMode]);

  const handleThemeToggle = () => setDarkMode(prev => !prev);

  // ❌ Desabilita botão direito
  useEffect(() => {
    const disableRightClick = (e: MouseEvent) => e.preventDefault();
    document.addEventListener("contextmenu", disableRightClick);
    return () => document.removeEventListener("contextmenu", disableRightClick);
  }, []);

  // 📡 IntersectionObserver para renderização inteligente das seções
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id as typeof sections[number];
            const index = sections.indexOf(id);

            const newVisible = [
              sections[index - 1],
              sections[index],
              sections[index + 1],
            ].filter(Boolean) as string[];

            setVisibleSections(newVisible);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Background />
      <Taskbar
        darkMode={darkMode}
        onThemeToggle={handleThemeToggle}
        setBypass={setBypass}
      />
      <ScrollController
        currentService={currentService}
        setCurrentService={setCurrentService}
        servicesTotal={servicesTotal}
        onExitServicesDown={() => setSection("tech")}
        onExitServicesUp={() => setSection("hero")}
        bypass={bypass}
      />

      <section style={{ height: "100vh" }} id="hero">
        {visibleSections.includes("hero") && <Hero />}
      </section>

      <section style={{ height: "100vh" }} id="services">
        {visibleSections.includes("services") && (
          <Services
            currentService={currentService}
            servicesTotal={servicesTotal}
          />
        )}
      </section>

      <section style={{ height: "100vh" }} id="tech">
        {visibleSections.includes("tech") && <Technologies />}
      </section>

      {/* 
      <section style={{ height: "100vh" }} id="projects">
        {visibleSections.includes("projects") && <Projects />}
      </section>

      <section style={{ height: "100vh" }} id="certs">
        {visibleSections.includes("certs") && <Certificates />}
      </section>
      */}

      <section style={{ height: "100vh" }} id="footer">
        {visibleSections.includes("footer") && <Footer />}
      </section>
    </main>
  );
}
