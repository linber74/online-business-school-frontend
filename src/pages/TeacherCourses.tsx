import { getTeacherCourses } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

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
      {courses &&
        courses.map((item) => <p key={item.course.id}>{item.course.title}</p>)}
    </main>
  );
}

export default TeacherCourses;
