import { FaSearch, FaBell, FaPlus } from "react-icons/fa";

function Header() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "25px",
      background: "#ffffff",
      padding: "15px 20px",
      borderRadius: "12px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>

      {/* Search Box */}
      <div style={{
        display: "flex",
        alignItems: "center",
        background: "#f5f5f5",
        padding: "8px 12px",
        borderRadius: "8px",
        width: "250px"
      }}>
        <FaSearch style={{ marginRight: "8px", color: "#888" }} />
        <input 
          type="text" 
          placeholder="Search..." 
          style={{
            border: "none",
            outline: "none",
            background: "transparent",
            width: "100%"
          }}
        />
      </div>

      {/* Right Section */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>

        {/* Notification Icon */}
        <FaBell size={20} style={{ cursor: "pointer", color: "#555" }} />

        {/* Add Button */}
        <button style={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
          background: "linear-gradient(135deg, #ff9a00, #ff6a00)",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "8px",
          cursor: "pointer"
        }}>
          <FaPlus />
          Add New
        </button>

      </div>

    </div>
  );
}

export default Header;