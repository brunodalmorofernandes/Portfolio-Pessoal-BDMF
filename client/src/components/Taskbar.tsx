// src/components/Taskbar.tsx
import React from "react";
import {
  FaHome,
  FaLaptopCode,
  FaProjectDiagram,
  FaGraduationCap,
  FaEnvelope,
  FaSun,
  FaMoon,
} from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import "../styles/Taskbar.css";

interface TaskbarProps {
  darkMode: boolean;          // 👈 vem do App
  onThemeToggle: () => void;  // 👈 vem do App
  setBypass: (b: boolean) => void; // 👈 novo: vem do App
}

const Taskbar: React.FC<TaskbarProps> = ({ darkMode, onThemeToggle, setBypass }) => {
  const handleNavClick = (id: string) => {
    // ativa bypass
    setBypass(true);

    // scroll suave até a seção
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

    // libera o bypass após 1s
    setTimeout(() => setBypass(false), 1000);
  };

  return (
    <nav className="taskbar">
      <ul className="taskbar-list">
        <li className="taskbar-item" onClick={() => handleNavClick("hero")} title="Home">
          <FaHome />
        </li>

        <li className="taskbar-item" onClick={() => handleNavClick("services")} title="Services">
          <MdDesignServices />
        </li>

        <li className="taskbar-item" onClick={() => handleNavClick("tech")} title="Technologies">
          <FaLaptopCode />
        </li>

        {/*<li className="taskbar-item" onClick={() => handleNavClick("projects")} title="Projects">
          <FaProjectDiagram />
        </li>

        <li className="taskbar-item" onClick={() => handleNavClick("certs")} title="Certificates">
          <FaGraduationCap />
        </li>*/}

        <li
          className="taskbar-item"
          onClick={() =>
            window.open(
              "https://mail.google.com/mail/?view=cm&fs=1&to=brunodesouzafernandes.primaria@gmail.com",
              "_blank"
            )
          }
          title="E-mail"
        >
          <FaEnvelope />
        </li>

        <li className="taskbar-item theme-toggle" onClick={onThemeToggle} title="Toggle Theme">
          {darkMode ? <FaSun /> : <FaMoon />}
        </li>
      </ul>
    </nav>
  );
};

export default Taskbar;
