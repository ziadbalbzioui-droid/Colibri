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

function SubArticle({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div className="pl-4 border-l-2 border-slate-200 space-y-1.5">
      <p className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-500">{number} — {title}</p>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

export function ContratPrestataire() {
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
          <p className="text-xs font-bold uppercase tracking-widest text-[#0052D4] mb-3">Document contractuel</p>
          <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 400, fontSize: "clamp(1.8rem, 4vw, 2.6rem)", letterSpacing: "-0.02em", color: "#0F172A", lineHeight: 1.15 }}>
            Contrat de Mandat et de Mise en Relation
          </h1>
          <p className="text-slate-400 text-sm mt-3">Version du 27 mai 2026 · COLIBRI SAS</p>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          {/* Préambule */}
          <div>
            <div className="px-8 md:px-10 py-3.5 bg-slate-50 border-b border-slate-200/70">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0052D4]/80 mb-0.5">Préambule</p>
              <h2 className="font-bold text-slate-900 text-[14.5px] leading-tight">Contexte et objet du contrat</h2>
            </div>
            <div className="px-8 md:px-10 py-5 text-slate-700 text-[13.5px] leading-[1.75] space-y-2.5 text-justify">
              <p>COLIBRI SAS (ci-après « Colibri » ou la « Société ») est une entreprise de services à la personne exploitant une plateforme numérique de mise en relation entre des enseignants indépendants (ci-après le « Prestataire ») et des familles (ci-après les « Clients »).</p>
              <p>Le présent contrat (ci-après le « Contrat ») définit les conditions dans lesquelles le Prestataire accède à la plateforme Colibri et y réalise des prestations de soutien scolaire, ainsi que les modalités du mandat de facturation et d'encaissement confié à Colibri.</p>
              <p>Le Prestataire déclare exercer son activité en qualité de travailleur indépendant, sous le statut de micro-entrepreneur ou tout autre statut professionnel compatible, et agir en cette qualité dans le cadre du présent Contrat.</p>
            </div>
          </div>

          <Article number="1" title="Indépendance Absolue des Parties">
            <SubArticle number="1.1" title="Absence de lien de subordination">
              <p>Le Prestataire est un travailleur indépendant. Le présent Contrat n'emporte en aucun cas la création d'un contrat de travail, d'un lien de subordination juridique ou économique, ni d'aucune relation d'emploi entre le Prestataire et Colibri.</p>
            </SubArticle>
            <SubArticle number="1.2" title="Liberté d'organisation">
              <p>Le Prestataire est libre de fixer ses disponibilités, ses tarifs (dans le cadre de la grille tarifaire de la Plateforme), ses modalités d'intervention et son organisation. Il demeure seul maître de la manière dont il réalise ses prestations.</p>
            </SubArticle>
            <SubArticle number="1.3" title="Propriété intellectuelle et représentation">
              <p>Colibri ne revendique aucun droit sur les méthodes pédagogiques, supports ou contenus créés par le Prestataire. Le Prestataire ne peut pas représenter Colibri ni engager la Société envers des tiers.</p>
            </SubArticle>
            <SubArticle number="1.4" title="Non-exclusivité">
              <p>Le Contrat est conclu à titre non exclusif. Le Prestataire reste libre d'exercer son activité en dehors de la Plateforme et de conclure des contrats avec d'autres partenaires, sous réserve du respect des obligations de confidentialité prévues à l'article 9.</p>
            </SubArticle>
          </Article>

          <Article number="2" title="Accès et Utilisation de la Plateforme">
            <SubArticle number="2.1" title="Compte Prestataire">
              <p>L'accès à la Plateforme est conditionné à la création d'un compte Prestataire et à l'acceptation du présent Contrat ainsi que des Conditions Générales d'Utilisation. Le Prestataire est responsable de la confidentialité de ses identifiants.</p>
            </SubArticle>
            <SubArticle number="2.2" title="Maintenance et disponibilité">
              <p>Colibri s'engage à maintenir la Plateforme en état de fonctionnement et peut procéder à des opérations de maintenance, susceptibles d'entraîner des interruptions temporaires de service. Colibri est tenue à une obligation de moyens.</p>
            </SubArticle>
            <SubArticle number="2.3" title="Propriété intellectuelle">
              <p>L'ensemble des éléments de la Plateforme (interfaces, algorithmes, marques, logos, contenus éditoriaux) est la propriété exclusive de Colibri. Toute reproduction ou utilisation non autorisée est interdite.</p>
            </SubArticle>
            <SubArticle number="2.4" title="Règles de comportement">
              <p>Le Prestataire s'engage à utiliser la Plateforme de manière loyale et conforme à sa destination. Sont notamment interdits :</p>
              <Bullet items={[
                "tout comportement abusif, injurieux ou discriminatoire envers les Clients ou Colibri",
                "toute tentative d'extraction de données ou de contournement des fonctionnalités",
                "tout usage de la Plateforme à des fins autres que celles prévues au présent Contrat",
              ]} />
            </SubArticle>
            <SubArticle number="2.5" title="Véracité des informations">
              <p>Le Prestataire garantit l'exactitude de l'ensemble des informations communiquées à Colibri (identité, statut, compétences, coordonnées bancaires, numéro SIRET). Il s'engage à les mettre à jour sans délai en cas de modification.</p>
            </SubArticle>
            <SubArticle number="2.6" title="Incessibilité du compte">
              <p>Le compte Prestataire est strictement personnel et ne peut être cédé, partagé ou transféré à un tiers.</p>
            </SubArticle>
            <SubArticle number="2.7" title="Modération">
              <p>Colibri se réserve le droit de modérer, suspendre ou supprimer tout compte ou contenu ne respectant pas les présentes dispositions, sans préjudice des autres mesures prévues à l'article 7.</p>
            </SubArticle>
            <SubArticle number="2.8" title="Vérification SIRET et coordonnées bancaires">
              <p>Colibri peut procéder à une vérification interne de cohérence entre l'identité déclarée, les documents d'identité transmis, le numéro SIRET et les coordonnées bancaires renseignées. En cas d'incohérence, Colibri peut suspendre l'accès à la Plateforme et/ou aux outils de reversement dans l'attente d'une régularisation.</p>
            </SubArticle>
          </Article>

          <Article number="3" title="Déclarations Sociales et Fiscales">
            <SubArticle number="3.1" title="Immatriculation">
              <p>Le Prestataire déclare être régulièrement immatriculé auprès de l'URSSAF en qualité de micro-entrepreneur (ou sous tout autre statut professionnel déclaré) et disposer d'un numéro SIRET actif.</p>
            </SubArticle>
            <SubArticle number="3.2" title="Responsabilité fiscale et sociale">
              <p>Le Prestataire est seul responsable de l'accomplissement de ses obligations fiscales, sociales et déclaratives au titre des sommes perçues dans le cadre du présent Contrat. Colibri ne procède à aucune retenue à la source ni cotisation sociale pour le compte du Prestataire.</p>
            </SubArticle>
            <SubArticle number="3.3" title="Partage de données à l'URSSAF">
              <p>Conformément aux obligations légales applicables aux plateformes de mise en relation, Colibri peut être amenée à transmettre à l'URSSAF les informations relatives aux revenus réalisés par le Prestataire via la Plateforme. Le Prestataire en est expressément informé et y consent.</p>
            </SubArticle>
            <SubArticle number="3.4" title="Obligation d'information">
              <p>Le Prestataire s'engage à informer Colibri sans délai de tout changement affectant son statut professionnel (radiation, modification de statut, cessation d'activité, dépassement de seuils de franchise).</p>
            </SubArticle>
          </Article>

          <Article number="4" title="Mandat de Facturation et d'Encaissement">
            <SubArticle number="4.1" title="Étendue du mandat">
              <p>Conformément à l'article 289 I-2° du Code général des impôts, le Prestataire confère à Colibri un mandat de facturation en son nom et pour son compte. Ce mandat autorise Colibri à :</p>
              <Bullet items={[
                "émettre les factures correspondant aux prestations réalisées via la Plateforme",
                "encaisser les règlements des Clients",
                "reverser au Prestataire les sommes lui revenant après déduction de la commission Colibri",
              ]} />
            </SubArticle>
            <SubArticle number="4.2" title="Conformité légale">
              <p>Chaque facture émise par Colibri au nom du Prestataire comporte les mentions obligatoires prévues par la réglementation en vigueur, notamment le numéro SIRET du Prestataire, son nom ou dénomination sociale, et l'ensemble des informations requises par le Code général des impôts.</p>
            </SubArticle>
            <SubArticle number="4.3" title="Copie des factures">
              <p>Le Prestataire reçoit, via son espace personnel sur la Plateforme, une copie de chaque facture émise en son nom. Il demeure responsable de la conservation de ces documents conformément à ses obligations légales.</p>
            </SubArticle>
            <SubArticle number="4.4" title="Révocabilité">
              <p>Le mandat est révocable à tout moment par le Prestataire, sous réserve d'un préavis de quinze (15) jours calendaires notifié par écrit à Colibri. La révocation du mandat entraîne la résiliation du présent Contrat.</p>
            </SubArticle>
            <SubArticle number="4.5" title="Limites du mandat">
              <p>Les outils de facturation, d'encaissement et de reversement mis à disposition sont strictement réservés au règlement des prestations de soutien scolaire réalisées via Colibri. Ils ne peuvent être utilisés pour faire transiter des sommes relatives à d'autres activités ou services.</p>
            </SubArticle>
          </Article>

          <Article number="5" title="Conditions Financières">
            <SubArticle number="5.1" title="Commission et grille tarifaire">
              <p>En contrepartie des services rendus (mise en relation, facturation, encaissement, reversement, accès aux outils), Colibri perçoit une commission sur chaque prestation réalisée. Le taux de commission et la grille tarifaire applicable sont portés à la connaissance du Prestataire lors de son inscription et accessibles dans son espace personnel.</p>
            </SubArticle>
            <SubArticle number="5.2" title="Information tarifaire préalable">
              <p>Toute modification de la grille tarifaire ou du taux de commission est notifiée au Prestataire avec un préavis minimum de trente (30) jours. La poursuite de l'utilisation de la Plateforme après l'entrée en vigueur de la modification vaut acceptation.</p>
            </SubArticle>
            <SubArticle number="5.3" title="Seuil minimum de reversement">
              <p>Les reversements sont effectués dès lors que le montant cumulé dû au Prestataire atteint dix (10) euros. En deçà de ce seuil, les sommes sont conservées et reversées lors du cycle suivant.</p>
            </SubArticle>
            <SubArticle number="5.4" title="Reversements mensuels">
              <p>Sous réserve du seuil prévu à l'article 5.3, les reversements interviennent mensuellement sur le compte bancaire renseigné par le Prestataire. Colibri ne peut être tenue responsable des délais liés aux établissements bancaires tiers.</p>
            </SubArticle>
            <SubArticle number="5.5" title="Risque d'impayé URSSAF">
              <p>En cas de prélèvement URSSAF infructueux ou d'impayé affectant les flux financiers de la Plateforme, Colibri se réserve le droit de suspendre temporairement les reversements dans l'attente de régularisation, après en avoir informé le Prestataire.</p>
            </SubArticle>
          </Article>

          <Article number="6" title="Responsabilités et Limites">
            <SubArticle number="6.1" title="Rôle d'intermédiaire">
              <p>Colibri agit en qualité d'intermédiaire technique et administratif. La Société n'est pas partie aux prestations réalisées entre le Prestataire et les Clients et ne saurait être tenue responsable des éventuels différends, manquements ou dommages survenant dans ce cadre.</p>
            </SubArticle>
            <SubArticle number="6.2" title="Qualité des prestations">
              <p>Le Prestataire est seul responsable de la qualité, du contenu et du bon déroulement des prestations qu'il réalise. Il garantit disposer des compétences nécessaires pour les matières qu'il propose et s'engage à les exercer avec sérieux et professionnalisme.</p>
            </SubArticle>
          </Article>

          <Article number="7" title="Suspension et Résiliation">
            <p>Le présent Contrat peut être résilié :</p>
            <Bullet items={[
              "par le Prestataire, à tout moment, sous réserve d'un préavis de quinze (15) jours calendaires notifié par écrit",
              "par Colibri, à tout moment, sous réserve d'un préavis de quinze (15) jours calendaires notifié par email",
              "par Colibri, sans préavis ni indemnité, en cas de violation grave du présent Contrat, de fraude, de fausse déclaration, de comportement préjudiciable aux Clients ou à Colibri",
            ]} />
            <p className="mt-2">En cas de résiliation, le Prestataire conserve le droit aux sommes acquises au titre des prestations déjà réalisées, sous réserve de l'absence de litige en cours. Colibri peut suspendre temporairement l'accès à la Plateforme pendant la durée du préavis si les circonstances le justifient.</p>
          </Article>

          <Article number="8" title="Protection des Données et Contenus">
            <SubArticle number="8.1" title="Données personnelles">
              <p>Colibri collecte et traite les données personnelles du Prestataire nécessaires à l'exécution du présent Contrat, conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés. Les modalités détaillées sont décrites dans la{" "}
                <Link to="/politique-confidentialite" className="text-[#0052D4] underline hover:text-blue-700 transition-colors">
                  Politique de Confidentialité
                </Link>{" "}
                accessible sur la Plateforme.</p>
            </SubArticle>
            <SubArticle number="8.2" title="Partage nécessaire">
              <p>Dans le cadre de la mise en relation, certaines données du Prestataire (prénom, matières enseignées, disponibilités, note) sont rendues accessibles aux Clients. Le Prestataire y consent expressément en acceptant le présent Contrat.</p>
            </SubArticle>
            <SubArticle number="8.3" title="Contenus publiés">
              <p>Le Prestataire est seul responsable des contenus qu'il publie sur la Plateforme (description, photo, etc.) et garantit disposer des droits nécessaires. Il accorde à Colibri une licence d'utilisation de ces contenus pour les besoins de l'exploitation de la Plateforme.</p>
            </SubArticle>
          </Article>

          <Article number="9" title="Confidentialité">
            <p>Chacune des parties s'engage à maintenir strictement confidentielles toutes les informations de nature confidentielle dont elle aurait eu connaissance à l'occasion de l'exécution du présent Contrat, notamment :</p>
            <Bullet items={[
              "les informations commerciales, tarifaires et stratégiques de Colibri",
              "les données personnelles des Clients et des autres Prestataires",
              "tout savoir-faire ou procédé propre à la Plateforme",
            ]} />
            <p className="mt-2">Cette obligation de confidentialité s'étend pendant une durée de cinq (5) ans suivant la résiliation ou l'expiration du Contrat.</p>
          </Article>

          <Article number="10" title="Convention de Preuve">
            <p>Le Prestataire reconnaît et accepte expressément que les journaux informatiques, horodatages, enregistrements électroniques et données de connexion générés par la Plateforme constituent des éléments de preuve valides entre les parties, conformément aux articles 1366 et suivants du Code civil.</p>
            <p>En particulier, la validation électronique du présent Contrat par case à cocher, assortie d'un horodatage et des métadonnées de connexion, constitue une signature électronique simple au sens du règlement eIDAS et vaut acceptation pleine et entière des présentes dispositions, ayant force probante entre les parties.</p>
            <p>Les parties renoncent à remettre en cause la valeur juridique de ces éléments au seul motif de leur nature électronique.</p>
          </Article>

          <Article number="11" title="Droit Applicable et Juridiction">
            <p>Le présent Contrat est soumis au droit français.</p>
            <p>En cas de litige relatif à la validité, l'interprétation ou l'exécution du présent Contrat, les parties s'engagent à rechercher une solution amiable avant toute action judiciaire.</p>
            <p>À défaut d'accord amiable dans un délai de trente (30) jours, tout litige sera soumis à la compétence exclusive du Tribunal de Commerce de Paris, nonobstant pluralité de défendeurs ou appel en garantie.</p>
          </Article>

        </div>

        {/* Cross-links */}
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-500">
          <span className="font-medium">Voir aussi :</span>
          <Link to="/cgu" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">CGU</Link>
          <span className="text-slate-300">·</span>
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
