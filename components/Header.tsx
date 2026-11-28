"use client";

import { useState } from "react";
import { navLinks, FORM_URL } from "@/lib/content";
import { BulbOutline, Menu } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#topo" className="brand" onClick={close}>
          <span className="brand-icon">
            <BulbOutline />
          </span>
          <span className="brand-name">
            Campus Aceso
            <span className="brand-sub">PUC-Campinas · Campus I</span>
          </span>
        </a>

        <nav className="nav" aria-label="Seções">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-primary header-cta" href={FORM_URL}>
          Reportar poste
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <Menu open={open} />
        </button>
      </div>

      <nav id="menu-mobile" className="mobile-nav" data-open={open} aria-label="Seções">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={close}>
            {l.label}
          </a>
        ))}
        <a className="btn btn-primary" href={FORM_URL} onClick={close}>
          Reportar poste
        </a>
      </nav>
    </header>
  );
}
