import { passos, objetivos, indicadores } from "@/lib/content";
import SectionTitle from "../SectionTitle";

export default function Plano() {
  return (
    <section id="plano" className="container section" aria-labelledby="plano-t">
      <SectionTitle n={5} cor="green" id="plano-t">
        E a universidade? O plano em 3 passos
      </SectionTitle>

      <ol className="grid-3" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {passos.map((p) => (
          <li key={p.n} className={`passo c-${p.cor}`}>
            <h3 className="display block block-sm passo-tag tilt">
              {p.n} · {p.titulo}
            </h3>
            <span className="passo-quando">{p.quando}</span>
            <ul className="passo-lista">
              {p.itens.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="note">
        Antes de trocar postes, é preciso um projeto que respeite a iluminância mínima da norma (ABNT NBR 5101). Preços
        e prazos dependem de orçamento.
      </p>

      <div style={{ marginTop: 48 }}>
        <SectionTitle n={6} cor="red">
          O que esperamos conseguir
        </SectionTitle>
      </div>
      <ul className="objetivos">
        {objetivos.map((o) => (
          <li key={o.titulo}>
            <strong>{o.titulo}</strong> {o.texto}
          </li>
        ))}
      </ul>

      <h3 className="display subtitle tilt" style={{ marginTop: 16 }}>
        Como vamos saber se deu certo
      </h3>
      <ul className="grid-5" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {indicadores.map((k) => (
          <li key={k.texto} className={`block kpi c-${k.cor}`}>
            <span className="display kpi-valor">{k.valor}</span>
            <span style={{ fontSize: 15 }}>{k.texto}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
