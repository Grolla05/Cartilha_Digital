"use client";

import { useRef, useState } from "react";
import { papeis, mitos, type PapelId } from "@/lib/content";
import SectionTitle from "../SectionTitle";
import { Check } from "../Icons";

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
        <p className="lead lead-dark">
          Não precisa mudar de vida. Pequenas atitudes de quem circula pelo campus já fazem diferença.{" "}
          <strong>Escolha quem você é:</strong>
        </p>

        <div role="tablist" aria-label="Seu papel no campus" className="tabs">
          {papeis.map((p, i) => (
            <button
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
            >
              <span className="tab-prefix">Sou&nbsp;</span>
              {p.label}
            </button>
          ))}
        </div>

        <div id="painel-papel" role="tabpanel" aria-labelledby={`tab-${papel}`} className={`tab-panel c-${atual.cor}`}>
          <ul className="checklist">
            {atual.itens.map((item) => (
              <li key={item}>
                <span className="check">
                  <Check />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="stack-lg" style={{ marginTop: 24 }}>
          <h3 className="display subtitle tilt">Mito ou verdade?</h3>
          <p style={{ color: "#ccc" }}>Toque em cada frase para descobrir.</p>
          <div className="mitos">
            {mitos.map((m, i) => {
              const aberto = !!abertos[i];
              return (
                <button
                  key={m.frase}
                  type="button"
                  className="mito"
                  aria-expanded={aberto}
                  onClick={() => setAbertos((s) => ({ ...s, [i]: !s[i] }))}
                >
                  <span className="mito-frase">“{m.frase}”</span>
                  {aberto ? (
                    <>
                      <span
                        className={`display block block-sm mito-tag ${m.veredito === "Verdade" ? "c-green" : "c-red"}`}
                      >
                        {m.veredito}
                      </span>
                      <span className="mito-texto">{m.explicacao}</span>
                    </>
                  ) : (
                    <span className="mito-hint">Mito ou verdade? Revelar →</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
