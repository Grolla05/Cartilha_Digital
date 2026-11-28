import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/reportar/route";

describe("POST /api/reportar", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("retorna 400 para JSON inválido", async () => {
    const req = new Request("http://localhost/api/reportar", {
      method: "POST",
      body: "{json-invalido",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("retorna 200 silenciosamente quando honeypot está preenchido", async () => {
    const req = new Request("http://localhost/api/reportar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ site: "https://spam.example" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("retorna 400 quando faltam campos obrigatórios", async () => {
    const req = new Request("http://localhost/api/reportar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vinculo: "Aluno", tipo: "Outro", local: "" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ erro: "Informe o local." });
  });

  it("retorna 503 quando variáveis da Resend não estão configuradas", async () => {
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_TO_EMAIL;
    const req = new Request("http://localhost/api/reportar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        vinculo: "Aluno",
        tipo: "Poste aceso de dia",
        local: "Prédio H",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(503);
  });

  it("envia via Resend e retorna 200 quando configurado", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "destino@puc-campinas.edu.br";
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ id: "123" }), { status: 200 })
    );

    const req = new Request("http://localhost/api/reportar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        vinculo: "Aluno",
        tipo: "Poste aceso de dia",
        local: "Prédio H",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("retorna 502 se a API da Resend falhar", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "destino@puc-campinas.edu.br";
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("erro", { status: 500 }));

    const req = new Request("http://localhost/api/reportar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        vinculo: "Aluno",
        tipo: "Poste aceso de dia",
        local: "Prédio H",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(502);
  });
});
