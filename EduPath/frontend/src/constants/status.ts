// src/constants/status.ts

// Configuración visual de los estados.
// StatusPill usa este objeto para decidir color, texto y borde.

export const statusConfig: Record<
  string,
  { bg: string; text: string; label: string; border: string }
> = {
  pendiente: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    label: "Pendiente",
    border: "border-amber-200",
  },
  entregado: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    label: "Entregado",
    border: "border-blue-200",
  },
  aprobado: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    label: "Aprobado",
    border: "border-emerald-200",
  },
  rehacer: {
    bg: "bg-red-50",
    text: "text-red-700",
    label: "Rehacer",
    border: "border-red-200",
  },
  incompleto: {
    bg: "bg-orange-50",
    text: "text-orange-700",
    label: "Incompleto",
    border: "border-orange-200",
  },
  atrasado: {
    bg: "bg-red-100",
    text: "text-red-800",
    label: "Atrasado",
    border: "border-red-300",
  },
  ok: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    label: "OK",
    border: "border-emerald-200",
  },
  excelente: {
    bg: "bg-violet-50",
    text: "text-violet-700",
    label: "Excelente",
    border: "border-violet-200",
  },
  revisar: {
    bg: "bg-orange-50",
    text: "text-orange-700",
    label: "Revisar",
    border: "border-orange-200",
  },
};