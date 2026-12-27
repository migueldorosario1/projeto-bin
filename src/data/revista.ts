export interface RevistaArticle {
  id: string;
  slug: string;
  type: "manifesto" | "feature";
  kickerPt: string;
  kickerEn: string;
  titlePt: string;
  titleEn: string;
  subtitlePt: string;
  subtitleEn: string;
  author: string;
  date: string;
  readTimeMin: number;
  sourceLabel: string;
  sourceUrl: string;
  paragraphsPt: string[];
  paragraphsEn: string[];
}

export const REVISTA_EDITION_1 = {
  issueNumber: 1,
  dateLabel: "Dezembro 2026 / Janeiro 2027",
  titlePt: "Edição nº 1 — Especial Global South Film Festival (GSFF)",
  titleEn: "Issue #1 — Global South Film Festival (GSFF) Special",
  editorialNotePt:
    "A Revista Bin nasce integrada à plataforma para devolver ao cinema do Sul Global o que os algoritmos de one-liners apagaram: pensamento crítico, reportagem de fôlego e espaço digno para todos os realizadores que inscrevem suas obras.",
  editorialNoteEn:
    "Bin Magazine launches integrated into the platform to restore to Global South cinema what one-liner algorithms erased: critical essays, in-depth reporting, and dignified visibility for every filmmaker submitting their work."
};

export const REVISTA_ARTICLES: RevistaArticle[] = [
  {
    id: "manifesto-priscila",
    slug: "breaking-colonial-chains-manifesto",
    type: "manifesto",
    kickerPt: "Manifesto Fundador · Edição nº 1",
    kickerEn: "Founding Manifesto · Issue #1",
    titlePt: "Quebrando correntes coloniais: o gargalo do cinema hoje é a informação",
    titleEn: "Breaking colonial chains: a cry for freedom",
    subtitlePt:
      "Síntese editorial do manifesto fundador de Priscila Miranda do Rosário, publicado originalmente no Global South News em 17/12/2026.",
    subtitleEn:
      "Editorial synthesis of Priscila Miranda do Rosário's founding manifesto, originally published on Global South News on December 17, 2026.",
    author: "Priscila Miranda do Rosário",
    date: "17/12/2026",
    readTimeMin: 6,
    sourceLabel: "Global South News (texto integral original)",
    sourceUrl: "https://globalsouth.news/blog/breaking-colonial-chains-a-cry-for-freedom/",
    paragraphsPt: [
      "O manifesto fundador do Projeto Bin abre com a saudação «Valeu, Zumbi!» e registra a resposta imediata de realizadores ao chamado do Global South Film Festival (GSFF), que alcançou 155 filmes inscritos de 44 países já nos três primeiros dias — e hoje soma 685 inscrições via FilmFreeway rumo à 1ª edição em abril de 2027, em Nashik, na Índia.",
      "Na seção «O gargalo agora é a informação», Priscila Miranda do Rosário recorre a dados da ANCINE (Observatório Brasileiro do Cinema e do Audiovisual — OCA) sobre a baixa visibilidade do cinema indiano no Brasil (mesmo em títulos de repercussão mundial como Dangal, RRR, Baahubali, Pathaan e Jawan) para provar uma tese decisiva: as plataformas digitais multiplicaram catálogos, mas não democratizaram a descoberta.",
      "Não basta que um filme exista em um catálogo ou circule por festivais se o público de outro país sequer fica sabendo da sua existência. A pergunta central do manifesto — «Por que não construir nossas próprias referências?» — define a missão editorial e comercial do Bin (binxd.com): transformar a distribuição em serviço qualificado de informação, curadoria multilíngue e marketing para o cinema do Sul Global."
    ],
    paragraphsEn: [
      "Project Bin's founding manifesto opens with 'Valeu, Zumbi!' and chronicles the immediate response from filmmakers to the Global South Film Festival (GSFF), which received 155 film submissions from 44 countries in its first three days—and now counts 685 submissions via FilmFreeway ahead of its inaugural edition in April 2027 in Nashik, India.",
      "In the section 'The bottleneck is now information', Priscila Miranda do Rosário draws on ANCINE/OCA data regarding the low presence of Indian cinema in Brazil (even global hits like Dangal, RRR, Baahubali, Pathaan, and Jawan) to prove a decisive point: digital platforms made thousands of titles technically available without democratizing cultural discovery.",
      "A film existing on a server or screening at a festival means little if audiences across the Global South never learn it exists. The manifesto's central question—'Why not build our own references?'—defines Bin's editorial and business mission: turning distribution into an active service of multilingual information, curation, and marketing for Global South cinema."
    ]
  },
  {
    id: "especial-gsff-685",
    slug: "especial-global-south-film-festival",
    type: "feature",
    kickerPt: "Reportagem Especial · Plataforma de Lançamento",
    kickerEn: "Special Report · Launchpad",
    titlePt: "Global South Film Festival: 685 filmes inscritos e o fim do silêncio nos festivais",
    titleEn: "Global South Film Festival: 685 submissions and the end of festival silence",
    subtitlePt:
      "Como a parceria entre o GSFF e o Bin inaugura a transparência semanal para 100% dos realizadores — selecionados ou não — e abre a Edição nº 1 com mini-resenhas autorizadas.",
    subtitleEn:
      "How the GSFF–Bin partnership pioneers weekly status transparency for 100% of filmmakers—selected or not—and launches Issue #1 with opt-in mini-reviews.",
    author: "Redação Revista Bin",
    date: "27/12/2026",
    readTimeMin: 5,
    sourceLabel: "Global South Film Festival (site oficial)",
    sourceUrl: "https://globalsouthfilmfestival.org/",
    paragraphsPt: [
      "Liderado por Priscila Miranda do Rosário (Fênix Filmes) como Lead Chair, o Global South Film Festival prepara sua primeira edição para abril de 2027 em Nashik, na Índia, e a segunda edição no Brasil. Com 685 inscrições já recebidas pelo FilmFreeway, o festival se torna a comunidade fundadora natural do Bin (binxd.com).",
      "No circuito tradicional de festivais, a maior mágoa dos realizadores independentes é inscrever um filme, muitas vezes pagando taxa, e passar meses sem receber resposta. O pacto inaugural do GSFF com o Bin inverte essa lógica: toda semana, 100% dos diretores inscritos recebem atualização transparente de status — selecionados ou não.",
      "Na Edição nº 1 da Revista Bin, todos os filmes inscritos que concederem autorização prévia e expressa (opt-in) terão sua ficha editorial com sinopse, pequena resenha e canal opcional de contato com o diretor ou produtor — transformando até obras não selecionadas em descobertas vivas para críticos, distribuidoras e espectadores do Sul Global."
    ],
    paragraphsEn: [
      "Led by Priscila Miranda do Rosário (Fênix Filmes) as Lead Chair, the Global South Film Festival is preparing its inaugural edition for April 2027 in Nashik, India, followed by its second edition in Brazil. With 685 submissions already gathered through FilmFreeway, the festival serves as the founding launchpad of Bin (binxd.com).",
      "Across the traditional festival circuit, filmmakers' sharpest frustration is submitting a film—often paying entry fees—only to be left in complete silence. The GSFF–Bin founding pact breaks that cycle: every week, 100% of submitted directors receive transparent status updates, whether selected or not.",
      "In Issue #1 of Bin Magazine, every submitted film whose filmmaker grants explicit prior consent (opt-in) receives an editorial mini-review with synopsis and an optional direct contact channel for the director or producer—turning both selected and non-selected titles into living discoveries for audiences and distributors."
    ]
  }
];

export interface GsffMiniReviewTemplate {
  id: string;
  trackingCode: string;
  title: string;
  director: string;
  country: string;
  selectionStatus: "selected" | "in_screening" | "not_selected";
  creatorPublishConsent: boolean;
  contactOptIn: boolean;
  synopsisSamplePt: string;
  miniReviewSamplePt: string;
}

/**
 * Modelos ilustrativos de conformidade — NENHUM dado real dos 685 inscritos do FilmFreeway
 * é exibido antes da importação interna e do opt-in expresso individual de cada realizador.
 */
export const GSFF_MINIREVIEW_BLUEPRINTS: GsffMiniReviewTemplate[] = [
  {
    id: "blueprint-authorized",
    trackingCode: "GSFF-DEMO-001",
    title: "Exemplo de Ficha Autorizada (Modelo Opt-In Ativo)",
    director: "Realizador(a) com opt-in expresso registrado",
    country: "Índia / Brasil (Modelo)",
    selectionStatus: "in_screening",
    creatorPublishConsent: true,
    contactOptIn: true,
    synopsisSamplePt:
      "Espaço reservado para a sinopse oficial autorizada pelo realizador após a conclusão do fluxo «Claim your film» com consentimento expresso gravado em bin_creator_optins.",
    miniReviewSamplePt:
      "Espaço da mini-resenha editorial da Revista Bin (Edição nº 1): contexto estético, tema central e convite ao público e distribuidoras interessadas — disponível tanto para filmes selecionados quanto não selecionados."
  },
  {
    id: "blueprint-locked",
    trackingCode: "GSFF-DEMO-002",
    title: "Exemplo de Inscrição Protegida (Sem Opt-In ainda)",
    director: "Dados mantidos estritamente em gsff_submissions_internal",
    country: "Privado até autorização",
    selectionStatus: "not_selected",
    creatorPublishConsent: false,
    contactOptIn: false,
    synopsisSamplePt: "Bloqueado por trava jurídica (constraint gsff_minireview_requires_consent).",
    miniReviewSamplePt:
      "Mesmo sem publicação pública no Bin, este realizador recebe a atualização semanal de status e feedback respeitoso do próprio GSFF."
  }
];
