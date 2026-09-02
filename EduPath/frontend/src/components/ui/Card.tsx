// src/components/ui/Card.tsx

import type { CSSProperties, ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  style?: CSSProperties;
};

// Componente contenedor reutilizable.
// Sirve para paneles, tarjetas, bloques de información y tablas.
export function Card({ children, className = "", onClick, style }: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-black/5 ${
        onClick ? "cursor-pointer hover:shadow-md transition-shadow" : ""
      } ${className}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
}