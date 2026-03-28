import React from "react";

function Cdashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Company Dashboard</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <div style={cardStyle}>
          <h3>10</h3>
          <p>Jobs Posted</p>
        </div>

        <div style={cardStyle}>
          <h3>25</h3>
          <p>Applicants</p>
        </div>

        <div style={cardStyle}>
          <h3>5</h3>
          <p>Selected</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#4CAF50",
  color: "white",
  padding: "20px",
  borderRadius: "10px",
  flex: 1,
  textAlign: "center"
};

export default Cdashboard;