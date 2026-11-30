<div align="center">

<img src="app/icon.svg" alt="Logo do Campus Aceso" width="120">

# Campus Aceso · Cartilha Digital

**Esse poste precisa estar aceso agora? A campanha contra o desperdício de luz no Campus I da PUC-Campinas, em formato de site.**

[![CI & Deploy](https://github.com/Grolla05/Cartilha_Digital/actions/workflows/deploy.yml/badge.svg)](https://github.com/Grolla05/Cartilha_Digital/actions/workflows/deploy.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/linguagem-TypeScript-blue)
[![Web3Forms](https://img.shields.io/badge/formul%C3%A1rio-Web3Forms-orange)](https://web3forms.com)
[![GoatCounter](https://img.shields.io/badge/m%C3%A9tricas-GoatCounter-lightgrey)](https://www.goatcounter.com)
[![GitHub Pages](https://img.shields.io/badge/site-GitHub%20Pages-2ea44f)](https://grolla05.github.io/Cartilha_Digital/)

[**🌐 Acessar o site**](https://grolla05.github.io/Cartilha_Digital/) · [**📖 Documentação**](docs/README.md) · [**💡 Reportar um poste**](https://grolla05.github.io/Cartilha_Digital/#reportar)

</div>

---

## 👋 Bem-vindo

O **Campus Aceso** é a versão web da cartilha **“Esse poste precisa estar aceso agora?”**: mostra quanto custa deixar a iluminação externa acesa sem necessidade, liga o tema às aulas e aos ODS e dá a alunos, professores e funcionários um formulário para avisar onde há poste aceso de dia, ponto escuro ou lâmpada queimada. Feito para a Entrega 02 da disciplina *Desenvolvimento Sustentável na Engenharia* (PUC-Campinas, 2026).

## 📸 Telas

| Abertura | O problema |
| :---: | :---: |
| ![Abertura da cartilha](docs/prints/01_inicio.png) | ![Seção O problema](docs/prints/02_problema.png) |
| **Quanto isso pesa** | **Aulas e ODS** |
| ![Números do cenário-exemplo](docs/prints/03_numeros.png) | ![Aulas e ODS](docs/prints/04_aulas_ods.png) |
| **Faça a sua parte** | **Reporte um poste** |
| ![Dicas por perfil e mito ou verdade](docs/prints/05_sua_parte.png) | ![Formulário de reporte](docs/prints/06_formulario.png) |
| **O plano em 3 passos** | **No celular** |
| ![Plano e indicadores](docs/prints/07_plano.png) | <img src="docs/prints/08_celular.png" alt="Abertura no celular" width="260"> |

> Todos os prints estão em [docs/prints/](docs/prints/).

## ✨ Destaques

- Página única e responsiva, com visual de cartaz e animações que respeitam “reduzir movimento”
- Números do cenário-exemplo: **−72%** de consumo, cerca de **R$ 6.100 por mês** e retorno em **6 meses**
- Dicas por perfil (aluno, professor, funcionário) e cartões de **mito ou verdade**
- **Formulário de reporte** que chega por e-mail via **Web3Forms**, com validação e proteção anti-robô
- **Métricas com GoatCounter**, sem cookies: visitas, cliques em “Enviar reporte” e tempo na página
- Testado e publicado automaticamente no **GitHub Pages** a cada push

## 🚀 Começar

**Acessar:** abra <https://grolla05.github.io/Cartilha_Digital/> no computador ou no celular.

**Rodar localmente:** com Node.js 22 ou superior, rode `npm install` e depois `npm run dev`, e abra `http://localhost:3000`. Para o formulário e as métricas funcionarem, copie [.env.example](.env.example) para `.env.local`. O passo a passo está em [docs/05-build-e-publicacao.md](docs/05-build-e-publicacao.md).

## 📚 Documentação

Toda a parte técnica está em [**docs/**](docs/README.md), escrita para qualquer leitor: [visão geral](docs/01-visao-geral.md), [arquitetura](docs/02-arquitetura.md), [formulário e Web3Forms](docs/03-formulario-e-envio.md), [métricas com GoatCounter](docs/04-metricas-goatcounter.md), [build e publicação](docs/05-build-e-publicacao.md), [testes](docs/06-testes.md) e [como editar o conteúdo](docs/07-editar-conteudo.md).

## 👥 Equipe

| [<img src="https://github.com/Grolla05.png" width="80"><br>**Felipe Grolla Freitas**](https://github.com/Grolla05) | [<img src="https://github.com/gisalvagnini.png" width="80"><br>**Giovanna Lima Salvagnini**](https://github.com/gisalvagnini) | [<img src="https://github.com/Nogzzin.png" width="80"><br>**Guilherme Oliveira Nogueira**](https://github.com/Nogzzin) |
| :---: | :---: | :---: |
| [<img src="https://github.com/0chambo.png" width="80"><br>**Henrique Spadaccia Chambó**](https://github.com/0chambo) | **Luis Gustavo Salvetti Pedroso** | **Maria Angélica Martins Abreu** |

Orientação: Profª Ma. Biana Pelissari Gadanhoto.

<div align="center">

Feito para a disciplina de Desenvolvimento Sustentável na Engenharia · Engenharia de Controle e Automação · PUC-Campinas

</div>
