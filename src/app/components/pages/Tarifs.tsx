import { useState, useMemo } from "react";
import { ResponsiveSankey } from "@nivo/sankey";
import { useNavigate, Link } from "react-router";
import urssafBlanc from "../../../assets/Urssaf_BLANC.png";
import sapLogo from "../../../assets/sap.webp";
import { useGrilleCommission, getTauxBrutProf, type GrilleRow } from "../../../lib/hooks/useGrilleCommission";
import { 
  Calculator,
  TrendingUp,
  ShieldCheck,
  Wallet,
  ArrowRight,
  PiggyBank,
  Landmark,
  Sparkles,
  Plus,
  Trash2,
  Info,
  ChevronDown,
  Mail
} from "lucide-react";

const fmt2 = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const COL_AVANT: Record<string, string> = { pav: "#E2E8F0", nav: "#94A3B8" };
const COL_AVANT_DARK: Record<string, string> = { pav: "#475569", nav: "#1E293B" };
const COL_AVEC: Record<string, string> = {
  parents: "#BAE6FD", urssaf: "#BAE6FD",
  pool: "#7DD3FC",
  colibri: "#E2E8F0", brut: "#38BDF8",
  cotis: "#CBD5E1", apcot: "#38BDF8",
  impots: "#CBD5E1", net: "#0EA5E9",
};
const COL_AVEC_DARK: Record<string, string> = {
  parents: "#0369A1", urssaf: "#0369A1",
  colibri: "#64748B", brut: "#0284C7",
  net: "#075985",
};

function Dot({ color }: { color: string }) {
  return <span className="w-2 h-2 rounded-full shrink-0 inline-block" style={{ background: color }} />;
}

function NetSimulator({ grille }: { grille: GrilleRow[] }) {
  const [prix, setPrix] = useState(30);
  const [prixRaw, setPrixRaw] = useState("30");
  const [tranche, setTranche] = useState<"VLF" | "11" | "30" | "41">("VLF");
  const [showInfo, setShowInfo] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const ACRE = 0.159;
  const tauxBrut = getTauxBrutProf(grille, prix);
  const brut = prix * tauxBrut;
  const margeColibri = 2 * prix - brut;
  const cotisations = brut * ACRE;
  const aprèsCot = brut - cotisations;
  const ir = tranche === "VLF" ? brut * 0.022 : aprèsCot * 0.66 * (parseInt(tranche) / 100);
  const net = aprèsCot - ir;

  const trancheOptions: { label: string; value: "VLF" | "11" | "30" | "41" }[] = [
    { label: "VLF 2,2 %", value: "VLF" },
    { label: "TMI 11 %",  value: "11" },
    { label: "TMI 30 %",  value: "30" },
    { label: "TMI 41 %",  value: "41" },
  ];
  const irLabel = tranche === "VLF" ? "VLF 2,2 %" : `TMI ${tranche} %`;
  const s = (v: number) => Math.max(0.1, v);
  const fmtS = (n: number) => Math.round(n).toLocaleString("fr-FR");

  const dataAvant = useMemo(() => ({
    nodes: [{ id: "pav" }, { id: "nav" }],
    links: [{ source: "pav", target: "nav", value: s(prix) }],
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [prix]);

  const dataAvec = useMemo(() => ({
    nodes: [
      { id: "parents" }, { id: "urssaf" },
      { id: "pool" },
      { id: "colibri" }, { id: "brut" },
      { id: "cotis" },   { id: "apcot" },
      { id: "impots" },  { id: "net" },
    ],
    links: [
      { source: "parents", target: "pool",    value: s(prix) },
      { source: "urssaf",  target: "pool",    value: s(prix) },
      { source: "pool",    target: "colibri", value: s(margeColibri) },
      { source: "pool",    target: "brut",    value: s(brut) },
      { source: "brut",    target: "cotis",   value: s(cotisations) },
      { source: "brut",    target: "apcot",   value: s(aprèsCot) },
      { source: "apcot",   target: "impots",  value: s(ir) },
      { source: "apcot",   target: "net",     value: s(net) },
    ],
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [prix, brut, margeColibri, cotisations, aprèsCot, ir, net]);

  // ── Custom SVG label layers ───────────────────────────────────────────────
  const labelsAvant = ({ nodes }: any) => (
    <>
      {nodes.map((node: any) => {
        const lbl = node.id === "pav" ? `Parents · ${fmtS(prix)} €`
                  : node.id === "nav" ? `Net prof · ${fmtS(prix)} €`
                  : null;
        if (!lbl) return null;
        return (
          <text key={node.id}
            x={node.x + node.width / 2} y={node.y + node.height / 2}
            textAnchor="middle" dominantBaseline="middle"
            style={{ fontSize: 11, fill: COL_AVANT_DARK[node.id] ?? "#1e293b", fontWeight: 700, pointerEvents: "none" }}>
            {lbl}
          </text>
        );
      })}
    </>
  );

  const insideLabels: Record<string, string> = {
    parents: `Parents · ${fmtS(prix)} €`,
    urssaf:  `URSSAF · ${fmtS(prix)} €`,
    colibri: "Colibri",
    brut:    `Brut · ${fmtS(brut)} €`,
    net:     `Net · ${fmtS(net)} €`,
  };
  const leftLabels: Record<string, string> = {
    cotis:  `Cotisations − ${fmtS(cotisations)} €`,
    impots: `${irLabel} − ${fmtS(ir)} €`,
  };
  const leftLabelColor: Record<string, string> = { cotis: "#64748B", impots: "#64748B" };

  const labelsAvec = ({ nodes }: any) => (
    <>
      {nodes.map((node: any) => {
        const lbl = insideLabels[node.id];
        const llbl = leftLabels[node.id];
        if (lbl) return (
          <text key={node.id}
            x={node.x + node.width / 2} y={node.y + node.height / 2}
            textAnchor="middle" dominantBaseline="middle"
            style={{ fontSize: 10, fill: COL_AVEC_DARK[node.id] ?? "#1e293b", fontWeight: 700, pointerEvents: "none" }}>
            {lbl}
          </text>
        );
        if (llbl) return (
          <text key={node.id}
            x={node.x - 8} y={node.y + node.height / 2}
            textAnchor="end" dominantBaseline="middle"
            style={{ fontSize: 10, fill: leftLabelColor[node.id] ?? "#64748B", fontWeight: 600, pointerEvents: "none" }}>
            {llbl}
          </text>
        );
        return null;
      })}
    </>
  );
  // ─────────────────────────────────────────────────────────────────────────

  const commonProps = {
    layout: "vertical" as const,
    align: "start" as const,
    sort: "input" as const,
    nodeOpacity: 1,
    nodeThickness: 22,
    nodeSpacing: 10,
    nodeBorderWidth: 0,
    nodeBorderRadius: 6,
    linkOpacity: 0.42,
    linkBlendMode: "normal" as const,
    enableLinkGradient: true,
    enableLabels: false,
    isInteractive: false,
    animate: true,
    motionConfig: "gentle" as const,
  };

  return (
    <section id="simulateur-impots" className="px-6 pb-16 max-w-6xl mx-auto">
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

        {/* Header */}
        <div className="px-8 py-5 border-b border-slate-100 flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center shrink-0">
            <PiggyBank className="w-5 h-5 text-indigo-500" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Simulateur de revenus nets</h2>
            <p className="text-xs text-slate-400 mt-0.5">Estimez ce que vous touchez vraiment, après cotisations et impôts</p>
          </div>
        </div>

        <div className="p-8">

          {/* Diagrams */}
          <div className="grid grid-cols-[5fr_8fr] gap-8 items-start">

            {/* SANS COLIBRI + controls */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 text-center mb-3">Sans Colibri</p>
              <div style={{ height: 170 }}>
                <ResponsiveSankey
                  {...commonProps}
                  data={dataAvant}
                  margin={{ top: 6, right: 6, bottom: 6, left: 6 }}
                  colors={(node: any) => COL_AVANT[node.id] ?? "#E2E8F0"}
                  layers={["links", "nodes", labelsAvant as any]}
                />
              </div>

              {/* Controls */}
              <div className="flex flex-col gap-3 mt-5 p-4 bg-slate-50 rounded-2xl border border-slate-100">

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.12em] shrink-0">Tarif</span>
                  <div className="h-9 flex items-center gap-1.5 px-4 rounded-xl bg-white border-2 border-slate-900 focus-within:border-blue-500 transition-colors">
                    <input
                      type="number"
                      value={prixRaw}
                      onChange={(e) => {
                        setPrixRaw(e.target.value);
                        const n = parseInt(e.target.value);
                        if (!isNaN(n) && n >= 10 && n <= 100) setPrix(n);
                      }}
                      className="w-12 text-base font-bold bg-transparent outline-none [&::-webkit-inner-spin-button]:appearance-none text-slate-900"
                      style={{ MozAppearance: "textfield" } as React.CSSProperties}
                    />
                    <span className="text-sm font-semibold text-slate-500">€/h</span>
                  </div>
                  <span className="text-xs text-slate-400">10 – 100 €</span>
                </div>

                <div className="border-t border-slate-200" />

                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.12em]">Imposition</span>
                  <div className="flex flex-wrap gap-1.5 items-center">
                    {trancheOptions.map(({ label, value }) => (
                      <button key={value}
                        onClick={() => setTranche(value)}
                        className={`h-8 px-3 rounded-lg text-xs font-semibold transition-all ${tranche === value ? "bg-slate-900 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"}`}>
                        {label}
                      </button>
                    ))}
                    <button
                      onClick={() => setShowInfo(!showInfo)}
                      className={`h-8 w-8 rounded-lg border flex items-center justify-center transition-all ${showInfo ? "bg-blue-50 border-blue-200 text-blue-500" : "bg-white border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-600"}`}>
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {showInfo && (
                    <div className="mt-1 bg-blue-50 border border-blue-100 rounded-xl p-3 text-xs leading-relaxed">
                      <p className="font-bold text-blue-700 mb-2">Comment choisir sa tranche ?</p>
                      <div className="space-y-1.5 text-slate-600">
                        <p><span className="font-semibold text-slate-800">Encore rattaché·e au foyer fiscal ?</span> Prenez la TMI de vos parents.</p>
                        <p><span className="font-semibold text-slate-800">VLF 2,2 % :</span> taux fixe sur le CA brut, simple. Idéal pour démarrer (revenus N−2 &lt; ~28 000 €).</p>
                        <p><span className="font-semibold text-slate-800">TMI personnelle :</span> si vous faites votre propre déclaration.</p>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Détails des calculs */}
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="mt-3 flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-600 transition-colors"
              >
                <span>* détails des calculs</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${showDetails ? "rotate-180" : ""}`} />
              </button>
              {showDetails && (
                <div className="mt-2 p-4 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-3">
                  <div>
                    <p className="font-semibold text-slate-600 mb-1">Cotisations sociales — ACRE (15,9 %)</p>
                    <p className="leading-relaxed text-slate-500">Tout auto-entrepreneur bénéficie de l'ACRE pendant ses 12 premiers mois : cotisations réduites à <strong className="text-slate-600">15,9 %</strong> du brut (contre ~22 % en régime normal).</p>
                  </div>
                  <div className="border-t border-slate-200" />
                  <div>
                    <p className="font-semibold text-slate-600 mb-1">Abattement forfaitaire 34 % (TMI)</p>
                    <p className="leading-relaxed text-slate-500">Le fisc applique un abattement de <strong className="text-slate-600">34 %</strong> sur votre CA pour estimer vos charges. L'IR en TMI est donc calculé sur <span className="font-mono bg-slate-200 px-1 rounded text-slate-600">brut × 66 % × TMI</span>.</p>
                  </div>
                  <div className="border-t border-slate-200" />
                  <div>
                    <p className="font-semibold text-slate-600 mb-1">VLF — Versement Libératoire (2,2 %)</p>
                    <p className="leading-relaxed text-slate-500">Paiement de l'IR en même temps que les cotisations, à taux fixe de <strong className="text-slate-600">2,2 %</strong> du CA brut. Simple et prévisible. Disponible si revenus N−2 &lt; ~28 000 €.</p>
                  </div>
                </div>
              )}
            </div>

            {/* AVEC COLIBRI */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-sky-600 mb-3" style={{ paddingLeft: 124, textAlign: "center" }}>Avec Colibri</p>
              <div style={{ height: 530 }}>
                <ResponsiveSankey
                  {...commonProps}
                  data={dataAvec}
                  margin={{ top: 6, right: 6, bottom: 6, left: 130 }}
                  colors={(node: any) => COL_AVEC[node.id] ?? "#E2E8F0"}
                  layers={["links", "nodes", labelsAvec as any]}
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

// Types pour le simulateur multi-élèves
type Eleve = {
  id: string;
  heures: number;
  taux: number;
};

export function Tarifs() {
  const navigate = useNavigate();
  const { grille, loading: grilleLoading } = useGrilleCommission();

  // --- DÉRIVÉ DE LA GRILLE DB ---
  const graphData = useMemo(() =>
    [...grille]
      .sort((a, b) => a.tarif_palier - b.tarif_palier)
      .map(g => ({ taux: g.tarif_palier, bonus: Math.round((g.taux_brut_prof - 1) * 100) })),
    [grille]
  );
  const maxBonus = graphData.length > 0 ? Math.max(...graphData.map(d => d.bonus)) : 40;

  // --- LOGIQUE SIMULATEUR MULTI-ÉLÈVES ---
  const [eleves, setEleves] = useState<Eleve[]>([
    { id: "1", heures: 4, taux: 30 }
  ]);

  const addEleve = () => {
    setEleves([...eleves, { id: Math.random().toString(), heures: 2, taux: 35 }]);
  };

  const updateEleve = (id: string, field: keyof Eleve, value: number) => {
    setEleves(eleves.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const removeEleve = (id: string) => {
    if (eleves.length > 1) {
      setEleves(eleves.filter(e => e.id !== id));
    }
  };

  const totalBlack = eleves.reduce((acc, e) => acc + (e.heures * e.taux), 0);
  const totalColibri = eleves.reduce((acc, e) => {
    const taux = getTauxBrutProf(grille, e.taux);
    return acc + Math.round(e.heures * e.taux * taux);
  }, 0);
  const totalHeures = eleves.reduce((acc, e) => acc + e.heures, 0);

  return (
    <div className="relative min-h-screen flex flex-col font-sans text-slate-900 selection:bg-blue-100">

      {/* FOND */}
      <div className="fixed inset-0 -z-20 bg-[#f0f4f8]" />

      {/* SVG VAGUES OBLIQUES */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1440 900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)]">
          <defs>
            <linearGradient id="wvA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F2FE" />
              <stop offset="100%" stopColor="#0099E5" />
            </linearGradient>
            <linearGradient id="wvB" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4FACFE" />
              <stop offset="100%" stopColor="#00F2FE" />
            </linearGradient>
            <linearGradient id="wvC" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0052D4" />
              <stop offset="50%" stopColor="#4364F7" />
              <stop offset="100%" stopColor="#6FB1FC" />
            </linearGradient>
            <linearGradient id="wvD" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#00F2FE" />
              <stop offset="50%" stopColor="#4FACFE" />
              <stop offset="100%" stopColor="#0066CC" />
            </linearGradient>
            <linearGradient id="wvE" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#43E7E0" />
              <stop offset="100%" stopColor="#0052D4" />
            </linearGradient>
          </defs>

          <g>
            <path fill="url(#wvA)" opacity="0.7" d="M-200,0 L400,0 C350,50 250,180 200,280 C150,380 50,420 -50,350 C-150,280 -200,150 -200,0 Z" />
            <path fill="url(#wvB)" opacity="0.55" d="M-100,0 L500,0 L300,350 C250,420 150,480 50,430 C-50,380 -120,280 -150,180 L-100,0 Z" />
            <path fill="url(#wvC)" opacity="0.65" d="M0,0 L550,0 L350,300 C280,400 180,350 100,400 C20,450 -80,380 -120,280 C-160,180 -80,80 0,0 Z" />
          </g>

          <g>
            <path fill="url(#wvC)" opacity="0.45" d="M-100,200 C100,150 300,350 500,250 C700,150 850,300 950,200 L800,0 L-100,0 Z" />
            <path fill="url(#wvA)" opacity="0.35" d="M-50,350 C150,280 350,450 550,350 C750,250 900,380 1050,300 L900,100 L-50,100 Z" />
          </g>

          <g>
            <path fill="url(#wvD)" opacity="0.65" d="M1500,1100 C1240,1100 1000,1050 1040,850 C1100,700 1200,720 1260,620 C1320,520 1420,480 1500,550 C1580,620 1520,780 1500,1100 Z" />
            <path fill="url(#wvE)" opacity="0.55" d="M1600,1150 C1200,1150 850,1050 940,800 C1000,650 1050,600 1140,550 C1200,470 1300,430 1400,480 C1500,530 1560,650 1580,750 C1600,850 1600,1000 1600,1150 Z" />
            <path fill="url(#wvB)" opacity="0.6" d="M1500,1150 C1100,1150 800,1000 900,800 C950,700 1000,650 1100,600 C1180,500 1280,550 1360,500 C1440,450 1520,520 1560,620 C1600,720 1520,820 1500,1150 Z" />
          </g>

          <g>
            <path fill="url(#wvA)" opacity="0.3" d="M1440,0 L1440,200 C1380,250 1280,180 1200,220 C1120,260 1080,180 1100,100 C1120,40 1200,0 1300,0 Z" />
            <path fill="url(#wvE)" opacity="0.25" d="M1440,0 L1440,300 C1350,330 1250,250 1180,300 C1110,350 1050,280 1080,200 C1110,120 1200,60 1300,30 L1440,0 Z" />
          </g>
        </svg>

        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute right-0 w-[45%] h-[65%]" style={{ top: '60%' }}>
          <path fill="#00F2FE" opacity="0.5" d="M100,100 L100,25 Q92,20 82,32 Q68,48 58,65 Q50,80 45,92 Q42,100 100,100 Z" />
          <path fill="#43E7E0" opacity="0.4" d="M100,100 L100,38 Q95,30 88,42 Q75,56 65,72 Q58,85 52,96 Q50,100 100,100 Z" />
          <path fill="#4FACFE" opacity="0.45" d="M100,100 L100,48 Q96,42 90,52 Q80,64 72,78 Q65,90 60,98 Q58,100 100,100 Z" />
        </svg>

        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute left-0 w-[35%] h-[55%]" style={{ top: '80%' }}>
          <path fill="#0052D4" opacity="0.35" d="M0,100 L0,28 Q8,22 18,34 Q32,52 42,68 Q50,82 55,94 Q58,100 0,100 Z" />
          <path fill="#4FACFE" opacity="0.25" d="M0,100 L0,40 Q6,32 16,44 Q28,58 38,74 Q46,86 50,96 Q52,100 0,100 Z" />
        </svg>

        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute left-0 w-[50%] h-[60%]" style={{ top: '130%' }}>
          <path fill="#00F2FE" opacity="0.45" d="M0,100 L0,30 Q10,22 22,35 Q36,52 46,68 Q54,82 58,94 Q60,100 0,100 Z" />
          <path fill="#43E7E0" opacity="0.35" d="M0,100 L0,42 Q8,34 18,46 Q30,60 40,75 Q48,88 52,97 Q54,100 0,100 Z" />
        </svg>

        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute right-0 w-[40%] h-[55%]" style={{ top: '150%' }}>
          <path fill="#0052D4" opacity="0.4" d="M100,0 L100,72 Q92,80 82,70 Q68,55 58,38 Q50,22 45,10 Q42,0 100,0 Z" />
          <path fill="#4364F7" opacity="0.35" d="M100,8 L100,65 Q94,74 85,62 Q72,48 62,32 Q55,18 50,8 Q48,0 100,8 Z" />
        </svg>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/40 px-6 h-20 flex items-center justify-between shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-all">
        <div className="flex-1 flex items-center">
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => navigate("/")}>
            <img src="/src/assets/colibri.svg" alt="Colibri" className="w-9 h-9 object-contain" />
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">Colibri</span>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center justify-center gap-8">
          <a href="/#concept" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">Le concept</a>
          <Link to="/ecoles" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">Les Écoles partenaires</Link>
          <Link to="/mission" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">Notre mission</Link>
        </nav>

        <div className="flex-1 flex items-center justify-end gap-5">
          <button onClick={() => navigate("/")} className="text-sm font-semibold text-slate-600 hover:text-slate-900 hidden sm:block">
            Se connecter
          </button>
          <button onClick={() => navigate("/")} className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-sm">
            S'inscrire
          </button>
        </div>
      </header>

      <main className="flex-1 bg-slate-50/50">
        
        {/* TITRE SIMPLE */}
        <section className="px-6 pt-16 pb-12 text-center">
          <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 2.8rem)", letterSpacing: "-0.02em", color: "#0F172A", marginBottom: "1rem" }}>
            Grille Tarifaire & Rémunération
          </h1>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto">
            Comprenez le mécanisme financier qui permet à Colibri de mieux rémunérer vos cours sans surcoûts pour les parents.
          </p>
        </section>

        {/* CONTENU PRINCIPAL : GRAPHIQUE + SIMULATEUR */}
        <section className="px-6 pb-24 max-w-6xl mx-auto grid lg:grid-cols-12 gap-8">
          
          {/* COLONNE GAUCHE : LE GRAPHIQUE */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm h-fit">
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">Courbe des gains</h2>
            </div>

            <p className="text-sm text-slate-500 mb-8 leading-relaxed">
              Dans une démarche d'égalité des chances, notre modèle redistributif subventionne plus fortement les cours à des tarifs abordables. Cela permet aux familles de la classe moyenne d'accéder à l'excellence académique, tout en vous garantissant une rémunération très attractive.
            </p>

            {/* Représentation Visuelle (Bar Chart) */}
            <div className="space-y-3">
              {graphData.map((data, i) => (
                <div key={i} className="flex items-center gap-4">
                  {/* Axe Y (Prix) */}
                  <div className="w-12 text-right text-sm font-semibold text-slate-700">
                    {data.taux}€
                  </div>
                  {/* Barre */}
                  <div className="flex-1 h-7 bg-slate-100 rounded-lg overflow-hidden flex relative">
                    <div 
                      className="h-full bg-blue-600 flex items-center px-3" 
                      style={{ width: `${(data.bonus / maxBonus) * 100}%` }}
                    >
                      <span className="text-white text-xs font-bold">+{data.bonus}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-xs text-slate-500 text-center font-medium border-t border-slate-100 pt-5 px-2 leading-relaxed">
              L'augmentation affichée correspond au gain <strong className="text-slate-700">BRUT</strong> supplémentaire par rapport au tarif déclaré.
            </div>
          </div>

          {/* COLONNE DROITE : LE SIMULATEUR COMPLET */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col h-fit">
            
            <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-slate-400" />
                  Simulateur multi-élèves
                </h2>
                <p className="text-xs text-slate-500 mt-1">Ajoutez vos différentes heures de cours pour voir le total.</p>
              </div>
              <button
                onClick={addEleve}
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-all"
              >
                <Plus className="w-4 h-4" /> Ajouter
              </button>
            </div>

            <div className="p-8 flex-1 space-y-2">
              {/* Lignes d'élèves */}
              {eleves.map((eleve, index) => (
                <div key={eleve.id} className="flex items-center gap-4 px-4 py-3 rounded-xl border border-slate-100 bg-white">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider w-14 shrink-0">Élève {index + 1}</span>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-slate-400">Heures</span>
                    <div className="h-9 flex items-center gap-1.5 px-3 rounded-xl bg-white border-2 border-slate-200 focus-within:border-blue-500 transition-colors">
                      <input
                        type="number"
                        value={eleve.heures === 0 ? "" : eleve.heures}
                        onChange={(e) => { const n = parseInt(e.target.value); updateEleve(eleve.id, 'heures', isNaN(n) ? 0 : n); }}
                        className="w-10 text-base font-bold bg-transparent outline-none [&::-webkit-inner-spin-button]:appearance-none text-slate-900"
                        style={{ MozAppearance: "textfield" } as React.CSSProperties}
                      />
                      <span className="text-sm font-semibold text-slate-400">h</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-slate-400">Prix</span>
                    <div className="h-9 flex items-center gap-1.5 px-3 rounded-xl bg-white border-2 border-slate-200 focus-within:border-blue-500 transition-colors">
                      <input
                        type="number"
                        value={eleve.taux === 0 ? "" : eleve.taux}
                        onChange={(e) => { const n = parseInt(e.target.value); updateEleve(eleve.id, 'taux', isNaN(n) ? 0 : n); }}
                        className="w-10 text-base font-bold bg-transparent outline-none [&::-webkit-inner-spin-button]:appearance-none text-slate-900"
                        style={{ MozAppearance: "textfield" } as React.CSSProperties}
                      />
                      <span className="text-sm font-semibold text-slate-400">€/h</span>
                    </div>
                  </div>

                  {eleves.length > 1 && (
                    <button
                      onClick={() => removeEleve(eleve.id)}
                      className="p-2 text-slate-300 hover:text-red-400 hover:bg-red-50 rounded-lg transition-colors ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Résumé comparatif */}
            <div className="p-8 pt-0">
              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6 flex flex-col md:flex-row items-start md:items-center gap-6">

                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Sans Colibri</p>
                  <p className="text-2xl font-bold text-slate-300 line-through">{totalBlack} €</p>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                    <Info className="w-3 h-3" /> Aucune cotisation retraite
                  </p>
                </div>

                <ArrowRight className="hidden md:block w-5 h-5 text-slate-200 shrink-0" />

                <div>
                  <p className="text-[11px] font-bold text-blue-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Avec Colibri
                  </p>
                  <p className="text-3xl font-extrabold text-slate-900">{totalColibri} €</p>
                  <p className="text-xs text-slate-400 mt-1">{totalHeures}h · brut avant impôts</p>
                </div>

                <div className="md:ml-auto px-5 py-4 bg-white border border-slate-200 rounded-xl text-center shrink-0">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Gain brut</p>
                  <p className="text-2xl font-extrabold text-blue-600">+{totalColibri - totalBlack} €</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">+ cotisations retraite</p>
                </div>

              </div>
            </div>

          </div>
        </section>

        <div className="flex justify-center py-5">
          <button
            onClick={() => document.getElementById("simulateur-impots")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center gap-1.5 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">Simulateur de revenu net</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>

        <NetSimulator grille={grille} />

        {/* Contact */}
        <section className="px-6 pb-16 max-w-6xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-3xl px-8 py-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-1">
              <p className="font-bold text-slate-900 text-sm mb-1">Une question sur votre rémunération ?</p>
              <p className="text-xs text-slate-500 leading-relaxed">Notre équipe répond à toutes vos questions sur les tarifs, les cotisations et le fonctionnement de Colibri.</p>
            </div>
            <a
              href="mailto:contact@colibri-soutien.fr"
              className="shrink-0 flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-800 transition-all active:scale-95"
            >
              <Mail className="w-3.5 h-3.5" />
              contact@colibri-soutien.fr
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER PRO / SAAS */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <img src="/src/assets/colibri.svg" alt="Colibri" className="w-6 h-6 object-contain" />
                <span className="font-bold text-slate-900">Colibri</span>
              </div>
              <div className="flex gap-3 items-center">
                <div className="flex gap-3 items-center">
                  <div className="inline-flex items-center bg-[#1a1a2e] px-3 py-1.5 rounded-lg opacity-70 hover:opacity-100 transition-all">
                    <img src={urssafBlanc} alt="Urssaf" className="h-5 object-contain" />
                  </div>
                  <div className="inline-flex items-center bg-white px-3 py-1.5 rounded-lg border border-slate-200 opacity-70 hover:opacity-100 transition-all">
                    <img src={sapLogo} alt="SAP" className="h-5 object-contain" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4 text-sm">Plateforme</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="/#concept" className="hover:text-blue-600 transition-colors">Le concept</a></li>
                <li><Link to="/ecoles" className="hover:text-blue-600 transition-colors">Écoles partenaires</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4 text-sm">Ressources</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><Link to="/mission" className="hover:text-blue-600 transition-colors">Notre mission</Link></li>
                <li><Link to="/?role=prof" className="hover:text-blue-600 transition-colors">Espace Prof</Link></li>
                <li><Link to="/?role=parent" className="hover:text-blue-600 transition-colors">Espace Parent</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4 text-sm">Légal</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Mentions légales</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">CGV / CGU</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Politique de confidentialité</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-400">
              © 2026 Colibri SAS. Entreprise de Service à la Personne.
            </p>
            <p className="text-xs text-slate-400">
              Authentification sécurisée.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}