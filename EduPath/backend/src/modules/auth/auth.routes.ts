import { Router } from "express";
import { login, logout } from "./auth.controller";
import { asyncHandler } from "../../utils/asyncHandler";

export const authRoutes = Router();

// Login simulado.
// Después se conectará con base de datos, bcrypt y JWT.
authRoutes.post("/login", asyncHandler(login));

// Logout simulado.
// Más adelante puede limpiar cookies o invalidar tokens.
authRoutes.post("/logout", asyncHandler(logout));