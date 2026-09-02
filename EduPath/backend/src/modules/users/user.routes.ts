import { Router } from "express";
import { getCurrentUser } from "./user.controller";
import { asyncHandler } from "../../utils/asyncHandler";

export const userRoutes = Router();

// Devuelve el usuario actual simulado.
userRoutes.get("/me", asyncHandler(getCurrentUser));