// Integração com GoatCounter (https://www.goatcounter.com).
// O código do site vem de NEXT_PUBLIC_GOATCOUNTER_CODE; sem ele, nada é carregado nem enviado.

type GoatCounter = {
  count: (vars: { path: string; title?: string; event?: boolean }) => void;
};

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

export const GOATCOUNTER_CODE = process.env.NEXT_PUBLIC_GOATCOUNTER_CODE ?? "";

/** Registra um evento personalizado (aparece no painel do GoatCounter como um "path"). */
export function trackEvent(path: string, title?: string) {
  if (typeof window === "undefined") return;
  window.goatcounter?.count({ path, title: title ?? path, event: true });
}

/** Agrupa o tempo de permanência em faixas, já que o GoatCounter só conta ocorrências. */
export function faixaDeTempo(segundos: number): string {
  if (segundos < 10) return "0-10s";
  if (segundos < 30) return "10-30s";
  if (segundos < 60) return "30s-1min";
  if (segundos < 180) return "1-3min";
  if (segundos < 300) return "3-5min";
  return "5min+";
}
