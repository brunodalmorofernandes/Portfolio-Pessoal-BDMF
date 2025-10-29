import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import "../styles/SocialLinksFooter.css";

const SocialLinksFooter: React.FC = () => {
  return (
    <div className="social-links-f">
      <a
        className="linkedin-icon-f"
        href="https://www.linkedin.com/in/bruno-dal-moro-fernandes"
        target="_blank"
        rel="noopener noreferrer"
        title="LinkedIn"
      >
        <FaLinkedin />
      </a>

      <a
        className="github-icon-f"
        href="https://github.com/brunodalmorofernandes"
        target="_blank"
        rel="noopener noreferrer"
        title="GitHub"
      >
        <FaGithub />
      </a>

      <a
        className="email-icon-f"
        href="mailto:brunodalmorofernandes@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        title="E-mail"
      >
        <FaEnvelope />
      </a>

      <a
        className="whatsApp-icon-f"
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

export default SocialLinksFooter;
