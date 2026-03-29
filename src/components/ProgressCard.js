function ProgressCard() {
  return (
    <div style={{
      background: "#1e1e1e",
      padding: "20px",
      borderRadius: "12px",
      marginTop: "20px"
    }}>
      <h4>Course Progress</h4>

      <p>Python</p>
      <div style={{background: "#333", height: "10px", borderRadius: "5px"}}>
        <div style={{
          width: "80%",
          background: "#ff7a00",
          height: "10px",
          borderRadius: "5px"
        }}></div>
      </div>

      <p style={{marginTop: "10px"}}>Web Dev</p>
      <div style={{background: "#333", height: "10px", borderRadius: "5px"}}>
        <div style={{
          width: "60%",
          background: "#ff7a00",
          height: "10px",
          borderRadius: "5px"
        }}></div>
      </div>

    </div>
  );
}

export default ProgressCard;