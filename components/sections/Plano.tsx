"use client";

import { motion } from "framer-motion";
import { passos, objetivos, indicadores } from "@/lib/content";
import SectionTitle from "../SectionTitle";
import { Reveal, StaggerGroup, StaggerItem, SPRING_GENTLE, VIEWPORT } from "../Motion";

export default function Plano() {
  return (
    <section id="plano" className="container section" aria-labelledby="plano-t">
      <SectionTitle n={5} cor="green" id="plano-t">
        E a universidade? O plano em 3 passos
      </SectionTitle>

      <StaggerGroup as="ol" className="grid-3" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {passos.map((p) => (
          <StaggerItem key={p.n} as="li" className={`passo c-${p.cor}`}>
            <h3 className="display block block-sm passo-tag tilt">
              {p.n} · {p.titulo}
            </h3>
            <span className="passo-quando">{p.quando}</span>
            <ul className="passo-lista">
              {p.itens.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </StaggerGroup>
      <Reveal>
        <p className="note">
          Antes de trocar postes, é preciso um projeto que respeite a iluminância mínima da norma (ABNT NBR 5101). Preços
          e prazos dependem de orçamento.
        </p>
      </Reveal>

      <div style={{ marginTop: 48 }}>
        <SectionTitle n={6} cor="red">
          O que esperamos conseguir
        </SectionTitle>
      </div>
      <StaggerGroup as="ul" className="objetivos">
        {objetivos.map((o) => (
          <StaggerItem key={o.titulo} as="li">
            <strong>{o.titulo}</strong> {o.texto}
          </StaggerItem>
        ))}
      </StaggerGroup>

      <motion.h3
        className="display subtitle tilt"
        style={{ marginTop: 16 }}
        initial={{ opacity: 0, x: -16, rotate: -2 }}
        whileInView={{ opacity: 1, x: 0, rotate: -2 }}
        viewport={VIEWPORT}
        transition={SPRING_GENTLE}
      >
        Como vamos saber se deu certo
      </motion.h3>
      <StaggerGroup as="ul" className="grid-5" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {indicadores.map((k) => (
          <StaggerItem key={k.texto} as="li" interactive className={`block kpi c-${k.cor}`}>
            <span className="display kpi-valor">{k.valor}</span>
            <span style={{ fontSize: 15 }}>{k.texto}</span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
