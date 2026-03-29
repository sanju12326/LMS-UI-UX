import { FaUsers, FaBriefcase, FaBuilding, FaChartLine } from "react-icons/fa";

function StatsCard({ title, value }) {

  // Icon logic based on title
  const getIcon = () => {
    if (title === "Total Users") return <FaUsers />;
    if (title === "Internships") return <FaBriefcase />;
    if (title === "Organizations") return <FaBuilding />;
    if (title === "Completion") return <FaChartLine />;
    return null;
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #ff9a00, #ff6a00)",
      color: "white",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      minWidth: "180px"
    }}>

      {/* Left Content */}
      <div>
        <h4 style={{ margin: "0 0 5px 0", fontSize: "14px" }}>{title}</h4>
        <h2 style={{ margin: 0 }}>{value}</h2>
      </div>

      {/* Icon */}
      <div style={{
        fontSize: "28px",
        background: "rgba(255,255,255,0.2)",
        padding: "10px",
        borderRadius: "50%"
      }}>
        {getIcon()}
      </div>

    </div>
  );
}

export default StatsCard;