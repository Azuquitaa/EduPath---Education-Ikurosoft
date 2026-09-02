// src/features/student/dashboard/StudentDashboard.tsx

import {
  BookOpen,
  CheckCircle,
  Lock,
  Play,
} from "lucide-react";

import { Card } from "../../../components/ui";
import { VIOLET, ORANGE, CHARCOAL } from "../../../constants/colors";
import type { Screen } from "../../../types/screen";


export function StudentDashboard({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  const courses = [
    { name: "Matemática", teacher: "Prof. García", progress: 78, color: VIOLET   },
    { name: "Lengua",     teacher: "Prof. Méndez", progress: 52, color: ORANGE   },
    { name: "Tecnología", teacher: "Prof. Torres", progress: 64, color: "#0EA5E9"},
  ];
  const pending = [
    { task: "Enviar ejercicio 4",  course: "Matemática", due: "Hoy",    urgent: true  },
    { task: "Leer consigna final", course: "Lengua",     due: "Mañana", urgent: false },
    { task: "Revisar feedback",    course: "Tecnología", due: "Ayer",   urgent: true  },
  ];
  const pathSteps = [
    { label: "Leer explicación",    status: "done"    },
    { label: "Práctica rápida",     status: "done"    },
    { label: "Problema de desafío", status: "current" },
    { label: "Autoevaluación",      status: "locked"  },
    { label: "Cierre",              status: "locked"  },
  ];
  const messages = [
    { from: "Prof. García", text: "Revisen el ejercicio 3 antes del viernes.", time: "10:30" },
    { from: "Prof. Méndez", text: "Muy buen trabajo en la última entrega.",    time: "Ayer"  },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-5">
        {/* Continue card */}
        <div className="col-span-2 rounded-2xl p-6 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${VIOLET}, #5B21B6)` }}>
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full" style={{ transform: "translate(30%,-30%)" }} />
          <div className="absolute bottom-0 left-24 w-24 h-24 bg-white/5 rounded-full" style={{ transform: "translateY(40%)" }} />
          <div className="relative">
            <p className="text-sm font-medium mb-1" style={{ color: "#DDD6FE" }}>Hola, Sofía 👋</p>
            <h2 className="text-white text-xl font-bold mb-0.5">Continuar donde dejé</h2>
            <p className="text-sm mb-5" style={{ color: "#C4B5FD" }}>Unidad 1 · Actividad 3 de 5</p>
            <div className="bg-white/10 rounded-xl p-4 mb-5 backdrop-blur-sm">
              <p className="text-white font-semibold text-sm mb-0.5">Actividad 3: Problema de desafío</p>
              <p className="text-xs mb-3" style={{ color: "#C4B5FD" }}>Matemática · Prof. García</p>
              <div className="flex justify-between text-xs mb-1.5" style={{ color: "#C4B5FD" }}>
                <span>Progreso de la unidad</span><span>2 / 5 completadas</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/20">
                <div className="h-1.5 rounded-full bg-white" style={{ width: "40%" }} />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onNavigate("student-activity")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold"
                style={{ backgroundColor: ORANGE }}
              >
                <Play size={15} /> Continuar
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white/80 text-sm font-medium hover:text-white hover:bg-white/10 transition-colors">
                Ver unidad
              </button>
            </div>
          </div>
        </div>

        {/* Pending */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm" style={{ color: CHARCOAL }}>Tareas pendientes</h3>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${ORANGE}18`, color: ORANGE }}>3</span>
          </div>
          <div className="space-y-2.5">
            {pending.map((p, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${p.urgent ? "bg-red-400" : "bg-violet-400"}`} />
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: CHARCOAL }}>{p.task}</p>
                  <p className="text-xs text-gray-400">{p.course} · <span className={p.urgent ? "text-red-500 font-medium" : ""}>{p.due}</span></p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold" style={{ color: CHARCOAL }}>Mis cursos</h3>
            <button onClick={() => onNavigate("student-course")} className="text-sm font-medium hover:underline" style={{ color: VIOLET }}>Ver todos</button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {courses.map((c) => (
              <Card key={c.name} className="p-4" onClick={() => onNavigate("student-course")}>
                <div className="w-9 h-9 rounded-xl mb-3 flex items-center justify-center" style={{ backgroundColor: `${c.color}18` }}>
                  <BookOpen size={17} style={{ color: c.color }} />
                </div>
                <p className="font-semibold text-sm mb-0.5" style={{ color: CHARCOAL }}>{c.name}</p>
                <p className="text-xs text-gray-400 mb-3">{c.teacher}</p>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-500">Avance</span>
                  <span className="text-xs font-bold" style={{ color: c.color }}>{c.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full" style={{ width: `${c.progress}%`, backgroundColor: c.color }} />
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {/* Learning path */}
          <Card className="p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color: CHARCOAL }}>Ruta de aprendizaje</h3>
            <div className="relative">
              <div className="absolute left-3 top-4 bottom-4 w-0.5 bg-gray-100" />
              <div className="space-y-4">
                {pathSteps.map((step, i) => (
                  <div key={i} className="flex items-center gap-3 relative">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 relative z-10"
                      style={{
                        backgroundColor: step.status === "done" ? VIOLET : step.status === "current" ? ORANGE : "#F3F4F6",
                        color: step.status === "locked" ? "#9CA3AF" : "white",
                        boxShadow: step.status === "current" ? `0 0 0 4px ${ORANGE}25` : undefined,
                      }}
                    >
                      {step.status === "done" && <CheckCircle size={13} />}
                      {step.status === "current" && <Play size={11} />}
                      {step.status === "locked" && <Lock size={11} />}
                    </div>
                    <span className="text-xs font-medium" style={{ color: step.status === "done" ? VIOLET : step.status === "current" ? ORANGE : "#9CA3AF" }}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Messages */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm" style={{ color: CHARCOAL }}>Mensajes</h3>
              <button onClick={() => onNavigate("student-messages")} className="text-xs hover:underline" style={{ color: VIOLET }}>Ver todos</button>
            </div>
            <div className="space-y-2">
              {messages.map((m, i) => (
                <button key={i} onClick={() => onNavigate("student-messages")} className="w-full flex gap-2.5 p-2.5 rounded-xl hover:bg-gray-50 transition-colors text-left">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ backgroundColor: `${VIOLET}18`, color: VIOLET }}>
                    {m.from[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold" style={{ color: CHARCOAL }}>{m.from}</p>
                      <p className="text-[10px] text-gray-400">{m.time}</p>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{m.text}</p>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
