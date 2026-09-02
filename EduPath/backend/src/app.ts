import express from "express";
import cors from "cors";

import { env } from "./config/env";
import { apiRoutes } from "./routes";
import { notFoundMiddleware } from "./middlewares/notFoundMiddleware";
import { errorMiddleware } from "./middlewares/errorMiddleware";

// app representa la aplicación Express.
// Acá se configuran middlewares, rutas y manejo de errores.
const app = express();

// Permite que el frontend pueda hacer pedidos al backend.
app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true
  })
);

// Permite recibir JSON en el body de las requests.
// Ejemplo: email y password en un login.
app.use(express.json());

// Todas las rutas principales empiezan con /api.
app.use("/api", apiRoutes);

// Si ninguna ruta coincide, responde 404.
app.use(notFoundMiddleware);

// Si ocurre un error en una ruta, pasa por este middleware.
app.use(errorMiddleware);

export default app;

// Acá está la configuración principal del backend. Express permite usar middlewares a nivel de aplicación, como express.json() o cors(), antes de llegar a las rutas.