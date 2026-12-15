import { getTeacherCourses } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";
import { Link } from "react-router-dom";
import "./TeacherCourses.css";

function TeacherCourses() {
  const { user } = useAuth();
  const {
    data: courses,
    loading,
    error,
  } = useFetch(
    () => (user ? getTeacherCourses(user.id) : Promise.resolve([])),
    [user?.id],
  );

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main className="teacher-courses">
      <h2>My courses</h2>
      {courses && courses.length === 0 && (
        <p>You do not teach any courses yet.</p>
      )}
      {courses && courses.length > 0 && (
        <ul className="teacher-courses-list">
          {courses.map((item) => (
            <li key={item.course.id}>
              <div className="teacher-courses-info">
                <h3>{item.course.title}</h3>
                <p>{item.course.code}</p>
              </div>
              <span className="teacher-courses-badge">
                {item.isMain ? "Main teacher" : "Teacher"}
              </span>
              <div className="teacher-courses-actions">
                <Link className="btn" to={`/courses/${item.course.id}`}>
                  View course
                </Link>
                <Link className="btn" to="/teacher/lectures">
                  Manage lectures
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Link className="btn teacher-courses-create" to="/teacher/courses/new">
        Create course
      </Link>
    </main>
  );
}

export default TeacherCourses;
