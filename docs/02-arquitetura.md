# 02 — Arquitetura

← Anterior: [01 — Visão geral](01-visao-geral.md) · [Índice](README.md) · Próximo: [03 — Formulário e envio](03-formulario-e-envio.md)

> **Princípio central:** o **conteúdo** (textos e números) fica em `lib/content.ts`, as **regras** (validação, envio, métricas) ficam em `lib/`, e os **componentes** só desenham. Trocar um número da cartilha não exige mexer em nenhum componente.

---

## 1. Árvore do repositório

```text
Cartilha_Digital/
├── app/
│   ├── layout.tsx              metadados, fontes, Open Graph e GoatCounter
│   ├── page.tsx                monta a página: cabeçalho, seções e rodapé
│   ├── not-found.tsx           página 404 em português
│   ├── globals.css             cores, tipografia e estilos de todas as seções
│   ├── icon.svg                favicon (lâmpada)
│   └── api/reportar/route.ts   rota de envio via Resend (só com servidor)
├── components/
│   ├── Header.tsx / Footer.tsx cabeçalho com menu e rodapé com a equipe
│   ├── Analytics.tsx           carrega o GoatCounter e mede o tempo na página
│   ├── Motion.tsx              animações compartilhadas (Framer Motion)
│   ├── Icons.tsx               ícones em SVG
│   ├── SectionTitle.tsx        título numerado das seções
│   └── sections/               uma seção da página por arquivo
├── lib/
│   ├── content.ts              todo o texto e os números da cartilha
│   ├── reporte.ts              campos e validação do formulário
│   ├── envio.ts                envio do reporte (Web3Forms ou /api/reportar)
│   ├── email-template.ts       assunto, HTML e texto do e-mail
│   └── analytics.ts            eventos e faixas de tempo do GoatCounter
├── public/                     QR codes do site e do Instagram
├── tests/                      testes automatizados (Vitest)
├── docs/                       esta documentação e os prints
├── .github/workflows/          CI e publicação no GitHub Pages
├── next.config.ts              exportação estática quando GITHUB_PAGES=true
└── vitest.config.ts            configuração dos testes
```

As pastas `.next/`, `out/` e `node_modules/` são geradas e ignoradas pelo Git.

## 2. Camadas

A Figura 1 mostra quem depende de quem.

```mermaid
flowchart TB
    subgraph P["Página"]
        L["app/layout.tsx"]
        PG["app/page.tsx"]
    end
    subgraph C["Componentes"]
        H["Header / Footer"]
        S["sections/*"]
        F["sections/Formulario.tsx"]
        A["Analytics.tsx"]
    end
    subgraph R["Regras e conteúdo (lib/)"]
        CT["content.ts"]
        RP["reporte.ts"]
        EV["envio.ts"]
        ET["email-template.ts"]
        AN["analytics.ts"]
    end
    subgraph X["Serviços externos"]
        W3["Web3Forms"]
        RS["Resend (via /api/reportar)"]
        GC["GoatCounter"]
    end
    L --> PG
    L --> A
    PG --> H
    PG --> S
    PG --> F
    H --> CT
    S --> CT
    F --> RP
    F --> EV
    F --> AN
    EV --> RP
    EV --> ET
    EV --> W3
    EV -. "sem chave Web3Forms" .-> RS
    A --> AN
    AN --> GC
```

**Figura 1 — Dependências entre página, componentes, regras e serviços**

## 3. Dois modos de execução

O mesmo código roda de dois jeitos, decididos em `next.config.ts`:

| Modo | Como ativa | Resultado | Formulário |
| --- | --- | --- | --- |
| **Estático** (produção) | `GITHUB_PAGES=true` | HTML pronto em `out/`, servido em `/Cartilha_Digital` | Web3Forms, direto do navegador |
| **Servidor** (local) | padrão do `npm run dev` | Next.js com rotas de API | `/api/reportar` com Resend, se não houver chave Web3Forms |

No modo estático o GitHub Pages só entrega arquivos; ele não executa a pasta `app/api`. Por isso o workflow apaga essa pasta antes do build ([05](05-build-e-publicacao.md)).

## 4. O caminho de uma visita

```mermaid
sequenceDiagram
    participant V as Visitante
    participant S as Site (GitHub Pages)
    participant G as GoatCounter
    participant W as Web3Forms
    participant E as E-mail da equipe
    V->>S: abre a página
    S->>G: conta a visualização
    V->>S: preenche e envia o reporte
    S->>G: evento clique/enviar-reporte
    S->>W: POST com os campos do reporte
    W->>E: entrega o e-mail
    W-->>S: success: true
    S-->>V: "Reporte enviado"
    V->>S: fecha ou troca de aba
    S->>G: evento tempo/<faixa>
```

**Figura 2 — Visita completa, do acesso ao reporte**
