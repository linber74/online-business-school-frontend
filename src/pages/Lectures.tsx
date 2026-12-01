import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { getLectures } from "../api/api";
import "./Lectures.css";

function Lectures() {
  const { id } = useParams();

  const {
    data: lectures,
    loading,
    error,
  } = useFetch(() => getLectures(Number(id)), [id]);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main className="lectures">
      <h2>Lectures</h2>
      <ul className="lectures-list">
        {lectures?.map((lecture) => (
          <li key={lecture.id}>
            {lecture.order}. {lecture.title}
            <a className="btn" href={lecture.link} target="_blank" rel="noreferrer">
              Open
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Lectures;
