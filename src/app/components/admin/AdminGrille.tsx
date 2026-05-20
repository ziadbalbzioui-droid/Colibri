import React, { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Save, RotateCcw, AlertTriangle } from "lucide-react";
import { supabase } from "../../../lib/supabase";

interface GrilleRow {
  id: string;
  tarif_palier: number;
  taux_brut_prof: number;
}

// brut_prof = tarif_palier × taux_brut_prof
// marge_colibri = tarif_palier × (2 − taux_brut_prof)
// (le "×2" reflète le modèle avantage fiscal : parent paie 2× le tarif déclaré)

interface EditableRow extends GrilleRow {
  dirty: boolean;
  isNew: boolean;
  _palier: string;
  _taux: string;   // taux_brut_prof en format décimal (ex: "1.2100")
  _brut: string;   // brut prof en €, pour 1h au tarif palier
}

function rowToEditable(r: GrilleRow): EditableRow {
  const palier = r.tarif_palier;
  const brut = palier * r.taux_brut_prof;
  return {
    ...r,
    dirty: false,
    isNew: false,
    _palier: String(palier),
    _taux: String(r.taux_brut_prof),
    _brut: brut.toFixed(2),
  };
}

type Field = "_palier" | "_taux" | "_brut";

export function AdminGrille() {
  const [rows, setRows] = useState<EditableRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("grille_commission")
      .select("id, tarif_palier, taux_brut_prof")
      .order("tarif_palier");
    if (error) { setError(error.message); setLoading(false); return; }
    setRows((data ?? []).map(rowToEditable));
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  function updateField(id: string, field: Field, value: string) {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const u = { ...r, [field]: value, dirty: true };
        const palier = parseFloat(field === "_palier" ? value : u._palier);

        if (field === "_taux") {
          const taux = parseFloat(value);
          if (!isNaN(taux) && !isNaN(palier)) {
            u._brut = (palier * taux).toFixed(2);
          }
        } else if (field === "_brut") {
          const brut = parseFloat(value);
          if (!isNaN(brut) && !isNaN(palier) && palier > 0) {
            u._taux = (brut / palier).toFixed(4);
          }
        } else if (field === "_palier") {
          const taux = parseFloat(u._taux);
          if (!isNaN(palier) && !isNaN(taux) && palier > 0) {
            u._brut = (palier * taux).toFixed(2);
          }
        }

        return u;
      })
    );
  }

  async function saveRow(id: string) {
    const row = rows.find((r) => r.id === id);
    if (!row) return;

    const tarif_palier = parseFloat(row._palier);
    const taux_brut_prof = parseFloat(row._taux);

    if (isNaN(tarif_palier) || isNaN(taux_brut_prof)) {
      setError("Valeurs invalides");
      return;
    }

    setSaving(id);
    setError(null);

    if (row.isNew) {
      const { data, error } = await supabase
        .from("grille_commission")
        .insert({ tarif_palier, taux_brut_prof })
        .select("id, tarif_palier, taux_brut_prof")
        .single();
      if (error) { setError(error.message); setSaving(null); return; }
      setRows((prev) => prev.map((r) => (r.id === id ? rowToEditable(data) : r)));
    } else {
      const { error } = await supabase
        .from("grille_commission")
        .update({ tarif_palier, taux_brut_prof })
        .eq("id", id);
      if (error) { setError(error.message); setSaving(null); return; }
      setRows((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, tarif_palier, taux_brut_prof, dirty: false } : r
        )
      );
    }
    setSaving(null);
  }

  async function deleteRow(id: string) {
    const row = rows.find((r) => r.id === id);
    if (!row) return;
    if (row.isNew) { setRows((prev) => prev.filter((r) => r.id !== id)); return; }
    setDeleting(id);
    const { error } = await supabase.from("grille_commission").delete().eq("id", id);
    if (error) { setError(error.message); setDeleting(null); return; }
    setRows((prev) => prev.filter((r) => r.id !== id));
    setDeleting(null);
  }

  function addRow() {
    const tempId = `new_${Date.now()}`;
    const defaultTaux = 1.2;
    const defaultPalier = 30;
    const newRow: EditableRow = {
      id: tempId,
      tarif_palier: defaultPalier,
      taux_brut_prof: defaultTaux,
      dirty: true,
      isNew: true,
      _palier: String(defaultPalier),
      _taux: String(defaultTaux),
      _brut: (defaultPalier * defaultTaux).toFixed(2),
    };
    setRows((prev) => [...prev, newRow]);
  }

  const sortedRows = [...rows].sort((a, b) => parseFloat(a._palier || "0") - parseFloat(b._palier || "0"));

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Grille de commission</h1>
          <p className="text-sm text-slate-500 mt-1">Taux brut prof par palier tarifaire</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => load()} className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors" title="Recharger">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button onClick={addRow} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-primary transition-colors">
            <Plus className="w-4 h-4" />
            Nouveau palier
          </button>
        </div>
      </div>

      {/* Explication du modèle brut */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-xs text-blue-800 space-y-2">
        <p className="font-semibold text-sm">Modèle brut</p>
        <div className="font-mono bg-blue-100 px-3 py-2 rounded-lg text-blue-900 text-xs leading-relaxed">
          <p>brut_prof = tarif_palier × taux_brut_prof</p>
          <p>marge_colibri = tarif_palier × (2 − taux_brut_prof)</p>
        </div>
        <p className="text-blue-700 leading-relaxed">
          Le prof reçoit exactement <strong>tarif_palier × taux_brut_prof</strong> en brut. C'est le montant viré : le prof gère ensuite ses propres cotisations et impôts.
          La marge Colibri est calculée sur la base du double du tarif déclaré (modèle avantage fiscal).
        </p>
        <div className="border-t border-blue-200 pt-2 text-blue-700">
          Modifier le palier ou le taux recalcule automatiquement le brut, et vice-versa.
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3.5 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-800 leading-relaxed space-y-1">
          <p className="font-bold text-amber-900 text-[11px] uppercase tracking-wide mb-1.5">Conséquences d'une modification de grille</p>
          <p><span className="font-semibold">Pas de rétroactivité</span> — modifier ou supprimer un palier n'affecte PAS les cours déjà déclarés. Le taux_brut_prof est figé sur chaque cours au moment de sa déclaration par le prof.</p>
          <p>Les changements de grille ne s'appliquent qu'aux <span className="font-semibold">cours déclarés après</span> la modification.</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-2 text-sm text-red-800">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 text-sm">Chargement…</div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden" style={{ boxShadow: "0 1px 3px rgba(15,23,42,.06)" }}>
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800 text-sm">Paliers — simulation pour 1 heure</h2>
              <p className="text-xs text-slate-400 mt-0.5">Palier, taux et brut prof sont interconnectés</p>
            </div>

            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Palier (€/h)</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Taux brut prof</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-blue-500 uppercase tracking-wide">Brut prof (€/h)</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-amber-600 uppercase tracking-wide">Marge Colibri</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedRows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-slate-400">
                      Aucun palier. Cliquez sur « Nouveau palier » pour commencer.
                    </td>
                  </tr>
                )}
                {sortedRows.map((row) => {
                  const isSaving = saving === row.id;
                  const isDeleting = deleting === row.id;

                  const palier = parseFloat(row._palier);
                  const taux = parseFloat(row._taux);
                  const brutProf = !isNaN(palier) && !isNaN(taux) ? palier * taux : null;
                  const margeColibri = !isNaN(palier) && !isNaN(taux) ? palier * (2 - taux) : null;
                  const margePercent = margeColibri != null && palier > 0 ? ((margeColibri / (palier * 2)) * 100).toFixed(1) : null;

                  return (
                    <tr key={row.id} className={row.dirty ? "bg-amber-50/50" : "hover:bg-slate-50/60 transition-colors"}>

                      {/* Palier */}
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-1">
                          <input
                            type="number" min="0" step="1"
                            value={row._palier}
                            onChange={(e) => updateField(row.id, "_palier", e.target.value)}
                            className="w-20 px-2 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 font-semibold text-slate-900"
                            placeholder="30"
                          />
                          <span className="text-slate-400 text-xs">€/h</span>
                        </div>
                      </td>

                      {/* Taux brut prof */}
                      <td className="px-4 py-2.5">
                        <input
                          type="number" min="0" step="0.0001"
                          value={row._taux}
                          onChange={(e) => updateField(row.id, "_taux", e.target.value)}
                          className="w-24 px-2 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 font-mono text-slate-700"
                          placeholder="1.2100"
                        />
                      </td>

                      {/* Brut prof — colonne mise en avant */}
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-1">
                          <input
                            type="number" min="0" step="0.01"
                            value={row._brut}
                            onChange={(e) => updateField(row.id, "_brut", e.target.value)}
                            className="w-24 px-2 py-1.5 text-sm border border-blue-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 font-semibold text-slate-900 bg-blue-50/50"
                            placeholder="36.30"
                          />
                          <span className="text-slate-400 text-xs">€</span>
                        </div>
                      </td>

                      {/* Marge Colibri */}
                      <td className="px-4 py-2.5">
                        {margeColibri != null && palier > 0 ? (
                          <span>
                            <span className="text-amber-700 font-semibold">{margeColibri.toFixed(2)} €</span>
                            {margePercent && <span className="text-slate-400 text-xs ml-1">({margePercent} % du CA)</span>}
                          </span>
                        ) : "—"}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          {row.dirty && (
                            <button
                              onClick={() => saveRow(row.id)}
                              disabled={isSaving || isDeleting}
                              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50 transition-colors"
                            >
                              {isSaving
                                ? <span className="animate-spin inline-block w-3 h-3 border border-white/50 border-t-white rounded-full" />
                                : <Save className="w-3 h-3" />}
                              {isSaving ? "…" : "Sauver"}
                            </button>
                          )}
                          <button
                            onClick={() => deleteRow(row.id)}
                            disabled={isSaving || isDeleting}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors"
                          >
                            {isDeleting
                              ? <span className="animate-spin inline-block w-3.5 h-3.5 border border-slate-300 border-t-slate-600 rounded-full" />
                              : <Trash2 className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-800 space-y-1">
              <p className="font-semibold">Impact immédiat sur les nouveaux cours</p>
              <p>
                Les taux enregistrés s'appliquent aux <strong>nouveaux cours uniquement</strong>.
                Les cours existants conservent leur <code className="bg-amber-100 px-1 rounded">taux_brut_prof</code> figé au moment de leur création.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
