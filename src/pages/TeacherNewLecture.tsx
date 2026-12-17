import { useState, useEffect } from "react";
import { useFetch } from "../hooks/useFetch";
import { createLecture, getTeacherCourseList } from "../api/api";
import type { NewLectureData } from "../types";
import LectureForm from "../components/LectureForm";
import { useAuth } from "../context/AuthContext";
import "./TeacherNewLecture.css";

function TeacherNewLecture() {
  const MESSAGE_TIMEOUT = 3000;

  const { user } = useAuth();
  const {
    data: courses,
    loading,
    error,
  } = useFetch(
    () => (user ? getTeacherCourseList(user.id) : Promise.resolve([])),
    [user?.id],
  );

  const [saveError, setSaveError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    if (!saveMessage) {
      return;
    }

    const timer = setTimeout(() => setSaveMessage(""), MESSAGE_TIMEOUT);

    return () => clearTimeout(timer);
  }, [saveMessage]);

  async function handleCreate(data: NewLectureData) {
    setSaveError("");
    setSaveMessage("");

    try {
      await createLecture(data);
      setSaveMessage("Lecture added");
      setFormKey(formKey + 1);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <main className="teacher-new-lecture">
      <h2>Add lecture</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="teacher-new-lecture-error">{error}</p>}
      {saveError && <p className="teacher-new-lecture-error">{saveError}</p>}
      {saveMessage && (
        <p className="teacher-new-lecture-message">{saveMessage}</p>
      )}
      {!loading && !error && courses && (
        <LectureForm key={formKey} courses={courses} onSubmit={handleCreate} />
      )}
    </main>
  );
}

export default TeacherNewLecture;
