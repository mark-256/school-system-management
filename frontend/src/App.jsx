import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Layout from "./components/common/Layout";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

// Admin Pages
import AdminClasses from "./pages/admin/Classes";

// Teacher Pages
import TeacherGrades from "./pages/teacher/Grades";
import TeacherAttendance from "./pages/teacher/Attendance";

// Student Pages
import StudentSchedule from "./pages/student/Schedule";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />

            <Route
              path="/admin/classes"
              element={
                <ProtectedRoute role="admin">
                  <AdminClasses />
                </ProtectedRoute>
              }
            />

            <Route
              path="/teacher/grades"
              element={
                <ProtectedRoute role="teacher">
                  <TeacherGrades />
                </ProtectedRoute>
              }
            />

            <Route
              path="/teacher/attendance"
              element={
                <ProtectedRoute role="teacher">
                  <TeacherAttendance />
                </ProtectedRoute>
              }
            />

            <Route
              path="/student/schedule"
              element={
                <ProtectedRoute role="student">
                  <StudentSchedule />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
