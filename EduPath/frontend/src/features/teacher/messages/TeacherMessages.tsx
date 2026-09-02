// src/features/teacher/messages/TeacherMessages.tsx

import { ORANGE } from "../../../constants/colors";
import { MessagesScreen } from "../../../shared/messages";

// Pantalla de mensajes para el docente.
// Usa el mismo componente compartido, pero habilita el bloque de anuncio docente.
export function TeacherMessages() {
  return <MessagesScreen senderColor={ORANGE} isTeacher={true} />;
}