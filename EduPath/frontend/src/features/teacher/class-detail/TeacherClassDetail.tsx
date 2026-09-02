// src/features/teacher/class-detail/TeacherClassDetail.tsx

import { useState } from "react";
import {
  CheckCircle,
  Clock,
  Download,
  Lock,
  Play,
  Plus,
} from "lucide-react";

import { Card, ProgressBar, StatusPill } from "../../../components/ui";
import { VIOLET, ORANGE, CHARCOAL } from "../../../constants/colors";
import type { Screen } from "../../../types/screen";


export function TeacherClassDetail({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  const [activeTab, setActiveTab] = useState("alumnos");
  const [filter, setFilter] = useState("todos");
  const tabs = ["Alumnos","Actividades","Entregas","Progreso","Mensajes"];

  const students = [
    { name: "Sofía Ramírez",    init: "S", progress: 78, acts: "12/15", status: "ok",        risk: false },
    { name: "Tomás Acosta",     init: "T", progress: 46, acts: "7/15",  status: "revisar",   risk: true  },
    { name: "Martina Castillo", init: "M", progress: 92, acts: "14/15", status: "excelente", risk: false },
    { name: "Lucas Pérez",      init: "L", progress: 31, acts: "4/15",  status: "atrasado",  risk: true  },
    { name: "Valentina Morales",init: "V", progress: 67, acts: "10/15", status: "ok",        risk: false },
    { name: "Agustín López",    init: "A", progress: 55, acts: "8/15",  status: "pendiente", risk: false },
  ];

  const heatmap = [
    ["done","done","done","done","current","pending","pending"],
    ["done","done","pending","pending","locked","locked","locked"],
    ["done","done","done","done","done","done","pending"],
    ["done","pending","locked","locked","locked","locked","locked"],
    ["done","done","done","pending","pending","locked","locked"],
    ["done","done","pending","pending","locked","locked","locked"],
  ];
  const sNames = ["Sofía R.","Tomás A.","Martina C.","Lucas P.","Valentina M.","Agustín L."];
  const aNames = ["A1","A2","A3","A4","A5","A6","A7"];
  const hColor: Record<string, string> = { done: VIOLET, current: ORANGE, pending: "#FDE68A", locked: "#F3F4F6" };
  const hIcon: Record<string, React.ReactNode> = {
    done: <CheckCircle size={12} className="text-white" />,
    current: <Play size={12} className="text-white" />,
    pending: <Clock size={12} style={{ color: "#92400E" }} />,
    locked: <Lock size={12} style={{ color: "#D1D5DB" }} />,
  };

  return (
    <div className="space-y-5">
      <Card className="p-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: CHARCOAL }}>1º Año A — Matemática</h2>
          <p className="text-sm text-gray-400 mt-0.5">6 alumnos · 15 actividades · Prof. García</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"><Download size={15} /> Exportar</button>
          <button onClick={() => onNavigate("teacher-create-activity")} className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold" style={{ backgroundColor: VIOLET }}>
            <Plus size={15} /> Nueva actividad
          </button>
        </div>
      </Card>

      <div className="flex gap-1 bg-white rounded-xl p-1 border border-black/5 shadow-sm w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={activeTab === tab.toLowerCase() ? { backgroundColor: VIOLET, color: "white" } : { color: "#6B7280" }}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "alumnos" && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {["Todos","Atrasados","Pendientes","Completados"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f.toLowerCase())}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors border"
                style={filter === f.toLowerCase()
                  ? { backgroundColor: CHARCOAL, color: "white", borderColor: CHARCOAL }
                  : { backgroundColor: "white", color: "#374151", borderColor: "#E5E7EB" }
                }
              >
                {f}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {students.map((s, i) => (
              <Card key={i} className="p-5" style={s.risk ? { borderLeft: "4px solid #F87171" } : {}}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: `${VIOLET}15`, color: VIOLET }}>{s.init}</div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: CHARCOAL }}>{s.name}</p>
                      <p className="text-xs text-gray-400">{s.acts} actividades</p>
                    </div>
                  </div>
                  <StatusPill status={s.status} />
                </div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-500">Avance</span>
                  <span className="text-xs font-bold" style={{ color: VIOLET }}>{s.progress}%</span>
                </div>
                <ProgressBar value={s.progress} />
                <button onClick={() => onNavigate("teacher-correction")} className="mt-3 w-full py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50">
                  Ver entregas
                </button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === "progreso" && (
        <Card className="p-6 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-5" style={{ color: CHARCOAL }}>Mapa de progreso por actividad</h3>
          <div className="min-w-max">
            <div className="flex items-center gap-1 mb-2 ml-24">
              {aNames.map((a) => <div key={a} className="w-8 text-center text-xs font-semibold text-gray-500">{a}</div>)}
            </div>
            {heatmap.map((row, ri) => (
              <div key={ri} className="flex items-center gap-1 mb-1.5">
                <div className="w-24 text-xs text-gray-600 font-medium truncate">{sNames[ri]}</div>
                {row.map((cell, ci) => (
                  <div key={ci} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: hColor[cell] }}>
                    {hIcon[cell]}
                  </div>
                ))}
              </div>
            ))}
            <div className="flex gap-4 mt-5">
              {[{ color: VIOLET, label: "Completado" },{ color: ORANGE, label: "En progreso" },{ color: "#FDE68A", label: "Pendiente" },{ color: "#F3F4F6", label: "Bloqueado" }].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: l.color, border: l.color === "#F3F4F6" ? "1px solid #E5E7EB" : undefined }} />
                  <span className="text-xs text-gray-500">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {activeTab !== "alumnos" && activeTab !== "progreso" && (
        <Card className="p-16 text-center">
          <p className="text-gray-400 text-sm">Contenido de la pestaña "{tabs.find(t => t.toLowerCase() === activeTab)}" disponible.</p>
        </Card>
      )}
    </div>
  );
}
