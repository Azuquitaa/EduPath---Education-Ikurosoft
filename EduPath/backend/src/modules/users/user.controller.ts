import type { Request, Response } from "express";

// Usuario simulado.
// Más adelante se obtiene a partir del token JWT.
export async function getCurrentUser(_req: Request, res: Response) {
  return res.json({
    success: true,
    data: {
      id: "user_001",
      firstName: "Sofía",
      lastName: "Ramírez",
      email: "sofia@escuela.edu.ar",
      role: "STUDENT",
      classGroup: "1º Año A"
    }
  });
}