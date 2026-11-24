import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function TaskDetail() {
  const { id } = useParams(); 
  const { tasks } = useContext(AppContext);
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return (
      <div style={{ padding: "2rem" }}>
        <p>Task not found.</p>
        <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Task #{task.id}</h2>
      <p><strong>Title:</strong> {task.title}</p>
      <p><strong>Status:</strong> {task.completed ? "Completed" : "Pending"}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
}
