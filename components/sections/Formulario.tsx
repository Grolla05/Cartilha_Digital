"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { vinculos, tiposOcorrencia, LIMITES } from "@/lib/reporte";
import { trackEvent } from "@/lib/analytics";
import { Reveal, SPRING_BOUNCY, SPRING_GENTLE, SPRING_SNAPPY, VIEWPORT } from "../Motion";

type Status = "idle" | "enviando" | "ok" | "erro";

export default function Formulario() {
  const [status, setStatus] = useState<Status>("idle");
  const [erro, setErro] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    trackEvent("clique/enviar-reporte", "Clique: Enviar reporte");
    const form = e.currentTarget;
    const dados = Object.fromEntries(new FormData(form).entries());
    setStatus("enviando");
    setErro("");
    try {
      const res = await fetch("/api/reportar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.erro || "Não foi possível enviar.");
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("erro");
      setErro(err instanceof Error ? err.message : "Não foi possível enviar.");
    }
  }

  return (
    <section id="reportar" className="container section" aria-labelledby="form-t">
      <div className="section-title">
        <motion.span
          className="section-num block block-sm c-yellow"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.65, y: 14 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={SPRING_BOUNCY}
        >
          !
        </motion.span>
        <motion.h2
          id="form-t"
          className="display block tilt c-red"
          initial={{ opacity: 0, x: -18, y: 12, rotate: -2 }}
          whileInView={{ opacity: 1, x: 0, y: 0, rotate: -2 }}
          viewport={VIEWPORT}
          transition={{ ...SPRING_GENTLE, delay: 0.06 }}
        >
          Reporte um poste
        </motion.h2>
      </div>
      <Reveal>
        <p className="lead">
          Viu poste aceso de dia, ponto escuro ou lâmpada queimada? Conte <strong>onde e quando</strong>. O reporte chega
          direto para a equipe e vira ação da manutenção. Leva menos de um minuto.
        </p>
      </Reveal>

      <Reveal className="form-wrap">
        <form className="block block-lg form c-cream" onSubmit={enviar} noValidate={false}>
          {/* honeypot anti-spam: invisível para pessoas */}
          <div className="hp" aria-hidden="true">
            <label>
              Não preencha
              <input type="text" name="site" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <fieldset className="field">
            <legend className="label">
              O que você viu? <span className="req">*</span>
            </legend>
            <div className="chips">
              {tiposOcorrencia.map((t, i) => (
                <motion.label
                  key={t}
                  className="chip"
                  whileHover={{ y: -2, transition: SPRING_SNAPPY }}
                  whileTap={{ scale: 0.96, transition: SPRING_SNAPPY }}
                >
                  <input type="radio" name="tipo" value={t} required defaultChecked={i === 0} />
                  <span>{t}</span>
                </motion.label>
              ))}
            </div>
          </fieldset>

          <div className="form-grid">
            <div className="field">
              <label className="label" htmlFor="f-local">
                Local <span className="req">*</span>
              </label>
              <input
                id="f-local"
                name="local"
                type="text"
                required
                maxLength={LIMITES.local}
                placeholder="Ex.: estacionamento do prédio H, perto da guarita"
                className="input"
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="f-quando">
                Data e horário
              </label>
              <input id="f-quando" name="quando" type="datetime-local" className="input" />
            </div>
          </div>

          <fieldset className="field">
            <legend className="label">
              Você é <span className="req">*</span>
            </legend>
            <div className="chips">
              {vinculos.map((v, i) => (
                <motion.label
                  key={v}
                  className="chip"
                  whileHover={{ y: -2, transition: SPRING_SNAPPY }}
                  whileTap={{ scale: 0.96, transition: SPRING_SNAPPY }}
                >
                  <input type="radio" name="vinculo" value={v} required defaultChecked={i === 0} />
                  <span>{v}</span>
                </motion.label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label className="label" htmlFor="f-desc">
              Detalhes
            </label>
            <textarea
              id="f-desc"
              name="descricao"
              rows={4}
              maxLength={LIMITES.descricao}
              placeholder="Quantos postes? Fica aceso o dia todo? Algum ponto de referência?"
              className="input"
            />
          </div>

          <div className="form-grid">
            <div className="field">
              <label className="label" htmlFor="f-nome">
                Nome <span className="opt">(opcional)</span>
              </label>
              <input id="f-nome" name="nome" type="text" maxLength={LIMITES.nome} autoComplete="name" className="input" />
            </div>
            <div className="field">
              <label className="label" htmlFor="f-email">
                E-mail para retorno <span className="opt">(opcional)</span>
              </label>
              <input
                id="f-email"
                name="email"
                type="email"
                maxLength={LIMITES.email}
                autoComplete="email"
                className="input"
              />
            </div>
          </div>

          <div className="form-actions">
            <motion.button
              type="submit"
              className="btn btn-primary"
              disabled={status === "enviando"}
              whileHover={{ y: -2, scale: 1.02, transition: SPRING_SNAPPY }}
              whileTap={{ scale: 0.97, transition: SPRING_SNAPPY }}
            >
              {status === "enviando" ? "Enviando…" : "Enviar reporte"}
            </motion.button>
            <p className="form-hint">Campos com * são obrigatórios. Pode enviar sem se identificar.</p>
          </div>

          <div aria-live="polite" role="status">
            <AnimatePresence mode="wait">
              {status === "ok" && (
                <motion.p
                  key="ok"
                  className="form-msg form-ok"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={SPRING_BOUNCY}
                >
                  Reporte enviado. Obrigado por cuidar da luz do campus!
                </motion.p>
              )}
              {status === "erro" && (
                <motion.p
                  key="err"
                  className="form-msg form-err"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={SPRING_BOUNCY}
                >
                  {erro}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </form>
      </Reveal>
    </section>
  );
}
