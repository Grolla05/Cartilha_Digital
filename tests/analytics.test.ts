import { afterEach, describe, expect, it, vi } from "vitest";
import { faixaDeTempo, trackEvent } from "@/lib/analytics";

describe("faixaDeTempo", () => {
  it.each([
    [0, "0-10s"],
    [9.9, "0-10s"],
    [10, "10-30s"],
    [45, "30s-1min"],
    [60, "1-3min"],
    [200, "3-5min"],
    [300, "5min+"],
  ])("%s s → %s", (s, faixa) => {
    expect(faixaDeTempo(s)).toBe(faixa);
  });
});

describe("trackEvent", () => {
  afterEach(() => {
    delete window.goatcounter;
  });

  it("não quebra sem GoatCounter carregado", () => {
    expect(() => trackEvent("clique/x")).not.toThrow();
  });

  it("envia evento ao GoatCounter quando disponível", () => {
    const count = vi.fn();
    window.goatcounter = { count };
    trackEvent("clique/enviar-reporte", "Clique: Enviar reporte");
    expect(count).toHaveBeenCalledWith({
      path: "clique/enviar-reporte",
      title: "Clique: Enviar reporte",
      event: true,
    });
  });
});
