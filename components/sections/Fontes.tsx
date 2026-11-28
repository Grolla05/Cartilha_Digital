"use client";

import { useState } from "react";
import { fontes } from "@/lib/content";
import SectionTitle from "../SectionTitle";

export default function Fontes() {
  const [aberto, setAberto] = useState(false);

  return (
    <section id="fontes" className="band-white" style={{ borderBottom: 0 }} aria-labelledby="fontes-t">
      <div className="container section">
        <SectionTitle n={7} cor="blue" id="fontes-t">
          Fontes
        </SectionTitle>
        <ol id="lista-fontes" className="fontes-lista" hidden={!aberto}>
          {fontes.map((f) => (
            <li key={f.titulo}>
              {f.autor} <strong>{f.titulo}</strong>
              {f.resto}
              {f.url && (
                <>
                  {" "}
                  Disponível em:{" "}
                  <a href={f.url} target="_blank" rel="noopener noreferrer">
                    {f.url}
                  </a>
                  .
                </>
              )}
            </li>
          ))}
        </ol>
        <div className="block callout c-yellow" style={{ maxWidth: 980 }}>
          <h3 className="display" style={{ color: "var(--red-text)", fontSize: 26 }}>
            Nota
          </h3>
          <p style={{ fontSize: 16 }}>
            Os números de consumo, custo, emissões e investimento vêm de um <strong>cenário-exemplo</strong>, montado
            com hipóteses típicas para esse tipo de instalação. Serão substituídos por dados reais do campus
            (inventário, rondas e conta de energia), aplicando as mesmas fórmulas da Entrega 01.
          </p>
        </div>
      </div>
    </section>
  );
}
