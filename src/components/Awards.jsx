import React from "react";
import { datiCertificazioni } from "../data/resumeData";

export default function Awards() {
  return (
    <section id="certificazioni" className="resume-section visible">
      <div className="section-header">
        <div className="section-bar" />
        <h2 className="section-title">Corsi e Certificazioni</h2>
      </div>
      <ul className="award-list">
        {datiCertificazioni.map((cert) => (
          <li key={cert} className="award-item">
            <span className="trophy">🏆</span>
            {cert}
          </li>
        ))}
      </ul>
    </section>
  );
}
