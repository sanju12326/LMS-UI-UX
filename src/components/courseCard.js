import { FaBook, FaPlayCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function CourseCard({ title, progress, status }) {

  const navigate = useNavigate();

  return (
    <div style={{
      background: "#ffffff",
      padding: "20px",
      borderRadius: "15px",
      marginBottom: "15px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
    }}>

      {/* Title with Icon */}
      <h3 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <FaBook color="orange" />
        {title}
      </h3>

      {/* Progress Text */}
      <p style={{ margin: "10px 0", fontWeight: "bold" }}>
        {progress}% Completed
      </p>

      {/* Progress Bar */}
      <div style={{
        backgroundColor: "#eee",
        height: "8px",
        borderRadius: "10px",
        overflow: "hidden"
      }}>
        <div style={{
          width: progress + "%",
          background: "linear-gradient(90deg, #ff9a00, #ff6a00)",
          height: "100%"
        }}></div>
      </div>

      {/* Status */}
      <p style={{
        marginTop: "10px",
        color: status === "Active" ? "green" :
               status === "Ongoing" ? "blue" : "gray",
        fontWeight: "bold"
      }}>
        Status: {status}
      </p>

      {/* Button with Navigation */}
      <button
        onClick={() =>
          navigate("/course", {
            state: { title, progress, status }
          })
        }
        style={{
          marginTop: "10px",
          padding: "8px 12px",
          background: "orange",
          border: "none",
          color: "white",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          gap: "5px",
          cursor: "pointer"
        }}
      >
        <FaPlayCircle /> View
      </button>

    </div>
  );
}

export default CourseCard;