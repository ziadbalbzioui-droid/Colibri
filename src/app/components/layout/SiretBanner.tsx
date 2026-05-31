import { AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../lib/auth";

export function SiretBanner() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  if (profile?.role !== "prof" || profile?.siret) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">
      <div className="max-w-6xl mx-auto flex items-center gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
        <p className="text-sm text-amber-800 flex-1">
          <span className="font-semibold">SIRET manquant.</span>{" "}
          Renseignez votre numéro SIRET pour ajouter des élèves et gérer vos cours.
        </p>
        <button
          onClick={() => navigate("/app/profil")}
          className="shrink-0 px-3 py-1 text-xs font-semibold bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
        >
          Renseigner →
        </button>
      </div>
    </div>
  );
}
