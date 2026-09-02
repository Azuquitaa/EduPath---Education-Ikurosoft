// src/components/ui/ProgressBar.tsx

import { VIOLET } from "../../constants/colors";

type ProgressBarProps = {
  value: number;
  color?: string;
  className?: string;
};

// Barra de progreso reutilizable.
// Se usa en cursos, alumnos, unidades y perfil.
export function ProgressBar({
  value,
  color = VIOLET,
  className = "",
}: ProgressBarProps) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div className={`w-full bg-gray-100 rounded-full h-1.5 ${className}`}>
      <div
        className="h-1.5 rounded-full transition-all duration-500"
        style={{
          width: `${safeValue}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
}