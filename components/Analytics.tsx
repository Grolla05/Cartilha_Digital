"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GOATCOUNTER_CODE, faixaDeTempo, trackEvent } from "@/lib/analytics";

/**
 * Carrega o GoatCounter (contagem de acessos) e registra uma vez por visita
 * quanto tempo a pessoa ficou com a página visível, em faixas ("tempo/1-3min").
 */
export default function Analytics() {
  useEffect(() => {
    if (!GOATCOUNTER_CODE) return;

    let visivelMs = 0;
    let inicio = document.visibilityState === "visible" ? performance.now() : null;
    let enviado = false;

    const pausar = () => {
      if (inicio !== null) {
        visivelMs += performance.now() - inicio;
        inicio = null;
      }
    };

    const enviar = () => {
      pausar();
      if (enviado) return;
      enviado = true;
      const faixa = faixaDeTempo(visivelMs / 1000);
      trackEvent(`tempo/${faixa}`, `Tempo na tela: ${faixa}`);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") enviar();
      else if (inicio === null) inicio = performance.now();
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", enviar);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", enviar);
    };
  }, []);

  if (!GOATCOUNTER_CODE) return null;

  return (
    <Script
      src="https://gc.zgo.at/count.js"
      data-goatcounter={`https://${GOATCOUNTER_CODE}.goatcounter.com/count`}
      strategy="afterInteractive"
    />
  );
}
