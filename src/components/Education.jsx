import React from "react";
import { datiIstruzione } from "../data/resumeData";

export default function Education() {
  return (
    <section id="istruzione" className="resume-section visible">
      <div className="section-header">
        <div className="section-bar" />
        <h2 className="section-title">Istruzione</h2>
      </div>
      <div className="entry-list">
        {datiIstruzione.map((ist) => (
          <div key={ist.istituto} className="entry-card">
            <div className="entry-top">
              <span className="entry-title">{ist.istituto}</span>
              <span className="entry-period">{ist.periodo}</span>
            </div>
            <div className="entry-sub">{ist.laurea}</div>
            {ist.ambito && <p className="entry-field">{ist.ambito}</p>}
            <p className="entry-gpa">{ist.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
