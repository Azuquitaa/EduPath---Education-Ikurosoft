// src/app/renderScreen.tsx

import type { Screen } from "../types/screen";

import { StudentDashboard } from "../features/student/dashboard/StudentDashboard";
import { StudentCourseView } from "../features/student/course/StudentCourseView";
import { StudentActivity } from "../features/student/activity/StudentActivity";
import { StudentCalendar } from "../features/student/calendar/StudentCalendar";
import { StudentProfile } from "../features/student/profile/StudentProfile";
import { StudentMessages } from "../features/student/messages/StudentMessages";

import { TeacherDashboard } from "../features/teacher/dashboard/TeacherDashboard";
import { TeacherClassDetail } from "../features/teacher/class-detail/TeacherClassDetail";
import { TeacherCreateActivity } from "../features/teacher/create-activity/TeacherCreateActivity";
import { TeacherCorrection } from "../features/teacher/correction/TeacherCorrection";
import { TeacherMessages } from "../features/teacher/messages/TeacherMessages";

import { AdminDashboard } from "../features/admin/dashboard/AdminDashboard";

export function renderScreen(
  screen: Screen,
  navigate: (screen: Screen) => void
) {
  switch (screen) {
    case "student-dashboard":
      return <StudentDashboard onNavigate={navigate} />;

    case "student-course":
      return <StudentCourseView onNavigate={navigate} />;

    case "student-activity":
      return <StudentActivity onNavigate={navigate} />;

    case "student-messages":
      return <StudentMessages />;

    case "student-calendar":
      return <StudentCalendar />;

    case "student-profile":
      return <StudentProfile />;

    case "teacher-dashboard":
      return <TeacherDashboard onNavigate={navigate} />;

    case "teacher-class-detail":
      return <TeacherClassDetail onNavigate={navigate} />;

    case "teacher-create-activity":
      return <TeacherCreateActivity />;

    case "teacher-correction":
      return <TeacherCorrection />;

    case "teacher-messages":
      return <TeacherMessages />;

    case "admin-dashboard":
      return <AdminDashboard />;

    default:
      return null;
  }
}