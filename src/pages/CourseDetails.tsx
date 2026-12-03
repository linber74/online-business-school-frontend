import { useParams, Link } from "react-router-dom";
import { createEnrollment, getCourse, getMyCourses } from "../api/api";
import "./CourseDetails.css";
import { useFetch } from "../hooks/useFetch";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

function CourseDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [saving, setSaving] = useState(false);
  const [applyError, setApplyError] = useState("");

  const { data, loading, error, reload } = useFetch(async () => {
    const course = await getCourse(Number(id));
    const myCourses = user ? await getMyCourses(user.id) : [];
    const enrollment = myCourses.find((item) => item.course.id === Number(id));
    return { course, status: enrollment?.status };
  }, [id, user?.id]);

  async function handleApply() {
    if (!user || !data || !data.course) {
      return;
    }

    setSaving(true);
    setApplyError("");

    try {
      await createEnrollment(user.id, data.course.id);
      reload();
    } catch (err) {
      setApplyError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p className="course-error">{error}</p>;
  }

  if (!data || !data.course) {
    return (
      <main className="course-details-notfound">
        <h3>Course not found</h3>
        <Link to="/courses">Back to courses</Link>
      </main>
    );
  }

  let applyContent = null;

  if (!user) {
    applyContent = <Link to="/login">Log in to apply</Link>;
  } else if (user.roles.includes("student")) {
    if (data.status) {
      if (data.status === "Pending") {
        applyContent = (
          <>
            <p>Application received. Pay, then wait for confirmation.</p>
            {data.course.paymentUrl && (
              <a
                className="btn course-payment"
                href={data.course.paymentUrl}
                target="_blank"
                rel="noreferrer"
              >
                Go to payment
              </a>
            )}
          </>
        );
      } else {
        applyContent = <p>You have applied. Status: {data.status}</p>;
      }
    } else {
      applyContent = (
        <button className="btn" onClick={handleApply} disabled={saving}>
          Apply
        </button>
      );
    }
  }

  return (
    <main className="course-details">
      <Link to="/courses">← Back to courses</Link>
      {data.course.imageUrl && (
        <img
          className="course-details-image"
          src={data.course.imageUrl}
          alt={data.course.title}
        />
      )}
      <h2>{data.course.title}</h2>
      <p>Course code: {data.course.code}</p>
      <p>{data.course.description}</p>
      <p>
        Duration: {data.course.duration} {data.course.durationUnit}
      </p>
      <p>Price: {data.course.price} Euro</p>
      <div className="course-apply">{applyContent}</div>
      {applyError && <p className="course-error">{applyError}</p>}
    </main>
  );
}

export default CourseDetails;
