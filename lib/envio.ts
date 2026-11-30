// Envio do reporte a partir do navegador.
// - Com NEXT_PUBLIC_WEB3FORMS_KEY (site estático no GitHub Pages): envia direto para a Web3Forms,
//   que repassa por e-mail. A chave é pública por design: só envia para o e-mail cadastrado nela.
// - Sem a chave (dev local ou hospedagem com servidor): usa a rota /api/reportar (Resend).

import { validarReporte } from "./reporte";
import { assuntoEmail, textoEmail } from "./email-template";

export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export type ResultadoEnvio = { ok: true } | { ok: false; erro: string };

export async function enviarReporte(dados: Record<string, unknown>): Promise<ResultadoEnvio> {
  // Honeypot: só robôs preenchem o campo invisível. Finge sucesso sem enviar.
  if (typeof dados.site === "string" && dados.site.trim()) return { ok: true };

  const v = validarReporte(dados);
  if (!v.ok) return v;
  const r = v.data;

  try {
    if (WEB3FORMS_KEY) {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: assuntoEmail(r),
          from_name: "Campus Aceso",
          ...(r.email ? { replyto: r.email } : {}),
          "O que foi visto": r.tipo,
          Local: r.local,
          "Data e horário": r.quando || "Não informado",
          "Quem reportou": r.vinculo,
          Nome: r.nome || "Não informado",
          "E-mail": r.email || "Não informado",
          Detalhes: r.descricao || "Sem descrição",
          message: textoEmail(r),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) return { ok: false, erro: "Não foi possível enviar agora. Tente de novo." };
      return { ok: true };
    }

    const res = await fetch("/api/reportar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(r),
    });
    const json = (await res.json().catch(() => ({}))) as { erro?: string };
    if (!res.ok) return { ok: false, erro: json.erro || "Não foi possível enviar." };
    return { ok: true };
  } catch {
    return { ok: false, erro: "Sem conexão. Confira a internet e tente de novo." };
  }
}
