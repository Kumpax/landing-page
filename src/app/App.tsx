import { useState, useEffect, useRef, type ReactNode, type ComponentType } from "react";
import {
  ShoppingCart, MapPin, Building2, CreditCard, Settings,
  ArrowRight, Menu, X, Check, BarChart3, Users, Globe,
  Package, Bell, Code2, Headphones, GraduationCap,
  RefreshCw, DollarSign, Mail,
  TrendingUp, Zap, ChevronRight, Phone, Search,
  FileText, Activity, Send,
} from "lucide-react";
import {
  SiJavascript, SiReact, SiTypescript, SiAngular, SiNodedotjs,
  SiMongodb, SiDocker, SiPython, SiDjango,
} from "react-icons/si";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Solutions", href: "#solutions" },
  { label: "Services", href: "#services" },
  { label: "Équipe", href: "#equipe" },
];

const STATS = [
  { value: "50+", label: "Entreprises" },
  { value: "5", label: "Pays" },
  { value: "5", label: "Plateformes" },
  { value: "98%", label: "Satisfaction" },
];

const TRUST_POINTS = [
  {
    icon: Code2,
    title: "Expertise technologique",
    tagline: "Une maîtrise technique solide, au service de vos ambitions.",
  },
  {
    icon: Zap,
    title: "Solutions innovantes",
    tagline: "Des solutions innovantes qui anticipent les besoins de demain.",
  },
  {
    icon: Headphones,
    title: "Support réactif",
    tagline: "Un support réactif, présent à chaque étape de votre projet.",
  },
  {
    icon: Globe,
    title: "Technologies modernes",
    tagline: "Des technologies modernes, robustes et pensées pour durer.",
  },
];

const DEV_SKILLS = [
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Angular", Icon: SiAngular, color: "#DD0031" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Django", Icon: SiDjango, color: "#092E20" },
];

const DOMAIN_CARDS = [
  {
    icon: BarChart3,
    title: "Science des données & IA",
    description:
      "De l'analyse prédictive aux modèles d'intelligence artificielle sur mesure, nous transformons vos données en décisions.",
  },
  {
    icon: Search,
    title: "Collecte de données",
    description:
      "Des pipelines fiables pour capter, structurer et fiabiliser la donnée, quelle que soit sa source.",
  },
];

const IMPACT_STATS = [
  { icon: Package, value: 10, suffix: "+", label: "Projets livrés" },
  { icon: Headphones, value: 7, suffix: "/7 j", label: "Support disponible" },
  { icon: Zap, value: 5, suffix: "+", label: "Solutions innovantes" },
  { icon: Settings, value: 3, suffix: "+ ans", label: "Expertise ERP" },
  { icon: Globe, value: 4, suffix: "", label: "Pays de déploiement" },
];

const APPROACH_STEPS = [
  {
    number: 1,
    title: "Découverte",
    description: "Un échange pour cerner vos objectifs, vos contraintes et vos priorités.",
  },
  {
    number: 2,
    title: "Analyse",
    description: "Une étude approfondie de vos besoins pour cadrer la solution idéale.",
  },
  {
    number: 3,
    title: "Conception",
    description: "La maquette et l'architecture de votre solution prennent forme.",
  },
  {
    number: 4,
    title: "Développement",
    description: "Nos équipes construisent votre solution, avec des points d'étape réguliers.",
  },
  {
    number: 5,
    title: "Déploiement",
    description: "Votre solution est mise en ligne et vos équipes sont formées.",
  },
  {
    number: 6,
    title: "Support",
    description: "Un accompagnement continu pour faire évoluer votre solution sereinement.",
  },
];

// Kept in sync with --primary / --turquoise in src/styles/theme.css — used to
// shade each "Notre approche" timeline step consistently with the gradient line.
const APPROACH_GRADIENT_FROM = "#1234B0";
const APPROACH_GRADIENT_TO = "#22D3EE";

// Interpolates between two "#rrggbb" colors, t in [0, 1] — used to shade each
// timeline step consistently with the primary → turquoise gradient line.
function mixHex(hexA: string, hexB: string, t: number) {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

const PRODUCTS = [
  {
    id: "store",
    name: "KumpaX Store",
    tagline: "La vente en ligne, enfin simple",
    description:
      "Plateforme e-commerce complète permettant de vendre en ligne avec une expérience moderne. Gérez votre catalogue, vos paiements et vos commandes depuis un tableau de bord unifié.",
    icon: ShoppingCart,
    color: "#6366F1",
    features: [
      "Catalogue produits illimité",
      "Paiement sécurisé multi-méthodes",
      "Gestion des commandes en temps réel",
      "Système de promotions avancé",
      "Dashboard analytics complet",
    ],
    useCase: "Idéal pour les PME, boutiques et marques souhaitant digitaliser leurs ventes.",
  },
  {
    id: "visitapp",
    name: "VisitApp",
    tagline: "Vos commerciaux terrain, toujours connectés",
    description:
      "Plateforme de suivi commercial B2B permettant le tracking des ventes terrain. Géolocalisation en temps réel, rapports automatisés et statistiques de performance pour maximiser l'efficacité de vos équipes.",
    icon: MapPin,
    color: "#10B981",
    features: [
      "Géolocalisation en temps réel",
      "Suivi des commerciaux terrain",
      "Rapports de visite automatisés",
      "Statistiques de performance",
      "Historique complet des visites",
    ],
    useCase:
      "Pour les forces de vente terrain des entreprises B2B cherchant à optimiser leurs opérations commerciales.",
  },
  {
    id: "maximmo",
    name: "MaxImmo",
    tagline: "La gestion immobilière modernisée",
    description:
      "Solution complète pour agences immobilières. Gérez loyers, contrats, maintenance et documents depuis une interface unique et intuitive pensée pour les professionnels.",
    icon: Building2,
    color: "#F59E0B",
    features: [
      "Paiement des loyers en ligne",
      "Gestion des contrats digitaux",
      "Suivi de la maintenance",
      "Gestion documentaire centralisée",
      "Notifications automatiques locataires",
    ],
    useCase:
      "Pour les agences immobilières et gestionnaires de patrimoine souhaitant moderniser leur gestion.",
  },
  {
    id: "kumpacard",
    name: "KumpaCard",
    tagline: "Votre identité professionnelle, digitale",
    description:
      "Plateforme de cartes de visite digitales. Partagez votre profil professionnel instantanément via QR Code, NFC ou lien. Personnalisez et trackez vos échanges en temps réel.",
    icon: CreditCard,
    color: "#3B5BFF",
    features: [
      "QR Code personnalisé",
      "Partage instantané — NFC, lien, QR",
      "Profils professionnels enrichis",
      "Analytics de partage et de scan",
      "Personnalisation complète",
    ],
    useCase:
      "Pour les professionnels, équipes commerciales et entrepreneurs souhaitant moderniser leur réseautage.",
  },
];

const ODOO_SERVICES = [
  { icon: Search, label: "Audit" },
  { icon: Settings, label: "Installation" },
  { icon: Code2, label: "Personnalisation" },
  { icon: Zap, label: "Développement" },
  { icon: RefreshCw, label: "Migration" },
  { icon: GraduationCap, label: "Formation" },
  { icon: Headphones, label: "Support" },
  { icon: Globe, label: "Déploiement" },
];

const ODOO_MODULES = [
  { icon: Users, name: "CRM" },
  { icon: TrendingUp, name: "Ventes" },
  { icon: DollarSign, name: "Comptabilité" },
  { icon: Package, name: "Stock" },
  { icon: ShoppingCart, name: "Achats" },
  { icon: Users, name: "RH" },
  { icon: BarChart3, name: "Projets" },
  { icon: Globe, name: "E-commerce" },
  { icon: FileText, name: "Facturation" },
  { icon: Settings, name: "Fabrication" },
  { icon: Bell, name: "Marketing" },
  { icon: Activity, name: "Helpdesk" },
];

const TEAM = [
  {
    name: "Alexis Kumba",
    role: "CEO & Co-fondateur",
    bio: "Entrepreneur passionné par la transformation digitale en Afrique. 8 ans d'expérience en développement de produits tech.",
    initials: "AK",
    color: "#1234B0",
  },
  {
    name: "Marie Essomba",
    role: "CTO & Architecte Systèmes",
    bio: "Ingénieure logicielle spécialisée en architecture cloud. Expérience dans de grandes entreprises tech internationales.",
    initials: "ME",
    color: "#10B981",
  },
  {
    name: "Jean-Pierre Ngono",
    role: "Lead Product Designer",
    bio: "Designer UX/UI expert en expériences digitales. Approche centrée sur l'utilisateur africain et ses usages réels.",
    initials: "JN",
    color: "#F59E0B",
  },
  {
    name: "Sandra Mballa",
    role: "Head of Sales & Partnerships",
    bio: "Spécialiste en développement commercial B2B et partenariats stratégiques en Afrique centrale et de l'ouest.",
    initials: "SM",
    color: "#6366F1",
  },
];

// ─────────────────────────────────────────────
// LOGO
// ─────────────────────────────────────────────

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center font-black text-white text-[11px] tracking-tighter select-none"
        style={{ background: "linear-gradient(135deg, #1234B0 0%, #3B5BFF 100%)" }}
      >
        KX
      </div>
      <span
        className={`text-[1.05rem] font-bold tracking-tight leading-none ${light ? "text-white" : "text-[#080C1E]"}`}
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        Kumpa<span style={{ color: light ? "#93A8FF" : "#1234B0" }}>X</span>
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────
// BROWSER FRAME WRAPPER
// ─────────────────────────────────────────────

function BrowserFrame({ url, children, height = 300 }: { url: string; children: ReactNode; height?: number }) {
  return (
    <div className="rounded-xl overflow-hidden border border-black/10 shadow-2xl bg-[#0F1117]">
      <div className="bg-[#1C1F2A] px-4 py-2.5 flex items-center gap-2 border-b border-white/10">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 mx-3">
          <div className="bg-white/10 rounded px-3 py-0.5 text-white/40 text-[9px] text-center max-w-[180px] mx-auto">
            {url}
          </div>
        </div>
      </div>
      <div style={{ height }} className="overflow-hidden">
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PRODUCT MOCK UIs
// ─────────────────────────────────────────────

function StoreMockUI() {
  return (
    <BrowserFrame url="store.kumpax.com" height={308}>
      <div className="flex h-full text-xs">
        <div className="w-36 bg-[#161B2E] border-r border-white/10 p-2.5 flex flex-col gap-0.5 flex-shrink-0">
          <div className="flex items-center gap-2 px-2 py-1.5 mb-2">
            <div className="w-5 h-5 rounded bg-[#1234B0] flex items-center justify-center text-white text-[7px] font-black flex-shrink-0">KX</div>
            <span className="text-white text-[10px] font-semibold">Store</span>
          </div>
          {["Dashboard", "Produits", "Commandes", "Clients", "Promotions", "Rapports"].map((item, i) => (
            <div key={item} className={`px-2.5 py-1.5 rounded text-[10px] flex items-center gap-2 ${i === 0 ? "bg-[#1234B0] text-white" : "text-white/40"}`}>
              <div className={`w-1 h-1 rounded-full flex-shrink-0 ${i === 0 ? "bg-white" : "bg-white/20"}`} />
              {item}
            </div>
          ))}
        </div>
        <div className="flex-1 p-3 overflow-hidden bg-[#0F1117]">
          <div className="text-white/80 font-semibold text-[11px] mb-2.5">Vue d'ensemble</div>
          <div className="grid grid-cols-3 gap-2 mb-2.5">
            {[
              { label: "Revenus", value: "2.4M FCFA", change: "+12%" },
              { label: "Commandes", value: "347", change: "+8%" },
              { label: "Produits", value: "128", change: "+3" },
            ].map((s) => (
              <div key={s.label} className="bg-[#1C2035] rounded-lg p-2">
                <div className="text-white/30 text-[8px] uppercase tracking-wider">{s.label}</div>
                <div className="text-white text-[12px] font-bold mt-0.5">{s.value}</div>
                <div className="text-green-400 text-[8px]">{s.change}</div>
              </div>
            ))}
          </div>
          <div className="bg-[#1C2035] rounded-lg p-2.5 mb-2.5">
            <div className="flex justify-between mb-1.5">
              <span className="text-white/50 text-[9px]">Ventes mensuelles</span>
              <span className="text-white/20 text-[8px]">6 derniers mois</span>
            </div>
            <svg width="100%" height="48" viewBox="0 0 200 48" preserveAspectRatio="none">
              <defs>
                <linearGradient id="storeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B5BFF" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#3B5BFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 38 L33 32 L66 26 L100 15 L133 20 L166 8 L200 4" stroke="#3B5BFF" strokeWidth="2" fill="none" strokeLinejoin="round" />
              <path d="M0 38 L33 32 L66 26 L100 15 L133 20 L166 8 L200 4 L200 48 L0 48 Z" fill="url(#storeGrad)" />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { name: "Chemise Premium", price: "12 500 FCFA", sold: 89 },
              { name: "Pantalon Slim", price: "18 000 FCFA", sold: 54 },
            ].map((p) => (
              <div key={p.name} className="bg-[#1C2035] rounded-lg p-2 flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-[#1234B0]/40 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-white/80 text-[9px] font-medium truncate">{p.name}</div>
                  <div className="text-[#3B5BFF] text-[8px]">{p.price}</div>
                  <div className="text-white/30 text-[8px]">{p.sold} vendus</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function VisitAppMockUI() {
  return (
    <div className="rounded-xl overflow-hidden border border-black/10 shadow-2xl bg-white text-xs select-none">
      <div className="bg-[#0D1117] px-4 py-2.5 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="text-white/50 text-[9px]">VisitApp — Suivi Terrain</span>
      </div>
      <div className="flex" style={{ height: 308 }}>
        <div className="flex-1 relative bg-[#EBF0F7] overflow-hidden">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, #C2CDE0 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 260 308" preserveAspectRatio="none">
            <path d="M0 110 Q90 95 130 160 Q175 220 260 200" stroke="#B8C8DE" strokeWidth="8" fill="none" />
            <path d="M0 215 Q65 190 130 160 Q200 130 260 90" stroke="#C2D0E4" strokeWidth="5" fill="none" />
            <path d="M85 0 Q95 85 130 160 Q165 235 155 308" stroke="#D0DCED" strokeWidth="4" fill="none" />
          </svg>
          {[
            { x: 28, y: 36, init: "MT", color: "#10B981", name: "M. Tchoua" },
            { x: 57, y: 60, init: "SA", color: "#1234B0", name: "S. Abena" },
            { x: 43, y: 78, init: "PF", color: "#F59E0B", name: "P. Fouda" },
          ].map((pin) => (
            <div key={pin.name} className="absolute flex flex-col items-center" style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: "translate(-50%, -50%)" }}>
              <div className="w-7 h-7 rounded-full border-2 border-white shadow-md flex items-center justify-center text-[7px] font-bold text-white" style={{ background: pin.color }}>
                {pin.init}
              </div>
              <div className="bg-white/90 px-1.5 py-0.5 rounded text-[7px] font-medium text-gray-700 mt-0.5 shadow-sm whitespace-nowrap">
                {pin.name}
              </div>
            </div>
          ))}
        </div>
        <div className="w-44 bg-white border-l border-gray-100 p-3 flex flex-col gap-3 flex-shrink-0">
          <div>
            <div className="text-gray-400 text-[8px] uppercase tracking-wider mb-2 font-medium">Aujourd'hui</div>
            <div className="grid grid-cols-2 gap-1.5">
              {[{ label: "Visites", value: "12" }, { label: "Km", value: "87" }, { label: "Prospects", value: "5" }, { label: "Contrats", value: "2" }].map((s) => (
                <div key={s.label} className="bg-gray-50 rounded-lg p-2">
                  <div className="text-gray-400 text-[7px] uppercase">{s.label}</div>
                  <div className="text-gray-900 text-[13px] font-bold">{s.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-gray-400 text-[8px] uppercase tracking-wider mb-2 font-medium">Commerciaux</div>
            <div className="space-y-2">
              {[{ name: "M. Tchoua", status: "En visite", dot: "#10B981" }, { name: "S. Abena", status: "En déplacement", dot: "#1234B0" }, { name: "P. Fouda", status: "Pause", dot: "#F59E0B" }].map((c) => (
                <div key={c.name} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: c.dot }} />
                  <div>
                    <div className="text-gray-800 text-[9px] font-medium">{c.name}</div>
                    <div className="text-gray-400 text-[8px]">{c.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-2.5 mt-auto">
            <div className="text-gray-400 text-[8px] mb-1.5 uppercase tracking-wider font-medium">Objectif mois</div>
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-[#10B981]" style={{ width: "68%" }} />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-gray-400 text-[8px]">68%</span>
              <span className="text-gray-600 text-[8px] font-medium">34 / 50</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MaxImmoMockUI() {
  return (
    <div className="rounded-xl overflow-hidden border border-black/10 shadow-2xl bg-white text-xs select-none">
      <div className="bg-[#0D1117] px-4 py-2.5 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="text-white/50 text-[9px]">MaxImmo — Gestion Immobilière</span>
      </div>
      <div style={{ height: 308 }} className="overflow-hidden">
        <div className="grid grid-cols-4 border-b border-gray-100">
          {[
            { label: "Biens", value: "48", color: "#F59E0B" },
            { label: "Loyers perçus", value: "87%", color: "#10B981" },
            { label: "Maintenance", value: "3", color: "#EF4444" },
            { label: "Contrats actifs", value: "41", color: "#1234B0" },
          ].map((s, i) => (
            <div key={s.label} className={`p-3 text-center ${i < 3 ? "border-r border-gray-100" : ""}`}>
              <div className="font-bold text-base" style={{ color: s.color }}>{s.value}</div>
              <div className="text-gray-400 text-[8px] uppercase tracking-wide mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {["Bien", "Locataire", "Loyer", "Statut"].map((h) => (
                <th key={h} className="px-3 py-2 text-[8px] uppercase text-gray-400 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { bien: "Apt. Bastos 3P", tenant: "P. Mbongo", loyer: "250K FCFA", st: "paid" },
              { bien: "Villa Omnisport", tenant: "J. Ateba", loyer: "450K FCFA", st: "paid" },
              { bien: "Studio Nlongkak", tenant: "A. Nkeng", loyer: "80K FCFA", st: "pending" },
              { bien: "Apt. Akwa 2P", tenant: "R. Diboti", loyer: "180K FCFA", st: "late" },
            ].map((row) => (
              <tr key={row.bien} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                <td className="px-3 py-2.5 text-[9px] text-gray-800 font-medium">{row.bien}</td>
                <td className="px-3 py-2.5 text-[9px] text-gray-500">{row.tenant}</td>
                <td className="px-3 py-2.5 text-[9px] text-gray-800 font-mono">{row.loyer}</td>
                <td className="px-3 py-2.5">
                  <span className={`px-1.5 py-0.5 rounded text-[7px] font-semibold ${row.st === "paid" ? "bg-emerald-50 text-emerald-700" : row.st === "pending" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"}`}>
                    {row.st === "paid" ? "Payé" : row.st === "pending" ? "En attente" : "Retard"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KumpaCardMockUI() {
  return (
    <div className="rounded-xl overflow-hidden border border-black/10 shadow-2xl bg-[#F0F3FA] text-xs select-none">
      <div className="bg-[#0D1117] px-4 py-2.5 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="text-white/50 text-[9px]">KumpaCard — Profil Professionnel</span>
      </div>
      <div className="flex gap-5 p-5" style={{ height: 308 }}>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-52 rounded-2xl p-5 shadow-2xl relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0F1B8C 0%, #1234B0 55%, #3B5BFF 100%)" }}>
            <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/10" />
            <div className="absolute -bottom-5 -left-5 w-20 h-20 rounded-full bg-white/5" />
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white/20 mb-3 flex items-center justify-center">
                <span className="text-white text-xs font-black">AK</span>
              </div>
              <div className="text-white font-bold text-sm">Alexis Kumba</div>
              <div className="text-white/60 text-[10px] mt-0.5">CEO — KumpaX</div>
              <div className="mt-3.5 space-y-1.5">
                {[
                  { Icon: Mail, text: "alexis@kumpax.com" },
                  // TODO: remplacer par le vrai numéro de téléphone KumpaX avant mise en production
                  { Icon: Phone, text: "+237 6XX XXX XXX" },
                  { Icon: Globe, text: "kumpax.com" },
                ].map(({ Icon, text }) => (
                  <div key={text} className="text-white/50 text-[9px] flex items-center gap-1.5">
                    <Icon className="w-2.5 h-2.5 flex-shrink-0" />{text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="w-36 flex flex-col gap-3 flex-shrink-0">
          <div className="bg-white rounded-xl p-3 flex flex-col items-center shadow-sm">
            <div className="text-gray-400 text-[8px] uppercase tracking-wider mb-2 font-medium">QR Code</div>
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <rect width="64" height="64" rx="4" fill="white" />
              <rect x="3" y="3" width="18" height="18" rx="2" fill="#080C1E" />
              <rect x="5" y="5" width="14" height="14" rx="1" fill="white" />
              <rect x="7" y="7" width="10" height="10" rx="0.5" fill="#080C1E" />
              <rect x="43" y="3" width="18" height="18" rx="2" fill="#080C1E" />
              <rect x="45" y="5" width="14" height="14" rx="1" fill="white" />
              <rect x="47" y="7" width="10" height="10" rx="0.5" fill="#080C1E" />
              <rect x="3" y="43" width="18" height="18" rx="2" fill="#080C1E" />
              <rect x="5" y="45" width="14" height="14" rx="1" fill="white" />
              <rect x="7" y="47" width="10" height="10" rx="0.5" fill="#080C1E" />
              {[24,28,32,36,40,24,40,28,36,24,28,32,36,40,24,28,40].map((x, i) => {
                const ys = [3,3,3,3,3,7,7,11,11,15,15,15,15,15,19,19,19];
                return <rect key={i} x={x} y={ys[i]} width="3" height="3" fill="#080C1E" />;
              })}
              {[3,7,11,15,19,23,27,31,35,39,43,47,51,55,59].map((x, i) => (
                i % 3 !== 1 ? <rect key={`r${i}`} x={x} y={24} width="3" height="3" fill="#080C1E" /> : null
              ))}
              {[3,11,19,27,35,43,51,59].map((x, i) => (
                <rect key={`b${i}`} x={x} y={i % 2 === 0 ? 28 : 32} width="3" height="3" fill="#080C1E" />
              ))}
            </svg>
            <div className="text-[#3B5BFF] text-[8px] mt-2 font-semibold">Partager</div>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm flex-1">
            <div className="text-gray-400 text-[8px] uppercase tracking-wider mb-3 font-medium">Analytics</div>
            <div className="space-y-2.5">
              {[{ label: "Scans", value: "243", pct: 80 }, { label: "Vues", value: "891", pct: 95 }, { label: "Contacts", value: "67", pct: 40 }].map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-500 text-[9px]">{s.label}</span>
                    <span className="text-gray-900 text-[10px] font-bold">{s.value}</span>
                  </div>
                  <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-[#3B5BFF]" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// AFRICA MAP HERO VISUAL
// ─────────────────────────────────────────────

// Large, low-opacity Africa silhouette used as a single background watermark
// spanning the whole hero — deliberately covers the full section (not just the
// right column) so the left (text) and right (map) halves read as one unified
// backdrop instead of two separate zones.
function AfricaBackdrop() {
  return (
    <svg
      viewBox="0 0 210 260"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none hidden lg:block"
      aria-hidden="true"
    >
      <path
        d="M72 10 L138 6 L168 15 L175 42 C185 60,192 80,196 100 L200 110 L188 130 L174 152 L164 178 L154 202 L140 225 L108 242 L84 228 L65 206 L54 182 L48 158 L40 135 L28 118 L22 102 L26 86 L22 74 L22 64 L20 56 L24 48 L20 42 L28 35 L38 26 L52 16 Z"
        fill="#1234B0"
      />
    </svg>
  );
}

function AfricaMapVisual() {
  // HQ = Dakar (Sénégal).
  const kx = 50;
  const ky = 60;

  // `delay` staggers the traveling-signal animation so it reads as radiating
  // outward from Dakar — roughly proportional to distance from the HQ node.
  const cities = [
    { x: 35, y: 95,  name: "Banjul-Serrekunda", side: "left",  delay: 0    },
    { x: 42, y: 122, name: "Conakry",           side: "left",  delay: 0.35 },
    { x: 95, y: 190, name: "Kinshasa",          side: "right", delay: 0.7  },
  ];

  return (
    <div className="relative w-full h-full min-h-[420px]">
      {/* Dot-grid background */}
      <div
        className="absolute inset-0 rounded-none"
        style={{
          backgroundImage: "radial-gradient(circle, #C9D5EC 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Main SVG */}
      <svg
        viewBox="0 0 210 260"
        className="absolute inset-0 w-full h-full"
        style={{ maxHeight: 520 }}
        aria-label="Carte de présence KumpaX en Afrique"
      >
        <defs>
          <radialGradient id="kxGlow" cx="38%" cy="57%" r="45%">
            <stop offset="0%" stopColor="#1234B0" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#1234B0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft glow behind the continent */}
        <ellipse cx="108" cy="135" rx="90" ry="108" fill="url(#kxGlow)" />

        {/* Africa silhouette */}
        <path
          d="M72 10 L138 6 L168 15 L175 42 C185 60,192 80,196 100 L200 110 L188 130 L174 152 L164 178 L154 202 L140 225 L108 242 L84 228 L65 206 L54 182 L48 158 L40 135 L28 118 L22 102 L26 86 L22 74 L22 64 L20 56 L24 48 L20 42 L28 35 L38 26 L52 16 Z"
          fill="rgba(18,52,176,0.045)"
          stroke="#1234B0"
          strokeWidth="1.2"
          strokeOpacity="0.2"
          strokeLinejoin="round"
        />

        {/* Connection lines from Dakar — the dash pattern travels outward on a
            loop, standing in for live signal/traffic instead of a static line. */}
        {cities.map((c, i) => (
          <line
            key={i}
            className="map-connection"
            x1={kx} y1={ky} x2={c.x} y2={c.y}
            stroke="#1234B0"
            strokeWidth="0.65"
            strokeOpacity="0.22"
            strokeDasharray="4 4"
            style={{ animationDelay: `${c.delay}s` }}
          />
        ))}

        {/* Remote city dots + labels */}
        {cities.map((c) => (
          <g key={c.name}>
            <circle
              className="map-ping"
              cx={c.x} cy={c.y} r="2"
              fill="none"
              stroke="#3B5BFF"
              strokeWidth="1"
              style={{ animationDelay: `${c.delay}s` }}
            />
            <circle cx={c.x} cy={c.y} r="4.5" fill="#3B5BFF" fillOpacity="0.12" />
            <circle cx={c.x} cy={c.y} r="2.5" fill="#3B5BFF" fillOpacity="0.55" />
            <circle cx={c.x} cy={c.y} r="1.2" fill="#3B5BFF" />
            <text
              x={c.side === "right" ? c.x + 6 : c.side === "left" ? c.x - 6 : c.x}
              y={c.side === "middle" ? c.y - 6 : c.y + 1.5}
              fontSize="6.5"
              fill="#6B7491"
              textAnchor={c.side === "right" ? "start" : c.side === "left" ? "end" : "middle"}
              fontFamily="Inter,sans-serif"
            >
              {c.name}
            </text>
          </g>
        ))}

        {/* KumpaX HQ — Dakar */}
        <circle className="map-ping" cx={kx} cy={ky} r="2" fill="none" stroke="#1234B0" strokeWidth="1" />
        <circle cx={kx} cy={ky} r="18" fill="#1234B0" fillOpacity="0.07" />
        <circle cx={kx} cy={ky} r="10" fill="#1234B0" fillOpacity="0.13" />
        <circle cx={kx} cy={ky} r="5"  fill="#1234B0" />
        <circle cx={kx} cy={ky} r="2"  fill="white" />

        {/* Label chip — placed above the dot (HQ sits near the top-left of the canvas) */}
        <rect x="22" y="20" width="56" height="14" rx="3.5" fill="white" fillOpacity="0.92" />
        <text x="50" y="30.5" fontSize="6.8" fill="#1234B0" textAnchor="middle" fontFamily="Inter,sans-serif" fontWeight="600">
          KumpaX · Dakar
        </text>
      </svg>

      {/* Floating stat cards */}
      <div className="absolute top-6 right-6 bg-white rounded-xl px-3.5 py-2.5 shadow-lg border border-gray-100 pointer-events-none">
        <div className="text-[9px] text-gray-400 uppercase tracking-wider mb-0.5">Présence</div>
        <div className="text-lg font-bold text-[#080C1E]" style={{ fontFamily: "'Outfit',sans-serif" }}>4 pays</div>
      </div>
      <div className="absolute bottom-16 left-6 bg-white rounded-xl px-3.5 py-2.5 shadow-lg border border-gray-100 pointer-events-none">
        <div className="text-[9px] text-gray-400 uppercase tracking-wider mb-0.5">Entreprises</div>
        <div className="text-lg font-bold text-[#1234B0]" style={{ fontFamily: "'Outfit',sans-serif" }}>50+</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCROLL REVEAL
// Fades a block in + slight translate-y when it enters the viewport.
// Native IntersectionObserver, no animation library. Respects
// prefers-reduced-motion by skipping the observer and showing content immediately.
// ─────────────────────────────────────────────

function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────
// ANIMATED STAT
// Counts up from 0 to its target value once the stat enters the viewport
// (native IntersectionObserver + requestAnimationFrame, ease-out, no library).
// Respects prefers-reduced-motion by showing the final value immediately.
// ─────────────────────────────────────────────

function AnimatedStat({
  icon: Icon,
  value,
  suffix = "",
  label,
  duration = 1000,
}: {
  icon: ComponentType<{ className?: string }>;
  value: number;
  suffix?: string;
  label: string;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - (1 - progress) * (1 - progress); // ease-out quad
          setDisplay(Math.round(eased * value));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center gap-3">
      <div className="w-11 h-11 rounded-full bg-primary-foreground/10 flex items-center justify-center">
        <Icon className="w-5 h-5 text-primary-foreground" />
      </div>
      <div
        className="text-4xl md:text-5xl font-bold text-primary-foreground tabular-nums"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {display}
        {suffix}
      </div>
      <div className="text-primary-foreground/60 text-sm">{label}</div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ nom: "", entreprise: "", email: "", telephone: "", sujet: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mockUIs = [
    <StoreMockUI key="store" />,
    <VisitAppMockUI key="visit" />,
    <MaxImmoMockUI key="immo" />,
    <KumpaCardMockUI key="card" />,
  ];

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#F7F8FC", fontFamily: "'Inter', sans-serif" }}>

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md border-b border-black/[0.06] shadow-sm" : "bg-white border-b border-black/[0.06]"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
          <Logo />
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="text-sm font-medium text-[#080C1E]/55 hover:text-[#080C1E] transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm font-medium px-4 py-2 rounded-lg text-[#080C1E] hover:bg-gray-100 transition-colors">
              Se connecter
            </button>
            <a href="#contact" className="text-sm font-semibold px-5 py-2.5 rounded-xl bg-[#1234B0] text-white hover:bg-[#0F2A90] transition-colors">
              Nous contacter
            </a>
          </div>
          <button className="md:hidden p-2 rounded-lg text-[#080C1E]" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-black/10 px-6 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="block text-sm text-[#080C1E]/70 hover:text-[#080C1E] font-medium py-2.5 transition-colors" onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#contact" className="block w-full mt-2 text-sm font-semibold px-4 py-3 rounded-xl bg-[#1234B0] text-white text-center">
              Nous contacter
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ── Clean, professional B2B split layout ── */}
      <section id="accueil" className="relative pt-16 bg-white overflow-hidden">
        <AfricaBackdrop />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-stretch min-h-[88vh]">

          {/* LEFT: Content */}
          <div className="flex-1 flex flex-col justify-center py-16 lg:py-20 lg:pr-16 max-w-xl">

            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-7">
              <div className="h-px w-8 bg-[#1234B0]" />
              <span className="text-[#1234B0] text-xs font-semibold uppercase tracking-[0.14em]">
                Solutions Digitales pour Entreprises
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-4xl sm:text-5xl font-bold text-[#080C1E] leading-[1.1] tracking-tight mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Des plateformes digitales pour les entreprises{" "}
              <span className="text-[#1234B0]">qui avancent.</span>
            </h1>

            {/* Subtext */}
            <p className="text-[#4B5163] text-base leading-relaxed mb-9">
              KumpaX conçoit des plateformes digitales innovantes permettant aux entreprises
              d'améliorer leur productivité, leur gestion et leur croissance grâce à des
              solutions intelligentes et évolutives.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href="#solutions"
                className="inline-flex items-center gap-2 bg-[#1234B0] text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-[#0F2A90] transition-colors text-sm shadow-lg shadow-[#1234B0]/20"
              >
                Découvrir nos solutions
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[#1234B0]/25 text-[#1234B0] font-medium px-6 py-3.5 rounded-xl hover:bg-[#EEF1FF] transition-colors text-sm"
              >
                Nous contacter
              </a>
            </div>

            {/* Trust strip */}
            <div className="flex items-center gap-0 border-t border-gray-100 pt-8">
              {STATS.map((s, i) => (
                <div key={s.label} className={`flex flex-col flex-1 ${i < STATS.length - 1 ? "border-r border-gray-100 pr-5 mr-5" : ""}`}>
                  <span className="text-2xl font-bold text-[#080C1E]" style={{ fontFamily: "'Outfit', sans-serif" }}>{s.value}</span>
                  <span className="text-xs text-gray-400 mt-0.5">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Africa map visual */}
          <div className="flex-1 relative self-stretch min-h-[380px] lg:min-h-0">
            <AfricaMapVisual />
          </div>
        </div>
      </section>

      {/* ── POUR KUMPAX ── Section de confiance : présente l'entreprise avant les produits ── */}
      <section id="pour-kumpax" className="bg-background">
        <Reveal className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-secondary text-primary rounded-full px-4 py-1.5 mb-5 text-xs font-semibold uppercase tracking-wider">
              Pourquoi KumpaX
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-5 tracking-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Pour KumpaX
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
              Avant les produits, une conviction : bâtir des solutions solides demande de l'exigence,
              de la proximité et une vraie maîtrise technique.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_POINTS.map((point, i) => {
              const Icon = point.icon;
              return (
                <Reveal
                  key={point.title}
                  delayMs={i * 150}
                  className="bg-card border border-border rounded-2xl p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3
                    className="text-foreground font-semibold text-base mb-2"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{point.tagline}</p>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* ── NOTRE APPROCHE ── Timeline horizontale (desktop) / verticale (mobile) ── */}
      <section id="approche" className="bg-background">
        <Reveal className="max-w-6xl mx-auto px-6 lg:px-10 py-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-secondary text-primary rounded-full px-4 py-1.5 mb-5 text-xs font-semibold uppercase tracking-wider">
              Notre approche
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-5 tracking-tight max-w-2xl mx-auto leading-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Une méthode éprouvée, du concept au support
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
              Six étapes claires pour transformer vos idées en solutions digitales opérationnelles.
            </p>
          </div>

          {/* Desktop (lg+) : timeline horizontale */}
          <div className="hidden lg:block relative">
            <div
              className="approach-line-h absolute top-7 left-[8.333%] right-[8.333%] h-0.5"
              style={{ background: "linear-gradient(to right, var(--primary), var(--turquoise))" }}
            />
            <div className="grid grid-cols-6">
              {APPROACH_STEPS.map((step, i) => {
                const color = mixHex(APPROACH_GRADIENT_FROM, APPROACH_GRADIENT_TO, i / (APPROACH_STEPS.length - 1));
                return (
                  <Reveal
                    key={step.number}
                    delayMs={i * 100}
                    className="relative z-10 flex flex-col items-center text-center px-3"
                  >
                    <div
                      className="w-14 h-14 rounded-full bg-card border-2 flex items-center justify-center font-bold text-lg mb-4 flex-shrink-0"
                      style={{ borderColor: color, color }}
                    >
                      {step.number}
                    </div>
                    <div className="font-semibold text-foreground text-sm mb-1.5">{step.title}</div>
                    <p className="text-muted-foreground text-xs leading-relaxed">{step.description}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Mobile / tablette (< lg) : timeline verticale */}
          <div className="lg:hidden relative">
            <div
              className="approach-line-v absolute top-5 bottom-5"
              style={{ left: "19px", width: "2px", background: "linear-gradient(to bottom, var(--primary), var(--turquoise))" }}
            />
            <div className="space-y-8">
              {APPROACH_STEPS.map((step, i) => {
                const color = mixHex(APPROACH_GRADIENT_FROM, APPROACH_GRADIENT_TO, i / (APPROACH_STEPS.length - 1));
                return (
                  <Reveal key={step.number} delayMs={i * 100} className="relative z-10 flex items-start gap-5">
                    <div
                      className="w-10 h-10 rounded-full bg-card border-2 flex items-center justify-center font-bold flex-shrink-0"
                      style={{ borderColor: color, color }}
                    >
                      {step.number}
                    </div>
                    <div className="pt-1.5">
                      <div className="font-semibold text-foreground text-base mb-1">{step.title}</div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── SOLUTIONS ── */}
      <section id="solutions">
        <Reveal className="text-center pt-24 pb-16 bg-white px-6">
          <div className="inline-flex items-center gap-2 bg-[#EEF1FF] text-[#1234B0] rounded-full px-4 py-1.5 mb-5 text-xs font-semibold uppercase tracking-wider">
            Nos Solutions
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#080C1E] mb-5 tracking-tight max-w-2xl mx-auto leading-tight"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Cinq plateformes,{" "}
            <span className="text-[#1234B0]">un écosystème</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            Chaque solution KumpaX répond à un besoin métier précis, avec des interfaces soignées
            conçues pour les réalités des entreprises africaines.
          </p>
        </Reveal>

        {PRODUCTS.map((product, i) => {
          const Icon = product.icon;
          const isReverse = i % 2 === 1;
          return (
            <div key={product.id} className={`py-20 ${i % 2 === 0 ? "bg-white" : "bg-[#F7F8FC]"}`}>
              <Reveal className={`max-w-7xl mx-auto px-6 lg:px-10 flex flex-col ${isReverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-16`}>
                <div className="flex-1 min-w-0">
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold mb-5"
                    style={{ background: `${product.color}13`, color: product.color }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {product.name}
                  </div>
                  <h3
                    className="text-3xl lg:text-4xl font-bold text-[#080C1E] mb-4 tracking-tight leading-tight"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {product.tagline}
                  </h3>
                  <p className="text-gray-500 text-base leading-relaxed mb-7">{product.description}</p>
                  <ul className="space-y-3 mb-8">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${product.color}15` }}>
                          <Check className="w-3 h-3" style={{ color: product.color }} />
                        </div>
                        <span className="text-gray-600 text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 mb-8">
                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Cas d'usage · </span>
                    <span className="text-gray-500 text-sm">{product.useCase}</span>
                  </div>
                  <button
                    className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-xl text-white transition-all hover:opacity-90"
                    style={{ background: product.color, boxShadow: `0 4px 20px ${product.color}30` }}
                  >
                    En savoir plus
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 min-w-0 w-full transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.01]">{mockUIs[i]}</div>
              </Reveal>
            </div>
          );
        })}
      </section>

      {/* ── DOMAINES D'EXPERTISE ── */}
      <section id="expertise" className="bg-white">
        <Reveal className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-secondary text-primary rounded-full px-4 py-1.5 mb-5 text-xs font-semibold uppercase tracking-wider">
              Notre savoir-faire
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-5 tracking-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Domaines d'expertise
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
              Les compétences techniques qui font tourner nos produits et nos projets d'intégration.
            </p>
          </div>

          {/* Bloc 1 — Développement & langages */}
          <div className="mb-14">
            <h3
              className="text-lg md:text-xl font-bold text-foreground mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Développement & langages
            </h3>
            <div className="marquee-mask relative overflow-hidden">
              <div className="marquee-track flex w-max items-center gap-12">
                {[...DEV_SKILLS, ...DEV_SKILLS].map((skill, i) => {
                  const Icon = skill.Icon;
                  const isDuplicate = i >= DEV_SKILLS.length;
                  return (
                    <div
                      key={`${skill.name}-${i}`}
                      className={`flex flex-shrink-0 items-center gap-3 ${isDuplicate ? "marquee-duplicate" : ""}`}
                      aria-hidden={isDuplicate || undefined}
                    >
                      <Icon className="w-7 h-7" style={{ color: skill.color }} />
                      <span className="whitespace-nowrap text-sm font-medium text-foreground">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Blocs 2 & 3 — Science des données & IA / Collecte de données */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DOMAIN_CARDS.map((domain, i) => {
              const Icon = domain.icon;
              return (
                <Reveal
                  key={domain.title}
                  delayMs={i * 100}
                  className="bg-muted border border-border rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3
                    className="text-foreground font-bold text-lg mb-2.5"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {domain.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{domain.description}</p>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* ── ODOO / SERVICES ── Fond noir, texte couleurs charte Odoo ── */}
      <section id="services" className="py-24 bg-[#080C1E]">
        <Reveal className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2.5 bg-white/[0.06] border border-white/10 text-white/50 rounded-full px-5 py-2 mb-6 text-xs font-semibold uppercase tracking-wider">
              <div className="w-5 h-5 rounded flex items-center justify-center font-black text-white text-[7px] flex-shrink-0" style={{ background: "#714B67" }}>
                Odoo
              </div>
              Intégrateur Odoo
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Intégration{" "}
              <span style={{ color: "#875A7B" }}>Odoo</span>
            </h2>
            <p className="max-w-2xl mx-auto text-base leading-relaxed text-white/45">
              KumpaX accompagne les entreprises dans leur transformation digitale avec Odoo, l'ERP
              open source le plus complet du marché. De l'audit au déploiement, nous assurons une
              mise en œuvre réussie et un support continu.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-14">
            {/* Services */}
            <div className="flex-1">
              <div className="text-[11px] uppercase tracking-wider mb-5 font-semibold text-white/30">
                Nos services Odoo
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {ODOO_SERVICES.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <div
                      key={svc.label}
                      className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 flex flex-col items-center gap-2 text-center cursor-default hover:bg-white/[0.07] transition-colors"
                    >
                      <Icon className="w-5 h-5" style={{ color: "#875A7B" }} />
                      <span className="text-xs font-medium" style={{ color: "#B07A9E" }}>{svc.label}</span>
                    </div>
                  );
                })}
              </div>
              {/* Odoo mark badge */}
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-white text-[10px] leading-tight text-center" style={{ background: "#714B67" }}>
                  Odoo
                </div>
                <div>
                  <div className="font-semibold text-sm text-white mb-1">Intégrateur Odoo</div>
                  <div className="text-sm leading-relaxed text-white/40">
                    KumpaX déploie Odoo pour les entreprises d'Afrique centrale. Expertise reconnue sur l'ensemble des modules ERP.
                  </div>
                </div>
              </div>
              {/* Process steps */}
              <div className="mt-8 space-y-3">
                <div className="text-[11px] uppercase tracking-wider mb-4 font-semibold text-white/30">Notre approche</div>
                {["Audit et découverte des besoins", "Installation et configuration", "Formation des équipes", "Support et évolution continue"].map((step, i) => (
                  <div key={step} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-[9px] font-bold" style={{ color: "#875A7B" }}>{i + 1}</span>
                    </div>
                    <span className="text-sm text-white/45">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modules */}
            <div className="flex-1">
              <div className="text-[11px] uppercase tracking-wider mb-5 font-semibold text-white/30">
                Modules Odoo maîtrisés
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {ODOO_MODULES.map((mod) => {
                  const Icon = mod.icon;
                  return (
                    <div
                      key={mod.name}
                      className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-3.5 hover:bg-white/[0.07] transition-colors cursor-default"
                    >
                      <Icon className="w-5 h-5 mb-2" style={{ color: "#875A7B" }} />
                      <div className="text-xs font-semibold" style={{ color: "#B07A9E" }}>{mod.name}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── IMPACT / CHIFFRES CLÉS ── */}
      <section id="impact" className="bg-primary">
        <Reveal className="max-w-6xl mx-auto px-6 lg:px-10 py-20">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground rounded-full px-4 py-1.5 mb-5 text-xs font-semibold uppercase tracking-wider">
              Chiffres clés
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-primary-foreground tracking-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Notre impact en chiffres
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6">
            {IMPACT_STATS.map((stat, i) => (
              <Reveal key={stat.label} delayMs={i * 80}>
                <AnimatedStat
                  icon={stat.icon}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── TEAM ── */}
      <section id="equipe" className="py-24 bg-white">
        <Reveal className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#EEF1FF] text-[#1234B0] rounded-full px-4 py-1.5 mb-5 text-xs font-semibold uppercase tracking-wider">
              Notre Équipe
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#080C1E] mb-4 tracking-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Les talents derrière KumpaX
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto text-base leading-relaxed">
              Une équipe pluridisciplinaire passionnée, réunie autour d'une mission commune : digitaliser les entreprises africaines.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delayMs={i * 80} className="group cursor-default">
                <div
                  className="w-full aspect-square rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-[1.02] text-4xl font-black"
                  style={{ background: `linear-gradient(135deg, ${member.color}18 0%, ${member.color}08 100%)`, border: `1.5px solid ${member.color}22` }}
                >
                  <span style={{ color: member.color }}>{member.initials}</span>
                </div>
                <h4 className="text-[#080C1E] font-semibold text-base mb-1">{member.name}</h4>
                <div className="text-[#1234B0] text-sm font-medium mb-2.5">{member.role}</div>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── CONTACT SECTION — "Parlons de votre projet" ── */}
      <section id="contact" className="py-24 bg-[#F7F8FC]">
        <Reveal className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-12 items-start">

            {/* Left: Info */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="flex items-center gap-2 mb-5">
                <div className="h-px w-6 bg-[#1234B0]" />
                <span className="text-[#1234B0] text-xs font-semibold uppercase tracking-[0.14em]">Contact</span>
              </div>
              <h2
                className="text-4xl font-bold text-[#080C1E] leading-tight mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Parlons de votre projet
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-10">
                Notre équipe vous répond sous 24h ouvrées pour étudier vos besoins et vous proposer un accompagnement sur mesure.
              </p>

              <div className="space-y-6">
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Adresse</div>
                  <div className="text-[#080C1E] font-medium text-sm">Yaoundé, Cameroun</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Téléphone</div>
                  {/* TODO: remplacer par le vrai numéro de téléphone KumpaX avant mise en production */}
                  <div className="text-[#080C1E] font-medium text-sm">+237 6XX XXX XXX</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Email</div>
                  <div className="text-[#1234B0] font-medium text-sm">contact@kumpax.com</div>
                </div>
              </div>
            </div>

            {/* Right: Form card */}
            <div className="flex-1">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#EEF1FF] flex items-center justify-center mb-5">
                      <Check className="w-8 h-8 text-[#1234B0]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#080C1E] mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      Message envoyé !
                    </h3>
                    <p className="text-gray-500 text-sm max-w-xs">
                      Merci pour votre message. Notre équipe vous répondra dans les 24h ouvrées.
                    </p>
                    <button
                      className="mt-6 text-sm text-[#1234B0] font-medium hover:underline"
                      onClick={() => { setSubmitted(false); setForm({ nom: "", entreprise: "", email: "", telephone: "", sujet: "", message: "" }); }}
                    >
                      Envoyer un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          placeholder="Nom"
                          value={form.nom}
                          onChange={(e) => setForm({ ...form, nom: e.target.value })}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#080C1E] placeholder-gray-400 focus:outline-none focus:border-[#1234B0] focus:ring-2 focus:ring-[#1234B0]/10 transition-colors bg-white"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Entreprise"
                          value={form.entreprise}
                          onChange={(e) => setForm({ ...form, entreprise: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#080C1E] placeholder-gray-400 focus:outline-none focus:border-[#1234B0] focus:ring-2 focus:ring-[#1234B0]/10 transition-colors bg-white"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#080C1E] placeholder-gray-400 focus:outline-none focus:border-[#1234B0] focus:ring-2 focus:ring-[#1234B0]/10 transition-colors bg-white"
                      />
                      <input
                        type="tel"
                        placeholder="Téléphone"
                        value={form.telephone}
                        onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#080C1E] placeholder-gray-400 focus:outline-none focus:border-[#1234B0] focus:ring-2 focus:ring-[#1234B0]/10 transition-colors bg-white"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Sujet"
                      value={form.sujet}
                      onChange={(e) => setForm({ ...form, sujet: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#080C1E] placeholder-gray-400 focus:outline-none focus:border-[#1234B0] focus:ring-2 focus:ring-[#1234B0]/10 transition-colors bg-white"
                    />
                    <textarea
                      placeholder="Message"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#080C1E] placeholder-gray-400 focus:outline-none focus:border-[#1234B0] focus:ring-2 focus:ring-[#1234B0]/10 transition-colors bg-white resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-[#1234B0] text-white font-semibold py-4 rounded-xl hover:bg-[#0F2A90] transition-colors text-sm shadow-lg shadow-[#1234B0]/20"
                    >
                      <Send className="w-4 h-4" />
                      Envoyer le message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#080C1E] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <Logo light />
              <p className="text-white/30 text-sm mt-4 leading-relaxed max-w-xs">
                Solutions digitales innovantes pour les entreprises africaines.
              </p>
              <div className="flex items-center gap-2.5 mt-6">
                <a
                  href="mailto:contact@kumpax.com"
                  className="w-8 h-8 rounded-lg bg-white/[0.07] flex items-center justify-center hover:bg-white/[0.14] transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4 text-white/45" />
                </a>
              </div>
            </div>
            <div>
              <div className="text-white/40 text-xs uppercase tracking-wider font-semibold mb-5">Produits</div>
              <ul className="space-y-3">
                {["KumpaX Store", "VisitApp", "MaxImmo", "KumpaCard"].map((p) => (
                  <li key={p}>
                    <a href="#solutions" className="text-white/35 text-sm hover:text-white/65 transition-colors">{p}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-white/40 text-xs uppercase tracking-wider font-semibold mb-5">Services</div>
              <ul className="space-y-3">
                {["Intégration Odoo", "Audit SI", "Développement", "Formation", "Support"].map((s) => (
                  <li key={s}>
                    <a href="#services" className="text-white/35 text-sm hover:text-white/65 transition-colors">{s}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-white/40 text-xs uppercase tracking-wider font-semibold mb-5">Contact</div>
              <ul className="space-y-3">
                <li className="flex items-center gap-2.5 text-white/35 text-sm">
                  <Mail className="w-4 h-4 flex-shrink-0" />contact@kumpax.com
                </li>
                {/* TODO: remplacer par le vrai numéro de téléphone KumpaX avant mise en production */}
                <li className="flex items-center gap-2.5 text-white/35 text-sm">
                  <Phone className="w-4 h-4 flex-shrink-0" />+237 6XX XXX XXX
                </li>
                <li className="flex items-center gap-2.5 text-white/35 text-sm">
                  <Globe className="w-4 h-4 flex-shrink-0" />kumpax.com
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/[0.07] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-xs">© {new Date().getFullYear()} KumpaX. Tous droits réservés.</p>
            <div className="flex gap-6">
              {["Confidentialité", "CGU", "Mentions légales"].map((l) => (
                <a key={l} href="#" className="text-white/20 text-xs hover:text-white/40 transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
