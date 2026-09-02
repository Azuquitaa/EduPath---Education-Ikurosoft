import type { Request, Response } from "express";

// Se ejecuta cuando el usuario pide una ruta que no existe.
export function notFoundMiddleware(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
  });
}