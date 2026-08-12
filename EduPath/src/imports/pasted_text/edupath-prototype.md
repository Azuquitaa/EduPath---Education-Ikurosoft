Create a high-fidelity, modern, minimalistic educational web platform prototype called “EduPath”.

The product is a school learning platform inspired by the idea of combining an LMS, a student progress tracker, and a controlled learning community. Do not copy Skool’s visual identity. Use it only as functional inspiration: community, classroom, progress, activities, calendar, and communication.

The platform must be designed in Spanish for a school context in Argentina.

GENERAL CONCEPT
EduPath is a web platform where students follow a clear learning path: read, practice, submit, receive feedback, and move forward. Teachers can monitor student progress, correct assignments, give grades, send messages, and manage classes. The platform also includes a special group-work mode where multiple students sitting at the same computer can be added as collaborators using a PIN or confirmation system.

VISUAL STYLE
Create a clean, modern, minimalistic, friendly but not childish interface.

Use this color palette:
- Deep Violet: #6D28D9
- Soft Purple: #A78BFA
- Energy Orange: #F97316
- Light Orange: #FDBA74
- Charcoal: #111827
- Slate Gray: #374151
- Background Gray: #F3F4F6
- White: #FFFFFF

Use rounded cards, soft shadows, clear spacing, simple icons, progress bars, pills/tags for status, and large readable buttons. The interface should feel modern, organized, and easy to use for secondary school students and teachers.

Suggested typography: Inter, Poppins, Aptos, or a similar sans-serif font.

DESIGN SYSTEM
Create a small design system with:
- Primary button
- Secondary button
- Danger/warning button
- Status pills: Pendiente, Entregado, Aprobado, Rehacer, Incompleto, Atrasado
- Progress bar component
- Course card
- Student card
- Activity card
- Message preview card
- Sidebar navigation
- Top navigation bar
- Form inputs
- Modal for group session
- Teacher dashboard KPI cards

MAIN USERS
1. Alumno
The student can:
- Log in
- View courses
- Continue where they left off
- Complete activities
- Submit answers
- See feedback
- See progress
- Join or create a group work session
- Send basic internal messages

2. Docente
The teacher can:
- Log in
- View assigned classes
- See progress by student
- Create courses, units, and activities
- Correct submissions
- Add grades and feedback
- Send messages or announcements
- Review group work sessions

3. Administrador
The admin can:
- Create users
- Assign teachers and students to classes
- Manage permissions
- View general reports

SCREENS TO CREATE

1. Login / Role Selection Screen
Create a welcoming login screen with two role cards:
- Soy alumno
- Soy docente

Include:
- Logo/name: EduPath
- Short tagline: “Una ruta clara para aprender, avanzar y compartir.”
- Email/username input
- Password input
- Login button: “Entrar”
- Modern split layout: left branding panel in dark charcoal with violet/orange accents; right login form on white card.

2. Student Dashboard
Create a dashboard for a student named “Sofía”.

Include:
- Sidebar navigation: Inicio, Mis cursos, Actividades, Mensajes, Calendario, Perfil
- Greeting: “Hola, Sofía”
- Main card: “Continuar donde dejé”
- Current activity: “Actividad 3: Problema de desafío”
- Button: “Continuar”
- Course progress cards:
  - Matemática: 78%
  - Lengua: 52%
  - Tecnología: 64%
- Pending tasks card:
  - Enviar ejercicio 4
  - Leer consigna final
  - Revisar feedback
- Learning path component:
  1. Leer explicación - completado
  2. Práctica rápida - completado
  3. Problema de desafío - actual
  4. Autoevaluación - bloqueada
  5. Cierre - bloqueada
- Messages preview card
- Clean and visual progress indicators.

3. Student Course View
Create a course page for “Matemática - 1º Año A”.

Include:
- Course header
- Overall progress
- Units list:
  - Unidad 1: Números enteros
  - Unidad 2: Fracciones
  - Unidad 3: Proporcionalidad
- Each unit should show progress and number of activities.
- A clear “Continuar unidad” button.
- A right panel with upcoming deadlines and teacher announcements.

4. Guided Activity Screen
Create a screen where the student works on an activity.

Include:
- Breadcrumb: Matemática > Unidad 1 > Actividad 3
- Title: “Actividad 3: Problema de desafío”
- Instructions box
- Example box
- Answer text area
- Attach file button
- Submit button: “Enviar”
- Right-side learning route/progress panel:
  - Leer explicación
  - Práctica rápida
  - Problema de desafío
  - Autoevaluación
  - Cierre
- Use status colors: violet for completed, orange for current, gray for locked.

5. Group Work Mode Modal
Create a modal called “Trabajar con compañeros”.

The modal should include:
- Explanation: “Agregá compañeros que están trabajando en esta misma computadora.”
- Input for student PIN
- Add companion button
- List of added students:
  - Tomás A. - Confirmado
  - Martina C. - Pendiente de confirmación
- Warning message: “Para cuidar la trazabilidad, cada compañero debe confirmar su participación.”
- Buttons:
  - Cancelar
  - Crear sesión grupal

6. Teacher Dashboard
Create a dashboard for a teacher.

Include:
- Header: “Panel docente”
- Class selector: “1º Año A - Matemática”
- KPI cards:
  - Avance promedio: 72%
  - Entregas pendientes: 14
  - Alumnos en riesgo: 3
  - Mensajes sin responder: 8
- Main table: “Seguimiento por alumno”
Columns:
  - Alumno
  - Avance
  - Última entrega
  - Estado
  - Acción
Rows:
  - Sofía R. - 78% - Hoy - OK
  - Tomás A. - 46% - Ayer - Revisar
  - Martina C. - 92% - Hoy - Excelente
  - Lucas P. - 31% - Lunes - Atrasado
  - Valentina M. - 67% - Martes - OK
- Right panel: “Acciones rápidas”
Buttons:
  - Crear actividad
  - Corregir entregas
  - Enviar anuncio
  - Descargar reporte

7. Teacher Class Detail
Create a class detail screen.

Include:
- Class name and subject
- Tabs:
  - Alumnos
  - Actividades
  - Entregas
  - Progreso
  - Mensajes
- Student progress cards
- Filters by status: Todos, Atrasados, Pendientes, Completados
- A progress heatmap or simple visual grid showing activity completion.

8. Activity Creation Screen
Create a teacher form to create a new activity.

Include:
- Activity title
- Unit selector
- Activity type selector:
  - Lectura
  - Respuesta abierta
  - Multiple choice
  - Archivo
  - Actividad grupal
- Instructions rich text area
- Points
- Due date
- Toggle: “Desbloquear solo cuando la actividad anterior esté completa”
- Toggle: “Permitir trabajo grupal”
- Buttons:
  - Guardar borrador
  - Publicar actividad

9. Correction / Grading Screen
Create a screen for correcting student submissions.

Include:
- Student name
- Activity title
- Submission date
- Student answer
- Attached file area
- Grade input
- Feedback text area
- Status dropdown:
  - Aprobado
  - Rehacer
  - Incompleto
- Buttons:
  - Guardar devolución
  - Enviar feedback
- Include a small activity history panel.

10. Messaging Screen
Create a simple internal messaging interface.

Include:
- Sidebar with conversations
- Chat area
- Teacher/student labels
- Message composer
- Option to send class announcement
- Keep the chat basic, school-appropriate and controlled.

11. Admin Dashboard
Create a simple admin screen.

Include:
- Users
- Classes
- Teachers
- Students
- Permissions
- Reports
- Buttons:
  - Crear usuario
  - Asignar docente
  - Crear clase
- Use a clean table-based design.

12. Mobile Responsive Preview
Create at least 2 mobile screens:
- Student dashboard mobile
- Activity view mobile

Make sure the design stacks cards vertically, keeps buttons large, and preserves readability.

INTERACTION / PROTOTYPE FLOW
Make the prototype clickable:
- Login button goes to student dashboard.
- “Soy docente” role selection can switch to teacher login/dashboard.
- “Continuar” goes to guided activity screen.
- “Trabajar con compañeros” opens the group work modal.
- Teacher “Corregir entregas” goes to correction screen.
- Teacher “Crear actividad” goes to activity creation screen.
- Sidebar items should feel navigable.

CONTENT STYLE
Use Spanish labels throughout the interface.
Use short, clear, school-friendly language.
Avoid overly technical vocabulary on student screens.
Teacher screens can be more analytical.

IMPORTANT UX PRINCIPLES
- The student should never feel lost.
- The current activity should always be obvious.
- The learning path should show what is completed, current, locked, or pending.
- Teachers should quickly identify who needs help.
- Group work must include validation through PIN or confirmation.
- The platform should feel trustworthy, organized, and safe for school use.

OUTPUT
Generate a polished Figma prototype with:
- High fidelity UI screens
- Component consistency
- Design system elements
- Responsive layout examples
- Clear hierarchy
- Modern educational visual identity