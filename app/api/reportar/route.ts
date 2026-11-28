import { NextResponse } from "next/server";
import { validarReporte } from "@/lib/reporte";
import { assuntoEmail, htmlEmail, textoEmail } from "@/lib/email-template";

// Envia o reporte do formulário por e-mail usando a API da Resend (https://resend.com).
// Variáveis de ambiente:
//   RESEND_API_KEY    chave da API da Resend (obrigatória)
//   CONTACT_TO_EMAIL  e-mail que recebe os reportes (obrigatória)
//   CONTACT_FROM      remetente (opcional; padrão: onboarding@resend.dev, que só envia para o dono da conta Resend)

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  // Honeypot: campo invisível que só robôs preenchem. Finge sucesso.
  if (body && typeof body === "object" && (body as Record<string, unknown>).site) {
    return NextResponse.json({ ok: true });
  }

  const v = validarReporte(body);
  if (!v.ok) return NextResponse.json({ erro: v.erro }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Formulário: RESEND_API_KEY ou CONTACT_TO_EMAIL não configurados.");
    return NextResponse.json({ erro: "Envio indisponível no momento. Tente mais tarde." }, { status: 503 });
  }

  const r = v.data;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Campus Aceso <onboarding@resend.dev>",
      to: [to],
      reply_to: r.email || undefined,
      subject: assuntoEmail(r),
      html: htmlEmail(r, new Date()),
      text: textoEmail(r),
    }),
  });

  if (!res.ok) {
    console.error("Resend falhou:", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ erro: "Não foi possível enviar agora. Tente de novo." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
