# Campus Aceso · Cartilha Digital

Versão web (Next.js) da cartilha **"Esse poste precisa estar aceso agora?"**, Entrega 02 de Desenvolvimento Sustentável na Engenharia (PUC-Campinas, 2026).

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção (página estática)
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Textos, números, aulas, ODS, mitos, fontes, equipe | `lib/content.ts` |
| Link do formulário de reporte | `FORM_URL` em `lib/content.ts` |
| Cores, fontes e estilos (blocos 3D) | `app/globals.css` (tokens no `:root`) |
| Seções da página | `components/sections/*.tsx` |
| Menu e rodapé | `components/Header.tsx`, `components/Footer.tsx` |

## Formulário de reporte (e-mail)

A seção "Reporte um poste" envia os dados para `app/api/reportar/route.ts`, que manda um e-mail em HTML via [Resend](https://resend.com). Template em `lib/email-template.ts`.

Variáveis de ambiente (local: `.env.local`; Vercel: Settings › Environment Variables):

| Variável | O quê |
|---|---|
| `RESEND_API_KEY` | chave criada em resend.com › API Keys |
| `CONTACT_TO_EMAIL` | e-mail que recebe os reportes |
| `CONTACT_FROM` | opcional; remetente com domínio verificado na Resend |

Sem domínio verificado, a Resend só entrega para o e-mail dono da conta, então crie a conta Resend com o mesmo e-mail de `CONTACT_TO_EMAIL`.

Os números vêm do cenário-exemplo da Entrega 01. Quando chegarem as medições reais do campus, é só trocar em `lib/content.ts`.
