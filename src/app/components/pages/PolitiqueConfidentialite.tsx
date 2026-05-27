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
      <div>{children}</div>
    </div>
  );
}

export function PolitiqueConfidentialite() {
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
            Politique de Confidentialité
          </h1>
          <p className="text-slate-400 text-sm mt-3">Version du 27 mai 2026 · COLIBRI SAS</p>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden ">

          <Article number="1" title="Responsable du Traitement">
            <p>La société <strong className="text-slate-800">COLIBRI SAS</strong></p>
            <p className="text-slate-500">12 Domaine de Montvoisin, 91400 Gometz-la-Ville<br />SIRET : 103 498 333 00014</p>
            <p>est responsable des traitements de données personnelles réalisés dans le cadre de l'exploitation de la plateforme accessible à l'adresse : colibri-soutien.fr</p>
            <p>Contact Délégué à la Protection des Données : <a href="mailto:contact@colibri-soutien.fr" className="text-[#0052D4] underline hover:text-blue-700 transition-colors">contact@colibri-soutien.fr</a></p>
          </Article>

          <Article number="2" title="Données Collectées">
            <p>La Société s'engage à minimiser la collecte et ne traite que les données strictement nécessaires au fonctionnement de la Plateforme.</p>
            <div className="space-y-5 mt-4">
              <SubArticle number="2.1" title="Données liées aux Clients (Parents)">
                <p>Données d'identification (nom, prénom, état civil), coordonnées (email, téléphone, adresse postale), et données nécessaires à l'API de l'URSSAF (notamment les informations fiscales requises pour l'Avance Immédiate).</p>
              </SubArticle>
              <SubArticle number="2.2" title="Données liées aux Prestataires (Professeurs)">
                <p>Données d'identification et de contact : nom, prénom, date de naissance le cas échéant, adresse, email, téléphone.</p>
                <p className="mt-1.5">Informations professionnelles et administratives : parcours académique, diplômes ou justificatifs de niveau, numéro SIRET, informations relatives au statut de micro-entrepreneur, justificatifs d'immatriculation ou documents équivalents.</p>
                <p className="mt-1.5">Données nécessaires à la vérification administrative : copie ou photographie d'une pièce d'identité en cours de validité, relevé d'identité bancaire ou coordonnées IBAN, justificatifs permettant de vérifier la cohérence entre l'identité déclarée, le numéro SIRET et le titulaire du compte bancaire renseigné.</p>
                <p className="mt-1.5">Données de vérification interne : statut de vérification, date de vérification, résultat du contrôle de cohérence, motifs de refus ou d'anomalie le cas échéant.</p>
              </SubArticle>
              <SubArticle number="2.3" title="Données de connexion">
                <p>Données relatives à l'utilisation de la Plateforme (adresses IP, logs de connexion, horodatage).</p>
              </SubArticle>
              <SubArticle number="2.4" title="Données de paiement, d'encaissement et de reversement">
                <p>Les opérations de paiement, d'encaissement, de suivi des flux financiers et de reversement sont réalisées au moyen d'un compte professionnel et, le cas échéant, d'un sous-compte dédié ouvert au nom de la Société auprès de Qonto.</p>
                <p className="mt-1.5">Dans ce cadre, la Société peut collecter et traiter les données strictement nécessaires à l'exécution des paiements, encaissements et reversements, notamment l'identité des Clients et des Prestataires, les références de facturation, les montants dus, les dates d'encaissement, les coordonnées bancaires des Prestataires, les références de virement, ainsi que les informations nécessaires à la traçabilité comptable, à la prévention de la fraude et au respect des obligations légales.</p>
                <p className="mt-1.5">La Société ne stocke aucun numéro de carte bancaire sur ses serveurs.</p>
              </SubArticle>
            </div>
          </Article>

          <Article number="3" title="Finalités du Traitement">
            <p>Les données sont collectées et utilisées pour les finalités suivantes :</p>
            <div className="space-y-4 mt-4">
              <SubArticle number="3.1" title="Gestion courante">
                <p>La création et la gestion des comptes utilisateurs, la mise en relation entre Clients et Prestataires, ainsi que le support client.</p>
              </SubArticle>
              <SubArticle number="3.2" title="Suivi et facturation">
                <p>L'organisation des prestations, le suivi des heures, et l'émission des factures (mandat de facturation).</p>
              </SubArticle>
              <SubArticle number="3.3" title="Dispositif fiscal (Avance Immédiate)">
                <p>La transmission des données requises à l'URSSAF et à la Direction Générale des Finances Publiques (DGFiP) pour permettre aux Clients de bénéficier du crédit d'impôt.</p>
              </SubArticle>
              <SubArticle number="3.4" title="Sécurité">
                <p>Le fonctionnement technique de la Plateforme, la traçabilité des opérations, et la prévention des fraudes et abus.</p>
              </SubArticle>
              <SubArticle number="3.5" title="Vérification administrative des Prestataires">
                <p>La vérification de l'identité des Prestataires, de leur numéro SIRET, de leurs coordonnées bancaires et de la cohérence entre ces éléments, afin de prévenir la fraude, l'usurpation d'identité, les erreurs de facturation ou de reversement, l'utilisation d'un compte par un tiers et les abus sur la Plateforme.</p>
              </SubArticle>
            </div>
          </Article>

          <Article number="4" title="Bases Légales">
            <p>Conformément au RGPD, les traitements reposent sur les bases légales suivantes :</p>
            <div className="space-y-2.5 mt-3">
              <p><span className="font-semibold text-slate-800">L'exécution du contrat :</span> pour la mise en relation, la gestion des comptes et la fourniture des services de la Plateforme.</p>
              <p><span className="font-semibold text-slate-800">Le respect d'obligations légales :</span> pour la conservation des données de facturation et de comptabilité, la traçabilité des flux financiers, le respect des obligations fiscales, sociales et administratives, ainsi que, le cas échéant, les obligations applicables en matière de prévention de la fraude, de sécurité des paiements, d'identification et de vigilance.</p>
              <p><span className="font-semibold text-slate-800">L'intérêt légitime de la Société :</span> pour assurer la sécurité du réseau, prévenir la fraude et améliorer les services.</p>
              <p><span className="font-semibold text-slate-800">Le consentement :</span> pour l'utilisation de certains cookies non essentiels ou l'envoi de prospection commerciale (le cas échéant).</p>
            </div>
          </Article>

          <Article number="5" title="Destinataires des Données">
            <p>Les données personnelles peuvent être transmises uniquement aux acteurs suivants, dans la stricte limite de ce qui est nécessaire à l'accomplissement de leurs missions :</p>
            <div className="space-y-4 mt-4">
              <SubArticle number="5.1" title="Prestataires techniques">
                <p>Hébergeur du site, fournisseurs de solutions informatiques.</p>
              </SubArticle>
              <SubArticle number="5.2" title="Partenaires financiers, bancaires et administratifs">
                <p>Qonto, les établissements bancaires, les prestataires techniques intervenant dans la gestion des flux financiers, les prestataires de vérification, de conformité ou de prévention de la fraude, ainsi que l'URSSAF et la DGFiP lorsque cela est nécessaire à l'exécution des paiements, encaissements, prélèvements, reversements, contrôles de conformité, obligations fiscales, sociales ou administratives.</p>
              </SubArticle>
              <SubArticle number="5.3" title="Autorités publiques">
                <p>L'URSSAF et la DGFiP dans le cadre strict du dispositif d'Avance Immédiate, ainsi que toute autorité administrative ou judiciaire lorsque la loi l'exige.</p>
              </SubArticle>
              <SubArticle number="5.4" title="Personnel de la Société">
                <p>Les documents d'identité, justificatifs administratifs, coordonnées bancaires et résultats de vérification ne sont accessibles qu'aux personnes internes spécialement habilitées, dans la limite de leurs missions de vérification, de support, de conformité, de facturation, de prévention de la fraude et de gestion des reversements.</p>
              </SubArticle>
            </div>
          </Article>

          <Article number="6" title="Durée de Conservation">
            <p>La Société conserve les données selon des durées définies et proportionnées :</p>
            <div className="space-y-4 mt-4">
              <SubArticle number="6.1" title="Données du compte">
                <p>Conservées pendant la durée d'utilisation du compte, puis archivées ou supprimées au bout de trois (3) ans en cas d'inactivité.</p>
              </SubArticle>
              <SubArticle number="6.2" title="Données de facturation et comptabilité">
                <p>Conservées pour une durée légale de dix (10) ans à compter de la clôture de l'exercice comptable.</p>
              </SubArticle>
              <SubArticle number="6.3" title="Logs de connexion">
                <p>Conservés pour une durée maximale de douze (12) mois.</p>
              </SubArticle>
              <SubArticle number="6.4" title="Documents d'identité et justificatifs de vérification des Prestataires">
                <p>Les copies ou photographies de pièces d'identité transmises par les Prestataires sont conservées uniquement le temps nécessaire à la réalisation de la vérification interne de cohérence entre l'identité déclarée, le numéro SIRET et les coordonnées bancaires renseignées.</p>
                <p className="mt-1.5">Sauf anomalie, suspicion de fraude, contestation ou obligation légale contraire, ces copies sont supprimées dans un délai maximal de trente (30) jours suivant la validation ou le refus définitif du profil Prestataire.</p>
                <p className="mt-1.5">La Société peut conserver, pendant la durée de la relation contractuelle puis pendant la durée nécessaire à la défense de ses droits, une trace de la vérification réalisée, comprenant notamment la date de vérification, le statut de vérification, l'identité ou l'identifiant de l'opérateur habilité, les éléments de cohérence contrôlés et, le cas échéant, le motif d'un refus ou d'une anomalie, sans conservation systématique de la copie de la pièce d'identité.</p>
                <p className="mt-1.5">En cas de fraude suspectée ou avérée, d'usurpation d'identité, de contestation, de réquisition d'une autorité compétente ou de nécessité de défense des droits de la Société, les documents concernés peuvent être conservés en archivage sécurisé pour la durée strictement nécessaire au traitement du dossier, puis supprimés ou anonymisés.</p>
              </SubArticle>
            </div>
          </Article>

          <Article number="7" title="Droits des Utilisateurs">
            <p>Conformément à la réglementation (RGPD et Loi Informatique et Libertés), l'utilisateur dispose des droits suivants sur ses données :</p>
            <Bullet items={[
              "Droit d'accès et de rectification",
              "Droit à l'effacement (droit à l'oubli)",
              "Droit à la limitation du traitement et droit d'opposition",
              "Droit à la portabilité des données",
              "Droit de définir des directives relatives au sort de ses données après son décès",
            ]} />
            <p className="mt-4">
              <span className="font-semibold text-slate-800">Exercice des droits :</span> Ces droits peuvent être exercés en écrivant à{" "}
              <a href="mailto:contact@colibri-soutien.fr" className="text-[#0052D4] underline hover:text-blue-700 transition-colors">contact@colibri-soutien.fr</a>.
              En cas de réclamation, l'utilisateur dispose du droit de saisir la CNIL (www.cnil.fr).
            </p>
          </Article>

          <Article number="8" title="Sécurité">
            <p>La Société met en œuvre les mesures techniques et organisationnelles appropriées afin de garantir un niveau de sécurité adapté au risque :</p>
            <Bullet items={[
              "chiffrement des flux",
              "mots de passe robustes",
              "restriction des accès internes",
            ]} />
            <p className="mt-3">Ces mesures visent à protéger les données contre la perte, l'altération ou l'accès non autorisé.</p>
          </Article>

          <Article number="9" title="Cookies et Traceurs">
            <p>La Plateforme utilise des cookies (traceurs) techniques strictement nécessaires à son fonctionnement (maintien de la session, sécurité). Ces cookies ne requièrent pas le consentement préalable de l'utilisateur.</p>
            <p>Toute utilisation de cookies analytiques ou publicitaires fera l'objet d'un recueil de consentement explicite via un bandeau dédié.</p>
          </Article>

          <Article number="10" title="Modification">
            <p>La Société se réserve le droit de modifier la présente Politique de Confidentialité à tout moment, notamment pour se conformer à toute évolution légale, jurisprudentielle ou technique.</p>
            <p>Les utilisateurs seront informés de toute modification substantielle.</p>
          </Article>

        </div>

        {/* Cross-links */}
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-500">
          <span className="font-medium">Voir aussi :</span>
          <Link to="/cgu" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">CGU</Link>
          <span className="text-slate-300">·</span>
          <Link to="/cgv" className="text-[#0052D4] hover:text-blue-700 transition-colors underline">CGV</Link>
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
