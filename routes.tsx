import { createBrowserRouter } from "react-router";

// Auth screens
import Splash from "./screens/auth/Splash";
import LoginForm from "./screens/auth/LoginForm";
import ForgotPassword from "./screens/auth/ForgotPassword";

// Student screens
import StudentDashboard from "./screens/student/Dashboard";
import SubjectPerformance from "./screens/student/SubjectPerformance";
import AdaptiveQuiz from "./screens/student/AdaptiveQuiz";
import QuizResults from "./screens/student/QuizResults";
import StudentAttendance from "./screens/student/Attendance";
import StudentProfile from "./screens/student/Profile";

// Teacher screens
import TeacherDashboard from "./screens/teacher/Dashboard";
import ClassOverview from "./screens/teacher/ClassOverview";
import StudentDetail from "./screens/teacher/StudentDetail";
import AttendanceManagement from "./screens/teacher/AttendanceManagement";
import AssignmentManager from "./screens/teacher/AssignmentManager";
import InterventionSuggestions from "./screens/teacher/InterventionSuggestions";

// Parent screens
import ParentDashboard from "./screens/parent/Dashboard";
import ChildPerformanceReport from "./screens/parent/PerformanceReport";
import MessageTeacher from "./screens/parent/MessageTeacher";

// Admin screens
import AdminDashboard from "./screens/admin/Dashboard";
import RiskHeatmap from "./screens/admin/RiskHeatmap";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Splash,
  },
  {
    path: "/login",
    Component: LoginForm,
  },
  {
    path: "/forgot-password",
    Component: ForgotPassword,
  },
  // Student routes
  {
    path: "/student",
    children: [
      { index: true, Component: StudentDashboard },
      { path: "subject/:subjectId", Component: SubjectPerformance },
      { path: "quiz/:subjectId", Component: AdaptiveQuiz },
      { path: "quiz-results/:quizId", Component: QuizResults },
      { path: "attendance", Component: StudentAttendance },
      { path: "profile", Component: StudentProfile },
    ],
  },
  // Teacher routes
  {
    path: "/teacher",
    children: [
      { index: true, Component: TeacherDashboard },
      { path: "class/:classId", Component: ClassOverview },
      { path: "student/:studentId", Component: StudentDetail },
      { path: "attendance", Component: AttendanceManagement },
      { path: "assignments", Component: AssignmentManager },
      { path: "interventions", Component: InterventionSuggestions },
    ],
  },
  // Parent routes
  {
    path: "/parent",
    children: [
      { index: true, Component: ParentDashboard },
      { path: "report", Component: ChildPerformanceReport },
      { path: "messages", Component: MessageTeacher },
    ],
  },
  // Admin routes
  {
    path: "/admin",
    children: [
      { index: true, Component: AdminDashboard },
      { path: "heatmap", Component: RiskHeatmap },
    ],
  },
]);
