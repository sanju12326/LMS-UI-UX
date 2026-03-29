import { FaHome, FaUserGraduate, FaBook, FaChartBar, FaCog } from "react-icons/fa";

function Sidebar() {
  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#1e293b",
      color: "white",
      padding: "20px",
      display: "flex",
      flexDirection: "column"
    }}>

      {/* Logo */}
      <h2 style={{ marginBottom: "30px" }}>LMS Admin</h2>

      {/* Menu */}
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>

        <div style={menuItem(true)}>
          <FaHome /> Dashboard
        </div>

        <div style={menuItem(false)}>
          <FaUserGraduate /> Students
        </div>

        <div style={menuItem(false)}>
          <FaBook /> Courses
        </div>

        <div style={menuItem(false)}>
          <FaChartBar /> Reports
        </div>

        <div style={menuItem(false)}>
          <FaCog /> Settings
        </div>

      </div>

    </div>
  );
}

/* Menu Style Function */
const menuItem = (active) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px",
  borderRadius: "8px",
  cursor: "pointer",
  background: active ? "#ff6a00" : "transparent"
});

export default Sidebar;