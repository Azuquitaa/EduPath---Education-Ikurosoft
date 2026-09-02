// src/shared/messages/MessagesScreen.tsx

import { useState } from "react";
import { Megaphone, Search, Send } from "lucide-react";

import { Card } from "../../components/ui";
import { CHARCOAL, VIOLET } from "../../constants/colors";

type ChatMessage = {
  from: string;
  text: string;
  time: string;
  isOther: boolean;
};

type Conversation = {
  name: string;
  role: string;
  time: string;
  unread: number;
  last: string;
  msgs: ChatMessage[];
};

type MessagesScreenProps = {
  senderColor: string;
  isTeacher: boolean;
};

// Pantalla compartida de mensajes.
// Se usa para alumno y docente.
// La diferencia entre una vista y otra se controla con:
// - senderColor: color principal de avatares y etiquetas.
// - isTeacher: muestra opciones docentes, como enviar anuncio.
export function MessagesScreen({ senderColor, isTeacher }: MessagesScreenProps) {
  const [activeConv, setActiveConv] = useState(0);
  const [message, setMessage] = useState("");

  const studentConvs: Conversation[] = [
    {
      name: "Prof. García",
      role: "Docente · Matemática",
      time: "10:30",
      unread: 2,
      last: "Revisen el ejercicio 3 antes del viernes.",
      msgs: [
        {
          from: "Prof. García",
          text: "Hola Sofía, ¿pudiste revisar el ejercicio 3?",
          time: "09:15",
          isOther: true,
        },
        {
          from: "Sofía",
          text: "Sí prof, lo estoy terminando ahora.",
          time: "09:45",
          isOther: false,
        },
        {
          from: "Prof. García",
          text: "Bien. Revisen el ejercicio 3 antes del viernes.",
          time: "10:30",
          isOther: true,
        },
      ],
    },
    {
      name: "Prof. Méndez",
      role: "Docente · Lengua",
      time: "Ayer",
      unread: 0,
      last: "Muy buen trabajo en la última entrega.",
      msgs: [
        {
          from: "Prof. Méndez",
          text: "Muy buen trabajo en la última entrega, Sofía.",
          time: "Ayer",
          isOther: true,
        },
        {
          from: "Sofía",
          text: "¡Gracias, profe!",
          time: "Ayer",
          isOther: false,
        },
      ],
    },
  ];

  const teacherConvs: Conversation[] = [
    {
      name: "Sofía Ramírez",
      role: "Alumna · 1º Año A",
      time: "09:45",
      unread: 1,
      last: "¿Puedo entregar hasta el lunes?",
      msgs: [
        {
          from: "Sofía",
          text: "¿Puedo entregar el ejercicio 4 hasta el lunes?",
          time: "09:45",
          isOther: true,
        },
      ],
    },
    {
      name: "Tomás Acosta",
      role: "Alumno · 1º Año A",
      time: "Ayer",
      unread: 0,
      last: "No entiendo la consigna 3.",
      msgs: [
        {
          from: "Tomás",
          text: "Prof, no entiendo bien la consigna 3 de la actividad.",
          time: "Ayer",
          isOther: true,
        },
        {
          from: "Prof. García",
          text: "Tomás, revisá el ejemplo del cuaderno. Si seguís con dudas, pasá después de clases.",
          time: "Ayer",
          isOther: false,
        },
      ],
    },
  ];

  const convs = isTeacher ? teacherConvs : studentConvs;
  const conv = convs[activeConv] ?? convs[0];

  return (
    <div className="space-y-4">
      {/* Este bloque aparece solamente para docentes */}
      {isTeacher && (
        <Card
          className="p-4 flex items-center justify-between"
          style={{
            backgroundColor: `${VIOLET}06`,
            borderColor: `${VIOLET}18`,
          }}
        >
          <div className="flex items-center gap-3">
            <Megaphone size={18} style={{ color: VIOLET }} />

            <div>
              <p className="text-sm font-semibold" style={{ color: CHARCOAL }}>
                Enviar anuncio a toda la clase
              </p>

              <p className="text-xs text-gray-500">
                Todos los alumnos de 1º Año A recibirán el mensaje
              </p>
            </div>
          </div>

          <button
            className="px-4 py-2 rounded-xl text-white text-xs font-semibold"
            style={{ backgroundColor: VIOLET }}
          >
            Nuevo anuncio
          </button>
        </Card>
      )}

      <div
        className="flex gap-5"
        style={{
          height: isTeacher ? "calc(100vh - 230px)" : "calc(100vh - 160px)",
        }}
      >
        {/* Lista de conversaciones */}
        <Card className="w-72 shrink-0 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3
              className="font-semibold text-sm mb-3"
              style={{ color: CHARCOAL }}
            >
              {isTeacher ? "Mensajes de alumnos" : "Mensajes"}
            </h3>

            <div className="relative">
              <input
                placeholder="Buscar..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-xs focus:outline-none"
              />

              <Search
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-hide p-2">
            {convs.map((c, index) => {
              const isActive = activeConv === index;

              return (
                <button
                  key={c.name}
                  onClick={() => setActiveConv(index)}
                  className="w-full flex items-start gap-3 p-3 rounded-xl text-left transition-colors mb-1 border"
                  style={
                    isActive
                      ? {
                          backgroundColor: `${VIOLET}08`,
                          borderColor: `${VIOLET}20`,
                        }
                      : {
                          borderColor: "transparent",
                        }
                  }
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                    style={{
                      backgroundColor: `${senderColor}18`,
                      color: senderColor,
                    }}
                  >
                    {c.name[0]}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p
                        className="text-xs font-semibold"
                        style={{ color: CHARCOAL }}
                      >
                        {c.name}
                      </p>

                      <p className="text-[10px] text-gray-400">{c.time}</p>
                    </div>

                    <p
                      className="text-[10px] mb-0.5"
                      style={{ color: senderColor }}
                    >
                      {c.role}
                    </p>

                    <p className="text-xs text-gray-400 truncate">{c.last}</p>
                  </div>

                  {c.unread > 0 && (
                    <span
                      className="text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shrink-0 mt-1"
                      style={{ backgroundColor: VIOLET }}
                    >
                      {c.unread}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Conversación activa */}
        <Card className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-gray-100">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
              style={{
                backgroundColor: `${senderColor}18`,
                color: senderColor,
              }}
            >
              {conv.name[0]}
            </div>

            <div>
              <p className="text-sm font-semibold" style={{ color: CHARCOAL }}>
                {conv.name}
              </p>

              <p className="text-xs text-gray-400">{conv.role}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-hide p-5 space-y-4">
            {conv.msgs.map((m, index) => (
              <div
                key={`${m.from}-${index}`}
                className={`flex ${m.isOther ? "justify-start" : "justify-end"}`}
              >
                {m.isOther && (
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mr-2 mt-1"
                    style={{
                      backgroundColor: `${senderColor}18`,
                      color: senderColor,
                    }}
                  >
                    {m.from[0]}
                  </div>
                )}

                <div>
                  <div
                    className="px-4 py-3 text-xs leading-relaxed max-w-xs"
                    style={
                      m.isOther
                        ? {
                            backgroundColor: "#F3F4F6",
                            color: CHARCOAL,
                            borderRadius: "0 16px 16px 16px",
                          }
                        : {
                            backgroundColor: VIOLET,
                            color: "white",
                            borderRadius: "16px 0 16px 16px",
                          }
                    }
                  >
                    {m.text}
                  </div>

                  <p
                    className={`text-[10px] text-gray-400 mt-1 ${
                      m.isOther ? "text-left" : "text-right"
                    }`}
                  >
                    {m.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input inferior */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Escribí un mensaje..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none placeholder:text-gray-400"
                style={{ color: CHARCOAL }}
              />

              <button
                className="p-2.5 rounded-xl text-white"
                style={{ backgroundColor: VIOLET }}
              >
                <Send size={17} />
              </button>
            </div>

            <p className="text-[10px] text-gray-400 mt-2 text-center">
              Los mensajes son supervisados por el equipo docente
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}