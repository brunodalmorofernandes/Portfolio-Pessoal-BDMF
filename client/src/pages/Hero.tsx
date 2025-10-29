import React, { useState } from "react";
import brunoimage from "../assets/brunodmf-hero.png";
import SocialLinksHero from "../components/SocialLinksHero.tsx";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu"
import "../styles/Hero.css";

const Hero: React.FC = () => {
  const [activeBio, setActiveBio] = useState<"pessoal" | "profissional">(
    "pessoal"
  );

  return (
    <>
      {/* Imagem de destaque à direita */}
      <section className="hero-section">
        <div className="hero-wrapper">
          <img
            src={brunoimage}
            alt="Imagem de destaque"
            className="hero-image"
          />
        </div>
      </section>

      {/* Nome centralizado no rodapé */}
      <h1 className="hero-title">Bruno Dal Moro Fernandes</h1>

      {/* Botões de alternância */}
    <div className="bio-buttons">
      <button
        className={`bio-button-left ${activeBio === "pessoal" ? "active" : ""}`}
        onClick={() => setActiveBio("pessoal")}
      >
        <LuChevronLeft />
      </button>

      <button
        className={`bio-button-right ${activeBio === "profissional" ? "active" : ""}`}
        onClick={() => setActiveBio("profissional")}
      >
        <LuChevronRight />
      </button>
    </div>

      {/* Biografia dinâmica */}
        <div className="hero-bio">
          <div
            className={`bio-card-pessoal ${
              activeBio === "pessoal" ? "active" : ""
            }`}
          >
            <h2>Bio Pessoal</h2>
            <p>
              Sou entusiasta de tecnologia e movido pela curiosidade, comecei
              cedo a explorar esse universo.
            </p>
            <p>
              Aos 12 anos, desmontando e montando computadores apenas por
              diversão. Aos 16, dei meus primeiros passos como desenvolvedor ao
              criar um jogo na engine GameMaker 8.1, e no ano seguinte
              desenvolvi meu primeiro projeto próprio, um aplicativo de lista de
              tarefas.
            </p>
            <p>
              Hoje, sigo transformando ideias em experiências digitais, unindo
              criatividade, dedicação e a vontade constante de aprender.
            </p>
            <p>
              Este portfólio, inteiramente criado por mim, é um reflexo dessa
              jornada e do compromisso que tenho com cada projeto que abraço.
            </p>
          </div>

          <div
            className={`bio-card-professional ${
              activeBio === "profissional" ? "active" : ""
            }`}
          >
            <h2>Bio Profissional</h2>
            <p>
              Sou um desenvolvedor Front-End especializado com experiências em React, TypeScript e tecnologias modernas de interface, com foco em performance, escalabilidade e experiência do usuário. 
            </p>
            <p>
              Trabalho com disciplina e atenção aos detalhes, aplicando boas práticas de arquitetura, componentização e versionamento.
            </p>
            <p> 
              Busco sempre compreender o contexto de cada projeto antes de construir soluções responsivas, acessíveis e visualmente consistentes.
            </p>
            <p>
              Comprometido com aprendizado contínuo e melhoria constante, desenvolvo produtos digitais eficientes, elegantes e sustentáveis, unindo técnica e criatividade em cada linha de código.
            </p>
          </div>
        </div>
      <SocialLinksHero />
    </>
  );
};

export default Hero;
