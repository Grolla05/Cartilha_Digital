"use client";

import { motion } from "framer-motion";
import { aulas, ods } from "@/lib/content";
import SectionTitle from "../SectionTitle";
import { Reveal, StaggerGroup, StaggerItem, SPRING_GENTLE, VIEWPORT } from "../Motion";

export default function Aulas() {
  return (
    <section id="aulas" className="container section" aria-labelledby="aulas-t">
      <SectionTitle n={3} cor="green" id="aulas-t">
        Da sala de aula para o campus
      </SectionTitle>
      <Reveal>
        <p className="lead">
          Esse problema não saiu do nada: ele usa ideias de <strong>todas as aulas</strong> de Desenvolvimento
          Sustentável na Engenharia.
        </p>
      </Reveal>

      <StaggerGroup as="ol" className="aulas">
        {aulas.map((a) => (
          <StaggerItem key={a.n} as="li" interactive className="block aula c-cream">
            <span className={`block aula-num c-${a.cor}`} aria-hidden="true">
              {a.n}
            </span>
            <div>
              <h3>{a.titulo}</h3>
              <p>{a.texto}</p>
            </div>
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
          Os ODS que esse tema toca
        </motion.h3>
        <Reveal>
          <p className="lead" style={{ fontSize: 18 }}>
            Os <strong>Objetivos de Desenvolvimento Sustentável</strong> são metas da ONU para 2030. Cinco deles têm tudo
            a ver com a luz do campus:
          </p>
        </Reveal>
        <StaggerGroup as="ul" className="grid-5" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {ods.map((o) => (
            <StaggerItem
              key={o.n}
              as="li"
              interactive
              className="ods"
              style={{ background: o.bg, color: o.fg, boxShadow: `-6px 6px 0 ${o.sombra}` }}
            >
              <span className="ods-num">
                <span className="sr-only">ODS </span>
                {o.n}
              </span>
              <span className="display ods-title">{o.titulo}</span>
              <span className="ods-text">{o.texto}</span>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal>
          <p className="note">
            Escolhemos esses cinco porque eles cobrem a história inteira: a energia, o espaço onde as pessoas circulam, o
            consumo e o descarte, o clima e a tecnologia que ajuda a resolver.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
