import Header from "./components/Header";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import StudentInfo from "./pages/StudentInfo";
import ProtectedRoute from "./components/ProtectedRoute";
import MyCourses from "./pages/MyCourses";
import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import NotFound from "./pages/NotFound";
import AdminEnrollments from "./pages/AdminEnrollments";
import NewCourse from "./pages/NewCourse";
import Footer from "./components/Footer";
import Lectures from "./pages/Lectures";
import TeacherNewLecture from "./pages/TeacherNewLecture";
import TeacherEditLecture from "./pages/TeacherEditLecture";
import TeacherLectures from "./pages/TeacherLectures";
import TeacherCourses from "./pages/TeacherCourses";

function App() {
  return (
    <div className="app-layout">
      <Header />
      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/enrollments"
            element={
              <ProtectedRoute role="admin">
                <AdminEnrollments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher"
            element={
              <ProtectedRoute role="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/courses"
            element={
              <ProtectedRoute role="teacher">
                <TeacherCourses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/courses/new"
            element={
              <ProtectedRoute role="teacher">
                <NewCourse />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/lectures/new"
            element={
              <ProtectedRoute role="teacher">
                <TeacherNewLecture />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/lectures/:id/edit"
            element={
              <ProtectedRoute role="teacher">
                <TeacherEditLecture />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/lectures"
            element={
              <ProtectedRoute role="teacher">
                <TeacherLectures />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student-info"
            element={
              <ProtectedRoute>
                <StudentInfo />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-courses"
            element={
              <ProtectedRoute>
                <MyCourses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/courses/new"
            element={
              <ProtectedRoute role="admin">
                <NewCourse />
              </ProtectedRoute>
            }
          />
          <Route
            path="/courses/:id/lectures"
            element={
              <ProtectedRoute>
                <Lectures />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
