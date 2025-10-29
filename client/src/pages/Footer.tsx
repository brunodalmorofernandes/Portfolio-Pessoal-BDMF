import { useState, useEffect } from "react";
import "../styles/Footer.css";
import SocialLinksF from "../components/SocialLinksFooter.tsx";

const quotes = [
  {
    text: "A verdadeira sabedoria está em reconhecer a própria ignorância.",
    author: "Sócrates",
  },
  {
    text: "A educação é a arma mais poderosa que você pode usar para mudar o mundo.",
    author: "Platão",
  },
  {
    text: "A simplicidade é a sofisticação máxima.",
    author: "Leonardo da Vinci",
  },
  {
    text: "A música é a mediadora entre a vida do espírito e a vida dos sentidos.",
    author: "Ludwig van Beethoven",
  },
  {
    text: "Sem ambição, nada começa. Sem trabalho, nada termina.",
    author: "Ralph Waldo Emerson",
  },
];

export default function Footer() {
  const [quoteIndex, setQuoteIndex] = useState<number>(() => {
    const stored = localStorage.getItem("lastQuote");
    return stored ? parseInt(stored) : Math.floor(Math.random() * quotes.length);
  });

  // Alterna a citação a cada visita
  useEffect(() => {
    const next = Math.floor(Math.random() * quotes.length);
    setQuoteIndex(next);
    localStorage.setItem("lastQuote", next.toString());
  }, []);

  const current = quotes[quoteIndex];

  return (
    <footer className="footer-wrapper">
      <div className="footer-quote">
        <p className="quote-text">“{current.text}”</p>
        <span className="quote-author">— {current.author}</span>
      </div>

      <button
        className="footer-button"
        onClick={() => window.open("https://calendly.com/", "_blank")}
      >
        Agende uma Reunião
      </button>

      < SocialLinksF/>

      <div className="footer-bar">
        <p>Todos os direitos reservados — Bruno Dal Moro Fernandes © 2025</p>
      </div>
    </footer>
  );
}
