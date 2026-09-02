// src/app/App.tsx

import { useState } from "react";

import { AppLayout } from "../layout/AppLayout";
import { LoginScreen } from "../features/auth";
import { renderScreen } from "./renderScreen";
import { screenConfig } from "./screenConfig";

import type { Role } from "../types/role";
import type { Screen } from "../types/screen";

// App es el componente raíz.
// Su responsabilidad principal es:
// 1. Saber qué rol está usando la app.
// 2. Saber qué pantalla se está mostrando.
// 3. Renderizar LoginScreen o el layout interno.
// 4. Delegar cada pantalla a renderScreen().
export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [role, setRole] = useState<Role>("alumno");

  // Simula login según rol.
  // Más adelante esta función llamará al backend.
  function handleLogin(selectedRole: Role) {
    setRole(selectedRole);

    if (selectedRole === "alumno") {
      setScreen("student-dashboard");
    }

    if (selectedRole === "docente") {
      setScreen("teacher-dashboard");
    }

    if (selectedRole === "admin") {
      setScreen("admin-dashboard");
    }
  }

  // Función central para cambiar de pantalla.
  // Se pasa a Sidebar y a las pantallas internas.
  function navigate(nextScreen: Screen) {
    setScreen(nextScreen);
  }

  // Si todavía estamos en login, mostramos solo la pantalla de login.
  // No mostramos sidebar ni topbar.
  if (screen === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Configuración visual de la pantalla actual.
  const currentScreenConfig = screenConfig[screen];

  return (
    <AppLayout
      role={role}
      screen={screen}
      onNavigate={navigate}
      topBarTitle={currentScreenConfig.title}
      topBarSubtitle={currentScreenConfig.subtitle}
      userInitial={currentScreenConfig.userInitial}
    >
      {renderScreen(screen, navigate)}
    </AppLayout>
  );
}