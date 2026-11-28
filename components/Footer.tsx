"use client";

import { equipe, professora } from "@/lib/content";
import { Reveal } from "./Motion";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="stripe" aria-hidden="true">
        <span style={{ background: "var(--red)" }} />
        <span style={{ background: "var(--yellow)" }} />
        <span style={{ background: "var(--green-bright)" }} />
        <span style={{ background: "var(--blue)" }} />
      </div>
      <Reveal className="container footer-inner">
        <div className="footer-col">
          <span className="display footer-title">Campus aceso só onde precisa</span>
          <p className="footer-meta">
            Desenvolvimento Sustentável na Engenharia · 4º semestre de 2026
            <br />
            PUC-Campinas · Engenharia de Controle e Automação
            <br />
            {professora} · Campinas, novembro de 2026
          </p>
        </div>
        <div className="footer-col">
          <span className="footer-label">EQUIPE</span>
          <ul className="equipe">
            {equipe.map((nome) => (
              <li key={nome}>{nome}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </footer>
  );
}
