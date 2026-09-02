import { Router } from "express";

import { authRoutes } from "../modules/auth/auth.routes";
import { userRoutes } from "../modules/users/user.routes";
import { courseRoutes } from "../modules/courses/course.routes";

// Router principal de la API.
// Desde acá se conectan todos los módulos del backend.
export const apiRoutes = Router();

// Ruta simple para comprobar si el backend está funcionando.
apiRoutes.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    app: "EduPath API",
    message: "Backend funcionando correctamente"
  });
});

// Rutas por módulo.
apiRoutes.use("/auth", authRoutes);
apiRoutes.use("/users", userRoutes);
apiRoutes.use("/courses", courseRoutes);

// Esto genera estas rutas:

// GET  /api/health
// POST /api/auth/login
// POST /api/auth/logout
// GET  /api/users/me
// GET  /api/courses/my