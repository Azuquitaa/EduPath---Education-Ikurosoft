import { useState, useEffect, useRef } from "react";
import {
  Home, BookOpen, CheckSquare, MessageSquare, Calendar, User,
  Users, BarChart2, FileText, Bell, Search, ChevronRight,
  Lock, CheckCircle, Paperclip, Send, Plus, Download, X,
  AlertTriangle, GraduationCap, Shield, Clock, Edit2,
  LogOut, TrendingUp, Settings, Play, UserPlus, Star,
  Megaphone, Smartphone, Award, Flame, ChevronLeft, ChevronDown,
  Target, Zap, BookMarked, Trophy,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Screen =
  | "login"
  | "student-dashboard"
  | "student-course"
  | "student-activity"
  | "student-messages"
  | "student-calendar"
  | "student-profile"
  | "teacher-dashboard"
  | "teacher-class-detail"
  | "teacher-create-activity"
  | "teacher-correction"
  | "teacher-messages"
  | "admin-dashboard";

type Role = "alumno" | "docente" | "admin";

// ─── Constants ────────────────────────────────────────────────────────────────

const VIOLET   = "#6D28D9";
const ORANGE   = "#F97316";
const CHARCOAL = "#111827";

// ─── Design system primitives ─────────────────────────────────────────────────

const statusConfig: Record<string, { bg: string; text: string; label: string; border: string }> = {
  pendiente:  { bg: "bg-amber-50",   text: "text-amber-700",   label: "Pendiente",  border: "border-amber-200"   },
  entregado:  { bg: "bg-blue-50",    text: "text-blue-700",    label: "Entregado",  border: "border-blue-200"    },
  aprobado:   { bg: "bg-emerald-50", text: "text-emerald-700", label: "Aprobado",   border: "border-emerald-200" },
  rehacer:    { bg: "bg-red-50",     text: "text-red-700",     label: "Rehacer",    border: "border-red-200"     },
  incompleto: { bg: "bg-orange-50",  text: "text-orange-700",  label: "Incompleto", border: "border-orange-200"  },
  atrasado:   { bg: "bg-red-100",    text: "text-red-800",     label: "Atrasado",   border: "border-red-300"     },
  ok:         { bg: "bg-emerald-50", text: "text-emerald-700", label: "OK",         border: "border-emerald-200" },
  excelente:  { bg: "bg-violet-50",  text: "text-violet-700",  label: "Excelente",  border: "border-violet-200"  },
  revisar:    { bg: "bg-orange-50",  text: "text-orange-700",  label: "Revisar",    border: "border-orange-200"  },
};

function StatusPill({ status }: { status: string }) {
  const cfg = statusConfig[status.toLowerCase()] ?? statusConfig.pendiente;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      {cfg.label}
    </span>
  );
}

function ProgressBar({ value, color = VIOLET, className = "" }: { value: number; color?: string; className?: string }) {
  return (
    <div className={`w-full bg-gray-100 rounded-full h-1.5 ${className}`}>
      <div
        className="h-1.5 rounded-full transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: color }}
      />
    </div>
  );
}

function Card({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-black/5 ${onClick ? "cursor-pointer hover:shadow-md transition-shadow" : ""} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="relative w-10 h-6 rounded-full transition-colors duration-200 shrink-0"
      style={{ backgroundColor: checked ? VIOLET : "#D1D5DB" }}
    >
      <span
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200"
        style={{ transform: checked ? "translateX(16px)" : "translateX(0)" }}
      />
    </button>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({ role, screen, onNavigate }: { role: Role; screen: Screen; onNavigate: (s: Screen) => void }) {
  const studentNav = [
    { icon: Home,          label: "Inicio",       target: "student-dashboard" as Screen },
    { icon: BookOpen,      label: "Mis cursos",   target: "student-course"    as Screen },
    { icon: CheckSquare,   label: "Actividades",  target: "student-activity"  as Screen },
    { icon: MessageSquare, label: "Mensajes",     target: "student-messages"  as Screen, badge: 3 },
    { icon: Calendar,      label: "Calendario",   target: "student-calendar"  as Screen },
    { icon: User,          label: "Perfil",       target: "student-profile"   as Screen },
  ];
  const teacherNav = [
    { icon: Home,          label: "Panel",         target: "teacher-dashboard"       as Screen },
    { icon: Users,         label: "Mis clases",    target: "teacher-class-detail"    as Screen },
    { icon: CheckSquare,   label: "Actividades",   target: "teacher-create-activity" as Screen },
    { icon: FileText,      label: "Entregas",      target: "teacher-correction"      as Screen },
    { icon: MessageSquare, label: "Mensajes",      target: "teacher-messages"        as Screen, badge: 8 },
    { icon: Settings,      label: "Configuración", target: "teacher-dashboard"       as Screen },
  ];
  const adminNav = [
    { icon: Home,          label: "Dashboard",  target: "admin-dashboard" as Screen },
    { icon: Users,         label: "Usuarios",   target: "admin-dashboard" as Screen },
    { icon: BookOpen,      label: "Clases",     target: "admin-dashboard" as Screen },
    { icon: GraduationCap, label: "Docentes",   target: "admin-dashboard" as Screen },
    { icon: Shield,        label: "Permisos",   target: "admin-dashboard" as Screen },
    { icon: BarChart2,     label: "Reportes",   target: "admin-dashboard" as Screen },
  ];

  const navItems = role === "alumno" ? studentNav : role === "docente" ? teacherNav : adminNav;
  const userName = role === "alumno" ? "Sofía Ramírez" : role === "docente" ? "Prof. García" : "Administrador";
  const roleLabel = role === "alumno" ? "Alumna" : role === "docente" ? "Docente" : "Admin";

  return (
    <div className="flex flex-col w-60 min-h-screen shrink-0" style={{ backgroundColor: CHARCOAL }}>
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: VIOLET }}>
            <GraduationCap size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-base leading-none">EduPath</p>
            <p className="text-[10px] mt-0.5" style={{ color: "#A78BFA" }}>Plataforma educativa</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = screen === item.target;
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.target)}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
              style={isActive
                ? { backgroundColor: VIOLET, color: "white", boxShadow: `0 4px 12px ${VIOLET}40` }
                : { color: "#9CA3AF" }
              }
              onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "white"; } }}
              onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.backgroundColor = ""; e.currentTarget.style.color = "#9CA3AF"; } }}
            >
              <Icon size={17} />
              <span className="flex-1 text-left">{item.label}</span>
              {"badge" in item && item.badge ? (
                <span className="text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center" style={{ backgroundColor: ORANGE }}>
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      {/* User footer */}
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
          <button className="text-gray-500 hover:text-white transition-colors" title="Cerrar sesión">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Top bar ─────────────────────────────────────────────────────────────────

const NOTIFICATIONS = [
  { text: "Nuevo feedback de Prof. García en Actividad 2", time: "hace 5 min", dot: VIOLET, unread: true  },
  { text: "Martina C. confirmó participación grupal",       time: "hace 30 min",dot: "#10B981", unread: true  },
  { text: "Recordatorio: Ejercicio 4 vence hoy",            time: "hace 1 h",   dot: ORANGE,  unread: true  },
  { text: "Prof. Méndez comentó tu entrega de Lengua",      time: "Ayer",       dot: "#0284C7",unread: false },
];

function TopBar({
  title, subtitle, userInitial = "S", onMobilePreview,
}: {
  title: string; subtitle?: string; userInitial?: string; onMobilePreview: () => void;
}) {
  const [showNotif, setShowNotif] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotif(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="flex items-center justify-between px-6 py-3.5 bg-white border-b border-black/5 shrink-0 relative z-20">
      <div>
        <h1 className="text-base font-semibold" style={{ color: CHARCOAL }}>{title}</h1>
        {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2">
        {/* Mobile preview */}
        <button
          onClick={onMobilePreview}
          title="Previsualización mobile"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-gray-200 text-gray-500 hover:border-violet-300 hover:text-violet-600 hover:bg-violet-50 transition-all"
        >
          <Smartphone size={14} />
          <span className="hidden sm:inline">Mobile</span>
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <Bell size={19} />
            <span
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full border-2 border-white"
              style={{ backgroundColor: ORANGE }}
            />
          </button>
          {showNotif && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-black/5 overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <p className="text-sm font-semibold" style={{ color: CHARCOAL }}>Notificaciones</p>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${VIOLET}15`, color: VIOLET }}>3 nuevas</span>
              </div>
              <div className="max-h-64 overflow-y-auto scrollbar-hide">
                {NOTIFICATIONS.map((n, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 cursor-pointer ${n.unread ? "bg-violet-50/30" : ""}`}
                  >
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: n.unread ? n.dot : "#E5E7EB" }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700 leading-relaxed">{n.text}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 border-t border-gray-100">
                <button className="text-xs font-semibold w-full text-center" style={{ color: VIOLET }}>Ver todas</button>
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
          style={{ background: `linear-gradient(135deg, ${VIOLET}, #A78BFA)` }}
        >
          {userInitial}
        </div>
      </div>
    </div>
  );
}

// ─── Mobile Preview Modal ─────────────────────────────────────────────────────

function PhoneFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{label}</p>
      <div className="relative" style={{ width: 260 }}>
        {/* Outer shell */}
        <div className="rounded-[2.8rem] border-[6px] border-gray-800 bg-gray-800 shadow-2xl overflow-hidden" style={{ height: 530 }}>
          {/* Dynamic island */}
          <div className="flex justify-center pt-2 pb-1">
            <div className="w-16 h-3.5 bg-gray-800 rounded-full" />
          </div>
          {/* Screen */}
          <div className="overflow-y-auto scrollbar-hide bg-[#F3F4F6]" style={{ height: 480 }}>
            {children}
          </div>
        </div>
        {/* Home indicator */}
        <div className="flex justify-center mt-2">
          <div className="w-20 h-1 bg-gray-600 rounded-full" />
        </div>
      </div>
    </div>
  );
}

function MobileDashboard() {
  return (
    <div className="p-3 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <p className="text-[10px] text-gray-400">Hola 👋</p>
          <p className="text-sm font-bold" style={{ color: CHARCOAL }}>Sofía Ramírez</p>
        </div>
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${VIOLET}, #A78BFA)` }}>S</div>
      </div>

      {/* Continue card */}
      <div className="rounded-2xl p-4 text-white" style={{ background: `linear-gradient(135deg, ${VIOLET}, #5B21B6)` }}>
        <p className="text-[10px] mb-0.5" style={{ color: "#DDD6FE" }}>Continuar donde dejé</p>
        <p className="text-sm font-bold mb-1">Actividad 3: Problema de desafío</p>
        <p className="text-[10px] mb-3" style={{ color: "#C4B5FD" }}>Matemática · Unidad 1</p>
        <div className="w-full bg-white/20 rounded-full h-1 mb-3">
          <div className="h-1 rounded-full bg-white" style={{ width: "40%" }} />
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-[11px] font-semibold" style={{ backgroundColor: ORANGE }}>
          <Play size={11} /> Continuar
        </button>
      </div>

      {/* Course cards */}
      <div>
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Mis cursos</p>
        <div className="space-y-2">
          {[
            { name: "Matemática", p: 78, color: VIOLET  },
            { name: "Lengua",     p: 52, color: ORANGE  },
            { name: "Tecnología", p: 64, color: "#0EA5E9"},
          ].map((c) => (
            <div key={c.name} className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm border border-black/5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${c.color}18` }}>
                <BookOpen size={13} style={{ color: c.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold" style={{ color: CHARCOAL }}>{c.name}</p>
                <div className="mt-1 w-full bg-gray-100 rounded-full h-1">
                  <div className="h-1 rounded-full" style={{ width: `${c.p}%`, backgroundColor: c.color }} />
                </div>
              </div>
              <span className="text-[10px] font-bold" style={{ color: c.color }}>{c.p}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pending */}
      <div className="bg-white rounded-xl p-3 shadow-sm border border-black/5">
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Tareas pendientes</p>
        <div className="space-y-2">
          {["Enviar ejercicio 4","Leer consigna final","Revisar feedback"].map((t, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: i === 0 ? "#EF4444" : VIOLET }} />
              <p className="text-[11px] text-gray-600">{t}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileActivity() {
  return (
    <div className="p-3 space-y-3">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-[9px] text-gray-400 pt-1">
        <span style={{ color: VIOLET }}>Matemática</span>
        <ChevronRight size={9} />
        <span>Unidad 1</span>
        <ChevronRight size={9} />
        <span className="font-medium" style={{ color: CHARCOAL }}>Actividad 3</span>
      </div>

      {/* Status */}
      <div className="bg-white rounded-xl p-3.5 shadow-sm border border-black/5">
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{ backgroundColor: `${ORANGE}12`, color: ORANGE, borderColor: `${ORANGE}30` }}>En progreso</span>
        <p className="text-sm font-bold mt-1.5" style={{ color: CHARCOAL }}>Actividad 3: Problema de desafío</p>
        <p className="text-[10px] text-red-500 font-medium mt-0.5">Vence hoy, 23:59</p>
      </div>

      {/* Consigna */}
      <div className="bg-white rounded-xl p-3.5 shadow-sm border border-black/5">
        <p className="text-[10px] font-semibold mb-1.5 flex items-center gap-1" style={{ color: VIOLET }}>
          <FileText size={10} /> Consigna
        </p>
        <p className="text-[11px] text-gray-600 leading-relaxed">
          En una granja hay pollos y vacas. Si hay <strong>20 cabezas</strong> y <strong>56 patas</strong>, ¿cuántos pollos y vacas hay?
        </p>
      </div>

      {/* Ruta */}
      <div className="bg-white rounded-xl p-3.5 shadow-sm border border-black/5">
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Ruta</p>
        <div className="space-y-2">
          {[
            { l: "Leer explicación",    s: "done"    },
            { l: "Práctica rápida",     s: "done"    },
            { l: "Problema de desafío", s: "current" },
            { l: "Autoevaluación",      s: "locked"  },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: step.s === "done" ? VIOLET : step.s === "current" ? ORANGE : "#F3F4F6" }}
              >
                {step.s === "done" && <CheckCircle size={11} className="text-white" />}
                {step.s === "current" && <Play size={9} className="text-white" />}
                {step.s === "locked" && <Lock size={9} style={{ color: "#9CA3AF" }} />}
              </div>
              <p className="text-[11px] font-medium" style={{ color: step.s === "done" ? VIOLET : step.s === "current" ? ORANGE : "#9CA3AF" }}>
                {step.l}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Answer */}
      <div className="bg-white rounded-xl p-3.5 shadow-sm border border-black/5">
        <p className="text-[10px] font-semibold text-gray-700 mb-2">Tu respuesta</p>
        <div className="w-full h-20 rounded-lg border border-gray-200 bg-gray-50" />
        <button className="mt-3 w-full py-2 rounded-xl text-white text-[11px] font-semibold flex items-center justify-center gap-1.5" style={{ backgroundColor: VIOLET }}>
          <Send size={11} /> Enviar respuesta
        </button>
      </div>
    </div>
  );
}

function MobilePreviewModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}>
      <div className="flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${VIOLET}30` }}>
            <Smartphone size={16} style={{ color: "#A78BFA" }} />
          </div>
          <div>
            <p className="text-white font-bold">Previsualización mobile</p>
            <p className="text-gray-400 text-xs">Así se ve EduPath en dispositivos móviles</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center gap-16 px-8 pb-8 overflow-auto">
        <PhoneFrame label="Dashboard alumno">
          <MobileDashboard />
        </PhoneFrame>
        <PhoneFrame label="Vista de actividad">
          <MobileActivity />
        </PhoneFrame>
      </div>

      {/* Bottom note */}
      <div className="text-center pb-6">
        <p className="text-gray-500 text-xs">
          Diseñado para pantallas de 375 px · botones grandes · contenido apilado
        </p>
      </div>
    </div>
  );
}

// ─── App layout ───────────────────────────────────────────────────────────────

function AppLayout({
  role, screen, onNavigate, children, topBarTitle, topBarSubtitle, userInitial,
}: {
  role: Role; screen: Screen; onNavigate: (s: Screen) => void;
  children: React.ReactNode; topBarTitle: string; topBarSubtitle?: string; userInitial?: string;
}) {
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    setAnimKey((k) => k + 1);
  }, [screen]);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar role={role} screen={screen} onNavigate={onNavigate} />
      <div className="flex-1 flex flex-col overflow-hidden bg-[#F3F4F6]">
        <TopBar
          title={topBarTitle}
          subtitle={topBarSubtitle}
          userInitial={userInitial}
          onMobilePreview={() => setShowMobilePreview(true)}
        />
        <main
          key={animKey}
          className="flex-1 overflow-y-auto p-6 scrollbar-hide"
          style={{ animation: "screenFadeIn 0.2s ease-out" }}
        >
          {children}
        </main>
      </div>
      {showMobilePreview && <MobilePreviewModal onClose={() => setShowMobilePreview(false)} />}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 1 — LOGIN
// ══════════════════════════════════════════════════════════════════════════════

function LoginScreen({ onLogin }: { onLogin: (role: Role) => void }) {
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

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 2 — STUDENT DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════

function StudentDashboard({ onNavigate }: { onNavigate: (s: Screen) => void }) {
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

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 3 — STUDENT COURSE VIEW
// ══════════════════════════════════════════════════════════════════════════════

function StudentCourseView({ onNavigate }: { onNavigate: (s: Screen) => void }) {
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

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 4 — GUIDED ACTIVITY (with group modal)
// ══════════════════════════════════════════════════════════════════════════════

function StudentActivity({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [answer, setAnswer] = useState("");
  const [pin, setPin] = useState("");

  const companions = [
    { name: "Tomás A.", status: "confirmado" },
    { name: "Martina C.", status: "pendiente" },
  ];
  const pathSteps = [
    { label: "Leer explicación",    status: "done"    },
    { label: "Práctica rápida",     status: "done"    },
    { label: "Problema de desafío", status: "current" },
    { label: "Autoevaluación",      status: "locked"  },
    { label: "Cierre",              status: "locked"  },
  ];

  return (
    <>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-5">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <button onClick={() => onNavigate("student-course")} className="hover:underline" style={{ color: VIOLET }}>Matemática</button>
            <ChevronRight size={13} /><span>Unidad 1</span>
            <ChevronRight size={13} /><span className="font-medium" style={{ color: CHARCOAL }}>Actividad 3</span>
          </div>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full border" style={{ backgroundColor: `${ORANGE}12`, color: ORANGE, borderColor: `${ORANGE}30` }}>En progreso</span>
                  <span className="text-xs text-gray-400">Respuesta abierta · 10 puntos</span>
                </div>
                <h2 className="text-lg font-bold" style={{ color: CHARCOAL }}>Actividad 3: Problema de desafío</h2>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs text-gray-400">Vence</p>
                <p className="text-sm font-semibold text-red-600">Hoy, 23:59</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-sm mb-3 flex items-center gap-2" style={{ color: CHARCOAL }}>
              <FileText size={15} style={{ color: VIOLET }} /> Consigna
            </h3>
            <div className="text-sm text-gray-600 leading-relaxed space-y-2">
              <p>En una granja hay pollos y vacas. Si en total hay <strong>20 cabezas</strong> y <strong>56 patas</strong>, ¿cuántos pollos y cuántas vacas hay?</p>
              <p>Resolvé el problema usando ecuaciones o el método que prefieras. Mostrá todos los pasos de tu resolución y justificá tu respuesta.</p>
            </div>
          </Card>

          <div className="rounded-2xl p-5 border-l-4" style={{ backgroundColor: `${VIOLET}06`, borderLeftColor: "#A78BFA" }}>
            <h3 className="font-semibold text-sm mb-2" style={{ color: VIOLET }}>Ejemplo similar</h3>
            <p className="text-sm text-gray-600">Si hay 5 cabezas entre pájaros y perros y 14 patas:</p>
            <code className="mt-2 block text-xs bg-white px-3 py-2 rounded-lg border border-gray-200 text-gray-700">
              p + d = 5 &nbsp;|&nbsp; 2p + 4d = 14 → p = 3, d = 2
            </code>
          </div>

          <Card className="p-6">
            <h3 className="font-semibold text-sm mb-3" style={{ color: CHARCOAL }}>Tu respuesta</h3>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Escribí tu resolución acá. Mostrá todos los pasos..."
              rows={6}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm resize-none focus:outline-none transition-all placeholder:text-gray-400"
              style={{ color: CHARCOAL }}
              onFocus={(e) => { e.currentTarget.style.borderColor = VIOLET; e.currentTarget.style.boxShadow = `0 0 0 3px ${VIOLET}18`; }}
              onBlur={(e)  => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.boxShadow = ""; }}
            />
            <div className="flex items-center justify-between mt-4">
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                  <Paperclip size={14} /> Adjuntar
                </button>
                <button
                  onClick={() => setShowGroupModal(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-colors"
                  style={{ borderColor: `${VIOLET}30`, color: VIOLET, backgroundColor: `${VIOLET}08` }}
                >
                  <Users size={14} /> Trabajar con compañeros
                </button>
              </div>
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ backgroundColor: VIOLET, boxShadow: `0 4px 14px ${VIOLET}30` }}>
                <Send size={14} /> Enviar
              </button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-semibold text-sm mb-5" style={{ color: CHARCOAL }}>Ruta de la unidad</h3>
            <div className="relative">
              <div className="absolute left-3 top-4 bottom-4 w-0.5 bg-gray-100" />
              <div className="space-y-5">
                {pathSteps.map((step, i) => (
                  <div key={i} className="flex items-center gap-4 relative">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 relative z-10"
                      style={{
                        backgroundColor: step.status === "done" ? VIOLET : step.status === "current" ? ORANGE : "#F3F4F6",
                        color: step.status === "locked" ? "#D1D5DB" : "white",
                        border: step.status === "locked" ? "2px solid #E5E7EB" : undefined,
                        boxShadow: step.status === "current" ? `0 0 0 4px ${ORANGE}25` : undefined,
                      }}
                    >
                      {step.status === "done" && <CheckCircle size={14} />}
                      {step.status === "current" && <Play size={12} />}
                      {step.status === "locked" && <Lock size={12} />}
                    </div>
                    <div>
                      <p className="text-xs font-semibold" style={{ color: step.status === "done" ? VIOLET : step.status === "current" ? ORANGE : "#9CA3AF" }}>
                        {step.label}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {step.status === "done" ? "Completado" : step.status === "current" ? "En progreso" : "Bloqueado"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color: CHARCOAL }}>Detalles</h3>
            <div className="space-y-3">
              {[
                { label: "Tipo",          val: "Respuesta abierta", color: ""        },
                { label: "Puntos",        val: "10 pts",            color: VIOLET    },
                { label: "Intentos",      val: "1 de 3",            color: ""        },
                { label: "Trabajo grupal",val: "Habilitado",        color: "#059669" },
              ].map((d) => (
                <div key={d.label} className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{d.label}</span>
                  <span className="text-xs font-semibold" style={{ color: d.color || CHARCOAL }}>{d.val}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Group Work Modal */}
      {showGroupModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ backgroundColor: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}>
          <div className="bg-white rounded-2xl shadow-2xl border border-black/5 w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${VIOLET}15` }}>
                  <Users size={18} style={{ color: VIOLET }} />
                </div>
                <h3 className="font-bold" style={{ color: CHARCOAL }}>Trabajar con compañeros</h3>
              </div>
              <button onClick={() => setShowGroupModal(false)} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
                <X size={16} className="text-gray-400" />
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-5 leading-relaxed">Agregá compañeros que están trabajando en esta misma computadora. Cada uno debe confirmar su participación.</p>
            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-700 mb-2">PIN del compañero</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Ingresá el PIN (ej: 4821)"
                  maxLength={6}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none transition-all"
                  onFocus={(e) => { e.currentTarget.style.borderColor = VIOLET; e.currentTarget.style.boxShadow = `0 0 0 3px ${VIOLET}18`; }}
                  onBlur={(e)  => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.boxShadow = ""; }}
                />
                <button className="px-4 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ backgroundColor: VIOLET }}>Agregar</button>
              </div>
            </div>
            <div className="space-y-2 mb-5">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Compañeros agregados</p>
              {companions.map((c, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${VIOLET}15`, color: VIOLET }}>{c.name[0]}</div>
                    <span className="text-sm font-medium" style={{ color: CHARCOAL }}>{c.name}</span>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${c.status === "confirmado" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>
                    {c.status === "confirmado" ? "✓ Confirmado" : "Pendiente"}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex gap-2.5 p-3.5 rounded-xl border mb-5" style={{ backgroundColor: "#FFFBEB", borderColor: "#FDE68A" }}>
              <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700 leading-relaxed">Para cuidar la trazabilidad, cada compañero debe confirmar su participación antes de crear la sesión.</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowGroupModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancelar</button>
              <button className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ backgroundColor: VIOLET }}>Crear sesión grupal</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 5 — CALENDAR
// ══════════════════════════════════════════════════════════════════════════════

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

function StudentCalendar() {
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

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 6 — STUDENT PROFILE
// ══════════════════════════════════════════════════════════════════════════════

function StudentProfile() {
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

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 7 — MESSAGES (shared student/teacher)
// ══════════════════════════════════════════════════════════════════════════════

function MessagesScreen({ senderColor, isTeacher }: { senderColor: string; isTeacher: boolean }) {
  const [activeConv, setActiveConv] = useState(0);
  const [message, setMessage] = useState("");

  const studentConvs = [
    {
      name: "Prof. García", role: "Docente · Matemática", time: "10:30", unread: 2, last: "Revisen el ejercicio 3 antes del viernes.",
      msgs: [
        { from: "Prof. García", text: "Hola Sofía, ¿pudiste revisar el ejercicio 3?", time: "09:15", isOther: true },
        { from: "Sofía",        text: "Sí prof, lo estoy terminando ahora.",           time: "09:45", isOther: false },
        { from: "Prof. García", text: "Bien. Revisen el ejercicio 3 antes del viernes.",time: "10:30", isOther: true },
      ],
    },
    {
      name: "Prof. Méndez", role: "Docente · Lengua", time: "Ayer", unread: 0, last: "Muy buen trabajo en la última entrega.",
      msgs: [
        { from: "Prof. Méndez", text: "Muy buen trabajo en la última entrega, Sofía.", time: "Ayer", isOther: true },
        { from: "Sofía",        text: "¡Gracias, profe!",                               time: "Ayer", isOther: false },
      ],
    },
  ];
  const teacherConvs = [
    {
      name: "Sofía Ramírez", role: "Alumna · 1º Año A", time: "09:45", unread: 1, last: "¿Puedo entregar hasta el lunes?",
      msgs: [
        { from: "Sofía", text: "¿Puedo entregar el ejercicio 4 hasta el lunes?", time: "09:45", isOther: true },
      ],
    },
    {
      name: "Tomás Acosta", role: "Alumno · 1º Año A", time: "Ayer", unread: 0, last: "No entiendo la consigna 3.",
      msgs: [
        { from: "Tomás",       text: "Prof, no entiendo bien la consigna 3 de la actividad.",                               time: "Ayer", isOther: true  },
        { from: "Prof. García",text: "Tomás, revisá el ejemplo del cuaderno. Si seguís con dudas, pasá después de clases.", time: "Ayer", isOther: false },
      ],
    },
  ];

  const convs = isTeacher ? teacherConvs : studentConvs;
  const conv = convs[activeConv];

  return (
    <div className="space-y-4">
      {isTeacher && (
        <Card className="p-4 flex items-center justify-between" style={{ backgroundColor: `${VIOLET}06`, borderColor: `${VIOLET}18` }}>
          <div className="flex items-center gap-3">
            <Megaphone size={18} style={{ color: VIOLET }} />
            <div>
              <p className="text-sm font-semibold" style={{ color: CHARCOAL }}>Enviar anuncio a toda la clase</p>
              <p className="text-xs text-gray-500">Todos los alumnos de 1º Año A recibirán el mensaje</p>
            </div>
          </div>
          <button className="px-4 py-2 rounded-xl text-white text-xs font-semibold" style={{ backgroundColor: VIOLET }}>Nuevo anuncio</button>
        </Card>
      )}

      <div className="flex gap-5" style={{ height: isTeacher ? "calc(100vh - 230px)" : "calc(100vh - 160px)" }}>
        <Card className="w-72 shrink-0 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-sm mb-3" style={{ color: CHARCOAL }}>{isTeacher ? "Mensajes de alumnos" : "Mensajes"}</h3>
            <div className="relative">
              <input placeholder="Buscar..." className="w-full pl-8 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-xs focus:outline-none" />
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-hide p-2">
            {convs.map((c, i) => (
              <button
                key={i}
                onClick={() => setActiveConv(i)}
                className="w-full flex items-start gap-3 p-3 rounded-xl text-left transition-colors mb-1 border"
                style={activeConv === i
                  ? { backgroundColor: `${VIOLET}08`, borderColor: `${VIOLET}20` }
                  : { borderColor: "transparent" }
                }
                onMouseEnter={(e) => { if (activeConv !== i) e.currentTarget.style.backgroundColor = "#F9FAFB"; }}
                onMouseLeave={(e) => { if (activeConv !== i) e.currentTarget.style.backgroundColor = ""; }}
              >
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0" style={{ backgroundColor: `${senderColor}18`, color: senderColor }}>
                  {c.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold" style={{ color: CHARCOAL }}>{c.name}</p>
                    <p className="text-[10px] text-gray-400">{c.time}</p>
                  </div>
                  <p className="text-[10px] mb-0.5" style={{ color: senderColor }}>{c.role}</p>
                  <p className="text-xs text-gray-400 truncate">{c.last}</p>
                </div>
                {c.unread > 0 && (
                  <span className="text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shrink-0 mt-1" style={{ backgroundColor: VIOLET }}>
                    {c.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </Card>

        <Card className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-gray-100">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: `${senderColor}18`, color: senderColor }}>
              {conv.name[0]}
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: CHARCOAL }}>{conv.name}</p>
              <p className="text-xs text-gray-400">{conv.role}</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-hide p-5 space-y-4">
            {conv.msgs.map((m, i) => (
              <div key={i} className={`flex ${m.isOther ? "justify-start" : "justify-end"}`}>
                {m.isOther && (
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mr-2 mt-1" style={{ backgroundColor: `${senderColor}18`, color: senderColor }}>
                    {m.from[0]}
                  </div>
                )}
                <div>
                  <div
                    className="px-4 py-3 text-xs leading-relaxed max-w-xs"
                    style={m.isOther
                      ? { backgroundColor: "#F3F4F6", color: CHARCOAL, borderRadius: "0 16px 16px 16px" }
                      : { backgroundColor: VIOLET, color: "white", borderRadius: "16px 0 16px 16px" }
                    }
                  >
                    {m.text}
                  </div>
                  <p className={`text-[10px] text-gray-400 mt-1 ${m.isOther ? "text-left" : "text-right"}`}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribí un mensaje..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none placeholder:text-gray-400"
                style={{ color: CHARCOAL }}
                onFocus={(e) => { e.currentTarget.style.borderColor = VIOLET; e.currentTarget.style.boxShadow = `0 0 0 3px ${VIOLET}18`; }}
                onBlur={(e)  => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.boxShadow = ""; }}
              />
              <button className="p-2.5 rounded-xl text-white" style={{ backgroundColor: VIOLET }}>
                <Send size={17} />
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-2 text-center">Los mensajes son supervisados por el equipo docente</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 8 — TEACHER DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════

function TeacherDashboard({ onNavigate }: { onNavigate: (s: Screen) => void }) {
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

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 9 — TEACHER CLASS DETAIL
// ══════════════════════════════════════════════════════════════════════════════

function TeacherClassDetail({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  const [activeTab, setActiveTab] = useState("alumnos");
  const [filter, setFilter] = useState("todos");
  const tabs = ["Alumnos","Actividades","Entregas","Progreso","Mensajes"];

  const students = [
    { name: "Sofía Ramírez",    init: "S", progress: 78, acts: "12/15", status: "ok",        risk: false },
    { name: "Tomás Acosta",     init: "T", progress: 46, acts: "7/15",  status: "revisar",   risk: true  },
    { name: "Martina Castillo", init: "M", progress: 92, acts: "14/15", status: "excelente", risk: false },
    { name: "Lucas Pérez",      init: "L", progress: 31, acts: "4/15",  status: "atrasado",  risk: true  },
    { name: "Valentina Morales",init: "V", progress: 67, acts: "10/15", status: "ok",        risk: false },
    { name: "Agustín López",    init: "A", progress: 55, acts: "8/15",  status: "pendiente", risk: false },
  ];

  const heatmap = [
    ["done","done","done","done","current","pending","pending"],
    ["done","done","pending","pending","locked","locked","locked"],
    ["done","done","done","done","done","done","pending"],
    ["done","pending","locked","locked","locked","locked","locked"],
    ["done","done","done","pending","pending","locked","locked"],
    ["done","done","pending","pending","locked","locked","locked"],
  ];
  const sNames = ["Sofía R.","Tomás A.","Martina C.","Lucas P.","Valentina M.","Agustín L."];
  const aNames = ["A1","A2","A3","A4","A5","A6","A7"];
  const hColor: Record<string, string> = { done: VIOLET, current: ORANGE, pending: "#FDE68A", locked: "#F3F4F6" };
  const hIcon: Record<string, React.ReactNode> = {
    done: <CheckCircle size={12} className="text-white" />,
    current: <Play size={12} className="text-white" />,
    pending: <Clock size={12} style={{ color: "#92400E" }} />,
    locked: <Lock size={12} style={{ color: "#D1D5DB" }} />,
  };

  return (
    <div className="space-y-5">
      <Card className="p-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: CHARCOAL }}>1º Año A — Matemática</h2>
          <p className="text-sm text-gray-400 mt-0.5">6 alumnos · 15 actividades · Prof. García</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"><Download size={15} /> Exportar</button>
          <button onClick={() => onNavigate("teacher-create-activity")} className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold" style={{ backgroundColor: VIOLET }}>
            <Plus size={15} /> Nueva actividad
          </button>
        </div>
      </Card>

      <div className="flex gap-1 bg-white rounded-xl p-1 border border-black/5 shadow-sm w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={activeTab === tab.toLowerCase() ? { backgroundColor: VIOLET, color: "white" } : { color: "#6B7280" }}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "alumnos" && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {["Todos","Atrasados","Pendientes","Completados"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f.toLowerCase())}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors border"
                style={filter === f.toLowerCase()
                  ? { backgroundColor: CHARCOAL, color: "white", borderColor: CHARCOAL }
                  : { backgroundColor: "white", color: "#374151", borderColor: "#E5E7EB" }
                }
              >
                {f}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {students.map((s, i) => (
              <Card key={i} className="p-5" style={s.risk ? { borderLeft: "4px solid #F87171" } : {}}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: `${VIOLET}15`, color: VIOLET }}>{s.init}</div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: CHARCOAL }}>{s.name}</p>
                      <p className="text-xs text-gray-400">{s.acts} actividades</p>
                    </div>
                  </div>
                  <StatusPill status={s.status} />
                </div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-500">Avance</span>
                  <span className="text-xs font-bold" style={{ color: VIOLET }}>{s.progress}%</span>
                </div>
                <ProgressBar value={s.progress} />
                <button onClick={() => onNavigate("teacher-correction")} className="mt-3 w-full py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50">
                  Ver entregas
                </button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === "progreso" && (
        <Card className="p-6 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-5" style={{ color: CHARCOAL }}>Mapa de progreso por actividad</h3>
          <div className="min-w-max">
            <div className="flex items-center gap-1 mb-2 ml-24">
              {aNames.map((a) => <div key={a} className="w-8 text-center text-xs font-semibold text-gray-500">{a}</div>)}
            </div>
            {heatmap.map((row, ri) => (
              <div key={ri} className="flex items-center gap-1 mb-1.5">
                <div className="w-24 text-xs text-gray-600 font-medium truncate">{sNames[ri]}</div>
                {row.map((cell, ci) => (
                  <div key={ci} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: hColor[cell] }}>
                    {hIcon[cell]}
                  </div>
                ))}
              </div>
            ))}
            <div className="flex gap-4 mt-5">
              {[{ color: VIOLET, label: "Completado" },{ color: ORANGE, label: "En progreso" },{ color: "#FDE68A", label: "Pendiente" },{ color: "#F3F4F6", label: "Bloqueado" }].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: l.color, border: l.color === "#F3F4F6" ? "1px solid #E5E7EB" : undefined }} />
                  <span className="text-xs text-gray-500">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {activeTab !== "alumnos" && activeTab !== "progreso" && (
        <Card className="p-16 text-center">
          <p className="text-gray-400 text-sm">Contenido de la pestaña "{tabs.find(t => t.toLowerCase() === activeTab)}" disponible.</p>
        </Card>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 10 — ACTIVITY CREATION
// ══════════════════════════════════════════════════════════════════════════════

function TeacherCreateActivity() {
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

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 11 — CORRECTION
// ══════════════════════════════════════════════════════════════════════════════

function TeacherCorrection() {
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

// ══════════════════════════════════════════════════════════════════════════════
// SCREEN 12 — ADMIN DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════

function AdminDashboard() {
  const [section, setSection] = useState("usuarios");
  const stats = [
    { label: "Total alumnos",    val: "248", Icon: Users,         color: VIOLET,    bg: `${VIOLET}10` },
    { label: "Docentes activos", val: "18",  Icon: GraduationCap, color: ORANGE,    bg: `${ORANGE}10` },
    { label: "Clases activas",   val: "12",  Icon: BookOpen,      color: "#0284C7", bg: "#E0F2FE"     },
    { label: "Avance promedio",  val: "64%", Icon: TrendingUp,    color: "#059669", bg: "#D1FAE5"     },
  ];
  const users = [
    { name: "Sofía Ramírez", email: "sofia@escuela.edu.ar",  role: "Alumna",  cls: "1º A",      active: true  },
    { name: "Tomás Acosta",  email: "tomas@escuela.edu.ar",  role: "Alumno",  cls: "1º A",      active: true  },
    { name: "Prof. García",  email: "garcia@escuela.edu.ar", role: "Docente", cls: "1º A, 2º B",active: true  },
    { name: "Prof. Méndez",  email: "mendez@escuela.edu.ar", role: "Docente", cls: "1º A, 3º C",active: true  },
    { name: "Lucas Pérez",   email: "lucas@escuela.edu.ar",  role: "Alumno",  cls: "1º A",      active: false },
  ];
  const classes = [
    { name: "1º Año A", subj: "Matemática", teacher: "Prof. García", count: 28, progress: 72 },
    { name: "2º Año B", subj: "Matemática", teacher: "Prof. García", count: 25, progress: 58 },
    { name: "1º Año A", subj: "Lengua",     teacher: "Prof. Méndez", count: 28, progress: 81 },
    { name: "3º Año C", subj: "Tecnología", teacher: "Prof. Torres", count: 22, progress: 45 },
  ];
  const sections = ["usuarios","clases","docentes","permisos","reportes"];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ color: CHARCOAL }}>Panel de administración</h2>
          <p className="text-sm text-gray-400 mt-0.5">Escuela Secundaria N° 14 · Ciclo 2025</p>
        </div>
        <div className="flex gap-2">
          {[{ label: "Crear usuario", Icon: UserPlus, primary: false },{ label: "Asignar docente", Icon: GraduationCap, primary: false },{ label: "Crear clase", Icon: Plus, primary: true }].map((b) => (
            <button
              key={b.label}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
              style={b.primary ? { backgroundColor: VIOLET, color: "white" } : { border: "1px solid #E5E7EB", backgroundColor: "white", color: CHARCOAL }}
            >
              <b.Icon size={15} /> {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: s.bg }}>
              <s.Icon size={22} style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-xl font-bold" style={{ color: CHARCOAL }}>{s.val}</p>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex gap-1 bg-white rounded-xl p-1 border border-black/5 shadow-sm w-fit">
        {sections.map((s) => (
          <button
            key={s}
            onClick={() => setSection(s)}
            className="px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all"
            style={section === s ? { backgroundColor: CHARCOAL, color: "white" } : { color: "#6B7280" }}
          >
            {s}
          </button>
        ))}
      </div>

      {section === "usuarios" && (
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-sm" style={{ color: CHARCOAL }}>Usuarios del sistema</h3>
            <div className="relative">
              <input placeholder="Buscar usuario..." className="pl-8 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-xs focus:outline-none w-48" />
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          <table className="w-full">
            <thead><tr className="bg-gray-50">{["Nombre","Email","Rol","Clase/s","Estado","Acciones"].map((h) => (<th key={h} className="text-left text-xs font-semibold text-gray-500 px-5 py-3">{h}</th>))}</tr></thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: u.role === "Docente" ? `${ORANGE}18` : `${VIOLET}15`, color: u.role === "Docente" ? ORANGE : VIOLET }}>{u.name[0]}</div>
                      <span className="text-sm font-medium" style={{ color: CHARCOAL }}>{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-gray-500">{u.email}</td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full border" style={u.role === "Docente" ? { backgroundColor: `${ORANGE}10`, color: ORANGE, borderColor: `${ORANGE}25` } : { backgroundColor: `${VIOLET}10`, color: VIOLET, borderColor: `${VIOLET}25` }}>{u.role}</span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-gray-500">{u.cls}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${u.active ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-gray-100 text-gray-500 border-gray-200"}`}>{u.active ? "Activo" : "Inactivo"}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex gap-2">
                      <button className="text-xs font-semibold hover:underline" style={{ color: VIOLET }}>Editar</button>
                      <span className="text-gray-300">·</span>
                      <button className="text-xs font-semibold text-red-500 hover:underline">Desactivar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {section === "clases" && (
        <Card className="overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100"><h3 className="font-semibold text-sm" style={{ color: CHARCOAL }}>Clases activas</h3></div>
          <table className="w-full">
            <thead><tr className="bg-gray-50">{["Clase","Materia","Docente","Alumnos","Avance","Acciones"].map((h) => (<th key={h} className="text-left text-xs font-semibold text-gray-500 px-5 py-3">{h}</th>))}</tr></thead>
            <tbody>
              {classes.map((c, i) => (
                <tr key={i} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3.5 text-sm font-medium" style={{ color: CHARCOAL }}>{c.name}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{c.subj}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{c.teacher}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{c.count}</td>
                  <td className="px-5 py-3.5"><div className="flex items-center gap-2"><div className="w-24"><ProgressBar value={c.progress} /></div><span className="text-xs font-bold" style={{ color: VIOLET }}>{c.progress}%</span></div></td>
                  <td className="px-5 py-3.5"><button className="text-xs font-semibold hover:underline" style={{ color: VIOLET }}>Ver detalle</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {section !== "usuarios" && section !== "clases" && (
        <Card className="p-16 text-center">
          <Shield size={32} className="mx-auto mb-3" style={{ color: "#E5E7EB" }} />
          <p className="text-gray-400 text-sm capitalize">Sección "{section}" disponible próximamente.</p>
        </Card>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════════════════════════════

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [role, setRole]     = useState<Role>("alumno");

  function handleLogin(r: Role) {
    setRole(r);
    setScreen(r === "alumno" ? "student-dashboard" : r === "docente" ? "teacher-dashboard" : "admin-dashboard");
  }

  const navigate = (s: Screen) => setScreen(s);

  if (screen === "login") return <LoginScreen onLogin={handleLogin} />;

  type Cfg = { title: string; subtitle?: string; userInitial?: string };
  const configs: Record<Screen, Cfg> = {
    login:                     { title: "" },
    "student-dashboard":       { title: "Inicio",                subtitle: "Bienvenida, Sofía",          userInitial: "S" },
    "student-course":          { title: "Matemática — 1º Año A", subtitle: "Prof. García · 15 actividades",userInitial: "S" },
    "student-activity":        { title: "Actividad 3",           subtitle: "Matemática · Unidad 1",       userInitial: "S" },
    "student-messages":        { title: "Mensajes",                                                       userInitial: "S" },
    "student-calendar":        { title: "Calendario",            subtitle: "Mayo 2025",                   userInitial: "S" },
    "student-profile":         { title: "Mi perfil",             subtitle: "Sofía Ramírez · 1º Año A",   userInitial: "S" },
    "teacher-dashboard":       { title: "Panel docente",         subtitle: "1º Año A — Matemática",       userInitial: "G" },
    "teacher-class-detail":    { title: "Detalle de clase",      subtitle: "1º Año A — Matemática",       userInitial: "G" },
    "teacher-create-activity": { title: "Crear actividad",       subtitle: "Matemática · 1º Año A",       userInitial: "G" },
    "teacher-correction":      { title: "Corrección",            subtitle: "Sofía Ramírez · Actividad 3", userInitial: "G" },
    "teacher-messages":        { title: "Mensajes",                                                       userInitial: "G" },
    "admin-dashboard":         { title: "Administración",        subtitle: "Escuela Secundaria N° 14",    userInitial: "A" },
  };

  const cfg = configs[screen];

  function renderScreen() {
    switch (screen) {
      case "student-dashboard":       return <StudentDashboard   onNavigate={navigate} />;
      case "student-course":          return <StudentCourseView  onNavigate={navigate} />;
      case "student-activity":        return <StudentActivity    onNavigate={navigate} />;
      case "student-messages":        return <MessagesScreen senderColor={VIOLET} isTeacher={false} />;
      case "student-calendar":        return <StudentCalendar />;
      case "student-profile":         return <StudentProfile />;
      case "teacher-dashboard":       return <TeacherDashboard   onNavigate={navigate} />;
      case "teacher-class-detail":    return <TeacherClassDetail onNavigate={navigate} />;
      case "teacher-create-activity": return <TeacherCreateActivity />;
      case "teacher-correction":      return <TeacherCorrection />;
      case "teacher-messages":        return <MessagesScreen senderColor={ORANGE} isTeacher={true} />;
      case "admin-dashboard":         return <AdminDashboard />;
      default:                        return null;
    }
  }

  return (
    <AppLayout
      role={role}
      screen={screen}
      onNavigate={navigate}
      topBarTitle={cfg.title}
      topBarSubtitle={cfg.subtitle}
      userInitial={cfg.userInitial}
    >
      {renderScreen()}
    </AppLayout>
  );
}
