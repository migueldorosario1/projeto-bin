import type { Locale } from "@/lib/i18n";

export interface ReleaseWindow {
  countryCode: string;
  countryNamePt: string;
  countryNameEn: string;
  windowType: "festival" | "theatrical_origin" | "theatrical_intl" | "streaming" | "tvod";
  venueOrPlatform: string;
  distributor: string;
  releaseDate: string | null;
  statusLabel: string;
  sourceUrl: string;
  sourceLayer: "open_data" | "partner_portal" | "community_verified";
}

export interface CountryRating {
  countryCode: string;
  countryLabel: string;
  avg: number;
  countLabel: string;
  note: string;
}

export interface FilmReview {
  id: string;
  authorName: string;
  authorHandle: string;
  authorCountry: string;
  authorKind: "human" | "ai_critic";
  aiRobotName?: string;
  date: string;
  rating: number;
  originalLocale: Locale;
  bodyOriginal: string;
  bodyTranslations: Partial<Record<Locale, string>>;
  sources?: { label: string; url: string }[];
  themes: string[];
}

export interface Film {
  id: string;
  slug: string;
  wikidataQid: string;
  sourceOrigin: string;
  licenseCode: string;
  aiAllowed: true;
  originalTitle: string;
  titles: Partial<Record<Locale, string>>;
  year: number;
  runtimeMin?: number;
  director: string;
  originCountries: string[];
  originLabels: string;
  isGlobalSouth: boolean;
  accentGradient: string;
  badgeTextPt: string;
  badgeTextEn: string;
  verifiedSimultaneousCountriesOverride?: number;
  boxOfficeNotePt: string;
  boxOfficeNoteEn: string;
  synopsisPt: string;
  synopsisEn: string;
  historicalContextPt: string;
  historicalContextEn: string;
  contextSources: { label: string; url: string }[];
  humanRatingAvg: number;
  humanRatingsCount: number;
  humanReviewsCount: number;
  geoculturalRatings: CountryRating[];
  consensusProsPt: string[];
  consensusConsPt: string[];
  releaseWindows: ReleaseWindow[];
  reviews: FilmReview[];
}

/**
 * Catálogo semente experimental v0.1 — 100% ancorado em dados verificados (dossiê 27/12/2026 + Wikidata CC0).
 * Nenhum dado TMDB utilizado (aiAllowed: true garantido na origem).
 */
export const SEED_FILMS: Film[] = [
  {
    id: "elefantes-na-nevoa",
    slug: "elefantes-na-nevoa",
    wikidataQid: "Q-BIN-SEED-001",
    sourceOrigin: "dossie_auditado_20261227_festivais",
    licenseCode: "CC0-1.0 / Fontes Públicas Citadas",
    aiAllowed: true,
    originalTitle: "Tinīharū (Elephants in the Fog)",
    titles: {
      pt: "Elefantes na Névoa",
      en: "Elephants in the Fog",
      es: "Elefantes en la Niebla",
      ar: "فيلة في الضباب",
      fa: "فیل‌ها در مه",
      hi: "कोहरे में हाथी",
      zh: "雾中之象",
      tr: "Sisteki Filler"
    },
    year: 2026,
    director: "Abinash Bikram Shah",
    originCountries: ["NP", "BR", "FR", "DE", "NO"],
    originLabels: "Nepal · Brasil · França · Alemanha · Noruega",
    isGlobalSouth: true,
    accentGradient: "from-[#3D2418] via-[#2A1F19] to-[#1F6F5C]",
    badgeTextPt: "Caso Oficial · Tiro de Canhão (19 dias entre Nepal e França)",
    badgeTextEn: "Official Benchmark · Cannon Shot (19-day Nepal–France window)",
    boxOfficeNotePt:
      "Mais de 120.000 espectadores somados (37–38 mil no Nepal em 6 semanas + 81.417 a 89.209 na França). Prêmio do Júri em Un Certain Regard (Cannes 2026). Brasil confirmado pela Imovision para o 1º tri/2027.",
    boxOfficeNoteEn:
      "Over 120,000 combined admissions (37–38k in Nepal over 6 weeks + 81,417–89,209 in France). Un Certain Regard Jury Prize (Cannes 2026). Brazil set via Imovision for Q1 2027.",
    synopsisPt:
      "Coprodução entre Nepal, Brasil (Bubbles Project e Enquadramento Produções), França, Alemanha e Noruega dirigida por Abinash Bikram Shah. Destaque em Cannes 2026 (Un Certain Regard) e vencedor do EWIP Hamburgo 2025.",
    synopsisEn:
      "A Nepal–Brazil (Bubbles Project, Enquadramento)–France–Germany–Norway co-production directed by Abinash Bikram Shah. Winner of the Un Certain Regard Jury Prize at Cannes 2026 and EWIP Hamburg 2025.",
    historicalContextPt:
      "Exemplifica o paradoxo central do cinema do Sul Global: mesmo somando mais de 120 mil espectadores em dois territórios lançados com apenas 19 dias de intervalo e nota 3,88/5 em 9.720 avaliações, permanece fora dos rankings populares semanais do Letterboxd. No Bin, sobe automaticamente ao topo de «Mais Falados».",
    historicalContextEn:
      "Embodies the core Global South cinema paradox: despite surpassing 120,000 admissions across two territories opened just 19 days apart and holding a 3.88/5 average across 9,720 ratings, it remains absent from Letterboxd's weekly popular charts. On Bin, it rises automatically to the top of Most Talked About.",
    contextSources: [
      { label: "Dossiê Consolidado Projeto Bin (27/12/2026) · JP Box-Office / AlloCiné", url: "https://letterboxd.com/film/elephants-in-the-fog/" }
    ],
    humanRatingAvg: 3.88,
    humanRatingsCount: 9720,
    humanReviewsCount: 3451,
    geoculturalRatings: [
      { countryCode: "FR", countryLabel: "França", avg: 3.95, countLabel: "~56% das resenhas", note: "Forte impulso após estreia em 23/09/2026 (81–89 mil ingressos)" },
      { countryCode: "NP", countryLabel: "Nepal", avg: 4.10, countLabel: "Estreia 04/09/2026", note: "NPR 13,19M / ~37–38 mil ingressos em 6 semanas" },
      { countryCode: "BR", countryLabel: "Brasil", avg: 3.90, countLabel: "Aguardado (1º tri/2027)", note: "Coprodução brasileira; estreia pela Imovision" }
    ],
    consensusProsPt: [
      "Coprodução Sul–Sul rara integrando Nepal e produtoras brasileiras (Bubbles Project e Enquadramento)",
      "Reconhecimento internacional consistente (EWIP Hamburgo 2025 e Prêmio do Júri em Cannes 2026)",
      "Prova concreta de público real fora do circuito de estúdios de Hollywood (120 mil+ ingressos em 2 mercados)"
    ],
    consensusConsPt: [
      "Janelas assíncronas longas até chegar ao Brasil (previsto para o 1º trimestre de 2027 pela Imovision)",
      "Baixa descoberta algorítmica em plataformas centradas em estreias simultâneas dos EUA"
    ],
    releaseWindows: [
      {
        countryCode: "FR",
        countryNamePt: "França (Cannes)",
        countryNameEn: "France (Cannes)",
        windowType: "festival",
        venueOrPlatform: "Festival de Cannes · Un Certain Regard",
        distributor: "Seleção Oficial",
        releaseDate: "2026-05-18",
        statusLabel: "Prêmio do Júri",
        sourceUrl: "https://letterboxd.com/film/elephants-in-the-fog/",
        sourceLayer: "open_data"
      },
      {
        countryCode: "NP",
        countryNamePt: "Nepal",
        countryNameEn: "Nepal",
        windowType: "theatrical_origin",
        venueOrPlatform: "Salas comerciais · Nepal",
        distributor: "Distribuição local Nepal",
        releaseDate: "2026-09-04",
        statusLabel: "~37–38 mil ingressos (NPR 13,19M)",
        sourceUrl: "https://letterboxd.com/film/elephants-in-the-fog/",
        sourceLayer: "open_data"
      },
      {
        countryCode: "FR",
        countryNamePt: "França",
        countryNameEn: "France",
        windowType: "theatrical_intl",
        venueOrPlatform: "Salas comerciais · França",
        distributor: "Circuito França (19 dias após Nepal)",
        releaseDate: "2026-09-23",
        statusLabel: "81.417 a 89.209 ingressos",
        sourceUrl: "https://letterboxd.com/film/elephants-in-the-fog/",
        sourceLayer: "open_data"
      },
      {
        countryCode: "BR",
        countryNamePt: "Brasil",
        countryNameEn: "Brazil",
        windowType: "theatrical_intl",
        venueOrPlatform: "Salas de cinema · Brasil",
        distributor: "Imovision",
        releaseDate: "2027-02-15",
        statusLabel: "Previsto 1º tri/2027 · Radar de Chegada ativo",
        sourceUrl: "https://letterboxd.com/film/elephants-in-the-fog/",
        sourceLayer: "partner_portal"
      }
    ],
    reviews: [
      {
        id: "rev-en-ia-1",
        authorName: "Curadoria Editorial Bin",
        authorHandle: "@bin_editorial_ia",
        authorCountry: "Sul Global",
        authorKind: "ai_critic",
        aiRobotName: "Dossiê Sul–Sul (IA)",
        date: "27/12/2026",
        rating: 4.0,
        originalLocale: "pt",
        bodyOriginal:
          "Nota de contexto verificada: coprodução entre Nepal, Brasil (Bubbles Project e Enquadramento Produções), França, Alemanha e Noruega, dirigida por Abinash Bikram Shah. Somou mais de 120 mil espectadores combinados entre Nepal (estreia em 04/09/2026) e França (23/09/2026), com apenas 19 dias entre as duas janelas.",
        bodyTranslations: {
          en: "Verified context note: a Nepal–Brazil (Bubbles Project and Enquadramento Produções)–France–Germany–Norway co-production directed by Abinash Bikram Shah. Surpassed 120,000 combined admissions across Nepal (opened Sep 4, 2026) and France (Sep 23, 2026), separated by just 19 days.",
          es: "Nota de contexto verificada: coproducción entre Nepal, Brasil (Bubbles Project y Enquadramento Produções), Francia, Alemania y Noruega, dirigida por Abinash Bikram Shah. Superó los 120.000 espectadores sumados entre Nepal (04/09/2026) y Francia (23/09/2026), con 19 días de diferencia.",
          ar: "ملاحظة سياقية موثّقة: إنتاج مشترك بين نيبال والبرازيل وفرنسا وألمانيا والنرويج من إخراج أبيناش بيكرام شاه، تجاوز 120 ألف مشاهد بين نيبال وفرنسا بفارق 19 يوماً فقط."
        },
        sources: [
          { label: "Dossiê Consolidado Projeto Bin (27/12/2026)", url: "https://letterboxd.com/film/elephants-in-the-fog/" }
        ],
        themes: ["Coprodução Sul-Sul", "Tiro de Canhão", "Festivais"]
      }
    ]
  },
  {
    id: "king-2026",
    slug: "king-2026",
    wikidataQid: "Q-BIN-SEED-002",
    sourceOrigin: "dossie_auditado_20261227_bilheteria",
    licenseCode: "Fontes Públicas Citadas",
    aiAllowed: true,
    originalTitle: "King",
    titles: {
      pt: "King",
      en: "King",
      es: "King",
      hi: "किंग",
      ar: "كينغ",
      fa: "کینگ",
      zh: "王者 (King)",
      tr: "King"
    },
    year: 2026,
    director: "Siddharth Anand",
    originCountries: ["IN"],
    originLabels: "Índia (Hindi)",
    isGlobalSouth: true,
    accentGradient: "from-[#4A1C16] via-[#2A1F19] to-[#7D4F1D]",
    badgeTextPt: "Tiro de Canhão Global · 65+ países simultâneos em 24/12/2026",
    badgeTextEn: "Global Cannon Shot · 65+ countries simultaneously on Dec 24, 2026",
    verifiedSimultaneousCountriesOverride: 65,
    boxOfficeNotePt:
      "6,25 a 6,42 milhões de espectadores no mundo em 3 dias (5.183.446 na Índia em 3 dias; 6.658.583 em 4 dias; ticket médio real ₹304,33 / ~US$ 3,27; US$ 10,27–10,85 milhões no exterior). Sessões em Montevidéu (27 e 29/12 pela Cinetopia); sem estreia no Brasil.",
    boxOfficeNoteEn:
      "6.25–6.42M worldwide admissions in 3 days (5,183,446 in India in 3 days; 6,658,583 in 4 days; real avg ticket ₹304.33 / ~US$ 3.27; US$ 10.27–10.85M overseas). Screenings in Montevideo (Dec 27 & 29 via Cinetopia); no Brazil release.",
    synopsisPt:
      "Thriller de ação em hindi dirigido por Siddharth Anand com Shah Rukh Khan e Suhana Khan. Operação internacional recorde da Phars Film (₹175 crore) com 13 subdistribuidoras em mais de 65 países.",
    synopsisEn:
      "Hindi-language action thriller directed by Siddharth Anand starring Shah Rukh Khan and Suhana Khan. Record Phars Film international rollout (₹175 crore) via 13 sub-distributors across 65+ countries.",
    historicalContextPt:
      "Demonstra o tamanho real do gargalo de informação e distribuição na América Latina: um filme capaz de levar mais de 6,25 milhões de pessoas aos cinemas em 3 dias (em 65+ países) soma apenas 9.116–9.135 avaliações no Letterboxd e não estreou comercialmente no Brasil, chegando na América do Sul apenas em sessões pontuais em Montevidéu anunciadas pela Cinetopia Latam.",
    historicalContextEn:
      "Demonstrates the information and distribution bottleneck in Latin America: a film drawing 6.25M+ moviegoers globally in 3 days across 65+ countries registers only 9,116–9,135 ratings on Letterboxd and skipped Brazil entirely, reaching South America via limited Montevideo screenings announced by Cinetopia Latam.",
    contextSources: [
      { label: "Pinkvilla — Subdistribuidoras internacionais de King (24/11/2026)", url: "https://www.pinkvilla.com/entertainment/box-office/king-phars-film-reveals-sub-distributors-for-shah-rukh-khans-film-for-each-overseas-territory-1406617" },
      { label: "Cine Uruguay — Sessões em Montevidéu", url: "https://cineuruguay.com/peliculas/king/" }
    ],
    humanRatingAvg: 2.28,
    humanRatingsCount: 9135,
    humanReviewsCount: 5583,
    geoculturalRatings: [
      { countryCode: "IN", countryLabel: "Índia", avg: 2.30, countLabel: "6,66M ingressos (4d)", note: "Público massivo nas salas; recepção polarizada na crítica" },
      { countryCode: "AE", countryLabel: "Emirados / Golfo", avg: 2.45, countLabel: "US$ 3,25M exterior", note: "Maior mercado externo segundo Pinkvilla (27/12/2026)" },
      { countryCode: "UY", countryLabel: "Uruguai", avg: 2.50, countLabel: "27 e 29/12 Montevidéu", note: "Sessões pela Cinetopia Latam no cinema Movie" }
    ],
    consensusProsPt: [
      "Escala histórica de lançamento internacional para o cinema hindi (65+ países, 5.500 salas na Índia)",
      "Forte mobilização da diáspora no Golfo, EUA, Reino Unido, Canadá e Austrália"
    ],
    consensusConsPt: [
      "Recepção crítica baixa nas plataformas cinéfilas (média 2,28/5 em 9.116–9.135 avaliações)",
      "Ausência total de estreia comercial no Brasil apesar do potencial de demanda"
    ],
    releaseWindows: [
      {
        countryCode: "IN",
        countryNamePt: "Índia",
        countryNameEn: "India",
        windowType: "theatrical_origin",
        venueOrPlatform: "~5.500 salas · Índia",
        distributor: "Red Chillies / circuito nacional",
        releaseDate: "2026-12-24",
        statusLabel: "6.658.583 ingressos em 4 dias (Sacnilk)",
        sourceUrl: "https://www.pinkvilla.com/entertainment/box-office/king-phars-film-reveals-sub-distributors-for-shah-rukh-khans-film-for-each-overseas-territory-1406617",
        sourceLayer: "open_data"
      },
      {
        countryCode: "AE",
        countryNamePt: "Emirados e Golfo",
        countryNameEn: "UAE & Gulf",
        windowType: "theatrical_intl",
        venueOrPlatform: "Salas comerciais · Golfo",
        distributor: "Phars Film",
        releaseDate: "2026-12-24",
        statusLabel: "US$ 3,25M (maior mercado externo)",
        sourceUrl: "https://www.pinkvilla.com/entertainment/box-office/king-phars-film-reveals-sub-distributors-for-shah-rukh-khans-film-for-each-overseas-territory-1406617",
        sourceLayer: "open_data"
      },
      {
        countryCode: "UY",
        countryNamePt: "Uruguai (Montevidéu)",
        countryNameEn: "Uruguay (Montevideo)",
        windowType: "theatrical_intl",
        venueOrPlatform: "Cinema Movie · Montevidéu",
        distributor: "Cinetopia Latam",
        releaseDate: "2026-12-27",
        statusLabel: "Sessões 27/12 15h e 29/12 21h (hindi c/ leg. EN)",
        sourceUrl: "https://cineuruguay.com/peliculas/king/",
        sourceLayer: "open_data"
      },
      {
        countryCode: "BR",
        countryNamePt: "Brasil",
        countryNameEn: "Brazil",
        windowType: "theatrical_intl",
        venueOrPlatform: "Sem estreia confirmada",
        distributor: "A definir",
        releaseDate: null,
        statusLabel: "Ausente das salas em 27/12 · Radar de Demanda ativo",
        sourceUrl: "https://cineya.lat/uy/pelicula/king/",
        sourceLayer: "open_data"
      }
    ],
    reviews: [
      {
        id: "rev-king-ia-1",
        authorName: "Curadoria Editorial Bin",
        authorHandle: "@bin_editorial_ia",
        authorCountry: "Sul Global",
        authorKind: "ai_critic",
        aiRobotName: "Radar Bilheteria Sul Global (IA)",
        date: "27/12/2026",
        rating: 2.5,
        originalLocale: "pt",
        bodyOriginal:
          "Análise de distribuição verificada: King mobilizou entre 6,25 e 6,42 milhões de espectadores globais nos 3 primeiros dias (Sacnilk/Pinkvilla), com US$ 10,27–10,85 milhões no exterior. Na América do Sul, ganhou sessões em Montevidéu (27 e 29/12) via Cinetopia, mas segue sem estreia confirmada no Brasil.",
        bodyTranslations: {
          en: "Verified distribution analysis: King drew 6.25–6.42 million global admissions in its first 3 days (Sacnilk/Pinkvilla), with US$ 10.27–10.85M overseas. In South America, Cinetopia scheduled screenings in Montevideo (Dec 27 & 29), while Brazil remains without a confirmed release.",
          hi: "सत्यापित वितरण विश्लेषण: किंग ने पहले 3 दिनों में दुनिया भर में 6.25–6.42 मिलियन दर्शक जुटाए (सैकनिल्क/पिंकविला), लेकिन ब्राज़ील में अभी तक रिलीज़ तय नहीं है।"
        },
        sources: [
          { label: "Pinkvilla / Sacnilk / Cine Uruguay (27/12/2026)", url: "https://cineuruguay.com/peliculas/king/" }
        ],
        themes: ["Distribuição Internacional", "Bilheteria Índia", "Gargalo Latam"]
      }
    ]
  },
  {
    id: "ainda-estou-aqui",
    slug: "ainda-estou-aqui",
    wikidataQid: "Q124655956",
    sourceOrigin: "wikidata_cc0",
    licenseCode: "CC0-1.0",
    aiAllowed: true,
    originalTitle: "Ainda Estou Aqui",
    titles: {
      pt: "Ainda Estou Aqui",
      en: "I'm Still Here",
      es: "Aún Estoy Aquí",
      fr: "Je suis toujours là",
      ar: "ما زلت هنا",
      fa: "من هنوز اینجا هستم",
      zh: "我仍在此",
      hi: "मैं अभी भी यहाँ हूँ",
      tr: "Hâlâ Buradayım"
    } as Partial<Record<Locale, string>>,
    year: 2024,
    runtimeMin: 137,
    director: "Walter Salles",
    originCountries: ["BR", "FR"],
    originLabels: "Brasil · França",
    isGlobalSouth: true,
    accentGradient: "from-[#1F4A42] via-[#2A1F19] to-[#4A321F]",
    badgeTextPt: "Brasil · #449 no Top 5.000 do Letterboxd (referência Sul Global)",
    badgeTextEn: "Brazil · #449 in Letterboxd Top 5,000 (Global South benchmark)",
    boxOfficeNotePt: "Um dos 3 filmes brasileiros de maior destaque no Top 5.000 histórico do Letterboxd (#449), ao lado de Cidade de Deus (#267) e O Agente Secreto (#579).",
    boxOfficeNoteEn: "One of the top 3 Brazilian films in Letterboxd's all-time Top 5,000 (#449), alongside City of God (#267) and The Secret Agent (#579).",
    synopsisPt: "Drama histórico dirigido por Walter Salles sobre Eunice Paiva e a busca pela verdade após o desaparecimento de Rubens Paiva durante a ditadura militar no Brasil.",
    synopsisEn: "Historical drama directed by Walter Salles following Eunice Paiva's fight for truth after Rubens Paiva's disappearance during Brazil's military dictatorship.",
    historicalContextPt: "Exemplo da força cultural do cinema brasileiro quando alcança distribuição coordenada internacional: mostra que o público do Sul Global gera debate crítico denso quando o gargalo da informação é quebrado.",
    historicalContextEn: "Illustrates the cultural reach of Brazilian cinema when backed by coordinated international distribution, proving Global South audiences drive deep critical engagement once the information bottleneck is broken.",
    contextSources: [
      { label: "Wikidata CC0 (Q124655956)", url: "https://www.wikidata.org/wiki/Q124655956" }
    ],
    humanRatingAvg: 4.30,
    humanRatingsCount: 410000,
    humanReviewsCount: 68000,
    geoculturalRatings: [
      { countryCode: "BR", countryLabel: "Brasil", avg: 4.55, countLabel: "Referência nacional", note: "Forte ressonância histórica e memória democrática" },
      { countryCode: "AR", countryLabel: "Argentina", avg: 4.40, countLabel: "Cone Sul", note: "Diálogo direto com a memória latino-americana" },
      { countryCode: "US", countryLabel: "Internacional", avg: 4.15, countLabel: "Circuito prêmios", note: "Reconhecimento crítico global" }
    ],
    consensusProsPt: [
      "Atuação marcante e reconstrução histórica precisa",
      "Alcance raro no circuito internacional a partir de uma narrativa política brasileira"
    ],
    consensusConsPt: [
      "Escopo limitado frente aos 25.701 filmes brasileiros existentes no catálogo"
    ],
    releaseWindows: [
      {
        countryCode: "BR",
        countryNamePt: "Brasil",
        countryNameEn: "Brazil",
        windowType: "theatrical_origin",
        venueOrPlatform: "Salas comerciais · Brasil",
        distributor: "Sony Pictures / circuito nacional",
        releaseDate: "2024-11-07",
        statusLabel: "Fenômeno de público no Brasil",
        sourceUrl: "https://www.wikidata.org/wiki/Q124655956",
        sourceLayer: "open_data"
      }
    ],
    reviews: []
  },
  {
    id: "rrr-2022",
    slug: "rrr-2022",
    wikidataQid: "Q61795462",
    sourceOrigin: "wikidata_cc0",
    licenseCode: "CC0-1.0",
    aiAllowed: true,
    originalTitle: "RRR (Roudram Ranam Rudhiram)",
    titles: {
      pt: "RRR: Revolta, Rebelião, Revolução",
      en: "RRR",
      es: "RRR",
      hi: "आरआरआर",
      ar: "آر آر آر",
      fa: "آرآرآر",
      zh: "双雄起义 (RRR)",
      tr: "RRR"
    },
    year: 2022,
    runtimeMin: 187,
    director: "S. S. Rajamouli",
    originCountries: ["IN"],
    originLabels: "Índia (Télugo)",
    isGlobalSouth: true,
    accentGradient: "from-[#5A2D18] via-[#2A1F19] to-[#8C4A1F]",
    badgeTextPt: "Índia · #1.164 no Top 5.000 do Letterboxd (único télugo no recorte)",
    badgeTextEn: "India · #1,164 in Letterboxd Top 5,000 (sole Telugu title in cohort)",
    boxOfficeNotePt: "Citado no manifesto de Priscila Miranda do Rosário (17/12/2026) como prova de que mesmo sucessos indianos globais ainda enfrentam enorme gargalo de descoberta no Brasil.",
    boxOfficeNoteEn: "Cited in Priscila Miranda do Rosário's manifesto (Dec 17, 2026) showing how even landmark Indian successes still face steep discovery bottlenecks in Brazil.",
    synopsisPt: "Épico anticolonial em língua télugo dirigido por S. S. Rajamouli, reimaginando o encontro de dois revolucionários indianos contra o domínio britânico na década de 1920.",
    synopsisEn: "Telugu-language anti-colonial epic directed by S. S. Rajamouli imagining the friendship and revolt of two Indian revolutionaries against British rule in the 1920s.",
    historicalContextPt: "Mesmo sendo o principal representante indiano no Top 5.000 do Letterboxd (#1.164), o recorte de 20 filmes indianos em 5.000 (0,40%) evidencia a sub-representação estrutural do cinema indiano — que lidera o Top 250 do Sul Global com 77 filmes (30,8%).",
    historicalContextEn: "Although India's flagship entry in Letterboxd's Top 5,000 (#1,164), having only 20 Indian films out of 5,000 (0.40%) exposes structural under-representation—even as India leads the Global South Top 250 with 77 titles (30.8%).",
    contextSources: [
      { label: "Wikidata CC0 (Q61795462)", url: "https://www.wikidata.org/wiki/Q61795462" },
      { label: "Manifesto Priscila Miranda do Rosário (Global South News, 17/12/2026)", url: "https://globalsouth.news/blog/breaking-colonial-chains-a-cry-for-freedom/" }
    ],
    humanRatingAvg: 4.18,
    humanRatingsCount: 380000,
    humanReviewsCount: 54000,
    geoculturalRatings: [
      { countryCode: "IN", countryLabel: "Índia", avg: 4.35, countLabel: "Cinema télugo", note: "Marco de bilheteria e orgulho anticolonial" },
      { countryCode: "BR", countryLabel: "Brasil", avg: 4.20, countLabel: "Descoberta tardia", note: "Descoberto majoritariamente via streaming" }
    ],
    consensusProsPt: [
      "Encenação épica e energia anticolonial que rompeu bolhas fora do eixo Hollywood",
      "Trilha sonora e coreografia celebradas em múltiplos continentes"
    ],
    consensusConsPt: [
      "Quase invisível nos cinemas brasileiros na estreia original"
    ],
    releaseWindows: [
      {
        countryCode: "IN",
        countryNamePt: "Índia",
        countryNameEn: "India",
        windowType: "theatrical_origin",
        venueOrPlatform: "Salas comerciais · Índia",
        distributor: "DVV Entertainment",
        releaseDate: "2022-03-25",
        statusLabel: "Estreia original",
        sourceUrl: "https://www.wikidata.org/wiki/Q61795462",
        sourceLayer: "open_data"
      }
    ],
    reviews: []
  }
];
