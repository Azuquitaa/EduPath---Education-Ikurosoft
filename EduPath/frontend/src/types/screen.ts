// Este tipo define todas las pantallas posibles de la app.
// Por ahora usamos navegación interna con useState.
// Más adelante podemos reemplazar esto por React Router.

export type Screen =
  | "login"
  | "student-dashboard"
  | "student-course"
  | "student-activity"
  | "student-messages"
  | "student-calendar"
  | "student-profile"
  | "teacher-dashboard"
  | "teacher-class-detail"
  | "teacher-create-activity"
  | "teacher-correction"
  | "teacher-messages"
  | "admin-dashboard";