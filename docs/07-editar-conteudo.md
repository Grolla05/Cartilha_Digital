# 07 — Editar o conteúdo

← Anterior: [06 — Testes](06-testes.md) · [Índice](README.md)

> **Resumo:** quase tudo o que aparece escrito no site está em [lib/content.ts](../lib/content.ts). Edite lá, rode `npm test` e faça push: o site é republicado sozinho.

---

## 1. Onde fica cada coisa

**Tabela 1 — Conteúdo e arquivo**

| Conteúdo | Arquivo | Nome no código |
| --- | --- | --- |
| Links do menu | `lib/content.ts` | `navLinks` |
| Problemas e consequências | `lib/content.ts` | `problemas`, `consequencias` |
| Números de destaque, economia por área e indicadores financeiros | `lib/content.ts` | `destaquesNumeros`, `economiaPorArea`, `indicadoresFinanceiros` |
| Aulas e ODS | `lib/content.ts` | `aulas`, `ods` |
| Dicas por perfil e mito ou verdade | `lib/content.ts` | `papeis`, `mitos` |
| Plano em 3 passos, objetivos e indicadores | `lib/content.ts` | `passos`, `objetivos`, `indicadores` |
| Equipe e professora | `lib/content.ts` | `equipe`, `professora` |
| Opções do formulário | `lib/reporte.ts` | `tiposOcorrencia`, `vinculos` |
| Cores, fontes e estilos | `app/globals.css` | variáveis em `:root` |
| Título, descrição e prévia de compartilhamento | `app/layout.tsx` | `metadata` |
| Cabeçalho e rodapé | `components/Header.tsx`, `components/Footer.tsx` | — |

## 2. Trocar os números do cenário-exemplo

Os valores de kWh, R$ e payback vêm do cenário-exemplo da Entrega 01. Quando as medições reais do campus estiverem prontas:

1. Atualize `destaquesNumeros`, `economiaPorArea` e `indicadoresFinanceiros` em `lib/content.ts`.
2. Ajuste o texto da seção 2 que fala em “cenário-exemplo” em `components/sections/Numeros.tsx`.
3. Rode `npm test` e confira no `npm run dev`.

## 3. Cores

As cores usam um nome fixo (`Cor` em `lib/content.ts`): `red`, `yellow`, `green`, `blue`, `cream` e `ink`. Cada consequência tem cor própria em toda a cartilha: **no bolso** em vermelho, **no ambiente** em verde e **nas pessoas** em azul. Os cartões de ODS usam as cores oficiais da ONU.

## 4. Mudou uma opção do formulário?

Ao alterar `tiposOcorrencia` ou `vinculos` em `lib/reporte.ts`, atualize também a cor do tipo em `lib/email-template.ts` (`corTipo`) e os testes em `tests/reporte.test.ts`.
