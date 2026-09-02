// src/features/student/messages/StudentMessages.tsx

import { VIOLET } from "../../../constants/colors";
import { MessagesScreen } from "../../../shared/messages";

// Pantalla de mensajes para el alumno.
// Usa el mismo componente compartido, pero en modo alumno.
export function StudentMessages() {
  return <MessagesScreen senderColor={VIOLET} isTeacher={false} />;
}