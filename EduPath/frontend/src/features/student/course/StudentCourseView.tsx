// src/features/student/course/StudentCourseView.tsx

import {
  Clock,
  Megaphone,
} from "lucide-react";

import { Card, ProgressBar } from "../../../components/ui";
import { VIOLET, ORANGE, CHARCOAL } from "../../../constants/colors";
import type { Screen } from "../../../types/screen";


export function StudentCourseView({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  const units = [
    { id: 1, name: "Números enteros",  activities: 5, completed: 4, progress: 80 },
    { id: 2, name: "Fracciones",       activities: 6, completed: 3, progress: 50 },
    { id: 3, name: "Proporcionalidad", activities: 4, completed: 0, progress: 0  },
  ];
  const deadlines = [
    { task: "Ejercicio 4 — Enteros",  due: "Vie 24 mayo", urgent: true  },
    { task: "Práctica Fracciones",    due: "Lun 27 mayo", urgent: false },
    { task: "Autoevaluación U2",      due: "Mié 29 mayo", urgent: false },
  ];

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2 space-y-5">
        <div className="rounded-2xl p-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${CHARCOAL}, #1F2937)` }}>
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl" style={{ backgroundColor: `${VIOLET}35`, transform: "translate(33%,-33%)" }} />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ backgroundColor: `${VIOLET}30`, color: "#A78BFA" }}>1º Año A</span>
              <span className="text-gray-500 text-xs">·</span>
              <span className="text-gray-400 text-xs">Prof. García</span>
            </div>
            <h2 className="text-white text-xl font-bold mb-1">Matemática</h2>
            <p className="text-gray-400 text-sm mb-5">3 unidades · 15 actividades en total</p>
            <div className="flex items-center gap-6">
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                  <span>Avance general</span>
                  <span className="font-bold" style={{ color: "#A78BFA" }}>78%</span>
                </div>
                <div className="w-48 h-2 bg-white/10 rounded-full">
                  <div className="h-2 rounded-full" style={{ width: "78%", backgroundColor: "#A78BFA" }} />
                </div>
              </div>
              <div className="text-right">
                <p className="text-white text-lg font-bold">12 / 15</p>
                <p className="text-gray-400 text-xs">actividades</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {units.map((unit) => (
            <Card key={unit.id} className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
                    style={{
                      backgroundColor: unit.progress === 100 ? "#D1FAE5" : unit.progress > 0 ? `${VIOLET}15` : "#F3F4F6",
                      color: unit.progress === 100 ? "#059669" : unit.progress > 0 ? VIOLET : "#6B7280",
                    }}
                  >
                    {unit.id}
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: CHARCOAL }}>Unidad {unit.id}: {unit.name}</p>
                    <p className="text-xs text-gray-400">{unit.completed} / {unit.activities} actividades completadas</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold" style={{ color: VIOLET }}>{unit.progress}%</span>
                  <button
                    onClick={() => unit.progress > 0 && onNavigate("student-activity")}
                    disabled={unit.progress === 0}
                    className="px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                    style={unit.progress === 0
                      ? { backgroundColor: "#F3F4F6", color: "#9CA3AF" }
                      : { backgroundColor: VIOLET, color: "white" }
                    }
                  >
                    {unit.progress === 0 ? "Bloqueada" : "Continuar unidad"}
                  </button>
                </div>
              </div>
              <ProgressBar value={unit.progress} />
              <div className="flex gap-1.5 mt-3">
                {Array.from({ length: unit.activities }).map((_, i) => (
                  <div key={i} className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: i < unit.completed ? VIOLET : "#F3F4F6" }} />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <Card className="p-5">
          <h3 className="font-semibold text-sm mb-4 flex items-center gap-2" style={{ color: CHARCOAL }}>
            <Clock size={14} style={{ color: ORANGE }} /> Próximos vencimientos
          </h3>
          <div className="space-y-2.5">
            {deadlines.map((d, i) => (
              <div key={i} className={`p-3 rounded-xl ${d.urgent ? "bg-red-50 border border-red-100" : "bg-gray-50"}`}>
                <p className="text-xs font-semibold" style={{ color: CHARCOAL }}>{d.task}</p>
                <p className={`text-xs mt-0.5 ${d.urgent ? "text-red-600 font-medium" : "text-gray-400"}`}>{d.urgent ? "⚠ " : ""}{d.due}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold text-sm mb-4 flex items-center gap-2" style={{ color: CHARCOAL }}>
            <Megaphone size={14} style={{ color: VIOLET }} /> Anuncio del docente
          </h3>
          <div className="rounded-xl p-3.5 border" style={{ backgroundColor: `${VIOLET}06`, borderColor: `${VIOLET}20` }}>
            <p className="text-xs font-semibold mb-1" style={{ color: VIOLET }}>Prof. García</p>
            <p className="text-xs text-gray-600 leading-relaxed">"Esta semana revisamos fracciones. No olviden traer sus ejercicios resueltos para el martes. ¡Buen trabajo!"</p>
            <p className="text-[10px] text-gray-400 mt-2">Hoy, 09:15</p>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold text-sm mb-4" style={{ color: CHARCOAL }}>Tu desempeño</h3>
          <div className="space-y-3">
            {[
              { label: "Nota promedio",     val: "8.4",      color: VIOLET     },
              { label: "Entregas a tiempo", val: "92%",      color: "#059669"  },
              { label: "Racha actual",      val: "🔥 5 días", color: ORANGE    },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{s.label}</span>
                <span className="text-sm font-bold" style={{ color: s.color }}>{s.val}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
