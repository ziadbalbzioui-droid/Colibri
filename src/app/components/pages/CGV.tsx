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

export function CGV() {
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
            Conditions Générales de Vente
          </h1>
          <p className="text-slate-400 text-sm mt-3">Version du 27 mai 2026 · COLIBRI SAS</p>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden ">

          <Article number="1" title="Objet">
            <p>Les présentes Conditions Générales de Vente (ci-après les « CGV ») régissent les relations contractuelles entre la société COLIBRI et les Clients dans le cadre de l'utilisation de la Plateforme et des services proposés.</p>
          </Article>

          <Article number="2" title="Nature des Services">
            <p>La Société agit en qualité d'opérateur de plateforme et d'intermédiaire technique et administratif.</p>
            <p>Elle propose :</p>
            <Bullet items={[
              "la mise en relation entre Clients et Professeurs indépendants",
              "des outils de suivi administratif et de facturation des prestations",
            ]} />
            <p className="mt-3">La Plateforme ne permet pas la réservation directe de cours. Les échanges, l'organisation et la planification des prestations sont réalisés directement entre le Client et le Professeur, en dehors de la Plateforme.</p>
            <p>Les prestations de soutien scolaire sont réalisées par les Professeurs, qui agissent en leur nom et pour leur compte. La Société n'est pas partie au contrat conclu entre le Client et le Professeur.</p>
          </Article>

          <Article number="3" title="Mise en Relation">
            <p>La Plateforme permet au Client d'entrer en contact avec un Professeur.</p>
            <p>La conclusion d'un accord entre le Client et le Professeur relève de leur seule responsabilité.</p>
            <p>La Société n'intervient ni dans la négociation, ni dans la formation du contrat entre eux.</p>
          </Article>

          <Article number="4" title="Prix et Facturation">
            <div className="space-y-4">
              <SubArticle number="4.1" title="Liberté tarifaire">
                Le Professeur fixe librement le tarif de ses prestations.
              </SubArticle>
              <SubArticle number="4.2" title="Mandat de facturation">
                La Société, agissant en qualité de mandataire du Professeur, est habilitée à établir et émettre, au nom et pour le compte de celui-ci, les factures relatives aux prestations réalisées.
              </SubArticle>
              <SubArticle number="4.3" title="Composition du prix">
                <p>Le prix total facturé au Client comprend :</p>
                <Bullet items={[
                  "le prix de la prestation déterminé par le Professeur",
                  "les frais de service (commission) de la Société liés à l'utilisation de la Plateforme",
                ]} />
                <p>Le montant total dû par le Client est celui figurant sur la facture émise.</p>
              </SubArticle>
              <SubArticle number="4.4" title="Évolution des tarifs et des frais de service">
                <p>Le prix total applicable à chaque prestation est celui en vigueur à la date de réalisation effective de ladite prestation.</p>
                <p>La Société peut faire évoluer, pour l'avenir, ses frais de service, ses modalités de calcul du prix total et ses conditions tarifaires. Ces évolutions ne s'appliquent qu'aux prestations réalisées après leur entrée en vigueur et ne remettent pas en cause les prestations déjà réalisées, même si celles-ci sont validées ou facturées ultérieurement.</p>
                <p>La validation mensuelle du récapitulatif par le Client ne constitue pas une nouvelle fixation du prix. Elle a uniquement pour objet de confirmer les heures effectivement réalisées et de déclencher la facturation et le paiement.</p>
                <p>Lorsque l'évolution concerne exclusivement les modalités internes de calcul de la commission de la Société ou de reversement au Professeur, sans modification du prix total dû par le Client, du reste à charge affiché après Avance Immédiate, ni des droits ou obligations du Client, cette évolution ne donnera pas lieu à une notification individuelle du Client. Les informations générales relatives aux frais de service et aux modalités de reversement applicables demeureront accessibles à tout moment sur la Plateforme.</p>
              </SubArticle>
            </div>
          </Article>

          <Article number="5" title="Dispositif d'Avance Immédiate">
            <div className="space-y-4">
              <SubArticle number="5.1" title="Avance Immédiate">
                La Plateforme propose l'accès au service d'Avance Immédiate de crédit d'impôt mis en place par l'URSSAF et la Direction Générale des Finances Publiques. En activant ce service, le Client autorise expressément la Société à transmettre ses données d'identité et de facturation à l'API de l'URSSAF.
              </SubArticle>
              <SubArticle number="5.2" title="Mandat de prélèvement">
                Le Client autorise la mise en place du prélèvement opéré par l'URSSAF dans le cadre du dispositif d'Avance Immédiate pour prélever sur son compte bancaire le reste à charge (soit 50 % du montant total de la facture, dans la limite des plafonds légaux).
              </SubArticle>
              <SubArticle number="5.3" title="Responsabilité fiscale">
                La Société n'est qu'un intermédiaire technique. L'éligibilité au crédit d'impôt relève de la seule responsabilité du Client. En cas de rejet du dossier par l'URSSAF ou de dépassement du plafond annuel, le Client reste redevable de 100 % du montant de la prestation.
              </SubArticle>
            </div>
          </Article>

          <Article number="6" title="Paiement">
            <div className="space-y-4">
              <SubArticle number="6.1" title="Modalités de paiement, d'encaissement et de reversement">
                <p>Les paiements sont effectués selon les modalités proposées sur la Plateforme, notamment dans le cadre du dispositif d'Avance Immédiate lorsque celui-ci est activé et accepté.</p>
                <p>La Société intervient en qualité d'intermédiaire technique, administratif et de mandataire d'encaissement pour les prestations réalisées par les Professeurs, dans les limites prévues par les présentes CGV et par les contrats conclus avec les Professeurs.</p>
                <p>Les fonds relatifs aux prestations peuvent être encaissés sur un compte professionnel et, le cas échéant, sur un sous-compte dédié ouvert au nom de la Société auprès de Qonto, avant reversement des sommes dues aux Professeurs, déduction faite des frais de service de la Société.</p>
              </SubArticle>
              <SubArticle number="6.2" title="Échec de prélèvement, rejet URSSAF ou incident de paiement">
                <p>En cas d'échec du prélèvement opéré dans le cadre du dispositif d'Avance Immédiate, de rejet bancaire, de défaut de provision, de rejet du dossier par l'URSSAF, d'inéligibilité du Client au dispositif, de dépassement des plafonds applicables ou d'échec de tout autre moyen de paiement accepté par la Société, la transaction peut être annulée, suspendue ou faire l'objet d'une régularisation.</p>
                <p>Dans ce cas, la totalité du montant facturé, sans application de l'Avance Immédiate le cas échéant, devient immédiatement exigible. Le Client s'engage à régler la facture par tout autre moyen de paiement accepté par la Société dans un délai de huit (8) jours à compter de la notification de l'incident.</p>
              </SubArticle>
              <SubArticle number="6.3" title="Sanctions">
                Tout incident de paiement peut entraîner la suspension de l'accès aux services et la limitation ou l'interruption des fonctionnalités de la Plateforme.
              </SubArticle>
              <SubArticle number="6.4" title="Cadre réglementaire des flux de paiement">
                <p>Les flux de paiement liés aux prestations réalisées via la Plateforme sont opérés par la Société dans le cadre du régime d'exemption d'agrément prévu à l'article L.521-3 du Code monétaire et financier, applicable aux moyens de paiement utilisés pour l'acquisition d'un éventail limité de biens ou de services.</p>
                <p>Ce régime est limité aux prestations de soutien scolaire et aux services directement liés proposés via la Plateforme. Les moyens de paiement et flux financiers gérés dans ce cadre ne peuvent être utilisés pour l'acquisition d'autres biens ou services ni en dehors de la Plateforme.</p>
              </SubArticle>
            </div>
          </Article>

          <Article number="7" title="Suivi des Prestations">
            <div className="space-y-4">
              <SubArticle number="7.1" title="Outils de suivi">
                La Plateforme permet de fournir un récapitulatif des prestations réalisées. La Société met à disposition des outils de suivi et de génération de documents.
              </SubArticle>
              <SubArticle number="7.2" title="Validation mensuelle">
                À la fin de chaque mois civil, le Professeur clôture son registre et soumet sur la Plateforme un récapitulatif mensuel des heures de cours effectivement dispensées (sous sa seule responsabilité). Le Client est alors notifié et invité à valider ce récapitulatif depuis son espace personnel.
              </SubArticle>
              <SubArticle number="7.3" title="Accord tacite">
                Le Client dispose d'un délai de 48h suivant cette notification pour contester le nombre d'heures. Passé ce délai, et en l'absence de contestation explicite du Client via l'interface, les heures du mois sont réputées validées tacitement, ce qui déclenche l'émission de la facture et le processus de prélèvement.
              </SubArticle>
            </div>
          </Article>

          <Article number="8" title="Annulation et Relation Client / Professeur">
            <p>Les conditions d'annulation, de report et d'exécution des prestations sont définies directement entre le Client et le Professeur.</p>
            <p>La Société n'intervient pas dans la gestion de ces éléments, ni dans la résolution des litiges relatifs aux prestations.</p>
          </Article>

          <Article number="9" title="Responsabilité">
            <p>La Société ne saurait être tenue responsable :</p>
            <Bullet items={[
              "de la qualité pédagogique des prestations",
              "des relations entre le Client et le Professeur",
              "des conditions d'exécution des prestations convenues entre le Client et le Professeur",
              "des dommages indirects",
            ]} />
            <p className="mt-3">La responsabilité de la Société est limitée au montant effectivement perçu au titre du service concerné.</p>
          </Article>

          <Article number="10" title="Droit de Rétractation">
            <div className="space-y-4">
              <SubArticle number="10.1" title="Exécution immédiate">
                Les services fournis par la Société consistent en des prestations numériques de mise en relation et de suivi. Le Client reconnaît que ces services peuvent être exécutés immédiatement après acceptation des présentes CGV, ce qu'il demande expressément.
              </SubArticle>
              <SubArticle number="10.2" title="Renonciation">
                Conformément aux dispositions de l'article L.221-28 1° du Code de la consommation, le droit de rétractation de 14 jours ne peut être exercé pour les contrats de fourniture de services pleinement exécutés avant la fin du délai de rétractation. Le Client renonce à son droit de rétractation dès l'activation du service de mise en relation ou l'utilisation des fonctionnalités de la Plateforme.
              </SubArticle>
            </div>
          </Article>

          <Article number="11" title="Données Personnelles">
            <p>Les données personnelles sont traitées conformément à la{" "}
              <Link to="/politique-confidentialite" className="text-[#0052D4] underline hover:text-blue-700 transition-colors">
                Politique de Confidentialité
              </Link>{" "}
              accessible sur la Plateforme.
            </p>
          </Article>

          <Article number="12" title="Médiation">
            <p>Conformément aux dispositions du Code de la consommation, le Client peut recourir gratuitement à un médiateur de la consommation en vue de la résolution amiable d'un litige.</p>
            <p>Les coordonnées du médiateur sont les suivantes :</p>
            <Bullet items={[
              "Nom : [à compléter]",
              "Site internet : [à compléter]",
            ]} />
          </Article>

          <Article number="13" title="Litiges et Juridiction Compétente">
            <p>Les présentes CGV sont soumises au droit français. En cas de litige, et après l'échec de toute tentative de recherche d'une solution amiable (notamment via la médiation), les tribunaux français seront seuls compétents.</p>
            <p>Conformément au Code de la consommation, le Client peut saisir à son choix, outre l'une des juridictions territorialement compétentes en vertu du code de procédure civile, la juridiction du lieu où il demeurait au moment de la conclusion du contrat ou de la survenance du fait dommageable.</p>
          </Article>

          <Article number="14" title="Modification des CGV et des Conditions Tarifaires">
            <p>La Société se réserve le droit de modifier les présentes CGV, notamment afin de tenir compte de l'évolution de la Plateforme, de ses services, de son modèle économique, de ses frais de service, de ses contraintes techniques, réglementaires, fiscales, sociales ou administratives.</p>
            <p>Les CGV applicables sont celles en vigueur au moment de l'utilisation du service concerné. Pour les conditions tarifaires attachées à une prestation déterminée, les tarifs et frais applicables sont ceux en vigueur à la date de réalisation effective de ladite prestation.</p>
            <p>En cas de modification substantielle des CGV ou des conditions tarifaires applicables aux prestations futures, le Client en sera informé par tout moyen écrit durable, notamment par email, notification dans son espace personnel ou affichage sur la Plateforme.</p>
            <p>Les modifications ne s'appliquent pas aux prestations déjà réalisées, validées ou facturées avant leur entrée en vigueur. Si le Client refuse les nouvelles conditions, il peut cesser d'utiliser la Plateforme.</p>
          </Article>

        </div>

        {/* Cross-links */}
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-500">
          <span className="font-medium">Voir aussi :</span>
          <Link to="/cgu" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">CGU</Link>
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
