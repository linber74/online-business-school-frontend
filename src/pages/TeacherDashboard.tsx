import { Link } from "react-router-dom";
import "./TeacherDashboard.css";

function TeacherDashboard() {
  return (
    <main className="teacher-dashboard">
      <h2>Teacher area</h2>
      <div className="teacher-dashboard-links">
        <Link className="teacher-dashboard-link" to="/teacher/lectures/new">
          Add lecture
        </Link>
        <Link className="teacher-dashboard-link" to="/teacher/lectures">
          Manage lectures
        </Link>
        <Link className="teacher-dashboard-link" to="/teacher/courses">
          My courses
        </Link>
      </div>
    </main>
  );
}

export default TeacherDashboard;
