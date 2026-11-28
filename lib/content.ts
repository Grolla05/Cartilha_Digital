// Todo o conteúdo da cartilha (Entrega 02) em um só lugar.
// Números vêm do cenário-exemplo; troque aqui quando houver medições reais.

export type Cor = "red" | "yellow" | "green" | "blue" | "cream" | "ink";

export const navLinks = [
  { href: "#problema", label: "O problema" },
  { href: "#numeros", label: "Números" },
  { href: "#aulas", label: "Aulas e ODS" },
  { href: "#sua-parte", label: "Faça sua parte" },
  { href: "#reportar", label: "Reportar" },
  { href: "#plano", label: "O plano" },
];

// Âncora da seção do formulário de reporte (components/sections/Formulario.tsx).
export const FORM_URL = "#reportar";

export const problemas: { titulo: string; texto: string; cor: Cor; icone: "sol" | "raio" | "lua" }[] = [
  {
    titulo: "Poste aceso ao meio-dia",
    texto: "A luz fica ligada sem ninguém precisar dela. Acontece antes e depois das aulas também.",
    cor: "yellow",
    icone: "sol",
  },
  {
    titulo: "Lâmpada que gasta demais",
    texto: "Modelos antigos gastam bem mais energia que um LED para iluminar o mesmo lugar.",
    cor: "green",
    icone: "raio",
  },
  {
    titulo: "Caminho escuro à noite",
    texto: "Enquanto sobra luz num canto, falta em outro, justo por onde as pessoas passam.",
    cor: "blue",
    icone: "lua",
  },
];

export const consequencias: { tag: string; cor: Cor; texto: string; destaque?: string; resto?: string }[] = [
  {
    tag: "No bolso",
    cor: "red",
    texto: "A luz externa fica acesa muitas horas, e parte delas cai no ",
    destaque: "horário de ponta (18h às 21h)",
    resto: ", quando a energia custa mais.",
  },
  {
    tag: "No ambiente",
    cor: "green",
    texto:
      "Gastar energia é uma alteração ambiental causada pela atividade humana. Lâmpadas antigas ainda geram resíduo com mercúrio.",
  },
  {
    tag: "Nas pessoas",
    cor: "blue",
    texto:
      "Quem sai à noite precisa de caminho bem iluminado. Excesso num lugar e escuridão em outro mostram falta de planejamento.",
  },
];

export const destaquesNumeros: { valor: string; texto: string; cor: Cor }[] = [
  { valor: "8.532", texto: "kWh por mês gastos hoje na iluminação externa", cor: "yellow" },
  { valor: "2.422", texto: "kWh por mês depois de trocar por LED e automatizar", cor: "green" },
  { valor: "−72%", texto: "de consumo, sem apagar os caminhos principais", cor: "red" },
];

export const economiaPorArea = [
  { area: "Estacionamentos", antes: 3600, depois: 1020, reducao: "−72%" },
  { area: "Praças de convivência", antes: 2160, depois: 495, reducao: "−77%" },
  { area: "Vias e calçadas", antes: 1620, depois: 648, reducao: "−60%" },
  { area: "Passarelas e corredores", antes: 1152, depois: 259, reducao: "−78%" },
];

export const indicadoresFinanceiros: { simbolo: string; titulo: string; texto: string; corSimbolo: string }[] = [
  { simbolo: "R$", titulo: "~6.100 por mês", texto: "de economia estimada na conta de energia.", corSimbolo: "var(--red-text)" },
  {
    simbolo: "6",
    titulo: "Meses para se pagar",
    texto: "investimento de cerca de R$ 35 mil, com retorno rápido (payback).",
    corSimbolo: "var(--green-text)",
  },
  {
    simbolo: "4×",
    titulo: "Vale mais às 18h",
    texto: "um kWh poupado no horário de ponta rende cerca de quatro vezes mais.",
    corSimbolo: "var(--blue)",
  },
];

export const aulas: { n: string; titulo: string; texto: string; cor: Cor }[] = [
  { n: "01", titulo: "Sustentabilidade e ODS", texto: "Engenharia boa resolve o problema sem desperdiçar recurso.", cor: "red" },
  {
    n: "02",
    titulo: "Impacto ambiental",
    texto: "Diagnosticar, avaliar impactos, agir e monitorar. Foi o passo a passo do nosso projeto.",
    cor: "blue",
  },
  { n: "03", titulo: "Medir antes de decidir", texto: "Contamos pontos de luz e horas ligadas para decidir com dados.", cor: "green" },
  {
    n: "04",
    titulo: "Resíduos e logística reversa",
    texto: "Lâmpada com mercúrio volta para a coleta, não vai para o lixo comum.",
    cor: "red",
  },
  { n: "05", titulo: "Atmosfera e clima", texto: "Menos energia gasta significa menos emissão ligada à geração.", cor: "blue" },
  { n: "06", titulo: "ESG e custo total", texto: "Olhar o custo ao longo da vida útil, não só o preço da obra.", cor: "green" },
  { n: "07", titulo: "Eficiência energética", texto: "Fazer a mesma coisa gastando menos: LED, sensores e automação.", cor: "red" },
];

export const ods = [
  { n: 7, titulo: "Energia limpa e acessível", texto: "gastar menos energia", bg: "#FCC30B", sombra: "#B88D00", fg: "#141414" },
  { n: 9, titulo: "Inovação e infraestrutura", texto: "automação e Solar Points", bg: "#C24A10", sombra: "#7F2F08", fg: "#FFFFFF" },
  { n: 11, titulo: "Cidades sustentáveis", texto: "campus seguro e bem iluminado", bg: "#FD9D24", sombra: "#B86A08", fg: "#141414" },
  { n: 12, titulo: "Consumo responsável", texto: "uso consciente e descarte certo", bg: "#8F6A1E", sombra: "#5C4410", fg: "#FFFFFF" },
  { n: 13, titulo: "Ação contra o clima", texto: "menos emissões", bg: "#3F7E44", sombra: "#26502A", fg: "#FFFFFF" },
];

export type PapelId = "aluno" | "professor" | "funcionario";

export const papeis: { id: PapelId; label: string; cor: Cor; itens: string[] }[] = [
  {
    id: "aluno",
    label: "aluno",
    cor: "green",
    itens: [
      "Viu poste aceso de dia ou ponto escuro? Anote local e horário e avise pelo formulário da campanha.",
      "Saiu da sala ou do laboratório? Apague a luz e use a luz natural quando der.",
      "À noite, prefira os caminhos principais: eles continuam acesos.",
    ],
  },
  {
    id: "professor",
    label: "professor",
    cor: "blue",
    itens: [
      "Compartilhe a cartilha na turma ou no grupo da disciplina.",
      "Ao fim da última aula, confira se luzes e equipamentos da sala ficam desligados.",
      "Use o próprio campus como exemplo de eficiência energética em sala.",
    ],
  },
  {
    id: "funcionario",
    label: "funcionário",
    cor: "red",
    itens: [
      "Faça a conferência diária das áreas acesas e registre lâmpadas queimadas.",
      "Mantenha acesas, a noite toda, as vias principais.",
      "Lâmpada com mercúrio vai para a coleta correta, nunca para o lixo comum.",
    ],
  },
];

export const mitos: { frase: string; veredito: "Mito" | "Verdade"; explicacao: string }[] = [
  {
    frase: "Apagar tudo à noite resolve.",
    veredito: "Mito",
    explicacao:
      "Segurança vem primeiro: os caminhos principais ficam acesos. O que se desliga ou reduz é o que ninguém está usando.",
  },
  {
    frase: "Uma luz a mais acesa não faz diferença.",
    veredito: "Mito",
    explicacao: "No cenário-exemplo, só os 40 postes dos estacionamentos gastam cerca de 3.600 kWh por mês.",
  },
  {
    frase: "Lâmpada queimada pode ir para o lixo comum.",
    veredito: "Mito",
    explicacao: "Fluorescentes e de vapor têm mercúrio e entram na logística reversa.",
  },
  {
    frase: "Trocar por LED compensa.",
    veredito: "Verdade",
    explicacao:
      "Um poste LED usa de 60 a 100 W; o de vapor de sódio, de 150 a 250 W. No cenário, o investimento se paga em cerca de 6 meses.",
  },
];

export const passos: { n: number; titulo: string; quando: string; cor: Cor; itens: string[] }[] = [
  {
    n: 1,
    titulo: "Campanha",
    quando: "Agora · custo baixo",
    cor: "red",
    itens: [
      "Esta cartilha e o formulário de reporte.",
      "Rotina diária de conferência pela manutenção.",
      "“Mapa da economia” divulgado no fim do semestre.",
    ],
  },
  {
    n: 2,
    titulo: "LED + automação",
    quando: "Em etapas",
    cor: "blue",
    itens: [
      "Trocar vapor de sódio, vapor metálico e halógenas por LED.",
      "Fotocélula e controle por horário (após 23h).",
      "Começar por passarelas e praças.",
    ],
  },
  {
    n: 3,
    titulo: "Solar Points",
    quando: "Futuro · piloto",
    cor: "green",
    itens: [
      "Poste autônomo com painel solar e bateria.",
      "Sensor de luz e de presença.",
      "Feito por alunos de Controle e Automação.",
    ],
  },
];

export const objetivos = [
  {
    titulo: "Gente mais atenta:",
    texto: "a comunidade passa a ver a luz do campus como algo compartilhado e a avisar quando algo está errado.",
  },
  { titulo: "Hábitos que saem do campus:", texto: "a economia de energia se repete em casa e no trabalho." },
  { titulo: "Menos desperdício, mesma segurança:", texto: "conta menor e caminhos principais sempre iluminados." },
];

export const indicadores: { valor: string; texto: string; cor: Cor }[] = [
  { valor: "kWh/mês", texto: "consumo da iluminação externa", cor: "yellow" },
  { valor: "ZERO", texto: "pontos acesos em plena luz do dia", cor: "green" },
  { valor: "100%", texto: "reportes da comunidade tratados", cor: "blue" },
  { valor: "100%", texto: "lâmpadas com mercúrio descartadas certo", cor: "red" },
  { valor: "SENSAÇÃO", texto: "de segurança à noite, medida em questionário", cor: "cream" },
];

export const equipe = [
  "Felipe Grolla Freitas",
  "Giovanna Lima Salvagnini",
  "Guilherme Oliveira Nogueira",
  "Henrique Spadaccia Chambó",
  "Luis Gustavo Salvetti Pedroso",
  "Maria Angélica Martins Abreu",
];

export const professora = "Profª Ma. Biana Pelissari Gadanhoto";
