import { useLocation, useNavigate } from "react-router-dom";

function CourseDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const course = location.state;

  // If no data (safety)
  if (!course) {
    return <h2 style={{ padding: "20px" }}>No Course Data Found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "20px",
          padding: "8px 12px",
          background: "#1e293b",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        ← Back
      </button>

      {/* Card UI */}
      <div style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        maxWidth: "400px"
      }}>

        <h1>{course.title}</h1>

        <p><b>Progress:</b> {course.progress}%</p>

        <p style={{
          color:
            course.status === "Active" ? "green" :
            course.status === "Ongoing" ? "blue" : "gray",
          fontWeight: "bold"
        }}>
          Status: {course.status}
        </p>

        {/* Progress Bar */}
        <div style={{
          background: "#eee",
          height: "10px",
          borderRadius: "5px",
          marginTop: "10px"
        }}>
          <div style={{
            width: course.progress + "%",
            background: "orange",
            height: "100%",
            borderRadius: "5px"
          }}></div>
        </div>

        {/* Edit Button */}
        <button
          onClick={() => navigate("/edit-course", { state: course })}
          style={{
            marginTop: "15px",
            padding: "8px 12px",
            background: "orange",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          ✏️ Edit Course
        </button>

      </div>

    </div>
  );
}

export default CourseDetails;