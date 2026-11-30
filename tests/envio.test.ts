import { afterEach, describe, expect, it, vi } from "vitest";

const valido = { tipo: "Lâmpada queimada", vinculo: "Funcionário", local: "Praça de convivência, poste 4" };

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function carregar(chave = "") {
  vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_KEY", chave);
  vi.resetModules();
  return import("@/lib/envio");
}

describe("enviarReporte", () => {
  it("recusa e-mail sem domínio completo antes de enviar", async () => {
    const { enviarReporte } = await carregar("chave-teste");
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const r = await enviarReporte({ ...valido, email: "jose.manutencao@puc" });
    expect(r).toEqual({ ok: false, erro: "E-mail inválido." });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("finge sucesso e não envia quando o honeypot está preenchido", async () => {
    const { enviarReporte } = await carregar("chave-teste");
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    expect(await enviarReporte({ ...valido, site: "http://spam" })).toEqual({ ok: true });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("envia para a Web3Forms quando a chave existe", async () => {
    const { enviarReporte } = await carregar("chave-teste");
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }));
    expect(await enviarReporte({ ...valido, email: "jose@puc-campinas.edu.br" })).toEqual({ ok: true });
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    const body = JSON.parse(String(init?.body));
    expect(body.access_key).toBe("chave-teste");
    expect(body.replyto).toBe("jose@puc-campinas.edu.br");
    expect(body.Local).toBe("Praça de convivência, poste 4");
  });

  it("mostra erro quando a Web3Forms recusa", async () => {
    const { enviarReporte } = await carregar("chave-teste");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ success: false }), { status: 400 })
    );
    const r = await enviarReporte(valido);
    expect(r.ok).toBe(false);
  });

  it("usa a rota /api/reportar quando não há chave", async () => {
    const { enviarReporte } = await carregar("");
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    expect(await enviarReporte(valido)).toEqual({ ok: true });
    expect(fetchSpy.mock.calls[0][0]).toBe("/api/reportar");
  });

  it("avisa quando não há conexão", async () => {
    const { enviarReporte } = await carregar("chave-teste");
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
    const r = await enviarReporte(valido);
    expect(r).toEqual({ ok: false, erro: "Sem conexão. Confira a internet e tente de novo." });
  });
});
