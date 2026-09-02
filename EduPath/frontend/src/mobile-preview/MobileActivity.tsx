// src/mobile-preview/MobileActivity.tsx

import {
  CheckCircle,
  ChevronRight,
  FileText,
  Lock,
  Play,
  Send,
} from "lucide-react";

import { VIOLET, ORANGE, CHARCOAL } from "../constants/colors";

export function MobileActivity() {
  return (
    <div className="p-3 space-y-3">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-[9px] text-gray-400 pt-1">
        <span style={{ color: VIOLET }}>Matemática</span>
        <ChevronRight size={9} />
        <span>Unidad 1</span>
        <ChevronRight size={9} />
        <span className="font-medium" style={{ color: CHARCOAL }}>Actividad 3</span>
      </div>

      {/* Status */}
      <div className="bg-white rounded-xl p-3.5 shadow-sm border border-black/5">
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{ backgroundColor: `${ORANGE}12`, color: ORANGE, borderColor: `${ORANGE}30` }}>En progreso</span>
        <p className="text-sm font-bold mt-1.5" style={{ color: CHARCOAL }}>Actividad 3: Problema de desafío</p>
        <p className="text-[10px] text-red-500 font-medium mt-0.5">Vence hoy, 23:59</p>
      </div>

      {/* Consigna */}
      <div className="bg-white rounded-xl p-3.5 shadow-sm border border-black/5">
        <p className="text-[10px] font-semibold mb-1.5 flex items-center gap-1" style={{ color: VIOLET }}>
          <FileText size={10} /> Consigna
        </p>
        <p className="text-[11px] text-gray-600 leading-relaxed">
          En una granja hay pollos y vacas. Si hay <strong>20 cabezas</strong> y <strong>56 patas</strong>, ¿cuántos pollos y vacas hay?
        </p>
      </div>

      {/* Ruta */}
      <div className="bg-white rounded-xl p-3.5 shadow-sm border border-black/5">
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Ruta</p>
        <div className="space-y-2">
          {[
            { l: "Leer explicación",    s: "done"    },
            { l: "Práctica rápida",     s: "done"    },
            { l: "Problema de desafío", s: "current" },
            { l: "Autoevaluación",      s: "locked"  },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: step.s === "done" ? VIOLET : step.s === "current" ? ORANGE : "#F3F4F6" }}
              >
                {step.s === "done" && <CheckCircle size={11} className="text-white" />}
                {step.s === "current" && <Play size={9} className="text-white" />}
                {step.s === "locked" && <Lock size={9} style={{ color: "#9CA3AF" }} />}
              </div>
              <p className="text-[11px] font-medium" style={{ color: step.s === "done" ? VIOLET : step.s === "current" ? ORANGE : "#9CA3AF" }}>
                {step.l}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Answer */}
      <div className="bg-white rounded-xl p-3.5 shadow-sm border border-black/5">
        <p className="text-[10px] font-semibold text-gray-700 mb-2">Tu respuesta</p>
        <div className="w-full h-20 rounded-lg border border-gray-200 bg-gray-50" />
        <button className="mt-3 w-full py-2 rounded-xl text-white text-[11px] font-semibold flex items-center justify-center gap-1.5" style={{ backgroundColor: VIOLET }}>
          <Send size={11} /> Enviar respuesta
        </button>
      </div>
    </div>
  );
}