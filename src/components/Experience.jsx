import React from "react";
import { datiEsperienza } from "../data/resumeData";

export default function Experience() {
  return (
    <section id="esperienza" className="resume-section visible">
      <div className="section-header">
        <div className="section-bar" />
        <h2 className="section-title">Esperienza</h2>
      </div>
      <div className="entry-list">
        {datiEsperienza.map((esp) => (
          <div key={esp.azienda} className="entry-card">
            <div className="entry-top">
              <span className="entry-title">{esp.titolo}</span>
              <span className="entry-period">{esp.periodo}</span>
            </div>
            <div className="entry-sub">{esp.azienda}</div>
            <p className="entry-desc">{esp.descrizione}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
