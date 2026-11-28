import type { Reporte } from "./reporte";

const esc = (v: string) =>
  v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function formatarQuando(v: string): string {
  if (!v) return "Não informado";
  // datetime-local chega sem fuso ("2026-11-28T12:30"): formata o texto direto,
  // sem converter para Date, para não deslocar o horário no servidor (UTC).
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  return m ? `${m[3]}/${m[2]}/${m[1]}, ${m[4]}:${m[5]}` : v;
}

const corTipo: Record<string, string> = {
  "Poste aceso de dia": "#FFD400",
  "Ponto escuro à noite": "#3B48A6",
  "Lâmpada queimada": "#E3141D",
  "Luz acesa em sala ou laboratório vazio": "#178A2C",
  Outro: "#141414",
};

export function assuntoEmail(r: Reporte) {
  return `[Campus Aceso] ${r.tipo} · ${r.local}`.slice(0, 150);
}

export function htmlEmail(r: Reporte, recebidoEm: Date): string {
  const cor = corTipo[r.tipo] ?? "#141414";
  const corTexto = cor === "#FFD400" ? "#141414" : "#FFFFFF";
  const linha = (rotulo: string, valor: string) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;width:150px;vertical-align:top;font-size:13px;font-weight:700;color:#555555;text-transform:uppercase;letter-spacing:0.5px;">${rotulo}</td>
      <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:15px;color:#141414;">${valor}</td>
    </tr>`;

  const descricao = r.descricao ? esc(r.descricao).replace(/\n/g, "<br>") : "<em style=\"color:#777777\">Sem descrição</em>";
  const contato = r.email ? `<a href="mailto:${esc(r.email)}" style="color:#3B48A6;">${esc(r.email)}</a>` : "Não informado";

  return `<!doctype html>
<html lang="pt-BR">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Novo reporte</title></head>
<body style="margin:0;padding:0;background:#F2F2F2;font-family:Arial,Helvetica,sans-serif;color:#141414;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2F2F2;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border:3px solid #141414;">
        <tr>
          <td style="background:#FFD400;padding:24px 28px;border-bottom:3px solid #141414;">
            <div style="font-size:12px;font-weight:700;letter-spacing:1px;color:#141414;">CAMPUS ACESO · NOVO REPORTE</div>
            <div style="font-size:26px;font-weight:900;color:#15722A;text-transform:uppercase;margin-top:6px;line-height:1.1;">Esse poste precisa estar aceso agora?</div>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 28px 8px;">
            <span style="display:inline-block;background:${cor};color:${corTexto};font-weight:700;font-size:14px;text-transform:uppercase;padding:6px 14px;">${esc(r.tipo)}</span>
            <div style="font-size:20px;font-weight:700;margin-top:14px;">${esc(r.local)}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 28px 8px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              ${linha("Quando", esc(formatarQuando(r.quando)))}
              ${linha("Vínculo", esc(r.vinculo))}
              ${linha("Nome", r.nome ? esc(r.nome) : "Anônimo")}
              ${linha("E-mail", contato)}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 28px 28px;">
            <div style="font-size:13px;font-weight:700;color:#555555;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Descrição</div>
            <div style="background:#F4EEE6;padding:16px;font-size:15px;line-height:1.6;">${descricao}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
              <td style="height:10px;background:#E3141D;"></td><td style="height:10px;background:#FFD400;"></td>
              <td style="height:10px;background:#1E9A33;"></td><td style="height:10px;background:#3B48A6;"></td>
            </tr></table>
          </td>
        </tr>
        <tr>
          <td style="background:#141414;color:#CCCCCC;padding:16px 28px;font-size:12px;line-height:1.5;">
            Recebido em ${esc(recebidoEm.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }))} pelo formulário da Cartilha Digital.<br>
            Desenvolvimento Sustentável na Engenharia · PUC-Campinas
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function textoEmail(r: Reporte): string {
  return [
    `Novo reporte · Campus Aceso`,
    ``,
    `Tipo: ${r.tipo}`,
    `Local: ${r.local}`,
    `Quando: ${formatarQuando(r.quando)}`,
    `Vínculo: ${r.vinculo}`,
    `Nome: ${r.nome || "Anônimo"}`,
    `E-mail: ${r.email || "Não informado"}`,
    ``,
    `Descrição:`,
    r.descricao || "(sem descrição)",
  ].join("\n");
}
