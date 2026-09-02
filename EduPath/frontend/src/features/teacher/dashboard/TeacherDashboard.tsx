import {
  AlertTriangle,
  Download,
  Edit2,
  FileText,
  Megaphone,
  MessageSquare,
  Plus,
  TrendingUp,
} from "lucide-react";

import { Card, ProgressBar, StatusPill } from "../../../components/ui";
import { VIOLET, ORANGE, CHARCOAL } from "../../../constants/colors";
import type { Screen } from "../../../types/screen";

type TeacherDashboardProps = {
  onNavigate: (screen: Screen) => void;
};

export function TeacherDashboard({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  const kpis = [
    { label: "Avance promedio",        val: "72%", Icon: TrendingUp,    bg: `${VIOLET}10`,  color: VIOLET    },
    { label: "Entregas pendientes",    val: "14",  Icon: FileText,      bg: `${ORANGE}10`,  color: ORANGE    },
    { label: "Alumnos en riesgo",      val: "3",   Icon: AlertTriangle, bg: "#FEE2E2",      color: "#EF4444" },
    { label: "Mensajes sin responder", val: "8",   Icon: MessageSquare, bg: "#E0F2FE",      color: "#0284C7" },
  ];
  const students = [
    { name: "Sofía R.",     av: "S", progress: 78, last: "Hoy",    status: "ok"        },
    { name: "Tomás A.",     av: "T", progress: 46, last: "Ayer",   status: "revisar"   },
    { name: "Martina C.",   av: "M", progress: 92, last: "Hoy",    status: "excelente" },
    { name: "Lucas P.",     av: "L", progress: 31, last: "Lunes",  status: "atrasado"  },
    { name: "Valentina M.", av: "V", progress: 67, last: "Martes", status: "ok"        },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ color: CHARCOAL }}>Panel docente</h2>
          <p className="text-sm text-gray-400 mt-0.5">Bienvenido/a, Prof. García</p>
        </div>
        <select className="text-sm border border-gray-200 rounded-xl px-4 py-2.5 bg-white focus:outline-none font-medium" style={{ color: CHARCOAL }}>
          <option>1º Año A — Matemática</option>
          <option>2º Año B — Matemática</option>
        </select>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {kpis.map((k) => (
          <Card key={k.label} className="p-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: k.bg }}>
              <k.Icon size={20} style={{ color: k.color }} />
            </div>
            <p className="text-2xl font-bold mb-1" style={{ color: CHARCOAL }}>{k.val}</p>
            <p className="text-xs text-gray-500">{k.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        <Card className="col-span-2 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-sm" style={{ color: CHARCOAL }}>Seguimiento por alumno</h3>
            <button onClick={() => onNavigate("teacher-class-detail")} className="text-xs font-medium hover:underline" style={{ color: VIOLET }}>Ver clase completa</button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                {["Alumno","Avance","Última entrega","Estado","Acción"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={i} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${VIOLET}15`, color: VIOLET }}>{s.av}</div>
                      <span className="text-sm font-medium" style={{ color: CHARCOAL }}>{s.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-20"><ProgressBar value={s.progress} /></div>
                      <span className="text-xs font-bold" style={{ color: VIOLET }}>{s.progress}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-500">{s.last}</td>
                  <td className="px-5 py-3.5"><StatusPill status={s.status} /></td>
                  <td className="px-5 py-3.5">
                    <button onClick={() => onNavigate("teacher-correction")} className="text-xs font-semibold hover:underline" style={{ color: VIOLET }}>Ver</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-sm mb-5" style={{ color: CHARCOAL }}>Acciones rápidas</h3>
          <div className="space-y-2.5">
            {[
              { label: "Crear actividad",   Icon: Plus,      target: "teacher-create-activity" as Screen, primary: true  },
              { label: "Corregir entregas", Icon: Edit2,     target: "teacher-correction"      as Screen, primary: false },
              { label: "Enviar anuncio",    Icon: Megaphone, target: "teacher-messages"        as Screen, primary: false },
              { label: "Descargar reporte", Icon: Download,  target: "teacher-dashboard"       as Screen, primary: false },
            ].map((a) => (
              <button
                key={a.label}
                onClick={() => onNavigate(a.target)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all"
                style={a.primary
                  ? { backgroundColor: VIOLET, color: "white", boxShadow: `0 4px 12px ${VIOLET}25` }
                  : { border: "1px solid #E5E7EB", color: CHARCOAL, backgroundColor: "white" }
                }
              >
                <a.Icon size={16} /> {a.label}
              </button>
            ))}
          </div>
          <div className="mt-5 p-4 bg-gray-50 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 mb-3">Actividad reciente</p>
            <div className="space-y-2">
              {[
                { dot: VIOLET,    text: "Martina entregó Actividad 3" },
                { dot: "#EF4444", text: "Lucas no entregó Actividad 2" },
                { dot: "#10B981", text: "Sofía aprobó la práctica"      },
              ].map((r, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: r.dot }} />
                  <p className="text-xs text-gray-600">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}