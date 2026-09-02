// src/main.tsx

import React from "react";
import ReactDOM from "react-dom/client";

import App from "./app/App";
import "./styles/index.css";

// Punto de entrada de React.
// Busca el div con id="root" en index.html y monta la app.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);