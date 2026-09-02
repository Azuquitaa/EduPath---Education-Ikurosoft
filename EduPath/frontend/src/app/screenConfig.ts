// src/app/screenConfig.ts

import type { Screen } from "../types/screen";

type ScreenConfig = {
  title: string;
  subtitle?: string;
  userInitial?: string;
};

// Define qué título aparece en la barra superior
// según la pantalla actual.
export const screenConfig: Record<Screen, ScreenConfig> = {
  login: {
    title: "",
  },

  "student-dashboard": {
    title: "Inicio",
    subtitle: "Bienvenida, Sofía",
    userInitial: "S",
  },

  "student-course": {
    title: "Matemática — 1º Año A",
    subtitle: "Prof. García · 15 actividades",
    userInitial: "S",
  },

  "student-activity": {
    title: "Actividad 3",
    subtitle: "Matemática · Unidad 1",
    userInitial: "S",
  },

  "student-messages": {
    title: "Mensajes",
    userInitial: "S",
  },

  "student-calendar": {
    title: "Calendario",
    subtitle: "Mayo 2025",
    userInitial: "S",
  },

  "student-profile": {
    title: "Mi perfil",
    subtitle: "Sofía Ramírez · 1º Año A",
    userInitial: "S",
  },

  "teacher-dashboard": {
    title: "Panel docente",
    subtitle: "1º Año A — Matemática",
    userInitial: "G",
  },

  "teacher-class-detail": {
    title: "Detalle de clase",
    subtitle: "1º Año A — Matemática",
    userInitial: "G",
  },

  "teacher-create-activity": {
    title: "Crear actividad",
    subtitle: "Matemática · 1º Año A",
    userInitial: "G",
  },

  "teacher-correction": {
    title: "Corrección",
    subtitle: "Sofía Ramírez · Actividad 3",
    userInitial: "G",
  },

  "teacher-messages": {
    title: "Mensajes",
    userInitial: "G",
  },

  "admin-dashboard": {
    title: "Administración",
    subtitle: "Escuela Secundaria N° 14",
    userInitial: "A",
  },
};