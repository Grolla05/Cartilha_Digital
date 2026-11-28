import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Problema from "@/components/sections/Problema";
import Numeros from "@/components/sections/Numeros";
import Aulas from "@/components/sections/Aulas";
import SuaParte from "@/components/sections/SuaParte";
import Formulario from "@/components/sections/Formulario";
import Plano from "@/components/sections/Plano";
import Fontes from "@/components/sections/Fontes";

export default function Home() {
  return (
    <>
      <a href="#conteudo" className="sr-only">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Problema />
        <Numeros />
        <Aulas />
        <SuaParte />
        <Formulario />
        <Plano />
        <Fontes />
      </main>
      <Footer />
    </>
  );
}
