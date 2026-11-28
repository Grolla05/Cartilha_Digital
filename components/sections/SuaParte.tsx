"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { papeis, mitos, type PapelId } from "@/lib/content";
import SectionTitle from "../SectionTitle";
import { Check } from "../Icons";
import { Reveal, SPRING_BOUNCY, SPRING_GENTLE, SPRING_SNAPPY, VIEWPORT } from "../Motion";

export default function SuaParte() {
  const [papel, setPapel] = useState<PapelId>("aluno");
  const [abertos, setAbertos] = useState<Record<number, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const atual = papeis.find((p) => p.id === papel) ?? papeis[0];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % papeis.length;
    if (e.key === "ArrowLeft") next = (i - 1 + papeis.length) % papeis.length;
    if (next >= 0) {
      e.preventDefault();
      setPapel(papeis[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section id="sua-parte" className="band-dark" aria-labelledby="parte-t">
      <div className="container section">
        <SectionTitle n={4} cor="red" id="parte-t">
          Faça a sua parte
        </SectionTitle>
        <Reveal>
          <p className="lead lead-dark">
            Não precisa mudar de vida. Pequenas atitudes de quem circula pelo campus já fazem diferença.{" "}
            <strong>Escolha quem você é:</strong>
          </p>
        </Reveal>

        <div role="tablist" aria-label="Seu papel no campus" className="tabs">
          {papeis.map((p, i) => (
            <motion.button
              key={p.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${p.id}`}
              role="tab"
              type="button"
              aria-selected={papel === p.id}
              aria-controls="painel-papel"
              tabIndex={papel === p.id ? 0 : -1}
              className={`tab c-${p.cor}`}
              onClick={() => setPapel(p.id)}
              onKeyDown={(e) => onKey(e, i)}
              whileHover={{ y: -2, transition: SPRING_SNAPPY }}
              whileTap={{ scale: 0.96, transition: SPRING_SNAPPY }}
            >
              <span className="tab-prefix">Sou&nbsp;</span>
              {p.label}
            </motion.button>
          ))}
        </div>

        <div id="painel-papel" role="tabpanel" aria-labelledby={`tab-${papel}`} className={`tab-panel c-${atual.cor}`}>
          <AnimatePresence mode="wait">
            <motion.ul
              key={atual.id}
              className="checklist"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={SPRING_SNAPPY}
            >
              {atual.itens.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...SPRING_GENTLE, delay: i * 0.05 }}
                >
                  <span className="check">
                    <Check />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        <div className="stack-lg" style={{ marginTop: 24 }}>
          <motion.h3
            className="display subtitle tilt"
            initial={{ opacity: 0, x: -16, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: -2 }}
            viewport={VIEWPORT}
            transition={SPRING_GENTLE}
          >
            Mito ou verdade?
          </motion.h3>
          <p style={{ color: "#ccc" }}>Toque em cada frase para descobrir.</p>
          <div className="mitos">
            {mitos.map((m, i) => {
              const aberto = !!abertos[i];
              return (
                <motion.button
                  key={m.frase}
                  type="button"
                  className="mito"
                  aria-expanded={aberto}
                  onClick={() => setAbertos((s) => ({ ...s, [i]: !s[i] }))}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ ...SPRING_GENTLE, delay: i * 0.06 }}
                  whileHover={{ y: -3, transition: SPRING_SNAPPY }}
                  whileTap={{ scale: 0.97, transition: SPRING_SNAPPY }}
                >
                  <span className="mito-frase">“{m.frase}”</span>
                  <AnimatePresence mode="wait" initial={false}>
                    {aberto ? (
                      <motion.div
                        key="aberto"
                        style={{ display: "flex", flexDirection: "column", gap: 10 }}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={SPRING_BOUNCY}
                      >
                        <span
                          className={`display block block-sm mito-tag ${m.veredito === "Verdade" ? "c-green" : "c-red"}`}
                        >
                          {m.veredito}
                        </span>
                        <span className="mito-texto">{m.explicacao}</span>
                      </motion.div>
                    ) : (
                      <motion.span
                        key="fechado"
                        className="mito-hint"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={SPRING_SNAPPY}
                      >
                        Mito ou verdade? Revelar →
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
