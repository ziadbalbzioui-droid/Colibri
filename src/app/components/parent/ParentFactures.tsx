import { CheckCircle, AlertCircle, Loader2, Info } from "lucide-react";
import { useParentData } from "../../../lib/hooks/useParentData";
import type { FactureRow } from "../../../lib/hooks/useFactures";

export function ParentFactures() {
  const { factures, loading } = useParentData();

  const totalAnnee = factures
    .filter((f) => f.statut === "payée")
    .reduce((s, f) => s + f.montant_brut, 0);
  const enAttente = factures
    .filter((f) => f.statut === "en attente")
    .reduce((s, f) => s + f.montant_brut, 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        <Loader2 className="w-6 h-6 animate-spin mr-2" /> Chargement...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Factures</h1>
        <p className="text-muted-foreground text-sm mt-1">Suivez vos factures</p>
      </div>

      {/* Encart explicatif */}
      <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 14, padding: "14px 18px", display: "flex", gap: 12, alignItems: "flex-start" }}>
        <Info style={{ width: 16, height: 16, color: "#2563EB", flexShrink: 0, marginTop: 2 }} />
        <p style={{ fontSize: 13, color: "#1E40AF", lineHeight: 1.65, margin: 0 }}>
          <strong>Pourquoi les montants sont-ils deux fois moins élevés que le tarif affiché ?</strong><br />
          Grâce à l'avance immédiate Urssaf, le crédit d'impôt de 50% est déduit directement sur chaque facture. Vous ne payez que votre part nette — l'État règle l'autre moitié directement à votre professeur, sans délai ni remboursement de votre part.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-border p-4 text-center">
          <p className="text-xs line-through text-slate-400 mt-0.5">{(totalAnnee * 2).toLocaleString("fr-FR", { maximumFractionDigits: 2 })} € facturé</p>
          <p className="text-xl font-bold text-green-600">{totalAnnee.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €</p>
          <p className="text-xs text-muted-foreground mt-0.5">Total payé (année)</p>
        </div>
        <div className="bg-white rounded-xl border border-border p-4 text-center">
          {enAttente > 0 ? (
            <>
              <p className="text-xs line-through text-slate-400 mt-0.5">{(enAttente * 2).toLocaleString("fr-FR", { maximumFractionDigits: 2 })} € facturé</p>
              <p className="text-xl font-bold text-amber-600">{enAttente.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €</p>
            </>
          ) : (
            <p className="text-xl font-bold text-muted-foreground">0 €</p>
          )}
          <p className="text-xs text-muted-foreground mt-0.5">En attente</p>
        </div>
      </div>

      {/* Invoice list */}
      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-gray-900">Historique des factures</h3>
        </div>
        {factures.length === 0 ? (
          <p className="px-5 py-10 text-center text-muted-foreground text-sm">Aucune facture pour l'instant</p>
        ) : (
          <div className="divide-y divide-border">
            {factures.map((f: FactureRow) => (
              <div key={f.id} className="px-5 py-4 flex items-center gap-4">
                <div className={`shrink-0 ${f.statut === "payée" ? "text-green-500" : "text-amber-500"}`}>
                  {f.statut === "payée"
                    ? <CheckCircle className="w-5 h-5" />
                    : <AlertCircle className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{f.mois}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {f.lignes.reduce((s, l) => s + l.heures, 0)}h{f.statut === "payée" && " · payée"}
                  </p>
                </div>
                <div className="text-right shrink-0 hidden sm:block">
                  <p className="text-xs line-through text-slate-400">{(f.montant_brut * 2).toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €</p>
                  <p className={`text-sm font-bold ${f.statut === "payée" ? "text-slate-500" : "text-green-600"}`}>
                    {f.montant_brut.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €
                  </p>
                </div>
                <div className="shrink-0">
                  {f.statut === "en attente" ? (
                    <span className="text-xs bg-amber-50 text-amber-700 px-3 py-2 rounded-lg">En attente</span>
                  ) : (
                    <span className="text-xs bg-green-50 text-green-700 px-3 py-2 rounded-lg">Payée</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
