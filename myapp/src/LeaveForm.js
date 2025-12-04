import React, { useState } from "react";

const LeaveForm = ({ onSubmit,studentName, studentRollno }) => {
  const [formData, setFormData] = useState({
    name: studentName ||"",
    rollNo: studentRollno ||"",
    reason: "",
    days: "",
    startDate: "",
    endDate: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData((prevData) => {
      let newFormData = { ...prevData, [name]: value };

      // Automatically calculate end date when days and startDate are provided
      if (name === "days" || name === "startDate") {
        if (newFormData.startDate && newFormData.days > 0) {
          let startDate = new Date(newFormData.startDate);
          let endDate = new Date(startDate);
          endDate.setDate(startDate.getDate() + parseInt(newFormData.days) - 1);
          newFormData.endDate = endDate.toISOString().split("T")[0]; // Format as YYYY-MM-DD
        } else {
          newFormData.endDate = "";
        }
      }

      return newFormData;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.startDate || formData.days <= 0) {
      alert("Please enter a valid Start Date and Number of Days.");
      return;
    }

    onSubmit(formData);
    setFormData({
      name:studentName || "",
      rollNo: studentRollno || "",
      reason: "",
      days: "",
      startDate: "",
      endDate: "",
    });
  };

  return (
    <div className="leave-form-container">
      <h2>Apply for Leave</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input
            type="text"
            name="name"
            value={formData.name}
            readOnly
          />
        </div>
        <br />

        <div>
          <label>Roll No:</label><br />
          <input
            type="text"
            name="rollNo"
            value={formData.rollNo}
            readOnly
          />
        </div>
        <br />

        <div>
          <label>Reason:</label><br />
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            required
            rows="2"
          />
        </div>
        <br />

        <div>
          <label>No. of Days:</label><br />
          <input
            type="number"
            name="days"
            value={formData.days}
            onChange={handleChange}
            min="1"
            required
          />
        </div>
        <br />
 <div>
          <label>Start Date:</label><br />
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
          />
        </div>
        <br />
        <div>
          <label>End Date:</label><br />
          <input
            type="date"
            name="endDate"
            value={formData.endDate}
            readOnly
            required
          />
        </div>
        <br />

        <button type="submit" style={{ padding: "8px 12px", cursor: "pointer" }}>
          Submit Leave Request
        </button>
      </form>
    </div>
  );
};

export default LeaveForm;
