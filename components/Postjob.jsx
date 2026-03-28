import React, { useState } from "react";

function Postjob() {
  const [job, setJob] = useState({
    title: "",
    company: "",
    salary: ""
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Job Posted!");
    console.log(job);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Post Job</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Job Title" onChange={handleChange} /><br /><br />
        <input type="text" name="company" placeholder="Company Name" onChange={handleChange} /><br /><br />
        <input type="text" name="salary" placeholder="Salary" onChange={handleChange} /><br /><br />

        <button type="submit">Post Job</button>
      </form>
    </div>
  );
}

export default Postjob;