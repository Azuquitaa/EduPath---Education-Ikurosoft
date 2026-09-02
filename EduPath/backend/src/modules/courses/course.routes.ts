import { Router } from "express";
import { getMyCourses } from "./course.controller";
import { asyncHandler } from "../../utils/asyncHandler";

export const courseRoutes = Router();

// Devuelve cursos simulados del usuario.
courseRoutes.get("/my", asyncHandler(getMyCourses));