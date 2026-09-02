// src/components/ui/StatusPill.tsx

import { statusConfig } from "../../constants/status";

type StatusPillProps = {
  status: string;
};

// Muestra una etiqueta visual de estado.
// Ejemplo: Aprobado, Pendiente, Rehacer, Atrasado.
export function StatusPill({ status }: StatusPillProps) {
  const cfg = statusConfig[status.toLowerCase()] ?? statusConfig.pendiente;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cfg.bg} ${cfg.text} ${cfg.border}`}
    >
      {cfg.label}
    </span>
  );
}