export type Locale = "pt" | "en" | "es" | "zh" | "hi" | "tr" | "ar" | "fa";

export interface LocaleMeta {
  code: Locale;
  label: string;
  nativeName: string;
  dir: "ltr" | "rtl";
  flag: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: "pt", label: "Português", nativeName: "Português", dir: "ltr", flag: "BR" },
  { code: "en", label: "English", nativeName: "English", dir: "ltr", flag: "EN" },
  { code: "es", label: "Español", nativeName: "Español", dir: "ltr", flag: "ES" },
  { code: "zh", label: "中文", nativeName: "简体中文", dir: "ltr", flag: "ZH" },
  { code: "hi", label: "हिन्दी", nativeName: "हिन्दी", dir: "ltr", flag: "HI" },
  { code: "tr", label: "Türkçe", nativeName: "Türkçe", dir: "ltr", flag: "TR" },
  { code: "ar", label: "العربية", nativeName: "العربية", dir: "rtl", flag: "AR" },
  { code: "fa", label: "فارسی", nativeName: "فارسی", dir: "rtl", flag: "FA" }
];

export interface Dictionary {
  tagline: string;
  navHome: string;
  navExplore: string;
  navLog: string;
  navGsff: string;
  navRevista: string;
  navProfile: string;
  cannonBadge: string;
  cannonTitle: string;
  cannonSubtitle: string;
  territoriesSimultaneous: string;
  daysWindow: string;
  rateIn3Taps: string;
  watchRadar: string;
  radarActive: string;
  geoculturalTitle: string;
  humanAvg: string;
  aiEditorialBadge: string;
  aiNoteIsolated: string;
  consensusTitle: string;
  prosLabel: string;
  consLabel: string;
  translateReview: string;
  viewOriginal: string;
  flagInaccuracy: string;
  flaggedSuccess: string;
  arrivedInMyCountry: string;
  releaseWindows: string;
  gsffHeroTitle: string;
  gsffHeroSub: string;
  gsffWeeklyPromise: string;
  gsffClaimTitle: string;
  gsffConsentWarning: string;
  revistaTitle: string;
  revistaEdition1: string;
  readingMode: string;
  themeCinema: string;
  themeSepia: string;
  themeContrast: string;
  saveDiary: string;
  rewatch: string;
  spoiler: string;
  savedToast: string;
  manifestoAuthor: string;
  noAuthBlocked: string;
}

const PT: Dictionary = {
  tagline: "Cinema do Sul Global · binxd.com",
  navHome: "Início",
  navExplore: "Catálogo",
  navLog: "Registrar",
  navGsff: "GSFF 685",
  navRevista: "Revista Bin",
  navProfile: "Perfil",
  cannonBadge: "TIRO DE CANHÃO · PRIORIDADE Nº 1",
  cannonTitle: "Mais Falados no Sul Global",
  cannonSubtitle:
    "Filmes do Sul Global em lançamento simultâneo ou janela coordenada de até 30 dias em 2 ou mais países sobem automaticamente ao topo.",
  territoriesSimultaneous: "territórios em janela coordenada",
  daysWindow: "dias entre estreias",
  rateIn3Taps: "Registrar em 3 toques",
  watchRadar: "Radar de Chegada",
  radarActive: "Radar ativado",
  geoculturalTitle: "Termômetro Geocultural (Média Humana por País)",
  humanAvg: "Média humana",
  aiEditorialBadge: "Crítica Editorial IA · Fora da média humana",
  aiNoteIsolated: "Avaliações de robôs nunca entram na média do público",
  consensusTitle: "Consenso e Dissenso",
  prosLabel: "Pontos fortes citados",
  consLabel: "Críticas e ressalvas",
  translateReview: "Traduzir resenha",
  viewOriginal: "Ver original",
  flagInaccuracy: "Sinalizar imprecisão",
  flaggedSuccess: "Sinalização registrada para revisão",
  arrivedInMyCountry: "Chegou no meu país",
  releaseWindows: "Janelas assíncronas por território",
  gsffHeroTitle: "Global South Film Festival · Transparência Semanal",
  gsffHeroSub:
    "685 filmes inscritos via FilmFreeway. Resposta semanal obrigatória a 100% dos diretores, selecionados ou não, e comunidade fundadora 100% por opt-in expresso.",
  gsffWeeklyPromise: "Zero diretor no vácuo: atualização semanal garantida",
  gsffClaimTitle: "Reivindicar filme e perfil no Bin (Opt-in Expresso)",
  gsffConsentWarning:
    "Conformidade FilmFreeway e LGPD/GDPR: nenhum filme, sinopse, mini-resenha ou contato é publicado sem autorização prévia e expressa do realizador.",
  revistaTitle: "Revista Bin",
  revistaEdition1: "Edição nº 1 · Especial Global South Film Festival",
  readingMode: "Leitura Imersiva",
  themeCinema: "Sala Escura",
  themeSepia: "Sépia",
  themeContrast: "Alto Contraste",
  saveDiary: "Salvar no Diário",
  rewatch: "Revisto",
  spoiler: "Contém spoiler",
  savedToast: "Salvo no seu diário com sucesso!",
  manifestoAuthor: "Priscila Miranda do Rosário",
  noAuthBlocked: "Publicação bloqueada: aguardando opt-in expresso do realizador"
};

const EN: Dictionary = {
  tagline: "Global South Cinema · binxd.com",
  navHome: "Home",
  navExplore: "Catalog",
  navLog: "Log Film",
  navGsff: "GSFF 685",
  navRevista: "Bin Magazine",
  navProfile: "Profile",
  cannonBadge: "CANNON SHOT · PRIORITY #1",
  cannonTitle: "Most Talked About in the Global South",
  cannonSubtitle:
    "Global South films releasing simultaneously or within a coordinated 30-day window across 2+ countries automatically rise to the top.",
  territoriesSimultaneous: "territories in coordinated window",
  daysWindow: "days between premieres",
  rateIn3Taps: "Log in 3 taps",
  watchRadar: "Arrival Radar",
  radarActive: "Radar armed",
  geoculturalTitle: "Geocultural Thermometer (Human Rating by Country)",
  humanAvg: "Human average",
  aiEditorialBadge: "AI Editorial Review · Excluded from human average",
  aiNoteIsolated: "AI robot scores never mix with human ratings",
  consensusTitle: "Consensus & Dissent",
  prosLabel: "Most cited strengths",
  consLabel: "Recurring critiques",
  translateReview: "Translate review",
  viewOriginal: "View original",
  flagInaccuracy: "Flag inaccuracy",
  flaggedSuccess: "Flag logged for editorial review",
  arrivedInMyCountry: "Arrived in my country",
  releaseWindows: "Asynchronous territorial release windows",
  gsffHeroTitle: "Global South Film Festival · Weekly Transparency",
  gsffHeroSub:
    "685 submissions via FilmFreeway. Mandatory weekly status updates to 100% of directors—selected or not—plus founding community built strictly via explicit opt-in.",
  gsffWeeklyPromise: "Zero filmmakers left in the dark: weekly updates guaranteed",
  gsffClaimTitle: "Claim Your Film & Director Profile (Explicit Opt-In)",
  gsffConsentWarning:
    "FilmFreeway & LGPD/GDPR Compliance: no film synopsis, mini-review, or filmmaker contact link is ever published without prior explicit written consent.",
  revistaTitle: "Bin Magazine",
  revistaEdition1: "Issue #1 · Global South Film Festival Special",
  readingMode: "Immersive Reader",
  themeCinema: "Dark Cinema",
  themeSepia: "Warm Sepia",
  themeContrast: "High Contrast",
  saveDiary: "Save to Diary",
  rewatch: "Rewatch",
  spoiler: "Contains spoiler",
  savedToast: "Saved to your diary!",
  manifestoAuthor: "Priscila Miranda do Rosário",
  noAuthBlocked: "Publication locked: awaiting explicit filmmaker opt-in"
};

const ES: Dictionary = {
  ...PT,
  tagline: "Cine del Sur Global · binxd.com",
  navHome: "Inicio",
  navExplore: "Catálogo",
  navLog: "Registrar",
  navRevista: "Revista Bin",
  navProfile: "Perfil",
  cannonBadge: "DISPARO DE CAÑÓN · PRIORIDAD Nº 1",
  cannonTitle: "Más Comentadas en el Sur Global",
  cannonSubtitle:
    "Películas del Sur Global con estreno simultáneo o ventana coordinada de hasta 30 días en 2 o más países suben automáticamente a la cima.",
  territoriesSimultaneous: "territorios en ventana coordinada",
  daysWindow: "días entre estrenos",
  rateIn3Taps: "Registrar en 3 toques",
  watchRadar: "Radar de Llegada",
  radarActive: "Radar activado",
  geoculturalTitle: "Termómetro Geocultural (Nota Humana por País)",
  humanAvg: "Media humana",
  aiEditorialBadge: "Crítica Editorial IA · Fuera de la media humana",
  consensusTitle: "Consenso y Disenso",
  translateReview: "Traducir reseña",
  viewOriginal: "Ver original",
  flagInaccuracy: "Señalar imprecisión",
  arrivedInMyCountry: "Llegó a mi país",
  releaseWindows: "Ventanas asíncronas por territorio",
  gsffHeroTitle: "Global South Film Festival · Transparencia Semanal",
  gsffClaimTitle: "Reclamar película y perfil en Bin (Opt-in Expreso)",
  revistaEdition1: "Edición nº 1 · Especial Global South Film Festival",
  readingMode: "Lectura Inmersiva",
  saveDiary: "Guardar en el Diario"
};

const ZH: Dictionary = {
  ...EN,
  tagline: "全球南方电影社区 · binxd.com",
  navHome: "首页",
  navExplore: "片库",
  navLog: "记录",
  navGsff: "GSFF 685",
  navRevista: "Bin 杂志",
  navProfile: "我的",
  cannonBadge: "加农炮优先机制 · 第一权重",
  cannonTitle: "全球南方热议榜",
  cannonSubtitle: "在2个及以上国家同步或30天内协同上映的全球南方影片将自动置顶。",
  territoriesSimultaneous: "个协同上映地区",
  daysWindow: "天跨区间隔",
  rateIn3Taps: "三步记录观影",
  watchRadar: "上线雷达",
  radarActive: "已开启提醒",
  geoculturalTitle: "跨地域评分温度计（按国家划分人类评分）",
  humanAvg: "观众均分",
  aiEditorialBadge: "AI 编辑评论 · 不计入人类评分",
  consensusTitle: "共识与分歧",
  translateReview: "翻译影评",
  viewOriginal: "查看原文",
  arrivedInMyCountry: "已在本地上线",
  revistaTitle: "Bin 电影杂志",
  revistaEdition1: "创刊号 · 全球南方电影节特辑",
  readingMode: "沉浸阅读",
  saveDiary: "保存到观影日记"
};

const HI: Dictionary = {
  ...EN,
  tagline: "ग्लोबल साउथ सिनेमा · binxd.com",
  navHome: "होम",
  navExplore: "कैटलॉग",
  navLog: "लॉग करें",
  navGsff: "GSFF 685",
  navRevista: "बिन पत्रिका",
  navProfile: "प्रोफ़ाइल",
  cannonBadge: "कैनन शॉट · प्राथमिकता #1",
  cannonTitle: "ग्लोबल साउथ में सर्वाधिक चर्चित",
  cannonSubtitle: "2 या अधिक देशों में एक साथ या 30 दिनों के भीतर रिलीज़ होने वाली ग्लोबल साउथ फ़िल्में स्वतः शीर्ष पर आती हैं।",
  territoriesSimultaneous: "देशों में समन्वित रिलीज़",
  rateIn3Taps: "3 टैप में लॉग करें",
  watchRadar: "आगमन रडार",
  radarActive: "रडार सक्रिय",
  geoculturalTitle: "देशवार दर्शक रेटिंग थर्मामीटर",
  humanAvg: "दर्शक औसत",
  aiEditorialBadge: "AI संपादकीय समीक्षा · दर्शक औसत से अलग",
  translateReview: "समीक्षा अनुवाद करें",
  viewOriginal: "मूल देखें",
  revistaTitle: "बिन पत्रिका",
  revistaEdition1: "अंक #1 · ग्लोबल साउथ फ़िल्म फ़ेस्टिवल विशेष",
  readingMode: "इमर्सिव रीडर",
  saveDiary: "डायरी में सहेजें"
};

const TR: Dictionary = {
  ...EN,
  tagline: "Küresel Güney Sineması · binxd.com",
  navHome: "Ana Sayfa",
  navExplore: "Katalog",
  navLog: "Kaydet",
  navGsff: "GSFF 685",
  navRevista: "Bin Dergi",
  navProfile: "Profil",
  cannonBadge: "TOP ATIŞI · 1 NUMARALI ÖNCELİK",
  cannonTitle: "Küresel Güney'de En Çok Konuşulanlar",
  cannonSubtitle: "2 veya daha fazla ülkede eşzamanlı ya da 30 günlük pencere içinde vizyona giren Küresel Güney filmleri otomatik olarak zirveye çıkar.",
  territoriesSimultaneous: "ülkede koordineli gösterim",
  rateIn3Taps: "3 dokunuşta kaydet",
  watchRadar: "Geliş Radarı",
  radarActive: "Radar aktif",
  geoculturalTitle: "Ülkelere Göre İzleyici Puanı Termometresi",
  humanAvg: "İzleyici ortalaması",
  aiEditorialBadge: "Yapay Zeka Editoryal İnceleme · İzleyici puanından ayrı",
  translateReview: "İncelemeyi çevir",
  viewOriginal: "Orijinalini gör",
  revistaTitle: "Bin Dergi",
  revistaEdition1: "Sayı 1 · Global South Film Festival Özel",
  readingMode: "Odaklı Okuma",
  saveDiary: "Günlüğe Kaydet"
};

const AR: Dictionary = {
  ...EN,
  tagline: "سينما الجنوب العالمي · binxd.com",
  navHome: "الرئيسية",
  navExplore: "الدليل",
  navLog: "سجّل فيلماً",
  navGsff: "GSFF 685",
  navRevista: "مجلة بين",
  navProfile: "ملفي",
  cannonBadge: "طلقة المدفع · الأولوية رقم 1",
  cannonTitle: "الأكثر تداولاً في الجنوب العالمي",
  cannonSubtitle: "ترتقي أفلام الجنوب العالمي التي تُعرض بالتزامن أو خلال 30 يوماً في دولتين أو أكثر تلقائياً إلى صدارة القائمة.",
  territoriesSimultaneous: "دول في نافذة عرض متزامنة",
  daysWindow: "يوماً بين العروض الأولى",
  rateIn3Taps: "سجّل في 3 لمسات",
  watchRadar: "رادار الوصول",
  radarActive: "الرادار مفعّل",
  geoculturalTitle: "مقياس التقييم الجغرافي الثقافي (تقييم الجمهور حسب الدولة)",
  humanAvg: "متوسط الجمهور",
  aiEditorialBadge: "نقد تحريري بالذكاء الاصطناعي · منفصل عن تقييم الجمهور",
  consensusTitle: "الإجماع والاختلاف",
  translateReview: "ترجم المراجعة",
  viewOriginal: "عرض الأصل",
  flagInaccuracy: "الإبلاغ عن عدم دقة",
  arrivedInMyCountry: "وصل إلى بلدي",
  releaseWindows: "نوافذ العرض غير المتزامنة حسب الدولة",
  gsffHeroTitle: "مهرجان سينما الجنوب العالمي · شفافية أسبوعية",
  gsffClaimTitle: "أثبت ملكية فيلمك وملفك (موافقة صريحة)",
  revistaTitle: "مجلة بين",
  revistaEdition1: "العدد الأول · ملف خاص لمهرجان سينما الجنوب العالمي",
  readingMode: "قراءة غامرة",
  themeCinema: "قاعة مظلمة",
  themeSepia: "بني دافئ",
  themeContrast: "تباين عالٍ",
  saveDiary: "حفظ في اليوميات"
};

const FA: Dictionary = {
  ...EN,
  tagline: "سینمای جنوب جهانی · binxd.com",
  navHome: "خانه",
  navExplore: "فهرست",
  navLog: "ثبت فیلم",
  navGsff: "GSFF 685",
  navRevista: "مجله بین",
  navProfile: "نمایه",
  cannonBadge: "شلیک توپ · اولویت شماره ۱",
  cannonTitle: "پربحث‌ترین‌های جنوب جهانی",
  cannonSubtitle: "فیلم‌های جنوب جهانی که هم‌زمان یا در بازه ۳۰ روزه در ۲ کشور یا بیشتر اکران شوند، به‌طور خودکار در صدر قرار می‌گیرند.",
  territoriesSimultaneous: "کشور در بازه هماهنگ",
  daysWindow: "روز فاصله میان اکران‌ها",
  rateIn3Taps: "ثبت در ۳ لمس",
  watchRadar: "رادار اکران",
  radarActive: "رادار فعال است",
  geoculturalTitle: "دماسنج امتیازدهی بر پایه کشور (امتیاز انسانی)",
  humanAvg: "میانگین تماشاگران",
  aiEditorialBadge: "نقد تحریریه هوش مصنوعی · جدا از میانگین انسانی",
  consensusTitle: "اجماع و اختلاف‌نظر",
  translateReview: "ترجمه نقد",
  viewOriginal: "مشاهده متن اصلی",
  flagInaccuracy: "گزارش خطا",
  arrivedInMyCountry: "در کشور من اکران شد",
  releaseWindows: "پنجره‌های اکران غیرهم‌زمان بر پایه کشور",
  gsffHeroTitle: "جشنواره فیلم جنوب جهانی · شفافیت هفتگی",
  gsffClaimTitle: "تأیید فیلم و نمایه کارگردان (رضایت صریح)",
  revistaTitle: "مجله بین",
  revistaEdition1: "شماره ۱ · ویژه جشنواره فیلم جنوب جهانی",
  readingMode: "حالت مطالعه",
  themeCinema: "سینمای تاریک",
  themeSepia: "سپیا گرم",
  themeContrast: "کنتراست بالا",
  saveDiary: "ذخیره در دفترچه"
};

export const DICTIONARIES: Record<Locale, Dictionary> = {
  pt: PT,
  en: EN,
  es: ES,
  zh: ZH,
  hi: HI,
  tr: TR,
  ar: AR,
  fa: FA
};

export function getLocaleMeta(locale: Locale): LocaleMeta {
  return LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
}
