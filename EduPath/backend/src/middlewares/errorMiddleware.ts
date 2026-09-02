import type { ErrorRequestHandler } from "express";
import { env } from "../config/env";

// Middleware centralizado de errores.
// Todo error importante del backend debería terminar pasando por acá.
export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next
) => {
  console.error(error);

  res.status(500).json({
    success: false,
    message: "Error interno del servidor",

    // En desarrollo mostramos el detalle.
    // En producción no conviene mostrar errores técnicos al usuario.
    ...(env.NODE_ENV === "development"
      ? { detail: error.message }
      : {})
  });
};

// Express tiene una forma especial de manejar errores mediante middlewares con cuatro parámetros: error, req, res y next. La documentación oficial recomienda centralizar este manejo para capturar errores de rutas y middlewares.