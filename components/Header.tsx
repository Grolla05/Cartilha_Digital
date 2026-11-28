"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, FORM_URL } from "@/lib/content";
import { BulbOutline, Menu } from "./Icons";
import { MotionLink, SPRING_BOUNCY, SPRING_GENTLE, SPRING_SNAPPY } from "./Motion";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <motion.a
          href="#topo"
          className="brand"
          onClick={close}
          whileHover={{ x: 2, transition: SPRING_SNAPPY }}
          whileTap={{ scale: 0.97, transition: SPRING_SNAPPY }}
        >
          <motion.span
            className="brand-icon"
            whileHover={{ rotate: -8, scale: 1.06, transition: SPRING_BOUNCY }}
          >
            <BulbOutline />
          </motion.span>
          <span className="brand-name">
            Campus Aceso
            <span className="brand-sub">PUC-Campinas · Campus I</span>
          </span>
        </motion.a>

        <nav className="nav" aria-label="Seções">
          {navLinks.map((l) => (
            <motion.a
              key={l.href}
              href={l.href}
              whileHover={{ y: -2, transition: SPRING_SNAPPY }}
              whileTap={{ scale: 0.96, transition: SPRING_SNAPPY }}
            >
              {l.label}
            </motion.a>
          ))}
        </nav>

        <MotionLink className="btn btn-primary header-cta" href={FORM_URL}>
          Reportar poste
        </MotionLink>

        <motion.button
          type="button"
          className="menu-btn"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
          whileTap={{ scale: 0.93, transition: SPRING_SNAPPY }}
        >
          <Menu open={open} />
        </motion.button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="menu-mobile"
            className="mobile-nav"
            data-open="true"
            aria-label="Seções"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={SPRING_GENTLE}
            style={{ overflow: "hidden" }}
          >
            {navLinks.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={close}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...SPRING_SNAPPY, delay: i * 0.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {l.label}
              </motion.a>
            ))}
            <MotionLink className="btn btn-primary" href={FORM_URL} onClick={close}>
              Reportar poste
            </MotionLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
