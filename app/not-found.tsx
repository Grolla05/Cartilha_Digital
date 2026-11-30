import Link from "next/link";

export const metadata = {
  title: "Página não encontrada · Campus Aceso",
};

export default function NotFound() {
  return (
    <main id="conteudo" className="container section not-found">
      <p className="section-num block block-sm c-yellow" aria-hidden="true">
        404
      </p>
      <h1 className="display block tilt c-red">Página não encontrada</h1>
      <p className="lead">Esse endereço não existe. A cartilha inteira está numa página só.</p>
      <Link href="/" className="btn btn-primary">
        Voltar para a cartilha
      </Link>
    </main>
  );
}
