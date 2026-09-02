import type { Request, Response } from "express";

// Cursos simulados.
// Luego esta información vendrá desde PostgreSQL.
export async function getMyCourses(_req: Request, res: Response) {
  return res.json({
    success: true,
    data: [
      {
        id: "course_math_1",
        name: "Matemática",
        teacher: "Prof. García",
        progress: 78,
        color: "#6D28D9"
      },
      {
        id: "course_lengua_1",
        name: "Lengua",
        teacher: "Prof. Méndez",
        progress: 52,
        color: "#F97316"
      },
      {
        id: "course_tech_1",
        name: "Tecnología",
        teacher: "Prof. Torres",
        progress: 64,
        color: "#0EA5E9"
      }
    ]
  });
}