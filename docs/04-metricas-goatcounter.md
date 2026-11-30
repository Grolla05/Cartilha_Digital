# 04 — Métricas com GoatCounter

← Anterior: [03 — Formulário e envio](03-formulario-e-envio.md) · [Índice](README.md) · Próximo: [05 — Build e publicação](05-build-e-publicacao.md)

> **Resumo:** o [GoatCounter](https://www.goatcounter.com) conta os acessos ao site sem cookies e sem guardar dados pessoais. Além das visualizações, o site envia dois eventos próprios: o clique em “Enviar reporte” e a faixa de tempo que a pessoa ficou na página.

---

## 1. Como é ligado

| Peça | Arquivo | Papel |
| --- | --- | --- |
| Código do site | variável `GOATCOUNTER_CODE` do repositório → `NEXT_PUBLIC_GOATCOUNTER_CODE` no build | Diz para qual painel os dados vão |
| Script | [components/Analytics.tsx](../components/Analytics.tsx) | Carrega `https://gc.zgo.at/count.js` apontando para `https://<código>.goatcounter.com/count` |
| Eventos | [lib/analytics.ts](../lib/analytics.ts) | `trackEvent()` e `faixaDeTempo()` |

Sem o código definido, o script não é carregado e nenhum dado sai do navegador. Por isso `npm run dev` não conta acessos, a menos que a variável exista no `.env.local`.

## 2. O que aparece no painel

**Tabela 1 — Caminhos registrados**

| Caminho no painel | Tipo | Quando é registrado |
| --- | --- | --- |
| `/Cartilha_Digital/` | Visualização | Ao abrir a página |
| `clique/enviar-reporte` | Evento | Ao clicar em “Enviar reporte”, antes do envio |
| `tempo/0-10s` · `tempo/10-30s` · `tempo/30s-1min` · `tempo/1-3min` · `tempo/3-5min` · `tempo/5min+` | Evento | Uma vez por visita, ao fechar ou esconder a aba |

O GoatCounter só conta ocorrências, então o tempo é agrupado em faixas. Só conta o tempo em que a aba esteve **visível**: se a pessoa troca de aba, o relógio pausa.

## 3. Como ler os números

| Pergunta | Onde olhar |
| --- | --- |
| Quantas pessoas abriram a cartilha? | Visualizações de `/Cartilha_Digital/` |
| Quantas tentaram reportar? | `clique/enviar-reporte` |
| Taxa de reporte | `clique/enviar-reporte` ÷ visualizações |
| As pessoas leram ou saíram logo? | Distribuição dos `tempo/*` (a cartilha leva cerca de 5 min) |
| De onde vieram? | Abas de origem (referrer), navegador, sistema e tamanho de tela do GoatCounter |

> **Cuidado:** o clique conta a **tentativa**. Os reportes que de fato chegaram são os e-mails recebidos pela Web3Forms ([03](03-formulario-e-envio.md)).

## 4. Privacidade e robôs

- Sem cookies e sem banner de consentimento.
- O GoatCounter descarta acessos de robôs automaticamente; visitas humanas aparecem com `b=0` na requisição.
- Acessos de teste ou simulações aparecem no painel como acessos reais. Antes de usar os números como resultado da campanha, descarte o período de testes.
