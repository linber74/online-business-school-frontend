import { Link, useNavigate, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { getLecture, updateLecture, getTeacherCourseList } from "../api/api";
import { useState } from "react";
import type { NewLectureData } from "../types";
import LectureForm from "../components/LectureForm";
import { useAuth } from "../context/AuthContext";
import "./TeacherEditLecture.css";

function TeacherEditLecture() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();
  const {
    data: courses,
    loading,
    error,
  } = useFetch(
    () => (user ? getTeacherCourseList(user.id) : Promise.resolve([])),
    [user?.id],
  );

  const {
    data: lecture,
    loading: lectureLoading,
    error: lectureError,
  } = useFetch(() => getLecture(Number(id)), [id]);
  const [saveError, setSaveError] = useState("");

  async function handleUpdate(data: NewLectureData) {
    setSaveError("");

    try {
      await updateLecture(Number(id), data);
      navigate("/teacher/lectures");
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <main className="teacher-edit-lecture">
      <h2>Edit lecture</h2>
      <Link className="teacher-edit-lecture-back" to="/teacher/lectures">
        Back to manage lectures
      </Link>
      {(loading || lectureLoading) && <p>Loading...</p>}
      {(error || lectureError) && (
        <p className="teacher-edit-lecture-error">{error || lectureError}</p>
      )}
      {saveError && <p className="teacher-edit-lecture-error">{saveError}</p>}
      {!lectureLoading && !lectureError && !lecture && (
        <p>Lecture not found.</p>
      )}
      {courses && lecture && (
        <LectureForm
          courses={courses}
          initialData={lecture}
          submitLabel="Save changes"
          onSubmit={handleUpdate}
        />
      )}
    </main>
  );
}

export default TeacherEditLecture;
