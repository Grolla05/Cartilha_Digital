import { FORM_URL } from "@/lib/content";
import { BulbSolid } from "../Icons";

export default function Hero() {
  return (
    <section id="topo" className="container hero" aria-labelledby="hero-title">
      <div className="eyebrow">
        <strong>PUC-CAMPINAS · ENGENHARIA DE CONTROLE E AUTOMAÇÃO</strong>
        <span style={{ color: "#444" }}>Desenvolvimento Sustentável na Engenharia · Entrega 02</span>
      </div>

      <div className="hero-stack">
        <span className="display block hero-tag c-green">Campus aceso só onde precisa</span>
        <div className="block hero-title-box c-yellow">
          <h1 id="hero-title" className="display hero-title">
            Esse poste precisa estar aceso agora?
          </h1>
        </div>
        <span className="hero-bulb" aria-hidden="true">
          <BulbSolid />
        </span>
        <div className="hero-row">
          <span className="display block block-lg hero-cartilha c-red">Cartilha digital</span>
          <span className="display block hero-publico c-blue">Alunos · Professores · Funcionários</span>
        </div>
      </div>

      <div className="hero-actions">
        <a className="btn btn-dark" href="#problema">
          Comece a ler · 5 min
        </a>
        <a className="btn btn-outline" href="#sua-parte">
          O que eu posso fazer?
        </a>
        <a className="btn btn-primary" href={FORM_URL}>
          Reportar poste
        </a>
      </div>
    </section>
  );
}
