// src/features/auth/LoginScreen.tsx

import { useState } from "react";
import { CheckCircle, GraduationCap, MessageSquare, User, Users, Award } from "lucide-react";

import { VIOLET, ORANGE, CHARCOAL } from "../../constants/colors";
import type { Role } from "../../types/role";

type LoginScreenProps = {
  onLogin: (role: Role) => void;
};

// IMPORTANTE:
// tiene que decir export function LoginScreen.
// si no tiene export, index.ts no lo puede encontrar.
export function LoginScreen({ onLogin }: { onLogin: (role: Role) => void }) {
  const [selectedRole, setSelectedRole] = useState<Role>("alumno");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="flex h-screen">
      {/* Left branding */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 relative overflow-hidden" style={{ backgroundColor: CHARCOAL }}>
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 80% 20%, ${VIOLET}25 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, ${ORANGE}15 0%, transparent 50%)` }} />

        <div className="relative flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: VIOLET }}>
            <GraduationCap size={22} className="text-white" />
          </div>
          <span className="text-white font-bold text-2xl">EduPath</span>
        </div>

        <div className="relative space-y-8">
          <div>
            <h2 className="text-4xl font-bold text-white leading-snug mb-4">
              Una ruta clara<br />para{" "}
              <span style={{ color: "#A78BFA" }}>aprender</span>,<br />
              avanzar y compartir.
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              La plataforma educativa para secundaria que organiza el camino de aprendizaje de cada estudiante.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { Icon: CheckCircle,  text: "Seguí tu progreso en cada curso" },
              { Icon: Users,        text: "Trabajá en grupo con confirmación de PIN" },
              { Icon: MessageSquare,text: "Comunicación directa con docentes" },
              { Icon: Award,        text: "Ganá logros y seguí tu racha de aprendizaje" },
            ].map((f) => (
              <div key={f.text} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${VIOLET}35` }}>
                  <f.Icon size={13} style={{ color: "#A78BFA" }} />
                </div>
                <span className="text-gray-300 text-sm">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-gray-600 text-xs">© 2025 EduPath · Plataforma educativa para Argentina</p>
      </div>

      {/* Right: form */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: VIOLET }}>
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="font-bold text-xl" style={{ color: CHARCOAL }}>EduPath</span>
          </div>

          <h2 className="text-2xl font-bold mb-1" style={{ color: CHARCOAL }}>Bienvenido/a</h2>
          <p className="text-gray-500 text-sm mb-7">Ingresá a tu cuenta para continuar.</p>

          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">¿Quién sos?</p>
            <div className="grid grid-cols-2 gap-3">
              {(["alumno", "docente"] as Role[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setSelectedRole(r)}
                  className="flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-all"
                  style={selectedRole === r
                    ? { borderColor: VIOLET, backgroundColor: `${VIOLET}08` }
                    : { borderColor: "#E5E7EB", backgroundColor: "white" }
                  }
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: selectedRole === r ? VIOLET : "#F3F4F6" }}
                  >
                    {r === "alumno"
                      ? <User size={19} style={{ color: selectedRole === r ? "white" : "#6B7280" }} />
                      : <GraduationCap size={19} style={{ color: selectedRole === r ? "white" : "#6B7280" }} />
                    }
                  </div>
                  <span className="text-sm font-semibold capitalize" style={{ color: selectedRole === r ? VIOLET : "#6B7280" }}>
                    Soy {r}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Correo electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@escuela.edu.ar"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none transition-all"
                style={{ color: CHARCOAL }}
                onFocus={(e) => { e.currentTarget.style.borderColor = VIOLET; e.currentTarget.style.boxShadow = `0 0 0 3px ${VIOLET}18`; }}
                onBlur={(e)  => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.boxShadow = ""; }}
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-gray-700">Contraseña</label>
                <button className="text-xs font-medium hover:underline" style={{ color: VIOLET }}>¿Olvidaste?</button>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none transition-all"
                style={{ color: CHARCOAL }}
                onFocus={(e) => { e.currentTarget.style.borderColor = VIOLET; e.currentTarget.style.boxShadow = `0 0 0 3px ${VIOLET}18`; }}
                onBlur={(e)  => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.boxShadow = ""; }}
              />
            </div>
          </div>

          <button
            onClick={() => onLogin(selectedRole)}
            className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-colors"
            style={{ backgroundColor: VIOLET, boxShadow: `0 8px 24px ${VIOLET}35` }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5B21B6")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = VIOLET)}
          >
            Entrar
          </button>

          <p className="text-center text-xs text-gray-400 mt-4">
            ¿Sos administrador?{" "}
            <button onClick={() => onLogin("admin")} className="font-semibold hover:underline" style={{ color: VIOLET }}>
              Ingresar como admin
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}