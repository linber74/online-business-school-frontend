import { Link, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { getLectures, getMyCourses } from "../api/api";
import "./Lectures.css";
import { useAuth } from "../context/AuthContext";

function Lectures() {
  const { id } = useParams();
  const { user } = useAuth();

  const { data, loading, error } = useFetch(async () => {
    const courseId = Number(id);
    const lectures = await getLectures(courseId);
    const myCourses = user ? await getMyCourses(user.id) : [];
    const enrollment = myCourses.find((item) => item.course.id === courseId);
    return {
      lectures,
      status: enrollment?.status,
      title: enrollment?.course.title,
    };
  }, [id, user?.id]);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  if (!data) {
    return <p>Something went wrong</p>;
  }
  if (data.status !== "Confirmed") {
    return (
      <main className="lectures">
        <h2>Lectures</h2>
        <p>You don't have access to this course yet.</p>
        <Link className="lectures-back" to="/my-courses">Back to My Courses</Link>
      </main>
    );
  }

  if (data.lectures.length === 0) {
    return (
      <main className="lectures">
        <h2>Lectures: {data.title}</h2>
        <p>No lectures yet.</p>
        <Link className="lectures-back" to="/my-courses">Back to My Courses</Link>
      </main>
    );
  }

  return (
    <main className="lectures">
      <h2>Lectures: {data.title}</h2>
      <ul className="lectures-list">
        {data.lectures.map((lecture) => (
          <li key={lecture.id}>
            {lecture.order}. {lecture.title}
            <a
              className="btn"
              href={lecture.link}
              target="_blank"
              rel="noreferrer"
            >
              Open
            </a>
          </li>
        ))}
      </ul>
      <Link className="lectures-back" to="/my-courses">Back to My Courses</Link>
    </main>
  );
}

export default Lectures;
