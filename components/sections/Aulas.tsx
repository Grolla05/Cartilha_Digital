import { aulas, ods } from "@/lib/content";
import SectionTitle from "../SectionTitle";

export default function Aulas() {
  return (
    <section id="aulas" className="container section" aria-labelledby="aulas-t">
      <SectionTitle n={3} cor="green" id="aulas-t">
        Da sala de aula para o campus
      </SectionTitle>
      <p className="lead">
        Esse problema não saiu do nada: ele usa ideias de <strong>todas as aulas</strong> de Desenvolvimento
        Sustentável na Engenharia.
      </p>

      <ol className="aulas">
        {aulas.map((a) => (
          <li key={a.n} className="block aula c-cream">
            <span className={`block aula-num c-${a.cor}`} aria-hidden="true">
              {a.n}
            </span>
            <div>
              <h3>{a.titulo}</h3>
              <p>{a.texto}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="stack-lg">
        <h3 className="display subtitle tilt">Os ODS que esse tema toca</h3>
        <p className="lead" style={{ fontSize: 18 }}>
          Os <strong>Objetivos de Desenvolvimento Sustentável</strong> são metas da ONU para 2030. Cinco deles têm tudo
          a ver com a luz do campus:
        </p>
        <ul className="grid-5" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {ods.map((o) => (
            <li key={o.n} className="ods" style={{ background: o.bg, color: o.fg, boxShadow: `-6px 6px 0 ${o.sombra}` }}>
              <span className="ods-num">
                <span className="sr-only">ODS </span>
                {o.n}
              </span>
              <span className="display ods-title">{o.titulo}</span>
              <span className="ods-text">{o.texto}</span>
            </li>
          ))}
        </ul>
        <p className="note">
          Escolhemos esses cinco porque eles cobrem a história inteira: a energia, o espaço onde as pessoas circulam, o
          consumo e o descarte, o clima e a tecnologia que ajuda a resolver.
        </p>
      </div>
    </section>
  );
}
