# 01 — Visão geral

[Índice](README.md) · Próximo: [02 — Arquitetura](02-arquitetura.md)

> **Em uma frase:** uma cartilha web que mostra quanto custa deixar a luz do campus acesa sem necessidade e dá a qualquer pessoa um jeito rápido de avisar onde isso acontece.

---

## 1. O problema

No Campus I da PUC-Campinas há postes acesos em plena luz do dia, pontos escuros à noite e salas vazias com a luz ligada. Cada caso parece pequeno, mas somado vira conta de energia, emissão e lâmpadas com mercúrio descartadas.

A cartilha foi criada para a **Entrega 02** da disciplina *Desenvolvimento Sustentável na Engenharia* (Engenharia de Controle e Automação, 2026) e transforma a análise da Entrega 01 em uma campanha de conscientização.

## 2. Público

| Público | O que encontra |
| --- | --- |
| Alunos | O que fazer ao ver um poste aceso de dia ou um ponto escuro |
| Professores | Como dar exemplo em sala e no laboratório |
| Funcionários | A rotina de conferência e o papel da manutenção |

## 3. O que o site mostra

A página é única e rola de cima para baixo. A Tabela 1 lista as seções na ordem em que aparecem.

**Tabela 1 — Seções da página**

| # | Seção | Âncora | Componente | Print |
| --- | --- | --- | --- | --- |
| — | Abertura com a pergunta da campanha | `#topo` | `components/sections/Hero.tsx` | [01_inicio](prints/01_inicio.png) |
| 1 | O problema e suas consequências | `#problema` | `components/sections/Problema.tsx` | [02_problema](prints/02_problema.png) |
| 2 | Quanto isso pesa (kWh, R$, payback) | `#numeros` | `components/sections/Numeros.tsx` | [03_numeros](prints/03_numeros.png) |
| 3 | Da sala de aula para o campus (aulas e ODS) | `#aulas` | `components/sections/Aulas.tsx` | [04_aulas_ods](prints/04_aulas_ods.png) |
| 4 | Faça a sua parte (perfis e mito ou verdade) | `#sua-parte` | `components/sections/SuaParte.tsx` | [05_sua_parte](prints/05_sua_parte.png) |
| ! | Reporte um poste (formulário) | `#reportar` | `components/sections/Formulario.tsx` | [06_formulario](prints/06_formulario.png) |
| 5–6 | O plano em 3 passos e indicadores | `#plano` | `components/sections/Plano.tsx` | [07_plano](prints/07_plano.png) |

Os números da seção 2 vêm do **cenário-exemplo** da Entrega 01 e serão trocados pelas medições reais do campus.

## 4. Tecnologias

| Camada | Tecnologia | Para quê |
| --- | --- | --- |
| Interface | [Next.js 16](https://nextjs.org), React 19 e TypeScript | Montar a página e gerar o site estático |
| Animações | [Framer Motion](https://motion.dev) | Entradas, abas e cartões de mito ou verdade; respeita “reduzir movimento” |
| Formulário | [Web3Forms](https://web3forms.com) | Entregar os reportes por e-mail no site publicado ([03](03-formulario-e-envio.md)) |
| Formulário (servidor) | [Resend](https://resend.com) | Alternativa para rodar localmente ou com servidor |
| Métricas | [GoatCounter](https://www.goatcounter.com) | Contar acessos sem cookies ([04](04-metricas-goatcounter.md)) |
| Testes | [Vitest](https://vitest.dev) e Testing Library | Validar regras e telas ([06](06-testes.md)) |
| Hospedagem | GitHub Pages + GitHub Actions | Publicar a cada push na `main` ([05](05-build-e-publicacao.md)) |

## 5. Materiais de divulgação

A pasta `public/` guarda dois QR codes para cartazes e redes sociais:

| Arquivo | Aponta para |
| --- | --- |
| `public/qrcode_site.png` | O site publicado |
| `public/qrcode-instagram.png` | O Instagram da campanha |

## 6. Acessibilidade

- Link “Pular para o conteúdo”, visível ao navegar pelo teclado.
- Página 404 em português (`app/not-found.tsx`).
- Botão “Reportar” sempre visível no cabeçalho, também no celular.
- Animações desligadas para quem ativa “reduzir movimento” no sistema.
- Prévia com título e descrição ao compartilhar o link (Open Graph).
