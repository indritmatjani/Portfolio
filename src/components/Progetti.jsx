import React from "react";
import { datiProgetti } from "../data/resumeData";

export default function Progetti() {
  return (
    <section id="progetti" className="resume-section visible">
      <div className="section-header">
        <div className="section-bar" />
        <h2 className="section-title">Progetti</h2>
      </div>
      <div className="progetti-grid">
        {datiProgetti.map((progetto) => (
          <a
            key={progetto.titolo}
            href={progetto.link}
            target="_blank"
            rel="noopener noreferrer"
            className="progetto-card"
          >
            <div className="progetto-anteprima">
              <img src={progetto.anteprima} alt={progetto.titolo} />
              <div className="progetto-overlay">
                <span>Vedi Progetto</span>
              </div>
            </div>
            <div className="progetto-info">
              <h3 className="progetto-titolo">{progetto.titolo}</h3>
              <p className="progetto-desc">{progetto.descrizione}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
