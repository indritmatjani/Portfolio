import React from "react";
import { social, vociNavigazione, datiProfilo } from "../data/resumeData";
import avatar from "../assets/avatar.png";

export default function Sidebar({ active, menuOpen, scrollTo }) {
  return (
    <nav className={`sidebar${menuOpen ? " open" : ""}`}>
      <div className="avatar-ring">
        <img
          src={avatar}
          alt={`${datiProfilo.nome} ${datiProfilo.cognome}`}
          className="avatar"
        />
      </div>

      <h1 className="sidebar-name">
        {datiProfilo.nome}
        <br />
        {datiProfilo.cognome}
      </h1>
      <div className="sidebar-divider" />

      <ul className="sidebar-nav">
        {vociNavigazione.map(({ id, etichetta }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={active === id ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(id);
              }}
            >
              {etichetta}
            </a>
          </li>
        ))}
      </ul>

      <a href="/cv.pdf" download="Indrit_Matjani_CV.pdf" className="cv-btn">
        ↓ Scarica CV
      </a>

      <div className="social-row">
        {social.map(({ label, icon, url }) => (
          <a
            key={label}
            href={url}
            className="social-btn"
            aria-label={label}
            target={url.startsWith("mailto") ? undefined : "_blank"}
            rel={url.startsWith("mailto") ? undefined : "noopener noreferrer"}
          >
            {icon}
          </a>
        ))}
      </div>
    </nav>
  );
}
