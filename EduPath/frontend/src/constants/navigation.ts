// src/constants/navigation.ts

import {
  Home,
  BookOpen,
  CheckSquare,
  MessageSquare,
  Calendar,
  User,
  Users,
  FileText,
  Settings,
  GraduationCap,
  Shield,
  BarChart2,
} from "lucide-react";

import type { Screen } from "../types/screen";

export const studentNav = [
  { icon: Home, label: "Inicio", target: "student-dashboard" as Screen },
  { icon: BookOpen, label: "Mis cursos", target: "student-course" as Screen },
  { icon: CheckSquare, label: "Actividades", target: "student-activity" as Screen },
  { icon: MessageSquare, label: "Mensajes", target: "student-messages" as Screen, badge: 3 },
  { icon: Calendar, label: "Calendario", target: "student-calendar" as Screen },
  { icon: User, label: "Perfil", target: "student-profile" as Screen },
];

export const teacherNav = [
  { icon: Home, label: "Panel", target: "teacher-dashboard" as Screen },
  { icon: Users, label: "Mis clases", target: "teacher-class-detail" as Screen },
  { icon: CheckSquare, label: "Actividades", target: "teacher-create-activity" as Screen },
  { icon: FileText, label: "Entregas", target: "teacher-correction" as Screen },
  { icon: MessageSquare, label: "Mensajes", target: "teacher-messages" as Screen, badge: 8 },
  { icon: Settings, label: "Configuración", target: "teacher-dashboard" as Screen },
];

export const adminNav = [
  { icon: Home, label: "Dashboard", target: "admin-dashboard" as Screen },
  { icon: Users, label: "Usuarios", target: "admin-dashboard" as Screen },
  { icon: BookOpen, label: "Clases", target: "admin-dashboard" as Screen },
  { icon: GraduationCap, label: "Docentes", target: "admin-dashboard" as Screen },
  { icon: Shield, label: "Permisos", target: "admin-dashboard" as Screen },
  { icon: BarChart2, label: "Reportes", target: "admin-dashboard" as Screen },
];