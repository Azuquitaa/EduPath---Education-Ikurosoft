import type { Request, Response } from "express";

// Este login todavía es simulado.
// Sirve para probar que frontend y backend puedan comunicarse.
export async function login(req: Request, res: Response) {
  const { email, password, role } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email y contraseña son obligatorios"
    });
  }

  const selectedRole = role ?? "STUDENT";

  return res.json({
    success: true,
    message: "Login simulado correcto",
    data: {
      token: "mock-token-edupath",
      user: {
        id: "user_001",
        firstName: selectedRole === "TEACHER" ? "Prof." : "Sofía",
        lastName: selectedRole === "TEACHER" ? "García" : "Ramírez",
        email,
        role: selectedRole
      }
    }
  });
}

export async function logout(_req: Request, res: Response) {
  return res.json({
    success: true,
    message: "Logout simulado correcto"
  });
}

// Por ahora este login no es seguro ni real. Es una prueba de conexión. En el próximo paso real de autenticación vamos a agregar:

// usuarios en base de datos
// contraseñas encriptadas
// bcrypt
// JWT
// rutas protegidas
// roles reales