"use client";

import { motion } from "framer-motion";
import { FORM_URL } from "@/lib/content";
import { BulbSolid } from "../Icons";
import { MotionLink, SPRING_BOUNCY, SPRING_GENTLE, SPRING_SNAPPY } from "../Motion";

export default function Hero() {
  return (
    <section id="topo" className="container hero" aria-labelledby="hero-title">
      <motion.div
        className="eyebrow"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_GENTLE}
      >
        <strong>PUC-CAMPINAS · ENGENHARIA DE CONTROLE E AUTOMAÇÃO</strong>
        <span style={{ color: "#444" }}>Desenvolvimento Sustentável na Engenharia · Entrega 02</span>
      </motion.div>

      <div className="hero-stack">
        <motion.span
          className="display block hero-tag c-green"
          initial={{ opacity: 0, y: 20, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, rotate: -1.5 }}
          transition={{ ...SPRING_GENTLE, delay: 0.06 }}
        >
          Campus aceso só onde precisa
        </motion.span>
        <motion.div
          className="block hero-title-box c-yellow"
          initial={{ opacity: 0, y: 28, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          transition={{ ...SPRING_GENTLE, delay: 0.12 }}
        >
          <h1 id="hero-title" className="display hero-title">
            Esse poste precisa estar aceso agora?
          </h1>
        </motion.div>
        <motion.span
          className="hero-bulb"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.5, rotate: 12 }}
          animate={{ opacity: 1, scale: 1, rotate: 3 }}
          transition={{ ...SPRING_BOUNCY, delay: 0.22 }}
          whileHover={{ rotate: 10, scale: 1.07, transition: SPRING_SNAPPY }}
          whileTap={{ scale: 0.94, transition: SPRING_SNAPPY }}
        >
          <BulbSolid />
        </motion.span>
        <div className="hero-row">
          <motion.span
            className="display block block-lg hero-cartilha c-red"
            initial={{ opacity: 0, y: 22, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: -1 }}
            transition={{ ...SPRING_GENTLE, delay: 0.2 }}
          >
            Cartilha digital
          </motion.span>
          <motion.span
            className="display block hero-publico c-blue"
            initial={{ opacity: 0, y: 22, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ ...SPRING_GENTLE, delay: 0.28 }}
          >
            Alunos · Professores · Funcionários
          </motion.span>
        </div>
      </div>

      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING_GENTLE, delay: 0.34 }}
      >
        <MotionLink className="btn btn-dark" href="#problema">
          Comece a ler · 5 min
        </MotionLink>
        <MotionLink className="btn btn-outline" href="#sua-parte">
          O que eu posso fazer?
        </MotionLink>
        <MotionLink className="btn btn-primary" href={FORM_URL}>
          Reportar poste
        </MotionLink>
      </motion.div>
    </section>
  );
}
