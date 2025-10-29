import React, { useState, useEffect, useRef } from "react";
import ActiveTech from "../components/ActiveTech";
import "../styles/Technologies.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
} from "react-icons/si";

const techData = [
  { key: "html", label: "HTML", icon: <FaHtml5 />, color: "#E44D26", desc: "Estruturo páginas semânticas e acessíveis." },
  { key: "css", label: "CSS", icon: <FaCss3Alt />, color: "#1572B6", desc: "Crio layouts responsivos com design clean." },
  { key: "tailwind", label: "Tailwind", icon: <SiTailwindcss />, color: "#38B2AC", desc: "Agilidade no desenvolvimento com classes utilitárias." },
  { key: "javascript", label: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E", desc: "Lógica e interatividade em aplicações web." },
  { key: "typescript", label: "TypeScript", icon: <SiTypescript />, color: "#3178C6", desc: "Código seguro e escalável." },
  { key: "react", label: "React", icon: <FaReact />, color: "#61DAFB", desc: "Construção de interfaces dinâmicas e performáticas." },
  { key: "nextjs", label: "Next.js", icon: <SiNextdotjs />, color: "#000000", desc: "SSR, SSG e otimização para SEO." },
  { key: "nodejs", label: "Node.js", icon: <FaNodeJs />, color: "#68A063", desc: "APIs e integração fullstack." },
  { key: "git", label: "Git/GitHub", icon: <FaGitAlt />, color: "#F05032", desc: "Versionamento e colaboração em projetos." },
];

const Technologies: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Inicia autoplay
  useEffect(() => {
    startAutoPlay();
    return stopAutoPlay;
  }, []);

  const startAutoPlay = () => {
    stopAutoPlay();
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => {
        let nextIndex = prev;
        while (nextIndex === prev) {
          nextIndex = Math.floor(Math.random() * techData.length);
        }
        return nextIndex;
      });
    }, 2000);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleActivate = (index: number) => {
    setActiveIndex(index);
    stopAutoPlay();
  };

  return (
    <div className="technologies-wrapper">
      {/* Texto dinâmico */}
      <ActiveTech
        techKey={techData[activeIndex].label}
        techDescription={techData[activeIndex].desc}
      />

      {/* Grid de tecnologias */}
      <div className="technologies-grid">
        {techData.map((tech, index) => (
          <div
            key={tech.key}
            className={`tech-card ${activeIndex === index ? "active" : ""}`}
            style={{
              color: activeIndex === index ? tech.color : "var(--tech-ico-color)",
            }}
            onMouseEnter={() => handleActivate(index)} // PC hover
            onMouseLeave={startAutoPlay}   
            onClick={() => handleActivate(index)}  // Mobile click
          >
            <div className="tech-icon">{tech.icon}</div>
            <span>{tech.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Technologies;
