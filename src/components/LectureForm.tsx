import { useState } from "react";
import { type LectureType, type Course, type NewLectureData } from "../types";
import { validateLecture } from "../utils/validateLecture";
import "./LectureForm.css"

function LectureForm({
  courses,
  onSubmit,
}: {
  courses: Course[];
  onSubmit: (data: NewLectureData) => void;
}) {
  const [courseId, setCourseId] = useState("");
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [type, setType] = useState<LectureType>("recorded");
  const [startsAt, setStartsAt] = useState("");

  function clearError(field: string) {
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();

    const data: NewLectureData = {
      courseId: Number(courseId),
      title: title.trim(),
      link: link.trim(),
      type: type,
      startsAt:
        type === "live" && startsAt
          ? new Date(startsAt).toISOString()
          : undefined,
    };

    const newErrors = validateLecture(data);
    if (!courseId) {
      newErrors.courseId = "Course is required";
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onSubmit(data);
  }

  return (
    <form className="lecture-form" onSubmit={handleSubmit} noValidate>
      <div className="lecture-form-field">
        <label htmlFor="lecture-course">Select course</label>
        <select
          id="lecture-course"
          value={courseId}
          onChange={(e) => {
            setCourseId(e.target.value);
            clearError("courseId");
          }}
        >
          <option value="">Select course</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
        {errors.courseId && (
          <p className="lecture-form-error">{errors.courseId}</p>
        )}
      </div>
      <div className="lecture-form-field">
        <label htmlFor="lecture-title">Lecture title</label>
        <input
          id="lecture-title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            clearError("title");
          }}
        />
        {errors.title && <p className="lecture-form-error">{errors.title}</p>}
      </div>
      <div className="lecture-form-field">
        <label htmlFor="lecture-link">Link</label>
        <input
          id="lecture-link"
          type="text"
          value={link}
          onChange={(e) => {
            setLink(e.target.value);
            clearError("link");
          }}
        />
        {errors.link && <p className="lecture-form-error">{errors.link}</p>}
      </div>
      <div className="lecture-form-field">
        <label htmlFor="lecture-type">Lecture type</label>
        <select
          id="lecture-type"
          value={type}
          onChange={(e) => {
            setType(e.target.value as LectureType);
            clearError("startsAt");
          }}
        >
          <option value="recorded">Recorded</option>
          <option value="live">Live</option>
        </select>
      </div>
      {type === "live" && (
        <div className="lecture-form-field">
          <label htmlFor="lecture-starts-at">Date and time</label>
          <input
            id="lecture-starts-at"
            type="datetime-local"
            value={startsAt}
            onChange={(e) => {
              setStartsAt(e.target.value);
              clearError("startsAt");
            }}
          />
          {errors.startsAt && (
            <p className="lecture-form-error">{errors.startsAt}</p>
          )}
        </div>
      )}
      <button className="btn" type="submit">
        Add lecture
      </button>
    </form>
  );
}

export default LectureForm;
