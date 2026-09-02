import dotenv from "dotenv";
import { z } from "zod";

// Carga las variables del archivo .env dentro de process.env.
dotenv.config();

// Define qué variables necesita el backend para funcionar.
const envSchema = z.object({
  PORT: z.coerce.number().default(4000),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  FRONTEND_URL: z.string().url()
});

// Valida process.env.
// Si falta una variable importante, el backend no arranca y avisa
export const env = envSchema.parse(process.env);