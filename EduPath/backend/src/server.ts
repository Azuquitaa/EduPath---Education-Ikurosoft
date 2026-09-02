import app from "./app";
import { env } from "./config/env";

// server.ts es el archivo que realmente levanta el servidor.
// app.ts configura la aplicación.
// server.ts la pone a escuchar en un puerto.

app.listen(env.PORT, () => {
  console.log(`EduPath API running on http://localhost:${env.PORT}`);
});

// app.ts    → configura Express.
// server.ts → prende el servidor.

// Separarlo así es más prolijo y después facilita testing.