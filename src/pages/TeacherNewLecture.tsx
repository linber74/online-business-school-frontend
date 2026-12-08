import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { createLecture, getCourses } from "../api/api";
import type { NewLectureData } from "../types";
import LectureForm from "../components/LectureForm";
import ".TeacherNewLecture.css";

function TeacherNewLecture() {
  const { data: courses, loading, error } = useFetch(getCourses, []);
  const [saveError, setSaveError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [formKey, setFormKey] = useState(0);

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
      {saveMessage && <p className="teacher-new-lecture-message">{saveMessage}</p>}
      {!loading && !error && courses && (
        <LectureForm key={formKey} courses={courses} onSubmit={handleCreate} />
      )}
    </main>
  );
}

export default TeacherNewLecture;
