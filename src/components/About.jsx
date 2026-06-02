import React from "react";
import { datiProfilo } from "../data/resumeData";

export default function About() {
  return (
    <section id="chi-sono" className="resume-section visible">
      <div className="section-header">
        <div className="section-bar" />
        <h2 className="section-title">Chi sono</h2>
      </div>
      <div className="about-meta">
        {datiProfilo.indirizzo} &nbsp;|&nbsp; {datiProfilo.telefono} &nbsp;|&nbsp;
        <a href={`mailto:${datiProfilo.email}`}>{datiProfilo.email}</a>
        &nbsp;|&nbsp;
        <a href={datiProfilo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
      <p className="about-text">
        {datiProfilo.bio}
      </p>
    </section>
  );
}
