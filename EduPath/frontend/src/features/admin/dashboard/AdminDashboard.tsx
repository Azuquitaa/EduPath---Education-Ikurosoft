// src/features/admin/dashboard/AdminDashboard.tsx

import { useState } from "react";
import {
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp,
  UserPlus,
  Plus,
  Shield,
  Search,
} from "lucide-react";

import { Card, ProgressBar } from "../../../components/ui";
import { VIOLET, ORANGE, CHARCOAL } from "../../../constants/colors";

// Esta pantalla muestra el panel principal del administrador.
// Por ahora usa datos de prueba.
// Más adelante estos datos van a venir del backend.
export function AdminDashboard() {
  const [section, setSection] = useState("usuarios");

  const stats = [
    {
      label: "Total alumnos",
      val: "248",
      Icon: Users,
      color: VIOLET,
      bg: `${VIOLET}10`,
    },
    {
      label: "Docentes activos",
      val: "18",
      Icon: GraduationCap,
      color: ORANGE,
      bg: `${ORANGE}10`,
    },
    {
      label: "Clases activas",
      val: "12",
      Icon: BookOpen,
      color: "#0284C7",
      bg: "#E0F2FE",
    },
    {
      label: "Avance promedio",
      val: "64%",
      Icon: TrendingUp,
      color: "#059669",
      bg: "#D1FAE5",
    },
  ];

  const users = [
    {
      name: "Sofía Ramírez",
      email: "sofia@escuela.edu.ar",
      role: "Alumna",
      cls: "1º A",
      active: true,
    },
    {
      name: "Tomás Acosta",
      email: "tomas@escuela.edu.ar",
      role: "Alumno",
      cls: "1º A",
      active: true,
    },
    {
      name: "Prof. García",
      email: "garcia@escuela.edu.ar",
      role: "Docente",
      cls: "1º A, 2º B",
      active: true,
    },
    {
      name: "Prof. Méndez",
      email: "mendez@escuela.edu.ar",
      role: "Docente",
      cls: "1º A, 3º C",
      active: true,
    },
    {
      name: "Lucas Pérez",
      email: "lucas@escuela.edu.ar",
      role: "Alumno",
      cls: "1º A",
      active: false,
    },
  ];

  const classes = [
    {
      name: "1º Año A",
      subj: "Matemática",
      teacher: "Prof. García",
      count: 28,
      progress: 72,
    },
    {
      name: "2º Año B",
      subj: "Matemática",
      teacher: "Prof. García",
      count: 25,
      progress: 58,
    },
    {
      name: "1º Año A",
      subj: "Lengua",
      teacher: "Prof. Méndez",
      count: 28,
      progress: 81,
    },
    {
      name: "3º Año C",
      subj: "Tecnología",
      teacher: "Prof. Torres",
      count: 22,
      progress: 45,
    },
  ];

  const sections = ["usuarios", "clases", "docentes", "permisos", "reportes"];

  return (
    <div className="space-y-6">
      {/* Encabezado del panel */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ color: CHARCOAL }}>
            Panel de administración
          </h2>
          <p className="text-sm text-gray-400 mt-0.5">
            Escuela Secundaria N° 14 · Ciclo 2025
          </p>
        </div>

        <div className="flex gap-2">
          <button
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{
              border: "1px solid #E5E7EB",
              backgroundColor: "white",
              color: CHARCOAL,
            }}
          >
            <UserPlus size={15} />
            Crear usuario
          </button>

          <button
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{
              border: "1px solid #E5E7EB",
              backgroundColor: "white",
              color: CHARCOAL,
            }}
          >
            <GraduationCap size={15} />
            Asignar docente
          </button>

          <button
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{ backgroundColor: VIOLET, color: "white" }}
          >
            <Plus size={15} />
            Crear clase
          </button>
        </div>
      </div>

      {/* Tarjetas de estadísticas principales */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-5 flex items-center gap-4">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: stat.bg }}
            >
              <stat.Icon size={22} style={{ color: stat.color }} />
            </div>

            <div>
              <p className="text-xl font-bold" style={{ color: CHARCOAL }}>
                {stat.val}
              </p>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Selector de sección */}
      <div className="flex gap-1 bg-white rounded-xl p-1 border border-black/5 shadow-sm w-fit">
        {sections.map((item) => (
          <button
            key={item}
            onClick={() => setSection(item)}
            className="px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all"
            style={
              section === item
                ? { backgroundColor: CHARCOAL, color: "white" }
                : { color: "#6B7280" }
            }
          >
            {item}
          </button>
        ))}
      </div>

      {/* Tabla de usuarios */}
      {section === "usuarios" && (
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-sm" style={{ color: CHARCOAL }}>
              Usuarios del sistema
            </h3>

            <div className="relative">
              <input
                placeholder="Buscar usuario..."
                className="pl-8 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-xs focus:outline-none w-48"
              />
              <Search
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>

          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                {["Nombre", "Email", "Rol", "Clase/s", "Estado", "Acciones"].map(
                  (header) => (
                    <th
                      key={header}
                      className="text-left text-xs font-semibold text-gray-500 px-5 py-3"
                    >
                      {header}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user.email}
                  className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          backgroundColor:
                            user.role === "Docente"
                              ? `${ORANGE}18`
                              : `${VIOLET}15`,
                          color: user.role === "Docente" ? ORANGE : VIOLET,
                        }}
                      >
                        {user.name[0]}
                      </div>

                      <span
                        className="text-sm font-medium"
                        style={{ color: CHARCOAL }}
                      >
                        {user.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-3.5 text-xs text-gray-500">
                    {user.email}
                  </td>

                  <td className="px-5 py-3.5">
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full border"
                      style={
                        user.role === "Docente"
                          ? {
                              backgroundColor: `${ORANGE}10`,
                              color: ORANGE,
                              borderColor: `${ORANGE}25`,
                            }
                          : {
                              backgroundColor: `${VIOLET}10`,
                              color: VIOLET,
                              borderColor: `${VIOLET}25`,
                            }
                      }
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-5 py-3.5 text-xs text-gray-500">
                    {user.cls}
                  </td>

                  <td className="px-5 py-3.5">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                        user.active
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-gray-100 text-gray-500 border-gray-200"
                      }`}
                    >
                      {user.active ? "Activo" : "Inactivo"}
                    </span>
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="flex gap-2">
                      <button
                        className="text-xs font-semibold hover:underline"
                        style={{ color: VIOLET }}
                      >
                        Editar
                      </button>
                      <span className="text-gray-300">·</span>
                      <button className="text-xs font-semibold text-red-500 hover:underline">
                        Desactivar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Tabla de clases */}
      {section === "clases" && (
        <Card className="overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-sm" style={{ color: CHARCOAL }}>
              Clases activas
            </h3>
          </div>

          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                {["Clase", "Materia", "Docente", "Alumnos", "Avance", "Acciones"].map(
                  (header) => (
                    <th
                      key={header}
                      className="text-left text-xs font-semibold text-gray-500 px-5 py-3"
                    >
                      {header}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {classes.map((classItem, index) => (
                <tr
                  key={`${classItem.name}-${classItem.subj}-${index}`}
                  className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors"
                >
                  <td
                    className="px-5 py-3.5 text-sm font-medium"
                    style={{ color: CHARCOAL }}
                  >
                    {classItem.name}
                  </td>

                  <td className="px-5 py-3.5 text-sm text-gray-600">
                    {classItem.subj}
                  </td>

                  <td className="px-5 py-3.5 text-sm text-gray-600">
                    {classItem.teacher}
                  </td>

                  <td className="px-5 py-3.5 text-sm text-gray-600">
                    {classItem.count}
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-24">
                        <ProgressBar value={classItem.progress} />
                      </div>
                      <span
                        className="text-xs font-bold"
                        style={{ color: VIOLET }}
                      >
                        {classItem.progress}%
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-3.5">
                    <button
                      className="text-xs font-semibold hover:underline"
                      style={{ color: VIOLET }}
                    >
                      Ver detalle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Secciones futuras */}
      {section !== "usuarios" && section !== "clases" && (
        <Card className="p-16 text-center">
          <Shield size={32} className="mx-auto mb-3" style={{ color: "#E5E7EB" }} />
          <p className="text-gray-400 text-sm capitalize">
            Sección "{section}" disponible próximamente.
          </p>
        </Card>
      )}
    </div>
  );
}