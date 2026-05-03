export type RevenueStream = {
  id: string;
  name: string;
  category: StreamCategory;
  monthlyRevenue: number;
  growth: number; // % vs last month
  status: "active" | "growing" | "paused" | "new";
  icon: string;
  color: string;
};

export type StreamCategory =
  | "affiliation"
  | "digital-products"
  | "freelance"
  | "youtube"
  | "email-marketing"
  | "dropshipping"
  | "saas";

export type MonthlyData = {
  month: string;
  affiliation: number;
  "digital-products": number;
  freelance: number;
  youtube: number;
  "email-marketing": number;
  dropshipping: number;
  saas: number;
};

export const STREAM_META: Record<
  StreamCategory,
  { label: string; color: string; icon: string; description: string }
> = {
  affiliation: {
    label: "Affiliation",
    color: "#6366f1",
    icon: "🔗",
    description: "Commissions sur recommandations de produits tiers",
  },
  "digital-products": {
    label: "Produits Digitaux",
    color: "#f59e0b",
    icon: "📦",
    description: "Ebooks, templates, formations en ligne",
  },
  freelance: {
    label: "Freelance",
    color: "#10b981",
    icon: "💼",
    description: "Missions et prestations de services",
  },
  youtube: {
    label: "YouTube / Contenu",
    color: "#ef4444",
    icon: "🎬",
    description: "Monétisation vidéos, sponsoring, Super Chat",
  },
  "email-marketing": {
    label: "Email Marketing",
    color: "#3b82f6",
    icon: "📧",
    description: "Newsletter payante, promotions d'offres",
  },
  dropshipping: {
    label: "Dropshipping",
    color: "#8b5cf6",
    icon: "🛒",
    description: "Vente de produits physiques sans stock",
  },
  saas: {
    label: "SaaS / Abonnements",
    color: "#ec4899",
    icon: "⚙️",
    description: "Logiciels et services par abonnement récurrent",
  },
};

export const revenueStreams: RevenueStream[] = [
  {
    id: "aff-1",
    name: "Amazon Associates",
    category: "affiliation",
    monthlyRevenue: 420,
    growth: 12,
    status: "growing",
    icon: "🛍️",
    color: "#6366f1",
  },
  {
    id: "aff-2",
    name: "GetResponse Partner",
    category: "affiliation",
    monthlyRevenue: 310,
    growth: 8,
    status: "active",
    icon: "📨",
    color: "#6366f1",
  },
  {
    id: "dp-1",
    name: "Ebook SEO Mastery",
    category: "digital-products",
    monthlyRevenue: 780,
    growth: 22,
    status: "growing",
    icon: "📘",
    color: "#f59e0b",
  },
  {
    id: "dp-2",
    name: "Pack Templates Notion",
    category: "digital-products",
    monthlyRevenue: 560,
    growth: 35,
    status: "growing",
    icon: "🗂️",
    color: "#f59e0b",
  },
  {
    id: "fl-1",
    name: "Développement Web",
    category: "freelance",
    monthlyRevenue: 2400,
    growth: 5,
    status: "active",
    icon: "💻",
    color: "#10b981",
  },
  {
    id: "fl-2",
    name: "Copywriting",
    category: "freelance",
    monthlyRevenue: 900,
    growth: -3,
    status: "paused",
    icon: "✍️",
    color: "#10b981",
  },
  {
    id: "yt-1",
    name: "Chaîne Principale",
    category: "youtube",
    monthlyRevenue: 640,
    growth: 18,
    status: "growing",
    icon: "▶️",
    color: "#ef4444",
  },
  {
    id: "em-1",
    name: "Newsletter Business",
    category: "email-marketing",
    monthlyRevenue: 350,
    growth: 40,
    status: "new",
    icon: "📬",
    color: "#3b82f6",
  },
  {
    id: "ds-1",
    name: "Boutique Gadgets",
    category: "dropshipping",
    monthlyRevenue: 890,
    growth: 9,
    status: "active",
    icon: "📱",
    color: "#8b5cf6",
  },
  {
    id: "saas-1",
    name: "Outil Automatisation",
    category: "saas",
    monthlyRevenue: 1200,
    growth: 28,
    status: "growing",
    icon: "🤖",
    color: "#ec4899",
  },
];

export const monthlyHistory: MonthlyData[] = [
  {
    month: "Oct",
    affiliation: 490,
    "digital-products": 820,
    freelance: 2900,
    youtube: 480,
    "email-marketing": 180,
    dropshipping: 720,
    saas: 750,
  },
  {
    month: "Nov",
    affiliation: 560,
    "digital-products": 950,
    freelance: 3100,
    youtube: 520,
    "email-marketing": 220,
    dropshipping: 780,
    saas: 860,
  },
  {
    month: "Déc",
    affiliation: 710,
    "digital-products": 1400,
    freelance: 2600,
    youtube: 610,
    "email-marketing": 260,
    dropshipping: 1100,
    saas: 940,
  },
  {
    month: "Jan",
    affiliation: 580,
    "digital-products": 1020,
    freelance: 2800,
    youtube: 540,
    "email-marketing": 280,
    dropshipping: 840,
    saas: 1020,
  },
  {
    month: "Fév",
    affiliation: 620,
    "digital-products": 1100,
    freelance: 3000,
    youtube: 580,
    "email-marketing": 310,
    dropshipping: 860,
    saas: 1100,
  },
  {
    month: "Mar",
    affiliation: 650,
    "digital-products": 1180,
    freelance: 3200,
    youtube: 620,
    "email-marketing": 330,
    dropshipping: 870,
    saas: 1150,
  },
  {
    month: "Avr",
    affiliation: 730,
    "digital-products": 1340,
    freelance: 3300,
    youtube: 640,
    "email-marketing": 350,
    dropshipping: 890,
    saas: 1200,
  },
];

export const affiliateLinks = [
  {
    id: "1",
    name: "Amazon Associates",
    url: "https://amzn.to/xxx",
    clicks: 1240,
    conversions: 87,
    rate: 7.0,
    commission: 420,
    program: "Amazon",
  },
  {
    id: "2",
    name: "GetResponse",
    url: "https://gr8.com/xxx",
    clicks: 840,
    conversions: 31,
    rate: 3.7,
    commission: 310,
    program: "GetResponse",
  },
  {
    id: "3",
    name: "Semrush Affiliate",
    url: "https://semrush.com/ref/xxx",
    clicks: 320,
    conversions: 12,
    rate: 3.75,
    commission: 198,
    program: "Semrush",
  },
  {
    id: "4",
    name: "Hostinger Partner",
    url: "https://hostinger.fr/?ref=xxx",
    clicks: 670,
    conversions: 44,
    rate: 6.6,
    commission: 264,
    program: "Hostinger",
  },
];

export const digitalProducts = [
  {
    id: "1",
    name: "SEO Mastery 2025",
    type: "Ebook",
    price: 27,
    sales: 29,
    revenue: 780,
    platform: "Gumroad",
    rating: 4.8,
  },
  {
    id: "2",
    name: "Pack Templates Notion Business",
    type: "Template",
    price: 19,
    sales: 29,
    revenue: 560,
    platform: "Gumroad",
    rating: 4.9,
  },
  {
    id: "3",
    name: "Formation Automatisation IA",
    type: "Cours",
    price: 97,
    sales: 8,
    revenue: 776,
    platform: "Teachable",
    rating: 4.7,
  },
  {
    id: "4",
    name: "Checklist Lancement Produit",
    type: "Template",
    price: 9,
    sales: 52,
    revenue: 468,
    platform: "Gumroad",
    rating: 4.6,
  },
];

export const freelanceProjects = [
  {
    id: "1",
    client: "AgenceX",
    project: "Refonte site e-commerce",
    status: "En cours",
    budget: 2400,
    paid: 1200,
    deadline: "2025-05-20",
    type: "Dev",
  },
  {
    id: "2",
    client: "StartupY",
    project: "Landing page SaaS",
    status: "Terminé",
    budget: 800,
    paid: 800,
    deadline: "2025-04-15",
    type: "Dev",
  },
  {
    id: "3",
    client: "Boutique Z",
    project: "Rédaction 10 fiches produits",
    status: "En attente",
    budget: 350,
    paid: 0,
    deadline: "2025-05-30",
    type: "Copywriting",
  },
  {
    id: "4",
    client: "MediaGroup",
    project: "Scripts vidéos YouTube x5",
    status: "En cours",
    budget: 550,
    paid: 275,
    deadline: "2025-05-10",
    type: "Copywriting",
  },
];

export const youtubeStats = {
  subscribers: 12400,
  subscribersGrowth: 340,
  totalViews: 284000,
  monthlyViews: 42000,
  watchHours: 1820,
  adRevenue: 490,
  sponsoring: 150,
  videos: [
    {
      id: "1",
      title: "Comment créer 7 sources de revenus en ligne",
      views: 18400,
      likes: 920,
      revenue: 94,
      date: "2025-04-10",
    },
    {
      id: "2",
      title: "Le guide ultime du dropshipping en 2025",
      views: 12300,
      likes: 610,
      revenue: 67,
      date: "2025-04-03",
    },
    {
      id: "3",
      title: "J'ai testé 10 outils IA pendant 30 jours",
      views: 9800,
      likes: 480,
      revenue: 53,
      date: "2025-03-28",
    },
    {
      id: "4",
      title: "Mon bilan financier : 8 500€/mois passifs",
      views: 24600,
      likes: 1240,
      revenue: 128,
      date: "2025-03-20",
    },
  ],
};

export const emailStats = {
  subscribers: 3840,
  openRate: 38.4,
  clickRate: 9.2,
  campaigns: [
    {
      id: "1",
      subject: "5 outils IA que j'utilise chaque jour",
      sent: 3840,
      opened: 1475,
      clicked: 354,
      revenue: 140,
      date: "2025-04-28",
    },
    {
      id: "2",
      subject: "Offre exclusive : Formation -40%",
      sent: 3780,
      opened: 1247,
      clicked: 289,
      revenue: 210,
      date: "2025-04-14",
    },
    {
      id: "3",
      subject: "Mon système de veille en 3 étapes",
      sent: 3710,
      opened: 1524,
      clicked: 298,
      revenue: 0,
      date: "2025-04-07",
    },
  ],
};

export const dropshippingProducts = [
  {
    id: "1",
    name: "Support téléphone magnétique voiture",
    sku: "SPT-001",
    price: 24.99,
    cost: 6.2,
    margin: 75,
    sold: 84,
    revenue: 2099,
    stock: "illimité",
    status: "Top seller",
  },
  {
    id: "2",
    name: "Câble charge rapide 3-en-1",
    sku: "CAB-003",
    price: 14.99,
    cost: 3.8,
    margin: 75,
    sold: 61,
    revenue: 914,
    stock: "illimité",
    status: "Actif",
  },
  {
    id: "3",
    name: "Mini projecteur LED portable",
    sku: "PRJ-007",
    price: 59.99,
    cost: 22,
    margin: 63,
    sold: 12,
    revenue: 720,
    stock: "illimité",
    status: "Actif",
  },
];

export const saasProducts = [
  {
    id: "1",
    name: "Outil Automatisation IA",
    plan: "Pro mensuel",
    mrr: 980,
    subscribers: 49,
    churn: 2.1,
    growth: 28,
    status: "Croissance",
  },
  {
    id: "2",
    name: "Dashboard Analytics",
    plan: "Starter mensuel",
    mrr: 220,
    subscribers: 22,
    churn: 4.5,
    growth: 10,
    status: "Stable",
  },
];
