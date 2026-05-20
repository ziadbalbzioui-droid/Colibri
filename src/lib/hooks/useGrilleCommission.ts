import { useState, useEffect } from "react";
import { supabase } from "../supabase";

export interface GrilleRow {
  tarif_palier: number;
  taux_brut_prof: number;
}

let _cache: GrilleRow[] | null = null;

export function getTauxBrutProf(grille: GrilleRow[], tarif_heure: number): number {
  const sorted = [...grille].sort((a, b) => b.tarif_palier - a.tarif_palier);
  const match = sorted.find((g) => g.tarif_palier <= tarif_heure);
  return match?.taux_brut_prof ?? 1.0;
}

export function useGrilleCommission() {
  const [grille, setGrille] = useState<GrilleRow[]>(_cache ?? []);
  const [loading, setLoading] = useState(_cache === null);

  useEffect(() => {
    if (_cache !== null) return;
    supabase
      .from("grille_commission")
      .select("tarif_palier, taux_brut_prof")
      .order("tarif_palier")
      .then(({ data }) => {
        _cache = data ?? [];
        setGrille(_cache);
        setLoading(false);
      });
  }, []);

  return { grille, loading };
}
