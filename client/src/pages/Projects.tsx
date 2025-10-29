import React, { useState, type JSX } from "react";
import "../styles/Projects.css";

import test from "../assets/images/test.png";

import { FaReact, FaCss3Alt } from "react-icons/fa";
import {
  SiTypescript,
  SiVite,
  SiNextdotjs,
  SiTailwindcss,
  SiRedhat,
} from "react-icons/si";

interface Project {
  id: number;
  title: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  techs: string[];
}

const techIcons: Record<string, { icon: JSX.Element; color: string }> = {
  React: { icon: <FaReact />, color: "#61DAFB" },
  TypeScript: { icon: <SiTypescript />, color: "#3178C6" },
  CSS: { icon: <FaCss3Alt />, color: "#1572B6" },
  Vite: { icon: <SiVite />, color: "#646CFF" },
  "Next.js": { icon: <SiNextdotjs />, color: "#000000" },
  Tailwind: { icon: <SiTailwindcss />, color: "#38B2AC" },
  Recharts: { icon: <SiRedhat />, color: "#FF6384" },
};

const projectsData: Project[] = [
  {
    id: 1,
    title: "Portfolio Profissional",
    shortDesc: "Meu Próprio Portfolio Profissional.",
    longDesc:
      "Portfólio desenvolvido em React + TypeScript com foco em UI elegante, responsiva e animações suaves.",
    image: test,
    techs: ["React", "TypeScript", "CSS", "Vite"],
  },
  {
    id: 2,
    title: "Mapa do Meu Noivado",
    shortDesc: "Um Mapa Romantico do Meu Noivado.",
    longDesc:
      "Dashboard construído em Next.js com integração de APIs, gráficos interativos e autenticação.",
    image: test,
    techs: ["Next.js", "Tailwind", "Recharts"],
  },
  {
    id: 3,
    title: "To'Do BDMF",
    shortDesc: "Um Gerenciador de Tarefa para Organização Própria.",
    longDesc:
      "Landing Page feita em React com UI/UX otimizada para aumentar taxa de conversão.",
    image: test,
    techs: ["React", "CSS", "Vite"],
  },
];

const Projects: React.FC = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  const handleCardClick = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="projects-wrapper">
      <h2 className="projects-title">Projetos</h2>
      <div className="projects-list">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className={`project-card ${activeId === project.id ? "active" : ""}`}
            onClick={() => handleCardClick(project.id)}
          >
            <div className="project-basic">
              <img src={project.image} alt={project.title} />
              <h3 className="project-title">{project.title}</h3>
              <p className="project-short">{project.shortDesc}</p>
            </div>

            <div
              className={`project-expanded ${
                activeId === project.id ? "open" : "closed"
              }`}
            >
              <div className="expanded-text">
                <p className="project-long">{project.longDesc}</p>
              </div>

              <div className="project-techs">
                {project.techs.map((tech, i) => {
                  const techData = techIcons[tech];
                  return (
                    <span
                      key={i}
                      className="tech-icon"
                      style={{ color: techData?.color }}
                    >
                      {techData?.icon}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
