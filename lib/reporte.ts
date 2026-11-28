// Campos do formulário de reporte, compartilhados entre o site e a rota da API.

export const vinculos = ["Aluno", "Professor", "Funcionário", "Visitante"] as const;

export const tiposOcorrencia = [
  "Poste aceso de dia",
  "Ponto escuro à noite",
  "Lâmpada queimada",
  "Luz acesa em sala ou laboratório vazio",
  "Outro",
] as const;

export type Reporte = {
  nome: string;
  email: string;
  vinculo: string;
  tipo: string;
  local: string;
  quando: string;
  descricao: string;
};

export const LIMITES = {
  nome: 100,
  email: 150,
  local: 200,
  quando: 40,
  descricao: 2000,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Valida e normaliza. Retorna o reporte limpo ou a mensagem de erro.
export function validarReporte(input: unknown): { ok: true; data: Reporte } | { ok: false; erro: string } {
  if (!input || typeof input !== "object") return { ok: false, erro: "Dados inválidos." };
  const o = input as Record<string, unknown>;
  const s = (k: string) => (typeof o[k] === "string" ? (o[k] as string).trim() : "");

  const data: Reporte = {
    nome: s("nome"),
    email: s("email"),
    vinculo: s("vinculo"),
    tipo: s("tipo"),
    local: s("local"),
    quando: s("quando"),
    descricao: s("descricao"),
  };

  if (!(vinculos as readonly string[]).includes(data.vinculo)) return { ok: false, erro: "Escolha quem você é." };
  if (!(tiposOcorrencia as readonly string[]).includes(data.tipo))
    return { ok: false, erro: "Escolha o tipo de ocorrência." };
  if (!data.local) return { ok: false, erro: "Informe o local." };
  if (data.email && !EMAIL_RE.test(data.email)) return { ok: false, erro: "E-mail inválido." };

  for (const [k, max] of Object.entries(LIMITES)) {
    if (data[k as keyof Reporte].length > max) return { ok: false, erro: `Campo "${k}" muito longo.` };
  }

  return { ok: true, data };
}
