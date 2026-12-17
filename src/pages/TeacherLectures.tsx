import { useState } from "react";
import { deleteLecture, getLectures, getTeacherCourseList } from "../api/api";
import { useFetch } from "../hooks/useFetch";
import "./TeacherLectures.css";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function TeacherLectures() {
  const { user } = useAuth();
  const {
    data: courses,
    loading,
    error,
  } = useFetch(
    () => (user ? getTeacherCourseList(user.id) : Promise.resolve([])),
    [user?.id],
  );

  const [courseId, setCourseId] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteError, setDeleteError] = useState("");

  const {
    data: lectures,
    loading: lecturesLoading,
    error: lecturesError,
    reload,
  } = useFetch(
    () => (courseId ? getLectures(Number(courseId)) : Promise.resolve([])),
    [courseId],
  );

  async function handleDelete(lectureId: number) {
    setDeleteError("");

    try {
      await deleteLecture(lectureId);
      setDeleteId(null);
      reload();
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  }

  return (
    <main className="teacher-lectures">
      <h2>Manage lectures</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="teacher-lectures-error">{error}</p>}
      {courses && (
        <div className="teacher-lectures-field">
          <label htmlFor="teacher-lectures-course">Course</label>
          <select
            id="teacher-lectures-course"
            value={courseId}
            onChange={(e) => {
              setCourseId(e.target.value);
              setDeleteId(null);
            }}
          >
            <option value="">Select course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
          {deleteError && (
            <p className="teacher-lectures-error">{deleteError}</p>
          )}
        </div>
      )}
      {!courseId && <p>Select a course to see its lectures.</p>}
      {courseId && lecturesLoading && <p>Loading...</p>}
      {lecturesError && (
        <p className="teacher-lectures-error">{lecturesError}</p>
      )}
      {courseId && lectures && lectures.length === 0 && <p>No lectures yet.</p>}
      {courseId && lectures && lectures.length > 0 && (
        <ul className="teacher-lectures-list">
          {lectures.map((lecture) => (
            <li key={lecture.id}>
              {lecture.order}. {lecture.title}{" "}
              <span className="teacher-lectures-type">
                {lecture.type === "live" ? "Live" : "Recorded"}
              </span>
              <span className="teacher-lectures-actions">
                {deleteId === lecture.id ? (
                  <span className="teacher-lectures-confirm">
                    Are you sure?
                    <button
                      className="btn teacher-lectures-delete-confirm"
                      type="button"
                      onClick={() => handleDelete(lecture.id)}
                    >
                      Yes, delete
                    </button>
                    <button
                      className="btn teacher-lectures-cancel"
                      type="button"
                      onClick={() => setDeleteId(null)}
                    >
                      Cancel
                    </button>
                  </span>
                ) : (
                  <>
                    <Link
                      className="btn teacher-lectures-edit"
                      to={`/teacher/lectures/${lecture.id}/edit`}
                    >
                      Edit
                    </Link>
                    <button
                      className="btn teacher-lectures-delete"
                      type="button"
                      onClick={() => setDeleteId(lecture.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default TeacherLectures;
