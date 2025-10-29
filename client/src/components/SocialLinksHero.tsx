import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import "../styles/SocialLinksHero.css";

const SocialLinksHero: React.FC = () => {
  return (
    <div className="social-links-h">
      <a
        className="linkedin-icon-h"
        href="https://www.linkedin.com/in/bruno-dal-moro-fernandes"
        target="_blank"
        rel="noopener noreferrer"
        title="LinkedIn"
      >
        <FaLinkedin />
      </a>

      <a
        className="github-icon-h"
        href="https://github.com/brunodalmorofernandes"
        target="_blank"
        rel="noopener noreferrer"
        title="GitHub"
      >
        <FaGithub />
      </a>

      <a
        className="email-icon-h"
        href="mailto:brunodalmorofernandes@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        title="E-mail"
      >
        <FaEnvelope />
      </a>

      <a
        className="whatsApp-icon-h"
        href="https://wa.me/5551995341961" 
        target="_blank"
        rel="noopener noreferrer"
        title="WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
};

export default SocialLinksHero;
