import { useNavigate, Link } from "react-router";
import { ArrowLeft } from "lucide-react";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-4 border-b border-slate-100 last:border-0">
      <dt className="shrink-0 w-full sm:w-64 text-[11px] font-black uppercase tracking-[0.15em] text-slate-400">{label}</dt>
      <dd className="flex-1 text-[13.5px] text-slate-700 leading-relaxed">{children}</dd>
    </div>
  );
}

export function MentionsLegales() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors group active:scale-95"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Retour
          </button>
          <Link to="/" className="flex items-center gap-2">
            <img src="/src/assets/colibri.svg" alt="Colibri" className="w-5 h-5 object-contain" />
            <span className="font-bold text-slate-900 text-sm">Colibri</span>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 py-10 md:py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0052D4] mb-3">Document légal</p>
          <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 400, fontSize: "clamp(1.8rem, 4vw, 2.6rem)", letterSpacing: "-0.02em", color: "#0F172A", lineHeight: 1.15 }}>
            Mentions légales
          </h1>
          <p className="text-slate-400 text-sm mt-3">Conformément à l'article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique.</p>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          {/* Éditeur */}
          <div className="px-8 md:px-10 py-3.5 bg-slate-50 border-b border-slate-200/70">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0052D4]/80 mb-0.5">1</p>
            <h2 className="font-bold text-slate-900 text-[14.5px] leading-tight">Éditeur du site</h2>
          </div>
          <div className="px-8 md:px-10 py-2">
            <dl>
              <Row label="Raison sociale">Colibri, SAS au capital de 500 €</Row>
              <Row label="Siège social">12 Domaine de Montvoisin, 91400 Gometz-la-Ville</Row>
              <Row label="Immatriculation">Immatriculée au RCS d'Évry sous le numéro 103 498 333</Row>
              <Row label="Numéro SIRET">103 498 333 00014</Row>
              <Row label="TVA intracommunautaire">Non applicable — article 293 B du Code Général des Impôts</Row>
              <Row label="Directeur de la publication">Josselin DAVION--JOUFFRE</Row>
              <Row label="Contact">
                <a href="mailto:contact@colibri-soutien.fr" className="text-[#0052D4] underline hover:text-blue-700 transition-colors">
                  contact@colibri-soutien.fr
                </a>
              </Row>
            </dl>
          </div>

          {/* Hébergement */}
          <div className="px-8 md:px-10 py-3.5 bg-slate-50 border-t border-b border-slate-200/70">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0052D4]/80 mb-0.5">2</p>
            <h2 className="font-bold text-slate-900 text-[14.5px] leading-tight">Hébergement</h2>
          </div>
          <div className="px-8 md:px-10 py-2">
            <dl>
              <Row label="Front-end">
                Cloudflare, Inc.<br />
                <span className="text-slate-500">101 Townsend St, San Francisco, CA 94107, États-Unis</span>
              </Row>
              <Row label="Back-end (données)">
                Supabase, Inc.<br />
                <span className="text-slate-500">972 Mission St, San Francisco, CA 94103, États-Unis</span>
              </Row>
            </dl>
          </div>

        </div>

        {/* Cross-links */}
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-500">
          <span className="font-medium">Voir aussi :</span>
          <Link to="/cgu" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">CGU</Link>
          <span className="text-slate-300">·</span>
          <Link to="/cgv" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">CGV</Link>
          <span className="text-slate-300">·</span>
          <Link to="/politique-confidentialite" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">Politique de Confidentialité</Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 px-6 mt-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-400">© 2026 Colibri SAS — Entreprise de Service à la Personne</p>
          <p className="text-xs text-slate-400">SIRET : 103 498 333 00014 · 12 Domaine de Montvoisin, 91400 Gometz-la-Ville</p>
        </div>
      </footer>
    </div>
  );
}
