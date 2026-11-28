"use client";

import { motion } from "framer-motion";
import { destaquesNumeros, economiaPorArea, indicadoresFinanceiros } from "@/lib/content";
import SectionTitle from "../SectionTitle";
import { AnimatedBar, Reveal, StaggerGroup, StaggerItem, SPRING_GENTLE, VIEWPORT } from "../Motion";

const kwh = (n: number) => `${n.toLocaleString("pt-BR")} kWh`;
const MAX = Math.max(...economiaPorArea.map((e) => e.antes));
const largura = (v: number) => `${Math.round((v / MAX) * 80)}%`;

export default function Numeros() {
  return (
    <section id="numeros" className="band-white" aria-labelledby="numeros-t">
      <div className="container section">
        <SectionTitle n={2} cor="blue" id="numeros-t">
          Quanto isso pesa?
        </SectionTitle>
        <Reveal>
          <p className="lead">
            Fizemos as contas com um <strong>cenário-exemplo</strong>: números típicos para esse tipo de instalação, que
            serão trocados por medições reais do campus.
          </p>
        </Reveal>

        <StaggerGroup className="grid-3">
          {destaquesNumeros.map((d) => (
            <StaggerItem key={d.valor} interactive className={`block stat c-${d.cor}`}>
              <span className="stat-value">{d.valor}</span>
              <span className="stat-label">{d.texto}</span>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="stack-lg">
          <motion.h3
            className="display subtitle tilt"
            initial={{ opacity: 0, x: -16, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: -2 }}
            viewport={VIEWPORT}
            transition={SPRING_GENTLE}
          >
            Onde a economia aparece
          </motion.h3>
          <Reveal>
            <div className="chart-legend" aria-hidden="true">
              <span>
                <i className="swatch bar-antes" /> Antes
              </span>
              <span>
                <i className="swatch bar-depois" /> Depois (LED + controle por horário)
              </span>
            </div>
          </Reveal>
          <StaggerGroup as="ul" className="chart" ariaLabel="Consumo mensal antes e depois, por área">
            {economiaPorArea.map((e, idx) => (
              <StaggerItem key={e.area} as="li" className="chart-row">
                <span className="chart-label">{e.area}</span>
                <div className="chart-bars">
                  <div className="bar-line">
                    <AnimatedBar className="bar bar-antes" width={largura(e.antes)} delay={idx * 0.06} />
                    <span className="bar-value">
                      <span className="sr-only">Antes: </span>
                      {kwh(e.antes)}
                    </span>
                  </div>
                  <div className="bar-line">
                    <AnimatedBar className="bar bar-depois" width={largura(e.depois)} delay={idx * 0.06 + 0.08} />
                    <span className="bar-value bar-value-strong">
                      <span className="sr-only">Depois: </span>
                      {kwh(e.depois)} ({e.reducao})
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <StaggerGroup className="grid-3">
          {indicadoresFinanceiros.map((i) => (
            <StaggerItem key={i.titulo} interactive className="block stat c-cream">
              <span className="money-symbol" style={{ color: i.corSimbolo }}>
                {i.simbolo}
              </span>
              <span className="display money-title">{i.titulo}</span>
              <span>{i.texto}</span>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal>
          <div className="block callout c-yellow">
            <h3 className="display" style={{ color: "var(--blue-shade)" }}>
              E o clima?
            </h3>
            <p>
              A energia elétrica do Brasil é bem limpa, então o ganho em CO₂ é pequeno: cerca de 2 toneladas por ano no
              cenário. O grande ganho aqui é <strong>gastar menos e usar melhor</strong>, o que a disciplina chama de
              eficiência energética.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
