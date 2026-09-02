// src/features/teacher/create-activity/TeacherCreateActivity.tsx

import { useState } from "react";
import {
  BookOpen,
  CheckSquare,
  Edit2,
  Paperclip,
  Plus,
  Users,
} from "lucide-react";

import { Card, Toggle } from "../../../components/ui";
import { VIOLET, CHARCOAL } from "../../../constants/colors";

export function TeacherCreateActivity() {
  const [title, setTitle] = useState("");
  const [unit, setUnit] = useState("");
  const [type, setType] = useState("respuesta-abierta");
  const [instructions, setInstructions] = useState("");
  const [points, setPoints] = useState("10");
  const [dueDate, setDueDate] = useState("");
  const [sequential, setSequential] = useState(true);
  const [allowGroup, setAllowGroup] = useState(false);

  const actTypes = [
    { id: "lectura",           label: "Lectura",          Icon: BookOpen    },
    { id: "respuesta-abierta", label: "Respuesta abierta",Icon: Edit2       },
    { id: "multiple-choice",   label: "Multiple choice",  Icon: CheckSquare },
    { id: "archivo",           label: "Archivo",          Icon: Paperclip   },
    { id: "grupal",            label: "Actividad grupal", Icon: Users       },
  ];

  const inputCls = "w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none transition-all bg-white";

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${VIOLET}15` }}>
          <Plus size={18} style={{ color: VIOLET }} />
        </div>
        <div>
          <h2 className="text-lg font-bold" style={{ color: CHARCOAL }}>Nueva actividad</h2>
          <p className="text-xs text-gray-400">Matemática · 1º Año A</p>
        </div>
      </div>

      <Card className="p-6 space-y-4">
        <h3 className="font-semibold text-sm border-b border-gray-100 pb-3" style={{ color: CHARCOAL }}>Información básica</h3>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Título de la actividad</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ej: Práctica de fracciones — Parte 1" className={inputCls} style={{ color: CHARCOAL }} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Unidad</label>
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className={inputCls} style={{ color: unit ? CHARCOAL : "#9CA3AF" }}>
            <option value="">Seleccioná una unidad</option>
            <option>Unidad 1: Números enteros</option>
            <option>Unidad 2: Fracciones</option>
            <option>Unidad 3: Proporcionalidad</option>
          </select>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-sm mb-4" style={{ color: CHARCOAL }}>Tipo de actividad</h3>
        <div className="grid grid-cols-5 gap-2">
          {actTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => setType(t.id)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all text-center"
              style={type === t.id ? { borderColor: VIOLET, backgroundColor: `${VIOLET}08` } : { borderColor: "#E5E7EB" }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: type === t.id ? VIOLET : "#F3F4F6" }}>
                <t.Icon size={15} style={{ color: type === t.id ? "white" : "#6B7280" }} />
              </div>
              <span className="text-[10px] font-medium leading-tight" style={{ color: type === t.id ? VIOLET : "#6B7280" }}>{t.label}</span>
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-sm mb-4" style={{ color: CHARCOAL }}>Consigna</h3>
        <textarea
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder="Escribí las instrucciones para los alumnos. Sé claro/a y específico/a..."
          rows={5}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none resize-none placeholder:text-gray-400"
          style={{ color: CHARCOAL }}
        />
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-sm mb-4" style={{ color: CHARCOAL }}>Configuración</h3>
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Puntos</label>
            <input type="number" value={points} onChange={(e) => setPoints(e.target.value)} min={1} max={100} className={inputCls} style={{ color: CHARCOAL }} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Fecha de vencimiento</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={inputCls} style={{ color: CHARCOAL }} />
          </div>
        </div>
        <div className="space-y-4">
          {[
            { label: "Desbloquear solo cuando la actividad anterior esté completa", sub: "Los alumnos deben completar las actividades en orden", val: sequential, set: setSequential },
            { label: "Permitir trabajo grupal", sub: "Los alumnos podrán agregar compañeros con PIN", val: allowGroup, set: setAllowGroup },
          ].map((tog) => (
            <div key={tog.label} className="flex items-center justify-between py-3 border-t border-gray-100">
              <div>
                <p className="text-sm font-medium" style={{ color: CHARCOAL }}>{tog.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{tog.sub}</p>
              </div>
              <Toggle checked={tog.val} onChange={tog.set} />
            </div>
          ))}
        </div>
      </Card>

      <div className="flex gap-3 pb-6">
        <button className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50">Guardar borrador</button>
        <button className="flex-1 py-3 rounded-xl text-white text-sm font-semibold" style={{ backgroundColor: VIOLET, boxShadow: `0 4px 16px ${VIOLET}30` }}>Publicar actividad</button>
      </div>
    </div>
  );
}