import React from "react";

function Ajobs() {
  const jobs = [
    { id: 1, title: "Frontend Developer", company: "TCS", status: "Pending" },
    { id: 2, title: "Backend Developer", company: "Infosys", status: "Selected" },
    { id: 3, title: "Full Stack Developer", company: "Wipro", status: "Rejected" }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Applied Jobs</h2>

      {jobs.map((job) => (
        <div key={job.id} style={{
          border: "1px solid #ccc",
          padding: "10px",
          margin: "10px",
          borderRadius: "10px"
        }}>
          <h3>{job.title}</h3>
          <p>{job.company}</p>
          <p>Status: <b>{job.status}</b></p>
        </div>
      ))}
    </div>
  );
}

export default Ajobs;