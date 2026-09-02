// src/features/student/calendar/StudentCalendar.tsx

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";

import { Card } from "../../../components/ui";
import { VIOLET, ORANGE, CHARCOAL } from "../../../constants/colors";

export function StudentProfile() {
  const stats = [
    { label: "Promedio",    val: "8.4",  Icon: Star,   color: VIOLET          },
    { label: "Actividades", val: "12/15",Icon: CheckCircle, color: "#059669" },
    { label: "Racha",       val: "5 días",Icon: Flame,  color: ORANGE         },
    { label: "Posición",    val: "#3",   Icon: Trophy, color: "#EAB308"       },
  ];

  const badges = [
    { Icon: Clock,        label: "Entregador Puntual",  desc: "5 entregas a tiempo seguidas", earned: true  },
    { Icon: Flame,        label: "Racha de Fuego",      desc: "5 días consecutivos activa",   earned: true  },
    { Icon: Star,         label: "Nota Perfecta",       desc: "10/10 en una actividad",       earned: true  },
    { Icon: Users,        label: "Trabajo en Equipo",   desc: "Primera sesión grupal",        earned: true  },
    { Icon: BookMarked,   label: "Lector Ávido",        desc: "10 lecturas completadas",      earned: false },
    { Icon: Target,       label: "Desafío Superado",    desc: "Completó actividad de desafío",earned: false },
  ];

  const recentActivity = [
    { text: "Entregaste Actividad 3: Problema de desafío",  time: "Hoy, 11:34",    icon: Send,        color: VIOLET   },
    { text: "Recibiste feedback de Prof. García en Act. 2", time: "Ayer, 16:20",   icon: MessageSquare,color: "#0284C7"},
    { text: "Completaste Práctica rápida (Unidad 1)",       time: "Ayer, 10:05",   icon: CheckCircle, color: "#059669"},
    { text: "Aprobaste Actividad 1 con 9/10",               time: "Hace 3 días",   icon: Award,       color: ORANGE   },
  ];

  const courses = [
    { name: "Matemática", progress: 78, color: VIOLET   },
    { name: "Lengua",     progress: 52, color: ORANGE   },
    { name: "Tecnología", progress: 64, color: "#0EA5E9"},
  ];

  return (
    <div className="space-y-6">
      {/* Profile header */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                style={{ background: `linear-gradient(135deg, ${VIOLET}, #A78BFA)` }}
              >
                S
              </div>
              <div
                className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center"
                style={{ backgroundColor: "#10B981" }}
              >
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold" style={{ color: CHARCOAL }}>Sofía Ramírez</h2>
              <p className="text-sm text-gray-400 mt-0.5">Alumna · 1º Año A</p>
              <p className="text-xs text-gray-400 mt-0.5">Escuela Secundaria N° 14 · 2025</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${VIOLET}15`, color: VIOLET }}>Alumna activa</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${ORANGE}15`, color: ORANGE }}>🔥 Racha de 5 días</span>
              </div>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
            <Edit2 size={15} /> Editar perfil
          </button>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5 text-center">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${s.color}15` }}>
              <s.Icon size={20} style={{ color: s.color }} />
            </div>
            <p className="text-xl font-bold mb-0.5" style={{ color: s.color }}>{s.val}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Badges */}
        <Card className="col-span-2 p-6">
          <h3 className="font-semibold text-sm mb-5 flex items-center gap-2" style={{ color: CHARCOAL }}>
            <Award size={16} style={{ color: ORANGE }} /> Logros
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {badges.map((b, i) => (
              <div
                key={i}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl text-center transition-all ${b.earned ? "" : "opacity-40"}`}
                style={{ backgroundColor: b.earned ? `${VIOLET}06` : "#F9FAFB", border: `1px solid ${b.earned ? `${VIOLET}20` : "#E5E7EB"}` }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: b.earned ? `${VIOLET}15` : "#F3F4F6" }}>
                  <b.Icon size={19} style={{ color: b.earned ? VIOLET : "#9CA3AF" }} />
                </div>
                <div>
                  <p className="text-xs font-semibold" style={{ color: b.earned ? CHARCOAL : "#9CA3AF" }}>{b.label}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{b.desc}</p>
                </div>
                {!b.earned && <span className="text-[9px] text-gray-400 font-medium">🔒 Bloqueado</span>}
              </div>
            ))}
          </div>
        </Card>

        {/* Right column */}
        <div className="space-y-4">
          {/* Course progress */}
          <Card className="p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color: CHARCOAL }}>Progreso por curso</h3>
            <div className="space-y-3.5">
              {courses.map((c) => (
                <div key={c.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-gray-600">{c.name}</span>
                    <span className="text-xs font-bold" style={{ color: c.color }}>{c.progress}%</span>
                  </div>
                  <ProgressBar value={c.progress} color={c.color} />
                </div>
              ))}
            </div>
          </Card>

          {/* Recent activity */}
          <Card className="p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color: CHARCOAL }}>Actividad reciente</h3>
            <div className="space-y-3">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: `${a.color}15` }}>
                    <a.icon size={12} style={{ color: a.color }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-700 leading-relaxed">{a.text}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}