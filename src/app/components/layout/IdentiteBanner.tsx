import { ShieldAlert, ShieldX, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../lib/auth";

export function IdentiteBanner() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [dismissed, setDismissed] = useState(false);

  if (profile?.role !== "prof") return null;
  if (dismissed) return null;

  const statut = profile.identite_statut ?? "non_soumis";

  if (statut === "non_soumis") {
    return (
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
          <p className="text-sm text-amber-800 flex-1">
            <span className="font-semibold">Identité non vérifiée.</span>{" "}
            Déposez votre pièce d'identité pour débloquer les paiements.
          </p>
          <button
            onClick={() => navigate("/app/profil/carte-identite")}
            className="shrink-0 px-3 py-1 text-xs font-semibold bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            Vérifier mon identité
          </button>
          <button
            onClick={() => setDismissed(true)}
            className="shrink-0 p-1 rounded-lg hover:bg-amber-100 transition-colors"
            title="Ignorer"
          >
            <X className="w-3.5 h-3.5 text-amber-500" />
          </button>
        </div>
      </div>
    );
  }

  if (statut === "rejete") {
    return (
      <div className="bg-red-50 border-b border-red-200 px-4 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <ShieldX className="w-4 h-4 text-red-600 shrink-0" />
          <p className="text-sm text-red-800 flex-1">
            <span className="font-semibold">Document rejeté.</span>{" "}
            Votre pièce d'identité n'a pas été acceptée. Déposez un nouveau document.
          </p>
          <button
            onClick={() => navigate("/app/profil/carte-identite")}
            className="shrink-0 px-3 py-1 text-xs font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Redéposer
          </button>
          <button
            onClick={() => setDismissed(true)}
            className="shrink-0 p-1 rounded-lg hover:bg-red-100 transition-colors"
            title="Ignorer"
          >
            <X className="w-3.5 h-3.5 text-red-500" />
          </button>
        </div>
      </div>
    );
  }

  return null;
}
