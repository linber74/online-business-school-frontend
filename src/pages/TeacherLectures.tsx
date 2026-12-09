import { useState } from "react";
import { getCourses, getLectures } from "../api/api";
import { useFetch } from "../hooks/useFetch";
import "./TeacherLectures.css";

function TeacherLectures() {
  const { data: courses, loading, error } = useFetch(getCourses, []);

  const [courseId, setCourseId] = useState("");

  const {
    data: lectures,
    loading: lecturesLoading,
    error: lecturesError,
    reload,
  } = useFetch(
    () => (courseId ? getLectures(Number(courseId)) : Promise.resolve([])),
    [courseId],
  );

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
            }}
          >
            <option value="">Select course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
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
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default TeacherLectures;
