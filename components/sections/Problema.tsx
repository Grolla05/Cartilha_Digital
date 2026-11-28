import { problemas, consequencias } from "@/lib/content";
import SectionTitle from "../SectionTitle";
import { Sun, Bolt, Moon } from "../Icons";

const icones = { sol: <Sun />, raio: <Bolt />, lua: <Moon /> };

export default function Problema() {
  return (
    <section id="problema" className="container section" aria-labelledby="problema-t">
      <SectionTitle n={1} cor="red" id="problema-t">
        Já reparou nisso no campus?
      </SectionTitle>
      <p className="lead">
        Você passa por aqui todo dia. Talvez nunca tenha parado para pensar na luz dos postes. Mas ela é de todo
        mundo, e justamente por isso <strong>quase ninguém cuida dela</strong>.
      </p>

      <div className="grid-3">
        {problemas.map((p) => (
          <article key={p.titulo} className={`block card c-${p.cor}`}>
            <span className="card-icon">{icones[p.icone]}</span>
            <h3 className="display card-title-green">{p.titulo}</h3>
            <p>{p.texto}</p>
          </article>
        ))}
      </div>

      <div className="block callout c-cream">
        <h3 className="display" style={{ color: "var(--red-text)" }}>
          Por que isso acontece?
        </h3>
        <p>
          Ninguém recebe a conta de luz do estacionamento. Todo mundo usa e ninguém se sente dono. Esse efeito tem
          nome: <strong>tragédia dos comuns</strong>. Quando o espaço é de todos, o cuidado acaba sendo de ninguém.
        </p>
      </div>

      <div className="stack-lg">
        <h3 className="display subtitle tilt">O que isso causa</h3>
        <div className="grid-3">
          {consequencias.map((c) => (
            <div key={c.tag} className="stack">
              <span className={`display block pill c-${c.cor}`}>{c.tag}</span>
              <p>
                {c.texto}
                {c.destaque && <strong>{c.destaque}</strong>}
                {c.resto}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="block block-lg callout c-red">
        <h3 className="display" style={{ color: "var(--yellow)", fontSize: 36 }}>
          Esta cartilha é para você
        </h3>
        <p style={{ fontWeight: 500 }}>
          Que é <strong>aluno, professor ou funcionário</strong> (inclusive da manutenção e da segurança) do Campus I.
          Em poucos minutos você entende o problema e descobre o que dá para fazer, sem precisar ser da área.
        </p>
      </div>
    </section>
  );
}
