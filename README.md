# 💡 Campus Aceso · Cartilha Digital

[![Deploy no GitHub Pages](https://github.com/Grolla05/Cartilha_Digital/actions/workflows/deploy.yml/badge.svg)](https://github.com/Grolla05/Cartilha_Digital/actions/workflows/deploy.yml)
[![Acessar o site](https://img.shields.io/badge/site-GitHub%20Pages-2ea44f)](https://grolla05.github.io/Cartilha_Digital/)

> **Em resumo:** versão web da cartilha **“Esse poste precisa estar aceso agora?”**, criada para a Entrega 02 de Desenvolvimento Sustentável na Engenharia (PUC-Campinas, 2026). O site é exportado como conteúdo estático e publicado no **GitHub Pages**.

---

## 1. Sobre o projeto

A cartilha apresenta o impacto da iluminação do campus, reúne dados e orientações e incentiva a comunidade a observar pontos que precisam de manutenção.

| Informação | Detalhe |
|---|---|
| Aplicação | Site estático, responsivo |
| Framework | Next.js, React e TypeScript |
| Animações | Framer Motion |
| Hospedagem | GitHub Pages |
| Repositório | [Grolla05/Cartilha_Digital](https://github.com/Grolla05/Cartilha_Digital) |

---

## 2. Executar localmente

Requer Node.js 22 ou superior.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` para visualizar o site durante o desenvolvimento.

| Comando | Uso |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm test` | Executa os testes automatizados |
| `npx tsc --noEmit` | Verifica os tipos TypeScript |
| `npm run build` | Gera o build de produção local |

---

## 3. Publicação no GitHub Pages

O workflow em `.github/workflows/deploy.yml` valida o código e publica o site quando há push para `main`. Também pode ser iniciado manualmente pela aba **Actions** do GitHub.

Para que o Pages use o workflow, configure o repositório em **Settings → Pages → Build and deployment → GitHub Actions**.

O build de publicação usa exportação estática e configura o caminho `/Cartilha_Digital`, correspondente ao nome do repositório. O artefato é gerado em `out/` e enviado ao GitHub Pages pelo workflow.

### Limite do formulário

O GitHub Pages hospeda arquivos estáticos e não executa rotas de API do Next.js. Por isso, o envio por e-mail do formulário de reporte não está disponível na versão publicada no Pages. A rota `app/api/reportar/route.ts` e as variáveis de ambiente servem apenas para execução em um ambiente com suporte a servidor; não coloque chaves secretas no código ou no site estático.

---

## 4. Onde alterar o conteúdo

| Conteúdo | Arquivo |
|---|---|
| Textos, números, aulas, ODS, mitos, fontes e equipe | `lib/content.ts` |
| Cores, fontes e estilos | `app/globals.css` |
| Seções da página | `components/sections/` |
| Cabeçalho e rodapé | `components/Header.tsx`, `components/Footer.tsx` |
| Metadados e configuração da página | `app/layout.tsx`, `next.config.ts` |

Os números exibidos vêm do cenário-exemplo da Entrega 01. Quando as medições reais do campus estiverem disponíveis, atualize os valores em `lib/content.ts`.

---

## 5. Estrutura do projeto

```text
app/                    página, estilos globais e rota de API local
components/             componentes compartilhados e seções
lib/                    conteúdo, validação e template de e-mail
public/                 arquivos estáticos, como o QR Code
tests/                  testes automatizados
.github/workflows/      validação e publicação no GitHub Pages
```

---

## 6. Formulário em ambiente com servidor

Para executar e testar a rota de reporte localmente, copie `.env.example` para `.env.local` e configure:

| Variável | Descrição |
|---|---|
| `RESEND_API_KEY` | Chave de API da conta Resend |
| `CONTACT_TO_EMAIL` | Endereço que recebe os reportes |
| `CONTACT_FROM` | Opcional; remetente com domínio verificado |

A rota envia o conteúdo por meio da [Resend](https://resend.com). Sem domínio verificado, o serviço limita o envio ao endereço proprietário da conta. Essas configurações não habilitam o formulário no GitHub Pages.
