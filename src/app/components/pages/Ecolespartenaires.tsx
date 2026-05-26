import { useNavigate, Link } from "react-router";
import { ShieldCheck, FileSearch, UserCheck } from "lucide-react";
import urssafBlanc from "../../../assets/Urssaf_BLANC.png";
import sapLogo from "../../../assets/sap.webp";

const SCHOOLS: { name: string; logo: string }[] = [
  { name: "École Polytechnique (X)",                  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/POLYTECHNIQUE-IP_PARIS.png/250px-POLYTECHNIQUE-IP_PARIS.png" },
  { name: "Mines Paris - PSL",                        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Logo_Mines_Paris_-_PSL.png/330px-Logo_Mines_Paris_-_PSL.png" },
  { name: "École des Ponts ParisTech",                logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Logo_Ecole_des_Ponts_ParisTech.svg/250px-Logo_Ecole_des_Ponts_ParisTech.svg.png" },
  { name: "CentraleSupélec",                          logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/LogoCS.png/250px-LogoCS.png" },
  { name: "Télécom Paris",                            logo: "https://upload.wikimedia.org/wikipedia/fr/thumb/d/d9/Logo_T%C3%A9l%C3%A9com_ParisTech.svg/250px-Logo_T%C3%A9l%C3%A9com_ParisTech.svg.png" },
  { name: "ISAE-SUPAERO",                             logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Isae-logo-groupe.jpg/250px-Isae-logo-groupe.jpg" },
  { name: "ENSAE Paris",                              logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/LOGO-ENSAE-2.png/250px-LOGO-ENSAE-2.png" },
  { name: "ENSTA Paris",                              logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Logo_ENSTA_Paris.jpg/250px-Logo_ENSTA_Paris.jpg" },
  { name: "Arts et Métiers (ENSAM)",                  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Logo_Arts_et_M%C3%A9tiers.svg/250px-Logo_Arts_et_M%C3%A9tiers.svg.png" },
  { name: "École Centrale de Lyon",                   logo: "https://upload.wikimedia.org/wikipedia/fr/thumb/a/a2/Logo_Centrale_Lyon.png/250px-Logo_Centrale_Lyon.png" },
  { name: "École Centrale de Nantes",                 logo: "https://upload.wikimedia.org/wikipedia/en/thumb/a/ac/Centrale_Nantes_Logo.svg/250px-Centrale_Nantes_Logo.svg.png" },
  { name: "École Centrale de Lille",                  logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b0/%C3%89cole_centrale_de_Lille.png/250px-%C3%89cole_centrale_de_Lille.png" },
  { name: "École Centrale de Méditerranée (Marseille)", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Logo_ECM_BLEU_rect_2018.png/250px-Logo_ECM_BLEU_rect_2018.png" },
  { name: "Mines Nancy",                              logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Logo_Mines_Nancy.svg/250px-Logo_Mines_Nancy.svg.png" },
  { name: "Mines Saint-Étienne",                      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Logo_Mines_Saint-%C3%89tienne.svg/250px-Logo_Mines_Saint-%C3%89tienne.svg.png" },
  { name: "INSA Lyon",                                logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Logo_INSA_Lyon_%282014%29.svg/250px-Logo_INSA_Lyon_%282014%29.svg.png" },
  { name: "INSA Toulouse",                            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Logo_INSAToulouse-RVB.jpg/250px-Logo_INSAToulouse-RVB.jpg" },
  { name: "UTC (Université de Technologie de Compiègne)", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Logo_UTC.png/250px-Logo_UTC.png" },
  { name: "HEC Paris",                                logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/HEC_Paris.svg/250px-HEC_Paris.svg.png" },
  { name: "ESSEC Business School",                    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Logo_essec2.svg/250px-Logo_essec2.svg.png" },
  { name: "ESCP Business School",                     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/ESCP_LOGO_CMJN.png/250px-ESCP_LOGO_CMJN.png" },
  { name: "EDHEC Business School",                    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5f/EDHEC_Business_School_Logo.png/250px-EDHEC_Business_School_Logo.png" },
  { name: "emlyon business school",                   logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Logo_emlyon_2021.png/250px-Logo_emlyon_2021.png" },
  { name: "ENS Ulm",                                  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Logo_%C3%89cole_normale_sup%C3%A9rieure_-_PSL_%28ENS-PSL%29.svg/250px-Logo_%C3%89cole_normale_sup%C3%A9rieure_-_PSL_%28ENS-PSL%29.svg.png" },
  { name: "ENS de Lyon",                              logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Logo_ENS_de_Lyon_2010.png/250px-Logo_ENS_de_Lyon_2010.png" },
  { name: "ENS Paris-Saclay",                         logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Logo_Universit%C3%A9_Paris-Saclay_%28ComUE%29.svg/250px-Logo_Universit%C3%A9_Paris-Saclay_%28ComUE%29.svg.png" },
  { name: "ENS Rennes",                               logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/e8/%C3%89cole_normale_sup%C3%A9rieure_de_Rennes.png/250px-%C3%89cole_normale_sup%C3%A9rieure_de_Rennes.png" },
  { name: "Sciences Po Paris",                        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Logo_Sciences_Po.svg/250px-Logo_Sciences_Po.svg.png" },
  { name: "Réseau Sciences Po (IEP de province)",     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Logo_Sciences_Po.svg/250px-Logo_Sciences_Po.svg.png" },
  { name: "Université Paris Dauphine - PSL",          logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Dauphine_logo_2019_-_Bleu.png/250px-Dauphine_logo_2019_-_Bleu.png" },
  { name: "Sorbonne Université (Sciences / Lettres)", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Logo_of_Sorbonne_University.svg/250px-Logo_of_Sorbonne_University.svg.png" },
  { name: "Université Paris 1 Panthéon-Sorbonne",    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Logo_Universit%C3%A9_Paris_1_Panth%C3%A9on-Sorbonne_2024.svg/250px-Logo_Universit%C3%A9_Paris_1_Panth%C3%A9on-Sorbonne_2024.svg.png" },
  { name: "Université Paris-Panthéon-Assas",         logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Logo_Panth%C3%A9on-Assas.svg/250px-Logo_Panth%C3%A9on-Assas.svg.png" },
  { name: "EFREI",                                    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Logo_Efrei_2022.svg/250px-Logo_Efrei_2022.svg.png" },
];

export function EcolesPartenaires() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col font-sans text-slate-900 selection:bg-blue-50">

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
          <Link to="/ecoles" className="text-sm font-semibold text-blue-600">Les Écoles partenaires</Link>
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

      <main className="flex-1">
        {/* HERO SECTION RÉDUITE - Accès direct aux écoles */}
        <section className="px-6 pt-16 pb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 2.8rem)", letterSpacing: "-0.02em", color: "#0F172A", marginBottom: "1rem" }}>
              Nos Écoles Partenaires
            </h1>
            <p className="text-base text-slate-500 max-w-xl mx-auto font-medium leading-relaxed">
              Nous collaborons avec les étudiants des meilleures institutions académiques françaises pour garantir un niveau d'excellence et des méthodes efficaces à nos élèves.
            </p>
          </div>
        </section>

        {/* GRID DES ECOLES */}
        <section className="pb-20 px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {SCHOOLS.map((school, index) => (
              <div key={index} className="group flex flex-col items-center gap-4 p-6 bg-white/85 backdrop-blur-xl border border-white/50 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)] transition-all duration-300">
                <div className="w-14 h-14 bg-white border border-slate-100 rounded-xl flex items-center justify-center shadow-sm p-2 overflow-hidden">
                  <img
                    src={school.logo}
                    alt={`Logo ${school.name}`}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-sm font-bold text-slate-900 text-center leading-tight">{school.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* ENCART INFO LISTE */}
        <div className="px-6 pb-12">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs text-slate-400 text-center">
              La liste des établissements partenaires est amenée à évoluer et se limite pour le moment à ces établissements.
            </p>
          </div>
        </div>

        {/* SECTION CRITÈRES - Confiance & Audit (Nouveau design) */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto text-center">
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Un standard de qualité.</h2>
              <p className="text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto text-lg">
                Nous faisons le choix de ne travailler qu'avec des étudiants des grands établissements afin de garantir une cohérence entre les méthodes et l'esprit de l'enseignement.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-left">
              {/* Etape 1 */}
              <div className="bg-white/85 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-8 rounded-3xl hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                  <FileSearch className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-3">Parcours Académique</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Nous exigeons un certificat de scolarité valide pour s'assurer du niveau académique des professeurs.
                </p>
              </div>

              {/* Etape 2 */}
              <div className="bg-white/85 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-8 rounded-3xl hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-3">Sécurité et Légalité</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Nous demandons un document d'identité des professeurs.
                </p>
              </div>

              {/* Etape 3 */}
              <div className="bg-white/85 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-8 rounded-3xl hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 text-amber-600">
                  <UserCheck className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-3">Liberté</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Vous vous organisez librement et indépendamment avec les étudiants afin de trouver le système qui vous convient le mieux
                </p>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* FOOTER PRO / SAAS */}
      <footer className="bg-white/70 backdrop-blur-xl border-t border-white/40 pt-16 pb-8 px-6">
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
          
          <div className="border-t border-white/30 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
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