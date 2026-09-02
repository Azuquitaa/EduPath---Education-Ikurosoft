// src/features/teacher/correction/TeacherCorrection.tsx

import { useState } from "react";
import {
  AlertTriangle,
  FileText,
  Paperclip,
  Star,
} from "lucide-react";

import { Card, ProgressBar, StatusPill } from "../../../components/ui";
import { VIOLET, ORANGE, CHARCOAL } from "../../../constants/colors";

export function TeacherCorrection() {
  const [grade, setGrade] = useState("8");
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState("aprobado");

  const history = [
    { act: "Actividad 1", grade: "9",  status: "aprobado",  date: "12 may" },
    { act: "Actividad 2", grade: "7",  status: "aprobado",  date: "15 may" },
    { act: "Actividad 3", grade: "—",  status: "pendiente", date: "Hoy"    },
  ];

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2 space-y-5">
        <Card className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full flex items-center justify-center text-lg font-bold" style={{ backgroundColor: `${VIOLET}15`, color: VIOLET }}>S</div>
            <div>
              <p className="font-bold" style={{ color: CHARCOAL }}>Sofía Ramírez</p>
              <p className="text-xs text-gray-400">1º Año A · Entregado hoy, 11:34 hs</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400 mb-1">Actividad</p>
            <p className="text-sm font-semibold" style={{ color: CHARCOAL }}>Actividad 3: Problema de desafío</p>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-sm mb-4 flex items-center gap-2" style={{ color: CHARCOAL }}>
            <FileText size={15} style={{ color: VIOLET }} /> Respuesta del alumno
          </h3>
          <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 leading-relaxed border border-gray-100 space-y-2">
            <p>Llamemos x a los pollos y y a las vacas.</p>
            <p>Sistema de ecuaciones:</p>
            <code className="block text-xs bg-white px-3 py-2 rounded-lg border border-gray-200 mt-1">
              x + y = 20<br />2x + 4y = 56
            </code>
            <p>De la primera: x = 20 - y. Reemplazando: 2(20-y) + 4y = 56 → 40 + 2y = 56 → y = 8</p>
            <p className="font-semibold">Respuesta: 12 pollos y 8 vacas. ✓</p>
          </div>
          <div className="mt-4 flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-dashed border-gray-200 w-fit cursor-pointer hover:bg-gray-100">
            <Paperclip size={15} className="text-gray-400" />
            <span className="text-xs font-medium text-gray-600">ejercicio3_sofia.pdf</span>
            <span className="text-xs text-gray-400">· 120 KB</span>
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-sm border-b border-gray-100 pb-3" style={{ color: CHARCOAL }}>Devolución</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nota (0 – 10)</label>
              <input type="number" value={grade} onChange={(e) => setGrade(e.target.value)} min={0} max={10} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ color: CHARCOAL }} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Estado</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none bg-white" style={{ color: CHARCOAL }}>
                <option value="aprobado">Aprobado</option>
                <option value="rehacer">Rehacer</option>
                <option value="incompleto">Incompleto</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Comentarios / Feedback</label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Escribí un comentario constructivo para el alumno..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none resize-none placeholder:text-gray-400"
              style={{ color: CHARCOAL }}
            />
          </div>
          <div className="flex gap-3">
            <button className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50">Guardar devolución</button>
            <button className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ backgroundColor: VIOLET }}>Enviar feedback al alumno</button>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <Card className="p-5">
          <h3 className="font-semibold text-sm mb-4" style={{ color: CHARCOAL }}>Historial de Sofía</h3>
          <div className="space-y-3">
            {history.map((h, i) => (
              <div key={i} className="p-3.5 rounded-xl" style={h.status === "pendiente" ? { backgroundColor: `${VIOLET}06`, border: `1px solid ${VIOLET}20` } : { backgroundColor: "#F9FAFB" }}>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs font-semibold" style={{ color: CHARCOAL }}>{h.act}</p>
                  <StatusPill status={h.status} />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-400">{h.date}</p>
                  {h.grade !== "—" && <span className="text-sm font-bold" style={{ color: VIOLET }}>{h.grade}/10</span>}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-sm mb-3" style={{ color: CHARCOAL }}>Rendimiento general</h3>
          <div className="text-center py-3">
            <p className="text-4xl font-bold" style={{ color: VIOLET }}>8.4</p>
            <p className="text-xs text-gray-400 mt-1">Promedio de notas</p>
            <div className="flex items-center justify-center gap-1 mt-3">
              {[1,2,3,4].map((s) => <Star key={s} size={14} fill={ORANGE} style={{ color: ORANGE }} />)}
              <Star size={14} fill="#E5E7EB" style={{ color: "#E5E7EB" }} />
            </div>
          </div>
          <ProgressBar value={84} className="mt-3" />
          <p className="text-center text-xs text-gray-400 mt-2">78% de avance total</p>
        </Card>

        <Card className="p-5">
          <div className="flex gap-2.5 p-3.5 rounded-xl border" style={{ backgroundColor: "#FFFBEB", borderColor: "#FDE68A" }}>
            <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 leading-relaxed">Esta actividad admite trabajo grupal. Verificar si hay compañeros adicionales en la sesión.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}