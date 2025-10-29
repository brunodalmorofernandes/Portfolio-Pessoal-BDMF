import React, { useState } from "react";
import "../styles/Certificates.css";

import test from "../assets/images/test.png";

interface Certificate {
  id: number;
  title: string;
  image: string;
}

const certificatesData: Certificate[] = [
  { id: 1, title: "Test 1", image: test },
  { id: 2, title: "Test 2", image: test },
  { id: 3, title: "Test 3", image: test },
  { id: 4, title: "Test 4", image: test },
  { id: 5, title: "Test 5", image: test },
  { id: 6, title: "Test 6", image: test },
];

const Certificates: React.FC = () => {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="certificates-section">
      {/* Título fora do wrapper */}
      <h2 className="certificates-title">Certificados</h2>

      {/* Conteúdo centralizado */}
      <div className="certificates-wrapper">
        <div className="certificates-grid">
          {certificatesData.map((cert) => (
            <div
              key={cert.id}
              className="certificate-card"
              onClick={() => setSelected(cert)}
            >
              <div className="certificate-image-wrapper">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="certificate-image"
                />
              </div>
              <h3 className="certificate-title">{cert.title}</h3>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selected && (
          <div
            className="certificate-modal"
            onClick={() => setSelected(null)}
          >
            <div
              className="certificate-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.image}
                alt={selected.title}
                className="certificate-modal-image"
              />
              <h3 className="certificate-modal-title">{selected.title}</h3>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certificates;