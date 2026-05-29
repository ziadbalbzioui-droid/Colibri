import { AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../lib/auth";

export function IbanBanner() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  if (profile?.role !== "prof") return null;
  if (profile?.iban != null && profile.iban !== "") return null;

  return (
    <div className="bg-red-50 border-b border-red-200 px-4 py-2.5">
      <div className="max-w-6xl mx-auto flex items-center gap-3">
        <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
        <p className="text-sm text-red-800 flex-1">
          <span className="font-semibold">IBAN manquant.</span>{" "}
          Ajoutez votre IBAN pour recevoir vos paiements.
        </p>
        <button
          onClick={() => navigate("/app/profil")}
          className="shrink-0 px-3 py-1 text-xs font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Renseigner →
        </button>
      </div>
    </div>
  );
}
