# 06 — Testes

← Anterior: [05 — Build e publicação](05-build-e-publicacao.md) · [Índice](README.md) · Próximo: [07 — Editar o conteúdo](07-editar-conteudo.md)

> **Resumo:** 35 testes com [Vitest](https://vitest.dev) e Testing Library, rodando em `jsdom` (um navegador simulado). Rodam no CI a cada push e pull request.

---

## 1. Rodar

```bash
npm test            # uma vez
npm run test:watch  # a cada alteração
```

A configuração fica em [vitest.config.ts](../vitest.config.ts) e o preparo comum em [tests/setup.ts](../tests/setup.ts).

## 2. Suítes

**Tabela 1 — O que cada arquivo cobre**

| Arquivo | Testes | Cobre |
| --- | :---: | --- |
| [tests/reporte.test.ts](../tests/reporte.test.ts) | 10 | Validação dos campos (válido, anônimo, vínculo, tipo, local, e-mail, limites) e o template de e-mail (assunto, HTML escapado, texto) |
| [tests/envio.test.ts](../tests/envio.test.ts) | 6 | Envio pela Web3Forms, recusa da Web3Forms, fallback para `/api/reportar`, honeypot, e-mail inválido e falta de conexão |
| [tests/api-reportar.test.ts](../tests/api-reportar.test.ts) | 6 | Rota `/api/reportar`: 400, honeypot, 503 sem Resend, 200 e 502 |
| [tests/analytics.test.ts](../tests/analytics.test.ts) | 9 | `faixaDeTempo()` nas 7 fronteiras de faixa e `trackEvent()` com e sem GoatCounter carregado |
| [tests/ui.test.tsx](../tests/ui.test.tsx) | 4 | Página inteira, menu do celular, abas de perfil e mito ou verdade, envio do formulário |

> O teste da rota de API é removido no build do GitHub Pages junto com a pasta `app/api`, porque a rota não existe no site estático.

## 3. Ao mudar o código

| Se você mexer em | Rode e atualize |
| --- | --- |
| `lib/reporte.ts` ou `lib/email-template.ts` | `tests/reporte.test.ts` |
| `lib/envio.ts` | `tests/envio.test.ts` |
| `app/api/reportar/route.ts` | `tests/api-reportar.test.ts` |
| `lib/analytics.ts` ou `components/Analytics.tsx` | `tests/analytics.test.ts` |
| Qualquer componente | `tests/ui.test.tsx` |
