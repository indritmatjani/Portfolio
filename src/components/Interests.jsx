import React from "react";
import { datiInteressi } from "../data/resumeData";

export default function Interests() {
  return (
    <section id="interessi" className="resume-section visible">
      <div className="section-header">
        <div className="section-bar" />
        <h2 className="section-title">Interessi</h2>
      </div>
      {datiInteressi.map((paragrafo) => (
        <p key={paragrafo} className="interests-text">
          {paragrafo}
        </p>
      ))}
    </section>
  );
}
