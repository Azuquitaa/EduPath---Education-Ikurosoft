// src/features/student/calendar/StudentCalendar.tsx

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";

import { Card } from "../../../components/ui";
import { VIOLET, ORANGE, CHARCOAL } from "../../../constants/colors";
const CALENDAR_EVENTS: Record<number, Array<{ label: string; type: "done" | "urgent" | "upcoming" | "info" }>> = {
  14: [{ label: "Entrega Unidad 1",       type: "done"     }],
  16: [{ label: "Feedback Matemática",    type: "done"     }],
  19: [{ label: "Práctica Lengua",        type: "upcoming" }],
  22: [{ label: "Quiz Tecnología",        type: "info"     }],
  24: [{ label: "⚠ Ejercicio 4",          type: "urgent"   }],
  27: [{ label: "Práctica Fracciones",    type: "upcoming" }],
  29: [{ label: "Autoevaluación U2",      type: "info"     }],
  30: [{ label: "Cierre Unidad 1",        type: "done"     }],
};
const eventColor = { done: VIOLET, urgent: "#EF4444", upcoming: ORANGE, info: "#0284C7" };
const eventBg    = { done: `${VIOLET}18`, urgent: "#FEE2E2", upcoming: `${ORANGE}18`, info: "#E0F2FE" };

export function StudentCalendar() {
  const [currentMonth, setCurrentMonth] = useState({ year: 2025, month: 4 }); // May 2025 (0-indexed)
    const [selectedDay, setSelectedDay] = useState<number | null>(22);
    const TODAY = 22;
  
    const monthNames = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
    const dayLabels = ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];
  
    // First day of month (0=Sun…6=Sat) → convert to Mon-based (0=Mon…6=Sun)
    const firstDow = new Date(currentMonth.year, currentMonth.month, 1).getDay();
    const startOffset = (firstDow === 0 ? 6 : firstDow - 1);
    const daysInMonth = new Date(currentMonth.year, currentMonth.month + 1, 0).getDate();
  
    const cells: Array<number | null> = [
      ...Array(startOffset).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
    while (cells.length % 7 !== 0) cells.push(null);
  
    const upcomingEvents = Object.entries(CALENDAR_EVENTS)
      .filter(([d]) => Number(d) >= TODAY)
      .sort(([a], [b]) => Number(a) - Number(b))
      .slice(0, 5);
  
    const selectedEvents = selectedDay ? CALENDAR_EVENTS[selectedDay] : [];
  
    return (
      <div className="grid grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="col-span-2 space-y-4">
          <Card className="p-6">
            {/* Month nav */}
            <div className="flex items-center justify-between mb-5">
              <button
                onClick={() => setCurrentMonth((m) => {
                  const d = new Date(m.year, m.month - 1, 1);
                  return { year: d.getFullYear(), month: d.getMonth() };
                })}
                className="w-8 h-8 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={17} className="text-gray-500" />
              </button>
              <h3 className="font-bold text-base" style={{ color: CHARCOAL }}>
                {monthNames[currentMonth.month]} {currentMonth.year}
              </h3>
              <button
                onClick={() => setCurrentMonth((m) => {
                  const d = new Date(m.year, m.month + 1, 1);
                  return { year: d.getFullYear(), month: d.getMonth() };
                })}
                className="w-8 h-8 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <ChevronRight size={17} className="text-gray-500" />
              </button>
            </div>
  
            {/* Day labels */}
            <div className="grid grid-cols-7 mb-2">
              {dayLabels.map((d) => (
                <div key={d} className="text-center text-[11px] font-semibold text-gray-400 py-1">{d}</div>
              ))}
            </div>
  
            {/* Day cells */}
            <div className="grid grid-cols-7 gap-1">
              {cells.map((day, idx) => {
                if (!day) return <div key={idx} />;
                const events = CALENDAR_EVENTS[day] ?? [];
                const isToday = day === TODAY;
                const isSelected = day === selectedDay;
                const isPast = day < TODAY;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedDay(day)}
                    className="flex flex-col items-center py-2 px-1 rounded-xl transition-all min-h-[60px]"
                    style={isSelected
                      ? { backgroundColor: VIOLET, color: "white" }
                      : isToday
                      ? { backgroundColor: `${VIOLET}12`, color: VIOLET }
                      : { color: isPast ? "#9CA3AF" : CHARCOAL }
                    }
                    onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.backgroundColor = "#F3F4F6"; }}
                    onMouseLeave={(e) => { if (!isSelected && !isToday) e.currentTarget.style.backgroundColor = ""; if (!isSelected && isToday) e.currentTarget.style.backgroundColor = `${VIOLET}12`; }}
                  >
                    <span className={`text-sm font-semibold ${isToday && !isSelected ? "underline underline-offset-2" : ""}`}>{day}</span>
                    {events.length > 0 && (
                      <div className="flex gap-0.5 mt-1 flex-wrap justify-center">
                        {events.slice(0, 3).map((ev, ei) => (
                          <div
                            key={ei}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: isSelected ? "white" : eventColor[ev.type] }}
                          />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
  
            {/* Legend */}
            <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100 flex-wrap">
              {(Object.entries(eventColor) as Array<[keyof typeof eventColor, string]>).map(([type, color]) => (
                <div key={type} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-[10px] text-gray-500 capitalize">{type === "done" ? "Completado" : type === "urgent" ? "Urgente" : type === "upcoming" ? "Próximo" : "Informativo"}</span>
                </div>
              ))}
            </div>
          </Card>
  
          {/* Selected day detail */}
          {selectedDay && (
            <Card className="p-5">
              <h3 className="font-semibold text-sm mb-3" style={{ color: CHARCOAL }}>
                {selectedDay} de {monthNames[currentMonth.month]}
                {selectedDay === TODAY && <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${VIOLET}15`, color: VIOLET }}>Hoy</span>}
              </h3>
              {selectedEvents.length > 0 ? (
                <div className="space-y-2">
                  {selectedEvents.map((ev, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: eventBg[ev.type] }}>
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: eventColor[ev.type] }} />
                      <p className="text-sm font-medium" style={{ color: CHARCOAL }}>{ev.label}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400">Sin actividades para este día.</p>
              )}
            </Card>
          )}
        </div>
  
        {/* Sidebar */}
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-semibold text-sm mb-4 flex items-center gap-2" style={{ color: CHARCOAL }}>
              <Clock size={14} style={{ color: ORANGE }} /> Próximos eventos
            </h3>
            <div className="space-y-3">
              {upcomingEvents.map(([day, events]) => (
                <div key={day}>
                  {events.map((ev, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedDay(Number(day))}
                      className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left"
                    >
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold" style={{ backgroundColor: eventBg[ev.type], color: eventColor[ev.type] }}>
                        {day}
                      </div>
                      <div>
                        <p className="text-xs font-semibold" style={{ color: CHARCOAL }}>{ev.label}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{monthNames[currentMonth.month]} · {ev.type === "urgent" ? "¡Urgente!" : ev.type === "done" ? "Completado" : "Próximo"}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </Card>
  
          <Card className="p-5">
            <h3 className="font-semibold text-sm mb-3" style={{ color: CHARCOAL }}>Este mes</h3>
            <div className="space-y-3">
              {[
                { label: "Entregas completadas",  val: "4",  color: VIOLET   },
                { label: "Entregas pendientes",   val: "3",  color: ORANGE   },
                { label: "Próximo vencimiento",   val: "24 mayo", color: "#EF4444" },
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