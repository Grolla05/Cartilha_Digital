# Documentação do Campus Aceso

Bem-vindo à documentação da **Cartilha Digital Campus Aceso**, o site da campanha **“Esse poste precisa estar aceso agora?”** sobre o desperdício de energia na iluminação externa do Campus I da PUC-Campinas. Ela foi escrita em **módulos**: cada arquivo trata de um assunto e pode ser lido sozinho, mas a ordem numérica vai do produto ao código.

A documentação foi pensada para **qualquer leitor**. Sempre que um termo técnico aparece pela primeira vez, ele é explicado em linguagem do dia a dia.

> **Fonte da verdade:** o código em `app/`, `components/` e `lib/`, e os testes em `tests/`. Se algo aqui divergir do código, o código vale, e esta documentação deve ser corrigida.

---

## Por onde começar

A Tabela 1 sugere trilhas de leitura conforme o seu objetivo.

**Tabela 1 — Trilhas de leitura**

| Quem é você | O que quer | Leia, nesta ordem |
| --- | --- | --- |
| Leitor curioso ou professor | Entender a campanha e o que o site mostra | [01](01-visao-geral.md) |
| Quem vai editar textos e números | Trocar o conteúdo da cartilha sem quebrar nada | [01](01-visao-geral.md) → [07](07-editar-conteudo.md) |
| Quem recebe os reportes | Saber como o formulário chega no e-mail | [03](03-formulario-e-envio.md) |
| Quem acompanha os acessos | Ler o painel do GoatCounter | [04](04-metricas-goatcounter.md) |
| Desenvolvedor novo no time | Rodar, testar, alterar e publicar | [02](02-arquitetura.md) → [05](05-build-e-publicacao.md) → [06](06-testes.md) |

---

## Mapa dos módulos

### Parte I — Entender o produto

| # | Módulo | Do que trata |
| --- | --- | --- |
| 01 | [Visão geral](01-visao-geral.md) | O problema, o público, as seções do site e as tecnologias usadas |

### Parte II — Entender o código

| # | Módulo | Do que trata |
| --- | --- | --- |
| 02 | [Arquitetura](02-arquitetura.md) | Árvore do repositório, componentes e como uma visita percorre o site |
| 03 | [Formulário e envio](03-formulario-e-envio.md) | Campos, validação, anti-robô, **Web3Forms** no site publicado e Resend no servidor |
| 04 | [Métricas com GoatCounter](04-metricas-goatcounter.md) | O que é contado, eventos personalizados, tempo de permanência e como ler o painel |

### Parte III — Construir, testar e publicar

| # | Módulo | Do que trata |
| --- | --- | --- |
| 05 | [Build e publicação](05-build-e-publicacao.md) | Rodar localmente, variáveis de ambiente, GitHub Actions e GitHub Pages |
| 06 | [Testes](06-testes.md) | Vitest, o que cada suíte cobre e como rodar |
| 07 | [Editar o conteúdo](07-editar-conteudo.md) | Onde ficam textos, números, cores e a equipe |

---

## Convenções desta documentação

- **Código e nomes de arquivo** aparecem em `fonte monoespaçada`, por exemplo `lib/envio.ts`.
- **Links para o código** apontam para o arquivo no repositório, por exemplo [lib/content.ts](../lib/content.ts).
- **Diagramas** usam [Mermaid](https://mermaid.js.org/), que o GitHub desenha automaticamente.
- **Prints** do site publicado ficam em [prints/](prints/).
- Tudo em **português (pt-BR)**, como o código, os comentários e os textos do site.

## Outros documentos do repositório

| Documento | Para quê |
| --- | --- |
| [README.md](../README.md) | Cartão de boas-vindas do projeto (prints, links e equipe) |
| [.env.example](../.env.example) | Modelo das variáveis de ambiente |
| [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) | Validação e publicação no GitHub Pages |
