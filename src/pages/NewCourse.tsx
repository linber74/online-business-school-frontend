import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CourseForm from "../components/CourseForm";
import { createCourse } from "../api/api";
import type { NewCourseData } from "../types";
import "./NewCourse.css";
import { useAuth } from "../context/AuthContext";

function NewCourse() {
  const { user } = useAuth();
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleCreate(data: NewCourseData) {
    if (!user) {
      return;
    }
    setError("");

    try {
      if (user.roles.includes("teacher")) {
        await createCourse(data, user.id);
        navigate("/teacher/courses");
      } else {
        await createCourse(data);
        navigate("/courses");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <main className="new-course">
      <h2>Create course</h2>
      {error && <p className="new-course-error">{error}</p>}
      <CourseForm onSubmit={handleCreate} />
    </main>
  );
}

export default NewCourse;
