import { useNavigate, Link } from "react-router";
import { ArrowLeft } from "lucide-react";

function Bullet({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 mt-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0052D4]/50 mt-[7px] flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Article({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="px-8 md:px-10 py-3.5 bg-slate-50 border-b border-slate-200/70">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0052D4]/80 mb-0.5">Article {number}</p>
        <h2 className="font-bold text-slate-900 text-[14.5px] leading-tight">{title}</h2>
      </div>
      <div className="px-8 md:px-10 py-5 text-slate-700 text-[13.5px] leading-[1.75] space-y-2.5 text-justify">
        {children}
      </div>
    </div>
  );
}

export function CGU() {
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
            Conditions Générales d'Utilisation
          </h1>
          <p className="text-slate-400 text-sm mt-3">Version du 27 mai 2026 · COLIBRI SAS</p>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden ">

          <Article number="1" title="Objet">
            <p>Les présentes Conditions Générales d'Utilisation (ci-après les « CGU ») ont pour objet de définir les conditions d'accès, de navigation et d'utilisation de la plateforme Colibri (ci-après la « Plateforme »).</p>
            <p>La Plateforme permet :</p>
            <Bullet items={[
              "la création de comptes utilisateurs (Parents/Clients et Professeurs/Prestataires)",
              "la mise en relation entre utilisateurs",
              "l'accès à des outils de communication et d'organisation",
            ]} />
            <p className="mt-3">Les CGU ne régissent pas les relations contractuelles spécifiques entre les utilisateurs et la Société, lesquelles sont encadrées par des documents distincts (CGV, contrats).</p>
          </Article>

          <Article number="2" title="Acceptation">
            <p>Toute utilisation de la Plateforme implique l'acceptation pleine et entière des présentes CGU.</p>
            <p>Cette acceptation est matérialisée par une action explicite (case à cocher ou équivalent).</p>
            <p>L'utilisateur déclare avoir la capacité juridique nécessaire.</p>
          </Article>

          <Article number="3" title="Accès à la Plateforme">
            <p>La Plateforme est accessible 24h/24 et 7j/7, sauf interruption pour maintenance, incident technique ou cas de force majeure.</p>
            <p>La Société est tenue à une obligation de moyens quant à l'accessibilité.</p>
            <p>Elle peut à tout moment :</p>
            <Bullet items={[
              "modifier la Plateforme",
              "suspendre l'accès",
              "supprimer des fonctionnalités",
            ]} />
          </Article>

          <Article number="4" title="Création de Compte">
            <p>La création d'un compte nécessite des informations exactes et à jour.</p>
            <p>L'utilisateur s'engage à :</p>
            <Bullet items={[
              "ne pas usurper d'identité",
              "maintenir ses informations à jour",
            ]} />
            <p className="mt-3">Les identifiants sont personnels et confidentiels.</p>
            <p>L'utilisateur est responsable de l'utilisation de son compte.</p>
          </Article>

          <Article number="5" title="Vérification et Modération">
            <p>La Société peut demander aux utilisateurs, et notamment aux Professeurs/Prestataires, la transmission de justificatifs nécessaires à la vérification de leur identité, de leur statut, de leurs informations administratives, fiscales, sociales ou bancaires, ainsi qu'à la prévention de la fraude et des abus.</p>
            <p>Pour les Professeurs/Prestataires, la Société peut notamment procéder à une vérification interne de cohérence entre l'identité déclarée, les documents d'identité transmis, le numéro SIRET et les coordonnées bancaires renseignées.</p>
            <p>La Société peut refuser une inscription, suspendre un compte, bloquer certaines fonctionnalités ou demander des informations complémentaires en cas de doute sur la conformité, l'exactitude, la cohérence ou l'authenticité des informations communiquées.</p>
          </Article>

          <Article number="6" title="Utilisation de la Plateforme">
            <p>La Plateforme permet la mise en relation entre utilisateurs.</p>
            <p>Son utilisation n'entraîne pas, en elle-même, la création d'un lien de subordination, d'un contrat de travail ou d'une relation juridique autre que celle prévue dans les documents contractuels spécifiques.</p>
          </Article>

          <Article number="6 bis" title="Utilisation Limitée des Outils de Paiement, de Facturation et de Reversement">
            <p>Les outils de facturation, d'encaissement et de reversement mis à disposition sur la Plateforme sont strictement réservés au règlement des prestations de soutien scolaire réalisées via Colibri.</p>
            <p>Ces outils ne peuvent pas être utilisés pour encaisser, reverser ou faire transiter des sommes relatives à d'autres biens, services ou activités.</p>
            <p>Les flux de paiement liés aux prestations réalisées via la Plateforme sont opérés dans le cadre du régime d'exemption d'agrément prévu à l'article L.521-3 du Code monétaire et financier, applicable aux moyens de paiement utilisés pour l'acquisition d'un éventail limité de biens ou de services.</p>
          </Article>

          <Article number="7" title="Règles de Conduite">
            <p>L'utilisateur s'engage à utiliser la Plateforme de manière loyale et conforme à sa destination.</p>
            <p>Sont interdits :</p>
            <Bullet items={[
              "contenus illicites ou trompeurs",
              "comportements abusifs, injurieux ou discriminatoires",
              "tentative de piratage ou d'intrusion",
              "extraction de données",
              "contournement des fonctionnalités de la Plateforme",
            ]} />
          </Article>

          <Article number="8" title="Contenus Utilisateurs">
            <p>L'utilisateur est seul responsable des contenus qu'il publie.</p>
            <p>Il garantit :</p>
            <Bullet items={[
              "disposer des droits nécessaires",
              "ne pas porter atteinte à des tiers",
            ]} />
            <p className="mt-3">L'utilisateur accorde à la Société une licence d'utilisation de ces contenus pour l'exploitation de la Plateforme.</p>
            <p>La Société peut supprimer tout contenu non conforme.</p>
          </Article>

          <Article number="9" title="Propriété Intellectuelle">
            <p>La Plateforme et ses éléments sont la propriété exclusive de la Société.</p>
            <p>Toute reproduction ou utilisation non autorisée est interdite.</p>
          </Article>

          <Article number="10" title="Données Personnelles">
            <p>La Société collecte et traite des données personnelles dans le cadre de l'utilisation de la Plateforme, notamment aux fins de gestion des comptes utilisateurs, de mise en relation, de fonctionnement des services et de respect des obligations légales.</p>
            <p>Les modalités détaillées de traitement sont décrites dans la{" "}
              <Link to="/politique-confidentialite" className="text-[#0052D4] underline hover:text-blue-700 transition-colors">
                Politique de Confidentialité
              </Link>{" "}
              accessible sur la Plateforme.
            </p>
          </Article>

          <Article number="11" title="Responsabilité">
            <p>La Société ne saurait être tenue responsable :</p>
            <Bullet items={[
              "des contenus publiés par les utilisateurs",
              "des dysfonctionnements techniques",
              "d'une utilisation non conforme de la Plateforme",
            ]} />
            <p className="mt-3">Elle est tenue à une obligation de moyens.</p>
          </Article>

          <Article number="12" title="Suspension et Résiliation">
            <p>La Société peut suspendre ou supprimer un compte en cas de :</p>
            <Bullet items={[
              "violation des CGU",
              "fraude",
              "comportement préjudiciable",
            ]} />
            <p className="mt-3">L'utilisateur peut supprimer son compte à tout moment.</p>
          </Article>

          <Article number="13" title="Preuve">
            <p>Les données informatiques et enregistrements font foi entre les parties.</p>
          </Article>

          <Article number="14" title="Modification des CGU">
            <p>La Société se réserve le droit de modifier les présentes CGU à tout moment, notamment pour tenir compte de l'évolution de la Plateforme, de ses fonctionnalités, de ses contraintes techniques, juridiques, économiques ou réglementaires.</p>
            <p>Les utilisateurs seront informés de toute modification substantielle par tout moyen approprié, notamment par email, notification dans leur espace personnel ou affichage sur la Plateforme.</p>
            <p>Les nouvelles CGU entreront en vigueur à la date indiquée lors de leur notification ou de leur publication. Lorsque la modification affecte substantiellement les droits ou obligations de l'utilisateur, la Société pourra demander une nouvelle acceptation explicite.</p>
            <p>La poursuite de l'utilisation de la Plateforme après l'entrée en vigueur des nouvelles CGU vaut acceptation de celles-ci. L'utilisateur qui refuse les nouvelles CGU peut cesser d'utiliser la Plateforme et demander la suppression de son compte, sous réserve de l'exécution des obligations déjà nées avant cette suppression.</p>
          </Article>

          <Article number="15" title="Droit Applicable">
            <p>Les CGU sont soumises au droit français.</p>
          </Article>

        </div>

        {/* Cross-links */}
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-500">
          <span className="font-medium">Voir aussi :</span>
          <Link to="/cgv" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">CGV</Link>
          <span className="text-slate-300">·</span>
          <Link to="/politique-confidentialite" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">Politique de Confidentialité</Link>
          <span className="text-slate-300">·</span>
          <Link to="/mentions-legales" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">Mentions légales</Link>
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
