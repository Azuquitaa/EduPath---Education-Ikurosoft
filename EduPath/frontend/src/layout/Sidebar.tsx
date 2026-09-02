// src/layout/Sidebar.tsx

import { GraduationCap, LogOut } from "lucide-react";

import { VIOLET, ORANGE, CHARCOAL } from "../constants/colors";
import { studentNav, teacherNav, adminNav } from "../constants/navigation";

import type { Role } from "../types/role";
import type { Screen } from "../types/screen";

type SidebarProps = {
  role: Role;
  screen: Screen;
  onNavigate: (screen: Screen) => void;
};

// Sidebar principal de navegación.
// Cambia sus opciones según el rol: alumno, docente o admin.
export function Sidebar({ role, screen, onNavigate }: SidebarProps) {
  const navItems =
    role === "alumno" ? studentNav : role === "docente" ? teacherNav : adminNav;

  const userName =
    role === "alumno"
      ? "Sofía Ramírez"
      : role === "docente"
      ? "Prof. García"
      : "Administrador";

  const roleLabel =
    role === "alumno" ? "Alumna" : role === "docente" ? "Docente" : "Admin";

  return (
    <div
      className="flex flex-col w-60 min-h-screen shrink-0"
      style={{ backgroundColor: CHARCOAL }}
    >
      {/* Logo superior */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: VIOLET }}
          >
            <GraduationCap size={18} className="text-white" />
          </div>

          <div>
            <p className="text-white font-bold text-base leading-none">
              EduPath
            </p>
            <p className="text-[10px] mt-0.5" style={{ color: "#A78BFA" }}>
              Plataforma educativa
            </p>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = screen === item.target;

          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.target)}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
              style={
                isActive
                  ? {
                      backgroundColor: VIOLET,
                      color: "white",
                      boxShadow: `0 4px 12px ${VIOLET}40`,
                    }
                  : { color: "#9CA3AF" }
              }
            >
              <Icon size={17} />

              <span className="flex-1 text-left">{item.label}</span>

              {"badge" in item && item.badge ? (
                <span
                  className="text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                  style={{ backgroundColor: ORANGE }}
                >
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      {/* Usuario inferior */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
            style={{ background: `linear-gradient(135deg, ${VIOLET}, #A78BFA)` }}
          >
            {userName[0]}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{userName}</p>
            <p className="text-gray-400 text-xs">{roleLabel}</p>
          </div>

          <button
            className="text-gray-500 hover:text-white transition-colors"
            title="Cerrar sesión"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}