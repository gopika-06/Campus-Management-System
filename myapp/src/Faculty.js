import React, { useState,useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";

const Faculty = ({ students,setStudents, handleLogout,studentLeaves,setStudentLeaves }) => {
  const [department, setDepartment] = useState("CSE");
  const [year, setYear] = useState("1st");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [attendance, setAttendance] = useState({});
  const [grades, setGrades] = useState({});
  const [page,setPage]=useState("attendance");
  const [presentCount, setPresentCount] = useState(0);
  const [absentCount, setAbsentCount] = useState(0);
  const [notices, setNotices] = useState([]);
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split("T")[0]);

  useEffect(() => {
  axios.get("http://localhost:5000/api/leaves")
    .then((res) => setStudentLeaves(res.data))
    .catch((err) => console.error("Failed to load leave requests", err));
}, []);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [studentRes, courseRes, noticeRes] = await Promise.all([
          axios.get("http://localhost:5000/api/students"),
          axios.get("http://localhost:5000/api/courses"),
          axios.get("http://localhost:5000/api/notices") // 🆕 fetch notices
        ]);

        const dataByDept = {};
        studentRes.data.forEach(stu => {
          const { department, year } = stu;
          dataByDept[department] = dataByDept[department] || { faculty: [], Courses: {} };
          dataByDept[department][year] = dataByDept[department][year] || [];
          dataByDept[department][year].push(stu);
        });

        courseRes.data.forEach(course => {
          const { department, year } = course;
          dataByDept[department] = dataByDept[department] || { faculty: [], Courses: {} };
          dataByDept[department].Courses[year] = dataByDept[department].Courses[year] || [];
          dataByDept[department].Courses[year].push(course);
        });

        setStudents(dataByDept);
        setNotices(noticeRes.data); // 🆕 set notices

      } catch (err) {
        console.error("Error loading data:", err);
      }
    };

    fetchAll();
  }, [])


  useEffect(() => {
    setAttendance({});
    setPresentCount(0);
    setAbsentCount(0);
  }, [department, year,selectedCourse]);
  
  // Reset grades when department, year, or selected course changes
  useEffect(() => {
    setGrades({});
  }, [department, year, selectedCourse]);

  
  
  const handleAttendanceChange = (studentIndex, status) => {
    setAttendance((prev) => {
      const updatedAttendance = {
        ...prev,
        [selectedCourse]: {
          ...(prev[selectedCourse] || {}),
          [studentIndex]: status || "Absent"
        },
      };
      
      const present = Object.values(updatedAttendance[selectedCourse] || {}).filter(val => val === "Present").length;
      const absent = Object.values(updatedAttendance[selectedCourse] || {}).filter(val => val === "Absent").length;
      setPresentCount(present);
      setAbsentCount(absent);
      
      return updatedAttendance;
    });
  };

  const handleSubmitAttendance = async () => {
    if (!selectedCourse || Object.keys(attendance[selectedCourse] || {}).length === 0) {
      Swal.fire({
        title: "Incomplete!",
        text: "Please mark attendance for a course before submitting!",
        icon: "warning",
        toast: true,
        position: "top-right",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    const updatePromises = students[department][year].map(async (student, index) => {
      const status = attendance[selectedCourse]?.[index] || "Absent";
      try {
        await axios.put(`http://localhost:5000/api/students/${student._id}/attendance`, {
          courseName: selectedCourse,
          status,
           date: attendanceDate
        });
      } catch (err) {
        console.error(`Failed to update attendance for ${student.name}`, err);
      }
    });

    await Promise.all(updatePromises);

    Swal.fire({
      title: "Success!",
      text: "Attendance submitted successfully!",
      icon: "success",
      toast: true,
      position: "top-right",
      showConfirmButton: false,
      timer: 2000,
    });
  };



  const handleGradeChange = (studentIndex, grade) => {
    setGrades((prev) => ({
      ...prev,
      [studentIndex]: grade,
    }));
  };
    const handleSaveGrade = async (studentIndex) => {
    if (!selectedCourse) {
      Swal.fire({
        title: "Course Not Selected!",
        text: "Please select a course before saving grades!",
        icon: "warning",
        toast: true,
        position: "top-right",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    const student = students[department][year][studentIndex];

    try {
      await axios.put(`http://localhost:5000/api/students/${student._id}/grades`, {
        courseName: selectedCourse,
        grade: grades[studentIndex]
      });

      Swal.fire({
        title: "Success!",
        text: "Grades saved successfully!",
        icon: "success",
        toast: true,
        position: "top-right",
        showConfirmButton: false,
        timer: 2000,
      });

    } catch (err) {
      console.error("Error updating grade:", err);
      Swal.fire({
        title: "Error!",
        text: "Could not save grade.",
        icon: "error",
        toast: true,
        position: "top-right",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };
const handleStatusChange = async (index, status) => {
  const leaveToUpdate = studentLeaves[index];
  try {
    await axios.put(`http://localhost:5000/api/leaves/${leaveToUpdate._id}`, { status });
    const updatedLeaves = [...studentLeaves];
    updatedLeaves[index].status = status;
    setStudentLeaves(updatedLeaves);
  } catch (err) {
    console.error("Failed to update leave status", err);
    Swal.fire("Error", "Could not update leave status", "error");
  }
};
 

    
  const handleLogoutClick = () => {
          Swal.fire({
            title: "Are you sure?",
            text: "You will be logged out!",
            icon: "warning",
            toast: true,
            position:"top-right",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, log out!"
          }).then((result) => {
            if (result.isConfirmed) {
              handleLogout(); // Calls the original logout function
              Swal.fire({
                        title: "Logged Out!",
                        text: "You have been logged out successfully.",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 2000,
                      })
            }
          });
        };
const calculateAttendancePercentage = (student) => {
  const records = student.attendance?.filter(
    (a) => a.courseName === selectedCourse
  ) || [];
  const total = records.length;
  const present = records.filter((a) => a.status === "Present").length;
  return total ? ((present / total) * 100).toFixed(1) + "%" : "0%";
};

  return (
    <center>
       <div style={{padding:"10px",background:"linear-gradient(to right,rgb(142, 145, 153), #182848)"}}>
      <h1>Faculty Panel</h1>
      <button onClick={() => setPage("attendance")} style={{width:"90px"}}>Attantance</button>
      <button onClick={()=>setPage("grade")} style={{width:"70px"}}>Grade</button>
      <button onClick={() => setPage("leave")} style={{ width: "126px" }}>Leave Requests</button>
      <button onClick={()=>setPage("notice")} style={{position:"fixed",top:"10px", right:"90px",zIndex:"1000",width:"70px"}}>Notice</button></div>

      {page === "attendance" && (
        <div>
          <br />
          <label>Select Department: </label>
          <select value={department} onChange={(e) => setDepartment(e.target.value)}>
            {Object.keys(students).map((dep) => (
              <option key={dep} value={dep}>{dep}</option>
            ))}
          </select>
          <br /><br />

          <label>Select Year: </label>
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            {Object.keys(students[department]).map(
              (yr) => yr !== "faculty" && <option key={yr} value={yr}>{yr}</option>
            )}
          </select>
          <br /><br />

          <label>Select Course: </label>
          <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}>
            <option value="">Select Course</option>
            {students[department]?.Courses?.[year]?.map((course, index) => (
              <option key={index} value={course.courseName}>{course.courseName}</option>
            ))}
          </select>
          <br /><br/><br/>
          <label>Attendance Date: </label>
<input
  type="date"
  value={attendanceDate}
  onChange={(e) => setAttendanceDate(e.target.value)}
/><br /><br />


          {selectedCourse && (
            <div>
              <h3>{`Students List (${department} - ${year}) - ${selectedCourse}`}</h3>
              <table border="1">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Roll No</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {students[department][year].length > 0 ? (
                    students[department][year].map((student, index) => (
                      <tr key={index}>
                        <td>{student.name}</td>
                        <td>{student.rollNo}</td>
                        <td>
                          <input 
                            type="radio" 
                            value="Present" 
                            name={`attendance_${index}`} 
                            checked={attendance[selectedCourse]?.[index] === "Present"} 
                            onChange={() => handleAttendanceChange(index, "Present")} 
                          />
                        </td>
                        <td>
                          <input 
                            type="radio" 
                            value="Absent" 
                            name={`attendance_${index}`} 
                            checked={attendance[selectedCourse]?.[index] === "Absent"} 
                            onChange={() => handleAttendanceChange(index, "Absent")} 
                          />
                        </td>
                        <td>{calculateAttendancePercentage(student)}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4">No students available</td>
                    </tr>
                  )}
                </tbody>
              </table>
              <div>
                <h4>Attendance Summary</h4>
                <p><strong>Present:</strong> {presentCount}</p>
                <p><strong>Absent:</strong> {absentCount}</p>
                <button onClick={handleSubmitAttendance} style={{ marginTop: "10px", padding: "5px 10px" }}>
                  Submit Attendance
                </button>
              </div>
            </div>
          )}
        </div>
      )}
      
      {page==="grade" && (
        <div>
           <label>Select Department: </label>
      <select value={department} onChange={(e) => setDepartment(e.target.value)}>
        {Object.keys(students).map((dep) => (
          <option key={dep} value={dep}>{dep}</option>
        ))}
      </select>
      <br /><br />
      
      <label>Select Year: </label>
      <select value={year} onChange={(e) => setYear(e.target.value)}>
        {Object.keys(students[department]).map((yr) => (
          yr !== "faculty" && <option key={yr} value={yr}>{yr}</option>
        ))}
      </select>
      <br />
      
      <h3>Courses</h3>
      <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}>
        <option value="">Select Course</option>
        {students[department]?.Courses?.[year]?.map((course, index) => (
          <option key={index} value={course.courseName}>{course.courseName}</option>
        ))}
      </select>
      <br />
      
      {selectedCourse && (
        <div>
          <br/>
          <table border="1">
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Grade points</th>
                <th>Save</th>
              </tr>
            </thead>
            <tbody>
              {students[department][year].map((student, index) => (
                <tr key={index}>
                  <td>{student.name}</td>
                  <td>{student.rollNo}</td>   
                  <td>
  <input
    type="number"
    value={grades[index] || students[department][year][index].grades?.[selectedCourse] || ""}
    onChange={(e) => handleGradeChange(index, e.target.value)}
  />
</td>
<td>
<button onClick={() => handleSaveGrade(index)} style={{width:"70px"}}>Save</button>
</td>
                </tr>
              ))}
            </tbody>
          </table>
          
        </div>
      )}

        </div>
      )}
      {page==="notice" && (
        <div className="student-section">
        <h2>Notice Board</h2>
        {notices.length === 0 ? (
            <p>No notices available</p>
        ) : (
            <ul>
                {notices.map((notice) => (
                    <li key={notice._id}>
                        <strong>{notice.title}</strong>
                        <p>{notice.description}</p>
                        <span>{notice.date}</span>
                    </li>
                ))}
            </ul>
        )}
        
    </div>
      )}
       {page === "leave" && (
        <div>
          <h3>Student Leave Requests</h3>

          {studentLeaves.length === 0 ? (
            <p>No leave requests available</p>
          ) : (
            <table border="1">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Roll No</th>
                  <th>Reason</th>
                  <th>No.of days</th>
                  <th>Dates</th>
                
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {studentLeaves.map((leave, index) => (
                  <tr key={index}>
                    <td>{leave.name} </td>
                    <td>{leave.rollNo}</td>
                    <td>{leave.reason} </td>
                    <td>{leave.days} </td>
                    <td>{leave.startDate} - {leave.endDate}</td>
                    
                    <td>{leave.status} </td>
                    <td>
                      {leave.status === "Pending" && (
                        <>
                          <button onClick={() => handleStatusChange(index, "Approved")} style={{ marginRight: "5px" }}>Approve</button>
                          <button onClick={() => handleStatusChange(index, "Rejected")} style={{ backgroundColor: "red", color: "white" }}>Reject</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      <button onClick={handleLogoutClick} style={{position:"fixed",top:"10px", right:"10px",zIndex:"1000px",width:"70px"}}>Logout</button>
    </center>
  );
};

export default Faculty;
