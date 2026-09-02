// src/mobile-preview/MobilePreviewModal.tsx

import { Smartphone, X } from "lucide-react";

import { PhoneFrame } from "./PhoneFrame";
import { MobileDashboard } from "./MobileDashboard";
import { MobileActivity } from "./MobileActivity";
import { VIOLET } from "../constants/colors";

type MobilePreviewModalProps = {
  onClose: () => void;
};

export function MobilePreviewModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}>
      <div className="flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${VIOLET}30` }}>
            <Smartphone size={16} style={{ color: "#A78BFA" }} />
          </div>
          <div>
            <p className="text-white font-bold">Previsualización mobile</p>
            <p className="text-gray-400 text-xs">Así se ve EduPath en dispositivos móviles</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center gap-16 px-8 pb-8 overflow-auto">
        <PhoneFrame label="Dashboard alumno">
          <MobileDashboard />
        </PhoneFrame>
        <PhoneFrame label="Vista de actividad">
          <MobileActivity />
        </PhoneFrame>
      </div>

      {/* Bottom note */}
      <div className="text-center pb-6">
        <p className="text-gray-500 text-xs">
          Diseñado para pantallas de 375 px · botones grandes · contenido apilado
        </p>
      </div>
    </div>
  );
}
