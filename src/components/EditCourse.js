import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditCourse() {
  const location = useLocation();
  const navigate = useNavigate();

  const course = location.state;

  const [title, setTitle] = useState(course?.title || "");
  const [progress, setProgress] = useState(course?.progress || "");
  const [status, setStatus] = useState(course?.status || "");

  const handleSave = () => {
    const updatedCourse = { title, progress, status };

    // Go back to dashboard with updated data
    navigate("/", { state: updatedCourse });
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Edit Course</h2>

      {/* Title */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Course Title"
        style={{ display: "block", marginBottom: "10px", padding: "8px" }}
      />

      {/* Progress */}
      <input
        type="number"
        value={progress}
        onChange={(e) => setProgress(e.target.value)}
        placeholder="Progress %"
        style={{ display: "block", marginBottom: "10px", padding: "8px" }}
      />

      {/* Status */}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{ display: "block", marginBottom: "10px", padding: "8px" }}
      >
        <option>Active</option>
        <option>Ongoing</option>
        <option>Pending</option>
      </select>

      {/* Buttons */}
      <button
        onClick={handleSave}
        style={{
          padding: "8px 12px",
          background: "green",
          color: "white",
          border: "none",
          marginRight: "10px"
        }}
      >
        Save
      </button>

      <button
        onClick={() => navigate(-1)}
        style={{
          padding: "8px 12px",
          background: "gray",
          color: "white",
          border: "none"
        }}
      >
        Cancel
      </button>

    </div>
  );
}

export default EditCourse;