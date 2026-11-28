import { describe, expect, it } from "vitest";
import { validarReporte, LIMITES } from "@/lib/reporte";
import { assuntoEmail, htmlEmail, textoEmail } from "@/lib/email-template";

describe("validarReporte", () => {
  it("aceita um reporte válido completo e remove espaços extras", () => {
    const res = validarReporte({
      nome: "  Maria Silva  ",
      email: "maria@puc-campinas.edu.br",
      vinculo: "Aluno",
      tipo: "Poste aceso de dia",
      local: " Estacionamento prédio H ",
      quando: "2026-11-28T14:30",
      descricao: "Dois postes acesos às 14h.",
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.nome).toBe("Maria Silva");
      expect(res.data.local).toBe("Estacionamento prédio H");
    }
  });

  it("aceita reporte anônimo sem nome, e-mail, data ou descrição", () => {
    const res = validarReporte({
      vinculo: "Visitante",
      tipo: "Lâmpada queimada",
      local: "Portaria principal",
    });

    expect(res.ok).toBe(true);
  });

  it("rejeita vínculo inválido", () => {
    const res = validarReporte({
      vinculo: "Desconhecido",
      tipo: "Poste aceso de dia",
      local: "Bloco A",
    });

    expect(res).toEqual({ ok: false, erro: "Escolha quem você é." });
  });

  it("rejeita tipo de ocorrência inválido", () => {
    const res = validarReporte({
      vinculo: "Aluno",
      tipo: "Outro inválido",
      local: "Bloco A",
    });

    expect(res).toEqual({ ok: false, erro: "Escolha o tipo de ocorrência." });
  });

  it("rejeita local vazio", () => {
    const res = validarReporte({
      vinculo: "Professor",
      tipo: "Ponto escuro à noite",
      local: "   ",
    });

    expect(res).toEqual({ ok: false, erro: "Informe o local." });
  });

  it("rejeita e-mail inválido quando informado", () => {
    const res = validarReporte({
      vinculo: "Funcionário",
      tipo: "Outro",
      local: "Biblioteca",
      email: "invalido@",
    });

    expect(res).toEqual({ ok: false, erro: "E-mail inválido." });
  });

  it("rejeita campos acima do limite de caracteres", () => {
    const res = validarReporte({
      vinculo: "Aluno",
      tipo: "Outro",
      local: "a".repeat(LIMITES.local + 1),
    });

    expect(res).toEqual({ ok: false, erro: 'Campo "local" muito longo.' });
  });
});

describe("email-template", () => {
  const base = {
    nome: "João <script>alert(1)</script>",
    email: "joao@exemplo.com",
    vinculo: "Aluno",
    tipo: "Poste aceso de dia",
    local: "Prédio H",
    quando: "2026-11-28T15:45",
    descricao: "Linha 1\nLinha 2",
  };

  it("gera assunto formatado dentro do limite", () => {
    expect(assuntoEmail(base)).toBe("[Campus Aceso] Poste aceso de dia · Prédio H");
  });

  it("escapa HTML perigoso no htmlEmail e formata data", () => {
    const html = htmlEmail(base, new Date("2026-11-28T18:00:00Z"));
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).toContain("28/11/2026, 15:45");
    expect(html).toContain("Linha 1<br>Linha 2");
  });

  it("gera textoEmail legível", () => {
    const txt = textoEmail(base);
    expect(txt).toContain("Tipo: Poste aceso de dia");
    expect(txt).toContain("Local: Prédio H");
    expect(txt).toContain("Quando: 28/11/2026, 15:45");
  });
});
