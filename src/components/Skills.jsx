import React from "react";
import { competenzeTecniche, flussoLavoro, datiLingue } from "../data/resumeData";

export default function Skills() {
  return (
    <section id="competenze" className="resume-section visible">
      <div className="section-header">
        <div className="section-bar" />
        <h2 className="section-title">Competenze</h2>
      </div>

      <div className="skills-sub">Linguaggi di Programmazione e Strumenti</div>
      <div className="skill-tags">
        {competenzeTecniche.map(({ icon, label }) => (
          <div key={label} className="skill-tag">
            <span>{icon}</span> {label}
          </div>
        ))}
      </div>

      <div className="skills-sub">Flusso di Lavoro</div>
      <ul className="workflow-list">
        {flussoLavoro.map((item) => (
          <li key={item}>
            <span className="check-dot" />
            {item}
          </li>
        ))}
      </ul>

      <div className="skills-sub" style={{ marginTop: "2.5rem" }}>Lingue</div>
      <div className="lingue-grid">
        {datiLingue.map(({ lingua, livello }) => (
          <div key={lingua} className="lingua-card">
            <span className="lingua-nome">{lingua}</span>
            <span className="lingua-livello">{livello}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
