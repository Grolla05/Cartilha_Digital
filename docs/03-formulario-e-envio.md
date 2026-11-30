# 03 — Formulário e envio

← Anterior: [02 — Arquitetura](02-arquitetura.md) · [Índice](README.md) · Próximo: [04 — Métricas com GoatCounter](04-metricas-goatcounter.md)

> **Resumo:** no site publicado, o reporte sai do navegador direto para a **Web3Forms**, que entrega por e-mail para a equipe. Sem a chave da Web3Forms, o mesmo formulário usa a rota `/api/reportar` com a **Resend**, que só funciona com servidor.

![Formulário de reporte](prints/06_formulario.png)

---

## 1. Campos

Os campos e seus limites ficam em [lib/reporte.ts](../lib/reporte.ts).

**Tabela 1 — Campos do formulário**

| Campo | Obrigatório | Valores aceitos | Limite |
| --- | :---: | --- | --- |
| O que você viu? (`tipo`) | ✅ | Poste aceso de dia · Ponto escuro à noite · Lâmpada queimada · Luz acesa em sala ou laboratório vazio · Outro | — |
| Local (`local`) | ✅ | Texto livre | 200 |
| Data e horário (`quando`) | | Data e hora | 40 |
| Você é (`vinculo`) | ✅ | Aluno · Professor · Funcionário · Visitante | — |
| Detalhes (`descricao`) | | Texto livre | 2000 |
| Nome (`nome`) | | Texto livre | 100 |
| E-mail para retorno (`email`) | | E-mail válido | 150 |

Dá para reportar de forma anônima: só tipo, local e vínculo são exigidos.

## 2. Do clique ao e-mail

1. `Formulario.tsx` registra o evento `clique/enviar-reporte` no GoatCounter.
2. `enviarReporte()` em [lib/envio.ts](../lib/envio.ts) confere o **honeypot**: um campo invisível chamado `site`. Pessoas não o veem; robôs preenchem. Se vier preenchido, a função finge sucesso e não envia nada.
3. `validarReporte()` limpa espaços e confere os campos. Se algo estiver errado, a mensagem aparece no formulário e nada é enviado.
4. O reporte segue para a Web3Forms ou para `/api/reportar` (Tabela 2).
5. O formulário mostra “Reporte enviado. Obrigado por cuidar da luz do campus!” ou a mensagem de erro.

**Tabela 2 — Para onde o reporte vai**

| Situação | Destino | Quem envia o e-mail |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` definida (site publicado) | `https://api.web3forms.com/submit` | Web3Forms |
| Sem a chave (dev local ou hospedagem com servidor) | `/api/reportar` | Resend |

## 3. Web3Forms

A [Web3Forms](https://web3forms.com) recebe um POST em JSON e repassa por e-mail para o endereço cadastrado na chave. O envio monta:

| Campo enviado | Conteúdo |
| --- | --- |
| `access_key` | Chave pública da Web3Forms |
| `subject` | `[Campus Aceso] <tipo> · <local>` |
| `from_name` | `Campus Aceso` |
| `replyto` | E-mail de quem reportou, se informado |
| O que foi visto, Local, Data e horário, Quem reportou, Nome, E-mail, Detalhes | Os campos em português, com “Não informado” quando vazios |
| `message` | Resumo em texto gerado por `textoEmail()` |

> **A chave é pública por design.** Ela só entrega mensagens para o e-mail cadastrado nela, então pode ficar no código do site. Ela é configurada como **variável** (não segredo) do repositório: `WEB3FORMS_KEY` ([05](05-build-e-publicacao.md)).

Erros tratados:

| Situação | Mensagem ao visitante |
| --- | --- |
| Web3Forms recusa ou responde sem `success: true` | “Não foi possível enviar agora. Tente de novo.” |
| Sem internet | “Sem conexão. Confira a internet e tente de novo.” |

## 4. Resend (modo servidor)

A rota [app/api/reportar/route.ts](../app/api/reportar/route.ts) repete o honeypot e a validação e envia pela API da [Resend](https://resend.com), com e-mail em HTML gerado por `htmlEmail()` em [lib/email-template.ts](../lib/email-template.ts). Todo texto vindo do visitante é escapado antes de entrar no HTML.

| Variável | Uso |
| --- | --- |
| `RESEND_API_KEY` | Chave secreta da Resend (obrigatória) |
| `CONTACT_TO_EMAIL` | Quem recebe os reportes (obrigatória) |
| `CONTACT_FROM` | Remetente com domínio verificado (opcional) |

| Resposta | Quando |
| --- | --- |
| 200 | Enviado, ou honeypot preenchido |
| 400 | JSON inválido ou campo inválido |
| 502 | A Resend falhou |
| 503 | Variáveis da Resend ausentes |

> **Nunca** coloque a `RESEND_API_KEY` no código ou em variáveis `NEXT_PUBLIC_*`: ela iria parar no site público.
