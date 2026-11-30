# 05 — Build e publicação

← Anterior: [04 — Métricas com GoatCounter](04-metricas-goatcounter.md) · [Índice](README.md) · Próximo: [06 — Testes](06-testes.md)

> **Resumo:** todo push na `main` é testado e, se passar, vira o site em <https://grolla05.github.io/Cartilha_Digital/>. Localmente basta `npm install` e `npm run dev`.

---

## 1. Rodar localmente

Requer **Node.js 22** ou superior.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

**Tabela 1 — Comandos**

| Comando | Uso |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm test` | Testes automatizados ([06](06-testes.md)) |
| `npm run test:watch` | Testes em modo contínuo |
| `npx tsc --noEmit` | Verificação de tipos TypeScript |
| `npm run build` | Build de produção (modo servidor) |
| `npm start` | Serve o build de produção |

## 2. Variáveis de ambiente

Copie [.env.example](../.env.example) para `.env.local` e preencha só o que for usar.

**Tabela 2 — Variáveis**

| Variável | Onde | Pública? | Uso |
| --- | --- | :---: | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | `.env.local` ou variável `WEB3FORMS_KEY` no GitHub | Sim | Envio do formulário pela Web3Forms |
| `NEXT_PUBLIC_GOATCOUNTER_CODE` | `.env.local` ou variável `GOATCOUNTER_CODE` no GitHub | Sim | Contagem de acessos |
| `RESEND_API_KEY` | só `.env.local` / servidor | **Não** | Envio pela rota `/api/reportar` |
| `CONTACT_TO_EMAIL` | só `.env.local` / servidor | Não | Quem recebe os reportes via Resend |
| `CONTACT_FROM` | só `.env.local` / servidor | Não | Remetente verificado na Resend (opcional) |
| `GITHUB_PAGES` | definida pelo workflow | — | Liga a exportação estática |

Variáveis `NEXT_PUBLIC_*` são copiadas para dentro do site no build: qualquer visitante pode lê-las. Por isso só valores públicos usam esse prefixo.

## 3. GitHub Actions

O workflow [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) roda em push e pull request para a `main` e também manualmente pela aba **Actions**.

```mermaid
flowchart LR
    A["test<br/>tsc + vitest + build"] --> B["build<br/>exportação estática"]
    B --> C["deploy<br/>GitHub Pages"]
```

| Job | O que faz | Em pull request |
| --- | --- | :---: |
| `test` | `npm ci`, `npx tsc --noEmit`, `npm test`, `npm run build` | ✅ |
| `build` | Com `GITHUB_PAGES=true` e as variáveis do repositório, apaga `app/api` e `tests/api-reportar.test.ts` e gera `out/` | — |
| `deploy` | Publica `out/` no GitHub Pages | — |

## 4. Configurar o repositório

1. **Settings → Pages → Build and deployment → Source:** GitHub Actions.
2. **Settings → Secrets and variables → Actions → Variables:**

| Variável | Valor |
| --- | --- |
| `WEB3FORMS_KEY` | Access Key da Web3Forms |
| `GOATCOUNTER_CODE` | Código do site no GoatCounter (o que vem antes de `.goatcounter.com`) |

Depois de mudar uma variável, rode o workflow de novo: os valores só entram no site no build.

## 5. Detalhes do GitHub Pages

- O site fica em `/Cartilha_Digital`, então `next.config.ts` define `basePath: "/Cartilha_Digital"` e imagens sem otimização.
- O Pages guarda o HTML em cache por até 10 minutos. Depois de publicar, uma aba antiga pode mostrar a versão anterior por esse tempo.
