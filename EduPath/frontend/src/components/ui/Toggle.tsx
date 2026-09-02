// src/components/ui/Toggle.tsx

import { VIOLET } from "../../constants/colors";

type ToggleProps = {
  checked: boolean;
  onChange: (value: boolean) => void;
};

// Interruptor visual reutilizable.
// Se usa en configuración de actividades: trabajo grupal, desbloqueo secuencial, etc.
export function Toggle({ checked, onChange }: ToggleProps) {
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