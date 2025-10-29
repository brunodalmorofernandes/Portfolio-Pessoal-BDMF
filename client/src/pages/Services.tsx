import React from "react";
import "../styles/Services.css";
import { FaPencilRuler, FaLaptopCode, FaDiceD6 } from "react-icons/fa";

const servicesData = [
  {
    key: "uiux",
    title: "Designer UI/UX",
    description: [
      "Desenvolvimento de interfaces funcionais e intuitivas, com foco na experiência do usuário.",
      "Criação de design responsivo que se adapta a qualquer dispositivo.",
      "Protótipos interativos para validação antes do desenvolvimento final.",
    ],
    icon: <FaPencilRuler size={180} />,
  },
  {
    key: "frontend",
    title: "Desenvolvedor Frontend",
    description: [
      "Desenvolvimento de aplicações modernas utilizando React, TypeScript e Next.js.",
      "Implementação de animações e microinterações para melhorar a usabilidade.",
      "Foco em performance, acessibilidade e SEO técnico.",
    ],
    icon: <FaLaptopCode size={180} />,
  },
  {
    key: "modeler",
    title: "Modelagem 3D",
    description: [
      "Criação de modelos 3D otimizados para jogos, animações e aplicações interativas.",
      "Desenvolvimento de ambientes, objetos e personagens em alta qualidade.",
      "Texturização realista e aplicação de materiais para maior imersão visual.",
      "Preparação e exportação de modelos para diferentes plataformas e motores gráficos (Unity, Unreal, WebGL).",
      "Foco em detalhamento, proporção e fidelidade ao conceito original.",
    ],
    icon: <FaDiceD6 size={180} />,
  },
];

interface ServicesProps {
  currentService: number;
  servicesTotal: number;
}

const Services: React.FC<ServicesProps> = ({ currentService }) => {
  return (
    <div className="services-wrapper">
      {servicesData.map((service, index) => {
        let positionClass = "";
        if (index < currentService) positionClass = "above";
        if (index > currentService) positionClass = "below";
        if (index === currentService) positionClass = "active";

        return (
          <div
            key={service.key}
            className={`service-page ${positionClass} service-${service.key}`}
          >
            <div className={`service-icon service-icon-${service.key}`}>
              {service.icon}
            </div>

            <div className={`service-info service-info-${service.key}`}>
              {/* Card de título */}
              <div className={`service-title-card service-title-card-${service.key}`}>
                <h2>{service.title}</h2>
              </div>

              {/* Card de descrição */}
              <div className="service-description-card">
                <ul>
                  {service.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Services;
