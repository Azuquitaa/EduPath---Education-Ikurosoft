// src/mobile-preview/MobileDashboard.tsx

import { BookOpen, Play } from "lucide-react";
import { VIOLET, ORANGE, CHARCOAL } from "../constants/colors";

export function MobileDashboard() {
  return (
    <div className="p-3 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <p className="text-[10px] text-gray-400">Hola 👋</p>
          <p className="text-sm font-bold" style={{ color: CHARCOAL }}>Sofía Ramírez</p>
        </div>
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${VIOLET}, #A78BFA)` }}>S</div>
      </div>

      {/* Continue card */}
      <div className="rounded-2xl p-4 text-white" style={{ background: `linear-gradient(135deg, ${VIOLET}, #5B21B6)` }}>
        <p className="text-[10px] mb-0.5" style={{ color: "#DDD6FE" }}>Continuar donde dejé</p>
        <p className="text-sm font-bold mb-1">Actividad 3: Problema de desafío</p>
        <p className="text-[10px] mb-3" style={{ color: "#C4B5FD" }}>Matemática · Unidad 1</p>
        <div className="w-full bg-white/20 rounded-full h-1 mb-3">
          <div className="h-1 rounded-full bg-white" style={{ width: "40%" }} />
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-[11px] font-semibold" style={{ backgroundColor: ORANGE }}>
          <Play size={11} /> Continuar
        </button>
      </div>

      {/* Course cards */}
      <div>
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Mis cursos</p>
        <div className="space-y-2">
          {[
            { name: "Matemática", p: 78, color: VIOLET  },
            { name: "Lengua",     p: 52, color: ORANGE  },
            { name: "Tecnología", p: 64, color: "#0EA5E9"},
          ].map((c) => (
            <div key={c.name} className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm border border-black/5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${c.color}18` }}>
                <BookOpen size={13} style={{ color: c.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold" style={{ color: CHARCOAL }}>{c.name}</p>
                <div className="mt-1 w-full bg-gray-100 rounded-full h-1">
                  <div className="h-1 rounded-full" style={{ width: `${c.p}%`, backgroundColor: c.color }} />
                </div>
              </div>
              <span className="text-[10px] font-bold" style={{ color: c.color }}>{c.p}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pending */}
      <div className="bg-white rounded-xl p-3 shadow-sm border border-black/5">
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Tareas pendientes</p>
        <div className="space-y-2">
          {["Enviar ejercicio 4","Leer consigna final","Revisar feedback"].map((t, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: i === 0 ? "#EF4444" : VIOLET }} />
              <p className="text-[11px] text-gray-600">{t}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}